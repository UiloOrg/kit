import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { KIT_CATEGORIES } from '../categories.ts';
import { readComponentDisplayName } from './component-meta.mjs';
import { collectKitPackages } from './lib/kit-packages.mjs';

const defaultRoot = fileURLToPath(new URL('..', import.meta.url));
const LOCALES = ['en-US', 'zh-CN'];
const CHANGELOG_FILES = {
  'en-US': ['CHANGELOG.md'],
  'zh-CN': ['CHANGELOG.zh-CN.md'],
};
const REQUIRED_CHANGELOG_FILES = ['CHANGELOG.md', 'CHANGELOG.zh-CN.md'];
const onlyOption = (() => {
  const index = process.argv.indexOf('--only');
  return index >= 0 ? process.argv[index + 1] : '';
})();
const onlySet = onlyOption
  ? new Set(
      onlyOption
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    )
  : null;

const EMPTY = {
  'zh-CN': '暂无更新记录。发布新版本后此处会展示该组件的变更。',
  'en-US': 'No updates yet. Changes will appear here after the next release.',
};

const readJson = (file) => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {});

const stripTitle = (markdown) => {
  const lines = markdown.replace(/^\uFEFF/, '').split(/\r?\n/);
  const index = lines.findIndex((line) => /^#\s/.test(line));
  if (index >= 0) lines.splice(index, 1);
  return lines.join('\n').trim();
};

const fileChangelog = (dir, locale) => {
  for (const name of CHANGELOG_FILES[locale]) {
    const file = join(dir, name);
    if (existsSync(file)) return stripTitle(readFileSync(file, 'utf8'));
  }
  return null;
};

const versionSection = (version) =>
  new RegExp(`^##\\s+${version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'm');

const ensureMigratedChangelog = (dir, pkg, name) => {
  const present = REQUIRED_CHANGELOG_FILES.filter((file) => existsSync(join(dir, file)));
  if (present.length === 0) return false;
  if (present.length !== REQUIRED_CHANGELOG_FILES.length) {
    throw new Error(
      `${name}: 更新日志必须同时提供 ${REQUIRED_CHANGELOG_FILES.join(' 与 ')}，当前只有 ${present.join('、')}`,
    );
  }
  for (const file of REQUIRED_CHANGELOG_FILES) {
    const text = readFileSync(join(dir, file), 'utf8');
    if (!versionSection(pkg.version).test(text)) {
      console.warn(`${name}/${file}: 缺少当前版本 ${pkg.version} 的章节，按现有内容生成`);
    }
  }
  return true;
};

const displayName = (dir, locale) => {
  const display = readComponentDisplayName(dir);
  const primary = locale === 'zh-CN' ? display.zh : display.en;
  const secondary = locale === 'zh-CN' ? display.en : display.zh;
  const pkg = readJson(join(dir, 'package.json'));
  return (primary || secondary || pkg.name || '').trim();
};

const page = (title, content, empty) => {
  const body = content.trim() ? content : `> ${empty}`;
  return `---\ntitle: ${title}\n---\n\n# ${title}\n\n${body}\n`;
};

const write = (file, content) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content, 'utf8');
};

const localeRoot = (root, locale) =>
  locale === 'zh-CN' ? join(root, 'docs', 'zh-CN', 'changelog') : join(root, 'docs', 'changelog');

const localePrefix = (locale) => (locale === 'zh-CN' ? '/zh-CN/changelog' : '/changelog');

const ensureLibraryChangelog = (root) => {
  const present = REQUIRED_CHANGELOG_FILES.filter((file) => existsSync(join(root, file)));
  if (present.length > 0 && present.length !== REQUIRED_CHANGELOG_FILES.length) {
    throw new Error(
      `组件库总览更新日志必须同时提供 ${REQUIRED_CHANGELOG_FILES.join(' 与 ')}，当前只有 ${present.join('、')}`,
    );
  }
};

const writeLibraryPages = (root) => {
  ensureLibraryChangelog(root);
  for (const locale of LOCALES) {
    const heading = locale === 'zh-CN' ? '组件库更新日志' : 'Component library changelog';
    write(
      join(localeRoot(root, locale), 'index.md'),
      page(heading, fileChangelog(root, locale) ?? '', EMPTY[locale]),
    );
  }
};

const writeComponentPage = (root, identity, missing) => {
  const dir = identity.path;
  if (!ensureMigratedChangelog(dir, identity.manifest, identity.dir)) {
    missing.push(identity.dir);
  }
  if (!onlySet || onlySet.has(identity.dir)) {
    for (const locale of LOCALES) {
      const display = displayName(dir, locale);
      const heading = locale === 'zh-CN' ? `${display} 更新日志` : `${display} changelog`;
      write(
        join(localeRoot(root, locale), `${identity.dir}.md`),
        page(heading, fileChangelog(dir, locale) ?? '', EMPTY[locale]),
      );
    }
  }
  return true;
};

const writeGroupPages = (root, category, packages, missing) => {
  const groups = {
    'en-US': { text: category.label['en-US'], items: [] },
    'zh-CN': { text: category.label['zh-CN'], items: [] },
  };
  let count = 0;
  for (const identity of packages) {
    writeComponentPage(root, identity, missing);
    for (const locale of LOCALES) {
      groups[locale].items.push({
        text: displayName(identity.path, locale),
        link: `${localePrefix(locale)}/${identity.dir}`,
      });
    }
    count += LOCALES.length;
  }
  return { groups, count };
};

export function generateChangelogPages({ root = defaultRoot } = {}) {
  if (!onlySet) {
    for (const locale of LOCALES)
      rmSync(localeRoot(root, locale), { recursive: true, force: true });
  }

  writeLibraryPages(root);

  const sidebar = {
    'en-US': [{ text: 'Component library', link: `${localePrefix('en-US')}/` }],
    'zh-CN': [{ text: '组件库', link: `${localePrefix('zh-CN')}/` }],
  };

  const packages = collectKitPackages(root);
  const missing = [];
  let count = 0;
  for (const category of KIT_CATEGORIES) {
    const categoryPackages = packages.filter((item) => item.category === category.id);
    const result = writeGroupPages(root, category, categoryPackages, missing);
    count += result.count;
    if (!result.count) continue;
    for (const locale of LOCALES) sidebar[locale].push(result.groups[locale]);
  }

  write(
    join(root, 'docs', '.vitepress', 'changelog-sidebar.json'),
    `${JSON.stringify(sidebar, null, 2)}\n`,
  );
  return { count, missing, sidebar };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { count, missing } = generateChangelogPages();
  console.info(`更新日志页面：组件库 2 份，组件详情 ${count} 份`);
  if (missing.length > 0) {
    console.info(`未配置更新日志的组件：${missing.length} 个（试点迁移中）`);
  }
}
