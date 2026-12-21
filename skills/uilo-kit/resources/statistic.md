---
name: uilo-kit-statistic
description: "Highlight key metrics with grouping, precision, prefix/suffix, trend, and custom formatting."
---
# UStatistic Statistic

- Package: `@uilo/kit-statistic`
- Since: 0.2.0
- Docs: https://uiloorg.github.io/kit/components/statistic
- Category: Data

Highlight key metrics with grouping, precision, prefix/suffix, trend, and custom formatting.

## Install

```bash
pnpm add @uilo/kit-statistic
```

## Usage

```ts
import { UStatistic } from '@uilo/kit-statistic';
```

## Examples

### Basic values

```vue
<script setup lang="ts">
import { UStatistic } from '@uilo/kit-statistic';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic value</h3>
      <UStatistic title="Total downloads" :value="1284567" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Precision and affixes</h3>
      <UStatistic title="Storage used" :value="72.568" :precision="2" suffix="GB" />
      <UStatistic title="Revenue this month" :value="98600" prefix="¥" :precision="0" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom separators</h3>
      <UStatistic
        title="European format"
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

### Trend and custom formatting

```vue
<script setup lang="ts">
import { UStatistic } from '@uilo/kit-statistic';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Trend</h3>
      <UStatistic title="Weekly active" :value="8420" trend="up" trend-label="Up from last week" />
      <UStatistic
        title="Error rate"
        :value="0.42"
        :precision="2"
        suffix="%"
        trend="down"
        trend-label="Down from last week"
      />
      <UStatistic
        title="Average latency"
        :value="128"
        suffix="ms"
        trend="flat"
        trend-label="Unchanged from last week"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom formatting</h3>
      <UStatistic
        title="Response time"
        :value="0.86"
        :formatter="(value) => `${(value * 1000).toFixed(0)} ms`"
      />
      <UStatistic title="Version" value="v0.2.0" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Slots</h3>
      <UStatistic :value="42">
        <template #title><span>Custom title</span></template>
        <template #prefix><span>About</span></template>
        <template #suffix><span>items</span></template>
      </UStatistic>
      <UStatistic title="Fully custom">
        <span class="custom-value">12K</span>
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

### Props

| Prop                | Type                        | Default | Description                                                            |
| ------------------- | --------------------------- | ------- | ---------------------------------------------------------------------- |
| `title?`            | `string`                    | `''`    | Metric title.                                                          |
| `value?`            | `number \| string`          | `—`     | Value; non-numeric text is rendered as-is.                             |
| `precision?`        | `number`                    | `-1`    | Fixed decimal places; a negative number leaves it unformatted.         |
| `prefix?`           | `string`                    | `''`    | Prefix.                                                                |
| `suffix?`           | `string`                    | `''`    | Suffix.                                                                |
| `groupSeparator?`   | `string`                    | `','`   | Thousands separator.                                                   |
| `decimalSeparator?` | `string`                    | `'.'`   | Decimal separator.                                                     |
| `formatter?`        | `(value: number) => string` | `—`     | Custom value formatter; takes precedence over the built-in formatting. |
| `trend?`            | `StatisticTrend`            | `—`     | Trend direction.                                                       |
| `trendLabel?`       | `string`                    | `''`    | Accessible label for the trend.                                        |

### Slots

| Slot      | Payload | Description                                                      |
| --------- | ------- | ---------------------------------------------------------------- |
| `default` | —       | Custom value content; takes precedence over the formatted value. |
| `title`   | —       | Custom title.                                                    |
| `prefix`  | —       | Custom prefix.                                                   |
| `suffix`  | —       | Custom suffix.                                                   |

### Type definitions

#### `StatisticTrend`

Trend direction.

```ts
'up' | 'down' | 'flat';
```
