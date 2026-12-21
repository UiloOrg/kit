---
name: uilo-kit-textarea
description: "Multi-line text input with autosize, character count, sizes, native attributes and accessibility associations."
---
# UTextarea Textarea

- Package: `@uilo/kit-textarea`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/textarea
- Category: Form

Multi-line text input with autosize, character count, sizes, native attributes and accessibility associations.

## Install

```bash
pnpm add @uilo/kit-textarea
```

## Usage

```ts
import { UTextarea } from '@uilo/kit-textarea';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const notes = ref('First release with Windows and macOS support.');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic textarea</h3>
      <UFormField label="Release notes" hint="Up to 200 characters" html-for="notes">
        <UTextarea id="notes" v-model="notes" :maxlength="200" :rows="5" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <UTextarea model-value="Disabled state" disabled :rows="3" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Invalid</h3>
      <UTextarea model-value="Error state" invalid :rows="3" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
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

### Readonly, sizes and footer slot

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const notes = ref('Read-only content');
const small = ref('Small');
const medium = ref('Default');
const large = ref('Large');
</script>

<template>
  <div class="textarea-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Readonly and fixed size</h3>
      <UTextarea v-model="notes" name="notes" readonly resize="none" :rows="3" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Sizes</h3>
      <UTextarea v-model="small" size="sm" :rows="2" />
      <UTextarea v-model="medium" size="md" :rows="2" />
      <UTextarea v-model="large" size="lg" :rows="2" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Footer slot</h3>
      <UTextarea v-model="notes" :rows="3" show-count>
        <template #suffix>Markdown supported</template>
      </UTextarea>
    </section>
  </div>
</template>

<style scoped>
.textarea-features {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: calc(460 * var(--uilo-unit));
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
</style>
```

### Autosize

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const text = ref('The height grows with the content and scrolls after the maximum rows.');
</script>

<template>
  <UTextarea
    v-model="text"
    :autosize="{ minRows: 2, maxRows: 6 }"
    show-count
    placeholder="Enter multiple lines"
    aria-label="Autosize content"
  >
    <template #suffix>Markdown supported</template>
  </UTextarea>
</template>
```

### Native attributes and accessibility

```vue
<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const feedback = ref('');
</script>

<template>
  <div class="demo">
    <ULabel id="feedback-label" html-for="feedback" text="Feedback" />
    <UTextarea
      id="feedback"
      v-model="feedback"
      name="feedback"
      required
      :minlength="10"
      :maxlength="200"
      :show-count="false"
      autocomplete="off"
      spellcheck
      wrap="soft"
      inputmode="text"
      aria-labelledby="feedback-label"
      aria-describedby="feedback-hint"
      placeholder="Enter at least 10 characters"
    />
    <p id="feedback-hint" class="demo-hint">
      Up to 200 characters; the counter is hidden but the limit still applies.
    </p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: calc(460 * var(--uilo-unit));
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

| Prop               | Type                                                                                  | Default      | Description                                                     |
| ------------------ | ------------------------------------------------------------------------------------- | ------------ | --------------------------------------------------------------- |
| `modelValue?`      | `string`                                                                              | `''`         | Bound value.                                                    |
| `rows?`            | `number`                                                                              | `4`          | Initial row count.                                              |
| `placeholder?`     | `string`                                                                              | `''`         | Placeholder text.                                               |
| `disabled?`        | `boolean`                                                                             | `false`      | Whether interaction is disabled.                                |
| `readonly?`        | `boolean`                                                                             | `false`      | Read-only.                                                      |
| `invalid?`         | `boolean`                                                                             | `false`      | Invalid state.                                                  |
| `resize?`          | `'none' \| 'vertical' \| 'horizontal' \| 'both'`                                      | `'vertical'` | Resize direction; fixed to none when autosizing.                |
| `autosize?`        | `boolean \| AutosizeOptions`                                                          | `false`      | Autosize; pass an object to limit min/max rows.                 |
| `showCount?`       | `boolean`                                                                             | `—`          | Show the character count; defaults to on when maxlength is set. |
| `size?`            | `TextareaSize`                                                                        | `'md'`       | Size.                                                           |
| `maxlength?`       | `number`                                                                              | `—`          | Maximum character count.                                        |
| `minlength?`       | `number`                                                                              | `—`          | Minimum character count.                                        |
| `required?`        | `boolean`                                                                             | `false`      | Whether required.                                               |
| `id?`              | `string`                                                                              | `—`          | Native id.                                                      |
| `name?`            | `string`                                                                              | `''`         | Native name.                                                    |
| `autocomplete?`    | `string`                                                                              | `''`         | Native autocomplete.                                            |
| `spellcheck?`      | `boolean`                                                                             | `—`          | Native spellcheck.                                              |
| `wrap?`            | `'hard' \| 'soft'`                                                                    | `—`          | Native wrap.                                                    |
| `inputmode?`       | `'none' \| 'text' \| 'tel' \| 'url' \| 'email' \| 'numeric' \| 'decimal' \| 'search'` | `—`          | Native inputmode.                                               |
| `ariaLabel?`       | `string`                                                                              | `''`         | Accessible name when no visible label is available.             |
| `ariaLabelledby?`  | `string`                                                                              | `''`         | Id of the visible label.                                        |
| `ariaDescribedby?` | `string`                                                                              | `''`         | Id of the hint or error text.                                   |

### Events

| Event               | Payload               | Description                          |
| ------------------- | --------------------- | ------------------------------------ |
| `update:modelValue` | `[value: string]`     | Emitted when the content changes.    |
| `input`             | `[value: string]`     | Native input event.                  |
| `change`            | `[value: string]`     | Emitted when the value is committed. |
| `focus`             | `[event: FocusEvent]` | Emitted on focus.                    |
| `blur`              | `[event: FocusEvent]` | Emitted on blur.                     |

### Exposed API

| Method     | Type                          | Description |
| ---------- | ----------------------------- | ----------- |
| `root`     | `HTMLElement \| null`         | —           |
| `textarea` | `HTMLTextAreaElement \| null` | —           |
| `focus`    | `() => void`                  | —           |
| `blur`     | `() => void`                  | —           |
| `select`   | `() => void`                  | —           |

### Slots

| Slot     | Payload | Description                                             |
| -------- | ------- | ------------------------------------------------------- |
| `suffix` | —       | Content at the bottom right, after the character count. |

### Type definitions

#### `AutosizeOptions`

Autosize options.

| Field      | Type     | Default | Description                                          |
| ---------- | -------- | ------- | ---------------------------------------------------- |
| `minRows?` | `number` | `—`     | Minimum number of rows.                              |
| `maxRows?` | `number` | `—`     | Maximum number of rows; overflow scrolls after this. |

#### `TextareaSize`

Textarea size.

```ts
'sm' | 'md' | 'lg';
```
