<script setup lang="ts">
import { UResult } from '@uilo/kit-result';
import { UStatistic } from '@uilo/kit-statistic';
import { UTag } from '@uilo/kit-tag';
import { useData } from 'vitepress';
import { computed } from 'vue';

import { useDetail } from './report-data';
import { coverageTone, formatPct, isFailedStatus, statusVariant } from './report-utils';

const props = defineProps<{ category: string; name: string }>();
const { data, error } = useDetail(props.category, props.name);
const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));

const t = computed(() =>
  zh.value
    ? {
        passed: '通过',
        failed: '失败',
        unitCases: '单元用例',
        e2eCases: 'E2E 用例',
        pc: 'PC',
        mobile: '移动',
        shots: '截图',
        unitCoverage: '单元覆盖率',
        e2eCoverage: 'E2E 覆盖率',
        units: '单元测试',
        e2e: 'E2E 测试',
        run: '运行',
        generated: '生成时间',
        empty: '暂无报告数据，请先运行 pnpm test:report。',
        loading: '加载中…',
        verdict: { pass: '通过', fail: '未通过', skip: '跳过' } as Record<string, string>,
      }
    : {
        passed: 'Passed',
        failed: 'Failed',
        unitCases: 'Unit cases',
        e2eCases: 'E2E cases',
        pc: 'PC',
        mobile: 'Mobile',
        shots: 'Screenshots',
        unitCoverage: 'Unit coverage',
        e2eCoverage: 'E2E coverage',
        units: 'Unit tests',
        e2e: 'E2E tests',
        run: 'Run',
        generated: 'Generated',
        empty: 'No report data. Run pnpm test:report first.',
        loading: 'Loading…',
        verdict: { pass: 'Passed', fail: 'Failed', skip: 'Skipped' } as Record<string, string>,
      },
);

function countsOf(cases: { status: string }[]): {
  passed: number;
  failed: number;
  skipped: number;
} {
  let passed = 0;
  let failed = 0;
  let skipped = 0;
  for (const item of cases) {
    if (item.status === 'passed') passed += 1;
    else if (isFailedStatus(item.status)) failed += 1;
    else if (item.status === 'skipped') skipped += 1;
  }
  return { passed, failed, skipped };
}

const unitCounts = computed(() => countsOf(data.value?.unitCases ?? []));
const e2eCounts = computed(() => countsOf(data.value?.cases ?? []));

const kpis = computed(() => {
  const report = data.value;
  if (!report) return [];
  return [
    {
      id: 'unitCases',
      title: t.value.unitCases,
      value: report.unitCases.length,
      tone: 'none',
    },
    { id: 'unitPassed', title: t.value.units, value: unitCounts.value.passed, tone: 'good' },
    {
      id: 'unitFailed',
      title: `${t.value.units} · ${t.value.failed}`,
      value: unitCounts.value.failed,
      tone: unitCounts.value.failed > 0 ? 'bad' : 'none',
    },
    { id: 'e2eCases', title: t.value.e2eCases, value: report.cases.length, tone: 'none' },
    { id: 'e2ePassed', title: t.value.e2e, value: e2eCounts.value.passed, tone: 'good' },
    {
      id: 'e2eFailed',
      title: `${t.value.e2e} · ${t.value.failed}`,
      value: e2eCounts.value.failed,
      tone: e2eCounts.value.failed > 0 ? 'bad' : 'none',
    },
    { id: 'shots', title: t.value.shots, value: report.shots, tone: 'none' },
    {
      id: 'devices',
      title: `${t.value.pc} / ${t.value.mobile}`,
      value: `${report.pc} / ${report.mobile}`,
      tone: 'none',
    },
  ];
});

function ringOf(value: number | null | undefined) {
  if (typeof value !== 'number') return null;
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  return {
    value,
    radius,
    circumference,
    offset: circumference * (1 - value / 100),
    tone: coverageTone(value),
  };
}

const rings = computed(() => {
  const report = data.value;
  if (!report) return [];
  const list = [
    { id: 'unit', label: t.value.units, ring: ringOf(report.unitCoverage?.lines) },
    { id: 'e2e', label: t.value.e2e, ring: ringOf(report.coverage?.lines) },
  ];
  return list.filter((item) => item.ring !== null);
});
</script>

<template>
  <UResult v-if="error" status="error" :title="t.empty" size="sm" />
  <UResult v-else-if="!data" status="loading" :title="t.loading" size="sm" />
  <template v-else>
    <header class="head" :class="`verdict-${data.verdict}`">
      <div class="identity">
        <p class="meta">
          {{ data.label }} · {{ t.run }} {{ data.runId }} · {{ t.generated }}
          {{ data.generatedAt }}
        </p>
        <p class="badges">
          <UTag :variant="statusVariant(data.verdict)" size="sm" round>
            {{ t.verdict[data.verdict] ?? data.verdict }}
          </UTag>
          <UTag v-if="data.unitCoverage" size="sm" round>
            {{ t.unitCoverage }} {{ formatPct(data.unitCoverage.lines) }}
          </UTag>
          <UTag v-if="data.coverage" size="sm" round>
            {{ t.e2eCoverage }} {{ formatPct(data.coverage.lines) }}
          </UTag>
        </p>
      </div>
      <div v-if="rings.length" class="rings">
        <div v-for="item in rings" :key="item.id" class="ring-wrap">
          <div class="ring" :class="item.ring?.tone">
            <svg viewBox="0 0 80 80" :aria-label="`${item.label} ${item.ring?.value}%`" role="img">
              <circle class="track" cx="40" cy="40" :r="item.ring?.radius" />
              <circle
                class="value"
                cx="40"
                cy="40"
                :r="item.ring?.radius"
                :stroke-dasharray="item.ring?.circumference"
                :stroke-dashoffset="item.ring?.offset"
              />
            </svg>
            <b>{{ formatPct(item.ring?.value) }}</b>
          </div>
          <span>{{ item.label }}</span>
        </div>
      </div>
    </header>

    <section class="kpis">
      <div v-for="metric in kpis" :key="metric.id" class="kpi" :class="`tone-${metric.tone}`">
        <UStatistic :title="metric.title" :value="metric.value" />
      </div>
    </section>
  </template>
</template>

<style scoped>
.head {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-start;
  justify-content: space-between;
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-left: 4px solid var(--uilo-color-state-success);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.head.verdict-fail {
  border-left-color: var(--uilo-color-state-danger);
}

.head.verdict-skip {
  border-left-color: var(--uilo-color-state-warning);
}

.meta {
  margin: 0 0 10px;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
}

.rings {
  display: flex;
  gap: 16px;
}

.ring-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.ring {
  position: relative;
  width: 84px;
  height: 84px;
  color: var(--uilo-color-state-success);
}

.ring.warn {
  color: var(--uilo-color-state-warning);
}

.ring.bad {
  color: var(--uilo-color-state-danger);
}

.ring svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.ring circle {
  fill: none;
  stroke-width: 6;
}

.ring .track {
  stroke: var(--vp-c-divider);
}

.ring .value {
  stroke: currentColor;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.4s ease;
}

.ring b {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 8px;
  margin-top: 12px;
}

.kpi {
  padding: 10px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}

.kpi :deep(.u-statistic__value) {
  font-size: 22px;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.kpi.tone-good :deep(.u-statistic__value) {
  color: var(--uilo-color-state-success);
}

.kpi.tone-warn :deep(.u-statistic__value) {
  color: var(--uilo-color-state-warning);
}

.kpi.tone-bad :deep(.u-statistic__value) {
  color: var(--uilo-color-state-danger);
}
</style>
