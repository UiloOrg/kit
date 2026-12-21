---
name: uilo-kit-zh-cn-time-picker
description: "以时/分/秒列选择时间，支持步长、可选区间、范围选择、清空与触屏底部面板。"
---
# UTimePicker 时间选择器

- 包：`@uilo/kit-time-picker`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/time-picker
- 分类：表单

以时/分/秒列选择时间，支持步长、可选区间、范围选择、清空与触屏底部面板。

## 安装

```bash
pnpm add @uilo/kit-time-picker
```

## 使用

```ts
import { UTimePicker } from '@uilo/kit-time-picker';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('09:30');
</script>

<template>
  <div class="demo">
    <label id="basic-time-label" class="demo__label" for="basic-time">时间</label>
    <UTimePicker
      id="basic-time"
      v-model="value"
      clearable
      placeholder="选择时间"
      label="时间"
      aria-labelledby="basic-time-label"
      aria-describedby="basic-time-hint"
      hour-label="小时"
      minute-label="分钟"
    />
    <p id="basic-time-hint" class="demo__hint">以 HH:mm 展示，可选择到分钟。</p>
    <code class="demo__value">{{ value }}</code>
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

import { UTimePicker } from '@uilo/kit-time-picker';

const small = ref<string | null>('09:00');
const medium = ref<string | null>('09:30');
const large = ref<string | null>('10:00');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker v-model="small" size="sm" label="小号" hour-label="小时" minute-label="分钟" />
      <UTimePicker v-model="medium" size="md" label="中号" hour-label="小时" minute-label="分钟" />
      <UTimePicker v-model="large" size="lg" label="大号" hour-label="小时" minute-label="分钟" />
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

import { UTimePicker } from '@uilo/kit-time-picker';

const normal = ref<string | null>('09:30');
const disabled = ref<string | null>('09:30');
const readonly = ref<string | null>('09:30');
const invalid = ref<string | null>('09:30');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker v-model="normal" required label="必填" hour-label="小时" minute-label="分钟" />
      <UTimePicker v-model="disabled" disabled label="禁用" hour-label="小时" minute-label="分钟" />
      <UTimePicker
        v-model="readonly"
        read-only
        label="只读"
        hour-label="小时"
        minute-label="分钟"
      />
      <UTimePicker v-model="invalid" invalid label="错误" hour-label="小时" minute-label="分钟" />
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

### 范围选择

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const range = ref<[string | null, string | null]>(['09:00', '18:00']);
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
        v-model="range"
        range
        start-label="开始"
        end-label="结束"
        hour-label="小时"
        minute-label="分钟"
        placeholder="开始 ~ 结束"
        label="时间范围"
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
  width: var(--uilo-size-320);
  max-width: 100%;
}
</style>
```

### 步长

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const minute = ref<string | null>('09:30');
const hour = ref<string | null>('09:30');
const second = ref<string | null>('09:30:00');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">分钟步长</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="minute"
          :step="15"
          show-now
          now-label="现在"
          step-hint="每 15 分钟一档"
          clearable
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
        <UTimePicker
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
        <UTimePicker
          v-model="second"
          format="HH:mm:ss"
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### 时分秒

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('09:30:15');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
        v-model="value"
        format="HH:mm:ss"
        show-now
        now-label="现在"
        clearable
        placeholder="HH:mm:ss"
        label="带秒时间"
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### 可选区间

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('10:00');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
        v-model="value"
        min="08:00"
        max="18:00"
        clearable
        placeholder="08:00 – 18:00"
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### 禁用选项

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const partial = ref<string | null>('10:00');
const hidden = ref<string | null>('10:00');

