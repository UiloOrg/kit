import { readFileSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import githubDark from '@shikijs/themes/github-dark';
import ts from 'typescript';
import { defineConfig, postcssIsolateStyles } from 'vitepress';

import changelogSidebar from './changelog-sidebar.json' with { type: 'json' };
import { linkPlugin } from './markdown-links.mjs';
import { tableComponentPlugin } from './markdown-table.mjs';
import mobileTouchMedia from './mobile-touch-media.mjs';
import { monacoNlsPlugin } from './playground/monaco-nls-transform.mjs';
import { shikiTheme } from './shiki';
import sidebar from './sidebar.json' with { type: 'json' };

const root = fileURLToPath(new URL('../..', import.meta.url));
const repoRoot = fileURLToPath(new URL('../../../..', import.meta.url));
const PACKAGE_JSON = 'package.json';
const require = createRequire(join(repoRoot, PACKAGE_JSON));
const packagesDir = join(root, 'packages');
const CATEGORIES = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];

interface ReportIndexEntry {
  category: string;
  name: string;
  label: string;
  displayName: { en: string; zh: string };
}

const REPORT_CATEGORY_LABELS: Record<string, { en: string; zh: string }> = {
  basic: { en: 'Basic', zh: '基础' },
  form: { en: 'Form', zh: '表单' },
  feedback: { en: 'Feedback', zh: '反馈' },
  layout: { en: 'Layout', zh: '布局' },
  navigation: { en: 'Navigation', zh: '导航' },
  overlay: { en: 'Overlay', zh: '浮层' },
  data: { en: 'Data Display', zh: '数据展示' },
};

const reportIndex = (() => {
  try {
    return JSON.parse(
      readFileSync(join(root, 'docs', 'public', 'reports', 'data', 'index.json'), 'utf8'),
    ) as { components: ReportIndexEntry[] };
  } catch {
    return { components: [] };
  }
})();

const reportSidebar = (locale: 'en' | 'zh') => {
  const prefix = locale === 'zh' ? '/zh-CN/reports' : '/reports';
  const groups = CATEGORIES.map((category) => ({
    text: REPORT_CATEGORY_LABELS[category][locale],
    collapsed: false,
    items: reportIndex.components
      .filter((item) => item.category === category)
      .map((item) => ({
        text: (locale === 'zh' ? item.displayName?.zh : item.displayName?.en) || item.label,
        link: `${prefix}/${item.category}/${item.name}`,
      })),
  })).filter((group) => group.items.length > 0);
  return [{ text: locale === 'zh' ? '总览' : 'Overview', link: `${prefix}/` }, ...groups];
};

