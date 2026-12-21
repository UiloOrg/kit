---
name: uilo-kit-zh-cn-card
description: "内容分组容器，支持头部、操作、封面、主体与底部插槽。"
---
# UCard 卡片

- 包：`@uilo/kit-card`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/card
- 分类：布局

内容分组容器，支持头部、操作、封面、主体与底部插槽。

## 安装

```bash
pnpm add @uilo/kit-card
```

## 使用

```ts
import { UCard } from '@uilo/kit-card';
```

## 示例

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UImage } from '@uilo/kit-image';

import { UCard } from '@uilo/kit-card';

const cover = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 150"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#4f7cff"/><stop offset="1" stop-color="#22c55e"/></linearGradient></defs><rect width="320" height="150" fill="url(#g)"/></svg>',
)}`;
</script>

<template>
  <div class="example-grid">
    <UCard title="演示应用" subtitle="已安装 1.2.0" variant="raised">
      <template #extra><UButton size="sm" variant="ghost">更多</UButton></template>
      卡片主体内容，用于分组相关信息和操作。
      <template #footer>
        <UButton variant="primary" size="sm">启动</UButton>
        <UButton size="sm">卸载</UButton>
      </template>
    </UCard>
    <UCard title="纯色卡片" variant="plain" padding="sm"> 无边框的次要信息容器。 </UCard>
    <UCard title="无内边距" padding="none">
      <div class="example-panel">自定义内容区域</div>
    </UCard>
    <UCard title="封面卡片" subtitle="悬停抬升" hoverable>
      <template #cover
        ><UImage class="card-cover" :src="cover" alt="蓝绿渐变封面" fit="cover"
      /></template>
      带封面的卡片用于展示图片与相关信息。
    </UCard>
  </div>
</template>

<style scoped>
.example-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(var(--uilo-size-220), 1fr));
  gap: var(--uilo-space-4);
}

.card-cover {
  width: 100%;
  aspect-ratio: 32 / 15;
}

.example-panel {
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-subtle);
}
</style>
```

## API

### 属性

| 属性         | 类型                                | 默认值       | 说明             |
| ------------ | ----------------------------------- | ------------ | ---------------- |
| `title?`     | `string`                            | `''`         | 标题。           |
| `subtitle?`  | `string`                            | `''`         | 副标题。         |
| `variant?`   | `'outlined' \| 'plain' \| 'raised'` | `'outlined'` | 视觉变体。       |
| `padding?`   | `'none' \| 'sm' \| 'md' \| 'lg'`    | `'md'`       | 内边距。         |
| `hoverable?` | `boolean`                           | `false`      | 悬停时是否抬升。 |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `cover`   | —    | 顶部封面。       |
| `header`  | —    | 头部自定义内容。 |
| `extra`   | —    | 头部右侧操作。   |
| `default` | —    | 主体内容。       |
| `footer`  | —    | 底部操作。       |
