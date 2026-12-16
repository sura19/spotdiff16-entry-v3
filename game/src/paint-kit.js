// paint-kit.js — shared drawing helpers for every almanac scene.
// All art is procedural canvas work: no images, no fonts, no network.
// Panel coordinate space is always 560 x 420.

export const PANEL_W = 560;
export const PANEL_H = 420;

// Deterministic pseudo-random generator so both panels share identical
// scatter (stars, pebbles, plank grain) unless a difference changes it.
export function seededRandom(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyGradient(g, top, middle, bottom) {
  const grad = g.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, middle);
  grad.addColorStop(1, bottom);
  g.fillStyle = grad;
  g.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function disc(g, x, y, r, color) {
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

export function ring(g, x, y, r, color, width) {
  g.strokeStyle = color;
  g.lineWidth = width || 3;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
}

export function box(g, x, y, w, h, color) {
  g.fillStyle = color;
  g.fillRect(x, y, w, h);
}

export function roundBox(g, x, y, w, h, r, color) {
  g.fillStyle = color;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

export function triangle(g, x1, y1, x2, y2, x3, y3, color) {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.lineTo(x3, y3);
  g.closePath();
  g.fill();
}

export function line(g, x1, y1, x2, y2, color, width) {
  g.strokeStyle = color;
  g.lineWidth = width || 2;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
}

export function ellipse(g, x, y, rx, ry, color, rotation) {
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(x, y, rx, ry, rotation || 0, 0, Math.PI * 2);
  g.fill();
}

// A five-pointed star, used for sky stars, brass badges and win sparkles.
export function star(g, x, y, r, color, rotation) {
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (rotation || -Math.PI / 2) + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.closePath();
  g.fill();
}

// A gull drawn as two swept arcs; flip mirrors the wingbeat.
export function gull(g, x, y, size, color, flip) {
  g.strokeStyle = color;
  g.lineWidth = Math.max(2, size * 0.16);
  g.lineCap = 'round';
  const f = flip ? -1 : 1;
  g.beginPath();
  g.moveTo(x - size, y + size * 0.25 * f);
  g.quadraticCurveTo(x - size * 0.45, y - size * 0.55 * f, x, y);
  g.quadraticCurveTo(x + size * 0.45, y - size * 0.55 * f, x + size, y + size * 0.25 * f);
  g.stroke();
}

export function cloud(g, x, y, scale, color) {
  g.fillStyle = color;
  const puffs = [[0, 0, 34], [-30, 6, 24], [30, 6, 26], [-12, -12, 24], [16, -10, 22]];
  for (const [dx, dy, r] of puffs) {
    g.beginPath();
    g.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
    g.fill();
  }
  g.fillRect(x - 52 * scale, y, 104 * scale, 14 * scale);
}

// Rows of wave crests across a sea band.
export function waveRows(g, y0, y1, color, seed, rows) {
  const rnd = seededRandom(seed);
  g.strokeStyle = color;
  g.lineWidth = 2.4;
  g.lineCap = 'round';
  for (let row = 0; row < rows; row++) {
    const y = y0 + ((y1 - y0) * row) / Math.max(1, rows - 1);
    let x = -10 + rnd() * 30;
    while (x < PANEL_W + 10) {
      const w = 22 + rnd() * 30;
      g.beginPath();
      g.arc(x + w / 2, y, w / 2, Math.PI * 1.08, Math.PI * 1.92);
      g.stroke();
      x += w + 14 + rnd() * 26;
    }
  }
}

export function scatterDots(g, count, seed, color, x0, y0, x1, y1, rMin, rMax) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = x0 + rnd() * (x1 - x0);
    const y = y0 + rnd() * (y1 - y0);
    disc(g, x, y, rMin + rnd() * (rMax - rMin), color);
  }
}

export function scatterStars(g, count, seed, color, yMax) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = 8 + rnd() * (PANEL_W - 16);
    const y = 8 + rnd() * yMax;
    star(g, x, y, 2.2 + rnd() * 3.4, color, rnd() * Math.PI);
  }
}

