---
name: uilo-kit-zh-cn-mentions
description: "基于多行输入的提及组件，支持多触发字符、候选过滤与查询校验、整块删除、键盘选择、错误/必填状态、自定义插槽与触屏内联列表。"
---
# UMentions 提及输入

- 包：`@uilo/kit-mentions`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/mentions
- 分类：表单

基于多行输入的提及组件，支持多触发字符、候选过滤与查询校验、整块删除、键盘选择、错误/必填状态、自定义插槽与触屏内联列表。

## 安装

```bash
pnpm add @uilo/kit-mentions
```

## 使用

```ts
import { UMentions } from '@uilo/kit-mentions';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];

const value = ref('');
const picked = ref('');
</script>

<template>
  <div class="demo">
    <UMentions
      id="mentions-basic"
      v-model="value"
      :options="options"
      aria-label="提及成员"
      placeholder="输入 @ 提及成员"
      @select="picked = $event.label"
    />
    <p id="mentions-selected" class="demo__selected">{{ picked }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo__selected {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### 尺寸

```vue
<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
</script>

<template>
  <div class="demo">
    <UMentions
      :options="options"
      size="sm"
      :rows="2"
      placeholder="小尺寸，输入 @ 提及"
      aria-label="小尺寸"
    />
    <UMentions
      :options="options"
      size="md"
      :rows="2"
      placeholder="中尺寸，输入 @ 提及"
      aria-label="中尺寸"
    />
    <UMentions
      :options="options"
      size="lg"
      :rows="2"
      placeholder="大尺寸，输入 @ 提及"
      aria-label="大尺寸"
    />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: calc(460 * var(--uilo-unit));
}
</style>
```

### 状态

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
const disabledValue = ref('@林晓 ');
const readonlyValue = ref('@陈默 ');
const invalidValue = ref('');
const loadingValue = ref('');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">禁用与只读</h3>
      <UMentions
        id="mentions-disabled"
        v-model="disabledValue"
        :options="options"
        disabled
        aria-label="禁用的提及输入"
      />
      <UMentions
        id="mentions-readonly"
        v-model="readonlyValue"
        :options="options"
        read-only
        aria-label="只读的提及输入"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">错误与必填</h3>
      <UMentions
        id="mentions-invalid"
        v-model="invalidValue"
        :options="options"
        invalid
        required
        placeholder="输入 @ 查看错误态"
        aria-label="错误态提及输入"
        aria-describedby="mentions-invalid-help"
      />
      <p id="mentions-invalid-help" class="demo-item__hint">该字段必填，且当前内容无效。</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">加载中</h3>
      <UMentions
        id="mentions-loading"
        v-model="loadingValue"
        :options="options"
        loading
        placeholder="输入 @ 查看加载状态"
        aria-label="加载中的提及输入"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态</h3>
      <UMentions
        id="mentions-empty"
        v-model="emptyValue"
        :options="[]"
        empty-text="暂无候选"
        placeholder="输入 @ 查看空态"
        aria-label="空候选提及输入"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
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

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 触发字符与分隔符

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const tags: MentionsOption[] = [
  { value: 'bug', label: '缺陷' },
  { value: 'feature', label: '需求' },
  { value: 'docs', label: '文档' },
  { value: 'blocked', label: '已阻塞', disabled: true },
];
const tagValue = ref('');
const multiValue = ref('');
const lastSearch = ref('');
const lastSelect = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">触发字符与分隔符</h3>
      <span id="tag-label" class="demo-item__label">标签提及</span>
      <UMentions
        id="mentions-tags"
        v-model="tagValue"
        :options="tags"
        trigger="#"
        split=","
        :filterable="false"
        :rows="2"
        :maxlength="120"
        placeholder="输入 # 选择标签"
        aria-labelledby="tag-label"
        aria-describedby="tag-hint"
        @search="lastSearch = $event"
        @select="lastSelect = $event.label"
      />
      <p id="tag-hint" class="demo-item__hint">搜索：{{ lastSearch }} · 选择：{{ lastSelect }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">多触发符</h3>
      <UMentions
        id="mentions-multi"
        v-model="multiValue"
        :options="tags"
        :prefix="['#', '@']"
        split=","
        :rows="2"
        placeholder="输入 # 或 @ 选择标签"
        aria-label="多触发符提及输入"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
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

.demo-item__label {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 过滤与校验

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
  { value: 'liu', label: '刘洋' },
];
const customValue = ref('');
const validateValue = ref('');
const lastSearch = ref('');

const filterByValue = (query: string, option: MentionsOption): boolean =>
  String(option.value).startsWith(query.toLowerCase());
const validateSearch = (text: string): boolean => !text.includes(' ');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">自定义过滤</h3>
      <UMentions
        id="mentions-custom-filter"
        v-model="customValue"
        :options="options"
        :filter-option="filterByValue"
        placeholder="输入 @l 按 value 前缀匹配"
        aria-label="自定义过滤"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">校验查询</h3>
      <p class="demo-item__hint">查询包含空格时关闭候选面板。</p>
      <UMentions
        id="mentions-validate"
        v-model="validateValue"
        :options="options"
        :validate-search="validateSearch"
        placeholder="输入 @林 空格 试试"
        aria-label="校验查询"
        @search="lastSearch = $event"
      />
      <p class="demo-item__hint">当前查询：{{ lastSearch || '—' }}</p>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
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

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 整块删除

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'bug', label: '缺陷' },
  { value: 'feature', label: '需求' },
  { value: 'docs', label: '文档' },
];
const value = ref('');
</script>

<template>
  <div class="demo">
    <UMentions
      id="mentions-whole"
      v-model="value"
      :options="options"
      :prefix="['#', '@']"
      split=","
      whole
      :rows="2"
      placeholder="插入提及后按 Backspace 整块删除"
      aria-label="整块删除"
    />
    <p class="demo-item__hint">将光标放到已插入的提及后，按一次 Backspace 删除整个提及。</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 插槽

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
const value = ref('');
const loadingValue = ref('');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">自定义候选</h3>
      <UMentions
        id="mentions-slots"
        v-model="value"
        :options="options"
        placeholder="输入 @ 查看自定义候选"
        aria-label="候选插槽"
      >
        <template #option="{ option }">
          <span class="demo-option-label">{{ option.label }}</span>
          <span class="demo-option-value">{{ option.value }}</span>
        </template>
      </UMentions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">加载态</h3>
      <UMentions
        id="mentions-slots-loading"
        v-model="loadingValue"
        :options="options"
        loading
        placeholder="输入 @ 查看加载插槽"
        aria-label="加载插槽"
      >
        <template #loading>正在加载候选…</template>
      </UMentions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态</h3>
      <UMentions
        id="mentions-slots-empty"
        v-model="emptyValue"
        :options="[]"
        placeholder="输入 @ 查看空态插槽"
        aria-label="空态插槽"
      >
        <template #empty>没有可提及的成员</template>
      </UMentions>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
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

.demo-option-label {
  flex: 1;
  min-width: 0;
}

.demo-option-value {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 事件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
const value = ref('');
const log = ref<string[]>([]);

const record = (name: string, detail: string): void => {
  log.value = [`${name}: ${detail}`, ...log.value].slice(0, 5);
};
</script>

<template>
  <div class="demo">
    <UMentions
      id="mentions-events"
      v-model="value"
      :options="options"
      placeholder="输入 @ 触发事件"
      aria-label="事件示例"
      @update:model-value="record('update', $event)"
      @search="record('search', $event)"
      @select="record('select', $event.label)"
      @focus="record('focus', '')"
      @blur="record('blur', '')"
    />
    <p class="demo-value">当前值：{{ value || '—' }}</p>
    <ul class="demo-log">
      <li v-for="item in log" :key="item">{{ item }}</li>
    </ul>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo-log {
  display: grid;
  gap: var(--uilo-space-1);
  margin: 0;
  padding-left: var(--uilo-space-4);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 内部组件

```vue
<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
const subComponents = {
  popover: {
    props: { panelClass: 'demo-mentions-panel' },
  },
};
</script>