const alias = async (): Promise<Record<string, string>> => {
  const pairs: [string, string][] = [];
  for (const category of [...CATEGORIES, 'commons', 'hooks', 'functions']) {
    let entries;
    try {
      entries = await readdir(join(packagesDir, category), { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries.filter((item) => item.isDirectory())) {
      const dir = join(packagesDir, category, entry.name);
      const entryFile = join(dir, 'src', 'index.ts');
      try {
        await readFile(entryFile);
      } catch {
        continue;
      }
      const pkg = JSON.parse(await readFile(join(dir, PACKAGE_JSON), 'utf8')) as { name: string };
      pairs.push([`${pkg.name}/style.css`, join(dir, 'dist', 'index.css')]);
      pairs.push([pkg.name, entryFile]);
    }
  }
  return Object.fromEntries(pairs);
};

const replThemePlugin = () => ({
  name: 'uilo-repl-github-dark',
  enforce: 'pre' as const,
  transform(code: string, id: string) {
    if (!id.includes('@vue/repl/dist/monaco-editor.js')) return null;
    const theme = JSON.parse(JSON.stringify(githubDark)) as {
      colors: Record<string, string>;
    };
    theme.colors['editor.background'] = '#000000';
    const marker = 'var dark_plus_default = Object.freeze(JSON.parse(';
    const start = code.indexOf(marker);
    if (start < 0) return null;
    const end = code.indexOf('\n', start);
    return `${code.slice(0, start)}var dark_plus_default = Object.freeze(${JSON.stringify(
      theme,
    )});${code.slice(end)}`;
  },
});

const devNoCachePlugin = () => ({
  name: 'uilo-dev-no-cache',
  apply: 'serve' as const,
  configureServer(server: {
    middlewares: {
      use: (
        fn: (
          req: { headers: Record<string, string | string[] | undefined> },
          res: { setHeader: (name: string, value: string) => void },
          next: () => void,
        ) => void,
      ) => void;
    };
  }) {
    server.middlewares.use((req, res, next) => {
      if (String(req.headers.accept ?? '').includes('text/html')) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
      }
      next();
    });
  },
});

/** 组件类型既可写在 `src/*.types.ts`，也可写在 SFC 的 `<script>` 块。 */
const scriptBlocks = (text: string): string[] =>
  [...text.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map((match) => match[1] ?? '');

const readOptionalDir = async (dir: string) => {
  try {
    return await readdir(dir, { withFileTypes: true });
  } catch {
    return null;
  }
};

const readOptionalText = async (file: string): Promise<string | null> => {
  try {
    return await readFile(file, 'utf8');
  } catch {
    return null;
  }
};

const packageDirs = async (category: string): Promise<string[]> => {
  const entries = await readOptionalDir(join(packagesDir, category));
  if (!entries) return [];
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(packagesDir, category, entry.name));
};

const loadTypeSources = async (dir: string): Promise<[string, string][]> => {
  const srcDir = join(dir, 'src');
  const entries = await readOptionalDir(srcDir);
  if (!entries) return [];
  const names = entries.map((entry) => entry.name);
  const sources: [string, string][] = [];
  for (const file of names.filter((name) => name.endsWith('.ts') && !name.endsWith('.d.ts'))) {
    const filePath = join(srcDir, file);
    sources.push([filePath, await readFile(filePath, 'utf8')]);
  }
  for (const file of names.filter((name) => name.endsWith('.vue'))) {
    const filePath = join(srcDir, file);
    for (const block of scriptBlocks(await readFile(filePath, 'utf8'))) {
      sources.push([`${filePath}.ts`, block]);
    }
  }
  return sources;
};

const exportedTypeTexts = (filePath: string, source: string): string[] => {
  const ast = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true);
  return ast.statements
    .filter(
      (statement) => ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement),
    )
    .filter((statement) =>
      statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword),
    )
    .map((statement) => statement.getText(ast));
};

const exportedTypeNames = (text: string): string[] => {
  const match = text.match(/^(?:export\s+)?(?:interface|type)\s+(\w+)/);
  return match ? [match[1]] : [];
};

const collectTypeAliases = async (dir: string): Promise<string[]> => {
  // 入口把 Props/Emits 等重命名为 <Name>Props，演练场需要同步这些公开别名。
  const index = await readOptionalText(join(dir, 'src', 'index.ts'));
  if (!index) return [];
  const aliases: string[] = [];
  for (const match of index.matchAll(/export\s+type\s*\{([^}]+)\}\s*from\s*['"][^'"]+['"]/g)) {
    for (const item of match[1].split(',')) {
      const parts = item
        .trim()
        .replace(/^type\s+/, '')
        .split(/\s+as\s+/)
        .map((part) => part.trim());
      const [original, alias] = parts;
      if (original && alias && original !== alias) {
        aliases.push(`export type ${alias} = ${original};`);
      }
    }
  }
  return aliases;
};

const collectTypeLib = async (): Promise<Record<string, string>> => {
  // 浏览器内 TS 服务不加载标准库，需把 lib 依赖闭包按文件注入演练场。
  const entry = 'lib.esnext.full.d.ts';
  const libDir = dirname(require.resolve(`typescript/lib/${entry}`));
  const ordered: string[] = [];
  const seen = new Set<string>();
  const collect = async (fileName: string): Promise<void> => {
    if (seen.has(fileName)) return;
    seen.add(fileName);
    const source = await readFile(join(libDir, fileName), 'utf8');
    for (const match of source.matchAll(/\/\/\/\s*<reference\s+lib="([^"]+)"/g)) {
      await collect(`lib.${match[1]}.d.ts`);
    }
    ordered.push(fileName);
  };
  await collect(entry);
  const entries = await Promise.all(
    ordered.map(async (fileName) => {
      const source = await readFile(join(libDir, fileName), 'utf8');
      return [fileName, source.replace(/^\/\/\/\s*<reference[^\n]*\n/gm, '')] as const;
    }),
  );
  return Object.fromEntries(entries);
};

