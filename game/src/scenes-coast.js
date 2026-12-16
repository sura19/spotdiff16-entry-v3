// scenes-coast.js — the four outdoor plates of the keeper's almanac:
// first light, tidepools, the boathouse and the storm watch.
// Each paint(g, v) draws the left picture when v is empty and the right
// picture when v holds every difference index; a single index in v
// flips exactly one detail, which is how differences stay fair.

import {
  PANEL_W, PANEL_H, skyGradient, disc, ring, box, roundBox, triangle,
  line, ellipse, star, gull, cloud, waveRows, scatterDots, scatterStars,
  lighthouse, fishingBoat, cat, lantern, planks, seededRandom,
} from './paint-kit.js';


// --- v2 harbour dressing: layered foreground props both twins share ---
function crate(g, x, y, w, h, tone) {
  box(g, x, y, w, h, tone);
  g.strokeStyle = 'rgba(74,54,36,0.75)'; g.lineWidth = 3;
  g.strokeRect(x + 2, y + 2, w - 4, h - 4);
  line(g, x, y, x + w, y + h, 'rgba(74,54,36,0.55)', 3);
  line(g, x + w, y, x, y + h, 'rgba(74,54,36,0.55)', 3);
}
function barrel(g, x, y, tone, band) {
  roundBox(g, x, y, 34, 46, 9, tone);
  box(g, x, y + 9, 34, 6, band); box(g, x, y + 31, 34, 6, band);
  ellipse(g, x + 17, y + 3, 15, 5, 'rgba(255,244,224,0.55)');
}
function ropeCoil(g, x, y, tone) {
  for (let i = 3; i >= 1; i--) ring(g, x, y, i * 8, tone, 4.5);
}
function pennantString(g, x1, y1, x2, y2, flipIndex, flipColor) {
  const cols = ['#c94f42', '#e0a32e', '#2e8b8b', '#f2e6cf', '#3d7ea6', '#c94f7c'];
  g.strokeStyle = 'rgba(46,52,64,0.8)'; g.lineWidth = 2.4;
  g.beginPath(); g.moveTo(x1, y1);
  g.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 30, x2, y2); g.stroke();
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 30) + t * t * y2;
    triangle(g, x - 9, y, x + 9, y, x, y + 20, i === flipIndex ? flipColor : cols[i % cols.length]);
  }
}
function harbourCottage(g, x, y, w, wall, roof) {
  box(g, x, y, w, w * 0.62, wall);
  triangle(g, x - 5, y, x + w + 5, y, x + w / 2, y - w * 0.42, roof);
  roundBox(g, x + w * 0.16, y + w * 0.18, w * 0.2, w * 0.2, 2, '#ffd98a');
  roundBox(g, x + w * 0.62, y + w * 0.18, w * 0.2, w * 0.2, 2, '#fff3c4');
  box(g, x + w * 0.42, y + w * 0.34, w * 0.17, w * 0.28, '#4a6b8a');
}

