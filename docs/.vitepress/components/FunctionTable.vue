<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import TypeText from './TypeText.vue';

defineProps<{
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
</script>

<template>
  <section class="api function-api">
    <template v-if="params.length">
      <h4>{{ labels.params }}</h4>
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
          <tr v-for="item in params" :key="item.name">
            <td>
              <code>{{ item.name }}{{ item.required ? '' : '?' }}</code>
            </td>
            <td>
              <TypeText :text="item.type" :links="typeLinks" />
            </td>
            <td>
              <code>{{ item.default || '—' }}</code>
            </td>
            <td>{{ plain(textOf(item)) }}</td>
          </tr>
        </tbody>
      </table>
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
