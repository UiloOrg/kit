---
title: UBreadcrumb 面包屑
---

# UBreadcrumb 面包屑

展示当前页面的层级路径。

<p class="component-meta">导航 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/navigation/breadcrumb/examples/BasicDemo.vue'
import example1Source from '../../packages/navigation/breadcrumb/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"items","type":"BreadcrumbItem[]","required":false,"default":"","description":"路径项。","descriptionEn":""},
  {"name":"separator","type":"string","required":false,"default":"'/'","description":"分隔符。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"可访问名称。","descriptionEn":""},
]
const events = [
  {"name":"navigate","type":"[item: BreadcrumbItem, event: MouseEvent]","required":true,"default":"","description":"点击路径项时触发。","descriptionEn":""},
]
const slots = [
  {"name":"item","type":"(props: { item: BreadcrumbItem; index: number; last: boolean }) => unknown","required":true,"default":"","description":"自定义项渲染。","descriptionEn":""},
]
</script>
