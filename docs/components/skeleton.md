---
title: USkeleton 骨架屏
---

# USkeleton 骨架屏

加载中的占位骨架。

<p class="component-meta">反馈 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/feedback/skeleton/examples/BasicDemo.vue'
import example1Source from '../../packages/feedback/skeleton/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"rows","type":"number","required":false,"default":"3","description":"行数。","descriptionEn":""},
  {"name":"animated","type":"boolean","required":false,"default":"true","description":"是否播放扫光动效。","descriptionEn":""},
  {"name":"width","type":"string","required":false,"default":"'100%'","description":"每行宽度。","descriptionEn":""},
  {"name":"height","type":"string","required":false,"default":"'12px'","description":"每行高度。","descriptionEn":""},
]
const events = [

]
const slots = [

]
</script>
