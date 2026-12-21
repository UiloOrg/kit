---
name: uilo-kit-zh-cn-date-picker
description: "选择日期、月份、年份或季度，支持范围选择、单月范围、自定义格式、可选区间、清空、日期格插槽与触屏底部面板。"
---
# UDatePicker 日期选择器

- 包：`@uilo/kit-date-picker`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/date-picker
- 分类：表单

选择日期、月份、年份或季度，支持范围选择、单月范围、自定义格式、可选区间、清空、日期格插槽与触屏底部面板。

## 安装

```bash
pnpm add @uilo/kit-date-picker
```

## 使用

```ts
import { UDatePicker } from '@uilo/kit-date-picker';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');
const changes = ref(0);
</script>

<template>
  <div class="demo">
    <UDatePicker
      v-model="value"
      clearable
      placeholder="选择日期"
      label="日期"
      @change="changes += 1"
    />
    <code class="demo__value">{{ value instanceof Date ? value.toISOString() : value }}</code>
    <span class="demo__hint">change 次数：{{ changes }}</span>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-360);
}

.demo__value {
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}

.demo__hint {
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 类型与格式

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const date = ref<Date | string | null>('2026-06-15');
const month = ref<Date | null>(new Date(2026, 5, 1));
const year = ref<Date | null>(new Date(2026, 0, 1));
const quarter = ref<Date | null>(new Date(2026, 3, 1));
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">类型与格式</h3>
    <div class="demo">
      <UDatePicker v-model="date" type="date" format="yyyy/MM/dd" placeholder="日期" label="日期" />
      <UDatePicker v-model="month" type="month" placeholder="月份" label="月份" />
      <UDatePicker v-model="year" type="year" placeholder="年份" label="年份" />
      <UDatePicker v-model="quarter" type="quarter" placeholder="季度" label="季度" />
    </div>
  </section>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo > * {
  width: var(--uilo-size-240);
  max-width: 100%;
}

.demo-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 范围选择

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const dual = ref<[Date, Date | null]>([new Date(2026, 5, 10), null]);
const single = ref<[Date, Date | null]>([new Date(2026, 5, 10), null]);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">双月范围与确认</h3>
      <UDatePicker
        v-model="dual"
        range
        need-confirm
        show-week-numbers
        show-today
        today-label="今天"
        :max-range="31"
        :first-day-of-week="0"
        range-start-label="开始"
        range-end-label="结束"
        range-hint="最多选择 31 天"
        clearable
        placeholder="选择区间"
        label="日期范围"
      />
      <p class="demo__hint">宽容器内并排双月，窄容器自动回退为单月；选择后点击确认提交。</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">单月范围</h3>
      <UDatePicker
        v-model="single"
        range
        single-panel
        need-confirm
        :max-range="31"
        range-start-label="开始"
        range-end-label="结束"
        clearable
        placeholder="选择单月"
        label="单月范围"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
  min-width: 0;
}

.demo-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item > :deep(.u-date-picker__host) {
  max-width: var(--uilo-size-360);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 可输入

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');
</script>

<template>
  <div class="demo">
    <UDatePicker
      v-model="value"
      editable
      format="yyyy/MM/dd"
      placeholder="输入或选择日期"
      label="日期"
    />
    <p class="demo__hint">可直接输入 yyyy/MM/dd，回车或失焦提交；非法输入回退并标记错误。</p>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: var(--uilo-size-280);
  max-width: 100%;
}

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 快捷选择

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');

const startOfToday = (): Date => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

const shortcuts = [
  { label: '今天', value: startOfToday },
  {
    label: '近 7 天',
    value: (): [Date, Date] => {
      const end = startOfToday();
      const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 6);
      return [start, end];
    },
  },
  {
    label: '本月',
    value: (): [Date, Date] => {
      const now = new Date();
      return [
        new Date(now.getFullYear(), now.getMonth(), 1),
        new Date(now.getFullYear(), now.getMonth() + 1, 0),
      ];
    },
  },
];
</script>

<template>
  <div class="demo">
    <UDatePicker
      v-model="value"
      :shortcuts="shortcuts"
      show-today
      today-label="今天"
      clearable
      placeholder="选择日期"
      label="快捷选择"
    />
    <p class="demo__hint">面板内提供快捷项，底部提供回到今天按钮。</p>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: var(--uilo-size-280);
  max-width: 100%;
}

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 尺寸

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const small = ref<Date | null>(new Date(2026, 5, 15));
const medium = ref<Date | null>(new Date(2026, 5, 15));
const large = ref<Date | null>(new Date(2026, 5, 15));
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">尺寸</h3>
    <div class="demo">
      <UDatePicker v-model="small" size="sm" placeholder="sm" label="小号" />
      <UDatePicker v-model="medium" size="md" placeholder="md" label="中号" />
      <UDatePicker v-model="large" size="lg" placeholder="lg" label="大号" />
    </div>
  </section>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo > * {
  width: var(--uilo-size-220);
  max-width: 100%;
}

.demo-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 状态

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const disabledValue = ref<Date | null>(new Date(2026, 5, 15));
const readonlyValue = ref<Date | null>(new Date(2026, 5, 15));
const invalidValue = ref<Date | null>(new Date(2026, 5, 15));
const requiredValue = ref<Date | null>(null);
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">状态</h3>
    <div class="demo">
      <UDatePicker v-model="disabledValue" disabled placeholder="禁用" label="禁用" />
      <UDatePicker v-model="readonlyValue" read-only placeholder="只读" label="只读" />
      <UDatePicker v-model="invalidValue" invalid placeholder="错误" label="错误" />
      <UDatePicker v-model="requiredValue" required placeholder="必填" label="必填" />
    </div>
  </section>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo > * {
  width: var(--uilo-size-220);
  max-width: 100%;
}

.demo-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 可选区间与禁用

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const value = ref<Date | null>(new Date(2026, 5, 15));
const min = new Date(2026, 0, 1);
const max = new Date(2026, 11, 31);
const disableWeekend = (date: Date): boolean => date.getDay() === 0 || date.getDay() === 6;
</script>

<template>
  <div class="demo">
    <UDatePicker
      v-model="value"
      :min="min"
      :max="max"
      :disabled-date="disableWeekend"
      clearable
      placeholder="仅工作日"
      label="可选区间"
    />
    <p class="demo__hint">仅 2026 年且仅工作日可选，其余日期不可选。</p>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: var(--uilo-size-280);
  max-width: 100%;
}

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 内部组件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');
</script>

<template>
  <div class="demo">
    <UDatePicker
      v-model="value"
      placement="top"
      :sub-components="{ calendar: { props: { showWeekNumbers: true } } }"
      placeholder="顶部弹出并透传日历"
      label="内部组件"
    >
      <template #sub-component-popover-title>面板标题</template>
      <template #sub-component-calendar-cell="{ dayNumber }">
        <span class="demo__cell">{{ dayNumber }}</span>
      </template>
    </UDatePicker>
    <p class="demo__hint">
      通过 subComponents 打开日历周序号，并用 sub-component-popover-title 与
      sub-component-calendar-cell 覆盖内部插槽。
    </p>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: var(--uilo-size-280);
  max-width: 100%;
}

.demo__cell {
  font-variant-numeric: tabular-nums;
}

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 面板模式

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const auto = ref<Date | null>(new Date(2026, 5, 15));
const popover = ref<Date | null>(new Date(2026, 5, 15));
const sheet = ref<Date | null>(new Date(2026, 5, 15));
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">面板模式</h3>
    <div class="demo">
      <UDatePicker v-model="auto" mobile-mode="auto" placeholder="auto" label="自动" />
      <UDatePicker v-model="popover" mobile-mode="popover" placeholder="popover" label="浮层" />
      <UDatePicker v-model="sheet" mobile-mode="sheet" placeholder="sheet" label="底部面板" />
    </div>
  </section>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo > * {
  width: var(--uilo-size-220);
  max-width: 100%;
}

.demo-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 事件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker, type DatePickerValue } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');
const events = ref<string[]>([]);

const record = (entry: string): void => {
  events.value = [entry, ...events.value].slice(0, 6);
};

const onChange = (next: DatePickerValue): void => {
  record(`change: ${Array.isArray(next) ? next.map(String).join(' ~ ') : String(next)}`);
};
</script>

<template>
  <div class="demo">
    <UDatePicker
      v-model="value"
      clearable
      placeholder="选择日期"
      label="事件日志"
      @change="onChange"
      @clear="record('clear')"
      @visible-change="record(`visibleChange: ${$event}`)"
      @panel-change="record(`panelChange: ${$event.getFullYear()}-${$event.getMonth() + 1}`)"
    />
    <ul class="demo__log">
      <li v-for="(item, index) in events" :key="index">{{ item }}</li>
    </ul>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: var(--uilo-size-280);
  max-width: 100%;
}

.demo__log {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  margin: 0;
  padding: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  list-style: none;
}
</style>
```

