---
name: uilo-kit-zh-cn-input-otp
description: "一次性验证码输入，支持自动填充、格式化、布尔/字符遮罩、逐字符正则约束、按索引分隔、每格无障碍名称、表单提交与填满自动提交。"
---
# UInputOtp 一次性验证码

- 包：`@uilo/kit-input-otp`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/input-otp
- 分类：表单

一次性验证码输入，支持自动填充、格式化、布尔/字符遮罩、逐字符正则约束、按索引分隔、每格无障碍名称、表单提交与填满自动提交。

## 安装

```bash
pnpm add @uilo/kit-input-otp
```

## 使用

```ts
import { UInputOtp } from '@uilo/kit-input-otp';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputOtp } from '@uilo/kit-input-otp';

const code = ref('');
const completed = ref('');
</script>

<template>
  <div class="demo">
    <UInputOtp id="otp-basic" v-model="code" aria-label="验证码" @complete="completed = $event" />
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

### 尺寸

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
      <h3 class="demo-item__title">小尺寸</h3>
      <UInputOtp id="otp-sm" v-model="small" size="sm" :length="4" aria-label="小尺寸验证码" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">默认尺寸</h3>
      <UInputOtp id="otp-md" v-model="medium" size="md" :length="4" aria-label="默认尺寸验证码" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">大尺寸</h3>
      <UInputOtp id="otp-lg" v-model="large" size="lg" :length="4" aria-label="大尺寸验证码" />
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

### 遮罩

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
      <h3 class="demo-item__title">圆点遮罩</h3>
      <UInputOtp id="otp-mask" v-model="masked" mask aria-label="遮罩验证码" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义字符遮罩</h3>
      <UInputOtp id="otp-mask-char" v-model="maskedChar" mask="•" aria-label="字符遮罩验证码" />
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

### 分隔符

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
      <h3 class="demo-item__title">每格分隔</h3>
      <UInputOtp id="otp-separator" v-model="grouped" separator="-" aria-label="分组验证码" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">按索引分隔</h3>
      <UInputOtp
        id="otp-indexed"
        v-model="indexed"
        separator="-"
        :separator-index="[1, 3]"
        aria-label="按索引分组验证码"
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

### 格式化与文本类型

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputOtp } from '@uilo/kit-input-otp';

const formatted = ref('');
const textValue = ref('');

const formatChar = (char: string): string => char.toUpperCase();
const codeLabel = (index: number, total: number): string =>
  `验证码第 ${index + 1} 位，共 ${total} 位`;
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">展示格式化与每格名称</h3>
      <UInputOtp
        id="otp-formatter"
        v-model="formatted"
        type="text"
        :formatter="formatChar"
        :cell-label="codeLabel"
        aria-label="格式化验证码"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">文本类型</h3>
      <UInputOtp
        id="otp-text"
        v-model="textValue"
        type="text"
        :length="4"
        aria-label="文本验证码"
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

### 字符约束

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
      <h3 class="demo-item__title">仅数字</h3>
      <UInputOtp
        id="otp-pattern-digit"
        v-model="digits"
        :pattern="digitPattern"
        input-mode="tel"
        aria-label="数字验证码"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">字母与数字</h3>
      <UInputOtp
        id="otp-pattern-alnum"
        v-model="alphanumeric"
        type="text"
        :pattern="alphaNumericPattern"
        aria-label="字母数字验证码"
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

### 自动填充与提交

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
      <h3 class="demo-item__title">自动填充</h3>
      <UInputOtp
        id="otp-autofill"
        v-model="autofillCode"
        auto-complete="one-time-code"
        :length="4"
        aria-label="自动填充验证码"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">填满自动提交</h3>
      <UInputOtp
        id="otp-autosubmit"
        v-model="autoSubmitCode"
        auto-submit
        :length="4"
        aria-label="自动提交验证码"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">挂载后自动聚焦</h3>
      <UInputOtp id="otp-autofocus" auto-focus :length="4" aria-label="自动聚焦验证码" />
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

### 状态

```vue
<script setup lang="ts">
import { UInputOtp } from '@uilo/kit-input-otp';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">错误</h3>
      <span id="otp-error-label" class="demo-item__label">错误状态</span>
      <UInputOtp
        id="otp-error"
        model-value="12"
        status="error"
        :length="4"
        aria-labelledby="otp-error-label"
        aria-describedby="otp-error-hint"
      />
      <p id="otp-error-hint" class="demo-item__hint">验证码不正确</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">警告</h3>
      <UInputOtp
        id="otp-warning"
        model-value="12"
        status="warning"
        :length="4"
        aria-label="警告验证码"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">禁用</h3>
      <UInputOtp
        id="otp-disabled"
        model-value="1234"
        disabled
        :length="4"
        aria-label="禁用验证码"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">只读</h3>
      <UInputOtp
        id="otp-readonly"
        model-value="5678"
        read-only
        :length="4"
        aria-label="只读验证码"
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

