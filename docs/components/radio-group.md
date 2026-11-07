---
title: URadioGroup 单选组
---

# URadioGroup 单选组

一组互斥的单选项。

<p class="component-meta">表单 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/form/radio-group/examples/BasicDemo.vue'
import example1Source from '../../packages/form/radio-group/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"string | number","required":false,"default":"","description":"当前选中值。","descriptionEn":""},
  {"name":"options","type":"RadioOption[]","required":false,"default":"","description":"选项列表。","descriptionEn":""},
  {"name":"direction","type":"'horizontal' | 'vertical'","required":false,"default":"'vertical'","description":"排列方向。","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否整体禁用。","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"原生 name。","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: string | number]","required":true,"default":"","description":"选中值变化。","descriptionEn":""},
  {"name":"change","type":"[value: string | number]","required":true,"default":"","description":"选中值变化后触发。","descriptionEn":""},
]
const slots = [

]
</script>
