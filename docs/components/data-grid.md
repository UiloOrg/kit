---
title: UDataGrid 数据网格
---

# UDataGrid 数据网格

支持列配置与排序的数据表格。

<p class="component-meta">数据展示 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/data/data-grid/examples/BasicDemo.vue'
import example1Source from '../../packages/data/data-grid/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"columns","type":"DataGridColumn[]","required":false,"default":"","description":"列配置。","descriptionEn":""},
  {"name":"rows","type":"DataGridRow[]","required":false,"default":"","description":"数据行。","descriptionEn":""},
  {"name":"rowKey","type":"string","required":false,"default":"","description":"行唯一键字段。","descriptionEn":""},
  {"name":"loading","type":"boolean","required":false,"default":"false","description":"是否加载中。","descriptionEn":""},
  {"name":"emptyText","type":"string","required":false,"default":"","description":"空数据文案。","descriptionEn":""},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"尺寸。","descriptionEn":""},
]
const events = [
  {"name":"sort","type":"[key: string, direction: SortDirection]","required":true,"default":"","description":"排序变化。","descriptionEn":""},
]
const slots = [
  {"name":"empty","type":"() => unknown","required":true,"default":"","description":"空态内容。","descriptionEn":""},
]
</script>
