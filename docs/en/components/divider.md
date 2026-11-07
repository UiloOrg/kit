---
title: UDivider Divider
---

# UDivider Divider

Separates content areas.

<p class="component-meta">Layout · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/layout/divider/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/layout/divider/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"orientation","type":"DividerOrientation","required":false,"default":"'horizontal'","description":"Orientation.","descriptionEn":""},
  {"name":"text","type":"string","required":false,"default":"","description":"Center text.","descriptionEn":""},
  {"name":"dashed","type":"boolean","required":false,"default":"false","description":"Whether dashed.","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Custom center content.","descriptionEn":""},
]
</script>
