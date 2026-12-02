<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import TypeText from './TypeText.vue';

defineProps<{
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
</script>

<template>
  <section class="api value-api">
    <table>
      <thead>
        <tr>
          <th>{{ labels.variable }}</th>
          <th>{{ labels.type }}</th>
          <th>{{ labels.value }}</th>
          <th>{{ labels.description }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in values" :key="item.name">
          <td>
            <code>{{ item.name }}</code>
          </td>
          <td>
            <TypeText :text="item.type" :links="typeLinks" />
          </td>
          <td>
            <code>{{ item.value || '—' }}</code>
          </td>
          <td>{{ plain(descriptionOf(item)) }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<style scoped>
.value-api {
  margin-top: var(--uilo-space-3);
}
</style>
