---
name: uilo-kit-transfer
description: "Move options between two lists with search highlighting and custom filtering, optional select-all, one-way add, target ordering, error/warning states, panel footer slot and per-item add/remove actions on touch devices."
---
# UTransfer Transfer

- Package: `@uilo/kit-transfer`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/transfer
- Category: Form

Move options between two lists with search highlighting and custom filtering, optional select-all, one-way add, target ordering, error/warning states, panel footer slot and per-item add/remove actions on touch devices.

## Install

```bash
pnpm add @uilo/kit-transfer
```

## Usage

```ts
import { UTransfer } from '@uilo/kit-transfer';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product' },
  { key: 'b', label: 'Design' },
  { key: 'c', label: 'Engineering' },
  { key: 'd', label: 'Operations' },
];

const value = ref<TransferKey[]>(['a']);
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['Available members', 'Selected members']"
      searchable
      search-placeholder="Search members"
      show-select-all
      :list-height="220"
      empty-text="No members"
    />
    <p class="hint">Selected: {{ value.join(', ') || 'none' }}</p>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Sizes

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product' },
  { key: 'b', label: 'Design' },
  { key: 'c', label: 'Engineering' },
];

const smValue = ref<TransferKey[]>(['a']);
const mdValue = ref<TransferKey[]>(['b']);
const lgValue = ref<TransferKey[]>(['c']);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Small</h3>
      <UTransfer
        v-model="smValue"
        :data-source="dataSource"
        :titles="['Source', 'Target']"
        size="sm"
        :list-height="120"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Medium</h3>
      <UTransfer
        v-model="mdValue"
        :data-source="dataSource"
        :titles="['Source', 'Target']"
        size="md"
        :list-height="120"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Large</h3>
      <UTransfer
        v-model="lgValue"
        :data-source="dataSource"
        :titles="['Source', 'Target']"
        size="lg"
        :list-height="120"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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
</style>
```

### Search and filter

```vue
<script setup lang="ts">
import { ref } from 'vue';

import {
  UTransfer,
  type TransferItem,
  type TransferKey,
  type TransferSide,
} from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product', description: 'Requirements and planning' },
  { key: 'b', label: 'Design', description: 'Visuals and experience' },
  { key: 'c', label: 'Engineering', description: 'Build and delivery' },
  { key: 'd', label: 'Operations', description: 'Growth and content' },
];

const highlightValue = ref<TransferKey[]>(['b']);
const customValue = ref<TransferKey[]>(['c']);
const eventValue = ref<TransferKey[]>(['d']);
const lastSearch = ref('');

const onSearch = (side: TransferSide, query: string): void => {
  lastSearch.value = `${side === 'source' ? 'Source' : 'Target'}: ${query || 'empty'}`;
};

const byDescription = (query: string, item: TransferItem): boolean =>
  (item.description ?? '').toLowerCase().includes(query.trim().toLowerCase());
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Highlight and local filter</h3>
      <UTransfer
        v-model="highlightValue"
        :data-source="dataSource"
        :titles="['Candidate roles', 'Assigned roles']"
        searchable
        search-placeholder="Search roles"
        :list-height="160"
        @search="onSearch"
      />
      <p class="hint">Latest search: {{ lastSearch || 'none' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom filter function</h3>
      <UTransfer
        v-model="customValue"
        :data-source="dataSource"
        :titles="['Search by description', 'Target']"
        searchable
        search-placeholder="Search description"
        :filter-method="byDescription"
        :list-height="160"
        @search="onSearch"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Search events only</h3>
      <UTransfer
        v-model="eventValue"
        :data-source="dataSource"
        :titles="['No local filter', 'Target']"
        searchable
        :filterable="false"
        search-placeholder="Type a keyword"
        :list-height="160"
        @search="onSearch"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Select all

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product' },
  { key: 'b', label: 'Design' },
  { key: 'c', label: 'Engineering' },
  { key: 'd', label: 'Operations' },
];

const enabledValue = ref<TransferKey[]>(['a']);
const disabledValue = ref<TransferKey[]>([]);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Select all enabled</h3>
      <UTransfer
        v-model="enabledValue"
        :data-source="dataSource"
        :titles="['Available members', 'Selected members']"
        show-select-all
        :list-height="140"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Select all disabled</h3>
      <UTransfer
        v-model="disabledValue"
        :data-source="dataSource"
        :titles="['Select all off', 'Target']"
        show-select-all
        :select-all="false"
        :list-height="140"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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
</style>
```

