<script setup lang="ts">
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';
import { useData } from 'vitepress';
import { computed } from 'vue';

import TypeText from './TypeText.vue';

const props = defineProps<{
  values: {
    name: string;
    type: string;
    value: string;
    description: string;
    descriptionEn?: string;
  }[];
  typeLinks?: Record<string, string> | undefined;
}>();

const { lang } = useData();
const isEn = computed(() => lang.value.startsWith('en'));
const plain = (value: string): string => value.replace(/`/g, '');
const labels = computed(() =>
  isEn.value
    ? { variable: 'Variable', type: 'Type', value: 'Value', description: 'Description' }
    : { variable: '变量', type: '类型', value: '值', description: '说明' },
);
const descriptionOf = (item: { description: string; descriptionEn?: string }): string =>
  (isEn.value ? item.descriptionEn || '' : item.description) || '—';

const columns = computed<TableColumn[]>(() => [
  { key: 'name', title: labels.value.variable },
  { key: 'type', title: labels.value.type },
  { key: 'value', title: labels.value.value },
  { key: 'description', title: labels.value.description },
]);

const rows = computed<TableRow[]>(() =>
  props.values.map((item) => ({
    name: item.name,
    type: item.type,
    value: item.value,
    description: plain(descriptionOf(item)),
  })),
);
</script>

<template>
  <section class="api value-api">
    <UTable :columns="columns" :rows="rows" size="sm" bordered>
      <template #cell="{ column, row }">
        <code v-if="column.key === 'name'">{{ row.name }}</code>
        <TypeText
          v-else-if="column.key === 'type'"
          :text="String(row.type ?? '')"
          :links="typeLinks"
        />
        <code v-else-if="column.key === 'value'">{{ row.value || '—' }}</code>
        <template v-else>{{ row.description }}</template>
      </template>
    </UTable>
  </section>
</template>

<style scoped>
.value-api {
  margin-top: var(--uilo-space-3);
}
</style>
