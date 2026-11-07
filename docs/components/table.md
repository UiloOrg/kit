---
title: UTable 数据表格
---

# UTable 数据表格

轻量数据表格，支持列宽、对齐、省略、斑马纹、加载与空状态。

<p class="component-meta">数据展示 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/data/table/examples/BasicDemo.vue'
import example1Source from '../../packages/data/table/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"columns","type":"TableColumn[]","required":true,"default":"","description":"列定义。","descriptionEn":"Column definitions."},
  {"name":"rows","type":"TableRow[]","required":true,"default":"","description":"行数据。","descriptionEn":"Row data."},
  {"name":"rowKey","type":"string","required":false,"default":"","description":"行唯一字段，未设置时使用索引。","descriptionEn":"Row key field; falls back to the row index."},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"尺寸。","descriptionEn":"Control size."},
  {"name":"striped","type":"boolean","required":false,"default":"false","description":"斑马纹。","descriptionEn":"Alternate row background."},
  {"name":"bordered","type":"boolean","required":false,"default":"false","description":"显示外边框。","descriptionEn":"Show outer borders."},
  {"name":"loading","type":"boolean","required":false,"default":"false","description":"加载中。","descriptionEn":"Whether data is loading."},
  {"name":"emptyText","type":"string","required":false,"default":"","description":"空数据文案。","descriptionEn":"Text shown when there are no rows."},
]
const events = [

]
const slots = [
  {"name":"cell","type":"(scope: { row: TableRow; column: TableColumn; value: unknown; index: number }) => unknown","required":true,"default":"","description":"自定义单元格，scope 提供行、列、值与索引。","descriptionEn":"Custom cell with row, column, value and index scope."},
  {"name":"empty","type":"() => unknown","required":true,"default":"","description":"自定义空状态。","descriptionEn":"Custom empty state."},
]
</script>
