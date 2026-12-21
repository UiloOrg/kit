---
name: uilo-kit-zh-cn-kit-clipboard
description: "复制与读取系统剪贴板：优先使用异步 Clipboard API，不可用时回退到临时 textarea。"
---
# @uilo/kit-clipboard 剪贴板

- 包：`@uilo/kit-clipboard`
- 起始版本：0.1.3
- 文档：https://uiloorg.github.io/kit/zh-CN/components/kit-clipboard
- 分类：函数

复制与读取系统剪贴板：优先使用异步 Clipboard API，不可用时回退到临时 textarea。

## 安装

```bash
pnpm add @uilo/kit-clipboard
```

## 示例

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UInput } from '@uilo/kit-input';
import { ref } from 'vue';

import { copyText, readText } from '@uilo/kit-clipboard';

const input = ref('Uilo 剪贴板示例');
const message = ref('');
const error = ref('');

const copy = async () => {
  error.value = '';
  try {
    await copyText(input.value);
    message.value = '已复制到剪贴板';
  } catch (reason) {
    message.value = '';
    error.value = reason instanceof Error ? reason.message : String(reason);
  }
};

const paste = async () => {
  error.value = '';
  try {
    const text = await readText();
    message.value = text ? `剪贴板内容：${text}` : '剪贴板为空';
  } catch (reason) {
    message.value = '';
    error.value = reason instanceof Error ? reason.message : String(reason);
  }
};
</script>

<template>
  <div class="clipboard-demo">
    <UInput v-model="input" class="clipboard-demo__input" aria-label="要复制的文本" />
    <div class="clipboard-demo__actions">
      <UButton @click="copy">复制</UButton>
      <UButton variant="secondary" @click="paste">读取剪贴板</UButton>
    </div>
    <p v-if="error" class="clipboard-demo__error">{{ error }}</p>
    <p v-else-if="message" class="clipboard-demo__message">{{ message }}</p>
  </div>
</template>

<style scoped>
.clipboard-demo {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-3);
}

.clipboard-demo__input {
  max-width: min(100%, var(--uilo-size-320));
}

.clipboard-demo__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.clipboard-demo__message,
.clipboard-demo__error {
  margin: 0;
  font-size: var(--uilo-font-size-13);
}

.clipboard-demo__message {
  color: var(--uilo-color-text-secondary);
}

.clipboard-demo__error {
  color: var(--uilo-color-state-danger);
}
</style>
```

## 使用

```ts
import { copyText, readText } from '@uilo/kit-clipboard';

await copyText('要复制的内容');
const text = await readText();
```

- 仅在安全上下文（HTTPS / localhost）使用 Clipboard API；否则自动回退。
- 回退路径需要用户手势触发；两种方式都失败时抛出异常。
- `readText` 只依赖 Clipboard API，不支持时抛出异常。
- 不内置 toast 或按钮，反馈由调用方处理。

## API

### 函数

#### `copyText`

```ts
copyText(text: string): Promise<boolean>
```

将文本写入系统剪贴板：优先使用异步 Clipboard API，失败或不可用时回退到临时 textarea。

| 参数   | 类型     | 默认值 | 说明           |
| ------ | -------- | ------ | -------------- |
| `text` | `string` | —      | 要复制的文本。 |

**返回值**：`Promise<boolean>` — 写入成功返回 `true`。

#### `readText`

```ts
readText(): Promise<string>
```

从系统剪贴板读取文本；依赖异步 Clipboard API。

**返回值**：`Promise<string>` — 剪贴板文本。
