# 指南

Uilo Kit 是面向 Vue 3 的前端能力套件，而不只是一组组件。它包含 UI 组件、组合式函数、浏览器函数与基础库，且每个能力都是独立的 npm 包。

真正的差异在组件之下：响应式能感知输入方式，路由不让组件绑定 vue-router，命令式调用与声明式能力一致，复合组件可深度定制，Design Tokens 分层，全局默认值覆盖 props、events 与 slots。

## 为什么选择 Uilo Kit

### 六项改变开发方式的差异化能力

| 能力                            | 你得到什么                                                                                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 响应式深入到交互层              | 容器查询 + 指针能力判定；布局用 px、字号用 rem，触屏自动切换到合适的交互表面。见[布局与密度](/guide/layout)。                                     |
| 路由无关的 Location             | 由策略与插件构成的 `Location` 抽象，组件永不依赖 vue-router；外链统一走注入的 `openExternal`。见 [kit-navigation](/components/kit-navigation)。   |
| 命令式调用具备全能力            | `openDialog` / `openImperative` 支持 props、events、slots 与离场动画，函数式调用与声明式组件能力一致。见 [kit-overlay](/components/kit-overlay)。 |
| 复合组件可深度定制              | 一套 `subComponents` 契约按固定优先级透传 props/events/slots，并配套模板插槽与暴露的 ref。见[组件组合](/guide/composition)。                      |
| 三层 Design Tokens              | Primitive → Semantic → Component，OKLCH 色阶，支持运行时逐键覆盖与作用域主题。见 [Design tokens](/guide/tokens) 与[主题定制](/guide/theme)。      |
| 全局默认覆盖 props/events/slots | `componentsDefault` 同时覆盖三者；Provider 递归合并作用域，卸载后自动回退。见[全局配置](/guide/config)。                                          |

### 不必自己重建的工程能力

- **一库一仓一包** —— 单个组件独立安装、独立版本、独立测试与 CI；聚合入口 `@uilo/kit` 只做 re-export。
- **默认可访问** —— APG 键盘与焦点模式、ARIA 语义、焦点陷阱与减少动效。见[可访问性](/guide/accessibility)。
- **内置文案国际化** —— 关闭、清空、分页与空态跟随同一语言包。见[国际化](/guide/i18n)。
- **样式不污染宿主** —— 默认样式作用域只作用于 Uilo 组件，不改动宿主应用的 reset。见[导入与样式](/guide/usage)。
- **SSR 与 Electron 就绪** —— 浏览器守卫、延后副作用、按环境解析浮层挂载点。见[框架集成](/guide/integrations)。
- **有测试、有文档** —— 真实浏览器 E2E、移动端审计、组件报告，以及由同一份源码生成的文档站。

## 一眼看懂

```ts
import { createUiloConfig } from '@uilo/kit-config';
import { openDialog } from '@uilo/kit-dialog';

const config = createUiloConfig({
  theme: 'dark',
  componentsDefault: {
    UButton: { props: { size: 'sm' } },
    UInput: { slots: { default: () => '搜索' } },
  },
});

openDialog({
  message: '已保存',
  events: { confirm: () => console.log('confirmed') },
});
```

声明式与函数式调用共享同一套 props、events 与 slots。主题、密度与组件默认值只需设置一次，下方所有作用域自动继承。

## 包生态

| 分组       | 内容                                               |
| ---------- | -------------------------------------------------- |
| 组件       | 按分类组织的组件包，见[组件总览](/components/)     |
| 组合式函数 | 异步动作、受控状态与稳定 id                        |
| 前端函数   | 剪贴板、画布、环境、国际化、定位、浮层、脚本与单位 |
| 基础能力   | tokens、style、config 与复合组件透传               |

## 环境要求

- Vue 3.5+
- TypeScript 5.7+（可选）
- 最新 Chromium / WebKit
- 支持 SSR 与 Electron 渲染进程

## 从这里开始

1. [安装](/guide/installation)聚合包或单个组件。
2. [快速开始](/guide/getting-started)用几行代码跑起一个界面。
3. [框架集成](/guide/integrations) Vite、Nuxt、Electron、SSR。
4. 为编码代理安装 [AI 组件库 Skill](/guide/agent-skill)（`npx skills sync`），或让代理读取站点 `llms.txt`。
5. 浏览[组件总览](/components/)，打开[演练场](/playground)。

## 基础

- [设计原则](/guide/design)
- [Design tokens](/guide/tokens)
- [主题定制](/guide/theme)
- [暗黑模式](/guide/dark-mode)
- [布局与密度](/guide/layout)
- [图标与排版](/guide/icons-typography)

## 进阶

- [全局配置](/guide/config)
- [国际化](/guide/i18n)
- [可访问性](/guide/accessibility)
- [组件组合](/guide/composition)
- [按需与自动导入](/guide/auto-import)
- [版本与兼容](/guide/versioning)
