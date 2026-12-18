import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, it } from 'node:test';

import {
  KIT_CATEGORIES,
  KIT_COMPONENT_CATEGORY_IDS,
  KIT_LIBRARY_CATEGORY_IDS,
  kitCategoryLabel,
} from '../../categories.ts';

const kitRoot = resolve(import.meta.dirname, '../..');
const readText = (relative) => readFileSync(join(kitRoot, relative), 'utf8');
const readJson = (relative) => JSON.parse(readText(relative));

const mentionedCategories = (line, locale) =>
  new Set(
    CATEGORY_ALIASES[locale]
      .filter(([, aliases]) => aliases.some((alias) => line.includes(alias)))
      .map(([id]) => id),
  );

const assertContentPackageGroups = (file, locale) => {
  const text = readText(file);
  for (const line of text.split(/\r?\n/)) {
    const packages = [...line.matchAll(/@uilo\/kit-[\w-]+/g)].map((match) => match[0]);
    if (!packages.length) continue;
    const mentioned = mentionedCategories(line, locale);
    if (mentioned.size === 0) continue;
    for (const name of packages) {
      const category = libraryCategoryByPackage.get(name);
      if (!category) continue;
      assert.ok(
        mentioned.has(category),
        `${file}: ${name} 属于 ${category}，但该行列在 ${[...mentioned].join('、')}`,
      );
    }
  }
};

const walkFiles = (relativeDir) =>
  readdirSync(join(kitRoot, relativeDir), { withFileTypes: true }).flatMap((entry) => {
    const relative = `${relativeDir}/${entry.name}`;
    return entry.isDirectory() ? walkFiles(relative) : [relative];
  });

const scanCategoryPackages = (category) => {
  const categoryDir = join(kitRoot, category.dir);
  return readdirSync(categoryDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const manifestFile = join(categoryDir, entry.name, 'package.json');
      assert.ok(existsSync(manifestFile), `${category.id}/${entry.name}: 缺少 package.json`);
      const pkg = JSON.parse(readFileSync(manifestFile, 'utf8'));
      return { dir: `${category.id}/${entry.name}`, name: pkg.name };
    });
};

const libraryCategories = KIT_CATEGORIES.filter((category) => category.kind === 'library');
const componentCategories = KIT_CATEGORIES.filter((category) => category.kind === 'component');
const libraryPackages = libraryCategories.flatMap((category) =>
  scanCategoryPackages(category).map((pkg) => ({ ...pkg, categoryId: category.id })),
);
const componentPackages = componentCategories.flatMap((category) => scanCategoryPackages(category));
const libraryCategoryByPackage = new Map(libraryPackages.map((pkg) => [pkg.name, pkg.categoryId]));

const CATEGORY_ALIASES = {
  'zh-CN': [
    ['commons', ['通用', '基础库', '基础能力']],
    ['functions', ['函数', '前端函数']],
    ['hooks', ['组合式函数']],
  ],
  'en-US': [
    ['commons', ['Commons', 'Foundations']],
    ['functions', ['Functions']],
    ['hooks', ['Hooks']],
  ],
};

