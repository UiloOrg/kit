# AI 组件库 Skill

`@uilo/kit` 内置中英双语的兼容 Agent Skills 规范组件库 skill：根 `SKILL.md` 索引全部组件与能力，每个子包在 `resources/<slug>.md` 提供包含安装、示例与 API 的子技能。编码代理可以按索引只打开需要的组件文档，而不是凭记忆猜测 API。

## 包含内容

```text
skills/
├── uilo-kit/                # 英文版（默认）
│   ├── SKILL.md             # 触发说明 + 按分类组织的索引
│   └── resources/
│       ├── button.md        # 子技能：UButton 安装、示例与 API
│       ├── badge.md
│       └── ...
└── uilo-kit-zh-cn/          # 中文版
    ├── SKILL.md
    └── resources/
        └── ...
```

- 英文版在 `skills/uilo-kit`，中文版在 `skills/uilo-kit-zh-cn`，两者组件覆盖与资源结构一致。
- 根技能按分类列出每个组件与库的包名、简介和相对资源路径。
- 每个资源文件都是独立子技能，带自己的 `name` 与 `description` frontmatter，由子包 README、`package.json` 与 i18n 元数据生成。
- skill 由仓库内 `pnpm skill:gen` / `pnpm skill:check` 生成与校验，沿用 rules 索引的 Skill frontmatter 与生成索引约定，始终与子包文档保持一致。

## 接入到你的项目

两个版本的 skill 随 `@uilo/kit` 发布，位于 `node_modules/@uilo/kit/skills/`：英文版为 `uilo-kit`，中文版为 `uilo-kit-zh-cn`。

### 1. 安装包

```bash
pnpm add @uilo/kit
```

### 2. 复制到代理的 skills 目录

Kilo Code 从项目目录 `.kilo/skills/<name>/SKILL.md` 读取项目 skill。其它兼容 Agent Skills 的工具使用各自的项目 skills 目录，把同一个文件夹复制过去即可。可按需复制英文或中文版本，也可以两个都复制，让代理按提问语言选择：

```bash
mkdir -p .kilo/skills
cp -R node_modules/@uilo/kit/skills/uilo-kit .kilo/skills/          # 英文版
cp -R node_modules/@uilo/kit/skills/uilo-kit-zh-cn .kilo/skills/   # 中文版
```

如果希望跟随包升级自动更新，改用相对软链：

```bash
mkdir -p .kilo/skills
ln -sfn ../../node_modules/@uilo/kit/skills/uilo-kit .kilo/skills/uilo-kit
ln -sfn ../../node_modules/@uilo/kit/skills/uilo-kit-zh-cn .kilo/skills/uilo-kit-zh-cn
```

### 3. 验证

```bash
test -f .kilo/skills/uilo-kit/SKILL.md && test -f .kilo/skills/uilo-kit-zh-cn/SKILL.md && echo "skills ready"
ls .kilo/skills/uilo-kit/resources | head
ls .kilo/skills/uilo-kit-zh-cn/resources | head
```

复制方式在升级 `@uilo/kit` 后需要重跑第 2 步；软链会自动跟随更新。

### 或者从 GitHub 获取

如果不想从 npm 包里取 skill，可以直接克隆仓库再复制 skill 目录：

```bash
git clone --depth 1 https://github.com/UiloOrg/kit.git /tmp/uilo-kit
mkdir -p .kilo/skills
cp -R /tmp/uilo-kit/skills/uilo-kit .kilo/skills/
cp -R /tmp/uilo-kit/skills/uilo-kit-zh-cn .kilo/skills/
rm -rf /tmp/uilo-kit
```

校验命令与上面相同；需要指定分支或 tag 时给 `git clone` 加上 `--branch <name>`。

## 使用方式

在项目中开启新的代理会话，直接描述界面需求，例如：

```text
用 Uilo Kit 做一个设置表单：邮箱输入框、语言选择器和保存按钮。
```

代理会按语言加载对应的 `SKILL.md`，按索引定位并阅读相关 `resources/*.md` 后再写代码。示例统一按包名导入（`@uilo/kit-button` 或 `@uilo/kit`），样式只消费 `--uilo-*` 设计变量，浮层与弹窗使用组件提供的 API。

## 重新生成

仓库维护者在包目录与文档更新后重新生成：

```bash
pnpm --filter @uilo/kit skill:gen
pnpm --filter @uilo/kit skill:check
```

`pnpm docs:gen` 在同步子包 README 后也会自动重新生成 skill。不要手改 `skills/uilo-kit`；修改子包 README、i18n 文案或 `package.json` 后重新生成并提交产物。
