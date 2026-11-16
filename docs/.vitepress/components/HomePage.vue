<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { UButton } from '@uilo/kit-button';
import { UCard } from '@uilo/kit-card';
import { UInput } from '@uilo/kit-input';
import { USwitch } from '@uilo/kit-switch';
import { codeToHtml } from 'shiki';
import { useData } from 'vitepress';
import { computed, ref, watchEffect } from 'vue';

import kitPackage from '../../../package.json';
import { shikiTheme } from '../shiki';
import { homeCopy } from './home-copy';

const { lang, isDark } = useData();
const isEn = computed(() => lang.value.startsWith('en'));
const version = kitPackage.version;
const input = ref('');
const enabled = ref(true);

const copy = computed(() => (isEn.value ? homeCopy.en : homeCopy.zh));

const snippet = 'pnpm add @uilo/kit';
const codeHtml = ref('');
watchEffect(async () => {
  codeHtml.value = await codeToHtml(snippet, {
    lang: 'bash',
    theme: isDark.value ? shikiTheme.dark : shikiTheme.light,
  });
});
</script>

<template>
  <div class="home">
    <section class="home-hero">
      <div class="home-hero__copy">
        <div class="home-eyebrow-row">
          <p class="home-eyebrow">{{ copy.eyebrow }}</p>
          <span class="home-version">v{{ version }}</span>
        </div>
        <h1 class="home-title">{{ copy.title }}</h1>
        <p class="home-lead">{{ copy.lead }}</p>
        <div class="home-actions">
          <a
            class="home-action home-action--primary"
            :href="isEn ? '/en/guide/getting-started' : '/guide/getting-started'"
          >
            {{ copy.primary }}
          </a>
          <a class="home-action" :href="isEn ? '/en/components/' : '/components/'">{{
            copy.secondary
          }}</a>
          <a class="home-link" :href="isEn ? '/en/playground' : '/playground'"
            >{{ copy.playground }} →</a
          >
          <a
            class="home-link"
            href="https://github.com/UiloOrg/kit"
            target="_blank"
            rel="noreferrer"
            >{{ copy.github }} ↗</a
          >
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
                <h3 class="preview-title">{{ copy.cardTitle }}</h3>
                <p class="preview-desc">{{ copy.cardBody }}</p>
              </div>
              <UBadge variant="success" :label="copy.cardBadge" />
            </div>
          </template>
          <div class="preview-form">
            <UInput v-model="input" :placeholder="copy.cardInput" />
            <div class="preview-row">
              <span>{{ copy.cardSwitch }}</span>
              <USwitch v-model="enabled" :label="copy.cardSwitch" />
            </div>
            <UButton variant="primary" block>{{ copy.cardAction }}</UButton>
          </div>
        </UCard>
      </div>
    </section>

    <section class="home-quick">
      <div class="home-quick__copy">
        <h2>{{ copy.quick }}</h2>
        <p>{{ copy.quickBody }}</p>
      </div>
      <!-- eslint-disable-next-line vue/no-v-html -- 固定安装命令，非用户输入 -->
      <div class="home-quick__code" v-html="codeHtml" />
    </section>

    <section class="home-features">
      <article v-for="feature in copy.features" :key="feature.index" class="home-feature">
        <span class="home-feature__index">{{ feature.index }}</span>
        <h3>{{ feature.title }}</h3>
        <p>{{ feature.body }}</p>
      </article>
    </section>
  </div>
</template>

<style scoped>
.home {
  position: relative;
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px 72px;
}

.home::before {
  position: absolute;
  z-index: -1;
  top: 0;
  right: 0;
  left: 0;
  height: 420px;
  background: radial-gradient(
    60% 60% at 50% 0%,
    color-mix(in oklch, var(--uilo-color-action-primary) 8%, transparent),
    transparent 70%
  );
  content: '';
  pointer-events: none;
}

.home-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 56px;
  align-items: center;
  padding: 72px 0 64px;
}

.home-eyebrow-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.home-eyebrow {
  margin: 0;
  color: var(--uilo-color-action-primary);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
}

.home-version {
  padding: 2px 7px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  color: var(--uilo-color-text-muted);
  font-size: 11px;
  line-height: 1.5;
}

.home-title {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: 48px;
  font-weight: 650;
  letter-spacing: -0.035em;
  line-height: 1.1;
  white-space: pre-line;
}

.home-lead {
  max-width: 480px;
  margin: 18px 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: 15px;
  line-height: 1.7;
}

.home-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 28px;
}

.home-action {
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 20px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-size: 13px;
  font-weight: 500;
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
  margin-left: 4px;
  color: var(--uilo-color-action-primary);
  font-size: 13px;
  text-decoration: none;
}

.home-link:hover {
  text-decoration: underline;
}

.home-meta {
  display: flex;
  gap: 16px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
  color: var(--uilo-color-text-muted);
  font-size: 12px;
}

.home-meta li::before {
  margin-right: 6px;
  content: '·';
}

.home-meta li:first-child::before {
  display: none;
}

.home-hero__preview {
  padding: 24px;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-2xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-md);
}

.preview-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.preview-title {
  margin: 0 0 4px;
  color: var(--uilo-color-text-primary);
  font-size: 14px;
  font-weight: 600;
}

.preview-desc {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: 12px;
  line-height: 1.5;
}

.preview-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 4px;
}

.preview-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--uilo-color-text-secondary);
  font-size: 13px;
}

.home-quick {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: 20px 24px;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.home-quick h2 {
  margin: 0 0 4px;
  font-size: 14px;
  font-weight: 600;
  color: var(--uilo-color-text-primary);
}

.home-quick p {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: 12px;
}

.home-quick__code {
  min-width: 280px;
}

.home-quick__code :deep(pre) {
  margin: 0;
  padding: 10px 14px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface) !important;
  font-family: var(--uilo-font-mono), serif;
  font-size: 12px;
}

.home-features {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-top: 24px;
}

.home-feature {
  padding: 20px;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  transition:
    border-color var(--uilo-duration-normal) var(--uilo-ease-out),
    box-shadow var(--uilo-duration-normal) var(--uilo-ease-out),
    transform var(--uilo-duration-normal) var(--uilo-ease-out);
}

.home-feature:hover {
  border-color: var(--uilo-color-border-default);
  box-shadow: var(--uilo-shadow-md);
  transform: translateY(-2px);
}

.home-feature__index {
  display: inline-block;
  margin-bottom: 14px;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono), serif;
  font-size: 11px;
}

.home-feature h3 {
  margin: 0 0 6px;
  color: var(--uilo-color-text-primary);
  font-size: 13px;
  font-weight: 600;
}

.home-feature p {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: 12px;
  line-height: 1.65;
}

@media (max-width: 960px) {
  .home-hero {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 48px 0 40px;
  }

  .home-title {
    font-size: 36px;
  }

  .home-features {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .home-quick {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }
}

@media (max-width: 640px) {
  .home {
    padding: 0 16px 48px;
  }

  .home-features {
    grid-template-columns: 1fr;
  }

  .home-title {
    font-size: 30px;
  }

  .home-quick {
    padding: 16px;
  }

  .home-quick__code {
    width: 100%;
    min-width: 0;
  }

  .home-quick__code :deep(pre) {
    overflow-x: auto;
  }
}
</style>
