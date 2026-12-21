---
name: uilo-kit-zh-cn-kit-tokens
description: "Uilo 的 design tokens：颜色、间距、字号、圆角、阴影与主题变量，统一以 CSS 自定义属性 `--uilo-*` 暴露。"
---
# @uilo/kit-tokens 设计变量

- 包：`@uilo/kit-tokens`
- 起始版本：0.1.4
- 文档：https://uiloorg.github.io/kit/zh-CN/components/kit-tokens
- 分类：通用

Uilo design tokens：颜色、间距、字体、圆角、阴影与主题变量，以 `--uilo-*` CSS 自定义属性导出。

## 安装

```bash
pnpm add @uilo/kit-tokens
```

## 使用

```ts
import '@uilo/kit-tokens/style.css';
```

组件与页面只消费变量，不硬编码颜色、间距与字号。

## API

### 函数

#### `getSystemTheme`

```ts
getSystemTheme(): ResolvedTheme
```

读取系统当前深浅色。

**返回值**：`ResolvedTheme`

#### `resolveTheme`

```ts
resolveTheme(preference: ThemePreference): ResolvedTheme
```

把偏好解析成实际主题。

| 参数         | 类型              | 默认值 | 说明 |
| ------------ | ----------------- | ------ | ---- |
| `preference` | `ThemePreference` | —      | —    |

**返回值**：`ResolvedTheme`

#### `setTheme`

```ts
setTheme(preference: ThemePreference, options?: SetThemeOptions): (() => void)
```

应用主题偏好：写入 `data-theme` 与 `data-theme-preference`。
`system` 模式下监听系统变化，返回取消监听的函数。

| 参数         | 类型              | 默认值 | 说明 |
| ------------ | ----------------- | ------ | ---- |
| `preference` | `ThemePreference` | —      | —    |
| `options?`   | `SetThemeOptions` | `{}`   | —    |

**返回值**：`(() => void)`

#### `getTheme`

```ts
getTheme(root?: HTMLElement): ResolvedTheme
```

读取当前实际主题。

| 参数    | 类型          | 默认值 | 说明 |
| ------- | ------------- | ------ | ---- |
| `root?` | `HTMLElement` | —      | —    |

**返回值**：`ResolvedTheme`

#### `setBrand`

```ts
setBrand(brand: string | null, root?: HTMLElement): void
```

切换品牌主题：写入 `data-brand`，`null` 恢复默认。

| 参数    | 类型             | 默认值 | 说明 |
| ------- | ---------------- | ------ | ---- |
| `brand` | `string \| null` | —      | —    |
| `root?` | `HTMLElement`    | —      | —    |

**返回值**：`void`

#### `setTokens`

```ts
setTokens(tokens: SetTokenOverrides, options?: SetTokensOptions): void
```

| 参数       | 类型                | 默认值 | 说明 |
| ---------- | ------------------- | ------ | ---- |
| `tokens`   | `SetTokenOverrides` | —      | —    |
| `options?` | `SetTokensOptions`  | `{}`   | —    |

**返回值**：`void`

#### `applyTokens`

```ts
applyTokens(tokens: TokenOverrides, root?: HTMLElement): (() => void)
```

| 参数     | 类型             | 默认值 | 说明 |
| -------- | ---------------- | ------ | ---- |
| `tokens` | `TokenOverrides` | —      | —    |
| `root?`  | `HTMLElement`    | —      | —    |

**返回值**：`(() => void)`

### 变量

| 变量           | 类型      | 值     | 说明 |
| -------------- | --------- | ------ | ---- |
| `Z_LAYER_BASE` | `unknown` | —      | —    |
| `Z_LAYER_SIZE` | `number`  | `1000` | —    |

### 类型定义

#### `ThemePreference`

主题偏好：跟随系统或固定深浅色。

```ts
'light' | 'dark' | 'system';
```

#### `ResolvedTheme`

解析后的实际主题。

```ts
'light' | 'dark';
```

#### `SetThemeOptions`

| 字段          | 类型                             | 默认值 | 说明                                        |
| ------------- | -------------------------------- | ------ | ------------------------------------------- |
| `root?`       | `HTMLElement`                    | `—`    | 承载 `data-theme` 的根元素，默认 `<html>`。 |
| `onChange?`   | `(theme: ResolvedTheme) => void` | `—`    | 主题解析后回调，便于同步应用自身状态。      |
| `persistKey?` | `string`                         | `—`    | 传入时把偏好写入 localStorage。             |

#### `TokenOverrides`

便捷覆盖 token：键可写完整变量名（`--uilo-color-action-primary`）或省略前缀（`color-action-primary`）。
返回恢复函数，适合局部或品牌覆盖。

```ts
(Partial<Record<TokenKey, string>>) & (Record<string, string | undefined>);
```

#### `SetTokenOverrides`

setTokens 的覆盖对象；值为 null 时移除覆盖。

