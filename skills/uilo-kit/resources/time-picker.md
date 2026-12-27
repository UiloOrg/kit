---
name: uilo-kit-time-picker
description: "Pick hours, minutes and seconds with step, limits, range selection, clearing and a touch bottom sheet."
---
# UTimePicker Time Picker

- Package: `@uilo/kit-time-picker`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/time-picker
- Category: Form

Pick hours, minutes and seconds with step, limits, range selection, clearing and a touch bottom sheet.

## Install

```bash
pnpm add @uilo/kit-time-picker
```

## Usage

```ts
import { UTimePicker } from '@uilo/kit-time-picker';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('09:30');
</script>

<template>
  <div class="demo">
    <label id="basic-time-label" class="demo__label" for="basic-time">Time</label>
    <UTimePicker
      id="basic-time"
      v-model="value"
      clearable
      placeholder="Select a time"
      label="Time"
      aria-labelledby="basic-time-label"
      aria-describedby="basic-time-hint"
      hour-label="Hour"
      minute-label="Minute"
    />
    <p id="basic-time-hint" class="demo__hint">Shown as HH:mm and selectable to the minute.</p>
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

### Sizes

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
      <UTimePicker
        v-model="small"
        size="sm"
        label="Small"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UTimePicker
        v-model="medium"
        size="md"
        label="Medium"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UTimePicker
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

import { UTimePicker } from '@uilo/kit-time-picker';

const normal = ref<string | null>('09:30');
const disabled = ref<string | null>('09:30');
const readonly = ref<string | null>('09:30');
const invalid = ref<string | null>('09:30');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
        v-model="normal"
        required
        label="Required"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UTimePicker
        v-model="disabled"
        disabled
        label="Disabled"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UTimePicker
        v-model="readonly"
        read-only
        label="Read-only"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UTimePicker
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

### Range selection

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
        start-label="Start"
        end-label="End"
        hour-label="Hour"
        minute-label="Minute"
        placeholder="Start ~ End"
        label="Time range"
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

### Steps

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
      <h3 class="demo-item__title">Minute step</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="minute"
          :step="15"
          show-now
          now-label="Now"
          step-hint="15-minute increments"
          clearable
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
        <UTimePicker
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
        <UTimePicker
          v-model="second"
          format="HH:mm:ss"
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### Hours, minutes and seconds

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
        now-label="Now"
        clearable
        placeholder="HH:mm:ss"
        label="Time with seconds"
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### Limits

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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### Disabled options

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
      <h3 class="demo-item__title">Disable options</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="partial"
          format="HH:mm:ss"
          :disabled-hours="disabledHours"
          :disabled-minutes="disabledMinutes"
          :disabled-seconds="disabledSeconds"
          label="Disabled options"
          hour-label="Hour"
          minute-label="Minute"
          second-label="Second"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Hide disabled options</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="hidden"
          hide-disabled-options
          :disabled-hours="disabledHours"
          :disabled-minutes="disabledMinutes"
          label="Hidden options"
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### Initial time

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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### Confirm to submit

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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### Scroll commit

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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
```

### Internal components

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
        placeholder="30-minute step"
        label="Internal components"
        hour-label="Hour"
        minute-label="Minute"
      >
        <template #sub-component-popover-title>Panel title</template>
      </UTimePicker>
      <UTimePicker
        v-model="value"
        mobile-mode="sheet"
        placeholder="Bottom sheet"
        label="Bottom sheet"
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

### Events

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
        placeholder="Pick a time"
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

### Props

| Prop                   | Type                                         | Default   | Description                                                              |
| ---------------------- | -------------------------------------------- | --------- | ------------------------------------------------------------------------ |
| `modelValue?`          | `string \| null`                             | `null`    | Bound value, HH:mm or HH:mm:ss; [start, end] in range mode.              |
| `format?`              | `string`                                     | `'HH:mm'` | Display and column format; includes a seconds column when ss is present. |
| `step?`                | `number`                                     | `1`       | Minute step.                                                             |
| `hourStep?`            | `number`                                     | `1`       | Hour step.                                                               |
| `secondStep?`          | `number`                                     | `1`       | Second step.                                                             |
| `defaultValue?`        | `string \| null`                             | `null`    | Initial time used as the base when the value is empty.                   |
| `changeOnScroll?`      | `boolean`                                    | `true`    | Whether scrolling commits the selection immediately.                     |
| `hideDisabledOptions?` | `boolean`                                    | `false`   | Whether to hide disabled options.                                        |
| `disabledHours?`       | `() => number[]`                             | `—`       | Return disabled hours.                                                   |
| `disabledMinutes?`     | `(hour: number) => number[]`                 | `—`       | Return disabled minutes for the given hour.                              |
| `disabledSeconds?`     | `(hour: number, minute: number) => number[]` | `—`       | Return disabled seconds for the given hour and minute.                   |
| `min?`                 | `string \| null`                             | `—`       | Earliest selectable time.                                                |
| `max?`                 | `string \| null`                             | `—`       | Latest selectable time.                                                  |
| `disabled?`            | `boolean`                                    | `false`   | Whether disabled.                                                        |
| `readOnly?`            | `boolean`                                    | `false`   | Whether read-only.                                                       |
| `hourLabel?`           | `string`                                     | `''`      | Accessible name of the hour column.                                      |
| `minuteLabel?`         | `string`                                     | `''`      | Accessible name of the minute column.                                    |
| `secondLabel?`         | `string`                                     | `''`      | Accessible name of the second column.                                    |

