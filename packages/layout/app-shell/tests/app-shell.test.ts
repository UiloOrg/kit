import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '../src';

describe('UAppShell', () => {
  it('含页头时自动纵向排列', () => {
    const wrapper = mount(UAppShell, {
      slots: { default: () => [h(UAppHeader), h(UAppMain)] },
    });
    expect(wrapper.find('.u-app-shell').classes()).toContain('u-app-shell--vertical');
  });

  it('仅侧栏与主内容时横向排列', () => {
    const wrapper = mount(UAppShell, {
      slots: { default: () => [h(UAppAside), h(UAppMain)] },
    });
    expect(wrapper.find('.u-app-shell').classes()).not.toContain('u-app-shell--vertical');
  });

  it('direction 可显式覆盖自动判断', () => {
    const wrapper = mount(UAppShell, {
      props: { direction: 'horizontal' },
      slots: { default: () => [h(UAppHeader)] },
    });
    expect(wrapper.find('.u-app-shell').classes()).not.toContain('u-app-shell--vertical');
  });

  it('页头与页脚高度、侧栏宽度可配置', () => {
    const header = mount(UAppHeader, { props: { height: '48px' } });
    expect(header.find('.u-app-header').attributes('style')).toContain('height: 48px');

    const footer = mount(UAppFooter, { props: { height: '32px' } });
    expect(footer.find('.u-app-footer').attributes('style')).toContain('height: 32px');

    const aside = mount(UAppAside, { props: { width: '220px' } });
    expect(aside.find('.u-app-aside').attributes('style')).toContain('width: 220px');
  });

  it('根元素标签可替换', () => {
    const wrapper = mount(UAppHeader, { props: { tag: 'section' } });
    expect(wrapper.element.tagName).toBe('SECTION');
  });
});
