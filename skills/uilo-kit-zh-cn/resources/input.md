---
name: uilo-kit-zh-cn-input
description: "单行文本输入，支持尺寸、原生属性、无效态、字符计数、可清空与前后缀。"
---
# UInput 输入框

- 包：`@uilo/kit-input`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/input
- 分类：表单

单行文本输入，支持尺寸、原生属性、无效态、字符计数、可清空与前后缀。

## 安装

```bash
pnpm add @uilo/kit-input
```

## 使用

```ts
import { UInput } from '@uilo/kit-input';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { UIcon } from '@uilo/kit-icon';
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const value = ref('uilo');
const limited = ref('uilo');
const invalid = ref('bad value');
</script>

<template>
  <div class="demo">
    <UInput v-model="value" name="app-name" placeholder="应用名称" />
    <UInput v-model="value" name="clearable" clearable placeholder="可清空" clear-label="清空">
      <template #prefix><UIcon name="search" size="sm" /></template>
    </UInput>
    <UInput
      v-model="limited"
      name="limited"
      :maxlength="20"
      show-count
      placeholder="最多 20 个字符"
    />
    <UFormField label="应用 ID" hint="小写字母、数字与点" html-for="app-id">
      <UInput id="app-id" size="sm" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="非法值" error="请输入合法地址" html-for="bad">
      <UInput id="bad" v-model="invalid" invalid />
    </UFormField>
    <UInput model-value="只读内容" name="readonly" readonly />
    <UInput model-value="禁用内容" name="disabled" disabled />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}
</style>
```

### 尺寸

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const small = ref('小尺寸');
const medium = ref('默认尺寸');
const large = ref('大尺寸');
</script>

<template>
  <div class="demo">
    <UInput v-model="small" name="size-sm" size="sm" placeholder="小尺寸" />
    <UInput v-model="medium" name="size-md" size="md" placeholder="默认尺寸" />
    <UInput v-model="large" name="size-lg" size="lg" placeholder="大尺寸" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}
</style>
```

### 前后缀与按钮

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const search = ref('');
const email = ref('');
const weight = ref('12');
const site = ref('uilo.dev');
const keyword = ref('');
const action = ref('');

const onSearch = (): void => {
  action.value = `搜索：${search.value.trim()}`;
};

const onVisit = (): void => {
  action.value = `访问：https://${site.value.trim()}`;
};

