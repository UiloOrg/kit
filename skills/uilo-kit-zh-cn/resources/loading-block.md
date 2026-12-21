---
name: uilo-kit-zh-cn-loading-block
description: "页面居中加载块：固定居中、不锁滚动、不自动消失，可配合异步动作使用。"
---
# ULoadingBlock 加载块

- 包：`@uilo/kit-loading-block`
- 起始版本：0.1.1
- 文档：https://uiloorg.github.io/kit/zh-CN/components/loading-block
- 分类：反馈

页面居中加载块：固定居中、不锁滚动、不自动消失，可配合异步动作使用。

## 安装

```bash
pnpm add @uilo/kit-loading-block
```

## 使用

```ts
import { ULoadingBlock } from '@uilo/kit-loading-block';
```

## 示例

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { ULoadingBlock } from '@uilo/kit-loading-block';

const open = ref(false);
const inlineOpen = ref(false);
const customOpen = ref(false);
</script>

<template>
  <div class="demo-loading">
    <section class="demo-item">
      <h3 class="demo-item__title">基础加载块</h3>
      <UButton variant="secondary" @click="open = !open">切换加载块</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">lg 尺寸与延迟</h3>
      <ULoadingBlock
        v-model:open="open"
        spinner-size="lg"
        text="处理中…"
        :delay="120"
        :min-duration="300"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">内联加载块</h3>
      <UButton variant="secondary" @click="inlineOpen = !inlineOpen">切换内联加载块</UButton>
      <div class="demo-inline">
        <p class="demo-inline__content">局部内容区域</p>
        <ULoadingBlock v-model:open="inlineOpen" inline text="处理中…" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义指示</h3>
      <UButton variant="secondary" @click="customOpen = !customOpen">切换自定义加载</UButton>
      <ULoadingBlock v-model:open="customOpen" label="自定义加载">
        <template #spinner>
          <span class="demo-spinner" aria-hidden="true">…</span>
        </template>
      </ULoadingBlock>
    </section>
  </div>
</template>

<style scoped>
.demo-loading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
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

.demo-inline {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  min-height: var(--uilo-size-120);
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
}

.demo-inline__content {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}

.demo-spinner {
  color: var(--uilo-color-text-inverse);
  font-size: var(--uilo-font-size-16);
}
</style>
```

## API

### 属性

| 属性           | 类型                   | 默认值      | 说明                                           |
| -------------- | ---------------------- | ----------- | ---------------------------------------------- |
| `open?`        | `boolean`              | `—`         | 是否显示。                                     |
| `text?`        | `string`               | `—`         | 文案。                                         |
| `spinnerSize?` | `'sm' \| 'md' \| 'lg'` | `'md'`      | 指示尺寸。                                     |
| `delay?`       | `number`               | `0`         | 延迟显示的毫秒数，避免闪烁。                   |
| `minDuration?` | `number`               | `0`         | 最短展示毫秒数，避免闪断。                     |
| `background?`  | `string`               | `''`        | 加载块背景色。                                 |
| `inline?`      | `boolean`              | `false`     | 是否内联渲染，使用绝对定位铺满最近的定位父级。 |
| `label?`       | `string`               | `'Loading'` | 无文案时的可访问名称。                         |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 打开状态变化。 |
| `closed`      | `[]`              | 离场完成。     |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `spinner` | —    | 自定义加载指示。 |

### 函数

#### `showLoadingBlock`

```ts
showLoadingBlock(props?: Props): ImperativeHandle<Props>
```

命令式打开居中加载块；返回句柄，单例由调用方持有。

| 参数     | 类型    | 默认值 | 说明 |
| -------- | ------- | ------ | ---- |
| `props?` | `Props` | `{}`   | —    |

**返回值**：`ImperativeHandle<Props>`
