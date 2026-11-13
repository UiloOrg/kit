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

## 更多

完整的 token 列表、`applyTokens` 与命名约定见 [@uilo/kit-tokens](/components/kit-tokens)。
