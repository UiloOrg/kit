---
name: uilo-kit-kit-clipboard
description: "Copy and read the system clipboard: prefers the async Clipboard API and falls back to a temporary textarea."
---
# @uilo/kit-clipboard Clipboard

- Package: `@uilo/kit-clipboard`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/kit-clipboard
- Category: Functions

Copy and read the system clipboard: prefers the async Clipboard API and falls back to a temporary textarea.

## Install

```bash
pnpm add @uilo/kit-clipboard
```

## Examples

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UInput } from '@uilo/kit-input';
import { ref } from 'vue';

import { copyText, readText } from '@uilo/kit-clipboard';

const input = ref('Uilo clipboard demo');
const message = ref('');
const error = ref('');

const copy = async () => {
  error.value = '';
  try {
    await copyText(input.value);
    message.value = 'Copied to clipboard';
  } catch (reason) {
    message.value = '';
    error.value = reason instanceof Error ? reason.message : String(reason);
  }
};

const paste = async () => {
  error.value = '';
  try {
    const text = await readText();
    message.value = text ? `Clipboard: ${text}` : 'Clipboard is empty';
  } catch (reason) {
    message.value = '';
    error.value = reason instanceof Error ? reason.message : String(reason);
  }
};
</script>

<template>
  <div class="clipboard-demo">
    <UInput v-model="input" class="clipboard-demo__input" aria-label="Text to copy" />
    <div class="clipboard-demo__actions">
      <UButton @click="copy">Copy</UButton>
      <UButton variant="secondary" @click="paste">Read clipboard</UButton>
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

## Usage

```ts
import { copyText, readText } from '@uilo/kit-clipboard';

await copyText('text to copy');
const text = await readText();
```

- The Clipboard API is used only in secure contexts (HTTPS / localhost); otherwise it falls back automatically.
- The fallback path needs a user gesture; when both paths fail, an error is thrown.
- `readText` relies on the Clipboard API only and throws when it is unsupported.
- No toast or button is embedded; feedback belongs to the caller.

## API

### Functions

#### `copyText`

```ts
copyText(text: string): Promise<boolean>
```

| Parameter | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `text`    | `string` | —       | —           |

**Returns**: `Promise<boolean>`

#### `readText`

```ts
readText(): Promise<string>
```

**Returns**: `Promise<string>`
