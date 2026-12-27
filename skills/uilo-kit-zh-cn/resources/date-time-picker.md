---
name: uilo-kit-zh-cn-date-time-picker
description: "在同一个面板内组合日历与时间列选择日期时间，支持步长、可选区间、清空与触屏分段面板。"
---
# UDateTimePicker 日期时间选择器

- 包：`@uilo/kit-date-time-picker`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/date-time-picker
- 分类：表单

在同一个面板内组合日历与时间列选择日期时间，支持步长、可选区间、清空与触屏分段面板。

## 安装

```bash
pnpm add @uilo/kit-date-time-picker
```

## 使用

```ts
import { UDateTimePicker } from '@uilo/kit-date-time-picker';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | string | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <label id="basic-datetime-label" class="demo__label" for="basic-datetime">日期时间</label>
    <UDateTimePicker
      id="basic-datetime"
      v-model="value"
      clearable
      placeholder="选择日期时间"
      label="日期时间"
      aria-labelledby="basic-datetime-label"
      aria-describedby="basic-datetime-hint"
      date-label="日期"
      time-label="时间"
      hour-label="小时"
      minute-label="分钟"
    />
    <p id="basic-datetime-hint" class="demo__hint">在同一个面板内选择日期与时间。</p>
    <code class="demo__value">{{ value instanceof Date ? value.toISOString() : value }}</code>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: var(--uilo-size-360);
  max-width: 100%;
}

.demo__label {
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
}

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}

.demo__value {
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 尺寸

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const small = ref<Date | null>(new Date(2026, 5, 15, 9, 0));
const medium = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const large = ref<Date | null>(new Date(2026, 5, 15, 10, 0));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="small"
        size="sm"
        label="小号"
        hour-label="小时"
        minute-label="分钟"
      />
      <UDateTimePicker
        v-model="medium"
        size="md"
        label="中号"
        hour-label="小时"
        minute-label="分钟"
      />
      <UDateTimePicker
        v-model="large"
        size="lg"
        label="大号"
        hour-label="小时"
        minute-label="分钟"
      />
    </div>
  </div>
</template>

<style scoped>
.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### 状态

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const normal = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const disabled = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const readonly = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const invalid = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="normal"
        required
        label="必填"
        hour-label="小时"
        minute-label="分钟"
      />
      <UDateTimePicker
        v-model="disabled"
        disabled
        label="禁用"
        hour-label="小时"
        minute-label="分钟"
      />
      <UDateTimePicker
        v-model="readonly"
        read-only
        label="只读"
        hour-label="小时"
        minute-label="分钟"
      />
      <UDateTimePicker
        v-model="invalid"
        invalid
        label="错误"
        hour-label="小时"
        minute-label="分钟"
      />
    </div>
  </div>
</template>

<style scoped>
.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### 时分秒

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(new Date(2026, 5, 15, 9, 30, 15));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="value"
        format="yyyy-MM-dd HH:mm:ss"
        show-now
        now-label="现在"
        clearable
        placeholder="yyyy-MM-dd HH:mm:ss"
        label="带秒"
        hour-label="小时"
        minute-label="分钟"
        second-label="秒"
      />
    </div>
  </div>
</template>

<style scoped>
.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-280);
  max-width: 100%;
}
</style>
```

### 可选区间

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(new Date(2026, 5, 15, 9, 30));

const disableWeekend = (date: Date): boolean => date.getDay() === 0 || date.getDay() === 6;
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="value"
        :min="new Date(2026, 0, 1)"
        :max="new Date(2026, 11, 31)"
        min-time="08:00"
        max-time="18:00"
        :disabled-date="disableWeekend"
        clearable
        placeholder="仅工作日 08:00–18:00"
        label="可选区间"
        hour-label="小时"
        minute-label="分钟"
      />
    </div>
  </div>
</template>

<style scoped>
.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-280);
  max-width: 100%;
}
</style>
```

### 步长

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const minute = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const hour = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const second = ref<Date | null>(new Date(2026, 5, 15, 9, 30, 0));
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">分钟步长</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="minute"
          :step="15"
          placeholder="每 15 分钟"
          label="分钟步长"
          hour-label="小时"
          minute-label="分钟"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">小时步长</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="hour"
          :hour-step="2"
          placeholder="每 2 小时"
          label="小时步长"
          hour-label="小时"
          minute-label="分钟"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">秒步长</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="second"
          format="yyyy-MM-dd HH:mm:ss"
          :second-step="10"
          placeholder="每 10 秒"
          label="秒步长"
          hour-label="小时"
          minute-label="分钟"
          second-label="秒"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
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

.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-280);
  max-width: 100%;
}
</style>
```

