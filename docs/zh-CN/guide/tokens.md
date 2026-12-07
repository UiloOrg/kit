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
import { setTokens } from '@uilo/kit-tokens';

setTokens({
  'color-action-primary': '#2563eb',
  'radius-md': '6px',
});
```

传入根元素可限定作用范围，传 `null` 可移除覆盖。需要声明式配置时使用 Provider 的 `config.tokens`，见[主题定制](/zh-CN/guide/theme)。

## 局部主题

`data-theme` 可以挂在任意容器上，容器内的组件按该主题渲染，容器外不受影响，适合并排对比或局部区域：

```html
<section data-theme="dark">...</section>
```

## 触屏尺寸

触屏设备沿用同一套 token，只在 `pointer: coarse` 断点覆盖触控相关值。文档站设备预览通过 `html[data-uilo-touch]` 模拟同一状态，移动端示例无需改组件源码即可与真机一致。

| Token                         | 桌面   | 触屏      |
| ----------------------------- | ------ | --------- |
| `--uilo-control-height-touch` | `44px` | `2.75rem` |
| `--uilo-font-size-input-sm`   | `12px` | `1rem`    |
| `--uilo-font-size-input-md`   | `13px` | `1rem`    |
| `--uilo-font-size-input-lg`   | `14px` | `1rem`    |

## 组件尺寸刻度

组件样式用 `--uilo-size-<n>` 承载内在尺寸，不再写死 px；刻度由 `--uilo-unit` 驱动：

- 桌面：`--uilo-unit: 1px`，`--uilo-size-20` 解析为 `20px`。
- 触屏：`--uilo-unit: 0.0625rem`，`--uilo-size-20` 解析为 `1.25rem`。
- 语义长度 token（`space`、`font-size`、`icon-size`、`control-height`、`radius`、浮层/抽屉尺寸）同样基于该单位：桌面保持 `px`，触屏自动变为 `rem`。

```css
.u-badge {
  height: var(--uilo-size-20);
}
```

## 规则

- 业务组件不硬编码颜色、间距、圆角、阴影、边框与组件内在尺寸；使用 `--uilo-size-*` 或语义 token。
- 1px 位置微调统一用 `--uilo-pixel-offset`，不写字面量 `1px` / `-1px`。
- 覆盖语义层，不改原始层，不写组件内部选择器。
- 品牌主题写在 `[data-brand="..."]` 或使用 `setBrand`。
- 新增 token 必须同时提供浅色与深色映射。

完整 token 列表、说明与浅深色取值以 `@uilo/kit-tokens` 为准。
