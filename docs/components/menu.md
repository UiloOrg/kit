---
title: UMenu 菜单
---

# UMenu 菜单

纵向导航菜单。

<p class="component-meta">导航 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/navigation/menu/examples/BasicDemo.vue'
import example1Source from '../../packages/navigation/menu/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"items","type":"MenuItem[]","required":false,"default":"","description":"菜单项。","descriptionEn":""},
  {"name":"modelValue","type":"string","required":false,"default":"","description":"当前选中项。","descriptionEn":""},
  {"name":"orientation","type":"MenuOrientation","required":false,"default":"'vertical'","description":"排列方向。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"可访问名称。","descriptionEn":""},
]
const events = [
  {"name":"update:modelValue","type":"[key: string]","required":true,"default":"","description":"选中项变化。","descriptionEn":""},
  {"name":"select","type":"[key: string]","required":true,"default":"","description":"选中项变化后触发。","descriptionEn":""},
]
const slots = [

]
</script>
