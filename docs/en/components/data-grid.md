---
title: UDataGrid Data Grid
---

# UDataGrid Data Grid

Data table with column configuration and sorting.

<p class="component-meta">Data Display · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/data/data-grid/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/data/data-grid/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"columns","type":"DataGridColumn[]","required":false,"default":"","description":"Column configuration.","descriptionEn":""},
  {"name":"rows","type":"DataGridRow[]","required":false,"default":"","description":"Rows.","descriptionEn":""},
  {"name":"rowKey","type":"string","required":false,"default":"","description":"Row key field.","descriptionEn":""},
  {"name":"loading","type":"boolean","required":false,"default":"false","description":"Whether loading.","descriptionEn":""},
  {"name":"emptyText","type":"string","required":false,"default":"","description":"Empty text.","descriptionEn":""},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"Size.","descriptionEn":""},
]
const events = [
  {"name":"sort","type":"[key: string, direction: SortDirection]","required":true,"default":"","description":"Emitted when sorting changes.","descriptionEn":""},
]
const slots = [
  {"name":"empty","type":"() => unknown","required":true,"default":"","description":"Empty state.","descriptionEn":""},
]
</script>
