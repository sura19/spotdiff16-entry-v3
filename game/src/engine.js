// engine.js — hunt state, modes, scoring, hints and the clock.
// Pure game logic: no DOM, no canvas. render.js and hud.js read this.

import { COAST_SCENES } from './scenes-coast.js';
import { KEEPER_SCENES } from './scenes-keeper.js';
import { YEAR_SCENES } from './scenes-year.js';

// Plates in ladder order: the keeper's whole year, Easy to
// Grandmaster — twelve plates, 136 differences in v3.
export const SCENES = [
  COAST_SCENES[0],   // First Light at Gull Rock — Easy
  KEEPER_SCENES[0],  // The Lamp Room — Easy
  KEEPER_SCENES[1],  // The Keeper's Kitchen Shelf — Medium
  COAST_SCENES[1],   // Tidepool Morning — Medium
  YEAR_SCENES[0],    // The Sailmaker's Loft — Hard
  COAST_SCENES[2],   // The Boathouse — Hard
  COAST_SCENES[3],   // Storm Watch — Hard
  YEAR_SCENES[1],    // Harbour Festival Night — Expert
  KEEPER_SCENES[2],  // Chart & Compass Desk — Expert
  YEAR_SCENES[2],    // The Observatory Dome — Master
  KEEPER_SCENES[3],  // The Keeper's Garden at Dusk — Grandmaster
  YEAR_SCENES[3],    // New Year at Gull Rock — Grandmaster
];

export const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);

export const MODES = {
  classic: { label: 'Classic', hints: 3, missPenalty: 5, hintCost: 50 },
  blitz: { label: 'Blitz', hints: 2, missPenalty: 3, hintCost: 75, startTime: 75, findBonus: 4 },
  zen: { label: 'Zen', hints: 5, missPenalty: 0, hintCost: 25 },
};

export function createState() {
  return {
    sceneIndex: 0,
    mode: 'classic',
    phase: 'play', // play | map | paused | won | lost
    found: new Set(),
    mistakes: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    hintsLeft: MODES.classic.hints,
    hintsUsed: 0,
    hintIndex: -1,
    hintUntil: 0,
    timeLeft: SCENES[0].time,
    timeTotal: SCENES[0].time,
    elapsed: 0,
    particles: [],
    wrongMarks: [],
    crosshair: { panel: 1, x: 280, y: 210, visible: false },
    stars: loadStars(),
    lastEvent: '',
    lastFind: null,
  };
}

export function currentScene(state) {
  return SCENES[state.sceneIndex];
}

export function remainingCount(state) {
  return currentScene(state).diffs.length - state.found.size;
}

export function startScene(state, index) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  const scene = currentScene(state);
  const mode = MODES[state.mode];
  state.phase = 'play';
  state.found = new Set();
  state.mistakes = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.hintsLeft = mode.hints;
  state.hintsUsed = 0;
  state.hintIndex = -1;
  state.hintUntil = 0;
  state.elapsed = 0;
  state.particles = [];
  state.wrongMarks = [];
  state.timeTotal = state.mode === 'blitz' ? mode.startTime : scene.time;
  state.timeLeft = state.timeTotal;
  state.lastFind = null;
  state.lastEvent = 'start';
  return scene;
}

export function setMode(state, mode) {
  if (!MODES[mode]) return;
  state.mode = mode;
  state.score = 0;
  startScene(state, state.sceneIndex);
}

// One guess at panel coordinates. Returns 'found' | 'miss' | 'already' | 'idle'.
export function guessAt(state, x, y, now) {
  if (state.phase !== 'play') return 'idle';
  const diffs = currentScene(state).diffs;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((diff, i) => {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  const target = diffs[best];
  const reach = Math.max(target.r, 30);
  if (bestDist <= reach) {
    if (state.found.has(best)) return 'already';
    state.found.add(best);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 + (state.streak - 1) * 15;
    state.score += points;
    state.lastFind = { x: target.x, y: target.y, at: now, points, streak: state.streak };
    if (state.mode === 'blitz') {
      state.timeLeft += MODES.blitz.findBonus;
      state.timeTotal = Math.max(state.timeTotal, state.timeLeft);
    }
    if (state.hintIndex === best) state.hintIndex = -1;
    spawnSparkles(state, target.x, target.y, now);
    state.lastEvent = 'found';
    if (remainingCount(state) === 0) finishPlate(state, true);
    return 'found';
  }
  state.mistakes += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - 25);
  if (state.mode !== 'zen') {
    state.timeLeft = Math.max(0, state.timeLeft - MODES[state.mode].missPenalty);
  }
  state.wrongMarks.push({ x, y, until: now + 650 });
  state.lastEvent = 'miss';
  if (state.mode !== 'zen' && state.timeLeft <= 0) finishPlate(state, false);
  return 'miss';
}

// The lantern hint: glows around one unfound difference on both twins.
export function useHint(state, now) {
  if (state.phase !== 'play' || state.hintsLeft <= 0) return -1;
  const unfound = currentScene(state).diffs
    .map((_, i) => i)
    .filter((i) => !state.found.has(i));
  if (!unfound.length) return -1;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - MODES[state.mode].hintCost);
  state.hintIndex = pick;
  state.hintUntil = now + 2400;
  state.lastEvent = 'hint';
  return pick;
}

// Advance the clock by dt seconds. Returns true when time ran out.
export function tickClock(state, dt) {
  if (state.phase !== 'play') return false;
  state.elapsed += dt;
  if (state.mode === 'zen') return false;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    finishPlate(state, false);
    return true;
  }
  return false;
}

export function starsForPlate(state) {
  let stars = 3;
  if (state.mistakes >= 3 || state.hintsUsed >= 2) stars = 2;
  if (state.mistakes >= 6 || state.hintsUsed >= 3) stars = 1;
  return stars;
}

function finishPlate(state, won) {
  state.phase = won ? 'won' : 'lost';
  state.lastEvent = won ? 'won' : 'lost';
  if (won) {
    const scene = currentScene(state);
    const earned = starsForPlate(state);
    if (earned > (state.stars[scene.id] || 0)) {
      state.stars[scene.id] = earned;
      saveStars(state.stars);
    }
    state.score += Math.round(state.mode === 'zen' ? 0 : state.timeLeft) * 2;
  }
}

function spawnSparkles(state, x, y, now) {
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2;
    state.particles.push({
      x, y,
      vx: Math.cos(angle) * (40 + (i % 5) * 16),
      vy: Math.sin(angle) * (40 + (i % 5) * 16) - 24,
      born: now,
      life: 620 + (i % 4) * 90,
    });
  }
}

function loadStars() {
  try {
    return JSON.parse(window.localStorage.getItem('almanac-stars') || '{}');
  } catch (err) {
    return {};
  }
}

function saveStars(stars) {
  try {
    window.localStorage.setItem('almanac-stars', JSON.stringify(stars));
  } catch (err) {
    // Storage may be unavailable on some static hosts; stars just reset.
  }
}

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return mins + ':' + String(secs).padStart(2, '0');
}
