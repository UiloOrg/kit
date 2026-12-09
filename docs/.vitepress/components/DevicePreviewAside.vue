<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UCard } from '@uilo/kit-card';
import { USegmented } from '@uilo/kit-segmented';
import { useData } from 'vitepress';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import ResponsiveOutline from './ResponsiveOutline.vue';
import {
  DEVICE_PRESETS,
  IPHONE_PRESET,
  devicePreviewMessages,
  type DevicePreset,
} from './device-preview/i18n';
import {
  forwardPreviewClick,
  forwardPreviewWheel,
  shouldForwardPreviewClick,
} from './device-preview/pointer';
import {
  devicePreviewAvailable,
  devicePreviewDevice,
  devicePreviewHasExamples,
  devicePreviewMode,
  setDevicePreviewDevice,
} from './device-preview/store';

const SOURCE_PARENT = 'uilo-device-preview';
const SOURCE_RUNNER = 'uilo-device-runner';
const TOC_RESERVE = 16;

const { page, lang } = useData();
const messages = computed(() => devicePreviewMessages(lang.value));
const slug = computed(
  () => page.value.relativePath.match(/(?:^|\/)components\/([^/]+)\.md$/)?.[1] ?? '',
);
const isComponentPage = computed(() => slug.value !== '');
const exampleName = computed(() => slug.value.replace(/^kit-/, ''));
const available = computed(() => isComponentPage.value && devicePreviewAvailable.value);
const hasExamples = computed(() => devicePreviewHasExamples.value);
const open = devicePreviewMode;

const preset = computed<DevicePreset>(
  () => DEVICE_PRESETS.find((item) => item.id === devicePreviewDevice.value) ?? IPHONE_PRESET,
);
const deviceOptions = computed(() =>
  DEVICE_PRESETS.map((item) => ({ label: messages.value[item.labelKey], value: item.id })),
);
const revision = ref(0);
const target = ref<HTMLElement | null>(null);
const stage = ref<HTMLElement | null>(null);
const frame = ref<HTMLIFrameElement | null>(null);
const scale = ref(0.7);
let host: HTMLElement | null = null;
let observer: ResizeObserver | null = null;
let lastId = '';
let frameRequest = 0;

const runnerSrc = computed(() => {
  if (!slug.value) return '';
  const params = new URLSearchParams({
    component: slug.value,
    name: exampleName.value,
    locale: lang.value,
    touch: '1',
    dpr: String(preset.value.dpr),
  });
  return `/examples.html?${params.toString()}`;
});

const slotStyle = computed(() => ({
  width: `${preset.value.width * scale.value}px`,
  height: `${preset.value.height * scale.value}px`,
}));

const frameStyle = computed(() => ({
  width: `${preset.value.width}px`,
  height: `${preset.value.height}px`,
  transform: `scale(${scale.value})`,
}));

const measure = (): void => {
  if (!stage.value) return;
  const rect = stage.value.getBoundingClientRect();
  const style = getComputedStyle(stage.value);
  const width =
    stage.value.clientWidth -
    Number.parseFloat(style.paddingLeft) -
    Number.parseFloat(style.paddingRight);
  if (!width) return;
  const availableHeight = Math.max(240, window.innerHeight - rect.top - TOC_RESERVE);
  scale.value = Math.min(1, width / preset.value.width, availableHeight / preset.value.height);
};

const selectDevice = (value: string | number): void => {
  const next = DEVICE_PRESETS.find((item) => item.id === value);
  if (next) setDevicePreviewDevice(next.id);
};

const touchLayer = ref<HTMLElement | null>(null);
const TOUCH_CURSOR =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Ccircle cx='14' cy='14' r='8' fill='none' stroke='%23fff' stroke-width='3'/%3E%3Ccircle cx='14' cy='14' r='8' fill='none' stroke='%23111' stroke-width='1.5'/%3E%3Ccircle cx='14' cy='14' r='2.5' fill='%23111'/%3E%3C/svg%3E\") 14 14, default";
const DRAG_THRESHOLD = 8;
const DRAG_SELECTORS = [
  'input[type="range"]',
  '[role="slider"]',
  '[role="separator"]',
  '.u-slider',
  '.u-splitter',
  '.u-carousel',
  '.u-image-viewer',
  '.u-color-picker',
].join(',');

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  scroller: Element | null;
  moved: boolean;
  target: Element;
  range: HTMLInputElement | null;
  forwarding: boolean;
}

let drag: DragState | null = null;

const frameDocument = (): Document | null => frame.value?.contentDocument ?? null;

const framePoint = (event: PointerEvent | WheelEvent): { x: number; y: number } | null => {
  const el = frame.value;
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / scale.value,
    y: (event.clientY - rect.top) / scale.value,
  };
};

