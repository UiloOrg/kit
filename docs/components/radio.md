---
title: URadio 单选框
---

# URadio 单选框

单个单选项。

<p class="component-meta">表单 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/form/radio/examples/BasicDemo.vue'
import example1Source from '../../packages/form/radio/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"string | number | boolean","required":false,"default":"","description":"当前选中值。","descriptionEn":""},
  {"name":"value","type":"string | number | boolean","required":true,"default":"","description":"本项的值。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"可见标签。","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"原生 name。","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用。","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"原生 id。","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: string | number | boolean]","required":true,"default":"","description":"选中值变化。","descriptionEn":""},
  {"name":"change","type":"[value: string | number | boolean]","required":true,"default":"","description":"选中值变化后触发。","descriptionEn":""},
]
const slots = [

]
</script>
