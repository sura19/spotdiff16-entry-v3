// input.js — mouse clicks on either twin and full keyboard hunting.
// Callbacks come from main.js so this module stays free of game rules.

import { PANEL_W, PANEL_H } from './paint-kit.js';

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

export function attachInput(state, leftCanvas, rightCanvas, actions) {
  const panels = [leftCanvas, rightCanvas];
  panels.forEach((canvas, panelIndex) => {
    canvas.addEventListener('pointerdown', (event) => {
      const point = panelPoint(canvas, event);
      state.crosshair = { panel: panelIndex, x: point.x, y: point.y, visible: true };
      actions.guess(point.x, point.y);
    });
    canvas.addEventListener('pointermove', (event) => {
      if (!state.crosshair.visible) return;
      const point = panelPoint(canvas, event);
      state.crosshair = { panel: panelIndex, x: point.x, y: point.y, visible: true };
    });
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const cross = state.crosshair;
    const step = event.shiftKey ? 6 : 18;
    if (key === 'arrowleft' || key === 'arrowright' || key === 'arrowup' || key === 'arrowdown') {
      event.preventDefault();
      cross.visible = true;
      if (key === 'arrowleft') cross.x = Math.max(8, cross.x - step);
      if (key === 'arrowright') cross.x = Math.min(PANEL_W - 8, cross.x + step);
      if (key === 'arrowup') cross.y = Math.max(8, cross.y - step);
      if (key === 'arrowdown') cross.y = Math.min(PANEL_H - 8, cross.y + step);
    } else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      cross.visible = true;
      actions.guess(cross.x, cross.y);
    } else if (key === 'tab') {
      event.preventDefault();
      cross.visible = true;
      cross.panel = cross.panel === 0 ? 1 : 0;
    } else if (key === 'h') {
      actions.hint();
    } else if (key === 'm') {
      actions.toggleMap();
    } else if (key === 'p') {
      actions.togglePause();
    } else if (key === 'r') {
      actions.restart();
    } else if (key === 'n') {
      actions.next();
    } else if (/^[1-9]$/.test(key)) {
      actions.jumpTo(Number(key) - 1);
    } else if (key === '0') {
      actions.jumpTo(9);
    } else if (key === '-') {
      actions.jumpTo(10);
    } else if (key === '=') {
      actions.jumpTo(11);
    }
  });
}
