---
name: uilo-kit-form
description: "Form container with unified field layout and native validation, submit, reset and invalid events."
---
# UForm Form

- Package: `@uilo/kit-form`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/form
- Category: Form

Form container with unified field layout and native validation, submit, reset and invalid events.

## Install

```bash
pnpm add @uilo/kit-form
```

## Usage

```ts
import { UForm } from '@uilo/kit-form';
```

## Examples

### All field types

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UCheckbox } from '@uilo/kit-checkbox';
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { UInputNumber } from '@uilo/kit-input-number';
import { URadioGroup } from '@uilo/kit-radio-group';
import { USelect } from '@uilo/kit-select';
import { USlider } from '@uilo/kit-slider';
import { USwitch } from '@uilo/kit-switch';
import { UTextarea } from '@uilo/kit-textarea';
import { UUpload, type UploadFile } from '@uilo/kit-upload';
import { ref } from 'vue';

import { UForm } from '@uilo/kit-form';

const name = ref('');
const description = ref('');
const type = ref('public');
const visibility = ref('all');
const quota = ref(10);
const limit = ref(40);
const notify = ref(true);
const agreed = ref(false);
const files = ref<UploadFile[]>([]);
const submitted = ref('');

const types = [
  { label: 'Public', value: 'public' },
  { label: 'Internal', value: 'internal' },
];
const scopes = [
  { label: 'Everyone', value: 'all' },
  { label: 'Signed-in users', value: 'signed-in' },
];

const submit = (): void => {
  submitted.value = 'Submitted';
};
</script>

<template>
  <UForm label-position="top" @submit="submit">
    <UFormField
      label="App name"
      html-for="all-name"
      required
      hint="Lowercase letters, digits and dots"
    >
      <UInput id="all-name" v-model="name" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="App type">
      <URadioGroup v-model="type" :options="types" />
    </UFormField>
    <UFormField label="Visibility" html-for="all-visibility">
      <USelect id="all-visibility" v-model="visibility" :options="scopes" />
    </UFormField>
    <UFormField label="Release notes">
      <UTextarea v-model="description" :rows="3" placeholder="What changed" />
    </UFormField>
    <UFormField label="Version quota">
      <UInputNumber v-model="quota" :min="1" :max="100" />
    </UFormField>
    <UFormField label="Download limit">
      <USlider v-model="limit" />
    </UFormField>
    <UFormField label="Release notice">
      <USwitch v-model="notify" label="Notify" />
    </UFormField>
    <UFormField label="Resource bundle">
      <UUpload v-model:file-list="files" accept=".zip" :max-count="2" />
    </UFormField>
    <UFormField label="Agreement">
      <UCheckbox v-model="agreed" label="I have read and accept the developer agreement" />
    </UFormField>
    <div class="form-actions">
      <UButton type="submit" variant="primary">Submit</UButton>
      <span v-if="submitted" class="form-status">{{ submitted }}</span>
    </div>
  </UForm>
</template>

<style scoped>
.form-actions {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
}

