---
title: UTextarea 多行输入
---

# UTextarea 多行输入

多行文本输入，支持字数统计、缩放方向与无效态。

<p class="component-meta">表单 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/form/textarea/examples/BasicDemo.vue'
import example1Source from '../../packages/form/textarea/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"string","required":false,"default":"''","description":"双向绑定值。","descriptionEn":""},
  {"name":"rows","type":"number","required":false,"default":"4","description":"初始行数。","descriptionEn":""},
  {"name":"placeholder","type":"string","required":false,"default":"","description":"占位文本。","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用。","descriptionEn":""},
  {"name":"readonly","type":"boolean","required":false,"default":"false","description":"是否只读。","descriptionEn":""},
  {"name":"invalid","type":"boolean","required":false,"default":"false","description":"错误态。","descriptionEn":""},
  {"name":"resize","type":"'none' | 'vertical' | 'horizontal' | 'both'","required":false,"default":"'vertical'","description":"缩放方向。","descriptionEn":""},
  {"name":"maxlength","type":"number","required":false,"default":"","description":"最大字符数并显示计数。","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"原生 id。","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"原生 name。","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: string]","required":true,"default":"","description":"内容变化。","descriptionEn":""},
  {"name":"input","type":"[value: string]","required":true,"default":"","description":"原生输入事件。","descriptionEn":""},
  {"name":"change","type":"[value: string]","required":true,"default":"","description":"值提交变化。","descriptionEn":""},
]
const slots = [

]
</script>
