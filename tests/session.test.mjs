import assert from 'node:assert/strict';
import test from 'node:test';
import { advance, begin, cueBetween, durations, modify, options, printEntries, variations } from '../packages/engine/session.ts';
import sketches from '../packages/content/exercise-sketches.js';

const ground = { routine: 2, duration: 0, floor: false, choices: {} };
test('all durations and variations finish on time with complete artwork', () => {
  for (const [routine, item] of options.entries()) {
    for (const [duration, minutes] of durations.entries()) {
      for (const floor of [true, false]) {
        const session = begin({ routine, duration, floor, choices: {} });
        const total = minutes * 60000;
        for (const {key} of session.steps) {
          if (!key) continue;
          for (const [index, id] of variations(key, item).entries()) {
            const alternative = modify(session, key, index);
            assert.ok(sketches.has(id), id);
            assert.ok(alternative.steps.some(step => step.id === id), id);
          }
        }
        const last = advance(session, total - 1);
        assert.equal(last.left, 1);
        const done = advance(last, 200);
        assert.equal(done.index, done.steps.length);
        assert.equal(done.elapsed, total);
        assert.equal(advance(done, 500), done);
      }
    }
  }
});
test('skip, restore and modification preserve earned time', () => {
  const session = advance(begin(ground), 90000);
  const first = advance(session, 6000);
  const restored = JSON.parse(JSON.stringify(first));
  const changed = modify(restored, 'hinge', 1);
  const next = advance(advance(changed, 3000), 0, true);
  assert.deepEqual(printEntries(next).map(e => [e.id,e.ms]), [['hinge',6000],['hinge-easy',3000]]);
  assert.equal(next.elapsed, 99000);
  assert.equal(next.left, 10000);
  assert.equal(first.left, 34000);
});
test('countdown, halfway and adjacent sides emit distinct cues without replay', () => {
  const session = advance(begin(ground), 90000);
  const cue = (s, ms) => cueBetween(advance(s,ms - 100), advance(s,ms));
  assert.equal(cue(session, 15000), 'count');
  assert.equal(cue(session, 15100), undefined);
  assert.equal(cue(session, 20000), 'side');
  assert.equal(cue(session, 40000), 'change');
  assert.equal(cueBetween(session,advance(session,41000)), undefined);
  assert.equal(cue(begin({...ground,routine:3}),30000),'side');
});
