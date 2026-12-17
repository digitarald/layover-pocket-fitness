const planner = createPlanner(exercises);
const {options, durations, stretchRoutine, standingStretches, rounds, stretchPasses, pressVariants, fmt, sideAt, actionLabel} = planner;
const selectedIndex = (key, input = selection()) => planner.selectedIndex(key, input);
const variations = (key, routine = current()) => planner.variations(key, routine);
const makePlan = (input = selection()) => planner.makePlan(input);
function icon(name) { return '<svg class="icon" aria-hidden="true" focusable="false"><use href="#icon-' + name + '"></use></svg>'; }
const $=id=>document.getElementById(id);
const choices = new Map();
let savedPress;
try { savedPress = localStorage.getItem('layover:fullBodyPress'); } catch {}
// Older installs stored the display name. Resolve the four shipped values once.
const legacyPress = {'Tempo push-up':'push', 'Inchworm + push-up':'inchworm', 'Kneeling tempo push-up':'push-easy', 'Inchworm without push-up':'inchworm-easy'};
savedPress = legacyPress[savedPress] || savedPress;
function selection() {
  return {routine:current(), duration:d, floor:floorFlow[r], choices:new Map(choices), press:savedPress};
}
function chosen(key) {
  return exercises[variations(key)[selectedIndex(key)]];
}
let d = 1, r = 0, view = 'home';
const session = {
  steps: [], index: 0, deadline: 0, pausedMs: null, interval: null, wasPaused: false,
  totalSeconds: 0, secondsAfter: 0, lastPaintedSecond: null
};
const current = () => options[r];
const rotationKey = routine => 'layover:warmup:' + routine.art;
const floorFlow = options.map(routine => {
  try {
    const saved = localStorage.getItem(rotationKey(routine));
    if (saved !== null) return saved === 'floor';
  } catch { /* Use the in-memory rotation when storage is unavailable. */ }
  return routine.art === 'upper-body';
});
function list() {
  return current().sets[d];
}
function artPath(routine) {
  return './art/' + routine.art + '.webp';
}

