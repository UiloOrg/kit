<script setup lang="ts">
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';
import { useData } from 'vitepress';
import { computed } from 'vue';

import DocLink from './DocLink.vue';
import TypeText from './TypeText.vue';

interface TypeMember {
  name: string;
  type?: string;
  value?: string;
  required?: boolean;
  default?: string;
  description: string;
  descriptionEn?: string;
}

defineProps<{
  types: {
    name: string;
    kind: 'interface' | 'type' | 'enum';
    typeText: string;
    description: string;
    descriptionEn?: string;
    members: TypeMember[];
  }[];
  typeLinks?: Record<string, string> | undefined;
}>();

const { lang } = useData();
const isEn = computed(() => lang.value.startsWith('en'));
const plain = (value: string): string => value.replace(/`/g, '');
const labels = computed(() =>
  isEn.value
    ? {
        title: 'Type definitions',
        field: 'Field',
        type: 'Type',
        default: 'Default',
        description: 'Description',
        interface: 'Interface',
        typeAlias: 'Type alias',
        enum: 'Enum',
        enumMember: 'Member',
        value: 'Value',
      }
    : {
        title: '类型定义',
        field: '字段',
        type: '类型',
        default: '默认值',
        description: '说明',
        interface: '接口',
        typeAlias: '类型别名',
        enum: '枚举',
        enumMember: '枚举成员',
        value: '值',
      },
);

const enumColumns = computed<TableColumn[]>(() => [
  { key: 'name', title: labels.value.enumMember },
  { key: 'value', title: labels.value.value },
  { key: 'description', title: labels.value.description },
]);

const memberColumns = computed<TableColumn[]>(() => [
  { key: 'name', title: labels.value.field },
  { key: 'type', title: labels.value.type },
  { key: 'default', title: labels.value.default },
  { key: 'description', title: labels.value.description },
]);

const descriptionOf = (item: { description: string; descriptionEn?: string }): string =>
  plain((isEn.value ? item.descriptionEn || item.description : item.description) || '—');

const rowsOf = (item: { members: TypeMember[] }): TableRow[] =>
  item.members.map((member) => ({
    name: member.name,
    required: member.required,
    type: member.type ?? '',
    value: member.value ?? '',
    default: member.default ?? '',
    description: descriptionOf(member),
  }));
</script>

<template>
  <section v-if="types.length" class="types-api">
    <h3>{{ labels.title }}</h3>
    <article
      v-for="item in types"
      :id="`type-${item.name}`"
      :key="item.name"
      class="types-api__item"
    >
      <h4>
        <DocLink v-if="typeLinks?.[item.name]" :href="typeLinks[item.name]"
          ><code>{{ item.name }}</code></DocLink
        >
        <code v-else>{{ item.name }}</code>
        <span class="types-api__kind">
          {{
            item.kind === 'type'
              ? labels.typeAlias
              : item.kind === 'enum'
                ? labels.enum
                : labels.interface
          }}
        </span>
      </h4>
      <p v-if="item.descriptionEn || item.description" class="types-api__desc">
        {{
          plain(lang.startsWith('en') ? item.descriptionEn || item.description : item.description)
        }}
      </p>
      <pre
        v-if="item.kind === 'type'"
        class="types-api__code"
      ><code>{{ item.typeText }}</code></pre>
      <UTable
        v-else-if="item.kind === 'enum'"
        :columns="enumColumns"
        :rows="rowsOf(item)"
        size="sm"
        bordered
      >
        <template #cell="{ column, row }">
          <code v-if="column.key === 'name'">{{ row.name }}</code>
          <code v-else-if="column.key === 'value'">{{ row.value }}</code>
          <template v-else>{{ row.description }}</template>
        </template>
      </UTable>
      <UTable
        v-else-if="item.members.length"
        :columns="memberColumns"
        :rows="rowsOf(item)"
        size="sm"
        bordered
      >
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
    </article>
  </section>
</template>

<style scoped>
.types-api {
  margin-top: var(--uilo-space-6);
}

.types-api h3 {
  margin: var(--uilo-space-4) 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}

.types-api__item {
  scroll-margin-top: calc(var(--vp-nav-height, 64px) + var(--uilo-space-4));
}

.types-api__item + .types-api__item {
  margin-top: var(--uilo-space-4);
}

.types-api h4 {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  margin: 0 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}

.types-api__kind {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-normal);
}

.types-api__desc {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.types-api__code {
  margin: 0;
  padding: var(--uilo-space-3);
  overflow: auto;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}
</style>
