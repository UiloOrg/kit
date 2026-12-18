<script setup lang="ts">
import {
  defineAsyncComponent,
  markRaw,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  type Component,
} from 'vue';

import { dirOfSlug } from '../../../scripts/lib/kit-package-identity.mjs';
import { packageMeta } from '../playground/meta';

import { installPreviewDpr } from './preview-dpr';
import { installPreviewTouch } from './preview-touch';
import './preview-touch.css';

if (typeof window !== 'undefined') {
  if (new URLSearchParams(window.location.search).get('touch') === '1') {
    installPreviewTouch();
  }
  installPreviewDpr();
}

const SOURCE_PARENT = 'uilo-device-preview';
const SOURCE_RUNNER = 'uilo-device-runner';

const modules = import.meta.glob('../../../packages/*/*/examples/*.vue') as Record<
  string,
  () => Promise<Component>
>;
const docsZh = import.meta.glob('../../zh-CN/components/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
const docsEn = import.meta.glob('../../components/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
const i18nMessages = import.meta.glob('../../../packages/*/*/src/i18n/*.json', {
  import: 'default',
  eager: true,
}) as Record<string, Record<string, string>>;

interface ExampleFile {
  default?: string;
  en?: string;
}

interface RunnerEntry {
  key: string;
  title: string;
  component: Component;
}

const component = ref('');
const exampleName = ref('');
const locale = ref('zh-CN');
const entries = shallowRef<RunnerEntry[]>([]);
const files = new Map<string, ExampleFile>();

/** 由生成元数据把文档 slug 映射回真实包目录。 */
const exampleDir = (): string => dirOfSlug(packageMeta, component.value) ?? exampleName.value;

const sourceOf = (): string | undefined => {
  const docs = locale.value === 'en-US' ? docsEn : docsZh;
  return docs[`../../${locale.value === 'en-US' ? '' : 'zh-CN/'}components/${component.value}.md`];
};

const docExamples = (source: string | undefined): { key: string; title: string }[] => {
  if (!source) return [];
  const result: { key: string; title: string }[] = [];
  for (const section of source.split(/\n###\s+/).slice(1)) {
    const title = section.split('\n')[0]?.trim();
    const key = section.match(/<ExampleBlock[^>]*example="([^"]+)"/)?.[1];
    if (title && key) result.push({ key, title });
  }
  return result;
};

const i18nFor = (): Record<string, string> => {
  const messages = new Map<string, string>();
  for (const [path, data] of Object.entries(i18nMessages)) {
    if (!path.includes(`/${exampleDir()}/src/i18n/${locale.value}.json`)) continue;
    for (const [key, value] of Object.entries(data)) messages.set(key, value);
  }
  return Object.fromEntries(messages);
};

const collectFiles = (): void => {
  files.clear();
  for (const path of Object.keys(modules)) {
    const match = path.match(/packages\/([^/]+)\/([^/]+)\/examples\/([^/]+)\.vue$/);
    if (!match) continue;
    const [, , name, file] = match;
    if (name !== exampleDir()) continue;
    const base = file.replace(/\.en-US$/, '');
    const entry = files.get(base) ?? {};
    if (file === base) entry.default = path;
    else entry.en = path;
    files.set(base, entry);
  }
};

const sortedKeys = (): string[] =>
  [...files.keys()].sort((left, right) => {
    if (left === 'BasicDemo') return -1;
    if (right === 'BasicDemo') return 1;
    return left.localeCompare(right);
  });

const pickPath = (file: ExampleFile | undefined): string | undefined =>
  locale.value === 'en-US' ? (file?.en ?? file?.default) : (file?.default ?? file?.en);

const resolveTitle = (
  key: string,
  showTitles: boolean,
  titles: Map<string, string>,
  messages: Record<string, string>,
): string => {
  if (!showTitles) return '';
  return titles.get(key) ?? messages[`examples.${key}`] ?? key;
};

const resolveEntry = (): void => {
  collectFiles();
  const parsed = docExamples(sourceOf());
  const order = parsed.length > 0 ? parsed.map((item) => item.key) : sortedKeys();
  const titles = new Map(parsed.map((item) => [item.key, item.title]));
  const messages = i18nFor();
  const showTitles = parsed.length > 1;
  entries.value = order
    .filter((key) => files.has(key))
    .map((key) => {
      const path = pickPath(files.get(key));
      const loader = path ? modules[path] : undefined;
      return {
        key,
        title: resolveTitle(key, showTitles, titles, messages),
        component: loader ? markRaw(defineAsyncComponent(loader)) : markRaw({ render: () => null }),
      };
    });
};

const alignTo = (id: string, remaining = 18): void => {
  const target = document.getElementById(`example-${id}`);
  if (!target) return;
  const top = window.scrollY + target.getBoundingClientRect().top - 8;
  window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
  if (remaining > 0) requestAnimationFrame(() => alignTo(id, remaining - 1));
};

const onMessage = (event: MessageEvent): void => {
  if (event.origin !== window.location.origin) return;
  const data = event.data as { source?: string; type?: string; id?: string };
  if (data?.source !== SOURCE_PARENT || data.type !== 'sync' || !data.id) return;
  alignTo(data.id);
};

onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  component.value = params.get('component') ?? '';
  exampleName.value = params.get('name') ?? '';
  locale.value = params.get('locale') === 'en-US' ? 'en-US' : 'zh-CN';
  resolveEntry();
  window.addEventListener('message', onMessage);
  if (window.parent !== window) {
    window.parent.postMessage({ source: SOURCE_RUNNER, type: 'ready' }, window.location.origin);
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('message', onMessage);
});
</script>

<template>
  <div class="example-runner">
    <section
      v-for="entry in entries"
      :id="`example-${entry.key}`"
      :key="entry.key"
      class="example-runner__item"
      :data-example="entry.key"
    >
      <h2 v-if="entry.title" class="example-runner__title">{{ entry.title }}</h2>
      <div class="example-runner__body">
        <component :is="entry.component" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.example-runner {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  gap: var(--uilo-space-4);
  padding: var(--uilo-space-4) var(--uilo-space-4) 100vh;
  background: var(--uilo-color-bg-canvas);
}

.example-runner__item {
  scroll-margin-top: var(--uilo-space-2);
}

.example-runner__title {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-20);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-snug);
}

.example-runner__body {
  padding: var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
}
</style>
