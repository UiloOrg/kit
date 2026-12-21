---
name: uilo-kit-zh-cn-collapse
description: "按组收起与展开内容，支持手风琴、受控展开、禁用与键盘导航。"
---
# UCollapse 折叠面板

- 包：`@uilo/kit-collapse`
- 起始版本：0.2.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/collapse
- 分类：布局

按组收起与展开内容，支持手风琴、受控展开、禁用与键盘导航。

## 安装

```bash
pnpm add @uilo/kit-collapse
```

## 使用

```ts
import { UCollapse } from '@uilo/kit-collapse';
```

## 示例

### BasicDemo

```vue
<script setup lang="ts">
import { UCollapse, UCollapseItem } from '@uilo/kit-collapse';
</script>

<template>
  <UCollapse :default-value="['account']">
    <UCollapseItem name="account" title="账户设置">
      修改头像、昵称与登录邮箱。账户变更后需要重新验证邮箱。
    </UCollapseItem>
    <UCollapseItem name="notification" title="通知偏好">
      选择需要接收的邮件与站内通知类型。
    </UCollapseItem>
    <UCollapseItem name="security" title="安全设置">
      管理登录设备、两步验证与访问令牌。
    </UCollapseItem>
  </UCollapse>
</template>
```

### 手风琴与受控

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { ref } from 'vue';

import { UCollapse, UCollapseItem } from '@uilo/kit-collapse';

const open = ref<string[]>(['profile']);
const current = ref('profile');

const onChange = (value: (string | number)[]): void => {
  current.value = value.length ? String(value[0]) : '无';
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">手风琴</h3>
      <UCollapse accordion :default-value="['one']">
        <UCollapseItem name="one" title="第一步：创建应用">
          填写应用名称与简介，选择可见范围。
        </UCollapseItem>
        <UCollapseItem name="two" title="第二步：配置权限">
          按最小权限原则勾选平台能力。
        </UCollapseItem>
        <UCollapseItem name="three" title="第三步：提交审核">
          审核通常在 1 个工作日内完成。
        </UCollapseItem>
      </UCollapse>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">受控与事件</h3>
      <UCollapse v-model="open" @change="onChange">
        <UCollapseItem name="profile" title="个人资料">
          <template #extra><UBadge variant="success" label="已完善" /></template>
          当前展开：{{ current }}
        </UCollapseItem>
        <UCollapseItem name="billing" title="账单信息"> 当前展开：{{ current }} </UCollapseItem>
      </UCollapse>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">禁用与无边框</h3>
      <UCollapse :bordered="false">
        <UCollapseItem name="available" title="可用面板">
          没有外边框时，面板之间仍保留分隔线。
        </UCollapseItem>
        <UCollapseItem name="locked" title="禁用面板" disabled> 这段内容无法展开。 </UCollapseItem>
      </UCollapse>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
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

## API

### 属性

| 属性        | 类型               | 默认值  | 说明                           |
| ----------- | ------------------ | ------- | ------------------------------ |
| `name`      | `string \| number` | `—`     | 面板标识，与父级展开集合对应。 |
| `title?`    | `string`           | `—`     | 标题文本。                     |
| `disabled?` | `boolean`          | `false` | 是否禁用本项。                 |

### 事件

| 事件                | 参数                      | 说明                   |
| ------------------- | ------------------------- | ---------------------- |
| `update:modelValue` | `[value: CollapseName[]]` | 展开集合变化。         |
| `change`            | `[value: CollapseName[]]` | 用户操作后的展开集合。 |

### 插槽

| 插槽      | 参数 | 说明                 |
| --------- | ---- | -------------------- |
| `default` | —    | 面板内容。           |
| `title`   | —    | 自定义标题。         |
| `extra`   | —    | 标题右侧的附加内容。 |

### 类型定义

#### `CollapseName`

面板标识。

```ts
string | number;
```
