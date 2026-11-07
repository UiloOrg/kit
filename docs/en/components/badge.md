---
title: UBadge Badge
---

# UBadge Badge

Status and category label with an optional dot.

<p class="component-meta">Basic · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/basic/badge/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/basic/badge/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"variant","type":"BadgeVariant","required":false,"default":"'neutral'","description":"Semantic type.","descriptionEn":""},
  {"name":"dot","type":"boolean","required":false,"default":"false","description":"Show only a status dot.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"Text content.","descriptionEn":""},
]
const events = [

]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Custom content.","descriptionEn":""},
]
</script>
