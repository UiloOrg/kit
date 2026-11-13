#!/usr/bin/env node
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const packagesDir = join(root, 'packages');
const categories = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];

const read = (file) => readFile(file, 'utf8');

const parseProps = (source) => {
  const match = source.match(/export interface Props \{([\s\S]*?)\n\}/);
  if (!match) return [];
  const props = [];
  for (const line of match[1].split('\n')) {
    const member = line.match(/^\s{2}(\w+)\??:\s*([^;]+);/);
    if (!member) continue;
    props.push({ name: member[1], type: member[2].trim().replace(/\s+/g, ' ') });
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
    try {
      const typesFile = (await readdir(join(pkgDir, 'src'))).find((file) =>
        file.endsWith('.types.ts'),
      );
      if (typesFile) props = parseProps(await read(join(pkgDir, 'src', typesFile)));
    } catch {
      props = [];
    }
    result.push({ package: pkg.name, components, functions, props });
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
      result.push({ package: pkg.name, components, functions, props: [] });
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
    ...(await collectFlat(join(packagesDir, 'commons'), ['tokens', 'config', 'overlay'])),
    ...(await collectFlat(join(packagesDir, 'hooks'), ['use-controllable-state', 'use-id'])),
  );

  const components = groups.flatMap((group) =>
    group.components.map((name) => ({ name, package: group.package, props: group.props })),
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
    '}',
    '',
    'export interface ComponentMeta {',
    '  name: string;',
    '  package: string;',
    '  props: PropMeta[];',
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
