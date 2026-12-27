---
name: uilo-kit-select
description: "Custom dropdown select with local filter, remote search, multiple selection, tag creation, collapsed tags, keyboard navigation and accessibility attributes."
---
# USelect Select

- Package: `@uilo/kit-select`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/select
- Category: Form

Custom dropdown select with local filter, remote search, multiple selection, tag creation, collapsed tags, keyboard navigation and accessibility attributes.

## Install

```bash
pnpm add @uilo/kit-select
```

## Usage

```ts
import { USelect } from '@uilo/kit-select';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { ref } from 'vue';

import { USelect } from '@uilo/kit-select';

const locale = ref('zh-CN');
const options = [
  { label: 'Chinese', value: 'zh-CN' },
  { label: 'English', value: 'en-US' },
  { label: 'Japanese (unavailable)', value: 'ja-JP', disabled: true },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">With form field</h3>
      <UFormField label="Interface language" html-for="locale">
        <USelect
          id="locale"
          v-model="locale"
          :options="options"
          required
          aria-describedby="locale-help"
        />
      </UFormField>
      <p id="locale-help" class="demo-hint">
        Takes effect immediately and switches the interface language.
      </p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Placeholder</h3>
      <USelect :options="options" aria-label="Interface language" placeholder="Select a language" />
    </section>
    <section class="demo-item">
      <h3 id="locale-external-label" class="demo-item__title">External label</h3>
      <USelect
        :options="options"
        aria-labelledby="locale-external-label"
        placeholder="Named by the heading"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <USelect :options="options" size="sm" disabled model-value="zh-CN" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Invalid</h3>
      <USelect :options="options" invalid model-value="en-US" />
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

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Prefix and suffix

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UIcon } from '@uilo/kit-icon';
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('sh');
const applied = ref('');
const options: SelectOption[] = [
  { label: 'Shanghai', value: 'sh' },
  { label: 'Beijing', value: 'bj' },
];

const apply = (): void => {
  applied.value = city.value;
};
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">Suffix action</h3>
      <p class="demo-item__desc">
        suffix sits before the arrow, so the arrow still opens the list.
      </p>
      <USelect v-model="city" :loading="false" name="city" :options="options">
        <template #suffix>
          <UButton size="sm" variant="ghost" circle aria-label="Filter" @click="apply">
            <template #icon><UIcon name="search" size="sm" /></template>
          </UButton>
        </template>
      </USelect>
      <p v-if="applied" class="hint">Filtering: {{ applied }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Prefix icon</h3>
      <p class="demo-item__desc">prefix renders on the left to convey the field meaning.</p>
      <USelect v-model="city" name="city-prefix" :options="options">
        <template #prefix><UIcon name="filter" size="sm" /></template>
      </USelect>
    </section>
  </div>
</template>

<style scoped>
.demo-list {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: min(100%, var(--uilo-size-360));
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

### Local filter

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('');
const options = [
  { label: 'Shanghai', value: 'sh', group: 'Tier 1' },
  { label: 'Beijing', value: 'bj', group: 'Tier 1' },
  { label: 'Guangzhou', value: 'gz', group: 'Tier 1' },
  { label: 'Shenzhen', value: 'sz', group: 'Tier 1' },
  { label: 'Hangzhou', value: 'hz', group: 'New Tier 1' },
  { label: 'Chengdu', value: 'cd', group: 'New Tier 1' },
];

const filterMethod = (query: string, option: SelectOption): boolean => option.label.includes(query);
</script>

<template>
  <USelect
    v-model="city"
    :options="options"
    filterable
    clearable
    default-first-option
    :filter-method="filterMethod"
    placeholder="Search cities"
  />
</template>
```

### Multiple

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectValue } from '@uilo/kit-select';

const value = ref<SelectValue[]>(['sh']);
const options = [
  { label: 'Shanghai', value: 'sh' },
  { label: 'Beijing', value: 'bj' },
  { label: 'Guangzhou', value: 'gz' },
  { label: 'Shenzhen', value: 'sz' },
];
</script>

<template>
  <USelect
    v-model="value"
    multiple
    filterable
    allow-create
    :multiple-limit="3"
    :options="options"
    placeholder="Select cities"
  />
</template>
```

### Remote search

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('');
const cities: SelectOption[] = [
  { label: 'Shanghai', value: 'sh' },
  { label: 'Beijing', value: 'bj' },
  { label: 'Guangzhou', value: 'gz' },
  { label: 'Shenzhen', value: 'sz' },
  { label: 'Hangzhou', value: 'hz' },
  { label: 'Chengdu', value: 'cd' },
];

const search = (query: string): Promise<SelectOption[]> =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(cities.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())));
    }, 400);
  });
</script>

<template>
  <USelect
    v-model="city"
    remote
    filterable
    :adaptive="true"
    :debounce="300"
    :remote-method="search"
    loading-text="Searching…"
    empty-text="No options"
    no-data-text="No city"
    no-match-text="No matching city"
    placeholder="Search cities"
  />
</template>
```

