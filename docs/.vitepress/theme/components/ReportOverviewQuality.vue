<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import {
  COVERAGE_BANDS,
  COVERAGE_FULL,
  COVERAGE_GOOD,
  COVERAGE_WARN,
  LINES_COVERAGE_TARGET,
  coverageBandOf,
  type CoverageBandId,
} from '../../report-config.ts';

import { useOverview } from './report-data';
import { formatPct } from './report-utils';

import type { ComponentReport } from './report-types';

type CoverageField = 'coverage' | 'unitCoverage';

const { data } = useOverview();
const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));

const t = computed(() =>
  zh.value
    ? {
        statusDist: '组件与类库状态',
        unitDist: '单元覆盖率分布',
        e2eDist: 'E2E 覆盖率分布',
        passed: '通过',
        failed: '失败',
        skipped: '跳过',
        minCoverage: '最低',
        bands: {
          low: `< ${COVERAGE_WARN}%`,
          mid: `${COVERAGE_WARN}–${COVERAGE_GOOD - 1}%`,
          high: `${COVERAGE_GOOD}–${COVERAGE_FULL - 1}%`,
          full: `${COVERAGE_FULL}–${LINES_COVERAGE_TARGET}%`,
          none: '未采集',
        } as Record<CoverageBandId, string>,
      }
    : {
        statusDist: 'Component & library status',
        unitDist: 'Unit coverage distribution',
        e2eDist: 'E2E coverage distribution',
        passed: 'Passed',
        failed: 'Failed',
        skipped: 'Skipped',
        minCoverage: 'Lowest',
        bands: {
          low: `< ${COVERAGE_WARN}%`,
          mid: `${COVERAGE_WARN}–${COVERAGE_GOOD - 1}%`,
          high: `${COVERAGE_GOOD}–${COVERAGE_FULL - 1}%`,
          full: `${COVERAGE_FULL}–${LINES_COVERAGE_TARGET}%`,
          none: 'Not collected',
        } as Record<CoverageBandId, string>,
      },
);

function bandOf(item: ComponentReport, field: CoverageField): CoverageBandId {
  return coverageBandOf(item[field]?.lines);
}

function itemName(item: ComponentReport): string {
  return (zh.value ? item.displayName?.zh : item.displayName?.en) || item.label;
}

const components = computed<ComponentReport[]>(() => data.value?.components ?? []);

const statusCounts = computed(() => {
  const counts = { pass: 0, fail: 0, skip: 0 };
  for (const item of components.value) counts[item.verdict] += 1;
  return counts;
});

function coverageChart(field: CoverageField, title: string) {
  const counts: Record<CoverageBandId, number> = { low: 0, mid: 0, high: 0, full: 0, none: 0 };
  for (const item of components.value) counts[bandOf(item, field)] += 1;
  const max = Math.max(1, ...Object.values(counts));
  const buckets = [...COVERAGE_BANDS, { id: 'none' as const, min: 0, max: 0 }].map((entry) => ({
    ...entry,
    count: counts[entry.id],
    height: Math.round((counts[entry.id] / max) * 100),
  }));
  const measured = components.value.filter((item) => typeof item[field]?.lines === 'number');
  const lowest =
    measured.length === 0
      ? null
      : measured.reduce((min, item) =>
          (item[field]?.lines ?? LINES_COVERAGE_TARGET) <
          (min[field]?.lines ?? LINES_COVERAGE_TARGET)
            ? item
            : min,
        );
  return {
    id: field,
    title,
    buckets,
    lowest,
    lowText: lowest ? `${itemName(lowest)} · ${formatPct(lowest[field]?.lines)}` : '—',
  };
}

const coverageCharts = computed(() => [
  coverageChart('unitCoverage', t.value.unitDist),
  coverageChart('coverage', t.value.e2eDist),
]);
</script>

<template>
  <div v-if="data" class="charts">
    <article class="chart">
      <header>
        <h3>{{ t.statusDist }}</h3>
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

    <article v-for="chart in coverageCharts" :key="chart.id" class="chart">
      <header>
        <h3>{{ chart.title }}</h3>
        <span>{{ t.minCoverage }} {{ chart.lowText }}</span>
      </header>
      <div class="bars">
        <div
          v-for="entry in chart.buckets"
          :key="entry.id"
          class="bar"
          :class="entry.id"
          :aria-label="`${t.bands[entry.id]} ${entry.count}`"
        >
          <span class="bar-fill" :style="{ height: `${Math.max(entry.height, 4)}%` }" />
          <b>{{ entry.count }}</b>
          <small>{{ t.bands[entry.id] }}</small>
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
.charts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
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
  color: var(--vp-c-text-2);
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
