<script setup lang="ts">
import { UAlert } from '@uilo/kit-alert';
import { UResult } from '@uilo/kit-result';
import { UStatistic } from '@uilo/kit-statistic';
import { useData } from 'vitepress';
import { computed } from 'vue';

import { useOverview } from './report-data';
import { coverageTone, formatPct, type Tone } from './report-utils';

const { data, error } = useOverview();
const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));

const t = computed(() =>
  zh.value
    ? {
        components: '组件',
        passed: '通过',
        failed: '失败',
        cases: '测试项',
        shots: '截图',
        coverage: '平均覆盖率',
        allPass: '全部组件通过',
        hasFail: '有组件未通过',
        allPassDetail: (cases: number, shots: number) =>
          `共 ${cases} 个测试项、${shots} 张截图，未发现失败。`,
        hasFailDetail: (failed: number, cases: number) =>
          `共 ${failed} 个组件失败，${cases} 个测试项需要排查。`,
        empty: '暂无报告数据，请先运行 pnpm test:report。',
        loading: '加载中…',
      }
    : {
        components: 'Components',
        passed: 'Passed',
        failed: 'Failed',
        cases: 'Cases',
        shots: 'Screenshots',
        coverage: 'Average coverage',
        allPass: 'All components passed',
        hasFail: 'Some components failed',
        allPassDetail: (cases: number, shots: number) =>
          `${cases} cases and ${shots} screenshots, no failures.`,
        hasFailDetail: (failed: number, cases: number) =>
          `${failed} components failed across ${cases} cases.`,
        empty: 'No report data. Run pnpm test:report first.',
        loading: 'Loading…',
      },
);

const conclusion = computed(() => {
  const totals = data.value?.totals;
  if (!totals) return { tone: 'none' as Tone, title: '', detail: '' };
  if (totals.failed > 0) {
    return {
      tone: 'bad' as Tone,
      title: t.value.hasFail,
      detail: t.value.hasFailDetail(totals.failed, totals.cases),
    };
  }
  return {
    tone: 'good' as Tone,
    title: t.value.allPass,
    detail: t.value.allPassDetail(totals.cases, totals.shots),
  };
});

const kpis = computed(() => {
  const totals = data.value?.totals;
  if (!totals) return [];
  return [
    { id: 'components', title: t.value.components, value: totals.components, tone: 'none' },
    { id: 'passed', title: t.value.passed, value: totals.passed, tone: 'good' },
    {
      id: 'failed',
      title: t.value.failed,
      value: totals.failed,
      tone: totals.failed > 0 ? 'bad' : 'none',
    },
    { id: 'cases', title: t.value.cases, value: totals.cases, tone: 'none' },
    { id: 'shots', title: t.value.shots, value: totals.shots, tone: 'none' },
    {
      id: 'coverage',
      title: t.value.coverage,
      value: formatPct(totals.coverage?.lines),
      tone: coverageTone(totals.coverage?.lines),
    },
  ];
});
</script>

<template>
  <UResult v-if="error" status="error" :title="t.empty" size="sm" />
  <UResult v-else-if="!data" status="loading" :title="t.loading" size="sm" />
  <template v-else>
    <UAlert
      :variant="conclusion.tone === 'bad' ? 'danger' : 'success'"
      :title="conclusion.title"
      :description="conclusion.detail"
      show-icon
    />
    <section class="kpis">
      <div v-for="metric in kpis" :key="metric.id" class="kpi" :class="`tone-${metric.tone}`">
        <UStatistic :title="metric.title" :value="metric.value" />
      </div>
    </section>
  </template>
</template>

<style scoped>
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