### Collapsed tags

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectValue } from '@uilo/kit-select';

const value = ref<SelectValue[]>(['sh', 'bj', 'gz']);
const options = [
  { label: 'Shanghai', value: 'sh' },
  { label: 'Beijing', value: 'bj' },
  { label: 'Guangzhou', value: 'gz' },
  { label: 'Shenzhen', value: 'sz' },
];
</script>

<template>
  <USelect
    v-model="value"
    multiple
    collapse-tags
    :max-collapse-tags="1"
    :options="options"
    placeholder="Select cities"
  />
</template>
```

### Fixed placement

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USelect } from '@uilo/kit-select';

const city = ref('');
const options = [
  { label: 'Shanghai', value: 'sh' },
  { label: 'Beijing', value: 'bj' },
  { label: 'Guangzhou', value: 'gz' },
  { label: 'Shenzhen', value: 'sz' },
];
</script>

<template>
  <USelect
    v-model="city"
    placement="top"
    :adaptive="false"
    :options="options"
    placeholder="Always opens upward"
  />
</template>
```

### Inner dropdown

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { USelect, type SelectExpose, type SelectOption } from '@uilo/kit-select';

const select = ref<SelectExpose | null>(null);
const value = ref('sh');
const lastOpen = ref('');
const options: SelectOption[] = [
  { label: 'Shanghai', value: 'sh' },
  { label: 'Beijing', value: 'bj' },
];

const onInnerOpen = (open: boolean): void => {
  lastOpen.value = String(open);
};
</script>

<template>
  <div class="select-inner">
    <USelect
      ref="select"
      v-model="value"
      :options="options"
      :sub-components="{
        dropdown: {
          props: { panelClass: 'select-inner__panel' },
          events: { 'update:open': onInnerOpen },
        },
      }"
    />
    <div class="select-inner__actions">
      <UButton size="sm" @click="select?.open()">Open</UButton>
      <UButton size="sm" @click="select?.subComponents.dropdown?.toggle()"
        >Toggle inner panel</UButton
      >
    </div>
    <p v-if="lastOpen" class="select-inner__hint">Inner update:open: {{ lastOpen }}</p>
  </div>
</template>

<style scoped>
.select-inner {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: min(100%, var(--uilo-size-320));
}

.select-inner__actions {
  display: flex;
  gap: var(--uilo-space-2);
}

.select-inner__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop                  | Type                                               | Default    | Description                                                    |
| --------------------- | -------------------------------------------------- | ---------- | -------------------------------------------------------------- |
| `modelValue?`         | `SelectValue \| SelectValue[]`                     | `''`       | Bound value; an array in multiple mode.                        |
| `options`             | `SelectOption[]`                                   | `[]`       | Option list.                                                   |
| `size?`               | `'sm' \| 'md' \| 'lg'`                             | `'md'`     | Control height.                                                |
| `placeholder?`        | `string`                                           | `''`       | Placeholder shown when empty.                                  |
| `disabled?`           | `boolean`                                          | `false`    | Whether interaction is disabled.                               |
| `invalid?`            | `boolean`                                          | `false`    | Invalid state.                                                 |
| `required?`           | `boolean`                                          | `false`    | Whether required (ARIA).                                       |
| `ariaLabel?`          | `string`                                           | `''`       | Accessible name when no visible label is available.            |
| `ariaLabelledby?`     | `string`                                           | `''`       | Id of the visible label.                                       |
| `ariaDescribedby?`    | `string`                                           | `''`       | Id of the hint or error text.                                  |
| `multiple?`           | `boolean`                                          | `false`    | Enable multiple selection.                                     |
| `filterable?`         | `boolean`                                          | `false`    | Allow typing to filter options.                                |
| `remote?`             | `boolean`                                          | `false`    | Load options from remoteMethod.                                |
| `remoteMethod?`       | `(query: string) => Promise<SelectOption[]>`       | `—`        | Remote search method returning matching options.               |
| `debounce?`           | `number`                                           | `300`      | Remote search debounce in milliseconds.                        |
| `emptyText?`          | `string`                                           | `''`       | Fallback empty text.                                           |
| `loadingText?`        | `string`                                           | `''`       | Loading text.                                                  |
| `id?`                 | `string`                                           | `''`       | Native id.                                                     |
| `name?`               | `string`                                           | `''`       | Native name; submitted through hidden inputs.                  |
| `clearable?`          | `boolean`                                          | `false`    | Show a clear button.                                           |
| `multipleLimit?`      | `number`                                           | `0`        | Maximum selections in multiple mode; 0 means unlimited.        |
| `collapseTags?`       | `boolean`                                          | `false`    | Collapse tags above the visible count.                         |
| `maxCollapseTags?`    | `number`                                           | `1`        | Number of tags kept visible when collapsed.                    |
| `filterMethod?`       | `(query: string, option: SelectOption) => boolean` | `—`        | Custom local filter predicate.                                 |
| `loading?`            | `boolean`                                          | `false`    | Controlled loading state.                                      |
| `noDataText?`         | `string`                                           | `''`       | Text when there are no options.                                |
| `noMatchText?`        | `string`                                           | `''`       | Text when filtering returns no options.                        |
| `allowCreate?`        | `boolean`                                          | `false`    | Allow creating an option from the query (requires filterable). |
| `defaultFirstOption?` | `boolean`                                          | `false`    | Highlight the first enabled option when opening.               |
| `placement?`          | `'bottom' \| 'top'`                                | `'bottom'` | Preferred panel placement.                                     |
| `adaptive?`           | `boolean`                                          | `true`     | Flip the panel when there is not enough space.                 |
| `mobileMode?`         | `'auto' \| 'popover' \| 'sheet'`                   | `—`        | Mobile panel mode; `auto` follows the input capability.        |
| `subComponents?`      | `SubComponents`                                    | `{}`       | Inner dropdown props and events.                               |

