// scenes-keeper.js — the four indoor plates of the keeper's almanac:
// the lamp room, the kitchen shelf, the chart desk and the dusk garden.
// Same contract as scenes-coast.js: paint(g, v), v = active differences.

import {
  PANEL_W, PANEL_H, skyGradient, disc, ring, box, roundBox, triangle,
  line, ellipse, star, gull, cloud, waveRows, scatterDots, scatterStars,
  cat, pottedPlant, lantern, book, jar, mug, planks, roundWindow,
  seededRandom,
} from './paint-kit.js';

// ---------------------------------------------------------------- scene 2
function paintLampRoom(g, v) {
  skyGradient(g, '#2b3a55', '#3d5478', '#5b7d99');
  // sea and sky seen through the glazing
  box(g, 0, 236, PANEL_W, 120, '#26597a');
  waveRows(g, 262, 340, 'rgba(220,242,250,0.7)', 13, 3);
  disc(g, 486, 74, 26, '#ffd98a');
  cloud(g, 110, 66, 0.8, 'rgba(255,244,224,0.9)');
  if (!v.has(0)) gull(g, 300, 84, 14, '#1d2733', false);
  gull(g, 356, 118, 11, '#1d2733', true);
  if (v.has(1)) fishingSilhouette(g);
  // glazing bars
  for (let i = 0; i <= 6; i++) {
    const x = (i * PANEL_W) / 6;
    box(g, x - 5, 0, 10, 356, '#232d3d');
  }
  box(g, 0, 0, PANEL_W, 14, '#232d3d');
  box(g, 0, 170, PANEL_W, 10, '#232d3d');
  // floor
  planks(g, 0, 356, PANEL_W, 64, '#6b5138', '#4f3a28', false, 37);
  // the great lens: concentric brass rings around a bright heart
  const lx = 252;
  const ly = 196;
  disc(g, lx, ly, 118, 'rgba(255,217,138,0.20)');
  disc(g, lx, ly, 96, '#f7d98b');
  disc(g, lx, ly, 80, '#ffe9b0');
  for (let i = 0; i < 4; i++) {
    ring(g, lx, ly, 88 - i * 17, '#c49a3f', 5);
  }
  if (v.has(2)) ring(g, lx, ly, 79, '#8a6a1f', 5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(g, lx + Math.cos(a) * 34, ly + Math.sin(a) * 34,
      lx + Math.cos(a) * 94, ly + Math.sin(a) * 94, 'rgba(160,116,44,0.65)', 3);
  }
  disc(g, lx, ly, 30, '#fff6d8');
  disc(g, lx, ly, 15, '#ffffff');
  // lens pedestal and winding crank
  box(g, lx - 52, 292, 104, 14, '#37404f');
  box(g, lx - 16, 306, 32, 50, '#2e3440');
  ring(g, lx + 74, 322, 17, '#8b93a1', 5);
  line(g, lx + 74, 322, lx + 88, 308, '#8b93a1', 5);
  disc(g, lx + 90, 306, 6, v.has(3) ? '#c94f42' : '#5b4232');
  // oil cans and tools on the left bench
  box(g, 24, 318, 118, 12, '#4f3a28');
  box(g, 34, 330, 10, 30, '#4f3a28');
  box(g, 122, 330, 10, 30, '#4f3a28');
  for (let i = 0; i < (v.has(4) ? 2 : 3); i++) {
    const cx = 48 + i * 36;
    roundBox(g, cx - 11, 282, 22, 36, 5, i === 1 ? '#2e8b8b' : '#c49a3f');
    triangle(g, cx - 5, 282, cx + 5, 282, cx + 14, 264, '#8b93a1');
  }
  // logbook open on the right stand
  box(g, 404, 322, 128, 10, '#4f3a28');
  box(g, 416, 332, 10, 28, '#4f3a28');
  box(g, 510, 332, 10, 28, '#4f3a28');
  g.fillStyle = '#f7f1e3';
  g.beginPath();
  g.moveTo(468, 322);
  g.lineTo(416, 310);
  g.lineTo(416, 282);
  g.lineTo(468, 294);
  g.lineTo(520, 282);
  g.lineTo(520, 310);
  g.closePath();
  g.fill();
  line(g, 468, 294, 468, 322, '#c9b183', 3);
  for (let i = 0; i < 4; i++) {
    line(g, 424, 292 + i * 7, 458, 300 + i * 7, '#8b93a1', 2.4);
    line(g, 478, 300 + i * 7, 512, 292 + i * 7, '#8b93a1', 2.4);
  }
  if (v.has(5)) star(g, 494, 288, 8, '#c94f42', 0);
  // wall clock showing the watch change
  disc(g, 92, 96, 34, '#f7f1e3');
  ring(g, 92, 96, 34, '#37404f', 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(g, 92 + Math.cos(a) * 26, 96 + Math.sin(a) * 26, 2.2, '#37404f');
  }
  line(g, 92, 96, 92, 74, '#1d2733', 4);
  line(g, 92, 96, v.has(6) ? 76 : 108, v.has(6) ? 108 : 108, '#1d2733', 4);
  disc(g, 92, 96, 4, '#c94f42');
  // hanging spare lantern and a coil of wick
  lantern(g, 452, 96, 0.95, !v.has(7));
  for (let i = 0; i < 3; i++) ring(g, 150, 392 - i * 7, 26 - i * 4, '#e8dcc0', 5);
  if (!v.has(8)) cat(g, 492, 384, 0.8, '#2e3440', '#e0a32e');
}

