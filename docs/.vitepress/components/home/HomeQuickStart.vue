<script setup lang="ts">
import type { HomeCopy } from '../home-copy';

defineProps<{
  copy: HomeCopy['quick'];
}>();
</script>

<template>
  <section class="home-quick">
    <header class="home-quick__header">
      <p class="home-quick__eyebrow">{{ copy.eyebrow }}</p>
      <h2>{{ copy.title }}</h2>
      <p class="home-quick__body">{{ copy.body }}</p>
    </header>
    <ol class="home-quick__steps">
      <li v-for="step in copy.steps" :key="step.index" class="quick-step">
        <span class="quick-step__index">{{ step.index }}</span>
        <h3>{{ step.title }}</h3>
        <p>{{ step.body }}</p>
        <pre class="quick-step__code"><code>{{ step.code }}</code></pre>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.home-quick {
  margin-top: var(--uilo-space-16);
  padding: var(--uilo-space-8);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-2xl);
  background: var(--uilo-color-bg-surface);
}

.home-quick__eyebrow {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
  letter-spacing: 0.14em;
}

.home-quick__header h2 {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.home-quick__body {
  max-width: 520px;
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-relaxed);
}

.home-quick__steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--uilo-space-4);
  margin: var(--uilo-space-6) 0 0;
  padding: 0;
  list-style: none;
}

.quick-step {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-canvas);
}

.quick-step__index {
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}

.quick-step h3 {
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.quick-step p {
  margin: var(--uilo-space-1) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.quick-step__code {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  margin: var(--uilo-space-3) 0 0;
  padding: var(--uilo-space-3);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

@media (max-width: 960px) {
  .home-quick__steps {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .home-quick {
    margin-top: var(--uilo-space-12);
    padding: var(--uilo-space-4);
  }
}
</style>
