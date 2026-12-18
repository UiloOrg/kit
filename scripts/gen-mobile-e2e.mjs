import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

import { KIT_CATEGORIES } from '../categories.ts';
import { MOBILE_SPEC_FILENAME, MOBILE_VIEWPORT } from '../docs/.vitepress/report-config.ts';

const root = fileURLToPath(new URL('..', import.meta.url));

const components = [];
for (const category of KIT_CATEGORIES.filter((item) => item.kind === 'component')) {
  const categoryDir = join(root, category.dir);
  let entries = [];
  try {
    entries = readdirSync(categoryDir, { withFileTypes: true });
  } catch {
    continue;
  }
  for (const entry of entries.filter((item) => item.isDirectory())) {
    const componentDir = join(categoryDir, entry.name);
    const e2eDir = join(componentDir, 'tests', 'e2e');
    try {
      statSync(join(componentDir, 'playwright.config.ts'));
      statSync(e2eDir);
      components.push({ category: category.id, name: entry.name, e2eDir });
    } catch {
      // 该组件没有独立 E2E，跳过
    }
  }
}

for (const component of components) {
  const relativeSpec = relative(component.e2eDir, join(root, 'tests', 'mobile', 'audit'));
  const selector = `.u-${component.name}`;
  const spec = `import { expect, test } from '@playwright/test';

import {
  captureFor,
  checkLayout,
  checkSpecial,
  checkTouchAndFont,
  hasFontAudit,
  hasSpecialAudit,
  hasTouchAudit,
  openMobilePage,
} from '${relativeSpec}';

test.use({
  viewport: { width: ${MOBILE_VIEWPORT.width}, height: ${MOBILE_VIEWPORT.height} },
  deviceScaleFactor: 2,
  hasTouch: true,
});

test('移动端 · 布局：无横向溢出', async ({ page }, testInfo) => {
  await openMobilePage(expect, page);
  await checkLayout(expect, page, '${component.name}');
  await captureFor(page, testInfo, '${selector}', '01-layout');
});

test('移动端 · 触控与输入字号：≥44px / ≥16px', async ({ page }, testInfo) => {
  test.skip(
    !hasTouchAudit('${component.name}') && !hasFontAudit('${component.name}'),
    '该组件不包含可交互控件或输入',
  );
  await openMobilePage(expect, page);
  await checkTouchAndFont(expect, page, '${component.name}');
  await captureFor(page, testInfo, '${selector}', '02-touch');
});

test('移动端 · 组件专项行为', async ({ page }, testInfo) => {
  test.skip(!hasSpecialAudit('${component.name}'), '该组件无移动端专项行为');
  await openMobilePage(expect, page);
  await checkSpecial(expect, page, '${component.name}');
  await captureFor(page, testInfo, '${selector}', '03-special');
});
`;
  writeFileSync(join(component.e2eDir, MOBILE_SPEC_FILENAME), spec, 'utf8');
}

console.info(`生成 ${components.length} 个组件的移动端测试`);
for (const component of components) console.info(`  ${component.category}/${component.name}`);
