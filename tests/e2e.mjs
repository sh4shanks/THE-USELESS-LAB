// End-to-end check of every interaction. Run `npm run build` first, then `npm test`.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const URL = pathToFileURL('dist/index.html').href;
const SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
let failures = 0;
const check = (ok, name) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`); if (!ok) failures++; };
const browser = await chromium.launch();

async function open(options = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.text()));
  page.setDefaultTimeout(8000);
  await page.goto(URL);
  await page.waitForSelector('h1');
  return { context, page, errors };
}
const go = async (page, id) => { await page.evaluate((h) => (location.hash = h), id); await page.waitForTimeout(350); };
const btn = (page, name) => page.getByRole('button', { name });
const text = (page, id) => page.getByTestId(id).innerText();
const unlocked = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('useless-lab:achievements') || '[]'));
const shot = async (page, name, fullPage = false) => SHOTS && page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage });

// ---------- homepage ----------
{
  const { page, errors, context } = await open();
  await page.waitForTimeout(900);
  await shot(page, 'home');
  await shot(page, 'home-full', true);

  await btn(page, 'ENTER THE LAB').click();
  await page.waitForTimeout(900);
  check((await page.evaluate(() => Math.abs(document.getElementById('experiments').getBoundingClientRect().top))) < 200, 'Enter the lab scrolls to experiments');
  for (const [label, id] of [['Discover', 'discover'], ['Achievements', 'achievements'], ['Experiments', 'experiments']]) {
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: label }).click();
    await page.waitForTimeout(900);
    const top = await page.evaluate((i) => document.getElementById(i).getBoundingClientRect().top, id);
    check(top > 0 && top < 200, `Nav: ${label}`);
  }

  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  for (let i = 0; i < 5; i++) {
    await page.getByRole('switch').click();
    await page.waitForFunction(() => document.querySelector('[role=switch]').getAttribute('aria-checked') === 'false');
  }
  check((await unlocked(page)).includes('switch'), 'Useless machine turns itself off (x5)');

  await btn(page, /ALREADY WASTING/).click();
  check(await page.getByRole('dialog').isVisible(), 'Timesheet dialog opens');
  await page.keyboard.press('Escape');
  check(!(await page.getByRole('dialog').isVisible()), 'Timesheet closes with Escape');

  const fact = () => page.locator('#discover blockquote').last().innerText();
  const seen = new Set([await fact()]);
  for (let i = 0; i < 10; i++) { await btn(page, 'Another fact').click(); await page.waitForTimeout(550); seen.add(await fact()); }
  check(seen.size === 11, 'Facts do not repeat');
  await btn(page, 'I doubt this').click();
  check(await btn(page, 'Doubt registered').isVisible(), 'Doubt button');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await btn(page, 'Copy fact').click();
  await page.waitForTimeout(200);
  check(await page.getByRole('button', { name: /Copied/ }).isVisible() || await page.getByText('refused the clipboard').isVisible(), 'Copy fact responds');

  await page.locator('#experiments a').filter({ hasText: 'Banana rotator' }).click();
  await page.waitForTimeout(400);
  check((await page.locator('h1').innerText()).includes('Banana'), 'Card opens experiment');
  await btn(page, 'All experiments').click();
  await page.waitForTimeout(400);
  check(await page.locator('#experiments').isVisible(), 'Back to all experiments');

  const before = await page.evaluate(() => location.hash);
  await btn(page, 'SURPRISE ME').click();
  await page.waitForTimeout(300);
  const first = await page.evaluate(() => location.hash);
  await btn(page, 'SURPRISE ME').click();
  await page.waitForTimeout(300);
  check(first !== before && first !== (await page.evaluate(() => location.hash)), 'Surprise me goes somewhere new');
  check(errors.length === 0, `Homepage console clean ${errors.join(' | ')}`);
  await context.close();
}

// ---------- experiments ----------
{
  const { page, errors, context } = await open();

  await go(page, 'dont-click');
  for (let i = 0; i < 40 && !(await btn(page, /Apologise/).count()); i++) {
    if (await page.getByText('lookalikes').count()) {
      const decoys = page.locator('.grid-cols-2 button');
      for (let j = 0; j < 6 && (await decoys.count()); j++) await decoys.nth(j).click({ force: true, timeout: 1000 }).catch(() => {});
    } else {
      const b = page.locator('button.rounded-full.size-52');
      await b.focus().catch(() => {});
      await page.keyboard.press('Enter');
    }
    if (i === 8) await shot(page, 'x-dont-click');
    await page.waitForTimeout(120);
  }
  check((await unlocked(page)).includes('menace'), "Don't click reaches the end (keyboard)");
  await btn(page, /Apologise/).click();
  check(await btn(page, "DON'T CLICK").isVisible(), "Don't click restarts");

  await go(page, 'banana');
  const canvas = page.getByRole('img', { name: /banana/i });
  await page.waitForTimeout(600);
  await shot(page, 'x-banana');
  await btn(page, 'Pause').click();
  const d0 = parseInt(await text(page, 'degrees'));
  const box = await canvas.boundingBox();
  for (let i = 0; i < 6; i++) {
    await page.mouse.move(box.x + 30, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width - 30, box.y + box.height / 2 + 30, { steps: 12 });
    await page.mouse.up();
  }
  await page.waitForTimeout(500);
  check(parseInt(await text(page, 'degrees')) > d0 + 900, 'Banana drag rotates');
  await canvas.focus();
  const d1 = parseInt(await text(page, 'degrees'));
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(700);
  check(parseInt(await text(page, 'degrees')) > d1, 'Banana arrow keys rotate');
  await page.getByLabel(/Ripeness/).fill('4');
  await page.waitForTimeout(200);
  await shot(page, 'x-banana-ripe');
  check(await page.getByText('Banana bread destiny').isVisible(), 'Ripeness slider');
  await btn(page, 'Reset').click();
  await page.waitForTimeout(200);
  check((await text(page, 'degrees')) === '0°', 'Banana reset');
  check((await unlocked(page)).includes('spin'), 'Banana achievement');

  await go(page, 'loading');
  await page.waitForTimeout(1500);
  const p = async () => parseFloat(await text(page, 'percent'));
  const a = await p();
  await btn(page, /Cheer/).click();
  await page.waitForTimeout(100);
  const b = await p();
  check(b > a && b < 100, 'Cheering boosts but never completes');
  await shot(page, 'x-loading');
  await btn(page, /Turn it off/).click();
  check((await p()) < b, 'Reboot drops progress');
  await btn(page, /Cancel/).click();
  check((await text(page, 'log')).includes('Cancel is now loading'), 'Cancel logged');

  await go(page, 'duck');
  for (let i = 1; i <= 3; i++) await page.getByRole('button', { name: new RegExp(`Clue ${i}`) }).click();
  check((await page.getByText(/^Found:/).count()) === 3, 'Clues reveal');
  await page.getByRole('button', { name: /^Accuse/ }).first().click();
  check(await page.getByText(/GUILTY!|WRONG BIRD/).isVisible(), 'Accusation verdict');
  await page.waitForTimeout(500);
  await shot(page, 'x-duck', true);
  const title = await page.locator('article h2').innerText();
  await btn(page, 'Next case').click();
  await page.waitForTimeout(300);
  check((await page.locator('article h2').innerText()) !== title, 'New duck case');

  await go(page, 'fortune');
  await page.getByText('Snacks').click();
  await btn(page, 'Crack the fortune cookie').click();
  const f1 = await text(page, 'fortune');
  await btn(page, /Another snacks/).click();
  await page.waitForTimeout(400);
  const f2 = await text(page, 'fortune');
  await btn(page, /Another snacks/).click();
  await page.waitForTimeout(400);
  check(f1 !== f2 && (await unlocked(page)).includes('oracle'), 'Three distinct-in-sequence fortunes');
  await shot(page, 'x-fortune');
  await btn(page, 'Put the cookie back together').click();
  check(await btn(page, 'Crack the fortune cookie').isVisible(), 'Cookie reassembles');

  await go(page, 'nothing');
  for (let i = 0; i < 10; i++) await btn(page, 'Nothing').click();
  check((await text(page, 'nothings')) === '10' && (await page.getByText('Certificate of nothing', { exact: true }).isVisible()), 'Nothing certificate at 10');
  await shot(page, 'x-nothing');

  await go(page, 'productivity');
  await page.getByRole('button', { name: 'Bubble 1', exact: true }).focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  check((await text(page, 'pops')) === '2', 'Bubbles pop from keyboard');
  for (let i = 3; i <= 14; i++) await page.getByRole('button', { name: `Bubble ${i}`, exact: true }).click();
  check((await text(page, 'pops')) === '14', 'Bubbles pop by pointer, counted once each');
  await shot(page, 'x-productivity');
  await page.getByTestId('report').waitFor({ timeout: 20000 });
  check((await unlocked(page)).includes('popper'), 'Shift ends with report');
  await btn(page, 'Work another shift').click();
  check((await text(page, 'pops')) === '0', 'Shift resets');

  await go(page, 'nonsense');
  await page.getByRole('button', { name: /Hold.*To this/ }).click();
  const held = await text(page, 'reel-1'), first = await text(page, 'reel-0');
  await btn(page, /Pull the lever/).click();
  await page.waitForTimeout(1600);
  check((await text(page, 'reel-1')) === held && (await text(page, 'reel-0')) !== null, `Held reel stays (${first})`);
  await btn(page, /I actually did it/).click();
  check((await unlocked(page)).includes('nonsense'), 'Nonsense completion');
  await shot(page, 'x-nonsense');

  check((await unlocked(page)).includes('tourist'), 'Full tour achievement');
  const saved = (await unlocked(page)).length;
  await page.reload();
  await go(page, 'achievements');
  check((await page.locator('#achievements li[data-unlocked=true]').count()) === saved, `Progress survives reload (${saved})`);
  await page.waitForTimeout(500);
  await shot(page, 'achievements');
  await btn(page, 'Reset progress').click();
  await btn(page, 'Yes, erase it').click();
  check((await unlocked(page)).length === 0, 'Reset progress');
  check(errors.length === 0, `Experiments console clean ${errors.join(' | ')}`);
  await context.close();
}

// ---------- phone, touch, reduced motion ----------
for (const width of [360, 390]) {
  const { page, errors, context } = await open({ viewport: { width, height: 800 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  for (const id of ['', 'dont-click', 'banana', 'loading', 'duck', 'fortune', 'nothing', 'productivity', 'nonsense']) {
    await go(page, id);
    await page.waitForTimeout(250);
    const over = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const bad = [...document.querySelectorAll('h1,h2,p,button,.panel')].filter((e) => {
        const r = e.getBoundingClientRect();
        const clip = e.closest('.overflow-hidden');
        return r.width > 1 && !clip && (r.right > w + 1 || r.left < -1);
      });
      const clipped = [...document.querySelectorAll('h1,h2,p,button,a')].filter((e) => !e.classList.contains('sr-only') && e.clientWidth > 1 && e.scrollWidth > e.clientWidth + 2);
      return [...bad, ...clipped].map((e) => e.textContent.slice(0, 30));
    });
    check(over.length === 0 && (await page.evaluate(() => innerWidth)) === width, `${width}px no overflow: ${id || 'home'} ${over.join(' / ')}`);
    if (width === 390) await shot(page, `m-${id || 'home'}`, true);
  }
  await go(page, 'nothing');
  await btn(page, 'Nothing').tap();
  check((await text(page, 'nothings')) === '1', `${width}px touch tap works`);
  await go(page, 'productivity');
  await page.getByRole('button', { name: 'Bubble 1', exact: true }).tap();
  check((await text(page, 'pops')) === '1', `${width}px touch pop counts once`);
  check(errors.length === 0, `${width}px console clean ${errors.join(' | ')}`);
  await context.close();
}

await browser.close();
console.log(failures ? `\n${failures} FAILED` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