// A striped lighthouse tower with gallery, lamp room and door.
// opts: { x, baseY, height, stripeA, stripeB, stripes, lampColor, beam }
export function lighthouse(g, opts) {
  const { x, baseY, height } = opts;
  const wBot = height * 0.30;
  const wTop = height * 0.20;
  const topY = baseY - height;
  const stripes = opts.stripes || 5;
  for (let i = 0; i < stripes; i++) {
    const t0 = i / stripes;
    const t1 = (i + 1) / stripes;
    const y0 = baseY - height * t0;
    const y1 = baseY - height * t1;
    const hw0 = (wBot + (wTop - wBot) * t0) / 2;
    const hw1 = (wBot + (wTop - wBot) * t1) / 2;
    g.fillStyle = i % 2 === 0 ? opts.stripeA : opts.stripeB;
    g.beginPath();
    g.moveTo(x - hw0, y0);
    g.lineTo(x + hw0, y0);
    g.lineTo(x + hw1, y1);
    g.lineTo(x - hw1, y1);
    g.closePath();
    g.fill();
  }
  // gallery deck and railing
  box(g, x - wTop * 0.78, topY - 8, wTop * 1.56, 9, '#2e3440');
  for (let i = 0; i < 7; i++) {
    const rx = x - wTop * 0.72 + (i * wTop * 1.44) / 6;
    line(g, rx, topY - 8, rx, topY - 24, '#2e3440', 2.4);
  }
  line(g, x - wTop * 0.78, topY - 24, x + wTop * 0.78, topY - 24, '#2e3440', 3);
  // lamp room
  const lampW = wTop * 0.92;
  const lampH = height * 0.17;
  box(g, x - lampW / 2, topY - 24 - lampH, lampW, lampH, '#ffd98a');
  for (let i = 0; i <= 4; i++) {
    const mx = x - lampW / 2 + (i * lampW) / 4;
    line(g, mx, topY - 24 - lampH, mx, topY - 24, '#2e3440', 3);
  }
  disc(g, x, topY - 24 - lampH / 2, lampH * 0.30, opts.lampColor || '#fff3c4');
  triangle(g, x - lampW * 0.72, topY - 24 - lampH, x + lampW * 0.72, topY - 24 - lampH,
    x, topY - 24 - lampH - height * 0.13, '#37404f');
  disc(g, x, topY - 24 - lampH - height * 0.13, 4, '#c94f42');
  if (opts.beam) {
    g.fillStyle = 'rgba(255, 226, 140, 0.20)';
    g.beginPath();
    g.moveTo(x, topY - 24 - lampH / 2);
    g.lineTo(x + opts.beam * 330, topY - 90);
    g.lineTo(x + opts.beam * 330, topY + 30);
    g.closePath();
    g.fill();
  }
  // door and two windows
  roundBox(g, x - 11, baseY - 44, 22, 44, 10, '#37404f');
  disc(g, x + 6, baseY - 22, 2.6, '#ffd98a');
  for (const wy of [0.42, 0.68]) {
    const y = baseY - height * wy;
    roundBox(g, x - 8, y - 11, 16, 22, 7, '#ffe9b0');
    line(g, x, y - 11, x, y + 11, '#37404f', 2);
  }
}

// A little fishing boat: hull, mast, sail or lamp, crates.
export function fishingBoat(g, x, y, scale, hull, sailColor, opts) {
  const o = opts || {};
  g.save();
  g.translate(x, y);
  g.scale(scale * (o.flip ? -1 : 1), scale);
  g.fillStyle = hull;
  g.beginPath();
  g.moveTo(-52, 0);
  g.lineTo(52, 0);
  g.lineTo(38, 24);
  g.lineTo(-34, 24);
  g.closePath();
  g.fill();
  box(g, -54, -6, 108, 8, '#5b4232');
  line(g, 0, -4, 0, -78, '#5b4232', 4);
  if (sailColor) {
    triangle(g, 3, -76, 3, -10, 42, -10, sailColor);
    triangle(g, -3, -70, -3, -10, -34, -10, sailColor);
  }
  if (o.flag) triangle(g, 0, -78, 0, -64, 22, -71, o.flag);
  if (o.lamp) {
    disc(g, 0, -84, 10, 'rgba(255,217,138,0.35)');
    disc(g, 0, -84, 5, '#ffd98a');
  }
  box(g, -40, -20, 20, 14, '#8a6a4a');
  box(g, 18, -18, 16, 12, '#a37c52');
  disc(g, -30, 8, 4, '#f4ead8');
  disc(g, -12, 10, 4, '#f4ead8');
  disc(g, 8, 10, 4, '#f4ead8');
  g.restore();
}

// A sitting cat silhouette with tail curl; collar color is a classic diff.
export function cat(g, x, y, scale, fur, collar) {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  ellipse(g, 0, 0, 20, 15, fur);
  disc(g, -13, -16, 12, fur);
  triangle(g, -23, -24, -19, -36, -13, -26, fur);
  triangle(g, -10, -27, -4, -37, -2, -24, fur);
  g.strokeStyle = fur;
  g.lineWidth = 6;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(17, 6);
  g.quadraticCurveTo(34, 2, 30, -16);
  g.stroke();
  if (collar) {
    g.strokeStyle = collar;
    g.lineWidth = 4;
    g.beginPath();
    g.arc(-13, -9, 10, Math.PI * 0.15, Math.PI * 0.85);
    g.stroke();
    disc(g, -13, 2, 3.4, '#ffd98a');
  }
  disc(g, -17, -17, 1.8, '#1d2733');
  disc(g, -9, -17, 1.8, '#1d2733');
  g.restore();
}

