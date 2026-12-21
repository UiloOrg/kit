---
name: uilo-kit-menu
description: "Navigation menu with vertical/horizontal orientation, collapsed icon mode, disabled items and keyboard navigation."
---
# UMenu Menu

- Package: `@uilo/kit-menu`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/menu
- Category: Navigation

Navigation menu with vertical/horizontal orientation, collapsed icon mode, disabled items and keyboard navigation.

## Install

```bash
pnpm add @uilo/kit-menu
```

## Usage

```ts
import { UMenu } from '@uilo/kit-menu';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'overview', label: 'Overview' },
  { key: 'activity', label: 'Activity' },
  { key: 'settings', label: 'Settings' },
];
const active = ref('overview');
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">Workspace</UAppHeader>
    <UAppShell>
      <UAppAside class="layout__aside" width="160px">
        <UMenu v-model="active" :items="items" label="Main navigation" />
      </UAppAside>
      <UAppMain class="layout__main">Current page: {{ current }}</UAppMain>
    </UAppShell>
  </UAppShell>
</template>

<style scoped>
.layout {
  height: var(--uilo-size-220);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.layout__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-right: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### Horizontal orientation

```vue
<script setup lang="ts">
import { UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'overview', label: 'Overview' },
  { key: 'activity', label: 'Activity' },
  { key: 'settings', label: 'Settings' },
];
const active = ref('overview');
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">
      <UMenu v-model="active" :items="items" orientation="horizontal" label="View switch" />
    </UAppHeader>
    <UAppMain class="layout__main">Current view: {{ current }}</UAppMain>
  </UAppShell>
</template>

<style scoped>
.layout {
  height: var(--uilo-size-220);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.layout__header {
  display: flex;
  align-items: center;
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### Disabled items

```vue
<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'profile', label: 'Profile' },
  { key: 'security', label: 'Security' },
  { key: 'billing', label: 'Billing', disabled: true },
  { key: 'team', label: 'Team', disabled: true },
];
const active = ref('profile');
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">Account settings</UAppHeader>
    <UAppShell>
      <UAppAside class="layout__aside" width="180px">
        <UMenu v-model="active" :items="items" label="Account navigation" />
      </UAppAside>
      <UAppMain class="layout__main"
        >Current page: {{ current }} (Billing and Team are unavailable)</UAppMain
      >
    </UAppShell>
  </UAppShell>
</template>

<style scoped>
.layout {
  height: var(--uilo-size-220);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.layout__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-right: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### Controlled with select event

```vue
<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'home', label: 'Home' },
  { key: 'apps', label: 'Apps' },
  { key: 'settings', label: 'Settings' },
];
const active = ref('home');
const lastSelected = ref('Home');

const onSelect = (key: string): void => {
  lastSelected.value = items.find((item) => item.key === key)?.label ?? key;
};
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">Main navigation</UAppHeader>
    <UAppShell>
      <UAppAside class="layout__aside" width="160px">
        <UMenu v-model="active" :items="items" label="Main navigation" @select="onSelect" />
      </UAppAside>
      <UAppMain class="layout__main">Last selected: {{ lastSelected }}</UAppMain>
    </UAppShell>
  </UAppShell>
</template>

<style scoped>
.layout {
  height: var(--uilo-size-220);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.layout__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-right: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### Collapsed icon-only mode

```vue
<script setup lang="ts">
import { UAppAside, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu, type MenuItem } from '@uilo/kit-menu';

const items: MenuItem[] = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'files', label: 'Files', icon: 'folder' },
  { key: 'settings', label: 'Settings', icon: 'settings' },
];
const active = ref('home');
const collapsed = ref(false);
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="menu-collapsed">
    <UAppAside
      v-model:collapsed="collapsed"
      class="menu-collapsed__aside"
      width="160px"
      collapsible
      toggle-placement="header"
      label="Menu layout aside"
      toggle-label="Collapse menu"
    >
      <UMenu v-model="active" :items="items" :collapsed="collapsed" label="Main navigation" />
    </UAppAside>
    <UAppMain class="menu-collapsed__main">Current page: {{ current }}</UAppMain>
  </UAppShell>
</template>

<style scoped>
.menu-collapsed {
  height: calc(200 * var(--uilo-unit));
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.menu-collapsed__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.menu-collapsed__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

## API

### Props

| Prop           | Type              | Default      | Description                   |
| -------------- | ----------------- | ------------ | ----------------------------- |
| `items?`       | `MenuItem[]`      | `[]`         | Menu items.                   |
| `modelValue?`  | `string`          | `''`         | Active key.                   |
| `orientation?` | `MenuOrientation` | `'vertical'` | Orientation.                  |
| `label?`       | `string`          | `''`         | Accessible name.              |
| `collapsed?`   | `boolean`         | `false`      | Collapse into icon-only mode. |

### Events

| Event               | Payload         | Description                           |
| ------------------- | --------------- | ------------------------------------- |
| `update:modelValue` | `[key: string]` | Emitted when the active item changes. |
| `select`            | `[key: string]` | Emitted after selection changes.      |

### Type definitions

#### `MenuItem`

Menu item.

| Field       | Type       | Default | Description                                                                        |
| ----------- | ---------- | ------- | ---------------------------------------------------------------------------------- |
| `key`       | `string`   | `—`     | Unique key.                                                                        |
| `label`     | `string`   | `—`     | Visible text.                                                                      |
| `icon?`     | `IconName` | `—`     | Icon name; collapsed mode renders the icon, or the first character as a text icon. |
| `disabled?` | `boolean`  | `false` | Whether disabled.                                                                  |

#### `MenuOrientation`

Menu direction.

```ts
'vertical' | 'horizontal';
```
