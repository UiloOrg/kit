---
title: UTabs 标签页
---

# UTabs 标签页

在同级内容之间切换，支持受控、非受控、禁用项与面板插槽。

<p class="component-meta">布局 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/layout/tabs/examples/BasicDemo.vue'
import example1Source from '../../packages/layout/tabs/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"tabs","type":"TabItem[]","required":true,"default":"","description":"标签项。","descriptionEn":"Tab items."},
  {"name":"modelValue","type":"string","required":false,"default":"","description":"当前激活项的 key。","descriptionEn":"Key of the active tab."},
  {"name":"size","type":"'sm' | 'md'","required":false,"default":"'md'","description":"尺寸。","descriptionEn":"Control size."},
]
const events = [
  {"name":"update:modelValue","type":"[key: string]","required":true,"default":"","description":"激活项变化。","descriptionEn":"Emitted when the active tab changes."},
  {"name":"change","type":"[key: string]","required":true,"default":"","description":"激活项变化。","descriptionEn":"Emitted when the active tab changes."},
]
const slots = [
  {"name":"default","type":"(scope: { tab: TabItem }) => unknown","required":true,"default":"","description":"面板内容，scope 提供当前标签项。","descriptionEn":"Panel content with the active tab in scope."},
]
</script>
