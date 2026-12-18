import { statSync } from 'node:fs';
import { relative, sep } from 'node:path';

export const IGNORE = /(?:^|[\\/])(node_modules|dist|coverage|\.turbo)(?:[\\/]|$)/;
export const GENERATED =
  /(?:^|[\\/])(README[^\\/]*|CHANGELOG[^\\/]*)\.md$|[\\/](?:docs|\.vitepress)(?:[\\/]|$)/;
export const SOURCE = /\.(vue|ts|tsx|js|mjs|cjs|json|css|scss|less|md)$/;

const isDirectory = (file) => {
  try {
    return statSync(file).isDirectory();
  } catch {
    return false;
  }
};

export const ignoredWatchPath = (file) =>
  IGNORE.test(file) || GENERATED.test(file) || (!isDirectory(file) && !SOURCE.test(file));

export const pkgKeyAt = (packagesRoot, file) => {
  const rel = relative(packagesRoot, file).split(sep);
  if (rel[0] === '..' || !rel[0] || !rel[1]) return '';
  return `${rel[0]}/${rel[1]}`;
};
