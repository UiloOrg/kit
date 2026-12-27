---
name: uilo-kit-zh-cn-dialog
description: "模态对话框，支持尺寸、宽度覆盖、遮罩与 Esc 关闭、焦点管理以及头/脚插槽。"
---
# UDialog 对话框

- 包：`@uilo/kit-dialog`
- 起始版本：1.0.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/dialog
- 分类：浮层

模态对话框，支持尺寸、宽度覆盖、遮罩与 Esc 关闭、焦点管理以及头/脚插槽。

## 安装

```bash
pnpm add @uilo/kit-dialog
```

## 使用

```ts
import { UDialog } from '@uilo/kit-dialog';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog } from '@uilo/kit-dialog';

const open = ref(false);
</script>

<template>
  <div class="dialog-basic">
    <UButton variant="primary" @click="open = true">安装应用到本机</UButton>
    <UDialog v-model:open="open" title="安装应用" label="安装应用" size="sm">
      <div class="app-card">
        <span class="app-card__mark" aria-hidden="true">UL</span>
        <div class="app-card__info">
          <p class="app-card__name">Uilo Launcher 增强包</p>
          <p class="app-card__meta">v0.2.0 · 24.6 MB · 官方市场</p>
        </div>
      </div>
      <dl class="detail-list">
        <div>
          <dt>安装位置</dt>
          <dd>当前用户目录</dd>
        </div>
        <div>
          <dt>所需权限</dt>
          <dd>读取应用列表</dd>
        </div>
        <div>
          <dt>自动更新</dt>
          <dd>仅稳定版</dd>
        </div>
      </dl>
      <p class="notice">安装期间请保持网络连接，完成后可在应用列表启动。</p>
      <template #footer>
        <UButton variant="secondary" @click="open = false">取消</UButton>
        <UButton variant="primary" @click="open = false">安装</UButton>
      </template>
    </UDialog>
  </div>
</template>

<style scoped>
.dialog-basic {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-3);
}

.app-card {
  display: flex;
  gap: var(--uilo-space-3);
  align-items: center;
}

.app-card__mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-40);
  height: var(--uilo-size-40);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}

.app-card__info {
  display: grid;
  gap: var(--uilo-space-1);
}

.app-card__name {
  margin: 0;
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.app-card__meta {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.detail-list {
  display: grid;
  gap: var(--uilo-space-2);
  margin: 0;
}

.detail-list div {
  display: flex;
  justify-content: space-between;
  gap: var(--uilo-space-4);
}

.detail-list dt {
  color: var(--uilo-color-text-muted);
}

.detail-list dd {
  margin: 0;
  color: var(--uilo-color-text-primary);
}

.notice {
  margin: 0;
  padding: var(--uilo-space-3);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-body);
}
</style>
```

### 遮罩与关闭控制

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog, type DialogExpose } from '@uilo/kit-dialog';

const locked = ref(false);
const guardOpen = ref(false);
const allowClose = ref(false);
const noCloseOpen = ref(false);
const headerOpen = ref(false);
const dialog = ref<DialogExpose | null>(null);
const beforeClose = (): boolean => allowClose.value;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">遮罩与 Esc 控制</h3>
      <UButton @click="locked = true">打开对话框</UButton>
      <UDialog
        v-model:open="locked"
        append-to="body"
        title="高级设置"
        size="sm"
        :close-on-backdrop="false"
        :close-on-escape="false"
        :lock-scroll="true"
        :trap-focus="true"
      >
        <p class="demo-note">点击遮罩或按 Esc 不会关闭，只能使用底部按钮。</p>
        <template #footer>
          <UButton variant="secondary" @click="locked = false">关闭</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">关闭拦截</h3>
      <UButton @click="guardOpen = true">打开对话框</UButton>
      <UDialog
        ref="dialog"
        v-model:open="guardOpen"
        title="确认离开"
        size="sm"
        :before-close="beforeClose"
      >
        <p class="demo-note">未允许时，遮罩、Esc 与关闭按钮都会调用 beforeClose 并保持打开。</p>
        <UButton size="sm" variant="secondary" @click="allowClose = !allowClose">
          允许关闭：{{ allowClose ? '是' : '否' }}
        </UButton>
        <template #footer>
          <UButton size="sm" @click="dialog?.requestClose()">请求关闭</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">无关闭按钮</h3>
      <UButton @click="noCloseOpen = true">打开对话框</UButton>
      <UDialog v-model:open="noCloseOpen" title="条款更新" size="sm" :closable="false">
        <p class="demo-note">头部不显示右上角关闭按钮，操作集中在底部。</p>
        <template #footer>
          <UButton variant="secondary" @click="noCloseOpen = false">稍后再说</UButton>
          <UButton variant="primary" @click="noCloseOpen = false">同意</UButton>
        </template>
      </UDialog>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义头部</h3>
      <UButton @click="headerOpen = true">打开对话框</UButton>
      <UDialog v-model:open="headerOpen" label="发布新版本" size="sm">
        <template #header>
          <div class="dialog-head">
            <strong>发布新版本</strong>
            <span>v0.2.0 · 待审核</span>
          </div>
        </template>
        <p class="demo-note">头部完全由插槽决定，关闭按钮仍由组件提供。</p>
        <template #footer>
          <UButton variant="secondary" @click="headerOpen = false">取消</UButton>
          <UButton variant="primary" @click="headerOpen = false">提交审核</UButton>
        </template>
      </UDialog>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.dialog-head {
  display: grid;
  gap: var(--uilo-space-1);
}