function fishingSilhouette(g) {
  g.fillStyle = '#1d2733';
  g.beginPath();
  g.moveTo(96, 268);
  g.lineTo(168, 268);
  g.lineTo(154, 284);
  g.lineTo(108, 284);
  g.closePath();
  g.fill();
  line(g, 132, 268, 132, 222, '#1d2733', 4);
  triangle(g, 136, 226, 136, 264, 160, 264, '#1d2733');
}

// ---------------------------------------------------------------- scene 3
function paintKitchenShelf(g, v) {
  skyGradient(g, '#f2e3c8', '#f7ecd4', '#efe0c2');
  // gingham curtain over the window
  roundBox(g, 392, 36, 132, 150, 8, '#a8d8e8');
  disc(g, 492, 74, 17, '#ffd98a');
  box(g, 392, 128, 132, 58, '#2e7d9b');
  waveRows(g, 142, 176, 'rgba(255,255,255,0.8)', 19, 2);
  if (!v.has(0)) gull(g, 430, 78, 11, '#33506b', false);
  for (let i = 0; i < 6; i++) {
    box(g, 392 + i * 22, 36, 11, 52, i % 2 ? '#e8a8a0' : '#c94f42');
  }
  box(g, 392, 84, 132, 7, '#a8433a');
  line(g, 458, 36, 458, 186, '#8a6a4a', 5);
  g.strokeStyle = '#8a6a4a';
  g.lineWidth = 6;
  g.beginPath();
  g.roundRect(392, 36, 132, 150, 8);
  g.stroke();
  pottedPlant(g, 458, 196, 0.85, '#b5533c', '#3f7d5a', v.has(1) ? '#e58bb1' : null);
  // wall clock, plates and a tide chart
  disc(g, 66, 74, 30, '#f7f1e3');
  ring(g, 66, 74, 30, '#8a4b3a', 5);
  line(g, 66, 74, 66, 54, '#1d2733', 4);
  line(g, 66, 74, 82, 82, '#1d2733', 4);
  for (let i = 0; i < (v.has(2) ? 4 : 3); i++) {
    const px = 138 + i * 52;
    disc(g, px, 70, 21, '#f7f1e3');
    ring(g, px, 70, 21, '#3d7ea6', 4);
    ring(g, px, 70, 11, '#a8c8dc', 3);
  }
  box(g, 120, 116, 150, 64, '#f7f1e3');
  g.strokeStyle = '#8a6a4a';
  g.lineWidth = 4;
  g.strokeRect(120, 116, 150, 64);
  g.strokeStyle = '#3d7ea6';
  g.lineWidth = 3.4;
  g.beginPath();
  for (let x = 0; x <= 134; x += 4) {
    const y = 148 + Math.sin(x / 16) * 17;
    if (x === 0) g.moveTo(128 + x, y); else g.lineTo(128 + x, y);
  }
  g.stroke();
  if (v.has(3)) disc(g, 222, 132, 6, '#c94f42');
  // two long shelves of jars, tins and mugs
  for (const sy of [238, 322]) {
    box(g, 28, sy, 504, 12, '#8a6a4a');
    box(g, 28, sy + 12, 504, 5, '#6b5138');
    for (const bx of [52, 268, 484]) {
      triangle(g, bx, sy + 17, bx + 26, sy + 17, bx, sy + 44, '#6b5138');
    }
  }
  jar(g, 44, 190, 36, 48, '#e07b39', '#c94f42');
  jar(g, 92, 198, 32, 40, '#7a9e4f', '#8a6a4a');
  jar(g, 136, 186, 38, 52, '#c94f7c', v.has(4) ? '#2e8b8b' : '#e0a32e');
  jar(g, 186, 200, 30, 38, '#e0c34f', '#8a6a4a');
  if (!v.has(5)) jar(g, 228, 192, 34, 46, '#a8433a', '#37404f');
  // tea tins with labels
  for (let i = 0; i < 3; i++) {
    const tx = 282 + i * 46;
    roundBox(g, tx, 192, 38, 46, 4, ['#2e6b8a', '#3f7d5a', '#8a4b3a'][i]);
    box(g, tx + 6, 206, 26, 17, '#f7f1e3');
    star(g, tx + 19, 214, 6, i === 1 && v.has(6) ? '#c94f42' : '#e0a32e', 0);
  }
  mug(g, 446, 222, 1.05, '#c94f42', true);
  mug(g, 498, 222, 1.05, v.has(7) ? '#2e8b8b' : '#3d7ea6', !v.has(7));
  // lower shelf: bowls, a teapot, cookbooks, eggs
  for (let i = 0; i < 3; i++) {
    ellipse(g, 72, 308 - i * 15, 34, 11, ['#3d7ea6', '#e0a32e', '#c94f42'][i]);
  }
  ellipse(g, 168, 300, 34, 24, v.has(8) ? '#7a5fa8' : '#2e8b8b');
  triangle(g, 136, 292, 112, 278, 140, 282, v.has(8) ? '#7a5fa8' : '#2e8b8b');
  g.strokeStyle = v.has(8) ? '#7a5fa8' : '#2e8b8b';
  g.lineWidth = 7;
  g.beginPath();
  g.arc(204, 298, 15, -Math.PI / 2, Math.PI / 2);
  g.stroke();
  disc(g, 168, 274, 7, '#37404f');
  if (v.has(9)) {
    g.strokeStyle = 'rgba(120,130,145,0.8)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(118, 272);
    g.quadraticCurveTo(110, 258, 118, 244);
    g.stroke();
  }
  const bookColors = ['#a8433a', '#2e6b8a', '#3f7d5a', '#e0a32e', '#7a5fa8'];
  for (let i = 0; i < 5; i++) {
    book(g, 246 + i * 27, 262 + (i === 4 ? 8 : 0), 23, 60 - (i === 4 ? 8 : 0), bookColors[i]);
  }
  if (v.has(10)) book(g, 384, 270, 23, 52, '#c94f7c');
  // egg basket
  g.fillStyle = '#c9a86a';
  g.beginPath();
  g.moveTo(428, 292);
  g.lineTo(500, 292);
  g.lineTo(488, 322);
  g.lineTo(440, 322);
  g.closePath();
  g.fill();
  for (let i = 0; i < 4; i++) ellipse(g, 446 + i * 14, 288, 8, 10, '#f7ecd4');
  // hanging herbs and garlic by the window, utensils on a rail
  for (const hx of [34, 58, 82]) {
    line(g, hx, 108, hx, 132, '#6b5138', 2.5);
    for (let i = 0; i < 4; i++) ellipse(g, hx + (i % 2 ? 6 : -6), 138 + i * 11, 7, 4, '#3f7d5a', i % 2 ? 0.6 : -0.6);
  }
  line(g, 282, 108, 384, 108, '#8a6a4a', 4);
  for (const [ux, uc] of [[296, '#c94f42'], [322, '#3d7ea6'], [348, '#e0a32e'], [372, '#2e8b8b']]) {
    line(g, ux, 108, ux, 128, '#6b5138', 3);
    ellipse(g, ux, 140, 9, 13, uc);
  }
  // floor, rug and the cat waiting for fish
  planks(g, 0, 366, PANEL_W, 54, '#a37c52', '#8a6a4a', false, 43);
  ellipse(g, 280, 398, 170, 17, '#b5533c');
  ellipse(g, 280, 398, 132, 12, '#e0a32e');
  ellipse(g, 280, 398, 92, 8, '#b5533c');
  cat(g, 96, 384, 0.9, '#e07b39', '#2e6b8a');
  ellipse(g, 150, 398, 24, 7, '#3d7ea6');
  ellipse(g, 150, 394, 13, 5, '#a8c8dc');
  triangle(g, 162, 394, 174, 388, 174, 400, '#a8c8dc');
  // foreground table: bread, cheese, jam and the keeper's mug
  box(g, 392, 372, 150, 12, '#8a6a4a');
  box(g, 404, 384, 12, 36, '#6b5138'); box(g, 518, 384, 12, 36, '#6b5138');
  ellipse(g, 438, 364, 34, 14, '#d9a05a');
  for (let i = 0; i < 3; i++) line(g, 420 + i * 16, 354, 428 + i * 16, 364, '#a9715c', 3.5);
  triangle(g, 486, 372, 520, 372, 520, 348, '#e0c34f');
  disc(g, 508, 362, 4, '#c9a83a'); disc(g, 498, 368, 3, '#c9a83a');
  jar(g, 398, 338, 26, 34, '#c94f7c', '#8a4b3a');
  mug(g, 522, 358, 0.9, '#c94f42', true);
  // stool with a folded tea towel
  box(g, 330, 384, 52, 10, '#a9715c');
  box(g, 338, 394, 9, 26, '#6b5138'); box(g, 366, 394, 9, 26, '#6b5138');
  box(g, 342, 368, 30, 16, '#e8a8a0'); box(g, 342, 374, 30, 4, '#c94f42');
}

