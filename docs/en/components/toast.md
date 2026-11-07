---
title: UToast Toast
---

# UToast Toast

Briefly shows the result of an action.

<p class="component-meta">Feedback · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/feedback/toast/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/feedback/toast/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"appendTo","type":"OverlayTarget","required":false,"default":"","description":"Mount target; defaults to the global overlay container.","descriptionEn":""},
  {"name":"open","type":"boolean","required":false,"default":"false","description":"Whether visible.","descriptionEn":""},
  {"name":"message","type":"string","required":false,"default":"","description":"Message.","descriptionEn":""},
  {"name":"type","type":"ToastType","required":false,"default":"'info'","description":"Semantic type.","descriptionEn":""},
  {"name":"duration","type":"number","required":false,"default":"3000","description":"Auto close delay in ms; 0 disables.","descriptionEn":""},
  {"name":"closable","type":"boolean","required":false,"default":"false","description":"Whether closable.","descriptionEn":""},
  {"name":"closeLabel","type":"string","required":false,"default":"","description":"Accessible close label.","descriptionEn":""},
]
const events = [
  {"name":"update:open","type":"[open: boolean]","required":true,"default":"","description":"Emitted when visibility changes.","descriptionEn":""},
  {"name":"close","type":"[]","required":true,"default":"","description":"Emitted on close.","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Custom content.","descriptionEn":""},
]
</script>
