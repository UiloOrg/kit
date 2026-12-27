---
name: uilo-kit-zh-cn-popup
description: "独立淡入淡出遮罩、位置、过渡、滚动锁与焦点管理的弹层基元。"
---
# UPopup 弹层

- 包：`@uilo/kit-popup`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/popup
- 分类：浮层

独立淡入淡出遮罩、位置、过渡、滚动锁与焦点管理的弹层基元。

## 安装

```bash
pnpm add @uilo/kit-popup
```

## 使用

```ts
import { UPopup } from '@uilo/kit-popup';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const open = ref(false);
</script>

<template>
  <UButton @click="open = true">打开弹层</UButton>
  <UPopup :open="open" label="示例弹层" @update:open="open = $event">
    <div class="popup-body">
      <h3 class="popup-title">弹层标题</h3>
      <p class="popup-text">遮罩、Esc、焦点与滚动锁由弹层基元统一处理。</p>
      <div class="popup-actions">
        <UButton size="sm" @click="open = false">关闭</UButton>
      </div>
    </div>
  </UPopup>
</template>

<style scoped>
.popup-body {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-4);
}

.popup-title {
  margin: 0;
  font-size: var(--uilo-font-size-16);
}

.popup-text {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.popup-actions {
  display: flex;
  justify-content: flex-end;
}
</style>
```

### 尺寸与内容

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const open = ref(false);
const beforeClose = (): boolean => true;
</script>

<template>
  <div class="popup-features">
    <section class="demo-item">
      <h3 class="demo-item__title">基础弹层</h3>
      <UButton variant="primary" @click="open = true">打开浮层</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">小尺寸</h3>
      <UPopup
        v-model:open="open"
        append-to="body"
        position="center"
        z-index="var(--uilo-z-modal)"
        :panel-style="{ borderRadius: 'var(--uilo-radius-lg)' }"
        width="360px"
        role="dialog"
        aria-live="polite"
        labelledby="popup-features-title"
        :close-on-backdrop="false"
        :lock-scroll="true"
        :mask="true"
        panel-class="popup-panel"
        :trap-focus="true"
        :close-on-escape="true"
        :before-close="beforeClose"
      >
        <h2 id="popup-features-title">浮层标题</h2>
        <p>自定义宽度、角色与无障碍属性。</p>
        <UButton size="sm" @click="open = false">关闭</UButton>
      </UPopup>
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

### 弹出位置

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup, type PopupPosition } from '@uilo/kit-popup';

const positions: { value: PopupPosition; label: string }[] = [
  { value: 'center', label: '居中' },
  { value: 'top', label: '顶部' },
  { value: 'bottom', label: '底部' },
  { value: 'left', label: '左侧' },
  { value: 'right', label: '右侧' },
];
const position = ref<PopupPosition>('center');
const open = ref(false);

const show = (value: PopupPosition): void => {
  position.value = value;
  open.value = true;
};
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">弹出位置</h3>
    <p class="demo-item__desc">选择位置后打开弹窗，验证居中与四向定位。</p>
    <div class="example-row">
      <UButton
        v-for="item in positions"
        :key="item.value"
        size="sm"
        variant="secondary"
        @click="show(item.value)"
      >
        {{ item.label }}
      </UButton>
    </div>
    <UPopup
      :open="open"
      :position="position"
      size="sm"
      label="位置示例"
      @update:open="open = $event"
    >
      <div class="popup-body">
        <strong>当前位置：{{ position }}</strong>
        <UButton size="sm" @click="open = false">关闭</UButton>
      </div>
    </UPopup>
  </section>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.popup-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-4);
  padding: var(--uilo-space-4);
  font-size: var(--uilo-font-size-13);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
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
</style>
```

### 多层弹窗

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const first = ref(false);
const second = ref(false);
</script>

<template>
  <UButton @click="first = true">打开第一层</UButton>
  <UPopup v-model:open="first" position="center" size="sm" label="第一层弹窗">
    <div class="stack-body">
      <h3 class="stack-title">第一层弹窗</h3>
      <p class="stack-text">打开第二层后，它的遮罩应覆盖当前面板。</p>
      <div class="stack-actions">
        <UButton size="sm" variant="primary" @click="second = true">打开第二层</UButton>
        <UButton size="sm" @click="first = false">关闭</UButton>
      </div>
    </div>
  </UPopup>
  <UPopup v-model:open="second" position="center" size="sm" label="第二层弹窗">
    <div class="stack-body">
      <h3 class="stack-title">第二层弹窗</h3>
      <p class="stack-text">当前遮罩只覆盖第一层，关闭后回到第一层。</p>
      <div class="stack-actions">
        <UButton size="sm" variant="primary" @click="second = false">关闭第二层</UButton>
      </div>
    </div>
  </UPopup>
</template>

<style scoped>
.stack-body {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-4);
}

.stack-title {
  margin: 0;
  font-size: var(--uilo-font-size-16);
}

.stack-text {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.stack-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
```

