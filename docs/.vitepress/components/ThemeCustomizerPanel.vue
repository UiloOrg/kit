<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { USwitch } from '@uilo/kit-switch';
import { useData } from 'vitepress';
import { computed } from 'vue';

import ThemeCustomizerForm from './ThemeCustomizerForm.vue';
import { themeMessages } from './theme-customizer/i18n';
import { closePanel, globalMode } from './theme-customizer/store';

const { lang } = useData();
const messages = computed(() => themeMessages(lang.value));
</script>

<template>
  <aside
    class="page-theme-panel"
    role="complementary"
    :aria-label="messages.panelTitle"
    @keydown.esc="closePanel"
  >
    <header class="page-theme-panel__header">
      <div class="page-theme-panel__heading">
        <p class="page-theme-panel__eyebrow">{{ messages.trigger }}</p>
        <h2 class="page-theme-panel__title">{{ messages.panelTitle }}</h2>
        <p class="page-theme-panel__intro">{{ messages.panelIntro }}</p>
      </div>
      <div class="page-theme-panel__controls">
        <label class="page-theme-panel__global" :title="messages.globalModeHint">
          <USwitch v-model="globalMode" size="sm" :label="messages.globalMode" />
          <span>{{ messages.globalMode }}</span>
        </label>
        <UButton
          size="sm"
          variant="ghost"
          :aria-label="messages.minimize"
          :title="messages.minimize"
          @click="closePanel"
        >
          <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </template>
        </UButton>
      </div>
    </header>
    <ThemeCustomizerForm scrollable />
  </aside>
</template>

<style scoped>
.page-theme-panel {
  position: fixed;
  top: var(--vp-nav-height, 64px);
  right: 0;
  bottom: 0;
  z-index: var(--uilo-z-base, 1000);
  display: flex;
  flex-direction: column;
  width: clamp(360px, 36vw, 440px);
  max-width: 100vw;
  overflow: hidden;
  background: var(--uilo-color-bg-surface);
  border-left: 1px solid var(--uilo-color-border-default);
  box-shadow: var(--uilo-shadow-lg);
}

.page-theme-panel__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-4);
  border-bottom: 1px solid var(--uilo-color-border-subtle);
}

.page-theme-panel__header svg {
  width: 16px;
  height: 16px;
}

.page-theme-panel__header svg path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

.page-theme-panel__heading {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.page-theme-panel__controls {
  display: flex;
  flex: none;
  align-items: center;
  gap: var(--uilo-space-2);
}

.page-theme-panel__global {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  white-space: nowrap;
  cursor: pointer;
}

.page-theme-panel__eyebrow {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.page-theme-panel__title {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-18);
  font-weight: var(--uilo-font-weight-semibold);
}

.page-theme-panel__intro {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

@media (max-width: 767px) {
  .page-theme-panel {
    width: 100vw;
    border-left: none;
  }
}
</style>
