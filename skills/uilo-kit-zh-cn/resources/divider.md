---
name: uilo-kit-zh-cn-divider
description: "分隔内容区域，支持文本、线型、对齐与间距。"
---
# UDivider 分割线

- 包：`@uilo/kit-divider`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/divider
- 分类：布局

分隔内容区域，支持文本、线型、对齐与间距。

## 安装

```bash
pnpm add @uilo/kit-divider
```

## 使用

```ts
import { UDivider } from '@uilo/kit-divider';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UDivider } from '@uilo/kit-divider';
</script>

<template>
  <div class="divider-basic">
    <p>基础分割线用于划分内容区块，不携带额外文案。</p>
    <UDivider />
    <p>分割线会自动继承容器宽度，并与上下内容保持间距。</p>
  </div>
</template>

<style scoped>
.divider-basic {
  display: grid;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-relaxed);
}

.divider-basic p {
  margin: 0;
}
</style>
```

### 文字、虚线、对齐与自定义内容

```vue
<script setup lang="ts">
import { UDivider } from '@uilo/kit-divider';
</script>

<template>
  <div class="divider-features">
    <section class="demo-item">
      <h3 class="demo-item__title">中间文字</h3>
      <UDivider text="分组标题" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">虚线</h3>
      <UDivider dashed />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">垂直分割线</h3>
      <div class="divider-features__row">
        <span>编辑</span>
        <UDivider orientation="vertical" />
        <span>预览</span>
        <UDivider orientation="vertical" dashed />
        <span>分享</span>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">文本对齐</h3>
      <UDivider text="左对齐" text-align="start" size="sm" />
      <UDivider text="右对齐" text-align="end" size="sm" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">点状</h3>
      <UDivider variant="dotted" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义内容</h3>
      <UDivider>
        <span class="divider-features__badge">新版本</span>
      </UDivider>
    </section>
  </div>
</template>

<style scoped>
.divider-features {
  display: grid;
  gap: var(--uilo-space-4);
}

.divider-features__row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  height: var(--uilo-size-32);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.divider-features__badge {
  padding: calc(var(--uilo-space-1) / 2) var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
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

| 属性           | 类型                              | 默认值         | 说明                                                     |
| -------------- | --------------------------------- | -------------- | -------------------------------------------------------- |
| `orientation?` | `DividerOrientation`              | `'horizontal'` | 分割线方向：`horizontal` 为水平线，`vertical` 为垂直线。 |
| `text?`        | `string`                          | `''`           | 中间文本。                                               |
| `dashed?`      | `boolean`                         | `false`        | 是否虚线。                                               |
| `variant?`     | `'solid' \| 'dashed' \| 'dotted'` | `—`            | 线型；优先于 `dashed`。                                  |
| `textAlign?`   | `'start' \| 'center' \| 'end'`    | `'center'`     | 文本位置。                                               |
| `size?`        | `'sm' \| 'md' \| 'lg'`            | `—`            | 水平分割线间距。                                         |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 自定义中间内容。 |

### 类型定义

#### `DividerOrientation`

分割线方向。

```ts
'horizontal' | 'vertical';
```
