import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const categories = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];
const onlyOption = (() => {
  const index = process.argv.indexOf('--only');
  return index >= 0 ? process.argv[index + 1] : '';
})();
const onlySet = onlyOption
  ? new Set(onlyOption.split(',').map((item) => item.trim()).filter(Boolean))
  : null;
const indexFile = join(root, 'docs', 'public', 'reports', 'data', 'index.json');

const LOCALES = [
  {
    dir: 'docs/components',
    prefix: '../reports',
    label: 'Component test report',
    coverage: 'Coverage',
    coverageMissing: 'Coverage not collected',
    noReport: 'Test report not generated',
  },
  {
    dir: 'docs/zh-CN/components',
    prefix: '../reports',
    label: '组件测试报告',
    coverage: '覆盖率',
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
        item.coverage ?? null,
      ]),
    ),
  };
}

function toneOf(value) {
  if (typeof value !== 'number') return 'coverage-none';
  if (value >= 80) return 'coverage-good';
  if (value >= 60) return 'coverage-warn';
  return 'coverage-bad';
}

function buildSuffix({ locale, category, name, hasReport, coverage }) {
  if (!hasReport) {
    return ` · <span class="component-report-missing">${locale.noReport}</span>`;
  }
  const link = ` · <DocLink href="${locale.prefix}/${category}/${name}.html">${locale.label}</DocLink>`;
  const value = coverage?.lines;
  const text = typeof value === 'number' ? `${locale.coverage} ${value}%` : locale.coverageMissing;
  return `${link} · <span class="component-coverage ${toneOf(value)}">${text}</span>`;
}

function addLink({ file, suffix }) {
  if (!existsSync(file)) return false;
  const original = readFileSync(file, 'utf8');
  let source = original.replace(/\n*<div class="component-actions">[\s\S]*?<\/div>\n*/g, '\n');
  source = source.replace(/\n*<div class="component-quality">[\s\S]*?<\/div>\n*/g, '\n');
  source = source.replace(
    /\s*·\s*<DocLink href="[^"]*\/reports\/[^"]*"[^>]*>[^<]*<\/DocLink>/g,
    '',
  );
  source = source.replace(/\s*·\s*<span class="component-coverage[^"]*">[^<]*<\/span>/g, '');
  source = source.replace(/\s*·\s*<span class="component-report-missing">[^<]*<\/span>/g, '');
  const meta = /^(<p class="component-meta">[\s\S]*?)<\/p>$/m;
  if (!meta.test(source)) return false;
  const next = source.replace(meta, (_match, body) => `${body}${suffix}</p>`);
  if (next === original) return false;
  writeFileSync(file, next, 'utf8');
  return true;
}

function syncComponent(category, entry, coverage) {
  const key = `${category}/${entry.name}`;
  const hasReport = coverage.hasIndex ? coverage.map.has(key) : true;
  let updated = 0;
  for (const locale of LOCALES) {
    if (
      addLink({
        file: join(root, locale.dir, `${entry.name}.md`),
        suffix: buildSuffix({
          locale,
          category,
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
for (const category of categories) {
  const categoryDir = join(root, 'packages', category);
  let entries = [];
  try {
    entries = readdirSync(categoryDir, { withFileTypes: true });
  } catch {
    continue;
  }
  for (const entry of entries.filter((item) => item.isDirectory())) {
    if (onlySet && !onlySet.has(entry.name)) continue;
    count += syncComponent(category, entry, coverage);
  }
}

console.info(`组件文档测试报告链接与覆盖率：更新 ${count} 处`);
