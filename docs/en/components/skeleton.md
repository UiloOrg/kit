---
title: USkeleton Skeleton
---

# USkeleton Skeleton

Placeholder skeleton while loading.

<p class="component-meta">Feedback · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/feedback/skeleton/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/feedback/skeleton/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"rows","type":"number","required":false,"default":"3","description":"Row count.","descriptionEn":""},
  {"name":"animated","type":"boolean","required":false,"default":"true","description":"Whether shimmering.","descriptionEn":""},
  {"name":"width","type":"string","required":false,"default":"'100%'","description":"Row width.","descriptionEn":""},
  {"name":"height","type":"string","required":false,"default":"'12px'","description":"Row height.","descriptionEn":""},
]
const events = [

]
const slots = [

]
</script>
