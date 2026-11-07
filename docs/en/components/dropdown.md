---
title: UDropdown Dropdown
---

# UDropdown Dropdown

Action menu expanded from a trigger.

<p class="component-meta">Overlay · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/overlay/dropdown/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/overlay/dropdown/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"appendTo","type":"OverlayTarget","required":false,"default":"","description":"Mount target; defaults to the global overlay container.","descriptionEn":""},
  {"name":"items","type":"DropdownItem[]","required":false,"default":"","description":"Menu items.","descriptionEn":""},
  {"name":"open","type":"boolean","required":false,"default":"false","description":"Whether open.","descriptionEn":""},
  {"name":"placement","type":"'bottom-start' | 'bottom-end'","required":false,"default":"'bottom-start'","description":"Alignment.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"Accessible name.","descriptionEn":""},
]
const events = [
  {"name":"update:open","type":"[open: boolean]","required":true,"default":"","description":"Emitted when open state changes.","descriptionEn":""},
  {"name":"select","type":"[key: string]","required":true,"default":"","description":"Emitted when an item is selected.","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Trigger element.","descriptionEn":""},
]
</script>
