// scenes-year.js — the four new plates that complete the keeper's
// year in v3: the sailmaker's loft, the harbour festival, the
// observatory dome and New Year at Gull Rock. Each paint(g, v) draws
// the keeper's plate when v is empty and the almanac plate when v
// holds every difference index; a single index in v flips exactly
// one detail, so every difference stays fair and findable.

import {
  PANEL_W, PANEL_H, skyGradient, disc, ring, box, roundBox, triangle,
  line, ellipse, star, gull, cloud, waveRows, scatterDots, scatterStars,
  lighthouse, fishingBoat, cat, lantern, planks, seededRandom,
  pottedPlant, book, jar, mug,
} from './paint-kit.js';

// A sagging string of festival bulbs; one bulb may burn dark.
function stringLights(g, x1, y1, x2, y2, sag, count, darkIndex) {
  const cols = ['#ffd98a', '#ff9d7a', '#8fe3d4', '#ffb7d5', '#ffe9b0'];
  g.strokeStyle = 'rgba(20,26,40,0.85)';
  g.lineWidth = 2.4;
  g.beginPath();
  g.moveTo(x1, y1);
  g.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  g.stroke();
  const bulbs = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 +
      2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    bulbs.push([x, y]);
    line(g, x, y, x, y + 7, 'rgba(20,26,40,0.85)', 2);
    if (i === darkIndex) {
      disc(g, x, y + 13, 6, '#5a6474');
    } else {
      disc(g, x, y + 13, 11, 'rgba(255,217,138,0.30)');
      disc(g, x, y + 13, 6, cols[i % cols.length]);
    }
  }
  return bulbs;
}

// A sagging string of pennants; one pennant may change colour.
function bunting(g, x1, y1, x2, y2, sag, count, flipIndex, flipColor) {
  const cols = ['#c94f42', '#e0a32e', '#2e8b8b', '#f2e6cf', '#3d7ea6', '#c94f7c'];
  g.strokeStyle = 'rgba(30,36,50,0.8)';
  g.lineWidth = 2.2;
  g.beginPath();
  g.moveTo(x1, y1);
  g.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  g.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 +
      2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    triangle(g, x - 9, y, x + 9, y, x, y + 20,
      i === flipIndex ? flipColor : cols[i % cols.length]);
  }
}

function crate(g, x, y, w, h, tone, chalkStar) {
  box(g, x, y, w, h, tone);
  g.strokeStyle = 'rgba(74,54,36,0.75)';
  g.lineWidth = 3;
  g.strokeRect(x + 2, y + 2, w - 4, h - 4);
  line(g, x, y, x + w, y + h, 'rgba(74,54,36,0.5)', 3);
  line(g, x + w, y, x, y + h, 'rgba(74,54,36,0.5)', 3);
  if (chalkStar) star(g, x + w / 2, y + h / 2, 11, '#fff6e0', 0.3);
}

function barrel(g, x, y, tone, band) {
  roundBox(g, x, y, 36, 48, 9, tone);
  box(g, x, y + 10, 36, 6, band);
  box(g, x, y + 32, 36, 6, band);
  ellipse(g, x + 18, y + 3, 16, 5, 'rgba(255,244,224,0.55)');
}

function ropeCoil(g, x, y, tone) {
  for (let i = 3; i >= 1; i--) ring(g, x, y, i * 8, tone, 4.5);
}

// A market stall: striped awning, counter, produce piles, lanterns.
function stall(g, x, y, w, awningA, awningB, flipStripe, flipColor) {
  box(g, x + 6, y + 44, 7, 86, '#5b4232');
  box(g, x + w - 13, y + 44, 7, 86, '#5b4232');
  box(g, x, y + 96, w, 34, '#7a5a3e');
  box(g, x, y + 96, w, 8, '#96754f');
  for (let i = 0; i < 6; i++) {
    const sx = x - 6 + (i * (w + 12)) / 6;
    const sw = (w + 12) / 6;
    const tone = i === flipStripe ? flipColor : (i % 2 ? awningB : awningA);
    g.fillStyle = tone;
    g.beginPath();
    g.moveTo(sx, y + 34);
    g.lineTo(sx + sw, y + 34);
    g.lineTo(sx + sw - 8, y);
    g.lineTo(sx + 8, y);
    g.closePath();
    g.fill();
    disc(g, sx + sw / 2, y + 34, sw / 2 - 2, tone);
  }
}

function producePile(g, x, y, tone, leaf) {
  const spots = [[-22, 0], [-8, -7], [7, -7], [21, 0], [-15, 7], [0, 4], [15, 7]];
  for (const [dx, dy] of spots) {
    disc(g, x + dx, y + dy, 9, tone);
    ellipse(g, x + dx + 3, y + dy - 9, 5, 2.6, leaf, -0.6);
  }
}

