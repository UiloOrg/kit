import DefaultTheme from 'vitepress/theme';

import '../../../packages/commons/tokens/src/styles/tokens.css';
import ContentTable from '../components/ContentTable.vue';
import Layout from './UiloLayout.vue';
import './custom.css';

const syncTheme = (): void => {
  const dark = document.documentElement.classList.contains('dark');
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
};

if (typeof document !== 'undefined') {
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
    DefaultTheme.enhanceApp?.(context);
    context.app.component('ContentTable', ContentTable);
  },
};
