<script setup lang="ts">
/* eslint-disable no-console -- 演练场需要劫持控制台输出 */
import { useData } from 'vitepress';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { createApp, type App } from 'vue';

import {
  compileSfc,
  describeError,
  formatArgs,
  loadModules,
  type CompileResult,
  type ConsoleEntry,
} from '../playground/compile';
import { createEditor, type EditorHandle } from '../playground/editor';
import { AUTO_RUN_DELAY, isIncompleteError, isLikelyIncomplete } from '../playground/guard';

const { lang } = useData();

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
        run: 'Run',
        reset: 'Reset',
        copy: 'Copy',
        copied: 'Copied',
        console: 'Console',
        clear: 'Clear',
        empty: 'No logs yet.',
        compiling: 'Compiling…',
        waiting: 'Waiting for complete code',
        ready: 'Live',
        error: 'Error',
        preview: 'Preview',
        editor: 'Editor',
        shortcut: '⌘/Ctrl + Enter',
      }
    : {
        example: '示例',
        run: '运行',
        reset: '重置',
        copy: '复制',
        copied: '已复制',
        console: '控制台',
        clear: '清空',
        empty: '暂无输出。',
        compiling: '编译中…',
        waiting: '等待补全',
        ready: '实时',
        error: '错误',
        preview: '预览',
        editor: '编辑',
        shortcut: '⌘/Ctrl + Enter',
      },
);

const selected = ref('');
const source = ref('');
const original = ref('');
const status = ref<'idle' | 'compiling' | 'waiting' | 'ready' | 'error'>('idle');
const logs = ref<ConsoleEntry[]>([]);
const copied = ref(false);
const previewHost = ref<HTMLElement | null>(null);
const editorHost = ref<HTMLElement | null>(null);
const consoleList = ref<HTMLElement | null>(null);

let app: App | null = null;
let editor: EditorHandle | null = null;
let revision = 0;
let timer: ReturnType<typeof setTimeout> | null = null;
let styleNodes: HTMLStyleElement[] = [];
let restoreConsole: (() => void) | null = null;
let detachErrorCapture: (() => void) | null = null;

const current = computed(() => entries.value.find((entry) => entry.key === selected.value));

const statusText = computed(() => {
  switch (status.value) {
    case 'compiling':
      return labels.value.compiling;
    case 'waiting':
      return labels.value.waiting;
    case 'error':
      return labels.value.error;
    default:
      return labels.value.ready;
  }
});

const pushLog = (level: ConsoleEntry['level'], text: string): void => {
  logs.value.push({ level, text, time: Date.now() });
  if (logs.value.length > 200) logs.value.splice(0, logs.value.length - 200);
  void nextTick(() => {
    if (consoleList.value) consoleList.value.scrollTop = consoleList.value.scrollHeight;
  });
};

const captureConsole = (): void => {
  if (restoreConsole) return;
  const raw = {
    log: console.log.bind(console),
    info: console.info.bind(console),
    warn: console.warn.bind(console),
    error: console.error.bind(console),
  };
  const levels: ConsoleEntry['level'][] = ['log', 'info', 'warn', 'error'];
  for (const level of levels) {
    console[level] = (...args: unknown[]) => {
      pushLog(level, formatArgs(args));
      raw[level](...args);
    };
  }
  restoreConsole = () => {
    console.log = raw.log;
    console.info = raw.info;
    console.warn = raw.warn;
    console.error = raw.error;
    restoreConsole = null;
  };
};

const clearStyles = (): void => {
  for (const node of styleNodes) node.remove();
  styleNodes = [];
};

const isPreviewError = (error: unknown): boolean =>
  error instanceof Error && /\bplayground_\d+\b/.test(error.stack ?? '');

const captureRuntimeErrors = (): void => {
  if (detachErrorCapture) return;
  const onError = (event: ErrorEvent): void => {
    const error = event.error ?? event.message;
    if (!isPreviewError(error)) return;
    pushLog('error', describeError(error));
    event.preventDefault();
  };
  const onRejection = (event: PromiseRejectionEvent): void => {
    if (!isPreviewError(event.reason)) return;
    pushLog('error', describeError(event.reason));
    event.preventDefault();
  };
  window.addEventListener('error', onError);
  window.addEventListener('unhandledrejection', onRejection);
  detachErrorCapture = () => {
    window.removeEventListener('error', onError);
    window.removeEventListener('unhandledrejection', onRejection);
    detachErrorCapture = null;
  };
};

