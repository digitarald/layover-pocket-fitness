import { Image } from 'expo-image';
import { View } from 'react-native';
import sketches from '../../../dist/exercise-sketches.js';

export const covers: Record<string, number> = {
  'full-body': require('../../../dist/art/full-body.webp'),
  'legs-core': require('../../../dist/art/legs-core.webp'),
  'stretches': require('../../../dist/art/stretches.webp'),
  'upper-body': require('../../../dist/art/upper-body.webp'),
};
const sheets: Record<string, number> = {
  './art/exercises/cooldown.webp': require('../../../dist/art/exercises/cooldown.webp'),
  './art/exercises/strength-floor.webp': require('../../../dist/art/exercises/strength-floor.webp'),
  './art/exercises/strength-standing.webp': require('../../../dist/art/exercises/strength-standing.webp'),
  './art/exercises/strength-supine.webp': require('../../../dist/art/exercises/strength-supine.webp'),
  './art/exercises/stretches-floor.webp': require('../../../dist/art/exercises/stretches-floor.webp'),
  './art/exercises/stretches-standing.webp': require('../../../dist/art/exercises/stretches-standing.webp'),
  './art/exercises/technique.webp': require('../../../dist/art/exercises/technique.webp'),
  './art/exercises/variations-floor.webp': require('../../../dist/art/exercises/variations-floor.webp'),
  './art/exercises/variations-mobility.webp': require('../../../dist/art/exercises/variations-mobility.webp'),
  './art/exercises/variations-mobility2.webp': require('../../../dist/art/exercises/variations-mobility2.webp'),
  './art/exercises/variations-standing.webp': require('../../../dist/art/exercises/variations-standing.webp'),
  './art/exercises/variations.webp': require('../../../dist/art/exercises/variations.webp'),
  './art/exercises/warmups.webp': require('../../../dist/art/exercises/warmups.webp'),
};

export function Sketch({ id, width, height, onLoad, onError }: {
  id: string; width: number; height: number; onLoad?: () => void; onError?: () => void;
}) {
  const tile = sketches.get(id);
  if (!tile) return null;
  const [x, y, w, h] = tile.crop;
  const scale = Math.min(width / w, height / h);
  return <View style={{ width, height, alignItems: 'center', justifyContent: 'center' }}>
    <View style={{ width: w * scale, height: h * scale, overflow: 'hidden' }}>
      <Image source={sheets[tile.atlas]} contentFit="fill" accessible={false}
        onLoad={onLoad} onError={onError}
        style={{ position: 'absolute', left: -x * scale, top: -y * scale,
          width: 1440 * scale, height: 900 * scale }} />
    </View>
  </View>;
}
