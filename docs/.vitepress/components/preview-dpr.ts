const DPR_MIN = 1;
const DPR_MAX = 4;

const parseDpr = (value: string | null): number | null => {
  const dpr = Number(value);
  return Number.isFinite(dpr) ? dpr : null;
};

/**
 * 在预览运行器内模拟目标设备 DPR：只覆盖 JS 读取的 `window.devicePixelRatio`，
 * 样式表中的分辨率媒体查询与 `srcset` 选图仍由宿主浏览器按真实 DPR 决定。
 */
export function applyPreviewDpr(dpr: number): void {
  if (typeof window === 'undefined' || !Number.isFinite(dpr) || dpr < DPR_MIN || dpr > DPR_MAX) {
    return;
  }
  try {
    Object.defineProperty(window, 'devicePixelRatio', {
      configurable: true,
      get: () => dpr,
    });
  } catch {
    // 浏览器不允许覆写时保留真实 DPR，预览不因此中断
  }
}

/** 预览运行器带 `?dpr=` 时在组件加载前覆盖 DPR，须在示例模块求值前调用。 */
export function installPreviewDpr(): void {
  if (typeof window === 'undefined') return;
  const dpr = parseDpr(new URLSearchParams(window.location.search).get('dpr'));
  if (dpr !== null) applyPreviewDpr(dpr);
}
