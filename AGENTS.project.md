# @uilo/kit — 子项目规则

> 共用规则与加载顺序：`docs/agents/AGENTS.md`；独立规则：`docs/agents.project/`。
> 本文件只写差异与强制项，不复制通用规则。

## 差异

- 定位：前端能力套件聚合仓（base-vue 对应物），不是纯组件库；`packages/<分类>/<子库>` 为独立子库，分类包含 components（UI）、hooks（组合式）、functions（浏览器工具）、commons（tokens/style/config/overlay 等基础库）。
- functions 与组件一致：每个功能库一个独立 Git 仓 + 独立 npm 包 + submodule（如 `packages/functions/clipboard` → `@uilo/kit-clipboard`、`functions/canvas` → `@uilo/kit-canvas`、`functions/script` → `@uilo/kit-script`、`functions/env` → `@uilo/kit-env`）；禁止做聚合包。
- 命令：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint`

## 强制读取

- `docs/agents/core/规则体系.md`（必读：规则分层、读取顺序、归属判定）
- `docs/agents/core/架构与仓库.md`
- `docs/agents/frontend/前端样式规范.md`
- `docs/agents/frontend/组件规范.md`
- `docs/agents/frontend/页面拆分规范.md`
- `docs/agents/frontend/组件文档与示例.md`
- `docs/agents/testing/测试框架.md`

## 强制红线

- 批量操作三级子仓（同步指针、批量检查、批量改配置）：无依赖与共享资源冲突时用子代理并发，否则串行；细则见 `docs/agents/core/规则体系.md`。
- 先提交并推送三级子仓，再更新本仓指针。
- tokens 只在 `commons/tokens`（`@uilo/kit-tokens`）维护，禁止各处硬编码。
- 组件测试只放各包 `tests/`。
- 每个组件必须有 `AGENTS.md`、`src/i18n/en-US.json` 与中英文示例；含中文文案的示例缺少 `.en-US.vue` 时文档生成失败。
