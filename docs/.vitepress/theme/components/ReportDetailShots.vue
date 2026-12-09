<script setup lang="ts">
import { UImage } from '@uilo/kit-image';
import { UImageViewer } from '@uilo/kit-image-viewer';
import { UTag } from '@uilo/kit-tag';
import { useData, withBase } from 'vitepress';
import { computed, ref } from 'vue';

import { useDetail } from './report-data';
import {
  caseId,
  deviceOf,
  DEVICE_VIEWPORT,
  formatMs,
  isFailedStatus,
  statusVariant,
} from './report-utils';

const props = defineProps<{ category: string; name: string }>();
const { data } = useDetail(props.category, props.name);
const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));

const viewerOpen = ref(false);
const viewerIndex = ref(0);
const viewerImages = ref<{ src: string; alt: string }[]>([]);

const t = computed(() =>
  zh.value
    ? {
        passed: '通过',
        failed: '失败',
        skipped: '跳过',
        viewport: '视口',
        retry: (count: number) => `重试 ${count} 次`,
        logs: '日志与标注',
        stdout: '标准输出',
        stderr: '标准错误',
        annotations: '标注',
        empty: '该组件暂无测试截图。',
        evidence: {
          ok: '截图齐全',
          'not-applicable': '无截图（已声明）',
          missing: '缺少截图',
        } as Record<string, string>,
        status: {
          passed: '通过',
          failed: '失败',
          timedOut: '超时',
          skipped: '跳过',
          interrupted: '中断',
        } as Record<string, string>,
        devices: { pc: 'PC', mobile: '移动' } as Record<string, string>,
      }
    : {
        passed: 'Passed',
        failed: 'Failed',
        skipped: 'Skipped',
        viewport: 'Viewport',
        retry: (count: number) => `${count} ${count === 1 ? 'retry' : 'retries'}`,
        logs: 'Logs and annotations',
        stdout: 'Standard output',
        stderr: 'Standard error',
        annotations: 'Annotations',
        empty: 'No screenshots for this component.',
        evidence: {
          ok: 'Screenshots attached',
          'not-applicable': 'No screenshots (declared)',
          missing: 'Missing screenshots',
        } as Record<string, string>,
        status: {
          passed: 'Passed',
          failed: 'Failed',
          timedOut: 'Timed out',
          skipped: 'Skipped',
          interrupted: 'Interrupted',
        } as Record<string, string>,
        devices: { pc: 'PC', mobile: 'Mobile' } as Record<string, string>,
      },
);

function src(path: string): string {
  return withBase(path);
}

function statusLabel(status: string): string {
  return t.value.status[status] ?? status;
}

function evidenceLabel(evidence: string): string {
  return t.value.evidence[evidence] ?? evidence;
}

function evidenceVariant(evidence: string): 'success' | 'warning' | 'danger' {
  if (evidence === 'missing') return 'danger';
  if (evidence === 'not-applicable') return 'warning';
  return 'success';
}

function deviceLabel(file: string): string {
  return t.value.devices[deviceOf(file)] ?? '';
}

function viewportOf(file: string): string {
  return DEVICE_VIEWPORT[deviceOf(file)];
}

function openShots(shots: { name: string; src: string }[], index: number): void {
  viewerImages.value = shots.map((shot) => ({ src: src(shot.src), alt: shot.name }));
  viewerIndex.value = Math.min(Math.max(index, 0), Math.max(shots.length - 1, 0));
  viewerOpen.value = true;
}

const cases = computed(() => data.value?.cases ?? []);
</script>

