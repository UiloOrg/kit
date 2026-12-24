# 安装

Uilo Kit 以独立包发布。可以只安装用到的组件，也可以使用聚合包获得统一入口。

## 环境要求

| 要求       | 版本                   |
| ---------- | ---------------------- |
| Vue        | 3.5+                   |
| TypeScript | 5.7+（可选）           |
| Node       | 20+（构建工具）        |
| 浏览器     | 最新 Chromium / WebKit |

支持 SSR 与 Electron 渲染进程；浮层在客户端挂载到统一容器。

## 安装单个包

```bash
pnpm add @uilo/kit-badge @uilo/kit-button
```

每个包包含组件、类型与样式入口。从包名导入即可，样式由包入口自动注入。

## 安装聚合包

```bash
pnpm add @uilo/kit
```

```ts
import { UBadge, UButton, UCard } from '@uilo/kit';
```

聚合包统一导出组件、hooks、函数与基础能力。希望只维护一个依赖时使用它；追求最小安装体积时使用独立包。

## 使用编码代理

安装 `@uilo/kit` 后，把组件库 skill 同步到代理目录：

```bash
npx skills sync -y --include @uilo/kit#uilo-kit-zh-cn
```

语言选择、兜底方式与校验见 [AI 组件库 Skill](/guide/agent-skill)。

## 包分组

| 分组       | 示例                                                      |
| ---------- | --------------------------------------------------------- |
| 组件       | `@uilo/kit-button`、`@uilo/kit-input`、`@uilo/kit-table`  |
| 组合式函数 | `@uilo/kit-use-id`、`@uilo/kit-use-async-action`          |
| 前端函数   | `@uilo/kit-clipboard`、`@uilo/kit-env`                    |
| 基础能力   | `@uilo/kit-tokens`、`@uilo/kit-config`、`@uilo/kit-style` |

## 验证安装

```ts
import { UButton } from '@uilo/kit-button';
```

编辑器无法解析组件时，先确认所有 `@uilo/kit-*` 依赖版本一致，并确认构建工具能解析 ESM 导出。

## 下一步

- [快速开始](/zh-CN/guide/getting-started)
- [框架集成](/zh-CN/guide/integrations)
- [样式与导入](/zh-CN/guide/usage)
- [组件总览](/zh-CN/components/)
