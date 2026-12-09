import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, it } from 'node:test';

const kitRoot = resolve(import.meta.dirname, '../..');
const script = join(kitRoot, 'scripts/sync-components.mjs');
const DOC = 'docs/kit-component-coverage.md';

const writeJson = (file, value) => writeFile(file, `${JSON.stringify(value, null, 2)}\n`);

const docText = (gapRows = '') => `# 覆盖矩阵

<!-- components:implemented:start -->
<!-- components:implemented:end -->

<!-- components:gaps:start -->

| 组件 | 状态 | 参考实现 | 优先级 | 说明 |
| --- | --- | --- | --- | --- |
${gapRows}
<!-- components:gaps:end -->
`;

const makeFixture = async (t, gapRows) => {
  const root = await mkdtemp(join(tmpdir(), 'uilo-kit-sync-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const dir of [
    'src',
    'docs',
    'packages/basic/foo',
    'packages/form/bar-baz',
    'packages/commons/config',
  ]) {
    await mkdir(join(root, dir), { recursive: true });
  }
  await writeJson(join(root, 'package.json'), {
    name: '@uilo/kit',
    dependencies: { '@uilo/kit-gone': '^0.1.0', vue: '^3.5.0' },
  });
  await writeFile(join(root, 'src/index.ts'), '');
  await writeFile(join(root, DOC), docText(gapRows));
  await writeJson(join(root, 'packages/basic/foo/package.json'), {
    name: '@uilo/kit-foo',
    version: '0.2.0',
  });
  await writeJson(join(root, 'packages/form/bar-baz/package.json'), {
    name: '@uilo/kit-bar-baz',
    version: '0.3.0',
  });
  await writeJson(join(root, 'packages/commons/config/package.json'), {
    name: '@uilo/kit-config',
    version: '0.1.0',
  });
  return root;
};

const run = (root, ...args) =>
  execFileSync(process.execPath, [script, '--root', root, ...args], { encoding: 'utf8' });

const runFails = (root, ...args) => {
  try {
    run(root, ...args);
  } catch (error) {
    return `${error.stdout ?? ''}${error.stderr ?? ''}`;
  }
  assert.fail('预期脚本失败，实际通过');
};

describe('组件目录同步', () => {
  it('同步导出、依赖与已实现表，并移除失效依赖', async (t) => {
    const root = await makeFixture(t);
    run(root);

    const index = await readFile(join(root, 'src/index.ts'), 'utf8');
    for (const name of ['kit-foo', 'kit-bar-baz', 'kit-config']) {
      assert.match(index, new RegExp(`export \\* from '@uilo/${name}';`));
    }
    assert.doesNotMatch(index, /kit-gone/);

    const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
    assert.equal(pkg.dependencies['@uilo/kit-foo'], '^0.2.0');
    assert.equal(pkg.dependencies['@uilo/kit-config'], '^0.1.0');
    assert.equal(pkg.dependencies.vue, '^3.5.0');
    assert.equal(pkg.dependencies['@uilo/kit-gone'], undefined);

    const doc = await readFile(join(root, DOC), 'utf8');
    assert.match(doc, /\| basic \| foo \| @uilo\/kit-foo \|/);
    assert.match(doc, /\| form \| bar-baz \| @uilo\/kit-bar-baz \|/);
    assert.doesNotMatch(doc, /kit-config \|/);
  });

  it('连续同步幂等', async (t) => {
    const root = await makeFixture(t);
    run(root);
    const snapshot = async () =>
      Promise.all(
        ['package.json', 'src/index.ts', DOC].map((file) => readFile(join(root, file), 'utf8')),
      );
    const first = await snapshot();
    run(root);
    assert.deepEqual(await snapshot(), first);
  });

  it('--check 发现漂移时失败且不写回', async (t) => {
    const root = await makeFixture(t);
    run(root);
    const indexFile = join(root, 'src/index.ts');
    await writeFile(indexFile, '');
    const output = runFails(root, '--check');
    assert.match(output, /缺少导出：@uilo\/kit-foo/);
    assert.equal(await readFile(indexFile, 'utf8'), '');
  });

  it('已实现表与目录不一致时 --check 失败', async (t) => {
    const root = await makeFixture(t);
    run(root);
    const docFile = join(root, DOC);
    const doc = await readFile(docFile, 'utf8');
    await writeFile(docFile, doc.replace('| basic | foo | @uilo/kit-foo |\n', ''));
    const output = runFails(root, '--check');
    assert.match(output, /已实现表缺少：basic\/foo\/@uilo\/kit-foo/);
  });
});

describe('缺口表规则', () => {
  it('拦截非法优先级、无效覆盖与缺少触发条件的暂缓项', async (t) => {
    const root = await makeFixture(
      t,
      [
        '| MissingOne | missing | Ant | P3 | 待补 |',
        '| CoveredOne | covered | @uilo/kit-nope | - | 由它承担 |',
        '| DeferredOne | deferred | - | - | 暂缓 |',
      ].join('\n'),
    );
    const output = runFails(root, '--check');
    assert.match(output, /优先级非法：MissingOne/);
    assert.match(output, /参考实现不是已实现包：CoveredOne/);
    assert.match(output, /必须写明触发条件：DeferredOne/);
  });

  it('合法的缺口表通过', async (t) => {
    const root = await makeFixture(
      t,
      [
        '| MissingOne | missing | Ant/Element | P0 | 日期选择 |',
        '| CoveredOne | covered | @uilo/kit-foo | - | 由 Foo 承担 |',
        '| DeferredOne | deferred | - | - | 触发：出现真实需求时再评估 |',
      ].join('\n'),
    );
    run(root);
    const output = run(root, '--check');
    assert.match(output, /组件注册校验通过/);
  });
});
