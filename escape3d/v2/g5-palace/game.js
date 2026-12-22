/* 5학년 「달빛 궁궐과 멈춘 자격루」 — 방 3개 (한 방향 구조: 집현전 → 달빛 궁궐 마당과 언 연못 → 보루각)
   1446년 겨울밤으로 시간 여행. 집현전 들어열개 문이 접혀 올라가고, 언 연못을 건너고, 자격루를 고쳐 파루 종 33번 → 연못 위 햇빛 길로 돌아오기
   교과: 수학(합동과 대칭-점대칭, 평균, 수의 범위-이상, 분수의 덧셈-통분, 자연수의 혼합 계산)
         과학(온도와 열-열의 이동과 전도), 사회(세종 때 과학 기구, 훈민정음 창제 원리와 까닭) */

const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const redraw = (tex, draw) => { const cv = tex && tex.image; if (!cv || !cv.getContext) return; draw(cv.getContext('2d'), cv.width, cv.height); tex.needsUpdate = true; };

/* ---------- 공통 무늬 ---------- */
function texKit(c) {
  const { ctex, rnd } = c;
  const dan = ctex(512, 64, (g, w, h) => { g.fillStyle = '#2f7a5c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { const x = i * 128 + 8; g.fillStyle = '#c0392b'; g.fillRect(x, 6, 34, h - 12); g.fillStyle = '#1f4e9c'; g.fillRect(x + 38, 10, 22, h - 20); g.fillStyle = '#f1c40f'; g.beginPath(); g.arc(x + 80, h / 2, 14, 0, 7); g.fill(); g.fillStyle = '#f5f0e6'; g.beginPath(); g.arc(x + 80, h / 2, 7, 0, 7); g.fill(); g.strokeStyle = '#f5f0e6'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 100, 8); g.lineTo(x + 120, h - 8); g.stroke(); } g.fillStyle = '#1b4d3a'; g.fillRect(0, 0, w, 4); g.fillRect(0, h - 4, w, 4); }, [2, 1]);
  const roof = ctex(256, 256, (g, w, h) => { g.fillStyle = '#4b5059'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { g.fillStyle = '#5c626c'; g.fillRect(x, 0, 9, h); g.fillStyle = '#3c4048'; g.fillRect(x + 9, 0, 2, h); } for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(240,245,255,${rnd(.25, .7)})`; g.fillRect(rnd(0, w), rnd(0, h), rnd(2, 7), rnd(2, 5)); } }, [3, 3]);
  const plaster = ctex(256, 256, (g, w, h) => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7a4a2c'; g.lineWidth = 10; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(0, h * .66); g.lineTo(w, h * .66); g.stroke(); g.fillStyle = '#8a5a38'; g.fillRect(5, h * .66 + 5, w - 10, h * .34 - 10); g.strokeStyle = '#6d4329'; g.lineWidth = 4; g.strokeRect(w * .12, h * .72, w * .76, h * .2); });
  const wood = ctex(256, 256, (g, w, h) => { g.fillStyle = '#9c6a3c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 64, y = j * 64, v = (i + j) % 2; g.fillStyle = v ? '#a8743f' : '#b4814c'; g.fillRect(x + 1, y + 1, 62, 62); g.strokeStyle = 'rgba(70,40,20,.35)'; g.lineWidth = 1.5; for (let k = 1; k < 4; k++) { g.beginPath(); if (v) { g.moveTo(x + k * 16, y); g.lineTo(x + k * 16, y + 64); } else { g.moveTo(x, y + k * 16); g.lineTo(x + 64, y + k * 16); } g.stroke(); } g.strokeStyle = '#5d3a1f'; g.lineWidth = 3; g.strokeRect(x, y, 64, 64); } });
  const stone = ctex(512, 512, (g, w, h) => { g.fillStyle = '#6f7178'; g.fillRect(0, 0, w, h); const n = 7, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const j1 = () => rnd(-s * .12, s * .12); const x = i * s, y = j * s; const v = rnd(118, 156) | 0; g.fillStyle = `rgb(${v},${v + 2},${v + 8})`; g.beginPath(); g.moveTo(x + 3 + j1(), y + 3 + j1()); g.lineTo(x + s - 3 + j1(), y + 3 + j1()); g.lineTo(x + s - 3 + j1(), y + s - 3 + j1()); g.lineTo(x + 3 + j1(), y + s - 3 + j1()); g.closePath(); g.fill(); } for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.15, .55)})`; g.fillRect(rnd(0, w), rnd(0, h), rnd(1, 4), rnd(1, 3)); } });
  return { dan, roof, plaster, wood, stone };
}
/* 기와지붕(모서리가 살짝 들린 우진각) */
function roofGeo(THREE, w, d, h, lift = .3) {
  const hw = w / 2, hd = d / 2, rw = Math.max(.25, hw - hd * .95);
  const A = [-hw, lift, hd], B = [hw, lift, hd], C = [hw, lift, -hd], D = [-hw, lift, -hd], F = [0, 0, hd], K = [0, 0, -hd], R1 = [-rw, h, 0], R2 = [rw, h, 0];
  const T = [A, F, R1, F, R2, R1, F, B, R2, C, K, R2, K, R1, R2, K, D, R1, B, C, R2, D, A, R1];
  const pos = [], uv = []; for (const p of T) { pos.push(...p); uv.push(p[0] * .5, p[2] * .5 + p[1] * .3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.computeVertexNormals(); return geo;
}
function roofMesh(c, TK, w, d, h, lift) {
  const { THREE, M, box, at } = c; const g = new THREE.Group();
  g.add(new THREE.Mesh(roofGeo(THREE, w, d, h, lift), M(0xffffff, { r: .85, map: TK.roof, side: THREE.DoubleSide })));
  const rw = Math.max(.25, w / 2 - d / 2 * .95); g.add(at(box(rw * 2 + .3, .22, .32, M(0xe9e4d8, { r: .9 })), 0, h + .08, 0));
  for (const s of [-1, 1]) g.add(at(box(.3, .4, .34, M(0x3a3e45, { r: .8 })), s * (rw + .1), h + .2, 0));
  return g;
}
/* 한옥 한 채: o = {x,z,ry,w,d,ch,base,front:'wall'|'lattice'|'open',glow,rh} */
function hanok(c, P, TK, o) {
  const { THREE, M, box, cyl, at, ctex } = c; const g = new THREE.Group(); g.position.set(o.x, o.y || 0, o.z); g.rotation.y = o.ry || 0; P.add(g);
  const base = o.base ?? .45, ch = o.ch ?? 2.6, w = o.w, d = o.d, nx = o.nx ?? Math.max(2, Math.round(w / 2.3));
  g.add(at(box(w + .9, base, d + .9, M(0xa29d95, { r: .95 })), 0, base / 2, 0));
  const colM = M(0x8a3b24, { r: .8 });
  for (let i = 0; i <= nx; i++) { const x = -w / 2 + w * i / nx; for (const zz of [d / 2, -d / 2]) g.add(at(cyl(.13, .15, ch, colM, 10), x, base + ch / 2, zz)); }
  const wallM = M(0xffffff, { r: .9, map: TK.plaster });
  g.add(at(box(w - .02, ch, .08, wallM), 0, base + ch / 2, -d / 2 + .02));
  for (const s of [-1, 1]) g.add(at(box(.08, ch, d - .02, wallM), s * (w / 2 - .02), base + ch / 2, 0));
  if (o.front === 'open') {
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(w - .2, ch), new THREE.MeshBasicMaterial({ color: o.glow ?? 0xffc98a })); gl.position.set(0, base + ch / 2, -d / 2 + .08); g.add(gl);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M(0x8d5e35, { r: .7 })); fl.rotation.x = -Math.PI / 2; fl.position.y = base + .01; g.add(fl);
    const dT = ctex(128, 256, (q, W, H) => { q.fillStyle = '#e8dcc0'; q.fillRect(0, 0, W, H); q.strokeStyle = '#5a3a22'; q.lineWidth = 9; q.strokeRect(0, 0, W, H); q.lineWidth = 4; for (let x = 32; x < W; x += 32) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x, H); q.stroke(); } for (let y = 40; y < H; y += 40) { q.beginPath(); q.moveTo(0, y); q.lineTo(W, y); q.stroke(); } });
    const nP = nx * 2; for (let i = 0; i < nP; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w / nP - .06, ch * .8), M(0xffffff, { r: .9, map: dT, side: THREE.DoubleSide, e: 0xffc98a, ei: .25 })); p.rotation.x = Math.PI / 2; p.position.set(-w / 2 + (i + .5) * w / nP, base + ch - .12, d / 2 - ch * .4); g.add(p); }
  } else {
    const fT = o.front === 'lattice' ? ctex(256, 256, (q, W, H) => { q.fillStyle = o.glow ? '#ffdca8' : '#cfc6b4'; q.fillRect(0, 0, W, H); q.strokeStyle = '#5a2a1a'; q.lineWidth = 6; for (let x = 0; x <= W; x += 32) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x, H); q.stroke(); } for (let y = 0; y <= H; y += 32) { q.beginPath(); q.moveTo(0, y); q.lineTo(W, y); q.stroke(); } q.lineWidth = 14; q.strokeRect(0, 0, W, H); }, [nx * 2, 1]) : TK.plaster;
    const fm = o.front === 'lattice' ? M(0xffffff, { r: .9, map: fT, e: o.glow ? 0xffb060 : 0x000000, ei: o.glow ? .35 : 1 }) : M(0xffffff, { r: .9, map: fT });
    if (o.front !== 'lattice' && fT.clone) { const t2 = fT.clone(); t2.wrapS = t2.wrapT = THREE.RepeatWrapping; t2.repeat.set(nx, 1); t2.needsUpdate = true; fm.map = t2; }
    g.add(at(box(w - .02, ch, .08, fm), 0, base + ch / 2, d / 2 - .02));
  }
  g.add(at(box(w + .4, .34, d + .4, M(0xffffff, { r: .8, map: TK.dan })), 0, base + ch + .17, 0));
  const rf = roofMesh(c, TK, w + 2.2, d + 2.0, o.rh ?? 1.7, .38); rf.position.y = base + ch + .32; g.add(rf);
  if (o.two) { g.add(at(box(w * .62, 1.1, d * .55, wallM), 0, base + ch + 1.2, 0)); g.add(at(box(w * .62 + .3, .3, d * .55 + .3, M(0xffffff, { map: TK.dan })), 0, base + ch + 1.85, 0)); const r2 = roofMesh(c, TK, w * .62 + 2.0, d * .55 + 1.8, 1.5, .34); r2.position.y = base + ch + 1.95; g.add(r2); }
  return g;
}

/* ---------- 사람 ---------- */
function person(c, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(o.s || 1); g.add(inner);
  const skin = M(o.skin ?? 0xf6d2b0, { r: .75 }), top = M(o.top ?? 0xe9e3d3, { r: .85, map: o.topMap || null }), bot = M(o.bot ?? 0x7b8fa6, { r: .85 }), hairM = M(o.hair ?? 0x1c1815, { r: .9 });
  let hip = .8;
  if (o.sit) { hip = .46; for (const k of [-1, 1]) { inner.add(at(box(.14, .14, .42, bot), k * .085, hip + .02, .2)); inner.add(at(box(.13, .44, .14, bot), k * .085, .24, .38)); inner.add(at(box(.15, .07, .22, M(0x2b2b2b, { r: .6 })), k * .085, .035, .44)); } }
  else if (o.robe) inner.add(at(cyl(.2, .33, .84, top, 16), 0, .44, 0));
  else for (const k of [-1, 1]) { inner.add(at(box(.15, .74, .17, bot), k * .085, .45, 0)); inner.add(at(box(.16, .08, .25, M(o.shoe ?? 0xf5f5f5, { r: .6 })), k * .085, .04, .04)); }
  inner.add(at(cyl(.16, .21, .62, top, 16), 0, hip + .31, 0));
  if (o.belt) inner.add(at(cyl(.215, .215, .07, M(o.belt, { r: .6 }), 16), 0, hip + .12, 0));
  if (o.collar) { const cl = at(box(.12, .14, .03, M(o.collar, { r: .6 })), 0, hip + .54, .165); cl.rotation.z = Math.PI / 4; inner.add(cl); }
  if (o.emblem) { const em = at(cyl(.1, .1, .02, M(0xffca28, { r: .3, m: .3, e: 0x6d4c00, ei: .4 }), 20), 0, hip + .36, .19); em.rotation.x = Math.PI / 2; inner.add(em); }
  inner.add(at(cyl(.06, .06, .1, skin, 8), 0, hip + .66, 0));
  const head = new THREE.Group(); head.position.y = hip + .84; inner.add(head);
  head.add(sph(.17, skin, 18));
  const cap = new THREE.Mesh(new THREE.SphereGeometry(.179, 18, 10, 0, Math.PI * 2, 0, 1.25), hairM); cap.rotation.x = -.28; head.add(cap);
  if (o.braid) { head.add(at(box(.07, .5, .05, hairM), 0, -.32, -.15)); head.add(at(box(.08, .1, .06, M(0xd32f2f, { r: .7 })), 0, -.6, -.15)); }
  if (o.gat) { const gm = M(0x141414, { r: .5, t: true, op: .9 }); head.add(at(cyl(.31, .31, .012, gm, 28), 0, .12, 0)); head.add(at(cyl(.095, .105, .18, gm, 16), 0, .22, 0)); for (const k of [-1, 1]) for (let i = 0; i < 6; i++) head.add(at(sph(.012, M(0x8d6e63), 6), k * (.16 - i * .022), .08 - i * .06, .05 + i * .015)); }
  if (o.jeon) { const jm = M(0x1a1a1a, { r: .6 }); head.add(at(cyl(.25, .25, .015, jm, 24), 0, .1, 0)); const dm = new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), jm); dm.position.y = .1; head.add(dm); head.add(at(sph(.03, M(0xe53935), 8), 0, .24, 0)); }
  if (o.ik) { const km = M(0x161616, { r: .5 }); head.add(at(cyl(.15, .16, .16, km, 16), 0, .16, -.01)); head.add(at(cyl(.11, .12, .12, km, 16), 0, .25, -.06)); for (const k of [-1, 1]) { const ear = at(box(.08, .12, .015, km), k * .07, .33, -.12); ear.rotation.z = k * .35; head.add(ear); } }
  if (o.beard) { const bm = M(o.beard, { r: .9 }); const bd = at(cyl(.07, .015, .16, bm, 10), 0, -.2, .11); bd.rotation.x = -.25; head.add(bd); for (const k of [-1, 1]) { const ms = at(box(.08, .018, .02, bm), k * .045, -.055, .16); ms.rotation.z = k * -.3; head.add(ms); } }
  if (o.sleep) for (const k of [-1, 1]) head.add(at(box(.05, .012, .01, M(0x212121)), k * .06, 0, .163));
  else for (const k of [-1, 1]) head.add(at(sph(.022, M(0x212121, { r: .4 }), 8), k * .06, 0, .155));
  for (const k of [-1, 1]) head.add(at(sph(.024, M(0xff9e80, { r: .9 }), 8), k * .1, -.05, .13));
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(.035, .01, 6, 10, Math.PI), M(0xb71c1c)); mouth.position.set(0, -.075, .155); mouth.rotation.z = Math.PI; head.add(mouth);
  const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .23, hip + .56, 0); inner.add(p); p.add(at(box(o.robe ? .14 : .1, .5, o.robe ? .15 : .11, top), 0, -.24, 0)); p.add(at(sph(.055, skin, 10), 0, -.51, 0)); return p; });
  if (c.dress) c.dress(inner); return { g, arms, head, mouth, inner };
}
/* 위가 뚫린 그릇 */
function cup(c, rt, rb, h, m, seg = 24) { const { THREE } = c; const g = new THREE.Group(); const mm = m.clone(); mm.side = THREE.DoubleSide; g.add(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, true), mm)); const bt = new THREE.Mesh(new THREE.CircleGeometry(rb, seg), m); bt.rotation.x = -Math.PI / 2; bt.position.y = -h / 2 + .005; g.add(bt); return g; }
/* 청사초롱 */
function chorong(c, lit) {
  const { THREE, M, cyl, box, at } = c; const g = new THREE.Group();
  const em = lit ? .55 : 0;
  g.add(at(cyl(.11, .11, .14, M(0x1e4fa8, { r: .85, e: 0x1e4fa8, ei: em }), 14), 0, .07, 0));
  g.add(at(cyl(.11, .11, .14, M(0xc62828, { r: .85, e: 0xff5a36, ei: em }), 14), 0, -.07, 0));
  for (const y of [-.14, 0, .14]) g.add(at(cyl(.115, .115, .015, M(0x5d4037), 14), 0, y, 0));
  g.add(at(cyl(.05, .07, .04, M(0x8d1b1b), 10), 0, .16, 0)); g.add(at(box(.012, .3, .012, M(0x5d4037)), 0, .32, 0));
  for (let i = 0; i < 4; i++) g.add(at(box(.01, .08, .01, M(0xffca28)), Math.cos(i * 1.57) * .06, -.19, Math.sin(i * 1.57) * .06));
  return g;
}

/* ---------- 문살 7짝 (0~1 정규 좌표, 세로 2배) ---------- */
function clipSeg(x1, y1, x2, y2, a = .06, b = .94) { let t0 = 0, t1 = 1; const dx = x2 - x1, dy = y2 - y1; for (const [p, q] of [[-dx, x1 - a], [dx, b - x1], [-dy, y1 - a], [dy, b - y1]]) { if (p === 0) { if (q < 0) return null; continue; } const r = q / p; if (p < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; } } return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy]; }
const PATS = (() => {
  const P = [];
  const arch = []; for (let i = 0; i <= 16; i++) { const t = Math.PI - i * Math.PI / 16; arch.push([.5 + Math.cos(t) * .38, .45 - Math.sin(t) * .31]); }
  P.push([['p', arch], ['l', .06, .45, .94, .45], ['l', .35, .45, .35, .94], ['l', .65, .45, .65, .94], ['l', .5, .14, .5, .45]]);
  P.push([['p', [[.3, .4], [.7, .4], [.7, .6], [.3, .6], [.3, .4]]], ['p', [[.3, .4], [.3, .15], [.8, .15]]], ['p', [[.7, .6], [.7, .85], [.2, .85]]], ['l', .7, .4, .94, .4], ['l', .3, .6, .06, .6]]);
  P.push([['l', .28, .06, .28, .94], ['l', .5, .06, .5, .94], ['l', .72, .06, .72, .94], ['l', .06, .13, .94, .13], ['l', .06, .21, .94, .21], ['l', .06, .29, .94, .29]]);
  P.push([['p', [[.12, .38], [.12, .2], [.75, .2], [.25, .8], [.88, .8], [.88, .62]]], ['l', .5, .06, .5, .2], ['l', .5, .8, .5, .94]]);
  P.push([['l', .2, .06, .2, .36], ['l', .35, .06, .35, .36], ['l', .06, .16, .48, .16], ['l', .06, .27, .48, .27], ['l', .06, .36, .48, .36], ['l', .48, .06, .48, .36], ['l', .48, .36, .94, .94]]);
  const dia = []; for (const k of [-.66, -.44, -.22, 0, .22, .44, .66]) for (const s of [1, -1]) { const seg = clipSeg(-.5, .5 + k - s * .9, 1.5, .5 + k + s * .9); if (seg) dia.push(['l', ...seg]); } P.push(dia);
  P.push([['p', [[.1, .32], [.5, .1], [.9, .32]]], ['l', .5, .1, .5, .94], ['l', .06, .32, .94, .32], ['l', .06, .62, .94, .62]]);
  return P;
})();
const SYL = ['달', '물', '새', '시', '빛', '계', '종'];
function patDraw(g, k, W, H, ink = '#3b2618', lw = 11) {
  g.strokeStyle = ink; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeRect(W * .06, H * .06, W * .88, H * .88);
  for (const p of PATS[k]) { g.beginPath(); if (p[0] === 'l') { g.moveTo(p[1] * W, p[2] * H); g.lineTo(p[3] * W, p[4] * H); } else p[1].forEach(([x, y], i) => i ? g.lineTo(x * W, y * H) : g.moveTo(x * W, y * H)); g.stroke(); }
}
function patSVG(k, w = 46) {
  const W = 50, H = 100; let s = `<svg viewBox="0 0 ${W} ${H}" width="${w}"><rect width="${W}" height="${H}" fill="#f4efe1"/><rect x="${W * .06}" y="${H * .06}" width="${W * .88}" height="${H * .88}" fill="none" stroke="#3b2618" stroke-width="3"/>`;
  for (const p of PATS[k]) s += p[0] === 'l' ? `<line x1="${p[1] * W}" y1="${p[2] * H}" x2="${p[3] * W}" y2="${p[4] * H}" stroke="#3b2618" stroke-width="3" stroke-linecap="round"/>` : `<polyline points="${p[1].map(([x, y]) => `${x * W},${y * H}`).join(' ')}" fill="none" stroke="#3b2618" stroke-width="3" stroke-linejoin="round"/>`;
  return s + '</svg>';
}
const DOORS_HTML = () => `<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:6px 0">${SYL.map((s, k) => `<div style="text-align:center"><div style="font-size:20px;color:#5d4037">${s}</div>${patSVG(k)}<div style="font-size:11px;color:#8d6e63">${k + 1}번째</div></div>`).join('')}</div>`;

