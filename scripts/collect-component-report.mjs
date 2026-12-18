import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { basename, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

import { KIT_CATEGORIES } from '../categories.ts';
import {
  DEFAULT_TEST_RUN_ID,
  LINES_COVERAGE_TARGET,
  MOBILE_SPEC_PATTERN,
  TEST_RUN_ID_ENV,
  reportShotRoute,
} from '../docs/.vitepress/report-config.ts';
import {
  componentTestRunDir,
  reportsDataDir,
  reportsIndexFile,
  reportsShotsDir,
} from '../docs/.vitepress/report-paths.ts';
import {
  readComponentCoverage,
  readComponentDisplayName,
  readUnitCoverage,
} from './component-meta.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const runId = process.env[TEST_RUN_ID_ENV] ?? DEFAULT_TEST_RUN_ID;
const dataDir = reportsDataDir(root);
const shotsRoot = reportsShotsDir(root);

function libraryDirs() {
  const result = [];
  for (const category of KIT_CATEGORIES) {
    const categoryDir = join(root, category.dir);
    let entries = [];
    try {
      entries = readdirSync(categoryDir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries.filter((item) => item.isDirectory())) {
      result.push({ category: category.id, name: entry.name, dir: join(categoryDir, entry.name) });
    }
  }
  return result;
}

function copyShots({ componentDir, files, category, name, attachments, caseIndex }) {
  const shots = [];
  const targetDir = reportsShotsDir(root, category, name);
  if (files.length > 0) mkdirSync(targetDir, { recursive: true });
  files.forEach((file, index) => {
    const source = join(componentDir, file);
    if (!existsSync(source)) return;
    const ext = extname(file) || '.png';
    const target = `case-${caseIndex}-${index}${ext}`;
    copyFileSync(source, join(targetDir, target));
    shots.push({
      name: attachments?.[index] ?? basename(file, ext),
      src: reportShotRoute(`${category}/${name}/${target}`),
    });
  });
  return shots;
}

function readE2eReport({ category, name, dir }) {
  const reportDir = componentTestRunDir(dir, runId, 'report');
  const jsonPath = join(reportDir, 'report.json');
  if (!existsSync(jsonPath)) return null;
  const report = JSON.parse(readFileSync(jsonPath, 'utf8'));
  const cases = (report.cases ?? []).map((item, caseIndex) => ({
    title: item.title,
    status: item.status,
    durationMs: item.durationMs,
    file: item.file,
    line: item.line,
    error: item.error,
    stdout: item.stdout,
    stderr: item.stderr,
    annotations: item.annotations,
    evidence: item.evidence,
    retries: item.retries,
    shots: copyShots({
      componentDir: dir,
      files: item.shotFiles ?? [],
      category,
      name,
      attachments: item.shots,
      caseIndex,
    }),
  }));
  const passed = cases.filter((item) => item.status === 'passed').length;
  const failed = cases.filter(
    (item) => item.status === 'failed' || item.status === 'timedOut',
  ).length;
  const skipped = cases.filter((item) => item.status === 'skipped').length;
  const pc = cases.filter((item) => !MOBILE_SPEC_PATTERN.test(String(item.file))).length;
  const thumbnail = cases.find((item) => item.shots.length > 0)?.shots[0]?.src ?? '';
  return {
    cases,
    passed,
    failed,
    skipped,
    pc,
    mobile: cases.length - pc,
    shots: cases.reduce((sum, item) => sum + item.shots.length, 0),
    thumbnail,
    verdict: failed > 0 ? 'fail' : passed === 0 ? 'skip' : 'pass',
  };
}

const ANSI_PATTERN = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g');

function readAssertionStatus(status) {
  if (status === 'passed') return 'passed';
  if (status === 'failed') return 'failed';
  return 'skipped';
}

function readAssertionTitle(assertion) {
  return (
    assertion.fullName ||
    [...(assertion.ancestorTitles ?? []), assertion.title].filter(Boolean).join(' ')
  );
}

function readUnitReport(dir) {
  const reportFile = componentTestRunDir(dir, runId, 'unit', 'report.json');
  if (!existsSync(reportFile)) return null;
  const report = JSON.parse(readFileSync(reportFile, 'utf8'));
  const cases = [];
  for (const suite of report.testResults ?? []) {
    const file = suite.name ? relative(dir, suite.name) : '';
    for (const assertion of suite.assertionResults ?? []) {
      const status = readAssertionStatus(assertion.status);
      const title = readAssertionTitle(assertion);
      cases.push({
        title,
        status,
        durationMs: assertion.duration ?? 0,
        file,
        line: 0,
        error: (assertion.failureMessages ?? []).join('\n').replace(ANSI_PATTERN, ''),
        stdout: '',
        stderr: '',
        annotations: [],
        evidence: 'not-applicable',
        retries: 0,
        shots: [],
      });
    }
  }
  const passed = cases.filter((item) => item.status === 'passed').length;
  const failed = cases.filter((item) => item.status === 'failed').length;
  const skipped = cases.filter((item) => item.status === 'skipped').length;
  return {
    cases,
    passed,
    failed,
    skipped,
    verdict: failed > 0 ? 'fail' : passed === 0 ? 'skip' : 'pass',
  };
}

function readItem({ category, name, dir }) {
  const e2e = readE2eReport({ category, name, dir });
  const unitReport = readUnitReport(dir);
  if (!e2e || !unitReport) return null;
  const coverage = readComponentCoverage(dir, runId);
  const unitCoverage = readUnitCoverage(dir, runId);
  const unit = {
    cases: unitReport.cases.length,
    passed: unitReport.passed,
    failed: unitReport.failed,
    skipped: unitReport.skipped,
    verdict: unitReport.verdict,
  };
  const failedTotal = e2e.failed + unit.failed;
  const passedTotal = e2e.passed + unit.passed;
  return {
    category,
    name,
    label: `${category}/${name}`,
    kind: KIT_CATEGORIES.find((item) => item.id === category)?.kind ?? 'library',
    displayName: readComponentDisplayName(dir),
    coverage,
    unitCoverage,
    verdict: failedTotal > 0 ? 'fail' : passedTotal === 0 ? 'skip' : 'pass',
    passed: e2e.passed,
    failed: e2e.failed,
    skipped: e2e.skipped,
    pc: e2e.pc,
    mobile: e2e.mobile,
    shots: e2e.shots,
    thumbnail: e2e.thumbnail,
    unit,
    cases: e2e.cases,
    unitCases: unitReport.cases,
  };
}

rmSync(dataDir, { recursive: true, force: true });
rmSync(shotsRoot, { recursive: true, force: true });
mkdirSync(dataDir, { recursive: true });
mkdirSync(shotsRoot, { recursive: true });

const allItems = libraryDirs();
const items = allItems.map((entry) => readItem(entry)).filter(Boolean);

if (items.length === 0) {
  console.error(`没有找到 runId=${runId} 的测试报告，请先运行 pnpm test:report`);
  process.exit(1);
}

function averageCoverage(field, key) {
  const values = items
    .map((item) => item[field]?.[key])
    .filter((value) => typeof value === 'number');
  if (values.length === 0) return null;
  return Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 10) / 10;
}

const generatedAt = new Date().toISOString();
const totals = {
  components: items.length,
  libraries: items.filter((item) => item.kind === 'library').length,
  passed: items.filter((item) => item.verdict === 'pass').length,
  failed: items.filter((item) => item.verdict === 'fail').length,
  cases: items.reduce((sum, item) => sum + item.cases.length, 0),
  unitCases: items.reduce((sum, item) => sum + item.unit.cases, 0),
  unitPassed: items.reduce((sum, item) => sum + item.unit.passed, 0),
  unitFailed: items.reduce((sum, item) => sum + item.unit.failed, 0),
  unitSkipped: items.reduce((sum, item) => sum + item.unit.skipped, 0),
  e2ePassed: items.reduce((sum, item) => sum + item.passed, 0),
  e2eFailed: items.reduce((sum, item) => sum + item.failed, 0),
  pc: items.reduce((sum, item) => sum + item.pc, 0),
  mobile: items.reduce((sum, item) => sum + item.mobile, 0),
  shots: items.reduce((sum, item) => sum + item.shots, 0),
  coverage: {
    lines: averageCoverage('coverage', 'lines'),
    statements: averageCoverage('coverage', 'statements'),
    functions: averageCoverage('coverage', 'functions'),
    branches: averageCoverage('coverage', 'branches'),
  },
  unitCoverage: {
    lines: averageCoverage('unitCoverage', 'lines'),
    statements: averageCoverage('unitCoverage', 'statements'),
    functions: averageCoverage('unitCoverage', 'functions'),
    branches: averageCoverage('unitCoverage', 'branches'),
  },
};

for (const item of items) {
  const targetDir = join(dataDir, item.category);
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(
    join(targetDir, `${item.name}.json`),
    JSON.stringify({ runId, generatedAt, ...item }, null, 2),
    'utf8',
  );
}

writeFileSync(
  join(dataDir, 'index.json'),
  JSON.stringify(
    {
      runId,
      generatedAt,
      totals,
      components: items.map(({ cases: _cases, unitCases: _unitCases, ...rest }) => rest),
    },
    null,
    2,
  ),
  'utf8',
);

console.info(`报告元数据：${reportsIndexFile(root)}`);
console.info(
  `组件与类库 ${totals.components}（类库 ${totals.libraries}），单元用例 ${totals.unitCases}，E2E 用例 ${totals.cases}（PC ${totals.pc} / 移动 ${totals.mobile}），截图 ${totals.shots}`,
);
console.info(
  `行覆盖率：单元 ${totals.unitCoverage.lines ?? '未采集'}%，E2E ${totals.coverage.lines ?? '未采集'}%`,
);
console.info(
  `结论：${totals.failed === 0 ? '通过' : '未通过'}（${totals.passed}/${totals.components}）`,
);

const missingE2e = allItems.filter(
  (entry) => !existsSync(componentTestRunDir(entry.dir, runId, 'report', 'report.json')),
);
if (missingE2e.length > 0) {
  console.error(
    `缺少 E2E 报告：${missingE2e.map((item) => `${item.category}/${item.name}`).join('、')}`,
  );
  process.exitCode = 1;
}
const missingUnit = allItems.filter(
  (entry) => !existsSync(componentTestRunDir(entry.dir, runId, 'unit', 'report.json')),
);
if (missingUnit.length > 0) {
  console.error(
    `缺少单元测试报告：${missingUnit.map((item) => `${item.category}/${item.name}`).join('、')}`,
  );
  process.exitCode = 1;
}
const e2eCoverageFailures = items.filter((item) => item.coverage?.lines !== LINES_COVERAGE_TARGET);
if (e2eCoverageFailures.length > 0) {
  console.error(`E2E 行覆盖率未达 ${LINES_COVERAGE_TARGET}%：`);
  for (const item of e2eCoverageFailures) {
    const value = typeof item.coverage?.lines === 'number' ? `${item.coverage.lines}%` : '未采集';
    console.error(`- ${item.label}: ${value}`);
  }
  process.exitCode = 1;
}
const unitCoverageFailures = items.filter(
  (item) => item.unitCoverage?.lines !== LINES_COVERAGE_TARGET,
);
if (unitCoverageFailures.length > 0) {
  console.error(`单元测试行覆盖率未达 ${LINES_COVERAGE_TARGET}%：`);
  for (const item of unitCoverageFailures) {
    const value =
      typeof item.unitCoverage?.lines === 'number' ? `${item.unitCoverage.lines}%` : '未采集';
    console.error(`- ${item.label}: ${value}`);
  }
  process.exitCode = 1;
}
if (items.some((item) => item.failed > 0 || item.unit.failed > 0)) {
  console.error('存在失败用例，请查看报告详情。');
  process.exitCode = 1;
}
