---
title: URadioGroup Radio Group
---

# URadioGroup Radio Group

A group of mutually exclusive radio options.

<p class="component-meta">Form · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/form/radio-group/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/form/radio-group/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"string | number","required":false,"default":"","description":"Current value.","descriptionEn":""},
  {"name":"options","type":"RadioOption[]","required":false,"default":"","description":"Option list.","descriptionEn":""},
  {"name":"direction","type":"'horizontal' | 'vertical'","required":false,"default":"'vertical'","description":"Layout direction.","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether disabled.","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"Native name.","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: string | number]","required":true,"default":"","description":"Emitted when selected.","descriptionEn":""},
  {"name":"change","type":"[value: string | number]","required":true,"default":"","description":"Emitted after selection changes.","descriptionEn":""},
]
const slots = [

]
</script>
