#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const failures = [];
const agents = path.join(root, 'AGENTS.md');

if (!fs.existsSync(agents)) {
  failures.push('AGENTS.md 不存在');
} else {
  const text = fs.readFileSync(agents, 'utf8');
  for (const match of text.matchAll(/`(docs\/agents\/[^`\s]+?\.md)`/g)) {
    if (match[1].includes('<')) continue;
    if (!fs.existsSync(path.join(root, match[1])))
      failures.push(`AGENTS.md 引用不存在：${match[1]}`);
  }
}

if (!fs.existsSync(path.join(root, 'docs/agents/AGENTS.md'))) {
  failures.push('docs/agents/AGENTS.md 不存在（规则 submodule 未初始化？）');
}

if (failures.length) {
  for (const failure of failures) console.error(`- ${failure}`);
  console.error(`\n规则校验：失败 ${failures.length} 项`);
  process.exit(1);
}
console.log('规则校验：通过');