### Events

| Event               | Payload                                 | Description                              |
| ------------------- | --------------------------------------- | ---------------------------------------- |
| `update:modelValue` | `[value: SelectValue \| SelectValue[]]` | Emitted when the selected value changes. |
| `change`            | `[value: SelectValue \| SelectValue[]]` | Emitted together with update:modelValue. |
| `search`            | `[query: string]`                       | Emitted when the filter query changes.   |
| `clear`             | `[]`                                    | Emitted when cleared.                    |
| `removeTag`         | `[value: SelectValue]`                  | Emitted when a tag is removed.           |
| `visibleChange`     | `[visible: boolean]`                    | Emitted when the panel opens or closes.  |

### Exposed API

| Method          | Type                                   | Description |
| --------------- | -------------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`                  | —           |
| `subComponents` | `{ dropdown: DropdownExpose \| null }` | —           |
| `focus`         | `() => void`                           | —           |
| `open`          | `() => void`                           | —           |
| `close`         | `() => void`                           | —           |
| `clear`         | `() => void`                           | —           |

### Slots

| Slot     | Payload                                       | Description                         |
| -------- | --------------------------------------------- | ----------------------------------- |
| `prefix` | —                                             | Leading content inside the control. |
| `suffix` | —                                             | Trailing content before the arrow.  |
| `option` | `option: SelectOption`<br>`selected: boolean` | Custom option content.              |

### Type definitions

#### `SelectValue`

Selected value.

```ts
string | number;
```

#### `SelectOption`

Dropdown option.

| Field       | Type               | Default | Description                                                    |
| ----------- | ------------------ | ------- | -------------------------------------------------------------- |
| `label`     | `string`           | `—`     | Display text.                                                  |
| `value`     | `string \| number` | `—`     | Option value.                                                  |
| `disabled?` | `boolean`          | `—`     | Whether disabled.                                              |
| `group?`    | `string`           | `—`     | Group title; options with the same title render consecutively. |

#### `SubComponents`

Internal component configuration.

| Field       | Type                 | Default | Description        |
| ----------- | -------------------- | ------- | ------------------ |
| `dropdown?` | `SelectDropdownPart` | `—`     | Internal dropdown. |
| `drawer?`   | `SelectDrawerPart`   | `—`     | Internal drawer.   |

#### `SelectDropdownPart`

Internal dropdown configuration.

| Field     | Type                           | Default | Description      |
| --------- | ------------------------------ | ------- | ---------------- |
| `props?`  | `Partial<DropdownProps>`       | `—`     | Dropdown props.  |
| `events?` | `EventHandlers<DropdownEmits>` | `—`     | Dropdown events. |

#### `SelectDrawerPart`

Internal drawer configuration.

| Field     | Type                         | Default | Description |
| --------- | ---------------------------- | ------- | ----------- |
| `props?`  | `Partial<MobileDrawerProps>` | `—`     | —           |
| `events?` | `EventHandlers<DrawerEmits>` | `—`     | —           |

#### `EventHandlers`

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```

#### `OverlayTarget`

Overlay target: element, selector, or null for the default overlay container.

```ts
HTMLElement | string | null | undefined;
```