### 事件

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
      aria-label="事件验证码"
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

### 表单提交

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
    <span id="otp-form-label" class="demo__label">验证码</span>
    <UInputOtp
      id="otp-form"
      v-model="code"
      name="verification-code"
      aria-labelledby="otp-form-label"
    />
    <button type="submit" class="demo__submit">提交</button>
    <p class="demo__result">提交值：{{ submitted || '未提交' }}</p>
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

### 属性

| 属性               | 类型                                                   | 默认值      | 说明                                                                  |
| ------------------ | ------------------------------------------------------ | ----------- | --------------------------------------------------------------------- |
| `length?`          | `number`                                               | `6`         | 验证码位数。                                                          |
| `modelValue?`      | `string`                                               | `''`        | 双向绑定值。                                                          |
| `type?`            | `'numeric' \| 'text'`                                  | `'numeric'` | 字符类型；numeric 仅允许数字。                                        |
| `pattern?`         | `RegExp`                                               | `—`         | 逐字符校验正则；不匹配的字符会被丢弃。                                |
| `inputMode?`       | `InputOtpInputMode`                                    | `—`         | 输入法键盘类型；未提供时由 type 推导。                                |
| `mask?`            | `boolean \| string`                                    | `false`     | 是否以圆点或指定字符遮罩输入内容。                                    |
| `formatter?`       | `(char: string, index: number) => string`              | `—`         | 每个字符的展示格式化函数。                                            |
| `autoComplete?`    | `string`                                               | `''`        | 原生 autocomplete；为空时 numeric 使用 one-time-code，text 使用 off。 |
| `name?`            | `string`                                               | `''`        | 表单字段名；提供时渲染同值隐藏输入用于原生表单提交。                  |
| `separator?`       | `string`                                               | `''`        | 分组之间的分隔符。                                                    |
| `separatorIndex?`  | `number \| number[]`                                   | `—`         | 分隔符出现的边界索引（0 表示第 1 格之后）。                           |
| `disabled?`        | `boolean`                                              | `false`     | 是否禁用。                                                            |
| `readOnly?`        | `boolean`                                              | `false`     | 是否只读。                                                            |
| `autoFocus?`       | `boolean`                                              | `false`     | 挂载后聚焦第一个空位。                                                |
| `size?`            | `InputOtpSize`                                         | `'md'`      | 尺寸档位。                                                            |
| `status?`          | `InputOtpStatus`                                       | `'default'` | 校验状态。                                                            |
| `autoSubmit?`      | `boolean`                                              | `false`     | 填满后是否自动失焦以收起键盘。                                        |
| `cellLabel?`       | `string \| ((index: number, total: number) => string)` | `''`        | 每格的无障碍名称；支持 `{index}` 与 `{total}` 占位，或函数返回。      |
| `ariaLabel?`       | `string`                                               | `''`        | 无可见标签时的可访问名称。                                            |
| `ariaLabelledby?`  | `string`                                               | `''`        | 关联可见标签的 id。                                                   |
| `ariaDescribedby?` | `string`                                               | `''`        | 关联提示或错误文本的 id。                                             |

### 事件

| 事件                | 参数                  | 说明                         |
| ------------------- | --------------------- | ---------------------------- |
| `update:modelValue` | `[value: string]`     | 值变化。                     |
| `change`            | `[value: string]`     | 值提交变化。                 |
| `input`             | `[chars: string[]]`   | 每次输入后携带各格字符数组。 |
| `complete`          | `[value: string]`     | 所有格子填满。               |
| `focus`             | `[event: FocusEvent]` | 聚焦。                       |
| `blur`              | `[event: FocusEvent]` | 失焦。                       |

### 实例方法

| 方法    | 类型                       | 说明                           |
| ------- | -------------------------- | ------------------------------ |
| `root`  | `HTMLElement \| null`      | 根元素。                       |
| `focus` | `(index?: number) => void` | 聚焦指定格子；默认第一个空位。 |
| `blur`  | `() => void`               | 让当前格子失焦。               |
| `clear` | `() => void`               | 清空全部格子。                 |

### 类型定义

#### `InputOtpInputMode`

验证码输入法键盘类型。

```ts
'numeric' | 'text' | 'tel' | 'decimal';
```

#### `InputOtpSize`

验证码输入尺寸。

```ts
'sm' | 'md' | 'lg';
```

#### `InputOtpStatus`

验证码输入状态。

```ts
'default' | 'error' | 'warning';
```
