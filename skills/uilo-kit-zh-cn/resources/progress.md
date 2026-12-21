---
name: uilo-kit-zh-cn-progress
description: "展示任务完成进度，支持确定/不确定、条纹与格式化文本。"
---
# UProgress 进度条

- 包：`@uilo/kit-progress`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/progress
- 分类：反馈

展示任务完成进度，支持确定/不确定、条纹与格式化文本。

## 安装

```bash
pnpm add @uilo/kit-progress
```

## 使用

```ts
import { UProgress } from '@uilo/kit-progress';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">基础进度</h3>
      <UProgress :value="60" label="上传进度" show-label />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">不确定进度</h3>
      <UProgress indeterminate label="正在计算" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">流动条纹</h3>
      <UProgress :value="70" variant="warning" striped striped-flow label="同步进度" />
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: grid;
  gap: calc(var(--uilo-space-4) + var(--uilo-space-1));
  max-width: calc(520 * var(--uilo-unit));
}

.demo-item {
  display: grid;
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

### 显示数值

```vue
<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';

const format = (percent: number): string => (percent === 100 ? '完成' : `${Math.round(percent)}%`);
</script>

<template>
  <UProgress :value="30" :max="50" size="sm" variant="warning" show-label :format="format" />
</template>
```

## API

### 属性

| 属性             | 类型                          | 默认值      | 说明               |
| ---------------- | ----------------------------- | ----------- | ------------------ |
| `value?`         | `number`                      | `0`         | 当前进度。         |
| `max?`           | `number`                      | `100`       | 最大值。           |
| `size?`          | `ProgressSize`                | `'md'`      | 尺寸。             |
| `variant?`       | `ProgressVariant`             | `'primary'` | 语义颜色。         |
| `showLabel?`     | `boolean`                     | `false`     | 是否显示百分比。   |
| `format?`        | `(percent: number) => string` | `—`         | 百分比文本格式化。 |
| `indeterminate?` | `boolean`                     | `false`     | 是否为不确定进度。 |
| `striped?`       | `boolean`                     | `false`     | 是否显示条纹。     |
| `stripedFlow?`   | `boolean`                     | `false`     | 条纹是否流动。     |
| `label?`         | `string`                      | `''`        | 可访问名称。       |

### 类型定义

#### `ProgressSize`

进度条尺寸。

```ts
'sm' | 'md' | 'lg';
```

#### `ProgressVariant`

进度条语义。

```ts
'primary' | 'success' | 'warning' | 'danger';
```
