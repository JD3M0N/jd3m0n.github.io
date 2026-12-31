// Todo el arte se dibuja con rectángulos de 1 "píxel" lógico; el CSS lo escala por enteros.
const INK = '#0d2b38';
const pen = g => (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const line = (r, c, x0, y0, x1, y1, t = 1) => {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= n; i++) r(c, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, t, t);
};
const disc = (r, c, cx, cy, R) => { for (let y = -R; y <= R; y++) { const w = Math.floor(Math.sqrt(R * R - y * y + R * .6)); r(c, cx - w, cy + y, w * 2 + 1, 1); } };
const dither = (r, c, x, y, w, rows) => { for (let j = 0; j < rows; j++) for (let i = (j % 2) * 2; i < w; i += 4 - (j > rows / 2) * 2) r(c, x + i, y + j); };
const sprite = (r, rows, pal, x, y, flip) => rows.forEach((s, j) => [...s].forEach((ch, i) => { if (pal[ch]) r(pal[ch], x + (flip ? s.length - 1 - i : i), y + j); }));

/* ---------- Personaje ---------- */
const HERO_PAL = { h: '#33211f', s: '#e0a578', S: '#b97750', e: INK, t: '#d62f45', T: '#9c1c36', b: '#ffc145', B: '#c98a1e', j: '#28496b', J: '#1c3450', k: '#fffaf0' };
const BODY = ['...hhhhhh...', '..hhhhhhhh..', '..hhhhhhhhh.', '..hhhhsshs..', '..hhsssses..', '..hSssssss..', '...Ssssss...', '....SSs.....', '...tttttt...', '.bbttttttt..', '.bbtttTttt..', '.bBtttTttt..', '.bBtttTtts..', '.BBttttTss..', '...jjjjjj...', '...jjjjjj...'];
const LEGS = [
  ['...jj..jj...', '...jj..jj...', '...JJ..jj...', '...kkk.kkk..'],
  ['..jjj..jjj..', '..jj....jj..', '.JJ.....jj..', '.kkk....kkk.'],
  ['...jjjjj....', '....jjjj....', '....JJjj....', '....kkkkk...'],
];
const hero = (r, x, y, frame, flip) => sprite(r, [...BODY, ...LEGS[frame]], HERO_PAL, x, y - 20, flip);

