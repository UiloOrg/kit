# @uilo/kit-style — 基础库子项目规则

> 共用规则与加载顺序：`docs/agents/AGENTS.md`；本文件只写差异与强制项，不复制通用规则。

## 差异

- 定位：初始化样式：引入 tokens，提供全局 reset 与基础排版；不包含业务 UI 组件。
- 命令：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint`、`pnpm lint:style`、`pnpm ci`。

## 强制读取

- `docs/agents/core/规则体系.md`（必读：规则分层、读取顺序、归属判定）
- `docs/agents/core/架构与仓库.md`
- `docs/agents/core/代码规范.md`
- `docs/agents/frontend/前端样式规范.md`
- `docs/agents/testing/测试框架.md`

## 强制红线

- 只消费 `--uilo-*` token（tokens 仓本身是唯一定义源）。
- 初始化样式只允许全局 reset、基础排版与 tokens 引入；不得加入组件选择器或业务样式。
- 测试只放 `tests/`；不得修改生成文件。
