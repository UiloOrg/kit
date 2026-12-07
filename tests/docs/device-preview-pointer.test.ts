import { afterEach, describe, expect, it } from 'vitest';

import {
  forwardPreviewClick,
  forwardPreviewWheel,
  shouldForwardPreviewClick,
} from '../../docs/.vitepress/components/device-preview/pointer';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('device preview pointer', () => {
  it('未移动的点击需要补发，拖拽与滑块不补发', () => {
    expect(shouldForwardPreviewClick(false, false)).toBe(true);
    expect(shouldForwardPreviewClick(true, false)).toBe(false);
    expect(shouldForwardPreviewClick(false, true)).toBe(false);
  });

  it('向命中的元素补发 click', () => {
    const button = document.createElement('button');
    button.style.cssText = 'position:fixed;left:40px;top:40px;width:80px;height:40px';
    let clicks = 0;
    button.addEventListener('click', () => {
      clicks += 1;
    });
    document.body.append(button);

    forwardPreviewClick(document, 80, 60);

    expect(clicks).toBe(1);
  });

  it('把触控板双指缩放的滚轮转发到命中的元素', () => {
    const zone = document.createElement('div');
    zone.style.cssText =
      'position:fixed;left:200px;top:200px;width:100px;height:100px;z-index:2048';
    let received: WheelEvent | null = null;
    zone.addEventListener('wheel', (event) => {
      received = event;
    });
    document.body.append(zone);

    forwardPreviewWheel(
      document,
      250,
      250,
      new WheelEvent('wheel', { deltaX: 2, deltaY: -18, ctrlKey: true }),
    );

    if (!received) throw new Error('未转发滚轮事件');
    expect(received.ctrlKey).toBe(true);
    expect(received.deltaX).toBe(2);
    expect(received.deltaY).toBe(-18);
    expect(received.bubbles).toBe(true);
  });
});
