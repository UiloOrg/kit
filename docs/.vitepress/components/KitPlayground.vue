<script setup lang="ts">
/* eslint-disable no-console -- 演练场需要劫持控制台输出 */
import { codeToHtml } from 'shiki';
import { useData } from 'vitepress';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { createApp, type App } from 'vue';

import {
  compileSfc,
  describeError,
  formatArgs,
  loadModules,
  type ConsoleEntry,
} from '../playground/compile';

const { lang, isDark } = useData();

const modules = import.meta.glob('../../../packages/*/*/examples/*.vue');
const sources = import.meta.glob('../../../packages/*/*/examples/*.vue', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;
const componentLoaders = import.meta.glob('../../../packages/*/*/src/index.ts') as Record<
  string,
  () => Promise<Record<string, unknown>>
>;

const componentModules: Record<string, () => Promise<Record<string, unknown>>> = {};
for (const [path, loader] of Object.entries(componentLoaders)) {
  const match = path.match(/packages\/[^/]+\/([^/]+)\/src\/index\.ts$/);
  if (match) componentModules[`@uilo/kit-${match[1]}`] = loader;
}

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

const pick = (entry: Entry): string | undefined =>
  locale.value === 'en'
    ? (entry.files.en ?? entry.files.default)
    : (entry.files.default ?? entry.files.en);

const labels = computed(() =>
  locale.value === 'en'
    ? {
        example: 'Example',
        reset: 'Reset',
        copy: 'Copy',
        copied: 'Copied',
        console: 'Console',
        clear: 'Clear',
        empty: 'No logs yet.',
        compiling: 'Compiling…',
        ready: 'Live',
        error: 'Error',
        preview: 'Preview',
        editor: 'Editor',
      }
    : {
        example: '示例',
        reset: '重置',
        copy: '复制',
        copied: '已复制',
        console: '控制台',
        clear: '清空',
        empty: '暂无输出。',
        compiling: '编译中…',
        ready: '实时',
        error: '错误',
        preview: '预览',
        editor: '编辑',
      },
);

const selected = ref('');
const source = ref('');
const original = ref('');
const status = ref<'idle' | 'compiling' | 'ready' | 'error'>('idle');
const logs = ref<ConsoleEntry[]>([]);
const copied = ref(false);
const previewHost = ref<HTMLElement | null>(null);
const editor = ref<HTMLTextAreaElement | null>(null);
const highlightEl = ref<HTMLElement | null>(null);
const consoleList = ref<HTMLElement | null>(null);

let app: App | null = null;
let revision = 0;
let timer: ReturnType<typeof setTimeout> | null = null;
let styleNodes: HTMLStyleElement[] = [];
let restoreConsole: (() => void) | null = null;

const lineCount = computed(() => source.value.split('\n').length);

const current = computed(() => entries.value.find((entry) => entry.key === selected.value));

const pushLog = (level: ConsoleEntry['level'], text: string): void => {
  logs.value.push({ level, text, time: Date.now() });
  if (logs.value.length > 200) logs.value.splice(0, logs.value.length - 200);
  void nextTick(() => {
    if (consoleList.value) consoleList.value.scrollTop = consoleList.value.scrollHeight;
  });
};

const captureConsole = (): void => {
  if (restoreConsole) return;
  const original = {
    log: console.log.bind(console),
    info: console.info.bind(console),
    warn: console.warn.bind(console),
    error: console.error.bind(console),
  };
  const levels: ConsoleEntry['level'][] = ['log', 'info', 'warn', 'error'];
  for (const level of levels) {
    console[level] = (...args: unknown[]) => {
      pushLog(level, formatArgs(args));
      original[level](...args);
    };
  }
  restoreConsole = () => {
    console.log = original.log;
    console.info = original.info;
    console.warn = original.warn;
    console.error = original.error;
    restoreConsole = null;
  };
};

const clearStyles = (): void => {
  for (const node of styleNodes) node.remove();
  styleNodes = [];
};

const resetPreview = (): void => {
  app?.unmount();
  app = null;
  clearStyles();
  if (previewHost.value) previewHost.value.innerHTML = '';
};

const run = async (): Promise<void> => {
  if (!source.value.trim()) {
    status.value = 'idle';
    return;
  }
  const id = `playground-${++revision}`;
  status.value = 'compiling';
  try {
    const loaded = await loadModules(source.value, {
      load: async (pkg) => {
        if (pkg === '@uilo/kit')
          return (await import('@uilo/kit')) as unknown as Record<string, unknown>;
        const loader = componentModules[pkg];
        return loader ? loader() : undefined;
      },
    });
    const result = await compileSfc(source.value, id, loaded);
    resetPreview();
    for (const css of result.styles) {
      const node = document.createElement('style');
      node.dataset.playground = id;
      node.textContent = css;
      document.head.appendChild(node);
      styleNodes.push(node);
    }
    if (previewHost.value) {
      previewHost.value.innerHTML = '';
      app = createApp(result.component);
      app.config.warnHandler = (message) => pushLog('warn', message);
      app.config.errorHandler = (error) => pushLog('error', describeError(error));
      app.mount(previewHost.value);
    }
    status.value = 'ready';
  } catch (error) {
    status.value = 'error';
    pushLog('error', describeError(error));
  }
};

const schedule = (): void => {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => void run(), 400);
};

