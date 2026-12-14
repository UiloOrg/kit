import { registerDocsComponents } from '@uilo/docs-theme/theme';
import DefaultTheme from 'vitepress/theme';

import { uiloConfig } from '../../../packages/commons/config/src';
import '../../../packages/commons/style/src/style.css';
import ContentTable from '../components/ContentTable.vue';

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
  extends: DefaultTheme,
  Layout,
  enhanceApp(context) {
    registerDocsComponents(context.app);
    context.app.component('ContentTable', ContentTable);
  },
};
