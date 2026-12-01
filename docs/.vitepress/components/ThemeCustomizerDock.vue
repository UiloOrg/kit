<script setup lang="ts">
import { useData } from 'vitepress';
import { computed, watch } from 'vue';

import ThemeCustomizerPanel from './ThemeCustomizerPanel.vue';
import { themeMessages } from './theme-customizer/i18n';
import { closePanel, globalMode, openPanel, panelOpen } from './theme-customizer/store';

const { lang, page } = useData();
const messages = computed(() => themeMessages(lang.value));

const isThemePage = computed(() => page.value.relativePath.includes('components/theme-customize'));
const showPanel = computed(() => panelOpen.value && (globalMode.value || isThemePage.value));
const showDock = computed(() => !panelOpen.value && (globalMode.value || isThemePage.value));

watch(
  isThemePage,
  (value) => {
    if (!value && !globalMode.value) closePanel();
  },
  { immediate: true },
);
watch(globalMode, (value) => {
  if (!value && !isThemePage.value) closePanel();
});
</script>

<template>
  <ThemeCustomizerPanel v-if="showPanel" />
  <button
    v-if="showDock"
    type="button"
    class="page-theme-dock"
    :aria-label="messages.triggerHint"
    :title="messages.triggerHint"
    @click="openPanel"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 3a9 9 0 1 0 0 18h1.6a1.9 1.9 0 0 0 0-3.8h-.8a1.6 1.6 0 0 1 0-3.2H16a5 5 0 0 0 5-5c0-3.3-4-6-9-6Z"
      />
      <circle cx="7.5" cy="10" r="1.1" />
      <circle cx="10.5" cy="6.8" r="1.1" />
      <circle cx="15" cy="7.2" r="1.1" />
    </svg>
    <span class="page-theme-dock__label">{{ messages.trigger }}</span>
  </button>
</template>

<style scoped>
.page-theme-dock {
  position: fixed;
  right: var(--uilo-space-4);
  bottom: var(--uilo-space-6);
  z-index: var(--uilo-z-base, 1000);
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  height: var(--uilo-control-height-lg);
  padding: 0 var(--uilo-space-4);
  color: var(--uilo-color-action-primary-fg);
  font: inherit;
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
  cursor: pointer;
  background: var(--uilo-color-action-primary);
  border: none;
  border-radius: var(--uilo-radius-full);
  box-shadow: var(--uilo-shadow-lg);
  transition: background var(--uilo-duration-fast) var(--uilo-ease-out);
}

.page-theme-dock:hover {
  background: var(--uilo-color-action-primary-hover);
}

.page-theme-dock:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.page-theme-dock svg {
  width: 18px;
  height: 18px;
}

.page-theme-dock path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.6;
}

.page-theme-dock circle {
  fill: currentcolor;
  stroke: none;
}

@media (max-width: 767px), (max-height: 700px) {
  .page-theme-dock {
    width: var(--uilo-control-height-lg);
    padding: 0;
    justify-content: center;
  }

  .page-theme-dock__label {
    display: none;
  }
}
</style>
