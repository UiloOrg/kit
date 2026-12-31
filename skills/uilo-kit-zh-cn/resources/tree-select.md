---
name: uilo-kit-zh-cn-tree-select
description: "从层级数据中选择单个或多个节点，支持搜索、路径、勾选联动、字段映射与移动端面板。"
---
# UTreeSelect 树形选择器

- 包：`@uilo/kit-tree-select`
- 起始版本：1.0.1
- 文档：https://uiloorg.github.io/kit/zh-CN/components/tree-select
- 分类：表单

从层级数据中选择单个或多个节点，支持搜索、路径、勾选联动、字段映射与移动端面板。

## 安装

```bash
pnpm add @uilo/kit-tree-select
```

## 使用

```ts
import { UTreeSelect } from '@uilo/kit-tree-select';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'src',
    label: 'src',
    children: [
      { key: 'button', label: 'UButton.vue' },
      { key: 'table', label: 'UTable.vue' },
    ],
  },
  { key: 'docs', label: 'docs' },
];

const value = ref('button');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :default-expanded-keys="['src']"
    placeholder="选择文件"
    aria-label="项目文件"
  />
</template>
```

### 尺寸

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: '组件',
    children: [
      { key: 'button', label: '按钮' },
      { key: 'input', label: '输入框' },
    ],
  },
];

const smValue = ref('button');
const mdValue = ref('button');
const lgValue = ref('button');
</script>

<template>
  <div class="demo-row">
    <UTreeSelect
      v-model="smValue"
      :nodes="nodes"
      size="sm"
      :default-expanded-keys="['components']"
      placeholder="小尺寸"
      aria-label="小尺寸"
    />
    <UTreeSelect
      v-model="mdValue"
      :nodes="nodes"
      size="md"
      :default-expanded-keys="['components']"
      placeholder="中尺寸"
      aria-label="中尺寸"
    />
    <UTreeSelect
      v-model="lgValue"
      :nodes="nodes"
      size="lg"
      :default-expanded-keys="['components']"
      placeholder="大尺寸"
      aria-label="大尺寸"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > * {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}
</style>
```

### 多选与数量限制

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'design',
    label: '设计',
    children: [
      { key: 'color', label: '颜色' },
      { key: 'layout', label: '布局' },
    ],
  },
  {
    key: 'code',
    label: '代码',
    children: [
      { key: 'vue', label: 'Vue' },
      { key: 'typescript', label: 'TypeScript' },
    ],
  },
];

const value = ref<string[]>(['color', 'layout']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    :min="1"
    :max="2"
    :need-confirm="false"
    :default-expanded-keys="['design', 'code']"
    placeholder="最多选择 2 项"
    aria-label="多选，最多两项"
  />
</template>
```

### 勾选

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'team',
    label: '团队',
    children: [
      { key: 'alice', label: 'Alice' },
      { key: 'bob', label: 'Bob' },
    ],
  },
];

const value = ref<string[]>(['alice']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    checkable
    :default-expanded-keys="['team']"
    placeholder="选择成员"
    aria-label="团队成员"
  />
</template>
```

### 勾选策略

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'team',
    label: '团队',
    children: [
      { key: 'alice', label: 'Alice' },
      { key: 'bob', label: 'Bob' },
    ],
  },
];

const allValue = ref<string[]>(['team', 'alice', 'bob']);
const parentValue = ref<string[]>(['team']);
const childValue = ref<string[]>(['alice', 'bob']);
const strictValue = ref<string[]>(['team']);
</script>

<template>
  <div class="demo-row">
    <UTreeSelect
      v-model="allValue"
      :nodes="nodes"
      multiple
      checkable
      show-checked-strategy="all"
      :default-expanded-keys="['team']"
      placeholder="全部"
      aria-label="显示全部勾选"
    />
    <UTreeSelect
      v-model="parentValue"
      :nodes="nodes"
      multiple
      checkable
      show-checked-strategy="parent"
      :default-expanded-keys="['team']"
      placeholder="父级"
      aria-label="显示父级"
    />
    <UTreeSelect
      v-model="childValue"
      :nodes="nodes"
      multiple
      checkable
      show-checked-strategy="child"
      :default-expanded-keys="['team']"
      placeholder="子级"
      aria-label="显示子级"
    />
    <UTreeSelect
      v-model="strictValue"
      :nodes="nodes"
      multiple
      checkable
      check-strictly
      :default-expanded-keys="['team']"
      placeholder="不联动"
      aria-label="不联动父子"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > * {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}
</style>
```

### 搜索

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: '组件',
    children: [
      { key: 'button', label: '按钮' },
      { key: 'input', label: '输入框' },
      { key: 'table', label: '表格' },
    ],
  },
];