// ---------------------------------------------------------------- scene 1
function paintFirstLight(g, v) {
  skyGradient(g, '#7fb2d9', '#f6c98b', '#f9e3b8');
  disc(g, 452, 96, 46, 'rgba(255,214,140,0.45)');
  disc(g, 452, 96, 30, v.has(0) ? '#ffb35c' : '#ffd98a');
  cloud(g, 96, 62, 0.9, 'rgba(255,244,224,0.92)');
  if (!v.has(1)) cloud(g, 318, 52, 0.7, 'rgba(255,244,224,0.85)');
  cloud(g, 492, 168, 0.55, 'rgba(255,238,214,0.8)');
  // dawn rays, a far headland and a harbour village on the horizon
  for (let i = 0; i < 7; i++) {
    const a = 2.55 + i * 0.24;
    line(g, 452 + Math.cos(a) * 52, 96 + Math.sin(a) * 52,
      452 + Math.cos(a) * 118, 96 + Math.sin(a) * 118, 'rgba(255,214,140,0.35)', 7);
  }
  cloud(g, 352, 118, 0.5, 'rgba(255,244,224,0.75)');
  cloud(g, 66, 150, 0.55, 'rgba(255,238,214,0.8)');
  g.fillStyle = 'rgba(90,110,140,0.55)';
  g.beginPath(); g.moveTo(300, 262); g.lineTo(392, 228); g.lineTo(486, 244);
  g.lineTo(560, 262); g.closePath(); g.fill();
  harbourCottage(g, 398, 232, 34, '#e8dcc4', '#8a4b3a');
  harbourCottage(g, 440, 238, 28, '#f2e6cf', '#4a6b8a');
  harbourCottage(g, 476, 230, 38, '#e2d2b2', '#a8433a');
  for (const [gx, gy, gs] of [[238, 66, 10], [282, 88, 9], [196, 150, 9], [516, 112, 10], [372, 158, 8]]) {
    gull(g, gx, gy, gs, 'rgba(51,80,107,0.85)', gx % 2 === 0);
  }
  gull(g, 210, 84, 17, '#33506b', false);
  gull(g, 262, 112, 13, '#33506b', true);
  if (v.has(2)) gull(g, 92, 196, 13, '#33506b', false);
  // sea
  box(g, 0, 262, PANEL_W, PANEL_H - 262, '#2e7d9b');
  box(g, 0, 262, PANEL_W, 10, '#57a8c4');
  waveRows(g, 292, 404, 'rgba(220,242,250,0.75)', 41, 4);
  // sun path on the water
  const rnd = seededRandom(9);
  for (let i = 0; i < 26; i++) {
    const y = 276 + rnd() * 128;
    const w = 12 + rnd() * 34;
    box(g, 452 - w / 2 + (rnd() - 0.5) * 44, y, w, 3.4, 'rgba(255,214,140,0.65)');
  }
  // rocky headland
  g.fillStyle = '#5d6b7a';
  g.beginPath();
  g.moveTo(0, 420);
  g.lineTo(0, 330);
  g.lineTo(70, 306);
  g.lineTo(150, 318);
  g.lineTo(238, 344);
  g.lineTo(286, 392);
  g.lineTo(300, 420);
  g.closePath();
  g.fill();
  g.fillStyle = '#4a5766';
  g.beginPath();
  g.moveTo(0, 420);
  g.lineTo(0, 366);
  g.lineTo(96, 344);
  g.lineTo(196, 372);
  g.lineTo(252, 420);
  g.closePath();
  g.fill();
  scatterDots(g, 40, 31, 'rgba(255,255,255,0.20)', 6, 330, 280, 412, 1.4, 3.2);
  // grass tufts on the headland
  for (const [gx, gy] of [[52, 322], [196, 330], [238, 352], [110, 318]]) {
    for (let i = -2; i <= 2; i++) line(g, gx, gy, gx + i * 5, gy - 13, '#5f9e6e', 2.4);
  }
  lighthouse(g, {
    x: 148, baseY: 326, height: 218,
    stripeA: '#c94f42', stripeB: '#f7f1e3', stripes: v.has(3) ? 6 : 5,
    lampColor: '#fff3c4', beam: 0,
  });
  // keeper's cottage
  box(g, 206, 316, 74, 46, '#f2e6cf');
  triangle(g, 198, 318, 288, 318, 243, 288, '#8a4b3a');
  box(g, 256, 292, 12, 22, '#a9715c');
  roundBox(g, 218, 330, 17, 17, 3, v.has(4) ? '#5b7d99' : '#ffd98a');
  line(g, 226.5, 330, 226.5, 347, '#37404f', 2);
  roundBox(g, 248, 332, 15, 30, 6, '#4a6b8a');
  disc(g, 259, 348, 2.2, '#ffd98a');
  // path of stepping stones
  for (let i = 0; i < 5; i++) ellipse(g, 196 - i * 22, 372 + i * 9, 13, 5, '#8b98a8');
  if (!v.has(5)) cat(g, 84, 356, 0.85, '#2e3440', '#c94f42');
  // fishing boat heading out
  fishingBoat(g, 428, 316, 1.05, '#b5533c', v.has(6) ? '#f2e6cf' : '#f7f1e3', {
    flag: v.has(8) ? '#2e8b8b' : '#c94f42', lamp: false,
  });
  if (v.has(6)) {
    // a teal band across the mainsail
    triangle(g, 434, 262, 434, 292, 458, 292, '#2e8b8b');
  }
  // channel buoy
  ellipse(g, 330, 372, 26, 6, 'rgba(255,255,255,0.35)');
  triangle(g, 318, 370, 342, 370, 330, 336, v.has(7) ? '#c94f42' : '#e0a32e');
  box(g, 323, 352, 14, 6, '#f7f1e3');
  disc(g, 330, 332, 4.5, '#c94f42');
  // a second, distant sail and a rowboat tucked by the rocks
  fishingBoat(g, 356, 282, 0.42, '#4a6b8a', '#f7f1e3', { flag: '#e0a32e', lamp: false });
  ellipse(g, 316, 398, 40, 10, '#8a4b3a');
  box(g, 282, 386, 68, 9, '#a9715c');
  line(g, 300, 390, 268, 406, '#6b5138', 5);
  line(g, 334, 390, 362, 404, '#6b5138', 5);
  // jetty foreground: planks, posts, crates, barrels, rope, gulls
  planks(g, 398, 398, 162, 22, '#8a6a4a', '#6b5138', false, 7);
  for (const px of [412, 468, 524]) box(g, px, 392, 10, 28, '#5d4630');
  crate(g, 478, 362, 44, 38, '#c9a86a');
  crate(g, 486, 330, 34, 32, '#b5533c');
  barrel(g, 438, 356, '#7a5a3a', '#37404f');
  ropeCoil(g, 416, 388, '#d9c9a3');
  // the morning catch: three fish in the top crate, one may slip away
  for (let i = 0; i < (v.has(10) ? 2 : 3); i++) {
    ellipse(g, 494 + i * 11, 328, 9, 4.5, '#a8c8dc');
    triangle(g, 486 + i * 11, 328, 478 + i * 11, 322, 478 + i * 11, 334, '#7fb2d9');
  }
  gull(g, 417, 384, 11, '#f7f1e3', false);
  gull(g, 529, 384, 10, '#f7f1e3', true);
  // bunting from the cottage chimney to a harbour pole, signpost below
  box(g, 292, 300, 6, 92, '#6b5138');
  pennantString(g, 262, 294, 295, 302, v.has(9) ? 4 : -1, '#2e8b8b');
  box(g, 24, 286, 6, 58, '#6b5138');
  pennantString(g, 27, 288, 118, 306, -1, '#2e8b8b');
  // flower drifts and fence along the keeper's path
  for (const [fx, fy, fc] of [[40, 330, '#e58bb1'], [66, 340, '#ffd98a'], [176, 342, '#c94f7c'],
    [206, 356, '#e58bb1'], [128, 332, '#ffd98a'], [252, 368, '#f2e6cf']]) {
    disc(g, fx, fy, 5, fc); disc(g, fx + 9, fy + 4, 4, fc); disc(g, fx - 8, fy + 5, 4, '#5f9e6e');
  }
  for (let i = 0; i < 5; i++) {
    box(g, 196 - i * 24, 356 + i * 8, 5, 20, '#8a6a4a');
  }
  line(g, 92, 384, 200, 362, '#8a6a4a', 4);
}