const resetPreview = (): void => {
  if (app) {
    try {
      app.unmount();
    } catch (error) {
      pushLog('warn', describeError(error));
    }
    app = null;
  }
  clearStyles();
  if (previewHost.value) previewHost.value.replaceChildren();
};

const applyStyles = (id: string, styles: string[]): void => {
  for (const css of styles) {
    const node = document.createElement('style');
    node.dataset.playground = id;
    node.textContent = css;
    document.head.appendChild(node);
    styleNodes.push(node);
  }
};

const mountPreview = (result: CompileResult, id: string): boolean => {
  let failed = false;
  const nextApp = createApp(result.component);
  nextApp.config.warnHandler = (message) => pushLog('warn', message);
  nextApp.config.errorHandler = (error) => {
    failed = true;
    pushLog('error', describeError(error));
  };
  const staging = document.createElement('div');
  try {
    nextApp.mount(staging);
  } catch (error) {
    try {
      nextApp.unmount();
    } catch {
      // 挂载失败的实例可能已部分销毁，忽略清理异常
    }
    throw error;
  }
  if (failed || !previewHost.value) {
    nextApp.unmount();
    return false;
  }
  resetPreview();
  applyStyles(id, result.styles);
  previewHost.value.replaceChildren(...staging.childNodes);
  app = nextApp;
  return true;
};

const run = async (auto = false): Promise<void> => {
  if (!source.value.trim()) {
    status.value = 'idle';
    return;
  }
  if (auto && isLikelyIncomplete(source.value)) {
    status.value = 'waiting';
    return;
  }
  const currentRevision = ++revision;
  const id = `playground-${currentRevision}`;
  status.value = 'compiling';
  try {
    const loaded = await loadModules(source.value, {
      load: async (pkg) => {
        if (pkg === '@uilo/kit') {
          return (await import('@uilo/kit')) as unknown as Record<string, unknown>;
        }
        const loader = componentModules[pkg];
        return loader ? loader() : undefined;
      },
    });
    const result = await compileSfc(source.value, id, loaded);
    if (currentRevision !== revision) return;
    status.value = mountPreview(result, id) ? 'ready' : 'error';
  } catch (error) {
    if (currentRevision !== revision) return;
    if (auto && isIncompleteError(error)) {
      status.value = 'waiting';
      return;
    }
    status.value = 'error';
    pushLog('error', describeError(error));
  }
};

const schedule = (): void => {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (editor?.isComposing() || isLikelyIncomplete(source.value)) {
    status.value = 'waiting';
    return;
  }
  timer = setTimeout(() => {
    timer = null;
    void run(true);
  }, AUTO_RUN_DELAY);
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

watch(source, (value) => {
  editor?.setDoc(value);
});

onMounted(async () => {
  captureConsole();
  captureRuntimeErrors();
  const params = new URLSearchParams(window.location.search);
  const component = params.get('component') ?? '';
  const example = params.get('example') ?? '';
  const target = entries.value.find(
    (entry) =>
      (component ? entry.name === component : true) && (example ? entry.base === example : true),
  );
  selected.value = target?.key ?? entries.value[0]?.key ?? '';
  await loadExample(current.value);
  if (editorHost.value) {
    editor = createEditor(editorHost.value, source.value, {
      onChange: (value) => {
        source.value = value;
        schedule();
      },
      onRun: () => void run(),
    });
    editor.focus();
  }
});

onBeforeUnmount(() => {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  detachErrorCapture?.();
  resetPreview();
  editor?.destroy();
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
        <span class="pg__status" :data-state="status">{{ statusText }}</span>
        <button type="button" :title="labels.shortcut" @click="run()">{{ labels.run }}</button>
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
        </header>
        <div ref="editorHost" class="pg__editor-host" />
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

.pg__status[data-state='waiting']::before {
  background: var(--uilo-color-state-warning, #b45309);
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

.pg__editor-host {
  flex: 1;
  height: 516px;
  overflow: hidden;
}

.pg__editor-host :deep(.cm-editor) {
  height: 100%;
}

@media (max-width: 960px) {
  .pg__body {
    grid-template-columns: minmax(0, 1fr);
  }

  .pg__editor-host {
    height: 380px;
  }
}

@media (max-width: 640px) {
  .pg__toolbar {
    flex-wrap: wrap;
    align-items: stretch;
  }

  .pg__field {
    flex: 1 1 100%;
  }

  .pg__field select {
    flex: 1;
    min-width: 0;
  }

  .pg__actions {
    flex-wrap: wrap;
  }
}
</style>
