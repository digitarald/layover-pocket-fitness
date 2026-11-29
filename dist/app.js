function icon(name) { return '<svg class="icon" aria-hidden="true" focusable="false"><use href="#icon-' + name + '"></use></svg>'; }
const $=id=>document.getElementById(id);
const moves={
 inchworm:["Inchworm + push-up", "3–5 trips", "Bend your knees, place your hands down and walk them out to a plank. Do one push-up, walk your hands back and stand. That is one trip."],
 squatReach:["Squat and reach", "Easy pace", "Sit into a comfortable squat. As you stand, reach one arm up. Alternate arms."],
 lateralHug:["Lateral lunge to knee hug", "Alternate sides", "Step sideways into a shallow lunge. Return to standing and briefly draw that knee up, then switch sides."],
 warmWalk:["Easy inchworm", "Easy pace", "Bend your knees and walk your hands out to a plank. Walk back and stand. If you feel ready, add one easy push-up on the last trip."],
 walkTap:["Walkout and shoulder tap", "Easy pace", "Walk your hands out to a plank. Tap each shoulder once, walk back and stand. Move slowly."],
 lungeRotate:["World’s Greatest Stretch", "Move slowly", "Place the foot on the named side forward in a lunge, opposite hand down. Turn your chest toward the front knee and reach up. Lower your hand and repeat."],
 rotateRock:["Lunge rotation and rock-back", "Move slowly", "Lunge with the named foot forward. Plant the opposite hand, turn toward the front knee and reach up. Lower your hand and back knee, then shift your hips back. Return and repeat."],
 armSweep:["Arm circles and chest opener", "Easy pace", "Circle your arms gently. Open them wide, then bring them forward as if hugging yourself. Repeat."],

 push:["Tempo push-up","8–12 reps","Keep a straight line from heels to head. Lower for two counts, then press the floor away."],
 row:["Self-resisted row","4–6 each side","Stand or kneel tall. Reach one arm forward and hold its wrist with the other hand. Draw your elbow toward your ribs. Return slowly to full reach. Use the same pressure each rep. Add pressure next round if six smooth reps feel easy. Switch halfway."],
 rowHold:["Self-resisted row hold","15–20 sec per side","Hold the working wrist with your other hand. Draw the working elbow beside your ribs. Keep it there as the opposite hand steadily presses forward. Breathe, ease off, then switch."],
 lungeDrive:["Reverse lunge to knee drive","4–6 each side","Step back into a lunge. Press through your front foot to stand and bring the back knee forward and up. Balance for a beat, then set it down and alternate."],
 climber:["Slow mountain climber","6–10 each side","Start in a high plank with hands under shoulders. Bring one knee toward your chest, step it back, then switch. Keep your hips level."],
 reverseCrunch:["Reverse crunch","8–12 reps","Lie on your back with bent knees above your hips. Curl your hips a little off the floor, then lower slowly. Keep the swing out of your legs."],
 squat:["Pause squat","10–15 reps","Sit down between your hips, pause briefly, and stand tall. Keep both feet planted."],
 plank:["Forearm plank","20–35 sec","Place elbows below shoulders, squeeze glutes and breathe steadily. Rest once your hips start to sag."],
 pike:["Pike push-up","6–10 reps","Lift hips into an inverted V. Bend elbows and lower your head slightly forward of your hands, then press up."],
 prone:["Prone W raise","10–15 reps","Lie face down with bent elbows in a W. Lift hands and elbows slightly, keeping your neck long. Pause, then lower."],
 overheadSweep:["Prone overhead sweep","6–10 reps","Lie face down, elbows bent in a W. Look at the floor, lift your hands slightly, then reach both arms forward. Draw your elbows back to the W."],
 side:["Side plank","15–20 sec per side","Stack your feet or stagger them. Lift hips with your elbow beneath your shoulder. Switch sides halfway."],
 reachThrough:["Side plank reach-through","3–5 each side","Start in a side plank on one forearm. Reach your top hand under your ribs, then turn your chest open and reach up. Switch sides at 0:20."],
 bridge:["Single-leg bridge","4–6 each side","Lie on your back, plant one heel, and lift the other foot. Raise your hips without twisting. Switch halfway."],
 hinge:["Single-leg hip hinge","4–6 each side","Soften the standing knee, send your hips back, and reach the free leg behind you. Keep hips level. Switch sides halfway."],
 bicycle:["Slow bicycle crunch","10–16 total · 5–8 per side","Lie on your back with knees lifted and fingertips light behind your head. Turn one shoulder toward the opposite knee as the other leg extends. Pause briefly, then switch. Count each side as one rep."],
 split:["Split squat","6–10 each side","Set a long staggered stance. Bend both knees, keep the front heel down, then stand. Switch halfway."],
 calf:["Single-leg calf raise","6–8 each side","Lift one heel while the other foot hovers. Pause, then lower. Steady yourself on a wall. Switch halfway."],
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
 sideReach:["Standing side reach", "30 sec each side", "With both feet planted, raise the named arm and gently reach across as your weight shifts. Return to center and repeat slowly."],
 figureFour:["Reclined figure four", "30 sec each side", "Lie on your back with knees bent. Cross the stretching ankle over the opposite thigh. If comfortable, draw that thigh toward you."],
 kneeChest:["Knee to chest", "30 sec each side", "Lie on your back with both knees bent. Draw the stretching knee gently toward your chest while the other foot rests on the floor."],
 chestStretch:["Wall chest stretch", "30 sec each side", "Place one forearm on a wall with the elbow below shoulder height. Slowly turn your chest away."],
 hamstringStretch:["Reclined hamstring stretch", "30 sec each side", "Lie on your back and hold behind one thigh. Slowly straighten that knee until you feel a gentle stretch."],
 butterfly:["Reclined butterfly", "30 sec", "Lie on your back, bring the soles of your feet together and let your knees open comfortably."],
 hipFlexor:["Half-kneeling hip stretch", "30 sec each side", "Kneel on the stretching knee with the other foot in front. Gently tuck your pelvis and shift forward a little."],
 openBook:["Open-book rotation", "30 sec each side", "Lie on the side opposite the stretching arm with knees bent and stacked. Open that arm toward the floor behind you, following it with your eyes."],
 childPose:["Child’s pose", "30 sec", "From hands and knees, ease your hips toward your heels and reach your hands forward. Breathe comfortably."],
 quadStretch:["Standing quad stretch", "30 sec each side", "Steady yourself against a wall. Bend the stretching knee and gently hold the ankle behind you, keeping your knees close."],
 tricepsStretch:["Overhead triceps stretch", "30 sec each side", "Raise the stretching arm and bend the elbow so your hand falls behind your head. Steady the upper arm with your other hand."],
 forearmStretch:["Forearm stretch", "30 sec each side", "Reach the stretching arm forward, palm up. With your other hand, gently guide the fingers down."],
 innerThigh:["Standing inner-thigh stretch", "30 sec each side", "Stand wide with toes forward. Keep the stretching leg straight and bend the opposite knee, shifting your hips toward it."],
 neckStretch:["Seated neck side bend", "30 sec each side", "Sit tall and let your ear tip away from the stretching shoulder. Keep both shoulders relaxed."],
 curl:["Self-resisted curl", "4–6 each side", "Sit or stand tall and place one hand over the opposite wrist. Bend the working elbow against gentle hand pressure, then lower. Switch halfway."],
 wallSlide:["Forearm wall slide", "6–10 reps", "Face a wall with forearms resting against it. Slide them up as far as comfortable, then slowly return."],
 scapPush:["Shoulder blade push-up", "8–12 reps", "Start in a high plank. With elbows straight, let your shoulder blades move gently together, then press the floor away."],
 tricepsPress:["Self-resisted triceps press", "4–6 each side", "Keep the working elbow by your ribs. Straighten that arm as the other hand gently resists at the wrist. Switch halfway."],
 standingCross:["Standing cross-body knee drive","5–8 each side","Stand tall. Lift one knee and turn your opposite shoulder toward it. Set the foot down quietly and alternate."],
 lateralLunge:["Lateral lunge", "4–6 each side", "Step sideways, send your hips back and bend the stepping knee. Push through that foot to return. Alternate sides."],
 sideLift:["Side-lying leg lift", "5–7 each side", "Lie on your side with hips stacked. Lift the top leg a short distance, then lower slowly. Switch halfway."],
 toeRaise:["Standing toe raise", "8–12 reps", "Rest fingertips on a wall for balance. Keep your heels planted, lift the fronts of both feet and slowly lower."]
};
const bilateralStretches = new Set(["butterfly", "childPose"]);
const easierMoves = {
  inchworm: ["Inchworm without push-up", "3–5 trips", "Walk your hands out as far as comfortable, then walk back and stand. Skip the push-up."],
  squatReach: ["Shallow squat and reach", "Easy pace", "Use a small knee bend and reach forward as you stand."],
  lateralHug: ["Side step and toe tap", "Alternate sides", "Step to the side with a small knee bend, then bring the foot back to tap down."],
  warmWalk: ["Standing hinge and reach", "Easy pace", "Keep both feet planted. Hinge at your hips and reach forward, then stand tall."],
  walkTap: ["Walkout without taps", "Easy pace", "Bend your knees, walk your hands forward as far as comfortable and return to standing."],
  lungeRotate: ["Kneeling lunge rotation", "Move slowly", "Rest the back knee down. Keep the hand on the front-leg side on your hip and turn your chest gently toward that knee."],
  rotateRock: ["Kneeling rock-back", "Move slowly", "Start in a half-kneel with the named foot forward. Shift your hips back a little and return."],
  armSweep: ["Low arm sweeps", "Easy pace", "Keep your arms below shoulder height. Open them gently and bring them back in."],

  push: ["Kneeling tempo push-up", moves.push[1], "Lower your knees. Keep a straight line from knees to head and take two counts to lower."],
  row: ["Lighter self-resisted row", moves.row[1], "Ease the pressure from your opposite hand as you draw your elbow back. Switch halfway."],
  rowHold: ["Light row hold", moves.rowHold[1], "Draw your elbow beside your ribs. Use light pressure from the other hand to hold it there. Release gently before switching."],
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
  chestStretch: ["Small wall chest stretch", moves.chestStretch[1], "Keep your elbow low. Turn only a little away from the wall."],
  hamstringStretch: ["Bent-knee hamstring stretch", moves.hamstringStretch[1], "Support the thigh with both hands and keep a generous bend in the knee."],
  butterfly: ["Narrow butterfly", moves.butterfly[1], "Bring your feet farther from your hips and let your knees open a little."],
  hipFlexor: ["Standing hip stretch", moves.hipFlexor[1], "Take a short split stance with the stretching leg behind. Stay tall and gently tuck your pelvis."],
  openBook: ["Small open book", moves.openBook[1], "Start on your side with knees stacked. Rest the top hand on your chest and turn just a little."],
  childPose: ["Wall lat stretch", moves.childPose[1], "Rest both hands on a wall. Step back and hinge slightly, letting your chest lower between your arms."],
  quadStretch: ["Supported knee bend", moves.quadStretch[1], "Hold the wall and slowly bend the stretching knee, bringing the heel toward your seat within a comfortable range."],
  tricepsStretch: ["Gentle bent-arm reach", moves.tricepsStretch[1], "Lift your upper arm only as far as comfortable, bend the elbow and leave the other hand relaxed."],
  forearmStretch: ["Gentle wrist extension", moves.forearmStretch[1], "Reach forward with a soft elbow and turn your palm up. Let the wrist extend slightly on its own."],
  innerThigh: ["Shallow side shift", moves.innerThigh[1], "Take a smaller stance and shift your weight just a little away from the stretching leg."],
  neckStretch: ["Small neck tilt", moves.neckStretch[1], "Sit comfortably. Tip your head only slightly away from the stretching shoulder."],
  curl: ["Light resisted curl", moves.curl[1], "Use only light pressure from the other hand as you curl and lower. Switch halfway."],
  wallSlide: ["Short wall slide", moves.wallSlide[1], "Keep the forearms against the wall and slide them up only a short distance."],
  scapPush: ["Wall shoulder blade push-up", moves.scapPush[1], "Place hands on a wall. Keep elbows straight and gently move your chest toward and away from the wall."],
  tricepsPress: ["Light triceps press", moves.tricepsPress[1], "Use only light pressure from your opposite hand as the working elbow straightens. Switch halfway."],
  standingCross:["Supported cross-body march", moves.standingCross[1], "Use fingertips on a wall for balance. March with a small turn toward each lifted knee. Alternate sides."],
  lateralLunge: ["Shallow lateral lunge", moves.lateralLunge[1], "Take a shorter step to the side and use a small knee bend before standing. Alternate sides."],
  sideLift: ["Bent-knee clamshell", moves.sideLift[1], "Lie on your side with knees bent and feet together. Open the top knee without rolling back. Switch halfway."],
  toeRaise: ["Small toe raise", moves.toeRaise[1], "Hold the wall and lift your toes just a little. Lower with both heels still on the floor."],
  walkout: ["Short bridge walkout", "3–5 reps", "Lift your hips. Walk each heel one small step out and one step back. Keep your hips level."],
  calfStretch: ["Short-stance calf stretch", moves.calfStretch[1], "Step the back foot closer to the wall. Keep that heel on the floor and ease forward."],
  shoulderStretch: ["Light cross-body stretch", moves.shoulderStretch[1], "Support the upper arm lightly. Bring it a shorter distance across your chest."],
  sideReach: ["Small standing side reach", moves.sideReach[1], "Stand with feet comfortably apart. Lift the named arm only as far as feels easy, lean slightly away, then return to center."],
  figureFour: ["Grounded figure four", moves.figureFour[1], "Cross the stretching ankle over the opposite thigh. Let the supporting foot stay on the floor."],
  kneeChest: ["Supported knee to chest", moves.kneeChest[1], "Hold behind the thigh. Gently bring the knee only partway toward your chest."],
  march: ["Low march", moves.march[1], "March with low steps and let your arms swing below shoulder height."],
  sweep: ["Shallow hinge and squat", moves.sweep[1], "Alternate a small hinge and a shallow squat. Let your hands travel only to thigh height."],
  walk: ["Standing weight shifts", moves.walk[1], "Stand comfortably. Shift your weight gently from foot to foot and let your breathing settle."],
};
moves.rockBack = easierMoves.rotateRock;
easierMoves.rockBack = ['Small kneeling rock-back', 'Move slowly', 'Kneel with the named foot in front. Keep that knee soft and shift your hips back just a little, then return.'];
moves.standingHip = easierMoves.hipFlexor;
easierMoves.standingHip = ['Short-stance hip stretch', 'Easy breathing', 'Use the wall for balance. Keep the named leg slightly behind you and gently tuck your pelvis.'];
moves.ankleRock = ['Supported ankle rocks', 'Move slowly', 'Face a wall with the named foot in front. Gently glide that knee toward the wall and back, keeping the heel down.'];
easierMoves.ankleRock = ['Small ankle rocks', 'Move slowly', 'Rest your hands on the wall. Shift your front knee forward a little, keeping the heel down, then ease back.'];
moves.kneeSway = ['Bent-knee sways', '60 sec · alternate sides', 'Lie on your back with knees bent and feet planted. Let both knees drift gently to one side, return through center, then drift the other way. Keep your shoulders relaxed.'];
easierMoves.kneeSway = ['Small knee sways', moves.kneeSway[1], 'Rest on your back with feet down. Let your knees tip just a little in each direction and breathe easily.'];
const choices = new Map();
const pressVariants = [moves.push, moves.inchworm, easierMoves.push, easierMoves.inchworm];
let savedPress;
try { savedPress = localStorage.getItem('layover:fullBodyPress'); } catch {}
function selectedIndex(key) {
  if (key === 'push' && r === 0) {
    const index = pressVariants.findIndex(move => move[0] === savedPress);
    if (index >= 0) return index;
    return floorFlow[r] ? 0 : 1;
  }
  return choices.get(key) || 0;
}
function variations(key) {
  if (key === 'push' && r === 0) return pressVariants;
  switch (key) {
    case 'swimmer': return [moves.swimmer, moves.prone, easierMoves.prone];
    case 'plankLift': return [moves.plankLift, moves.plank, easierMoves.plank];
    case 'halfSquat': return [moves.halfSquat, moves.squat, easierMoves.squat];
    case 'walkout': return [moves.walkout, easierMoves.walkout, easierMoves.bridge];
    default: return [moves[key], easierMoves[key]];
  }
}
function chosen(key) {
  return variations(key)[selectedIndex(key)];
}
const stretchPasses = 2;
const standingStretches = new Set(['sideReach','calfStretch','shoulderStretch','chestStretch','quadStretch','innerThigh','tricepsStretch','forearmStretch']);
function stretchBlocks() {
  return [list().filter(key => standingStretches.has(key)), list().filter(key => !standingStretches.has(key))];
}
const stretchRoutine = {name:"Stretches", desc:"Cool down after a workout or settle in for bed.", art:"stretches", sets:[
   ["calfStretch", "shoulderStretch", "sideReach", "hipFlexor", "figureFour"],
   ["calfStretch", "shoulderStretch", "chestStretch", "sideReach", "hipFlexor", "hamstringStretch", "figureFour", "butterfly"],
   ["calfStretch", "shoulderStretch", "chestStretch", "hipFlexor", "childPose", "sideReach", "openBook", "hamstringStretch", "figureFour", "butterfly", "kneeSway"],
   ["calfStretch", "quadStretch", "innerThigh", "chestStretch", "shoulderStretch", "tricepsStretch", "forearmStretch", "hipFlexor", "childPose", "neckStretch", "sideReach", "openBook", "hamstringStretch", "figureFour", "butterfly", "kneeSway"]
 ]};
