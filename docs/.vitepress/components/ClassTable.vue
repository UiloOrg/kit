<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import TypeText from './TypeText.vue';

defineProps<{
  classes: {
    name: string;
    signature: string;
    description: string;
    descriptionEn?: string;
    deprecated?: string;
    deprecatedEn?: string;
    since?: string;
    params: {
      name: string;
      type: string;
      required: boolean;
      default: string;
      description: string;
      descriptionEn?: string;
    }[];
    members: { name: string; type: string; description: string; descriptionEn?: string }[];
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

const descriptionOf = (item: { description: string; descriptionEn?: string }): string =>
  (isEn.value ? item.descriptionEn || '' : item.description) || '—';

const deprecatedOf = (item: { deprecated?: string; deprecatedEn?: string }): string =>
  isEn.value ? item.deprecatedEn || '' : item.deprecated || '';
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
        <table>
          <thead>
            <tr>
              <th>{{ labels.param }}</th>
              <th>{{ labels.type }}</th>
              <th>{{ labels.default }}</th>
              <th>{{ labels.description }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="param in item.params" :key="param.name">
              <td>
                <code>{{ param.name }}{{ param.required ? '' : '?' }}</code>
              </td>
              <td>
                <TypeText :text="param.type" :links="typeLinks" />
              </td>
              <td>
                <code>{{ param.default || '—' }}</code>
              </td>
              <td>{{ plain(descriptionOf(param)) }}</td>
            </tr>
          </tbody>
        </table>
      </template>
      <template v-if="item.members.length">
        <h5>{{ labels.members }}</h5>
        <table>
          <thead>
            <tr>
              <th>{{ labels.member }}</th>
              <th>{{ labels.type }}</th>
              <th>{{ labels.description }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="member in item.members" :key="member.name">
              <td>
                <code>{{ member.name }}</code>
              </td>
              <td>
                <TypeText :text="member.type" :links="typeLinks" />
              </td>
              <td>{{ plain(descriptionOf(member)) }}</td>
            </tr>
          </tbody>
        </table>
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