const collectTypeImports = (sources: [string, string][]): string[] => {
  // 类型搬进 `declare module` 后跨包类型必须保留 import，否则会退化成 unknown。
  const imports = new Set<string>();
  for (const [, source] of sources) {
    for (const match of source.matchAll(
      /import\s+(type\s+)?([\s\S]*?)\s+from\s*['"]([^'"]+)['"]/g,
    )) {
      const spec = match[3];
      if (spec.startsWith('.')) continue;
      const clause = match[2].trim();
      if (match[1]) {
        imports.add(`import type ${clause} from '${spec}';`);
        continue;
      }
      const named = clause.match(/\{([\s\S]*)\}/);
      if (!named) continue;
      const types = named[1]
        .split(',')
        .map((part) => part.trim())
        .filter((part) => part.startsWith('type '))
        .map((part) => part.replace(/^type\s+/, ''));
      if (types.length) imports.add(`import type { ${types.join(', ')} } from '${spec}';`);
    }
  }
  return [...imports];
};

const pushTypeDeclaration = (
  result: Record<string, string[]>,
  pkg: string,
  declared: Set<string>,
  text: string,
): void => {
  const names = exportedTypeNames(text);
  if (names.length && names.some((typeName) => declared.has(typeName))) return;
  (result[pkg] ??= []).push(text);
  for (const typeName of names) declared.add(typeName);
};

const pushTypeAliases = (
  result: Record<string, string[]>,
  pkg: string,
  declared: Set<string>,
  aliases: string[],
): void => {
  for (const alias of aliases) {
    const match = alias.match(/^export type (\w+) = (\w+);$/);
    if (!match) continue;
    const [, aliasName, originalName] = match;
    if (!declared.has(originalName) || declared.has(aliasName)) continue;
    (result[pkg] ??= []).push(alias);
    declared.add(aliasName);
  }
};

const collectFromPackage = async (
  dir: string,
  result: Record<string, string[]>,
  imports: Record<string, string[]>,
): Promise<void> => {
  const pkgJson = await readOptionalText(join(dir, PACKAGE_JSON));
  if (!pkgJson) return;
  const { name } = JSON.parse(pkgJson) as { name: string };
  const sources = await loadTypeSources(dir);
  const declared = new Set<string>();
  for (const [filePath, source] of sources) {
    for (const text of exportedTypeTexts(filePath, source)) {
      pushTypeDeclaration(result, name, declared, text);
    }
  }
  pushTypeAliases(result, name, declared, await collectTypeAliases(dir));
  const packageImports = collectTypeImports(sources);
  if (packageImports.length) imports[name] = packageImports;
};

const collectTypeDeclarations = async (): Promise<{
  declarations: Record<string, string[]>;
  imports: Record<string, string[]>;
}> => {
  const declarations: Record<string, string[]> = {};
  const imports: Record<string, string[]> = {};
  for (const category of [...CATEGORIES, 'commons', 'hooks', 'functions']) {
    for (const dir of await packageDirs(category)) {
      await collectFromPackage(dir, declarations, imports);
    }
  }
  return { declarations, imports };
};

const aliases = await alias();
const { declarations: typeDeclarations, imports: typeImports } = await collectTypeDeclarations();
const typeLib = await collectTypeLib();
const devPackages = Object.fromEntries(
  Object.entries(aliases)
    .filter(([name]) => !name.endsWith('/style.css'))
    .map(([name, file]) => [name, `/@fs${file}`]),
);
devPackages['@uilo/kit'] = `/@fs${join(root, 'src', 'index.ts')}`;

