---
title: UEmpty 空状态
---

# UEmpty 空状态

列表或页面的空状态占位。

<p class="component-meta">反馈 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/feedback/empty/examples/BasicDemo.vue'
import example1Source from '../../packages/feedback/empty/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"title","type":"string","required":false,"default":"''","description":"标题。","descriptionEn":""},
  {"name":"description","type":"string","required":false,"default":"","description":"说明文本。","descriptionEn":""},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"尺寸。","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"action","type":"() => unknown","required":true,"default":"","description":"操作区域。","descriptionEn":""},
]
</script>
