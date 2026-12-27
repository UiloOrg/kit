---
name: uilo-kit-zh-cn-transfer
description: "在两个列表之间移动选项，支持搜索命中高亮与自定义过滤、可关闭全选、单向添加、目标排序、错误/警告状态、面板底部插槽以及移动端逐项添加/移除。"
---
# UTransfer 穿梭框

- 包：`@uilo/kit-transfer`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/transfer
- 分类：表单

在两个列表之间移动选项，支持搜索命中高亮与自定义过滤、可关闭全选、单向添加、目标排序、错误/警告状态、面板底部插槽以及移动端逐项添加/移除。

## 安装

```bash
pnpm add @uilo/kit-transfer
```

## 使用

```ts
import { UTransfer } from '@uilo/kit-transfer';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'design', label: '设计师', description: '视觉与交互' },
  { key: 'frontend', label: '前端工程师', description: 'Web 与桌面端' },
  { key: 'backend', label: '后端工程师', description: '接口与数据' },
  { key: 'qa', label: '测试工程师', description: '质量保障' },
];

const value = ref<TransferKey[]>(['design']);
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['可选成员', '已选成员']"
      searchable
      search-placeholder="搜索成员"
      show-select-all
      :list-height="220"
      empty-text="暂无成员"
    />
    <p class="hint">已选：{{ value.join('、') || '无' }}</p>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 尺寸

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品' },
  { key: 'b', label: '设计' },
  { key: 'c', label: '研发' },
];

const smValue = ref<TransferKey[]>(['a']);
const mdValue = ref<TransferKey[]>(['b']);
const lgValue = ref<TransferKey[]>(['c']);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">小尺寸</h3>
      <UTransfer
        v-model="smValue"
        :data-source="dataSource"
        :titles="['源', '目标']"
        size="sm"
        :list-height="120"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">默认尺寸</h3>
      <UTransfer
        v-model="mdValue"
        :data-source="dataSource"
        :titles="['源', '目标']"
        size="md"
        :list-height="120"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">大尺寸</h3>
      <UTransfer
        v-model="lgValue"
        :data-source="dataSource"
        :titles="['源', '目标']"
        size="lg"
        :list-height="120"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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
</style>
```

### 搜索与过滤

```vue
<script setup lang="ts">
import { ref } from 'vue';

import {
  UTransfer,
  type TransferItem,
  type TransferKey,
  type TransferSide,
} from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品', description: '需求与规划' },
  { key: 'b', label: '设计', description: '视觉与体验' },
  { key: 'c', label: '研发', description: '实现与交付' },
  { key: 'd', label: '运营', description: '增长与内容' },
];

const highlightValue = ref<TransferKey[]>(['b']);
const customValue = ref<TransferKey[]>(['c']);
const eventValue = ref<TransferKey[]>(['d']);
const lastSearch = ref('');

const onSearch = (side: TransferSide, query: string): void => {
  lastSearch.value = `${side === 'source' ? '源' : '目标'}：${query || '空'}`;
};

const byDescription = (query: string, item: TransferItem): boolean =>
  (item.description ?? '').toLowerCase().includes(query.trim().toLowerCase());
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">命中高亮与本地过滤</h3>
      <UTransfer
        v-model="highlightValue"
        :data-source="dataSource"
        :titles="['候选角色', '已分配角色']"
        searchable
        search-placeholder="搜索角色"
        :list-height="160"
        @search="onSearch"
      />
      <p class="hint">最近搜索：{{ lastSearch || '无' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义过滤函数</h3>
      <UTransfer
        v-model="customValue"
        :data-source="dataSource"
        :titles="['按说明搜索', '目标']"
        searchable
        search-placeholder="搜索说明"
        :filter-method="byDescription"
        :list-height="160"
        @search="onSearch"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">只派发搜索事件</h3>
      <UTransfer
        v-model="eventValue"
        :data-source="dataSource"
        :titles="['不过滤列表', '目标']"
        searchable
        :filterable="false"
        search-placeholder="输入关键字"
        :list-height="160"
        @search="onSearch"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 全选

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品' },
  { key: 'b', label: '设计' },
  { key: 'c', label: '研发' },
  { key: 'd', label: '运营' },
];

const enabledValue = ref<TransferKey[]>(['a']);
const disabledValue = ref<TransferKey[]>([]);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">展示全选</h3>
      <UTransfer
        v-model="enabledValue"
        :data-source="dataSource"
        :titles="['可选成员', '已选成员']"
        show-select-all
        :list-height="140"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">关闭全选能力</h3>
      <UTransfer
        v-model="disabledValue"
        :data-source="dataSource"
        :titles="['关闭全选', '目标']"
        show-select-all
        :select-all="false"
        :list-height="140"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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
</style>
```

