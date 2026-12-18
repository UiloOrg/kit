import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

import { loadUiloConfig } from '@uilo/config/docs';

import {
  KIT_CATEGORIES,
  KIT_CATEGORY_IDS,
  KIT_COMPONENT_CATEGORY_IDS,
  KIT_LIBRARY_CATEGORY_IDS,
  kitCategoryLabel,
  kitCategoryOrder,
} from '../../categories.ts';

const root = fileURLToPath(new URL('../..', import.meta.url));

test('分类元数据唯一源：id、目录、顺序与标签完整一致', () => {
  assert.equal(new Set(KIT_CATEGORY_IDS).size, KIT_CATEGORY_IDS.length);
  assert.equal(
    KIT_COMPONENT_CATEGORY_IDS.length + KIT_LIBRARY_CATEGORY_IDS.length,
    KIT_CATEGORY_IDS.length,
  );
  const orders = KIT_CATEGORIES.map((category) => category.order);
  assert.deepEqual(
    orders,
    [...orders].sort((a, b) => a - b),
  );
  for (const category of KIT_CATEGORIES) {
    assert.equal(category.dir, `packages/${category.id}`);
    assert.ok(category.label['zh-CN'] && category.label['en-US']);
    assert.equal(kitCategoryLabel(category.id, 'zh-CN'), category.label['zh-CN']);
    assert.equal(kitCategoryLabel(category.id, 'en-US'), category.label['en-US']);
    assert.equal(kitCategoryOrder(category.id), category.order);
  }
});

test('每个子库的 uilo.config.ts 分类标签与统一分类源一致', () => {
  for (const category of KIT_CATEGORIES) {
    const categoryDir = join(root, category.dir);
    for (const entry of readdirSync(categoryDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const dir = join(categoryDir, entry.name);
      const loaded = loadUiloConfig(dir);
      assert.equal(loaded.error, null, `${category.id}/${entry.name}: ${loaded.error}`);
      assert.deepEqual(
        loaded.config.docs?.package?.category,
        category.label,
        `${category.id}/${entry.name}`,
      );
    }
  }
});
