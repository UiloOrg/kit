---
name: uilo-kit-zh-cn-switch
description: "即时生效的布尔开关，支持受控与非受控、加载、异步确认、尺寸与表单属性。"
---
# USwitch 开关

- 包：`@uilo/kit-switch`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/switch
- 分类：表单

即时生效的布尔开关，支持受控与非受控、加载、异步确认、尺寸与表单属性。

## 安装

```bash
pnpm add @uilo/kit-switch
```

## 使用

```ts
import { USwitch } from '@uilo/kit-switch';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const enabled = ref(true);
const message = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">受控开关</h3>
      <div class="demo-row">
        <USwitch
          id="switch-basic"
          v-model="enabled"
          label="自动更新"
          name="auto-update"
          value="enabled"
          required
          @change="message = $event ? '已开启' : '已关闭'"
        />
        <span>自动更新</span>
      </div>
      <p class="demo-value">
        当前状态：{{ enabled ? '开启' : '关闭' }}；{{ message || '尚未切换' }}
      </p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">非受控初始状态</h3>
      <div class="demo-row">
        <USwitch :default-checked="true" label="使用 defaultChecked" />
        <span>使用 defaultChecked 初始开启</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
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

.demo-row {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 状态

```vue
<script setup lang="ts">
import { USwitch } from '@uilo/kit-switch';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">开启与关闭</h3>
      <div class="demo-row">
        <USwitch :model-value="true" label="开启" />
        <span>开启</span>
        <USwitch :model-value="false" label="关闭" />
        <span>关闭</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用</h3>
      <div class="demo-row">
        <USwitch :model-value="true" disabled label="禁用开启" />
        <span>禁用开启</span>
        <USwitch :model-value="false" disabled label="禁用关闭" />
        <span>禁用关闭</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">只读</h3>
      <div class="demo-row">
        <USwitch :model-value="true" readonly label="只读开启" />
        <span>只读开启</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">加载中</h3>
      <div class="demo-row">
        <USwitch :model-value="true" loading label="加载中开启" />
        <span>加载中开启</span>
        <USwitch :model-value="false" loading label="加载中关闭" />
        <span>加载中关闭</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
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

.demo-row {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### 尺寸

```vue
<script setup lang="ts">
import { USwitch } from '@uilo/kit-switch';
</script>

<template>
  <div class="demo-row">
    <div class="demo-item">
      <USwitch :model-value="true" size="sm" label="小尺寸" />
      <span>小尺寸</span>
    </div>
    <div class="demo-item">
      <USwitch :model-value="true" size="md" label="默认尺寸" />
      <span>默认尺寸</span>
    </div>
    <div class="demo-item">
      <USwitch :model-value="true" size="lg" label="大尺寸" />
      <span>大尺寸</span>
    </div>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### 自定义颜色与外部标签

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const colored = ref(true);
const labelled = ref(false);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">自定义颜色</h3>
      <USwitch
        v-model="colored"
        label="通知"
        on-color="var(--uilo-color-state-success)"
        off-color="var(--uilo-color-border-strong)"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">外部标签</h3>
      <div class="demo-row">
        <span id="switch-external-label">接收产品更新</span>
        <USwitch v-model="labelled" aria-labelledby="switch-external-label" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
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

.demo-row {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}
</style>
```

### 异步确认

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const value = ref(false);
const cancelled = ref(false);

const allow = async (): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return true;
};

const cancel = (): boolean => false;
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">异步确认</h3>
      <div class="demo-row">
        <USwitch v-model="value" label="异步切换" :before-change="allow" />
        <span>点击后等待 600ms 再切换</span>
      </div>
      <p class="demo-value">当前状态：{{ value ? '开启' : '关闭' }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">取消切换</h3>
      <div class="demo-row">
        <USwitch v-model="cancelled" label="取消切换" :before-change="cancel" />
        <span>beforeChange 返回 false 时保持原状态</span>
      </div>
      <p class="demo-value">当前状态：{{ cancelled ? '开启' : '关闭' }}</p>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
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

.demo-row {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性              | 类型                                | 默认值  | 说明                                          |
| ----------------- | ----------------------------------- | ------- | --------------------------------------------- |
| `modelValue?`     | `boolean`                           | `—`     | 开关状态；传入时受控。                        |
| `defaultChecked?` | `boolean`                           | `false` | 非受控时的初始状态。                          |
| `label?`          | `string`                            | `''`    | 可访问名称；无可见标签时使用。                |
| `ariaLabelledby?` | `string`                            | `''`    | 关联可见标签的 id。                           |
| `size?`           | `'sm' \| 'md' \| 'lg'`              | `'md'`  | 开关尺寸。                                    |
| `onColor?`        | `string`                            | `''`    | 开启态背景；仅接受 `--uilo-*` token 变量。    |
| `offColor?`       | `string`                            | `''`    | 关闭态背景；仅接受 `--uilo-*` token 变量。    |
| `disabled?`       | `boolean`                           | `false` | 是否禁用。                                    |
| `readonly?`       | `boolean`                           | `false` | 是否只读；可聚焦但不可切换。                  |
| `loading?`        | `boolean`                           | `false` | 是否处于加载中；阻止切换并标记 aria-busy。    |
| `beforeChange?`   | `() => boolean \| Promise<boolean>` | `—`     | 切换前钩子；返回 false 或 reject 时取消切换。 |
| `name?`           | `string`                            | `''`    | 表单字段名。                                  |
| `value?`          | `string`                            | `'on'`  | 开启时提交的表单值。                          |
| `required?`       | `boolean`                           | `false` | 是否必填。                                    |
| `id?`             | `string`                            | `—`     | 原生 id。                                     |

### 事件

| 事件                | 参数               | 说明               |
| ------------------- | ------------------ | ------------------ |
| `update:modelValue` | `[value: boolean]` | 状态变化。         |
| `change`            | `[value: boolean]` | 用户切换后的状态。 |

### 实例方法

| 方法    | 类型                       | 说明                 |
| ------- | -------------------------- | -------------------- |
| `root`  | `HTMLElement \| null`      | 根元素。             |
| `input` | `HTMLInputElement \| null` | 隐藏的表单输入元素。 |
| `focus` | `() => void`               | 聚焦。               |
| `blur`  | `() => void`               | 失焦。               |
