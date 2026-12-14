/* 4학년 「어린이 병원과 사라진 토끼 콩이」 — 방 3개 (복도를 가운데 두고 병실·엑스레이실을 자유롭게 오가는 구조)
   702호 병실(커튼 침대 두 개, 비 오는 창) ↔ 7층 소아 병동 긴 복도·둥근 간호사실 ↔ 깜깜한 어린이 영상의학실 → 침대 엘리베이터를 타고 1층 로비로 퇴원
   교과: 곱셈(두 자리 수 × 두 자리 수), 물체의 무게(용수철저울), 삼각형(변의 길이와 각의 크기로 분류), 평면도형의 이동(밀기), 규칙 찾기(계산식의 배열) */

const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wallDraw = (top, low, stripe, deco) => (g, w, h) => { g.fillStyle = top; g.fillRect(0, 0, w, h); if (deco) deco(g, w, h); g.fillStyle = low; g.fillRect(0, h * .64, w, h * .36); g.fillStyle = stripe; g.fillRect(0, h * .62, w, 7); };

/* 사람 (어른·어린이 공용) */
function person(c, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(o.s || 1); g.add(inner);
  const skin = M(o.skin ?? 0xffd7b5, { r: .75 }), top = M(o.top ?? 0x64b5f6, { r: .8, map: o.topMap || null }), bot = M(o.bot ?? 0x455a64, { r: .8, map: o.botMap || null }), hairM = M(o.hair ?? 0x3e2723, { r: .9 });
  let hip = .8;
  if (o.sit) { hip = 0; for (const k of [-1, 1]) inner.add(at(box(.14, .14, .72, bot), k * .085, .07, .32)); }
  else for (const k of [-1, 1]) { inner.add(at(box(.14, .74, .16, bot), k * .085, .45, 0)); inner.add(at(box(.15, .08, .24, M(o.shoe ?? 0x37474f, { r: .6 })), k * .085, .04, .04)); }
  inner.add(at(cyl(.16, .2, .62, top, 16), 0, hip + .31, 0));
  inner.add(at(cyl(.06, .06, .1, skin, 8), 0, hip + .66, 0));
  const head = new THREE.Group(); head.position.y = hip + .84; inner.add(head);
  head.add(sph(.17, skin, 18));
  const cap = new THREE.Mesh(new THREE.SphereGeometry(.179, 18, 10, 0, Math.PI * 2, 0, 1.25), hairM); cap.rotation.x = -.28; head.add(cap);
  if (o.long) head.add(at(box(.34, .36, .1, hairM), 0, -.1, -.12));
  if (o.bun) head.add(at(sph(.075, hairM, 10), 0, .08, -.18));
  for (const k of [-1, 1]) { head.add(at(sph(.024, M(0x212121, { r: .4 }), 8), k * .06, 0, .155)); head.add(at(sph(.026, M(0xff8a80, { r: .9 }), 8), k * .1, -.05, .13)); }
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(.04, .011, 6, 10, Math.PI), M(0xc62828)); mouth.position.set(0, -.07, .155); mouth.rotation.z = Math.PI; head.add(mouth);
  const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .22, hip + .56, 0); inner.add(p); p.add(at(box(.1, .48, .11, top), 0, -.24, 0)); p.add(at(sph(.055, skin, 10), 0, -.5, 0)); return p; });
  return { g, arms, head, mouth };
}
/* 토끼 인형 콩이 */
function bunny(c, band) {
  const { THREE, M, cyl, sph, at, box } = c; const g = new THREE.Group(); const wm = M(0xfafafa, { r: .95 }), pk = M(0xf8bbd0, { r: .9 });
  const bd = at(sph(.11, wm, 14), 0, .11, 0); bd.scale.set(1, 1.15, .9); g.add(bd);
  const hd = new THREE.Group(); hd.position.y = .29; g.add(hd); hd.add(sph(.085, wm, 14));
  for (const k of [-1, 1]) {
    const ear = new THREE.Group(); ear.position.set(k * .04, .06, 0); ear.rotation.z = -k * .18; hd.add(ear);
    const e1 = at(sph(.035, wm, 10), 0, .1, 0); e1.scale.set(1, 3, .6); ear.add(e1); const e2 = at(sph(.02, pk, 8), 0, .1, .014); e2.scale.set(1, 3, .4); ear.add(e2);
    if (k < 0 && band) { ear.add(at(cyl(.043, .043, .1, M(0xffffff, { r: 1 }), 10), 0, .11, 0)); ear.add(at(box(.1, .022, .03, M(0xff80ab, { r: .8 })), 0, .12, .03)); }
    if (k < 0 && !band) { ear.rotation.z = 1.0; ear.add(at(sph(.03, M(0xffffff, { r: 1 }), 8), 0, .02, .02)); }
  }
  for (const k of [-1, 1]) hd.add(at(sph(.012, M(0x212121), 6), k * .035, .015, .078));
  hd.add(at(sph(.014, pk, 6), 0, -.012, .083));
  const rb = at(new THREE.Mesh(new THREE.TorusGeometry(.06, .013, 6, 16), M(0xe53935)), 0, .21, 0); rb.rotation.x = Math.PI / 2; g.add(rb);
  g.add(at(sph(.024, M(0xffd54f, { r: .35, m: .2 }), 10), 0, .19, .07));
  return g;
}

/* ---------- 그림 (단서 창) ---------- */
function calSVG() {
  let s = '<svg viewBox="0 0 350 270" width="100%" style="max-width:380px"><rect x="2" y="2" width="346" height="266" rx="10" fill="#fff" stroke="#80cbc4" stroke-width="3"/><text x="175" y="30" font-size="22" text-anchor="middle" fill="#00695c">12월</text>';
  ['일', '월', '화', '수', '목', '금', '토'].forEach((d, i) => { s += `<text x="${30 + i * 48}" y="58" font-size="14" text-anchor="middle" fill="${i === 0 ? '#e53935' : '#555'}">${d}</text>`; });
  for (let d = 1; d <= 31; d++) { const idx = d + 1, col = idx % 7, row = Math.floor(idx / 7), x = 30 + col * 48, y = 88 + row * 36; if (d === 1) s += `<circle cx="${x}" cy="${y - 5}" r="16" fill="none" stroke="#e53935" stroke-width="3"/><text x="${x}" y="${y + 13}" font-size="10" text-anchor="middle" fill="#e53935">입원</text>`; if (d === 15) s += `<path d="M${x} ${y + 9} l-15 -15 a8 8 0 0 1 15 -8 a8 8 0 0 1 15 8z" fill="#ffcdd2"/><text x="${x}" y="${y + 16}" font-size="10" text-anchor="middle" fill="#c2185b">퇴원!</text>`; if (d === 16) s += `<text x="${x}" y="${y + 13}" font-size="9" text-anchor="middle" fill="#6a1b9a">하람 수술</text>`; s += `<text x="${x}" y="${y}" font-size="15" text-anchor="middle" fill="${col === 0 ? '#e53935' : '#333'}">${d}</text>`; }
  return s + '</svg>';
}
function springSVG() {
  const D = [['추 100 g', 2, '#90a4ae'], ['추 200 g', 4, '#78909c'], ['곰 인형', 5, '#a1887f'], ['아기 인형', 8, '#f48fb1']];
  let s = '<svg viewBox="0 0 360 300" width="100%" style="max-width:400px"><rect x="0" y="0" width="360" height="300" rx="10" fill="#fffde7"/><rect x="40" y="20" width="300" height="10" rx="4" fill="#8d6e63"/>';
  s += '<rect x="8" y="30" width="24" height="200" fill="#ffe082" stroke="#f9a825"/>'; for (let i = 0; i <= 10; i++) s += `<line x1="8" y1="${30 + i * 20}" x2="${i % 2 ? 18 : 24}" y2="${30 + i * 20}" stroke="#5d4037"/>${i % 2 ? '' : `<text x="34" y="${34 + i * 20}" font-size="9" fill="#5d4037">${i}</text>`}`;
  s += '<text x="20" y="245" font-size="10" text-anchor="middle" fill="#5d4037">cm</text>';
  D.forEach(([n, cm, col], i) => { const x = 85 + i * 72, L = cm * 20; let p = `M${x} 30`; for (let k = 0; k < 10; k++) p += ` L${x + (k % 2 ? -9 : 9)} ${30 + (k + .5) * L / 10}`; p += ` L${x} ${30 + L}`; s += `<path d="${p}" fill="none" stroke="#546e7a" stroke-width="2.5"/>`; const y = 30 + L; s += i < 2 ? `<rect x="${x - 16}" y="${y}" width="32" height="26" rx="4" fill="${col}"/><text x="${x}" y="${y + 17}" font-size="10" text-anchor="middle" fill="#fff">${n.slice(2)}</text>` : `<circle cx="${x}" cy="${y + 18}" r="17" fill="${col}"/><text x="${x}" y="${y + 22}" font-size="14" text-anchor="middle">${i === 2 ? '🧸' : '👶'}</text>`; s += `<text x="${x}" y="272" font-size="12" text-anchor="middle" fill="#333">${n}</text><text x="${x}" y="290" font-size="13" text-anchor="middle" fill="#c62828">${cm} cm 늘어남</text>`; });
  return s + '</svg>';
}
function triPts(type) {
  return { dino: [[40, 4], [8, 59], [72, 59]], bunny: [[12, 6], [12, 58], [64, 58]], whale: [[5, 50], [75, 50], [40, 30]], lion: [[6, 54], [74, 54], [22, 36]], turtle: [[40, 4], [24, 60], [56, 60]], penguin: [[14, 58], [70, 58], [52, 8]] }[type];
}
function triSVG(type, w = 80) {
  const P = triPts(type); const tick = (a, b, n) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * 4, ny = dx / L * 4; let s = ''; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 3, ox = dx / L * o, oy = dy / L * o; s += `<line x1="${mx + ox - nx}" y1="${my + oy - ny}" x2="${mx + ox + nx}" y2="${my + oy + ny}" stroke="#d84315" stroke-width="2"/>`; } return s; };
  let s = `<svg viewBox="0 0 80 64" width="${w}"><polygon points="${P.map(p => p.join(',')).join(' ')}" fill="#cfd8dc" stroke="#37474f" stroke-width="2"/>`;
  if (type === 'dino') s += tick(P[0], P[1], 1) + tick(P[1], P[2], 1) + tick(P[2], P[0], 1);
  if (type === 'bunny') s += tick(P[0], P[1], 1) + tick(P[1], P[2], 1) + `<polyline points="12,50 20,50 20,58" fill="none" stroke="#d84315" stroke-width="1.5"/>`;
  if (type === 'whale') s += tick(P[0], P[2], 2) + tick(P[1], P[2], 2);
  if (type === 'turtle') s += tick(P[0], P[1], 2) + tick(P[0], P[2], 2);
  return s + '</svg>';
}
function filmSVG() {
  const A = [205, 168], L = 46, rot = -.55; const pt = an => [A[0] + Math.sin(rot + an) * L, A[1] + Math.cos(rot + an) * L]; const B = pt(-Math.PI / 3), C = pt(Math.PI / 3);
  let s = '<svg viewBox="0 0 320 260" width="100%" style="max-width:380px"><rect width="320" height="260" rx="8" fill="#0d1117"/>';
  s += '<rect x="148" y="20" width="22" height="220" rx="8" fill="#5b6672"/>'; for (let i = 0; i < 7; i++) { const y = 40 + i * 24; s += `<path d="M154 ${y} C ${110 - i * 3} ${y - 6}, ${70 - i * 2} ${y + 14}, ${66} ${y + 38}" fill="none" stroke="#7d8996" stroke-width="5"/><path d="M164 ${y} C ${208 + i * 3} ${y - 6}, ${248 + i * 2} ${y + 14}, ${252} ${y + 38}" fill="none" stroke="#7d8996" stroke-width="5"/>`; }
  s += '<ellipse cx="118" cy="120" rx="38" ry="46" fill="#9aa5b1" opacity=".22"/><ellipse cx="102" cy="62" rx="9" ry="30" fill="#9aa5b1" opacity=".22"/><ellipse cx="132" cy="62" rx="9" ry="30" fill="#9aa5b1" opacity=".22"/>';
  s += '<circle cx="118" cy="112" r="9" fill="#f5f5f5"/><rect x="114" y="100" width="8" height="5" fill="#f5f5f5"/><text x="118" y="186" font-size="11" text-anchor="middle" fill="#ffe082">토끼 모양 그림자? 방울!</text>';
  s += `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="#f5f5f5"/>`;
  const tk = (P, Q) => { const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, dx = Q[0] - P[0], dy = Q[1] - P[1], l = Math.hypot(dx, dy); let r = ''; for (const o of [-2, 2]) r += `<line x1="${mx + dx / l * o - dy / l * 6}" y1="${my + dy / l * o + dx / l * 6}" x2="${mx + dx / l * o + dy / l * 6}" y2="${my + dy / l * o - dx / l * 6}" stroke="#ff7043" stroke-width="2.5"/>`; return r; };
  s += tk(A, B) + tk(A, C); s += `<text x="${A[0] - 8}" y="${A[1] - 12}" font-size="14" fill="#ffeb3b">120°</text><text x="${A[0] + 32}" y="${A[1] + 64}" font-size="11" fill="#ffe082">앞치마 버클</text>`;
  s += '<text x="20" y="34" font-size="16" fill="#fff">R</text><text x="300" y="250" font-size="10" text-anchor="end" fill="#90a4ae">12.14 · 702 하람</text>';
  return s + '</svg>';
}
function gridSVG() {
  const cw = 38, ox = 20, oy = 16; let s = `<svg viewBox="0 0 ${ox * 2 + cw * 7} ${oy * 2 + cw * 6}" width="100%" style="max-width:340px"><rect width="${ox * 2 + cw * 7}" height="${oy * 2 + cw * 6}" rx="10" fill="#0b2a3a"/>`;
  for (let i = 0; i <= 7; i++) s += `<line x1="${ox + i * cw}" y1="${oy}" x2="${ox + i * cw}" y2="${oy + cw * 6}" stroke="#4dd0e1" stroke-opacity=".5"/>`; for (let j = 0; j <= 6; j++) s += `<line x1="${ox}" y1="${oy + j * cw}" x2="${ox + cw * 7}" y2="${oy + j * cw}" stroke="#4dd0e1" stroke-opacity=".5"/>`;
  s += `<rect x="${ox + 2.83 * cw}" y="${oy + 1.88 * cw}" width="${3.34 * cw}" height="${1.25 * cw}" rx="6" fill="#1e88e5" fill-opacity=".55" stroke="#90caf9"/><text x="${ox + 4.5 * cw}" y="${oy + 3.36 * cw}" font-size="11" text-anchor="middle" fill="#bbdefb">촬영대</text>`;
  const tx = ox + 4.5 * cw, ty = oy + 2.5 * cw; s += `<line x1="${tx - 12}" y1="${ty}" x2="${tx + 12}" y2="${ty}" stroke="#ffeb3b" stroke-width="4"/><line x1="${tx}" y1="${ty - 12}" x2="${tx}" y2="${ty + 12}" stroke="#ffeb3b" stroke-width="4"/>`;
  const cx = ox + .5 * cw, cy = oy + 4.5 * cw; s += `<circle cx="${cx}" cy="${cy}" r="14" fill="#ff7043" stroke="#fff" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="6" fill="#fff"/><text x="${cx}" y="${cy + 26}" font-size="10" text-anchor="middle" fill="#ffccbc">촬영기</text>`;
  return s + '</svg>';
}
function armSVG() {
  let s = '<svg viewBox="0 0 320 200" width="100%" style="max-width:380px"><rect width="320" height="200" rx="8" fill="#0d1117"/>';
  s += '<path d="M40 70 L250 62 Q280 60 296 70 L296 100 Q280 108 250 104 L40 120 Z" fill="#9aa5b1" opacity=".2"/>';
  s += '<rect x="40" y="72" width="215" height="13" rx="6" fill="#dfe4ea"/><rect x="40" y="94" width="215" height="14" rx="6" fill="#dfe4ea"/>';
  s += '<ellipse cx="150" cy="101" rx="10" ry="11" fill="#f5f5f5" opacity=".7"/><text x="150" y="140" font-size="12" text-anchor="middle" fill="#a5d6a7">부러졌던 곳이 반듯하게 붙었어요 ✓</text>';
  for (let i = 0; i < 5; i++) s += `<rect x="262" y="${64 + i * 9}" width="28" height="6" rx="3" fill="#dfe4ea"/>`;
  s += '<text x="20" y="30" font-size="16" fill="#fff">L</text><text x="300" y="190" font-size="10" text-anchor="end" fill="#90a4ae">12.15 · 702 나</text>';
  return s + '</svg>';
}
const CODE_HTML = '<div style="font-size:22px;line-height:1.75;text-align:center">1 × 1 = 1<br>11 × 11 = 121<br>111 × 111 = 12321<br>1111 × 1111 = <b>?</b></div>';
const APRONS = [['dino', '🦖 공룡', 0x66bb6a], ['bunny', '🐰 토끼', 0xf48fb1], ['whale', '🐳 고래', 0x42a5f5], ['lion', '🦁 사자', 0xffa726], ['turtle', '🐢 거북', 0x26a69a], ['penguin', '🐧 펭귄', 0x5c6bc0]];
const WTS = ['150 g', '200 g', '250 g', '300 g', '350 g', '400 g', '450 g'];

