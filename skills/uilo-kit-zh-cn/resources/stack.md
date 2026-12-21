---
name: uilo-kit-zh-cn-stack
description: "按方向排列子元素的弹性布局。"
---
# UStack 堆叠布局

- 包：`@uilo/kit-stack`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/stack
- 分类：布局

按方向排列子元素的弹性布局。

## 安装

```bash
pnpm add @uilo/kit-stack
```

## 使用

```ts
import { UStack } from '@uilo/kit-stack';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UStack } from '@uilo/kit-stack';
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">横向堆叠</h3>
    <UStack direction="row" gap="md">
      <span>第一项</span>
      <span>第二项</span>
    </UStack>
  </section>
</template>

<style scoped>
.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 横向、数字间距与分布

```vue
<script setup lang="ts">
import { UStack } from '@uilo/kit-stack';
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">横向堆叠</h3>
    <UStack direction="row" align="center" justify="between" wrap gap="sm">
      <span>第一项</span>
      <span>第二项</span>
      <span>第三项</span>
    </UStack>
  </section>

  <section class="demo-item">
    <h3 class="demo-item__title">数字间距与基线与分布</h3>
    <UStack direction="row" :gap="24" align="baseline" justify="evenly">
      <span class="stack-chip">短文本</span>
      <span class="stack-chip stack-chip--tall">高文本</span>
      <span class="stack-chip">中文本</span>
    </UStack>
  </section>
</template>

<style scoped>
.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.stack-chip {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  color: var(--uilo-color-brand-700);
  background: var(--uilo-color-brand-100);
  border-radius: var(--uilo-radius-md);
}

.stack-chip--tall {
  padding-block: var(--uilo-space-4);
}
</style>
```

## API

### 属性

| 属性         | 类型                 | 默认值      | 说明                   |
| ------------ | -------------------- | ----------- | ---------------------- |
| `direction?` | `StackDirection`     | `'column'`  | 排列方向。             |
| `gap?`       | `StackGap \| number` | `'md'`      | 间距；数字按像素处理。 |
| `align?`     | `StackAlign`         | `'stretch'` | 交叉轴对齐。           |
| `justify?`   | `StackJustify`       | `'start'`   | 主轴对齐。             |
| `wrap?`      | `boolean`            | `false`     | 是否换行。             |

### 插槽

| 插槽      | 参数 | 说明     |
| --------- | ---- | -------- |
| `default` | —    | 子元素。 |

### 类型定义

#### `StackDirection`

堆叠方向。

```ts
'row' | 'column';
```

#### `StackGap`

间距。

```ts
'none' | 'sm' | 'md' | 'lg';
```

#### `StackAlign`

交叉轴对齐。

```ts
'start' | 'center' | 'end' | 'stretch' | 'baseline';
```

#### `StackJustify`

主轴对齐。

```ts
'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
```
