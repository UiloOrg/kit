---
name: uilo-kit-zh-cn-popconfirm
description: "在触发元素旁就地确认操作，替代系统原生 confirm；支持危险操作、加载态、受控与自定义操作。"
---
# UPopconfirm 气泡确认

- 包：`@uilo/kit-popconfirm`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/popconfirm
- 分类：浮层

在触发元素旁就地确认操作，替代系统原生 confirm；支持危险操作、加载态、受控与自定义操作。

## 安装

```bash
pnpm add @uilo/kit-popconfirm
```

## 使用

```ts
import { UPopconfirm } from '@uilo/kit-popconfirm';
```

## 示例

### BasicDemo

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopconfirm } from '@uilo/kit-popconfirm';

const result = ref('');

const confirm = (): void => {
  result.value = '已删除';
};

const cancel = (): void => {
  result.value = '已取消';
};
</script>

<template>
  <div class="example-row">
    <UPopconfirm
      title="确认删除这个文件？"
      description="删除后无法恢复。"
      confirm-text="删除"
      @confirm="confirm"
      @cancel="cancel"
    >
      <UButton variant="danger" size="sm">删除文件</UButton>
    </UPopconfirm>
    <span v-if="result" class="hint">{{ result }}</span>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.hint {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 危险操作与受控

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopconfirm } from '@uilo/kit-popconfirm';

const manualOpen = ref(false);
const loading = ref(false);
const message = ref('');

const startLoading = (): void => {
  loading.value = true;
  window.setTimeout(() => {
    loading.value = false;
    message.value = '删除完成';
  }, 1200);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">危险操作</h3>
      <UPopconfirm
        variant="danger"
        title="清空回收站？"
        description="回收站中的 128 个文件将被永久删除。"
        confirm-text="清空"
        @confirm="message = '已清空'"
      >
        <UButton variant="danger" size="sm">清空回收站</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">受控与手动触发</h3>
      <UButton size="sm" @click="manualOpen = true">打开确认面板</UButton>
      <UPopconfirm
        v-model:open="manualOpen"
        trigger="manual"
        title="提交审核？"
        description="提交后将暂时无法编辑。"
        @confirm="message = '已提交'"
      >
        <UButton size="sm">提交审核</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">加载态与禁用</h3>
      <UPopconfirm
        title="同步所有数据？"
        description="同步可能需要几分钟。"
        :loading="loading"
        @confirm="startLoading"
      >
        <UButton size="sm" variant="secondary">开始同步</UButton>
      </UPopconfirm>
      <UPopconfirm disabled title="不可用" description="当前没有权限执行该操作。">
        <UButton size="sm" disabled>禁用触发</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义插槽</h3>
      <UPopconfirm icon="none">
        <template #title>自定义标题</template>
        <template #description>说明与图标都可以替换。</template>
        <template #actions>
          <UButton size="sm" variant="ghost">稍后</UButton>
          <UButton size="sm" variant="primary">继续</UButton>
        </template>
        <UButton size="sm">自定义面板</UButton>
      </UPopconfirm>
    </section>

    <p v-if="message" class="hint">{{ message }}</p>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  flex: 1 1 100%;
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性           | 类型                | 默认值      | 说明                                                  |
| -------------- | ------------------- | ----------- | ----------------------------------------------------- |
| `open?`        | `boolean`           | `—`         | 是否显示；传入时受控。                                |
| `defaultOpen?` | `boolean`           | `false`     | 非受控时的初始显示状态。                              |
| `title?`       | `string`            | `''`        | 标题。                                                |
| `description?` | `string`            | `''`        | 说明文本。                                            |
| `confirmText?` | `string`            | `''`        | 确认按钮文案；默认取当前语言的“确认”。                |
| `cancelText?`  | `string`            | `''`        | 取消按钮文案；默认取当前语言的“取消”。                |
| `variant?`     | `PopconfirmVariant` | `'default'` | 危险级别；`danger` 使用危险按钮并把初始焦点放在取消。 |
| `icon?`        | `PopconfirmIcon`    | `'warning'` | 图标类型。                                            |
| `placement?`   | `Placement`         | `'top'`     | 出现位置。                                            |
| `trigger?`     | `PopconfirmTrigger` | `'click'`   | 触发方式；`manual` 只由 `open` 控制。                 |
| `disabled?`    | `boolean`           | `false`     | 是否禁用触发与操作。                                  |
| `loading?`     | `boolean`           | `false`     | 确认按钮加载态。                                      |
| `appendTo?`    | `OverlayTarget`     | `—`         | 挂载位置；默认使用全局 overlay 容器。                 |
| `inline?`      | `boolean`           | `false`     | 内联渲染在文档流中，用于文档或嵌入式预览。            |
| `label?`       | `string`            | `''`        | 面板的无障碍名称；标题存在时由标题关联。              |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 显示状态变化。 |
| `confirm`     | `[]`              | 点击确认。     |
| `cancel`      | `[]`              | 点击取消。     |

### 插槽

| 插槽          | 参数 | 说明                                   |
| ------------- | ---- | -------------------------------------- |
| `default`     | —    | 触发元素。                             |
| `title`       | —    | 自定义标题。                           |
| `description` | —    | 自定义说明。                           |
| `icon`        | —    | 自定义图标。                           |
| `actions`     | —    | 自定义操作区，替代默认确认与取消按钮。 |

### 类型定义

#### `PopconfirmVariant`

确认操作的危险级别。

```ts
'default' | 'danger';
```

#### `PopconfirmIcon`

图标类型。

```ts
'warning' | 'danger' | 'info' | 'none';
```

#### `Placement`

旧版方向类型，保留以兼容既有调用。

```ts
AnchorSide;
```

#### `PopconfirmTrigger`

触发方式。

```ts
'click' | 'manual';
```

#### `OverlayTarget`

浮层挂载目标：元素、选择器或 null（默认 overlay 容器）。

```ts
HTMLElement | string | null | undefined;
```

#### `AnchorSide`

浮层相对触发元素的方向。

```ts
'top' | 'bottom' | 'left' | 'right';
```