const nav = {
  'en-US': [
    { text: 'Guide', link: '/guide/' },
    { text: 'Components', link: '/components/' },
    { text: 'Playground', link: '/playground' },
    { text: 'Changelog', link: '/changelog/' },
    { text: 'Test reports', link: '/reports/' },
  ],
  'zh-CN': [
    { text: '指南', link: '/zh-CN/guide/' },
    { text: '组件', link: '/zh-CN/components/' },
    { text: '演练场', link: '/zh-CN/playground' },
    { text: '更新日志', link: '/zh-CN/changelog/' },
    { text: '测试报告', link: '/zh-CN/reports/' },
  ],
};

const guideSidebar = {
  'en-US': [
    {
      text: 'Start',
      items: [
        { text: 'Overview', link: '/guide/' },
        { text: 'Installation', link: '/guide/installation' },
        { text: 'Quick start', link: '/guide/getting-started' },
        { text: 'Integrations', link: '/guide/integrations' },
      ],
    },
    {
      text: 'Foundations',
      items: [
        { text: 'Design principles', link: '/guide/design' },
        { text: 'Design tokens', link: '/guide/tokens' },
        { text: 'Themes', link: '/guide/theme' },
        { text: 'Dark mode', link: '/guide/dark-mode' },
        { text: 'Styles and imports', link: '/guide/usage' },
        { text: 'Layout and density', link: '/guide/layout' },
        { text: 'Icons and typography', link: '/guide/icons-typography' },
      ],
    },
    {
      text: 'Advanced',
      items: [
        { text: 'Configuration', link: '/guide/config' },
        { text: 'Internationalization', link: '/guide/i18n' },
        { text: 'Accessibility', link: '/guide/accessibility' },
        { text: 'Composition', link: '/guide/composition' },
        { text: 'Auto import', link: '/guide/auto-import' },
        { text: 'Versioning and migration', link: '/guide/versioning' },
      ],
    },
    {
      text: 'Resources',
      items: [
        { text: 'FAQ', link: '/guide/faq' },
        { text: 'Contributing', link: '/guide/contributing' },
      ],
    },
  ],
  'zh-CN': [
    {
      text: '开始',
      items: [
        { text: '总览', link: '/zh-CN/guide/' },
        { text: '安装', link: '/zh-CN/guide/installation' },
        { text: '快速开始', link: '/zh-CN/guide/getting-started' },
        { text: '框架集成', link: '/zh-CN/guide/integrations' },
      ],
    },
    {
      text: '基础',
      items: [
        { text: '设计原则', link: '/zh-CN/guide/design' },
        { text: 'Design tokens', link: '/zh-CN/guide/tokens' },
        { text: '主题定制', link: '/zh-CN/guide/theme' },
        { text: '暗黑模式', link: '/zh-CN/guide/dark-mode' },
        { text: '样式与导入', link: '/zh-CN/guide/usage' },
        { text: '布局与密度', link: '/zh-CN/guide/layout' },
        { text: '图标与排版', link: '/zh-CN/guide/icons-typography' },
      ],
    },
    {
      text: '进阶',
      items: [
        { text: '全局配置', link: '/zh-CN/guide/config' },
        { text: '国际化', link: '/zh-CN/guide/i18n' },
        { text: '可访问性', link: '/zh-CN/guide/accessibility' },
        { text: '组件组合', link: '/zh-CN/guide/composition' },
        { text: '按需与自动导入', link: '/zh-CN/guide/auto-import' },
        { text: '版本与兼容', link: '/zh-CN/guide/versioning' },
      ],
    },
    {
      text: '资源',
      items: [
        { text: '常见问题', link: '/zh-CN/guide/faq' },
        { text: '贡献与支持', link: '/zh-CN/guide/contributing' },
      ],
    },
  ],
};