const value = ref('');
const match = (query: string, node: TreeSelectNode): boolean =>
  node.label.toLowerCase().includes(query.toLowerCase());
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    searchable
    show-path
    :filter-method="match"
    :default-expanded-keys="['components']"
    placeholder="搜索组件"
    aria-label="搜索组件"
  />
</template>
```

### 显示路径

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'asia',
    label: '亚洲',
    children: [
      {
        key: 'china',
        label: '中国',
        children: [{ key: 'beijing', label: '北京' }],
      },
    ],
  },
];

const value = ref('beijing');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    show-path
    path-separator=" / "
    :default-expanded-keys="['asia', 'china']"
    placeholder="选择地区"
    aria-label="选择地区"
  />
</template>
```

### 标签折叠与自定义

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'team',
    label: '团队',
    children: [
      { key: 'alice', label: 'Alice' },
      { key: 'bob', label: 'Bob' },
      { key: 'carol', label: 'Carol' },
      { key: 'dave', label: 'Dave' },
      { key: 'erin', label: 'Erin' },
    ],
  },
];

const value = ref<string[]>(['alice', 'bob', 'carol', 'dave', 'erin']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    checkable
    collapse-tags
    :max-tag-count="2"
    :default-expanded-keys="['team']"
    placeholder="选择成员"
    aria-label="自定义标签与折叠"
  >
    <template #tag="{ label, remove }">
      <span class="demo-tag">
        {{ label }}
        <button
          type="button"
          class="demo-tag__remove"
          :aria-label="`移除 ${label}`"
          @click.stop="remove"
        >
          ×
        </button>
      </span>
    </template>
    <template #maxTagPlaceholder="{ count }">
      <span class="demo-more">还有 {{ count }} 项</span>
    </template>
  </UTreeSelect>
</template>

<style scoped>
.demo-tag {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  padding: 0 var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-tag__remove {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  line-height: var(--uilo-line-height-none);
}

.demo-more {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 状态

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: '组件',
    children: [
      { key: 'button', label: '按钮' },
      { key: 'input', label: '输入框' },
    ],
  },
];

const readOnlyValue = ref('button');
const disabledValue = ref('');
const invalidValue = ref('');
const requiredValue = ref('');
const loadingValue = ref('');
const clearableValue = ref('button');
</script>

<template>
  <div class="demo-row">
    <UTreeSelect
      id="states-readonly"
      v-model="readOnlyValue"
      :nodes="nodes"
      read-only
      :default-expanded-keys="['components']"
      aria-label="只读"
    />
    <UTreeSelect
      id="states-disabled"
      v-model="disabledValue"
      :nodes="nodes"
      disabled
      placeholder="禁用"
      aria-label="禁用"
    />
    <UTreeSelect
      id="states-invalid"
      v-model="invalidValue"
      :nodes="nodes"
      invalid
      placeholder="错误"
      aria-label="错误"
    />
    <UTreeSelect
      id="states-required"
      v-model="requiredValue"
      :nodes="nodes"
      required
      placeholder="必填"
      aria-label="必填"
    />
    <UTreeSelect
      id="states-loading"
      v-model="loadingValue"
      :nodes="nodes"
      loading
      placeholder="加载中"
      aria-label="加载中"
    >
      <template #loading>
        <span class="demo-loading">正在加载…</span>
      </template>
    </UTreeSelect>
    <UTreeSelect
      id="states-clearable"
      v-model="clearableValue"
      :nodes="nodes"
      clearable
      :default-expanded-keys="['components']"
      aria-label="可清除"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > * {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}

.demo-loading {
  color: var(--uilo-color-text-muted);
}
</style>
```

### 自定义字段

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectFieldNames } from '@uilo/kit-tree-select';

interface CustomNode extends Record<string, unknown> {
  id: string;
  name: string;
  items?: CustomNode[];
}

const nodes: CustomNode[] = [
  {
    id: 'zhejiang',
    name: '浙江',
    items: [
      { id: 'hangzhou', name: '杭州' },
      { id: 'wenzhou', name: '温州' },
    ],
  },
  {
    id: 'jiangsu',
    name: '江苏',
    items: [{ id: 'nanjing', name: '南京' }],
  },
];

const fieldNames: TreeSelectFieldNames = {
  key: 'id',
  label: 'name',
  children: 'items',
};

const value = ref('hangzhou');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :field-names="fieldNames"
    show-path
    :default-expanded-keys="['zhejiang']"
    placeholder="选择城市"
    aria-label="自定义字段"
  />
</template>
```

### 插槽

```vue
<script setup lang="ts">
import { computed, ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: '组件',
    children: [
      { key: 'button', label: '按钮' },
      { key: 'input', label: '输入框' },
    ],
  },
];

const value = ref<string[]>(['button']);
const emptyValue = ref('');
const selectedCount = computed(() => value.value.length);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">触发器与节点</h3>
      <UTreeSelect
        id="slots-tree-select"
        v-model="value"
        :nodes="nodes"
        multiple
        :default-expanded-keys="['components']"
        placeholder="自定义内容"
        aria-label="自定义内容"
      >
        <template #prefix><span class="demo-badge">#</span></template>
        <template #suffix><span class="demo-badge">⌄</span></template>
        <template #node="{ node, selected }">
          <span class="demo-option">{{ selected ? '●' : '○' }} {{ node.label }}</span>
        </template>
        <template #footer>
          <span class="demo-footer">已选 {{ selectedCount }} 项</span>
        </template>
      </UTreeSelect>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态</h3>
      <UTreeSelect
        id="slots-empty"
        v-model="emptyValue"
        :nodes="[]"
        placeholder="空数据"
        aria-label="空数据"
      >
        <template #empty>
          <span class="demo-empty">没有可选节点</span>
        </template>
      </UTreeSelect>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-option {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.demo-footer {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-empty {
  color: var(--uilo-color-text-muted);
}
</style>
```

### 事件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: '组件',
    children: [
      { key: 'button', label: '按钮' },
      { key: 'input', label: '输入框' },
      { key: 'table', label: '表格' },
    ],
  },
];

