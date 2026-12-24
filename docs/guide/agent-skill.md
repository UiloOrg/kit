# AI agent skill

> Integration instructions for coding agents. The executor is the agent: complete setup, generation and verification from this page before writing application code; do not merely repeat the steps to a human.

`@uilo/kit` ships Agent Skills component-library skills in English and Chinese:

- English: `skills/uilo-kit`; Chinese: `skills/uilo-kit-zh-cn`; both are published in `@uilo/kit`.
- The root `SKILL.md` holds trigger metadata and an index grouped by category; `resources/<slug>.md` files are component/capability sub-skills with install commands, examples and API.
- The agent reads `SKILL.md` first, then opens only the `resources/*.md` entries that match the task. Never guess component APIs from memory.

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

## Integrate with `uilo-agents-md` (recommended)

### 0. Agent constraints

- Check whether the project already installs `@uilo/kit` and `@uilo/cli-agents-md`; install them if missing.
- Expose the skills under a scannable project directory (such as `skills/`). `uilo-agents-md` skips `node_modules`, so never point a rules source directly at `node_modules/@uilo/kit/skills`.
- Preserve existing `uilo.config.*` settings and merge only the `rules` field; do not overwrite `docs`, `cli` or other configuration.
- `AGENTS.md` / `CLAUDE.md` are generated outputs. Do not edit them by hand; add them to `.gitignore`.

### 1. Install dependencies

```bash
pnpm add @uilo/kit
pnpm add -D @uilo/cli-agents-md @uilo/config
```

### 2. Expose the skill directories

Prefer relative symlinks so package upgrades propagate; copy the same directories if symlinks are unsupported:

```bash
mkdir -p skills
ln -sfn ../node_modules/@uilo/kit/skills/uilo-kit skills/uilo-kit
ln -sfn ../node_modules/@uilo/kit/skills/uilo-kit-zh-cn skills/uilo-kit-zh-cn
```

### 3. Add the skill source to `uilo.config.ts`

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
        glob: 'skills/*/SKILL.md',
      }),
    ),
  }),
});
```

### 4. Build and verify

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
- The `Uilo Kit Skill` group in `AGENTS.md` / `CLAUDE.md` contains the `uilo-kit` and `uilo-kit-zh-cn` descriptions and index entries.
- A fresh session can locate `skills/uilo-kit{,-zh-cn}/SKILL.md` from the index and open the matching `resources/*.md`.

### 5. Agent reading order

1. Read the active agent entry file (`AGENTS.md` or `CLAUDE.md`).
2. Choose English or Chinese from the descriptions in the `Uilo Kit Skill` group.
3. Open `skills/<id>/SKILL.md` and read only the matching `resources/<slug>.md` entries.
4. Write code using the package names, examples and APIs in those sub-skills; import by package name and consume only `--uilo-*` design tokens.

## Mainstream agents

Complete the `uilo-agents-md` integration above first. Then add native skill directories for your agent if needed; rules-index discovery works without them.

| Agent                                      | Rules entry                                             | Native skills directory                                         | Action                                                                                                           |
| ------------------------------------------ | ------------------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Kilo Code                                  | `AGENTS.md`                                             | `.kilo/skills/<name>/SKILL.md`; also loads `.agents/skills/`    | Generate `AGENTS.md`; symlink `skills/uilo-kit*` into `.kilo/skills/` or `.agents/skills/` for native discovery  |
| Claude Code                                | `CLAUDE.md`                                             | `.claude/skills/<name>/SKILL.md` (directory symlinks supported) | `outputs` already includes `CLAUDE.md`; symlink into `.claude/skills/` for native discovery                      |
| Agents reading `AGENTS.md` (such as Codex) | `AGENTS.md`                                             | The agent's own project skills directory                        | Read the generated `AGENTS.md`; symlink `skills/uilo-kit*` if it has native skills discovery                     |
| Other skill/rule tools                     | Point project instructions at `AGENTS.md` / `CLAUDE.md` | Per tool configuration                                          | Do not copy rule bodies; configure the tool entry to read generated rules or symlink its native skills directory |

Native directory symlink example (pick the agent you use):

```bash
mkdir -p .kilo/skills .claude/skills
ln -sfn ../../skills/uilo-kit .kilo/skills/uilo-kit
ln -sfn ../../skills/uilo-kit-zh-cn .kilo/skills/uilo-kit-zh-cn
ln -sfn ../../skills/uilo-kit .claude/skills/uilo-kit
ln -sfn ../../skills/uilo-kit-zh-cn .claude/skills/uilo-kit-zh-cn
```

## Alternative: get the skill from GitHub

If you do not use the npm package, clone the repository, copy the skills into `skills/`, then scan them with the rules config above:

```bash
git clone --depth 1 https://github.com/UiloOrg/kit.git /tmp/uilo-kit
mkdir -p skills
cp -R /tmp/uilo-kit/skills/uilo-kit skills/
cp -R /tmp/uilo-kit/skills/uilo-kit-zh-cn skills/
rm -rf /tmp/uilo-kit
```

## Maintainers: regenerate the skill

After rule sources or package docs change, maintainers regenerate:

```bash
pnpm --filter @uilo/kit skill:gen
pnpm --filter @uilo/kit skill:check
```

`pnpm docs:gen` also syncs package READMEs and regenerates the skills. Never edit `skills/uilo-kit*` by hand; update package READMEs, i18n copy or `package.json`, then regenerate and commit the outputs.
