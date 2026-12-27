---
name: uilo-kit-cascader
description: "Select one or more options level by level with highlighted search paths, hover or click expansion, tag collapse, lazy loading, custom fields, path separator, loading state, keyboard support, and mobile level tabs."
---
# UCascader Cascader

- Package: `@uilo/kit-cascader`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/cascader
- Category: Form

Select one or more options level by level with highlighted search paths, hover or click expansion, tag collapse, lazy loading, custom fields, path separator, loading state, keyboard support, and mobile level tabs.

## Install

```bash
pnpm add @uilo/kit-cascader
```

## Usage

```ts
import { UCascader } from '@uilo/kit-cascader';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          { value: 'xihu', label: 'Xihu' },
          { value: 'binjiang', label: 'Binjiang' },
        ],
      },
      {
        value: 'ningbo',
        label: 'Ningbo',
        children: [{ value: 'haishu', label: 'Haishu' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [{ value: 'xuanwu', label: 'Xuanwu' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: 'Shanghai',
    children: [{ value: 'pudong', label: 'Pudong New Area' }],
  },
];

const value = ref('xihu');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    show-path
    searchable
    clearable
    placeholder="Select a region"
    aria-label="Region"
  />
</template>
```

### Sizes

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [{ value: 'xihu', label: 'Xihu' }],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'xuanwu', label: 'Xuanwu' }],
  },
];

const smValue = ref('xihu');
const mdValue = ref('xihu');
const lgValue = ref('xihu');
</script>

<template>
  <div class="demo-row">
    <UCascader v-model="smValue" :options="options" size="sm" aria-label="Small" />
    <UCascader v-model="mdValue" :options="options" size="md" aria-label="Medium" />
    <UCascader v-model="lgValue" :options="options" size="lg" aria-label="Large" />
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

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      { value: 'xihu', label: 'Xihu' },
      { value: 'binjiang', label: 'Binjiang' },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'xuanwu', label: 'Xuanwu' }],
  },
];

const value = ref('xihu');

const filterMethod = (query: string, option: CascaderOption): boolean => {
  const keyword = query.trim().toLowerCase();
  return (
    (option.label?.toLowerCase().includes(keyword) ?? false) ||
    String(option.value).toLowerCase().includes(keyword)
  );
};
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    searchable
    :filter-method="filterMethod"
    show-path
    clearable
    placeholder="Search by name or value"
    aria-label="Search regions"
  />
</template>
```

### Select any level

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      { value: 'xihu', label: 'Xihu' },
      { value: 'binjiang', label: 'Binjiang' },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'xuanwu', label: 'Xuanwu' }],
  },
];

const value = ref('zhejiang');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    change-on-select
    show-path
    placeholder="Select any level"
    aria-label="Select any level"
  />
</template>
```

### Multiple and tags

```vue
<script setup lang="ts">
import { ref } from 'vue';

import {
  UCascader,
  type CascaderCheckedStrategy,
  type CascaderOption,
  type CascaderValue,
} from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          { value: 'xihu', label: 'Xihu' },
          { value: 'binjiang', label: 'Binjiang' },
        ],
      },
      {
        value: 'ningbo',
        label: 'Ningbo',
        children: [{ value: 'haishu', label: 'Haishu' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [{ value: 'xuanwu', label: 'Xuanwu' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: 'Shanghai',
    children: [{ value: 'pudong', label: 'Pudong New Area' }],
  },
];

const value = ref<CascaderValue[]>(['xihu', 'pudong']);
const strategy = ref<CascaderCheckedStrategy>('parent');

const strategies: { value: CascaderCheckedStrategy; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'parent', label: 'Parent' },
  { value: 'child', label: 'Child' },
];
</script>

<template>
  <div class="demo-field">
    <span id="multiple-label" class="demo-label">Multiple regions</span>
    <div class="demo-strategies" role="group" aria-label="Checked strategy">
      <button
        v-for="item in strategies"
        :key="item.value"
        type="button"
        class="demo-strategy"
        :class="{ 'is-active': strategy === item.value }"
        @click="strategy = item.value"
      >
        {{ item.label }}
      </button>
    </div>
    <UCascader
      id="multiple-cascader"
      v-model="value"
      :options="options"
      multiple
      change-on-select
      :show-checked-strategy="strategy"
      searchable
      show-path
      clearable
      :min="1"
      :max="3"
      name="region"
      aria-labelledby="multiple-label"
      aria-describedby="multiple-hint"
      placeholder="Select regions"
    />
    <span id="multiple-hint" class="demo-hint">
      Choose at least one and at most three; selecting a parent replaces its selected children
    </span>
  </div>
</template>

<style scoped>
.demo-field {
  display: grid;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.demo-label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-strategies {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-1);
}

.demo-strategy {
  min-height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-2);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font: inherit;
  font-size: var(--uilo-font-size-12);
}

.demo-strategy.is-active {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
}
</style>
```

