import { Alert } from 'react-native';
import { begin, options, durations, printEntries, type Selection, type Session } from './engine';
import { read, write } from './storage';

export const defaults = {
  sound: true, haptics: true, text: false, routine: 0, duration: 1,
  floor: options.map(option => option.art === 'upper-body'),
  press: -1,
};
export type Preferences = typeof defaults;
export type Print = Pick<Session, 'started' | 'elapsed' | 'selection' | 'entries'>;

export function selection(prefs: Preferences): Selection {
  const { routine, duration, floor, press } = prefs;
  return { routine, duration, floor: floor[routine], choices: routine === 0 && press >= 0 ? { push: press } : {} };
}

let warned = false;
function warn() {
  if (warned) return;
  warned = true;
  Alert.alert('Storage unavailable', 'You can keep moving. Your latest changes may be lost when you close Layover.');
}

function load<T>(key: string, fallback: T): T {
  try {
    const value = read(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    warn();
    return fallback;
  }
}

export function save(key: string, value: unknown) {
  try {
    write(key, JSON.stringify(value));
    return true;
  } catch {
    warn();
    return false;
  }
}

export function preferences(): Preferences {
  const prefs = { ...defaults, ...load('settings.v1', {}) };
  return options[prefs.routine] && durations[prefs.duration] && Array.isArray(prefs.floor) ? prefs : defaults;
}

export const collection = () => load<Print[]>('prints.v1', []);
export function finish(session: Session) {
  const print: Print = { started: session.started, elapsed: session.elapsed, selection: session.selection, entries: printEntries(session) };
  const previous = collection().filter(item => item.started !== print.started);
  // Write the print first. A crash between writes cannot resurrect a finished workout.
  if (save('prints.v1', [print, ...previous])) save('active.v1', null);
  return print;
}

export function checkpoint(session: Session | null) {
  if (!session) return save('active.v1', null);
  const { started, selection, index, left, elapsed, entries } = session;
  return save('active.v1', { started, selection, index, left, elapsed, entries });
}

export function restore(): Session | null {
  const saved = load<Print & { index: number; left: number } | null>('active.v1', null);
  if (!saved || collection().some(item => item.started === saved.started)) return null;
  try {
    const fresh = begin(saved.selection, saved.started);
    const step = fresh.steps[saved.index];
    if (!step || !(saved.left > 0 && saved.left <= step.sec * 1000) ||
        !Number.isFinite(saved.elapsed) || !Array.isArray(saved.entries)) return null;
    return { ...saved, steps: fresh.steps };
  } catch {
    return null;
  }
}
