---
title: UCheckbox Checkbox
---

# UCheckbox Checkbox

Boolean selection control with indeterminate, label slot and disabled state.

<p class="component-meta">Form · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/form/checkbox/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/form/checkbox/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"boolean","required":false,"default":"false","description":"Checked state.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"Label text.","descriptionEn":""},
  {"name":"indeterminate","type":"boolean","required":false,"default":"false","description":"Indeterminate state.","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether interaction is disabled.","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"Native id.","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"Native name.","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: boolean]","required":true,"default":"","description":"Emitted when the checked state changes.","descriptionEn":""},
  {"name":"change","type":"[value: boolean]","required":true,"default":"","description":"State after user interaction.","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Custom label content.","descriptionEn":""},
]
</script>
