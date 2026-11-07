---
title: UTree 树
---

# UTree 树

层级数据的展开与选择。

<p class="component-meta">数据展示 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/data/tree/examples/BasicDemo.vue'
import example1Source from '../../packages/data/tree/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"nodes","type":"TreeNode[]","required":false,"default":"","description":"根节点。","descriptionEn":""},
  {"name":"expandedKeys","type":"string[]","required":false,"default":"","description":"展开的节点键。","descriptionEn":""},
  {"name":"selectedKey","type":"string","required":false,"default":"","description":"选中的节点键。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"可访问名称。","descriptionEn":""},
]
const events = [
  {"name":"update:expandedKeys","type":"[keys: string[]]","required":true,"default":"","description":"展开状态变化。","descriptionEn":""},
  {"name":"select","type":"[key: string]","required":true,"default":"","description":"选中节点。","descriptionEn":""},
]
const slots = [

]
</script>
