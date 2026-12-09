# 常见问题

## 样式没有生效

组件样式随包入口自动注入：

```ts
import { UBadge } from '@uilo/kit-badge';
```

请确认从包名导入，而不是从 `src` 或内部路径导入；只有非标准构建流程才需要手动引入 `@uilo/kit-badge/style.css`。

## 语言包没有生效

- 安装配置实例（`app.use(createUiloConfig(...))`）或用 `UiloConfigProvider` 包裹子树；
- 切换语言时传完整语言包（`locale: enUS`）或只改 `localeName`；
- 显式 props（`clear-label`、`prev-label` 等）优先级高于语言包。

详见[国际化](/zh-CN/guide/i18n)。

## 全局 size 不生效

只有支持尺寸的组件会读取全局 `size`；组件显式传入的 `size` 优先。确认已安装配置实例且组件支持该尺寸集合。

## 浮层被父容器裁剪

Dialog、Drawer、Toast、Tooltip 等浮层默认挂载到自动维护的 overlay 根节点。若页面有特殊层级需求，通过 `overlayContainer` 指定挂载点，不要把浮层放进 `overflow: hidden` 的容器。

## 深色模式首屏闪烁

在应用脚本前内联设置主题：

```html
<script>
  const saved = localStorage.getItem('uilo-theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    saved === 'system' || !saved ? (dark ? 'dark' : 'light') : saved;
</script>
```

详见[主题定制](/zh-CN/guide/theme)。

## 演练场能用于生产吗

不能。演练场用于在线编辑与预览示例，编译与运行都在浏览器内完成，不替代生产构建与测试。

## 只安装一个组件可以吗

可以。每个组件独立成包，例如 `pnpm add @uilo/kit-badge`；聚合包 `@uilo/kit` 仅用于统一引入。

## 组件包版本不一致怎么办

把所有 `@uilo/kit-*` 与 `@uilo/kit` 对齐到同一版本后重新安装。版本混用会出现重复依赖、类型报错或样式重复注入。

## 自动导入不生效

先确认组件名与包的映射正确，再执行一次生产构建。未解析的组件只会在运行时失败；例外包请手动导入。详见[按需与自动导入](/zh-CN/guide/auto-import)。

## 支持 SSR 吗

支持。首屏主题用内联脚本写入 `data-theme`，服务端与客户端保持相同 `localeName`，浮层在 hydration 后挂载。详见[框架集成](/zh-CN/guide/integrations)。

## 如何反馈问题

请附版本、浏览器、复现步骤与最小示例，提交到 [GitHub Issues](https://github.com/UiloOrg/kit/issues)。
