---
title: UPagination 分页
---

# UPagination 分页

页码导航，支持总数、每页条数、受控页码、省略号与禁用态。

<p class="component-meta">导航 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/navigation/pagination/examples/BasicDemo.vue'
import example1Source from '../../packages/navigation/pagination/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"total","type":"number","required":true,"default":"","description":"数据总数。","descriptionEn":"Total number of items."},
  {"name":"pageSize","type":"number","required":false,"default":"10","description":"每页条数。","descriptionEn":"Items per page."},
  {"name":"modelValue","type":"number","required":false,"default":"","description":"当前页码，从 1 开始。","descriptionEn":"Current page, starting at 1."},
  {"name":"siblingCount","type":"number","required":false,"default":"1","description":"当前页两侧显示的页码数量。","descriptionEn":"Page buttons shown on each side of the current page."},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用。","descriptionEn":"Whether pagination is disabled."},
  {"name":"label","type":"string","required":false,"default":"","description":"导航区域的无障碍名称。","descriptionEn":"Accessible name for the navigation landmark."},
  {"name":"prevLabel","type":"string","required":false,"default":"'Previous page'","description":"上一页按钮的无障碍名称。","descriptionEn":"Accessible name for the previous button."},
  {"name":"nextLabel","type":"string","required":false,"default":"'Next page'","description":"下一页按钮的无障碍名称。","descriptionEn":"Accessible name for the next button."},
]
const events = [
  {"name":"update:modelValue","type":"[page: number]","required":true,"default":"","description":"页码变化。","descriptionEn":"Emitted when the page changes."},
  {"name":"change","type":"[page: number]","required":true,"default":"","description":"页码变化。","descriptionEn":"Emitted when the page changes."},
]
const slots = [
  {"name":"prev","type":"() => unknown","required":true,"default":"","description":"上一页按钮内容。","descriptionEn":"Previous button content."},
  {"name":"next","type":"() => unknown","required":true,"default":"","description":"下一页按钮内容。","descriptionEn":"Next button content."},
]
</script>
