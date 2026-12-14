# @uilo/kit

[English](https://github.com/UiloOrg/kit/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

Uilo 前端能力套件的聚合入口，覆盖组件（components）、组合式函数（hooks）、浏览器工具（functions）与基础库（commons）。每个子库都是独立的 Git 仓与 npm 包（`@uilo/kit-*`），可单独安装，也可通过本包一次性引入。

- 分类：组件库
- 起始版本：0.2.1
- 仓库：[UiloOrg/kit](https://github.com/UiloOrg/kit)
- 文档：[uiloorg.github.io/kit/zh-CN/](https://uiloorg.github.io/kit/zh-CN/)

- 组件分类：basic、form、feedback、layout、navigation、overlay、data
- 基础库：`@uilo/kit-tokens`（设计令牌）、`@uilo/kit-config`（默认值）、`@uilo/kit-overlay`（浮层运行时）
- 组合式函数：`@uilo/kit-use-id`、`@uilo/kit-use-controllable-state`
- 前端函数：`@uilo/kit-env`、`@uilo/kit-unit`（内联样式响应式单位）等

## 按需安装

```bash
pnpm add @uilo/kit-button
```

## 文档站

组件 API、示例、演练场与主题定制见 https://uiloorg.github.io/kit/ 。
