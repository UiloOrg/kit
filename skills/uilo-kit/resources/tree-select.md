---
name: uilo-kit-tree-select
description: "Select one or more nodes from hierarchical data with search, path labels, check linkage, field mapping and a mobile panel."
---
# UTreeSelect Tree Select

- Package: `@uilo/kit-tree-select`
- Since: 1.0.1
- Docs: https://uiloorg.github.io/kit/components/tree-select
- Category: Form

Select one or more nodes from hierarchical data with search, path labels, check linkage, field mapping and a mobile panel.

## Install

```bash
pnpm add @uilo/kit-tree-select
```

## Usage

```ts
import { UTreeSelect } from '@uilo/kit-tree-select';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'src',
    label: 'src',
    children: [
      { key: 'button', label: 'UButton.vue' },
      { key: 'table', label: 'UTable.vue' },
    ],
  },
  { key: 'docs', label: 'docs' },
];

const value = ref('button');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :default-expanded-keys="['src']"
    placeholder="Select a file"
    aria-label="Project files"
  />
</template>
```

### Sizes

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: 'Components',
    children: [
      { key: 'button', label: 'Button' },
      { key: 'input', label: 'Input' },
    ],
  },
];

const smValue = ref('button');
const mdValue = ref('button');
const lgValue = ref('button');
</script>

<template>
  <div class="demo-row">
    <UTreeSelect
      v-model="smValue"
      :nodes="nodes"
      size="sm"
      :default-expanded-keys="['components']"
      placeholder="Small"
      aria-label="Small size"
    />
    <UTreeSelect
      v-model="mdValue"
      :nodes="nodes"
      size="md"
      :default-expanded-keys="['components']"
      placeholder="Medium"
      aria-label="Medium size"
    />
    <UTreeSelect
      v-model="lgValue"
      :nodes="nodes"
      size="lg"
      :default-expanded-keys="['components']"
      placeholder="Large"
      aria-label="Large size"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > * {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}
</style>
```

### Multiple with limits

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'design',
    label: 'Design',
    children: [
      { key: 'color', label: 'Color' },
      { key: 'layout', label: 'Layout' },
    ],
  },
  {
    key: 'code',
    label: 'Code',
    children: [
      { key: 'vue', label: 'Vue' },
      { key: 'typescript', label: 'TypeScript' },
    ],
  },
];

const value = ref<string[]>(['color', 'layout']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    :min="1"
    :max="2"
    :need-confirm="false"
    :default-expanded-keys="['design', 'code']"
    placeholder="Select up to 2 items"
    aria-label="Multiple, up to two"
  />
</template>
```

### Checkable

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'team',
    label: 'Team',
    children: [
      { key: 'alice', label: 'Alice' },
      { key: 'bob', label: 'Bob' },
    ],
  },
];

const value = ref<string[]>(['alice']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    checkable
    :default-expanded-keys="['team']"
    placeholder="Select members"
    aria-label="Team members"
  />
</template>
```

### Check strategy

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'team',
    label: 'Team',
    children: [
      { key: 'alice', label: 'Alice' },
      { key: 'bob', label: 'Bob' },
    ],
  },
];

const allValue = ref<string[]>(['team', 'alice', 'bob']);
const parentValue = ref<string[]>(['team']);
const childValue = ref<string[]>(['alice', 'bob']);
const strictValue = ref<string[]>(['team']);
</script>

<template>
  <div class="demo-row">
    <UTreeSelect
      v-model="allValue"
      :nodes="nodes"
      multiple
      checkable
      show-checked-strategy="all"
      :default-expanded-keys="['team']"
      placeholder="All"
      aria-label="Show all checked"
    />
    <UTreeSelect
      v-model="parentValue"
      :nodes="nodes"
      multiple
      checkable
      show-checked-strategy="parent"
      :default-expanded-keys="['team']"
      placeholder="Parent"
      aria-label="Show parent"
    />
    <UTreeSelect
      v-model="childValue"
      :nodes="nodes"
      multiple
      checkable
      show-checked-strategy="child"
      :default-expanded-keys="['team']"
      placeholder="Child"
      aria-label="Show children"
    />
    <UTreeSelect
      v-model="strictValue"
      :nodes="nodes"
      multiple
      checkable
      check-strictly
      :default-expanded-keys="['team']"
      placeholder="Strict"
      aria-label="No linkage"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > * {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}
</style>
```

### Search

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: 'Components',
    children: [
      { key: 'button', label: 'Button' },
      { key: 'input', label: 'Input' },
      { key: 'table', label: 'Table' },
    ],
  },
];

