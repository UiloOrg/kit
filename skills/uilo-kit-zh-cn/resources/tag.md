---
name: uilo-kit-zh-cn-tag
description: "轻量分类与状态标记，支持语义色、尺寸、可关闭、可点击与图标。"
---
# UTag 标签

- 包：`@uilo/kit-tag`
- 起始版本：0.2.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/tag
- 分类：基础

轻量分类与状态标记，支持语义色、尺寸、可关闭、可点击与图标。

## 安装

```bash
pnpm add @uilo/kit-tag
```

## 使用

```ts
import { UTag } from '@uilo/kit-tag';
```

## 示例

### BasicDemo

```vue
<script setup lang="ts">
import { UTag } from '@uilo/kit-tag';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">语义类型</h3>
      <div class="tag-row">
        <UTag>默认</UTag>
        <UTag variant="brand">品牌</UTag>
        <UTag variant="info">进行中</UTag>
        <UTag variant="success">已发布</UTag>
        <UTag variant="warning">待审核</UTag>
        <UTag variant="danger">失败</UTag>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">尺寸</h3>
      <div class="tag-row">
        <UTag size="sm" variant="brand">小尺寸</UTag>
        <UTag variant="brand">中尺寸</UTag>
      </div>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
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

.tag-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
```

### 交互与外观

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTag } from '@uilo/kit-tag';

const tags = ref(['前端', '设计系统', '可访问性']);
const clicked = ref('');

const remove = (tag: string): void => {
  tags.value = tags.value.filter((item) => item !== tag);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">可关闭</h3>
      <div class="tag-row">
        <UTag
          v-for="tag in tags"
          :key="tag"
          closable
          :close-label="`移除 ${tag}`"
          @close="remove(tag)"
        >
          {{ tag }}
        </UTag>
        <span v-if="tags.length === 0" class="hint">已全部移除</span>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">可点击</h3>
      <div class="tag-row">
        <UTag variant="brand" clickable @click="clicked = '品牌'">品牌</UTag>
        <UTag variant="info" clickable @click="clicked = '进行中'">进行中</UTag>
        <UTag clickable disabled>禁用</UTag>
        <span v-if="clicked" class="hint">已选择：{{ clicked }}</span>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">外观</h3>
      <div class="tag-row">
        <UTag variant="success" round>胶囊</UTag>
        <UTag variant="warning" :bordered="false">无边框</UTag>
        <UTag variant="brand">
          <template #icon>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M8 2v12M2 8h12" stroke-linecap="round" />
            </svg>
          </template>
          新建
        </UTag>
      </div>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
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

.tag-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.hint {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性          | 类型         | 默认值      | 说明                                             |
| ------------- | ------------ | ----------- | ------------------------------------------------ |
| `variant?`    | `TagVariant` | `'neutral'` | 语义类型。                                       |
| `size?`       | `TagSize`    | `'md'`      | 尺寸。                                           |
| `closable?`   | `boolean`    | `false`     | 是否显示关闭按钮。                               |
| `closeLabel?` | `string`     | `''`        | 关闭按钮的无障碍名称；默认取当前语言的“移除”。   |
| `disabled?`   | `boolean`    | `false`     | 是否禁用交互。                                   |
| `round?`      | `boolean`    | `false`     | 是否使用胶囊圆角。                               |
| `bordered?`   | `boolean`    | `true`      | 是否显示边框。                                   |
| `clickable?`  | `boolean`    | `false`     | 是否作为可点击标签；开启后提供键盘与 role 支持。 |

### 事件

| 事件    | 参数                                   | 说明                                 |
| ------- | -------------------------------------- | ------------------------------------ |
| `click` | `[event: MouseEvent \| KeyboardEvent]` | 点击标签。                           |
| `close` | `[]`                                   | 点击关闭按钮；是否移除由调用方决定。 |

### 插槽

| 插槽      | 参数 | 说明       |
| --------- | ---- | ---------- |
| `default` | —    | 标签内容。 |
| `icon`    | —    | 前置图标。 |

### 类型定义

#### `TagVariant`

标签语义类型。

```ts
'neutral' | 'brand' | 'info' | 'success' | 'warning' | 'danger';
```

#### `TagSize`

标签尺寸。

```ts
'sm' | 'md';
```
