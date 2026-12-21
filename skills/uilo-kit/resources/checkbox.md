---
name: uilo-kit-checkbox
description: "Boolean selection control with indeterminate, readonly, sizes, native form attributes, label slot and disabled state."
---
# UCheckbox Checkbox

- Package: `@uilo/kit-checkbox`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/checkbox
- Category: Form

Boolean selection control with indeterminate, readonly, sizes, native form attributes, label slot and disabled state.

## Install

```bash
pnpm add @uilo/kit-checkbox
```

## Usage

```ts
import { UCheckbox } from '@uilo/kit-checkbox';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const accepted = ref(true);
const notified = ref(false);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic checkbox</h3>
      <UCheckbox v-model="accepted" label="I have read and agree to the developer agreement" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom label</h3>
      <UCheckbox v-model="notified">Receive release and security notifications</UCheckbox>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Unchecked</h3>
      <UCheckbox :model-value="false" label="Unchecked" />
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

### States

```vue
<script setup lang="ts">
import { UCheckbox } from '@uilo/kit-checkbox';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Indeterminate</h3>
      <UCheckbox :model-value="false" indeterminate label="Partially selected" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled checked</h3>
      <UCheckbox :model-value="true" disabled label="Disabled checked" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled indeterminate</h3>
      <UCheckbox :model-value="false" disabled indeterminate label="Disabled partial" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Readonly</h3>
      <UCheckbox :model-value="true" readonly label="Readonly checked" />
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

### Sizes

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const checked = ref(true);
</script>

<template>
  <div class="demo-row">
    <UCheckbox v-model="checked" size="sm" label="Small" />
    <UCheckbox v-model="checked" size="md" label="Default" />
    <UCheckbox v-model="checked" size="lg" label="Large" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}
</style>
```

## API

### Props

| Prop              | Type                   | Default | Description                              |
| ----------------- | ---------------------- | ------- | ---------------------------------------- |
| `modelValue?`     | `boolean`              | `—`     | Checked state; controlled when provided. |
| `defaultChecked?` | `boolean`              | `false` | Default checked state.                   |
| `label?`          | `string`               | `''`    | Label text.                              |
| `indeterminate?`  | `boolean`              | `false` | Indeterminate state.                     |
| `disabled?`       | `boolean`              | `false` | Whether interaction is disabled.         |
| `id?`             | `string`               | `—`     | Native id.                               |
| `name?`           | `string`               | `—`     | Native name.                             |
| `value?`          | `string`               | `''`    | Native value.                            |
| `required?`       | `boolean`              | `false` | Whether the native input is required.    |
| `readonly?`       | `boolean`              | `false` | Whether the checkbox is readonly.        |
| `ariaLabel?`      | `string`               | `''`    | Accessible name for screen readers.      |
| `size?`           | `'sm' \| 'md' \| 'lg'` | `'md'`  | Size.                                    |

### Events

| Event               | Payload            | Description                             |
| ------------------- | ------------------ | --------------------------------------- |
| `update:modelValue` | `[value: boolean]` | Emitted when the checked state changes. |
| `change`            | `[value: boolean]` | State after user interaction.           |

### Slots

| Slot      | Payload | Description           |
| --------- | ------- | --------------------- |
| `default` | —       | Custom label content. |
