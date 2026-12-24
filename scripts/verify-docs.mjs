import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { siteUrl } from '@uilo/config/docs';

import { checkAgentMarkdown } from './lib/agent-md.mjs';

const root = resolve(import.meta.dirname, '..');
const read = (file) => readFileSync(resolve(root, file), 'utf8');
const MIN_COMPONENTS = 50;

const index = read('docs/components/index.md');
const cards = (index.match(/class="component-card"/g) ?? []).length;
const sidebar = JSON.parse(read('docs/.vitepress/sidebar.json'));
const componentLinks = (locale, prefix) =>
  sidebar[locale]
    .flatMap((group) => group.items)
    .filter((item) => item.link?.startsWith(prefix) && item.link !== prefix).length;
const links = Math.max(
  componentLinks('en-US', '/components/'),
  componentLinks('zh-CN', '/zh-CN/components/'),
);

const failures = [];
if (!index.includes('component-gallery') || cards < MIN_COMPONENTS) {
  failures.push(
    `组件总览不是卡片布局（component-card ${cards} 个）；请确认 @uilo/cli-press >= 0.4.8 后重跑 docs:gen`,
  );
}
if (links < MIN_COMPONENTS) {
  failures.push(`侧边栏组件条目不足（${links} 个）；sidebar.json 可能未生成完整`);
}
for (const problem of checkAgentMarkdown(root)) failures.push(problem);
const llms = read('docs/public/llms.txt');
for (const path of ['/guide/agent-skill', '/guide/agent-skill.md']) {
  for (const locale of ['en-US', 'zh-CN']) {
    const url = siteUrl('kit', path, locale);
    if (!llms.includes(`(${url})`)) failures.push(`llms.txt 缺少 Agent 入口：${url}`);
  }
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(
  `docs verify：${cards} 张组件卡片，${links} 个侧边栏条目，agent Markdown 与 llms 入口就绪`,
);