// ---------------------------------------------------------------- scene 4
function crab(g, x, y, scale, shell, claws) {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      line(g, side * 14, 4 + i * 3, side * (30 + i * 3), 12 + i * 5, shell, 4);
    }
  }
  ellipse(g, 0, 0, 21, 14, shell);
  ellipse(g, 0, -3, 15, 9, 'rgba(255,255,255,0.22)');
  if (claws >= 1) disc(g, -27, -12, 9, shell);
  if (claws >= 2) disc(g, 27, -12, 9, shell);
  line(g, -7, -11, -9, -20, shell, 3);
  line(g, 7, -11, 9, -20, shell, 3);
  disc(g, -9, -21, 3.6, '#1d2733');
  disc(g, 9, -21, 3.6, '#1d2733');
  g.restore();
}

function shellSpiral(g, x, y, r, color) {
  disc(g, x, y, r, color);
  ring(g, x, y, r * 0.62, 'rgba(120,72,50,0.55)', 2);
  ring(g, x, y, r * 0.30, 'rgba(120,72,50,0.55)', 2);
}

function paintTidepool(g, v) {
  skyGradient(g, '#a8d8e8', '#cfe9dd', '#f2e3bd');
  box(g, 0, 0, PANEL_W, 92, '#7fc4dc');
  waveRows(g, 26, 80, 'rgba(255,255,255,0.8)', 17, 3);
  disc(g, 500, 44, 24, '#ffd98a');
  gull(g, 96, 46, 15, '#33506b', v.has(0));
  // wet sand and rock shelf
  box(g, 0, 92, PANEL_W, PANEL_H - 92, '#e8d3a8');
  g.fillStyle = '#8b98a8';
  g.beginPath();
  g.moveTo(0, 420);
  g.lineTo(0, 210);
  g.lineTo(120, 168);
  g.lineTo(300, 196);
  g.lineTo(470, 160);
  g.lineTo(560, 196);
  g.lineTo(560, 420);
  g.closePath();
  g.fill();
  g.fillStyle = '#77879a';
  g.beginPath();
  g.moveTo(0, 420);
  g.lineTo(0, 320);
  g.lineTo(180, 286);
  g.lineTo(380, 322);
  g.lineTo(560, 300);
  g.lineTo(560, 420);
  g.closePath();
  g.fill();
  scatterDots(g, 70, 53, 'rgba(255,255,255,0.28)', 4, 180, 556, 414, 1.2, 3);
  scatterDots(g, 36, 59, '#c9b183', 4, 100, 556, 190, 1.4, 3.4);
  // three tide pools
  const pools = [[150, 262, 104, 44], [392, 238, 118, 48], [286, 356, 128, 46]];
  for (const [px, py, rx, ry] of pools) {
    ellipse(g, px, py, rx + 9, ry + 8, '#5d6b7a');
    ellipse(g, px, py, rx, ry, '#3d9db8');
    ellipse(g, px - rx * 0.3, py - ry * 0.35, rx * 0.42, ry * 0.34, 'rgba(255,255,255,0.35)');
  }
  // pool life: starfish, anemones, little fish
  star(g, 112, 252, 17, v.has(1) ? '#e07b39' : '#c94f7c', 0.4);
  star(g, 438, 262, 13, '#e0a32e', 1.1);
  if (!v.has(2)) star(g, 238, 368, 12, '#7a5fa8', 0.2);
  for (const [ax, ay] of [[196, 282], [348, 222], [330, 338]]) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      line(g, ax, ay, ax + Math.cos(a) * 11, ay + Math.sin(a) * 8, '#e58bb1', 3);
    }
    disc(g, ax, ay, 4.5, '#c94f7c');
  }
  if (v.has(3)) {
    // a silver fish darts through the middle pool
    ellipse(g, 392, 246, 17, 6.5, '#dfe9ee');
    triangle(g, 408, 246, 420, 238, 420, 254, '#b9cdd6');
    disc(g, 382, 244, 2, '#1d2733');
  }
  // seaweed fronds
  for (const [sx, sy] of [[66, 300], [500, 300], [452, 372]]) {
    for (let i = -1; i <= 1; i++) {
      g.strokeStyle = '#3f7d5a';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(sx + i * 9, sy);
      g.quadraticCurveTo(sx + i * 14, sy - 22, sx + i * 6, sy - 40);
      g.stroke();
    }
  }
  if (v.has(4)) {
    g.strokeStyle = '#3f7d5a';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(84, 302);
    g.quadraticCurveTo(96, 276, 88, 254);
    g.stroke();
  }
  crab(g, 150, 150, 1.0, '#d96b43', v.has(5) ? 1 : 2);
  crab(g, 478, 140, 0.72, '#c94f42', 2);
  // bucket and spade left on the sand
  g.fillStyle = v.has(6) ? '#2e8b8b' : '#e0a32e';
  g.beginPath();
  g.moveTo(64, 138);
  g.lineTo(104, 138);
  g.lineTo(97, 176);
  g.lineTo(71, 176);
  g.closePath();
  g.fill();
  box(g, 62, 130, 44, 10, '#37404f');
  g.strokeStyle = '#37404f';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(84, 130, 20, Math.PI, Math.PI * 2);
  g.stroke();
  line(g, 122, 176, 142, 140, '#8a6a4a', 5);
  ellipse(g, 146, 134, 9, 13, v.has(7) ? '#c94f42' : '#3d9db8', 0.5);
  // shells along the waterline
  shellSpiral(g, 238, 138, 11, '#f2c9a8');
  shellSpiral(g, 272, 148, 8, '#e8a8b8');
  if (!v.has(8)) shellSpiral(g, 306, 136, 9, '#f7e3c3');
  shellSpiral(g, 506, 392, 10, '#f2c9a8');
  shellSpiral(g, 52, 396, 8, '#e8a8b8');
  // a heart-shaped pebble, easy to love, easy to miss
  if (v.has(9)) {
    disc(g, 356, 398, 8, '#c94f7c');
    disc(g, 370, 398, 8, '#c94f7c');
    triangle(g, 349, 402, 377, 402, 363, 420, '#c94f7c');
  } else {
    ellipse(g, 363, 406, 15, 9, '#8b98a8');
  }
}

