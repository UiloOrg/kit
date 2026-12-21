---
name: uilo-kit-input-number
description: "Numeric input with configurable step, precision, bounds, alignment, validation, native form attributes and optional controls on one or both sides."
---
# UInputNumber Number input

- Package: `@uilo/kit-input-number`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/input-number
- Category: Form

Numeric input with configurable step, precision, bounds, alignment, validation, native form attributes and optional controls on one or both sides.

## Install

```bash
pnpm add @uilo/kit-input-number
```

## Usage

```ts
import { UInputNumber } from '@uilo/kit-input-number';
```

## Examples

### Basic and bounded usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const count = ref(2);
const bounded = ref(5);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Overflow limit</h3>
      <UInputNumber v-model="count" :max="10" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Limit hint</h3>
      <UInputNumber v-model="bounded" :min="1" :max="9" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item :deep(.u-input-number) {
  width: 100%;
  min-width: 0;
  max-width: 100%;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Bound states

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const price = ref(1.5);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Overflow limit</h3>
      <UInputNumber v-model="price" :step="0.5" :precision="1" :min="0" :max="99" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Basic value</h3>
      <UInputNumber :model-value="3" disabled />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Step value</h3>
      <UInputNumber :model-value="3" readonly />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Precision value</h3>
      <UInputNumber :model-value="3" controls />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item :deep(.u-input-number) {
  width: 100%;
  min-width: 0;
  max-width: 100%;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Step, precision and appearance

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const quantity = ref(1);
const stepped = ref(10);
const strict = ref(0);
const price = ref(1.5);
const bounded = ref(5);
const right = ref(2);
const cleared = ref<number | null>(5);
const unit = ref(3);
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic</h3>
      <p class="demo-item__desc">Default step 1 with decrement/increment on both sides.</p>
      <UInputNumber
        id="quantity"
        v-model="quantity"
        name="quantity"
        aria-label="Quantity"
        :max="10"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom step</h3>
      <p class="demo-item__desc">Each press changes the value by 5.</p>
      <UInputNumber v-model="stepped" :step="5" :max="100" aria-label="Step 5" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Strict step</h3>
      <p class="demo-item__desc">Only multiples of the step are accepted; 7 becomes 10.</p>
      <UInputNumber v-model="strict" :step="10" step-strictly :max="100" aria-label="Strict step" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Decimal precision</h3>
      <p class="demo-item__desc">Step 0.5 with one decimal place, suitable for prices.</p>
      <UInputNumber
        v-model="price"
        :step="0.5"
        :precision="1"
        :min="0"
        :max="99"
        aria-label="Price"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Bounds</h3>
      <p class="demo-item__desc">Clamped to 1–9; going beyond emits overlimit.</p>
      <UInputNumber v-model="bounded" :min="1" :max="9" aria-label="Range" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Controls on the right</h3>
      <p class="demo-item__desc">controls-position="right" stacks both controls on the right.</p>
      <UInputNumber
        v-model="right"
        controls-position="right"
        :max="20"
        aria-label="Right controls"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Clearable</h3>
      <p class="demo-item__desc">
        A clear button appears when a value exists; clearing applies value-on-clear.
      </p>
      <UInputNumber
        v-model="cleared"
        clearable
        clear-label="Clear quantity"
        placeholder="Clearable"
        value-on-clear="min"
        aria-label="Clear to min"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Suffix slot</h3>
      <p class="demo-item__desc">Insert a unit or an action between the field and the controls.</p>
      <UInputNumber v-model="unit" aria-label="With unit">
        <template #suffix>pcs</template>
      </UInputNumber>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Sizes</h3>
      <p class="demo-item__desc">sm / md / lg map to 30 / 34 / 38px control heights.</p>
      <div class="demo-row">
        <UInputNumber :model-value="3" size="sm" aria-label="Small" />
        <UInputNumber :model-value="3" aria-label="Medium" />
        <UInputNumber :model-value="3" size="lg" aria-label="Large" />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Hide controls</h3>
      <p class="demo-item__desc">
        Left keeps controls; right uses controls=false and keeps the field only. Arrow keys and
        typing still work.
      </p>
      <div class="demo-row">
        <UInputNumber :model-value="3" aria-label="With controls" />
        <UInputNumber :model-value="3" :controls="false" aria-label="Without controls" />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Disabled and readonly</h3>
      <p class="demo-item__desc">
        Disabled cannot interact; readonly can focus and copy but not edit.
      </p>
      <div class="demo-row">
        <UInputNumber :model-value="3" disabled aria-label="Disabled" />
        <UInputNumber :model-value="3" readonly aria-label="Readonly" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo-list {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: min(100%, var(--uilo-size-320));
}

@media (width < 360px) {
  .demo-list {
    width: 100%;
  }
}

.demo-item {
  display: grid;
  width: 100%;
  min-width: 0;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item :deep(.u-input-number) {
  width: 100%;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__desc {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-row {
  display: flex;
  width: 100%;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-row :deep(.u-input-number) {
  min-width: 0;
  max-width: 100%;
}
</style>
```

### Alignment, prefix and accessibility

```vue
<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const amount = ref(128.5);
const invalid = ref(0);
const start = ref(3);
const center = ref(3);
const end = ref(3);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Prefix and end alignment</h3>
      <UInputNumber
        v-model="amount"
        :step="0.5"
        :precision="2"
        :max="9999"
        align="end"
        aria-label="Amount"
        increase-label="Increase amount"
        decrease-label="Decrease amount"
      >
        <template #prefix>¥</template>
      </UInputNumber>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Validation and description</h3>
      <ULabel id="number-label" html-for="number-field" text="Quantity" />
      <UInputNumber
        id="number-field"
        v-model="invalid"
        name="quantity"
        required
        invalid
        aria-labelledby="number-label"
        aria-describedby="number-hint"
      />
      <p id="number-hint" class="demo-hint">Quantity must be between 0 and 100.</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Alignment</h3>
      <div class="demo-row">
        <UInputNumber v-model="start" align="start" inputmode="numeric" aria-label="Start" />
        <UInputNumber v-model="center" align="center" aria-label="Center" />
        <UInputNumber v-model="end" align="end" aria-label="End" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
}

.demo :deep(.u-input-number) {
  width: 100%;
  min-width: 0;
  max-width: 100%;
}

.demo-item {
  display: grid;
  width: 100%;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-row {
  display: flex;
  width: 100%;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-row :deep(.u-input-number) {
  min-width: 0;
  max-width: 100%;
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

| Prop                | Type                                                                                  | Default     | Description                                                                 |
| ------------------- | ------------------------------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------- |
| `modelValue?`       | `number \| null`                                                                      | `0`         | Current value; null means empty.                                            |
| `min?`              | `number`                                                                              | `0`         | Minimum value.                                                              |
| `max?`              | `number`                                                                              | `100`       | Maximum value.                                                              |
| `step?`             | `number`                                                                              | `1`         | Increment step.                                                             |
| `stepStrictly?`     | `boolean`                                                                             | `false`     | Only allow multiples of step.                                               |
| `precision?`        | `number`                                                                              | `—`         | Decimal precision; derived from step when omitted.                          |
| `disabled?`         | `boolean`                                                                             | `false`     | Disabled state.                                                             |
| `readonly?`         | `boolean`                                                                             | `false`     | Readonly state.                                                             |
| `clearable?`        | `boolean`                                                                             | `false`     | Show a clear button when a value is present; clearing applies valueOnClear. |
| `clearLabel?`       | `string`                                                                              | `''`        | Accessible name for the clear button.                                       |
| `size?`             | `InputNumberSize`                                                                     | `'md'`      | Size token; falls back to the global config, then md.                       |
| `controls?`         | `boolean`                                                                             | `true`      | Show increment and decrement controls.                                      |
| `controlsPosition?` | `InputNumberControlsPosition`                                                         | `'both'`    | Control placement: both sides or stacked on the right.                      |
| `placeholder?`      | `string`                                                                              | `''`        | Placeholder text when empty.                                                |
| `align?`            | `'start' \| 'center' \| 'end'`                                                        | `'center'`  | Text alignment.                                                             |
| `inputmode?`        | `'none' \| 'text' \| 'tel' \| 'url' \| 'email' \| 'numeric' \| 'decimal' \| 'search'` | `'decimal'` | Native inputmode.                                                           |
| `required?`         | `boolean`                                                                             | `false`     | Whether required.                                                           |
| `ariaLabelledby?`   | `string`                                                                              | `''`        | Id of the visible label.                                                    |
| `ariaDescribedby?`  | `string`                                                                              | `''`        | Id of the hint or error text.                                               |
| `invalid?`          | `boolean`                                                                             | `false`     | Invalid state, sets aria-invalid.                                           |
| `valueOnClear?`     | `InputNumberValueOnClear`                                                             | `null`      | Value to restore when cleared; null keeps it empty.                         |
| `id?`               | `string`                                                                              | `''`        | Native id used for label association.                                       |
| `name?`             | `string`                                                                              | `''`        | Native name used for form submission.                                       |
| `ariaLabel?`        | `string`                                                                              | `''`        | Accessible name of the input.                                               |
| `increaseLabel?`    | `string`                                                                              | `''`        | Accessible name of the increase control.                                    |
| `decreaseLabel?`    | `string`                                                                              | `''`        | Accessible name of the decrease control.                                    |

### Events

| Event               | Payload                       | Description                                       |
| ------------------- | ----------------------------- | ------------------------------------------------- |
| `update:modelValue` | `[value: number \| null]`     | Emitted when the value changes; null means empty. |
| `change`            | `[value: number \| null]`     | Emitted with the new value.                       |
| `overlimit`         | `[direction: 'min' \| 'max']` | Emitted when a bound is reached.                  |
| `focus`             | `[event: FocusEvent]`         | Emitted on focus.                                 |
| `blur`              | `[event: FocusEvent]`         | Emitted on blur.                                  |

### Exposed API

| Method   | Type                       | Description |
| -------- | -------------------------- | ----------- |
| `root`   | `HTMLElement \| null`      | —           |
| `input`  | `HTMLInputElement \| null` | —           |
| `focus`  | `() => void`               | —           |
| `blur`   | `() => void`               | —           |
| `select` | `() => void`               | —           |

### Slots

| Slot     | Payload | Description                                 |
| -------- | ------- | ------------------------------------------- |
| `prefix` | —       | Leading content inside the field.           |
| `suffix` | —       | Content between the field and the controls. |

### Type definitions

#### `InputNumberSize`

Number input size.

```ts
'sm' | 'md' | 'lg';
```

#### `InputNumberControlsPosition`

Stepper button placement: both sides (default) or stacked on the right.

```ts
'both' | 'right';
```

#### `InputNumberValueOnClear`

Value restored when the input is cleared.

```ts
number | 'min' | 'max' | null;
```
