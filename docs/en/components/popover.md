---
title: UPopover Popover
---

# UPopover Popover

Floating panel triggered by click or hover.

<p class="component-meta">Overlay · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/overlay/popover/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/overlay/popover/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"appendTo","type":"OverlayTarget","required":false,"default":"","description":"Mount target; defaults to the global overlay container.","descriptionEn":""},
  {"name":"open","type":"boolean","required":false,"default":"false","description":"Whether visible.","descriptionEn":""},
  {"name":"placement","type":"Placement","required":false,"default":"'bottom'","description":"Placement.","descriptionEn":""},
  {"name":"trigger","type":"PopoverTrigger","required":false,"default":"'click'","description":"Trigger mode.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"Accessible name.","descriptionEn":""},
]
const events = [
  {"name":"update:open","type":"[open: boolean]","required":true,"default":"","description":"Emitted when visibility changes.","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Trigger element.","descriptionEn":""},
  {"name":"content","type":"() => unknown","required":true,"default":"","description":"Panel content.","descriptionEn":""},
]
</script>
