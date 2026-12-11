const { chromium } = require('/tmp/lsr-shot/node_modules/playwright-core');
const fs = require('fs');

(async () => {
  const url = 'https://saify17.github.io/glow-salon-v2/';
  const outDir = '/home/hatch/workspace/projects/fiverr_portfolio/staging/glow-salon-v2/verify';
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({
    executablePath: '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',
    args: ['--no-sandbox'],
    proxy: { server: process.env.HTTPS_PROXY || process.env.https_proxy },
  });

  const results = {};
  for (const [name, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const errors = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
    const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    results[name] = { http: resp.status(), consoleErrors: errors };
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${outDir}/${name}-hero.png` });
    // find the services section and the Party Makeup card
    const info = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll('img')].map(i => ({
        alt: i.alt, src: i.currentSrc.split('/').pop(), w: i.naturalWidth, h: i.naturalHeight,
      }));
      const party = imgs.find(i => /party|rose eyeshadow/i.test(i.alt));
      const sections = [...document.querySelectorAll('section')].map(s => ({
        id: s.id, cls: (s.className || '').slice(0, 120),
      }));
      return {
        title: document.title,
        scrollW: document.documentElement.scrollWidth,
        clientW: document.documentElement.clientWidth,
        party,
        sections,
        heroImg: imgs.find(i => /salon/i.test(i.alt)),
      };
    });
    results[name].info = info;
    // scroll to services section and screenshot
    const svc = await page.$('#services, section[id*="service" i]');
    if (svc) {
      await svc.scrollIntoViewIfNeeded();
      await page.waitForTimeout(800);
      await page.screenshot({ path: `${outDir}/${name}-services.png` });
    }
    await page.close();
  }
  await browser.close();
  fs.writeFileSync(`${outDir}/results.json`, JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
})().catch(e => { console.error('FATAL', e); process.exit(1); });
