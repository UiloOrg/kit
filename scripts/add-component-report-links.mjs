import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { KIT_CATEGORIES, KIT_LIBRARY_CATEGORY_IDS } from '../categories.ts';
import {
  COVERAGE_GOOD,
  COVERAGE_WARN,
  REPORTS_RELATIVE_LINK_PREFIX,
  REPORTS_ROUTE,
} from '../docs/.vitepress/report-config.ts';
import { reportsIndexFile } from '../docs/.vitepress/report-paths.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const libraryCategories = new Set(KIT_LIBRARY_CATEGORY_IDS);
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
const indexFile = reportsIndexFile(root);

const LOCALES = [
  {
    dir: 'docs/components',
    prefix: REPORTS_RELATIVE_LINK_PREFIX,
    label: 'Test report',
    unitCoverage: 'Unit coverage',
    e2eCoverage: 'E2E coverage',
    coverageMissing: 'Coverage not collected',
    noReport: 'Test report not generated',
  },
  {
    dir: 'docs/zh-CN/components',
    prefix: REPORTS_RELATIVE_LINK_PREFIX,
    label: '测试报告',
    unitCoverage: '单元覆盖率',
    e2eCoverage: 'E2E 覆盖率',
    coverageMissing: '覆盖率未采集',
    noReport: '测试报告未生成',
  },
];

function readCoverage() {
  if (!existsSync(indexFile)) return { hasIndex: false, map: new Map() };
  const index = JSON.parse(readFileSync(indexFile, 'utf8'));
  return {
    hasIndex: true,
    map: new Map(
      (index.components ?? []).map((item) => [
        `${item.category}/${item.name}`,
        { unit: item.unitCoverage ?? null, e2e: item.coverage ?? null },
      ]),
    ),
  };
}

function toneOf(value) {
  if (typeof value !== 'number') return 'coverage-none';
  if (value >= COVERAGE_GOOD) return 'coverage-good';
  if (value >= COVERAGE_WARN) return 'coverage-warn';
  return 'coverage-bad';
}

function buildSuffix({ locale, category, name, hasReport, coverage }) {
  if (!hasReport) {
    return ` · <span class="component-report-missing">${locale.noReport}</span>`;
  }
  const link = ` · <DocLink href="${locale.prefix}/${category}/${name}.html">${locale.label}</DocLink>`;
  const unit = coverage?.unit?.lines;
  const e2e = coverage?.e2e?.lines;
  const values = [unit, e2e].filter((value) => typeof value === 'number');
  const tone = values.length > 0 ? toneOf(Math.min(...values)) : 'coverage-none';
  const text =
    values.length > 0
      ? `${locale.unitCoverage} ${typeof unit === 'number' ? `${unit}%` : '—'} / ${locale.e2eCoverage} ${typeof e2e === 'number' ? `${e2e}%` : '—'}`
      : locale.coverageMissing;
  return `${link} · <span class="component-coverage ${tone}">${text}</span>`;
}

const reportLinkPattern = new RegExp(
  `\\s*·\\s*<DocLink href="[^"]*${REPORTS_ROUTE}/[^"]*"[^>]*>[^<]*<\\/DocLink>`,
  'g',
);

function addLink({ file, suffix }) {
  if (!existsSync(file)) return false;
  const original = readFileSync(file, 'utf8');
  let source = original.replace(/\n*<div class="component-actions">[\s\S]*?<\/div>\n*/g, '\n');
  source = source.replace(/\n*<div class="component-quality">[\s\S]*?<\/div>\n*/g, '\n');
  source = source.replace(reportLinkPattern, '');
  source = source.replace(/\s*·\s*<span class="component-coverage[^"]*">[^<]*<\/span>/g, '');
  source = source.replace(/\s*·\s*<span class="component-report-missing">[^<]*<\/span>/g, '');
  const meta = /^(<p class="component-meta">[\s\S]*?)<\/p>$/m;
  if (!meta.test(source)) return false;
  const next = source.replace(meta, (_match, body) => `${body}${suffix}</p>`);
  if (next === original) return false;
  writeFileSync(file, next, 'utf8');
  return true;
}

function syncEntry(category, entry, coverage) {
  const key = `${category.id}/${entry.name}`;
  const hasReport = coverage.hasIndex ? coverage.map.has(key) : true;
  const pkgFile = join(root, category.dir, entry.name, 'package.json');
  const pkg = existsSync(pkgFile) ? JSON.parse(readFileSync(pkgFile, 'utf8')) : {};
  const docName = libraryCategories.has(category.id)
    ? String(pkg.name ?? '').replace(/^@[^/]+\//, '')
    : entry.name;
  let updated = 0;
  for (const locale of LOCALES) {
    if (
      addLink({
        file: join(root, locale.dir, `${docName}.md`),
        suffix: buildSuffix({
          locale,
          category: category.id,
          name: entry.name,
          hasReport,
          coverage: coverage.map.get(key) ?? null,
        }),
      })
    )
      updated += 1;
  }
  return updated;
}

const coverage = readCoverage();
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
    if (onlySet && !onlySet.has(entry.name)) continue;
    count += syncEntry(category, entry, coverage);
  }
}

console.info(`文档测试报告链接与覆盖率：更新 ${count} 处`);
