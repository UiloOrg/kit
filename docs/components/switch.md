---
title: USwitch 开关
---

# USwitch 开关

即时生效的布尔开关，具备 switch 无障碍语义。

<p class="component-meta">表单 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/form/switch/examples/BasicDemo.vue'
import example1Source from '../../packages/form/switch/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"modelValue","type":"boolean","required":false,"default":"false","description":"开关状态。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"可访问名称。","descriptionEn":""},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"开关尺寸。","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用。","descriptionEn":""},
  {"name":"id","type":"string","required":false,"default":"","description":"原生 id。","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[value: boolean]","required":true,"default":"","description":"状态变化。","descriptionEn":""},
  {"name":"change","type":"[value: boolean]","required":true,"default":"","description":"用户切换后的状态。","descriptionEn":""},
]
const slots = [

]
</script>
