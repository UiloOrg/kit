import type { RelationSettings } from './sync';

/**
 * 主题编辑器的联动关系，由项目维护；面板只消费，不向用户开放配置。
 * 品牌色下游有两个：信息色（brandInfo）与操作色（brandAction）。
 * 信息色是状态语义，默认独立；需要品牌同域时再改 brandInfo。
 * down：上级影响下级；peer：平级互影响；none：不关联。
 */
export const themeRelations: RelationSettings = {
  colorScale: 'peer',
  sizeScale: 'peer',
  brandInfo: 'none',
  brandAction: 'down',
};
