<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import InstallPreviewCard from './home/InstallPreviewCard.vue';
import { homeCopy } from './home-copy';

defineProps<{
  lightLabel: string;
  darkLabel: string;
  caption?: string;
}>();

const { lang } = useData();
const hero = computed(() => (lang.value.startsWith('en') ? homeCopy.en.hero : homeCopy.zh.hero));
</script>

<template>
  <figure class="mode-compare">
    <div class="mode-compare__grid">
      <div class="mode-compare__item">
        <div class="mode-compare__stage" data-theme="light">
          <InstallPreviewCard :copy="hero" />
        </div>
        <span class="mode-compare__label">{{ lightLabel }}</span>
      </div>
      <div class="mode-compare__item">
        <div class="mode-compare__stage" data-theme="dark">
          <InstallPreviewCard :copy="hero" />
        </div>
        <span class="mode-compare__label">{{ darkLabel }}</span>
      </div>
    </div>
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.mode-compare {
  margin: var(--uilo-space-6) 0;
}

.mode-compare__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--uilo-space-3);
}

.mode-compare__item {
  overflow: hidden;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
}

.mode-compare__stage {
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-canvas);
}

.mode-compare__label {
  display: block;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border-top: 1px solid var(--uilo-color-border-subtle);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-medium);
}

.mode-compare figcaption {
  margin-top: var(--uilo-space-2);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

@media (max-width: 640px) {
  .mode-compare__grid {
    grid-template-columns: 1fr;
  }
}
</style>
