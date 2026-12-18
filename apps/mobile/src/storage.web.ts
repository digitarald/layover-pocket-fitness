import { options, variations } from './engine';

const prefix = 'layover:';
export const write = (key: string, value: string) => localStorage.setItem(prefix + key, value);

export function read(key: string) {
  const saved = localStorage.getItem(prefix + key);
  if (saved !== null || key !== 'settings.v1') return saved;

  // Original PWA versions stored either a display name or an exercise ID.
  const oldNames = ['Tempo push-up', 'Inchworm + push-up', 'Kneeling tempo push-up', 'Inchworm without push-up'];
  const press = localStorage.getItem(prefix + 'fullBodyPress') ?? '';
  return JSON.stringify({
    press: Math.max(oldNames.indexOf(press), variations('push', options[0]).indexOf(press)),
    sound: localStorage.getItem(prefix + 'sound') !== 'off',
    text: localStorage.getItem(prefix + 'guide') === 'description',
    floor: options.map(({ art }) => {
      const value = localStorage.getItem(prefix + 'warmup:' + art);
      return value === null ? art === 'upper-body' : value === 'floor';
    }),
  });
}
