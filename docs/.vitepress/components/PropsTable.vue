<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import TypeText from './TypeText.vue';

defineProps<{
  props: { name: string; type: string; default: string; required: boolean; description: string }[];
  events: { name: string; type: string; required: boolean; description: string }[];
  slots: {
    name: string;
    type: string;
    required: boolean;
    description: string;
    params?: { name: string; type: string }[];
  }[];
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
</script>

<template>
  <section class="api">
    <h3 id="props">{{ labels.props }}</h3>
    <table>
      <thead>
        <tr>
          <th>{{ labels.prop }}</th>
          <th>{{ labels.type }}</th>
          <th>{{ labels.default }}</th>
          <th>{{ labels.description }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in props" :key="item.name">
          <td>
            <code>{{ item.name }}{{ item.required ? '' : '?' }}</code>
          </td>
          <td>
            <TypeText :text="item.type" :links="typeLinks" />
          </td>
          <td>
            <code>{{ item.default || '—' }}</code>
          </td>
          <td>{{ plain(item.description) }}</td>
        </tr>
      </tbody>
    </table>

    <template v-if="events.length">
      <h3 id="events">{{ labels.events }}</h3>
      <table>
        <thead>
          <tr>
            <th>{{ labels.event }}</th>
            <th>{{ labels.payload }}</th>
            <th>{{ labels.description }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in events" :key="item.name">
            <td>
              <code>{{ item.name }}</code>
            </td>
            <td>
              <TypeText :text="item.type" :links="typeLinks" />
            </td>
            <td>{{ plain(item.description) }}</td>
          </tr>
        </tbody>
      </table>
    </template>

    <template v-if="expose?.length">
      <h3 id="expose">{{ labels.expose }}</h3>
      <table>
        <thead>
          <tr>
            <th>{{ labels.method }}</th>
            <th>{{ labels.type }}</th>
            <th>{{ labels.description }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in expose" :key="item.name">
            <td>
              <code>{{ item.name }}</code>
            </td>
            <td>
              <TypeText :text="item.type" :links="typeLinks" />
            </td>
            <td>{{ plain(item.description) }}</td>
          </tr>
        </tbody>
      </table>
    </template>

    <template v-if="slots.length">
      <h3 id="slots">{{ labels.slots }}</h3>
      <table>
        <thead>
          <tr>
            <th>{{ labels.slot }}</th>
            <th>{{ labels.params }}</th>
            <th>{{ labels.description }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in slots" :key="item.name">
            <td>
              <code>{{ item.name }}</code>
            </td>
            <td>
              <div v-for="param in item.params" :key="param.name" class="slot-param">
                <TypeText :text="`${param.name}: ${param.type}`" :links="typeLinks" />
              </div>
              <span v-if="!item.params?.length">—</span>
            </td>
            <td>{{ plain(item.description) }}</td>
          </tr>
        </tbody>
      </table>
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

.api table {
  display: table;
  width: 100%;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  font-size: var(--uilo-font-size-13);
}

.api th,
.api td {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border-bottom: 1px solid var(--uilo-color-border-subtle);
  text-align: left;
  vertical-align: top;
}

.api th {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-weight: var(--uilo-font-weight-semibold);
}

.api tr:last-child td {
  border-bottom: 0;
}

.slot-param + .slot-param {
  margin-top: calc(var(--uilo-space-1) / 2);
}
</style>