const value = ref<string[]>(['button']);
const lastEvent = ref('暂无事件');

const describe = (input: string | string[]): string =>
  Array.isArray(input) ? input.join(', ') : input;

const onUpdate = (input: string | string[]): void => {
  lastEvent.value = `更新：${describe(input)}`;
};
const onChange = (input: string | string[]): void => {
  lastEvent.value = `变化：${describe(input)}`;
};
const onSelect = (key: string): void => {
  lastEvent.value = `选择：${key}`;
};
const onExpand = (keys: string[]): void => {
  lastEvent.value = `展开：${keys.join(', ')}`;
};
const onCheck = (keys: string[]): void => {
  lastEvent.value = `勾选：${keys.join(', ')}`;
};
const onSearch = (query: string): void => {
  lastEvent.value = `搜索：${query || '空'}`;
};
const onClear = (): void => {
  lastEvent.value = '已清空';
};
const onRemove = (key: string): void => {
  lastEvent.value = `移除：${key}`;
};
const onVisible = (open: boolean): void => {
  lastEvent.value = `显隐：${open ? '打开' : '关闭'}`;
};
const onOpen = (open: boolean): void => {
  lastEvent.value = `面板：${open ? '打开' : '关闭'}`;
};
const onFocus = (): void => {
  lastEvent.value = '聚焦';
};
const onBlur = (): void => {
  lastEvent.value = '失焦';
};
</script>

