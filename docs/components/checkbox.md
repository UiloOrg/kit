---
title: UCheckbox 复选框
---

# UCheckbox 复选框

布尔选择控件，支持半选、标签插槽与禁用。

<p class="component-meta">表单 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/form/checkbox/examples/BasicDemo.vue'
import example1Source from '../../packages/form/checkbox/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"boolean","required":false,"default":"false","description":"选中状态。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"标签文本。","descriptionEn":""},
  {"name":"indeterminate","type":"boolean","required":false,"default":"false","description":"半选状态。","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用。","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"原生 id。","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"原生 name。","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: boolean]","required":true,"default":"","description":"选中状态变化。","descriptionEn":""},
  {"name":"change","type":"[value: boolean]","required":true,"default":"","description":"用户操作后的状态。","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"自定义标签内容。","descriptionEn":""},
]
</script>
