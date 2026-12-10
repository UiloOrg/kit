#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const GROUP_ORDER = [
  'basic',
  'form',
  'feedback',
  'layout',
  'navigation',
  'overlay',
  'data',
  'commons',
  'hooks',
  'functions',
];
const UI_GROUPS = new Set(['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data']);
const DOC_FILE = 'docs/kit-component-coverage.md';
const IMPLEMENTED_START = '<!-- components:implemented:start -->';
const IMPLEMENTED_END = '<!-- components:implemented:end -->';
const GAPS_START = '<!-- components:gaps:start -->';
const GAPS_END = '<!-- components:gaps:end -->';
const GAP_STATUSES = new Set(['missing', 'deferred', 'covered']);
const PRIORITIES = new Set(['P0', 'P1', 'P2', '-']);

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const writeText = (file, text) => writeFileSync(file, text.endsWith('\n') ? text : `${text}\n`);

export function collectPackages(root) {
  const packages = [];
  for (const group of GROUP_ORDER) {
    const groupDir = join(root, 'packages', group);
    if (!existsSync(groupDir)) continue;
    for (const dir of readdirSync(groupDir).sort()) {
      const manifest = join(groupDir, dir, 'package.json');
      if (!existsSync(manifest)) continue;
      const { name, version } = readJson(manifest);
      if (typeof name !== 'string' || !name.startsWith('@uilo/kit-')) {
        throw new Error(`${group}/${dir} 的包名不是 @uilo/kit-*：${String(name)}`);
      }
      packages.push({ group, dir, name, version });
    }
  }
  return packages;
}

export function renderIndex(packages) {
  const lines = [
    '// 由 scripts/sync-components.mjs 从 packages 目录生成，请勿手改。',
    '// 新增或删除组件后运行 pnpm sync:components。',
  ];
  for (const group of GROUP_ORDER) {
    const items = packages.filter((item) => item.group === group);
    if (items.length === 0) continue;
    lines.push('', `// ${group}`);
    for (const item of items) lines.push(`export * from '${item.name}';`);
  }
  return `${lines.join('\n')}\n`;
}

export function renderImplemented(packages) {
  const rows = [
    '| 分类 | 目录 | 包 |',
    '| --- | --- | --- |',
    ...packages
      .filter((item) => UI_GROUPS.has(item.group))
      .map((item) => `| ${item.group} | ${item.dir} | ${item.name} |`),
  ];
  return rows.join('\n');
}

export function renderDependencies(packages, current = {}) {
  const managed = new Map(packages.map((item) => [item.name, item]));
  const next = {};
  for (const [name, range] of Object.entries(current)) {
    if (name.startsWith('@uilo/kit-') && !managed.has(name)) continue;
    next[name] = range;
  }
  for (const item of packages) {
    next[item.name] ??= `^${item.version}`;
  }
  return Object.fromEntries(Object.entries(next).sort(([a], [b]) => a.localeCompare(b)));
}

const tableRows = (text) =>
  text
    .split('\n')
    .filter((line) => line.trim().startsWith('|'))
    .map((line) =>
      line
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => cell.trim()),
    )
    .filter((cells) => !cells.every((cell) => /^-{3,}$/.test(cell) || cell === ''));

const section = (text, start, end, file) => {
  const from = text.indexOf(start);
  const to = text.indexOf(end);
  if (from < 0 || to < from) throw new Error(`${file} 缺少标记 ${start} / ${end}`);
  return text.slice(from + start.length, to);
};

const replaceSection = (text, marker, body, file) => {
  const { start, end } = marker;
  const from = text.indexOf(start);
  const to = text.indexOf(end);
  if (from < 0 || to < from) throw new Error(`${file} 缺少标记 ${start} / ${end}`);
  return `${text.slice(0, from + start.length)}\n\n${body}\n\n${text.slice(to)}`;
};

const IMPLEMENTED_MARKER = { start: IMPLEMENTED_START, end: IMPLEMENTED_END };

