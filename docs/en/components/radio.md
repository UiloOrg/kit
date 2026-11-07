---
title: URadio Radio
---

# URadio Radio

A single radio option.

<p class="component-meta">Form · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/form/radio/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/form/radio/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"string | number | boolean","required":false,"default":"","description":"Current value.","descriptionEn":""},
  {"name":"value","type":"string | number | boolean","required":true,"default":"","description":"Value of this option.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"Visible label.","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"Native name.","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether disabled.","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"Native id.","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: string | number | boolean]","required":true,"default":"","description":"Emitted when selected.","descriptionEn":""},
  {"name":"change","type":"[value: string | number | boolean]","required":true,"default":"","description":"Emitted after selection changes.","descriptionEn":""},
]
const slots = [

]
</script>