// A potted plant with a few leaves and optional flowers.
export function pottedPlant(g, x, y, scale, pot, leaf, flower) {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  const rnd = seededRandom(77);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (rnd() - 0.5) * 1.9;
    const len = 26 + rnd() * 22;
    const ex = Math.cos(a) * len;
    const ey = -8 + Math.sin(a) * len;
    line(g, 0, -8, ex, ey, leaf, 3);
    ellipse(g, ex, ey, 8, 4.4, leaf, a);
    if (flower && i % 3 === 0) disc(g, ex, ey, 4.6, flower);
  }
  g.fillStyle = pot;
  g.beginPath();
  g.moveTo(-17, -10);
  g.lineTo(17, -10);
  g.lineTo(12, 16);
  g.lineTo(-12, 16);
  g.closePath();
  g.fill();
  box(g, -19, -16, 38, 8, pot);
  g.restore();
}

// A hanging lantern with a warm glow; lit=false draws it dark.
export function lantern(g, x, y, scale, lit, frame) {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  if (lit) disc(g, 0, 0, 30, 'rgba(255,205,110,0.28)');
  line(g, 0, -34, 0, -18, frame || '#37404f', 3);
  roundBox(g, -13, -18, 26, 36, 6, lit ? '#ffe1a0' : '#8b93a1');
  g.strokeStyle = frame || '#37404f';
  g.lineWidth = 3;
  g.beginPath();
  g.roundRect(-13, -18, 26, 36, 6);
  g.stroke();
  line(g, -13, -6, 13, -6, frame || '#37404f', 2);
  line(g, -13, 8, 13, 8, frame || '#37404f', 2);
  if (lit) ellipse(g, 0, 2, 5, 9, '#ff9d45');
  box(g, -16, 18, 32, 5, frame || '#37404f');
  g.restore();
}

// A book with spine bands; used on shelves and desks.
export function book(g, x, y, w, h, cover, band) {
  roundBox(g, x, y, w, h, 2, cover);
  box(g, x + 2, y + 6, w - 4, 3, band || '#f4ead8');
  box(g, x + 2, y + h - 10, w - 4, 3, band || '#f4ead8');
}

// A preserving jar with contents and a lid.
export function jar(g, x, y, w, h, contents, lid) {
  roundBox(g, x, y, w, h, 6, 'rgba(235,245,248,0.85)');
  roundBox(g, x + 3, y + h * 0.30, w - 6, h * 0.64, 5, contents);
  box(g, x - 1, y - 7, w + 2, 9, lid);
  disc(g, x + w * 0.32, y + h * 0.55, 3, 'rgba(255,255,255,0.55)');
  disc(g, x + w * 0.62, y + h * 0.72, 2.4, 'rgba(255,255,255,0.45)');
}

// A mug with handle and steam curls.
export function mug(g, x, y, scale, color, steam) {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  roundBox(g, -14, -12, 28, 26, 4, color);
  g.strokeStyle = color;
  g.lineWidth = 5;
  g.beginPath();
  g.arc(17, 1, 8, -Math.PI / 2, Math.PI / 2);
  g.stroke();
  ellipse(g, 0, -12, 14, 4, '#6b4632');
  if (steam) {
    g.strokeStyle = 'rgba(120,130,145,0.75)';
    g.lineWidth = 2.6;
    for (const dx of [-6, 4]) {
      g.beginPath();
      g.moveTo(dx, -20);
      g.quadraticCurveTo(dx - 5, -30, dx, -40);
      g.stroke();
    }
  }
  g.restore();
}

// Wooden planks with grain, for floors, docks and boathouse walls.
export function planks(g, x, y, w, h, base, dark, vertical, seed) {
  box(g, x, y, w, h, base);
  const rnd = seededRandom(seed || 5);
  g.strokeStyle = dark;
  g.lineWidth = 2;
  const step = 34;
  if (vertical) {
    for (let px = x + step; px < x + w; px += step) line(g, px, y, px, y + h, dark, 2);
    for (let i = 0; i < w / 9; i++) {
      const gx = x + rnd() * w;
      const gy = y + rnd() * h;
      line(g, gx, gy, gx, gy + 16 + rnd() * 30, dark, 1.2);
    }
  } else {
    for (let py = y + step; py < y + h; py += step) line(g, x, py, x + w, py, dark, 2);
    for (let i = 0; i < h / 9; i++) {
      const gx = x + rnd() * w;
      const gy = y + rnd() * h;
      line(g, gx, gy, gx + 18 + rnd() * 34, gy, dark, 1.2);
    }
  }
}

// A round window with cross frame and a view color.
export function roundWindow(g, x, y, r, view, frame) {
  disc(g, x, y, r + 6, frame || '#37404f');
  disc(g, x, y, r, view);
  line(g, x - r, y, x + r, y, frame || '#37404f', 4);
  line(g, x, y - r, x, y + r, frame || '#37404f', 4);
}
