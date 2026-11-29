function icon(name) { return '<svg class="icon" aria-hidden="true" focusable="false"><use href="#icon-' + name + '"></use></svg>'; }
const $=id=>document.getElementById(id);
const moves={
 push:["Tempo push-up","8–12 reps","Keep a straight line from heels to head. Lower for two counts, then press the floor away."],
 row:["Self-resisted row","6–8 each side","Reach one arm forward and hold its wrist with your other hand. Draw your elbow toward your ribs. Press harder with the other hand for more resistance. Switch halfway."],
 lungeDrive:["Reverse lunge to knee drive","4–6 each side","Step back into a lunge. Press through your front foot to stand and bring the back knee forward and up. Set it down and alternate sides."],
 climber:["Slow mountain climber","6–10 each side","Start in a high plank with hands under shoulders. Bring one knee toward your chest, step it back, then switch. Keep your hips level."],
 reverseCrunch:["Reverse crunch","8–12 reps","Lie on your back with bent knees above your hips. Curl your hips a little off the floor, then lower slowly. Keep the swing out of your legs."],
 squat:["Pause squat","10–15 reps","Sit down between your hips, pause briefly, and stand tall. Keep both feet planted."],
 plank:["Forearm plank","20–35 sec","Place elbows below shoulders, squeeze glutes and breathe steadily. Rest once your hips start to sag."],
 pike:["Pike push-up","6–10 reps","Lift hips into an inverted V. Bend elbows and lower your head slightly forward of your hands, then press up."],
 prone:["Prone W raise","10–15 reps","Lie face down with bent elbows in a W. Lift hands and elbows slightly, keeping your neck long. Pause, then lower."],
 overheadSweep:["Prone overhead sweep","6–10 reps","Lie face down, elbows bent in a W. Look at the floor, lift your hands slightly, then reach both arms forward. Draw your elbows back to the W."],
 side:["Side plank","15–20 sec per side","Stack your feet or stagger them. Lift hips with your elbow beneath your shoulder. Switch sides halfway."],
 reachThrough:["Side plank reach-through","3–5 each side","Start in a side plank on one forearm. Reach your top hand under your ribs, then turn your chest open and reach up. Switch sides at 0:20."],
 bridge:["Single-leg bridge","6–10 each side","Lie on your back, plant one heel, and lift the other foot. Raise your hips without twisting. Switch halfway."],
 hinge:["Single-leg hip hinge","6–8 each side","Soften the standing knee, send your hips back, and reach the free leg behind you. Keep your hips level."],
 bicycle:["Slow bicycle crunch","10–16 total · 5–8 per side","Lie on your back with knees lifted and fingertips light behind your head. Turn one shoulder toward the opposite knee as the other leg extends. Pause briefly, then switch. Count each side as one rep."],
 split:["Split squat","6–10 each side","Set a long staggered stance. Bend both knees, keep the front heel down, then stand. Switch halfway."],
 calf:["Single-leg calf raise","8–12 each side","Rise onto the ball of one foot with control, pause, then lower. Touch a wall for balance."],
 kneeTuck:["Seated knee tuck","8–12 reps","Sit with your hands just behind your hips. Lean back slightly and lift your feet. Extend both legs partway, then draw your knees back in."],
 swimmer:["Prone swimmer", "4–6 reps", "Lie face down and look at the floor. Hover your hands, sweep from overhead toward your back pockets, then return. Out and back counts as one."],
 plankLift:["Forearm plank leg lift", "4–6 each side", "From a forearm plank, lift one foot a few inches. Set it down quietly and switch. Keep your hips level."],
 halfSquat:["1½-rep squat", "5–8 reps", "Lower into a squat, rise halfway, lower again, then stand tall. That whole sequence is one rep."],
 walkout:["Hamstring bridge walkout", "3–5 reps", "Lift into a two-foot bridge. Walk your heels out in small steps, keeping your hips level. Walk them back to finish one rep."],
 march:["March and reach", "Easy, continuous movement", "March in place and sweep your arms overhead. Gradually lengthen each reach."],
 sweep:["Hinge, squat and sweep", "Easy, continuous movement", "Alternate an easy hip hinge and a shallow squat, sweeping your arms forward. Build range gradually."],
 walk:["Walk it out", "Easy breathing", "Walk slowly around the room. Let your breathing settle."],
 calfStretch:["Standing calf stretch", "30 sec each side", "Face a wall with your hands resting on it. Step the stretching leg back, point your toes forward and ease the heel down."],
 shoulderStretch:["Cross-body shoulder stretch", "30 sec each side", "Bring the stretching arm across your chest. Support it above the elbow with your other arm and let the shoulder drop."],
 sideReach:["Seated side reach", "30 sec each side", "Sit comfortably. Rest one hand beside you and reach the stretching arm overhead, leaning gently toward the planted hand."],
 figureFour:["Reclined figure four", "30 sec each side", "Lie on your back with knees bent. Cross the stretching ankle over the opposite thigh. If comfortable, draw that thigh toward you."],
 kneeChest:["Knee to chest", "30 sec each side", "Lie on your back with both knees bent. Draw the stretching knee gently toward your chest while the other foot rests on the floor."]
};
const stretches = ["calfStretch", "shoulderStretch", "sideReach", "figureFour", "kneeChest"];
const easierMoves = {
  push: ["Kneeling tempo push-up", moves.push[1], "Lower your knees. Keep a straight line from knees to head and take two counts to lower."],
  row: ["Lighter self-resisted row", moves.row[1], "Ease the pressure from your opposite hand as you draw your elbow back. Switch halfway."],
  lungeDrive: ["Reverse lunge with toe tap", moves.lungeDrive[1], "Step back and lunge. Stand and tap the back foot beside the front foot. Alternate sides."],
  climber: ["Wall mountain climber", moves.climber[1], "Place hands on a wall and step back into a slight lean. Bring one knee forward at a time."],
  reverseCrunch: ["Pelvic tilt", moves.reverseCrunch[1], "Plant both feet and keep your head down. Gently tip your pelvis to bring your low back toward the floor, then release."],
  squat: ["Shallow pause squat", moves.squat[1], "Lower only a short distance, pause, then stand tall with both feet planted."],
  plank: ["Kneeling forearm plank", moves.plank[1], "Place elbows under shoulders and rest both knees down. Keep shoulders, hips and knees in line."],
  pike: ["Shallow pike push-up", moves.pike[1], "Keep your hips high. Bend your elbows a little, then press back up from a depth you control."],
  prone: ["Grounded W squeeze", moves.prone[1], "Rest hands and elbows lightly on the floor in a W. Gently draw your shoulder blades together, then release."],
  overheadSweep: ["Short overhead sweep", moves.overheadSweep[1], "Start face down with arms in a W. Reach halfway forward, then draw your elbows back."],
  side: ["Bent-knee side plank", moves.side[1], "Bend and stack your knees. Lift your hips from the bottom knee and forearm. Switch sides halfway."],
  reachThrough: ["Bent-knee reach-through", moves.reachThrough[1], "Bend and stack your knees in a side plank. Reach under your ribs with the top hand, then open up. Switch at 0:20."],
  bridge: ["Two-foot bridge", "8–12 reps", "Plant both feet. Lift your hips together, pause briefly, then lower with control."],
  hinge: ["Kickstand hip hinge", moves.hinge[1], "Rest the back toes on the floor. Keep most of your weight on the front foot as you hinge. Switch halfway."],
  bicycle: ["Bicycle with heel taps", moves.bicycle[1], "Turn one shoulder toward the opposite knee. Tap the other heel near your hips and alternate. Count each tap."],
  split: ["Supported split squat", moves.split[1], "Use fingertips on a wall for balance. Keep a staggered stance and lower as far as comfortable. Switch halfway."],
  calf: ["Two-foot calf raise", "8–12 reps", "Rise onto the balls of both feet together. Pause and lower both heels. Each rise counts once."],
  kneeTuck: ["Single-leg seated tuck", "8–12 total", "Sit with hands behind your hips. Keep one foot down as you extend and draw in the other leg. Alternate and count each tuck."],
  walkout: ["Short bridge walkout", "3–5 reps", "Lift your hips. Walk each heel one small step out and one step back. Keep your hips level."],
  calfStretch: ["Short-stance calf stretch", moves.calfStretch[1], "Step the back foot closer to the wall. Keep that heel on the floor and ease forward."],
  shoulderStretch: ["Light cross-body stretch", moves.shoulderStretch[1], "Support the upper arm lightly. Bring it a shorter distance across your chest."],
  sideReach: ["Hands-on-hips side bend", moves.sideReach[1], "Sit comfortably. Rest the stretching arm on your hip and make a small bend toward the other side."],
  figureFour: ["Grounded figure four", moves.figureFour[1], "Cross the stretching ankle over the opposite thigh. Let the supporting foot stay on the floor."],
  kneeChest: ["Supported knee to chest", moves.kneeChest[1], "Hold behind the thigh. Gently bring the knee only partway toward your chest."],
  march: ["Low march", moves.march[1], "March with low steps and let your arms swing below shoulder height."],
  sweep: ["Shallow hinge and squat", moves.sweep[1], "Alternate a small hinge and a shallow squat. Let your hands travel only to thigh height."],
  walk: ["Standing weight shifts", moves.walk[1], "Stand comfortably. Shift your weight gently from foot to foot and let your breathing settle."],
};
const choices = new Map();
function variations(key) {
  switch (key) {
    case 'swimmer': return [moves.swimmer, moves.prone, easierMoves.prone];
    case 'plankLift': return [moves.plankLift, moves.plank, easierMoves.plank];
    case 'halfSquat': return [moves.halfSquat, moves.squat, easierMoves.squat];
    case 'walkout': return [moves.walkout, easierMoves.walkout, easierMoves.bridge];
    default: return [moves[key], easierMoves[key]];
  }
}
function chosen(key) {
  return variations(key)[choices.get(key) || 0];
}
const stretchRounds = [2, 3, 4, 6];
const stretchRoutine = {name:"Stretches", desc:"Cool down after a workout or settle in for bed.", art:"stretches"};
const options=[
 {name:"Full Body Transit",desc:"A balanced circuit from shoulders to soles.",art:"full-body",sets:[
   ["squat","push","row"],
   ["lungeDrive","push","row","climber"],
   ["squat","push","row","reachThrough"],
   ["split","push","row","plankLift","hinge","climber"]
 ]},
 {name:"Upper Deck",desc:"Push, pull, and build shoulder control.",art:"upper-body",sets:[
   ["push","row","swimmer"],
   ["push","row","pike","swimmer"],
   ["pike","row","push","overheadSweep"],
   ["push","row","pike","swimmer","bicycle","side"]
 ]},
 {name:"Ground Control",desc:"Single-leg strength and a steady core.",art:"legs-core",sets:[
   ["split","bridge","side"],
   ["lungeDrive","hinge","bridge","reverseCrunch"],
   ["split","bridge","halfSquat","reachThrough"],
   ["lungeDrive","hinge","walkout","reverseCrunch","calf","kneeTuck"]
 ]},
 stretchRoutine
];
const durations=[10,15,20,30], warm=[2,2,3,5], rounds=[2,3,4,4];
let d=1,r=0,plan=[],pos=0,deadline=0,paused=null,job=null,view="home";
const current=()=>options[r],list=()=>current().sets[d];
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
  const structure = routine === stretchRoutine ? stretches.length + ' stretches · ' + stretchRounds[d] + ' passes'
    : list().length + ' moves · ' + rounds[d] + ' rounds';
  $('sessionDetails').textContent = minutes + ' min · ' + structure;
}
function show(content) {
  $('dialogContent').innerHTML = '<button class="close" data-act="exit" aria-label="Close">' + icon('x') + '</button>' + content;
  $('dialogContent').querySelector('h2').id = 'dialogHeading';
  if (!$('modal').open) $('modal').showModal();
}
function moveRow(key, duration) {
  const [title, target] = chosen(key);
  return '<button class="row move-row" data-move="' + key + '"><span>' + title +
    '</span><small>' + (duration || target) + '</small>' + icon('chevron') + '</button>';
}
let editing = null;
function editMove(key) {
  if (!key || editing) return;
  const from = view;
  const running = from === 'run' && paused === null;
  if (running) paused = Math.max(0, deadline - Date.now());
  editing = {key, from, running};
  view = 'modify';
  const selected = choices.get(key) || 0;
  const buttons = variations(key).map(([title, target, cue], index) =>
    '<button class="variation" aria-pressed="' + (index === selected) + '" data-variation="' + index + '">' +
    '<span class="variation-name">' + title + '</span><span class="routine-check">' +
    (index === selected ? icon('check') : '') + '</span><small>' + target + '</small><span class="variation-cue">' + cue + '</span></button>'
  ).join('');
  show('<h2 class="adjust-title">' + (stretches.includes(key) ? 'Gentler option' : 'Modify move') + '</h2>' + buttons);
  $('modal').querySelector('[aria-pressed=true]').focus();
}
function closeEditor(index) {
  const {key, from, running} = editing;
  editing = null;
  if (index !== undefined) {
    if (index === 0) choices.delete(key);
    else choices.set(key, index);
  }
  if (from === 'preview') {
    preview();
    const button = $('modal').querySelector('[data-move="' + key + '"]');
    if (button.closest('details')) button.closest('details').open = true;
    button.focus();
    return;
  }
  $('modal').close();
  if (index !== undefined) plan = makePlan();
  if (running) {
    deadline = Date.now() + paused;
    paused = null;
  }
  view = 'run';
  renderRun();
  $(plan[pos].phase === 'Recovery' ? 'modifyNext' : 'modifyCurrent').focus();
}
function preview() {
  view = 'preview';
  const routine = current();
  const stretching = routine === stretchRoutine;
  const details = stretching ? stretchRounds[d] + ' passes' : 'Bodyweight';
  const heading = '<div class="brief-heading"><div><h2>' + routine.name + '</h2><p>' +
    durations[d] + ' minutes · ' + details + '</p></div><img class="brief-sketch" src="' +
    artPath(routine) + '" alt="" width="120" height="84"></div>';
  const startButton = '<button class="primary brief-start" data-act="start">' + icon('play') + ' Start session</button>';
  if (stretching) {
    show(heading + '<p>Move slowly into a comfortable stretch and breathe easily. Each 30-second interval includes time to change sides or get into position.</p>' +
      stretches.map(key => moveRow(key)).join('') + startButton);
    return;
  }
  show(heading + '<details class="warm-brief"><summary>Dynamic warm-up <small>' + warm[d] + ' min</small></summary>' + moveRow('march') + moveRow('sweep') + '</details>' + '<h3>' + rounds[d] + ' rounds</h3>' +
    '<p class="muted">40 seconds per move, then 20 seconds to recover. Finish your reps early and use the remaining time to rest.</p>' +
    list().map(key => moveRow(key)).join('') +
    moveRow('walk', (d === 0 ? 2 : 1) + ' min') + startButton);
}
function guide(){view="guide";show('<h2>Training on the road</h2><div class="bodycopy"><h3>Choose your focus</h3><p>Full Body Transit pairs a leg movement with a push and a pull. Alternate Upper Deck and Ground Control when you train on consecutive days. Choose Stretches for a gentle cooldown or an evening wind-down.</p><h3>Choose your effort</h3><p>Aim to finish strength sets with about two good reps left. Reps are targets. Slow the lowering phase, increase hand pressure on rows, or choose a harder variation as needed. Pause the timer for extra recovery.</p><h3>Warm up to the work</h3><p>Start easy and increase your range and pace gradually. For a longer warm-up, pause the clock and continue moving until ready.</p><p class="muted">These travel circuits apply general training principles. The exact timers and combinations are programming choices.</p><p><a target="_blank" rel="noopener" href="https://doi.org/10.1249/MSS.0000000000003897">ACSM resistance training position stand (2026)</a></p></div>')}
function makePlan() {
  const steps = [];
  function add(key, phase, sec, side) {
    const [title, target, cue] = chosen(key);
    steps.push({key, title, target:side || target, cue, phase, sec});
  }
  if (current() === stretchRoutine) {
    for (let pass = 1; pass <= stretchRounds[d]; pass++) {
      for (const key of stretches) {
        for (const side of ['Left side', 'Right side']) add(key, 'Stretch pass ' + pass + ' of ' + stretchRounds[d], 30, side);
      }
    }
    return steps;
  }
  for (let minute = 0; minute < warm[d]; minute++) {
    add('march', 'Dynamic warm-up', 30);
    add('sweep', 'Dynamic warm-up', 30);
  }
  for (let round = 1; round <= rounds[d]; round++) {
    for (const key of list()) {
      add(key, 'Round ' + round + ' of ' + rounds[d], 40);
      steps.push({title:'Recover', target:'20 seconds', cue:'Breathe easily.', phase:'Recovery', sec:20});
    }
  }
  add('walk', 'Cooldown', d === 0 ? 120 : 60);
  return steps;
}
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
let sessionTotal = 0;
let secondsAfter = 0;
let lastPaintedSecond = null;

