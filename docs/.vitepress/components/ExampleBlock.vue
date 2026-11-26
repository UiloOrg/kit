<script setup lang="ts">
import { codeToHtml } from 'shiki';
import { useData } from 'vitepress';
import { computed, ref, watchEffect } from 'vue';

import { withLocale } from '../locale-path';
import { shikiTheme } from '../shiki';

const props = defineProps<{
  source: string;
  component?: string;
  example?: string;
  flush?: boolean;
}>();
const open = ref(false);
const { lang, isDark } = useData();
const highlighted = ref('');
let revision = 0;

const labels = computed(() =>
  lang.value.startsWith('en')
    ? { show: 'View code', hide: 'Hide code', playground: 'Open in playground' }
    : { show: '查看代码', hide: '收起代码', playground: '在演练场打开' },
);

const playground = computed(() => {
  const prefix = withLocale('/playground', lang.value);
  const params = new URLSearchParams();
  if (props.component) params.set('component', props.component);
  if (props.example) params.set('example', props.example);
  const query = params.toString();
  return query ? `${prefix}?${query}` : prefix;
});

watchEffect(async () => {
  if (!open.value) return;
  const current = ++revision;
  const html = await codeToHtml(props.source, {
    lang: 'vue',
    theme: isDark.value ? shikiTheme.dark : shikiTheme.light,
  });
  if (current === revision) highlighted.value = html;
});
</script>

<template>
  <div class="example" :class="{ 'example--flush': flush }">
    <div class="example__preview vp-raw"><slot /></div>
    <!-- eslint-disable-next-line vue/no-v-html -- 内容来自本地示例源码，非用户输入 -->
    <div v-if="open" class="example__code" v-html="highlighted" />
    <div class="example__bar">
      <button type="button" class="example__toggle" @click="open = !open">
        {{ open ? labels.hide : labels.show }}
      </button>
      <a class="example__playground" :href="playground">{{ labels.playground }}</a>
    </div>
  </div>
</template>

<style scoped>
.example {
  margin: var(--uilo-space-3) 0 var(--uilo-space-6);
  overflow: hidden;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.example__preview {
  padding: var(--uilo-space-6);
  background: var(--uilo-color-bg-canvas);
}

/* 页面骨架类示例贴边展示，避免预览内边距掩盖侧栏/页头的贴边效果 */
.example--flush .example__preview {
  padding: 0;
}

.example__bar {
  display: flex;
  min-height: 34px;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--uilo-color-border-subtle);
  background: var(--uilo-color-bg-surface);
}

.example__toggle {
  padding: var(--uilo-space-2) var(--uilo-space-4);
  border: 0;
  background: transparent;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  cursor: pointer;
  text-align: left;
}

.example__playground {
  padding: var(--uilo-space-2) var(--uilo-space-4);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
  text-decoration: none;
}

.example__playground:hover {
  text-decoration: underline;
}

.example__code {
  overflow: auto;
  border-top: 1px solid var(--uilo-color-border-subtle);
  background: var(--uilo-color-code-bg);
  color: var(--uilo-color-neutral-100);
}

.example__code :deep(pre) {
  margin: 0;
  padding: var(--uilo-space-4);
  background: transparent !important;
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-13);
  line-height: 1.7;
}
</style>
