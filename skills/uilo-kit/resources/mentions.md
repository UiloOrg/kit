---
name: uilo-kit-mentions
description: "Mention input built on a textarea with multiple trigger prefixes, candidate filtering and query validation, whole-token deletion, keyboard selection, invalid/required states, custom slots and a touch inline list."
---
# UMentions Mentions

- Package: `@uilo/kit-mentions`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/mentions
- Category: Form

Mention input built on a textarea with multiple trigger prefixes, candidate filtering and query validation, whole-token deletion, keyboard selection, invalid/required states, custom slots and a touch inline list.

## Install

```bash
pnpm add @uilo/kit-mentions
```

## Usage

```ts
import { UMentions } from '@uilo/kit-mentions';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];

const value = ref('');
const picked = ref('');
</script>

<template>
  <div class="demo">
    <UMentions
      id="mentions-basic"
      v-model="value"
      :options="options"
      aria-label="Mention a member"
      placeholder="Type @ to mention a member"
      @select="picked = $event.label"
    />
    <p id="mentions-selected" class="demo__selected">{{ picked }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo__selected {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### Sizes

```vue
<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];
</script>

<template>
  <div class="demo">
    <UMentions
      :options="options"
      size="sm"
      :rows="2"
      placeholder="Small, type @ to mention"
      aria-label="Small"
    />
    <UMentions
      :options="options"
      size="md"
      :rows="2"
      placeholder="Medium, type @ to mention"
      aria-label="Medium"
    />
    <UMentions
      :options="options"
      size="lg"
      :rows="2"
      placeholder="Large, type @ to mention"
      aria-label="Large"
    />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: calc(460 * var(--uilo-unit));
}
</style>
```

### States

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];
const disabledValue = ref('@Lin Xiao ');
const readonlyValue = ref('@Chen Mo ');
const invalidValue = ref('');
const loadingValue = ref('');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled and read-only</h3>
      <UMentions
        id="mentions-disabled"
        v-model="disabledValue"
        :options="options"
        disabled
        aria-label="Disabled mention input"
      />
      <UMentions
        id="mentions-readonly"
        v-model="readonlyValue"
        :options="options"
        read-only
        aria-label="Read-only mention input"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Invalid and required</h3>
      <UMentions
        id="mentions-invalid"
        v-model="invalidValue"
        :options="options"
        invalid
        required
        placeholder="Type @ to see the invalid state"
        aria-label="Invalid mention input"
        aria-describedby="mentions-invalid-help"
      />
      <p id="mentions-invalid-help" class="demo-item__hint">
        This field is required and the current value is invalid.
      </p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Loading</h3>
      <UMentions
        id="mentions-loading"
        v-model="loadingValue"
        :options="options"
        loading
        placeholder="Type @ to see the loading state"
        aria-label="Loading mention input"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty state</h3>
      <UMentions
        id="mentions-empty"
        v-model="emptyValue"
        :options="[]"
        empty-text="No candidates"
        placeholder="Type @ to see the empty state"
        aria-label="Empty mention input"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Trigger and separator

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const tags: MentionsOption[] = [
  { value: 'bug', label: 'Bug' },
  { value: 'feature', label: 'Feature' },
  { value: 'docs', label: 'Docs' },
  { value: 'blocked', label: 'Blocked', disabled: true },
];
const tagValue = ref('');
const multiValue = ref('');
const lastSearch = ref('');
const lastSelect = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Trigger and separator</h3>
      <span id="tag-label" class="demo-item__label">Tag mention</span>
      <UMentions
        id="mentions-tags"
        v-model="tagValue"
        :options="tags"
        trigger="#"
        split=","
        :filterable="false"
        :rows="2"
        :maxlength="120"
        placeholder="Type # to pick a tag"
        aria-labelledby="tag-label"
        aria-describedby="tag-hint"
        @search="lastSearch = $event"
        @select="lastSelect = $event.label"
      />
      <p id="tag-hint" class="demo-item__hint">
        Search: {{ lastSearch }} · Selected: {{ lastSelect }}
      </p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Multiple prefixes</h3>
      <UMentions
        id="mentions-multi"
        v-model="multiValue"
        :options="tags"
        :prefix="['#', '@']"
        split=","
        :rows="2"
        placeholder="Type # or @ to pick a tag"
        aria-label="Multi-prefix mention input"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__label {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Filtering and validation

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
  { value: 'liu', label: 'Liu Yang' },
];
const customValue = ref('');
const validateValue = ref('');
const lastSearch = ref('');

const filterByValue = (query: string, option: MentionsOption): boolean =>
  String(option.value).startsWith(query.toLowerCase());
const validateSearch = (text: string): boolean => !text.includes(' ');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Custom filtering</h3>
      <UMentions
        id="mentions-custom-filter"
        v-model="customValue"
        :options="options"
        :filter-option="filterByValue"
        placeholder="Type @l to match the value prefix"
        aria-label="Custom filtering"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Validate the query</h3>
      <p class="demo-item__hint">The candidate panel closes once the query contains a space.</p>
      <UMentions
        id="mentions-validate"
        v-model="validateValue"
        :options="options"
        :validate-search="validateSearch"
        placeholder="Type @Lin then a space"
        aria-label="Validate query"
        @search="lastSearch = $event"
      />
      <p class="demo-item__hint">Current query: {{ lastSearch || '—' }}</p>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Whole deletion

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'bug', label: 'Bug' },
  { value: 'feature', label: 'Feature' },
  { value: 'docs', label: 'Docs' },
];
const value = ref('');
</script>

<template>
  <div class="demo">
    <UMentions
      id="mentions-whole"
      v-model="value"
      :options="options"
      :prefix="['#', '@']"
      split=","
      whole
      :rows="2"
      placeholder="Insert a mention, then press Backspace to delete it as a whole"
      aria-label="Whole deletion"
    />
    <p class="demo-item__hint">
      Place the caret after an inserted mention and press Backspace once to remove the whole token.
    </p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Slots

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];
const value = ref('');
const loadingValue = ref('');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Custom candidate</h3>
      <UMentions
        id="mentions-slots"
        v-model="value"
        :options="options"
        placeholder="Type @ to see custom candidates"
        aria-label="Candidate slot"
      >
        <template #option="{ option }">
          <span class="demo-option-label">{{ option.label }}</span>
          <span class="demo-option-value">{{ option.value }}</span>
        </template>
      </UMentions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Loading</h3>
      <UMentions
        id="mentions-slots-loading"
        v-model="loadingValue"
        :options="options"
        loading
        placeholder="Type @ to see the loading slot"
        aria-label="Loading slot"
      >
        <template #loading>Loading candidates…</template>
      </UMentions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty state</h3>
      <UMentions
        id="mentions-slots-empty"
        v-model="emptyValue"
        :options="[]"
        placeholder="Type @ to see the empty slot"
        aria-label="Empty slot"
      >
        <template #empty>No members to mention</template>
      </UMentions>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-option-label {
  flex: 1;
  min-width: 0;
}

.demo-option-value {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Events

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];
const value = ref('');
const log = ref<string[]>([]);

const record = (name: string, detail: string): void => {
  log.value = [`${name}: ${detail}`, ...log.value].slice(0, 5);
};
</script>

<template>
  <div class="demo">
    <UMentions
      id="mentions-events"
      v-model="value"
      :options="options"
      placeholder="Type @ to trigger events"
      aria-label="Events"
      @update:model-value="record('update', $event)"
      @search="record('search', $event)"
      @select="record('select', $event.label)"
      @focus="record('focus', '')"
      @blur="record('blur', '')"
    />
    <p class="demo-value">Current value: {{ value || '—' }}</p>
    <ul class="demo-log">
      <li v-for="item in log" :key="item">{{ item }}</li>
    </ul>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo-log {
  display: grid;
  gap: var(--uilo-space-1);
  margin: 0;
  padding-left: var(--uilo-space-4);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Internal components

```vue
<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];
const subComponents = {
  popover: {
    props: { panelClass: 'demo-mentions-panel' },
  },
};
</script>

