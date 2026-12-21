---
name: uilo-kit-input
description: "Single-line text input with sizes, native attributes, invalid state, character count, clearable and prefix/suffix content."
---
# UInput Input

- Package: `@uilo/kit-input`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/input
- Category: Form

Single-line text input with sizes, native attributes, invalid state, character count, clearable and prefix/suffix content.

## Install

```bash
pnpm add @uilo/kit-input
```

## Usage

```ts
import { UInput } from '@uilo/kit-input';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { UIcon } from '@uilo/kit-icon';
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const value = ref('uilo');
const limited = ref('uilo');
const invalid = ref('bad value');
</script>

<template>
  <div class="demo">
    <UInput v-model="value" name="app-name" placeholder="App name" />
    <UInput v-model="value" name="clearable" clearable placeholder="Clearable" clear-label="Clear">
      <template #prefix><UIcon name="search" size="sm" /></template>
    </UInput>
    <UInput
      v-model="limited"
      name="limited"
      :maxlength="20"
      show-count
      placeholder="Up to 20 characters"
    />
    <UFormField label="App ID" hint="Lowercase letters, digits and dots" html-for="app-id">
      <UInput id="app-id" size="sm" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="Invalid value" error="Enter a valid URL" html-for="bad">
      <UInput id="bad" v-model="invalid" invalid />
    </UFormField>
    <UInput model-value="Read-only content" name="readonly" readonly />
    <UInput model-value="Disabled content" name="disabled" disabled />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}
</style>
```

### Sizes

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const small = ref('Small');
const medium = ref('Default');
const large = ref('Large');
</script>

<template>
  <div class="demo">
    <UInput v-model="small" name="size-sm" size="sm" placeholder="Small" />
    <UInput v-model="medium" name="size-md" size="md" placeholder="Default" />
    <UInput v-model="large" name="size-lg" size="lg" placeholder="Large" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}
</style>
```

### Prefix, suffix and buttons

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const search = ref('');
const email = ref('');
const weight = ref('12');
const site = ref('uilo.dev');
const keyword = ref('');
const action = ref('');

const onSearch = (): void => {
  action.value = `Searching: ${search.value.trim()}`;
};

const onVisit = (): void => {
  action.value = `Visit: https://${site.value.trim()}`;
};

