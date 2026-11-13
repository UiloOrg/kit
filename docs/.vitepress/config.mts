import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitepress';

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
    { text: '组件', link: '/components/' },
    { text: 'GitHub', link: 'https://github.com/UiloOrg/kit' },
  ],
  'en-US': [
    { text: 'Components', link: '/en/components/' },
    { text: 'GitHub', link: 'https://github.com/UiloOrg/kit' },
  ],
};

export default defineConfig({
  title: 'Uilo Kit',
  description: 'Uilo 基础组件库：对象访问、设计 token 与可访问性',
  srcExclude: ['agents/**', 'agents.local/**'],
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
    lineNumbers: true,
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
        sidebar: { '/components/': sidebar['zh-CN'] },
        outline: { level: [2, 3], label: '本页目录' },
        docFooter: { prev: '上一页', next: '下一页' },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        nav: nav['en-US'],
        sidebar: { '/en/components/': sidebar['en-US'] },
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous page', next: 'Next page' },
      },
    },
  },
  vite: {
    resolve: { alias: await alias() },
  },
});
