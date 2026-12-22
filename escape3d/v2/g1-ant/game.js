/* 1학년 「개미만큼 작아진 날」 — 방 2개 (개미 마을 ↔ 거인 정원을 자유롭게 오가요)
   둥근 지하 개미 마을(여왕 방·곳간·알 방이 둘레에) → 지렛대 잎으로 돌멩이를 굴리고 띠띠 등에 타고 굴을 올라가요
   → 풀이 숲처럼 큰 거인 정원 → 꿀벌 붕붕이를 타고 해바라기 꼭대기 ‘쑥쑥 꿀’ → 다시 쑥쑥 커지며 탈출
   반전: 쿵쿵 괴물 = 나를 찾는 할머니(‘우리 강아지’ = 나)
   교과: 수학(9까지의 수: 몇째·앞과 뒤 / 여러 가지 모양: 상자·둥근기둥·공 모양 / 비교하기: 무게(시소)·들이(부어 보기))
         국어(소리를 흉내 내는 말: 쿵쿵·쏴아아·사각사각)  통합(탐험, 가족) */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const redraw = (tex, draw) => { const cv = tex && tex.image; if (!cv || !cv.getContext) return; draw(cv.getContext('2d'), cv.width, cv.height); tex.needsUpdate = true; };
/* ---------- 공통 도우미 ---------- */
function rod(c, a, b, r, m, seg = 7, r2) { const { THREE } = c; const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const d = B.clone().sub(A); const L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r, r, L, seg), m); me.position.copy(A).add(B).multiplyScalar(.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return me; }
const glowTex = (c, rgb = '255,240,180') => c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(.35, `rgba(${rgb},.55)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
function soilTex(c, rep, base = [150, 100, 62], peb = 60) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const v = (Math.random() - .5) * 46; g.fillStyle = `rgba(${base.map(x => Math.max(0, Math.min(255, x + v | 0)))},.55)`; g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 3, 2 + Math.random() * 3); }
    for (let i = 0; i < peb; i++) { const x = Math.random() * w, y = Math.random() * h, r = 2 + Math.random() * 6, v = (Math.random() - .3) * 60; g.fillStyle = `rgb(${base.map(q => Math.max(0, Math.min(255, q + 30 + v | 0)))})`; g.beginPath(); g.ellipse(x, y, r, r * .7, Math.random() * 3, 0, 7); g.fill(); g.fillStyle = 'rgba(40,20,5,.25)'; g.beginPath(); g.ellipse(x + 1, y + r * .5, r, r * .3, 0, 0, 7); g.fill(); }
  }, rep);
}
/* 개미 (앞 = +z). o: s 크기, col 몸 색, long 배 길이, cap 모자 색, scarf 목도리 색, crown, crumb 물고 있는 부스러기 */
function ant(c, o = {}) {
  const { THREE, M, sph, cyl, at } = c;
  const g = new THREE.Group(); const body = new THREE.Group(); body.scale.setScalar(o.s || 1); g.add(body);
  const bm = M(o.col ?? 0x8a3a1c, { r: .35 }), dm = M(o.dark ?? 0x4a1c0c, { r: .45 });
  const L = o.long || 1;
  const ab = sph(.4, bm, 20); ab.scale.set(1, .85, 1.2 * L); ab.position.set(0, .62, -.62 - (L - 1) * .32); ab.rotation.x = .18; body.add(ab); const am = c.MD && c.MD('ant'), vm = am ? bm.clone() : null, ag = k => c.byName(am, k).geometry; if (am) { vm.vertexColors = true; ab.geometry = ag('abd'); ab.material = vm; ab.scale.set(1.12, 1.12, 1.05 * L); ab.rotation.x = 0; }
  if (!am) for (let i = 0; i < 2; i++) { const bd = new THREE.Mesh(new THREE.TorusGeometry(.3 - i * .04, .025, 6, 20), dm); bd.position.set(0, .6 + i * .02, -.5 - i * .22 - (L - 1) * .32); bd.scale.set(1, .85, 1); body.add(bd); }
  const pet = sph(.1, dm, 10); pet.position.set(0, .54, -.22); body.add(pet);
  const th = sph(.2, bm, 16); th.scale.set(.85, .85, 1.45); th.position.set(0, .58, .06); th.rotation.x = -.3; body.add(th); if (am) { th.geometry = ag('thx'); th.material = vm; th.scale.setScalar(1.1); th.rotation.x = 0; }
  const head = new THREE.Group(); head.position.set(0, .82, .42); body.add(head);
  const hs = sph(.32, bm, 20); hs.scale.set(1, .95, .92); head.add(hs); if (am) { hs.geometry = ag('headN'); hs.material = vm; hs.scale.setScalar(1); }
  const white = M(0xffffff, { r: .25 }), black = M(0x111111, { r: .2 });
  for (const k of [-1, 1]) { head.add(at(sph(.105, white, 14), k * .13, .07, .19)); head.add(at(sph(.062, black, 10), k * .13, .07, .275)); head.add(at(sph(.022, M(0xffffff, { e: 0xffffff, ei: .7 }), 6), k * .13 + .028, .1, .32)); head.add(at(sph(.045, M(0xff8a80, { r: .9 }), 8), k * .19, -.08, .19)); }
  const smile = new THREE.Mesh(new THREE.TorusGeometry(.065, .014, 6, 12, Math.PI), M(0x3a0f05)); smile.position.set(0, -.1, .255); smile.rotation.z = Math.PI; head.add(smile);
  for (const k of [-1, 1]) { const md = rod(c, [k * .08, -.16, .2], [k * .03, -.2, .33], .026, dm, 6, .012); head.add(md); }
  const antn = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .1, .2, .14); head.add(p); p.add(rod(c, [0, 0, 0], [k * .07, .3, .02], .022, dm)); p.add(rod(c, [k * .07, .3, .02], [k * .2, .42, .3], .019, dm)); p.add(at(sph(.042, dm, 8), k * .2, .42, .3)); return p; });
  const legs = []; for (let i = 0; i < 3; i++) for (const k of [-1, 1]) { const z0 = .16 - i * .11; const p = new THREE.Group(); p.position.set(k * .11, .5, z0); body.add(p); const zf = (1 - i) * .3; p.add(rod(c, [0, 0, 0], [k * .27, .06, zf * .45], .05, dm)); p.add(at(sph(.055, dm, 8), k * .27, .06, zf * .45)); p.add(rod(c, [k * .27, .06, zf * .45], [k * .4, -.49, zf], .045, dm, 6, .028)); p.add(at(sph(.04, dm, 6), k * .4, -.49, zf)); legs.push(p); }
  if (o.cap) { const cm = M(o.cap, { r: .6 }); const cp = new THREE.Mesh(new THREE.SphereGeometry(.3, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), cm); cp.position.set(0, .06, -.02); cp.rotation.x = -.2; head.add(cp); const br = cyl(.2, .2, .03, cm, 18); br.scale.z = .7; br.position.set(0, .1, .24); br.rotation.x = .25; head.add(br); head.add(at(sph(.05, M(0xffffff, { r: .6 }), 8), 0, .36, -.05)); }
  if (o.scarf) { const sf = M(o.scarf, { r: .8 }); const ring = new THREE.Mesh(new THREE.TorusGeometry(.17, .065, 8, 18), sf); ring.position.set(0, .66, .3); ring.rotation.x = Math.PI / 2 - .5; body.add(ring); const tail = at(box2(c, .1, .28, .04, sf), .12, .55, .42); tail.rotation.z = .4; body.add(tail); }
  if (o.crown) { const gm = M(0xffc107, { r: .3, m: .6, e: 0x6d4c00, ei: .35 }); const cr = new THREE.Group(); cr.position.set(0, .27, -.02); head.add(cr); cr.add(cyl(.17, .15, .1, gm, 20)); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const sp = cyl(.0, .04, .12, gm, 6); sp.position.set(Math.sin(a) * .16, .1, Math.cos(a) * .16); cr.add(sp); cr.add(at(sph(.025, M([0xe53935, 0x42a5f5, 0x66bb6a][i % 3], { r: .2, e: [0x7f0000, 0x0d47a1, 0x1b5e20][i % 3], ei: .4 }), 6), Math.sin(a) * .16, .17, Math.cos(a) * .16)); } }
  let crumb = null; if (o.crumb) { crumb = at(c.box(.2, .16, .18, M(o.crumb, { r: .9 })), 0, .62, .82); crumb.rotation.set(.3, .5, .2); body.add(crumb); }
  return { g, body, head, legs, antn, crumb };
}
const box2 = (c, w, h, d, m) => c.box(w, h, d, m);
function antWalk(A, t, amp = .35) { A.legs.forEach((p, i) => { const ph = ((i % 2) ^ (Math.floor(i / 2) % 2)) ? 0 : Math.PI; p.rotation.x = Math.sin(t * 11 + ph) * amp; p.rotation.z = Math.cos(t * 11 + ph) * amp * .3; }); A.body.position.y = Math.abs(Math.sin(t * 11)) * .025; }
function antIdle(A, t, k = 0) { A.antn.forEach((p, i) => { p.rotation.x = Math.sin(t * 2.2 + k + i) * .2; p.rotation.z = Math.sin(t * 1.7 + k * 2 + i * 1.3) * .15; }); A.head.rotation.y = Math.sin(t * .8 + k) * .12; }
/* 그림(SVG) 도우미 */
const antSVG = (x, y, s = 1, cap = null, flip = false) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><g stroke="#4a1c0c" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M-6 4 l-6 10 M0 5 l0 11 M6 4 l7 10 M-6 -2 l-8 -6 M6 -2 l8 -6"/><path d="M-16 -6 q-4 -12 -12 -14 M-16 -6 q-2 -12 2 -18"/></g><ellipse cx="14" cy="0" rx="13" ry="10" fill="#a0461f"/><ellipse cx="0" cy="1" rx="8" ry="6.5" fill="#a0461f"/><circle cx="-15" cy="-3" r="9" fill="#a0461f"/><circle cx="-18" cy="-5" r="3" fill="#fff"/><circle cx="-19" cy="-5" r="1.6" fill="#111"/>${cap ? `<path d="M-24 -9 q9 -12 18 0 z" fill="${cap}"/><rect x="-28" y="-10" width="9" height="3" rx="1.5" fill="${cap}"/>` : ''}</g>`;
function cup(c, rt, rb, h, m, seg = 24) { const { THREE } = c; const g = new THREE.Group(); const mm = m.clone(); mm.side = THREE.DoubleSide; g.add(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, true), mm)); const bt = new THREE.Mesh(new THREE.CircleGeometry(rb, seg), m); bt.rotation.x = -Math.PI / 2; bt.position.y = -h / 2 + .005; g.add(bt); return g; }
/* ================= 방 1: 개미 마을 ================= */
const HR = 7.2, WB = 2.8, LR = 6.0, LH = .45;
const rad = d => d * Math.PI / 180;
const PT = (deg, r) => [Math.cos(rad(deg)) * r, Math.sin(rad(deg)) * r];
const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
/* 구멍(아치)이 뚫린 흙벽 틀 */
function archShape(THREE, w, h, ex = .45) {
  const s = new THREE.Shape(); s.moveTo(-w / 2 - ex, -.1); s.lineTo(w / 2 + ex, -.1); s.lineTo(w / 2 + ex, WB + .3); s.lineTo(-w / 2 - ex, WB + .3); s.lineTo(-w / 2 - ex, -.1);
  const rT = Math.min(w / 2, h * .55), hs = h - rT; const p = new THREE.Path(); p.moveTo(-w / 2, -.05); p.lineTo(w / 2, -.05); p.lineTo(w / 2, hs); p.absellipse(0, hs, w / 2, rT, 0, Math.PI, false); p.lineTo(-w / 2, -.05); s.holes.push(p); return s;
}
function alcove(c, W, th, w, h, depth, floorY, wallM, floorM) {
  const { THREE } = c; const half = (w / 2 + .35) / HR, d0 = HR * Math.cos(half) - .03;
  const g = new THREE.Group(); const [px, pz] = PT(th, d0); g.position.set(px, 0, pz); g.rotation.y = Math.atan2(-Math.cos(rad(th)), -Math.sin(rad(th))); W.add(g);
  g.add(new THREE.Mesh(new THREE.ShapeGeometry(archShape(THREE, w, h)), wallM));
  const lip = new THREE.Mesh(new THREE.TorusGeometry(1, .09, 8, 24, Math.PI), M_ROOT); const rT = Math.min(w / 2, h * .55); lip.scale.set(w / 2 + .02, rT + .02, 1); lip.position.set(0, h - rT, .04); g.add(lip);
  if (depth > 0) { const sh = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, Math.PI, Math.PI, 0, Math.PI / 2), wallM); sh.scale.set(w / 2 + .3, h + .15, depth); sh.position.z = -.02; g.add(sh); const fl = c.box(w + .8, Math.max(.02, floorY), depth, floorM); fl.position.set(0, Math.max(.02, floorY) / 2, -depth / 2); g.add(fl); }
  return g;
}
let M_ROOT = null;
function mushroom(c, col, h = .7, r = .35) {
  const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group();
  g.add(at(cyl(r * .3, r * .38, h, M(0xf3e5c8, { r: .8, e: col, ei: .12 }), 10), 0, h / 2, 0));
  const cap = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(col, { r: .5, e: col, ei: .85 })); cap.scale.y = .6; cap.position.y = h - .02; g.add(cap);
  for (let i = 0; i < 5; i++) { const a = i * 1.3, rr = r * (.35 + (i % 2) * .3); g.add(at(sph(r * .1, M(0xffffff, { e: 0xffffff, ei: .5 }), 6), Math.cos(a) * rr, h + Math.sqrt(Math.max(0, r * r - rr * rr)) * .6 - .02, Math.sin(a) * rr)); }
  return g;
}
const lineSVG = () => { let s = '<svg viewBox="0 0 470 150" width="100%" style="max-width:470px;background:#f6ead2;border-radius:12px"><rect x="6" y="22" width="40" height="80" rx="20" fill="#80cbc4" stroke="#4d8c86" stroke-width="3"/><circle cx="20" cy="52" r="4" fill="#4d8c86"/><circle cx="32" cy="52" r="4" fill="#4d8c86"/><circle cx="20" cy="66" r="4" fill="#4d8c86"/><circle cx="32" cy="66" r="4" fill="#4d8c86"/><text x="26" y="122" font-size="15" text-anchor="middle" fill="#5d4037">곳간 문</text>';
  for (let i = 0; i < 9; i++) s += antSVG(86 + i * 46, 70, 1.05, i === 2 ? '#1e88e5' : null);
  s += '<text x="86" y="140" font-size="16" text-anchor="middle" fill="#c62828" font-weight="bold">◀ 앞</text><text x="454" y="140" font-size="16" text-anchor="end" fill="#c62828" font-weight="bold">뒤 ▶</text></svg>'; return s; };
const seesawSVG = () => { const one = (x, lo, hi, loE, hiE) => `<g transform="translate(${x},0)"><polygon points="105,128 88,158 122,158" fill="#8d6e63"/><g transform="rotate(-14 105 128)"><rect x="15" y="122" width="180" height="10" rx="5" fill="#a1887f"/><text x="40" y="112" font-size="34" text-anchor="middle">${loE}</text><text x="40" y="96" font-size="14" text-anchor="middle" fill="#4e342e">${lo}</text><text x="172" y="112" font-size="34" text-anchor="middle">${hiE}</text><text x="172" y="96" font-size="14" text-anchor="middle" fill="#4e342e">${hi}</text></g></g>`;
  return `<svg viewBox="0 0 460 180" width="100%" style="max-width:460px;background:#f6ead2;border-radius:12px">${one(10, '깃털', '꽃잎', '🪶', '🌸')}${one(240, '완두콩', '깃털', '🟢', '🪶')}<text x="115" y="176" font-size="14" text-anchor="middle" fill="#6d4c41">그림 ①</text><text x="345" y="176" font-size="14" text-anchor="middle" fill="#6d4c41">그림 ②</text></svg>`; };
const queenSVG = () => `<svg viewBox="0 0 420 150" width="100%" style="max-width:420px;background:#f6ead2;border-radius:12px"><g transform="translate(70,70)"><polygon points="-30,-14 6,-30 36,-14 0,2" fill="#ffffff" stroke="#9e9e9e" stroke-width="2"/><polygon points="-30,-14 0,2 0,40 -30,24" fill="#eeeeee" stroke="#9e9e9e" stroke-width="2"/><polygon points="0,2 36,-14 36,24 0,40" fill="#e0e0e0" stroke="#9e9e9e" stroke-width="2"/></g><text x="70" y="140" font-size="16" text-anchor="middle" fill="#4e342e">각설탕</text>
<g transform="translate(210,72)"><circle r="34" fill="#9ad7ff" stroke="#5b9bc4" stroke-width="2"/><path d="M-18 -6 q12 -20 30 -8" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-10 12 q14 8 26 -6" stroke="#ef5350" stroke-width="5" fill="none" stroke-linecap="round"/></g><text x="210" y="140" font-size="16" text-anchor="middle" fill="#4e342e">유리구슬</text>
<g transform="translate(350,72)"><rect x="-50" y="-11" width="100" height="22" rx="11" fill="#d8a25e" stroke="#8d5a2b" stroke-width="2"/><rect x="10" y="-11" width="40" height="22" rx="11" fill="#5d3a1a"/><ellipse cx="-50" cy="0" rx="5" ry="11" fill="#e8bd80" stroke="#8d5a2b" stroke-width="2"/></g><text x="350" y="140" font-size="16" text-anchor="middle" fill="#4e342e">과자 막대</text></svg>`;
const cupsSVG = () => { const th = (x, y, f) => `<g transform="translate(${x},${y})"><path d="M-15 -40 L-17 10 Q0 18 17 10 L15 -40 Z" fill="#cfd8dc" stroke="#78909c" stroke-width="2"/>${f ? '<path d="M-14 -34 L-16 9 Q0 16 16 9 L14 -34 Z" fill="#64b5f6" opacity=".8"/>' : ''}<ellipse cx="0" cy="-40" rx="15" ry="5" fill="#eceff1" stroke="#78909c" stroke-width="2"/></g>`;
  const cap = (x, y, f) => `<g transform="translate(${x},${y})"><path d="M-36 -12 L-36 6 Q0 16 36 6 L36 -12 Z" fill="#e53935" stroke="#b71c1c" stroke-width="2"/>${f ? '<ellipse cx="0" cy="-12" rx="34" ry="8" fill="#64b5f6"/>' : '<ellipse cx="0" cy="-12" rx="36" ry="9" fill="#ef9a9a" stroke="#b71c1c" stroke-width="2"/>'}</g>`;
  const ac = (x, y, f) => `<g transform="translate(${x},${y})"><path d="M-22 -8 Q-22 16 0 18 Q22 16 22 -8 Z" fill="#8d6e63" stroke="#5d4037" stroke-width="2"/><ellipse cx="0" cy="-8" rx="22" ry="6" fill="${f ? '#64b5f6' : '#a1887f'}" stroke="#5d4037" stroke-width="2"/></g>`;
  const pour = '<path d="M0 0 q10 -6 18 4" stroke="#64b5f6" stroke-width="4" fill="none"/>';
  const spill = (x, y) => `<g transform="translate(${x},${y})"><path d="M-20 0 q-8 10 -6 22 M20 0 q8 10 6 22" stroke="#64b5f6" stroke-width="4" fill="none" stroke-linecap="round"/><text x="0" y="40" font-size="14" text-anchor="middle" fill="#1565c0">넘쳤어요!</text></g>`;
  return `<svg viewBox="0 0 470 170" width="100%" style="max-width:470px;background:#f6ead2;border-radius:12px"><text x="115" y="18" font-size="14" text-anchor="middle" fill="#4e342e">① 병뚜껑에 가득 → 골무에 부었더니</text>${cap(60, 82, true)}<g transform="translate(96,70)">${pour}</g>${th(160, 96, true)}${spill(160, 50)}<text x="355" y="18" font-size="14" text-anchor="middle" fill="#4e342e">② 골무에 가득 → 깍지에 부었더니</text>${th(305, 96, true)}<g transform="translate(322,52)">${pour}</g>${ac(400, 96, true)}${spill(400, 82)}</svg>`; };

