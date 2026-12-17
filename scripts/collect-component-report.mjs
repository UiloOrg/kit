import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { basename, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { readComponentCoverage, readComponentDisplayName } from './component-meta.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const categories = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];
const runId = process.env.UILO_TEST_RUN_ID ?? 'manual';
const dataDir = join(root, 'docs', 'public', 'reports', 'data');
const shotsRoot = join(root, 'docs', 'public', 'reports', 'screenshots');

function componentDirs() {
  const result = [];
  for (const category of categories) {
    const categoryDir = join(root, 'packages', category);
    let entries = [];
    try {
      entries = readdirSync(categoryDir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries.filter((item) => item.isDirectory())) {
      result.push({ category, name: entry.name, dir: join(categoryDir, entry.name) });
    }
  }
  return result;
}

function copyShots({ componentDir, files, category, name, attachments, caseIndex }) {
  const shots = [];
  const targetDir = join(shotsRoot, category, name);
  if (files.length > 0) mkdirSync(targetDir, { recursive: true });
  files.forEach((file, index) => {
    const source = join(componentDir, file);
    if (!existsSync(source)) return;
    const ext = extname(file) || '.png';
    const target = `case-${caseIndex}-${index}${ext}`;
    copyFileSync(source, join(targetDir, target));
    shots.push({
      name: attachments?.[index] ?? basename(file, ext),
      src: `/reports/screenshots/${category}/${name}/${target}`,
    });
  });
  return shots;
}

function readComponent({ category, name, dir }) {
  const reportDir = join(dir, 'tests', 'artifacts', runId, 'report');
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
  const pc = cases.filter((item) => !String(item.file).includes('mobile.spec')).length;
  const thumbnail = cases.find((item) => item.shots.length > 0)?.shots[0]?.src ?? '';
  return {
    category,
    name,
    label: `${category}/${name}`,
    displayName: readComponentDisplayName(dir),
    coverage: readComponentCoverage(dir, runId),
    verdict: failed > 0 ? 'fail' : passed === 0 ? 'skip' : 'pass',
    passed,
    failed,
    skipped,
    pc,
    mobile: cases.length - pc,
    shots: cases.reduce((sum, item) => sum + item.shots.length, 0),
    thumbnail,
    cases,
  };
}

rmSync(dataDir, { recursive: true, force: true });
rmSync(shotsRoot, { recursive: true, force: true });
mkdirSync(dataDir, { recursive: true });
mkdirSync(shotsRoot, { recursive: true });

const allComponents = componentDirs();
const components = allComponents.map((component) => readComponent(component)).filter(Boolean);

if (components.length === 0) {
  console.error(`没有找到 runId=${runId} 的组件测试报告，请先运行 pnpm test:report`);
  process.exit(1);
}

function averageCoverage(key) {
  const values = components
    .map((item) => item.coverage?.[key])
    .filter((value) => typeof value === 'number');
  if (values.length === 0) return null;
  return Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 10) / 10;
}

const generatedAt = new Date().toISOString();
const totals = {
  components: components.length,
  passed: components.filter((item) => item.verdict === 'pass').length,
  failed: components.filter((item) => item.verdict === 'fail').length,
  cases: components.reduce((sum, item) => sum + item.cases.length, 0),
  pc: components.reduce((sum, item) => sum + item.pc, 0),
  mobile: components.reduce((sum, item) => sum + item.mobile, 0),
  shots: components.reduce((sum, item) => sum + item.shots, 0),
  coverage: {
    lines: averageCoverage('lines'),
    statements: averageCoverage('statements'),
    functions: averageCoverage('functions'),
    branches: averageCoverage('branches'),
  },
};

for (const component of components) {
  const targetDir = join(dataDir, component.category);
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(
    join(targetDir, `${component.name}.json`),
    JSON.stringify({ runId, generatedAt, ...component }, null, 2),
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
      components: components.map(({ cases: _cases, ...rest }) => rest),
    },
    null,
    2,
  ),
  'utf8',
);

console.info(`报告元数据：${join(dataDir, 'index.json')}`);
console.info(
  `组件 ${totals.components}，测试项 ${totals.cases}（PC ${totals.pc} / 移动 ${totals.mobile}），截图 ${totals.shots}，行覆盖率 ${totals.coverage.lines ?? '未采集'}%`,
);
console.info(
  `结论：${totals.failed === 0 ? '通过' : '未通过'}（${totals.passed}/${totals.components}）`,
);

const missingReports = allComponents.filter(
  (item) => !existsSync(join(item.dir, 'tests', 'artifacts', runId, 'report', 'report.json')),
);
if (missingReports.length > 0) {
  console.error(
    `缺少 E2E 报告：${missingReports.map((item) => `${item.category}/${item.name}`).join('、')}`,
  );
  process.exitCode = 1;
}
const coverageFailures = components.filter((item) => item.coverage?.lines !== 100);
if (coverageFailures.length > 0) {
  console.error('E2E 行覆盖率未达 100%：');
  for (const item of coverageFailures) {
    const value = typeof item.coverage?.lines === 'number' ? `${item.coverage.lines}%` : '未采集';
    console.error(`- ${item.label}: ${value}`);
  }
  process.exitCode = 1;
}
