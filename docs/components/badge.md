---
title: UBadge 徽标
---

# UBadge 徽标

状态与分类标签，支持圆点模式。

<p class="component-meta">基础 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/basic/badge/examples/BasicDemo.vue'
import example1Source from '../../packages/basic/badge/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"variant","type":"BadgeVariant","required":false,"default":"'neutral'","description":"语义类型。","descriptionEn":""},
  {"name":"dot","type":"boolean","required":false,"default":"false","description":"只显示状态圆点。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"文本内容。","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"自定义内容。","descriptionEn":""},
]
</script>
