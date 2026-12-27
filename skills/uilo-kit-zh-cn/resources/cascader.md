---
name: uilo-kit-zh-cn-cascader
description: "按层级逐级选择单个或多个选项，支持搜索路径高亮、悬停/点击展开、标签折叠、懒加载、自定义字段、路径分隔、加载态、键盘操作与移动端层级 tabs 下钻。"
---
# UCascader 级联选择

- 包：`@uilo/kit-cascader`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/cascader
- 分类：表单

按层级逐级选择单个或多个选项，支持搜索路径高亮、悬停/点击展开、标签折叠、懒加载、自定义字段、路径分隔、加载态、键盘操作与移动端层级 tabs 下钻。

## 安装

```bash
pnpm add @uilo/kit-cascader
```

## 使用

```ts
import { UCascader } from '@uilo/kit-cascader';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [
          { value: 'xihu', label: '西湖区' },
          { value: 'binjiang', label: '滨江区' },
        ],
      },
      {
        value: 'ningbo',
        label: '宁波',
        children: [{ value: 'haishu', label: '海曙区' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [
      {
        value: 'nanjing',
        label: '南京',
        children: [{ value: 'xuanwu', label: '玄武区' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: '上海',
    children: [{ value: 'pudong', label: '浦东新区' }],
  },
];

const value = ref('xihu');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    show-path
    searchable
    clearable
    placeholder="请选择地区"
    aria-label="地区"
  />
</template>
```

### 尺寸

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [{ value: 'xihu', label: '西湖区' }],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'xuanwu', label: '玄武区' }],
  },
];

const smValue = ref('xihu');
const mdValue = ref('xihu');
const lgValue = ref('xihu');
</script>

<template>
  <div class="demo-row">
    <UCascader v-model="smValue" :options="options" size="sm" aria-label="小尺寸" />
    <UCascader v-model="mdValue" :options="options" size="md" aria-label="中尺寸" />
    <UCascader v-model="lgValue" :options="options" size="lg" aria-label="大尺寸" />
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

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      { value: 'xihu', label: '西湖区' },
      { value: 'binjiang', label: '滨江区' },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'xuanwu', label: '玄武区' }],
  },
];

const value = ref('xihu');

const filterMethod = (query: string, option: CascaderOption): boolean => {
  const keyword = query.trim().toLowerCase();
  return (
    (option.label?.toLowerCase().includes(keyword) ?? false) ||
    String(option.value).toLowerCase().includes(keyword)
  );
};
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    searchable
    :filter-method="filterMethod"
    show-path
    clearable
    placeholder="搜索名称或值"
    aria-label="搜索地区"
  />
</template>
```

### 任意层级选择

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      { value: 'xihu', label: '西湖区' },
      { value: 'binjiang', label: '滨江区' },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'xuanwu', label: '玄武区' }],
  },
];

const value = ref('zhejiang');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    change-on-select
    show-path
    placeholder="任意层级可选"
    aria-label="任意层级可选"
  />
</template>
```

### 多选与标签

