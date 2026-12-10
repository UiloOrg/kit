#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kitRoot = fileURLToPath(new URL('..', import.meta.url));
const UI_GROUPS = new Set(['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data']);

const index = process.argv.indexOf('--only');
const onlyArg = index >= 0 ? process.argv[index + 1] : '';
const targets = onlyArg
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean)
  .map((item) => {
    const [category, name] = item.split('/');
    return { category, name, key: item };
  });
if (targets.length === 0) throw new Error('需要 --only <category/name[,category/name]>');

const run = (command, args) =>
  execFileSync(command, args, { cwd: kitRoot, stdio: 'inherit', timeout: 30 * 60 * 1000 });

const uiTargets = targets.filter((item) => UI_GROUPS.has(item.category));
const names = [...new Set(targets.map((item) => item.name))].join(',');

if (uiTargets.length > 0) {
  run('pnpm', [
    'exec',
    'uilo-docs',
    '--root',
    join(kitRoot, 'packages'),
    '--docs',
    join(kitRoot, 'docs'),
    '--only',
    uiTargets.map((item) => item.key).join(','),
  ]);
}

run(process.execPath, [
  join(kitRoot, 'scripts', 'sync-readmes.mjs'),
  '--only',
  targets.map((item) => item.key).join(','),
]);

run(process.execPath, [join(kitRoot, 'scripts', 'gen-report-pages.mjs'), '--only', names]);
run(process.execPath, [join(kitRoot, 'scripts', 'gen-changelog-pages.mjs'), '--only', names]);
run(process.execPath, [join(kitRoot, 'scripts', 'add-component-report-links.mjs'), '--only', names]);
run(process.execPath, [join(kitRoot, 'scripts', 'gen-playground-meta.mjs')]);
run(process.execPath, [join(kitRoot, 'scripts', 'verify-docs.mjs')]);
run('pnpm', [
  'exec',
  'prettier',
  '--write',
  'docs/**/*.{md,json}',
  'docs/.vitepress/playground/meta.ts',
]);

console.log(`文档站增量更新：${targets.map((item) => item.key).join(', ')}`);
