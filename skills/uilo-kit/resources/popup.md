---
name: uilo-kit-popup
description: "Popup primitive for mask, placement, transition, scroll lock and focus."
---
# UPopup Popup

- Package: `@uilo/kit-popup`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/popup
- Category: Overlay

Popup primitive for mask, placement, transition, scroll lock and focus.

## Install

```bash
pnpm add @uilo/kit-popup
```

## Usage

```ts
import { UPopup } from '@uilo/kit-popup';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const open = ref(false);
</script>

<template>
  <UButton @click="open = true">Open popup</UButton>
  <UPopup :open="open" label="Example popup" @update:open="open = $event">
    <div class="popup-body">
      <h3 class="popup-title">Popup title</h3>
      <p class="popup-text">
        Backdrop, Escape, focus and scroll lock are handled by the primitive.
      </p>
      <div class="popup-actions">
        <UButton size="sm" @click="open = false">Close</UButton>
      </div>
    </div>
  </UPopup>
</template>

<style scoped>
.popup-body {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-4);
}

.popup-title {
  margin: 0;
  font-size: var(--uilo-font-size-16);
}

.popup-text {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.popup-actions {
  display: flex;
  justify-content: flex-end;
}
</style>
```

### Sizes and content

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const open = ref(false);
const beforeClose = (): boolean => true;
</script>

<template>
  <div class="popup-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic popup</h3>
      <UButton variant="primary" @click="open = true">Open popup</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Small size</h3>
      <UPopup
        v-model:open="open"
        append-to="body"
        position="center"
        z-index="var(--uilo-z-modal)"
        :panel-style="{ borderRadius: 'var(--uilo-radius-lg)' }"
        width="360px"
        role="dialog"
        aria-live="polite"
        labelledby="popup-features-title"
        :close-on-backdrop="false"
        :lock-scroll="true"
        :mask="true"
        panel-class="popup-panel"
        :trap-focus="true"
        :close-on-escape="true"
        :before-close="beforeClose"
      >
        <h2 id="popup-features-title">Popup title</h2>
        <p>Custom width, role and accessibility attributes.</p>
        <UButton size="sm" @click="open = false">Close</UButton>
      </UPopup>
    </section>
  </div>
</template>

<style scoped>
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

### Placements

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup, type PopupPosition } from '@uilo/kit-popup';

const positions: { value: PopupPosition; label: string }[] = [
  { value: 'center', label: 'Center' },
  { value: 'top', label: 'Top' },
  { value: 'bottom', label: 'Bottom' },
  { value: 'left', label: 'Left' },
  { value: 'right', label: 'Right' },
];
const position = ref<PopupPosition>('center');
const open = ref(false);

const show = (value: PopupPosition): void => {
  position.value = value;
  open.value = true;
};
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">Positions</h3>
    <p class="demo-item__desc">Pick a position to open the popup and verify each placement.</p>
    <div class="example-row">
      <UButton
        v-for="item in positions"
        :key="item.value"
        size="sm"
        variant="secondary"
        @click="show(item.value)"
      >
        {{ item.label }}
      </UButton>
    </div>
    <UPopup
      :open="open"
      :position="position"
      size="sm"
      label="Position example"
      @update:open="open = $event"
    >
      <div class="popup-body">
        <strong>Current: {{ position }}</strong>
        <UButton size="sm" @click="open = false">Close</UButton>
      </div>
    </UPopup>
  </section>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.popup-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-4);
  padding: var(--uilo-space-4);
  font-size: var(--uilo-font-size-13);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__desc {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Stacked dialogs

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const first = ref(false);
const second = ref(false);
</script>

<template>
  <UButton @click="first = true">Open first layer</UButton>
  <UPopup v-model:open="first" position="center" size="sm" label="First dialog">
    <div class="stack-body">
      <h3 class="stack-title">First dialog</h3>
      <p class="stack-text">Opening the second layer should cover this panel with its mask.</p>
      <div class="stack-actions">
        <UButton size="sm" variant="primary" @click="second = true">Open second layer</UButton>
        <UButton size="sm" @click="first = false">Close</UButton>
      </div>
    </div>
  </UPopup>
  <UPopup v-model:open="second" position="center" size="sm" label="Second dialog">
    <div class="stack-body">
      <h3 class="stack-title">Second dialog</h3>
      <p class="stack-text">Its mask covers the first layer; closing returns to it.</p>
      <div class="stack-actions">
        <UButton size="sm" variant="primary" @click="second = false">Close second layer</UButton>
      </div>
    </div>
  </UPopup>
</template>

<style scoped>
.stack-body {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-4);
}

