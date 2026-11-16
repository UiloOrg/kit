import { describe, expect, it } from 'vitest';

import { isIncompleteError, isLikelyIncomplete } from '../../docs/.vitepress/playground/guard';

const sfc = (script: string, template = '<UDemo />'): string =>
  `<template>\n  ${template}\n</template>\n\n<script setup lang="ts">\n${script}\n</script>\n`;

describe('isLikelyIncomplete', () => {
  it('accepts a complete SFC', () => {
    expect(isLikelyIncomplete(sfc("import { UDemo } from '@uilo/kit-demo';"))).toBe(false);
  });

  it('rejects an empty document', () => {
    expect(isLikelyIncomplete('   ')).toBe(true);
  });

  it('detects an unfinished tag', () => {
    expect(isLikelyIncomplete('<template>\n  <UDemo\n</template>')).toBe(true);
    expect(isLikelyIncomplete('<template><UDemo>')).toBe(true);
  });

  it('detects an unfinished attribute', () => {
    expect(isLikelyIncomplete('<template><UDemo variant="</template>')).toBe(true);
  });

  it('detects unbalanced script braces and trailing operators', () => {
    expect(isLikelyIncomplete(sfc('const value = {'))).toBe(true);
    expect(isLikelyIncomplete(sfc('const value ='))).toBe(true);
    expect(isLikelyIncomplete(sfc('const value = 1 +\n'))).toBe(true);
  });

  it('detects an unclosed script block', () => {
    expect(isLikelyIncomplete(`<template><UDemo /></template>\n<script setup>`)).toBe(true);
  });

  it('detects an unfinished mustache', () => {
    expect(isLikelyIncomplete('<template>{{ label </template>')).toBe(true);
  });

  it('ignores brackets inside strings, comments and template text', () => {
    expect(isLikelyIncomplete(sfc("const text = '{ not a block }';"))).toBe(false);
    expect(isLikelyIncomplete(sfc('// { comment\nconst value = 1;'))).toBe(false);
    expect(isLikelyIncomplete('<template>价格 (元)</template>')).toBe(false);
  });
});

describe('isIncompleteError', () => {
  it('recognizes truncated template errors', () => {
    expect(isIncompleteError(new Error('Element is missing end tag.'))).toBe(true);
    expect(isIncompleteError(new Error('Unexpected EOF in tag.'))).toBe(true);
    expect(isIncompleteError(new Error('Interpolation end sign was not found.'))).toBe(true);
  });

  it('keeps real syntax errors visible', () => {
    expect(isIncompleteError(new Error('Unexpected token (1:9)'))).toBe(false);
    expect(isIncompleteError(new Error('Property "foo" was accessed during render'))).toBe(false);
  });
});
