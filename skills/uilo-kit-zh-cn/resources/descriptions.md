---
name: uilo-kit-zh-cn-descriptions
description: "以标签-值的形式展示多项只读信息，支持列数、边框、横向/纵向排列与跨列。"
---
# UDescriptions 描述列表

- 包：`@uilo/kit-descriptions`
- 起始版本：0.2.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/descriptions
- 分类：数据

以标签-值的形式展示多项只读信息，支持列数、边框、横向/纵向排列与跨列。

## 安装

```bash
pnpm add @uilo/kit-descriptions
```

## 使用

```ts
import { UDescriptions } from '@uilo/kit-descriptions';
```

## 示例

### BasicDemo

```vue
<script setup lang="ts">
import { UDescriptions, UDescriptionsItem } from '@uilo/kit-descriptions';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础用法</h3>
      <UDescriptions title="部署信息" :column="3">
        <UDescriptionsItem label="应用名称">Uilo Launcher</UDescriptionsItem>
        <UDescriptionsItem label="版本">0.2.0</UDescriptionsItem>
        <UDescriptionsItem label="状态">运行中</UDescriptionsItem>
        <UDescriptionsItem label="负责人">前端平台组</UDescriptionsItem>
        <UDescriptionsItem label="环境">生产</UDescriptionsItem>
        <UDescriptionsItem label="最近发布">2026-11-28 14:20</UDescriptionsItem>
      </UDescriptions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">纵向与无冒号</h3>
      <UDescriptions layout="vertical" :colon="false" :column="2">
        <UDescriptionsItem label="服务器">cn-east-1</UDescriptionsItem>
        <UDescriptionsItem label="运行时长">32 天</UDescriptionsItem>
      </UDescriptions>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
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

### 边框、跨列与尺寸

```vue
<script setup lang="ts">
import { UDescriptions, UDescriptionsItem } from '@uilo/kit-descriptions';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">带边框与跨列</h3>
      <UDescriptions bordered :column="2" title="订单详情">
        <template #extra>订单号 #A1024</template>
        <UDescriptionsItem label="客户名称">林可</UDescriptionsItem>
        <UDescriptionsItem label="联系电话">138 0000 0000</UDescriptionsItem>
        <UDescriptionsItem label="收货地址" :span="2">
          上海市浦东新区世纪大道 100 号 12 层
        </UDescriptionsItem>
        <UDescriptionsItem label="备注" :span="2"> 工作日 9:00 至 18:00 配送 </UDescriptionsItem>
      </UDescriptions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">尺寸与自定义标签</h3>
      <UDescriptions size="sm" :column="2">
        <UDescriptionsItem label="实例">
          <template #label><strong>实例 ID</strong></template>
          i-2f91c
        </UDescriptionsItem>
        <UDescriptionsItem label="区域">华东 1</UDescriptionsItem>
      </UDescriptions>
      <UDescriptions size="lg" :column="2">
        <UDescriptionsItem label="CPU">8 核</UDescriptionsItem>
        <UDescriptionsItem label="内存">32 GB</UDescriptionsItem>
      </UDescriptions>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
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

| 属性    | 类型     | 默认值 | 说明       |
| ------- | -------- | ------ | ---------- |
| `label` | `string` | `—`    | 标签文本。 |
| `span?` | `number` | `1`    | 占用列数。 |

### 插槽

| 插槽      | 参数 | 说明         |
| --------- | ---- | ------------ |
| `default` | —    | 内容。       |
| `label`   | —    | 自定义标签。 |
