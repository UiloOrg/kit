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

- 先提交并推送三级子仓，再更新本仓指针。
- tokens 只在 `commons/tokens`（`@uilo/kit-tokens`）维护，禁止各处硬编码。
- 组件测试只放各包 `tests/`。
- 每个组件必须有 `AGENTS.md`、`src/i18n/en-US.json` 与中英文示例；含中文文案的示例缺少 `.en-US.vue` 时文档生成失败。

<!-- RULES-INDEX:BEGIN -->

## 规则索引（必读，常驻）

- 新会话：先 `uilo-rules validate`，再 `uilo-rules index --check`；索引不一致时 `uilo-rules index --write`，再按本区块读取。
- 路径：`docs/agents/<id>.md`（id 即相对路径）；结束前 `uilo-rules ensure`。
- 独立克隆：`git clone --recurse-submodules`；规则以本仓 `docs/agents/` 为准。

### 始终必读

- core/代码规范 — 在写代码、配置 lint 或提交前检查时使用。
- core/架构与仓库 — 在改包结构、子仓边界或规则挂载方式时使用。
- core/规则体系 — 在新会话开始、规则冲突或修改规则时使用。

### 按改动面必读（命中后再读）

- core/函数拆分规范 — 在拆分函数/组件或评审实现结构时使用。
- core/版本与兼容 — 在改 API 版本、弃用或兼容策略时使用。
- frontend/前端样式规范 — 在写前端样式、组件或 UI 状态时使用。
- frontend/国际化 — 在改文案、i18n key 或语言包时使用。
- frontend/层级与z-index — 在新增浮层、弹窗或调整层级时使用。
- frontend/组件文档与示例 — 在改组件文档、示例或多语言时使用。
- frontend/组件规范 — 在新增或修改组件 API 与行为时使用。
- frontend/页面拆分规范 — 在新增页面或拆分页面组件时使用。
- frontend/骨架屏构建 — 在做骨架屏或改生成 CLI 时使用。
- testing/发布前必测 — 在发布前或改发布门禁场景时使用。
- testing/测试框架 — 在新增测试、选框架或配置测试环境时使用。
- testing/测试环境与纪律 — 在运行测试、E2E 或处理测试现场时使用。

<!-- RULES-INDEX:END -->
