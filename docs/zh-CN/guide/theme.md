# 主题定制

Uilo 的视觉由 CSS 变量 `--uilo-*` 驱动，主题分为系统主题（浅/深）、品牌主题与局部覆盖三层。

## 深浅色

```ts
import { setTheme } from '@uilo/kit-tokens';

// 跟随系统，并记住用户选择
const dispose = setTheme('system', { persistKey: 'uilo-theme' });
// 固定深色
setTheme('dark');
// 取消系统监听
dispose();
```

首屏防闪烁可在应用脚本前内联设置：

```html
<script>
  const saved = localStorage.getItem('uilo-theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    saved === 'system' || !saved ? (dark ? 'dark' : 'light') : saved;
</script>
```

## 品牌主题

品牌只覆盖 semantic token，不改 primitive、不写组件选择器：

```css
[data-brand='acme'] {
  --uilo-color-action-primary: oklch(0.55 0.21 262);
  --uilo-color-action-primary-hover: oklch(0.5 0.21 262);
}
```

```ts
import { setBrand } from '@uilo/kit-tokens';

setBrand('acme');
```

## 局部覆盖

只影响某个容器时，直接在该容器上覆盖变量：

```css
.sidebar-accent {
  --uilo-color-action-primary: var(--uilo-color-blue-700);
}
```

## 逐项统一定制

运行时统一调整任意单个 token，键可写完整变量名或省略 `--uilo-` 前缀；值为 `null` 时移除覆盖：

```ts
import { setTokens } from '@uilo/kit-tokens';

setTokens({
  'color-action-primary': '#2563eb',
  'radius-md': '6px',
});

// 只影响某个容器
setTokens({ 'color-action-primary': '#0ea5e9' }, { root: panelElement });

// 移除覆盖
setTokens({ 'color-action-primary': null });
```

声明式统一配置通过 Provider 的 `config.tokens`：

```vue
<UiloConfigProvider :config="{ tokens: { 'color-action-primary': '#2563eb' } }">
  <App />
</UiloConfigProvider>
```

## 更多

完整的 token 列表（每个键的中文说明、浅色默认值与深色覆盖）、`applyTokens` / `setTokens` 与命名约定见 @uilo/kit-tokens 的 `docs/tokens.md`。

在 token 配置文件中挂载 JSON Schema，可获得逐键说明与补全：

```json
{
  "$schema": "./node_modules/@uilo/kit-tokens/schema/tokens.schema.json",
  "color-action-primary": "#2563eb"
}
```

## 延伸阅读

- [暗黑模式](/zh-CN/guide/dark-mode)
- [Design tokens](/zh-CN/guide/tokens)
- [布局与密度](/zh-CN/guide/layout)