/* ---------- La Habana ---------- */
function facade(r, x, base, w, floors, c, d, l) {
  const h = 24 + floors * 19, top = base - h;
  r(c, x, top, w, h); r(d, x + w - 4, top, 4, h);
  r(l, x - 1, top - 2, w + 2, 3); r(d, x, top + 1, w, 1);
  for (let i = 2; i < w - 2; i += 4) r(l, x + i, top - 5, 2, 3);
  r(l, x, top - 6, w, 1);
  const n = Math.floor(w / 12), gap = w / n;
  for (let f = 0; f < floors; f++) {
    const y = top + 5 + f * 19;
    for (let i = 0; i < n; i++) {
      const X = x + i * gap + gap / 2 - 3;
      r(l, X - 1, y - 1, 8, 13); r('#1c5a66', X, y, 6, 12); r('#2f8f91', X, y, 2, 12); r('#ffe9b8', X + 2, y + 1, 1, 2);
    }
    r(l, x + 1, y + 13, w - 2, 1);
    for (let i = 2; i < w - 2; i += 2) r(INK, x + i, y + 9, 1, 4);
    r(INK, x + 2, y + 8, w - 4, 1);
  }
  for (let i = 0; i < n; i++) {           // soportales
    const X = x + i * gap + 2, W = gap - 4;
    r('#123c49', X, base - 15, W, 15); r('#123c49', X + 1, base - 17, W - 2, 2); r('#0d2b38', X + W - 2, base - 13, 2, 13);
    r(l, X - 2, base - 13, 2, 1);
  }
  r(l, x, base - 21, w, 2);
}
function palm(r, x, y, h) {
  r('#b9a68c', x, y - h, 3, h); r('#8d7b66', x + 2, y - h, 1, h); r('#2c7a4b', x, y - h - 6, 3, 7);
  const ty = y - h - 6;
  for (const [dx, dy] of [[-13, 5], [-14, -2], [-8, -8], [0, -10], [9, -8], [15, -2], [14, 5]]) {
    line(r, '#1f5f3f', x + 1, ty + 1, x + 1 + dx, ty + dy + 2, 2); line(r, '#46a35e', x + 1, ty, x + 1 + dx, ty + dy, 1);
  }
}
function morro(r, x, hz) {
  const rock = [[0, 5, 92], [4, 9, 84], [10, 13, 76], [16, 17, 68]];
  for (const [dx, up, w] of rock) r('#8a7a68', x + dx, hz - up, w, up);
  for (let i = 0; i < 14; i++) r('#6b5e55', x + 6 + (i * 23) % 78, hz - 3 - (i * 7) % 11, 5, 2);
  r('#dcb98a', x + 22, hz - 29, 58, 13); r('#b88f63', x + 22, hz - 18, 58, 2); r('#c7a071', x + 60, hz - 29, 20, 11);
  for (let i = 0; i < 58; i += 5) r('#dcb98a', x + 22 + i, hz - 31, 3, 2);
  r('#dcb98a', x + 14, hz - 24, 10, 9); r('#b88f63', x + 14, hz - 24, 10, 1);
  const L = x + 34;                       // faro
  r('#fff3d9', L, hz - 58, 8, 29); r('#d8c3a0', L + 5, hz - 58, 3, 29);
  r('#fff3d9', L - 1, hz - 34, 10, 5); r(INK, L - 1, hz - 59, 10, 1); r('#ffd98a', L + 1, hz - 64, 6, 5); r(INK, L + 3, hz - 64, 1, 5);
  r('#d62f45', L, hz - 66, 8, 2); r('#d62f45', L + 2, hz - 68, 4, 2);
  r(INK, x + 66, hz - 42, 1, 12); r('#d62f45', x + 67, hz - 42, 7, 4);
}
function cloud(r, x, y, s) {
  const P = [[0, 9, 44, 5], [6, 5, 32, 5], [12, 1, 16, 5], [26, 3, 8, 4]];
  for (const [a, b, w, h] of P) r('#fffaf0', x + a * s, y + b * s, w * s, h * s);
  r('#c4eeE6', x + 2 * s, y + 13 * s, 40 * s, 1 * s); r('#c4eee6', x + 8 * s, y + 10 * s, 14 * s, 1);
}
function car(r, x, y, c, d) {
  r(c, x, y - 11, 52, 6); r(c, x + 2, y - 13, 48, 3); r(d, x, y - 6, 52, 2); r(c, x - 1, y - 14, 5, 4);
  r(c, x + 14, y - 20, 22, 2); r(c, x + 12, y - 18, 2, 6); r(c, x + 36, y - 18, 2, 6); r(c, x + 24, y - 18, 2, 6);
  r('#bff0ea', x + 14, y - 18, 10, 5); r('#bff0ea', x + 26, y - 18, 10, 5); r('#fffaf0', x + 28, y - 18, 2, 5);
  r('#fffaf0', x + 4, y - 9, 44, 1); r('#ffd98a', x + 50, y - 11, 2, 3); r('#d9e4e2', x - 2, y - 5, 5, 2); r('#d9e4e2', x + 49, y - 5, 5, 2);
  for (const w of [9, 38]) { r(INK, x + w - 1, y - 7, 10, 6); r(INK, x + w, y - 8, 8, 8); r('#fffaf0', x + w + 2, y - 6, 4, 4); r('#8a9aa0', x + w + 3, y - 5, 2, 2); }
}
const gull = (r, x, y, up) => { r('#fffaf0', x + 3, y, 2, 2); r('#fffaf0', x, y + (up ? -2 : 1), 2); r('#fffaf0', x + 1, y + (up ? -1 : 0), 2); r('#fffaf0', x + 5, y + (up ? -1 : 0), 2); r('#fffaf0', x + 6, y + (up ? -2 : 1), 2); };