### 禁用选项

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const partial = ref<Date | null>(new Date(2026, 5, 15, 10, 0));
const hidden = ref<Date | null>(new Date(2026, 5, 15, 10, 0));

const disabledHours = (): number[] => [0, 1, 2, 3, 4, 5];
const disabledMinutes = (hour: number): number[] => (hour === 10 ? [0, 15, 30, 45] : []);
const disabledSeconds = (hour: number, minute: number): number[] =>
  hour === 10 && minute === 10 ? [0, 15, 30, 45] : [];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">禁用部分时间</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="partial"
          format="yyyy-MM-dd HH:mm:ss"
          :disabled-hours="disabledHours"
          :disabled-minutes="disabledMinutes"
          :disabled-seconds="disabledSeconds"
          label="禁用部分时间"
          hour-label="小时"
          minute-label="分钟"
          second-label="秒"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">隐藏禁用时间</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="hidden"
          hide-disabled-options
          :disabled-hours="disabledHours"
          :disabled-minutes="disabledMinutes"
          label="隐藏禁用时间"
          hour-label="小时"
          minute-label="分钟"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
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

.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-280);
  max-width: 100%;
}
</style>
```

### 初始时间

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(null);
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="value"
        default-time="08:30"
        placeholder="默认 08:30"
        label="初始时间"
        hour-label="小时"
        minute-label="分钟"
      />
    </div>
  </div>
</template>

<style scoped>
.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-280);
  max-width: 100%;
}
</style>
```

### 快捷按钮

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="value"
        show-today
        today-label="今天"
        show-now
        now-label="现在"
        clearable
        placeholder="选择日期时间"
        label="快捷按钮"
        hour-label="小时"
        minute-label="分钟"
      />
    </div>
  </div>
</template>

<style scoped>
.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-280);
  max-width: 100%;
}
</style>
```

### 日历显示

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const withWeeks = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const sundayFirst = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="withWeeks"
        show-week-numbers
        placeholder="显示周序号"
        label="周序号"
        hour-label="小时"
        minute-label="分钟"
      />
      <UDateTimePicker
        v-model="sundayFirst"
        :first-day-of-week="0"
        placeholder="周日开始"
        label="周起始"
        hour-label="小时"
        minute-label="分钟"
      />
    </div>
  </div>
</template>

<style scoped>
.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-280);
  max-width: 100%;
}
</style>
```

### 确认提交

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="value"
        need-confirm
        clearable
        placeholder="确认后提交"
        label="确认提交"
        hour-label="小时"
        minute-label="分钟"
      />
    </div>
  </div>
</template>

<style scoped>
.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-280);
  max-width: 100%;
}
</style>
```

### 滚动提交

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="value"
        need-confirm
        :change-on-scroll="false"
        placeholder="滚动后点击确认"
        label="滚动不提交"
        hour-label="小时"
        minute-label="分钟"
      />
    </div>
  </div>
</template>

<style scoped>
.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-280);
  max-width: 100%;
}
</style>
```

### 内部组件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="value"
        placement="top"
        mobile-mode="popover"
        :sub-components="{
          calendar: { props: { firstDayOfWeek: 0 } },
          columns: { props: { step: 30 } },
        }"
        placeholder="30 分钟步长"
        label="内部组件"
        hour-label="小时"
        minute-label="分钟"
      >
        <template #sub-component-popover-title>面板标题</template>
      </UDateTimePicker>
      <UDateTimePicker
        v-model="value"
        mobile-mode="sheet"
        mobile-layout="stacked"
        placeholder="底部面板"
        label="底部面板"
        hour-label="小时"
        minute-label="分钟"
      />
      <UDateTimePicker
        v-model="value"
        mobile-layout="tabs"
        date-label="日期"
        time-label="时间"
        placeholder="分段布局"
        label="分段布局"
        hour-label="小时"
        minute-label="分钟"
      />
    </div>
  </div>
</template>

