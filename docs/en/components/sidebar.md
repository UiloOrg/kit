---
title: USidebar Sidebar
---

# USidebar Sidebar

Collapsible side navigation container.

<p class="component-meta">Navigation · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/navigation/sidebar/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/navigation/sidebar/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"width","type":"string","required":false,"default":"'240px'","description":"Expanded width.","descriptionEn":""},
  {"name":"collapsed","type":"boolean","required":false,"default":"false","description":"Whether collapsed.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"Accessible name.","descriptionEn":""},
  {"name":"toggleLabel","type":"string","required":false,"default":"","description":"Accessible toggle label; empty hides the button.","descriptionEn":""},
]
const events = [
  {"name":"update:collapsed","type":"[collapsed: boolean]","required":true,"default":"","description":"Emitted when collapsed changes.","descriptionEn":""},
]
const slots = [
  {"name":"header","type":"() => unknown","required":true,"default":"","description":"Header content.","descriptionEn":""},
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Main content.","descriptionEn":""},
  {"name":"footer","type":"() => unknown","required":true,"default":"","description":"Footer content.","descriptionEn":""},
]
</script>
