---
name: uilo-kit-zh-cn-dropdown
description: "触发器展开的操作菜单，支持分组、键盘导航、自定义内容与列表语义。"
---
# UDropdown 下拉菜单

- 包：`@uilo/kit-dropdown`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/dropdown
- 分类：浮层

触发器展开的操作菜单，支持分组、键盘导航、自定义内容与列表语义。

## 安装

```bash
pnpm add @uilo/kit-dropdown
```

## 使用

```ts
import { UDropdown } from '@uilo/kit-dropdown';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDropdown } from '@uilo/kit-dropdown';

const open = ref(false);
const items = [
  { key: 'edit', label: '编辑' },
  { key: 'delete', label: '删除', danger: true },
];
</script>

<template>
  <UDropdown v-model:open="open" :items="items" label="更多操作">
    <UButton size="sm">更多</UButton>
  </UDropdown>
</template>
```

### 自定义面板

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDropdown } from '@uilo/kit-dropdown';

const open = ref(false);
const items = ['编辑', '删除'];
</script>

<template>
  <UDropdown
    v-model:open="open"
    manual
    block
    match-width
    panel-class="dropdown-content-demo"
    panel-id="dropdown-content-demo"
    content-role="listbox"
    :aria-multiselectable="false"
  >
    <UButton block variant="secondary" @click="open = !open">打开自定义面板</UButton>
    <template #content>
      <UButton v-for="item in items" :key="item" block variant="ghost" @click="open = false">
        {{ item }}
      </UButton>
    </template>
  </UDropdown>
</template>
```

### 分组菜单

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDropdown, type DropdownItem } from '@uilo/kit-dropdown';

const open = ref(false);
const items: DropdownItem[] = [
  { key: 'edit', label: '编辑', group: '操作' },
  { key: 'duplicate', label: '复制', group: '操作' },
  { key: 'archive', label: '归档', group: '危险操作' },
  { key: 'delete', label: '删除', group: '危险操作', danger: true },
];
</script>

<template>
  <UDropdown v-model:open="open" :items="items" label="分组菜单">
    <UButton size="sm">更多</UButton>
    <template #item="{ item }">
      <span class="menu-item" :class="{ 'is-danger': item.danger }">
        {{ item.label }}
        <span v-if="item.danger" class="menu-item__tag">危险</span>
      </span>
    </template>
  </UDropdown>
</template>

<style scoped>
.menu-item {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.menu-item__tag {
  padding: 0 var(--uilo-space-1);
  border-radius: var(--uilo-radius-xs);
  background: var(--uilo-color-state-danger);
  color: var(--uilo-color-text-inverse);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性                   | 类型                                                         | 默认值           | 说明                                           |
| ---------------------- | ------------------------------------------------------------ | ---------------- | ---------------------------------------------- |
| `appendTo?`            | `OverlayTarget`                                              | `—`              | 挂载位置；默认使用全局 overlay 容器。          |
| `inline?`              | `boolean`                                                    | `false`          | 内联渲染在文档流中，用于文档或嵌入式预览。     |
| `items?`               | `DropdownItem[]`                                             | `[]`             | 菜单项。                                       |
| `open?`                | `boolean`                                                    | `false`          | 是否展开。                                     |
| `placement?`           | `'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end'` | `'bottom-start'` | 对齐方式。                                     |
| `adaptive?`            | `boolean`                                                    | `true`           | 空间不足时是否自动翻转。                       |
| `label?`               | `string`                                                     | `''`             | 可访问名称。                                   |
| `manual?`              | `boolean`                                                    | `false`          | 是否由外部控制展开（点击触发元素不自动切换）。 |
| `matchWidth?`          | `boolean`                                                    | `false`          | 面板最小宽度是否与触发元素一致。               |
| `dock?`                | `'bottom'`                                                   | `—`              | 将面板停靠到视口底部（移动端底部面板）。       |
| `lockScroll?`          | `boolean`                                                    | `false`          | 面板打开时是否锁定页面滚动。                   |
| `block?`               | `boolean`                                                    | `false`          | 触发元素是否占满父级宽度。                     |
| `panelClass?`          | `string`                                                     | `''`             | 面板附加类名。                                 |
| `panelId?`             | `string`                                                     | `—`              | 面板 id，用于 aria-controls。                  |
| `contentRole?`         | `'menu' \| 'listbox'`                                        | `'menu'`         | 面板语义角色。                                 |
| `ariaMultiselectable?` | `boolean`                                                    | `false`          | 面板是否为多选列表。                           |
| `closeOnSelect?`       | `boolean`                                                    | `true`           | 选中项后是否关闭面板。                         |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 展开状态变化。 |
| `select`      | `[key: string]`   | 选中项。       |

### 实例方法

| 方法      | 类型                  | 说明           |
| --------- | --------------------- | -------------- |
| `trigger` | `HTMLElement \| null` | 触发元素。     |
| `panel`   | `HTMLElement \| null` | 面板元素。     |
| `isOpen`  | `boolean`             | 当前是否展开。 |
| `close`   | `() => void`          | 关闭面板。     |
| `toggle`  | `() => void`          | 切换展开状态。 |

### 插槽

| 插槽      | 参数                                    | 说明                                           |
| --------- | --------------------------------------- | ---------------------------------------------- |
| `default` | —                                       | 触发元素。                                     |
| `content` | —                                       | 自定义面板内容；提供时不再渲染 `items`。       |
| `item`    | `item: DropdownItem`<br>`index: number` | 自定义单个菜单项内容；作用域提供当前项与索引。 |

### 类型定义

#### `OverlayTarget`

浮层挂载目标：元素、选择器或 null（默认 overlay 容器）。

```ts
HTMLElement | string | null | undefined;
```

#### `DropdownItem`

下拉项。

| 字段        | 类型      | 默认值  | 说明                                            |
| ----------- | --------- | ------- | ----------------------------------------------- |
| `key`       | `string`  | `—`     | 唯一键。                                        |
| `label`     | `string`  | `—`     | 可见文本。                                      |
| `disabled?` | `boolean` | `false` | 是否禁用。                                      |
| `danger?`   | `boolean` | `false` | 是否危险操作。                                  |
| `selected?` | `boolean` | `false` | 是否选中；仅在 `contentRole="listbox"` 时生效。 |
| `group?`    | `string`  | `—`     | 分组标题；相同分组标题的菜单项连续渲染。        |
