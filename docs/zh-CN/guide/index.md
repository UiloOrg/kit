# 指南

Uilo Kit 是面向桌面端的基础组件库：中性表面、紧凑密度、单一强调色，所有视觉由 `--uilo-*` token 驱动。

## 开始之前

- Vue 3.5+
- 现代浏览器（Chromium / WebKit 最近两个大版本）

## 安装

按需安装单个组件：

```bash
pnpm add @uilo/kit-badge
```

或安装聚合包：

```bash
pnpm add @uilo/kit
```

## 使用

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <UBadge variant="success" label="已发布" />
</template>
```

## 下一步

- [快速开始](/zh-CN/guide/getting-started)
- [设计原则](/zh-CN/guide/design)
- [主题定制](/zh-CN/guide/theme)
- [全局配置](/zh-CN/guide/config)
- [国际化](/zh-CN/guide/i18n)
- [组件总览](/zh-CN/components/)
- [演练场](/zh-CN/playground)
