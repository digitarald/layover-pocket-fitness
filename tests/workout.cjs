const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { createServer } = require('node:http');
const { chromium } = require('playwright');

async function verify(page) {
  for (const routine of [0, 1, 2, 3]) {
    for (const duration of [0, 1, 2, 3]) {
      for (const floor of [false, true]) {
        for (const easier of [false, true]) {
          const steps = await page.evaluate(({routine, duration, floor, easier}) => {
            r = routine;
            d = duration;
            floorFlow[r] = floor;
            choices.clear();
            savedPress = null;
            if (easier) {
              for (const key of Object.keys(exercises).filter(key => !key.endsWith('-easy'))) choices.set(key, variations(key).length - 1);
              savedPress = pressVariants.at(-1);
            }
            const steps = makePlan();
            preview();
            const rows = [...document.querySelectorAll('#dialogContent [data-move]')];
            const expected = routine === 3
              ? [...new Map(steps.map(step => [step.key, step])).values()]
              : steps.filter(step => ['Dynamic warm-up','Round 1 of 2','Cooldown'].includes(step.phase));
            if (rows.length !== expected.length || rows.some((row, index) =>
              row.dataset.move !== expected[index].key || row.firstElementChild.textContent !== expected[index].title)) {
              throw new Error('Preview differs from scheduled exercises');
            }
            document.getElementById('modal').close();
            return steps.map(step => ({
              ...step, artwork: !step.key || exerciseSketches.has(step.id)
            }));
          }, {routine, duration, floor, easier});
          assert.equal(steps.reduce((sum, step) => sum + step.sec, 0), [600,900,1200,1800][duration]);
          for (const [i, step] of steps.entries()) {
            assert.ok(step.artwork && step.sec > 0, step.title);
            if (step.namedSide?.startsWith('Left')) {
              assert.equal(steps[i+1].key, step.key);
              assert.equal(steps[i+1].namedSide, step.namedSide.replace('Left','Right'));
              assert.equal(steps[i+1].sec, step.sec);
            }
          }
          if (routine === 3 && duration === 1) {
            assert.deepEqual([...new Set(steps.map(step => step.key))],
              ['calfStretch','shoulderStretch','chestStretch','sideReach','hipFlexor','hamstringStretch','figureFour','butterfly']);
            assert.equal(steps.filter(step => step.key === 'hamstringStretch').length, 4);
          }
          if (routine < 3) {
            const cooldown = steps.filter(step => step.phase === 'Cooldown');
            const [first, second] = [['sideReach','rockBack'],['armSweep','chestStretch'],['ankleRock','standingHip']][routine];
            assert.deepEqual([...new Set(cooldown.map(step => step.key))], duration ? ['walk', first, second] : ['walk', first]);
            assert.equal(cooldown.reduce((sum, step) => sum + step.sec, 0), [60,90,90,150][duration]);
          }
        }
      }
    }
  }
}

async function verifySession(page) {
  await page.reload();
  await page.locator('[data-r="2"]').click();
  await page.locator('#ticket [data-act="start"]').click();
  await page.locator('#stagePause').click();
  const remaining = () => page.evaluate(() => session.pausedMs);
  const frozen = await remaining();
  await page.locator('#modifyCurrent').click();
  await page.locator('[data-variation="1"]').click();
  assert.equal(await remaining(), frozen);
  await page.getByRole('button', {name:'End session', exact:true}).click();
  await page.keyboard.press('Escape');
  assert.equal(await remaining(), frozen);
  await page.locator('#stagePause').click();
  assert.equal(await remaining(), null);

  const catchup = await page.evaluate(() => {
    const sounds = [];
    const play = bowls.play;
    bowls.play = cue => sounds.push(cue);
    clearInterval(session.interval);
    session.index = session.steps.findIndex(step => step.key === 'hinge');
    session.deadline = Date.now() + 21000;
    renderRun();
    session.deadline -= 1000;
    paint();
    paint();
    const side = document.getElementById('stageTarget').textContent;
    const before = session.index;
    session.deadline = Date.now() - 56000;
    tick(false);
    bowls.play = play;
    return {side, sounds, advanced:session.index - before};
  });
  assert.match(catchup.side, /right foot/i);
  assert.deepEqual(catchup.sounds, ['side']);
  assert.ok(catchup.advanced > 1);

  await page.evaluate(() => end());
  await page.locator('[data-r="3"]').click();
  await page.locator('#ticket [data-act="start"]').click();
  await page.locator('#stretchSetup').click();
  assert.equal(await remaining(), 30000);
  await page.locator('#stagePause').click();
  assert.equal(await remaining(), null);
  await page.evaluate(() => end());
}