function home() {
  const minutes = durations[d];
  const routine = current();
  $('durationClock').textContent = minutes + ':00';
  // An already-open planner can still have the previous offline shell.
  const sketch = $('plannerSketch');
  const artwork = artPath(routine);
  if (sketch && sketch.getAttribute('src') !== artwork) {
    const changingRoutine = sketch.hasAttribute('src');
    sketch.src = artwork;
    if (changingRoutine && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sketch.animate?.([{opacity:.5, transform:'translateY(3px)'}, {opacity:1, transform:'none'}],
        {duration:180, easing:'ease-out'});
    }
  }
  if ($('routineDescription')) $('routineDescription').textContent = routine.desc;
  $('minuteScale').innerHTML = Array.from({length:30}, (_, i) =>
    '<i class="' + (i < minutes ? 'chosen ' : '') + ((i+1)%5 === 0 ? 'major' : '') + '"></i>'
  ).join('');
  $('times').innerHTML = durations.map((value, i) =>
    '<button aria-pressed="' + (i === d) + '" data-d="' + i + '">' + value + ' min</button>'
  ).join('');
  $('cards').innerHTML = options.map((option, i) =>
    '<button class="routine-row" data-r="' + i + '" aria-pressed="' + (i === r) + '">' +
    '<img src="' + artPath(option) + '" alt="" width="80" height="56"><span class="routine-copy"><strong>' +
    option.name + '</strong><small>' + option.desc + '</small></span>' +
    '<span class="routine-check" aria-hidden="true">' + (i === r ? icon('check') : '') + '</span></button>'
  ).join('');
  $('sessionName').textContent = routine.name;
  const structure = routine === stretchRoutine ? list().length + ' stretches · ' + stretchPasses + ' passes'
    : list().length + ' moves · ' + rounds + ' rounds';
  $('sessionDetails').textContent = minutes + ' min · ' + structure;
}
function show(content) {
  $('dialogContent').innerHTML = '<button class="close" data-act="exit" aria-label="Close">' + icon('x') + '</button>' + content;
  $('dialogContent').querySelector('h2').id = 'dialogHeading';
  if (!$('modal').open) $('modal').showModal();
}
function moveRow({key, id, title}, duration) {
  const {target} = exercises[id];
  return '<button class="row move-row" data-move="' + key + '"><span>' + title +
    '</span><small>' + (duration || target) + '</small>' + icon('chevron') + '</button>';
}
let editing = null;
function editMove(key, source) {
  if (!key || editing) return;
  const from = view;
  const running = from === 'run' && session.pausedMs === null;
  if (running) freezeClock();
  const briefRow = source ? Array.from($('modal').querySelectorAll('[data-move]')).indexOf(source) : -1;
  editing = {key, from, running, briefRow};
  view = 'modify';
  syncScreenLock();
  const selected = selectedIndex(key);
  const timedSlot = from === 'run' && session.steps[session.index].phase === 'Cooldown'
    ? fmt(session.steps[session.index].sec) : source?.querySelector('small')?.textContent;
  const buttons = variations(key).map((id, index) =>
    '<button class="variation" aria-pressed="' + (index === selected) + '" data-variation="' + index + '">' +
    '<span class="variation-name">' + exercises[id].title + '</span><span class="routine-check">' +
    (index === selected ? icon('check') : '') + '</span><small>' + (timedSlot?.includes(':') ? timedSlot : exercises[id].target) + '</small><span class="variation-cue">' + exercises[id].cue + '</span></button>'
  ).join('');
  show('<h2 class="adjust-title">' + (current() === stretchRoutine ? 'Gentler option' : 'Modify move') + '</h2>' + buttons);
  $('modal').querySelector('[aria-pressed=true]').focus();
}
function closeEditor(index) {
  const {key, from, running, briefRow} = editing;
  editing = null;
  if (index !== undefined) {
    if (key === 'push' && r === 0) {
      savedPress = pressVariants[index];
      try { localStorage.setItem('layover:fullBodyPress', savedPress); } catch {}
    } else if (index === 0) choices.delete(key);
    else choices.set(key, index);
  }
  if (from === 'preview') {
    preview();
    const button = $('modal').querySelectorAll('[data-move]')[briefRow];
    if (button.closest('details')) button.closest('details').open = true;
    button.focus();
    return;
  }
  $('modal').close();
  if (index !== undefined) {
    recordInterval(session.pausedMs);
    session.steps = makePlan();
  }
  if (running) {
    session.deadline = Date.now() + session.pausedMs;
    session.pausedMs = null;
  }
  view = 'run';
  renderRun();
  $(session.steps[session.index].key ? 'modifyCurrent' : 'modifyNext').focus();
}
function preview() {
  view = 'preview';
  const routine = current();
  const stretching = routine === stretchRoutine;
  const details = stretching ? stretchPasses + ' passes' : 'Bodyweight';
  const heading = '<div class="brief-heading"><div><h2>' + routine.name + '</h2><p>' +
    durations[d] + ' minutes · ' + details + '</p></div><img class="brief-sketch" src="' +
    artPath(routine) + '" alt="" width="120" height="84"></div>';
  const steps = makePlan();
  const timedRow = step => moveRow(step, (step.namedSide ? step.namedSide + ' · ' : '') + fmt(step.sec));
  const startButton = '<button class="primary brief-start" data-act="start">' + icon('play') + ' Start session</button>';
  if (stretching) {
    const unique = new Map(steps.map(step => [step.key, step]));
    const groups = [true, false].map(standing =>
      [...unique.values()].filter(step => standingStretches.has(step.key) === standing));
    show(heading + '<p>Move gently and breathe easily. Complete each group twice. Tap Set up on any hold for unhurried positioning, then resume for the full interval.</p>' +
      groups.map((block, i) => '<h3>' + (i ? 'Floor' : 'Standing') + ' · 2 passes</h3>' + block.map(step => moveRow(step)).join('')).join('') + startButton);
    return;
  }
  const warm = steps.filter(step => step.phase === 'Dynamic warm-up');
  const firstRound = steps.filter(step => step.phase === 'Round 1 of ' + rounds);
  const cool = steps.filter(step => step.phase === 'Cooldown');
  show(heading + '<details class="warm-brief"><summary>' + (floorFlow[r] ? 'Floor warm-up' : 'Standing warm-up') + ' <small>' + fmt(warm.reduce((sum, step) => sum + step.sec, 0)) + '</small></summary>' + warm.map(timedRow).join('') + '</details>' + '<h3>' + rounds + ' rounds</h3>' +
    '<p class="muted">Work for up to 40 seconds per move. Take 10 seconds to set up for the second move. Use the 30-second break to recover and set up the next pair. Pause for more time whenever you need it.</p>' +
    firstRound.map((step, index) => (index % 2 === 0 ? '<h4 class="pair-heading">Pair ' + (index / 2 + 1) + '</h4>' : '') + moveRow(step)).join('') +
    '<h3>Cooldown</h3>' + cool.map(timedRow).join('') + startButton);
}
const zoomPreference = 'layover:touchZoom';
let touchZoom = false;
try { touchZoom = localStorage.getItem(zoomPreference) === 'on'; } catch { /* Storage is optional. */ }
function applyTouchZoom() {
  document.documentElement.classList.toggle('fixed-touch-scale', !touchZoom);
  document.querySelector('meta[name="viewport"]').content = 'width=device-width,initial-scale=1,viewport-fit=cover' +
    (touchZoom ? '' : ',maximum-scale=1,user-scalable=no');
}
applyTouchZoom();
document.addEventListener('change', event => {
  if (event.target.id !== 'allowTouchZoom') return;
  touchZoom = event.target.checked;
  applyTouchZoom();
  try { localStorage.setItem(zoomPreference, touchZoom ? 'on' : 'off'); } catch { /* Keep the setting for this visit. */ }
});

