# 贡献与支持

## 仓库结构

- `UiloOrg/kit`：聚合仓，负责聚合导出、文档站与命令编排；
- `packages/<类别>/<组件>`：组件/功能子仓按类别独立成仓，以 submodule 引入（数量以 `.gitmodules` 为准）；
- `packages/commons/*`：tokens、config；
- `packages/functions/*`：浏览器函数与浮层基座。
- `packages/hooks/*`：组合式函数。

组件源码、测试与类型都在各自子仓中维护，聚合仓只保留指针。

## 本地开发

```bash
pnpm install
pnpm build
pnpm test
pnpm typecheck
pnpm lint
```

文档站：

```bash
pnpm docs:dev
```

## 文档

- 指南页面可直接通过页面底部的编辑链接修改；
- 组件页与 README 由 `pnpm docs:gen` 生成，请修改 `src/*.types.ts`、`src/meta.ts` 或 `examples/` 后重新生成，不要手改生成物；
- 示例代码使用包名导入（如 `@uilo/kit-badge`），不要写相对 `src` 路径。

## 提交问题

请包含：

- 版本与环境（Vue、浏览器、操作系统）；
- 最小复现或代码片段；
- 期望结果与实际结果；
- 截图或录屏（界面问题）。

提交到 [GitHub Issues](https://github.com/UiloOrg/kit/issues)。

## 提交变更

- 一个 PR 只做一件事；
- 行为变更补测试，UI 变更附关键截图；
- 提交前运行 `pnpm lint`、`pnpm test`、`pnpm typecheck`（文档改动再跑 `pnpm docs:build`）；
- 不提交密钥、生成产物与临时脚本。

维护者会在 Issue 中确认方案后合并；较大的 API 变更建议先开 Issue 讨论。
