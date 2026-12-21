<script setup lang="ts">
import { DocCode } from '@uilo/docs-theme/theme';

import { useLocalePath } from '../use-locale-path';

import type { HomeCopy } from '../home-copy';

defineProps<{
  copy: HomeCopy['skill'];
}>();

const localePath = useLocalePath();
</script>

<template>
  <section class="home-skill">
    <div class="home-skill__copy">
      <p class="home-skill__eyebrow">{{ copy.eyebrow }}</p>
      <h2>{{ copy.title }}</h2>
      <p class="home-skill__body">{{ copy.body }}</p>
      <a class="home-skill__link" :href="localePath(copy.link)">{{ copy.linkLabel }} →</a>
    </div>
    <DocCode class="home-skill__code" :code="copy.code" language="bash" />
  </section>
</template>

<style scoped>
.home-skill {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
  gap: var(--uilo-space-8);
  align-items: center;
  margin-top: var(--uilo-space-6);
  padding: var(--uilo-space-8);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
}

.home-skill__eyebrow {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
  letter-spacing: 0.14em;
}

.home-skill__copy h2 {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.home-skill__body {
  max-width: 520px;
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-relaxed);
}

.home-skill__link {
  display: inline-block;
  margin-top: var(--uilo-space-4);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-medium);
  text-decoration: none;
}

.home-skill__link:hover {
  text-decoration: underline;
}

.home-skill__code {
  min-width: 0;
}

@media (max-width: 960px) {
  .home-skill {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .home-skill {
    margin-top: var(--uilo-space-4);
    padding: var(--uilo-space-4);
  }
}
</style>
