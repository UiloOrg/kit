import { defineUiloConfig } from '@uilo/config/docs';
import { aggregator } from '@uilo/config/rules';

const categories = {
  basic: { label: { 'zh-CN': '基础', 'en-US': 'Basic' }, order: 10 },
  form: { label: { 'zh-CN': '表单', 'en-US': 'Form' }, order: 20 },
  feedback: { label: { 'zh-CN': '反馈', 'en-US': 'Feedback' }, order: 30 },
  layout: { label: { 'zh-CN': '布局', 'en-US': 'Layout' }, order: 40 },
  navigation: { label: { 'zh-CN': '导航', 'en-US': 'Navigation' }, order: 50 },
  overlay: { label: { 'zh-CN': '浮层', 'en-US': 'Overlay' }, order: 60 },
  data: { label: { 'zh-CN': '数据', 'en-US': 'Data' }, order: 70 },
  commons: { label: { 'zh-CN': '通用', 'en-US': 'Commons' }, order: 80 },
  functions: { label: { 'zh-CN': '函数', 'en-US': 'Functions' }, order: 90 },
  hooks: { label: { 'zh-CN': '组合式函数', 'en-US': 'Hooks' }, order: 100 },
};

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
      sources: [
        { dir: 'packages/basic', group: 'basic' },
        { dir: 'packages/form', group: 'form' },
        { dir: 'packages/feedback', group: 'feedback' },
        { dir: 'packages/layout', group: 'layout' },
        { dir: 'packages/navigation', group: 'navigation' },
        { dir: 'packages/overlay', group: 'overlay' },
        { dir: 'packages/data', group: 'data' },
        { dir: 'packages/commons', group: 'commons' },
        { dir: 'packages/functions', group: 'functions' },
        { dir: 'packages/hooks', group: 'hooks' },
      ],
      routes: {
        component: 'components',
        library: 'components',
        cli: 'components',
        guide: 'components',
      },
      categories,
    },
  },
});
