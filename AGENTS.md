# @uilo/ui — 子项目规则

> 共用规则与加载顺序：`docs/agents/AGENTS.md`；独立规则：`docs/agents.local/`。
> 本文件只写差异与强制项，不复制通用规则。

## 差异

- 定位：UI 组件库聚合仓（core/icons/business/utils 三级子模块）。
- 命令：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint`

## 强制读取

- `docs/agents/core/架构与仓库.md`
- `docs/agents/frontend/前端样式规范.md`
- `docs/agents/frontend/组件规范.md`
- `docs/agents/frontend/页面拆分规范.md`
- `docs/agents/testing/测试框架.md`

## 强制红线

- 先提交并推送三级子仓，再更新本仓指针。
- tokens 只在 `ui-core` 维护，禁止各处硬编码。
- 组件测试只放各包 `tests/`。
