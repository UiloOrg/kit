import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import test from 'node:test';

import { patchMonacoNls } from '../../docs/.vitepress/playground/monaco-nls-transform.mjs';

const require = createRequire(import.meta.url);
const bundlePath = join(
  dirname(require.resolve('@vue/repl/package.json')),
  'dist/monaco-editor.js',
);
const bundle = readFileSync(bundlePath, 'utf8');
const patched = patchMonacoNls(bundle);
const dictionary = readFileSync(
  new URL('../../docs/.vitepress/playground/monaco-nls.zh.ts', import.meta.url),
  'utf8',
);

const compile = (name, pattern, lookup = () => '') => {
  const match = patched.match(pattern);
  assert.ok(match, `未找到 ${name} 实现`);
  const format = match[0].match(/_format\$\d+/)[0];
  return new Function(format, 'lookupMessage', `${match[0]}; return ${name};`)(
    (message) => message,
    lookup,
  );
};

test('Monaco NLS 补丁同时覆盖 localize 与 localize2', () => {
  assert.equal(patched.match(/__UILO_MONACO_NLS__/g)?.length, 2);
});

test('Monaco NLS 补丁按词典翻译，缺词回退英文', () => {
  const localize = compile(
    'localize',
    /function localize\(data, message, \.\.\.args\) \{[\s\S]*?\n\}/,
    (_index, fallback) => `num:${fallback}`,
  );
  globalThis.__UILO_MONACO_NLS__ = { 'demo.key': '演示' };
  assert.equal(localize('demo.key', 'Demo'), '演示');
  assert.equal(localize('missing.key', 'Missing'), 'Missing');
  assert.equal(localize(1, 'Numeric'), 'num:Numeric');
  globalThis.__UILO_MONACO_NLS__ = undefined;
  assert.equal(localize('demo.key', 'Demo'), 'Demo');
});

test('Monaco NLS 补丁保留 localize2 原文', () => {
  const localize2 = compile(
    'localize2',
    /function localize2\(data, originalMessage, \.\.\.args\) \{[\s\S]*?\n\}/,
  );
  globalThis.__UILO_MONACO_NLS__ = { 'demo.key': '演示' };
  assert.deepEqual(localize2('demo.key', 'Demo'), { value: '演示', original: 'Demo' });
  globalThis.__UILO_MONACO_NLS__ = undefined;
});

test('Monaco 实现变化时补丁直接失败', () => {
  assert.throws(() => patchMonacoNls('function localize() {}'), /Monaco NLS patch failed/);
});

test('右键菜单与 Peek 子菜单文案已收录', () => {
  const keys = [
    'actions.goToDecl.label',
    'actions.goToDeclaration.label',
    'actions.goToTypeDefinition.label',
    'actions.goToImplementation.label',
    'goToReferences.label',
    'quickOutlineActionLabel',
    'peek.submenu',
    'actions.previewDecl.label',
    'actions.peekDecl.label',
    'actions.peekTypeDefinition.label',
    'actions.peekImplementation.label',
    'references.action.label',
    'rename.label',
    'changeAll.label',
    'formatDocument.label',
    'actions.clipboard.cutLabel',
    'actions.clipboard.copyLabel',
    'actions.clipboard.pasteLabel',
    'quickCommandActionLabel',
  ];
  for (const key of keys) {
    assert.ok(
      dictionary.includes(`${key}:`) || dictionary.includes(`'${key}':`),
      `缺少词典项：${key}`,
    );
  }
});