// ---------------------------------------------------------------- scene 7
function compassRose(g, x, y, r, color) {
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const len = i % 2 === 0 ? r : r * 0.55;
    triangle(g,
      x + Math.cos(a + 0.16) * r * 0.18, y + Math.sin(a + 0.16) * r * 0.18,
      x + Math.cos(a - 0.16) * r * 0.18, y + Math.sin(a - 0.16) * r * 0.18,
      x + Math.cos(a) * len, y + Math.sin(a) * len, color);
  }
  disc(g, x, y, r * 0.14, color);
}

function paintChartDesk(g, v) {
  planks(g, 0, 0, PANEL_W, PANEL_H, '#5f4630', '#4a3624', true, 47);
  // the great chart, pinned and curling
  g.fillStyle = '#f2e6cf';
  g.beginPath();
  g.moveTo(58, 44);
  g.lineTo(402, 30);
  g.lineTo(418, 300);
  g.lineTo(74, 322);
  g.closePath();
  g.fill();
  g.strokeStyle = '#c9b183';
  g.lineWidth = 3;
  g.stroke();
  for (const [px, py] of [[66, 52], [394, 38], [410, 292], [82, 314]]) {
    disc(g, px, py, 6, '#c94f42');
  }
  // coastline, soundings and a dotted course
  g.strokeStyle = '#3d7ea6';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(70, 250);
  g.bezierCurveTo(150, 190, 130, 120, 210, 96);
  g.bezierCurveTo(290, 72, 330, 130, 406, 108);
  g.stroke();
  g.fillStyle = '#e8d9ae';
  g.beginPath();
  g.moveTo(70, 250);
  g.bezierCurveTo(150, 190, 130, 120, 210, 96);
  g.bezierCurveTo(290, 72, 330, 130, 406, 108);
  g.lineTo(402, 30);
  g.lineTo(58, 44);
  g.closePath();
  g.fill();
  scatterDots(g, 46, 61, 'rgba(61,126,166,0.55)', 86, 170, 398, 300, 1.2, 2.4);
  g.strokeStyle = '#a8433a';
  g.lineWidth = 3;
  g.setLineDash([8, 8]);
  g.beginPath();
  g.moveTo(104, 286);
  g.quadraticCurveTo(220, 226, 322, 252);
  g.quadraticCurveTo(372, 264, 392, 214);
  g.stroke();
  g.setLineDash([]);
  // X marks the wreck — or does it?
  const xx = v.has(0) ? 352 : 322;
  line(g, xx - 11, 241, xx + 11, 263, '#a8433a', 5);
  line(g, xx + 11, 241, xx - 11, 263, '#a8433a', 5);
  compassRose(g, 138, 112, 40, '#8a6a4a');
  if (v.has(1)) star(g, 138, 60, 9, '#c94f42', 0);
  // a tiny lighthouse drawn on the chart
  triangle(g, 252, 128, 268, 128, 264, 84, '#c94f42');
  triangle(g, 254, 112, 266, 112, 264, 98, '#f7f1e3');
  disc(g, 260, 80, 6, v.has(2) ? '#8b93a1' : '#ffd98a');
  // sea serpent in the margin, strictly unofficial
  if (!v.has(3)) {
    g.strokeStyle = '#3f7d5a';
    g.lineWidth = 7;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(96, 300);
    g.quadraticCurveTo(120, 272, 146, 296);
    g.quadraticCurveTo(168, 316, 190, 292);
    g.stroke();
    disc(g, 196, 288, 9, '#3f7d5a');
    disc(g, 199, 285, 2.2, '#1d2733');
  }
  // brass compass, dividers, magnifier
  disc(g, 470, 96, 44, '#c49a3f');
  disc(g, 470, 96, 36, '#f7f1e3');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(g, 470 + Math.cos(a) * 29, 96 + Math.sin(a) * 29, 2, '#8a6a4a');
  }
  const na = v.has(4) ? Math.PI * 0.75 : -Math.PI / 2;
  triangle(g, 462, 96, 478, 96, 470 + Math.cos(na) * 30, 96 + Math.sin(na) * 30, '#c94f42');
  triangle(g, 462, 96, 478, 96, 470 - Math.cos(na) * 24, 96 - Math.sin(na) * 24, '#37404f');
  disc(g, 470, 96, 5, '#37404f');
  line(g, 448, 196, 424, 272, '#c9cdd4', 5);
  line(g, 448, 196, 476, 268, '#c9cdd4', 5);
  disc(g, 448, 192, 9, '#8b93a1');
  ring(g, 492, 238, 30, '#8a6a4a', 7);
  disc(g, 492, 238, 26, 'rgba(200,230,245,0.35)');
  line(g, 514, 260, 540, 292, '#5b4232', 10);
  if (v.has(5)) star(g, 492, 238, 11, '#c94f42', 0.3);
  // inkwell, quill and sealing wax
  roundBox(g, 452, 318, 40, 34, 6, '#232d3d');
  ellipse(g, 472, 318, 20, 6, '#37404f');
  if (!v.has(6)) {
    g.strokeStyle = '#f7f1e3';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(472, 318);
    g.quadraticCurveTo(500, 272, 528, 258);
    g.stroke();
    ellipse(g, 516, 272, 10, 22, 'rgba(247,241,227,0.9)', 0.7);
  }
  disc(g, 410, 366, 15, '#a8433a');
  star(g, 410, 366, 8, '#e8a8a0', 0);
  // stacked almanacs and a mug going cold
  book(g, 66, 352, 96, 26, '#2e6b8a');
  book(g, 76, 328, 84, 24, '#a8433a');
  if (v.has(7)) book(g, 86, 306, 72, 22, '#3f7d5a');
  mug(g, 212, 372, 1.1, '#e0a32e', !v.has(8));
  // spectacles resting on the chart corner
  ring(g, 356, 316, 17, '#37404f', 3.4);
  ring(g, 398, 316, 17, '#37404f', 3.4);
  line(g, 373, 312, 381, 312, '#37404f', 3.4);
  if (v.has(9)) line(g, 415, 310, 446, 296, '#37404f', 3.4);
  // candle in a brass holder, burning low
  disc(g, 516, 392, 30, 'rgba(255,205,110,0.22)');
  box(g, 506, 348, 20, 44, '#f2e6cf');
  ellipse(g, 516, 338, 6, 12, v.has(10) ? '#8b93a1' : '#ff9d45');
  ellipse(g, 516, 394, 24, 7, '#c49a3f');
  // a brass key nobody admits to owning
  if (v.has(11)) {
    ring(g, 300, 382, 13, '#c49a3f', 5);
    line(g, 312, 382, 348, 382, '#c49a3f', 6);
    line(g, 338, 382, 338, 396, '#c49a3f', 6);
    line(g, 350, 382, 350, 392, '#c49a3f', 6);
  } else {
    for (let i = 0; i < 3; i++) ring(g, 322, 388 - i * 6, 24 - i * 4, '#c9a86a', 5);
  }
}

