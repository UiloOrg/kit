# @uilo/kit-tokens

Uilo 的 design tokens：颜色、间距、字号、圆角、阴影与主题变量，统一以 CSS 自定义属性 `--uilo-*` 暴露。

## 安装

```bash
pnpm add @uilo/kit-tokens
```

## 使用

在应用入口引入一次：

```ts
import '@uilo/kit-tokens/style.css';
```

组件与页面只消费变量，不硬编码颜色、间距、字号：

```css
.panel {
  padding: var(--uilo-space-4);
  color: var(--uilo-color-text-primary);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
}
```

## 自定义主题

### 深浅色与系统跟随

运行时用 `setTheme` 写入 `data-theme`；`system` 会跟随系统并在系统切换时自动更新：

```ts
import { setTheme } from '@uilo/kit-tokens';

const dispose = setTheme('system', { persistKey: 'uilo-theme' });
// 用户选择固定主题
setTheme('dark');
// 组件卸载时停止监听
dispose();
```

首屏防闪烁：在应用脚本之前内联设置主题，避免加载后再切换：

```html
<script>
  const saved = localStorage.getItem('uilo-theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    saved === 'system' || !saved ? (dark ? 'dark' : 'light') : saved;
</script>
```

### 品牌主题

品牌只覆盖 semantic token，不改 primitive、不写组件选择器：

```css
[data-brand='acme'] {
  --uilo-color-action-primary: oklch(0.55 0.21 262);
  --uilo-color-action-primary-hover: oklch(0.5 0.21 262);
  --uilo-color-action-primary-pressed: oklch(0.45 0.21 262);
}
```

```ts
import { setBrand } from '@uilo/kit-tokens';

setBrand('acme');
setBrand(null); // 恢复默认
```

### 局部覆盖

只影响某个容器时，直接在该容器上覆盖变量，无需新增主题：

```css
.sidebar-accent {
  --uilo-color-action-primary: var(--uilo-color-blue-700);
}
```

需要在 JS 中临时覆盖时用 `applyTokens`，返回恢复函数：

```ts
import { applyTokens } from '@uilo/kit-tokens';

const restore = applyTokens({
  'color-action-primary': 'oklch(0.5 0.2 260)',
  'radius-lg': '10px',
});
restore();
```

键名可写完整变量（`--uilo-*`），也可省略 `--uilo-` 前缀。

### 约定

- 只放原子变量与主题映射，不放组件样式或布局。
- 新增变量先补语义层，再补 light/dark 映射。
- 变量命名统一 `--uilo-<类别>-<语义>`，例如 `--uilo-color-bg-surface`。
- 品牌与局部覆盖都只覆盖 semantic token，不修改 primitive。
- 每个主题 × 品牌组合都要验证对比度与切换无位移。
