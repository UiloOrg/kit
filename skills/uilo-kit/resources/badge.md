---
name: uilo-kit-badge
description: "Status and category label with an optional dot."
---
# UBadge Badge

- Package: `@uilo/kit-badge`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/badge
- Category: Basic

Status and category label with an optional dot.

## Install

```bash
pnpm add @uilo/kit-badge
```

## Usage

```ts
import { UBadge } from '@uilo/kit-badge';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic badge</h3>
      <UBadge label="Default" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Beta state</h3>
      <UBadge variant="info" label="Beta" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Success state</h3>
      <UBadge variant="success" label="Published" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">In review</h3>
      <UBadge variant="warning" label="In review" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Danger state</h3>
      <UBadge variant="danger" label="Failed" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Running state</h3>
      <UBadge variant="success" dot label="Running" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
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

### Count, visibility and title

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="badge-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Value 120</h3>
      <UBadge :value="120" :max="99" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Visibility control</h3>
      <UBadge label="Visible" :hidden="false" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Hover title</h3>
      <UBadge :value="8" title="8 unread messages" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Decorative dot</h3>
      <UBadge variant="danger" dot />
    </section>
  </div>
</template>

<style scoped>
.badge-features {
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

### Counts and colors

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Value 8</h3>
      <UBadge :value="8" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Value 120</h3>
      <UBadge :value="120" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Zero value</h3>
      <UBadge :value="0" show-zero />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom color</h3>
      <UBadge :value="3" color="var(--uilo-color-action-primary)" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Dot badge</h3>
      <UBadge dot variant="success" label="Running" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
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

| Prop        | Type               | Default     | Description                                           |
| ----------- | ------------------ | ----------- | ----------------------------------------------------- |
| `variant?`  | `BadgeVariant`     | `'neutral'` | Semantic type.                                        |
| `dot?`      | `boolean`          | `false`     | Show only a status dot.                               |
| `label?`    | `string`           | `''`        | Text content.                                         |
| `value?`    | `number \| string` | `—`         | Numeric or short value; takes precedence over label.  |
| `max?`      | `number`           | `99`        | Maximum number before showing `${max}+`.              |
| `showZero?` | `boolean`          | `false`     | Whether to show a zero value.                         |
| `hidden?`   | `boolean`          | `false`     | Whether to hide the badge.                            |
| `color?`    | `string`           | `—`         | Custom background color; text uses the inverse color. |
| `title?`    | `string`           | `''`        | Native hover title.                                   |

### Slots

| Slot      | Payload | Description     |
| --------- | ------- | --------------- |
| `default` | —       | Custom content. |

### Type definitions

#### `BadgeVariant`

Badge semantic.

```ts
'neutral' | 'info' | 'success' | 'warning' | 'danger';
```
