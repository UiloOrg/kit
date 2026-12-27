---
name: uilo-kit-zh-cn-popover
description: "点击或悬停触发的浮层。"
---
# UPopover 气泡卡片

- 包：`@uilo/kit-popover`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/popover
- 分类：浮层

点击或悬停触发的浮层。

## 安装

```bash
pnpm add @uilo/kit-popover
```

## 使用

```ts
import { UPopover } from '@uilo/kit-popover';
```

## 示例

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopover } from '@uilo/kit-popover';

const open = ref(false);
</script>

<template>
  <UPopover v-model:open="open" label="说明" title="补充说明">
    <UButton size="sm">查看说明</UButton>
    <template #content>这是一段补充说明。</template>
  </UPopover>
</template>
```

## API

### 属性

| 属性          | 类型                               | 默认值     | 说明                                       |
| ------------- | ---------------------------------- | ---------- | ------------------------------------------ |
| `appendTo?`   | `OverlayTarget`                    | `—`        | 挂载位置；默认使用全局 overlay 容器。      |
| `inline?`     | `boolean`                          | `false`    | 内联渲染在文档流中，用于文档或嵌入式预览。 |
| `open?`       | `boolean`                          | `false`    | 是否显示。                                 |
| `placement?`  | `Placement`                        | `'bottom'` | 出现位置。                                 |
| `trigger?`    | `PopoverTrigger`                   | `'click'`  | 触发方式。                                 |
| `label?`      | `string`                           | `''`       | 可访问名称。                               |
| `dock?`       | `'bottom'`                         | `—`        | 将面板停靠到视口底部（移动端底部面板）。   |
| `title?`      | `string`                           | `''`       | 标题。                                     |
| `panelStyle?` | `Record<string, string \| number>` | `—`        | 面板附加样式；可覆盖宽度等锚定样式。       |
| `panelClass?` | `string`                           | `''`       | 面板附加类名。                             |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 显示状态变化。 |

### 实例方法

| 方法      | 类型                  | 说明           |
| --------- | --------------------- | -------------- |
| `trigger` | `HTMLElement \| null` | 触发元素。     |
| `panel`   | `HTMLElement \| null` | 浮层元素。     |
| `isOpen`  | `boolean`             | 当前是否展开。 |
| `close`   | `() => void`          | 关闭浮层。     |

### 插槽

| 插槽      | 参数 | 说明         |
| --------- | ---- | ------------ |
| `default` | —    | 触发元素。   |
| `content` | —    | 浮层内容。   |
| `title`   | —    | 自定义标题。 |

### 类型定义

#### `OverlayTarget`

浮层挂载目标：元素、选择器或 null（默认 overlay 容器）。

```ts
HTMLElement | string | null | undefined;
```

#### `Placement`

旧版方向类型，保留以兼容既有调用。

```ts
AnchorSide;
```

#### `PopoverTrigger`

触发方式。

```ts
'click' | 'hover';
```

#### `AnchorSide`

浮层相对触发元素的方向。

```ts
'top' | 'bottom' | 'left' | 'right';
```