function habana(r, W, H, t, me) {
  const hz = H - 60, walk = H - 34, road = H - 18;
  dither(r, '#a5e5dc', 0, hz - 34, W, 12); r('#a5e5dc', 0, hz - 22, W, 8); dither(r, '#d3f3e4', 0, hz - 14, W, 6); r('#d3f3e4', 0, hz - 8, W, 8);
  // Las nubes se mecen fuera de la columna de texto
  const sway = (x, n) => x + Math.sin(t / n) * 9;
  if (W > 250) { cloud(r, sway(W * .68, 9), hz - 84, 1); cloud(r, sway(W * .85, 13), hz - 108, 1); } else cloud(r, sway(W * .4, 9), hz - 34, 1);
  morro(r, W > 200 ? W - 112 : W - 74, hz + 2);
  r('#1f9aa6', 0, hz, W, 60); r('#17808f', 0, hz + 9, W, 50); r('#126a7a', 0, hz + 18, W, 40);
  for (let i = 0; i < W / 5; i++) {
    const y = (i * 7) % 24, X = (i * 37 + Math.floor(t * (1 + y / 12)) * 1) % (W + 10) - 5;
    r(y < 9 ? '#8fe0da' : '#5cc0c4', X, hz + 1 + y, 3 + y / 5, 1);
  }
  // muro del Malecón
  r('#f3dcae', 0, walk - 8, W, 3); r('#cda873', 0, walk - 5, W, 7); for (let x = 9; x < W; x += 26) r('#a98556', x, walk - 5, 1, 7);
  const sp = Math.floor(t / 1.6) % 4, sx = W * .62;                       // salpicadura de ola
  if (t % 6.4 < 1.8) { const k = Math.sin((t % 6.4) / 1.8 * Math.PI) * 12; for (let i = 0; i < 12; i++) r(i % 3 ? '#fffaf0' : '#bff0ea', sx + i * 3 - 14 + sp, walk - 9 - k * Math.sin((i + 1) / 13 * Math.PI) + (i * 5) % 4, 2, 2); }
  r('#e9c795', 0, walk + 2, W, 14); r('#d2a974', 0, walk + 14, W, 2); for (let x = 4; x < W; x += 20) r('#d9b27f', x, walk + 7 + (x % 3), 7, 1);
  const F = [[36, 2, '#f28c8c', '#c9606a', '#fff0d8'], [30, 1, '#ffd15c', '#d79a2f', '#fffaf0'], [38, 2, '#8bd0b0', '#569c86', '#fff6df'], [28, 1, '#f3a65a', '#c4743a', '#fff0d8']];
  let x = -6; for (const [w, n, c, d, l] of F.slice(0, W > 420 ? 4 : W > 300 ? 3 : W > 200 ? 2 : 1)) { facade(r, x, walk + 5, w, n, c, d, l); x += w; }
  palm(r, x + 12, walk + 5, 40); if (W > 300) palm(r, x + 34, walk + 5, 32);
  r('#4d6470', 0, road, W, 18); r('#3c515d', 0, road, W, 1); for (let i = 0; i < W; i += 18) r('#ffd98a', i, road + 9, 9, 1);
  r('#b98f5e', me.x + 1, walk + 13, 11, 1); hero(r, me.x, walk + 13, me.f, me.flip);
  const cx = (t * 26) % (W + 260) - 60; car(r, cx, road + 14, '#e0486a', '#9f2a4c');
  gull(r, W * .5 + Math.sin(t / 3) * 30, hz - 30, Math.floor(t * 3) % 2); gull(r, W * .72 + Math.cos(t / 4) * 24, hz - 44, Math.floor(t * 3 + 1) % 2);
}

