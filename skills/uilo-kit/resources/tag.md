---
name: uilo-kit-tag
description: "Lightweight category and status labels with semantic colors, sizes, closable and clickable states, and icons."
---
# UTag Tag

- Package: `@uilo/kit-tag`
- Since: 0.2.0
- Docs: https://uiloorg.github.io/kit/components/tag
- Category: Basic

Lightweight category and status labels with semantic colors, sizes, closable and clickable states, and icons.

## Install

```bash
pnpm add @uilo/kit-tag
```

## Usage

```ts
import { UTag } from '@uilo/kit-tag';
```

## Examples

### Variants and sizes

```vue
<script setup lang="ts">
import { UTag } from '@uilo/kit-tag';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Semantic variants</h3>
      <div class="tag-row">
        <UTag>Default</UTag>
        <UTag variant="brand">Brand</UTag>
        <UTag variant="info">In progress</UTag>
        <UTag variant="success">Published</UTag>
        <UTag variant="warning">In review</UTag>
        <UTag variant="danger">Failed</UTag>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Sizes</h3>
      <div class="tag-row">
        <UTag size="sm" variant="brand">Small</UTag>
        <UTag variant="brand">Medium</UTag>
      </div>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
```

### Interaction and appearance

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTag } from '@uilo/kit-tag';

const tags = ref(['Frontend', 'Design system', 'Accessibility']);
const clicked = ref('');

const remove = (tag: string): void => {
  tags.value = tags.value.filter((item) => item !== tag);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Closable</h3>
      <div class="tag-row">
        <UTag
          v-for="tag in tags"
          :key="tag"
          closable
          :close-label="`Remove ${tag}`"
          @close="remove(tag)"
        >
          {{ tag }}
        </UTag>
        <span v-if="tags.length === 0" class="hint">All tags removed</span>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Clickable</h3>
      <div class="tag-row">
        <UTag variant="brand" clickable @click="clicked = 'Brand'">Brand</UTag>
        <UTag variant="info" clickable @click="clicked = 'In progress'">In progress</UTag>
        <UTag clickable disabled>Disabled</UTag>
        <span v-if="clicked" class="hint">Selected: {{ clicked }}</span>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Appearance</h3>
      <div class="tag-row">
        <UTag variant="success" round>Pill</UTag>
        <UTag variant="warning" :bordered="false">Borderless</UTag>
        <UTag variant="brand">
          <template #icon>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M8 2v12M2 8h12" stroke-linecap="round" />
            </svg>
          </template>
          New
        </UTag>
      </div>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.hint {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop          | Type         | Default     | Description                                                                          |
| ------------- | ------------ | ----------- | ------------------------------------------------------------------------------------ |
| `variant?`    | `TagVariant` | `'neutral'` | Semantic variant.                                                                    |
| `size?`       | `TagSize`    | `'md'`      | Size.                                                                                |
| `closable?`   | `boolean`    | `false`     | Whether to show the close button.                                                    |
| `closeLabel?` | `string`     | `''`        | Accessible name for the close button; defaults to the current locale "remove" label. |
| `disabled?`   | `boolean`    | `false`     | Whether interaction is disabled.                                                     |
| `round?`      | `boolean`    | `false`     | Whether to use a pill radius.                                                        |
| `bordered?`   | `boolean`    | `true`      | Whether to show a border.                                                            |
| `clickable?`  | `boolean`    | `false`     | Whether the tag is clickable; enables keyboard and role support.                     |

### Events

| Event   | Payload                                | Description                                                                    |
| ------- | -------------------------------------- | ------------------------------------------------------------------------------ |
| `click` | `[event: MouseEvent \| KeyboardEvent]` | Emitted when the tag is activated.                                             |
| `close` | `[]`                                   | Emitted when the close button is clicked; removal is controlled by the caller. |

### Slots

| Slot      | Payload | Description   |
| --------- | ------- | ------------- |
| `default` | —       | Tag content.  |
| `icon`    | —       | Leading icon. |

### Type definitions

#### `TagVariant`

Tag semantic variant.

```ts
'neutral' | 'brand' | 'info' | 'success' | 'warning' | 'danger';
```

#### `TagSize`

Tag size.

```ts
'sm' | 'md';
```