export function createDoc(implementedTable) {
  return `# Kit 组件覆盖矩阵

组件目录是唯一事实源：\`pnpm sync:components\` 从 \`packages/<分类>/<目录>\` 扫描，同步聚合入口（\`src/index.ts\`、\`package.json\`）与本页“已实现”表；新增目录后无需手改，漏登记会被 \`pnpm check:components\` 拦下。

“缺口”表人工维护，记录与主流库对比后仍未实现的组件。状态含义：

- \`missing\`：确定要补，未排期；
- \`deferred\`：暂缓，必须写明原因与触发条件；
- \`covered\`：由现有组件承担，参考实现必须是已实现包。

## 已实现

${IMPLEMENTED_START}

${implementedTable}

${IMPLEMENTED_END}

## 缺口

${GAPS_START}

| 组件 | 状态 | 参考实现 | 优先级 | 说明 |
| --- | --- | --- | --- | --- |
${GAPS_END}
`;
}

const gapRowFailures = (cells, implemented, implementedNames, file) => {
  const [component, status, reference, priority, note] = cells;
  const failures = [];
  if (!GAP_STATUSES.has(status)) {
    failures.push(`${file} 缺口表状态非法：${component} -> ${status}`);
  }
  if (!PRIORITIES.has(priority)) {
    failures.push(`${file} 缺口表优先级非法：${component} -> ${priority}`);
  }
  if (!note) failures.push(`${file} 缺口表缺少说明：${component}`);
  if (status === 'covered' && !implemented.has(reference)) {
    failures.push(`${file} covered 的参考实现不是已实现包：${component} -> ${reference}`);
  }
  if (status === 'missing' && !/^P[012]$/.test(priority)) {
    failures.push(`${file} missing 必须标 P0/P1/P2：${component}`);
  }
  if (status === 'deferred' && !note.includes('触发')) {
    failures.push(`${file} deferred 必须写明触发条件：${component}`);
  }
  if (implementedNames.has(component.replace(/-/g, '').toLowerCase())) {
    failures.push(`${file} 已实现组件不应出现在缺口表：${component}`);
  }
  return failures;
};

export function checkGaps(text, packages, file) {
  const failures = [];
  const ui = packages.filter((item) => UI_GROUPS.has(item.group));
  const implemented = new Set(ui.map((item) => item.name));
  const implementedNames = new Set(ui.map((item) => `${item.dir.replace(/-/g, '')}`.toLowerCase()));
  const seen = new Set();
  for (const cells of tableRows(section(text, GAPS_START, GAPS_END, file))) {
    if (cells[0] === '组件') continue;
    if (cells.length !== 5) {
      failures.push(`${file} 缺口表行列数不是 5：${cells.join(' | ')}`);
      continue;
    }
    const component = cells[0] ?? '';
    if (!component || seen.has(component.toLowerCase())) {
      failures.push(`${file} 缺口表组件为空或重复：${component || '(空)'}`);
      continue;
    }
    seen.add(component.toLowerCase());
    failures.push(...gapRowFailures(cells, implemented, implementedNames, file));
  }
  return failures;
}

export function checkUiPreset(root, packages) {
  const failures = [];
  for (const item of packages) {
    const file = join(root, 'packages', item.group, item.dir, 'eslint.config.mjs');
    if (!existsSync(file)) continue;
    const usesUi = readFileSync(file, 'utf8').includes('@uilo/lint-config/eslint/ui');
    if (UI_GROUPS.has(item.group) && !usesUi) {
      failures.push(`${item.group}/${item.dir} 应接入 @uilo/lint-config/eslint/ui`);
    }
    if (!UI_GROUPS.has(item.group) && usesUi) {
      failures.push(`${item.group}/${item.dir} 非 UI 包不应接入 eslint/ui`);
    }
  }
  return failures;
}

export function checkImplemented(text, packages, file) {
  const failures = [];
  const expected = packages
    .filter((item) => UI_GROUPS.has(item.group))
    .map((item) => `${item.group}/${item.dir}/${item.name}`);
  const actual = tableRows(section(text, IMPLEMENTED_START, IMPLEMENTED_END, file))
    .filter((cells) => cells[0] !== '分类')
    .map((cells) => cells.join('/'));
  for (const row of expected) {
    if (!actual.includes(row)) failures.push(`${file} 已实现表缺少：${row}`);
  }
  for (const row of actual) {
    if (!expected.includes(row)) failures.push(`${file} 已实现表多出：${row}`);
  }
  return failures;
}

