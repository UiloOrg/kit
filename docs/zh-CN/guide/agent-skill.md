# AI 组件库 Skill

> 面向编码代理的接入说明。执行者是代理：按本页完成接入、生成与自检，再开始业务代码；不要只把步骤转述给人。

`@uilo/kit` 内置中英双语的 Agent Skills 组件库 skill：

- 英文版 `skills/uilo-kit`，中文版 `skills/uilo-kit-zh-cn`，随 `@uilo/kit` 发布。
- 根 `SKILL.md` 是触发说明与按分类组织的索引；同目录 `resources/<slug>.md` 是组件/能力子技能，带安装方式、示例与 API。
- 代理先读 `SKILL.md`，再只打开任务命中的 `resources/*.md`；禁止凭记忆写组件 API。

## 技能布局

```text
skills/
├── uilo-kit/
│   ├── SKILL.md             # 触发说明 + 索引
│   └── resources/
│       ├── button.md        # 子技能：UButton 安装、示例与 API
│       └── ...
└── uilo-kit-zh-cn/
    ├── SKILL.md
    └── resources/
        └── ...
```

## 接入：使用 `uilo-agents-md`（推荐）

### 0. Agent 执行约束

- 先检查项目是否已装 `@uilo/kit` 与 `@uilo/cli-agents-md`；缺则安装，不要跳过。
- 必须把 skill 暴露到仓库内可扫描目录（如 `skills/`）；`uilo-agents-md` 会跳过 `node_modules`，不能直接把 `node_modules/@uilo/kit/skills` 当规则源。
- 保留项目已有 `uilo.config.*` 配置，只合并 `rules` 字段，不覆盖 `docs`、`cli` 等现有配置。
- `AGENTS.md` / `CLAUDE.md` 是生成物；禁止手改，加入 `.gitignore`。

### 1. 安装依赖

```bash
pnpm add @uilo/kit
pnpm add -D @uilo/cli-agents-md @uilo/config
```

### 2. 暴露 skill 目录

优先用相对软链，随包升级自动更新；环境不支持软链时复制同一目录：

```bash
mkdir -p skills
ln -sfn ../node_modules/@uilo/kit/skills/uilo-kit skills/uilo-kit
ln -sfn ../node_modules/@uilo/kit/skills/uilo-kit-zh-cn skills/uilo-kit-zh-cn
```

### 3. 在 `uilo.config.ts` 增加 skill 源

```ts
import { composeConfig, ops, append } from '@uilo/config';
import { defineUiloConfig } from '@uilo/config/docs';
import { defaultRules } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: composeConfig(defaultRules, {
    outputs: ['AGENTS.md', 'CLAUDE.md'],
    sources: ops(
      append({
        name: 'Uilo Kit Skill',
        desc: '按 description 判断是否使用 Uilo Kit；命中后读取基准目录下 `<id>/SKILL.md` 及同目录 `resources/` 内引用的文件，未命中不读。',
        glob: 'skills/*/SKILL.md',
      }),
    ),
  }),
});
```

### 4. 生成并校验

```bash
pnpm exec uilo-agents-md build
pnpm exec uilo-agents-md check
```

把生成物加入 `.gitignore`：

```gitignore
/AGENTS.md
/CLAUDE.md
```

校验通过标准：

- 命令退出码为 `0`；
- `AGENTS.md` / `CLAUDE.md` 的 `Uilo Kit Skill` 分组包含 `uilo-kit` 与 `uilo-kit-zh-cn` 的描述与索引；
- 新会话能按索引找到 `skills/uilo-kit{,-zh-cn}/SKILL.md` 并打开对应 `resources/*.md`。

### 5. Agent 读取顺序

1. 读取当前代理入口规则文件（`AGENTS.md` 或 `CLAUDE.md`）。
2. 在 `Uilo Kit Skill` 分组按描述选英文版或中文版。
3. 打开 `skills/<id>/SKILL.md`，按索引只读命中的 `resources/<slug>.md`。
4. 按子技能给出的包名、示例与 API 写代码；示例统一按包名导入，样式只消费 `--uilo-*` 设计变量。

## 主流 Agent 接入

先完成上面的 `uilo-agents-md` 接入；再按代理工具补原生 skill 目录（可选，不影响 rules 索引读取）。

| Agent                                  | rules 入口                                           | 原生 skills 目录                                             | 接入动作                                                                                        |
| -------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Kilo Code                              | `AGENTS.md`                                          | `.kilo/skills/<name>/SKILL.md`；也默认读取 `.agents/skills/` | 生成 `AGENTS.md`；需原生触发时把 `skills/uilo-kit*` 软链到 `.kilo/skills/` 或 `.agents/skills/` |
| Claude Code                            | `CLAUDE.md`                                          | `.claude/skills/<name>/SKILL.md`（支持目录软链）             | `outputs` 已含 `CLAUDE.md`；需原生触发时软链到 `.claude/skills/`                                |
| 读取 `AGENTS.md` 的代理（如 Codex 等） | `AGENTS.md`                                          | 按代理自己的项目 skills 配置                                 | 直接读生成的 `AGENTS.md`；有原生 skills 目录时软链 `skills/uilo-kit*`                           |
| 其它技能/规则工具                      | 由其项目 instructions 指向 `AGENTS.md` / `CLAUDE.md` | 按工具配置                                                   | 不复制规则正文；把工具入口配置为读取 rules 生成物，或按工具说明软链原生 skills 目录             |

原生目录软链示例（按所用代理选择）：

```bash
mkdir -p .kilo/skills .claude/skills
ln -sfn ../../skills/uilo-kit .kilo/skills/uilo-kit
ln -sfn ../../skills/uilo-kit-zh-cn .kilo/skills/uilo-kit-zh-cn
ln -sfn ../../skills/uilo-kit .claude/skills/uilo-kit
ln -sfn ../../skills/uilo-kit-zh-cn .claude/skills/uilo-kit-zh-cn
```

## 或者从 GitHub 获取 skill

不使用 npm 包时，克隆仓库后把 skill 复制到项目 `skills/`，再按上面的 rules 配置扫描：

```bash
git clone --depth 1 https://github.com/UiloOrg/kit.git /tmp/uilo-kit
mkdir -p skills
cp -R /tmp/uilo-kit/skills/uilo-kit skills/
cp -R /tmp/uilo-kit/skills/uilo-kit-zh-cn skills/
rm -rf /tmp/uilo-kit
```

## 维护者：重新生成 skill

规则源与子包文档更新后由仓库维护者重新生成：

```bash
pnpm --filter @uilo/kit skill:gen
pnpm --filter @uilo/kit skill:check
```

`pnpm docs:gen` 也会同步子包 README 并重新生成 skill。不要手改 `skills/uilo-kit*`；修改子包 README、i18n 文案或 `package.json` 后重新生成并提交产物。
