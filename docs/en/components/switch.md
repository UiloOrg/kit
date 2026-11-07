---
title: USwitch Switch
---

# USwitch Switch

Immediate boolean switch with switch semantics.

<p class="component-meta">Form · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/form/switch/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/form/switch/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"boolean","required":false,"default":"false","description":"Switch state.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"Accessible name.","descriptionEn":""},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"Switch size.","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether interaction is disabled.","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"Native id.","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: boolean]","required":true,"default":"","description":"Emitted when the state changes.","descriptionEn":""},
  {"name":"change","type":"[value: boolean]","required":true,"default":"","description":"State after the user toggles it.","descriptionEn":""},
]
const slots = [

]
</script>
