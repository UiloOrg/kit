import { useId as vueUseId } from 'vue';

/**
 * 生成稳定、可读的组件内 id，用于 label/aria 关联。
 * @param prefix id 前缀，默认 `uilo`
 */
export const useId = (prefix = 'uilo'): string => `${prefix}-${vueUseId()}`;
