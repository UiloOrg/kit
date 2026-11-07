# @uilo/kit — 子项目规则

> 共用规则与加载顺序：`docs/agents/AGENTS.md`；独立规则：`docs/agents.local/`。
> 本文件只写差异与强制项，不复制通用规则。

## 差异

- 定位：前端基础库聚合仓（base-vue）；`packages/<分类>/<子库>` 为独立子库，分类包含 components / hooks / functions / commons。
- 命令：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint`

## 强制读取

- `docs/agents/core/架构与仓库.md`
- `docs/agents/frontend/前端样式规范.md`
- `docs/agents/frontend/组件规范.md`
- `docs/agents/frontend/页面拆分规范.md`
- `docs/agents/frontend/组件文档与示例.md`
- `docs/agents/testing/测试框架.md`

## 强制红线

- 先提交并推送三级子仓，再更新本仓指针。
- tokens 只在 `commons/tokens`（`@uilo/kit-tokens`）维护，禁止各处硬编码。
- 组件测试只放各包 `tests/`。
- 每个组件必须有 `AGENTS.md`、`src/i18n/en-US.json` 与中英文示例；含中文文案的示例缺少 `.en-US.vue` 时文档生成失败。