async function main() {
  let workerRevision = 1;
  const server = createServer((req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    const name = path === '/' ? '/index.html' : path;
    try {
      const mime = {html:'text/html', js:'application/javascript', css:'text/css', webp:'image/webp'};
      res.setHeader('Content-Type', mime[name.split('.').at(-1)] || 'application/octet-stream');
      if (name === '/sw.js') {
        res.setHeader('Cache-Control', 'no-store');
        res.end(readFileSync('dist/sw.js', 'utf8') + '\n// Test deployment ' + workerRevision);
      } else {
        res.end(readFileSync('dist' + name));
      }
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const browser = await chromium.launch({executablePath: process.env.WORKOUT_CHROMIUM || undefined});
    try {
      const page = await browser.newPage({viewport:{width:390,height:844}});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('http://127.0.0.1:' + server.address().port);
      await verify(page);
      await page.evaluate(() => localStorage.setItem('layover:fullBodyPress', 'Kneeling tempo push-up'));
      await page.reload();
      assert.equal(await page.evaluate(() => chosen('push').title), 'Kneeling tempo push-up');
      const frozen = await page.evaluate(() => {
        const input = selection();
        const original = JSON.stringify(makePlan(input));
        r = 3; d = 3; choices.set('bridge', 1); floorFlow[0] = !floorFlow[0];
        return original === JSON.stringify(makePlan(input));
      });
      assert.ok(frozen, 'A plan snapshot must survive changes to the active selection');
      const identity = await page.evaluate(() => {
        r = 2; d = 0;
        exercises.hinge.title = 'Renamed exercise';
        exercises.hinge.target = 'Four to six on both sides';
        choices.set('bridge', 1);
        const steps = makePlan();
        const hinge = steps.find(step => step.key === 'hinge');
        return [exerciseSketches.has(hinge.id), hinge.splitSide, steps.find(step => step.key === 'bridge').splitSide];
      });
      assert.deepEqual(identity, [true, true, false]);
      await verifySession(page);
      // A release during an interval must wait until the session ends.
      await page.evaluate(() => navigator.serviceWorker.ready);
      await page.reload();
      await page.locator('#ticket [data-act="start"]').click();
      workerRevision++;
      await page.evaluate(async () => {
        const registration = await navigator.serviceWorker.ready;
        const changed = new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange', resolve, {once:true}));
        await registration.update();
        await changed;
      });
      assert.equal(await page.evaluate(() => updatePending && view === 'run'), true);
      await Promise.all([page.waitForEvent('load'), page.evaluate(() => end())]);

      const print = await page.evaluate(async () => {
        r=2;d=0;start();clearInterval(session.interval);
        // Skip the warm-up and first work interval; only the squat gets time.
        while(session.steps[session.index].id !== 'squat') {
          session.pausedMs=session.steps[session.index].sec*1000;
          nextInterval();
        }
        session.pausedMs=25000;
        nextInterval();
        while(view === 'run') {
          session.pausedMs=session.steps[session.index].sec*1000;
          nextInterval();
        }
        return document.getElementById('wallPrint').getAttribute('aria-label');
      });
      assert.match(print, /0:15 session time.*Pause squat, 0:15/);
      assert.doesNotMatch(print, /hip hinge/i);
      await page.locator('#printInk').click();
      const download=page.waitForEvent('download');
      await page.locator('#printSave').click();
      assert.equal((await download).suggestedFilename(), 'layover-ground-control.png');
      await page.locator('#stagePause').click();

      const cacheComplete = await page.evaluate(async () => {
        const resources = [...document.querySelectorAll('script[src],link[rel="stylesheet"]')]
          .map(el => el.src || el.href);
        for (const url of [...resources, ...exerciseSketchAssets]) {
          if (!(await caches.match(new URL(url, location.href)))) return false;
        }
        return true;
      });
      assert.ok(cacheComplete, 'All shell scripts, styles and exercise atlases must be cached');
      await page.context().setOffline(true);
      await page.reload();
      await page.locator('#ticket [data-act="start"]').click();
      await page.evaluate(() => document.getElementById('sketchAtlas').decode());
      for (const [width,height] of [[320,568], [844,390], [1280,800]]) {
        await page.setViewportSize({width,height});
        const pause = await page.locator('#stagePause').boundingBox();
        assert.ok(pause && pause.y >= 0 && pause.y + pause.height <= height + 1);
      }
      assert.deepEqual(errors, []);
      console.log('Workout checks passed');
    } finally { await browser.close(); }
  } finally { server.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
