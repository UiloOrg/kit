---
title: UTree Tree
---

# UTree Tree

Expandable and selectable hierarchical data.

<p class="component-meta">Data Display · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/data/tree/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/data/tree/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"nodes","type":"TreeNode[]","required":false,"default":"","description":"Root nodes.","descriptionEn":""},
  {"name":"expandedKeys","type":"string[]","required":false,"default":"","description":"Expanded keys.","descriptionEn":""},
  {"name":"selectedKey","type":"string","required":false,"default":"","description":"Selected key.","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"Accessible name.","descriptionEn":""},
]
const events = [
  {"name":"update:expandedKeys","type":"[keys: string[]]","required":true,"default":"","description":"Emitted when expansion changes.","descriptionEn":""},
  {"name":"select","type":"[key: string]","required":true,"default":"","description":"Emitted when a node is selected.","descriptionEn":""},
]
const slots = [

]
</script>