const onFilter = (): void => {
  action.value = `Filtering: ${keyword.value.trim() || 'all apps'}`;
};
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">Attached suffix button (append)</h3>
      <p class="demo-item__desc">
        The button joins the field as a group; click or press Enter to search.
      </p>
      <UInput
        v-model="search"
        type="search"
        name="search"
        autocomplete="off"
        placeholder="Search apps"
        @keyup.enter="onSearch"
        @append="onSearch"
      >
        <template #prefix><UIcon name="search" size="sm" /></template>
        <template #append>Search</template>
      </UInput>
      <p v-if="action" class="hint">{{ action }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Attached prefix block (prepend)</h3>
      <p class="demo-item__desc">A protocol prefix plus a visit button forms an input group.</p>
      <UInput v-model="site" name="site" placeholder="uilo.dev" @append="onVisit">
        <template #prepend>https://</template>
        <template #append>Visit</template>
      </UInput>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Clickable prefix</h3>
      <p class="demo-item__desc">
        Both prepend and append emit click events that can be bound separately.
      </p>
      <UInput
        v-model="keyword"
        name="keyword"
        placeholder="Filter apps"
        @prepend="onFilter"
        @append="onFilter"
      >
        <template #prepend><UIcon name="filter" size="sm" /></template>
        <template #append>Filter</template>
      </UInput>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Native input types</h3>
      <p class="demo-item__desc">
        type is passed to the native input, e.g. email for browser validation.
      </p>
      <UInput
        v-model="email"
        type="email"
        name="email"
        autocomplete="email"
        placeholder="name@example.com"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Inline suffix</h3>
      <p class="demo-item__desc">
        Use suffix for light content such as a unit; it stays inside the field.
      </p>
      <UInput v-model="weight" name="weight" placeholder="Weight">
        <template #suffix>kg</template>
      </UInput>
    </section>
  </div>
</template>

<style scoped>
.demo-list {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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

.demo-item__desc,
.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Native attributes and accessibility

```vue
<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const email = ref('');
const search = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Native validation and description</h3>
      <ULabel id="input-native-label" html-for="input-native" text="Email" />
      <UInput
        id="input-native"
        v-model="email"
        name="email"
        type="email"
        autocomplete="email"
        inputmode="email"
        required
        :minlength="5"
        pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
        aria-labelledby="input-native-label"
        aria-describedby="input-native-hint"
        placeholder="name@example.com"
      />
      <p id="input-native-hint" class="demo-hint">Use a work email in the form name@example.com.</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Without a visible label</h3>
      <UInput
        v-model="search"
        name="search"
        aria-label="Search"
        clearable
        placeholder="Search components"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop               | Type                                                                                  | Default  | Description                                         |
| ------------------ | ------------------------------------------------------------------------------------- | -------- | --------------------------------------------------- |
| `modelValue?`      | `string \| number`                                                                    | `''`     | Bound value.                                        |
| `type?`            | `'text' \| 'password' \| 'email' \| 'search' \| 'number' \| 'url' \| 'tel'`           | `'text'` | Native input type.                                  |
| `size?`            | `InputSize`                                                                           | `'md'`   | Control height.                                     |
| `placeholder?`     | `string`                                                                              | `''`     | Placeholder text.                                   |
| `disabled?`        | `boolean`                                                                             | `false`  | Whether interaction is disabled.                    |
| `readonly?`        | `boolean`                                                                             | `false`  | Read-only.                                          |
| `invalid?`         | `boolean`                                                                             | `false`  | Invalid state, sets aria-invalid.                   |
| `clearable?`       | `boolean`                                                                             | `false`  | Show a clear button when there is a value.          |
| `showCount?`       | `boolean`                                                                             | `false`  | Show the character count.                           |
| `maxlength?`       | `number`                                                                              | `—`      | Native maximum length.                              |
| `minlength?`       | `number`                                                                              | `—`      | Native minimum length.                              |
| `pattern?`         | `string`                                                                              | `''`     | Native pattern.                                     |
| `inputmode?`       | `'none' \| 'text' \| 'tel' \| 'url' \| 'email' \| 'numeric' \| 'decimal' \| 'search'` | `—`      | Native inputmode.                                   |
| `required?`        | `boolean`                                                                             | `false`  | Whether required.                                   |
| `id?`              | `string`                                                                              | `—`      | Native id.                                          |
| `name?`            | `string`                                                                              | `''`     | Native name.                                        |
| `autocomplete?`    | `string`                                                                              | `''`     | Native autocomplete.                                |
| `ariaLabel?`       | `string`                                                                              | `''`     | Accessible name when no visible label is available. |
| `ariaLabelledby?`  | `string`                                                                              | `''`     | Id of the visible label.                            |
| `ariaDescribedby?` | `string`                                                                              | `''`     | Id of the hint or error text.                       |
| `clearLabel?`      | `string`                                                                              | `''`     | Accessible name for the clear button.               |

### Events

| Event               | Payload               | Description                                 |
| ------------------- | --------------------- | ------------------------------------------- |
| `update:modelValue` | `[value: string]`     | Emitted when the value changes.             |
| `input`             | `[value: string]`     | Mirrors the native input event.             |
| `change`            | `[value: string]`     | Emitted on blur or commit.                  |
| `clear`             | `[]`                  | Emitted when the clear button is clicked.   |
| `focus`             | `[event: FocusEvent]` | Emitted on focus.                           |
| `blur`              | `[event: FocusEvent]` | Emitted on blur.                            |
| `prepend`           | `[]`                  | Emitted when the prepend button is clicked. |
| `append`            | `[]`                  | Emitted when the append button is clicked.  |

### Exposed API

| Method   | Type                       | Description |
| -------- | -------------------------- | ----------- |
| `input`  | `HTMLInputElement \| null` | —           |
| `focus`  | `() => void`               | —           |
| `blur`   | `() => void`               | —           |
| `select` | `() => void`               | —           |
| `clear`  | `() => void`               | —           |

### Slots

| Slot      | Payload | Description                   |
| --------- | ------- | ----------------------------- |
| `prepend` | —       | Attached button on the left.  |
| `prefix`  | —       | Leading content.              |
| `suffix`  | —       | Trailing content.             |
| `append`  | —       | Attached button on the right. |

### Type definitions

#### `InputSize`

Input size.

```ts
'sm' | 'md' | 'lg';
```
