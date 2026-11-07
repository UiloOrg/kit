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
  for (const category of CATEGORIES) {
    let entries;
    try {
      entries = await readdir(join(packagesDir, category), { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries.filter((item) => item.isDirectory())) {
      const dir = join(packagesDir, category, entry.name);
      const pkg = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8')) as { name: string };
      pairs.push([pkg.name, join(dir, 'src', 'index.ts')]);
    }
  }
  return Object.fromEntries(pairs);
};

const nav = {
  'zh-CN': [
    { text: '组件', link: '/components/' },
    { text: 'GitHub', link: 'https://github.com/UiloOrg/ui' },
  ],
  'en-US': [
    { text: 'Components', link: '/en/components/' },
    { text: 'GitHub', link: 'https://github.com/UiloOrg/ui' },
  ],
};

export default defineConfig({
  title: 'Uilo base-vue',
  description: 'Uilo 平台基础组件库',
  srcExclude: ['agents/**', 'agents.local/**'],
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: {
        nav: nav['zh-CN'],
        sidebar: { '/components/': sidebar['zh-CN'] },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        nav: nav['en-US'],
        sidebar: { '/en/components/': sidebar['en-US'] },
      },
    },
  },
  vite: {
    resolve: { alias: await alias() },
  },
});
