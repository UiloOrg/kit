---
title: UFormField Form field
---

# UFormField Form field

Container combining label, hint, error and control.

<p class="component-meta">Form · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/form/form-field/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/form/form-field/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"label","type":"string","required":false,"default":"","description":"Label text.","descriptionEn":""},
  {"name":"hint","type":"string","required":false,"default":"","description":"Helper text shown when there is no error.","descriptionEn":""},
  {"name":"error","type":"string","required":false,"default":"","description":"Error text, takes precedence over the hint.","descriptionEn":""},
  {"name":"required","type":"boolean","required":false,"default":"false","description":"Show a required marker.","descriptionEn":""},
  {"name":"htmlFor","type":"string","required":false,"default":"","description":"Id of the associated control.","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"Container id.","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Form control.","descriptionEn":""},
]
</script>