// ---------------------------------------------------------------- scene 8
function paintDuskGarden(g, v) {
  skyGradient(g, '#3a3a6b', '#8a5a7d', '#e8975a');
  scatterStars(g, 34, 103, 'rgba(255,244,214,0.9)', 120);
  disc(g, 84, 64, 24, '#f7ecd4');
  disc(g, 96, 56, 20, '#3a3a6b');
  cloud(g, 300, 60, 0.9, 'rgba(90,64,104,0.85)');
  cloud(g, 478, 104, 0.65, 'rgba(110,74,110,0.8)');
  // distant sea sliver and the tower behind the garden wall
  box(g, 0, 196, PANEL_W, 26, '#33506b');
  waveRows(g, 206, 218, 'rgba(255,220,170,0.7)', 29, 1);
  g.fillStyle = '#e8e0cc';
  g.beginPath();
  g.moveTo(486, 222);
  g.lineTo(494, 96);
  g.lineTo(522, 96);
  g.lineTo(530, 222);
  g.closePath();
  g.fill();
  box(g, 490, 140, 36, 22, '#c94f42');
  box(g, 493, 182, 30, 20, '#c94f42');
  box(g, 492, 74, 32, 24, '#ffd98a');
  triangle(g, 486, 74, 530, 74, 508, 52, '#232d3d');
  if (v.has(0)) {
    g.fillStyle = 'rgba(255,226,140,0.22)';
    g.beginPath();
    g.moveTo(508, 86);
    g.lineTo(240, 40);
    g.lineTo(240, 130);
    g.closePath();
    g.fill();
  }
  // garden ground and winding path
  box(g, 0, 222, PANEL_W, PANEL_H - 222, '#33523e');
  g.fillStyle = '#2a4634';
  g.beginPath();
  g.moveTo(0, 420);
  g.lineTo(0, 322);
  g.lineTo(220, 292);
  g.lineTo(560, 330);
  g.lineTo(560, 420);
  g.closePath();
  g.fill();
  for (let i = 0; i < 6; i++) {
    ellipse(g, 268 + Math.sin(i * 1.2) * 26, 246 + i * 30, 30 - i * 1.5, 10, '#c9b183');
  }
  // picket fence
  for (let x = 8; x < PANEL_W - 8; x += 34) {
    if (x > 226 && x < 316) continue;
    box(g, x, 232, 13, 52, '#e8e0cc');
    triangle(g, x, 232, x + 13, 232, x + 6.5, 220, '#e8e0cc');
  }
  box(g, 0, 248, 232, 8, '#d9cfb4');
  box(g, 316, 248, 244, 8, '#d9cfb4');
  if (v.has(1)) {
    // one picket painted the keeper's red
    box(g, 144, 232, 13, 52, '#c94f42');
    triangle(g, 144, 232, 157, 232, 150.5, 220, '#c94f42');
  }
  // gate, ajar or latched
  g.save();
  g.translate(232, 284);
  g.rotate(v.has(2) ? -0.5 : 0);
  for (let i = 0; i < 3; i++) box(g, 6 + i * 26, -52, 13, 52, '#f2e6cf');
  box(g, 2, -40, 80, 8, '#e0d4b8');
  box(g, 2, -16, 80, 8, '#e0d4b8');
  g.restore();
  // flower beds: rows of blooms in two palettes
  const rnd = seededRandom(109);
  const bedColors = ['#e58bb1', '#e0a32e', '#c94f7c', '#f2e6cf'];
  for (let i = 0; i < 44; i++) {
    const left = i < 22;
    const x = left ? 18 + rnd() * 196 : 336 + rnd() * 206;
    const y = 306 + rnd() * 96;
    line(g, x, y + 12, x, y, '#3f7d5a', 2.6);
    disc(g, x, y, 5.4, bedColors[i % 4]);
    disc(g, x, y, 2.2, '#fff3c4');
  }
  if (v.has(3)) {
    // a whole row of white blooms where pink ones grew
    for (let i = 0; i < 6; i++) {
      const x = 40 + i * 32;
      line(g, x, 344, x, 330, '#3f7d5a', 2.6);
      disc(g, x, 328, 6.4, '#ffffff');
      disc(g, x, 328, 2.4, '#e0a32e');
    }
  }
  // sunflowers standing guard
  for (const [sx, sy] of [[66, 268], [452, 262]]) {
    line(g, sx, sy + 66, sx, sy, '#3f7d5a', 6);
    ellipse(g, sx - 14, sy + 34, 13, 6, '#3f7d5a', -0.6);
    ellipse(g, sx + 14, sy + 44, 13, 6, '#3f7d5a', 0.6);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ellipse(g, sx + Math.cos(a) * 17, sy + Math.sin(a) * 17, 9, 5, '#e0a32e', a);
    }
    disc(g, sx, sy, 13, '#6b4632');
  }
  if (!v.has(4)) {
    line(g, 118, 334, 118, 288, '#3f7d5a', 5);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ellipse(g, 118 + Math.cos(a) * 13, 282 + Math.sin(a) * 13, 7, 4, '#e0a32e', a);
    }
    disc(g, 118, 282, 10, '#6b4632');
  }
  // birdhouse on a post, with a tenant
  line(g, 388, 340, 388, 272, '#6b5138', 7);
  box(g, 364, 226, 48, 48, '#3d7ea6');
  triangle(g, 356, 228, 420, 228, 388, 200, '#8a4b3a');
  disc(g, 388, 248, 10, '#1d2733');
  line(g, 378, 266, 398, 266, '#6b5138', 5);
  if (v.has(5)) {
    disc(g, 388, 246, 7, '#e07b39');
    triangle(g, 394, 246, 404, 249, 394, 252, '#e0a32e');
    disc(g, 390, 244, 1.8, '#1d2733');
  }
  // watering can and tools by the bed
  ellipse(g, 168, 386, 26, 19, v.has(6) ? '#c94f42' : '#2e8b8b');
  line(g, 146, 378, 118, 362, v.has(6) ? '#c94f42' : '#2e8b8b', 8);
  disc(g, 114, 360, 8, '#8b93a1');
  g.strokeStyle = v.has(6) ? '#c94f42' : '#2e8b8b';
  g.lineWidth = 6;
  g.beginPath();
  g.arc(168, 366, 17, Math.PI, Math.PI * 2);
  g.stroke();
  line(g, 486, 404, 500, 356, '#8a6a4a', 6);
  triangle(g, 492, 356, 508, 356, 500, 332, '#c9cdd4');
  // string of garden lanterns
  g.strokeStyle = 'rgba(29,39,51,0.8)';
  g.lineWidth = 2.4;
  g.beginPath();
  g.moveTo(20, 150);
  g.quadraticCurveTo(210, 206, 420, 152);
  g.stroke();
  const lanternColors = ['#ffd98a', '#e58bb1', '#a8d8e8', '#ffd98a', '#e0a32e', '#e58bb1'];
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const x = 44 + t * 352;
    const y = 158 + Math.sin(t * Math.PI) * 34;
    const lit = !(i === 3 && v.has(7));
    if (lit) disc(g, x, y + 12, 17, 'rgba(255,217,138,0.30)');
    ellipse(g, x, y + 12, 10, 13, lit ? lanternColors[i] : '#5b6575');
    line(g, x, y - 2, x, y + 2, '#1d2733', 3);
  }
  // fireflies — count them if you dare; the extra swarm rises
  // over the middle bed, where the journal says to look
  const ff = seededRandom(113);
  const ffCount = v.has(8) ? 14 : 8;
  const swarm = [[268, 308], [296, 292], [326, 312], [282, 344], [318, 350], [300, 326]];
  for (let i = 0; i < ffCount; i++) {
    const seededX = 24 + ff() * 500;
    const seededY = 250 + ff() * 140;
    const x = i >= 8 ? swarm[i - 8][0] : seededX;
    const y = i >= 8 ? swarm[i - 8][1] : seededY;
    disc(g, x, y, 5.5, 'rgba(255,240,170,0.35)');
    disc(g, x, y, 2.2, '#fff0aa');
  }
  // the cat on the bench, and a teapot left to cool
  box(g, 36, 356, 104, 10, '#6b5138');
  box(g, 44, 366, 10, 30, '#4f3a28');
  box(g, 122, 366, 10, 30, '#4f3a28');
  box(g, 36, 330, 104, 8, '#6b5138');
  cat(g, 74, 338, 0.85, '#2e3440', v.has(9) ? '#c94f42' : '#e0a32e');
  mug(g, 122, 346, 0.9, '#3d7ea6', !v.has(10));
  // a hedgehog under the sunflower, minding its business
  if (v.has(11)) {
    ellipse(g, 452, 398, 24, 14, '#6b5138');
    for (let i = 0; i < 9; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      line(g, 452 + Math.cos(a) * 20, 398 + Math.sin(a) * 11,
        452 + Math.cos(a) * 28, 398 + Math.sin(a) * 16, '#4a3624', 3);
    }
    disc(g, 476, 398, 8, '#e8c9a8');
    disc(g, 480, 396, 2, '#1d2733');
  } else {
    ellipse(g, 452, 402, 26, 10, '#2a4634');
    scatterDots(g, 12, 127, '#3f7d5a', 428, 392, 478, 410, 1.6, 3);
  }
}

