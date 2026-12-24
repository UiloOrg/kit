import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, realpathSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, it } from 'node:test';

import { KIT_CATEGORIES } from '../../categories.ts';

const kitRoot = resolve(import.meta.dirname, '../..');
const generator = realpathSync(resolve(kitRoot, 'node_modules/@uilo/cli-press/src/generate.mjs'));
const packageRoot = join(kitRoot, 'packages');

const EXTRAS = KIT_CATEGORIES.filter((category) => category.kind === 'library').flatMap(
  (category) => {
    const categoryDir = join(kitRoot, category.dir);
    return readdirSync(categoryDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => {
        const dir = `${category.id}/${entry.name}`;
        const manifest = JSON.parse(
          readFileSync(join(categoryDir, entry.name, 'package.json'), 'utf8'),
        );
        return [dir, String(manifest.name).replace(/^@uilo\//, '')];
      });
  },
);

describe('非组件文档', () => {
  it('库包清单由 categories.ts 的 library 分类目录扫描得到', () => {
    assert.ok(EXTRAS.length > 0);
    assert.equal(new Set(EXTRAS.map(([dir]) => dir)).size, EXTRAS.length);
  });

  it('每个非组件包都有中英文文档源且只写正文', async () => {
    const headings = (text) => (text.match(/^## /gm) ?? []).length;
    for (const [dir, slug] of EXTRAS) {
      const content = {};
      for (const locale of ['zh-CN', 'en-US']) {
        const file = join(packageRoot, dir, 'content', `${locale}.md`);
        content[locale] = await readFile(file, 'utf8');
        assert.ok(content[locale].trim(), `${slug}/${locale} 文档源为空`);
        assert.doesNotMatch(content[locale], /^#\s/m, `${slug}/${locale} 不应包含 H1`);
        assert.doesNotMatch(
          content[locale],
          /^## (?:Install|安装)\s*$/m,
          `${slug}/${locale} 的安装段应由生成器产出`,
        );
        assert.doesNotMatch(
          content[locale],
          /README(?:\.zh-CN)?\.md/,
          `${slug}/${locale} 不应包含语言切换`,
        );
      }
      assert.equal(
        headings(content['zh-CN']),
        headings(content['en-US']),
        `${slug} 中英文章节数量不一致`,
      );
      assert.doesNotMatch(content['en-US'], /[\u4e00-\u9fff]/, `${slug}/en-US 含中文`);
    }
  });

  it('生成的文档页使用组件页骨架', async (t) => {
    const docs = await mkdtemp(join(tmpdir(), 'uilo-kit-docs-'));
    t.after(() => rm(docs, { recursive: true, force: true }));
    await mkdir(join(docs, '.vitepress'), { recursive: true });

    execFileSync('node', [generator, '--root', packageRoot, '--docs', docs], {
      cwd: kitRoot,
      stdio: 'ignore',
      timeout: 120_000,
    });

    for (const [, slug] of EXTRAS) {
      const en = await readFile(join(docs, 'components', `${slug}.md`), 'utf8');
      const zh = await readFile(join(docs, 'zh-CN', 'components', `${slug}.md`), 'utf8');

      assert.match(en, /^---\ntitle: "?.+ @uilo\/kit-[\w-]+"?\n---/);
      assert.match(zh, /^---\ntitle: "?.+ @uilo\/kit-[\w-]+"?\n---/);
      assert.match(en, /## Install\n\n```bash\npnpm add @uilo\/kit-[\w-]+\n```/);
      assert.match(zh, /## 安装\n\n```bash\npnpm add @uilo\/kit-[\w-]+\n```/);
      assert.match(en, /## Usage/);
      assert.match(zh, /## 使用/);
      assert.match(en, /<p class="component-meta">.+ · Since [\d.]+ · <DocLink href=/);
      assert.match(zh, /<p class="component-meta">.+ · 起始版本 [\d.]+ · <DocLink href=/);
      assert.doesNotMatch(en, /^# @uilo\//m);
      assert.doesNotMatch(zh, /^# @uilo\//m);
      assert.doesNotMatch(en, /^English \| \[简体中文\]/m);
      assert.doesNotMatch(zh, /^\[English\]\(.+\) \| 简体中文/m);
    }

    for (const [, slug] of EXTRAS) {
      if (slug === 'kit-style' || slug === 'kit-i18n') continue;
      const zh = await readFile(join(docs, 'zh-CN', 'components', `${slug}.md`), 'utf8');
      assert.match(zh, /## API/, `${slug} 缺少 API 章节`);
      assert.match(zh, /<(?:FunctionTable|ValueTable|TypesTable) /, `${slug} 缺少 API 表格`);
      assert.match(zh, /const typeLinks = \{/, `${slug} 缺少类型链接`);
    }
    const location = await readFile(join(docs, 'zh-CN', 'components', 'kit-navigation.md'), 'utf8');
    assert.match(location, /"Location":"#type-Location"/);
    assert.match(location, /<ClassTable :classes="classes"/);
  });

  it('需要的非组件包生成示例，无示例包不渲染示例段', async (t) => {
    const docs = await mkdtemp(join(tmpdir(), 'uilo-kit-docs-'));
    t.after(() => rm(docs, { recursive: true, force: true }));
    await mkdir(join(docs, '.vitepress'), { recursive: true });

    execFileSync('node', [generator, '--root', packageRoot, '--docs', docs], {
      cwd: kitRoot,
      stdio: 'ignore',
      timeout: 120_000,
    });

    for (const slug of [
      'kit-canvas',
      'kit-clipboard',
      'kit-use-async-action',
      'kit-use-controllable-state',
    ]) {
      const en = await readFile(join(docs, 'components', `${slug}.md`), 'utf8');
      const zh = await readFile(join(docs, 'zh-CN', 'components', `${slug}.md`), 'utf8');
      assert.match(en, /## Examples\n\n(?:### [^\n]+\n\n)?<ExampleBlock /, `${slug} 缺少英文示例`);
      assert.match(zh, /## 示例\n\n(?:### [^\n]+\n\n)?<ExampleBlock /, `${slug} 缺少中文示例`);
      assert.match(en, /:playground="false"/, `${slug} 示例不应进入演练场`);
      const member = slug.replace(/^kit-/, '');
      const locator = new RegExp(`<ExampleBlock[^>]*component="${member}"[^>]*example="[^"]+"`);
      assert.match(en, locator, `${slug} 示例缺少设备预览定位属性`);
      assert.match(zh, locator, `${slug} 示例缺少设备预览定位属性`);
    }

    const script = await readFile(join(docs, 'components', 'kit-script.md'), 'utf8');
    assert.doesNotMatch(script, /## Examples/, 'kit-script 不应渲染示例段');
    assert.doesNotMatch(script, /ExampleBlock/, 'kit-script 不应引入示例组件');
  });
});
