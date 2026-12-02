<script setup lang="ts">
import type { HomeStatLabels } from '../home-copy';

defineProps<{
  labels: HomeStatLabels;
  values: {
    components: number;
    packages: number;
    categories: number;
    themes: number;
  };
}>();
</script>

<template>
  <dl class="home-stats">
    <div class="home-stat">
      <dt>{{ labels.components }}</dt>
      <dd>{{ values.components }}</dd>
    </div>
    <div class="home-stat">
      <dt>{{ labels.packages }}</dt>
      <dd>{{ values.packages }}</dd>
    </div>
    <div class="home-stat">
      <dt>{{ labels.categories }}</dt>
      <dd>{{ values.categories }}</dd>
    </div>
    <div class="home-stat">
      <dt>{{ labels.themes }}</dt>
      <dd>{{ values.themes }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.home-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 0;
  padding: 0;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
}

.home-stat {
  display: flex;
  flex-direction: column-reverse;
  gap: var(--uilo-space-1);
  padding: var(--uilo-space-4) var(--uilo-space-6);
  border-left: 1px solid var(--uilo-color-border-subtle);
}

.home-stat:first-child {
  border-left: 0;
}

.home-stat dd {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  font-variant-numeric: tabular-nums;
  line-height: var(--uilo-line-height-tight);
}

.home-stat dt {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

@media (max-width: 640px) {
  .home-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .home-stat {
    padding: var(--uilo-space-4);
  }

  .home-stat:nth-child(3) {
    border-left: 0;
  }

  .home-stat:nth-child(n + 3) {
    border-top: 1px solid var(--uilo-color-border-subtle);
  }
}
</style>
