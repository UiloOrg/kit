---
name: uilo-kit-zh-cn-textarea
description: "多行文本输入，支持自动高度、字数统计、尺寸、原生属性与可访问性关联。"
---
# UTextarea 多行输入

- 包：`@uilo/kit-textarea`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/textarea
- 分类：表单

多行文本输入，支持自动高度、字数统计、尺寸、原生属性与可访问性关联。

## 安装

```bash
pnpm add @uilo/kit-textarea
```

## 使用

```ts
import { UTextarea } from '@uilo/kit-textarea';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const notes = ref('首个版本，支持 Windows 与 macOS。');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">基础文本域</h3>
      <UFormField label="更新说明" hint="最多 200 字" html-for="notes">
        <UTextarea id="notes" v-model="notes" :maxlength="200" :rows="5" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <UTextarea model-value="禁用状态" disabled :rows="3" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">错误状态</h3>
      <UTextarea model-value="错误状态" invalid :rows="3" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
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

### 只读、尺寸与底部插槽

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const notes = ref('只读内容');
const small = ref('小尺寸');
const medium = ref('默认尺寸');
const large = ref('大尺寸');
</script>

<template>
  <div class="textarea-features">
    <section class="demo-item">
      <h3 class="demo-item__title">只读与固定尺寸</h3>
      <UTextarea v-model="notes" name="notes" readonly resize="none" :rows="3" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">尺寸</h3>
      <UTextarea v-model="small" size="sm" :rows="2" />
      <UTextarea v-model="medium" size="md" :rows="2" />
      <UTextarea v-model="large" size="lg" :rows="2" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">底部插槽</h3>
      <UTextarea v-model="notes" :rows="3" show-count>
        <template #suffix>支持 Markdown</template>
      </UTextarea>
    </section>
  </div>
</template>

<style scoped>
.textarea-features {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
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

### 自动高度

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const text = ref('自动高度会随内容增长，达到最大行数后出现滚动条。');
</script>

<template>
  <UTextarea
    v-model="text"
    :autosize="{ minRows: 2, maxRows: 6 }"
    show-count
    placeholder="输入多行内容"
    aria-label="自动高度内容"
  >
    <template #suffix>支持 Markdown</template>
  </UTextarea>
</template>
```

### 原生属性与可访问性

```vue
<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const feedback = ref('');
</script>

<template>
  <div class="demo">
    <ULabel id="feedback-label" html-for="feedback" text="反馈内容" />
    <UTextarea
      id="feedback"
      v-model="feedback"
      name="feedback"
      required
      :minlength="10"
      :maxlength="200"
      :show-count="false"
      autocomplete="off"
      spellcheck
      wrap="soft"
      inputmode="text"
      aria-labelledby="feedback-label"
      aria-describedby="feedback-hint"
      placeholder="请至少输入 10 个字"
    />
    <p id="feedback-hint" class="demo-hint">最多 200 字；计数已关闭，但仍会限制长度。</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: calc(460 * var(--uilo-unit));
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性               | 类型                                                                                  | 默认值       | 说明                                        |
| ------------------ | ------------------------------------------------------------------------------------- | ------------ | ------------------------------------------- |
| `modelValue?`      | `string`                                                                              | `''`         | 双向绑定值。                                |
| `rows?`            | `number`                                                                              | `4`          | 初始行数。                                  |
| `placeholder?`     | `string`                                                                              | `''`         | 占位文本。                                  |
| `disabled?`        | `boolean`                                                                             | `false`      | 是否禁用。                                  |
| `readonly?`        | `boolean`                                                                             | `false`      | 是否只读。                                  |
| `invalid?`         | `boolean`                                                                             | `false`      | 错误态。                                    |
| `resize?`          | `'none' \| 'vertical' \| 'horizontal' \| 'both'`                                      | `'vertical'` | 缩放方向；自动高度时固定为 none。           |
| `autosize?`        | `boolean \| AutosizeOptions`                                                          | `false`      | 自动高度；传对象可限制最小/最大行数。       |
| `showCount?`       | `boolean`                                                                             | `—`          | 字符计数显示；默认在设置 maxlength 时显示。 |
| `size?`            | `TextareaSize`                                                                        | `'md'`       | 尺寸。                                      |
| `maxlength?`       | `number`                                                                              | `—`          | 最大字符数。                                |
| `minlength?`       | `number`                                                                              | `—`          | 最小字符数。                                |
| `required?`        | `boolean`                                                                             | `false`      | 是否必填。                                  |
| `id?`              | `string`                                                                              | `—`          | 原生 id。                                   |
| `name?`            | `string`                                                                              | `''`         | 原生 name。                                 |
| `autocomplete?`    | `string`                                                                              | `''`         | 原生 autocomplete。                         |
| `spellcheck?`      | `boolean`                                                                             | `—`          | 原生 spellcheck。                           |
| `wrap?`            | `'hard' \| 'soft'`                                                                    | `—`          | 原生 wrap。                                 |
| `inputmode?`       | `'none' \| 'text' \| 'tel' \| 'url' \| 'email' \| 'numeric' \| 'decimal' \| 'search'` | `—`          | 原生 inputmode。                            |
| `ariaLabel?`       | `string`                                                                              | `''`         | 无可见标签时的可访问名称。                  |
| `ariaLabelledby?`  | `string`                                                                              | `''`         | 关联可见标签的 id。                         |
| `ariaDescribedby?` | `string`                                                                              | `''`         | 关联提示或错误文本的 id。                   |

### 事件

| 事件                | 参数                  | 说明             |
| ------------------- | --------------------- | ---------------- |
| `update:modelValue` | `[value: string]`     | 内容变化。       |
| `input`             | `[value: string]`     | 原生输入事件。   |
| `change`            | `[value: string]`     | 值提交变化。     |
| `focus`             | `[event: FocusEvent]` | 内容变化后触发。 |
| `blur`              | `[event: FocusEvent]` | 失焦后触发。     |

### 实例方法

| 方法       | 类型                          | 说明            |
| ---------- | ----------------------------- | --------------- |
| `root`     | `HTMLElement \| null`         | 根元素。        |
| `textarea` | `HTMLTextAreaElement \| null` | 原生 textarea。 |
| `focus`    | `() => void`                  | 聚焦。          |
| `blur`     | `() => void`                  | 失焦。          |
| `select`   | `() => void`                  | 选中文本。      |

### 插槽

| 插槽     | 参数 | 说明                           |
| -------- | ---- | ------------------------------ |
| `suffix` | —    | 右下角内容，位于字数统计之后。 |

### 类型定义

#### `AutosizeOptions`

自动高度配置。

| 字段       | 类型     | 默认值 | 说明                         |
| ---------- | -------- | ------ | ---------------------------- |
| `minRows?` | `number` | `—`    | 最小行数。                   |
| `maxRows?` | `number` | `—`    | 最大行数；超过后出现滚动条。 |

#### `TextareaSize`

多行输入尺寸。

```ts
'sm' | 'md' | 'lg';
```