const scrollTargetAt = (doc: Document, x: number, y: number): Element | null => {
  let node = doc.elementFromPoint(x, y) as HTMLElement | null;
  while (node && node !== doc.body && node !== doc.documentElement) {
    const style = doc.defaultView?.getComputedStyle(node);
    const scrollableY =
      style && /(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight;
    const scrollableX =
      style && /(auto|scroll)/.test(style.overflowX) && node.scrollWidth > node.clientWidth;
    if (scrollableY || scrollableX) return node;
    node = node.parentElement;
  }
  return doc.scrollingElement;
};

/* 遮挡层必须代理完整指针序列：浮层的外部点击依赖 pointerdown，Slider/取色等拖拽依赖 pointermove */
interface PointerDispatch {
  doc: Document;
  type: 'pointerdown' | 'pointermove' | 'pointerup';
  target: Element;
  event: PointerEvent;
  x: number;
  y: number;
  buttons: number;
}

const dispatchPointer = ({ doc, type, target, event, x, y, buttons }: PointerDispatch): void => {
  const view = doc.defaultView ?? undefined;
  target.dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      view,
      pointerId: event.pointerId,
      pointerType: 'touch',
      isPrimary: true,
      button: 0,
      buttons,
      clientX: x,
      clientY: y,
    }),
  );
  const mouseType =
    type === 'pointerdown' ? 'mousedown' : type === 'pointermove' ? 'mousemove' : 'mouseup';
  target.dispatchEvent(
    new MouseEvent(mouseType, {
      bubbles: true,
      cancelable: true,
      view,
      button: 0,
      buttons,
      clientX: x,
      clientY: y,
    }),
  );
};

const rangeAt = (target: Element | null, x: number): HTMLInputElement | null => {
  const slider = target?.closest('.u-slider');
  const direct =
    target?.closest('input[type="range"]') ??
    (slider?.querySelector('input[type="range"]') as HTMLInputElement | null);
  if (!direct) return null;
  if (!slider) return direct as HTMLInputElement;
  const inputs = [...slider.querySelectorAll<HTMLInputElement>('input[type="range"]')];
  if (inputs.length <= 1) return direct as HTMLInputElement;
  return nearestRange(inputs, x);
};

const nearestRange = (inputs: HTMLInputElement[], x: number): HTMLInputElement => {
  let best = inputs[0];
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const input of inputs) {
    const rect = input.getBoundingClientRect();
    const span = Number(input.max || 100) - Number(input.min || 0) || 1;
    const ratio = (Number(input.value) - Number(input.min || 0)) / span;
    const distance = Math.abs(rect.left + ratio * rect.width - x);
    if (distance < bestDistance) {
      best = input;
      bestDistance = distance;
    }
  }
  return best;
};

const driveRange = (input: HTMLInputElement, x: number): void => {
  const rect = input.getBoundingClientRect();
  if (!rect.width) return;
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const step = Number(input.step || 1);
  const ratio = Math.min(1, Math.max(0, (x - rect.left) / rect.width));
  let value = min + ratio * (max - min);
  if (step > 0) value = Math.round(value / step) * step;
  input.value = String(Math.min(max, Math.max(min, value)));
  input.dispatchEvent(new Event('input', { bubbles: true }));
};

const onTouchPointerDown = (event: PointerEvent): void => {
  if (event.button !== 0) return;
  const doc = frameDocument();
  const point = framePoint(event);
  if (!doc || !point) return;
  const target = (doc.elementFromPoint(point.x, point.y) ?? doc.body) as Element;
  const range = rangeAt(target, point.x);
  if (range) driveRange(range, point.x);
  drag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    lastX: event.clientX,
    lastY: event.clientY,
    scroller: scrollTargetAt(doc, point.x, point.y),
    moved: false,
    target,
    range,
    forwarding: Boolean(range || target.closest(DRAG_SELECTORS)),
  };
  dispatchPointer({ doc, type: 'pointerdown', target, event, x: point.x, y: point.y, buttons: 1 });
  touchLayer.value?.setPointerCapture(event.pointerId);
};

const onTouchPointerMove = (event: PointerEvent): void => {
  if (!drag || drag.pointerId !== event.pointerId) return;
  const doc = frameDocument();
  const point = framePoint(event);
  if (!doc || !point) return;
  if (drag.forwarding) {
    if (
      !drag.moved &&
      Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) >= DRAG_THRESHOLD
    ) {
      drag.moved = true;
    }
    if (drag.range) driveRange(drag.range, point.x);
    dispatchPointer({
      doc,
      type: 'pointermove',
      target: drag.target,
      event,
      x: point.x,
      y: point.y,
      buttons: 1,
    });
    return;
  }
  if (
    !drag.moved &&
    Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < DRAG_THRESHOLD
  ) {
    return;
  }
  drag.moved = true;
  const dx = (event.clientX - drag.lastX) / scale.value;
  const dy = (event.clientY - drag.lastY) / scale.value;
  drag.lastX = event.clientX;
  drag.lastY = event.clientY;
  drag.scroller?.scrollBy({ top: -dy, left: -dx });
};

