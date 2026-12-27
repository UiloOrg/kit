---
name: uilo-kit-dropdown
description: "Action menu expanded from a trigger with groups, keyboard navigation, custom content and list semantics."
---
# UDropdown Dropdown

- Package: `@uilo/kit-dropdown`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/dropdown
- Category: Overlay

Action menu expanded from a trigger with groups, keyboard navigation, custom content and list semantics.

## Install

```bash
pnpm add @uilo/kit-dropdown
```

## Usage

```ts
import { UDropdown } from '@uilo/kit-dropdown';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDropdown } from '@uilo/kit-dropdown';

const open = ref(false);
const items = [
  { key: 'edit', label: 'Edit' },
  { key: 'delete', label: 'Delete', danger: true },
];
</script>

<template>
  <UDropdown v-model:open="open" :items="items" label="More actions">
    <UButton size="sm">More</UButton>
  </UDropdown>
</template>
```

### Custom panel

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDropdown } from '@uilo/kit-dropdown';

const open = ref(false);
const items = ['Edit', 'Delete'];
</script>

<template>
  <UDropdown
    v-model:open="open"
    manual
    block
    match-width
    panel-class="dropdown-content-demo"
    panel-id="dropdown-content-demo"
    content-role="listbox"
    :aria-multiselectable="false"
  >
    <UButton block variant="secondary" @click="open = !open">Open custom panel</UButton>
    <template #content>
      <UButton v-for="item in items" :key="item" block variant="ghost" @click="open = false">
        {{ item }}
      </UButton>
    </template>
  </UDropdown>
</template>
```

### Grouped menu

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDropdown, type DropdownItem } from '@uilo/kit-dropdown';

const open = ref(false);
const items: DropdownItem[] = [
  { key: 'edit', label: 'Edit', group: 'Actions' },
  { key: 'duplicate', label: 'Duplicate', group: 'Actions' },
  { key: 'archive', label: 'Archive', group: 'Danger zone' },
  { key: 'delete', label: 'Delete', group: 'Danger zone', danger: true },
];
</script>

<template>
  <UDropdown v-model:open="open" :items="items" label="Grouped menu">
    <UButton size="sm">More</UButton>
    <template #item="{ item }">
      <span class="menu-item" :class="{ 'is-danger': item.danger }">
        {{ item.label }}
        <span v-if="item.danger" class="menu-item__tag">Danger</span>
      </span>
    </template>
  </UDropdown>
</template>

<style scoped>
.menu-item {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.menu-item__tag {
  padding: 0 var(--uilo-space-1);
  border-radius: var(--uilo-radius-xs);
  background: var(--uilo-color-state-danger);
  color: var(--uilo-color-text-inverse);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop                   | Type                                                         | Default          | Description                                                                     |
| ---------------------- | ------------------------------------------------------------ | ---------------- | ------------------------------------------------------------------------------- |
| `appendTo?`            | `OverlayTarget`                                              | `—`              | Mount target; defaults to the global overlay container.                         |
| `inline?`              | `boolean`                                                    | `false`          | Render inline in the document flow for docs or previews.                        |
| `items?`               | `DropdownItem[]`                                             | `[]`             | Menu items.                                                                     |
| `open?`                | `boolean`                                                    | `false`          | Whether open.                                                                   |
| `placement?`           | `'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end'` | `'bottom-start'` | Alignment.                                                                      |
| `adaptive?`            | `boolean`                                                    | `true`           | Whether to flip automatically when space is insufficient.                       |
| `label?`               | `string`                                                     | `''`             | Accessible name.                                                                |
| `manual?`              | `boolean`                                                    | `false`          | Whether opening is controlled externally; clicking the trigger does not toggle. |
| `matchWidth?`          | `boolean`                                                    | `false`          | Whether the panel minimum width matches the trigger.                            |
| `dock?`                | `'bottom'`                                                   | `—`              | Dock the panel to the viewport bottom for a mobile sheet.                       |
| `lockScroll?`          | `boolean`                                                    | `false`          | —                                                                               |
| `block?`               | `boolean`                                                    | `false`          | Whether the trigger fills its parent width.                                     |
| `panelClass?`          | `string`                                                     | `''`             | Extra panel class.                                                              |
| `panelId?`             | `string`                                                     | `—`              | Panel id used by aria-controls.                                                 |
| `contentRole?`         | `'menu' \| 'listbox'`                                        | `'menu'`         | Panel semantic role.                                                            |
| `ariaMultiselectable?` | `boolean`                                                    | `false`          | Whether the panel is a multi-select list.                                       |
| `closeOnSelect?`       | `boolean`                                                    | `true`           | Whether to close the panel after selecting an item.                             |

### Events

| Event         | Payload           | Description                       |
| ------------- | ----------------- | --------------------------------- |
| `update:open` | `[open: boolean]` | Emitted when open state changes.  |
| `select`      | `[key: string]`   | Emitted when an item is selected. |

### Exposed API

| Method    | Type                  | Description |
| --------- | --------------------- | ----------- |
| `trigger` | `HTMLElement \| null` | —           |
| `panel`   | `HTMLElement \| null` | —           |
| `isOpen`  | `boolean`             | —           |
| `close`   | `() => void`          | —           |
| `toggle`  | `() => void`          | —           |

### Slots

| Slot      | Payload                                 | Description                                                              |
| --------- | --------------------------------------- | ------------------------------------------------------------------------ |
| `default` | —                                       | Trigger element.                                                         |
| `content` | —                                       | Custom panel content; when provided, items are not rendered.             |
| `item`    | `item: DropdownItem`<br>`index: number` | Custom menu item content; the scope provides the current item and index. |

### Type definitions

#### `OverlayTarget`

Overlay target: element, selector, or null for the default overlay container.

```ts
HTMLElement | string | null | undefined;
```

#### `DropdownItem`

Dropdown item.

| Field       | Type      | Default | Description                                                         |
| ----------- | --------- | ------- | ------------------------------------------------------------------- |
| `key`       | `string`  | `—`     | Unique key.                                                         |
| `label`     | `string`  | `—`     | Visible label.                                                      |
| `disabled?` | `boolean` | `false` | Whether disabled.                                                   |
| `danger?`   | `boolean` | `false` | Whether danger.                                                     |
| `selected?` | `boolean` | `false` | Whether selected; only used when `contentRole="listbox"`.           |
| `group?`    | `string`  | `—`     | Group label; consecutive items with the same label render together. |
