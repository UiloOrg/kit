---
title: USidebar 侧边栏
---

# USidebar 侧边栏

可折叠的侧边导航容器。

<p class="component-meta">导航 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/navigation/sidebar/examples/BasicDemo.vue'
import example1Source from '../../packages/navigation/sidebar/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"width","type":"string","required":false,"default":"'240px'","description":"展开宽度。","descriptionEn":""},
  {"name":"collapsed","type":"boolean","required":false,"default":"false","description":"是否折叠。","descriptionEn":""},
  {"name":"label","type":"string","required":false,"default":"","description":"可访问名称。","descriptionEn":""},
  {"name":"toggleLabel","type":"string","required":false,"default":"","description":"折叠按钮的可访问名称；为空时不显示按钮。","descriptionEn":""},
]
const events = [
  {"name":"update:collapsed","type":"[collapsed: boolean]","required":true,"default":"","description":"折叠状态变化。","descriptionEn":""},
]
const slots = [
  {"name":"header","type":"() => unknown","required":true,"default":"","description":"顶部内容。","descriptionEn":""},
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"主内容。","descriptionEn":""},
  {"name":"footer","type":"() => unknown","required":true,"default":"","description":"底部内容。","descriptionEn":""},
]
</script>
