---
name: uilo-kit-tabs
description: "Switch between peer panels with controlled and uncontrolled modes, disabled items, sticky/card/icon types, show-all, scrollspy and keyboard navigation."
---
# UTabs Tabs

- Package: `@uilo/kit-tabs`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/tabs
- Category: Layout

Switch between peer panels with controlled and uncontrolled modes, disabled items, sticky/card/icon types, show-all, scrollspy and keyboard navigation.

## Install

```bash
pnpm add @uilo/kit-tabs
```

## Usage

```ts
import { UTabs } from '@uilo/kit-tabs';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'versions', label: 'Versions' },
  { key: 'settings', label: 'Settings' },
  { key: 'archived', label: 'Archived', disabled: true },
];

const active = ref('overview');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }} panel. Active tab: {{ tab.key }}.</p>
    </template>
  </UTabs>
</template>

<style scoped>
.demo-panel {
  margin: 0;
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
}
</style>
```

### Card, centered and actions

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'usage', label: 'Usage' },
  { key: 'api', label: 'API' },
  { key: 'changelog', label: 'Changelog' },
];

const active = ref('overview');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs" type="card" animated centered :tab-gap="20">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }} panel: arrow keys switch tabs.</p>
    </template>
    <template #actions>
      <span class="demo-actions">Help</span>
    </template>
  </UTabs>
</template>

<style scoped>
.demo-panel {
  margin: 0;
  padding: var(--uilo-space-4) 0;
}

.demo-actions {
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Bordered card

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'detail', label: 'Details' },
  { key: 'params', label: 'Params' },
  { key: 'review', label: 'Reviews' },
];

const active = ref('detail');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs" type="card-border">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }} panel: header and content share one bordered frame.</p>
    </template>
  </UTabs>
</template>

<style scoped>
.demo-panel {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### Sticky and auto width

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabItem } from '@uilo/kit-tabs';

const active = ref('overview');
const tabs: TabItem[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'usage', label: 'Usage' },
  { key: 'billing', label: 'Billing' },
];
</script>

<template>
  <div class="tabs-features">
    <UTabs
      v-model="active"
      :tabs="tabs"
      size="sm"
      sticky
      :sticky-offset="8"
      tab-auto-width
      :scrollspy="true"
      :duration="200"
    >
      <template #default="{ tab }">
        <p class="tabs-features__panel">{{ tab.label }} panel content</p>
      </template>
    </UTabs>
  </div>
</template>

<style scoped>
.tabs-features {
  min-height: var(--uilo-size-160);
}

.tabs-features__panel {
  margin: 0;
  padding: var(--uilo-space-4);
  color: var(--uilo-color-text-secondary);
}
</style>
```

### Overflow with show-all

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = Array.from({ length: 12 }, (_, index) => ({
  key: `tab-${index + 1}`,
  label: `Category ${index + 1}`,
}));

const active = ref('tab-1');
</script>

<template>
  <div class="demo-narrow">
    <UTabs v-model="active" :tabs="tabs" show-all>
      <template #default="{ tab }">
        <p class="demo-panel">{{ tab.label }} panel.</p>
      </template>
    </UTabs>
  </div>
</template>

<style scoped>
.demo-narrow {
  width: min(100%, var(--uilo-size-320));
}

.demo-panel {
  margin: 0;
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
}
</style>
```

## API

### Props

| Prop             | Type               | Default  | Description                                                           |
| ---------------- | ------------------ | -------- | --------------------------------------------------------------------- |
| `tabs`           | `TabItem[]`        | `—`      | Tab items.                                                            |
| `modelValue?`    | `string`           | `—`      | Key of the active tab.                                                |
| `size?`          | `'sm' \| 'md'`     | `'md'`   | Control size.                                                         |
| `type?`          | `TabsType`         | `'line'` | Visual type: underline, card, bordered card or icon.                  |
| `sticky?`        | `boolean`          | `false`  | Whether the tab list sticks to the top.                               |
| `stickyOffset?`  | `number \| string` | `0`      | Offset from the top when sticky (numbers are px).                     |
| `showAll?`       | `boolean`          | `false`  | Show a show-all toggle when tabs overflow one line.                   |
| `animated?`      | `boolean`          | `false`  | Whether panel changes animate; disabled by reduced-motion preference. |
| `fillScreen?`    | `boolean`          | `false`  | Whether tabs share the container width equally.                       |
| `centered?`      | `boolean`          | `false`  | Whether tabs are centered.                                            |
| `tabGap?`        | `number \| string` | `—`      | Gap between tabs; numbers are treated as pixels.                      |
| `tabAutoWidth?`  | `boolean`          | `false`  | Whether tabs size to content and wrap instead of scrolling.           |
| `scrollspy?`     | `boolean`          | `false`  | Sync the active tab with panel positions while the page scrolls.      |
| `duration?`      | `number`           | `250`    | Panel transition duration in milliseconds.                            |
| `subComponents?` | `SubComponents`    | `{}`     | Subcomponent configuration.                                           |

### Events

| Event               | Payload               | Description                                    |
| ------------------- | --------------------- | ---------------------------------------------- |
| `update:modelValue` | `[key: string]`       | Emitted when the active tab changes.           |
| `change`            | `[key: string]`       | Emitted when the active tab changes.           |
| `scroll`            | `[key: string]`       | Emitted when scrollspy changes the active tab. |
| `show-all-change`   | `[expanded: boolean]` | Emitted when the show-all state changes.       |

### Exposed API

| Method          | Type                               | Description                   |
| --------------- | ---------------------------------- | ----------------------------- |
| `root`          | `HTMLElement \| null`              | Root element.                 |
| `subComponents` | `{ sticky: StickyExpose \| null }` | Internal component instances. |

### Slots

| Slot       | Payload             | Description                                 |
| ---------- | ------------------- | ------------------------------------------- |
| `default`  | `tab: TabItem`      | Panel content with the active tab in scope. |
| `line`     | `tab: TabItem`      | Custom underline.                           |
| `icon`     | `tab: TabItem`      | Icon in the icon type.                      |
| `show-all` | `expanded: boolean` | Show-all toggle content.                    |
| `actions`  | —                   | Action area on the right of the tab bar.    |

### Type definitions

#### `TabItem`

Tab item.

| Field       | Type      | Default | Description                  |
| ----------- | --------- | ------- | ---------------------------- |
| `key`       | `string`  | `—`     | Unique key.                  |
| `label`     | `string`  | `—`     | Tab label.                   |
| `disabled?` | `boolean` | `false` | Whether the tab is disabled. |

#### `TabsType`

Tabs visual type.

```ts
'line' | 'card' | 'card-border' | 'icon';
```

#### `SubComponents`

Internal component configuration.

| Field     | Type             | Default | Description                |
| --------- | ---------------- | ------- | -------------------------- |
| `sticky?` | `TabsStickyPart` | `—`     | Internal sticky container. |

#### `TabsStickyPart`

Internal sticky configuration.

| Field     | Type                         | Default | Description                                                      |
| --------- | ---------------------------- | ------- | ---------------------------------------------------------------- |
| `props?`  | `Partial<StickyProps>`       | `—`     | Sticky props; `offsetTop` and `disabled` are controlled by tabs. |
| `events?` | `EventHandlers<StickyEmits>` | `—`     | Sticky events.                                                   |

#### `EventHandlers`

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
