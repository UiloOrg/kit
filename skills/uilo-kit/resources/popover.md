---
name: uilo-kit-popover
description: "Floating panel triggered by click or hover."
---
# UPopover Popover

- Package: `@uilo/kit-popover`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/popover
- Category: Overlay

Floating panel triggered by click or hover.

## Install

```bash
pnpm add @uilo/kit-popover
```

## Usage

```ts
import { UPopover } from '@uilo/kit-popover';
```

## Examples

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopover } from '@uilo/kit-popover';

const open = ref(false);
</script>

<template>
  <UPopover v-model:open="open" label="Details" title="Additional note">
    <UButton size="sm">Show details</UButton>
    <template #content>Additional details go here.</template>
  </UPopover>
</template>
```

## API

### Props

| Prop          | Type                               | Default    | Description                                                         |
| ------------- | ---------------------------------- | ---------- | ------------------------------------------------------------------- |
| `appendTo?`   | `OverlayTarget`                    | `—`        | Mount target; defaults to the global overlay container.             |
| `inline?`     | `boolean`                          | `false`    | Render inline in the document flow for docs or previews.            |
| `open?`       | `boolean`                          | `false`    | Whether visible.                                                    |
| `placement?`  | `Placement`                        | `'bottom'` | Placement.                                                          |
| `trigger?`    | `PopoverTrigger`                   | `'click'`  | Trigger mode.                                                       |
| `label?`      | `string`                           | `''`       | Accessible name.                                                    |
| `dock?`       | `'bottom'`                         | `—`        | Dock the panel to the viewport bottom for a mobile sheet.           |
| `title?`      | `string`                           | `''`       | Title.                                                              |
| `panelStyle?` | `Record<string, string \| number>` | `—`        | Extra panel styles; can override anchored width and similar values. |
| `panelClass?` | `string`                           | `''`       | Extra panel class name.                                             |

### Events

| Event         | Payload           | Description                      |
| ------------- | ----------------- | -------------------------------- |
| `update:open` | `[open: boolean]` | Emitted when visibility changes. |

### Exposed API

| Method    | Type                  | Description |
| --------- | --------------------- | ----------- |
| `trigger` | `HTMLElement \| null` | —           |
| `panel`   | `HTMLElement \| null` | —           |
| `isOpen`  | `boolean`             | —           |
| `close`   | `() => void`          | —           |

### Slots

| Slot      | Payload | Description      |
| --------- | ------- | ---------------- |
| `default` | —       | Trigger element. |
| `content` | —       | Panel content.   |
| `title`   | —       | Custom title.    |

### Type definitions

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

#### `PopoverTrigger`

Trigger mode.

```ts
'click' | 'hover';
```

#### `AnchorSide`

Side of the floating layer relative to its trigger.

```ts
'top' | 'bottom' | 'left' | 'right';
```
