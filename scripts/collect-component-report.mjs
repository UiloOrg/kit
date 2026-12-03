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

const LANGS = {
  zh: {
    code: 'zh-CN',
    file: 'index.html',
    switchHref: 'index.en.html',
    switchLabel: 'English',
    back: '../../zh-CN/',
    backLabel: '← 返回文档站',
    title: 'Uilo Kit 组件测试报告总览',
    sub: '每个组件独立报告，同时包含 PC 桌面（1440×900）与移动端（390×844，pointer: coarse）测试项、截图、耗时、错误与运行日志。',
    components: '组件报告',
    passedComponents: '通过组件',
    failedComponents: '失败组件',
    cases: '测试项',
    shots: '截图',
    passed: '通过',
    failed: '失败',
    skipped: '跳过',
    open: '查看完整报告与日志 →',
    verdict: { pass: '通过', fail: '失败', skip: '跳过' },
    empty: '无截图',
    noReport: '没有找到报告，请先运行 pnpm test:report',
    generated: '生成时间',
    command: '命令',
  },
  en: {
    code: 'en',
    file: 'index.en.html',
    switchHref: 'index.html',
    switchLabel: '中文',
    back: '../../',
    backLabel: '← Back to docs',
    title: 'Uilo Kit component test reports',
    sub: 'Each component has its own report covering PC desktop (1440×900) and mobile (390×844, pointer: coarse), with every case, screenshot, duration, error and runtime log.',
    components: 'Component reports',
    passedComponents: 'Passed',
    failedComponents: 'Failed',
    cases: 'Cases',
    shots: 'Screenshots',
    passed: 'passed',
    failed: 'failed',
    skipped: 'skipped',
    open: 'Open full report and logs →',
    verdict: { pass: 'Passed', fail: 'Failed', skip: 'Skipped' },
    empty: 'No screenshot',
    noReport: 'No report found. Run pnpm test:report first.',
    generated: 'Generated',
    command: 'Command',
  },
};

function extractImages(html, targetDir, writeFiles) {
  let index = 0;
  const shotsDir = join(targetDir, 'screenshots');
  if (writeFiles) mkdirSync(shotsDir, { recursive: true });
  const rewritten = html.replace(
    /src="data:image\/(png|jpeg|jpg);base64,([^"]+)"/g,
    (_match, type, base64) => {
      const ext = type === 'jpeg' || type === 'jpg' ? 'jpg' : 'png';
      const file = `shot-${index}.${ext}`;
      if (writeFiles) writeFileSync(join(shotsDir, file), Buffer.from(base64, 'base64'));
      index += 1;
      return `src="screenshots/${file}"`;
    },
  );
  return { html: rewritten, count: index };
}

function injectBack(html, back, label) {
  const bar = `<p style="margin:0 0 12px;font-size:13px"><a href="${back}" style="color:var(--accent);text-decoration:none">${label}</a></p>`;
  return html.replace('<main>', `<main>${bar}`);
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
    const zhPath = join(reportDir, 'index.html');
    const enPath = join(reportDir, 'index.en.html');
    const jsonPath = join(reportDir, 'report.json');
    if (!existsSync(zhPath) || !existsSync(jsonPath)) continue;

    const targetDir = join(outputDir, category, entry.name);
    mkdirSync(targetDir, { recursive: true });

    const zh = extractImages(readFileSync(zhPath, 'utf8'), targetDir, true);
    writeFileSync(
      join(targetDir, 'index.html'),
      injectBack(zh.html, '../../../../zh-CN/', LANGS.zh.backLabel),
      'utf8',
    );
    if (existsSync(enPath)) {
      const en = extractImages(readFileSync(enPath, 'utf8'), targetDir, false);
      writeFileSync(
        join(targetDir, 'index.en.html'),
        injectBack(en.html, '../../../../', LANGS.en.backLabel),
        'utf8',
      );
    }
    copyFileSync(jsonPath, join(targetDir, 'report.json'));

    const report = JSON.parse(readFileSync(jsonPath, 'utf8'));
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
      shots: zh.count,
      verdict,
      thumbnail: zh.count > 0 ? 'screenshots/shot-0.png' : '',
    });
  }
}

