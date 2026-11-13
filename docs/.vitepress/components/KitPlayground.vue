<script setup lang="ts">
import { codeToHtml } from 'shiki';
import { useData } from 'vitepress';
import {
  computed,
  defineAsyncComponent,
  markRaw,
  onMounted,
  ref,
  shallowRef,
  watch,
  type Component,
} from 'vue';

const { lang, isDark } = useData();

const modules = import.meta.glob('../../../packages/*/*/examples/*.vue');
const sources = import.meta.glob('../../../packages/*/*/examples/*.vue', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

const locale = computed(() => (lang.value.startsWith('en') ? 'en' : 'zh'));

interface Entry {
  key: string;
  group: string;
  name: string;
  base: string;
  files: Record<string, string>;
}

const entries = computed<Entry[]>(() => {
  const groups = new Map<string, Entry>();
  for (const path of Object.keys(modules)) {
    const match = path.match(/packages\/([^/]+)\/([^/]+)\/examples\/([^/]+)\.vue$/);
    if (!match) continue;
    const [, category, name, file] = match;
    const base = file.replace(/\.en-US$/, '');
    const key = `${category}/${name}/${base}`;
    const entry = groups.get(key) ?? { key, group: `${category}/${name}`, name, base, files: {} };
    entry.files[file === base ? 'default' : 'en'] = path;
    groups.set(key, entry);
  }
  return [...groups.values()].sort((left, right) => left.key.localeCompare(right.key));
});

const groups = computed(() => [...new Set(entries.value.map((entry) => entry.group))]);
const selected = ref('');
const query = () => {
  if (typeof window === 'undefined') return { component: '', example: '' };
  const params = new URLSearchParams(window.location.search);
  return { component: params.get('component') ?? '', example: params.get('example') ?? '' };
};

const pick = (entry: Entry): string | undefined =>
  locale.value === 'en'
    ? (entry.files.en ?? entry.files.default)
    : (entry.files.default ?? entry.files.en);

const current = computed(() => entries.value.find((entry) => entry.key === selected.value));
const preview = shallowRef<Component | null>(null);
const source = ref('');
const codeHtml = ref('');
const copied = ref(false);

const labels = computed(() =>
  locale.value === 'en'
    ? {
        title: 'Playground',
        example: 'Example',
        preview: 'Preview',
        code: 'Code',
        copy: 'Copy',
        copied: 'Copied',
        empty: 'Pick an example to preview.',
      }
    : {
        title: '演练场',
        example: '示例',
        preview: '预览',
        code: '代码',
        copy: '复制代码',
        copied: '已复制',
        empty: '选择一个示例开始预览。',
      },
);

const buttonText = (entry: Entry): string => {
  const label = entry.base.replace(/([a-z])([A-Z])/g, '$1 $2');
  return `${entry.name} · ${label}`;
};

const apply = async (): Promise<void> => {
  const entry = current.value;
  if (!entry) return;
  const file = pick(entry);
  const loader = file ? modules[file] : undefined;
  preview.value = loader ? markRaw(defineAsyncComponent(loader as () => Promise<Component>)) : null;
  const sourceLoader = file ? sources[file] : undefined;
  source.value = sourceLoader ? await sourceLoader() : '';
};

watch(current, apply, { immediate: false });
watch([source, isDark], async () => {
  if (!source.value) {
    codeHtml.value = '';
    return;
  }
  codeHtml.value = await codeToHtml(source.value, {
    lang: 'vue',
    theme: isDark.value ? 'github-dark' : 'github-light',
  });
});

const copy = async (): Promise<void> => {
  if (!source.value) return;
  await navigator.clipboard?.writeText(source.value);
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 1500);
};

onMounted(() => {
  const { component, example } = query();
  const target = entries.value.find(
    (entry) =>
      (component ? entry.name === component : true) && (example ? entry.base === example : true),
  );
  selected.value = target?.key ?? entries.value[0]?.key ?? '';
  void apply();
});
</script>

<template>
  <div class="playground">
    <aside class="playground__list">
      <h2>{{ labels.title }}</h2>
      <label class="playground__field">
        <span>{{ labels.example }}</span>
        <select v-model="selected" @change="apply">
          <optgroup v-for="group in groups" :key="group" :label="group">
            <option
              v-for="entry in entries.filter((item) => item.group === group)"
              :key="entry.key"
              :value="entry.key"
            >
              {{ buttonText(entry) }}
            </option>
          </optgroup>
        </select>
      </label>
      <div class="playground__preview">
        <h3>{{ labels.preview }}</h3>
        <component :is="preview" v-if="preview" />
        <p v-else class="playground__empty">{{ labels.empty }}</p>
      </div>
    </aside>
    <section class="playground__code">
      <div class="playground__bar">
        <h3>{{ labels.code }}</h3>
        <button type="button" @click="copy">{{ copied ? labels.copied : labels.copy }}</button>
      </div>
      <!-- eslint-disable-next-line vue/no-v-html -- 内容来自本地示例源码，非用户输入 -->
      <div v-if="codeHtml" class="playground__source" v-html="codeHtml" />
    </section>
  </div>
</template>

<style scoped>
.playground {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--uilo-space-4);
  margin-top: var(--uilo-space-4);
}

.playground__list h2 {
  margin: 0 0 var(--uilo-space-4);
  font-size: var(--uilo-font-size-18);
}

.playground__field {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
  color: var(--uilo-color-text-muted);
}

.playground__field select {
  height: 32px;
  padding: 0 var(--uilo-space-2);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.playground__field select:focus-visible {
  border-color: var(--uilo-color-action-primary);
  outline: 2px solid color-mix(in oklch, var(--uilo-color-action-primary) 24%, transparent);
  outline-offset: 1px;
}

.playground__preview {
  min-height: 160px;
  margin-top: var(--uilo-space-4);
  padding: var(--uilo-space-6);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-canvas);
}

.playground__preview > :deep(*) {
  max-width: 100%;
}

.playground__preview h3,
.playground__code h3 {
  margin: 0 0 var(--uilo-space-3);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
}

.playground__empty {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-13);
}

.playground__code {
  min-width: 0;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  overflow: hidden;
}

.playground__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--uilo-space-2) var(--uilo-space-4);
  border-bottom: 1px solid var(--uilo-color-border-default);
  background: var(--uilo-color-bg-subtle);
}

.playground__bar h3 {
  margin: 0;
}

.playground__bar button {
  height: 28px;
  padding: 0 var(--uilo-space-2);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  cursor: pointer;
}

.playground__source {
  max-height: 640px;
  overflow: auto;
  background: var(--uilo-color-bg-subtle);
}

.playground__source :deep(pre) {
  margin: 0;
  padding: var(--uilo-space-4);
  background: transparent !important;
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  line-height: 1.65;
}

@media (max-width: 640px) {
  .playground {
    grid-template-columns: 1fr;
  }
}
</style>
