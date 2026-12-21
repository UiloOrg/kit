---
name: uilo-kit-stack
description: "Flex layout that arranges children in one direction."
---
# UStack Stack

- Package: `@uilo/kit-stack`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/stack
- Category: Layout

Flex layout that arranges children in one direction.

## Install

```bash
pnpm add @uilo/kit-stack
```

## Usage

```ts
import { UStack } from '@uilo/kit-stack';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UStack } from '@uilo/kit-stack';
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">Horizontal stack</h3>
    <UStack direction="row" gap="md">
      <span>First</span>
      <span>Second</span>
    </UStack>
  </section>
</template>

<style scoped>
.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Horizontal, numeric gap and distribution

```vue
<script setup lang="ts">
import { UStack } from '@uilo/kit-stack';
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">Horizontal stack</h3>
    <UStack direction="row" align="center" justify="between" wrap gap="sm">
      <span>First</span>
      <span>Second</span>
      <span>Third</span>
    </UStack>
  </section>

  <section class="demo-item">
    <h3 class="demo-item__title">Numeric gap, baseline and distribution</h3>
    <UStack direction="row" :gap="24" align="baseline" justify="evenly">
      <span class="stack-chip">Short</span>
      <span class="stack-chip stack-chip--tall">Tall</span>
      <span class="stack-chip">Medium</span>
    </UStack>
  </section>
</template>

<style scoped>
.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.stack-chip {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  color: var(--uilo-color-brand-700);
  background: var(--uilo-color-brand-100);
  border-radius: var(--uilo-radius-md);
}

.stack-chip--tall {
  padding-block: var(--uilo-space-4);
}
</style>
```

## API

### Props

| Prop         | Type                 | Default     | Description                         |
| ------------ | -------------------- | ----------- | ----------------------------------- |
| `direction?` | `StackDirection`     | `'column'`  | Direction.                          |
| `gap?`       | `StackGap \| number` | `'md'`      | Gap; numbers are treated as pixels. |
| `align?`     | `StackAlign`         | `'stretch'` | Cross-axis alignment.               |
| `justify?`   | `StackJustify`       | `'start'`   | Main-axis alignment.                |
| `wrap?`      | `boolean`            | `false`     | Whether to wrap.                    |

### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### Type definitions

#### `StackDirection`

Stack direction.

```ts
'row' | 'column';
```

#### `StackGap`

Gap.

```ts
'none' | 'sm' | 'md' | 'lg';
```

#### `StackAlign`

Cross-axis alignment.

```ts
'start' | 'center' | 'end' | 'stretch' | 'baseline';
```

#### `StackJustify`

Main-axis alignment.

```ts
'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
```
