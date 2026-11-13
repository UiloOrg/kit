/** 主题偏好：跟随系统或固定深浅色。 */
export type ThemePreference = 'light' | 'dark' | 'system';

/** 解析后的实际主题。 */
export type ResolvedTheme = 'light' | 'dark';

const SYSTEM_QUERY = '(prefers-color-scheme: dark)';
const isBrowser = (): boolean => typeof window !== 'undefined' && typeof document !== 'undefined';

/** 读取系统当前深浅色。 */
export const getSystemTheme = (): ResolvedTheme =>
  isBrowser() && window.matchMedia?.(SYSTEM_QUERY).matches ? 'dark' : 'light';

/** 把偏好解析成实际主题。 */
export const resolveTheme = (preference: ThemePreference): ResolvedTheme =>
  preference === 'system' ? getSystemTheme() : preference;

export interface SetThemeOptions {
  /** 承载 `data-theme` 的根元素，默认 `<html>`。 */
  root?: HTMLElement;
  /** 主题解析后回调，便于同步应用自身状态。 */
  onChange?: (theme: ResolvedTheme) => void;
  /** 传入时把偏好写入 localStorage。 */
  persistKey?: string;
}

/**
 * 应用主题偏好：写入 `data-theme` 与 `data-theme-preference`。
 * `system` 模式下监听系统变化，返回取消监听的函数。
 */
export const setTheme = (
  preference: ThemePreference,
  options: SetThemeOptions = {},
): (() => void) => {
  if (!isBrowser()) return () => undefined;
  const root = options.root ?? document.documentElement;
  const apply = (): void => {
    const theme = resolveTheme(preference);
    root.dataset.theme = theme;
    root.dataset.themePreference = preference;
    options.onChange?.(theme);
  };
  apply();
  if (options.persistKey) window.localStorage.setItem(options.persistKey, preference);
  const media = window.matchMedia?.(SYSTEM_QUERY);
  if (preference !== 'system' || !media) return () => undefined;
  media.addEventListener('change', apply);
  return () => media.removeEventListener('change', apply);
};

/** 读取当前实际主题。 */
export const getTheme = (root?: HTMLElement): ResolvedTheme => {
  if (!isBrowser()) return 'light';
  const element = root ?? document.documentElement;
  const preference = element.dataset.themePreference as ThemePreference | undefined;
  if (preference) return resolveTheme(preference);
  return (element.dataset.theme as ResolvedTheme | undefined) ?? 'light';
};

/** 切换品牌主题：写入 `data-brand`，`null` 恢复默认。 */
export const setBrand = (brand: string | null, root?: HTMLElement): void => {
  if (!isBrowser()) return;
  const element = root ?? document.documentElement;
  if (brand) element.dataset.brand = brand;
  else delete element.dataset.brand;
};

/**
 * 便捷覆盖 token：键可写完整变量名（`--uilo-color-action-primary`）或省略前缀（`color-action-primary`）。
 * 返回恢复函数，适合局部或品牌覆盖。
 */
export const applyTokens = (tokens: Record<string, string>, root?: HTMLElement): (() => void) => {
  if (!isBrowser()) return () => undefined;
  const element = root ?? document.documentElement;
  const previous = new Map<string, string>();
  for (const [name, value] of Object.entries(tokens)) {
    const property = name.startsWith('--') ? name : `--uilo-${name}`;
    previous.set(property, element.style.getPropertyValue(property));
    element.style.setProperty(property, value);
  }
  return () => {
    for (const [property, value] of previous) {
      if (value) element.style.setProperty(property, value);
      else element.style.removeProperty(property);
    }
  };
};
