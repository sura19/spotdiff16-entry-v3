// main.js — boots The Lighthouse Keeper's Almanac, wires the modules
// together and runs the clock. Deep links stage a plate for sharing:
// ?plate=3&mode=blitz&found=4&hint=1 opens mid-hunt, ready to play.

import {
  SCENES, TOTAL_DIFFS, createState, startScene, setMode, guessAt,
  useHint, tickClock, currentScene, remainingCount,
} from './engine.js';
import { drawPanels } from './render.js';
import { updateHud, showToast, showOverlay, hideOverlay, setMapVisible } from './hud.js';
import { attachInput } from './input.js';
import { playFind, playMiss, playHint, playTick, playWin, playLose, toggleMute } from './audio.js';

const state = createState();
const leftCanvas = document.getElementById('panel-left');
const rightCanvas = document.getElementById('panel-right');
let mapOpen = false;
let lastTickSecond = -1;

function toastForFind() {
  const left = remainingCount(state);
  if (left === 0) return 'Every difference found — the plate is complete!';
  if (left === 1) return 'One last difference hides somewhere…';
  return 'Found! ' + left + ' remaining.';
}

const actions = {
  guess(x, y) {
    const result = guessAt(state, x, y, performance.now());
    if (result === 'found') {
      playFind(state.streak);
      showToast(toastForFind());
    } else if (result === 'miss') {
      playMiss();
      showToast(state.mode === 'zen'
        ? 'Not there — the keeper shakes his head.'
        : 'Not there — time slips away.');
    } else if (result === 'already') {
      showToast('That one is already ringed in the journal.');
    }
    if (state.phase === 'won') playWin();
    if (state.phase === 'lost') playLose();
    refresh();
  },
  hint() {
    const pick = useHint(state, performance.now());
    if (pick >= 0) {
      playHint();
      showToast('The lantern glows near a hidden difference…');
    } else if (state.phase === 'play') {
      showToast('No lantern hints left on this plate.');
    }
    refresh();
  },
  toggleMap() {
    mapOpen = !mapOpen;
    setMapVisible(state, mapOpen, (index) => {
      mapOpen = false;
      setMapVisible(state, false, () => {});
      startScene(state, index);
      hideOverlay();
      showToast(currentScene(state).title + ' — ' + currentScene(state).diffs.length + ' differences to find.');
      refresh();
    });
    refresh();
  },
  togglePause() {
    if (state.phase === 'play') {
      state.phase = 'paused';
      showToast('Paused. The lamp waits.');
    } else if (state.phase === 'paused') {
      state.phase = 'play';
      showToast('Back to the hunt.');
    }
    refresh();
  },
  restart() {
    startScene(state, state.sceneIndex);
    hideOverlay();
    showToast('Plate restarted — fresh eyes, keeper.');
    refresh();
  },
  next() {
    const target = state.phase === 'lost' ? state.sceneIndex : state.sceneIndex + 1;
    startScene(state, target);
    hideOverlay();
    showToast(currentScene(state).title + ' — ' + currentScene(state).diffs.length + ' differences to find.');
    refresh();
  },
  jumpTo(index) {
    if (mapOpen) actions.toggleMap();
    startScene(state, index);
    hideOverlay();
    showToast(currentScene(state).title + ' — ' + currentScene(state).diffs.length + ' differences to find.');
    refresh();
  },
};

function refresh() {
  updateHud(state);
  showOverlay(state);
}

function wireButtons() {
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMode(state, btn.dataset.mode);
      hideOverlay();
      showToast(btn.dataset.mode === 'blitz'
        ? 'Blitz: 75 seconds, +4s per find. Go!'
        : btn.dataset.mode === 'zen'
          ? 'Zen: no clock pressure, just the hunt.'
          : 'Classic: beat the plate clock.');
      refresh();
    });
  });
  document.getElementById('hint-btn').addEventListener('click', actions.hint);
  document.getElementById('restart-btn').addEventListener('click', actions.restart);
  document.getElementById('map-btn').addEventListener('click', actions.toggleMap);
  document.getElementById('map-close').addEventListener('click', actions.toggleMap);
  document.getElementById('overlay-next').addEventListener('click', actions.next);
  document.getElementById('overlay-replay').addEventListener('click', actions.restart);
  document.getElementById('overlay-map').addEventListener('click', actions.toggleMap);
  document.getElementById('sound-btn').addEventListener('click', (event) => {
    const muted = toggleMute();
    event.currentTarget.textContent = muted ? 'Sound off' : 'Sound on';
  });
}

// Optional deep-link staging: ?plate=1..12&mode=classic|blitz|zen
// &found=N (or &found=0,2,4 for chosen ones) pre-rings differences,
// &hint=1 lights the lantern,
// &view=map opens the almanac map, &time=S sets the clock.
function applyDeepLink() {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get('mode');
  if (mode) state.mode = ['classic', 'blitz', 'zen'].includes(mode) ? mode : 'classic';
  const plate = Number(params.get('plate') || '1');
  startScene(state, Number.isFinite(plate) ? plate - 1 : 0);
  const diffs = currentScene(state).diffs;
  const foundParam = params.get('found') || '0';
  const foundList = foundParam.includes(',')
    ? foundParam.split(',').map(Number).filter((i) => i >= 0 && i < diffs.length)
    : Array.from({ length: Math.min(Math.max(0, Number(foundParam) || 0), diffs.length - 1) }, (_, i) => i);
  const foundWanted = foundList.length;
  foundList.forEach((i, k) => {
    state.found.add(i);
    state.score += 100 + k * 15;
  });
  state.streak = Math.min(foundWanted, 9);
  state.bestStreak = state.streak;
  if (foundList.length) {
    const last = diffs[foundList[foundList.length - 1]];
    state.lastFind = {
      x: last.x, y: last.y, at: performance.now() - 150,
      points: 100 + (foundList.length - 1) * 15, streak: state.streak,
    };
  }
  const timeWanted = Number(params.get('time') || '0');
  if (timeWanted > 0 && state.mode !== 'zen') {
    state.timeLeft = timeWanted;
    state.timeTotal = Math.max(state.timeTotal, timeWanted);
  }
  if (params.get('hint') === '1') {
    state.hintIndex = diffs.findIndex((_, i) => !state.found.has(i));
    state.hintUntil = performance.now() + 60 * 1000;
    state.hintsLeft = Math.max(0, state.hintsLeft - 1);
    state.hintsUsed = 1;
  }
  if (params.get('view') === 'map') {
    mapOpen = true;
    setMapVisible(state, true, (index) => actions.jumpTo(index));
  }
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!mapOpen) {
    const wasPlaying = state.phase === 'play';
    tickClock(state, dt);
    if (wasPlaying && state.phase === 'lost') {
      playLose();
      showToast('Time is up — the plate keeps its secrets.');
    }
    if (state.mode !== 'zen' && state.phase === 'play' && state.timeLeft <= 10) {
      const second = Math.ceil(state.timeLeft);
      if (second !== lastTickSecond) {
        lastTickSecond = second;
        playTick();
      }
    }
    drawPanels(state, leftCanvas, rightCanvas, now);
  }
  updateHud(state);
  requestAnimationFrame(frame);
}

wireButtons();
attachInput(state, leftCanvas, rightCanvas, actions);
applyDeepLink();
refresh();
showToast('Welcome, keeper. ' + TOTAL_DIFFS + ' differences hide across ' +
  SCENES.length + ' plates — click one to ring it.');
requestAnimationFrame(frame);

// A small handle for automated play-testing of the real game.
window.__almanac = { state, actions, SCENES, TOTAL_DIFFS };
