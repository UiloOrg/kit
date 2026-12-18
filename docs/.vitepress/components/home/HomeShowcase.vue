<script setup lang="ts">
import { useLocalePath } from '@uilo/docs-theme/locale-path';

import ShowcaseFeedback from './showcase/ShowcaseFeedback.vue';
import ShowcaseForm from './showcase/ShowcaseForm.vue';
import ShowcaseStates from './showcase/ShowcaseStates.vue';
import ShowcaseTable from './showcase/ShowcaseTable.vue';

import type { HomeCopy } from '../home-copy';

defineProps<{
  copy: HomeCopy['showcase'];
}>();

const localePath = useLocalePath();
const previews = [ShowcaseStates, ShowcaseForm, ShowcaseTable, ShowcaseFeedback];
</script>

<template>
  <section class="home-showcase">
    <header class="home-showcase__header">
      <div>
        <p class="home-showcase__eyebrow">{{ copy.eyebrow }}</p>
        <h2>{{ copy.title }}</h2>
        <p class="home-showcase__body">{{ copy.body }}</p>
      </div>
      <a class="home-showcase__all" :href="localePath('/components/')">{{ copy.all }} →</a>
    </header>
    <div class="home-showcase__grid">
      <article v-for="(card, index) in copy.cards" :key="card.title" class="showcase-card">
        <header class="showcase-card__header">
          <h3>
            <a :href="localePath(card.link)">{{ card.title }}</a>
          </h3>
          <p>{{ card.body }}</p>
        </header>
        <div class="showcase-card__preview">
          <component :is="previews[index]" :labels="copy.preview" />
        </div>
        <a class="showcase-card__link" :href="localePath(card.link)"> {{ card.linkLabel }} → </a>
      </article>
    </div>
  </section>
</template>

<style scoped>
.home-showcase {
  margin-top: var(--uilo-space-16);
}

.home-showcase__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--uilo-space-6);
}

.home-showcase__eyebrow {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
  letter-spacing: 0.14em;
}

.home-showcase__header h2 {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.home-showcase__body {
  max-width: 640px;
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-relaxed);
}

.home-showcase__all {
  flex: none;
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-13);
  text-decoration: none;
}

.home-showcase__all:hover {
  text-decoration: underline;
}

.home-showcase__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--uilo-space-4);
  margin-top: var(--uilo-space-6);
}

.showcase-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  transition: border-color var(--uilo-duration-normal) var(--uilo-ease-out);
}

.showcase-card:hover {
  border-color: var(--uilo-color-border-default);
}

.showcase-card__header h3 {
  margin: 0;
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.showcase-card__header h3 a {
  color: var(--uilo-color-text-primary);
  text-decoration: none;
}

.showcase-card__header h3 a:hover {
  color: var(--uilo-color-action-primary);
}

.showcase-card__header p {
  margin: var(--uilo-space-1) 0 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.showcase-card__preview {
  display: flex;
  flex: 1;
  align-items: flex-start;
  min-height: 148px;
  margin-top: var(--uilo-space-3);
  padding: var(--uilo-space-4);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-canvas);
}

.showcase-card__preview > * {
  width: 100%;
  min-width: 0;
}

.showcase-card__link {
  margin-top: var(--uilo-space-3);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  text-decoration: none;
}

.showcase-card__link:hover {
  color: var(--uilo-color-action-primary);
}

@media (max-width: 960px) {
  .home-showcase__header {
    align-items: flex-start;
    flex-direction: column;
    gap: var(--uilo-space-3);
  }
}

@media (max-width: 640px) {
  .home-showcase {
    margin-top: var(--uilo-space-12);
  }

  .home-showcase__grid {
    grid-template-columns: 1fr;
  }
}
</style>
