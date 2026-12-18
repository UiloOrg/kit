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
        items: '组件与类库',
        passed: '通过',
        failed: '失败',
        unitCases: '单元用例',
        e2eCases: 'E2E 用例',
        shots: '截图',
        unitCoverage: '平均单元覆盖率',
        e2eCoverage: '平均 E2E 覆盖率',
        allPass: '全部组件与类库通过',
        hasFail: '存在未通过项',
        allPassDetail: (unitCases: number, e2eCases: number, shots: number) =>
          `共 ${unitCases} 个单元用例、${e2eCases} 个 E2E 用例、${shots} 张截图，未发现失败。`,
        hasFailDetail: (failedItems: number, failedCases: number) =>
          `${failedItems} 个组件或类库未通过，${failedCases} 个用例失败需要排查。`,
        empty: '暂无报告数据，请先运行 pnpm test:report。',
        loading: '加载中…',
      }
    : {
        items: 'Components & libraries',
        passed: 'Passed',
        failed: 'Failed',
        unitCases: 'Unit cases',
        e2eCases: 'E2E cases',
        shots: 'Screenshots',
        unitCoverage: 'Avg. unit coverage',
        e2eCoverage: 'Avg. E2E coverage',
        allPass: 'All components and libraries passed',
        hasFail: 'Some items failed',
        allPassDetail: (unitCases: number, e2eCases: number, shots: number) =>
          `${unitCases} unit cases, ${e2eCases} E2E cases and ${shots} screenshots, no failures.`,
        hasFailDetail: (failedItems: number, failedCases: number) =>
          `${failedItems} components or libraries failed across ${failedCases} failed cases.`,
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
      detail: t.value.hasFailDetail(totals.failed, totals.unitFailed + totals.e2eFailed),
    };
  }
  return {
    tone: 'good' as Tone,
    title: t.value.allPass,
    detail: t.value.allPassDetail(totals.unitCases, totals.cases, totals.shots),
  };
});

const kpis = computed(() => {
  const totals = data.value?.totals;
  if (!totals) return [];
  return [
    { id: 'items', title: t.value.items, value: totals.components, tone: 'none' },
    { id: 'passed', title: t.value.passed, value: totals.passed, tone: 'good' },
    {
      id: 'failed',
      title: t.value.failed,
      value: totals.failed,
      tone: totals.failed > 0 ? 'bad' : 'none',
    },
    { id: 'unitCases', title: t.value.unitCases, value: totals.unitCases, tone: 'none' },
    { id: 'e2eCases', title: t.value.e2eCases, value: totals.cases, tone: 'none' },
    { id: 'shots', title: t.value.shots, value: totals.shots, tone: 'none' },
    {
      id: 'unitCoverage',
      title: t.value.unitCoverage,
      value: formatPct(totals.unitCoverage?.lines),
      tone: coverageTone(totals.unitCoverage?.lines),
    },
    {
      id: 'e2eCoverage',
      title: t.value.e2eCoverage,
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
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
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
