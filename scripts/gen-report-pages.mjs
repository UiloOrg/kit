import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { KIT_CATEGORIES } from '../categories.ts';
import { reportsDataDir, reportsPagesDir } from '../docs/.vitepress/report-paths.ts';
import { readComponentDisplayName } from './component-meta.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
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
const dataDir = reportsDataDir(root);
const enRoot = reportsPagesDir(root, 'en');
const zhRoot = reportsPagesDir(root, 'zh');

function write(file, content) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content, 'utf8');
}

function overviewPage(title, headings) {
  return `---
title: ${title}
---

# ${title}

## ${headings.overview}

<ReportOverviewSummary />

## ${headings.quality}

<ReportOverviewQuality />

## ${headings.attention}

<ReportOverviewAttention />

## ${headings.list}

<ReportOverviewComponents />

<script setup>
import ReportOverviewAttention from '@theme/components/ReportOverviewAttention.vue'
import ReportOverviewComponents from '@theme/components/ReportOverviewComponents.vue'
import ReportOverviewQuality from '@theme/components/ReportOverviewQuality.vue'
import ReportOverviewSummary from '@theme/components/ReportOverviewSummary.vue'
</script>
`;
}

function detailPage(title, category, name, headings) {
  return `---
title: ${title}
---

# ${title}

## ${headings.overview}

<ReportDetailSummary category="${category}" name="${name}" />

## ${headings.coverage}

<ReportDetailCoverage category="${category}" name="${name}" />

## ${headings.unit}

<ReportDetailCases category="${category}" name="${name}" kind="unit" />

## ${headings.e2e}

<ReportDetailCases category="${category}" name="${name}" kind="e2e" />

## ${headings.screenshots}

<ReportDetailShots category="${category}" name="${name}" />

<script setup>
import ReportDetailCases from '@theme/components/ReportDetailCases.vue'
import ReportDetailCoverage from '@theme/components/ReportDetailCoverage.vue'
import ReportDetailShots from '@theme/components/ReportDetailShots.vue'
import ReportDetailSummary from '@theme/components/ReportDetailSummary.vue'
</script>
`;
}

if (!onlySet) {
  rmSync(enRoot, { recursive: true, force: true });
  rmSync(zhRoot, { recursive: true, force: true });
}

write(
  join(enRoot, 'index.md'),
  overviewPage('Component and library test reports', {
    overview: 'Overview',
    quality: 'Quality distribution',
    attention: 'Needs attention',
    list: 'Components and libraries',
  }),
);
write(
  join(zhRoot, 'index.md'),
  overviewPage('组件与类库测试报告', {
    overview: '概览',
    quality: '质量分布',
    attention: '需要关注',
    list: '组件与类库列表',
  }),
);

let count = 0;
for (const category of KIT_CATEGORIES) {
  const categoryDir = join(root, category.dir);
  let entries = [];
  try {
    entries = readdirSync(categoryDir, { withFileTypes: true });
  } catch {
    continue;
  }
  for (const entry of entries.filter((item) => item.isDirectory())) {
    if (!existsSync(join(dataDir, category.id, `${entry.name}.json`))) continue;
    if (onlySet && !onlySet.has(entry.name)) continue;
    const displayName = readComponentDisplayName(join(categoryDir, entry.name));
    const en = displayName.en || `${category.id}/${entry.name}`;
    const zh = displayName.zh || en;
    write(
      join(enRoot, category.id, `${entry.name}.md`),
      detailPage(`${en} test report`, category.id, entry.name, {
        overview: 'Overview',
        coverage: 'Coverage',
        unit: 'Unit tests',
        e2e: 'E2E tests',
        screenshots: 'E2E screenshots',
      }),
    );
    write(
      join(zhRoot, category.id, `${entry.name}.md`),
      detailPage(`${zh}测试报告`, category.id, entry.name, {
        overview: '概览',
        coverage: '覆盖率',
        unit: '单元测试',
        e2e: 'E2E 测试',
        screenshots: 'E2E 截图',
      }),
    );
    count += 2;
  }
}

console.info(`报告页面：总览 2 份，详情 ${count} 份`);
