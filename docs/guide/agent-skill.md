# AI agent skill

`@uilo/kit` ships Agent Skills–compatible component library skills in English and Chinese. Each root `SKILL.md` indexes every component and capability, and each package has a sub-skill under `resources/<slug>.md` with its install command, examples and API. Coding agents can locate and open only the components they need instead of guessing APIs from memory.

## What is included

```text
skills/
├── uilo-kit/                # English skill (default)
│   ├── SKILL.md             # Trigger description + index grouped by category
│   └── resources/
│       ├── button.md        # Sub-skill: UButton install, examples, API
│       ├── badge.md
│       └── ...
└── uilo-kit-zh-cn/          # Chinese skill
    ├── SKILL.md
    └── resources/
        └── ...
```

- The English skill lives in `skills/uilo-kit` and the Chinese translation in `skills/uilo-kit-zh-cn`; both have the same component coverage and resource structure.
- The root skill lists every component and library with its package name, summary and relative resource link.
- Every resource file is a sub-skill with its own `name` and `description` frontmatter, generated from the package README, `package.json` and i18n metadata.
- The skill is generated and checked by `pnpm skill:gen` / `pnpm skill:check` in this repository, following the same Skill frontmatter and generated index convention as the rules index, so it stays aligned with the package docs.

## Install into your project

Both skills are published inside the `@uilo/kit` package at `node_modules/@uilo/kit/skills/`: `uilo-kit` for English and `uilo-kit-zh-cn` for Chinese.

### 1. Install the package

```bash
pnpm add @uilo/kit
```

### 2. Copy the skill into your agent skills directory

Kilo Code reads project skills from `.kilo/skills/<name>/SKILL.md`. Other Agent Skills–compatible tools may use a different project skills directory; copy the same folder there. Copy the version you need, or copy both so agents can answer in either language:

```bash
mkdir -p .kilo/skills
cp -R node_modules/@uilo/kit/skills/uilo-kit .kilo/skills/          # English
cp -R node_modules/@uilo/kit/skills/uilo-kit-zh-cn .kilo/skills/   # Chinese
```

To follow package upgrades automatically, link the folders instead of copying them:

```bash
mkdir -p .kilo/skills
ln -sfn ../../node_modules/@uilo/kit/skills/uilo-kit .kilo/skills/uilo-kit
ln -sfn ../../node_modules/@uilo/kit/skills/uilo-kit-zh-cn .kilo/skills/uilo-kit-zh-cn
```

### 3. Verify

```bash
test -f .kilo/skills/uilo-kit/SKILL.md && test -f .kilo/skills/uilo-kit-zh-cn/SKILL.md && echo "skills ready"
ls .kilo/skills/uilo-kit/resources | head
ls .kilo/skills/uilo-kit-zh-cn/resources | head
```

If you copy the folder, rerun step 2 after upgrading `@uilo/kit`; a symlink picks up updates automatically.

### Alternative: get the skill from GitHub

If you do not want to take the skill from the npm package, clone the repository and copy the skill folders:

```bash
git clone --depth 1 https://github.com/UiloOrg/kit.git /tmp/uilo-kit
mkdir -p .kilo/skills
cp -R /tmp/uilo-kit/skills/uilo-kit .kilo/skills/
cp -R /tmp/uilo-kit/skills/uilo-kit-zh-cn .kilo/skills/
rm -rf /tmp/uilo-kit
```

Use the same verification commands as above. To use a specific branch or tag, add `--branch <name>` to `git clone`.

## Use it

Start a fresh agent session in your project and ask for UI work, for example:

```text
Build a settings form with an email input, a language select and a save button using Uilo Kit.
```

The agent loads `SKILL.md` for the user's language, locates the indexed resources and reads the relevant `resources/*.md` files before writing code. Examples import by package name (`@uilo/kit-button` or `@uilo/kit`), consume `--uilo-*` design tokens, and use components for overlays and dialogs.

## Regenerate the skill

For maintainers of this repository, the skill is generated from package directories and docs:

```bash
pnpm --filter @uilo/kit skill:gen
pnpm --filter @uilo/kit skill:check
```

`pnpm docs:gen` also regenerates the skill after syncing package READMEs. Do not edit `skills/uilo-kit` by hand; update the package README, i18n copy or `package.json`, then regenerate and commit the result.
