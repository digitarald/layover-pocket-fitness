// Render the web bowl envelopes once at bundle time. Playback never needs a network.
const fs = require('node:fs');
const path = require('node:path');
const dir = path.join(__dirname, 'sounds');
fs.mkdirSync(dir, { recursive: true });
const rate = 22050;
const cues = {
  count: [[330, .056, .78, 0]],
  side: [[330, .095, 1.05, 0], [392, .085, 1.4, .28]],
  change: [[247, .13, 1.95, 0]],
};
for (const [name, strikes] of Object.entries(cues)) {
  const length = Math.ceil(rate * Math.max(...strikes.map(([, , decay, delay]) => decay + delay)));
  const file = Buffer.alloc(44 + length * 2);
  file.write('RIFF');
  file.writeUInt32LE(file.length - 8, 4);
  file.write('WAVEfmt ', 8);
  file.writeUInt32LE(16, 16);
  file.writeUInt16LE(1, 20);
  file.writeUInt16LE(1, 22);
  file.writeUInt32LE(rate, 24);
  file.writeUInt32LE(rate * 2, 28);
  file.writeUInt16LE(2, 32);
  file.writeUInt16LE(16, 34);
  file.write('data', 36);
  file.writeUInt32LE(length * 2, 40);
  for (let i = 0; i < length; i++) {
    let value = 0;
    for (const [hz, level, decay, delay] of strikes) {
      const t = i / rate - delay;
      if (t < 0) continue;
      for (const [ratio, weight] of [[1, 1], [2.71, .16], [4.09, .055]]) {
        const end = decay / Math.sqrt(ratio);
        if (t >= end) continue;
        const power = t < .045 ? t / .045 : (end - t) / (end - .045);
        const amplitude = .00001 * (level * weight / .00001) ** power;
        value += Math.sin(2 * Math.PI * hz * ratio * t) * amplitude;
      }
    }
    file.writeInt16LE(Math.round(value * 32767), 44 + i * 2);
  }
  const target = path.join(dir, name + '.wav');
  if (!fs.existsSync(target) || !file.equals(fs.readFileSync(target))) fs.writeFileSync(target, file);
}
