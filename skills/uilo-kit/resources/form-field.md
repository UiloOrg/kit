---
name: uilo-kit-form-field
description: "Container combining label, hint, error and control."
---
# UFormField Form field

- Package: `@uilo/kit-form-field`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/form-field
- Category: Form

Container combining label, hint, error and control.

## Install

```bash
pnpm add @uilo/kit-form-field
```

## Usage

```ts
import { UFormField } from '@uilo/kit-form-field';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { UFormField } from '@uilo/kit-form-field';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">Label and hint</h3>
      <UFormField
        v-slot="{ describedBy }"
        label="App ID"
        label-suffix=":"
        hint="Lowercase letters, digits and dots"
        html-for="app-id"
      >
        <UInput id="app-id" :aria-describedby="describedBy" placeholder="com.example.app" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Required field</h3>
      <UFormField
        v-slot="{ describedBy, required }"
        label="Email"
        required
        required-mark="Required"
        html-for="email"
      >
        <UInput
          id="email"
          type="email"
          :required="required"
          :aria-describedby="describedBy"
          placeholder="dev@example.com"
        />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Error state</h3>
      <UFormField
        v-slot="{ describedBy, invalid }"
        label="Callback URL"
        error="Invalid URL"
        html-for="callback"
      >
        <UInput
          id="callback"
          :invalid="invalid"
          :aria-describedby="describedBy"
          model-value="ftp://"
        />
      </UFormField>
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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

### Label, hint and error

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
import { UInput } from '@uilo/kit-input';
import { UTextarea } from '@uilo/kit-textarea';
import { ref } from 'vue';

import { UFormField } from '@uilo/kit-form-field';

const name = ref('demo');
const description = ref('');
const callback = ref('');
</script>

<template>
  <div class="example-column">
    <UFormField html-for="custom-label" label-position="inline">
      <template #default="{ describedBy, labelledBy }">
        <UInput
          id="custom-label"
          :aria-labelledby="labelledBy"
          :aria-describedby="describedBy"
          placeholder="Labels can contain icons and custom content"
        />
      </template>
      <template #label>
        <span class="field-label">
          Custom label
          <UIcon name="info" size="sm" aria-label="Hint" />
        </span>
      </template>
    </UFormField>
    <UFormField
      v-slot="{ describedBy }"
      label="Release notes"
      hint="Markdown supported, up to 500 characters"
    >
      <UTextarea
        v-model="description"
        :rows="3"
        :aria-describedby="describedBy"
        placeholder="What changed"
      />
    </UFormField>
    <UFormField
      v-slot="{ describedBy, invalid, required }"
      label="App name"
      required
      error="Name is already taken"
      html-for="field-name"
    >
      <UInput
        id="field-name"
        v-model="name"
        :invalid="invalid"
        :required="required"
        :aria-describedby="describedBy"
      />
    </UFormField>
    <UFormField label="Callback URL">
      <template #default="{ describedBy }">
        <UInput
          v-model="callback"
          :aria-describedby="describedBy"
          placeholder="https://example.com/callback"
        />
      </template>
      <template #message>
        <span class="field-message">
          <UIcon name="warning" size="sm" aria-hidden="true" />
          HTTPS is required
        </span>
      </template>
    </UFormField>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
}

.field-label,
.field-message {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
}

.field-message {
  color: var(--uilo-color-state-warning-fg);
}
</style>
```

## API

### Props

| Prop             | Type                | Default | Description                                 |
| ---------------- | ------------------- | ------- | ------------------------------------------- |
| `label?`         | `string`            | `''`    | Label text.                                 |
| `labelSuffix?`   | `string`            | `''`    | Suffix appended to the label, e.g. a colon. |
| `hint?`          | `string`            | `''`    | Helper text shown when there is no error.   |
| `error?`         | `string`            | `''`    | Error text, takes precedence over the hint. |
| `required?`      | `boolean`           | `false` | Show a required marker.                     |
| `requiredMark?`  | `string`            | `'*'`   | Text of the required marker.                |
| `htmlFor?`       | `string`            | `''`    | Id of the associated control.               |
| `id?`            | `string`            | `—`     | Container id.                               |
| `labelPosition?` | `FormLabelPosition` | `—`     | —                                           |
| `labelAlign?`    | `FormLabelAlign`    | `—`     | Overrides the form label alignment.         |
| `labelWidth?`    | `string \| number`  | `—`     | Overrides the form label width.             |
| `disabled?`      | `boolean`           | `false` | Whether the field looks disabled.           |

### Slots

| Slot      | Payload                                                                                                           | Description                                                                          |
| --------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `default` | `describedBy: string`<br>`labelledBy: string`<br>`invalid: boolean`<br>`required: boolean`<br>`disabled: boolean` | Form control; scope exposes describedBy, labelledBy, invalid, required and disabled. |
| `label`   | —                                                                                                                 | —                                                                                    |
| `message` | —                                                                                                                 | —                                                                                    |

### Type definitions

#### `FormLabelPosition`

```ts
'top' | 'left' | 'inline';
```

#### `FormLabelAlign`

```ts
'left' | 'right';
```