/* ---------- Madrid ---------- */
function madrid(r, W, H) {
  const g = H - 20;
  dither(r, '#ffb888', 0, H - 118, W, 14); r('#ffb888', 0, H - 104, W, 26); dither(r, '#ffd79a', 0, H - 78, W, 12); r('#ffd79a', 0, H - 66, W, 50);
  const c = W / 2, wide = W > 230;
  disc(r, '#fff0c2', wide ? c + 62 : c + 18, H - 58, 15);
  // Cuatro Torres, lejos
  const T = wide ? c + 90 : c + 8, f = '#dd7a70';
  r(f, T, g - 62, 9, 62); r('#ffd79a', T + 2, g - 58, 5, 6); r(f, T + 14, g - 66, 9, 66); r(f, T + 16, g - 69, 5, 3); r(f, T + 28, g - 63, 9, 63); r(f, T + 30, g - 66, 7, 3); r(f, T + 42, g - 60, 9, 60);
  for (let x = -4, i = 0; x < W; i++) { const w = 12 + (i * 7) % 11, h = 20 + (i * 13) % 17; r('#c4626a', x, g - h, w, h); r('#c4626a', x + 3, g - h - 3, 3, 3); x += w; }
  for (let x = -4, i = 0; x < W; i++) { const w = 16 + (i * 5) % 13, h = 12 + (i * 11) % 13; r('#8f4460', x, g - h, w, h); for (let k = 3; k < w - 3; k += 5) if ((i + k) % 3) r('#ffd98a', x + k, g - h + 4, 2, 2); x += w; }
  // Metrópolis
  const m = wide ? c - 118 : 2;
  r('#f2d3b0', m, g - 46, 34, 46); r('#c9977f', m + 25, g - 46, 9, 46); r('#fff0d8', m - 1, g - 47, 36, 2); r('#fff0d8', m, g - 17, 34, 1);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) r(INK, m + 3 + i * 6, g - 42 + j * 13, 3, 8);
  r('#f2d3b0', m + 6, g - 58, 22, 11); r('#c9977f', m + 21, g - 58, 7, 11); for (let i = 0; i < 4; i++) r(INK, m + 8 + i * 5, g - 55, 2, 7);
  [[20, 2], [20, 2], [18, 2], [16, 2], [12, 2], [6, 2]].reduce((y, [w, h]) => { r('#3c4a5e', m + 17 - w / 2, y - h, w, h); r('#5f7188', m + 17 - w / 2 + 2, y - h, 2, h); return y - h; }, g - 58);
  r('#ffc145', m + 7, g - 60, 20, 1); r('#ffc145', m + 16, g - 79, 2, 9); r('#ffc145', m + 11, g - 78, 5, 2); r('#ffc145', m + 18, g - 78, 5, 2); r('#ffc145', m + 9, g - 80, 3, 2); r('#ffc145', m + 22, g - 80, 3, 2);
  // Puerta de Alcalá
  const w = 82, a = wide ? c - 41 : W - w - 4, s = '#ead9c6', d = '#b39a94', l = '#fff6e6';
  r(s, a, g - 34, w, 34); r(l, a - 1, g - 36, w + 2, 2); r(d, a, g - 31, w, 1); r(s, a + 27, g - 43, 28, 8); r(l, a + 26, g - 44, 30, 2);
  for (let i = 0; i < 6; i++) r(l, a + 32 + i, g - 45 - i, 18 - i * 2, 1); r(d, a + 34, g - 41, 14, 4);
  for (const x of [2, 24, 55, 77]) { r(l, a + x, g - 40, 3, 4); r(d, a + x + 1, g - 42, 1, 2); }
  for (const [x, ww, h] of [[17, 11, 23], [35.5, 11, 25], [54, 11, 23]]) { r('#5b3350', a + x, g - h, ww, h); r('#5b3350', a + x + 2, g - h - 2, ww - 4, 2); r('#ffb888', a + x + 2, g - h + 3, ww - 5, h - 3); r('#8f4460', a + x + 2, g - 9, ww - 5, 9); }
  for (const x of [4, 71]) { r('#5b3350', a + x, g - 15, 7, 15); r('#ffb888', a + x + 2, g - 13, 4, 13); }
  for (const x of [13, 30, 49, 67]) { r(l, a + x, g - 30, 3, 30); r(d, a + x + 2, g - 30, 1, 30); }
  r('#5b3350', 0, g, W, 20); r('#74456a', 0, g, W, 3); for (let i = 0; i < W; i += 18) r('#ffd98a', i, g + 13, 8, 1);
  // farolas
  for (const x of wide ? [c - 66, c + 58, c + 150, c - 150] : [W * .36]) { r(INK, x, g - 24, 1, 26); r('#ffe9b8', x - 1, g - 28, 3, 4); r(INK, x - 2, g - 29, 5, 1); }
  // llegó, con su maleta
  const x = wide ? c + 74 : W * .5 - 6; hero(r, x, g + 9, 0, false); r('#ffc145', x - 9, g + 1, 8, 8); r('#c98a1e', x - 9, g + 6, 8, 1); r(INK, x - 7, g - 2, 4, 1); r(INK, x - 7, g - 1); r(INK, x - 4, g - 1);
}

