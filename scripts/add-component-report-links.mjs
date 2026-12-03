import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const categories = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];

const LOCALES = [
  {
    dir: 'docs/components',
    prefix: '../reports/components',
    label: 'Component test report',
    reportFile: 'index.en.html',
  },
  {
    dir: 'docs/zh-CN/components',
    prefix: '../../reports/components',
    label: '组件测试报告',
    reportFile: 'index.html',
  },
];

function addLink({ file, prefix, label, category, name, reportFile }) {
  if (!existsSync(file)) return false;
  const source = readFileSync(file, 'utf8');
  if (source.includes('/reports/components/')) return false;
  const meta = /^(<p class="component-meta">[\s\S]*?)<\/p>$/m;
  if (!meta.test(source)) return false;
  const link = ` · <DocLink href="${prefix}/${category}/${name}/${reportFile}">${label}</DocLink>`;
  writeFileSync(file, source.replace(meta, `$1${link}</p>`), 'utf8');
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
        reportFile: locale.reportFile,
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
