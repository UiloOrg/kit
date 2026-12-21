---
name: uilo-kit-zh-cn-checkbox
description: "布尔选择控件，支持半选、只读、尺寸、原生表单属性、标签插槽与禁用。"
---
# UCheckbox 复选框

- 包：`@uilo/kit-checkbox`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/checkbox
- 分类：表单

布尔选择控件，支持半选、只读、尺寸、原生表单属性、标签插槽与禁用。

## 安装

```bash
pnpm add @uilo/kit-checkbox
```

## 使用

```ts
import { UCheckbox } from '@uilo/kit-checkbox';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const accepted = ref(true);
const notified = ref(false);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">基础复选框</h3>
      <UCheckbox v-model="accepted" label="我已阅读并同意开发者协议" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义标签</h3>
      <UCheckbox v-model="notified">接收发布与安全通知</UCheckbox>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">未选中</h3>
      <UCheckbox :model-value="false" label="未选中" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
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

### 状态

```vue
<script setup lang="ts">
import { UCheckbox } from '@uilo/kit-checkbox';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">部分选中</h3>
      <UCheckbox :model-value="false" indeterminate label="部分选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用选中</h3>
      <UCheckbox :model-value="true" disabled label="禁用已选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用部分选中</h3>
      <UCheckbox :model-value="false" disabled indeterminate label="禁用部分选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">只读</h3>
      <UCheckbox :model-value="true" readonly label="只读已选中" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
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

### 尺寸

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const checked = ref(true);
</script>

<template>
  <div class="demo-row">
    <UCheckbox v-model="checked" size="sm" label="小尺寸" />
    <UCheckbox v-model="checked" size="md" label="默认尺寸" />
    <UCheckbox v-model="checked" size="lg" label="大尺寸" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}
</style>
```

## API

### 属性

| 属性              | 类型                   | 默认值  | 说明                   |
| ----------------- | ---------------------- | ------- | ---------------------- |
| `modelValue?`     | `boolean`              | `—`     | 选中状态；传入时受控。 |
| `defaultChecked?` | `boolean`              | `false` | 默认选中状态。         |
| `label?`          | `string`               | `''`    | 标签文本。             |
| `indeterminate?`  | `boolean`              | `false` | 半选状态。             |
| `disabled?`       | `boolean`              | `false` | 是否禁用。             |
| `id?`             | `string`               | `—`     | 原生 id。              |
| `name?`           | `string`               | `—`     | 原生 name。            |
| `value?`          | `string`               | `''`    | 原生 value。           |
| `required?`       | `boolean`              | `false` | 原生 required。        |
| `readonly?`       | `boolean`              | `false` | 只读。                 |
| `ariaLabel?`      | `string`               | `''`    | 屏幕阅读器名称。       |
| `size?`           | `'sm' \| 'md' \| 'lg'` | `'md'`  | 尺寸。                 |

### 事件

| 事件                | 参数               | 说明               |
| ------------------- | ------------------ | ------------------ |
| `update:modelValue` | `[value: boolean]` | 选中状态变化。     |
| `change`            | `[value: boolean]` | 用户操作后的状态。 |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 自定义标签内容。 |