const loadExample = async (entry: Entry | undefined): Promise<void> => {
  if (!entry) return;
  const file = pick(entry);
  const loader = file ? sources[file] : undefined;
  source.value = loader ? await loader() : '';
  original.value = source.value;
  logs.value = [];
  await run();
};

const onSelect = async (): Promise<void> => {
  await loadExample(current.value);
};

const reset = async (): Promise<void> => {
  source.value = original.value;
  logs.value = [];
  await run();
};

const copy = async (): Promise<void> => {
  await navigator.clipboard?.writeText(source.value);
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 1500);
};

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key !== 'Tab') return;
  event.preventDefault();
  const target = event.target as HTMLTextAreaElement;
  const start = target.selectionStart;
  const end = target.selectionEnd;
  source.value = `${source.value.slice(0, start)}  ${source.value.slice(end)}`;
  void nextTick(() => {
    target.selectionStart = start + 2;
    target.selectionEnd = start + 2;
  });
};

const syncScroll = (): void => {
  if (!editor.value) return;
  const gutter = document.querySelector<HTMLElement>('.pg__gutter');
  if (gutter) gutter.scrollTop = editor.value.scrollTop;
  if (highlightEl.value) {
    highlightEl.value.scrollTop = editor.value.scrollTop;
    highlightEl.value.scrollLeft = editor.value.scrollLeft;
  }
};

const highlightEnabled = ref(true);
const highlighted = ref('');
watch(
  [source, isDark, highlightEnabled],
  async () => {
    if (!highlightEnabled.value || !source.value) {
      highlighted.value = '';
      return;
    }
    highlighted.value = await codeToHtml(source.value, {
      lang: 'vue',
      theme: isDark.value ? 'github-dark' : 'github-light',
    });
  },
  { immediate: true },
);

onMounted(async () => {
  captureConsole();
  const params = new URLSearchParams(window.location.search);
  const component = params.get('component') ?? '';
  const example = params.get('example') ?? '';
  const target = entries.value.find(
    (entry) =>
      (component ? entry.name === component : true) && (example ? entry.base === example : true),
  );
  selected.value = target?.key ?? entries.value[0]?.key ?? '';
  await loadExample(current.value);
});

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
  resetPreview();
  restoreConsole?.();
});
</script>

<template>
  <div class="pg">
    <header class="pg__toolbar">
      <label class="pg__field">
        <span>{{ labels.example }}</span>
        <select v-model="selected" @change="onSelect">
          <optgroup v-for="group in groups" :key="group" :label="group">
            <option
              v-for="entry in entries.filter((item) => item.group === group)"
              :key="entry.key"
              :value="entry.key"
            >
              {{ entry.name }} · {{ entry.base }}
            </option>
          </optgroup>
        </select>
      </label>
      <div class="pg__actions">
        <span class="pg__status" :data-state="status">
          {{
            status === 'compiling'
              ? labels.compiling
              : status === 'error'
                ? labels.error
                : labels.ready
          }}
        </span>
        <button type="button" @click="reset">{{ labels.reset }}</button>
        <button type="button" @click="copy">{{ copied ? labels.copied : labels.copy }}</button>
      </div>
    </header>

    <div class="pg__body">
      <section class="pg__left">
        <div class="pg__panel">
          <header class="pg__panel-head">{{ labels.preview }}</header>
          <div ref="previewHost" class="pg__preview" />
        </div>
        <div class="pg__console">
          <header class="pg__panel-head">
            <span>{{ labels.console }}</span>
            <button type="button" @click="logs = []">{{ labels.clear }}</button>
          </header>
          <ul ref="consoleList" class="pg__logs">
            <li v-if="!logs.length" class="pg__log pg__log--empty">{{ labels.empty }}</li>
            <li
              v-for="(entry, index) in logs"
              :key="index"
              class="pg__log"
              :data-level="entry.level"
            >
              <span class="pg__log-level">{{ entry.level }}</span>
              <span class="pg__log-text">{{ entry.text }}</span>
            </li>
          </ul>
        </div>
      </section>

      <section class="pg__editor-wrap">
        <header class="pg__panel-head">
          <span>{{ labels.editor }}</span>
          <button type="button" @click="highlightEnabled = !highlightEnabled">
            {{ highlightEnabled ? '高亮' : '纯文本' }}
          </button>
        </header>
        <div class="pg__editor">
          <div class="pg__gutter" aria-hidden="true">
            <span v-for="line in lineCount" :key="line">{{ line }}</span>
          </div>
          <div class="pg__code">
            <pre
              v-if="highlightEnabled"
              ref="highlightEl"
              class="pg__highlight"
              aria-hidden="true"
            ><!-- eslint-disable-next-line vue/no-v-html -- 本地示例源码高亮 -->
