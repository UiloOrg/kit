---
title: UTooltip Tooltip
---

# UTooltip Tooltip

Short hint on hover or focus, teleported to the body and positioned against the trigger.

<p class="component-meta">Overlay · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/overlay/tooltip/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/overlay/tooltip/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"appendTo","type":"OverlayTarget","required":false,"default":"","description":"Mount target; defaults to the global overlay container.","descriptionEn":""},
  {"name":"content","type":"string","required":false,"default":"","description":"Tooltip text.","descriptionEn":"Tooltip text."},
  {"name":"placement","type":"'top' | 'bottom'","required":false,"default":"'top'","description":"Preferred placement.","descriptionEn":"Preferred placement."},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether the tooltip is disabled.","descriptionEn":"Whether the tooltip is disabled."},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Trigger element.","descriptionEn":"Trigger element."},
  {"name":"content","type":"() => unknown","required":true,"default":"","description":"Custom tooltip content.","descriptionEn":"Custom tooltip content."},
]
</script>
