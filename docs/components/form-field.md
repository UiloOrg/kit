---
title: UFormField 表单字段
---

# UFormField 表单字段

标签、提示、错误与控件的组合容器。

<p class="component-meta">表单 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/form/form-field/examples/BasicDemo.vue'
import example1Source from '../../packages/form/form-field/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"label","type":"string","required":false,"default":"","description":"标签文本。","descriptionEn":""},
  {"name":"hint","type":"string","required":false,"default":"","description":"辅助说明，错误为空时展示。","descriptionEn":""},
  {"name":"error","type":"string","required":false,"default":"","description":"错误文本，优先于 hint。","descriptionEn":""},
  {"name":"required","type":"boolean","required":false,"default":"false","description":"是否显示必填标记。","descriptionEn":""},
  {"name":"htmlFor","type":"string","required":false,"default":"","description":"关联控件的 id。","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"字段容器 id。","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"表单控件。","descriptionEn":""},
]
</script>
