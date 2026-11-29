function icon(name) { return '<svg class="icon" aria-hidden="true" focusable="false"><use href="#icon-' + name + '"></use></svg>'; }
const $=id=>document.getElementById(id);
const moves={
 push:["Tempo push-up","8–12 reps","Keep a straight line from heels to head. Lower for two counts, then press the floor away. Use your knees to reduce the load."],
 row:["Self-resisted row","6–8 each side","Reach one arm forward and hold its wrist with your other hand. Draw your elbow toward your ribs against steady hand pressure. Switch halfway."],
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
 kneeTuck:["Seated knee tuck","8–12 reps","Sit with your hands just behind your hips. Lean back slightly and lift your feet. Extend both legs partway, then draw your knees back in."]
};
const stretches = [
 {name:"Standing calf stretch", cue:"Face a wall with your hands resting on it. Step the stretching leg back, point your toes forward and ease the heel down."},
 {name:"Cross-body shoulder stretch", cue:"Bring the stretching arm across your chest. Support it above the elbow with your other arm and let the shoulder drop."},
 {name:"Seated side reach", cue:"Sit comfortably. Rest one hand beside you and reach the stretching arm overhead, leaning gently toward the planted hand."},
 {name:"Reclined figure four", cue:"Lie on your back with knees bent. Cross the stretching ankle over the opposite thigh. If comfortable, draw that thigh toward you."},
 {name:"Knee to chest", cue:"Lie on your back with both knees bent. Draw the stretching knee gently toward your chest while the other foot rests on the floor."}
];
const stretchRounds = [2, 3, 4, 6];
const stretchRoutine = {name:"Stretches", desc:"Cool down after a workout or settle in for bed.", art:"stretches"};
const options=[
 {name:"Full Body Transit",desc:"A balanced circuit from shoulders to soles.",art:"full-body",sets:[
   ["squat","push","row"],
   ["lungeDrive","push","row","climber"],
   ["squat","push","row","reachThrough"],
   ["split","push","row","plank","hinge","climber"]
 ]},
 {name:"Upper Deck",desc:"Push, pull, and build shoulder control.",art:"upper-body",sets:[
   ["push","row","prone"],
   ["push","row","pike","prone"],
   ["pike","row","push","overheadSweep"],
   ["push","row","pike","prone","bicycle","side"]
 ]},
 {name:"Ground Control",desc:"Single-leg strength and a steady core.",art:"legs-core",sets:[
   ["split","bridge","side"],
   ["lungeDrive","hinge","bridge","reverseCrunch"],
   ["split","bridge","squat","reachThrough"],
   ["lungeDrive","hinge","bridge","reverseCrunch","calf","kneeTuck"]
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
function row(a,b){return '<div class="row"><span>'+a+'</span><small>'+b+'</small></div>'}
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
      stretches.map(move => row(move.name, '30 sec each side')).join('') + startButton);
    return;
  }
  show(heading + row('Dynamic warm-up', warm[d] + ' min') + '<h3>' + rounds[d] + ' rounds</h3>' +
    '<p class="muted">40 seconds per move, then 20 seconds to recover. Finish your reps early and use the remaining time to rest.</p>' +
    list().map(k => row(moves[k][0], moves[k][1])).join('') +
    row('Easy cooldown', (d === 0 ? 2 : 1) + ' min') + startButton);
}
function guide(){view="guide";show('<h2>Training on the road</h2><div class="bodycopy"><h3>Choose your focus</h3><p>Full Body Transit pairs a leg movement with a push and a pull. Alternate Upper Deck and Ground Control when you train on consecutive days. Choose Stretches for a gentle cooldown or an evening wind-down.</p><h3>Choose your effort</h3><p>Aim to finish strength sets with about two good reps left. Reps are targets. Slow the lowering phase, increase hand pressure on rows, or choose a harder variation as needed. Pause the timer for extra recovery.</p><h3>Warm up to the work</h3><p>Start easy and increase your range and pace gradually. For a longer warm-up, pause the clock and continue moving until ready.</p><p class="muted">These travel circuits apply general training principles. The exact timers and combinations are programming choices.</p><p><a target="_blank" rel="noopener" href="https://doi.org/10.1249/MSS.0000000000003897">ACSM resistance training position stand (2026)</a></p></div>')}
function makePlan(){
 if (current() === stretchRoutine) {
   const intervals = [];
   for (let pass = 1; pass <= stretchRounds[d]; pass++) {
     for (const move of stretches) {
       for (const side of ['Left', 'Right']) {
         intervals.push({title:move.name, target:side + ' side', cue:move.cue, phase:'Stretch pass ' + pass + ' of ' + stretchRounds[d], sec:30});
       }
     }
   }
   return intervals;
 }
 const res=[];for(let m=0;m<warm[d];m++)for(const [title,cue] of [['March and reach','March in place and sweep your arms overhead. Gradually lengthen each reach.'],['Hinge, squat and sweep','Alternate an easy hip hinge and a shallow squat, sweeping your arms forward. Build range gradually.']])res.push({title,cue,phase:'Dynamic warm-up',target:'Easy, continuous movement',sec:30});
 for(let n=1;n<=rounds[d];n++)for(const k of list()){let [title,target,cue]=moves[k];res.push({title,target,cue,phase:'Round '+n+' of '+rounds[d],sec:40},{title:'Recover',target:'20 seconds',cue:'Breathe easily and get into position for the next movement.',phase:'Recovery',sec:20})}
 res.push({title:'Walk it out',target:'Easy breathing',cue:'Walk slowly around the room. Let your breathing settle.',phase:'Cooldown',sec:d===0?120:60});return res;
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
  $('stageCue').textContent = preparing ? 'Breathe easily until the timer ends.' : step.cue;
  $('clockLabel').textContent = paused !== null ? 'Paused' : preparing ? 'Recovery remaining' : 'Interval remaining';
  $('stagePause').innerHTML = paused === null ? icon('pause') + ' Pause' : icon('play') + ' Resume';
  let nextName = next?.title;
  if (next?.phase === 'Recovery') nextName = 'Rest';
  if (next?.title === step.title) nextName = next.target;
  $('stageNext').textContent = next ? 'Up next · ' + nextName : 'Final interval';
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
  $('stageCue').textContent = '';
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
function exitModal(){if(view==='run'){if(paused===null)paused=Math.max(0,deadline-Date.now());view='confirm';show('<h2>End this session?</h2><p>You can resume from this interval.</p><div class="runneractions"><button class="primary" data-act="resume">Resume session</button><button class="secondary" data-act="end">End session</button></div>');return}if(view==='confirm'){resume();return}end()}
function end(){
 const wasSession = !$('sessionStage').hidden;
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
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d!==undefined){d=+b.dataset.d;home();$('times').children[d].focus();return}if(b.dataset.r!==undefined){r=+b.dataset.r;home();$('cards').children[r].focus();return}const a=b.dataset.act;if(b.id==='guide')guide();if(b.id==='workouts')$('times').scrollIntoView({block:'center',behavior:'smooth'});if(a==='preview')preview();if(a==='start')start();if(a==='exit')exitModal();if(a==='resume')resume();if(a==='end')end();if(a==='pause'){if(paused===null){paused=Math.max(0,deadline-Date.now());renderRun()}else resume()}if(a==='next'){if(++pos===plan.length){complete();return}deadline=Date.now()+plan[pos].sec*1000;if(paused!==null)paused=plan[pos].sec*1000;renderRun()}});
document.addEventListener('keydown', e => {
 if (e.key === 'Escape' && !$('modal').open && !$('sessionStage').hidden) {
   e.preventDefault();
   exitModal();
 }
});
$('modal').addEventListener('cancel',e=>{e.preventDefault();exitModal()});

let updatePending = false;
function reloadPlanner() {
  history.replaceState({...history.state, layoverUpdate: {r, d, view}}, '');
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
