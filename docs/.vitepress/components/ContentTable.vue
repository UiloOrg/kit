<script setup lang="ts">
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';
import { computed } from 'vue';

const props = defineProps<{
  headers: string[];
  rows: string[][];
}>();

const columns = computed<TableColumn[]>(() =>
  props.headers.map((title, index) => ({ key: `column-${index}`, title })),
);

const rows = computed<TableRow[]>(() =>
  props.rows.map((cells) =>
    Object.fromEntries(cells.map((cell, index) => [`column-${index}`, cell])),
  ),
);
</script>

<template>
  <section class="content-table">
    <UTable :columns="columns" :rows="rows" size="sm" bordered>
      <template #cell="{ column, row }">
        <!-- 单元格来自仓库 Markdown 的 markdown-it 渲染结果，非用户输入。 -->
        <!-- eslint-disable-next-line vue/no-v-html -->
        <span v-html="String(row[column.key] ?? '')" />
      </template>
    </UTable>
  </section>
</template>

<style scoped>
.content-table {
  margin: var(--uilo-space-4) 0;
}
</style>
