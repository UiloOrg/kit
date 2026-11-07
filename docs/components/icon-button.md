---
title: UIconButton 图标按钮
---

# UIconButton 图标按钮

只有图标的按钮，必须提供可访问名称。

<p class="component-meta">基础 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/basic/icon-button/examples/BasicDemo.vue'
import example1Source from '../../packages/basic/icon-button/examples/BasicDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"label","type":"string","required":true,"default":"","description":"可访问名称，必须提供。","descriptionEn":""},
  {"name":"size","type":"IconButtonSize","required":false,"default":"'md'","description":"控件高度。","descriptionEn":""},
  {"name":"variant","type":"IconButtonVariant","required":false,"default":"'ghost'","description":"视觉层级。","descriptionEn":""},
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用。","descriptionEn":""},
  {"name":"loading","type":"boolean","required":false,"default":"false","description":"是否显示加载指示。","descriptionEn":""},
  {"name":"type","type":"'button' | 'submit'","required":false,"default":"'button'","description":"原生按钮类型。","descriptionEn":""},
]
const events = [
  {"name":"click","type":"[event: MouseEvent]","required":true,"default":"","description":"点击时触发；禁用或加载态下不触发。","descriptionEn":""},
]
const slots = [
  {"name":"icon","type":"() => unknown","required":true,"default":"","description":"图标内容。","descriptionEn":""},
]
</script>
