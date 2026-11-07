---
title: UBreadcrumb Breadcrumb
---

# UBreadcrumb Breadcrumb

Shows the hierarchy path to the current page.

<p class="component-meta">Navigation · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/navigation/breadcrumb/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/navigation/breadcrumb/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"items","type":"BreadcrumbItem[]","required":false,"default":"","description":"Path items.","descriptionEn":""},
  {"name":"separator","type":"string","required":false,"default":"'/'","description":"Separator.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"Accessible name.","descriptionEn":""},
]
const events = [
  {"name":"navigate","type":"[item: BreadcrumbItem, event: MouseEvent]","required":true,"default":"","description":"Emitted when an item is clicked.","descriptionEn":""},
]
const slots = [
  {"name":"item","type":"(props: { item: BreadcrumbItem; index: number; last: boolean }) => unknown","required":true,"default":"","description":"Custom item rendering.","descriptionEn":""},
]
</script>
