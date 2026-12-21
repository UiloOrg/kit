---
name: uilo-kit-input-otp
description: "One-time code input with autofill, formatting, boolean/character masking, per-character pattern constraints, indexed separators, per-cell accessible names, form submission and auto-submit when filled."
---
# UInputOtp Input OTP

- Package: `@uilo/kit-input-otp`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/input-otp
- Category: Form

One-time code input with autofill, formatting, boolean/character masking, per-character pattern constraints, indexed separators, per-cell accessible names, form submission and auto-submit when filled.

## Install

```bash
pnpm add @uilo/kit-input-otp
```

## Usage

```ts
import { UInputOtp } from '@uilo/kit-input-otp';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputOtp } from '@uilo/kit-input-otp';

const code = ref('');
const completed = ref('');
</script>

<template>
  <div class="demo">
    <UInputOtp
      id="otp-basic"
      v-model="code"
      aria-label="Verification code"
      @complete="completed = $event"
    />
    <p id="otp-value" class="demo__value">{{ code }}</p>
    <p id="otp-complete" class="demo__value">{{ completed }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo__value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Sizes

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputOtp } from '@uilo/kit-input-otp';

const small = ref('');
const medium = ref('');
const large = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Small</h3>
      <UInputOtp id="otp-sm" v-model="small" size="sm" :length="4" aria-label="Small code" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Medium</h3>
      <UInputOtp id="otp-md" v-model="medium" size="md" :length="4" aria-label="Medium code" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Large</h3>
      <UInputOtp id="otp-lg" v-model="large" size="lg" :length="4" aria-label="Large code" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Mask

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputOtp } from '@uilo/kit-input-otp';

const masked = ref('');
const maskedChar = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Dot mask</h3>
      <UInputOtp id="otp-mask" v-model="masked" mask aria-label="Masked code" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom character mask</h3>
      <UInputOtp
        id="otp-mask-char"
        v-model="maskedChar"
        mask="•"
        aria-label="Character-masked code"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Separator

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputOtp } from '@uilo/kit-input-otp';

const grouped = ref('');
const indexed = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Separator after each cell</h3>
      <UInputOtp id="otp-separator" v-model="grouped" separator="-" aria-label="Grouped code" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Separator by index</h3>
      <UInputOtp
        id="otp-indexed"
        v-model="indexed"
        separator="-"
        :separator-index="[1, 3]"
        aria-label="Index-grouped code"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Formatter and text type

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputOtp } from '@uilo/kit-input-otp';

const formatted = ref('');
const textValue = ref('');

const formatChar = (char: string): string => char.toUpperCase();
const codeLabel = (index: number, total: number): string =>
  `Verification code digit ${index + 1} of ${total}`;
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Display formatter and per-cell names</h3>
      <UInputOtp
        id="otp-formatter"
        v-model="formatted"
        type="text"
        :formatter="formatChar"
        :cell-label="codeLabel"
        aria-label="Formatted code"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Text type</h3>
      <UInputOtp id="otp-text" v-model="textValue" type="text" :length="4" aria-label="Text code" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Character constraints

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputOtp } from '@uilo/kit-input-otp';

const digits = ref('');
const alphanumeric = ref('');

const digitPattern = /^\d$/;
const alphaNumericPattern = /^[a-zA-Z0-9]$/;
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Digits only</h3>
      <UInputOtp
        id="otp-pattern-digit"
        v-model="digits"
        :pattern="digitPattern"
        input-mode="tel"
        aria-label="Numeric code"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Letters and digits</h3>
      <UInputOtp
        id="otp-pattern-alnum"
        v-model="alphanumeric"
        type="text"
        :pattern="alphaNumericPattern"
        aria-label="Alphanumeric code"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Autofill and submit

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputOtp } from '@uilo/kit-input-otp';

const autofillCode = ref('');
const autoSubmitCode = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Autofill</h3>
      <UInputOtp
        id="otp-autofill"
        v-model="autofillCode"
        auto-complete="one-time-code"
        :length="4"
        aria-label="Autofill code"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Auto submit when filled</h3>
      <UInputOtp
        id="otp-autosubmit"
        v-model="autoSubmitCode"
        auto-submit
        :length="4"
        aria-label="Auto-submit code"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Auto focus on mount</h3>
      <UInputOtp id="otp-autofocus" auto-focus :length="4" aria-label="Auto focus code" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### States

```vue
<script setup lang="ts">
import { UInputOtp } from '@uilo/kit-input-otp';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Error</h3>
      <span id="otp-error-label" class="demo-item__label">Error state</span>
      <UInputOtp
        id="otp-error"
        model-value="12"
        status="error"
        :length="4"
        aria-labelledby="otp-error-label"
        aria-describedby="otp-error-hint"
      />
      <p id="otp-error-hint" class="demo-item__hint">The code is incorrect</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Warning</h3>
      <UInputOtp
        id="otp-warning"
        model-value="12"
        status="warning"
        :length="4"
        aria-label="Warning code"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <UInputOtp
        id="otp-disabled"
        model-value="1234"
        disabled
        :length="4"
        aria-label="Disabled code"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Read-only</h3>
      <UInputOtp
        id="otp-readonly"
        model-value="5678"
        read-only
        :length="4"
        aria-label="Read-only code"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__label {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Events

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputOtp } from '@uilo/kit-input-otp';

const code = ref('');
const lastUpdate = ref('');
const lastChange = ref('');
const lastComplete = ref('');
const lastInput = ref('');
const focusCount = ref(0);
const blurCount = ref(0);
</script>

