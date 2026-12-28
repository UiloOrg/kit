---
name: uilo-kit-drawer
description: "Panel sliding from any edge with custom sizes, modal toggle, header control, guarded close and full open/close events; mobile action sheets are a bottom drawer with a clickable list."
---
# UDrawer Drawer

- Package: `@uilo/kit-drawer`
- Since: 1.0.1
- Docs: https://uiloorg.github.io/kit/components/drawer
- Category: Overlay

Panel sliding from any edge with custom sizes, modal toggle, header control, guarded close and full open/close events; mobile action sheets are a bottom drawer with a clickable list.

## Install

```bash
pnpm add @uilo/kit-drawer
```

## Usage

```ts
import { UDrawer } from '@uilo/kit-drawer';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
</script>

<template>
  <UButton @click="open = true">View details</UButton>
  <UDrawer v-model:open="open" title="App details" label="App details" size="sm">
    <dl class="drawer-detail">
      <div>
        <dt>Version</dt>
        <dd>0.1.0</dd>
      </div>
      <div>
        <dt>Location</dt>
        <dd>Current user directory</dd>
      </div>
    </dl>
    <template #footer>
      <UButton size="sm" @click="open = false">Close</UButton>
    </template>
  </UDrawer>
</template>

<style scoped>
.drawer-detail {
  display: grid;
  gap: var(--uilo-space-3);
  margin: 0;
}

.drawer-detail div {
  display: flex;
  justify-content: space-between;
  gap: var(--uilo-space-4);
}

.drawer-detail dt {
  color: var(--uilo-color-text-muted);
}

.drawer-detail dd {
  margin: 0;
  color: var(--uilo-color-text-primary);
}
</style>
```

### Four directions

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer, type DrawerSide } from '@uilo/kit-drawer';

const open = ref(false);
const side = ref<DrawerSide>('right');
const labels: Record<DrawerSide, string> = {
  left: 'Left',
  right: 'Right',
  top: 'Top',
  bottom: 'Bottom',
};

const openFrom = (value: DrawerSide): void => {
  side.value = value;
  open.value = true;
};
</script>

<template>
  <div class="example-stack">
    <UButton v-for="(label, value) in labels" :key="value" @click="openFrom(value)">
      {{ label }}
    </UButton>
    <UDrawer v-model:open="open" :side="side" :title="`${labels[side]} drawer`" size="sm">
      <p class="demo-note">Slides in from the {{ labels[side].toLowerCase() }} side.</p>
    </UDrawer>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### Sizes and custom dimensions

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

type SizeValue = 'sm' | 'md' | 'lg' | number | string;

const open = ref(false);
const size = ref<SizeValue>('md');
const options: { label: string; value: SizeValue }[] = [
  { label: 'sm', value: 'sm' },
  { label: 'md', value: 'md' },
  { label: 'lg', value: 'lg' },
  { label: '480px', value: 480 },
  { label: '40%', value: '40%' },
];

const openWith = (value: SizeValue): void => {
  size.value = value;
  open.value = true;
};
</script>

<template>
  <div class="example-stack">
    <UButton v-for="option in options" :key="String(option.value)" @click="openWith(option.value)">
      {{ option.label }}
    </UButton>
    <UDrawer v-model:open="open" :size="size" :title="`Size: ${String(size)}`" side="right">
      <p class="demo-note">Side drawers size the width, top and bottom drawers size the height.</p>
    </UDrawer>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### Modal and close control

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer, type DrawerExpose } from '@uilo/kit-drawer';

