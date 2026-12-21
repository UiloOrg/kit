---
name: uilo-kit-link
description: "Link for plain URLs and in-app routes (via kit-navigation), with active state, navigation guards and custom rendering."
---
# ULink Link

- Package: `@uilo/kit-link`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/link
- Category: Basic

Link for plain URLs and in-app routes (via kit-navigation), with active state, navigation guards and custom rendering.

## Install

```bash
pnpm add @uilo/kit-link
```

## Usage

```ts
import { ULink } from '@uilo/kit-link';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ULink } from '@uilo/kit-link';
</script>

<template>
  <ULink href="https://example.com" target="_blank">Open example site</ULink>
</template>
```

### Underline modes and disabled

```vue
<script setup lang="ts">
import { ULink } from '@uilo/kit-link';
</script>

<template>
  <div class="link-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Semantic colors</h3>
      <div class="link-features__row">
        <ULink href="#link-features" variant="primary">Primary</ULink>
        <ULink href="#link-features" variant="muted">Muted</ULink>
        <ULink href="#link-features" variant="success">Success</ULink>
        <ULink href="#link-features" variant="warning">Warning</ULink>
        <ULink href="#link-features" variant="info">Info</ULink>
        <ULink href="#link-features" variant="danger">Danger</ULink>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">External link</h3>
      <ULink href="https://example.com" target="_blank" rel="noopener" underline>
        External link (underlined)
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Underline modes</h3>
      <div class="link-features__row">
        <ULink href="#link-features" underline="always">Always</ULink>
        <ULink href="#link-features" underline="hover">Hover</ULink>
        <ULink href="#link-features" underline="never">Never</ULink>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <ULink href="#link-features" disabled>Disabled link</ULink>
    </section>
  </div>
</template>

<style scoped>
.link-features {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-4);
}

.link-features__row {
  display: flex;
  flex-wrap: wrap;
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

### In-app routes

```vue
<script setup lang="ts">
import { LOCATION_KEY, createLocation, createRouterStrategy } from '@uilo/kit-navigation';
import { provide } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';

import { ULink } from '@uilo/kit-link';

const Page = { render: () => null };
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: Page },
    { path: '/apps', component: Page },
    { path: '/settings', component: Page },
  ],
});

provide(
  LOCATION_KEY,
  createLocation({ throttle: false, strategies: [createRouterStrategy({ router })] }),
);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic router link</h3>
      <ULink :to="'/apps'">Apps</ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Muted style</h3>
      <ULink :to="'/settings'" variant="muted" underline>Settings</ULink>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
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

### Guard and disabled state

```vue
<script setup lang="ts">
import { LOCATION_KEY, createLocation, createRouterStrategy } from '@uilo/kit-navigation';
import { provide, ref } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';

import { ULink } from '@uilo/kit-link';

const Page = { render: () => null };
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: Page },
    { path: '/apps', component: Page },
  ],
});

provide(
  LOCATION_KEY,
  createLocation({
    throttle: false,
    openExternal: () => undefined,
    strategies: [createRouterStrategy({ router })],
  }),
);

const allowed = ref(false);
const beforeNavigate = (): boolean => allowed.value;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Router Link</h3>
      <ULink :to="'/apps'" :before-navigate="beforeNavigate">
        Guarded (currently {{ allowed ? 'allowed' : 'blocked' }})
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <ULink :to="'/apps'" disabled>Disabled</ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Link</h3>
      <ULink href="https://example.com">External link</ULink>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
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

### Replace, new tab and custom rendering

```vue
<script setup lang="ts">
import { LOCATION_KEY, createLocation, createRouterStrategy } from '@uilo/kit-navigation';
import { provide } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';

import { ULink } from '@uilo/kit-link';

const Page = { render: () => null };
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: Page },
    { path: '/apps', component: Page },
  ],
});

provide(
  LOCATION_KEY,
  createLocation({
    throttle: false,
    openExternal: () => undefined,
    strategies: [createRouterStrategy({ router })],
  }),
);
</script>

