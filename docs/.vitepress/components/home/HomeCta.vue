<script setup lang="ts">
import { useLocalePath } from '@uilo/docs-theme/locale-path';

import type { HomeCopy } from '../home-copy';

defineProps<{
  copy: HomeCopy['cta'];
  primary: string;
  secondary: string;
}>();

const localePath = useLocalePath();
</script>

<template>
  <section class="home-cta">
    <div class="home-cta__copy">
      <h2>{{ copy.title }}</h2>
      <p>{{ copy.body }}</p>
    </div>
    <div class="home-cta__actions">
      <a
        class="home-cta__action home-cta__action--primary"
        :href="localePath('/guide/getting-started')"
      >
        {{ primary }}
      </a>
      <a class="home-cta__action" :href="localePath('/components/')">{{ secondary }}</a>
    </div>
  </section>
</template>

<style scoped>
.home-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-6);
  margin-top: var(--uilo-space-16);
  padding: var(--uilo-space-8);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background:
    radial-gradient(
      80% 140% at 100% 0%,
      color-mix(in oklch, var(--uilo-color-action-primary) 10%, transparent),
      transparent 60%
    ),
    var(--uilo-color-bg-surface);
}

.home-cta__copy h2 {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.home-cta__copy p {
  max-width: 520px;
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-relaxed);
}

.home-cta__actions {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.home-cta__action {
  display: inline-flex;
  align-items: center;
  height: var(--uilo-control-height-lg);
  padding: 0 var(--uilo-space-6);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
  text-decoration: none;
}

.home-cta__action:hover {
  border-color: var(--uilo-color-border-strong);
}

.home-cta__action--primary {
  border-color: transparent;
  background: var(--uilo-color-action-primary);
  box-shadow: var(--uilo-shadow-sm);
  color: var(--uilo-color-action-primary-fg);
}

.home-cta__action--primary:hover {
  background: var(--uilo-color-action-primary-hover);
}

@media (max-width: 960px) {
  .home-cta {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 640px) {
  .home-cta {
    margin-top: var(--uilo-space-12);
    padding: var(--uilo-space-4);
  }
}
</style>