const value = ref('');
const match = (query: string, node: TreeSelectNode): boolean =>
  node.label.toLowerCase().includes(query.toLowerCase());
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    searchable
    show-path
    :filter-method="match"
    :default-expanded-keys="['components']"
    placeholder="Search components"
    aria-label="Search components"
  />
</template>
```

### Show path

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'asia',
    label: 'Asia',
    children: [
      {
        key: 'china',
        label: 'China',
        children: [{ key: 'beijing', label: 'Beijing' }],
      },
    ],
  },
];

const value = ref('beijing');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    show-path
    path-separator=" / "
    :default-expanded-keys="['asia', 'china']"
    placeholder="Select region"
    aria-label="Select region"
  />
</template>
```

### Collapsed and custom tags

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'team',
    label: 'Team',
    children: [
      { key: 'alice', label: 'Alice' },
      { key: 'bob', label: 'Bob' },
      { key: 'carol', label: 'Carol' },
      { key: 'dave', label: 'Dave' },
      { key: 'erin', label: 'Erin' },
    ],
  },
];

const value = ref<string[]>(['alice', 'bob', 'carol', 'dave', 'erin']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    checkable
    collapse-tags
    :max-tag-count="2"
    :default-expanded-keys="['team']"
    placeholder="Select members"
    aria-label="Custom tags and collapse"
  >
    <template #tag="{ label, remove }">
      <span class="demo-tag">
        {{ label }}
        <button
          type="button"
          class="demo-tag__remove"
          :aria-label="`Remove ${label}`"
          @click.stop="remove"
        >
          ×
        </button>
      </span>
    </template>
    <template #maxTagPlaceholder="{ count }">
      <span class="demo-more">{{ count }} more</span>
    </template>
  </UTreeSelect>
</template>

<style scoped>
.demo-tag {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  padding: 0 var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-tag__remove {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  line-height: var(--uilo-line-height-none);
}

.demo-more {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### States

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: 'Components',
    children: [
      { key: 'button', label: 'Button' },
      { key: 'input', label: 'Input' },
    ],
  },
];

const readOnlyValue = ref('button');
const disabledValue = ref('');
const invalidValue = ref('');
const requiredValue = ref('');
const loadingValue = ref('');
const clearableValue = ref('button');
</script>

<template>
  <div class="demo-row">
    <UTreeSelect
      id="states-readonly"
      v-model="readOnlyValue"
      :nodes="nodes"
      read-only
      :default-expanded-keys="['components']"
      aria-label="Read-only"
    />
    <UTreeSelect
      id="states-disabled"
      v-model="disabledValue"
      :nodes="nodes"
      disabled
      placeholder="Disabled"
      aria-label="Disabled"
    />
    <UTreeSelect
      id="states-invalid"
      v-model="invalidValue"
      :nodes="nodes"
      invalid
      placeholder="Invalid"
      aria-label="Invalid"
    />
    <UTreeSelect
      id="states-required"
      v-model="requiredValue"
      :nodes="nodes"
      required
      placeholder="Required"
      aria-label="Required"
    />
    <UTreeSelect
      id="states-loading"
      v-model="loadingValue"
      :nodes="nodes"
      loading
      placeholder="Loading"
      aria-label="Loading"
    >
      <template #loading>
        <span class="demo-loading">Loading…</span>
      </template>
    </UTreeSelect>
    <UTreeSelect
      id="states-clearable"
      v-model="clearableValue"
      :nodes="nodes"
      clearable
      :default-expanded-keys="['components']"
      aria-label="Clearable"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > * {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}

.demo-loading {
  color: var(--uilo-color-text-muted);
}
</style>
```

### Custom fields

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectFieldNames } from '@uilo/kit-tree-select';

interface CustomNode extends Record<string, unknown> {
  id: string;
  name: string;
  items?: CustomNode[];
}

const nodes: CustomNode[] = [
  {
    id: 'zhejiang',
    name: 'Zhejiang',
    items: [
      { id: 'hangzhou', name: 'Hangzhou' },
      { id: 'wenzhou', name: 'Wenzhou' },
    ],
  },
  {
    id: 'jiangsu',
    name: 'Jiangsu',
    items: [{ id: 'nanjing', name: 'Nanjing' }],
  },
];

const fieldNames: TreeSelectFieldNames = {
  key: 'id',
  label: 'name',
  children: 'items',
};

const value = ref('hangzhou');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :field-names="fieldNames"
    show-path
    :default-expanded-keys="['zhejiang']"
    placeholder="Select a city"
    aria-label="Custom fields"
  />
</template>
```

### Slots

```vue
<script setup lang="ts">
import { computed, ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: 'Components',
    children: [
      { key: 'button', label: 'Button' },
      { key: 'input', label: 'Input' },
    ],
  },
];

const value = ref<string[]>(['button']);
const emptyValue = ref('');
const selectedCount = computed(() => value.value.length);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Trigger and nodes</h3>
      <UTreeSelect
        id="slots-tree-select"
        v-model="value"
        :nodes="nodes"
        multiple
        :default-expanded-keys="['components']"
        placeholder="Custom content"
        aria-label="Custom content"
      >
        <template #prefix><span class="demo-badge">#</span></template>
        <template #suffix><span class="demo-badge">⌄</span></template>
        <template #node="{ node, selected }">
          <span class="demo-option">{{ selected ? '●' : '○' }} {{ node.label }}</span>
        </template>
        <template #footer>
          <span class="demo-footer">{{ selectedCount }} selected</span>
        </template>
      </UTreeSelect>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty state</h3>
      <UTreeSelect
        id="slots-empty"
        v-model="emptyValue"
        :nodes="[]"
        placeholder="Empty"
        aria-label="Empty"
      >
        <template #empty>
          <span class="demo-empty">No nodes available</span>
        </template>
      </UTreeSelect>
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
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-option {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.demo-footer {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-empty {
  color: var(--uilo-color-text-muted);
}
</style>
```

### Events

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: 'Components',
    children: [
      { key: 'button', label: 'Button' },
      { key: 'input', label: 'Input' },
      { key: 'table', label: 'Table' },
    ],
  },
];

