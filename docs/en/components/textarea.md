---
title: UTextarea Textarea
---

# UTextarea Textarea

Multi-line text input with character count, resize direction and invalid state.

<p class="component-meta">Form · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/form/textarea/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/form/textarea/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"string","required":false,"default":"''","description":"Bound value.","descriptionEn":""},
  {"name":"rows","type":"number","required":false,"default":"4","description":"Initial row count.","descriptionEn":""},
  {"name":"placeholder","type":"string","required":false,"default":"","description":"Placeholder text.","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether interaction is disabled.","descriptionEn":""},
  {"name":"readonly","type":"boolean","required":false,"default":"false","description":"Read-only.","descriptionEn":""},
  {"name":"invalid","type":"boolean","required":false,"default":"false","description":"Invalid state.","descriptionEn":""},
  {"name":"resize","type":"'none' | 'vertical' | 'horizontal' | 'both'","required":false,"default":"'vertical'","description":"Resize direction.","descriptionEn":""},
  {"name":"maxlength","type":"number","required":false,"default":"","description":"Maximum character count with a live counter.","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"Native id.","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"Native name.","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: string]","required":true,"default":"","description":"Emitted when the content changes.","descriptionEn":""},
  {"name":"input","type":"[value: string]","required":true,"default":"","description":"Native input event.","descriptionEn":""},
  {"name":"change","type":"[value: string]","required":true,"default":"","description":"Emitted when the value is committed.","descriptionEn":""},
]
const slots = [

]
</script>
