# 移动端适配测试报告

Uilo Kit 会在触控设备视口（`pointer: coarse`、390×844）下对每个组件执行移动端自动审计，报告随文档站一起发布。

- [打开最新移动端报告](/reports/mobile/index.html)
- 覆盖范围：basic、form、feedback、layout、navigation、overlay、data 共 66 个组件
- 检查项：触控目标 ≥44px、输入字号 ≥16px、无横向溢出、浮层底部抽屉、表格卡片模式、工具栏换行、分页触控尺寸

## 本地运行

```bash
pnpm test:mobile
```

命令会串行执行每个组件的 `tests/e2e/mobile.spec.ts`，并把汇总 HTML 报告写入 `docs/public/reports/mobile/index.html`。
