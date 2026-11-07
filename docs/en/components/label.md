---
title: ULabel Label
---

# ULabel Label

Label for a form field.

<p class="component-meta">Form · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/form/label/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/form/label/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"text","type":"string","required":false,"default":"","description":"Label text.","descriptionEn":""},
  {"name":"htmlFor","type":"string","required":false,"default":"","description":"Associated control id.","descriptionEn":""},
  {"name":"required","type":"boolean","required":false,"default":"false","description":"Whether required.","descriptionEn":""},
  {"name":"size","type":"LabelSize","required":false,"default":"'md'","description":"Text size.","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Label content.","descriptionEn":""},
]
</script>
