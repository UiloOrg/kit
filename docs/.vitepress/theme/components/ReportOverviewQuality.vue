<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { useData } from 'vitepress';
import { computed, ref } from 'vue';

import { useOverview } from './report-data';
import { formatPct, type Coverage } from './report-utils';

interface ComponentReport {
  label: string;
  displayName: { en: string; zh: string };
  coverage: Coverage | null;
  verdict: 'pass' | 'fail' | 'skip';
  failed: number;
}

type BandId = 'low' | 'mid' | 'high' | 'full' | 'none';

const { data } = useOverview();
const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));
const band = ref<BandId | 'all'>('all');

const t = computed(() =>
  zh.value
    ? {
        statusDist: '组件状态',
        coverageDist: '覆盖率分布',
        passed: '通过',
        failed: '失败',
        skipped: '跳过',
        minCoverage: '最低',
        all: '全部',
        bands: {
          low: '< 60%',
          mid: '60–79%',
          high: '80–94%',
          full: '95–100%',
          none: '未采集',
        } as Record<BandId, string>,
      }
    : {
        statusDist: 'Component status',
        coverageDist: 'Coverage distribution',
        passed: 'Passed',
        failed: 'Failed',
        skipped: 'Skipped',
        minCoverage: 'Lowest',
        all: 'All',
        bands: {
          low: '< 60%',
          mid: '60–79%',
          high: '80–94%',
          full: '95–100%',
          none: 'Not collected',
        } as Record<BandId, string>,
      },
);

const bands: { id: BandId; min: number; max: number }[] = [
  { id: 'low', min: 0, max: 59.9 },
  { id: 'mid', min: 60, max: 79.9 },
  { id: 'high', min: 80, max: 94.9 },
  { id: 'full', min: 95, max: 100 },
];

function bandOf(item: ComponentReport): BandId {
  const value = item.coverage?.lines;
  if (typeof value !== 'number') return 'none';
  return bands.find((entry) => value >= entry.min && value <= entry.max)?.id ?? 'none';
}

function itemName(item: ComponentReport): string {
  return (zh.value ? item.displayName?.zh : item.displayName?.en) || item.label;
}

const components = computed(() => (data.value?.components ?? []) as ComponentReport[]);

const statusCounts = computed(() => {
  const counts = { pass: 0, fail: 0, skip: 0 };
  for (const item of components.value) counts[item.verdict] += 1;
  return counts;
});

const buckets = computed(() => {
  const counts: Record<BandId, number> = { low: 0, mid: 0, high: 0, full: 0, none: 0 };
  for (const item of components.value) counts[bandOf(item)] += 1;
  const max = Math.max(1, ...Object.values(counts));
  return [...bands, { id: 'none' as BandId, min: 0, max: 0 }].map((entry) => ({
    ...entry,
    count: counts[entry.id],
    height: Math.round((counts[entry.id] / max) * 100),
  }));
});

const lowest = computed(() => {
  const list = components.value.filter((item) => typeof item.coverage?.lines === 'number');
  if (list.length === 0) return null;
  return list.reduce((min, item) =>
    (item.coverage?.lines ?? 100) < (min.coverage?.lines ?? 100) ? item : min,
  );
});
</script>

<template>
  <div v-if="data" class="charts">
    <article class="chart">
      <header>
        <h3>{{ t.statusDist }}</h3>
        <span>
          {{ t.minCoverage }}
          {{ lowest ? `${itemName(lowest)} · ${formatPct(lowest.coverage?.lines)}` : '—' }}
        </span>
      </header>
      <div class="stack" role="img" :aria-label="t.statusDist">
        <span v-if="statusCounts.pass" class="seg pass" :style="{ flexGrow: statusCounts.pass }" />
        <span v-if="statusCounts.fail" class="seg fail" :style="{ flexGrow: statusCounts.fail }" />
        <span v-if="statusCounts.skip" class="seg skip" :style="{ flexGrow: statusCounts.skip }" />
      </div>
      <div class="legend">
        <span class="pass"><i />{{ t.passed }} {{ statusCounts.pass }}</span>
        <span class="fail"><i />{{ t.failed }} {{ statusCounts.fail }}</span>
        <span class="skip"><i />{{ t.skipped }} {{ statusCounts.skip }}</span>
      </div>
    </article>

    <article class="chart">
      <header>
        <h3>{{ t.coverageDist }}</h3>
        <UButton v-if="band !== 'all'" link size="sm" @click="band = 'all'">{{ t.all }}</UButton>
      </header>
      <div class="bars">
        <button
          v-for="entry in buckets"
          :key="entry.id"
          type="button"
          class="bar"
          :class="[entry.id, { active: band === entry.id }]"
          :aria-pressed="band === entry.id"
          @click="band = band === entry.id ? 'all' : entry.id"
        >
          <span class="bar-fill" :style="{ height: `${Math.max(entry.height, 4)}%` }" />
          <b>{{ entry.count }}</b>
          <small>{{ t.bands[entry.id] }}</small>
        </button>
      </div>
    </article>
  </div>
</template>

<style scoped>
.charts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
}

.chart {
  padding: 14px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.chart header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.chart h3 {
  margin: 0;
  font-size: 13px;
  font-weight: 650;
}

.chart header span {
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.stack {
  display: flex;
  height: 12px;
  margin: 12px 0 8px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--vp-c-bg);
}

.seg.pass,
.legend .pass i {
  background: var(--uilo-color-state-success);
}

.seg.fail,
.legend .fail i {
  background: var(--uilo-color-state-danger);
}

.seg.skip,
.legend .skip i {
  background: var(--uilo-color-state-warning);
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.legend span {
  display: inline-flex;
  gap: 6px;
  align-items: center;
}

.legend i {
  width: 8px;
  height: 8px;
  border-radius: 2px;
}

.bars {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
  align-items: end;
  height: 104px;
  margin-top: 10px;
}

.bar {
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: center;
  justify-content: end;
  height: 100%;
  padding: 4px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: none;
  color: var(--vp-c-text-2);
  cursor: pointer;
}

.bar:hover {
  border-color: var(--vp-c-divider);
}

.bar.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg);
}

.bar-fill {
  width: 70%;
  border-radius: 4px 4px 2px 2px;
  background: color-mix(in srgb, var(--vp-c-brand-1) 32%, transparent);
}

.bar.low .bar-fill {
  background: color-mix(in srgb, var(--uilo-color-state-danger) 40%, transparent);
}

.bar.mid .bar-fill {
  background: color-mix(in srgb, var(--uilo-color-state-warning) 40%, transparent);
}

.bar.full .bar-fill {
  background: color-mix(in srgb, var(--uilo-color-state-success) 40%, transparent);
}

.bar b {
  font-size: 13px;
}

.bar small {
  color: var(--vp-c-text-3);
  font-size: 10px;
  white-space: nowrap;
}
</style>
