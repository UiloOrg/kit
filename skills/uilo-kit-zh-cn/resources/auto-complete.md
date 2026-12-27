---
name: uilo-kit-zh-cn-auto-complete
description: "输入关键词联想并选择建议项，支持本地与远程数据、自定义过滤、聚焦展开、默认高亮、循环导航、键盘操作和触屏内联列表。"
---
# UAutoComplete 自动完成

- 包：`@uilo/kit-auto-complete`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/auto-complete
- 分类：表单

输入关键词联想并选择建议项，支持本地与远程数据、自定义过滤、聚焦展开、默认高亮、循环导航、键盘操作和触屏内联列表。

## 安装

```bash
pnpm add @uilo/kit-auto-complete
```

## 使用

```ts
import { UAutoComplete } from '@uilo/kit-auto-complete';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const city = ref('');
const changed = ref('');
const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
  { label: '深圳（暂不可选）', value: '深圳', disabled: true },
];
</script>

<template>
  <div class="demo">
    <label id="basic-city-label" class="demo-label">城市</label>
    <UAutoComplete
      v-model="city"
      :options="options"
      name="city"
      placeholder="输入城市名"
      clearable
      aria-labelledby="basic-city-label"
      aria-describedby="basic-city-hint"
      @change="changed = $event"
    />
    <p id="basic-city-hint" class="demo-hint">选择建议项或直接输入城市名称。</p>
    <p class="demo-value">当前值：{{ city || '—' }}</p>
    <p class="demo-hint">最近一次提交：{{ changed || '—' }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: var(--uilo-size-420);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo-label {
  color: var(--uilo-color-text-primary);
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

### 尺寸

```vue
<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
];
</script>

<template>
  <div class="demo">
    <UAutoComplete :options="options" size="sm" placeholder="小尺寸" aria-label="小尺寸" />
    <UAutoComplete :options="options" size="md" placeholder="中尺寸" aria-label="中尺寸" />
    <UAutoComplete :options="options" size="lg" placeholder="大尺寸" aria-label="大尺寸" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}
</style>
```

### 状态

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
  { label: '杭州', value: '杭州' },
  { label: '成都', value: '成都' },
];
const loading = ref(false);
</script>

<template>
  <div class="demo">
    <UAutoComplete :options="options" model-value="北京" disabled aria-label="禁用" />
    <UAutoComplete :options="options" model-value="上海" read-only aria-label="只读" />
    <button type="button" class="demo-button" @click="loading = !loading">
      {{ loading ? '关闭加载' : '开启加载' }}
    </button>
    <UAutoComplete
      :options="options"
      :loading="loading"
      :min-length="0"
      placeholder="点击查看加载态"
      aria-label="加载态"
    />
    <UAutoComplete
      id="auto-hide-loading"
      :options="options"
      :loading="true"
      hide-loading
      :min-length="0"
      placeholder="加载时保留已有建议"
      aria-label="隐藏加载文案"
    />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.demo-button {
  justify-self: start;
  min-height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}

@media (hover: hover) and (pointer: fine) {
  .demo-button:hover {
    background: var(--uilo-color-bg-subtle);
  }
}
</style>
```

### 过滤与匹配