const onFilter = (): void => {
  action.value = `筛选：${keyword.value.trim() || '全部应用'}`;
};
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">后缀按钮（append）</h3>
      <p class="demo-item__desc">按钮与输入框贴合为按钮组，点击或回车触发搜索。</p>
      <UInput
        v-model="search"
        type="search"
        name="search"
        autocomplete="off"
        placeholder="搜索应用"
        @keyup.enter="onSearch"
        @append="onSearch"
      >
        <template #prefix><UIcon name="search" size="sm" /></template>
        <template #append>搜索</template>
      </UInput>
      <p v-if="action" class="hint">{{ action }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">前缀区块（prepend）</h3>
      <p class="demo-item__desc">前置协议文本 + 后缀访问按钮，组合成输入组。</p>
      <UInput v-model="site" name="site" placeholder="uilo.dev" @append="onVisit">
        <template #prepend>https://</template>
        <template #append>访问</template>
      </UInput>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">可点击前缀</h3>
      <p class="demo-item__desc">prepend 与 append 都支持点击事件，可分别绑定。</p>
      <UInput
        v-model="keyword"
        name="keyword"
        placeholder="筛选应用"
        @prepend="onFilter"
        @append="onFilter"
      >
        <template #prepend><UIcon name="filter" size="sm" /></template>
        <template #append>筛选</template>
      </UInput>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">原生类型</h3>
      <p class="demo-item__desc">type 透传原生 input，例如 email 触发浏览器校验与键盘。</p>
      <UInput
        v-model="email"
        type="email"
        name="email"
        autocomplete="email"
        placeholder="name@example.com"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">框内后缀（suffix）</h3>
      <p class="demo-item__desc">suffix 用于单位等轻量内容，不贴边。</p>
      <UInput v-model="weight" name="weight" placeholder="重量">
        <template #suffix>kg</template>
      </UInput>
    </section>
  </div>
</template>

<style scoped>
.demo-list {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__desc,
.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 原生属性与可访问性

```vue
<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const email = ref('');
const search = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">原生校验与描述</h3>
      <ULabel id="input-native-label" html-for="input-native" text="邮箱" />
      <UInput
        id="input-native"
        v-model="email"
        name="email"
        type="email"
        autocomplete="email"
        inputmode="email"
        required
        :minlength="5"
        pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
        aria-labelledby="input-native-label"
        aria-describedby="input-native-hint"
        placeholder="name@example.com"
      />
      <p id="input-native-hint" class="demo-hint">使用工作邮箱，格式为 name@example.com。</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">无可见标签</h3>
      <UInput v-model="search" name="search" aria-label="搜索" clearable placeholder="搜索组件" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性               | 类型                                                                                  | 默认值   | 说明                        |
| ------------------ | ------------------------------------------------------------------------------------- | -------- | --------------------------- |
| `modelValue?`      | `string \| number`                                                                    | `''`     | 双向绑定值。                |
| `type?`            | `'text' \| 'password' \| 'email' \| 'search' \| 'number' \| 'url' \| 'tel'`           | `'text'` | 原生 input 类型。           |
| `size?`            | `InputSize`                                                                           | `'md'`   | 控件高度。                  |
| `placeholder?`     | `string`                                                                              | `''`     | 占位文本。                  |
| `disabled?`        | `boolean`                                                                             | `false`  | 是否禁用。                  |
| `readonly?`        | `boolean`                                                                             | `false`  | 是否只读。                  |
| `invalid?`         | `boolean`                                                                             | `false`  | 错误态，写入 aria-invalid。 |
| `clearable?`       | `boolean`                                                                             | `false`  | 有值时展示清空按钮。        |
| `showCount?`       | `boolean`                                                                             | `false`  | 展示字符计数。              |
| `maxlength?`       | `number`                                                                              | `—`      | 原生最大长度。              |
| `minlength?`       | `number`                                                                              | `—`      | 原生最小长度。              |
| `pattern?`         | `string`                                                                              | `''`     | 原生 pattern。              |
| `inputmode?`       | `'none' \| 'text' \| 'tel' \| 'url' \| 'email' \| 'numeric' \| 'decimal' \| 'search'` | `—`      | 原生 inputmode。            |
| `required?`        | `boolean`                                                                             | `false`  | 是否必填。                  |
| `id?`              | `string`                                                                              | `—`      | 原生 id。                   |
| `name?`            | `string`                                                                              | `''`     | 原生 name。                 |
| `autocomplete?`    | `string`                                                                              | `''`     | 原生 autocomplete。         |
| `ariaLabel?`       | `string`                                                                              | `''`     | 无可见标签时的可访问名称。  |
| `ariaLabelledby?`  | `string`                                                                              | `''`     | 关联可见标签的 id。         |
| `ariaDescribedby?` | `string`                                                                              | `''`     | 关联提示或错误文本的 id。   |
| `clearLabel?`      | `string`                                                                              | `''`     | 清空按钮的无障碍名称。      |

### 事件

| 事件                | 参数                  | 说明                           |
| ------------------- | --------------------- | ------------------------------ |
| `update:modelValue` | `[value: string]`     | 输入值变化。                   |
| `input`             | `[value: string]`     | 原生 input 事件同步触发。      |
| `change`            | `[value: string]`     | 失焦或提交时触发。             |
| `clear`             | `[]`                  | 点击清空按钮。                 |
| `focus`             | `[event: FocusEvent]` | 获得焦点。                     |
| `blur`              | `[event: FocusEvent]` | 失去焦点。                     |
| `prepend`           | `[]`                  | 点击前缀按钮（prepend 插槽）。 |
| `append`            | `[]`                  | 点击后缀按钮（append 插槽）。  |

### 实例方法

| 方法     | 类型                       | 说明           |
| -------- | -------------------------- | -------------- |
| `input`  | `HTMLInputElement \| null` | 原生输入元素。 |
| `focus`  | `() => void`               | 聚焦。         |
| `blur`   | `() => void`               | 失焦。         |
| `select` | `() => void`               | 选中输入内容。 |
| `clear`  | `() => void`               | 清空输入。     |

### 插槽

| 插槽      | 参数 | 说明                                                      |
| --------- | ---- | --------------------------------------------------------- |
| `prepend` | —    | 左侧贴边按钮，例如协议前缀或筛选；点击触发 prepend 事件。 |
| `prefix`  | —    | 输入区左侧内容，例如搜索图标。                            |
| `suffix`  | —    | 输入区右侧内容，例如单位。                                |
| `append`  | —    | 右侧贴边按钮，例如搜索按钮；点击触发 append 事件。        |

### 类型定义

#### `InputSize`

输入框尺寸。

```ts
'sm' | 'md' | 'lg';
```
