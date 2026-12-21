---
name: uilo-kit-zh-cn-kit-use-controllable-state
description: "统一受控与非受控状态，供 `v-model` 组件复用。"
---
# @uilo/kit-use-controllable-state 受控状态

- 包：`@uilo/kit-use-controllable-state`
- 起始版本：0.1.3
- 文档：https://uiloorg.github.io/kit/zh-CN/components/kit-use-controllable-state
- 分类：组合式函数

统一受控与非受控状态，供 `v-model` 组件复用。

## 安装

```bash
pnpm add @uilo/kit-use-controllable-state
```

## 示例

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UInput } from '@uilo/kit-input';
import { ref } from 'vue';

import { useControllableState } from '@uilo/kit-use-controllable-state';

const PARENT_DEFAULT = '来自父级';
const PARENT_UPDATED = '更新后的值';

const uncontrolled = useControllableState({ defaultValue: '内部状态' });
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
      <h3 class="demo-item__title">非受控</h3>
      <UInput
        class="controllable-demo__input"
        :model-value="uncontrolled.state.value"
        aria-label="非受控输入"
        @update:model-value="uncontrolled.setState"
      />
      <p class="controllable-demo__hint">由内部状态维护，直接调用 setState 更新。</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">受控</h3>
      <UInput
        class="controllable-demo__input"
        :model-value="controlled.state.value"
        aria-label="受控输入"
        readonly
      />
      <UButton variant="secondary" @click="toggle">切换父级值</UButton>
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

## 使用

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

- 传入 `value` 时为受控模式，`setState` 只触发 `onChange`。
- 未传 `value` 时使用内部状态，`defaultValue` 为初始值。
- 依赖 Vue 3.5+。

## API

### 函数

#### `useControllableState`

```ts
useControllableState<T>(options: ControllableStateOptions<T>): ControllableState<T>
```

统一受控/非受控状态，供 v-model 组件复用。

| 参数      | 类型                          | 默认值 | 说明 |
| --------- | ----------------------------- | ------ | ---- |
| `options` | `ControllableStateOptions<T>` | —      | —    |

**返回值**：`ControllableState<T>`

### 类型定义

#### `ControllableStateOptions`

| 字段           | 类型                  | 默认值 | 说明                           |
| -------------- | --------------------- | ------ | ------------------------------ |
| `value?`       | `Ref<T \| undefined>` | `—`    | 受控值；传入时以内层值为准。   |
| `defaultValue` | `T`                   | `—`    | 非受控初始值。                 |
| `onChange?`    | `(value: T) => void`  | `—`    | 每次设置时回调，无论受控与否。 |

#### `ControllableState`

| 字段       | 类型                 | 默认值 | 说明                                |
| ---------- | -------------------- | ------ | ----------------------------------- |
| `state`    | `Ref<T>`             | `—`    | 当前值。                            |
| `setState` | `(value: T) => void` | `—`    | 设置值；受控模式下只通知 onChange。 |
