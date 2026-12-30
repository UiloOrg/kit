import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [vue()],
  optimizeDeps: {
    include: ['@vue/test-utils', 'vue', 'vue-router'],
  },
  test: {
    include: ['packages/*/*/tests/**/*.test.ts', 'tests/**/*.test.ts'],
    fileParallelism: false,
    browser: {
      enabled: true,
      provider: 'playwright',
      name: 'chromium',
      headless: true,
      fileParallelism: false,
      screenshotFailures: false,
      providerOptions: {
        launch: { channel: 'chromium' },
      },
    },
    server: {
      deps: {
        inline: [/@uilo\/kit-/],
      },
    },
  },
});
