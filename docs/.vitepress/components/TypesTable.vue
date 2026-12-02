<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import DocLink from './DocLink.vue';
import TypeText from './TypeText.vue';

defineProps<{
  types: {
    name: string;
    kind: 'interface' | 'type' | 'enum';
    typeText: string;
    description: string;
    descriptionEn?: string;
    members: {
      name: string;
      type?: string;
      value?: string;
      required?: boolean;
      default?: string;
      description: string;
      descriptionEn?: string;
    }[];
  }[];
  typeLinks?: Record<string, string> | undefined;
}>();

const { lang } = useData();
const plain = (value: string): string => value.replace(/`/g, '');
const labels = computed(() =>
  lang.value.startsWith('en')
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
      <table v-else-if="item.kind === 'enum'">
        <thead>
          <tr>
            <th>{{ labels.enumMember }}</th>
            <th>{{ labels.value }}</th>
            <th>{{ labels.description }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="member in item.members" :key="member.name">
            <td>
              <code>{{ member.name }}</code>
            </td>
            <td>
              <code>{{ member.value }}</code>
            </td>
            <td>
              {{
                plain(lang.startsWith('en') ? member.descriptionEn || '' : member.description) ||
                '—'
              }}
            </td>
          </tr>
        </tbody>
      </table>
      <table v-else-if="item.members.length">
        <thead>
          <tr>
            <th>{{ labels.field }}</th>
            <th>{{ labels.type }}</th>
            <th>{{ labels.default }}</th>
            <th>{{ labels.description }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="member in item.members" :key="member.name">
            <td>
              <code>{{ member.name }}{{ member.required ? '' : '?' }}</code>
            </td>
            <td>
              <TypeText :text="member.type" :links="typeLinks" />
            </td>
            <td>
              <code>{{ member.default || '—' }}</code>
            </td>
            <td>
              {{
                plain(
                  lang.startsWith('en')
                    ? member.descriptionEn || member.description
                    : member.description,
                ) || '—'
              }}
            </td>
          </tr>
        </tbody>
      </table>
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

.types-api table {
  display: table;
  width: 100%;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  font-size: var(--uilo-font-size-13);
}

.types-api th,
.types-api td {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border-bottom: 1px solid var(--uilo-color-border-subtle);
  text-align: left;
  vertical-align: top;
}

.types-api th {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-weight: var(--uilo-font-weight-semibold);
}

.types-api tr:last-child td {
  border-bottom: 0;
}
</style>
