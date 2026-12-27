---
name: uilo-kit-zh-cn-select
description: "自定义下拉选择器，支持本地筛选、远程搜索、多选新建、标签折叠、键盘导航与可访问性属性。"
---
# USelect 选择器

- 包：`@uilo/kit-select`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/select
- 分类：表单

自定义下拉选择器，支持本地筛选、远程搜索、多选新建、标签折叠、键盘导航与可访问性属性。

## 安装

```bash
pnpm add @uilo/kit-select
```

## 使用

```ts
import { USelect } from '@uilo/kit-select';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { ref } from 'vue';

import { USelect } from '@uilo/kit-select';

const locale = ref('zh-CN');
const options = [
  { label: '中文', value: 'zh-CN' },
  { label: 'English', value: 'en-US' },
  { label: '日本語（暂不可用）', value: 'ja-JP', disabled: true },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">配合表单字段</h3>
      <UFormField label="界面语言" html-for="locale">
        <USelect
          id="locale"
          v-model="locale"
          :options="options"
          required
          aria-describedby="locale-help"
        />
      </UFormField>
      <p id="locale-help" class="demo-hint">选择后立即生效，可用于切换界面语言。</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">占位提示</h3>
      <USelect :options="options" aria-label="界面语言" placeholder="请选择语言" />
    </section>
    <section class="demo-item">
      <h3 id="locale-external-label" class="demo-item__title">外部标签</h3>
      <USelect
        :options="options"
        aria-labelledby="locale-external-label"
        placeholder="由标题提供名称"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <USelect :options="options" size="sm" disabled model-value="zh-CN" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">错误状态</h3>
      <USelect :options="options" invalid model-value="en-US" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 前缀与后缀

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UIcon } from '@uilo/kit-icon';
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('sh');
const applied = ref('');
const options: SelectOption[] = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
];

const apply = (): void => {
  applied.value = city.value;
};
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">后缀操作按钮</h3>
      <p class="demo-item__desc">suffix 位于下拉箭头之前，可放筛选等操作，箭头仍可展开。</p>
      <USelect v-model="city" :loading="false" name="city" :options="options">
        <template #suffix>
          <UButton size="sm" variant="ghost" circle aria-label="筛选" @click="apply">
            <template #icon><UIcon name="search" size="sm" /></template>
          </UButton>
        </template>
      </USelect>
      <p v-if="applied" class="hint">当前筛选：{{ applied }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">前缀图标</h3>
      <p class="demo-item__desc">prefix 放在控件左侧，用于表达字段语义。</p>
      <USelect v-model="city" name="city-prefix" :options="options">
        <template #prefix><UIcon name="filter" size="sm" /></template>
      </USelect>
    </section>
  </div>
</template>

<style scoped>
.demo-list {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: min(100%, var(--uilo-size-360));
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__desc,
.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 本地筛选

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('');
const options = [
  { label: '上海', value: 'sh', group: '一线城市' },
  { label: '北京', value: 'bj', group: '一线城市' },
  { label: '广州', value: 'gz', group: '一线城市' },
  { label: '深圳', value: 'sz', group: '一线城市' },
  { label: '杭州', value: 'hz', group: '新一线' },
  { label: '成都', value: 'cd', group: '新一线' },
];

const filterMethod = (query: string, option: SelectOption): boolean => option.label.includes(query);
</script>

<template>
  <USelect
    v-model="city"
    :options="options"
    filterable
    clearable
    default-first-option
    :filter-method="filterMethod"
    placeholder="搜索城市"
  />
</template>
```

### 多选

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectValue } from '@uilo/kit-select';

const value = ref<SelectValue[]>(['sh']);
const options = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
  { label: '广州', value: 'gz' },
  { label: '深圳', value: 'sz' },
];
</script>

<template>
  <USelect
    v-model="value"
    multiple
    filterable
    allow-create
    :multiple-limit="3"
    :options="options"
    placeholder="选择城市"
  />
</template>
```

### 远程搜索

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('');
const cities: SelectOption[] = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
  { label: '广州', value: 'gz' },
  { label: '深圳', value: 'sz' },
  { label: '杭州', value: 'hz' },
  { label: '成都', value: 'cd' },
];

const search = (query: string): Promise<SelectOption[]> =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(cities.filter((item) => item.label.includes(query)));
    }, 400);
  });
</script>

<template>
  <USelect
    v-model="city"
    remote
    filterable
    :adaptive="true"
    :debounce="300"
    :remote-method="search"
    loading-text="正在搜索…"
    empty-text="暂无选项"
    no-data-text="暂无城市"
    no-match-text="没有匹配城市"
    placeholder="搜索远程城市"
  />
</template>
```

