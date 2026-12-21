---
name: uilo-kit-spinner
description: "Indeterminate loading indicator."
---
# USpinner Spinner

- Package: `@uilo/kit-spinner`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/spinner
- Category: Feedback

Indeterminate loading indicator.

## Install

```bash
pnpm add @uilo/kit-spinner
```

## Usage

```ts
import { USpinner } from '@uilo/kit-spinner';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { USpinner } from '@uilo/kit-spinner';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Small size</h3>
      <USpinner size="sm" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Basic spinner</h3>
      <USpinner />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">With text</h3>
      <USpinner size="lg" label="Downloading" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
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

### Color and variant

```vue
<script setup lang="ts">
import { USpinner } from '@uilo/kit-spinner';
</script>

<template>
  <div class="spinner-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Custom color</h3>
      <USpinner variant="line" color="var(--uilo-color-action-primary)" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Point</h3>
      <USpinner variant="point" />
    </section>
  </div>
</template>

<style scoped>
.spinner-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-6);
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

## API

### Props

| Prop       | Type                             | Default  | Description                                                      |
| ---------- | -------------------------------- | -------- | ---------------------------------------------------------------- |
| `size?`    | `'sm' \| 'md' \| 'lg' \| number` | `'md'`   | Size token or pixel value.                                       |
| `variant?` | `'line' \| 'point'`              | `'line'` | Shape: ring or three dots.                                       |
| `color?`   | `string`                         | `—`      | Color; only `--uilo-*` token variables are accepted.             |
| `label?`   | `string`                         | `''`     | Accessible label; defaults to the current locale's loading text. |

### Exposed API

| Method | Type                  | Description |
| ------ | --------------------- | ----------- |
| `root` | `HTMLElement \| null` | —           |
