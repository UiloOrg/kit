import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitepress';

import { shikiTheme } from './shiki';
import sidebar from './sidebar.json' with { type: 'json' };

const root = fileURLToPath(new URL('../..', import.meta.url));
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
      pairs.push([pkg.name, entryFile]);
    }
  }
  return Object.fromEntries(pairs);
};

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
      },
    },
  },
  vite: {
    resolve: { alias: await alias() },
  },
});
