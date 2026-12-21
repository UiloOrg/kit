---
name: uilo-kit-rate
description: "Rate within a fixed scale with half values, read-only and disabled states, keyboard adjustment, and optional value display."
---
# URate Rate

- Package: `@uilo/kit-rate`
- Since: 0.2.0
- Docs: https://uiloorg.github.io/kit/components/rate
- Category: Form

Rate within a fixed scale with half values, read-only and disabled states, keyboard adjustment, and optional value display.

## Install

```bash
pnpm add @uilo/kit-rate
```

## Usage

```ts
import { URate } from '@uilo/kit-rate';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URate } from '@uilo/kit-rate';

const score = ref(3.5);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic and controlled</h3>
      <URate v-model="score" label="Satisfaction" show-value />
      <p class="hint">Current rating: {{ score }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Half stars</h3>
      <URate :default-value="2.5" allow-half label="Half-star rating" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Sizes</h3>
      <URate :default-value="4" size="sm" label="Small rating" />
      <URate :default-value="4" size="lg" label="Large rating" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 calc(200 * var(--uilo-unit));
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Read-only, disabled, and custom maximum

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URate } from '@uilo/kit-rate';

const lastChange = ref('');

const onChange = (value: number): void => {
  lastChange.value = String(value);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Read-only and disabled</h3>
      <URate :default-value="4.5" allow-half read-only label="Read-only rating" show-value />
      <URate :default-value="3" disabled label="Disabled rating" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom maximum and events</h3>
      <URate :default-value="7" :max="10" label="Ten-point rating" show-value @change="onChange" />
      <p class="hint">Last change: {{ lastChange || 'none' }}</p>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 var(--uilo-size-240);
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop            | Type       | Default | Description                                        |
| --------------- | ---------- | ------- | -------------------------------------------------- |
| `modelValue?`   | `number`   | `—`     | Current rating; controlled when provided.          |
| `defaultValue?` | `number`   | `0`     | Initial rating when uncontrolled.                  |
| `max?`          | `number`   | `5`     | Maximum rating.                                    |
| `allowHalf?`    | `boolean`  | `false` | Whether half values are allowed.                   |
| `disabled?`     | `boolean`  | `false` | Whether the rating is disabled.                    |
| `readOnly?`     | `boolean`  | `false` | Whether the rating is read-only.                   |
| `size?`         | `RateSize` | `'md'`  | Size.                                              |
| `label?`        | `string`   | `''`    | Accessible name for the rating.                    |
| `showValue?`    | `boolean`  | `false` | Whether to show the current value after the stars. |

### Events

| Event               | Payload           | Description                                     |
| ------------------- | ----------------- | ----------------------------------------------- |
| `update:modelValue` | `[value: number]` | Emitted when the rating changes.                |
| `change`            | `[value: number]` | Emitted with the rating after user interaction. |

### Type definitions

#### `RateSize`

Rate size.

```ts
'sm' | 'md' | 'lg';
```