const modalOpen = ref(false);
const guardOpen = ref(false);
const focusOpen = ref(false);
const allowClose = ref(false);
const drawer = ref<DrawerExpose | null>(null);
const beforeClose = (): boolean => allowClose.value;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Non-modal drawer</h3>
      <UButton @click="modalOpen = true">Open drawer</UButton>
      <UDrawer
        v-model:open="modalOpen"
        title="Non-modal"
        size="sm"
        :modal="false"
        :lock-scroll="false"
        :close-on-backdrop="false"
      >
        <p class="demo-note">No mask and no scroll lock, so the page stays interactive.</p>
        <UButton size="sm" @click="modalOpen = false">Close</UButton>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Guarded close</h3>
      <UButton @click="guardOpen = true">Open drawer</UButton>
      <UDrawer
        ref="drawer"
        v-model:open="guardOpen"
        title="Guarded close"
        size="sm"
        :before-close="beforeClose"
      >
        <p class="demo-note">
          While blocked, the mask, Escape and the close button all keep the drawer open.
        </p>
        <UButton size="sm" variant="secondary" @click="allowClose = !allowClose">
          Allow closing: {{ allowClose ? 'yes' : 'no' }}
        </UButton>
        <template #footer>
          <UButton size="sm" @click="drawer?.requestClose()">Request close</UButton>
        </template>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Explicit mount and focus</h3>
      <UButton @click="focusOpen = true">Open drawer</UButton>
      <UDrawer
        v-model:open="focusOpen"
        title="Mount and focus"
        size="sm"
        append-to="body"
        :lock-scroll="true"
        :trap-focus="true"
        :close-on-backdrop="true"
        :close-on-escape="true"
      >
        <p class="demo-note">Mounted on body with scroll lock and focus trapped inside.</p>
      </UDrawer>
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

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### Custom content and inline

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
const bare = ref(false);
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Custom header and footer</h3>
      <UButton @click="open = true">Open drawer</UButton>
      <UDrawer v-model:open="open" :closable="false" label="Publish settings drawer" size="sm">
        <template #header>
          <div class="custom-head">
            <strong>Publish settings</strong>
            <span>App #1024</span>
          </div>
        </template>
        <p class="demo-note">
          Header and footer come entirely from slots; the close button is off.
        </p>
        <template #footer>
          <UButton variant="secondary" size="sm" @click="open = false">Cancel</UButton>
          <UButton size="sm" @click="open = false">Save</UButton>
        </template>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Header hidden</h3>
      <UButton @click="bare = true">Open drawer</UButton>
      <UDrawer
        v-model:open="bare"
        :with-header="false"
        label="Drawer without header"
        :z-index="3200"
        size="sm"
      >
        <p class="demo-note">
          Use label for the accessible name and provide your own close action.
        </p>
        <UButton size="sm" @click="bare = false">Close</UButton>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Inline preview</h3>
      <div class="inline-frame">
        <UDrawer inline title="Inline drawer" size="sm">
          <p class="demo-note">Rendered in the document flow without mask or stacking.</p>
        </UDrawer>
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

.custom-head {
  display: grid;
  gap: var(--uilo-space-1);
}

