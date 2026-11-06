# @uilo/ui

> Uilo Vue3 组件库聚合入口

## 用途

UI 组件库聚合仓：汇总 ui-core、ui-icons、ui-business、ui-utils。

## 命令

| 命令             | 说明     |
| ---------------- | -------- |
| `pnpm build`     | 构建     |
| `pnpm typecheck` | 类型检查 |
| `pnpm lint`      | 代码检查 |
| `pnpm test`      | 运行测试 |
| `pnpm format`    | 格式化   |

## 环境变量

无。

## 子包

- `packages/core` → `@uilo/ui-core`
- `packages/icons` → `@uilo/ui-icons`
- `packages/business` → `@uilo/ui-business`
- `packages/utils` → `@uilo/ui-utils`

## 规则与克隆

- 共用规则：`docs/agents/AGENTS.md`；本仓差异：`AGENTS.md`。
- 独立克隆需带规则 submodule：`git clone --recurse-submodules <repo>`。
- 规则只在规则子仓修改，本仓只更新 submodule 指针。
