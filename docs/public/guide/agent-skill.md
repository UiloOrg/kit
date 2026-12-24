# AI agent skill

> Integration instructions for coding agents. The executor is the agent: complete setup and verification from this page before writing application code; do not merely repeat the steps to a human.

`@uilo/kit` ships Agent Skills–compatible component-library skills in English and Chinese:

- English: `skills/uilo-kit`; Chinese: `skills/uilo-kit-zh-cn`; both are published inside `@uilo/kit`.
- The root `SKILL.md` holds trigger metadata and an index grouped by category; `resources/<slug>.md` files are component/capability sub-skills with install commands, examples and API.
- Agents read `SKILL.md` first, then open only the `resources/*.md` entries that match the task. Never guess component APIs from memory.
- Install **one** language skill per project: `uilo-kit` for English docs or `uilo-kit-zh-cn` for Chinese docs. Installing both duplicates the index.

## Quick prompt for agents

Copy this prompt into a coding agent and let it complete the setup from this page:

```text
Read https://uiloorg.github.io/kit/guide/agent-skill.md and https://uiloorg.github.io/kit/llms.txt first. This project uses @uilo/kit. Complete the component-library skill setup described there: make sure @uilo/kit is installed, run `npx skills sync -y --include @uilo/kit#uilo-kit` (use `#uilo-kit-zh-cn` for Chinese docs), open the installed SKILL.md, and read only the resources/*.md files that match the task before writing UI code. Do not guess component APIs from memory.
```

## Machine-readable entry points

- [llms.txt](https://uiloorg.github.io/kit/llms.txt): site index with the agent entry points listed before the component entries.
- [llms-full.txt](https://uiloorg.github.io/kit/llms-full.txt): full component documentation for zero-setup lookups.
- Raw Markdown of this page: [English](https://uiloorg.github.io/kit/guide/agent-skill.md) / [Chinese](https://uiloorg.github.io/kit/zh-CN/guide/agent-skill.md).

Prefer the installed skill when writing code; `llms-full.txt` is a large fallback for agents that cannot install skills.

## Skill layout

```text
skills/
├── uilo-kit/
│   ├── SKILL.md             # trigger description + index
│   └── resources/
│       ├── button.md        # sub-skill: UButton install, examples, API
│       └── ...
└── uilo-kit-zh-cn/
    ├── SKILL.md
    └── resources/
        └── ...