```ts
(Partial<Record<TokenKey, string | null>>) & (Record<string, string | null | undefined>);
```

#### `SetTokensOptions`

统一 token 定制选项。

| 字段     | 类型          | 默认值 | 说明                                                 |
| -------- | ------------- | ------ | ---------------------------------------------------- |
| `root?`  | `HTMLElement` | `—`    | 覆盖目标；默认 `document.documentElement`。          |
| `reset?` | `boolean`     | `—`    | 为 true 时先清除该目标上已有的 `--uilo-*` 内联覆盖。 |

#### `TokenName`

```ts
| '--uilo-app-aside-collapsed-width'
  | '--uilo-app-aside-width'
  | '--uilo-app-footer-height'
  | '--uilo-app-header-height'
  | '--uilo-border-width-hairline'
  | '--uilo-border-width-heavy'
  | '--uilo-border-width-medium'
  | '--uilo-border-width-strong'
  | '--uilo-color-action-primary'
  | '--uilo-color-action-primary-fg'
  | '--uilo-color-action-primary-hover'
  | '--uilo-color-action-primary-pressed'
  | '--uilo-color-action-subtle'
  | '--uilo-color-action-subtle-fg'
  | '--uilo-color-amber-100'
  | '--uilo-color-amber-300'
  | '--uilo-color-amber-400'
  | '--uilo-color-amber-500'
  | '--uilo-color-amber-600'
  | '--uilo-color-amber-700'
  | '--uilo-color-amber-900'
  | '--uilo-color-bg-accent'
  | '--uilo-color-bg-canvas'
  | '--uilo-color-bg-overlay'
  | '--uilo-color-bg-raised'
  | '--uilo-color-bg-skeleton'
  | '--uilo-color-bg-skeleton-highlight'
  | '--uilo-color-bg-subtle'
  | '--uilo-color-bg-surface'
  | '--uilo-color-black'
  | '--uilo-color-blue-100'
  | '--uilo-color-blue-200'
  | '--uilo-color-blue-300'
  | '--uilo-color-blue-400'
  | '--uilo-color-blue-600'
  | '--uilo-color-blue-700'
  | '--uilo-color-blue-900'
  | '--uilo-color-border-default'
  | '--uilo-color-border-input'
  | '--uilo-color-border-strong'
  | '--uilo-color-border-subtle'
  | '--uilo-color-brand-100'
  | '--uilo-color-brand-200'
  | '--uilo-color-brand-300'
  | '--uilo-color-brand-400'
  | '--uilo-color-brand-500'
  | '--uilo-color-brand-600'
  | '--uilo-color-brand-700'
  | '--uilo-color-brand-800'
  | '--uilo-color-brand-900'
  | '--uilo-color-code-bg'
  | '--uilo-color-focus-ring'
  | '--uilo-color-green-100'
  | '--uilo-color-green-300'
  | '--uilo-color-green-400'
  | '--uilo-color-green-500'
  | '--uilo-color-green-600'
  | '--uilo-color-green-700'
  | '--uilo-color-green-900'
  | '--uilo-color-media-arrow-bg'
  | '--uilo-color-media-backdrop'
  | '--uilo-color-media-control-bg'
  | '--uilo-color-media-control-bg-hover'
  | '--uilo-color-media-control-border'
  | '--uilo-color-media-control-border-hover'
  | '--uilo-color-media-fg'
  | '--uilo-color-media-fg-muted'
  | '--uilo-color-media-toolbar-bg'
  | '--uilo-color-neutral-100'
  | '--uilo-color-neutral-200'
  | '--uilo-color-neutral-300'
  | '--uilo-color-neutral-400'
  | '--uilo-color-neutral-50'
  | '--uilo-color-neutral-500'
  | '--uilo-color-neutral-600'
  | '--uilo-color-neutral-700'
  | '--uilo-color-neutral-800'
  | '--uilo-color-neutral-900'
  | '--uilo-color-neutral-950'
  | '--uilo-color-red-100'
  | '--uilo-color-red-300'
  | '--uilo-color-red-400'
  | '--uilo-color-red-500'
  | '--uilo-color-red-600'
  | '--uilo-color-red-700'
  | '--uilo-color-red-900'
  | '--uilo-color-scrollbar-thumb'
  | '--uilo-color-scrollbar-thumb-hover'
  | '--uilo-color-scrollbar-track'
  | '--uilo-color-state-danger'
  | '--uilo-color-state-danger-bg'
  | '--uilo-color-state-danger-fg'
  | '--uilo-color-state-info'
  | '--uilo-color-state-info-bg'
  | '--uilo-color-state-info-fg'
  | '--uilo-color-state-success'
  | '--uilo-color-state-success-bg'
  | '--uilo-color-state-success-fg'
  | '--uilo-color-state-warning'
  | '--uilo-color-state-warning-bg'
  | '--uilo-color-state-warning-fg'
  | '--uilo-color-text-disabled'
  | '--uilo-color-text-inverse'
  | '--uilo-color-text-muted'
  | '--uilo-color-text-primary'
  | '--uilo-color-text-secondary'
  | '--uilo-color-white'
  | '--uilo-control-height-lg'
  | '--uilo-control-height-md'
  | '--uilo-control-height-sm'
  | '--uilo-control-height-touch'
  | '--uilo-control-height-touch-min'
  | '--uilo-drawer-height-lg'
  | '--uilo-drawer-height-md'
  | '--uilo-drawer-height-sm'
  | '--uilo-drawer-width-lg'
  | '--uilo-drawer-width-md'
  | '--uilo-drawer-width-sm'
  | '--uilo-duration-fast'
  | '--uilo-duration-normal'
  | '--uilo-duration-slow'
  | '--uilo-ease-out'
  | '--uilo-focus-ring-offset'
  | '--uilo-focus-ring-width'
  | '--uilo-font-mono'
  | '--uilo-font-sans'
  | '--uilo-font-size-12'
  | '--uilo-font-size-13'
  | '--uilo-font-size-14'
  | '--uilo-font-size-16'
  | '--uilo-font-size-18'
  | '--uilo-font-size-20'
  | '--uilo-font-size-24'
  | '--uilo-font-size-32'
  | '--uilo-font-size-body'
  | '--uilo-font-size-input-lg'
  | '--uilo-font-size-input-md'
  | '--uilo-font-size-input-sm'
  | '--uilo-font-unit'
  | '--uilo-font-weight-medium'
  | '--uilo-font-weight-regular'
  | '--uilo-font-weight-semibold'
  | '--uilo-gradient-shimmer'
  | '--uilo-icon-size-16'
  | '--uilo-icon-size-20'
  | '--uilo-icon-size-24'
  | '--uilo-letter-spacing-tight'
  | '--uilo-line-height-body'
  | '--uilo-line-height-none'
  | '--uilo-line-height-normal'
  | '--uilo-line-height-relaxed'
  | '--uilo-line-height-snug'
  | '--uilo-line-height-tight'
  | '--uilo-media-control-size'
  | '--uilo-media-control-size-sm'
  | '--uilo-media-dot-size'
  | '--uilo-media-image-max-width'
  | '--uilo-pixel-offset'
  | '--uilo-popup-width-lg'
  | '--uilo-popup-width-md'
  | '--uilo-popup-width-sm'
  | '--uilo-radius-full'
  | '--uilo-radius-lg'
  | '--uilo-radius-md'
  | '--uilo-radius-sm'
  | '--uilo-radius-xl'
  | '--uilo-radius-xs'
  | '--uilo-row-height-compact'
  | '--uilo-row-height-default'
  | '--uilo-safe-area-bottom'
  | '--uilo-safe-area-top'
  | '--uilo-scrollbar-radius'
  | '--uilo-scrollbar-size'
  | '--uilo-shadow-lg'
  | '--uilo-shadow-md'
  | '--uilo-shadow-sm'
  | '--uilo-size-1'
  | '--uilo-size-1-5'
  | '--uilo-size-10'
  | '--uilo-size-12'
  | '--uilo-size-120'
  | '--uilo-size-132'
  | '--uilo-size-14'
  | '--uilo-size-16'
  | '--uilo-size-160'
  | '--uilo-size-18'
  | '--uilo-size-2'
  | '--uilo-size-20'
  | '--uilo-size-22'
  | '--uilo-size-220'
  | '--uilo-size-24'
  | '--uilo-size-240'
  | '--uilo-size-26'
  | '--uilo-size-28'
  | '--uilo-size-280'
  | '--uilo-size-3'
  | '--uilo-size-32'
  | '--uilo-size-320'
  | '--uilo-size-34'
  | '--uilo-size-360'
  | '--uilo-size-4'
  | '--uilo-size-40'
  | '--uilo-size-420'
  | '--uilo-size-44'
  | '--uilo-size-48'
  | '--uilo-size-480'
  | '--uilo-size-6'
  | '--uilo-size-640'
  | '--uilo-size-72'
  | '--uilo-size-8'
  | '--uilo-size-96'
  | '--uilo-space-1'
  | '--uilo-space-10'
  | '--uilo-space-12'
  | '--uilo-space-16'
  | '--uilo-space-2'
  | '--uilo-space-3'
  | '--uilo-space-4'
  | '--uilo-space-6'
  | '--uilo-space-8'
  | '--uilo-unit'
  | '--uilo-z-base'
  | '--uilo-z-feedback'
  | '--uilo-z-floating'
  | '--uilo-z-layer-size'
  | '--uilo-z-modal'
```

#### `BareTokenName`

```ts
TokenName extends `--uilo-${infer Rest}` ? Rest : never
```

#### `TokenKey`

```ts
TokenName | BareTokenName;
```

#### `ZLayerKey`

```ts
keyof typeof Z_LAYER_BASE
```
