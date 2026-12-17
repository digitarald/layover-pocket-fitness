import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';
import { useAudioPlayer, setAudioModeAsync } from 'expo-audio';
import { ImpactFeedbackStyle, impactAsync } from 'expo-haptics';
import { advance, cueBetween, modify, type Cue, type Session } from './engine';
import { checkpoint, type Preferences } from './library';

function useCues(prefs: Preferences) {
  const count = useAudioPlayer(require('../sounds/count.wav'));
  const side = useAudioPlayer(require('../sounds/side.wav'));
  const change = useAudioPlayer(require('../sounds/change.wav'));
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers',
      shouldPlayInBackground: false }).catch(() => {});
  }, []);
  const silence = useCallback(() => {
    for (const player of [count, side, change]) player.pause();
  }, [count, side, change]);
  useEffect(() => { if (!prefs.sound) silence(); }, [prefs.sound, silence]);
  const play = useCallback((cue: Cue) => {
    if (AppState.currentState !== 'active') return;
    if (prefs.sound) {
      const player = { count, side, change }[cue];
      if (player.isLoaded) {
        player.seekTo(0).catch(() => {});
        player.play();
      }
    }
    if (prefs.haptics) {
      const styles = { count: ImpactFeedbackStyle.Soft, side: ImpactFeedbackStyle.Light, change: ImpactFeedbackStyle.Medium };
      impactAsync(styles[cue]).catch(() => {});
    }
  }, [prefs.sound, prefs.haptics, count, side, change]);
  return { play, silence };
}

export function useWorkout(initial: Session, restored: boolean, prefs: Preferences, complete: (s: Session) => void) {
  const live = useRef(initial);
  const [session, setSession] = useState(initial);
  const [paused, setPaused] = useState(restored);
  const last = useRef<number | null>(restored ? null : performance.now());
  const savedAt = useRef(initial.elapsed);
  const { play, silence } = useCues(prefs);

  const update = useCallback((skip = false, freeze = false) => {
    const before = live.current;
    if (before.index === before.steps.length || (last.current === null && !skip)) return;
    const now = performance.now();
    const delta = last.current === null ? 0 : now - last.current;
    // A suspended process may miss the OS lifecycle event. Never fast-forward a whole workout.
    const interrupted = delta > 3000;
    const next = advance(before, interrupted ? 0 : delta);
    const current = skip && next.index === before.index ? advance(next, 0, true) : next;
    live.current = current;
    const stop = freeze || interrupted || last.current === null;
    last.current = stop ? null : now;
    if (stop) {
      setPaused(true);
      silence();
    } else if (!skip) {
      const cue = cueBetween(before, current);
      if (cue) play(cue);
    }
    if (current.index === current.steps.length) {
      last.current = null;
      complete(current);
      return;
    }
    const changed = before.index !== current.index;
    if (stop || changed || current.elapsed - savedAt.current >= 5000) {
      checkpoint(current);
      savedAt.current = current.elapsed;
    }
    if (stop || changed || Math.ceil(before.left / 1000) !== Math.ceil(current.left / 1000)) setSession(current);
  }, [complete, play, silence]);

  const pause = useCallback(() => update(false, true), [update]);
  useEffect(() => {
    const listener = AppState.addEventListener('change', state => { if (state !== 'active') pause(); });
    const blur = Platform.OS === 'android' ? AppState.addEventListener('blur', pause) : null;
    if (AppState.currentState && AppState.currentState !== 'active') pause();
    return () => { listener.remove(); blur?.remove(); };
  }, [pause]);
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(update, 100);
    return () => clearInterval(timer);
  }, [paused, update]);

  function resume() {
    if (last.current !== null || AppState.currentState !== 'active') return;
    last.current = performance.now();
    setPaused(false);
  }
  function choose(key: string, index: number) {
    live.current = modify(live.current, key, index);
    checkpoint(live.current);
    setSession(live.current);
  }
  return { session, paused, pause, resume, choose, skip: () => update(true) };
}
