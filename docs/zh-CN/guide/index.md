# 指南

Uilo Kit 是面向桌面端的 Vue 3 组件库：中性表面、紧凑密度、单一强调色，所有视觉由 `--uilo-*` token 驱动。

## 为什么使用 Uilo Kit

- **桌面密度** — 13px 正文与 28/32/36px 控件，适配高密度工作流。
- **Token 驱动** — 颜色、间距、圆角与阴影统一为 CSS 变量。
- **独立组件包** — 按需安装单个组件，或使用聚合包。
- **默认可访问** — 焦点可见、键盘可达、语义 ARIA。
- **内置文案国际化** — 组件内置文案随语言包切换。
- **浅色与深色** — 一套 token、两种主题，不写重复样式。

## 包生态

| 分组       | 内容                           |
| ---------- | ------------------------------ |
| 组件       | 7 个分类、66 个组件包          |
| 组合式函数 | 异步动作、受控状态、唯一 id    |
| 前端函数   | 剪贴板、画布、环境、定位、脚本 |
| 基础能力   | tokens、config、style、overlay |

## 环境要求

- Vue 3.5+
- TypeScript 5.7+（可选）
- 最新 Chromium / WebKit
- 支持 SSR 与 Electron 渲染进程

## 从这里开始

1. [安装](/zh-CN/guide/installation)聚合包或单个组件。
2. [快速开始](/zh-CN/guide/getting-started)用几行代码跑起一个界面。
3. [框架集成](/zh-CN/guide/integrations) Vite、Nuxt、Electron、SSR。
4. 浏览[组件总览](/zh-CN/components/)，打开[演练场](/zh-CN/playground)。

## 基础

- [设计原则](/zh-CN/guide/design)
- [Design tokens](/zh-CN/guide/tokens)
- [主题定制](/zh-CN/guide/theme)
- [暗黑模式](/zh-CN/guide/dark-mode)
- [布局与密度](/zh-CN/guide/layout)
- [图标与排版](/zh-CN/guide/icons-typography)

## 进阶

- [全局配置](/zh-CN/guide/config)
- [国际化](/zh-CN/guide/i18n)
- [可访问性](/zh-CN/guide/accessibility)
- [组件组合](/zh-CN/guide/composition)
- [按需与自动导入](/zh-CN/guide/auto-import)
- [版本与兼容](/zh-CN/guide/versioning)
