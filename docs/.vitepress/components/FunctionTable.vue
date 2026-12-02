<script setup lang="ts">
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';
import { useData } from 'vitepress';
import { computed } from 'vue';

import TypeText from './TypeText.vue';

const props = defineProps<{
  params: {
    name: string;
    type: string;
    required: boolean;
    default: string;
    description: string;
    descriptionEn?: string;
  }[];
  returns: { type: string; description: string; descriptionEn?: string };
  typeLinks?: Record<string, string> | undefined;
}>();

const { lang } = useData();
const isEn = computed(() => lang.value.startsWith('en'));
const plain = (value: string): string => value.replace(/`/g, '');
const labels = computed(() =>
  isEn.value
    ? {
        params: 'Parameters',
        param: 'Parameter',
        type: 'Type',
        default: 'Default',
        description: 'Description',
        returns: 'Returns',
      }
    : {
        params: '参数',
        param: '参数',
        type: '类型',
        default: '默认值',
        description: '说明',
        returns: '返回值',
      },
);

const textOf = (item: { description: string; descriptionEn?: string }): string =>
  (isEn.value ? item.descriptionEn || '' : item.description) || '—';

const columns = computed<TableColumn[]>(() => [
  { key: 'name', title: labels.value.param },
  { key: 'type', title: labels.value.type },
  { key: 'default', title: labels.value.default },
  { key: 'description', title: labels.value.description },
]);

const rows = computed<TableRow[]>(() =>
  props.params.map((item) => ({
    name: item.name,
    required: item.required,
    type: item.type,
    default: item.default,
    description: plain(textOf(item)),
  })),
);
</script>

<template>
  <section class="api function-api">
    <template v-if="params.length">
      <h4>{{ labels.params }}</h4>
      <UTable :columns="columns" :rows="rows" size="sm" bordered>
        <template #cell="{ column, row }">
          <code v-if="column.key === 'name'">{{ row.name }}{{ row.required ? '' : '?' }}</code>
          <TypeText
            v-else-if="column.key === 'type'"
            :text="String(row.type ?? '')"
            :links="typeLinks"
          />
          <code v-else-if="column.key === 'default'">{{ row.default || '—' }}</code>
          <template v-else>{{ row.description }}</template>
        </template>
      </UTable>
    </template>
    <p class="function-api__returns">
      <strong>{{ labels.returns }}</strong>
      <TypeText :text="returns.type || 'void'" :links="typeLinks" />
      <span v-if="textOf(returns) !== '—'">— {{ plain(textOf(returns)) }}</span>
    </p>
  </section>
</template>

<style scoped>
.function-api h4 {
  margin: var(--uilo-space-4) 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}

.function-api__returns {
  margin: var(--uilo-space-3) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
}

.function-api__returns code {
  margin: 0 2px;
}
</style>
