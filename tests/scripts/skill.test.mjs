import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';

import { checkSkill, writeSkill } from '../../scripts/lib/skill.mjs';

const kitRoot = resolve(import.meta.dirname, '../..');

const writeJson = async (file, value) => {
  await mkdir(join(file, '..'), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`);
};

const writeText = async (file, value) => {
  await mkdir(join(file, '..'), { recursive: true });
  await writeFile(file, value);
};

const makeComponent = async (
  root,
  category,
  dir,
  { name, slug, title, zhTitle, description, zhDescription },
) => {
  const pkgDir = join(root, 'packages', category, dir);
  await writeJson(join(pkgDir, 'package.json'), { name, version: '0.1.0' });
  await writeJson(join(pkgDir, 'uilo.config.json'), {
    docs: {
      package: {
        kind: category === 'functions' ? 'library' : 'component',
        name: category === 'functions' ? name : title,
        slug,
        siteId: 'kit',
        sitePath: `components/${slug}`,
        since: '0.1.0',
      },
    },
  });
  await writeJson(join(pkgDir, 'src', 'i18n', 'en-US.json'), {
    'meta.title': title,
    'meta.description': description,
  });
  await writeJson(join(pkgDir, 'src', 'i18n', 'zh-CN.json'), {
    'meta.title': zhTitle,
    'meta.description': zhDescription,
  });
  await writeText(
    join(pkgDir, 'README.zh-CN.md'),
    `<p align="center"><img src="./logo.svg" /></p>

# ${zhTitle} ${name}

[English](README.md) | 简体中文

<!-- 自动生成，请勿手改；修改包内 \`content/zh-CN.md\` 后运行 \`pnpm docs:gen\`。 -->

${zhDescription}

- 分类：基础
- 起始版本：0.1.0
- 仓库：[UiloOrg/${slug}](https://github.com/UiloOrg/${slug})
- 文档：[docs](https://example.test/zh-CN/${slug})

## 安装

\`\`\`bash
pnpm add ${name}
\`\`\`

## 使用

\`\`\`ts
import { ${category === 'functions' ? 'copyText' : 'UButton'} } from '${name}';
\`\`\`
`,
  );
  await writeText(
    join(pkgDir, 'README.md'),
    `<p align="center"><img src="./logo.svg" /></p>

# ${title} ${name}

English | [简体中文](README.zh-CN.md)

<!-- Auto-generated. Do not edit; update \`content/zh-CN.md\` in this package, then run \`pnpm docs:gen\`. -->

${description}

- Category: Demo
- Since: 0.1.0
- Repository: [UiloOrg/${slug}](https://github.com/UiloOrg/${slug})
- Documentation: [docs](https://example.test/${slug})

## Install

\`\`\`bash
pnpm add ${name}
\`\`\`

## Usage

\`\`\`ts
import { ${category === 'functions' ? 'copyText' : 'UButton'} } from '${name}';
\`\`\`
`,
  );
  return pkgDir;
};

const makeProject = async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'uilo-kit-skill-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeJson(join(root, 'package.json'), { name: '@uilo/kit', version: '0.1.0' });
  await writeJson(join(root, 'uilo.config.json'), {
    docs: {
      package: {
        kind: 'guide',
        name: '@uilo/kit',
        slug: 'kit',
        siteId: 'kit',
        sitePath: '/',
        summary: { 'zh-CN': '演示组件库。', 'en-US': 'Demo component library.' },
        whenToUse: { 'zh-CN': '写页面时使用。', 'en-US': 'Use when writing pages.' },
      },
    },
  });
  await makeComponent(root, 'basic', 'button', {
    name: '@uilo/kit-button',
    slug: 'button',
    title: 'Button',
    zhTitle: '按钮',
    description: 'Primary action control.',
    zhDescription: '主要操作控件。',
  });
  await makeComponent(root, 'functions', 'clipboard', {
    name: '@uilo/kit-clipboard',
    slug: 'kit-clipboard',
    title: 'Clipboard',
    zhTitle: '剪贴板',
    description: 'Copy and read text.',
    zhDescription: '复制与读取文本。',
  });
  return root;
};

