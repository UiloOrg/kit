---
title: UProgress Progress
---

# UProgress Progress

Shows task completion progress.

<p class="component-meta">Feedback · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/feedback/progress/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/feedback/progress/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"value","type":"number","required":false,"default":"0","description":"Current value.","descriptionEn":""},
  {"name":"max","type":"number","required":false,"default":"100","description":"Maximum value.","descriptionEn":""},
  {"name":"size","type":"ProgressSize","required":false,"default":"'md'","description":"Size.","descriptionEn":""},
  {"name":"variant","type":"ProgressVariant","required":false,"default":"'primary'","description":"Semantic color.","descriptionEn":""},
  {"name":"showLabel","type":"boolean","required":false,"default":"false","description":"Whether to show percentage.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"Accessible name.","descriptionEn":""},
]
const events = [

]
const slots = [

]
</script>
