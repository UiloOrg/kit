---
title: USelect Select
---

# USelect Select

Native select wrapper with placeholder, disabled options and sizes.

<p class="component-meta">Form · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/form/select/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/form/select/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"string | number","required":false,"default":"''","description":"Bound value.","descriptionEn":""},
  {"name":"options","type":"SelectOption[]","required":true,"default":"","description":"Option list.","descriptionEn":""},
  {"name":"size","type":"'sm' | 'md' | 'lg'","required":false,"default":"'md'","description":"Control height.","descriptionEn":""},
  {"name":"placeholder","type":"string","required":false,"default":"","description":"Placeholder option shown for an empty value.","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether interaction is disabled.","descriptionEn":""},
  {"name":"invalid","type":"boolean","required":false,"default":"false","description":"Invalid state.","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"Native id.","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"Native name.","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: string]","required":true,"default":"","description":"Emitted when the selected value changes.","descriptionEn":""},
  {"name":"change","type":"[value: string]","required":true,"default":"","description":"Native change event.","descriptionEn":""},
]
const slots = [

]
</script>
