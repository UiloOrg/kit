import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';

import { KIT_CATEGORIES, KIT_CATEGORY_IDS } from '../../categories.ts';
import {
  COVERAGE_BANDS,
  COVERAGE_FULL,
  COVERAGE_GOOD,
  COVERAGE_WARN,
  COMPONENT_TEST_PORT,
  DEFAULT_TEST_RUN_ID,
  LINES_COVERAGE_TARGET,
  MOBILE_SPEC_FILENAME,
  MOBILE_SPEC_PATTERN,
  MOBILE_VIEWPORT,
  PC_VIEWPORT,
  REPORTS_DATA_DIR,
  REPORTS_DATA_ROUTE,
  REPORTS_LOCALE_PREFIX,
  REPORTS_PAGES_DIR,
  REPORTS_RELATIVE_LINK_PREFIX,
  REPORTS_ROUTE,
  REPORTS_SHOTS_DIR,
  REPORTS_SHOTS_ROUTE,
  REPORTS_ZH_PAGES_DIR,
  TEST_RUN_ID_ENV,
  coverageBandOf,
  reportDataRoute,
  reportDetailRoute,
  reportLocale,
  reportShotRoute,
  reportsOverviewLink,
  reportsRoute,
  viewportLabel,
} from '../../docs/.vitepress/report-config.ts';
import {
  componentTestRunDir,
  reportsDataDir,
  reportsIndexFile,
  reportsPagesDir,
  reportsShotsDir,
} from '../../docs/.vitepress/report-paths.ts';
import {
  DEVICE_VIEWPORT,
  REPORT_CATEGORIES,
  coverageTone,
  deviceOf,
} from '../../docs/.vitepress/theme/components/report-utils.ts';

const root = fileURLToPath(new URL('../..', import.meta.url));
const read = (relativePath) => readFileSync(join(root, relativePath), 'utf8');

