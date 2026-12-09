import { afterEach, describe, expect, it } from 'vitest';

import { DEFAULT_UILO_STYLE_MODE, getStyleMode, setStyleMode } from '../src/index';

const root = document.documentElement;

afterEach(() => {
  root.removeAttribute('data-uilo-style');
});

describe('初始化样式', () => {
  it('始终加载 tokens 变量', () => {
    const style = getComputedStyle(root);
    expect(style.getPropertyValue('--uilo-color-action-primary').trim()).not.toBe('');
    expect(style.getPropertyValue('--uilo-color-scrollbar-thumb').trim()).not.toBe('');
    expect(style.getPropertyValue('--uilo-color-scrollbar-thumb-hover').trim()).not.toBe('');
    expect(style.getPropertyValue('--uilo-scrollbar-size').trim()).not.toBe('');
  });

  it('默认只初始化 kit 组件，不改宿主站点', () => {
    const host = document.createElement('div');
    document.body.append(host);
    expect(getComputedStyle(host).boxSizing).toBe('content-box');
    host.remove();

    const button = document.createElement('button');
    button.className = 'u-button';
    button.textContent = 'kit';
    document.body.append(button);
    expect(getComputedStyle(button).boxSizing).toBe('border-box');
    button.remove();
  });

  it('配置 global 后才初始化整站', () => {
    root.dataset.uiloStyle = 'global';

    const host = document.createElement('div');
    document.body.append(host);
    expect(getComputedStyle(host).boxSizing).toBe('border-box');
    host.remove();
  });

  it('焦点外圈默认关闭', () => {
    expect(getComputedStyle(root).getPropertyValue('--uilo-focus-ring-width').trim()).toBe('0');

    const button = document.createElement('button');
    button.className = 'u-button';
    button.textContent = 'focus';
    document.body.append(button);
    button.focus();

    expect(getComputedStyle(button).outlineStyle).toBe('none');
    button.remove();
  });

  it('滚动条默认不接管，仅显式 opt-in 时使用细轨', () => {
    const plain = document.createElement('div');
    document.body.append(plain);
    expect(getComputedStyle(plain).scrollbarWidth).toBe('auto');
    plain.remove();

    const thin = document.createElement('div');
    thin.setAttribute('data-uilo-scrollbar', 'thin');
    document.body.append(thin);
    expect(getComputedStyle(thin).scrollbarWidth).toBe('thin');
    thin.remove();
  });

  it('导出样式作用域接口并可恢复', () => {
    expect(DEFAULT_UILO_STYLE_MODE).toBe('scoped');
    expect(getStyleMode()).toBe('scoped');

    const restore = setStyleMode('global');
    expect(getStyleMode()).toBe('global');
    expect(root.getAttribute('data-uilo-style')).toBe('global');

    restore();
    expect(getStyleMode()).toBe('scoped');
    expect(root.hasAttribute('data-uilo-style')).toBe(false);
  });
});
