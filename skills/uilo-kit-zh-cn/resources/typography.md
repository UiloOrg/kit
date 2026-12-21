---
name: uilo-kit-zh-cn-typography
description: "统一标题、正文、说明与代码的字号、行高、色调和截断，保持页面层级一致。"
---
# UTypography 排版

- 包：`@uilo/kit-typography`
- 起始版本：0.2.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/typography
- 分类：基础

统一标题、正文、说明与代码的字号、行高、色调和截断，保持页面层级一致。

## 安装

```bash
pnpm add @uilo/kit-typography
```

## 使用

```ts
import { UTypography } from '@uilo/kit-typography';
```

## 示例

### BasicDemo

```vue
<script setup lang="ts">
import { UTypography } from '@uilo/kit-typography';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">标题层级</h3>
      <UTypography variant="display" as="h1">构建安静、可信的桌面体验</UTypography>
      <UTypography variant="h1" as="h2">页面标题</UTypography>
      <UTypography variant="h2" as="h3">区块标题</UTypography>
      <UTypography variant="h3" as="h4">小节标题</UTypography>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">正文与代码</h3>
      <UTypography>
        正文使用 13px 字号与 1.5 行高，适合桌面端紧凑阅读。长文本保持每行 60 到 80 个字符。
      </UTypography>
      <UTypography variant="caption">说明文字使用更小的字号与次要色调。</UTypography>
      <UTypography variant="code">pnpm add @uilo/kit-typography</UTypography>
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
</style>
```

### 色调、字重与截断

```vue
<script setup lang="ts">
import { UTypography } from '@uilo/kit-typography';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">色调</h3>
      <UTypography tone="primary">主要文本</UTypography>
      <UTypography tone="secondary">次要文本</UTypography>
      <UTypography tone="muted">弱化文本</UTypography>
      <UTypography tone="brand">品牌强调</UTypography>
      <UTypography tone="success">成功状态</UTypography>
      <UTypography tone="warning">警告状态</UTypography>
      <UTypography tone="danger">错误状态</UTypography>
      <div class="inverse">
        <UTypography tone="inverse">反色文本</UTypography>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">字重与语义标签</h3>
      <UTypography weight="regular">常规字重</UTypography>
      <UTypography weight="medium">中等字重</UTypography>
      <UTypography weight="semibold">半粗字重</UTypography>
      <UTypography as="strong">strong 语义强调</UTypography>
      <UTypography as="em">em 语义斜体</UTypography>
      <UTypography as="small">small 语义小字</UTypography>
      <UTypography as="blockquote">blockquote 引用内容</UTypography>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">截断与对齐</h3>
      <UTypography truncate>
        单行截断：这段文字足够长，用来演示超出容器宽度时自动显示省略号而不是换行。
      </UTypography>
      <UTypography :clamp="2">
        多行截断：这段文字会在两行之后停止显示，并自动添加省略号。适合卡片摘要、列表描述等需要限制高度的场景。
      </UTypography>
      <UTypography align="center">居中对齐</UTypography>
      <UTypography align="end">末尾对齐</UTypography>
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

.inverse {
  padding: var(--uilo-space-2);
  background: var(--uilo-color-neutral-900);
  border-radius: var(--uilo-radius-sm);
}
</style>
```

## API

### 属性

| 属性        | 类型                | 默认值      | 说明                         |
| ----------- | ------------------- | ----------- | ---------------------------- |
| `as?`       | `TypographyTag`     | `'p'`       | 渲染的语义标签。             |
| `variant?`  | `TypographyVariant` | `'body'`    | 字号与行高变体。             |
| `tone?`     | `TypographyTone`    | `'primary'` | 文本色调。                   |
| `weight?`   | `TypographyWeight`  | `—`         | 字重；默认随变体推导。       |
| `truncate?` | `boolean`           | `false`     | 单行截断并显示省略号。       |
| `clamp?`    | `number`            | `0`         | 多行截断行数；0 表示不截断。 |
| `align?`    | `TypographyAlign`   | `'start'`   | 文本对齐。                   |

### 插槽

| 插槽      | 参数 | 说明       |
| --------- | ---- | ---------- |
| `default` | —    | 文本内容。 |

### 类型定义

#### `TypographyTag`

允许渲染的语义标签。

```ts
| 'p'
  | 'span'
  | 'div'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'strong'
  | 'em'
  | 'small'
  | 'code'
  | 'pre'
  | 'blockquote'
```

#### `TypographyVariant`

排版语义变体。

```ts
'display' | 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'code';
```

#### `TypographyTone`

文本色调。

```ts
'primary' | 'secondary' | 'muted' | 'inverse' | 'brand' | 'success' | 'warning' | 'danger';
```

#### `TypographyWeight`

字重。

```ts
'regular' | 'medium' | 'semibold';
```

#### `TypographyAlign`

文本对齐。

```ts
'start' | 'center' | 'end';
```