<code v-html="highlighted" /></pre>
            <textarea
              ref="editor"
              v-model="source"
              class="pg__textarea"
              :class="{ 'pg__textarea--overlay': highlightEnabled }"
              spellcheck="false"
              autocapitalize="off"
              autocomplete="off"
              @input="schedule"
              @keydown="onKeydown"
              @scroll="syncScroll"
            />
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.pg {
  margin-top: var(--uilo-space-4);
}

.pg__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
}

.pg__field {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--uilo-color-text-muted);
  font-size: 12px;
}

.pg__field select {
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-size: 13px;
}

.pg__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pg__actions button,
.pg__panel-head button {
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-size: 12px;
  cursor: pointer;
}

.pg__actions button:hover,
.pg__panel-head button:hover {
  border-color: var(--uilo-color-border-strong);
  color: var(--uilo-color-text-primary);
}

.pg__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--uilo-color-text-muted);
  font-size: 12px;
}

.pg__status::before {
  width: 6px;
  height: 6px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-text-muted);
  content: '';
}

.pg__status[data-state='ready']::before {
  background: var(--uilo-color-success, #16a34a);
}

.pg__status[data-state='error']::before {
  background: var(--uilo-color-danger, #dc2626);
}

.pg__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 12px;
  margin-top: 12px;
}

.pg__left {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.pg__panel,
.pg__console,
.pg__editor-wrap {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  overflow: hidden;
  background: var(--uilo-color-bg-surface);
}

.pg__panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 34px;
  padding: 0 10px;
  border-bottom: 1px solid var(--uilo-color-border-subtle);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.pg__preview {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  min-height: 280px;
  padding: 24px;
  background: var(--uilo-color-bg-canvas);
}

.pg__console {
  height: 180px;
}

.pg__logs {
  flex: 1;
  margin: 0;
  padding: 8px 10px;
  overflow: auto;
  background: var(--uilo-color-bg-canvas);
  font-family: var(--uilo-font-mono);
  font-size: 12px;
  line-height: 1.6;
  list-style: none;
}

.pg__log {
  display: flex;
  gap: 8px;
  color: var(--uilo-color-text-secondary);
  white-space: pre-wrap;
  word-break: break-word;
}

.pg__log--empty {
  color: var(--uilo-color-text-muted);
}

.pg__log-level {
  flex: 0 0 auto;
  width: 40px;
  color: var(--uilo-color-text-muted);
  text-transform: uppercase;
}

.pg__log[data-level='warn'] .pg__log-text {
  color: var(--uilo-color-warning, #b45309);
}

.pg__log[data-level='error'] .pg__log-text {
  color: var(--uilo-color-danger, #dc2626);
}

.pg__editor-wrap {
  height: 100%;
}

.pg__editor {
  display: flex;
  flex: 1;
  min-height: 480px;
  background: var(--uilo-color-bg-canvas);
}

.pg__gutter {
  display: flex;
  flex: 0 0 44px;
  flex-direction: column;
  align-items: flex-end;
  padding: 12px 8px 12px 0;
  overflow: hidden;
  border-right: 1px solid var(--uilo-color-border-subtle);
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
  font-size: 12px;
  line-height: 20px;
  user-select: none;
}

.pg__code {
  position: relative;
  flex: 1;
  min-width: 0;
}

.pg__highlight {
  position: absolute;
  inset: 0;
  margin: 0;
  padding: 12px 14px;
  overflow: hidden;
  pointer-events: none;
  font-family: var(--uilo-font-mono);
  font-size: 12px;
  line-height: 20px;
  white-space: pre;
  tab-size: 2;
}

.pg__highlight :deep(pre),
.pg__highlight :deep(code) {
  margin: 0;
  padding: 0;
  background: transparent !important;
  font: inherit;
  white-space: pre;
}

.pg__textarea {
  position: relative;
  z-index: 1;
  flex: 1;
  width: 100%;
  min-height: 480px;
  padding: 12px 14px;
  border: 0;
  background: transparent;
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: 12px;
  line-height: 20px;
  resize: none;
  outline: none;
  tab-size: 2;
}

.pg__textarea--overlay {
  color: transparent;
  caret-color: var(--uilo-color-text-primary);
}

.pg__textarea--overlay::selection {
  background: color-mix(in oklch, var(--uilo-color-action-primary) 24%, transparent);
}

@media (max-width: 960px) {
  .pg__body {
    grid-template-columns: 1fr;
  }

  .pg__editor {
    min-height: 360px;
  }

  .pg__textarea {
    min-height: 360px;
  }
}
</style>
