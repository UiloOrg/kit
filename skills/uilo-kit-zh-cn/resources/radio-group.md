---
name: uilo-kit-zh-cn-radio-group
description: "一组互斥的单选项，支持受控与非受控、只读、必填、尺寸、按钮外观与自定义选项。"
---
# URadioGroup 单选组

- 包：`@uilo/kit-radio-group`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/radio-group
- 分类：表单

一组互斥的单选项，支持受控与非受控、只读、必填、尺寸、按钮外观与自定义选项。

## 安装

```bash
pnpm add @uilo/kit-radio-group
```

## 使用

```ts
import { URadioGroup } from '@uilo/kit-radio-group';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const horizontal = ref('email');
const vertical = ref('comfortable');
const message = ref('');
const options = [
  { label: '邮件', value: 'email' },
  { label: '短信', value: 'sms' },
  { label: '站内信', value: 'inbox' },
];
const spacingOptions = [
  { label: '紧凑', value: 'compact' },
  { label: '舒适', value: 'comfortable' },
  { label: '宽松', value: 'spacious' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 id="radio-group-label" class="demo-item__title">横排</h3>
      <URadioGroup
        id="radio-group-basic"
        v-model="horizontal"
        name="notification"
        :options="options"
        direction="horizontal"
        required
        aria-labelledby="radio-group-label"
        @change="message = `已选择：${$event}`"
      />
      <p class="demo-value">当前值：{{ horizontal }}；{{ message || '尚未触发 change' }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">纵排</h3>
      <URadioGroup
        v-model="vertical"
        :options="spacingOptions"
        direction="vertical"
        aria-label="间距"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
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

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 受控与非受控

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const controlled = ref('monthly');
const uncontrolled = ref('yearly');
const options = [
  { label: '按月', value: 'monthly' },
  { label: '按年', value: 'yearly' },
  { label: '一次性', value: 'lifetime' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">受控</h3>
      <URadioGroup
        v-model="controlled"
        :options="options"
        direction="horizontal"
        aria-label="计费周期（受控）"
      />
      <p class="demo-value">当前值：{{ controlled }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">非受控</h3>
      <URadioGroup
        :default-value="'yearly'"
        :options="options"
        direction="horizontal"
        aria-label="计费周期（非受控）"
        @change="uncontrolled = String($event)"
      />
      <p class="demo-value">当前值：{{ uncontrolled }}</p>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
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

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 状态

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const partial = ref('enabled');

const options = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
  { label: '选项 C', value: 'c' },
];
const partialOptions = [
  { label: '可用', value: 'enabled' },
  { label: '不可用', value: 'disabled', disabled: true },
  { label: '可用 B', value: 'enabled-b' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">整体禁用</h3>
      <URadioGroup
        :model-value="'a'"
        :options="options"
        direction="horizontal"
        disabled
        aria-label="整体禁用"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">单项禁用</h3>
      <URadioGroup
        v-model="partial"
        :options="partialOptions"
        direction="horizontal"
        aria-label="单项禁用"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">只读</h3>
      <URadioGroup
        :model-value="'a'"
        :options="options"
        direction="horizontal"
        readonly
        aria-label="只读"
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

import { URadioGroup } from '@uilo/kit-radio-group';

const small = ref('a');
const medium = ref('a');
const large = ref('a');
const options = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
];
</script>

<template>
  <div class="demo">
    <URadioGroup
      v-model="small"
      :options="options"
      size="sm"
      direction="horizontal"
      aria-label="小尺寸"
    />
    <URadioGroup
      v-model="medium"
      :options="options"
      size="md"
      direction="horizontal"
      aria-label="默认尺寸"
    />
    <URadioGroup
      v-model="large"
      :options="options"
      size="lg"
      direction="horizontal"
      aria-label="大尺寸"
    />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-4);
}
</style>
```

