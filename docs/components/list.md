---
title: UList 列表
---

# UList 列表

纵向排列的内容列表。

<p class="component-meta">数据展示 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/data/list/examples/BasicDemo.vue'
import example1Source from '../../packages/data/list/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"items","type":"ListItem[]","required":false,"default":"","description":"列表项。","descriptionEn":""},
  {"name":"bordered","type":"boolean","required":false,"default":"true","description":"是否显示分隔线。","descriptionEn":""},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"尺寸。","descriptionEn":""},
]
const events = [
  {"name":"select","type":"[key: string]","required":true,"default":"","description":"点击列表项。","descriptionEn":""},
]
const slots = [
  {"name":"item","type":"(props: { item: ListItem; index: number }) => unknown","required":true,"default":"","description":"自定义项渲染。","descriptionEn":""},
]
</script>