const value = ref<string[]>(['button']);
const lastEvent = ref('No events yet');

const describe = (input: string | string[]): string =>
  Array.isArray(input) ? input.join(', ') : input;

const onUpdate = (input: string | string[]): void => {
  lastEvent.value = `Update: ${describe(input)}`;
};
const onChange = (input: string | string[]): void => {
  lastEvent.value = `Change: ${describe(input)}`;
};
const onSelect = (key: string): void => {
  lastEvent.value = `Select: ${key}`;
};
const onExpand = (keys: string[]): void => {
  lastEvent.value = `Expand: ${keys.join(', ')}`;
};
const onCheck = (keys: string[]): void => {
  lastEvent.value = `Check: ${keys.join(', ')}`;
};
const onSearch = (query: string): void => {
  lastEvent.value = `Search: ${query || 'empty'}`;
};
const onClear = (): void => {
  lastEvent.value = 'Cleared';
};
const onRemove = (key: string): void => {
  lastEvent.value = `Remove: ${key}`;
};
const onVisible = (open: boolean): void => {
  lastEvent.value = `Visibility: ${open ? 'open' : 'closed'}`;
};
const onOpen = (open: boolean): void => {
  lastEvent.value = `Panel: ${open ? 'open' : 'closed'}`;
};
const onFocus = (): void => {
  lastEvent.value = 'Focused';
};
const onBlur = (): void => {
  lastEvent.value = 'Blurred';
};
</script>

<template>
  <div class="demo">
    <UTreeSelect
      id="events-tree-select"
      v-model="value"
      :nodes="nodes"
      multiple
      checkable
      searchable
      show-path
      clearable
      :default-expanded-keys="['components']"
      placeholder="Select components"
      aria-label="Events demo"
      @update:model-value="onUpdate"
      @change="onChange"
      @select="onSelect"
      @update:expanded-keys="onExpand"
      @expand="onExpand"
      @check-change="onCheck"
      @search="onSearch"
      @clear="onClear"
      @remove-tag="onRemove"
      @visible-change="onVisible"
      @update:open="onOpen"
      @focus="onFocus"
      @blur="onBlur"
    />
    <p class="demo-event">{{ lastEvent }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-event {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Controlled open

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: 'Components',
    children: [
      { key: 'button', label: 'Button' },
      { key: 'input', label: 'Input' },
    ],
  },
];