function crowdRow(g, y, seed, tone) {
  const rnd = seededRandom(seed);
  for (let x = 14; x < PANEL_W; x += 34 + rnd() * 22) {
    const h = 34 + rnd() * 20;
    disc(g, x, y - h, 10 + rnd() * 3, tone);
    roundBox(g, x - 14, y - h + 12, 28, h, 11, tone);
  }
}

function firework(g, x, y, r, color, core) {
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    line(g, x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35,
      x + Math.cos(a) * r, y + Math.sin(a) * r, color, 3);
    disc(g, x + Math.cos(a) * r, y + Math.sin(a) * r, 3.4, color);
  }
  disc(g, x, y, 6, core);
  star(g, x, y, 11, core, 0.4);
}

function cottage(g, x, y, w, wall, roof, litWindows, darkIndex) {
  box(g, x, y, w, w * 0.66, wall);
  triangle(g, x - 5, y, x + w + 5, y, x + w / 2, y - w * 0.44, roof);
  box(g, x + w * 0.42, y + w * 0.34, w * 0.17, w * 0.32, '#4a6b8a');
  for (let i = 0; i < litWindows; i++) {
    const wx = x + w * (0.14 + i * 0.52);
    roundBox(g, wx, y + w * 0.16, w * 0.2, w * 0.2, 2,
      i === darkIndex ? '#3d4a5e' : '#ffd98a');
  }
}