.custom-head span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.inline-frame {
  width: calc(260 * var(--uilo-unit));
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### Open and close events

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
const events = ref<string[]>([]);

const record = (name: string): void => {
  events.value = [...events.value, name];
};
</script>

<template>
  <div class="event-demo">
    <UButton @click="open = true">Open drawer</UButton>
    <UDrawer
      v-model:open="open"
      title="Event log"
      size="sm"
      @open="record('open')"
      @opened="record('opened')"
      @close="record('close')"
      @closed="record('closed')"
    >
      <p class="demo-note">Opening and closing emit open → opened, then close → closed.</p>
      <template #footer>
        <UButton size="sm" @click="open = false">Close</UButton>
      </template>
    </UDrawer>
    <div class="event-demo__log">
      <span v-for="(name, index) in events" :key="`${name}-${index}`" class="event-demo__item">
        {{ name }}
      </span>
      <UButton v-if="events.length" size="sm" variant="ghost" @click="events = []">Clear</UButton>
    </div>
  </div>
</template>

<style scoped>
.event-demo {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.event-demo__log {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
  align-items: center;
}

.event-demo__item {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### Mobile action panel

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
const selected = ref('');
const actions = [
  { key: 'camera', label: 'Take photo' },
  { key: 'album', label: 'Choose from library' },
  { key: 'file', label: 'Browse files' },
];

const pick = (label: string): void => {
  selected.value = label;
  open.value = false;
};
</script>

<template>
  <div class="action-demo">
    <UButton @click="open = true">Choose upload source</UButton>
    <span v-if="selected" class="action-demo__result">Selected: {{ selected }}</span>
    <UDrawer
      v-model:open="open"
      side="bottom"
      size="auto"
      :with-header="false"
      :closable="false"
      label="Upload image"
    >
      <div class="action-panel">
        <p class="action-panel__title">Upload image</p>
        <UButton
          v-for="action in actions"
          :key="action.key"
          variant="ghost"
          class="action-panel__item"
          @click="pick(action.label)"
        >
          {{ action.label }}
        </UButton>
        <UButton variant="secondary" class="action-panel__cancel" @click="open = false">
          Cancel
        </UButton>
      </div>
    </UDrawer>
  </div>
</template>

<style scoped>
.action-demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
}

.action-demo__result {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.action-panel {
  display: grid;
  gap: var(--uilo-space-2);
}

.action-panel__title {
  margin: 0 0 var(--uilo-space-1);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  text-align: center;
}

.action-panel__item {
  justify-content: center;
}

.action-panel__cancel {
  margin-top: var(--uilo-space-2);
}
</style>
```

### Inner popup config

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer, type DrawerExpose } from '@uilo/kit-drawer';

const open = ref(false);
const drawer = ref<DrawerExpose | null>(null);
const closed = ref(false);
</script>

<template>
  <div class="drawer-sub">
    <UButton @click="open = true">Open drawer</UButton>
    <UDrawer
      ref="drawer"
      v-model:open="open"
      title="Inner popup config"
      :sub-components="{
        popup: {
          props: { panelClass: 'drawer-sub-panel' },
          events: { closed: () => (closed = true) },
        },
      }"
    >
      <template #footer>
        <UButton @click="drawer?.subComponents.popup?.requestClose()">Request close</UButton>
      </template>
    </UDrawer>
    <p v-if="closed" class="drawer-sub__hint">Inner closed event fired</p>
  </div>
</template>

<style scoped>
.drawer-sub {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.drawer-sub__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## Mobile

Mobile picker panels use `UDrawerMobile`. It is based on `UDrawer`, always appears from the bottom, defaults to content height and never exceeds the viewport, and keeps the mask, scroll lock, focus trap, and safe area. The close button is hidden and the body is flush by default; pass `closable` and `padded` explicitly when needed. Use the docs site responsive preview for the mobile result; no separate example is provided.

### Defaults

`UDrawerMobile` uses its own namespace and does not affect `UDrawer`:

```ts
createUiloConfig({
  componentsDefault: {
    UDrawerMobile: {
      props: {
        size: 'min(85dvh, 720px)',
        closable: true,
      },
    },
  },
});
```

`componentsDefault.UDrawer` only applies to `UDrawer` and never changes `UDrawerMobile`.

### Panel mode

Picker components resolve `mobileMode` through `useMobileDrawer`:

- `auto`: coarse pointers use the mobile drawer, others use the anchored overlay.
- `popover`: force the anchored overlay.
- `sheet`: force the mobile drawer.

### Shared mode

All picker components share `componentsDefault.UPicker.props.mobileMode`; an explicit component `mobileMode` wins:

```ts
createUiloConfig({
  componentsDefault: {
    UPicker: { props: { mobileMode: 'sheet' } },
  },
});
```

### Footer actions

Use `UDrawerActions` for every mobile picker footer. Pass text, confirm visibility, and disabled state only; do not hand-roll buttons:

```html
<UDrawerMobile v-bind="drawerProps">
  <PanelContent />
  <template #footer>
    <UDrawerActions
      show-confirm
      :confirm-disabled="!canConfirm"
      @cancel="close"
      @confirm="confirm"
    />
  </template>
</UDrawerMobile>
```

## API

### Props

| Prop               | Type      | Default | Description |
| ------------------ | --------- | ------- | ----------- |
| `cancelText?`      | `string`  | `''`    | —           |
| `confirmText?`     | `string`  | `''`    | —           |
| `showConfirm?`     | `boolean` | `false` | —           |
| `confirmDisabled?` | `boolean` | `false` | —           |
| `cancelDisabled?`  | `boolean` | `false` | —           |

### Events

| Event     | Payload | Description |
| --------- | ------- | ----------- |
| `cancel`  | `[]`    | —           |
| `confirm` | `[]`    | —           |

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

#### `MobileDrawerMode`

```ts
MobileMode;
```

#### `UseMobileDrawerOptions`

Options for `useMobileDrawer`.

| Field   | Type                                  | Default | Description                                                                          |
| ------- | ------------------------------------- | ------- | ------------------------------------------------------------------------------------ |
| `open?` | `() => boolean`                       | `—`     | Whether the panel is open.                                                           |
| `mode?` | `() => MobileDrawerMode \| undefined` | `—`     | Panel mode; falls back to `componentsDefault.UPicker.props.mobileMode`, then `auto`. |

### Functions

#### `useMobileDrawer`

```ts
useMobileDrawer(options?: UseMobileDrawerOptions)
```

Resolve the mobile panel surface. The drawer defaults and global config live in `UDrawerMobile`.

| Parameter  | Type                     | Default | Description |
| ---------- | ------------------------ | ------- | ----------- |
| `options?` | `UseMobileDrawerOptions` | `{}`    | —           |

**Returns**: `void`
