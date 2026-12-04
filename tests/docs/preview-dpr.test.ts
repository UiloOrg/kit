import { afterEach, describe, expect, it } from 'vitest';

import { applyPreviewDpr } from '../../docs/.vitepress/components/preview-dpr';

const original = window.devicePixelRatio;
const originalDescriptor = Object.getOwnPropertyDescriptor(window, 'devicePixelRatio');

describe('preview dpr', () => {
  afterEach(() => {
    if (originalDescriptor) {
      Object.defineProperty(window, 'devicePixelRatio', originalDescriptor);
      return;
    }
    Reflect.deleteProperty(window, 'devicePixelRatio');
  });

  it('覆盖运行器内读取的 devicePixelRatio', () => {
    applyPreviewDpr(3);

    expect(window.devicePixelRatio).toBe(3);
  });

  it('拒绝超出范围的 DPR', () => {
    applyPreviewDpr(8);

    expect(window.devicePixelRatio).toBe(original);
  });
});
