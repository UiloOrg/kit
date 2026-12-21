# @uilo/kit

English | [简体中文](https://github.com/UiloOrg/kit/blob/main/README.zh-CN.md)

Uilo Kit component and capability library: components, functions and composables.

**When to use**：Use when building or editing pages, forms, tables, dialogs, navigation or styles in a project that uses @uilo/kit.

- Category: UI Kit
- Since: 0.2.1
- Repository: [UiloOrg/kit](https://github.com/UiloOrg/kit)
- Documentation: [uiloorg.github.io/kit/](https://uiloorg.github.io/kit/)

- Component categories: Basic, Form, Feedback, Layout, Navigation, Overlay, Data
- Library categories: Commons, Functions, Hooks
- See the [components overview](https://uiloorg.github.io/kit/components/) for the complete package list by category

## Install on demand

```bash
pnpm add @uilo/kit-button
```

## AI agent skill

`@uilo/kit` ships English and Chinese Agent Skills–compatible component library skills under `skills/uilo-kit` and `skills/uilo-kit-zh-cn`: each `SKILL.md` indexes every component and capability, and each `resources/*.md` file is a sub-skill with its own APIs and examples.

```bash
pnpm add @uilo/kit
mkdir -p .kilo/skills
cp -R node_modules/@uilo/kit/skills/uilo-kit .kilo/skills/          # English
cp -R node_modules/@uilo/kit/skills/uilo-kit-zh-cn .kilo/skills/   # Chinese
```

Or link them so they follow package upgrades:

```bash
mkdir -p .kilo/skills
ln -sfn ../../node_modules/@uilo/kit/skills/uilo-kit .kilo/skills/uilo-kit
ln -sfn ../../node_modules/@uilo/kit/skills/uilo-kit-zh-cn .kilo/skills/uilo-kit-zh-cn
```

Copy the version you need (or both) into your agent's project skills directory if it is not `.kilo/skills`. See the [AI agent skill guide](https://uiloorg.github.io/kit/guide/agent-skill) for details and verification.

Or copy the skills from the GitHub repository without using the npm package:

```bash
git clone --depth 1 https://github.com/UiloOrg/kit.git /tmp/uilo-kit
mkdir -p .kilo/skills
cp -R /tmp/uilo-kit/skills/uilo-kit .kilo/skills/
cp -R /tmp/uilo-kit/skills/uilo-kit-zh-cn .kilo/skills/
rm -rf /tmp/uilo-kit
```

See the [AI agent skill guide](https://uiloorg.github.io/kit/guide/agent-skill) for branch/tag usage and verification.

## Documentation

Component APIs, examples, playground and theme customization: https://uiloorg.github.io/kit/ .
