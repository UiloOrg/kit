import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { readComponentDisplayName } from '../../scripts/component-meta.mjs';
import { generateChangelogPages } from '../../scripts/gen-changelog-pages.mjs';
import { generatePlaygroundMeta } from '../../scripts/gen-playground-meta.mjs';
import { findPackageMetaBySlug, packageNameOf } from '../../scripts/lib/kit-package-identity.mjs';
import { collectKitPackages } from '../../scripts/lib/kit-packages.mjs';
import { buildDocsPipelineSteps } from '../../scripts/lib/docs-pipeline.mjs';

const writeJson = async (file, value) => {
  await mkdir(join(file, '..'), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
};

const writeText = async (file, text) => {
  await mkdir(join(file, '..'), { recursive: true });
  await writeFile(file, text, 'utf8');
};

const makeTempRoot = async (t, prefix = 'uilo-kit-docs-meta-') => {
  const root = await mkdtemp(join(tmpdir(), prefix));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
};

const makeComponentFixture = async (
  root,
  category,
  dir,
  { componentName = 'UButton', en = 'Button', zh = '按钮', slug = dir } = {},
) => {
  const packageDir = join(root, 'packages', category, dir);
  await writeJson(join(packageDir, 'package.json'), {
    name: `@uilo/kit-${dir}`,
    version: '0.2.0',
  });
  await writeJson(join(packageDir, 'uilo.config.json'), {
    docs: {
      package: {
        kind: 'component',
        name: componentName,
        slug,
        siteId: 'kit',
        sitePath: `components/${slug}`,
        since: '0.1.0',
      },
    },
  });
  await writeJson(join(packageDir, 'src', 'i18n', 'en-US.json'), { 'meta.title': en });
  await writeJson(join(packageDir, 'src', 'i18n', 'zh-CN.json'), { 'meta.title': zh });
  return packageDir;
};

describe('文档显示名与包身份', () => {
  it('显示名与组件页一致，更新日志沿用 locale 与回退', async (t) => {
    const root = await makeTempRoot(t);
    const dir = await makeComponentFixture(root, 'basic', 'button', {
      componentName: 'UButton',
      en: 'Button',
      zh: '按钮',
    });
    assert.deepEqual(readComponentDisplayName(dir), {
      en: 'UButton Button',
      zh: 'UButton 按钮',
    });

    generateChangelogPages({ root });
    const en = await readFile(join(root, 'docs', 'changelog', 'button.md'), 'utf8');
    const zh = await readFile(join(root, 'docs', 'zh-CN', 'changelog', 'button.md'), 'utf8');
    assert.match(en, /# UButton Button changelog/);
    assert.match(zh, /# UButton 按钮 更新日志/);
  });

  it('包身份从 package.json 与 uilo.config 生成一致 slug，并保留类库 kit-* 约定', async (t) => {
    const root = await makeTempRoot(t);
    await makeComponentFixture(root, 'basic', 'button', {
      componentName: 'UButton',
      slug: 'button',
    });
    const canvasDir = join(root, 'packages', 'functions', 'canvas');
    await writeJson(join(canvasDir, 'package.json'), {
      name: '@uilo/kit-canvas',
      version: '0.1.3',
    });
    await writeJson(join(canvasDir, 'uilo.config.json'), {
      docs: {
        package: {
          kind: 'library',
          name: '@uilo/kit-canvas',
          slug: 'kit-canvas',
          siteId: 'kit',
          sitePath: 'components/kit-canvas',
        },
      },
    });

    const packages = collectKitPackages(root);
    const button = packages.find((item) => item.category === 'basic' && item.dir === 'button');
    const canvas = packages.find((item) => item.category === 'functions' && item.dir === 'canvas');
    assert.equal(button.packageName, '@uilo/kit-button');
    assert.equal(button.slug, 'button');
    assert.equal(button.componentName, 'UButton');
    assert.equal(canvas.packageName, '@uilo/kit-canvas');
    assert.equal(canvas.slug, 'kit-canvas');
    assert.equal(canvas.componentName, null);

    const meta = packages.map((item) => ({
      package: item.packageName,
      category: item.category,
      dir: item.dir,
      slug: item.slug,
      kind: item.kind,
    }));
    assert.equal(packageNameOf(meta, 'functions', 'canvas'), '@uilo/kit-canvas');
    assert.equal(findPackageMetaBySlug(meta, 'kit-canvas')?.dir, 'canvas');
    assert.equal(findPackageMetaBySlug(meta, 'button')?.package, '@uilo/kit-button');
  });
});

describe('演练场 API 元数据', () => {
  it('从真实 SFC 提取 Props/Emits/Slots，支持导入类型、继承与交集', async (t) => {
    const root = await makeTempRoot(t, 'uilo-kit-playground-meta-');
    const buttonDir = join(root, 'packages', 'basic', 'button');
    await writeJson(join(buttonDir, 'package.json'), {
      name: '@uilo/kit-button',
      version: '0.2.0',
    });
    await writeJson(join(buttonDir, 'uilo.config.json'), {
      docs: {
        package: {
          kind: 'component',
          name: 'UButton',
          slug: 'button',
          siteId: 'kit',
          sitePath: 'components/button',
        },
      },
    });
    await writeText(
      join(buttonDir, 'src', 'index.ts'),
      "export { default as UButton } from './UButton.vue';\n",
    );
    await writeText(
      join(buttonDir, 'src', 'base.ts'),
      `export type ButtonSize = 'sm' | 'md' | 'lg';\n\nexport interface BaseProps {\n  disabled?: boolean;\n}\n`,
    );
    await writeText(
      join(buttonDir, 'src', 'shared.vue'),
      `<script lang="ts">\nexport interface SharedProps {\n  round?: boolean;\n}\nexport type ExtraSlots = {\n  icon?: () => unknown;\n};\n</script>\n`,
    );
    await writeText(
      join(buttonDir, 'src', 'UButton.vue'),
      `<script lang="ts">
import type { ExtraSlots, SharedProps } from './shared.vue';
import type { BaseProps, ButtonSize } from './base';

interface VariantProps {
  variant?: 'primary' | 'secondary' | ButtonSize;
}

export interface Props extends BaseProps, SharedProps, VariantProps {
  loading?: boolean;
  label?: string;
}

export interface Emits {
  click: [event: MouseEvent];
  'update:modelValue': [value: string];
}

export interface Slots extends ExtraSlots {
  default: () => unknown;
  'icon-right': () => unknown;
}
</script>

<script setup lang="ts">
const props = withDefaults(defineProps<Props>(), {});
void props;
</script>

<template><button><slot /></button></template>
`,
    );

    const result = await generatePlaygroundMeta({ root });
    const button = result.components.find((item) => item.name === 'UButton');
    assert.ok(button, '缺少 UButton 元数据');
    assert.equal(button.package, '@uilo/kit-button');
    assert.deepEqual(
      button.props.map((item) => item.name),
      ['disabled', 'round', 'variant', 'loading', 'label'],
    );
    assert.deepEqual(button.props.find((item) => item.name === 'variant')?.values, [
      'primary',
      'secondary',
      'sm',
      'md',
      'lg',
    ]);
    assert.deepEqual(button.props.find((item) => item.name === 'disabled')?.values, [
      'true',
      'false',
    ]);
    assert.deepEqual(button.events, ['click', 'update:modelValue']);
    assert.deepEqual(button.slots, ['icon', 'default', 'icon-right']);
    assert.deepEqual(result.packageMeta, [
      {
        package: '@uilo/kit-button',
        category: 'basic',
        dir: 'button',
        slug: 'button',
        kind: 'component',
      },
    ]);

    const metaFile = join(root, 'docs', '.vitepress', 'playground', 'meta.ts');
    assert.ok(existsSync(metaFile));
    const source = await readFile(metaFile, 'utf8');
    assert.match(source, /export const components: ComponentMeta\[\]/);
    assert.match(source, /export const packageMeta: PackageMeta\[\]/);
    assert.match(source, /"disabled"/);
  });
});

describe('文档生成编排', () => {
  it('全量与差量共用同一顺序，差量步骤正确透传 --only', () => {
    const full = buildDocsPipelineSteps({ kitRoot: '/fixture', only: [] });
    const delta = buildDocsPipelineSteps({ kitRoot: '/fixture', only: 'basic/button' });
    const order = [
      'playground-meta',
      'uilo-press',
      'agent-md',
      'verify-docs',
      'sync-readmes',
      'skill',
      'gen-report-pages',
      'gen-changelog-pages',
      'add-component-report-links',
      'prettier',
    ];
    assert.deepEqual(
      full.map((step) => step.id),
      order,
    );
    assert.deepEqual(
      delta.map((step) => step.id),
      order,
    );
    for (const step of full) {
      assert.equal(step.args.includes('--only'), false, `${step.id} 全量不应带 --only`);
    }
    for (const id of [
      'uilo-press',
      'sync-readmes',
      'gen-report-pages',
      'gen-changelog-pages',
      'add-component-report-links',
    ]) {
      const step = delta.find((item) => item.id === id);
      assert.ok(step, `缺少步骤 ${id}`);
      const index = step.args.indexOf('--only');
      assert.ok(index >= 0, `${id} 应透传 --only`);
      assert.equal(
        step.args[index + 1],
        id === 'uilo-press' || id === 'sync-readmes' ? 'basic/button' : 'button',
      );
    }
  });
});