const exportNames = (text) =>
  [...text.matchAll(/export \* from '([^']+)'/g)].map((match) => match[1]);

const driftReport = (root, packages) => {
  const pkgFile = join(root, 'package.json');
  const indexFile = join(root, 'src/index.ts');
  const pkg = readJson(pkgFile);
  const indexText = existsSync(indexFile) ? readFileSync(indexFile, 'utf8') : '';
  const expectedIndex = renderIndex(packages);
  const expectedDeps = renderDependencies(packages, pkg.dependencies);
  const deps = pkg.dependencies ?? {};
  const actual = exportNames(indexText);
  const expected = exportNames(expectedIndex);
  const missingExports = expected.filter((name) => !actual.includes(name));
  const extraExports = actual.filter((name) => !expected.includes(name));
  const missingDeps = Object.keys(expectedDeps).filter((name) => !(name in deps));
  const extraDeps = Object.keys(deps).filter((name) => !(name in expectedDeps));
  const drift =
    missingExports.length + extraExports.length + missingDeps.length + extraDeps.length > 0;
  const failures = [
    ...missingExports.map((name) => `src/index.ts 缺少导出：${name}`),
    ...extraExports.map((name) => `src/index.ts 多余导出：${name}`),
    ...missingDeps.map((name) => `package.json 缺少依赖：${name}`),
    ...extraDeps.map((name) => `package.json 多余依赖：${name}`),
  ];
  return { pkg, pkgFile, indexFile, expectedIndex, expectedDeps, drift, failures };
};

const loadDoc = (root, packages, docText, store) => {
  const docFile = join(root, DOC_FILE);
  const exists = existsSync(docFile);
  if (docText !== undefined) return { doc: docText, docFile, missing: false };
  if (exists) return { doc: readFileSync(docFile, 'utf8'), docFile, missing: false };
  const doc = createDoc(renderImplemented(packages));
  if (store) writeText(docFile, doc);
  return { doc, docFile, missing: true };
};

export function check({ root, packages = collectPackages(root), store = true, docText } = {}) {
  const report = driftReport(root, packages);
  const { doc, docFile, missing } = loadDoc(root, packages, docText, store);
  const implementedFailures = checkImplemented(doc, packages, DOC_FILE);
  const gapFailures = checkGaps(doc, packages, DOC_FILE);
  const presetFailures = checkUiPreset(root, packages);
  const failures = store
    ? [...gapFailures, ...presetFailures]
    : [
        ...(missing ? [`${DOC_FILE} 不存在`] : []),
        ...report.failures,
        ...implementedFailures,
        ...gapFailures,
        ...presetFailures,
      ];

  if (store && report.drift) {
    writeText(report.indexFile, report.expectedIndex);
    report.pkg.dependencies = report.expectedDeps;
    writeText(report.pkgFile, `${JSON.stringify(report.pkg, null, 2)}\n`);
  }
  if (store && implementedFailures.length > 0) {
    const body = renderImplemented(packages);
    writeText(docFile, replaceSection(doc, IMPLEMENTED_MARKER, body, DOC_FILE));
  }

  return { failures, drift: report.drift };
}

const rootArg = process.argv.indexOf('--root');
const root = rootArg > -1 ? resolve(process.argv[rootArg + 1]) : resolve(import.meta.dirname, '..');
const checkOnly = process.argv.includes('--check');
const result = check({ root, store: !checkOnly });

if (result.failures.length > 0) {
  for (const failure of result.failures) console.error(`- ${failure}`);
  if (checkOnly) {
    console.error('组件注册已漂移，运行 pnpm sync:components 后重试。');
  } else {
    console.error('组件同步后仍存在覆盖表问题，请修正缺口表。');
  }
  process.exit(1);
}
const count = collectPackages(root).length;
console.log(
  checkOnly
    ? `组件注册校验通过：${count} 个包，导出/依赖/覆盖表一致`
    : `组件同步完成：${count} 个包，已刷新导出、依赖与已实现表`,
);
