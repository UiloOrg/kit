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

主题切换：

```html
<html data-theme="dark">
  <!-- 或 light / system 由应用监听系统偏好后设置 -->
</html>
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

## 约定

- 只放原子变量与主题映射，不放组件样式或布局。
- 新增变量先补语义层，再补 light/dark 映射。
- 变量命名统一 `--uilo-<类别>-<语义>`，例如 `--uilo-color-bg-surface`。
