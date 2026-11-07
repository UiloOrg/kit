---
title: UErrorState Error State
---

# UErrorState Error State

Shows an error message with a retry action.

<p class="component-meta">Feedback · Since 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## Examples

### Basic usage

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../../packages/feedback/error-state/examples/BasicDemo.en-US.vue'
import example1Source from '../../../packages/feedback/error-state/examples/BasicDemo.en-US.vue?raw'
import ExampleBlock from '../../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"title","type":"string","required":false,"default":"","description":"Title.","descriptionEn":""},
  {"name":"description","type":"string","required":false,"default":"","description":"Description.","descriptionEn":""},
  {"name":"retryText","type":"string","required":false,"default":"","description":"Retry label; empty hides the button.","descriptionEn":""},
  {"name":"size","type":"ErrorStateSize","required":false,"default":"'md'","description":"Size.","descriptionEn":""},
]
const events = [
  {"name":"retry","type":"[]","required":true,"default":"","description":"Emitted when retry is clicked.","descriptionEn":""},
]
const slots = [
  {"name":"action","type":"() => unknown","required":true,"default":"","description":"Custom actions.","descriptionEn":""},
]
</script>
