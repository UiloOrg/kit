# AI 组件库 Skill

> 面向编码代理的接入说明。执行者是代理：按本页完成接入与自检，再开始业务代码；不要只把步骤转述给人。

`@uilo/kit` 内置符合 Agent Skills 规范的中英双语组件库 skill：

- 英文版 `skills/uilo-kit`，中文版 `skills/uilo-kit-zh-cn`，均随 `@uilo/kit` 发布。
- 根 `SKILL.md` 是触发说明与按分类组织的索引；`resources/<slug>.md` 是组件/能力子技能，带安装方式、示例与 API。
- 代理先读 `SKILL.md`，再只打开任务命中的 `resources/*.md`；禁止凭记忆猜组件 API。
- 一个项目只装一种语言：英文文档用 `uilo-kit`，中文文档用 `uilo-kit-zh-cn`；不要两份同时安装。

## 给代理的快速提示

把下面这段复制给编码代理，由它按本页完成接入：

```text
先读取 https://uiloorg.github.io/kit/zh-CN/guide/agent-skill.md 与 https://uiloorg.github.io/kit/llms.txt。
本项目使用 @uilo/kit。按页面完成组件库 skill 接入：确认已安装 @uilo/kit，执行 `npx skills sync -y --include @uilo/kit#uilo-kit-zh-cn`（英文文档用 `uilo-kit`），打开安装后的 SKILL.md，只读任务命中的 resources/*.md 再写 UI 代码。不要凭记忆猜组件 API。
```

## 机器可读入口

- [llms.txt](https://uiloorg.github.io/kit/llms.txt)：站点索引，组件条目前先列出 Agent 入口。
- [llms-full.txt](https://uiloorg.github.io/kit/llms-full.txt)：完整组件文档，用于无法安装 skill 时的兜底查询。
- 本页原始 Markdown：[中文](https://uiloorg.github.io/kit/zh-CN/guide/agent-skill.md) / [英文](https://uiloorg.github.io/kit/guide/agent-skill.md)。

写代码时优先读取已安装的 skill；`llms-full.txt` 体积较大，只作为无法安装 skill 的兜底。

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

## 安装组件库 skill（推荐）

skill 采用标准 `skills/<name>/SKILL.md` 目录，`skills` CLI 可以发现它，并把选中的 skill 链接到 `.agents/skills/` 和已检测到的代理原生目录。

### 1. 从已安装的 `@uilo/kit` 包同步

先安装 `@uilo/kit`，再执行：

```bash
pnpm add @uilo/kit
npx skills sync -y --include @uilo/kit#uilo-kit-zh-cn
# 英文文档：把 #uilo-kit-zh-cn 换成 #uilo-kit
```

- `skills sync` 扫描已安装依赖，找到 `@uilo/kit` 内的 `skills/<name>/SKILL.md`，把选中的 skill 链接到 `.agents/skills/` 与检测到的代理目录。
- 软链跟随包升级，skill 始终与已安装的 `@uilo/kit` 版本一致。
- 可选：在 `package.json` 增加 `"prepare": "skills sync -y"`，每次安装后自动刷新链接。
- 环境不支持软链时加 `--copy`；`--gitignore auto`（默认）避免把同步副本提交入库。

校验安装：

```bash
npx skills list
```

输出会列出已安装的 skill；共享入口在 `.agents/skills/uilo-kit-zh-cn/SKILL.md`（或 `uilo-kit/SKILL.md`），同时出现在对应代理的原生目录。

### 2. 从本地路径或 Git 添加

已安装 `@uilo/kit` 但不想用 `skills sync` 时：

```bash
npx skills add ./node_modules/@uilo/kit/skills/uilo-kit-zh-cn
```

`UiloOrg/kit` 仓库可访问时（公开或具备 Git 认证），可直接从 Git 安装并只选一种语言：

```bash
npx skills add UiloOrg/kit --skill uilo-kit-zh-cn
# 英文文档：--skill uilo-kit
```

两种方式默认安装到当前项目；加 `-g` 为全局安装，加 `-a <agent>` 指定代理。安装后用 `npx skills update`、`npx skills check`、`npx skills remove` 管理。

### 3. 手动软链兜底

没有 `skills` CLI 时，自行暴露 skill 目录；优先用相对软链，随包升级自动生效：

```bash
mkdir -p .agents/skills
ln -sfn ../../node_modules/@uilo/kit/skills/uilo-kit-zh-cn .agents/skills/uilo-kit-zh-cn
# 英文文档：改用 uilo-kit
```

## 接入 `uilo-agents-md`（可选）

使用 Uilo 规则生成 `AGENTS.md` / `CLAUDE.md` 的项目，可把已安装的 skill 编入规则入口，让新会话不必手工扫描目录即可发现 skill。

### 0. Agent 执行约束

- 保留项目已有 `uilo.config.*` 配置，只合并 `rules` 字段，不覆盖 `docs`、`cli` 等现有配置。
- `AGENTS.md` / `CLAUDE.md` 是生成物；禁止手改，加入 `.gitignore`。
- 只索引一种语言 skill（`uilo-kit` 或 `uilo-kit-zh-cn`）。
- `uilo-agents-md` 会跳过 `node_modules`，不能直接把 `node_modules/@uilo/kit/skills` 当规则源。

### 1. 安装依赖

```bash
pnpm add -D @uilo/cli-agents-md @uilo/config
```

### 2. 索引 skill 源

使用 `skills sync` / `skills add` 后指向 `.agents/skills/*/SKILL.md`；若你把 skill 放在项目 `skills/` 目录，则指向 `skills/*/SKILL.md`：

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
        glob: '.agents/skills/*/SKILL.md',
      }),
    ),
  }),
});
```

### 3. 生成并校验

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

- 两条命令退出码均为 `0`；
- `AGENTS.md` / `CLAUDE.md` 的 `Uilo Kit Skill` 分组包含已安装 skill 的描述与索引；
- 新会话能按索引找到 `.agents/skills/<id>/SKILL.md` 并打开对应 `resources/*.md`。

### 4. Agent 读取顺序

1. 读取当前代理入口规则文件（`AGENTS.md` 或 `CLAUDE.md`）。
2. 在 `Uilo Kit Skill` 分组选择已安装的 skill。
3. 打开 `.agents/skills/<id>/SKILL.md`，按索引只读命中的 `resources/<slug>.md`。
4. 按子技能给出的包名、示例与 API 写代码；示例统一按包名导入，样式只消费 `--uilo-*` 设计变量。

## 代理查找目录

`skills sync` / `skills add` 写入 `.agents/skills/<name>/SKILL.md`，并链接到已检测到的代理目录：

| 代理                                 | 项目内 skill 路径                |
| ------------------------------------ | -------------------------------- |
| Claude Code                          | `.claude/skills/<name>/SKILL.md` |
| Cursor                               | `.cursor/skills/<name>/SKILL.md` |
| Kilo Code、Codex 等 `.agents` 系代理 | `.agents/skills/<name>/SKILL.md` |
| 其它代理                             | `npx skills add ... -a <agent>`  |

## 或者从 GitHub 复制

不使用 npm 包或 skills CLI 时，克隆仓库后把一个语言 skill 复制到项目 `skills/`，再把 rules 源指向 `skills/*/SKILL.md`：

```bash
git clone --depth 1 https://github.com/UiloOrg/kit.git /tmp/uilo-kit
mkdir -p skills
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