### One-way mode

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product' },
  { key: 'b', label: 'Design' },
  { key: 'c', label: 'Engineering' },
];

const value = ref<TransferKey[]>(['a']);
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['One-way source', 'One-way target']"
      one-way
      show-select-all
      searchable
      :list-height="160"
    />
    <p class="hint">Items in the target list cannot move back to the source list.</p>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Target order

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Design' },
  { key: 'b', label: 'Engineering' },
  { key: 'c', label: 'Testing' },
];

const originalValue = ref<TransferKey[]>(['b', 'a']);
const pushValue = ref<TransferKey[]>(['b', 'a']);
const unshiftValue = ref<TransferKey[]>(['b', 'a']);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Original order</h3>
      <UTransfer
        v-model="originalValue"
        :data-source="dataSource"
        :titles="['Source', 'Data source order']"
        target-order="original"
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Append to end</h3>
      <UTransfer
        v-model="pushValue"
        :data-source="dataSource"
        :titles="['Source', 'Added order']"
        target-order="push"
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Insert at top</h3>
      <UTransfer
        v-model="unshiftValue"
        :data-source="dataSource"
        :titles="['Source', 'Newest first']"
        target-order="unshift"
        :list-height="120"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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
</style>
```

### States

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product' },
  { key: 'b', label: 'Design' },
  { key: 'c', label: 'Engineering' },
];

const disabledValue = ref<TransferKey[]>(['a']);
const readOnlyValue = ref<TransferKey[]>(['b']);
const errorValue = ref<TransferKey[]>(['c']);
const warningValue = ref<TransferKey[]>([]);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <UTransfer
        v-model="disabledValue"
        :data-source="dataSource"
        :titles="['Disabled', 'Disabled target']"
        disabled
        searchable
        show-select-all
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Read-only</h3>
      <UTransfer
        v-model="readOnlyValue"
        :data-source="dataSource"
        :titles="['Read-only', 'Read-only target']"
        read-only
        searchable
        show-select-all
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Error</h3>
      <UTransfer
        v-model="errorValue"
        :data-source="dataSource"
        :titles="['Error', 'Error target']"
        status="error"
        :list-height="120"
        empty-text="Select at least one item"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Warning</h3>
      <UTransfer
        v-model="warningValue"
        :data-source="dataSource"
        :titles="['Warning', 'Warning target']"
        status="warning"
        :list-height="120"
        empty-text="Nothing selected yet"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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
</style>
```

### Slots

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product', description: 'Requirements and planning' },
  { key: 'b', label: 'Design', description: 'Visuals and experience' },
  { key: 'c', label: 'Engineering', description: 'Build and delivery' },
];

const value = ref<TransferKey[]>(['b']);
const emptyValue = ref<TransferKey[]>([]);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Item and footer slots</h3>
      <UTransfer
        v-model="value"
        :data-source="dataSource"
        :titles="['Custom source', 'Custom target']"
        searchable
        :list-height="140"
      >
        <template #item="{ item, checked }">
          <span class="custom-item" :class="{ 'is-checked': checked }">
            <span class="custom-item__label">{{ item.label }}</span>
            <span class="custom-item__description">{{ item.description }}</span>
          </span>
        </template>
        <template #footer="{ side, total }">
          <span>{{ side === 'source' ? 'Available' : 'Selected' }}: {{ total }}</span>
        </template>
      </UTransfer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty slot</h3>
      <UTransfer v-model="emptyValue" :data-source="[]" :titles="['Source', 'Target']">
        <template #empty="{ side }">
          <span class="custom-empty">{{
            side === 'source' ? 'Source is empty' : 'Target is empty'
          }}</span>
        </template>
      </UTransfer>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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