<template>
  <div class="demo">
    <UTreeSelect
      id="events-tree-select"
      v-model="value"
      :nodes="nodes"
      multiple
      checkable
      searchable
      show-path
      clearable
      :default-expanded-keys="['components']"
      placeholder="选择组件"
      aria-label="事件演示"
      @update:model-value="onUpdate"
      @change="onChange"
      @select="onSelect"
      @update:expanded-keys="onExpand"
      @expand="onExpand"
      @check-change="onCheck"
      @search="onSearch"
      @clear="onClear"
      @remove-tag="onRemove"
      @visible-change="onVisible"
      @update:open="onOpen"
      @focus="onFocus"
      @blur="onBlur"
    />
    <p class="demo-event">{{ lastEvent }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-event {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 受控展开

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: '组件',
    children: [
      { key: 'button', label: '按钮' },
      { key: 'input', label: '输入框' },
    ],
  },
];

const value = ref('button');
const defaultOpenValue = ref('');
const panelOpen = ref(false);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">受控展开</h3>
      <UTreeSelect
        id="open-controlled"
        v-model="value"
        v-model:open="panelOpen"
        :nodes="nodes"
        :default-expanded-keys="['components']"
        placeholder="受控面板"
        aria-label="受控面板"
      />
      <button type="button" class="demo-button" @click="panelOpen = !panelOpen">
        {{ panelOpen ? '关闭面板' : '打开面板' }}
      </button>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">默认展开</h3>
      <UTreeSelect
        id="open-default"
        v-model="defaultOpenValue"
        :nodes="nodes"
        default-open
        :default-expanded-keys="['components']"
        placeholder="默认打开"
        aria-label="默认打开"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-button {
  justify-self: start;
  min-height: var(--uilo-control-height-md);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}
</style>
```

### 内部组件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'root',
    label: '根',
    children: [
      { key: 'a', label: '甲' },
      { key: 'b', label: '乙' },
    ],
  },
];

const value = ref('');
const subComponents = {
  tree: { props: { indent: 24 } },
  popover: { props: { panelClass: 'demo-panel' } },
};
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :sub-components="subComponents"
    :default-expanded-keys="['root']"
    placeholder="选择节点"
    aria-label="内部组件"
  >
    <template #sub-component-popover-title>
      <span class="demo-title">选择节点</span>
    </template>
    <template #sub-component-drawer-header>
      <span class="demo-title">选择节点</span>
    </template>
  </UTreeSelect>
</template>

<style scoped>
.demo-title {
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 双栏分类

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'zj',
    label: '浙江',
    children: [
      { key: 'hz', label: '杭州' },
      { key: 'wz', label: '温州' },
    ],
  },
  {
    key: 'js',
    label: '江苏',
    children: [
      { key: 'nj', label: '南京' },
      { key: 'wx', label: '无锡' },
    ],
  },
  { key: 'fj', label: '福建', disabled: true },
];

const value = ref('hz');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    mobile-mode="sheet"
    mobile-layout="columns"
    placeholder="选择城市"
    aria-label="双栏分类"
  />
</template>
```

## API

### 属性

