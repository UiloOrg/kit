<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { useData } from 'vitepress';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import { devicePreviewMessages } from './device-preview/i18n';
import {
  devicePreviewAvailable,
  devicePreviewHasExamples,
  devicePreviewMode,
  loadDevicePreviewState,
  restoreDevicePreview,
  setDevicePreviewMode,
  toggleDevicePreview,
} from './device-preview/store';

const { page, lang } = useData();
const messages = computed(() => devicePreviewMessages(lang.value));
const isComponentPage = computed(() =>
  /(?:^|\/)components\/[^/]+\.md$/.test(page.value.relativePath),
);
const compact = ref(false);
const hasExamples = ref(false);
let media: MediaQueryList | null = null;
let observer: MutationObserver | null = null;
let detectRequest = 0;

const detectExamples = (): void => {
  hasExamples.value = document.querySelectorAll('.vp-doc .example[data-example]').length > 0;
  devicePreviewHasExamples.value = hasExamples.value;
  devicePreviewAvailable.value = isComponentPage.value;
  if (!devicePreviewAvailable.value) setDevicePreviewMode(false);
  else if (!compact.value) restoreDevicePreview();
};

const scheduleDetect = (): void => {
  cancelAnimationFrame(detectRequest);
  detectRequest = requestAnimationFrame(detectExamples);
};

const observeExamples = (): void => {
  observer?.disconnect();
  const root = document.querySelector('.VPContent');
  if (root) {
    observer = new MutationObserver(scheduleDetect);
    observer.observe(root, { childList: true, subtree: true });
  }
  detectExamples();
};

const syncCompact = (): void => {
  if (!media) return;
  compact.value = media.matches;
  if (media.matches) setDevicePreviewMode(false);
  else if (devicePreviewAvailable.value) restoreDevicePreview();
};

watch(
  isComponentPage,
  (value) => {
    if (!value) {
      devicePreviewAvailable.value = false;
      devicePreviewHasExamples.value = false;
      setDevicePreviewMode(false);
    }
  },
  { immediate: true },
);

watch(
  () => page.value.relativePath,
  async () => {
    await nextTick();
    observeExamples();
  },
);

onMounted(async () => {
  loadDevicePreviewState();
  media = window.matchMedia('(max-width: 1279px)');
  media.addEventListener('change', syncCompact);
  syncCompact();
  await nextTick();
  observeExamples();
});

onBeforeUnmount(() => {
  media?.removeEventListener('change', syncCompact);
  observer?.disconnect();
  cancelAnimationFrame(detectRequest);
});
</script>

<template>
  <UButton
    v-if="isComponentPage && !compact"
    class="device-preview-toggle"
    :class="{ 'is-active': devicePreviewMode }"
    variant="ghost"
    size="md"
    :aria-pressed="devicePreviewMode"
    :aria-label="messages.trigger"
    :title="messages.triggerHint"
    @click="toggleDevicePreview"
  >
    <template #icon>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="2.5" y="4" width="13" height="9.5" rx="1.5" />
        <path d="M6.5 18h5M9 13.5V18" />
        <rect x="15.5" y="8" width="6" height="12" rx="1.5" />
      </svg>
    </template>
    <span class="device-preview-toggle__label">{{ messages.trigger }}</span>
  </UButton>
</template>

<style scoped>
.VPNavBar .device-preview-toggle {
  gap: 6px;
  height: 32px;
  margin-left: 8px;
  padding: 0 10px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.VPNavBar .device-preview-toggle:hover {
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
}

.VPNavBar .device-preview-toggle.is-active {
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 35%, transparent);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.VPNavBar .device-preview-toggle.is-active:hover {
  background: color-mix(in srgb, var(--vp-c-brand-1) 16%, transparent);
}

.VPNavBar .device-preview-toggle:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.device-preview-toggle svg {
  width: 16px;
  height: 16px;
  flex: none;
}

.device-preview-toggle path,
.device-preview-toggle rect {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

@media (max-width: 767px) {
  .device-preview-toggle__label {
    display: none;
  }
}

@media (max-width: 1279px) {
  .device-preview-toggle {
    display: none;
  }
}
</style>
