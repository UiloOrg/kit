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

  it('为键盘焦点提供默认焦点环', () => {
    const button = document.createElement('button');
    button.textContent = 'focus';
    document.body.append(button);
    button.focus();

    expect(button.matches(':focus-visible')).toBe(true);
    const style = getComputedStyle(button);
    expect(style.outlineStyle).toBe('solid');
    expect(style.outlineWidth).toBe('2px');
    expect(style.outlineOffset).toBe('2px');
    expect(style.outlineColor).not.toBe('');

    button.remove();
  });
});