describe('report-config 常量与路径', () => {
  it('报告路由与目录常量保持现有站点 URL 与路径', () => {
    assert.equal(REPORTS_ROUTE, '/reports');
    assert.equal(REPORTS_LOCALE_PREFIX, '/zh-CN');
    assert.equal(REPORTS_DATA_ROUTE, '/reports/data');
    assert.equal(REPORTS_SHOTS_ROUTE, '/reports/screenshots');
    assert.equal(REPORTS_DATA_DIR, 'docs/public/reports/data');
    assert.equal(REPORTS_SHOTS_DIR, 'docs/public/reports/screenshots');
    assert.equal(REPORTS_PAGES_DIR, 'docs/reports');
    assert.equal(REPORTS_ZH_PAGES_DIR, 'docs/zh-CN/reports');
    assert.equal(REPORTS_RELATIVE_LINK_PREFIX, '../reports');

    assert.equal(reportLocale(true), 'zh');
    assert.equal(reportLocale(false), 'en');
    assert.equal(reportsRoute('en'), '/reports');
    assert.equal(reportsRoute('zh'), '/zh-CN/reports');
    assert.equal(reportsOverviewLink('en'), '/reports/');
    assert.equal(reportsOverviewLink('zh'), '/zh-CN/reports/');
    assert.equal(reportDetailRoute('basic', 'button', 'en'), '/reports/basic/button');
    assert.equal(reportDetailRoute('basic', 'button', 'zh'), '/zh-CN/reports/basic/button');
    assert.equal(reportDataRoute('index.json'), '/reports/data/index.json');
    assert.equal(reportDataRoute('form/input.json'), '/reports/data/form/input.json');
    assert.equal(
      reportShotRoute('basic/button/case-0-0.png'),
      '/reports/screenshots/basic/button/case-0-0.png',
    );
  });

  it('Node 路径 helper 由相对目录常量派生', () => {
    assert.equal(reportsDataDir(root), join(root, 'docs/public/reports/data'));
    assert.equal(reportsShotsDir(root), join(root, 'docs/public/reports/screenshots'));
    assert.equal(reportsIndexFile(root), join(root, 'docs/public/reports/data/index.json'));
    assert.equal(reportsPagesDir(root, 'en'), join(root, 'docs/reports'));
    assert.equal(reportsPagesDir(root, 'zh'), join(root, 'docs/zh-CN/reports'));
    assert.equal(
      componentTestRunDir('/tmp/component', 'run-1', 'report'),
      join('/tmp/component', 'tests/artifacts/run-1', 'report'),
    );
  });

  it('测试运行标识、端口与视口常量稳定', () => {
    assert.equal(DEFAULT_TEST_RUN_ID, 'manual');
    assert.equal(TEST_RUN_ID_ENV, 'UILO_TEST_RUN_ID');
    assert.equal(COMPONENT_TEST_PORT, 4175);
    assert.deepEqual(PC_VIEWPORT, { width: 1440, height: 900 });
    assert.deepEqual(MOBILE_VIEWPORT, { width: 390, height: 844 });
    assert.equal(viewportLabel(PC_VIEWPORT), '1440×900');
    assert.equal(viewportLabel(MOBILE_VIEWPORT), '390×844');
  });

  it('设备模式统一识别大小写 mobile spec 且不误判普通 spec', () => {
    assert.ok(MOBILE_SPEC_PATTERN instanceof RegExp);
    assert.equal(MOBILE_SPEC_PATTERN.flags.includes('i'), true);
    assert.equal(MOBILE_SPEC_FILENAME, 'mobile.spec.ts');
    for (const file of [
      'tests/e2e/mobile.spec.ts',
      'tests/e2e/MOBILE.SPEC.ts',
      'tests/e2e/Mobile.spec.js',
      'tests/e2e/mobile.spec.cjs',
    ]) {
      assert.equal(MOBILE_SPEC_PATTERN.test(file), true, file);
      assert.equal(deviceOf(file), 'mobile', file);
    }
    for (const file of ['tests/e2e/button.spec.ts', 'tests/e2e/mobile-spec.ts']) {
      assert.equal(MOBILE_SPEC_PATTERN.test(file), false, file);
      assert.equal(deviceOf(file), 'pc', file);
    }
    assert.equal(DEVICE_VIEWPORT.pc, viewportLabel(PC_VIEWPORT));
    assert.equal(DEVICE_VIEWPORT.mobile, viewportLabel(MOBILE_VIEWPORT));
  });

  it('覆盖率目标与分档阈值与主题、脚本使用同一常量', () => {
    assert.equal(LINES_COVERAGE_TARGET, 100);
    assert.equal(COVERAGE_GOOD, 80);
    assert.equal(COVERAGE_WARN, 60);
    assert.equal(COVERAGE_FULL, 95);
    assert.deepEqual(
      COVERAGE_BANDS.map((band) => band.id),
      ['low', 'mid', 'high', 'full'],
    );
    assert.deepEqual(
      COVERAGE_BANDS.map((band) => [band.min, band.max]),
      [
        [0, COVERAGE_WARN - 0.1],
        [COVERAGE_WARN, COVERAGE_GOOD - 0.1],
        [COVERAGE_GOOD, COVERAGE_FULL - 0.1],
        [COVERAGE_FULL, LINES_COVERAGE_TARGET],
      ],
    );

    assert.equal(coverageTone(null), 'none');
    assert.equal(coverageTone(COVERAGE_GOOD), 'good');
    assert.equal(coverageTone(COVERAGE_GOOD - 0.1), 'warn');
    assert.equal(coverageTone(COVERAGE_WARN), 'warn');
    assert.equal(coverageTone(COVERAGE_WARN - 0.1), 'bad');

    assert.equal(coverageBandOf(null), 'none');
    assert.equal(coverageBandOf(COVERAGE_WARN - 0.1), 'low');
    assert.equal(coverageBandOf(COVERAGE_WARN), 'mid');
    assert.equal(coverageBandOf(COVERAGE_GOOD), 'high');
    assert.equal(coverageBandOf(COVERAGE_FULL), 'full');
    assert.equal(coverageBandOf(LINES_COVERAGE_TARGET), 'full');
  });

  it('分类顺序沿用 KIT_CATEGORIES 唯一数据源', () => {
    assert.deepEqual(REPORT_CATEGORIES, KIT_CATEGORY_IDS);
    assert.deepEqual(
      REPORT_CATEGORIES,
      KIT_CATEGORIES.map((category) => category.id),
    );
    for (const category of KIT_CATEGORIES) {
      assert.equal(category.dir, `packages/${category.id}`);
    }
  });
});

