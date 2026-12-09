<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UResult } from '@uilo/kit-result';
import { UTag } from '@uilo/kit-tag';
import { useData, withBase } from 'vitepress';
import { computed, ref } from 'vue';

import { useOverview } from './report-data';

interface ComponentReport {
  category: string;
  name: string;
  label: string;
  displayName: { en: string; zh: string };
  coverage: { lines: number | null } | null;
  failed: number;
  skipped: number;
}

const { data } = useOverview();
const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));
const showAll = ref(false);

const t = computed(() =>
  zh.value
    ? {
        title: '需要关注',
        reasonFail: '未通过',
        reasonLow: '覆盖率 < 80%',
        reasonMissing: '未采集覆盖率',
        reasonSkipped: '含跳过用例',
        all: '展开全部',
        less: '收起',
        empty: '没有需要关注的组件。',
      }
    : {
        title: 'Needs attention',
        reasonFail: 'Failed',
        reasonLow: 'Coverage < 80%',
        reasonMissing: 'Coverage not collected',
        reasonSkipped: 'Has skipped cases',
        all: 'Show all',
        less: 'Show less',
        empty: 'No components need attention.',
      },
);

function isWarning(item: ComponentReport): boolean {
  const lines = item.coverage?.lines;
  return item.failed > 0 || item.coverage === null || (typeof lines === 'number' && lines < 80);
}

function severity(item: ComponentReport): number {
  if (item.failed > 0) return 0;
  if (isWarning(item)) return 1;
  return 2;
}

function itemName(item: ComponentReport): string {
  return (zh.value ? item.displayName?.zh : item.displayName?.en) || item.label;
}

function href(item: ComponentReport): string {
  return withBase(`${zh.value ? '/zh-CN' : ''}/reports/${item.category}/${item.name}.html`);
}

function reasons(item: ComponentReport): string[] {
  const list: string[] = [];
  if (item.failed > 0) list.push(t.value.reasonFail);
  if (item.coverage === null) list.push(t.value.reasonMissing);
  else if (typeof item.coverage.lines === 'number' && item.coverage.lines < 80) {
    list.push(t.value.reasonLow);
  }
  if (item.skipped > 0) list.push(t.value.reasonSkipped);
  return list;
}

const warnings = computed(() =>
  ((data.value?.components ?? []) as ComponentReport[])
    .filter(isWarning)
    .sort(
      (a, b) =>
        severity(a) - severity(b) || (a.coverage?.lines ?? 101) - (b.coverage?.lines ?? 101),
    ),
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
