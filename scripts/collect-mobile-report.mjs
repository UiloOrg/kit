import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const categories = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];
const runId = process.env.UILO_TEST_RUN_ID ?? 'manual';
const outputDir = join(root, 'docs', 'public', 'reports', 'mobile');
const shotsDir = join(outputDir, 'screenshots');

function componentLabel(category, name) {
  return `${category}/${name}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const rows = [];
for (const category of categories) {
  const categoryDir = join(root, 'packages', category);
  let entries = [];
  try {
    entries = readdirSync(categoryDir, { withFileTypes: true });
  } catch {
    continue;
  }
  for (const entry of entries.filter((item) => item.isDirectory())) {
    const reportPath = join(
      categoryDir,
      entry.name,
      'tests',
      'artifacts',
      runId,
      'report',
      'report.json',
    );
    if (!existsSync(reportPath)) continue;
    const report = JSON.parse(readFileSync(reportPath, 'utf8'));
    const testCase = report.cases.find((item) => item.title.includes('移动端适配'));
    if (!testCase) continue;
    rows.push({ category, name: entry.name, report, testCase });
  }
}

if (rows.length === 0) {
  console.error(`没有找到 runId=${runId} 的移动端报告，请先运行 pnpm test:mobile`);
  process.exit(1);
}

rmSync(outputDir, { recursive: true, force: true });
mkdirSync(shotsDir, { recursive: true });

const components = [];
for (const row of rows) {
  const file = row.testCase.shotFiles?.[0];
  let shot = '';
  if (file) {
    const absolute = join(root, 'packages', row.category, row.name, file);
    if (existsSync(absolute)) {
      const target = `${row.category}-${row.name}.png`;
      cpSync(absolute, join(shotsDir, target));
      shot = `screenshots/${target}`;
    }
  }
  components.push({
    category: row.category,
    name: row.name,
    label: componentLabel(row.category, row.name),
    status: row.testCase.status,
    durationMs: row.testCase.durationMs,
    error: row.testCase.error,
    shot,
  });
}

const passed = components.filter((item) => item.status === 'passed').length;
const failed = components.filter(
  (item) => item.status === 'failed' || item.status === 'timedOut',
).length;
const verdict = failed === 0 ? '通过' : '未通过';
const verdictClass = failed === 0 ? 'pass' : 'fail';
const startedAt = new Date().toISOString();

const cards = [...components]
  .sort((a, b) => {
    const rank = (item) => (item.status === 'passed' ? 1 : 0);
    return rank(a) - rank(b) || a.label.localeCompare(b.label);
  })
  .map((item) => {
    const statusLabel =
      item.status === 'passed' ? '通过' : item.status === 'timedOut' ? '超时' : '失败';
    const error = item.error
      ? `<pre class="error">${escapeHtml(item.error.split('\n').slice(0, 6).join('\n'))}</pre>`
      : '';
    const media = item.shot
      ? `<a href="${item.shot}" target="_blank" rel="noreferrer"><img src="${item.shot}" alt="${escapeHtml(item.label)} 移动端测试截图" loading="lazy" /></a>`
      : '<div class="no-shot">无截图</div>';
    return `<article class="card ${item.status === 'passed' ? 'ok' : 'bad'}">
  <header><strong>${escapeHtml(item.label)}</strong><span class="badge">${statusLabel}</span></header>
  ${media}
  <p class="meta">${Math.round(item.durationMs)} ms</p>
  ${error}
</article>`;
  })
  .join('\n');

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Uilo Kit 移动端适配测试报告</title>
<style>
:root { color-scheme: light dark; --bg:#f6f7f9; --surface:#fff; --text:#1c1f23; --muted:#5c6470; --line:#e3e6ea; --pass:#16a34a; --fail:#dc2626; --accent:#4f7cff; }
@media (prefers-color-scheme: dark) { :root { --bg:#14171a; --surface:#1c2025; --text:#e7eaee; --muted:#9aa4b2; --line:#2b3138; --pass:#4ade80; --fail:#f87171; } }
* { box-sizing: border-box; }
body { margin:0; padding:32px; background:var(--bg); color:var(--text); font:14px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif; }
main { max-width:1180px; margin:0 auto; }
h1 { margin:0 0 4px; font-size:24px; }
.sub { color:var(--muted); margin:0 0 18px; }
.verdict { display:flex; gap:16px; align-items:baseline; padding:16px 20px; background:var(--surface); border:1px solid var(--line); border-radius:10px; margin-bottom:16px; }
.verdict strong { font-size:20px; }
.verdict.pass strong { color:var(--pass); } .verdict.fail strong { color:var(--fail); }
.stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:10px; margin-bottom:22px; }
.stat { padding:12px 14px; background:var(--surface); border:1px solid var(--line); border-radius:8px; }
.stat b { display:block; font-size:20px; } .stat span { color:var(--muted); font-size:12px; }
img { display:block; width:100%; height:auto; border:1px solid var(--line); border-radius:8px; background:#fff; }
.grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:14px; }
.card { padding:12px; background:var(--surface); border:1px solid var(--line); border-radius:10px; }
.card header { display:flex; justify-content:space-between; gap:8px; align-items:center; margin-bottom:8px; }
.badge { font-size:12px; padding:1px 8px; border-radius:999px; background:#16a34a18; color:var(--pass); }
.card.bad .badge { background:#dc262618; color:var(--fail); }
.card.ok { border-color:#16a34a55; } .card.bad { border-color:#dc262655; }
.meta { color:var(--muted); font-size:12px; margin:6px 0 0; }
.error { margin:8px 0 0; padding:8px; background:#dc262610; color:var(--fail); border-radius:6px; font-size:12px; white-space:pre-wrap; }
.no-shot { padding:24px; text-align:center; color:var(--muted); border:1px dashed var(--line); border-radius:8px; }
footer { margin-top:26px; color:var(--muted); font-size:12px; }
a { color:var(--accent); }
</style>
</head>
<body>
<main>
  <h1>Uilo Kit 移动端适配测试报告</h1>
  <p class="sub">组件在 pointer: coarse 触控设备、390×844 视口下的自动适配验证。截图高亮为被测组件（绿色为通过态）。</p>
  <section class="verdict ${verdictClass}">
    <strong>${verdict}</strong>
    <span>共 ${components.length} 个组件，通过 ${passed} 个${failed ? `，失败 ${failed} 个` : ''}。</span>
  </section>
  <section class="stats">
    <div class="stat"><b>${components.length}</b><span>覆盖组件</span></div>
    <div class="stat"><b>${passed}</b><span>通过</span></div>
    <div class="stat"><b>${failed}</b><span>失败</span></div>
    <div class="stat"><b>390×844</b><span>测试视口</span></div>
  </section>
  <section class="grid">
${cards}
  </section>
  <footer>runId: ${escapeHtml(runId)} · 生成时间: ${escapeHtml(startedAt)} · 命令: pnpm test:mobile</footer>
</main>
</body>
</html>
`;

writeFileSync(join(outputDir, 'index.html'), html, 'utf8');
writeFileSync(
  join(outputDir, 'report.json'),
  JSON.stringify({ runId, generatedAt: startedAt, verdict, passed, failed, components }, null, 2),
  'utf8',
);
console.info(`移动端报告：${join(outputDir, 'index.html')}`);
console.info(`结论：${verdict}（${passed}/${components.length}）`);
