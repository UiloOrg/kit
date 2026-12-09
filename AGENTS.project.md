# @uilo/kit — 子项目规则

> 共用规则与加载顺序：`docs/agents/AGENTS.md`；独立规则：`docs/agents.project/`。
> 本文件只写差异与强制项，不复制通用规则。

## 差异

- 定位：前端能力套件聚合仓（base-vue 对应物），不是纯组件库；`packages/<分类>/<子库>` 为独立子库，分类包含 components（UI）、hooks（组合式）、functions（浏览器工具）、commons（tokens/style/config/overlay 等基础库）。
- functions 与组件一致：每个功能库一个独立 Git 仓 + 独立 npm 包 + submodule（如 `packages/functions/clipboard` → `@uilo/kit-clipboard`、`functions/canvas` → `@uilo/kit-canvas`、`functions/script` → `@uilo/kit-script`、`functions/env` → `@uilo/kit-env`、`functions/unit` → `@uilo/kit-unit`）；禁止做聚合包。
- 命令：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint`
- 聚合入口（`src/index.ts`、`package.json`）与覆盖矩阵“已实现”表由目录扫描生成：新增/删除组件后运行 `pnpm sync:components`，禁止手改；pre-commit 与 `pnpm test:rules` 自动执行 `--check`。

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
- tokens 只在 `commons/tokens`（`@uilo/kit-tokens`）维护，组件样式一律接入 `var(--uilo-*)`，禁止硬编码；改 token 按 `前端样式规范.md` 同步定制表单并跑 `pnpm test:tokens`；边框宽度用 `--uilo-border-width-*`，1px 位置微调用 `--uilo-pixel-offset`。
- template / script 内联样式中的布局尺寸统一用 `@uilo/kit-unit` 的 `px()`（输出 `calc(n * var(--uilo-unit))`）；字号用 `var(--uilo-font-*)` 或 `toFontUnit()`（输出 `calc(n * var(--uilo-font-unit))`）；禁止在 `:style` 里直接写 px。
- 响应式：布局 token px、字号 rem；禁止把 `--uilo-unit` 在触屏改 rem 做整体布局缩放；页面断点 640/768/1024/1280/1536，容器断点 320/480/640/768。
- 组件测试只放各包 `tests/`。
- 每个组件必须有 `AGENTS.md`、`src/i18n/en-US.json` 与中英文示例；含中文文案的示例缺少 `.en-US.vue` 时文档生成失败。