const disabledHours = (): number[] => [0, 1, 2, 3, 4, 5];
const disabledMinutes = (hour: number): number[] => (hour === 10 ? [0, 15, 30, 45] : []);
const disabledSeconds = (hour: number, minute: number): number[] =>
  hour === 10 && minute === 10 ? [0, 15, 30, 45] : [];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">禁用部分选项</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="partial"
          format="HH:mm:ss"
          :disabled-hours="disabledHours"
          :disabled-minutes="disabledMinutes"
          :disabled-seconds="disabledSeconds"
          label="禁用部分选项"
          hour-label="小时"
          minute-label="分钟"
          second-label="秒"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">隐藏禁用选项</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="hidden"
          hide-disabled-options
          :disabled-hours="disabledHours"
          :disabled-minutes="disabledMinutes"
          label="隐藏禁用选项"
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### 初始时间

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>(null);
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### 确认提交

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('09:30');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### 滚动提交

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('09:30');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### 内部组件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('09:30');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
        v-model="value"
        placement="top"
        mobile-mode="popover"
        :sub-components="{ columns: { props: { step: 30 } } }"
        placeholder="30 分钟步长"
        label="内部组件"
        hour-label="小时"
        minute-label="分钟"
      >
        <template #sub-component-popover-title>面板标题</template>
      </UTimePicker>
      <UTimePicker
        v-model="value"
        mobile-mode="sheet"
        placeholder="底部面板"
        label="底部面板"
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

### 事件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('09:30');
const events = ref<string[]>([]);

const log = (entry: string): void => {
  events.value = [entry, ...events.value].slice(0, 4);
};
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
        v-model="value"
        clearable
        placeholder="选择时间"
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
  width: var(--uilo-size-240);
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

| 属性                   | 类型                                         | 默认值    | 说明                              |
| ---------------------- | -------------------------------------------- | --------- | --------------------------------- |
| `modelValue?`          | `string \| null`                             | `null`    | 当前时间，`HH:mm` 或 `HH:mm:ss`。 |
| `format?`              | `string`                                     | `'HH:mm'` | 列格式；包含 `ss` 时显示秒列。    |
| `step?`                | `number`                                     | `1`       | 分钟步长。                        |
| `hourStep?`            | `number`                                     | `1`       | 小时步长。                        |
| `secondStep?`          | `number`                                     | `1`       | 秒步长。                          |
| `defaultValue?`        | `string \| null`                             | `null`    | 空值时的初始时间，作为列表基准。  |
| `changeOnScroll?`      | `boolean`                                    | `true`    | 滚动时是否即时提交选中。          |
| `hideDisabledOptions?` | `boolean`                                    | `false`   | 是否隐藏不可选选项。              |
| `disabledHours?`       | `() => number[]`                             | `—`       | 返回禁用的小时列表。              |
| `disabledMinutes?`     | `(hour: number) => number[]`                 | `—`       | 返回指定小时下禁用的分钟列表。    |
| `disabledSeconds?`     | `(hour: number, minute: number) => number[]` | `—`       | 返回指定时分下禁用的秒列表。      |
| `min?`                 | `string \| null`                             | `—`       | 可选最早时间。                    |
| `max?`                 | `string \| null`                             | `—`       | 可选最晚时间。                    |
| `disabled?`            | `boolean`                                    | `false`   | 是否禁用。                        |
| `readOnly?`            | `boolean`                                    | `false`   | 是否只读。                        |
| `hourLabel?`           | `string`                                     | `''`      | 小时列可访问名称。                |
| `minuteLabel?`         | `string`                                     | `''`      | 分钟列可访问名称。                |
| `secondLabel?`         | `string`                                     | `''`      | 秒列可访问名称。                  |

### 事件

| 事件                | 参数              | 说明         |
| ------------------- | ----------------- | ------------ |
| `update:modelValue` | `[value: string]` | 值变化。     |
| `change`            | `[value: string]` | 值确认变化。 |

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

#### `TimeParts`

时间分量。

| 字段      | 类型     | 默认值 | 说明         |
| --------- | -------- | ------ | ------------ |
| `hours`   | `number` | `—`    | 小时，0–23。 |
| `minutes` | `number` | `—`    | 分钟，0–59。 |
| `seconds` | `number` | `—`    | 秒，0–59。   |

### 函数

#### `parseTime`

```ts
parseTime(value: string | null | undefined): TimeParts | null
```

解析时间字符串 `HH:mm` 或 `HH:mm:ss`。

| 参数    | 类型                          | 默认值 | 说明         |
| ------- | ----------------------------- | ------ | ------------ |
| `value` | `string \| null \| undefined` | —      | 时间字符串。 |

**返回值**：`TimeParts | null` — 时间分量或 `null`。

#### `partsToSeconds`

