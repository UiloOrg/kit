---
name: uilo-kit-zh-cn-form
description: "表单容器：统一字段布局与标签位置，提供原生校验、提交、重置与 invalid 事件。"
---
# UForm 表单

- 包：`@uilo/kit-form`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/form
- 分类：表单

表单容器：统一字段布局与标签位置，提供原生校验、提交、重置与 invalid 事件。

## 安装

```bash
pnpm add @uilo/kit-form
```

## 使用

```ts
import { UForm } from '@uilo/kit-form';
```

## 示例

### 全部字段

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UCheckbox } from '@uilo/kit-checkbox';
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { UInputNumber } from '@uilo/kit-input-number';
import { URadioGroup } from '@uilo/kit-radio-group';
import { USelect } from '@uilo/kit-select';
import { USlider } from '@uilo/kit-slider';
import { USwitch } from '@uilo/kit-switch';
import { UTextarea } from '@uilo/kit-textarea';
import { UUpload, type UploadFile } from '@uilo/kit-upload';
import { ref } from 'vue';

import { UForm } from '@uilo/kit-form';

const name = ref('');
const description = ref('');
const type = ref('public');
const visibility = ref('all');
const quota = ref(10);
const limit = ref(40);
const notify = ref(true);
const agreed = ref(false);
const files = ref<UploadFile[]>([]);
const submitted = ref('');

const types = [
  { label: '公开', value: 'public' },
  { label: '企业内部', value: 'internal' },
];
const scopes = [
  { label: '所有人', value: 'all' },
  { label: '仅登录用户', value: 'signed-in' },
];

const submit = (): void => {
  submitted.value = '已提交';
};
</script>

<template>
  <UForm label-position="top" @submit="submit">
    <UFormField label="应用名称" html-for="all-name" required hint="小写字母、数字与点">
      <UInput id="all-name" v-model="name" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="应用类型">
      <URadioGroup v-model="type" :options="types" />
    </UFormField>
    <UFormField label="可见范围" html-for="all-visibility">
      <USelect id="all-visibility" v-model="visibility" :options="scopes" />
    </UFormField>
    <UFormField label="发布说明">
      <UTextarea v-model="description" :rows="3" placeholder="本次更新内容" />
    </UFormField>
    <UFormField label="版本配额">
      <UInputNumber v-model="quota" :min="1" :max="100" />
    </UFormField>
    <UFormField label="下载限速">
      <USlider v-model="limit" />
    </UFormField>
    <UFormField label="发布通知">
      <USwitch v-model="notify" label="通知" />
    </UFormField>
    <UFormField label="资源包">
      <UUpload v-model:file-list="files" accept=".zip" :max-count="2" />
    </UFormField>
    <UFormField label="协议">
      <UCheckbox v-model="agreed" label="我已阅读并同意开发者协议" />
    </UFormField>
    <div class="form-actions">
      <UButton type="submit" variant="primary">提交</UButton>
      <span v-if="submitted" class="form-status">{{ submitted }}</span>
    </div>
  </UForm>
</template>

<style scoped>
.form-actions {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
}

