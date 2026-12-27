---
name: uilo-kit-dialog
description: "Modal dialog with sizes, backdrop and Escape dismissal, focus management and header/footer slots."
---
# UDialog Dialog

- Package: `@uilo/kit-dialog`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/dialog
- Category: Overlay

Modal dialog with sizes, backdrop and Escape dismissal, focus management and header/footer slots.

## Install

```bash
pnpm add @uilo/kit-dialog
```

## Usage

```ts
import { UDialog } from '@uilo/kit-dialog';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog } from '@uilo/kit-dialog';

const open = ref(false);
</script>

<template>
  <div class="dialog-basic">
    <UButton variant="primary" @click="open = true">Install app</UButton>
    <UDialog v-model:open="open" title="Install app" label="Install app" size="sm">
      <div class="app-card">
        <span class="app-card__mark" aria-hidden="true">UL</span>
        <div class="app-card__info">
          <p class="app-card__name">Uilo Launcher add-on</p>
          <p class="app-card__meta">v0.2.0 · 24.6 MB · Official marketplace</p>
        </div>
      </div>
      <dl class="detail-list">
        <div>
          <dt>Location</dt>
          <dd>Current user directory</dd>
        </div>
        <div>
          <dt>Permissions</dt>
          <dd>Read app list</dd>
        </div>
        <div>
          <dt>Auto update</dt>
          <dd>Stable releases only</dd>
        </div>
      </dl>
      <p class="notice">
        Keep the network connected during install, then launch it from the app list.
      </p>
      <template #footer>
        <UButton variant="secondary" @click="open = false">Cancel</UButton>
        <UButton variant="primary" @click="open = false">Install</UButton>
      </template>
    </UDialog>
  </div>
</template>

<style scoped>
.dialog-basic {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-3);
}

.app-card {
  display: flex;
  gap: var(--uilo-space-3);
  align-items: center;
}

.app-card__mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-40);
  height: var(--uilo-size-40);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}

.app-card__info {
  display: grid;
  gap: var(--uilo-space-1);
}

.app-card__name {
  margin: 0;
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.app-card__meta {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.detail-list {
  display: grid;
  gap: var(--uilo-space-2);
  margin: 0;
}

.detail-list div {
  display: flex;
  justify-content: space-between;
  gap: var(--uilo-space-4);
}

.detail-list dt {
  color: var(--uilo-color-text-muted);
}

.detail-list dd {
  margin: 0;
  color: var(--uilo-color-text-primary);
}

.notice {
  margin: 0;
  padding: var(--uilo-space-3);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-body);
}
</style>
```

### Backdrop and close control

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog, type DialogExpose } from '@uilo/kit-dialog';

const locked = ref(false);
const guardOpen = ref(false);
const allowClose = ref(false);
const noCloseOpen = ref(false);
const headerOpen = ref(false);
const dialog = ref<DialogExpose | null>(null);
const beforeClose = (): boolean => allowClose.value;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Backdrop and Escape</h3>
      <UButton @click="locked = true">Open dialog</UButton>
      <UDialog
        v-model:open="locked"
        append-to="body"
        title="Advanced settings"
        size="sm"
        :close-on-backdrop="false"
        :close-on-escape="false"
        :lock-scroll="true"
        :trap-focus="true"
      >
        <p class="demo-note">Clicking the backdrop or pressing Escape keeps it open.</p>
        <template #footer>
          <UButton variant="secondary" @click="locked = false">Close</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Guarded close</h3>
      <UButton @click="guardOpen = true">Open dialog</UButton>
      <UDialog
        ref="dialog"
        v-model:open="guardOpen"
        title="Confirm leaving"
        size="sm"
        :before-close="beforeClose"
      >
        <p class="demo-note">
          While blocked, the backdrop, Escape and close button all keep it open.
        </p>
        <UButton size="sm" variant="secondary" @click="allowClose = !allowClose">
          Allow closing: {{ allowClose ? 'yes' : 'no' }}
        </UButton>
        <template #footer>
          <UButton size="sm" @click="dialog?.requestClose()">Request close</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">No close button</h3>
      <UButton @click="noCloseOpen = true">Open dialog</UButton>
      <UDialog v-model:open="noCloseOpen" title="Terms update" size="sm" :closable="false">
        <p class="demo-note">The header hides the close button; actions live in the footer.</p>
        <template #footer>
          <UButton variant="secondary" @click="noCloseOpen = false">Later</UButton>
          <UButton variant="primary" @click="noCloseOpen = false">Agree</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom header</h3>
      <UButton @click="headerOpen = true">Open dialog</UButton>
      <UDialog v-model:open="headerOpen" label="Publish a new release" size="sm">
        <template #header>
          <div class="dialog-head">
            <strong>Publish a new release</strong>
            <span>v0.2.0 · pending review</span>
          </div>
        </template>
        <p class="demo-note">The header comes from the slot; the close button stays built in.</p>
        <template #footer>
          <UButton variant="secondary" @click="headerOpen = false">Cancel</UButton>
          <UButton variant="primary" @click="headerOpen = false">Submit</UButton>
        </template>
      </UDialog>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.dialog-head {
  display: grid;
  gap: var(--uilo-space-1);
}

