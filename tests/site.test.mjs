// Opens the built site in a real browser before it is published. Run `npm run build` first,
// and once per computer: npx playwright-core install chromium-headless-shell
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const DIST = path.resolve('dist');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.xml': 'application/xml', '.txt': 'text/plain' };
const PAGES = [...fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]);
const axe = fs.readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const S21 = { viewport: { width: 360, height: 676 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 };

let server, browser, home;
before(async () => {
  server = http.createServer((req, res) => {
    let file = path.join(DIST, decodeURIComponent(req.url.split('?')[0]));
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    const found = fs.existsSync(file);
    if (!found) file = path.join(DIST, '404.html');
    res.writeHead(found ? 200 : 404, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  }).listen(0);
  home = `http://localhost:${server.address().port}`;
  browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
});
after(async () => { await browser?.close(); server?.close(); });

async function visit(url, options = {}) {
  const context = await browser.newContext({ colorScheme: 'light', ...options });
  const page = await context.newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(`error: ${e.message}`));
  page.on('response', (r) => { if (r.status() >= 400 && r.url() !== home + url) problems.push(`${r.status()} ${r.url()}`); });
  const response = await page.goto(home + url, { waitUntil: 'load' });
  return { page, problems, response, done: () => context.close() };
}

test('every page opens, has its own title and description, and no broken links', async () => {
  const links = new Set(), titles = new Set(), descriptions = new Set();
  for (const url of PAGES) {
    const { page, problems, response, done } = await visit(url);
    assert.equal(response.status(), 200, url);
    titles.add(await page.title());
    descriptions.add(await page.locator('meta[name=description]').getAttribute('content'));
    JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    for (const href of await page.locator('a[href^="/"], img[src^="/"], link[href^="/"]').evaluateAll((all) => all.map((el) => el.getAttribute('href') ?? el.getAttribute('src')))) links.add(href.split('#')[0]);
    assert.deepEqual(problems, [], url);
    await done();
  }
  assert.equal(titles.size, PAGES.length);
  assert.equal(descriptions.size, PAGES.length);
  for (const link of links) assert.equal((await fetch(home + link)).status, 200, link);
});

test('a wrong address shows the not found page', async () => {
  const { page, response, done } = await visit('/nope/');
  assert.equal(response.status(), 404);
  assert.match(await page.title(), /Not found/);
  await done();
});

test('no page is wider than a phone screen', async () => {
  for (const width of [320, 360, 412]) for (const url of PAGES) {
    const { page, done } = await visit(url, { ...S21, viewport: { width, height: 676 } });
    const wide = await page.evaluate(() => document.documentElement.scrollWidth);
    assert.ok(wide <= width, `${url} is ${wide}px wide on a ${width}px screen`);
    await done();
  }
});

test('accessibility: no known problems in light or dark', async () => {
  const runs = ['light', 'dark'].flatMap((colorScheme) => [...PAGES, '/nope/'].map((url) => [url, colorScheme, 'reduce']));
  for (const [url, colorScheme, reducedMotion] of [...runs, ['/', 'light', 'no-preference']]) {
    const { page, done } = await visit(url, { colorScheme, reducedMotion });
    if (reducedMotion !== 'reduce') {
      await page.locator('.build').scrollIntoViewIfNeeded();
      await page.waitForSelector('.steps li[data-now]', { timeout: 20000 });
      await page.waitForTimeout(500);
    }
    await page.evaluate(axe);
    const found = await page.evaluate(async () => (await axe.run()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`));
    assert.deepEqual(found, [], `${url} ${colorScheme}`);
    await done();
  }
});

test('phone: a tap launches the character onto the project, and Lights changes the theme', async () => {
  const { page, problems, done } = await visit('/', S21);
  await page.waitForSelector('.level.ready');
  const level = await page.locator('.level canvas').boundingBox();
  await page.touchscreen.tap(level.x + level.width * 0.36, level.y + level.height * 0.66);
  await page.waitForSelector('[data-plot=glassbar].on', { timeout: 20000 });
  await page.locator('[data-lights]').tap();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
  assert.deepEqual(problems, []);
  await done();
});

for (const reducedMotion of ['no-preference', 'reduce']) test(`scrolling plays the GlassBar demo step by step, animations: ${reducedMotion}`, async () => {
  const { page, problems, done } = await visit('/', { ...S21, reducedMotion });
  await page.evaluate(() => document.querySelector('.build').scrollIntoView({ behavior: 'instant' }));
  for (const [i, at] of [0.15, 0.58, 0.95].entries()) {
    await page.evaluate((at) => {
      const track = document.querySelector('.build'), pin = track.querySelector('.pin');
      scrollTo({ top: track.getBoundingClientRect().top + scrollY - 64 + at * (track.offsetHeight - pin.offsetHeight), behavior: 'instant' });
    }, at);
    await page.waitForSelector(`.steps li:nth-child(${i + 1})[data-now]`, { timeout: 15000 });
    // The window is maximized and the bar frosted only in the middle step.
    await page.waitForFunction((on) => ['--open', '--glass'].every((name) => Math.abs(document.querySelector('.desk').style.getPropertyValue(name) - on) < 0.05), i === 1 ? 1 : 0, { timeout: 15000 });
  }
  assert.deepEqual(problems, []);
  await done();
});

test('project page: picking a look changes the taskbar', async () => {
  const { page, problems, done } = await visit('/work/glassbar/', { ...S21, reducedMotion: 'reduce' });
  const bar = () => page.evaluate(() => ['.native', '.glass'].map((s) => { const c = getComputedStyle(document.querySelector(s)); return c.opacity + c.backgroundColor + c.backdropFilter; }).join());
  const seen = new Set([await bar()]);
  for (const look of ['Blur', 'Acrylic', 'Opaque', 'Windows']) { await page.getByText(look, { exact: true }).tap(); seen.add(await bar()); }
  assert.equal(seen.size, 5);
  assert.deepEqual(problems, []);
  await done();
});

test('without 3D graphics the page still reads', async () => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
  await page.goto(home);
  assert.ok(await page.locator('h1').isVisible());
  await page.waitForSelector('.level.no-webgl');
  assert.ok(await page.locator('.desk').isVisible());
  await context.close();
});
