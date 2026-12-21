---
name: uilo-kit-zh-cn-timeline
description: "按时间顺序展示事件，支持左右与交替布局、倒序、语义节点颜色与自定义节点。"
---
# UTimeline 时间轴

- 包：`@uilo/kit-timeline`
- 起始版本：0.2.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/timeline
- 分类：数据

按时间顺序展示事件，支持左右与交替布局、倒序、语义节点颜色与自定义节点。

## 安装

```bash
pnpm add @uilo/kit-timeline
```

## 使用

```ts
import { UTimeline } from '@uilo/kit-timeline';
```

## 示例

### BasicDemo

```vue
<script setup lang="ts">
import { UTimeline, UTimelineItem } from '@uilo/kit-timeline';
</script>

<template>
  <UTimeline>
    <UTimelineItem title="创建应用" time="09:12" variant="success">
      填写应用名称与简介，完成基础配置。
    </UTimelineItem>
    <UTimelineItem title="提交审核" time="10:45" variant="info">
      审核通常在 1 个工作日内完成。
    </UTimelineItem>
    <UTimelineItem title="发布上线" time="14:20"> 发布成功，版本已推送到所有地区。 </UTimelineItem>
  </UTimeline>
</template>
```

### 交替、倒序与自定义节点

```vue
<script setup lang="ts">
import { UTimeline, UTimelineItem } from '@uilo/kit-timeline';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">交替布局</h3>
      <UTimeline mode="alternate">
        <UTimelineItem title="需求评审" time="11-24" variant="success">
          确认范围与验收标准。
        </UTimelineItem>
        <UTimelineItem title="开发完成" time="11-27" variant="info">
          核心流程与测试用例完成。
        </UTimelineItem>
        <UTimelineItem title="发布" time="11-28" variant="warning">
          灰度 10% 后全量。
        </UTimelineItem>
      </UTimeline>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">倒序与语义颜色</h3>
      <UTimeline reverse size="sm">
        <UTimelineItem title="成功" time="第 1 天" variant="success">成功节点</UTimelineItem>
        <UTimelineItem title="警告" time="第 2 天" variant="warning">警告节点</UTimelineItem>
        <UTimelineItem title="错误" time="第 3 天" variant="danger">错误节点</UTimelineItem>
        <UTimelineItem title="默认" time="第 4 天">默认节点</UTimelineItem>
      </UTimeline>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">右侧布局与自定义节点</h3>
      <UTimeline mode="right">
        <UTimelineItem title="自定义节点" time="刚刚">
          <template #dot>
            <span class="custom-dot" />
          </template>
          节点可以替换为任意图形。
        </UTimelineItem>
        <UTimelineItem title="默认节点">右侧布局把内容放在左侧。</UTimelineItem>
      </UTimeline>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  flex: 1 1 var(--uilo-size-280);
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.custom-dot {
  width: var(--uilo-size-12);
  height: var(--uilo-size-12);
  background: var(--uilo-color-action-primary);
  border: var(--uilo-size-2) solid var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-full);
}
</style>
```

## API

### 属性

| 属性       | 类型              | 默认值      | 说明           |
| ---------- | ----------------- | ----------- | -------------- |
| `title?`   | `string`          | `—`         | 标题。         |
| `time?`    | `string`          | `—`         | 时间文本。     |
| `variant?` | `TimelineVariant` | `'default'` | 节点语义颜色。 |

### 插槽

| 插槽      | 参数 | 说明         |
| --------- | ---- | ------------ |
| `default` | —    | 正文内容。   |
| `title`   | —    | 自定义标题。 |
| `time`    | —    | 自定义时间。 |
| `dot`     | —    | 自定义节点。 |

### 类型定义

#### `TimelineVariant`

时间轴节点语义。

```ts
'default' | 'success' | 'warning' | 'danger' | 'info';
```
