---
title: UButton 按钮
---

# UButton 按钮

触发动作的基础控件，支持变体、尺寸、加载态与块级布局。

<p class="component-meta">基础 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

### 尺寸与状态

<ExampleBlock :source="example2Source">
  <Example2 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/basic/button/examples/BasicDemo.vue'
import example1Source from '../../packages/basic/button/examples/BasicDemo.vue?raw'
import Example2 from '../../packages/basic/button/examples/SizesDemo.vue'
import example2Source from '../../packages/basic/button/examples/SizesDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"disabled","type":"boolean","required":false,"default":"false","description":"是否禁用交互。","descriptionEn":""},
  {"name":"loading","type":"boolean","required":false,"default":"false","description":"展示加载指示并阻止重复点击。","descriptionEn":""},
  {"name":"block","type":"boolean","required":false,"default":"false","description":"是否占满父容器宽度，窄屏表单常用。","descriptionEn":""},
  {"name":"type","type":"'button' | 'submit'","required":false,"default":"'button'","description":"原生按钮类型。","descriptionEn":""},
  {"name":"variant","type":"ButtonVariant","required":false,"default":"'secondary'","description":"视觉层级。","descriptionEn":""},
  {"name":"size","type":"ButtonSize","required":false,"default":"'md'","description":"控件高度。","descriptionEn":""},
]
const events = [
  {"name":"click","type":"[event: MouseEvent]","required":true,"default":"","description":"点击时触发；禁用或加载态下不触发。","descriptionEn":""},
]
const slots = [
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"按钮文本。","descriptionEn":""},
  {"name":"icon","type":"() => unknown","required":true,"default":"","description":"左侧图标。","descriptionEn":""},
  {"name":"icon-right","type":"() => unknown","required":true,"default":"","description":"右侧图标。","descriptionEn":""},
]
</script>
