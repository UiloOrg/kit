---
name: uilo-kit-zh-cn-statistic
description: "突出展示关键指标，支持千分位、精度、前后缀、趋势与自定义格式化。"
---
# UStatistic 统计数值

- 包：`@uilo/kit-statistic`
- 起始版本：0.2.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/statistic
- 分类：数据

突出展示关键指标，支持千分位、精度、前后缀、趋势与自定义格式化。

## 安装

```bash
pnpm add @uilo/kit-statistic
```

## 使用

```ts
import { UStatistic } from '@uilo/kit-statistic';
```

## 示例

### BasicDemo

```vue
<script setup lang="ts">
import { UStatistic } from '@uilo/kit-statistic';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础数值</h3>
      <UStatistic title="总下载量" :value="1284567" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">精度与前后缀</h3>
      <UStatistic title="存储占用" :value="72.568" :precision="2" suffix="GB" />
      <UStatistic title="本月收入" :value="98600" prefix="¥" :precision="0" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义分隔符</h3>
      <UStatistic
        title="欧洲格式"
        :value="1234567.89"
        :precision="2"
        group-separator="."
        decimal-separator=","
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  flex: 1 1 var(--uilo-size-220);
  gap: var(--uilo-space-3);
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

### 趋势与自定义格式

```vue
<script setup lang="ts">
import { UStatistic } from '@uilo/kit-statistic';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">趋势</h3>
      <UStatistic title="周活跃" :value="8420" trend="up" trend-label="较上周上升" />
      <UStatistic
        title="错误率"
        :value="0.42"
        :precision="2"
        suffix="%"
        trend="down"
        trend-label="较上周下降"
      />
      <UStatistic title="平均耗时" :value="128" suffix="ms" trend="flat" trend-label="与上周持平" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义格式化</h3>
      <UStatistic
        title="响应时间"
        :value="0.86"
        :formatter="(value) => `${(value * 1000).toFixed(0)} ms`"
      />
      <UStatistic title="版本" value="v0.2.0" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">插槽</h3>
      <UStatistic :value="42">
        <template #title><span>自定义标题</span></template>
        <template #prefix><span>约</span></template>
        <template #suffix><span>项</span></template>
      </UStatistic>
      <UStatistic title="完全自定义">
        <span class="custom-value">1.2 万</span>
      </UStatistic>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  flex: 1 1 var(--uilo-size-220);
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.custom-value {
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
}
</style>
```

## API

### 属性

| 属性                | 类型                        | 默认值 | 说明                                 |
| ------------------- | --------------------------- | ------ | ------------------------------------ |
| `title?`            | `string`                    | `''`   | 指标名称。                           |
| `value?`            | `number \| string`          | `—`    | 数值；非数字文本原样展示。           |
| `precision?`        | `number`                    | `-1`   | 固定小数位；负数表示不固定。         |
| `prefix?`           | `string`                    | `''`   | 前缀。                               |
| `suffix?`           | `string`                    | `''`   | 后缀。                               |
| `groupSeparator?`   | `string`                    | `','`  | 千分位分隔符。                       |
| `decimalSeparator?` | `string`                    | `'.'`  | 小数分隔符。                         |
| `formatter?`        | `(value: number) => string` | `—`    | 自定义数值格式化，优先于内置格式化。 |
| `trend?`            | `StatisticTrend`            | `—`    | 趋势方向。                           |
| `trendLabel?`       | `string`                    | `''`   | 趋势的无障碍文案。                   |

### 插槽

| 插槽      | 参数 | 说明                               |
| --------- | ---- | ---------------------------------- |
| `default` | —    | 自定义数值内容，优先于格式化结果。 |
| `title`   | —    | 自定义标题。                       |
| `prefix`  | —    | 自定义前缀。                       |
| `suffix`  | —    | 自定义后缀。                       |

### 类型定义

#### `StatisticTrend`

趋势方向。

```ts
'up' | 'down' | 'flat';
```