// ---------------------------------------------------------------- plate 5
function paintSailmakersLoft(g, v) {
  planks(g, 0, 0, PANEL_W, 338, '#e6d3ae', 'rgba(150,116,79,0.45)', true, 31);
  planks(g, 0, 338, PANEL_W, PANEL_H - 338, '#9a7350', 'rgba(74,54,36,0.6)', false, 17);
  // window onto the harbour, top left
  roundBox(g, 22, 26, 156, 158, 8, '#5b4232');
  skyGradientWindow(g, 32, 36, 136, 138);
  disc(g, 138, 66, 17, '#ffd98a');
  cloud(g, 74, 62, 0.42, 'rgba(255,244,224,0.92)');
  box(g, 32, 128, 136, 46, '#2e7d9b');
  waveRowsWindow(g, 138, 168);
  fishingBoat(g, 96, 140, 0.42, '#c94f42', '#f7f1e3', { flag: '#2e8b8b' });
  if (!v.has(0)) gull(g, 118, 86, 14, '#33506b', false);
  gull(g, 66, 104, 10, '#33506b', true);
  line(g, 100, 36, 100, 174, '#5b4232', 5);
  line(g, 32, 105, 168, 105, '#5b4232', 5);
  // the great sail hanging to dry, centre
  line(g, 196, 24, 404, 24, '#5b4232', 5);
  g.fillStyle = '#f7f1e3';
  g.beginPath();
  g.moveTo(204, 26); g.lineTo(396, 26); g.lineTo(300, 196);
  g.closePath(); g.fill();
  g.strokeStyle = 'rgba(150,116,79,0.55)'; g.lineWidth = 2;
  for (let i = 1; i < 5; i++) {
    g.beginPath();
    g.moveTo(204 + i * 38, 26);
    g.lineTo(300, 196);
    g.stroke();
  }
  for (const yy of [66, 106, 146]) {
    const half = 96 * (196 - yy) / 170;
    line(g, 300 - half, yy, 300 + half, yy, 'rgba(150,116,79,0.4)', 2);
  }
  // sewn emblem, rope ties and a second smaller sailcloth beside it
  star(g, 300, 58, 15, '#c94f42', 0.2);
  ring(g, 300, 58, 21, '#2e8b8b', 3);
  for (const tx of [216, 258, 342, 384]) {
    line(g, tx, 24, tx, 40, '#8a6a4a', 3);
    disc(g, tx, 44, 4, '#5b4232');
  }
  g.fillStyle = '#f2e6cf';
  g.beginPath();
  g.moveTo(398, 216); g.lineTo(542, 216); g.lineTo(470, 300);
  g.closePath(); g.fill();
  g.strokeStyle = 'rgba(150,116,79,0.5)'; g.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    g.beginPath();
    g.moveTo(398 + i * 36, 216);
    g.lineTo(470, 300);
    g.stroke();
  }
  line(g, 394, 214, 546, 214, '#5b4232', 4);
  // folded fabric stacks and a measuring tape on the table
  ['#c94f7c', '#3d7ea6', '#57a86b'].forEach((tone, i) => {
    roundBox(g, 286, 296 - i * 10, 52, 9, 3, tone);
  });
  box(g, 356, 300, 74, 7, '#ffd98a');
  for (let i = 0; i < 8; i++) box(g, 362 + i * 9, 300, 2, 4, '#8a6a1f');
  scatterDots(g, 16, 43, '#c94f42', 232, 292, 330, 304, 2, 3.2);
  if (v.has(1)) {
    roundBox(g, 282, 92, 36, 36, 3, '#c94f42');
    g.strokeStyle = '#fff6e0'; g.lineWidth = 2.4;
    g.setLineDash([5, 4]);
    g.strokeRect(286, 96, 28, 28);
    g.setLineDash([]);
  }
  bunting(g, 404, 30, 548, 22, 34, 7, v.has(2) ? 3 : -1, '#2e8b8b');
  // pegboard of tools and thread spools, right
  roundBox(g, 416, 78, 128, 128, 8, '#c9a876');
  scatterDots(g, 60, 41, 'rgba(90,64,40,0.5)', 426, 88, 534, 196, 1.4, 1.8);
  const spoolCols = ['#c94f42', '#2e8b8b', '#e0a32e', '#3d7ea6', '#c94f7c'];
  for (let i = 0; i < 5; i++) {
    const sx = 432 + i * 23;
    const tone = i === 1 && v.has(3) ? '#c94f42' : spoolCols[i];
    box(g, sx, 96, 15, 24, tone);
    box(g, sx - 2, 93, 19, 5, '#8a6a4a');
    box(g, sx - 2, 119, 19, 5, '#8a6a4a');
  }
  // hammer, saw and wrench on their pegs
  if (!v.has(4)) {
    line(g, 452, 150, 452, 188, '#8a6a4a', 6);
    box(g, 436, 138, 34, 13, '#5a6474');
  }
  g.fillStyle = '#9aa5b5';
  g.beginPath();
  g.moveTo(486, 140); g.lineTo(528, 152); g.lineTo(486, 164);
  g.closePath(); g.fill();
  box(g, 478, 140, 10, 26, '#8a4b3a');
  ring(g, 512, 184, 10, '#5a6474', 5);
  line(g, 506, 190, 492, 202, '#5a6474', 6);
  // shelf of jars and folded cloth, left
  box(g, 18, 252, 176, 9, '#7a5a3e');
  box(g, 30, 261, 8, 22, '#5b4232');
  box(g, 172, 261, 8, 22, '#5b4232');
  jar(g, 30, 214, 30, 38, '#c94f42', v.has(5) ? '#2e8b8b' : '#e0a32e');
  jar(g, 68, 220, 26, 32, '#e0a32e', '#8a4b3a');
  jar(g, 100, 212, 28, 40, '#57a86b', '#3d7ea6');
  const clothCols = ['#3d7ea6', '#c94f7c', '#2e8b8b', '#e0a32e'];
  clothCols.forEach((tone, i) => {
    roundBox(g, 138, 238 - i * 11, 48, 10, 3, tone);
  });
  box(g, 18, 328, 176, 9, '#7a5a3e');
  book(g, 44, 282, 16, 44, '#8a4b3a');
  book(g, 62, 288, 14, 38, '#2e8b8b');
  if (v.has(6)) book(g, 78, 284, 15, 42, '#c94f42');
  book(g, 96, 290, 13, 36, '#3d7ea6');
  pottedPlant(g, 160, 316, 0.85, '#c94f42', '#3f7d4e', '#ffb7d5');
  // work table with sailcloth, thread and shears
  box(g, 196, 306, 264, 14, '#7a5a3e');
  box(g, 210, 320, 12, 62, '#5b4232');
  box(g, 434, 320, 12, 62, '#5b4232');
  g.fillStyle = '#f2e6cf';
  g.beginPath();
  g.moveTo(226, 306); g.lineTo(420, 306); g.lineTo(398, 338); g.lineTo(248, 338);
  g.closePath(); g.fill();
  g.strokeStyle = 'rgba(150,116,79,0.6)'; g.lineWidth = 2;
  g.setLineDash([6, 5]);
  g.beginPath(); g.moveTo(238, 318); g.lineTo(408, 318); g.stroke();
  g.setLineDash([]);
  const threadTone = v.has(7) ? '#2e8b8b' : '#c94f42';
  box(g, 246, 272, 20, 32, threadTone);
  box(g, 243, 268, 26, 6, '#8a6a4a');
  box(g, 243, 302, 26, 6, '#8a6a4a');
  g.strokeStyle = threadTone; g.lineWidth = 2.2;
  g.beginPath();
  g.moveTo(266, 282);
  g.quadraticCurveTo(300, 296, 330, 310);
  g.stroke();
  line(g, 330, 310, 344, 300, '#5a6474', 3.4);
  if (!v.has(8)) {
    ring(g, 388, 290, 9, '#37404f', 4);
    ring(g, 406, 290, 9, '#37404f', 4);
    triangle(g, 392, 284, 372, 262, 398, 280, '#9aa5b5');
    triangle(g, 402, 284, 422, 262, 396, 280, '#c3ccd8');
  }
  mug(g, 440, 292, 0.9, '#3d7ea6', true);
  lantern(g, 486, 262, 0.95, true);
  ropeCoil(g, 520, 322, '#b08d57');
  ropeCoil(g, 486, 340, '#96754f');
  // foreground: rug first, then barrels, crates, the cat
  ellipse(g, 300, 392, 130, 24, '#8a4b3a');
  ellipse(g, 300, 392, 96, 16, '#c94f42');
  ellipse(g, 300, 392, 58, 10, '#e0a32e');
  barrel(g, 26, 356, '#8a6a4a', v.has(9) ? '#c94f42' : '#5a6474');
  barrel(g, 68, 362, '#96754f', '#5a6474');
  crate(g, 472, 352, 62, 52, '#a37c52', v.has(10));
  crate(g, 492, 308, 46, 42, '#96754f', false);
  cat(g, 402, 384, 0.95, '#e08a3c', v.has(11) ? '#c94f42' : null);
  lantern(g, 206, 66, 0.8, true);
}