const value = ref('button');
const defaultOpenValue = ref('');
const panelOpen = ref(false);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Controlled open</h3>
      <UTreeSelect
        id="open-controlled"
        v-model="value"
        v-model:open="panelOpen"
        :nodes="nodes"
        :default-expanded-keys="['components']"
        placeholder="Controlled panel"
        aria-label="Controlled panel"
      />
      <button type="button" class="demo-button" @click="panelOpen = !panelOpen">
        {{ panelOpen ? 'Close panel' : 'Open panel' }}
      </button>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Default open</h3>
      <UTreeSelect
        id="open-default"
        v-model="defaultOpenValue"
        :nodes="nodes"
        default-open
        :default-expanded-keys="['components']"
        placeholder="Opened by default"
        aria-label="Opened by default"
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
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-button {
  justify-self: start;
  min-height: var(--uilo-control-height-md);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}
</style>
```

### Internal components

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'root',
    label: 'Root',
    children: [
      { key: 'a', label: 'A' },
      { key: 'b', label: 'B' },
    ],
  },
];

const value = ref('');
const subComponents = {
  tree: { props: { indent: 24 } },
  popover: { props: { panelClass: 'demo-panel' } },
};
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :sub-components="subComponents"
    :default-expanded-keys="['root']"
    placeholder="Select a node"
    aria-label="Internal components"
  >
    <template #sub-component-popover-title>
      <span class="demo-title">Select a node</span>
    </template>
    <template #sub-component-drawer-header>
      <span class="demo-title">Select a node</span>
    </template>
  </UTreeSelect>
</template>

<style scoped>
.demo-title {
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Columns

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'zj',
    label: 'Zhejiang',
    children: [
      { key: 'hz', label: 'Hangzhou' },
      { key: 'wz', label: 'Wenzhou' },
    ],
  },
  {
    key: 'js',
    label: 'Jiangsu',
    children: [
      { key: 'nj', label: 'Nanjing' },
      { key: 'wx', label: 'Wuxi' },
    ],
  },
  { key: 'fj', label: 'Fujian', disabled: true },
];

const value = ref('hz');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    mobile-mode="sheet"
    mobile-layout="columns"
    placeholder="Select a city"
    aria-label="Columns"
  />
</template>
```

## API

### Props

