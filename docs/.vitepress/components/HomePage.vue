<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { UButton } from '@uilo/kit-button';
import { UCard } from '@uilo/kit-card';
import { UInput } from '@uilo/kit-input';
import { USwitch } from '@uilo/kit-switch';
import { codeToHtml } from 'shiki';
import { useData } from 'vitepress';
import { computed, ref, watchEffect } from 'vue';

const { lang, isDark } = useData();
const isEn = computed(() => lang.value.startsWith('en'));
const input = ref('');
const enabled = ref(true);

const copy = computed(() =>
  isEn.value
    ? {
        eyebrow: 'UILO KIT',
        title: 'Desktop components,\nquiet by default.',
        lead: 'Neutral surfaces, compact density, and one accent color. 40 packages, design-token driven, dark mode included.',
        primary: 'Get started',
        secondary: 'Browse components',
        playground: 'Open playground',
        meta: ['Vue 3.5+', 'TypeScript', 'Dark mode'],
        features: [
          {
            index: '01',
            title: 'Desktop density',
            body: '13px body and 28/32/36 controls for dense desktop workflows.',
          },
          {
            index: '02',
            title: 'Token driven',
            body: 'Colors, spacing, radii, and shadows exposed as --uilo-* variables.',
          },
          {
            index: '03',
            title: 'Independent packages',
            body: 'Install only what you use; @uilo/kit re-exports everything.',
          },
          {
            index: '04',
            title: 'Accessible',
            body: 'Visible focus, keyboard paths, and sufficient contrast by default.',
          },
        ],
        quick: 'Quick start',
        quickBody: 'Install a component or the aggregate package.',
        cardTitle: 'Install app',
        cardBody: 'Choose a version and install it into your library.',
        cardInput: 'Application name',
        cardSwitch: 'Auto update',
        cardAction: 'Install',
        cardBadge: 'Stable',
      }
    : {
        eyebrow: 'UILO KIT',
        title: '桌面端基础组件库，\n安静而克制。',
        lead: '中性表面、紧凑密度、单一强调色。40 个独立组件，design token 驱动，内置深色模式。',
        primary: '快速开始',
        secondary: '浏览组件',
        playground: '打开演练场',
        meta: ['Vue 3.5+', 'TypeScript', '深色模式'],
        features: [
          {
            index: '01',
            title: '桌面紧凑',
            body: '13px 正文与 28/32/36 控件高度，面向高密度桌面工作流。',
          },
          {
            index: '02',
            title: 'Token 驱动',
            body: '颜色、间距、圆角与阴影统一走 --uilo-* 变量。',
          },
          {
            index: '03',
            title: '独立组件',
            body: '每个组件独立成包按需安装，@uilo/kit 统一聚合。',
          },
          { index: '04', title: '可访问', body: '焦点可见、键盘可达、对比度达标，尊重减少动效。' },
        ],
        quick: '快速开始',
        quickBody: '安装单个组件或聚合包。',
        cardTitle: '安装应用',
        cardBody: '选择版本并安装到你的应用库。',
        cardInput: '应用名称',
        cardSwitch: '自动更新',
        cardAction: '安装',
        cardBadge: '稳定版',
      },
);

const snippet = 'pnpm add @uilo/kit';
const codeHtml = ref('');
watchEffect(async () => {
  codeHtml.value = await codeToHtml(snippet, {
    lang: 'bash',
    theme: isDark.value ? 'github-dark' : 'github-light',
  });
});
</script>

<template>
  <div class="home">
    <section class="home-hero">
      <div class="home-hero__copy">
        <p class="home-eyebrow">{{ copy.eyebrow }}</p>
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
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px 72px;
}

.home-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 56px;
  align-items: center;
  padding: 72px 0 64px;
}

.home-eyebrow {
  margin: 0 0 14px;
  color: var(--uilo-color-action-primary);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
}

.home-title {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: 42px;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.18;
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
  height: 36px;
  padding: 0 18px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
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
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-canvas);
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
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-canvas);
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
  gap: 12px;
  margin-top: 24px;
}

.home-feature {
  padding: 20px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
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
    font-size: 32px;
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
  .home-features {
    grid-template-columns: 1fr;
  }

  .home-title {
    font-size: 28px;
  }
}
</style>
