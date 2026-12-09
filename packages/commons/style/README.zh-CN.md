# 初始化样式 @uilo/kit-style

[English](https://github.com/UiloOrg/kit-style/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

Uilo 初始化样式：引入 design tokens，默认只初始化 Uilo 组件自身样式，可按配置开启全站初始化。

- 分类：基础能力
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-style](https://github.com/UiloOrg/kit-style)
- 文档：[uilo.dev/zh-CN/components/kit-style](https://uilo.dev/zh-CN/components/kit-style)

## 安装

```bash
pnpm add @uilo/kit-style
```

## 使用

应用入口引入一次：

```ts
import '@uilo/kit-style/style.css';
```

使用组件库时无需手动引入：统一构建配置会把该样式作为外部依赖自动注入组件入口。

默认作用域只匹配 `u-` 前缀的 Uilo 组件，不改变宿主站点的 `body` 排版、全局 reset 与滚动条，避免与业务站点样式意外耦合。

## 全局初始化

需要由 Uilo 接管整站基础样式时，通过 `@uilo/kit-config` 显式开启：

```vue
<script setup lang="ts">
import { UiloConfigProvider } from '@uilo/kit-config';
</script>

<template>
  <UiloConfigProvider :config="{ style: 'global' }">
    <App />
  </UiloConfigProvider>
</template>
```

也可以在根元素手动设置 `data-uilo-style="global"`，效果一致。

## 接口

初始化样式作用域在本包实现并导出，`@uilo/kit-config` 直接调用同一实现，不重复维护：

```ts
import { DEFAULT_UILO_STYLE_MODE, getStyleMode, setStyleMode } from '@uilo/kit-style';

const restore = setStyleMode('global');
getStyleMode(); // 'global'
restore(); // 恢复写入前的值
```

- `DEFAULT_UILO_STYLE_MODE`：默认 `scoped`。
- `getStyleMode(root?)`：读取根元素上的作用域，未设置时返回默认值。
- `setStyleMode(mode, { root? })`：写入作用域并返回恢复函数。

需要细滚动条时在滚动容器上显式声明，默认不会接管任何滚动条：

```html
<div data-uilo-scrollbar="thin">...</div>
```

只设置原生 `scrollbar-width` / `scrollbar-color`，不写 `::-webkit-scrollbar`，因此不会把系统 overlay 滚动条强制变成占位滚动条，避免改变滚动容器内容宽度。仅对精细指针设备（桌面）生效，触屏保持系统 overlay 滚动条。

## 内容

- `@uilo/kit-tokens` 的主题变量
- 默认作用域：仅 `u-` 组件内的 `box-sizing` 与表单控件字体继承；焦点外圈默认关闭，不绘制 outline
- 全局模式：`html` / `body` reset、链接与媒体元素
- 滚动条：默认沿用浏览器原生行为，仅显式 `data-uilo-scrollbar="thin"` 时启用原生细轨

不在本包中加入业务样式或组件选择器。

## API

### 函数

#### `getStyleMode`

```ts
getStyleMode(root?: HTMLElement): UiloStyleMode
```

读取根元素上的作用域；未设置或值非法时返回默认值。

| 参数    | 类型          | 默认值 | 说明 |
| ------- | ------------- | ------ | ---- |
| `root?` | `HTMLElement` | —      | —    |

**返回值**：`UiloStyleMode`

#### `setStyleMode`

```ts
setStyleMode(mode: UiloStyleMode, options?: SetStyleModeOptions): (() => void)
```

应用初始化样式作用域，返回恢复函数；非浏览器环境返回空操作。

| 参数       | 类型                  | 默认值 | 说明 |
| ---------- | --------------------- | ------ | ---- |
| `mode`     | `UiloStyleMode`       | —      | —    |
| `options?` | `SetStyleModeOptions` | `{}`   | —    |

**返回值**：`(() => void)`

### 变量

| 变量                      | 类型            | 值                  | 说明                                   |
| ------------------------- | --------------- | ------------------- | -------------------------------------- |
| `UILO_STYLE_ATTRIBUTE`    | `string`        | `'data-uilo-style'` | 根元素上承载初始化样式作用域的属性名。 |
| `DEFAULT_UILO_STYLE_MODE` | `UiloStyleMode` | `'scoped'`          | 未配置时使用的默认作用域。             |

### 类型定义

#### `UiloStyleMode`

初始化样式作用域：`scoped` 只作用于 Uilo 组件，`global` 额外初始化整站。

```ts
'scoped' | 'global';
```

#### `SetStyleModeOptions`

| 字段    | 类型          | 默认值 | 说明                                |
| ------- | ------------- | ------ | ----------------------------------- |
| `root?` | `HTMLElement` | `—`    | 写入作用域的根元素，默认 `<html>`。 |
