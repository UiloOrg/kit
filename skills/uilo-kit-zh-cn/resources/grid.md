---
name: uilo-kit-zh-cn-grid
description: "24 栏响应式网格：行控制间距、对齐与换行，列控制跨栏、偏移、移动、顺序与断点。"
---
# UGrid 网格布局

- 包：`@uilo/kit-grid`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/grid
- 分类：布局

24 栏响应式网格：行控制间距、对齐与换行，列控制跨栏、偏移、移动、顺序与断点。

## 安装

```bash
pnpm add @uilo/kit-grid
```

## 使用

```ts
import { UGrid } from '@uilo/kit-grid';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UGrid, UGridCol } from '@uilo/kit-grid';
</script>

<template>
  <UGrid :gutter="16">
    <UGridCol v-for="item in 4" :key="item" :span="6">
      <div class="grid-cell">span 6</div>
    </UGridCol>
  </UGrid>
</template>

<style scoped>
.grid-cell {
  padding: var(--uilo-space-3);
  color: var(--uilo-color-brand-700);
  text-align: center;
  background: var(--uilo-color-brand-100);
  border: var(--uilo-size-1) solid var(--uilo-color-brand-200);
  border-radius: var(--uilo-radius-md);
}
</style>
```

### 间距、偏移、顺序与响应式

```vue
<script setup lang="ts">
import { UGrid, UGridCol } from '@uilo/kit-grid';
</script>

<template>
  <div class="grid-features">
    <section class="demo-item">
      <h3 class="demo-item__title">列间距</h3>
      <UGrid :gutter="20">
        <UGridCol v-for="item in 4" :key="item" :span="6">
          <div class="grid-cell">span 6</div>
        </UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">偏移</h3>
      <UGrid :gutter="20">
        <UGridCol :span="6" :offset="6"><div class="grid-cell">offset 6</div></UGridCol>
        <UGridCol :span="6"><div class="grid-cell">span 6</div></UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">对齐</h3>
      <UGrid :gutter="20" justify="center" align="middle" tag="section" class="align-demo">
        <UGridCol :span="4"><div class="grid-cell">span 4</div></UGridCol>
        <UGridCol :span="4"><div class="grid-cell grid-cell--tall">span 4</div></UGridCol>
        <UGridCol :span="4"><div class="grid-cell">span 4</div></UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">响应式</h3>
      <UGrid :gutter="12">
        <UGridCol
          v-for="item in 4"
          :key="item"
          :xs="24"
          :sm="12"
          :md="{ span: 8, offset: 0 }"
          :lg="6"
          :xl="4"
        >
          <div class="grid-cell">响应式列</div>
        </UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">列移动</h3>
      <UGrid :gutter="20">
        <UGridCol :span="12" :push="12"><div class="grid-cell">push 12</div></UGridCol>
        <UGridCol :span="12" :pull="12"><div class="grid-cell">pull 12</div></UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">垂直间距</h3>
      <UGrid :gutter="[16, 16]">
        <UGridCol v-for="item in 8" :key="item" :span="6">
          <div class="grid-cell">span 6</div>
        </UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">列顺序</h3>
      <UGrid :gutter="12">
        <UGridCol :span="8" :order="3"><div class="grid-cell">order 3</div></UGridCol>
        <UGridCol :span="8" :order="1"><div class="grid-cell">order 1</div></UGridCol>
        <UGridCol :span="8" :order="2"><div class="grid-cell">order 2</div></UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义标签</h3>
      <UGrid :gutter="20">
        <UGridCol :span="12" tag="article">
          <div class="grid-cell">article</div>
        </UGridCol>
        <UGridCol :span="12" tag="section">
          <div class="grid-cell">section</div>
        </UGridCol>
      </UGrid>
    </section>
  </div>
</template>

<style scoped>
.grid-features {
  display: grid;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.grid-cell {
  padding: var(--uilo-space-3);
  color: var(--uilo-color-brand-700);
  text-align: center;
  background: var(--uilo-color-brand-100);
  border: var(--uilo-size-1) solid var(--uilo-color-brand-200);
  border-radius: var(--uilo-radius-md);
}

.grid-cell--tall {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(64 * var(--uilo-unit));
}

.align-demo {
  min-height: var(--uilo-size-96);
}
</style>
```

## API

### UGrid

#### 属性

| 属性       | 类型                                               | 默认值    | 说明                                      |
| ---------- | -------------------------------------------------- | --------- | ----------------------------------------- |
| `gutter?`  | `number \| [horizontal: number, vertical: number]` | `0`       | 列间距（px）；数组形式为 `[水平, 垂直]`。 |
| `justify?` | `GridJustify`                                      | `'start'` | 主轴对齐方式。                            |
| `align?`   | `GridAlign`                                        | `'top'`   | 交叉轴对齐方式。                          |
| `wrap?`    | `boolean`                                          | `true`    | 是否自动换行。                            |
| `tag?`     | `string`                                           | `'div'`   | 根元素标签。                              |

#### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 网格行或列内容。 |

### UGridCol

#### 属性

| 属性      | 类型                  | 默认值  | 说明                    |
| --------- | --------------------- | ------- | ----------------------- |
| `span?`   | `number`              | `24`    | 占据的栏数（0–24）。    |
| `offset?` | `number`              | `0`     | 左侧偏移栏数。          |
| `push?`   | `number`              | `0`     | 向右移动栏数。          |
| `pull?`   | `number`              | `0`     | 向左移动栏数。          |
| `order?`  | `number`              | `0`     | 栅格顺序。              |
| `xs?`     | `GridResponsiveValue` | `—`     | 超小屏（<768px）配置。  |
| `sm?`     | `GridResponsiveValue` | `—`     | 小屏（≥768px）配置。    |
| `md?`     | `GridResponsiveValue` | `—`     | 中屏（≥992px）配置。    |
| `lg?`     | `GridResponsiveValue` | `—`     | 大屏（≥1200px）配置。   |
| `xl?`     | `GridResponsiveValue` | `—`     | 超大屏（≥1920px）配置。 |
| `tag?`    | `string`              | `'div'` | 根元素标签。            |

#### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 网格行或列内容。 |

### 类型定义

#### `GridJustify`

主轴对齐方式。

```ts
'start' | 'center' | 'end' | 'space-around' | 'space-between' | 'space-evenly';
```

#### `GridAlign`

交叉轴对齐方式。

```ts
'top' | 'middle' | 'bottom';
```

#### `GridResponsiveValue`

响应式值：数字等价于只设置 `span`。

```ts
number | GridResponsive;
```

#### `GridResponsive`

响应式列配置。

| 字段      | 类型     | 默认值 | 说明           |
| --------- | -------- | ------ | -------------- |
| `span?`   | `number` | `—`    | 占据的栏数。   |
| `offset?` | `number` | `—`    | 左侧偏移栏数。 |
| `push?`   | `number` | `—`    | 向右移动栏数。 |
| `pull?`   | `number` | `—`    | 向左移动栏数。 |
| `order?`  | `number` | `—`    | 栅格顺序。     |
