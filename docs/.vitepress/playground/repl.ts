import { File as ReplFile, useStore, useVueImportMap } from '@vue/repl';
import { computed, ref } from 'vue';

import { packageNameOf } from '../../../scripts/lib/kit-package-identity.mjs';

import { components, functions, packageMeta } from './meta';

const packageModules = import.meta.glob('../../../packages/*/*/dist/index.js', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
const aggregateModule = import.meta.glob('../../../dist/index.js', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
const packageStyles = import.meta.glob('../../../packages/*/*/dist/index.css', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const packageName = (path: string): string | undefined => {
  const match = path.match(/packages\/([^/]+)\/([^/]+)\/dist\/index\.js$/);
  return match ? packageNameOf(packageMeta, match[1], match[2]) : undefined;
};

const dataModule = (source: string): string =>
  `data:text/javascript;charset=utf-8,${encodeURIComponent(source)}`;

const stripCssImports = (source: string): string =>
  source.replace(/import\s+['"][^'"]+\.css['"];?/g, '');

export const playgroundHeadHTML = `<style>${Object.values(packageStyles)
  .join('\n')
  .replace(
    /<\/style/gi,
    '<\\/style',
  )}</style><style>body { padding: var(--uilo-space-4); }</style>`;

const APP_FILE = 'src/App.vue';

const declarationType = (values?: string[]): string =>
  values?.length ? values.map((value) => JSON.stringify(value)).join(' | ') : 'unknown';

const globalShim = [
  'type UiloComponent<Props> = {',
  '  (props: Props): unknown;',
  '  new (): { $props: Props };',
  '  __isFragment?: never;',
  '  __isTeleport?: never;',
  '  __isSuspense?: never;',
  '  __name?: string;',
  '};',
  '',
  "declare module 'vue' {",
  '  export type Ref<T = unknown> = { value: T };',
  '  export type ComputedRef<T> = { readonly value: T };',
  '  export type ShallowRef<T = unknown> = { value: T };',
  '  export type VNode = unknown;',
  '  export type Component = unknown;',
  '  export type DefineComponent<Props = unknown> = UiloComponent<Props>;',
  '  export function ref<T>(value: T): Ref<T>;',
  '  export function ref<T = undefined>(): Ref<T | undefined>;',
  '  export function computed<T>(getter: () => T): ComputedRef<T>;',
  '  export function reactive<T extends object>(target: T): T;',
  '  export function shallowRef<T>(value: T): ShallowRef<T>;',
  '  export function readonly<T>(value: T): T;',
  '  export function watch(source: unknown, callback: (...args: unknown[]) => void): void;',
  '  export function watchEffect(callback: () => void): void;',
  '  export function onMounted(callback: () => void): void;',
  '  export function onBeforeUnmount(callback: () => void): void;',
  '  export function onUnmounted(callback: () => void): void;',
  '  export function nextTick(callback?: () => void): Promise<void>;',
  '  export function h(...args: unknown[]): unknown;',
  '  export function provide(key: unknown, value: unknown): void;',
  '  export function inject<T = unknown>(key: unknown, defaultValue?: T): T;',
  '  export function toRefs<T extends object>(target: T): T;',
  '  export function isRef(value: unknown): boolean;',
  '  export function unref<T>(value: T): T;',
  '  export function markRaw<T extends object>(value: T): T;',
  '}',
  '',
  "declare module 'vue-router' {",
  '  export function createRouter(options: any): any;',
  '  export function createMemoryHistory(base?: string): any;',
  '  export function createWebHistory(base?: string): any;',
  '  export function createWebHashHistory(base?: string): any;',
  '  export function useRouter(): any;',
  '  export function useRoute(): any;',
  '  export const RouterLink: any;',
  '  export const RouterView: any;',
  '}',
  '',
  "declare module '@number-flow/vue' {",
  '  const NumberFlow: any;',
  '  export default NumberFlow;',
  '  export const NumberFlowGroup: any;',
  '}',
  '',
].join('\n');

const typeFiles = (): Record<string, string> => {
  const modules = new Map<string, string[]>();
  const add = (pkg: string, line: string): void => {
    const lines = modules.get(pkg) ?? [];
    lines.push(line);
    modules.set(pkg, lines);
  };

  for (const [pkg, lines] of Object.entries(__UILO_TYPE_IMPORTS__)) {
    for (const line of lines) add(pkg, line);
  }

  const propsType = (props: (typeof components)[number]['props']): string =>
    props.map((prop) => `${prop.name}?: ${declarationType(prop.values)};`).join(' ');

  const hasExpose = (pkg: string): boolean =>
    (__UILO_TYPE_DECLARATIONS__[pkg] ?? []).some((text) => /interface\s+\w*Expose\b/.test(text));

  for (const component of components) {
    const props = `{ ${propsType(component.props)} }`;
    const expose = hasExpose(component.package) ? ' & Expose' : '';
    add(
      component.package,
      `  export const ${component.name}: { (props: ${props}): unknown; new (): { $props: ${props} }${expose}; };`,
    );
  }
  for (const [pkg, declarations] of Object.entries(__UILO_TYPE_DECLARATIONS__)) {
    for (const declaration of declarations) {
      add(pkg, declaration.replace(/\n/g, '\n  '));
    }
  }
  for (const fn of functions) {
    add(fn.package, `  export const ${fn.name}: any;`);
  }

  const ambient = [...modules.entries()]
    .map(([pkg, lines]) => `declare module '${pkg}' {\n${lines.join('\n')}\n}`)
    .join('\n\n');
  const files: Record<string, string> = {};
  for (const [fileName, source] of Object.entries(__UILO_LIB_FILES__)) {
    files[`src/typescript-lib/${fileName}`] = source;
  }
  files['src/uilo.d.ts'] = `${globalShim}\n\n${ambient}`;
  for (const [pkg, lines] of modules) {
    files[`src/types/${pkg.slice('@uilo/'.length)}.d.ts`] = lines.join('\n');
  }
  files['src/types/kit.d.ts'] = components
    .map(
      (component) =>
        `export const ${component.name}: import('vue').DefineComponent<{ ${propsType(component.props)} }>;`,
    )
    .join('\n');
  return files;
};

const tsConfig = JSON.stringify(
  {
    compilerOptions: {
      target: 'ESNext',
      noLib: true,
      module: 'ESNext',
      moduleResolution: 'Bundler',
      strict: true,
      jsx: 'preserve',
      skipLibCheck: true,
    },
  },
  null,
  2,
);

export const applyPlaygroundConfig = (store: ReturnType<typeof useStore>): void => {
  for (const [name, content] of Object.entries(typeFiles())) {
    store.files[name] = new ReplFile(name, content, true);
  }
  store.files['tsconfig.json'] = new ReplFile('tsconfig.json', tsConfig, true);
};

const isUiloPackage = (name: string): boolean => name.startsWith('@uilo/');
declare const __UILO_TYPE_DECLARATIONS__: Record<string, string[]>;
declare const __UILO_TYPE_IMPORTS__: Record<string, string[]>;
declare const __UILO_LIB_FILES__: Record<string, string>;
declare const __UILO_DEV_PACKAGES__: Record<string, string>;
const dataUrl = (value: unknown): string =>
  `data:application/json,${encodeURIComponent(JSON.stringify(value))}`;

const resourceLinks = {
  pkgLatestVersionUrl: (name: string): string =>
    isUiloPackage(name)
      ? dataUrl({ version: '0.0.0' })
      : `https://unpkg.com/${name}@latest/package.json`,
  pkgDirUrl: (name: string, version: string, path: string): string =>
    isUiloPackage(name)
      ? dataUrl({ files: [] })
      : `https://unpkg.com/${name}@${version}/${path}/?meta`,
  pkgFileTextUrl: (name: string, version: string | undefined, path: string): string =>
    isUiloPackage(name)
      ? 'data:text/plain,'
      : `https://unpkg.com/${name}@${version || 'latest'}/${path}`,
};

export const createPlaygroundStore = () => {
  const { importMap, vueVersion } = useVueImportMap();
  const imports: Record<string, string> = {
    ...importMap.value.imports,
    'vue-router': 'https://cdn.jsdelivr.net/npm/vue-router@4.6.4/dist/vue-router.esm-browser.js',
    '@vue/devtools-api': 'https://cdn.jsdelivr.net/npm/@vue/devtools-api@6.6.4/lib/esm/index.js',
  };

  for (const [path, source] of Object.entries(packageModules)) {
    const name = packageName(path);
    if (name) imports[name] = dataModule(stripCssImports(source));
  }
  const aggregateSource = Object.values(aggregateModule)[0];
  if (aggregateSource) imports['@uilo/kit'] = dataModule(stripCssImports(aggregateSource));

  if (import.meta.env.DEV) {
    Object.assign(imports, __UILO_DEV_PACKAGES__);
    imports.vue = '/@id/vue';
  }

  const mergedImportMap = computed(() => ({
    ...importMap.value,
    imports: { ...importMap.value.imports, ...imports },
  }));
  const store = useStore({
    files: ref({
      [APP_FILE]: new ReplFile(APP_FILE, ''),
      ...Object.fromEntries(
        Object.entries(typeFiles()).map(([name, content]) => [
          name,
          new ReplFile(name, content, true),
        ]),
      ),
      'tsconfig.json': new ReplFile('tsconfig.json', tsConfig, true),
    }),
    activeFilename: ref(APP_FILE),
    mainFile: ref(APP_FILE),
    builtinImportMap: mergedImportMap,
    vueVersion,
    resourceLinks,
  });
  store.getTsConfig = () => JSON.parse(tsConfig) as Record<string, unknown>;
  return store;
};
