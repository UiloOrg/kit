---
name: uilo-kit-zh-cn-slider
description: "在连续或离散区间内选择数值，支持双滑块范围、格式化、尺寸与可访问性属性。"
---
# USlider 滑块

- 包：`@uilo/kit-slider`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/slider
- 分类：表单

在连续或离散区间内选择数值，支持双滑块范围、格式化、尺寸与可访问性属性。

## 安装

```bash
pnpm add @uilo/kit-slider
```

## 使用

```ts
import { USlider } from '@uilo/kit-slider';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const value = ref(40);
</script>

<template>
  <USlider id="volume" v-model="value" name="volume" aria-label="音量" />
</template>
```

### 步长、尺寸与状态

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const volume = ref(40);
const locked = ref(20);
const small = ref(30);
const medium = ref(50);
const large = ref(70);
const invalid = ref(30);
</script>

<template>
  <div class="slider-features">
    <section class="demo-item">
      <h3 class="demo-item__title">范围与步长</h3>
      <USlider
        id="volume-feature"
        v-model="volume"
        :min="0"
        :max="100"
        :step="5"
        :show-value="true"
        aria-label="音量"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">尺寸</h3>
      <USlider v-model="small" size="sm" aria-label="小尺寸" />
      <USlider v-model="medium" size="md" aria-label="默认尺寸" />
      <USlider v-model="large" size="lg" aria-label="大尺寸" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">错误与禁用</h3>
      <USlider v-model="invalid" invalid aria-label="错误示例" />
      <USlider v-model="locked" disabled :show-value="false" aria-label="禁用示例" />
    </section>
  </div>
</template>

<style scoped>
.slider-features {
  display: grid;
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

### 范围选择

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USlider, type SliderValue } from '@uilo/kit-slider';

const price = ref<SliderValue>([25, 75]);
const percent = ref<SliderValue>([20, 80]);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">价格区间</h3>
      <USlider
        id="price"
        v-model="price"
        range
        name="price"
        :min="0"
        :max="100"
        :step="5"
        :format-value="(value) => `¥${value}`"
        range-start-label="最低价格"
        range-end-label="最高价格"
        aria-describedby="price-hint"
      />
      <p id="price-hint" class="demo-hint">拖动任一滑块调整价格区间。</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">百分比</h3>
      <USlider
        v-model="percent"
        :format-value="(value) => `${value}%`"
        range-start-label="最低百分比"
        range-end-label="最高百分比"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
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

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 可访问性

```vue
<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const warmth = ref(50);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <ULabel id="warmth-label" text="色温" />
      <USlider
        v-model="warmth"
        required
        :show-value="false"
        :format-value="(value) => `${value} K`"
        aria-labelledby="warmth-label"
        aria-describedby="warmth-hint"
      />
      <p id="warmth-hint" class="demo-hint">使用左右方向键调整，Home 与 End 可到两端。</p>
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
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性               | 类型                        | 默认值  | 说明                                         |
| ------------------ | --------------------------- | ------- | -------------------------------------------- |
| `modelValue?`      | `SliderValue`               | `0`     | 当前值；范围模式为 [起始, 结束]。            |
| `range?`           | `boolean`                   | `false` | 是否启用双滑块范围选择；传入数组时自动启用。 |
| `min?`             | `number`                    | `0`     | 最小值。                                     |
| `max?`             | `number`                    | `100`   | 最大值。                                     |
| `step?`            | `number`                    | `1`     | 步长。                                       |
| `disabled?`        | `boolean`                   | `false` | 是否禁用。                                   |
| `showValue?`       | `boolean`                   | `true`  | 是否显示当前值。                             |
| `size?`            | `'sm' \| 'md' \| 'lg'`      | `'md'`  | 尺寸。                                       |
| `formatValue?`     | `(value: number) => string` | `—`     | 值的显示与 aria-valuetext 格式化函数。       |
| `id?`              | `string`                    | `—`     | 原生 id。                                    |
| `name?`            | `string`                    | `''`    | 表单字段名。                                 |
| `ariaLabel?`       | `string`                    | `''`    | 无可见标签时的可访问名称。                   |
| `ariaLabelledby?`  | `string`                    | `''`    | 关联可见标签的 id。                          |
| `ariaDescribedby?` | `string`                    | `''`    | 关联提示文本的 id。                          |
| `required?`        | `boolean`                   | `false` | 是否必填（ARIA）。                           |
| `invalid?`         | `boolean`                   | `false` | 错误态。                                     |
| `rangeStartLabel?` | `string`                    | `''`    | 范围模式下滑块起点的可访问名称。             |
| `rangeEndLabel?`   | `string`                    | `''`    | 范围模式下滑块终点的可访问名称。             |

### 事件

| 事件                | 参数                   | 说明           |
| ------------------- | ---------------------- | -------------- |
| `update:modelValue` | `[value: SliderValue]` | 值变化。       |
| `change`            | `[value: SliderValue]` | 值变化后触发。 |

### 实例方法

| 方法    | 类型                  | 说明             |
| ------- | --------------------- | ---------------- |
| `root`  | `HTMLElement \| null` | 根元素。         |
| `focus` | `() => void`          | 聚焦第一个滑块。 |
| `blur`  | `() => void`          | 失焦。           |

### 类型定义

#### `SliderValue`

滑块值。

```ts
number | [number, number];
```