### Tag collapse

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption, type CascaderValue } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [{ value: 'xihu', label: 'Xihu' }],
      },
      {
        value: 'ningbo',
        label: 'Ningbo',
        children: [{ value: 'haishu', label: 'Haishu' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: 'Shanghai',
    children: [{ value: 'pudong', label: 'Pudong New Area' }],
  },
];

const value = ref<CascaderValue[]>(['xihu', 'pudong', 'haishu']);
</script>

<template>
  <UCascader
    id="collapse-tags-cascader"
    v-model="value"
    :options="options"
    multiple
    collapse-tags
    :max-collapse-tags="1"
    show-path
    clearable
    :sub-components="{ tag: { props: { variant: 'brand' } } }"
    placeholder="Select regions"
    aria-label="Collapsed tags"
  />
</template>
```

### Expand trigger

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          { value: 'xihu', label: 'Xihu' },
          { value: 'binjiang', label: 'Binjiang' },
        ],
      },
      {
        value: 'ningbo',
        label: 'Ningbo',
        children: [{ value: 'haishu', label: 'Haishu' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [{ value: 'xuanwu', label: 'Xuanwu' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: 'Shanghai',
    children: [{ value: 'pudong', label: 'Pudong New Area' }],
  },
];

const value = ref('');
</script>

<template>
  <UCascader
    id="expand-trigger-cascader"
    v-model="value"
    :options="options"
    expand-trigger="hover"
    show-path
    placeholder="Hover to expand"
    aria-label="Hover to expand"
  />
</template>
```

### Lazy loading

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  { value: 'zhejiang', label: 'Zhejiang' },
  { value: 'jiangsu', label: 'Jiangsu' },
];

const childrenMap: Record<string, CascaderOption[]> = {
  zhejiang: [
    { value: 'hangzhou', label: 'Hangzhou' },
    { value: 'ningbo', label: 'Ningbo' },
  ],
  jiangsu: [{ value: 'nanjing', label: 'Nanjing' }],
  hangzhou: [
    { value: 'xihu', label: 'Xihu', isLeaf: true },
    { value: 'binjiang', label: 'Binjiang', isLeaf: true },
  ],
  ningbo: [{ value: 'haishu', label: 'Haishu', isLeaf: true }],
  nanjing: [{ value: 'xuanwu', label: 'Xuanwu', isLeaf: true }],
};

const loadData = (option: CascaderOption): Promise<CascaderOption[]> =>
  new Promise((resolve) => {
    window.setTimeout(() => resolve(childrenMap[String(option.value)] ?? []), 400);
  });

const value = ref('');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    lazy
    :load-data="loadData"
    show-path
    clearable
    placeholder="Load regions level by level"
    aria-label="Lazy loaded regions"
  />
