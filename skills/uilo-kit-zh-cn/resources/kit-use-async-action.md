---
name: uilo-kit-zh-cn-kit-use-async-action
description: "包装一次异步点击 / 提交动作，提供并发去重与 `loading` 状态；不内置全局 toast 或 loading 单例。"
---
# @uilo/kit-use-async-action 异步动作

- 包：`@uilo/kit-use-async-action`
- 起始版本：0.1.3
- 文档：https://uiloorg.github.io/kit/zh-CN/components/kit-use-async-action
- 分类：组合式函数

包装一次异步点击 / 提交动作，提供并发去重与 `loading` 状态；不内置全局 toast 或 loading 单例。

## 安装

```bash
pnpm add @uilo/kit-use-async-action
```

## 示例

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { useAsyncAction } from '@uilo/kit-use-async-action';

const submitted = ref(0);
const { loading, run } = useAsyncAction(async () => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  submitted.value += 1;
  return submitted.value;
});

const submit = () => run();
</script>

<template>
  <div class="async-demo">
    <section class="demo-item">
      <h3 class="demo-item__title">并发去重</h3>
      <UButton :loading="loading" @click="submit">
        {{ loading ? '提交中…' : '提交' }}
      </UButton>
      <p class="async-demo__hint">完成后已提交 {{ submitted }} 次；执行中连续点击不会重复触发。</p>
    </section>
  </div>
</template>

<style scoped>
.async-demo {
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

.async-demo__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

## 使用

```ts
import { useAsyncAction } from '@uilo/kit-use-async-action';

const { loading, run } = useAsyncAction(saveProfile, {
  onError: (error) => toast(error),
});

await run();
```

- `block` 默认 `true`：执行中重复调用直接返回 `undefined`。
- 不传 `onError` 时异常向上抛出，由调用方处理。
- 需要块级加载时由调用方接 `ULoadingBlock`，本包不持有全局 UI。

## API

### 函数

#### `useAsyncAction`

```ts
useAsyncAction<Args extends unknown[] = [], Result = unknown>(action: (...args: Args) => Promise<Result>, options?: AsyncActionOptions): UseAsyncActionReturn<Args, Result>
```

包装一次异步点击/提交动作，提供并发去重与 loading 状态。

| 参数       | 类型                                 | 默认值 | 说明                 |
| ---------- | ------------------------------------ | ------ | -------------------- |
| `action`   | `(...args: Args) => Promise<Result>` | —      | 异步动作。           |
| `options?` | `AsyncActionOptions`                 | `{}`   | 并发与错误处理选项。 |

**返回值**：`UseAsyncActionReturn<Args, Result>`

### 类型定义

#### `AsyncActionOptions`

异步动作选项。

| 字段       | 类型                       | 默认值 | 说明                               |
| ---------- | -------------------------- | ------ | ---------------------------------- |
| `block?`   | `boolean`                  | `true` | 是否阻止并发重复调用。             |
| `onError?` | `(error: unknown) => void` | `—`    | 错误处理；提供后异常不再向上抛出。 |

#### `UseAsyncActionReturn`

异步动作返回。

| 字段      | 类型                                              | 默认值 | 说明                                                     |
| --------- | ------------------------------------------------- | ------ | -------------------------------------------------------- |
| `loading` | `Ref<boolean>`                                    | `—`    | 是否执行中。                                             |
| `run`     | `(...args: Args) => Promise<Result \| undefined>` | `—`    | 执行动作；`block` 开启且正在执行时直接返回 `undefined`。 |