| 属性                   | 类型                                               | 默认值     | 说明                                                              |
| ---------------------- | -------------------------------------------------- | ---------- | ----------------------------------------------------------------- |
| `modelValue?`          | `string \| string[]`                               | `—`        | 双向绑定值；多选为数组。                                          |
| `nodes`                | `TreeSelectInputNode[]`                            | `[]`       | 根节点。                                                          |
| `fieldNames?`          | `TreeSelectFieldNames`                             | `{}`       | 节点字段映射；用于对接 id/title/items 等自定义结构。              |
| `multiple?`            | `boolean`                                          | `false`    | 是否多选。                                                        |
| `min?`                 | `number`                                           | `0`        | 多选最少选择数量；0 表示不限制，移动端确认时校验。                |
| `max?`                 | `number`                                           | `0`        | 多选最多选择数量；0 表示不限制，超出时忽略本次选择。              |
| `checkable?`           | `boolean`                                          | `false`    | 是否显示复选框；仅多选时生效。                                    |
| `checkStrictly?`       | `boolean`                                          | `false`    | 勾选不联动父子节点。                                              |
| `showCheckedStrategy?` | `'all' \| 'parent' \| 'child'`                     | `'child'`  | 勾选结果策略。                                                    |
| `placeholder?`         | `string`                                           | `''`       | 占位文案。                                                        |
| `title?`               | `string`                                           | `''`       | 面板标题。                                                        |
| `size?`                | `'sm' \| 'md' \| 'lg'`                             | `'md'`     | 尺寸档位。                                                        |
| `disabled?`            | `boolean`                                          | `false`    | 是否禁用。                                                        |
| `readOnly?`            | `boolean`                                          | `false`    | 是否只读；可聚焦但不可打开面板或修改值。                          |
| `invalid?`             | `boolean`                                          | `false`    | 错误态。                                                          |
| `required?`            | `boolean`                                          | `false`    | 是否必填（ARIA）。                                                |
| `clearable?`           | `boolean`                                          | `false`    | 是否可清除。                                                      |
| `loading?`             | `boolean`                                          | `false`    | 受控加载状态。                                                    |
| `searchable?`          | `boolean`                                          | `false`    | 是否可搜索。                                                      |
| `filterMethod?`        | `(query: string, node: TreeSelectNode) => boolean` | `—`        | 自定义搜索匹配。                                                  |
| `maxTagCount?`         | `number`                                           | `0`        | 折叠标签时展示数量；大于 0 时自动折叠。                           |
| `collapseTags?`        | `boolean`                                          | `false`    | 是否折叠超出数量的标签；保留兼容，maxTagCount 大于 0 时自动生效。 |
| `showPath?`            | `boolean`                                          | `false`    | 是否在触发器中显示完整路径。                                      |
| `pathSeparator?`       | `string`                                           | `'/'`      | 路径分隔符。                                                      |
| `emptyText?`           | `string`                                           | `''`       | 空数据文案。                                                      |
| `noMatchText?`         | `string`                                           | `''`       | 无匹配文案。                                                      |
| `defaultExpandAll?`    | `boolean`                                          | `false`    | 默认展开全部节点。                                                |
| `defaultExpandedKeys?` | `string[]`                                         | `[]`       | 默认展开的节点键。                                                |
| `expandedKeys?`        | `string[]`                                         | `—`        | 展开的节点键；传入时受控。                                        |
| `mobileMode?`          | `'auto' \| 'popover' \| 'sheet'`                   | `—`        | 面板出现方式。                                                    |
| `mobileLayout?`        | `'auto' \| 'tree' \| 'drill' \| 'columns'`         | `'auto'`   | 移动端树布局：auto 按深度选择，columns 为左分类右选项双栏。       |
| `treeMode?`            | `'auto' \| 'tree' \| 'drill'`                      | `'auto'`   | 树的移动端导航方式；保留兼容，建议使用 mobileLayout。             |
| `needConfirm?`         | `boolean`                                          | `true`     | 移动端是否显示底部确认；关闭后点选即提交，多选仍保留取消。        |
| `open?`                | `boolean`                                          | `—`        | 受控的面板打开状态；传入时使用 v-model:open 控制。                |
| `defaultOpen?`         | `boolean`                                          | `false`    | 默认是否打开面板；仅在 open 未传入时生效。                        |
| `placement?`           | `'bottom' \| 'top'`                                | `'bottom'` | 面板首选方向。                                                    |
| `adaptive?`            | `boolean`                                          | `true`     | 空间不足时自动翻转。                                              |
| `id?`                  | `string`                                           | `''`       | 原生 id。                                                         |
| `name?`                | `string`                                           | `''`       | 原生 name；提交时写入隐藏 input。                                 |
| `ariaLabel?`           | `string`                                           | `''`       | 无可见标签时的可访问名称。                                        |
| `ariaLabelledby?`      | `string`                                           | `''`       | 关联可见标签的 id。                                               |
| `ariaDescribedby?`     | `string`                                           | `''`       | 关联提示或错误文本的 id。                                         |
| `subComponents?`       | `SubComponents`                                    | `{}`       | 内部组件配置。                                                    |

