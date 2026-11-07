---
title: UIconButton Icon Button
---

# UIconButton Icon Button

Icon-only button with a required accessible name.

<p class="component-meta">Basic · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/basic/icon-button/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/basic/icon-button/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"label","type":"string","required":true,"default":"","description":"Accessible name.","descriptionEn":""},
  {"name":"size","type":"IconButtonSize","required":false,"default":"'md'","description":"Control height.","descriptionEn":""},
  {"name":"variant","type":"IconButtonVariant","required":false,"default":"'ghost'","description":"Visual hierarchy.","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether disabled.","descriptionEn":""},
  {"name":"loading","type":"boolean","required":false,"default":"false","description":"Whether loading.","descriptionEn":""},
  {"name":"type","type":"'button' | 'submit'","required":false,"default":"'button'","description":"Native button type.","descriptionEn":""},
]
const events = [
  {"name":"click","type":"[event: MouseEvent]","required":true,"default":"","description":"Emitted on click.","descriptionEn":""},
]
const slots = [
  {"name":"icon","type":"() => unknown","required":true,"default":"","description":"Icon content.","descriptionEn":""},
]
</script>
