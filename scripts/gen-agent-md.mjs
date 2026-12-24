#!/usr/bin/env node
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { checkAgentMarkdown, writeAgentMarkdown } from './lib/agent-md.mjs';

const kitRoot = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const rootIndex = args.indexOf('--root');
const root = rootIndex >= 0 ? resolve(args[rootIndex + 1] ?? '') : kitRoot;
const dryRun = args.includes('--dry-run');

if (args.includes('--check')) {
  const problems = checkAgentMarkdown(root);
  if (problems.length > 0) {
    console.error('agent 原始 Markdown 校验失败：');
    for (const problem of problems) console.error(`- ${problem}`);
    process.exit(1);
  }
  console.log('agent 原始 Markdown 校验通过');
} else {
  const changes = writeAgentMarkdown(root, { dryRun });
  if (changes.length === 0) {
    console.log('agent 原始 Markdown 已是最新');
  } else {
    for (const change of changes) {
      const label = change.action === 'update' ? '更新' : '写入';
      console.log(`${dryRun ? '[dry-run] ' : ''}${label} ${change.path}`);
    }
    console.log(`${dryRun ? '[dry-run] ' : ''}agent 原始 Markdown 同步完成`);
  }
}
