/** 初始化样式作用域：`scoped` 只作用于 Uilo 组件，`global` 额外初始化整站。 */
export type UiloStyleMode = 'scoped' | 'global';

/** 根元素上承载初始化样式作用域的属性名。 */
export const UILO_STYLE_ATTRIBUTE = 'data-uilo-style';

/** 未配置时使用的默认作用域。 */
export const DEFAULT_UILO_STYLE_MODE: UiloStyleMode = 'scoped';

/** 读取根元素上的作用域；未设置或值非法时返回默认值。 */
export const getStyleMode = (root?: HTMLElement): UiloStyleMode => {
  if (typeof document === 'undefined') return DEFAULT_UILO_STYLE_MODE;
  const element = root ?? document.documentElement;
  return element.getAttribute(UILO_STYLE_ATTRIBUTE) === 'global'
    ? 'global'
    : DEFAULT_UILO_STYLE_MODE;
};

export interface SetStyleModeOptions {
  /** 写入作用域的根元素，默认 `<html>`。 */
  root?: HTMLElement;
}

/** 应用初始化样式作用域，返回恢复函数；非浏览器环境返回空操作。 */
export const setStyleMode = (
  mode: UiloStyleMode,
  options: SetStyleModeOptions = {},
): (() => void) => {
  if (typeof document === 'undefined') return () => undefined;
  const element = options.root ?? document.documentElement;
  const previous = element.getAttribute(UILO_STYLE_ATTRIBUTE);
  element.setAttribute(UILO_STYLE_ATTRIBUTE, mode);
  return () => {
    if (previous === null) element.removeAttribute(UILO_STYLE_ATTRIBUTE);
    else element.setAttribute(UILO_STYLE_ATTRIBUTE, previous);
  };
};
