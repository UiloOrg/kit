---
name: uilo-kit-date-time-picker
description: "Combine a calendar and time columns in one panel to pick a date time, with step, limits, clearing and a touch segmented sheet."
---
# UDateTimePicker Date Time Picker

- Package: `@uilo/kit-date-time-picker`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/date-time-picker
- Category: Form

Combine a calendar and time columns in one panel to pick a date time, with step, limits, clearing and a touch segmented sheet.

## Install

```bash
pnpm add @uilo/kit-date-time-picker
```

## Usage

```ts
import { UDateTimePicker } from '@uilo/kit-date-time-picker';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | string | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <label id="basic-datetime-label" class="demo__label" for="basic-datetime">Date time</label>
    <UDateTimePicker
      id="basic-datetime"
      v-model="value"
      clearable
      placeholder="Select a date time"
      label="Date time"
      aria-labelledby="basic-datetime-label"
      aria-describedby="basic-datetime-hint"
      date-label="Date"
      time-label="Time"
      hour-label="Hour"
      minute-label="Minute"
    />
    <p id="basic-datetime-hint" class="demo__hint">Pick a date and a time in one panel.</p>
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

### Sizes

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
        label="Small"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="medium"
        size="md"
        label="Medium"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="large"
        size="lg"
        label="Large"
        hour-label="Hour"
        minute-label="Minute"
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

### States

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
        label="Required"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="disabled"
        disabled
        label="Disabled"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="readonly"
        read-only
        label="Read-only"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="invalid"
        invalid
        label="Invalid"
        hour-label="Hour"
        minute-label="Minute"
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

### Hours, minutes and seconds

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
        now-label="Now"
        clearable
        placeholder="yyyy-MM-dd HH:mm:ss"
        label="With seconds"
        hour-label="Hour"
        minute-label="Minute"
        second-label="Second"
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

### Limits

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
        placeholder="Weekdays 08:00–18:00"
        label="Limits"
        hour-label="Hour"
        minute-label="Minute"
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

### Steps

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
      <h3 class="demo-item__title">Minute step</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="minute"
          :step="15"
          placeholder="Every 15 minutes"
          label="Minute step"
          hour-label="Hour"
          minute-label="Minute"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Hour step</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="hour"
          :hour-step="2"
          placeholder="Every 2 hours"
          label="Hour step"
          hour-label="Hour"
          minute-label="Minute"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Second step</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="second"
          format="yyyy-MM-dd HH:mm:ss"
          :second-step="10"
          placeholder="Every 10 seconds"
          label="Second step"
          hour-label="Hour"
          minute-label="Minute"
          second-label="Second"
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

### Disabled options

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
      <h3 class="demo-item__title">Disable options</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="partial"
          format="yyyy-MM-dd HH:mm:ss"
          :disabled-hours="disabledHours"
          :disabled-minutes="disabledMinutes"
          :disabled-seconds="disabledSeconds"
          label="Disabled time"
          hour-label="Hour"
          minute-label="Minute"
          second-label="Second"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Hide disabled options</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="hidden"
          hide-disabled-options
          :disabled-hours="disabledHours"
          :disabled-minutes="disabledMinutes"
          label="Hidden time"
          hour-label="Hour"
          minute-label="Minute"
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

### Initial time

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
        placeholder="Defaults to 08:30"
        label="Initial time"
        hour-label="Hour"
        minute-label="Minute"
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

### Shortcut buttons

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
        today-label="Today"
        show-now
        now-label="Now"
        clearable
        placeholder="Select a date time"
        label="Shortcuts"
        hour-label="Hour"
        minute-label="Minute"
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

### Calendar display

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
        placeholder="Show week numbers"
        label="Week numbers"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="sundayFirst"
        :first-day-of-week="0"
        placeholder="Sunday first"
        label="Week start"
        hour-label="Hour"
        minute-label="Minute"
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

### Confirm to submit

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
        placeholder="Confirm to submit"
        label="Confirm to submit"
        hour-label="Hour"
        minute-label="Minute"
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

### Scroll commit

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
        placeholder="Scroll then confirm"
        label="Scroll without commit"
        hour-label="Hour"
        minute-label="Minute"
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

### Internal components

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
        placeholder="30-minute step"
        label="Internal components"
        hour-label="Hour"
        minute-label="Minute"
      >
        <template #sub-component-popover-title>Panel title</template>
      </UDateTimePicker>
      <UDateTimePicker
        v-model="value"
        mobile-mode="sheet"
        mobile-layout="stacked"
        placeholder="Bottom sheet"
        label="Bottom sheet"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="value"
        mobile-layout="tabs"
        date-label="Date"
        time-label="Time"
        placeholder="Segmented layout"
        label="Segmented layout"
        hour-label="Hour"
        minute-label="Minute"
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

### Events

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
        placeholder="Select a date time"
        label="Events"
        hour-label="Hour"
        minute-label="Minute"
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

### Props

| Prop                   | Type                                         | Default              | Description                                                        |
| ---------------------- | -------------------------------------------- | -------------------- | ------------------------------------------------------------------ |
| `modelValue?`          | `DateTimePickerModelValue`                   | `null`               | Bound value; accepts a Date or ISO string and emits a Date.        |
| `format?`              | `string`                                     | `'yyyy-MM-dd HH:mm'` | Display format; also decides whether a seconds column appears.     |
| `min?`                 | `Date \| string \| null`                     | `—`                  | Earliest selectable date time.                                     |
| `max?`                 | `Date \| string \| null`                     | `—`                  | Latest selectable date time.                                       |
| `minTime?`             | `string \| null`                             | `—`                  | Earliest selectable time in the time columns.                      |
| `maxTime?`             | `string \| null`                             | `—`                  | Latest selectable time in the time columns.                        |
| `step?`                | `number`                                     | `1`                  | Minute step.                                                       |
| `hourStep?`            | `number`                                     | `1`                  | Hour step.                                                         |
| `secondStep?`          | `number`                                     | `1`                  | Second step.                                                       |
| `defaultTime?`         | `string \| null`                             | `null`               | Initial time used as the time column base when the value is empty. |
| `changeOnScroll?`      | `boolean`                                    | `true`               | Whether scrolling commits the selection immediately.               |
| `hideDisabledOptions?` | `boolean`                                    | `false`              | Whether to hide disabled options.                                  |
| `disabledHours?`       | `() => number[]`                             | `—`                  | Return disabled hours.                                             |
| `disabledMinutes?`     | `(hour: number) => number[]`                 | `—`                  | Return disabled minutes for the given hour.                        |
| `disabledSeconds?`     | `(hour: number, minute: number) => number[]` | `—`                  | Return disabled seconds for the given hour and minute.             |
| `disabledDate?`        | `(date: Date) => boolean`                    | `—`                  | Custom disabled date rule.                                         |
| `firstDayOfWeek?`      | `0 \| 1`                                     | `1`                  | Week start, 0 for Sunday and 1 for Monday.                         |
| `showWeekNumbers?`     | `boolean`                                    | `false`              | Show ISO week numbers.                                             |
| `showToday?`           | `boolean`                                    | `false`              | Show the today button.                                             |
| `todayLabel?`          | `string`                                     | `''`                 | Today button text; shows an icon only when empty.                  |
| `showNow?`             | `boolean`                                    | `false`              | Show the now button.                                               |
| `nowLabel?`            | `string`                                     | `''`                 | Now button text; shows an icon only when empty.                    |
| `needConfirm?`         | `boolean`                                    | `false`              | Show a confirm button; selections stay in a draft until confirmed. |
| `clearable?`           | `boolean`                                    | `false`              | Allow clearing.                                                    |
| `disabled?`            | `boolean`                                    | `false`              | Whether disabled.                                                  |
| `readOnly?`            | `boolean`                                    | `false`              | Whether read-only.                                                 |
| `required?`            | `boolean`                                    | `false`              | Whether required (ARIA).                                           |
| `invalid?`             | `boolean`                                    | `false`              | Invalid state.                                                     |
| `size?`                | `'sm' \| 'md' \| 'lg'`                       | `'md'`               | Control size.                                                      |
| `placeholder?`         | `string`                                     | `''`                 | Placeholder text.                                                  |
| `label?`               | `string`                                     | `''`                 | Accessible name.                                                   |
| `dateLabel?`           | `string`                                     | `''`                 | Touch segment: date heading.                                       |
| `timeLabel?`           | `string`                                     | `''`                 | Touch segment: time heading.                                       |
| `hourLabel?`           | `string`                                     | `''`                 | Accessible name of the hour column.                                |
| `minuteLabel?`         | `string`                                     | `''`                 | Accessible name of the minute column.                              |
| `secondLabel?`         | `string`                                     | `''`                 | Accessible name of the second column.                              |
| `mobileLayout?`        | `'auto' \| 'stacked' \| 'tabs'`              | `'auto'`             | Touch layout: auto, stacked or tabs.                               |
| `ariaLabelledby?`      | `string`                                     | `''`                 | Id of the visible label.                                           |
| `ariaDescribedby?`     | `string`                                     | `''`                 | Id of the hint or error text.                                      |
| `id?`                  | `string`                                     | `''`                 | Native id.                                                         |
| `placement?`           | `'bottom' \| 'top'`                          | `'bottom'`           | Preferred panel placement.                                         |
| `mobileMode?`          | `'auto' \| 'popover' \| 'sheet'`             | `—`                  | Panel surface: auto, popover or sheet.                             |
| `subComponents?`       | `SubComponents`                              | `{}`                 | Internal component configuration.                                  |

### Events

| Event               | Payload                        | Description               |
| ------------------- | ------------------------------ | ------------------------- |
| `update:modelValue` | `[value: DateTimePickerValue]` | Bound value changed.      |
| `change`            | `[value: DateTimePickerValue]` | Value changed.            |
| `clear`             | `[]`                           | Value cleared.            |
| `visibleChange`     | `[open: boolean]`              | Panel visibility changed. |

### Exposed API

| Method          | Type                                                                          | Description |
| --------------- | ----------------------------------------------------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`                                                         | —           |
| `subComponents` | `{     popover: PopoverExpose \| null;     drawer: DrawerExpose \| null;   }` | —           |
| `focus`         | `() => void`                                                                  | —           |
| `open`          | `() => void`                                                                  | —           |
| `close`         | `() => void`                                                                  | —           |
| `clear`         | `() => void`                                                                  | —           |

