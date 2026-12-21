---
name: uilo-kit-zh-cn-countdown
description: "按目标时间计算剩余或已用时间，支持天数/时分秒、格式占位、自定义间隔、开始/暂停/继续与结束事件。"
---
# UCountdown 倒计时

- 包：`@uilo/kit-countdown`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/countdown
- 分类：数据

按目标时间计算剩余或已用时间，支持天数/时分秒、格式占位、自定义间隔、开始/暂停/继续与结束事件。

## 安装

```bash
pnpm add @uilo/kit-countdown
```

## 使用

```ts
import { UCountdown } from '@uilo/kit-countdown';
```

## 示例

### 倒计时与正计时

```vue
<script setup lang="ts">
import { UCountdown } from '@uilo/kit-countdown';

const target = Date.now() + 90_061_000;
const startedAt = Date.now() - 65_000;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">倒计时</h3>
      <UCountdown :target="target" format="DD 天 HH:mm:ss" label="活动倒计时" live="polite">
        <template #prefix>剩余</template>
        <template #suffix>结束</template>
      </UCountdown>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">正计时</h3>
      <UCountdown :target="startedAt" countup format="HH:mm:ss" label="已运行时间" />
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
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

.u-countdown {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
}
</style>
```

### 分段卡片样式

```vue
<script setup lang="ts">
import { UCountdown } from '@uilo/kit-countdown';

const WINDOW = 48 * 3_600_000;
const target = Date.now() + 26 * 3_600_000 + 18 * 60_000 + 42_000;

const pad = (value: number): string => String(value).padStart(2, '0');

const progressOf = (total: number): string =>
  `${Math.min(100, Math.max(0, (total / WINDOW) * 100)).toFixed(2)}%`;

const stateOf = (total: number): 'running' | 'ending' | 'finished' => {
  if (total <= 0) return 'finished';
  return total <= 10_000 ? 'ending' : 'running';
};

const stateLabel = (total: number): string =>
  ({ running: '进行中', ending: '即将结束', finished: '已结束' })[stateOf(total)];
</script>

<template>
  <div class="countdown-showcase">
    <span class="countdown-showcase__caption">活动剩余时间</span>
    <UCountdown :target="target" class="countdown-showcase__timer">
      <template #default="{ days, hours, minutes, seconds, total }">
        <span class="countdown-showcase__panel" :class="`is-${stateOf(total)}`">
          <span class="countdown-showcase__segments">
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(days) }}</span>
              <span class="countdown-showcase__label">天</span>
            </span>
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(hours) }}</span>
              <span class="countdown-showcase__label">小时</span>
            </span>
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(minutes) }}</span>
              <span class="countdown-showcase__label">分钟</span>
            </span>
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(seconds) }}</span>
              <span class="countdown-showcase__label">秒</span>
            </span>
          </span>
          <span class="countdown-showcase__bar">
            <span class="countdown-showcase__bar-fill" :style="{ width: progressOf(total) }" />
          </span>
          <span class="countdown-showcase__status">
            <span class="countdown-showcase__dot" />
            {{ stateLabel(total) }}
          </span>
        </span>
      </template>
    </UCountdown>
  </div>
</template>

<style scoped>
.countdown-showcase {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.countdown-showcase__caption {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.countdown-showcase__timer {
  display: block;
}

.countdown-showcase__panel {
  display: grid;
  gap: var(--uilo-space-4);
  padding: var(--uilo-space-6);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.countdown-showcase__segments {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.countdown-showcase__segment {
  display: grid;
  flex: 1 1 0;
  justify-items: center;
  gap: var(--uilo-space-1);
  min-width: var(--uilo-space-16);
  padding: var(--uilo-space-3) var(--uilo-space-2);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
}

.countdown-showcase__value {
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-32);
  font-weight: var(--uilo-font-weight-semibold);
  font-variant-numeric: tabular-nums;
  line-height: var(--uilo-line-height-none);
}

.countdown-showcase__label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.countdown-showcase__bar {
  display: block;
  overflow: hidden;
  height: var(--uilo-space-1);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
}

.countdown-showcase__bar-fill {
  display: block;
  height: 100%;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-primary);
}

.countdown-showcase__status {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.countdown-showcase__dot {
  width: var(--uilo-space-2);
  height: var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-primary);
}

.countdown-showcase__panel.is-ending .countdown-showcase__segment {
  border-color: var(--uilo-color-state-warning);
}

.countdown-showcase__panel.is-ending .countdown-showcase__value {
  color: var(--uilo-color-state-warning-fg);
}

.countdown-showcase__panel.is-ending .countdown-showcase__bar-fill,
.countdown-showcase__panel.is-ending .countdown-showcase__dot {
  background: var(--uilo-color-state-warning);
}

.countdown-showcase__panel.is-finished .countdown-showcase__value {
  color: var(--uilo-color-text-disabled);
}

.countdown-showcase__panel.is-finished .countdown-showcase__bar-fill,
.countdown-showcase__panel.is-finished .countdown-showcase__dot {
  background: var(--uilo-color-state-danger);
}
</style>
```

