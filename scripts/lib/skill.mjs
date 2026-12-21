import fs from 'node:fs';
import path from 'node:path';

import { loadUiloConfig, siteUrl } from '@uilo/config/docs';

import { KIT_CATEGORIES } from '../../categories.ts';
import { collectKitPackages } from './kit-packages.mjs';

const SKILL_LOCALES = [
  { locale: 'en-US', suffix: '' },
  { locale: 'zh-CN', suffix: '-zh-cn' },
];

const SKILL_TEMPLATE = {
  'en-US': {
    heading: (name) => `# ${name} component library skill`,
    usageTitle: '## How to use',
    steps: [
      'Read the index below to locate the resource file for a component or capability.',
      'Open the referenced resource file for install, examples and API before writing code.',
      'Import by package name in examples; prefer the aggregate package or a single package instead of copying implementations.',
      'Consume `--uilo-*` design tokens only; use `px()` from `@uilo/kit-unit` for layout and font tokens for type.',
      'Use component imperative or declarative APIs for overlays and dialogs; never use native browser dialogs.',
      'Every file under `resources/` is a sub-skill with its own name and trigger description; load only the ones you need.',
    ],
    docsSite: 'Docs site',
    indexTitle: '## Index',
  },
  'zh-CN': {
    heading: (name) => `# ${name} 组件库技能`,
    usageTitle: '## 使用方式',
    steps: [
      '先阅读下方索引，按组件或能力名称定位对应资源文件。',
      '打开索引指向的资源文件获取安装、示例与 API，再开始写代码。',
      '示例统一按包名导入，优先使用聚合包或单个子包，不复制组件实现。',
      '样式只消费 `--uilo-*` 设计变量；布局使用 `@uilo/kit-unit` 的 `px()`，字号使用字体 token。',
      '浮层与弹窗走组件提供的命令式或声明式 API；不要使用系统原生弹窗。',
      '`resources/` 下每个文件都是独立子技能，带自己的名称与触发说明；只加载需要的子技能。',
    ],
    docsSite: '文档站',
    indexTitle: '## 索引',
  },
};

const ROOT_README_FILES = {
  'en-US': ['README.md', 'README.zh-CN.md', 'content/en-US.md'],
  'zh-CN': ['README.zh-CN.md', 'README.md', 'content/zh-CN.md'],
};

const readJson = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
};

const readText = (file) => {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch {
    return null;
  }
};

const isString = (value) => typeof value === 'string' && value.trim() !== '';

