const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { createServer } = require('node:http');
const { extname } = require('node:path');
const { chromium } = require('playwright');

const root = '/layover-pocket-fitness/';
const types = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.wav': 'audio/wav',
  '.ttf': 'font/ttf', '.svg': 'image/svg+xml', '.png': 'image/png',
};
let update = false;
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  if (!path.startsWith(root)) return res.writeHead(404).end();
  const file = path.slice(root.length) + (path.endsWith('/') ? 'index.html' : '');
  try {
    const bytes = readFileSync('build/site/' + file);
    res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream');
    res.end(update && file === 'sw.js' ? bytes.toString().replace('const version = prefix +', "const version = prefix + 'next-' +") : bytes);
  } catch {
    res.writeHead(404).end();
  }
});

async function verify(browser) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
  const url = 'http://127.0.0.1:' + server.address().port + root;
  const button = name => page.getByRole('button', { name, exact: true });
  const click = name => button(name).click();
  const text = title => page.getByText(title, { exact: true });
  const record = key => page.evaluate(key => JSON.parse(localStorage.getItem('layover:' + key)), key);

  await page.goto(url);
  await button('Settings').waitFor();
  assert.equal(await page.title(), 'Layover — Workouts on the go');
  for (const name of ['Full Body', 'Upper Body', 'Legs & Core', 'Stretches']) {
    await text(name).waitFor();
  }
  await page.setViewportSize({ width: 320, height: 568 });
  await page.waitForFunction(() => {
    const start = document.querySelector('[aria-label="Start 15 min"]');
    return window.innerWidth === 320 && start && start.getBoundingClientRect().bottom <= window.innerHeight;
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await page.evaluate(() => {
    localStorage.setItem('layover:sound', 'off');
    localStorage.setItem('layover:guide', 'description');
    localStorage.setItem('layover:fullBodyPress', 'Kneeling tempo push-up');
    localStorage.setItem('layover:touchZoom', 'on');
    localStorage.setItem('layover:warmup:full-body', 'floor');
  });
  await page.reload();
  await click('Settings');
  await text('Ready for offline workouts.').waitFor();
  assert.doesNotMatch(await page.locator('meta[name=viewport]').getAttribute('content'), /user-scalable=no/);
  await click('Back');
  await click('View routine');
  await text('Kneeling tempo push-up').waitFor();
  await button('Start 15 min').waitFor();
  await click('Back');
  await click('10 minutes');
  assert.equal((await record('settings.v1')).floor[0], true);
  await text('Legs & Core').click();
  await click('Start 10 min');
  await click('Show sketch');
  await click('Enable sound');
  await click('Pause');
  const saved = await record('active.v1');
  await click('Modify exercise');
  await click('Close');
  assert.deepEqual(await record('active.v1'), saved);
  update = true;
  await page.evaluate(async () => (await navigator.serviceWorker.ready).update());
  await page.waitForFunction(async () => !!(await navigator.serviceWorker.ready).waiting);
  await button('Resume').waitFor();
  await page.context().setOffline(true);
  await page.reload();
  await click('Resume');
  for (const [width, height] of [[320,568],[844,390],[1280,800]]) {
    await page.setViewportSize({width, height});
    const bounds = await button('Pause').boundingBox();
    assert.ok(bounds && bounds.y >= 0 && bounds.y + bounds.height <= height + 1);
  }
  await page.setViewportSize({width:390,height:844});
  for (let i = 0; i < 3; i++) await click('Next interval');
  await text('Single-leg hip hinge').waitFor();
  await page.waitForFunction(() => [...document.images].some(image => image.naturalWidth === 1440));
  await page.waitForTimeout(1150);
  await click('Next interval');
  await click('Pause');
  while (await button('Next interval').count()) await click('Next interval');
  await click('Finish');
  await text('Nicely done.').waitFor();
  await text('Legs & Core').waitFor();
  assert.equal(await record('active.v1'), null);
  const [print] = await record('prints.v1');
  assert.deepEqual(print.entries.map(entry => entry.id), ['hinge']);
  await click('Midnight ink');
  const downloading = page.waitForEvent('download');
  await click('Save PNG');
  const download = await downloading;
  assert.equal(download.suggestedFilename(), 'layover-legs-core.png');
  const png = readFileSync(await download.path());
  assert.equal(png.toString('ascii', 1, 4), 'PNG');
  assert.ok(png.length > 10000);
  await click('Back to workouts');
  await click('Workout history');
  await text('Legs & Core').click();
  await click('Repeat workout');
  await click('End workout');
  await click('Discard workout');
  await click('Workout history');
  page.once('dialog', dialog => dialog.accept());
  await click('Delete all prints');
  await text('Finish a workout to see your first print.').waitFor();
  await click('Back');
  await text('Stretches').click();
  await click('Start 10 min');
  await click('Set up for the full stretch');
  assert.equal((await record('active.v1')).left, 30000);
  await click('End workout');
  await click('Discard workout');
  assert.deepEqual(errors, []);
  await page.close();
}

async function main() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const browser = await chromium.launch({ executablePath: process.env.WORKOUT_CHROMIUM || undefined });
    try { await verify(browser); } finally { await browser.close(); }
  } finally { server.close(); }
  console.log('Shared UI and offline checks passed');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