// ---------------------------------------------------------------- scene 5
function paintBoathouse(g, v) {
  planks(g, 0, 0, PANEL_W, 330, '#7a5c42', '#5f4630', true, 23);
  planks(g, 0, 330, PANEL_W, 90, '#8a6a4a', '#6b5138', false, 29);
  // roof beams
  for (const bx of [40, 190, 340, 490]) {
    line(g, bx, 0, bx + 60, 66, '#4f3a28', 12);
  }
  box(g, 0, 60, PANEL_W, 12, '#4f3a28');
  // round window with sea view
  disc(g, 472, 128, 46, '#4f3a28');
  disc(g, 472, 128, 38, '#a8d8e8');
  box(g, 434, 140, 76, 26, '#2e7d9b');
  disc(g, 492, 112, 10, '#ffd98a');
  if (!v.has(0)) gull(g, 456, 112, 10, '#33506b', false);
  line(g, 434, 128, 510, 128, '#4f3a28', 4);
  line(g, 472, 90, 472, 166, '#4f3a28', 4);
  // hanging nets
  for (const [nx, ny] of [[86, 96], [176, 84]]) {
    g.strokeStyle = 'rgba(232,220,190,0.85)';
    g.lineWidth = 1.6;
    for (let i = 0; i <= 5; i++) {
      line(g, nx - 34 + i * 14, ny, nx - 26 + i * 11, ny + 92, 'rgba(232,220,190,0.85)', 1.6);
      line(g, nx - 36, ny + i * 18, nx + 36, ny + i * 18 - 6, 'rgba(232,220,190,0.85)', 1.6);
    }
    disc(g, nx - 30, ny + 96, 6, '#e0a32e');
    disc(g, nx + 28, ny + 90, 6, '#e0a32e');
  }
  if (v.has(1)) disc(g, 86, 150, 8, '#c94f42');
  // the boat on stands, centre stage
  g.fillStyle = v.has(2) ? '#2e6b8a' : '#b5533c';
  g.beginPath();
  g.moveTo(150, 268);
  g.lineTo(424, 268);
  g.lineTo(388, 326);
  g.lineTo(196, 326);
  g.closePath();
  g.fill();
  box(g, 144, 256, 286, 14, '#5b4232');
  box(g, 196, 292, 192, 8, 'rgba(255,255,255,0.35)');
  for (const px of [216, 268, 320]) disc(g, px, 284, 6, '#f4ead8');
  if (v.has(3)) disc(g, 372, 284, 6, '#f4ead8');
  line(g, 292, 258, 292, 128, '#5b4232', 6);
  triangle(g, 298, 134, 298, 248, 372, 248, '#f2e6cf');
  if (!v.has(4)) triangle(g, 286, 146, 286, 248, 224, 248, '#e8dcc0');
  triangle(g, 292, 128, 292, 112, 322, 120, v.has(5) ? '#2e8b8b' : '#c94f42');
  // stands and keel blocks
  for (const sx of [206, 368]) {
    line(g, sx, 326, sx - 16, 366, '#4f3a28', 9);
    line(g, sx, 326, sx + 16, 366, '#4f3a28', 9);
  }
  box(g, 262, 338, 60, 16, '#6b5138');
  // oars leaning on the wall
  for (let i = 0; i < (v.has(6) ? 2 : 3); i++) {
    const ox = 452 + i * 26;
    line(g, ox, 356, ox + 22, 218, '#a37c52', 6);
    ellipse(g, ox + 26, 206, 8, 20, '#c49a68', 0.35);
  }
  // crates, barrel and coiled rope
  box(g, 36, 312, 62, 52, '#a37c52');
  line(g, 36, 312, 98, 364, '#7a5c42', 5);
  line(g, 98, 312, 36, 364, '#7a5c42', 5);
  box(g, 48, 268, 48, 44, '#8a6a4a');
  line(g, 48, 268, 96, 312, '#6b5138', 4);
  if (v.has(7)) star(g, 72, 290, 11, '#ffd98a', 0);
  ellipse(g, 128, 330, 24, 34, '#7a5c42');
  box(g, 104, 312, 48, 7, '#4f3a28');
  box(g, 104, 344, 48, 7, '#4f3a28');
  for (let i = 0; i < 3; i++) ring(g, 486, 372 - i * 9, 30 - i * 5, '#c9a86a', 6);
  // lanterns on hooks
  lantern(g, 330, 104, 0.9, true);
  lantern(g, 60, 196, 0.8, !v.has(8));
  // tools on a pegboard
  box(g, 356, 84, 64, 76, '#6b5138');
  line(g, 372, 98, 372, 140, '#c9cdd4', 5);
  disc(g, 372, 94, 7, '#8b93a1');
  line(g, 394, 98, 394, 136, '#e0a32e', 6);
  if (!v.has(9)) {
    ring(g, 394, 148, 8, '#c9cdd4', 4);
  }
  // the boathouse cat asleep on a sailcloth pile
  ellipse(g, 150, 392, 52, 16, '#e8dcc0');
  ellipse(g, 150, 382, 42, 13, '#f2e6cf');
  if (!v.has(10)) cat(g, 150, 366, 0.8, '#8a6a4a', '#2e8b8b');
}