.form-status {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### Left label layout

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { USelect } from '@uilo/kit-select';
import { USwitch } from '@uilo/kit-switch';
import { ref } from 'vue';

import { UForm } from '@uilo/kit-form';

const name = ref('com.example.app');
const visibility = ref('all');
const notify = ref(true);
const scopes = [
  { label: 'Everyone', value: 'all' },
  { label: 'Signed-in users', value: 'signed-in' },
];
</script>

<template>
  <UForm label-position="left" label-width="96px">
    <UFormField label="App name" html-for="left-name">
      <UInput id="left-name" v-model="name" />
    </UFormField>
    <UFormField label="Visibility" html-for="left-visibility">
      <USelect id="left-visibility" v-model="visibility" :options="scopes" />
    </UFormField>
    <UFormField label="Release notice">
      <USwitch v-model="notify" label="Notify" />
    </UFormField>
  </UForm>
</template>
```

### Inline layout

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { USelect } from '@uilo/kit-select';
import { ref } from 'vue';

import { UForm } from '@uilo/kit-form';

const keyword = ref('');
const type = ref('all');
const types = [
  { label: 'All', value: 'all' },
  { label: 'Apps', value: 'app' },
  { label: 'Components', value: 'component' },
];
</script>

<template>
  <UForm label-position="inline">
    <UFormField label="Keyword" html-for="inline-keyword">
      <UInput id="inline-keyword" v-model="keyword" placeholder="Search apps" />
    </UFormField>
    <UFormField label="Type" html-for="inline-type">
      <USelect id="inline-type" v-model="type" :options="types" />
    </UFormField>
    <UButton type="submit" variant="primary">Search</UButton>
  </UForm>
</template>
```

### Native validation and reset

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { ref } from 'vue';

import { UForm, type FormExpose } from '@uilo/kit-form';

const form = ref<FormExpose | null>(null);
const name = ref('');
const status = ref('');
const invalidCount = ref(0);

const validate = (): void => {
  status.value = form.value?.validate() ? 'Native validation passed' : 'Native validation failed';
};

const submit = (): void => {
  status.value = 'Submitted';
};

const reset = (): void => {
  status.value = 'Reset';
};
</script>

<template>
  <UForm
    id="validation-form"
    ref="form"
    name="profile"
    autocomplete="off"
    aria-label="Account form"
    @submit="submit"
    @reset="reset"
    @invalid="invalidCount += 1"
  >
    <UFormField
      label="Account name"
      html-for="validation-name"
      required
      hint="At least 3 characters"
    >
      <UInput
        id="validation-name"
        v-model="name"
        name="name"
        required
        :minlength="3"
        placeholder="Enter an account name"
      />
    </UFormField>
    <div class="form-actions">
      <UButton type="submit" variant="primary">Submit</UButton>
      <UButton type="reset">Reset</UButton>
      <UButton type="button" @click="validate">Validate</UButton>
      <span v-if="status" class="form-status">{{ status }}</span>
      <span v-if="invalidCount" class="form-status">invalid {{ invalidCount }}</span>
    </div>
  </UForm>
</template>

<style scoped>
.form-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
}

.form-status {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

## API

### Props

| Prop             | Type                | Default   | Description                                       |
| ---------------- | ------------------- | --------- | ------------------------------------------------- |
| `labelPosition?` | `FormLabelPosition` | `'top'`   | Label position: top, left or inline.              |
| `labelWidth?`    | `string \| number`  | `—`       | Label width for the left layout (numbers are px). |
| `labelAlign?`    | `FormLabelAlign`    | `'right'` | Label alignment.                                  |
| `novalidate?`    | `boolean`           | `false`   | Whether to disable native validation.             |
| `autocomplete?`  | `string`            | `''`      | Native autocomplete.                              |
| `name?`          | `string`            | `''`      | Native name.                                      |

### Events

| Event     | Payload                  | Description                                             |
| --------- | ------------------------ | ------------------------------------------------------- |
| `submit`  | `[event: Event]`         | Emitted on submit; the default navigation is prevented. |
| `reset`   | `[event: Event]`         | Emitted when the form is reset.                         |
| `invalid` | `[element: HTMLElement]` | Emitted for each control that fails native validation.  |

### Exposed API

| Method           | Type                      | Description |
| ---------------- | ------------------------- | ----------- |
| `root`           | `HTMLFormElement \| null` | —           |
| `submit`         | `void`                    | —           |
| `reset`          | `void`                    | —           |
| `validate`       | `boolean`                 | —           |
| `reportValidity` | `boolean`                 | —           |

### Slots

| Slot      | Payload | Description  |
| --------- | ------- | ------------ |
| `default` | —       | Form fields. |

### Type definitions

#### `FormLabelPosition`

```ts
'top' | 'left' | 'inline';
```

#### `FormLabelAlign`

```ts
'left' | 'right';
```
