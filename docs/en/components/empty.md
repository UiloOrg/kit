---
title: UEmpty Empty
---

# UEmpty Empty

Placeholder for empty lists or pages.

<p class="component-meta">Feedback · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/feedback/empty/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/feedback/empty/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"title","type":"string","required":false,"default":"''","description":"Title.","descriptionEn":""},
  {"name":"description","type":"string","required":false,"default":"","description":"Description.","descriptionEn":""},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"Size.","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"action","type":"() => unknown","required":true,"default":"","description":"Action area.","descriptionEn":""},
]
</script>
