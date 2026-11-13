# @uilo/kit-use-controllable-state

Unified controlled and uncontrolled state for `v-model` components.

## Install

```bash
pnpm add @uilo/kit-use-controllable-state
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