export default defineConfig({
  title: 'Uilo Kit',
  description: 'Uilo component library: design tokens, composition and accessibility',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/brand/uilo-kit-favicon.svg' }],
    [
      'meta',
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
      },
    ],
    ['meta', { name: 'format-detection', content: 'telephone=no, email=no, address=no' }],
    ['meta', { name: 'text-scale', content: 'scale' }],
  ],
  srcExclude: ['agents/**', 'agents.local/**'],
  ignoreDeadLinks: [/^\/reports\//],
  markdown: {
    theme: shikiTheme,
    lineNumbers: false,
    config: (md) => {
      md.use(tableComponentPlugin);
      md.use(linkPlugin);
    },
  },
  themeConfig: {
    logo: {
      light: '/brand/uilo-kit-mark.svg',
      dark: '/brand/uilo-kit-mark-dark.svg',
      alt: 'Uilo Kit',
    },
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Search', buttonAriaLabel: 'Search' },
            },
          },
          'zh-CN': {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
            },
          },
        },
      },
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/UiloOrg/kit' }],
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      description: 'Uilo component library: design tokens, composition and accessibility',
      themeConfig: {
        nav: nav['en-US'],
        sidebar: {
          '/guide/': guideSidebar['en-US'],
          '/components/': sidebar['en-US'],
          '/changelog/': changelogSidebar['en-US'],
          '/reports/': reportSidebar('en'),
        },
        outline: { level: [2, 3], label: 'On this page' },
        darkModeSwitchLabel: 'Appearance',
        darkModeSwitchTitle: 'Switch to dark mode',
        lightModeSwitchTitle: 'Switch to light mode',
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Return to top',
        docFooter: { prev: 'Previous page', next: 'Next page' },
        lastUpdated: { text: 'Last updated' },
        editLink: {
          pattern: 'https://github.com/UiloOrg/kit/edit/main/docs/:path',
          text: 'Edit this page on GitHub',
        },
        footer: {
          message: 'Desktop component library built with Vue 3 and TypeScript.',
          copyright: '© 2026 UiloOrg',
        },
        notFound: {
          title: 'Page not found',
          quote:
            "But if you don't change your direction, and if you keep looking, you may end up where you are heading.",
          linkLabel: 'Go to home',
          linkText: 'Take me home',
        },
      },
    },
    'zh-CN': {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh-CN/',
      description: 'Uilo 基础组件库：设计 token、组件组合与可访问性',
      themeConfig: {
        nav: nav['zh-CN'],
        sidebar: {
          '/zh-CN/guide/': guideSidebar['zh-CN'],
          '/zh-CN/components/': sidebar['zh-CN'],
          '/zh-CN/changelog/': changelogSidebar['zh-CN'],
          '/zh-CN/reports/': reportSidebar('zh'),
        },
        outline: { level: [2, 3], label: '本页目录' },
        darkModeSwitchLabel: '外观',
        darkModeSwitchTitle: '切换到深色模式',
        lightModeSwitchTitle: '切换到浅色模式',
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '回到顶部',
        docFooter: { prev: '上一页', next: '下一页' },
        lastUpdated: { text: '最后更新于' },
        editLink: {
          pattern: 'https://github.com/UiloOrg/kit/edit/main/docs/:path',
          text: '在 GitHub 编辑此页',
        },
        footer: {
          message: '桌面端基础组件库，基于 Vue 3 与 TypeScript。',
          copyright: '© 2026 UiloOrg',
        },
        notFound: {
          title: '页面不存在',
          quote: '如果方向不变、继续寻找，你可能会回到出发的地方。',
          linkLabel: '返回首页',
          linkText: '回到首页',
        },
      },
    },
  },
  vite: {
    css: {
      postcss: {
        plugins: [
          postcssIsolateStyles({
            includeFiles: [/base\.css/, /vp-doc\.css/, /custom\.css/],
            exclude: [/^\.example/],
          }),
          mobileTouchMedia(),
        ],
      },
    },
    resolve: { alias: aliases },
    define: {
      __UILO_DEV_PACKAGES__: JSON.stringify(devPackages),
      __UILO_TYPE_DECLARATIONS__: JSON.stringify(typeDeclarations),
      __UILO_TYPE_IMPORTS__: JSON.stringify(typeImports),
      __UILO_LIB_FILES__: JSON.stringify(typeLib),
    },
    plugins: [replThemePlugin(), monacoNlsPlugin(), devNoCachePlugin()],
    optimizeDeps: { exclude: ['@vue/repl'] },
    server: {
      fs: { allow: [repoRoot] },
    },
    ssr: { noExternal: ['@vue/repl'] },
  },
});
