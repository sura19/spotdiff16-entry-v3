// hud.js — DOM status: counter, timer bar, score, journal chips,
// the win/lose overlay and the almanac map cards.

import { SCENES, MODES, currentScene, remainingCount, formatClock, starsForPlate } from './engine.js';
import { drawMapThumbnail } from './render.js';

const el = (id) => document.getElementById(id);

export function updateHud(state) {
  const scene = currentScene(state);
  el('scene-rank').textContent = scene.rank + ' · ' + MODES[state.mode].label;
  el('scene-title').textContent = scene.title;
  el('scene-count').textContent =
    'Plate ' + (state.sceneIndex + 1) + ' of ' + SCENES.length + ' — ' + scene.blurb;
  el('remaining-count').textContent = String(remainingCount(state));
  el('remaining-word').textContent = remainingCount(state) === 1 ? 'remaining!' : 'remaining';
  el('found-pips').textContent =
    '●'.repeat(state.found.size) + '○'.repeat(remainingCount(state));
  el('score-value').textContent = String(state.score);
  el('streak-value').textContent = String(state.streak);
  el('miss-value').textContent = String(state.mistakes);
  el('hint-count').textContent = String(state.hintsLeft);
  el('hint-btn').disabled = state.hintsLeft <= 0 || state.phase !== 'play';
  updateTimer(state);
  updateJournal(state);
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.mode === state.mode);
  });
}

function updateTimer(state) {
  const clock = el('timer-clock');
  const fill = el('timer-fill');
  if (state.mode === 'zen') {
    el('timer-label').textContent = 'Zen time';
    clock.textContent = formatClock(state.elapsed);
    clock.classList.remove('is-low');
    fill.style.width = '100%';
    fill.classList.remove('is-low');
    return;
  }
  el('timer-label').textContent = state.mode === 'blitz' ? 'Blitz clock (+4s a find)' : 'Time';
  clock.textContent = formatClock(state.timeLeft);
  const low = state.timeLeft <= 20 && state.phase === 'play';
  clock.classList.toggle('is-low', low);
  fill.classList.toggle('is-low', low);
  const pct = state.timeTotal > 0 ? (state.timeLeft / state.timeTotal) * 100 : 0;
  fill.style.width = Math.max(0, Math.min(100, pct)) + '%';
}

function updateJournal(state) {
  const scene = currentScene(state);
  const chips = el('journal-chips');
  const signature = state.sceneIndex + ':' + [...state.found].sort().join(',');
  if (chips.dataset.signature === signature) return;
  chips.dataset.signature = signature;
  chips.innerHTML = '';
  scene.diffs.forEach((diff, i) => {
    const chip = document.createElement('span');
    if (state.found.has(i)) {
      chip.className = 'chip';
      chip.textContent = '✓ ' + diff.label;
    } else {
      chip.className = 'chip is-hidden';
      chip.textContent = '? hidden ' + (i + 1);
    }
    chips.appendChild(chip);
  });
}

export function showToast(message) {
  el('toast').textContent = message;
}

export function showOverlay(state) {
  const overlay = el('overlay');
  if (state.phase !== 'won' && state.phase !== 'lost') {
    overlay.hidden = true;
    return;
  }
  const scene = currentScene(state);
  overlay.hidden = false;
  if (state.phase === 'won') {
    const stars = starsForPlate(state);
    el('overlay-title').textContent = 'Plate complete — ' + scene.title;
    el('overlay-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    el('overlay-text').textContent =
      'All ' + scene.diffs.length + ' differences found in ' + formatClock(state.elapsed) +
      ' with ' + state.mistakes + ' miss' + (state.mistakes === 1 ? '' : 'es') +
      ' and ' + state.hintsUsed + ' lantern hint' + (state.hintsUsed === 1 ? '' : 's') +
      '. Best streak ' + state.bestStreak + '. Score ' + state.score + '.';
    el('overlay-next').textContent =
      state.sceneIndex === SCENES.length - 1 ? 'Back to plate 1' : 'Next plate: ' + SCENES[state.sceneIndex + 1].title;
  } else {
    el('overlay-title').textContent = 'The lamp burns low…';
    el('overlay-stars').textContent = '☆☆☆';
    el('overlay-text').textContent =
      remainingCount(state) + ' difference' + (remainingCount(state) === 1 ? '' : 's') +
      ' still hide in ' + scene.title + '. The keeper believes in you — try the plate again.';
    el('overlay-next').textContent = 'Try this plate again';
  }
}

export function hideOverlay() {
  el('overlay').hidden = true;
}

// Build the map cards once; refresh stars and the current marker on open.
export function buildMap(state, onPick) {
  const grid = el('map-grid');
  grid.innerHTML = '';
  SCENES.forEach((scene, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'map-card' + (index === state.sceneIndex ? ' is-current' : '');
    const thumb = document.createElement('canvas');
    thumb.width = 280;
    thumb.height = 210;
    card.appendChild(thumb);
    drawMapThumbnail(thumb, index);
    const title = document.createElement('span');
    title.className = 'map-title';
    title.textContent = (index + 1) + '. ' + scene.title;
    card.appendChild(title);
    const meta = document.createElement('span');
    meta.className = 'map-meta';
    meta.textContent = scene.rank + ' · ' + scene.diffs.length + ' differences · ' +
      formatClock(scene.time) + ' in Classic';
    card.appendChild(meta);
    const stars = document.createElement('span');
    stars.className = 'map-stars';
    const earned = state.stars[scene.id] || 0;
    stars.textContent = '★'.repeat(earned) + '☆'.repeat(3 - earned);
    card.appendChild(stars);
    card.addEventListener('click', () => onPick(index));
    grid.appendChild(card);
  });
}

export function setMapVisible(state, visible, onPick) {
  el('map-view').hidden = !visible;
  el('stage').style.display = visible ? 'none' : '';
  el('journal').style.display = visible ? 'none' : '';
  el('keys-line').style.display = visible ? 'none' : '';
  if (visible) buildMap(state, onPick);
}
