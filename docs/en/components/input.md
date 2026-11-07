---
title: UInput Input
---

# UInput Input

Single-line text input with sizes, invalid state, clearable and prefix/suffix slots.

<p class="component-meta">Form · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/form/input/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/form/input/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"string | number","required":false,"default":"''","description":"Bound value.","descriptionEn":""},
  {"name":"type","type":"'text' | 'password' | 'email' | 'search' | 'number' | 'url' | 'tel'","required":false,"default":"'text'","description":"Native input type.","descriptionEn":""},
  {"name":"size","type":"InputSize","required":false,"default":"'md'","description":"Control height.","descriptionEn":""},
  {"name":"placeholder","type":"string","required":false,"default":"","description":"Placeholder text.","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether interaction is disabled.","descriptionEn":""},
  {"name":"readonly","type":"boolean","required":false,"default":"false","description":"Read-only.","descriptionEn":""},
  {"name":"invalid","type":"boolean","required":false,"default":"false","description":"Invalid state, sets aria-invalid.","descriptionEn":""},
  {"name":"clearable","type":"boolean","required":false,"default":"false","description":"Show a clear button when there is a value.","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"Native id.","descriptionEn":""},
  {"name":"name","type":"string","required":false,"default":"","description":"Native name.","descriptionEn":""},
  {"name":"autocomplete","type":"string","required":false,"default":"","description":"Native autocomplete.","descriptionEn":""},
  {"name":"clearLabel","type":"string","required":false,"default":"","description":"Accessible name for the clear button.","descriptionEn":"Accessible name for the clear button."},
]
const events = [
  {"name":"update:modelValue","type":"[value: string]","required":true,"default":"","description":"Emitted when the value changes.","descriptionEn":""},
  {"name":"input","type":"[value: string]","required":true,"default":"","description":"Mirrors the native input event.","descriptionEn":""},
  {"name":"change","type":"[value: string]","required":true,"default":"","description":"Emitted on blur or commit.","descriptionEn":""},
  {"name":"clear","type":"[]","required":true,"default":"","description":"Emitted when the clear button is clicked.","descriptionEn":""},
  {"name":"focus","type":"[event: FocusEvent]","required":true,"default":"","description":"Emitted on focus.","descriptionEn":""},
  {"name":"blur","type":"[event: FocusEvent]","required":true,"default":"","description":"Emitted on blur.","descriptionEn":""},
]
const slots = [
  {"name":"prefix","type":"() => unknown","required":true,"default":"","description":"Leading content.","descriptionEn":""},
  {"name":"suffix","type":"() => unknown","required":true,"default":"","description":"Trailing content.","descriptionEn":""},
]
</script>