### 单向模式

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品' },
  { key: 'b', label: '设计' },
  { key: 'c', label: '研发' },
];

const value = ref<TransferKey[]>(['a']);
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['单向来源', '单向目标']"
      one-way
      show-select-all
      searchable
      :list-height="160"
    />
    <p class="hint">目标列表中的条目不可移回源列表。</p>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 目标排序

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '设计' },
  { key: 'b', label: '研发' },
  { key: 'c', label: '测试' },
];

const originalValue = ref<TransferKey[]>(['b', 'a']);
const pushValue = ref<TransferKey[]>(['b', 'a']);
const unshiftValue = ref<TransferKey[]>(['b', 'a']);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">原始顺序</h3>
      <UTransfer
        v-model="originalValue"
        :data-source="dataSource"
        :titles="['源', '按数据源顺序']"
        target-order="original"
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">追加到末尾</h3>
      <UTransfer
        v-model="pushValue"
        :data-source="dataSource"
        :titles="['源', '按添加顺序']"
        target-order="push"
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">插入到最前</h3>
      <UTransfer
        v-model="unshiftValue"
        :data-source="dataSource"
        :titles="['源', '最新在前']"
        target-order="unshift"
        :list-height="120"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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
</style>
```

### 状态

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品' },
  { key: 'b', label: '设计' },
  { key: 'c', label: '研发' },
];

const disabledValue = ref<TransferKey[]>(['a']);
const readOnlyValue = ref<TransferKey[]>(['b']);
const errorValue = ref<TransferKey[]>(['c']);
const warningValue = ref<TransferKey[]>([]);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">禁用</h3>
      <UTransfer
        v-model="disabledValue"
        :data-source="dataSource"
        :titles="['禁用', '禁用目标']"
        disabled
        searchable
        show-select-all
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">只读</h3>
      <UTransfer
        v-model="readOnlyValue"
        :data-source="dataSource"
        :titles="['只读', '只读目标']"
        read-only
        searchable
        show-select-all
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">错误</h3>
      <UTransfer
        v-model="errorValue"
        :data-source="dataSource"
        :titles="['错误', '错误目标']"
        status="error"
        :list-height="120"
        empty-text="请至少选择一项"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">警告</h3>
      <UTransfer
        v-model="warningValue"
        :data-source="dataSource"
        :titles="['警告', '警告目标']"
        status="warning"
        :list-height="120"
        empty-text="尚未选择"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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
</style>
```

### 插槽

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品', description: '需求与规划' },
  { key: 'b', label: '设计', description: '视觉与体验' },
  { key: 'c', label: '研发', description: '实现与交付' },
];

const value = ref<TransferKey[]>(['b']);
const emptyValue = ref<TransferKey[]>([]);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">条目与底部插槽</h3>
      <UTransfer
        v-model="value"
        :data-source="dataSource"
        :titles="['自定义来源', '自定义目标']"
        searchable
        :list-height="140"
      >
        <template #item="{ item, checked }">
          <span class="custom-item" :class="{ 'is-checked': checked }">
            <span class="custom-item__label">{{ item.label }}</span>
            <span class="custom-item__description">{{ item.description }}</span>
          </span>
        </template>
        <template #footer="{ side, total }">
          <span>{{ side === 'source' ? '待选' : '已选' }}共 {{ total }} 项</span>
        </template>
      </UTransfer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态插槽</h3>
      <UTransfer v-model="emptyValue" :data-source="[]" :titles="['来源', '目标']">
        <template #empty="{ side }">
          <span class="custom-empty">{{ side === 'source' ? '来源为空' : '目标为空' }}</span>
        </template>
      </UTransfer>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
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

