---
name: uilo-kit-zh-cn-toast
description: "短暂显示操作结果，支持类型、关闭、悬停暂停、堆叠与内联预览。"
---
# UToast 轻提示

- 包：`@uilo/kit-toast`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/toast
- 分类：反馈

短暂显示操作结果，支持类型、关闭、悬停暂停、堆叠与内联预览。

## 安装

```bash
pnpm add @uilo/kit-toast
```

## 使用

```ts
import { UToast } from '@uilo/kit-toast';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UToast } from '@uilo/kit-toast';

const open = ref(false);
const closableOpen = ref(false);
</script>

<template>
  <div class="toast-demo">
    <UButton variant="secondary" @click="open = true">显示提示</UButton>
    <UButton variant="secondary" @click="closableOpen = true">可关闭提示</UButton>
    <UToast v-model:open="open" message="已保存" type="success" show-icon />
    <UToast
      v-model:open="closableOpen"
      message="文件已上传"
      :pause-on-hover="true"
      :offset="0"
      type="info"
      show-icon
      closable
      close-label="关闭"
    />
  </div>
</template>

<style scoped>
.toast-demo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}
</style>
```

### 状态

```vue
<script setup lang="ts">
import { UToast } from '@uilo/kit-toast';

const items = [
  { type: 'info', message: '正在同步配置' },
  { type: 'success', message: '已保存到全部设备' },
  { type: 'warning', message: '下载将在稍后继续' },
  { type: 'danger', message: '校验未通过，请重试' },
] as const;
</script>

<template>
  <div class="toast-states">
    <UToast
      v-for="item in items"
      :key="item.type"
      inline
      show-icon
      plain
      :type="item.type"
      :message="item.message"
    />
  </div>
</template>

<style scoped>
.toast-states {
  display: grid;
  gap: var(--uilo-space-2);
  width: min(var(--uilo-size-420), 100%);
}
</style>
```

### 堆叠提示

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { showToast } from '@uilo/kit-toast';

const show = (): void => {
  for (const message of ['已保存', '已同步', '已完成']) {
    showToast({ message, type: 'success', position: 'bottom', duration: 2500 });
  }
};
</script>

<template>
  <UButton variant="secondary" @click="show">显示三个提示</UButton>
</template>
```

### 提示内部配置

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UToast } from '@uilo/kit-toast';

const open = ref(false);
</script>

<template>
  <div class="toast-sub">
    <UButton @click="open = true">显示提示</UButton>
    <UToast
      v-model:open="open"
      message="内部弹层配置"
      :sub-components="{ popup: { props: { panelClass: 'toast-sub-panel' } } }"
    />
  </div>
</template>

<style scoped>
.toast-sub {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}
</style>
```

## API

### 属性

| 属性             | 类型            | 默认值   | 说明                                                     |
| ---------------- | --------------- | -------- | -------------------------------------------------------- |
| `appendTo?`      | `OverlayTarget` | `—`      | 挂载位置；默认使用全局 overlay 容器。                    |
| `inline?`        | `boolean`       | `false`  | 内联渲染在文档流中，用于文档或嵌入式预览。               |
| `open?`          | `boolean`       | `false`  | 是否显示。                                               |
| `message?`       | `string`        | `''`     | 提示内容。                                               |
| `position?`      | `ToastPosition` | `'top'`  | 出现位置。                                               |
| `type?`          | `ToastType`     | `'info'` | 语义类型。                                               |
| `duration?`      | `number`        | `3000`   | 自动关闭毫秒数，0 表示不自动关闭。                       |
| `pauseOnHover?`  | `boolean`       | `true`   | 悬停时暂停自动关闭计时，移出后按剩余时间继续。           |
| `closable?`      | `boolean`       | `false`  | 是否显示关闭按钮。                                       |
| `showIcon?`      | `boolean`       | `false`  | 是否显示类型图标。                                       |
| `plain?`         | `boolean`       | `false`  | 是否使用浅色语义背景。                                   |
| `closeLabel?`    | `string`        | `''`     | 关闭按钮的可访问名称。                                   |
| `offset?`        | `number`        | `0`      | 堆叠偏移（px）；`showToast` 自动维护，手动渲染时可覆盖。 |
| `subComponents?` | `SubComponents` | `{}`     | 内部组件配置。                                           |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 显示状态变化。 |
| `close`       | `[]`              | 请求关闭。     |
| `closed`      | `[]`              | 离场动画结束。 |

### 实例方法

| 方法            | 类型                             | 说明           |
| --------------- | -------------------------------- | -------------- |
| `root`          | `HTMLElement \| null`            | 弹层根元素。   |
| `subComponents` | `{ popup: PopupExpose \| null }` | 内部组件实例。 |
| `close`         | `() => void`                     | 关闭提示。     |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 自定义内容。     |
| `icon`    | —    | 自定义类型图标。 |

### 类型定义

#### `OverlayTarget`

浮层挂载目标：元素、选择器或 null（默认 overlay 容器）。

```ts
HTMLElement | string | null | undefined;
```

#### `ToastPosition`

轻提示位置。

```ts
'top' | 'bottom' | 'center';
```

#### `ToastType`

轻提示类型。

```ts
'info' | 'success' | 'warning' | 'danger';
```

#### `SubComponents`

内部组件配置。

| 字段     | 类型             | 默认值 | 说明       |
| -------- | ---------------- | ------ | ---------- |
| `popup?` | `ToastPopupPart` | `—`    | 内部弹层。 |

#### `ToastPopupPart`

内部弹层配置。

| 字段      | 类型                        | 默认值 | 说明         |
| --------- | --------------------------- | ------ | ------------ |
| `props?`  | `Partial<PopupProps>`       | `—`    | 弹层 props。 |
| `events?` | `EventHandlers<PopupEmits>` | `—`    | 弹层事件。   |

#### `EventHandlers`

事件处理器映射：把 emits 声明转换为同名处理函数的可选集合。

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```

### 函数

#### `showToast`

```ts
showToast(props?: Props)
```

函数式显示轻提示，自动关闭或手动关闭后卸载。

| 参数     | 类型    | 默认值 | 说明 |
| -------- | ------- | ------ | ---- |
| `props?` | `Props` | `{}`   | —    |

**返回值**：`void`
