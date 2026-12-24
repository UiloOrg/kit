import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { ignoredWatchPath, pkgKeyAt } from '../../scripts/lib/docs-dev-filter.mjs';

test('docs-dev watcher allows source directories and filters generated/ignored paths', () => {
  const root = mkdtempSync(join(tmpdir(), 'uilo-press-dev-'));
  try {
    const packagesRoot = join(root, 'packages');
    const sourceDir = join(packagesRoot, 'basic', 'button', 'src');
    const sourceFile = join(sourceDir, 'index.ts');
    const generatedDir = join(packagesRoot, 'basic', 'button', 'docs');
    mkdirSync(sourceDir, { recursive: true });
    mkdirSync(generatedDir, { recursive: true });
    writeFileSync(sourceFile, 'export const value = 1;\n');

    assert.equal(ignoredWatchPath(packagesRoot), false);
    assert.equal(ignoredWatchPath(join(packagesRoot, 'basic', 'button')), false);
    assert.equal(ignoredWatchPath(sourceDir), false);
    assert.equal(ignoredWatchPath(sourceFile), false);
    assert.equal(ignoredWatchPath(join(packagesRoot, 'basic', 'button', 'README.md')), true);
    assert.equal(ignoredWatchPath(generatedDir), true);
    assert.equal(ignoredWatchPath(join(packagesRoot, 'basic', 'button', 'dist', 'index.js')), true);
    assert.equal(pkgKeyAt(packagesRoot, sourceFile), 'basic/button');
    assert.equal(pkgKeyAt(packagesRoot, root), '');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
