---
title: UButton Button
---

# UButton Button

Base action control with variants, sizes, loading and block layout.

<p class="component-meta">Basic · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

### Sizes and states

<ExampleBlock :source="example2Source">
  <Example2 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/basic/button/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/basic/button/examples/BasicDemo.en-US.vue?raw'
import Example2 from '../../../packages/basic/button/examples/SizesDemo.en-US.vue'
import example2Source from '../../../packages/basic/button/examples/SizesDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"Whether interaction is disabled.","descriptionEn":""},
  {"name":"loading","type":"boolean","required":false,"default":"false","description":"Show a loading indicator and prevent duplicate clicks.","descriptionEn":""},
  {"name":"block","type":"boolean","required":false,"default":"false","description":"Fill the parent width, useful on narrow forms.","descriptionEn":""},
  {"name":"type","type":"'button' | 'submit'","required":false,"default":"'button'","description":"Native button type.","descriptionEn":""},
  {"name":"variant","type":"ButtonVariant","required":false,"default":"'secondary'","description":"Visual hierarchy.","descriptionEn":""},
  {"name":"size","type":"ButtonSize","required":false,"default":"'md'","description":"Control height.","descriptionEn":""},
]
const events = [
  {"name":"click","type":"[event: MouseEvent]","required":true,"default":"","description":"Emitted on click; disabled or loading states do not emit.","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Button label.","descriptionEn":""},
  {"name":"icon","type":"() => unknown","required":true,"default":"","description":"Leading icon.","descriptionEn":""},
  {"name":"icon-right","type":"() => unknown","required":true,"default":"","description":"Trailing icon.","descriptionEn":""},
]
</script>
