---
name: uilo-kit-zh-cn-pagination
description: "页码导航，支持总数、每页条数、受控页码、省略号、禁用态，支持 layout 组合（总数、每页条数、跳转、右对齐）、页码数量、尺寸、单页隐藏、朴素/纯数字/实底/描边风格、圆形按钮与简洁模式。"
---
# UPagination 分页

- 包：`@uilo/kit-pagination`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/pagination
- 分类：导航

页码导航，支持总数、每页条数、受控页码、省略号、禁用态，支持 layout 组合（总数、每页条数、跳转、右对齐）、页码数量、尺寸、单页隐藏、朴素/纯数字/实底/描边风格、圆形按钮与简洁模式。

## 安装

```bash
pnpm add @uilo/kit-pagination
```

## 使用

```ts
import { UPagination } from '@uilo/kit-pagination';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(4);
</script>

<template>
  <UPagination
    v-model="page"
    :total="120"
    :page-size="10"
    label="分页"
    prev-label="上一页"
    next-label="下一页"
  />
</template>
```

### 页码数量

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(10);
</script>

<template>
  <UPagination v-model="page" :page-count="50" :pager-count="11" />
</template>
```

### 视觉风格

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const text = ref(3);
const plain = ref(3);
const background = ref(3);
const outline = ref(3);
</script>

<template>
  <div class="variants">
    <div class="variants__row">
      <span class="variants__label">纯数字</span>
      <UPagination v-model="text" :total="80" variant="text" />
    </div>
    <div class="variants__row">
      <span class="variants__label">朴素</span>
      <UPagination v-model="plain" :total="80" variant="plain" />
    </div>
    <div class="variants__row">
      <span class="variants__label">实底</span>
      <UPagination v-model="background" :total="80" variant="background" />
    </div>
    <div class="variants__row">
      <span class="variants__label">描边</span>
      <UPagination v-model="outline" :total="80" variant="outline" />
    </div>
  </div>
</template>

<style scoped>
.variants {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.variants__row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
}

.variants__label {
  width: var(--uilo-size-40);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 按钮形状

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const rounded = ref(3);
const circle = ref(3);
</script>

<template>
  <div class="shapes">
    <div class="shapes__row">
      <span class="shapes__label">圆角</span>
      <UPagination v-model="rounded" :total="80" shape="rounded" />
    </div>
    <div class="shapes__row">
      <span class="shapes__label">圆形</span>
      <UPagination v-model="circle" :total="80" shape="circle" variant="background" />
    </div>
  </div>
</template>

<style scoped>
.shapes {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.shapes__row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
}

.shapes__label {
  width: var(--uilo-size-40);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 小型分页

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(3);
</script>

<template>
  <div class="small">
    <UPagination v-model="page" :total="50" size="sm" />
    <UPagination v-model="page" :total="50" size="sm" variant="background" />
  </div>
</template>

<style scoped>
.small {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--uilo-space-3);
}
</style>
```

### 简洁模式

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(4);
</script>

<template>
  <div class="simple">
    <UPagination v-model="page" :total="120" simple />
    <p class="simple__hint">简洁模式仅显示上一页、页码摘要与下一页。</p>
  </div>
</template>

