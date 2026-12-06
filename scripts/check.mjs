/** Headless check: loads the site, clicks every widget, fails on any console error, failed request or 4xx.
 *  usage: node scripts/check.mjs <url> [outdir]   (needs Chrome; set CHROME_BIN if not /usr/bin/google-chrome) */
import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';
const url = process.argv[2] || 'http://127.0.0.1:8771/hermes-agent-fansite/';
const out = process.argv[3] || 'shots/';
await mkdir(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--hide-scrollbars', '--enable-unsafe-swiftshader'] });
const problems = [], notes = [];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function open(vp, motion = 'no-preference') {
  const page = await browser.newPage();
  page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') problems.push('console: ' + m.text() + ' ' + (m.location()?.url || '')); });
  page.on('response', (r) => { if (r.status() >= 400) problems.push(`HTTP ${r.status()} ${r.url()}`); });
  page.on('requestfailed', (r) => problems.push(`failed ${r.url()} ${r.failure()?.errorText}`));
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }, { name: 'prefers-reduced-motion', value: motion }]);
  await page.setViewport(vp);
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 90000 });
  await wait(1200);
  return page;
}
const page = await open({ width: 1440, height: 900 });
const at = async (sel, name, offset = 80) => {
  await page.evaluate((s, o) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - o); }, sel, offset);
  await wait(1400); if (name) await page.screenshot({ path: out + name });
};
const click = async (sel) => { await page.waitForSelector(sel); await page.$eval(sel, (e) => e.scrollIntoView({ block: 'center' })); await wait(150); await page.click(sel); await wait(250); };
await page.screenshot({ path: out + '01-hero.png' });
// timeline
await click('[data-rf="major"]'); notes.push('majors: ' + await page.$eval('#relCount', (e) => e.textContent));
await click('.rel.major .rel-more'); notes.push('expanded: ' + await page.$eval('.rel.major .rel-more', (e) => e.textContent));
await at('#rel-v0-23-0', '02-dispatches.png', 120);
await click('[data-rf="patch"]'); notes.push('patches: ' + await page.$eval('#relCount', (e) => e.textContent));
await click('[data-rf="all"]');
// diff
await page.select('#diffFrom', await page.$eval('#diffFrom', (s) => [...s.options].find((o) => o.text.startsWith('v0.19.0')).value));
await wait(300); notes.push('diff: ' + await page.$eval('.diff-sum', (e) => e.innerText.replace(/\s+/g, ' ')));
await click('#diffSwap'); await click('#diffSwap');
await at('#diff', '03-diff.png', 70);
// gallery
await click('[data-uf="create"]'); notes.push('create: ' + await page.$eval('#ucCount', (e) => e.textContent));
await click('#kyleOnly'); notes.push('create+kyle: ' + await page.$eval('#ucCount', (e) => e.textContent));
await click('[data-uf="all"]'); notes.push('kyle: ' + await page.$eval('#ucCount', (e) => e.textContent));
await page.type('#ucSearch', 'globe'); await wait(300); notes.push('search globe: ' + await page.$eval('#ucCount', (e) => e.textContent));
await page.$eval('#ucSearch', (e) => { e.value = 'zzzz'; e.dispatchEvent(new Event('input', { bubbles: true })); }); await wait(200);
notes.push('empty shown: ' + await page.$eval('#ucEmpty', (e) => !e.hidden));
await page.$eval('#ucSearch', (e) => { e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true })); });
await click('#kyleOnly');
await at('#uses .filters', '04-uses.png', 90);
await at('#signals', '05-signals.png', 70);
await at('#catalog', '06-catalog.png', 70);
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await wait(900);
await page.screenshot({ path: out + '07-footer.png' });
await page.close();
// mobile
const m = await open({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await m.screenshot({ path: out + '08-mobile-hero.png' });
const ov = await m.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, wide: [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && !e.closest('.hero-art,.trail')).slice(0, 5).map((e) => e.tagName + '.' + e.className) }));
notes.push('mobile overflow: ' + JSON.stringify(ov));
await m.evaluate(() => { const el = document.querySelector('#uses .gallery'); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 60); }); await wait(1400);
await m.screenshot({ path: out + '09-mobile-uses.png' });
await m.evaluate(() => { const el = document.querySelector('#diff .diff-panel'); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 60); }); await wait(1400);
await m.screenshot({ path: out + '10-mobile-diff.png' });
await m.close();
// reduced motion
const r = await open({ width: 1280, height: 800 }, 'reduce');
await r.evaluate(() => window.scrollTo(0, document.querySelector('#uses').offsetTop)); await wait(500);
notes.push('reduced-motion hidden reveals: ' + await r.evaluate(() => [...document.querySelectorAll('.reveal')].filter((e) => getComputedStyle(e).opacity !== '1').length));
await r.close();
await browser.close();
console.log(notes.join('\n'));
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'ZERO PROBLEMS');
process.exit(problems.length ? 1 : 0);
