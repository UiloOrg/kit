import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { readComponentCoverage, readUnitCoverage } from '../../scripts/component-meta.mjs';

const summary = {
  '/repo/button/src/UButton.vue': {
    lines: { total: 10, covered: 9, pct: 90 },
    statements: { total: 10, covered: 8, pct: 80 },
    functions: { total: 4, covered: 3, pct: 75 },
    branches: { total: 6, covered: 3, pct: 50 },
  },
  '/repo/button/examples/Demo.vue': {
    lines: { total: 100, covered: 100, pct: 100 },
    statements: { total: 100, covered: 100, pct: 100 },
    functions: { total: 10, covered: 10, pct: 100 },
    branches: { total: 10, covered: 10, pct: 100 },
  },
};

describe('readComponentCoverage', () => {
  it('读取 tests/artifacts/<runId>/coverage 的 E2E 覆盖率并只统计 src', async (t) => {
    const dir = await mkdtemp(join(tmpdir(), 'uilo-component-coverage-'));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const coverageDir = join(dir, 'tests', 'artifacts', 'run-1', 'coverage');
    await mkdir(coverageDir, { recursive: true });
    await writeFile(join(coverageDir, 'coverage-summary.json'), JSON.stringify(summary));
    await mkdir(join(dir, 'coverage'), { recursive: true });
    await writeFile(
      join(dir, 'coverage', 'coverage-summary.json'),
      JSON.stringify({
        '/repo/button/src/UButton.vue': {
          lines: { total: 10, covered: 10, pct: 100 },
          statements: { total: 10, covered: 10, pct: 100 },
          functions: { total: 10, covered: 10, pct: 100 },
          branches: { total: 10, covered: 10, pct: 100 },
        },
      }),
    );
    assert.deepEqual(readComponentCoverage(dir, 'run-1'), {
      lines: 90,
      statements: 80,
      functions: 75,
      branches: 50,
    });
    assert.equal(readComponentCoverage(dir, 'missing-run'), null);
  });
});

describe('readUnitCoverage', () => {
  it('读取 tests/artifacts/<runId>/unit/coverage 的单元覆盖率并只统计 src', async (t) => {
    const dir = await mkdtemp(join(tmpdir(), 'uilo-unit-coverage-'));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const coverageDir = join(dir, 'tests', 'artifacts', 'run-1', 'unit', 'coverage');
    await mkdir(coverageDir, { recursive: true });
    await writeFile(
      join(coverageDir, 'coverage-summary.json'),
      JSON.stringify({
        '/repo/tokens/src/theme.ts': {
          lines: { total: 20, covered: 19, pct: 95 },
          statements: { total: 20, covered: 18, pct: 90 },
          functions: { total: 4, covered: 3, pct: 75 },
          branches: { total: 8, covered: 4, pct: 50 },
        },
        '/repo/tokens/tests/theme.test.ts': {
          lines: { total: 100, covered: 100, pct: 100 },
          statements: { total: 100, covered: 100, pct: 100 },
          functions: { total: 10, covered: 10, pct: 100 },
          branches: { total: 10, covered: 10, pct: 100 },
        },
      }),
    );
    assert.deepEqual(readUnitCoverage(dir, 'run-1'), {
      lines: 95,
      statements: 90,
      functions: 75,
      branches: 50,
    });
    assert.equal(readUnitCoverage(dir, 'missing-run'), null);
  });
});
