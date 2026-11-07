---
title: UDropdown 下拉菜单
---

# UDropdown 下拉菜单

触发器展开的操作菜单。

<p class="component-meta">浮层 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/overlay/dropdown/examples/BasicDemo.vue'
import example1Source from '../../packages/overlay/dropdown/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"appendTo","type":"OverlayTarget","required":false,"default":"","description":"挂载位置；默认使用全局 overlay 容器。","descriptionEn":""},
  {"name":"items","type":"DropdownItem[]","required":false,"default":"","description":"菜单项。","descriptionEn":""},
  {"name":"open","type":"boolean","required":false,"default":"false","description":"是否展开。","descriptionEn":""},
  {"name":"placement","type":"'bottom-start' | 'bottom-end'","required":false,"default":"'bottom-start'","description":"对齐方式。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"可访问名称。","descriptionEn":""},
]
const events = [
  {"name":"update:open","type":"[open: boolean]","required":true,"default":"","description":"展开状态变化。","descriptionEn":""},
  {"name":"select","type":"[key: string]","required":true,"default":"","description":"选中项。","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"触发元素。","descriptionEn":""},
]
</script>
