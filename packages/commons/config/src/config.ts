import type { ComputedRef, InjectionKey } from 'vue';

export type UiloSize = 'sm' | 'md' | 'lg';

export type UiloLocale = 'zh-CN' | 'en-US' | (string & {});

export type UiloTheme = 'light' | 'dark' | 'system';

/** 全局前端配置：组件默认值与默认语言。 */
export interface UiloConfig {
  /** 当前语言，默认 `zh-CN`。 */
  locale: UiloLocale;
  /** 缺失文案时回退语言，默认 `en-US`。 */
  fallbackLocale: UiloLocale;
  /** 组件默认密度，默认 `md`。 */
  size: UiloSize;
  /** 全局层级基线，浮层按此递增。 */
  zIndex: number;
  /** CSS 类名前缀，默认 `u`。 */
  classPrefix: string;
  /** 主题模式；`system` 跟随系统。 */
  theme: UiloTheme;
  /** 文案字典：`{ 'zh-CN': { key: '文案' } }`。 */
  messages: Record<string, Record<string, string>>;
  /** 全局浮层挂载点；元素、选择器或 null（自动管理 overlay 根节点）。 */
  overlayContainer?: string | HTMLElement | null;
}

export const defaultUiloConfig: UiloConfig = {
  locale: 'zh-CN',
  fallbackLocale: 'en-US',
  size: 'md',
  zIndex: 2000,
  classPrefix: 'u',
  theme: 'light',
  messages: {},
  overlayContainer: null,
};

export const UILO_CONFIG_KEY: InjectionKey<ComputedRef<UiloConfig>> = Symbol('uilo-config');

/** 逐层覆盖配置，`messages` 按语言深合并，其余字段后写优先。 */
export const mergeConfig = (base: UiloConfig, overrides: Partial<UiloConfig> = {}): UiloConfig => ({
  ...base,
  ...overrides,
  messages: { ...base.messages, ...overrides.messages },
});

/** 按当前语言取文案，缺失时回退语言，再缺失返回 key。 */
export const translate = (config: UiloConfig, key: string): string =>
  config.messages[config.locale]?.[key] ?? config.messages[config.fallbackLocale]?.[key] ?? key;

/** 把任意尺寸收敛到组件支持的集合，未知时回退 md。 */
export const resolveSize = <T extends string>(size: string, allowed: readonly T[]): T => {
  if (allowed.includes(size as T)) return size as T;
  return (allowed.includes('md' as T) ? 'md' : allowed[0]) as T;
};
