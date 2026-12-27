---
name: uilo-kit-kit-use-controllable-state
description: "Unified controlled and uncontrolled state for `v-model` components."
---
# @uilo/kit-use-controllable-state Controllable state

- Package: `@uilo/kit-use-controllable-state`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/kit-use-controllable-state
- Category: Hooks

Unified controlled and uncontrolled state for `v-model` components.

## Install

```bash
pnpm add @uilo/kit-use-controllable-state
```

## Examples

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UInput } from '@uilo/kit-input';
import { ref } from 'vue';

import { useControllableState } from '@uilo/kit-use-controllable-state';

const PARENT_DEFAULT = 'From parent';
const PARENT_UPDATED = 'Updated value';

const uncontrolled = useControllableState({ defaultValue: 'Internal state' });
const parentValue = ref(PARENT_DEFAULT);
const controlled = useControllableState({ value: parentValue, defaultValue: '' });

const toggle = () => {
  parentValue.value = parentValue.value === PARENT_DEFAULT ? PARENT_UPDATED : PARENT_DEFAULT;
  controlled.setState(parentValue.value);
};
</script>

<template>
  <div class="controllable-demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Uncontrolled</h3>
      <UInput
        class="controllable-demo__input"
        :model-value="uncontrolled.state.value"
        aria-label="Uncontrolled input"
        @update:model-value="uncontrolled.setState"
      />
      <p class="controllable-demo__hint">Kept by internal state and updated through setState.</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Controlled</h3>
      <UInput
        class="controllable-demo__input"
        :model-value="controlled.state.value"
        aria-label="Controlled input"
        readonly
      />
      <UButton variant="secondary" @click="toggle">Toggle parent value</UButton>
    </section>
  </div>
</template>

<style scoped>
.controllable-demo {
  display: grid;
  gap: var(--uilo-space-4);
  justify-items: start;
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  justify-items: start;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.controllable-demo__input {
  max-width: var(--uilo-size-280);
}

.controllable-demo__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

## Usage

```ts
import { ref } from 'vue';
import { useControllableState } from '@uilo/kit-use-controllable-state';

const value = ref<string>();
const { state, setState } = useControllableState({
  value,
  defaultValue: '',
  onChange: (next) => emit('update:modelValue', next),
});
```

- Passing `value` enables controlled mode; `setState` only calls `onChange`.
- Without `value`, internal state is used with `defaultValue` as the initial value.
- Requires Vue 3.5+.

## API

### Functions

#### `useControllableState`

```ts
useControllableState<T>(options: ControllableStateOptions<T>): ControllableState<T>
```

| Parameter | Type                          | Default | Description |
| --------- | ----------------------------- | ------- | ----------- |
| `options` | `ControllableStateOptions<T>` | —       | —           |

**Returns**: `ControllableState<T>`

### Type definitions

#### `ControllableStateOptions`

| Field          | Type                  | Default | Description |
| -------------- | --------------------- | ------- | ----------- |
| `value?`       | `Ref<T \| undefined>` | `—`     | —           |
| `defaultValue` | `T`                   | `—`     | —           |
| `onChange?`    | `(value: T) => void`  | `—`     | —           |

#### `ControllableState`

| Field      | Type                 | Default | Description |
| ---------- | -------------------- | ------- | ----------- |
| `state`    | `Ref<T>`             | `—`     | —           |
| `setState` | `(value: T) => void` | `—`     | —           |
