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
  'radio-group': ['.u-radio-group__item'],
  rate: ['.u-rate__star'],
  slider: ['.u-slider__track'],
  segmented: ['.u-segmented__item'],
  switch: ['.u-switch'],
  upload: ['.u-upload'],
  'color-picker': ['.u-color-picker__trigger'],
  pagination: ['.u-pagination__button'],
  tabs: ['.u-tabs__tab'],
  menu: ['.u-menu__item'],
};

const INPUT_SELECTORS: Record<string, string[]> = {
  input: ['.u-input__control'],
  textarea: ['.u-textarea__control'],
  'input-number': ['.u-input-number__input'],
  select: ['.u-select'],
};

const SPECIAL_COMPONENTS = new Set([
  'table',
  'toolbar',
  'dialog',
  'popup',
  'drawer',
  'steps',
  'switch',
]);

function log(component: string, item: string, data: unknown): void {
  console.info(`[mobile] ${component} ${item}: ${JSON.stringify(data)}`);
}

export function hasTouchAudit(component: string): boolean {
  return Boolean(CONTROL_SELECTORS[component]) || component === 'switch';
}

export function hasFontAudit(component: string): boolean {
  return Boolean(INPUT_SELECTORS[component]);
}

export function hasSpecialAudit(component: string): boolean {
  return SPECIAL_COMPONENTS.has(component);
}

export async function openMobilePage(expect: Expect, page: Page): Promise<void> {
  await page.addInitScript(() => {
    document.documentElement.setAttribute('data-uilo-touch', '');
  });
  await page.goto('/');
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
  await expect
    .poll(() => page.evaluate(() => matchMedia('(pointer: coarse)').matches), {
      message: '移动端测试必须运行在触控设备上下文（pointer: coarse）',
      timeout: 5_000,
    })
    .toBe(true);
}

export async function checkLayout(expect: Expect, page: Page, component: string): Promise<void> {
  const overflow = await page.evaluate((selector) => {
    const root = document.querySelector<HTMLElement>(selector);
    const target = root ?? document.scrollingElement ?? document.body;
    return target.scrollWidth - target.clientWidth;
  }, `.u-${component}`);
  const tolerance = component === 'grid' ? 16 : component === 'switch' ? 4 : 1;
  log(component, 'layout', { overflow, tolerance });
  expect(overflow, `组件横向溢出 ${overflow}px`).toBeLessThanOrEqual(tolerance);
}

async function expectTouchTargets(
  expect: Expect,
  page: Page,
  component: string,
): Promise<{ selector: string; width: number; height: number }[]> {
  const selectors = CONTROL_SELECTORS[component];
  if (!selectors) return [];
  const tooSmall = await page.evaluate((list) => {
    const rows: { selector: string; width: number; height: number }[] = [];
    for (const selector of list) {
      for (const element of document.querySelectorAll<HTMLElement>(selector)) {
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        if (rect.height < 43.5 || rect.width < 43.5) {
          rows.push({ selector, width: Math.round(rect.width), height: Math.round(rect.height) });
        }
      }
    }
    return rows;
  }, selectors);
  log(component, 'touch-targets', { selectors, tooSmall });
  expect(tooSmall, `触控目标小于 44px：${JSON.stringify(tooSmall)}`).toEqual([]);
  return tooSmall;
}

async function expectSwitchHitArea(expect: Expect, page: Page): Promise<void> {
  const hitArea = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.u-switch')].map((element) => {
      const after = getComputedStyle(element, '::after');
      return { width: parseFloat(after.width), height: parseFloat(after.height) };
    }),
  );
  log('switch', 'hit-area', hitArea);
  const tooSmall = hitArea.filter((item) => item.width < 43.5 || item.height < 43.5);
  expect(tooSmall, `开关热区小于 44px：${JSON.stringify(tooSmall)}`).toEqual([]);
}

async function expectInputFontSize(expect: Expect, page: Page, component: string): Promise<void> {
  const selectors = INPUT_SELECTORS[component];
  if (!selectors) return;
  const fonts = await page.evaluate((list) => {
    const rows: { selector: string; fontSize: number }[] = [];
    for (const selector of list) {
      for (const element of document.querySelectorAll<HTMLElement>(selector)) {
        if (element.getBoundingClientRect().height === 0) continue;
        rows.push({ selector, fontSize: parseFloat(getComputedStyle(element).fontSize) });
      }
    }
    return rows;
  }, selectors);
  log(component, 'input-font-size', fonts);
  const tooSmall = fonts.filter((item) => item.fontSize < 15.5);
  expect(tooSmall, `输入字号小于 16px：${JSON.stringify(tooSmall)}`).toEqual([]);
}

export async function checkTouchAndFont(
  expect: Expect,
  page: Page,
  component: string,
): Promise<void> {
  if (hasTouchAudit(component)) {
    if (component === 'switch') await expectSwitchHitArea(expect, page);
    else await expectTouchTargets(expect, page, component);
  }
  if (hasFontAudit(component)) await expectInputFontSize(expect, page, component);
}