function skyGradientWindow(g, x, y, w, h) {
  const grad = g.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, '#7fb2d9');
  grad.addColorStop(1, '#f9e3b8');
  g.fillStyle = grad;
  g.fillRect(x, y, w, h);
}

function waveRowsWindow(g, y0, y1) {
  g.strokeStyle = 'rgba(220,242,250,0.8)';
  g.lineWidth = 2.2;
  for (let row = 0; row < 3; row++) {
    const y = y0 + row * ((y1 - y0) / 2);
    for (let x = 40; x < 160; x += 34) {
      g.beginPath();
      g.arc(x + 12, y, 12, Math.PI * 1.1, Math.PI * 1.9);
      g.stroke();
    }
  }
}

// ---------------------------------------------------------------- plate 8
function paintFestivalNight(g, v) {
  skyGradient(g, '#16233c', '#2b4470', '#4a5a86');
  scatterStars(g, 70, 53, 'rgba(255,246,216,0.9)', 190);
  // moon, top right
  disc(g, 502, 56, 26, '#f7ecd4');
  disc(g, v.has(0) ? 488 : 516, 48, 22, '#1d2f57');
  cloud(g, 360, 60, 0.55, 'rgba(120,140,180,0.5)');
  cloud(g, 210, 44, 0.45, 'rgba(120,140,180,0.45)');
  // distant cottages with lit windows
  cottage(g, 196, 218, 52, '#3d4a66', '#2e3440', 2, -1);
  cottage(g, 254, 228, 44, '#46587a', '#37404f', 2, -1);
  cottage(g, 470, 222, 48, '#3d4a66', '#2e3440', 2, -1);
  // lighthouse with its beam sweeping the festival
  lighthouse(g, {
    x: 92, baseY: 308, height: 196,
    stripeA: '#c94f42', stripeB: '#f7f1e3', stripes: v.has(1) ? 6 : 5,
    lampColor: '#fff3c4', beam: 1,
  });
  g.fillStyle = '#2e3a52';
  g.beginPath();
  g.moveTo(0, 420); g.lineTo(0, 316); g.lineTo(70, 300);
  g.lineTo(150, 322); g.lineTo(176, 420);
  g.closePath(); g.fill();
  // two strings of lights and a bunting line across the harbour
  stringLights(g, 120, 92, 330, 66, 52, 9, v.has(2) ? 4 : -1);
  stringLights(g, 330, 66, 548, 104, 48, 9, -1);
  bunting(g, 150, 158, 420, 140, 44, 11, v.has(3) ? 6 : -1, '#ffd98a');
  // harbour water with lantern reflections
  box(g, 0, 330, 300, 90, '#1d3a5c');
  box(g, 0, 330, 300, 7, '#2e5a86');
  waveRows(g, 352, 408, 'rgba(140,200,230,0.55)', 61, 3);
  const rnd = seededRandom(67);
  for (let i = 0; i < 30; i++) {
    const y = 340 + rnd() * 72;
    box(g, 20 + rnd() * 260, y, 10 + rnd() * 26, 3, 'rgba(255,217,138,0.5)');
  }
  fishingBoat(g, 216, 348, 0.78, '#2e8b8b', '#f2e6cf',
    { flag: v.has(8) ? '#e0a32e' : '#c94f42', lamp: true });
  fishingBoat(g, 96, 384, 0.6, '#8a4b3a', null,
    { lamp: !v.has(9), flip: true });
  // festival quay and two stalls
  box(g, 292, 318, 268, 102, '#4a3a2e');
  planks(g, 292, 318, 268, 102, '#5b4634', 'rgba(30,22,16,0.55)', false, 71);
  stall(g, 302, 196, 118, '#c94f42', '#f7f1e3', v.has(4) ? 2 : -1, '#2e8b8b');
  stall(g, 434, 206, 112, '#2e8b8b', '#f7f1e3', -1, '#c94f42');
  producePile(g, 340, 282, v.has(6) ? '#57a86b' : '#c94f42', '#3f7d4e');
  producePile(g, 392, 284, '#e0a32e', '#3f7d4e');
  producePile(g, 470, 292, '#c94f7c', '#3f7d4e');
  if (v.has(7)) {
    ellipse(g, 516, 292, 22, 9, '#f2e6cf');
    ellipse(g, 516, 286, 17, 8, '#e8b4c8');
    disc(g, 516, 278, 5, '#c94f42');
  } else {
    jar(g, 504, 268, 24, 30, '#e0a32e', '#8a4b3a');
  }
  lantern(g, 490, 252, 0.85, !v.has(5));
  lantern(g, 322, 244, 0.8, true);
  lantern(g, 446, 256, 0.8, true);
  crate(g, 306, 352, 52, 44, '#7a5a3e', false);
  barrel(g, 512, 356, '#7a5a3e', '#37404f');
  // crowd silhouettes, a child's balloon, the cat on a crate
  if (v.has(10)) {
    line(g, 258, 330, 258, 292, 'rgba(247,236,212,0.9)', 2);
    ellipse(g, 258, 272, 17, 21, '#c94f42');
    triangle(g, 253, 292, 263, 292, 258, 300, '#8a332a');
    disc(g, 251, 264, 5, 'rgba(255,255,255,0.55)');
  }
  crowdRow(g, 424, 73, '#101a2e');
  crate(g, 372, 366, 48, 40, '#96754f', false);
  cat(g, 396, 352, 0.8, '#e08a3c', v.has(11) ? '#c94f42' : null);
}

