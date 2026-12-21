---
name: uilo-kit-zh-cn-radio
description: "单个单选项，支持受控与非受控、只读、必填、尺寸与按钮外观。"
---
# URadio 单选框

- 包：`@uilo/kit-radio`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/radio
- 分类：表单

单个单选项，支持受控与非受控、只读、必填、尺寸与按钮外观。

## 安装

```bash
pnpm add @uilo/kit-radio
```

## 使用

```ts
import { URadio } from '@uilo/kit-radio';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('standard');
const message = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">基础用法</h3>
      <div class="demo-row">
        <URadio
          id="radio-standard"
          v-model="value"
          name="plan"
          value="standard"
          label="标准版"
          required
          @change="message = `已选择：${$event}`"
        />
        <URadio
          v-model="value"
          name="plan"
          value="pro"
          label="专业版"
          @change="message = `已选择：${$event}`"
        />
      </div>
      <p class="demo-value">当前值：{{ value }}；{{ message || '尚未触发 change' }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义标签</h3>
      <URadio v-model="value" value="team" aria-label="团队版">
        团队版<span class="demo-hint">（支持协作）</span>
      </URadio>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">非受控初始选中</h3>
      <URadio default-checked value="default" label="使用 defaultChecked 预先选中" />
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

.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-value,
.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 状态

```vue
<script setup lang="ts">
import { URadio } from '@uilo/kit-radio';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">已选中</h3>
      <URadio :model-value="'checked'" value="checked" label="已选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用</h3>
      <div class="demo-row">
        <URadio :model-value="'checked'" value="checked" disabled label="禁用已选中" />
        <URadio :model-value="'checked'" value="other" disabled label="禁用未选中" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">只读</h3>
      <div class="demo-row">
        <URadio :model-value="'readonly'" value="readonly" readonly label="只读已选中" />
        <URadio :model-value="'readonly'" value="other" readonly label="只读未选中" />
      </div>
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

.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}
</style>
```

### 尺寸

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('md');
</script>

<template>
  <div class="demo-row">
    <URadio v-model="value" size="sm" value="sm" label="小尺寸" />
    <URadio v-model="value" size="md" value="md" label="默认尺寸" />
    <URadio v-model="value" size="lg" value="lg" label="大尺寸" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-6);
}
</style>
```

### 外观

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const defaultValue = ref('a');
const buttonValue = ref('a');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">默认样式</h3>
      <div class="demo-row">
        <URadio v-model="defaultValue" value="a" label="选项 A" />
        <URadio v-model="defaultValue" value="b" label="选项 B" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">按钮样式</h3>
      <div class="demo-row">
        <URadio v-model="buttonValue" variant="button" value="a" label="选项 A" />
        <URadio v-model="buttonValue" variant="button" value="b" label="选项 B" />
        <URadio variant="button" :model-value="'c'" value="c" disabled label="禁用" />
      </div>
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

.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
```

## API

### 属性

| 属性              | 类型                    | 默认值      | 说明                               |
| ----------------- | ----------------------- | ----------- | ---------------------------------- |
| `modelValue?`     | `RadioValue`            | `—`         | 当前选中值；传入时受控。           |
| `defaultChecked?` | `boolean`               | `false`     | 非受控时的初始选中状态。           |
| `value`           | `RadioValue`            | `—`         | 本项的值。                         |
| `label?`          | `string`                | `''`        | 可见标签。                         |
| `name?`           | `string`                | `—`         | 原生 name。                        |
| `disabled?`       | `boolean`               | `false`     | 是否禁用。                         |
| `readonly?`       | `boolean`               | `false`     | 是否只读；可聚焦但不可更改。       |
| `required?`       | `boolean`               | `false`     | 原生 required。                    |
| `id?`             | `string`                | `—`         | 原生 id。                          |
| `ariaLabel?`      | `string`                | `''`        | 无可见标签时的屏幕阅读器名称。     |
| `size?`           | `'sm' \| 'md' \| 'lg'`  | `'md'`      | 尺寸。                             |
| `variant?`        | `'default' \| 'button'` | `'default'` | 外观；按钮样式适合紧凑的互斥选择。 |

### 事件

| 事件                | 参数                  | 说明               |
| ------------------- | --------------------- | ------------------ |
| `update:modelValue` | `[value: RadioValue]` | 选中值变化。       |
| `change`            | `[value: RadioValue]` | 选中值变化后触发。 |

### 实例方法

| 方法    | 类型                       | 说明           |
| ------- | -------------------------- | -------------- |
| `root`  | `HTMLElement \| null`      | 根元素。       |
| `input` | `HTMLInputElement \| null` | 原生输入元素。 |
| `focus` | `() => void`               | 聚焦。         |
| `blur`  | `() => void`               | 失焦。         |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 自定义标签内容。 |

### 类型定义

#### `RadioValue`

单选框值。

```ts
string | number | boolean;
```
