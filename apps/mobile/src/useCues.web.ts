import { useCallback, useEffect } from 'react';
import { Asset } from 'expo-asset';
import type { Cue } from './engine';
import type { Preferences } from './library';

const sources = {
  count: require('../sounds/count.wav'),
  side: require('../sounds/side.wav'),
  change: require('../sounds/change.wav'),
};
const buffers = new Map<Cue, AudioBuffer>();
const playing = new Set<AudioBufferSourceNode>();
let context: AudioContext | undefined;

// Safari requires an audio context activated directly by a user gesture.
export function unlockAudio() {
  if (!window.AudioContext) return;
  try {
    if (!context) context = new AudioContext();
    const audio = context;
    if (audio.state !== 'running') void audio.resume().catch(() => {});
    for (const key of Object.keys(sources) as Cue[]) {
      if (buffers.has(key)) continue;
      fetch(Asset.fromModule(sources[key]).uri)
        .then(response => response.arrayBuffer())
        .then(bytes => audio.decodeAudioData(bytes))
        .then(buffer => buffers.set(key, buffer))
        .catch(() => {}); // Retry missing cues on the next start or resume.
    }
  } catch { /* Visual guidance stays available when audio is restricted. */ }
}

function silence() {
  for (const sound of playing) sound.stop();
  playing.clear();
}

export function useCues({ sound }: Preferences) {
  useEffect(() => {
    if (!sound) silence();
    return silence;
  }, [sound]);
  const play = useCallback((cue: Cue) => {
    const buffer = buffers.get(cue);
    if (!sound || !buffer || document.hidden || context?.state !== 'running') return;
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    source.onended = () => playing.delete(source);
    playing.add(source);
    source.start();
  }, [sound]);
  return { play, silence };
}
