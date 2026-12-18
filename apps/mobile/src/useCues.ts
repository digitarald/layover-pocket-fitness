import { useCallback, useEffect } from 'react';
import { AppState } from 'react-native';
import { useAudioPlayer, setAudioModeAsync } from 'expo-audio';
import { ImpactFeedbackStyle, impactAsync } from 'expo-haptics';
import { type Cue } from './engine';
import { type Preferences } from './library';

export function useCues(prefs: Preferences) {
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

export function unlockAudio() { /* Native playback needs no browser gesture. */ }
