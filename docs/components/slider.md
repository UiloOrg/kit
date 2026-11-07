---
title: USlider 滑块
---

# USlider 滑块

在连续区间内选择数值。

<p class="component-meta">表单 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/form/slider/examples/BasicDemo.vue'
import example1Source from '../../packages/form/slider/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"number","required":false,"default":"","description":"当前值。","descriptionEn":""},
  {"name":"min","type":"number","required":false,"default":"0","description":"最小值。","descriptionEn":""},
  {"name":"max","type":"number","required":false,"default":"100","description":"最大值。","descriptionEn":""},
  {"name":"step","type":"number","required":false,"default":"1","description":"步长。","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用。","descriptionEn":""},
  {"name":"showValue","type":"boolean","required":false,"default":"true","description":"是否显示当前值。","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"原生 id。","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: number]","required":true,"default":"","description":"值变化。","descriptionEn":""},
  {"name":"change","type":"[value: number]","required":true,"default":"","description":"值变化后触发。","descriptionEn":""},
]
const slots = [

]
</script>
