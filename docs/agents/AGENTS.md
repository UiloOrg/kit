# 子仓共用 AGENTS

本目录是共享规则子集（生成物，勿手改）；`docs/agents.local/` 是本仓独立规则（手写）。

## 加载顺序

1. 读仓库根 `AGENTS.md`：只含差异、命令、强制读取与强制红线。
2. 按 `AGENTS.md` 的「强制读取」清单读本目录对应文件。
3. 读 `docs/agents.local/`（如存在）中的本仓独立规则。
4. 执行 `AGENTS.md` 的命令；冲突时以本仓 `AGENTS.md` 与 `docs/agents.local/` 的差异为准。

## 更新

- 共享规则由根仓 `agent-rules` 按 profile 生成；不要手改本目录。
- 本仓差异写 `AGENTS.md`；本仓独立规则写 `docs/agents.local/`。
- `SUBSET.json` 记录来源 commit 与文件哈希，供校验漂移。
