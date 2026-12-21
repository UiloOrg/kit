Uilo 前端能力套件的聚合入口，覆盖组件（components）、组合式函数（hooks）、前端函数（functions）与通用基础库（commons）。每个子库都是独立的 Git 仓与 npm 包（`@uilo/kit-*`），可单独安装，也可通过本包一次性引入。

- 组件分类：基础、表单、反馈、布局、导航、浮层、数据
- 库分类：通用、函数、组合式函数
- 各分类下的完整包清单见[组件库总览](https://uiloorg.github.io/kit/zh-CN/components/)

## 按需安装

```bash
pnpm add @uilo/kit-button
```

## AI 组件库 Skill

`@uilo/kit` 在 `skills/uilo-kit`（英文）与 `skills/uilo-kit-zh-cn`（中文）内置兼容 Agent Skills 规范的双语组件库 skill：各版本 `SKILL.md` 均按分类索引全部组件与能力，每个 `resources/*.md` 都是带完整 API 与示例的子技能。

```bash
pnpm add @uilo/kit
mkdir -p .kilo/skills
cp -R node_modules/@uilo/kit/skills/uilo-kit .kilo/skills/          # 英文版
cp -R node_modules/@uilo/kit/skills/uilo-kit-zh-cn .kilo/skills/   # 中文版
```

也可以使用相对软链，自动跟随包升级：

```bash
mkdir -p .kilo/skills
ln -sfn ../../node_modules/@uilo/kit/skills/uilo-kit .kilo/skills/uilo-kit
ln -sfn ../../node_modules/@uilo/kit/skills/uilo-kit-zh-cn .kilo/skills/uilo-kit-zh-cn
```

如果使用的代理工具不读取 `.kilo/skills`，按需要把英文版、中文版或两者复制到其项目 skills 目录即可。完整步骤与验证方式见 [AI 组件库 Skill 指南](https://uiloorg.github.io/kit/zh-CN/guide/agent-skill)。

也可以不通过 npm 包，直接从 GitHub 仓库获取 skill：

```bash
git clone --depth 1 https://github.com/UiloOrg/kit.git /tmp/uilo-kit
mkdir -p .kilo/skills
cp -R /tmp/uilo-kit/skills/uilo-kit .kilo/skills/
cp -R /tmp/uilo-kit/skills/uilo-kit-zh-cn .kilo/skills/
rm -rf /tmp/uilo-kit
```

指定分支或 tag 的用法与校验方式见 [AI 组件库 Skill 指南](https://uiloorg.github.io/kit/zh-CN/guide/agent-skill)。

## 文档站

组件 API、示例、演练场与主题定制见 https://uiloorg.github.io/kit/ 。
