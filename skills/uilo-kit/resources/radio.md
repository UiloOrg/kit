---
name: uilo-kit-radio
description: "A single radio option with controlled and uncontrolled state, readonly, required, sizes and button appearance."
---
# URadio Radio

- Package: `@uilo/kit-radio`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/radio
- Category: Form

A single radio option with controlled and uncontrolled state, readonly, required, sizes and button appearance.

## Install

```bash
pnpm add @uilo/kit-radio
```

## Usage

```ts
import { URadio } from '@uilo/kit-radio';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('standard');
const message = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic usage</h3>
      <div class="demo-row">
        <URadio
          id="radio-standard"
          v-model="value"
          name="plan"
          value="standard"
          label="Standard"
          required
          @change="message = `Selected: ${$event}`"
        />
        <URadio
          v-model="value"
          name="plan"
          value="pro"
          label="Pro"
          @change="message = `Selected: ${$event}`"
        />
      </div>
      <p class="demo-value">Current value: {{ value }}; {{ message || 'change not fired yet' }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom label</h3>
      <URadio v-model="value" value="team" aria-label="Team plan">
        Team<span class="demo-hint"> (with collaboration)</span>
      </URadio>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Uncontrolled initial selection</h3>
      <URadio default-checked value="default" label="Preselected with defaultChecked" />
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

.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-value,
.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### States

```vue
<script setup lang="ts">
import { URadio } from '@uilo/kit-radio';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Checked</h3>
      <URadio :model-value="'checked'" value="checked" label="Checked" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <div class="demo-row">
        <URadio :model-value="'checked'" value="checked" disabled label="Disabled checked" />
        <URadio :model-value="'checked'" value="other" disabled label="Disabled unchecked" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Readonly</h3>
      <div class="demo-row">
        <URadio :model-value="'readonly'" value="readonly" readonly label="Readonly checked" />
        <URadio :model-value="'readonly'" value="other" readonly label="Readonly unchecked" />
      </div>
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

.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}
</style>
```

### Sizes

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('md');
</script>

<template>
  <div class="demo-row">
    <URadio v-model="value" size="sm" value="sm" label="Small" />
    <URadio v-model="value" size="md" value="md" label="Default" />
    <URadio v-model="value" size="lg" value="lg" label="Large" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-6);
}
</style>
```

### Variants

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const defaultValue = ref('a');
const buttonValue = ref('a');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Default style</h3>
      <div class="demo-row">
        <URadio v-model="defaultValue" value="a" label="Option A" />
        <URadio v-model="defaultValue" value="b" label="Option B" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Button style</h3>
      <div class="demo-row">
        <URadio v-model="buttonValue" variant="button" value="a" label="Option A" />
        <URadio v-model="buttonValue" variant="button" value="b" label="Option B" />
        <URadio variant="button" :model-value="'c'" value="c" disabled label="Disabled" />
      </div>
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

.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
```

## API

### Props

| Prop              | Type                    | Default     | Description                                                        |
| ----------------- | ----------------------- | ----------- | ------------------------------------------------------------------ |
| `modelValue?`     | `RadioValue`            | `—`         | Current selected value; controlled when provided.                  |
| `defaultChecked?` | `boolean`               | `false`     | Initial checked state when uncontrolled.                           |
| `value`           | `RadioValue`            | `—`         | Value of this option.                                              |
| `label?`          | `string`                | `''`        | Visible label.                                                     |
| `name?`           | `string`                | `—`         | Native name.                                                       |
| `disabled?`       | `boolean`               | `false`     | Whether disabled.                                                  |
| `readonly?`       | `boolean`               | `false`     | Whether readonly; focusable but not changeable.                    |
| `required?`       | `boolean`               | `false`     | Whether the native input is required.                              |
| `id?`             | `string`                | `—`         | Native id.                                                         |
| `ariaLabel?`      | `string`                | `''`        | Accessible name for screen readers when there is no visible label. |
| `size?`           | `'sm' \| 'md' \| 'lg'`  | `'md'`      | Size.                                                              |
| `variant?`        | `'default' \| 'button'` | `'default'` | Appearance.                                                        |

### Events

| Event               | Payload               | Description                      |
| ------------------- | --------------------- | -------------------------------- |
| `update:modelValue` | `[value: RadioValue]` | Emitted when selected.           |
| `change`            | `[value: RadioValue]` | Emitted after selection changes. |

### Exposed API

| Method  | Type                       | Description           |
| ------- | -------------------------- | --------------------- |
| `root`  | `HTMLElement \| null`      | Root element.         |
| `input` | `HTMLInputElement \| null` | Native input element. |
| `focus` | `() => void`               | Focus the input.      |
| `blur`  | `() => void`               | Blur the input.       |

### Slots

| Slot      | Payload | Description    |
| --------- | ------- | -------------- |
| `default` | —       | Label content. |

### Type definitions

#### `RadioValue`

Radio value.

```ts
string | number | boolean;
```
