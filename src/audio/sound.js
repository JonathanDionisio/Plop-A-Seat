// The sound manager. Every sound is made in code with the Web Audio API, so there are no audio files.
const KEY = 'plop-sound';
const load = () => {
  try { return { music: true, sfx: true, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return { music: true, sfx: true }; }
};

let settings = load();
let ctx, musicOut, sfxOut, loop, step = 0, nextTime = 0;

export const getSettings = () => settings;

export function setSetting(name, on) {
  settings = { ...settings, [name]: on };
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* storage is blocked */ }
  apply();
  return settings;
}

// Browsers only allow sound after a tap or key press, so call this from one.
export function unlock() {
  if (!ctx) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    ctx = new Audio();
    musicOut = ctx.createGain(); musicOut.connect(ctx.destination);
    sfxOut = ctx.createGain(); sfxOut.connect(ctx.destination);
    document.addEventListener('visibilitychange', () => (document.hidden ? ctx.suspend() : ctx.resume()));
    apply();
  }
  if (ctx.state === 'suspended' && !document.hidden) ctx.resume();
}

function apply() {
  if (!ctx) return;
  musicOut.gain.value = settings.music ? 1 : 0;
  sfxOut.gain.value = settings.sfx ? 1 : 0;
  if (settings.music && !loop) { nextTime = ctx.currentTime + 0.1; loop = setInterval(schedule, 100); }
  if (!settings.music && loop) { clearInterval(loop); loop = null; }
}

// One note: pitch in Hz (optionally sliding to `to`), start and length in seconds.
function tone(out, freq, at, length, { type = 'triangle', volume = 0.12, to } = {}) {
  const osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, at + length);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + length + 0.02);
}

// Background music: a short, gentle tune of our own, in C. 0 is a rest.
const MELODY = [523, 0, 659, 784, 659, 0, 587, 0, 440, 0, 523, 659, 587, 0, 0, 0,
  349, 0, 440, 523, 659, 0, 587, 523, 392, 0, 494, 587, 523, 0, 0, 0];
const BASS = [131, 110, 87, 98];
const BEAT = 0.26;

function schedule() {
  // after a pause, carry on from now instead of playing the missed notes all at once
  if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.05;
  while (nextTime < ctx.currentTime + 0.3) {
    const i = step % MELODY.length;
    if (MELODY[i]) tone(musicOut, MELODY[i], nextTime, BEAT * 1.6, { volume: 0.045 });
    if (i % 4 === 0) tone(musicOut, BASS[Math.floor(i / 8)], nextTime, BEAT * 3, { type: 'sine', volume: 0.07 });
    step++;
    nextTime += BEAT;
  }
}

const EFFECTS = {
  hover: (t) => tone(sfxOut, 880, t, 0.05, { type: 'sine', volume: 0.06, to: 1100 }),
  click: (t) => tone(sfxOut, 700, t, 0.07, { to: 450 }),
  pick: (t) => tone(sfxOut, 360, t, 0.1, { to: 720 }),
  place: (t) => tone(sfxOut, 420, t, 0.16, { type: 'sine', volume: 0.3, to: 130 }), // "plop"
  give: (t) => [660, 880].forEach((f, i) => tone(sfxOut, f, t + i * 0.08, 0.12)),
  error: (t) => [220, 180].forEach((f, i) => tone(sfxOut, f, t + i * 0.12, 0.14, { type: 'square', volume: 0.07 })),
  tick: (t) => tone(sfxOut, 1200, t, 0.05, { type: 'square', volume: 0.05 }),
  win: (t) => [523, 659, 784, 1047].forEach((f, i) => tone(sfxOut, f, t + i * 0.13, 0.35, { volume: 0.18 })),
  lose: (t) => [392, 330, 262, 196].forEach((f, i) => tone(sfxOut, f, t + i * 0.2, 0.3, { volume: 0.18 })),
  drive: (t) => tone(sfxOut, 60, t + 0.6, 2.4, { type: 'sawtooth', volume: 0.09, to: 190 }),
  honk: (t) => [0, 0.25].forEach((d) => [330, 415].forEach((f) => tone(sfxOut, f, t + d, 0.18, { type: 'square', volume: 0.06 }))),
};

export function play(name) {
  if (ctx && settings.sfx) EFFECTS[name](ctx.currentTime);
}
