---
title: UToolbar 工具栏
---

# UToolbar 工具栏

承载操作按钮的横向工具条。

<p class="component-meta">布局 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/layout/toolbar/examples/BasicDemo.vue'
import example1Source from '../../packages/layout/toolbar/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"label","type":"string","required":false,"default":"","description":"可访问名称。","descriptionEn":""},
  {"name":"sticky","type":"boolean","required":false,"default":"false","description":"是否吸顶。","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"start","type":"() => unknown","required":true,"default":"","description":"左侧内容。","descriptionEn":""},
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"主内容。","descriptionEn":""},
  {"name":"end","type":"() => unknown","required":true,"default":"","description":"右侧内容。","descriptionEn":""},
]
</script>
