---
name: uilo-kit-auto-complete
description: "Type to suggest and select options with local or remote data, custom filtering, open on focus, first-item highlight, looping navigation, keyboard support, and a touch inline list."
---
# UAutoComplete Auto Complete

- Package: `@uilo/kit-auto-complete`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/auto-complete
- Category: Form

Type to suggest and select options with local or remote data, custom filtering, open on focus, first-item highlight, looping navigation, keyboard support, and a touch inline list.

## Install

```bash
pnpm add @uilo/kit-auto-complete
```

## Usage

```ts
import { UAutoComplete } from '@uilo/kit-auto-complete';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const city = ref('');
const changed = ref('');
const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
  { label: 'Shenzhen (unavailable)', value: 'Shenzhen', disabled: true },
];
</script>

<template>
  <div class="demo">
    <label id="basic-city-label" class="demo-label">City</label>
    <UAutoComplete
      v-model="city"
      :options="options"
      name="city"
      placeholder="Type a city"
      clearable
      aria-labelledby="basic-city-label"
      aria-describedby="basic-city-hint"
      @change="changed = $event"
    />
    <p id="basic-city-hint" class="demo-hint">Pick a suggestion or type a city name.</p>
    <p class="demo-value">Current value: {{ city || '—' }}</p>
    <p class="demo-hint">Last change: {{ changed || '—' }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: var(--uilo-size-420);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo-label {
  color: var(--uilo-color-text-primary);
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

### Sizes

```vue
<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
];
</script>

<template>
  <div class="demo">
    <UAutoComplete :options="options" size="sm" placeholder="Small" aria-label="Small" />
    <UAutoComplete :options="options" size="md" placeholder="Medium" aria-label="Medium" />
    <UAutoComplete :options="options" size="lg" placeholder="Large" aria-label="Large" />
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

### States

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
  { label: 'Hangzhou', value: 'Hangzhou' },
  { label: 'Chengdu', value: 'Chengdu' },
];
const loading = ref(false);
</script>

<template>
  <div class="demo">
    <UAutoComplete :options="options" model-value="Beijing" disabled aria-label="Disabled" />
    <UAutoComplete :options="options" model-value="Shanghai" read-only aria-label="Read only" />
    <button type="button" class="demo-button" @click="loading = !loading">
      {{ loading ? 'Stop loading' : 'Start loading' }}
    </button>
    <UAutoComplete
      :options="options"
      :loading="loading"
      :min-length="0"
      placeholder="Focus to view loading"
      aria-label="Loading"
    />
    <UAutoComplete
      id="auto-hide-loading"
      :options="options"
      :loading="true"
      hide-loading
      :min-length="0"
      placeholder="Keep suggestions while loading"
      aria-label="Hide loading text"
    />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.demo-button {
  justify-self: start;
  min-height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}

@media (hover: hover) and (pointer: fine) {
  .demo-button:hover {
    background: var(--uilo-color-bg-subtle);
  }
}
</style>
```

### Filtering and matching

```vue
<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const cityOptions: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'beijing' },
  { label: 'Shanghai', value: 'shanghai' },
  { label: 'Guangzhou', value: 'guangzhou' },
  { label: 'Hangzhou', value: 'hangzhou' },
];
const frameworkOptions: AutoCompleteOption[] = [
  { label: 'Vue', value: 'Vue' },
  { label: 'vue-router', value: 'vue-router' },
  { label: 'Vite', value: 'Vite' },
  { label: 'React', value: 'React' },
];
const filterByValue = (query: string, option: AutoCompleteOption): boolean =>
  option.value.startsWith(query);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Disable filtering</h3>
      <UAutoComplete
        :options="cityOptions"
        :filter-option="false"
        placeholder="All options stay visible"
        aria-label="Disable filtering"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom filtering</h3>
      <UAutoComplete
        :options="cityOptions"
        :filter-option="filterByValue"
        placeholder="Match the value prefix only"
        aria-label="Custom filtering"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Case sensitive</h3>
      <UAutoComplete
        :options="frameworkOptions"
        case-sensitive
        placeholder="Type V to match uppercase only"
        aria-label="Case sensitive"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Minimum length and limit</h3>
      <UAutoComplete
        :options="cityOptions"
        :min-length="2"
        :max-suggestions="2"
        placeholder="At least two characters, two results"
        aria-label="Minimum length and limit"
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
</style>
```

### Free input

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const free = ref('');
const strict = ref('');
const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Free input</h3>
      <UAutoComplete
        v-model="free"
        :options="options"
        :allow-free-input="true"
        placeholder="Type anything"
        aria-label="Free input"
      />
      <p class="demo-value">Current value: {{ free || '—' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Suggestions only</h3>
      <UAutoComplete
        v-model="strict"
        :options="options"
        :allow-free-input="false"
        placeholder="Falls back when unmatched"
        aria-label="Suggestions only"
      />
      <p class="demo-value">Current value: {{ strict || '—' }}</p>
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

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Keyboard and open behavior

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const focusCity = ref('');
const unmatchedCity = ref('');
const highlightCity = ref('');
const loopCity = ref('');
const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
  { label: 'Hangzhou', value: 'Hangzhou' },
  { label: 'Chengdu', value: 'Chengdu' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Open on focus</h3>
      <UAutoComplete
        id="auto-focus"
        v-model="focusCity"
        :options="options"
        trigger-on-focus
        placeholder="Focus to open"
        aria-label="Open on focus"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Highlight first item</h3>
      <UAutoComplete
        id="auto-highlight"
        v-model="highlightCity"
        :options="options"
        highlight-first-item
        placeholder="First item is highlighted"
        aria-label="Highlight first item"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Select first match on Enter</h3>
      <UAutoComplete
        id="auto-unmatched"
        v-model="unmatchedCity"
        :options="options"
        select-when-unmatched
        placeholder="Enter selects the first match"
        aria-label="Select first match"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Disable looping navigation</h3>
      <UAutoComplete
        id="auto-loop"
        v-model="loopCity"
        :options="options"
        :loop-navigation="false"
        placeholder="Stops at the last item"
        aria-label="Disable looping"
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
</style>
```

