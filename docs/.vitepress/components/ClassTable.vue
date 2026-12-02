<script setup lang="ts">
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';
import { useData } from 'vitepress';
import { computed } from 'vue';

import TypeText from './TypeText.vue';

interface ClassParam {
  name: string;
  type: string;
  required: boolean;
  default: string;
  description: string;
  descriptionEn?: string;
}

interface ClassMember {
  name: string;
  type: string;
  description: string;
  descriptionEn?: string;
}

defineProps<{
  classes: {
    name: string;
    signature: string;
    description: string;
    descriptionEn?: string;
    deprecated?: string;
    deprecatedEn?: string;
    since?: string;
    params: ClassParam[];
    members: ClassMember[];
  }[];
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
        members: 'Members',
        member: 'Member',
        deprecated: 'Deprecated',
        since: 'Since',
      }
    : {
        params: '参数',
        param: '参数',
        type: '类型',
        default: '默认值',
        description: '说明',
        members: '成员',
        member: '成员',
        deprecated: '已废弃',
        since: '始于',
      },
);

const paramColumns = computed<TableColumn[]>(() => [
  { key: 'name', title: labels.value.param },
  { key: 'type', title: labels.value.type },
  { key: 'default', title: labels.value.default },
  { key: 'description', title: labels.value.description },
]);

const memberColumns = computed<TableColumn[]>(() => [
  { key: 'name', title: labels.value.member },
  { key: 'type', title: labels.value.type },
  { key: 'description', title: labels.value.description },
]);

const descriptionOf = (item: { description: string; descriptionEn?: string }): string =>
  (isEn.value ? item.descriptionEn || '' : item.description) || '—';

const deprecatedOf = (item: { deprecated?: string; deprecatedEn?: string }): string =>
  isEn.value ? item.deprecatedEn || '' : item.deprecated || '';

const paramRowsOf = (item: { params: ClassParam[] }): TableRow[] =>
  item.params.map((param) => ({
    name: param.name,
    required: param.required,
    type: param.type,
    default: param.default,
    description: plain(descriptionOf(param)),
  }));

const memberRowsOf = (item: { members: ClassMember[] }): TableRow[] =>
  item.members.map((member) => ({
    name: member.name,
    type: member.type,
    description: plain(descriptionOf(member)),
  }));
</script>

<template>
  <section class="api class-api">
    <article v-for="item in classes" :key="item.name" class="class-api__item">
      <h4>
        <code>{{ item.name }}</code>
      </h4>
      <pre class="class-api__code"><code>{{ item.signature }}</code></pre>
      <p v-if="descriptionOf(item) !== '—'" class="class-api__desc">
        {{ plain(descriptionOf(item)) }}
      </p>
      <p v-if="deprecatedOf(item)" class="class-api__deprecated">
        <strong>{{ labels.deprecated }}</strong
        >：{{ plain(deprecatedOf(item)) }}
      </p>
      <p v-if="item.since" class="class-api__since">
        <strong>{{ labels.since }}</strong
        >：{{ item.since }}
      </p>
      <template v-if="item.params.length">
        <h5>{{ labels.params }}</h5>
        <UTable :columns="paramColumns" :rows="paramRowsOf(item)" size="sm" bordered>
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
      <template v-if="item.members.length">
        <h5>{{ labels.members }}</h5>
        <UTable :columns="memberColumns" :rows="memberRowsOf(item)" size="sm" bordered>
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
    </article>
  </section>
</template>

<style scoped>
.class-api {
  margin-top: var(--uilo-space-6);
}

.class-api__item + .class-api__item {
  margin-top: var(--uilo-space-4);
}

.class-api h4 {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-16);
  font-weight: var(--uilo-font-weight-semibold);
}

.class-api__code {
  margin: 0 0 var(--uilo-space-2);
}

.class-api__desc {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
}

.class-api__deprecated {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-state-danger);
}

.class-api__since {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
}

.class-api h5 {
  margin: var(--uilo-space-4) 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}
</style>
