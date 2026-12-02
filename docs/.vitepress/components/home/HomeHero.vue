<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { UButton } from '@uilo/kit-button';
import { UCard } from '@uilo/kit-card';
import { copyText } from '@uilo/kit-clipboard';
import { UIcon } from '@uilo/kit-icon';
import { UInput } from '@uilo/kit-input';
import { UProgress } from '@uilo/kit-progress';
import { USwitch } from '@uilo/kit-switch';
import { onBeforeUnmount, ref } from 'vue';

import { useLocalePath } from '../../locale-path';

import type { HomeCopy } from '../home-copy';

const props = defineProps<{
  copy: HomeCopy;
  version: string;
}>();

const localePath = useLocalePath();
const input = ref('');
const enabled = ref(true);
const copied = ref(false);
let timer: ReturnType<typeof setTimeout> | null = null;

const copyInstall = async (): Promise<void> => {
  try {
    await copyText(props.copy.install);
  } catch {
    return;
  }
  copied.value = true;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    copied.value = false;
  }, 1600);
};

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <section class="home-hero">
    <div class="home-hero__copy">
      <div class="home-eyebrow-row">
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
      <div class="home-install">
        <code class="home-install__command">{{ copy.install }}</code>
        <button
          type="button"
          class="home-install__copy"
          :aria-label="copied ? copy.copiedLabel : copy.copyLabel"
          :title="copied ? copy.copiedLabel : copy.copyLabel"
          @click="copyInstall"
        >
          <UIcon :name="copied ? 'check' : 'copy'" size="sm" />
          <span>{{ copied ? copy.copiedLabel : copy.copyLabel }}</span>
        </button>
      </div>
      <ul class="home-meta">
        <li v-for="item in copy.meta" :key="item">{{ item }}</li>
      </ul>
    </div>

    <div class="home-hero__preview">
      <UCard variant="raised" padding="md">
        <template #header>
          <div class="preview-header">
            <div>
              <h3 class="preview-title">{{ copy.hero.cardTitle }}</h3>
              <p class="preview-desc">{{ copy.hero.cardBody }}</p>
            </div>
            <UBadge variant="success" :label="copy.hero.cardBadge" />
          </div>
        </template>
        <div class="preview-form">
          <UInput v-model="input" :placeholder="copy.hero.cardInput" />
          <div class="preview-row">
            <span>{{ copy.hero.cardSwitch }}</span>
            <USwitch v-model="enabled" :label="copy.hero.cardSwitch" />
          </div>
          <UProgress :value="72" :label="copy.hero.progressLabel" show-label />
          <UButton variant="primary" block>{{ copy.hero.cardAction }}</UButton>
        </div>
        <div class="preview-list">
          <p class="preview-list__title">{{ copy.hero.listTitle }}</p>
          <div v-for="row in copy.hero.listRows" :key="row.name" class="preview-list__row">
            <span class="preview-list__name">{{ row.name }}</span>
            <span class="preview-list__version">{{ row.version }}</span>
            <UBadge variant="success" :label="row.status" />
          </div>
        </div>
      </UCard>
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
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  width: fit-content;
  max-width: 100%;
  margin-top: var(--uilo-space-4);
  padding: var(--uilo-space-1) var(--uilo-space-1) var(--uilo-space-1) var(--uilo-space-3);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
}

.home-install__command {
  overflow: hidden;
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.home-install__copy {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--uilo-space-2);
  height: 28px;
  padding: 0 var(--uilo-space-2);
  border: 0;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-family: inherit;
  font-size: var(--uilo-font-size-12);
  cursor: pointer;
}

.home-install__copy:hover {
  color: var(--uilo-color-text-primary);
}

.home-install__copy:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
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
  border-radius: var(--uilo-radius-2xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-md);
}

.preview-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--uilo-space-4);
}

.preview-title {
  margin: 0 0 var(--uilo-space-1);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.preview-desc {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.preview-form {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
  margin-top: var(--uilo-space-1);
}

.preview-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.preview-list {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  margin-top: var(--uilo-space-4);
  padding-top: var(--uilo-space-3);
  border-top: 1px solid var(--uilo-color-border-subtle);
}

.preview-list__title {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.preview-list__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}

.preview-list__name {
  overflow: hidden;
  color: var(--uilo-color-text-primary);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-list__version {
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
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
    width: 100%;
    justify-content: space-between;
  }
}
</style>
