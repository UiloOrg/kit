import type { RelationSettings } from './sync';

/**
 * 主题编辑器的联动关系，由项目维护；面板只消费，不向用户开放配置。
 * 品牌色只派生操作色；信息色属于状态语义，默认独立，不随品牌变化。
 * down：上级影响下级；peer：平级互影响；none：不关联。
 */
export const themeRelations: RelationSettings = {
  colorScale: 'peer',
  sizeScale: 'peer',
  brandInfo: 'none',
  brandAction: 'down',
};
