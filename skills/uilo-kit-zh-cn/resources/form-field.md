---
name: uilo-kit-zh-cn-form-field
description: "标签、提示、错误与控件的组合容器。"
---
# UFormField 表单字段

- 包：`@uilo/kit-form-field`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/form-field
- 分类：表单

标签、提示、错误与控件的组合容器。

## 安装

```bash
pnpm add @uilo/kit-form-field
```

## 使用

```ts
import { UFormField } from '@uilo/kit-form-field';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { UFormField } from '@uilo/kit-form-field';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">标签与提示</h3>
      <UFormField
        v-slot="{ describedBy }"
        label="应用 ID"
        label-suffix="："
        hint="小写字母、数字与点"
        html-for="app-id"
      >
        <UInput id="app-id" :aria-describedby="describedBy" placeholder="com.example.app" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">必填字段</h3>
      <UFormField
        v-slot="{ describedBy, required }"
        label="邮箱"
        required
        required-mark="必填"
        html-for="email"
      >
        <UInput
          id="email"
          type="email"
          :required="required"
          :aria-describedby="describedBy"
          placeholder="dev@example.com"
        />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">错误状态</h3>
      <UFormField
        v-slot="{ describedBy, invalid }"
        label="回调地址"
        error="地址不合法"
        html-for="callback"
      >
        <UInput
          id="callback"
          :invalid="invalid"
          :aria-describedby="describedBy"
          model-value="ftp://"
        />
      </UFormField>
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-4);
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

### 标签、提示与错误

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
import { UInput } from '@uilo/kit-input';
import { UTextarea } from '@uilo/kit-textarea';
import { ref } from 'vue';

import { UFormField } from '@uilo/kit-form-field';

const name = ref('demo');
const description = ref('');
const callback = ref('');
</script>

<template>
  <div class="example-column">
    <UFormField html-for="custom-label" label-position="inline">
      <template #default="{ describedBy, labelledBy }">
        <UInput
          id="custom-label"
          :aria-labelledby="labelledBy"
          :aria-describedby="describedBy"
          placeholder="标签可包含图标与自定义内容"
        />
      </template>
      <template #label>
        <span class="field-label">
          自定义标签
          <UIcon name="info" size="sm" aria-label="说明" />
        </span>
      </template>
    </UFormField>
    <UFormField v-slot="{ describedBy }" label="发布说明" hint="支持 Markdown，最多 500 字">
      <UTextarea
        v-model="description"
        :rows="3"
        :aria-describedby="describedBy"
        placeholder="本次更新内容"
      />
    </UFormField>
    <UFormField
      v-slot="{ describedBy, invalid, required }"
      label="应用名"
      required
      error="名称已被占用"
      html-for="field-name"
    >
      <UInput
        id="field-name"
        v-model="name"
        :invalid="invalid"
        :required="required"
        :aria-describedby="describedBy"
      />
    </UFormField>
    <UFormField label="回调地址">
      <template #default="{ describedBy }">
        <UInput
          v-model="callback"
          :aria-describedby="describedBy"
          placeholder="https://example.com/callback"
        />
      </template>
      <template #message>
        <span class="field-message">
          <UIcon name="warning" size="sm" aria-hidden="true" />
          必须使用 HTTPS
        </span>
      </template>
    </UFormField>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
}

.field-label,
.field-message {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
}

.field-message {
  color: var(--uilo-color-state-warning-fg);
}
</style>
```

## API

### 属性

| 属性             | 类型                | 默认值  | 说明                          |
| ---------------- | ------------------- | ------- | ----------------------------- |
| `label?`         | `string`            | `''`    | 标签文本。                    |
| `labelSuffix?`   | `string`            | `''`    | 标签后缀，例如冒号。          |
| `hint?`          | `string`            | `''`    | 辅助说明，错误为空时展示。    |
| `error?`         | `string`            | `''`    | 错误文本，优先于 hint。       |
| `required?`      | `boolean`           | `false` | 是否显示必填标记。            |
| `requiredMark?`  | `string`            | `'*'`   | 必填标记文本。                |
| `htmlFor?`       | `string`            | `''`    | 关联控件的 id。               |
| `id?`            | `string`            | `—`     | 字段容器 id；未传时自动生成。 |
| `labelPosition?` | `FormLabelPosition` | `—`     | 覆盖表单容器的标签位置。      |
| `labelAlign?`    | `FormLabelAlign`    | `—`     | 覆盖表单容器的标签对齐。      |
| `labelWidth?`    | `string \| number`  | `—`     | 覆盖表单容器的标签宽度。      |
| `disabled?`      | `boolean`           | `false` | 是否禁用字段外观。            |

### 插槽

| 插槽      | 参数                                                                                                              | 说明                                        |
| --------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `default` | `describedBy: string`<br>`labelledBy: string`<br>`invalid: boolean`<br>`required: boolean`<br>`disabled: boolean` | 表单控件；作用域提供可访问性关联值。        |
| `label`   | —                                                                                                                 | 自定义标签内容，替代 label 文本。           |
| `message` | —                                                                                                                 | 自定义提示/错误内容，替代 hint/error 文本。 |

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
