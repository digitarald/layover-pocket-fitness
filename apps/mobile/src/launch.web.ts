import { durations, options, variations, type Selection } from './engine';

// A planner study or the previous PWA can hand off a selection on navigation.
export function launchSelection(current: Selection) {
  const url = new URL(location.href);
  const legacy = history.state?.layoverUpdate;
  const action = url.searchParams.get('action');
  if (!legacy && action !== 'preview' && action !== 'start') return;
  const routine = legacy?.r ?? Number(url.searchParams.get('routine'));
  const duration = legacy?.d ?? Number(url.searchParams.get('duration'));
  if (!Number.isInteger(routine) || !options[routine] || !Number.isInteger(duration) || !durations[duration]) return;
  const choices: Record<string, number> = routine === current.routine ? { ...current.choices } : {};
  for (const [key, value] of Object.entries(legacy?.choices ?? {})) {
    if (typeof value === 'number' && Number.isInteger(value) && variations(key, options[routine])[value]) choices[key] = value;
  }
  const view = legacy?.view ?? action;
  return { routine, duration, choices, floor: legacy?.floor, view };
}

export function clearLaunch() {
  const { layoverUpdate, ...state } = history.state ?? {};
  const url = new URL(location.href);
  for (const key of ['routine', 'duration', 'action']) url.searchParams.delete(key);
  history.replaceState(state, '', url);
}
