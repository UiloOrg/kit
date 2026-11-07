---
title: UToolbar Toolbar
---

# UToolbar Toolbar

Horizontal bar that holds actions.

<p class="component-meta">Layout · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/layout/toolbar/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/layout/toolbar/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"label","type":"string","required":false,"default":"","description":"Accessible name.","descriptionEn":""},
  {"name":"sticky","type":"boolean","required":false,"default":"false","description":"Whether sticky.","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"start","type":"() => unknown","required":true,"default":"","description":"Leading content.","descriptionEn":""},
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Main content.","descriptionEn":""},
  {"name":"end","type":"() => unknown","required":true,"default":"","description":"Trailing content.","descriptionEn":""},
]
</script>
