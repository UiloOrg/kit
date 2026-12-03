import { captureStep } from '@uilo/test-utils/playwright';

import type { expect, Page, TestInfo } from '@playwright/test';

type Expect = typeof expect;

const CONTROL_SELECTORS: Record<string, string[]> = {
  button: ['.u-button'],
  'button-group': ['.u-button-group .u-button'],
  input: ['.u-input'],
  textarea: ['.u-textarea'],
  'input-number': ['.u-input-number'],
  select: ['.u-select'],
  checkbox: ['.u-checkbox'],
  'checkbox-group': ['.u-checkbox'],
  radio: ['.u-radio'],
  'radio-group': ['.u-radio'],
  switch: ['.u-switch'],
  upload: ['.u-upload'],
  'color-picker': ['.u-color-picker'],
  pagination: ['.u-pagination__button'],
  tabs: ['.u-tabs__tab'],
  menu: ['.u-menu__item'],
};

const INPUT_SELECTORS: Record<string, string[]> = {
  input: ['.u-input__control'],
  textarea: ['.u-textarea__control'],
  'input-number': ['.u-input-number__input'],
  select: ['.u-select'],
  'color-picker': ['.u-color-picker'],
};

export interface MobileAuditOptions {
  expect: Expect;
  selector?: string;
  shotName?: string;
}

async function expectPointerCoarse(expect: Expect, page: Page): Promise<void> {
  await expect
    .poll(() => page.evaluate(() => matchMedia('(pointer: coarse)').matches), {
      message: '移动端测试必须运行在触控设备上下文（pointer: coarse）',
      timeout: 5_000,
    })
    .toBe(true);
}

async function expectPageReady(expect: Expect, page: Page): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout: 15_000 });
  await expect
    .poll(
      () =>
        page.evaluate(() => {
          const app = document.querySelector('#app');
          return Boolean(
            document.querySelector('.u-popup, .u-dialog, .u-drawer') ||
            (app && app.children.length > 0),
          );
        }),
      { message: '组件示例未挂载', timeout: 10_000 },
    )
    .toBe(true);
}

async function expectNoHorizontalOverflow(
  expect: Expect,
  page: Page,
  component: string,
): Promise<void> {
  const overflow = await page.evaluate((selector) => {
    const root = document.querySelector<HTMLElement>(selector);
    const target = root ?? document.scrollingElement ?? document.body;
    return target.scrollWidth - target.clientWidth;
  }, `.u-${component}`);
  const tolerance = component === 'grid' ? 16 : component === 'switch' ? 4 : 1;
  expect(overflow, `组件横向溢出 ${overflow}px`).toBeLessThanOrEqual(tolerance);
}

async function expectTouchTargets(expect: Expect, page: Page, component: string): Promise<void> {
  if (component === 'switch') return;
  const selectors = CONTROL_SELECTORS[component];
  if (!selectors) return;
  const tooSmall = await page.evaluate((list) => {
    const rows: { selector: string; width: number; height: number }[] = [];
    for (const selector of list) {
      for (const element of document.querySelectorAll<HTMLElement>(selector)) {
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        if (rect.height < 43.5) {
          rows.push({ selector, width: Math.round(rect.width), height: Math.round(rect.height) });
        }
      }
    }
    return rows;
  }, selectors);
  expect(tooSmall, `触控目标小于 44px：${JSON.stringify(tooSmall)}`).toEqual([]);
}

async function expectSwitchHitArea(expect: Expect, page: Page): Promise<void> {
  const tooSmall = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.u-switch')]
      .map((element) => {
        const after = getComputedStyle(element, '::after');
        return { width: parseFloat(after.width), height: parseFloat(after.height) };
      })
      .filter((item) => item.width < 43.5 || item.height < 43.5),
  );
  expect(tooSmall, `开关热区小于 44px：${JSON.stringify(tooSmall)}`).toEqual([]);
}

async function expectInputFontSize(expect: Expect, page: Page, component: string): Promise<void> {
  const selectors = INPUT_SELECTORS[component];
  if (!selectors) return;
  const tooSmall = await page.evaluate((list) => {
    const rows: { selector: string; fontSize: number }[] = [];
    for (const selector of list) {
      for (const element of document.querySelectorAll<HTMLElement>(selector)) {
        if (element.getBoundingClientRect().height === 0) continue;
        const fontSize = parseFloat(getComputedStyle(element).fontSize);
        if (fontSize < 15.5) rows.push({ selector, fontSize });
      }
    }
    return rows;
  }, selectors);
  expect(tooSmall, `输入字号小于 16px：${JSON.stringify(tooSmall)}`).toEqual([]);
}

