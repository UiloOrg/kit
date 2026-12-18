import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { kitCategoryLabel } from '../../categories.ts';
import { generateChangelogPages } from '../../scripts/gen-changelog-pages.mjs';

const writeJson = async (file, value) => {
  await mkdir(join(file, '..'), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
};

const makePackage = async (
  root,
  category,
  dir,
  { uiloName, zh, en, version = '0.2.0', changelogEn, changelogZh } = {},
) => {
  const pkgDir = join(root, 'packages', category, dir);
  await writeJson(join(pkgDir, 'package.json'), {
    name: `@uilo/kit-${dir}`,
    version,
    uilo: { name: uiloName ?? dir },
  });
  await writeJson(join(pkgDir, 'src', 'i18n', 'zh-CN.json'), { 'meta.title': zh ?? dir });
  await writeJson(join(pkgDir, 'src', 'i18n', 'en-US.json'), { 'meta.title': en ?? dir });
  if (changelogEn) await writeFile(join(pkgDir, 'CHANGELOG.md'), changelogEn, 'utf8');
  if (changelogZh) await writeFile(join(pkgDir, 'CHANGELOG.zh-CN.md'), changelogZh, 'utf8');
};

describe('更新日志页面生成', () => {
  it('按语言读取组件 CHANGELOG 并剥离原 H1', async (t) => {
    const root = await mkdtemp(join(tmpdir(), 'uilo-changelog-'));
    t.after(() => rm(root, { recursive: true, force: true }));
    await makePackage(root, 'basic', 'button', {
      uiloName: 'UButton',
      zh: '按钮',
      en: 'Button',
      changelogEn: '# Changelog\n\n## 0.2.0\n\n- Add the label prop\n',
      changelogZh: '# 更新日志\n\n## 0.2.0\n\n- 新增 label 属性\n',
    });
    await makePackage(root, 'form', 'input', {
      uiloName: 'UInput',
      zh: '输入框',
      en: 'Input',
      changelogEn: '# Changelog\n\n## 0.2.0\n\n- Initial release\n',
      changelogZh: '# 更新日志\n\n## 0.2.0\n\n- 首个版本\n',
    });

    const { count, sidebar, missing } = generateChangelogPages({ root });
    assert.equal(count, 4);
    assert.equal(missing.length, 0);

    const zh = await readFile(join(root, 'docs', 'zh-CN', 'changelog', 'button.md'), 'utf8');
    assert.match(zh, /^---\ntitle: UButton 按钮 更新日志\n---/);
    assert.match(zh, /# UButton 按钮 更新日志/);
    assert.match(zh, /新增 label 属性/);
    assert.doesNotMatch(zh, /Add the label prop/);
    assert.doesNotMatch(zh, /# 更新日志\n/, '原 H1 应被剥离');

    const en = await readFile(join(root, 'docs', 'changelog', 'button.md'), 'utf8');
    assert.match(en, /# UButton Button changelog/);
    assert.match(en, /Add the label prop/);
    assert.doesNotMatch(en, /新增 label 属性/);

    assert.equal(sidebar['zh-CN'][0].text, '组件库');
    assert.deepEqual(
      sidebar['zh-CN'].slice(1).map((group) => group.text),
      [kitCategoryLabel('basic', 'zh-CN'), kitCategoryLabel('form', 'zh-CN')],
    );
    assert.equal(sidebar['en-US'][1].text, kitCategoryLabel('basic', 'en-US'));
    assert.equal(sidebar['zh-CN'][1].items[0].link, '/zh-CN/changelog/button');
    assert.equal(sidebar['en-US'][1].items[0].link, '/changelog/button');
  });

  it('缺少 CHANGELOG 时输出占位文案并记录未迁移组件', async (t) => {
    const root = await mkdtemp(join(tmpdir(), 'uilo-changelog-'));
    t.after(() => rm(root, { recursive: true, force: true }));
    await makePackage(root, 'basic', 'icon', { uiloName: 'UIcon', zh: '图标', en: 'Icon' });

    const { missing } = generateChangelogPages({ root });
    assert.deepEqual(missing, ['icon']);
    const zh = await readFile(join(root, 'docs', 'zh-CN', 'changelog', 'icon.md'), 'utf8');
    const en = await readFile(join(root, 'docs', 'changelog', 'icon.md'), 'utf8');
    assert.match(zh, /暂无更新记录/);
    assert.match(en, /No updates yet/);
  });

  it('已迁移组件必须同时提供中英更新日志', async (t) => {
    const root = await mkdtemp(join(tmpdir(), 'uilo-changelog-'));
    t.after(() => rm(root, { recursive: true, force: true }));
    await makePackage(root, 'basic', 'badge', {
      uiloName: 'UBadge',
      zh: '徽标',
      en: 'Badge',
      changelogEn: '# Changelog\n\n## 0.2.0\n\n- One change\n',
    });

    assert.throws(
      () => generateChangelogPages({ root }),
      /必须同时提供 CHANGELOG\.md 与 CHANGELOG\.zh-CN\.md/,
    );
  });

  it('已迁移组件缺少当前版本章节时告警并按现有内容生成', async (t) => {
    const root = await mkdtemp(join(tmpdir(), 'uilo-changelog-'));
    t.after(() => rm(root, { recursive: true, force: true }));
    await makePackage(root, 'basic', 'tag', {
      uiloName: 'UTag',
      zh: '标签',
      en: 'Tag',
      changelogEn: '# Changelog\n\n## 0.1.0\n\n- Old change\n',
      changelogZh: '# 更新日志\n\n## 0.1.0\n\n- 旧变更\n',
    });
    const warn = t.mock.method(console, 'warn', () => undefined);

    generateChangelogPages({ root });
    assert.match(String(warn.mock.calls[0]?.arguments[0]), /缺少当前版本 0\.2\.0 的章节/);
    assert.match(
      await readFile(join(root, 'docs', 'zh-CN', 'changelog', 'tag.md'), 'utf8'),
      /旧变更/,
    );
  });

  it('组件库总览按语言读取根 CHANGELOG', async (t) => {
    const root = await mkdtemp(join(tmpdir(), 'uilo-changelog-'));
    t.after(() => rm(root, { recursive: true, force: true }));
    await writeFile(
      join(root, 'CHANGELOG.md'),
      '# @uilo/kit\n\n## 0.2.0\n\n- Aggregate update\n',
      'utf8',
    );
    await writeFile(
      join(root, 'CHANGELOG.zh-CN.md'),
      '# @uilo/kit\n\n## 0.2.0\n\n- 聚合更新\n',
      'utf8',
    );

    generateChangelogPages({ root });
    const zh = await readFile(join(root, 'docs', 'zh-CN', 'changelog', 'index.md'), 'utf8');
    const en = await readFile(join(root, 'docs', 'changelog', 'index.md'), 'utf8');
    assert.match(zh, /# 组件库更新日志/);
    assert.match(zh, /聚合更新/);
    assert.doesNotMatch(zh, /Aggregate update/);
    assert.match(en, /# Component library changelog/);
    assert.match(en, /Aggregate update/);
    assert.doesNotMatch(en, /聚合更新/);
  });

  it('组件库总览只有英文更新日志时报错', async (t) => {
    const root = await mkdtemp(join(tmpdir(), 'uilo-changelog-'));
    t.after(() => rm(root, { recursive: true, force: true }));
    await writeFile(
      join(root, 'CHANGELOG.md'),
      '# @uilo/kit\n\n## 0.2.0\n\n- Aggregate update\n',
      'utf8',
    );

    assert.throws(() => generateChangelogPages({ root }), /组件库总览更新日志必须同时提供/);
  });
});
