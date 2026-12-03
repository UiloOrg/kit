<script setup lang="ts">
import { useData, withBase } from 'vitepress';
import { computed, onMounted, ref } from 'vue';

interface ComponentReport {
  category: string;
  name: string;
  label: string;
  verdict: 'pass' | 'fail' | 'skip';
  passed: number;
  failed: number;
  skipped: number;
  pc: number;
  mobile: number;
  shots: number;
  thumbnail: string;
}

interface ReportIndex {
  runId: string;
  generatedAt: string;
  totals: {
    components: number;
    passed: number;
    failed: number;
    cases: number;
    pc: number;
    mobile: number;
    shots: number;
  };
  components: ComponentReport[];
}

const { lang } = useData();
const zh = computed(() => lang.value.startsWith('zh'));
const data = ref<ReportIndex | null>(null);
const failedToLoad = ref(false);

const t = computed(() =>
  zh.value
    ? {
        title: '组件测试报告',
        sub: '每个组件独立报告，覆盖 PC 桌面（1440×900）与移动端（390×844，pointer: coarse），包含用例、截图、耗时、错误与运行日志。',
        components: '组件',
        passed: '通过',
        failed: '失败',
        cases: '测试项',
        shots: '截图',
        pc: 'PC',
        mobile: '移动',
        open: '查看报告 →',
        empty: '暂无报告数据，请先运行 pnpm test:report。',
        run: '运行',
        generated: '生成时间',
        loading: '加载中…',
      }
    : {
        title: 'Component test reports',
        sub: 'Every component has its own report covering PC desktop (1440×900) and mobile (390×844, pointer: coarse), with cases, screenshots, duration, errors and logs.',
        components: 'Components',
        passed: 'Passed',
        failed: 'Failed',
        cases: 'Cases',
        shots: 'Screenshots',
        pc: 'PC',
        mobile: 'Mobile',
        open: 'Open report →',
        empty: 'No report data. Run pnpm test:report first.',
        run: 'Run',
        generated: 'Generated',
        loading: 'Loading…',
      },
);

const verdictLabel = computed(() =>
  zh.value
    ? { pass: '通过', fail: '失败', skip: '跳过' }
    : { pass: 'Passed', fail: 'Failed', skip: 'Skipped' },
);

function href(item: ComponentReport): string {
  return withBase(`${zh.value ? '/zh-CN' : ''}/reports/${item.category}/${item.name}.html`);
}

function src(path: string): string {
  return withBase(path);
}

onMounted(async () => {
  try {
    const response = await fetch(withBase('/reports/data/index.json'));
    if (!response.ok) throw new Error(String(response.status));
    data.value = (await response.json()) as ReportIndex;
  } catch {
    failedToLoad.value = true;
  }
});
</script>

<template>
  <div class="report-overview">
    <h1>{{ t.title }}</h1>
    <p class="sub">{{ t.sub }}</p>

    <p v-if="failedToLoad" class="empty">{{ t.empty }}</p>
    <p v-else-if="!data" class="empty">{{ t.loading }}</p>

    <template v-else>
      <section class="stats">
        <div>
          <b>{{ data.totals.components }}</b
          ><span>{{ t.components }}</span>
        </div>
        <div>
          <b>{{ data.totals.passed }}</b
          ><span>{{ t.passed }}</span>
        </div>
        <div>
          <b>{{ data.totals.failed }}</b
          ><span>{{ t.failed }}</span>
        </div>
        <div>
          <b>{{ data.totals.cases }}</b>
          <span
            >{{ t.cases }}（{{ t.pc }} {{ data.totals.pc }} / {{ t.mobile }}
            {{ data.totals.mobile }}）</span
          >
        </div>
        <div>
          <b>{{ data.totals.shots }}</b
          ><span>{{ t.shots }}</span>
        </div>
      </section>

      <section class="grid">
        <a
          v-for="item in data.components"
          :key="item.label"
          class="card"
          :class="item.verdict"
          :href="href(item)"
        >
          <div class="head">
            <strong>{{ item.label }}</strong>
            <em>{{ verdictLabel[item.verdict] }}</em>
          </div>
          <div class="thumb">
            <img
              v-if="item.thumbnail"
              :src="src(item.thumbnail)"
              :alt="item.label"
              loading="lazy"
            />
            <span v-else>{{ t.empty }}</span>
          </div>
          <p class="meta">
            {{ t.pc }} {{ item.pc }} · {{ t.mobile }} {{ item.mobile }} · {{ t.cases }}
            {{ item.passed + item.failed + item.skipped }} · {{ t.shots }} {{ item.shots }}
          </p>
          <span class="open">{{ t.open }}</span>
        </a>
      </section>

      <p class="foot">{{ t.run }}: {{ data.runId }} · {{ t.generated }}: {{ data.generatedAt }}</p>
    </template>
  </div>
</template>

<style scoped>
.report-overview {
  max-width: 1100px;
}

.sub {
  color: var(--vp-c-text-2);
  margin: 0 0 20px;
}

.empty {
  color: var(--vp-c-text-3);
  padding: 24px;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 10px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}

.stats div {
  padding: 12px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}

.stats b {
  display: block;
  font-size: 20px;
}

.stats span {
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
}

.card {
  display: flex;
  flex-direction: column;
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}

.card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.card.fail {
  border-color: color-mix(in srgb, #dc2626 45%, var(--vp-c-divider));
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.head em {
  flex: none;
  padding: 1px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, #16a34a 14%, transparent);
  color: #16a34a;
  font-size: 12px;
  font-style: normal;
}

.card.fail .head em {
  background: color-mix(in srgb, #dc2626 14%, transparent);
  color: #dc2626;
}

.card.skip .head em {
  background: color-mix(in srgb, #6b7280 14%, transparent);
  color: #6b7280;
}

.thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform 0.2s ease;
}

.card:hover .thumb img {
  transform: scale(1.03);
}

.meta {
  margin: 8px 0 4px;
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.open {
  margin-top: auto;
  color: var(--vp-c-brand-1);
  font-size: 13px;
}

.foot {
  margin-top: 24px;
  color: var(--vp-c-text-3);
  font-size: 12px;
}
</style>
