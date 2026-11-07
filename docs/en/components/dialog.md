---
title: UDialog Dialog
---

# UDialog Dialog

Modal dialog with sizes, backdrop and Escape dismissal, focus management and header/footer slots.

<p class="component-meta">Overlay · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

### Function call

<ExampleBlock :source="example2Source">
  <Example2 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/overlay/dialog/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/overlay/dialog/examples/BasicDemo.en-US.vue?raw'
import Example2 from '../../../packages/overlay/dialog/examples/FunctionDemo.en-US.vue'
import example2Source from '../../../packages/overlay/dialog/examples/FunctionDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"appendTo","type":"OverlayTarget","required":false,"default":"","description":"Mount target; defaults to the global overlay container.","descriptionEn":""},
  {"name":"open","type":"boolean","required":true,"default":"","description":"Whether the dialog is open.","descriptionEn":"Whether the dialog is open."},
  {"name":"title","type":"string","required":false,"default":"","description":"Dialog title.","descriptionEn":"Dialog title."},
  {"name":"label","type":"string","required":false,"default":"","description":"Accessible name when no title is provided.","descriptionEn":"Accessible name when no title is provided."},
  {"name":"size","type":"'sm' | 'md' | 'lg'","required":false,"default":"'md'","description":"Panel width.","descriptionEn":"Panel width."},
  {"name":"closeOnBackdrop","type":"boolean","required":false,"default":"true","description":"Close when the backdrop is clicked.","descriptionEn":"Close when the backdrop is clicked."},
  {"name":"closeOnEscape","type":"boolean","required":false,"default":"true","description":"Close on Escape.","descriptionEn":"Close on Escape."},
]
const events = [
  {"name":"update:open","type":"[open: boolean]","required":true,"default":"","description":"Requested open state change.","descriptionEn":"Requested open state change."},
  {"name":"close","type":"[]","required":true,"default":"","description":"Emitted when the dialog closes.","descriptionEn":"Emitted when the dialog closes."},
]
const slots = [
  {"name":"header","type":"() => unknown","required":true,"default":"","description":"Custom header.","descriptionEn":"Custom header."},
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"Body content.","descriptionEn":"Body content."},
  {"name":"footer","type":"() => unknown","required":true,"default":"","description":"Footer actions.","descriptionEn":"Footer actions."},
]
</script>