```vue
<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const cityOptions: AutoCompleteOption[] = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou' },
  { label: '杭州', value: 'hangzhou' },
];
const frameworkOptions: AutoCompleteOption[] = [
  { label: 'Vue', value: 'Vue' },
  { label: 'vue-router', value: 'vue-router' },
  { label: 'Vite', value: 'Vite' },
  { label: 'React', value: 'React' },
];
const filterByValue = (query: string, option: AutoCompleteOption): boolean =>
  option.value.startsWith(query);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">关闭过滤</h3>
      <UAutoComplete
        :options="cityOptions"
        :filter-option="false"
        placeholder="输入仍展示全部选项"
        aria-label="关闭过滤"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义过滤</h3>
      <UAutoComplete
        :options="cityOptions"
        :filter-option="filterByValue"
        placeholder="仅按 value 前缀匹配"
        aria-label="自定义过滤"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">区分大小写</h3>
      <UAutoComplete
        :options="frameworkOptions"
        case-sensitive
        placeholder="输入 V 只匹配大写开头"
        aria-label="区分大小写"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">最短长度与数量上限</h3>
      <UAutoComplete
        :options="cityOptions"
        :min-length="2"
        :max-suggestions="2"
        placeholder="至少两个字符，最多两条"
        aria-label="最短长度与上限"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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

### 自由输入

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const free = ref('');
const strict = ref('');
const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">允许自由输入</h3>
      <UAutoComplete
        v-model="free"
        :options="options"
        :allow-free-input="true"
        placeholder="可输入任意内容"
        aria-label="允许自由输入"
      />
      <p class="demo-value">当前值：{{ free || '—' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">只接受建议项</h3>
      <UAutoComplete
        v-model="strict"
        :options="options"
        :allow-free-input="false"
        placeholder="未命中时失焦回退"
        aria-label="只接受建议项"
      />
      <p class="demo-value">当前值：{{ strict || '—' }}</p>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 键盘与展开

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const focusCity = ref('');
const unmatchedCity = ref('');
const highlightCity = ref('');
const loopCity = ref('');
const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
  { label: '杭州', value: '杭州' },
  { label: '成都', value: '成都' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">聚焦即展开</h3>
      <UAutoComplete
        id="auto-focus"
        v-model="focusCity"
        :options="options"
        trigger-on-focus
        placeholder="聚焦即展开"
        aria-label="聚焦即展开"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">默认高亮首项</h3>
      <UAutoComplete
        id="auto-highlight"
        v-model="highlightCity"
        :options="options"
        highlight-first-item
        placeholder="打开即高亮第一项"
        aria-label="默认高亮第一项"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">无高亮回车选中</h3>
      <UAutoComplete
        id="auto-unmatched"
        v-model="unmatchedCity"
        :options="options"
        select-when-unmatched
        placeholder="回车选中第一条匹配项"
        aria-label="回车选中匹配项"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">关闭循环导航</h3>
      <UAutoComplete
        id="auto-loop"
        v-model="loopCity"
        :options="options"
        :loop-navigation="false"
        placeholder="到末尾不再回到首项"
        aria-label="关闭循环导航"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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

### 远程联想

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const remoteQuery = ref('');
const pool: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
  { label: '杭州', value: '杭州' },
  { label: '成都', value: '成都' },
];

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const fetchSuggestions = async (keyword: string): Promise<AutoCompleteOption[]> => {
  await wait(400);
  const lower = keyword.toLowerCase();
  return pool.filter(
    (option) =>
      option.label.toLowerCase().includes(lower) || option.value.toLowerCase().includes(lower),
  );
};
</script>

<template>
  <div class="demo">
    <UAutoComplete
      id="remote-city"
      v-model="remoteQuery"
      :fetch-suggestions="fetchSuggestions"
      :debounce="300"
      :min-length="1"
      placeholder="输入后请求远程建议"
      loading-text="正在请求建议…"
      aria-label="远程联想"
    />
    <p class="demo-value">当前值：{{ remoteQuery || '—' }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: var(--uilo-size-420);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 插槽

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">输入区与选项</h3>
      <UAutoComplete :options="options" placeholder="搜城市" aria-label="插槽示例">
        <template #prepend>搜</template>
        <template #prefix><UIcon name="search" size="sm" /></template>
        <template #suffix>城市</template>
        <template #append>GO</template>
        <template #option="{ option }">
          <span class="demo-option-label">{{ option.label }}</span>
          <span class="demo-option-value">{{ option.value }}</span>
        </template>
      </UAutoComplete>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态与加载态</h3>
      <UAutoComplete
        :options="[]"
        :min-length="0"
        placeholder="输入查看空态"
        empty-text="没有匹配项"
        aria-label="空态插槽"
      >
        <template #empty>换个关键词试试</template>
      </UAutoComplete>
      <UAutoComplete
        :options="options"
        :loading="true"
        :min-length="0"
        placeholder="输入查看加载态"
        aria-label="加载态插槽"
      >
        <template #loading>加载建议中…</template>
      </UAutoComplete>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const value = ref('');
const log = ref<string[]>([]);
const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
];

const record = (name: string, detail: string): void => {
  log.value = [`${name}: ${detail}`, ...log.value].slice(0, 5);
};
</script>

<template>
  <div class="demo">
    <UAutoComplete
      v-model="value"
      :options="options"
      placeholder="输入以触发事件"
      clearable
      aria-label="事件示例"
      @update:model-value="record('update', $event)"
      @search="record('search', $event)"
      @change="record('change', $event)"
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
  max-width: var(--uilo-size-420);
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
import { h } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
];
const subComponents = {
  input: {
    props: { maxlength: 20 },
    slots: { prefix: () => h('span', '配置前缀') },
  },
};
</script>

<template>
  <div class="demo">
    <UAutoComplete
      :options="options"
      :sub-components="subComponents"
      placeholder="subComponents 配置"
      aria-label="内部组件"
    >
      <template #sub-component-input-suffix>模板后缀</template>
    </UAutoComplete>
  </div>
</template>

<style scoped>
.demo {
  max-width: var(--uilo-size-420);
}
</style>
```

