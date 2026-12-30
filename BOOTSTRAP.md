# 初始化引导（BOOTSTRAP）

新克隆父仓后，在仓库根目录执行：

```bash
pnpm install
pnpm subrepo:sync
pnpm exec uilo-agents-md build
```

`pnpm subrepo:sync` 使用 `--recursive` 同步本仓子仓库/submodule，并遵守 `.gitmodules` 中的 `update = none` 权限策略。

完成后建议开启新会话，使新生成的 `AGENTS.md` 生效，再开始工作。
