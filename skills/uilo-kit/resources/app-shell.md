---
name: uilo-kit-app-shell
description: "Page-level skeleton composed of header, aside, main and footer; stacks vertically when a header or footer is present, otherwise lays out horizontally."
---
# UAppShell App shell

- Package: `@uilo/kit-app-shell`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/app-shell
- Category: Layout

Page-level skeleton composed of header, aside, main and footer; stacks vertically when a header or footer is present, otherwise lays out horizontally.

## Install

```bash
pnpm add @uilo/kit-app-shell
```

## Usage

```ts
import { UAppShell } from '@uilo/kit-app-shell';
```

## Examples

### Basic app shell

```vue
<script setup lang="ts">
import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">Header</UAppHeader>
    <UAppShell>
      <UAppAside class="shell__aside" width="min(160px, 45%)">Aside</UAppAside>
      <UAppMain class="shell__main">Main</UAppMain>
    </UAppShell>
    <UAppFooter class="shell__footer">Footer</UAppFooter>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: var(--uilo-size-280);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.shell__header,
.shell__footer,
.shell__aside {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### Explicit direction

```vue
<script setup lang="ts">
import { UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <div class="direction-demo">
    <div class="direction-demo__item">
      <span class="direction-demo__label">Force horizontal</span>
      <UAppShell direction="horizontal" class="direction-demo__shell">
        <UAppHeader class="direction-demo__header" height="100%">Header</UAppHeader>
        <UAppMain class="direction-demo__main">Main</UAppMain>
      </UAppShell>
    </div>
    <div class="direction-demo__item">
      <span class="direction-demo__label">Force vertical</span>
      <UAppShell direction="vertical" class="direction-demo__shell">
        <UAppHeader class="direction-demo__header">Header</UAppHeader>
        <UAppMain class="direction-demo__main">Main</UAppMain>
      </UAppShell>
    </div>
  </div>
</template>

<style scoped>
.direction-demo {
  display: flex;
  gap: var(--uilo-space-4);
}

.direction-demo__item {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.direction-demo__label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.direction-demo__shell {
  height: calc(180 * var(--uilo-unit));
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.direction-demo__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.direction-demo__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### Collapsible sidebar with icon menu

```vue
<script setup lang="ts">
import { UMenu, type MenuItem } from '@uilo/kit-menu';
import { computed, ref } from 'vue';

import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';

const items: MenuItem[] = [
  { key: 'dashboard', label: 'Dashboard', icon: 'grid' },
  { key: 'orders', label: 'Orders', icon: 'list' },
  { key: 'settings', label: 'Settings', icon: 'settings' },
];
const active = ref('dashboard');
const collapsed = ref(false);
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">Console</UAppHeader>
    <UAppShell>
      <UAppAside
        v-model:collapsed="collapsed"
        class="shell__aside"
        width="min(180px, 45%)"
        collapsible
        toggle-placement="edge"
        label="Sidebar"
        toggle-label="Collapse sidebar"
      >
        <template #header>Uilo</template>
        <UMenu v-model="active" :items="items" :collapsed="collapsed" label="Sidebar navigation" />
      </UAppAside>
      <UAppMain class="shell__main">Current page: {{ current }}</UAppMain>
    </UAppShell>
    <UAppFooter class="shell__footer">Uilo</UAppFooter>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: calc(340 * var(--uilo-unit));
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.shell__header {
  border-radius: var(--uilo-radius-lg) var(--uilo-radius-lg) 0 0;
}

.shell__footer {
  border-radius: 0 0 var(--uilo-radius-lg) var(--uilo-radius-lg);
}

.shell__header,
.shell__footer {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### Toggle placement

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UAppAside } from '@uilo/kit-app-shell';

const edge = ref(false);
const header = ref(false);
const footer = ref(true);
const manual = ref(false);
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Edge toggle</h3>
      <UAppAside
        v-model:collapsed="edge"
        class="placements__aside"
        width="min(160px, 45%)"
        collapsible
        tag="nav"
        label="Edge toggle aside"
        toggle-label="Collapse aside"
        toggle-placement="edge"
      >
        Aside content
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Header toggle</h3>
      <UAppAside
        v-model:collapsed="header"
        class="placements__aside"
        width="min(160px, 45%)"
        collapsible
        collapsed-width="min(56px, 20%)"
        collapsed-label="S"
        label="Header toggle aside"
        toggle-label="Collapse aside"
        toggle-placement="header"
      >
        <template #header>Uilo</template>
        <template #toggle="{ collapsed }">{{ collapsed ? '»' : '«' }}</template>
        Aside content
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Footer toggle</h3>
      <UAppAside
        v-model:collapsed="footer"
        class="placements__aside"
        width="min(160px, 45%)"
        collapsible
        label="Footer toggle aside"
        toggle-label="Collapse aside"
        toggle-placement="footer"
      >
        <template #icon>★</template>
        Aside content
        <template #footer>Status</template>
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">No built-in toggle</h3>
      <UButton variant="secondary" size="sm" @click="manual = !manual">
        {{ manual ? 'Expand aside' : 'Collapse aside' }}
      </UButton>
      <UAppAside
        v-model:collapsed="manual"
        class="placements__aside"
        width="min(160px, 45%)"
        label="Host-controlled aside"
        toggle-placement="none"
      >
        Aside content
      </UAppAside>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  flex: 1 1 45%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.placements__aside {
  height: calc(140 * var(--uilo-unit));
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  color: var(--uilo-color-text-secondary);
}
</style>
```

## API

### UAppAside

#### Props

| Prop               | Type                      | Default                                   | Description                                            |
| ------------------ | ------------------------- | ----------------------------------------- | ------------------------------------------------------ |
| `width?`           | `string`                  | `'var(--uilo-app-aside-width)'`           | Width as any CSS length.                               |
| `collapsedWidth?`  | `string`                  | `'var(--uilo-app-aside-collapsed-width)'` | Width when collapsed.                                  |
| `collapsed?`       | `boolean`                 | `false`                                   | Whether the aside is collapsed.                        |
| `collapsible?`     | `boolean`                 | `false`                                   | Whether the aside can collapse.                        |
| `toggleLabel?`     | `string`                  | `''`                                      | Accessible name for the toggle button.                 |
| `togglePlacement?` | `AppAsideTogglePlacement` | `'edge'`                                  | Toggle button placement: edge, header, footer or none. |
| `collapsedLabel?`  | `string`                  | `''`                                      | Text glyph shown when collapsed.                       |
| `label?`           | `string`                  | `''`                                      | Accessible name for the aside.                         |
| `mobileMode?`      | `'inline' \| 'overlay'`   | `'inline'`                                | —                                                      |
| `tag?`             | `string`                  | `'aside'`                                 | Root element tag.                                      |

#### Events

| Event              | Payload                | Description |
| ------------------ | ---------------------- | ----------- |
| `update:collapsed` | `[collapsed: boolean]` | —           |

#### Slots

| Slot      | Payload              | Description                                                              |
| --------- | -------------------- | ------------------------------------------------------------------------ |
| `default` | —                    | Children.                                                                |
| `header`  | —                    | —                                                                        |
| `footer`  | —                    | —                                                                        |
| `icon`    | —                    | —                                                                        |
| `toggle`  | `collapsed: boolean` | Custom toggle content; button and aria attributes stay in the component. |

### UAppFooter

#### Props

| Prop      | Type     | Default                           | Description               |
| --------- | -------- | --------------------------------- | ------------------------- |
| `height?` | `string` | `'var(--uilo-app-footer-height)'` | Height as any CSS length. |
| `tag?`    | `string` | `'footer'`                        | Root element tag.         |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### UAppHeader

#### Props

| Prop      | Type     | Default                           | Description               |
| --------- | -------- | --------------------------------- | ------------------------- |
| `height?` | `string` | `'var(--uilo-app-header-height)'` | Height as any CSS length. |
| `tag?`    | `string` | `'header'`                        | Root element tag.         |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### UAppMain

#### Props

| Prop   | Type     | Default  | Description       |
| ------ | -------- | -------- | ----------------- |
| `tag?` | `string` | `'main'` | Root element tag. |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### UAppShell

#### Props

| Prop         | Type                          | Default  | Description                                                                                |
| ------------ | ----------------------------- | -------- | ------------------------------------------------------------------------------------------ |
| `direction?` | `AppShellDirection \| 'auto'` | `'auto'` | Layout direction; auto infers from children.                                               |
| `hasSider?`  | `boolean`                     | `—`      | Whether a sider is present; forces horizontal layout to avoid SSR or dynamic-slot flicker. |
| `tag?`       | `string`                      | `'div'`  | Root element tag.                                                                          |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### Type definitions

#### `AppAsideTogglePlacement`

Toggle button placement.

```ts
'edge' | 'header' | 'footer' | 'none';
```

#### `AppShellDirection`

Skeleton layout direction.

```ts
'horizontal' | 'vertical';
```
