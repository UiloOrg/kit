---
name: uilo-kit-date-picker
description: "Pick a date, month, year or quarter with range selection, single-month range, custom formats, limits, clearing, a date cell slot and a touch bottom sheet."
---
# UDatePicker Date Picker

- Package: `@uilo/kit-date-picker`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/date-picker
- Category: Form

Pick a date, month, year or quarter with range selection, single-month range, custom formats, limits, clearing, a date cell slot and a touch bottom sheet.

## Install

```bash
pnpm add @uilo/kit-date-picker
```

## Usage

```ts
import { UDatePicker } from '@uilo/kit-date-picker';
```

## Examples

### Basic usage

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
      placeholder="Select a date"
      label="Date"
      @change="changes += 1"
    />
    <code class="demo__value">{{ value instanceof Date ? value.toISOString() : value }}</code>
    <span class="demo__hint">change count: {{ changes }}</span>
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

### Types and formats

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
    <h3 class="demo-item__title">Types and formats</h3>
    <div class="demo">
      <UDatePicker v-model="date" type="date" format="yyyy/MM/dd" placeholder="Date" label="Date" />
      <UDatePicker v-model="month" type="month" placeholder="Month" label="Month" />
      <UDatePicker v-model="year" type="year" placeholder="Year" label="Year" />
      <UDatePicker v-model="quarter" type="quarter" placeholder="Quarter" label="Quarter" />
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

### Range selection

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
      <h3 class="demo-item__title">Dual-month range with confirm</h3>
      <UDatePicker
        v-model="dual"
        range
        need-confirm
        show-week-numbers
        show-today
        today-label="Today"
        :max-range="31"
        :first-day-of-week="0"
        range-start-label="Start"
        range-end-label="End"
        range-hint="Pick at most 31 days"
        clearable
        placeholder="Pick a range"
        label="Date range"
      />
      <p class="demo__hint">
        Wide containers show two months side by side; narrow ones fall back to one.
      </p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Single-month range</h3>
      <UDatePicker
        v-model="single"
        range
        single-panel
        need-confirm
        :max-range="31"
        range-start-label="Start"
        range-end-label="End"
        clearable
        placeholder="Pick in one month"
        label="Single-month range"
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

### Editable input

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
      placeholder="Type or pick a date"
      label="Date"
    />
    <p class="demo__hint">
      Type yyyy/MM/dd and press Enter or blur to submit; invalid text reverts and marks an error.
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

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Quick selection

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
  { label: 'Today', value: startOfToday },
  {
    label: 'Last 7 days',
    value: (): [Date, Date] => {
      const end = startOfToday();
      const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 6);
      return [start, end];
    },
  },
  {
    label: 'This month',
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
      today-label="Today"
      clearable
      placeholder="Select a date"
      label="Quick select"
    />
    <p class="demo__hint">
      Shortcuts sit in the panel and a back-to-today button sits in the footer.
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

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Sizes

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
    <h3 class="demo-item__title">Sizes</h3>
    <div class="demo">
      <UDatePicker v-model="small" size="sm" placeholder="sm" label="Small" />
      <UDatePicker v-model="medium" size="md" placeholder="md" label="Medium" />
      <UDatePicker v-model="large" size="lg" placeholder="lg" label="Large" />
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

### States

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
    <h3 class="demo-item__title">States</h3>
    <div class="demo">
      <UDatePicker v-model="disabledValue" disabled placeholder="Disabled" label="Disabled" />
      <UDatePicker v-model="readonlyValue" read-only placeholder="Read-only" label="Read-only" />
      <UDatePicker v-model="invalidValue" invalid placeholder="Invalid" label="Invalid" />
      <UDatePicker v-model="requiredValue" required placeholder="Required" label="Required" />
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

### Limits and disabled dates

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
      placeholder="Weekdays only"
      label="Limits"
    />
    <p class="demo__hint">Only weekdays in 2026 can be selected; other dates are unavailable.</p>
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

### Internal components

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
      placeholder="Open upward with calendar passthrough"
      label="Internal components"
    >
      <template #sub-component-popover-title>Panel title</template>
      <template #sub-component-calendar-cell="{ dayNumber }">
        <span class="demo__cell">{{ dayNumber }}</span>
      </template>
    </UDatePicker>
    <p class="demo__hint">
      subComponents enables calendar week numbers, while sub-component-popover-title and
      sub-component-calendar-cell override the internal slots.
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

### Panel mode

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
    <h3 class="demo-item__title">Panel mode</h3>
    <div class="demo">
      <UDatePicker v-model="auto" mobile-mode="auto" placeholder="auto" label="Auto" />
      <UDatePicker v-model="popover" mobile-mode="popover" placeholder="popover" label="Popover" />
      <UDatePicker v-model="sheet" mobile-mode="sheet" placeholder="sheet" label="Bottom sheet" />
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

### Events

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
      placeholder="Select a date"
      label="Event log"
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

### Props

| Prop            | Type                      | Default     | Description               |
| --------------- | ------------------------- | ----------- | ------------------------- |
| `unit`          | `UnitListType`            | `—`         | —                         |
| `anchor?`       | `Date \| string \| null`  | `undefined` | —                         |
| `start?`        | `Date \| string \| null`  | `null`      | —                         |
| `end?`          | `Date \| string \| null`  | `null`      | —                         |
| `min?`          | `Date \| string \| null`  | `—`         | Earliest selectable date. |
| `max?`          | `Date \| string \| null`  | `—`         | Latest selectable date.   |
| `mode?`         | `'single' \| 'range'`     | `'single'`  | —                         |
| `disabledDate?` | `(date: Date) => boolean` | `—`         | Custom disabled rule.     |
| `disabled?`     | `boolean`                 | `false`     | Whether disabled.         |
| `label?`        | `string`                  | `''`        | Accessible name.          |

### Events

| Event        | Payload          | Description |
| ------------ | ---------------- | ----------- |
| `select`     | `[date: Date]`   | —           |
| `pageChange` | `[anchor: Date]` | —           |

### Exposed API

| Method          | Type                                                                          | Description |
| --------------- | ----------------------------------------------------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`                                                         | —           |
| `subComponents` | `{     popover: PopoverExpose \| null;     drawer: DrawerExpose \| null;   }` | —           |
| `focus`         | `() => void`                                                                  | —           |
| `open`          | `() => void`                                                                  | —           |
| `close`         | `() => void`                                                                  | —           |
| `clear`         | `() => void`                                                                  | —           |

### Slots

| Slot                          | Payload | Description                                   |
| ----------------------------- | ------- | --------------------------------------------- |
| `sub-component-popover-title` | —       | Forward the internal popover title slot.      |
| `sub-component-calendar-cell` | —       | Forward the internal calendar date cell slot. |

### Type definitions

#### `UnitListType`

Unit list type: month, year, quarter.

```ts
'month' | 'year' | 'quarter';
```