.custom-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  color: var(--uilo-color-text-primary);
}

.custom-item__label {
  font-weight: var(--uilo-font-weight-medium);
}

.custom-item__description {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.custom-item.is-checked .custom-item__label {
  color: var(--uilo-color-action-primary);
}

.custom-empty {
  display: block;
  padding: var(--uilo-space-3);
  color: var(--uilo-color-text-muted);
  text-align: center;
}
</style>
```

### 内部组件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品' },
  { key: 'b', label: '设计' },
  { key: 'c', label: '研发' },
];

const value = ref<TransferKey[]>(['a']);

const subComponents = {
  checkbox: { props: { name: 'members' } },
  input: { props: { autocomplete: 'off' } },
  button: { props: { round: true } },
  icon: { props: { strokeWidth: 2.5 } },
};
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['自定义内部组件', '目标']"
      searchable
      search-placeholder="搜索"
      show-select-all
      :sub-components="subComponents"
      :list-height="160"
    >
      <template #sub-component-input-prefix>
        <span class="custom-prefix">*</span>
      </template>
    </UTransfer>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.custom-prefix {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 事件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import {
  UTransfer,
  type TransferItem,
  type TransferKey,
  type TransferSide,
} from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '杭州', description: '华东' },
  { key: 'b', label: '上海', description: '华东' },
  { key: 'c', label: '成都', description: '西南' },
  { key: 'd', label: '深圳', description: '华南' },
];

const value = ref<TransferKey[]>(['a']);
const lastEvent = ref('');
const lastConfirm = ref('');

const onChange = (keys: TransferKey[]): void => {
  lastEvent.value = `change：${keys.join('、') || '无'}`;
};
const onSearch = (side: TransferSide, query: string): void => {
  lastEvent.value = `search：${side} / ${query || '空'}`;
};
const onSelectChange = (side: TransferSide, keys: TransferKey[]): void => {
  lastEvent.value = `selectChange：${side} / ${keys.join('、') || '无'}`;
};
const onMove = (keys: TransferKey[], from: TransferSide, moved: TransferKey[]): void => {
  lastEvent.value = `move：${from} / ${moved.join('、')} → ${keys.join('、') || '无'}`;
};
const onConfirm = (keys: TransferKey[]): void => {
  lastConfirm.value = keys.join('、') || '无';
};
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['可选城市', '已选城市']"
      searchable
      search-placeholder="搜索城市"
      show-select-all
      confirmable
      :list-height="160"
      empty-text="暂无城市"
      @change="onChange"
      @search="onSearch"
      @select-change="onSelectChange"
      @move="onMove"
      @confirm="onConfirm"
    />
    <p class="hint">最近事件：{{ lastEvent || '无' }}</p>
    <p class="hint confirm-hint">确认：{{ lastConfirm || '未点击' }}</p>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性                 | 类型                                                                 | 默认值      | 说明                                                                           |
| -------------------- | -------------------------------------------------------------------- | ----------- | ------------------------------------------------------------------------------ |
| `modelValue?`        | `TransferKey[]`                                                      | `—`         | 右侧已选项键集合；传入时受控。                                                 |
| `dataSource?`        | `TransferItem[]`                                                     | `[]`        | 全量数据源。                                                                   |
| `titles?`            | `[string, string]`                                                   | `['', '']`  | 左右列表标题，顺序为源列表、目标列表。                                         |
| `searchable?`        | `boolean`                                                            | `false`     | 是否展示搜索框。                                                               |
| `searchPlaceholder?` | `string`                                                             | `''`        | 搜索框占位文案。                                                               |
| `disabled?`          | `boolean`                                                            | `false`     | 是否禁用整个穿梭框。                                                           |
| `readOnly?`          | `boolean`                                                            | `false`     | 是否只读：可浏览与搜索，不可改变选中值。                                       |
| `filterable?`        | `boolean`                                                            | `true`      | 搜索时是否在本地过滤列表。                                                     |
| `filterMethod?`      | `(query: string, item: TransferItem, side: TransferSide) => boolean` | `—`         | 自定义搜索匹配函数；返回 true 表示命中，未提供时按主文案与辅助说明做包含匹配。 |
| `status?`            | `TransferStatus`                                                     | `'default'` | 校验状态，用于表单错误或警告提示。                                             |
| `showSelectAll?`     | `boolean`                                                            | `false`     | 是否展示每列表的全选控件。                                                     |
| `selectAll?`         | `boolean`                                                            | `true`      | 是否启用全选能力；为 false 时不渲染全选控件。                                  |
| `oneWay?`            | `boolean`                                                            | `false`     | 单向模式：只允许从源列表添加到目标列表。                                       |
| `targetOrder?`       | `TransferTargetOrder`                                                | `'push'`    | 目标列表排序方式。                                                             |
| `mobileBar?`         | `boolean`                                                            | `true`      | 触屏是否展示底部操作条。                                                       |
| `clearable?`         | `boolean`                                                            | `true`      | 触屏底部操作条是否展示清空按钮。                                               |
| `confirmable?`       | `boolean`                                                            | `false`     | 触屏底部操作条是否展示确定按钮。                                               |
| `emptyText?`         | `string`                                                             | `''`        | 空列表文案；为空时使用全局语言包。                                             |
| `size?`              | `TransferSize`                                                       | `'md'`      | 尺寸。                                                                         |
| `listHeight?`        | `number \| string`                                                   | `240`       | 列表可视高度；数字按设计稿单位换算。                                           |
| `subComponents?`     | `SubComponents`                                                      | `{}`        | 内部组件配置。                                                                 |

### 事件

| 事件                | 参数                                                                               | 说明                                                           |
| ------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `update:modelValue` | `[value: TransferKey[]]`                                                           | 已选项键集合变化。                                             |
| `change`            | `[value: TransferKey[]]`                                                           | 已选项键集合在用户操作后变化。                                 |
| `search`            | `[side: TransferSide, query: string]`                                              | 某一侧搜索词变化。                                             |
| `selectChange`      | `[side: TransferSide, keys: TransferKey[]]`                                        | 某一侧勾选集合变化。                                           |
| `move`              | `[     value: TransferKey[],     from: TransferSide,     keys: TransferKey[],   ]` | 条目在两侧之间移动完成，携带最新目标键、来源侧与本次移动的键。 |
| `confirm`           | `[value: TransferKey[]]`                                                           | —                                                              |

### 实例方法

| 方法            | 类型                                                                          | 说明 |
| --------------- | ----------------------------------------------------------------------------- | ---- |
| `root`          | `HTMLElement \| null`                                                         | —    |
| `subComponents` | `{     input: InputExpose \| null;     targetInput: InputExpose \| null;   }` | —    |
| `focus`         | `() => void`                                                                  | —    |
| `clear`         | `() => void`                                                                  | —    |

### 插槽

| 插槽                             | 参数 | 说明                       |
| -------------------------------- | ---- | -------------------------- |
| `item`                           | —    | 自定义单个条目内容。       |
| `empty`                          | —    | 自定义空态内容。           |
| `footer`                         | —    | 自定义某一侧面板底部内容。 |
| `sub-component-checkbox-default` | —    | 内部复选框默认插槽。       |
| `sub-component-input-prefix`     | —    | 内部搜索框前缀插槽。       |
| `sub-component-input-suffix`     | —    | 内部搜索框后缀插槽。       |
| `sub-component-button-icon`      | —    | 内部按钮图标插槽。         |
| `sub-component-icon-default`     | —    | 内部图标默认插槽。         |

### 类型定义

#### `TransferKey`

穿梭框条目键。

```ts
string | number;
```

#### `TransferItem`

穿梭框条目。

| 字段           | 类型          | 默认值 | 说明             |
| -------------- | ------------- | ------ | ---------------- |
| `key`          | `TransferKey` | `—`    | 唯一键。         |
| `label`        | `string`      | `—`    | 主文案。         |
| `disabled?`    | `boolean`     | `—`    | 是否禁用该条目。 |
| `description?` | `string`      | `—`    | 辅助说明。       |

#### `TransferSide`

穿梭框侧别。

```ts
'source' | 'target';
```

#### `TransferStatus`

穿梭框校验状态。

```ts
'default' | 'error' | 'warning';
```

#### `TransferTargetOrder`

目标列表排序方式。

```ts
'original' | 'push' | 'unshift';
```

#### `TransferSize`

穿梭框尺寸。

```ts
'sm' | 'md' | 'lg';
```

#### `SubComponents`

内部组件配置。

| 字段        | 类型                   | 默认值 | 说明 |
| ----------- | ---------------------- | ------ | ---- |
| `checkbox?` | `TransferCheckboxPart` | `—`    | —    |
| `input?`    | `TransferInputPart`    | `—`    | —    |
| `button?`   | `TransferButtonPart`   | `—`    | —    |
| `icon?`     | `TransferIconPart`     | `—`    | —    |

#### `TransferItemScope`

自定义条目插槽参数。

| 字段       | 类型           | 默认值 | 说明 |
| ---------- | -------------- | ------ | ---- |
| `item`     | `TransferItem` | `—`    | —    |
| `side`     | `TransferSide` | `—`    | —    |
| `checked`  | `boolean`      | `—`    | —    |
| `disabled` | `boolean`      | `—`    | —    |

#### `TransferEmptyScope`

空态插槽参数。

| 字段    | 类型           | 默认值 | 说明 |
| ------- | -------------- | ------ | ---- |
| `side`  | `TransferSide` | `—`    | —    |
| `query` | `string`       | `—`    | —    |

#### `TransferFooterScope`

面板底部插槽参数。

| 字段    | 类型           | 默认值 | 说明 |
| ------- | -------------- | ------ | ---- |
| `side`  | `TransferSide` | `—`    | —    |
| `total` | `number`       | `—`    | —    |

#### `TransferCheckboxPart`

内部复选框配置。

| 字段      | 类型                                            | 默认值 | 说明 |
| --------- | ----------------------------------------------- | ------ | ---- |
| `props?`  | `Partial<CheckboxProps>`                        | `—`    | —    |
| `events?` | `EventHandlers<CheckboxEmits>`                  | `—`    | —    |
| `slots?`  | `{     default?: CheckboxSlots['default'];   }` | `—`    | —    |

#### `TransferInputPart`

内部搜索框配置。

| 字段      | 类型                                                                          | 默认值 | 说明 |
| --------- | ----------------------------------------------------------------------------- | ------ | ---- |
| `props?`  | `Partial<InputProps>`                                                         | `—`    | —    |
| `events?` | `EventHandlers<InputEmits>`                                                   | `—`    | —    |
| `slots?`  | `{     prefix?: InputSlots['prefix'];     suffix?: InputSlots['suffix'];   }` | `—`    | —    |

#### `TransferButtonPart`

内部按钮配置。

| 字段      | 类型                                                                          | 默认值 | 说明 |
| --------- | ----------------------------------------------------------------------------- | ------ | ---- |
| `props?`  | `Partial<ButtonProps>`                                                        | `—`    | —    |
| `events?` | `EventHandlers<ButtonEmits>`                                                  | `—`    | —    |
| `slots?`  | `{     default?: ButtonSlots['default'];     icon?: ButtonSlots['icon'];   }` | `—`    | —    |

#### `TransferIconPart`

内部图标配置。

| 字段     | 类型                                        | 默认值 | 说明 |
| -------- | ------------------------------------------- | ------ | ---- |
| `props?` | `Partial<IconProps>`                        | `—`    | —    |
| `slots?` | `{     default?: IconSlots['default'];   }` | `—`    | —    |

#### `EventHandlers`

事件处理器映射：把 emits 声明转换为同名处理函数的可选集合。

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
