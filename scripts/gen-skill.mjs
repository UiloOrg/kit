#!/usr/bin/env node
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { checkSkill, writeSkill } from './lib/skill.mjs';

const kitRoot = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const rootIndex = args.indexOf('--root');
const root = rootIndex >= 0 ? resolve(args[rootIndex + 1] ?? '') : kitRoot;
const check = args.includes('--check');
const dryRun = args.includes('--dry-run');

if (check) {
  const { diagnostics, skillCount, skillCountVariants } = checkSkill(root);
  if (diagnostics.length > 0) {
    console.error('组件库 skill 校验失败：');
    for (const message of diagnostics) console.error(`- ${message}`);
    process.exit(1);
  }
  console.log(`组件库 skill 校验通过：${skillCountVariants} 个语言版本，${skillCount} 条索引`);
} else {
  const fixes = writeSkill(root, { dryRun });
  for (const fix of fixes) {
    const label = { write: '写入', update: '更新', delete: '删除' }[fix.action] ?? fix.action;
    console.log(`${dryRun ? '[dry-run] ' : ''}${label} ${fix.path}`);
  }
  if (fixes.length === 0) console.log('组件库 skill 已是最新');
  else console.log(`${dryRun ? '[dry-run] ' : ''}组件库 skill 同步完成`);
}