### 控制与结束状态

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { computed, ref } from 'vue';

import { UCountdown } from '@uilo/kit-countdown';

const DURATION = 20_000;

const target = ref(Date.now() + DURATION);
const remaining = ref(DURATION);
const status = ref<'running' | 'paused' | 'finished'>('running');
const timer = ref<InstanceType<typeof UCountdown> | null>(null);

const STATUS_LABELS = { running: '进行中', paused: '已暂停', finished: '已结束' };
const statusLabel = computed(() => STATUS_LABELS[status.value]);
const progress = computed(() => Math.min(100, Math.max(0, (remaining.value / DURATION) * 100)));

const onChange = ({ total }: { total: number }): void => {
  if (status.value === 'running') remaining.value = total;
};

const onFinish = (): void => {
  status.value = 'finished';
  remaining.value = 0;
};

const pause = (): void => {
  timer.value?.pause();
  status.value = 'paused';
};

const resume = (): void => {
  timer.value?.start();
  status.value = 'running';
};

const replay = (): void => {
  target.value = Date.now() + DURATION;
  remaining.value = DURATION;
  status.value = 'running';
  timer.value?.restart();
};
</script>

<template>
  <div class="countdown-controls">
    <div class="countdown-controls__head">
      <span class="countdown-controls__badge" :class="`is-${status}`">
        <span class="countdown-controls__dot" />
        {{ statusLabel }}
      </span>
      <UCountdown
        ref="timer"
        class="countdown-controls__time"
        :target="target"
        format="HH:mm:ss"
        @change="onChange"
        @finish="onFinish"
      />
    </div>
    <div
      class="countdown-controls__progress"
      role="progressbar"
      :aria-valuenow="Math.round(progress)"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <span class="countdown-controls__fill" :style="{ width: `${progress}%` }" />
    </div>
    <div class="countdown-controls__actions">
      <UButton size="sm" variant="secondary" :disabled="status !== 'running'" @click="pause">
        暂停
      </UButton>
      <UButton size="sm" variant="secondary" :disabled="status !== 'paused'" @click="resume">
        继续
      </UButton>
      <UButton size="sm" variant="primary" @click="replay">重新开始</UButton>
    </div>
  </div>
</template>

<style scoped>
.countdown-controls {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: min(100%, var(--uilo-size-360));
  padding: var(--uilo-space-6);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.countdown-controls__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-3);
}

.countdown-controls__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-1) var(--uilo-space-3);
  border-radius: var(--uilo-radius-full);
  font-size: var(--uilo-font-size-12);
}

.countdown-controls__dot {
  width: var(--uilo-space-2);
  height: var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: currentcolor;
}

.countdown-controls__badge.is-running {
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-primary);
}

.countdown-controls__badge.is-paused {
  background: var(--uilo-color-state-warning-bg);
  color: var(--uilo-color-state-warning-fg);
}

.countdown-controls__badge.is-finished {
  background: var(--uilo-color-state-danger-bg);
  color: var(--uilo-color-state-danger-fg);
}

.countdown-controls__time {
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  font-variant-numeric: tabular-nums;
}

.countdown-controls__progress {
  overflow: hidden;
  height: var(--uilo-space-1);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
}

.countdown-controls__fill {
  display: block;
  height: 100%;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-primary);
}

