import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { readComponentDisplayName } from './component-meta.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const categories = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];
const onlyOption = (() => {
  const index = process.argv.indexOf('--only');
  return index >= 0 ? process.argv[index + 1] : '';
})();
const onlySet = onlyOption
  ? new Set(onlyOption.split(',').map((item) => item.trim()).filter(Boolean))
  : null;
const dataDir = join(root, 'docs', 'public', 'reports', 'data');
const enRoot = join(root, 'docs', 'reports');
const zhRoot = join(root, 'docs', 'zh-CN', 'reports');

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

## ${headings.components}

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

## ${headings.cases}

<ReportDetailCases category="${category}" name="${name}" />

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
  overviewPage('Component test reports', {
    overview: 'Overview',
    quality: 'Quality distribution',
    attention: 'Needs attention',
    components: 'Components',
  }),
);
write(
  join(zhRoot, 'index.md'),
  overviewPage('组件测试报告', {
    overview: '概览',
    quality: '质量分布',
    attention: '需要关注',
    components: '组件列表',
  }),
);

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
    if (onlySet && !onlySet.has(entry.name)) continue;
    const displayName = readComponentDisplayName(join(categoryDir, entry.name));
    const en = displayName.en || `${category}/${entry.name}`;
    const zh = displayName.zh || en;
    write(
      join(enRoot, category, `${entry.name}.md`),
      detailPage(`${en} test report`, category, entry.name, {
        overview: 'Overview',
        coverage: 'Coverage',
        cases: 'Cases',
        screenshots: 'Screenshots',
      }),
    );
    write(
      join(zhRoot, category, `${entry.name}.md`),
      detailPage(`${zh}测试报告`, category, entry.name, {
        overview: '概览',
        coverage: '覆盖率',
        cases: '测试项',
        screenshots: '截图',
      }),
    );
    count += 2;
  }
}

console.info(`组件报告页面：总览 2 份，详情 ${count} 份`);