// ---------------------------------------------------------------- plate 10
function paintObservatory(g, v) {
  skyGradient(g, '#1d2a4a', '#2b3a63', '#3d4a75');
  // dome slit opening on the night sky
  g.fillStyle = '#0e1830';
  g.beginPath();
  g.moveTo(196, 128);
  g.quadraticCurveTo(280, 6, 364, 128);
  g.lineTo(330, 128);
  g.quadraticCurveTo(280, 44, 230, 128);
  g.closePath(); g.fill();
  scatterStars(g, 46, 83, 'rgba(255,246,216,0.95)', 110);
  disc(g, 302, 58, 19, '#f7ecd4');
  disc(g, v.has(0) ? 292 : 313, 51, 16, '#0e1830');
  g.strokeStyle = '#8a6a4a'; g.lineWidth = 7;
  g.beginPath();
  g.moveTo(196, 128);
  g.quadraticCurveTo(280, 6, 364, 128);
  g.stroke();
  g.beginPath();
  g.moveTo(230, 128);
  g.quadraticCurveTo(280, 44, 330, 128);
  g.stroke();
  // hanging model planets, top left
  const planets = [
    [62, 92, 17, '#e0a32e'], [116, 64, 12, '#3d7ea6'],
    [152, 118, 14, v.has(3) ? '#c94f7c' : '#2e8b8b'], [92, 152, 10, '#c94f42'],
  ];
  for (const [px, py, pr, tone] of planets) {
    line(g, px, 0, px, py - pr, 'rgba(247,236,212,0.55)', 2);
    disc(g, px, py, pr, tone);
    ellipse(g, px - pr * 0.3, py - pr * 0.3, pr * 0.35, pr * 0.2,
      'rgba(255,255,255,0.5)', -0.6);
  }
  ring(g, 62, 92, 27, 'rgba(255,217,138,0.8)', 3.4);
  if (v.has(4)) {
    line(g, 186, 0, 186, 62, 'rgba(247,236,212,0.55)', 2);
    disc(g, 186, 76, 13, '#f7ecd4');
    disc(g, 182, 72, 3.4, '#d9cfb4');
    disc(g, 191, 80, 2.6, '#d9cfb4');
  }
  // star chart board, right
  roundBox(g, 424, 66, 122, 128, 8, '#16233c');
  g.strokeStyle = '#8a6a4a'; g.lineWidth = 4;
  g.strokeRect(424, 66, 122, 128);
  const chartStars = [[446, 92], [472, 82], [496, 104], [482, 128],
    [510, 140], [452, 150], [478, 168], [520, 96], [440, 122]];
  g.strokeStyle = 'rgba(140,200,230,0.7)'; g.lineWidth = 2;
  g.beginPath();
  chartStars.slice(0, 5).forEach(([sx, sy], i) => {
    if (i === 0) g.moveTo(sx, sy); else g.lineTo(sx, sy);
  });
  g.stroke();
  chartStars.forEach(([sx, sy], i) => {
    star(g, sx, sy, i === 3 && v.has(5) ? 9 : 5.5,
      i === 3 && v.has(5) ? '#ff6b5e' : '#ffe9b0', 0.3);
  });
  scatterStars(g, 14, 89, 'rgba(255,246,216,0.7)', 60);
  // wall clock and a shelf of scrolls under the chart
  disc(g, 392, 104, 27, '#f7ecd4');
  ring(g, 392, 104, 27, '#8a6a4a', 5);
  line(g, 392, 104, 392, 86, '#37404f', 4);
  line(g, 392, 104, 406, 112, '#37404f', 4);
  disc(g, 392, 104, 4, '#c94f42');
  box(g, 420, 238, 130, 8, '#5b4232');
  for (let i = 0; i < 4; i++) {
    roundBox(g, 430 + i * 30, 216, 22, 22, 9, '#f2e6cf');
    ring(g, 441 + i * 30, 227, 6, '#c9b183', 2.4);
  }
  lantern(g, 392, 190, 0.85, true);
  // bookshelf with a globe, left
  box(g, 20, 206, 138, 8, '#5b4232');
  box(g, 20, 272, 138, 8, '#5b4232');
  box(g, 20, 338, 138, 8, '#5b4232');
  box(g, 20, 206, 8, 140, '#5b4232');
  box(g, 150, 206, 8, 140, '#5b4232');
  disc(g, 118, 176, 26, '#3d7ea6');
  ellipse(g, 108, 166, 13, 8, v.has(7) ? '#e0a32e' : '#57a86b', 0.5);
  ellipse(g, 128, 186, 10, 6, '#57a86b', -0.4);
  line(g, 118, 202, 118, 206, '#8a6a4a', 6);
  const shelfCols = ['#c94f42', '#2e8b8b', '#e0a32e', '#3d7ea6', '#c94f7c', '#57a86b'];
  shelfCols.forEach((tone, i) => book(g, 34 + i * 17, 228, 14, 44, tone));
  shelfCols.forEach((tone, i) => {
    const tone2 = i === 2 && v.has(6) ? '#ffd98a' : shelfCols[(i + 3) % 6];
    book(g, 34 + i * 17, 294, 14, 44, tone2);
  });
  jar(g, 126, 238, 24, 34, '#8fe3d4', '#37404f');
  lantern(g, 52, 176, 0.85, true);
  // the great telescope on its tripod, centre
  line(g, 252, 318, 208, 402, '#5b4232', 9);
  line(g, 252, 318, 300, 402, '#5b4232', 9);
  line(g, 252, 318, 254, 404, '#4a3624', 9);
  disc(g, 252, 314, 17, '#8a6a4a');
  g.save();
  g.translate(252, 314);
  g.rotate(-0.72);
  roundBox(g, -26, -24, 218, 48, 14, '#8a4b3a');
  box(g, 60, -24, 16, 48, v.has(1) ? '#2e8b8b' : '#e0a32e');
  box(g, 150, -24, 14, 48, '#e0a32e');
  roundBox(g, 186, -29, 22, 58, 8, '#37404f');
  ellipse(g, 208, 0, 6, 24, '#8fe3d4');
  roundBox(g, -52, -13, 30, 26, 8, '#37404f');
  if (!v.has(2)) {
    roundBox(g, 96, -44, 92, 17, 7, '#3d7ea6');
    box(g, 176, -44, 10, 17, '#e0a32e');
  }
  g.restore();
  // desk with astrolabe, candle and coffee, right
  box(g, 384, 322, 162, 13, '#5b4232');
  box(g, 396, 335, 11, 62, '#4a3624');
  box(g, 522, 335, 11, 62, '#4a3624');
  ring(g, 452, 288, 27, v.has(8) ? '#ff6b5e' : '#e0a32e', 5);
  ring(g, 452, 288, 17, '#c49a3f', 3.4);
  line(g, 452, 261, 452, 315, '#c49a3f', 3);
  line(g, 425, 288, 479, 288, '#c49a3f', 3);
  star(g, 452, 288, 8, '#ffd98a', 0.2);
  line(g, 452, 315, 452, 322, '#8a6a4a', 6);
  box(g, 508, 292, 13, 30, '#f7ecd4');
  if (!v.has(9)) {
    disc(g, 514, 282, 15, 'rgba(255,205,110,0.35)');
    ellipse(g, 514, 282, 6, 11, '#ff9d45');
    ellipse(g, 514, 286, 3, 6, '#ffe9b0');
  } else {
    g.strokeStyle = 'rgba(200,210,225,0.8)'; g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(514, 290);
    g.quadraticCurveTo(506, 276, 514, 264);
    g.stroke();
  }
  mug(g, 404, 306, 0.95, '#c94f42', !v.has(10));
  book(g, 478, 300, 34, 10, '#2e8b8b');
  book(g, 482, 290, 30, 10, '#c94f7c');
  // ladder, scrolls, rug and the cat
  line(g, 352, 210, 330, 404, '#8a6a4a', 7);
  line(g, 386, 210, 364, 404, '#8a6a4a', 7);
  for (let i = 0; i < 6; i++) {
    line(g, 349 - i * 3.6, 238 + i * 30, 383 - i * 3.6, 238 + i * 30, '#a37c52', 5);
  }
  ellipse(g, 252, 402, 150, 17, '#37497a');
  ellipse(g, 252, 402, 104, 11, '#46587a');
  cat(g, 196, 384, 0.95, '#e08a3c', v.has(11) ? '#c94f42' : null);
  crate(g, 470, 366, 58, 46, '#5b4634', false);
  ropeCoil(g, 92, 384, '#8a6a4a');
}