### 弹出位置

```vue
<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">下方（默认）</h3>
      <UAutoComplete
        :options="options"
        placement="bottom"
        placeholder="向下展开"
        aria-label="下方"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">上方</h3>
      <UAutoComplete :options="options" placement="top" placeholder="向上展开" aria-label="上方" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">自动</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="auto"
        placeholder="按输入能力切换"
        aria-label="自动面板"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">气泡</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="popover"
        placeholder="始终使用气泡"
        aria-label="气泡面板"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">内联列表</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="inline"
        placeholder="始终在输入框下方展示"
        aria-label="内联列表面板"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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

| 属性                   | 类型                                                                       | 默认值     | 说明                                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue?`          | `string`                                                                   | `''`       | 双向绑定值。                                                                                                                                          |
| `options?`             | `AutoCompleteOption[]`                                                     | `[]`       | 本地联想选项。                                                                                                                                        |
| `fetchSuggestions?`    | `(query: string) => AutoCompleteOption[] \| Promise<AutoCompleteOption[]>` | `—`        | 远程联想函数，返回选项数组或 Promise。                                                                                                                |
| `debounce?`            | `number`                                                                   | `300`      | 远程联想防抖毫秒数。                                                                                                                                  |
| `minLength?`           | `number`                                                                   | `1`        | 触发联想的最短输入长度。                                                                                                                              |
| `clearable?`           | `boolean`                                                                  | `false`    | 有值时展示清空按钮。                                                                                                                                  |
| `triggerOnFocus?`      | `boolean`                                                                  | `false`    | 聚焦时是否打开建议面板。                                                                                                                              |
| `selectWhenUnmatched?` | `boolean`                                                                  | `false`    | 无高亮项时回车是否选择第一条匹配建议。                                                                                                                |
| `highlightFirstItem?`  | `boolean`                                                                  | `false`    | 建议面板打开时是否默认高亮第一条可用建议。                                                                                                            |
| `loopNavigation?`      | `boolean`                                                                  | `true`     | 键盘上下移动是否在首尾循环。                                                                                                                          |
| `hideLoading?`         | `boolean`                                                                  | `false`    | 加载时是否隐藏加载状态文案。                                                                                                                          |
| `disabled?`            | `boolean`                                                                  | `false`    | 是否禁用。                                                                                                                                            |
| `readOnly?`            | `boolean`                                                                  | `false`    | 是否只读。                                                                                                                                            |
| `loading?`             | `boolean`                                                                  | `false`    | 受控加载状态，与远程请求状态合并。                                                                                                                    |
| `placeholder?`         | `string`                                                                   | `''`       | 占位文本。                                                                                                                                            |
| `size?`                | `'sm' \| 'md' \| 'lg'`                                                     | `'md'`     | 控件高度。                                                                                                                                            |
| `allowFreeInput?`      | `boolean`                                                                  | `true`     | 是否允许保留未命中的自由输入；关闭后失焦会回退到上次提交值。                                                                                          |
| `maxSuggestions?`      | `number`                                                                   | `10`       | 最多展示的建议数量；0 表示不限制。                                                                                                                    |
| `filterOption?`        | `boolean \| AutoCompleteFilter`                                            | `true`     | 本地选项过滤方式：`false` 关闭过滤，函数自定义匹配。                                                                                                  |
| `caseSensitive?`       | `boolean`                                                                  | `false`    | 默认过滤是否区分大小写。                                                                                                                              |
| `placement?`           | `PopoverProps['placement']`                                                | `'bottom'` | 建议面板出现位置。                                                                                                                                    |
| `emptyText?`           | `string`                                                                   | `''`       | 无匹配建议时的文案。                                                                                                                                  |
| `loadingText?`         | `string`                                                                   | `''`       | 加载中的文案。                                                                                                                                        |
| `id?`                  | `string`                                                                   | `''`       | 原生 id。                                                                                                                                             |
| `name?`                | `string`                                                                   | `''`       | 原生 name。                                                                                                                                           |
| `ariaLabel?`           | `string`                                                                   | `''`       | 无可见标签时的可访问名称。                                                                                                                            |
| `ariaLabelledby?`      | `string`                                                                   | `''`       | 关联可见标签的 id。                                                                                                                                   |
| `ariaDescribedby?`     | `string`                                                                   | `''`       | 关联提示或错误文本的 id。                                                                                                                             |
| `mobileMode?`          | `'auto' \| 'popover' \| 'inline' \| 'sheet'`                               | `—`        | 移动面板模式：`auto` 按输入能力切换（触屏内联、桌面气泡）、`popover` 锚定气泡、`inline` 输入框下方内联列表。 兼容值 `sheet` 已废弃，映射为 `inline`。 |
| `subComponents?`       | `SubComponents`                                                            | `{}`       | 内部组件配置。                                                                                                                                        |

