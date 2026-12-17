import planner from '../../dist/planner.js';

export type Selection = {
  routine: number;
  duration: number;
  floor: boolean;
  choices: Record<string, number>;
};
export type Entry = { id: string; title: string; ms: number; main: boolean };
export type Session = {
  started: number;
  selection: Selection;
  steps: planner.Step[];
  index: number;
  left: number;
  elapsed: number;
  entries: Entry[];
};
export type Cue = 'count' | 'change' | 'side';
export const { options, durations, fmt, variations, actionLabel, sideAt } = planner;

export function plan(selection: Selection) {
  const { routine, duration, floor, choices } = selection;
  const press = planner.pressVariants[choices.push];
  return planner.makePlan({
    routine: options[routine], duration, floor, press,
    choices: new Map(Object.entries(choices)),
  });
}

export function begin(selection: Selection, started = Date.now()): Session {
  const steps = plan(selection);
  return { started, selection, steps, index: 0, left: steps[0].sec * 1000, elapsed: 0, entries: [] };
}

export function modify(session: Session, key: string, index: number) {
  const selection = { ...session.selection, choices: { ...session.selection.choices, [key]: index } };
  return { ...session, selection, steps: plan(selection) };
}

function credit(session: Session, ms: number) {
  const { id, title, phase } = session.steps[session.index];
  if (!id || ms <= 0) return session.entries;
  const main = phase.startsWith('Round ') || phase.startsWith('Stretch pass');
  const entries = session.entries.slice();
  const index = entries.findIndex(entry => entry.id === id);
  if (index < 0) entries.push({ id, title, ms, main });
  else {
    const previous = entries[index];
    entries[index] = { id, title, ms: previous.ms + ms, main: previous.main || main };
  }
  return entries;
}

// The host supplies monotonic foreground time. No wall-clock time is credited on restore.
export function advance(session: Session, delta: number, skip = false): Session {
  let next = session;
  while (next.index < next.steps.length && (delta > 0 || skip)) {
    const ms = Math.min(next.left, Math.max(delta, 0));
    const finished = skip || ms === next.left;
    const index = finished ? next.index + 1 : next.index;
    const left = finished ? (next.steps[index]?.sec ?? 0) * 1000 : next.left - ms;
    next = { ...next, entries: credit(next, ms), elapsed: next.elapsed + ms, index, left };
    if (skip) break;
    delta -= ms;
  }
  return next;
}

export function cueBetween(before: Session, after: Session): Cue | undefined {
  const step = before.steps[before.index];
  const next = after.steps[after.index];
  if (!step || after.elapsed - before.elapsed > 1500) return;
  if (before.index !== after.index) {
    return step.namedSide && next?.namedSide && step.key === next.key &&
      step.namedSide !== next.namedSide ? 'side' : 'change';
  }
  const seconds = Math.ceil(after.left / 1000);
  const previous = Math.ceil(before.left / 1000);
  if (seconds === previous) return;
  if (sideAt(step, previous) !== sideAt(step, seconds)) return 'side';
  const until = step.splitSide && seconds > step.sec / 2 ? seconds - step.sec / 2 : seconds;
  if (until <= 5) return 'count';
}

export function printEntries(session: Session) {
  const logged = session.entries.filter(entry => entry.ms >= 1000);
  const main = logged.filter(entry => entry.main);
  return main.length ? main : logged;
}