<style scoped>
.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-280);
  max-width: 100%;
}
</style>
```

### 事件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const events = ref<string[]>([]);

const log = (entry: string): void => {
  events.value = [entry, ...events.value].slice(0, 4);
};
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="value"
        clearable
        placeholder="选择日期时间"
        label="事件"
        hour-label="小时"
        minute-label="分钟"
        @change="log('change')"
        @clear="log('clear')"
        @visible-change="log('visible change')"
      />
    </div>
    <ul class="demo__log">
      <li v-for="(item, index) in events" :key="index">{{ item }}</li>
    </ul>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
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

| 属性                   | 类型                                         | 默认值               | 说明                                                          |
| ---------------------- | -------------------------------------------- | -------------------- | ------------------------------------------------------------- |
| `modelValue?`          | `DateTimePickerModelValue`                   | `null`               | 双向绑定值；接受 `Date` 或 ISO 字符串，变化时输出 `Date`。    |
| `format?`              | `string`                                     | `'yyyy-MM-dd HH:mm'` | 展示格式，同时决定是否出现秒列。                              |
| `min?`                 | `Date \| string \| null`                     | `—`                  | 可选最早日期时间。                                            |
| `max?`                 | `Date \| string \| null`                     | `—`                  | 可选最晚日期时间。                                            |
| `minTime?`             | `string \| null`                             | `—`                  | 时间列可选最早时间。                                          |
| `maxTime?`             | `string \| null`                             | `—`                  | 时间列可选最晚时间。                                          |
| `step?`                | `number`                                     | `1`                  | 分钟步长。                                                    |
| `hourStep?`            | `number`                                     | `1`                  | 小时步长。                                                    |
| `secondStep?`          | `number`                                     | `1`                  | 秒步长。                                                      |
| `defaultTime?`         | `string \| null`                             | `null`               | 空值时的初始时间，作为时间列基准。                            |
| `changeOnScroll?`      | `boolean`                                    | `true`               | 滚动时是否即时提交选中。                                      |
| `hideDisabledOptions?` | `boolean`                                    | `false`              | 是否隐藏不可选选项。                                          |
| `disabledHours?`       | `() => number[]`                             | `—`                  | 返回禁用的小时列表。                                          |
| `disabledMinutes?`     | `(hour: number) => number[]`                 | `—`                  | 返回指定小时下禁用的分钟列表。                                |
| `disabledSeconds?`     | `(hour: number, minute: number) => number[]` | `—`                  | 返回指定时分下禁用的秒列表。                                  |
| `disabledDate?`        | `(date: Date) => boolean`                    | `—`                  | 自定义禁用日期规则。                                          |
| `firstDayOfWeek?`      | `0 \| 1`                                     | `1`                  | 周起始日，0 为周日、1 为周一。                                |
| `showWeekNumbers?`     | `boolean`                                    | `false`              | 是否显示 ISO 周序号。                                         |
| `showToday?`           | `boolean`                                    | `false`              | 是否显示“今天”按钮。                                          |
| `todayLabel?`          | `string`                                     | `''`                 | 今天按钮文案；为空时只显示图标。                              |
| `showNow?`             | `boolean`                                    | `false`              | 是否显示“现在”按钮。                                          |
| `nowLabel?`            | `string`                                     | `''`                 | “现在”按钮文案；为空时只显示图标。                            |
| `needConfirm?`         | `boolean`                                    | `false`              | 是否展示确认按钮；开启后选择写入草稿，确认后提交。            |
| `clearable?`           | `boolean`                                    | `false`              | 是否可清除。                                                  |
| `disabled?`            | `boolean`                                    | `false`              | 是否禁用。                                                    |
| `readOnly?`            | `boolean`                                    | `false`              | 是否只读。                                                    |
| `required?`            | `boolean`                                    | `false`              | 是否必填（ARIA）。                                            |
| `invalid?`             | `boolean`                                    | `false`              | 错误态。                                                      |
| `size?`                | `'sm' \| 'md' \| 'lg'`                       | `'md'`               | 尺寸档位。                                                    |
| `placeholder?`         | `string`                                     | `''`                 | 占位文案。                                                    |
| `label?`               | `string`                                     | `''`                 | 可访问名称。                                                  |
| `dateLabel?`           | `string`                                     | `''`                 | 触屏分段：日期段标题。                                        |
| `timeLabel?`           | `string`                                     | `''`                 | 触屏分段：时间段标题。                                        |
| `hourLabel?`           | `string`                                     | `''`                 | 小时列可访问名称。                                            |
| `minuteLabel?`         | `string`                                     | `''`                 | 分钟列可访问名称。                                            |
| `secondLabel?`         | `string`                                     | `''`                 | 秒列可访问名称。                                              |
| `mobileLayout?`        | `'auto' \| 'stacked' \| 'tabs'`              | `'auto'`             | 触屏布局：auto 在两个分段标题都存在时使用分段，否则纵向堆叠。 |
| `ariaLabelledby?`      | `string`                                     | `''`                 | 关联可见标签的 id。                                           |
| `ariaDescribedby?`     | `string`                                     | `''`                 | 关联提示或错误文本的 id。                                     |
| `id?`                  | `string`                                     | `''`                 | 原生 id。                                                     |
| `placement?`           | `'bottom' \| 'top'`                          | `'bottom'`           | 浮层出现位置。                                                |
| `mobileMode?`          | `'auto' \| 'popover' \| 'sheet'`             | `—`                  | 面板出现方式。                                                |
| `subComponents?`       | `SubComponents`                              | `{}`                 | 内部组件配置。                                                |

### 事件

| 事件                | 参数                           | 说明           |
| ------------------- | ------------------------------ | -------------- |
| `update:modelValue` | `[value: DateTimePickerValue]` | 绑定值变化。   |
| `change`            | `[value: DateTimePickerValue]` | 值确认变化。   |
| `clear`             | `[]`                           | 清空。         |
| `visibleChange`     | `[open: boolean]`              | 面板显隐变化。 |

### 实例方法

| 方法            | 类型                                                                          | 说明           |
| --------------- | ----------------------------------------------------------------------------- | -------------- |
| `root`          | `HTMLElement \| null`                                                         | 触发器根元素。 |
| `subComponents` | `{     popover: PopoverExpose \| null;     drawer: DrawerExpose \| null;   }` | 内部组件实例。 |
| `focus`         | `() => void`                                                                  | 聚焦触发器。   |
| `open`          | `() => void`                                                                  | 打开面板。     |
| `close`         | `() => void`                                                                  | 关闭面板。     |
| `clear`         | `() => void`                                                                  | 清空值。       |

### 类型定义

#### `DateTimePickerModelValue`

日期时间选择器双向绑定值；接受 `Date` 或 ISO 字符串，变化时输出 `Date`。

```ts
Date | string | null;
```

#### `SubComponents`

内部组件配置。

| 字段        | 类型                         | 默认值 | 说明         |
| ----------- | ---------------------------- | ------ | ------------ |
| `popover?`  | `DateTimePickerPopoverPart`  | `—`    | 内部气泡。   |
| `drawer?`   | `DateTimePickerDrawerPart`   | `—`    | 内部抽屉。   |
| `calendar?` | `DateTimePickerCalendarPart` | `—`    | 内部日历。   |
| `columns?`  | `DateTimePickerColumnsPart`  | `—`    | 内部时间列。 |

#### `DateTimePickerValue`

日期时间选择器事件值。

```ts
Date | null;
```

#### `DateTimePickerPopoverPart`

内部气泡配置。

| 字段      | 类型                                       | 默认值 | 说明            |
| --------- | ------------------------------------------ | ------ | --------------- |
| `props?`  | `Partial<PopoverProps>`                    | `—`    | popover props。 |
| `events?` | `EventHandlers<PopoverEmits>`              | `—`    | popover 事件。  |
| `slots?`  | `{     title?: PopoverSlots['title'];   }` | `—`    | popover 插槽。  |

#### `DateTimePickerDrawerPart`

内部抽屉配置。

| 字段      | 类型                         | 默认值 | 说明         |
| --------- | ---------------------------- | ------ | ------------ |
| `props?`  | `Partial<MobileDrawerProps>` | `—`    | 抽屉 props。 |
| `events?` | `EventHandlers<DrawerEmits>` | `—`    | 抽屉事件。   |

#### `DateTimePickerCalendarPart`

内部日历配置。

| 字段      | 类型                           | 默认值 | 说明         |
| --------- | ------------------------------ | ------ | ------------ |
| `props?`  | `Partial<CalendarProps>`       | `—`    | 日历 props。 |
| `events?` | `EventHandlers<CalendarEmits>` | `—`    | 日历事件。   |

#### `DateTimePickerColumnsPart`

内部时间列配置。

| 字段      | 类型                              | 默认值 | 说明           |
| --------- | --------------------------------- | ------ | -------------- |
| `props?`  | `Partial<TimeColumnsProps>`       | `—`    | 时间列 props。 |
| `events?` | `EventHandlers<TimeColumnsEmits>` | `—`    | 时间列事件。   |

#### `EventHandlers`

事件处理器映射：把 emits 声明转换为同名处理函数的可选集合。

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```

#### `OverlayTarget`

浮层挂载目标：元素、选择器或 null（默认 overlay 容器）。

```ts
HTMLElement | string | null | undefined;
```

#### `Placement`

旧版方向类型，保留以兼容既有调用。

```ts
AnchorSide;
```

#### `AnchorSide`

浮层相对触发元素的方向。

```ts
'top' | 'bottom' | 'left' | 'right';
```
