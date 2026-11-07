---
title: USlider Slider
---

# USlider Slider

Select a value along a continuous range.

<p class="component-meta">Form · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/form/slider/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/form/slider/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"number","required":false,"default":"","description":"Current value.","descriptionEn":""},
  {"name":"min","type":"number","required":false,"default":"0","description":"Minimum value.","descriptionEn":""},
  {"name":"max","type":"number","required":false,"default":"100","description":"Maximum value.","descriptionEn":""},
  {"name":"step","type":"number","required":false,"default":"1","description":"Step size.","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether disabled.","descriptionEn":""},
  {"name":"showValue","type":"boolean","required":false,"default":"true","description":"Whether to show current value.","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"Native id.","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: number]","required":true,"default":"","description":"Emitted when value changes.","descriptionEn":""},
  {"name":"change","type":"[value: number]","required":true,"default":"","description":"Emitted after value changes.","descriptionEn":""},
]
const slots = [

]
</script>
