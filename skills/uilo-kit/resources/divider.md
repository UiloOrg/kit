---
name: uilo-kit-divider
description: "Separates content areas with text, line variants, alignment and spacing."
---
# UDivider Divider

- Package: `@uilo/kit-divider`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/divider
- Category: Layout

Separates content areas with text, line variants, alignment and spacing.

## Install

```bash
pnpm add @uilo/kit-divider
```

## Usage

```ts
import { UDivider } from '@uilo/kit-divider';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UDivider } from '@uilo/kit-divider';
</script>

<template>
  <div class="divider-basic">
    <p>A basic divider separates content blocks without extra copy.</p>
    <UDivider />
    <p>The divider fills the container width and keeps spacing above and below.</p>
  </div>
</template>

<style scoped>
.divider-basic {
  display: grid;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-relaxed);
}

.divider-basic p {
  margin: 0;
}
</style>
```

### Text, dashed, alignment and custom content

```vue
<script setup lang="ts">
import { UDivider } from '@uilo/kit-divider';
</script>

<template>
  <div class="divider-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Center text</h3>
      <UDivider text="Section title" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Dashed</h3>
      <UDivider dashed />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Vertical line</h3>
      <div class="divider-features__row">
        <span>Edit</span>
        <UDivider orientation="vertical" />
        <span>Preview</span>
        <UDivider orientation="vertical" dashed />
        <span>Share</span>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Text alignment</h3>
      <UDivider text="Start" text-align="start" size="sm" />
      <UDivider text="End" text-align="end" size="sm" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Dotted</h3>
      <UDivider variant="dotted" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom content</h3>
      <UDivider>
        <span class="divider-features__badge">New version</span>
      </UDivider>
    </section>
  </div>
</template>

<style scoped>
.divider-features {
  display: grid;
  gap: var(--uilo-space-4);
}

.divider-features__row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  height: var(--uilo-size-32);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.divider-features__badge {
  padding: calc(var(--uilo-space-1) / 2) var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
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

| Prop           | Type                              | Default        | Description                                                          |
| -------------- | --------------------------------- | -------------- | -------------------------------------------------------------------- |
| `orientation?` | `DividerOrientation`              | `'horizontal'` | Divider orientation.                                                 |
| `text?`        | `string`                          | `''`           | Center text.                                                         |
| `dashed?`      | `boolean`                         | `false`        | Whether dashed.                                                      |
| `variant?`     | `'solid' \| 'dashed' \| 'dotted'` | `—`            | Line variant: solid, dashed or dotted; takes precedence over dashed. |
| `textAlign?`   | `'start' \| 'center' \| 'end'`    | `'center'`     | Text placement: start, center or end.                                |
| `size?`        | `'sm' \| 'md' \| 'lg'`            | `—`            | Horizontal divider spacing.                                          |

### Slots

| Slot      | Payload | Description            |
| --------- | ------- | ---------------------- |
| `default` | —       | Custom center content. |

### Type definitions

#### `DividerOrientation`

Divider orientation.

```ts
'horizontal' | 'vertical';
```