.custom-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  color: var(--uilo-color-text-primary);
}

.custom-item__label {
  font-weight: var(--uilo-font-weight-medium);
}

.custom-item__description {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.custom-item.is-checked .custom-item__label {
  color: var(--uilo-color-action-primary);
}

.custom-empty {
  display: block;
  padding: var(--uilo-space-3);
  color: var(--uilo-color-text-muted);
  text-align: center;
}
</style>
```

### Internal components

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product' },
  { key: 'b', label: 'Design' },
  { key: 'c', label: 'Engineering' },
];

const value = ref<TransferKey[]>(['a']);

const subComponents = {
  checkbox: { props: { name: 'members' } },
  input: { props: { autocomplete: 'off' } },
  button: { props: { round: true } },
  icon: { props: { strokeWidth: 2.5 } },
};
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['Custom internals', 'Target']"
      searchable
      search-placeholder="Search"
      show-select-all
      :sub-components="subComponents"
      :list-height="160"
    >
      <template #sub-component-input-prefix>
        <span class="custom-prefix">*</span>
      </template>
    </UTransfer>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.custom-prefix {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Events

```vue
<script setup lang="ts">
import { ref } from 'vue';

import {
  UTransfer,
  type TransferItem,
  type TransferKey,
  type TransferSide,
} from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Hangzhou', description: 'East China' },
  { key: 'b', label: 'Shanghai', description: 'East China' },
  { key: 'c', label: 'Chengdu', description: 'Southwest China' },
  { key: 'd', label: 'Shenzhen', description: 'South China' },
];

const value = ref<TransferKey[]>(['a']);
const lastEvent = ref('');
const lastConfirm = ref('');

const onChange = (keys: TransferKey[]): void => {
  lastEvent.value = `change: ${keys.join(', ') || 'none'}`;
};
const onSearch = (side: TransferSide, query: string): void => {
  lastEvent.value = `search: ${side} / ${query || 'empty'}`;
};
const onSelectChange = (side: TransferSide, keys: TransferKey[]): void => {
  lastEvent.value = `selectChange: ${side} / ${keys.join(', ') || 'none'}`;
};
const onMove = (keys: TransferKey[], from: TransferSide, moved: TransferKey[]): void => {
  lastEvent.value = `move: ${from} / ${moved.join(', ')} -> ${keys.join(', ') || 'none'}`;
};
const onConfirm = (keys: TransferKey[]): void => {
  lastConfirm.value = keys.join(', ') || 'none';
};
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['Available cities', 'Selected cities']"
      searchable
      search-placeholder="Search cities"
      show-select-all
      confirmable
      :list-height="160"
      empty-text="No cities"
      @change="onChange"
      @search="onSearch"
      @select-change="onSelectChange"
      @move="onMove"
      @confirm="onConfirm"
    />
    <p class="hint">Latest event: {{ lastEvent || 'none' }}</p>
    <p class="hint confirm-hint">Confirmed: {{ lastConfirm || 'not yet' }}</p>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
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

