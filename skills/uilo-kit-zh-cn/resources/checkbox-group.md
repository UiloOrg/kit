---
name: uilo-kit-zh-cn-checkbox-group
description: "管理一组复选值，支持选项列表、自定义插槽、全选半选、最少/最多选择与禁用。"
---
# UCheckboxGroup 复选框组

- 包：`@uilo/kit-checkbox-group`
- 起始版本：0.2.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/checkbox-group
- 分类：表单

管理一组复选值，支持选项列表、自定义插槽、全选半选、最少/最多选择与禁用。

## 安装

```bash
pnpm add @uilo/kit-checkbox-group
```

## 使用

```ts
import { UCheckboxGroup } from '@uilo/kit-checkbox-group';
```

## 示例

### BasicDemo

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCheckboxGroup } from '@uilo/kit-checkbox-group';

const selected = ref<(string | number)[]>(['read']);

const options = [
  { label: '读取', value: 'read' },
  { label: '写入', value: 'write' },
  { label: '删除', value: 'delete' },
  { label: '管理成员', value: 'manage' },
];
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">受控与横向排列</h3>
      <UCheckboxGroup
        v-model="selected"
        :options="options"
        name="permission"
        aria-label="权限范围"
      />
      <p class="hint">已选择：{{ selected.join('、') || '无' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">非受控、纵向与小尺寸</h3>
      <UCheckboxGroup
        :default-value="['email']"
        direction="vertical"
        size="sm"
        :options="[
          { label: '邮件通知', value: 'email' },
          { label: '站内通知', value: 'inbox' },
          { label: '桌面通知', value: 'desktop', disabled: true },
        ]"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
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

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 全选、限制与自定义

```vue
<script setup lang="ts">
import { UCheckbox } from '@uilo/kit-checkbox';
import { ref } from 'vue';

import { UCheckboxGroup } from '@uilo/kit-checkbox-group';

const all = ref<(string | number)[]>(['design']);
const limited = ref<(string | number)[]>(['one']);
const custom = ref<(string | number)[]>(['custom-a']);
const lastChange = ref('');

const onChange = (value: (string | number)[]): void => {
  lastChange.value = value.length ? value.join('、') : '无';
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">全选与半选</h3>
      <UCheckboxGroup
        v-model="all"
        select-all
        select-all-label="全选技能"
        :options="[
          { label: '设计', value: 'design' },
          { label: '前端', value: 'frontend' },
          { label: '后端', value: 'backend' },
          { label: '测试', value: 'qa', disabled: true },
        ]"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">最少与最多选择</h3>
      <UCheckboxGroup
        v-model="limited"
        :min="1"
        :max="2"
        :options="[
          { label: '选项一', value: 'one' },
          { label: '选项二', value: 'two' },
          { label: '选项三', value: 'three' },
        ]"
      />
      <p class="hint">已选 {{ limited.length }} 项，限制 1 至 2 项</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义插槽与事件</h3>
      <UCheckboxGroup v-model="custom" :aria-label="'自定义选项'" @change="onChange">
        <template #default="{ isChecked, toggle, isDisabled }">
          <UCheckbox
            :model-value="isChecked('custom-a')"
            :disabled="isDisabled('custom-a')"
            label="自定义 A"
            @update:model-value="toggle('custom-a')"
          />
          <UCheckbox
            :model-value="isChecked('custom-b')"
            :disabled="isDisabled('custom-b')"
            label="自定义 B"
            @update:model-value="toggle('custom-b')"
          />
        </template>
      </UCheckboxGroup>
      <p class="hint">最近变化：{{ lastChange || '无' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">禁用整组</h3>
      <UCheckboxGroup
        disabled
        :model-value="['read']"
        :options="[
          { label: '读取', value: 'read' },
          { label: '写入', value: 'write' },
        ]"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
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

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性              | 类型                     | 默认值                     | 说明                                          |
| ----------------- | ------------------------ | -------------------------- | --------------------------------------------- |
| `modelValue?`     | `CheckboxValue[]`        | `—`                        | 选中值集合；传入时受控。                      |
| `defaultValue?`   | `CheckboxValue[]`        | `[]`                       | 非受控时的初始选中值。                        |
| `options?`        | `CheckboxOption[]`       | `[]`                       | 选项列表；为空时使用默认插槽自定义。          |
| `disabled?`       | `boolean`                | `false`                    | 禁用整个组。                                  |
| `direction?`      | `CheckboxGroupDirection` | `'horizontal'`             | 排列方向。                                    |
| `min?`            | `number`                 | `0`                        | 最少选中数量。                                |
| `max?`            | `number`                 | `Number.POSITIVE_INFINITY` | 最多选中数量。                                |
| `name?`           | `string`                 | `''`                       | 原生 name。                                   |
| `ariaLabel?`      | `string`                 | `''`                       | 组的无障碍名称。                              |
| `selectAll?`      | `boolean`                | `false`                    | 是否显示全选复选框；仅在 options 模式下生效。 |
| `selectAllLabel?` | `string`                 | `''`                       | 全选复选框文案；为空时不渲染全选。            |
| `size?`           | `CheckboxGroupSize`      | `'md'`                     | 尺寸。                                        |

### 事件

| 事件                | 参数                       | 说明                   |
| ------------------- | -------------------------- | ---------------------- |
| `update:modelValue` | `[value: CheckboxValue[]]` | 选中集合变化。         |
| `change`            | `[value: CheckboxValue[]]` | 用户操作后的选中集合。 |

### 插槽

| 插槽      | 参数 | 说明               |
| --------- | ---- | ------------------ |
| `default` | —    | 自定义复选框列表。 |

### 类型定义

#### `CheckboxValue`

复选框值。

```ts
string | number;
```

#### `CheckboxOption`

复选框选项。

| 字段        | 类型            | 默认值 | 说明             |
| ----------- | --------------- | ------ | ---------------- |
| `label`     | `string`        | `—`    | 选项文案。       |
| `value`     | `CheckboxValue` | `—`    | 选项值。         |
| `disabled?` | `boolean`       | `—`    | 是否禁用该选项。 |

#### `CheckboxGroupDirection`

排列方向。

```ts
'horizontal' | 'vertical';
```

#### `CheckboxGroupSize`

复选框组尺寸。

```ts
'sm' | 'md' | 'lg';
```

#### `CheckboxGroupSlotProps`

复选框组插槽参数。

| 字段         | 类型                                | 默认值 | 说明                 |
| ------------ | ----------------------------------- | ------ | -------------------- |
| `isChecked`  | `(value: CheckboxValue) => boolean` | `—`    | 判断某个值是否选中。 |
| `toggle`     | `(value: CheckboxValue) => void`    | `—`    | 切换某个值。         |
| `isDisabled` | `(value: CheckboxValue) => boolean` | `—`    | 判断某个值是否禁用。 |
