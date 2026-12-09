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
        skipped: '跳过',
        cases: '测试项',
        pc: 'PC',
        mobile: '移动',
        shots: '截图',
        coverage: '覆盖率',
        run: '运行',
        generated: '生成时间',
        empty: '暂无报告数据，请先运行 pnpm test:report。',
        loading: '加载中…',
        verdict: { pass: '通过', fail: '未通过', skip: '跳过' } as Record<string, string>,
      }
    : {
        passed: 'Passed',
        failed: 'Failed',
        skipped: 'Skipped',
        cases: 'Cases',
        pc: 'PC',
        mobile: 'Mobile',
        shots: 'Screenshots',
        coverage: 'Coverage',
        run: 'Run',
        generated: 'Generated',
        empty: 'No report data. Run pnpm test:report first.',
        loading: 'Loading…',
        verdict: { pass: 'Passed', fail: 'Failed', skip: 'Skipped' } as Record<string, string>,
      },
);

const counts = computed(() => {
  let passed = 0;
  let failed = 0;
  let skipped = 0;
  for (const item of data.value?.cases ?? []) {
    if (item.status === 'passed') passed += 1;
    else if (isFailedStatus(item.status)) failed += 1;
    else if (item.status === 'skipped') skipped += 1;
  }
  return { passed, failed, skipped };
});

const kpis = computed(() => {
  const report = data.value;
  if (!report) return [];
  return [
    { id: 'cases', title: t.value.cases, value: report.cases.length, tone: 'none' },
    { id: 'passed', title: t.value.passed, value: counts.value.passed, tone: 'good' },
    {
      id: 'failed',
      title: t.value.failed,
      value: counts.value.failed,
      tone: counts.value.failed > 0 ? 'bad' : 'none',
    },
    {
      id: 'skipped',
      title: t.value.skipped,
      value: counts.value.skipped,
      tone: counts.value.skipped > 0 ? 'warn' : 'none',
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

const ring = computed(() => {
  const value = data.value?.coverage?.lines;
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
          <UTag v-if="data.coverage" size="sm" round>
            {{ t.coverage }} {{ formatPct(data.coverage.lines) }}
          </UTag>
        </p>
      </div>
      <div v-if="ring" class="ring" :class="ring.tone">
        <svg viewBox="0 0 80 80" :aria-label="`${t.coverage} ${ring.value}%`" role="img">
          <circle class="track" cx="40" cy="40" :r="ring.radius" />
          <circle
            class="value"
            cx="40"
            cy="40"
            :r="ring.radius"
            :stroke-dasharray="ring.circumference"
            :stroke-dashoffset="ring.offset"
          />
        </svg>
        <b>{{ formatPct(ring.value) }}</b>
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