<template>
  <div class="demo">
    <UMentions
      :options="options"
      :sub-components="subComponents"
      :rows="2"
      placeholder="输入 @ 使用自定义面板"
      aria-label="内部组件"
    />
    <p class="demo-item__hint">通过 subComponents 为内部气泡追加 panelClass。</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 弹出位置

```vue
<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">下方（默认）</h3>
      <UMentions
        :options="options"
        placement="bottom"
        :rows="2"
        placeholder="输入 @ 向下展开"
        aria-label="下方面板"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">上方</h3>
      <UMentions
        :options="options"
        placement="top"
        :rows="2"
        placeholder="输入 @ 向上展开"
        aria-label="上方面板"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 移动面板模式

```vue
<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">自动</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="auto"
        placeholder="输入 @ 按输入能力切换"
        aria-label="自动面板"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">气泡</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="popover"
        placeholder="输入 @ 始终使用气泡"
        aria-label="气泡面板"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">内联列表</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="inline"
        placeholder="输入 @ 始终在输入框下方展示"
        aria-label="内联列表面板"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## API

### 属性

| 属性               | 类型                                                 | 默认值     | 说明                                                                                                                                                  |
| ------------------ | ---------------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue?`      | `string`                                             | `''`       | 双向绑定值。                                                                                                                                          |
| `options`          | `MentionsOption[]`                                   | `[]`       | 候选列表。                                                                                                                                            |
| `trigger?`         | `string`                                             | `'@'`      | 触发字符。                                                                                                                                            |
| `prefix?`          | `string \| string[]`                                 | `—`        | 触发字符集合，优先于 `trigger`。                                                                                                                      |
| `split?`           | `string`                                             | `' '`      | 插入后追加的分隔符，也用于终止当前提及词。                                                                                                            |
| `whole?`           | `boolean`                                            | `false`    | Backspace 是否整块删除一个提及。                                                                                                                      |
| `filterable?`      | `boolean`                                            | `true`     | 是否按输入内容筛选候选。                                                                                                                              |
| `filterOption?`    | `(query: string, option: MentionsOption) => boolean` | `—`        | 自定义候选过滤；不设置时按 label 包含匹配。                                                                                                           |
| `validateSearch?`  | `(query: string, split: string) => boolean`          | `—`        | 校验当前查询是否展示候选；返回 false 关闭面板。                                                                                                       |
| `disabled?`        | `boolean`                                            | `false`    | 是否禁用。                                                                                                                                            |
| `readOnly?`        | `boolean`                                            | `false`    | 是否只读。                                                                                                                                            |
| `invalid?`         | `boolean`                                            | `false`    | 错误态。                                                                                                                                              |
| `required?`        | `boolean`                                            | `false`    | 是否必填（ARIA）。                                                                                                                                    |
| `size?`            | `'sm' \| 'md' \| 'lg'`                               | `'md'`     | 输入尺寸。                                                                                                                                            |
| `rows?`            | `number`                                             | `3`        | 初始行数。                                                                                                                                            |
| `maxlength?`       | `number`                                             | `—`        | 最大字符数。                                                                                                                                          |
| `placeholder?`     | `string`                                             | `''`       | 占位文本。                                                                                                                                            |
| `loading?`         | `boolean`                                            | `false`    | 候选是否加载中。                                                                                                                                      |
| `emptyText?`       | `string`                                             | `''`       | 无候选时的空态文案；为空时使用全局语言包。                                                                                                            |
| `ariaLabel?`       | `string`                                             | `''`       | 无可见标签时的可访问名称。                                                                                                                            |
| `ariaLabelledby?`  | `string`                                             | `''`       | 关联可见标签的 id。                                                                                                                                   |
| `ariaDescribedby?` | `string`                                             | `''`       | 关联提示或错误文本的 id。                                                                                                                             |
| `mobileMode?`      | `'auto' \| 'popover' \| 'inline' \| 'sheet'`         | `—`        | 移动面板模式：`auto` 按输入能力切换（触屏内联、桌面气泡）、`popover` 锚定气泡、`inline` 输入框下方内联列表。 兼容值 `sheet` 已废弃，映射为 `inline`。 |
| `placement?`       | `PopoverProps['placement']`                          | `'bottom'` | 候选面板出现位置。                                                                                                                                    |
| `subComponents?`   | `SubComponents`                                      | `{}`       | 内部组件配置。                                                                                                                                        |

### 事件

| 事件                | 参数                       | 说明                     |
| ------------------- | -------------------------- | ------------------------ |
| `update:modelValue` | `[value: string]`          | 内容变化。               |
| `search`            | `[query: string]`          | 触发字符后的关键词变化。 |
| `select`            | `[option: MentionsOption]` | 选择候选项。             |
| `focus`             | `[]`                       | 输入框获得焦点。         |
| `blur`              | `[]`                       | 输入框失去焦点。         |

### 实例方法

| 方法            | 类型                                        | 说明            |
| --------------- | ------------------------------------------- | --------------- |
| `root`          | `HTMLElement \| null`                       | 根元素。        |
| `textarea`      | `HTMLTextAreaElement \| null`               | 原生 textarea。 |
| `subComponents` | `{     popover: PopoverExpose \| null;   }` | 内部组件实例。  |
| `focus`         | `() => void`                                | 聚焦输入。      |
| `blur`          | `() => void`                                | 失焦输入。      |
| `close`         | `() => void`                                | 关闭候选面板。  |

### 插槽

| 插槽      | 参数                                                             | 说明           |
| --------- | ---------------------------------------------------------------- | -------------- |
| `option`  | `option: MentionsOption`<br>`index: number`<br>`active: boolean` | 自定义候选项。 |
| `empty`   | —                                                                | 自定义空态。   |
| `loading` | —                                                                | 自定义加载态。 |

### 类型定义

#### `MentionsOption`

提及候选项。

| 字段        | 类型               | 默认值 | 说明                               |
| ----------- | ------------------ | ------ | ---------------------------------- |
| `value`     | `string \| number` | `—`    | 选项值。                           |
| `label`     | `string`           | `—`    | 显示文本，也是插入到输入框的文本。 |
| `disabled?` | `boolean`          | `—`    | 是否禁用。                         |

#### `SubComponents`

内部组件配置。

| 字段       | 类型                  | 默认值 | 说明       |
| ---------- | --------------------- | ------ | ---------- |
| `popover?` | `MentionsPopoverPart` | `—`    | 候选面板。 |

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

#### `MentionsPopoverPart`

内部气泡配置。

| 字段      | 类型                          | 默认值 | 说明         |
| --------- | ----------------------------- | ------ | ------------ |
| `props?`  | `Partial<PopoverProps>`       | `—`    | 气泡 props。 |
| `events?` | `EventHandlers<PopoverEmits>` | `—`    | 气泡事件。   |

#### `AnchorSide`

浮层相对触发元素的方向。

```ts
'top' | 'bottom' | 'left' | 'right';
```

#### `EventHandlers`

事件处理器映射：把 emits 声明转换为同名处理函数的可选集合。

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