const toSkillName = (value) =>
  String(value ?? '')
    .toLowerCase()
    .replace(/^@/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const localized = (value, locale) => {
  if (typeof value === 'string') return value.trim();
  if (!value || typeof value !== 'object') return '';
  return String(value[locale] ?? value['zh-CN'] ?? Object.values(value)[0] ?? '').trim();
};

const firstParagraph = (root, locale) => {
  const text =
    readText(path.join(root, 'content', `${locale}.md`)) ??
    readText(path.join(root, 'content', 'zh-CN.md')) ??
    '';
  return (
    text
      .split(/\r?\n\s*\r?\n/)
      .map((part) => part.trim())
      .find((part) => part && !part.startsWith('#')) ?? ''
  );
};

const stripLeadingBanner = (text) =>
  text.replace(/^\s*<p\s+align="center">[\s\S]*?<\/p>\s*/i, '').trimStart();

const stripGeneratedNote = (text) =>
  text
    .split(/\r?\n/)
    .filter((line) => !/^>\s*自动生成/.test(line.trim()))
    .filter((line) => !/^>\s*Auto-generated/i.test(line.trim()))
    .filter((line) => !/^<!--\s*(?:自动生成|Auto-generated)/.test(line.trim()))
    .filter(
      (line) =>
        !/^-\s*(Category|Since|Repository|Documentation)\s*:/i.test(line.trim()) &&
        !/^-\s*(分类|起始版本|仓库|文档)：/.test(line.trim()),
    )
    .join('\n')
    .trim();

const stripLanguageSwitch = (text) =>
  text
    .split(/\r?\n/)
    .filter(
      (line) =>
        !/^\[English\].*\|\s*简体中文\s*$/.test(line.trim()) &&
        !/^English\s*\|\s*\[简体中文\]/.test(line.trim()),
    )
    .join('\n')
    .trim();

const stripFirstHeading = (text) => text.replace(/^#\s+.*(?:\r?\n)+/, '').trim();

const cleanReadmeBody = (text) =>
  stripFirstHeading(stripLanguageSwitch(stripGeneratedNote(stripLeadingBanner(text))))
    .replace(/\n{3,}/g, '\n\n')
    .trim();

const readCatalog = (dir, locale) => {
  for (const name of [locale, 'zh-CN', 'en-US']) {
    const value = readJson(path.join(dir, 'src', 'i18n', `${name}.json`));
    if (value) return value;
  }
  return {};
};

const parseFrontmatter = (text) => {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return {};
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const at = line.indexOf(':');
    if (at < 0) continue;
    const key = line.slice(0, at).trim();
    const raw = line.slice(at + 1).trim();
    meta[key] = raw.startsWith('"') ? JSON.parse(raw) : raw;
  }
  return meta;
};

const cell = (value) =>
  String(value ?? '')
    .replace(/\s+/g, ' ')
    .replace(/\|/g, '\\|')
    .trim();

const categoryLabel = (id, locale) =>
  KIT_CATEGORIES.find((category) => category.id === id)?.label?.[locale] ?? id;

const collectEntries = (root, { locale }) => {
  const packages = collectKitPackages(root);
  const entries = [];
  for (const identity of packages) {
    const category = KIT_CATEGORIES.find((item) => item.id === identity.category);
    if (!category) continue;
    const docs = identity.configPackage ?? {};
    const catalog = readCatalog(identity.path, locale);
    const title = catalog['meta.title'] || docs.title || docs.name || identity.dir;
    const description =
      catalog['meta.description'] ||
      localized(docs.summary, locale) ||
      localized(docs.whenToUse, locale) ||
      identity.manifest.description ||
      title;
    let body =
      (ROOT_README_FILES[locale] ?? ROOT_README_FILES['en-US'])
        .map((file) => readText(path.join(identity.path, file)))
        .filter(Boolean)
        .map((text) => cleanReadmeBody(text))
        .find(Boolean) ?? '';
    if (!body) {
      const content =
        readText(path.join(identity.path, 'content', `${locale}.md`)) ??
        readText(path.join(identity.path, 'content', 'zh-CN.md')) ??
        '';
      body = content.trim() || `${description}\n`;
    }
    const siteId = docs.siteId;
    const sitePath = docs.sitePath || identity.sitePath || `components/${identity.slug}`;
    const name = isString(docs.name) ? docs.name : title;
    entries.push({
      category: category.id,
      categoryLabel: categoryLabel(category.id, locale),
      packageName: identity.packageName,
      slug: identity.slug,
      name,
      displayName: [name, title].filter(Boolean).join(' '),
      description: String(description).replace(/\s+/g, ' ').trim(),
      body: String(body).trim(),
      docsUrl: siteId ? siteUrl(siteId, sitePath, locale) : '',
      siteBase: siteId ? siteUrl(siteId, '', locale) : '',
      since: docs.since ?? identity.version ?? '',
    });
  }
  return entries;
};

const renderResource = (entry, variant) => {
  const zh = variant.locale === 'zh-CN';
  const frontmatter = [
    '---',
    `name: ${variant.name}-${entry.slug}`,
    `description: ${JSON.stringify(entry.description)}`,
    '---',
    '',
  ].join('\n');
  const header = [
    `# ${entry.displayName}`,
    '',
    zh ? `- 包：\`${entry.packageName}\`` : `- Package: \`${entry.packageName}\``,
  ];
  if (entry.since) header.push(zh ? `- 起始版本：${entry.since}` : `- Since: ${entry.since}`);
  if (entry.docsUrl) header.push(zh ? `- 文档：${entry.docsUrl}` : `- Docs: ${entry.docsUrl}`);
  header.push(zh ? `- 分类：${entry.categoryLabel}` : `- Category: ${entry.categoryLabel}`);
  const body = entry.body.includes(entry.packageName)
    ? entry.body
    : [
        zh
          ? `安装：\`pnpm add ${entry.packageName}\``
          : `Install: \`pnpm add ${entry.packageName}\``,
        '',
        entry.body,
      ].join('\n');
  return `${frontmatter}${header.join('\n')}\n\n${body}\n`;
};

export function collectSkillVariants(root) {
  const manifest = readJson(path.join(root, 'package.json')) ?? {};
  const loaded = loadUiloConfig(root);
  const docsPackage = loaded.error ? null : (loaded.config?.docs?.package ?? null);
  const baseName = toSkillName(manifest.name);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(baseName)) {
    throw new Error('无法从根 package.json name 派生 skill 名称（需为 kebab-case）');
  }
  return SKILL_LOCALES.map(({ locale, suffix }) => {
    const name = `${baseName}${suffix}`;
    const summary =
      localized(docsPackage?.summary, locale) ||
      firstParagraph(root, locale) ||
      localized(docsPackage?.summary, 'en-US') ||
      manifest.description ||
      baseName;
    const whenToUse = localized(docsPackage?.whenToUse, locale);
    const description = [summary, whenToUse]
      .filter(Boolean)
      .join(locale === 'zh-CN' ? '' : ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return {
      name,
      baseName,
      description,
      output: `skills/${name}`,
      locale,
      entries: collectEntries(root, { locale }),
    };
  });
}

export function composeSkillVariant(variant) {
  const copy = SKILL_TEMPLATE[variant.locale] ?? SKILL_TEMPLATE['en-US'];
  const resources = variant.entries.map((entry) => {
    const rel = `resources/${entry.slug}.md`;
    const content = renderResource(entry, variant);
    const meta = parseFrontmatter(content);
    return {
      entry,
      rel,
      name: meta.name ?? `${variant.name}-${entry.slug}`,
      description: meta.description ?? entry.description,
    };
  });
  const lines = [
    '---',
    `name: ${variant.name}`,
    `description: ${JSON.stringify(variant.description)}`,
    '---',
    '',
    copy.heading(variant.name),
    '',
    variant.description,
    '',
    copy.usageTitle,
    '',
    ...copy.steps.map((step, index) => `${index + 1}. ${step}`),
    '',
    copy.indexTitle,
    '',
  ];
  const siteEntry = variant.entries.find((entry) => entry.siteBase);
  if (siteEntry)
    lines.push(
      `${copy.docsSite}${variant.locale === 'zh-CN' ? '：' : ': '}${siteEntry.siteBase}`,
      '',
    );
  for (const category of KIT_CATEGORIES) {
    const items = resources.filter((item) => item.entry.category === category.id);
    if (items.length === 0) continue;
    lines.push(`### ${categoryLabel(category.id, variant.locale)}`, '');
    for (const item of items) {
      lines.push(`- ${item.rel} — ${cell(item.description)}`);
    }
    lines.push('');
  }
  const skillFile = `${lines.join('\n').trimEnd()}\n`;
  const files = new Map([[`${variant.output}/SKILL.md`, skillFile]]);
  for (const item of resources) {
    files.set(`${variant.output}/${item.rel}`, renderResource(item.entry, variant));
  }
  return { files, resourceFiles: resources.map((item) => item.rel) };
}

export function buildSkillFiles(root) {
  const variants = collectSkillVariants(root);
  const files = new Map();
  const outputs = [];
  let skillCount = 0;
  for (const variant of variants) {
    const composed = composeSkillVariant(variant);
    skillCount += variant.entries.length;
    outputs.push({ output: variant.output, resourceFiles: composed.resourceFiles });
    for (const [rel, content] of composed.files) files.set(rel, content);
  }
  return { variants, files, outputs, skillCount };
}

const walkFiles = (dir) => {
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const files = [];
  for (const entry of entries) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkFiles(abs).map((item) => `${entry.name}/${item}`));
    else if (entry.isFile()) files.push(entry.name);
  }
  return files.sort();
};