export const KEEPER_SCENES = [
  {
    id: 'lamp-room', title: 'The Lamp Room', rank: 'Easy',
    time: 160, paint: paintLampRoom,
    blurb: 'Brass, glass and the great lens at the top of the tower.',
    diffs: [
      { x: 300, y: 84, r: 30, label: 'A gull leaves the glazing' },
      { x: 132, y: 248, r: 42, label: 'A boat crosses the view' },
      { x: 252, y: 118, r: 44, label: 'The lens gains a brass ring' },
      { x: 342, y: 314, r: 28, label: 'The crank handle turns red' },
      { x: 120, y: 292, r: 32, label: 'An oil can is taken away' },
      { x: 494, y: 288, r: 28, label: 'A star is inked in the logbook' },
      { x: 92, y: 96, r: 38, label: 'The watch clock tells another time' },
      { x: 452, y: 96, r: 34, label: 'The spare lantern goes dark' },
      { x: 492, y: 376, r: 34, label: 'The cat leaves the lamp room' },
    ],
  },
  {
    id: 'kitchen-shelf', title: "The Keeper's Kitchen Shelf", rank: 'Medium',
    time: 175, paint: paintKitchenShelf,
    blurb: 'Preserves, tea tins and a cat who knows where the fish is.',
    diffs: [
      { x: 430, y: 78, r: 28, label: 'The gull leaves the window' },
      { x: 458, y: 172, r: 36, label: 'The sill plant blooms pink' },
      { x: 294, y: 70, r: 30, label: 'A fourth plate joins the wall' },
      { x: 222, y: 132, r: 28, label: 'High tide is marked in red' },
      { x: 155, y: 196, r: 30, label: 'A jar lid turns sea-green' },
      { x: 245, y: 212, r: 32, label: 'A preserve jar is taken down' },
      { x: 347, y: 214, r: 28, label: 'The tea tin star turns red' },
      { x: 498, y: 216, r: 32, label: 'The blue mug turns green and cold' },
      { x: 168, y: 296, r: 42, label: 'The teapot turns violet' },
      { x: 118, y: 262, r: 30, label: 'Steam curls from the spout' },
      { x: 396, y: 294, r: 32, label: 'An extra cookbook appears' },
    ],
  },
  {
    id: 'chart-desk', title: 'Chart & Compass Desk', rank: 'Expert',
    time: 205, paint: paintChartDesk,
    blurb: 'Courses, soundings and one strictly unofficial sea serpent.',
    diffs: [
      { x: 337, y: 252, r: 36, label: 'The wreck mark moves east' },
      { x: 138, y: 60, r: 28, label: 'North is starred in red' },
      { x: 260, y: 80, r: 26, label: 'The charted light goes out' },
      { x: 146, y: 292, r: 44, label: 'The sea serpent swims away' },
      { x: 470, y: 96, r: 46, label: 'The compass needle swings' },
      { x: 492, y: 238, r: 36, label: 'A star hides under the magnifier' },
      { x: 500, y: 288, r: 40, label: 'The quill leaves the inkwell' },
      { x: 122, y: 318, r: 40, label: 'A third almanac joins the stack' },
      { x: 212, y: 352, r: 32, label: 'The coffee goes cold' },
      { x: 430, y: 302, r: 32, label: 'The spectacles gain an arm' },
      { x: 516, y: 340, r: 30, label: 'The candle flame dies' },
      { x: 326, y: 386, r: 42, label: 'A brass key replaces the rope coil' },
    ],
  },
  {
    id: 'dusk-garden', title: "The Keeper's Garden at Dusk", rank: 'Grandmaster',
    time: 220, paint: paintDuskGarden,
    blurb: 'Lanterns, fireflies and the first sweep of the beam.',
    diffs: [
      { x: 370, y: 84, r: 44, label: 'The beam sweeps the garden' },
      { x: 150, y: 254, r: 30, label: 'One picket is painted red' },
      { x: 272, y: 258, r: 42, label: 'The garden gate swings open' },
      { x: 120, y: 332, r: 44, label: 'White blooms replace the pink row' },
      { x: 118, y: 306, r: 36, label: 'A sunflower is cut' },
      { x: 388, y: 244, r: 30, label: 'A robin moves into the birdhouse' },
      { x: 168, y: 380, r: 40, label: 'The watering can turns red' },
      { x: 255, y: 196, r: 32, label: 'A garden lantern goes out' },
      { x: 300, y: 330, r: 56, label: 'More fireflies rise' },
      { x: 74, y: 332, r: 34, label: 'The cat wears a red collar' },
      { x: 122, y: 330, r: 28, label: 'The tea on the bench goes cold' },
      { x: 452, y: 396, r: 38, label: 'A hedgehog visits the bed' },
    ],
  },
];
