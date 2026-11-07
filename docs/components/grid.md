---
title: UGrid 网格布局
---

# UGrid 网格布局

等宽自适应的网格容器。

<p class="component-meta">布局 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/layout/grid/examples/BasicDemo.vue'
import example1Source from '../../packages/layout/grid/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"columns","type":"number","required":false,"default":"2","description":"固定列数；设置 minItemWidth 时忽略。","descriptionEn":""},
  {"name":"gap","type":"GridGap","required":false,"default":"'md'","description":"间距。","descriptionEn":""},
  {"name":"minItemWidth","type":"string","required":false,"default":"","description":"最小子项宽度，设置后按容器自适应列数。","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"子元素。","descriptionEn":""},
]
</script>
