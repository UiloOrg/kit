---
name: uilo-kit-zh-cn-kit-unit
description: "按当前响应式方案转换传入尺寸：布局输出 `calc(n * var(--uilo-unit))`（默认 1px），字号输出 `calc(n * var(--uilo-font-unit))`（默认 0.0625rem），不随触屏模式切换布局单位。"
---
# @uilo/kit-unit 响应式单位

- 包：`@uilo/kit-unit`
- 起始版本：0.1.2
- 文档：https://uiloorg.github.io/kit/zh-CN/components/kit-unit
- 分类：函数

按当前响应式方案转换传入尺寸：布局输出 `calc(n * var(--uilo-unit))`（默认 1px），字号输出 `calc(n * var(--uilo-font-unit))`（默认 0.0625rem），不随触屏模式切换布局单位。

## 安装

```bash
pnpm add @uilo/kit-unit
```

## 示例

```vue
<script setup lang="ts">
import { px, toFontUnit } from '@uilo/kit-unit';

const style = {
  width: px(320),
  padding: px(16),
};

const layout = px(320);
const font = toFontUnit(14);
</script>

<template>
  <div class="unit-demo" :style="style">
    <p class="unit-demo__title">px(320) → {{ px(320) }}</p>
    <p class="unit-demo__row">布局 {{ layout }}</p>
    <p class="unit-demo__row">字号 {{ font }}</p>
  </div>
</template>

<style scoped>
.unit-demo {
  box-sizing: border-box;
  max-width: 100%;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.unit-demo__title {
  margin: 0 0 var(--uilo-space-2);
  font-weight: var(--uilo-font-weight-semibold);
}

.unit-demo__row {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## 使用

```ts
import { px, toFontUnit } from '@uilo/kit-unit';

const style = { width: px(320), padding: px(16) };
const font = toFontUnit(14);
```

```html
<template>
  <div :style="{ width: px(320), padding: px(16) }">内容</div>
</template>
```

- 布局尺寸 `px(320)` 输出 `calc(320 * var(--uilo-unit))`，`--uilo-unit` 默认 1px，不随根字号或触屏缩放。
- 字号 `toFontUnit(14)` 输出 `calc(14 * var(--uilo-font-unit))`，跟随用户字体设置；组件样式优先用 `--uilo-font-*` token。
- 传入 `rootFontSize` 时 `toFontUnit()` 按该根字号输出 `rem`；`isMobileUnitMode()` 只用于交互行为判断，`data-uilo-mobile="off"` 可关闭。
- 只转换内联样式中的设计稿尺寸；组件样式仍使用 `--uilo-*` token，不使用本函数。
- ESLint `uilo/no-inline-px` 会拦截 `.vue` 中内联样式的非零 px，`0px`、token fallback 与组件 props 默认值除外。

## API

### 函数

#### `parsePx`

```ts
parsePx(value: DesignSize): number
```

把设计稿值解析为像素数。

| 参数    | 类型         | 默认值 | 说明 |
| ------- | ------------ | ------ | ---- |
| `value` | `DesignSize` | —      | —    |

**返回值**：`number`

#### `isMobileUnitMode`

```ts
isMobileUnitMode(): boolean
```

当前是否为触屏环境。
文档站预览通过 `html[data-uilo-touch]` 模拟触屏；`data-uilo-mobile="off"` 可显式关闭。
仅用于交互行为判断，不再参与布局单位换算。

**返回值**：`boolean`

#### `toUnit`

```ts
toUnit(value: DesignSize): string
```

布局尺寸转换为当前响应式方案的布局单位表达式。

**已废弃**：使用 `px()`；保留本函数仅为 0.x 迁移兼容。

| 参数    | 类型         | 默认值 | 说明           |
| ------- | ------------ | ------ | -------------- |
| `value` | `DesignSize` | —      | 设计稿像素值。 |

**返回值**：`string`

#### `px`

```ts
px(value: DesignSize): string
```

布局尺寸转换为 `calc(n * var(--uilo-unit))`。
`--uilo-unit` 默认 1px，只做布局设计单位，不随根字号或触屏模式缩放。

**示例**：

`<div :style="{ width: px(320), padding: px(16) }" />`

| 参数    | 类型         | 默认值 | 说明           |
| ------- | ------------ | ------ | -------------- |
| `value` | `DesignSize` | —      | 设计稿像素值。 |

**返回值**：`string`

#### `toFontUnit`

```ts
toFontUnit(value: DesignSize, options?: FontUnitOptions): string
```

字号转换为 `calc(n * var(--uilo-font-unit))`，跟随用户字体设置。
传入 `rootFontSize` 时按该根字号输出 `rem`；组件样式优先使用 `--uilo-font-*` token。

| 参数       | 类型              | 默认值 | 说明                      |
| ---------- | ----------------- | ------ | ------------------------- |
| `value`    | `DesignSize`      | —      | 设计稿像素值。            |
| `options?` | `FontUnitOptions` | `{}`   | 自定义根字号与 rem 精度。 |

**返回值**：`string`

### 类型定义

#### `DesignSize`

设计稿像素值，支持数字或带 `px` 的字符串。

```ts
number | `${number}px`;
```

#### `FontUnitOptions`

字号换算选项。

| 字段            | 类型     | 默认值 | 说明                                                             |
| --------------- | -------- | ------ | ---------------------------------------------------------------- |
| `rootFontSize?` | `number` | `—`    | 自定义根字号；传入时按 rem 换算，未传入时走 `--uilo-font-unit`。 |
| `precision?`    | `number` | `—`    | 自定义根字号分支的 rem 小数位，默认 4。                          |

#### `UnitOptions`

兼容旧签名；`mobile` 已不再影响布局单位。

| 字段      | 类型      | 默认值 | 说明 |
| --------- | --------- | ------ | ---- |
| `mobile?` | `boolean` | `—`    | —    |
