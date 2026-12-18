export type KitLocale = 'zh-CN' | 'en-US';

export interface KitCategory {
  id: string;
  dir: string;
  kind: 'component' | 'library';
  order: number;
  label: Record<KitLocale, string>;
}

export const KIT_CATEGORIES = [
  {
    id: 'basic',
    dir: 'packages/basic',
    kind: 'component',
    order: 10,
    label: { 'zh-CN': '基础', 'en-US': 'Basic' },
  },
  {
    id: 'form',
    dir: 'packages/form',
    kind: 'component',
    order: 20,
    label: { 'zh-CN': '表单', 'en-US': 'Form' },
  },
  {
    id: 'feedback',
    dir: 'packages/feedback',
    kind: 'component',
    order: 30,
    label: { 'zh-CN': '反馈', 'en-US': 'Feedback' },
  },
  {
    id: 'layout',
    dir: 'packages/layout',
    kind: 'component',
    order: 40,
    label: { 'zh-CN': '布局', 'en-US': 'Layout' },
  },
  {
    id: 'navigation',
    dir: 'packages/navigation',
    kind: 'component',
    order: 50,
    label: { 'zh-CN': '导航', 'en-US': 'Navigation' },
  },
  {
    id: 'overlay',
    dir: 'packages/overlay',
    kind: 'component',
    order: 60,
    label: { 'zh-CN': '浮层', 'en-US': 'Overlay' },
  },
  {
    id: 'data',
    dir: 'packages/data',
    kind: 'component',
    order: 70,
    label: { 'zh-CN': '数据', 'en-US': 'Data' },
  },
  {
    id: 'commons',
    dir: 'packages/commons',
    kind: 'library',
    order: 80,
    label: { 'zh-CN': '通用', 'en-US': 'Commons' },
  },
  {
    id: 'functions',
    dir: 'packages/functions',
    kind: 'library',
    order: 90,
    label: { 'zh-CN': '函数', 'en-US': 'Functions' },
  },
  {
    id: 'hooks',
    dir: 'packages/hooks',
    kind: 'library',
    order: 100,
    label: { 'zh-CN': '组合式函数', 'en-US': 'Hooks' },
  },
] as const satisfies readonly KitCategory[];

export type KitCategoryId = (typeof KIT_CATEGORIES)[number]['id'];

export const KIT_CATEGORY_IDS = KIT_CATEGORIES.map((category) => category.id);
export const KIT_COMPONENT_CATEGORY_IDS = KIT_CATEGORIES.filter(
  (category) => category.kind === 'component',
).map((category) => category.id);
export const KIT_LIBRARY_CATEGORY_IDS = KIT_CATEGORIES.filter(
  (category) => category.kind === 'library',
).map((category) => category.id);

const KIT_CATEGORY_MAP = new Map<string, KitCategory>(
  KIT_CATEGORIES.map((category) => [category.id, category]),
);

export function kitCategoryLabel(id: string, locale: KitLocale): string {
  return KIT_CATEGORY_MAP.get(id)?.label[locale] ?? id;
}

export function kitCategoryOrder(id: string): number {
  return KIT_CATEGORY_MAP.get(id)?.order ?? Number.MAX_SAFE_INTEGER;
}
