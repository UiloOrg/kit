---
name: uilo-kit-zh-cn-input-number
description: "按固定步长增减数值，支持边界、精度、对齐、校验、表单属性与键盘操作。"
---
# UInputNumber 数字输入框

- 包：`@uilo/kit-input-number`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/input-number
- 分类：表单

按固定步长增减数值，支持边界、精度、对齐、校验、表单属性与键盘操作。

## 安装

```bash
pnpm add @uilo/kit-input-number
```

## 使用

```ts
import { UInputNumber } from '@uilo/kit-input-number';
```

## 示例

### 基础与边界

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const count = ref(2);
const bounded = ref(5);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">溢出限制</h3>
      <UInputNumber v-model="count" :max="10" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">超限提示</h3>
      <UInputNumber v-model="bounded" :min="1" :max="9" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item :deep(.u-input-number) {
  width: 100%;
  min-width: 0;
  max-width: 100%;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 边界状态

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const price = ref(1.5);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">溢出限制</h3>
      <UInputNumber v-model="price" :step="0.5" :precision="1" :min="0" :max="99" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">基础数值</h3>
      <UInputNumber :model-value="3" disabled />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">步进数值</h3>
      <UInputNumber :model-value="3" readonly />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">精度数值</h3>
      <UInputNumber :model-value="3" controls />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item :deep(.u-input-number) {
  width: 100%;
  min-width: 0;
  max-width: 100%;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 步进、精度与外观

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const quantity = ref(1);
const stepped = ref(10);
const strict = ref(0);
const price = ref(1.5);
const bounded = ref(5);
const right = ref(2);
const cleared = ref<number | null>(5);
const unit = ref(3);
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">基础用法</h3>
      <p class="demo-item__desc">默认步长 1，两侧显示减号与加号按钮。</p>
      <UInputNumber
        id="quantity"
        v-model="quantity"
        name="quantity"
        aria-label="数量"
        increase-label="增加数量"
        decrease-label="减少数量"
        :max="10"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义步长</h3>
      <p class="demo-item__desc">每次增减 5，输入值会按步长累加。</p>
      <UInputNumber v-model="stepped" :step="5" :max="100" aria-label="步长 5" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">严格步长</h3>
      <p class="demo-item__desc">输入值只能是步长的整数倍，7 会被归整为 10。</p>
      <UInputNumber v-model="strict" :step="10" step-strictly :max="100" aria-label="严格步长" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">小数精度</h3>
      <p class="demo-item__desc">步长 0.5、保留 1 位小数，适合价格等场景。</p>
      <UInputNumber
        v-model="price"
        :step="0.5"
        :precision="1"
        :min="0"
        :max="99"
        aria-label="价格"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">范围限制</h3>
      <p class="demo-item__desc">限制在 1–9，超出时触发 overlimit 且不越界。</p>
      <UInputNumber v-model="bounded" :min="1" :max="9" aria-label="范围" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">右侧按钮</h3>
      <p class="demo-item__desc">controls-position="right" 把加减按钮堆叠到右侧。</p>
      <UInputNumber v-model="right" controls-position="right" :max="20" aria-label="右侧按钮" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">清空回填</h3>
      <p class="demo-item__desc">
        有值时显示右侧清空按钮；点击后按 value-on-clear="min" 回填最小值 0。
      </p>
      <UInputNumber
        v-model="cleared"
        clearable
        clear-label="清空数量"
        placeholder="可清空"
        value-on-clear="min"
        aria-label="清空回填"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">后缀插槽</h3>
      <p class="demo-item__desc">在输入框与按钮之间插入单位或操作。</p>
      <UInputNumber v-model="unit" aria-label="带单位">
        <template #suffix>件</template>
      </UInputNumber>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">尺寸</h3>
      <p class="demo-item__desc">sm / md / lg 对应 30 / 34 / 38px 控件高度。</p>
      <div class="demo-row">
        <UInputNumber :model-value="3" size="sm" aria-label="小尺寸" />
        <UInputNumber :model-value="3" aria-label="中尺寸" />
        <UInputNumber :model-value="3" size="lg" aria-label="大尺寸" />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">隐藏增减按钮</h3>
      <p class="demo-item__desc">
        左侧带按钮，右侧 controls=false 只保留输入框；仍支持键盘上下键与直接输入。
      </p>
      <div class="demo-row">
        <UInputNumber :model-value="3" aria-label="带按钮" />
        <UInputNumber :model-value="3" :controls="false" aria-label="无按钮" />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">禁用与只读</h3>
      <p class="demo-item__desc">禁用不可交互；只读可聚焦与复制但不可修改。</p>
      <div class="demo-row">
        <UInputNumber :model-value="3" disabled aria-label="禁用" />
        <UInputNumber :model-value="3" readonly aria-label="只读" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo-list {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: min(100%, var(--uilo-size-320));
}

@media (width < 360px) {
  .demo-list {
    width: 100%;
  }
}

.demo-item {
  display: grid;
  width: 100%;
  min-width: 0;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item :deep(.u-input-number) {
  width: 100%;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__desc {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-row {
  display: flex;
  width: 100%;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-row :deep(.u-input-number) {
  min-width: 0;
  max-width: 100%;
}
</style>
```

### 对齐、前缀与可访问性

```vue
<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const amount = ref(128.5);
const invalid = ref(0);
const start = ref(3);
const center = ref(3);
const end = ref(3);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">前缀与右对齐</h3>
      <UInputNumber
        v-model="amount"
        :step="0.5"
        :precision="2"
        :max="9999"
        align="end"
        aria-label="金额"
        increase-label="增加金额"
        decrease-label="减少金额"
      >
        <template #prefix>¥</template>
      </UInputNumber>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">校验与描述</h3>
      <ULabel id="number-label" html-for="number-field" text="数量" />
      <UInputNumber
        id="number-field"
        v-model="invalid"
        name="quantity"
        required
        invalid
        aria-labelledby="number-label"
        aria-describedby="number-hint"
      />
      <p id="number-hint" class="demo-hint">数量必须在 0 到 100 之间。</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">对齐方式</h3>
      <div class="demo-row">
        <UInputNumber v-model="start" align="start" inputmode="numeric" aria-label="左对齐" />
        <UInputNumber v-model="center" align="center" aria-label="居中" />
        <UInputNumber v-model="end" align="end" aria-label="右对齐" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
}

.demo :deep(.u-input-number) {
  width: 100%;
  min-width: 0;
  max-width: 100%;
}

.demo-item {
  display: grid;
  width: 100%;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-row {
  display: flex;
  width: 100%;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-row :deep(.u-input-number) {
  min-width: 0;
  max-width: 100%;
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性                | 类型                                                                                  | 默认值      | 说明                                            |
| ------------------- | ------------------------------------------------------------------------------------- | ----------- | ----------------------------------------------- |
| `modelValue?`       | `number \| null`                                                                      | `0`         | 当前值；null 表示空值。                         |
| `min?`              | `number`                                                                              | `0`         | 最小值。                                        |
| `max?`              | `number`                                                                              | `100`       | 最大值。                                        |
| `step?`             | `number`                                                                              | `1`         | 每次增减的步长。                                |
| `stepStrictly?`     | `boolean`                                                                             | `false`     | 只允许 step 的整数倍。                          |
| `precision?`        | `number`                                                                              | `—`         | 小数位数；未指定时按 step 推导。                |
| `disabled?`         | `boolean`                                                                             | `false`     | 是否禁用。                                      |
| `readonly?`         | `boolean`                                                                             | `false`     | 是否只读。                                      |
| `clearable?`        | `boolean`                                                                             | `false`     | 有值时显示清空按钮，清空按 valueOnClear 回填。  |
| `clearLabel?`       | `string`                                                                              | `''`        | 清空按钮的无障碍名称。                          |
| `size?`             | `InputNumberSize`                                                                     | `'md'`      | 尺寸档位；未传入时跟随全局配置，未配置回退 md。 |
| `controls?`         | `boolean`                                                                             | `true`      | 是否显示增减按钮。                              |
| `controlsPosition?` | `InputNumberControlsPosition`                                                         | `'both'`    | 增减按钮位置。                                  |
| `placeholder?`      | `string`                                                                              | `''`        | 空值时的占位文本。                              |
| `align?`            | `'start' \| 'center' \| 'end'`                                                        | `'center'`  | 文本对齐方式。                                  |
| `inputmode?`        | `'none' \| 'text' \| 'tel' \| 'url' \| 'email' \| 'numeric' \| 'decimal' \| 'search'` | `'decimal'` | 原生 inputmode。                                |
| `required?`         | `boolean`                                                                             | `false`     | 是否必填。                                      |
| `ariaLabelledby?`   | `string`                                                                              | `''`        | 关联可见标签的 id。                             |
| `ariaDescribedby?`  | `string`                                                                              | `''`        | 关联提示或错误文本的 id。                       |
| `invalid?`          | `boolean`                                                                             | `false`     | 错误态，写入 aria-invalid。                     |
| `valueOnClear?`     | `InputNumberValueOnClear`                                                             | `null`      | 清空输入时回填的值；null 表示保持为空。         |
| `id?`               | `string`                                                                              | `''`        | 原生 id，用于 label 关联。                      |
| `name?`             | `string`                                                                              | `''`        | 原生 name，用于表单提交。                       |
| `ariaLabel?`        | `string`                                                                              | `''`        | 输入框的无障碍名称。                            |
| `increaseLabel?`    | `string`                                                                              | `''`        | 增加按钮的可访问名称。                          |
| `decreaseLabel?`    | `string`                                                                              | `''`        | 减少按钮的可访问名称。                          |

### 事件

| 事件                | 参数                          | 说明                           |
| ------------------- | ----------------------------- | ------------------------------ |
| `update:modelValue` | `[value: number \| null]`     | 值变化；null 表示空值。        |
| `change`            | `[value: number \| null]`     | 值变化（与 update 同时触发）。 |
| `overlimit`         | `[direction: 'min' \| 'max']` | 达到上/下边界。                |
| `focus`             | `[event: FocusEvent]`         | 获得焦点。                     |
| `blur`              | `[event: FocusEvent]`         | 失去焦点。                     |

### 实例方法

| 方法     | 类型                       | 说明           |
| -------- | -------------------------- | -------------- |
| `root`   | `HTMLElement \| null`      | 根元素。       |
| `input`  | `HTMLInputElement \| null` | 原生输入元素。 |
| `focus`  | `() => void`               | 聚焦。         |
| `blur`   | `() => void`               | 失焦。         |
| `select` | `() => void`               | 选中输入内容。 |

### 插槽

| 插槽     | 参数 | 说明                                             |
| -------- | ---- | ------------------------------------------------ |
| `prefix` | —    | 输入框左侧内容，例如货币符号。                   |
| `suffix` | —    | 输入框与增减按钮之间的内容，例如单位或操作按钮。 |

### 类型定义

#### `InputNumberSize`

数字输入框尺寸档位。

```ts
'sm' | 'md' | 'lg';
```

#### `InputNumberControlsPosition`

增减按钮位置：两侧（默认）或输入框右侧堆叠。

```ts
'both' | 'right';
```

#### `InputNumberValueOnClear`

清空输入时回填的值。

```ts
number | 'min' | 'max' | null;
```