function deviceSettings() {
  return '<h3>On this device</h3><label class="zoom-setting"><input type="checkbox" id="allowTouchZoom"' +
    (touchZoom ? ' checked' : '') + '> Allow touch zoom</label>' +
    '<p>Five soft bowl taps count down to a change. Two notes mark a side switch. One lower note marks a new interval. Use the speaker in the workout header to mute.</p>' +
    '<p>Use your browser’s install or Add to Home Screen action to open Layover as an app.</p>' +
    '<p id="offlineStatus" role="status">' + (navigator.serviceWorker?.controller ?
      'Ready for offline workouts.' : 'Open online once to prepare offline workouts.') + '</p>';
}
function guide(){view="guide";show('<h2>Training on the road</h2><div class="bodycopy"><h3>Choose your focus</h3><p>Full Body Transit pairs a leg movement with a push and a pull. Alternate Upper Deck and Ground Control when you train on consecutive days. Choose Stretches for a gentle cooldown or an evening wind-down.</p><h3>Choose your effort</h3><p>Aim to finish strength sets with about two good reps left. Reps are targets. Slow the lowering phase, increase hand pressure on rows, or choose a harder variation as needed. Pause the timer for extra recovery.</p><h3>Recovery between moves</h3><p>These circuits group exercises so one area can recover while another works. Use the short countdown to get into position and the longer break to catch your breath. Alternating exercises saves time but can feel harder. Give yourself more rest when the next move uses the same muscles or your reps are getting harder to control. Use Pause to extend a break or Next to move on early.</p><p><a target="_blank" rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/39903375/">Review of paired sets</a> · <a target="_blank" rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/39205815/">Review of rest between sets</a></p><h3>Warm up to the work</h3><p>Each strength routine alternates standing and floor warm-ups when you start another session. Open the warm-up in View routine to see today’s sequence.</p><p>Start easy and increase your range and pace gradually. For a longer warm-up, pause the clock and continue moving until ready.</p><p class="muted">These travel circuits apply general training principles. The exact timers and combinations are programming choices.</p><p><a target="_blank" rel="noopener" href="https://doi.org/10.1249/MSS.0000000000003897">ACSM resistance training position stand (2026)</a></p>' + deviceSettings() + '</div>')}
function showTarget(step) {
  const target = step.target || '';
  const titleTarget = $('stageTarget');
  const dose = $('stageDose');
  const showDose = /^\d/.test(target);
  titleTarget.hidden = !target || showDose;
  titleTarget.textContent = titleTarget.hidden ? '' : target;
  dose.hidden = !showDose;
  dose.textContent = showDose ? target : '';
  if (!showDose) return;
  const [main, suffix] = target.split(/ · | (?=(?:each|per) side$)/);
  const count = /^\d+[–-]\d+$/.test(main) ? main + ' reps' : main;
  dose.textContent = count;
  if (suffix && !step.splitSide) {
    const detail = document.createElement('span');
    detail.className = 'target-detail';
    detail.textContent = suffix;
    dose.append(' ', detail);
  }
}
function showSide(step, label) {
  const target = $('stageTarget');
  const left = label.startsWith('Left');
  const arrow = icon(left ? 'arrow-left' : 'arrow-right');
  target.innerHTML = '<span class="active-side">' + (left ? arrow : '') + actionLabel(step, label) + (left ? '' : arrow) + '</span>';
  target.hidden = false;
}
function refreshSoundButton() {
  const button = $('soundToggle');
  button.innerHTML = icon(bowls.enabled ? 'volume' : 'volume-off');
  button.setAttribute('aria-pressed', String(bowls.enabled));
  button.title = bowls.enabled ? 'Mute bowl sounds' : 'Enable bowl sounds';
}
let guideMode = 'sketch';
try {
  if (localStorage.getItem('layover:guide') === 'description') guideMode = 'description';
} catch { /* Keep the selection for this visit. */ }
const failedAtlases = new Set();
function renderGuide(step) {
  const tile = exerciseSketches.get(step.id);
  const art = $('sketchAtlas');
  const frame = $('moveSketch');
  const hasSketch = Boolean(tile && !failedAtlases.has(tile.atlas));
  const showSketch = hasSketch && guideMode === 'sketch';
  const toggle = $('guideToggle');
  toggle.hidden = !hasSketch;
  if (hasSketch) {
    toggle.title = showSketch ? 'Show description' : 'Show sketch';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.innerHTML = icon(showSketch ? 'info' : 'image');
  }
  $('sessionStage').classList.toggle('has-sketch', hasSketch);
  $('stageCue').hidden = showSketch;
  frame.hidden = !showSketch;
  if (!hasSketch) return;
  const [left, top, width, height] = tile.crop;
  frame.style.setProperty('--art-ratio', width / height);
  frame.style.setProperty('--tile-x', (-100 * left / width) + '%');
  frame.style.setProperty('--tile-y', (-100 * top / height) + '%');
  const [sheetWidth, sheetHeight] = exerciseSketchSize;
  art.style.width = (100 * sheetWidth / width) + '%';
  art.style.height = (100 * sheetHeight / height) + '%';
  art.alt = step.cue;
  if (art.getAttribute('src') !== tile.atlas) {
    art.classList.add('loading-sketch');
    art.src = tile.atlas;
  }
}
$('sketchAtlas').addEventListener('load', event => event.currentTarget.classList.remove('loading-sketch'));
$('sketchAtlas').addEventListener('error', () => {
  failedAtlases.add($('sketchAtlas').getAttribute('src'));
  if (view === 'run') renderGuide(session.steps[session.index]);
});
let screenLock = null;
let requestingLock = false;
function needsScreenLock() {
  return view === 'run' && session.pausedMs === null && document.visibilityState === 'visible';
}
async function syncScreenLock() {
  if (!navigator.wakeLock) return;
  if (!needsScreenLock()) {
    const previous = screenLock;
    screenLock = null;
    if (previous) await previous.release().catch(() => {});
    return;
  }
  if (requestingLock || (screenLock && !screenLock.released)) return;
  requestingLock = true;
  try {
    const lock = await navigator.wakeLock.request('screen');
    if (needsScreenLock()) screenLock = lock;
    else await lock.release();
  } catch { /* The timer also works when the device declines a wake lock. */ }
  finally { requestingLock = false; }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') { session.lastPaintedSecond = null; tick(false); }
  syncScreenLock();
});

