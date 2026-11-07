---
title: UPagination Pagination
---

# UPagination Pagination

Page navigation with total count, page size, controlled page, ellipsis and disabled state.

<p class="component-meta">Navigation · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/navigation/pagination/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/navigation/pagination/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"total","type":"number","required":true,"default":"","description":"Total number of items.","descriptionEn":"Total number of items."},
  {"name":"pageSize","type":"number","required":false,"default":"10","description":"Items per page.","descriptionEn":"Items per page."},
  {"name":"modelValue","type":"number","required":false,"default":"","description":"Current page, starting at 1.","descriptionEn":"Current page, starting at 1."},
  {"name":"siblingCount","type":"number","required":false,"default":"1","description":"Page buttons shown on each side of the current page.","descriptionEn":"Page buttons shown on each side of the current page."},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether pagination is disabled.","descriptionEn":"Whether pagination is disabled."},
  {"name":"label","type":"string","required":false,"default":"","description":"Accessible name for the navigation landmark.","descriptionEn":"Accessible name for the navigation landmark."},
  {"name":"prevLabel","type":"string","required":false,"default":"'Previous page'","description":"Accessible name for the previous button.","descriptionEn":"Accessible name for the previous button."},
  {"name":"nextLabel","type":"string","required":false,"default":"'Next page'","description":"Accessible name for the next button.","descriptionEn":"Accessible name for the next button."},
]
const events = [
  {"name":"update:modelValue","type":"[page: number]","required":true,"default":"","description":"Emitted when the page changes.","descriptionEn":"Emitted when the page changes."},
  {"name":"change","type":"[page: number]","required":true,"default":"","description":"Emitted when the page changes.","descriptionEn":"Emitted when the page changes."},
]
const slots = [
  {"name":"prev","type":"() => unknown","required":true,"default":"","description":"Previous button content.","descriptionEn":"Previous button content."},
  {"name":"next","type":"() => unknown","required":true,"default":"","description":"Next button content.","descriptionEn":"Next button content."},
]
</script>
