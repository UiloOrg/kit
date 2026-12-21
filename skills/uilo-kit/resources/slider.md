---
name: uilo-kit-slider
description: "Select a value along a continuous or discrete range with dual-thumb range selection, formatting, sizes and accessibility attributes."
---
# USlider Slider

- Package: `@uilo/kit-slider`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/slider
- Category: Form

Select a value along a continuous or discrete range with dual-thumb range selection, formatting, sizes and accessibility attributes.

## Install

```bash
pnpm add @uilo/kit-slider
```

## Usage

```ts
import { USlider } from '@uilo/kit-slider';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const value = ref(40);
</script>

<template>
  <USlider id="volume" v-model="value" name="volume" aria-label="Volume" />
</template>
```

### Step, sizes and states

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const volume = ref(40);
const locked = ref(20);
const small = ref(30);
const medium = ref(50);
const large = ref(70);
const invalid = ref(30);
</script>

<template>
  <div class="slider-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Range and step</h3>
      <USlider
        id="volume-feature"
        v-model="volume"
        :min="0"
        :max="100"
        :step="5"
        :show-value="true"
        aria-label="Volume"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Sizes</h3>
      <USlider v-model="small" size="sm" aria-label="Small" />
      <USlider v-model="medium" size="md" aria-label="Default" />
      <USlider v-model="large" size="lg" aria-label="Large" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Invalid and disabled</h3>
      <USlider v-model="invalid" invalid aria-label="Invalid" />
      <USlider v-model="locked" disabled :show-value="false" aria-label="Disabled" />
    </section>
  </div>
</template>

<style scoped>
.slider-features {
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

### Range selection

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USlider, type SliderValue } from '@uilo/kit-slider';

const price = ref<SliderValue>([25, 75]);
const percent = ref<SliderValue>([20, 80]);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Price range</h3>
      <USlider
        id="price"
        v-model="price"
        range
        name="price"
        :min="0"
        :max="100"
        :step="5"
        :format-value="(value) => `¥${value}`"
        range-start-label="Minimum price"
        range-end-label="Maximum price"
        aria-describedby="price-hint"
      />
      <p id="price-hint" class="demo-hint">Drag either thumb to adjust the price range.</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Percentage</h3>
      <USlider
        v-model="percent"
        :format-value="(value) => `${value}%`"
        range-start-label="Minimum percentage"
        range-end-label="Maximum percentage"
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
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Accessibility

```vue
<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const warmth = ref(50);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <ULabel id="warmth-label" text="Color temperature" />
      <USlider
        v-model="warmth"
        required
        :show-value="false"
        :format-value="(value) => `${value} K`"
        aria-labelledby="warmth-label"
        aria-describedby="warmth-hint"
      />
      <p id="warmth-hint" class="demo-hint">
        Use arrow keys to adjust; Home and End jump to either end.
      </p>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop               | Type                        | Default | Description                                                                          |
| ------------------ | --------------------------- | ------- | ------------------------------------------------------------------------------------ |
| `modelValue?`      | `SliderValue`               | `0`     | Current value; [start, end] in range mode.                                           |
| `range?`           | `boolean`                   | `false` | Enable dual-thumb range selection; enabled automatically when the model is an array. |
| `min?`             | `number`                    | `0`     | Minimum value.                                                                       |
| `max?`             | `number`                    | `100`   | Maximum value.                                                                       |
| `step?`            | `number`                    | `1`     | Step size.                                                                           |
| `disabled?`        | `boolean`                   | `false` | Whether disabled.                                                                    |
| `showValue?`       | `boolean`                   | `true`  | Whether to show current value.                                                       |
| `size?`            | `'sm' \| 'md' \| 'lg'`      | `'md'`  | Size.                                                                                |
| `formatValue?`     | `(value: number) => string` | `—`     | Format the visible value and aria-valuetext.                                         |
| `id?`              | `string`                    | `—`     | Native id.                                                                           |
| `name?`            | `string`                    | `''`    | Form field name.                                                                     |
| `ariaLabel?`       | `string`                    | `''`    | Accessible name when no visible label is available.                                  |
| `ariaLabelledby?`  | `string`                    | `''`    | Id of the visible label.                                                             |
| `ariaDescribedby?` | `string`                    | `''`    | Id of the hint text.                                                                 |
| `required?`        | `boolean`                   | `false` | Whether required (ARIA).                                                             |
| `invalid?`         | `boolean`                   | `false` | Invalid state.                                                                       |
| `rangeStartLabel?` | `string`                    | `''`    | Accessible name of the range start thumb.                                            |
| `rangeEndLabel?`   | `string`                    | `''`    | Accessible name of the range end thumb.                                              |

### Events

| Event               | Payload                | Description                  |
| ------------------- | ---------------------- | ---------------------------- |
| `update:modelValue` | `[value: SliderValue]` | Emitted when value changes.  |
| `change`            | `[value: SliderValue]` | Emitted after value changes. |

### Exposed API

| Method  | Type                  | Description |
| ------- | --------------------- | ----------- |
| `root`  | `HTMLElement \| null` | —           |
| `focus` | `() => void`          | —           |
| `blur`  | `() => void`          | —           |

### Type definitions

#### `SliderValue`

Slider value.

```ts
number | [number, number];
```
