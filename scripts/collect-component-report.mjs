import {
  copyFileSync,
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
const outputDir = join(root, 'docs', 'public', 'reports', 'components');

const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function extractImages(html, targetDir) {
  let index = 0;
  const shotsDir = join(targetDir, 'screenshots');
  mkdirSync(shotsDir, { recursive: true });
  const rewritten = html.replace(
    /src="data:image\/(png|jpeg|jpg);base64,([^"]+)"/g,
    (_match, type, base64) => {
      const ext = type === 'jpeg' || type === 'jpg' ? 'jpg' : 'png';
      const file = `shot-${index}.${ext}`;
      writeFileSync(join(shotsDir, file), Buffer.from(base64, 'base64'));
      index += 1;
      return `src="screenshots/${file}"`;
    },
  );
  return { html: rewritten, count: index };
}

rmSync(outputDir, { recursive: true, force: true });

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
    const reportDir = join(categoryDir, entry.name, 'tests', 'artifacts', runId, 'report');
    const htmlPath = join(reportDir, 'index.html');
    const jsonPath = join(reportDir, 'report.json');
    if (!existsSync(htmlPath) || !existsSync(jsonPath)) continue;

    const targetDir = join(outputDir, category, entry.name);
    mkdirSync(targetDir, { recursive: true });
    const report = JSON.parse(readFileSync(jsonPath, 'utf8'));
    const { html, count } = extractImages(readFileSync(htmlPath, 'utf8'), targetDir);
    const title = `${category}/${entry.name} · 组件测试报告`;
    const withTitle = html
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
      .replace(
        '<main>',
        `<main><p class="back"><a href="../../index.html">← 返回移动端测试报告总览</a></p>`,
      );
    writeFileSync(join(targetDir, 'index.html'), withTitle, 'utf8');
    copyFileSync(jsonPath, join(targetDir, 'report.json'));

    const cases = report.cases ?? [];
    const passed = cases.filter((item) => item.status === 'passed').length;
    const failed = cases.filter(
      (item) => item.status === 'failed' || item.status === 'timedOut',
    ).length;
    const skipped = cases.filter((item) => item.status === 'skipped').length;
    const verdict = failed > 0 ? 'fail' : passed === 0 ? 'skip' : 'pass';
    components.push({
      category,
      name: entry.name,
      label: `${category}/${entry.name}`,
      cases,
      passed,
      failed,
      skipped,
      shots: count,
      verdict,
      thumbnail: count > 0 ? 'screenshots/shot-0.png' : '',
      link: `${category}/${entry.name}/index.html`,
    });
  }
}

if (components.length === 0) {
  console.error(`没有找到 runId=${runId} 的组件测试报告，请先运行 pnpm test:report`);
  process.exit(1);
}

const totalPassed = components.filter((item) => item.verdict === 'pass').length;
const totalFailed = components.filter((item) => item.verdict === 'fail').length;
const totalCases = components.reduce((sum, item) => sum + item.cases.length, 0);
const totalShots = components.reduce((sum, item) => sum + item.shots, 0);
const totalPc = components.reduce(
  (sum, item) => sum + item.cases.filter((c) => !String(c.file).includes('mobile.spec')).length,
  0,
);
const totalMobile = totalCases - totalPc;
const startedAt = new Date().toISOString();