async function expectToolbarFits(expect: Expect, page: Page): Promise<void> {
  const overflow = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.u-toolbar')].map(
      (element) => element.scrollWidth - element.clientWidth,
    ),
  );
  expect(overflow, `工具栏内容溢出：${JSON.stringify(overflow)}`).toEqual(overflow.map(() => 0));
}

async function expectTableCardMode(expect: Expect, page: Page): Promise<void> {
  const result = await page.evaluate(() => {
    const head = document.querySelector<HTMLElement>('.u-table thead');
    const cell = document.querySelector<HTMLElement>('.u-table tbody td[data-label]');
    const table = document.querySelector<HTMLElement>('.u-table');
    return {
      headHidden: !head || getComputedStyle(head).display === 'none',
      hasLabel: Boolean(cell && cell.dataset.label),
      overflow: table ? table.scrollWidth - table.clientWidth : 0,
    };
  });
  expect(result.headHidden, '表格未切换为卡片模式（表头仍显示）').toBe(true);
  expect(result.hasLabel, '表格单元格缺少 data-label').toBe(true);
  expect(result.overflow, `表格横向溢出 ${result.overflow}px`).toBeLessThanOrEqual(1);
}

async function openOverlayIfNeeded(page: Page): Promise<void> {
  if ((await page.locator('.u-popup__panel').count()) > 0) return;
  const trigger = page.locator('.u-button').first();
  if ((await trigger.count()) > 0) await trigger.click({ timeout: 5_000 }).catch(() => undefined);
}

async function expectOverlaySheet(expect: Expect, page: Page): Promise<void> {
  await openOverlayIfNeeded(page);
  const panel = page.locator('.u-popup__panel').first();
  await panel.waitFor({ state: 'visible', timeout: 10_000 });
  const metrics = await panel.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return {
      width: rect.width,
      bottom: rect.bottom,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    };
  });
  expect(metrics.width, `浮层未占满手机宽度：${metrics.width}px`).toBeGreaterThanOrEqual(
    metrics.viewportWidth - 2,
  );
  expect(
    metrics.viewportHeight - metrics.bottom,
    `浮层未贴近底部：距底 ${Math.round(metrics.viewportHeight - metrics.bottom)}px`,
  ).toBeLessThanOrEqual(2);
}

async function expectVisibleAndCapture(
  page: Page,
  testInfo: TestInfo,
  selector: string | undefined,
  shotName: string,
): Promise<void> {
  await page.addStyleTag({
    content:
      '*,*::before,*::after{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}',
  });
  const target = selector ? page.locator(selector).first() : null;
  const hasTarget = target ? (await target.count()) > 0 : false;
  if (target && hasTarget) await target.scrollIntoViewIfNeeded();
  const overlay = page.locator('.u-popup__panel').first();
  const fallback = (await overlay.count()) > 0 ? '.u-popup__panel' : '#app';
  await captureStep(page, testInfo, shotName, {
    selector: hasTarget ? selector : fallback,
    kind: 'after',
  });
}

export async function runMobileAudit(
  page: Page,
  testInfo: TestInfo,
  component: string,
  options: MobileAuditOptions,
): Promise<void> {
  const { expect } = options;
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expectPageReady(expect, page);
  await expectPointerCoarse(expect, page);

  await testInfo.attach('component', {
    body: Buffer.from(component, 'utf8'),
    contentType: 'text/plain',
  });

  await expectNoHorizontalOverflow(expect, page, component);
  await expectTouchTargets(expect, page, component);
  if (component === 'switch') await expectSwitchHitArea(expect, page);
  await expectInputFontSize(expect, page, component);
  if (component === 'toolbar') await expectToolbarFits(expect, page);
  if (component === 'table') await expectTableCardMode(expect, page);
  if (component === 'dialog' || component === 'popup') {
    await expectOverlaySheet(expect, page);
  }
  if (component === 'drawer') await openOverlayIfNeeded(page);
  await expectVisibleAndCapture(page, testInfo, options.selector, options.shotName ?? '01-mobile');

  expect(errors, `页面运行错误：${errors.join('; ')}`).toEqual([]);
}
