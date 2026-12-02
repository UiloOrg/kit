<script setup lang="ts">
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';
import { useData } from 'vitepress';
import { computed } from 'vue';

import TypeText from './TypeText.vue';

interface SlotItem {
  name: string;
  type: string;
  required: boolean;
  description: string;
  params?: { name: string; type: string }[];
}

const properties = defineProps<{
  props: { name: string; type: string; default: string; required: boolean; description: string }[];
  events: { name: string; type: string; required: boolean; description: string }[];
  slots: SlotItem[];
  expose?: { name: string; type: string; required: boolean; description: string }[];
  typeLinks?: Record<string, string> | undefined;
}>();

const { lang } = useData();
const plain = (value: string): string => value.replace(/`/g, '');
const labels = computed(() =>
  lang.value.startsWith('en')
    ? {
        props: 'Props',
        prop: 'Prop',
        type: 'Type',
        default: 'Default',
        description: 'Description',
        events: 'Events',
        event: 'Event',
        payload: 'Payload',
        slots: 'Slots',
        slot: 'Slot',
        params: 'Parameters',
        expose: 'Exposed API',
        method: 'Method',
      }
    : {
        props: '属性',
        prop: '属性',
        type: '类型',
        default: '默认值',
        description: '说明',
        events: '事件',
        event: '事件',
        payload: '参数',
        slots: '插槽',
        slot: '插槽',
        params: '参数',
        expose: '实例方法',
        method: '方法',
      },
);

const propColumns = computed<TableColumn[]>(() => [
  { key: 'name', title: labels.value.prop },
  { key: 'type', title: labels.value.type },
  { key: 'default', title: labels.value.default },
  { key: 'description', title: labels.value.description },
]);

const eventColumns = computed<TableColumn[]>(() => [
  { key: 'name', title: labels.value.event },
  { key: 'type', title: labels.value.payload },
  { key: 'description', title: labels.value.description },
]);

const slotColumns = computed<TableColumn[]>(() => [
  { key: 'name', title: labels.value.slot },
  { key: 'params', title: labels.value.params },
  { key: 'description', title: labels.value.description },
]);

const exposeColumns = computed<TableColumn[]>(() => [
  { key: 'name', title: labels.value.method },
  { key: 'type', title: labels.value.type },
  { key: 'description', title: labels.value.description },
]);

const rowsOf = (
  items: { name: string; type: string; default?: string; required: boolean; description: string }[],
): TableRow[] =>
  items.map((item) => ({
    name: item.name,
    required: item.required,
    type: item.type,
    default: item.default ?? '',
    description: plain(item.description),
  }));
</script>

<template>
  <section class="api">
    <h3 id="props">{{ labels.props }}</h3>
    <UTable :columns="propColumns" :rows="rowsOf(properties.props)" size="sm" bordered>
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

    <template v-if="properties.events.length">
      <h3 id="events">{{ labels.events }}</h3>
      <UTable :columns="eventColumns" :rows="rowsOf(properties.events)" size="sm" bordered>
        <template #cell="{ column, row }">
          <code v-if="column.key === 'name'">{{ row.name }}</code>
          <TypeText
            v-else-if="column.key === 'type'"
            :text="String(row.type ?? '')"
            :links="typeLinks"
          />
          <template v-else>{{ row.description }}</template>
        </template>
      </UTable>
    </template>

    <template v-if="properties.expose?.length">
      <h3 id="expose">{{ labels.expose }}</h3>
      <UTable :columns="exposeColumns" :rows="rowsOf(properties.expose)" size="sm" bordered>
        <template #cell="{ column, row }">
          <code v-if="column.key === 'name'">{{ row.name }}</code>
          <TypeText
            v-else-if="column.key === 'type'"
            :text="String(row.type ?? '')"
            :links="typeLinks"
          />
          <template v-else>{{ row.description }}</template>
        </template>
      </UTable>
    </template>

    <template v-if="properties.slots.length">
      <h3 id="slots">{{ labels.slots }}</h3>
      <UTable :columns="slotColumns" :rows="rowsOf(properties.slots)" size="sm" bordered>
        <template #cell="{ column, row, index }">
          <code v-if="column.key === 'name'">{{ row.name }}</code>
          <template v-else-if="column.key === 'params'">
            <div
              v-for="param in properties.slots[index]?.params"
              :key="param.name"
              class="slot-param"
            >
              <TypeText :text="`${param.name}: ${param.type}`" :links="typeLinks" />
            </div>
            <span v-if="!properties.slots[index]?.params?.length">—</span>
          </template>
          <template v-else>{{ row.description }}</template>
        </template>
      </UTable>
    </template>
  </section>
</template>

<style scoped>
.api {
  margin-top: var(--uilo-space-6);
}

.api h3 {
  scroll-margin-top: calc(var(--vp-nav-height, 64px) + var(--uilo-space-4));
  margin: var(--uilo-space-4) 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}

.slot-param + .slot-param {
  margin-top: calc(var(--uilo-space-1) / 2);
}
</style>