## API

### 属性

| 属性            | 类型                      | 默认值      | 说明             |
| --------------- | ------------------------- | ----------- | ---------------- |
| `unit`          | `UnitListType`            | `—`         | 列表类型。       |
| `anchor?`       | `Date \| string \| null`  | `undefined` | 受控参照日期。   |
| `start?`        | `Date \| string \| null`  | `null`      | 已选起始值。     |
| `end?`          | `Date \| string \| null`  | `null`      | 已选结束值。     |
| `min?`          | `Date \| string \| null`  | `—`         | 可选最早日期。   |
| `max?`          | `Date \| string \| null`  | `—`         | 可选最晚日期。   |
| `mode?`         | `'single' \| 'range'`     | `'single'`  | 选择模式。       |
| `disabledDate?` | `(date: Date) => boolean` | `—`         | 自定义禁用规则。 |
| `disabled?`     | `boolean`                 | `false`     | 是否禁用。       |
| `label?`        | `string`                  | `''`        | 可访问名称。     |

### 事件

| 事件         | 参数             | 说明           |
| ------------ | ---------------- | -------------- |
| `select`     | `[date: Date]`   | 选中某个单位。 |
| `pageChange` | `[anchor: Date]` | 展示页变化。   |

### 实例方法

| 方法            | 类型                                                                          | 说明           |
| --------------- | ----------------------------------------------------------------------------- | -------------- |
| `root`          | `HTMLElement \| null`                                                         | 触发器根元素。 |
| `subComponents` | `{     popover: PopoverExpose \| null;     drawer: DrawerExpose \| null;   }` | 内部组件实例。 |
| `focus`         | `() => void`                                                                  | 聚焦触发器。   |
| `open`          | `() => void`                                                                  | 打开面板。     |
| `close`         | `() => void`                                                                  | 关闭面板。     |
| `clear`         | `() => void`                                                                  | 清空值。       |

### 插槽

| 插槽                          | 参数 | 说明                     |
| ----------------------------- | ---- | ------------------------ |
| `sub-component-popover-title` | —    | 透传内部气泡标题插槽。   |
| `sub-component-calendar-cell` | —    | 透传内部日历日期格插槽。 |

### 类型定义

#### `UnitListType`

单位列表类型：月、年、季度。

```ts
'month' | 'year' | 'quarter';
```
