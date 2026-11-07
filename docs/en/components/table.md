---
title: UTable Table
---

# UTable Table

Lightweight data table with column widths, alignment, truncation, striping, loading and empty states.

<p class="component-meta">Data Display · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/data/table/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/data/table/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"columns","type":"TableColumn[]","required":true,"default":"","description":"Column definitions.","descriptionEn":"Column definitions."},
  {"name":"rows","type":"TableRow[]","required":true,"default":"","description":"Row data.","descriptionEn":"Row data."},
  {"name":"rowKey","type":"string","required":false,"default":"","description":"Row key field; falls back to the row index.","descriptionEn":"Row key field; falls back to the row index."},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"Control size.","descriptionEn":"Control size."},
  {"name":"striped","type":"boolean","required":false,"default":"false","description":"Alternate row background.","descriptionEn":"Alternate row background."},
  {"name":"bordered","type":"boolean","required":false,"default":"false","description":"Show outer borders.","descriptionEn":"Show outer borders."},
  {"name":"loading","type":"boolean","required":false,"default":"false","description":"Whether data is loading.","descriptionEn":"Whether data is loading."},
  {"name":"emptyText","type":"string","required":false,"default":"","description":"Text shown when there are no rows.","descriptionEn":"Text shown when there are no rows."},
]
const events = [

]
const slots = [
  {"name":"cell","type":"(scope: { row: TableRow; column: TableColumn; value: unknown; index: number }) => unknown","required":true,"default":"","description":"Custom cell with row, column, value and index scope.","descriptionEn":"Custom cell with row, column, value and index scope."},
  {"name":"empty","type":"() => unknown","required":true,"default":"","description":"Custom empty state.","descriptionEn":"Custom empty state."},
]
</script>