| Prop                   | Type                                               | Default    | Description                                                                                                        |
| ---------------------- | -------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------ |
| `modelValue?`          | `string \| string[]`                               | `—`        | Bound value; an array for multiple selection.                                                                      |
| `nodes`                | `TreeSelectInputNode[]`                            | `[]`       | Root nodes.                                                                                                        |
| `fieldNames?`          | `TreeSelectFieldNames`                             | `{}`       | Node field mapping for custom data such as id/title/items.                                                         |
| `multiple?`            | `boolean`                                          | `false`    | Enable multiple selection.                                                                                         |
| `min?`                 | `number`                                           | `0`        | Minimum selected count for multiple mode; 0 means no limit, checked on mobile confirm.                             |
| `max?`                 | `number`                                           | `0`        | Maximum selected count for multiple mode; 0 means no limit, selections beyond it are ignored.                      |
| `checkable?`           | `boolean`                                          | `false`    | Show checkboxes; only with multiple.                                                                               |
| `checkStrictly?`       | `boolean`                                          | `false`    | Check nodes without parent-child linkage.                                                                          |
| `showCheckedStrategy?` | `'all' \| 'parent' \| 'child'`                     | `'child'`  | Checked value strategy.                                                                                            |
| `placeholder?`         | `string`                                           | `''`       | Placeholder text.                                                                                                  |
| `title?`               | `string`                                           | `''`       | Panel title.                                                                                                       |
| `size?`                | `'sm' \| 'md' \| 'lg'`                             | `'md'`     | Control size.                                                                                                      |
| `disabled?`            | `boolean`                                          | `false`    | Whether disabled.                                                                                                  |
| `readOnly?`            | `boolean`                                          | `false`    | Whether read-only; focusable but cannot open the panel or change the value.                                        |
| `invalid?`             | `boolean`                                          | `false`    | Invalid state.                                                                                                     |
| `required?`            | `boolean`                                          | `false`    | Whether required (ARIA).                                                                                           |
| `clearable?`           | `boolean`                                          | `false`    | Allow clearing.                                                                                                    |
| `loading?`             | `boolean`                                          | `false`    | Loading state.                                                                                                     |
| `searchable?`          | `boolean`                                          | `false`    | Enable search.                                                                                                     |
| `filterMethod?`        | `(query: string, node: TreeSelectNode) => boolean` | `—`        | Custom search matcher.                                                                                             |
| `maxTagCount?`         | `number`                                           | `0`        | Maximum visible tags; collapses automatically when greater than 0.                                                 |
| `collapseTags?`        | `boolean`                                          | `false`    | Collapse overflow tags; kept for compatibility and implied by maxTagCount.                                         |
| `showPath?`            | `boolean`                                          | `false`    | Show the full path in the trigger.                                                                                 |
| `pathSeparator?`       | `string`                                           | `'/'`      | Path separator.                                                                                                    |
| `emptyText?`           | `string`                                           | `''`       | Empty text.                                                                                                        |
| `noMatchText?`         | `string`                                           | `''`       | No-match text.                                                                                                     |
| `defaultExpandAll?`    | `boolean`                                          | `false`    | Expand all nodes by default.                                                                                       |
| `defaultExpandedKeys?` | `string[]`                                         | `[]`       | Default expanded keys.                                                                                             |
| `expandedKeys?`        | `string[]`                                         | `—`        | Expanded keys; controlled when provided.                                                                           |
| `mobileMode?`          | `'auto' \| 'popover' \| 'sheet'`                   | `—`        | Panel surface mode.                                                                                                |
| `mobileLayout?`        | `'auto' \| 'tree' \| 'drill' \| 'columns'`         | `'auto'`   | Mobile tree layout: auto, tree, drill, or columns.                                                                 |
| `treeMode?`            | `'auto' \| 'tree' \| 'drill'`                      | `'auto'`   | —                                                                                                                  |
| `needConfirm?`         | `boolean`                                          | `true`     | Whether to show the mobile confirm action; selection commits on tap when disabled, and multiple mode keeps cancel. |
| `open?`                | `boolean`                                          | `—`        | Controlled panel open state; use v-model:open when provided.                                                       |
| `defaultOpen?`         | `boolean`                                          | `false`    | Whether the panel is open by default; used when open is not provided.                                              |
| `placement?`           | `'bottom' \| 'top'`                                | `'bottom'` | Preferred panel placement.                                                                                         |
| `adaptive?`            | `boolean`                                          | `true`     | Flip when space is insufficient.                                                                                   |
| `id?`                  | `string`                                           | `''`       | Native id.                                                                                                         |
| `name?`                | `string`                                           | `''`       | Native name; written to hidden inputs.                                                                             |
| `ariaLabel?`           | `string`                                           | `''`       | Accessible name when no visible label is available.                                                                |
| `ariaLabelledby?`      | `string`                                           | `''`       | Id of the visible label.                                                                                           |
| `ariaDescribedby?`     | `string`                                           | `''`       | Id of the hint or error text.                                                                                      |
| `subComponents?`       | `SubComponents`                                    | `{}`       | Internal component configuration.                                                                                  |

### Events

| Event                 | Payload                                   | Description                          |
| --------------------- | ----------------------------------------- | ------------------------------------ |
| `update:modelValue`   | `[value: string \| string[]]`             | Bound value changed.                 |
| `change`              | `[value: string \| string[]]`             | Value changed.                       |
| `select`              | `[key: string, node?: TreeSelectNode]`    | Node selected.                       |
| `update:expandedKeys` | `[keys: string[]]`                        | Expanded keys changed.               |
| `expand`              | `[keys: string[], node?: TreeSelectNode]` | Expanded keys changed with the node. |
| `check-change`        | `[keys: string[], node?: TreeSelectNode]` | Checked keys changed with the node.  |
| `search`              | `[query: string]`                         | Search query changed.                |
| `clear`               | `[]`                                      | Value cleared.                       |
| `removeTag`           | `[key: string]`                           | Tag removed.                         |
| `visibleChange`       | `[visible: boolean]`                      | Panel visibility changed.            |
| `update:open`         | `[open: boolean]`                         | Panel open state changed.            |
| `focus`               | `[]`                                      | Trigger focused.                     |
| `blur`                | `[event: FocusEvent]`                     | Trigger blurred.                     |

### Exposed API

