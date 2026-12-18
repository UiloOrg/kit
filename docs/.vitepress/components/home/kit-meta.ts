import { KIT_CATEGORIES, type KitLocale } from '../../../../categories.ts';
import kitPackage from '../../../../package.json';
import sidebar from '../../sidebar.json';

interface SidebarGroup {
  text?: string;
  items?: unknown[];
}

export interface KitHomeStats {
  components: number;
  packages: number;
  categories: number;
}

const sidebarGroups = sidebar as unknown as Record<KitLocale, SidebarGroup[]>;
const componentCategories = KIT_CATEGORIES.filter((category) => category.kind === 'component');

export const kitVersion: string = kitPackage.version;

export const kitPackageCount = Object.keys(kitPackage.dependencies ?? {}).filter((name) =>
  name.startsWith('@uilo/kit-'),
).length;

export function getKitHomeStats(locale: KitLocale): KitHomeStats {
  const groups = sidebarGroups[locale] ?? [];
  const components = componentCategories.reduce((total, category) => {
    const group = groups.find((item) => item.text === category.label[locale]);
    return total + (group?.items?.length ?? 0);
  }, 0);
  return {
    components,
    packages: kitPackageCount,
    categories: componentCategories.length,
  };
}
