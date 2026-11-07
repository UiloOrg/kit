---
title: UList List
---

# UList List

Vertically arranged content list.

<p class="component-meta">Data Display · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/data/list/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/data/list/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"items","type":"ListItem[]","required":false,"default":"","description":"List items.","descriptionEn":""},
  {"name":"bordered","type":"boolean","required":false,"default":"true","description":"Whether to show dividers.","descriptionEn":""},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"Size.","descriptionEn":""},
]
const events = [
  {"name":"select","type":"[key: string]","required":true,"default":"","description":"Emitted when an item is clicked.","descriptionEn":""},
]
const slots = [
  {"name":"item","type":"(props: { item: ListItem; index: number }) => unknown","required":true,"default":"","description":"Custom item rendering.","descriptionEn":""},
]
</script>