### 事件

| 事件                  | 参数                                      | 说明               |
| --------------------- | ----------------------------------------- | ------------------ |
| `update:modelValue`   | `[value: string \| string[]]`             | —                  |
| `change`              | `[value: string \| string[]]`             | —                  |
| `select`              | `[key: string, node?: TreeSelectNode]`    | —                  |
| `update:expandedKeys` | `[keys: string[]]`                        | —                  |
| `expand`              | `[keys: string[], node?: TreeSelectNode]` | —                  |
| `check-change`        | `[keys: string[], node?: TreeSelectNode]` | —                  |
| `search`              | `[query: string]`                         | —                  |
| `clear`               | `[]`                                      | —                  |
| `removeTag`           | `[key: string]`                           | —                  |
| `visibleChange`       | `[visible: boolean]`                      | —                  |
| `update:open`         | `[open: boolean]`                         | 面板打开状态变化。 |
| `focus`               | `[]`                                      | 触发器获得焦点。   |
| `blur`                | `[event: FocusEvent]`                     | 触发器失去焦点。   |

### 实例方法

| 方法            | 类型                                                                                                        | 说明 |
| --------------- | ----------------------------------------------------------------------------------------------------------- | ---- |
| `root`          | `HTMLElement \| null`                                                                                       | —    |
| `subComponents` | `{     popover: PopoverExpose \| null;     drawer: DrawerExpose \| null;     tree: TreeExpose \| null;   }` | —    |
| `focus`         | `() => void`                                                                                                | —    |
| `open`          | `() => void`                                                                                                | —    |
| `close`         | `() => void`                                                                                                | —    |
| `clear`         | `() => void`                                                                                                | —    |

### 插槽

| 插槽                          | 参数                                                                                                          | 说明                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `node`                        | `node: TreeSelectNode`<br>`depth: number`<br>`expanded: boolean`<br>`selected: boolean`<br>`checked: boolean` | 自定义节点内容。                       |
| `prefix`                      | —                                                                                                             | 触发器左侧内容。                       |
| `suffix`                      | —                                                                                                             | 触发器右侧内容。                       |
| `empty`                       | —                                                                                                             | 空状态。                               |
| `footer`                      | —                                                                                                             | 面板底部操作区；桌面与移动端都会渲染。 |
| `tag`                         | `value: string`<br>`label: string`<br>`disabled: boolean`<br>`remove: () => void`                             | 自定义多选标签；替换默认标签内容。     |
| `maxTagPlaceholder`           | `count: number`                                                                                               | 折叠标签时自定义剩余数量展示。         |
| `loading`                     | —                                                                                                             | 加载中内容。                           |
| `sub-component-popover-title` | —                                                                                                             | 内部气泡标题。                         |
| `sub-component-drawer-header` | —                                                                                                             | 内部抽屉头部。                         |

