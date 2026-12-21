---
name: uilo-kit-radio-group
description: "A group of mutually exclusive radio options with controlled and uncontrolled state, readonly, required, sizes, button appearance and custom options."
---
# URadioGroup Radio Group

- Package: `@uilo/kit-radio-group`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/radio-group
- Category: Form

A group of mutually exclusive radio options with controlled and uncontrolled state, readonly, required, sizes, button appearance and custom options.

## Install

```bash
pnpm add @uilo/kit-radio-group
```

## Usage

```ts
import { URadioGroup } from '@uilo/kit-radio-group';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const horizontal = ref('email');
const vertical = ref('comfortable');
const message = ref('');
const options = [
  { label: 'Email', value: 'email' },
  { label: 'SMS', value: 'sms' },
  { label: 'Inbox', value: 'inbox' },
];
const spacingOptions = [
  { label: 'Compact', value: 'compact' },
  { label: 'Comfortable', value: 'comfortable' },
  { label: 'Spacious', value: 'spacious' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 id="radio-group-label" class="demo-item__title">Horizontal</h3>
      <URadioGroup
        id="radio-group-basic"
        v-model="horizontal"
        name="notification"
        :options="options"
        direction="horizontal"
        required
        aria-labelledby="radio-group-label"
        @change="message = `Selected: ${$event}`"
      />
      <p class="demo-value">
        Current value: {{ horizontal }}; {{ message || 'change not fired yet' }}
      </p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Vertical</h3>
      <URadioGroup
        v-model="vertical"
        :options="spacingOptions"
        direction="vertical"
        aria-label="Spacing"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-6);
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

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Controlled and uncontrolled

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const controlled = ref('monthly');
const uncontrolled = ref('yearly');
const options = [
  { label: 'Monthly', value: 'monthly' },
  { label: 'Yearly', value: 'yearly' },
  { label: 'Lifetime', value: 'lifetime' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Controlled</h3>
      <URadioGroup
        v-model="controlled"
        :options="options"
        direction="horizontal"
        aria-label="Billing period (controlled)"
      />
      <p class="demo-value">Current value: {{ controlled }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Uncontrolled</h3>
      <URadioGroup
        :default-value="'yearly'"
        :options="options"
        direction="horizontal"
        aria-label="Billing period (uncontrolled)"
        @change="uncontrolled = String($event)"
      />
      <p class="demo-value">Current value: {{ uncontrolled }}</p>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-6);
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

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### States

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const partial = ref('enabled');

const options = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
  { label: 'Option C', value: 'c' },
];
const partialOptions = [
  { label: 'Enabled', value: 'enabled' },
  { label: 'Disabled', value: 'disabled', disabled: true },
  { label: 'Enabled B', value: 'enabled-b' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Group disabled</h3>
      <URadioGroup
        :model-value="'a'"
        :options="options"
        direction="horizontal"
        disabled
        aria-label="Group disabled"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Option disabled</h3>
      <URadioGroup
        v-model="partial"
        :options="partialOptions"
        direction="horizontal"
        aria-label="Option disabled"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Readonly</h3>
      <URadioGroup
        :model-value="'a'"
        :options="options"
        direction="horizontal"
        readonly
        aria-label="Readonly"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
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

### Sizes

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const small = ref('a');
const medium = ref('a');
const large = ref('a');
const options = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
];
</script>

<template>
  <div class="demo">
    <URadioGroup
      v-model="small"
      :options="options"
      size="sm"
      direction="horizontal"
      aria-label="Small"
    />
    <URadioGroup
      v-model="medium"
      :options="options"
      size="md"
      direction="horizontal"
      aria-label="Default"
    />
    <URadioGroup
      v-model="large"
      :options="options"
      size="lg"
      direction="horizontal"
      aria-label="Large"
    />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-4);
}
</style>
```

