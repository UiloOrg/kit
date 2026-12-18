<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UCard } from '@uilo/kit-card';
import { UInput } from '@uilo/kit-input';
import { UProgress } from '@uilo/kit-progress';
import { UResult } from '@uilo/kit-result';
import { USegmented } from '@uilo/kit-segmented';
import { USelect } from '@uilo/kit-select';
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';
import { UTag } from '@uilo/kit-tag';
import { px } from '@uilo/kit-unit';
import { useData, withBase } from 'vitepress';
import { computed, ref } from 'vue';

import {
  COVERAGE_GOOD,
  LINES_COVERAGE_TARGET,
  reportDetailRoute,
  reportLocale,
} from '../../report-config.ts';

import { useOverview } from './report-data';
import {
  REPORT_CATEGORIES,
  categoryLabel,
  coverageTone,
  formatPct,
  progressVariant,
  statusVariant,
  type Tone,
} from './report-utils';

import type { ComponentReport, Coverage } from './report-types';

type StatusFilter = 'all' | 'fail' | 'skipped' | 'warn';
type SortId = 'attention' | 'coverage' | 'name';

const { data } = useOverview();
const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));

const query = ref('');
const category = ref('all');
const status = ref<StatusFilter>('all');
const sortBy = ref<SortId>('attention');
const view = ref<'cards' | 'list'>('list');

const t = computed(() =>
  zh.value
    ? {
        components: '组件与类库',
        passed: '通过',
        failed: '失败',
        notRun: '未运行',
        cases: '用例',
        unitCases: '单元用例',
        e2eCases: 'E2E 用例',
        unitCoverage: '单元覆盖率',
        e2eCoverage: 'E2E 覆盖率',
        pc: 'PC',
        mobile: '移动',
        shots: '截图',
        coverage: '覆盖率',
        coverageMissing: '未采集',
        search: '搜索组件或类库',
        all: '全部',
        filterFail: '失败',
        filterSkipped: '含跳过',
        filterWarn: '需关注',
        sort: '排序',
        sortAttention: '需关注优先',
        sortCoverage: '覆盖率升序',
        sortName: '名称',
        cards: '卡片',
        list: '列表',
        reset: '重置筛选',
        matched: (n: number, total: number) => `匹配 ${n} / ${total} 个组件与类库`,
        open: '查看报告',
        empty: '没有匹配的组件或类库。',
      }
    : {
        components: 'Components & libraries',
        passed: 'Passed',
        failed: 'Failed',
        notRun: 'Not run',
        cases: 'Cases',
        unitCases: 'Unit cases',
        e2eCases: 'E2E cases',
        unitCoverage: 'Unit coverage',
        e2eCoverage: 'E2E coverage',
        pc: 'PC',
        mobile: 'Mobile',
        shots: 'Screenshots',
        coverage: 'Coverage',
        coverageMissing: 'Not collected',
        search: 'Search components or libraries',
        all: 'All',
        filterFail: 'Failed',
        filterSkipped: 'Has skipped',
        filterWarn: 'Needs attention',
        sort: 'Sort',
        sortAttention: 'Attention first',
        sortCoverage: 'Coverage ascending',
        sortName: 'Name',
        cards: 'Cards',
        list: 'List',
        reset: 'Reset filters',
        matched: (n: number, total: number) => `Showing ${n} of ${total} components and libraries`,
        open: 'Open report',
        empty: 'No matching components or libraries.',
      },
);

function itemName(item: ComponentReport): string {
  return (zh.value ? item.displayName?.zh : item.displayName?.en) || item.label;
}

function verdictText(verdict: string): string {
  if (verdict === 'fail') return t.value.failed;
  if (verdict === 'skip') return t.value.notRun;
  return t.value.passed;
}

function href(item: ComponentReport): string {
  return withBase(`${reportDetailRoute(item.category, item.name, reportLocale(zh.value))}.html`);
}

function coverageWarning(coverage: Coverage | null): boolean {
  if (coverage === null) return true;
  const lines = coverage.lines;
  return typeof lines !== 'number' || lines < COVERAGE_GOOD;
}

function isWarning(item: ComponentReport): boolean {
  return (
    item.failed > 0 ||
    item.unit.failed > 0 ||
    coverageWarning(item.coverage) ||
    coverageWarning(item.unitCoverage)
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
  return values.length > 0 ? Math.min(...values) : LINES_COVERAGE_TARGET + 1;
}

const components = computed<ComponentReport[]>(() => data.value?.components ?? []);

const categoryCounts = computed(() => {
  const counts = new Map<string, number>();
  for (const item of components.value) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([id, count]) => ({ id, count }))
    .sort(
      (a, b) =>
        REPORT_CATEGORIES.indexOf(a.id) - REPORT_CATEGORIES.indexOf(b.id) ||
        a.id.localeCompare(b.id),
    );
});

function matchesCategory(item: ComponentReport): boolean {
  return category.value === 'all' || item.category === category.value;
}

