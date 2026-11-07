---
title: USelect 选择器
---

# USelect 选择器

原生 select 封装，支持占位、禁用项与尺寸。

<p class="component-meta">表单 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/form/select/examples/BasicDemo.vue'
import example1Source from '../../packages/form/select/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"string | number","required":false,"default":"''","description":"双向绑定值。","descriptionEn":""},
  {"name":"options","type":"SelectOption[]","required":true,"default":"","description":"选项列表。","descriptionEn":""},
  {"name":"size","type":"'sm' | 'md' | 'lg'","required":false,"default":"'md'","description":"控件高度。","descriptionEn":""},
  {"name":"placeholder","type":"string","required":false,"default":"","description":"空值时的占位项。","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用。","descriptionEn":""},
  {"name":"invalid","type":"boolean","required":false,"default":"false","description":"错误态。","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"原生 id。","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"原生 name。","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: string]","required":true,"default":"","description":"选中值变化。","descriptionEn":""},
  {"name":"change","type":"[value: string]","required":true,"default":"","description":"原生 change 事件。","descriptionEn":""},
]
const slots = [

]
</script>