### Type definitions

#### `DateTimePickerModelValue`

Date-time picker bound value; accepts a Date or ISO string and emits a Date.

```ts
Date | string | null;
```

#### `SubComponents`

Internal component configuration.

| Field       | Type                         | Default | Description            |
| ----------- | ---------------------------- | ------- | ---------------------- |
| `popover?`  | `DateTimePickerPopoverPart`  | `—`     | Internal popover.      |
| `drawer?`   | `DateTimePickerDrawerPart`   | `—`     | Internal drawer.       |
| `calendar?` | `DateTimePickerCalendarPart` | `—`     | Internal calendar.     |
| `columns?`  | `DateTimePickerColumnsPart`  | `—`     | Internal time columns. |

#### `DateTimePickerValue`

Date-time picker event value.

```ts
Date | null;
```

#### `DateTimePickerPopoverPart`

Internal popover configuration.

| Field     | Type                                       | Default | Description     |
| --------- | ------------------------------------------ | ------- | --------------- |
| `props?`  | `Partial<PopoverProps>`                    | `—`     | Popover props.  |
| `events?` | `EventHandlers<PopoverEmits>`              | `—`     | Popover events. |
| `slots?`  | `{     title?: PopoverSlots['title'];   }` | `—`     | Popover slots.  |

#### `DateTimePickerDrawerPart`

