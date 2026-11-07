---
title: UAlert 提示条
---

# UAlert 提示条

页面级语义提示，支持生命周期关闭。

<p class="component-meta">反馈 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/feedback/alert/examples/BasicDemo.vue'
import example1Source from '../../packages/feedback/alert/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"variant","type":"AlertVariant","required":false,"default":"'info'","description":"语义类型。","descriptionEn":"Visual variant."},
  {"name":"title","type":"string","required":false,"default":"","description":"标题。","descriptionEn":"Title."},
  {"name":"closable","type":"boolean","required":false,"default":"false","description":"是否可关闭。","descriptionEn":"Whether the alert can be dismissed."},
  {"name":"closeLabel","type":"string","required":false,"default":"","description":"关闭按钮的无障碍名称。","descriptionEn":"Accessible name for the close button."},
]
const events = [
  {"name":"close","type":"[]","required":true,"default":"","description":"点击关闭按钮。","descriptionEn":"Emitted when the close button is clicked."},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"正文内容。","descriptionEn":"Body content."},
  {"name":"title","type":"() => unknown","required":true,"default":"","description":"自定义标题。","descriptionEn":"Custom title."},
]
</script>
