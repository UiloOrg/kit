---
name: uilo-kit-zh-cn-tabs
description: "在同级内容之间切换，支持受控/非受控、禁用项、line/card/card-border/icon 形态、吸顶、全部展开、滚动联动与键盘导航。"
---
# UTabs 标签页

- 包：`@uilo/kit-tabs`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/tabs
- 分类：布局

在同级内容之间切换，支持受控/非受控、禁用项、line/card/card-border/icon 形态、吸顶、全部展开、滚动联动与键盘导航。

## 安装

```bash
pnpm add @uilo/kit-tabs
```

## 使用

```ts
import { UTabs } from '@uilo/kit-tabs';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'overview', label: '概览' },
  { key: 'versions', label: '版本' },
  { key: 'settings', label: '设置' },
  { key: 'archived', label: '已归档', disabled: true },
];

const active = ref('overview');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }}面板：当前激活项为 {{ tab.key }}。</p>
    </template>
  </UTabs>
</template>

<style scoped>
.demo-panel {
  margin: 0;
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
}
</style>
```

### 卡片、居中与操作区

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'overview', label: '概览' },
  { key: 'usage', label: '用法' },
  { key: 'api', label: 'API' },
  { key: 'changelog', label: '更新日志' },
];

const active = ref('overview');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs" type="card" animated centered :tab-gap="20">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }}面板：支持键盘左右方向键切换。</p>
    </template>
    <template #actions>
      <span class="demo-actions">帮助</span>
    </template>
  </UTabs>
</template>

<style scoped>
.demo-panel {
  margin: 0;
  padding: var(--uilo-space-4) 0;
}

.demo-actions {
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 边框卡片

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'detail', label: '详情' },
  { key: 'params', label: '参数' },
  { key: 'review', label: '评价' },
];

const active = ref('detail');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs" type="card-border">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }}面板：整体带边框的头尾一体形态。</p>
    </template>
  </UTabs>
</template>

<style scoped>
.demo-panel {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### 吸顶与自动宽度

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabItem } from '@uilo/kit-tabs';

const active = ref('overview');
const tabs: TabItem[] = [
  { key: 'overview', label: '概览' },
  { key: 'usage', label: '用量' },
  { key: 'billing', label: '账单' },
];
</script>

<template>
  <div class="tabs-features">
    <UTabs
      v-model="active"
      :tabs="tabs"
      size="sm"
      sticky
      :sticky-offset="8"
      tab-auto-width
      :scrollspy="true"
      :duration="200"
    >
      <template #default="{ tab }">
        <p class="tabs-features__panel">{{ tab.label }}面板内容</p>
      </template>
    </UTabs>
  </div>
</template>

<style scoped>
.tabs-features {
  min-height: var(--uilo-size-160);
}

.tabs-features__panel {
  margin: 0;
  padding: var(--uilo-space-4);
  color: var(--uilo-color-text-secondary);
}
</style>
```

### 溢出与全部展开

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = Array.from({ length: 12 }, (_, index) => ({
  key: `tab-${index + 1}`,
  label: `分类 ${index + 1}`,
}));

const active = ref('tab-1');
</script>

<template>
  <div class="demo-narrow">
    <UTabs v-model="active" :tabs="tabs" show-all>
      <template #default="{ tab }">
        <p class="demo-panel">{{ tab.label }}面板。</p>
      </template>
    </UTabs>
  </div>
</template>

<style scoped>
.demo-narrow {
  width: min(100%, var(--uilo-size-320));
}

.demo-panel {
  margin: 0;
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
}
</style>
```

## API

### 属性

