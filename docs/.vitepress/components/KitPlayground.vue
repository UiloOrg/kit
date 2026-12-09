<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UDropdown } from '@uilo/kit-dropdown';
import { USelect } from '@uilo/kit-select';
import { USwitch } from '@uilo/kit-switch';
import { Repl } from '@vue/repl';
import { useData } from 'vitepress';
import {
  computed,
  defineAsyncComponent,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type CSSProperties,
} from 'vue';

import { applyMonacoNls } from '../playground/monaco-nls';
import {
  applyPlaygroundConfig,
  createPlaygroundStore,
  playgroundHeadHTML,
} from '../playground/repl';

import ResponsivePreviewControl from './ResponsivePreviewControl.vue';
import { DEVICE_PRESETS, IPHONE_PRESET, type DevicePreset } from './device-preview/i18n';
import {
  devicePreviewDevice,
  loadDevicePreviewState,
  setDevicePreviewDevice,
} from './device-preview/store';
import { usePreviewFitScale } from './preview-fit';

const Monaco = defineAsyncComponent(() => import('@vue/repl/monaco-editor'));

const { lang, isDark } = useData();

const modules = import.meta.glob('../../../packages/*/*/examples/*.vue');
const sources = import.meta.glob('../../../packages/*/*/examples/*.vue', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;
const i18nMessages = import.meta.glob('../../../packages/*/*/src/i18n/*.json', {
  import: 'default',
  eager: true,
}) as Record<string, Record<string, string>>;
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
const readmeZh = import.meta.glob('../../../packages/*/*/README.zh-CN.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
const readmeEn = import.meta.glob('../../../packages/*/*/README.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

interface PackageJson {
  name?: string;
  uilo?: { name?: string; titles?: Record<string, string> };
}

const packageJson = import.meta.glob('../../../packages/*/*/package.json', {
  import: 'default',
  eager: true,
}) as Record<string, PackageJson>;

const locale = computed(() => (lang.value.startsWith('en') ? 'en' : 'zh'));
watch(locale, applyMonacoNls, { immediate: true });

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

const pick = (entry: Entry): string | undefined =>
  locale.value === 'en'
    ? (entry.files.en ?? entry.files.default)
    : (entry.files.default ?? entry.files.en);

const labels = computed(() =>
  locale.value === 'en'
    ? {
        example: 'Example',
        run: 'Reload',
        reset: 'Reset',
        copy: 'Copy',
        copied: 'Copied',
        ready: 'Live',
        error: 'Error',
        shortcut: 'Reload preview',
        showError: 'Show error',
        autoSave: 'Auto save',
        actions: 'Actions',
      }
    : {
        example: '示例',
        run: '重新加载',
        reset: '重置',
        copy: '复制',
        copied: '已复制',
        ready: '实时',
        error: '错误',
        shortcut: '重新加载预览',
        showError: '显示错误',
        autoSave: '自动保存',
        actions: '操作',
      },
);

const store = createPlaygroundStore();
const previewOptions = { headHTML: playgroundHeadHTML };
const showError = ref(
  typeof localStorage === 'undefined' || localStorage.getItem('repl_show_error') !== 'false',
);
const autoSave = ref(true);
const replKey = ref(0);
const editorOptions = computed(() => ({
  showErrorText: false as const,
  autoSaveText: false as const,
}));
const selected = ref('');
const source = ref('');
const original = ref('');
const status = ref<'idle' | 'ready' | 'error'>('idle');
const copied = ref(false);
interface ReplHandle {
  reload: () => void;
}

const replRef = ref<ReplHandle | null>(null);
const menuOpen = ref(false);

const PREVIEW_STORAGE_KEY = 'uilo_playground_preview';
const responsivePreview = ref(false);
const previewDevice = devicePreviewDevice;
const previewPreset = computed(
  () => DEVICE_PRESETS.find((preset) => preset.id === previewDevice.value) ?? IPHONE_PRESET,
);
const replHost = ref<HTMLElement | null>(null);
const previewStage = ref<HTMLElement | null>(null);
const previewScale = usePreviewFitScale(previewStage, previewPreset, responsivePreview);
const previewStyle = computed<CSSProperties>(() => {
  if (!responsivePreview.value) return {};
  return {
    '--pg-preview-width': `${previewPreset.value.width}px`,
    '--pg-preview-height': `${previewPreset.value.height}px`,
    '--pg-preview-scale': `${previewScale.value}`,
  } as CSSProperties;
});

let stageRequest = 0;

const syncPreviewTouch = (): void => {
  const frame = previewStage.value?.querySelector<HTMLIFrameElement>('iframe');
  const doc = frame?.contentDocument;
  if (!doc) return;
  doc.documentElement.toggleAttribute('data-uilo-touch', responsivePreview.value);
};

const bindPreviewStage = (el: HTMLElement): void => {
  el.removeEventListener('load', syncPreviewTouch, true);
  el.addEventListener('load', syncPreviewTouch, true);
  void nextTick(syncPreviewTouch);
};

const resolveStage = (attempt = 0): void => {
  const next = replHost.value?.querySelector<HTMLElement>('.output-container') ?? null;
  if (next) {
    previewStage.value = next;
    bindPreviewStage(next);
    syncPreviewTouch();
    return;
  }
  if (attempt >= 10) return;
  stageRequest = requestAnimationFrame(() => resolveStage(attempt + 1));
};

const loadResponsivePreview = (): void => {
  if (typeof localStorage === 'undefined') return;
  try {
    responsivePreview.value = localStorage.getItem(PREVIEW_STORAGE_KEY) === 'true';
  } catch {
    // 隐私模式或存储不可用时保持内存状态
  }
};

const selectPreviewDevice = (value: DevicePreset['id']): void => {
  setDevicePreviewDevice(value);
};

const current = computed(() => entries.value.find((entry) => entry.key === selected.value));

const i18nFor = (entry: Entry): Record<string, string> => {
  const [category, name] = entry.group.split('/');
  const file = locale.value === 'en' ? 'en-US.json' : 'zh-CN.json';
  return i18nMessages[`../../../packages/${category}/${name}/src/i18n/${file}`] ?? {};
};

const packageFor = (entry: Entry): PackageJson | undefined => {
  const [category, name] = entry.group.split('/');
  return packageJson[`../../../packages/${category}/${name}/package.json`];
};

/** 组件页用目录名作 slug，非组件页用包名去 scope（如 kit-canvas）。 */
const docSlug = (entry: Entry): string => {
  const pkg = packageFor(entry);
  if (typeof pkg?.uilo?.name === 'string') return entry.name;
  return pkg?.name?.replace('@uilo/', '') ?? entry.name;
};

const packageTitle = (entry: Entry): string | undefined => i18nFor(entry)['meta.title'];

const docSource = (entry: Entry): string | undefined => {
  const slug = docSlug(entry);
  return locale.value === 'en'
    ? docsEn[`../../components/${slug}.md`]
    : docsZh[`../../zh-CN/components/${slug}.md`];
};

const docTitle = (entry: Entry): string | undefined =>
  docSource(entry)
    ?.match(/^---[\s\S]*?^title:\s*(.+)$/m)?.[1]
    ?.trim();
const docExampleTitles = (entry: Entry): Record<string, string> => {
  const source = docSource(entry);
  if (!source) return {};
  const titles: Record<string, string> = {};
  for (const section of source.split(/\n###\s+/).slice(1)) {
    const title = section.split('\n')[0]?.trim();
    const example = section.match(/<ExampleBlock[^>]*example="([^"]+)"/)?.[1];
    if (title && example) titles[example] = title;
  }
  return titles;
};

const readmeExampleTitles = (entry: Entry): Record<string, string> => {
  const [category, name] = entry.group.split('/');
  const source =
    locale.value === 'en'
      ? readmeEn[`../../../packages/${category}/${name}/README.md`]
      : readmeZh[`../../../packages/${category}/${name}/README.zh-CN.md`];
  const titles: Record<string, string> = {};
  for (const line of source?.split('\n') ?? []) {
    const match = line.match(/^- `([^`]+)\.vue`[：:]\s*(.+)$/);
    if (!match) continue;
    titles[match[1].replace(/\.en-US$/, '')] = match[2].trim();
  }
  return titles;
};

/** 单示例页面不生成 `###` 标题，通用示例名与 @uilo/cli-docs 内置标题保持一致。 */
const COMMON_EXAMPLE_TITLES: Record<string, { en: string; zh: string }> = {
  BasicDemo: { en: 'Basic usage', zh: '基础用法' },
  FeaturesDemo: { en: 'Features', zh: '功能示例' },
  StatesDemo: { en: 'States', zh: '状态' },
  SizesDemo: { en: 'Sizes and states', zh: '尺寸与状态' },
  ShapesDemo: { en: 'Shapes and styles', zh: '形状与样式' },
  NumbersDemo: { en: 'Values and states', zh: '数值与状态' },
};

const commonExampleTitle = (entry: Entry): string | undefined => {
  const titles = COMMON_EXAMPLE_TITLES[entry.base];
  return titles ? (locale.value === 'en' ? titles.en : titles.zh) : undefined;
};

const exampleLabel = (entry: Entry): string =>
  i18nFor(entry)[`examples.${entry.base}`] ??
  docExampleTitles(entry)[entry.base] ??
  readmeExampleTitles(entry)[entry.base] ??
  commonExampleTitle(entry) ??
  entry.base;
const selectOptions = computed(() =>
  entries.value.map((entry) => ({
    label: exampleLabel(entry),
    value: entry.key,
    group: docTitle(entry) ?? packageTitle(entry) ?? entry.name,
  })),
);

const statusText = computed(() =>
  status.value === 'error' ? labels.value.error : labels.value.ready,
);

const syncStatus = (): void => {
  status.value = store.errors.length ? 'error' : 'ready';
};

const loadExample = async (entry: Entry | undefined): Promise<void> => {
  if (!entry) return;
  const file = pick(entry);
  const loader = file ? sources[file] : undefined;
  const code = loader ? await loader() : '';
  source.value = code;
  original.value = code;
  await store.setFiles({ 'src/App.vue': code }, 'src/App.vue');
  applyPlaygroundConfig(store);
  syncStatus();
};

const onSelect = async (): Promise<void> => {
  await loadExample(current.value);
  replRef.value?.reload();
};

const run = (): void => {
  store.activeFile.code = source.value;
  replRef.value?.reload();
};

const reset = async (): Promise<void> => {
  source.value = original.value;
  await store.setFiles({ 'src/App.vue': original.value }, 'src/App.vue');
  applyPlaygroundConfig(store);
  syncStatus();
  replRef.value?.reload();
};

const copy = async (): Promise<void> => {
  await navigator.clipboard?.writeText(store.activeFile.code);
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 1500);
};

const toggleShowError = (): void => {
  localStorage.setItem('repl_show_error', String(showError.value));
  replKey.value += 1;
};

watch(
  () => store.activeFile.code,
  (code) => {
    source.value = code;
    syncStatus();
  },
);
watch(() => store.errors.length, syncStatus);
watch(replKey, async () => {
  previewStage.value = null;
  await nextTick();
  resolveStage();
});
watch(responsivePreview, (value) => {
  try {
    localStorage.setItem(PREVIEW_STORAGE_KEY, String(value));
  } catch {
    // 存储不可用时只保留内存状态
  }
  void nextTick(syncPreviewTouch);
});
watch(previewDevice, () => {
  void nextTick(syncPreviewTouch);
});
onMounted(async () => {
  loadResponsivePreview();
  loadDevicePreviewState();
  const params = new URLSearchParams(window.location.search);
  const component = params.get('component') ?? '';
  const example = params.get('example') ?? '';
  const target = entries.value.find(
    (entry) =>
      (component ? entry.name === component : true) && (example ? entry.base === example : true),
  );
  selected.value = target?.key ?? entries.value[0]?.key ?? '';
  await loadExample(current.value);
  await nextTick();
  resolveStage();
});
onBeforeUnmount(() => {
  cancelAnimationFrame(stageRequest);
  previewStage.value?.removeEventListener('load', syncPreviewTouch, true);
});
</script>

<template>
  <div class="pg">
    <ClientOnly>
      <Teleport to="#pg-nav-slot">
        <header class="pg__toolbar">
          <label class="pg__field">
            <span class="pg__field-label">{{ labels.example }}</span>
            <span class="pg__select">
              <USelect
                v-model="selected"
                :options="selectOptions"
                size="md"
                filterable
                @change="onSelect"
              />
            </span>
          </label>
          <div class="pg__actions">
            <ResponsivePreviewControl
              v-model:enabled="responsivePreview"
              :device="previewDevice"
              @update:device="selectPreviewDevice"
            />
            <span class="pg__status" :data-state="status">
              <span class="pg__status-text">{{ statusText }}</span>
            </span>
            <UDropdown
              v-model:open="menuOpen"
              placement="bottom-start"
              panel-class="pg__menu-panel"
            >
              <UButton
                class="pg__menu-trigger"
                variant="secondary"
                size="md"
                :aria-label="labels.actions"
              >
                <span class="pg__menu-label">{{ labels.actions }}</span>
                <span class="pg__chevron" aria-hidden="true" />
              </UButton>
              <template #content>
                <div class="pg__menu">
                  <div class="pg__menu-row">
                    <span>{{ labels.showError }}</span>
                    <USwitch
                      v-model="showError"
                      size="sm"
                      :label="labels.showError"
                      @change="toggleShowError"
                    />
                  </div>
                  <div class="pg__menu-row">
                    <span>{{ labels.autoSave }}</span>
                    <USwitch v-model="autoSave" size="sm" :label="labels.autoSave" />
                  </div>
                  <div class="pg__menu-divider" role="separator" />
                  <UButton
                    variant="ghost"
                    size="sm"
                    block
                    @click="
                      run();
                      menuOpen = false;
                    "
                  >
                    {{ labels.run }}
                  </UButton>
                  <UButton
                    variant="ghost"
                    size="sm"
                    block
                    @click="
                      reset();
                      menuOpen = false;
                    "
                  >
                    {{ labels.reset }}
                  </UButton>
                  <UButton
                    variant="ghost"
                    size="sm"
                    block
                    @click="
                      copy();
                      menuOpen = false;
                    "
                  >
                    {{ copied ? labels.copied : labels.copy }}
                  </UButton>
                </div>
              </template>
            </UDropdown>
          </div>
        </header>
      </Teleport>
    </ClientOnly>

    <div class="pg__body">
      <ClientOnly>
        <div
          ref="replHost"
          class="pg__repl"
          :class="{ 'is-responsive': responsivePreview }"
          :style="previewStyle"
        >
          <Repl
            :key="replKey"
            ref="replRef"
            v-model="autoSave"
            :store="store"
            :editor="Monaco"
            :editor-options="editorOptions"
            :theme="'dark'"
            :preview-theme="isDark"
            :preview-options="previewOptions"
            :show-compile-output="true"
            :show-import-map="true"
            :show-ts-config="true"
          />
        </div>
      </ClientOnly>
    </div>
  </div>
</template>

<style scoped>
.pg {
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100%;
  margin: 0;
  overflow: hidden;
}

.pg__toolbar {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: flex-end;
  gap: var(--uilo-space-2);
  width: 100%;
  min-width: 0;
}

.pg__field {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.pg__select {
  width: clamp(140px, 15vw, 220px);
  max-width: 100%;
  min-width: 0;
}

.pg__actions {
  display: flex;
  flex: none;
  align-items: center;
  gap: var(--uilo-space-3);
}

.pg__menu-trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.pg__chevron {
  width: 6px;
  height: 6px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: translateY(-1px) rotate(45deg);
}

.pg__menu-panel {
  min-width: 208px;
}

.pg__menu {
  display: flex;
  flex-direction: column;
  min-width: 196px;
}

.pg__menu :deep(.u-button) {
  justify-content: flex-start;
}

.pg__menu-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-3);
  height: 34px;
  padding: 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.pg__menu-divider {
  height: 1px;
  margin: 6px 4px;
  background: var(--uilo-color-border-subtle);
}

.pg__status {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.pg__status-text {
  white-space: nowrap;
}

.pg__status::before {
  width: 6px;
  height: 6px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-text-muted);
  content: '';
}

.pg__status[data-state='ready']::before {
  background: var(--uilo-color-state-success);
}

.pg__status[data-state='error']::before {
  background: var(--uilo-color-state-danger);
}

.pg__body {
  flex: 1;
  min-height: 0;
  padding: 12px var(--uilo-space-4) var(--uilo-space-4);
}

.pg__repl {
  height: 100%;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  overflow: hidden;
  background: var(--uilo-color-bg-surface);
}

.pg__repl :deep(.vue-repl) {
  --bg: var(--uilo-color-bg-surface);
  --bg-soft: var(--uilo-color-bg-canvas);
  --border: var(--uilo-color-border-subtle);
  --text-light: var(--uilo-color-text-muted);
  --font-code: var(--uilo-font-mono);
  --color-branding: var(--uilo-color-action-primary);
  --color-branding-dark: var(--uilo-color-action-primary);
  height: 100%;
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
}

/* 响应式预览：把 Repl 的预览 iframe 缩放到选中的设备视口，媒体查询仍按设备宽度生效 */
.pg__repl.is-responsive :deep(.iframe-container) {
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--pg-preview-width);
  height: var(--pg-preview-height);
  overflow: hidden;
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow:
    0 0 0 1px var(--uilo-color-border-strong),
    var(--uilo-shadow-md);
  transform: translate(-50%, -50%) scale(var(--pg-preview-scale));
  transform-origin: center center;
}

/* 工具栏已接管 Show Error / Auto Save；Repl 关闭这两个按钮后仍会渲染 16px 背景浮层。 */
.pg__repl :deep(.editor-floating) {
  display: none;
}

@media (max-width: 1200px) {
  .pg__select {
    width: clamp(140px, 13vw, 200px);
  }
}

@media (max-width: 1024px) {
  .pg__field-label,
  .pg__status {
    display: none;
  }

  .pg__select {
    width: clamp(120px, 16vw, 180px);
  }
}

@media (max-width: 860px) {
  .pg__select {
    width: 132px;
  }

  .pg__actions {
    gap: var(--uilo-space-2);
  }
}

@media (max-width: 720px) {
  .pg__field-label {
    display: none;
  }

  .pg__select {
    width: min(132px, 34vw);
  }

  .pg__menu-label {
    display: none;
  }

  .pg__menu-trigger {
    padding-inline: var(--uilo-space-2);
  }

  .pg__status-text {
    display: none;
  }

  .pg__body {
    padding: 8px var(--uilo-space-3) var(--uilo-space-3);
  }
}
</style>
