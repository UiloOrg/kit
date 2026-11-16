import config from '@uilo/lint-config/eslint';

export default [
  ...config,
  {
    ignores: [
      'packages/core/**',
      'packages/icons/**',
      'packages/business/**',
      'packages/utils/**',
      'packages/*/dist/**',
      'docs/.vitepress/cache/**',
      'docs/.vitepress/dist/**',
      'docs/.vitepress/playground/meta.ts',
    ],
  },
];
