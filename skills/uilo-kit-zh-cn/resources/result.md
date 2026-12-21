---
name: uilo-kit-zh-cn-result
description: "统一展示空、信息、警告、错误、成功与加载状态，共用同一套布局与操作区。"
---
# UResult 结果状态

- 包：`@uilo/kit-result`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/result
- 分类：反馈

统一展示空、信息、警告、错误、成功与加载状态，共用同一套布局与操作区。

## 安装

```bash
pnpm add @uilo/kit-result
```

## 使用

```ts
import { UResult } from '@uilo/kit-result';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const browse = (): void => undefined;
</script>

<template>
  <UResult
    status="empty"
    title="暂无应用"
    description="安装后可在这里启动与更新。"
    action-text="浏览市场"
    @action="browse"
  />
</template>
```

### 六种状态

```vue
<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const retry = (): void => undefined;
</script>

<template>
  <div class="result-features">
    <section class="demo-item">
      <h3 class="demo-item__title">空状态</h3>
      <UResult status="empty" title="暂无数据" description="创建第一条记录后会显示在这里。" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">信息状态</h3>
      <UResult status="info" title="新版本可用" description="更新后即可使用新功能。" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">警告状态</h3>
      <UResult status="warning" title="配额不足" description="请清理空间后继续。" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">错误状态</h3>
      <UResult
        status="error"
        title="加载失败"
        description="网络异常，请重试"
        action-text="重试"
        @action="retry"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">成功状态</h3>
      <UResult status="success" title="保存成功" description="更改已同步。" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">加载状态</h3>
      <UResult status="loading" description="正在加载，请稍候" />
    </section>
  </div>
</template>

<style scoped>
.result-features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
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

@media (width <= 640px) {
  .result-features {
    grid-template-columns: 1fr;
  }
}
</style>
```

### 视觉变体

```vue
<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const illustration =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2371717a%22 stroke-width=%221.5%22%3E%3Crect x=%223%22 y=%223%22 width=%2218%22 height=%2218%22 rx=%223%22/%3E%3Cpath d=%22M7 15l3-3 3 3 4-4%22/%3E%3C/svg%3E';
</script>

<template>
  <div class="result-visuals">
    <section class="demo-item">
      <h3 class="demo-item__title">自定义图片</h3>
      <UResult
        status="empty"
        title="自定义插图"
        description="使用 image 替换默认状态图标。"
        :image="illustration"
        image-alt="空状态示意图"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">无图标</h3>
      <UResult
        status="success"
        title="仅显示文案"
        description="设置 show-icon 为 false 隐藏状态图标。"
        :show-icon="false"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">危险操作</h3>
      <UResult
        status="error"
        title="删除失败"
        description="请确认权限后重试。"
        action-text="重试"
        action-variant="danger"
      />
    </section>
  </div>
</template>

<style scoped>
.result-visuals {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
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

@media (width <= 900px) {
  .result-visuals {
    grid-template-columns: 1fr;
  }
}
</style>
```

## API

### 属性

| 属性             | 类型                  | 默认值    | 说明                                                 |
| ---------------- | --------------------- | --------- | ---------------------------------------------------- |
| `status?`        | `ResultStatus`        | `'empty'` | 状态；决定默认图标、颜色与无障碍语义。               |
| `title?`         | `string`              | `''`      | 标题。                                               |
| `description?`   | `string`              | `''`      | 说明文本。                                           |
| `size?`          | `ResultSize`          | `'md'`    | 尺寸。                                               |
| `image?`         | `string`              | `''`      | 自定义图片地址；加载失败时回退状态图标。             |
| `imageAlt?`      | `string`              | `''`      | 自定义图片替代文本。                                 |
| `showIcon?`      | `boolean`             | `true`    | 是否显示状态图标；`loading` 状态始终显示加载指示器。 |
| `actionText?`    | `string`              | `''`      | 操作按钮文案；为空时不显示自动按钮。                 |
| `actionVariant?` | `ResultActionVariant` | `—`       | 操作按钮视觉变体；默认按状态推导。                   |

### 事件

| 事件     | 参数 | 说明                     |
| -------- | ---- | ------------------------ |
| `action` | `[]` | 点击自动操作按钮时触发。 |

### 插槽

| 插槽      | 参数 | 说明                                   |
| --------- | ---- | -------------------------------------- |
| `icon`    | —    | 自定义状态视觉，优先于图片与默认图标。 |
| `default` | —    | 说明与操作区之间的补充内容。           |
| `action`  | —    | 自定义操作区，优先于自动按钮。         |

### 类型定义

#### `ResultStatus`

结果状态。

```ts
'empty' | 'info' | 'warning' | 'error' | 'success' | 'loading';
```

#### `ResultSize`

结果组件尺寸。

```ts
'sm' | 'md' | 'lg';
```

#### `ResultActionVariant`

操作按钮视觉变体。

```ts
'primary' | 'secondary' | 'danger';
```
