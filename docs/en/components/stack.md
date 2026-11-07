---
title: UStack Stack
---

# UStack Stack

Flex layout that arranges children in one direction.

<p class="component-meta">Layout · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/layout/stack/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/layout/stack/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"direction","type":"StackDirection","required":false,"default":"'column'","description":"Direction.","descriptionEn":""},
  {"name":"gap","type":"StackGap","required":false,"default":"'md'","description":"Gap.","descriptionEn":""},
  {"name":"align","type":"StackAlign","required":false,"default":"'stretch'","description":"Cross-axis alignment.","descriptionEn":""},
  {"name":"justify","type":"StackJustify","required":false,"default":"'start'","description":"Main-axis alignment.","descriptionEn":""},
  {"name":"wrap","type":"boolean","required":false,"default":"false","description":"Whether to wrap.","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Children.","descriptionEn":""},
]
</script>