const endDrag = (event: PointerEvent): void => {
  if (touchLayer.value?.hasPointerCapture(event.pointerId)) {
    touchLayer.value.releasePointerCapture(event.pointerId);
  }
};

const onTouchPointerUp = (event: PointerEvent): void => {
  if (!drag || drag.pointerId !== event.pointerId) return;
  const doc = frameDocument();
  const point = framePoint(event);
  const state = drag;
  drag = null;
  endDrag(event);
  if (!doc || !point) return;
  dispatchPointer({
    doc,
    type: 'pointerup',
    target: state.target,
    event,
    x: point.x,
    y: point.y,
    buttons: 0,
  });
  if (state.range) {
    state.range.dispatchEvent(new Event('change', { bubbles: true }));
  }
  if (shouldForwardPreviewClick(state.moved, Boolean(state.range))) {
    forwardPreviewClick(doc, point.x, point.y);
  }
};

const onTouchPointerCancel = (event: PointerEvent): void => {
  if (!drag || drag.pointerId !== event.pointerId) return;
  drag = null;
  endDrag(event);
};

const onTouchWheel = (event: WheelEvent): void => {
  event.preventDefault();
  const doc = frameDocument();
  const point = framePoint(event);
  if (!doc || !point) return;
  if (event.ctrlKey) {
    forwardPreviewWheel(doc, point.x, point.y, event);
    return;
  }
  scrollTargetAt(doc, point.x, point.y)?.scrollBy({
    top: event.deltaY / scale.value,
    left: event.deltaX / scale.value,
  });
};

const ensureHost = (): void => {
  if (typeof document === 'undefined' || !available.value) {
    target.value = null;
    return;
  }
  const container = document.querySelector<HTMLElement>('.aside-container');
  if (!container) {
    target.value = null;
    return;
  }
  if (!host) {
    host = document.createElement('div');
    host.className = 'device-preview-aside-host';
  }
  if (!container.contains(host)) {
    const content = container.querySelector('.aside-content');
    container.insertBefore(host, content ?? null);
  }
  target.value = host;
};

const observeStage = (): void => {
  observer?.disconnect();
  if (stage.value) {
    observer ??= new ResizeObserver(measure);
    observer.observe(stage.value);
  }
  measure();
};

const syncGlobalState = (): void => {
  if (typeof document === 'undefined') return;
  const active = open.value && available.value && hasExamples.value;
  if (active) {
    document.documentElement.dataset.devicePreview = 'true';
    const container = document.querySelector<HTMLElement>('.aside-container');
    if (container) container.scrollTop = 0;
  } else {
    delete document.documentElement.dataset.devicePreview;
  }
};

const openStandalone = (): void => {
  const url = new URL(runnerSrc.value, window.location.origin).href;
  const popup = window.open(
    url,
    'uilo-device-preview',
    `popup=yes,width=${preset.value.width},height=${preset.value.height}`,
  );
  if (popup) popup.focus();
  else window.open(url, '_blank', 'noreferrer');
};

const mainExamples = (): HTMLElement[] => [
  ...document.querySelectorAll<HTMLElement>('.vp-doc .example[data-example]'),
];

const activeMainId = (): string => {
  const items = mainExamples();
  let active = items[0]?.dataset.example ?? '';
  for (const item of items) {
    if (item.getBoundingClientRect().top > 120) break;
    active = item.dataset.example ?? active;
  }
  return active;
};

const postSync = (id: string): void => {
  frame.value?.contentWindow?.postMessage(
    { source: SOURCE_PARENT, type: 'sync', id },
    window.location.origin,
  );
};

const syncFromMain = (force = false): void => {
  if (!open.value) return;
  const id = activeMainId();
  if (!id || (!force && id === lastId)) return;
  lastId = id;
  postSync(id);
};

const onMainScroll = (): void => {
  if (!open.value) return;
  cancelAnimationFrame(frameRequest);
  frameRequest = requestAnimationFrame(() => syncFromMain());
};

const onMessage = (event: MessageEvent): void => {
  if (event.origin !== window.location.origin) return;
  const data = event.data as { source?: string; type?: string };
  if (data?.source === SOURCE_RUNNER && data.type === 'ready') syncFromMain(true);
};

