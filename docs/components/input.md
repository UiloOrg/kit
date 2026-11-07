---
title: UInput 输入框
---

# UInput 输入框

单行文本输入，支持尺寸、无效态、可清空与前后缀。

<p class="component-meta">表单 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/form/input/examples/BasicDemo.vue'
import example1Source from '../../packages/form/input/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"string | number","required":false,"default":"''","description":"双向绑定值。","descriptionEn":""},
  {"name":"type","type":"'text' | 'password' | 'email' | 'search' | 'number' | 'url' | 'tel'","required":false,"default":"'text'","description":"原生 input 类型。","descriptionEn":""},
  {"name":"size","type":"InputSize","required":false,"default":"'md'","description":"控件高度。","descriptionEn":""},
  {"name":"placeholder","type":"string","required":false,"default":"","description":"占位文本。","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用。","descriptionEn":""},
  {"name":"readonly","type":"boolean","required":false,"default":"false","description":"是否只读。","descriptionEn":""},
  {"name":"invalid","type":"boolean","required":false,"default":"false","description":"错误态，写入 aria-invalid。","descriptionEn":""},
  {"name":"clearable","type":"boolean","required":false,"default":"false","description":"有值时展示清空按钮。","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"原生 id。","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"原生 name。","descriptionEn":""},
  {"name":"autocomplete","type":"string","required":false,"default":"","description":"原生 autocomplete。","descriptionEn":""},
  {"name":"clearLabel","type":"string","required":false,"default":"","description":"清空按钮的无障碍名称。","descriptionEn":"Accessible name for the clear button."},
]
const events = [
  {"name":"update:modelValue","type":"[value: string]","required":true,"default":"","description":"输入值变化。","descriptionEn":""},
  {"name":"input","type":"[value: string]","required":true,"default":"","description":"原生 input 事件同步触发。","descriptionEn":""},
  {"name":"change","type":"[value: string]","required":true,"default":"","description":"失焦或提交时触发。","descriptionEn":""},
  {"name":"clear","type":"[]","required":true,"default":"","description":"点击清空按钮。","descriptionEn":""},
  {"name":"focus","type":"[event: FocusEvent]","required":true,"default":"","description":"获得焦点。","descriptionEn":""},
  {"name":"blur","type":"[event: FocusEvent]","required":true,"default":"","description":"失去焦点。","descriptionEn":""},
]
const slots = [
  {"name":"prefix","type":"() => unknown","required":true,"default":"","description":"左侧内容。","descriptionEn":""},
  {"name":"suffix","type":"() => unknown","required":true,"default":"","description":"右侧内容。","descriptionEn":""},
]
</script>