// ---------------------------------------------------------------- scene 6
function paintStormWatch(g, v) {
  skyGradient(g, '#141d33', '#24365a', '#33506b');
  scatterStars(g, 40, 71, 'rgba(240,246,255,0.85)', 150);
  disc(g, 84, 66, 30, '#eef2f8');
  disc(g, v.has(0) ? 72 : 96, 58, 26, '#141d33');
  cloud(g, 150, 36, 0.9, 'rgba(30,42,68,0.9)');
  cloud(g, 352, 92, 0.85, 'rgba(38,52,80,0.85)');
  cloud(g, 240, 58, 1.15, 'rgba(38,52,80,0.95)');
  cloud(g, 440, 44, 1.0, 'rgba(30,42,68,0.95)');
  if (!v.has(1)) cloud(g, 120, 128, 0.8, 'rgba(38,52,80,0.9)');
  // rain streaks
  const rnd = seededRandom(83);
  g.strokeStyle = 'rgba(190,220,240,0.55)';
  g.lineWidth = 2;
  for (let i = 0; i < (v.has(2) ? 90 : 60); i++) {
    const x = rnd() * PANEL_W;
    const y = rnd() * 300;
    line(g, x, y, x - 7, y + 20, 'rgba(190,220,240,0.55)', 2);
  }
  // sea, heaving
  box(g, 0, 252, PANEL_W, PANEL_H - 252, '#173a52');
  for (let row = 0; row < 4; row++) {
    const y = 272 + row * 38;
    g.fillStyle = row % 2 ? '#1d4763' : '#26597a';
    g.beginPath();
    g.moveTo(0, y + 16);
    for (let x = 0; x <= PANEL_W; x += 40) {
      g.quadraticCurveTo(x + 20, y - 14 - ((x / 40 + row) % 2) * 10, x + 40, y + 16);
    }
    g.lineTo(PANEL_W, PANEL_H);
    g.lineTo(0, PANEL_H);
    g.closePath();
    g.fill();
  }
  waveRows(g, 286, 404, 'rgba(230,245,252,0.8)', 97, 4);
  // headland and lighthouse with its beam
  g.fillStyle = '#232d3d';
  g.beginPath();
  g.moveTo(0, 420);
  g.lineTo(0, 322);
  g.lineTo(84, 300);
  g.lineTo(196, 322);
  g.lineTo(252, 384);
  g.lineTo(264, 420);
  g.closePath();
  g.fill();
  lighthouse(g, {
    x: 128, baseY: 318, height: 208,
    stripeA: '#a8433a', stripeB: '#e8e0cc', stripes: 5,
    lampColor: '#fff3c4', beam: v.has(3) ? -1 : 1,
  });
  // cottage windows in the storm
  box(g, 190, 322, 62, 40, '#2c3648');
  triangle(g, 184, 324, 258, 324, 221, 298, '#1d2733');
  roundBox(g, 200, 334, 14, 14, 3, '#ffd98a');
  roundBox(g, 226, 334, 14, 14, 3, v.has(4) ? '#ffd98a' : '#3d4c63');
  // a boat riding the swell, lamp lit
  g.save();
  g.translate(408, 316);
  g.rotate(v.has(5) ? 0.16 : -0.10);
  g.translate(-408, -316);
  fishingBoat(g, 408, 316, 1.0, '#7a4a3a', '#d9d2bc', { flag: '#e0a32e', lamp: !v.has(6) });
  g.restore();
  ellipse(g, 408, 348, 74, 10, 'rgba(255,255,255,0.4)');
  // spray bursting on the rocks
  for (const [sx, sy, sr] of [[262, 372, 26], [300, 392, 18], [238, 396, 15]]) {
    scatterDots(g, 22, sx, 'rgba(240,250,255,0.9)', sx - sr, sy - sr, sx + sr, sy + 8, 1.4, 3.6);
  }
  if (v.has(7)) scatterDots(g, 26, 311, 'rgba(240,250,255,0.95)', 470, 330, 540, 392, 1.4, 3.8);
  // gulls sheltering on the gallery rail — one may have flown
  gull(g, 330, 150, 14, '#dfe9ee', false);
  if (!v.has(8)) gull(g, 392, 118, 11, '#dfe9ee', true);
  gull(g, 486, 160, 12, '#dfe9ee', false);
  // a buoy tossed high on a crest
  triangle(g, 510, 300, 534, 300, 522, v.has(9) ? 252 : 268, '#e0a32e');
  box(g, 515, 284, 14, 6, '#f7f1e3');
  disc(g, 522, v.has(9) ? 248 : 264, 4.5, '#ff6b5c');
  // a far ship riding the horizon, portholes lit
  box(g, 452, 238, 74, 13, '#1d2733');
  triangle(g, 452, 238, 526, 238, 512, 251, '#1d2733');
  box(g, 478, 218, 30, 20, '#232d3d');
  for (let i = 0; i < 4; i++) disc(g, 466 + i * 16, 244, 3, '#ffd98a');
  line(g, 492, 218, 492, 196, '#1d2733', 4);
  disc(g, 492, 193, 3.5, '#ff6b5c');
  // foam crests and foreground rocks with lashed harbour gear
  waveRows(g, 330, 412, 'rgba(240,250,255,0.55)', 131, 3);
  g.fillStyle = '#1a2434';
  g.beginPath(); g.moveTo(0, 420); g.lineTo(0, 386); g.lineTo(72, 372);
  g.lineTo(150, 396); g.lineTo(190, 420); g.closePath(); g.fill();
  crate(g, 18, 356, 42, 36, '#5d4630');
  barrel(g, 66, 348, '#4a3a28', v.has(11) ? '#c94f42' : '#8a6a4a');
  ropeCoil(g, 122, 396, '#8a7a5a');
  line(g, 18, 362, 100, 356, 'rgba(217,201,163,0.8)', 3.5);
  // chimney smoke torn sideways, fence posts on the path
  for (let i = 0; i < 4; i++) {
    ellipse(g, 238 + i * 16, 292 - i * 7, 13 - i * 2, 7, 'rgba(200,212,228,0.4)');
  }
  for (let i = 0; i < 4; i++) box(g, 150 + i * 26, 338 + i * 6, 5, 18, '#2c3648');
  // keeper with a lantern on the path
  if (!v.has(10)) {
    disc(g, 176, 356, 8, '#e8b88a');
    box(g, 168, 364, 16, 26, '#e0a32e');
    line(g, 184, 372, 198, 382, '#e0a32e', 6);
    lantern(g, 204, 392, 0.62, true);
  }
}

