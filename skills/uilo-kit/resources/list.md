---
name: uilo-kit-list
description: "Vertical content list with descriptions, icons, values, active item, keyboard support, loading skeletons, empty state and header/footer slots."
---
# UList List

- Package: `@uilo/kit-list`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/list
- Category: Data

Vertical content list with descriptions, icons, values, active item, keyboard support, loading skeletons, empty state and header/footer slots.

## Install

```bash
pnpm add @uilo/kit-list
```

## Usage

```ts
import { UList } from '@uilo/kit-list';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  {
    key: 'profile',
    title: 'Account profile',
    description: 'Avatar, nickname and contact details',
    icon: '◆',
    value: 'Complete',
    arrow: true,
  },
  {
    key: 'security',
    title: 'Security',
    description: 'Password, two-factor authentication and devices',
    icon: '●',
    extra: 'Check',
    arrow: true,
  },
  {
    key: 'help',
    title: 'Help center',
    description: 'Read the integration and release docs',
    icon: '?',
    href: '#list-link-demo',
    arrow: true,
  },
  {
    key: 'archive',
    title: 'Archived projects',
    description: 'Archived apps are read-only',
    icon: '◇',
    value: '3',
    disabled: true,
  },
];
</script>

<template>
  <div id="list-link-demo">
    <UList :items="items" />
  </div>
</template>
```

### Active item

```vue
<script setup lang="ts">
import { computed, ref } from 'vue';

import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  {
    key: 'overview',
    title: 'Overview',
    description: 'Usage, alerts and recent activity',
    icon: '◆',
    arrow: true,
  },
  {
    key: 'members',
    title: 'Members',
    description: 'Team roles and permissions',
    icon: '●',
    arrow: true,
  },
  {
    key: 'billing',
    title: 'Billing',
    description: 'Plans, invoices and payment methods',
    icon: '◇',
    arrow: true,
  },
];

const activeKey = ref('overview');
const activeTitle = computed(
  () => items.find((item) => item.key === activeKey.value)?.title ?? activeKey.value,
);
</script>

<template>
  <div class="demo-stack">
    <UList v-model:active-key="activeKey" :items="items" />
    <p class="demo-hint">Active: {{ activeTitle }}</p>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Header and footer

```vue
<script setup lang="ts">
import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  {
    key: 'create',
    title: 'Create app',
    description: 'Start from a template or blank project',
    icon: '＋',
    arrow: true,
  },
  {
    key: 'invite',
    title: 'Invite members',
    description: 'Add people by email or invite link',
    icon: '◎',
    arrow: true,
  },
  {
    key: 'docs',
    title: 'Read the docs',
    description: 'Learn the integration and release flow',
    icon: '＃',
    arrow: true,
  },
];
</script>

<template>
  <UList :items="items" size="md">
    <template #header>Quick actions</template>
    <template #footer>{{ items.length }} items</template>
  </UList>
</template>
```

### Loading and empty states

```vue
<script setup lang="ts">
import { UList } from '@uilo/kit-list';

const items = [
  { key: 'a', title: 'App A', description: 'A loading list item' },
  { key: 'b', title: 'App B', description: 'A loading list item' },
];
</script>

<template>
  <div class="demo-stack">
    <section class="demo-section">
      <h3 class="demo-title">Loading</h3>
      <UList :items="items" loading :loading-rows="3" />
    </section>
    <section class="demo-section">
      <h3 class="demo-title">Empty</h3>
      <UList :items="[]">
        <template #empty>
          <span class="demo-empty">
            <strong>No items yet</strong>
            <span>Items will appear here once created</span>
          </span>
        </template>
      </UList>
    </section>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-4);
}

.demo-section {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-empty {
  display: grid;
  justify-items: center;
  gap: var(--uilo-space-1);
}

.demo-empty strong {
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-empty span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop                | Type                   | Default | Description                                             |
| ------------------- | ---------------------- | ------- | ------------------------------------------------------- |
| `items?`            | `ListItem[]`           | `[]`    | List items.                                             |
| `bordered?`         | `boolean`              | `true`  | Whether to show dividers.                               |
| `split?`            | `boolean`              | `true`  | Whether to show dividers; works together with bordered. |
| `size?`             | `'sm' \| 'md' \| 'lg'` | `'md'`  | Size.                                                   |
| `activeKey?`        | `string`               | `—`     | Active item key; controlled when provided.              |
| `defaultActiveKey?` | `string`               | `''`    | Default active item key.                                |
| `loading?`          | `boolean`              | `false` | Whether the list is loading.                            |
| `loadingRows?`      | `number`               | `3`     | Number of skeleton rows while loading.                  |
| `emptyText?`        | `string`               | `''`    | Empty text; defaults to the current locale text.        |

### Events

| Event              | Payload                               | Description                        |
| ------------------ | ------------------------------------- | ---------------------------------- |
| `select`           | `[key: string]`                       | Emitted when an item is activated. |
| `click`            | `[item: ListItem, event: MouseEvent]` | Emitted when an item is clicked.   |
| `update:activeKey` | `[key: string]`                       | Active item changed.               |
| `active-change`    | `[key: string]`                       | Active item changed.               |

### Slots

| Slot     | Payload                             | Description            |
| -------- | ----------------------------------- | ---------------------- |
| `item`   | `item: ListItem`<br>`index: number` | Custom item rendering. |
| `prefix` | `item: ListItem`<br>`index: number` | —                      |
| `suffix` | `item: ListItem`<br>`index: number` | —                      |
| `value`  | `item: ListItem`<br>`index: number` | —                      |
| `header` | —                                   | List header.           |
| `footer` | —                                   | List footer.           |
| `empty`  | —                                   | Custom empty state.    |

### Type definitions

#### `ListItem`

List item.

| Field          | Type      | Default | Description                                                     |
| -------------- | --------- | ------- | --------------------------------------------------------------- |
| `key`          | `string`  | `—`     | Unique key.                                                     |
| `title?`       | `string`  | `—`     | Primary title; falls back to `label`.                           |
| `label?`       | `string`  | `—`     | Primary text (legacy).                                          |
| `value?`       | `string`  | `—`     | Right-side value.                                               |
| `icon?`        | `string`  | `—`     | Left icon text.                                                 |
| `arrow?`       | `boolean` | `—`     | Whether to show the right arrow.                                |
| `href?`        | `string`  | `—`     | Link URL; the whole item is keyboard-activatable when provided. |
| `description?` | `string`  | `—`     | Description text.                                               |
| `extra?`       | `string`  | `—`     | Extra info.                                                     |
| `disabled?`    | `boolean` | `false` | Whether disabled.                                               |
