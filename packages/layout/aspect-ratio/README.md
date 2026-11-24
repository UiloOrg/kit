# UAspectRatio 宽高比容器

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

按固定宽高比约束内容区域，宽度随容器变化，高度自动计算。

- 分类：布局
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-aspect-ratio](https://github.com/UiloOrg/kit-aspect-ratio)

## 安装

```bash
pnpm add @uilo/kit-aspect-ratio
```

## 使用

```vue
<script setup lang="ts">
import { UAspectRatio } from '@uilo/kit-aspect-ratio';
</script>

<template>
  <UAspectRatio :ratio="16 / 9" class="ratio-demo">
    <div class="ratio-demo__content">16 : 9</div>
  </UAspectRatio>
</template>

<style scoped>
.ratio-demo {
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
}

.ratio-demo__content {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
}
</style>
```

## 示例

- `BasicDemo.vue`：基础用法
- `RatiosDemo.vue`：常见比例

## API

### 属性

| 属性     | 类型     | 默认值   | 说明                |
| -------- | -------- | -------- | ------------------- |
| `ratio?` | `number` | `16 / 9` | 宽高比（宽 ÷ 高）。 |
| `tag?`   | `string` | `'div'`  | 根元素标签。        |

### 插槽

| 插槽      | 参数 | 说明               |
| --------- | ---- | ------------------ |
| `default` | —    | 填充比例框的内容。 |
