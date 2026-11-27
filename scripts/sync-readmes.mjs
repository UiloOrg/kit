import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const roots = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];
const kitRoot = process.cwd();
const docsBase = (process.env.UILO_DOCS_URL ?? 'https://uilo.dev').replace(/\/+$/, '');
const errors = [];
let generated = 0;

const slugOf = (name) =>
  name
    .replace(/^U/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();

const countOf = (text, pattern) => (text.match(pattern) ?? []).length;

const auditReadme = ({ pkg, dir, file, locale, examples, auditErrors }) => {
  const readmeFile = join(dir, file);
  if (!existsSync(readmeFile)) {
    auditErrors.push(`${pkg.name}：缺少 ${file}`);
    return;
  }
  const content = readFileSync(readmeFile, 'utf8');
  const sections =
    locale === 'en-US'
      ? ['## Install', '## Usage', '## Examples', '## API']
      : ['## 安装', '## 使用', '## 示例', '## API'];
  for (const section of sections) {
    if (!content.includes(section)) auditErrors.push(`${pkg.name}/${file}：缺少 ${section}`);
  }
  if (!content.includes(locale === 'en-US' ? 'README.zh-CN.md' : 'README.md')) {
    auditErrors.push(`${pkg.name}/${file}：缺少语言切换链接`);
  }
  if (examples.length > 0 && countOf(content, /\n```vue\n/g) !== examples.length) {
    auditErrors.push(`${pkg.name}/${file}：示例源码数量与 examples/ 不一致`);
  }
  const docsPath = `${docsBase}${locale === 'zh-CN' ? '/zh-CN' : ''}/components/${slugOf(pkg.uilo.name)}`;
  if (!content.includes(docsPath)) {
    auditErrors.push(`${pkg.name}/${file}：缺少文档站链接 ${docsPath}`);
  }
  if (
    locale === 'en-US' &&
    /[\u4e00-\u9fff]/.test(content.replace(/^.*README\.zh-CN\.md.*$/gm, ''))
  ) {
    auditErrors.push(`${pkg.name}/${file}：英文 README 含中文`);
  }
};

const syncComponent = (dir, pkg) => {
  try {
    execFileSync('pnpm', ['exec', 'uilo-docs', '--root', '.', '--standalone'], {
      cwd: dir,
      stdio: 'ignore',
      timeout: 120_000,
    });
    generated += 1;
  } catch (error) {
    errors.push(`${pkg.name}：生成失败（${error.message}）`);
    return;
  }

  const examplesDir = join(dir, 'examples');
  const examples = existsSync(examplesDir)
    ? readdirSync(examplesDir).filter(
        (file) =>
          file.endsWith('.vue') && !file.endsWith('.en-US.vue') && !file.endsWith('.zh-CN.vue'),
      )
    : [];
  for (const [locale, file] of [
    ['en-US', 'README.md'],
    ['zh-CN', 'README.zh-CN.md'],
  ]) {
    auditReadme({ pkg, dir, file, locale, examples, auditErrors: errors });
  }
};

for (const category of roots) {
  const categoryDir = join(kitRoot, 'packages', category);
  if (!existsSync(categoryDir)) continue;
  for (const entry of readdirSync(categoryDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dir = join(categoryDir, entry.name);
    const manifestFile = join(dir, 'package.json');
    if (!existsSync(manifestFile)) continue;
    const pkg = JSON.parse(readFileSync(manifestFile, 'utf8'));
    if (typeof pkg.uilo?.name === 'string') syncComponent(dir, pkg);
  }
}

if (errors.length > 0) {
  console.error(`README 同步失败（${errors.length} 项）：`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`README 同步完成：${generated} 个组件，示例源码与文档链接已校验`);
