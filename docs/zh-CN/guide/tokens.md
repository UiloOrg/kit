# Design tokens

所有视觉值都是带 `--uilo-` 前缀的 CSS 变量。Token 分层管理，主题与品牌只改值，不动组件样式。

## 分层

| 层     | 用途                     | 示例                        |
| ------ | ------------------------ | --------------------------- |
| 原始层 | 原始值，组件不直接使用   | `--uilo-color-neutral-900`  |
| 语义层 | UI 角色，组件默认消费    | `--uilo-color-text-primary` |
| 组件层 | 局部覆盖，重复出现才新增 | `--uilo-button-bg-primary`  |

组件只消费语义层或组件层；原始层用于构建主题。

## 命名

`--uilo-<分类>-<角色>[-<状态>]`

| 分类 | 示例                                                 |
| ---- | ---------------------------------------------------- |
| 颜色 | `--uilo-color-text-secondary`                        |
| 间距 | `--uilo-space-4`                                     |
| 圆角 | `--uilo-radius-md`                                   |
| 边框 | `--uilo-border-width-hairline`                       |
| 对齐 | `--uilo-pixel-offset`                                |
| 控件 | `--uilo-control-height-md`                           |
| 字体 | `--uilo-font-size-body`、`--uilo-font-weight-medium` |
| 阴影 | `--uilo-shadow-sm`                                   |
| 动效 | `--uilo-duration-normal`、`--uilo-ease-out`          |

## 常用 token

| 角色     | Token                          |
| -------- | ------------------------------ |
| 主文本   | `--uilo-color-text-primary`    |
| 次要文本 | `--uilo-color-text-muted`      |
| 表面     | `--uilo-color-bg-surface`      |
| 抬升表面 | `--uilo-color-bg-raised`       |
| 默认边框 | `--uilo-color-border-default`  |
| 边框宽度 | `--uilo-border-width-hairline` |
| 像素对齐 | `--uilo-pixel-offset`          |
| 焦点环   | `--uilo-color-focus-ring`      |
| 强调色   | `--uilo-color-action-primary`  |
| 成功     | `--uilo-color-state-success`   |
| 危险     | `--uilo-color-state-danger`    |
| 控件高度 | `--uilo-control-height-md`     |

## 在 CSS 中使用

```css
.panel {
  padding: var(--uilo-space-4);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
}

.tabs__indicator {
  bottom: calc(-1 * var(--uilo-pixel-offset));
}
```

## 运行时覆盖

```ts
import { uiloConfig } from '@uilo/kit-config';

uiloConfig.set({
  tokens: {
    'color-action-primary': '#2563eb',
    'radius-md': '6px',
  },
});
```

把 `tokens` 传给子配置实例可限定作用范围，设为 `null` 可移除覆盖；声明式配置使用 Provider 的 `config.tokens`，见[主题定制](/zh-CN/guide/theme)。

## 局部主题

`data-theme` 可以挂在任意容器上，容器内的组件按该主题渲染，容器外不受影响，适合并排对比或局部区域：

```html
<section data-theme="dark">...</section>
```

## 触屏尺寸

触屏设备沿用同一套 token，只在 `pointer: coarse` 断点覆盖触控相关值。文档站设备预览通过 `html[data-uilo-touch]` 模拟同一状态，移动端示例无需改组件源码即可与真机一致。

| Token                         | 桌面   | 触屏              |
| ----------------------------- | ------ | ----------------- |
| `--uilo-control-height-touch` | `44px` | `44px`            |
| `--uilo-font-size-12`         | `12px` | `13px`            |
| `--uilo-font-size-13`         | `13px` | `14px`            |
| `--uilo-font-size-14`         | `14px` | `16px`            |
| `--uilo-font-size-input-sm`   | `12px` | `max(16px, 1rem)` |
| `--uilo-font-size-input-md`   | `13px` | `max(16px, 1rem)` |
| `--uilo-font-size-input-lg`   | `14px` | `max(16px, 1rem)` |

小字号在触屏提升一档；`16px` 及以上保持不变。布局保持 `px`，只有字号使用 `--uilo-font-unit`（`rem`）。

## 组件尺寸刻度

组件样式用 `--uilo-size-<n>` 承载内在尺寸，不再写死 px；刻度由 `--uilo-unit` 驱动：

- 桌面：`--uilo-unit: 1px`，`--uilo-size-20` 解析为 `20px`。
- 触屏：`--uilo-unit` 仍为 `1px`，`--uilo-size-20` 仍解析为 `20px`。
- 字号 token 用 `--uilo-font-unit: 0.0625rem`；布局 token（`space`、`size`、`icon-size`、`control-height`、`radius`、浮层/抽屉尺寸）保持 `px`，不随根字号缩放。

## 系统字号

组件库不覆盖根字号；应用壳按平台接入：

```html
<meta name="text-scale" content="scale" />
```

```css
html {
  font-size: 100%; /* 不写死 16px */
}

/* 仅 iOS Safari / WKWebView */
@supports (font: -apple-system-body) {
  html {
    font: -apple-system-body;
    font-family: system-ui, sans-serif;
  }
}
```

Android WebView 由宿主调用 `setTextZoom()`；不要与 `env(preferred-text-scale)` 同时使用。

```css
.u-badge {
  height: var(--uilo-size-20);
}
```

## 规则

- 业务组件不硬编码颜色、间距、圆角、阴影、边框与组件内在尺寸；使用 `--uilo-size-*` 或语义 token。
- 1px 位置微调统一用 `--uilo-pixel-offset`，不写字面量 `1px` / `-1px`。
- 覆盖语义层，不改原始层，不写组件内部选择器。
- 品牌主题写在 `[data-brand="..."]` 或使用 `config.set({ brand })`。
- 新增 token 必须同时提供浅色与深色映射。

完整 token 列表、说明与浅深色取值以 `@uilo/kit-tokens` 为准。