.countdown-controls__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
```

### 数字滚动

```vue
<script setup lang="ts">
import NumberFlow, { NumberFlowGroup } from '@number-flow/vue';

import { UCountdown } from '@uilo/kit-countdown';

const target = Date.now() + 3 * 86_400_000 + 8 * 3_600_000 + 26 * 60_000 + 45_000;
const format = { minimumIntegerDigits: 2, useGrouping: false };
</script>

<template>
  <div class="countdown-roll">
    <span class="countdown-roll__caption">距直播开始</span>
    <UCountdown :target="target" class="countdown-roll__timer">
      <template #default="{ days, hours, minutes, seconds }">
        <NumberFlowGroup>
          <span class="countdown-roll__row">
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="days" :format="format" />
              <span class="countdown-roll__label">天</span>
            </span>
            <span class="countdown-roll__colon">:</span>
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="hours" :format="format" />
              <span class="countdown-roll__label">小时</span>
            </span>
            <span class="countdown-roll__colon">:</span>
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="minutes" :format="format" />
              <span class="countdown-roll__label">分钟</span>
            </span>
            <span class="countdown-roll__colon">:</span>
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="seconds" :format="format" />
              <span class="countdown-roll__label">秒</span>
            </span>
          </span>
        </NumberFlowGroup>
      </template>
    </UCountdown>
  </div>
</template>

<style scoped>
.countdown-roll {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.countdown-roll__caption {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.countdown-roll__timer {
  display: block;
  padding: var(--uilo-space-6);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.countdown-roll__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--uilo-space-3);
}

.countdown-roll__unit {
  display: grid;
  justify-items: center;
  gap: var(--uilo-space-1);
  min-width: var(--uilo-space-12);
}

.countdown-roll__value {
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-32);
  font-variant-numeric: tabular-nums;
  font-weight: var(--uilo-font-weight-semibold);
}

.countdown-roll__label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.countdown-roll__colon {
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## API

### 属性

| 属性         | 类型                               | 默认值       | 说明                                       |
| ------------ | ---------------------------------- | ------------ | ------------------------------------------ |
| `target`     | `number \| Date \| string`         | `—`          | 目标时间：毫秒时间戳、Date 或 ISO 字符串。 |
| `format?`    | `string`                           | `'HH:mm:ss'` | 展示格式，支持 DD/HH/mm/ss 占位。          |
| `interval?`  | `number`                           | `1000`       | 更新间隔（毫秒）。                         |
| `autoStart?` | `boolean`                          | `true`       | 是否自动开始。                             |
| `countup?`   | `boolean`                          | `false`      | 是否从目标时间正向计时。                   |
| `label?`     | `string`                           | `''`         | 计时器可访问名称。                         |
| `live?`      | `'off' \| 'polite' \| 'assertive'` | `'off'`      | 屏幕阅读器播报策略。                       |

### 事件

| 事件     | 参数                      | 说明           |
| -------- | ------------------------- | -------------- |
| `change` | `[units: CountdownUnits]` | 剩余时间变化。 |
| `finish` | `[]`                      | 倒计时结束。   |

### 实例方法

| 方法      | 类型         | 说明             |
| --------- | ------------ | ---------------- |
| `start`   | `() => void` | 开始倒计时。     |
| `pause`   | `() => void` | 暂停倒计时。     |
| `restart` | `() => void` | 重置并重新开始。 |

### 插槽

| 插槽      | 参数 | 说明                           |
| --------- | ---- | ------------------------------ |
| `default` | —    | 自定义展示，scope 为剩余单位。 |
| `prefix`  | —    | 前缀内容。                     |
| `suffix`  | —    | 后缀内容。                     |

### 类型定义

#### `CountdownUnits`

倒计时单位。

| 字段      | 类型     | 默认值 | 说明             |
| --------- | -------- | ------ | ---------------- |
| `days`    | `number` | `—`    | 天数。           |
| `hours`   | `number` | `—`    | 小时数（0-23）。 |
| `minutes` | `number` | `—`    | 分钟数（0-59）。 |
| `seconds` | `number` | `—`    | 秒数（0-59）。   |
| `total`   | `number` | `—`    | 剩余毫秒总数。   |
