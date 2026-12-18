export const KIT_PACKAGE_PREFIX = '@uilo/kit-';

/** 旧版 uilo.name → docs slug 规则：去掉 U 前缀并转为 kebab-case。 */
export function componentSlug(name) {
  return String(name ?? '')
    .replace(/^U/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();
}

/** 包名去 scope：@uilo/kit-canvas → kit-canvas。 */
export function packageSlug(name) {
  return String(name ?? '').replace(/^@[^/]+\//, '');
}

const nonEmpty = (value) => (typeof value === 'string' && value.trim() ? value.trim() : '');

/**
 * 由分类、目录、package.json 与叶子 uilo.config docs.package 生成唯一包身份。
 * 兼容尚未迁移到 uilo.config.ts 的旧 fixture（回退 package.json.uilo）。
 */
export function createPackageIdentity({
  category,
  dir,
  packageName = '',
  version = '',
  configPackage = null,
  legacyComponentName = '',
}) {
  const categoryId = typeof category === 'string' ? category : (category?.id ?? '');
  const kind = configPackage?.kind ?? category?.kind ?? 'component';
  const componentName =
    kind === 'component'
      ? nonEmpty(configPackage?.name) || nonEmpty(legacyComponentName) || null
      : null;
  const slug =
    nonEmpty(configPackage?.slug) ||
    (kind === 'component' && componentName
      ? componentSlug(componentName)
      : packageSlug(packageName));
  return {
    category: categoryId,
    kind,
    dir,
    packageName,
    version,
    componentName,
    slug,
    sitePath: nonEmpty(configPackage?.sitePath) || `components/${slug}`,
  };
}

/** 浏览器侧按 category/dir 查生成元数据中的包身份。 */
export function findPackageMeta(packageMeta, category, dir) {
  return (packageMeta ?? []).find((item) => item.category === category && item.dir === dir);
}

/** 浏览器侧按文档 slug 查生成元数据中的包身份。 */
export function findPackageMetaBySlug(packageMeta, slug) {
  return (packageMeta ?? []).find((item) => item.slug === slug);
}

export function docSlugOf(packageMeta, category, dir, fallback = dir) {
  return findPackageMeta(packageMeta, category, dir)?.slug ?? fallback;
}

export function packageNameOf(packageMeta, category, dir) {
  return findPackageMeta(packageMeta, category, dir)?.package;
}

export function dirOfSlug(packageMeta, slug) {
  return findPackageMetaBySlug(packageMeta, slug)?.dir;
}
