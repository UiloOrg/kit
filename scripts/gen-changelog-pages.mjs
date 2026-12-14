import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const defaultRoot = fileURLToPath(new URL('..', import.meta.url));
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

const CATEGORIES = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];
const LOCALES = ['en-US', 'zh-CN'];
const CHANGELOG_FILES = {
  'en-US': ['CHANGELOG.md'],
  'zh-CN': ['CHANGELOG.zh-CN.md'],
};
const REQUIRED_CHANGELOG_FILES = ['CHANGELOG.md', 'CHANGELOG.zh-CN.md'];

const EXTRA_GROUPS = [
  { category: 'commons', label: { 'zh-CN': '基础能力', 'en-US': 'Foundations' } },
  { category: 'hooks', label: { 'zh-CN': '组合式函数', 'en-US': 'Composables' } },
  { category: 'functions', label: { 'zh-CN': '前端函数', 'en-US': 'Functions' } },
];

const CATEGORY_LABEL = {
  basic: { 'zh-CN': '基础', 'en-US': 'Basic' },
  form: { 'zh-CN': '表单', 'en-US': 'Form' },
  feedback: { 'zh-CN': '反馈', 'en-US': 'Feedback' },
  layout: { 'zh-CN': '布局', 'en-US': 'Layout' },
  navigation: { 'zh-CN': '导航', 'en-US': 'Navigation' },
  overlay: { 'zh-CN': '浮层', 'en-US': 'Overlay' },
  data: { 'zh-CN': '数据展示', 'en-US': 'Data Display' },
};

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
  const pkg = readJson(join(dir, 'package.json'));
  const title = readJson(join(dir, 'src', 'i18n', `${locale}.json`))['meta.title'] ?? '';
  const name = pkg.uilo?.name ?? '';
  return [title, name].filter(Boolean).join(' ') || pkg.name || '';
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

const categoryDirs = (root, category) => {
  try {
    return readdirSync(join(root, 'packages', category), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
  } catch {
    return [];
  }
};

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

const writeComponentPage = (root, category, name, missing) => {
  const dir = join(root, 'packages', category, name);
  if (!existsSync(join(dir, 'package.json'))) return null;
  const pkg = readJson(join(dir, 'package.json'));
  if (!ensureMigratedChangelog(dir, pkg, name)) {
    missing.push(name);
  }
  if (!onlySet || onlySet.has(name)) {
    for (const locale of LOCALES) {
      const display = displayName(dir, locale);
      const heading = locale === 'zh-CN' ? `${display} 更新日志` : `${display} changelog`;
      write(
        join(localeRoot(root, locale), `${name}.md`),
        page(heading, fileChangelog(dir, locale) ?? '', EMPTY[locale]),
      );
    }
  }
  return true;
};

const writeGroupPages = (root, category, label, missing) => {
  const groups = {
    'en-US': { text: label['en-US'], items: [] },
    'zh-CN': { text: label['zh-CN'], items: [] },
  };
  let count = 0;
  for (const name of categoryDirs(root, category)) {
    if (writeComponentPage(root, category, name, missing) === null) continue;
    for (const locale of LOCALES) {
      groups[locale].items.push({
        text: displayName(join(root, 'packages', category, name), locale),
        link: `${localePrefix(locale)}/${name}`,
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

  const missing = [];
  let count = 0;
  for (const category of CATEGORIES) {
    const result = writeGroupPages(root, category, CATEGORY_LABEL[category], missing);
    count += result.count;
    if (!result.count) continue;
    for (const locale of LOCALES) sidebar[locale].push(result.groups[locale]);
  }
  for (const group of EXTRA_GROUPS) {
    const result = writeGroupPages(root, group.category, group.label, missing);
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