const onFrameLoad = (): void => {
  lastId = '';
  syncFromMain(true);
};

watch([open, available, hasExamples], async () => {
  syncGlobalState();
  await nextTick();
  ensureHost();
  await nextTick();
  observeStage();
  if (open.value) syncFromMain(true);
});

watch(preset, async () => {
  revision.value += 1;
  await nextTick();
  measure();
});

watch(
  () => page.value.relativePath,
  async () => {
    await nextTick();
    ensureHost();
  },
);

onMounted(async () => {
  syncGlobalState();
  ensureHost();
  await nextTick();
  observeStage();
  window.addEventListener('scroll', onMainScroll, { passive: true });
  window.addEventListener('message', onMessage);
  window.addEventListener('resize', measure);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onMainScroll);
  window.removeEventListener('message', onMessage);
  window.removeEventListener('resize', measure);
  observer?.disconnect();
  cancelAnimationFrame(frameRequest);
  if (typeof document !== 'undefined') delete document.documentElement.dataset.devicePreview;
  host?.remove();
});
</script>

<template>
  <Teleport v-if="target" :to="target">
    <ResponsiveOutline v-if="open && available && hasExamples" />
    <UCard
      v-if="open && available && hasExamples"
      class="device-preview-aside"
      variant="outlined"
      padding="sm"
      :title="messages.title"
      :aria-label="messages.title"
    >
      <template #extra>
        <div class="device-preview-aside__actions">
          <USegmented
            :model-value="preset.id"
            :options="deviceOptions"
            size="sm"
            :aria-label="messages.deviceGroup"
            @update:model-value="selectDevice"
          />
          <UButton
            class="device-preview-aside__external"
            variant="ghost"
            size="sm"
            circle
            :aria-label="messages.openInNew"
            :title="messages.openInNew"
            @click="openStandalone"
          >
            <template #icon>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M14 4h6v6" />
                <path d="m20 4-9 9" />
                <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
              </svg>
            </template>
          </UButton>
        </div>
      </template>
      <div ref="stage" class="device-preview-aside__stage">
        <div class="device-preview-aside__slot" :style="slotStyle">
          <div class="device-preview-aside__frame" :style="frameStyle">
            <iframe
              :key="`${preset.id}-${revision}`"
              ref="frame"
              :src="runnerSrc"
              :title="messages.frameLabel"
              @load="onFrameLoad"
            />
            <div
              ref="touchLayer"
              class="device-preview-aside__touch"
              aria-hidden="true"
              :style="{ cursor: TOUCH_CURSOR }"
              @pointerdown="onTouchPointerDown"
              @pointermove="onTouchPointerMove"
              @pointerup="onTouchPointerUp"
              @pointercancel="onTouchPointerCancel"
              @wheel="onTouchWheel"
            />
            <span
              v-if="preset.homeIndicator"
              class="device-preview-aside__home"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </UCard>
  </Teleport>
</template>

<style scoped>
.device-preview-aside {
  margin-bottom: var(--uilo-space-3);
  overflow: hidden;
}

.device-preview-aside :deep(.u-card__header) {
  flex-direction: row;
  flex-wrap: nowrap;
}

.device-preview-aside :deep(.u-card__extra) {
  margin-left: auto;
}

@media (max-width: 1439px) {
  .device-preview-aside :deep(.u-segmented__item) {
    padding: 0 var(--uilo-space-1);
    font-size: 11px;
  }
}

.device-preview-aside__actions {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-1);
}

.device-preview-aside__external svg {
  width: 14px;
  height: 14px;
}

.device-preview-aside__external path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.6;
}

.device-preview-aside__stage {
  display: flex;
  justify-content: center;
  overflow: hidden;
}

.device-preview-aside__slot {
  position: relative;
  flex: none;
  overflow: hidden;
  margin: 0 auto;
}

.device-preview-aside__frame {
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  border: 1px solid var(--uilo-color-border-strong);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-md);
  transform-origin: top left;
}

.device-preview-aside__frame iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background: var(--uilo-color-bg-surface);
}

/* 触控预览遮挡层：拦截 hover，并承载拖拽滚动与点击转发 */
.device-preview-aside__touch {
  position: absolute;
  inset: 0;
  z-index: 2;
  touch-action: none;
  user-select: none;
}

.device-preview-aside__home {
  position: absolute;
  right: 50%;
  bottom: var(--uilo-space-2);
  z-index: 3;
  width: 34%;
  height: 4px;
  transform: translateX(50%);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-white);
  box-shadow: 0 0 0 1px var(--uilo-color-border-subtle);
  pointer-events: none;
}

@media (max-width: 1279px) {
  .device-preview-aside {
    display: none;
  }
}
</style>
