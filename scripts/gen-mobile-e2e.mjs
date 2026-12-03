import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const categories = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];

const components = [];
for (const category of categories) {
  const categoryDir = join(root, 'packages', category);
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
      components.push({ category, name: entry.name, e2eDir });
    } catch {
      // 该组件没有独立 E2E，跳过
    }
  }
}

for (const component of components) {
  const relativeSpec = relative(component.e2eDir, join(root, 'tests', 'mobile', 'audit'));
  const selector = `.u-${component.name}`;
  const spec = `import { expect, test } from '@playwright/test';

import { runMobileAudit } from '${relativeSpec}';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

test('移动端适配：${component.name}', async ({ page }, testInfo) => {
  await runMobileAudit(page, testInfo, '${component.name}', { expect, selector: '${selector}' });
});
`;
  writeFileSync(join(component.e2eDir, 'mobile.spec.ts'), spec, 'utf8');
}

console.info(`生成 ${components.length} 个组件的移动端测试`);
for (const component of components) console.info(`  ${component.category}/${component.name}`);
