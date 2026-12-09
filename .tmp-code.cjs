const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto('http://127.0.0.1:6070/zh-CN/guide/getting-started', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector(".vp-doc div[class*='language-']", { timeout: 60000 });
  await page.waitForTimeout(700);
  const info = await page.evaluate(() => {
    const blocks = [...document.querySelectorAll(".vp-doc div[class*='language-']")].slice(0, 3);
    return blocks.map((b) => {
      const cs = getComputedStyle(b);
      const pre = b.querySelector('pre');
      const code = b.querySelector('code');
      const box = (el) => (el ? { sw: el.scrollWidth, cw: el.clientWidth, sh: el.scrollHeight, ch: el.clientHeight, ox: getComputedStyle(el).overflowX, oy: getComputedStyle(el).overflowY, box: getComputedStyle(el).boxSizing, pad: getComputedStyle(el).padding, mw: getComputedStyle(el).minWidth, w: getComputedStyle(el).width } : null);
      return {
        div: { sw: b.scrollWidth, cw: b.clientWidth, ox: cs.overflowX, box: cs.boxSizing, w: cs.width, radius: cs.borderRadius },
        pre: box(pre),
        code: box(code),
        bodyBg: getComputedStyle(document.body).backgroundColor,
        codeBg: cs.backgroundColor,
      };
    });
  });
  console.log(JSON.stringify(info, null, 2));
  await browser.close();
})();
