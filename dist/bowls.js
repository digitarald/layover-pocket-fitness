// Quiet, slightly inharmonic partials give each strike a rounded bowl-like tail.
const bowls = (() => {
  let context;
  let output;
  let enabled = true;
  try { enabled = localStorage.getItem('layover:sound') !== 'off'; } catch {}
  function unlock() {
    if (!enabled) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!context) {
        context = new Audio();
        output = context.createGain();
        output.connect(context.destination);
      }
      if (context.state !== 'running') context.resume().catch(() => {});
    } catch { /* Visual cues also work without audio output. */ }
  }
  function strike(hz, level, decay, delay = 0) {
    const start = context.currentTime + .008 + delay;
    for (const [ratio, weight] of [[1, 1], [2.71, .16], [4.09, .055]]) {
      const oscillator = context.createOscillator();
      const envelope = context.createGain();
      const end = start + decay / Math.sqrt(ratio);
      oscillator.frequency.value = hz * ratio;
      envelope.gain.setValueAtTime(.00001, start);
      envelope.gain.exponentialRampToValueAtTime(level * weight, start + .045);
      envelope.gain.exponentialRampToValueAtTime(.00001, end);
      oscillator.connect(envelope).connect(output);
      oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
      oscillator.start(start);
      oscillator.stop(end);
    }
  }
  function play(cue) {
    if (!enabled || context?.state !== 'running' || document.hidden) return;
    if (cue === 'count') strike(330, .056, .78);
    else if (cue === 'side') {
      strike(330, .095, 1.05);
      strike(392, .085, 1.4, .28);
    } else strike(247, .13, 1.95);
  }
  function toggle() {
    enabled = !enabled;
    try { localStorage.setItem('layover:sound', enabled ? 'on' : 'off'); } catch {}
    if (enabled) unlock();
    if (output) output.gain.setTargetAtTime(enabled ? 1 : 0, context.currentTime, .012);
    if (enabled) play('change');
  }
  return {unlock, play, toggle, get enabled() { return enabled; }};
})();