function start() {
  bowls.unlock();
  refreshSoundButton();
  clearInterval(session.interval);
  if ($('modal').open) $('modal').close();
  session.steps = makePlan();
  session.printLog = new Map();
  session.elapsedMs = 0;
  session.recordedMs = 0;
  if (current() !== stretchRoutine) {
    try { localStorage.setItem(rotationKey(current()), floorFlow[r] ? 'standing' : 'floor'); }
    catch { /* The next session still rotates in memory. */ }
  }
  session.totalSeconds = session.steps.reduce((sum, step) => sum + step.sec, 0);
  session.index = 0;
  session.pausedMs = null;
  view = 'run';
  session.deadline = Date.now() + session.steps[0].sec * 1000;
  document.body.classList.add('in-session');
  const stage = $('sessionStage');
  stage.hidden = false;
  stage.classList.toggle('night', current() === stretchRoutine);
  stage.classList.remove('finished');
  $('stageSketch').src = artPath(current());
  $('printPanel').hidden = true;
  $('stageRoutine').textContent = current().name;
  $('stagePause').dataset.act = 'pause';
  $('stageNextButton').hidden = false;
  renderRun();
  $('stageTitle').focus();
  session.interval = setInterval(tick, 200);
}
function renderRun() {
  syncScreenLock();
  const step = session.steps[session.index];
  const next = session.steps[session.index + 1];
  const preparing = !step.key && next;
  $('sessionStage').classList.toggle('resting', Boolean(preparing));
  $('stagePhase').textContent = session.pausedMs === null ? step.phase : 'Paused · ' + step.phase;
  $('stageTitle').textContent = step.title;
  showTarget(step);
  $('cueText').textContent = step.cue;
  renderGuide(step);
  $('effortCue').hidden = !step.phase.startsWith('Round ');
  $('stretchSetup').hidden = current() !== stretchRoutine || session.pausedMs !== null;
  $('modifyCurrent').hidden = Boolean(preparing);
  const modify = $('modifyCurrent');
  modify.title = current() === stretchRoutine ? 'Gentler option' : 'Modify exercise';
  modify.setAttribute('aria-label', modify.title);
  $('modifyNext').hidden = !preparing;
  $('clockLabel').textContent = session.pausedMs !== null ? 'Paused' : preparing ? step.phase + ' remaining' : 'Interval remaining';
  $('stagePause').innerHTML = session.pausedMs === null ? icon('pause') + (preparing ? ' More time' : ' Pause') : icon('play') + ' Resume';
  let nextName = next?.title;
  if (next?.title === step.title) nextName = next.target;
  const nextLabel = next ? 'Up next · ' + nextName : 'Final interval';
  $('stageNext').textContent = nextLabel;
  $('stageNext').hidden = Boolean(preparing);
  if (preparing) {
    $('modifyNext').innerHTML = nextLabel + ' ' + icon('chevron');
    $('modifyNext').setAttribute('aria-label', 'Modify next move: ' + nextName);
  }
  $('stageNextButton').textContent = next ? 'Next' : 'Finish';
  $('stageAnnounce').textContent = [$('clockLabel').textContent, $('stagePhase').textContent, $('stageTitle').textContent, $('stageTarget').textContent, $('stageDose').textContent].filter(Boolean).join('. ');
  // One notch per second; longer cooldowns use five-second divisions.
  const unit = step.sec > 60 ? 5 : 1;
  const count = step.sec / unit;
  const marks = Array.from({length: count}, (_, i) => {
    const x = (i + 0.5) * 300 / count;
    return 'M' + x + ' 14V' + (i * unit % 5 === 0 ? 0 : 7);
  });
  $('scaleMarks').setAttribute('d', marks.join(' '));
  session.secondsAfter = session.steps.slice(session.index + 1).reduce((sum, part) => sum + part.sec, 0);
  session.lastPaintedSecond = null;
  paint();
}
function paint() {
  const seconds = Math.max(0, Math.ceil((session.pausedMs ?? (session.deadline - Date.now())) / 1000));
  if (seconds === session.lastPaintedSecond) return;
  const step = session.steps[session.index];
  const previous = session.lastPaintedSecond;
  session.lastPaintedSecond = seconds;
  const side = sideAt(step, seconds);
  const changedSide = side && previous !== null && side !== sideAt(step, previous);
  if (side && (previous === null || changedSide)) {
    showSide(step, side);
    $('stageAnnounce').textContent = [session.pausedMs === null ? step.phase : 'Paused', step.title, actionLabel(step, side), step.splitSide ? step.target : ''].filter(Boolean).join('. ');
  }
  if (session.pausedMs === null && previous === seconds + 1) {
    const untilSwitch = step.splitSide && seconds > step.sec / 2 ? seconds - step.sec / 2 : seconds;
    if (changedSide) bowls.play('side');
    else if (untilSwitch > 0 && untilSwitch <= 5) bowls.play('count');
  }
  const left = seconds + session.secondsAfter;
  $('clock').textContent = fmt(seconds);
  $('scaleClip').setAttribute('width', 300 * seconds / session.steps[session.index].sec);
  $('remaining').textContent = fmt(left) + ' left';
  $('fill').style.width = (100 * (1 - left / session.totalSeconds)) + '%';
}
// Credit elapsed timer time to the variation that was actually on screen.
function recordInterval(remainingMs) {
  const step = session.steps[session.index];
  const elapsed = Math.max(0, Math.min(step.sec * 1000, step.sec * 1000 - remainingMs));
  const delta = Math.max(0, elapsed - session.recordedMs);
  session.recordedMs = elapsed;
  session.elapsedMs += delta;
  if (step.id && delta) {
    const entry = session.printLog.get(step.id) || {id:step.id, title:step.title, ms:0, main:false};
    entry.ms += delta;
    entry.main ||= step.phase.startsWith('Round ') || step.phase.startsWith('Stretch pass');
    session.printLog.set(step.id, entry);
  }
}
function complete() {
  clearInterval(session.interval);
  view = 'done';
  syncScreenLock();
  $('sessionStage').classList.add('finished');
  $('stagePhase').textContent = 'Session complete';
  $('stageTitle').textContent = 'Nicely done.';
  showTarget({target: current().name});
  $('cueText').textContent = '';
  renderGuide({});
  $('stretchSetup').hidden = true;
  $('effortCue').hidden = true;
  $('modifyCurrent').hidden = true;
  $('modifyNext').hidden = true;
  $('stageNext').textContent = '';
  $('remaining').textContent = 'End of routine';
  $('fill').style.width = '100%';
  $('stagePause').textContent = 'Choose another routine';
  $('stagePause').dataset.act = 'end';
  $('stageNextButton').hidden = true;
  $('stageAnnounce').textContent = 'Session complete';
  $('printPanel').hidden = false;
  const logged = [...session.printLog.values()].filter(entry => entry.ms >= 1000);
  const mainMoves = logged.filter(entry => entry.main);
  wallPrint(current().name, session.elapsedMs, mainMoves.length ? mainMoves : logged, current() === stretchRoutine);
  $('printHeading').focus();
}
function tick(allowSound = true) {
  if (session.pausedMs !== null || view !== 'run') return;
  const now = Date.now();
  const old = session.index;
  const onTime = allowSound && now - session.deadline < 800;
  while (now >= session.deadline) {
    recordInterval(0);
    session.recordedMs = 0;
    if (++session.index === session.steps.length) {
      if (onTime && session.index === old + 1) bowls.play('change');
      complete();
      return;
    }
    session.deadline += session.steps[session.index].sec * 1000;
  }
  if (old === session.index) {
    paint();
    return;
  }
  if (onTime && session.index === old + 1) {
    const from = session.steps[old], to = session.steps[session.index];
    bowls.play(from.key === to.key && from.namedSide && to.namedSide && from.namedSide !== to.namedSide ? 'side' : 'change');
  }
  renderRun();
}
function freezeClock() {
  if (session.pausedMs === null) session.pausedMs = Math.max(0, session.deadline - Date.now());
}
function exitModal() {
  if (editing) return closeEditor();
  if (view === 'confirm') {
    if (session.wasPaused) {
      $('modal').close();
      view = 'run';
      renderRun();
      return;
    }
    return resume();
  }
  if (view !== 'run') return end();
  session.wasPaused = session.pausedMs !== null;
  freezeClock();
  view = 'confirm';
  syncScreenLock();
  show('<h2>End this session?</h2><p>You can resume from this interval.</p><div class="runneractions"><button class="primary" data-act="resume">Resume session</button><button class="secondary" data-act="end">End session</button></div>');
}
function end(){
 const wasSession = !$('sessionStage').hidden;
 if (wasSession) {
   choices.clear();
   if (current() !== stretchRoutine) floorFlow[r] = !floorFlow[r];
 }
 clearInterval(session.interval);
 view = 'home';
 syncScreenLock();
  if (updatePending) {
    reloadPlanner();
    return;
  }
 if ($('modal').open) $('modal').close();
 $('sessionStage').hidden = true;
 document.body.classList.remove('in-session');
 if (wasSession) document.querySelector('#ticket [data-act="start"]').focus();
}
function resume() {
  bowls.unlock();
  if ($('modal').open) $('modal').close();
  session.deadline = Date.now() + session.pausedMs;
  session.pausedMs = null;
  view = 'run';
  renderRun();
}
function togglePause() {
  if (session.pausedMs !== null) return resume();
  freezeClock();
  renderRun();
}
function nextInterval() {
  recordInterval(session.pausedMs ?? (session.deadline - Date.now()));
  session.recordedMs = 0;
  session.index++;
  if (session.index === session.steps.length) return complete();
  const duration = session.steps[session.index].sec * 1000;
  session.deadline = Date.now() + duration;
  if (session.pausedMs !== null) session.pausedMs = duration;
  renderRun();
}
const actions = {preview, start, exit:exitModal, resume, end, pause:togglePause, next:nextInterval};
document.addEventListener('click', event => {
 const b = event.target.closest('button');
 if (!b) return;
 if (b.id === 'guideToggle') {
   guideMode = guideMode === 'sketch' ? 'description' : 'sketch';
   try { localStorage.setItem('layover:guide', guideMode); } catch {}
   renderGuide(session.steps[session.index]);
   return;
 }
 if (b.id === 'stretchSetup') {
   recordInterval(session.pausedMs ?? (session.deadline - Date.now()));
   session.recordedMs = 0;
   session.pausedMs = session.steps[session.index].sec * 1000;
   renderRun();
   $('stagePause').focus();
   return;
 }
 if (b.id === 'soundToggle') { bowls.toggle(); refreshSoundButton(); return; }
 if (b.dataset.move) { editMove(b.dataset.move, b); return; }
 if (b.dataset.variation !== undefined && editing) { closeEditor(Number(b.dataset.variation)); return; }
 if (b.dataset.act === 'modify') { editMove(session.steps[b.id === 'modifyNext' ? session.index + 1 : session.index].key); return; }
 if (b.dataset.d !== undefined) {
   d = Number(b.dataset.d);
   home();
   $('times').children[d].focus();
   return;
 }
 if (b.dataset.r !== undefined) {
   const routine = Number(b.dataset.r);
   if (r !== routine) choices.clear();
   r = routine;
   home();
   $('cards').children[r].focus();
   return;
 }
 if (b.id === 'guide') return guide();
 if (b.id === 'workouts') return $('times').scrollIntoView({block:'center', behavior:'smooth'});
 if (Object.hasOwn(actions, b.dataset.act)) actions[b.dataset.act]();
});
document.addEventListener('keydown', e => {
 if (e.key === 'Escape' && !$('modal').open && !$('sessionStage').hidden) {
   e.preventDefault();
   exitModal();
 }
});
$('modal').addEventListener('cancel',e=>{e.preventDefault();exitModal()});

