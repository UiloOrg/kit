<script setup lang="ts">
import { useData, withBase } from 'vitepress';
import { computed, onMounted, ref } from 'vue';

interface Shot {
  name: string;
  src: string;
}

interface Case {
  title: string;
  status: string;
  durationMs: number;
  file: string;
  line: number;
  error: string;
  stdout: string;
  stderr: string;
  annotations: string[];
  evidence: string;
  retries: number;
  shots: Shot[];
}

interface Report {
  runId: string;
  generatedAt: string;
  category: string;
  name: string;
  label: string;
  verdict: string;
  passed: number;
  failed: number;
  skipped: number;
  pc: number;
  mobile: number;
  shots: number;
  cases: Case[];
}

const props = defineProps<{ category: string; name: string }>();
const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));
const report = ref<Report | null>(null);
const failedToLoad = ref(false);

const t = computed(() =>
  zh.value
    ? {
        back: '← 返回组件测试报告',
        passed: '通过',
        failed: '失败',
        skipped: '跳过',
        cases: '测试项',
        pc: 'PC',
        mobile: '移动',
        shots: '截图',
        error: '错误',
        stdout: '标准输出',
        stderr: '标准错误',
        annotations: '标注',
        empty: '暂无报告数据，请先运行 pnpm test:report。',
        loading: '加载中…',
        status: {
          passed: '通过',
          failed: '失败',
          timedOut: '超时',
          skipped: '跳过',
          interrupted: '中断',
        },
      }
    : {
        back: '← Back to component reports',
        passed: 'Passed',
        failed: 'Failed',
        skipped: 'Skipped',
        cases: 'Cases',
        pc: 'PC',
        mobile: 'Mobile',
        shots: 'Screenshots',
        error: 'Error',
        stdout: 'Standard output',
        stderr: 'Standard error',
        annotations: 'Annotations',
        empty: 'No report data. Run pnpm test:report first.',
        loading: 'Loading…',
        status: {
          passed: 'Passed',
          failed: 'Failed',
          timedOut: 'Timed out',
          skipped: 'Skipped',
          interrupted: 'Interrupted',
        },
      },
);

const backHref = computed(() => withBase(`${zh.value ? '/zh-CN' : ''}/reports/index.html`));

function src(path: string): string {
  return withBase(path);
}

function statusLabel(status: string): string {
  return (t.value.status as Record<string, string>)[status] ?? status;
}

function isOpen(item: Case): boolean {
  return item.status !== 'passed';
}

onMounted(async () => {
  try {
    const response = await fetch(withBase(`/reports/data/${props.category}/${props.name}.json`));
    if (!response.ok) throw new Error(String(response.status));
    report.value = (await response.json()) as Report;
  } catch {
    failedToLoad.value = true;
  }
});
</script>

<template>
  <div class="report-detail">
    <p>
      <a :href="backHref">{{ t.back }}</a>
    </p>

    <p v-if="failedToLoad" class="empty">{{ t.empty }}</p>
    <p v-else-if="!report" class="empty">{{ t.loading }}</p>

    <template v-else>
      <h1>{{ report.label }}</h1>
      <section class="stats">
        <div>
          <b>{{ report.pc }}</b
          ><span>{{ t.pc }}</span>
        </div>
        <div>
          <b>{{ report.mobile }}</b
          ><span>{{ t.mobile }}</span>
        </div>
        <div>
          <b>{{ report.passed }}</b
          ><span>{{ t.passed }}</span>
        </div>
        <div>
          <b>{{ report.failed }}</b
          ><span>{{ t.failed }}</span>
        </div>
        <div>
          <b>{{ report.skipped }}</b
          ><span>{{ t.skipped }}</span>
        </div>
        <div>
          <b>{{ report.shots }}</b
          ><span>{{ t.shots }}</span>
        </div>
      </section>

      <details
        v-for="(item, index) in report.cases"
        :key="index"
        class="case"
        :class="item.status"
        :open="isOpen(item)"
      >
        <summary>
          <span class="badge">{{ statusLabel(item.status) }}</span>
          <span class="case-title">{{ item.title }}</span>
          <span class="ms">{{ Math.round(item.durationMs) }} ms</span>
        </summary>
        <div class="body">
          <p class="where">
            <span>{{ item.file }}:{{ item.line }}</span>
            <span>{{ item.evidence }}</span>
          </p>
          <pre v-if="item.error" class="err">{{ item.error }}</pre>
          <div v-if="item.shots.length" class="shots">
            <figure v-for="shot in item.shots" :key="shot.src">
              <figcaption>{{ shot.name }}</figcaption>
              <a :href="src(shot.src)" target="_blank" rel="noopener">
                <img :src="src(shot.src)" :alt="shot.name" loading="lazy" />
              </a>
            </figure>
          </div>
          <details v-if="item.stdout.trim()" class="log">
            <summary>{{ t.stdout }}</summary>
            <pre>{{ item.stdout }}</pre>
          </details>
          <details v-if="item.stderr.trim()" class="log">
            <summary>{{ t.stderr }}</summary>
            <pre>{{ item.stderr }}</pre>
          </details>
          <details v-if="item.annotations.length" class="log">
            <summary>{{ t.annotations }}</summary>
            <pre>{{ item.annotations.join('\n') }}</pre>
          </details>
        </div>
      </details>
    </template>
  </div>
</template>

<style scoped>
.report-detail {
  max-width: 1000px;
}

.report-detail > p a {
  color: var(--vp-c-brand-1);
  font-size: 13px;
  text-decoration: none;
}

.empty {
  color: var(--vp-c-text-3);
  padding: 24px;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 10px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
  gap: 8px;
  margin: 16px 0 20px;
}

.stats div {
  padding: 10px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.stats b {
  display: block;
  font-size: 18px;
}

.stats span {
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.case {
  margin-bottom: 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}

.case.failed,
.case.timedOut {
  border-color: color-mix(in srgb, #dc2626 40%, var(--vp-c-divider));
}

.case > summary {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 14px;
  cursor: pointer;
  list-style: none;
}

.case > summary::-webkit-details-marker {
  display: none;
}

.badge {
  flex: none;
  padding: 1px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, #16a34a 14%, transparent);
  color: #16a34a;
  font-size: 12px;
}

.case.failed .badge,
.case.timedOut .badge {
  background: color-mix(in srgb, #dc2626 14%, transparent);
  color: #dc2626;
}

.case.skipped .badge {
  background: color-mix(in srgb, #6b7280 14%, transparent);
  color: #6b7280;
}

.case-title {
  font-weight: 600;
}

.ms {
  margin-left: auto;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.body {
  padding: 0 14px 14px;
  border-top: 1px solid var(--vp-c-divider);
}

.where {
  display: flex;
  gap: 12px;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

pre {
  margin: 8px 0;
  padding: 10px;
  overflow: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  font-size: 12px;
  white-space: pre-wrap;
  word-break: break-word;
}

pre.err {
  border-color: color-mix(in srgb, #dc2626 40%, var(--vp-c-divider));
  color: #dc2626;
}

.shots {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 10px;
  margin: 10px 0;
}

.shots figure {
  margin: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
  background: var(--vp-c-bg);
}

.shots figcaption {
  padding: 5px 9px;
  border-bottom: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.shots img {
  display: block;
  width: 100%;
  height: auto;
}

.log > summary {
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
}
</style>
