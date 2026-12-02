<script setup lang="ts">
import { copyText } from '@uilo/kit-clipboard';
import { UIcon } from '@uilo/kit-icon';
import { codeToHtml, type BundledLanguage } from 'shiki';
import { useData } from 'vitepress';
import { computed, onBeforeUnmount, ref, watchEffect } from 'vue';

import { shikiTheme } from '../shiki';

const props = withDefaults(
  defineProps<{
    code: string;
    language?: string;
    wrap?: boolean;
    copyable?: boolean;
    copyLabel?: string;
    copiedLabel?: string;
  }>(),
  {
    language: 'ts',
    wrap: false,
    copyable: true,
  },
);

const { lang, isDark } = useData();
const highlighted = ref('');
const copied = ref(false);
let revision = 0;
let timer: ReturnType<typeof setTimeout> | null = null;

const labels = computed(() =>
  lang.value.startsWith('en')
    ? { copy: props.copyLabel ?? 'Copy code', copied: props.copiedLabel ?? 'Copied' }
    : { copy: props.copyLabel ?? '复制代码', copied: props.copiedLabel ?? '已复制' },
);

watchEffect(async () => {
  const current = ++revision;
  try {
    const html = await codeToHtml(props.code, {
      lang: props.language as BundledLanguage,
      theme: isDark.value ? shikiTheme.dark : shikiTheme.light,
    });
    if (current === revision) highlighted.value = html;
  } catch {
    if (current === revision) highlighted.value = '';
  }
});

const copy = async (): Promise<void> => {
  try {
    await copyText(props.code);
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
  <div class="doc-code" :class="{ 'doc-code--wrap': wrap }">
    <div class="doc-code__tools">
      <span class="doc-code__lang">{{ language }}</span>
      <button
        v-if="copyable"
        type="button"
        class="doc-code__copy"
        :class="{ 'doc-code__copy--labeled': copyLabel }"
        :aria-label="copied ? labels.copied : labels.copy"
        :title="copied ? labels.copied : labels.copy"
        @click="copy"
      >
        <UIcon :name="copied ? 'check' : 'copy'" size="sm" />
        <span v-if="copyLabel">{{ copied ? labels.copied : labels.copy }}</span>
      </button>
    </div>
    <!-- eslint-disable-next-line vue/no-v-html -- 内容为本地代码经 shiki 高亮，非用户输入 -->
    <div v-if="highlighted" class="doc-code__body" v-html="highlighted" />
    <pre v-else class="doc-code__body doc-code__fallback"><code>{{ code }}</code></pre>
  </div>
</template>

<style scoped>
.doc-code {
  position: relative;
  overflow: hidden;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-code-bg);
  color: var(--uilo-color-neutral-100);
}

.doc-code__tools {
  position: absolute;
  z-index: 2;
  top: var(--uilo-space-2);
  right: var(--uilo-space-2);
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.doc-code__lang {
  color: var(--uilo-color-neutral-400);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-medium);
  user-select: none;
}

.doc-code__copy {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-neutral-400);
  cursor: pointer;
}

.doc-code__copy--labeled {
  width: auto;
  gap: var(--uilo-space-1);
  padding: 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}

.doc-code__copy:hover {
  border-color: var(--uilo-color-border-default);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
}

.doc-code__copy:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.doc-code__body {
  overflow-x: auto;
}

.doc-code__body :deep(pre) {
  margin: 0;
  padding: calc(var(--uilo-space-8) + var(--uilo-space-2)) var(--uilo-space-4) var(--uilo-space-4);
  background: transparent !important;
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-13);
  line-height: 1.7;
}

.doc-code--wrap .doc-code__body {
  overflow-x: hidden;
}

.doc-code--wrap .doc-code__body :deep(pre) {
  white-space: pre-wrap;
  overflow-wrap: break-word;
}

.doc-code__fallback {
  overflow-x: auto;
  margin: 0;
  padding: calc(var(--uilo-space-8) + var(--uilo-space-2)) var(--uilo-space-4) var(--uilo-space-4);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-13);
  line-height: 1.7;
}
</style>
