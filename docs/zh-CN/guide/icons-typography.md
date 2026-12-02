# 图标与排版

## 图标

`UIcon` 渲染 24×24 网格、2px 描边的预置 SVG，也可以通过默认插槽传入自定义 SVG。

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <UIcon name="search" label="搜索" />
  <UIcon name="settings" size="lg" />
  <UIcon name="check" :size="16" color="var(--uilo-color-state-success)" label="完成" />
</template>
```

| 属性          | 说明                                       |
| ------------- | ------------------------------------------ |
| `name`        | 预置图标名称                               |
| `size`        | `sm`（16）/ `md`（20）/ `lg`（24）或像素值 |
| `color`       | 任意 CSS 颜色；不传时继承文字颜色          |
| `strokeWidth` | SVG 描边宽度                               |
| `spin`        | 加载态持续旋转                             |
| `label`       | 可访问名称；不传时按装饰性图标处理         |

规则：

- 只有图标的交互元素必须传 `label`。
- 文字旁的装饰图标不传 `label`。
- 优先用预置图标，确需自定义时再用插槽。
- 不使用 emoji 当图标。

## 排版

`UTypography` 把字号刻度映射到语义角色。

| 变体      | 角色       | 字号 / 行高 |
| --------- | ---------- | ----------- |
| `display` | 宣传主标题 | 32 / 40     |
| `h1`      | 页面标题   | 24 / 32     |
| `h2`      | 区块标题   | 20 / 28     |
| `h3`      | 小节标题   | 16 / 24     |
| `body`    | 正文       | 13 / 19     |
| `caption` | 辅助说明   | 12 / 18     |
| `code`    | 行内代码   | 等宽，12–13 |

```vue
<script setup lang="ts">
import { UTypography } from '@uilo/kit-typography';
</script>

<template>
  <UTypography variant="h1" as="h2">版本设置</UTypography>
  <UTypography>正文保持 13px，适配桌面紧凑阅读。</UTypography>
  <UTypography variant="caption">改动将在下次启动时生效。</UTypography>
</template>
```

## 规则

- 每页只有一个 `h1`，不跳级使用标题。
- 正文固定 13px；辅助说明用 `caption`，不要用它承载主要内容。
- 字重只用 400、500、600。
- 表格与数值使用等宽数字。
