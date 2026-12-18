import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { loadUiloConfig } from '@uilo/config/docs';

const COVERAGE_KEYS = ['lines', 'statements', 'functions', 'branches'];

function readJson(file) {
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
}

function readI18n(dir, locale) {
  return readJson(join(dir, 'src', 'i18n', `${locale}.json`));
}

export function readComponentDisplayName(dir) {
  const pkg = readJson(join(dir, 'package.json'));
  const en = readI18n(dir, 'en-US');
  const zh = readI18n(dir, 'zh-CN');
  const loaded = loadUiloConfig(dir);
  const docsPackage = loaded.error ? null : loaded.config?.docs?.package;
  const configName = docsPackage?.kind === 'library' ? undefined : docsPackage?.name;
  const prefix = configName ?? pkg.uilo?.name ?? '';
  const build = (title) => [prefix, title].filter(Boolean).join(' ');
  const fallback = configName ?? pkg.uilo?.name ?? pkg.name ?? '';
  return {
    en: build(en['meta.title']) || fallback,
    zh: build(zh['meta.title'] ?? en['meta.title']) || fallback,
  };
}

function readCoverageSummary(file) {
  if (!existsSync(file)) return null;
  const summary = readJson(file);
  const totals = Object.fromEntries(COVERAGE_KEYS.map((key) => [key, [0, 0]]));
  for (const [path, data] of Object.entries(summary)) {
    if (path === 'total' || !/[/\\]src[/\\]/.test(path)) continue;
    for (const key of COVERAGE_KEYS) {
      const item = data?.[key];
      if (!item) continue;
      totals[key][0] += item.covered ?? 0;
      totals[key][1] += item.total ?? 0;
    }
  }
  return Object.fromEntries(
    COVERAGE_KEYS.map((key) => {
      const [covered, total] = totals[key];
      return [key, total > 0 ? Math.floor((covered / total) * 1000) / 10 : null];
    }),
  );
}

export function readComponentCoverage(dir, runId = process.env.UILO_TEST_RUN_ID ?? 'manual') {
  return readCoverageSummary(
    join(dir, 'tests', 'artifacts', runId, 'coverage', 'coverage-summary.json'),
  );
}

export function readUnitCoverage(dir, runId = process.env.UILO_TEST_RUN_ID ?? 'manual') {
  return readCoverageSummary(
    join(dir, 'tests', 'artifacts', runId, 'unit', 'coverage', 'coverage-summary.json'),
  );
}
