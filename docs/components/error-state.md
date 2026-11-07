---
title: UErrorState 错误态
---

# UErrorState 错误态

展示错误信息与重试入口。

<p class="component-meta">反馈 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/feedback/error-state/examples/BasicDemo.vue'
import example1Source from '../../packages/feedback/error-state/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"title","type":"string","required":false,"default":"","description":"标题。","descriptionEn":""},
  {"name":"description","type":"string","required":false,"default":"","description":"说明。","descriptionEn":""},
  {"name":"retryText","type":"string","required":false,"default":"","description":"重试按钮文本；为空时不显示按钮。","descriptionEn":""},
  {"name":"size","type":"ErrorStateSize","required":false,"default":"'md'","description":"尺寸。","descriptionEn":""},
]
const events = [
  {"name":"retry","type":"[]","required":true,"default":"","description":"点击重试时触发。","descriptionEn":""},
]
const slots = [
  {"name":"action","type":"() => unknown","required":true,"default":"","description":"自定义操作区。","descriptionEn":""},
]
</script>
