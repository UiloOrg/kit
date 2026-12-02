# 布局与密度

Uilo Kit 面向高密度桌面界面。布局与间距和组件共用同一套 token。

## 密度

| 元素       | 数值       |
| ---------- | ---------- |
| 正文       | 13px / 1.5 |
| 控件 sm    | 28px       |
| 控件 md    | 32px       |
| 控件 lg    | 36px       |
| 触屏点击区 | 44px       |

工具栏与表格用 `sm`，默认用 `md`，主表单用 `lg`。同一区域不要混用超过两种控件尺寸。

## 间距

刻度为 `4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64`。优先用 `gap`，不要用 margin 拼间距。

| 场景         | 间距    |
| ------------ | ------- |
| 图标与文字   | 8       |
| 表单字段间距 | 16      |
| 卡片内边距   | 16 / 24 |
| 区块间距     | 32 / 48 |
| 页面内边距   | 24 / 32 |

## 页面骨架

```vue
<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">工作区</UAppHeader>
    <UAppShell>
      <UAppAside class="shell__aside" width="240px">导航</UAppAside>
      <UAppMain class="shell__main">内容</UAppMain>
    </UAppShell>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: 320px;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
  overflow: hidden;
}

.shell__header {
  border-bottom: 1px solid var(--uilo-color-border-subtle);
}

.shell__aside {
  padding: var(--uilo-space-4);
  border-right: 1px solid var(--uilo-color-border-subtle);
}

.shell__main {
  padding: var(--uilo-space-6);
  background: var(--uilo-color-bg-canvas);
}
</style>
```

## 内容宽度

| 场景     | 宽度          |
| -------- | ------------- |
| 设置面板 | 560 / 720px   |
| 文档正文 | 760px 行长    |
| 完整应用 | 1200 / 1440px |

侧栏使用 240 或 280px，内容内边距保持 24–32px；低于 960px 时先折叠为单列。

## 响应式规则

- 先折叠导航，再压缩内容。
- 表格保持横向滚动，不要挤压列宽。
- 低于 640px 时表单操作按钮改为纵向排列。
- 桌面控件不缩小到 28px 以下，移动端点击区不小于 44px。

## 下一步

- [Design tokens](/zh-CN/guide/tokens)
- [图标与排版](/zh-CN/guide/icons-typography)
- [组件组合](/zh-CN/guide/composition)