| Prop                 | Type                                                                 | Default     | Description                                                                                            |
| -------------------- | -------------------------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------ |
| `modelValue?`        | `TransferKey[]`                                                      | `—`         | Keys selected on the target side; controlled when provided.                                            |
| `dataSource?`        | `TransferItem[]`                                                     | `[]`        | Full data source.                                                                                      |
| `titles?`            | `[string, string]`                                                   | `['', '']`  | List titles in source then target order.                                                               |
| `searchable?`        | `boolean`                                                            | `false`     | Whether to show search fields.                                                                         |
| `searchPlaceholder?` | `string`                                                             | `''`        | Search field placeholder.                                                                              |
| `disabled?`          | `boolean`                                                            | `false`     | Disable the whole transfer.                                                                            |
| `readOnly?`          | `boolean`                                                            | `false`     | Read-only: browsing and searching are allowed, but values cannot change.                               |
| `filterable?`        | `boolean`                                                            | `true`      | Whether search filters the list locally.                                                               |
| `filterMethod?`      | `(query: string, item: TransferItem, side: TransferSide) => boolean` | `—`         | Custom search matcher; return true to keep the item. Falls back to a label/description contains match. |
| `status?`            | `TransferStatus`                                                     | `'default'` | Validation status: default / error / warning.                                                          |
| `showSelectAll?`     | `boolean`                                                            | `false`     | Whether each list shows a select-all control.                                                          |
| `selectAll?`         | `boolean`                                                            | `true`      | Whether select-all is enabled; when false the control is not rendered.                                 |
| `oneWay?`            | `boolean`                                                            | `false`     | One-way mode: items can only be added from source to target.                                           |
| `targetOrder?`       | `TransferTargetOrder`                                                | `'push'`    | Target ordering: original / push / unshift.                                                            |
| `mobileBar?`         | `boolean`                                                            | `true`      | Whether the touch layout shows a bottom action bar.                                                    |
| `clearable?`         | `boolean`                                                            | `true`      | Whether the touch action bar shows a clear button.                                                     |
| `confirmable?`       | `boolean`                                                            | `false`     | Whether the touch action bar shows a confirm button.                                                   |
| `emptyText?`         | `string`                                                             | `''`        | Empty list text; falls back to the global locale.                                                      |
| `size?`              | `TransferSize`                                                       | `'md'`      | Size.                                                                                                  |
| `listHeight?`        | `number \| string`                                                   | `240`       | Visible list height; numbers use design units.                                                         |
| `subComponents?`     | `SubComponents`                                                      | `{}`        | Internal component configuration.                                                                      |

### Events

| Event               | Payload                                                                            | Description                                                                                   |
| ------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `update:modelValue` | `[value: TransferKey[]]`                                                           | Emitted when the selected key set changes.                                                    |
| `change`            | `[value: TransferKey[]]`                                                           | Emitted with the selected key set after user interaction.                                     |
| `search`            | `[side: TransferSide, query: string]`                                              | Emitted when a side's search query changes.                                                   |
| `selectChange`      | `[side: TransferSide, keys: TransferKey[]]`                                        | Emitted when a side's checked key set changes.                                                |
| `move`              | `[     value: TransferKey[],     from: TransferSide,     keys: TransferKey[],   ]` | Emitted after items move between sides with the next target keys, source side and moved keys. |
| `confirm`           | `[value: TransferKey[]]`                                                           | Emitted when the touch action bar confirm button is clicked.                                  |

### Exposed API