.dialog-head span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### Function call

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { openDialog } from '@uilo/kit-dialog';

const result = ref('');

const open = (): void => {
  openDialog({
    message: 'Deleting removes build artifacts and history for this project permanently.',
    props: { title: 'Delete project', label: 'Delete project', size: 'sm' },
    showCancel: true,
    showConfirm: true,
    confirmText: 'Delete',
    cancelText: 'Cancel',
    onConfirm: () => (result.value = 'Project deleted'),
    onCancel: () => (result.value = 'Cancelled'),
  });
};
</script>

<template>
  <div class="dialog-function">
    <UButton variant="danger" @click="open">Delete project</UButton>
    <p v-if="result" class="dialog-function__result">{{ result }}</p>
  </div>
</template>

<style scoped>
.dialog-function {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.dialog-function__result {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### Inner popup

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog, type DialogExpose } from '@uilo/kit-dialog';

const open = ref(false);
const dialog = ref<DialogExpose | null>(null);
const lastEvent = ref('');
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Wide dialog and inner events</h3>
      <UButton variant="primary" @click="open = true">Open wide dialog</UButton>
      <UDialog
        ref="dialog"
        v-model:open="open"
        title="Project settings"
        label="Project settings"
        :sub-components="{
          popup: {
            props: { width: 640 },
            events: {
              opened: () => (lastEvent = 'opened'),
              closed: () => (lastEvent = 'closed'),
            },
          },
        }"
      >
        <dl class="settings-grid">
          <div>
            <dt>Project</dt>
            <dd>uilo-stack</dd>
          </div>
          <div>
            <dt>Visibility</dt>
            <dd>Private</dd>
          </div>
          <div>
            <dt>Default branch</dt>
            <dd>main</dd>
          </div>
          <div>
            <dt>Build cache</dt>
            <dd>Enabled</dd>
          </div>
        </dl>
        <p class="demo-note">
          The inner popup is 640px wide and its open/close events run through subComponents.
        </p>
        <template #footer>
          <UButton variant="secondary" @click="dialog?.requestClose()">Cancel</UButton>
          <UButton variant="primary" @click="dialog?.requestClose()">Save</UButton>
        </template>
      </UDialog>
      <p v-if="lastEvent" class="demo-hint">Inner event: {{ lastEvent }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Inline preview</h3>
      <div class="inline-frame">
        <UDialog inline title="Inline dialog" size="sm">
          <p class="demo-note">Rendered in the document flow without mask or stacking.</p>
        </UDialog>
      </div>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.settings-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--uilo-space-3) var(--uilo-space-6);
  margin: 0;
}

