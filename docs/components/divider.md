---
title: UDivider 分割线
---

# UDivider 分割线

分隔内容区域。

<p class="component-meta">布局 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/layout/divider/examples/BasicDemo.vue'
import example1Source from '../../packages/layout/divider/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"orientation","type":"DividerOrientation","required":false,"default":"'horizontal'","description":"方向。","descriptionEn":""},
  {"name":"text","type":"string","required":false,"default":"","description":"中间文本。","descriptionEn":""},
  {"name":"dashed","type":"boolean","required":false,"default":"false","description":"是否虚线。","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"自定义中间内容。","descriptionEn":""},
]
</script>
