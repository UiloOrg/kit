---
title: UPopover 气泡卡片
---

# UPopover 气泡卡片

点击或悬停触发的浮层。

<p class="component-meta">浮层 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/overlay/popover/examples/BasicDemo.vue'
import example1Source from '../../packages/overlay/popover/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"appendTo","type":"OverlayTarget","required":false,"default":"","description":"挂载位置；默认使用全局 overlay 容器。","descriptionEn":""},
  {"name":"open","type":"boolean","required":false,"default":"false","description":"是否显示。","descriptionEn":""},
  {"name":"placement","type":"Placement","required":false,"default":"'bottom'","description":"出现位置。","descriptionEn":""},
  {"name":"trigger","type":"PopoverTrigger","required":false,"default":"'click'","description":"触发方式。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"可访问名称。","descriptionEn":""},
]
const events = [
  {"name":"update:open","type":"[open: boolean]","required":true,"default":"","description":"显示状态变化。","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"触发元素。","descriptionEn":""},
  {"name":"content","type":"() => unknown","required":true,"default":"","description":"浮层内容。","descriptionEn":""},
]
</script>