function matchesStatus(item: ComponentReport): boolean {
  if (status.value === 'fail') return item.verdict === 'fail';
  if (status.value === 'skipped') return item.skipped > 0 || item.unit.skipped > 0;
  if (status.value === 'warn') return isWarning(item);
  return true;
}

function matchesQuery(item: ComponentReport, keyword: string): boolean {
  if (!keyword) return true;
  return [item.label, item.name, item.displayName?.en, item.displayName?.zh]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(keyword));
}

const filtered = computed(() => {
  const keyword = query.value.trim().toLowerCase();
  return components.value.filter(
    (item) => matchesCategory(item) && matchesStatus(item) && matchesQuery(item, keyword),
  );
});

const sorted = computed(() => {
  const list = [...filtered.value];
  if (sortBy.value === 'name') {
    return list.sort((a, b) => itemName(a).localeCompare(itemName(b), zh.value ? 'zh' : 'en'));
  }
  if (sortBy.value === 'coverage') {
    return list.sort((a, b) => minCoverage(a) - minCoverage(b));
  }
  return list.sort((a, b) => severity(a) - severity(b) || minCoverage(a) - minCoverage(b));
});

const statusOptions = computed(() => [
  { label: t.value.all, value: 'all' },
  { label: t.value.filterFail, value: 'fail' },
  { label: t.value.filterSkipped, value: 'skipped' },
  { label: t.value.filterWarn, value: 'warn' },
]);

const viewOptions = computed(() => [
  { label: t.value.cards, value: 'cards' },
  { label: t.value.list, value: 'list' },
]);

const sortOptions = computed(() => [
  { label: t.value.sortAttention, value: 'attention' },
  { label: t.value.sortCoverage, value: 'coverage' },
  { label: t.value.sortName, value: 'name' },
]);

const tableColumns = computed<TableColumn[]>(() => [
  { key: 'name', title: t.value.components, width: '28%' },
  { key: 'unitCases', title: t.value.unitCases, width: px(78), align: 'right' },
  { key: 'e2eCases', title: t.value.e2eCases, width: px(78), align: 'right' },
  { key: 'unitCoverage', title: t.value.unitCoverage, width: px(150) },
  { key: 'e2eCoverage', title: t.value.e2eCoverage, width: px(150) },
  { key: 'shots', title: t.value.shots, width: px(70), align: 'right' },
  { key: 'action', title: '', align: 'right', width: px(110) },
]);

const tableRows = computed<TableRow[]>(() =>
  sorted.value.map((item) => ({
    key: item.label,
    name: itemName(item),
    label: item.label,
    verdict: item.verdict,
    unitCases: item.unit.cases,
    e2eCases: item.passed + item.failed + item.skipped,
    unitCoverage: typeof item.unitCoverage?.lines === 'number' ? item.unitCoverage.lines : null,
    e2eCoverage: typeof item.coverage?.lines === 'number' ? item.coverage.lines : null,
    shots: item.shots,
    href: href(item),
  })),
);

function toneClass(tone: Tone): string {
  return `tone-${tone}`;
}

function resetFilters(): void {
  query.value = '';
  category.value = 'all';
  status.value = 'all';
}
</script>

