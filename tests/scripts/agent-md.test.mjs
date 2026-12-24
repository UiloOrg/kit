import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import {
  AGENT_MARKDOWN_PAIRS,
  checkAgentMarkdown,
  writeAgentMarkdown,
} from '../../scripts/lib/agent-md.mjs';

const tempRoot = () => mkdtemp(join(tmpdir(), 'uilo-agent-md-'));

const writeSources = async (root) => {
  for (const [source] of AGENT_MARKDOWN_PAIRS) {
    await mkdir(join(root, source, '..'), { recursive: true });
    await writeFile(join(root, source), `# ${source}\n`, 'utf8');
  }
};

test('writeAgentMarkdown copies agent guide sources to public raw Markdown paths', async (t) => {
  const root = await tempRoot();
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeSources(root);

  assert.deepEqual(checkAgentMarkdown(root).length, 2);
  const changes = writeAgentMarkdown(root);
  assert.equal(changes.length, 2);
  assert.deepEqual(checkAgentMarkdown(root), []);
  for (const [source, target] of AGENT_MARKDOWN_PAIRS) {
    assert.equal(
      await readFile(join(root, target), 'utf8'),
      await readFile(join(root, source), 'utf8'),
    );
  }
  assert.deepEqual(writeAgentMarkdown(root), []);
});

test('writeAgentMarkdown dry run reports changes without writing files', async (t) => {
  const root = await tempRoot();
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeSources(root);

  const changes = writeAgentMarkdown(root, { dryRun: true });
  assert.equal(changes.length, 2);
  assert.ok(changes.every((change) => change.action === 'write'));
  assert.equal(checkAgentMarkdown(root).length, 2);
});

test('checkAgentMarkdown reports stale or missing sources', async (t) => {
  const root = await tempRoot();
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeSources(root);
  writeAgentMarkdown(root);

  const [source, target] = AGENT_MARKDOWN_PAIRS[0];
  await writeFile(join(root, source), '# updated\n', 'utf8');
  assert.ok(checkAgentMarkdown(root).some((item) => item.includes('不一致')));

  await rm(join(root, source));
  assert.ok(checkAgentMarkdown(root).some((item) => item.includes('缺少 agent 说明源文件')));
  assert.ok(await readFile(join(root, target), 'utf8'));
});
