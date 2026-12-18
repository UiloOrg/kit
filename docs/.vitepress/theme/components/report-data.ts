import { withBase } from 'vitepress';
import { ref, type Ref } from 'vue';

import { reportDataRoute } from '../../report-config.ts';

import type { Report, ReportIndex } from './report-types';

const isClient = typeof window !== 'undefined';

const overview = ref<ReportIndex | null>(null);
const overviewError = ref(false);
let overviewStarted = false;

async function loadOverview(): Promise<void> {
  try {
    const response = await fetch(withBase(reportDataRoute('index.json')));
    if (!response.ok) throw new Error(String(response.status));
    overview.value = (await response.json()) as ReportIndex;
  } catch {
    overviewError.value = true;
  }
}

export function useOverview(): { data: Ref<ReportIndex | null>; error: Ref<boolean> } {
  if (isClient && !overviewStarted) {
    overviewStarted = true;
    void loadOverview();
  }
  return { data: overview, error: overviewError };
}

interface DetailEntry {
  data: Ref<Report | null>;
  error: Ref<boolean>;
  started: boolean;
}

const details = new Map<string, DetailEntry>();

async function loadDetail(entry: DetailEntry, category: string, name: string): Promise<void> {
  try {
    const response = await fetch(withBase(reportDataRoute(`${category}/${name}.json`)));
    if (!response.ok) throw new Error(String(response.status));
    entry.data.value = (await response.json()) as Report;
  } catch {
    entry.error.value = true;
  }
}

function getDetailEntry(category: string, name: string): DetailEntry {
  const key = `${category}/${name}`;
  let entry = details.get(key);
  if (!entry) {
    entry = { data: ref<Report | null>(null), error: ref(false), started: false };
    details.set(key, entry);
  }
  if (isClient && !entry.started) {
    entry.started = true;
    void loadDetail(entry, category, name);
  }
  return entry;
}

export function useDetail(
  category: string,
  name: string,
): { data: Ref<Report | null>; error: Ref<boolean> } {
  const entry = getDetailEntry(category, name);
  return { data: entry.data, error: entry.error };
}
