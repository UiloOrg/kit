# Component test reports

Every component has its own test report covering PC desktop (1440×900) and mobile (390×844, `pointer: coarse`). Each report lists every test case with screenshots, duration, errors and runtime logs.

<div class="report-frame-wrap">
  <ClientOnly>
    <iframe
      class="report-frame"
      src="../reports/components/index.html"
      title="Uilo Kit component test reports"
      loading="lazy"
    ></iframe>
  </ClientOnly>
</div>

<p class="report-hint">Run locally: <code>pnpm test:report</code>, reports are written to <code>docs/public/reports/components/</code>.</p>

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