### Variants

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const defaultValue = ref('a');
const buttonValue = ref('a');
const options = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
  { label: 'Option C', value: 'c', disabled: true },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Default style</h3>
      <URadioGroup
        v-model="defaultValue"
        :options="options"
        direction="horizontal"
        aria-label="Default style"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Button style</h3>
      <URadioGroup
        v-model="buttonValue"
        :options="options"
        direction="horizontal"
        variant="button"
        aria-label="Button style"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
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

### Custom options

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const value = ref('team');
const options = [
  { label: 'Personal', value: 'personal' },
  { label: 'Team', value: 'team' },
  { label: 'Enterprise', value: 'enterprise' },
];
</script>

<template>
  <div class="demo">
    <URadioGroup v-model="value" :options="options" direction="vertical" aria-label="Plan">
      <template #option="{ option, checked }">
        <span class="demo-option">
          <span class="demo-option__label">{{ option.label }}</span>
          <span v-if="option.value === 'team'" class="demo-option__badge">Recommended</span>
          <span v-if="checked" class="demo-option__state">Selected</span>
        </span>
      </template>
    </URadioGroup>
    <p class="demo-value">Current value: {{ value }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-option {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-option__label {
  font-weight: var(--uilo-font-weight-medium);
}

.demo-option__badge {
  padding: 0 var(--uilo-space-1);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-option__state,
.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop              | Type                         | Default      | Description                                                  |
| ----------------- | ---------------------------- | ------------ | ------------------------------------------------------------ |
| `modelValue?`     | `RadioGroupValue`            | `—`          | Current selected value; controlled when provided.            |
| `defaultValue?`   | `RadioGroupValue`            | `—`          | Initial selected value when uncontrolled.                    |
| `options?`        | `RadioOption[]`              | `[]`         | Option list.                                                 |
| `direction?`      | `'horizontal' \| 'vertical'` | `'vertical'` | Layout direction.                                            |
| `disabled?`       | `boolean`                    | `false`      | Whether the whole group is disabled.                         |
| `readonly?`       | `boolean`                    | `false`      | Whether readonly; focusable but not changeable.              |
| `required?`       | `boolean`                    | `false`      | Whether a selection is required.                             |
| `name?`           | `string`                     | `''`         | Native name; generated automatically when omitted.           |
| `id?`             | `string`                     | `—`          | Root element id.                                             |
| `ariaLabel?`      | `string`                     | `''`         | Accessible name used when there is no visible group heading. |
| `ariaLabelledby?` | `string`                     | `''`         | Id of the visible group heading.                             |
| `size?`           | `'sm' \| 'md' \| 'lg'`       | `'md'`       | Size.                                                        |
| `variant?`        | `'default' \| 'button'`      | `'default'`  | Appearance.                                                  |

### Events

| Event               | Payload                    | Description                      |
| ------------------- | -------------------------- | -------------------------------- |
| `update:modelValue` | `[value: RadioGroupValue]` | Emitted when selected.           |
| `change`            | `[value: RadioGroupValue]` | Emitted after selection changes. |

### Exposed API

| Method  | Type                  | Description                                                                      |
| ------- | --------------------- | -------------------------------------------------------------------------------- |
| `root`  | `HTMLElement \| null` | Root element.                                                                    |
| `focus` | `() => void`          | Focus the selected option, or the first enabled option when nothing is selected. |
| `blur`  | `() => void`          | Blur the focused input.                                                          |

### Slots

| Slot     | Payload                                                        | Description            |
| -------- | -------------------------------------------------------------- | ---------------------- |
| `option` | `option: RadioOption`<br>`index: number`<br>`checked: boolean` | Custom option content. |

### Type definitions

#### `RadioGroupValue`

Radio group value.

```ts
string | number | boolean;
```

#### `RadioOption`

Radio option.

| Field       | Type              | Default | Description       |
| ----------- | ----------------- | ------- | ----------------- |
| `label`     | `string`          | `—`     | Visible label.    |
| `value`     | `RadioGroupValue` | `—`     | Option value.     |
| `disabled?` | `boolean`         | `false` | Whether disabled. |
