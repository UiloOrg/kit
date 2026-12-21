---
name: uilo-kit-zh-cn-label
description: "表单字段的说明标签。"
---
# ULabel 标签

- 包：`@uilo/kit-label`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/label
- 分类：表单

表单字段的说明标签。

## 安装

```bash
pnpm add @uilo/kit-label
```

## 使用

```ts
import { ULabel } from '@uilo/kit-label';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { ULabel } from '@uilo/kit-label';

const id = 'demo-name';
</script>

<template>
  <div class="example-column">
    <ULabel :html-for="id" text="名称" label-suffix="：" required />
    <UInput :id="id" placeholder="点击标签会聚焦此输入框" />
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: var(--uilo-size-420);
}
</style>
```

### 关联与自定义内容

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
import { UInput } from '@uilo/kit-input';

import { ULabel } from '@uilo/kit-label';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">默认尺寸</h3>
      <div class="example-row">
        <ULabel text="小号" size="sm" />
        <ULabel text="默认" size="md" />
        <ULabel text="大号" size="lg" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">关联输入框</h3>
      <ULabel html-for="label-input" text="用户名" required />
      <UInput id="label-input" placeholder="点击标签会聚焦此输入框" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">后缀与自定义必填标记</h3>
      <ULabel text="邮箱" label-suffix="：" required required-mark="必填" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用与无效状态</h3>
      <div class="example-row">
        <ULabel text="只读字段" disabled />
        <ULabel text="校验失败" invalid required />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义内容</h3>
      <ULabel>
        <UIcon name="user" size="sm" aria-hidden="true" />
        自定义标签内容
      </ULabel>
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.example-row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-4);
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

## API

### 属性

| 属性            | 类型        | 默认值  | 说明                           |
| --------------- | ----------- | ------- | ------------------------------ |
| `text?`         | `string`    | `''`    | 标签文本；使用默认插槽时忽略。 |
| `htmlFor?`      | `string`    | `''`    | 关联的控件 id。                |
| `labelSuffix?`  | `string`    | `''`    | 标签后缀，例如冒号。           |
| `required?`     | `boolean`   | `false` | 是否必填。                     |
| `requiredMark?` | `string`    | `'*'`   | 必填标记文本。                 |
| `disabled?`     | `boolean`   | `false` | 是否禁用外观。                 |
| `invalid?`      | `boolean`   | `false` | 是否为无效状态。               |
| `id?`           | `string`    | `—`     | 原生 id。                      |
| `size?`         | `LabelSize` | `'md'`  | 文字尺寸。                     |

### 插槽

| 插槽      | 参数 | 说明       |
| --------- | ---- | ---------- |
| `default` | —    | 标签内容。 |

### 类型定义

#### `LabelSize`

标签尺寸。

```ts
'sm' | 'md' | 'lg';
```
