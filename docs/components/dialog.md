---
title: UDialog 对话框
---

# UDialog 对话框

模态对话框，支持尺寸、遮罩与 Esc 关闭、焦点管理以及头/脚插槽。

<p class="component-meta">浮层 · 起始版本 0.1.0</p>

<PropsTable :props="props" :events="events" :slots="slots" />

## 示例

### 基础用法

<ExampleBlock :source="example1Source">
  <Example1 />
</ExampleBlock>

### 函数调用

<ExampleBlock :source="example2Source">
  <Example2 />
</ExampleBlock>

<script setup>
import Example1 from '../../packages/overlay/dialog/examples/BasicDemo.vue'
import example1Source from '../../packages/overlay/dialog/examples/BasicDemo.vue?raw'
import Example2 from '../../packages/overlay/dialog/examples/FunctionDemo.vue'
import example2Source from '../../packages/overlay/dialog/examples/FunctionDemo.vue?raw'
import ExampleBlock from '../.vitepress/components/ExampleBlock.vue'
import PropsTable from '../.vitepress/components/PropsTable.vue'

const props = [
  {"name":"appendTo","type":"OverlayTarget","required":false,"default":"","description":"挂载位置；默认使用全局 overlay 容器。","descriptionEn":""},
  {"name":"open","type":"boolean","required":true,"default":"","description":"是否打开。","descriptionEn":"Whether the dialog is open."},
  {"name":"title","type":"string","required":false,"default":"","description":"标题。","descriptionEn":"Dialog title."},
  {"name":"label","type":"string","required":false,"default":"","description":"无标题时的无障碍名称。","descriptionEn":"Accessible name when no title is provided."},
  {"name":"size","type":"'sm' | 'md' | 'lg'","required":false,"default":"'md'","description":"尺寸。","descriptionEn":"Panel width."},
  {"name":"closeOnBackdrop","type":"boolean","required":false,"default":"true","description":"点击遮罩关闭。","descriptionEn":"Close when the backdrop is clicked."},
  {"name":"closeOnEscape","type":"boolean","required":false,"default":"true","description":"按 Esc 关闭。","descriptionEn":"Close on Escape."},
]
const events = [
  {"name":"update:open","type":"[open: boolean]","required":true,"default":"","description":"请求切换打开状态。","descriptionEn":"Requested open state change."},
  {"name":"close","type":"[]","required":true,"default":"","description":"关闭。","descriptionEn":"Emitted when the dialog closes."},
]
const slots = [
  {"name":"header","type":"() => unknown","required":true,"default":"","description":"头部自定义内容。","descriptionEn":"Custom header."},
  {"name":"default","type":"() => unknown","required":true,"default":"","description":"主体内容。","descriptionEn":"Body content."},
  {"name":"footer","type":"() => unknown","required":true,"default":"","description":"底部操作。","descriptionEn":"Footer actions."},
]
</script>