<template>
  <div class="link-router-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Router Link</h3>
      <ULink
        to="/"
        replace
        active-class="is-current"
        exact-active-class="is-current-exact"
        aria-current-value="page"
      >
        Home (replace)
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Link</h3>
      <ULink href="https://example.com" target="_blank" rel="noopener noreferrer">
        External link
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <ULink href="#link-router-features" disabled>Disabled link</ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Link 2</h3>
      <ULink href="#link-router-features" custom>
        <template #custom="{ href, isActive, navigate }">
          <a :href="href" class="link-router-features__custom" @click.prevent="navigate($event)">
            Custom render ({{ isActive ? 'active' : 'inactive' }})
          </a>
        </template>
      </ULink>
    </section>
  </div>
</template>

<style scoped>
.link-router-features {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.link-router-features__custom {
  color: var(--uilo-color-action-primary);
  text-decoration: underline;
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

| Prop                | Type                                                                                                  | Default             | Description                                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `href?`             | `string`                                                                                              | `''`                | Link URL; clicks always navigate through `@uilo/kit-navigation`; a built-in default instance is used when the host provides none. |
| `to?`               | `RouteLocationRaw`                                                                                    | `—`                 | Route target; navigates through `@uilo/kit-navigation` and computes active state.                                                 |
| `replace?`          | `boolean`                                                                                             | `false`             | Use replace instead of push.                                                                                                      |
| `target?`           | `'_self' \| '_blank'`                                                                                 | `'_self'`           | Open target; `_blank` always goes through `location.openExternal`.                                                                |
| `variant?`          | `LinkVariant`                                                                                         | `'primary'`         | Visual hierarchy: primary \| muted \| success \| warning \| info \| danger.                                                       |
| `underline?`        | `boolean \| 'always' \| 'hover' \| 'never'`                                                           | `false`             | Underline mode; `true` means always and `false` means hover.                                                                      |
| `rel?`              | `string`                                                                                              | `—`                 | Link rel attribute; defaults to noopener noreferrer for _blank.                                                                   |
| `disabled?`         | `boolean`                                                                                             | `false`             | Whether disabled.                                                                                                                 |
| `activeClass?`      | `string`                                                                                              | `'is-active'`       | Class applied when the route is active.                                                                                           |
| `exactActiveClass?` | `string`                                                                                              | `'is-exact-active'` | Class applied when the route matches exactly.                                                                                     |
| `ariaCurrentValue?` | `'page' \| 'step' \| 'location' \| 'date' \| 'time' \| 'true' \| 'false'`                             | `'page'`            | aria-current value when the route matches exactly.                                                                                |
| `beforeNavigate?`   | `(     to: RouteLocationRaw \| undefined,     event?: MouseEvent,   ) => boolean \| Promise<boolean>` | `—`                 | Navigation guard; return false to cancel.                                                                                         |
| `custom?`           | `boolean`                                                                                             | `false`             | Renderless mode exposing href and state via slot.                                                                                 |

### Events

| Event   | Payload               | Description       |
| ------- | --------------------- | ----------------- |
| `click` | `[event: MouseEvent]` | Emitted on click. |

### Exposed API

| Method  | Type                        | Description |
| ------- | --------------------------- | ----------- |
| `root`  | `HTMLAnchorElement \| null` | —           |
| `focus` | `() => void`                | —           |

### Slots

| Slot         | Payload | Description                                           |
| ------------ | ------- | ----------------------------------------------------- |
| `default`    | —       | Link text.                                            |
| `icon`       | —       | Leading icon.                                         |
| `icon-right` | —       | Trailing icon.                                        |
| `custom`     | —       | Custom renderer with href, active state and navigate. |

### Type definitions

#### `LinkVariant`

Link visual hierarchy.

```ts
'primary' | 'muted' | 'success' | 'warning' | 'info' | 'danger';
```

#### `CustomSlotProps`

Custom render slot params.

| Field           | Type                                    | Default | Description                                   |
| --------------- | --------------------------------------- | ------- | --------------------------------------------- |
| `href`          | `string \| undefined`                   | `—`     | Final rendered URL.                           |
| `isActive`      | `boolean`                               | `—`     | Whether it matches the current route.         |
| `isExactActive` | `boolean`                               | `—`     | Whether it exactly matches the current route. |
| `navigate`      | `(event?: MouseEvent) => Promise<void>` | `—`     | Navigate.                                     |
