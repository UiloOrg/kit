# @uilo/ui — 子项目规则

> 规则源：`docs/uilo-rules/`（submodule）。首次 clone 后执行 `git submodule update --init`。
> 本文件只写子仓特有内容；通用规则以规则源为准，不在此复制。

## 定位

UI 组件库聚合仓（core/icons/business/utils 三级子模块）。

## 命令

```bash
pnpm install
pnpm build
pnpm test
pnpm typecheck
pnpm lint
```

## 改动面 → 先读

- `docs/uilo-rules/docs/agents/架构与仓库.md`
- `docs/uilo-rules/docs/agents/前端样式规范.md`
- `docs/uilo-rules/docs/agents/组件规范.md`
- `docs/uilo-rules/docs/agents/页面拆分规范.md`
- `docs/uilo-rules/docs/agents/测试框架.md`

## 红线

- 先提交并推送三级子仓，再更新本仓指针。
- tokens 只在 `ui-core` 维护，禁止各处硬编码。
- 组件测试只放各包 `tests/`。

## 独立开发

- 先 `git submodule update --init`；规则在 `docs/uilo-rules/`。
- 内部包依赖走私有 registry（M1 内部包分发后可用）；在此之前请在根 workspace 内开发。
