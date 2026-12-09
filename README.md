<p align="center">
  <img src="./docs/public/brand/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
</p>

# @uilo/kit 前端能力套件

Uilo 前端能力套件的聚合入口，覆盖组件（components）、组合式函数（hooks）、浏览器工具（functions）与基础库（commons）。每个子库都是独立的 Git 仓与 npm 包（`@uilo/kit-*`），可单独安装，也可通过本包一次性引入。

- 组件分类：basic、form、feedback、layout、navigation、overlay、data
- 基础库：`@uilo/kit-tokens`（设计令牌）、`@uilo/kit-config`（默认值）、`@uilo/kit-overlay`（浮层运行时）
- 组合式函数：`@uilo/kit-use-id`、`@uilo/kit-use-controllable-state`
- 前端函数：`@uilo/kit-env`、`@uilo/kit-unit`（内联样式响应式单位）等

## 安装

```bash
pnpm add @uilo/kit
```

只用一个组件时按需安装对应子库：

```bash
pnpm add @uilo/kit-button
```

## 使用

聚合入口：

```ts
import { UButton, UInput } from '@uilo/kit';
import '@uilo/kit-button/style.css';
import '@uilo/kit-input/style.css';
```

按需引入：

```ts
import { UButton } from '@uilo/kit-button';
import '@uilo/kit-button/style.css';
```

```vue
<template>
  <UButton variant="primary">保存</UButton>
</template>
```

组件的属性、事件、插槽与示例见各子库 `README.md`，或运行 `pnpm docs:dev` 查看文档站。

## 组件测试报告

每个组件都有独立报告，同时覆盖 PC 桌面与移动端：

- [组件测试报告（文档站）](https://uiloorg.github.io/kit/zh-CN/reports/)
- 本地生成：`pnpm test:report`，报告数据写入 `docs/public/reports/data/`，文档站内页面自动生成
- 组件文档内可直接进入对应报告