// ---------------------------------------------------------------- plate 12
function paintNewYear(g, v) {
  skyGradient(g, '#14213e', '#37497a', '#7a4a6b');
  scatterStars(g, 64, 97, 'rgba(255,246,216,0.9)', 170);
  // fireworks over the harbour
  firework(g, 432, 78, 52, v.has(0) ? '#8fe3d4' : '#ffd98a', '#fff6e0');
  firework(g, 150, 66, 38, '#ffb7d5', '#fff6e0');
  if (!v.has(1)) firework(g, 318, 52, 30, '#ff9d7a', '#ffe9b0');
  firework(g, 528, 150, 26, '#c9a8ff', '#fff6e0');
  disc(g, 70, 150, 17, '#f7ecd4');
  disc(g, v.has(2) ? 61 : 79, 143, 14, '#1d2f57');
  // lighthouse, beam sweeping the quay
  lighthouse(g, {
    x: 108, baseY: 318, height: 202,
    stripeA: '#c94f42', stripeB: '#f7f1e3', stripes: v.has(3) ? 6 : 5,
    lampColor: '#fff3c4', beam: 1,
  });
  g.fillStyle = '#232f49';
  g.beginPath();
  g.moveTo(0, 420); g.lineTo(0, 330); g.lineTo(78, 310);
  g.lineTo(162, 334); g.lineTo(184, 420);
  g.closePath(); g.fill();
  // village cottages along the quay
  cottage(g, 206, 238, 58, '#46587a', '#8a4b3a', 2, v.has(4) ? 1 : -1);
  cottage(g, 272, 248, 50, '#3d4a66', '#37404f', 2, -1);
  cottage(g, 330, 240, 56, '#54688f', v.has(5) ? '#2e8b8b' : '#a8433a', 2, -1);
  cottage(g, 452, 244, 54, '#46587a', '#37404f', 2, -1);
  cottage(g, 512, 252, 44, '#3d4a66', '#8a4b3a', 2, -1);
  // strings of lights and bunting over the stalls
  stringLights(g, 150, 168, 360, 146, 46, 9, v.has(6) ? 4 : -1);
  stringLights(g, 360, 146, 552, 178, 42, 8, -1);
  bunting(g, 176, 216, 470, 200, 40, 12, v.has(7) ? 9 : -1, '#ffd98a');
  // quay, two market stalls, produce and lanterns
  box(g, 0, 352, PANEL_W, 68, '#33291f');
  planks(g, 168, 330, 392, 90, '#4a3a2c', 'rgba(20,14,10,0.55)', false, 101);
  stall(g, 188, 252, 122, '#c94f42', '#f7f1e3', v.has(8) ? 3 : -1, '#e0a32e');
  stall(g, 392, 258, 122, '#3d7ea6', '#f7f1e3', -1, '#c94f42');
  producePile(g, 228, 338, v.has(10) ? '#57a86b' : '#c94f42', '#3f7d4e');
  producePile(g, 282, 340, '#e0a32e', '#3f7d4e');
  producePile(g, 432, 344, '#c94f7c', '#3f7d4e');
  jar(g, 472, 320, 24, 30, '#8fe3d4', '#37404f');
  lantern(g, 482, 306, 0.85, !v.has(9));
  lantern(g, 212, 300, 0.8, true);
  lantern(g, 416, 306, 0.8, true);
  crate(g, 318, 356, 50, 42, '#7a5a3e', false);
  barrel(g, 524, 360, '#7a5a3e', '#37404f');
  barrel(g, 36, 366, '#5b4634', '#37404f');
  // confetti in the air, crowd below, the cat keeping watch
  const confetti = ['#ffd98a', '#ff9d7a', '#8fe3d4', '#ffb7d5', '#f7ecd4'];
  const rnd = seededRandom(103);
  for (let i = 0; i < 90; i++) {
    const x = 160 + rnd() * 392;
    const y = 120 + rnd() * 240;
    box(g, x, y, 5, 3, confetti[i % confetti.length]);
  }
  crowdRow(g, 426, 107, '#0c1424');
  cat(g, 344, 386, 0.9, '#e08a3c', v.has(11) ? '#c94f42' : null);
  gull(g, 250, 104, 11, 'rgba(247,236,212,0.8)', false);
  gull(g, 492, 96, 10, 'rgba(247,236,212,0.8)', true);
}

