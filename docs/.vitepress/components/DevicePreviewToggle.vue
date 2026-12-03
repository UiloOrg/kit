<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { useData } from 'vitepress';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import { devicePreviewMessages } from './device-preview/i18n';
import {
  devicePreviewAvailable,
  devicePreviewHasExamples,
  devicePreviewMode,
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
    :variant="devicePreviewMode ? 'secondary' : 'ghost'"
    :plain="devicePreviewMode"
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
  margin-left: var(--uilo-space-4);
  padding: 0 var(--uilo-space-1);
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
