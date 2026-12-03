import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const categories = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];

const LOCALES = [
  {
    dir: 'docs/components',
    prefix: '../reports',
    label: 'Component test report · PC + mobile',
  },
  {
    dir: 'docs/zh-CN/components',
    prefix: '../reports',
    label: '组件测试报告 · PC + 移动端',
  },
];

function addLink({ file, prefix, label, category, name }) {
  if (!existsSync(file)) return false;
  const original = readFileSync(file, 'utf8');
  let source = original.replace(/\n*<div class="component-actions">[\s\S]*?<\/div>\n*/g, '\n');
  source = source.replace(
    /\s*·\s*<DocLink href="[^"]*\/reports\/[^"]*"[^>]*>[^<]*<\/DocLink>/g,
    '',
  );
  const meta = /^(<p class="component-meta">[\s\S]*?)<\/p>$/m;
  if (!meta.test(source)) return false;
  const link = ` · <DocLink href="${prefix}/${category}/${name}.html">${label}</DocLink>`;
  const next = source.replace(meta, (_match, body) => `${body}${link}</p>`);
  if (next === original) return false;
  writeFileSync(file, next, 'utf8');
  return true;
}

function addComponentLinks(category, name) {
  let added = 0;
  for (const locale of LOCALES) {
    const file = join(root, locale.dir, `${name}.md`);
    if (
      addLink({
        file,
        prefix: locale.prefix,
        label: locale.label,
        category,
        name,
      })
    )
      added += 1;
  }
  return added;
}

let count = 0;
for (const category of categories) {
  const categoryDir = join(root, 'packages', category);
  let entries = [];
  try {
    entries = readdirSync(categoryDir, { withFileTypes: true });
  } catch {
    continue;
  }
  for (const entry of entries.filter((item) => item.isDirectory())) {
    count += addComponentLinks(category, entry.name);
  }
}

console.info(`组件文档测试报告链接：新增 ${count} 处`);
