import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UAspectRatio } from '../src';

describe('UAspectRatio', () => {
  it('默认 16:9 宽高比', () => {
    const wrapper = mount(UAspectRatio);
    expect(wrapper.find('.u-aspect-ratio').attributes('style')).toContain('aspect-ratio');
  });

  it('支持自定义比例与标签', () => {
    const wrapper = mount(UAspectRatio, {
      props: { ratio: 2, tag: 'figure' },
    });
    const root = wrapper.find('.u-aspect-ratio');
    expect(root.element.tagName).toBe('FIGURE');
    expect(root.attributes('style')).toContain('aspect-ratio: 2');
  });

  it('渲染填充内容', () => {
    const wrapper = mount(UAspectRatio, {
      slots: { default: '<span class="content">A</span>' },
    });
    expect(wrapper.find('.content').text()).toBe('A');
  });
});
