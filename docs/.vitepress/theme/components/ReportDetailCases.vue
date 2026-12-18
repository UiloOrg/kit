<script setup lang="ts">
import { UInput } from '@uilo/kit-input';
import { UResult } from '@uilo/kit-result';
import { USegmented } from '@uilo/kit-segmented';
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';
import { UTag } from '@uilo/kit-tag';
import { px } from '@uilo/kit-unit';
import { useData } from 'vitepress';
import { computed, ref } from 'vue';

import { useDetail } from './report-data';
import { caseId, deviceOf, formatMs, isFailedStatus, statusVariant } from './report-utils';

type StatusFilter = 'all' | 'failed' | 'passed' | 'skipped';

const props = defineProps<{ category: string; name: string; kind?: 'unit' | 'e2e' }>();
const { data } = useDetail(props.category, props.name);
const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));
const unitMode = computed(() => props.kind === 'unit');
const dataCases = computed(
  () => (unitMode.value ? data.value?.unitCases : data.value?.cases) ?? [],
);

const query = ref('');
const statusFilter = ref<StatusFilter>('all');

const t = computed(() =>
  zh.value
    ? {
        passed: '通过',
        failed: '失败',
        skipped: '跳过',
        cases: '测试项',
        device: '设备',
        duration: '耗时',
        shots: '截图',
        search: '搜索测试项',
        all: '全部',
        empty: '没有匹配的测试项。',
        status: {
          passed: '通过',
          failed: '失败',
          timedOut: '超时',
          skipped: '跳过',
          interrupted: '中断',
        } as Record<string, string>,
        devices: { pc: 'PC', mobile: '移动', unit: '单元' } as Record<string, string>,
      }
    : {
        passed: 'Passed',
        failed: 'Failed',
        skipped: 'Skipped',
        cases: 'Cases',
        device: 'Device',
        duration: 'Duration',
        shots: 'Screenshots',
        search: 'Search cases',
        all: 'All',
        empty: 'No matching cases.',
        status: {
          passed: 'Passed',
          failed: 'Failed',
          timedOut: 'Timed out',
          skipped: 'Skipped',
          interrupted: 'Interrupted',
        } as Record<string, string>,
        devices: { pc: 'PC', mobile: 'Mobile', unit: 'Unit' } as Record<string, string>,
      },
);

const counts = computed(() => {
  let passed = 0;
  let failed = 0;
  let skipped = 0;
  for (const item of dataCases.value) {
    if (item.status === 'passed') passed += 1;
    else if (isFailedStatus(item.status)) failed += 1;
    else if (item.status === 'skipped') skipped += 1;
  }
  return { passed, failed, skipped };
});

const statusOptions = computed(() => [
  { label: `${t.value.all} ${dataCases.value.length}`, value: 'all' },
  { label: `${t.value.failed} ${counts.value.failed}`, value: 'failed' },
  { label: `${t.value.passed} ${counts.value.passed}`, value: 'passed' },
  { label: `${t.value.skipped} ${counts.value.skipped}`, value: 'skipped' },
]);

const filtered = computed(() => {
  const keyword = query.value.trim().toLowerCase();
  return dataCases.value.filter((item) => {
    if (statusFilter.value === 'failed' && !isFailedStatus(item.status)) return false;
    if (statusFilter.value === 'passed' && item.status !== 'passed') return false;
    if (statusFilter.value === 'skipped' && item.status !== 'skipped') return false;
    if (!keyword) return true;
    return `${item.title} ${item.file} ${item.status}`.toLowerCase().includes(keyword);
  });
});

const columns = computed<TableColumn[]>(() => [
  { key: 'status', title: '', width: px(84) },
  { key: 'title', title: t.value.cases },
  ...(unitMode.value ? [] : [{ key: 'device', title: t.value.device, width: px(76) }]),
  { key: 'duration', title: t.value.duration, width: px(88), align: 'right' },
  ...(unitMode.value
    ? []
    : [{ key: 'shots', title: t.value.shots, width: px(70), align: 'right' }]),
]);

const rows = computed<TableRow[]>(() =>
  filtered.value.map((item) => ({
    key: caseId(item),
    status: item.status,
    title: item.title,
    device: unitMode.value ? t.value.devices.unit : (t.value.devices[deviceOf(item.file)] ?? ''),
    duration: formatMs(item.durationMs),
    shots: unitMode.value ? 0 : item.shots.length,
    href: `#${caseId(item)}`,
  })),
);

function statusLabel(status: string): string {
  return t.value.status[status] ?? status;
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
      <USegmented
        :model-value="statusFilter"
        :options="statusOptions"
        size="sm"
        :aria-label="t.cases"
        @update:model-value="(value) => (statusFilter = String(value) as StatusFilter)"
      />
      <span class="count">{{ filtered.length }} / {{ dataCases.length }}</span>
    </section>

    <UTable v-if="rows.length" :columns="columns" :rows="rows" row-key="key" striped>
      <template #cell="{ column, value, row }">
        <UTag
          v-if="column.key === 'status'"
          :variant="statusVariant(String(row.status))"
          size="sm"
          round
        >
          {{ statusLabel(String(row.status)) }}
        </UTag>
        <a v-else-if="column.key === 'title'" class="case-link" :href="String(row.href)">
          {{ value }}
        </a>
        <template v-else>{{ value }}</template>
      </template>
    </UTable>
    <UResult v-else status="empty" :title="t.empty" size="sm" />
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  padding: 10px;
  margin-bottom: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.search {
  flex: 1 1 200px;
  max-width: 280px;
}

.count {
  margin-left: auto;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.case-link {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.case-link:hover {
  text-decoration: underline;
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
