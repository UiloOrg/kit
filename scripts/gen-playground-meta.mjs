#!/usr/bin/env node
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const packagesDir = join(root, 'packages');
const categories = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];

const read = (file) => readFile(file, 'utf8');

const parseMembers = (source, name) => {
  const match = source.match(new RegExp(`export interface ${name} \\{([\\s\\S]*?)\\n\\}`));
  if (!match) return [];
  return [...match[1].matchAll(/^\s{2}(?:['"]([^'"]+)['"]|(\w+))\??:/gm)].map(
    (item) => item[1] ?? item[2],
  );
};

const parseTypeValues = (source, type) => {
  const literals = [...type.matchAll(/'([^']+)'|"([^"]+)"/g)].map((item) => item[1] ?? item[2]);
  if (literals.length) return [...new Set(literals)];
  if (type === 'boolean') return ['true', 'false'];
  if (!/^[A-Za-z_$][\w$]*$/.test(type)) return [];
  const alias = source.match(new RegExp(`export type ${type} = ([^;]+);`));
  const values = [...(alias?.[1] ?? '').matchAll(/'([^']+)'|"([^"]+)"/g)].map(
    (item) => item[1] ?? item[2],
  );
  return [...new Set(values)];
};

const parseProps = (source) => {
  const match = source.match(/export interface Props \{([\s\S]*?)\n\}/);
  if (!match) return [];
  const props = [];
  for (const line of match[1].split('\n')) {
    const member = line.match(/^\s{2}(\w+)\??:\s*([^;]+);/);
    if (!member) continue;
    const type = member[2].trim().replace(/\s+/g, ' ');
    const values = parseTypeValues(source, type);
    props.push(values.length ? { name: member[1], type, values } : { name: member[1], type });
  }
  return props;
};

const parseExports = (source) => {
  const components = [...source.matchAll(/export \{ default as (U[A-Za-z]+) \}/g)].map((m) => m[1]);
  const functions = [...source.matchAll(/export (?:const|function) (\w+)/g)]
    .map((m) => m[1])
    .filter((name) => !components.includes(name));
  return { components, functions };
};

const collect = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const result = [];
  for (const entry of entries.filter((item) => item.isDirectory())) {
    const pkgDir = join(dir, entry.name);
    const indexFile = join(pkgDir, 'src', 'index.ts');
    let index;
    try {
      index = await read(indexFile);
    } catch {
      continue;
    }
    const pkg = JSON.parse(await read(join(pkgDir, 'package.json')));
    const { components, functions } = parseExports(index);
    let props = [];
    let typesSource = '';
    try {
      const typesFile = (await readdir(join(pkgDir, 'src'))).find((file) =>
        file.endsWith('.types.ts'),
      );
      if (typesFile) {
        typesSource = await read(join(pkgDir, 'src', typesFile));
        props = parseProps(typesSource);
      }
    } catch {
      props = [];
    }
    const events = parseMembers(typesSource, 'Emits');
    const slots = parseMembers(typesSource, 'Slots');
    result.push({ package: pkg.name, components, functions, props, events, slots });
  }
  return result;
};

const collectFlat = async (dir, names) => {
  const result = [];
  for (const name of names) {
    const pkgDir = join(dir, name);
    try {
      const pkg = JSON.parse(await read(join(pkgDir, 'package.json')));
      const index = await read(join(pkgDir, 'src', 'index.ts'));
      const { components, functions } = parseExports(index);
      result.push({ package: pkg.name, components, functions, props: [], events: [], slots: [] });
    } catch {
      continue;
    }
  }
  return result;
};

const main = async () => {
  const groups = [];
  for (const category of categories) {
    try {
      groups.push(...(await collect(join(packagesDir, category))));
    } catch {
      continue;
    }
  }
  groups.push(
    ...(await collectFlat(join(packagesDir, 'commons'), ['tokens', 'config'])),
    ...(await collectFlat(join(packagesDir, 'functions'), ['overlay'])),
    ...(await collectFlat(join(packagesDir, 'hooks'), ['use-controllable-state', 'use-id'])),
  );

  const components = groups.flatMap((group) =>
    group.components.map((name) => ({
      name,
      package: group.package,
      props: group.props,
      events: group.events,
      slots: group.slots,
    })),
  );
  const functions = groups.flatMap((group) =>
    group.functions.map((name) => ({ name, package: group.package })),
  );
  const packages = [...new Set(groups.map((group) => group.package))].sort();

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
    `export const components: ComponentMeta[] = ${JSON.stringify(components, null, 2)};`,
    '',
    `export const functions: { name: string; package: string }[] = ${JSON.stringify(functions, null, 2)};`,
    '',
    `export const packages: string[] = ${JSON.stringify(packages, null, 2)};`,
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
  await writeFile(
    join(root, 'docs', '.vitepress', 'playground', 'meta.ts'),
    `${lines.join('\n')}\n`,
  );
  console.log(`[playground] 生成 ${components.length} 个组件、${functions.length} 个函数提示`);
};

await main();
