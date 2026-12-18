import { KIT_CATEGORY_IDS, kitCategoryLabel } from '../../../../categories.ts';
import {
  COVERAGE_GOOD,
  COVERAGE_WARN,
  MOBILE_SPEC_PATTERN,
  MOBILE_VIEWPORT,
  PC_VIEWPORT,
  viewportLabel,
} from '../../report-config.ts';

export type Tone = 'good' | 'warn' | 'bad' | 'none';
export type Device = 'pc' | 'mobile';

export const DEVICE_VIEWPORT: Record<Device, string> = {
  pc: viewportLabel(PC_VIEWPORT),
  mobile: viewportLabel(MOBILE_VIEWPORT),
};

export function coverageTone(value: number | null | undefined): Tone {
  if (typeof value !== 'number') return 'none';
  if (value >= COVERAGE_GOOD) return 'good';
  if (value >= COVERAGE_WARN) return 'warn';
  return 'bad';
}

export function formatPct(value: number | null | undefined): string {
  return typeof value === 'number' ? `${value}%` : '—';
}

export function formatMs(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)} ms`;
  return `${(ms / 1000).toFixed(1)} s`;
}

export function deviceOf(file: string): Device {
  return MOBILE_SPEC_PATTERN.test(file) ? 'mobile' : 'pc';
}

export const REPORT_CATEGORIES: readonly string[] = KIT_CATEGORY_IDS;

export function categoryLabel(category: string, zh: boolean): string {
  return kitCategoryLabel(category, zh ? 'zh-CN' : 'en-US');
}

export interface ReportMenuItem {
  label: string;
  href: string;
  active: boolean;
}

export interface ReportMenuGroup {
  title: string;
  items: ReportMenuItem[];
}

export function isFailedStatus(status: string): boolean {
  return status === 'failed' || status === 'timedOut' || status === 'interrupted';
}

export function statusVariant(status: string): 'success' | 'warning' | 'danger' {
  if (status === 'skipped') return 'warning';
  if (isFailedStatus(status)) return 'danger';
  return 'success';
}

export function progressVariant(
  value: number | null | undefined,
): 'success' | 'warning' | 'danger' | 'primary' {
  const tone = coverageTone(value);
  if (tone === 'good') return 'success';
  if (tone === 'warn') return 'warning';
  if (tone === 'bad') return 'danger';
  return 'primary';
}

export function caseId(item: { file: string; line: number; title: string }): string {
  const raw = `${item.file}:${item.line}:${item.title}`;
  let hash = 0;
  for (let index = 0; index < raw.length; index += 1) {
    hash = (hash * 31 + raw.charCodeAt(index)) >>> 0;
  }
  return `case-${hash.toString(36)}`;
}
