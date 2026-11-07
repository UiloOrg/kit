---
title: UAlert Alert
---

# UAlert Alert

Page-level semantic notice with a dismissible lifecycle.

<p class="component-meta">Feedback · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/feedback/alert/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/feedback/alert/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"variant","type":"AlertVariant","required":false,"default":"'info'","description":"Semantic type.","descriptionEn":"Visual variant."},
  {"name":"title","type":"string","required":false,"default":"","description":"Title.","descriptionEn":"Title."},
  {"name":"closable","type":"boolean","required":false,"default":"false","description":"Whether the alert can be dismissed.","descriptionEn":"Whether the alert can be dismissed."},
  {"name":"closeLabel","type":"string","required":false,"default":"","description":"Accessible name for the close button.","descriptionEn":"Accessible name for the close button."},
]
const events = [
  {"name":"close","type":"[]","required":true,"default":"","description":"Emitted when the close button is clicked.","descriptionEn":"Emitted when the close button is clicked."},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Body content.","descriptionEn":"Body content."},
  {"name":"title","type":"() => unknown","required":true,"default":"","description":"Custom title.","descriptionEn":"Custom title."},
]
</script>