.stack-title {
  margin: 0;
  font-size: var(--uilo-font-size-16);
}

.stack-text {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.stack-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
```

## API

### Props

| Prop               | Type                                                                   | Default    | Description                                                                  |
| ------------------ | ---------------------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------- |
| `open`             | `boolean`                                                              | `—`        | Whether the popup is open.                                                   |
| `appendTo?`        | `OverlayTarget \| undefined`                                           | `—`        | Mount target; defaults to the global overlay container.                      |
| `position?`        | `PopupPosition \| undefined`                                           | `'center'` | Panel placement.                                                             |
| `size?`            | `PopupSize \| undefined`                                               | `'md'`     | Panel size; auto fits the content; falls back to the global config, then md. |
| `width?`           | `string \| number \| undefined`                                        | `—`        | Panel width overriding the preset; numbers are pixels.                       |
| `height?`          | `string \| number \| undefined`                                        | `—`        | Panel height for top and bottom placements; numbers are pixels.              |
| `mask?`            | `boolean \| undefined`                                                 | `true`     | Render the backdrop.                                                         |
| `closeOnBackdrop?` | `boolean \| undefined`                                                 | `true`     | Close when the backdrop is clicked.                                          |
| `closeOnEscape?`   | `boolean \| undefined`                                                 | `true`     | Close on Escape.                                                             |
| `lockScroll?`      | `boolean \| undefined`                                                 | `true`     | Lock page scroll while open.                                                 |
| `trapFocus?`       | `boolean \| undefined`                                                 | `true`     | Trap focus inside the panel and restore it on close.                         |
| `initialFocus?`    | `'first' \| 'panel' \| undefined`                                      | `'first'`  | —                                                                            |
| `beforeClose?`     | `(() => boolean \| Promise<boolean>) \| undefined`                     | `—`        | Intercept closing; return false to keep it open.                             |
| `inline?`          | `boolean \| undefined`                                                 | `false`    | Render inline in the document flow for docs or previews.                     |
| `label?`           | `string \| undefined`                                                  | `—`        | Accessible name for the panel.                                               |
| `labelledby?`      | `string \| undefined`                                                  | `—`        | Accessible name via a title element id.                                      |
| `describedby?`     | `string \| undefined`                                                  | `—`        | Accessible description via an element id.                                    |
| `ariaAtomic?`      | `boolean \| undefined`                                                 | `false`    | Whether to announce the live region atomically.                              |
| `role?`            | `'dialog' \| 'alertdialog' \| 'status' \| 'presentation' \| undefined` | `'dialog'` | Panel semantics.                                                             |
| `ariaLive?`        | `'off' \| 'polite' \| 'assertive' \| undefined`                        | `'off'`    | Live region type.                                                            |
| `flush?`           | `boolean \| undefined`                                                 | `false`    | Attach to the viewport edge: drop root padding and panel radius.             |
| `panelClass?`      | `string \| undefined`                                                  | `—`        | Extra class for the panel.                                                   |
| `panelStyle?`      | `Record<string, string \| number> \| undefined`                        | `—`        | Extra inline style for the panel.                                            |
| `zIndex?`          | `number \| string \| undefined`                                        | `—`        | Root z-index; defaults to `--uilo-z-modal`.                                  |

### Events

| Event         | Payload           | Description                                  |
| ------------- | ----------------- | -------------------------------------------- |
| `update:open` | `[open: boolean]` | Requested open state change.                 |
| `close`       | `[]`              | Close requested before the leave transition. |
| `opened`      | `[]`              | Enter transition finished.                   |
| `closed`      | `[]`              | Leave transition finished.                   |

### Exposed API

| Method         | Type                  | Description |
| -------------- | --------------------- | ----------- |
| `root`         | `HTMLElement \| null` | —           |
| `panel`        | `HTMLElement \| null` | —           |
| `requestClose` | `() => void`          | —           |

### Slots

| Slot      | Payload | Description    |
| --------- | ------- | -------------- |
| `default` | —       | Panel content. |

### Type definitions

#### `OverlayTarget`

Overlay target: element, selector, or null for the default overlay container.

```ts
HTMLElement | string | null | undefined;
```

#### `PopupPosition`

Popup placement.

```ts
'center' | 'top' | 'bottom' | 'left' | 'right';
```

#### `PopupSize`

Popup panel size.

```ts
'sm' | 'md' | 'lg' | 'auto';
```