Internal drawer configuration.

| Field     | Type                         | Default | Description    |
| --------- | ---------------------------- | ------- | -------------- |
| `props?`  | `Partial<MobileDrawerProps>` | `—`     | Drawer props.  |
| `events?` | `EventHandlers<DrawerEmits>` | `—`     | Drawer events. |

#### `DateTimePickerCalendarPart`

Internal calendar configuration.

| Field     | Type                           | Default | Description      |
| --------- | ------------------------------ | ------- | ---------------- |
| `props?`  | `Partial<CalendarProps>`       | `—`     | Calendar props.  |
| `events?` | `EventHandlers<CalendarEmits>` | `—`     | Calendar events. |

#### `DateTimePickerColumnsPart`

Internal time columns configuration.

| Field     | Type                              | Default | Description          |
| --------- | --------------------------------- | ------- | -------------------- |
| `props?`  | `Partial<TimeColumnsProps>`       | `—`     | Time columns props.  |
| `events?` | `EventHandlers<TimeColumnsEmits>` | `—`     | Time columns events. |

#### `EventHandlers`

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```

#### `OverlayTarget`

Overlay target: element, selector, or null for the default overlay container.

```ts
HTMLElement | string | null | undefined;
```

#### `Placement`

Legacy side type kept for compatibility.

```ts
AnchorSide;
```

#### `AnchorSide`

Side of the floating layer relative to its trigger.

```ts
'top' | 'bottom' | 'left' | 'right';
```
