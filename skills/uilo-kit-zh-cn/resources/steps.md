---
name: uilo-kit-zh-cn-steps
description: "展示多步骤流程的当前进度与状态。"
---
# USteps 步骤条

- 包：`@uilo/kit-steps`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/steps
- 分类：导航

展示多步骤流程的当前进度与状态。

## 安装

```bash
pnpm add @uilo/kit-steps
```

## 使用

```ts
import { USteps } from '@uilo/kit-steps';
```

## 示例

### 横向、纵向与小尺寸

```vue
<script setup lang="ts">
import { UStep, USteps } from '@uilo/kit-steps';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">横向步骤</h3>
      <USteps :active="1">
        <UStep title="填写信息" description="补充基础资料" />
        <UStep title="确认内容" description="检查并提交" />
        <UStep title="完成" description="等待审核" />
      </USteps>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">纵向步骤</h3>
      <USteps :active="1" direction="vertical" label-placement="horizontal">
        <UStep title="创建应用" description="填写应用信息" />
        <UStep title="配置能力" description="选择需要的模块" />
        <UStep title="发布上线" description="提交审核" />
      </USteps>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">小尺寸步骤</h3>
      <USteps :active="1" size="sm">
        <UStep title="填写信息" />
        <UStep title="确认内容" />
        <UStep title="完成" />
      </USteps>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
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
</style>
```

### 状态矩阵与选择

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UStep, USteps } from '@uilo/kit-steps';

const active = ref(1);
</script>

<template>
  <div class="example-stack">
    <USteps :active="active" clickable @select="active = $event">
      <UStep title="第一步" description="点击可切换" />
      <UStep title="第二步" description="当前步骤" />
      <UStep title="第三步" description="尚未开始" />
    </USteps>
    <USteps :active="1" status="error">
      <UStep title="提交" description="存在校验错误" />
      <UStep title="处理中" description="请修正后重试" />
      <UStep title="完成" />
    </USteps>
    <USteps :active="2">
      <UStep title="已禁用" disabled />
      <UStep title="自定义图标">
        <template #icon>★</template>
      </UStep>
      <UStep title="完成" />
    </USteps>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
}
</style>
```

## API

### UStep

#### 属性

| 属性           | 类型         | 默认值  | 说明                 |
| -------------- | ------------ | ------- | -------------------- |
| `title?`       | `string`     | `''`    | 标题。               |
| `description?` | `string`     | `''`    | 描述。               |
| `status?`      | `StepStatus` | `—`     | 覆盖自动计算的状态。 |
| `disabled?`    | `boolean`    | `false` | 是否禁用点击。       |

#### 事件

| 事件     | 参数 | 说明         |
| -------- | ---- | ------------ |
| `select` | `[]` | 步骤被点击。 |

#### 插槽

| 插槽      | 参数 | 说明               |
| --------- | ---- | ------------------ |
| `icon`    | —    | 自定义图标。       |
| `default` | —    | 自定义标题与描述。 |

### USteps

#### 属性

| 属性              | 类型                 | 默认值         | 说明                                                                   |
| ----------------- | -------------------- | -------------- | ---------------------------------------------------------------------- |
| `active?`         | `number`             | `0`            | 当前步骤索引，从 0 开始。                                              |
| `direction?`      | `StepDirection`      | `'horizontal'` | 排列方向。                                                             |
| `status?`         | `StepStatus`         | `'process'`    | 当前项状态。                                                           |
| `clickable?`      | `boolean`            | `false`        | 是否允许点击切换步骤（仅发出事件，不自行改值）。                       |
| `labelPlacement?` | `StepLabelPlacement` | `—`            | 标题与描述的排布方式；横向步骤默认在图标下方，纵向步骤默认在图标右侧。 |
| `size?`           | `'sm' \| 'md'`       | `'md'`         | 尺寸。                                                                 |

#### 事件

| 事件     | 参数              | 说明             |
| -------- | ----------------- | ---------------- |
| `select` | `[index: number]` | 点击可交互步骤。 |

#### 插槽

| 插槽      | 参数 | 说明     |
| --------- | ---- | -------- |
| `default` | —    | 步骤项。 |

### 类型定义

#### `StepStatus`

步骤状态。

```ts
'wait' | 'process' | 'finish' | 'error';
```

#### `StepDirection`

步骤排列方向。

```ts
'horizontal' | 'vertical';
```

#### `StepLabelPlacement`

标题与描述相对图标的排布。

```ts
'horizontal' | 'vertical';
```