```vue
<script setup lang="ts">
import { ref } from 'vue';

import {
  UCascader,
  type CascaderCheckedStrategy,
  type CascaderOption,
  type CascaderValue,
} from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [
          { value: 'xihu', label: '西湖区' },
          { value: 'binjiang', label: '滨江区' },
        ],
      },
      {
        value: 'ningbo',
        label: '宁波',
        children: [{ value: 'haishu', label: '海曙区' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [
      {
        value: 'nanjing',
        label: '南京',
        children: [{ value: 'xuanwu', label: '玄武区' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: '上海',
    children: [{ value: 'pudong', label: '浦东新区' }],
  },
];

const value = ref<CascaderValue[]>(['xihu', 'pudong']);
const strategy = ref<CascaderCheckedStrategy>('parent');

const strategies: { value: CascaderCheckedStrategy; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'parent', label: '父级' },
  { value: 'child', label: '子级' },
];
</script>

<template>
  <div class="demo-field">
    <span id="multiple-label" class="demo-label">多选地区</span>
    <div class="demo-strategies" role="group" aria-label="多选策略">
      <button
        v-for="item in strategies"
        :key="item.value"
        type="button"
        class="demo-strategy"
        :class="{ 'is-active': strategy === item.value }"
        @click="strategy = item.value"
      >
        {{ item.label }}
      </button>
    </div>
    <UCascader
      id="multiple-cascader"
      v-model="value"
      :options="options"
      multiple
      change-on-select
      :show-checked-strategy="strategy"
      searchable
      show-path
      clearable
      :min="1"
      :max="3"
      name="region"
      aria-labelledby="multiple-label"
      aria-describedby="multiple-hint"
      placeholder="选择地区"
    />
    <span id="multiple-hint" class="demo-hint">
      至少选择一个，最多三个；选中父级会替换其已选子级
    </span>
  </div>
</template>

<style scoped>
.demo-field {
  display: grid;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.demo-label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-strategies {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-1);
}

.demo-strategy {
  min-height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-2);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font: inherit;
  font-size: var(--uilo-font-size-12);
}

.demo-strategy.is-active {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
}
</style>
```

### 标签折叠

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption, type CascaderValue } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [{ value: 'xihu', label: '西湖区' }],
      },
      {
        value: 'ningbo',
        label: '宁波',
        children: [{ value: 'haishu', label: '海曙区' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: '上海',
    children: [{ value: 'pudong', label: '浦东新区' }],
  },
];

const value = ref<CascaderValue[]>(['xihu', 'pudong', 'haishu']);
</script>

<template>
  <UCascader
    id="collapse-tags-cascader"
    v-model="value"
    :options="options"
    multiple
    collapse-tags
    :max-collapse-tags="1"
    show-path
    clearable
    :sub-components="{ tag: { props: { variant: 'brand' } } }"
    placeholder="选择地区"
    aria-label="折叠标签"
  />
</template>
```

### 展开方式

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [
          { value: 'xihu', label: '西湖区' },
          { value: 'binjiang', label: '滨江区' },
        ],
      },
      {
        value: 'ningbo',
        label: '宁波',
        children: [{ value: 'haishu', label: '海曙区' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [
      {
        value: 'nanjing',
        label: '南京',
        children: [{ value: 'xuanwu', label: '玄武区' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: '上海',
    children: [{ value: 'pudong', label: '浦东新区' }],
  },
];

const value = ref('');
</script>

<template>
  <UCascader
    id="expand-trigger-cascader"
    v-model="value"
    :options="options"
    expand-trigger="hover"
    show-path
    placeholder="悬停展开"
    aria-label="悬停展开"
  />
</template>
```

### 懒加载

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  { value: 'zhejiang', label: '浙江' },
  { value: 'jiangsu', label: '江苏' },
];

const childrenMap: Record<string, CascaderOption[]> = {
  zhejiang: [
    { value: 'hangzhou', label: '杭州' },
    { value: 'ningbo', label: '宁波' },
  ],
  jiangsu: [{ value: 'nanjing', label: '南京' }],
  hangzhou: [
    { value: 'xihu', label: '西湖区', isLeaf: true },
    { value: 'binjiang', label: '滨江区', isLeaf: true },
  ],
  ningbo: [{ value: 'haishu', label: '海曙区', isLeaf: true }],
  nanjing: [{ value: 'xuanwu', label: '玄武区', isLeaf: true }],
};

const loadData = (option: CascaderOption): Promise<CascaderOption[]> =>
  new Promise((resolve) => {
    window.setTimeout(() => resolve(childrenMap[String(option.value)] ?? []), 400);
  });

const value = ref('');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    lazy
    :load-data="loadData"
    show-path
    clearable
    placeholder="逐级加载地区"
    aria-label="懒加载地区"
  />