### 外观

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const defaultValue = ref('a');
const buttonValue = ref('a');
const options = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
  { label: '选项 C', value: 'c', disabled: true },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">默认样式</h3>
      <URadioGroup
        v-model="defaultValue"
        :options="options"
        direction="horizontal"
        aria-label="默认样式"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">按钮样式</h3>
      <URadioGroup
        v-model="buttonValue"
        :options="options"
        direction="horizontal"
        variant="button"
        aria-label="按钮样式"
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

### 自定义选项

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const value = ref('team');
const options = [
  { label: '个人版', value: 'personal' },
  { label: '团队版', value: 'team' },
  { label: '企业版', value: 'enterprise' },
];
</script>

<template>
  <div class="demo">
    <URadioGroup v-model="value" :options="options" direction="vertical" aria-label="套餐">
      <template #option="{ option, checked }">
        <span class="demo-option">
          <span class="demo-option__label">{{ option.label }}</span>
          <span v-if="option.value === 'team'" class="demo-option__badge">推荐</span>
          <span v-if="checked" class="demo-option__state">已选</span>
        </span>
      </template>
    </URadioGroup>
    <p class="demo-value">当前值：{{ value }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-option {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-option__label {
  font-weight: var(--uilo-font-weight-medium);
}

.demo-option__badge {
  padding: 0 var(--uilo-space-1);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-option__state,
.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性              | 类型                         | 默认值       | 说明                                          |
| ----------------- | ---------------------------- | ------------ | --------------------------------------------- |
| `modelValue?`     | `RadioGroupValue`            | `—`          | 当前选中值；传入时受控。                      |
| `defaultValue?`   | `RadioGroupValue`            | `—`          | 非受控时的初始选中值。                        |
| `options?`        | `RadioOption[]`              | `[]`         | 选项列表。                                    |
| `direction?`      | `'horizontal' \| 'vertical'` | `'vertical'` | 排列方向。                                    |
| `disabled?`       | `boolean`                    | `false`      | 是否整体禁用。                                |
| `readonly?`       | `boolean`                    | `false`      | 是否只读；可聚焦但不可更改。                  |
| `required?`       | `boolean`                    | `false`      | 原生 required。                               |
| `name?`           | `string`                     | `''`         | 原生 name；未传时自动生成，保证同组键盘行为。 |
| `id?`             | `string`                     | `—`          | 根元素 id。                                   |
| `ariaLabel?`      | `string`                     | `''`         | 可访问名称；无可见分组标题时使用。            |
| `ariaLabelledby?` | `string`                     | `''`         | 关联可见分组标题的 id。                       |
| `size?`           | `'sm' \| 'md' \| 'lg'`       | `'md'`       | 尺寸。                                        |
| `variant?`        | `'default' \| 'button'`      | `'default'`  | 外观；按钮样式适合紧凑的互斥选择。            |

### 事件

| 事件                | 参数                       | 说明               |
| ------------------- | -------------------------- | ------------------ |
| `update:modelValue` | `[value: RadioGroupValue]` | 选中值变化。       |
| `change`            | `[value: RadioGroupValue]` | 选中值变化后触发。 |

### 实例方法

| 方法    | 类型                  | 说明                                           |
| ------- | --------------------- | ---------------------------------------------- |
| `root`  | `HTMLElement \| null` | 根元素。                                       |
| `focus` | `() => void`          | 聚焦当前选中项；没有选中项时聚焦第一个可用项。 |
| `blur`  | `() => void`          | 失焦。                                         |

### 插槽

| 插槽     | 参数                                                           | 说明             |
| -------- | -------------------------------------------------------------- | ---------------- |
| `option` | `option: RadioOption`<br>`index: number`<br>`checked: boolean` | 自定义选项内容。 |

### 类型定义

#### `RadioGroupValue`

单选项值。

```ts
string | number | boolean;
```

#### `RadioOption`

单选项。

| 字段        | 类型              | 默认值  | 说明       |
| ----------- | ----------------- | ------- | ---------- |
| `label`     | `string`          | `—`     | 可见标签。 |
| `value`     | `RadioGroupValue` | `—`     | 选项值。   |
| `disabled?` | `boolean`         | `false` | 是否禁用。 |
