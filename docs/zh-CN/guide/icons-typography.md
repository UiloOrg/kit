# 图标与排版

<PackageDocLink
  title="图标 API 与全部预置图标"
  href="/zh-CN/components/icon"
  description="属性、插槽与预置图标列表以组件文档为准。"
/>

<PackageDocLink
  title="排版变体与 API"
  href="/zh-CN/components/typography"
  description="变体、属性与示例以组件文档为准。"
/>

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

完整属性、插槽与预置图标列表见[组件文档](/zh-CN/components/icon)。

规则：

- 只有图标的交互元素必须传 `label`。
- 文字旁的装饰图标不传 `label`。
- 优先用预置图标，确需自定义时再用插槽。
- 不使用 emoji 当图标。

## 排版

`UTypography` 把字号刻度映射到语义角色。完整变体、属性与示例见[组件文档](/zh-CN/components/typography)。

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

<script setup>
import PackageDocLink from '../../.vitepress/components/PackageDocLink.vue';
</script>
