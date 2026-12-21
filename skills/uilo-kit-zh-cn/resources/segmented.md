---
name: uilo-kit-zh-cn-segmented
description: "在少量互斥选项之间快速切换，支持受控、尺寸、块级、禁用与方向键导航。"
---
# USegmented 分段控制器

- 包：`@uilo/kit-segmented`
- 起始版本：0.2.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/segmented
- 分类：导航

在少量互斥选项之间快速切换，支持受控、尺寸、块级、禁用与方向键导航。

## 安装

```bash
pnpm add @uilo/kit-segmented
```

## 使用

```ts
import { USegmented } from '@uilo/kit-segmented';
```

## 示例

### BasicDemo

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USegmented } from '@uilo/kit-segmented';

const view = ref<string | number>('list');

const options = [
  { label: '列表', value: 'list' },
  { label: '卡片', value: 'grid' },
  { label: '时间线', value: 'timeline' },
];
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">受控</h3>
      <USegmented v-model="view" :options="options" aria-label="视图模式" />
      <p class="hint">当前：{{ view }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">非受控与尺寸</h3>
      <USegmented :default-value="'list'" :options="options" size="sm" />
      <USegmented :default-value="'grid'" :options="options" size="lg" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">块级</h3>
      <USegmented block :default-value="'list'" :options="options" aria-label="块级视图" />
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

### 块级、禁用与自定义内容

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USegmented } from '@uilo/kit-segmented';

const mode = ref<string | number>('day');
const custom = ref<string | number>('chart');
const lastChange = ref('');

const onChange = (value: string | number): void => {
  lastChange.value = String(value);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">禁用选项与整组</h3>
      <USegmented
        v-model="mode"
        :options="[
          { label: '日', value: 'day' },
          { label: '周', value: 'week' },
          { label: '月', value: 'month', disabled: true },
        ]"
        aria-label="统计周期"
      />
      <USegmented
        disabled
        :model-value="'day'"
        :options="[
          { label: '日', value: 'day' },
          { label: '周', value: 'week' },
        ]"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义选项内容</h3>
      <USegmented
        v-model="custom"
        :options="[
          { label: '图表', value: 'chart' },
          { label: '表格', value: 'table' },
        ]"
        @change="onChange"
      >
        <template #option="{ option, selected }">
          <svg
            class="option-icon"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            aria-hidden="true"
          >
            <path
              v-if="option.value === 'chart'"
              d="M3 13V7M8 13V3M13 13v-4"
              stroke-linecap="round"
            />
            <path
              v-else
              d="M3 4h10v8H3zM3 7h10M6 4v8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          {{ option.label }}
          <span v-if="selected" class="selected-mark" aria-hidden="true">·</span>
        </template>
      </USegmented>
      <p class="hint">最近切换：{{ lastChange || '无' }}</p>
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
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.option-icon {
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
}

.selected-mark {
  color: var(--uilo-color-action-primary);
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

| 属性            | 类型                | 默认值  | 说明                           |
| --------------- | ------------------- | ------- | ------------------------------ |
| `modelValue?`   | `SegmentedValue`    | `—`     | 当前值；传入时受控。           |
| `defaultValue?` | `SegmentedValue`    | `—`     | 非受控时的初始值。             |
| `options?`      | `SegmentedOption[]` | `[]`    | 选项列表。                     |
| `disabled?`     | `boolean`           | `false` | 禁用整个控件。                 |
| `size?`         | `SegmentedSize`     | `'md'`  | 尺寸。                         |
| `block?`        | `boolean`           | `false` | 是否占满父容器宽度并均分选项。 |
| `ariaLabel?`    | `string`            | `''`    | 控件组的无障碍名称。           |

### 事件

| 事件                | 参数                      | 说明                 |
| ------------------- | ------------------------- | -------------------- |
| `update:modelValue` | `[value: SegmentedValue]` | 选中值变化。         |
| `change`            | `[value: SegmentedValue]` | 用户操作后的选中值。 |

### 插槽

| 插槽     | 参数 | 说明             |
| -------- | ---- | ---------------- |
| `option` | —    | 自定义选项内容。 |

### 类型定义

#### `SegmentedValue`

分段值。

```ts
string | number;
```

#### `SegmentedOption`

分段选项。

| 字段        | 类型             | 默认值 | 说明             |
| ----------- | ---------------- | ------ | ---------------- |
| `label`     | `string`         | `—`    | 选项文案。       |
| `value`     | `SegmentedValue` | `—`    | 选项值。         |
| `disabled?` | `boolean`        | `—`    | 是否禁用该选项。 |

#### `SegmentedSize`

分段控制器尺寸。

```ts
'sm' | 'md' | 'lg';
```

#### `SegmentedSlotProps`

分段控制器插槽参数。

| 字段       | 类型              | 默认值 | 说明 |
| ---------- | ----------------- | ------ | ---- |
| `option`   | `SegmentedOption` | `—`    | —    |
| `selected` | `boolean`         | `—`    | —    |