### Events

| Event               | Payload           | Description          |
| ------------------- | ----------------- | -------------------- |
| `update:modelValue` | `[value: string]` | Bound value changed. |
| `change`            | `[value: string]` | Value changed.       |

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

#### `TimeParts`

| Field     | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `hours`   | `number` | `—`     | —           |
| `minutes` | `number` | `—`     | —           |
| `seconds` | `number` | `—`     | —           |

### Functions

#### `parseTime`

```ts
parseTime(value: string | null | undefined): TimeParts | null
```

Parse `HH:mm` or `HH:mm:ss`.

| Parameter | Type                          | Default | Description |
| --------- | ----------------------------- | ------- | ----------- |
| `value`   | `string \| null \| undefined` | —       | —           |

**Returns**: `TimeParts | null`

#### `partsToSeconds`

```ts
partsToSeconds(parts: TimeParts): number
```

Convert time parts to seconds within the day.

| Parameter | Type        | Default | Description |
| --------- | ----------- | ------- | ----------- |
| `parts`   | `TimeParts` | —       | —           |

**Returns**: `number`

#### `secondsToParts`

```ts
secondsToParts(seconds: number): TimeParts
```

Convert seconds within the day to time parts, wrapping by day.

| Parameter | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `seconds` | `number` | —       | —           |

**Returns**: `TimeParts`

#### `formatTimeParts`

```ts
formatTimeParts(parts: TimeParts | null, pattern?: string): string
```

Format time parts; supports `HH`, `mm` and `ss`.

| Parameter  | Type                | Default   | Description |
| ---------- | ------------------- | --------- | ----------- |
| `parts`    | `TimeParts \| null` | —         | —           |
| `pattern?` | `string`            | `'HH:mm'` | —           |

**Returns**: `string`

#### `formatTime`

```ts
formatTime(value: string | null | undefined, pattern?: string): string
```

Format a time string.

| Parameter  | Type                          | Default   | Description |
| ---------- | ----------------------------- | --------- | ----------- |
| `value`    | `string \| null \| undefined` | —         | —           |
| `pattern?` | `string`                      | `'HH:mm'` | —           |

**Returns**: `string`

#### `normalizeTime`

```ts
normalizeTime(value: string | null | undefined, pattern?: string): string | null
```

Normalize a time string to the given pattern.

| Parameter  | Type                          | Default   | Description |
| ---------- | ----------------------------- | --------- | ----------- |
| `value`    | `string \| null \| undefined` | —         | —           |
| `pattern?` | `string`                      | `'HH:mm'` | —           |

**Returns**: `string | null`

#### `usesSeconds`

```ts
usesSeconds(pattern?: string): boolean
```

Whether the format includes a seconds column.

| Parameter  | Type     | Default   | Description |
| ---------- | -------- | --------- | ----------- |
| `pattern?` | `string` | `'HH:mm'` | —           |

**Returns**: `boolean`

#### `buildOptions`

```ts
buildOptions(max: number, step?: number): number[]
```

Build column options; minutes are filtered by step.

| Parameter | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `max`     | `number` | —       | —           |
| `step?`   | `number` | `1`     | —           |

**Returns**: `number[]`

#### `compareTime`

```ts
compareTime(left: TimeParts, right: TimeParts): number
```

Compare two times; negative when left is earlier.

| Parameter | Type        | Default | Description |
| --------- | ----------- | ------- | ----------- |
| `left`    | `TimeParts` | —       | —           |
| `right`   | `TimeParts` | —       | —           |

**Returns**: `number`

#### `clampTime`

```ts
clampTime(value: string | null | undefined, min?: string | null, max?: string | null, pattern?: string): string | null
```

Clamp a time into the `[min, max]` range.

| Parameter  | Type                          | Default   | Description |
| ---------- | ----------------------------- | --------- | ----------- |
| `value`    | `string \| null \| undefined` | —         | —           |
| `min?`     | `string \| null`              | —         | —           |
| `max?`     | `string \| null`              | —         | —           |
| `pattern?` | `string`                      | `'HH:mm'` | —           |

**Returns**: `string | null`

#### `isTimeWithin`

```ts
isTimeWithin(candidate: TimeParts, min?: string | null, max?: string | null): boolean
```

Whether a candidate time falls within the allowed range.

| Parameter   | Type             | Default | Description |
| ----------- | ---------------- | ------- | ----------- |
| `candidate` | `TimeParts`      | —       | —           |
| `min?`      | `string \| null` | —       | —           |
| `max?`      | `string \| null` | —       | —           |

**Returns**: `boolean`
