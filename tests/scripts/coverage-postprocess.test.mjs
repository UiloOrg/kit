import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { sanitizeSfcTagPseudoLines } from '../../scripts/coverage-postprocess.mjs';

describe('sanitizeSfcTagPseudoLines', () => {
  it('移除 SFC script 标签伪行的未覆盖语句并重算 summary', async (t) => {
    const dir = await mkdtemp(join(tmpdir(), 'uilo-sfc-coverage-'));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const src = join(dir, 'src');
    await mkdir(src, { recursive: true });
    const vueFile = join(src, 'UDemo.vue');
    await writeFile(vueFile, '<script lang="ts">\nexport type X = string;\n</script>\n');
    const coverageDir = join(dir, 'coverage');
    await mkdir(coverageDir, { recursive: true });
    const final = {
      [vueFile]: {
        statementMap: {
          0: { start: { line: 1, column: 0 }, end: { line: 1, column: 18 } },
          1: { start: { line: 2, column: 0 }, end: { line: 2, column: 24 } },
        },
        s: { 0: 0, 1: 1 },
        fnMap: {},
        f: {},
        branchMap: {},
        b: {},
      },
    };
    await writeFile(join(coverageDir, 'coverage-final.json'), JSON.stringify(final));
    await writeFile(join(coverageDir, 'coverage-summary.json'), JSON.stringify({ total: {} }));

    assert.equal(sanitizeSfcTagPseudoLines(coverageDir), true);
    const changed = JSON.parse(await readFile(join(coverageDir, 'coverage-final.json'), 'utf8'));
    assert.deepEqual(Object.keys(changed[vueFile].statementMap), ['1']);
    assert.deepEqual(Object.keys(changed[vueFile].s), ['1']);
    const summary = JSON.parse(await readFile(join(coverageDir, 'coverage-summary.json'), 'utf8'));
    assert.equal(summary[vueFile].lines.pct, 100);
    assert.equal(summary.total.lines.pct, 100);
    assert.equal(sanitizeSfcTagPseudoLines(coverageDir), false);
  });
});
