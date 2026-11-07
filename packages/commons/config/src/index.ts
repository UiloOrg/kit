import { computed, inject, type ComputedRef } from 'vue';

import {
  UILO_CONFIG_KEY,
  defaultUiloConfig,
  resolveSize,
  translate,
  type UiloConfig,
} from './config';

export { default as UiloConfigProvider } from './UiloConfigProvider.vue';
export {
  UILO_CONFIG_KEY,
  resolveSize,
  defaultUiloConfig,
  mergeConfig,
  translate,
  type UiloConfig,
  type UiloLocale,
  type UiloSize,
  type UiloTheme,
} from './config';

/** 读取最近的全局配置；未包裹 Provider 时返回默认配置。 */
export const useUiloConfig = (): ComputedRef<UiloConfig> =>
  inject(UILO_CONFIG_KEY, null) ?? computed(() => defaultUiloConfig);

/** 读取当前语言与翻译函数。 */
export const useUiloLocale = () => {
  const config = useUiloConfig();
  return {
    locale: computed(() => config.value.locale),
    t: (key: string) => translate(config.value, key),
  };
};

/** 组件尺寸默认值：props 优先，其次全局 size，并收敛到组件支持的集合。 */
export const useComponentSize = <T extends string>(
  props: { size?: string | undefined },
  allowed: readonly T[],
): ComputedRef<T> => {
  const config = useUiloConfig();
  return computed(() => resolveSize(props.size ?? config.value.size, allowed));
};
