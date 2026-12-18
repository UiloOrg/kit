<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';
import { px } from '@uilo/kit-unit';
import { computed } from 'vue';

import { kitVersion } from '../kit-meta';

import type { HomeCopy } from '../../home-copy';

const props = defineProps<{
  labels: HomeCopy['showcase']['preview'];
}>();

const columns = computed<TableColumn[]>(() => [
  { key: 'name', title: props.labels.tableName },
  { key: 'version', title: props.labels.tableVersion, width: px(88) },
  { key: 'status', title: props.labels.tableStatus, width: px(104) },
]);

const rows: TableRow[] = [
  { id: 1, name: 'Uilo Hub', version: kitVersion, status: 'running' },
  { id: 2, name: 'Uilo Launcher', version: kitVersion, status: 'stopped' },
];
</script>

<template>
  <UTable :columns="columns" :rows="rows" row-key="id" size="sm" striped>
    <template #cell="{ column, value }">
      <UBadge
        v-if="column.key === 'status'"
        :variant="value === 'running' ? 'success' : 'neutral'"
        :label="value === 'running' ? labels.running : labels.stopped"
      />
      <template v-else>{{ value }}</template>
    </template>
  </UTable>
</template>