test('skill 扫描子包目录文档，生成双语主技能与子技能资源并复用 rules 索引约定', async (t) => {
  const root = await makeProject(t);
  const before = checkSkill(root);
  assert.ok(before.diagnostics.some((item) => item.includes('skills/uilo-kit/SKILL.md 未生成')));

  const fixes = writeSkill(root);
  assert.ok(fixes.some((fix) => fix.path === 'skills/uilo-kit/SKILL.md' && fix.action === 'write'));

  const skill = await readFile(join(root, 'skills/uilo-kit/SKILL.md'), 'utf8');
  assert.match(
    skill,
    /^---\nname: uilo-kit\ndescription: "Demo component library\. Use when writing pages\."\n---/,
  );
  assert.match(skill, /## How to use/);
  assert.match(skill, /### Basic\n\n- resources\/button\.md — Primary action control\./);
  assert.match(skill, /### Functions\n\n- resources\/kit-clipboard\.md — Copy and read text\./);
  assert.doesNotMatch(skill, /\| Name \|/);

  const zhSkill = await readFile(join(root, 'skills/uilo-kit-zh-cn/SKILL.md'), 'utf8');
  assert.match(zhSkill, /^---\nname: uilo-kit-zh-cn\ndescription: "演示组件库。写页面时使用。"/);
  assert.match(zhSkill, /## 使用方式/);
  assert.match(zhSkill, /### 基础\n\n- resources\/button\.md — 主要操作控件。/);

  const button = await readFile(join(root, 'skills/uilo-kit/resources/button.md'), 'utf8');
  assert.match(
    button,
    /^---\nname: uilo-kit-button\ndescription: "Primary action control\."\n---\n# Button Button/,
  );
  assert.match(button, /- Package: `@uilo\/kit-button`/);
  assert.doesNotMatch(button, /Auto-generated/);
  assert.doesNotMatch(button, /- Category: Demo/);
  assert.match(button, /## Install/);

  const zhButton = await readFile(join(root, 'skills/uilo-kit-zh-cn/resources/button.md'), 'utf8');
  assert.match(zhButton, /^---\nname: uilo-kit-zh-cn-button\ndescription: "主要操作控件。"/);
  assert.match(zhButton, /- 包：`@uilo\/kit-button`/);
  assert.match(zhButton, /## 安装/);

  const checked = checkSkill(root);
  assert.deepEqual(checked.diagnostics, []);
  assert.equal(checked.skillCountVariants, 2);
  assert.equal(checked.skillCount, 4);
  assert.deepEqual(writeSkill(root), []);
});

test('skill 检测过期、孤立资源；支持 dry-run 与清理', async (t) => {
  const root = await makeProject(t);
  writeSkill(root);

  await writeText(join(root, 'skills/uilo-kit/resources/stale.md'), '# stale\n');
  await writeText(join(root, 'skills/uilo-kit-zh-cn/resources/stale.md'), '# stale\n');
  const stale = checkSkill(root);
  assert.ok(stale.diagnostics.some((item) => item.includes('skills/uilo-kit/resources/stale.md')));
  assert.ok(
    stale.diagnostics.some((item) => item.includes('skills/uilo-kit-zh-cn/resources/stale.md')),
  );

  const dry = writeSkill(root, { dryRun: true });
  assert.ok(dry.some((fix) => fix.path === 'skills/uilo-kit/SKILL.md' || fix.action === 'delete'));
  assert.equal(existsSync(join(root, 'skills/uilo-kit/resources/stale.md')), true);

  writeSkill(root);
  assert.equal(existsSync(join(root, 'skills/uilo-kit/resources/stale.md')), false);
  assert.equal(existsSync(join(root, 'skills/uilo-kit-zh-cn/resources/stale.md')), false);

  await writeText(join(root, 'packages/basic/button/README.md'), '# Changed\n\nNew docs.\n');
  const outdated = checkSkill(root);
  assert.ok(
    outdated.diagnostics.some((item) => item.includes('resources/button.md 与子包文档不一致')),
  );
  writeSkill(root);
  assert.match(
    await readFile(join(root, 'skills/uilo-kit/resources/button.md'), 'utf8'),
    /New docs\./,
  );
});

test('gen-skill CLI 默认写入，--check 只读校验', async (t) => {
  const root = await makeProject(t);
  const script = join(kitRoot, 'scripts', 'gen-skill.mjs');
  const checkBefore = spawnSync(process.execPath, [script, '--root', root, '--check'], {
    encoding: 'utf8',
  });
  assert.equal(checkBefore.status, 1);
  assert.match(checkBefore.stderr, /skills\/uilo-kit\/SKILL\.md 未生成/);

  const gen = spawnSync(process.execPath, [script, '--root', root], { encoding: 'utf8' });
  assert.equal(gen.status, 0, gen.stderr);
  const checkAfter = spawnSync(process.execPath, [script, '--root', root, '--check'], {
    encoding: 'utf8',
  });
  assert.equal(checkAfter.status, 0, checkAfter.stderr);
  assert.match(checkAfter.stdout, /2 个语言版本，4 条索引/);
});