describe('Kit 文档内容与静态数据', () => {
  it('静态指南与首页不硬编码过期的组件总数和当前版本', () => {
    const guideEn = readText('docs/guide/index.md');
    const guideZh = readText('docs/zh-CN/guide/index.md');
    assert.doesNotMatch(guideEn, /\b76\b/, '英文指南不应硬编码组件总数');
    assert.doesNotMatch(guideEn, /\bseven categories\b/i, '英文指南不应硬编码分类总数');
    assert.doesNotMatch(guideZh, /76/, '中文指南不应硬编码组件总数');
    assert.doesNotMatch(guideZh, /7\s*个分类/, '中文指南不应硬编码分类总数');

    for (const file of ['docs/guide/versioning.md', 'docs/zh-CN/guide/versioning.md']) {
      const text = readText(file);
      assert.doesNotMatch(text, /\b0\.\d+\.\d+\b/, `${file} 不应硬编码具体补丁版本`);
      assert.match(text, /package\.json/, `${file} 应说明以 package.json 为准`);
    }

    const homeFiles = [
      'docs/.vitepress/components/HomePage.vue',
      'docs/.vitepress/components/home-copy.ts',
      ...walkFiles('docs/.vitepress/components/home'),
    ];
    for (const file of homeFiles) {
      const text = readText(file);
      assert.doesNotMatch(text, /\b\d+\.\d+\.\d+\b/, `${file} 不应硬编码具体版本号`);
      assert.doesNotMatch(text, /\b76\b/, `${file} 不应硬编码组件总数`);
      assert.doesNotMatch(text, /\bthemes\s*:\s*\d/, `${file} 不应硬编码主题数量`);
    }

    assert.match(readText('docs/.vitepress/components/HomePage.vue'), /\.\/home\/kit-meta/);
    assert.match(readText('docs/.vitepress/components/home-copy.ts'), /\.\/home\/kit-meta/);
    const sharedMeta = readText('docs/.vitepress/components/home/kit-meta.ts');
    assert.match(sharedMeta, /categories\.ts/);
    assert.match(sharedMeta, /package\.json/);
    assert.match(sharedMeta, /sidebar\.json/);
  });

  it('content 包说明不把库包归入错误分类并指向组件库总览', () => {
    const contents = [
      ['content/zh-CN.md', 'zh-CN'],
      ['content/en-US.md', 'en-US'],
    ];
    for (const [file, locale] of contents) {
      assertContentPackageGroups(file, locale);
    }
    assert.match(
      readText('content/zh-CN.md'),
      /\[组件库总览\]\(https:\/\/uiloorg\.github\.io\/kit\/zh-CN\/components\/\)/,
    );
    assert.match(
      readText('content/en-US.md'),
      /\[components overview\]\(https:\/\/uiloorg\.github\.io\/kit\/components\/\)/i,
    );
  });

  it('所有库包数量与 categories 扫描、侧栏和依赖一致', () => {
    assert.deepEqual(
      libraryCategories.map((category) => category.id),
      KIT_LIBRARY_CATEGORY_IDS,
    );
    assert.deepEqual(
      componentCategories.map((category) => category.id),
      KIT_COMPONENT_CATEGORY_IDS,
    );
    assert.ok(libraryPackages.length > 0);
    assert.equal(
      new Set(libraryPackages.map((pkg) => pkg.name)).size,
      libraryPackages.length,
      '库包包名不应重复',
    );

    const dependencies = new Set(
      Object.keys(readJson('package.json').dependencies ?? {}).filter((name) =>
        name.startsWith('@uilo/kit-'),
      ),
    );
    for (const pkg of libraryPackages) {
      assert.ok(dependencies.has(pkg.name), `package.json 缺少库包依赖 ${pkg.name}`);
    }
    assert.equal(
      dependencies.size,
      libraryPackages.length + componentPackages.length,
      '依赖中的包数应与组件与库包目录扫描总数一致',
    );

    const sidebar = readJson('docs/.vitepress/sidebar.json');
    for (const category of libraryCategories) {
      const expected = libraryPackages.filter((pkg) => pkg.categoryId === category.id).length;
      assert.ok(expected > 0, `${category.id} 分类下没有库包`);
      for (const locale of ['zh-CN', 'en-US']) {
        const group = sidebar[locale].find(
          (item) => item.text === kitCategoryLabel(category.id, locale),
        );
        assert.ok(group, `侧栏缺少 ${locale} 的 ${category.id} 分组`);
        assert.equal(
          group.items?.length,
          expected,
          `${locale} 侧栏 ${category.id} 分组项数应与目录扫描一致`,
        );
      }
    }

    const extrasTest = readText('tests/scripts/docs-extras.test.mjs');
    assert.doesNotMatch(extrasTest, /const\s+EXTRAS\s*=\s*\[/, 'docs-extras 不应维护静态包列表');
    assert.match(extrasTest, /kind\s*===\s*'library'/, 'docs-extras 应从 categories.ts 扫描库包');
  });
});