```

## Install the component-library skill (recommended)

The skills use the standard `skills/<name>/SKILL.md` layout, so the `skills` CLI can discover them and link the selected skill into `.agents/skills/` and the native directories of installed agents.

### 1. Sync from the installed `@uilo/kit` package

Install `@uilo/kit` first, then run:

```bash
pnpm add @uilo/kit
npx skills sync -y --include @uilo/kit#uilo-kit
# Chinese docs: replace #uilo-kit with #uilo-kit-zh-cn
```

- `skills sync` scans installed dependencies, finds `skills/<name>/SKILL.md` inside `@uilo/kit` and links the selected skill into `.agents/skills/` and the agent directories it detects.
- Links follow package upgrades, so the skill always matches the installed `@uilo/kit` version.
- Optional: add `"prepare": "skills sync -y"` to `package.json` to refresh links after every install.
- Use `--copy` when symlinks are unsupported; `--gitignore auto` (default) keeps synced copies out of Git.

Verify the install:

```bash
npx skills list
```

The output lists the installed skill; the shared entry is `.agents/skills/uilo-kit/SKILL.md` (or `uilo-kit-zh-cn/SKILL.md`) plus the native directory of your agent.

### 2. Add from a local path or Git

When `@uilo/kit` is installed but you do not want `skills sync`:

```bash
npx skills add ./node_modules/@uilo/kit/skills/uilo-kit
```

When the `UiloOrg/kit` repository is reachable (public or with Git authentication), add directly from Git and select one language:

```bash
npx skills add UiloOrg/kit --skill uilo-kit
# Chinese docs: --skill uilo-kit-zh-cn
```

Both install into the current project by default; pass `-g` for a user-wide install and `-a <agent>` to target a specific agent. Use `npx skills update`, `npx skills check` and `npx skills remove` to manage installed skills.

### 3. Manual symlink fallback

Without the `skills` CLI, expose the skill directory yourself; prefer relative symlinks so package upgrades propagate:

```bash
mkdir -p .agents/skills
ln -sfn ../../node_modules/@uilo/kit/skills/uilo-kit .agents/skills/uilo-kit
# Chinese docs: use uilo-kit-zh-cn
```

## Integrate with `uilo-agents-md` (optional)

Projects that generate `AGENTS.md` / `CLAUDE.md` with Uilo rules can index the installed skill in the rules entry so a fresh agent discovers it without manual directory scans.

### 0. Agent constraints

- Preserve existing `uilo.config.*` settings and merge only the `rules` field; do not overwrite `docs`, `cli` or other configuration.
- `AGENTS.md` / `CLAUDE.md` are generated outputs. Do not edit them by hand; add them to `.gitignore`.
- Index exactly one language skill (`uilo-kit` or `uilo-kit-zh-cn`).
- `uilo-agents-md` skips `node_modules`, so never point a rules source directly at `node_modules/@uilo/kit/skills`.

### 1. Install dependencies

```bash
pnpm add -D @uilo/cli-agents-md @uilo/config
```

### 2. Index the skill source

Use `.agents/skills/*/SKILL.md` after `skills sync` / `skills add`, or `skills/*/SKILL.md` if you exposed skills under a `skills/` directory:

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
        desc: 'Use the description to decide whether Uilo Kit applies; when matched, read `<id>/SKILL.md` under the base directory and referenced files under its `resources/`; otherwise do not read.',
        glob: '.agents/skills/*/SKILL.md',
      }),
    ),
  }),
});
```

### 3. Build and verify

```bash
pnpm exec uilo-agents-md build
pnpm exec uilo-agents-md check
```

Add generated files to `.gitignore`:

```gitignore
/AGENTS.md
/CLAUDE.md
```

Acceptance checks:

- Both commands exit with code `0`.
- The `Uilo Kit Skill` group in `AGENTS.md` / `CLAUDE.md` contains the installed skill description and index entry.
- A fresh session can locate `.agents/skills/<id>/SKILL.md` from the index and open the matching `resources/*.md`.

### 4. Agent reading order

1. Read the active agent entry (`AGENTS.md` or `CLAUDE.md`).
2. Pick the installed skill from the `Uilo Kit Skill` group.
3. Open `.agents/skills/<id>/SKILL.md` and read only the matching `resources/<slug>.md` entries.
4. Write code with the package names, examples and APIs from those sub-skills; import by package name and consume only `--uilo-*` design tokens.

## Where agents look

`skills sync` / `skills add` writes `.agents/skills/<name>/SKILL.md` and links the same skill into detected agent directories:

| Agent                                       | Project skill path               |
| ------------------------------------------- | -------------------------------- |
| Claude Code                                 | `.claude/skills/<name>/SKILL.md` |
| Cursor                                      | `.cursor/skills/<name>/SKILL.md` |
| Kilo Code, Codex and other `.agents` agents | `.agents/skills/<name>/SKILL.md` |
| Other agents                                | `npx skills add ... -a <agent>`  |

## Alternative: copy from GitHub

If you do not use the npm package or the skills CLI, clone the repository, copy one language skill into a `skills/` directory and point the rules source at `skills/*/SKILL.md`:

```bash
git clone --depth 1 https://github.com/UiloOrg/kit.git /tmp/uilo-kit
mkdir -p skills
cp -R /tmp/uilo-kit/skills/uilo-kit skills/
rm -rf /tmp/uilo-kit
```

## Maintainers: regenerate the skill

After rule sources or package docs change, maintainers regenerate:

```bash
pnpm --filter @uilo/kit skill:gen
pnpm --filter @uilo/kit skill:check
```

`pnpm docs:gen` also syncs package READMEs and regenerates the skills. Never edit `skills/uilo-kit*` by hand; update package READMEs, i18n copy or `package.json`, then regenerate and commit the outputs.
