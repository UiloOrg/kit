---
name: uilo-kit-zh-cn-badge
description: "状态与分类标签，支持圆点模式。"
---
# UBadge 徽标

- 包：`@uilo/kit-badge`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/badge
- 分类：基础

状态与分类标签，支持圆点模式。

## 安装

```bash
pnpm add @uilo/kit-badge
```

## 使用

```ts
import { UBadge } from '@uilo/kit-badge';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础徽标</h3>
      <UBadge label="默认" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">内测状态</h3>
      <UBadge variant="info" label="内测" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">成功状态</h3>
      <UBadge variant="success" label="已发布" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">进行中状态</h3>
      <UBadge variant="warning" label="审核中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">危险状态</h3>
      <UBadge variant="danger" label="失败" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">运行状态</h3>
      <UBadge variant="success" dot label="运行中" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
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

### 数值、显隐与提示

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="badge-features">
    <section class="demo-item">
      <h3 class="demo-item__title">数值徽标</h3>
      <UBadge :value="120" :max="99" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">显隐控制</h3>
      <UBadge label="可见" :hidden="false" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">悬停提示</h3>
      <UBadge :value="8" title="8 条未读消息" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">装饰圆点</h3>
      <UBadge variant="danger" dot />
    </section>
  </div>
</template>

<style scoped>
.badge-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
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

### 数值与颜色

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">小数值</h3>
      <UBadge :value="8" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">大数值</h3>
      <UBadge :value="120" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">零值</h3>
      <UBadge :value="0" show-zero />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义颜色</h3>
      <UBadge :value="3" color="var(--uilo-color-action-primary)" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">点状徽标</h3>
      <UBadge dot variant="success" label="运行中" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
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

| 属性        | 类型               | 默认值      | 说明                               |
| ----------- | ------------------ | ----------- | ---------------------------------- |
| `variant?`  | `BadgeVariant`     | `'neutral'` | 语义类型。                         |
| `dot?`      | `boolean`          | `false`     | 只显示状态圆点。                   |
| `label?`    | `string`           | `''`        | 文本内容。                         |
| `value?`    | `number \| string` | `—`         | 数值或短文本；设置后优先于 label。 |
| `max?`      | `number`           | `99`        | 数字上限，超出显示 `${max}+`。     |
| `showZero?` | `boolean`          | `false`     | value 为 0 时是否显示。            |
| `hidden?`   | `boolean`          | `false`     | 是否隐藏。                         |
| `color?`    | `string`           | `—`         | 自定义背景色；文字使用反色。       |
| `title?`    | `string`           | `''`        | 原生悬停提示文本。                 |

### 插槽

| 插槽      | 参数 | 说明         |
| --------- | ---- | ------------ |
| `default` | —    | 自定义内容。 |

### 类型定义

#### `BadgeVariant`

徽标语义。

```ts
'neutral' | 'info' | 'success' | 'warning' | 'danger';
```
