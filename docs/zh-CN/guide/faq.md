# 常见问题

## 样式没有生效

组件样式随包入口自动注入：

```ts
import { UBadge } from '@uilo/kit-badge';
```

请确认从包名导入，而不是从 `src` 或内部路径导入；只有非标准构建流程才需要手动引入 `@uilo/kit-badge/style.css`。

## 语言包没有生效

- 组件需要被 `UiloConfigProvider` 包裹；
- 切换语言时传完整语言包（`locale: enUS`）或只改 `localeName`；
- 显式 props（`clear-label`、`prev-label` 等）优先级高于语言包。

详见[国际化](/zh-CN/guide/i18n)。

## 全局 size 不生效

只有支持尺寸的组件会读取全局 `size`；组件显式传入的 `size` 优先。确认已注册 Provider 且组件支持该尺寸集合。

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

## 如何反馈问题

请附版本、浏览器、复现步骤与最小示例，提交到 [GitHub Issues](https://github.com/UiloOrg/kit/issues)。