## API

### 属性

| 属性               | 类型                                                                   | 默认值     | 说明                                                                   |
| ------------------ | ---------------------------------------------------------------------- | ---------- | ---------------------------------------------------------------------- |
| `open`             | `boolean`                                                              | `—`        | 是否打开。                                                             |
| `appendTo?`        | `OverlayTarget \| undefined`                                           | `—`        | 挂载位置；默认使用全局 overlay 容器。                                  |
| `position?`        | `PopupPosition \| undefined`                                           | `'center'` | 面板位置。                                                             |
| `size?`            | `PopupSize \| undefined`                                               | `'md'`     | 面板尺寸；`auto` 由内容决定，未传入时跟随全局配置，未配置回退 md。     |
| `width?`           | `string \| number \| undefined`                                        | `—`        | 面板宽度，覆盖尺寸预设；数字按像素处理。                               |
| `height?`          | `string \| number \| undefined`                                        | `—`        | 面板高度，用于上下方向的面板；数字按像素处理。                         |
| `mask?`            | `boolean \| undefined`                                                 | `true`     | 是否渲染遮罩。                                                         |
| `closeOnBackdrop?` | `boolean \| undefined`                                                 | `true`     | 点击遮罩关闭。                                                         |
| `closeOnEscape?`   | `boolean \| undefined`                                                 | `true`     | 按 Esc 关闭。                                                          |
| `lockScroll?`      | `boolean \| undefined`                                                 | `true`     | 打开时锁定页面滚动。                                                   |
| `trapFocus?`       | `boolean \| undefined`                                                 | `true`     | 焦点限制在面板内，关闭后恢复原焦点。                                   |
| `initialFocus?`    | `'first' \| 'panel' \| undefined`                                      | `'first'`  | 打开时的初始焦点：`first` 聚焦第一个可聚焦元素，`panel` 聚焦面板容器。 |
| `beforeClose?`     | `(() => boolean \| Promise<boolean>) \| undefined`                     | `—`        | 关闭前拦截；返回 false 阻止关闭。                                      |
| `inline?`          | `boolean \| undefined`                                                 | `false`    | 内联渲染在文档流中，用于文档或嵌入式预览。                             |
| `label?`           | `string \| undefined`                                                  | `—`        | 面板可访问名称。                                                       |
| `labelledby?`      | `string \| undefined`                                                  | `—`        | 由标题元素 id 指定可访问名称。                                         |
| `describedby?`     | `string \| undefined`                                                  | `—`        | 由说明元素 id 指定可访问描述。                                         |
| `ariaAtomic?`      | `boolean \| undefined`                                                 | `false`    | 是否原子播报实时区域内容。                                             |
| `role?`            | `'dialog' \| 'alertdialog' \| 'status' \| 'presentation' \| undefined` | `'dialog'` | 面板语义。                                                             |
| `ariaLive?`        | `'off' \| 'polite' \| 'assertive' \| undefined`                        | `'off'`    | 实时区域类型。                                                         |
| `flush?`           | `boolean \| undefined`                                                 | `false`    | 贴边显示：移除根层内边距与面板圆角，用于抽屉等贴边浮层。               |
| `panelClass?`      | `string \| undefined`                                                  | `—`        | 面板附加类名。                                                         |
| `panelStyle?`      | `Record<string, string \| number> \| undefined`                        | `—`        | 面板附加内联样式。                                                     |
| `zIndex?`          | `number \| string \| undefined`                                        | `—`        | 根层 z-index；默认使用 `--uilo-z-modal`。                              |

### 事件

| 事件          | 参数              | 说明                     |
| ------------- | ----------------- | ------------------------ |
| `update:open` | `[open: boolean]` | 请求切换打开状态。       |
| `close`       | `[]`              | 请求关闭（动画开始前）。 |
| `opened`      | `[]`              | 入场动画结束。           |
| `closed`      | `[]`              | 离场动画结束。           |

### 实例方法

| 方法           | 类型                  | 说明         |
| -------------- | --------------------- | ------------ |
| `root`         | `HTMLElement \| null` | 弹层根元素。 |
| `panel`        | `HTMLElement \| null` | 面板元素。   |
| `requestClose` | `() => void`          | 请求关闭。   |

### 插槽

| 插槽      | 参数 | 说明       |
| --------- | ---- | ---------- |
| `default` | —    | 面板内容。 |

### 类型定义

#### `OverlayTarget`

浮层挂载目标：元素、选择器或 null（默认 overlay 容器）。

```ts
HTMLElement | string | null | undefined;
```

#### `PopupPosition`

弹层位置。

```ts
'center' | 'top' | 'bottom' | 'left' | 'right';
```

#### `PopupSize`

弹层面板尺寸。

```ts
'sm' | 'md' | 'lg' | 'auto';
```