### Remote suggestions

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const remoteQuery = ref('');
const pool: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
  { label: 'Hangzhou', value: 'Hangzhou' },
  { label: 'Chengdu', value: 'Chengdu' },
];

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const fetchSuggestions = async (keyword: string): Promise<AutoCompleteOption[]> => {
  await wait(400);
  const lower = keyword.toLowerCase();
  return pool.filter(
    (option) =>
      option.label.toLowerCase().includes(lower) || option.value.toLowerCase().includes(lower),
  );
};
</script>

<template>
  <div class="demo">
    <UAutoComplete
      id="remote-city"
      v-model="remoteQuery"
      :fetch-suggestions="fetchSuggestions"
      :debounce="300"
      :min-length="1"
      placeholder="Type to fetch remote suggestions"
      loading-text="Loading suggestions…"
      aria-label="Remote suggestions"
    />
    <p class="demo-value">Current value: {{ remoteQuery || '—' }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: var(--uilo-size-420);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Slots

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'beijing' },
  { label: 'Shanghai', value: 'shanghai' },
  { label: 'Guangzhou', value: 'guangzhou' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Field and option</h3>
      <UAutoComplete :options="options" placeholder="Search cities" aria-label="Slot demo">
        <template #prepend>Find</template>
        <template #prefix><UIcon name="search" size="sm" /></template>
        <template #suffix>Cities</template>
        <template #append>GO</template>
        <template #option="{ option }">
          <span class="demo-option-label">{{ option.label }}</span>
          <span class="demo-option-value">{{ option.value }}</span>
        </template>
      </UAutoComplete>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty and loading</h3>
      <UAutoComplete
        :options="[]"
        :min-length="0"
        placeholder="Type to see the empty state"
        empty-text="No matching option"
        aria-label="Empty slot"
      >
        <template #empty>Try another keyword</template>
      </UAutoComplete>
      <UAutoComplete
        :options="options"
        :loading="true"
        :min-length="0"
        placeholder="Type to see the loading state"
        aria-label="Loading slot"
      >
        <template #loading>Loading suggestions…</template>
      </UAutoComplete>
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

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const value = ref('');
const log = ref<string[]>([]);
const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
];

const record = (name: string, detail: string): void => {
  log.value = [`${name}: ${detail}`, ...log.value].slice(0, 5);
};
</script>

<template>
  <div class="demo">
    <UAutoComplete
      v-model="value"
      :options="options"
      placeholder="Type to trigger events"
      clearable
      aria-label="Events"
      @update:model-value="record('update', $event)"
      @search="record('search', $event)"
      @change="record('change', $event)"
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
  max-width: var(--uilo-size-420);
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
import { h } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
];
const subComponents = {
  input: {
    props: { maxlength: 20 },
    slots: { prefix: () => h('span', 'Config prefix') },
  },
};
</script>

