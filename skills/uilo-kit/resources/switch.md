---
name: uilo-kit-switch
description: "Immediate boolean switch with controlled and uncontrolled state, loading, async confirmation, sizes and native form attributes."
---
# USwitch Switch

- Package: `@uilo/kit-switch`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/switch
- Category: Form

Immediate boolean switch with controlled and uncontrolled state, loading, async confirmation, sizes and native form attributes.

## Install

```bash
pnpm add @uilo/kit-switch
```

## Usage

```ts
import { USwitch } from '@uilo/kit-switch';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const enabled = ref(true);
const message = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Controlled switch</h3>
      <div class="demo-row">
        <USwitch
          id="switch-basic"
          v-model="enabled"
          label="Auto update"
          name="auto-update"
          value="enabled"
          required
          @change="message = $event ? 'On' : 'Off'"
        />
        <span>Auto update</span>
      </div>
      <p class="demo-value">
        Current state: {{ enabled ? 'On' : 'Off' }}; {{ message || 'not toggled yet' }}
      </p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Uncontrolled initial state</h3>
      <div class="demo-row">
        <USwitch :default-checked="true" label="Preselected with defaultChecked" />
        <span>Initially on with defaultChecked</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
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

.demo-row {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### States

```vue
<script setup lang="ts">
import { USwitch } from '@uilo/kit-switch';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">On and off</h3>
      <div class="demo-row">
        <USwitch :model-value="true" label="On" />
        <span>On</span>
        <USwitch :model-value="false" label="Off" />
        <span>Off</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <div class="demo-row">
        <USwitch :model-value="true" disabled label="Disabled on" />
        <span>Disabled on</span>
        <USwitch :model-value="false" disabled label="Disabled off" />
        <span>Disabled off</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Readonly</h3>
      <div class="demo-row">
        <USwitch :model-value="true" readonly label="Readonly on" />
        <span>Readonly on</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Loading</h3>
      <div class="demo-row">
        <USwitch :model-value="true" loading label="Loading on" />
        <span>Loading on</span>
        <USwitch :model-value="false" loading label="Loading off" />
        <span>Loading off</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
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

.demo-row {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### Sizes

```vue
<script setup lang="ts">
import { USwitch } from '@uilo/kit-switch';
</script>

<template>
  <div class="demo-row">
    <div class="demo-item">
      <USwitch :model-value="true" size="sm" label="Small" />
      <span>Small</span>
    </div>
    <div class="demo-item">
      <USwitch :model-value="true" size="md" label="Default" />
      <span>Default</span>
    </div>
    <div class="demo-item">
      <USwitch :model-value="true" size="lg" label="Large" />
      <span>Large</span>
    </div>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### Custom colors and external label

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const colored = ref(true);
const labelled = ref(false);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Custom colors</h3>
      <USwitch
        v-model="colored"
        label="Notifications"
        on-color="var(--uilo-color-state-success)"
        off-color="var(--uilo-color-border-strong)"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">External label</h3>
      <div class="demo-row">
        <span id="switch-external-label">Receive product updates</span>
        <USwitch v-model="labelled" aria-labelledby="switch-external-label" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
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

.demo-row {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### Async confirmation

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const value = ref(false);
const cancelled = ref(false);

const allow = async (): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return true;
};

const cancel = (): boolean => false;
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Async confirmation</h3>
      <div class="demo-row">
        <USwitch v-model="value" label="Async toggle" :before-change="allow" />
        <span>Waits 600ms before toggling</span>
      </div>
      <p class="demo-value">Current state: {{ value ? 'On' : 'Off' }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Cancelled toggle</h3>
      <div class="demo-row">
        <USwitch v-model="cancelled" label="Cancelled toggle" :before-change="cancel" />
        <span>Stays unchanged when beforeChange returns false</span>
      </div>
      <p class="demo-value">Current state: {{ cancelled ? 'On' : 'Off' }}</p>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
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

.demo-row {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop              | Type                                | Default | Description                                                            |
| ----------------- | ----------------------------------- | ------- | ---------------------------------------------------------------------- |
| `modelValue?`     | `boolean`                           | `—`     | Switch state; controlled when provided.                                |
| `defaultChecked?` | `boolean`                           | `false` | Initial state when uncontrolled.                                       |
| `label?`          | `string`                            | `''`    | Accessible name used when there is no visible label.                   |
| `ariaLabelledby?` | `string`                            | `''`    | Id of the visible label.                                               |
| `size?`           | `'sm' \| 'md' \| 'lg'`              | `'md'`  | Switch size.                                                           |
| `onColor?`        | `string`                            | `''`    | On-state background token.                                             |
| `offColor?`       | `string`                            | `''`    | Off-state background token.                                            |
| `disabled?`       | `boolean`                           | `false` | Whether interaction is disabled.                                       |
| `readonly?`       | `boolean`                           | `false` | Whether readonly; focusable but not toggleable.                        |
| `loading?`        | `boolean`                           | `false` | Whether loading; blocks toggling and marks aria-busy.                  |
| `beforeChange?`   | `() => boolean \| Promise<boolean>` | `—`     | Hook before toggling; returning false or rejecting cancels the change. |
| `name?`           | `string`                            | `''`    | Form field name.                                                       |
| `value?`          | `string`                            | `'on'`  | Form value submitted when on.                                          |
| `required?`       | `boolean`                           | `false` | Whether required.                                                      |
| `id?`             | `string`                            | `—`     | Native id.                                                             |

### Events

| Event               | Payload            | Description                      |
| ------------------- | ------------------ | -------------------------------- |
| `update:modelValue` | `[value: boolean]` | Emitted when the state changes.  |
| `change`            | `[value: boolean]` | State after the user toggles it. |

### Exposed API

| Method  | Type                       | Description |
| ------- | -------------------------- | ----------- |
| `root`  | `HTMLElement \| null`      | —           |
| `input` | `HTMLInputElement \| null` | —           |
| `focus` | `() => void`               | —           |
| `blur`  | `() => void`               | —           |