.dialog-head span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### 函数调用

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { openDialog } from '@uilo/kit-dialog';

const result = ref('');

const open = (): void => {
  openDialog({
    message: '删除后，项目内的构建产物与历史记录将不可恢复。',
    props: { title: '删除项目', label: '删除项目', size: 'sm' },
    showCancel: true,
    showConfirm: true,
    confirmText: '删除',
    cancelText: '取消',
    onConfirm: () => (result.value = '已删除项目'),
    onCancel: () => (result.value = '已取消'),
  });
};
</script>

<template>
  <div class="dialog-function">
    <UButton variant="danger" @click="open">删除项目</UButton>
    <p v-if="result" class="dialog-function__result">{{ result }}</p>
  </div>
</template>

<style scoped>
.dialog-function {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.dialog-function__result {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### 内部弹层配置

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDialog, type DialogExpose } from '@uilo/kit-dialog';

const open = ref(false);
const dialog = ref<DialogExpose | null>(null);
const lastEvent = ref('');
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">宽对话框与内部事件</h3>
      <UButton variant="primary" @click="open = true">打开宽对话框</UButton>
      <UDialog
        ref="dialog"
        v-model:open="open"
        title="项目设置"
        label="项目设置"
        :sub-components="{
          popup: {
            props: { width: 640 },
            events: {
              opened: () => (lastEvent = 'opened'),
              closed: () => (lastEvent = 'closed'),
            },
          },
        }"
      >
        <dl class="settings-grid">
          <div>
            <dt>项目名称</dt>
            <dd>uilo-stack</dd>
          </div>
          <div>
            <dt>可见范围</dt>
            <dd>私有</dd>
          </div>
          <div>
            <dt>默认分支</dt>
            <dd>main</dd>
          </div>
          <div>
            <dt>构建缓存</dt>
            <dd>已启用</dd>
          </div>
        </dl>
        <p class="demo-note">内部弹层宽度为 640px，并通过 subComponents 监听开合事件。</p>
        <template #footer>
          <UButton variant="secondary" @click="dialog?.requestClose()">取消</UButton>
          <UButton variant="primary" @click="dialog?.requestClose()">保存</UButton>
        </template>
      </UDialog>
      <p v-if="lastEvent" class="demo-hint">内部事件：{{ lastEvent }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">内联预览</h3>
      <div class="inline-frame">
        <UDialog inline title="内联对话框" size="sm">
          <p class="demo-note">内联渲染在文档流中，不产生遮罩与层级。</p>
        </UDialog>
      </div>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.settings-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--uilo-space-3) var(--uilo-space-6);
  margin: 0;
}

