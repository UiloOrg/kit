---
title: UCard 卡片
---

# UCard 卡片

内容分组容器，支持头部、操作、主体与底部插槽。

<p class="component-meta">布局 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/layout/card/examples/BasicDemo.vue'
import example1Source from '../../packages/layout/card/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"title","type":"string","required":false,"default":"","description":"标题。","descriptionEn":""},
  {"name":"subtitle","type":"string","required":false,"default":"","description":"副标题。","descriptionEn":""},
  {"name":"variant","type":"'outlined' | 'plain' | 'raised'","required":false,"default":"'outlined'","description":"视觉变体。","descriptionEn":""},
  {"name":"padding","type":"'none' | 'sm' | 'md' | 'lg'","required":false,"default":"'md'","description":"内边距。","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"header","type":"() => unknown","required":true,"default":"","description":"头部自定义内容。","descriptionEn":""},
  {"name":"extra","type":"() => unknown","required":true,"default":"","description":"头部右侧操作。","descriptionEn":""},
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"主体内容。","descriptionEn":""},
  {"name":"footer","type":"() => unknown","required":true,"default":"","description":"底部操作。","descriptionEn":""},
]
</script>
