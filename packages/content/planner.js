// Browser scripts and the native bundle use exactly the same schedule.
function createPlanner(exercises) {
  const bilateralStretches = new Set(["butterfly", "childPose"]);
  const pressVariants = ['push', 'inchworm', 'push-easy', 'inchworm-easy'];
  function selectedIndex(key, input) {
    if (key === 'push' && input.routine === options[0]) {
      const index = pressVariants.indexOf(input.press);
      if (index >= 0) return index;
      return input.floor ? 0 : 1;
    }
    return input.choices.get(key) || 0;
  }
  function variations(key, routine) {
    if (key === 'push' && routine === options[0]) return pressVariants;
    switch (key) {
      case 'swimmer': return ['swimmer', 'prone', 'prone-easy'];
      case 'plankLift': return ['plankLift', 'plank', 'plank-easy'];
      case 'halfSquat': return ['halfSquat', 'squat', 'squat-easy'];
      case 'walkout': return ['walkout', 'walkout-easy', 'bridge-easy'];
      default: return [key, key + '-easy'];
    }
  }
  const stretchPasses = 2;
  const standingStretches = new Set(['sideReach','calfStretch','shoulderStretch','chestStretch','quadStretch','innerThigh','tricepsStretch','forearmStretch']);
  function stretchBlocks(keys) {
    return [keys.filter(key => standingStretches.has(key)), keys.filter(key => !standingStretches.has(key))];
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
  function warmup({routine, duration, floor}) {
    const slots = warmSeconds[duration] / 30;
    const upper = routine.art === 'upper-body';
    const entries = [];
    function add(key, side) { entries.push({key, side}); }
    if (floor) {
      const rotation = duration >= 2 ? 'rotateRock' : 'lungeRotate';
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
  function cooldown({routine, duration}) {
    const [first, second] = [
      ['sideReach', 'rockBack'], ['armSweep', 'chestStretch'], ['ankleRock', 'standingHip']
    ][options.indexOf(routine)];
    const budget = cooldownSeconds[duration];
    const entries = [{key:'walk', sec:30}];
    const movementSeconds = budget === 150 ? 60 : 30;
    for (const key of budget === 60 ? [first] : [first, second]) {
      if (key === 'armSweep') entries.push({key, sec:movementSeconds});
      else for (const side of ['Left side', 'Right side']) entries.push({key, side, sec:movementSeconds / 2});
    }
    return entries;
  }
  function makePlan(input) {
    const circuit = input.routine.sets[input.duration];
    const steps = [];
    function add(key, phase, sec, side) {
      const id = variations(key, input.routine)[selectedIndex(key, input)];
      const {title, target, cue, switchHalfway} = exercises[id];
      const splitSide = Boolean(switchHalfway);
      const namedSide = /^(Left|Right) /.test(side || '') ? side : null;
      steps.push({key, id, title, target:side || target, cue, phase, sec, namedSide, splitSide});
    }
    if (input.routine === stretchRoutine) {
      for (const block of stretchBlocks(circuit)) {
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
    for (const {key, side} of warmup(input)) add(key, 'Dynamic warm-up', 30, side);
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
    for (const {key, sec, side} of cooldown(input)) add(key, 'Cooldown', sec, side);
    return steps;
  }
  const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');

  function sideAt(step, seconds) {
    if (step.splitSide) return seconds > step.sec / 2 ? 'Left side' : 'Right side';
    return step.namedSide;
  }
  function actionLabel(step, label) {
    const action = exercises[step.id]?.sideAction;
    if (!label || !action) return label;
    const side = label.startsWith('Left') ? 'left' : 'right';
    return action.replace('@', side).replace(/^./, c => c.toUpperCase());
  }
  return {options, durations, stretchRoutine, standingStretches, rounds, stretchPasses, pressVariants, selectedIndex, variations, makePlan, fmt, sideAt, actionLabel};
}

if (typeof module !== 'undefined') module.exports = createPlanner(require('./exercises.js'));
