---
name: uilo-kit-zh-cn-loading-overlay
description: "全屏加载遮罩：延迟显示、最短时长、滚动锁与命令式 API。"
---
# ULoadingOverlay 全屏加载

- 包：`@uilo/kit-loading-overlay`
- 起始版本：0.1.1
- 文档：https://uiloorg.github.io/kit/zh-CN/components/loading-overlay
- 分类：反馈

全屏加载遮罩：延迟显示、最短时长、滚动锁与命令式 API。

## 安装

```bash
pnpm add @uilo/kit-loading-overlay
```

## 使用

```ts
import { ULoadingOverlay } from '@uilo/kit-loading-overlay';
```

## 示例

### BasicDemo

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { ULoadingOverlay } from '@uilo/kit-loading-overlay';

const open = ref(false);
const lgOpen = ref(false);
const masklessOpen = ref(false);

const show = (): void => {
  open.value = true;
  setTimeout(() => {
    open.value = false;
  }, 1200);
};

const showLg = (): void => {
  lgOpen.value = true;
  setTimeout(() => {
    lgOpen.value = false;
  }, 1200);
};

const showMaskless = (): void => {
  masklessOpen.value = true;
  setTimeout(() => {
    masklessOpen.value = false;
  }, 1200);
};
</script>

<template>
  <div class="demo-loading">
    <section class="demo-item">
      <h3 class="demo-item__title">基础遮罩</h3>
      <UButton variant="secondary" @click="show">显示加载</UButton>
      <ULoadingOverlay v-model:open="open" text="加载中…" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">大尺寸</h3>
      <UButton variant="secondary" @click="showLg">显示 lg 加载</UButton>
      <ULoadingOverlay
        v-model:open="lgOpen"
        text="加载中…"
        :delay="80"
        :min-duration="300"
        spinner-size="lg"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">无遮罩</h3>
      <UButton variant="secondary" @click="showMaskless">显示无遮罩加载</UButton>
      <ULoadingOverlay v-model:open="masklessOpen" text="加载中…" :mask="false" />
    </section>
  </div>
</template>

<style scoped>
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
</style>
```

### 命令式加载

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { onBeforeUnmount, ref } from 'vue';

import { showLoadingOverlay, type LoadingOverlayProps } from '@uilo/kit-loading-overlay';

import type { ImperativeHandle } from '@uilo/kit-overlay';

const status = ref('空闲');
let handle: ImperativeHandle<LoadingOverlayProps> | null = null;

const start = (): void => {
  status.value = '加载中';
  handle = showLoadingOverlay({ text: '命令式加载…', spinnerType: 'point' });
  setTimeout(() => {
    handle?.close();
    handle = null;
    status.value = '已完成';
  }, 1200);
};

onBeforeUnmount(() => {
  handle?.destroy();
  handle = null;
});
</script>

<template>
  <div class="demo-imperative">
    <section class="demo-item">
      <h3 class="demo-item__title">命令式调用</h3>
      <UButton variant="secondary" @click="start">命令式加载</UButton>
      <span class="demo-status">{{ status }}</span>
    </section>
  </div>
</template>

<style scoped>
.demo-imperative {
  display: flex;
  gap: var(--uilo-space-3);
  align-items: center;
}

.demo-status {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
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
</style>
```

### 指示器内部配置

```vue
<script setup lang="ts">
import { ULoadingOverlay } from '@uilo/kit-loading-overlay';
</script>

<template>
  <div class="loading-sub">
    <ULoadingOverlay
      open
      inline
      text="内部 spinner 配置"
      :sub-components="{ spinner: { props: { color: 'var(--uilo-color-state-danger)' } } }"
    />
  </div>
</template>

<style scoped>
.loading-sub {
  position: relative;
  min-height: var(--uilo-size-160);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
}
</style>
```

## API

### 属性

| 属性             | 类型                   | 默认值      | 说明                                                                      |
| ---------------- | ---------------------- | ----------- | ------------------------------------------------------------------------- |
| `open?`          | `boolean`              | `—`         | 是否显示。                                                                |
| `text?`          | `string`               | `—`         | 文案。                                                                    |
| `label?`         | `string`               | `'Loading'` | 无文案时的可访问名称。                                                    |
| `spinnerType?`   | `LoadingSpinnerType`   | `'line'`    | 指示形态。                                                                |
| `spinnerSize?`   | `'sm' \| 'md' \| 'lg'` | `'md'`      | 指示尺寸。                                                                |
| `background?`    | `string`               | `—`         | 遮罩背景色。                                                              |
| `delay?`         | `number`               | `0`         | 延迟显示的毫秒数，避免闪烁。                                              |
| `minDuration?`   | `number`               | `0`         | 最短展示毫秒数，避免闪断。                                                |
| `mask?`          | `boolean`              | `true`      | 是否显示遮罩。                                                            |
| `inline?`        | `boolean`              | `false`     | 是否内联渲染（不挂载到 body、不锁滚动），使用绝对定位铺满最近的定位父级。 |
| `subComponents?` | `SubComponents`        | `{}`        | 内部组件配置。                                                            |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 打开状态变化。 |
| `closed`      | `[]`              | 离场完成。     |

### 实例方法

| 方法            | 类型                                 | 说明           |
| --------------- | ------------------------------------ | -------------- |
| `root`          | `HTMLElement \| null`                | 根元素。       |
| `subComponents` | `{ spinner: SpinnerExpose \| null }` | 内部组件实例。 |

### 类型定义

#### `LoadingSpinnerType`

加载指示形态。

```ts
'line' | 'point';
```

#### `SubComponents`

内部组件配置。

| 字段       | 类型                 | 默认值 | 说明           |
| ---------- | -------------------- | ------ | -------------- |
| `spinner?` | `LoadingSpinnerPart` | `—`    | 内部加载指示。 |

#### `LoadingSpinnerPart`

内部加载指示配置。

| 字段     | 类型                    | 默认值 | 说明         |
| -------- | ----------------------- | ------ | ------------ |
| `props?` | `Partial<SpinnerProps>` | `—`    | 指示 props。 |

### 函数

#### `showLoadingOverlay`

```ts
showLoadingOverlay(props?: Props): ImperativeHandle<Props>
```

命令式打开全屏加载；返回句柄，单例由调用方持有。

| 参数     | 类型    | 默认值 | 说明 |
| -------- | ------- | ------ | ---- |
| `props?` | `Props` | `{}`   | —    |

**返回值**：`ImperativeHandle<Props>`
