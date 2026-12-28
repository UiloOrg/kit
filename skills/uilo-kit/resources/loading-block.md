---
name: uilo-kit-loading-block
description: "Centered loading block that does not lock scrolling or auto-dismiss, pairing well with async actions."
---
# ULoadingBlock Loading block

- Package: `@uilo/kit-loading-block`
- Since: 1.0.1
- Docs: https://uiloorg.github.io/kit/components/loading-block
- Category: Feedback

Centered loading block that does not lock scrolling or auto-dismiss, pairing well with async actions.

## Install

```bash
pnpm add @uilo/kit-loading-block
```

## Usage

```ts
import { ULoadingBlock } from '@uilo/kit-loading-block';
```

## Examples

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { ULoadingBlock } from '@uilo/kit-loading-block';

const open = ref(false);
const inlineOpen = ref(false);
const customOpen = ref(false);
</script>

<template>
  <div class="demo-loading">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic block</h3>
      <UButton variant="secondary" @click="open = !open">Toggle block</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">lg size and delay</h3>
      <ULoadingBlock
        v-model:open="open"
        spinner-size="lg"
        text="Processing…"
        :delay="120"
        :min-duration="300"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Inline block</h3>
      <UButton variant="secondary" @click="inlineOpen = !inlineOpen">Toggle inline block</UButton>
      <div class="demo-inline">
        <p class="demo-inline__content">Local content area</p>
        <ULoadingBlock v-model:open="inlineOpen" inline text="Processing…" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom indicator</h3>
      <UButton variant="secondary" @click="customOpen = !customOpen">Toggle custom loading</UButton>
      <ULoadingBlock v-model:open="customOpen" label="Custom loading">
        <template #spinner>
          <span class="demo-spinner" aria-hidden="true">…</span>
        </template>
      </ULoadingBlock>
    </section>
  </div>
</template>

<style scoped>
.demo-loading {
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

.demo-inline {
  position: relative;
  width: 100%;
  min-height: var(--uilo-size-120);
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
}

.demo-inline__content {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}

.demo-spinner {
  color: var(--uilo-color-text-inverse);
  font-size: var(--uilo-font-size-16);
}
</style>
```

## API

### Props

| Prop           | Type                   | Default     | Description                                                        |
| -------------- | ---------------------- | ----------- | ------------------------------------------------------------------ |
| `open?`        | `boolean`              | `—`         | Whether the block is visible.                                      |
| `text?`        | `string`               | `—`         | Text.                                                              |
| `spinnerSize?` | `'sm' \| 'md' \| 'lg'` | `'md'`      | Spinner size.                                                      |
| `delay?`       | `number`               | `0`         | Delay in milliseconds to avoid flicker.                            |
| `minDuration?` | `number`               | `0`         | Minimum visible duration in milliseconds.                          |
| `background?`  | `string`               | `''`        | Block background.                                                  |
| `inline?`      | `boolean`              | `false`     | Render inline, absolutely filling the nearest positioned ancestor. |
| `label?`       | `string`               | `'Loading'` | Accessible name when no text is provided.                          |

### Events

| Event         | Payload           | Description                          |
| ------------- | ----------------- | ------------------------------------ |
| `update:open` | `[open: boolean]` | Emitted when the open state changes. |
| `closed`      | `[]`              | Emitted when leaving finishes.       |

### Slots

| Slot      | Payload | Description               |
| --------- | ------- | ------------------------- |
| `spinner` | —       | Custom loading indicator. |

### Functions

#### `showLoadingBlock`

```ts
showLoadingBlock(props?: Props): ImperativeHandle<Props>
```

| Parameter | Type    | Default | Description |
| --------- | ------- | ------- | ----------- |
| `props?`  | `Props` | `{}`    | —           |

**Returns**: `ImperativeHandle<Props>`