| Method          | Type                                                                                                        | Description |
| --------------- | ----------------------------------------------------------------------------------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`                                                                                       | —           |
| `subComponents` | `{     popover: PopoverExpose \| null;     drawer: DrawerExpose \| null;     tree: TreeExpose \| null;   }` | —           |
| `focus`         | `() => void`                                                                                                | —           |
| `open`          | `() => void`                                                                                                | —           |
| `close`         | `() => void`                                                                                                | —           |
| `clear`         | `() => void`                                                                                                | —           |

### Slots

| Slot                          | Payload                                                                                                       | Description                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `node`                        | `node: TreeSelectNode`<br>`depth: number`<br>`expanded: boolean`<br>`selected: boolean`<br>`checked: boolean` | Custom node content.                                                       |
| `prefix`                      | —                                                                                                             | Leading trigger content.                                                   |
| `suffix`                      | —                                                                                                             | Trailing trigger content.                                                  |
| `empty`                       | —                                                                                                             | Custom empty state.                                                        |
| `footer`                      | —                                                                                                             | Panel footer; rendered on desktop and mobile.                              |
| `tag`                         | `value: string`<br>`label: string`<br>`disabled: boolean`<br>`remove: () => void`                             | Custom multi-select tag; receives value, label, disabled state and remove. |
| `maxTagPlaceholder`           | `count: number`                                                                                               | Custom overflow tag count.                                                 |
| `loading`                     | —                                                                                                             | Loading content.                                                           |
| `sub-component-popover-title` | —                                                                                                             | Internal popover title.                                                    |
| `sub-component-drawer-header` | —                                                                                                             | Internal drawer header.                                                    |

### Type definitions

#### `TreeSelectInputNode`

Input node; standard fields may be omitted when fieldNames is used.

```ts
TreeSelectNode | (Record<string, unknown>);
```

#### `TreeSelectFieldNames`

Node field mapping.

| Field         | Type     | Default        | Description            |
| ------------- | -------- | -------------- | ---------------------- |
| `key?`        | `string` | `'key'`        | Key field name.        |
| `label?`      | `string` | `'label'`      | Label field name.      |
| `children?`   | `string` | `'children'`   | Children field name.   |
| `disabled?`   | `string` | `'disabled'`   | Disabled field name.   |
| `selectable?` | `string` | `'selectable'` | Selectable field name. |
| `icon?`       | `string` | `'icon'`       | Icon field name.       |

#### `TreeSelectNode`

Tree select node.

| Field         | Type      | Default | Description                                                  |
| ------------- | --------- | ------- | ------------------------------------------------------------ |
| `selectable?` | `boolean` | `—`     | Whether selectable; false branch nodes only expand on click. |

#### `SubComponents`

Internal component configuration.

| Field      | Type                    | Default | Description |
| ---------- | ----------------------- | ------- | ----------- |
| `popover?` | `TreeSelectPopoverPart` | `—`     | —           |
| `drawer?`  | `TreeSelectDrawerPart`  | `—`     | —           |
| `tree?`    | `TreeSelectTreePart`    | `—`     | —           |
| `tag?`     | `TreeSelectTagPart`     | `—`     | —           |

#### `TreeSelectPopoverPart`

Internal popover configuration.

| Field     | Type                                       | Default | Description |
| --------- | ------------------------------------------ | ------- | ----------- |
| `props?`  | `Partial<PopoverProps>`                    | `—`     | —           |
| `events?` | `EventHandlers<PopoverEmits>`              | `—`     | —           |
| `slots?`  | `{     title?: PopoverSlots['title'];   }` | `—`     | —           |

#### `TreeSelectDrawerPart`

Internal drawer configuration.

| Field     | Type                                        | Default | Description |
| --------- | ------------------------------------------- | ------- | ----------- |
| `props?`  | `Partial<MobileDrawerProps>`                | `—`     | —           |
| `events?` | `EventHandlers<DrawerEmits>`                | `—`     | —           |
| `slots?`  | `{     header?: DrawerSlots['header'];   }` | `—`     | —           |

#### `TreeSelectTreePart`

Internal tree configuration.

| Field     | Type                                                                  | Default | Description |
| --------- | --------------------------------------------------------------------- | ------- | ----------- |
| `props?`  | `Partial<TreeProps>`                                                  | `—`     | —           |
| `events?` | `EventHandlers<TreeEmits>`                                            | `—`     | —           |
| `slots?`  | `{     node?: TreeSlots['node'];     empty?: TreeSlots['empty'];   }` | `—`     | —           |

#### `TreeSelectTagPart`

Internal tag configuration.

| Field     | Type                      | Default | Description |
| --------- | ------------------------- | ------- | ----------- |
| `props?`  | `Partial<TagProps>`       | `—`     | —           |
| `events?` | `EventHandlers<TagEmits>` | `—`     | —           |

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

#### `Placement`

Legacy side type kept for compatibility.

```ts
AnchorSide;
```

#### `AnchorSide`

Side of the floating layer relative to its trigger.

```ts
'top' | 'bottom' | 'left' | 'right';
```
