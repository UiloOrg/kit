#!/usr/bin/env node
import { execFileSync, spawn } from 'node:child_process';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import chokidar from 'chokidar';

const kitRoot = fileURLToPath(new URL('..', import.meta.url));
const packagesRoot = join(kitRoot, 'packages');
const IGNORE = /(?:^|[\\/])(node_modules|dist|coverage|\.turbo)(?:[\\/]|$)/;
const GENERATED =
  /(?:^|[\\/])(README[^\\/]*|CHANGELOG[^\\/]*)\.md$|[\\/]docs[\\/]|[\\/]\.vitepress[\\/]/;
const SOURCE = /\.(vue|ts|tsx|js|mjs|cjs|json|css|scss|less|md)$/;

const pkgOf = (file) => {
  const rel = relative(packagesRoot, file).split(sep);
  if (rel[0] === '..' || !rel[0] || !rel[1]) return '';
  return `${rel[0]}/${rel[1]}`;
};

const runDocs = (keys) => {
  if (!keys) return;
  console.log(`[docs-dev] 增量更新文档站：${keys}`);
  execFileSync(process.execPath, [join(kitRoot, 'scripts', 'docs-package.mjs'), '--only', keys], {
    cwd: kitRoot,
    stdio: 'inherit',
  });
};

const startupKeys = () => {
  const keys = new Set();
  try {
    const out = execFileSync(
      'git',
      ['-C', kitRoot, 'status', '--porcelain', '--ignore-submodules=none'],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    );
    for (const line of out.split('\n')) {
      const file = line.slice(3).trim();
      if (!file.startsWith('packages/') || IGNORE.test(file)) continue;
      const key = pkgOf(join(kitRoot, file));
      if (key) keys.add(key);
    }
  } catch {
    // 非 git 环境忽略
  }
  return [...keys].join(',');
};

const initial = startupKeys();
if (initial) runDocs(initial);
else console.log('[docs-dev] 无工作区改动包，跳过启动差量');

const site = spawn(
  'pnpm',
  ['exec', 'vitepress', 'dev', 'docs', '--port', '6069', '--strictPort', '--host', '0.0.0.0'],
  { cwd: kitRoot, stdio: 'inherit' },
);

let pending = new Set();
let timer = null;
let busy = false;

const flush = () => {
  timer = null;
  if (busy || pending.size === 0) return;
  const keys = [...pending].join(',');
  pending = new Set();
  busy = true;
  try {
    runDocs(keys);
  } finally {
    busy = false;
  }
  if (pending.size > 0) schedule();
};

function schedule() {
  if (timer) clearTimeout(timer);
  timer = setTimeout(flush, 400);
}

const watcher = chokidar.watch(packagesRoot, {
  ignoreInitial: true,
  ignored: (file) =>
    IGNORE.test(file) || GENERATED.test(file) || (!SOURCE.test(file) && !file.endsWith(sep)),
});

watcher.on('all', (_event, file) => {
  if (IGNORE.test(file) || GENERATED.test(file) || !SOURCE.test(file)) return;
  const key = pkgOf(file);
  if (!key) return;
  pending.add(key);
  schedule();
});

const shutdown = () => {
  void watcher.close();
  site.kill('SIGTERM');
  process.exit(0);
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
site.on('exit', (code) => {
  void watcher.close();
  process.exit(code ?? 0);
});

console.log('[docs-dev] 监听中：http://localhost:6069');
