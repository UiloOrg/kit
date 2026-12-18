import { join } from 'node:path';

import {
  REPORTS_DATA_DIR,
  REPORTS_PAGES_DIR,
  REPORTS_SHOTS_DIR,
  REPORTS_ZH_PAGES_DIR,
  TEST_ARTIFACTS_DIR,
} from './report-config.ts';

import type { ReportLocale } from './report-config.ts';

export function reportsDataDir(root: string, ...segments: string[]): string {
  return join(root, REPORTS_DATA_DIR, ...segments);
}

export function reportsShotsDir(root: string, ...segments: string[]): string {
  return join(root, REPORTS_SHOTS_DIR, ...segments);
}

export function reportsIndexFile(root: string): string {
  return reportsDataDir(root, 'index.json');
}

export function reportsPagesDir(root: string, locale: ReportLocale = 'en'): string {
  return join(root, locale === 'zh' ? REPORTS_ZH_PAGES_DIR : REPORTS_PAGES_DIR);
}

export function componentTestRunDir(
  componentDir: string,
  runId: string,
  ...segments: string[]
): string {
  return join(componentDir, TEST_ARTIFACTS_DIR, runId, ...segments);
}
