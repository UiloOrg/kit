import { File as ReplFile, useStore, useVueImportMap } from '@vue/repl';
import { computed, ref } from 'vue';

import { components, functions } from './meta';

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
  const match = path.match(/packages\/[^/]+\/([^/]+)\/dist\/index\.js$/);
  return match ? `@uilo/kit-${match[1]}` : undefined;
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

const declarationType = (values?: string[]): string =>
  values?.length ? values.map((value) => JSON.stringify(value)).join(' | ') : 'unknown';

const globalShim = [
  'type InstanceType<T extends abstract new (...args: any) => any> = T extends abstract new (...args: any) => infer R ? R : any;',
  'type ReturnType<T extends (...args: any) => any> = T extends (...args: any) => infer R ? R : any;',
  'type Parameters<T extends (...args: any) => any> = T extends (...args: any) => infer P ? P : never;',
  'type ConstructorParameters<T extends abstract new (...args: any) => any> = T extends abstract new (...args: infer P) => any ? P : never;',
  'type NonNullable<T> = T extends null | undefined ? never : T;',
  'type Partial<T> = { [P in keyof T]?: T[P] };',
  'type Required<T> = { [P in keyof T]-?: T[P] };',
  'type Readonly<T> = { readonly [P in keyof T]: T[P] };',
  'type Record<K extends keyof any, T> = { [P in K]: T };',
  'type Pick<T, K extends keyof T> = { [P in K]: T[P] };',
  'type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;',
  'type Exclude<T, U> = T extends U ? never : T;',
  'type Extract<T, U> = T extends U ? T : never;',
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
  '  export type DefineComponent<Props = unknown> = UiloComponent<Props>;',
  '  export function ref<T>(value: T): Ref<T>;',
  '  export function ref<T = undefined>(): Ref<T | undefined>;',
  '  export function computed<T>(getter: () => T): ComputedRef<T>;',
  '  export function reactive<T extends object>(target: T): T;',
  '  export function watch(source: unknown, callback: (...args: unknown[]) => void): void;',
  '  export function onMounted(callback: () => void): void;',
  '  export function onBeforeUnmount(callback: () => void): void;',
  '  export function onUnmounted(callback: () => void): void;',
  '  export function nextTick(callback?: () => void): Promise<void>;',
  '  export function h(...args: unknown[]): unknown;',
  '}',
  '',
  'interface PromiseLike<T> {',
  '  then<TResult1 = T, TResult2 = never>(',
  '    onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | null,',
  '    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,',
  '  ): PromiseLike<TResult1 | TResult2>;',
  '}',
  '',
  'interface Promise<T> {',
  '  then<TResult1 = T, TResult2 = never>(',
  '    onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | null,',
  '    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,',
  '  ): Promise<TResult1 | TResult2>;',
  '  catch<TResult = never>(',
  '    onrejected?: ((reason: unknown) => TResult | PromiseLike<TResult>) | null,',
  '  ): Promise<T | TResult>;',
  '  finally(onfinally?: (() => void) | null): Promise<T>;',
  '}',
  '',
  'interface PromiseConstructor {',
  '  new <T>(',
  '    executor: (',
  '      resolve: (value: T | PromiseLike<T>) => void,',
  '      reject: (reason?: unknown) => void,',
  '    ) => void,',
  '  ): Promise<T>;',
  '  resolve<T>(value: T | PromiseLike<T>): Promise<T>;',
  '  reject<T = never>(reason?: unknown): Promise<T>;',
  '}',
  '',
  'declare const Promise: PromiseConstructor;',
  'interface HTMLElement {',
  '  setAttribute(name: string, value: string): void;',
  '  offsetHeight: number;',
  '  offsetWidth: number;',
  '  offsetTop: number;',
  '  offsetLeft: number;',
  '  clientHeight: number;',
  '  clientWidth: number;',
  '  getBoundingClientRect(): DOMRect;',
  '}',
  'interface DOMRect {',
  '  top: number;',
  '  left: number;',
  '  bottom: number;',
  '  right: number;',
  '  width: number;',
  '  height: number;',
  '}',
  'interface HTMLDetailsElement extends HTMLElement {',
  '  open: boolean;',
  '}',
  'interface Window {',
  '  location: { search: string };',
  '}',
  'declare const window: Window;',
  'interface URLSearchParams {',
  '  has(name: string): boolean;',
  '}',
  'declare const URLSearchParams: {',
  '  new (init?: string): URLSearchParams;',
  '};',
  'declare function encodeURIComponent(value: string): string;',
  'declare function setTimeout(',
  '  handler: (...args: unknown[]) => void,',
  '  timeout?: number,',
  '  ...args: unknown[]',
  '): number;',
  'declare function clearTimeout(handle?: number): void;',
  '',
].join('\n');

const typeFiles = (): Record<string, string> => {
  const modules = new Map<string, string[]>();
  const add = (pkg: string, line: string): void => {
    const lines = modules.get(pkg) ?? [];
    lines.push(line);
    modules.set(pkg, lines);
  };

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
    add(fn.package, `  export function ${fn.name}(...args: unknown[]): unknown;`);
  }

  const ambient = [...modules.entries()]
    .map(([pkg, lines]) => `declare module '${pkg}' {\n${lines.join('\n')}\n}`)
    .join('\n\n');
  const files: Record<string, string> = {
    'src/uilo.d.ts': `${globalShim}\n\n${ambient}`,
  };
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
      lib: ['ESNext', 'DOM', 'DOM.Iterable'],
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
  store.files['tsconfig.json'] = new ReplFile('tsconfig.json', tsConfig, true);
  store.files['src/uilo.d.ts'] = new ReplFile(
    'src/uilo.d.ts',
    typeFiles()['src/uilo.d.ts'] ?? '',
    true,
  );
};

const isUiloPackage = (name: string): boolean => name.startsWith('@uilo/');
declare const __UILO_TYPE_DECLARATIONS__: Record<string, string[]>;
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
      'src/App.vue': new ReplFile('src/App.vue', ''),
      ...Object.fromEntries(
        Object.entries(typeFiles()).map(([name, content]) => [
          name,
          new ReplFile(name, content, false),
        ]),
      ),
      'tsconfig.json': new ReplFile('tsconfig.json', tsConfig, false),
    }),
    activeFilename: ref('src/App.vue'),
    mainFile: ref('src/App.vue'),
    builtinImportMap: mergedImportMap,
    vueVersion,
    resourceLinks,
  });
  store.getTsConfig = () => JSON.parse(tsConfig) as Record<string, unknown>;
  return store;
};