.settings-grid dt {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.settings-grid dd {
  margin: var(--uilo-space-1) 0 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.inline-frame {
  width: min(100%, var(--uilo-size-320));
  max-width: 100%;
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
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

| 属性               | 类型                                | 默认值  | 说明                                            |
| ------------------ | ----------------------------------- | ------- | ----------------------------------------------- |
| `open`             | `boolean`                           | `—`     | 是否打开。                                      |
| `appendTo?`        | `OverlayTarget`                     | `—`     | 挂载位置；默认使用全局 overlay 容器。           |
| `title?`           | `string`                            | `''`    | 标题。                                          |
| `label?`           | `string`                            | `''`    | 无标题时的无障碍名称。                          |
| `size?`            | `'sm' \| 'md' \| 'lg'`              | `—`     | 尺寸档位；未传入时跟随全局配置，未配置回退 md。 |
| `width?`           | `number \| string`                  | `—`     | 面板宽度，覆盖尺寸预设；数字按像素处理。        |
| `closeOnBackdrop?` | `boolean`                           | `true`  | 点击遮罩关闭。                                  |
| `closeOnEscape?`   | `boolean`                           | `true`  | 按 Esc 关闭。                                   |
| `closable?`        | `boolean`                           | `true`  | 是否显示右上角关闭按钮。                        |
| `lockScroll?`      | `boolean`                           | `true`  | 打开时锁定页面滚动。                            |
| `trapFocus?`       | `boolean`                           | `true`  | 焦点限制在对话框内。                            |
| `beforeClose?`     | `() => boolean \| Promise<boolean>` | `—`     | 关闭前拦截；返回 false 阻止关闭。               |
| `inline?`          | `boolean`                           | `false` | 内联渲染在文档流中，用于文档或嵌入式预览。      |
| `subComponents?`   | `SubComponents`                     | `{}`    | 内部组件配置。                                  |

### 事件

| 事件          | 参数              | 说明               |
| ------------- | ----------------- | ------------------ |
| `update:open` | `[open: boolean]` | 请求切换打开状态。 |
| `close`       | `[]`              | 请求关闭。         |
| `closed`      | `[]`              | 离场动画结束。     |

### 实例方法

| 方法            | 类型                             | 说明           |
| --------------- | -------------------------------- | -------------- |
| `root`          | `HTMLElement \| null`            | 弹层根元素。   |
| `subComponents` | `{ popup: PopupExpose \| null }` | 内部组件实例。 |
| `requestClose`  | `() => void`                     | 请求关闭。     |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `header`  | —    | 头部自定义内容。 |
| `default` | —    | 主体内容。       |
| `footer`  | —    | 底部操作。       |

### 类型定义

#### `OverlayTarget`

浮层挂载目标：元素、选择器或 null（默认 overlay 容器）。

```ts
HTMLElement | string | null | undefined;
```

#### `SubComponents`

内部组件配置。

| 字段     | 类型              | 默认值 | 说明       |
| -------- | ----------------- | ------ | ---------- |
| `popup?` | `DialogPopupPart` | `—`    | 内部弹层。 |

#### `DialogPopupPart`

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

#### `DialogMessage`

弹窗内容：字符串或渲染函数。

```ts
string | (() => VNodeChild);
```

#### `DialogOptions`

函数式弹窗选项：保留 props、events、slots 全部能力。

| 字段           | 类型                                              | 默认值 | 说明                                         |
| -------------- | ------------------------------------------------- | ------ | -------------------------------------------- |
| `message?`     | `DialogMessage`                                   | `—`    | 主体内容；等价于默认插槽。                   |
| `props?`       | `Partial<Props>`                                  | `—`    | 组件 props，优先级高于顶层字段。             |
| `events?`      | `Record<string, (...args: unknown[]) => void>`    | `—`    | 组件事件，如 `{ close: fn }`。               |
| `slots?`       | `Record<string, (...args: unknown[]) => unknown>` | `—`    | 组件插槽；传入后覆盖 `message` 与默认按钮。  |
| `appendTo?`    | `OverlayTarget`                                   | `—`    | 单次挂载点；默认使用全局挂载点。             |
| `confirmText?` | `string`                                          | `—`    | 确认按钮文本；为空也渲染按钮，只是没有文字。 |
| `cancelText?`  | `string`                                          | `—`    | 取消按钮文本。                               |
| `showConfirm?` | `boolean`                                         | `—`    | 是否显示确认按钮。                           |
| `showCancel?`  | `boolean`                                         | `—`    | 是否显示取消按钮。                           |
| `onConfirm?`   | `() => void`                                      | `—`    | 点击确认。                                   |
| `onCancel?`    | `() => void`                                      | `—`    | 点击取消。                                   |
| `onClose?`     | `() => void`                                      | `—`    | 关闭后回调。                                 |

### 函数

#### `openDialog`

```ts
openDialog(options?: DialogOptions | string): ImperativeHandle<Record<string, unknown>>
```

函数式打开对话框，返回控制句柄。

| 参数       | 类型                      | 默认值 | 说明 |
| ---------- | ------------------------- | ------ | ---- |
| `options?` | `DialogOptions \| string` | —      | —    |

**返回值**：`ImperativeHandle<Record<string, unknown>>`

#### `alert`

```ts
alert(options?: DialogOptions | string): Promise<void>
```

函数式确认框，关闭后 resolve。

| 参数       | 类型                      | 默认值 | 说明 |
| ---------- | ------------------------- | ------ | ---- |
| `options?` | `DialogOptions \| string` | `{}`   | —    |

**返回值**：`Promise<void>`

#### `confirm`

```ts
confirm(options?: DialogOptions | string): Promise<boolean>
```

函数式确认框，确认 resolve(true)，取消或关闭 resolve(false)。

| 参数       | 类型                      | 默认值 | 说明 |
| ---------- | ------------------------- | ------ | ---- |
| `options?` | `DialogOptions \| string` | `{}`   | —    |

**返回值**：`Promise<boolean>`
