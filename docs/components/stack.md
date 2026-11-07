---
title: UStack 堆叠布局
---

# UStack 堆叠布局

按方向排列子元素的弹性布局。

<p class="component-meta">布局 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/layout/stack/examples/BasicDemo.vue'
import example1Source from '../../packages/layout/stack/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"direction","type":"StackDirection","required":false,"default":"'column'","description":"排列方向。","descriptionEn":""},
  {"name":"gap","type":"StackGap","required":false,"default":"'md'","description":"间距。","descriptionEn":""},
  {"name":"align","type":"StackAlign","required":false,"default":"'stretch'","description":"交叉轴对齐。","descriptionEn":""},
  {"name":"justify","type":"StackJustify","required":false,"default":"'start'","description":"主轴对齐。","descriptionEn":""},
  {"name":"wrap","type":"boolean","required":false,"default":"false","description":"是否换行。","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"子元素。","descriptionEn":""},
]
</script>
