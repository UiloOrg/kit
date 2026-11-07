---
title: UCard Card
---

# UCard Card

Content container with header, actions, body and footer slots.

<p class="component-meta">Layout · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/layout/card/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/layout/card/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"title","type":"string","required":false,"default":"","description":"Title.","descriptionEn":""},
  {"name":"subtitle","type":"string","required":false,"default":"","description":"Subtitle.","descriptionEn":""},
  {"name":"variant","type":"'outlined' | 'plain' | 'raised'","required":false,"default":"'outlined'","description":"Visual variant.","descriptionEn":""},
  {"name":"padding","type":"'none' | 'sm' | 'md' | 'lg'","required":false,"default":"'md'","description":"Inner padding.","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"header","type":"() => unknown","required":true,"default":"","description":"Custom header.","descriptionEn":""},
  {"name":"extra","type":"() => unknown","required":true,"default":"","description":"Header actions.","descriptionEn":""},
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Body content.","descriptionEn":""},
  {"name":"footer","type":"() => unknown","required":true,"default":"","description":"Footer actions.","descriptionEn":""},
]
</script>