<template>
  <div class="demo">
    <UAutoComplete
      :options="options"
      :sub-components="subComponents"
      placeholder="subComponents config"
      aria-label="Internal components"
    >
      <template #sub-component-input-suffix>Template suffix</template>
    </UAutoComplete>
  </div>
</template>

<style scoped>
.demo {
  max-width: var(--uilo-size-420);
}
</style>
```

### Placement

```vue
<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Bottom (default)</h3>
      <UAutoComplete
        :options="options"
        placement="bottom"
        placeholder="Opens downward"
        aria-label="Bottom"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Top</h3>
      <UAutoComplete
        :options="options"
        placement="top"
        placeholder="Opens upward"
        aria-label="Top"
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
</style>
```

### Mobile panel mode

```vue
<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Auto</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="auto"
        placeholder="Follow the input capability"
        aria-label="Auto panel"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Popover</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="popover"
        placeholder="Always use a popover"
        aria-label="Popover panel"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Inline list</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="inline"
        placeholder="Always render below the field"
        aria-label="Inline list panel"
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
</style>
```

## API

### Props

| Prop                   | Type                                                                       | Default    | Description                                                                                                                                                                                                                     |
| ---------------------- | -------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue?`          | `string`                                                                   | `''`       | Bound value.                                                                                                                                                                                                                    |
| `options?`             | `AutoCompleteOption[]`                                                     | `[]`       | Local suggestion options.                                                                                                                                                                                                       |
| `fetchSuggestions?`    | `(query: string) => AutoCompleteOption[] \| Promise<AutoCompleteOption[]>` | `—`        | Remote suggestion loader returning an array or a Promise.                                                                                                                                                                       |
| `debounce?`            | `number`                                                                   | `300`      | Debounce in milliseconds for remote suggestions.                                                                                                                                                                                |
| `minLength?`           | `number`                                                                   | `1`        | Minimum input length before suggestions appear.                                                                                                                                                                                 |
| `clearable?`           | `boolean`                                                                  | `false`    | Show a clear button when there is a value.                                                                                                                                                                                      |
| `triggerOnFocus?`      | `boolean`                                                                  | `false`    | Open the suggestion panel when the field is focused.                                                                                                                                                                            |
| `selectWhenUnmatched?` | `boolean`                                                                  | `false`    | Select the first matched suggestion on Enter when nothing is highlighted.                                                                                                                                                       |
| `highlightFirstItem?`  | `boolean`                                                                  | `false`    | Highlight the first available suggestion when the panel opens.                                                                                                                                                                  |
| `loopNavigation?`      | `boolean`                                                                  | `true`     | Loop keyboard navigation between the first and last suggestion.                                                                                                                                                                 |
| `hideLoading?`         | `boolean`                                                                  | `false`    | Hide the loading status text while loading.                                                                                                                                                                                     |
| `disabled?`            | `boolean`                                                                  | `false`    | Whether disabled.                                                                                                                                                                                                               |
| `readOnly?`            | `boolean`                                                                  | `false`    | Whether read-only.                                                                                                                                                                                                              |
| `loading?`             | `boolean`                                                                  | `false`    | Controlled loading state merged with the remote request state.                                                                                                                                                                  |
| `placeholder?`         | `string`                                                                   | `''`       | Placeholder text.                                                                                                                                                                                                               |
| `size?`                | `'sm' \| 'md' \| 'lg'`                                                     | `'md'`     | Control size.                                                                                                                                                                                                                   |
| `allowFreeInput?`      | `boolean`                                                                  | `true`     | Keep free-form input when nothing matches; when off, blur falls back to the last committed value.                                                                                                                               |
| `maxSuggestions?`      | `number`                                                                   | `10`       | Maximum number of suggestions; 0 means unlimited.                                                                                                                                                                               |
| `filterOption?`        | `boolean \| AutoCompleteFilter`                                            | `true`     | Local option filtering: false disables filtering, a function customizes matching.                                                                                                                                               |
| `caseSensitive?`       | `boolean`                                                                  | `false`    | Whether the default filter is case-sensitive.                                                                                                                                                                                   |
| `placement?`           | `PopoverProps['placement']`                                                | `'bottom'` | Suggested panel placement.                                                                                                                                                                                                      |
| `emptyText?`           | `string`                                                                   | `''`       | Text shown when nothing matches.                                                                                                                                                                                                |
| `loadingText?`         | `string`                                                                   | `''`       | Text shown while loading.                                                                                                                                                                                                       |
| `id?`                  | `string`                                                                   | `''`       | Native id.                                                                                                                                                                                                                      |
| `name?`                | `string`                                                                   | `''`       | Native name.                                                                                                                                                                                                                    |
| `ariaLabel?`           | `string`                                                                   | `''`       | Accessible name when no visible label is available.                                                                                                                                                                             |
| `ariaLabelledby?`      | `string`                                                                   | `''`       | Id of the visible label.                                                                                                                                                                                                        |
| `ariaDescribedby?`     | `string`                                                                   | `''`       | Id of the hint or error text.                                                                                                                                                                                                   |
| `mobileMode?`          | `'auto' \| 'popover' \| 'inline' \| 'sheet'`                               | `—`        | Mobile panel mode: auto follows the input capability (inline on touch, popover on desktop), popover for an anchored popover, inline for a list below the field; the compatibility value sheet is deprecated and maps to inline. |
| `subComponents?`       | `SubComponents`                                                            | `{}`       | Internal component configuration.                                                                                                                                                                                               |