const room1 = {
  id: 'nest', name: '개미 마을',
  bounds: { type: 'circle', r: 6.0 },
  start: { x: 3.0, z: 2.0, yaw: 1.0 },
  backStart: { x: 0, z: 4.3, yaw: 0 },
  bg: 0x140b05, exposure: 1.1,
  models: ['ant', 'frogBig', 'snail', 'berry', 'beeB'],
  decoys: ['eggs'],
  sparkY: { titi: 1.7, queen: 2.2, store: 2.6, line: 1.8, mural: 2.4, bed: 1.3, feather: .8, lever: 1.4, exit: 2.0 },
  intro: '눈을 떠 보니 흙으로 된 둥근 방이에요. 내가 개미만큼 작아졌어요! 옆에 있는 개미 띠띠에게 말을 걸어 봐요.',
  hints: [
    '띠띠에게 말을 걸어 봐요. 출구를 막은 돌멩이는 지렛대 잎으로 굴려요. 여왕님 허락과 무거운 물건이 필요해요.',
    '곳간 문 번호는 파란 모자 꼬미가 줄에서 뒤에서 몇째인지예요. 여왕님 수수께끼는 탁자 위 각설탕·유리구슬·과자 막대를 떠올려요. 무게는 벽의 시소 그림을 봐요(내려간 쪽이 무거워요).',
    '곳간 번호는 7(꼬미는 앞에서 셋째, 뒤에서 일곱째). 여왕님 답은 유리구슬 → 각설탕 → 과자 막대. 시소 그림에서 가장 무거운 건 완두콩! 완두콩을 골라 지렛대 잎을 눌러요. (정원의 붕붕이가 그릇을 부탁하면, 곳간에서 가장 많이 담기는 병뚜껑을 골라요.)',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c;
    const W = new THREE.Group(); scene.add(W);
    const wallT = soilTex(c, [5, 1.4], [118, 76, 44], 90), domeT = soilTex(c, [6, 2], [104, 66, 38], 70), floorT = soilTex(c, [5, 5], [156, 112, 70], 120);
    const wallM = M(0xffffff, { r: 1, map: wallT, side: THREE.DoubleSide }), domeM = M(0xffffff, { r: 1, map: domeT, side: THREE.DoubleSide }), floorM = M(0xffffff, { r: 1, map: floorT });
    const ledgeM = M(0xffffff, { r: 1, map: soilTex(c, [8, .6], [132, 88, 52], 60), side: THREE.DoubleSide });
    M_ROOT = M(0x6b4a2f, { r: .9 });
    scene.add(new THREE.HemisphereLight(0xffe2b8, 0x3a2414, .62)); scene.add(new THREE.AmbientLight(0xffe6c8, .22));
    // 바닥
    const fl = new THREE.Mesh(new THREE.CircleGeometry(HR + .1, 72), floorM); fl.rotation.x = -Math.PI / 2; W.add(fl);
    // 벽 띠 (구멍 자리 빼고)
    const OPN = [[270, 3.0, 2.75, 3.3, LH], [206, 2.3, 2.45, 3.4, LH], [330, 2.3, 2.3, 2.6, LH], [90, 2.5, 2.5, 0, 0]];
    const gaps = OPN.map(([t, w]) => { const h = (w / 2 + .35) / HR * 180 / Math.PI; return [t - h, t + h]; }).sort((a, b) => a[0] - b[0]);
    for (let i = 0; i < gaps.length; i++) { const a0 = gaps[i][1], a1 = i + 1 < gaps.length ? gaps[i + 1][0] : gaps[0][0] + 360; const seg = new THREE.Mesh(new THREE.CylinderGeometry(HR, HR, WB, Math.max(6, Math.round((a1 - a0) / 3)), 1, true, rad(90 - a1), rad(a1 - a0)), wallM); seg.position.y = WB / 2; W.add(seg); }
    // 둥근 천장 (꼭대기에 햇빛 구멍)
    const pts = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * Math.acos(.55 / HR); pts.push(new THREE.Vector2(HR * Math.cos(a), WB + 3.0 * Math.sin(a))); }
    W.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 72), domeM));
    const topY = WB + 3.0 * Math.sin(Math.acos(.55 / HR));
    const hole = new THREE.Mesh(new THREE.CircleGeometry(.62, 24), new THREE.MeshBasicMaterial({ color: 0xfff4d0 })); hole.rotation.x = Math.PI / 2; hole.position.y = topY + .12; W.add(hole);
    const shaftM = new THREE.MeshBasicMaterial({ map: ctex(32, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,240,200,.55)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.5, 1.35, topY, 28, 1, true), shaftM); shaft.position.y = topY / 2; W.add(shaft);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(1.5, 32), new THREE.MeshBasicMaterial({ map: glowTex(c, '255,236,190'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .5 })); pool.rotation.x = -Math.PI / 2; pool.position.y = .02; W.add(pool);
    const sunL = new THREE.SpotLight(0xfff0d0, 22, 9, .32, .6, 1.2); sunL.position.set(0, topY, 0); sunL.target.position.set(0, 0, 0); W.add(sunL); W.add(sunL.target);
    // 둘레 턱 (개미들이 다니는 길) — 출구 쪽은 비움
    const LA = 116, LB = 420;
    const ltop = new THREE.Mesh(new THREE.RingGeometry(LR, HR + .05, 96, 1, rad(-LB), rad(LB - LA)), ledgeM); ltop.rotation.x = -Math.PI / 2; ltop.position.y = LH; W.add(ltop);
    const lfront = new THREE.Mesh(new THREE.CylinderGeometry(LR, LR, LH, 96, 1, true, rad(90 - LB), rad(LB - LA)), ledgeM); lfront.position.y = LH / 2; W.add(lfront);
    for (const t of [LA, LB]) { const [x, z] = PT(t, (LR + HR) / 2); const cap = box(.05, LH, HR - LR + .1, ledgeM); cap.position.set(x, LH / 2, z); cap.rotation.y = Math.atan2(Math.cos(rad(t)), Math.sin(rad(t))); W.add(cap); }
    // 뿌리 (천장에서 늘어짐)
    for (let i = 0; i < 14; i++) { const a = i * 2.39 + .4, rr = 1.8 + (i * 1.7) % 4.6; const x = Math.cos(a) * rr, z = Math.sin(a) * rr; const y0 = WB + 3.0 * Math.sqrt(Math.max(0, 1 - (rr / HR) ** 2)) + .05; const L = .7 + (i % 4) * .45;
      const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(x, y0, z), new THREE.Vector3(x + .12, y0 - L * .45, z - .08), new THREE.Vector3(x - .05, y0 - L * .8, z + .1), new THREE.Vector3(x + .08, y0 - L, z + .04)]);
      W.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 10, .045 + (i % 3) * .015, 6, false), M_ROOT));
      const br = new THREE.CatmullRomCurve3([new THREE.Vector3(x + .1, y0 - L * .4, z - .06), new THREE.Vector3(x + .3, y0 - L * .55, z), new THREE.Vector3(x + .36, y0 - L * .7, z + .1)]); W.add(new THREE.Mesh(new THREE.TubeGeometry(br, 6, .02, 5, false), M_ROOT)); }
    // 벽의 작은 굴 구멍들
    const holeM = M(0x1c0f07, { r: 1 });
    [[20, 3.3, .5], [150, 3.6, .45], [235, 3.1, .55], [300, 3.5, .4], [60, 3.9, .38], [180, 4.2, .35]].forEach(([t, y, r]) => { const rr = Math.sqrt(Math.max(0, 1 - ((y - WB) / 3) ** 2)) * HR - .06; const [x, z] = PT(t, rr); const d = new THREE.Mesh(new THREE.CircleGeometry(r, 18), holeM); d.position.set(x, y, z); d.lookAt(0, y - .6, 0); W.add(d); const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .06, 6, 18), M(0x7a5233, { r: 1 })); ring.position.copy(d.position); ring.quaternion.copy(d.quaternion); W.add(ring); });
    // 조약돌·부스러기
    const pebM = [M(0x9e9a92, { r: .8 }), M(0x8a7b6a, { r: .8 }), M(0xb4a58f, { r: .8 })];
    for (let i = 0; i < 20; i++) { const a = i * 2.1 + .3, rr = 2.6 + (i * 1.37) % 3.0; const p = sph(.1 + (i % 4) * .06, pebM[i % 3], 10); p.scale.y = .55; p.position.set(Math.cos(a) * rr, .03, Math.sin(a) * rr); W.add(p); }
    for (let i = 0; i < 9; i++) { const a = i * 1.9 + 1, rr = 1.5 + (i * 1.13) % 3.4; const cr = box(.12, .08, .1, M(i % 2 ? 0xfff3d6 : 0xf2c46b, { r: .9 })); cr.position.set(Math.cos(a) * rr, .04, Math.sin(a) * rr); cr.rotation.y = i; W.add(cr); }
    // 이슬방울
    const dew = sph(.42, M(0xc8ecff, { r: .04, t: true, op: .5 }), 24); dew.scale.y = .82; dew.position.set(-2.6, .34, -3.6); W.add(dew); W.add(at(sph(.08, M(0xffffff, { e: 0xffffff, ei: 1 }), 8), -2.75, .58, -3.35));
    // 빛 버섯
    const mushL = [];
    [[0, 0x7de0ff], [16, 0xffc46b], [50, 0x9dff8a], [232, 0x7de0ff], [250, 0xffc46b], [292, 0x9dff8a], [308, 0x7de0ff], [350, 0xffc46b], [228, 0xffc46b], [12, 0x9dff8a]].forEach(([t, cc], i) => { const [x, z] = PT(t, 6.55 + (i % 2) * .3); const m = mushroom(c, cc, .45 + (i % 3) * .2, .22 + (i % 3) * .08); m.position.set(x, LH, z); W.add(m); const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(c, cc === 0x7de0ff ? '125,224,255' : cc === 0xffc46b ? '255,196,107' : '157,255,138'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .55 })); gl.scale.setScalar(1.1); gl.position.set(x, LH + .7 + (i % 3) * .2, z); W.add(gl); mushL.push(gl); });
    const mL1 = new THREE.PointLight(0x8fe4ff, 3, 5, 1.5); mL1.position.set(...PT(325, 5.6).flatMap((v, i) => i ? [1.3, v] : [v])); W.add(mL1);
    const lineL = new THREE.PointLight(0xffc98a, 4, 6.5, 1.4); lineL.position.set(...PT(158, 4.8).flatMap((v, i) => i ? [2.4, v] : [v])); W.add(lineL);
    const bedL = new THREE.PointLight(0xffc98a, 4, 6.5, 1.4); bedL.position.set(4.6, 2.4, 2.4); W.add(bedL);
    // 반딧불이
    const flies = []; const flyM = new THREE.SpriteMaterial({ map: glowTex(c, '220,255,150'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(flyM); s.scale.setScalar(.28); s.userData = { a: i * .45, r: 2 + (i * .9) % 3.8, y: 1.8 + (i % 5) * .55, sp: .12 + (i % 4) * .05 }; W.add(s); flies.push(s); }
    // 표지판
    const sign = (txt, th, y, w = 1.5) => { const L = label(c, w, .42, txt, '#6d4c2f', '#fff3d6', 34); const [x, z] = PT(th, HR - .12); L.position.set(x, y, z); L.lookAt(0, y, 0); W.add(L); return L; };

    /* --- 여왕님 방 (북) --- */
    const qa = alcove(c, W, 270, 3.0, 2.75, 3.3, LH, wallM, ledgeM);
    sign('여왕님 방', 270, 3.05);
    const cush = sph(1, M(0xf48fb1, { r: .9 }), 24); cush.scale.set(1.05, .26, 1.2); cush.position.set(0, .5, -1.9); qa.add(cush);
    for (let i = 0; i < 7; i++) { const a = -.3 + i * .5; const pe = sph(.42, M(i % 2 ? 0xf8bbd0 : 0xf06292, { r: .9 }), 12); pe.scale.set(.55, .12, 1); pe.position.set(Math.sin(a + Math.PI) * 1.15, .62, -1.9 + Math.cos(a + Math.PI) * 1.2); pe.rotation.y = a; qa.add(pe); }
    const queenA = ant(c, { s: 1.2, col: 0x93311a, long: 1.6, crown: true }); queenA.g.position.set(0, .66, -1.65); qa.add(queenA.g);
    const tbl = new THREE.Group(); tbl.position.set(0, LH, -.6); qa.add(tbl);
    const barkM = M(0x7b5a3c, { r: .95 });
    tbl.add(at(box(1.6, .09, .62, barkM), 0, .46, 0)); for (const k of [-1, 1]) tbl.add(at(cyl(.12, .16, .42, M(0x9e9a92, { r: .8 }), 10), k * .58, .21, 0));
    const sugar = box(.3, .3, .3, M(0xffffff, { r: .95, map: ctex(64, 64, g => { g.fillStyle = '#fafafa'; g.fillRect(0, 0, 64, 64); for (let i = 0; i < 160; i++) { g.fillStyle = Math.random() < .5 ? '#ffffff' : '#e6e6e6'; g.fillRect(Math.random() * 64, Math.random() * 64, 3, 3); } }) })); sugar.position.set(-.5, .66, 0); sugar.rotation.y = .3; tbl.add(sugar);
    tbl.add(at(sph(.17, M(0x9ad7ff, { r: .05, t: true, op: .6 }), 20), 0, .68, 0)); const sw = new THREE.Mesh(new THREE.TorusGeometry(.09, .025, 6, 14, Math.PI * 1.2), M(0xef5350, { r: .4 })); sw.position.set(0, .68, 0); sw.rotation.set(.5, .3, 0); tbl.add(sw);
    const stick = new THREE.Group(); stick.position.set(.5, .58, 0); stick.rotation.set(0, .4, Math.PI / 2); tbl.add(stick); stick.add(cyl(.07, .07, .5, M(0xd8a25e, { r: .8 }), 12)); stick.add(at(cyl(.075, .075, .3, M(0x5d3a1a, { r: .6 }), 12), 0, .38, 0));
    const guards = [-1, 1].map(k => { const A = ant(c, { s: .62, col: 0x5d2410 }); A.g.position.set(k * 1.3, LH, -.35); A.g.rotation.y = -k * .25; qa.add(A.g); const sp = rod(c, [k * 1.0, LH + .1, .05], [k * 1.05, LH + 2.0, -.05], .03, M(0x689f38, { r: .7 }), 6, .012); qa.add(sp); return A; });
    const qL = new THREE.PointLight(0xffc070, 6, 6.5, 1.3); qL.position.set(0, 2.3, -1.2); qa.add(qL);
    const qHold = new THREE.Group(); qHold.position.set(0, 0, -5.95); W.add(qHold); W.updateMatrixWorld(true); qHold.attach(qa);
    obj('queen', qHold, [0, -4.75], '여왕개미', 2.2);
    /* --- 곳간 (서남서) --- */
    const sa = alcove(c, W, 206, 2.3, 2.45, 3.4, LH, wallM, ledgeM);
    sign('곳간', 206, 2.95, 1.2);
    const shelfM = M(0x8d6748, { r: .9 });
    for (const k of [-1, 1]) for (const y of [1.0, 1.6]) { sa.add(at(box(.6, .06, 1.5, shelfM), k * .95, y, -1.9)); }
    const seedM = M(0x3e3a36, { r: .7, map: ctex(32, 64, g => { g.fillStyle = '#2f2b28'; g.fillRect(0, 0, 32, 64); g.fillStyle = '#e8e0d0'; for (const x of [6, 16, 26]) g.fillRect(x, 0, 3, 64); }) });
    for (let i = 0; i < 4; i++) { const sd = sph(.13, seedM, 12); sd.scale.set(.6, .45, 1.4); sd.position.set(-.95 + (i % 2) * .15, 1.12, -1.4 - i * .3); sd.rotation.y = .3 * i; sa.add(sd); }
    for (let i = 0; i < 4; i++) sa.add(at(box(.18, .18, .18, M(0xffffff, { r: .95 })), .9 + (i % 2) * .12, 1.12, -1.4 - i * .32));
    for (let i = 0; i < 5; i++) sa.add(at(box(.16, .12, .14, M(0xf2c46b, { r: .9 })), -.9 + (i % 2) * .1, 1.7, -1.3 - i * .28));
    const peaM = M(0x7cb342, { r: .55 });
    for (let i = 0; i < 4; i++) sa.add(at(sph(.13, peaM, 14), .9 + (i % 2) * .12, 1.76, -1.4 - i * .3));
    [[0, .17, -2.5], [.3, .17, -2.45], [-.28, .17, -2.42], [.12, .17, -2.2], [-.12, .44, -2.4], [.16, .44, -2.38]].forEach(([x, y, z]) => sa.add(at(sph(.17, peaM, 16), x, LH + y, z)));
    const thim = new THREE.Group(); thim.position.set(-.62, LH, -.95); sa.add(thim); thim.add(at(cup(c, .25, .27, .64, M(0xcfd8dc, { r: .3, m: .7, map: ctex(64, 64, g => { g.fillStyle = '#cfd8dc'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#90a4ae'; for (let y = 4; y < 64; y += 8) for (let x = (y / 8 % 2) * 4; x < 64; x += 8) { g.beginPath(); g.arc(x, y, 2, 0, 7); g.fill(); } }) })), 0, .32, 0));
    const capG = new THREE.Group(); capG.position.set(.05, LH, -1.15); sa.add(capG); capG.add(at(cup(c, .5, .5, .26, M(0xe53935, { r: .45, map: ctex(128, 16, g => { g.fillStyle = '#e53935'; g.fillRect(0, 0, 128, 16); g.fillStyle = '#b71c1c'; for (let x = 0; x < 128; x += 6) g.fillRect(x, 0, 2, 16); }) })), 0, .13, 0));
    const acG = new THREE.Group(); acG.position.set(.66, LH + .2, -.9); sa.add(acG); const acm = new THREE.Mesh(new THREE.SphereGeometry(.3, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M(0x8d6e63, { r: .9, side: THREE.DoubleSide, map: ctex(64, 64, g => { g.fillStyle = '#8d6e63'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#5d4037'; g.lineWidth = 2; for (let y = 4; y < 64; y += 8) for (let x = (y / 8 % 2) * 5; x < 64; x += 10) { g.beginPath(); g.arc(x, y, 4, 0, Math.PI); g.stroke(); } }) })); acm.scale.y = .7; acG.add(acm);
    const keeper = ant(c, { s: .6, col: 0x9c4a22 }); keeper.g.position.set(.55, LH, -2.1); keeper.g.rotation.y = -.3; sa.add(keeper.g); keeper.body.add(at(box(.3, .3, .04, M(0xffffff, { r: .9 })), 0, .5, .2));
    const sL = new THREE.PointLight(0xffd28a, 0, 5, 1.4); sL.position.set(0, 1.9, -1.4); sa.add(sL);
    // 단추 문
    const door = new THREE.Group(); door.position.set(0, LH + 1.0, .16); sa.add(door);
    const btnM = M(0x80cbc4, { r: .45 }); const btn = cyl(1.0, 1.0, .22, btnM, 44); btn.rotation.x = Math.PI / 2; door.add(btn);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.86, .06, 8, 40), M(0x66b2aa, { r: .5 })); rim.position.z = .12; door.add(rim);
    for (const [x, y] of [[-.24, .24], [.24, .24], [-.24, -.24], [.24, -.24]]) { const hl = cyl(.11, .11, .24, M(0x2f5f5a, { r: .7 }), 14); hl.rotation.x = Math.PI / 2; hl.position.set(x, y, .01); door.add(hl); }
    const pad = label(c, .7, .34, '번호는?', '#fff8e1', '#5d4037', 30); pad.position.set(0, -.62, .125); door.add(pad);
    const sHold = new THREE.Group(); sHold.position.set(...[PT(206, 5.95)].map(([x, z]) => [x, 0, z])[0]); W.add(sHold); W.updateMatrixWorld(true); sHold.attach(sa);
    obj('store', sHold, [...PT(206, 4.7)], '곳간', 2.2);
    /* --- 줄 선 개미들 (곳간 앞, 둘레 턱 위) --- */
    const line = []; const lHold = new THREE.Group(); lHold.position.set(...[PT(155, 5.95)].map(([x, z]) => [x, 0, z])[0]); W.add(lHold);
    for (let i = 0; i < 9; i++) { const A = ant(c, { s: .54, col: 0x8a3a1c, cap: i === 2 ? 0x1e88e5 : null, crumb: [0xfff3d6, 0xf2c46b, 0xffffff][i % 3] }); const t = 194 - i * 9.6; const [x, z] = PT(t, 6.6); A.g.position.set(x, LH, z); A.g.rotation.y = Math.atan2(-Math.sin(rad(t)), Math.cos(rad(t))); A.t0 = t; W.add(A.g); line.push(A); }
    W.updateMatrixWorld(true); line.forEach(A => lHold.attach(A.g));
    obj('line', lHold, [...PT(155, 4.7)], '줄 선 개미들 · 꼬미', 2.2);
    /* --- 알 방 (동북동) --- */
    const na = alcove(c, W, 330, 2.3, 2.3, 2.6, LH, wallM, ledgeM);
    sign('알 방', 330, 2.75, 1.2);
    const moss = M(0x7cb342, { r: 1 }); for (let i = 0; i < 5; i++) { const m = sph(.5, moss, 12); m.scale.set(1, .25, .8); m.position.set(-.7 + i * .35, LH + .05, -1.1 - (i % 2) * .5); na.add(m); }
    const eggM = M(0xfffdf5, { r: .5, e: 0x332a1a, ei: .1 }); for (let i = 0; i < 11; i++) { const e = sph(.13, eggM, 12); e.scale.set(1, 1.45, 1); e.position.set(-.8 + (i % 6) * .32, LH + .2, -.8 - Math.floor(i / 6) * .45 - (i % 2) * .1); e.rotation.z = (i % 3 - 1) * .4; na.add(e); }
    for (let i = 0; i < 3; i++) { const lv = new THREE.Mesh(new THREE.TorusGeometry(.16, .09, 8, 14, Math.PI * 1.4), M(0xfff8e1, { r: .6 })); lv.position.set(-.5 + i * .5, LH + .14, -1.8); lv.rotation.x = -Math.PI / 2 + .3; na.add(lv); }
    const nanny = ant(c, { s: .58, col: 0xa1522a, scarf: 0xf8bbd0 }); nanny.g.position.set(.75, LH, -1.5); nanny.g.rotation.y = -.5; na.add(nanny.g);
    const nHold = new THREE.Group(); nHold.position.set(...[PT(330, 5.95)].map(([x, z]) => [x, 0, z])[0]); W.add(nHold); W.updateMatrixWorld(true); nHold.attach(na);
    obj('eggs', nHold, [...PT(330, 4.7)], '알 방', 2.2);
    /* --- 출구 (남) : 굴 + 돌멩이 + 지렛대 잎 --- */
    const ea = alcove(c, W, 90, 2.5, 2.5, 0, 0, wallM, ledgeM);
    sign('↑ 밖으로', 90, 2.95, 1.3);
    const tcv = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.25, 6.8), new THREE.Vector3(0, 1.25, 9.6), new THREE.Vector3(0, 2.4, 12.2), new THREE.Vector3(0, 5.0, 15.4), new THREE.Vector3(0, 7.0, 18.2), new THREE.Vector3(0, 8.0, 20.0)]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(tcv, 60, 1.38, 18, false), M(0xffffff, { r: 1, map: soilTex(c, [8, 2], [120, 80, 48], 60), side: THREE.DoubleSide })); tube.scale.x = 1.15; W.add(tube);
    const tfl = box(2.6, .04, 3.4, floorM); tfl.position.set(0, .02, 8.5); W.add(tfl);
    const skyEnd = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(c, '255,252,235'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); skyEnd.scale.setScalar(5); skyEnd.position.set(0, 7.6, 19.2); W.add(skyEnd);
    const sky = new THREE.Mesh(new THREE.CircleGeometry(1.6, 24), new THREE.MeshBasicMaterial({ map: ctex(128, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#bfe3ff'); gr.addColorStop(.55, '#f4fbff'); gr.addColorStop(.62, '#9ccc65'); gr.addColorStop(1, '#558b2f'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#4f8a2b'; for (let i = 0; i < 14; i++) { const x = i * 10 + 3; g.beginPath(); g.moveTo(x - 4, h); g.quadraticCurveTo(x, h * .5, x + 3 + (i % 3) * 3, h * .42); g.quadraticCurveTo(x + 2, h * .6, x + 5, h); g.fill(); } }) })); sky.position.set(0, 8.0, 19.9); sky.lookAt(0, 6.6, 17); W.add(sky);
    const tL = new THREE.PointLight(0xfff0c8, 2.5, 7, 1.3); tL.position.set(0, 1.6, 9.0); W.add(tL);
    const tL2 = new THREE.PointLight(0xfff6dc, 6, 10, 1.2); tL2.position.set(0, 6.4, 17.2); W.add(tL2);
    const boulder = new THREE.Group(); boulder.position.set(0, 1.12, 6.9); W.add(boulder);
    const bm = sph(1.12, M(0xffffff, { r: .85, map: ctex(128, 64, g => { g.fillStyle = '#9a958c'; g.fillRect(0, 0, 128, 64); for (let i = 0; i < 260; i++) { g.fillStyle = ['#b7b1a6', '#7d786f', '#a8a296', '#8c867b'][i % 4]; g.beginPath(); g.arc(Math.random() * 128, Math.random() * 64, 1 + Math.random() * 3, 0, 7); g.fill(); } }) }), 28); boulder.add(bm);
    const crack = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(c, '255,244,210'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .8 })); crack.scale.set(3.4, 2.6, 1); crack.position.set(0, 1.3, 7.7); W.add(crack);
    const exitHit = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); exitHit.position.set(0, 1.25, 6.4);
    const eHold = new THREE.Group(); eHold.position.set(0, 0, 5.95); W.add(eHold); W.updateMatrixWorld(true); eHold.attach(exitHit); eHold.attach(boulder);
    obj('exit', eHold, [.3, 4.8], '막힌 출구 · 돌멩이', 2.0);
    // 지렛대 잎
    const lev = new THREE.Group(); lev.position.set(-1.55, .24, 5.95); lev.rotation.y = 2.63; W.add(lev);
    lev.add(at(sph(.24, M(0x8c867b, { r: .8 }), 12), 0, -.08, 0));
    const tilt = new THREE.Group(); lev.add(tilt); tilt.rotation.z = .3;
    const lsh = new THREE.Shape(); lsh.moveTo(-1.15, 0); lsh.quadraticCurveTo(-.4, .42, .6, .34); lsh.quadraticCurveTo(1.25, .22, 1.5, 0); lsh.quadraticCurveTo(1.25, -.22, .6, -.34); lsh.quadraticCurveTo(-.4, -.42, -1.15, 0);
    const leafT = ctex(256, 96, (g, w, h) => { g.fillStyle = '#6fae3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a5d36d'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); g.lineWidth = 2; for (let x = 20; x < w; x += 26) { g.beginPath(); g.moveTo(x, h / 2); g.lineTo(x + 22, 8); g.moveTo(x, h / 2); g.lineTo(x + 22, h - 8); g.stroke(); } });
    const lg = new THREE.ShapeGeometry(lsh); const uv = lg.attributes.uv, pp = lg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (pp.getX(i) + 1.15) / 2.65, (pp.getY(i) + .42) / .84);
    const leaf = new THREE.Mesh(lg, M(0xffffff, { r: .7, map: leafT, side: THREE.DoubleSide })); leaf.rotation.x = -Math.PI / 2; leaf.position.y = .05; tilt.add(leaf);
    const peaOn = at(sph(.2, peaM, 16), 1.15, .26, 0); peaOn.visible = false; tilt.add(peaOn);
    const pin = rod(c, [-.35, -.4, 0], [-.35, .9, 0], .035, M(0x558b2f, { r: .7 }), 6, .01); tilt.add(pin);
    const lHit = new THREE.Group(); lHit.position.set(-1.4, 0, 5.4); W.add(lHit); W.updateMatrixWorld(true); lHit.attach(lev);
    obj('lever', lHit, [-1.9, 4.35], '지렛대 잎', 2.0);
    /* --- 시소 벽화 (남동) --- */
    const mural = screen(c, 2.4, 1.35, 512, 288, (g, w, h) => { g.fillStyle = '#d9b98f'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(120,80,40,.15)'; for (let i = 0; i < 300; i++) g.fillRect(Math.random() * w, Math.random() * h, 3, 3);
      const ss = (ox, lo, hi, loC, hiC) => { g.save(); g.translate(ox + 120, 190); g.fillStyle = '#795548'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-22, 40); g.lineTo(22, 40); g.closePath(); g.fill(); g.rotate(-.26); g.fillStyle = '#a1887f'; g.fillRect(-105, -12, 210, 12); g.font = '22px Jua, sans-serif'; g.textAlign = 'center';
        const thing = (x, k, cc) => { if (k === '깃털') { g.strokeStyle = '#eee'; g.lineWidth = 5; g.beginPath(); g.ellipse(x, -40, 12, 30, .5, 0, 7); g.stroke(); g.fillStyle = '#f5f5f5'; g.fill(); } else if (k === '꽃잎') { g.fillStyle = '#f48fb1'; g.beginPath(); g.ellipse(x, -24, 18, 10, 0, 0, 7); g.fill(); } else { g.fillStyle = '#7cb342'; g.beginPath(); g.arc(x, -26, 13, 0, 7); g.fill(); } g.fillStyle = '#4e342e'; g.fillText(k, x, -78); };
        thing(-80, lo, loC); thing(80, hi, hiC); g.restore(); };
      ss(0, '깃털', '꽃잎'); ss(256, '완두콩', '깃털'); g.font = '24px Jua, sans-serif'; g.fillStyle = '#5d4037'; g.textAlign = 'center'; g.fillText('개미 아이들의 시소 놀이', w / 2, 34); g.fillText('①', 120, 268); g.fillText('②', 376, 268); });
    const [mx, mz] = PT(40, 7.06); mural.position.set(mx, 1.95, mz); mural.lookAt(0, 1.95, 0); W.add(mural);
    const muFr = new THREE.Group(); muFr.position.set(mx, 1.95, mz); muFr.lookAt(0, 1.95, 0); W.add(muFr); for (const [x, y, w, h] of [[0, .72, 2.56, .1], [0, -.72, 2.56, .1], [-1.24, 0, .1, 1.5], [1.24, 0, .1, 1.5]]) muFr.add(at(box(w, h, .08, M_ROOT), x, y, .02));
    const muHold = new THREE.Group(); muHold.position.set(...[PT(40, 5.95)].map(([x, z]) => [x, 0, z])[0]); W.add(muHold); W.updateMatrixWorld(true); muHold.attach(mural);
    obj('mural', muHold, [...PT(40, 4.75)], '시소 그림', 2.2);
    /* --- 호두 껍데기 침대 --- */
    const bed = new THREE.Group(); bed.position.set(4.75, 0, 1.55); bed.rotation.y = -1.1; W.add(bed);
    const shellM = M(0xb08257, { r: .9, side: THREE.DoubleSide, map: ctex(128, 64, g => { g.fillStyle = '#b08257'; g.fillRect(0, 0, 128, 64); g.strokeStyle = '#7a5532'; g.lineWidth = 3; for (let i = 0; i < 14; i++) { g.beginPath(); let x = Math.random() * 128, y = Math.random() * 64; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (Math.random() - .5) * 30; y += (Math.random() - .5) * 20; g.lineTo(x, y); } g.stroke(); } }) });
    const sh = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), shellM); sh.scale.set(.85, .55, 1.25); sh.position.y = .55; bed.add(sh);
    const rimB = new THREE.Mesh(new THREE.TorusGeometry(1, .06, 6, 30), shellM); rimB.rotation.x = Math.PI / 2; rimB.scale.set(.85, 1.25, 1); rimB.position.y = .55; bed.add(rimB);
    for (let i = 0; i < 5; i++) { const pe = sph(.5, M([0xf8bbd0, 0xf48fb1, 0xfce4ec][i % 3], { r: .9 }), 14); pe.scale.set(.75, .1, 1); pe.position.set((i % 2 - .5) * .35, .52 + i * .015, -.55 + i * .26); pe.rotation.y = (i - 2) * .3; bed.add(pe); }
    bed.add(at(sph(.28, M(0xfff59d, { r: .9 }), 12), 0, .55, -.9));
    col(4.75, 1.55, .95);
    obj('bed', bed, [3.45, 1.0], '꽃잎 침대', 2.0);
    /* --- 커다란 새 깃털 --- */
    const fea = new THREE.Group(); fea.position.set(-2.1, .03, 1.3); fea.rotation.y = .5; W.add(fea);
    const fT = ctex(256, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#eef1f4'; g.beginPath(); g.moveTo(4, h / 2); g.quadraticCurveTo(60, 2, 200, 6); g.quadraticCurveTo(250, 10, 252, h / 2); g.quadraticCurveTo(250, h - 10, 200, h - 6); g.quadraticCurveTo(60, h - 2, 4, h / 2); g.fill(); g.strokeStyle = 'rgba(150,160,175,.7)'; g.lineWidth = 1.5; for (let x = 12; x < 250; x += 5) { g.beginPath(); g.moveTo(x, h / 2); g.lineTo(x + 14, 4); g.moveTo(x, h / 2); g.lineTo(x + 14, h - 4); g.stroke(); } g.fillStyle = '#8d99a6'; g.fillRect(0, h / 2 - 1.5, w, 3); g.fillStyle = 'rgba(90,100,120,.35)'; g.fillRect(150, 6, 90, 12); g.fillRect(150, h - 18, 90, 12); });
    const fp = new THREE.Mesh(new THREE.PlaneGeometry(2.5, .62, 12, 2), new THREE.MeshStandardMaterial({ map: fT, transparent: true, alphaTest: .3, side: THREE.DoubleSide, roughness: .9 })); const fpp = fp.geometry.attributes.position; for (let i = 0; i < fpp.count; i++) { const x = fpp.getX(i), y = fpp.getY(i); fpp.setZ(i, Math.abs(y) * .25 + (x / 2.5) ** 2 * .3); } fp.geometry.computeVertexNormals(); fp.rotation.x = -Math.PI / 2; fp.position.y = .05; fea.add(fp);
    fea.add(rod(c, [-1.5, .06, 0], [-1.05, .06, 0], .03, M(0xd7dde3, { r: .6 })));
    obj('feather', fea, [-1.2, .45], '커다란 깃털', 1.9);
    /* --- 띠띠 --- */
    const titi = ant(c, { s: .85, col: 0xc0602a, scarf: 0xffd54f }); titi.g.position.set(1.25, 0, -.65); titi.g.rotation.y = Math.atan2(3.0 - 1.25, 2.0 + .65); W.add(titi.g); col(1.25, -.65, .7);
    obj('titi', titi.g, [2.1, .55], '개미 띠띠', 2.0);
    return { W, titi, queenA, guards, keeper, nanny, line, door, sL, boulder, crack, tilt, peaOn, pin, flies, mushL, tL, tL2 };
  },
  objects: {
    titi(a) {
      if (!a.flag('titi')) { a.setFlag('titi'); a.look('개미 띠띠', `<p>"깨어났구나! 나는 개미 <b>띠띠</b>야. 네가 꽃밭에 쓰러져 있어서 우리 <b>개미 마을</b>로 데려왔어."</p><p>"다시 커지려면 <b>해바라기 꼭대기의 쑥쑥 꿀</b>을 먹어야 해. 그런데 큰일이야! 아침부터 밖에 <b>쿵쿵 괴물</b>이 나타나서, 여왕님이 출구를 <b>동글동글 돌멩이</b>로 막으셨어."</p><p class="paper">돌멩이는 <b>지렛대 잎</b>으로 굴려요.<br>① 여왕님 허락을 받아 <b>솔잎 핀</b>을 뽑고<br>② 잎 끝에 <b>가장 무거운 것</b>을 올려요.</p><p>"무거운 건 곳간에 많아. 그런데 곳간 문이 잠겨서 다들 줄 서서 기다려. 문 번호는 파란 모자 <b>꼬미</b>가 알아!"</p>`, 'titi'); return; }
      if (a.flag('truth')) { a.toast('띠띠: "괴물이 너희 할머니였다니! 이제 하나도 안 무서워!"', 2600); return; }
      if (a.flag('beeAsk') && !a.has('cap') && !a.has('nectar') && !a.flag('fed')) { a.toast('띠띠: "그릇은 곳간에 있어! 곳간지기에게 가 봐."', 2400); return; }
      if (!a.flag('storeOpen')) { a.toast('띠띠: "곳간 문 번호는 꼬미에게 물어봐. 줄의 <b>앞</b>은 곳간 문 쪽이야!"', 2600); return; }
      if (!a.flag('queen')) { a.toast('띠띠: "북쪽 <b>여왕님 방</b>에 가서 허락을 받아야 솔잎 핀을 뽑을 수 있어."', 2600); return; }
      if (!a.flag('pebble')) { a.toast('띠띠: "벽의 <b>시소 그림</b>을 봐. 가장 무거운 걸 골라서 지렛대 잎을 눌러!"', 2600); return; }
      a.toast('띠띠: "출구로 가자! 내 등에 태워 줄게."', 2000);
    },
    line(a) {
      a.setFlag('line');
      if (a.flag('storeOpen')) { a.toast('줄 서 있던 개미들이 영차영차 곳간 안으로 들어갔어요.', 2400); return; }
      a.look('곳간 앞에 줄 선 개미들', `${lineSVG()}<p>개미 아홉 마리가 먹이를 이고 곳간 앞에 줄을 섰어요. 줄의 <b>앞</b>은 곳간 문 쪽이에요.</p><p>파란 모자 <b>꼬미</b>: "나는 줄의 <b>앞에서 셋째</b>야! 곳간 문 번호는 내가 <b>뒤에서 몇째</b>인지야. 알아내서 문을 열어 줘!"</p>`, 'line');
    },
    store(a, sel) {
      const r = a.refsOf(0);
      if (!a.flag('storeOpen')) {
        a.lock({ type: 'number', title: '곳간 단추 문', intro: `<p>커다란 단추로 만든 곳간 문이에요. 문에 이렇게 쓰여 있어요.</p><p class="paper">🔢 번호 = 파란 모자 <b>꼬미</b>가 줄에서 <b>뒤에서 몇째</b>인지!</p><p class="small">줄의 앞은 곳간 문 쪽이에요. 맨 뒤 개미부터 하나, 둘, 셋… 세어 봐요.</p>`, placeholder: '숫자', max: 2, answer: '7',
          wrong: v => v === '3' ? '그건 앞에서 센 거예요. 이번에는 맨 뒤 개미부터 세어 봐요!' : v === '9' ? '줄에 선 개미는 모두 아홉 마리예요. 꼬미는 뒤에서 몇째일까요?' : (v === '6' || v === '8') ? '아까워요! 맨 뒤 개미를 “하나”로 시작해서 꼬미까지 천천히 세어 봐요.' : null,
          ok: '딸깍! 단추 문이 데굴데굴 굴러가요!', onSolve: () => { a.setFlag('storeOpen'); if (r) { r.de = 0; r.me = 0; } a.give('pea', '곳간지기 개미가 “고마워!” 하며 동글동글 완두콩을 하나 줬어요.'); } });
        return;
      }
      if (a.flag('cup')) { a.toast('곳간 개미들이 씨앗과 부스러기를 차곡차곡 쌓고 있어요.', 2200); return; }
      if (!a.flag('beeAsk')) { a.toast('곳간에는 씨앗, 과자 부스러기, 각설탕, 완두콩이 가득해요. 바닥에는 물 나르는 그릇 세 개(골무, 병뚜껑, 도토리 깍지)가 있어요.', 3200); return; }
      a.lock({ type: 'pick', title: '물 나르는 그릇 고르기', intro: `<p>곳간지기: "붕붕이에게 꿀을 담아 간다고? 우리 그릇 중에 <b>가장 많이 담기는 그릇</b> 하나만 가져가렴. 물 나르기 연습 그림을 보면 알 수 있어."</p>${cupsSVG()}<p class="small">가득 채운 물을 부었을 때 넘치면, 처음 그릇에 더 많이 담긴 거예요.</p>`,
        items: [{ k: 'thimble', n: '은색 골무', e: '🥛' }, { k: 'cap', n: '빨간 병뚜껑', e: '🔴' }, { k: 'acorn', n: '도토리 깍지', e: '🌰' }], need: ['cap'],
        ok: '맞아요! 키는 골무가 크지만, 가장 많이 담기는 건 병뚜껑이에요.', onSolve: () => { a.setFlag('cup'); a.done('store'); a.give('cap', '곳간지기가 빨간 병뚜껑을 빌려줬어요.'); } });
    },
    queen(a) {
      if (!a.flag('queen')) {
        a.lock({ type: 'quiz', title: '여왕님의 수수께끼', intro: `<p>여왕님: "밖에는 쿵쿵 괴물이 있단다. 내 수수께끼를 모두 맞히면 지렛대 잎의 <b>솔잎 핀</b>을 뽑아 주마. 내 탁자 위 보물을 잘 보렴."</p>${queenSVG()}`,
          qs: [['어느 쪽으로 굴려도 데굴데굴 잘 굴러가서, 위에 쌓을 수 없는 것은?', ['각설탕', '유리구슬', '과자 막대'], 1], ['평평한 면만 있어서 굴러가지 않고, 차곡차곡 잘 쌓이는 것은?', ['각설탕', '유리구슬', '과자 막대'], 0], ['눕히면 굴러가고, 세우면 쌓을 수 있는 것은?', ['각설탕', '유리구슬', '과자 막대'], 2]],
          ok: '여왕님: “참 똑똑하구나! 병정개미야, 솔잎 핀을 뽑아라!”', onSolve: () => { a.setFlag('queen'); } });
        return;
      }
      if (a.flag('truth')) { a.toast('여왕님: "쿵쿵 괴물이 네 할머니였다고? 호호, 이제 마을 문을 활짝 열어야겠구나!"', 2800); return; }
      a.toast('여왕님: "솔잎 핀은 뽑아 두었단다. 잎 끝에 <b>가장 무거운 것</b>을 올리렴. 조심해서 다녀오너라."', 2800);
    },
    mural(a) { a.setFlag('mural'); a.look('개미 아이들의 시소 그림', `${seesawSVG()}<p>개미 아이들이 시소 놀이를 하고 그린 그림이에요. 시소는 <b>더 무거운 쪽이 아래로 내려가요.</b></p>`, 'mural'); },
    bed(a) { if (!a.flag('bed')) { a.setFlag('bed'); a.give('petal', '내가 덮고 잔 분홍 꽃잎 이불이에요. 아주 가벼워요.'); return; } a.toast('호두 껍데기로 만든 침대예요. 내가 여기서 깨어났어요.', 2000); },
    feather(a) { if (!a.flag('feather')) { a.setFlag('feather'); a.give('feather', '천장 구멍으로 떨어진 새 깃털이에요. 나보다 커요!'); return; } a.toast('깃털이 떨어져 있던 자리예요.', 1600); },
    lever(a, sel) {
      const r = a.refsOf(0);
      if (a.flag('pebble')) { a.toast('지렛대 잎이 돌멩이를 굴려 냈어요. 출구가 열렸어요!', 2000); return; }
      if (!a.flag('queen')) { a.toast('길쭉한 잎으로 만든 지렛대예요. <b>솔잎 핀</b>이 꽂혀서 꼼짝도 안 해요. 여왕님 허락이 있어야 뽑을 수 있대요.', 2800); return; }
      if (sel === 'feather') { a.bad(); a.toast('깃털을 올렸어요. 그런데… 깃털은 <b>크지만 가벼워서</b> 잎이 꼼짝도 안 해요!', 2800); return; }
      if (sel === 'petal') { a.bad(); a.toast('꽃잎을 올렸어요. 너무 가벼워서 잎이 꿈쩍도 안 해요.', 2400); return; }
      if (sel && sel !== 'pea') { a.wrongItem(); return; }
      if (!sel) { a.toast('솔잎 핀이 뽑혔어요! 이제 잎 끝에 <b>가장 무거운 것</b>을 올려야 해요. 소지품에서 골라서 눌러요.', 2800); return; }
      a.take('pea'); a.setFlag('pebble'); a.done('lever'); a.done('exit'); a.good();
      if (r) { r.le = 0; r.ride = true; r.rp0 = null; }
      a.toast('완두콩을 잎 끝에 올리자 <b>쿵!</b> 잎이 내려가고 돌멩이가 번쩍 들려 <b>데굴데굴</b> 굴러가요!', 3000);
      setTimeout(() => a.toast('띠띠: "내 등에 타! 굴을 따라 밖으로 올라가자!"', 3000), 2500);
      setTimeout(() => { a.next(); }, 7600);
    },
    exit(a) {
      if (!a.flag('pebble')) { a.toast('커다란 동글동글 돌멩이가 출구를 꽉 막았어요. 틈으로 햇빛이 새어 들어와요. 옆에 <b>지렛대 잎</b>이 있어요.', 2800); return; }
      a.toast('띠띠 등에 타고 굴을 따라 올라가요!', 1800); a.next();
    },
    eggs(a) { a.toast('알 방이에요. 아기 개미 알들이 새근새근 자고 있어요. 보모 개미가 “쉿, 조용히~” 하고 속삭여요.', 2600); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.W) return;
    if (r.lt !== undefined && tt - r.lt > .35 && !(r.ride && r.le < 7.4)) { r.ride = false; }
    r.lt = tt;
    antIdle(r.titi, tt, 0); antIdle(r.queenA, tt * .7, 1); r.queenA.head.rotation.y = Math.sin(tt * .5) * .2; r.guards.forEach((A, i) => antIdle(A, tt, 2 + i)); antIdle(r.keeper, tt, 4); antIdle(r.nanny, tt, 5);
    r.flies.forEach((s, i) => { const u = s.userData; const ang = u.a + tt * u.sp; s.position.set(Math.cos(ang) * u.r, u.y + Math.sin(tt * 1.3 + i) * .25, Math.sin(ang) * u.r); s.material.opacity = .6 + Math.sin(tt * 3 + i * 2) * .4; });
    r.mushL.forEach((s, i) => { s.material.opacity = .45 + Math.sin(tt * 1.5 + i) * .12; });
    // 곳간 문·개미 행렬
    const open = a.flag('storeOpen');
    if (open) { if (r.de === undefined) r.de = 99; r.de += dt; const u = sm(r.de, 0, 1.6); r.door.position.set(u * 2.05, LH + 1.0, .16 - u * .55); r.door.rotation.z = -u * 2.05; r.sL.intensity = 4 * sm(r.de, .3, 1.4);
      if (r.me === undefined) r.me = 99; r.me += dt;
      r.line.forEach((A, i) => { const s = Math.max(0, r.me - .8) * 1.5; const arcLen = rad(206 - A.t0) * 6.6; let x, z, yaw; if (s < arcLen) { const t = A.t0 + s / 6.6 * 180 / Math.PI; [x, z] = PT(t, 6.6); yaw = Math.atan2(-Math.sin(rad(t)), Math.cos(rad(t))); A.g.visible = true; } else { const k = s - arcLen; const [ox, oz] = PT(206, 6.6); x = ox + Math.cos(rad(206)) * k; z = oz + Math.sin(rad(206)) * k; yaw = Math.atan2(Math.cos(rad(206)), Math.sin(rad(206))); A.g.visible = k < 2.2; } A.g.position.set(x - A.g.parent.position.x, LH, z - A.g.parent.position.z); A.g.rotation.y = yaw; if (A.g.visible) antWalk(A, tt + i); });
    } else { r.line.forEach((A, i) => { antIdle(A, tt, i); A.body.position.y = Math.abs(Math.sin(tt * 2 + i)) * .01; }); }
    // 솔잎 핀
    if (a.flag('queen')) { r.pe = (r.pe || 0) + dt; r.pin.position.y = sm(r.pe, 0, .8) * 1.6; r.pin.visible = r.pe < .9; } else { r.pin.visible = true; r.pin.position.y = 0; }
    // 지렛대·돌멩이
    const peb = a.flag('pebble');
    if (peb) { if (r.le === undefined) r.le = 99; r.le += dt; const e = r.le;
      r.peaOn.visible = true; r.peaOn.position.y = .26 + (1 - sm(e, 0, .35)) * .9;
      r.tilt.rotation.z = .3 - sm(e, .35, .75) * .6;
      const up = sm(e, .45, .8) * (1 - sm(e, .8, 1.3)), roll = sm(e, .8, 2.4);
      r.boulder.position.set(roll * 2.1, 1.12 + up * .35, 6.9 - roll * .75); r.boulder.position.sub(r.boulder.parent.position); r.boulder.rotation.set(0, 0, -roll * 2.1 / 1.12);
      r.crack.material.opacity = (.8 + sm(e, .8, 2) * .2) * (1 - sm(e, 2.6, 3.4)); r.crack.scale.set(3.4 + sm(e, .8, 2) * 1.2, 2.6 + sm(e, .8, 2) * .8, 1); r.tL.intensity = 2.5 + sm(e, .8, 2) * 4;
    } else { r.peaOn.visible = false; r.tilt.rotation.z = .3; r.boulder.position.set(0, 1.12, .95); r.boulder.rotation.set(0, 0, 0); }
    // 띠띠 등에 타고 굴 오르기
    if (r.ride && peb && r.le > 2.6) {
      const t = r.le - 2.6; const S = a.S;
      if (!r.rp0) r.rp0 = S ? [S.x, S.z, S.yaw] : [-1.9, 4.35, Math.PI];
      const [x0, z0, yw0] = r.rp0;
      const K = [[x0, 1.45, z0], [0, 1.45, 5.0], [0, 1.45, 7.2], [0, 1.45, 9.7], [0, 2.75, 12.2], [0, 5.35, 15.4], [0, 7.2, 18.1]], T = [0, 1.3, .9, 1.2, 1.1, 1.3, 1.1];
      let k = 1, acc = 0; while (k < K.length - 1 && t > acc + T[k]) { acc += T[k]; k++; } const u = Math.min(1, (t - acc) / T[k]); const A = K[k - 1], B = K[k]; const P = [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u];
      r.W.position.set(x0 - P[0], 1.45 - P[1] + Math.sin(t * 9) * .02, z0 - P[2]);
      const dx = B[0] - A[0], dz = B[2] - A[2], dy = B[1] - A[1];
      r.titi.g.position.set(P[0], P[1] - 1.42, P[2]); r.titi.g.rotation.set(-Math.atan2(dy, Math.hypot(dx, dz)) * .9, Math.atan2(dx, dz), 0); antWalk(r.titi, tt, .5);
      if (S) { S.x = x0; S.z = z0; let dyw = Math.PI - yw0; while (dyw > Math.PI) dyw -= Math.PI * 2; while (dyw < -Math.PI) dyw += Math.PI * 2; S.yaw = yw0 + dyw * sm(t, 0, 1.2); S.pitch = k >= 4 ? .42 : k >= 3 ? .12 : -.08; }
    } else if (!r.ride || !peb) { r.W.position.set(0, 0, 0); if (r.titi.g.position.y !== 0 || r.titi.g.position.z !== -.65) { r.titi.g.position.set(1.25, 0, -.65); r.titi.g.rotation.set(0, Math.atan2(1.75, 2.65), 0); } }
  },
};
/* ================= 방 2: 거인 정원 (개미 크기 세상) ================= */
const K = 30;                    // 개미 세상 30m = 진짜 1m
const GX = 5, GZ = 3;            // 붕붕이가 내려 주고 다시 커지는 자리
const GMX = 15, GMZ = -27, GMY = -.064; // 할머니 자리·방향
const SFX = -4.5, SFZ = -12.5, SFH = 40; // 해바라기 줄기 자리·꽃 높이
const YAW_END = Math.atan2(-(GMX - GX), -(GMZ - GZ)); // 다시 커져서 할머니를 바라보는 방향
function flowerTex(c, bg, cols, n = 26, r = 7, size = 128) {
  return c.ctex(size, size, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { const x = (i * 37.3) % w, y = (i * 61.7 + (i % 3) * 13) % h, cc = cols[i % cols.length]; g.fillStyle = cc; for (let p = 0; p < 5; p++) { const a = p / 5 * Math.PI * 2; g.beginPath(); g.ellipse(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55, r * .5, r * .32, a, 0, 7); g.fill(); } g.fillStyle = '#ffeb3b'; g.beginPath(); g.arc(x, y, r * .25, 0, 7); g.fill(); } });
}
function heartGeo(THREE) { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(-.15, .25, -.62, .45, -.5, .82); s.bezierCurveTo(-.4, 1.05, -.08, 1.02, 0, .82); s.bezierCurveTo(.08, 1.02, .4, 1.05, .5, .82); s.bezierCurveTo(.62, .45, .15, .25, 0, 0); const gg = new THREE.ShapeGeometry(s, 10); const uv = gg.attributes.uv, p = gg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) + .5, p.getY(i)); return gg; }
function grassGeo(THREE, bend) { const s = new THREE.Shape(); s.moveTo(-.5, 0); s.quadraticCurveTo(-.42, .6, 0, 1); s.quadraticCurveTo(.42, .6, .5, 0); s.lineTo(-.5, 0); const gg = new THREE.ShapeGeometry(s, 8); const p = gg.attributes.position, uv = gg.attributes.uv; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, y * y * bend); uv.setXY(i, p.getX(i) + .5, y); } gg.computeVertexNormals(); return gg; }
/* 할머니 (사람 크기, 앞 = +z) */
function grandma(c) {
  const { THREE, M, box, cyl, sph, at, ctex } = c; const g = new THREE.Group();
  const skin = M(0xf1c9a5, { r: .7 });
  const bootM = M(0xffffff, { r: .35, map: flowerTex(c, '#ffd23f', ['#ff80ab', '#ffffff', '#ff7043'], 18, 9) });
  const pantsM = M(0xffffff, { r: .9, map: flowerTex(c, '#8e63c9', ['#f8bbd0', '#fff59d', '#ffffff'], 34, 7) });
  const vestM = M(0xffffff, { r: .9, map: ctex(64, 64, (q, w, h) => { q.fillStyle = '#a3324a'; q.fillRect(0, 0, w, h); q.strokeStyle = '#7a1f33'; q.lineWidth = 2; for (let i = -64; i < 128; i += 16) { q.beginPath(); q.moveTo(i, 0); q.lineTo(i + 64, 64); q.moveTo(i + 64, 0); q.lineTo(i, 64); q.stroke(); } }, [3, 2]) });
  const shirtM = M(0xfff8e7, { r: .85 });
  const hip = sph(.2, pantsM, 18); hip.scale.set(1.05, .7, .85); hip.position.y = .9; g.add(hip);
  const legs = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .1, .9, 0); g.add(p); p.add(at(cyl(.1, .085, .6, pantsM, 14), 0, -.3, 0)); p.add(at(cyl(.075, .07, .3, bootM, 14), 0, -.72, 0)); p.add(at(box(.11, .07, .26, bootM), 0, -.865, .06)); p.add(at(cyl(.079, .079, .03, M(0xf2b600, { r: .4 }), 14), 0, -.57, 0)); return p; });
  g.add(at(cyl(.17, .2, .5, vestM, 18), 0, 1.15, 0)); g.add(at(cyl(.1, .13, .06, shirtM, 14), 0, 1.42, 0)); g.add(at(cyl(.05, .05, .08, skin, 10), 0, 1.47, 0));
  const head = new THREE.Group(); head.position.y = 1.6; g.add(head);
  head.add(sph(.115, skin, 20));
  const hairM = M(0xcfcfcf, { r: .95 }); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; const yy = .02 + (i % 3) * .03; const rr = .1 - (i % 3) * .015; const cz = Math.cos(a) * rr; if (cz > .07 && yy < .07) continue; head.add(at(sph(.045, hairM, 8), Math.sin(a) * rr, yy + .02, cz - .01)); }
  const strawM = M(0xffffff, { r: .9, map: ctex(64, 64, (q, w, h) => { q.fillStyle = '#e8c872'; q.fillRect(0, 0, w, h); q.strokeStyle = '#c9a24c'; q.lineWidth = 2; for (let i = 0; i < 64; i += 5) { q.beginPath(); q.moveTo(0, i); q.lineTo(64, i); q.stroke(); } }) });
  const hat = new THREE.Group(); hat.position.set(0, .085, -.01); hat.rotation.x = -.12; head.add(hat); hat.add(cyl(.25, .25, .012, strawM, 30)); hat.add(at(cyl(.11, .12, .09, strawM, 20), 0, .045, 0)); hat.add(at(cyl(.122, .122, .025, M(0xe53935, { r: .7 }), 20), 0, .02, 0));
  const dk = M(0x3b2a20); for (const k of [-1, 1]) { const e = new THREE.Mesh(new THREE.TorusGeometry(.02, .005, 5, 10, Math.PI), dk); e.position.set(k * .042, .012, .108); head.add(e); const gl = new THREE.Mesh(new THREE.TorusGeometry(.032, .005, 5, 16), M(0x8d6e63, { r: .5 })); gl.position.set(k * .044, .01, .112); head.add(gl); head.add(at(sph(.02, M(0xff9e8a, { r: .9 }), 8), k * .07, -.03, .09)); }
  head.add(at(box(.025, .006, .006, M(0x8d6e63)), 0, .014, .118)); head.add(at(sph(.017, skin, 8), 0, -.012, .116));
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(.028, .006, 5, 10, Math.PI), M(0xb5413a)); mouth.position.set(0, -.048, .104); mouth.rotation.z = Math.PI; head.add(mouth);
  const arm = (k, rx, rz, fx) => { const p = new THREE.Group(); p.position.set(k * .22, 1.36, 0); p.rotation.set(rx, 0, rz); g.add(p); p.add(at(sph(.055, shirtM, 10), 0, 0, 0)); p.add(at(cyl(.052, .045, .3, shirtM, 10), 0, -.15, 0)); const f = new THREE.Group(); f.position.y = -.3; f.rotation.x = fx; p.add(f); f.add(at(cyl(.04, .035, .26, skin, 10), 0, -.13, 0)); f.add(at(sph(.045, skin, 10), 0, -.28, 0)); return { p, f }; };
  const armR = arm(-1, -1.0, 0, -.3), armL = arm(1, -.15, .22, -.7);
  const can = new THREE.Group(); can.position.set(-.22, 1.12, .52); can.rotation.x = .6; g.add(can);
  const red = M(0xe53935, { r: .4 }); can.add(at(cyl(.1, .11, .22, red, 20), 0, -.16, 0)); can.add(at(cyl(.1, .1, .015, M(0xc62828, { r: .4 }), 20), 0, -.05, 0));
  const hd = new THREE.Mesh(new THREE.TorusGeometry(.075, .014, 6, 16, Math.PI), red); hd.rotation.y = Math.PI / 2; hd.position.y = -.03; can.add(hd);
  can.add(rod(c, [0, -.22, .08], [0, -.06, .4], .018, red));
  const rose = new THREE.Group(); rose.position.set(0, -.05, .42); can.add(rose); const rs = cyl(.05, .025, .04, M(0xb71c1c, { r: .4 }), 16); rs.rotation.x = Math.PI / 2 - .4; rose.add(rs);
  return { g, head, legs, armR, armL, can, rose, mouth };
}
function bee(c) {
  const { THREE, M, sph, at, ctex } = c; const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const stT = ctex(64, 128, (q, w, h) => { for (let i = 0; i < 8; i++) { q.fillStyle = i % 2 ? '#2b1d12' : '#ffc928'; q.fillRect(0, i * h / 8, w, h / 8 + 1); } for (let i = 0; i < 500; i++) { q.fillStyle = 'rgba(255,255,255,.12)'; q.fillRect(Math.random() * w, Math.random() * h, 1, 2); } });
  const ab = sph(.85, M(0xffffff, { r: .95, map: stT }), 28); ab.rotation.x = Math.PI / 2; ab.scale.set(1, 1.25, .92); ab.position.set(0, 1.25, -.75); body.add(ab);
  body.add(at(sph(.64, M(0xf6b21a, { r: 1 }), 22), 0, 1.45, .3));
  const head = new THREE.Group(); head.position.set(0, 1.45, 1.0); body.add(head); head.add(sph(.47, M(0x3b2a1e, { r: .8 }), 22));
  const wM = M(0xffffff, { r: .2 }), bk = M(0x111111, { r: .2 });
  for (const k of [-1, 1]) { head.add(at(sph(.17, wM, 14), k * .21, .14, .33)); head.add(at(sph(.095, bk, 10), k * .21, .14, .46)); head.add(at(sph(.03, M(0xffffff, { e: 0xffffff, ei: .8 }), 6), k * .21 + .04, .19, .53)); head.add(at(sph(.06, M(0xff8a80, { r: .9 }), 8), k * .3, -.08, .36)); head.add(rod(c, [k * .12, .35, .15], [k * .26, .8, .4], .03, bk)); head.add(rod(c, [k * .26, .8, .4], [k * .42, .92, .72], .028, bk)); head.add(at(sph(.06, bk, 8), k * .42, .92, .72)); }
  const sm2 = new THREE.Mesh(new THREE.TorusGeometry(.1, .022, 6, 12, Math.PI), M(0xffc928)); sm2.position.set(0, -.14, .42); sm2.rotation.z = Math.PI; head.add(sm2);
  const wingT = ctex(128, 64, (q, w, h) => { q.clearRect(0, 0, w, h); q.fillStyle = 'rgba(230,245,255,.75)'; q.beginPath(); q.ellipse(w / 2, h / 2, w / 2 - 2, h / 2 - 2, 0, 0, 7); q.fill(); q.strokeStyle = 'rgba(120,140,160,.6)'; q.lineWidth = 2; q.stroke(); q.beginPath(); q.moveTo(4, h / 2); q.lineTo(w - 10, h / 2 - 6); q.moveTo(30, h / 2); q.lineTo(80, 8); q.moveTo(30, h / 2); q.lineTo(80, h - 8); q.stroke(); });
  const wMat = new THREE.MeshStandardMaterial({ map: wingT, transparent: true, side: THREE.DoubleSide, roughness: .2, depthWrite: false });
  const wings = []; for (const k of [-1, 1]) for (const [L, zz] of [[1.2, .45], [.8, .1]]) { const p = new THREE.Group(); p.position.set(k * .35, 1.95, zz); body.add(p); const wg = new THREE.Mesh(new THREE.PlaneGeometry(L, L * .45), wMat); wg.rotation.x = -Math.PI / 2; wg.rotation.z = k * -.35; wg.position.set(k * L * .48, .02, -L * .2); p.add(wg); p.userData.k = k; wings.push(p); }
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const z0 = .45 - i * .3; body.add(rod(c, [k * .3, 1.0, z0], [k * .7, .6, z0 + .1], .05, bk)); body.add(rod(c, [k * .7, .6, z0 + .1], [k * .8, 0, z0 + .25], .04, bk)); if (i === 2) body.add(at(sph(.14, M(0xffa726, { r: .9 }), 10), k * .72, .55, z0 + .1)); }
  { const bm3 = c.MD && c.MD('beeB'); if (bm3) { body.children.slice().forEach(o => { if (o.userData.k === undefined) o.visible = false; }); body.add(bm3); } } return { g, body, wings, head };
}
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function frog(c) { const m = c.MD && c.MD('frogBig'); if (!m) return frogOld(c); const g = new c.THREE.Group(); g.add(m); const th = c.byName(m, 'tailthroat'); return { g, throat: { scale: { set(x, y, z) { th.scale.set(x, y / .8, z / .6); } } } }; }
function frogOld(c) {
  const { THREE, M, sph, at } = c; const g = new THREE.Group();
  const gr = M(0x6cc04a, { r: .45 }), pale = M(0xeef7c8, { r: .7 });
  const b = sph(1, gr, 24); b.scale.set(1.15, .85, 1.1); b.position.y = 1.0; g.add(b);
  const bl = sph(.85, pale, 20); bl.scale.set(1, .9, .7); bl.position.set(0, .9, .45); g.add(bl);
  const hb = sph(.85, gr, 20); hb.scale.set(1.1, .7, .95); hb.position.set(0, 1.55, .35); g.add(hb);
  for (const k of [-1, 1]) { g.add(at(sph(.36, gr, 16), k * .5, 2.02, .5)); g.add(at(sph(.27, M(0xffffff, { r: .2 }), 14), k * .5, 2.08, .72)); g.add(at(sph(.14, M(0x111111, { r: .2 }), 10), k * .5, 2.1, .93)); g.add(at(sph(.04, M(0xffffff, { e: 0xffffff, ei: .8 }), 6), k * .5 + .05, 2.16, 1.02)); g.add(at(sph(.13, M(0xff8a80, { r: .9 }), 8), k * .78, 1.45, .88));
    g.add(rod(c, [k * .6, 1.0, .6], [k * .78, .12, 1.05], .13, gr)); const ft = sph(.22, gr, 10); ft.scale.set(1.3, .35, 1.2); ft.position.set(k * .8, .06, 1.18); g.add(ft);
    const th = sph(.6, gr, 14); th.scale.set(.7, .55, 1.2); th.position.set(k * 1.0, .58, -.35); g.add(th); const bf = sph(.28, gr, 10); bf.scale.set(1.2, .3, 1.6); bf.position.set(k * 1.12, .07, .4); g.add(bf); }
  const mo = new THREE.Mesh(new THREE.TorusGeometry(.62, .045, 6, 20, Math.PI), M(0x2e5e1e)); mo.scale.y = .45; mo.position.set(0, 1.42, 1.0); mo.rotation.z = Math.PI; g.add(mo);
  const throat = sph(.48, pale, 14); throat.position.set(0, 1.12, .92); throat.scale.set(1, .8, .6); g.add(throat);
  return { g, throat };
}
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function snail(c) { const m = c.MD && c.MD('snail'); if (!m) return snailOld(c); const g = new c.THREE.Group(); g.add(m); return { g, bd: { scale: { set z(v) { m.scale.z = v / 2.4; }, get z() { return m.scale.z * 2.4; } } } }; }
function snailOld(c) {
  const { THREE, M, sph, at, ctex } = c; const g = new THREE.Group(); const bm = M(0xd7ccc8, { r: .5 });
  const bd = sph(.5, bm, 16); bd.scale.set(.8, .5, 2.4); bd.position.set(0, .3, 0); g.add(bd); g.add(at(sph(.4, bm, 14), 0, .55, 1.0));
  for (const k of [-1, 1]) { g.add(rod(c, [k * .12, .8, 1.05], [k * .25, 1.4, 1.25], .05, bm)); g.add(at(sph(.09, M(0x222222), 8), k * .25, 1.43, 1.27)); }
  const sT = ctex(128, 128, (q, w, h) => { q.fillStyle = '#c77d3a'; q.fillRect(0, 0, w, h); q.strokeStyle = '#7a3f14'; q.lineWidth = 7; q.beginPath(); for (let t = 0; t < 22; t += .1) { const r = t * 2.8; q.lineTo(w / 2 + Math.cos(t) * r, h / 2 + Math.sin(t) * r); } q.stroke(); });
  const sh = sph(.85, M(0xffffff, { r: .5, map: sT }), 24); sh.scale.set(.75, 1, 1); sh.rotation.y = Math.PI / 2; sh.position.set(0, 1.0, -.3); g.add(sh);
  return { g, bd };
}
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function strawberry(c) { const m = c.MD && c.MD('berry'); if (!m) return strawberryOld(c); const g = new c.THREE.Group(); g.add(m); return g; }
function strawberryOld(c) {
  const { THREE, M, sph, at, ctex } = c; const g = new THREE.Group();
  const geo = new THREE.SphereGeometry(1, 26, 18); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 0) { const f = 1 + y * .55; p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * f); p.setY(i, y * 1.25); } } geo.computeVertexNormals();
  const bT = ctex(128, 128, (q, w, h) => { q.fillStyle = '#e53935'; q.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const x = (i * 23 + Math.floor(i / 6) * 11) % w, y = (Math.floor(i / 6) * 9 + (i % 6) * 3 + (i % 2) * 4) % h; q.fillStyle = '#ffeb3b'; q.beginPath(); q.ellipse(x, y, 2.2, 3.2, 0, 0, 7); q.fill(); } });
  const be = new THREE.Mesh(geo, M(0xffffff, { r: .4, map: bT })); be.scale.setScalar(1.15); be.position.y = 1.3; be.rotation.z = .25; g.add(be);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const l = sph(.4, M(0x43a047, { r: .7 }), 8); l.scale.set(.35, .12, 1); l.position.set(Math.sin(a) * .45 - .3, 2.35, Math.cos(a) * .45); l.rotation.y = a; g.add(l); }
  g.add(rod(c, [-.3, 2.3, 0], [-.45, 2.9, 0], .08, M(0x388e3c)));
  return g;
}
function lettuce(c, s = 1, col = 0x8bc34a) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(col, { r: .8, side: THREE.DoubleSide }), m2 = M(0xb5dd72, { r: .8, side: THREE.DoubleSide });
  for (let i = 0; i < 11; i++) { const a = i * 2.4; const lf = new THREE.Mesh(new THREE.SphereGeometry(3, 12, 8, 0, Math.PI * .7, 0, Math.PI * .55), i % 2 ? m : m2); lf.position.y = 1 + (i % 4) * .5; lf.rotation.set(-.2 - (i % 3) * .15, a, 0); lf.scale.set(1 - i * .04, 1.4, 1 - i * .04); g.add(lf); }
  g.scale.setScalar(s); return g; }