if (components.length === 0) {
  console.error(LANGS.zh.noReport);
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
const generatedAt = new Date().toISOString();

function renderCard(item, lang) {
  const t = LANGS[lang];
  const pcCount = item.cases.filter((c) => !String(c.file).includes('mobile.spec')).length;
  const mobileCount = item.cases.length - pcCount;
  const link = `${item.category}/${item.name}/${t.file}`;
  const caseRows = item.cases
    .map((testCase) => {
      const mobile = String(testCase.file).includes('mobile.spec');
      return `<li><span class="dot ${testCase.status}"></span><span class="platform">${mobile ? 'Mobile' : 'PC'}</span>${esc(testCase.title)}<span class="ms">${Math.round(testCase.durationMs)} ms</span></li>`;
    })
    .join('');
  const media = item.thumbnail
    ? `<a class="thumb" href="${link}"><img src="${item.category}/${item.name}/${item.thumbnail}" alt="${esc(item.label)}" loading="lazy"></a>`
    : `<div class="thumb empty">${t.empty}</div>`;
  return `<article class="card ${item.verdict}">
  <header><strong>${esc(item.label)}</strong><span class="badge">${t.verdict[item.verdict]}</span></header>
  ${media}
  <p class="meta">${t.cases} ${item.cases.length} · PC ${pcCount} / Mobile ${mobileCount} · ${t.passed} ${item.passed} · ${t.failed} ${item.failed} · ${t.shots} ${item.shots}</p>
  <ul class="cases">${caseRows}</ul>
  <a class="report-link" href="${link}">${t.open}</a>
</article>`;
}

function renderSummary(lang) {
  const t = LANGS[lang];
  const ordered = [...components].sort((a, b) => {
    const rank = (item) => (item.verdict === 'pass' ? 1 : 0);
    return rank(a) - rank(b) || a.label.localeCompare(b.label);
  });
  const cards = ordered.map((item) => renderCard(item, lang)).join('\n');
  return `<!doctype html>
<html lang="${t.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title}</title>
<style>
:root { color-scheme: light dark; --bg:#f6f7f9; --surface:#fff; --text:#1c1f23; --muted:#5c6470; --line:#e3e6ea; --pass:#16a34a; --fail:#dc2626; --skip:#6b7280; --accent:#4f7cff; }
@media (prefers-color-scheme: dark) { :root { --bg:#14171a; --surface:#1c2025; --text:#e7eaee; --muted:#9aa4b2; --line:#2b3138; --pass:#4ade80; --fail:#f87171; --skip:#9ca3af; } }
* { box-sizing:border-box; }
body { margin:0; padding:32px; background:var(--bg); color:var(--text); font:14px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif; }
main { max-width:1180px; margin:0 auto; }
h1 { margin:0 0 4px; font-size:24px; }
.sub { color:var(--muted); margin:0 0 18px; }
.topbar { display:flex; justify-content:space-between; gap:12px; margin-bottom:14px; font-size:13px; }
.topbar a { color:var(--accent); text-decoration:none; }
.stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:10px; margin-bottom:22px; }
.stat { padding:12px 14px; background:var(--surface); border:1px solid var(--line); border-radius:8px; }
.stat b { display:block; font-size:20px; } .stat span { color:var(--muted); font-size:12px; }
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
.platform { flex:none; font-size:10px; padding:1px 5px; border-radius:4px; background:var(--line); color:var(--muted); }
.dot { width:7px; height:7px; border-radius:50%; background:var(--pass); flex:none; }
.dot.failed, .dot.timedOut { background:var(--fail); } .dot.skipped { background:var(--skip); }
.report-link { color:var(--accent); text-decoration:none; font-size:13px; }
footer { margin-top:26px; color:var(--muted); font-size:12px; }
</style>
</head>
<body>
<main>
  <div class="topbar">
    <a href="${t.back}">${t.backLabel}</a>
    <a href="${t.switchHref}">${t.switchLabel}</a>
  </div>
  <h1>${t.title}</h1>
  <p class="sub">${t.sub}</p>
  <section class="stats">
    <div class="stat"><b>${components.length}</b><span>${t.components}</span></div>
    <div class="stat"><b>${totalPassed}</b><span>${t.passedComponents}</span></div>
    <div class="stat"><b>${totalFailed}</b><span>${t.failedComponents}</span></div>
    <div class="stat"><b>${totalCases}</b><span>${t.cases}（PC ${totalPc} / Mobile ${totalMobile}）</span></div>
    <div class="stat"><b>${totalShots}</b><span>${t.shots}</span></div>
  </section>
  <section class="grid">
${cards}
  </section>
  <footer>runId: ${esc(runId)} · ${t.generated}: ${esc(generatedAt)} · ${t.command}: pnpm test:report</footer>
</main>
</body>
</html>
`;
}

writeFileSync(join(outputDir, 'index.html'), renderSummary('zh'), 'utf8');
writeFileSync(join(outputDir, 'index.en.html'), renderSummary('en'), 'utf8');
writeFileSync(
  join(outputDir, 'report.json'),
  JSON.stringify(
    {
      runId,
      generatedAt,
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
console.info(`组件测试报告总览：${join(outputDir, 'index.html')}（en: index.en.html）`);
console.info(
  `组件报告 ${components.length} 份，测试项 ${totalCases}（PC ${totalPc} / 移动 ${totalMobile}），截图 ${totalShots}`,
);
console.info(
  `结论：${totalFailed === 0 ? '通过' : '未通过'}（${totalPassed}/${components.length}）`,
);
