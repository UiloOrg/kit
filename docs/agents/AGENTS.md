# Uilo Agent Rules

> 规则父仓：规则正文只写 `core/`、`testing/`、`frontend/`、`security/`、`identity/`、`release/`、`desktop/`、`api/`、`workspace/` 九个主题子仓；`workspace/` 只被根仓、kit、cli 等父仓引用，叶子子仓不引入。
> 使用侧只挂载规则并生成 `AGENTS.md`，不在本仓写项目差异、红线或门禁；这些在根 `AGENTS.project.md`。

## 结构

- `README.md`：主题子仓清单与使用说明。
- `docs/agents/README.md`：体系说明、使用、优势对比与接入。
- 每个专题以 Skill frontmatter（`name` + `description`）开头；首屏结论建议前置，不强制。

## 使用侧

- 所有子仓的 `docs/agents/<主题>` 在 `.gitmodules` 注册为 `agent-rules-<主题>` submodule。
- 父仓内 `pnpm rules:link` 转相对软链节省空间，注册与 gitlink 保留；独立 clone 用 `--recurse-submodules`。
- 每仓由 `uilo-agents-md build` 按 `rules.sources` 生成 `AGENTS.md` / `CLAUDE.md`（默认源含 `AGENTS.project.md`、`AGENTS.local.md`、`docs/agents`、`docs/agents.project`、`docs/agents.local`；可追加 `kind: reference/runbook/record` 非规则源，需独立 `index` 与文档 `relatedRules`）；产物与 `.kilo/generated/` 索引加入 `.gitignore`。
- `sources` 通过 `kind`（默认 `rule`）区分规则与 `reference` / `runbook` / `record`，不按 Skill 类型特判；`inline` 为 `true` 整组内联，`string[]` 按文档 ID／仓库内相对或绝对路径／glob 只内联组内部分文档，其余规则按 `name` 分组进入规则按需索引；非规则文档不进入规则索引，只在匹配规则条目下生成聚合关联指针并生成独立按需索引；文档 ID 取 glob 通配符段；每组只写一次统一本地绝对基准目录，条目只写 ID，绝对路径只入本地生成物。

## 校验

```bash
pnpm test:rules                  # 规则父仓：check --only rules
uilo-agents-md check                 # 使用侧：只读聚合校验
uilo-agents-md check --only agents --workspace # 校验 AGENTS.md 与嵌套子库索引
uilo-agents-md build --workspace   # 使用侧：构建/同步规则文档（默认命令可省略 build）
```

## 维护

- 规则变更只在主题子仓提交；随后更新使用侧 submodule 指针。
- 新增专题靠 frontmatter `description` 自动进入索引；README 只维护使用与引入说明。
- 不再维护第二份项目规则副本；项目规则只写根 `AGENTS.project.md`。
- GitHub 操作现取 `TOK=$(security find-generic-password -s uilo-github-mcp -w)`，禁止回显/落文件。
