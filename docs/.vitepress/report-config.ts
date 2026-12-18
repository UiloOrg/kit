export type ReportLocale = 'en' | 'zh';

export const REPORTS_ROUTE = '/reports';
export const REPORTS_LOCALE_PREFIX = '/zh-CN';
export const REPORTS_DATA_ROUTE = `${REPORTS_ROUTE}/data`;
export const REPORTS_SHOTS_ROUTE = `${REPORTS_ROUTE}/screenshots`;
export const REPORTS_DATA_DIR = `docs/public${REPORTS_DATA_ROUTE}`;
export const REPORTS_SHOTS_DIR = `docs/public${REPORTS_SHOTS_ROUTE}`;
export const REPORTS_PAGES_DIR = `docs${REPORTS_ROUTE}`;
export const REPORTS_ZH_PAGES_DIR = `docs${REPORTS_LOCALE_PREFIX}${REPORTS_ROUTE}`;
export const REPORTS_RELATIVE_LINK_PREFIX = `..${REPORTS_ROUTE}`;

export const LINES_COVERAGE_TARGET = 100;
export const COVERAGE_WARN = 60;
export const COVERAGE_GOOD = 80;
export const COVERAGE_FULL = 95;

export type CoverageBandId = 'low' | 'mid' | 'high' | 'full' | 'none';

export interface CoverageBand {
  id: Exclude<CoverageBandId, 'none'>;
  min: number;
  max: number;
}

export const COVERAGE_BANDS: readonly CoverageBand[] = [
  { id: 'low', min: 0, max: COVERAGE_WARN - 0.1 },
  { id: 'mid', min: COVERAGE_WARN, max: COVERAGE_GOOD - 0.1 },
  { id: 'high', min: COVERAGE_GOOD, max: COVERAGE_FULL - 0.1 },
  { id: 'full', min: COVERAGE_FULL, max: LINES_COVERAGE_TARGET },
];

export function coverageBandOf(value: number | null | undefined): CoverageBandId {
  if (typeof value !== 'number') return 'none';
  return COVERAGE_BANDS.find((band) => value >= band.min && value <= band.max)?.id ?? 'none';
}

export const MOBILE_SPEC_PATTERN = /mobile\.spec/i;
export const MOBILE_SPEC_FILENAME = 'mobile.spec.ts';

export const DEFAULT_TEST_RUN_ID = 'manual';
export const TEST_RUN_ID_ENV = 'UILO_TEST_RUN_ID';
export const TEST_ARTIFACTS_DIR = 'tests/artifacts';
export const COMPONENT_TEST_PORT = 4175;

export interface ViewportSize {
  readonly width: number;
  readonly height: number;
}

export const PC_VIEWPORT = { width: 1440, height: 900 } as const;
export const MOBILE_VIEWPORT = { width: 390, height: 844 } as const;

export function viewportLabel(viewport: ViewportSize): string {
  return `${viewport.width}×${viewport.height}`;
}

export function reportLocale(zh: boolean): ReportLocale {
  return zh ? 'zh' : 'en';
}

export function reportsRoute(locale: ReportLocale = 'en'): string {
  return locale === 'zh' ? `${REPORTS_LOCALE_PREFIX}${REPORTS_ROUTE}` : REPORTS_ROUTE;
}

export function reportsOverviewLink(locale: ReportLocale = 'en'): string {
  return `${reportsRoute(locale)}/`;
}

export function reportDetailRoute(
  category: string,
  name: string,
  locale: ReportLocale = 'en',
): string {
  return `${reportsRoute(locale)}/${category}/${name}`;
}

export function reportDataRoute(relativePath: string): string {
  return `${REPORTS_DATA_ROUTE}/${relativePath.replace(/^\/+/, '')}`;
}

export function reportShotRoute(relativePath: string): string {
  return `${REPORTS_SHOTS_ROUTE}/${relativePath.replace(/^\/+/, '')}`;
}
