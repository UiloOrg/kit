import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { defineComponent, h } from 'vue';

import { useId } from '../src';

describe('useId', () => {
  it('在组件内生成带前缀的稳定 id', () => {
    let id = '';
    const Component = defineComponent({
      setup() {
        id = useId('field');
        return () => h('div');
      },
    });
    mount(Component);
    expect(id).toMatch(/^field-/);
  });
});