### Events

| Event               | Payload                        | Description                                                                     |
| ------------------- | ------------------------------ | ------------------------------------------------------------------------------- |
| `update:modelValue` | `[value: string]`              | Input value changed.                                                            |
| `change`            | `[value: string]`              | Input value committed by selection, free input confirmation or blur validation. |
| `search`            | `[query: string]`              | Search query changed.                                                           |
| `select`            | `[option: AutoCompleteOption]` | A suggestion was selected.                                                      |
| `focus`             | `[]`                           | Input focused.                                                                  |
| `blur`              | `[]`                           | Input blurred.                                                                  |

### Exposed API

| Method          | Type                                                                        | Description     |
| --------------- | --------------------------------------------------------------------------- | --------------- |
| `root`          | `HTMLElement \| null`                                                       | —               |
| `subComponents` | `{     input: InputExpose \| null;     popover: PopoverExpose \| null;   }` | —               |
| `focus`         | `() => void`                                                                | —               |
| `blur`          | `() => void`                                                                | Blur the input. |
| `open`          | `() => void`                                                                | —               |
| `close`         | `() => void`                                                                | —               |
| `clear`         | `() => void`                                                                | —               |

### Slots

| Slot                          | Payload                                                              | Description                                |
| ----------------------------- | -------------------------------------------------------------------- | ------------------------------------------ |
| `prepend`                     | —                                                                    | Attached button on the left of the field.  |
| `prefix`                      | —                                                                    | Leading content inside the field.          |
| `suffix`                      | —                                                                    | Trailing content inside the field.         |
| `append`                      | —                                                                    | Attached button on the right of the field. |
| `option`                      | `option: AutoCompleteOption`<br>`index: number`<br>`active: boolean` | Custom suggestion item.                    |
| `empty`                       | —                                                                    | Custom empty state.                        |
| `loading`                     | —                                                                    | Custom loading state.                      |
| `sub-component-input-prepend` | —                                                                    | Internal input prepend slot.               |
| `sub-component-input-prefix`  | —                                                                    | Internal input prefix slot.                |
| `sub-component-input-suffix`  | —                                                                    | Internal input suffix slot.                |
| `sub-component-input-append`  | —                                                                    | Internal input append slot.                |

### Type definitions

#### `AutoCompleteOption`

Suggestion option.

| Field       | Type      | Default | Description                                         |
| ----------- | --------- | ------- | --------------------------------------------------- |
| `value`     | `string`  | `—`     | Option value written to `modelValue` when selected. |
| `label`     | `string`  | `—`     | Display text.                                       |
| `disabled?` | `boolean` | `—`     | Whether disabled.                                   |

#### `AutoCompleteFilter`

Local option filter function.

```ts
(query: string, option: AutoCompleteOption) => boolean;
```

#### `SubComponents`

Internal component configuration.

| Field      | Type                      | Default | Description      |
| ---------- | ------------------------- | ------- | ---------------- |
| `input?`   | `AutoCompleteInputPart`   | `—`     | Internal input.  |
| `popover?` | `AutoCompletePopoverPart` | `—`     | Desktop popover. |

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

#### `AutoCompleteInputPart`

Internal input configuration.

| Field     | Type                                                              | Default | Description   |
| --------- | ----------------------------------------------------------------- | ------- | ------------- |
| `props?`  | `Partial<InputProps>`                                             | `—`     | Input props.  |
| `events?` | `EventHandlers<InputEmits>`                                       | `—`     | Input events. |
| `slots?`  | `Pick<InputSlots, 'prepend' \| 'prefix' \| 'suffix' \| 'append'>` | `—`     | Input slots.  |

#### `AutoCompletePopoverPart`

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
