<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UResult } from '@uilo/kit-result';
import { UTag } from '@uilo/kit-tag';
import { useData, withBase } from 'vitepress';
import { computed, ref } from 'vue';

import { COVERAGE_GOOD, reportDetailRoute, reportLocale } from '../../report-config.ts';

import { useOverview } from './report-data';

import type { ComponentReport, Coverage } from './report-types';

const { data } = useOverview();
const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));
const showAll = ref(false);

const t = computed(() =>
  zh.value
    ? {
        title: '需要关注',
        reasonFail: 'E2E 未通过',
        reasonUnitFail: '单元未通过',
        reasonLow: `E2E 覆盖率 < ${COVERAGE_GOOD}%`,
        reasonUnitLow: `单元覆盖率 < ${COVERAGE_GOOD}%`,
        reasonMissing: 'E2E 覆盖率未采集',
        reasonUnitMissing: '单元覆盖率未采集',
        reasonSkipped: '含跳过用例',
        all: '展开全部',
        less: '收起',
        empty: '没有需要关注的组件或类库。',
      }
    : {
        title: 'Needs attention',
        reasonFail: 'E2E failed',
        reasonUnitFail: 'Unit failed',
        reasonLow: `E2E coverage < ${COVERAGE_GOOD}%`,
        reasonUnitLow: `Unit coverage < ${COVERAGE_GOOD}%`,
        reasonMissing: 'E2E coverage not collected',
        reasonUnitMissing: 'Unit coverage not collected',
        reasonSkipped: 'Has skipped cases',
        all: 'Show all',
        less: 'Show less',
        empty: 'No components or libraries need attention.',
      },
);

function coverageWarning(coverage: Coverage | null): number {
  if (coverage === null) return 0;
  const lines = coverage.lines;
  return typeof lines === 'number' && lines < COVERAGE_GOOD ? 1 : 0;
}

function isWarning(item: ComponentReport): boolean {
  return (
    item.failed > 0 ||
    item.unit.failed > 0 ||
    item.coverage === null ||
    item.unitCoverage === null ||
    coverageWarning(item.coverage) > 0 ||
    coverageWarning(item.unitCoverage) > 0 ||
    item.skipped > 0 ||
    item.unit.skipped > 0
  );
}

function severity(item: ComponentReport): number {
  if (item.failed > 0 || item.unit.failed > 0) return 0;
  if (isWarning(item)) return 1;
  return 2;
}

function minCoverage(item: ComponentReport): number {
  const values = [item.coverage?.lines, item.unitCoverage?.lines].filter(
    (value): value is number => typeof value === 'number',
  );
  return values.length > 0 ? Math.min(...values) : 101;
}

function itemName(item: ComponentReport): string {
  return (zh.value ? item.displayName?.zh : item.displayName?.en) || item.label;
}

function href(item: ComponentReport): string {
  return withBase(`${reportDetailRoute(item.category, item.name, reportLocale(zh.value))}.html`);
}

function reasons(item: ComponentReport): string[] {
  const list: string[] = [];
  if (item.failed > 0) list.push(t.value.reasonFail);
  if (item.unit.failed > 0) list.push(t.value.reasonUnitFail);
  if (item.coverage === null) list.push(t.value.reasonMissing);
  else if (coverageWarning(item.coverage) > 0) list.push(t.value.reasonLow);
  if (item.unitCoverage === null) list.push(t.value.reasonUnitMissing);
  else if (coverageWarning(item.unitCoverage) > 0) list.push(t.value.reasonUnitLow);
  if (item.skipped > 0 || item.unit.skipped > 0) list.push(t.value.reasonSkipped);
  return list;
}

const warnings = computed(() =>
  (data.value?.components ?? [])
    .filter(isWarning)
    .sort((a, b) => severity(a) - severity(b) || minCoverage(a) - minCoverage(b)),
);

const visible = computed(() => (showAll.value ? warnings.value : warnings.value.slice(0, 6)));
</script>

<template>
  <UResult v-if="data && warnings.length === 0" status="success" :title="t.empty" size="sm" />
  <div v-else-if="data" class="attention">
    <header>
      <h3>
        {{ t.title }} <em>{{ warnings.length }}</em>
      </h3>
      <UButton v-if="warnings.length > 6" link size="sm" @click="showAll = !showAll">
        {{ showAll ? t.less : t.all }}
      </UButton>
    </header>
    <ul>
      <li v-for="item in visible" :key="item.label">
        <UButton tag="a" :href="href(item)" link size="sm">{{ itemName(item) }}</UButton>
        <UTag v-for="reason in reasons(item)" :key="reason" size="sm" round>
          {{ reason }}
        </UTag>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.attention {
  padding: 14px 16px;
  border: 1px solid color-mix(in srgb, var(--uilo-color-state-warning) 40%, var(--vp-c-divider));
  border-radius: 12px;
  background: color-mix(in srgb, var(--uilo-color-state-warning-bg) 55%, var(--vp-c-bg));
}

.attention header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.attention h3 {
  margin: 0;
  font-size: 13px;
  font-weight: 650;
}

.attention h3 em {
  padding: 1px 7px;
  margin-left: 4px;
  border-radius: 999px;
  background: var(--vp-c-bg);
  color: var(--uilo-color-state-warning);
  font-style: normal;
}

.attention ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 6px 14px;
  padding: 0;
  margin: 10px 0 0;
  list-style: none;
}

.attention li {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  font-size: 12px;
}
</style>