.form-status {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### 左侧标签

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { USelect } from '@uilo/kit-select';
import { USwitch } from '@uilo/kit-switch';
import { ref } from 'vue';

import { UForm } from '@uilo/kit-form';

const name = ref('com.example.app');
const visibility = ref('all');
const notify = ref(true);
const scopes = [
  { label: '所有人', value: 'all' },
  { label: '仅登录用户', value: 'signed-in' },
];
</script>

<template>
  <UForm label-position="left" label-width="96px">
    <UFormField label="应用名称" html-for="left-name">
      <UInput id="left-name" v-model="name" />
    </UFormField>
    <UFormField label="可见范围" html-for="left-visibility">
      <USelect id="left-visibility" v-model="visibility" :options="scopes" />
    </UFormField>
    <UFormField label="发布通知">
      <USwitch v-model="notify" label="通知" />
    </UFormField>
  </UForm>
</template>
```

### 行内布局

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { USelect } from '@uilo/kit-select';
import { ref } from 'vue';

import { UForm } from '@uilo/kit-form';

const keyword = ref('');
const type = ref('all');
const types = [
  { label: '全部', value: 'all' },
  { label: '应用', value: 'app' },
  { label: '组件', value: 'component' },
];
</script>

<template>
  <UForm label-position="inline">
    <UFormField label="关键词" html-for="inline-keyword">
      <UInput id="inline-keyword" v-model="keyword" placeholder="搜索应用" />
    </UFormField>
    <UFormField label="类型" html-for="inline-type">
      <USelect id="inline-type" v-model="type" :options="types" />
    </UFormField>
    <UButton type="submit" variant="primary">查询</UButton>
  </UForm>
</template>
```

### 原生校验与重置

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { ref } from 'vue';

import { UForm, type FormExpose } from '@uilo/kit-form';

const form = ref<FormExpose | null>(null);
const name = ref('');
const status = ref('');
const invalidCount = ref(0);

const validate = (): void => {
  status.value = form.value?.validate() ? '原生校验通过' : '原生校验未通过';
};

const submit = (): void => {
  status.value = '已提交';
};

const reset = (): void => {
  status.value = '已重置';
};
</script>

<template>
  <UForm
    id="validation-form"
    ref="form"
    name="profile"
    autocomplete="off"
    aria-label="账号表单"
    @submit="submit"
    @reset="reset"
    @invalid="invalidCount += 1"
  >
    <UFormField label="账号名称" html-for="validation-name" required hint="至少 3 个字符">
      <UInput
        id="validation-name"
        v-model="name"
        name="name"
        required
        :minlength="3"
        placeholder="输入账号名称"
      />
    </UFormField>
    <div class="form-actions">
      <UButton type="submit" variant="primary">提交</UButton>
      <UButton type="reset">重置</UButton>
      <UButton type="button" @click="validate">校验</UButton>
      <span v-if="status" class="form-status">{{ status }}</span>
      <span v-if="invalidCount" class="form-status">invalid {{ invalidCount }}</span>
    </div>
  </UForm>
</template>

<style scoped>
.form-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
}

.form-status {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

## API

### 属性

| 属性             | 类型                | 默认值    | 说明                                |
| ---------------- | ------------------- | --------- | ----------------------------------- |
| `labelPosition?` | `FormLabelPosition` | `'top'`   | 标签位置：上下、左右或行内。        |
| `labelWidth?`    | `string \| number`  | `—`       | 左右布局时的标签宽度（数字按 px）。 |
| `labelAlign?`    | `FormLabelAlign`    | `'right'` | 标签对齐方式。                      |
| `novalidate?`    | `boolean`           | `false`   | 是否关闭浏览器原生校验。            |
| `autocomplete?`  | `string`            | `''`      | 原生 autocomplete。                 |
| `name?`          | `string`            | `''`      | 原生 name。                         |

### 事件

| 事件      | 参数                     | 说明                                      |
| --------- | ------------------------ | ----------------------------------------- |
| `submit`  | `[event: Event]`         | 表单提交（已阻止默认跳转）。              |
| `reset`   | `[event: Event]`         | 表单重置。                                |
| `invalid` | `[element: HTMLElement]` | 原生 invalid 事件，每次失败控件触发一次。 |

### 实例方法

| 方法             | 类型                      | 说明                                             |
| ---------------- | ------------------------- | ------------------------------------------------ |
| `root`           | `HTMLFormElement \| null` | 原生表单元素。                                   |
| `submit`         | `void`                    | 触发原生提交；会触发 `submit` 事件。             |
| `reset`          | `void`                    | 重置表单原生状态。                               |
| `validate`       | `boolean`                 | 执行原生校验；返回是否通过。                     |
| `reportValidity` | `boolean`                 | 执行原生校验并请求浏览器展示错误；返回是否通过。 |

### 插槽

| 插槽      | 参数 | 说明       |
| --------- | ---- | ---------- |
| `default` | —    | 表单字段。 |

### 类型定义

#### `FormLabelPosition`

表单标签位置：上下、左右、行内。

```ts
'top' | 'left' | 'inline';
```

#### `FormLabelAlign`

表单标签对齐方式。

```ts
'left' | 'right';
```
