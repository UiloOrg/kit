---
name: uilo-kit-icon
description: "Icon container with consistent sizing and accessibility, bundling preset icons and supporting custom SVG slots."
---
# UIcon Icon

- Package: `@uilo/kit-icon`
- Since: 1.0.1
- Docs: https://uiloorg.github.io/kit/components/icon
- Category: Basic

Icon container with consistent sizing and accessibility, bundling preset icons and supporting custom SVG slots.

## Install

```bash
pnpm add @uilo/kit-icon
```

## Usage

```ts
import { UIcon } from '@uilo/kit-icon';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic icon</h3>
      <UIcon name="search" label="Search" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Preset icon</h3>
      <UIcon name="settings" label="Settings" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">State icon</h3>
      <UIcon name="check" label="Done" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom color</h3>
      <UIcon name="heart" size="lg" color="var(--uilo-color-state-danger)" label="Favorite" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Stroke width</h3>
      <UIcon name="star" size="lg" :stroke-width="1.5" label="Star" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-4);
  color: var(--uilo-color-text-primary);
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

### All preset icons

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { copyText } from '@uilo/kit-clipboard';
import { onBeforeUnmount, ref } from 'vue';

import { UIcon, iconRegistry } from '@uilo/kit-icon';

const icons = Object.entries(iconRegistry);
const copied = ref('');
let timer: ReturnType<typeof setTimeout> | null = null;

const copy = async (name: string): Promise<void> => {
  try {
    await copyText(name);
    copied.value = name;
  } catch {
    copied.value = '';
    return;
  }
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    copied.value = '';
  }, 1500);
};

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <ul class="all-icons">
    <li v-for="[name, icon] in icons" :key="name" class="all-icons__item">
      <UButton
        variant="ghost"
        class="all-icons__button"
        :aria-label="`Copy ${name}`"
        @click="copy(name)"
      >
        <UIcon size="lg"><component :is="icon" /></UIcon>
        <span class="all-icons__name">{{ copied === name ? 'Copied' : name }}</span>
      </UButton>
    </li>
  </ul>
</template>

<style scoped>
.all-icons {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(var(--uilo-size-120), 100%), 1fr));
  gap: var(--uilo-space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.all-icons__item {
  display: flex;
  min-width: 0;
}

.all-icons__button {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: var(--uilo-space-2);
  height: auto;
  padding: var(--uilo-space-3);
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: transparent;
  color: var(--uilo-color-text-primary);
  white-space: normal;
}

.all-icons__button:hover {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
}

.all-icons__name {
  font-size: var(--uilo-font-size-12);
  color: var(--uilo-color-text-secondary);
  word-break: break-all;
  text-align: center;
}
</style>
```

### Preset icons

```vue
<script setup lang="ts">
import { UIcon, UIconRefresh, UIconSearch, UIconSettings } from '@uilo/kit-icon';
</script>

<template>
  <div class="preset-demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Preset icon</h3>
      <div class="preset-demo__row">
        <UIcon name="search" size="lg" label="Search" />
        <UIcon name="settings" size="lg" label="Settings" />
        <UIcon name="close" size="lg" label="Close" />
        <UIcon name="user" size="lg" label="User" />
        <UIcon name="check" size="lg" label="Done" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Named import</h3>
      <div class="preset-demo__row">
        <UIconSearch :size="24" aria-label="Named import" />
        <UIconSettings :size="32" />
        <UIconRefresh spin :size="24" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Pixel size</h3>
      <div class="preset-demo__row preset-demo__row--muted">
        <UIcon name="star" :size="20" />
        <UIcon name="heart" :size="20" />
        <UIcon name="bell" :size="20" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.preset-demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.preset-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.preset-demo__row--muted {
  color: var(--uilo-color-text-secondary);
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

### State icons

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Loading state</h3>
      <UIcon name="refresh" spin size="lg" label="Loading" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Done state</h3>
      <UIcon name="check" size="lg" label="Done" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Inherits text color</h3>
      <span class="color-row">
        <span class="color-sample is-success">
          <UIcon name="check" size="lg" />
          <span>Success</span>
        </span>
        <span class="color-sample is-danger">
          <UIcon name="close" size="lg" />
          <span>Error</span>
        </span>
      </span>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-4);
  color: var(--uilo-color-text-primary);
}

.color-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.color-sample {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  font-size: var(--uilo-font-size-13);
}

.color-sample.is-success {
  color: var(--uilo-color-state-success);
}

.color-sample.is-danger {
  color: var(--uilo-color-state-danger);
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

| Prop           | Type                 | Default     | Description                                                          |
| -------------- | -------------------- | ----------- | -------------------------------------------------------------------- |
| `size?`        | `IconSize \| number` | `'md'`      | Size token or pixel value; falls back to the global config, then md. |
| `name?`        | `IconName`           | `undefined` | Preset icon name; omit when using the slot.                          |
| `label?`       | `string`             | `—`         | Accessible name; omitted icons are decorative.                       |
| `spin?`        | `boolean`            | `false`     | Rotate continuously for loading states.                              |
| `color?`       | `string`             | `''`        | Icon color; inherits the current text color when omitted.            |
| `strokeWidth?` | `number \| string`   | `—`         | SVG stroke width; keeps the icon default when omitted.               |

### Slots

| Slot      | Payload | Description                                |
| --------- | ------- | ------------------------------------------ |
| `default` | —       | Custom SVG icon content; overrides `name`. |

### Type definitions

#### `IconSize`

Icon size, corresponding to 16 / 20 / 24px.

```ts
'sm' | 'md' | 'lg';
```

#### `IconName`

Preset icon name.

```ts
keyof typeof ICON_PATHS
```

### Functions

#### `createIcon`

```ts
createIcon(name: string, paths: readonly string[]): Component
```

| Parameter | Type                | Default | Description |
| --------- | ------------------- | ------- | ----------- |
| `name`    | `string`            | —       | —           |
| `paths`   | `readonly string[]` | —       | —           |

**Returns**: `Component`

### Variables

| Variable       | Type                          | Value | Description |
| -------------- | ----------------------------- | ----- | ----------- |
| `ICON_PATHS`   | `unknown`                     | —     | —           |
| `iconRegistry` | `Record<IconName, Component>` | —     | —           |
