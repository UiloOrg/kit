---
name: uilo-kit-zh-cn-button-group
description: "紧贴排列的按钮组，共享边框与圆角。"
---
# UButtonGroup 按钮组

- 包：`@uilo/kit-button-group`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/button-group
- 分类：基础

紧贴排列的按钮组，共享边框与圆角。

## 安装

```bash
pnpm add @uilo/kit-button-group
```

## 使用

```ts
import { UButtonGroup } from '@uilo/kit-button-group';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UButtonGroup } from '@uilo/kit-button-group';
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">基础分组</h3>
    <UButtonGroup label="视图切换">
      <UButton>日</UButton>
      <UButton>周</UButton>
      <UButton>月</UButton>
    </UButtonGroup>
  </section>
</template>

<style scoped>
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
</style>
```

### 尺寸、层级、纵向与满宽

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UButtonGroup } from '@uilo/kit-button-group';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">小尺寸</h3>
      <UButtonGroup size="sm" variant="secondary" label="小尺寸">
        <UButton>左对齐</UButton>
        <UButton>居中</UButton>
        <UButton>右对齐</UButton>
      </UButtonGroup>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">纵向排列</h3>
      <UButtonGroup size="lg" variant="primary" label="纵向排列" vertical>
        <UButton>复制</UButton>
        <UButton>粘贴</UButton>
        <UButton>删除</UButton>
      </UButtonGroup>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">占满宽度</h3>
      <UButtonGroup block label="占满宽度">
        <UButton>取消</UButton>
        <UButton variant="primary">保存</UButton>
      </UButtonGroup>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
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

| 属性        | 类型                 | 默认值  | 说明                                           |
| ----------- | -------------------- | ------- | ---------------------------------------------- |
| `size?`     | `ButtonGroupSize`    | `—`     | 组内按钮的统一尺寸；不传时使用全局默认尺寸。   |
| `variant?`  | `ButtonGroupVariant` | `—`     | 组内按钮的统一视觉层级；不传时由按钮自身决定。 |
| `block?`    | `boolean`            | `false` | 是否占满父容器宽度。                           |
| `vertical?` | `boolean`            | `false` | 是否纵向排列。                                 |
| `label?`    | `string`             | `''`    | 可访问名称。                                   |

### 插槽

| 插槽      | 参数 | 说明   |
| --------- | ---- | ------ |
| `default` | —    | 按钮。 |

### 类型定义

#### `ButtonGroupSize`

按钮组尺寸（与按钮的 `size` 取值一致）。

```ts
'sm' | 'md' | 'lg';
```

#### `ButtonGroupVariant`

按钮组变体（与按钮的 `variant` 取值一致）。

```ts
'primary' | 'secondary' | 'ghost' | 'danger';
```
