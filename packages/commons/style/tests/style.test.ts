import { describe, expect, it } from 'vitest';

import '../src/index';

describe('初始化样式', () => {
  it('加载 tokens 并应用基础 reset', () => {
    const root = getComputedStyle(document.documentElement);
    expect(root.getPropertyValue('--uilo-color-action-primary').trim()).not.toBe('');
    expect(root.getPropertyValue('--uilo-color-scrollbar-thumb').trim()).not.toBe('');
    expect(root.getPropertyValue('--uilo-color-scrollbar-thumb-hover').trim()).not.toBe('');
    expect(root.getPropertyValue('--uilo-scrollbar-size').trim()).not.toBe('');
    expect(getComputedStyle(document.body).margin).toBe('0px');
    expect(getComputedStyle(document.body).boxSizing).toBe('border-box');
  });
});