/* ---------- 그림 (단서 창) ---------- */
function haeryeSVG() {
  let s = '<svg viewBox="0 0 380 300" width="100%" style="max-width:420px"><rect width="380" height="300" rx="10" fill="#f3ead3"/>';
  s += '<path d="M120 268 L120 222 C 92 200, 78 150, 88 104 C 100 52, 160 22, 222 26 C 262 30, 290 52, 298 86 L 308 112 L 330 130 L 312 140 L 314 150 L 305 156 L 314 164 L 306 178 C 304 200, 290 210, 268 212 L 248 214 L 244 268 Z" fill="#fde2c8" stroke="#6d4c41" stroke-width="3"/>';
  s += '<path d="M300 142 Q 262 116, 214 122 Q 196 126, 186 140" fill="none" stroke="#c62828" stroke-width="3"/>';
  s += '<path d="M186 140 L 180 268" fill="none" stroke="#8d6e63" stroke-width="3"/><path d="M160 128 L 156 268" fill="none" stroke="#8d6e63" stroke-width="3"/>';
  s += '<path d="M296 158 Q 262 150, 226 136 Q 200 138, 196 170 L 200 232" fill="#ef9a9a" stroke="#c62828" stroke-width="2.5"/>';
  s += '<rect x="294" y="140" width="9" height="10" fill="#fff" stroke="#999"/><rect x="294" y="158" width="9" height="9" fill="#fff" stroke="#999"/>';
  const mk = (ch, x, y, tx, ty, lab) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="#1565c0" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="${tx}" cy="${ty}" r="4" fill="#1565c0"/><text x="${x}" y="${y + 9}" font-size="28" text-anchor="middle" fill="#b71c1c" font-weight="bold">${ch}</text><text x="${x}" y="${y + 28}" font-size="12" text-anchor="middle" fill="#3e2723">${lab}</text>`;
  s += mk('ㅁ', 352, 176, 312, 156, '입술');
  s += mk('ㅅ', 348, 96, 300, 145, '이');
  s += mk('ㄴ', 262, 66, 282, 140, '혀끝·윗잇몸');
  s += mk('ㄱ', 196, 64, 212, 132, '혀뿌리');
  s += mk('ㅇ', 108, 230, 168, 220, '목구멍');
  return s + '</svg>';
}
const HAERYE_HTML = () => `<div class="paper" style="text-align:center"><b>훈민정음 해례본</b> · 제자해(글자를 만든 원리)<br>${haeryeSVG()}<div style="text-align:left;font-size:14px;line-height:1.6">“첫소리의 <b>다섯 뿌리 글자</b>는 소리를 낼 때 <b>발음 기관의 모양</b>을 본떠 만들었다. ㄱ은 <b>혀뿌리가 목구멍을 막는</b> 모양, ㄴ은 <b>혀끝이 윗잇몸에 닿는</b> 모양을 본떴다. 나머지 글자는 뿌리 글자에 <b>획을 더해</b> 만들었다(ㄱ→ㅋ, ㄴ→ㄷ→ㅌ, ㅁ→ㅂ→ㅍ, ㅅ→ㅈ→ㅊ, ㅇ→ㆆ→ㅎ).”<br><small>그림의 파란 점이 각 글자의 자리예요.</small></div></div>`;

/* ---------- 방 1 : 집현전 ---------- */
const W0 = 4.4, D0 = 2.9, H0 = 3.3;
const room1 = {
  id: 'jiphyeon', name: '집현전', bounds: { type: 'rect', hw: 3.9, hd: 2.4 }, start: { x: .2, z: 1.6, yaw: .1 }, bg: 0x0a1228, exposure: 1.25,
  models: [],
  decoys: ['screen', 'inkstone'],
  intro: '🕯️ <b>집현전</b><br>촛불이 일렁이는 넓은 마루방. 문살 창호지 너머로 달빛이 파랗게 스며들어요. 꼬마 <b>돌이</b>가 불 꺼진 초롱을 꼭 쥐고 나를 바라봐요.',
  hints: ['돌이와 이야기하고 서안(낮은 책상) 위 <b>선비의 편지</b>를 읽어요. 어두운 곳은 <b>청사초롱</b>에 불을 붙여 골라 들고 비춰야 보여요.', '초롱을 골라 <b>촛대</b>를 누르면 불이 붙어요. 불 켠 초롱으로 구석 <b>서가</b>를 비추면 훈민정음 책 그림이 보여요. 그림과 비교해 서랍을 열고, 서랍 쪽지대로 <b>점대칭</b>인 문살을 찾아요. 반 바퀴(180°) 돌렸을 때 처음과 똑같이 겹치면 점대칭이에요. 편지에서 찢겨 나간 조각은 <b>서쪽 서안 밑</b>을 비춰 봐요.', '서랍: ㄱ-혀뿌리가 목구멍을 막는 모양, ㄴ-혀끝이 윗잇몸에 닿는 모양, ㅁ-입 모양, ㅅ-이 모양, ㅇ-목구멍 모양. 점대칭인 문살은 2·4·6번째 → 문 자물쇠는 <b>물 · 시 · 계</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, rnd, col, obj } = c; const TK = texKit(c);
    // 바깥: 달빛 마당 (문이 들리면 보임)
    const sky = new THREE.Mesh(new THREE.SphereGeometry(45, 24, 12), new THREE.MeshBasicMaterial({ side: THREE.BackSide, map: ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#040915'); gr.addColorStop(.5, '#1b2d5e'); gr.addColorStop(1, '#0d1430'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.3, 1)})`; g.beginPath(); g.arc(rnd(0, w), rnd(0, h * .5), rnd(.5, 1.3), 0, 7); g.fill(); } }) }));
    scene.add(sky);
    const moon = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), new THREE.MeshBasicMaterial({ color: 0xfff6d8 })); moon.position.set(-5, 13, D0 + 30); moon.lookAt(0, 1.5, 0); scene.add(moon);
    const yard = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), M(0xffffff, { r: .95, map: TK.stone })); yard.rotation.x = -Math.PI / 2; yard.position.set(0, -.01, D0 + 15); scene.add(yard);
    for (let i = 0; i < 10; i++) { const sn = at(sph(rnd(.6, 1.4), M(0xf4f8ff, { r: 1 }), 12), rnd(-12, 12), 0, D0 + rnd(3, 16)); sn.scale.y = .08; scene.add(sn); }
    hanok(c, scene, TK, { x: 0, z: D0 + 17, ry: Math.PI, w: 16, d: 4, ch: 2.6, front: 'lattice', nx: 6 });
    // 바닥·벽·천장
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(W0 * 2, D0 * 2), M(0xffffff, { r: .6, map: TK.wood })); TK.wood.wrapS = TK.wood.wrapT = THREE.RepeatWrapping; TK.wood.repeat.set(4, 3); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const wallT = ctex(512, 256, (g, w, h) => { g.fillStyle = '#efe7d4'; g.fillRect(0, 0, w, h); g.fillStyle = '#6d3f22'; g.fillRect(0, 0, w, 12); g.fillRect(0, h * .7, w, 12); g.fillStyle = '#7b4a2a'; g.fillRect(0, h * .7 + 12, w, h * .3 - 12); g.strokeStyle = '#5a321a'; g.lineWidth = 5; for (let x = 18; x < w - 60; x += 124) g.strokeRect(x, h * .76, 100, h * .18); }, [3, 1]);
    const wallM = M(0xffffff, { r: .9, map: wallT });
    scene.add(plane(c, W0 * 2, H0, wallM, 0, H0 / 2, -D0, 0));
    scene.add(plane(c, D0 * 2, H0, wallM, -W0, H0 / 2, 0, Math.PI / 2));
    scene.add(plane(c, D0 * 2, H0, wallM, W0, H0 / 2, 0, -Math.PI / 2));
    scene.add(plane(c, W0 * 2, H0 - 2.78, M(0xefe7d4, { r: .9 }), 0, (H0 + 2.78) / 2, D0, Math.PI));
    scene.add(at(box(W0 * 2, .34, .2, M(0x6d3f22, { r: .8 })), 0, .17, D0));
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W0 * 2, D0 * 2), M(0xffffff, { r: .9, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#2f6b52'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f4e3b'; g.fillRect(14, 14, w - 28, h - 28); g.fillStyle = '#d14b3c'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.ellipse(w / 2 + Math.cos(a) * 34, h / 2 + Math.sin(a) * 34, 26, 13, a, 0, 7); } g.fill(); g.fillStyle = '#f1c40f'; g.beginPath(); g.arc(w / 2, h / 2, 24, 0, 7); g.fill(); g.fillStyle = '#ecf0f1'; g.beginPath(); g.arc(w / 2, h / 2, 10, 0, 7); g.fill(); g.strokeStyle = '#e9d8a6'; g.lineWidth = 5; g.strokeRect(5, 5, w - 10, h - 10); }, [7, 5]) }));
    ceil.rotation.x = Math.PI / 2; ceil.position.y = H0; scene.add(ceil);
    for (const z of [-1.05, 1.05]) scene.add(at(box(W0 * 2, .34, .3, M(0xffffff, { r: .8, map: TK.dan })), 0, H0 - .17, z));
    const colM = M(0x8a3b24, { r: .8 });
    for (const x of [-W0 + .17, -1.725, 1.725, W0 - .17]) for (const z of [-D0 + .17, D0 - .17]) if (Math.abs(x) > 2 || z < 0) scene.add(at(cyl(.15, .17, H0, colM, 12), x, H0 / 2, z));
    for (const z of [-.2]) for (const x of [-W0 + .17, W0 - .17]) scene.add(at(cyl(.15, .17, H0, colM, 12), x, H0 / 2, z));
    // 동쪽 둥근 창 (달빛)
    const rw = new THREE.Mesh(new THREE.CircleGeometry(.62, 40), new THREE.MeshBasicMaterial({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#c9d8ff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3b2618'; g.lineWidth = 7; for (let x = 32; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 32; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }) })); rw.position.set(W0 - .03, 1.9, .9); rw.rotation.y = -Math.PI / 2; scene.add(rw);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.64, .05, 8, 40), M(0x5d3a1f, { r: .7 })); ring.position.set(W0 - .05, 1.9, .9); ring.rotation.y = Math.PI / 2; scene.add(ring);
    // 서쪽 족자
    const scroll = screen(c, .55, 1.3, 128, 300, (g, w, h) => { g.fillStyle = '#efe3c2'; g.fillRect(0, 0, w, h); g.fillStyle = '#5b7f68'; g.fillRect(0, 0, w, 26); g.fillRect(0, h - 26, w, 26); g.fillStyle = '#2b2b2b'; g.font = '44px Jua, sans-serif'; g.textAlign = 'center'; ['바', '른', '소', '리'].forEach((t, i) => g.fillText(t, w / 2, 80 + i * 54)); });
    scroll.position.set(-W0 + .02, 1.85, .9); scroll.rotation.y = Math.PI / 2; scene.add(scroll);
    // 조명
    scene.add(new THREE.HemisphereLight(0x9fb4ea, 0x3b2a1b, .6)); scene.add(new THREE.AmbientLight(0x2e2a40, .35));
    const mL = new THREE.DirectionalLight(0xb4c8ff, .9); mL.position.set(2, 6, 9); scene.add(mL);
    const cL = new THREE.PointLight(0xffa958, 8, 9, 1.3); cL.position.set(2.0, 1.25, -1.9); scene.add(cL);
    const eL = new THREE.PointLight(0xffb066, 4.5, 6, 1.3); eL.position.set(2.6, .9, .5); scene.add(eL);
    const oL = new THREE.PointLight(0xffd9a0, 3.2, 8, 1.3); oL.position.set(.3, 2.7, .2); scene.add(oL);
    // 분합문 7짝 (들어열개)
    const doors = new THREE.Group(); doors.position.set(0, 0, 2.4); scene.add(doors);
    const fmM = M(0x6d3f22, { r: .75 }); const hinges = [];
    for (let k = 0; k < 7; k++) {
      const x = 3.45 - 1.15 * k; const hg = new THREE.Group(); hg.position.set(x, 2.78, D0 - .06 - 2.4); doors.add(hg); hinges.push(hg);
      const tex = ctex(256, 512, (g, w, h) => { g.fillStyle = '#f1eee4'; g.fillRect(0, 0, w, h); patDraw(g, k, w, h); });
      const pp = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.36), new THREE.MeshBasicMaterial({ map: tex, color: 0xdce6ff, side: THREE.DoubleSide })); pp.position.y = -1.2; pp.rotation.y = Math.PI; hg.add(pp);
      for (const s of [-1, 1]) hg.add(at(box(.06, 2.44, .07, fmM), s * .52, -1.2, 0)); hg.add(at(box(1.1, .06, .07, fmM), 0, -.02, 0)); hg.add(at(box(1.1, .06, .07, fmM), 0, -2.4, 0));
      const tag = label(c, .34, .26, SYL[k], '#f0dcb0', '#2b1a10', 120); tag.position.set(x, 3.0, D0 - .08 - 2.4); tag.rotation.y = Math.PI; doors.add(tag);
      const tagb = at(box(.4, .32, .03, fmM), x, 3.0, D0 - .05 - 2.4); doors.add(tagb);
      const hook = at(cyl(.012, .012, .5, M(0x37474f, { r: .4, m: .4 }), 6), x, H0 - .25, D0 - 2.2 - 2.4); doors.add(hook);
    }
    const lockB = new THREE.Group(); lockB.position.set(0, 1.25, D0 - .15 - 2.4); doors.add(lockB);
    lockB.add(at(box(.7, .07, .07, M(0x5d3a1f)), 0, 0, 0)); const fishL = at(box(.2, .1, .05, M(0xc9a227, { r: .35, m: .5 })), 0, -.08, -.03); lockB.add(fishL);
    for (let i = 0; i < 3; i++) { const wh = at(cyl(.035, .035, .03, M(0xfff3c4, { r: .4, m: .3 }), 10), -.08 + i * .08, -.08, -.065); wh.rotation.x = Math.PI / 2; lockB.add(wh); }
    obj('doors', doors, [0, 1.95], '문살 문 (글자 자물쇠)', 1.9);
    // 가운데 서안 + 서랍
    const dkM = M(0x5d3720, { r: .6 }), dk2 = M(0x7a4a2a, { r: .6 });
    const desk = (x, z, ry, w = 1.3) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); g.add(at(box(w, .06, .55, dk2), 0, .4, 0)); for (const s of [-1, 1]) { g.add(at(box(.08, .37, .5, dkM), s * (w / 2 - .06), .19, 0)); const sc = at(box(.12, .05, .5, dkM), s * (w / 2 - .03), .43, 0); g.add(sc); } g.add(at(box(w - .2, .1, .04, dkM), 0, .32, -.25)); return g; };
    desk(0, -.95, 0); col(-.4, -.95, .32); col(.4, -.95, .32);
    const dw = new THREE.Group(); dw.position.set(0, 0, -.62); scene.add(dw);
    const dwF = new THREE.Group(); dw.add(dwF); dwF.add(at(box(.62, .1, .03, M(0x8d5a36, { r: .6 })), 0, .32, 0)); dwF.add(at(box(.6, .08, .44, M(0x6d4329)), 0, .32, -.23));
    const ringH = new THREE.Mesh(new THREE.TorusGeometry(.03, .008, 6, 14), M(0xc9a227, { r: .3, m: .6 })); ringH.position.set(0, .3, .025); dwF.add(ringH);
    ['ㄱ', 'ㄴ', 'ㅁ', 'ㅅ', 'ㅇ'].forEach((ch, i) => { const t = label(c, .07, .06, ch, '#8d5a36', '#ffe0a3', 60); t.position.set(-.24 + i * .12, .335, .017); dwF.add(t); });
    const fk = at(box(.12, .04, .05, M(0xc9a227, { r: .3, m: .6 })), 0, .32, -.2); dwF.add(fk);
    obj('drawer', dw, [0, .05], '서안 서랍');
    scene.add(at(box(.75, .04, .75, M(0xb71c1c, { r: .9 })), 0, .02, -.1));
    // 서안 위: 편지, 벼루, 책
    const lt = new THREE.Group(); lt.position.set(.42, .43, -1.0); scene.add(lt);
    const lp = screen(c, .3, .4, 128, 170, (g, w, h) => { g.fillStyle = '#f7f0dc'; g.fillRect(0, 0, w, h); g.strokeStyle = '#333'; g.lineWidth = 2; for (let x = w - 18; x > 10; x -= 14) { g.beginPath(); g.moveTo(x, 12); g.lineTo(x, rnd(90, h - 20)); g.stroke(); } g.fillStyle = '#f7f0dc'; g.beginPath(); g.moveTo(0, h - 22); for (let x = 0; x <= w; x += 10) g.lineTo(x, h - 22 + (x / 10 % 2 ? 8 : 0)); g.lineTo(w, h); g.lineTo(0, h); g.fill(); }); lp.rotation.x = -Math.PI / 2; lp.position.y = .005; lt.add(lp);
    { const rl = at(cyl(.018, .018, .32, M(0x6d4c41), 8), 0, .02, -.2); rl.rotation.z = Math.PI / 2; lt.add(rl); }
    obj('letter', lt, [1.0, -.45], '선비의 편지');
    const ink = new THREE.Group(); ink.position.set(-.42, .43, -1.0); scene.add(ink);
    ink.add(at(box(.18, .04, .26, M(0x263238, { r: .5 })), 0, .02, 0)); ink.add(at(box(.13, .01, .1, M(0x0a0a0a, { r: .2 })), 0, .045, -.05)); ink.add(at(box(.03, .03, .12, M(0x111111)), .06, .05, .07));
    for (let i = 0; i < 3; i++) { const b = at(cyl(.008, .012, .26, M(0x8d6e63), 6), -.14, .16, -.06 + i * .05); b.rotation.z = .2; ink.add(b); }
    obj('inkstone', ink, [-1.0, -.45], '벼루와 붓');
    for (let i = 0; i < 4; i++) scene.add(at(box(.2, .025, .27, M([0x37474f, 0x455a64, 0x3e4a5a, 0x2f3d4c][i], { r: .8 })), -.08, .445 + i * .026, -1.12));
    // 서쪽 서안 (밑에 찢긴 쪽지)
    const wd = desk(-2.55, .45, Math.PI / 2, 1.1); col(-2.55, .45, .42);
    const un = new THREE.Group(); un.position.set(-2.55, 0, .45); scene.add(un);
    const scrapM = new THREE.Mesh(new THREE.PlaneGeometry(.16, .12), M(0xf7f0dc, { r: .9 })); scrapM.rotation.x = -Math.PI / 2; scrapM.rotation.z = .5; scrapM.position.set(.08, .012, .12); un.add(scrapM);
    un.add(at(box(.12, .015, .1, M(0x3a2a1c)), -.1, .008, -.15));
    obj('under', un, [-1.75, .9], '서쪽 서안 밑');
    scene.add(at(box(.6, .04, .6, M(0x1565c0, { r: .9 })), -1.95, .02, .45));
    // 동쪽 서안 (촛불)
    desk(2.6, .45, -Math.PI / 2, 1.1); col(2.6, .45, .42);
    scene.add(at(cyl(.03, .04, .2, M(0xc9a227, { r: .4, m: .5 }), 8), 2.6, .53, .75)); scene.add(at(cyl(.02, .02, .08, M(0xfffde7), 6), 2.6, .67, .75));
    const fl2 = at(new THREE.Mesh(new THREE.ConeGeometry(.018, .07, 8), new THREE.MeshBasicMaterial({ color: 0xffc04d })), 2.6, .74, .75); scene.add(fl2);
    for (let i = 0; i < 3; i++) scene.add(at(box(.22, .03, .3, M([0x5c6bc0, 0x8d6e63, 0x546e7a][i], { r: .8 })), 2.6, .445 + i * .032, .15));
    // 촛대
    const cd = new THREE.Group(); cd.position.set(2.0, 0, -1.9); scene.add(cd); const brass = M(0xc9a227, { r: .35, m: .5 });
    cd.add(at(cyl(.16, .2, .05, brass, 16), 0, .025, 0)); cd.add(at(cyl(.025, .035, 1.0, brass, 10), 0, .52, 0)); cd.add(at(cyl(.11, .08, .04, brass, 14), 0, 1.03, 0)); cd.add(at(cyl(.035, .035, .14, M(0xfffbea, { r: .9 }), 10), 0, 1.12, 0));
    const flame = new THREE.Mesh(new THREE.ConeGeometry(.03, .11, 10), new THREE.MeshBasicMaterial({ color: 0xffc04d })); flame.position.set(0, 1.25, 0); cd.add(flame);
    const halo = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: .25 })); halo.position.set(0, 1.24, 0); cd.add(halo);
    col(2.0, -1.9, .22); obj('candle', cd, [2.0, -1.1], '촛대');
    // 서가들 (서쪽 구석은 어두움)
    const shelfAt = (x, w, dark) => { const g = new THREE.Group(); g.position.set(x, 0, -D0 + .25); scene.add(g); const sM = M(dark ? 0x3e2a1c : 0x5d3a22, { r: .7 }); g.add(at(box(w, 2.2, .04, sM), 0, 1.1, -.2)); for (const s of [-1, 1]) g.add(at(box(.05, 2.2, .42, sM), s * w / 2, 1.1, 0)); for (let i = 0; i < 5; i++) { g.add(at(box(w, .04, .42, sM), 0, .05 + i * .52, 0)); if (i < 4) { let xx = -w / 2 + .06; while (xx < w / 2 - .1) { const bw = rnd(.05, .09); const bk = at(box(bw, rnd(.26, .34), .28, M([0x2e4a62, 0x4e3b30, 0x6a4f3a, 0x3c5a4a, 0x7b2d26][(Math.random() * 5) | 0], { r: .85 })), xx + bw / 2, .07 + i * .52 + .16, 0); g.add(bk); xx += bw + .01; } } } return g; };
    shelfAt(-1.4, 1.4, false); col(-1.4, -D0 + .25, .55);
    const sh = shelfAt(-3.3, 1.5, true); sh.position.z = -2.4; for (const ch of sh.children) ch.position.z -= .25;
    const kyeong = new THREE.Group(); kyeong.position.set(.15, 0, .25); sh.add(kyeong); kyeong.add(at(box(.5, .5, .3, M(0x4e342e, { r: .7 })), 0, .25, 0)); const ob = at(box(.42, .02, .3, M(0xf2e6c9, { r: .9 })), 0, .52, 0); ob.rotation.x = -.35; kyeong.add(ob); { const st = at(box(.012, .021, .3, M(0x8d1b1b)), 0, .53, 0); st.rotation.x = -.35; kyeong.add(st); }
    col(-3.3, -2.6, .5); obj('shelf', sh, [-3.0, -1.5], '구석 서가');
    // 병풍
    const scr = new THREE.Group(); scr.position.set(3.35, 0, -2.3); scr.rotation.y = -Math.PI / 4; scene.add(scr);
    const pT = ctex(128, 256, (g, w, h) => { g.fillStyle = '#efe3c4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4e342e'; g.lineWidth = 5; g.beginPath(); g.moveTo(20, h - 10); g.quadraticCurveTo(70, h * .6, 50, 30); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(60, h * .55); g.lineTo(110, h * .4); g.stroke(); for (let i = 0; i < 14; i++) { g.fillStyle = i % 3 ? '#f8bbd0' : '#e57373'; g.beginPath(); g.arc(rnd(20, 115), rnd(30, h * .7), rnd(4, 7), 0, 7); g.fill(); } g.strokeStyle = '#5d4037'; g.lineWidth = 8; g.strokeRect(0, 0, w, h); });
    for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(.32, 1.7, .02), [M(0x5d4037), M(0x5d4037), M(0x5d4037), M(0x5d4037), M(0xffffff, { map: pT, r: .9 }), M(0xffffff, { map: pT, r: .9 })]); p.position.set(-.8 + i * .31, .88, (i % 2) * .1); p.rotation.y = (i % 2 ? -.3 : .3); scr.add(p); }
    col(3.4, -2.4, .62); obj('screen', scr, [2.85, -1.4], '매화 병풍');
    // 돌이
    const dori = person(c, { s: .8, braid: true, top: 0xece4d2, bot: 0x8a9bb0, shoe: 0xe0d6c2, belt: 0x6d8b74 });
    dori.g.position.set(1.2, 0, .6); dori.g.rotation.y = -.79; scene.add(dori.g);
    const dch = chorong(c, false); dch.position.set(0, -.62, .08); dori.arms[0].add(dch); dori.arms[0].rotation.x = -.5;
    col(1.2, .6, .3); obj('dori', dori.g, [.75, 1.25], '꼬마 돌이');
    return { hinges, flame, halo, cL, fl2, eL, dori, dch, scrapM, dwF, lockB };
  },
  objects: {
    dori(a) {
      if (!a.flag('d0')) {
        a.setFlag('d0'); a.give('chorong', '불 꺼진 청사초롱이에요. 어디서 불을 옮겨 붙일 수 있을까요?'); a.refs.dch.visible = false;
        return a.look('🧒 꼬마 돌이', '<div class="paper"><i>“다, 당신은 누구예요? 옷이 왜 그래요? …나는 <b>돌이</b>예요. 자격루를 만드신 <b>장영실 나리의 꼬마 제자</b>예요.<br>큰일 났어요! 오늘 밤 보루각의 <b>자격루가 멈췄어요.</b> 새벽에 <b>파루 종</b>이 울리지 않으면 도성 문이 열리지 않아요. 나리는 먼 고을에 가셨고, 자격루 지기 아저씨는 감기로 누우셨어요.<br>그런데 아까 갓 쓴 <b>수상한 늙은 선비</b>가 보루각 근처를 서성였어요. 그 선비가 망가뜨린 게 틀림없어요! 그 사람이 서안 위에 <b>편지</b>를 두고 갔는데… 나는 글을 잘 못 읽어요.<br>이 초롱 좀 들어 줄래요? 불이 꺼져서 깜깜해요.”</i></div>', 'dori0');
      }
      if (!a.has('torch') && !a.flag('drawer')) return a.toast('돌이: “초롱에 불을 붙이려면 저기 <b>촛대</b>의 촛불을 옮겨 붙여요!”', 2600);
      if (!a.flag('done:shelf')) return a.toast('돌이: “편지에 서가 구석 책 이야기가 있었죠? 거긴 깜깜해서 초롱을 골라 들고 비춰야 해요.”', 2800);
      if (!a.flag('drawer')) return a.toast('돌이: “서랍에 새겨진 글자 다섯 개… 책 그림이랑 비교해 봐요!”', 2400);
      if (!a.flag('s1')) return a.toast('돌이: “아까 문틈으로 바람이 휙 불 때, 종이 조각이 <b>서쪽 서안 밑</b>으로 날아가는 걸 봤어요!”', 2800);
      a.toast('돌이: “이제 문살 자물쇠만 열면 돼요! 반 바퀴 돌려도 똑같은 문살…”', 2400);
    },
    letter(a) {
      a.done('letter');
      a.look('📜 선비의 편지', '<div class="paper"><b>자격루를 살리고 싶은 아이에게</b><br>먼저 <b>바른 소리</b>를 알아야 한다. 바른 소리(훈민정음)의 <b>다섯 뿌리 글자</b>는 소리를 낼 때 어디의 <b>모양</b>을 본떴는가? 어두운 <b>서가 구석의 책</b>이 알려 줄 것이다. 그 짝을 바르게 맞히면 <b>서안 서랍</b>이 열린다.<br>서두르지 마라. 스스로 깨친 것은 잊히지 않는 법이니.<br><span style="color:#8d6e63">…(편지 아래쪽이 찢겨 나갔어요. 찢긴 조각은 어디로 갔을까요?)</span><br><div style="text-align:right">— 한 늙은 선비</div></div>', 'letter');
    },
    candle(a, sel) {
      if (a.has('torch')) return a.toast('촛불이 살랑살랑 흔들려요. 🕯️', 1500);
      if (sel !== 'chorong') return a.toast(a.has('chorong') ? '🏮 불 꺼진 청사초롱을 골라 촛불에 대 봐요.' : '촛불이 살랑살랑… 이 불을 옮겨 붙일 등이 있으면 좋겠어요.', 2200);
      a.take('chorong'); a.give('torch', '청사초롱에 불이 켜졌어요! 골라 들면 어두운 곳을 비출 수 있어요.'); a.done('candle');
      a.toast('촛불을 청사초롱에 옮겨 붙였어요! 🏮 이제 초롱을 골라 들면 어두운 곳을 비출 수 있어요.', 2800);
    },
    shelf(a, sel) {
      if (sel !== 'torch') return a.toast(a.has('torch') ? '구석이 깜깜해요. 🏮 불 켠 초롱을 골라 들고 비춰 봐요.' : '서가 구석은 촛불 빛이 닿지 않아 깜깜해요. 책 제목이 하나도 안 보여요.', 2400);
      a.done('shelf'); a.look('📖 서가 구석의 책', HAERYE_HTML(), 'haerye');
    },
    drawer(a) {
      if (a.flag('drawer')) return a.toast('서랍은 비었어요.', 1400);
      a.lock({ type: 'match', title: '🗝️ 바른 소리 서랍', intro: '<div class="paper">서랍 앞에 다섯 글자가 새겨져 있어요. <b>“각 글자는 소리 낼 때 어떤 모양을 본떴는가?”</b></div>',
        left: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅅ', 'ㅇ'].map(x => `<b style="font-size:26px;color:#b71c1c">${x}</b>`), right: ['입(입술) 모양', '목구멍 모양', '혀뿌리가 목구멍을 막는 모양', '이(치아) 모양', '혀끝이 윗잇몸에 닿는 모양'], answer: [2, 4, 0, 3, 1],
        ok: '딸깍! 서랍이 스르르 열려요.', onSolve: () => { a.setFlag('drawer'); a.done('drawer'); a.give('fishkey', '물고기 모양 열쇠예요.'); setTimeout(() => a.look('🐟 서랍 속', '<div class="paper">서랍 안에 <b>물고기 모양 열쇠</b>와 쪽지가 들어 있어요. (물고기는 잘 때도 눈을 뜨고 있어서, 옛사람들은 자물쇠를 물고기 모양으로 만들어 물건을 잘 지키라는 뜻을 담았대요.)<br><br><b>선비의 둘째 쪽지</b><br>“잘했구나. 이제 문을 열 말은 <b>문살</b>이 알고 있다. 일곱 짝 문살 가운데 <b>점대칭</b>인 문살 위의 글자만 <b>왼쪽부터</b> 모아 읽어라.<br>물고기 열쇠는 보루각에서 쓸 것이니 잘 간직하거라.”</div>', 'note2'), 1200); } });
    },
    under(a, sel) {
      if (a.flag('s1')) return a.toast('서안 밑엔 이제 먼지뿐이에요.', 1400);
      if (sel !== 'torch') return a.toast(a.has('torch') ? '서안 밑 그늘이 깜깜해요. 🏮 초롱을 골라 들고 비춰 봐요.' : '서안 밑 그늘이 너무 깜깜해요. 뭔가 하얀 게 살짝 보이는 것 같기도…', 2200);
      a.setFlag('s1'); a.done('under'); a.refs.scrapM.visible = false;
      a.give('scrap1', '편지에서 찢겨 나간 조각이에요.');
      a.look('📜 찢어진 쪽지 조각 ①', '<div class="paper">초롱을 비추자 서안 밑에서 종이 조각이 나왔어요! 선비의 편지 아래쪽이에요.<br><i>“…새벽을 여는 <b>파루 종</b>은 몇 번 칠까? 밤을 닫는 <b>인정 종</b>이 스물여덟 번이니, 파루 = <b>28 +</b>”</i><br><span style="color:#8d6e63">(뒷부분은 또 찢겨 있어요. 나머지 조각을 찾으면 합쳐 봐요.)</span></div>');
    },
    doors(a) {
      if (a.flag('open')) return;
      if (!a.flag('drawer')) return a.toast('분합문이 안쪽 빗장의 <b>글자 자물쇠</b>로 잠겨 있어요. 글자 바퀴가 세 개! 무슨 말을 맞춰야 할지 아직 몰라요.', 2600);
      if (!a.flag('s1')) return a.toast('돌이: “잠깐만요! 선비 편지 아래쪽 찢긴 조각을 아직 못 찾았어요. 아까 바람에 <b>서쪽 서안 밑</b>으로 날아갔는데…”', 3000);
      a.lock({ type: 'dial', title: '🚪 분합문 글자 자물쇠', intro: `<div class="paper">“<b>점대칭</b>인 문살 위의 글자만 <b>왼쪽부터</b> 모아 읽어라.”${DOORS_HTML()}<small>점대칭: 한 점을 중심으로 반 바퀴(180°) 돌렸을 때 처음 모양과 완전히 겹치는 도형</small></div>`,
        wheels: [SYL, SYL, SYL], answer: ['물', '시', '계'], ok: '덜컥! 빗장이 풀렸어요.',
        onSolve: () => { a.setFlag('open'); a.done('doors'); a.toast('물·시·계, <b>물시계</b>! 빗장이 풀리자 문짝들이 차례로 접혀 올라가 들쇠에 걸려요. 이것이 <b>들어열개</b> 문이에요!', 3600); setTimeout(() => a.next(), 4600); } });
    },
    screen(a) { a.toast('매화가 그려진 여섯 폭 병풍이에요. 뒤에는 아무것도 없어요.', 1800); },
    inkstone(a) { a.toast('벼루에 먹이 곱게 갈려 있고 붓끝이 아직 촉촉해요. 누군가 방금까지 여기서 글을 썼나 봐요!', 2400); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.flame) return;
    const f = 1 + Math.sin(tt * 13) * .08 + Math.sin(tt * 7.3) * .06; r.flame.scale.set(1, f, 1); r.halo.scale.setScalar(f); r.cL.intensity = 8 * f; r.fl2.scale.y = 2 - f; r.eL.intensity = 4.5 * (2 - f);
    r.dori.head.rotation.y = Math.sin(tt * .8) * .2; r.dori.g.position.y = Math.abs(Math.sin(tt * 1.6)) * .015;
    if (a.flag('drawer')) r.dwF.position.z = Math.min(.24, r.dwF.position.z + dt * .5);
    if (a.flag('open')) { r.lockB.visible = false; r.oe = (r.oe || 0) + dt; r.hinges.forEach((h, k) => { const d = Math.abs(k - 3) * .35; h.rotation.x = Math.PI / 2 * .96 * sm(r.oe, .6 + d, 2.0 + d); }); }
  },
};

