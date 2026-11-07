---
title: UTooltip 文字提示
---

# UTooltip 文字提示

悬浮或聚焦时显示简短说明，浮层挂载到 body 并按触发元素定位。

<p class="component-meta">浮层 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/overlay/tooltip/examples/BasicDemo.vue'
import example1Source from '../../packages/overlay/tooltip/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"appendTo","type":"OverlayTarget","required":false,"default":"","description":"挂载位置；默认使用全局 overlay 容器。","descriptionEn":""},
  {"name":"content","type":"string","required":false,"default":"","description":"提示文本。","descriptionEn":"Tooltip text."},
  {"name":"placement","type":"'top' | 'bottom'","required":false,"default":"'top'","description":"出现位置。","descriptionEn":"Preferred placement."},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用。","descriptionEn":"Whether the tooltip is disabled."},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"触发元素。","descriptionEn":"Trigger element."},
  {"name":"content","type":"() => unknown","required":true,"default":"","description":"自定义提示内容。","descriptionEn":"Custom tooltip content."},
]
</script>
