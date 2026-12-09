<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';
import { useData } from 'vitepress';
import { computed } from 'vue';

import { useDetail } from './report-data';
import { coverageTone, formatPct, progressVariant } from './report-utils';

const props = defineProps<{ category: string; name: string }>();
const { data } = useDetail(props.category, props.name);
const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));

const t = computed(() =>
  zh.value
    ? { lines: '行', statements: '语句', branches: '分支', functions: '函数' }
    : { lines: 'Lines', statements: 'Statements', branches: 'Branches', functions: 'Functions' },
);

const rows = computed(() => {
  const coverage = data.value?.coverage;
  if (!coverage) return [];
  return [
    { id: 'lines', label: t.value.lines, value: coverage.lines },
    { id: 'statements', label: t.value.statements, value: coverage.statements },
    { id: 'branches', label: t.value.branches, value: coverage.branches },
    { id: 'functions', label: t.value.functions, value: coverage.functions },
  ];
});
</script>

<template>
  <section v-if="rows.length" class="coverage-panel">
    <header>
      <h3>{{ zh ? '覆盖率' : 'Coverage' }}</h3>
      <b :class="`tone-${coverageTone(data?.coverage?.lines)}`">
        {{ formatPct(data?.coverage?.lines) }}
      </b>
    </header>
    <div class="coverage-rows">
      <span v-for="row in rows" :key="row.id" class="mini">
        <small>{{ row.label }}</small>
        <UProgress
          :value="row.value ?? 0"
          :variant="progressVariant(row.value)"
          size="sm"
          :label="row.label"
        />
        <b>{{ formatPct(row.value) }}</b>
      </span>
    </div>
  </section>
</template>

<style scoped>
.coverage-panel {
  padding: 12px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}

.coverage-panel header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.coverage-panel h3 {
  margin: 0;
  font-size: 13px;
  font-weight: 650;
}

.coverage-panel header b {
  font-size: 14px;
}

.tone-good {
  color: var(--uilo-color-state-success);
}

.tone-warn {
  color: var(--uilo-color-state-warning);
}

.tone-bad {
  color: var(--uilo-color-state-danger);
}

.tone-none {
  color: var(--vp-c-text-3);
}

.coverage-rows {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 6px 18px;
  margin-top: 10px;
}

.mini {
  display: grid;
  grid-template-columns: 54px 1fr 44px;
  gap: 8px;
  align-items: center;
}

.mini small {
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.mini b {
  text-align: right;
  font-size: 11px;
}
</style>
