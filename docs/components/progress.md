---
title: UProgress 进度条
---

# UProgress 进度条

展示任务完成进度。

<p class="component-meta">反馈 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/feedback/progress/examples/BasicDemo.vue'
import example1Source from '../../packages/feedback/progress/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"value","type":"number","required":false,"default":"0","description":"当前进度。","descriptionEn":""},
  {"name":"max","type":"number","required":false,"default":"100","description":"最大值。","descriptionEn":""},
  {"name":"size","type":"ProgressSize","required":false,"default":"'md'","description":"尺寸。","descriptionEn":""},
  {"name":"variant","type":"ProgressVariant","required":false,"default":"'primary'","description":"语义颜色。","descriptionEn":""},
  {"name":"showLabel","type":"boolean","required":false,"default":"false","description":"是否显示百分比。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"可访问名称。","descriptionEn":""},
]
const events = [

]
const slots = [

]
</script>
