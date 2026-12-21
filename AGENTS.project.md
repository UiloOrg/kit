# @uilo/kit — 子项目规则

> 共用规则与加载顺序：`docs/agents/AGENTS.md`；独立规则：`docs/agents.project/`。
> 本文件只写差异与强制项，不复制通用规则。

## 差异

- 定位：前端能力套件聚合仓（base-vue 对应物），不是纯组件库；`packages/<分类>/<子库>` 为独立子库，分类包含 UI 组件（basic/form/feedback/layout/navigation/overlay/data）、hooks（组合式）、functions（浏览器工具）、commons（tokens/style/config/overlay 等基础库）；完整清单以 `packages/<分类>` 目录与 `.gitmodules` 为准。
- functions 与组件一致：每个功能库一个独立 Git 仓 + 独立 npm 包 + submodule（如 `packages/functions/clipboard` → `@uilo/kit-clipboard`、`functions/unit` → `@uilo/kit-unit`；完整清单以目录与 `.gitmodules` 为准）；禁止做聚合包。
- 命令：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint`
- 聚合入口（`src/index.ts`、`package.json`）与覆盖矩阵“已实现”表由目录扫描生成：新增/删除组件后运行 `pnpm sync:components`，禁止手改；pre-commit 与 `pnpm test:rules` 自动执行 `--check`。
- 组件库 Skill（`skills/uilo-kit` 英文、`skills/uilo-kit-zh-cn` 中文）由 `scripts/gen-skill.mjs` 扫描子包目录、README 与 i18n 生成，索引沿用 rules 的 Skill frontmatter + 生成索引约定；随 `@uilo/kit` 发布，`pnpm docs:gen` 自动同步，禁止手改，改子包文档后运行 `pnpm skill:gen` 并保留产物。

## 强制红线

- 先提交并推送三级子仓，再更新本仓指针。
- tokens 只在 `commons/tokens`（`@uilo/kit-tokens`）维护，组件样式一律接入 `var(--uilo-*)`，禁止硬编码；改 token 按 `前端样式规范.md` 同步定制表单并跑 `pnpm test:tokens`；边框宽度用 `--uilo-border-width-*`，1px 位置微调用 `--uilo-pixel-offset`。
- template / script 内联样式中的布局尺寸统一用 `@uilo/kit-unit` 的 `px()`（输出 `calc(n * var(--uilo-unit))`）；字号用 `var(--uilo-font-*)` 或 `toFontUnit()`（输出 `calc(n * var(--uilo-font-unit))`）；禁止在 `:style` 里直接写 px。
- 响应式：布局 token px、字号 rem；禁止把 `--uilo-unit` 在触屏改 rem 做整体布局缩放；页面断点 640/768/1024/1280/1536，容器断点 320/480/640/768。
- 组件测试只放各包 `tests/`。
- 每个组件必须有 `AGENTS.md`、`src/i18n/en-US.json` 与中英文示例；含中文文案的示例缺少 `.en-US.vue` 时文档生成失败。
- 文档站分类唯一数据源在根 `categories.ts`（id、目录、中英文标签、顺序、kind）：`uilo.config.ts`、站点菜单/报告/首页/变更日志与测试/报告/文档脚本一律引用，禁止再维护分类列表或标签副本。
- 文档站组件内的站内链接统一 `const localePath = useLocalePath()`（`docs/.vitepress/components/use-locale-path.ts`），自动读取当前语言并用 `withBase` 拼接站点 base；禁止在组件中手写 `/zh-CN` 前缀或直接写未加 base 的 `/路径`；Markdown 链接由 docs-theme 链接插件统一处理。
