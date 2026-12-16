// render.js — draws both twin plates, found rings, the lantern hint,
// sparkles, wrong marks and the keyboard crosshair onto the canvases.

import { PANEL_W, PANEL_H, ring, disc, star, line } from './paint-kit.js';
import { currentScene, SCENES } from './engine.js';

const EMPTY = new Set();

export function drawPanels(state, leftCanvas, rightCanvas, now) {
  const scene = currentScene(state);
  const allDiffs = new Set(scene.diffs.map((_, i) => i));
  drawOnePanel(state, leftCanvas.getContext('2d'), EMPTY, 0, now);
  drawOnePanel(state, rightCanvas.getContext('2d'), allDiffs, 1, now);
}

function drawOnePanel(state, g, variant, panelIndex, now) {
  const scene = currentScene(state);
  g.clearRect(0, 0, PANEL_W, PANEL_H);
  scene.paint(g, variant);
  drawHintGlow(state, g, now);
  drawFoundRings(state, g, now);
  drawWrongMarks(state, g, now);
  drawSparkles(state, g, now);
  if (state.crosshair.visible && state.crosshair.panel === panelIndex) {
    drawCrosshair(g, state.crosshair.x, state.crosshair.y, now);
  }
  if (state.phase === 'paused') {
    g.fillStyle = 'rgba(14,24,48,0.45)';
    g.fillRect(0, 0, PANEL_W, PANEL_H);
    g.fillStyle = '#ffd98a';
    g.font = 'bold 34px Georgia, serif';
    g.textAlign = 'center';
    g.fillText('Paused — press P to resume', PANEL_W / 2, PANEL_H / 2);
  }
}

// The satisfying mark: a slim double ring that frames the detail
// without hiding it, a star tick, and the points floating up.
function drawFoundRings(state, g, now) {
  const scene = currentScene(state);
  state.found.forEach((i) => {
    const diff = scene.diffs[i];
    const r = Math.min(23, Math.max(15, diff.r * 0.46));
    const pulse = 1 + Math.sin(now / 260 + i) * 0.03;
    ring(g, diff.x, diff.y, r * pulse + 2.5, 'rgba(255,246,216,0.95)', 5.5);
    ring(g, diff.x, diff.y, r * pulse, '#e0a32e', 3.6);
    disc(g, diff.x + r * 0.78, diff.y - r * 0.78, 8.5, '#2e8b8b');
    star(g, diff.x + r * 0.78, diff.y - r * 0.78, 5.5, '#ffffff', 0);
  });
  drawScorePop(state, g, now);
}

function drawScorePop(state, g, now) {
  const pop = state.lastFind;
  if (!pop || now - pop.at > 2400) return;
  const t = (now - pop.at) / 2400;
  const label = '+' + pop.points + (pop.streak >= 3 ? '  streak x' + pop.streak : '');
  const x = Math.max(86, Math.min(PANEL_W - 86, pop.x));
  const y = Math.max(34, pop.y - 34 - t * 24);
  g.save();
  g.globalAlpha = t < 0.55 ? 1 : Math.max(0, 1 - (t - 0.55) / 0.45);
  g.font = 'bold 21px Georgia, serif';
  const w = g.measureText(label).width + 26;
  g.fillStyle = 'rgba(46,36,16,0.82)';
  g.beginPath();
  g.roundRect(x - w / 2, y - 24, w, 32, 16);
  g.fill();
  g.textAlign = 'center';
  g.fillStyle = '#ffd98a';
  g.fillText(label, x, y);
  g.restore();
}

function drawHintGlow(state, g, now) {
  if (state.hintIndex < 0 || now > state.hintUntil) return;
  const diff = currentScene(state).diffs[state.hintIndex];
  const fade = Math.min(1, (state.hintUntil - now) / 500);
  const breathe = 0.75 + Math.sin(now / 180) * 0.25;
  const radius = Math.max(34, Math.min(48, diff.r + 8)) * breathe;
  const grad = g.createRadialGradient(diff.x, diff.y, 4, diff.x, diff.y, radius);
  grad.addColorStop(0, 'rgba(255,226,140,' + (0.42 * fade).toFixed(3) + ')');
  grad.addColorStop(1, 'rgba(255,226,140,0)');
  g.fillStyle = grad;
  g.beginPath();
  g.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
  g.fill();
  ring(g, diff.x, diff.y, radius * 0.82, 'rgba(255,217,138,' + (0.9 * fade).toFixed(3) + ')', 3.5);
}

function drawWrongMarks(state, g, now) {
  state.wrongMarks = state.wrongMarks.filter((mark) => now < mark.until);
  for (const mark of state.wrongMarks) {
    const fade = (mark.until - now) / 650;
    const s = 13;
    g.globalAlpha = Math.max(0, fade);
    line(g, mark.x - s, mark.y - s, mark.x + s, mark.y + s, '#c94f42', 6);
    line(g, mark.x + s, mark.y - s, mark.x - s, mark.y + s, '#c94f42', 6);
    g.globalAlpha = 1;
  }
}

function drawSparkles(state, g, now) {
  state.particles = state.particles.filter((p) => now - p.born < p.life);
  for (const p of state.particles) {
    const t = (now - p.born) / 1000;
    const x = p.x + p.vx * t;
    const y = p.y + p.vy * t + 90 * t * t;
    const fade = 1 - (now - p.born) / p.life;
    g.globalAlpha = Math.max(0, fade);
    star(g, x, y, 5.5, '#ffd98a', now / 300);
    g.globalAlpha = 1;
  }
}

function drawCrosshair(g, x, y, now) {
  const r = 20 + Math.sin(now / 200) * 2;
  ring(g, x, y, r, 'rgba(255,246,216,0.95)', 6);
  ring(g, x, y, r, '#c94f42', 3);
  line(g, x - r - 9, y, x - r + 6, y, '#c94f42', 3);
  line(g, x + r - 6, y, x + r + 9, y, '#c94f42', 3);
  line(g, x, y - r - 9, x, y - r + 6, '#c94f42', 3);
  line(g, x, y + r - 6, x, y + r + 9, '#c94f42', 3);
  disc(g, x, y, 3, '#c94f42');
}

// Miniature plate for the almanac map: the right twin, scaled down.
export function drawMapThumbnail(canvas, sceneIndex) {
  const scene = SCENES[sceneIndex];
  const g = canvas.getContext('2d');
  g.save();
  g.scale(canvas.width / PANEL_W, canvas.height / PANEL_H);
  scene.paint(g, new Set(scene.diffs.map((_, i) => i)));
  g.restore();
}
