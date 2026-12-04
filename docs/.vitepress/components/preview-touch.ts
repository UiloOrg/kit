const COARSE = /\(\s*pointer\s*:\s*coarse\s*\)/g;

/**
 * 在示例运行器（iframe / 独立窗口）内模拟触控设备：
 * 把 `(pointer: coarse)` 查询替换为恒真条件，供组件内部 JS 判断。
 * 必须在组件挂载前调用，且只作用于带 `?touch=1` 的示例页。
 */
export function installPreviewTouch(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  document.documentElement.dataset.uiloTouch = 'true';

  const scope = window as Window & { __uiloPreviewTouch?: boolean };
  if (scope.__uiloPreviewTouch) return;
  scope.__uiloPreviewTouch = true;

  const native = scope.matchMedia.bind(scope);
  const patched = (query: string) =>
    native(/pointer\s*:\s*coarse/.test(query) ? query.replace(COARSE, '(min-width: 0px)') : query);
  Object.defineProperty(scope, 'matchMedia', {
    configurable: true,
    writable: true,
    value: patched,
  });

  // 预览里的拖拽由外层代理指针序列驱动，合成指针没有真实 capture，禁用以避免组件抛错中断
  for (const method of ['setPointerCapture', 'releasePointerCapture'] as const) {
    try {
      Object.defineProperty(scope.Element.prototype, method, {
        configurable: true,
        writable: true,
        value: () => undefined,
      });
    } catch {
      // 某些环境不允许覆写原型，忽略
    }
  }
}