<template>
  <div class="demo">
    <UMentions
      :options="options"
      :sub-components="subComponents"
      :rows="2"
      placeholder="Type @ to use a custom panel"
      aria-label="Internal components"
    />
    <p class="demo-item__hint">Add a panelClass to the internal popover through subComponents.</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Placement

```vue
<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Bottom (default)</h3>
      <UMentions
        :options="options"
        placement="bottom"
        :rows="2"
        placeholder="Type @ to open downward"
        aria-label="Bottom panel"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Top</h3>
      <UMentions
        :options="options"
        placement="top"
        :rows="2"
        placeholder="Type @ to open upward"
        aria-label="Top panel"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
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

### Mobile panel mode

```vue
<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Auto</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="auto"
        placeholder="Type @ to follow the input capability"
        aria-label="Auto panel"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Popover</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="popover"
        placeholder="Type @ to always use a popover"
        aria-label="Popover panel"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Inline list</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="inline"
        placeholder="Type @ to always render below the field"
        aria-label="Inline list panel"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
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

## API

### Props

| Prop               | Type                                                 | Default    | Description                                                                                                                                                                                                                     |
| ------------------ | ---------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue?`      | `string`                                             | `''`       | Bound value.                                                                                                                                                                                                                    |
| `options`          | `MentionsOption[]`                                   | `[]`       | Candidate list.                                                                                                                                                                                                                 |
| `trigger?`         | `string`                                             | `'@'`      | Trigger character, @ by default.                                                                                                                                                                                                |
| `prefix?`          | `string \| string[]`                                 | `—`        | Trigger prefix list; takes precedence over trigger.                                                                                                                                                                             |
| `split?`           | `string`                                             | `' '`      | Separator appended after insertion; also terminates the current mention token.                                                                                                                                                  |
| `whole?`           | `boolean`                                            | `false`    | Whether Backspace deletes a whole mention token.                                                                                                                                                                                |
| `filterable?`      | `boolean`                                            | `true`     | Whether candidates are filtered by the typed query.                                                                                                                                                                             |
| `filterOption?`    | `(query: string, option: MentionsOption) => boolean` | `—`        | Custom candidate filtering; defaults to label containment.                                                                                                                                                                      |
| `validateSearch?`  | `(query: string, split: string) => boolean`          | `—`        | Validate whether the current query shows candidates; return false to close the panel.                                                                                                                                           |
| `disabled?`        | `boolean`                                            | `false`    | Whether interaction is disabled.                                                                                                                                                                                                |
| `readOnly?`        | `boolean`                                            | `false`    | Whether read-only.                                                                                                                                                                                                              |
| `invalid?`         | `boolean`                                            | `false`    | Invalid state.                                                                                                                                                                                                                  |
| `required?`        | `boolean`                                            | `false`    | Whether required (ARIA).                                                                                                                                                                                                        |
| `size?`            | `'sm' \| 'md' \| 'lg'`                               | `'md'`     | Input size: sm / md / lg.                                                                                                                                                                                                       |
| `rows?`            | `number`                                             | `3`        | Initial row count.                                                                                                                                                                                                              |
| `maxlength?`       | `number`                                             | `—`        | Maximum character count.                                                                                                                                                                                                        |
| `placeholder?`     | `string`                                             | `''`       | Placeholder text.                                                                                                                                                                                                               |
| `loading?`         | `boolean`                                            | `false`    | Whether candidates are loading.                                                                                                                                                                                                 |
| `emptyText?`       | `string`                                             | `''`       | Empty candidate text; falls back to the global locale.                                                                                                                                                                          |
| `ariaLabel?`       | `string`                                             | `''`       | Accessible name when no visible label is available.                                                                                                                                                                             |
| `ariaLabelledby?`  | `string`                                             | `''`       | Id of the visible label.                                                                                                                                                                                                        |
| `ariaDescribedby?` | `string`                                             | `''`       | Id of the hint or error text.                                                                                                                                                                                                   |
| `mobileMode?`      | `'auto' \| 'popover' \| 'inline' \| 'sheet'`         | `—`        | Mobile panel mode: auto follows the input capability (inline on touch, popover on desktop), popover for an anchored popover, inline for a list below the field; the compatibility value sheet is deprecated and maps to inline. |
| `placement?`       | `PopoverProps['placement']`                          | `'bottom'` | Candidate panel placement.                                                                                                                                                                                                      |
| `subComponents?`   | `SubComponents`                                      | `{}`       | Passthrough configuration for the internal popover.                                                                                                                                                                             |

### Events

| Event               | Payload                    | Description                                       |
| ------------------- | -------------------------- | ------------------------------------------------- |
| `update:modelValue` | `[value: string]`          | Emitted when the content changes.                 |
| `search`            | `[query: string]`          | Emitted when the query after the trigger changes. |
| `select`            | `[option: MentionsOption]` | Emitted when a candidate is selected.             |
| `focus`             | `[]`                       | Input focused.                                    |
| `blur`              | `[]`                       | Input blurred.                                    |

### Exposed API

| Method          | Type                                        | Description |
| --------------- | ------------------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`                       | —           |
| `textarea`      | `HTMLTextAreaElement \| null`               | —           |
| `subComponents` | `{     popover: PopoverExpose \| null;   }` | —           |
| `focus`         | `() => void`                                | —           |
| `blur`          | `() => void`                                | —           |
| `close`         | `() => void`                                | —           |

