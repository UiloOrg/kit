import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import githubDark from '@shikijs/themes/github-dark';
import ts from 'typescript';
import { defineConfig, postcssIsolateStyles } from 'vitepress';

import { shikiTheme } from './shiki';
import sidebar from './sidebar.json' with { type: 'json' };

const root = fileURLToPath(new URL('../..', import.meta.url));
const repoRoot = fileURLToPath(new URL('../../../..', import.meta.url));
const packagesDir = join(root, 'packages');
const CATEGORIES = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];

const alias = async (): Promise<Record<string, string>> => {
  const pairs: [string, string][] = [];
  for (const category of [...CATEGORIES, 'commons', 'hooks']) {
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
      const pkg = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8')) as { name: string };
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

const collectTypeDeclarations = async (): Promise<Record<string, string[]>> => {
  const result: Record<string, string[]> = {};
  for (const category of [...CATEGORIES, 'commons', 'hooks']) {
    let entries;
    try {
      entries = await readdir(join(packagesDir, category), { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries.filter((item) => item.isDirectory())) {
      const dir = join(packagesDir, category, entry.name);
      const pkg = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8')) as { name: string };
      let files;
      try {
        files = await readdir(join(dir, 'src'));
      } catch {
        continue;
      }
      const sources: [string, string][] = [];
      for (const file of files.filter((name) => name.endsWith('.types.ts'))) {
        const filePath = join(dir, 'src', file);
        sources.push([filePath, await readFile(filePath, 'utf8')]);
      }
      if (sources.length === 0) {
        for (const file of files.filter((name) => name.endsWith('.vue'))) {
          const filePath = join(dir, 'src', file);
          for (const block of scriptBlocks(await readFile(filePath, 'utf8'))) {
            sources.push([`${filePath}.ts`, block]);
          }
        }
      }
      for (const [filePath, source] of sources) {
        const ast = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true);
        for (const statement of ast.statements) {
          if (!ts.isInterfaceDeclaration(statement) && !ts.isTypeAliasDeclaration(statement)) {
            continue;
          }
          const exported = statement.modifiers?.some(
            (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
          );
          if (!exported) continue;
          (result[pkg.name] ??= []).push(statement.getText(ast));
        }
      }
    }
  }
  return result;
};

const aliases = await alias();
const typeDeclarations = await collectTypeDeclarations();
const devPackages = Object.fromEntries(
  Object.entries(aliases)
    .filter(([name]) => !name.endsWith('/style.css'))
    .map(([name, file]) => [name, `/@fs${file}`]),
);
devPackages['@uilo/kit'] = `/@fs${join(root, 'src', 'index.ts')}`;

const nav = {
  'zh-CN': [
    { text: '指南', link: '/guide/' },
    { text: '组件', link: '/components/' },
    { text: '演练场', link: '/playground' },
    { text: '更新日志', link: '/guide/changelog' },
  ],
  'en-US': [
    { text: 'Guide', link: '/en/guide/' },
    { text: 'Components', link: '/en/components/' },
    { text: 'Playground', link: '/en/playground' },
    { text: 'Changelog', link: '/en/guide/changelog' },
  ],
};

const guideSidebar = {
  'zh-CN': [
    {
      text: '开始',
      items: [
        { text: '总览', link: '/guide/' },
        { text: '快速开始', link: '/guide/getting-started' },
      ],
    },
    {
      text: '基础',
      items: [
        { text: '设计原则', link: '/guide/design' },
        { text: '主题定制', link: '/guide/theme' },
        { text: '全局配置', link: '/guide/config' },
        { text: '国际化', link: '/guide/i18n' },
        { text: '按需加载', link: '/guide/usage' },
        { text: '可访问性', link: '/guide/accessibility' },
      ],
    },
    {
      text: '其他',
      items: [
        { text: '版本与兼容', link: '/guide/versioning' },
        { text: '常见问题', link: '/guide/faq' },
        { text: '更新日志', link: '/guide/changelog' },
        { text: '贡献与支持', link: '/guide/contributing' },
      ],
    },
  ],
  'en-US': [
    {
      text: 'Start',
      items: [
        { text: 'Overview', link: '/en/guide/' },
        { text: 'Getting started', link: '/en/guide/getting-started' },
      ],
    },
    {
      text: 'Fundamentals',
      items: [
        { text: 'Design principles', link: '/en/guide/design' },
        { text: 'Themes', link: '/en/guide/theme' },
        { text: 'Configuration', link: '/en/guide/config' },
        { text: 'Internationalization', link: '/en/guide/i18n' },
        { text: 'Imports and styles', link: '/en/guide/usage' },
        { text: 'Accessibility', link: '/en/guide/accessibility' },
      ],
    },
    {
      text: 'More',
      items: [
        { text: 'Versions', link: '/en/guide/versioning' },
        { text: 'FAQ', link: '/en/guide/faq' },
        { text: 'Changelog', link: '/en/guide/changelog' },
        { text: 'Contributing', link: '/en/guide/contributing' },
      ],
    },
  ],
};

export default defineConfig({
  title: 'Uilo Kit',
  description: 'Uilo 基础组件库：对象访问、设计 token 与可访问性',
  srcExclude: ['agents/**', 'agents.local/**'],
  markdown: {
    theme: shikiTheme,
    lineNumbers: false,
  },
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
            },
          },
          en: {
            translations: {
              button: { buttonText: 'Search', buttonAriaLabel: 'Search' },
            },
          },
        },
      },
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/UiloOrg/kit' }],
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: {
        nav: nav['zh-CN'],
        sidebar: {
          '/guide/': guideSidebar['zh-CN'],
          '/components/': sidebar['zh-CN'],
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
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        nav: nav['en-US'],
        sidebar: {
          '/en/guide/': guideSidebar['en-US'],
          '/en/components/': sidebar['en-US'],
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
  },
  vite: {
    css: {
      postcss: {
        plugins: [
          postcssIsolateStyles({
            includeFiles: [/base\.css/, /vp-doc\.css/, /custom\.css/],
            exclude: [/^\.example/],
          }),
        ],
      },
    },
    resolve: { alias: aliases },
    define: {
      __UILO_DEV_PACKAGES__: JSON.stringify(devPackages),
      __UILO_TYPE_DECLARATIONS__: JSON.stringify(typeDeclarations),
    },
    plugins: [replThemePlugin(), devNoCachePlugin()],
    optimizeDeps: { exclude: ['@vue/repl'] },
    server: {
      fs: { allow: [repoRoot] },
    },
    ssr: { noExternal: ['@vue/repl'] },
  },
});
