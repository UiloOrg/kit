# Mobile adaptation test report

Uilo Kit runs an automated mobile audit for every component on a touch device viewport (`pointer: coarse`, 390×844). The report is generated from the latest run and published with the documentation site.

- [Open the latest mobile report](/reports/mobile/index.html)
- Coverage: 66 components across basic, form, feedback, layout, navigation, overlay and data
- Checks: touch targets ≥ 44px, input font size ≥ 16px, no horizontal overflow, overlay sheet behavior, table card mode, toolbar wrapping, pagination touch size

## Run locally

```bash
pnpm test:mobile
```

The command runs each component's `tests/e2e/mobile.spec.ts` serially and writes the aggregated HTML report to `docs/public/reports/mobile/index.html`.