| Method          | Type                                                                          | Description |
| --------------- | ----------------------------------------------------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`                                                         | —           |
| `subComponents` | `{     input: InputExpose \| null;     targetInput: InputExpose \| null;   }` | —           |
| `focus`         | `() => void`                                                                  | —           |
| `clear`         | `() => void`                                                                  | —           |

### Slots

| Slot                             | Payload | Description                                        |
| -------------------------------- | ------- | -------------------------------------------------- |
| `item`                           | —       | Custom content for a single item.                  |
| `empty`                          | —       | Custom empty state content.                        |
| `footer`                         | —       | Custom panel footer with the side and total count. |
| `sub-component-checkbox-default` | —       | Default slot of the internal checkbox.             |
| `sub-component-input-prefix`     | —       | Prefix slot of the internal search input.          |
| `sub-component-input-suffix`     | —       | Suffix slot of the internal search input.          |
| `sub-component-button-icon`      | —       | Icon slot of the internal button.                  |
| `sub-component-icon-default`     | —       | Default slot of the internal icon.                 |

### Type definitions

#### `TransferKey`

Transfer item key.

```ts
string | number;
```

#### `TransferItem`

Transfer item.

| Field          | Type          | Default | Description                   |
| -------------- | ------------- | ------- | ----------------------------- |
| `key`          | `TransferKey` | `—`     | Unique key.                   |
| `label`        | `string`      | `—`     | Primary label.                |
| `disabled?`    | `boolean`     | `—`     | Whether the item is disabled. |
| `description?` | `string`      | `—`     | Secondary description.        |

#### `TransferSide`

Transfer side.

```ts
'source' | 'target';
```

#### `TransferStatus`

Transfer validation status.

```ts
'default' | 'error' | 'warning';
```

#### `TransferTargetOrder`

Target list ordering.

```ts
'original' | 'push' | 'unshift';
```

#### `TransferSize`

Transfer size.

```ts
'sm' | 'md' | 'lg';
```

#### `SubComponents`

Internal component configuration.

| Field       | Type                   | Default | Description |
| ----------- | ---------------------- | ------- | ----------- |
| `checkbox?` | `TransferCheckboxPart` | `—`     | —           |
| `input?`    | `TransferInputPart`    | `—`     | —           |
| `button?`   | `TransferButtonPart`   | `—`     | —           |
| `icon?`     | `TransferIconPart`     | `—`     | —           |

#### `TransferItemScope`

Custom item slot scope.

| Field      | Type           | Default | Description |
| ---------- | -------------- | ------- | ----------- |
| `item`     | `TransferItem` | `—`     | —           |
| `side`     | `TransferSide` | `—`     | —           |
| `checked`  | `boolean`      | `—`     | —           |
| `disabled` | `boolean`      | `—`     | —           |

#### `TransferEmptyScope`

Empty state slot scope.

| Field   | Type           | Default | Description |
| ------- | -------------- | ------- | ----------- |
| `side`  | `TransferSide` | `—`     | —           |
| `query` | `string`       | `—`     | —           |

#### `TransferFooterScope`

Panel footer slot scope.

| Field   | Type           | Default | Description |
| ------- | -------------- | ------- | ----------- |
| `side`  | `TransferSide` | `—`     | —           |
| `total` | `number`       | `—`     | —           |

#### `TransferCheckboxPart`

Internal checkbox configuration.

| Field     | Type                                            | Default | Description |
| --------- | ----------------------------------------------- | ------- | ----------- |
| `props?`  | `Partial<CheckboxProps>`                        | `—`     | —           |
| `events?` | `EventHandlers<CheckboxEmits>`                  | `—`     | —           |
| `slots?`  | `{     default?: CheckboxSlots['default'];   }` | `—`     | —           |

#### `TransferInputPart`

Internal search input configuration.

| Field     | Type                                                                          | Default | Description |
| --------- | ----------------------------------------------------------------------------- | ------- | ----------- |
| `props?`  | `Partial<InputProps>`                                                         | `—`     | —           |
| `events?` | `EventHandlers<InputEmits>`                                                   | `—`     | —           |
| `slots?`  | `{     prefix?: InputSlots['prefix'];     suffix?: InputSlots['suffix'];   }` | `—`     | —           |

#### `TransferButtonPart`

Internal button configuration.

| Field     | Type                                                                          | Default | Description |
| --------- | ----------------------------------------------------------------------------- | ------- | ----------- |
| `props?`  | `Partial<ButtonProps>`                                                        | `—`     | —           |
| `events?` | `EventHandlers<ButtonEmits>`                                                  | `—`     | —           |
| `slots?`  | `{     default?: ButtonSlots['default'];     icon?: ButtonSlots['icon'];   }` | `—`     | —           |

#### `TransferIconPart`

Internal icon configuration.

| Field    | Type                                        | Default | Description |
| -------- | ------------------------------------------- | ------- | ----------- |
| `props?` | `Partial<IconProps>`                        | `—`     | —           |
| `slots?` | `{     default?: IconSlots['default'];   }` | `—`     | —           |

#### `EventHandlers`

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