```ts
partsToSeconds(parts: TimeParts): number
```

时间分量转当天秒数。

| 参数    | 类型        | 默认值 | 说明 |
| ------- | ----------- | ------ | ---- |
| `parts` | `TimeParts` | —      | —    |

**返回值**：`number`

#### `secondsToParts`

```ts
secondsToParts(seconds: number): TimeParts
```

当天秒数转时间分量，越界按整天取模。

| 参数      | 类型     | 默认值 | 说明 |
| --------- | -------- | ------ | ---- |
| `seconds` | `number` | —      | —    |

**返回值**：`TimeParts`

#### `formatTimeParts`

```ts
formatTimeParts(parts: TimeParts | null, pattern?: string): string
```

按模板格式化时间；支持 `HH`、`mm`、`ss`。

| 参数       | 类型                | 默认值    | 说明                     |
| ---------- | ------------------- | --------- | ------------------------ |
| `parts`    | `TimeParts \| null` | —         | 时间分量。               |
| `pattern?` | `string`            | `'HH:mm'` | 格式模板，默认 `HH:mm`。 |

**返回值**：`string` — 格式化文本。

#### `formatTime`

```ts
formatTime(value: string | null | undefined, pattern?: string): string
```

格式化时间字符串。

| 参数       | 类型                          | 默认值    | 说明 |
| ---------- | ----------------------------- | --------- | ---- |
| `value`    | `string \| null \| undefined` | —         | —    |
| `pattern?` | `string`                      | `'HH:mm'` | —    |

**返回值**：`string`

#### `normalizeTime`

```ts
normalizeTime(value: string | null | undefined, pattern?: string): string | null
```

归一化时间字符串为指定模板。

| 参数       | 类型                          | 默认值    | 说明 |
| ---------- | ----------------------------- | --------- | ---- |
| `value`    | `string \| null \| undefined` | —         | —    |
| `pattern?` | `string`                      | `'HH:mm'` | —    |

**返回值**：`string | null`

#### `usesSeconds`

```ts
usesSeconds(pattern?: string): boolean
```

是否使用秒列。

| 参数       | 类型     | 默认值    | 说明 |
| ---------- | -------- | --------- | ---- |
| `pattern?` | `string` | `'HH:mm'` | —    |

**返回值**：`boolean`

#### `buildOptions`

```ts
buildOptions(max: number, step?: number): number[]
```

生成列选项，分钟按步长过滤。

| 参数    | 类型     | 默认值 | 说明                 |
| ------- | -------- | ------ | -------------------- |
| `max`   | `number` | —      | 最大值。             |
| `step?` | `number` | `1`    | 步长，仅分钟列使用。 |

**返回值**：`number[]`

#### `compareTime`

```ts
compareTime(left: TimeParts, right: TimeParts): number
```

比较两个时间的先后。

| 参数    | 类型        | 默认值 | 说明 |
| ------- | ----------- | ------ | ---- |
| `left`  | `TimeParts` | —      | —    |
| `right` | `TimeParts` | —      | —    |

**返回值**：`number`

#### `clampTime`

```ts
clampTime(value: string | null | undefined, min?: string | null, max?: string | null, pattern?: string): string | null
```

把时间收敛到 `[min, max]` 区间。

| 参数       | 类型                          | 默认值    | 说明         |
| ---------- | ----------------------------- | --------- | ------------ |
| `value`    | `string \| null \| undefined` | —         | 时间字符串。 |
| `min?`     | `string \| null`              | —         | 下界。       |
| `max?`     | `string \| null`              | —         | 上界。       |
| `pattern?` | `string`                      | `'HH:mm'` | 输出模板。   |

**返回值**：`string | null` — 收敛后的时间字符串或 `null`。

#### `isTimeWithin`

```ts
isTimeWithin(candidate: TimeParts, min?: string | null, max?: string | null): boolean
```

候选时间是否落在允许区间内。

| 参数        | 类型             | 默认值 | 说明 |
| ----------- | ---------------- | ------ | ---- |
| `candidate` | `TimeParts`      | —      | —    |
| `min?`      | `string \| null` | —      | —    |
| `max?`      | `string \| null` | —      | —    |

**返回值**：`boolean`
