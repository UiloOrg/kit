---
name: uilo-kit-label
description: "Label for a form field."
---
# ULabel Label

- Package: `@uilo/kit-label`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/label
- Category: Form

Label for a form field.

## Install

```bash
pnpm add @uilo/kit-label
```

## Usage

```ts
import { ULabel } from '@uilo/kit-label';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { ULabel } from '@uilo/kit-label';

const id = 'demo-name';
</script>

<template>
  <div class="example-column">
    <ULabel :html-for="id" text="Name" label-suffix=":" required />
    <UInput :id="id" placeholder="Clicking the label focuses this input" />
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: var(--uilo-size-420);
}
</style>
```

### Association and custom content

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
import { UInput } from '@uilo/kit-input';

import { ULabel } from '@uilo/kit-label';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">Default size</h3>
      <div class="example-row">
        <ULabel text="Small" size="sm" />
        <ULabel text="Default" size="md" />
        <ULabel text="Large" size="lg" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Linked input</h3>
      <ULabel html-for="label-input" text="Username" required />
      <UInput id="label-input" placeholder="Clicking the label focuses this input" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Suffix and custom required mark</h3>
      <ULabel text="Email" label-suffix=":" required required-mark="Required" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled and invalid states</h3>
      <div class="example-row">
        <ULabel text="Read-only field" disabled />
        <ULabel text="Validation failed" invalid required />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom content</h3>
      <ULabel>
        <UIcon name="user" size="sm" aria-hidden="true" />
        Custom label content
      </ULabel>
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.example-row {
  display: flex;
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

| Prop            | Type        | Default | Description                                 |
| --------------- | ----------- | ------- | ------------------------------------------- |
| `text?`         | `string`    | `''`    | Label text.                                 |
| `htmlFor?`      | `string`    | `''`    | Associated control id.                      |
| `labelSuffix?`  | `string`    | `''`    | Suffix appended to the label, e.g. a colon. |
| `required?`     | `boolean`   | `false` | Whether required.                           |
| `requiredMark?` | `string`    | `'*'`   | Text of the required marker.                |
| `disabled?`     | `boolean`   | `false` | Whether the label looks disabled.           |
| `invalid?`      | `boolean`   | `false` | Whether the field is invalid.               |
| `id?`           | `string`    | `—`     | Native id.                                  |
| `size?`         | `LabelSize` | `'md'`  | Text size.                                  |

### Slots

| Slot      | Payload | Description    |
| --------- | ------- | -------------- |
| `default` | —       | Label content. |

### Type definitions

#### `LabelSize`

Label size.

```ts
'sm' | 'md' | 'lg';
```
