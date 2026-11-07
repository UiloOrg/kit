---
title: ULink Link
---

# ULink Link

Text link for internal and external navigation.

<p class="component-meta">Basic · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/basic/link/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/basic/link/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"href","type":"string","required":false,"default":"","description":"Destination.","descriptionEn":""},
  {"name":"target","type":"'_self' | '_blank'","required":false,"default":"'_self'","description":"Open target.","descriptionEn":""},
  {"name":"variant","type":"LinkVariant","required":false,"default":"'primary'","description":"Visual hierarchy.","descriptionEn":""},
  {"name":"underline","type":"boolean","required":false,"default":"false","description":"Whether underlined.","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether disabled.","descriptionEn":""},
]
const events = [
  {"name":"click","type":"[event: MouseEvent]","required":true,"default":"","description":"Emitted on click.","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Link text.","descriptionEn":""},
]
</script>
