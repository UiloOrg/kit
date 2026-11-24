# UAppShell 应用骨架

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

页面级骨架布局：由页头、侧栏、主内容与页脚组合；含页头或页脚时自动纵向排列，其余情况横向排列。

- 分类：布局
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-app-shell](https://github.com/UiloOrg/kit-app-shell)

## 安装

```bash
pnpm add @uilo/kit-app-shell
```

## 使用

```vue
<script setup lang="ts">
import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">页头</UAppHeader>
    <UAppShell>
      <UAppAside class="shell__aside" width="160px">侧栏</UAppAside>
      <UAppMain class="shell__main">主内容</UAppMain>
    </UAppShell>
    <UAppFooter class="shell__footer">页脚</UAppFooter>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: 280px;
  overflow: hidden;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.shell__header,
.shell__footer,
.shell__aside {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

## 示例

- `BasicDemo.vue`：基础骨架
- `MenuLayoutDemo.vue`：侧栏菜单布局

## API

### UAppAside

#### 属性

| 属性     | 类型     | 默认值    | 说明                  |
| -------- | -------- | --------- | --------------------- |
| `width?` | `string` | `'300px'` | 宽度，任意 CSS 长度。 |
| `tag?`   | `string` | `'aside'` | 根元素标签。          |

#### 插槽

| 插槽      | 参数 | 说明     |
| --------- | ---- | -------- |
| `default` | —    | 子元素。 |

### UAppFooter

#### 属性

| 属性      | 类型     | 默认值     | 说明                  |
| --------- | -------- | ---------- | --------------------- |
| `height?` | `string` | `'60px'`   | 高度，任意 CSS 长度。 |
| `tag?`    | `string` | `'footer'` | 根元素标签。          |

#### 插槽

| 插槽      | 参数 | 说明     |
| --------- | ---- | -------- |
| `default` | —    | 子元素。 |

### UAppHeader

#### 属性

| 属性      | 类型     | 默认值     | 说明                  |
| --------- | -------- | ---------- | --------------------- |
| `height?` | `string` | `'60px'`   | 高度，任意 CSS 长度。 |
| `tag?`    | `string` | `'header'` | 根元素标签。          |

#### 插槽

| 插槽      | 参数 | 说明     |
| --------- | ---- | -------- |
| `default` | —    | 子元素。 |

### UAppMain

#### 属性

| 属性   | 类型     | 默认值   | 说明         |
| ------ | -------- | -------- | ------------ |
| `tag?` | `string` | `'main'` | 根元素标签。 |

#### 插槽

| 插槽      | 参数 | 说明     |
| --------- | ---- | -------- |
| `default` | —    | 子元素。 |

### UAppShell

#### 属性

| 属性         | 类型               | 默认值  | 说明         |
| ------------ | ------------------ | ------- | ------------ |
| `direction?` | `AppShellDirection | 'auto'` | `'auto'`     | 排列方向；默认为 `auto`，含页头或页脚时自动纵向排列。 |
| `tag?`       | `string`           | `'div'` | 根元素标签。 |

#### 插槽

| 插槽      | 参数 | 说明     |
| --------- | ---- | -------- |
| `default` | —    | 子元素。 |

### 类型定义

#### `AppShellDirection`

骨架排列方向。

```ts
'horizontal' | 'vertical';
```