</template>
```

### Custom fields

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderFieldNames } from '@uilo/kit-cascader';

interface CustomOption extends Record<string, unknown> {
  id: string;
  name: string;
  items?: CustomOption[];
}

const options: CustomOption[] = [
  {
    id: 'zhejiang',
    name: 'Zhejiang',
    items: [
      { id: 'xihu', name: 'Xihu' },
      { id: 'binjiang', name: 'Binjiang' },
    ],
  },
  {
    id: 'jiangsu',
    name: 'Jiangsu',
    items: [{ id: 'xuanwu', name: 'Xuanwu' }],
  },
];

const fieldNames: CascaderFieldNames = {
  value: 'id',
  label: 'name',
  children: 'items',
};

const value = ref('xihu');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    :field-names="fieldNames"
    show-path
    placeholder="Select regions"
    aria-label="Custom fields"
  />
</template>
```

### Path display

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [{ value: 'xihu', label: 'Xihu' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      { value: 'nanjing', label: 'Nanjing', children: [{ value: 'xuanwu', label: 'Xuanwu' }] },
    ],
  },
];

const value = ref('xihu');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    show-path
    separator=" › "
    placeholder="Select regions"
    aria-label="Custom path separator"
  />
</template>
```

### Loading

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [{ value: 'xihu', label: 'Xihu' }],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'xuanwu', label: 'Xuanwu' }],
  },
];

const value = ref('');
const loading = ref(false);
</script>

<template>
  <div class="demo-row">
    <button type="button" class="demo-button" @click="loading = !loading">Toggle loading</button>
    <UCascader
      id="loading-cascader"
      v-model="value"
      :options="options"
      :loading="loading"
      placeholder="Loading"
      aria-label="Loading"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > :deep(.u-cascader) {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}

.demo-button {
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

### States

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [{ value: 'xihu', label: 'Xihu' }],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'xuanwu', label: 'Xuanwu' }],
  },
];

const readOnlyValue = ref('xihu');
const disabledValue = ref('');
const invalidValue = ref('');
const requiredValue = ref('');
</script>

<template>
  <div class="demo-row">
    <UCascader
      id="states-readonly"
      v-model="readOnlyValue"
      :options="options"
      read-only
      aria-label="Read-only"
    />
    <UCascader
      id="states-disabled"
      v-model="disabledValue"
      :options="options"
      disabled
      placeholder="Disabled"
      aria-label="Disabled"
    />
    <UCascader
      id="states-invalid"
      v-model="invalidValue"
      :options="options"
      invalid
      placeholder="Invalid"
      aria-label="Invalid"
    />
    <UCascader
      id="states-required"
      v-model="requiredValue"
      :options="options"
      required
      placeholder="Required"
      aria-label="Required"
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

### Slots

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [{ value: 'xihu', label: 'Xihu' }],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'xuanwu', label: 'Xuanwu' }],
  },
];

const value = ref('xihu');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Trigger and options</h3>
      <UCascader
        id="slots-cascader"
        v-model="value"
        :options="options"
        placeholder="Custom content"
        aria-label="Custom content"
      >
        <template #prefix><span class="demo-badge">R</span></template>
        <template #suffix><span class="demo-badge">G</span></template>
        <template #option="{ option, selected }">
          <span class="demo-option">{{ selected ? '●' : '○' }} {{ option.label }}</span>
        </template>
        <template #sub-component-drawer-header>
          <span class="demo-title">Select a region</span>
        </template>
      </UCascader>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty state and inner title</h3>
      <UCascader
        id="slots-empty"
        v-model="emptyValue"
        :options="[]"
        placeholder="Empty"
        aria-label="Empty"
      >
        <template #empty>
          <span class="demo-empty">No regions available</span>
        </template>
        <template #sub-component-popover-title>
          <span class="demo-title">Select a region</span>
        </template>
      </UCascader>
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

.demo-title {
  font-weight: var(--uilo-font-weight-medium);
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

import { UCascader, type CascaderOption, type CascaderValue } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      { value: 'xihu', label: 'Xihu' },
      { value: 'binjiang', label: 'Binjiang' },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'xuanwu', label: 'Xuanwu' }],
  },
];

const value = ref<CascaderValue[]>(['xihu']);
const lastEvent = ref('None');

const describe = (input: CascaderValue | CascaderValue[]): string =>
  Array.isArray(input) ? input.join(', ') : String(input);

const onUpdate = (input: CascaderValue | CascaderValue[]): void => {
  lastEvent.value = `Update: ${describe(input)}`;
};
const onChange = (input: CascaderValue | CascaderValue[]): void => {
  lastEvent.value = `Change: ${describe(input)}`;
};
const onSearch = (query: string): void => {
  lastEvent.value = `Search: ${query || 'empty'}`;
};
const onExpand = (path: CascaderValue[]): void => {
  lastEvent.value = `Expand: ${path.join(' / ')}`;
};
const onVisible = (open: boolean): void => {
  lastEvent.value = `Visible: ${open ? 'open' : 'closed'}`;
};
const onRemove = (removed: CascaderValue): void => {
  lastEvent.value = `Remove: ${removed}`;
};
const onFocus = (): void => {
  lastEvent.value = 'Focus';
};
const onBlur = (): void => {
  lastEvent.value = 'Blur';
};
</script>

<template>
  <div class="demo">
    <UCascader
      id="events-cascader"
      v-model="value"
      :options="options"
      multiple
      searchable
      show-path
      clearable
      aria-label="Events"
      @update:model-value="onUpdate"
      @change="onChange"
      @search="onSearch"
      @expand="onExpand"
      @focus="onFocus"
      @blur="onBlur"
      @visible-change="onVisible"
      @remove-tag="onRemove"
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

## API

### Props

| Prop                   | Type                                                                         | Default   | Description                                                                                           |
| ---------------------- | ---------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| `modelValue?`          | `CascaderValue \| CascaderValue[]`                                           | `—`       | Bound value; an array for multiple selection.                                                         |
| `options`              | `CascaderOption[]`                                                           | `[]`      | Cascader option tree; each node has value, label, children, and disabled.                             |
| `multiple?`            | `boolean`                                                                    | `false`   | Enable multiple selection.                                                                            |
| `searchable?`          | `boolean`                                                                    | `false`   | Show the search field and matched paths.                                                              |
| `clearable?`           | `boolean`                                                                    | `false`   | Show the clear button.                                                                                |
| `changeOnSelect?`      | `boolean`                                                                    | `false`   | Allow selecting any level; leaves only when disabled.                                                 |
| `expandTrigger?`       | `CascaderExpandTrigger`                                                      | `'click'` | How the next level expands: click on click, or hover to expand and click to select.                   |
| `fieldNames?`          | `CascaderFieldNames`                                                         | `{}`      | Option field mapping for custom data such as id/name/items.                                           |
| `lazy?`                | `boolean`                                                                    | `false`   | Enable lazy loading; expands call loadData when enabled.                                              |
| `loadData?`            | `(option: CascaderOption) => Promise<CascaderOption[]> \| CascaderOption[]`  | `—`       | Loads children; only used when lazy is enabled.                                                       |
| `filterMethod?`        | `(query: string, option: CascaderOption, path: CascaderOption[]) => boolean` | `—`       | Custom search matcher; return true to include the option.                                             |
| `separator?`           | `string`                                                                     | `' / '`   | Path separator; defaults to ' / '.                                                                    |
| `showCheckedStrategy?` | `CascaderCheckedStrategy`                                                    | `'all'`   | Checked value strategy: all keeps every value, parent replaces descendants, child replaces ancestors. |
| `collapseTags?`        | `boolean`                                                                    | `false`   | Collapse tags beyond the visible limit in multiple mode.                                              |
| `maxCollapseTags?`     | `number`                                                                     | `1`       | Maximum visible tags when collapsed; the rest render as +N.                                           |
| `loading?`             | `boolean`                                                                    | `false`   | Whether loading; shows a skeleton placeholder.                                                        |
| `needConfirm?`         | `boolean`                                                                    | `true`    | Whether to show the bottom confirm action on mobile; selection commits on tap when disabled.          |
| `mobileMode?`          | `'auto' \| 'popover' \| 'sheet'`                                             | `—`       | Mobile panel mode: auto follows the input capability, popover or sheet.                               |
| `showPath?`            | `boolean`                                                                    | `false`   | Show the full path in the trigger.                                                                    |
| `disabled?`            | `boolean`                                                                    | `false`   | Whether disabled.                                                                                     |
| `readOnly?`            | `boolean`                                                                    | `false`   | Whether read-only; focusable but not editable.                                                        |
| `placeholder?`         | `string`                                                                     | `''`      | Placeholder text, also the fallback panel title.                                                      |
| `size?`                | `'sm' \| 'md' \| 'lg'`                                                       | `'md'`    | Size preset: sm, md, or lg.                                                                           |
| `min?`                 | `number`                                                                     | `0`       | Minimum selected count for multiple mode; 0 means no limit.                                           |
| `max?`                 | `number`                                                                     | `0`       | Maximum selected count for multiple mode; 0 means no limit.                                           |
| `invalid?`             | `boolean`                                                                    | `false`   | Invalid state.                                                                                        |
| `required?`            | `boolean`                                                                    | `false`   | Whether required (ARIA).                                                                              |
| `id?`                  | `string`                                                                     | `''`      | Native id.                                                                                            |
| `name?`                | `string`                                                                     | `''`      | Native name; written to hidden inputs.                                                                |
| `ariaLabel?`           | `string`                                                                     | `''`      | Accessible name when no visible label is available.                                                   |
| `ariaLabelledby?`      | `string`                                                                     | `''`      | Id of the visible label.                                                                              |
| `ariaDescribedby?`     | `string`                                                                     | `''`      | Id of the hint or error text.                                                                         |
| `subComponents?`       | `SubComponents`                                                              | `{}`      | Pass-through configuration for the internal UPopover, UDrawer, and UTag.                              |

### Events

| Event               | Payload                                           | Description                                                     |
| ------------------- | ------------------------------------------------- | --------------------------------------------------------------- |
| `update:modelValue` | `[value: CascaderValue \| CascaderValue[]]`       | Emitted when the value changes.                                 |
| `change`            | `[value: CascaderValue \| CascaderValue[]]`       | Emitted when the value changes.                                 |
| `search`            | `[query: string]`                                 | Emitted when the search query changes.                          |
| `expand`            | `[path: CascaderValue[], option: CascaderOption]` | Emitted when a branch is expanded, with the full path and node. |
| `focus`             | `[]`                                              | Emitted when the trigger receives focus.                        |
| `blur`              | `[event: FocusEvent]`                             | Emitted when the trigger loses focus.                           |
| `visibleChange`     | `[open: boolean]`                                 | Emitted when the panel opens or closes.                         |
| `removeTag`         | `[value: CascaderValue]`                          | Emitted when a selected tag is removed.                         |

### Exposed API

| Method          | Type                                                                          | Description                   |
| --------------- | ----------------------------------------------------------------------------- | ----------------------------- |
| `root`          | `HTMLElement \| null`                                                         | Root element.                 |
| `subComponents` | `{     popover: PopoverExpose \| null;     drawer: DrawerExpose \| null;   }` | Internal component instances. |
| `focus`         | `() => void`                                                                  | Focus the trigger.            |
| `open`          | `() => void`                                                                  | Open the panel.               |
| `close`         | `() => void`                                                                  | Close the panel.              |
| `clear`         | `() => void`                                                                  | Clear the value.              |

### Slots

| Slot                          | Payload                                                                                                                                    | Description                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `prefix`                      | —                                                                                                                                          | Leading trigger content.                                                                 |
| `suffix`                      | —                                                                                                                                          | Trailing trigger content.                                                                |
| `option`                      | `option: CascaderOption`<br>`level: number`<br>`selected: boolean`<br>`expanded: boolean`<br>`active: boolean`<br>`path: CascaderOption[]` | Custom option content; the scope includes the node, level, selected, and expanded state. |
| `empty`                       | —                                                                                                                                          | Empty state.                                                                             |
| `sub-component-popover-title` | —                                                                                                                                          | Inner popover title.                                                                     |
| `sub-component-drawer-header` | —                                                                                                                                          | Inner drawer header.                                                                     |

### Type definitions

#### `CascaderValue`

Cascader value.

```ts
string | number;
```

#### `CascaderOption`

Cascader option node.

| Field       | Type               | Default | Description                                                                                   |
| ----------- | ------------------ | ------- | --------------------------------------------------------------------------------------------- |
| `value?`    | `CascaderValue`    | `—`     | Option value; should be unique within one tree. Omit standard fields when fieldNames is used. |
| `label?`    | `string`           | `—`     | Display text. Omit standard fields when fieldNames is used.                                   |
| `children?` | `CascaderOption[]` | `—`     | Child options.                                                                                |
| `disabled?` | `boolean`          | `—`     | Whether disabled.                                                                             |
| `isLeaf?`   | `boolean`          | `—`     | Whether the node is a leaf; distinguishes leaves from unloaded branches when lazy.            |

#### `CascaderExpandTrigger`

Expansion trigger mode.

```ts
'click' | 'hover';
```

#### `CascaderFieldNames`

Option field mapping for custom data such as id/name/items.

| Field       | Type     | Default      | Description                                                                  |
| ----------- | -------- | ------------ | ---------------------------------------------------------------------------- |
| `value?`    | `string` | `'value'`    | Value field name.                                                            |
| `label?`    | `string` | `'label'`    | Label field name.                                                            |
| `children?` | `string` | `'children'` | Children field name.                                                         |
| `disabled?` | `string` | `'disabled'` | Disabled field name.                                                         |
| `isLeaf?`   | `string` | `'isLeaf'`   | Leaf flag field name; distinguishes leaves from unloaded branches when lazy. |

#### `CascaderCheckedStrategy`

Checked value strategy.

```ts
'all' | 'parent' | 'child';
```

#### `SubComponents`

Internal component configuration.

| Field      | Type                  | Default | Description       |
| ---------- | --------------------- | ------- | ----------------- |
| `popover?` | `CascaderPopoverPart` | `—`     | Internal popover. |
| `drawer?`  | `CascaderDrawerPart`  | `—`     | Internal drawer.  |
| `tag?`     | `CascaderTagPart`     | `—`     | Internal tag.     |

#### `CascaderPopoverPart`

Internal popover configuration.

| Field     | Type                                       | Default | Description                                                                                  |
| --------- | ------------------------------------------ | ------- | -------------------------------------------------------------------------------------------- |
| `props?`  | `Partial<PopoverProps>`                    | `—`     | Popover props.                                                                               |
| `events?` | `EventHandlers<PopoverEmits>`              | `—`     | Popover events.                                                                              |
| `slots?`  | `{     title?: PopoverSlots['title'];   }` | `—`     | Popover slots; only the title is exposed because the panel content is owned by the cascader. |

#### `CascaderDrawerPart`

Internal drawer configuration.

| Field     | Type                                        | Default | Description                               |
| --------- | ------------------------------------------- | ------- | ----------------------------------------- |
| `props?`  | `Partial<MobileDrawerProps>`                | `—`     | Drawer props.                             |
| `events?` | `EventHandlers<DrawerEmits>`                | `—`     | Drawer events.                            |
| `slots?`  | `{     header?: DrawerSlots['header'];   }` | `—`     | Drawer slots; only the header is exposed. |

#### `CascaderTagPart`

Internal tag configuration; tags are repeated instances, so only props and events are forwarded.

| Field     | Type                      | Default | Description |
| --------- | ------------------------- | ------- | ----------- |
| `props?`  | `Partial<TagProps>`       | `—`     | Tag props.  |
| `events?` | `EventHandlers<TagEmits>` | `—`     | Tag events. |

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