export const YEAR_SCENES = [
  {
    id: 'sailmakers-loft', title: "The Sailmaker's Loft", rank: 'Hard',
    time: 195, paint: paintSailmakersLoft,
    blurb: 'Sails, spools and shears.',
    diffs: [
      { x: 118, y: 86, r: 30, label: 'The window gull flies off' },
      { x: 300, y: 110, r: 32, label: 'A red patch mends the sail' },
      { x: 478, y: 48, r: 28, label: 'A bunting pennant turns teal' },
      { x: 462, y: 108, r: 26, label: 'A thread spool turns crimson' },
      { x: 452, y: 164, r: 30, label: 'The hammer leaves its peg' },
      { x: 45, y: 214, r: 28, label: 'A jar lid turns sea-green' },
      { x: 85, y: 304, r: 30, label: 'A red ledger joins the shelf' },
      { x: 256, y: 288, r: 30, label: 'The mending thread turns teal' },
      { x: 397, y: 276, r: 34, label: 'The shears are put away' },
      { x: 44, y: 380, r: 30, label: 'A barrel band turns crimson' },
      { x: 503, y: 378, r: 32, label: 'A star is chalked on the crate' },
      { x: 389, y: 368, r: 30, label: 'Marmalade wears a red collar' },
    ],
  },
  {
    id: 'festival-night', title: 'Harbour Festival Night', rank: 'Expert',
    time: 210, paint: paintFestivalNight,
    blurb: 'Stalls, strings and lanterns.',
    diffs: [
      { x: 502, y: 56, r: 36, label: 'The moon changes its phase' },
      { x: 92, y: 214, r: 42, label: 'The tower gains a stripe' },
      { x: 225, y: 124, r: 30, label: 'A festival bulb burns out' },
      { x: 310, y: 182, r: 30, label: 'A pennant turns to gold' },
      { x: 350, y: 214, r: 34, label: 'An awning stripe turns teal' },
      { x: 490, y: 252, r: 30, label: 'The stall lantern goes dark' },
      { x: 340, y: 282, r: 34, label: 'The apples turn green' },
      { x: 516, y: 288, r: 32, label: 'A festival cake appears' },
      { x: 216, y: 292, r: 34, label: 'The boat flag turns gold' },
      { x: 96, y: 334, r: 30, label: 'The little boat lamp blows out' },
      { x: 258, y: 272, r: 36, label: 'A red balloon rises' },
      { x: 386, y: 338, r: 30, label: 'Marmalade wears a red collar' },
    ],
  },
  {
    id: 'observatory-dome', title: 'The Observatory Dome', rank: 'Master',
    time: 215, paint: paintObservatory,
    blurb: 'Planets, charts and brass.',
    diffs: [
      { x: 302, y: 58, r: 32, label: 'The moon changes its phase' },
      { x: 302, y: 262, r: 36, label: 'A telescope band turns teal' },
      { x: 335, y: 194, r: 38, label: 'The finder scope is taken off' },
      { x: 152, y: 118, r: 30, label: 'A model planet turns pink' },
      { x: 186, y: 76, r: 30, label: 'A model moon joins the mobile' },
      { x: 482, y: 128, r: 30, label: 'A chart star is inked red' },
      { x: 75, y: 316, r: 30, label: 'A shelf book turns to gold' },
      { x: 110, y: 168, r: 34, label: 'A continent turns amber' },
      { x: 452, y: 288, r: 36, label: 'The astrolabe ring turns red' },
      { x: 514, y: 282, r: 30, label: 'The candle flame dies' },
      { x: 404, y: 292, r: 30, label: 'The coffee goes cold' },
      { x: 183, y: 368, r: 30, label: 'Marmalade wears a red collar' },
    ],
  },
  {
    id: 'new-year-gull-rock', title: 'New Year at Gull Rock', rank: 'Grandmaster',
    time: 225, paint: paintNewYear,
    blurb: 'Fireworks over the quay.',
    diffs: [
      { x: 432, y: 78, r: 52, label: 'The great firework turns teal' },
      { x: 318, y: 52, r: 38, label: 'A small firework fizzles out' },
      { x: 70, y: 150, r: 30, label: 'The moon changes its phase' },
      { x: 108, y: 222, r: 42, label: 'The tower gains a stripe' },
      { x: 250, y: 253, r: 30, label: 'A cottage window goes dark' },
      { x: 358, y: 226, r: 36, label: 'A cottage roof turns teal' },
      { x: 255, y: 198, r: 30, label: 'A festival bulb burns out' },
      { x: 409, y: 230, r: 30, label: 'A pennant turns to gold' },
      { x: 262, y: 272, r: 34, label: 'An awning stripe turns gold' },
      { x: 482, y: 306, r: 30, label: 'The stall lantern goes dark' },
      { x: 228, y: 338, r: 34, label: 'The apples turn green' },
      { x: 331, y: 370, r: 30, label: 'Marmalade wears a red collar' },
    ],
  },
];
