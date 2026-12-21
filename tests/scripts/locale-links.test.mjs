import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import test from 'node:test';

const kitRoot = resolve(import.meta.dirname, '../..');
const componentsDir = join(kitRoot, 'docs/.vitepress/components');

test('文档站组件统一用 useLocalePath 自动补语言前缀与站点 base', async () => {
  const helper = await readFile(join(componentsDir, 'use-locale-path.ts'), 'utf8');
  assert.match(helper, /useData\(\)/);
  assert.match(helper, /withBase\(withLocale\(/);

  const files = (await readdir(join(componentsDir, 'home'))).filter((name) =>
    name.endsWith('.vue'),
  );
  for (const name of files) {
    const source = await readFile(join(componentsDir, 'home', name), 'utf8');
    if (!source.includes('useLocalePath')) continue;
    assert.match(source, /from '\.\.\/use-locale-path'/, `${name} 应复用共享 useLocalePath`);
    assert.doesNotMatch(
      source,
      /useLocalePath\(\)\s*;?\s*\n?[^]*?\/zh-CN\//,
      `${name} 不应手写语言前缀`,
    );
  }
});