describe('报告脚本、主题与站点配置一致使用共享模块', () => {
  const scripts = {
    collect: read('scripts/collect-component-report.mjs'),
    pages: read('scripts/gen-report-pages.mjs'),
    links: read('scripts/add-component-report-links.mjs'),
    runner: read('scripts/run-component-tests.mjs'),
    mobile: read('scripts/gen-mobile-e2e.mjs'),
  };

  it('脚本引用共享报告配置并消除重复字面量', () => {
    for (const [name, source] of Object.entries(scripts)) {
      assert.match(source, /\.vitepress\/report-(?:config|paths)\.ts/, name);
    }

    assert.match(scripts.collect, /DEFAULT_TEST_RUN_ID/);
    assert.match(scripts.collect, /LINES_COVERAGE_TARGET/);
    assert.match(scripts.collect, /MOBILE_SPEC_PATTERN/);
    assert.match(scripts.collect, /TEST_RUN_ID_ENV/);
    assert.doesNotMatch(scripts.collect, /includes\('mobile\.spec'\)/);
    assert.doesNotMatch(scripts.collect, /'docs', 'public', 'reports'/);
    assert.doesNotMatch(scripts.collect, /!== 100/);

    assert.doesNotMatch(scripts.pages, /'docs', 'public', 'reports'/);
    assert.doesNotMatch(scripts.pages, /'zh-CN', 'reports'/);

    assert.match(scripts.links, /COVERAGE_GOOD/);
    assert.match(scripts.links, /COVERAGE_WARN/);
    assert.doesNotMatch(scripts.links, />= 80|>= 60/);
    assert.doesNotMatch(scripts.links, /'\.\.\/reports'/);

    assert.match(scripts.runner, /COMPONENT_TEST_PORT/);
    assert.match(scripts.runner, /TEST_RUN_ID_ENV/);
    assert.doesNotMatch(scripts.runner, /\b4175\b/);
    assert.doesNotMatch(scripts.runner, /UILO_TEST_RUN_ID/);

    assert.match(scripts.mobile, /MOBILE_VIEWPORT/);
    assert.match(scripts.mobile, /MOBILE_SPEC_FILENAME/);
    assert.doesNotMatch(scripts.mobile, /width:\s*390/);
  });

  it('主题报告组件使用共享类型、阈值、路由与设备模式', () => {
    const reportUtils = read('docs/.vitepress/theme/components/report-utils.ts');
    assert.match(reportUtils, /COVERAGE_GOOD/);
    assert.match(reportUtils, /COVERAGE_WARN/);
    assert.match(reportUtils, /MOBILE_SPEC_PATTERN/);
    assert.doesNotMatch(reportUtils, />=\s*80|>=\s*60/);
    assert.doesNotMatch(reportUtils, /export interface Coverage/);

    const reportData = read('docs/.vitepress/theme/components/report-data.ts');
    assert.match(reportData, /reportDataRoute/);
    assert.doesNotMatch(reportData, /\/reports\/data/);

    const componentsSource = read('docs/.vitepress/theme/components/ReportOverviewComponents.vue');
    const attentionSource = read('docs/.vitepress/theme/components/ReportOverviewAttention.vue');
    const qualitySource = read('docs/.vitepress/theme/components/ReportOverviewQuality.vue');
    for (const [name, source] of [
      ['ReportOverviewComponents.vue', componentsSource],
      ['ReportOverviewAttention.vue', attentionSource],
      ['ReportOverviewQuality.vue', qualitySource],
    ]) {
      assert.doesNotMatch(source, /interface ComponentReport\b/, name);
      assert.match(source, /from '\.\/report-types'/, name);
    }
    assert.match(componentsSource, /reportDetailRoute/);
    assert.match(componentsSource, /COVERAGE_GOOD/);
    assert.match(attentionSource, /reportDetailRoute/);
    assert.match(attentionSource, /COVERAGE_GOOD/);
    assert.match(qualitySource, /COVERAGE_BANDS/);
    assert.doesNotMatch(qualitySource, /min:\s*60/);

    const reportTypes = read('docs/.vitepress/theme/components/report-types.ts');
    for (const name of ['Coverage', 'ComponentReport', 'ReportTotals', 'ReportIndex', 'Report']) {
      assert.match(reportTypes, new RegExp(`export interface ${name}\\b`), name);
    }
    assert.doesNotMatch(reportTypes, /from '\.\/report-utils'/);

    const themeSources = [
      'docs/.vitepress/theme/components/report-data.ts',
      'docs/.vitepress/theme/components/report-utils.ts',
      'docs/.vitepress/theme/components/ReportOverviewSummary.vue',
      'docs/.vitepress/theme/components/ReportOverviewComponents.vue',
      'docs/.vitepress/theme/components/ReportOverviewAttention.vue',
      'docs/.vitepress/theme/components/ReportOverviewQuality.vue',
      'docs/.vitepress/theme/components/ReportDetailSummary.vue',
      'docs/.vitepress/theme/components/ReportDetailCoverage.vue',
      'docs/.vitepress/theme/components/ReportDetailCases.vue',
      'docs/.vitepress/theme/components/ReportDetailShots.vue',
    ];
    for (const file of themeSources) {
      assert.doesNotMatch(read(file), /report-paths/, file);
    }

    const i18n = read('docs/.vitepress/components/device-preview/i18n.ts');
    assert.match(i18n, /MOBILE_VIEWPORT/);
    assert.doesNotMatch(i18n, /fullLabel: 'iPhone',\s*width:\s*390/);
  });

  it('共享配置不引入 Node 模块，站点配置按分类 dir 与共享路由生成', () => {
    const reportConfig = read('docs/.vitepress/report-config.ts');
    assert.doesNotMatch(reportConfig, /from ['"]node:/);
    assert.doesNotMatch(reportConfig, /require\(/);
    assert.doesNotMatch(reportConfig, /report-paths/);

    const reportPaths = read('docs/.vitepress/report-paths.ts');
    assert.match(reportPaths, /from 'node:path'/);
    assert.match(reportPaths, /from '\.\/report-config\.ts'/);

    const config = read('docs/.vitepress/config.mts');
    assert.match(config, /from '\.\/report-config\.ts'/);
    assert.match(config, /from '\.\/report-paths\.ts'/);
    assert.match(config, /reportsIndexFile\(root\)/);
    assert.match(config, /packageDirs\(category\.dir\)/);
    assert.doesNotMatch(config, /packageDirs\(category\.id\)/);
    assert.doesNotMatch(config, /join\(root, 'docs', 'public', 'reports'/);
    assert.match(config, /reportsOverviewLink\(/);
    assert.match(config, /reportDetailRoute\(/);
    assert.match(config, /ignoreDeadLinks:[\s\S]*REPORTS_ROUTE/);
  });
});