</template>
```

### 自定义字段

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderFieldNames } from '@uilo/kit-cascader';

interface CustomOption extends Record<string, unknown> {
  id: string;
  name: string;
  items?: CustomOption[];
}

const options: CustomOption[] = [
  {
    id: 'zhejiang',
    name: '浙江',
    items: [
      { id: 'xihu', name: '西湖区' },
      { id: 'binjiang', name: '滨江区' },
    ],
  },
  {
    id: 'jiangsu',
    name: '江苏',
    items: [{ id: 'xuanwu', name: '玄武区' }],
  },
];

const fieldNames: CascaderFieldNames = {
  value: 'id',
  label: 'name',
  children: 'items',
};

const value = ref('xihu');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    :field-names="fieldNames"
    show-path
    placeholder="选择地区"
    aria-label="自定义字段"
  />
</template>
```

### 路径显示

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [{ value: 'xihu', label: '西湖区' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [
      { value: 'nanjing', label: '南京', children: [{ value: 'xuanwu', label: '玄武区' }] },
    ],
  },
];

const value = ref('xihu');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    show-path
    separator=" › "
    placeholder="选择地区"
    aria-label="自定义路径分隔符"
  />
</template>
```

### 加载态

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [{ value: 'xihu', label: '西湖区' }],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'xuanwu', label: '玄武区' }],
  },
];

const value = ref('');
const loading = ref(false);
</script>

<template>
  <div class="demo-row">
    <button type="button" class="demo-button" @click="loading = !loading">切换加载</button>
    <UCascader
      id="loading-cascader"
      v-model="value"
      :options="options"
      :loading="loading"
      placeholder="加载中"
      aria-label="加载态"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > :deep(.u-cascader) {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}

.demo-button {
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

### 状态

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [{ value: 'xihu', label: '西湖区' }],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'xuanwu', label: '玄武区' }],
  },
];

const readOnlyValue = ref('xihu');
const disabledValue = ref('');
const invalidValue = ref('');
const requiredValue = ref('');
</script>

<template>
  <div class="demo-row">
    <UCascader
      id="states-readonly"
      v-model="readOnlyValue"
      :options="options"
      read-only
      aria-label="只读"
    />
    <UCascader
      id="states-disabled"
      v-model="disabledValue"
      :options="options"
      disabled
      placeholder="禁用"
      aria-label="禁用"
    />
    <UCascader
      id="states-invalid"
      v-model="invalidValue"
      :options="options"
      invalid
      placeholder="错误"
      aria-label="错误"
    />
    <UCascader
      id="states-required"
      v-model="requiredValue"
      :options="options"
      required
      placeholder="必填"
      aria-label="必填"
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

### 插槽

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [{ value: 'xihu', label: '西湖区' }],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'xuanwu', label: '玄武区' }],
  },
];

const value = ref('xihu');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">触发器与选项</h3>
      <UCascader
        id="slots-cascader"
        v-model="value"
        :options="options"
        placeholder="自定义内容"
        aria-label="自定义内容"
      >
        <template #prefix><span class="demo-badge">区</span></template>
        <template #suffix><span class="demo-badge">域</span></template>
        <template #option="{ option, selected }">
          <span class="demo-option">{{ selected ? '●' : '○' }} {{ option.label }}</span>
        </template>
        <template #sub-component-drawer-header>
          <span class="demo-title">选择地区</span>
        </template>
      </UCascader>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态与内部标题</h3>
      <UCascader
        id="slots-empty"
        v-model="emptyValue"
        :options="[]"
        placeholder="空数据"
        aria-label="空数据"
      >
        <template #empty>
          <span class="demo-empty">没有可选地区</span>
        </template>
        <template #sub-component-popover-title>
          <span class="demo-title">选择地区</span>
        </template>
      </UCascader>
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

.demo-title {
  font-weight: var(--uilo-font-weight-medium);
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

import { UCascader, type CascaderOption, type CascaderValue } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      { value: 'xihu', label: '西湖区' },
      { value: 'binjiang', label: '滨江区' },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'xuanwu', label: '玄武区' }],
  },
];

const value = ref<CascaderValue[]>(['xihu']);
const lastEvent = ref('暂无');

const describe = (input: CascaderValue | CascaderValue[]): string =>
  Array.isArray(input) ? input.join(', ') : String(input);

const onUpdate = (input: CascaderValue | CascaderValue[]): void => {
  lastEvent.value = `更新：${describe(input)}`;
};
const onChange = (input: CascaderValue | CascaderValue[]): void => {
  lastEvent.value = `变化：${describe(input)}`;
};
const onSearch = (query: string): void => {
  lastEvent.value = `搜索：${query || '空'}`;
};
const onExpand = (path: CascaderValue[]): void => {
  lastEvent.value = `展开：${path.join(' / ')}`;
};
const onVisible = (open: boolean): void => {
  lastEvent.value = `显隐：${open ? '打开' : '关闭'}`;
};
const onRemove = (removed: CascaderValue): void => {
  lastEvent.value = `移除：${removed}`;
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
    <UCascader
      id="events-cascader"
      v-model="value"
      :options="options"
      multiple
      searchable
      show-path
      clearable
      aria-label="事件"
      @update:model-value="onUpdate"
      @change="onChange"
      @search="onSearch"
      @expand="onExpand"
      @focus="onFocus"
      @blur="onBlur"
      @visible-change="onVisible"
      @remove-tag="onRemove"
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

## API

### 属性

| 属性                   | 类型                                                                         | 默认值    | 说明                                                               |
| ---------------------- | ---------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------ |
| `modelValue?`          | `CascaderValue \| CascaderValue[]`                                           | `—`       | 双向绑定值；多选时为数组。                                         |
| `options`              | `CascaderOption[]`                                                           | `[]`      | 级联选项树。                                                       |
| `multiple?`            | `boolean`                                                                    | `false`   | 是否多选。                                                         |
| `searchable?`          | `boolean`                                                                    | `false`   | 是否显示搜索框。                                                   |
| `clearable?`           | `boolean`                                                                    | `false`   | 是否显示清除按钮。                                                 |
| `changeOnSelect?`      | `boolean`                                                                    | `false`   | 是否允许选择任意层级；关闭时只有叶子节点可选择。                   |
| `expandTrigger?`       | `CascaderExpandTrigger`                                                      | `'click'` | 展开下一级的方式；hover 时悬停展开、点击选择。                     |
| `fieldNames?`          | `CascaderFieldNames`                                                         | `{}`      | 选项字段映射；用于对接 id/name/items 等自定义结构。                |
| `lazy?`                | `boolean`                                                                    | `false`   | 是否启用懒加载；开启后展开未加载节点时调用 loadData。              |
| `loadData?`            | `(option: CascaderOption) => Promise<CascaderOption[]> \| CascaderOption[]`  | `—`       | 加载子级的函数；仅在 lazy 开启时生效。                             |
| `filterMethod?`        | `(query: string, option: CascaderOption, path: CascaderOption[]) => boolean` | `—`       | 自定义搜索匹配；返回 true 表示命中。                               |
| `separator?`           | `string`                                                                     | `' / '`   | 路径分隔符。                                                       |
| `showCheckedStrategy?` | `CascaderCheckedStrategy`                                                    | `'all'`   | 多选值策略。                                                       |
| `collapseTags?`        | `boolean`                                                                    | `false`   | 多选时是否折叠超出数量的标签。                                     |
| `maxCollapseTags?`     | `number`                                                                     | `1`       | 折叠时最多展示的标签数量；其余以 +N 展示。                         |
| `loading?`             | `boolean`                                                                    | `false`   | 是否加载中；展示骨架占位。                                         |
| `needConfirm?`         | `boolean`                                                                    | `true`    | 移动端是否显示底部确认操作；关闭后点选即提交，多选仍保留取消按钮。 |
| `mobileMode?`          | `'auto' \| 'popover' \| 'sheet'`                                             | `—`       | 移动面板模式；`auto` 按输入能力切换。                              |
| `showPath?`            | `boolean`                                                                    | `false`   | 触发器是否显示完整路径。                                           |
| `disabled?`            | `boolean`                                                                    | `false`   | 是否禁用。                                                         |
| `readOnly?`            | `boolean`                                                                    | `false`   | 是否只读；可聚焦但不可修改。                                       |
| `placeholder?`         | `string`                                                                     | `''`      | 占位文案，同时作为面板标题的兜底。                                 |
| `size?`                | `'sm' \| 'md' \| 'lg'`                                                       | `'md'`    | 尺寸档位。                                                         |
| `min?`                 | `number`                                                                     | `0`       | 多选最少选择数量；0 表示不限制。                                   |
| `max?`                 | `number`                                                                     | `0`       | 多选最多选择数量；0 表示不限制。                                   |
| `invalid?`             | `boolean`                                                                    | `false`   | 错误态。                                                           |
| `required?`            | `boolean`                                                                    | `false`   | 是否必填（ARIA）。                                                 |
| `id?`                  | `string`                                                                     | `''`      | 原生 id。                                                          |
| `name?`                | `string`                                                                     | `''`      | 原生 name；提交时写入隐藏 input。                                  |
| `ariaLabel?`           | `string`                                                                     | `''`      | 无可见标签时的可访问名称。                                         |
| `ariaLabelledby?`      | `string`                                                                     | `''`      | 关联可见标签的 id。                                                |
| `ariaDescribedby?`     | `string`                                                                     | `''`      | 关联提示或错误文本的 id。                                          |
| `subComponents?`       | `SubComponents`                                                              | `{}`      | 内部组件配置。                                                     |

### 事件

| 事件                | 参数                                              | 说明                          |
| ------------------- | ------------------------------------------------- | ----------------------------- |
| `update:modelValue` | `[value: CascaderValue \| CascaderValue[]]`       | 选中值变化。                  |
| `change`            | `[value: CascaderValue \| CascaderValue[]]`       | 选中值变化（同原生 change）。 |
| `search`            | `[query: string]`                                 | 搜索关键词变化。              |
| `expand`            | `[path: CascaderValue[], option: CascaderOption]` | 展开某一级节点。              |
| `focus`             | `[]`                                              | 触发器获得焦点。              |
| `blur`              | `[event: FocusEvent]`                             | 触发器失去焦点。              |
| `visibleChange`     | `[open: boolean]`                                 | 面板打开或关闭。              |
| `removeTag`         | `[value: CascaderValue]`                          | 移除一个多选标签。            |

### 实例方法

| 方法            | 类型                                                                          | 说明           |
| --------------- | ----------------------------------------------------------------------------- | -------------- |
| `root`          | `HTMLElement \| null`                                                         | 根元素。       |
| `subComponents` | `{     popover: PopoverExpose \| null;     drawer: DrawerExpose \| null;   }` | 内部组件实例。 |
| `focus`         | `() => void`                                                                  | 聚焦触发器。   |
| `open`          | `() => void`                                                                  | 打开面板。     |
| `close`         | `() => void`                                                                  | 关闭面板。     |
| `clear`         | `() => void`                                                                  | 清空值。       |

### 插槽

| 插槽                          | 参数                                                                                                                                       | 说明             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `prefix`                      | —                                                                                                                                          | 触发器左侧内容。 |
| `suffix`                      | —                                                                                                                                          | 触发器右侧内容。 |
| `option`                      | `option: CascaderOption`<br>`level: number`<br>`selected: boolean`<br>`expanded: boolean`<br>`active: boolean`<br>`path: CascaderOption[]` | 自定义选项内容。 |
| `empty`                       | —                                                                                                                                          | 空状态。         |
| `sub-component-popover-title` | —                                                                                                                                          | 内部气泡标题。   |
| `sub-component-drawer-header` | —                                                                                                                                          | 内部抽屉头部。   |

### 类型定义

#### `CascaderValue`

级联选择值。

```ts
string | number;
```

#### `CascaderOption`

级联选项节点。

| 字段        | 类型               | 默认值 | 说明                                                             |
| ----------- | ------------------ | ------ | ---------------------------------------------------------------- |
| `value?`    | `CascaderValue`    | `—`    | 选项值；同一棵树内应保持唯一。使用 fieldNames 时可省略标准字段。 |
| `label?`    | `string`           | `—`    | 显示文本。使用 fieldNames 时可省略标准字段。                     |
| `children?` | `CascaderOption[]` | `—`    | 子级选项。                                                       |
| `disabled?` | `boolean`          | `—`    | 是否禁用。                                                       |
| `isLeaf?`   | `boolean`          | `—`    | 是否为叶子节点；懒加载时用于区分叶子和未加载分支。               |

#### `CascaderExpandTrigger`

展开触发方式。

```ts
'click' | 'hover';
```

#### `CascaderFieldNames`

选项字段映射，用于对接 id/name/items 等自定义结构。

| 字段        | 类型     | 默认值       | 说明                                                   |
| ----------- | -------- | ------------ | ------------------------------------------------------ |
| `value?`    | `string` | `'value'`    | 值字段名。                                             |
| `label?`    | `string` | `'label'`    | 显示文本字段名。                                       |
| `children?` | `string` | `'children'` | 子级字段名。                                           |
| `disabled?` | `string` | `'disabled'` | 禁用字段名。                                           |
| `isLeaf?`   | `string` | `'isLeaf'`   | 叶子节点标记字段名；懒加载时用于区分叶子和未加载分支。 |

#### `CascaderCheckedStrategy`

多选值策略。

- `all`：保留全部选中值。
- `parent`：选中父级时替换其已选后代。
- `child`：选中子级时替换其已选祖先，选中父级时不记录父值。

```ts
'all' | 'parent' | 'child';
```

#### `SubComponents`

内部组件配置。

| 字段       | 类型                  | 默认值 | 说明       |
| ---------- | --------------------- | ------ | ---------- |
| `popover?` | `CascaderPopoverPart` | `—`    | 内部气泡。 |
| `drawer?`  | `CascaderDrawerPart`  | `—`    | 内部抽屉。 |
| `tag?`     | `CascaderTagPart`     | `—`    | 内部标签。 |

#### `CascaderPopoverPart`

内部气泡配置。

| 字段      | 类型                                       | 默认值 | 说明                                       |
| --------- | ------------------------------------------ | ------ | ------------------------------------------ |
| `props?`  | `Partial<PopoverProps>`                    | `—`    | 气泡 props。                               |
| `events?` | `EventHandlers<PopoverEmits>`              | `—`    | 气泡事件。                                 |
| `slots?`  | `{     title?: PopoverSlots['title'];   }` | `—`    | 气泡插槽；仅开放标题，内容由级联面板独占。 |

#### `CascaderDrawerPart`

内部抽屉配置。

| 字段      | 类型                                        | 默认值 | 说明                   |
| --------- | ------------------------------------------- | ------ | ---------------------- |
| `props?`  | `Partial<MobileDrawerProps>`                | `—`    | 抽屉 props。           |
| `events?` | `EventHandlers<DrawerEmits>`                | `—`    | 抽屉事件。             |
| `slots?`  | `{     header?: DrawerSlots['header'];   }` | `—`    | 抽屉插槽；仅开放头部。 |

#### `CascaderTagPart`

内部标签配置；多选标签为重复实例，只转发 props 与 events。

| 字段      | 类型                      | 默认值 | 说明         |
| --------- | ------------------------- | ------ | ------------ |
| `props?`  | `Partial<TagProps>`       | `—`    | 标签 props。 |
| `events?` | `EventHandlers<TagEmits>` | `—`    | 标签事件。   |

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
