// audio.js — procedural WebAudio: chimes, thuds and a small fanfare.
// No audio files; every sound is synthesized on first user gesture.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type, gain) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A bright two-note chime; pitch climbs with the streak.
export function playFind(streak) {
  const base = 660 + Math.min(streak, 8) * 45;
  tone(base, 0, 0.22, 'sine', 0.20);
  tone(base * 1.5, 0.07, 0.30, 'sine', 0.16);
}

export function playMiss() {
  tone(160, 0, 0.20, 'triangle', 0.18);
  tone(118, 0.05, 0.24, 'triangle', 0.14);
}

export function playHint() {
  tone(880, 0, 0.16, 'sine', 0.12);
  tone(1174, 0.10, 0.22, 'sine', 0.10);
}

export function playTick() {
  tone(1046, 0, 0.07, 'square', 0.045);
}

export function playWin() {
  const notes = [523, 659, 784, 1046, 1318];
  notes.forEach((freq, i) => tone(freq, i * 0.11, 0.42, 'sine', 0.18));
}

export function playLose() {
  const notes = [392, 330, 262];
  notes.forEach((freq, i) => tone(freq, i * 0.16, 0.4, 'triangle', 0.16));
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
