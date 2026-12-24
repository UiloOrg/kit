#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const defaultRoot = fileURLToPath(new URL('../..', import.meta.url));

export function parseOnlyTargets(value) {
  return String(value ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((key) => {
      const [category, name] = key.split('/');
      if (!category || !name) throw new Error(`--only 目标需为 <分类>/<子包>：${key}`);
      return { category, name, key };
    });
}

const normalizeTargets = (only) => {
  if (!only) return [];
  if (typeof only === 'string') return parseOnlyTargets(only);
  if (Array.isArray(only)) {
    return only.flatMap((item) =>
      typeof item === 'string' ? parseOnlyTargets(item) : item?.key ? [item] : [],
    );
  }
  return [];
};

const scriptStep = (id, kitRoot, script, args = []) => ({
  id,
  command: process.execPath,
  args: [join(kitRoot, 'scripts', script), ...args],
});

/**
 * 文档生成唯一编排顺序；全量 docs:gen 与差量 docs-package --only 共用。
 * 产物格式由各步骤自身决定，此处只保证调用顺序与参数一致。
 */
export function buildDocsPipelineSteps({ kitRoot = defaultRoot, only = [] } = {}) {
  const targets = normalizeTargets(only);
  const keys = targets.map((item) => item.key);
  const names = [...new Set(targets.map((item) => item.name))];
  const hasOnly = keys.length > 0;
  const onlyKeys = hasOnly ? keys.join(',') : '';
  const onlyNames = hasOnly ? names.join(',') : '';
  const withOnly = (value) => (hasOnly ? ['--only', value] : []);

  return [
    scriptStep('playground-meta', kitRoot, 'gen-playground-meta.mjs'),
    {
      id: 'uilo-press',
      command: 'pnpm',
      args: ['exec', 'uilo-press', ...(hasOnly ? ['--only', onlyKeys] : [])],
    },
    scriptStep('agent-md', kitRoot, 'gen-agent-md.mjs'),
    scriptStep('verify-docs', kitRoot, 'verify-docs.mjs'),
    scriptStep('sync-readmes', kitRoot, 'sync-readmes.mjs', withOnly(onlyKeys)),
    scriptStep('skill', kitRoot, 'gen-skill.mjs'),
    scriptStep('gen-report-pages', kitRoot, 'gen-report-pages.mjs', withOnly(onlyNames)),
    scriptStep('gen-changelog-pages', kitRoot, 'gen-changelog-pages.mjs', withOnly(onlyNames)),
    scriptStep(
      'add-component-report-links',
      kitRoot,
      'add-component-report-links.mjs',
      withOnly(onlyNames),
    ),
    {
      id: 'prettier',
      command: 'pnpm',
      args: [
        'exec',
        'prettier',
        '--write',
        'docs/**/*.{md,json}',
        'docs/.vitepress/playground/meta.ts',
      ],
    },
  ];
}

const defaultRun = (step, { kitRoot }) =>
  execFileSync(step.command, step.args, {
    cwd: kitRoot,
    stdio: 'inherit',
    timeout: 30 * 60 * 1000,
  });

export function runDocsPipeline({
  kitRoot = defaultRoot,
  only = [],
  run = defaultRun,
  log = console.log,
} = {}) {
  const targets = normalizeTargets(only);
  const steps = buildDocsPipelineSteps({ kitRoot, only: targets });
  for (const step of steps) {
    log(`[docs] ${step.id}`);
    run(step, { kitRoot });
  }
  return { steps, targets };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const index = process.argv.indexOf('--only');
  const only = index >= 0 ? process.argv[index + 1] : '';
  if (index >= 0 && !only) throw new Error('--only 需要 <category/name[,category/name]>');
  const { targets } = runDocsPipeline({ only });
  console.log(
    targets.length > 0
      ? `文档站增量更新：${targets.map((item) => item.key).join(', ')}`
      : '文档站全量生成完成',
  );
}
