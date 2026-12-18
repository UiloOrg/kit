import { defineUiloConfig } from '@uilo/config/docs';
import { aggregator } from '@uilo/config/rules';

import { KIT_CATEGORIES } from './categories.ts';

export default defineUiloConfig({
  rules: aggregator,
  docs: {
    package: {
      kind: 'guide',
      name: '@uilo/kit',
      slug: 'kit',
      siteId: 'kit',
      sitePath: '/',
      category: { 'zh-CN': '组件库', 'en-US': 'UI Kit' },
      since: '0.2.1',
    },
    site: {
      siteId: 'kit',
      outDir: 'docs',
      sources: KIT_CATEGORIES.map((category) => ({ dir: category.dir, group: category.id })),
      routes: {
        component: 'components',
        library: 'components',
        cli: 'components',
        guide: 'components',
      },
      categories: Object.fromEntries(
        KIT_CATEGORIES.map((category) => [
          category.id,
          { label: category.label, order: category.order },
        ]),
      ),
    },
  },
});