### 事件

| 事件                | 参数                           | 说明                                             |
| ------------------- | ------------------------------ | ------------------------------------------------ |
| `update:modelValue` | `[value: string]`              | 输入值变化。                                     |
| `change`            | `[value: string]`              | 输入值提交（选中建议、自由输入确认或失焦校验）。 |
| `search`            | `[query: string]`              | 输入关键词变化。                                 |
| `select`            | `[option: AutoCompleteOption]` | 选中某一建议。                                   |
| `focus`             | `[]`                           | 输入框获得焦点。                                 |
| `blur`              | `[]`                           | 输入框失去焦点。                                 |

### 实例方法

| 方法            | 类型                                                                        | 说明           |
| --------------- | --------------------------------------------------------------------------- | -------------- |
| `root`          | `HTMLElement \| null`                                                       | 根元素。       |
| `subComponents` | `{     input: InputExpose \| null;     popover: PopoverExpose \| null;   }` | 内部组件实例。 |
| `focus`         | `() => void`                                                                | 聚焦输入框。   |
| `blur`          | `() => void`                                                                | 让输入框失焦。 |
| `open`          | `() => void`                                                                | 打开建议面板。 |
| `close`         | `() => void`                                                                | 关闭建议面板。 |
| `clear`         | `() => void`                                                                | 清空输入。     |

### 插槽

| 插槽                          | 参数                                                                 | 说明                      |
| ----------------------------- | -------------------------------------------------------------------- | ------------------------- |
| `prepend`                     | —                                                                    | 输入区左侧贴边按钮。      |
| `prefix`                      | —                                                                    | 输入区左侧内容。          |
| `suffix`                      | —                                                                    | 输入区右侧内容。          |
| `append`                      | —                                                                    | 输入区右侧贴边按钮。      |
| `option`                      | `option: AutoCompleteOption`<br>`index: number`<br>`active: boolean` | 自定义建议项。            |
| `empty`                       | —                                                                    | 自定义空态。              |
| `loading`                     | —                                                                    | 自定义加载态。            |
| `sub-component-input-prepend` | —                                                                    | 内部输入框 prepend 插槽。 |
| `sub-component-input-prefix`  | —                                                                    | 内部输入框 prefix 插槽。  |
| `sub-component-input-suffix`  | —                                                                    | 内部输入框 suffix 插槽。  |
| `sub-component-input-append`  | —                                                                    | 内部输入框 append 插槽。  |

### 类型定义

#### `AutoCompleteOption`

联想选项。

| 字段        | 类型      | 默认值 | 说明                              |
| ----------- | --------- | ------ | --------------------------------- |
| `value`     | `string`  | `—`    | 选项值，选中后写入 `modelValue`。 |
| `label`     | `string`  | `—`    | 选项展示文本。                    |
| `disabled?` | `boolean` | `—`    | 是否禁用。                        |

#### `AutoCompleteFilter`

本地选项过滤函数。

```ts
(query: string, option: AutoCompleteOption) => boolean;
```

#### `SubComponents`

内部组件配置。

| 字段       | 类型                      | 默认值 | 说明         |
| ---------- | ------------------------- | ------ | ------------ |
| `input?`   | `AutoCompleteInputPart`   | `—`    | 内部输入框。 |
| `popover?` | `AutoCompletePopoverPart` | `—`    | 桌面气泡。   |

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

#### `AutoCompleteInputPart`

内部输入框配置。

| 字段      | 类型                                                              | 默认值 | 说明           |
| --------- | ----------------------------------------------------------------- | ------ | -------------- |
| `props?`  | `Partial<InputProps>`                                             | `—`    | 输入框 props。 |
| `events?` | `EventHandlers<InputEmits>`                                       | `—`    | 输入框事件。   |
| `slots?`  | `Pick<InputSlots, 'prepend' \| 'prefix' \| 'suffix' \| 'append'>` | `—`    | 输入框插槽。   |

#### `AutoCompletePopoverPart`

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