export const COAST_SCENES = [
  {
    id: 'first-light', title: 'First Light at Gull Rock', rank: 'Easy',
    time: 165, paint: paintFirstLight,
    blurb: 'Dawn over the headland. The keeper logs the first boat out.',
    diffs: [
      { x: 452, y: 96, r: 40, label: 'The sun deepens to amber' },
      { x: 318, y: 52, r: 44, label: 'A dawn cloud drifts away' },
      { x: 92, y: 196, r: 30, label: 'A third gull joins the watch' },
      { x: 148, y: 214, r: 42, label: 'The tower gains a stripe' },
      { x: 226, y: 338, r: 26, label: 'The cottage window goes dark' },
      { x: 84, y: 348, r: 32, label: 'Marmalade the cat slips off' },
      { x: 446, y: 272, r: 40, label: 'A teal band crosses the sail' },
      { x: 330, y: 352, r: 30, label: 'The channel buoy turns crimson' },
      { x: 440, y: 240, r: 28, label: 'The boat flag turns teal' },
      { x: 280, y: 318, r: 26, label: 'A bunting pennant turns teal' },
      { x: 500, y: 332, r: 28, label: 'A fish slips from the crate' },
    ],
  },
  {
    id: 'tidepool', title: 'Tidepool Morning', rank: 'Medium',
    time: 170, paint: paintTidepool,
    blurb: 'Low water leaves three bright pools on the rock shelf.',
    diffs: [
      { x: 96, y: 46, r: 30, label: 'The gull beats its wings the other way' },
      { x: 112, y: 252, r: 30, label: 'The starfish turns orange' },
      { x: 238, y: 368, r: 28, label: 'A purple starfish vanishes' },
      { x: 400, y: 246, r: 34, label: 'A silver fish darts in' },
      { x: 88, y: 278, r: 34, label: 'Seaweed grows a new frond' },
      { x: 150, y: 142, r: 42, label: 'The big crab tucks a claw away' },
      { x: 84, y: 152, r: 34, label: 'The bucket turns sea-green' },
      { x: 146, y: 134, r: 28, label: 'The spade turns red' },
      { x: 306, y: 136, r: 26, label: 'A shell is pocketed' },
      { x: 363, y: 404, r: 28, label: 'The pebble is heart-shaped' },
    ],
  },
  {
    id: 'boathouse', title: 'The Boathouse', rank: 'Hard',
    time: 190, paint: paintBoathouse,
    blurb: 'Winter refit: nets, oars, tar and one sleeping cat.',
    diffs: [
      { x: 456, y: 112, r: 28, label: 'The gull leaves the window' },
      { x: 86, y: 150, r: 28, label: 'A red float snags in the net' },
      { x: 292, y: 296, r: 52, label: 'The hull is repainted blue' },
      { x: 372, y: 284, r: 26, label: 'A fourth porthole appears' },
      { x: 252, y: 200, r: 42, label: 'The fore-sail is taken down' },
      { x: 306, y: 120, r: 28, label: 'The pennant turns teal' },
      { x: 504, y: 282, r: 40, label: 'An oar is missing from the wall' },
      { x: 72, y: 290, r: 28, label: 'A star is chalked on the crate' },
      { x: 60, y: 196, r: 32, label: 'The wall lantern goes out' },
      { x: 394, y: 148, r: 26, label: 'The wrench leaves its peg' },
      { x: 150, y: 366, r: 36, label: 'The cat abandons the sailcloth' },
    ],
  },
  {
    id: 'storm-watch', title: 'Storm Watch', rank: 'Hard',
    time: 200, paint: paintStormWatch,
    blurb: 'The beam sweeps the swell while the keeper walks the path.',
    diffs: [
      { x: 84, y: 62, r: 38, label: 'The moon changes its phase' },
      { x: 120, y: 128, r: 42, label: 'A storm cloud breaks apart' },
      { x: 430, y: 210, r: 52, label: 'The rain thickens' },
      { x: 300, y: 96, r: 44, label: 'The beam swings to port' },
      { x: 233, y: 341, r: 26, label: 'A second cottage window lights' },
      { x: 408, y: 300, r: 54, label: 'The boat rolls the other way' },
      { x: 408, y: 232, r: 30, label: 'The boat lamp blows out' },
      { x: 505, y: 360, r: 42, label: 'Spray bursts on the far rocks' },
      { x: 392, y: 118, r: 28, label: 'A gull gives up and flies home' },
      { x: 522, y: 272, r: 34, label: 'The buoy rides higher' },
      { x: 188, y: 374, r: 40, label: 'The keeper leaves the path' },
      { x: 83, y: 368, r: 28, label: 'A barrel band turns crimson' },
    ],
  },
];
