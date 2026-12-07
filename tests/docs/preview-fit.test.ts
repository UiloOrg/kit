import { describe, expect, it } from 'vitest';

import { fitPreviewScale } from '../../docs/.vitepress/components/preview-fit';

const iphone = { width: 390, height: 844 };

describe('preview fit scale', () => {
  it('放得下设备尺寸时保持 1:1', () => {
    expect(fitPreviewScale({ width: 1200, height: 900 }, iphone)).toBe(1);
  });

  it('按宽度不足等比缩小', () => {
    expect(fitPreviewScale({ width: 422, height: 900 }, iphone)).toBeCloseTo(390 / 390);
    expect(fitPreviewScale({ width: 300, height: 900 }, iphone)).toBeCloseTo(268 / 390);
  });

  it('按高度不足等比缩小', () => {
    expect(fitPreviewScale({ width: 900, height: 500 }, iphone)).toBeCloseTo(468 / 844);
  });

  it('预览区过小时回退到 1 避免负缩放', () => {
    expect(fitPreviewScale({ width: 10, height: 10 }, iphone)).toBe(1);
  });

  it('未提供设备尺寸时不做缩放', () => {
    expect(fitPreviewScale({ width: 300, height: 300 }, { width: 0, height: 0 })).toBe(1);
  });
});