.settings-grid dt {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.settings-grid dd {
  margin: var(--uilo-space-1) 0 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.inline-frame {
  width: min(100%, var(--uilo-size-320));
  max-width: 100%;
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop               | Type                                | Default | Description                                              |
| ------------------ | ----------------------------------- | ------- | -------------------------------------------------------- |
| `open`             | `boolean`                           | `—`     | Whether the dialog is open.                              |
| `appendTo?`        | `OverlayTarget`                     | `—`     | Mount target; defaults to the global overlay container.  |
| `title?`           | `string`                            | `''`    | Dialog title.                                            |
| `label?`           | `string`                            | `''`    | Accessible name when no title is provided.               |
| `size?`            | `'sm' \| 'md' \| 'lg'`              | `—`     | Panel size; falls back to the global config, then md.    |
| `width?`           | `number \| string`                  | `—`     | Panel width overriding the preset; numbers are pixels.   |
| `closeOnBackdrop?` | `boolean`                           | `true`  | Close when the backdrop is clicked.                      |
| `closeOnEscape?`   | `boolean`                           | `true`  | Close on Escape.                                         |
| `closable?`        | `boolean`                           | `true`  | Show the close button in the header.                     |
| `lockScroll?`      | `boolean`                           | `true`  | Lock page scroll while open.                             |
| `trapFocus?`       | `boolean`                           | `true`  | Trap focus inside the dialog.                            |
| `beforeClose?`     | `() => boolean \| Promise<boolean>` | `—`     | Intercept closing; return false to keep it open.         |
| `inline?`          | `boolean`                           | `false` | Render inline in the document flow for docs or previews. |
| `subComponents?`   | `SubComponents`                     | `{}`    | Subcomponent configuration.                              |

### Events

| Event         | Payload           | Description                         |
| ------------- | ----------------- | ----------------------------------- |
| `update:open` | `[open: boolean]` | Requested open state change.        |
| `close`       | `[]`              | Emitted when the dialog closes.     |
| `closed`      | `[]`              | Emitted after the leave transition. |

### Exposed API

| Method          | Type                             | Description |
| --------------- | -------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`            | —           |
| `subComponents` | `{ popup: PopupExpose \| null }` | —           |
| `requestClose`  | `() => void`                     | —           |

### Slots

| Slot      | Payload | Description     |
| --------- | ------- | --------------- |
| `header`  | —       | Custom header.  |
| `default` | —       | Body content.   |
| `footer`  | —       | Footer actions. |

### Type definitions

#### `OverlayTarget`

Overlay target: element, selector, or null for the default overlay container.

```ts
HTMLElement | string | null | undefined;
```

#### `SubComponents`

Internal component configuration.

| Field    | Type              | Default | Description     |
| -------- | ----------------- | ------- | --------------- |
| `popup?` | `DialogPopupPart` | `—`     | Internal popup. |

#### `DialogPopupPart`

Internal popup configuration.

| Field     | Type                        | Default | Description   |
| --------- | --------------------------- | ------- | ------------- |
| `props?`  | `Partial<PopupProps>`       | `—`     | Popup props.  |
| `events?` | `EventHandlers<PopupEmits>` | `—`     | Popup events. |

#### `EventHandlers`

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```

#### `DialogMessage`

```ts
string | (() => VNodeChild);
```

#### `DialogOptions`

| Field          | Type                                              | Default | Description |
| -------------- | ------------------------------------------------- | ------- | ----------- |
| `message?`     | `DialogMessage`                                   | `—`     | —           |
| `props?`       | `Partial<Props>`                                  | `—`     | —           |
| `events?`      | `Record<string, (...args: unknown[]) => void>`    | `—`     | —           |
| `slots?`       | `Record<string, (...args: unknown[]) => unknown>` | `—`     | —           |
| `appendTo?`    | `OverlayTarget`                                   | `—`     | —           |
| `confirmText?` | `string`                                          | `—`     | —           |
| `cancelText?`  | `string`                                          | `—`     | —           |
| `showConfirm?` | `boolean`                                         | `—`     | —           |
| `showCancel?`  | `boolean`                                         | `—`     | —           |
| `onConfirm?`   | `() => void`                                      | `—`     | —           |
| `onCancel?`    | `() => void`                                      | `—`     | —           |
| `onClose?`     | `() => void`                                      | `—`     | —           |

### Functions

#### `openDialog`

```ts
openDialog(options?: DialogOptions | string): ImperativeHandle<Record<string, unknown>>
```

| Parameter  | Type                      | Default | Description |
| ---------- | ------------------------- | ------- | ----------- |
| `options?` | `DialogOptions \| string` | —       | —           |

**Returns**: `ImperativeHandle<Record<string, unknown>>`

#### `alert`

```ts
alert(options?: DialogOptions | string): Promise<void>
```

| Parameter  | Type                      | Default | Description |
| ---------- | ------------------------- | ------- | ----------- |
| `options?` | `DialogOptions \| string` | `{}`    | —           |

**Returns**: `Promise<void>`

#### `confirm`

```ts
confirm(options?: DialogOptions | string): Promise<boolean>
```

| Parameter  | Type                      | Default | Description |
| ---------- | ------------------------- | ------- | ----------- |
| `options?` | `DialogOptions \| string` | `{}`    | —           |

**Returns**: `Promise<boolean>`
