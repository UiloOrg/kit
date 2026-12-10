#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kitRoot = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const apply = args.includes('--apply');
const index = args.indexOf('--pkg');
const pkg = index >= 0 ? args[index + 1] : '';
if (!pkg) throw new Error('需要 --pkg <分类>/<子包>');

const [category, name] = pkg.split('/');
if (!category || !name) throw new Error('--pkg 需为 <分类>/<子包>，例如 basic/button');
const dir = join(kitRoot, 'packages', category, name);

const run = (command, commandArgs) =>
  execFileSync(command, commandArgs, { cwd: kitRoot, stdio: 'inherit', timeout: 30 * 60 * 1000 });

if (!apply) {
  console.log(`[dry-run] 将执行：`);
  console.log(`  1. 发布子包 ${pkg}（pnpm -C ${dir} release --apply）`);
  console.log(`  2. 文档站差量内容 docs-package --only ${pkg}`);
  console.log('  3. 构建文档站 vitepress build docs');
  process.exit(0);
}

run('pnpm', ['-C', dir, 'release', '--apply']);
run(process.execPath, [join(kitRoot, 'scripts', 'docs-package.mjs'), '--only', pkg]);
run('pnpm', ['exec', 'vitepress', 'build', 'docs']);

console.log(`已发布子包并差量构建文档站：${pkg}（产物 docs/.vitepress/dist）`);
