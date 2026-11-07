---
title: UGrid Grid
---

# UGrid Grid

Responsive grid container with equal columns.

<p class="component-meta">Layout · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/layout/grid/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/layout/grid/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"columns","type":"number","required":false,"default":"2","description":"Fixed column count.","descriptionEn":""},
  {"name":"gap","type":"GridGap","required":false,"default":"'md'","description":"Gap.","descriptionEn":""},
  {"name":"minItemWidth","type":"string","required":false,"default":"","description":"Minimum item width; enables auto-fit.","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Children.","descriptionEn":""},
]
</script>
