import { Alert } from 'react-native';
import { begin, options, durations, printEntries, variations, type Selection, type Session } from './engine';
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
  const valid = Number.isInteger(prefs.routine) && options[prefs.routine] &&
    Number.isInteger(prefs.duration) && durations[prefs.duration] &&
    Array.isArray(prefs.floor) && prefs.floor.length === options.length &&
    [prefs.sound, prefs.text, prefs.haptics, ...prefs.floor].every(value => typeof value === 'boolean') &&
    (prefs.press === -1 || Number.isInteger(prefs.press) && variations('push', options[0])[prefs.press]);
  return valid ? prefs : defaults;
}

// Validate persisted data at the boundary before passing it to the planner or a native view.
function validRecord(item: Print) {
  const input = item?.selection;
  if (!input || !Number.isInteger(input.routine) || !options[input.routine] ||
      !Number.isInteger(input.duration) || !durations[input.duration] || typeof input.floor !== 'boolean' ||
      !input.choices || typeof input.choices !== 'object') return false;
  return Number.isFinite(item.started) && Number.isFinite(item.elapsed) && item.elapsed >= 0 &&
    Object.entries(input.choices).every(([key, index]) =>
      Number.isInteger(index) && variations(key, options[input.routine])[index] !== undefined) &&
    Array.isArray(item.entries) && item.entries.every(entry => entry && typeof entry.id === 'string' &&
      typeof entry.title === 'string' && Number.isFinite(entry.ms) && entry.ms > 0);
}

export function collection(): Print[] {
  const records = load<Print[]>('prints.v1', []);
  return Array.isArray(records) ? records.filter(item => validRecord(item) && item.entries.length) : [];
}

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
  if (!saved || !validRecord(saved) || !Number.isInteger(saved.index) || !Number.isFinite(saved.left) ||
      collection().some(item => item.started === saved.started)) return null;
  try {
    const fresh = begin(saved.selection, saved.started);
    const step = fresh.steps[saved.index];
    if (!step || saved.left <= 0 || saved.left > step.sec * 1000) return null;
    return { ...saved, steps: fresh.steps };
  } catch {
    return null;
  }
}