const cards = [...components]
  .sort((a, b) => {
    const rank = (item) => (item.verdict === 'pass' ? 1 : 0);
    return rank(a) - rank(b) || a.label.localeCompare(b.label);
  })
  .map((item) => {
    const statusLabel =
      item.verdict === 'pass' ? '通过' : item.verdict === 'fail' ? '失败' : '跳过';
    const pcCount = item.cases.filter((c) => !String(c.file).includes('mobile.spec')).length;
    const mobileCount = item.cases.length - pcCount;
    const caseRows = item.cases
      .map(
        (testCase) =>
          `<li><span class="dot ${testCase.status}"></span>${esc(testCase.title)}<span class="ms">${Math.round(testCase.durationMs)} ms</span></li>`,
      )
      .join('');
    const media = item.thumbnail
      ? `<a class="thumb" href="${item.link}"><img src="${item.category}/${item.name}/${item.thumbnail}" alt="${esc(item.label)} 测试截图" loading="lazy"></a>`
      : '<div class="thumb empty">无截图</div>';
    return `<article class="card ${item.verdict}">
  <header><strong>${esc(item.label)}</strong><span class="badge">${statusLabel}</span></header>
  ${media}
  <p class="meta">用例 ${item.cases.length}（PC ${pcCount} / 移动 ${mobileCount}）· 通过 ${item.passed} · 失败 ${item.failed} · 截图 ${item.shots}</p>
  <ul class="cases">${caseRows}</ul>
  <a class="report-link" href="${item.link}">查看完整报告与日志 →</a>
</article>`;
  })
  .join('\n');

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Uilo Kit 组件测试报告总览</title>
<style>
:root { color-scheme: light dark; --bg:#f6f7f9; --surface:#fff; --text:#1c1f23; --muted:#5c6470; --line:#e3e6ea; --pass:#16a34a; --fail:#dc2626; --skip:#6b7280; --accent:#4f7cff; }
@media (prefers-color-scheme: dark) { :root { --bg:#14171a; --surface:#1c2025; --text:#e7eaee; --muted:#9aa4b2; --line:#2b3138; --pass:#4ade80; --fail:#f87171; --skip:#9ca3af; } }
* { box-sizing:border-box; }
body { margin:0; padding:32px; background:var(--bg); color:var(--text); font:14px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif; }
main { max-width:1180px; margin:0 auto; }
h1 { margin:0 0 4px; font-size:24px; }
.sub { color:var(--muted); margin:0 0 18px; }
.stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:10px; margin-bottom:22px; }
.stat { padding:12px 14px; background:var(--surface); border:1px solid var(--line); border-radius:8px; }
.stat b { display:block; font-size:20px; } .stat span { color:var(--muted); font-size:12px; }
.back { margin:0 0 12px; font-size:13px; }
.back a { color:var(--accent); text-decoration:none; }
.grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:14px; }
.card { padding:12px; background:var(--surface); border:1px solid var(--line); border-radius:10px; }
.card header { display:flex; justify-content:space-between; gap:8px; align-items:center; margin-bottom:8px; }
.badge { font-size:12px; padding:1px 8px; border-radius:999px; background:#16a34a18; color:var(--pass); }
.card.fail .badge { background:#dc262618; color:var(--fail); }
.card.skip .badge { background:#6b728018; color:var(--skip); }
.card.pass { border-color:#16a34a55; } .card.fail { border-color:#dc262655; }
.thumb img { display:block; width:100%; height:auto; border:1px solid var(--line); border-radius:8px; background:#fff; }
.thumb.empty { padding:24px; text-align:center; color:var(--muted); border:1px dashed var(--line); border-radius:8px; }
.meta { color:var(--muted); font-size:12px; margin:8px 0; }
.cases { list-style:none; margin:0 0 10px; padding:0; font-size:13px; }
.cases li { display:flex; align-items:center; gap:6px; padding:3px 0; border-top:1px solid var(--line); }
.cases .ms { margin-left:auto; color:var(--muted); font-size:12px; }
.dot { width:7px; height:7px; border-radius:50%; background:var(--pass); flex:none; }
.dot.failed, .dot.timedOut { background:var(--fail); } .dot.skipped { background:var(--skip); }
.report-link { color:var(--accent); text-decoration:none; font-size:13px; }
footer { margin-top:26px; color:var(--muted); font-size:12px; }
</style>
</head>
<body>
<main>
  <p class="back"><a href="../../" target="_top">← 返回文档站</a></p>
  <h1>Uilo Kit 组件测试报告总览</h1>
  <p class="sub">每个组件独立报告，同时包含 PC 桌面（1440×900）与移动端（390×844，pointer: coarse）测试项、截图、耗时、错误与运行日志。</p>
  <section class="stats">
    <div class="stat"><b>${components.length}</b><span>组件报告</span></div>
    <div class="stat"><b>${totalPassed}</b><span>通过组件</span></div>
    <div class="stat"><b>${totalFailed}</b><span>失败组件</span></div>
    <div class="stat"><b>${totalCases}</b><span>测试项（PC ${totalPc} / 移动 ${totalMobile}）</span></div>
    <div class="stat"><b>${totalShots}</b><span>截图</span></div>
  </section>
  <section class="grid">
${cards}
  </section>
  <footer>runId: ${esc(runId)} · 生成时间: ${esc(startedAt)} · 命令: pnpm test:report</footer>
</main>
</body>
</html>
`;

writeFileSync(join(outputDir, 'index.html'), html, 'utf8');
writeFileSync(
  join(outputDir, 'report.json'),
  JSON.stringify(
    {
      runId,
      generatedAt: startedAt,
      components: components.map(({ cases, ...rest }) => ({
        ...rest,
        cases: cases.map((item) => ({
          title: item.title,
          status: item.status,
          durationMs: item.durationMs,
        })),
      })),
    },
    null,
    2,
  ),
  'utf8',
);
console.info(`组件测试报告总览：${join(outputDir, 'index.html')}`);
console.info(
  `组件报告 ${components.length} 份，测试项 ${totalCases}（PC ${totalPc} / 移动 ${totalMobile}），截图 ${totalShots}`,
);
console.info(
  `结论：${totalFailed === 0 ? '通过' : '未通过'}（${totalPassed}/${components.length}）`,
);
