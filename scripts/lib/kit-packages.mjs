import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { loadUiloConfig } from '@uilo/config/docs';

import { KIT_CATEGORIES } from '../../categories.ts';
import { createPackageIdentity } from './kit-package-identity.mjs';

function readJson(file) {
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
}

export function readPackageManifest(packageDir) {
  return readJson(join(packageDir, 'package.json'));
}

/** 读取单个叶子子库身份（package.json + uilo.config.ts/旧 uilo 字段）。 */
export function readKitPackageIdentity({ root, category, dir, fresh = false }) {
  const path = join(root, category.dir, dir);
  const manifest = readPackageManifest(path);
  if (typeof manifest.name !== 'string' || !manifest.name.trim()) return null;
  const loaded = loadUiloConfig(path, fresh ? { fresh: true } : {});
  const configPackage = loaded.error ? null : (loaded.config?.docs?.package ?? null);
  const identity = createPackageIdentity({
    category,
    dir,
    packageName: manifest.name,
    version: manifest.version ?? '',
    configPackage,
    legacyComponentName: manifest.uilo?.name,
  });
  return {
    ...identity,
    path,
    manifest,
    configPackage,
    configError: loaded.error ?? null,
  };
}

/** 按 categories.ts 顺序扫描全部叶子子库，目录内按目录名排序。 */
export function collectKitPackages(
  root,
  { categories = KIT_CATEGORIES, fresh = false, includeMissingManifest = false } = {},
) {
  const packages = [];
  for (const category of categories) {
    const groupDir = join(root, category.dir);
    if (!existsSync(groupDir)) continue;
    const dirs = readdirSync(groupDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
    for (const dir of dirs) {
      if (!includeMissingManifest && !existsSync(join(groupDir, dir, 'package.json'))) continue;
      const identity = readKitPackageIdentity({ root, category, dir, fresh });
      if (identity) packages.push(identity);
    }
  }
  return packages;
}
