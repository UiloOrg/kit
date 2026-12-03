# 组件测试报告

每个组件都有独立报告，同时覆盖 PC 桌面（1440×900）与移动端（390×844，`pointer: coarse`）。每个测试项包含截图、耗时、错误与运行日志。

<div class="report-frame-wrap">
  <ClientOnly>
    <iframe
      class="report-frame"
      src="../reports/components/index.html"
      title="Uilo Kit 组件测试报告"
      loading="lazy"
    ></iframe>
  </ClientOnly>
</div>

<p class="report-hint">本地运行：<code>pnpm test:report</code>，报告写入 <code>docs/public/reports/components/</code>。</p>

<style>
.report-frame-wrap {
  margin-top: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
}
.report-frame {
  display: block;
  width: 100%;
  height: calc(100vh - 220px);
  min-height: 720px;
  border: 0;
  background: #fff;
}
.report-hint {
  margin-top: 10px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}
</style>
