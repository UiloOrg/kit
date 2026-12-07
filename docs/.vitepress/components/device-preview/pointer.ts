/**
 * 预览遮挡层在 pointerup 时是否补发 click。
 * 拖拽过视为滚动/滑动，滑块已自行处理输入，二者都不补发；未移动的点击必须补发，
 * 否则带拖拽能力的组件（图片查看器、轮播、取色器等）内部按钮与指示器全部点不动。
 */
export const shouldForwardPreviewClick = (moved: boolean, hasRange: boolean): boolean =>
  !moved && !hasRange;

/** 把触控板双指缩放（ctrl + wheel）转发给预览文档命中的元素；普通滚轮仍由遮挡层滚动预览。 */
export const forwardPreviewWheel = (
  doc: Document,
  x: number,
  y: number,
  source: WheelEvent,
): void => {
  const target = doc.elementFromPoint(x, y);
  if (!target) return;
  target.dispatchEvent(
    new WheelEvent('wheel', {
      bubbles: true,
      cancelable: true,
      view: doc.defaultView ?? undefined,
      deltaX: source.deltaX,
      deltaY: source.deltaY,
      deltaZ: source.deltaZ,
      deltaMode: source.deltaMode,
      ctrlKey: source.ctrlKey,
      clientX: x,
      clientY: y,
    }),
  );
};

/** 向预览文档命中的元素补发 click；遮挡层拦截了原生点击，不补发则点击永远不会生效。 */
export const forwardPreviewClick = (doc: Document, x: number, y: number): void => {
  const target = doc.elementFromPoint(x, y) as HTMLElement | null;
  if (!target) return;
  target.focus?.({ preventScroll: true });
  target.dispatchEvent(
    new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      view: doc.defaultView ?? undefined,
      clientX: x,
      clientY: y,
      button: 0,
    }),
  );
};
