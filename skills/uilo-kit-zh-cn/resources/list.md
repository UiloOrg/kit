---
name: uilo-kit-zh-cn-list
description: "纵向排列的内容列表，支持描述、图标、值、激活项、键盘操作、加载骨架、空状态与头尾插槽。"
---
# UList 列表

- 包：`@uilo/kit-list`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/list
- 分类：数据

纵向排列的内容列表，支持描述、图标、值、激活项、键盘操作、加载骨架、空状态与头尾插槽。

## 安装

```bash
pnpm add @uilo/kit-list
```

## 使用

```ts
import { UList } from '@uilo/kit-list';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  {
    key: 'profile',
    title: '账户资料',
    description: '头像、昵称与联系方式',
    icon: '◆',
    value: '已完善',
    arrow: true,
  },
  {
    key: 'security',
    title: '安全设置',
    description: '密码、双重验证与登录设备',
    icon: '●',
    extra: '建议检查',
    arrow: true,
  },
  {
    key: 'help',
    title: '帮助中心',
    description: '查看接入与发布文档',
    icon: '?',
    href: '#list-link-demo',
    arrow: true,
  },
  {
    key: 'archive',
    title: '归档项目',
    description: '已归档的应用不可操作',
    icon: '◇',
    value: '3 个',
    disabled: true,
  },
];
</script>

<template>
  <div id="list-link-demo">
    <UList :items="items" />
  </div>
</template>
```

### 激活项

```vue
<script setup lang="ts">
import { computed, ref } from 'vue';

import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  { key: 'overview', title: '概览', description: '用量、告警与最近活动', icon: '◆', arrow: true },
  { key: 'members', title: '成员', description: '团队角色与权限', icon: '●', arrow: true },
  { key: 'billing', title: '账单', description: '套餐、发票与支付方式', icon: '◇', arrow: true },
];

const activeKey = ref('overview');
const activeTitle = computed(
  () => items.find((item) => item.key === activeKey.value)?.title ?? activeKey.value,
);
</script>

<template>
  <div class="demo-stack">
    <UList v-model:active-key="activeKey" :items="items" />
    <p class="demo-hint">当前选中：{{ activeTitle }}</p>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 头部与底部

```vue
<script setup lang="ts">
import { UList, type ListItem } from '@uilo/kit-list';

const items: ListItem[] = [
  {
    key: 'create',
    title: '创建应用',
    description: '从模板或空白项目开始',
    icon: '＋',
    arrow: true,
  },
  {
    key: 'invite',
    title: '邀请成员',
    description: '通过邮箱或邀请链接加入',
    icon: '◎',
    arrow: true,
  },
  {
    key: 'docs',
    title: '查看文档',
    description: '快速了解接入与发布流程',
    icon: '＃',
    arrow: true,
  },
];
</script>

<template>
  <UList :items="items" size="md">
    <template #header>快捷入口</template>
    <template #footer>共 {{ items.length }} 项</template>
  </UList>
</template>
```

### 加载与空态

```vue
<script setup lang="ts">
import { UList } from '@uilo/kit-list';

const items = [
  { key: 'a', title: '应用 A', description: '正在加载的列表项' },
  { key: 'b', title: '应用 B', description: '正在加载的列表项' },
];
</script>

<template>
  <div class="demo-stack">
    <section class="demo-section">
      <h3 class="demo-title">加载中</h3>
      <UList :items="items" loading :loading-rows="3" />
    </section>
    <section class="demo-section">
      <h3 class="demo-title">空数据</h3>
      <UList :items="[]">
        <template #empty>
          <span class="demo-empty">
            <strong>还没有列表项</strong>
            <span>创建后会显示在这里</span>
          </span>
        </template>
      </UList>
    </section>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-4);
}

.demo-section {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-empty {
  display: grid;
  justify-items: center;
  gap: var(--uilo-space-1);
}

.demo-empty strong {
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-empty span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性                | 类型                   | 默认值  | 说明                                   |
| ------------------- | ---------------------- | ------- | -------------------------------------- |
| `items?`            | `ListItem[]`           | `[]`    | 列表项。                               |
| `bordered?`         | `boolean`              | `true`  | 是否显示分隔线。                       |
| `split?`            | `boolean`              | `true`  | 是否显示分隔线；与 bordered 同时生效。 |
| `size?`             | `'sm' \| 'md' \| 'lg'` | `'md'`  | 尺寸。                                 |
| `activeKey?`        | `string`               | `—`     | 当前激活项 key；传入时受控。           |
| `defaultActiveKey?` | `string`               | `''`    | 默认激活项 key。                       |
| `loading?`          | `boolean`              | `false` | 加载中。                               |
| `loadingRows?`      | `number`               | `3`     | 加载骨架行数。                         |
| `emptyText?`        | `string`               | `''`    | 空数据文案。                           |

### 事件

| 事件               | 参数                                  | 说明                       |
| ------------------ | ------------------------------------- | -------------------------- |
| `select`           | `[key: string]`                       | 点击列表项。               |
| `click`            | `[item: ListItem, event: MouseEvent]` | 点击列表项（含原始事件）。 |
| `update:activeKey` | `[key: string]`                       | 激活项变化。               |
| `active-change`    | `[key: string]`                       | 激活项变化。               |

### 插槽

| 插槽     | 参数                                | 说明           |
| -------- | ----------------------------------- | -------------- |
| `item`   | `item: ListItem`<br>`index: number` | 自定义项渲染。 |
| `prefix` | `item: ListItem`<br>`index: number` | 前缀区域。     |
| `suffix` | `item: ListItem`<br>`index: number` | 后缀区域。     |
| `value`  | `item: ListItem`<br>`index: number` | 右侧值区域。   |
| `header` | —                                   | 列表头部。     |
| `footer` | —                                   | 列表底部。     |
| `empty`  | —                                   | 自定义空状态。 |

### 类型定义

#### `ListItem`

列表项。

| 字段           | 类型      | 默认值  | 说明                             |
| -------------- | --------- | ------- | -------------------------------- |
| `key`          | `string`  | `—`     | 唯一键。                         |
| `title?`       | `string`  | `—`     | 主标题；未传时回退 label。       |
| `label?`       | `string`  | `—`     | 主文本（兼容旧用法）。           |
| `value?`       | `string`  | `—`     | 右侧值。                         |
| `icon?`        | `string`  | `—`     | 左侧图标文本。                   |
| `arrow?`       | `boolean` | `—`     | 是否显示右侧箭头。               |
| `href?`        | `string`  | `—`     | 链接地址；提供时整项可键盘激活。 |
| `description?` | `string`  | `—`     | 说明文本。                       |
| `extra?`       | `string`  | `—`     | 附加信息。                       |
| `disabled?`    | `boolean` | `false` | 是否禁用。                       |
