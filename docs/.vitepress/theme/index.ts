import SharedTheme from '@uilo/docs-theme/theme';

import { uiloConfig } from '../../../packages/commons/config/src';
import '../../../packages/commons/style/src/style.css';
import ExampleBlock from '../components/ExampleBlock.vue';

import Layout from './UiloLayout.vue';
import './custom.css';

const syncTheme = (): void => {
  const dark = document.documentElement.classList.contains('dark');
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
};

if (typeof document !== 'undefined') {
  uiloConfig.set({ style: 'global' });
  syncTheme();
  new MutationObserver(syncTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
}

export default {
  ...SharedTheme,
  Layout,
  enhanceApp(context: Parameters<NonNullable<typeof SharedTheme.enhanceApp>>[0]) {
    SharedTheme.enhanceApp?.(context);
    context.app.component('ExampleBlock', ExampleBlock);
  },
};
