---
name: uilo-kit-segmented
description: "Switch quickly between a small set of mutually exclusive options with controlled state, sizes, block layout, disabled options, and arrow-key navigation."
---
# USegmented Segmented

- Package: `@uilo/kit-segmented`
- Since: 0.2.0
- Docs: https://uiloorg.github.io/kit/components/segmented
- Category: Navigation

Switch quickly between a small set of mutually exclusive options with controlled state, sizes, block layout, disabled options, and arrow-key navigation.

## Install

```bash
pnpm add @uilo/kit-segmented
```

## Usage

```ts
import { USegmented } from '@uilo/kit-segmented';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USegmented } from '@uilo/kit-segmented';

const view = ref<string | number>('list');

const options = [
  { label: 'List', value: 'list' },
  { label: 'Grid', value: 'grid' },
  { label: 'Timeline', value: 'timeline' },
];
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Controlled</h3>
      <USegmented v-model="view" :options="options" aria-label="View mode" />
      <p class="hint">Current: {{ view }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Uncontrolled and sizes</h3>
      <USegmented :default-value="'list'" :options="options" size="sm" />
      <USegmented :default-value="'grid'" :options="options" size="lg" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Block</h3>
      <USegmented block :default-value="'list'" :options="options" aria-label="Block view" />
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

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Block, disabled, and custom content

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USegmented } from '@uilo/kit-segmented';

const mode = ref<string | number>('day');
const custom = ref<string | number>('chart');
const lastChange = ref('');

const onChange = (value: string | number): void => {
  lastChange.value = String(value);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled options and group</h3>
      <USegmented
        v-model="mode"
        :options="[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month', disabled: true },
        ]"
        aria-label="Period"
      />
      <USegmented
        disabled
        :model-value="'day'"
        :options="[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
        ]"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom option content</h3>
      <USegmented
        v-model="custom"
        :options="[
          { label: 'Chart', value: 'chart' },
          { label: 'Table', value: 'table' },
        ]"
        @change="onChange"
      >
        <template #option="{ option, selected }">
          <svg
            class="option-icon"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            aria-hidden="true"
          >
            <path
              v-if="option.value === 'chart'"
              d="M3 13V7M8 13V3M13 13v-4"
              stroke-linecap="round"
            />
            <path
              v-else
              d="M3 4h10v8H3zM3 7h10M6 4v8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          {{ option.label }}
          <span v-if="selected" class="selected-mark" aria-hidden="true">·</span>
        </template>
      </USegmented>
      <p class="hint">Last change: {{ lastChange || 'none' }}</p>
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
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.option-icon {
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
}

.selected-mark {
  color: var(--uilo-color-action-primary);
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

| Prop            | Type                | Default | Description                                                     |
| --------------- | ------------------- | ------- | --------------------------------------------------------------- |
| `modelValue?`   | `SegmentedValue`    | `—`     | Current value; controlled when provided.                        |
| `defaultValue?` | `SegmentedValue`    | `—`     | Initial value when uncontrolled.                                |
| `options?`      | `SegmentedOption[]` | `[]`    | Option list.                                                    |
| `disabled?`     | `boolean`           | `false` | Disable the whole control.                                      |
| `size?`         | `SegmentedSize`     | `'md'`  | Size.                                                           |
| `block?`        | `boolean`           | `false` | Whether to fill the parent width and distribute options evenly. |
| `ariaLabel?`    | `string`            | `''`    | Accessible name for the radio group.                            |

### Events

| Event               | Payload                   | Description                                             |
| ------------------- | ------------------------- | ------------------------------------------------------- |
| `update:modelValue` | `[value: SegmentedValue]` | Emitted when the selected value changes.                |
| `change`            | `[value: SegmentedValue]` | Emitted with the selected value after user interaction. |

### Slots

| Slot     | Payload | Description            |
| -------- | ------- | ---------------------- |
| `option` | —       | Custom option content. |

### Type definitions

#### `SegmentedValue`

Segmented value.

```ts
string | number;
```

#### `SegmentedOption`

Segmented option.

| Field       | Type             | Default | Description                      |
| ----------- | ---------------- | ------- | -------------------------------- |
| `label`     | `string`         | `—`     | Option label.                    |
| `value`     | `SegmentedValue` | `—`     | Option value.                    |
| `disabled?` | `boolean`        | `—`     | Whether this option is disabled. |

#### `SegmentedSize`

Segmented size.

```ts
'sm' | 'md' | 'lg';
```

#### `SegmentedSlotProps`

Segmented slot props.

| Field      | Type              | Default | Description |
| ---------- | ----------------- | ------- | ----------- |
| `option`   | `SegmentedOption` | `—`     | —           |
| `selected` | `boolean`         | `—`     | —           |
