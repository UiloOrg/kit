---
title: UToast 轻提示
---

# UToast 轻提示

短暂显示操作结果。

<p class="component-meta">反馈 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/feedback/toast/examples/BasicDemo.vue'
import example1Source from '../../packages/feedback/toast/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"appendTo","type":"OverlayTarget","required":false,"default":"","description":"挂载位置；默认使用全局 overlay 容器。","descriptionEn":""},
  {"name":"open","type":"boolean","required":false,"default":"false","description":"是否显示。","descriptionEn":""},
  {"name":"message","type":"string","required":false,"default":"","description":"提示内容。","descriptionEn":""},
  {"name":"type","type":"ToastType","required":false,"default":"'info'","description":"语义类型。","descriptionEn":""},
  {"name":"duration","type":"number","required":false,"default":"3000","description":"自动关闭毫秒数，0 表示不自动关闭。","descriptionEn":""},
  {"name":"closable","type":"boolean","required":false,"default":"false","description":"是否显示关闭按钮。","descriptionEn":""},
  {"name":"closeLabel","type":"string","required":false,"default":"","description":"关闭按钮的可访问名称。","descriptionEn":""},
]
const events = [
  {"name":"update:open","type":"[open: boolean]","required":true,"default":"","description":"显示状态变化。","descriptionEn":""},
  {"name":"close","type":"[]","required":true,"default":"","description":"关闭时触发。","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"自定义内容。","descriptionEn":""},
]
</script>
