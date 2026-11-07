---
title: UTabs Tabs
---

# UTabs Tabs

Switch between peer panels with controlled and uncontrolled modes, disabled items and a panel slot.

<p class="component-meta">Layout · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/layout/tabs/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/layout/tabs/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"tabs","type":"TabItem[]","required":true,"default":"","description":"Tab items.","descriptionEn":"Tab items."},
  {"name":"modelValue","type":"string","required":false,"default":"","description":"Key of the active tab.","descriptionEn":"Key of the active tab."},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"Control size.","descriptionEn":"Control size."},
]
const events = [
  {"name":"update:modelValue","type":"[key: string]","required":true,"default":"","description":"Emitted when the active tab changes.","descriptionEn":"Emitted when the active tab changes."},
  {"name":"change","type":"[key: string]","required":true,"default":"","description":"Emitted when the active tab changes.","descriptionEn":"Emitted when the active tab changes."},
]
const slots = [
  {"name":"default","type":"(scope: { tab: TabItem }) => unknown","required":true,"default":"","description":"Panel content with the active tab in scope.","descriptionEn":"Panel content with the active tab in scope."},
]
</script>