| 属性             | 类型               | 默认值   | 说明                                               |
| ---------------- | ------------------ | -------- | -------------------------------------------------- |
| `tabs`           | `TabItem[]`        | `—`      | 标签项。                                           |
| `modelValue?`    | `string`           | `—`      | 当前激活项的 key。                                 |
| `size?`          | `'sm' \| 'md'`     | `'md'`   | 尺寸。                                             |
| `type?`          | `TabsType`         | `'line'` | 视觉形态：下划线、卡片、边框卡片或图标。           |
| `sticky?`        | `boolean`          | `false`  | 是否吸顶。                                         |
| `stickyOffset?`  | `number \| string` | `0`      | 吸顶时距顶部的距离（数字按 px 处理）。             |
| `showAll?`       | `boolean`          | `false`  | 标签超出一行时显示“全部/收起”切换。                |
| `animated?`      | `boolean`          | `false`  | 面板切换是否带过渡；减少动画偏好下自动关闭。       |
| `fillScreen?`    | `boolean`          | `false`  | 标签是否等分容器宽度。                             |
| `centered?`      | `boolean`          | `false`  | 标签是否居中排列。                                 |
| `tabGap?`        | `number \| string` | `—`      | 标签间距；数字按像素处理。                         |
| `tabAutoWidth?`  | `boolean`          | `false`  | 标签宽度是否随内容自适应（允许换行，不横向滚动）。 |
| `scrollspy?`     | `boolean`          | `false`  | 页面滚动时按面板位置联动激活项。                   |
| `duration?`      | `number`           | `250`    | 面板过渡时长（毫秒）。                             |
| `subComponents?` | `SubComponents`    | `{}`     | 内部组件配置。                                     |

### 事件

| 事件                | 参数                  | 说明                     |
| ------------------- | --------------------- | ------------------------ |
| `update:modelValue` | `[key: string]`       | 激活项变化。             |
| `change`            | `[key: string]`       | 激活项变化。             |
| `scroll`            | `[key: string]`       | 滚动联动导致激活项变化。 |
| `show-all-change`   | `[expanded: boolean]` | “全部/收起”状态变化。    |

### 实例方法

| 方法            | 类型                               | 说明           |
| --------------- | ---------------------------------- | -------------- |
| `root`          | `HTMLElement \| null`              | 根元素。       |
| `subComponents` | `{ sticky: StickyExpose \| null }` | 内部组件实例。 |

### 插槽

| 插槽       | 参数                | 说明                             |
| ---------- | ------------------- | -------------------------------- |
| `default`  | `tab: TabItem`      | 面板内容，scope 提供当前标签项。 |
| `line`     | `tab: TabItem`      | 自定义下划线。                   |
| `icon`     | `tab: TabItem`      | 图标形态下的图标。               |
| `show-all` | `expanded: boolean` | “全部/收起”按钮内容。            |
| `actions`  | —                   | 标签栏右侧操作区。               |

### 类型定义

#### `TabItem`

标签项。

| 字段        | 类型      | 默认值  | 说明       |
| ----------- | --------- | ------- | ---------- |
| `key`       | `string`  | `—`     | 唯一标识。 |
| `label`     | `string`  | `—`     | 标签文本。 |
| `disabled?` | `boolean` | `false` | 是否禁用。 |

#### `TabsType`

标签页形态。

```ts
'line' | 'card' | 'card-border' | 'icon';
```

#### `SubComponents`

内部组件配置。

| 字段      | 类型             | 默认值 | 说明           |
| --------- | ---------------- | ------ | -------------- |
| `sticky?` | `TabsStickyPart` | `—`    | 内部吸顶容器。 |

#### `TabsStickyPart`

内部吸顶配置。

| 字段      | 类型                         | 默认值 | 说明                                               |
| --------- | ---------------------------- | ------ | -------------------------------------------------- |
| `props?`  | `Partial<StickyProps>`       | `—`    | 吸顶 props；`offsetTop`、`disabled` 由标签页接管。 |
| `events?` | `EventHandlers<StickyEmits>` | `—`    | 吸顶事件。                                         |

#### `EventHandlers`

事件处理器映射：把 emits 声明转换为同名处理函数的可选集合。

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