/* ---------- Portadas de 120x68 ---------- */
const COVERS = {
  stage(r) {
    r('#4a1d3f', 0, 0, 120, 68); r('#6b2a52', 22, 8, 76, 44);
    for (let y = 8; y < 52; y++) { const w = 6 + y * .5; r('#ffe3a3', 60 - w, y, w * 2, 1); }
    r('#b06a3c', 0, 52, 120, 16); r('#7d4327', 0, 60, 120, 8); for (let x = 5; x < 120; x += 14) r('#7d4327', x, 52, 1, 8); r('#d99655', 0, 52, 120, 1);
    for (const s of [0, 1]) for (let i = 0; i < 6; i++) { const x = s ? 116 - i * 4 : i * 4; r(i % 2 ? '#d62f45' : '#9c1c36', x, 6, 4, 50 - (i > 3 ? (i - 3) * 9 : 0)); }
    r('#d62f45', 0, 0, 120, 7); for (let x = 0; x < 120; x += 12) { r('#d62f45', x + 1, 7, 10, 3); r('#9c1c36', x + 3, 10, 6, 1); r('#ffc145', x, 7, 1, 2); }
    const p = (x, c, d, hat) => { r('#b06a3c', x - 5, 55, 12, 1); r(c, x - 4, 38, 9, 14); r(d, x + 2, 38, 3, 14); r(INK, x - 3, 52, 3, 3); r(INK, x + 2, 52, 3, 3); r('#e0a578', x - 3, 29, 7, 8); r(INK, x - 1, 32); r(INK, x + 2, 32); hat(x); };
    p(40, '#2f8f91', '#1c5a66', x => { r('#ffc145', x - 3, 26, 7, 3); r('#ffc145', x - 3, 24); r('#ffc145', x, 24); r('#ffc145', x + 3, 24); });
    p(60, '#fffaf0', '#c9bfae', x => { r('#33211f', x - 4, 27, 9, 3); r('#33211f', x - 4, 29, 2, 8); });
    p(80, '#7a4fa0', '#55347a', x => { r('#55347a', x - 5, 28, 11, 2); r('#55347a', x - 2, 23, 5, 5); r('#ffc145', x - 2, 27, 5, 1); });
    line(r, '#e0a578', 66, 42, 69, 38); r('#fffaf0', 69, 34, 5, 6); r('#8d7b66', 70, 36, 3, 1); r('#8d7b66', 70, 38, 3, 1);
  },
  flock(r) {
    r('#ff9a76', 0, 0, 120, 68); r('#ffb888', 0, 26, 120, 42); dither(r, '#ffb888', 0, 18, 120, 8); r('#ffd79a', 0, 48, 120, 20); dither(r, '#ffd79a', 0, 40, 120, 8);
    disc(r, '#fff0c2', 60, 34, 13);
    for (let a = 0; a < 6.283; a += .09) r('#fffaf0', 60 + Math.cos(a) * 40, 32 + Math.sin(a) * 23);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 6.283 + .2, x = Math.round(60 + Math.cos(a) * 40), y = Math.round(32 + Math.sin(a) * 23), s = Math.sin(a) > 0 ? -1 : 1, up = i % 2 ? -1 : 1, c = i === 2 ? '#d62f45' : '#17485a';
      r(c, x - 4, y - 1, 9, 3); r(c, x + (s > 0 ? 4 : -6), y - 2, 3, 3); r('#ffc145', x + (s > 0 ? 7 : -7), y - 1); r(c, x + (s > 0 ? -7 : 5), y - 1, 3, 1);
      for (let k = 0; k < 6; k++) r(i === 2 ? '#9c1c36' : '#0d2b38', x - 2 - (s * k >> 1), y - up * k, 4, 1);
    }
    for (let x = 0, i = 0; x < 120; i++, x += 9) r('#8f4460', x, 62 - (i * 5) % 7, 9, 12);
  },
  city(r) {
    r('#e9d9b8', 0, 0, 120, 68);
    const C = ['#f28c8c', '#ffd15c', '#8bd0b0', '#f3a65a', '#fffaf0'];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) {
      const x = i * 21 - 3, y = j * 18 + 1, k = (i * 3 + j * 5) % 7;
      if (k === 2) { r('#5fae6e', x, y, 15, 12); disc(r, '#2c7a4b', x + 4, y + 4, 2); disc(r, '#2c7a4b', x + 11, y + 7, 2); }
      else { r('#a98f6e', x + 1, y + 1, 15, 12); r(C[k % 5], x, y, 8, 11); r(C[(k + 2) % 5], x + 8, y, 7, 11); r('#fffaf0', x, y, 15, 1); r(INK, x + 2, y + 4, 2, 2); r(INK, x + 10, y + 5, 3, 2); }
    }
    r('#1f9aa6', 0, 0, 120, 6); r('#8fe0da', 0, 6, 120, 1); r('#8fe0da', 14, 3, 6, 1); r('#8fe0da', 70, 2, 8, 1);
    const R = [[14, 60], [14, 33.5], [56, 33.5], [56, 15.5], [98, 15.5], [98, 51.5]];
    for (let i = 1; i < R.length; i++) line(r, '#d62f45', R[i - 1][0], R[i - 1][1], R[i][0], R[i][1], 2);
    const pin = (x, y) => { disc(r, INK, x, y - 6, 4); disc(r, '#d62f45', x, y - 6, 3); r('#fffaf0', x - 1, y - 7, 2, 2); r(INK, x, y - 2, 1, 3); };
    pin(14, 60); pin(98, 52);
    const truck = (x, y, c) => { r(INK, x - 1, y - 1, 17, 9); r('#fffaf0', x, y, 10, 6); r(c, x + 10, y + 1, 5, 5); r('#bff0ea', x + 12, y + 2, 2, 2); r(INK, x + 2, y + 6, 3, 3); r(INK, x + 10, y + 6, 3, 3); };
    truck(30, 29, '#d62f45'); truck(70, 11, '#28496b');
  },
};