<style scoped>
.simple {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.simple__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 跳转到指定页

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(5);
</script>

<template>
  <UPagination v-model="page" :total="200" :page-size="10" layout="prev, pager, next, jumper" />
</template>
```

### 右对齐跳转

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(3);
</script>

<template>
  <UPagination v-model="page" :total="200" size="sm" layout="prev, pager, next, ->, jumper" />
</template>
```

### 完整布局

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(3);
const pageSize = ref(20);
</script>

<template>
  <UPagination
    v-model="page"
    v-model:page-size="pageSize"
    :total="400"
    :page-sizes="[10, 20, 50]"
    size="sm"
    layout="total, sizes, prev, pager, next"
  />
</template>
```

### 单页隐藏

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(1);
</script>

<template>
  <div class="single">
    <p class="single__hint">数据不足一页时分页自动隐藏。</p>
    <UPagination v-model="page" :total="8" :page-size="10" hide-on-single-page />
  </div>
</template>

<style scoped>
.single {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.single__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性                | 类型                           | 默认值                | 说明                                                                                   |
| ------------------- | ------------------------------ | --------------------- | -------------------------------------------------------------------------------------- |
| `total?`            | `number`                       | `0`                   | 数据总数；与 `pageCount` 二选一。                                                      |
| `pageCount?`        | `number`                       | `—`                   | 总页数，优先级高于 `total`。                                                           |
| `pageSize?`         | `number`                       | `10`                  | 每页条数。                                                                             |
| `modelValue?`       | `number`                       | `—`                   | 当前页码，从 1 开始。                                                                  |
| `pagerCount?`       | `number`                       | `7`                   | 最大页码按钮数，超过后折叠省略号。                                                     |
| `siblingCount?`     | `number`                       | `—`                   | 当前页两侧显示的页码数量；传入时覆盖 `pagerCount`。                                    |
| `layout?`           | `string`                       | `'prev, pager, next'` | 组件布局，逗号分隔：total、sizes、prev、pager、next、jumper、slot，`->` 之后靠右对齐。 |
| `pageSizes?`        | `number[]`                     | `[10, 20, 50]`        | 可选的每页条数。                                                                       |
| `size?`             | `PaginationSize`               | `'md'`                | 尺寸档位；未传入时跟随全局配置，未配置回退 md。                                        |
| `variant?`          | `PaginationVariant`            | `'plain'`             | 视觉风格：朴素、纯数字、实底背景或描边。                                               |
| `shape?`            | `PaginationShape`              | `'rounded'`           | 按钮形状：圆角或圆形。                                                                 |
| `simple?`           | `boolean`                      | `false`               | 简洁模式：仅显示上一页、页码摘要与下一页。                                             |
| `disabled?`         | `boolean`                      | `false`               | 是否禁用。                                                                             |
| `align?`            | `'start' \| 'center' \| 'end'` | `'start'`             | 整体对齐方式。                                                                         |
| `hideOnSinglePage?` | `boolean`                      | `false`               | 只有一页时是否隐藏分页。                                                               |
| `prevText?`         | `string`                       | `''`                  | 上一页按钮显示的文字，替代默认图标。                                                   |
| `nextText?`         | `string`                       | `''`                  | 下一页按钮显示的文字，替代默认图标。                                                   |
| `label?`            | `string`                       | `''`                  | 导航区域的无障碍名称。                                                                 |
| `prevLabel?`        | `string`                       | `''`                  | 上一页按钮的无障碍名称。                                                               |
| `nextLabel?`        | `string`                       | `''`                  | 下一页按钮的无障碍名称。                                                               |

### 事件

| 事件                | 参数                 | 说明                           |
| ------------------- | -------------------- | ------------------------------ |
| `update:modelValue` | `[page: number]`     | 页码变化。                     |
| `change`            | `[page: number]`     | 页码变化。                     |
| `currentChange`     | `[page: number]`     | 页码变化（Element 风格别名）。 |
| `update:pageSize`   | `[pageSize: number]` | 每页条数变化。                 |
| `sizeChange`        | `[pageSize: number]` | 每页条数变化。                 |

### 插槽

| 插槽      | 参数 | 说明                                    |
| --------- | ---- | --------------------------------------- |
| `prev`    | —    | 上一页按钮内容。                        |
| `next`    | —    | 下一页按钮内容。                        |
| `default` | —    | 自定义内容，layout 包含 `slot` 时显示。 |

### 类型定义

#### `PaginationSize`

分页尺寸。

```ts
'sm' | 'md';
```

#### `PaginationVariant`

分页视觉风格。

```ts
'plain' | 'text' | 'background' | 'outline';
```

#### `PaginationShape`

分页按钮形状。

```ts
'rounded' | 'circle';
```