let updatePending = false;
function reloadPlanner() {
  history.replaceState({...history.state, layoverUpdate: {r, d, floor: floorFlow[r], view: editing?.from || view, choices: Object.fromEntries(choices)}}, '');
  location.reload();
}

// A release can arrive while comparing routines or reading a session brief.
const restored = history.state?.layoverUpdate;
if (restored) {
  const {layoverUpdate, ...rest} = history.state;
  history.replaceState(rest, '');
  if (options[restored.r] && durations[restored.d]) {
    r = restored.r;
    d = restored.d;
    if (typeof restored.floor === 'boolean') floorFlow[r] = restored.floor;
    for (const [key, index] of Object.entries(restored.choices || {})) {
      if (Object.hasOwn(exercises, key) && Number.isInteger(index) && variations(key)[index]) choices.set(key, index);
    }
  }
}
home();
if (restored?.view === 'preview') preview();
if (restored?.view === 'guide') guide();

if ('serviceWorker' in navigator) {
  const workers = navigator.serviceWorker;
  let controller = workers.controller;
  workers.addEventListener('controllerchange', () => {
    if (workers.controller && $('offlineStatus')) $('offlineStatus').textContent = 'Ready for offline workouts.';
    const previous = controller;
    controller = workers.controller;
    if (!previous || !controller || controller === previous || updatePending) return;
    updatePending = true;
    if ($('sessionStage').hidden) reloadPlanner();
  });

  workers.register('./sw.js', {updateViaCache: 'none'}).then(registration => {
    const checkForUpdate = () => {
      if (document.visibilityState === 'visible' && navigator.onLine) {
        registration.update().catch(() => {}); // Retry when the app is next online or foregrounded.
      }
    };
    if (controller) checkForUpdate();
    document.addEventListener('visibilitychange', checkForUpdate);
    window.addEventListener('online', checkForUpdate);
  }).catch(error => {
    console.warn('Offline setup could not finish.', error);
  });
}