/* ---------- Iconos ---------- */
const PAL = { k: INK, w: '#fffaf0', g: '#c9d4d2', r: '#d62f45', R: '#9c1c36', y: '#ffc145', Y: '#c98a1e', b: '#2f8fb0', B: '#1c5a78', t: '#5cc0c4', n: '#46a35e', N: '#2c7a4b', o: '#f3a65a', p: '#f28c8c', m: '#8a9aa0' };
const ICONS = {
  chip: ['..y..y..y...', '..y..y..y...', '.NNNNNNNNN..', 'yNnnnnnnnNyy', '.NnkkkkknN..', '.NnkwkkknN..', 'yNnkkkkknNyy', '.NnkkkkknN..', '.NnnnnnnnN..', 'yNNNNNNNNNyy', '..y..y..y...', '..y..y..y...'],
  heart: ['............', '.rrr...rrr..', 'rrprr.rrrrr.', 'rprrrrrrrrR.', 'rrrrwrrrrrR.', 'wwwrwrwwwww.', 'rrrwrwrrrRR.', '.rrrrwrrRR..', '..rrrrrRR...', '...rrrRR....', '....rRR.....', '.....R......'],
  cards: ['......wwwwww', '.bbbbbwrwwww', '.btttbwwwwww', '.btbtbwwrrww', '.bbtbbwrrrrw', '.btbtbwrrrrw', '.btttbwwrrww', '.bbbbbwwwwww', '.btttbwwwwrw', '.bbbbbwwwwww', '..BBBBgggggg', '............'],
  exam: ['.wwwwwwww...', '.wkkkkwwgw..', '.wwwwwwwggw.', '.wnwkkkkwww.', '.wwwwwwwwww.', '.wnwkkkkwww.', '.wwwwwwwwyy.', '.wrwkkkwyyY.', '.wwwwwwyyYw.', '.wnwkkwyYww.', '.wwwwwwkwww.', '.gggggggggg.'],
  shield: ['.gggggggggg.', '.gbbbbbBBBg.', '.gbbbbbBBwg.', '.gbbbbbBwBg.', '.gbbbbbwBBg.', '.gbwbbwBBBg.', '.gbbwwbBBBg.', '..gbwbBBBg..', '..gbbbBBBg..', '...gbbBBg...', '....gbBg....', '.....gg.....'],
  bot: ['.....y......', '.....g......', '.gggggggggg.', '.gkkkkkkkkm.', 'ygktkkkktkmy', 'ygktkkkktkmy', '.gkkkkkkkkm.', '.gkkttttkkm.', '.gkkkkkkkkm.', '.gmmmmmmmmm.', '...gg..gm...', '..ggg..ggm..'],
  balloons: ['..rrr..yyy..', '.rprrryywyy.', '.rrrrryyyyy.', '.rrrrRyyyyY.', '..rrRttyyY..', '...ktwttk...', '...ktttt.k..', '....kttk....', '.....k.k....', '.....kk.....', '.....k......', '....kkk.....'],
  book: ['............', '.kkkkk.kkkk.', 'kwwwwwkwwwwk', 'kwkkkwkwkkwk', 'kwwwwwkwwwwk', 'kwkkwwkwkkwk', 'kwwwwwkwwwwk', 'kwkkkwkwrrwk', 'kwwwwwkwrrwk', 'kBBBBBkBBBBk', '.kkkkkkkkkk.', '............'],
  laptop: ['............', '.kkkkkkkkkk.', '.kBBBBBBBBk.', '.kBtBBBBBBk.', '.kBBtBBBBBk.', '.kBtBwwwBBk.', '.kBBBBBBBBk.', '.kkkkkkkkkk.', 'kggggggggggk', 'kgmmmmmmmmgk', 'kkkkkkkkkkkk', '............'],
};
