import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const categories = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];
const dataDir = join(root, 'docs', 'public', 'reports', 'data');
const enRoot = join(root, 'docs', 'reports');
const zhRoot = join(root, 'docs', 'zh-CN', 'reports');

function write(file, content) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content, 'utf8');
}

function overviewPage(title) {
  return `---
title: ${title}
---

<ReportOverview />

<script setup>
import ReportOverview from '@theme/components/ReportOverview.vue'
</script>
`;
}

function detailPage(title, category, name) {
  return `---
title: ${title}
---

<ReportDetail category="${category}" name="${name}" />

<script setup>
import ReportDetail from '@theme/components/ReportDetail.vue'
</script>
`;
}

rmSync(enRoot, { recursive: true, force: true });
rmSync(zhRoot, { recursive: true, force: true });

write(join(enRoot, 'index.md'), overviewPage('Component test reports'));
write(join(zhRoot, 'index.md'), overviewPage('组件测试报告'));

let count = 0;
for (const category of categories) {
  const categoryDir = join(root, 'packages', category);
  let entries = [];
  try {
    entries = readdirSync(categoryDir, { withFileTypes: true });
  } catch {
    continue;
  }
  for (const entry of entries.filter((item) => item.isDirectory())) {
    if (!existsSync(join(dataDir, category, `${entry.name}.json`))) continue;
    write(
      join(enRoot, category, `${entry.name}.md`),
      detailPage(`${category}/${entry.name} test report`, category, entry.name),
    );
    write(
      join(zhRoot, category, `${entry.name}.md`),
      detailPage(`${category}/${entry.name} 测试报告`, category, entry.name),
    );
    count += 2;
  }
}

console.info(`组件报告页面：总览 2 份，详情 ${count} 份`);