### 折叠标签

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectValue } from '@uilo/kit-select';

const value = ref<SelectValue[]>(['sh', 'bj', 'gz']);
const options = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
  { label: '广州', value: 'gz' },
  { label: '深圳', value: 'sz' },
];
</script>

<template>
  <USelect
    v-model="value"
    multiple
    collapse-tags
    :max-collapse-tags="1"
    :options="options"
    placeholder="选择城市"
  />
</template>
```

### 固定方向

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USelect } from '@uilo/kit-select';

const city = ref('');
const options = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
  { label: '广州', value: 'gz' },
  { label: '深圳', value: 'sz' },
];
</script>

<template>
  <USelect
    v-model="city"
    placement="top"
    :adaptive="false"
    :options="options"
    placeholder="固定向上展开"
  />
</template>
```

### 内部下拉配置

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { USelect, type SelectExpose, type SelectOption } from '@uilo/kit-select';

const select = ref<SelectExpose | null>(null);
const value = ref('sh');
const lastOpen = ref('');
const options: SelectOption[] = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
];

const onInnerOpen = (open: boolean): void => {
  lastOpen.value = String(open);
};
</script>

<template>
  <div class="select-inner">
    <USelect
      ref="select"
      v-model="value"
      :options="options"
      :sub-components="{
        dropdown: {
          props: { panelClass: 'select-inner__panel' },
          events: { 'update:open': onInnerOpen },
        },
      }"
    />
    <div class="select-inner__actions">
      <UButton size="sm" @click="select?.open()">打开</UButton>
      <UButton size="sm" @click="select?.subComponents.dropdown?.toggle()">切换内部面板</UButton>
    </div>
    <p v-if="lastOpen" class="select-inner__hint">内部 update:open：{{ lastOpen }}</p>
  </div>
</template>

<style scoped>
.select-inner {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: min(100%, var(--uilo-size-320));
}

.select-inner__actions {
  display: flex;
  gap: var(--uilo-space-2);
}

.select-inner__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性                  | 类型                                               | 默认值     | 说明                                              |
| --------------------- | -------------------------------------------------- | ---------- | ------------------------------------------------- |
| `modelValue?`         | `SelectValue \| SelectValue[]`                     | `''`       | 双向绑定值；多选时为数组。                        |
| `options`             | `SelectOption[]`                                   | `[]`       | 选项列表。                                        |
| `size?`               | `'sm' \| 'md' \| 'lg'`                             | `'md'`     | 控件高度。                                        |
| `placeholder?`        | `string`                                           | `''`       | 空值时的占位项。                                  |
| `disabled?`           | `boolean`                                          | `false`    | 是否禁用。                                        |
| `invalid?`            | `boolean`                                          | `false`    | 错误态。                                          |
| `required?`           | `boolean`                                          | `false`    | 是否必填（ARIA）。                                |
| `ariaLabel?`          | `string`                                           | `''`       | 无可见标签时的可访问名称。                        |
| `ariaLabelledby?`     | `string`                                           | `''`       | 关联可见标签的 id。                               |
| `ariaDescribedby?`    | `string`                                           | `''`       | 关联提示或错误文本的 id。                         |
| `multiple?`           | `boolean`                                          | `false`    | 是否多选。                                        |
| `filterable?`         | `boolean`                                          | `false`    | 是否可输入关键词筛选。                            |
| `remote?`             | `boolean`                                          | `false`    | 是否远程搜索（配合 `remoteMethod`）。             |
| `remoteMethod?`       | `(query: string) => Promise<SelectOption[]>`       | `—`        | 远程搜索方法，返回匹配的选项。                    |
| `debounce?`           | `number`                                           | `300`      | 远程搜索防抖毫秒数。                              |
| `emptyText?`          | `string`                                           | `''`       | 无匹配项时的文案。                                |
| `loadingText?`        | `string`                                           | `''`       | 远程加载中的文案。                                |
| `id?`                 | `string`                                           | `''`       | 原生 id。                                         |
| `name?`               | `string`                                           | `''`       | 原生 name；提交时写入隐藏 input。                 |
| `clearable?`          | `boolean`                                          | `false`    | 是否显示清除按钮。                                |
| `multipleLimit?`      | `number`                                           | `0`        | 多选上限；0 表示不限制。                          |
| `collapseTags?`       | `boolean`                                          | `false`    | 多选时是否折叠超出数量的标签。                    |
| `maxCollapseTags?`    | `number`                                           | `1`        | 折叠时展示的标签数量。                            |
| `filterMethod?`       | `(query: string, option: SelectOption) => boolean` | `—`        | 自定义本地筛选逻辑。                              |
| `loading?`            | `boolean`                                          | `false`    | 受控加载状态（与远程加载状态合并）。              |
| `noDataText?`         | `string`                                           | `''`       | 无选项时的文案。                                  |
| `noMatchText?`        | `string`                                           | `''`       | 有筛选词但无匹配项时的文案。                      |
| `allowCreate?`        | `boolean`                                          | `false`    | 是否允许创建不存在的选项（需配合 `filterable`）。 |
| `defaultFirstOption?` | `boolean`                                          | `false`    | 打开时是否默认高亮第一项。                        |
| `placement?`          | `'bottom' \| 'top'`                                | `'bottom'` | 面板首选展开方向。                                |
| `adaptive?`           | `boolean`                                          | `true`     | 空间不足时是否自动翻转方向。                      |
| `mobileMode?`         | `'auto' \| 'popover' \| 'sheet'`                   | `—`        | 移动面板模式；`auto` 按输入能力切换。             |
| `subComponents?`      | `SubComponents`                                    | `{}`       | 内部组件配置。                                    |