function showTarget(target) {
  const element = $('stageTarget');
  const parts = target.match(/^(.*?)( each side| per side| · .+)$/);
  if (!parts) {
    element.textContent = target;
    return;
  }
  const detail = document.createElement('span');
  detail.className = 'target-detail';
  detail.textContent = parts[2];
  element.replaceChildren(parts[1], detail);
}
function start() {
  clearInterval(job);
  if ($('modal').open) $('modal').close();
  plan = makePlan();
  sessionTotal = plan.reduce((sum, step) => sum + step.sec, 0);
  pos = 0;
  paused = null;
  view = 'run';
  deadline = Date.now() + plan[0].sec * 1000;
  document.body.classList.add('in-session');
  const stage = $('sessionStage');
  stage.hidden = false;
  stage.classList.toggle('night', current() === stretchRoutine);
  stage.classList.remove('finished');
  $('stageSketch').src = artPath(current());
  $('finishSketch').src = artPath(current());
  $('stageRoutine').textContent = current().name;
  $('stagePause').dataset.act = 'pause';
  $('stageNextButton').hidden = false;
  renderRun();
  $('stageTitle').focus();
  job = setInterval(tick, 200);
}
function renderRun() {
  const step = plan[pos];
  const next = plan[pos + 1];
  const preparing = step.phase === 'Recovery' && next;
  $('sessionStage').classList.toggle('resting', Boolean(preparing));
  $('stagePhase').textContent = paused === null ? step.phase : 'Paused · ' + step.phase;
  $('stageTitle').textContent = preparing ? 'Rest' : step.title;
  showTarget(preparing ? '' : step.target);
  $('cueText').textContent = preparing ? 'Breathe easily until the timer ends.' : step.cue;
  $('modifyCurrent').hidden = Boolean(preparing);
  $('modifyCurrent').textContent = current() === stretchRoutine ? 'Gentler option' : 'Modify';
  $('modifyNext').hidden = !preparing;
  $('clockLabel').textContent = paused !== null ? 'Paused' : preparing ? 'Recovery remaining' : 'Interval remaining';
  $('stagePause').innerHTML = paused === null ? icon('pause') + ' Pause' : icon('play') + ' Resume';
  let nextName = next?.title;
  if (next?.phase === 'Recovery') nextName = 'Rest';
  if (next?.title === step.title) nextName = next.target;
  const nextLabel = next ? 'Up next · ' + nextName : 'Final interval';
  $('stageNext').textContent = nextLabel;
  $('stageNext').hidden = Boolean(preparing);
  if (preparing) {
    $('modifyNext').innerHTML = nextLabel + ' ' + icon('chevron');
    $('modifyNext').setAttribute('aria-label', 'Modify next move: ' + nextName);
  }
  $('stageNextButton').textContent = next ? 'Next' : 'Finish';
  $('stageAnnounce').textContent = [$('clockLabel').textContent, $('stagePhase').textContent, $('stageTitle').textContent, $('stageTarget').textContent].join('. ');
  // One notch per second; longer cooldowns use five-second divisions.
  const unit = step.sec > 60 ? 5 : 1;
  const count = step.sec / unit;
  const marks = Array.from({length: count}, (_, i) => {
    const x = (i + 0.5) * 300 / count;
    return 'M' + x + ' 14V' + (i * unit % 5 === 0 ? 0 : 7);
  });
  $('scaleMarks').setAttribute('d', marks.join(' '));
  secondsAfter = plan.slice(pos + 1).reduce((sum, part) => sum + part.sec, 0);
  lastPaintedSecond = null;
  paint();
}
function paint() {
  const seconds = Math.max(0, Math.ceil((paused ?? (deadline - Date.now())) / 1000));
  if (seconds === lastPaintedSecond) return;
  lastPaintedSecond = seconds;
  const left = seconds + secondsAfter;
  $('clock').textContent = fmt(seconds);
  $('scaleClip').setAttribute('width', 300 * seconds / plan[pos].sec);
  $('remaining').textContent = fmt(left) + ' left';
  $('fill').style.width = (100 * (1 - left / sessionTotal)) + '%';
}
function complete() {
  clearInterval(job);
  view = 'done';
  $('sessionStage').classList.add('finished');
  $('stagePhase').textContent = 'Session complete';
  $('stageTitle').textContent = 'Nicely done.';
  $('stageTarget').textContent = current().name;
  $('cueText').textContent = '';
  $('modifyCurrent').hidden = true;
  $('modifyNext').hidden = true;
  $('stageNext').textContent = '';
  $('remaining').textContent = 'End of routine';
  $('fill').style.width = '100%';
  $('stagePause').textContent = 'Choose another routine';
  $('stagePause').dataset.act = 'end';
  $('stageNextButton').hidden = true;
  $('stageAnnounce').textContent = 'Session complete';
  $('stagePause').focus();
}
function tick(){if(paused!==null||view!=='run')return;let old=pos;while(Date.now()>=deadline){if(++pos===plan.length){complete();return}deadline+=plan[pos].sec*1000}if(old!==pos)renderRun();else paint()}
function exitModal(){if(editing){closeEditor();return}if(view==='run'){if(paused===null)paused=Math.max(0,deadline-Date.now());view='confirm';show('<h2>End this session?</h2><p>You can resume from this interval.</p><div class="runneractions"><button class="primary" data-act="resume">Resume session</button><button class="secondary" data-act="end">End session</button></div>');return}if(view==='confirm'){resume();return}end()}
function end(){
 const wasSession = !$('sessionStage').hidden;
 if (wasSession) choices.clear();
 clearInterval(job);
 view = 'home';
  if (updatePending) {
    reloadPlanner();
    return;
  }
 if ($('modal').open) $('modal').close();
 $('sessionStage').hidden = true;
 document.body.classList.remove('in-session');
 if (wasSession) document.querySelector('#ticket [data-act="start"]').focus();
}
function resume(){if ($('modal').open) $('modal').close();deadline=Date.now()+paused;paused=null;view='run';renderRun()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if (b.dataset.move) { editMove(b.dataset.move); return; }
 if (b.dataset.variation !== undefined && editing) { closeEditor(Number(b.dataset.variation)); return; }
 if (b.dataset.act === 'modify') { editMove(plan[b.id === 'modifyNext' ? pos + 1 : pos].key); return; }
 if(b.dataset.d!==undefined){d=+b.dataset.d;home();$('times').children[d].focus();return}if(b.dataset.r!==undefined){if(r!==+b.dataset.r) choices.clear();r=+b.dataset.r;home();$('cards').children[r].focus();return}const a=b.dataset.act;if(b.id==='guide')guide();if(b.id==='workouts')$('times').scrollIntoView({block:'center',behavior:'smooth'});if(a==='preview')preview();if(a==='start')start();if(a==='exit')exitModal();if(a==='resume')resume();if(a==='end')end();if(a==='pause'){if(paused===null){paused=Math.max(0,deadline-Date.now());renderRun()}else resume()}if(a==='next'){if(++pos===plan.length){complete();return}deadline=Date.now()+plan[pos].sec*1000;if(paused!==null)paused=plan[pos].sec*1000;renderRun()}});
document.addEventListener('keydown', e => {
 if (e.key === 'Escape' && !$('modal').open && !$('sessionStage').hidden) {
   e.preventDefault();
   exitModal();
 }
});
$('modal').addEventListener('cancel',e=>{e.preventDefault();exitModal()});

let updatePending = false;
function reloadPlanner() {
  history.replaceState({...history.state, layoverUpdate: {r, d, view: editing?.from || view, choices: Object.fromEntries(choices)}}, '');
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
    for (const [key, index] of Object.entries(restored.choices || {})) {
      if (Object.hasOwn(moves, key) && Number.isInteger(index) && variations(key)[index]) choices.set(key, index);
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
