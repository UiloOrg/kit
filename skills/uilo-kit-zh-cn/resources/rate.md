---
name: uilo-kit-zh-cn-rate
description: "在固定分值范围内打分，支持半星、只读、禁用、键盘调整与当前分值展示。"
---
# URate 评分

- 包：`@uilo/kit-rate`
- 起始版本：0.2.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/rate
- 分类：表单

在固定分值范围内打分，支持半星、只读、禁用、键盘调整与当前分值展示。

## 安装

```bash
pnpm add @uilo/kit-rate
```

## 使用

```ts
import { URate } from '@uilo/kit-rate';
```

## 示例

### BasicDemo

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URate } from '@uilo/kit-rate';

const score = ref(3.5);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础与受控</h3>
      <URate v-model="score" label="满意度" show-value />
      <p class="hint">当前评分：{{ score }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">半星</h3>
      <URate :default-value="2.5" allow-half label="半星评分" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">尺寸</h3>
      <URate :default-value="4" size="sm" label="小尺寸评分" />
      <URate :default-value="4" size="lg" label="大尺寸评分" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 calc(200 * var(--uilo-unit));
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 只读、禁用与自定义上限

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URate } from '@uilo/kit-rate';

const lastChange = ref('');

const onChange = (value: number): void => {
  lastChange.value = String(value);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">只读与禁用</h3>
      <URate :default-value="4.5" allow-half read-only label="只读评分" show-value />
      <URate :default-value="3" disabled label="禁用评分" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义上限与事件</h3>
      <URate :default-value="7" :max="10" label="十分制评分" show-value @change="onChange" />
      <p class="hint">最近变化：{{ lastChange || '无' }}</p>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 var(--uilo-size-240);
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性            | 类型       | 默认值  | 说明                       |
| --------------- | ---------- | ------- | -------------------------- |
| `modelValue?`   | `number`   | `—`     | 当前分值；传入时受控。     |
| `defaultValue?` | `number`   | `0`     | 非受控时的初始分值。       |
| `max?`          | `number`   | `5`     | 最大分值。                 |
| `allowHalf?`    | `boolean`  | `false` | 是否允许半星。             |
| `disabled?`     | `boolean`  | `false` | 是否禁用。                 |
| `readOnly?`     | `boolean`  | `false` | 是否只读。                 |
| `size?`         | `RateSize` | `'md'`  | 尺寸。                     |
| `label?`        | `string`   | `''`    | 评分的无障碍名称。         |
| `showValue?`    | `boolean`  | `false` | 是否在星星后显示当前分值。 |

### 事件

| 事件                | 参数              | 说明               |
| ------------------- | ----------------- | ------------------ |
| `update:modelValue` | `[value: number]` | 分值变化。         |
| `change`            | `[value: number]` | 用户操作后的分值。 |

### 类型定义

#### `RateSize`

评分尺寸。

```ts
'sm' | 'md' | 'lg';
```