### 事件

| 事件                | 参数                                    | 说明                          |
| ------------------- | --------------------------------------- | ----------------------------- |
| `update:modelValue` | `[value: SelectValue \| SelectValue[]]` | 选中值变化。                  |
| `change`            | `[value: SelectValue \| SelectValue[]]` | 选中值变化（同原生 change）。 |
| `search`            | `[query: string]`                       | 输入筛选关键词。              |
| `clear`             | `[]`                                    | 点击清除。                    |
| `removeTag`         | `[value: SelectValue]`                  | 多选移除标签。                |
| `visibleChange`     | `[visible: boolean]`                    | 面板展开状态变化。            |

### 实例方法

| 方法            | 类型                                   | 说明           |
| --------------- | -------------------------------------- | -------------- |
| `root`          | `HTMLElement \| null`                  | 根元素。       |
| `subComponents` | `{ dropdown: DropdownExpose \| null }` | 内部组件实例。 |
| `focus`         | `() => void`                           | 聚焦控件。     |
| `open`          | `() => void`                           | 打开面板。     |
| `close`         | `() => void`                           | 关闭面板。     |
| `clear`         | `() => void`                           | 清空值。       |

### 插槽

| 插槽     | 参数                                          | 说明                         |
| -------- | --------------------------------------------- | ---------------------------- |
| `prefix` | —                                             | 左侧内容。                   |
| `suffix` | —                                             | 右侧内容，位于下拉箭头之前。 |
| `option` | `option: SelectOption`<br>`selected: boolean` | 自定义选项内容。             |

### 类型定义

#### `SelectValue`

选择值。

```ts
string | number;
```

#### `SelectOption`

下拉选项。

| 字段        | 类型               | 默认值 | 说明                                   |
| ----------- | ------------------ | ------ | -------------------------------------- |
| `label`     | `string`           | `—`    | 显示文本。                             |
| `value`     | `string \| number` | `—`    | 选项值。                               |
| `disabled?` | `boolean`          | `—`    | 是否禁用。                             |
| `group?`    | `string`           | `—`    | 分组标题；相同分组标题的选项连续渲染。 |

#### `SubComponents`

内部组件配置。

| 字段        | 类型                 | 默认值 | 说明           |
| ----------- | -------------------- | ------ | -------------- |
| `dropdown?` | `SelectDropdownPart` | `—`    | 内部下拉菜单。 |
| `drawer?`   | `SelectDrawerPart`   | `—`    | 内部抽屉。     |

#### `SelectDropdownPart`

内部下拉菜单配置。

| 字段      | 类型                           | 默认值 | 说明             |
| --------- | ------------------------------ | ------ | ---------------- |
| `props?`  | `Partial<DropdownProps>`       | `—`    | 下拉菜单 props。 |
| `events?` | `EventHandlers<DropdownEmits>` | `—`    | 下拉菜单事件。   |

#### `SelectDrawerPart`

内部抽屉配置。

| 字段      | 类型                         | 默认值 | 说明 |
| --------- | ---------------------------- | ------ | ---- |
| `props?`  | `Partial<MobileDrawerProps>` | `—`    | —    |
| `events?` | `EventHandlers<DrawerEmits>` | `—`    | —    |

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
