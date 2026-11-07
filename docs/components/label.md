---
title: ULabel 标签
---

# ULabel 标签

表单字段的说明标签。

<p class="component-meta">表单 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/form/label/examples/BasicDemo.vue'
import example1Source from '../../packages/form/label/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"text","type":"string","required":false,"default":"","description":"标签文本；使用默认插槽时忽略。","descriptionEn":""},
  {"name":"htmlFor","type":"string","required":false,"default":"","description":"关联的控件 id。","descriptionEn":""},
  {"name":"required","type":"boolean","required":false,"default":"false","description":"是否必填。","descriptionEn":""},
  {"name":"size","type":"LabelSize","required":false,"default":"'md'","description":"文字尺寸。","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"标签内容。","descriptionEn":""},
]
</script>
