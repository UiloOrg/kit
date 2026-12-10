import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const componentRoots = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];
const extraRoots = ['commons', 'hooks', 'functions'];
const kitRoot = process.cwd();
const brandDir = join(kitRoot, 'docs', 'public', 'brand');
const brandAssets = ['uilo-kit-lockup.svg', 'uilo-kit-lockup-dark.svg'];
const docsBase = (process.env.UILO_DOCS_URL ?? 'https://uilo.dev').replace(/\/+$/, '');
const onlyOption = (() => {
  const index = process.argv.indexOf('--only');
  return index >= 0 ? process.argv[index + 1] : '';
})();
const onlySet = onlyOption
  ? new Set(onlyOption.split(',').map((item) => item.trim()).filter(Boolean))
  : null;
const errors = [];
let generated = 0;

const slugOf = (name) =>
  name
    .replace(/^U/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();

const countOf = (text, pattern) => (text.match(pattern) ?? []).length;

const auditReadme = ({ pkg, dir, file, locale, sections, slug, examples = [], auditErrors }) => {
  const readmeFile = join(dir, file);
  if (!existsSync(readmeFile)) {
    auditErrors.push(`${pkg.name}：缺少 ${file}`);
    return;
  }
  const content = readFileSync(readmeFile, 'utf8');
  for (const section of sections) {
    if (!content.includes(section)) auditErrors.push(`${pkg.name}/${file}：缺少 ${section}`);
  }
  if (!content.includes(locale === 'en-US' ? 'README.zh-CN.md' : 'README.md')) {
    auditErrors.push(`${pkg.name}/${file}：缺少语言切换链接`);
  }
  if (examples.length > 0 && countOf(content, /\n```vue\n/g) !== examples.length) {
    auditErrors.push(`${pkg.name}/${file}：示例源码数量与 examples/ 不一致`);
  }
  const docsPath = `${docsBase}${locale === 'zh-CN' ? '/zh-CN' : ''}/components/${slug}`;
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

// 优先使用本仓安装的生成器，避免各子仓旧版本导致产物不一致；UILO_DOCS_BIN 可指向源码。
const docsBin =
  process.env.UILO_DOCS_BIN ?? join(kitRoot, 'node_modules', '@uilo', 'cli-docs', 'src', 'cli.mjs');
const useDocsBin = existsSync(docsBin);

const generate = (dir, pkg) => {
  try {
    const command = useDocsBin ? process.execPath : 'pnpm';
    const args = useDocsBin
      ? [docsBin, '--root', '.', '--standalone']
      : ['exec', 'uilo-docs', '--root', '.', '--standalone'];
    execFileSync(command, args, {
      cwd: dir,
      stdio: 'ignore',
      timeout: 120_000,
    });
    generated += 1;
    return true;
  } catch (error) {
    errors.push(`${pkg.name}：生成失败（${error.message}）`);
    return false;
  }
};

const componentSections = (locale) =>
  locale === 'en-US'
    ? ['## Install', '## Usage', '## Examples', '## API']
    : ['## 安装', '## 使用', '## 示例', '## API'];

const extraSections = (locale) =>
  locale === 'en-US' ? ['## Install', '## Usage'] : ['## 安装', '## 使用'];

// README 的相对路径横幅依赖包内 assets，生成前从品牌目录同步，保证子仓可独立展示。
const ensureBrandAssets = (dir) => {
  const target = join(dir, 'assets');
  mkdirSync(target, { recursive: true });
  for (const file of brandAssets) copyFileSync(join(brandDir, file), join(target, file));
};

const syncReadme = (dir, pkg, { slug, sections, examples = [] }) => {
  ensureBrandAssets(dir);
  if (!generate(dir, pkg)) return;
  for (const [locale, file] of [
    ['en-US', 'README.md'],
    ['zh-CN', 'README.zh-CN.md'],
  ]) {
    auditReadme({
      pkg,
      dir,
      file,
      locale,
      sections: sections(locale),
      slug,
      examples,
      auditErrors: errors,
    });
  }
};

const syncComponent = (dir, pkg) => {
  const examplesDir = join(dir, 'examples');
  const examples = existsSync(examplesDir)
    ? readdirSync(examplesDir).filter(
        (file) =>
          file.endsWith('.vue') && !file.endsWith('.en-US.vue') && !file.endsWith('.zh-CN.vue'),
      )
    : [];
  syncReadme(dir, pkg, {
    slug: slugOf(pkg.uilo.name),
    sections: componentSections,
    examples,
  });
};

const syncExtra = (dir, pkg) => {
  const examplesDir = join(dir, 'examples');
  const examples = existsSync(examplesDir)
    ? readdirSync(examplesDir).filter(
        (file) =>
          file.endsWith('.vue') && !file.endsWith('.en-US.vue') && !file.endsWith('.zh-CN.vue'),
      )
    : [];
  syncReadme(dir, pkg, {
    slug: pkg.name.replace(/^@[^/]+\//, ''),
    sections: (locale) => [
      ...extraSections(locale),
      ...(examples.length > 0 ? [locale === 'en-US' ? '## Examples' : '## 示例'] : []),
    ],
    examples,
  });
};

const walk = (root, onPackage) => {
  const rootDir = join(kitRoot, 'packages', root);
  if (!existsSync(rootDir)) return;
  for (const entry of readdirSync(rootDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dir = join(rootDir, entry.name);
    const manifestFile = join(dir, 'package.json');
    if (!existsSync(manifestFile)) continue;
    if (onlySet && !onlySet.has(`${root}/${entry.name}`)) continue;
    onPackage(dir, JSON.parse(readFileSync(manifestFile, 'utf8')));
  }
};

for (const root of componentRoots) {
  walk(root, (dir, pkg) => {
    if (typeof pkg.uilo?.name === 'string') syncComponent(dir, pkg);
  });
}
for (const root of extraRoots) {
  walk(root, (dir, pkg) => {
    const hasContent = existsSync(join(dir, 'content', 'zh-CN.md'));
    if (typeof pkg.uilo?.name !== 'string' && hasContent) syncExtra(dir, pkg);
  });
}
if (!onlySet) {
  for (const name of ['tokens', 'sub-components']) {
    const dir = join(kitRoot, 'packages', 'commons', name);
    if (existsSync(join(dir, 'README.md'))) ensureBrandAssets(dir);
  }
}

if (errors.length > 0) {
  console.error(`README 同步失败（${errors.length} 项）：`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`README 同步完成：${generated} 个包，示例源码与文档链接已校验`);
