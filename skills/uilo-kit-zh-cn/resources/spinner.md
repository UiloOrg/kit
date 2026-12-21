---
name: uilo-kit-zh-cn-spinner
description: "不确定进度的加载指示。"
---
# USpinner 加载指示

- 包：`@uilo/kit-spinner`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/spinner
- 分类：反馈

不确定进度的加载指示。

## 安装

```bash
pnpm add @uilo/kit-spinner
```

## 使用

```ts
import { USpinner } from '@uilo/kit-spinner';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { USpinner } from '@uilo/kit-spinner';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">小尺寸</h3>
      <USpinner size="sm" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">基础指示</h3>
      <USpinner />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">带文案</h3>
      <USpinner size="lg" label="正在下载" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 颜色与形态

```vue
<script setup lang="ts">
import { USpinner } from '@uilo/kit-spinner';
</script>

<template>
  <div class="spinner-features">
    <section class="demo-item">
      <h3 class="demo-item__title">自定义颜色</h3>
      <USpinner variant="line" color="var(--uilo-color-action-primary)" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">点状形态</h3>
      <USpinner variant="point" />
    </section>
  </div>
</template>

<style scoped>
.spinner-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## API

### 属性

| 属性       | 类型                             | 默认值   | 说明                                 |
| ---------- | -------------------------------- | -------- | ------------------------------------ |
| `size?`    | `'sm' \| 'md' \| 'lg' \| number` | `'md'`   | 尺寸档位或像素值。                   |
| `variant?` | `'line' \| 'point'`              | `'line'` | 形态：环形或三点。                   |
| `color?`   | `string`                         | `—`      | 颜色；仅接受 `--uilo-*` token 变量。 |
| `label?`   | `string`                         | `''`     | 无障碍标签。                         |

### 实例方法

| 方法   | 类型                  | 说明     |
| ------ | --------------------- | -------- |
| `root` | `HTMLElement \| null` | 根元素。 |