/* ---------- 방 1 : 702호 병실 ---------- */
const W0 = 4.2, D0 = 3.4, H0 = 2.9, DX0 = -2.6, DW0 = 1.3;
function bed(c, x, z, tex, card) {
  const { THREE, scene, M, box, cyl, at, col } = c; const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  const fM = M(0xe3ecef, { r: .5 }), hM = M(0x80deea, { r: .6 });
  g.add(at(box(1.04, .1, 2.08, fM), 0, .45, 0)); g.add(at(box(.96, .16, 2.0, M(0xffffff, { r: .9 })), 0, .58, 0));
  g.add(at(box(1.0, .08, 1.3, M(0xffffff, { r: .95, map: tex })), 0, .7, -.33));
  g.add(at(box(.6, .13, .36, M(0xfafafa, { r: .95 })), 0, .73, .76));
  g.add(at(box(1.04, .95, .06, hM), 0, .72, 1.03)); g.add(at(box(1.04, .62, .06, hM), 0, .55, -1.03));
  for (const s of [-1, 1]) g.add(at(box(.035, .2, 1.1, M(0xcfd8dc, { r: .4 })), s * .53, .77, .3));
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.add(at(box(.05, .38, .05, fM), sx * .46, .22, sz * .95)); const wh = at(cyl(.055, .055, .04, M(0x455a64), 12), sx * .46, .055, sz * .95); wh.rotation.z = Math.PI / 2; g.add(wh); }
  const cd = label(c, .56, .16, card, '#ffffff', '#00695c', 30); cd.position.set(0, .7, -1.065); cd.rotation.y = Math.PI; g.add(cd);
  for (const dz of [-.7, 0, .7]) col(x, z + dz, .55);
  return g;
}
function curtain(c, len, h, folds, tex) {
  const { THREE, M } = c; const geo = new THREE.PlaneGeometry(len, h, folds * 4, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) / len * folds * Math.PI * 2) * .05); geo.computeVertexNormals();
  return new THREE.Mesh(geo, M(0xffffff, { r: .95, side: THREE.DoubleSide, map: tex }));
}
const room1 = {
  id: 'ward', name: '702호 병실', bounds: { type: 'rect', hw: W0 - .5, hd: D0 - .5 }, start: { x: -.9, z: -1.0, yaw: -2.49 }, backStart: { x: -2.3, z: -1.7, yaw: Math.PI }, bg: 0xdfeeee, exposure: 1.1,
  models: [],
  decoys: ['call', 'window'],
  sparkY: { haram: 1.9, locker: 1.4, calendar: 2.3, tv: 2.7, under: .9, door: 2.6, call: 1.8, window: 2.0 },
  intro: '🏥 <b>702호 병실</b><br>오늘은 퇴원하는 날! 그런데 커튼 너머 옆 침대에서 하람이가 <b>훌쩍훌쩍</b> 울고 있어요. 창밖에는 비가 주룩주룩 내려요.',
  hints: ['하람이 이야기를 듣고, 엄마 메모가 붙은 <b>내 사물함</b>을 열어요. 비밀번호는 병원에서 지낸 <b>시간</b>이에요. 벽의 <b>달력</b>을 봐요.', '12월 1일 오전 10시부터 15일 오전 10시까지는 <b>14일</b>이 지났어요. 하루는 24시간이니 14 × 24를 계산해요. 하람이 침대 밑은 <b>펜라이트</b>를 골라 비춰요. 콩이를 찾으면 <b>치료한 뒤</b> 하람이에게 줘요.', '사물함 비밀번호는 <b>336</b>. 거즈와 반창고를 합쳐 붕대를 만들고, 붕대와 콩이를 합쳐 치료해요. 치료한 콩이를 골라 하람이를 누르면 편지를 받아요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    const wdraw = wallDraw('#fbfffd', '#b2dfdb', '#4db6ac', (g, w, h) => { for (let i = 0; i < 6; i++) { const x = 30 + i * 85, y = 40 + (i % 2) * 34; g.fillStyle = 'rgba(128,203,196,.3)'; g.beginPath(); g.arc(x, y, 14, 0, 7); g.arc(x + 16, y - 7, 18, 0, 7); g.arc(x + 34, y, 13, 0, 7); g.fill(); } });
    const WT = w => M(0xffffff, { r: .9, map: ctex(512, 256, wdraw, [Math.max(1, Math.round(w / 2.6)), 1]) });
    const topM = M(0xfbfffd, { r: .9 }), lowM = M(0xb2dfdb, { r: .9 });
    scene.add(plane(c, W0 * 2, H0, WT(W0 * 2), 0, H0 / 2, D0, Math.PI));
    scene.add(plane(c, D0 * 2, H0, WT(D0 * 2), -W0, H0 / 2, 0, Math.PI / 2));
    const d0 = DX0 - DW0 / 2, d1 = DX0 + DW0 / 2, DH = 2.2;
    scene.add(plane(c, d0 + W0, H0, WT(d0 + W0), (-W0 + d0) / 2, H0 / 2, -D0, 0)); scene.add(plane(c, W0 - d1, H0, WT(W0 - d1), (d1 + W0) / 2, H0 / 2, -D0, 0)); scene.add(plane(c, DW0, H0 - DH, topM, DX0, (H0 + DH) / 2, -D0, 0));
    const z0 = -1.6, z1 = 1.6, y0 = .9, y1 = 2.3;
    scene.add(plane(c, D0 + z0, H0, WT(D0 + z0), W0, H0 / 2, (-D0 + z0) / 2, -Math.PI / 2)); scene.add(plane(c, D0 - z1, H0, WT(D0 - z1), W0, H0 / 2, (z1 + D0) / 2, -Math.PI / 2));
    scene.add(plane(c, z1 - z0, y0, lowM, W0, y0 / 2, 0, -Math.PI / 2)); scene.add(plane(c, z1 - z0, H0 - y1, topM, W0, (H0 + y1) / 2, 0, -Math.PI / 2));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(W0 * 2, D0 * 2), M(0xffffff, { r: .6, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#ece4d6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(120, 170) | 0},${rnd(110, 150) | 0},110,.18)`; g.fillRect(rnd(0, w), rnd(0, h), 2, 2); } g.strokeStyle = 'rgba(160,140,110,.25)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h); }, [4, 3]) }));
    fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(W0 * 2, D0 * 2), M(0xffffff, { r: .9, map: ctex(128, 128, (g, w, h) => { g.fillStyle = '#f7f9f9'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d5dcdc'; g.lineWidth = 2; g.strokeRect(0, 0, w, h); }, [7, 6]) }));
    ce.rotation.x = Math.PI / 2; ce.position.y = H0; scene.add(ce);
    for (const [x, z] of [[-1.7, .1], [1.7, .1], [0, 2.3]]) scene.add(at(box(.9, .04, .5, M(0xffffff, { e: 0xffffff, ei: .8 })), x, H0 - .03, z));
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a9a96, .8)); scene.add(new THREE.AmbientLight(0x606866, .4));
    for (const [x, z] of [[-1.7, .2], [1.8, .2], [0, 2.4]]) { const L = new THREE.PointLight(0xfff6e8, 5, 9, 1.25); L.position.set(x, H0 - .35, z); scene.add(L); }
    const wl = new THREE.PointLight(0xcfe3ff, 3.5, 7, 1.3); wl.position.set(W0 - .6, 1.7, 0); scene.add(wl);
    // 창밖: 비 오는 도시
    const city = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), new THREE.MeshBasicMaterial({ map: ctex(512, 288, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8e9eab'); gr.addColorStop(1, '#c9d3da'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 18; i++) { const bw = rnd(20, 50), bh = rnd(60, 170), x = i * 30 - 10; g.fillStyle = `rgb(${110 + i % 3 * 12},${122 + i % 3 * 12},${134 + i % 3 * 10})`; g.fillRect(x, h - bh, bw, bh); g.fillStyle = 'rgba(255,236,170,.7)'; for (let yy = h - bh + 8; yy < h - 10; yy += 14) for (let xx = x + 5; xx < x + bw - 6; xx += 10) if (rnd(0, 1) < .35) g.fillRect(xx, yy, 5, 7); } }) }));
    city.position.set(W0 + 5, 1.2, 0); city.rotation.y = -Math.PI / 2; scene.add(city);
    const rainT = ctex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(235,245,255,.6)'; g.lineWidth = 1.5; for (let i = 0; i < 40; i++) { const x = rnd(0, w), y = rnd(0, h); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 22); g.stroke(); } }, [4, 2]);
    for (const x of [W0 + 1.2, W0 + 3]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(8, 5), new THREE.MeshBasicMaterial({ map: rainT, transparent: true, depthWrite: false })); m.position.set(x, 1.6, 0); m.rotation.y = -Math.PI / 2; scene.add(m); }
    const wg = new THREE.Group(); wg.position.set(3.7, 0, 0); scene.add(wg);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(z1 - z0, y1 - y0), new THREE.MeshBasicMaterial({ map: ctex(256, 128, (g, w, h) => { g.fillStyle = 'rgba(200,225,245,.12)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(rnd(0, w), rnd(0, h), rnd(1, 3), 0, 7); g.fill(); } }), transparent: true, depthWrite: false }));
    glass.position.set(W0 - .03 - 3.7, (y0 + y1) / 2, 0); glass.rotation.y = -Math.PI / 2; wg.add(glass);
    const frM = M(0xffffff, { r: .5 });
    for (const z of [z0, 0, z1]) wg.add(at(box(.1, y1 - y0 + .1, .08, frM), W0 - .05 - 3.7, (y0 + y1) / 2, z));
    wg.add(at(box(.1, .08, z1 - z0 + .1, frM), W0 - .05 - 3.7, y1, 0)); wg.add(at(box(.3, .06, z1 - z0 + .2, frM), W0 - .13 - 3.7, y0, 0));
    obj('window', wg, [3.0, 0], '창문');
    // 보호자 소파
    const sofaM = M(0x4db6ac, { r: .9 });
    scene.add(at(box(.7, .4, 1.8, sofaM), W0 - .37, .2, 0)); scene.add(at(box(.18, .4, 1.8, sofaM), W0 - .1, .55, 0)); for (const s of [-1, 1]) scene.add(at(box(.7, .55, .14, sofaM), W0 - .37, .28, s * .95));
    for (const s of [-1, 1]) scene.add(at(box(.5, .1, .5, M(0xffe082, { r: .9 })), W0 - .4, .45, s * .45));
    col(W0 - .4, -.5, .5); col(W0 - .4, .5, .5);
    // 침대 두 개 + 머리맡 의료 패널
    const blTex1 = ctex(256, 256, (g, w, h) => { g.fillStyle = '#90caf9'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 8; i++) { const x = (i % 4) * 64 + 14 + (i > 3 ? 28 : 0), y = i > 3 ? 175 : 70; g.beginPath(); g.arc(x, y, 12, 0, 7); g.arc(x + 14, y - 6, 15, 0, 7); g.arc(x + 29, y, 11, 0, 7); g.fill(); } });
    const blTex2 = ctex(256, 256, (g, w, h) => { g.fillStyle = '#fff59d'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const x = (i % 3) * 85 + 42, y = Math.floor(i / 3) * 85 + 42; g.fillStyle = '#ff9800'; g.beginPath(); g.moveTo(x, y + 26); g.lineTo(x - 9, y - 6); g.lineTo(x + 9, y - 6); g.fill(); g.fillStyle = '#66bb6a'; g.fillRect(x - 6, y - 17, 4, 11); g.fillRect(x + 2, y - 17, 4, 11); } });
    bed(c, -1.7, 2.32, blTex1, '702-1 · 나 · 정형외과');
    bed(c, 1.7, 2.32, blTex2, '702-2 · 하람(7살) · 내일 수술');
    scene.add(at(box(7.8, .3, .06, M(0xe0f2f1, { r: .6 })), 0, 1.5, D0 - .03));
    for (const x of [-2.2, -1.2, 1.2, 2.2]) { scene.add(at(box(.1, .1, .03, M(0x66bb6a)), x, 1.5, D0 - .07)); scene.add(at(box(.1, .1, .03, M(0x42a5f5)), x + .15, 1.5, D0 - .07)); }
    // 내 침대 위 퇴원 가방
    scene.add(at(box(.42, .3, .22, M(0xff7043, { r: .8 })), -1.85, .87, 1.7)); scene.add(at(box(.3, .06, .2, M(0xffccbc)), -1.85, 1.04, 1.7));
    // 하람이 (침대에 앉아 무릎을 끌어안고 훌쩍)
    const stripe = ctex(64, 64, (g, w, h) => { g.fillStyle = '#e1f5fe'; g.fillRect(0, 0, w, h); g.fillStyle = '#81d4fa'; for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 7, h); }, [2, 2]);
    const hr = person(c, { s: .72, sit: true, top: 0xffffff, topMap: stripe, bot: 0xffffff, botMap: stripe, hair: 0x2d1f17 });
    hr.g.position.set(1.7, .64, 2.45); hr.g.rotation.y = Math.PI; scene.add(hr.g);
    const tear = at(sph(.022, M(0x81d4fa, { e: 0x4fc3f7, ei: .6 }), 8), .07, -.03, .16); hr.head.add(tear);
    const kb = bunny(c, true); kb.position.set(1.98, .74, 2.05); kb.rotation.y = Math.PI - .5; kb.visible = false; scene.add(kb);
    for (let i = 0; i < 3; i++) scene.add(at(box(.05, .01, .02, M(0xffffff)), 1.5 + i * .12, .745, 1.6 + i * .05));
    obj('haram', hr.g, [1.85, .35], '옆 침대 하람이');
    // 하람이 그림 (침대 머리 위 벽)
    const draw = screen(c, .55, .42, 256, 196, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ec407a'; g.lineWidth = 6; g.beginPath(); g.ellipse(128, 120, 50, 55, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(105, 40, 12, 38, -.2, 0, 7); g.ellipse(150, 40, 12, 38, .2, 0, 7); g.stroke(); g.fillStyle = '#fdd835'; g.beginPath(); g.arc(128, 150, 12, 0, 7); g.fill(); TXT(g, '내 친구 콩이', 128, 182, 22, '#5d4037'); });
    draw.position.set(1.7, 2.1, D0 - .02); draw.rotation.y = Math.PI; scene.add(draw);
    // 커튼 (하람이 침대는 서쪽이 닫힘)
    const cT = ctex(128, 256, (g, w, h) => { g.fillStyle = '#f3e5f5'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(186,104,200,.35)'; for (let i = 0; i < 10; i++) { const x = (i * 37) % w, y = (i * 53) % h; g.beginPath(); for (let k = 0; k < 5; k++) { const a = k * 2.513 - Math.PI / 2; g.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); } g.fill(); } }, [2, 1]);
    const trM = M(0xb0bec5, { r: .4 });
    for (const [cx, sgn] of [[1.7, 1], [-1.7, -1]]) { scene.add(at(box(.03, .03, 2.6, trM), cx - .85, H0 - .17, 2.1)); scene.add(at(box(.03, .03, 2.6, trM), cx + .85, H0 - .17, 2.1)); scene.add(at(box(1.73, .03, .03, trM), cx, H0 - .17, .82)); }
    const cw = curtain(c, 2.05, 2.25, 8, cT); cw.position.set(.85, 1.5, 2.35); cw.rotation.y = Math.PI / 2; scene.add(cw);
    const cn = curtain(c, .45, 2.25, 4, cT); cn.position.set(2.32, 1.5, .82); scene.add(cn);
    const ce2 = curtain(c, .5, 2.25, 4, cT); ce2.position.set(2.55, 1.5, 3.1); ce2.rotation.y = Math.PI / 2; scene.add(ce2);
    for (const x of [-.85]) { const cm = curtain(c, .5, 2.25, 4, cT); cm.position.set(x, 1.5, 3.1); cm.rotation.y = Math.PI / 2; scene.add(cm); }
    for (const z of [1.5, 2.1, 2.7, 3.2]) col(.85, z, .25);
    // 링거 걸대
    const iv = new THREE.Group(); iv.position.set(2.75, 0, 1.5); scene.add(iv); const ivM = M(0xcfd8dc, { r: .35, m: .2 });
    iv.add(at(cyl(.015, .015, 1.9, ivM, 8), 0, .98, 0)); for (let i = 0; i < 5; i++) { const lg = at(box(.28, .02, .03, ivM), Math.cos(i * 1.26) * .14, .06, Math.sin(i * 1.26) * .14); lg.rotation.y = -i * 1.26; iv.add(lg); }
    iv.add(at(box(.16, .24, .05, M(0xe1f5fe, { t: true, op: .7, r: .2 })), .08, 1.75, 0)); iv.add(at(box(.16, .18, .1, M(0xeceff1, { r: .5 })), 0, 1.15, .06)); iv.add(at(box(.1, .05, .01, M(0x000000, { e: 0x00e676, ei: .9 })), 0, 1.17, .115));
    col(2.75, 1.5, .25);
    // 사물함 두 개 (내 것은 비밀번호 자물쇠)
    const lk = new THREE.Group(); faceTo(lk, -.7, 2.93, -.7, 0); scene.add(lk); const lkM = M(0xfff8e1, { r: .7 });
    lk.add(at(box(.5, .78, .44, lkM), 0, .39, 0)); lk.add(at(box(.52, .04, .46, M(0xd7b98e, { r: .6 })), 0, .8, 0));
    const ldoor = new THREE.Group(); ldoor.position.set(-.24, .3, .225); lk.add(ldoor); ldoor.add(at(box(.47, .5, .02, M(0xffe0b2, { r: .7 })), .235, 0, 0)); ldoor.add(at(box(.1, .13, .02, M(0x37474f, { r: .4 })), .36, .12, .015)); ldoor.add(at(box(.07, .03, .01, M(0x000000, { e: 0x80deea, ei: .9 })), .36, .16, .027));
    const memo = screen(c, .2, .2, 128, 128, (g, w, h) => { g.fillStyle = '#fff59d'; g.fillRect(0, 0, w, h); TXT(g, '엄마 메모', w / 2, 24, 22, '#e65100'); TXT(g, '비밀번호 =', w / 2, 62, 20, '#5d4037'); TXT(g, '병원에서 지낸', w / 2, 88, 18, '#5d4037'); TXT(g, '시간!', w / 2, 112, 20, '#c62828'); }); memo.position.set(.2, .02, .012); ldoor.add(memo);
    lk.add(at(cyl(.015, .02, .2, M(0x1565c0), 8), -.1, .03, .05)); lk.add(at(box(.14, .02, .06, M(0xffccbc)), -.1, .12, -.05));
    col(-.7, 2.93, .35); obj('locker', lk, [-.7, 2.1], '내 사물함');
    const lk2 = new THREE.Group(); faceTo(lk2, 2.85, 3.0, 2.85, 0); scene.add(lk2); lk2.add(at(box(.5, .78, .44, lkM), 0, .39, 0)); lk2.add(at(box(.47, .5, .02, M(0xb3e5fc, { r: .7 })), 0, .3, .225)); lk2.add(at(box(.3, .2, .2, M(0xffb74d)), 0, .9, 0)); col(2.85, 3.0, .35);
    // 하람이 침대 밑 (손전등으로만 보이는 그림일기)
    const ub = new THREE.Group(); ub.position.set(1.7, 0, 1.3); scene.add(ub);
    const dia = at(box(.24, .02, .32, M(0xf48fb1, { r: .8 })), -.15, .015, .12); dia.rotation.y = .4; ub.add(dia); for (let i = 0; i < 5; i++) ub.add(at(sph(.035, M(0xffffff, { r: 1 }), 8), .08 + i * .08, .03, -.02 + (i % 2) * .12));
    const glint = at(sph(.03, M(0xffffff, { e: 0xfff59d, ei: 0 }), 8), -.15, .06, .12); ub.add(glint);
    ub.add(at(box(.8, .01, .01, M(0x000000, { t: true, op: 0 })), 0, .2, 0));
    obj('under', ub, [1.1, .6], '하람이 침대 밑');
    // 간호사 호출 버튼
    const cg = new THREE.Group(); faceTo(cg, -2.75, 2.9, -2.75, 0); scene.add(cg);
    cg.add(at(box(.24, .32, .04, M(0xffffff, { r: .5 })), 0, 1.25, -.48)); cg.add(at(cyl(.055, .055, .03, M(0xe53935, { e: 0xe53935, ei: .3 }), 14), 0, 1.22, -.45)); cg.children[1].rotation.x = Math.PI / 2;
    const cl = label(c, .22, .07, '간호사 호출', '#ffffff', '#c62828', 26); cl.position.set(0, 1.36, -.455); cg.add(cl);
    obj('call', cg, [-2.75, 2.1], '간호사 호출 버튼');
    // 서쪽 벽: 텔레비전, 달력, 시계
    const tv = new THREE.Group(); faceTo(tv, -3.7, -1.0, 0, -1.0); scene.add(tv);
    tv.add(at(box(1.0, .6, .06, M(0x212121, { r: .4 })), 0, 2.0, -.46));
    const tvs = screen(c, .92, .52, 384, 216, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4fc3f7'); gr.addColorStop(1, '#b3e5fc'); g.fillStyle = gr; g.fillRect(0, 0, w, h); TXT(g, '오늘의 날씨 · 12월 15일 (화)', w / 2, 30, 24, '#01579b'); g.fillStyle = '#90a4ae'; g.beginPath(); g.arc(110, 110, 34, 0, 7); g.arc(150, 100, 40, 0, 7); g.arc(185, 115, 30, 0, 7); g.fill(); g.strokeStyle = '#1e88e5'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(110 + i * 18, 150); g.lineTo(104 + i * 18, 170); g.stroke(); } g.fillStyle = '#ffca28'; g.beginPath(); g.arc(290, 110, 30, 0, 7); g.fill(); TXT(g, '오전 비 → 오후 맑음 🌈', w / 2, 196, 22, '#0d47a1'); });
    tvs.position.set(0, 2.0, -.425); tv.add(tvs); obj('tv', tv, [-3.0, -1.0], '텔레비전');
    const cal = new THREE.Group(); faceTo(cal, -3.7, 1.25, 0, 1.25); scene.add(cal);
    const calS = screen(c, .62, .78, 256, 320, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#26a69a'; g.fillRect(0, 0, w, 50); TXT(g, '12월', w / 2, 26, 30, '#fff'); for (let d = 1; d <= 31; d++) { const idx = d + 1, cx = 22 + (idx % 7) * 35, cy = 80 + Math.floor(idx / 7) * 46; TXT(g, String(d), cx, cy, 18, idx % 7 === 0 ? '#e53935' : '#333'); if (d === 1) { g.strokeStyle = '#e53935'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 15, 0, 7); g.stroke(); } if (d === 15) { g.fillStyle = 'rgba(236,64,122,.3)'; g.beginPath(); g.arc(cx, cy, 16, 0, 7); g.fill(); } } });
    calS.position.set(0, 1.5, -.455); cal.add(calS); obj('calendar', cal, [-3.0, 1.25], '달력');
    const clk = screen(c, .36, .36, 128, 128, (g, w, h) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#26a69a'; g.lineWidth = 6; g.stroke(); g.strokeStyle = '#333'; g.lineWidth = 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 24); g.moveTo(64, 64); g.lineTo(34, 70); g.stroke(); }, { transparent: true });
    clk.position.set(-W0 + .02, 2.35, -2.4); clk.rotation.y = Math.PI / 2; scene.add(clk);
    // 문 (복도로)
    const dg = new THREE.Group(); faceTo(dg, DX0, -2.9, DX0, 0); scene.add(dg);
    const dpanel = new THREE.Group(); dg.add(dpanel); dpanel.add(at(box(1.25, 2.18, .05, M(0xd7ccc8, { r: .6 })), 0, 1.09, -.46)); dpanel.add(at(box(.25, .8, .02, M(0xb3e5fc, { r: .2, e: 0x81d4fa, ei: .15 })), .3, 1.4, -.43)); dpanel.add(at(box(.04, .35, .05, M(0x90a4ae, { r: .3 })), -.5, 1.05, -.42));
    const np = label(c, .42, .2, '702', '#00897b', '#fff', 44); np.position.set(.95, 1.8, -.47); dg.add(np);
    const hallBg = screen(c, 1.4, 2.3, 128, 210, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); g.fillStyle = '#b3e5fc'; g.fillRect(0, h * .62, w, h * .38); g.fillStyle = '#a1887f'; g.fillRect(0, h * .6, w, 6); g.fillStyle = '#e8eaed'; g.fillRect(0, h * .92, w, h * .08); }); hallBg.position.set(DX0, 1.15, -D0 - .6); scene.add(hallBg);
    obj('door', dg, [DX0, -2.4], '복도로 나가는 문');
    return { rainT, hr, tear, kb, ldoor, dpanel, glint };
  },
  objects: {
    haram(a, sel) {
      if (a.flag('haram')) return a.toast('하람: “짝꿍, 고마워! 나랑 콩이 둘 다 용감해질 거야!” 💪', 2200);
      if (sel === 'kongi2') { a.take('kongi2'); a.setFlag('haram'); a.done('haram'); a.give('letter', '박하 선생님께 전해 달래요.'); return a.look('🐰 콩이가 돌아왔어요!', '<div class="paper">하람이가 콩이를 와락 껴안더니, 고개를 푹 숙여요.<br><i>“짝꿍… 사실은 <b>내가 숨겼어</b>. 콩이가 엑스레이 찍을 때 엄청 무서워했거든. 아무도 못 찾으면 콩이도 나도 수술 안 해도 될 줄 알았어…”</i><br>하람이가 붕대 감은 귀를 살살 만져 봐요. <i>“어? 콩이 하나도 안 아파 보여. 치료받으니까 더 튼튼해졌네! …나도 내일 수술 받을래. 콩이랑 같이!”</i><br>하람이가 크레파스로 쓴 <b>편지</b>를 건네요. <i>“이거 박하 선생님한테 꼭 전해 줘!”</i></div>', 'haram2'); }
      if (sel === 'kongi') return a.toast('콩이 귀가 찢어진 걸 보면 하람이가 더 속상할 거예요. 먼저 치료해 줘요! 🩹', 2400);
      a.look('👦 옆 침대 하람이', '<div class="paper">일곱 살 하람이가 무릎을 끌어안고 훌쩍여요.<br><i>“짝꿍… 내 토끼 <b>콩이</b>가 없어졌어. 흑흑. 귀에 방울 달린 하얀 토끼야. 어젯밤에 누가 데려갔나 봐. <b>콩이 없으면 나 내일 수술 안 받을 거야!</b>”</i><br><small>하람이는 말하면서 자꾸 눈길을 피해요. 이불 위에 하얀 토끼털이 몇 가닥 붙어 있어요.</small></div>', 'haram');
    },
    locker(a) {
      if (a.flag('locker')) return a.toast('사물함은 이미 열었어요.');
      a.lock({ type: 'number', title: '🔐 내 사물함', intro: '<div class="paper">사물함 문에 <b>엄마 메모</b>가 붙어 있어요.<br><i>“사물함 비밀번호는 네가 병원에서 지낸 <b>시간</b>이야. 입원한 날 오전 10시부터 퇴원하는 날 오전 10시까지 모두 <b>몇 시간</b>일까? 달력을 봐! — 엄마”</i></div>', placeholder: '몇 시간?', max: 4, answer: '336',
        wrong: v => { const s = String(v).trim(); return s === '14' ? '그건 지낸 날수예요. 하루는 24시간이에요!' : s === '15' ? '1일부터 15일까지 지난 날수는 14일이에요. 그리고 하루는 24시간!' : s === '38' ? '더하는 게 아니라 24시간이 14번이에요.' : s === '360' ? '15일이 아니라 14일이 지났어요. 1일 오전 10시 → 2일 오전 10시가 하루예요.' : s === '312' ? '날수를 다시 세어 봐요. 1일부터 15일까지 14일이 지나요.' : s === '24' ? '그건 하루의 시간이에요. 며칠이 지났는지 곱해야 해요.' : null; },
        ok: '삑삑! 사물함이 열렸어요.', onSolve: () => { a.setFlag('locker'); a.give('torch', '의사 선생님이 주신 펜라이트예요. 골라 쓰면 앞을 비춰요.'); a.give('tape', '귀여운 반창고 한 줄이에요.'); setTimeout(() => a.look('🔐 사물함 속', '<div class="paper">퇴원 가방 옆에 <b>펜라이트</b>와 <b>반창고</b>, 그리고 <b>엑스레이 예약증</b>이 있어요.<br><i>“702호 · 영상의학실에서 팔 사진 찍기. 뼈가 잘 붙었으면 <b>퇴원!</b> 퇴원 확인은 간호사실에서 받아요.”</i><br><small>영상의학실은 복도 바닥의 <b>노란 선</b>을 따라가면 돼요.</small></div>', 'locker'), 1300); } });
    },
    calendar(a) { a.done('calendar'); a.look('📅 12월 달력', `<div class="paper" style="text-align:center">${calSVG()}<br><small>엄마 글씨: <b>1일 오전 10시 입원</b> · <b>15일 오전 10시 퇴원!</b></small></div>`, 'calendar'); },
    tv(a) { a.done('tv'); a.look('📺 어린이 방송', '<div class="paper">“좋은 아침이에요! 오늘은 <b>12월 15일 화요일</b>. 오전에는 비가 오지만 오후에는 해가 나고 <b>무지개</b>를 볼 수도 있어요!”</div>', 'tv'); },
    under(a, sel) {
      if (a.flag('done:under')) return a.toast('하람이 그림일기는 수첩에 적어 두었어요.');
      if (sel !== 'torch') return a.toast(a.has('torch') ? '침대 밑이 깜깜해요. 🔦 펜라이트를 골라 비춰 봐요.' : '하람이 침대 밑이 깜깜해서 하나도 안 보여요. 비출 게 있으면 좋겠어요.', 2400);
      a.done('under'); a.look('🔦 하람이 침대 밑', '<div class="paper">펜라이트로 비추니 침대 밑에 <b>하얀 토끼털 뭉치</b>와 하람이의 <b>그림일기</b>가 떨어져 있어요.<br><i>“12월 14일. 엑스레이실은 깜깜하고 추웠다. 콩이를 꼭 안고 찍었는데 선생님이 다시 찍자고 했다. 콩이도 무섭대. 내일 수술 안 하고 싶다. 콩이를 <b>아무도 못 찾는 곳</b>에 보내 주면 콩이도 나도 수술 안 해도 될까?”</i></div>', 'under');
    },
    door(a) { a.done('door'); a.setFlag('wopen'); a.toast('드르륵~ 복도로 나가요.', 900); setTimeout(() => a.goRoom(1), 450); },
    call(a) { a.toast('띵동! … “박하 선생님은 지금 701호 아기를 돌보고 있어요. 간호사실로 와 주세요!”', 2400); },
    window(a) { a.toast('비가 주룩주룩 내려요. 오후에는 그친대요. ☔', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); r.rainT.offset.y -= dt * 1.6;
    const ok = a.flag('haram');
    r.hr.mouth.rotation.z = ok ? Math.PI : 0; r.hr.head.rotation.x = ok ? -.1 + Math.sin(tt * 3) * .05 : .3 + Math.sin(tt * 2.2) * .04;
    r.hr.arms.forEach((p, i) => { p.rotation.x = ok ? -2.5 + Math.sin(tt * 6 + i * 3) * .3 : -1.05; p.rotation.z = ok ? (i ? .35 : -.35) : (i ? .25 : -.25); });
    r.tear.visible = !ok; r.tear.position.y = -.03 - (tt * .1) % .1;
    r.kb.visible = ok;
    if (a.flag('locker')) r.ldoor.rotation.y = Math.max(-1.7, r.ldoor.rotation.y - dt * 2.5);
    if (a.flag('wopen')) r.dpanel.position.x = Math.min(1.25, r.dpanel.position.x + dt * 2.5);
    r.glint.material.emissiveIntensity = a.flag('done:under') ? 0 : a.sel === 'torch' ? 1.4 + Math.sin(tt * 7) * .5 : 0;
  },
};

/* ---------- 방 2 : 7층 복도와 간호사실 (가운데 방, 엘리베이터로 탈출) ---------- */
const W1 = 3.0, DN = -8.0, DS = 9.6, H1 = 3.2, LY = -21.6, FLR = 3.6, EX = .9, EH = 2.3;
function hallDoor(c, W, side, z, num, names, colr) {
  const { THREE, M, box, at, faceTo } = c; const g = new THREE.Group(); faceTo(g, side * 2.5, z, 0, z); W.add(g); const off = -.47;
  g.add(at(box(1.25, 2.25, .06, M(colr, { r: .6 })), 0, 1.125, off + .03)); g.add(at(box(.28, .7, .02, M(0xbbdefb, { r: .2, e: 0x90caf9, ei: .15 })), .3, 1.45, off + .07)); g.add(at(box(.04, .3, .05, M(0x90a4ae, { r: .3 })), -.48, 1.05, off + .09));
  const pl = label(c, .42, .2, num, '#00897b', '#ffffff', 44); pl.position.set(.95, 1.8, off + .01); g.add(pl);
  if (names) { const nm = label(c, .5, .15, names, '#ffffff', '#37474f', 28); nm.position.set(.95, 1.55, off + .01); g.add(nm); }
  return g;
}
const room2 = {
  id: 'hall', name: '7층 복도·간호사실', bounds: { type: 'rect', hw: W1 - .5, hd: 9.4 }, start: { x: -1.3, z: 3.8, yaw: -.6 }, backStart: { x: 1.3, z: -3.8, yaw: 2.7 }, bg: 0xc9d6dd, exposure: 1.1,
  models: ['kidtable', 'chair', 'toyshelf', 'heightruler', 'reception', 'bench'],
  decoys: ['wheel', 'water'],
  sparkY: { nurse: 2.2, drawer: 1.5, spring: 2.0, board: 2.2, xdoor: 2.7, wdoor: 2.7, elev: 1.9, wheel: 1.3, water: 1.6 },
  intro: '🚶 <b>7층 소아 병동 복도</b><br>길고 밝은 복도예요. 바닥에 색깔 길 안내선이 그려져 있고, 가운데에 둥근 간호사실이 있어요. 복도 북쪽 끝에는 1층으로 내려가는 <b>엘리베이터</b>!',
  hints: ['<b>박하 선생님</b>과 이야기해요. 영상의학실 출입 카드는 <b>꼬마 간호사 체험 서랍</b>에 있어요. 남쪽 놀이 코너의 <b>용수철저울</b>을 살펴봐요.', '용수철은 100 g마다 2 cm씩 늘어나요. 그러니 1 cm는 50 g! 곰 인형 5 cm, 아기 인형 8 cm. 퇴원하려면 <b>내 엑스레이 사진</b>과 <b>하람이 편지</b>를 박하 선생님께 드려요.', '체험 서랍: 곰 인형 <b>250 g</b>, 아기 인형 <b>400 g</b>. 엘리베이터 비밀번호: 1111 × 1111 = <b>1234321</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj, MD } = c;
    const W = new THREE.Group(); scene.add(W);
    const wdraw = wallDraw('#fffde7', '#b3e5fc', '#4fc3f7', (g, w, h) => { const cs = ['#ffab91', '#a5d6a7', '#ce93d8', '#fff59d']; for (let i = 0; i < 8; i++) { g.fillStyle = cs[i % 4]; g.beginPath(); g.arc(32 + i * 64, h * .55, 7, 0, 7); g.fill(); } });
    const WT = w => M(0xffffff, { r: .9, map: ctex(512, 256, wdraw, [Math.max(1, Math.round(w / 2.6)), 1]) });
    const LEN = DS - DN, CZ = (DS + DN) / 2, topM = M(0xfffde7, { r: .9 }), lowM = M(0xb3e5fc, { r: .9 });
    W.add(plane(c, LEN, H1, WT(LEN), -W1, H1 / 2, CZ, Math.PI / 2)); W.add(plane(c, LEN, H1, WT(LEN), W1, H1 / 2, CZ, -Math.PI / 2));
    const wy0 = .8, wy1 = 2.6;
    W.add(plane(c, 1, H1, WT(1), -2.5, H1 / 2, DS, Math.PI)); W.add(plane(c, 1, H1, WT(1), 2.5, H1 / 2, DS, Math.PI)); W.add(plane(c, 4, wy0, lowM, 0, wy0 / 2, DS, Math.PI)); W.add(plane(c, 4, H1 - wy1, topM, 0, (H1 + wy1) / 2, DS, Math.PI));
    W.add(plane(c, W1 - EX, H1, WT(W1 - EX), -(W1 + EX) / 2, H1 / 2, DN, 0)); W.add(plane(c, W1 - EX, H1, WT(W1 - EX), (W1 + EX) / 2, H1 / 2, DN, 0)); W.add(plane(c, EX * 2, H1 - EH, topM, 0, (H1 + EH) / 2, DN, 0));
    const hf = new THREE.Mesh(new THREE.PlaneGeometry(W1 * 2, LEN), M(0xffffff, { r: .45, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#e8eaed'; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(120,130,140,${rnd(.08, .2)})`; g.fillRect(rnd(0, w), rnd(0, h), 2, 2); } g.strokeStyle = 'rgba(150,160,170,.3)'; g.strokeRect(0, 0, w, h); }, [3, 9]) }));
    hf.rotation.x = -Math.PI / 2; hf.position.z = CZ; W.add(hf);
    const hc = new THREE.Mesh(new THREE.PlaneGeometry(W1 * 2, LEN), M(0xfafafa, { r: .9 })); hc.rotation.x = Math.PI / 2; hc.position.set(0, H1, CZ); W.add(hc);
    for (let z = -6.5; z < 9; z += 2.5) W.add(at(box(1.0, .04, .55, M(0xffffff, { e: 0xffffff, ei: .85 })), 0, H1 - .03, z));
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9aa0a6, .8)); scene.add(new THREE.AmbientLight(0x60666c, .4));
    for (const z of [-6, -2, 2, 6]) { const L = new THREE.PointLight(0xfff8ec, 5.5, 9, 1.2); L.position.set(0, H1 - .4, z); W.add(L); }
    // 바닥 길 안내선
    const gl = (x0, z0, x1, z1, colr) => { const m = M(colr, { r: .5, e: colr, ei: .15 }); const p = z0 === z1 ? new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(x1 - x0) + .1, .1), m) : new THREE.Mesh(new THREE.PlaneGeometry(.1, Math.abs(z1 - z0) + .1), m); p.rotation.x = -Math.PI / 2; p.position.set((x0 + x1) / 2, .006, (z0 + z1) / 2); W.add(p); };
    gl(-2.4, 4.2, -.4, 4.2, 0xfdd835); gl(-.4, 4.2, -.4, -4.6, 0xfdd835); gl(-.4, -4.6, 2.4, -4.6, 0xfdd835);
    gl(-2.4, 4.45, -.15, 4.45, 0x43a047); gl(-.15, 4.45, -.15, -7.4, 0x43a047);
    gl(-2.4, 4.7, .15, 4.7, 0xec407a); gl(.15, 4.7, .15, 7.0, 0xec407a);
    const way = label(c, 1.0, .5, '', '#ffffff', '#333', 10); way.material.map = ctex(400, 200, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); TXT(g, '길 안내', w / 2, 30, 30, '#00695c'); [['#fdd835', '노란 선 · 영상의학실'], ['#43a047', '초록 선 · 엘리베이터'], ['#ec407a', '분홍 선 · 놀이 코너']].forEach(([cl, t], i) => { g.fillStyle = cl; g.fillRect(24, 70 + i * 42, 60, 14); TXT(g, t, 240, 77 + i * 42, 26, '#333'); }); });
    way.position.set(-W1 + .02, 1.6, 3.2); way.rotation.y = Math.PI / 2; W.add(way);
    // 손잡이 레일
    const rM = M(0xbcaaa4, { r: .5 });
    for (const [x, z0, z1] of [[-2.93, -7.8, -6.8], [-2.93, -5.2, -3.3], [-2.93, -1.7, .2], [-2.93, 1.8, 3.7], [2.93, -7.8, -5.5], [2.93, -3.5, -1.4], [2.93, 4.8, 5.5]]) { const rl = at(cyl(.025, .025, z1 - z0, rM, 8), x, .85, (z0 + z1) / 2); rl.rotation.x = Math.PI / 2; W.add(rl); }
    // 병실 문들
    const wd = hallDoor(c, W, -1, 4.5, '702', '하람 · 나', 0xd7ccc8); hallDoor(c, W, -1, 1.0, '703', '민서 · 준우', 0xd7ccc8); hallDoor(c, W, -1, -2.5, '705', '서아', 0xd7ccc8); hallDoor(c, W, -1, -6.0, '706', '지호 · 도윤', 0xd7ccc8); hallDoor(c, W, 1, 4.0, '701', '아기 은솔', 0xd7ccc8);
    obj('wdoor', wd, [-2.0, 4.5], '702호 병실');
    // 간호사실 (반원 카운터)
    const st = new THREE.Group(); st.position.set(3.0, 0, .5); W.add(st);
    const front = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 1.05, 32, 1, true, Math.PI, Math.PI), M(0xffffff, { r: .7, side: THREE.DoubleSide, map: ctex(512, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#4db6ac'; g.fillRect(0, h * .68, w, h * .12); g.fillStyle = '#80cbc4'; g.fillRect(0, h * .86, w, h * .14); }) }));
    front.position.y = .525; st.add(front);
    const ctop = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.85, 32, 1, Math.PI / 2, Math.PI), M(0xd7b98e, { r: .55, side: THREE.DoubleSide })); ctop.rotation.x = -Math.PI / 2; ctop.position.y = 1.07; st.add(ctop);
    const stl = label(c, 1.1, .22, '간호사실 · 무엇이든 물어보세요', '#ffffff', '#00796b', 30); stl.position.set(-1.72, .78, 0); stl.rotation.y = -Math.PI / 2; st.add(stl);
    for (const [z, cl] of [[-.6, 0x29b6f6], [.6, 0x66bb6a]]) { const mon = new THREE.Group(); mon.position.set(-.8, 1.07, z); st.add(mon); mon.add(at(box(.08, .3, .45, M(0x37474f)), 0, .2, 0)); mon.add(at(box(.01, .26, .4, M(0x000000, { e: cl, ei: .7 })), -.045, .2, 0)); mon.rotation.y = .3 * Math.sign(-z); }
    const shelf = at(box(.3, 1.2, 2.6, M(0xeceff1, { r: .7 })), -.17, 1.5, 0); st.add(shelf); for (let i = 0; i < 12; i++) st.add(at(box(.24, .3, .07, M([0xef5350, 0x42a5f5, 0xffca28, 0x66bb6a][i % 4])), -.34, 1.3 + Math.floor(i / 6) * .4, -1.0 + (i % 6) * .4));
    const hs = label(c, .9, .28, '간호사실', '#00897b', '#ffffff', 40); hs.position.set(2.0, 2.75, .5); hs.rotation.y = -Math.PI / 2; W.add(hs); W.add(at(cyl(.01, .01, .3, M(0x90a4ae), 4), 2.0, 3.05, .2)); W.add(at(cyl(.01, .01, .3, M(0x90a4ae), 4), 2.0, 3.05, .8));
    for (let t = 0; t <= 8; t++) { const th = Math.PI + Math.PI * t / 8; col(3.0 + 1.7 * Math.sin(th), .5 + 1.7 * Math.cos(th), .32); }
    const nu = person(c, { top: 0x80cbc4, bot: 0x80cbc4, hair: 0x4e342e, bun: true, skin: 0xffe0c4, shoe: 0xffffff }); faceTo(nu.g, 2.3, .3, 0, .3); W.add(nu.g);
    const tag = label(c, .14, .06, '박하', '#ffffff', '#00695c', 36); tag.position.set(.08, 1.32, .2); nu.g.add(tag);
    obj('nurse', nu.g, [.6, .3], '박하 간호사 선생님');
    // 꼬마 간호사 체험 서랍
    const cab = new THREE.Group(); faceTo(cab, 2.5, 2.9, 0, 2.9); W.add(cab);
    cab.add(at(box(.75, .92, .42, M(0xf8bbd0, { r: .7 })), 0, .46, -.12)); for (let i = 0; i < 3; i++) { cab.add(at(box(.66, .24, .02, M(0xfce4ec, { r: .7 })), 0, .2 + i * .28, .1)); cab.add(at(box(.14, .03, .03, M(0xad1457)), 0, .2 + i * .28, .12)); }
    cab.add(at(cyl(.06, .06, .04, M(0x37474f, { r: .4 }), 16), .22, .76, .12)); cab.children[cab.children.length - 1].rotation.x = Math.PI / 2;
    const cs = label(c, .7, .2, '꼬마 간호사 체험 서랍 🩺', '#ffffff', '#c2185b', 30); cs.position.set(0, 1.05, -.05); cab.add(cs); cab.add(at(box(.02, .14, .02, M(0x90a4ae)), 0, .96, -.06));
    col(2.5, 2.9, .4); obj('drawer', cab, [1.6, 2.9], '꼬마 간호사 체험 서랍');
    // 영상의학실 문
    const xd = new THREE.Group(); faceTo(xd, 2.5, -4.5, 0, -4.5); W.add(xd);
    xd.add(at(box(1.9, 2.5, .04, M(0x78909c, { r: .5 })), 0, 1.25, -.49));
    const xpanel = new THREE.Group(); xd.add(xpanel); xpanel.add(at(box(1.6, 2.3, .06, M(0xb0bec5, { r: .45, m: .1 })), 0, 1.15, -.44)); xpanel.add(at(box(1.6, .2, .065, M(0xfdd835)), 0, .1, -.44));
    const rad = screen(c, .42, .42, 128, 128, (g, w, h) => { g.fillStyle = '#fdd835'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#212121'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(64, 64); g.arc(64, 64, 48, -Math.PI / 2 + k * 2.094 - .5, -Math.PI / 2 + k * 2.094 + .5); g.fill(); } g.fillStyle = '#fdd835'; g.beginPath(); g.arc(64, 64, 14, 0, 7); g.fill(); g.fillStyle = '#212121'; g.beginPath(); g.arc(64, 64, 9, 0, 7); g.fill(); }, { transparent: true }); rad.position.set(0, 1.4, -.405); xpanel.add(rad);
    const xl = label(c, 1.4, .3, '영상의학실 · 어린이 촬영실', '#455a64', '#ffffff', 34); xl.position.set(0, 2.72, -.46); xd.add(xl);
    const rdl = at(box(.36, .14, .05, M(0x5d1010, { e: 0xff1744, ei: .15 })), .75, 2.72, -.44); xd.add(rdl);
    const rdr = at(box(.2, .3, .05, M(0x263238)), -1.15, 1.3, -.46); xd.add(rdr); xd.add(at(box(.14, .08, .01, M(0x000000, { e: 0x4dd0e1, ei: .9 })), -1.15, 1.38, -.43));
    obj('xdoor', xd, [2.0, -4.5], '영상의학실 문');
    // 놀이 코너 (남쪽 끝)
    let kt = MD('kidtable'); if (!kt) { kt = new THREE.Group(); kt.add(at(box(1.0, .05, .7, M(0xffcc80, { r: .7 })), 0, .5, 0)); for (const [x, z] of [[-.45, -.3], [.45, -.3], [-.45, .3], [.45, .3]]) kt.add(at(cyl(.025, .025, .5, M(0xff7043), 8), x, .25, z)); }
    faceTo(kt, -1.0, 7.7, -1.0, 0); W.add(kt); col(-1.0, 7.7, .6);
    for (const dx of [-.55, .55]) { let ch = MD('chair'); if (ch) ch.scale.multiplyScalar(.7); else { ch = new THREE.Group(); ch.add(at(box(.32, .04, .32, M(0x81d4fa)), 0, .3, 0)); ch.add(at(box(.32, .32, .04, M(0x81d4fa)), 0, .48, -.15)); for (const [x, z] of [[-.14, -.14], [.14, -.14], [-.14, .14], [.14, .14]]) ch.add(at(cyl(.015, .015, .3, M(0x90a4ae), 6), x, .15, z)); } faceTo(ch, -1.0 + dx * 1.25, 7.7, -1.0, 7.7); W.add(ch); }
    let ts = MD('toyshelf'); if (!ts) { ts = new THREE.Group(); ts.add(at(box(1.2, .9, .35, M(0xfff3e0)), 0, .45, 0)); for (let i = 0; i < 8; i++) ts.add(at(box(.16, .16, .16, M([0xef5350, 0x42a5f5, 0xffca28, 0x66bb6a][i % 4])), -.45 + (i % 4) * .3, .3 + Math.floor(i / 4) * .4, .02)); }
    faceTo(ts, -2.7, 8.2, 0, 8.2); W.add(ts); col(-2.7, 8.2, .45);
    let hrul = MD('heightruler'); if (!hrul) { hrul = new THREE.Group(); hrul.add(at(box(.3, 1.6, .03, M(0xffeb3b)), 0, .9, 0)); for (let i = 0; i < 8; i++) hrul.add(at(box(.12, .015, .01, M(0x5d4037)), -.08, .3 + i * .2, .02)); hrul.add(at(sph(.1, M(0xffb300), 10), 0, 1.75, 0)); }
    faceTo(hrul, -2.93, 6.4, 0, 6.4); W.add(hrul);
    // 용수철저울 (놀이 코너)
    const sp = new THREE.Group(); faceTo(sp, 1.9, 8.6, 1.9, 0); W.add(sp); const wM = M(0x8d6e63, { r: .7 });
    for (const x of [-.65, .65]) sp.add(at(box(.06, 1.7, .06, wM), x, .85, 0)); sp.add(at(box(1.4, .07, .08, wM), 0, 1.7, 0)); sp.add(at(box(1.3, .04, .5, wM), 0, .02, 0));
    const ruler = at(box(.06, .9, .02, M(0xffe082)), -.58, 1.2, .06); sp.add(ruler);
    const sL = [[2, 'w1'], [4, 'w2'], [5, 'bear'], [8, 'doll']];
    sL.forEach(([cm, k], i) => { const x = -.36 + i * .27, len = .1 + cm * .06; const pts = []; for (let t = 0; t <= 60; t++) { const an = t / 60 * 12 * Math.PI; pts.push(new THREE.Vector3(x + Math.cos(an) * .03, 1.66 - t / 60 * len, Math.sin(an) * .03)); } sp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, .005, 5, false), M(0x90a4ae, { r: .3, m: .3 }))); const y = 1.66 - len;
      if (i < 2) { sp.add(at(cyl(.05, .05, .08 + i * .04, M(0x78909c, { r: .4 }), 12), x, y - .06 - i * .02, 0)); const tl = label(c, .1, .05, i ? '200 g' : '100 g', '#ffffff', '#333', 30); tl.position.set(x, y - .06 - i * .02, .052); sp.add(tl); }
      else if (i === 2) { const tb = new THREE.Group(); tb.position.set(x, y - .14, 0); sp.add(tb); tb.add(at(sph(.08, M(0xa1887f), 10), 0, 0, 0)); tb.add(at(sph(.06, M(0xa1887f), 10), 0, .11, 0)); for (const s of [-1, 1]) tb.add(at(sph(.025, M(0x8d6e63), 8), s * .045, .16, 0)); }
      else { const dl = new THREE.Group(); dl.position.set(x, y - .15, 0); sp.add(dl); dl.add(at(sph(.075, M(0xf48fb1), 10), 0, 0, 0)); dl.add(at(sph(.06, M(0xffe0b2), 10), 0, .11, 0)); dl.add(at(sph(.04, M(0xf8bbd0), 8), 0, .15, -.02)); } });
    const spl = label(c, 1.1, .2, '용수철저울로 무게 재기', '#ffffff', '#5d4037', 30); spl.position.set(0, 1.85, 0); sp.add(spl);
    col(1.9, 8.6, .4); obj('spring', sp, [1.9, 7.5], '용수철저울');
    // 그림 게시판
    const bd = new THREE.Group(); faceTo(bd, 2.5, 6.2, 0, 6.2); W.add(bd);
    bd.add(at(box(1.5, 1.0, .04, M(0xd7a86e, { r: .9 })), 0, 1.6, -.46));
    [['#fce4ec', '🐰'], ['#e3f2fd', '🦕'], ['#fff9c4', '👩'], ['#e8f5e9', '💪']].forEach(([bg, e], i) => { const p = screen(c, .32, .4, 128, 160, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.font = '70px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(e, w / 2, h / 2 - 10); g.fillStyle = '#555'; g.fillRect(20, h - 30, w - 40, 4); }); p.position.set(-.54 + i * .36, 1.6 + (i % 2 ? .05 : -.05), -.435); p.rotation.z = (i % 2 ? .06 : -.05); bd.add(p); });
    const bl = label(c, 1.0, .16, '우리들의 그림 게시판', '#ffffff', '#6a1b9a', 30); bl.position.set(0, 2.2, -.44); bd.add(bl);
    obj('board', bd, [1.7, 6.2], '그림 게시판');
    // 휠체어, 정수기 (헛다리)
    const wc = new THREE.Group(); faceTo(wc, -2.35, -4.3, 0, -4.3); W.add(wc); const wcM = M(0x1565c0, { r: .6 }), mt = M(0x90a4ae, { r: .3, m: .3 });
    wc.add(at(box(.45, .06, .42, wcM), 0, .5, 0)); wc.add(at(box(.45, .45, .05, wcM), 0, .78, -.2)); for (const s of [-1, 1]) { const wh = new THREE.Mesh(new THREE.TorusGeometry(.28, .025, 8, 24), mt); wh.position.set(s * .27, .3, -.05); wh.rotation.y = Math.PI / 2; wc.add(wh); wc.add(at(cyl(.05, .05, .04, M(0x37474f), 10), s * .18, .05, .28)); }
    col(-2.35, -4.3, .45); obj('wheel', wc, [-1.5, -4.3], '휠체어');
    const wt = new THREE.Group(); faceTo(wt, -2.5, 2.7, 0, 2.7); W.add(wt);
    wt.add(at(box(.36, 1.15, .34, M(0xffffff, { r: .5 })), 0, .575, -.25)); wt.add(at(cyl(.13, .13, .4, M(0x81d4fa, { t: true, op: .6 }), 14), 0, 1.35, -.25)); wt.add(at(box(.2, .1, .1, M(0x42a5f5)), 0, .9, -.05));
    obj('water', wt, [-1.9, 2.7], '정수기');
    // 남쪽 큰 창 + 비 오는 도시
    const city = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), new THREE.MeshBasicMaterial({ map: ctex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8e9eab'); gr.addColorStop(1, '#c9d3da'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 18; i++) { const bw = rnd(22, 46), bh = rnd(50, 150), x = i * 30 - 8; g.fillStyle = `rgb(${112 + i % 3 * 12},${124 + i % 3 * 12},${136 + i % 3 * 10})`; g.fillRect(x, h - bh, bw, bh); } }) }));
    city.position.set(0, 1.2, DS + 6); city.rotation.y = Math.PI; W.add(city);
    const rainT = ctex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(235,245,255,.6)'; g.lineWidth = 1.5; for (let i = 0; i < 40; i++) { const x = rnd(0, w), y = rnd(0, h); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 22); g.stroke(); } }, [4, 2]);
    for (const z of [DS + 1.2, DS + 3]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(8, 5), new THREE.MeshBasicMaterial({ map: rainT, transparent: true, depthWrite: false })); m.position.set(0, 1.6, z); m.rotation.y = Math.PI; W.add(m); }
    W.add(at(box(4.1, .08, .12, M(0xffffff)), 0, wy0, DS - .05)); W.add(at(box(4.1, .08, .12, M(0xffffff)), 0, wy1, DS - .05)); for (const x of [-2, 0, 2]) W.add(at(box(.08, wy1 - wy0, .1, M(0xffffff)), x, (wy0 + wy1) / 2, DS - .05));
    // 엘리베이터 입구 (북쪽 끝)
    const stM = M(0xb0bec5, { r: .35, m: .2 });
    for (const s of [-1, 1]) W.add(at(box(.1, EH + .1, .08, stM), s * (EX + .05), (EH + .1) / 2, DN + .04)); W.add(at(box(EX * 2 + .2, .1, .08, stM), 0, EH + .05, DN + .04));
    const outInd = label(c, .5, .22, '7 ▼', '#212121', '#ffab40', 40); outInd.position.set(0, 2.6, DN + .02); W.add(outInd);
    const es = label(c, 1.4, .3, '엘리베이터 · 1층 로비', '#00897b', '#ffffff', 34); es.position.set(-1.9, 2.1, DN + .02); W.add(es);
    const en = label(c, 1.2, .24, '어린이 혼자 타면 안 돼요 🙅', '#ffffff', '#d84315', 30); en.position.set(-1.9, 1.6, DN + .02); W.add(en);
    const kp = new THREE.Group(); faceTo(kp, 1.35, -7.5, 1.35, 0); W.add(kp);
    kp.add(at(box(.32, .5, .04, M(0xcfd8dc, { r: .4, m: .1 })), 0, 1.25, -.46)); kp.add(at(box(.24, .1, .01, M(0x000000, { e: 0x80cbc4, ei: .8 })), 0, 1.42, -.435)); for (let i = 0; i < 9; i++) kp.add(at(box(.05, .05, .02, M(0x455a64)), -.07 + (i % 3) * .07, 1.27 - Math.floor(i / 3) * .07, -.44));
    const kpl = label(c, .4, .1, '보호자 비밀번호', '#ffffff', '#37474f', 28); kpl.position.set(0, 1.58, -.435); kp.add(kpl);
    obj('elev', kp, [1.0, -6.85], '엘리베이터');
    for (let x = -2.8; x <= 2.81; x += .4) col(x, -7.7, .3);
    // 승강로 (엘리베이터 안에서 보이는 벽, 층마다)
    const sM = M(0x272e35, { r: .95 });
    for (let k = 0; k <= 6; k++) { const g = new THREE.Group(); g.position.y = -FLR * k; W.add(g);
      g.add(plane(c, W1 - EX, FLR, sM, -(W1 + EX) / 2, FLR / 2, DN - .02, Math.PI)); g.add(plane(c, W1 - EX, FLR, sM, (W1 + EX) / 2, FLR / 2, DN - .02, Math.PI)); g.add(plane(c, EX * 2, FLR - EH, sM, 0, (FLR + EH) / 2, DN - .02, Math.PI));
      g.add(at(box(2.6, .12, .03, M(0xffffff, { e: 0xfff3c4, ei: 1.2 })), 0, .06, DN - .05)); g.add(at(box(2.6, .06, .03, M(0xffffff, { e: 0x80deea, ei: 1 })), 0, FLR * .5, DN - .05));
      if (k > 0 && k < 6) { for (const s of [-1, 1]) g.add(at(box(.88, EH, .04, M(0xb0bec5, { r: .4 })), s * .45, EH / 2, DN - .05)); const nl = label(c, .7, .36, `${7 - k}층`, '#263238', '#ffcc80', 48); nl.position.set(0, 1.4, DN - .08); nl.rotation.y = Math.PI; g.add(nl); } }
    // 1층 로비 (엘리베이터가 내려오면 보이는 곳)
    const Lb = new THREE.Group(); Lb.position.y = LY; W.add(Lb); const LH = 5.5;
    const lf = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), M(0xffffff, { r: .35, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#f5efe6'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(190,170,140,.35)'; g.lineWidth = 3; g.strokeRect(0, 0, w, h); g.fillStyle = 'rgba(255,183,77,.18)'; g.beginPath(); g.arc(w / 2, h / 2, 60, 0, 7); g.fill(); }, [4, 4]) })); lf.rotation.x = -Math.PI / 2; Lb.add(lf);
    const lc = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), M(0xffffff, { r: .9 })); lc.rotation.x = Math.PI / 2; lc.position.y = LH; Lb.add(lc);
    for (const [x, z] of [[-4, -4], [4, -4], [-4, 3], [4, 3], [0, -1]]) Lb.add(at(cyl(.6, .6, .04, M(0xffffff, { e: 0xfff3e0, ei: 1 }), 24), x, LH - .03, z));
    const lwM = M(0xffe0b2, { r: .8 });
    Lb.add(plane(c, 8 - EX, LH, lwM, -(8 + EX) / 2, LH / 2, DN, 0)); Lb.add(plane(c, 8 - EX, LH, lwM, (8 + EX) / 2, LH / 2, DN, 0)); Lb.add(plane(c, EX * 2, LH - EH, lwM, 0, (LH + EH) / 2, DN, 0));
    Lb.add(plane(c, 16, LH, M(0xd7ccc8, { r: .8 }), -8, LH / 2, 0, Math.PI / 2)); Lb.add(plane(c, 16, LH, M(0xd7ccc8, { r: .8 }), 8, LH / 2, 0, -Math.PI / 2));
    Lb.add(plane(c, 16, LH, M(0xe3f2fd, { t: true, op: .12, r: .1 }), 0, LH / 2, 8, Math.PI)); for (let x = -8; x <= 8; x += 2) Lb.add(at(box(.1, LH, .1, M(0xeceff1)), x, LH / 2, 8)); Lb.add(at(box(16, .12, .12, M(0xeceff1)), 0, 2.6, 8));
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(90, 50), M(0x8bc34a, { r: 1 })); grass.rotation.x = -Math.PI / 2; grass.position.set(0, -.02, 33); Lb.add(grass);
    for (const [x, z, s] of [[-6, 13, 1.2], [5, 14, 1.5], [-12, 20, 2], [12, 22, 2.2], [0, 26, 1.6]]) { Lb.add(at(cyl(.15 * s, .2 * s, 1.6 * s, M(0x6d4c41), 8), x, .8 * s, z)); Lb.add(at(sph(1.1 * s, M(0x66bb6a, { r: 1 }), 12), x, 2.2 * s, z)); }
    let rc = MD('reception'); if (!rc) { rc = new THREE.Group(); rc.add(at(box(2.6, 1.05, .7, M(0xffffff, { r: .6 })), 0, .525, 0)); rc.add(at(box(2.7, .06, .8, M(0xd7b98e)), 0, 1.08, 0)); }
    faceTo(rc, -5.5, 1.5, 0, 1.5); Lb.add(rc); const rl = label(c, 1.6, .35, '1층 안내', '#00897b', '#ffffff', 40); rl.position.set(-7.95, 2.6, 1.5); rl.rotation.y = Math.PI / 2; Lb.add(rl);
    for (const z of [-2.5, .5]) { let bn = MD('bench'); if (!bn) { bn = new THREE.Group(); bn.add(at(box(1.4, .08, .45, M(0xa1887f)), 0, .42, 0)); for (const x of [-.6, .6]) bn.add(at(box(.08, .42, .4, M(0x6d4c41)), x, .21, 0)); } faceTo(bn, 5.0, z, 0, z); Lb.add(bn); }
    const tr = new THREE.Group(); tr.position.set(5.5, 0, 5.0); Lb.add(tr); tr.add(at(cyl(.5, .6, .6, M(0xbcaaa4), 16), 0, .3, 0)); tr.add(at(cyl(.12, .16, 2.2, M(0x6d4c41), 8), 0, 1.5, 0)); tr.add(at(sph(1.2, M(0x66bb6a, { r: 1 }), 14), 0, 3.0, 0));
    const ls = label(c, 3.2, .6, '어린이 병원 · 1층 로비', '#ffffff', '#00897b', 44); ls.position.set(0, 4.3, DN + .02); Lb.add(ls);
    const fam = []; for (const [x, o] of [[-.65, { long: true, top: 0xff8a65, bot: 0xbcaaa4, hair: 0x3e2723 }], [.7, { top: 0x66bb6a, bot: 0x37474f, hair: 0x212121 }]]) { const p = person(c, o); p.g.position.set(x, 0, -5.3); p.g.rotation.y = Math.PI; Lb.add(p.g); fam.push(p); }
    const ban = label(c, 1.3, .32, '🎉 퇴원 축하해! 🎉', '#ff7043', '#ffffff', 40); ban.position.set(.02, 1.35, -5.55); ban.rotation.y = Math.PI; Lb.add(ban);
    const balls = []; [0xef5350, 0xffca28, 0x42a5f5, 0x66bb6a, 0xab47bc].forEach((cl, i) => { const b = at(sph(.17, M(cl, { r: .3 }), 12), 1.2 + (i % 3) * .25, 2.5 + Math.floor(i / 3) * .3, -5.5 + (i % 2) * .15); b.scale.y = 1.15; Lb.add(b); Lb.add(at(cyl(.004, .004, 1.3, M(0xffffff), 3), 1.2 + (i % 3) * .25, 1.8, -5.5 + (i % 2) * .15)); balls.push(b); });
    for (const [x, z] of [[0, -3], [0, 3], [-5, 0], [5, 0]]) { const L = new THREE.PointLight(0xfff3e0, 9, 16, 1.1); L.position.set(x, LH - .5, z); Lb.add(L); }
    // 하늘·해·무지개 (W 밖, 마지막에만 보임)
    const sky = new THREE.Mesh(new THREE.SphereGeometry(58, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, map: ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#42a5f5'); gr.addColorStop(.5, '#bbdefb'); gr.addColorStop(1, '#e3f2fd'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }) })); scene.add(sky);
    const sunM = at(sph(3, new THREE.MeshBasicMaterial({ color: 0xfff59d }), 16), -18, 20, 50); scene.add(sunM);
    const rbw = new THREE.Group(); rbw.position.set(4, -14, 46); rbw.rotation.y = Math.PI; scene.add(rbw); [0xe53935, 0xfb8c00, 0xfdd835, 0x43a047, 0x1e88e5, 0x3949ab, 0x8e24aa].forEach((cl, i) => rbw.add(new THREE.Mesh(new THREE.TorusGeometry(22 - i * .9, .45, 6, 64, Math.PI), new THREE.MeshBasicMaterial({ color: cl, transparent: true, opacity: .55 }))));
    const sunL = new THREE.DirectionalLight(0xfff3e0, 0); sunL.position.set(-10, 20, 30); scene.add(sunL);
    // 엘리베이터 칸 (W 밖: 플레이어와 함께 그대로 있음)
    const car = new THREE.Group(); scene.add(car); const cz0 = -9.6, cz1 = DN - .06, czm = (cz0 + cz1) / 2, cW = M(0xe0e7ea, { r: .55 });
    car.add(at(box(1.8, .04, cz1 - cz0, M(0x8d9ba3, { r: .6 })), 0, 0, czm)); car.add(plane(c, 1.8, 2.4, cW, 0, 1.2, cz0 + .01, 0)); car.add(plane(c, cz1 - cz0, 2.4, cW, -.9, 1.2, czm, Math.PI / 2)); car.add(plane(c, cz1 - cz0, 2.4, cW, .9, 1.2, czm, -Math.PI / 2));
    const cc = plane(c, 1.8, cz1 - cz0, M(0xffffff, { e: 0xffffff, ei: .6 }), 0, 2.4, czm, 0); cc.rotation.x = Math.PI / 2; car.add(cc);
    car.add(at(box(1.6, .04, .04, M(0xb0bec5, { r: .3, m: .2 })), 0, .9, cz0 + .06)); const cL = new THREE.PointLight(0xffffff, 3, 4, 1.4); cL.position.set(0, 2.1, czm); car.add(cL);
    const bp = screen(c, .24, .5, 96, 200, (g, w, h) => { g.fillStyle = '#cfd8dc'; g.fillRect(0, 0, w, h); for (let f = 1; f <= 7; f++) { const y = h - 20 - (f - 1) * 26; g.fillStyle = f === 1 ? '#ffab40' : '#eceff1'; g.beginPath(); g.arc(w / 2, y, 10, 0, 7); g.fill(); TXT(g, String(f), w / 2, y + 1, 14, '#37474f'); } }); bp.position.set(.88, 1.2, cz1 - .35); bp.rotation.y = -Math.PI / 2; car.add(bp);
    const indT = [1, 2, 3, 4, 5, 6, 7].map(f => ctex(128, 52, (g, w, h) => { g.fillStyle = '#212121'; g.fillRect(0, 0, w, h); TXT(g, `${f}층 ▼`, w / 2, h / 2, 34, '#ffab40'); }));
    const ind = new THREE.Mesh(new THREE.PlaneGeometry(.5, .2), new THREE.MeshBasicMaterial({ map: indT[6] })); ind.position.set(0, 2.25, cz1 - .03); ind.rotation.y = Math.PI; car.add(ind);
    const mkDoor = () => { const d = new THREE.Group(); const fM2 = M(0xb0bec5, { r: .35, m: .1 }); for (const s of [-1, 1]) d.add(at(box(.12, EH, .04, fM2), s * .39, EH / 2, 0)); d.add(at(box(.9, .32, .04, fM2), 0, .16, 0)); d.add(at(box(.9, .32, .04, fM2), 0, EH - .16, 0)); d.add(at(box(.66, EH - .64, .01, M(0xbbdefb, { t: true, op: .12, r: .1 })), 0, EH / 2, 0)); car.add(d); return d; };
    const dl = mkDoor(), dr = mkDoor(); dl.position.set(-.45, 0, cz1 + .02); dr.position.set(.45, 0, cz1 + .02);
    return { W, rainT, nu, xpanel, rdl, dl, dr, ind, indT, outInd, sunL, fam, balls };
  },
  objects: {
    nurse(a, sel) {
      if (a.flag('code')) return a.look('👩‍⚕️ 박하 선생님', `<div class="paper"><i>“엘리베이터 보호자 비밀번호 규칙이야. 잘 가, 702호 꼬마 탐정!”</i>${CODE_HTML}</div>`);
      if (sel === 'myxray' || sel === 'letter') {
        a.take(sel); a.setFlag(sel === 'myxray' ? 'gotx' : 'gotl');
        if (a.flag('gotx') && a.flag('gotl')) { a.setFlag('code'); a.done('nurse'); return a.look('🏥 퇴원 확인 쾅!', `<div class="paper">박하 선생님이 엑스레이 사진과 하람이 편지를 보고 활짝 웃어요.<br><i>“뼈도 반듯하게 붙었고, 하람이가 내일 수술을 받겠대! 우리 702호 꼬마 탐정 덕분이야. <b>퇴원 확인</b> 쾅!<br>엘리베이터는 어린이 혼자 못 타게 <b>보호자 비밀번호</b>가 걸려 있어. 엄마 아빠가 1층에서 기다리시니까 특별히 알려 줄게. 비밀번호는 내가 외우기 쉽게 <b>규칙</b>으로 적어 뒀어.”</i>${CODE_HTML}</div>`, 'code'); }
        return a.toast(sel === 'myxray' ? '박하 선생님: “와, 뼈가 반듯하게 붙었네! 그런데 하람이는 괜찮니? 하람이 일도 마무리하고 오렴.”' : '박하 선생님: “하람이가 수술을 받겠대? 고마워! 이제 네 팔 엑스레이 사진만 있으면 퇴원이야.”', 3000);
      }
      if (a.has('kongi') || a.has('kongi2')) return a.toast('박하 선생님: “어머, 콩이 찾았구나! 어서 하람이한테 가 보렴.”', 2200);
      a.look('👩‍⚕️ 박하 간호사 선생님', '<div class="paper"><i>“좋은 아침, 702호! 오늘 퇴원하는 날이지? 영상의학실에서 <b>팔 엑스레이</b>를 찍어 오면 퇴원 확인을 해 줄게.<br>하람이 토끼 콩이? 어제 엑스레이 찍으러 갈 때까지는 꼭 안고 있었는데… 하람이가 내일 수술을 무서워해서 걱정이야.<br>앗, 701호 아기가 열이 나서 가 봐야 해! 영상의학실 <b>출입 카드</b>는 <b>꼬마 간호사 체험 서랍</b>에 넣어 둘게. 놀이 코너 <b>용수철저울</b>을 보면 풀 수 있을 거야!”</i></div>', 'nurse');
    },
    drawer(a) {
      if (a.flag('drawer')) return a.toast('체험 서랍은 비었어요.');
      a.lock({ type: 'dial', title: '🧸 꼬마 간호사 체험 서랍', intro: '<div class="paper">“꼬마 간호사 문제! 놀이 코너 <b>용수철저울</b>에 매단 인형들의 무게는 몇 g일까요?”<br>첫째 칸: <b>🧸 곰 인형</b> · 둘째 칸: <b>👶 아기 인형</b><br><small>용수철은 무게가 똑같이 늘어날 때마다 길이도 똑같이 늘어나요.</small></div>', wheels: [WTS, WTS], answer: ['250 g', '400 g'],
        ok: '딸깍! 서랍이 열렸어요.', onSolve: () => { a.setFlag('drawer'); a.give('card', '영상의학실 문 옆 단말기에 대요.'); a.give('gauze', '깨끗한 소독 거즈예요.'); setTimeout(() => a.look('🧸 서랍 속', '<div class="paper">“꼬마 간호사 합격! 🎉” 쪽지와 함께 <b>영상의학실 출입 카드</b>와 깨끗한 <b>거즈</b>가 들어 있어요.<br><small>영상의학실은 바닥의 <b>노란 선</b>을 따라가요.</small></div>'), 1300); } });
    },
    spring(a) { a.done('spring'); a.look('⚖️ 용수철저울', `<div class="paper" style="text-align:center">${springSVG()}<br><small>추를 매달면 용수철이 늘어나요. 늘어난 길이를 보고 인형의 무게를 알 수 있어요.</small></div>`, 'spring'); },
    board(a) { a.done('board'); a.look('🖍️ 우리들의 그림 게시판', '<div class="paper"><b>🐰 하람(7살):</b> “내 친구 콩이! 귀에 <b>방울</b>이 달랑달랑. 콩이는 내가 지켜 줄 거야.”<br><b>🦕 준우:</b> “퇴원하면 공룡 박물관 갈 거야!”<br><b>👩 민서:</b> “우리 엄마 최고”<br><b>💪 702호 나:</b> “깁스 팔도 튼튼!”</div>', 'board'); },
    xdoor(a, sel) {
      if (a.flag('xdoor')) { a.toast('영상의학실로 들어가요.', 900); return setTimeout(() => a.goRoom(2), 400); }
      if (sel !== 'card') return a.toast(a.has('card') ? '💳 출입 카드를 골라 단말기에 대 봐요.' : '무거운 문이 잠겨 있어요. 문 옆 단말기에 출입 카드를 대야 열려요.', 2200);
      a.take('card'); a.setFlag('xdoor'); a.done('xdoor'); a.toast('삐빅! 스르르… 무거운 문이 옆으로 열려요.', 1700); setTimeout(() => a.goRoom(2), 1500);
    },
    wdoor(a) { a.done('wdoor'); a.toast('702호로 들어가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    elev(a) {
      if (a.flag('elev')) return;
      if (!a.flag('code')) return a.toast('엘리베이터에 「보호자 비밀번호」 자물쇠가 있어요. 어린이 혼자서는 못 타요. 박하 선생님께 퇴원 확인부터 받아요.', 2600);
      a.lock({ type: 'number', title: '🛗 엘리베이터 보호자 비밀번호', intro: `<div class="paper">박하 선생님 쪽지<br>${CODE_HTML}</div>`, placeholder: '1111 × 1111', max: 8, answer: '1234321',
        wrong: v => { const s = String(v).trim(); return s === '12321' ? '그건 111 × 111이에요. 한 줄 더 내려가요!' : s === '4444' ? '더하는 게 아니라 곱해요.' : s === '12344321' ? '가운데 숫자는 하나뿐이에요. 1부터 올라갔다가 다시 내려와요.' : s === '123321' ? '1111은 1이 네 개! 가운데까지 몇까지 올라갈까요?' : s === '1234' ? '올라갔다가 다시 내려와야 해요. 양쪽이 똑같은 모양이에요.' : null; },
        ok: '띵동! 엘리베이터 문이 열려요.', onSolve: () => { a.setFlag('elev'); a.setFlag('ride'); setTimeout(() => a.look('🛗 1층입니다!', '<div class="paper">스르르 문이 열리자 햇살이 가득한 <b>1층 로비</b>예요. 비가 그친 유리창 너머로 커다란 <b>무지개</b>가 떴어요! 🌈<br>“<b>퇴원 축하해!</b>” 엄마 아빠가 풍선을 흔들며 손을 흔들어요.</div>'), 11200); setTimeout(() => a.win(), 15000); } });
    },
    wheel(a) { a.toast('휠체어는 다리가 아픈 친구가 타는 거예요. 복도에서 장난치면 안 돼요! 🙅', 2200); },
    water(a) { a.toast('시원한 물 한 컵 꿀꺽! 🥤', 1500); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); r.rainT.offset.y -= dt * 1.6;
    r.nu.head.rotation.y = Math.sin(tt * .7) * .25; r.nu.arms[1].rotation.x = -.3 + Math.sin(tt * 1.3) * .1;
    if (a.flag('xdoor')) r.xpanel.position.x = Math.min(1.75, r.xpanel.position.x + dt * 1.6);
    r.rdl.material.emissiveIntensity = .15;
    if (a.flag('ride')) {
      r.re = (r.re || 0) + dt; const e = r.re;
      const op = e < 1.6 ? sm(e, .1, 1.0) : e < 10.0 ? 1 - sm(e, 1.8, 2.6) : sm(e, 10.0, 10.9);
      r.dl.position.x = -.45 - .9 * op; r.dr.position.x = .45 + .9 * op;
      if (e > 1.0 && a.S) { if (!r.tp) { r.tp = 1; a.S.x = 0; a.S.yaw = Math.PI; a.S.pitch = -.04; } a.S.x = clamp(a.S.x, -.45, .45); a.S.z = clamp(a.S.z, -8.9, -8.55); if (e < 1.1) a.S.z = -8.85; }
      const u = sm(e, 2.8, 9.6); r.W.position.y = -LY * u;
      const fl = clamp(7 - Math.round(-LY * u / FLR), 1, 7); if (fl !== r.fl) { r.fl = fl; r.ind.material.map = r.indT[fl - 1]; r.ind.material.needsUpdate = true; }
      r.sunL.intensity = 1.4 * sm(e, 9.6, 11.5);
      r.fam.forEach((p, i) => { p.arms[i ? 1 : 0].rotation.z = (i ? 1 : -1) * (2.5 + Math.sin(tt * 7 + i) * .35); });
      r.balls.forEach((b, i) => { b.position.y = 2.5 + Math.floor(i / 3) * .3 + Math.sin(tt * 2 + i) * .06; });
    }
  },
};

/* ---------- 방 3 : 어린이 영상의학실 (깜깜함, 펜라이트) ---------- */
const W2 = 3.4, D2 = 3.4, H2 = 3.4;
const gx = c => -2.1 + (c - 1) * .6, gz = r => -1.5 + (r - 1) * .6;
const room3 = {
  id: 'xray', name: '어린이 영상의학실', bounds: { type: 'rect', hw: W2 - .5, hd: D2 - .5 }, start: { x: -1.6, z: 1.1, yaw: -.94 }, backStart: { x: -1.6, z: 1.1, yaw: -.94 }, bg: 0x0b1020, exposure: 1.2,
  models: [],
  decoys: ['sign'],
  sparkY: { tech: 2.2, films: 1.6, viewbox: 2.5, rack: 2.4, console: 1.7, table: 1.4, xback: 2.6, sign: 2.0 },
  intro: '🩻 <b>어린이 영상의학실</b><br>사진을 찍는 방이라 불이 어둑어둑해요. 벽에 야광 별과 고래가 빛나요. 유리창 너머 조종실에서 방사선사 <b>해님 선생님</b>이 손을 흔들어요.',
  hints: ['어두우니 <b>펜라이트</b>를 골라 비춰요. <b>필름 서랍</b>에서 하람이 사진을 찾아 <b>뷰박스</b>에 걸고, <b>조종 화면</b>으로 촬영기를 옮겨요.', '필름에 찍힌 버클은 <b>두 변의 길이가 같고</b>, 한 각이 <b>120°(둔각)</b>예요. 이런 삼각형 버클이 달린 앞치마를 골라요. 촬영기는 오른쪽으로 4칸, 위로 2칸 밀어요.', '<b>🐳 고래 앞치마</b>(이등변삼각형이면서 둔각삼각형). 조종 화면: ➡️➡️➡️➡️⬆️⬆️. 그다음 촬영대를 눌러 팔 사진을 찍어요. 거즈 + 반창고 = 콩이 붕대.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    const wallM = M(0xffffff, { r: .9, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#1c2748'; g.fillRect(0, 0, w, h); g.fillStyle = '#243156'; g.fillRect(0, h * .66, w, h * .34); }, [2, 1]) });
    scene.add(plane(c, W2 * 2, H2, wallM, 0, H2 / 2, -D2, 0)); scene.add(plane(c, W2 * 2, H2, wallM, 0, H2 / 2, D2, Math.PI)); scene.add(plane(c, D2 * 2, H2, wallM, -W2, H2 / 2, 0, Math.PI / 2)); scene.add(plane(c, D2 * 2, H2, wallM, W2, H2 / 2, 0, -Math.PI / 2));
    const starT = ctex(512, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 70; i++) { const x = rnd(0, w), y = rnd(0, h * .62), s = rnd(2, 6); g.fillStyle = ['#fff59d', '#b2ebf2', '#f8bbd0'][i % 3]; g.beginPath(); for (let k = 0; k < 10; k++) { const an = k * Math.PI / 5 - Math.PI / 2, rr = k % 2 ? s * .45 : s; g.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } g.fill(); } });
    for (const [w, x, z, ry] of [[W2 * 2, 0, -D2 + .01, 0], [W2 * 2, 0, D2 - .01, Math.PI], [D2 * 2, -W2 + .01, 0, Math.PI / 2]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, H2), new THREE.MeshBasicMaterial({ map: starT, transparent: true, depthWrite: false, opacity: .85 })); p.position.set(x, H2 / 2, z); p.rotation.y = ry; scene.add(p); }
    const whale = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), new THREE.MeshBasicMaterial({ color: 0x8aa0c0, transparent: true, map: ctex(512, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#64b5f6'; g.beginPath(); g.ellipse(250, 140, 170, 80, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(400, 130); g.lineTo(490, 60); g.lineTo(470, 140); g.lineTo(495, 210); g.fill(); g.fillStyle = '#e3f2fd'; g.beginPath(); g.ellipse(230, 180, 120, 36, 0, 0, Math.PI); g.fill(); g.fillStyle = '#0d1b2a'; g.beginPath(); g.arc(150, 120, 12, 0, 7); g.fill(); g.strokeStyle = '#0d1b2a'; g.lineWidth = 5; g.beginPath(); g.arc(130, 150, 26, .2, 1.3); g.stroke(); g.strokeStyle = '#b3e5fc'; g.lineWidth = 6; for (const dx of [-20, 0, 20]) { g.beginPath(); g.moveTo(200, 60); g.quadraticCurveTo(200 + dx, 20, 200 + dx * 2, 10); g.stroke(); } g.fillStyle = 'rgba(179,229,252,.6)'; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(40 + i * 30, 40 + (i % 3) * 20, 6 + i % 3 * 3, 0, 7); g.fill(); } TXT(g, '무서워하지 마, 금방 끝나!', 256, 238, 30, '#fff59d'); }) }));
    whale.position.set(W2 - .02, 1.6, 1.0); whale.rotation.y = -Math.PI / 2; scene.add(whale);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(W2 * 2, D2 * 2), M(0xffffff, { r: .6, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#3a4560'; g.fillRect(0, 0, w, h); for (let i = 0; i < 200; i++) { g.fillStyle = 'rgba(200,210,230,.08)'; g.fillRect(rnd(0, w), rnd(0, h), 2, 2); } }, [3, 3]) })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const gm = new THREE.MeshBasicMaterial({ color: 0x2e8fa8, transparent: true, opacity: .55 });
    for (let i = 0; i <= 7; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.02, 3.6), gm); p.rotation.x = -Math.PI / 2; p.position.set(-2.4 + i * .6, .004, 0); scene.add(p); } for (let j = 0; j <= 6; j++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(4.2, .02), gm); p.rotation.x = -Math.PI / 2; p.position.set(-.3, .004, -1.8 + j * .6); scene.add(p); }
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(W2 * 2, D2 * 2), M(0x151d36, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H2; scene.add(ce);
    scene.add(new THREE.AmbientLight(0x3a4670, .7)); scene.add(new THREE.HemisphereLight(0x7080b0, 0x151525, .45));
    const dimL = new THREE.PointLight(0x8090d0, 3.2, 8, 1.3); dimL.position.set(-.5, H2 - .3, .5); scene.add(dimL);
    // 천장 레일과 촬영기
    const rlM = M(0x9aa6b8, { r: .4, m: .2 });
    for (const z of [-2.1, 2.1]) scene.add(at(box(5.6, .08, .1, rlM), 0, H2 - .06, z));
    const bridge = at(box(.18, .1, 4.3, rlM), -2.1, H2 - .16, 0); scene.add(bridge);
    const tube = new THREE.Group(); tube.position.set(gx(1), 0, gz(5)); scene.add(tube);
    tube.add(at(box(.3, .16, .3, M(0xcfd8dc, { r: .5 })), 0, H2 - .3, 0)); tube.add(at(cyl(.05, .05, 1.0, M(0xb0bec5, { r: .4 }), 10), 0, H2 - .85, 0));
    const head = new THREE.Group(); tube.add(head); head.add(at(box(.52, .26, .3, M(0xeceff1, { r: .45 })), 0, 2.08, 0)); head.add(at(box(.26, .18, .26, M(0x90a4ae, { r: .4 })), 0, 1.86, 0)); head.add(at(box(.18, .01, .18, M(0x000000, { e: 0xfff59d, ei: .6 })), 0, 1.765, 0));
    const tl = label(c, .4, .1, 'X-RAY', '#ff7043', '#ffffff', 36); tl.position.set(0, 2.1, .155); head.add(tl);
    const cross = new THREE.Group(); cross.visible = false; scene.add(cross); for (const [w, d] of [[.6, .03], [.03, .6]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: 0xfff176 })); p.rotation.x = -Math.PI / 2; p.position.set(gx(5), .935, gz(3)); cross.add(p); }
    // 촬영대
    const tb = new THREE.Group(); tb.position.set(gx(5), 0, gz(3)); scene.add(tb);
    tb.add(at(box(.55, .72, .45, M(0xcfd8dc, { r: .5 })), 0, .36, 0)); tb.add(at(box(2.0, .08, .76, M(0xfafafa, { r: .5 })), 0, .82, 0)); tb.add(at(box(1.9, .06, .66, M(0x64b5f6, { r: .8 })), 0, .89, 0)); tb.add(at(box(.36, .1, .3, M(0xffffff, { r: .9 })), -.75, .96, 0));
    for (const dx of [-.7, 0, .7]) col(gx(5) + dx, gz(3), .5);
    obj('table', tb, [gx(5), .75], '촬영대');
    // 조종실 (북동쪽, 납유리)
    const glM = M(0x80deea, { t: true, op: .22, r: .1 }), bwM = M(0x2a3a5c, { r: .8 });
    for (const [len, x, z, ry] of [[2.0, 2.4, -1.4, 0], [2.0, 1.4, -2.4, Math.PI / 2]]) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); g.add(at(box(len, 1.0, .08, bwM), 0, .5, 0)); g.add(at(box(len, 1.4, .02, glM), 0, 1.7, 0)); g.add(at(box(len, H2 - 2.4, .08, bwM), 0, (H2 + 2.4) / 2, 0)); g.add(at(box(len, .05, .1, M(0x90a4ae)), 0, 1.0, 0)); g.add(at(box(len, .05, .1, M(0x90a4ae)), 0, 2.4, 0)); }
    for (const x of [1.5, 1.95, 2.4, 2.85, 3.3]) col(x, -1.4, .25); for (const z of [-3.3, -2.85, -2.4, -1.95, -1.5]) col(1.4, z, .25);
    scene.add(at(box(1.6, .06, .6, M(0x455a64)), 2.6, .75, -3.05)); for (const [x, cl] of [[2.25, 0x4dd0e1], [2.9, 0x81c784]]) { scene.add(at(box(.5, .34, .04, M(0x263238)), x, 1.05, -3.2)); scene.add(at(box(.45, .28, .01, M(0x000000, { e: cl, ei: .8 })), x, 1.05, -3.17)); }
    const bL = new THREE.PointLight(0xbdf3ff, 4, 4.5, 1.4); bL.position.set(1.9, 2.2, -1.95); scene.add(bL);
    const tech = person(c, { sit: true, top: 0x3949ab, bot: 0x3949ab, hair: 0x5d4037, skin: 0xf6d2b0 }); tech.g.position.set(2.5, .45, -2.5); tech.g.lookAt(gx(5), .45, gz(3)); scene.add(tech.g);
    scene.add(at(box(.45, .45, .45, M(0x37474f)), 2.5, .22, -2.5));
    const ttag = label(c, .16, .06, '해님', '#ffffff', '#283593', 36); ttag.position.set(.08, .55, .2); tech.g.add(ttag);
    obj('tech', tech.g, [2.0, -.65], '방사선사 해님 선생님');
    const sg = new THREE.Group(); faceTo(sg, 1.35, -2.4, 0, -2.4); scene.add(sg); const sgl = label(c, .6, .3, '납유리 · 엑스레이를 막아요', '#fdd835', '#212121', 26); sgl.position.set(0, 1.25, 0); sg.add(sgl);
    obj('sign', sg, [.8, -2.3], '조종실 유리');
    // 어린이 조종 화면
    const scrDraw = (done) => (g, w, h) => { g.fillStyle = '#0b2a3a'; g.fillRect(0, 0, w, h); const cw = 34, ox = 9, oy = 14; g.strokeStyle = 'rgba(77,208,225,.6)'; g.lineWidth = 1.5; for (let i = 0; i <= 7; i++) { g.beginPath(); g.moveTo(ox + i * cw, oy); g.lineTo(ox + i * cw, oy + cw * 6); g.stroke(); } for (let j = 0; j <= 6; j++) { g.beginPath(); g.moveTo(ox, oy + j * cw); g.lineTo(ox + cw * 7, oy + j * cw); g.stroke(); } g.fillStyle = 'rgba(30,136,229,.55)'; g.fillRect(ox + 2.83 * cw, oy + 1.88 * cw, 3.34 * cw, 1.25 * cw); g.strokeStyle = '#ffeb3b'; g.lineWidth = 4; const tx = ox + 4.5 * cw, ty = oy + 2.5 * cw; g.beginPath(); g.moveTo(tx - 11, ty); g.lineTo(tx + 11, ty); g.moveTo(tx, ty - 11); g.lineTo(tx, ty + 11); g.stroke(); const [cx, cy] = done ? [tx, ty] : [ox + .5 * cw, oy + 4.5 * cw]; g.fillStyle = '#ff7043'; g.beginPath(); g.arc(cx, cy, 12, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy, 5, 0, 7); g.fill(); if (done) TXT(g, '딱 맞았어요!', w / 2, h - 12, 16, '#a5d6a7'); };
    const scrT1 = ctex(256, 230, scrDraw(false)), scrT2 = ctex(256, 230, scrDraw(true));
    const con = new THREE.Group(); faceTo(con, -.2, -2.75, -.2, 0); scene.add(con);
    con.add(at(box(.5, .9, .4, M(0xffb74d, { r: .6 })), 0, .45, 0)); const pan = new THREE.Group(); pan.position.set(0, 1.0, .05); pan.rotation.x = -.6; con.add(pan); pan.add(at(box(.62, .5, .06, M(0xff8a65, { r: .6 })), 0, 0, 0));
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.42, .38), new THREE.MeshBasicMaterial({ map: scrT1 })); scr.position.set(-.04, 0, .032); pan.add(scr);
    for (const [x, y] of [[.25, .1], [.25, -.1]]) pan.add(at(cyl(.035, .035, .03, M(0x42a5f5, { e: 0x42a5f5, ei: .3 }), 12), x, y, .04)); pan.children.slice(-2).forEach(b => { b.rotation.x = Math.PI / 2; });
    const cl = label(c, .5, .1, '어린이 조종 화면', '#ffffff', '#e65100', 30); cl.position.set(0, .82, .205); con.add(cl);
    col(-.2, -2.75, .35); obj('console', con, [-.2, -1.75], '어린이 조종 화면');
    // 앞치마 걸이 (북쪽 벽)
    const rk = new THREE.Group(); faceTo(rk, -1.85, -2.95, -1.85, 0); scene.add(rk);
    rk.add(at(box(2.3, .06, .06, M(0x90a4ae, { r: .4 })), 0, 2.0, -.4)); const rkl = label(c, .9, .16, '어린이 납 앞치마', '#ffffff', '#1565c0', 30); rkl.position.set(0, 2.22, -.43); rk.add(rkl);
    let ear = null; APRONS.forEach(([k, n, cl], i) => { const x = -.9 + i * .36; const ap = new THREE.Group(); ap.position.set(x, 0, -.36); rk.add(ap); ap.add(at(cyl(.012, .012, .1, M(0x90a4ae), 6), 0, 1.95, 0)); ap.add(at(box(.32, .56, .025, M(cl, { r: .85 })), 0, 1.62, 0));
      const face = screen(c, .16, .16, 64, 64, (g, w, h) => { g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); g.font = '40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n.split(' ')[0], 32, 35); }, { transparent: true }); face.position.set(0, 1.76, .015); ap.add(face);
      const sh = new THREE.Shape(); triPts(k).forEach(([px, py], j) => { const X = (px - 40) * .0012, Y = (32 - py) * .0012; j ? sh.lineTo(X, Y) : sh.moveTo(X, Y); }); const bk = new THREE.Mesh(new THREE.ShapeGeometry(sh), M(0xe0e0e0, { r: .3, m: .4 })); bk.position.set(0, 1.55, .016); ap.add(bk);
      const pk = at(box(.2, .12, .03, M(cl, { r: .8 })), 0, 1.44, .02); ap.add(pk); if (k === 'whale') { pk.scale.z = 2.4; ear = new THREE.Group(); ear.position.set(.05, 1.52, .04); ap.add(ear); const e1 = at(sph(.02, M(0xffffff, { r: .9, e: 0xffffff, ei: 0 }), 8), 0, 0, 0); e1.scale.set(1, 2.6, .6); ear.add(e1); } });
    obj('rack', rk, [-1.85, -2.0], '앞치마 걸이');
    // 필름 서랍장 (남서쪽 구석)
    const fc = new THREE.Group(); faceTo(fc, -2.45, 2.4, 0, 2.4); scene.add(fc);
    fc.add(at(box(.55, 1.1, .45, M(0x78909c, { r: .5 })), 0, .55, -.4)); const fdr = new THREE.Group(); fc.add(fdr); for (let i = 0; i < 3; i++) { const d = at(box(.5, .3, .02, M(0x90a4ae, { r: .45 })), 0, .25 + i * .34, -.17); (i === 2 ? fdr : fc).add(d); fc.add(at(box(.14, .04, .03, M(0xeceff1)), 0, .3 + i * .34, -.15)); }
    const fglint = at(sph(.03, M(0xffffff, { e: 0xfff59d, ei: 0 }), 8), .15, .98, -.14); fc.add(fglint);
    obj('films', fc, [-1.7, 2.4], '필름 서랍');
    // 뷰박스 (남쪽 벽)
    const vb = new THREE.Group(); faceTo(vb, .9, 2.5, .9, 0); scene.add(vb);
    vb.add(at(box(1.8, 1.08, .06, M(0x546e7a, { r: .5 })), 0, 1.6, -.86));
    const offT = ctex(64, 64, (g, w, h) => { g.fillStyle = '#2a2f36'; g.fillRect(0, 0, w, h); });
    const filmT = ctex(256, 300, (g, w, h) => { g.fillStyle = '#10141a'; g.fillRect(0, 0, w, h); g.fillStyle = '#5b6672'; g.fillRect(118, 20, 20, 260); g.strokeStyle = '#7d8996'; g.lineWidth = 6; for (let i = 0; i < 7; i++) { const y = 50 + i * 28; g.beginPath(); g.moveTo(122, y); g.bezierCurveTo(80, y - 6, 40, y + 16, 36, y + 44); g.stroke(); g.beginPath(); g.moveTo(134, y); g.bezierCurveTo(176, y - 6, 216, y + 16, 220, y + 44); g.stroke(); } g.fillStyle = 'rgba(154,165,177,.25)'; g.beginPath(); g.ellipse(92, 140, 34, 42, 0, 0, 7); g.fill(); g.fillStyle = '#f5f5f5'; g.beginPath(); g.arc(92, 130, 9, 0, 7); g.fill(); g.beginPath(); g.moveTo(182, 215); g.lineTo(140, 238); g.lineTo(224, 238); g.fill(); });
    const armT = ctex(256, 300, (g, w, h) => { g.fillStyle = '#10141a'; g.fillRect(0, 0, w, h); g.fillStyle = '#dfe4ea'; g.fillRect(100, 30, 18, 230); g.fillRect(136, 30, 20, 230); g.fillStyle = 'rgba(245,245,245,.6)'; g.beginPath(); g.arc(146, 150, 14, 0, 7); g.fill(); for (let i = 0; i < 5; i++) g.fillRect(96 + i * 14, 266, 9, 26); TXT(g, '나', 40, 30, 24, '#fff'); });
    const pM1 = new THREE.MeshBasicMaterial({ map: offT }), pM2 = new THREE.MeshBasicMaterial({ map: offT });
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(.74, .9), pM1); p1.position.set(-.42, 1.6, -.825); vb.add(p1); const p2 = new THREE.Mesh(new THREE.PlaneGeometry(.74, .9), pM2); p2.position.set(.42, 1.6, -.825); vb.add(p2);
    const vbL = new THREE.PointLight(0xdfefff, 0, 4, 1.4); vbL.position.set(.9, 1.6, 2.6); scene.add(vbL);
    const vbl = label(c, .6, .12, '뷰박스', '#ffffff', '#37474f', 30); vbl.position.set(0, 2.25, -.82); vb.add(vbl);
    obj('viewbox', vb, [.9, 2.0], '뷰박스');
    // 문 (복도로) + 촬영 중 표시등
    const xb = new THREE.Group(); faceTo(xb, -2.9, 0, 0, 0); scene.add(xb);
    xb.add(at(box(1.6, 2.3, .06, M(0x90a4ae, { r: .45 })), 0, 1.15, -.47)); xb.add(at(box(.04, .4, .05, M(0xeceff1)), .6, 1.1, -.42));
    const lamp = at(box(.5, .16, .06, M(0x5d1010, { e: 0xff1744, ei: .25 })), 0, 2.6, -.47); xb.add(lamp); const ll = label(c, .44, .1, '촬영 중', '#5d1010', '#ff8a80', 30); ll.position.set(0, 2.6, -.435); xb.add(ll);
    obj('xback', xb, [-2.4, 0], '복도로 나가는 문');
    const flash = new THREE.PointLight(0xffffff, 0, 8, 1.2); flash.position.set(gx(5), 2.0, gz(3)); scene.add(flash);
    return { tube, bridge, head, cross, scr, scrT1, scrT2, ear, fdr, fglint, pM1, pM2, filmT, armT, vbL, flash, lamp };
  },
  objects: {
    tech(a) { a.done('tech'); a.look('🧑‍⚕️ 방사선사 해님 선생님', '<div class="paper">유리창 너머 조종실에서 해님 선생님이 마이크로 말해요.<br><i>“어서 와, 702호! 오늘 팔 사진 찍는 날이지? 그런데 촬영기가 엉뚱한 곳에 가 있네. 앞에 있는 <b>어린이 조종 화면</b>으로 촬영기를 <b>촬영대 위</b>로 옮겨 줄래? 그다음 촬영대에 팔을 올리면 내가 찰칵!”</i><br><i>“하람이 토끼? 어제 하람이가 토끼를 꼭 안고 찍는 바람에 <b>방울</b>이랑 <b>앞치마 버클</b>까지 찍혀서 다시 찍었어. 다시 찍을 땐 토끼를 <b>앞치마 걸이</b> 쪽에 잠깐 내려놓았는데… 그 뒤로는 못 봤네. 어제 사진은 구석 <b>필름 서랍</b>에 있어.”</i></div>', 'tech'); },
    films(a, sel) {
      if (a.flag('films')) return a.toast('필름 서랍은 이미 열었어요.');
      if (sel !== 'torch') return a.toast(a.has('torch') ? '구석이 깜깜해서 서랍 이름표가 안 보여요. 🔦 펜라이트를 골라 비춰요.' : '구석이 깜깜해서 서랍 이름표가 하나도 안 보여요.', 2300);
      a.setFlag('films'); a.give('film', '어제 찍은 하람이 사진이에요. 뷰박스에 걸어 봐요.');
      a.look('🔦 필름 서랍', '<div class="paper">펜라이트로 비추니 서랍마다 이름표가 보여요. <b>‘12월 14일 · 702호 하람 · 다시 찍음’</b> 서랍에서 <b>엑스레이 필름</b>을 꺼냈어요.<br><small>필름은 뒤에서 빛을 비춰야 잘 보여요. 벽의 <b>뷰박스</b>에 걸어 봐요.</small></div>');
    },
    viewbox(a, sel) {
      if (sel === 'film') { a.take('film'); a.setFlag('viewbox'); a.done('viewbox'); }
      if (a.flag('viewbox')) return a.look('🩻 뷰박스', `<div class="paper" style="text-align:center"><b>어제 하람이 사진</b><br>${filmSVG()}<br><small>해님 선생님 메모: <i>“토끼 인형의 <b>방울</b>이 찍힘. 앞치마 <b>버클</b>(세모 쇠붙이)도 찍혀서 다시 찍음.”</i> 주황색 표시는 길이가 같은 변이에요.</small>${a.flag('shot') ? `<hr><b>오늘 내 팔 사진</b><br>${armSVG()}` : ''}</div>`, 'film');
      return a.toast(a.has('film') ? '🎞️ 필름을 골라 뷰박스에 걸어 봐요.' : '뒤에서 빛이 나오는 판이에요. 엑스레이 필름을 걸면 잘 보여요.', 2200);
    },
    rack(a, sel) {
      if (a.flag('rack')) return a.toast('앞치마 걸이에는 이제 앞치마만 걸려 있어요.');
      if (sel !== 'torch' && !a.flag('litr')) return a.toast(a.has('torch') ? '앞치마 걸이 쪽이 깜깜해요. 🔦 펜라이트를 골라 비춰 봐요.' : '앞치마 걸이 쪽이 깜깜해서 잘 안 보여요.', 2300);
      a.setFlag('litr');
      a.lock({ type: 'pick', title: '🦺 어린이 납 앞치마', intro: '<div class="paper">펜라이트로 비추니 동물 무늬 <b>납 앞치마</b> 여섯 벌이 걸려 있어요. 앞치마마다 <b>세모 버클</b> 모양이 달라요. 어제 하람이가 입은 앞치마를 골라 주머니를 열어 봐요!<br><small>필름에 찍힌 버클과 <b>같은 종류의 삼각형</b>을 골라요. 주황색 표시는 길이가 같은 변, ㄴ 표시는 직각이에요.</small></div>', items: APRONS.map(([k, n]) => ({ k, n: `${n} 앞치마`, svg: triSVG(k, 64) })), need: ['whale'],
        ok: '찾았다! 주머니가 불룩해요.', onSolve: () => { a.setFlag('rack'); a.give('kongi', '한쪽 귀가 찢어져 솜이 삐져나왔어요.'); setTimeout(() => a.look('🐰 콩이를 찾았어요!', '<div class="paper"><b>고래 앞치마</b> 주머니 속에 하얀 토끼 <b>콩이</b>가 웅크리고 있어요! 그런데 한쪽 귀가 쭉 찢어져 솜이 삐져나왔어요. 😢<br>주머니 안에 삐뚤빼뚤한 크레파스 쪽지도 있어요.<br><i>“콩이야, 여기 꼭꼭 숨어 있어. 아무도 못 찾으면 너도 나도 수술 안 해도 돼. — 하람”</i><br>콩이를 숨긴 건 바로 <b>하람이</b>였어요! 내일 수술이 너무 무서웠던 거예요.<br><small>찢어진 귀를 치료해 줄 수 있을까요? 거즈와 반창고가 있다면…</small></div>', 'kongi'), 1300); } });
    },
    console(a) {
      if (a.flag('console')) return a.toast('촬영기가 촬영대 위에 딱 맞춰졌어요.');
      a.lock({ type: 'dir', title: '🕹️ 어린이 조종 화면', intro: `<div class="paper" style="text-align:center">화면에 촬영실 바닥이 모눈으로 나와요. 주황색 <b>촬영기</b>를 밀어서 노란 <b>✚ 촬영대 가운데</b>에 맞춰요.<br>${gridSVG()}<br><small>화살표를 한 번 누를 때마다 한 칸씩 밀려요. 먼저 <b>⬅️➡️ 방향</b>으로 다 민 다음, <b>⬆️⬇️ 방향</b>으로 밀어요.</small></div>`, answer: ['right', 'right', 'right', 'right', 'up', 'up'],
        ok: '위잉~ 촬영기가 움직여요!', onSolve: () => { a.setFlag('console'); } });
    },
    table(a) {
      if (a.flag('shot')) return a.toast('팔 사진은 다 찍었어요. 뷰박스에서 볼 수 있어요.');
      if (!a.flag('console')) return a.toast('촬영대예요. 그런데 촬영기가 엉뚱한 곳에 있어요. 조종 화면으로 먼저 옮겨요.', 2300);
      a.setFlag('shot'); a.done('table'); a.toast('팔을 촬영대에 올려요. “움직이지 마~ 하나, 둘, 셋, 찰칵!” 📸', 2200);
      setTimeout(() => { a.give('myxray', '뼈가 반듯하게 잘 붙었어요! 박하 선생님께 보여 드려요.'); a.look('🦴 내 팔 사진', `<div class="paper" style="text-align:center">${armSVG()}<br>해님 선생님: <i>“와, 부러졌던 뼈가 <b>반듯하게 쏙</b> 붙었네! 이 사진을 간호사실 박하 선생님께 보여 드리렴.”</i></div>`, 'myxray'); }, 1800);
    },
    xback(a) { a.toast('복도로 나가요.', 900); setTimeout(() => a.goRoom(1), 400); },
    sign(a) { a.toast('조종실 유리에는 납이 들어 있어서 엑스레이를 막아 줘요. 그래서 선생님이 안전하게 사진을 찍을 수 있어요.', 2800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!a.flag('done:xback')) a.done('xback'); const lit = a.sel === 'torch';
    if (a.flag('console')) { r.ct = (r.ct || 0) + dt; const ux = sm(r.ct, .2, 2.4), uz = sm(r.ct, 2.5, 3.6), ud = sm(r.ct, 3.7, 4.4); const x = gx(1) + (gx(5) - gx(1)) * ux, z = gz(5) + (gz(3) - gz(5)) * uz; r.tube.position.set(x, 0, z); r.bridge.position.x = x; r.head.position.y = -.4 * ud; r.cross.visible = ud > .95; if (r.scr.material.map !== r.scrT2 && ud > .95) { r.scr.material.map = r.scrT2; r.scr.material.needsUpdate = true; } }
    if (a.flag('shot')) { r.st = (r.st || 0) + dt; r.flash.intensity = r.st > 1.0 && r.st < 1.25 ? 60 : 0; r.lamp.material.emissiveIntensity = r.st < 1.8 ? 1.2 : .25; } else r.lamp.material.emissiveIntensity = .25;
    const v1 = a.flag('viewbox'), v2 = a.flag('shot') && r.st > 1.8;
    if (v1 && r.pM1.map !== r.filmT) { r.pM1.map = r.filmT; r.pM1.needsUpdate = true; } if (v2 && r.pM2.map !== r.armT) { r.pM2.map = r.armT; r.pM2.needsUpdate = true; }
    r.vbL.intensity = (v1 ? 1.8 : 0) + (v2 ? 1.8 : 0);
    if (r.ear) { r.ear.visible = !a.flag('rack'); r.ear.children[0].material.emissiveIntensity = lit ? .6 + Math.sin(tt * 6) * .3 : 0; }
    r.fglint.material.emissiveIntensity = a.flag('films') ? 0 : lit ? 1.4 + Math.sin(tt * 7) * .5 : 0; if (a.flag('films')) r.fdr.position.z = Math.min(.3, r.fdr.position.z + dt);
  },
};

export default {
  id: 'g4-hospital-3d', title: '어린이 병원과 사라진 토끼 콩이', emoji: '🏥', subtitle: '4학년 · 수학 · 과학', grade: 4, homeUrl: '../../', sparkles: true,
  theme: { gold: '#4dd0c8', night: '#0d2b2e', panel: 'rgba(13,52,56,.92)', box1: '#26a69a', box2: '#00796b', line: 'rgba(77,208,200,.45)' },
  story: '<p>나는 4학년. 놀이터에서 팔이 부러져 어린이 병원 7층 <b>702호</b>에 입원했어요. 오늘은 드디어 <b>퇴원하는 날</b>! 팔 엑스레이를 찍어 뼈가 잘 붙었는지 확인하고, 1층 로비에서 기다리는 엄마 아빠에게 가면 돼요.</p><p>그런데 커튼 너머 옆 침대에서 일곱 살 <b>하람이</b>가 훌쩍여요. 단짝 토끼 인형 <b>콩이</b>가 사라졌대요. <i>“콩이 없으면 나 내일 수술 안 받을 거야!”</i></p><p>병실과 복도, 깜깜한 엑스레이실을 오가며 콩이를 찾고 무사히 퇴원해요. 물건은 소지품에서 <b>골라서</b> 쓰고, 두 물건을 <b>합칠</b> 수도 있어요. 막히면 💡 힌트!</p>',
  winText: '<p>엘리베이터 문이 열리자 햇살이 가득한 1층 로비! 비가 그친 유리창 너머로 커다란 <b>무지개</b>가 떴어요. 🌈 엄마 아빠가 “퇴원 축하해!” 하며 꼭 안아 줘요.</p><p>그때 엄마 휴대폰에 사진 한 장이 와요. 7층 창가에서 하람이가 붕대 감은 콩이를 번쩍 들고 웃고 있어요. <i>“짝꿍, 고마워! 나랑 콩이, 내일 용감하게 수술 받을게!”</i> 🐰💪</p>',
  titles: ['🏆 어린이 병원 최고 명탐정', '🩺 꼬마 간호사', '🐰 콩이 지킴이', '🌈 용기 짝꿍'],
  items: {
    torch: { n: '펜라이트', e: '🔦', d: '의사 선생님이 주신 작은 손전등. 골라 쓰면 앞을 비춰요.' },
    tape: { n: '반창고', e: '🩹', d: '귀여운 그림이 있는 반창고 한 줄.' },
    card: { n: '영상의학실 출입 카드', e: '💳', d: '영상의학실 문 옆 단말기에 대면 열려요.' },
    gauze: { n: '거즈', e: '🧻', d: '깨끗한 소독 거즈 한 장.' },
    bandage: { n: '콩이 붕대', e: '🎀', d: '거즈에 반창고를 붙여 만든 작은 붕대.' },
    film: { n: '하람이 엑스레이 필름', e: '🎞️', d: '어제 찍은 하람이 사진. 뷰박스에 걸면 잘 보여요.' },
    kongi: { n: '토끼 콩이', e: '🐰', d: '한쪽 귀가 찢어져 솜이 삐져나왔어요. 치료가 필요해요.' },
    kongi2: { n: '치료한 콩이', e: '🐇', d: '귀에 붕대를 감았어요. 하람이에게 돌려줘요!' },
    myxray: { n: '내 팔 엑스레이 사진', e: '🦴', d: '뼈가 반듯하게 잘 붙었어요!' },
    letter: { n: '하람이 편지', e: '💌', d: '박하 선생님께 보내는 하람이의 크레파스 편지.' },
  },
  combos: [['gauze', 'tape', 'bandage', '거즈를 작게 접고 반창고를 붙여 <b>콩이 붕대</b>를 만들었어요!'], ['kongi', 'bandage', 'kongi2', '콩이의 찢어진 귀를 붕대로 살살 감았어요. “치료 끝!” 이제 <b>치료한 콩이</b>예요.']],
  rooms: [room1, room2, room3],
};
