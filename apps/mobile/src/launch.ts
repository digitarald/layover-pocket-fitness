import type { Selection } from './engine';

export function launchSelection(_current: Selection): (Selection & { view: string }) | undefined {
  return undefined;
}

export function clearLaunch() {}