async function openOverlayIfNeeded(page: Page): Promise<void> {
  if ((await page.locator('.u-popup__panel').count()) > 0) return;
  const trigger = page.locator('.u-button').first();
  if ((await trigger.count()) > 0) await trigger.click({ timeout: 5_000 }).catch(() => undefined);
}

async function checkToolbar(expect: Expect, page: Page, component: string): Promise<void> {
  const overflow = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.u-toolbar')].map(
      (element) => element.scrollWidth - element.clientWidth,
    ),
  );
  log(component, 'toolbar-overflow', overflow);
  expect(overflow, `工具栏内容溢出：${JSON.stringify(overflow)}`).toEqual(overflow.map(() => 0));
}

async function checkTable(expect: Expect, page: Page, component: string): Promise<void> {
  const result = await page.evaluate(() => {
    const head = document.querySelector<HTMLElement>('.u-table thead');
    const cell = document.querySelector<HTMLElement>('.u-table tbody td[data-label]');
    const table = document.querySelector<HTMLElement>('.u-table');
    const headStyle = head ? getComputedStyle(head) : null;
    const visuallyHidden = Boolean(
      headStyle &&
      (headStyle.display === 'none' ||
        (headStyle.position === 'absolute' &&
          parseFloat(headStyle.height) <= 1 &&
          headStyle.clipPath.includes('inset(50%)'))),
    );
    return {
      headHidden: !head || visuallyHidden,
      hasLabel: Boolean(cell && cell.dataset.label),
      overflow: table ? table.scrollWidth - table.clientWidth : 0,
    };
  });
  log(component, 'table-card', result);
  expect(result.headHidden, '表格未切换为卡片模式（表头仍显示）').toBe(true);
  expect(result.hasLabel, '表格单元格缺少 data-label').toBe(true);
  expect(result.overflow, `表格横向溢出 ${result.overflow}px`).toBeLessThanOrEqual(1);
}

async function checkSteps(expect: Expect, page: Page, component: string): Promise<void> {
  const directions = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.u-steps--horizontal')].map(
      (element) => getComputedStyle(element).flexDirection,
    ),
  );
  log(component, 'steps-direction', directions);
  expect(directions, `横向步骤在手机端未转纵向：${JSON.stringify(directions)}`).toEqual(
    directions.map(() => 'column'),
  );
}

async function checkOverlay(expect: Expect, page: Page, component: string): Promise<void> {
  await openOverlayIfNeeded(page);
  const panel = page.locator('.u-popup__panel').first();
  await panel.waitFor({ state: 'visible', timeout: 10_000 });
  if (component === 'drawer') {
    log(component, 'drawer-panel', await panel.boundingBox());
    return;
  }
  const metrics = await panel.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return {
      width: rect.width,
      bottom: rect.bottom,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    };
  });
  log(component, 'overlay-sheet', metrics);
  expect(metrics.width, `浮层未占满手机宽度：${metrics.width}px`).toBeGreaterThanOrEqual(
    metrics.viewportWidth - 2,
  );
  expect(
    metrics.viewportHeight - metrics.bottom,
    `浮层未贴近底部：距底 ${Math.round(metrics.viewportHeight - metrics.bottom)}px`,
  ).toBeLessThanOrEqual(2);
}

export async function checkSpecial(expect: Expect, page: Page, component: string): Promise<void> {
  if (component === 'toolbar') return checkToolbar(expect, page, component);
  if (component === 'table') return checkTable(expect, page, component);
  if (component === 'steps') return checkSteps(expect, page, component);
  if (component === 'drawer' || component === 'dialog' || component === 'popup') {
    return checkOverlay(expect, page, component);
  }
  if (component === 'switch') return expectSwitchHitArea(expect, page);
}

/** 示例排版：窄屏下示例标题不应被挤压成多行。 */
export async function checkExampleText(
  expect: Expect,
  page: Page,
  component: string,
): Promise<void> {
  const wrapped = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.demo-item__title')].flatMap((element) => {
      if (element.getBoundingClientRect().width === 0) return [];
      const range = document.createRange();
      range.selectNodeContents(element);
      const lines = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
      return lines > 1 ? [{ text: element.textContent ?? '', lines }] : [];
    }),
  );
  log(component, 'example-text', wrapped);
  expect(wrapped, `示例标题被挤压换行：${JSON.stringify(wrapped)}`).toEqual([]);
}

export async function captureFor(
  page: Page,
  testInfo: TestInfo,
  selector: string,
  shotName: string,
): Promise<void> {
  await page.addStyleTag({
    content:
      '*,*::before,*::after{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}',
  });
  const target = page.locator(selector).first();
  const hasTarget = (await target.count()) > 0;
  if (hasTarget) await target.scrollIntoViewIfNeeded();
  const overlay = page.locator('.u-popup__panel').first();
  const fallback = (await overlay.count()) > 0 ? '.u-popup__panel' : '#app';
  await captureStep(page, testInfo, shotName, {
    selector: hasTarget ? selector : fallback,
    kind: 'after',
  });
}