<template>
  <div v-if="data">
    <p v-if="cases.length === 0" class="empty">{{ t.empty }}</p>
    <section v-for="item in cases" :id="caseId(item)" :key="caseId(item)" class="case-block">
      <header>
        <UTag :variant="statusVariant(item.status)" size="sm" round>
          {{ statusLabel(item.status) }}
        </UTag>
        <h3>{{ item.title }}</h3>
      </header>
      <p class="case-where">
        <code>{{ item.file }}:{{ item.line }}</code>
        <UTag size="sm" round>{{ deviceLabel(item.file) }}</UTag>
        <UTag size="sm" round>{{ t.viewport }} {{ viewportOf(item.file) }}</UTag>
        <span class="case-time">
          {{ formatMs(item.durationMs) }}
          <template v-if="item.retries > 0"> · {{ t.retry(item.retries) }}</template>
        </span>
        <UTag size="sm" round :variant="evidenceVariant(item.evidence)">
          {{ evidenceLabel(item.evidence) }}
        </UTag>
      </p>

      <pre v-if="item.error" class="err">{{ item.error }}</pre>

      <div v-if="item.shots.length" class="shots" :class="deviceOf(item.file)">
        <button
          v-for="(shot, shotIndex) in item.shots"
          :key="shot.src"
          type="button"
          class="shot"
          :aria-label="`${item.title}: ${shot.name}`"
          @click="openShots(item.shots, shotIndex)"
        >
          <UImage :src="src(shot.src)" :alt="shot.name" fit="contain" lazy />
          <span>{{ shot.name }}</span>
        </button>
      </div>
      <p v-else class="no-shots">
        <UTag :variant="evidenceVariant(item.evidence)" size="sm" round>
          {{ evidenceLabel(item.evidence) }}
        </UTag>
      </p>

      <details
        v-if="item.stdout.trim() || item.stderr.trim() || item.annotations.length"
        class="case-logs"
        :open="isFailedStatus(item.status)"
      >
        <summary>{{ t.logs }}</summary>
        <template v-if="item.stdout.trim()">
          <h4>{{ t.stdout }}</h4>
          <pre>{{ item.stdout }}</pre>
        </template>
        <template v-if="item.stderr.trim()">
          <h4>{{ t.stderr }}</h4>
          <pre>{{ item.stderr }}</pre>
        </template>
        <template v-if="item.annotations.length">
          <h4>{{ t.annotations }}</h4>
          <pre>{{ item.annotations.join('\n') }}</pre>
        </template>
      </details>
    </section>

    <UImageViewer
      v-model:open="viewerOpen"
      v-model:index="viewerIndex"
      :images="viewerImages"
      indicators="number"
    />
  </div>
</template>

<style scoped>
.empty {
  color: var(--vp-c-text-3);
  font-size: 13px;
}

.case-block {
  padding: 14px 16px;
  margin-top: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  scroll-margin-top: calc(var(--vp-nav-height) + 16px);
}

.case-block header {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.case-block h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 650;
}

.case-where {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin: 8px 0 12px;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.case-where code {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--vp-c-bg);
  font-size: 11px;
}

.case-time {
  margin-left: auto;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

pre {
  padding: 10px;
  margin: 8px 0;
  overflow: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  font-size: 12px;
  white-space: pre-wrap;
  word-break: break-word;
}

pre.err {
  border-color: color-mix(in srgb, var(--uilo-color-state-danger) 40%, var(--vp-c-divider));
  color: var(--uilo-color-state-danger);
}

.shots {
  display: grid;
  gap: 10px;
  margin: 10px 0;
}

.shots.pc {
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

.shots.mobile {
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
}

.shot {
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  cursor: zoom-in;
}

.shot:hover {
  border-color: var(--vp-c-brand-1);
}

.shot :deep(.u-image) {
  width: 100%;
}

.shot :deep(.u-image__img) {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  background: var(--vp-c-bg-soft);
}

.shots.pc .shot :deep(.u-image__img) {
  aspect-ratio: 16 / 10;
}

.shots.mobile .shot :deep(.u-image__img) {
  aspect-ratio: 390 / 844;
}

.shot span {
  padding: 6px 9px;
  overflow: hidden;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-3);
  font-size: 11px;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.no-shots {
  margin: 8px 0;
}

.case-logs summary {
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
}

.case-logs h4 {
  margin: 10px 0 2px;
  color: var(--vp-c-text-3);
  font-size: 12px;
  font-weight: 500;
}
</style>
