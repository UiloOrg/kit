---
name: uilo-kit-collapse
description: "Group content into collapsible panels with accordion mode, controlled state, disabled items, and keyboard navigation."
---
# UCollapse Collapse

- Package: `@uilo/kit-collapse`
- Since: 0.2.0
- Docs: https://uiloorg.github.io/kit/components/collapse
- Category: Layout

Group content into collapsible panels with accordion mode, controlled state, disabled items, and keyboard navigation.

## Install

```bash
pnpm add @uilo/kit-collapse
```

## Usage

```ts
import { UCollapse } from '@uilo/kit-collapse';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UCollapse, UCollapseItem } from '@uilo/kit-collapse';
</script>

<template>
  <UCollapse :default-value="['account']">
    <UCollapseItem name="account" title="Account settings">
      Update your avatar, display name, and sign-in email. Email changes require verification.
    </UCollapseItem>
    <UCollapseItem name="notification" title="Notification preferences">
      Choose which email and in-app notifications you receive.
    </UCollapseItem>
    <UCollapseItem name="security" title="Security">
      Manage signed-in devices, two-factor authentication, and access tokens.
    </UCollapseItem>
  </UCollapse>
</template>
```

### Accordion and controlled state

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { ref } from 'vue';

import { UCollapse, UCollapseItem } from '@uilo/kit-collapse';

const open = ref<string[]>(['profile']);
const current = ref('profile');

const onChange = (value: (string | number)[]): void => {
  current.value = value.length ? String(value[0]) : 'none';
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Accordion</h3>
      <UCollapse accordion :default-value="['one']">
        <UCollapseItem name="one" title="Step 1: Create an app">
          Enter the app name and description, then choose its visibility.
        </UCollapseItem>
        <UCollapseItem name="two" title="Step 2: Configure permissions">
          Select platform capabilities following least privilege.
        </UCollapseItem>
        <UCollapseItem name="three" title="Step 3: Submit for review">
          Reviews usually finish within one business day.
        </UCollapseItem>
      </UCollapse>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Controlled state and events</h3>
      <UCollapse v-model="open" @change="onChange">
        <UCollapseItem name="profile" title="Profile">
          <template #extra><UBadge variant="success" label="Complete" /></template>
          Open panel: {{ current }}
        </UCollapseItem>
        <UCollapseItem name="billing" title="Billing"> Open panel: {{ current }} </UCollapseItem>
      </UCollapse>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Disabled and borderless</h3>
      <UCollapse :bordered="false">
        <UCollapseItem name="available" title="Available panel">
          Separators remain between panels when the outer border is hidden.
        </UCollapseItem>
        <UCollapseItem name="locked" title="Disabled panel" disabled>
          This content cannot be expanded.
        </UCollapseItem>
      </UCollapse>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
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

| Prop        | Type               | Default | Description                                    |
| ----------- | ------------------ | ------- | ---------------------------------------------- |
| `name`      | `string \| number` | `—`     | Panel identifier matching the parent open set. |
| `title?`    | `string`           | `—`     | Title text.                                    |
| `disabled?` | `boolean`          | `false` | Disable all panel interaction.                 |

### Events

| Event               | Payload                   | Description                                             |
| ------------------- | ------------------------- | ------------------------------------------------------- |
| `update:modelValue` | `[value: CollapseName[]]` | Emitted when the open panel set changes.                |
| `change`            | `[value: CollapseName[]]` | Emitted with the open panel set after user interaction. |

### Slots

| Slot      | Payload | Description                                   |
| --------- | ------- | --------------------------------------------- |
| `default` | —       | Panel list.                                   |
| `title`   | —       | Custom title.                                 |
| `extra`   | —       | Extra content on the right side of the title. |

### Type definitions

#### `CollapseName`

Panel identifier.

```ts
string | number;
```
