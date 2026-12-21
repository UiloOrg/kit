---
name: uilo-kit-countdown
description: "Remaining or elapsed time from a target timestamp with days/hours/minutes/seconds, format placeholders, custom interval, start/pause and a finish event."
---
# UCountdown Countdown

- Package: `@uilo/kit-countdown`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/countdown
- Category: Data

Remaining or elapsed time from a target timestamp with days/hours/minutes/seconds, format placeholders, custom interval, start/pause and a finish event.

## Install

```bash
pnpm add @uilo/kit-countdown
```

## Usage

```ts
import { UCountdown } from '@uilo/kit-countdown';
```

## Examples

### Countdown and count up

```vue
<script setup lang="ts">
import { UCountdown } from '@uilo/kit-countdown';

const target = Date.now() + 90_061_000;
const startedAt = Date.now() - 65_000;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Countdown</h3>
      <UCountdown :target="target" format="DD d HH:mm:ss" label="Event countdown" live="polite">
        <template #prefix>Ends in</template>
        <template #suffix>left</template>
      </UCountdown>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Count up</h3>
      <UCountdown :target="startedAt" countup format="HH:mm:ss" label="Elapsed time" />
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

### Segmented cards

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
  ({ running: 'Running', ending: 'Ending soon', finished: 'Finished' })[stateOf(total)];
</script>

<template>
  <div class="countdown-showcase">
    <span class="countdown-showcase__caption">Time left for the event</span>
    <UCountdown :target="target" class="countdown-showcase__timer">
      <template #default="{ days, hours, minutes, seconds, total }">
        <span class="countdown-showcase__panel" :class="`is-${stateOf(total)}`">
          <span class="countdown-showcase__segments">
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(days) }}</span>
              <span class="countdown-showcase__label">Days</span>
            </span>
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(hours) }}</span>
              <span class="countdown-showcase__label">Hours</span>
            </span>
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(minutes) }}</span>
              <span class="countdown-showcase__label">Mins</span>
            </span>
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(seconds) }}</span>
              <span class="countdown-showcase__label">Secs</span>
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

### Controls and finish state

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

const STATUS_LABELS = { running: 'Running', paused: 'Paused', finished: 'Finished' };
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
        Pause
      </UButton>
      <UButton size="sm" variant="secondary" :disabled="status !== 'paused'" @click="resume">
        Resume
      </UButton>
      <UButton size="sm" variant="primary" @click="replay">Restart</UButton>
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

### Rolling digits

```vue
<script setup lang="ts">
import NumberFlow, { NumberFlowGroup } from '@number-flow/vue';

import { UCountdown } from '@uilo/kit-countdown';

const target = Date.now() + 3 * 86_400_000 + 8 * 3_600_000 + 26 * 60_000 + 45_000;
const format = { minimumIntegerDigits: 2, useGrouping: false };
</script>

<template>
  <div class="countdown-roll">
    <span class="countdown-roll__caption">Live starts in</span>
    <UCountdown :target="target" class="countdown-roll__timer">
      <template #default="{ days, hours, minutes, seconds }">
        <NumberFlowGroup>
          <span class="countdown-roll__row">
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="days" :format="format" />
              <span class="countdown-roll__label">Days</span>
            </span>
            <span class="countdown-roll__colon">:</span>
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="hours" :format="format" />
              <span class="countdown-roll__label">Hours</span>
            </span>
            <span class="countdown-roll__colon">:</span>
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="minutes" :format="format" />
              <span class="countdown-roll__label">Mins</span>
            </span>
            <span class="countdown-roll__colon">:</span>
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="seconds" :format="format" />
              <span class="countdown-roll__label">Secs</span>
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

### Props

| Prop         | Type                               | Default      | Description                                                                          |
| ------------ | ---------------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| `target`     | `number \| Date \| string`         | `—`          | Target time: millisecond timestamp, Date or ISO string; start time when counting up. |
| `format?`    | `string`                           | `'HH:mm:ss'` | Format with DD/HH/mm/ss placeholders.                                                |
| `interval?`  | `number`                           | `1000`       | Update interval in milliseconds.                                                     |
| `autoStart?` | `boolean`                          | `true`       | Whether to start automatically.                                                      |
| `countup?`   | `boolean`                          | `false`      | Whether to count up from the target time.                                            |
| `label?`     | `string`                           | `''`         | Accessible name for the timer.                                                       |
| `live?`      | `'off' \| 'polite' \| 'assertive'` | `'off'`      | Screen reader announcement policy.                                                   |

### Events

| Event    | Payload                   | Description                          |
| -------- | ------------------------- | ------------------------------------ |
| `change` | `[units: CountdownUnits]` | Emitted when the time changes.       |
| `finish` | `[]`                      | Emitted when the countdown finishes. |

### Exposed API

| Method    | Type         | Description          |
| --------- | ------------ | -------------------- |
| `start`   | `() => void` | Start the countdown. |
| `pause`   | `() => void` | Pause the countdown. |
| `restart` | `() => void` | Reset and restart.   |

### Slots

| Slot      | Payload | Description                                   |
| --------- | ------- | --------------------------------------------- |
| `default` | —       | Custom display with remaining units in scope. |
| `prefix`  | —       | Prefix content.                               |
| `suffix`  | —       | Suffix content.                               |

### Type definitions

#### `CountdownUnits`

Countdown units.

| Field     | Type     | Default | Description                   |
| --------- | -------- | ------- | ----------------------------- |
| `days`    | `number` | `—`     | Days.                         |
| `hours`   | `number` | `—`     | Hours (0-23).                 |
| `minutes` | `number` | `—`     | Minutes (0-59).               |
| `seconds` | `number` | `—`     | Seconds (0-59).               |
| `total`   | `number` | `—`     | Total remaining milliseconds. |