<template>
  <div class="demo">
    <UInputOtp
      id="otp-events"
      v-model="code"
      aria-label="Code with events"
      @update:model-value="lastUpdate = $event"
      @input="lastInput = $event.filter(Boolean).join('')"
      @change="lastChange = $event"
      @complete="lastComplete = $event"
      @focus="focusCount += 1"
      @blur="blurCount += 1"
    />
    <p id="otp-log" class="demo__log">
      update:{{ lastUpdate }} · input:{{ lastInput }} · change:{{ lastChange }} · complete:{{
        lastComplete
      }}
      · focus:{{ focusCount }} · blur:{{ blurCount }}
    </p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo__log {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  overflow-wrap: anywhere;
}
</style>
```

### Form submission

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputOtp } from '@uilo/kit-input-otp';

const code = ref('');
const submitted = ref('');

const onSubmit = (): void => {
  submitted.value = code.value;
};
</script>

<template>
  <form class="demo" @submit.prevent="onSubmit">
    <span id="otp-form-label" class="demo__label">Verification code</span>
    <UInputOtp
      id="otp-form"
      v-model="code"
      name="verification-code"
      aria-labelledby="otp-form-label"
    />
    <button type="submit" class="demo__submit">Submit</button>
    <p class="demo__result">Submitted: {{ submitted || 'not yet' }}</p>
  </form>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo__label {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo__submit {
  justify-self: start;
  padding: var(--uilo-space-2) var(--uilo-space-4);
  border: 0;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
  cursor: pointer;
}

.demo__result {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop               | Type                                                   | Default     | Description                                                                             |
| ------------------ | ------------------------------------------------------ | ----------- | --------------------------------------------------------------------------------------- |
| `length?`          | `number`                                               | `6`         | Number of characters.                                                                   |
| `modelValue?`      | `string`                                               | `''`        | Bound value.                                                                            |
| `type?`            | `'numeric' \| 'text'`                                  | `'numeric'` | Character type; numeric allows digits only, text allows any visible character.          |
| `pattern?`         | `RegExp`                                               | `—`         | Per-character validation pattern; non-matching characters are dropped.                  |
| `inputMode?`       | `InputOtpInputMode`                                    | `—`         | Input mode for the on-screen keyboard; derived from type when omitted.                  |
| `mask?`            | `boolean \| string`                                    | `false`     | Whether to mask characters with dots or a custom character.                             |
| `formatter?`       | `(char: string, index: number) => string`              | `—`         | Display formatter for each character.                                                   |
| `autoComplete?`    | `string`                                               | `''`        | Native autocomplete; when empty numeric uses one-time-code and text uses off.           |
| `name?`            | `string`                                               | `''`        | Form field name; renders a hidden input with the full value when provided.              |
| `separator?`       | `string`                                               | `''`        | Separator between groups.                                                               |
| `separatorIndex?`  | `number \| number[]`                                   | `—`         | Boundary indexes where separators appear (0 means after the first cell).                |
| `disabled?`        | `boolean`                                              | `false`     | Whether interaction is disabled.                                                        |
| `readOnly?`        | `boolean`                                              | `false`     | Read-only.                                                                              |
| `autoFocus?`       | `boolean`                                              | `false`     | Focus the first empty cell after mounting.                                              |
| `size?`            | `InputOtpSize`                                         | `'md'`      | Size: sm / md / lg.                                                                     |
| `status?`          | `InputOtpStatus`                                       | `'default'` | Validation status: default / error / warning.                                           |
| `autoSubmit?`      | `boolean`                                              | `false`     | Whether to blur and close the keyboard automatically when filled.                       |
| `cellLabel?`       | `string \| ((index: number, total: number) => string)` | `''`        | Accessible name for each cell; supports {index} and {total} placeholders or a function. |
| `ariaLabel?`       | `string`                                               | `''`        | Accessible name when no visible label is available.                                     |
| `ariaLabelledby?`  | `string`                                               | `''`        | Id of the visible label.                                                                |
| `ariaDescribedby?` | `string`                                               | `''`        | Id of the hint or error text.                                                           |

### Events

| Event               | Payload               | Description                                                 |
| ------------------- | --------------------- | ----------------------------------------------------------- |
| `update:modelValue` | `[value: string]`     | Emitted when the value changes.                             |
| `change`            | `[value: string]`     | Emitted when the value is committed.                        |
| `input`             | `[chars: string[]]`   | Emitted with the per-cell character array after each input. |
| `complete`          | `[value: string]`     | Emitted when every cell is filled.                          |
| `focus`             | `[event: FocusEvent]` | Emitted on focus.                                           |
| `blur`              | `[event: FocusEvent]` | Emitted on blur.                                            |

### Exposed API

| Method  | Type                       | Description           |
| ------- | -------------------------- | --------------------- |
| `root`  | `HTMLElement \| null`      | —                     |
| `focus` | `(index?: number) => void` | —                     |
| `blur`  | `() => void`               | Blur the active cell. |
| `clear` | `() => void`               | —                     |

### Type definitions

#### `InputOtpInputMode`

OTP input mode.

```ts
'numeric' | 'text' | 'tel' | 'decimal';
```

#### `InputOtpSize`

OTP input size.

```ts
'sm' | 'md' | 'lg';
```

#### `InputOtpStatus`

OTP input status.

```ts
'default' | 'error' | 'warning';
```
