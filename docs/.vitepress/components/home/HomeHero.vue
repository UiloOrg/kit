<script setup lang="ts">
import { useLocalePath } from '@uilo/docs-theme/locale-path';
import { DocCode } from '@uilo/docs-theme/theme';
import { withBase } from 'vitepress';

import InstallPreviewCard from './InstallPreviewCard.vue';

import type { HomeCopy } from '../home-copy';

defineProps<{
  copy: HomeCopy;
  version: string;
}>();

const localePath = useLocalePath();
const markLight = withBase('/brand/uilo-kit-mark.svg');
const markDark = withBase('/brand/uilo-kit-mark-dark.svg');
</script>

<template>
  <section class="home-hero">
    <div class="home-hero__copy">
      <div class="home-eyebrow-row">
        <img
          class="home-mark home-mark--light"
          :src="markLight"
          alt=""
          aria-hidden="true"
          width="24"
          height="24"
        />
        <img
          class="home-mark home-mark--dark"
          :src="markDark"
          alt=""
          aria-hidden="true"
          width="24"
          height="24"
        />
        <p class="home-eyebrow">{{ copy.eyebrow }}</p>
        <span class="home-version">v{{ version }}</span>
      </div>
      <h1 class="home-title">{{ copy.title }}</h1>
      <p class="home-lead">{{ copy.lead }}</p>
      <div class="home-actions">
        <a class="home-action home-action--primary" :href="localePath('/guide/getting-started')">
          {{ copy.primary }}
        </a>
        <a class="home-action" :href="localePath('/components/')">{{ copy.secondary }}</a>
        <a class="home-link" :href="localePath('/playground')">{{ copy.playground }} →</a>
        <a class="home-link" href="https://github.com/UiloOrg/kit" target="_blank" rel="noreferrer"
          >{{ copy.github }} ↗</a
        >
      </div>
      <DocCode
        class="home-install"
        :code="copy.install"
        language="bash"
        :copy-label="copy.copyLabel"
        :copied-label="copy.copiedLabel"
      />
      <ul class="home-meta">
        <li v-for="item in copy.meta" :key="item">{{ item }}</li>
      </ul>
    </div>

    <div class="home-hero__preview">
      <InstallPreviewCard :copy="copy.hero" />
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: var(--uilo-space-12);
  align-items: center;
  padding: calc(var(--uilo-space-16) + var(--uilo-space-2)) 0 var(--uilo-space-16);
}

.home-eyebrow-row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  margin-bottom: var(--uilo-space-4);
}

.home-mark {
  flex: none;
  width: var(--uilo-icon-size-24);
  height: var(--uilo-icon-size-24);
}

.home-mark--dark {
  display: none;
}

:global(html.dark) .home-mark--light {
  display: none;
}

:global(html.dark) .home-mark--dark {
  display: inline-block;
}

.home-eyebrow {
  margin: 0;
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
  letter-spacing: 0.14em;
}

.home-version {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.home-title {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-32);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: 1.12;
  white-space: pre-line;
}

.home-lead {
  max-width: 500px;
  margin: var(--uilo-space-4) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-16);
  line-height: var(--uilo-line-height-relaxed);
}

.home-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
  margin-top: var(--uilo-space-6);
}

.home-action {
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

.home-action:hover {
  border-color: var(--uilo-color-border-strong);
}

.home-action--primary {
  border-color: transparent;
  background: var(--uilo-color-action-primary);
  box-shadow: var(--uilo-shadow-sm);
  color: var(--uilo-color-action-primary-fg);
}

.home-action--primary:hover {
  background: var(--uilo-color-action-primary-hover);
}

.home-link {
  margin-left: var(--uilo-space-1);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-13);
  text-decoration: none;
}

.home-link:hover {
  text-decoration: underline;
}

.home-install {
  max-width: 520px;
  margin-top: var(--uilo-space-4);
}

.home-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
  margin: var(--uilo-space-4) 0 0;
  padding: 0;
  list-style: none;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.home-meta li::before {
  margin-right: var(--uilo-space-1);
  content: '·';
}

.home-meta li:first-child::before {
  display: none;
}

.home-hero__preview {
  padding: var(--uilo-space-6);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-md);
}

@media (max-width: 960px) {
  .home-hero {
    grid-template-columns: 1fr;
    gap: var(--uilo-space-8);
    padding: var(--uilo-space-12) 0 var(--uilo-space-10);
  }

  .home-title {
    font-size: var(--uilo-font-size-24);
  }
}

@media (max-width: 640px) {
  .home-title {
    font-size: var(--uilo-font-size-24);
  }

  .home-hero__preview {
    padding: var(--uilo-space-4);
  }

  .home-install {
    max-width: none;
  }
}
</style>
