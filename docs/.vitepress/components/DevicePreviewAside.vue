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
  devicePreviewAvailable,
  devicePreviewHasExamples,
  devicePreviewMode,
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
const available = computed(() => isComponentPage.value && devicePreviewAvailable.value);
const hasExamples = computed(() => devicePreviewHasExamples.value);
const open = devicePreviewMode;

const preset = ref<DevicePreset>(IPHONE_PRESET);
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
  const params = new URLSearchParams({ component: slug.value, locale: lang.value });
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
  if (next) preset.value = next;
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

onMounted(() => {
  syncGlobalState();
  ensureHost();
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

.device-preview-aside__home {
  position: absolute;
  right: 50%;
  bottom: var(--uilo-space-2);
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