### 类型定义

#### `TreeSelectInputNode`

树形选择输入节点；使用 fieldNames 时可省略标准字段。

```ts
TreeSelectNode | (Record<string, unknown>);
```

#### `TreeSelectFieldNames`

节点字段映射。

| 字段          | 类型     | 默认值         | 说明             |
| ------------- | -------- | -------------- | ---------------- |
| `key?`        | `string` | `'key'`        | 键字段名。       |
| `label?`      | `string` | `'label'`      | 显示文本字段名。 |
| `children?`   | `string` | `'children'`   | 子节点字段名。   |
| `disabled?`   | `string` | `'disabled'`   | 禁用字段名。     |
| `selectable?` | `string` | `'selectable'` | 可选择字段名。   |
| `icon?`       | `string` | `'icon'`       | 图标字段名。     |

#### `TreeSelectNode`

树形选择节点。

| 字段          | 类型      | 默认值 | 说明                                          |
| ------------- | --------- | ------ | --------------------------------------------- |
| `selectable?` | `boolean` | `—`    | 是否可选择；为 false 的分支节点点击时仅展开。 |

#### `SubComponents`

内部组件配置。

| 字段       | 类型                    | 默认值 | 说明 |
| ---------- | ----------------------- | ------ | ---- |
| `popover?` | `TreeSelectPopoverPart` | `—`    | —    |
| `drawer?`  | `TreeSelectDrawerPart`  | `—`    | —    |
| `tree?`    | `TreeSelectTreePart`    | `—`    | —    |
| `tag?`     | `TreeSelectTagPart`     | `—`    | —    |

#### `TreeSelectPopoverPart`

内部气泡配置。

| 字段      | 类型                                       | 默认值 | 说明 |
| --------- | ------------------------------------------ | ------ | ---- |
| `props?`  | `Partial<PopoverProps>`                    | `—`    | —    |
| `events?` | `EventHandlers<PopoverEmits>`              | `—`    | —    |
| `slots?`  | `{     title?: PopoverSlots['title'];   }` | `—`    | —    |

#### `TreeSelectDrawerPart`

内部抽屉配置。

| 字段      | 类型                                        | 默认值 | 说明 |
| --------- | ------------------------------------------- | ------ | ---- |
| `props?`  | `Partial<MobileDrawerProps>`                | `—`    | —    |
| `events?` | `EventHandlers<DrawerEmits>`                | `—`    | —    |
| `slots?`  | `{     header?: DrawerSlots['header'];   }` | `—`    | —    |

#### `TreeSelectTreePart`

内部树配置。

| 字段      | 类型                                                                  | 默认值 | 说明 |
| --------- | --------------------------------------------------------------------- | ------ | ---- |
| `props?`  | `Partial<TreeProps>`                                                  | `—`    | —    |
| `events?` | `EventHandlers<TreeEmits>`                                            | `—`    | —    |
| `slots?`  | `{     node?: TreeSlots['node'];     empty?: TreeSlots['empty'];   }` | `—`    | —    |

#### `TreeSelectTagPart`

内部标签配置。

| 字段      | 类型                      | 默认值 | 说明 |
| --------- | ------------------------- | ------ | ---- |
| `props?`  | `Partial<TagProps>`       | `—`    | —    |
| `events?` | `EventHandlers<TagEmits>` | `—`    | —    |

#### `EventHandlers`

事件处理器映射：把 emits 声明转换为同名处理函数的可选集合。

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```

#### `OverlayTarget`

浮层挂载目标：元素、选择器或 null（默认 overlay 容器）。

```ts
HTMLElement | string | null | undefined;
```

#### `Placement`

旧版方向类型，保留以兼容既有调用。

```ts
AnchorSide;
```

#### `AnchorSide`

浮层相对触发元素的方向。

```ts
'top' | 'bottom' | 'left' | 'right';
```
