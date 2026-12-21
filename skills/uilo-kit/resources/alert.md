---
name: uilo-kit-alert
description: "Page-level semantic notice with icons, actions, dismissible lifecycle, filled/banner and centered layouts."
---
# UAlert Alert

- Package: `@uilo/kit-alert`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/alert
- Category: Feedback

Page-level semantic notice with icons, actions, dismissible lifecycle, filled/banner and centered layouts.

## Install

```bash
pnpm add @uilo/kit-alert
```

## Usage

```ts
import { UAlert } from '@uilo/kit-alert';
```

## Examples

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UAlert } from '@uilo/kit-alert';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">Info alert</h3>
      <UAlert
        variant="info"
        title="Info"
        description="You will be prompted to restart after the download completes."
        show-icon
      >
        A new version will download in the background.
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Success alert</h3>
      <UAlert variant="success" title="Saved" show-icon>Settings are synced to all devices.</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Heads up</h3>
      <UAlert variant="warning" title="Heads up" show-icon
        >This briefly interrupts downloads.</UAlert
      >
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Closable alert</h3>
      <UAlert
        variant="danger"
        title="Failed"
        show-icon
        closable
        close-text="Got it"
        close-label="Close"
      >
        Verification failed. Try again.
        <template #action>
          <UButton size="sm" variant="secondary">Undo</UButton>
        </template>
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Filled banner</h3>
      <UAlert variant="warning" title="Maintenance" banner filled show-icon>
        The service will be maintained at 23:00.
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Centered status</h3>
      <UAlert variant="success" title="Deployment complete" center show-icon role="status">
        All instances are back online.
      </UAlert>
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-3);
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
</style>
```

## API

### Props

| Prop           | Type                  | Default   | Description                                                               |
| -------------- | --------------------- | --------- | ------------------------------------------------------------------------- |
| `variant?`     | `AlertVariant`        | `'info'`  | Semantic type.                                                            |
| `title?`       | `string`              | `''`      | Title.                                                                    |
| `description?` | `string`              | `''`      | Supplementary description below the title.                                |
| `closable?`    | `boolean`             | `false`   | Whether the alert can be dismissed.                                       |
| `closeLabel?`  | `string`              | `''`      | Accessible name for the close button.                                     |
| `showIcon?`    | `boolean`             | `false`   | Whether to show the type icon.                                            |
| `center?`      | `boolean`             | `false`   | Whether to center the content.                                            |
| `banner?`      | `boolean`             | `false`   | Whether to render as a full-width banner.                                 |
| `filled?`      | `boolean`             | `false`   | Whether to use a filled background.                                       |
| `closeText?`   | `string`              | `''`      | Close button text; replaces the default ×.                                |
| `role?`        | `'alert' \| 'status'` | `'alert'` | Semantic role; use alert for urgent messages and status for routine ones. |

### Events

| Event   | Payload | Description                               |
| ------- | ------- | ----------------------------------------- |
| `close` | `[]`    | Emitted when the close button is clicked. |

### Slots

| Slot          | Payload | Description               |
| ------------- | ------- | ------------------------- |
| `default`     | —       | Body content.             |
| `title`       | —       | Custom title.             |
| `description` | —       | Custom description.       |
| `icon`        | —       | Custom type icon.         |
| `close-icon`  | —       | Custom close icon.        |
| `action`      | —       | Action area on the right. |

### Type definitions

#### `AlertVariant`

Alert variant.

```ts
'info' | 'success' | 'warning' | 'danger';
```
