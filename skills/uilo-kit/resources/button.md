---
name: uilo-kit-button
description: "Base action control with variants, sizes, loading and block layout."
---
# UButton Button

- Package: `@uilo/kit-button`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/button
- Category: Basic

Base action control with variants, sizes, loading and block layout.

## Install

```bash
pnpm add @uilo/kit-button
```

## Usage

```ts
import { UButton } from '@uilo/kit-button';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Primary button</h3>
      <UButton variant="primary">Save</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Secondary button</h3>
      <UButton>Cancel</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Ghost button</h3>
      <UButton variant="ghost">Later</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Danger button</h3>
      <UButton variant="danger">Delete</UButton>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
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

### Icons and links

```vue
<script setup lang="ts">
import { UIconChevronDown, UIconRefresh, UIconSearch } from '@uilo/kit-icon';

import { UButton } from '@uilo/kit-button';

const submit = (): void => undefined;
</script>

<template>
  <form class="button-features" @submit.prevent="submit">
    <section class="demo-item">
      <h3 class="demo-item__title">Icon button</h3>
      <UButton
        type="submit"
        label="Save"
        loading
        loading-label="Submitting"
        loading-size="sm"
        loading-color="var(--uilo-color-text-inverse)"
        :icon="UIconSearch"
        :icon-right="UIconChevronDown"
        :loading-icon="UIconRefresh"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Link button</h3>
      <UButton tag="a" href="#features">Link button</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled link</h3>
      <UButton tag="a" href="#features" disabled>Disabled link</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Secondary button</h3>
      <UButton autofocus variant="secondary">Autofocus</UButton>
    </section>
  </form>
</template>

<style scoped>
.button-features {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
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

### Shapes and styles

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';

import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-stack">
    <div class="example-row">
      <UButton plain>Plain</UButton>
      <UButton variant="primary" plain>Primary</UButton>
      <UButton variant="danger" plain>Danger</UButton>
    </div>
    <div class="example-row">
      <UButton round>Round</UButton>
      <UButton variant="primary" round>Primary</UButton>
      <UButton dashed>Dashed</UButton>
    </div>
    <div class="example-row">
      <UButton link>Link</UButton>
      <UButton text>Text</UButton>
      <UButton variant="primary" circle aria-label="Search">
        <template #icon><UIcon name="search" /></template>
      </UButton>
    </div>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--uilo-space-3);
}

.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
```

### Sizes and states

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">Sizes</h3>
      <div class="example-row">
        <UButton size="sm">Small</UButton>
        <UButton size="md">Medium</UButton>
        <UButton size="lg">Large</UButton>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Loading</h3>
      <UButton loading>Processing</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <UButton disabled>Unavailable</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Block</h3>
      <UButton block>Block button</UButton>
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: min(100%, var(--uilo-size-360));
}

.example-row {
  display: flex;
  flex-wrap: wrap;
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

| Prop            | Type                              | Default       | Description                                                            |
| --------------- | --------------------------------- | ------------- | ---------------------------------------------------------------------- |
| `disabled?`     | `boolean`                         | `false`       | Whether interaction is disabled.                                       |
| `loading?`      | `boolean`                         | `false`       | Show a loading indicator and prevent duplicate clicks.                 |
| `loadingSize?`  | `'sm' \| 'md' \| 'lg'`            | `—`           | Loading indicator size.                                                |
| `loadingColor?` | `string`                          | `—`           | Loading indicator color; only `--uilo-*` token variables are accepted. |
| `block?`        | `boolean`                         | `false`       | Fill the parent width, useful on narrow forms.                         |
| `type?`         | `'button' \| 'submit' \| 'reset'` | `'button'`    | Native button type.                                                    |
| `variant?`      | `ButtonVariant`                   | `'secondary'` | Visual hierarchy.                                                      |
| `size?`         | `ButtonSize`                      | `'md'`        | Control height.                                                        |
| `plain?`        | `boolean`                         | `false`       | Plain button with tinted background and accent text.                   |
| `link?`         | `boolean`                         | `false`       | Link-style button without background or border.                        |
| `text?`         | `boolean`                         | `false`       | Text-style button with a subtle hover background.                      |
| `round?`        | `boolean`                         | `false`       | Fully rounded corners.                                                 |
| `circle?`       | `boolean`                         | `false`       | Circular icon-only button; pair with the icon slot and aria-label.     |
| `dashed?`       | `boolean`                         | `false`       | Dashed border.                                                         |
| `autofocus?`    | `boolean`                         | `false`       | Native autofocus attribute.                                            |
| `tag?`          | `string`                          | `'button'`    | Rendered element tag.                                                  |
| `label?`        | `string`                          | `—`           | Button text when the default slot is omitted.                          |
| `loadingLabel?` | `string`                          | `—`           | Text shown while loading; replaces label.                              |
| `icon?`         | `Component`                       | `—`           | Left icon component.                                                   |
| `iconRight?`    | `Component`                       | `—`           | Right icon component.                                                  |
| `loadingIcon?`  | `Component`                       | `—`           | Loading icon component; defaults to the built-in spinner.              |

### Events

| Event   | Payload               | Description                                               |
| ------- | --------------------- | --------------------------------------------------------- |
| `click` | `[event: MouseEvent]` | Emitted on click; disabled or loading states do not emit. |

### Slots

| Slot         | Payload | Description                                                 |
| ------------ | ------- | ----------------------------------------------------------- |
| `default`    | —       | Button label.                                               |
| `icon`       | —       | Leading icon.                                               |
| `icon-right` | —       | Trailing icon.                                              |
| `loading`    | —       | Custom loading indicator; defaults to the built-in spinner. |

### Type definitions

#### `ButtonVariant`

Button visual hierarchy. Use `primary` only for the main page action and `danger` only for destructive actions.

```ts
'primary' | 'secondary' | 'ghost' | 'danger';
```

#### `ButtonSize`

Control density, corresponding to 28 / 32 / 36px heights.

```ts
'sm' | 'md' | 'lg';
```
