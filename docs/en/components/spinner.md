---
title: USpinner Spinner
---

# USpinner Spinner

Indeterminate loading indicator.

<p class="component-meta">Feedback · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/feedback/spinner/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/feedback/spinner/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"size","type":"'sm' | 'md' | 'lg'","required":false,"default":"'md'","description":"Size.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"''","description":"Accessible label.","descriptionEn":""},
]
const events = [

]
const slots = [

]
</script>
