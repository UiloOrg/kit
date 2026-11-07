---
title: UMenu Menu
---

# UMenu Menu

Vertical navigation menu.

<p class="component-meta">Navigation · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/navigation/menu/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/navigation/menu/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"items","type":"MenuItem[]","required":false,"default":"","description":"Menu items.","descriptionEn":""},
  {"name":"modelValue","type":"string","required":false,"default":"","description":"Active key.","descriptionEn":""},
  {"name":"orientation","type":"MenuOrientation","required":false,"default":"'vertical'","description":"Orientation.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"Accessible name.","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[key: string]","required":true,"default":"","description":"Emitted when the active item changes.","descriptionEn":""},
  {"name":"select","type":"[key: string]","required":true,"default":"","description":"Emitted after selection changes.","descriptionEn":""},
]
const slots = [

]
</script>
