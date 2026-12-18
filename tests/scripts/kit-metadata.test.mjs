import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

import { loadUiloConfig } from '@uilo/config/docs';

import { KIT_CATEGORIES } from '../../categories.ts';
import { readComponentDisplayName } from '../../scripts/component-meta.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));

function listLeaves() {
  const leaves = [];
  for (const category of KIT_CATEGORIES) {
    const categoryDir = join(root, category.dir);
    for (const entry of readdirSync(categoryDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      leaves.push({
        category,
        name: entry.name,
        dir: join(categoryDir, entry.name),
        label: `${category.id}/${entry.name}`,
      });
    }
  }
  return leaves;
}

const leaves = listLeaves();

test('所有叶子子库 package.json 已移除 uilo 字段', () => {
  assert.equal(leaves.length, 91);
  for (const leaf of leaves) {
    const file = join(leaf.dir, 'package.json');
    assert.ok(existsSync(file), `${leaf.label}: 缺少 package.json`);
    const pkg = JSON.parse(readFileSync(file, 'utf8'));
    assert.equal(Object.hasOwn(pkg, 'uilo'), false, `${leaf.label}: 仍含 uilo 字段`);
    assert.ok(typeof pkg.name === 'string' && pkg.name.trim(), `${leaf.label}: 缺少包名`);
  }
});

test('所有叶子 uilo.config.ts 的 docs.package 完整且分类标签与统一分类源一致', () => {
  for (const leaf of leaves) {
    const loaded = loadUiloConfig(leaf.dir);
    assert.equal(loaded.error, null, `${leaf.label}: ${loaded.error}`);
    const meta = loaded.config?.docs?.package;
    assert.ok(meta, `${leaf.label}: 缺少 docs.package`);
    for (const key of ['name', 'slug', 'sitePath', 'siteId']) {
      assert.ok(
        typeof meta[key] === 'string' && meta[key].trim(),
        `${leaf.label}: docs.package.${key} 为空`,
      );
    }
    assert.equal(meta.kind, leaf.category.kind, `${leaf.label}: docs.package.kind 与分类不一致`);
    if (meta.kind === 'component') {
      assert.ok(
        typeof meta.since === 'string' && meta.since.trim(),
        `${leaf.label}: 组件缺少 docs.package.since`,
      );
    }
    assert.ok(
      meta.readmeBanner && typeof meta.readmeBanner === 'object',
      `${leaf.label}: 缺少 docs.package.readmeBanner`,
    );
    for (const key of ['light', 'dark', 'alt', 'width']) {
      assert.ok(meta.readmeBanner[key], `${leaf.label}: readmeBanner.${key} 为空`);
    }
    assert.deepEqual(
      meta.category,
      leaf.category.label,
      `${leaf.label}: 分类标签与 categories.ts 不一致`,
    );
  }
});

test('readComponentDisplayName 读取 uilo.config.ts 并保持既有显示名与稳定性', () => {
  assert.deepEqual(readComponentDisplayName(join(root, 'packages/basic/button')), {
    en: 'UButton Button',
    zh: 'UButton 按钮',
  });
  assert.deepEqual(readComponentDisplayName(join(root, 'packages/commons/tokens')), {
    en: 'Design tokens',
    zh: '设计变量',
  });
  for (const leaf of leaves) {
    const first = readComponentDisplayName(leaf.dir);
    const second = readComponentDisplayName(leaf.dir);
    assert.deepEqual(second, first, `${leaf.label}: 显示名不稳定`);
    assert.ok(first.en.trim(), `${leaf.label}: 英文显示名为空`);
    assert.ok(first.zh.trim(), `${leaf.label}: 中文显示名为空`);
  }
});

test('临时包回退：无 uilo.config.ts 时兼容 package.json.uilo 与包名', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'uilo-kit-metadata-'));
  t.after(() => rm(base, { recursive: true, force: true }));

  const legacyDir = join(base, 'legacy');
  await mkdir(join(legacyDir, 'src', 'i18n'), { recursive: true });
  await writeFile(
    join(legacyDir, 'package.json'),
    JSON.stringify({ name: '@fixture/legacy', uilo: { name: 'ULegacy' } }),
  );
  await writeFile(
    join(legacyDir, 'src', 'i18n', 'en-US.json'),
    JSON.stringify({ 'meta.title': 'Legacy' }),
  );
  await writeFile(
    join(legacyDir, 'src', 'i18n', 'zh-CN.json'),
    JSON.stringify({ 'meta.title': '旧组件' }),
  );
  assert.deepEqual(readComponentDisplayName(legacyDir), {
    en: 'ULegacy Legacy',
    zh: 'ULegacy 旧组件',
  });

  const plainDir = join(base, 'plain');
  await mkdir(plainDir, { recursive: true });
  await writeFile(join(plainDir, 'package.json'), JSON.stringify({ name: '@fixture/plain' }));
  assert.deepEqual(readComponentDisplayName(plainDir), {
    en: '@fixture/plain',
    zh: '@fixture/plain',
  });

  const configDir = join(base, 'config');
  await mkdir(join(configDir, 'src', 'i18n'), { recursive: true });
  await writeFile(join(configDir, 'package.json'), JSON.stringify({ name: '@fixture/config' }));
  await writeFile(
    join(configDir, 'uilo.config.json'),
    JSON.stringify({ docs: { package: { kind: 'component', name: 'UConfig' } } }),
  );
  await writeFile(
    join(configDir, 'src', 'i18n', 'en-US.json'),
    JSON.stringify({ 'meta.title': 'Config' }),
  );
  await writeFile(
    join(configDir, 'src', 'i18n', 'zh-CN.json'),
    JSON.stringify({ 'meta.title': '配置' }),
  );
  assert.deepEqual(readComponentDisplayName(configDir), {
    en: 'UConfig Config',
    zh: 'UConfig 配置',
  });
});
