export interface Coverage {
  lines: number | null;
  statements: number | null;
  functions: number | null;
  branches: number | null;
}

export type Tone = 'good' | 'warn' | 'bad' | 'none';
export type Device = 'pc' | 'mobile';

export const DEVICE_VIEWPORT: Record<Device, string> = {
  pc: '1440×900',
  mobile: '390×844',
};

export function coverageTone(value: number | null | undefined): Tone {
  if (typeof value !== 'number') return 'none';
  if (value >= 80) return 'good';
  if (value >= 60) return 'warn';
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
  return /mobile\.spec/i.test(file) ? 'mobile' : 'pc';
}

export const REPORT_CATEGORIES = [
  'basic',
  'form',
  'feedback',
  'layout',
  'navigation',
  'overlay',
  'data',
] as const;

const REPORT_CATEGORY_LABELS: Record<string, { en: string; zh: string }> = {
  basic: { en: 'Basic', zh: '基础' },
  form: { en: 'Form', zh: '表单' },
  feedback: { en: 'Feedback', zh: '反馈' },
  layout: { en: 'Layout', zh: '布局' },
  navigation: { en: 'Navigation', zh: '导航' },
  overlay: { en: 'Overlay', zh: '浮层' },
  data: { en: 'Data Display', zh: '数据展示' },
};

export function categoryLabel(category: string, zh: boolean): string {
  return REPORT_CATEGORY_LABELS[category]?.[zh ? 'zh' : 'en'] ?? category;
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