<template>
  <div v-if="data">
    <section class="toolbar">
      <UInput
        v-model="query"
        type="search"
        class="search"
        :placeholder="t.search"
        :aria-label="t.search"
        size="sm"
        clearable
      />
      <div class="tabs" role="tablist" :aria-label="t.components">
        <button
          type="button"
          class="tab"
          :class="{ active: category === 'all' }"
          @click="category = 'all'"
        >
          {{ t.all }} {{ data.totals.components }}
        </button>
        <button
          v-for="entry in categoryCounts"
          :key="entry.id"
          type="button"
          class="tab"
          :class="{ active: category === entry.id }"
          @click="category = entry.id"
        >
          {{ categoryLabel(entry.id, zh) }} {{ entry.count }}
        </button>
      </div>
      <USegmented
        :model-value="status"
        :options="statusOptions"
        size="sm"
        :aria-label="t.filterWarn"
        @update:model-value="(value) => (status = String(value) as StatusFilter)"
      />
      <label class="sort">
        <span>{{ t.sort }}</span>
        <USelect
          :model-value="sortBy"
          :options="sortOptions"
          size="sm"
          :aria-label="t.sort"
          @update:model-value="(value) => (sortBy = String(value) as SortId)"
        />
      </label>
      <USegmented
        :model-value="view"
        :options="viewOptions"
        size="sm"
        :aria-label="t.list"
        @update:model-value="(value) => (view = value === 'list' ? 'list' : 'cards')"
      />
    </section>

    <p class="count">
      <span>{{ t.matched(sorted.length, components.length) }}</span>
      <UButton
        v-if="query || category !== 'all' || status !== 'all'"
        link
        size="sm"
        @click="resetFilters"
      >
        {{ t.reset }}
      </UButton>
    </p>

    <UResult v-if="sorted.length === 0" status="empty" :title="t.empty" size="sm" />

    <section v-else-if="view === 'cards'" class="grid">
      <UCard
        v-for="item in sorted"
        :key="item.label"
        class="card"
        :class="[item.verdict, toneClass(coverageTone(item.coverage?.lines))]"
        hoverable
      >
        <div class="card-head">
          <strong class="card-title">{{ itemName(item) }}</strong>
          <UTag :variant="statusVariant(item.verdict)" size="sm" round>
            {{ verdictText(item.verdict) }}
          </UTag>
        </div>
        <p class="pkg">{{ item.label }}</p>
        <div class="coverage-row" :class="toneClass(coverageTone(item.unitCoverage?.lines))">
          <span>{{ t.unitCoverage }}</span>
          <b>{{ formatPct(item.unitCoverage?.lines) }}</b>
          <UProgress
            v-if="item.unitCoverage"
            :value="item.unitCoverage.lines ?? 0"
            :variant="progressVariant(item.unitCoverage.lines)"
            size="sm"
            :label="`${itemName(item)} ${t.unitCoverage}`"
          />
        </div>
        <div class="coverage-row" :class="toneClass(coverageTone(item.coverage?.lines))">
          <span>{{ t.e2eCoverage }}</span>
          <b>{{ formatPct(item.coverage?.lines) }}</b>
          <UProgress
            v-if="item.coverage"
            :value="item.coverage.lines ?? 0"
            :variant="progressVariant(item.coverage.lines)"
            size="sm"
            :label="`${itemName(item)} ${t.e2eCoverage}`"
          />
        </div>
        <p class="card-foot">
          {{ t.unitCases }} {{ item.unit.cases }} · {{ t.e2eCases }}
          {{ item.passed + item.failed + item.skipped }} · {{ t.pc }} {{ item.pc }} · {{ t.mobile }}
          {{ item.mobile }} · {{ t.shots }} {{ item.shots }}
        </p>
        <template #footer>
          <UButton tag="a" :href="href(item)" variant="secondary" size="sm" block>
            {{ t.open }}
          </UButton>
        </template>
      </UCard>
    </section>

    <UTable v-else :columns="tableColumns" :rows="tableRows" row-key="key" striped>
      <template #cell="{ column, value, row }">
        <span v-if="column.key === 'name'" class="row-name">
          <UTag :variant="statusVariant(String(row.verdict))" size="sm" round>
            {{ verdictText(String(row.verdict)) }}
          </UTag>
          <strong>{{ value }}</strong>
          <small>{{ row.label }}</small>
        </span>
        <span
          v-else-if="column.key === 'unitCoverage' || column.key === 'e2eCoverage'"
          class="table-coverage"
        >
          <UProgress
            :value="typeof value === 'number' ? value : 0"
            :variant="progressVariant(typeof value === 'number' ? value : null)"
            size="sm"
            :label="`${value} ${column.title}`"
          />
          <b>{{ formatPct(typeof value === 'number' ? value : null) }}</b>
        </span>
        <UButton
          v-else-if="column.key === 'action'"
          tag="a"
          :href="String(row.href)"
          link
          size="sm"
        >
          {{ t.open }}
        </UButton>
        <template v-else>{{ value }}</template>
      </template>
    </UTable>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 10px;
  margin-bottom: 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.search {
  flex: 1 1 200px;
  max-width: 280px;
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.tab {
  padding: 5px 9px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12px;
  cursor: pointer;
}

.tab.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.sort {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.count {
  display: flex;
  gap: 10px;
  align-items: center;
  margin: 0 0 10px;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 12px;
}

.card {
  overflow: hidden;
  border-left: 3px solid var(--tone);
}

.card.fail {
  border-color: color-mix(in srgb, var(--uilo-color-state-danger) 55%, var(--vp-c-divider));
  border-left-color: var(--uilo-color-state-danger);
}

.card-head {
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
}

.card-title {
  overflow: hidden;
  font-size: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pkg {
  margin: 2px 0 8px;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
}

.coverage-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 8px;
  align-items: center;
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.coverage-row b {
  color: var(--vp-c-text-1);
  font-size: 12px;
}

.coverage-row :deep(.u-progress) {
  grid-column: 1 / -1;
}

.card-foot {
  margin: 8px 0 0;
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.row-name {
  display: flex;
  gap: 8px;
  align-items: center;
  min-width: 0;
}

.row-name strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.row-name small {
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
}

.table-coverage {
  display: flex;
  gap: 8px;
  align-items: center;
}

.table-coverage :deep(.u-progress) {
  flex: 1;
}

.tone-good {
  --tone: var(--uilo-color-state-success);
}

.tone-warn {
  --tone: var(--uilo-color-state-warning);
}

.tone-bad {
  --tone: var(--uilo-color-state-danger);
}

.tone-none {
  --tone: var(--vp-c-text-3);
}

@media (max-width: 720px) {
  .search {
    max-width: none;
  }

  .search :deep(input) {
    font-size: 16px;
  }
}
</style>
