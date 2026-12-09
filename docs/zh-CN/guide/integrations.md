# 框架集成

Uilo Kit 是框架无关的 Vue 3 代码：ESM 入口、包内样式、不需要构建插件。

## Vite

安装包后直接导入组件即可。Vite 会解析 ESM 导出并自动加载样式入口。

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <UButton variant="primary">安装</UButton>
</template>
```

## webpack 与 Rollup

包提供标准 ESM。确认解析器支持 `exports` 字段，且没有排除依赖中的 CSS。

## Nuxt

没有官方 Nuxt 模块。通过客户端插件注册 Provider，确保浮层与语言包在客户端可用：

```ts
// plugins/uilo.client.ts
import { createUiloConfig, zhCN } from '@uilo/kit-config';

export default defineNuxtPlugin((nuxtApp) => {
  const config = createUiloConfig({ locale: zhCN, localeName: 'zh-CN', size: 'md' });
  nuxtApp.vueApp.use(config);
});
```

主题初始化放进 head 内联脚本，避免首屏闪烁，见[暗黑模式](/zh-CN/guide/dark-mode)。

## Electron

渲染进程是安全上下文，Web Crypto 与 `localStorage` 可用。组件代码与 Web 构建完全一致。

- 浮层挂到应用根节点，默认托管容器已经够用。
- 主题偏好存在渲染进程；只有需要多窗口同步时才走主进程。
- 每个窗口使用相同的语言包。

## SSR

三条规则保证服务端渲染可预期：

1. 应用脚本执行前写入 `data-theme`。
2. 服务端与客户端使用相同的 `localeName`。
3. 不在模块顶层读取 `document` 或 `window`；浮层在 hydration 后挂载。

```html
<script>
  const saved = localStorage.getItem('uilo-theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    saved === 'system' || !saved ? (dark ? 'dark' : 'light') : saved;
</script>
```

## 下一步

- [安装](/zh-CN/guide/installation)
- [样式与导入](/zh-CN/guide/usage)
- [暗黑模式](/zh-CN/guide/dark-mode)
- [按需与自动导入](/zh-CN/guide/auto-import)