/* ---------- 방 2 : 달빛 궁궐 마당과 언 연못 ---------- */
const TH = [[3.5, 4.2, 3.9, 2.7], [4.0, 4.6, 3.4, 4.5], [5.1, 3.8, 2.9, 4.3], [4.4, 4.0, 4.7, 3.6], [3.9, 3.0, 4.1, 3.3]];
const ICE_PATH = [[8.2, -.8], [10.2, -.8], [11.8, -.8], [11.8, -2.4], [13.4, -2.4], [15.0, -2.4], [15.0, -.8], [15.0, .8], [16.6, .8], [18.4, .8]];
const ICE_ANS = ['up', 'up', 'left', 'up', 'up', 'right', 'right', 'up', 'up'];
const iceShade = t => { const v = Math.round(150 + (clamp(t, 2.6, 5.2) - 2.6) / 2.6 * 100); return `rgb(${v - 18},${v - 6},${Math.min(255, v + 8)})`; };
function iceSVG() {
  const cw = 60, chh = 42, ox = 36, oy = 58; const Wd = ox * 2 + cw * 4, Ht = oy + chh * 5 + 58;
  let s = `<svg viewBox="0 0 ${Wd} ${Ht}" width="100%" style="max-width:330px"><rect width="${Wd}" height="${Ht}" rx="10" fill="#f2f7fb"/><text x="${Wd / 2}" y="20" font-size="14" text-anchor="middle" fill="#37474f">연못 얼음 두께 (단위: 치)</text>`;
  s += `<text x="${ox + cw * 2.5}" y="${oy - 14}" font-size="15" text-anchor="middle" fill="#6d4c41">🏯 보루각</text><path d="M${ox + cw * 2.5} ${oy - 2} l-6 8 h12 z" fill="#6d4c41"/>`;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const x = ox + c * cw, y = oy + (4 - r) * chh, t = TH[r][c]; s += `<rect x="${x}" y="${y}" width="${cw}" height="${chh}" fill="${iceShade(t)}" stroke="#78909c"/><text x="${x + cw / 2}" y="${y + chh / 2 + 6}" font-size="17" text-anchor="middle" fill="#263238">${t.toFixed(1)}</text>`; }
  s += `<path d="M${ox + cw * 1.5} ${oy + chh * 5 + 4} l-6 8 h12 z" fill="#2e7d32"/><text x="${ox + cw * 1.5}" y="${oy + chh * 5 + 30}" font-size="14" text-anchor="middle" fill="#2e7d32">🚶 출발 (마당 돌계단)</text>`;
  return s + `<text x="${Wd / 2}" y="${Ht - 6}" font-size="11" text-anchor="middle" fill="#607d8b">지도 위쪽(⬆️)이 보루각 쪽이에요</text></svg>`;
}
function ledgerSVG() {
  const D = [['4월', '42'], ['5월', '46'], ['6월', '75'], ['7월', '89'], ['8월', null]];
  let s = '<svg viewBox="0 0 340 250" width="100%" style="max-width:380px"><rect width="340" height="250" rx="8" fill="#f3e9cf"/><text x="170" y="28" font-size="17" text-anchor="middle" fill="#4e342e">측우 기록 · 1446년 서운관</text><text x="170" y="48" font-size="12" text-anchor="middle" fill="#6d4c41">측우기에 고인 빗물의 깊이 (단위: 푼)</text>';
  D.forEach(([m, v], i) => { const y = 70 + i * 28; s += `<text x="90" y="${y + 16}" font-size="16" fill="#3e2723">${m}</text><line x1="80" y1="${y + 24}" x2="260" y2="${y + 24}" stroke="#bcaaa4"/>`; s += v ? `<text x="230" y="${y + 16}" font-size="17" text-anchor="end" fill="#3e2723">${v}</text>` : `<ellipse cx="215" cy="${y + 10}" rx="36" ry="14" fill="#5d6d7e" opacity=".55"/><ellipse cx="225" cy="${y + 14}" rx="22" ry="9" fill="#34495e" opacity=".5"/><text x="262" y="${y + 16}" font-size="11" fill="#c62828">← 물에 번짐!</text>`; });
  s += '<rect x="60" y="214" width="220" height="26" rx="6" fill="#fff8e1" stroke="#a1887f"/><text x="170" y="232" font-size="15" text-anchor="middle" fill="#bf360c">다섯 달의 평균: 66푼</text>';
  return s + '</svg>';
}
function sundialSVG() {
  const A = ['🐭', '🐮', '🐯', '🐰', '🐲', '🐍', '🐴', '🐑', '🐵', '🐔', '🐶', '🐷'], N = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
  let s = '<svg viewBox="0 0 340 210" width="100%" style="max-width:380px"><rect width="340" height="210" rx="10" fill="#1d2440"/><path d="M40 60 A130 120 0 0 0 300 60 Z" fill="#b8860b" stroke="#ffe082" stroke-width="3"/>';
  for (let i = 0; i < 7; i++) { const t = Math.PI - i * Math.PI / 6, x = 170 + Math.cos(t) * 110, y = 64 + Math.sin(t) * 92 * .9; const k = (i + 3) % 12; s += `<text x="${x}" y="${y}" font-size="19" text-anchor="middle">${A[k]}</text><text x="${x}" y="${y + 16}" font-size="11" text-anchor="middle" fill="#fff8e1">${N[k]}시</text>`; }
  s += '<line x1="170" y1="60" x2="250" y2="20" stroke="#eceff1" stroke-width="3"/><text x="170" y="200" font-size="12" text-anchor="middle" fill="#ffe082">시각 자리에 글자 대신 12지신 동물 그림</text>';
  return s + '</svg>';
}
const room2 = {
  id: 'court', name: '달빛 궁궐 마당', bounds: { type: 'rect', hw: 9, hd: 7.5 }, start: { x: 0, z: 6.3, yaw: 0 }, bg: 0x070d22, exposure: 1.3,
  models: [],
  decoys: ['pumgye', 'hall', 'haetae'],
  intro: '🌙 <b>달빛 궁궐 마당</b><br>눈 덮인 넓은 마당에 품계석이 줄지어 서 있어요. 오른쪽 <b>꽁꽁 언 연못</b> 건너 <b>보루각</b>에 희미한 불빛이 보여요. 그런데 연못가에 <b>갓 쓴 선비</b>가 서 있어요!',
  hints: ['돌이, 선비, 잠든 수문장 아저씨의 말을 잘 들어요. 측우기와 앙부일구도 살펴봐요. 연못을 건너려면 <b>얼음 두께 지도</b>가 있어야 하고, 보루각에 가져갈 물건도 챙겨야 해요.', '선비의 물음은 측우기·앙부일구·훈민정음을 만든 까닭이에요. 궤짝 비밀번호는 측우 기록에서 번진 달의 비의 양: (평균) × (달 수) = (모두 더한 값)이에요. 쇠구슬은 언 드무 속에 있어요. 수문장 초소 화로 위 <b>뜨거운 물</b>을 부어 녹여요. 얼음은 <b>4치 이상</b>(4치도 포함!)인 칸만 밟아요.', '궤짝: 66 × 5 = 330, 330 − (42 + 46 + 75 + 89) = <b>78</b>. 선비: 비가 내린 양 / 글을 모르는 백성도 시각을 알게 / 백성이 쉽게 배워 쓰게. 연못: ⬆️ ⬆️ ⬅️ ⬆️ ⬆️ ➡️ ➡️ ⬆️ ⬆️.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, rnd, col, obj } = c; const TK = texKit(c);
    const W = new THREE.Group(); scene.add(W);
    const sky = new THREE.Mesh(new THREE.SphereGeometry(58, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, map: ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#02050f'); gr.addColorStop(.45, '#14244f'); gr.addColorStop(.52, '#25386a'); gr.addColorStop(1, '#0b1228'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.25, 1)})`; g.beginPath(); g.arc(rnd(0, w), rnd(0, h * .48), rnd(.5, 1.4), 0, 7); g.fill(); } }) }));
    scene.add(sky);
    const moon = new THREE.Mesh(new THREE.CircleGeometry(2.6, 40), new THREE.MeshBasicMaterial({ color: 0xfff7dc })); moon.position.set(-22, 24, -34); moon.lookAt(0, 2, 0); scene.add(moon);
    const mh = new THREE.Mesh(new THREE.CircleGeometry(7, 40), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: ctex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(64, 64, 10, 64, 64, 64); gr.addColorStop(0, 'rgba(255,245,210,.55)'); gr.addColorStop(1, 'rgba(255,245,210,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }) })); mh.position.set(-21.8, 23.9, -33.8); mh.lookAt(0, 2, 0); scene.add(mh);
    scene.add(new THREE.HemisphereLight(0x8aa0e0, 0x2b2a33, .8)); scene.add(new THREE.AmbientLight(0x283050, .4));
    const mL = new THREE.DirectionalLight(0xc4d4ff, 1.05); mL.position.set(8, 20, 14); scene.add(mL);
    // 바닥 (박석) · 어도
    TK.stone.wrapS = TK.stone.wrapT = THREE.RepeatWrapping; TK.stone.repeat.set(6, 9);
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(39.3, 60), M(0xffffff, { r: .95, map: TK.stone })); gr.rotation.x = -Math.PI / 2; gr.position.set(-10.35, 0, 0); W.add(gr);
    W.add(at(box(2.2, .06, 15, M(0xb5b2aa, { r: .9 })), 0, .03, -.6));
    for (let i = 0; i < 26; i++) { const sx = rnd(-8.8, 8.6), sz = rnd(-7.4, 7.4); if (Math.abs(sx) < 3 && sz > -6 && sz < 7) continue; const sn = at(sph(rnd(.4, 1.1), M(0xf2f6ff, { r: 1 }), 12), sx, 0, sz); sn.scale.y = .07; W.add(sn); }
    // 품계석
    const pM = M(0xa5a199, { r: .95 }); let pum = null;
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
      const x = s * 2.0, z = -3 + 1.5 * i; const g = new THREE.Group(); g.position.set(x, 0, z); W.add(g);
      g.add(at(box(.32, .5, .18, pM), 0, .25, 0)); const cp = at(cyl(.16, .16, .18, pM, 12), 0, .5, 0); cp.rotation.x = Math.PI / 2; cp.scale.y = .9; g.add(cp);
      const lb = label(c, .26, .13, `정${i + 1}품`, '#a5a199', '#2b2b2b', 64); lb.position.set(0, .3, .092); g.add(lb);
      g.add(at(box(.3, .02, .16, M(0xf5f8ff, { r: 1 })), 0, .6, 0));
      col(x, z, .25); if (s === 1 && i === 0) pum = g;
    }
    obj('pumgye', pum, [1.2, -2.5], '정1품 품계석');
    // 월대와 근정전
    const stM = M(0xb3aea4, { r: .95 });
    W.add(at(box(19, .7, 9, stM), 0, .35, -12.8)); W.add(at(box(13, .7, 6.4, stM), 0, 1.05, -13.2));
    for (let k = 0; k < 3; k++) W.add(at(box(2.4, .234 * (k + 1), .34, stM), 0, .117 * (k + 1), -7.47 - .33 * k));
    for (let k = 0; k < 3; k++) W.add(at(box(2.2, .7 + .234 * (k + 1), .3, stM), 0, (.7 + .234 * (k + 1)) / 2, -9.15 - .28 * k));
    const railM = M(0xc9c4b8, { r: .95 });
    const rails = (x0, x1, z, y, skip) => { for (let x = x0; x <= x1 + .01; x += 1.2) { if (Math.abs(x) < skip) continue; W.add(at(box(.14, .55, .14, railM), x, y + .27, z)); } for (const [a0, a1] of [[x0, -skip], [skip, x1]]) if (a1 > a0) W.add(at(box(a1 - a0, .08, .08, railM), (a0 + a1) / 2, y + .45, z)); };
    rails(-9.2, 9.2, -8.36, .7, 1.4); rails(-6.2, 6.2, -10.06, 1.4, 1.3);
    hanok(c, W, TK, { x: 0, y: 1.4, z: -13.6, w: 11, d: 5, ch: 3.0, base: .3, front: 'lattice', nx: 5, two: true, rh: 1.6 });
    for (const s of [-1, 1]) { const dm = new THREE.Group(); dm.position.set(s * 6.6, .7, -9.2); W.add(dm); dm.add(at(cyl(.4, .33, .5, M(0x6d5a2e, { r: .5, m: .3 }), 16), 0, .25, 0)); dm.add(at(box(.7, .12, .7, stM), 0, -.02, 0)); }
    // 서쪽 행각, 남쪽 집현전과 행각
    hanok(c, W, TK, { x: -11.3, z: 0, ry: Math.PI / 2, w: 18, d: 3, ch: 2.4, front: 'lattice', nx: 8 });
    hanok(c, W, TK, { x: 0, z: 10.9, ry: Math.PI, w: 9, d: 4, ch: 2.6, front: 'open', glow: 0xffc98a, nx: 4 });
    for (const s of [-1, 1]) hanok(c, W, TK, { x: s * 10.4, z: 10.6, ry: Math.PI, w: 9, d: 3, ch: 2.3, front: 'lattice', nx: 4 });
    const jL = new THREE.PointLight(0xffb066, 5, 10, 1.3); jL.position.set(0, 2.2, 8.2); W.add(jL);
    // 석등 넷
    const lamps = [];
    for (const [x, z] of [[-4.2, 5.2], [4.2, 5.2], [-6.6, -4.4], [6.6, -4.4]]) {
      const g = new THREE.Group(); g.position.set(x, 0, z); W.add(g); g.add(at(box(.6, .2, .6, stM), 0, .1, 0)); g.add(at(cyl(.12, .14, 1.0, stM, 8), 0, .7, 0)); g.add(at(box(.5, .1, .5, stM), 0, 1.25, 0));
      const fb = at(box(.32, .34, .32, M(0xffd28a, { e: 0xffa040, ei: 1.1 })), 0, 1.47, 0); g.add(fb); const cap = at(new THREE.Mesh(new THREE.ConeGeometry(.42, .36, 4), stM), 0, 1.82, 0); cap.rotation.y = Math.PI / 4; g.add(cap); g.add(at(sph(.06, stM, 8), 0, 2.03, 0));
      const capS = at(new THREE.Mesh(new THREE.ConeGeometry(.3, .16, 4), M(0xf5f8ff, { r: 1 })), 0, 1.96, 0); capS.rotation.y = Math.PI / 4; g.add(capS);
      const L = new THREE.PointLight(0xffb36b, 5, 10, 1.2); L.position.set(x, 1.5, z); W.add(L); lamps.push(L); col(x, z, .38);
    }
    // 측우기
    const rg = new THREE.Group(); rg.position.set(5.4, 0, -3.2); W.add(rg); const bronze = M(0x7a6a3a, { r: .45, m: .35 });
    rg.add(at(box(.55, .55, .55, M(0xb7b2a8, { r: .95 })), 0, .275, 0)); const rgl = label(c, .32, .1, '측우대', '#b7b2a8', '#3a3a3a', 60); rgl.position.set(0, .35, .28); rg.add(rgl);
    rg.add(at(cup(c, .1, .1, .4, bronze, 18), 0, .75, 0)); for (const y of [.62, .88]) rg.add(at(cyl(.106, .106, .03, M(0x5a4a24, { r: .5, m: .3 }), 18), 0, y, 0));
    rg.add(at(cyl(.09, .09, .02, M(0xe8f1ff, { r: .2 }), 18), 0, .88, 0));
    const book = at(box(.2, .03, .26, M(0x4e5d6c, { r: .85 })), .14, .565, .1); book.rotation.y = .3; rg.add(book);
    col(5.4, -3.2, .4); obj('raingauge', rg, [5.4, -2.2], '측우기와 측우 기록');
    // 앙부일구
    const sd = new THREE.Group(); sd.position.set(-5.4, 0, -3.2); W.add(sd);
    sd.add(at(box(.6, .18, .6, M(0xb7b2a8, { r: .95 })), 0, .09, 0)); sd.add(at(cyl(.18, .22, .72, M(0xb7b2a8, { r: .95 }), 10), 0, .54, 0)); sd.add(at(box(.5, .08, .5, M(0xb7b2a8, { r: .95 })), 0, .94, 0));
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(.3, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M(0xb8862e, { r: .4, m: .45, side: THREE.DoubleSide })); bowl.position.y = 1.28; sd.add(bowl);
    sd.add(at(new THREE.Mesh(new THREE.TorusGeometry(.3, .02, 6, 30), M(0x8d6e2a, { r: .4, m: .4 })), 0, 1.28, 0)).children; sd.children[sd.children.length - 1].rotation.x = Math.PI / 2;
    for (let i = 0; i < 4; i++) { const lg = at(cyl(.02, .025, .32, M(0x6d5a2e, { r: .5 }), 6), Math.cos(i * 1.57 + .78) * .2, 1.1, Math.sin(i * 1.57 + .78) * .2); sd.add(lg); }
    const gn = at(cyl(.008, .008, .4, M(0xeceff1, { r: .3, m: .5 }), 6), 0, 1.2, -.05); gn.rotation.x = .75; sd.add(gn);
    col(-5.4, -3.2, .4); obj('sundial', sd, [-5.4, -2.2], '앙부일구 (해시계)');
    // 드무 (꽁꽁 언 물, 쇠구슬이 갇힘)
    const du = new THREE.Group(); du.position.set(-4.2, 0, -6.6); W.add(du);
    du.add(at(box(1.0, .26, 1.0, stM), 0, .13, 0)); du.add(at(cup(c, .48, .38, .62, M(0x6b5a30, { r: .5, m: .35 })), 0, .57, 0));
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.48, .035, 8, 32), M(0x5a4a24, { r: .5, m: .3 })); rim.rotation.x = Math.PI / 2; rim.position.y = .88; du.add(rim);
    for (const s of [-1, 1]) { const hd = new THREE.Mesh(new THREE.TorusGeometry(.06, .015, 6, 12), M(0x5a4a24, { r: .5, m: .3 })); hd.position.set(s * .49, .72, 0); hd.rotation.y = Math.PI / 2; du.add(hd); }
    const iceD = at(cyl(.45, .45, .04, M(0xdff0ff, { r: .15, t: true, op: .82 }), 28), 0, .8, 0); du.add(iceD);
    const water = at(cyl(.44, .44, .02, M(0x1b3150, { r: .1 }), 28), 0, .76, 0); water.visible = false; du.add(water);
    const ballD = at(sph(.06, M(0x3a3f44, { r: .3, m: .5 }), 14), .05, .79, .08); du.add(ballD);
    col(-4.2, -6.6, .6); obj('dumu', du, [-4.2, -5.6], '드무 (큰 물독)');
    // 해태
    const ht = new THREE.Group(); ht.position.set(4.2, 0, -6.6); W.add(ht); const hM = M(0xb9b4aa, { r: .95 }), hD = M(0x8f8a80, { r: .95 });
    ht.add(at(box(.8, .5, 1.0, hM), 0, .25, 0)); const bd = at(sph(.3, hM, 14), 0, .78, -.08); bd.scale.set(.95, .9, 1.25); ht.add(bd);
    for (const s of [-1, 1]) { ht.add(at(cyl(.07, .08, .42, hM, 8), s * .15, .7, .22)); ht.add(at(sph(.08, hM, 8), s * .15, .52, .28)); ht.add(at(sph(.1, hM, 8), s * .2, .62, -.32)); }
    const hh = new THREE.Group(); hh.position.set(0, 1.12, .2); ht.add(hh); hh.add(sph(.2, hM, 14)); hh.add(at(box(.22, .13, .16, hM), 0, -.05, .18)); hh.add(at(sph(.035, M(0x3a3a3a), 8), 0, -.01, .27));
    for (const s of [-1, 1]) { hh.add(at(sph(.03, M(0x2b2b2b), 8), s * .08, .06, .17)); hh.add(at(box(.08, .025, .03, hD), s * .08, .11, .17)); hh.add(at(sph(.06, hM, 8), s * .17, .1, -.02)); }
    hh.add(at(box(.14, .025, .02, M(0x6d4c41)), 0, -.1, .265)); hh.add(at(new THREE.Mesh(new THREE.ConeGeometry(.04, .16, 8), hM), 0, .24, .02));
    for (let i = 0; i < 9; i++) { const a2 = -1.2 + i * .3; ht.add(at(sph(.075, hD, 8), Math.sin(a2) * .24, 1.0 + Math.cos(a2) * .05, .1 - Math.cos(a2) * .12)); }
    const tl = at(sph(.09, hD, 8), 0, .95, -.5); ht.add(tl); ht.add(at(sph(.06, hD, 8), 0, 1.06, -.46));
    ht.rotation.y = 0; col(4.2, -6.6, .6); obj('haetae', ht, [4.2, -5.6], '해태 돌조각');
    // 근정전 오르는 계단 (꾸밈)
    const st = new THREE.Group(); st.position.set(0, 0, -7.5); W.add(st); st.add(at(box(1.0, .02, .3, M(0xd8d2c4, { r: .9 })), 0, .245, .03));
    obj('hall', st, [0, -6.5], '근정전 돌계단');
    // 수문장 초소
    const hut = new THREE.Group(); hut.position.set(-7.6, 0, 4.7); W.add(hut); const wd = M(0x6d3f22, { r: .8 });
    for (const [x, z] of [[-.7, -1.1], [.8, -1.1], [-.7, 1.1], [.8, 1.1]]) hut.add(at(cyl(.07, .07, 2.3, M(0x8a3b24, { r: .8 }), 8), x, 1.15, z));
    hut.add(at(box(.06, 2.3, 2.3, M(0xffffff, { map: TK.plaster })), -.75, 1.15, 0)); const hr = roofMesh(c, TK, 2.6, 3.2, .8, .2); hr.rotation.y = Math.PI / 2; hr.position.y = 2.35; hut.add(hr);
    hut.add(at(box(.42, .42, 1.6, wd), -.25, .21, 0));
    const gd = person(c, { sit: true, jeon: true, sleep: true, top: 0x2c4f8f, bot: 0x2c4f8f, belt: 0xc62828, beard: 0x2b2b2b });
    gd.g.position.set(-7.85, 0, 4.4); gd.g.rotation.y = Math.PI / 2; W.add(gd.g); gd.head.rotation.x = .35; gd.arms.forEach(p => p.rotation.x = -.6);
    const spear = at(cyl(.015, .015, 2.3, M(0x5d4037), 6), -7.95, 1.1, 5.6); spear.rotation.x = .12; W.add(spear); W.add(at(new THREE.Mesh(new THREE.ConeGeometry(.04, .2, 6), M(0xcfd8dc, { r: .3, m: .6 })), -7.95, 2.3, 5.46));
    const zz = new THREE.Sprite(new THREE.SpriteMaterial({ map: ctex(128, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#e3f2fd'; g.font = '30px Jua, sans-serif'; g.fillText('Z', 10, 50); g.font = '24px Jua, sans-serif'; g.fillText('z', 50, 34); g.font = '18px Jua, sans-serif'; g.fillText('z', 82, 20); }), transparent: true, depthWrite: false })); zz.scale.set(.6, .3, 1); zz.position.set(-7.6, 1.75, 4.4); W.add(zz);
    col(-7.6, 4.4, .5); col(-7.6, 5.3, .3); col(-6.8, 3.6, .15); col(-6.8, 5.8, .15); obj('guard', gd.g, [-6.5, 4.3], '잠든 수문장 아저씨');
    const fire = new THREE.Group(); fire.position.set(-6.2, 0, 5.7); W.add(fire); const iron = M(0x2e2e2e, { r: .6, m: .4 });
    for (let i = 0; i < 3; i++) fire.add(at(cyl(.02, .02, .42, iron, 6), Math.cos(i * 2.09) * .2, .21, Math.sin(i * 2.09) * .2));
    fire.add(at(cyl(.28, .18, .2, iron, 16), 0, .5, 0)); const coal = at(cyl(.24, .24, .05, M(0x330000, { e: 0xff4a1a, ei: 1.2 }), 16), 0, .58, 0); fire.add(coal);
    const fL = new THREE.PointLight(0xff7a3a, 4, 7, 1.3); fL.position.set(-6.2, 1.0, 5.7); W.add(fL);
    const kt = new THREE.Group(); kt.position.set(-6.2, 0, 5.7); W.add(kt); const kM = M(0x9e8a5a, { r: .4, m: .4 });
    const kb = at(sph(.15, kM, 16), 0, .73, 0); kb.scale.y = .8; kt.add(kb); kt.add(at(cyl(.06, .09, .06, kM, 12), 0, .85, 0));
    const sp = at(cyl(.015, .03, .2, kM, 8), .17, .78, 0); sp.rotation.z = -1.0; kt.add(sp); const hdl = new THREE.Mesh(new THREE.TorusGeometry(.1, .012, 6, 16, Math.PI), kM); hdl.position.set(0, .86, 0); kt.add(hdl);
    const steam = []; for (let i = 0; i < 5; i++) { const s = at(sph(.05, M(0xffffff, { t: true, op: .35, r: 1 }), 8), .26, .9, 0); W.add(s); s.position.set(-6.2 + .26, .9, 5.7); steam.push(s); }
    col(-6.2, 5.7, .35); obj('kettle', kt, [-5.6, 5.0], '화로 위 주전자');
    const ch = new THREE.Group(); ch.position.set(-7.9, 0, 2.6); W.add(ch);
    ch.add(at(box(.6, .55, .95, M(0x7b4a2a, { r: .7 })), 0, .3, 0)); ch.add(at(box(.62, .05, .97, M(0x5d3720, { r: .7 })), 0, .6, 0));
    for (const z of [-.47, .47]) for (const y of [.08, .52]) ch.add(at(box(.64, .05, .05, M(0xc9a227, { r: .4, m: .5 })), 0, y, z));
    const lockP = at(box(.03, .16, .14, M(0xc9a227, { r: .35, m: .55 })), .31, .4, 0); ch.add(lockP);
    for (let i = 0; i < 2; i++) { const wh = at(cyl(.035, .035, .03, M(0xfff3c4, { r: .4 }), 10), .33, .4, -.03 + i * .06); wh.rotation.z = Math.PI / 2; ch.add(wh); }
    const lid = new THREE.Group(); lid.position.set(-.3, .6, 0); ch.add(lid); lid.add(at(box(.62, .06, .97, M(0x8d5a36, { r: .7 })), .3, .03, 0));
    col(-7.9, 2.6, .5); obj('chest', ch, [-7.0, 2.6], '자격루 지기 궤짝');
    // 동쪽 돌난간 · 연못
    for (const z of [-7.5, -6.5, -5.5, -4.5, -3.5, -2.5, -1.5, -.1, .9, 1.9, 2.9, 3.9, 4.9, 5.9, 6.9, 7.5]) W.add(at(box(.16, .65, .16, railM), 9.15, .33, z));
    for (const [z0, z1] of [[-7.5, -1.5], [-.1, 7.5]]) W.add(at(box(.08, .08, z1 - z0, railM), 9.15, .55, (z0 + z1) / 2));
    W.add(at(box(.3, .6, 60, stM), 9.45, -.25, 0));
    const pd = new THREE.Group(); pd.position.set(8.95, 0, -.8); W.add(pd);
    pd.add(at(box(.5, .14, 1.2, stM), .55, -.08, 0)); pd.add(at(box(.5, .14, 1.2, stM), .9, -.2, 0)); pd.add(at(box(.08, .3, .08, M(0x5d4037)), .35, .15, -.62)); pd.add(at(box(.08, .3, .08, M(0x5d4037)), .35, .15, .62));
    obj('pond', pd, [8.0, -.8], '언 연못 돌계단');
    const iceT = ctex(512, 512, (g, w, h) => { g.fillStyle = '#c9dbea'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.1, .45)})`; g.beginPath(); g.ellipse(rnd(0, w), rnd(0, h), rnd(10, 60), rnd(4, 20), rnd(0, 3), 0, 7); g.fill(); } g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1.5; for (let i = 0; i < 18; i++) { let x = rnd(0, w), y = rnd(0, h); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += rnd(-40, 40); y += rnd(-40, 40); g.lineTo(x, y); } g.stroke(); } }, [7, 10]);
    const ice = new THREE.Mesh(new THREE.PlaneGeometry(41, 60), M(0xffffff, { r: .25, map: iceT })); ice.rotation.x = -Math.PI / 2; ice.position.set(29.8, -.3, 0); W.add(ice);
    for (let r = 0; r < 5; r++) for (let cc = 0; cc < 4; cc++) { const t = TH[r][cc]; const tl = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 1.52), M(new THREE.Color(iceShade(t)).getHex(), { r: .2, t: true, op: .78 })); tl.rotation.x = -Math.PI / 2; tl.position.set(10.2 + 1.6 * r, -.29, -2.4 + 1.6 * cc); W.add(tl); if (t < 3.5) { const ck = screen(c, 1.3, 1.3, 128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(30,50,70,.7)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { let x = 64, y = 64; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += rnd(-22, 22); y += rnd(-22, 22); g.lineTo(x, y); } g.stroke(); } }, { transparent: true, depthWrite: false }); ck.rotation.x = -Math.PI / 2; ck.position.set(10.2 + 1.6 * r, -.28, -2.4 + 1.6 * cc); W.add(ck); } }
    for (const x of [9.4, 11.0, 12.6, 14.2, 15.8, 17.4]) for (const z of [-3.2, -1.6, 0, 1.6, 3.2]) { W.add(at(cyl(.03, .03, .45, M(0x5d4037), 6), x, -.08, z)); W.add(at(sph(.04, M(0xffffff, { r: 1 }), 6), x, .16, z)); }
    // 보루각 (멀리)
    const pv = new THREE.Group(); pv.position.set(22.5, 0, 0); W.add(pv);
    pv.add(at(box(9.4, 1.2, 7.8, stM), 0, .3, 0)); pv.add(at(box(8.6, .06, 7.0, M(0x9c6a3c, { r: .7 })), 0, .93, 0));
    for (const x of [-4.2, 0, 4.2]) for (const z of [-3.4, 3.4]) pv.add(at(cyl(.12, .14, 2.6, M(0x8a3b24, { r: .8 }), 10), x, 2.2, z));
    for (const z of [-3.45, 3.45]) pv.add(at(box(8.5, 2.4, .08, M(0xffffff, { map: TK.plaster })), 0, 2.1, z));
    pv.add(at(box(8.9, .32, 7.3, M(0xffffff, { map: TK.dan })), 0, 3.66, 0)); const pr = roofMesh(c, TK, 11.4, 9.6, 2.0, .45); pr.position.y = 3.8; pv.add(pr);
    for (let k = 0; k < 3; k++) pv.add(at(box(.4, .3 + .3 * k, 1.2, stM), -4.95 - .35 * (2 - k), -.15 + .15 * k, .8));
    const pg = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.2), new THREE.MeshBasicMaterial({ color: 0x3a2a1a })); pg.position.set(.5, 2.1, -3.38); pv.add(pg);
    const pvL = new THREE.PointLight(0xffb060, 6, 12, 1.2); pvL.position.set(22.5, 2.3, 0); W.add(pvL);
    const pLan = at(chorong(c, true), -3.9, 2.4, .2); pv.add(pLan);
    // 동쪽 먼 담장과 산
    W.add(at(box(1, 2.2, 70, M(0x8e8678, { r: .95 })), 36, .8, 0)); W.add(at(box(1.6, .3, 70, M(0x3f444c, { r: .8 })), 36, 2.0, 0));
    for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(rnd(7, 11), rnd(7, 12), 5), M(0x161d36, { r: 1 })); m.position.set(44 + rnd(-1, 2), 2, -21 + i * 7); scene.add(m); }
    // 돌이와 선비
    const dori = person(c, { s: .8, braid: true, top: 0xece4d2, bot: 0x8a9bb0, shoe: 0xe0d6c2, belt: 0x6d8b74 });
    dori.g.position.set(1.6, 0, 5.2); dori.g.rotation.y = -.97; W.add(dori.g); col(1.6, 5.2, .3); obj('dori', dori.g, [1.15, 5.85], '꼬마 돌이');
    const sb = person(c, { robe: true, gat: true, top: 0xf3efe4, beard: 0xbdbdbd, collar: 0xc62828, belt: 0x6d4c41 });
    sb.g.position.set(7.4, 0, .6); sb.g.rotation.y = Math.PI / 2; W.add(sb.g); col(7.4, .6, .32); obj('seonbi', sb.g, [6.5, .6], '갓 쓴 늙은 선비');
    // 눈송이
    const N = 500, pos = new Float32Array(N * 3); for (let i = 0; i < N; i++) { pos[i * 3] = rnd(-12, 12); pos[i * 3 + 1] = rnd(0, 9); pos[i * 3 + 2] = rnd(-10, 10); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const flake = ctex(32, 32, (g, w, h) => { const q = g.createRadialGradient(16, 16, 0, 16, 16, 15); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); });
    const snow = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: .1, map: flake, transparent: true, opacity: .9, depthWrite: false })); scene.add(snow);
    return { W, snow, steam, coal, fL, lamps, zz, gd, sb, dori, kt, iceD, water, ballD, lid };
  },
  objects: {
    dori(a) {
      if (!a.flag('d1')) {
        a.setFlag('d1');
        return a.look('🧒 돌이의 고백', '<div class="paper"><i>“와아… 달이 엄청 밝아요. 저기 연못 건너 불빛이 보루각이에요.<br>그런데요… 사실 말 못 한 게 있어요. 아까 자격루가 멈췄을 때 <b>쇠구슬</b> 하나가 툭 빠져나왔어요. 나리께 보여 드리려고 들고 뛰다가, 그만 저 앞 <b>드무</b>에 퐁당 빠뜨렸어요. 그런데 물이 <b>꽁꽁 얼어</b> 버렸어요! 😢<br>그리고 보세요, 연못가에 서 있는 저 <b>갓 쓴 선비</b>! 아까 그 사람이에요. 조심해요!”</i></div>', 'dori1');
      }
      if (!a.has('ball') && !a.flag('melt')) return a.toast(a.has('kettle') ? '돌이: “그 뜨거운 물을 드무 얼음 위에 부어 봐요!”' : '돌이: “드무 얼음을 녹이려면 뜨거운 게 있어야 해요. 수문장 아저씨 <b>화로</b> 위에서 주전자가 보글보글!”', 2600);
      if (!a.flag('quiz')) return a.toast('돌이: “저 선비… 수상하긴 한데 뭔가 아는 것 같아요. 말을 걸어 봐요.”', 2400);
      if (!a.flag('chest')) return a.toast('돌이: “자격루 지기 아저씨 궤짝 비밀번호는 <b>측우 기록</b>에 숨겨 놨대요. 번진 칸이 수상해요!”', 2600);
      a.toast('돌이: “얼음은 두꺼운 데만 밟아야 해요. 수문장 아저씨가 잠꼬대로 뭐라고 했죠?”', 2400);
    },
    seonbi(a) {
      if (a.has('scrap2') || a.flag('quiz')) return a.toast('선비: “얼음은 <b>넉 치 이상</b>인 곳만 밟거라. 눈이 침침해 지도 글씨는 못 읽겠다만, 너라면 할 수 있을 게다.”', 3200);
      a.lock({ type: 'quiz', title: '👴 갓 쓴 늙은 선비', intro: '<div class="paper"><i>“허허, 집현전 문을 열고 나온 아이가 너로구나. 자격루를 살리겠다고? 그렇다면 이 마당의 물건들을 왜 만들었는지 아는지 보자꾸나.”</i></div>',
        qs: [['측우기는 무엇을 재려고 만든 기구일까?', ['바람의 세기', '비가 내린 양', '해의 높이', '물의 온도'], 1],
          ['앙부일구에 시각을 글자 대신 <b>동물 그림</b>으로도 나타낸 까닭은?', ['그림이 더 예뻐서', '밤에도 잘 보이게 하려고', '글을 모르는 백성도 시각을 알 수 있게 하려고', '임금님이 동물을 좋아해서'], 2],
          ['훈민정음을 만든 가장 큰 까닭은?', ['백성이 쉽게 배워 자기 뜻을 글로 나타내게 하려고', '양반만 쓰는 비밀 글자가 필요해서', '중국과 편지를 주고받으려고', '노래 가사를 적으려고'], 0]],
        ok: '선비가 빙그레 웃어요.', onSolve: () => { a.setFlag('quiz'); a.done('seonbi'); a.give('scrap2', '선비에게 받은 쪽지 조각이에요.'); setTimeout(() => a.look('👴 선비의 쪽지 조각', '<div class="paper"><i>“백성을 생각하는 마음까지 아는구나. 기특하다.<br>이건 내가 자격루 지기에게 남기려던 쪽지인데, 바람에 그만 세 조각으로 찢어졌단다. 한 조각은 <b>집현전</b>으로, 한 조각은 <b>보루각</b>으로 날아갔지. 이 가운데 조각을 가져가거라.<br>연못을 건널 때는 <b>얼음 두께</b>를 꼭 살피거라. 빙고에서 얼음을 뜰 때도 <b>넉 치(4치) 이상</b>이어야 뜨지 않더냐.”</i><br><br>📜 쪽지 조각 ②: <b>“( 17 − 7 )”</b></div>', 'seonbi'), 1200); } });
    },
    sundial(a) { a.done('sundial'); a.look('🌞 앙부일구', `<div class="paper" style="text-align:center">${sundialSVG()}<div style="text-align:left;font-size:14px">솥처럼 오목한 해시계예요. 영침(바늘)의 그림자로 시각을 읽어요. 시각마다 <b>12지신 동물 그림</b>도 그려 두었어요. 지금은 밤이라 그림자가 없어요.</div></div>`, 'sundial'); },
    raingauge(a) { a.done('raingauge'); a.look('☔ 측우기와 측우 기록', `<div class="paper" style="text-align:center">${ledgerSVG()}<div style="text-align:left;font-size:14px">측우대 위 측우기에는 빗물 대신 얼음이 꽁꽁 얼어 있어요. 옆에 놓인 기록장의 8월 칸은 물에 번져서 읽을 수가 없어요.</div></div>`, 'ledger'); },
    guard(a) { a.done('guard'); a.look('😴 잠든 수문장 아저씨', '<div class="paper"><i>“드르렁… 쿨… 음냐, 빙고에서… 얼음을 뜰 때는… 두께가 <b>넉 치</b>… <b>이상</b>이어야… 넉 치보다 얇으면… 풍덩… 드르렁…”</i><br><small>깨워도 꿈쩍도 안 해요. 화로 곁이 따뜻한가 봐요.</small></div>', 'guard'); },
    kettle(a) {
      if (a.has('kettle') || a.flag('melt')) return a.toast('화로 숯불이 이글이글 타요.', 1500);
      a.give('kettle', '보글보글 끓던 물이 든 주전자예요.'); a.done('kettle'); a.refs.kt.visible = false;
      a.toast('수문장 아저씨, 잠깐만 빌릴게요! 뜨거운 물이 든 주전자를 들었어요. 🫖', 2400);
    },
    dumu(a, sel) {
      if (a.flag('melt')) return a.toast('드무 물이 다시 찰랑찰랑해요. 불이 나면 이 물로 끈대요.', 1800);
      if (sel !== 'kettle') return a.toast(a.has('kettle') ? '🫖 뜨거운 물 주전자를 골라 드무에 써 봐요.' : '드무(큰 물독) 물이 꽁꽁 얼었어요. 얼음 속에 동그란 <b>쇠구슬</b>이 갇혀 보여요!', 2400);
      a.take('kettle'); a.setFlag('melt'); a.done('dumu'); a.give('ball', '자격루에서 빠진 쇠구슬이에요.');
      a.look('🫖 얼음이 녹았어요!', '<div class="paper">뜨거운 물을 부으니 얼음이 사르르 녹아 쇠구슬을 꺼냈어요!<br><b>열은 온도가 높은 곳에서 낮은 곳으로 이동해요.</b> 뜨거운 물의 열이 차가운 얼음으로 옮겨 가서 얼음이 녹은 거예요.<br>돌이: <i>“찾았다! 이게 자격루 쇠구슬이에요!”</i></div>');
    },
    chest(a) {
      if (a.flag('chest')) return a.toast('궤짝은 비었어요.', 1300);
      a.lock({ type: 'number', title: '🔒 자격루 지기 궤짝', intro: '<div class="paper">궤짝 자물쇠에 쪽지가 매여 있어요.<br><i>“비밀번호를 잊을까 봐 <b>측우 기록</b>에 숨겨 둠. <b>물에 번진 그 달의 비의 양</b>이 비밀번호! — 자격루 지기”</i></div>', placeholder: '번진 달의 비의 양', max: 3, answer: '78',
        wrong: v => { const s = String(v).trim(); return s === '66' ? '그건 다섯 달의 평균이에요. 번진 달의 값을 찾아야 해요.' : s === '330' ? '다섯 달을 모두 더한 값이에요! 여기서 나머지 네 달을 빼면…' : s === '252' ? '네 달을 더한 값이에요. 다섯 달을 모두 더한 값(평균 × 5)에서 빼 봐요.' : null; },
        ok: '딸깍! 궤짝 뚜껑이 열려요.', onSolve: () => { a.setFlag('chest'); a.done('chest'); a.give('icemap', '연못 얼음 두께를 잰 지도예요.'); a.give('charcoal', '까만 참숯이 가득한 바구니예요.'); setTimeout(() => a.look('📦 자격루 지기 궤짝', `<div class="paper">66 × 5 = 330, 330 − (42 + 46 + 75 + 89) = <b>78</b>!<br>궤짝 안에 <b>연못 얼음 두께 지도</b>와 <b>숯 바구니</b>가 들어 있어요. 쪽지: <i>“겨울엔 보루각 화로에 숯을 넉넉히 넣을 것. 얼음 위로 갈 땐 지도를 볼 것.”</i>${iceSVG()}</div>`, 'icemap'), 1200); } });
    },
    pond(a) {
      if (a.flag('cross')) return;
      if (!a.has('icemap')) return a.toast('꽁꽁 언 연못 건너 보루각이 보여요. 하지만 얼음 두께를 모르고 건너면 풍덩! 얼음 두께를 잰 <b>지도</b>가 있어야 해요.', 2800);
      if (!a.has('ball')) return a.toast('돌이: “잠깐요! 자격루에 넣을 <b>쇠구슬</b>을 먼저 꺼내 가야 해요. 드무 속에 있어요!”', 2600);
      if (!a.flag('quiz')) return a.toast('돌이: “건너기 전에… 저 연못가 선비가 계속 이쪽을 봐요. 무슨 할 말이 있나 봐요.”', 2600);
      a.lock({ type: 'dir', title: '🧊 언 연못 건너기', intro: '<div class="paper">돌계단에서 출발해 한 칸씩 걸어 보루각까지 가요. <b>얇은 얼음</b>은 절대 밟으면 안 돼요!</div>', q: iceSVG(), answer: ICE_ANS,
        ok: '조심조심… 출발!', no: '쩌억! 얼음이 갈라지는 소리… 다시 생각해 봐요. 몇 치 이상이어야 안전했죠?',
        onSolve: () => { a.setFlag('cross'); a.done('pond'); a.take('icemap'); a.toast('사각, 사각… 두꺼운 얼음만 골라 한 칸씩 건너요. 돌이도 내 뒤를 꼭 따라와요!', 3000); setTimeout(() => a.next(), 8600); } });
    },
    pumgye(a) { a.toast('‘정1품’ 품계석. 신하들은 벼슬 높낮이에 따라 이 돌 앞에 줄을 섰대요. 정1품 자리가 임금님과 가장 가까워요.', 2600); },
    hall(a) { a.toast('근정전으로 오르는 돌계단이에요. 큰 전각은 깜깜하고 아무도 없어요. 이 밤에 임금님은 어디 계실까요?', 2600); },
    haetae(a) { a.toast('불을 막아 준다는 상상의 동물 해태예요. 머리에 뿔이 하나 났어요.', 2000); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.W) return;
    const p = r.snow.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * (.5 + (i % 5) * .08); if (y < 0) y += 9; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(tt + i) * dt * .1); } p.needsUpdate = true;
    r.steam.forEach((s, i) => { const u = (tt * .5 + i / 5) % 1; s.position.set(-6.2 + .26 + Math.sin(tt * 2 + i) * .04 * u, .9 + u * .6, 5.7); s.scale.setScalar(.6 + u * 1.4); s.material.opacity = (r.kt.visible ? .35 : .12) * (1 - u); });
    const fk = 1 + Math.sin(tt * 11) * .1 + Math.sin(tt * 5.7) * .08; r.fL.intensity = 4 * fk; r.coal.material.emissiveIntensity = 1.2 * fk; r.lamps.forEach((L, i) => L.intensity = 5 * (1 + Math.sin(tt * 9 + i * 2) * .05));
    r.zz.position.y = 1.75 + (tt * .3 % 1) * .35; r.zz.material.opacity = 1 - (tt * .3 % 1); r.gd.head.rotation.x = .35 + Math.sin(tt * 1.2) * .06;
    r.dori.g.position.y = Math.abs(Math.sin(tt * 1.6)) * .015;
    if (a.S && !a.flag('cross')) { const dx = a.S.x - 7.4, dz = a.S.z - .6, d = Math.hypot(dx, dz); let v = Math.atan2(dx, dz) - Math.PI / 2; if (v < -Math.PI) v += Math.PI * 2; const want = d < 3.5 ? clamp(v, -1.2, 1.2) : 0; r.sb.head.rotation.y += (want - r.sb.head.rotation.y) * Math.min(1, dt * 3); }
    if (a.flag('melt')) { r.me = (r.me || 0) + dt; const u = sm(r.me, 0, 1.5); r.iceD.scale.set(1 - u * .9, 1, 1 - u * .9); r.iceD.material.opacity = .82 * (1 - u); if (u >= 1) { r.iceD.visible = false; r.water.visible = true; } r.ballD.visible = false; }
    if (a.flag('chest')) r.lid.rotation.z = Math.min(1.9, r.lid.rotation.z + dt * 2);
    if (a.flag('cross')) {
      r.ce = (r.ce || 0) + dt; const e = r.ce - 1.2; const SEG = .75;
      let P = ICE_PATH[0], bob = 0;
      if (e > 0) { const k = Math.min(ICE_PATH.length - 2, Math.floor(e / SEG)); const u = e >= SEG * (ICE_PATH.length - 1) ? 1 : (e - k * SEG) / SEG; const s = sm(u, 0, 1); const A = ICE_PATH[k], B = ICE_PATH[k + 1]; P = [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s]; bob = Math.sin(u * Math.PI) * .05; }
      r.W.position.set(-(P[0] - ICE_PATH[0][0]), -bob, -(P[1] - ICE_PATH[0][1]));
      if (a.S) { if (!r.tp) { r.tp = 1; a.S.yaw = -Math.PI / 2; a.S.pitch = -.12; } a.S.x = ICE_PATH[0][0]; a.S.z = ICE_PATH[0][1]; }
      r.dori.g.visible = false;
    }
  },
};

/* ---------- 방 3 : 보루각 (자격루) ---------- */
const FR = { a: ['1', '2'], b: ['1', '6'], c: ['1', '4'], d: ['3', '8'] };
const jarSVG = k => { const [n, d] = FR[k]; return `<svg viewBox="0 0 50 62" width="48"><path d="M15 6 h20 l-3 6 q13 8 11 25 q-2 17 -16 19 h-4 q-14 -2 -16 -19 q-2 -17 11 -25 z" fill="#a1683a" stroke="#5d3a1f" stroke-width="2"/><rect x="12" y="20" width="26" height="30" rx="4" fill="#fff8e1"/><text x="25" y="33" font-size="12" text-anchor="middle" fill="#3e2723">${n}</text><line x1="17" y1="36" x2="33" y2="36" stroke="#3e2723" stroke-width="1.6"/><text x="25" y="47" font-size="12" text-anchor="middle" fill="#3e2723">${d}</text></svg>`; };
function suSVG() {
  let s = '<svg viewBox="0 0 220 230" width="100%" style="max-width:260px"><rect width="220" height="230" rx="10" fill="#fdf6e3"/><rect x="70" y="20" width="60" height="180" rx="6" fill="#efe7d4" stroke="#6d4c41" stroke-width="3"/>';
  s += '<rect x="73" y="140" width="54" height="57" fill="#64b5f6" opacity=".8"/>';
  for (let i = 0; i <= 12; i++) { const y = 197 - i * 177 / 12 * .95 - 3; s += `<line x1="130" y1="${y}" x2="${i % 4 ? 138 : 146}" y2="${y}" stroke="#5d4037" stroke-width="${i % 4 ? 1 : 2}"/>`; }
  s += '<line x1="60" y1="25" x2="140" y2="25" stroke="#e53935" stroke-width="3" stroke-dasharray="6 4"/><text x="150" y="30" font-size="13" fill="#c62828">가득 = 1</text><text x="150" y="44" font-size="11" fill="#c62828">(새벽 눈금)</text>';
  s += '<text x="150" y="145" font-size="13" fill="#1565c0">지금 = 1/3</text><text x="100" y="220" font-size="13" text-anchor="middle" fill="#4e342e">수수호 (물이 차면 잣대가 떠올라요)</text>';
  return s + '</svg>';
}
const NOTE_FULL = '<div style="font-size:20px;text-align:center;margin:6px 0">파루 종 = <b>28 + ( 17 − 7 ) ÷ ( 이 상자 속 인형 수 − 1 )</b></div>';
const STRIKES = (() => { const T = [.8, 1.9, 3.0]; for (let i = 0; i < 30; i++) T.push(3.7 + i * .12); return T; })();
const room3 = {
  id: 'borugak', name: '보루각', bounds: { type: 'rect', hw: 3.8, hd: 3.0 }, start: { x: -3.0, z: .8, yaw: -.6 }, bg: 0x070c1e, exposure: 1.3,
  models: [],
  decoys: ['cushion', 'koi'],
  intro: '🏯 <b>보루각</b><br>얼음 위를 무사히 건넜어요! 계단처럼 놓인 커다란 물항아리, 기둥 같은 물통, 인형이 든 상자… 이것이 <b>자격루</b>예요. 그런데 똑, 똑 물소리 하나 없이 조용해요. 너무 추워서 입김이 하얗게 나와요.',
  hints: ['자격루가 왜 멈췄는지 <b>화로</b> 쪽 큰 물항아리(대파수호)를 살펴봐요. 마당에서 가져온 <b>숯</b>과 불 켠 <b>청사초롱</b>을 써요. 쪽지 조각 세 개는 서로 합칠 수 있어요.', '화로에 숯을 넣고 초롱으로 불을 붙이면 데워진 공기가 위로 올라가 얼음을 녹여요. 수수호 물은 지금 1/3이니 가득(1)이 되려면 <b>2/3</b>가 더 필요해요. 분모를 같게(통분) 해서 물동이를 골라요. 쇠구슬은 <b>구슬 길</b>에, 물고기 열쇠는 <b>시보 상자</b>에 써요.', '물동이: 1/2 + 1/6 = 3/6 + 1/6 = 4/6 = 2/3. 시보 상자 속 인형은 3개. 종: 28 + (17 − 7) ÷ (3 − 1) → 괄호 먼저 28 + 10 ÷ 2 → 나눗셈 먼저 28 + 5 = <b>33</b>번.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, rnd, col, obj } = c; const TK = texKit(c); const Y0 = -.93;
    const W = new THREE.Group(); scene.add(W);
    // 하늘 (밤 → 새벽)
    const skyN = new THREE.Mesh(new THREE.SphereGeometry(58, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, map: ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#02050f'); gr.addColorStop(.45, '#16264f'); gr.addColorStop(.52, '#2b3d6c'); gr.addColorStop(1, '#0b1228'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const eg = g.createRadialGradient(w / 2, h * .5, 5, w / 2, h * .5, 220); eg.addColorStop(0, 'rgba(120,140,200,.45)'); eg.addColorStop(1, 'rgba(120,140,200,0)'); g.fillStyle = eg; g.fillRect(0, 0, w, h); for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.25, 1)})`; g.beginPath(); g.arc(rnd(0, w), rnd(0, h * .47), rnd(.5, 1.4), 0, 7); g.fill(); } }) }));
    skyN.renderOrder = -2; scene.add(skyN);
    const skyD = new THREE.Mesh(new THREE.SphereGeometry(57, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, transparent: true, opacity: 0, depthWrite: false, map: ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3f6fb5'); gr.addColorStop(.38, '#8fb3e0'); gr.addColorStop(.5, '#f7c48c'); gr.addColorStop(1, '#6d7fa8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const eg = g.createRadialGradient(w / 2, h * .5, 5, w / 2, h * .5, 260); eg.addColorStop(0, 'rgba(255,190,110,.95)'); eg.addColorStop(.5, 'rgba(255,150,120,.45)'); eg.addColorStop(1, 'rgba(255,150,120,0)'); g.fillStyle = eg; g.fillRect(0, 0, w, h); }) }));
    skyD.renderOrder = -1; scene.add(skyD);
    const moon = new THREE.Mesh(new THREE.CircleGeometry(2.2, 32), new THREE.MeshBasicMaterial({ color: 0xfff3d0, transparent: true })); moon.position.set(-42, 9, 14); moon.lookAt(0, 1, 0); scene.add(moon);
    const sun = new THREE.Mesh(new THREE.CircleGeometry(3.0, 36), new THREE.MeshBasicMaterial({ color: 0xffd27a })); sun.position.set(50, -4, .8); sun.lookAt(0, 1, .8); scene.add(sun);
    const sunG = new THREE.Mesh(new THREE.CircleGeometry(9, 36), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, map: ctex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(64, 64, 8, 64, 64, 64); gr.addColorStop(0, 'rgba(255,220,140,.9)'); gr.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }) })); sunG.position.set(49.8, -4, .8); sunG.lookAt(0, 1, .8); scene.add(sunG);
    for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(rnd(6, 10), rnd(6, 11), 5), M(0x141b33, { r: 1 })); m.position.set(40 + rnd(-1, 2), Y0 + 1, -24 + i * 7); scene.add(m); }
    const hemi = new THREE.HemisphereLight(0x8aa0e0, 0x2b2a33, .6); scene.add(hemi); const amb = new THREE.AmbientLight(0x283050, .35); scene.add(amb);
    const sunL = new THREE.DirectionalLight(0xffc08a, 0); sunL.position.set(40, 8, .8); scene.add(sunL);
    const mL = new THREE.DirectionalLight(0xb4c8ff, .45); mL.position.set(-20, 10, 8); scene.add(mL);
    // 정자 뼈대
    TK.wood.wrapS = TK.wood.wrapT = THREE.RepeatWrapping; TK.wood.repeat.set(5, 4);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 7), M(0xffffff, { r: .6, map: TK.wood })); fl.rotation.x = -Math.PI / 2; W.add(fl);
    const stM = M(0xb3aea4, { r: .95 });
    W.add(at(box(9.4, 1.2, 7.8, stM), 0, -.62, 0));
    const colM = M(0x8a3b24, { r: .8 });
    for (const [x, z] of [[-4.2, -3.4], [0, -3.4], [4.2, -3.4], [-4.2, 3.4], [0, 3.4], [4.2, 3.4], [-4.2, -1.0], [4.2, -1.0], [-4.2, 2.3], [4.2, 2.3]]) W.add(at(cyl(.13, .15, 3.45, colM, 12), x, 1.72, z));
    const wT = ctex(512, 256, (g, w, h) => { g.fillStyle = '#efe7d4'; g.fillRect(0, 0, w, h); g.fillStyle = '#6d3f22'; g.fillRect(0, 0, w, 10); g.fillRect(0, h * .74, w, 10); g.fillStyle = '#7b4a2a'; g.fillRect(0, h * .74 + 10, w, h); for (let i = 0; i < 4; i++) { const x = 24 + i * 124; g.fillStyle = '#2a3550'; g.fillRect(x, 24, 96, 60); g.strokeStyle = '#5a321a'; g.lineWidth = 5; g.strokeRect(x, 24, 96, 60); g.lineWidth = 3; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x + k * 24, 24); g.lineTo(x + k * 24, 84); g.stroke(); } g.beginPath(); g.moveTo(x, 54); g.lineTo(x + 96, 54); g.stroke(); } }, [2, 1]);
    W.add(plane(c, 8.6, 3.45, M(0xffffff, { r: .9, map: wT }), 0, 1.72, -3.5, 0)); W.add(plane(c, 8.6, 3.45, M(0xffffff, { r: .9, map: wT }), 0, 1.72, 3.5, Math.PI));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 7), M(0xffffff, { r: .9, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#3b2a1e'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = '#6d4a30'; g.fillRect(x + 4, 0, 20, h); g.fillStyle = '#2f7a5c'; g.fillRect(x + 4, 0, 20, 14); g.fillStyle = '#c0392b'; g.fillRect(x + 4, 14, 20, 6); } }, [4, 2]) })); ce.rotation.x = Math.PI / 2; ce.position.y = 3.42; W.add(ce);
    for (const z of [-1.7, 1.7]) W.add(at(box(8.8, .3, .28, M(0xffffff, { r: .8, map: TK.dan })), 0, 3.25, z));
    W.add(at(box(9.0, .34, 7.4, M(0xffffff, { r: .8, map: TK.dan })), 0, 3.62, 0)); const rf = roofMesh(c, TK, 11.6, 9.8, 2.0, .45); rf.position.y = 3.78; W.add(rf);
    const rlM = M(0x7a3b22, { r: .8 });
    const rail = (x, z0, z1) => { for (let z = z0; z <= z1 + .01; z += (z1 - z0) / Math.max(1, Math.round((z1 - z0) / .8))) W.add(at(box(.09, .7, .09, rlM), x, .35, z)); W.add(at(box(.08, .07, z1 - z0, rlM), x, .68, (z0 + z1) / 2)); W.add(at(box(.05, .05, z1 - z0, rlM), x, .32, (z0 + z1) / 2)); };
    rail(-4.25, -3.4, .2); rail(-4.25, 1.4, 3.4); rail(4.25, -3.4, .2); rail(4.25, 1.4, 3.4);
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) W.add(at(box(.35, .3, 1.2, stM), s * (4.85 + .35 * k), -.15 - .3 * k, .8));
    // 바깥: 언 연못, 마당, 담장
    const ice = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), M(0xc9dbea, { r: .3 })); ice.rotation.x = -Math.PI / 2; ice.position.y = Y0 - .3; W.add(ice);
    for (let i = 0; i < 6; i++) { const sn = at(sph(rnd(.8, 2), M(0xf2f6ff, { r: 1 }), 12), rnd(-12, 12), Y0 - .3, rnd(-8, 8)); if (Math.abs(sn.position.x) < 6 && Math.abs(sn.position.z) < 5) sn.position.x += 9; sn.scale.y = .05; W.add(sn); }
    const yard = new THREE.Mesh(new THREE.PlaneGeometry(40, 60), M(0xffffff, { r: .95, map: TK.stone })); TK.stone.wrapS = TK.stone.wrapT = THREE.RepeatWrapping; TK.stone.repeat.set(6, 9); yard.rotation.x = -Math.PI / 2; yard.position.set(-33.2, Y0, 0); W.add(yard);
    W.add(at(box(.3, .7, 60, stM), -13.05, Y0 - .3, 0)); W.add(at(box(.08, .08, 60, M(0xc9c4b8)), -13.35, Y0 + .55, 0));
    W.add(at(box(19, .7, 9, stM), -22.5, Y0 + .35, -12.8)); W.add(at(box(13, .7, 6.4, stM), -22.5, Y0 + 1.05, -13.2));
    hanok(c, W, TK, { x: -22.5, y: Y0 + 1.4, z: -13.6, w: 11, d: 5, ch: 3.0, base: .3, front: 'lattice', nx: 5, two: true, rh: 1.6 });
    hanok(c, W, TK, { x: -22.5, y: Y0, z: 10.9, ry: Math.PI, w: 9, d: 4, ch: 2.6, front: 'open', glow: 0xffc98a, nx: 4 });
    for (const [x, z] of [[-26.7, 5.2], [-18.3, 5.2], [-29.1, -4.4], [-15.9, -4.4]]) W.add(at(box(.32, .34, .32, M(0xffd28a, { e: 0xffa040, ei: 1.2 })), x, Y0 + 1.47, z));
    W.add(at(box(1, 2.2, 70, M(0x8e8678, { r: .95 })), 13.5, Y0 + .8, 0)); W.add(at(box(1.6, .3, 70, M(0x3f444c, { r: .8 })), 13.5, Y0 + 2.0, 0));
    // 금빛 햇빛 길
    const path = new THREE.Mesh(new THREE.PlaneGeometry(45, 2.8), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, map: ctex(256, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,200,90,0)'); gr.addColorStop(.5, 'rgba(255,225,140,1)'); gr.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(255,255,230,.9)'; g.fillRect(rnd(0, w), rnd(h * .3, h * .7), rnd(3, 10), 2); } }) }));
    path.rotation.x = -Math.PI / 2; path.position.set(27.2, Y0 - .28, .8); W.add(path);
    // 등불
    const lan = []; for (const [x, z] of [[-1.6, 1.6], [1.6, -1.2]]) { W.add(at(box(.02, .5, .02, M(0x3e2723)), x, 3.15, z)); const ch = at(chorong(c, true), x, 2.72, z); W.add(ch); const L = new THREE.PointLight(0xffb060, 5.5, 9, 1.25); L.position.set(x, 2.5, z); W.add(L); lan.push(L); }
    // 자격루: 파수호 세 단 + 수수호 둘
    const wdM = M(0x5d3720, { r: .75 }), bronze = M(0x7d6a38, { r: .45, m: .35 });
    for (const [x, w, h] of [[-3.35, 1.1, 1.9], [-2.35, .9, 1.55], [-1.5, .8, 1.25]]) { W.add(at(box(w, h, .9, wdM), x, h / 2, -3.0)); W.add(at(box(w + .04, .06, .94, M(0x3e2414)), x, h, -3.0)); }
    const vessel = (x, y, rt, rb, h) => { W.add(at(cup(c, rt, rb, h, bronze), x, y + h / 2, -3.0)); const rm = new THREE.Mesh(new THREE.TorusGeometry(rt, .025, 6, 28), M(0x5a4a24, { r: .45, m: .35 })); rm.rotation.x = Math.PI / 2; rm.position.set(x, y + h, -3.0); W.add(rm); const wt = at(cyl(rt - .03, rt - .03, .01, M(0x1d3a5a, { r: .1 }), 24), x, y + h - .05, -3.0); W.add(wt); return wt; };
    vessel(-3.35, 1.9, .48, .36, .5); vessel(-2.35, 1.55, .36, .28, .42); vessel(-1.5, 1.25, .32, .26, .38);
    const iceTop = at(cyl(.45, .45, .05, M(0xe3f2ff, { r: .15, t: true, op: .9 }), 24), -3.35, 2.37, -3.0); W.add(iceTop);
    const pipe = (x0, x1, y, yd) => { const p = at(cyl(.035, .035, Math.abs(x1 - x0), bronze, 8), (x0 + x1) / 2, y, -3.0); p.rotation.z = Math.PI / 2; W.add(p); W.add(at(cyl(.035, .035, y - yd, bronze, 8), x1, (y + yd) / 2, -3.0)); };
    pipe(-2.95, -2.45, 2.05, 1.95); pipe(-2.0, -1.6, 1.72, 1.63); pipe(-1.2, -.75, 1.42, 1.2);
    const iceP = new THREE.Group(); W.add(iceP); const iM = M(0xe8f4ff, { r: .15, t: true, op: .88 });
    const sl = at(cyl(.075, .075, .46, iM, 10), -2.7, 2.05, -3.0); sl.rotation.z = Math.PI / 2; iceP.add(sl);
    for (let i = 0; i < 6; i++) { const ic = new THREE.Mesh(new THREE.ConeGeometry(.025, rnd(.12, .3), 6), iM); ic.rotation.x = Math.PI; ic.position.set(-2.9 + i * .08, 1.95, -3.0 + rnd(-.03, .03)); iceP.add(ic); }
    const drops = [[-2.45, 1.95, 1.75], [-1.6, 1.63, 1.42], [-.75, 1.2, 1.0]].map(([x, y0, y1]) => { const d = at(sph(.025, M(0x90caf9, { r: .1, e: 0x1e88e5, ei: .4 }), 8), x, y0, -3.0); d.visible = false; d.userData = { y0, y1 }; W.add(d); return d; });
    const rods = []; for (const x of [-.75, -.15]) { W.add(at(cyl(.22, .22, 1.15, bronze, 24), x, .575, -3.0)); const rm = new THREE.Mesh(new THREE.TorusGeometry(.22, .025, 6, 28), M(0x5a4a24)); rm.rotation.x = Math.PI / 2; rm.position.set(x, 1.15, -3.0); W.add(rm); const rod = new THREE.Group(); rod.position.set(x, 0, -3.0); W.add(rod); rod.add(at(box(.05, .5, .05, M(0xd7ccc8, { r: .6 })), 0, 1.2, 0)); for (let k = 0; k < 5; k++) rod.add(at(box(.07, .01, .055, M(0x3e2723)), 0, 1.0 + k * .1, 0)); rods.push(rod); }
    const dragon = label(c, .3, .12, '수수호', '#7d6a38', '#fff3c4', 54); dragon.position.set(-.45, .7, -2.77); W.add(dragon);
    // 화로
    const hw = new THREE.Group(); hw.position.set(-2.85, 0, -2.05); W.add(hw); const iron = M(0x2e2e2e, { r: .6, m: .4 });
    for (let i = 0; i < 3; i++) hw.add(at(cyl(.025, .025, .34, iron, 6), Math.cos(i * 2.09) * .24, .17, Math.sin(i * 2.09) * .24));
    hw.add(at(cyl(.34, .22, .22, iron, 18), 0, .44, 0)); const rimH = new THREE.Mesh(new THREE.TorusGeometry(.34, .025, 6, 24), iron); rimH.rotation.x = Math.PI / 2; rimH.position.y = .55; hw.add(rimH);
    const coal = new THREE.Group(); coal.visible = false; hw.add(coal); const coalM = M(0x1a1a1a, { r: .9, e: 0xff3d00, ei: 0 }); for (let i = 0; i < 12; i++) coal.add(at(sph(rnd(.05, .08), coalM, 6), rnd(-.2, .2), .55, rnd(-.2, .2)));
    const flames = []; for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.06, .25, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffb300 : 0xff6d00, transparent: true, opacity: .85 })); f.position.set(Math.cos(i * 1.26) * .12, .7, Math.sin(i * 1.26) * .12); f.visible = false; hw.add(f); flames.push(f); }
    const fireL = new THREE.PointLight(0xff7a3a, 0, 7, 1.3); fireL.position.set(-2.85, 1.0, -2.05); W.add(fireL);
    col(-2.85, -2.05, .4); obj('hwaro', hw, [-2.6, -1.1], '화로와 대파수호');
    // 물동이 넷
    const jg = new THREE.Group(); jg.position.set(-.27, 0, -2.2); W.add(jg); const jars = {};
    ['a', 'b', 'c', 'd'].forEach((k, i) => { const j = new THREE.Group(); j.position.set(-.82 + i * .55, 0, 0); jg.add(j); const jm = M(0xa1683a, { r: .8 }); const bd = at(sph(.17, jm, 16), 0, .2, 0); bd.scale.y = 1.2; j.add(bd); j.add(at(cyl(.1, .13, .08, jm, 14), 0, .42, 0)); j.add(at(cyl(.11, .11, .02, M(0x1d3a5a, { r: .1 }), 14), 0, .46, 0)); const t = label(c, .2, .15, FR[k].join('/'), '#fff8e1', '#3e2723', 80); t.position.set(0, .27, .2); j.add(t); jars[k] = j; });
    col(-.27, -2.2, .55); obj('jars', jg, [-.27, -1.3], '물동이 넷');
    // 구슬 길
    const cg = new THREE.Group(); cg.position.set(1.0, 0, -2.95); W.add(cg);
    const ch0 = [-.95, 1.95], ch1 = [.95, 1.72]; const clen = Math.hypot(ch1[0] - ch0[0], ch1[1] - ch0[1]), cang = Math.atan2(ch1[1] - ch0[1], ch1[0] - ch0[0]);
    const tr = new THREE.Group(); tr.position.set((ch0[0] + ch1[0]) / 2, (ch0[1] + ch1[1]) / 2, -.05); tr.rotation.z = cang; cg.add(tr);
    tr.add(at(box(clen, .03, .12, M(0x8d5a36, { r: .7 })), 0, 0, 0)); for (const s of [-1, 1]) tr.add(at(box(clen, .05, .02, M(0x6d4329)), 0, .03, s * .06));
    cg.add(at(cyl(.07, .05, .06, M(0x8d5a36), 12), ch0[0], ch0[1] + .02, -.05)); for (const x of [-.6, .6]) cg.add(at(box(.04, 1.8, .04, M(0x5d3720)), x, .9, -.12));
    const ball = at(sph(.055, M(0x3a3f44, { r: .3, m: .5 }), 14), ch0[0], ch0[1] + .07, -.05); ball.visible = false; cg.add(ball);
    obj('chute', cg, [1.0, -1.7], '구슬 길');
    // 시보 상자 (인형 셋)
    const cb = new THREE.Group(); cb.position.set(2.6, 0, -2.9); W.add(cb); const cbM = M(0x6d3f22, { r: .7 });
    cb.add(at(box(1.4, 1.75, .04, cbM), 0, .875, -.54)); for (const s of [-1, 1]) cb.add(at(box(.04, 1.75, .7, cbM), s * .7, .875, -.2)); cb.add(at(box(1.44, .05, .72, cbM), 0, 1.77, -.2)); cb.add(at(box(1.4, .05, .7, cbM), 0, .02, -.2));
    cb.add(at(box(1.38, .04, .66, M(0x8d5a36)), 0, .85, -.2)); const rfc = roofMesh(c, TK, 1.8, 1.1, .45, .12); rfc.position.set(0, 1.8, -.2); cb.add(rfc);
    const cl = new THREE.PointLight(0xffd9a0, 0, 2.5, 1.3); cl.position.set(0, 1.35, 0); cb.add(cl);
    const dolls = [[0xc62828, 'bell'], [0x1565c0, 'drum'], [0x2e7d32, 'gong']].map(([colr, ins], i) => { const x = -.42 + i * .42; const p = person(c, { s: .34, robe: true, top: colr, beard: 0x3e2723, gat: false }); p.g.position.set(x, .87, -.25); cb.add(p.g);
      if (ins === 'bell') { const b = new THREE.Mesh(new THREE.CylinderGeometry(.04, .07, .12, 14, 1, true), M(0xc9a227, { r: .35, m: .5, side: THREE.DoubleSide })); b.position.set(x + .13, 1.3, -.32); cb.add(b); }
      if (ins === 'drum') { const d = at(cyl(.08, .08, .1, M(0xb71c1c, { r: .6 }), 16), x + .13, 1.2, -.32); d.rotation.z = Math.PI / 2; cb.add(d); }
      if (ins === 'gong') { const gg = at(cyl(.08, .08, .015, M(0xb8862e, { r: .35, m: .5 }), 18), x + .13, 1.22, -.32); gg.rotation.x = Math.PI / 2; cb.add(gg); }
      p.arms[1].add(at(cyl(.01, .01, .16, M(0x5d4037), 6), 0, -.55, .05)); return p; });
    const scrap3 = new THREE.Mesh(new THREE.PlaneGeometry(.14, .1), M(0xf7f0dc, { r: .9 })); scrap3.rotation.x = -Math.PI / 2; scrap3.position.set(.15, .875, -.02); cb.add(scrap3);
    const doors = [-1, 1].map(s => { const d = new THREE.Group(); d.position.set(s * .7, 0, .15); cb.add(d); d.add(at(box(.7, 1.7, .04, M(0x7b4a2a, { r: .7 })), -s * .35, .875, 0)); d.add(at(box(.5, 1.3, .01, M(0x5a321a)), -s * .35, .9, .025)); return d; });
    const fish = new THREE.Group(); fish.position.set(0, 1.0, .19); cb.add(fish); const fb = at(sph(.07, M(0xc9a227, { r: .35, m: .55 }), 12), 0, 0, 0); fb.scale.set(1.6, .8, .5); fish.add(fb); const ft = new THREE.Mesh(new THREE.ConeGeometry(.05, .08, 4), M(0xc9a227, { r: .35, m: .55 })); ft.rotation.z = Math.PI / 2; ft.position.x = .13; fish.add(ft); fish.add(at(sph(.012, M(0x111111), 6), -.07, .02, .03));
    col(2.6, -3.0, .75); obj('cabinet', cb, [2.6, -1.7], '시보 상자');
    // 큰 종
    const bg = new THREE.Group(); bg.position.set(3.45, 0, 1.6); W.add(bg);
    for (const z of [-1.55, .75]) bg.add(at(box(.16, 3.0, .16, colM), 0, 1.5, z)); bg.add(at(box(.2, .2, 2.5, colM), 0, 2.95, -.4)); bg.add(at(box(.24, .1, 2.6, M(0xffffff, { map: TK.dan })), 0, 3.08, -.4));
    const prof = [[0, 1.15], [.16, 1.13], [.25, 1.02], [.29, .75], [.34, .35], [.42, .08], [.45, 0]].map(([x, y]) => new THREE.Vector2(x, y));
    const bell = new THREE.Group(); bell.position.set(0, 2.85, 0); bg.add(bell); const bm = new THREE.Mesh(new THREE.LatheGeometry(prof, 32), M(0x56603f, { r: .45, m: .35, side: THREE.DoubleSide })); bm.position.y = -1.15; bell.add(bm);
    for (const y of [-1.05, -.25]) { const bd = new THREE.Mesh(new THREE.TorusGeometry(y < -.5 ? .43 : .26, .018, 6, 32), M(0x7d8a5a, { r: .4, m: .35 })); bd.rotation.x = Math.PI / 2; bd.position.y = y; bell.add(bd); }
    bell.add(at(cyl(.05, .05, .1, colM, 8), 0, .05, 0));
    const log = new THREE.Group(); log.position.set(0, 1.95, -.88); bg.add(log); const lg = at(cyl(.08, .08, 1.0, M(0x8d6e4a, { r: .8 }), 12), 0, 0, 0); lg.rotation.x = Math.PI / 2; log.add(lg);
    for (const z of [-.35, .35]) log.add(at(cyl(.008, .008, 1.0, M(0xd7ccc8), 4), 0, .5, z));
    const ringM = new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }); const ring = new THREE.Mesh(new THREE.TorusGeometry(.5, .012, 6, 40), ringM); ring.position.set(0, 2.2, 0); ring.rotation.y = Math.PI / 2; bg.add(ring);
    const cntT = ctex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); });
    const cnt = new THREE.Mesh(new THREE.PlaneGeometry(.8, .4), new THREE.MeshBasicMaterial({ map: cntT, transparent: true, depthWrite: false })); cnt.position.set(-.35, 2.55, .5); cnt.rotation.y = -Math.PI / 2; cnt.visible = false; bg.add(cnt);
    col(3.45, 1.6, .55); col(3.45, .05, .16); col(3.45, 2.35, .16); obj('bell', bg, [2.5, 1.45], '파루 큰 종');
    // 당직 방석과 일지, 언 연못 잉어
    const cu = new THREE.Group(); cu.position.set(-2.6, 0, 2.5); W.add(cu); cu.add(at(box(.6, .05, .6, M(0x1565c0, { r: .9 })), 0, .025, -.2)); cu.add(at(box(.7, .3, .4, M(0x5d3720)), 0, .15, .35)); cu.add(at(box(.24, .03, .3, M(0xf3e9cf)), .1, .315, .35));
    col(-2.6, 2.85, .35); obj('cushion', cu, [-2.4, 1.6], '자격루 지기 방석과 일지');
    const kg = new THREE.Group(); kg.position.set(3.8, 0, -.65); W.add(kg); kg.add(at(box(.02, .02, .02, M(0x7a3b22)), 0, .7, 0));
    for (let i = 0; i < 3; i++) { const f = at(sph(.12, M(i ? 0xff7043 : 0xffffff, { r: .5 }), 10), 1.4 + i * .6, Y0 - .45, -.4 + i * .5); f.scale.set(1.8, .5, .7); f.rotation.y = i; kg.add(f); }
    obj('koi', kg, [3.0, -.65], '얼음 밑 잉어');
    // 돌이 · 임금님(새벽에 나타남) · 하얀 빛
    const dori = person(c, { s: .8, braid: true, top: 0xece4d2, bot: 0x8a9bb0, shoe: 0xe0d6c2, belt: 0x6d8b74 });
    dori.g.position.set(-.6, 0, 2.2); dori.g.rotation.y = Math.PI; W.add(dori.g); col(-.6, 2.2, .3); obj('dori', dori.g, [-.6, 1.4], '꼬마 돌이');
    const king = person(c, { robe: true, ik: true, top: 0xb71c1c, beard: 0x9e9e9e, emblem: true, belt: 0xffca28 }); king.g.position.set(-3.75, 0, .8); king.g.rotation.y = Math.PI / 2; king.g.visible = false; W.add(king.g);
    const wo = new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 10), new THREE.MeshBasicMaterial({ color: 0xfffbea, transparent: true, opacity: 0, side: THREE.BackSide, depthTest: false })); wo.renderOrder = 999; wo.visible = false; scene.add(wo);
    return { W, skyN, skyD, moon, sun, sunG, hemi, sunL, lan, iceTop, iceP, drops, rods, coal, coalM, flames, fireL, jars, ball, cl, dolls, scrap3, doors, fish, bell, log, ring, ringM, cnt, cntT, dori, king, wo, path };
  },
  objects: {
    dori(a) {
      if (!a.flag('d2')) { a.setFlag('d2'); return a.look('🧒 돌이', '<div class="paper"><i>“으으, 보루각은 더 추워요. 이게 바로 <b>자격루</b>예요! 맨 위 큰 항아리(대파수호)에서 물이 작은 항아리로, 다시 길쭉한 <b>수수호</b>로 흘러들어요. 수수호에 물이 차면 잣대가 떠오르고, 잣대가 <b>쇠구슬</b>을 굴리면 상자 속 인형이 종·북·징을 쳐서 시각을 알려요.<br>그런데 물소리가 하나도 안 나요. 그 선비가 어디를 망가뜨렸을까요?”</i></div>', 'dori2'); }
      if (!a.flag('ice')) return a.toast('돌이: “화로 옆 큰 항아리부터 살펴봐요!”', 2000);
      if (!a.flag('lit')) return a.toast(a.flag('coal') ? '돌이: “숯은 넣었으니 불씨만 있으면 돼요. 청사초롱 불!”' : '돌이: “화로가 텅 비었어요. 마당 궤짝에서 가져온 숯을 넣어요!”', 2400);
      if (!a.flag('water')) return a.toast('돌이: “수수호 물이 1/3밖에 안 돼요. 가득 채우려면 얼마가 더 필요할까요?”', 2400);
      if (!a.flag('ball')) return a.toast('돌이: “잣대 끝 구슬 받침이 비었어요. 드무에서 꺼낸 쇠구슬!”', 2200);
      if (!a.flag('cab')) return a.toast('돌이: “시보 상자에 물고기 자물쇠가 있어요. 집현전 서랍에서 나온 열쇠!”', 2400);
      if (!a.has('fullnote')) return a.toast('돌이: “쪽지 조각 세 개를 이어 붙여 봐요. 종을 몇 번 칠지 적혀 있을 거예요!”', 2400);
      a.toast('돌이: “이제 큰 종을 쳐요! 계산 순서 조심!”', 2000);
    },
    hwaro(a, sel) {
      if (!a.flag('ice')) { a.setFlag('ice'); return a.look('🧊 자격루가 멈춘 까닭', '<div class="paper">초롱 불빛에 비춰 보니, 맨 위 <b>대파수호</b>의 물이 하얗게 <b>꽁꽁 얼었고</b>, 물이 흘러 나가는 꼭지와 관에도 고드름이 주렁주렁 매달렸어요! 물이 한 방울도 흐르지 않으니 자격루가 멈춘 거예요.<br>돌이: <i>“누가 망가뜨린 게 아니었어…! 너무 추워서 물이 얼어 버린 거예요. 그럼 그 선비님은…?”</i><br>바로 아래 <b>화로</b>는 차갑게 식어 텅 비어 있어요.</div>', 'ice'); }
      if (a.flag('lit')) return a.toast('화로가 따뜻해요. 똑, 똑… 물이 다시 흘러요. 💧', 1800);
      if (!a.flag('coal')) { if (sel !== 'charcoal') return a.toast(a.has('charcoal') ? '🧺 숯 바구니를 골라 화로에 써 봐요.' : '화로가 텅 비었어요. 태울 것이 있어야 해요.', 2200); a.take('charcoal'); a.setFlag('coal'); return a.toast('화로에 숯을 수북이 담았어요. 이제 불씨만 있으면…', 2200); }
      if (sel !== 'torch') return a.toast('숯은 담았어요. 🏮 불 켠 청사초롱을 골라 불씨를 옮겨 봐요.', 2200);
      a.setFlag('lit'); a.done('hwaro');
      a.look('🔥 화로에 불을 피웠어요', '<div class="paper">초롱의 불씨를 숯에 옮기자 화르르 불이 붙었어요! 화로에서 데워진 <b>공기가 위로 올라가며</b> 얼어붙은 대파수호와 꼭지를 데워요. 얼음이 사르르 녹고… <b>똑, 똑!</b> 물이 다시 흐르기 시작해요.<br><small>기체(공기)에서는 데워진 공기가 위로 올라가며 열이 이동해요. 이것을 <b>대류</b>라고 해요.</small><br>그런데 밤새 멈춰 있었으니 <b>수수호</b> 물높이는 아직 한밤중에 멈춰 있어요. 새벽 눈금까지 맞춰야 해요!</div>');
    },
    jars(a) {
      if (a.flag('water')) return a.toast('수수호의 잣대가 새벽 눈금에 닿아 있어요.', 1600);
      if (!a.flag('lit')) return a.toast('물동이 넷에 1/2, 1/6, 1/4, 3/8이라고 적혀 있어요. 하지만 대파수호가 얼어 있으면 물을 부어도 소용없어요. 얼음부터 녹여요.', 2800);
      a.lock({ type: 'pick', title: '🏺 수수호 물높이 맞추기', intro: `<div class="paper" style="text-align:center">${suSVG()}<div style="text-align:left;font-size:14px">자격루 지기 쪽지: <i>“수수호가 <b>가득(1)</b> 차면 새벽 눈금. 물동이에 적힌 수는 그 동이를 부으면 수수호가 얼마만큼 차는지를 뜻함. <b>넘치거나 모자라면</b> 시각이 틀어지니 딱 맞게 부을 것!”</i></div></div>`, q: '부어야 할 물동이를 <b>모두</b> 골라요.',
        items: ['a', 'b', 'c', 'd'].map(k => ({ k, n: `${FR[k][0]}/${FR[k][1]} 동이`, svg: jarSVG(k) })), need: ['a', 'b'],
        ok: '쪼르르… 딱 맞아요!', onSolve: () => { a.setFlag('water'); a.done('jars'); setTimeout(() => a.look('💧 새벽 눈금!', '<div class="paper">1/3 + 1/2 + 1/6 = 2/6 + 3/6 + 1/6 = <b>6/6 = 1</b>! 수수호가 가득 차자 잣대가 스르르 떠올라 <b>새벽 눈금</b>에 닿았어요.<br>그런데 잣대 끝 <b>구슬 받침</b>이 텅 비었어요. 쇠구슬이 있어야 시보 상자의 인형이 움직여요!</div>'), 1200); } });
    },
    chute(a, sel) {
      if (a.flag('ball')) return a.toast('쇠구슬이 시보 상자 안으로 굴러 들어갔어요.', 1600);
      if (!a.flag('water')) return a.toast('구슬 길이에요. 수수호 잣대가 새벽 눈금까지 올라가야 구슬이 굴러가요.', 2400);
      if (sel !== 'ball') return a.toast(a.has('ball') ? '⚪ 쇠구슬을 골라 구슬 받침에 놓아 봐요.' : '잣대 끝 구슬 받침이 텅 비었어요. 빠진 쇠구슬 자리 같아요!', 2200);
      a.take('ball'); a.setFlag('ball'); a.done('chute');
      a.toast('쇠구슬을 받침에 놓자 데구루루… 구슬이 길을 따라 시보 상자 쪽으로 굴러가요! 딸깍, 인형들이 준비 자세를 해요.', 3200);
    },
    cabinet(a, sel) {
      if (a.flag('cab')) return a.look('🎎 시보 상자 속', '<div class="paper">상자 안에는 나무 인형 <b>셋</b>이 서 있어요. 🔴 종 치는 인형, 🔵 북 치는 인형, 🟢 징 치는 인형. 종으로는 시(時)를, 북과 징으로는 밤의 경(更)과 점(點)을 알렸대요.</div>');
      if (sel !== 'fishkey') return a.toast(a.has('fishkey') ? '🐟 물고기 열쇠를 골라 자물쇠에 써 봐요.' : '시보 상자 문에 물고기 모양 자물쇠가 걸려 있어요. 🐟', 2200);
      a.take('fishkey'); a.setFlag('cab'); a.done('cabinet'); a.refs.scrap3.visible = false; a.give('scrap3', '시보 상자 속에 끼어 있던 쪽지 조각이에요.');
      a.look('🐟 시보 상자가 열렸어요', '<div class="paper">물고기 자물쇠가 딸깍 열리자 상자 안에 나무 인형 <b>셋</b>이 나란히 서 있어요. 🔴 종 치는 인형, 🔵 북 치는 인형, 🟢 징 치는 인형!<br>인형 발밑에 종이 조각이 끼어 있어요.<br>📜 쪽지 조각 ③: <i>“<b>÷ ( 이 상자 속 인형 수 − 1 )</b> 번 친다. 계산 순서를 꼭 지킬 것!”</i></div>', 'cabinet');
    },
    bell(a) {
      if (a.flag('dawn')) return;
      if (!(a.flag('lit') && a.flag('water') && a.flag('ball'))) return a.toast('자격루가 멈춰 있어서 지금이 몇 시인지 몰라요. 함부로 종을 치면 안 돼요!', 2400);
      if (!a.has('fullnote')) return a.toast(a.flag('cab') ? '종을 몇 번 쳐야 할까요? 쪽지 조각 세 개를 모두 <b>합쳐</b> 봐요.' : '종을 몇 번 쳐야 할까요? 아직 쪽지 조각이 하나 모자라요. 시보 상자 안을 살펴봐요.', 2600);
      a.lock({ type: 'number', title: '🔔 새벽을 여는 파루 종', intro: `<div class="paper">완성된 선비의 쪽지${NOTE_FULL}<small>시보 상자 속 인형: 종 치는 인형, 북 치는 인형, 징 치는 인형</small></div>`, q: '종을 몇 번 칠까요?', placeholder: '종 치는 횟수', max: 3, answer: '33',
        wrong: v => { const s = String(v).trim(); return s === '19' ? '왼쪽부터 차례대로 계산했나요? 혼합 계산은 괄호 → 곱셈·나눗셈 → 덧셈·뺄셈 순서예요!' : s === '38' ? '28 + 10까지는 좋아요. 그런데 덧셈보다 나눗셈을 먼저 해야 해요.' : s === '5' ? '10 ÷ 2 = 5까지 했어요! 이제 앞의 28을 더해요.' : s === '28' ? '28은 밤을 닫는 인정 종이에요. 새벽 종은 더 많이 쳐요.' : s === '31' ? '인형 수를 다시 세어 봐요. 인형 수에서 1을 빼요.' : null; },
        ok: '둥—!', onSolve: () => {
          a.setFlag('dawn'); a.done('bell');
          setTimeout(() => a.toast('둥— 둥— 첫 종소리에 잠든 수문장 아저씨가 벌떡! 함께 세어요. 하나, 둘, 셋…', 2600), 1300);
          setTimeout(() => a.toast('…서른셋! 멀리서 도성 문이 끼이익 열려요. 동쪽 하늘이 밝아 와요! 🌅', 2800), 7600);
          setTimeout(() => a.toast('뒤에서 누군가 불러요. <b>“고맙구나, 꼬마 학사.”</b> 뒤를 돌아봐요!', 3000), 10400);
          setTimeout(() => a.toast('연못 위로 금빛 <b>햇빛 길</b>이 열렸어요. 길을 따라 걸어가요…', 2600), 13600);
          setTimeout(() => a.win(), 18200);
        } });
    },
    cushion(a) { a.toast('자격루 지기 아저씨의 방석과 당직 일지예요. “오늘 밤 몹시 추움. 콜록콜록, 감기 기운이 있어 일찍 들어감.”', 2600); },
    koi(a) { a.toast('얼음 아래에서 빨간 잉어가 느릿느릿 헤엄쳐요. 물고기는 추워도 끄떡없나 봐요. 🐟', 2200); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.W) return;
    r.lan.forEach((L, i) => L.intensity = 5.5 * (1 + Math.sin(tt * 8 + i * 2) * .05));
    if (!a.flag('lit')) r.dori.g.position.x = -.6 + Math.sin(tt * 40) * .006; else r.dori.g.position.x = -.6;
    if (a.flag('coal')) r.coal.visible = true;
    if (a.flag('lit')) {
      r.mt = (r.mt || 0) + dt; const fk = 1 + Math.sin(tt * 12) * .12 + Math.sin(tt * 6.1) * .08;
      r.fireL.intensity = 3.8 * fk * sm(r.mt, 0, .8); r.coalM.emissiveIntensity = 1.1 * fk; r.flames.forEach((f, i) => { f.visible = true; f.scale.set(1, fk * (.8 + (i % 3) * .2), 1); f.position.y = .7 + Math.sin(tt * 9 + i) * .02; });
      const u = sm(r.mt, .8, 4.0); r.iceTop.material.opacity = .9 * (1 - u); r.iceTop.visible = u < 1; r.iceP.scale.set(1, 1 - u * .95, 1 - u * .95); r.iceP.visible = u < 1;
      if (u >= 1) r.drops.forEach((d, i) => { d.visible = true; const k = ((tt * 1.3 + i * .37) % 1); d.position.y = d.userData.y0 - (d.userData.y0 - d.userData.y1) * k * k; });
    }
    if (a.flag('water')) { r.wt = (r.wt || 0) + dt; const u = sm(r.wt, .3, 2.6); r.rods.forEach(rd => rd.position.y = u * .45); for (const k of ['a', 'b']) r.jars[k].rotation.z = -sm(r.wt, 0, .5) * .5 + sm(r.wt, 1.5, 2.2) * .5; }
    if (a.flag('ball')) { r.bt = (r.bt || 0) + dt; const u = sm(r.bt, .3, 2.0); r.ball.visible = r.bt < 2.6; r.ball.position.set(-.95 + 1.9 * u, 1.95 - .23 * u + .07 - (r.bt > 2.0 ? (r.bt - 2.0) * 1.2 : 0), -.05); }
    if (a.flag('cab')) { r.ct = (r.ct || 0) + dt; const u = sm(r.ct, 0, 1.0); r.doors[0].rotation.y = -u * 1.9; r.doors[1].rotation.y = u * 1.9; r.fish.visible = false; r.cl.intensity = 2.2 * u; }
    if (!a.flag('dawn')) return;
    r.de = (r.de || 0) + dt; const e = r.de, T = STRIKES;
    if (a.S && Number.isFinite(a.S.x)) { if (r.px === undefined) { r.px = a.S.x; r.pz = a.S.z; } a.S.x = r.px; a.S.z = r.pz; if (e > 13.3 && !r.yw) { r.yw = 1; a.S.yaw = -Math.PI / 2; a.S.pitch = -.05; } }
    let n = 0; while (n < T.length && T[n] <= e) n++;
    let sw; if (n === 0) sw = -.4 * Math.sin(Math.PI * e / T[0]); else if (n < T.length) { const u = (e - T[n - 1]) / (T[n] - T[n - 1]); sw = -(n < 3 ? .4 : .22) * Math.sin(Math.PI * u); } else sw = -.2 * Math.sin(Math.PI * Math.min(1, (e - T[T.length - 1]) / .8));
    r.log.position.z = -.88 + sw;
    if (n !== r.lastN) { r.lastN = n; if (n > 0) { r.ring.scale.setScalar(1); r.ringM.opacity = .5; r.cnt.visible = true; redraw(r.cntT, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(20,14,8,.55)'; g.fillRect(0, 0, w, h); TXT(g, `${n}번`, w / 2, h / 2 + 4, 70, n === 33 ? '#ffd54f' : '#fff8e1'); }); } }
    const ls = n ? e - T[n - 1] : 9; r.bell.rotation.x = Math.sin(ls * 30) * .025 * Math.exp(-ls * 3);
    r.ring.scale.setScalar(r.ring.scale.x + dt * 2.5); r.ringM.opacity = Math.max(0, r.ringM.opacity - dt * 1.1);
    r.dolls.forEach((p, i) => { p.arms[1].rotation.x = -.6 - Math.abs(Math.sin(tt * 6 + i)) * .8 * (e < 8 ? 1 : 0); });
    const d = sm(e, 7.4, 11.5); r.skyN.material.opacity = 1 - d; r.skyD.material.opacity = d; r.moon.material.opacity = 1 - d * .7;
    r.sun.position.y = -4 + d * 13; r.sunG.position.y = r.sun.position.y; r.sunG.material.opacity = d * .9; r.hemi.intensity = .6 + d * .7; r.sunL.intensity = d * 2.0;
    r.path.material.opacity = sm(e, 9.5, 12.5) * .95;
    if (e > 9.6) { r.king.g.visible = true; r.king.arms[1].rotation.z = 2.4 + Math.sin(tt * 3) * .3; }
    if (r.px !== undefined) { const w = sm(e, 14.0, 17.8); r.W.position.set(-w * 10 - (2.3 - r.px) * sm(e, 13.4, 14.2), -sm(e, 14.4, 15.4) * 1.0, -(.8 - r.pz) * sm(e, 13.4, 14.2)); }
    r.wo.visible = e > 15.8; r.wo.material.opacity = sm(e, 15.8, 17.8); if (a.S && Number.isFinite(a.S.x)) r.wo.position.set(a.S.x, 1.45, a.S.z);
  },
};

/* ---------- 게임 설정 ---------- */
export default {
  id: 'g5-palace-3d', title: '달빛 궁궐과 멈춘 자격루', emoji: '🏯', subtitle: '5학년 · 수학 · 과학 · 사회', grade: 5, homeUrl: '../../', sparkles: false,
  theme: { gold: '#f2c14e', night: '#070b1c', panel: 'rgba(16,22,44,.93)', box1: '#1c2a52', box2: '#111a36', line: 'rgba(242,193,78,.42)' },
  story: '<p>5학년 우리 반은 겨울밤 궁궐 <b>‘달빛 기행’</b>을 왔어요. 해설사 선생님이 세종 대왕 때 만든 해시계 <b>앙부일구</b> 이야기를 하는 사이, 나는 몰래 앙부일구를 쓰다듬어 보았어요. 그 순간 달빛 그림자가 빙글빙글 거꾸로 돌더니…</p><p>눈을 떠 보니 촛불이 일렁이는 커다란 마루방이에요. 꼬마 하나가 깜짝 놀라 소리쳐요. <i>“여기는 <b>집현전</b>이에요! 지금은 1446년 겨울이고요!”</i></p><p>꼬마 <b>돌이</b>는 장영실 나리의 꼬마 제자예요. 오늘 밤 물시계 <b>자격루가 멈춰</b> 버렸대요. 새벽에 <b>파루 종</b>이 울리지 않으면 도성 문이 열리지 않아요. 돌이는 보루각 근처를 서성이던 <b>수상한 늙은 선비</b>를 범인으로 의심해요.</p><p>앞 방에서 얻은 물건은 다음 방에서 꼭 써야 하니 잘 챙겨요. 한번 건너간 곳으로는 돌아갈 수 없어요. 자격루를 살려 새벽 종을 울리면, 첫 햇빛이 <b>집으로 가는 길</b>을 열어 준대요!</p>',
  winText: '<p>둥— 서른세 번째 종소리가 새벽하늘로 퍼지자 멀리 도성 문이 끼이익 열려요. 동쪽 산 위로 해가 솟고, 언 연못 위로 <b>금빛 햇빛 길</b>이 생겼어요.</p><p>그때 뒤에서 누군가 불렀어요. <i>“고맙구나, 꼬마 학사.”</i> 돌아보니 그 <b>늙은 선비</b>가 흰 도포를 벗고 서 있었어요. 그 안에는 금빛 용이 수놓인 <b>붉은 곤룡포</b>! 달려온 수문장이 털썩 엎드려요. <i>“저, 전하!”</i></p><p>선비는 바로 <b>세종 대왕</b>이었어요. 밤마다 몰래 나와 자격루와 백성들의 잠자리를 살피셨대요. <i>“자격루는 누가 망가뜨린 것이 아니라 추위에 얼었던 게로구나. 답을 알려 주기보다 너희가 스스로 깨치는 모습을 보고 싶었단다. 눈이 침침해 글씨는 잘 못 읽지만, 마음은 다 보이는구나.”</i> 돌이는 귀까지 빨개졌어요. 임금님을 범인으로 의심했으니까요!</p><p>햇빛 길을 따라 걷다 눈을 뜨니 다시 앙부일구 앞이에요. 해설사 선생님이 말해요. <i>“세종 대왕은 밤늦게까지 백성을 위해 일하다 눈병까지 얻으셨대요.”</i> 손에는 아직 따뜻한 <b>청사초롱</b>이 들려 있고, 주머니 속 만 원짜리 지폐의 얼굴이 빙그레 웃는 것만 같아요. 🌅</p>',
  titles: ['🏆 집현전 으뜸 학사', '📜 보루각 꼬마 기술자', '🔔 새벽 종지기', '🌙 달빛 시간 여행자'],
  items: {
    chorong: { n: '불 꺼진 청사초롱', e: '🏮', d: '파랗고 빨간 비단 초롱이에요. 불이 꺼져 있어요.' },
    torch: { n: '불 켠 청사초롱', e: '🏮', d: '골라 들면 어두운 곳을 비출 수 있어요. 불씨로도 쓸 수 있어요.' },
    fishkey: { n: '물고기 열쇠', e: '🐟', d: '물고기 모양 자물쇠에 맞는 열쇠. 선비가 보루각에서 쓰라고 했어요.' },
    scrap1: { n: '쪽지 조각 ①', e: '📜', d: '“…새벽을 여는 파루 종은 몇 번 칠까? 밤을 닫는 인정 종이 스물여덟 번이니, 파루 = 28 +” (뒤가 찢겼어요)' },
    scrap2: { n: '쪽지 조각 ②', e: '📜', d: '“( 17 − 7 )” 가운데 조각이에요.' },
    scrap3: { n: '쪽지 조각 ③', e: '📜', d: '“÷ ( 이 상자 속 인형 수 − 1 ) 번 친다. 계산 순서를 꼭 지킬 것!” 끝 조각이에요.' },
    scrap12: { n: '쪽지 조각 ①②', e: '📜', d: '“파루 = 28 + ( 17 − 7 )” … 끝 조각이 모자라요.' },
    scrap13: { n: '쪽지 조각 ①③', e: '📜', d: '“파루 = 28 + … ÷ ( 이 상자 속 인형 수 − 1 )” 가운데 조각이 모자라요.' },
    scrap23: { n: '쪽지 조각 ②③', e: '📜', d: '“… ( 17 − 7 ) ÷ ( 이 상자 속 인형 수 − 1 )” 앞 조각이 모자라요.' },
    fullnote: { n: '선비의 쪽지 (완성)', e: '📜', d: '파루 종 = 28 + ( 17 − 7 ) ÷ ( 이 상자 속 인형 수 − 1 ). 계산 순서를 꼭 지킬 것! — 한 늙은 선비' },
    kettle: { n: '뜨거운 물 주전자', e: '🫖', d: '화로 위에서 보글보글 끓던 물이에요.' },
    ball: { n: '쇠구슬', e: '⚪', d: '자격루에서 빠진 쇠구슬. 시보 장치를 움직여요.' },
    icemap: { n: '얼음 두께 지도', e: '🗺️', d: '연못 얼음 두께를 칸마다 잰 지도예요. 연못가 돌계단에서 보면 펼쳐져요.' },
    charcoal: { n: '숯 바구니', e: '🧺', d: '까만 참숯이 가득해요. 보루각 화로에 넣을 숯이에요.' },
  },
  combos: [
    ['scrap1', 'scrap2', 'scrap12', '찢어진 곳을 맞춰 붙였어요. “파루 = 28 + ( 17 − 7 )” … 끝 조각이 남았어요.'],
    ['scrap12', 'scrap3', 'fullnote', '세 조각이 딱 맞아요! 선비의 쪽지가 완성됐어요. 📜'],
    ['scrap1', 'scrap3', 'scrap13', '앞과 끝 조각을 맞췄어요. 가운데 조각이 모자라요.'],
    ['scrap13', 'scrap2', 'fullnote', '세 조각이 딱 맞아요! 선비의 쪽지가 완성됐어요. 📜'],
    ['scrap2', 'scrap3', 'scrap23', '가운데와 끝 조각을 맞췄어요. 앞 조각이 모자라요.'],
    ['scrap23', 'scrap1', 'fullnote', '세 조각이 딱 맞아요! 선비의 쪽지가 완성됐어요. 📜'],
  ],
  rooms: [room1, room2, room3],
};
