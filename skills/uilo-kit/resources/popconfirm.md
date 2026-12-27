---
name: uilo-kit-popconfirm
description: "Confirm an action inline next to its trigger instead of a native confirm dialog, with danger, loading, controlled state, and custom actions."
---
# UPopconfirm Popconfirm

- Package: `@uilo/kit-popconfirm`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/popconfirm
- Category: Overlay

Confirm an action inline next to its trigger instead of a native confirm dialog, with danger, loading, controlled state, and custom actions.

## Install

```bash
pnpm add @uilo/kit-popconfirm
```

## Usage

```ts
import { UPopconfirm } from '@uilo/kit-popconfirm';
```

## Examples

### Basic confirmation

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopconfirm } from '@uilo/kit-popconfirm';

const result = ref('');

const confirm = (): void => {
  result.value = 'Deleted';
};

const cancel = (): void => {
  result.value = 'Cancelled';
};
</script>

<template>
  <div class="example-row">
    <UPopconfirm
      title="Delete this file?"
      description="This action cannot be undone."
      confirm-text="Delete"
      @confirm="confirm"
      @cancel="cancel"
    >
      <UButton variant="danger" size="sm">Delete file</UButton>
    </UPopconfirm>
    <span v-if="result" class="hint">{{ result }}</span>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.hint {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Danger and controlled state

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopconfirm } from '@uilo/kit-popconfirm';

const manualOpen = ref(false);
const loading = ref(false);
const message = ref('');

const startLoading = (): void => {
  loading.value = true;
  window.setTimeout(() => {
    loading.value = false;
    message.value = 'Deleted';
  }, 1200);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Danger</h3>
      <UPopconfirm
        variant="danger"
        title="Empty the trash?"
        description="128 files will be permanently deleted."
        confirm-text="Empty"
        @confirm="message = 'Trash emptied'"
      >
        <UButton variant="danger" size="sm">Empty trash</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Controlled and manual</h3>
      <UButton size="sm" @click="manualOpen = true">Open panel</UButton>
      <UPopconfirm
        v-model:open="manualOpen"
        trigger="manual"
        title="Submit for review?"
        description="You cannot edit while it is under review."
        @confirm="message = 'Submitted'"
      >
        <UButton size="sm">Submit</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Loading and disabled</h3>
      <UPopconfirm
        title="Sync all data?"
        description="Syncing may take a few minutes."
        :loading="loading"
        @confirm="startLoading"
      >
        <UButton size="sm" variant="secondary">Start sync</UButton>
      </UPopconfirm>
      <UPopconfirm disabled title="Unavailable" description="You do not have permission.">
        <UButton size="sm" disabled>Disabled trigger</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom slots</h3>
      <UPopconfirm icon="none">
        <template #title>Custom title</template>
        <template #description>Both the icon and the content can be replaced.</template>
        <template #actions>
          <UButton size="sm" variant="ghost">Later</UButton>
          <UButton size="sm" variant="primary">Continue</UButton>
        </template>
        <UButton size="sm">Custom panel</UButton>
      </UPopconfirm>
    </section>

    <p v-if="message" class="hint">{{ message }}</p>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  flex: 1 1 100%;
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

## API

### Props

| Prop           | Type                | Default     | Description                                                                |
| -------------- | ------------------- | ----------- | -------------------------------------------------------------------------- |
| `open?`        | `boolean`           | `—`         | Whether the panel is open; controlled when provided.                       |
| `defaultOpen?` | `boolean`           | `false`     | Initial open state when uncontrolled.                                      |
| `title?`       | `string`            | `''`        | Title.                                                                     |
| `description?` | `string`            | `''`        | Description.                                                               |
| `confirmText?` | `string`            | `''`        | Confirm button label; defaults to the locale "confirm" label.              |
| `cancelText?`  | `string`            | `''`        | Cancel button label; defaults to the locale "cancel" label.                |
| `variant?`     | `PopconfirmVariant` | `'default'` | Danger level; `danger` uses a destructive button and focuses cancel first. |
| `icon?`        | `PopconfirmIcon`    | `'warning'` | Icon type.                                                                 |
| `placement?`   | `Placement`         | `'top'`     | Placement.                                                                 |
| `trigger?`     | `PopconfirmTrigger` | `'click'`   | Trigger mode; `manual` is controlled only by `open`.                       |
| `disabled?`    | `boolean`           | `false`     | Disable triggering and actions.                                            |
| `loading?`     | `boolean`           | `false`     | Loading state for the confirm button.                                      |
| `appendTo?`    | `OverlayTarget`     | `—`         | Mount target; defaults to the global overlay container.                    |
| `inline?`      | `boolean`           | `false`     | Render inline in the document flow for docs or embedded previews.          |
| `label?`       | `string`            | `''`        | Accessible name for the panel; linked to the title when present.           |

### Events

| Event         | Payload           | Description                          |
| ------------- | ----------------- | ------------------------------------ |
| `update:open` | `[open: boolean]` | Emitted when the open state changes. |
| `confirm`     | `[]`              | Emitted when confirm is clicked.     |
| `cancel`      | `[]`              | Emitted when cancel is clicked.      |

### Slots

| Slot          | Payload | Description                                       |
| ------------- | ------- | ------------------------------------------------- |
| `default`     | —       | Trigger element.                                  |
| `title`       | —       | Custom title.                                     |
| `description` | —       | Custom description.                               |
| `icon`        | —       | Custom icon.                                      |
| `actions`     | —       | Custom action area replacing the default buttons. |

### Type definitions

#### `PopconfirmVariant`

Confirmation danger level.

```ts
'default' | 'danger';
```

#### `PopconfirmIcon`

Icon type.

```ts
'warning' | 'danger' | 'info' | 'none';
```

#### `Placement`

Legacy side type kept for compatibility.

```ts
AnchorSide;
```

#### `PopconfirmTrigger`

Trigger mode.

```ts
'click' | 'manual';
```

#### `OverlayTarget`

Overlay target: element, selector, or null for the default overlay container.

```ts
HTMLElement | string | null | undefined;
```

#### `AnchorSide`

Side of the floating layer relative to its trigger.

```ts
'top' | 'bottom' | 'left' | 'right';
```