const staleResources = (root, outputs) =>
  outputs.flatMap(({ output, resourceFiles }) => {
    const expected = new Set(resourceFiles.map((rel) => rel.replace(/^resources\//, '')));
    return walkFiles(path.join(root, output, 'resources'))
      .filter((rel) => !expected.has(rel))
      .map((rel) => `${output}/resources/${rel}`);
  });

export function checkSkill(root) {
  const { files, outputs, skillCount } = buildSkillFiles(root);
  const diagnostics = [];
  for (const [rel, expected] of files) {
    const actual = readText(path.join(root, rel));
    if (actual === expected) continue;
    diagnostics.push(
      actual === null
        ? `${rel} 未生成（运行 pnpm skill:gen）`
        : `${rel} 与子包文档不一致（运行 pnpm skill:gen）`,
    );
  }
  for (const rel of staleResources(root, outputs)) {
    diagnostics.push(`${rel} 没有对应的子包（运行 pnpm skill:gen）`);
  }
  return { diagnostics, skillCount, skillCountVariants: outputs.length };
}

export function writeSkill(root, { dryRun = false } = {}) {
  const { files, outputs } = buildSkillFiles(root);
  const fixes = [];
  for (const [rel, expected] of files) {
    const target = path.join(root, rel);
    const actual = readText(target);
    if (actual === expected) continue;
    fixes.push({ path: rel, action: actual === null ? 'write' : 'update' });
    if (dryRun) continue;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const tmp = `${target}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, expected);
    fs.renameSync(tmp, target);
  }
  for (const rel of staleResources(root, outputs)) {
    fixes.push({ path: rel, action: 'delete' });
    if (!dryRun) fs.rmSync(path.join(root, rel), { force: true });
  }
  return fixes;
}
