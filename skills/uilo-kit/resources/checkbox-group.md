---
name: uilo-kit-checkbox-group
description: "Manage a set of checkbox values with options, custom slots, select-all, min/max limits, and disabled states."
---
# UCheckboxGroup Checkbox group

- Package: `@uilo/kit-checkbox-group`
- Since: 0.2.0
- Docs: https://uiloorg.github.io/kit/components/checkbox-group
- Category: Form

Manage a set of checkbox values with options, custom slots, select-all, min/max limits, and disabled states.

## Install

```bash
pnpm add @uilo/kit-checkbox-group
```

## Usage

```ts
import { UCheckboxGroup } from '@uilo/kit-checkbox-group';
```

## Examples

### Options and direction

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCheckboxGroup } from '@uilo/kit-checkbox-group';

const selected = ref<(string | number)[]>(['read']);

const options = [
  { label: 'Read', value: 'read' },
  { label: 'Write', value: 'write' },
  { label: 'Delete', value: 'delete' },
  { label: 'Manage members', value: 'manage' },
];
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Controlled and horizontal</h3>
      <UCheckboxGroup
        v-model="selected"
        :options="options"
        name="permission"
        aria-label="Permission scope"
      />
      <p class="hint">Selected: {{ selected.join(', ') || 'none' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Uncontrolled, vertical, and small</h3>
      <UCheckboxGroup
        :default-value="['email']"
        direction="vertical"
        size="sm"
        :options="[
          { label: 'Email notifications', value: 'email' },
          { label: 'In-app notifications', value: 'inbox' },
          { label: 'Desktop notifications', value: 'desktop', disabled: true },
        ]"
      />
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

### Select all, limits, and custom content

```vue
<script setup lang="ts">
import { UCheckbox } from '@uilo/kit-checkbox';
import { ref } from 'vue';

import { UCheckboxGroup } from '@uilo/kit-checkbox-group';

const all = ref<(string | number)[]>(['design']);
const limited = ref<(string | number)[]>(['one']);
const custom = ref<(string | number)[]>(['custom-a']);
const lastChange = ref('');

const onChange = (value: (string | number)[]): void => {
  lastChange.value = value.length ? value.join(', ') : 'none';
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Select all and indeterminate</h3>
      <UCheckboxGroup
        v-model="all"
        select-all
        select-all-label="Select all skills"
        :options="[
          { label: 'Design', value: 'design' },
          { label: 'Frontend', value: 'frontend' },
          { label: 'Backend', value: 'backend' },
          { label: 'QA', value: 'qa', disabled: true },
        ]"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Minimum and maximum</h3>
      <UCheckboxGroup
        v-model="limited"
        :min="1"
        :max="2"
        :options="[
          { label: 'Option one', value: 'one' },
          { label: 'Option two', value: 'two' },
          { label: 'Option three', value: 'three' },
        ]"
      />
      <p class="hint">{{ limited.length }} selected, limit 1 to 2</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom slot and events</h3>
      <UCheckboxGroup v-model="custom" aria-label="Custom options" @change="onChange">
        <template #default="{ isChecked, toggle, isDisabled }">
          <UCheckbox
            :model-value="isChecked('custom-a')"
            :disabled="isDisabled('custom-a')"
            label="Custom A"
            @update:model-value="toggle('custom-a')"
          />
          <UCheckbox
            :model-value="isChecked('custom-b')"
            :disabled="isDisabled('custom-b')"
            label="Custom B"
            @update:model-value="toggle('custom-b')"
          />
        </template>
      </UCheckboxGroup>
      <p class="hint">Last change: {{ lastChange || 'none' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Disable the group</h3>
      <UCheckboxGroup
        disabled
        :model-value="['read']"
        :options="[
          { label: 'Read', value: 'read' },
          { label: 'Write', value: 'write' },
        ]"
      />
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

## API

### Props

| Prop              | Type                     | Default                    | Description                                                          |
| ----------------- | ------------------------ | -------------------------- | -------------------------------------------------------------------- |
| `modelValue?`     | `CheckboxValue[]`        | `—`                        | Selected values; controlled when provided.                           |
| `defaultValue?`   | `CheckboxValue[]`        | `[]`                       | Initially selected values when uncontrolled.                         |
| `options?`        | `CheckboxOption[]`       | `[]`                       | Option list; when empty, the default slot renders custom checkboxes. |
| `disabled?`       | `boolean`                | `false`                    | Disable the whole group.                                             |
| `direction?`      | `CheckboxGroupDirection` | `'horizontal'`             | Layout direction.                                                    |
| `min?`            | `number`                 | `0`                        | Minimum selected count.                                              |
| `max?`            | `number`                 | `Number.POSITIVE_INFINITY` | Maximum selected count.                                              |
| `name?`           | `string`                 | `''`                       | Native name.                                                         |
| `ariaLabel?`      | `string`                 | `''`                       | Accessible name for the group.                                       |
| `selectAll?`      | `boolean`                | `false`                    | Whether to show a select-all checkbox; only applies in options mode. |
| `selectAllLabel?` | `string`                 | `''`                       | Label for the select-all checkbox; empty hides it.                   |
| `size?`           | `CheckboxGroupSize`      | `'md'`                     | Size.                                                                |

### Events

| Event               | Payload                    | Description                                           |
| ------------------- | -------------------------- | ----------------------------------------------------- |
| `update:modelValue` | `[value: CheckboxValue[]]` | Emitted when the selected set changes.                |
| `change`            | `[value: CheckboxValue[]]` | Emitted with the selected set after user interaction. |

### Slots

| Slot      | Payload | Description           |
| --------- | ------- | --------------------- |
| `default` | —       | Custom checkbox list. |

### Type definitions

#### `CheckboxValue`

Checkbox value.

```ts
string | number;
```

#### `CheckboxOption`

Checkbox option.

| Field       | Type            | Default | Description                      |
| ----------- | --------------- | ------- | -------------------------------- |
| `label`     | `string`        | `—`     | Option label.                    |
| `value`     | `CheckboxValue` | `—`     | Option value.                    |
| `disabled?` | `boolean`       | `—`     | Whether this option is disabled. |

#### `CheckboxGroupDirection`

Layout direction.

```ts
'horizontal' | 'vertical';
```

#### `CheckboxGroupSize`

Checkbox group size.

```ts
'sm' | 'md' | 'lg';
```

#### `CheckboxGroupSlotProps`

Checkbox group slot props.

| Field        | Type                                | Default | Description                  |
| ------------ | ----------------------------------- | ------- | ---------------------------- |
| `isChecked`  | `(value: CheckboxValue) => boolean` | `—`     | Whether a value is selected. |
| `toggle`     | `(value: CheckboxValue) => void`    | `—`     | Toggle a value.              |
| `isDisabled` | `(value: CheckboxValue) => boolean` | `—`     | Whether a value is disabled. |
