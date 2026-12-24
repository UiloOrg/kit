import { defineUiloConfig } from '@uilo/config/docs';
import { aggregator } from '@uilo/config/rules';

import { KIT_CATEGORIES } from './categories.ts';

const themePage = {
  'zh-CN': {
    title: '定制主题',
    lead: '实时调整设计变量，导出为 JSON 后可在应用中复用。',
    overview: '组件总览',
    sections: [
      {
        title: '设计变量（Tokens）',
        body: 'Uilo 的视觉由 CSS 变量 `--uilo-*` 驱动，分为 Primitive、Semantic、Component 三层。组件只消费 Semantic 与 Component，Primitive 不直接出现在组件样式中；新增变量必须在 `tokens.css` 声明，并同时补浅色与深色映射。',
        code: [
          {
            lang: 'css',
            text: '--uilo-color-action-primary: var(--uilo-color-brand-700);\n--uilo-color-action-subtle-fg: var(--uilo-color-brand-800);',
          },
        ],
        note: '命名统一为 `--uilo-类别-角色`；颜色使用 OKLCH，语义层只引用 primitive。',
      },
      {
        title: '引入与使用',
        body: '在应用入口引入一次 `@uilo/kit-tokens/style.css`；组件与页面只消费变量，不硬编码颜色、间距、字号。',
        code: [
          {
            lang: 'css',
            text: '.panel {\n  padding: var(--uilo-space-4);\n  color: var(--uilo-color-text-primary);\n  background: var(--uilo-color-bg-surface);\n  border-radius: var(--uilo-radius-lg);\n}',
          },
        ],
      },
      {
        title: '深浅色',
        body: '通过 `uiloConfig.set({ theme })` 切换系统、浅色或深色；创建实例时传 `persistThemeKey` 可记住用户选择，`system` 模式会监听系统变化。',
        code: [
          {
            lang: 'ts',
            text: "import { uiloConfig } from '@uilo/kit-config';\n\nuiloConfig.set({ theme: 'system' });\nuiloConfig.set({ theme: 'dark' });",
          },
        ],
        note: '首屏防闪烁：在应用脚本前根据 `localStorage` 与 `prefers-color-scheme` 写入 `data-theme`。',
      },
      {
        title: '品牌主题',
        body: '品牌只覆盖 semantic token，不改 primitive，也不写组件选择器。',
        code: [
          {
            lang: 'css',
            text: "[data-brand='acme'] {\n  --uilo-color-action-primary: oklch(0.55 0.21 262);\n}",
          },
          {
            lang: 'ts',
            text: "import { uiloConfig } from '@uilo/kit-config';\n\nuiloConfig.set({ brand: 'acme' });",
          },
        ],
      },
      {
        title: '品牌与操作色的关联',
        body: '品牌色是源，下游只有操作色。浅色操作色 `action-primary` / `hover` / `pressed` 取 `brand-700` / `800` / `900`，`action-subtle-fg` 取 `brand-800`；深色取 `brand-400` / `300` / `200`。信息色属于状态语义，默认独立（`brandInfo: none`），不随品牌变化；产品明确要求跟随时才改为 `down`，并保持色相与品牌至少相差 10°。成功 / 警告 / 危险状态色不跟随品牌。',
        note: '联动关系由项目配置文件 `docs/.vitepress/components/theme-customizer/relations.ts` 决定，面板只按配置提示与填充，不向用户开放配置。改品牌后操作色控件显示有效值；已有显式覆盖时先确认，再清除或更新该覆盖。',
      },
      {
        title: '局部覆盖',
        body: '只影响某个容器时，直接在该容器上覆盖变量，子树内的组件自动生效。',
        code: [
          {
            lang: 'css',
            text: '.sidebar-accent {\n  --uilo-color-action-primary: var(--uilo-color-blue-700);\n}',
          },
        ],
      },
      {
        title: '完整变量列表',
        body: '右侧面板就是完整的 token 列表，可直接可视化调整并导出；逐键说明、浅色默认值、深色覆盖与 JSON Schema 见 `@uilo/kit-tokens` 的 [`docs/tokens.md`](https://github.com/UiloOrg/kit-tokens/blob/main/docs/tokens.md)。',
        note: '导入配置使用导出的 JSON，或先 `uiloConfig.reset()` 再 `uiloConfig.set({ tokens: payload.tokens })`。',
      },
      {
        title: '如何定制主题',
        body: '点击页面右侧的「定制主题」浮动按钮展开面板，逐项修改设计变量；所有改动会立即写入文档站根元素，组件与页面同步更新。联动关系由项目配置文件决定，面板按配置提示与填充；代码中使用 `uiloConfig.set({ tokens })` 统一覆盖：',
        code: [
          {
            lang: 'ts',
            text: "import { uiloConfig } from '@uilo/kit-config';\n\nuiloConfig.set({\n  tokens: {\n    'color-action-primary': '#7c3aed',\n    'radius-md': '10px',\n  },\n});",
          },
        ],
        note: '键名可省略 `--uilo-` 前缀；需要成对恢复的临时覆盖用 `createUiloConfig({ tokens: ... })` 并在结束时 `dispose()`；深浅色切换用 `uiloConfig.set({ theme })`。',
      },
      {
        title: '如何导入主题配置',
        body: '在面板中点击「导入配置」选择导出的 JSON，即可恢复整套变量；也可以读取文件后重置并写入 tokens：',
        code: [
          {
            lang: 'ts',
            text: "import theme from './uilo-theme.json';\n\nuiloConfig.reset();\nuiloConfig.set({ tokens: theme.tokens });",
          },
        ],
        note: '导出文件结构为 `{ "version": 1, "tokens": { "--uilo-color-brand-600": "#7c3aed" } }`，导入同时接受扁平的变量映射。',
      },
    ],
  },
  'en-US': {
    title: 'Theme customization',
    lead: 'Adjust design tokens live, then export a JSON config to reuse in your app.',
    overview: 'All components',
    sections: [
      {
        title: 'Design tokens',
        body: 'Visuals are driven by CSS variables (`--uilo-*`) in three layers: Primitive, Semantic and Component. Components consume Semantic and Component tokens only; Primitive tokens never appear in component styles. New tokens must be declared in `tokens.css` with both light and dark mappings.',
        code: [
          {
            lang: 'css',
            text: '--uilo-color-action-primary: var(--uilo-color-brand-700);\n--uilo-color-action-subtle-fg: var(--uilo-color-brand-800);',
          },
        ],
        note: 'Names follow `--uilo-category-role`. Colors use OKLCH and semantic tokens only reference primitives.',
      },
      {
        title: 'Install and use',
        body: 'Import `@uilo/kit-tokens/style.css` once at the app entry; components and pages consume variables only, never hard-coded colors, spacing or font sizes.',
        code: [
          {
            lang: 'css',
            text: '.panel {\n  padding: var(--uilo-space-4);\n  color: var(--uilo-color-text-primary);\n  background: var(--uilo-color-bg-surface);\n  border-radius: var(--uilo-radius-lg);\n}',
          },
        ],
      },
      {
        title: 'Light and dark',
        body: 'Use `uiloConfig.set({ theme })` to follow the system, force light or dark; pass `persistThemeKey` when creating the instance to persist the choice, and `system` mode listens for system changes.',
        code: [
          {
            lang: 'ts',
            text: "import { uiloConfig } from '@uilo/kit-config';\n\nuiloConfig.set({ theme: 'system' });\nuiloConfig.set({ theme: 'dark' });",
          },
        ],
        note: 'Avoid the first-paint flash by writing `data-theme` before the app script using `localStorage` and `prefers-color-scheme`.',
      },
      {
        title: 'Brand themes',
        body: 'Brands override semantic tokens only; never touch primitives or component selectors.',
        code: [
          {
            lang: 'css',
            text: "[data-brand='acme'] {\n  --uilo-color-action-primary: oklch(0.55 0.21 262);\n}",
          },
          {
            lang: 'ts',
            text: "import { uiloConfig } from '@uilo/kit-config';\n\nuiloConfig.set({ brand: 'acme' });",
          },
        ],
      },
      {
        title: 'Brand and action colors',
        body: 'The brand scale is the source and has one downstream target: action colors. Light action colors `action-primary` / `hover` / `pressed` use `brand-700` / `800` / `900`, and `action-subtle-fg` uses `brand-800`; dark mode uses `brand-400` / `300` / `200`. Info colors are independent state colors (`brandInfo: none`) and do not follow the brand; enable `down` only when a product requires it, keeping at least a 10° hue offset. Success / warning / danger states never follow the brand.',
        note: 'Relations live in the project-level configuration at `docs/.vitepress/components/theme-customizer/relations.ts`; the panel follows them and does not expose user configuration. After a brand edit, action controls show the effective value; confirm before clearing or updating an explicit override.',
      },
      {
        title: 'Scoped overrides',
        body: 'Override variables on a container to affect only that subtree; components inside pick the values up automatically.',
        code: [
          {
            lang: 'css',
            text: '.sidebar-accent {\n  --uilo-color-action-primary: var(--uilo-color-blue-700);\n}',
          },
        ],
      },
      {
        title: 'Full token list',
        body: 'The right-side panel is the full token list and can be adjusted visually and exported. Per-key descriptions, light defaults, dark overrides and the JSON Schema live in [`docs/tokens.md`](https://github.com/UiloOrg/kit-tokens/blob/main/docs/tokens.md) in `@uilo/kit-tokens`.',
        note: 'Import a config from the exported JSON, or call `uiloConfig.reset()` then `uiloConfig.set({ tokens: payload.tokens })` in code.',
      },
      {
        title: 'How to customize',
        body: 'Open the panel with the “Customize theme” floating button on the right, then edit tokens one by one. Every change is written to the docs root element, so components and pages update instantly. Relations come from project configuration and the panel follows them. Override tokens in code with `uiloConfig.set({ tokens })`:',
        code: [
          {
            lang: 'ts',
            text: "import { uiloConfig } from '@uilo/kit-config';\n\nuiloConfig.set({\n  tokens: {\n    'color-action-primary': '#7c3aed',\n    'radius-md': '10px',\n  },\n});",
          },
        ],
        note: 'Keys may omit the `--uilo-` prefix. Use `createUiloConfig({ tokens: ... })` and call `dispose()` for paired temporary overrides; use `uiloConfig.set({ theme })` for light or dark mode.',
      },
      {
        title: 'How to import a theme',
        body: 'Click “Import” in the panel and choose an exported JSON file to restore every token; you can also read the file, reset, and write the tokens:',
        code: [
          {
            lang: 'ts',
            text: "import theme from './uilo-theme.json';\n\nuiloConfig.reset();\nuiloConfig.set({ tokens: theme.tokens });",
          },
        ],
        note: 'The export shape is `{ "version": 1, "tokens": { "--uilo-color-brand-600": "#7c3aed" } }`. A flat token map is accepted on import too.',
      },
    ],
  },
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
      summary: {
        'zh-CN': 'Uilo 前端组件与能力库：覆盖组件、函数与组合式函数。',
        'en-US':
          'Uilo Kit component and capability library: components, functions and composables.',
      },
      whenToUse: {
        'zh-CN': '在使用 @uilo/kit 构建或修改页面、表单、表格、弹窗、导航与样式时使用。',
        'en-US':
          'Use when building or editing pages, forms, tables, dialogs, navigation or styles in a project that uses @uilo/kit.',
      },
    },
    site: {
      siteId: 'kit',
      components: 'theme',
      readmes: true,
      input: {
        entries: KIT_CATEGORIES.map((category) => ({
          dir: `${category.dir}/*`,
          group: category.id,
        })),
      },
      output: { root: 'docs' },
      routes: {
        component: 'components',
        library: 'components',
        cli: 'components',
        guide: 'components',
      },
      llms: {
        sections: [
          {
            title: { 'zh-CN': 'Agent 接入', 'en-US': 'Agent setup' },
            links: [
              {
                title: {
                  'zh-CN': 'AI 组件库 Skill 接入说明',
                  'en-US': 'AI agent skill setup guide',
                },
                url: '/guide/agent-skill',
                description: {
                  'zh-CN': '组件库 skill 的安装、接入、兜底与验收。',
                  'en-US':
                    'Installation, integration, fallbacks and verification for the component-library skill.',
                },
              },
              {
                title: {
                  'zh-CN': 'AI 组件库 Skill 原始 Markdown',
                  'en-US': 'AI agent skill raw Markdown',
                },
                url: '/guide/agent-skill.md',
                description: {
                  'zh-CN': '供代理直接读取的页面原文。',
                  'en-US': 'Self-contained page text for coding agents.',
                },
              },
            ],
          },
        ],
      },
      overview: {
        style: 'gallery',
        intro: {
          'zh-CN': '个基础组件，均来自 `@uilo/kit` 下的独立子项目。',
          'en-US': 'base components, each shipped as an independent subproject under `@uilo/kit`.',
        },
      },
      themePage,
      categories: Object.fromEntries(
        KIT_CATEGORIES.map((category) => [
          category.id,
          { label: category.label, order: category.order },
        ]),
      ),
    },
  },
});