const options=[
 {name:"Full Body Transit",desc:"A balanced circuit from shoulders to soles.",art:"full-body",sets:[
   ["squat", "row", "push", "reverseCrunch"],
   ["squat", "row", "climber", "bridge", "push", "reverseCrunch"],
   ["squat", "row", "climber", "bridge", "swimmer", "reachThrough", "reverseCrunch", "push"],
   ["hinge", "row", "squat", "wallSlide", "lungeDrive", "climber", "swimmer", "reachThrough", "push", "reverseCrunch", "bridge", "plankLift"]
 ]},
 {name:"Upper Deck",desc:"Push, pull, and build shoulder control.",art:"upper-body",sets:[
   ["push", "row", "swimmer", "bicycle"],
   ["pike", "bicycle", "push", "row", "side", "swimmer"],
   ["pike", "bicycle", "swimmer", "curl", "push", "row", "side", "rowHold"],
   ["pike", "bicycle", "wallSlide", "tricepsPress", "side", "rowHold", "push", "row", "swimmer", "curl", "scapPush", "kneeTuck"]
 ]},
 {name:"Ground Control",desc:"Single-leg strength and a steady core.",art:"legs-core",sets:[
   ["hinge", "squat", "bridge", "reverseCrunch"],
   ["hinge", "toeRaise", "lungeDrive", "calf", "bridge", "reverseCrunch"],
   ["hinge", "toeRaise", "lungeDrive", "calf", "halfSquat", "reachThrough", "bridge", "reverseCrunch"],
   ["hinge", "toeRaise", "lateralLunge", "standingCross", "lungeDrive", "calf", "halfSquat", "reachThrough", "bridge", "reverseCrunch", "walkout", "sideLift"]
 ]},
 stretchRoutine
];
const durations = [10, 15, 20, 30];
const rounds = 2;
const warmSeconds = [90, 120, 180, 240];
const cooldownSeconds = [60, 90, 90, 150];
let d=1,r=0,plan=[],pos=0,deadline=0,paused=null,job=null,view="home";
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
function warmup() {
  const slots = warmSeconds[d] / 30;
  const upper = current().art === 'upper-body';
  const entries = [];
  function add(key, side) { entries.push({key, side}); }
  if (floorFlow[r]) {
    const rotation = d >= 2 ? 'rotateRock' : 'lungeRotate';
    // Reserve two full intervals for an unhurried left and right rotation.
    const lead = ['march', 'squatReach', 'armSweep', 'lateralHug', 'sweep'];
    const walk = upper ? 'walkTap' : 'warmWalk';
    if (slots === 3 && upper) {
      add('march'); add('armSweep'); add(walk);
    } else {
      for (const key of lead.slice(0, slots - 3)) add(key);
      add(slots === 3 ? 'march' : walk);
      add(rotation, 'Left foot forward'); add(rotation, 'Right foot forward');
    }
  } else {
    const sequence = upper
      ? ['march', 'armSweep', 'squatReach', 'sweep', 'armSweep', 'lateralHug', 'march', 'armSweep']
      : ['march', 'squatReach', 'lateralHug', 'sweep', 'armSweep', 'squatReach', 'lateralHug', 'sweep'];
    for (const key of sequence.slice(0, slots)) add(key);
  }
  return entries;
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
function moveRow(key, duration) {
  const [title, target] = chosen(key);
  return '<button class="row move-row" data-move="' + key + '"><span>' + title +
    '</span><small>' + (duration || target) + '</small>' + icon('chevron') + '</button>';
}
let editing = null;
function editMove(key, source) {
  if (!key || editing) return;
  const from = view;
  const running = from === 'run' && paused === null;
  if (running) paused = Math.max(0, deadline - Date.now());
  const briefRow = source ? Array.from($('modal').querySelectorAll('[data-move]')).indexOf(source) : -1;
  editing = {key, from, running, briefRow};
  view = 'modify';
  syncScreenLock();
  const selected = selectedIndex(key);
  const timedSlot = from === 'run' && plan[pos].phase === 'Cooldown'
    ? fmt(plan[pos].sec) : source?.querySelector('small')?.textContent;
  const buttons = variations(key).map(([title, target, cue], index) =>
    '<button class="variation" aria-pressed="' + (index === selected) + '" data-variation="' + index + '">' +
    '<span class="variation-name">' + title + '</span><span class="routine-check">' +
    (index === selected ? icon('check') : '') + '</span><small>' + (timedSlot?.includes(':') ? timedSlot : target) + '</small><span class="variation-cue">' + cue + '</span></button>'
  ).join('');
  show('<h2 class="adjust-title">' + (current() === stretchRoutine ? 'Gentler option' : 'Modify move') + '</h2>' + buttons);
  $('modal').querySelector('[aria-pressed=true]').focus();
}
function closeEditor(index) {
  const {key, from, running, briefRow} = editing;
  editing = null;
  if (index !== undefined) {
    if (key === 'push' && r === 0) {
      savedPress = pressVariants[index][0];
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
  if (index !== undefined) plan = makePlan();
  if (running) {
    deadline = Date.now() + paused;
    paused = null;
  }
  view = 'run';
  renderRun();
  $(plan[pos].key ? 'modifyCurrent' : 'modifyNext').focus();
}
function preview() {
  view = 'preview';
  const routine = current();
  const stretching = routine === stretchRoutine;
  const details = stretching ? stretchPasses + ' passes' : 'Bodyweight';
  const heading = '<div class="brief-heading"><div><h2>' + routine.name + '</h2><p>' +
    durations[d] + ' minutes · ' + details + '</p></div><img class="brief-sketch" src="' +
    artPath(routine) + '" alt="" width="120" height="84"></div>';
  const startButton = '<button class="primary brief-start" data-act="start">' + icon('play') + ' Start session</button>';
  if (stretching) {
    show(heading + '<p>Move gently and breathe easily. Complete each group twice. Tap Set up on any hold for unhurried positioning, then resume for the full interval.</p>' +
      stretchBlocks().map((block, i) => '<h3>' + (i ? 'Floor' : 'Standing') + ' · 2 passes</h3>' + block.map(key => moveRow(key)).join('')).join('') + startButton);
    return;
  }
  const warmRows = warmup().map(({key, side}) => moveRow(key, side ? side + ' · 0:30' : '0:30')).join('');
  show(heading + '<details class="warm-brief"><summary>' + (floorFlow[r] ? 'Floor warm-up' : 'Standing warm-up') + ' <small>' + fmt(warmSeconds[d]) + '</small></summary>' + warmRows + '</details>' + '<h3>' + rounds + ' rounds</h3>' +
    '<p class="muted">Work for up to 40 seconds per move. Take 10 seconds to set up for the second move. Use the 30-second break to recover and set up the next pair. Pause for more time whenever you need it.</p>' +
    list().map((key, index) => (index % 2 === 0 ? '<h4 class="pair-heading">Pair ' + (index / 2 + 1) + '</h4>' : '') + moveRow(key)).join('') +
    '<h3>Cooldown</h3>' + cooldown().map(({key, side, sec}) =>
      moveRow(key, (side ? side + ' · ' : '') + fmt(sec))).join('') + startButton);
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
const halfwayMoves = new Set(['row','rowHold','side','reachThrough','bridge','hinge','split','calf','curl','tricepsPress','sideLift']);
function cooldown() {
  const [first, second] = [
    ['sideReach', 'rockBack'], ['armSweep', 'chestStretch'], ['ankleRock', 'standingHip']
  ][r];
  const budget = cooldownSeconds[d];
  const entries = [{key:'walk', sec:30}];
  const movementSeconds = budget === 150 ? 60 : 30;
  for (const key of budget === 60 ? [first] : [first, second]) {
    if (key === 'armSweep') entries.push({key, sec:movementSeconds});
    else for (const side of ['Left side', 'Right side']) entries.push({key, side, sec:movementSeconds / 2});
  }
  return entries;
}
function makePlan() {
  const steps = [];
  function add(key, phase, sec, side) {
    const [title, target, cue] = chosen(key);
    const splitSide = halfwayMoves.has(key) && target.endsWith(' side');
    const namedSide = /^(Left|Right) /.test(side || '') ? side : null;
    steps.push({key, title, target:side || target, cue, phase, sec, namedSide, splitSide});
  }
  if (current() === stretchRoutine) {
    for (const block of stretchBlocks()) {
      for (let pass = 1; pass <= stretchPasses; pass++) {
        for (const key of block) {
          if (key === 'kneeSway') {
            add(key, 'Stretch pass ' + pass + ' of ' + stretchPasses, 60, 'Alternate slowly');
            continue;
          }
          const sides = bilateralStretches.has(key) ? ['Easy breathing'] : ['Left side', 'Right side'];
          for (const side of sides) add(key, 'Stretch pass ' + pass + ' of ' + stretchPasses, 30, side);
        }
      }
    }
    return steps;
  }
  for (const {key, side} of warmup()) add(key, 'Dynamic warm-up', 30, side);
  const circuit = list();
  for (let round = 1; round <= rounds; round++) {
    for (const [index, key] of circuit.entries()) {
      add(key, 'Round ' + round + ' of ' + rounds, 40);
      if (round === rounds && index === circuit.length - 1) break;
      const blockEnd = (index + 1) % 2 === 0;
      steps.push(blockEnd
        ? {title:'Rest', phase:'Recovery', sec:30, cue:'Let your breathing settle. Pause for longer if you need it.'}
        : {title:'Get ready', phase:'Transition', sec:10, cue:'Get into position for the next move.'});
    }
  }
  for (const {key, sec, side} of cooldown()) add(key, 'Cooldown', sec, side);
  return steps;
}
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
let sessionTotal = 0;
let secondsAfter = 0;
let lastPaintedSecond = null;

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
function sideAt(step, seconds) {
  if (step.splitSide) return seconds > step.sec / 2 ? 'Left side' : 'Right side';
  return step.namedSide;
}
const sideActions = {
  row:'Row with @ arm', rowHold:'Hold @ elbow back', hinge:'Plant @ foot', bridge:'Plant @ heel',
  side:'@ forearm down', reachThrough:'@ forearm down', calf:'Rise on @ foot',
  curl:'Curl @ arm', tricepsPress:'Press with @ arm', sideLift:'Lift @ leg',
  calfStretch:'@ heel down', shoulderStretch:'@ arm across', chestStretch:'@ arm on wall',
  rockBack:'@ foot forward', ankleRock:'@ foot forward', standingHip:'@ leg back', sideReach:'Reach with @ arm', figureFour:'Cross @ ankle', kneeChest:'Draw @ knee in',
  hamstringStretch:'Lift @ thigh', hipFlexor:'@ leg back', openBook:'Open @ arm',
  quadStretch:'Bend @ knee', tricepsStretch:'Bend @ arm', forearmStretch:'@ palm up',
  innerThigh:'@ leg straight', neckStretch:'Tilt away from @'
};
function actionLabel(step, label) {
  if (!label || !sideActions[step.key]) return label;
  const side = label.startsWith('Left') ? 'left' : 'right';
  const action = step.key === 'sideLift' && chosen('sideLift') === easierMoves.sideLift ? 'Open @ knee' : sideActions[step.key];
  return action.replace('@', side).replace(/^./, c => c.toUpperCase());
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
  const tile = exerciseSketches.get(step.title);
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
  if (view === 'run') renderGuide(plan[pos]);
});
let screenLock = null;
let requestingLock = false;
function needsScreenLock() {
  return view === 'run' && paused === null && document.visibilityState === 'visible';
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
  if (document.visibilityState === 'visible') { lastPaintedSecond = null; tick(false); }
  syncScreenLock();
});

function start() {
  bowls.unlock();
  refreshSoundButton();
  clearInterval(job);
  if ($('modal').open) $('modal').close();
  plan = makePlan();
  if (current() !== stretchRoutine) {
    try { localStorage.setItem(rotationKey(current()), floorFlow[r] ? 'standing' : 'floor'); }
    catch { /* The next session still rotates in memory. */ }
  }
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
  syncScreenLock();
  const step = plan[pos];
  const next = plan[pos + 1];
  const preparing = !step.key && next;
  $('sessionStage').classList.toggle('resting', Boolean(preparing));
  $('stagePhase').textContent = paused === null ? step.phase : 'Paused · ' + step.phase;
  $('stageTitle').textContent = step.title;
  showTarget(step);
  $('cueText').textContent = step.cue;
  renderGuide(step);
  $('effortCue').hidden = !step.phase.startsWith('Round ');
  $('stretchSetup').hidden = current() !== stretchRoutine || paused !== null;
  $('modifyCurrent').hidden = Boolean(preparing);
  const modify = $('modifyCurrent');
  modify.title = current() === stretchRoutine ? 'Gentler option' : 'Modify exercise';
  modify.setAttribute('aria-label', modify.title);
  $('modifyNext').hidden = !preparing;
  $('clockLabel').textContent = paused !== null ? 'Paused' : preparing ? step.phase + ' remaining' : 'Interval remaining';
  $('stagePause').innerHTML = paused === null ? icon('pause') + (preparing ? ' More time' : ' Pause') : icon('play') + ' Resume';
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
  secondsAfter = plan.slice(pos + 1).reduce((sum, part) => sum + part.sec, 0);
  lastPaintedSecond = null;
  paint();
}
function paint() {
  const seconds = Math.max(0, Math.ceil((paused ?? (deadline - Date.now())) / 1000));
  if (seconds === lastPaintedSecond) return;
  const step = plan[pos];
  const previous = lastPaintedSecond;
  lastPaintedSecond = seconds;
  const side = sideAt(step, seconds);
  const changedSide = side && previous !== null && side !== sideAt(step, previous);
  if (side && (previous === null || changedSide)) {
    showSide(step, side);
    $('stageAnnounce').textContent = [paused === null ? step.phase : 'Paused', step.title, actionLabel(step, side), step.splitSide ? step.target : ''].filter(Boolean).join('. ');
  }
  if (paused === null && previous === seconds + 1) {
    const untilSwitch = step.splitSide && seconds > step.sec / 2 ? seconds - step.sec / 2 : seconds;
    if (changedSide) bowls.play('side');
    else if (untilSwitch > 0 && untilSwitch <= 5) bowls.play('count');
  }
  const left = seconds + secondsAfter;
  $('clock').textContent = fmt(seconds);
  $('scaleClip').setAttribute('width', 300 * seconds / plan[pos].sec);
  $('remaining').textContent = fmt(left) + ' left';
  $('fill').style.width = (100 * (1 - left / sessionTotal)) + '%';
}
function complete() {
  clearInterval(job);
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
  $('stagePause').focus();
}
function tick(allowSound = true) {
  if (paused !== null || view !== 'run') return;
  const now = Date.now();
  const old = pos;
  const onTime = allowSound && now - deadline < 800;
  while (now >= deadline) {
    if (++pos === plan.length) {
      if (onTime && pos === old + 1) bowls.play('change');
      complete();
      return;
    }
    deadline += plan[pos].sec * 1000;
  }
  if (old === pos) {
    paint();
    return;
  }
  if (onTime && pos === old + 1) {
    const from = plan[old], to = plan[pos];
    bowls.play(from.key === to.key && from.namedSide && to.namedSide && from.namedSide !== to.namedSide ? 'side' : 'change');
  }
  renderRun();
}
function exitModal(){if(editing){closeEditor();return}if(view==='run'){if(paused===null)paused=Math.max(0,deadline-Date.now());view='confirm';syncScreenLock();show('<h2>End this session?</h2><p>You can resume from this interval.</p><div class="runneractions"><button class="primary" data-act="resume">Resume session</button><button class="secondary" data-act="end">End session</button></div>');return}if(view==='confirm'){resume();return}end()}
function end(){
 const wasSession = !$('sessionStage').hidden;
 if (wasSession) {
   choices.clear();
   if (current() !== stretchRoutine) floorFlow[r] = !floorFlow[r];
 }
 clearInterval(job);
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
function resume(){bowls.unlock();if ($('modal').open) $('modal').close();deadline=Date.now()+paused;paused=null;view='run';renderRun()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if (b.id === 'guideToggle') {
   guideMode = guideMode === 'sketch' ? 'description' : 'sketch';
   try { localStorage.setItem('layover:guide', guideMode); } catch {}
   renderGuide(plan[pos]);
   return;
 }
 if (b.id === 'stretchSetup') {
   paused = plan[pos].sec * 1000;
   renderRun();
   $('stagePause').focus();
   return;
 }
 if (b.id === 'soundToggle') { bowls.toggle(); refreshSoundButton(); return; }
 if (b.dataset.move) { editMove(b.dataset.move, b); return; }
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