function daisy(c, h, col = 0xffffff) { const { THREE, M, sph, cyl, at } = c; const g = new THREE.Group(); g.add(rod(c, [0, 0, 0], [.3, h, .2], .14, M(0x558b2f, { r: .8 }))); const hd = new THREE.Group(); hd.position.set(.3, h, .2); hd.rotation.x = -.6; g.add(hd); hd.add(at(cyl(.55, .55, .25, M(0xffc107, { r: .8 }), 16), 0, 0, 0)); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const p = sph(.5, M(col, { r: .7 }), 8); p.scale.set(.32, .08, 1); p.position.set(Math.sin(a) * 1.0, 0, Math.cos(a) * 1.0); p.rotation.y = a; hd.add(p); } return g; }
function house(c) {
  const { THREE, M, box, cyl, sph, at, ctex } = c; const g = new THREE.Group();
  const wood = M(0x8d5a36, { r: .8 }), plaster = M(0xf4efe2, { r: .95 }), stone = M(0xb0a99a, { r: 1 });
  g.add(at(box(11, .5, 6, stone), 0, .25, 0));
  g.add(at(box(9.4, 2.6, 4.6, plaster), 0, 1.8, -.4));
  for (const x of [-4.6, -2.3, 0, 2.3, 4.6]) g.add(at(box(.22, 2.6, .22, wood), x, 1.8, 1.9));
  const dT = ctex(64, 96, (q, w, h) => { q.fillStyle = '#fbf5e6'; q.fillRect(0, 0, w, h); q.strokeStyle = '#8d5a36'; q.lineWidth = 3; q.strokeRect(1, 1, w - 2, h - 2); for (let x = 12; x < w; x += 12) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x, h); q.stroke(); } for (let y = 16; y < h; y += 16) { q.beginPath(); q.moveTo(0, y); q.lineTo(w, y); q.stroke(); } });
  for (const x of [-3.45, -1.15, 1.15, 3.45]) g.add(at(box(1.9, 2.2, .06, M(0xffffff, { r: .9, map: dT })), x, 1.65, 1.86));
  g.add(at(box(9.8, .35, 1.6, wood), 0, .68, 2.4));
  const roofT = ctex(64, 64, (q, w, h) => { q.fillStyle = '#4f5b66'; q.fillRect(0, 0, w, h); q.fillStyle = '#3a434c'; for (let x = 0; x < w; x += 8) q.fillRect(x, 0, 3, h); }, [8, 2]);
  const rM = M(0xffffff, { r: .8, map: roofT });
  for (const k of [-1, 1]) { const r = box(12.6, .3, 4.4, rM); r.position.set(0, 3.95, k * 1.55 - .4); r.rotation.x = k * .52; g.add(r); }
  { const rg = at(cyl(.28, .28, 12.8, rM, 10), 0, 5.05, -.4); rg.rotation.z = Math.PI / 2; g.add(rg); }
  const jar = M(0x5d3a1f, { r: .25 }); g.add(at(box(3, .3, 1.8, stone), -7.4, .15, 2.2)); [[-8.3, 1.9, 1], [-7.4, 2.2, .85], [-6.5, 1.9, .9], [-7.9, 2.7, .7], [-6.9, 2.7, .75]].forEach(([x, z, s]) => { const j = sph(.5 * s, jar, 16); j.scale.y = 1.2; j.position.set(x, .3 + .55 * s, z); g.add(j); g.add(at(cyl(.32 * s, .36 * s, .12, jar, 14), x, .3 + 1.15 * s, z)); });
  return g;
}
function buildGarden(c) {
  const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c;
  const W = new THREE.Group(); scene.add(W);
  let seed = 11; const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // 하늘 (W 밖)
  const sky = new THREE.Mesh(new THREE.SphereGeometry(70, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, depthWrite: false, map: ctex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3f8fe0'); gr.addColorStop(.32, '#78b9f0'); gr.addColorStop(.5, '#d9eefa'); gr.addColorStop(.52, '#e8f2df'); gr.addColorStop(1, '#a3c27a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }) }));
  sky.renderOrder = -2; scene.add(sky);
  const sunDir = new THREE.Vector3(-20, 40, 30).normalize();
  const sunS = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(c, '255,250,225'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sunS.scale.setScalar(22); sunS.position.copy(sunDir).multiplyScalar(62); sunS.renderOrder = -1; scene.add(sunS);
  const cloudT = ctex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const x = 40 + i * 22, y = 70 - Math.sin(i / 8 * Math.PI) * 26, r = 26 + Math.sin(i / 8 * Math.PI) * 18; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
  [[-40, 30, -40], [30, 34, -48], [55, 26, 10], [-55, 28, 15], [5, 40, 55]].forEach(([x, y, z], i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudT, transparent: true, depthWrite: false })); s.scale.set(26 + i * 3, 13 + i, 1); s.position.set(x, y, z); s.renderOrder = -1; scene.add(s); });
  scene.add(new THREE.HemisphereLight(0xd8efff, 0x8a6a40, .95)); scene.add(new THREE.AmbientLight(0xffffff, .22));
  const dl = new THREE.DirectionalLight(0xfff2d8, 2.1); dl.position.copy(sunDir).multiplyScalar(50); scene.add(dl);
  // 땅
  const soil = new THREE.Mesh(new THREE.CircleGeometry(61, 72), M(0xffffff, { r: 1, map: soilTex(c, [16, 16], [146, 104, 64], 90) })); soil.rotation.x = -Math.PI / 2; soil.position.set(GX, 0, GZ); W.add(soil);
  const yard = new THREE.Mesh(new THREE.CircleGeometry(2600, 72), M(0xffffff, { r: 1, map: ctex(128, 128, (g, w, h) => { g.fillStyle = '#86ad55'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = ['#6f9a42', '#9cc266', '#7ea64c', '#a8c97a'][i % 4]; g.fillRect((i * 37 + (i >> 4) * 7) % w, (i * 53 + (i >> 3) * 5) % h, 2, 5); } }, [220, 220]) })); yard.rotation.x = -Math.PI / 2; yard.position.y = -.1; W.add(yard);
  // 풀잎 숲
  const gG = [grassGeo(THREE, .25), grassGeo(THREE, .45), grassGeo(THREE, .7)];
  const gM = ['#3f7d2a', '#4f9a33', '#5fae3c'].map(cc => new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .8, map: ctex(16, 64, (g, w, h) => { const gr = g.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, '#2c5a1c'); gr.addColorStop(1, cc); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(w / 2 - 1, 0, 2, h); }) }));
  const blades = [];
  const blade = (x, z, h, w) => { const i = blades.length % 3; const b = new THREE.Mesh(gG[i], gM[(i + (x > 0 ? 1 : 0)) % 3]); b.scale.set(w, h, h); b.position.set(x, 0, z); b.rotation.y = rng() * Math.PI * 2; b.userData.rz = (rng() - .5) * .25; b.rotation.z = b.userData.rz; W.add(b); blades.push(b); };
  for (let n = 0; n < 900 && blades.length < 190; n++) { const x = (rng() - .5) * 46, z = (rng() - .5) * 46; const m = Math.max(Math.abs(x), Math.abs(z)); if (m < 9.9 || m > 23) continue; if (Math.abs(x) < 4.8 && z > 8 && z < 17) continue; if (Math.abs(x - SFX) < 3.2 && z < -9 && z > -17) continue; blade(x, z, 3.5 + rng() * 7.5, .55 + rng() * .45); }
  for (let n = 0; n < 600 && blades.length < 260; n++) { const a = rng() * Math.PI * 2, d = 24 + rng() * 30; const x = GX + Math.cos(a) * d, z = GZ + Math.sin(a) * d; if (Math.hypot(x - GMX, z - GMZ) < 9) continue; blade(x, z, 5 + rng() * 9, .7 + rng() * .5); }
  [[-8.7, -1.5], [8.7, 1.9], [-3.6, -8.7], [4.3, 8.7], [-8.6, -7.9]].forEach(([x, z]) => { for (let k = 0; k < 4; k++) blade(x + (rng() - .5) * .7, z + (rng() - .5) * .7, 2.6 + rng() * 3, .5 + rng() * .3); col(x, z, .6); });
  // 조약돌
  const pebM = [M(0xa39e95, { r: .8 }), M(0x8f877c, { r: .8 }), M(0xb8ad9b, { r: .8 })];
  [[-7.6, -8.1, 1.2], [8.2, 8.0, 1.0], [-2.7, 8.6, .7], [3.4, -8.7, .8], [12, -3, 2], [-13, 2, 2.4], [-5, 14, 1.8], [9, 15, 1.6], [-14, -14, 2.2]].forEach(([x, z, r], i) => { const p = sph(r, pebM[i % 3], 18); p.scale.y = .62; p.position.set(x, r * .25, z); W.add(p); if (Math.abs(x) < 9.5 && Math.abs(z) < 9.5) col(x, z, r * .95); });
  // 상추·배추 (멀리)
  [[-30, 14, 1.3, 0x8bc34a], [-36, -14, 1.5, 0x7cb342], [30, 18, 1.3, 0x9ccc65], [-14, 38, 1.6, 0x8bc34a], [36, -4, 1.2, 0x7cb342], [8, 40, 1.4, 0x9ccc65], [-40, 30, 1.7, 0x8bc34a]].forEach(([x, z, s, cc]) => { const l = lettuce(c, s, cc); l.position.set(x, 0, z); W.add(l); });
  // 꽃들 (데이지·민들레·보라색 쪼꼬미 꽃)
  [[-11.5, -4, 7], [12.5, -10.5, 6.5], [-12.5, 9.5, 6], [11.5, 12, 7.5]].forEach(([x, z, h]) => { const d = daisy(c, h); d.position.set(x, 0, z); d.rotation.y = Math.atan2(-x, -z); W.add(d); });
  { const dd = daisy(c, 9, 0xffd54f); dd.position.set(-11, 0, -12); dd.rotation.y = .7; W.add(dd); }
  const puff = new THREE.Group(); puff.position.set(10.8, 0, 5.5); W.add(puff); puff.add(rod(c, [0, 0, 0], [-.4, 9, 0], .12, M(0x689f38))); puff.add(at(sph(1.4, M(0xffffff, { t: true, op: .55, r: 1, map: ctex(64, 64, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#cfd8dc'; for (let i = 0; i < 40; i++) { g.beginPath(); g.moveTo(32, 32); g.lineTo(32 + Math.cos(i) * 32, 32 + Math.sin(i) * 32); g.stroke(); } }) }), 20), -.4, 9.2, 0));
  const bell = new THREE.Group(); bell.position.set(-12.5, 0, 3); W.add(bell); bell.add(rod(c, [0, 0, 0], [.5, 12, 0], .14, M(0x558b2f)));
  for (let i = 0; i < 4; i++) { const y = 7.5 + i * 1.3, x = .3 + (i % 2 ? .9 : -.6); bell.add(rod(c, [.35, y + .5, 0], [x, y + .2, 0], .05, M(0x558b2f))); const b = new THREE.Mesh(new THREE.ConeGeometry(.6, 1.1, 12, 1, true), M(0x9c4dcc, { r: .6, side: THREE.DoubleSide })); b.position.set(x, y - .35, 0); bell.add(b); }
  // 해바라기
  const sf = new THREE.Group(); sf.position.set(SFX, 0, SFZ); W.add(sf);
  const stM2 = M(0x6a9f35, { r: .8 }); const stem = cyl(.55, .8, SFH - 1, stM2, 16); stem.position.set(0, (SFH - 1) / 2, -1.7); sf.add(stem); sf.add(rod(c, [0, SFH - 1.6, -1.7], [0, SFH - .2, -.9], .55, stM2, 12));
  const hg = heartGeo(THREE), leafM = M(0x5f9e34, { r: .75, side: THREE.DoubleSide });
  [[8, 1], [14, -1], [20, 1], [27, -1], [33, 1]].forEach(([y, k], i) => { const l = new THREE.Mesh(hg, leafM); l.scale.setScalar(6 - i * .5); l.position.set(k * .5, y, -1.7); l.rotation.set(-1.0, k > 0 ? -Math.PI / 2 : Math.PI / 2, 0); l.rotation.order = 'YXZ'; l.rotation.set(-1.1, k * -1.3 + (i % 2) * .4, 0); sf.add(l); });
  const head = new THREE.Group(); head.position.set(0, SFH, .4); head.rotation.x = .35; sf.add(head);
  head.add(at(cyl(4.6, 4.2, 1.0, M(0x5d7a2a, { r: .8 }), 36), 0, 0, -.5)).children;
  head.children[head.children.length - 1].rotation.x = Math.PI / 2;
  const seedT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#4a2f17'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { const a = i * 2.39996, r = Math.sqrt(i) * 4.7; g.fillStyle = i % 3 ? '#6b4423' : '#3a2410'; g.beginPath(); g.ellipse(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r, 3, 2, a, 0, 7); g.fill(); } });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(4.6, 40), M(0xffffff, { r: .9, map: seedT })); disc.position.z = .02; head.add(disc);
  const petM = [M(0xffc107, { r: .6 }), M(0xffa000, { r: .6 })];
  for (let L = 0; L < 2; L++) for (let i = 0; i < 26; i++) { const a = (i + L * .5) / 26 * Math.PI * 2; const p = sph(1, petM[L], 10); p.scale.set(.75, 2.3, .15); p.position.set(Math.cos(a) * (6.3 + L * .3), Math.sin(a) * (6.3 + L * .3), -.15 - L * .15); p.rotation.z = a - Math.PI / 2; head.add(p); }
  const honey = sph(.75, M(0xffb300, { r: .15, e: 0xff8f00, ei: .55, t: true, op: .9 }), 20); honey.scale.y = .6; honey.position.set(0, -.3, .5); head.add(honey);
  const honeyGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(c, '255,200,60'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); honeyGlow.scale.setScalar(4.5); honeyGlow.position.set(0, -.3, 1.0); head.add(honeyGlow);
  const sfHold = new THREE.Group(); sfHold.position.set(SFX, 0, -8.8); W.add(sfHold); W.updateMatrixWorld(true); sfHold.attach(sf);
  obj('sunflower', sfHold, [SFX, -7.4], '해바라기', 2.4);
  // 울타리 (개미에게는 거대한 나무 벽)
  const fW = M(0x9c7a54, { r: .9 });
  for (let i = 0; i < 120; i++) { const a = i / 120 * Math.PI * 2; const p = box(2.4, 22 + (i % 3), .7, fW); p.position.set(GX + Math.cos(a) * 60, (22 + (i % 3)) / 2, GZ + Math.sin(a) * 60); p.rotation.y = -a + Math.PI / 2; W.add(p); }
  for (const y of [7, 17]) { const rl = new THREE.Mesh(new THREE.TorusGeometry(59.6, .6, 6, 160), fW); rl.rotation.x = Math.PI / 2; rl.position.set(GX, y, GZ); W.add(rl); }
  // 할머니 (쿵쿵 괴물)
  const gm = grandma(c); gm.g.scale.setScalar(K); gm.g.position.set(GMX, 0, GMZ); gm.g.rotation.y = GMY; W.add(gm.g);
  W.updateMatrixWorld(true); const rainO = new THREE.Vector3(); gm.rose.getWorldPosition(rainO); const headW = new THREE.Vector3(); gm.head.getWorldPosition(headW);
  const bubT = ctex(512, 200, () => { }); const drawBub = (txt, sub) => redraw(bubT, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.strokeStyle = '#8d6e63'; g.lineWidth = 6; g.beginPath(); g.ellipse(w / 2, 86, 240, 78, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(w / 2 - 30, 158); g.lineTo(w / 2 - 60, 196); g.lineTo(w / 2 + 10, 160); g.fill(); TXT(g, txt, w / 2, sub ? 70 : 86, 46, '#5d4037'); if (sub) TXT(g, sub, w / 2, 118, 30, '#8d6e63'); });
  drawBub('우리 강아지~ 어디 있니~?', '(쿵! 쿵!)');
  const bubble = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubT, transparent: true, depthWrite: false })); bubble.scale.set(18, 7, 1); bubble.position.set(headW.x - 6, headW.y + 9, headW.z + 4); W.add(bubble);
  const dropM = new THREE.MeshBasicMaterial({ color: 0xb3e5fc, transparent: true, opacity: .75 });
  const drops = []; for (let i = 0; i < 60; i++) { const d = box(.08, 1.1, .08, dropM); d.userData = { ph: rng(), a: rng() * Math.PI * 2, s: .3 + rng() * .7 }; d.visible = false; W.add(d); drops.push(d); }
  const ripM = new THREE.MeshBasicMaterial({ color: 0xe1f5fe, transparent: true, opacity: .7, side: THREE.DoubleSide, depthWrite: false });
  const ripples = []; for (let i = 0; i < 8; i++) { const rp = new THREE.Mesh(new THREE.RingGeometry(.3, .38, 24), ripM.clone()); rp.rotation.x = -Math.PI / 2; rp.userData = { ph: i / 8, x: rainO.x + (rng() - .5) * 3.2, z: rainO.z + (rng() - .5) * 3.2 }; rp.position.set(rp.userData.x, .05, rp.userData.z); W.add(rp); ripples.push(rp); }
  // 개미 굴 입구 흙더미 (개미 마을로 돌아가기)
  const soilM = M(0xffffff, { r: 1, map: soilTex(c, [3, 2], [150, 106, 66], 70) });
  const mound = sph(4.2, soilM, 30); mound.scale.set(1.15, .5, .85); mound.position.set(0, -.3, 12.4); W.add(mound);
  for (let i = 0; i < 26; i++) { const a = i * 2.4, d = 3.6 + (i % 5) * .5; const gr = sph(.18 + (i % 3) * .08, soilM, 8); gr.position.set(Math.cos(a) * d * 1.1, .1, 12.4 + Math.sin(a) * d * .8); if (gr.position.z < 8.4) continue; W.add(gr); }
  const backG = new THREE.Group(); backG.position.set(0, 0, 8.8); W.add(backG);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(1.15, 28), M(0x1a0d05, { r: 1 })); hole.position.set(0, 1.05, .78); hole.lookAt(0, 2.4, -3); backG.add(hole);
  const hrim = new THREE.Mesh(new THREE.TorusGeometry(1.15, .16, 8, 28), soilM); hrim.position.copy(hole.position); hrim.quaternion.copy(hole.quaternion); backG.add(hrim);
  obj('back', backG, [0, 7.4], '개미 마을로 내려가기', 2.0);
  // 띠띠와 정찰 개미
  const titi = ant(c, { s: .85, col: 0xc0602a, scarf: 0xffd54f }); titi.g.position.set(-1.8, 0, 7.4); titi.g.rotation.y = 2.76; W.add(titi.g); col(-1.8, 7.4, .7);
  obj('titi', titi.g, [-1.0, 6.2], '개미 띠띠', 2.0);
  const scouts = [[1.6, 9.7, Math.PI], [-3.4, 9.3, Math.PI - .3]].map(([x, z, ry]) => { const A = ant(c, { s: .6 }); A.g.position.set(x, .15, z); A.g.rotation.y = ry; W.add(A.g); return A; });
  // 괴물 조사 게시판
  const board = new THREE.Group(); board.position.set(2.3, 0, 7.5); board.rotation.y = Math.PI; W.add(board);
  for (const k of [-1, 1]) board.add(rod(c, [k * .75, 0, 0], [k * .8, 2.7, 0], .07, M(0x6d4c33, { r: .9 })));
  const bd = screen(c, 2.1, 1.6, 512, 384, (g, w, h) => { g.fillStyle = '#9ccc65'; g.beginPath(); g.ellipse(w / 2, h / 2, w / 2 - 4, h / 2 - 4, 0, 0, 7); g.fill(); g.strokeStyle = '#689f38'; g.lineWidth = 5; g.beginPath(); g.moveTo(20, h / 2); g.lineTo(w - 20, h / 2); g.stroke(); TXT(g, '괴물 조사', w / 2, 58, 52, '#33691e'); TXT(g, '쿵! 쿵!', 130, 150, 46, '#bf360c'); TXT(g, '쏴아아~', 370, 150, 46, '#0277bd'); TXT(g, '사각사각', 150, 250, 44, '#4e342e'); TXT(g, '"강아지"를 찾는 괴물??', 330, 320, 30, '#33691e'); g.fillStyle = '#4e342e'; g.font = '60px Jua, sans-serif'; g.fillText('?', 400, 245); }, { transparent: true, alphaTest: .5 });
  bd.position.set(0, 1.85, .06); board.add(bd); const bdB = new THREE.Mesh(new THREE.CircleGeometry(1, 32), M(0x7cb342, { r: .8 })); bdB.scale.set(1.04, .79, 1); bdB.rotation.y = Math.PI; bdB.position.set(0, 1.85, .04); board.add(bdB); col(2.3, 7.5, .5);
  obj('board', board, [1.8, 6.2], '괴물 조사 게시판', 2.0);
  // 꿀벌 붕붕이
  const bz = bee(c); bz.g.position.set(-5.0, 0, -4.2); bz.g.rotation.y = .785; W.add(bz.g); col(-5.0, -4.2, 1.5);
  const pad = new THREE.Mesh(hg, M(0x7cb342, { r: .8, side: THREE.DoubleSide })); pad.scale.setScalar(3.6); pad.rotation.x = -Math.PI / 2; pad.position.set(-5.0, .05, -2.6); pad.rotation.z = Math.PI; W.add(pad);
  obj('bee', bz.g, [-3.4, -2.6], '꿀벌 붕붕이', 2.4);
  // 토끼풀
  const clover = new THREE.Group(); clover.position.set(4.8, 0, -5.6); W.add(clover); col(4.8, -5.6, 1.3);
  const clT = ctex(64, 64, (g, w, h) => { g.fillStyle = '#4c9a2a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(220,240,200,.7)'; g.lineWidth = 4; g.beginPath(); g.moveTo(10, 40); g.lineTo(32, 30); g.lineTo(54, 40); g.stroke(); });
  const clM = M(0xffffff, { r: .75, map: clT, side: THREE.DoubleSide }), stM = M(0x6a9f3a, { r: .8 });
  [[.6, -.6, 3.4], [-.7, -.2, 2.9], [.2, .8, 2.5], [1.2, .5, 3.1], [-.3, -1.3, 3.7]].forEach(([x, z, h], i) => { clover.add(rod(c, [x, 0, z], [x + .1, h, z], .07, stM)); for (let k = 0; k < 3; k++) { const l = new THREE.Mesh(hg, clM); l.scale.setScalar(1.15); l.rotation.order = 'YXZ'; l.rotation.set(-1.25, k * 2.09 + i, 0); l.position.set(x + .1, h, z); clover.add(l); } });
  const flT = ctex(64, 64, (g, w, h) => { g.fillStyle = '#fbfbf2'; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = i % 3 ? '#ffffff' : '#f3e6ef'; g.beginPath(); g.ellipse((i * 13) % w, (i * 29) % h, 3, 6, i, 0, 7); g.fill(); } });
  [[-.6, 2.1, 1.0, .6], [.9, 2.6, -.2, .5], [-1.3, 1.8, -.4, .45]].forEach(([x, y, z, r]) => { clover.add(rod(c, [x - .05, 0, z], [x, y, z], .05, stM)); clover.add(at(sph(r, M(0xffffff, { r: .9, map: flT }), 16), x, y + r * .6, z)); });
  const drop = sph(.18, M(0xffca28, { r: .1, e: 0xff8f00, ei: .5, t: true, op: .9 }), 10); drop.position.set(-.35, 2.5, 1.45); clover.add(drop);
  const lady = new THREE.Group(); lady.position.set(1.4, 3.12, .9); clover.add(lady); const ldT = ctex(64, 64, (g) => { g.fillStyle = '#e53935'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#111'; for (const [x, y] of [[16, 16], [48, 18], [20, 44], [44, 46], [32, 30], [10, 32], [54, 34]]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } g.fillRect(31, 0, 2, 64); });
  const ldb = new THREE.Mesh(new THREE.SphereGeometry(.35, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0xffffff, { r: .3, map: ldT })); lady.add(ldb); lady.add(at(sph(.14, M(0x111111), 8), 0, .05, .34));
  obj('clover', clover, [3.3, -3.5], '토끼풀 꽃', 2.6);
  // 청개구리 개굴이
  const stone = sph(1.6, pebM[0], 16); stone.scale.set(1.1, .3, 1); stone.position.set(-6.9, .1, 2.2); W.add(stone);
  const fr = frog(c); fr.g.position.set(-6.9, .45, 2.2); fr.g.rotation.y = 1.78; W.add(fr.g); col(-6.9, 2.2, 1.5);
  const fp = new THREE.Mesh(new THREE.CircleGeometry(1.2, 24), M(0x8fcbe8, { r: .05, m: .1, t: true, op: .8 })); fp.rotation.x = -Math.PI / 2; fp.position.set(-7.6, .03, 4.4); W.add(fp);
  obj('frog', fr.g, [-4.9, 1.8], '청개구리 개굴이', 2.4);
  // 커다란 장화 발자국
  const fpG = new THREE.Group(); fpG.position.set(6.8, 0, -7.9); W.add(fpG);
  const solT = ctex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(70,45,25,.85)'; g.beginPath(); g.ellipse(70, 64, 64, 54, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(200, 64, 50, 42, 0, 0, 7); g.fill(); g.fillRect(70, 34, 130, 60); for (let i = 0; i < 9; i++) { const x = 30 + (i * 26) % 210, y = 36 + (i * 37) % 60; g.fillStyle = 'rgba(160,120,80,.9)'; for (let p = 0; p < 5; p++) { const a = p / 5 * Math.PI * 2; g.beginPath(); g.ellipse(x + Math.cos(a) * 6, y + Math.sin(a) * 6, 5, 3, a, 0, 7); g.fill(); } } });
  const sole = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 4.2), new THREE.MeshStandardMaterial({ map: solT, transparent: true, depthWrite: false, roughness: 1 })); sole.rotation.set(-Math.PI / 2, 0, .5); sole.position.set(1.4, .03, -1.0); fpG.add(sole);
  const hitFp = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); hitFp.rotation.x = -Math.PI / 2; hitFp.position.set(.6, .05, -.3); fpG.add(hitFp);
  obj('boots', fpG, [6.6, -6.2], '커다란 발자국', 2.2);
  // 웅덩이 (쏴아아 비)
  const pud = new THREE.Group(); pud.position.set(7.2, 0, -2.6); W.add(pud);
  const pw = new THREE.Mesh(new THREE.CircleGeometry(1.7, 30), M(0x9fd3f0, { r: .04, m: .15, t: true, op: .82 })); pw.rotation.x = -Math.PI / 2; pw.position.y = .03; pud.add(pw);
  obj('rain', pud, [6.0, -1.0], '물웅덩이', 2.2);
  // 호미 (사각사각)
  const hoe = new THREE.Group(); hoe.position.set(6.3, 0, 5.2); hoe.rotation.y = -.6; W.add(hoe); col(6.3, 5.2, 1.0);
  const iron = M(0x9aa0a6, { r: .45, m: .55, map: ctex(64, 64, (g, w, h) => { g.fillStyle = '#9aa0a6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = i % 2 ? 'rgba(150,90,40,.35)' : 'rgba(255,255,255,.18)'; g.beginPath(); g.arc((i * 23) % w, (i * 37) % h, 2 + i % 5, 0, 7); g.fill(); } }) }), wd = M(0xb07a46, { r: .8 });
  const bs = new THREE.Shape(); bs.moveTo(0, -1.2); bs.quadraticCurveTo(1.6, .6, 1.2, 2.4); bs.lineTo(-1.2, 2.4); bs.quadraticCurveTo(-1.6, .6, 0, -1.2);
  const bl = new THREE.Mesh(new THREE.ExtrudeGeometry(bs, { depth: .14, bevelEnabled: false }), iron); bl.rotation.x = .5; bl.position.set(0, -.2, 0); hoe.add(bl);
  hoe.add(rod(c, [0, 2.1, .9], [.1, 3.6, -.6], .18, iron)); hoe.add(rod(c, [.1, 3.6, -.6], [.3, 6.2, -4.6], .45, wd)); hoe.add(at(cyl(.5, .5, .5, iron, 14), .12, 3.75, -.85));
  for (let i = 0; i < 6; i++) { const f = box(.12, .04, 4.2, M(0x6b4a2c, { r: 1 })); f.position.set(-1.6 + i * .55, .025, 2.6); f.rotation.y = .1; hoe.add(f); }
  obj('hoe', hoe, [4.8, 4.3], '커다란 쇠붙이', 2.2);
  // 딸기 (헛다리)
  const berry = strawberry(c); berry.position.set(-6.4, 0, 6.4); W.add(berry); col(-6.4, 6.4, 1.15);
  obj('berry', berry, [-4.9, 5.4], '커다란 딸기', 2.2);
  // 달팽이
  const sn = snail(c); sn.g.position.set(-3.2, 0, .4); sn.g.rotation.y = Math.PI / 2; W.add(sn.g);
  // 멀리 할머니 집·감나무·언덕 (다시 커졌을 때만 보여요)
  const far = new THREE.Group(); far.visible = false; W.add(far);
  const hs = house(c); hs.scale.setScalar(K); hs.position.set(70, 0, -300); hs.rotation.y = Math.atan2(GX - 70, GZ + 300); far.add(hs);
  const tree = new THREE.Group(); tree.scale.setScalar(K); tree.position.set(-110, 0, -170); far.add(tree); tree.add(rod(c, [0, 0, 0], [.2, 2.2, 0], .18, M(0x6d4c33), 8, .12)); [[0, 2.8, 0, 1.3], [.8, 2.4, .3, .9], [-.7, 2.5, -.2, .9], [.1, 3.5, .2, .8]].forEach(([x, y, z, r]) => tree.add(at(sph(r, M(0x558b2f, { r: .9 }), 12), x, y, z))); for (let i = 0; i < 9; i++) tree.add(at(sph(.11, M(0xff8f00, { r: .4 }), 8), Math.cos(i * 1.7) * 1.1, 2.4 + (i % 3) * .45, Math.sin(i * 1.7) * 1.1));
  [[-1300, -1500, 650, 380], [300, -1800, 800, 460], [1500, -1100, 600, 320], [-1900, -300, 700, 300]].forEach(([x, z, r, h]) => { const hl = new THREE.Mesh(new THREE.ConeGeometry(r, h, 24), M(0x6b9a4a, { r: 1 })); hl.position.set(x, h / 2 - 20, z); far.add(hl); });
  // 마지막: 다시 커졌을 때 발밑의 “고마워”와 개미들
  const endG = new THREE.Group(); endG.visible = false; endG.position.set(GX - Math.sin(YAW_END) * 4 - Math.cos(YAW_END) * 2, 0, GZ - Math.cos(YAW_END) * 4 + Math.sin(YAW_END) * 2); endG.rotation.y = YAW_END; W.add(endG);
  const thx = screen(c, 10, 3.4, 512, 174, (g, w, h) => { g.clearRect(0, 0, w, h); g.font = 'bold 130px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff6df'; g.fillText('고마워 ♥', w / 2, h / 2 + 6); g.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 900; i++) { g.fillStyle = ['#f2c46b', '#ffffff', '#e0a84a', '#fff3d6'][i % 4]; g.fillRect((i * 37) % w, (i * 61) % h, 4, 4); } g.globalCompositeOperation = 'source-over'; }, { transparent: true, depthWrite: false });
  thx.rotation.x = -Math.PI / 2; thx.position.y = .05; endG.add(thx);
  const endAnts = []; [[-4.6, 1.2, 0xc0602a, 0xffd54f], [-2.4, 2.0], [0, 2.3, 0x9c4a22], [2.4, 2.0], [4.6, 1.2, 0x93311a], [5.6, -1.2]].forEach(([x, z, cc, sc], i) => { const A = ant(c, { s: i === 4 ? .9 : .7, col: cc ?? 0x8a3a1c, scarf: sc, crown: i === 4 }); A.g.position.set(x, 0, z); A.g.rotation.y = 0; endG.add(A.g); endAnts.push(A); });
  return { W, gm, rainO, headW, drops, ripples, bubble, drawBub, bee: bz, titi, scouts, fr, sn, blades, honey, honeyGlow, far, endG, endAnts, lady, drop };
}
const FLY_KEYS = (x0, z0) => [[x0, 1.45, z0], [-5.0 + Math.sin(.785) * .35, 2.85, -4.2 + Math.cos(.785) * .35], [-3.6, 9, -5.6], [12, 22, -6], [20, 43, -14], [3 + SFX, 39.6, -5.0], [SFX, 39.0, -5.8]];
const FLY_T = [1.3, 1.6, 2.2, 1.9, 2.2, 1.0];
const LAND_KEYS = [[SFX, 39.0, -5.8], [2.8, 18, -1.0], [GX, 1.45, GZ]], LAND_T = [2.2, 1.8];
const CAM = [[0, null, null], [1.3, -.7, -.1], [2.9, -.9, .1], [5.1, -.15, .78], [7.0, .37, .3], [8.6, .2, .1], [10.2, 0, .03], [12.7, 0, -.05], [14.9, YAW_END, -.4], [16.7, YAW_END, -.5], [19.5, YAW_END, -.55], [21.2, YAW_END - .1, -.2], [22.6, YAW_END - .2, .1]];
const T_HOLD = 10.2, T_LAND = 12.7, T_GROW = 16.7, T_BIG = 21.2;
function curveAt(curve, T, t) { let i = 0, acc = 0; while (i < T.length - 1 && t > acc + T[i]) { acc += T[i]; i++; } let f = Math.min(1, Math.max(0, (t - acc) / T[i])); if (i === 0) f = f * f * (3 - 2 * f) * .5 + f * .5; if (i === T.length - 1) f = 1 - (1 - f) * (1 - f); return curve.getPoint((i + f) / T.length); }
const angLerp = (a, b, u) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * u; };

const room2 = {
  id: 'garden', name: '거인 정원',
  bounds: { type: 'rect', hw: 9, hd: 9 },
  start: { x: 0, z: 6.3, yaw: 0 },
  backStart: { x: .6, z: 6.4, yaw: 0 },
  bg: 0x9fd0f5, exposure: 1.05,
  models: ['ant', 'frogBig', 'snail', 'berry', 'beeB'],
  decoys: ['berry'],
  sparkY: { titi: 1.7, board: 3.0, bee: 3.4, clover: 4.2, frog: 3.4, boots: 1.0, rain: 1.0, hoe: 3.0, sunflower: 2.6 },
  intro: '굴 밖으로 나왔어요! 풀잎이 나무처럼, 해바라기는 탑처럼 커요. 저 멀리에서 쿵! 쿵! 소리가 들려요. 띠띠에게 말을 걸어 봐요.',
  hints: [
    '해바라기 꼭대기까지는 날개 달린 친구가 데려다줄 수 있어요. 꿀벌 붕붕이에게 무엇이 필요한지 들어 봐요.',
    '붕붕이는 배가 고프고 괴물이 무서워요. 개미 마을 곳간에서 가장 많이 담기는 그릇을 골라 와 토끼풀 꽃꿀을 담아요. 괴물 조사 게시판의 소리는 정원에서 찾은 발자국·물웅덩이·쇠붙이와 이어 봐요.',
    '곳간 그릇은 병뚜껑! 병뚜껑을 골라 토끼풀 꽃을 누르면 꿀이 담겨요. 꿀을 골라 붕붕이를 눌러요. 게시판: 쿵! 쿵! → 노란 장화, 쏴아아~ → 물뿌리개, 사각사각 → 호미. 둘 다 하면 붕붕이를 눌러 날아올라요!',
  ],
  build: buildGarden,
  objects: {
    back(a) { const r0 = a.refsOf(0); if (r0) { r0.ride = false; if (r0.W) r0.W.position.set(0, 0, 0); } a.toast('굴을 따라 개미 마을로 내려가요.', 1600); a.goRoom(0); },
    titi(a) {
      if (!a.flag('titi2')) { a.setFlag('titi2'); a.look('띠띠', `<p>"우와, 밖이다! 저기 봐… 저 커다란 게 <b>쿵쿵 괴물</b>이야. 땅을 <b>쿵! 쿵!</b> 울리고, 하늘에서 <b>쏴아아~</b> 비를 쏟고, 흙을 <b>사각사각</b> 긁어!"</p><p>"그리고 계속 <b>‘강아지’</b>를 찾아. 강아지를 잡아가려나 봐. 무서워…"</p><p>"<b>해바라기 꼭대기</b> 꿀은 너무 높아서 걸어서는 못 가. 날개 있는 친구, 꿀벌 <b>붕붕이</b>한테 부탁해 봐!"</p>`, 'titi2'); return; }
      if (a.flag('truth')) { a.toast('띠띠: "괴물이 너희 할머니였구나! 너를 ‘강아지’라고 부르시는 거야? 하하!"', 2600); return; }
      if (!a.flag('beeAsk')) { a.toast('띠띠: "붕붕이는 서쪽 커다란 잎 위에 있어!"', 2000); return; }
      a.toast('띠띠: "그릇은 개미 마을 곳간에 있어. 흙더미 구멍으로 내려가면 돼!"', 2400);
    },
    board(a) {
      if (a.flag('truth')) { a.toast('괴물 조사 끝! 괴물의 정체는 나를 찾는 <b>할머니</b>였어요.', 2200); return; }
      a.lock({ type: 'match', title: '괴물 조사 게시판', intro: `<p>개미 정찰대가 들은 <b>괴물 소리</b>예요. 정원을 둘러보고, 무엇이 내는 소리인지 이어 보세요.</p><p class="small">정원의 커다란 발자국, 물웅덩이, 땅에 꽂힌 쇠붙이를 살펴보면 알 수 있어요.</p>`,
        left: ['🔊 <b>쿵! 쿵!</b> 땅이 흔들려요', '🔊 <b>쏴아아~</b> 비가 쏟아져요', '🔊 <b>사각사각</b> 흙이 긁혀요'], right: ['호미', '노란 장화', '물뿌리개'], answer: [1, 2, 0],
        ok: '맞아요! 소리를 흉내 내는 말과 그 소리를 낸 물건을 모두 찾았어요.', onSolve: () => { a.setFlag('truth'); a.done('board');
          setTimeout(() => a.look('괴물의 정체', `<p>쿵쿵 걷는 <b>노란 꽃무늬 장화</b>, 쏴아아 비를 내리는 <b>빨간 물뿌리개</b>, 사각사각 흙을 고르는 <b>호미</b>…</p><p>그리고 하늘에서 들리는 목소리 “<b>우리 강아지~ 어디 있니~</b>”</p><p class="paper">쿵쿵 괴물은 바로 <b>우리 할머니</b>예요! 할머니는 나를 “우리 강아지”라고 부르세요. 강아지를 잡으러 온 게 아니라 <b>나를 찾고 계셨던 거예요!</b></p><p>띠띠: "뭐어? 괴물이 네 할머니라고? 휴, 다행이다! 붕붕이한테도 알려 주자!"</p>`, 'truth'), 1300); } });
    },
    bee(a, sel) {
      if (a.flag('fly')) return;
      if (sel === 'nectar') { a.take('nectar'); a.setFlag('fed'); a.good(); a.toast(a.flag('truth') ? '붕붕이: "냠냠! 힘이 불끈 솟아! 괴물이 할머니라니 이제 안 무서워. 다시 한 번 누르면 태워 줄게!"' : '붕붕이: "냠냠! 꿀 고마워, 날개에 힘이 솟아! 그런데… 저 쿵쿵 괴물이 너무 무서워. 괴물이 뭔지 알아내 줄래?"', 3600); return; }
      if (sel) { a.toast('붕붕이: "그건 먹을 수 없어… 달콤한 꽃꿀이 먹고 싶어."', 2200); return; }
      if (!a.flag('beeAsk')) { a.setFlag('beeAsk'); a.look('꿀벌 붕붕이', `<p>"윙… 나는 꿀벌 <b>붕붕이</b>. 해바라기 꼭대기까지 태워 달라고? 그러고 싶은데…"</p><p class="paper">① 배가 고파서 날개에 힘이 없어.<br>&nbsp;&nbsp;&nbsp;<b>토끼풀 꽃꿀</b>을 그릇 가득 담아다 줘.<br>② 저 <b>쿵쿵 괴물</b>이 너무 무서워.<br>&nbsp;&nbsp;&nbsp;괴물이 뭔지 알아내 줘.</p><p>띠띠: "그릇이라면 우리 <b>개미 마을 곳간</b>에 있어! 흙더미 구멍으로 내려가자."</p>`, 'bee'); return; }
      const fed = a.flag('fed'), truth = a.flag('truth');
      if (!fed && !truth) { a.toast('붕붕이: "토끼풀 꽃꿀을 가득 담아 와 줘. 그리고 괴물이 뭔지도 알아내 줘…"', 2600); return; }
      if (!fed) { a.toast('붕붕이: "괴물이 할머니라니 다행이야! 그래도 배가 고파서 날 수가 없어… 토끼풀 꽃꿀을 담아 와 줘."', 2800); return; }
      if (!truth) { a.toast('붕붕이: "배는 부른데… 괴물이 무서워서 못 날겠어. 괴물 조사 게시판을 풀어 줘!"', 2600); return; }
      a.setFlag('fly'); ['titi', 'board', 'bee', 'clover', 'frog', 'boots', 'rain', 'hoe', 'sunflower'].forEach(k => a.done(k)); a.good();
      const r = a.refsOf(1); if (r) { r.fe = 0; r.fp0 = null; }
      a.toast('붕붕이 등에 올라탔어요! 꽉 잡아요~ 붕붕붕!', 2600);
      setTimeout(() => a.toast('저기… 커다란 얼굴이 보여요. 우리 할머니예요! “할머니~!” 불러 봐도 내 목소리가 너무 작아서 못 들으시나 봐요.', 4000), 6200);
      setTimeout(() => a.toast('해바라기 꼭대기! 금빛 <b>쑥쑥 꿀</b>을 한 입… 꿀꺽! 달콤해요!', 3200), 10300);
      setTimeout(() => a.toast('몸이 간질간질… 붕붕이가 땅에 살포시 내려 줘요. “고마워, 붕붕아!”', 3200), 13300);
      setTimeout(() => a.toast('쑥… 쑥… 쑥쑥쑥! 몸이 점점 커져요!', 3200), 17000);
      setTimeout(() => a.toast('다시 원래 크기가 되었어요! 발밑에서 개미들이 과자 부스러기로 <b>“고마워”</b>라고 써 놓았어요.', 3400), 20600);
      setTimeout(() => a.toast('할머니: “어머나! 우리 강아지, 여기 있었구나! 할미가 한참 찾았잖니~”', 3800), 23200);
      setTimeout(() => a.win(), 27000);
    },
    clover(a, sel) {
      if (a.has('nectar') || a.flag('fed')) { a.toast('꿀은 벌써 담았어요. 붕붕이에게 가져다줘요!', 2000); return; }
      if (sel === 'cap') { a.take('cap'); a.setFlag('clover'); a.give('nectar', '병뚜껑에 토끼풀 꽃꿀을 쪼르륵~ 가득 담았어요.'); return; }
      if (sel) { a.toast('그걸로는 꽃꿀을 담을 수 없어요.', 1800); return; }
      a.toast(a.flag('beeAsk') ? '하얀 토끼풀 꽃에 꿀이 가득해요. 꿀을 담을 <b>그릇</b>이 필요해요. 개미 마을 곳간에 가 봐요!' : '하얀 토끼풀 꽃이에요. 달콤한 꽃꿀 냄새가 솔솔 나요. 잎 위에 무당벌레도 앉아 있어요.', 2800);
    },
    frog(a) { a.setFlag('frog'); a.look('청개구리 개굴이', `<p>"개굴! 저 커다란 사람? 날마다 아침에 와서 꽃밭을 돌봐. 노란 <b>장화</b>로 쿵! 쿵! 걸어 다니고, 빨간 <b>물뿌리개</b>로 쏴아아~ 물을 줘. 나는 그 물이 정말 시원해!"</p><p>"아까는 <b>호미</b>로 흙을 사각사각 고르더라. 그런데 오늘은 이상하게 계속 ‘<b>우리 강아지~</b>’ 하면서 누굴 찾아. 개굴?"</p>`, 'frog'); },
    boots(a) { a.setFlag('boots'); a.toast('땅에 아주아주 커다란 발자국이 찍혀 있어요. 바닥 무늬가 <b>꽃 모양</b>이에요! 저 멀리 <b>노란 꽃무늬 장화</b>가 <b>쿵!</b> 하고 땅을 울려요.', 3200); },
    rain(a) { a.setFlag('rain'); a.toast('물웅덩이예요. 가끔 하늘에서 <b>쏴아아~</b> 물이 쏟아져요. 올려다보니 구멍이 송송 난 <b>빨간 물뿌리개</b> 꼭지가 보여요!', 3200); },
    hoe(a) { a.setFlag('hoe'); a.toast('땅에 커다란 쇠붙이가 꽂혀 있어요. 할머니가 밭을 맬 때 쓰시던 <b>호미</b>를 닮았어요! 흙에 <b>사각사각</b> 긁힌 줄이 가득해요.', 3200); },
    sunflower(a) { a.setFlag('sunflower'); a.toast('해바라기가 하늘 높이 솟아 있어요. 꼭대기 한가운데에서 금빛 <b>쑥쑥 꿀</b>이 반짝여요. 너무 높아서 걸어서는 못 가요. 날개 달린 친구가 필요해요!', 3200); },
    berry(a) { a.toast('내 키보다 큰 딸기예요! 달콤한 냄새가 나지만, 지금은 딸기를 먹을 때가 아니에요.', 2200); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.W) return;
    const fly = a.flag('fly'), gm = r.gm;
    antIdle(r.titi, tt, 0); r.scouts.forEach((A, i) => antIdle(A, tt, i + 1)); r.endAnts.forEach((A, i) => antIdle(A, tt * 1.4, i));
    const th = Math.sin(tt * 3); r.fr.throat.scale.set(1 + th * .12, .8 + th * .1, .6 + th * .08);
    const sx = Math.sin(tt * .06); r.sn.g.position.x = -3.2 + sx * 1.0; r.sn.g.rotation.y = Math.cos(tt * .06) > 0 ? Math.PI / 2 : -Math.PI / 2; r.sn.bd.scale.z = 2.4 + Math.sin(tt * 1.2) * .12;
    for (let i = 0; i < r.blades.length; i++) { const b = r.blades[i]; b.rotation.z = b.userData.rz + Math.sin(tt * 1.1 + i * .7) * .03; }
    r.honeyGlow.material.opacity = .65 + Math.sin(tt * 2.2) * .2; r.lady.rotation.y = Math.sin(tt * .7) * .6;
    if (!fly) {
      const fed = a.flag('fed'); r.bee.wings.forEach(p => { const k = p.userData.k; p.rotation.z = k * (fed ? (.25 + Math.sin(tt * 45) * .45) : (-.32 + Math.sin(tt * 1.5) * .05)); }); r.bee.body.position.y = fed ? .15 + Math.sin(tt * 3) * .06 : 0; r.bee.head.rotation.x = fed ? 0 : .22;
      gm.head.rotation.y = Math.sin(tt * .35) * .45;
      const ph = (tt + 3) % 14, on = ph < 5; gm.can.rotation.x += ((on ? .6 : .2) - gm.can.rotation.x) * Math.min(1, dt * 3);
      const O = r.rainO; r.drops.forEach((d, i) => { const u = (tt * .62 + d.userData.ph) % 1; d.visible = on && ph > u * 1.6; if (!d.visible) return; const sp = .25 + u * 2.4 * d.userData.s; d.position.set(O.x + Math.cos(d.userData.a) * sp, O.y * (1 - u), O.z + Math.sin(d.userData.a) * sp); });
      r.ripples.forEach(rp => { const u = (tt * .8 + rp.userData.ph) % 1; rp.visible = on && ph > 1.5; rp.scale.setScalar(1 + u * 5); rp.material.opacity = .75 * (1 - u); });
      const sp = tt % 11, lift = sp < .9 ? sm(sp, 0, .45) * (1 - sm(sp, .45, .9)) : 0; gm.legs[1].rotation.x = -lift * .35;
      r.W.position.y = sp > .85 && sp < 1.35 ? Math.sin(tt * 70) * .06 * (1 - (sp - .85) / .5) : 0;
      r.bubble.visible = (tt % 10) > 5.5;
      return;
    }
    // ---- 마지막: 붕붕이 타고 해바라기 → 다시 커지기 ----
    if (r.fe === undefined) r.fe = 99; r.fe += dt; const e = r.fe; const S = a.S;
    if (!r.fp0) { r.fp0 = S ? [S.x, S.z, S.yaw, S.pitch || 0] : [-3.4, -2.6, .8, 0]; const V = (p) => new a.THREE.Vector3(p[0], p[1], p[2]); r.cvA = new a.THREE.CatmullRomCurve3(FLY_KEYS(r.fp0[0], r.fp0[1]).map(V)); r.cvB = new a.THREE.CatmullRomCurve3(LAND_KEYS.map(V)); r.bh = .785; }
    const [x0, z0, yw0, pt0] = r.fp0;
    let P; if (e < T_HOLD) P = curveAt(r.cvA, FLY_T, e); else if (e < T_LAND) P = r.cvA.getPoint(1); else if (e < T_GROW) P = curveAt(r.cvB, LAND_T, e - T_LAND); else P = new a.THREE.Vector3(GX, 1.45, GZ);
    const s = Math.pow(1 / K, sm(e, T_GROW, T_BIG));
    if (e < T_GROW) { r.W.scale.setScalar(1); r.W.position.set(x0 - P.x, 1.45 - P.y, z0 - P.z); } else { r.W.scale.setScalar(s); r.W.position.set(x0 - s * GX, 0, z0 - s * GZ); }
    // 카메라 방향
    let k = 1; while (k < CAM.length - 1 && e > CAM[k][0]) k++; const A0 = CAM[k - 1], B0 = CAM[k]; const u = sm(e, A0[0], B0[0]);
    const ya = A0[1] ?? yw0, pa = A0[2] ?? pt0; if (S) { S.x = x0; S.z = z0; S.yaw = angLerp(ya, B0[1], u); S.pitch = pa + (B0[2] - pa) * u; }
    // 붕붕이
    const bz = r.bee; if (e < 1.3) { bz.g.position.set(-5.0, 0, -4.2); bz.g.rotation.set(0, .785, 0); } else if (e < T_GROW) { const Q = e < T_HOLD ? curveAt(r.cvA, FLY_T, Math.min(T_HOLD, e + .1)) : e < T_LAND ? new a.THREE.Vector3(SFX, 38.4, -6.5) : curveAt(r.cvB, LAND_T, Math.min(3.99, e - T_LAND + .1)); let hd = Math.atan2(Q.x - P.x, Q.z - P.z); if (e >= T_HOLD - .3 && e < T_LAND) hd = Math.PI; if (Math.hypot(Q.x - P.x, Q.z - P.z) < .02) hd = r.bh; r.bh = angLerp(r.bh, hd, Math.min(1, dt * 3)); bz.g.position.set(P.x - Math.sin(r.bh) * .35, P.y - 2.85, P.z - Math.cos(r.bh) * .35); bz.g.rotation.set(0, r.bh, 0); }
    else { const t = e - T_GROW; bz.g.position.set(GX + t * 5, t * 4, GZ - t * 3); bz.g.rotation.set(0, 1.2, 0); bz.g.visible = t < 6; }
    bz.wings.forEach(p => { const kk = p.userData.k; p.rotation.z = kk * (.25 + Math.sin(tt * 50) * .5); });
    r.titi.g.visible = e < 2; r.endG.visible = e > 13; r.drops.forEach(d => d.visible = false); r.ripples.forEach(rp => rp.visible = false);
    r.honey.scale.setScalar(e > T_HOLD + 1.2 ? Math.max(.05, 1 - (e - T_HOLD - 1.2) * .7) : 1); r.honey.scale.y *= .6; r.honeyGlow.scale.setScalar(e > T_HOLD && e < T_LAND ? 4.5 + Math.sin(e * 8) * 1.5 : 4.5); r.honeyGlow.visible = e < T_LAND;
    r.far.visible = s < .14;
    // 할머니: 돌아보고 내려다보며 손 흔들기
    const tn = sm(e, T_GROW, T_GROW + 3.3); gm.g.rotation.y = GMY + (YAW_END - GMY) * tn; gm.can.rotation.x = .2 * (1 - tn); gm.armR.p.rotation.x = -1.0 + .65 * tn;
    gm.head.rotation.y = angLerp(Math.sin(tt * .35) * .45, 0, sm(e, T_GROW, T_GROW + 2)); gm.head.rotation.x = .32 * sm(e, T_GROW + 2.5, T_BIG + .5);
    const wv = sm(e, T_BIG + .6, T_BIG + 1.4); gm.armL.p.rotation.z = .22 + wv * 2.3; gm.armL.f.rotation.x = -.7 + wv * (.5 + Math.sin(tt * 9) * .35);
    gm.legs[1].rotation.x = 0; r.W.position.y += 0;
    if (e > T_BIG + .8) { if (!r.bub2) { r.bub2 = 1; r.drawBub('어머나! 우리 강아지!', '여기 있었구나~'); } const hv = new a.THREE.Vector3(); gm.head.getWorldPosition(hv); r.W.worldToLocal(hv); r.bubble.position.set(hv.x - 4.5, hv.y + 7.5, hv.z + 3); r.bubble.visible = true; } else r.bubble.visible = e < 6 && (tt % 10) > 5.5;
    if (e > 30 && !r.fb) { r.fb = 1; a.win(); }
  },
};

export default {
  id: 'g1-ant-3d', title: '개미만큼 작아진 날', emoji: '🐜', subtitle: '1학년 · 수학 · 국어 · 통합', grade: 1, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#1d160a', panel: 'rgba(44,32,14,.93)', box1: '#6d8b2c', box2: '#4a6318', line: 'rgba(255,213,79,.45)' },
  story: '<p>여름 방학에 시골 할머니 댁에 놀러 왔어요. 할머니는 <b>노란 꽃무늬 장화</b>를 신고 <b>빨간 물뿌리개</b>로 꽃밭에 물을 주세요. 할머니는 나를 늘 <b>“우리 강아지”</b>라고 부르시지요.</p><p>“우리 강아지, 저 <b>보라색 꽃</b> 냄새는 맡지 말거라~” 그런데 너무 궁금해서… 킁! 맡아 버렸어요. 눈앞이 빙글빙글…</p><p>눈을 떠 보니 모든 게 엄청 커졌어요. 아니, <b>내가 개미만큼 작아졌어요!</b> 다시 커져서 할머니에게 돌아가야 해요.</p><p>물건을 찾으면 소지품에서 <b>골라서</b> 써요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>쑥쑥 꿀을 먹고 다시 원래 크기가 되었어요! 할머니가 나를 꼭 안아 주셨어요. <i>“우리 강아지, 어디 갔었니? 할미가 한참 찾았잖아.”</i></p><p>발밑을 보니 개미들이 과자 부스러기로 <b>“고마워”</b>라고 써 놓았어요. 쿵쿵 괴물의 정체는 바로 나를 찾던 <b>할머니</b>였지요! 🐜🌻🐝</p>',
  titles: ['🏆 최고의 꼬마 탐험가', '🌻 씩씩한 개미 친구', '🐝 붕붕이의 단짝', '🐜 개미 마을 손님'],
  items: {
    petal: { n: '꽃잎 이불', e: '🌸', d: '내가 덮고 잔 분홍 꽃잎이에요. 아주 가벼워요.' },
    feather: { n: '커다란 깃털', e: '🪶', d: '나보다 큰 새 깃털이에요. 크지만 들어 보면 가벼워요.' },
    pea: { n: '완두콩', e: '🟢', d: '동글동글 초록 완두콩이에요. 작지만 묵직해요.' },
    cap: { n: '병뚜껑 그릇', e: '🥣', d: '빨간 병뚜껑이에요. 개미들이 물을 나를 때 써요.' },
    nectar: { n: '토끼풀 꿀', e: '🍯', d: '병뚜껑에 토끼풀 꽃꿀을 가득 담았어요. 붕붕이가 좋아해요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
