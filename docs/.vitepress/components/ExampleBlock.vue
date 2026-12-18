<script setup lang="ts">
import { withLocale } from '@uilo/docs-theme/locale-path';
import { DocCode } from '@uilo/docs-theme/theme';
import { useData, withBase } from 'vitepress';
import { computed, ref } from 'vue';

import { devicePreviewMessages } from './device-preview/i18n';
import { devicePreviewMode } from './device-preview/store';

const props = withDefaults(
  defineProps<{
    source: string;
    component?: string;
    example?: string;
    flush?: boolean;
    playground?: boolean;
  }>(),
  { playground: true },
);
const open = ref(false);
const { lang } = useData();

const labels = computed(() =>
  lang.value.startsWith('en')
    ? { show: 'View code', hide: 'Hide code', playground: 'Open in playground' }
    : { show: '查看代码', hide: '收起代码', playground: '在演练场打开' },
);
const exampleId = computed(() => (props.example ? `example-${props.example}` : undefined));
const showCode = computed(() => open.value || devicePreviewMode.value);
const previewMessages = computed(() => devicePreviewMessages(lang.value));

const playground = computed(() => {
  if (props.playground === false) return false;
  const prefix = withBase(withLocale('/playground', lang.value));
  const params = new URLSearchParams();
  if (props.component) params.set('component', props.component);
  if (props.example) params.set('example', props.example);
  const query = params.toString();
  return query ? `${prefix}?${query}` : prefix;
});
</script>

<template>
  <div
    :id="exampleId"
    class="example"
    :class="{ 'example--flush': flush }"
    :data-component="component"
    :data-example="example"
  >
    <div v-if="!devicePreviewMode" class="example__preview vp-raw">
      <ClientOnly><slot /></ClientOnly>
    </div>
    <DocCode v-if="showCode" class="example__code" :code="source" language="vue" />
    <div class="example__bar">
      <button v-if="!devicePreviewMode" type="button" class="example__toggle" @click="open = !open">
        {{ open ? labels.hide : labels.show }}
      </button>
      <span v-else class="example__label">{{ previewMessages.codeLabel }}</span>
      <a v-if="playground !== false" class="example__playground" :href="playground">{{
        labels.playground
      }}</a>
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

.example__label {
  padding: var(--uilo-space-2) var(--uilo-space-4);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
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
  border-top: 1px solid var(--uilo-color-border-subtle);
  border-radius: 0;
}
</style>
