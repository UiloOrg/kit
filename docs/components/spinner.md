---
title: USpinner 加载指示
---

# USpinner 加载指示

不确定进度的加载指示。

<p class="component-meta">反馈 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/feedback/spinner/examples/BasicDemo.vue'
import example1Source from '../../packages/feedback/spinner/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"size","type":"'sm' | 'md' | 'lg'","required":false,"default":"'md'","description":"尺寸。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"''","description":"无障碍标签。","descriptionEn":""},
]
const events = [

]
const slots = [

]
</script>
