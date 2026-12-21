---
name: uilo-kit-zh-cn-aspect-ratio
description: "按固定宽高比约束内容区域，宽度随容器变化，高度自动计算。"
---
# UAspectRatio 宽高比容器

- 包：`@uilo/kit-aspect-ratio`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/aspect-ratio
- 分类：布局

按固定宽高比约束内容区域，宽度随容器变化，高度自动计算。

## 安装

```bash
pnpm add @uilo/kit-aspect-ratio
```

## 使用

```ts
import { UAspectRatio } from '@uilo/kit-aspect-ratio';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

import { UAspectRatio } from '@uilo/kit-aspect-ratio';

const image = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#4f7cff"/><stop offset="1" stop-color="#22c55e"/></linearGradient></defs><rect width="320" height="180" fill="url(#g)"/></svg>',
)}`;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">16 : 9 内容框</h3>
      <UAspectRatio :ratio="16 / 9" class="ratio-demo">
        <div class="ratio-demo__content">16 : 9</div>
      </UAspectRatio>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">媒体填充</h3>
      <UAspectRatio :ratio="16 / 9" fit="cover" class="ratio-demo">
        <UImage :src="image" alt="蓝绿渐变示例" fit="cover" class="ratio-demo__media" />
      </UAspectRatio>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-640);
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

.ratio-demo {
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
}

.ratio-demo__media {
  width: 100%;
  height: 100%;
}

.ratio-demo__content {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### 常见比例

```vue
<script setup lang="ts">
import { UAspectRatio } from '@uilo/kit-aspect-ratio';

const ratios = [
  { label: '4 : 3', ratio: 4 / 3 },
  { label: '1 : 1', ratio: 1 },
  { label: '21 : 9', ratio: 21 / 9 },
];
</script>

<template>
  <div class="ratios-demo">
    <UAspectRatio v-for="item in ratios" :key="item.label" :ratio="item.ratio" class="ratio">
      <div class="ratio__content">{{ item.label }}</div>
    </UAspectRatio>
  </div>
</template>

<style scoped>
.ratios-demo {
  display: flex;
  align-items: flex-start;
  gap: var(--uilo-space-4);
}

.ratio {
  flex: 1;
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
}

.ratio__content {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
}
</style>
```

## API

### 属性

| 属性     | 类型                                       | 默认值   | 说明                                                     |
| -------- | ------------------------------------------ | -------- | -------------------------------------------------------- |
| `ratio?` | `number`                                   | `16 / 9` | 宽高比（宽 ÷ 高）。                                      |
| `tag?`   | `string`                                   | `'div'`  | 根元素标签。                                             |
| `fit?`   | `'cover' \| 'contain' \| 'fill' \| 'none'` | `—`      | 直接子级图片/视频/画布的填充方式；不传时不干预子级样式。 |

### 插槽

| 插槽      | 参数 | 说明               |
| --------- | ---- | ------------------ |
| `default` | —    | 填充比例框的内容。 |
