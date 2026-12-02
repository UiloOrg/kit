<script setup lang="ts">
import { UIcon, type IconName } from '@uilo/kit-icon';

import type { HomeFeature } from '../home-copy';

defineProps<{
  title: string;
  body: string;
  features: HomeFeature[];
}>();

const iconName = (name: string): IconName => name as IconName;
</script>

<template>
  <section class="home-features">
    <header class="home-features__header">
      <h2>{{ title }}</h2>
      <p>{{ body }}</p>
    </header>
    <div class="home-features__grid">
      <article v-for="feature in features" :key="feature.title" class="home-feature">
        <span class="home-feature__icon">
          <UIcon :name="iconName(feature.icon)" size="md" />
        </span>
        <h3>{{ feature.title }}</h3>
        <p>{{ feature.body }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.home-features {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
  margin-top: var(--uilo-space-16);
}

.home-features__header {
  max-width: 560px;
}

.home-features__header h2 {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.home-features__header p {
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-relaxed);
}

.home-features__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--uilo-space-4);
}

.home-feature {
  padding: var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  transition:
    border-color var(--uilo-duration-normal) var(--uilo-ease-out),
    box-shadow var(--uilo-duration-normal) var(--uilo-ease-out);
}

.home-feature:hover {
  border-color: var(--uilo-color-border-default);
  box-shadow: var(--uilo-shadow-sm);
}

.home-feature__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-control-height-lg);
  height: var(--uilo-control-height-lg);
  margin-bottom: var(--uilo-space-4);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-action-primary);
}

.home-feature h3 {
  margin: 0 0 var(--uilo-space-1);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.home-feature p {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-normal);
}

@media (max-width: 960px) {
  .home-features__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .home-features {
    margin-top: var(--uilo-space-12);
  }

  .home-features__grid {
    grid-template-columns: 1fr;
  }
}
</style>
