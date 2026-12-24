import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

export const AGENT_MARKDOWN_PAIRS = [
  ['docs/guide/agent-skill.md', 'docs/public/guide/agent-skill.md'],
  ['docs/zh-CN/guide/agent-skill.md', 'docs/public/zh-CN/guide/agent-skill.md'],
];

const readText = (file) => readFileSync(file, 'utf8');

export function checkAgentMarkdown(root) {
  const problems = [];
  for (const [source, target] of AGENT_MARKDOWN_PAIRS) {
    const sourcePath = resolve(root, source);
    const targetPath = resolve(root, target);
    if (!existsSync(sourcePath)) {
      problems.push(`缺少 agent 说明源文件：${source}`);
      continue;
    }
    const expected = readText(sourcePath);
    if (!existsSync(targetPath)) {
      problems.push(`缺少原始 Markdown 产物：${target}（请运行 pnpm --filter @uilo/kit docs:gen）`);
      continue;
    }
    if (readText(targetPath) !== expected) {
      problems.push(
        `原始 Markdown 与源文件不一致：${target}（请运行 pnpm --filter @uilo/kit docs:gen）`,
      );
    }
  }
  return problems;
}

export function writeAgentMarkdown(root, { dryRun = false } = {}) {
  const changes = [];
  for (const [source, target] of AGENT_MARKDOWN_PAIRS) {
    const sourcePath = resolve(root, source);
    const targetPath = resolve(root, target);
    if (!existsSync(sourcePath)) throw new Error(`缺少 agent 说明源文件：${source}`);
    const expected = readText(sourcePath);
    if (existsSync(targetPath) && readText(targetPath) === expected) continue;
    if (!dryRun) {
      mkdirSync(dirname(targetPath), { recursive: true });
      writeFileSync(targetPath, expected);
    }
    changes.push({ action: existsSync(targetPath) ? 'update' : 'write', path: target });
  }
  return changes;
}