### Slots

| Slot      | Payload                                                          | Description            |
| --------- | ---------------------------------------------------------------- | ---------------------- |
| `option`  | `option: MentionsOption`<br>`index: number`<br>`active: boolean` | Custom candidate item. |
| `empty`   | —                                                                | Custom empty state.    |
| `loading` | —                                                                | Custom loading state.  |

### Type definitions

#### `MentionsOption`

Mention option.

| Field       | Type               | Default | Description                                 |
| ----------- | ------------------ | ------- | ------------------------------------------- |
| `value`     | `string \| number` | `—`     | Option value.                               |
| `label`     | `string`           | `—`     | Display text, also inserted into the input. |
| `disabled?` | `boolean`          | `—`     | Whether disabled.                           |

#### `SubComponents`

Internal component configuration.

| Field      | Type                  | Default | Description      |
| ---------- | --------------------- | ------- | ---------------- |
| `popover?` | `MentionsPopoverPart` | `—`     | Candidate panel. |

#### `OverlayTarget`

Overlay target: element, selector, or null for the default overlay container.

```ts
HTMLElement | string | null | undefined;
```

#### `Placement`

Legacy side type kept for compatibility.

```ts
AnchorSide;
```

#### `MentionsPopoverPart`

Internal popover configuration.

| Field     | Type                          | Default | Description     |
| --------- | ----------------------------- | ------- | --------------- |
| `props?`  | `Partial<PopoverProps>`       | `—`     | Popover props.  |
| `events?` | `EventHandlers<PopoverEmits>` | `—`     | Popover events. |

#### `AnchorSide`

Side of the floating layer relative to its trigger.

```ts
'top' | 'bottom' | 'left' | 'right';
```

#### `EventHandlers`

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
