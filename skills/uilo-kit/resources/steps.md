---
name: uilo-kit-steps
description: "Show progress and status across a multi-step flow."
---
# USteps Steps

- Package: `@uilo/kit-steps`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/steps
- Category: Navigation

Show progress and status across a multi-step flow.

## Install

```bash
pnpm add @uilo/kit-steps
```

## Usage

```ts
import { USteps } from '@uilo/kit-steps';
```

## Examples

### Horizontal, vertical and small

```vue
<script setup lang="ts">
import { UStep, USteps } from '@uilo/kit-steps';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Horizontal steps</h3>
      <USteps :active="1">
        <UStep title="Fill info" description="Add basic info" />
        <UStep title="Confirm" description="Review and submit" />
        <UStep title="Done" description="Wait for review" />
      </USteps>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Vertical steps</h3>
      <USteps :active="1" direction="vertical" label-placement="horizontal">
        <UStep title="Create app" description="Enter app info" />
        <UStep title="Configure" description="Choose modules" />
        <UStep title="Publish" description="Submit for review" />
      </USteps>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Small steps</h3>
      <USteps :active="1" size="sm">
        <UStep title="Fill info" />
        <UStep title="Confirm" />
        <UStep title="Done" />
      </USteps>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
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
</style>
```

### Status matrix and selection

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UStep, USteps } from '@uilo/kit-steps';

const active = ref(1);
</script>

<template>
  <div class="example-stack">
    <USteps :active="active" clickable @select="active = $event">
      <UStep title="Step one" description="Click to switch" />
      <UStep title="Step two" description="Current step" />
      <UStep title="Step three" description="Not started" />
    </USteps>
    <USteps :active="1" status="error">
      <UStep title="Submit" description="Validation failed" />
      <UStep title="Processing" description="Fix and retry" />
      <UStep title="Done" />
    </USteps>
    <USteps :active="2">
      <UStep title="Disabled" disabled />
      <UStep title="Custom icon">
        <template #icon>★</template>
      </UStep>
      <UStep title="Done" />
    </USteps>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
}
</style>
```

## API

### UStep

#### Props

| Prop           | Type         | Default | Description                |
| -------------- | ------------ | ------- | -------------------------- |
| `title?`       | `string`     | `''`    | Step title.                |
| `description?` | `string`     | `''`    | Step description.          |
| `status?`      | `StepStatus` | `—`     | Status of the active step. |
| `disabled?`    | `boolean`    | `false` | Disable selection.         |

#### Events

| Event    | Payload | Description                                |
| -------- | ------- | ------------------------------------------ |
| `select` | `[]`    | Emitted when a clickable step is selected. |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `icon`    | —       | —           |
| `default` | —       | Step items. |

### USteps

#### Props

| Prop              | Type                 | Default        | Description                                |
| ----------------- | -------------------- | -------------- | ------------------------------------------ |
| `active?`         | `number`             | `0`            | Active step index, starting at 0.          |
| `direction?`      | `StepDirection`      | `'horizontal'` | Layout direction.                          |
| `status?`         | `StepStatus`         | `'process'`    | Status of the active step.                 |
| `clickable?`      | `boolean`            | `false`        | Allow step selection; only emits an event. |
| `labelPlacement?` | `StepLabelPlacement` | `—`            | Label placement around the icon.           |
| `size?`           | `'sm' \| 'md'`       | `'md'`         | Step size.                                 |

#### Events

| Event    | Payload           | Description                                |
| -------- | ----------------- | ------------------------------------------ |
| `select` | `[index: number]` | Emitted when a clickable step is selected. |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Step items. |

### Type definitions

#### `StepStatus`

Step status.

```ts
'wait' | 'process' | 'finish' | 'error';
```

#### `StepDirection`

Step direction.

```ts
'horizontal' | 'vertical';
```

#### `StepLabelPlacement`

Placement of title and description relative to the icon.

```ts
'horizontal' | 'vertical';
```
