---
title: ULink 链接
---

# ULink 链接

文本链接，支持内部与外部跳转。

<p class="component-meta">基础 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/basic/link/examples/BasicDemo.vue'
import example1Source from '../../packages/basic/link/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"href","type":"string","required":false,"default":"","description":"跳转地址。","descriptionEn":""},
  {"name":"target","type":"'_self' | '_blank'","required":false,"default":"'_self'","description":"打开方式。","descriptionEn":""},
  {"name":"variant","type":"LinkVariant","required":false,"default":"'primary'","description":"视觉层级。","descriptionEn":""},
  {"name":"underline","type":"boolean","required":false,"default":"false","description":"是否显示下划线。","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用。","descriptionEn":""},
]
const events = [
  {"name":"click","type":"[event: MouseEvent]","required":true,"default":"","description":"点击时触发。","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"链接文本。","descriptionEn":""},
]
</script>
