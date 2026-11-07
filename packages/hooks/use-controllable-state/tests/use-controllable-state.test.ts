import { describe, expect, it, vi } from 'vitest';
import { ref } from 'vue';

import { useControllableState } from '../src';

describe('useControllableState', () => {
  it('非受控时更新内部值并通知', () => {
    const onChange = vi.fn();
    const { state, setState } = useControllableState({ defaultValue: 'a', onChange });
    setState('b');
    expect(state.value).toBe('b');
    expect(onChange).toHaveBeenCalledWith('b');
  });

  it('受控时以内层值为准', () => {
    const value = ref<string | undefined>('x');
    const { state, setState } = useControllableState({ value, defaultValue: 'a' });
    setState('y');
    expect(state.value).toBe('x');
    value.value = 'z';
    expect(state.value).toBe('z');
  });
});
