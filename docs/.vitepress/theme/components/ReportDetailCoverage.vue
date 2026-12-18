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
    ? {
        unit: '单元覆盖率',
        e2e: 'E2E 覆盖率',
        lines: '行',
        statements: '语句',
        branches: '分支',
        functions: '函数',
      }
    : {
        unit: 'Unit coverage',
        e2e: 'E2E coverage',
        lines: 'Lines',
        statements: 'Statements',
        branches: 'Branches',
        functions: 'Functions',
      },
);

const panels = computed(() => {
  const report = data.value;
  if (!report) return [];
  return [
    { id: 'unit', title: t.value.unit, coverage: report.unitCoverage },
    { id: 'e2e', title: t.value.e2e, coverage: report.coverage },
  ]
    .filter((panel) => panel.coverage)
    .map((panel) => ({
      ...panel,
      rows: [
        { id: 'lines', label: t.value.lines, value: panel.coverage?.lines },
        { id: 'statements', label: t.value.statements, value: panel.coverage?.statements },
        { id: 'branches', label: t.value.branches, value: panel.coverage?.branches },
        { id: 'functions', label: t.value.functions, value: panel.coverage?.functions },
      ],
    }));
});
</script>

<template>
  <div v-if="panels.length" class="coverage-grid">
    <section v-for="panel in panels" :key="panel.id" class="coverage-panel">
      <header>
        <h3>{{ panel.title }}</h3>
        <b :class="`tone-${coverageTone(panel.coverage?.lines)}`">
          {{ formatPct(panel.coverage?.lines) }}
        </b>
      </header>
      <div class="coverage-rows">
        <span v-for="row in panel.rows" :key="row.id" class="mini">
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
  </div>
</template>

<style scoped>
.coverage-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
}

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
  grid-template-columns: 56px 1fr 44px;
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
