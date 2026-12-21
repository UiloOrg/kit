---
name: uilo-kit-zh-cn-alert
description: "页面级语义提示，支持图标、操作区、关闭生命周期、实色/通栏与居中布局。"
---
# UAlert 提示条

- 包：`@uilo/kit-alert`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/alert
- 分类：反馈

页面级语义提示，支持图标、操作区、关闭生命周期、实色/通栏与居中布局。

## 安装

```bash
pnpm add @uilo/kit-alert
```

## 使用

```ts
import { UAlert } from '@uilo/kit-alert';
```

## 示例

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UAlert } from '@uilo/kit-alert';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">信息提示</h3>
      <UAlert variant="info" title="提示" description="下载完成后会提示重启。" show-icon>
        新版本将在后台下载。
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">成功提示</h3>
      <UAlert variant="success" title="已保存" show-icon>配置已同步到全部设备。</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">警告提示</h3>
      <UAlert variant="warning" title="注意" show-icon>该操作会短暂中断下载。</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">可关闭提示</h3>
      <UAlert
        variant="danger"
        title="失败"
        show-icon
        closable
        close-text="知道了"
        close-label="关闭"
      >
        校验未通过，请重试。
        <template #action>
          <UButton size="sm" variant="secondary">撤销</UButton>
        </template>
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">通栏实色</h3>
      <UAlert variant="warning" title="维护通知" banner filled show-icon>
        服务将在 23:00 进行维护。
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">居中提示</h3>
      <UAlert variant="success" title="部署完成" center show-icon role="status">
        所有实例已恢复。
      </UAlert>
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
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
</style>
```

## API

### 属性

| 属性           | 类型                  | 默认值    | 说明                                            |
| -------------- | --------------------- | --------- | ----------------------------------------------- |
| `variant?`     | `AlertVariant`        | `'info'`  | 语义类型。                                      |
| `title?`       | `string`              | `''`      | 标题。                                          |
| `description?` | `string`              | `''`      | 补充描述，显示在标题下方。                      |
| `closable?`    | `boolean`             | `false`   | 是否可关闭。                                    |
| `closeLabel?`  | `string`              | `''`      | 关闭按钮的无障碍名称。                          |
| `showIcon?`    | `boolean`             | `false`   | 是否展示类型图标。                              |
| `center?`      | `boolean`             | `false`   | 是否居中内容。                                  |
| `banner?`      | `boolean`             | `false`   | 是否为通栏横幅。                                |
| `filled?`      | `boolean`             | `false`   | 是否使用实色背景。                              |
| `closeText?`   | `string`              | `''`      | 关闭按钮文本；设置后替代默认 ×。                |
| `role?`        | `'alert' \| 'status'` | `'alert'` | 语义角色；紧急提示用 alert，普通提示用 status。 |

### 事件

| 事件    | 参数 | 说明           |
| ------- | ---- | -------------- |
| `close` | `[]` | 点击关闭按钮。 |

### 插槽

| 插槽          | 参数 | 说明             |
| ------------- | ---- | ---------------- |
| `default`     | —    | 正文内容。       |
| `title`       | —    | 自定义标题。     |
| `description` | —    | 自定义描述。     |
| `icon`        | —    | 自定义类型图标。 |
| `close-icon`  | —    | 自定义关闭图标。 |
| `action`      | —    | 右侧操作区。     |

### 类型定义

#### `AlertVariant`

提示类型。

```ts
'info' | 'success' | 'warning' | 'danger';
```
