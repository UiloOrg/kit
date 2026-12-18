#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { createComponentApiResolver } from './lib/component-api.mjs';
import { collectKitPackages } from './lib/kit-packages.mjs';

const defaultRoot = fileURLToPath(new URL('..', import.meta.url));

const read = (file) => readFile(file, 'utf8');

const resolveModulePath = (srcDir, spec) => {
  if (!spec.startsWith('.')) return null;
  const base = join(srcDir, spec);
  const candidates =
    base.endsWith('.ts') || base.endsWith('.vue')
      ? [base]
      : [`${base}.ts`, `${base}.vue`, join(base, 'index.ts')];
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
};

const resolveModule = async (srcDir, spec) => {
  const file = resolveModulePath(srcDir, spec);
  if (!file) return null;
  try {
    return await read(file);
  } catch {
    return null;
  }
};

const valueNames = (source) =>
  [...source.matchAll(/export\s+(?:const|function|class|let|var|enum)\s+(\w+)/g)].map((m) => m[1]);

const componentNames = (source) =>
  [...source.matchAll(/export\s*\{\s*default\s+as\s+(U[A-Za-z0-9]+)/g)].map((m) => m[1]);

const namedReExports = (source) =>
  [...source.matchAll(/export\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"]/g)].map((match) => ({
    spec: match[2],
    names: match[1]
      .split(',')
      .map((item) => item.trim().replace(/^type\s+/, ''))
      .map((item) => item.split(/\s+as\s+/).pop())
      .filter((name) => name && name !== 'default'),
  }));

const starReExports = (source) =>
  [...source.matchAll(/export\s*\*\s*from\s*['"]([^'"]+)['"]/g)].map((match) => match[1]);

const collectComponentFiles = (source, srcDir, componentFiles) => {
  for (const match of source.matchAll(/export\s*\{([^}]+)\}\s*from\s*['"]([^'"]+\.vue)['"]/g)) {
    const file = resolveModulePath(srcDir, match[2]);
    if (!file) continue;
    for (const item of match[1].split(',')) {
      const name = item
        .trim()
        .replace(/^type\s+/, '')
        .split(/\s+as\s+/)
        .pop();
      if (name && name.startsWith('U') && !componentFiles.has(name)) {
        componentFiles.set(name, file);
      }
    }
  }
};

const addComponents = (components, names) => {
  for (const name of names) {
    if (name.startsWith('U') && !components.includes(name)) components.push(name);
  }
};

const mergeNamedExport = async ({ spec, names }, context) => {
  const { srcDir, components, values } = context;
  const target = await resolveModule(srcDir, spec);
  if (!target) return;
  addComponents(components, names);
  if (spec.endsWith('.vue')) return;
  const exported = valueNames(target);
  for (const name of names) {
    if (exported.includes(name) || name.startsWith('use') || name.startsWith('create')) {
      values.add(name);
    }
  }
};

const mergeStarExport = async (spec, context) => {
  const { srcDir, seen, components, values, componentFiles } = context;
  if (seen.has(spec)) return;
  seen.add(spec);
  const target = await resolveModule(srcDir, spec);
  if (!target) return;
  const nested = await parseExports(target, srcDir, seen, componentFiles);
  for (const name of nested.functions) values.add(name);
  addComponents(components, nested.components);
};

const parseExports = async (source, srcDir, seen = new Set(), componentFiles = new Map()) => {
  const components = componentNames(source);
  const values = new Set(valueNames(source));
  const context = { srcDir, seen, components, values, componentFiles };
  collectComponentFiles(source, srcDir, componentFiles);
  for (const exported of namedReExports(source)) {
    await mergeNamedExport(exported, context);
  }
  for (const spec of starReExports(source)) {
    await mergeStarExport(spec, context);
  }
  return {
    components,
    functions: [...values].filter((name) => !components.includes(name)),
    componentFiles,
  };
};

const emptyApi = () => ({ props: [], events: [], slots: [] });

const collectPackage = async (identity, resolver) => {
  const pkgDir = identity.path;
  const srcDir = join(pkgDir, 'src');
  let index;
  try {
    index = await read(join(srcDir, 'index.ts'));
  } catch {
    return null;
  }
  const componentFiles = new Map();
  const { components, functions } = await parseExports(index, srcDir, new Set(), componentFiles);
  const componentMeta = components.map((name) => {
    const direct = join(srcDir, `${name}.vue`);
    const file = componentFiles.get(name) ?? (existsSync(direct) ? direct : null);
    const api = file ? resolver.extract(file) : emptyApi();
    return {
      name,
      package: identity.packageName,
      props: api.props,
      events: api.events,
      slots: api.slots,
    };
  });
  return { package: identity.packageName, components: componentMeta, functions };
};

export async function generatePlaygroundMeta({ root = defaultRoot } = {}) {
  const resolver = createComponentApiResolver({ root });
  const identities = collectKitPackages(root);
  const groups = [];
  for (const identity of identities) {
    const group = await collectPackage(identity, resolver);
    if (group) groups.push(group);
  }

  const components = groups.flatMap((group) => group.components);
  const functions = groups.flatMap((group) =>
    group.functions.map((name) => ({ name, package: group.package })),
  );
  const packages = [...new Set(groups.map((group) => group.package))].sort();
  const packageMeta = identities.map((identity) => ({
    package: identity.packageName,
    category: identity.category,
    dir: identity.dir,
    slug: identity.slug,
    kind: identity.kind,
  }));

  const lines = [
    '// 由 scripts/gen-playground-meta.mjs 生成，禁止手改。',
    'export interface PropMeta {',
    '  name: string;',
    '  type: string;',
    '  values?: string[];',
    '}',
    '',
    'export interface ComponentMeta {',
    '  name: string;',
    '  package: string;',
    '  props: PropMeta[];',
    '  events: string[];',
    '  slots: string[];',
    '}',
    '',
    'export interface PackageMeta {',
    '  package: string;',
    '  category: string;',
    '  dir: string;',
    '  slug: string;',
    "  kind: 'component' | 'library';",
    '}',
    '',
    `export const components: ComponentMeta[] = ${JSON.stringify(components, null, 2)};`,
    '',
    `export const functions: { name: string; package: string }[] = ${JSON.stringify(functions, null, 2)};`,
    '',
    `export const packages: string[] = ${JSON.stringify(packages, null, 2)};`,
    '',
    `export const packageMeta: PackageMeta[] = ${JSON.stringify(packageMeta, null, 2)};`,
    '',
    `export const vueApis: string[] = ${JSON.stringify(
      [
        'ref',
        'reactive',
        'computed',
        'watch',
        'watchEffect',
        'onMounted',
        'onBeforeUnmount',
        'nextTick',
        'provide',
        'inject',
        'defineProps',
        'defineEmits',
        'withDefaults',
      ],
      null,
      2,
    )};`,
    '',
  ];
  const metaFile = join(root, 'docs', '.vitepress', 'playground', 'meta.ts');
  await mkdir(dirname(metaFile), { recursive: true });
  await writeFile(metaFile, `${lines.join('\n')}\n`);
  console.log(`[playground] 生成 ${components.length} 个组件、${functions.length} 个函数提示`);
  return { components, functions, packages, packageMeta, metaFile };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await generatePlaygroundMeta();
}
