/* 4학년 「바람골 열기구와 철사 도둑」 — 방 3개 (반달 지붕 공방 ↔ 바람 관측탑을 오가다가, 하늘로 한 방향)
   해돋이 전 새벽, 반달(반원통) 지붕의 커다란 열기구 공방. 지붕·가스·큰 문 열쇠 꾸러미가 사라졌어요.
   공방(허브) ↔ 바람 관측탑 꼭대기(둥근 유리방 + 난간) — 계단으로 몇 번이든 오가요.
   → 공방 지붕을 반으로 갈라 열고, 열기구를 부풀려 세운 뒤 바구니째 지붕 틈으로 떠올라요.
   → 하늘을 나는 바구니: 높이마다 다른 바람을 골라 타고 축제장 해돋이 착륙장에 내려앉아요.
   반전 ① 범인으로 의심받던 붉은여우팀 준호는 도둑이 아니라, 먼저 범인을 알아채고 되찾으려던 아이
   반전 ② ‘철사 도둑’은 둥지를 짓는 까치 부부(까치는 철사·옷걸이도 둥지 재료로 물어 가요)
   교과: 수학(큰 수 이만 삼백칠 = 20307 / 각도: 90° + 45° = 135° / 사각형: 사다리꼴) · 과학(물의 상태 변화: 응결, 김 서린 유리) ·
         사회(지도: 방위·축척·기호·등고선) · 국어(차례를 나타내는 말: 먼저·그다음·그러고 나서·마지막으로) */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const redraw = (tex, draw) => { const cv = tex && tex.image; if (!cv || !cv.getContext) return; draw(cv.getContext('2d'), cv.width, cv.height); tex.needsUpdate = true; };
function rod(c, a, b, r, m, seg = 7, r2) { const { THREE } = c; const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const d = B.clone().sub(A); const L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r, r, L, seg), m); me.position.copy(A).add(B).multiplyScalar(.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return me; }
const glowTex = (c, rgb = '255,240,180') => c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(.35, `rgba(${rgb},.55)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
let SEED = 7; const rr = () => { SEED = (SEED * 16807) % 2147483647; return (SEED - 1) / 2147483646; };
const sprite = (c, tex, s, op = 1, add = true) => { const { THREE } = c; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); sp.scale.set(s, s, 1); return sp; };
const shade = (rgb, v) => rgb.map(x => Math.max(0, Math.min(255, x + v | 0)));
function plankTex(c, rep, base = [176, 124, 78], o = {}) {
  const n = o.n || 8, vert = !!o.vert;
  return c.ctex(256, 256, (g, w, h) => { const bw = (vert ? w : h) / n;
    for (let i = 0; i < n; i++) { const v = (rr() - .5) * 34; g.fillStyle = `rgb(${shade(base, v)})`; if (vert) g.fillRect(i * bw, 0, bw, h); else g.fillRect(0, i * bw, w, bw);
      g.strokeStyle = `rgba(${shade(base, -60)},.35)`; g.lineWidth = 1; for (let k = 0; k < 5; k++) { g.beginPath(); const o2 = i * bw + 3 + rr() * (bw - 6); if (vert) { g.moveTo(o2, 0); g.bezierCurveTo(o2 + 4, h * .3, o2 - 4, h * .6, o2 + 2, h); } else { g.moveTo(0, o2); g.bezierCurveTo(w * .3, o2 + 4, w * .6, o2 - 4, w, o2 + 2); } g.stroke(); }
      g.fillStyle = `rgba(${shade(base, -80)},.8)`; if (vert) g.fillRect(i * bw, 0, 2, h); else g.fillRect(0, i * bw, w, 2);
      if (!o.noJoint) { g.fillStyle = `rgba(${shade(base, -80)},.7)`; const j = rr() * (vert ? h : w); if (vert) g.fillRect(i * bw, j, bw, 2); else g.fillRect(j, i * bw, 2, bw); } }
  }, rep);
}
function noiseTex(c, rep, base, amp = 24, n = 2200, sz = 3) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${shade(base, (rr() - .5) * amp * 2)},.6)`; g.fillRect(rr() * w, rr() * h, 1 + rr() * sz, 1 + rr() * sz); } }, rep);
}
const at3 = (o, x, y, z) => { o.position.set(x, y, z); return o; };
function person(c, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(o.s || 1); g.add(inner);
  const skin = M(o.skin ?? 0xf6d2b0, { r: .75 }), top = M(o.top ?? 0xe9e3d3, { r: .85, map: o.topMap || null }), bot = M(o.bot ?? 0x7b8fa6, { r: .85 }), hairM = M(o.hair ?? 0x1c1815, { r: .9 });
  let hip = .8;
  if (o.sit) { hip = .46; for (const k of [-1, 1]) { inner.add(at(box(.14, .14, .42, bot), k * .085, hip + .02, .2)); inner.add(at(box(.13, .44, .14, bot), k * .085, .24, .38)); inner.add(at(box(.15, .07, .22, M(o.shoe ?? 0x2b2b2b, { r: .6 })), k * .085, .035, .44)); } }
  else if (o.skirt) { inner.add(at(cyl(.17, .27, .46, M(o.skirt, { r: .85 }), 16), 0, .62, 0)); for (const k of [-1, 1]) { inner.add(at(box(.1, .42, .1, M(o.sock ?? 0xffffff, { r: .8 })), k * .085, .25, 0)); inner.add(at(box(.14, .08, .22, M(o.shoe ?? 0xe53935, { r: .6 })), k * .085, .04, .04)); } }
  else for (const k of [-1, 1]) { inner.add(at(box(.15, .74, .17, bot), k * .085, .45, 0)); inner.add(at(box(.16, .08, .25, M(o.shoe ?? 0xf5f5f5, { r: .6 })), k * .085, .04, .04)); }
  inner.add(at(cyl(.16, .21, .62, top, 16), 0, hip + .31, 0));
  if (o.buttons) for (let i = 0; i < 3; i++) inner.add(at(sph(.022, M(0xffd54f, { r: .3, m: .4 }), 8), 0, hip + .2 + i * .14, .2 - i * .012));
  if (o.collar) { const cl = at(box(.12, .14, .03, M(o.collar, { r: .6 })), 0, hip + .54, .165); cl.rotation.z = Math.PI / 4; inner.add(cl); }
  inner.add(at(cyl(.06, .06, .1, skin, 8), 0, hip + .66, 0));
  const head = new THREE.Group(); head.position.y = hip + .84; inner.add(head);
  head.add(sph(.17, skin, 18));
  const cap = new THREE.Mesh(new THREE.SphereGeometry(.179, 18, 10, 0, Math.PI * 2, 0, o.bob ? 1.75 : 1.25), hairM); cap.rotation.x = -.28; head.add(cap);
  if (o.bob) head.add(at(box(.38, .2, .2, hairM), 0, -.06, -.07));
  if (o.pony) { head.add(at(sph(.08, hairM, 10), 0, .06, -.2)); const pt = at(cyl(.05, .02, .26, hairM, 8), 0, -.08, -.26); pt.rotation.x = .3; head.add(pt); head.add(at(sph(.03, M(o.pony, { r: .6 }), 8), 0, .07, -.25)); }
  if (o.grey) { for (const k of [-1, 1]) head.add(at(sph(.07, M(0xdedede, { r: .9 }), 10), k * .15, -.02, -.02)); }
  if (o.beard) { const bm = M(o.beard, { r: .9 }); for (const k of [-1, 1]) { const ms = at(box(.09, .022, .025, bm), k * .045, -.06, .16); ms.rotation.z = k * -.25; head.add(ms); } }
  if (o.glasses) { const gm = M(0x3e2723, { r: .4 }); for (const k of [-1, 1]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.04, .007, 6, 16), gm); ring.position.set(k * .06, .005, .165); head.add(ring); } head.add(at(box(.04, .007, .007, gm), 0, .005, .17)); }
  if (o.sleep) for (const k of [-1, 1]) head.add(at(box(.05, .012, .01, M(0x212121)), k * .06, 0, .163));
  else for (const k of [-1, 1]) head.add(at(sph(.022, M(0x212121, { r: .4 }), 8), k * .06, 0, .155));
  const eyeOpen = o.sleep ? at(sph(.02, M(0x212121, { r: .4 }), 8), .06, .004, .158) : null; if (eyeOpen) { eyeOpen.visible = false; head.add(eyeOpen); }
  for (const k of [-1, 1]) head.add(at(sph(.024, M(0xff9e80, { r: .9 }), 8), k * .1, -.05, .13));
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(.035, .01, 6, 10, Math.PI), M(0xb71c1c)); mouth.position.set(0, -.075, .155); mouth.rotation.z = Math.PI; head.add(mouth);
  if (o.cap) { const cm = M(o.cap, { r: .6 }); const crown = at(cyl(.2, .18, .1, cm, 20), 0, .17, -.01); head.add(crown); const top2 = at(cyl(.215, .2, .03, cm, 20), 0, .23, -.01); head.add(top2); const band = at(cyl(.182, .182, .035, M(0xffc107, { r: .3, m: .3 }), 20), 0, .14, -.01); head.add(band); const brim = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .015, 16, 1, false, -Math.PI / 2, Math.PI), M(0x111111, { r: .3 })); brim.position.set(0, .13, .1); brim.rotation.x = .18; head.add(brim); head.add(at(sph(.025, M(0xffd54f, { r: .3, m: .4 }), 8), 0, .19, .19)); }
  const party = null;
  const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .23, hip + .56, 0); inner.add(p); p.add(at(box(.1, .5, .11, top), 0, -.24, 0)); p.add(at(sph(.055, skin, 10), 0, -.51, 0)); return p; });
  return { g, arms, head, mouth, inner, eyeOpen, party };
}
function grassTuft(c, col = 0x7c8f3a) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(col, { r: .9, side: THREE.DoubleSide }); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.06, .35 + rr() * .2), m); p.position.set((rr() - .5) * .2, .17, (rr() - .5) * .2); p.rotation.set((rr() - .5) * .4, rr() * 3, (rr() - .5) * .5); g.add(p); } return g; }
function mountainRing(c, r, hgt, cols, seed, alphaTop = 1, dots = ['rgba(60,110,50,.35)', 'rgba(90,140,60,.35)', 'rgba(40,80,40,.3)', 'rgba(110,150,80,.3)']) {
  const { THREE } = c; SEED = seed;
  const tex = c.ctex(2048, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const N = 90; const pts = []; for (let i = 0; i <= N; i++) { const x = i / N * w; const y = h * (.28 + .32 * Math.abs(Math.sin(i * .37 + seed)) + .14 * Math.sin(i * 1.3 + seed * 2) + .06 * rr()); pts.push([x, y]); } pts[N][1] = pts[0][1];
    const gr = g.createLinearGradient(0, 0, 0, h); cols.forEach((cc, i) => gr.addColorStop(i / (cols.length - 1), cc)); g.fillStyle = gr; g.beginPath(); g.moveTo(0, h); pts.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(w, h); g.closePath(); g.fill();
    for (let i = 0; i < 900; i++) { const x = rr() * w; const k = Math.min(N, Math.round(x / w * N)); const top = pts[k][1]; const y = top + 6 + rr() * (h - top); g.fillStyle = dots[i % 4]; g.beginPath(); g.arc(x, y, 2 + rr() * 5, 0, 7); g.fill(); } });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, hgt, 64, 1, true), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.BackSide, depthWrite: false, opacity: alphaTop, fog: false }));
  m.renderOrder = -1; return m;
}
/* ---------- 기차 (바깥 모습) — 앞이 -x, 바닥 y=0, 레일 윗면 y=-1.1 ---------- */
/* ---------- 바위·동굴 ---------- */
const nz3 = (x, y, z) => Math.sin(x * 1.7 + y * .3) * Math.cos(z * 1.3 - x * .4) * .5 + Math.sin(y * 2.3 + z * .9) * .3 + Math.sin(x * 3.1 - z * 2.7 + y) * .2;
function boulder(c, s, m, seed = 1) { const { THREE } = c; const geo = new THREE.IcosahedronGeometry(s, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 1 + .22 * nz3(x * 3 + seed, y * 3, z * 3 - seed); p.setXYZ(i, x * k, y * k * .75, z * k); } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); }
function roundTree(c, h, rad, col, trunkCol = 0x5d4037) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(at(cyl(rad * .12, rad * .16, h * .45, M(trunkCol, { r: .9 }), 7), 0, h * .22, 0)); const lm = M(col, { r: .85 }); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(rad * (.62 + rr() * .3), 1), lm); b.position.set((rr() - .5) * rad * .8, h * .55 + rr() * h * .3, (rr() - .5) * rad * .8); g.add(b); } return g; }
function house(c, w, d, wallM, roofM, o = {}) { const { THREE, box, at } = c; const h = new THREE.Group(); h.add(at(box(w, 1.9, d, wallM), 0, .95, 0)); const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * .78, 1.1, 4), roofM); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); rf.position.y = 2.45; h.add(rf); if (o.winM) for (const k of [-.45, .45]) h.add(at(box(.5, .5, .02, o.winM), k * w * .7, 1.1, d / 2 + .02)); return h; }
const HITM = { m: null }; function hit(c, g, w, h, d, x = 0, y = 0, z = 0) { if (!HITM.m) HITM.m = new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }); const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), HITM.m); m.position.set(x, y, z); g.add(m); return m; }
/* ---------- 새벽 하늘 (k: 0 깜깜 → 1 해돋이) — 가운데(u=.5)가 동쪽(+x) ---------- */
function skyDawn(c, k) {
  return c.ctex(1024, 512, (g, w, h) => {
    const L = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
    const top = L([10, 16, 44], [78, 128, 196], k), mid = L([34, 42, 92], [150, 182, 222], k), hor = L([80, 72, 116], [255, 206, 168], k);
    const gr = g.createLinearGradient(0, 0, 0, h * .5); gr.addColorStop(0, `rgb(${top})`); gr.addColorStop(.62, `rgb(${mid})`); gr.addColorStop(1, `rgb(${hor})`); g.fillStyle = gr; g.fillRect(0, 0, w, h * .5);
    const lo = L([40, 40, 58], [222, 206, 204], k), lo2 = L([30, 32, 44], [150, 146, 156], k); const lg = g.createLinearGradient(0, h * .5, 0, h); lg.addColorStop(0, `rgb(${hor})`); lg.addColorStop(.08, `rgb(${lo})`); lg.addColorStop(1, `rgb(${lo2})`); g.fillStyle = lg; g.fillRect(0, h * .5, w, h * .5);
    const eg = g.createRadialGradient(w * .5, h * .5, 0, w * .5, h * .5, w * (.16 + .12 * k)); eg.addColorStop(0, `rgba(255,${190 + 50 * k | 0},${120 + 60 * k | 0},${.5 + .45 * k})`); eg.addColorStop(.45, `rgba(255,150,120,${.25 + .25 * k})`); eg.addColorStop(1, 'rgba(255,140,130,0)');
    g.fillStyle = eg; g.fillRect(0, 0, w, h * .5);
    if (k < .7) for (let i = 0; i < 320; i++) { const x = rr() * w, y = rr() * h * .4; const far = Math.min(1, Math.abs(x - w * .5) / (w * .22)); g.fillStyle = `rgba(255,255,255,${(.25 + rr() * .6) * (1 - k / .7) * far})`; g.fillRect(x, y, 1.6, 1.6); }
    for (let i = 0; i < 30; i++) { const x = rr() * w, y = h * (.28 + rr() * .19), cw = 40 + rr() * 130; const ne = 1 - Math.min(1, Math.abs(x - w * .5) / (w * .3)); const col = L([66, 66, 108], [255, 192, 176], Math.min(1, k * .55 + ne * .75));
      for (let j = 0; j < 4; j++) { g.fillStyle = `rgba(${col},${.22 + rr() * .25})`; g.beginPath(); g.ellipse(x + (rr() - .5) * cw, y + (rr() - .5) * 6, cw * (.3 + rr() * .35), 4 + rr() * 7, 0, 0, 7); g.fill(); } }
  });
}
function skySphere(c, tex, r = 56) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; return m; }
/* ---------- 봄 들판 바닥 무늬 ---------- */
function fieldTex(c, rep, o = {}) {
  return c.ctex(512, 512, (g, w, h) => {
    const cols = o.cols || ['#7d8f4a', '#8c7a52', '#a08a5c', '#6f8a46', '#94a35a', '#7a6a48', '#9aa868'];
    g.fillStyle = cols[0]; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) { const x = rr() * w, y = rr() * h, fw = 40 + rr() * 120, fh = 30 + rr() * 90; g.fillStyle = cols[i % cols.length]; g.fillRect(x, y, fw, fh); g.strokeStyle = 'rgba(60,50,30,.35)'; g.lineWidth = 2; g.strokeRect(x, y, fw, fh);
      if (i % 3 === 0) { g.strokeStyle = 'rgba(255,255,255,.08)'; for (let k = 4; k < fh; k += 7) { g.beginPath(); g.moveTo(x, y + k); g.lineTo(x + fw, y + k); g.stroke(); } } }
    for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${rr() < .5 ? '40,60,20' : '200,190,140'},.12)`; g.fillRect(rr() * w, rr() * h, 3, 3); }
    g.strokeStyle = 'rgba(210,200,170,.7)'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, h * .62); g.bezierCurveTo(w * .3, h * .5, w * .6, h * .8, w, h * .66); g.stroke();
  }, rep);
}
/* ---------- 열기구 ---------- */
const ENV_PROF = [[.9, 0], [1.4, .9], [2.4, 2.3], [3.5, 3.9], [4.45, 5.5], [5.0, 6.9], [5.2, 8.2], [5.0, 9.5], [4.35, 10.8], [3.3, 11.9], [2.0, 12.6], [.8, 12.97], [0, 13.05]];
function envTex(c, o = {}) {
  return c.ctex(1024, 512, (g, w, h) => {
    const G = o.gores || 12, cols = o.cols || ['#e53935', '#fdd835'];
    for (let i = 0; i < G; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(i * w / G, 0, w / G + 1, h); }
    if (o.band) { g.fillStyle = o.band; g.fillRect(0, h * .72, w, h * .08); g.fillRect(0, h * .2, w, h * .05); }
    if (o.whale) {
      g.fillStyle = '#2b66b8'; g.fillRect(0, 0, w, h); for (let i = 0; i < G; i += 2) { g.fillStyle = '#2a5ea9'; g.fillRect(i * w / G, 0, w / G, h); }
      g.fillStyle = '#f4f7fb'; g.beginPath(); g.moveTo(0, h * .8); for (let x = 0; x <= w; x += 16) g.lineTo(x, h * .8 + Math.sin(x / w * Math.PI * 12) * 9); g.lineTo(w, h); g.lineTo(0, h); g.fill();
      g.fillStyle = '#ffd54f'; g.fillRect(0, h * .775, w, 8); g.fillRect(0, h * .3, w, 6); g.fillStyle = '#1b3f73'; g.fillRect(0, 0, w, h * .06);
      for (let i = 0; i < 14; i++) { const x = rr() * w, y = h * (.1 + rr() * .16); g.fillStyle = 'rgba(255,255,255,.88)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(x + k * 14 - 20, y + (k % 2) * -6, 12 + (k % 2) * 5, 0, 7); g.fill(); } }
      for (const fx of [.08, .58]) { const ex = w * fx, ey = h * .5; g.fillStyle = '#fff'; g.beginPath(); g.arc(ex, ey, 26, 0, 7); g.fill(); g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(ex + 5, ey + 3, 14, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ex + 9, ey - 2, 5, 0, 7); g.fill();
        g.fillStyle = 'rgba(255,128,160,.75)'; g.beginPath(); g.ellipse(ex + 34, ey + 44, 18, 10, 0, 0, 7); g.fill(); g.strokeStyle = '#f4f7fb'; g.lineWidth = 7; g.beginPath(); g.arc(ex + 70, ey + 26, 46, .35, 1.45); g.stroke(); }
      for (const fx of [.33, .83]) { g.fillStyle = 'rgba(255,255,255,.9)'; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(w * fx - 30 + k * 30, h * .36 - Math.abs(k - 1) * 14, 7, 20, (k - 1) * .5, 0, 7); g.fill(); } }
      TXT(g, '구름고래', w * .33, h * .66, 44, '#ffffff'); TXT(g, '구름고래', w * .83, h * .66, 44, '#ffffff');
    }
    if (o.fox) { for (const fx of [.12, .62]) { const x = w * fx, y = h * .45; g.fillStyle = '#fff3e0'; g.beginPath(); g.moveTo(x - 50, y - 20); g.lineTo(x, y + 50); g.lineTo(x + 50, y - 20); g.fill(); g.fillStyle = '#3e2723'; g.beginPath(); g.arc(x - 18, y - 4, 7, 0, 7); g.arc(x + 18, y - 4, 7, 0, 7); g.fill(); g.beginPath(); g.arc(x, y + 40, 8, 0, 7); g.fill(); g.fillStyle = '#bf360c'; g.beginPath(); g.moveTo(x - 50, y - 20); g.lineTo(x - 40, y - 70); g.lineTo(x - 18, y - 30); g.fill(); g.beginPath(); g.moveTo(x + 50, y - 20); g.lineTo(x + 40, y - 70); g.lineTo(x + 18, y - 30); g.fill(); } }
    g.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < G; i++) g.fillRect(i * w / G - 1, 0, 2, h);
  });
}
function envelope(c, tex, s = 1, seg = 36) {
  const { THREE, M } = c; const pts = new THREE.SplineCurve(ENV_PROF.map(([r, y]) => new THREE.Vector2(r * s, y * s))).getPoints(44);
  pts[pts.length - 1].x = 0; pts[0].x = Math.max(pts[0].x, .05);
  return new THREE.Mesh(new THREE.LatheGeometry(pts, seg), M(0xffffff, { r: .72, map: tex, side: THREE.DoubleSide }));
}
function wickerTex(c) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#7a4f26'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) { const o = ((x + y) / 16) % 2; g.fillStyle = o ? '#b98245' : '#a46f38'; g.fillRect(x + 1, y + 2, 14, 12); g.fillStyle = 'rgba(255,230,180,.18)'; g.fillRect(x + 2, y + 3, 12, 3); }
    for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(60,35,15,.55)'; g.fillRect(x, 0, 3, h); } }, [3, 1.4]);
}
/* 바구니 + 버너 틀 (바닥 가운데가 원점, 버너 틀 높이 fy) */
function basketRig(c, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const w = o.w || 1.4, d = o.d || 1.2, h = o.h || 1.1, fy = o.fy || 2.45;
  const wm = M(0xffffff, { r: .92, map: wickerTex(c) }); const rimM = M(0x4e2e17, { r: .7 }); const rodM = M(0x2b2b2b, { r: .6 });
  g.add(at(box(w, .06, d, M(0x5d3a1e, { r: .9 })), 0, .03, 0));
  for (const k of [-1, 1]) { g.add(at(box(w, h, .05, wm), 0, h / 2, k * d / 2)); g.add(at(box(.05, h, d, wm), k * w / 2, h / 2, 0)); }
  for (const k of [-1, 1]) { g.add(at(box(w + .1, .1, .12, rimM), 0, h + .02, k * d / 2)); g.add(at(box(.12, .1, d + .1, rimM), k * w / 2, h + .02, 0)); }
  if (o.part) { g.add(at(box(.04, h * .9, d - .1, wm), -w * .17, h * .45, 0)); g.add(at(box(.04, h * .9, d - .1, wm), w * .17, h * .45, 0)); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(rod(c, [sx * (w / 2 - .06), h, sz * (d / 2 - .06)], [sx * .42, fy, sz * .42], .03, M(0x6d5240, { r: .8 })));
  const fr = new THREE.Group(); fr.position.y = fy; g.add(fr);
  for (const k of [-1, 1]) { fr.add(at(box(.9, .05, .05, rodM), 0, 0, k * .42)); fr.add(at(box(.05, .05, .9, rodM), k * .42, 0, 0)); }
  const coilM = M(0x9e9e9e, { r: .35, m: .3 });
  const burners = [-.17, .17].map(x => { const b = new THREE.Group(); b.position.set(x, .08, 0); fr.add(b); const coil = new THREE.Mesh(new THREE.TorusGeometry(.14, .035, 8, 18), coilM); coil.rotation.x = Math.PI / 2; b.add(coil); const coil2 = coil.clone(); coil2.position.y = .07; b.add(coil2); b.add(at(cyl(.07, .09, .18, M(0x616161, { r: .4, m: .3 }), 12), 0, .03, 0)); return b; });
  const flM = new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false });
  const flM2 = new THREE.MeshBasicMaterial({ color: 0x5fa8ff, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false });
  const flames = burners.map(b => { const f = new THREE.Group(); f.position.y = .18; b.add(f); const c1 = new THREE.Mesh(new THREE.ConeGeometry(.13, 1.1, 10, 1, true), flM); c1.position.y = .55; f.add(c1); const c2 = new THREE.Mesh(new THREE.ConeGeometry(.07, .35, 8, 1, true), flM2); c2.position.y = .17; f.add(c2); f.visible = false; return f; });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) if (!o.noTanks) { const t = at(cyl(.13, .13, .72, M(0xcfd8dc, { r: .35, m: .2 }), 14), sx * (w / 2 - .2), .38, sz * (d / 2 - .2)); g.add(t); g.add(at(cyl(.05, .05, .06, M(0x37474f), 8), sx * (w / 2 - .2), .77, sz * (d / 2 - .2))); }
  const fL = new THREE.PointLight(0xff9a40, 0, 14, 1.4); fL.position.y = fy + .8; g.add(fL);
  return { g, fr, flames, fL, wm };
}
/* 작은 열기구(멀리 있는 것) */
function miniBalloon(c, tex, s, o = {}) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const e = envelope(c, tex, s, 20); e.position.y = s * 3.2; g.add(e); g.add(at(box(s * 1.3, s * 1.1, s * 1.3, M(0x8d5a2b, { r: .9 })), 0, s * .55, 0)); if (o.glow) { const l = sprite(c, glowTex(c, '255,170,80'), s * 5, .7); l.position.y = s * 3.4; g.add(l); g.userData.glow = l; } return g; }
/* ---------- 까치 (앞이 +z) ---------- */
function magpie(c, s = 1) {
  const { THREE, M, box, sph, at } = c; const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(s); g.add(inner);
  const bk = M(0x14161b, { r: .45 }), wt = M(0xf2f2f2, { r: .7 }), bl = M(0x23457e, { r: .35, m: .15 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(.12, 14, 10), bk); body.scale.set(1, .85, 1.55); inner.add(body);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(.1, 12, 8), wt); belly.scale.set(1.05, .8, 1.05); belly.position.set(0, -.035, .02); inner.add(belly);
  const head = new THREE.Group(); head.position.set(0, .08, .17); inner.add(head); head.add(sph(.072, bk, 12));
  const beak = new THREE.Mesh(new THREE.ConeGeometry(.022, .085, 6), bk); beak.rotation.x = Math.PI / 2; beak.position.set(0, -.005, .1); head.add(beak);
  for (const k of [-1, 1]) head.add(at(sph(.012, M(0x3a2a1a, { r: .3 }), 6), k * .048, .02, .045));
  const tail = new THREE.Group(); tail.position.set(0, .03, -.17); inner.add(tail); const tl = at(box(.06, .016, .36, bl), 0, 0, -.18); tail.add(tl); tail.rotation.x = -.18;
  const wings = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .1, .05, .02); inner.add(p); const wg = at(box(.24, .018, .17, bk), k * .12, 0, -.02); p.add(wg); p.add(at(box(.11, .02, .09, wt), k * .1, .002, .0)); const tip = at(box(.1, .016, .12, bl), k * .25, 0, -.04); p.add(tip); return p; });
  for (const k of [-1, 1]) inner.add(at(box(.012, .09, .012, M(0x222222)), k * .04, -.13, .03));
  return { g, wings, head, tail, inner };
}
/* ---------- 반원통(반달) 지붕 조각 — 축이 x축, 바닥 y=0 ---------- */
function arcShell(c, r, len, t0, tl, m, seg = 40) { const { THREE } = c; const geo = new THREE.CylinderGeometry(r, r, len, seg, 1, true, t0, tl); geo.rotateZ(-Math.PI / 2); return new THREE.Mesh(geo, m); }
function halfDisk(c, r, holes, m) { const { THREE } = c; const sh = new THREE.Shape(); sh.moveTo(r, 0); sh.absarc(0, 0, r, 0, Math.PI, false); sh.lineTo(r, 0);
  for (const [x0, y0, x1, y1] of holes) { const p = new THREE.Path(); p.moveTo(x0, y0); p.lineTo(x0, y1); p.lineTo(x1, y1); p.lineTo(x1, y0); p.lineTo(x0, y0); sh.holes.push(p); }
  return new THREE.Mesh(new THREE.ShapeGeometry(sh, 32), m); }
function corrTex(c, rep, base = [150, 156, 162]) { return c.ctex(64, 256, (g, w, h) => { for (let y = 0; y < h; y++) { const v = Math.sin(y / h * Math.PI * 16) * 26; g.fillStyle = `rgb(${shade(base, v)})`; g.fillRect(0, y, w, 1); } for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(90,70,50,.08)'; g.fillRect(rr() * w, rr() * h, 6, 14); } }, rep); }
/* 바람 자루 */
function windsock(c, len = 1.2) { const { THREE } = c; const tex = c.ctex(128, 32, (g, w, h) => { for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#ff5722'; g.fillRect(i * w / 5, 0, w / 5 + 1, h); } });
  const geo = new THREE.CylinderGeometry(.08, .22, len, 14, 6, true); geo.rotateZ(Math.PI / 2); geo.translate(-len / 2, 0, 0); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: .8 })); return m; }
/* ---------- 바깥 풍경 조각들 ---------- */
function bigMountain(c, r = 30, h = 45, seed = 3) {
  const { THREE, M } = c; const geo = new THREE.ConeGeometry(r, h, 40, 10); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = (y + h / 2) / h; const n = nz3(x * .15 + seed, y * .1, z * .15) * (1 - k * .6); p.setXYZ(i, x * (1 + n * .25), y + n * h * .06 * (1 - k), z * (1 + n * .25)); }
  geo.computeVertexNormals(); const tex = c.ctex(64, 256, (g, w, hh) => { const gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, '#d8d8d8'); gr.addColorStop(.12, '#8a8577'); gr.addColorStop(.35, '#5d6b45'); gr.addColorStop(1, '#4d6a3a'); g.fillStyle = gr; g.fillRect(0, 0, w, hh); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rr() < .5 ? '30,50,25' : '120,120,90'},.25)`; g.fillRect(rr() * w, rr() * hh, 3, 3); } });
  const m = new THREE.Mesh(geo, M(0xffffff, { r: .95, map: tex })); m.position.y = h / 2 - .5; const g = new THREE.Group(); g.add(m); return g;
}
function village(c, n, s = 1) {
  const { THREE, M } = c; const g = new THREE.Group(); const walls = [0xf5f0e6, 0xe8dcc8, 0xdfe6ea, 0xf3e5d0].map(x => M(x, { r: .9 })), roofs = [0xb23a2e, 0x3a5f8c, 0x4f7a3a, 0x8d5a3a].map(x => M(x, { r: .8 }));
  const winM = M(0xffe28a, { e: 0xffc860, ei: .6 });
  for (let i = 0; i < n; i++) { const hh = house(c, 3 + rr() * 2, 3 + rr() * 2, walls[i % 4], roofs[(i * 3) % 4], { winM }); hh.position.set((rr() - .5) * 46 * s, 0, (rr() - .5) * 22 * s); hh.rotation.y = (rr() - .5) * .6; hh.scale.setScalar(s); g.add(hh); }
  for (let i = 0; i < n * .8; i++) { const t = roundTree(c, 4 + rr() * 3, 1.6 + rr(), [0x557a3a, 0x6b8f45, 0x4a6a32][i % 3]); t.position.set((rr() - .5) * 54 * s, 0, (rr() - .5) * 30 * s); t.scale.setScalar(s); g.add(t); }
  return g;
}
function festival(c, n, s = 1, o = {}) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const bals = [];
  const pals = [['#e53935', '#fdd835'], ['#43a047', '#ffffff'], ['#8e24aa', '#ff9800'], ['#1e88e5', '#fdd835', '#e53935'], ['#ff7043', '#ffffff'], ['#00897b', '#ffeb3b'], ['#f06292', '#ffffff'], ['#5e35b1', '#4fc3f7']];
  const texs = pals.map((cols, i) => envTex(c, { cols, gores: 12, band: i % 2 ? '#ffffff' : null }));
  const field = new THREE.Mesh(new THREE.PlaneGeometry(60 * s, 34 * s), M(0x86a34e, { r: 1 })); field.rotation.x = -Math.PI / 2; field.position.y = .02; g.add(field);
  const stage = new THREE.Group(); stage.position.set(0, 0, -14 * s); g.add(stage); stage.add(at(box(8 * s, 1 * s, 4 * s, M(0x6d4c41)), 0, .5 * s, 0)); stage.add(at(box(8.4 * s, .3 * s, 4.4 * s, M(0xe53935)), 0, 4.6 * s, 0)); for (const k of [-1, 1]) stage.add(at(box(.3 * s, 4 * s, .3 * s, M(0x424242)), k * 4 * s, 2.6 * s, -1.8 * s));
  for (let i = 0; i < 6; i++) { const tent = new THREE.Mesh(new THREE.ConeGeometry(1.8 * s, 2.2 * s, 4), M([0xffffff, 0xffeb3b, 0x4fc3f7][i % 3], { r: .8 })); tent.position.set((-25 + i * 10) * s, 1.1 * s, -16 * s + (i % 2) * 3 * s); tent.rotation.y = Math.PI / 4; g.add(tent); }
  for (let i = 0; i < n; i++) { const b = miniBalloon(c, texs[i % texs.length], (.5 + rr() * .2) * s * (o.bs || 1), { glow: true }); const col2 = i % 5, row = Math.floor(i / 5); b.position.set((-22 + col2 * 11 + (rr() - .5) * 4) * s, 0, (-6 + row * 8 + (rr() - .5) * 3) * s); b.userData.base = b.position.clone(); b.userData.ph = rr() * 6; g.add(b); bals.push(b); }
  g.userData.bals = bals; return g;
}
/* 바람 관측탑 (바깥 모습, 높이 약 20 m) */
function towerModel(c) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const stM = M(0x9e9e9e, { r: .5, m: .3 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(rod(c, [sx * 4.4, 0, sz * 4.4], [sx * 2.2, 19.9, sz * 2.2], .14, stM, 6));
  for (let k = 0; k < 5; k++) { const y0 = k * 4, y1 = y0 + 4; const w0 = 4.4 - y0 * .11, w1 = 4.4 - y1 * .11; for (let s = 0; s < 4; s++) { const a0 = s * Math.PI / 2; const p = (a, w, y) => [Math.cos(a) * w - Math.sin(a) * w, y, Math.sin(a) * w + Math.cos(a) * w]; g.add(rod(c, p(a0, w0, y0), p(a0 + Math.PI / 2, w1, y1), .05, stM, 4)); } }
  g.add(at(cyl(2.45, 2.45, .9, M(0xe0e0e0, { r: .6 }), 24), 0, 20.45, 0)); g.add(at(cyl(2.45, 2.45, 1.55, M(0x9fc3e8, { t: true, r: .1, op: .45, e: 0x553311, ei: .5 }), 24), 0, 21.65, 0));
  const rf = new THREE.Mesh(new THREE.ConeGeometry(2.8, 1.1, 24), M(0xb23a2e, { r: .6 })); rf.position.y = 23.0; g.add(rf);
  const bal = new THREE.Mesh(new THREE.RingGeometry(2.45, 3.85, 32), M(0x616161, { r: .6, side: THREE.DoubleSide })); bal.rotation.x = -Math.PI / 2; bal.position.y = 19.98; g.add(bal);
  g.add(at(cyl(.06, .06, 6.4, M(0x424242), 6), 1.42, 22.2, -3.9));
  return g;
}
/* ================= 그림(SVG) ================= */
const SV = (vb, w, inner, bg = '#fffdf6') => `<svg viewBox="${vb}" width="${w}" style="max-width:100%;display:block;margin:6px auto;background:${bg};border-radius:10px">${inner}</svg>`;
const boardSVG = () => SV('0 0 520 330', 480, `<rect width="520" height="330" fill="#fbfbf7"/><rect x="4" y="4" width="512" height="322" fill="none" stroke="#9e9e9e" stroke-width="6"/>
  <text x="20" y="40" font-size="21" fill="#1565c0">오늘 새벽 할 일 (해돋이 6:12 ☀️)</text>
  ${['풍선 천 살펴보기', '가스통 연결', '지붕 열기', '탑 유리창 바람 표 확인', '이륙 순서표대로!'].map((t, i) => `<rect x="24" y="${58 + i * 30}" width="18" height="18" fill="none" stroke="#1565c0" stroke-width="2"/><text x="52" y="${73 + i * 30}" font-size="16" fill="#263238">${t}</text>`).join('')}
  <text x="282" y="70" font-size="17" fill="#c62828">‼ 없어진 것</text>
  <text x="282" y="98" font-size="15" fill="#c62828">· 열쇠 꾸러미 (지붕·가스·큰 문)</text>
  <text x="296" y="118" font-size="13" fill="#c62828">— 철사 고리에 꿰어 둠</text>
  <text x="282" y="144" font-size="15" fill="#c62828">· 철사 옷걸이 2개</text>
  <text x="282" y="168" font-size="15" fill="#c62828">· 빨간 털실 1뭉치</text>
  <text x="282" y="200" font-size="14" fill="#2e7d32">지갑·무전기·공구는 그대로!</text>
  <text x="34" y="250" font-size="20" fill="#e65100">범인은 붉은여우팀?! 🦊❓</text>
  <text x="34" y="284" font-size="14" fill="#616161">어젯밤 9시엔 열쇠가 걸이에 있었음. 환기창은 열어 둠. — 소라</text>`);
const logbookSVG = () => SV('0 0 520 300', 480, `<rect width="520" height="300" fill="#fff8e1"/><text x="260" y="34" font-size="20" text-anchor="middle" fill="#4e342e">구름고래 비행 기록장 · 조종사 한소라</text>
  <line x1="20" y1="48" x2="500" y2="48" stroke="#8d6e63"/>
  ${[['3월 2일', '바람골 → 은빛 호수', '23 km'], ['3월 9일', '바람골 → 솔숲 마을', '18 km'], ['3월 16일', '바람골 → 큰 들판', '31 km'], ['3월 22일', '바람골 연습 비행', '9 km']].map((r, i) => `<text x="30" y="${80 + i * 30}" font-size="16" fill="#5d4037">${r[0]}</text><text x="150" y="${80 + i * 30}" font-size="16" fill="#5d4037">${r[1]}</text><text x="470" y="${80 + i * 30}" font-size="16" fill="#5d4037" text-anchor="end">${r[2]}</text>`).join('')}
  <line x1="20" y1="200" x2="500" y2="200" stroke="#8d6e63"/>
  <text x="30" y="236" font-size="19" fill="#bf360c">지금까지 날아간 거리 : 이만 삼백칠 킬로미터</text>
  <text x="30" y="272" font-size="14" fill="#795548">(사물함 비밀번호는 이 거리를 숫자로! — 소라)</text>`);
const tearSVG = () => SV('0 0 420 250', 380, `<rect width="420" height="250" fill="#2b66b8"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${i * 70}" y="0" width="35" height="250" fill="#2a5ea9"/>`).join('')}
  <path d="M150 70 L280 70 L330 180 L100 180 Z" fill="#1a1d24" stroke="#f5f5f5" stroke-width="3" stroke-dasharray="6 4"/>
  <path d="M206 63 l8 7 l-8 7 M218 63 l8 7 l-8 7" stroke="#ffeb3b" stroke-width="3" fill="none"/><path d="M206 173 l8 7 l-8 7 M218 173 l8 7 l-8 7" stroke="#ffeb3b" stroke-width="3" fill="none"/>
  <text x="210" y="228" font-size="15" text-anchor="middle" fill="#fff">노란 ＞＞ 표시 = 서로 평행한 변</text>`);
const jacketSVG = () => SV('0 0 500 260', 460, `<rect width="500" height="260" fill="#efe9df"/><rect x="20" y="20" width="180" height="220" rx="16" fill="#d84315"/><path d="M110 20 L110 240" stroke="#bf360c" stroke-width="4"/>
  <rect x="34" y="60" width="64" height="26" fill="#fff"/><text x="66" y="79" font-size="13" text-anchor="middle" fill="#333">4학년 준호</text><circle cx="152" cy="74" r="17" fill="#ff7043"/><text x="152" y="80" font-size="17" text-anchor="middle">🦊</text>
  <text x="110" y="150" font-size="15" text-anchor="middle" fill="#ffccbc">붉은여우팀</text>
  <g transform="rotate(2 355 130)"><rect x="230" y="30" width="250" height="200" fill="#fffde7"/><text x="245" y="62" font-size="15" fill="#37474f">3/27 저녁 6:10</text><text x="245" y="92" font-size="15" fill="#37474f">공방 창문으로</text>
  <ellipse cx="290" cy="118" rx="40" ry="18" fill="#8d6e63" opacity=".8"/><text x="338" y="124" font-size="15" fill="#37474f">두 마리!</text><text x="245" y="154" font-size="15" fill="#37474f">반짝이는 고리를 물고</text>
  <text x="245" y="184" font-size="15" fill="#c62828">→ 탑 쪽으로 ★</text><text x="245" y="214" font-size="14" fill="#37474f">내일 새벽에 꼭 확인!</text></g>`, '#efe9df');
const printsSVG = () => { let s = '<rect width="480" height="220" fill="#5b5b5e"/><ellipse cx="240" cy="110" rx="220" ry="88" fill="#d9d6cf" opacity=".55"/>';
  for (let i = 0; i < 4; i++) { const x = 400 - i * 92, y = 118 + (i % 2 ? -22 : 22); s += `<ellipse cx="${x}" cy="${y}" rx="26" ry="11" fill="#4a4a4d" opacity=".8"/><ellipse cx="${x - 36}" cy="${y}" rx="11" ry="9" fill="#4a4a4d" opacity=".8"/>`; }
  for (const [x, y, a] of [[120, 60, 20], [165, 80, -10], [205, 56, 15], [300, 172, -30], [342, 150, 10], [86, 160, 40], [250, 98, 5]]) s += `<g transform="translate(${x} ${y}) rotate(${a})" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round" fill="none"><path d="M0 0 L0 -16 M0 0 L-10 -12 M0 0 L10 -12 M0 0 L0 9"/></g>`;
  s += '<text x="20" y="208" font-size="14" fill="#fff">◀ 뒷문(탑 계단) 쪽</text>'; return SV('0 0 480 220', 440, s, '#5b5b5e'); };
const posterSVG1 = () => SV('0 0 300 400', 240, `<rect width="300" height="400" fill="#fff3e0"/><rect width="300" height="160" fill="#ffb74d"/><circle cx="150" cy="160" r="58" fill="#ffe082"/>
  ${[[60, 92, '#e53935'], [150, 64, '#2b66b8'], [240, 88, '#43a047']].map(([x, y, cc]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="32" fill="${cc}"/><rect x="${x - 7}" y="${y + 36}" width="14" height="12" fill="#6d4c41"/>`).join('')}
  <text x="150" y="206" font-size="21" text-anchor="middle" fill="#bf360c">제7회 바람골</text><text x="150" y="238" font-size="24" text-anchor="middle" fill="#bf360c">봄 열기구 축제</text>
  <text x="150" y="276" font-size="16" text-anchor="middle" fill="#4e342e">3월 28일 해돋이 6시 12분</text><text x="150" y="303" font-size="15" text-anchor="middle" fill="#4e342e">열기구 50개가 함께 떠올라요!</text>
  <text x="150" y="338" font-size="14" text-anchor="middle" fill="#1565c0">첫 비행 · 구름고래 (조종사 한소라)</text><text x="150" y="366" font-size="13" text-anchor="middle" fill="#6d4c41">해돋이 착륙장 · 축제장 남쪽 큰 논</text>`);
const ORDER_CARDS = [
  { k: 'check', e: '🔍', n: '먼저, 풍선 천에 찢어진 곳이 없는지 살펴요.' },
  { k: 'fan', e: '🌀', n: '그다음, 송풍기로 찬 바람을 넣어 풍선을 부풀려요.' },
  { k: 'flag', e: '🚩', n: '어제는 축제 깃발을 달았어요.' },
  { k: 'burn', e: '🔥', n: '그러고 나서, 버너로 풍선 속 공기를 데워 세워요.' },
  { k: 'board', e: '🧺', n: '마지막으로, 모두 바구니에 타고 줄을 풀어요.' },
];
/* ================= 방 1: 바람골 열기구 공방 (반달 지붕) ================= */
const HL = 14, HR = 11, SLOT = .56, ES = .8;
const MOUTH0 = [1.75, .3], MOUTH1 = [4.0, 2.95], BK0 = [4.5, .7], BK1 = [4.0, 0];
const room1 = {
  id: 'hangar', name: '바람골 열기구 공방',
  bounds: { type: 'rect', hw: 14.0, hd: 10.3 },
  start: { x: 1.4, z: 5.6, yaw: -1.75 },
  backStart: { x: -12.3, z: -5.0, yaw: -Math.PI / 2 },
  bg: 0x1a2030, exposure: 1.3, models: [], decoys: ['trophy'],
  sparkY: { radio: 1.25, board: 2.4, poster: 2.6, logbook: 1.2, locker: 2.25, sew: 1.25, cabinet: 1.75, env: 1.2, jacket: 1.35, badge: .45, window: 3.9, hook: 2.2, prints: .5, thermos: 1.35, tower: 2.6, bigdoor: 3.0, gas: 1.9, roofbox: 2.2, panel: 1.75, fan: 2.0, basket: 1.7 },
  intro: '치직— 무전기에서 이모 목소리가 들려요. “해 뜨기 전까지 한 시간이야! 책상 위 무전기를 눌러 봐!”',
  hints: [
    '칠판과 책상 위 무전기를 먼저 확인해요. 띄우려면 ① 찢어진 풍선 천 고치기 ② 사라진 열쇠 꾸러미 찾기(가스·지붕) ③ 탑 유리창 바람 표 확인 ④ 이륙 순서표가 필요해요. 이모 사물함 번호는 책상 위 비행 기록장에 있어요.',
    '‘이만 삼백칠’을 숫자로 써요(만의 자리부터 다섯 자리). 찢어진 구멍은 위아래 한 쌍의 변만 평행한 사각형이에요. 🔦 손전등으로 뒷문 앞 바닥을 비추면 발자국이 보여요. 발자국은 탑 계단 쪽으로!',
    '사물함 20307 → 🔦 손전등. 천 조각 서랍장에 ‘사다리꼴’ → 천 조각 + 재봉대 서랍의 수선 테이프 = 수선 조각 → 풍선 천에 붙여요. 탑에서 찾은 열쇠 꾸러미로 가스 보관함과 지붕 열림 장치를 열고, 이륙 순서표는 먼저 → 그다음 → 그러고 나서 → 마지막으로!',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 19;
    const P = scene; const W = new THREE.Group(); P.add(W);
    const sky = skySphere(c, skyDawn(c, .36), 56); P.add(sky);
    /* 바닥 */
    const floorT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#8f8c86'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rr() < .5 ? '60,58,55' : '196,190,180'},.18)`; g.fillRect(rr() * w, rr() * h, 2, 2); }
      g.fillStyle = 'rgba(50,50,50,.45)'; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h); for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(70,60,50,.1)'; g.beginPath(); g.ellipse(rr() * w, rr() * h, 20 + rr() * 30, 10 + rr() * 20, rr() * 3, 0, 7); g.fill(); } }, [7, 5.5]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HL * 2, HR * 2), M(0xffffff, { r: .88, map: floorT })); fl.rotation.x = -Math.PI / 2; W.add(fl);
    const yel = M(0xf9a825, { r: .7 }); for (const z of [-4.7, 4.7]) W.add(at(box(HL * 2 - 2, .012, .1, yel), 0, .006, z));
    /* 반달 지붕 + 갈라지는 지붕 두 쪽 */
    const shellM = M(0xffffff, { r: .62, m: .08, map: corrTex(c, [7, 12], [176, 180, 184]), side: THREE.DoubleSide });
    W.add(arcShell(c, HR, HL * 2, Math.PI, Math.PI / 2 - SLOT, shellM)); W.add(arcShell(c, HR, HL * 2, 1.5 * Math.PI + SLOT, Math.PI / 2 - SLOT, shellM));
    const roofM = M(0xffffff, { r: .55, m: .1, map: corrTex(c, [2, 12], [150, 160, 172]), side: THREE.DoubleSide });
    const panA = new THREE.Group(), panB = new THREE.Group(); W.add(panA, panB);
    panA.add(arcShell(c, HR + .1, HL * 2 - .1, 1.5 * Math.PI - SLOT - .04, SLOT + .04, roofM, 16)); panB.add(arcShell(c, HR + .1, HL * 2 - .1, 1.5 * Math.PI, SLOT + .04, roofM, 16));
    const ribM = M(0x7a848e, { r: .5, m: .2 });
    for (let x = -HL + 1.4; x <= HL - 1.3; x += 2.8) for (const ry of [Math.PI / 2, -Math.PI / 2]) { const t = new THREE.Mesh(new THREE.TorusGeometry(HR - .1, .07, 5, 30, Math.PI / 2 - SLOT), ribM); t.rotation.y = ry; t.position.x = x; W.add(t); }
    for (const s of [-1, 1]) { const a0 = SLOT; W.add(at(box(HL * 2, .18, .18, M(0x546e7a, { r: .5 })), 0, HR * Math.cos(a0) - .1, s * HR * Math.sin(a0))); }
    /* 끝벽 (동쪽 큰 문, 서쪽 뒷문·환기창) */
    const endT = ctex(256, 64, (g, w, h) => { for (let x = 0; x < w; x++) { const v = 160 + Math.sin(x / w * Math.PI * 16) * 24; g.fillStyle = `rgb(${v | 0},${v + 4 | 0},${v + 8 | 0})`; g.fillRect(x, 0, 1, h); } }, [.35, .35]);
    const endM = M(0xffffff, { r: .62, m: .08, map: endT, side: THREE.DoubleSide });
    const eW = halfDisk(c, HR, [[-3.25, 0, 3.25, 6.7], [6.0, 3.4, 7.6, 4.8], [-7.6, 3.4, -6.0, 4.8]], endM); eW.rotation.y = -Math.PI / 2; eW.position.x = HL; W.add(eW);
    const wW = halfDisk(c, HR, [[4.4, 0, 5.6, 2.3], [-4.4, 4.3, -3.4, 5.1], [6.6, 3.2, 7.8, 4.4], [-7.8, 3.2, -6.6, 4.4]], endM); wW.rotation.y = Math.PI / 2; wW.position.x = -HL; W.add(wW);
    const glassM = M(0x9fb6d8, { t: true, r: .1, op: .35, e: 0x1a2a48, ei: .4 });
    for (const [x, z, w, h, y] of [[HL - .02, 6.8, 1.6, 1.4, 4.1], [HL - .02, -6.8, 1.6, 1.4, 4.1], [-HL + .02, -7.2, 1.2, 1.2, 3.8], [-HL + .02, 7.2, 1.2, 1.2, 3.8]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glassM); p.position.set(x, y, z); p.rotation.y = x > 0 ? -Math.PI / 2 : Math.PI / 2; W.add(p); W.add(at(box(.1, .08, w + .12, M(0x455a64)), x, y - h / 2, z)); W.add(at(box(.1, .06, .06, M(0x455a64)), x, y, z)); }
    /* 큰 문 (잠김) */
    const bigG = new THREE.Group(); bigG.position.set(HL - .1, 0, 0); W.add(bigG);
    const doorT = corrTex(c, [3, 2], [112, 128, 142]);
    for (const k of [-1, 1]) { const d = at(box(.12, 6.7, 3.25, M(0xffffff, { r: .55, m: .1, map: doorT })), 0, 3.35, k * 1.63); bigG.add(d); bigG.add(at(box(.16, .1, 3.25, M(0x37474f)), 0, .05, k * 1.63)); bigG.add(at(box(.18, .5, .08, M(0x9e9e9e, { r: .3, m: .5 })), -.06, 1.4, k * .25)); }
    const logo = label(c, 4.4, 1.3, '구름고래 열기구 공방', '#2b66b8', '#ffffff', 40); logo.position.set(-.08, 4.6, 0); logo.rotation.y = -Math.PI / 2; bigG.add(logo);
    const chain = new THREE.Mesh(new THREE.TorusGeometry(.14, .025, 6, 14), M(0xbdbdbd, { r: .3, m: .5 })); chain.position.set(-.14, 1.4, 0); chain.rotation.y = Math.PI / 2; bigG.add(chain); bigG.add(at(box(.08, .2, .16, M(0xf9a825, { r: .3, m: .4 })), -.16, 1.22, 0));
    hit(c, bigG, .4, 5, 6, -.2, 2.5, 0); obj('bigdoor', bigG, [12.3, 0], '큰 문', 2.4);
    /* 서쪽: 뒷문(탑 계단) */
    const twG = new THREE.Group(); twG.position.set(-HL, 0, -5.0); W.add(twG);
    const dP = new THREE.Group(); dP.position.set(.05, 0, -.6); twG.add(dP); dP.add(at(box(.06, 2.25, 1.18, M(0x2e7d5b, { r: .6 })), 0, 1.13, .59)); dP.rotation.y = -1.25; dP.add(at(sph(.04, M(0xffd54f, { r: .3, m: .5 }), 8), .06, 1.05, 1.05));
    const stair = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.4, 2.0), [M(0x4a3f35, { side: THREE.BackSide }), M(0x4a3f35, { side: THREE.BackSide }), M(0x3a332c, { side: THREE.BackSide }), M(0x5a5048, { side: THREE.BackSide }), M(0x4a3f35, { side: THREE.BackSide }), M(0x4a3f35, { side: THREE.BackSide })]);
    stair.position.set(-1.3, 1.7, 0); twG.add(stair);
    for (let i = 0; i < 9; i++) twG.add(at(box(.9, .06, .5, M(0x8d8d8d, { r: .5, m: .3 })), -.7 - i * .2, .2 + i * .3, -.6 + (i > 4 ? 1.0 : 0)));
    const stL = new THREE.PointLight(0xffd8a0, 3, 6, 1.3); stL.position.set(-1.2, 2.6, 0); twG.add(stL);
    const tsign = label(c, 1.3, .36, '관측탑 계단 ↑', '#1b5e20', '#ffffff', 26); tsign.position.set(.04, 2.6, 0); tsign.rotation.y = Math.PI / 2; twG.add(tsign);
    hit(c, twG, .3, 2.3, 1.2, .1, 1.15, 0); obj('tower', twG, [-12.4, -5.0], '뒷문(관측탑 계단)', 2.0);
    /* 환기창 + 열쇠걸이 + 사다리 + 배지 */
    const winG = new THREE.Group(); winG.position.set(-HL + .02, 4.7, 3.9); W.add(winG);
    const flap = new THREE.Group(); flap.position.set(0, .4, 0); winG.add(flap); const fp = at(box(.04, .8, 1.0, glassM), .02, -.4, 0); flap.add(fp); flap.rotation.z = -.55;
    winG.add(at(box(.1, .06, 1.1, M(0x455a64)), 0, -.42, 0));
    for (let i = 0; i < 6; i++) { const tw = rod(c, [.05, -.4, -.4 + i * .16], [.25 + rr() * .2, -.36 + rr() * .1, -.45 + i * .16 + (rr() - .5) * .2], .012, M(0x6d4c41, { r: .9 }), 5); winG.add(tw); }
    hit(c, winG, .4, 1.0, 1.2, .2, 0, 0); obj('window', winG, [-12.5, 3.7], '높은 환기창', 2.4);
    const hkG = new THREE.Group(); hkG.position.set(-HL + .06, 1.55, 2.3); W.add(hkG);
    const hb = label(c, .9, .5, '지붕 · 가스 · 큰 문', '#8d6e63', '#fff8e1', 20); hb.rotation.y = Math.PI / 2; hkG.add(hb);
    for (const z of [-.28, 0, .28]) { const hk = new THREE.Mesh(new THREE.TorusGeometry(.04, .01, 6, 10, Math.PI), M(0xbdbdbd, { r: .3, m: .5 })); hk.position.set(.05, -.2, z); hk.rotation.y = Math.PI / 2; hkG.add(hk); }
    obj('hook', hkG, [-12.5, 2.2], '빈 열쇠걸이', 1.9);
    const lad = new THREE.Group(); lad.position.set(-13.3, 0, 3.9); W.add(lad); for (const k of [-1, 1]) { const rl = at(box(.06, 4.2, .06, M(0xb0bec5, { r: .4, m: .3 })), 0, 2.05, k * .22); lad.add(rl); } for (let i = 0; i < 12; i++) lad.add(at(box(.05, .04, .44, M(0x90a4ae)), 0, .3 + i * .33, 0)); lad.rotation.z = -.13;
    const bdG = new THREE.Group(); bdG.position.set(-12.75, .02, 4.75); W.add(bdG);
    const bdg = new THREE.Mesh(new THREE.CircleGeometry(.09, 18), new THREE.MeshBasicMaterial({ map: ctex(64, 64, (g, w, h) => { g.fillStyle = '#ff7043'; g.beginPath(); g.arc(32, 32, 31, 0, 7); g.fill(); g.font = '36px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🦊', 32, 35); }) })); bdg.rotation.x = -Math.PI / 2; bdG.add(bdg);
    hit(c, bdG, .4, .1, .4, 0, .05, 0); obj('badge', bdG, [-12.0, 5.4], '바닥에 떨어진 배지', 1.6);
    /* 발자국 (뒷문 앞, 분필 가루) */
    const prG = new THREE.Group(); prG.position.set(-11.4, .012, -3.3); W.add(prG);
    const prT = ctex(256, 160, (g, w, h) => { g.clearRect(0, 0, w, h); const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(225,222,214,.55)'); gr.addColorStop(1, 'rgba(225,222,214,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) { const x = 210 - i * 52, y = 80 + (i % 2 ? -14 : 14); g.fillStyle = 'rgba(70,70,74,.7)'; g.beginPath(); g.ellipse(x, y, 15, 6, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x - 20, y, 6, 5, 0, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(40,40,40,.75)'; g.lineWidth = 2; for (const [x, y] of [[70, 40], [96, 56], [124, 38], [170, 120], [194, 104]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 9); g.moveTo(x, y); g.lineTo(x - 6, y - 7); g.moveTo(x, y); g.lineTo(x + 6, y - 7); g.moveTo(x, y); g.lineTo(x, y + 5); g.stroke(); } });
    const pr = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), new THREE.MeshStandardMaterial({ map: prT, transparent: true, depthWrite: false, roughness: 1 })); pr.rotation.x = -Math.PI / 2; prG.add(pr);
    const sack = at(sph(.22, M(0xeeeeee, { r: .95 }), 10), .9, .15, -.6); sack.scale.set(1, .7, 1.3); prG.add(sack);
    hit(c, prG, 1.6, .1, 1.2, 0, .05, 0); obj('prints', prG, [-10.6, -2.4], '뒷문 앞 바닥', 1.9);
    /* 축제 포스터 (서쪽 벽) */
    const poG = new THREE.Group(); poG.position.set(-HL + .05, 1.9, -8.0); W.add(poG);
    const po = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.2), new THREE.MeshBasicMaterial({ map: ctex(300, 400, (g, w, h) => { g.fillStyle = '#fff3e0'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffb74d'; g.fillRect(0, 0, w, 160); g.fillStyle = '#ffe082'; g.beginPath(); g.arc(150, 160, 58, 0, 7); g.fill();
      [[60, 92, '#e53935'], [150, 64, '#2b66b8'], [240, 88, '#43a047']].forEach(([x, y, cc]) => { g.fillStyle = cc; g.beginPath(); g.ellipse(x, y, 26, 32, 0, 0, 7); g.fill(); g.fillStyle = '#6d4c41'; g.fillRect(x - 7, y + 36, 14, 12); });
      TXT(g, '제7회 바람골', 150, 210, 26, '#bf360c'); TXT(g, '봄 열기구 축제', 150, 246, 30, '#bf360c'); TXT(g, '3월 28일 해돋이 6:12', 150, 290, 20, '#4e342e'); TXT(g, '첫 비행 · 구름고래', 150, 330, 20, '#1565c0'); }) }));
    po.rotation.y = Math.PI / 2; poG.add(po); obj('poster', poG, [-12.6, -8.0], '축제 포스터', 1.9);
    /* 작업대 (북서) + 보온병 */
    const wbM = M(0x8d6e63, { r: .8, map: plankTex(c, [1, 1], [150, 110, 76]) }), legM = M(0x455a64, { r: .5, m: .3 });
    const wb = new THREE.Group(); wb.position.set(-6.0, 0, -8.7); W.add(wb);
    wb.add(at(box(3.6, .08, .9, wbM), 0, .9, 0)); for (const sx of [-1.7, 1.7]) for (const sz of [-.38, .38]) wb.add(at(box(.07, .9, .07, legM), sx, .45, sz)); wb.add(at(box(3.4, .05, .7, legM), 0, .25, 0));
    const peg = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.3), M(0xffffff, { r: .9, map: ctex(256, 96, (g, w, h) => { g.fillStyle = '#c8a97e'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(80,60,40,.5)'; for (let x = 6; x < w; x += 10) for (let y = 6; y < h; y += 10) g.fillRect(x, y, 2, 2);
      g.fillStyle = '#37474f'; [[30, 20, 8, 50], [60, 14, 30, 8], [110, 20, 6, 56], [150, 30, 40, 10], [210, 18, 10, 46], [236, 24, 14, 30]].forEach(([x, y, a, b]) => g.fillRect(x, y, a, b)); }) }));
    peg.position.set(0, 1.75, -.48); wb.add(peg); wb.add(at(box(3.5, .06, .06, legM), 0, 2.42, -.48)); wb.add(at(box(.06, 1.5, .06, legM), -1.72, 1.7, -.5)); wb.add(at(box(.06, 1.5, .06, legM), 1.72, 1.7, -.5));
    const vise = new THREE.Group(); vise.position.set(-1.3, .94, .2); wb.add(vise); vise.add(at(box(.3, .16, .14, M(0x1565c0, { r: .5 })), 0, .08, 0)); vise.add(at(box(.04, .04, .3, M(0x9e9e9e, { m: .4 })), 0, .1, .2));
    for (let i = 0; i < 3; i++) { const coil = new THREE.Mesh(new THREE.TorusGeometry(.12, .03, 6, 14), M(0x9e9e9e, { r: .35, m: .3 })); coil.rotation.x = Math.PI / 2; coil.position.set(-.5 + i * .3, .96, -.1); wb.add(coil); }
    wb.add(at(box(.5, .22, .3, M(0xc62828, { r: .5 })), .4, 1.05, -.15));
    for (const x of [1.1, 1.35]) { const mug = at(cyl(.05, .045, .1, M(x > 1.2 ? 0xfafafa : 0xffb300, { r: .5 }), 10), x, .99, .2); wb.add(mug); }
    const thG = new THREE.Group(); thG.position.set(-5.2, .94, -8.5); W.add(thG);
    const thM = M(0xc62828, { r: .4, m: .1 }); thG.add(at(cyl(.07, .07, .32, thM, 14), 0, .16, 0)); thG.add(at(cyl(.06, .07, .08, M(0x9e9e9e, { r: .3, m: .5 }), 14), 0, .36, 0));
    const steam = sprite(c, glowTex(c, '240,240,240'), .35, .2, false); steam.position.y = .55; thG.add(steam);
    obj('thermos', thG, [-5.2, -7.4], '이모의 보온병', 1.8);
    col(-7.2, -8.8, .65); col(-5.4, -8.8, .65); col(-4.6, -8.8, .55);
    const wbL = new THREE.PointLight(0xffd9a0, 4, 9, 1.3); wbL.position.set(-6, 2.6, -8.2); W.add(wbL);
    /* 칠판 (바퀴 달린) */
    const bdG2 = new THREE.Group(); bdG2.position.set(-1.0, 0, -7.9); W.add(bdG2);
    const bt = ctex(512, 320, (g, w, h) => { g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, w, h); TXT(g, '오늘 새벽 할 일 ☀ 6:12', 150, 34, 24, '#1565c0', 'center'); ['□ 풍선 천 살펴보기', '□ 가스통 연결', '□ 지붕 열기', '□ 탑 바람 표', '□ 이륙 순서표'].forEach((t, i) => TXT(g, t, 140, 76 + i * 34, 21, '#263238'));
      TXT(g, '‼ 없어진 것', 390, 70, 24, '#c62828'); TXT(g, '열쇠 꾸러미', 390, 110, 21, '#c62828'); TXT(g, '철사 옷걸이 2', 390, 142, 21, '#c62828'); TXT(g, '빨간 털실', 390, 174, 21, '#c62828'); TXT(g, '범인은 붉은여우팀?!', 360, 270, 26, '#e65100'); });
    bdG2.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.35), new THREE.MeshBasicMaterial({ map: bt })), 0, 1.55, .04)); bdG2.add(at(box(2.3, 1.45, .05, M(0x9e9e9e, { r: .4, m: .3 })), 0, 1.55, 0));
    for (const k of [-1, 1]) { bdG2.add(at(box(.05, .9, .05, legM), k * 1.0, .45, 0)); bdG2.add(at(box(.05, .05, .6, legM), k * 1.0, .06, 0)); }
    obj('board', bdG2, [-1.0, -6.4], '작업 칠판', 2.0); col(-1.0, -7.9, .5);
    /* 추적 트럭 */
    const tr = new THREE.Group(); tr.position.set(4.8, 0, -7.4); W.add(tr);
    const trM = M(0xfafafa, { r: .45, m: .1 }), trB = M(0x2b66b8, { r: .5 });
    tr.add(at(box(4.6, .5, 1.9, M(0x37474f, { r: .6 })), 0, .55, 0)); tr.add(at(box(1.7, 1.05, 1.85, trM), 1.35, 1.3, 0)); tr.add(at(box(1.1, .55, 1.8, M(0x263238, { t: true, r: .1, op: .8 })), 1.45, 1.55, 0));
    tr.add(at(box(2.7, .55, .08, trB), -.9, 1.06, .9)); tr.add(at(box(2.7, .55, .08, trB), -.9, 1.06, -.9)); tr.add(at(box(.08, .55, 1.8, trB), -2.25, 1.06, 0)); tr.add(at(box(2.7, .05, 1.8, M(0x455a64)), -.9, .82, 0));
    for (const sx of [-1.5, 1.4]) for (const sz of [-.95, .95]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .28, 16), M(0x212121, { r: .8 })); wh.rotation.x = Math.PI / 2; wh.position.set(sx, .38, sz); tr.add(wh); }
    const trl = label(c, 1.6, .32, '구름고래 추적차', '#2b66b8', '#ffffff', 26); trl.position.set(1.35, 1.35, .93); tr.add(trl);
    for (const sz of [-.6, .6]) tr.add(at(sph(.1, M(0xfff8e1, { e: 0xfff3c0, ei: .4 }), 10), 2.25, .9, sz));
    for (const x of [-1.4, -.5]) tr.add(at(box(.7, .45, .6, M(0x8d6e63, { r: .9 })), x, 1.08, -.3));
    col(3.0, -7.4, 1.0); col(4.8, -7.4, 1.0); col(6.5, -7.4, .9);
    /* 송풍기 */
    const fan = new THREE.Group(); fan.position.set(7.2, 0, 0); W.add(fan);
    const fanM = M(0xf9a825, { r: .5 }); const shroud = new THREE.Mesh(new THREE.TorusGeometry(.85, .09, 8, 28), fanM); shroud.rotation.y = Math.PI / 2; shroud.position.y = 1.0; fan.add(shroud);
    const sh2 = new THREE.Mesh(new THREE.CylinderGeometry(.86, .86, .5, 28, 1, true), M(0xf9a825, { r: .5, side: THREE.DoubleSide })); sh2.rotation.z = Math.PI / 2; sh2.position.set(.2, 1.0, 0); fan.add(sh2);
    const blades = new THREE.Group(); blades.position.set(0, 1.0, 0); fan.add(blades); for (let i = 0; i < 6; i++) { const b = at(box(.04, .72, .2, M(0x37474f, { r: .5 })), 0, .38, 0); const bg = new THREE.Group(); bg.rotation.x = i * Math.PI / 3; bg.add(b); b.rotation.y = .4; blades.add(bg); }
    blades.add(at(sph(.13, M(0x263238), 10), 0, 0, 0)); fan.add(at(box(.6, .5, .5, M(0x424242, { r: .5 })), .7, 1.0, 0)); fan.add(at(box(1.4, .1, 1.2, M(0x263238)), .3, .05, 0));
    for (const k of [-1, 1]) fan.add(rod(c, [.2, .1, k * .5], [.1, .9, k * .7], .03, M(0x263238)));
    hit(c, fan, .8, 1.8, 1.8, .2, 1.0, 0); obj('fan', fan, [7.2, 1.6], '송풍기', 1.9); col(7.4, 0, .8);
    /* 이륙 순서표 받침대 */
    const pn = new THREE.Group(); pn.position.set(7.8, 0, -3.4); W.add(pn);
    pn.add(at(box(.12, 1.1, .12, legM), 0, .55, 0)); const pb = new THREE.Mesh(new THREE.PlaneGeometry(.9, .6), new THREE.MeshBasicMaterial({ map: ctex(300, 200, (g, w, h) => { g.fillStyle = '#263238'; g.fillRect(0, 0, w, h); TXT(g, '이륙 순서표', w / 2, 34, 28, '#ffeb3b'); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(20, 60 + i * 34, w - 40, 26); TXT(g, `${i + 1}. ?`, 46, 74 + i * 34, 18, '#cfd8dc'); } }) }));
    pb.position.set(0, 1.25, .08); pb.rotation.x = -.5; pn.add(pb); pn.add(at(box(.95, .65, .04, M(0x37474f)), 0, 1.25, .05)); pn.children[pn.children.length - 1].rotation.x = -.5;
    const sw = new THREE.Group(); sw.position.set(.0, 1.0, .25); pn.add(sw); for (const [x, cc] of [[-.25, 0x43a047], [0, 0xf9a825], [.25, 0xe53935]]) sw.add(at(cyl(.05, .05, .05, M(cc, { r: .4, e: cc, ei: .2 }), 12), x, 0, 0));
    for (let i = 0; i < 5; i++) { const cd = at(box(.2, .005, .14, M(0xfffde7, { r: .9 })), (rr() - .5) * 1.2, .005, .5 + rr() * .6); cd.rotation.y = rr() * 3; pn.add(cd); }
    obj('panel', pn, [6.7, -2.5], '이륙 순서표', 1.9); col(7.8, -3.4, .45);
    /* 가스 보관함 */
    const gsG = new THREE.Group(); gsG.position.set(11.8, 0, -6.8); W.add(gsG);
    const meshT = ctex(64, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(200,210,215,1)'; g.lineWidth = 3; for (let i = 0; i <= w; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [6, 6]);
    const meshM = M(0xffffff, { t: true, r: .4, m: .3, map: meshT, op: .99, side: THREE.DoubleSide });
    for (const [x, z, ry, w] of [[0, -.65, 0, 2.0], [-1.0, 0, Math.PI / 2, 1.3], [1.0, 0, Math.PI / 2, 1.3]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.8), meshM); p.position.set(x, .9, z); p.rotation.y = ry; gsG.add(p); }
    gsG.add(at(box(2.05, .05, 1.35, M(0x455a64)), 0, 1.82, 0)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) gsG.add(at(box(.05, 1.85, .05, M(0x455a64)), sx * 1.0, .92, sz * .65));
    const cgD = new THREE.Group(); cgD.position.set(-1.0, 0, .65); gsG.add(cgD); const cgp = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.8), meshM); cgp.position.set(1.0, .9, 0); cgD.add(cgp); cgD.add(at(box(.05, 1.8, .05, M(0x455a64)), 2.0, .9, 0));
    const lock = at(box(.1, .14, .05, M(0xf9a825, { r: .3, m: .4 })), 1.9, 1.0, .04); cgD.add(lock);
    for (let i = 0; i < 5; i++) { const t = at(cyl(.18, .18, 1.25, M(0xd9dde0, { r: .35, m: .15 }), 16), -.7 + i * .35, .63, -.15 + (i % 2) * .2); gsG.add(t); gsG.add(at(cyl(.06, .06, .1, M(0x37474f), 8), -.7 + i * .35, 1.3, -.15 + (i % 2) * .2)); }
    const gl = label(c, 1.2, .3, '가스 보관함 · 불조심', '#c62828', '#ffffff', 24); gl.position.set(0, 2.05, .66); gsG.add(gl);
    obj('gas', gsG, [10.5, -5.6], '가스 보관함', 1.9); col(11.8, -6.8, 1.05);
    const hose = new THREE.Group(); W.add(hose); hose.visible = false; { const pts = [[10.9, .1, -6.0], [8.6, .05, -3.8], [6.2, .05, -1.6], [4.4, .3, -.4]].map(p => new THREE.Vector3(...p)); const cv = new THREE.CatmullRomCurve3(pts); hose.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 40, .035, 6), M(0x212121, { r: .6 }))); }
    /* 지붕 열림 장치 (동쪽 벽) */
    const rbG = new THREE.Group(); rbG.position.set(HL - .15, 0, 5.0); W.add(rbG);
    rbG.add(at(box(.22, .9, .7, M(0x78909c, { r: .5, m: .2 })), 0, 1.45, 0)); const rl = label(c, .7, .2, '지붕 열림 장치', '#263238', '#ffeb3b', 22); rl.position.set(-.12, 2.05, 0); rl.rotation.y = -Math.PI / 2; rbG.add(rl);
    const lampR = at(sph(.06, M(0xe53935, { e: 0xe53935, ei: .8 }), 10), -.12, 1.75, -.18), lampG = at(sph(.06, M(0x1b5e20, { e: 0x43a047, ei: .0 }), 10), -.12, 1.75, .18); rbG.add(lampR, lampG);
    rbG.add(at(cyl(.07, .07, .06, M(0x9e9e9e, { r: .3, m: .5 }), 12), -.13, 1.4, 0)); rbG.children[rbG.children.length - 1].rotation.z = Math.PI / 2;
    const crank = new THREE.Group(); crank.position.set(-.2, 1.3, .9); rbG.add(crank); const wheel = new THREE.Mesh(new THREE.TorusGeometry(.32, .035, 6, 20), M(0xc62828, { r: .4 })); wheel.rotation.y = Math.PI / 2; crank.add(wheel); for (let i = 0; i < 3; i++) { const sp2 = at(box(.03, .62, .03, M(0xc62828)), 0, 0, 0); sp2.rotation.x = i * Math.PI / 3; crank.add(sp2); }
    rbG.add(rod(c, [-.05, 1.3, .9], [-.05, 1.3, .5], .04, M(0x616161)));
    obj('roofbox', rbG, [12.4, 4.5], '지붕 열림 장치', 1.9);
    /* 사무 구석 (남동): 책상·무전기·비행 기록장·사물함·트로피 */
    const dk = new THREE.Group(); dk.position.set(10.4, 0, 7.8); W.add(dk);
    dk.add(at(box(2.0, .06, .8, M(0x6d4c41, { r: .7, map: plankTex(c, [1, 1], [120, 86, 60]) })), 0, .78, 0)); for (const sx of [-.95, .95]) dk.add(at(box(.06, .78, .76, M(0x5d4037)), sx, .39, 0));
    const lampD = new THREE.Group(); lampD.position.set(.8, .81, .1); dk.add(lampD); lampD.add(at(cyl(.08, .1, .03, M(0x263238), 12), 0, 0, 0)); lampD.add(rod(c, [0, 0, 0], [-.1, .4, .05], .015, M(0x263238))); const shd = at(cyl(.04, .12, .14, M(0x2e7d32, { r: .5, side: THREE.DoubleSide }), 12, true), -.15, .42, .05); lampD.add(shd);
    const dkL = new THREE.PointLight(0xffd59a, 5, 8, 1.3); dkL.position.set(10.2, 1.8, 7.4); W.add(dkL);
    const ch = new THREE.Group(); ch.position.set(10.4, 0, 7.0); W.add(ch); ch.add(at(box(.5, .06, .5, M(0x263238)), 0, .48, 0)); ch.add(at(box(.5, .6, .06, M(0x263238)), 0, .8, -.27)); ch.add(at(cyl(.03, .03, .45, M(0x9e9e9e)), 0, .24, 0));
    const rdG = new THREE.Group(); rdG.position.set(9.8, .81, 7.75); W.add(rdG);
    rdG.add(at(box(.42, .22, .26, M(0x37474f, { r: .5 })), 0, .11, 0)); rdG.add(at(box(.16, .12, .01, M(0x111111)), -.08, .12, .131)); rdG.add(at(cyl(.012, .012, .5, M(0x111111)), .16, .46, -.05));
    const rdLed = at(sph(.018, M(0x76ff03, { e: 0x76ff03, ei: .9 }), 6), .12, .17, .132); rdG.add(rdLed); const mic = at(box(.06, .12, .04, M(0x212121)), .3, .06, .05); rdG.add(mic);
    obj('radio', rdG, [9.8, 6.55], '이모 무전기', 1.8);
    const lbG = new THREE.Group(); lbG.position.set(10.9, .81, 7.65); W.add(lbG);
    const bk1 = at(box(.28, .03, .36, M(0xfff8e1, { r: .9 })), -.14, .015, 0); bk1.rotation.z = .06; const bk2 = at(box(.28, .03, .36, M(0xfff8e1, { r: .9 })), .14, .015, 0); bk2.rotation.z = -.06; lbG.add(bk1, bk2, at(box(.6, .02, .38, M(0x8d6e63)), 0, .0, 0));
    obj('logbook', lbG, [10.9, 6.55], '비행 기록장', 1.8);
    col(9.85, 7.95, .55); col(10.95, 7.95, .55);
    const cork = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.0), M(0xffffff, { r: .9, map: ctex(256, 140, (g, w, h) => { g.fillStyle = '#b5835a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { g.fillStyle = ['#fff', '#ffe082', '#bbdefb', '#c8e6c9'][i % 4]; const x = 10 + (i % 5) * 48, y = 10 + Math.floor(i / 5) * 64; g.fillRect(x, y, 40, 48); g.fillStyle = '#e53935'; g.beginPath(); g.arc(x + 20, y + 3, 3, 0, 7); g.fill(); } }) }));
    cork.position.set(10.4, 1.75, 8.75); cork.rotation.y = Math.PI; W.add(cork);
    const lkM = M(0x607d8b, { r: .45, m: .2 });
    for (let i = 0; i < 4; i++) { const x = 6.0 + i * .7; W.add(at(box(.66, 1.9, .5, lkM), x, .95, 10.15)); for (let k = 0; k < 3; k++) W.add(at(box(.4, .02, .01, M(0x37474f)), x, 1.6 + k * .06, 9.895)); }
    const lkG = new THREE.Group(); lkG.position.set(8.1, 0, 9.9); W.add(lkG);
    const nm = label(c, .5, .14, '한소라', '#fffde7', '#333', 22); nm.position.set(0, 1.55, -.01); nm.rotation.y = Math.PI; lkG.add(nm);
    const kp = at(box(.14, .2, .03, M(0x212121)), .18, 1.05, -.02); lkG.add(kp); for (let k = 0; k < 6; k++) lkG.add(at(box(.03, .03, .01, M(0x9e9e9e)), .15 + (k % 2) * .05, 1.12 - Math.floor(k / 2) * .05, -.04));
    const lkDoor = new THREE.Group(); lkDoor.position.set(-.32, 0, -.26); lkG.add(lkDoor); const lkd = at(box(.64, 1.86, .03, M(0x546e7a, { r: .45, m: .2 })), .32, .95, 0); lkDoor.add(lkd);
    hit(c, lkG, .66, 1.9, .3, 0, .95, -.1); obj('locker', lkG, [8.1, 9.1], '이모 사물함', 1.6);
    const tpG = new THREE.Group(); tpG.position.set(11.9, 0, 9.55); W.add(tpG); tpG.add(at(box(1.2, .05, .35, M(0x5d4037)), 0, 1.2, 0)); tpG.add(at(box(1.2, .05, .35, M(0x5d4037)), 0, .7, 0)); for (const sx of [-.58, .58]) tpG.add(at(box(.04, 1.25, .35, M(0x5d4037)), sx, .62, 0));
    for (const [x, y, s] of [[-.3, 1.22, 1], [.2, 1.22, .8], [-.1, .72, .9]]) { const tg = new THREE.Group(); tg.position.set(x, y, 0); tg.scale.setScalar(s); tpG.add(tg); const gold = M(0xffc107, { r: .3, m: .5, e: 0x553300, ei: .3 }); tg.add(at(box(.14, .05, .1, M(0x3e2723)), 0, .025, 0)); tg.add(at(cyl(.02, .02, .1, gold, 8), 0, .1, 0)); tg.add(at(cyl(.07, .03, .1, gold, 12), 0, .2, 0)); }
    obj('trophy', tpG, [11.9, 8.9], '우승 트로피', 1.6);
    /* 재봉 구석 (남서) */
    const sewT = new THREE.Group(); sewT.position.set(-5.5, 0, 7.8); W.add(sewT);
    sewT.add(at(box(3.0, .06, 1.2, M(0xd7ccc8, { r: .8 })), 0, .85, 0)); for (const sx of [-1.4, 1.4]) for (const sz of [-.5, .5]) sewT.add(at(box(.06, .85, .06, legM), sx, .42, sz));
    const sm1 = new THREE.Group(); sm1.position.set(-.5, .88, 0); sewT.add(sm1); const smM = M(0x37474f, { r: .45, m: .2 }); sm1.add(at(box(.6, .1, .25, smM), 0, .05, 0)); sm1.add(at(box(.12, .35, .2, smM), .24, .25, 0)); sm1.add(at(box(.55, .12, .18, smM), 0, .42, 0)); sm1.add(at(box(.08, .2, .14, smM), -.24, .3, 0)); sm1.add(at(cyl(.06, .06, .04, M(0xc62828), 10), .34, .32, 0));
    for (const [x, z, cc, ry] of [[.4, .1, 0xe53935, .2], [.9, -.2, 0x2b66b8, -.4], [.7, .3, 0xfdd835, .9]]) { const f = at(box(.5, .006, .4, M(cc, { r: .9 })), x, .885, z); f.rotation.y = ry; sewT.add(f); }
    const swL = new THREE.PointLight(0xfff0d0, 4, 8, 1.3); swL.position.set(-5.5, 2.4, 7.3); W.add(swL);
    const drG = new THREE.Group(); drG.position.set(-4.6, .7, 7.25); W.add(drG); drG.add(at(box(.6, .14, .06, M(0xbcaaa4, { r: .7 })), 0, 0, 0)); drG.add(at(box(.14, .03, .03, M(0x5d4037)), 0, 0, -.04));
    obj('sew', drG, [-4.6, 6.2], '재봉대 서랍', 1.7); col(-6.5, 7.8, .7); col(-5.2, 7.8, .7); col(-4.2, 7.9, .6);
    const rollR = new THREE.Group(); rollR.position.set(-7.6, 0, 9.4); W.add(rollR); for (let i = 0; i < 6; i++) { const rl2 = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 1.4, 14), M([0xe53935, 0x2b66b8, 0xfdd835, 0x43a047, 0xffffff, 0xff7043][i], { r: .85 })); rl2.position.set(-.9 + i * .36, .7 + (i % 2) * .05, 0); rollR.add(rl2); }
    rollR.add(at(box(2.3, .05, .45, M(0x5d4037)), -.0, .02, 0));
    const cbG = new THREE.Group(); cbG.position.set(-9.8, 0, 9.75); W.add(cbG);
    cbG.add(at(box(1.5, 1.4, .6, M(0x8d6e63, { r: .7, map: plankTex(c, [1, 1], [160, 118, 80], { vert: true }) })), 0, .7, 0));
    const SH = ['직사각형', '정사각형', '평행사변형', '마름모', '사다리꼴'];
    SH.forEach((n, i) => { const y = 1.22 - i * .25; cbG.add(at(box(1.38, .21, .02, M(0xa1887f, { r: .7 })), 0, y, -.31)); const lb = label(c, .56, .14, n, '#fffde7', '#4e342e', 22); lb.position.set(-.2, y, -.33); lb.rotation.y = Math.PI; cbG.add(lb); cbG.add(at(box(.12, .03, .03, M(0x3e2723)), .4, y, -.33)); });
    obj('cabinet', cbG, [-9.8, 8.4], '천 조각 서랍장', 1.8); col(-9.8, 9.8, .7);
    /* 의자 위 붉은 점퍼 */
    const jkG = new THREE.Group(); jkG.position.set(-2.6, 0, 8.4); W.add(jkG);
    jkG.add(at(box(.45, .04, .42, M(0x90a4ae, { r: .4, m: .3 })), 0, .46, 0)); jkG.add(at(box(.45, .45, .04, M(0x90a4ae, { r: .4, m: .3 })), 0, .72, .2)); for (const sx of [-.2, .2]) { const l1 = at(box(.03, .5, .03, M(0x607d8b)), sx, .24, 0); l1.rotation.x = .3; jkG.add(l1); const l2 = at(box(.03, .5, .03, M(0x607d8b)), sx, .24, 0); l2.rotation.x = -.3; jkG.add(l2); }
    const jM = M(0xd84315, { r: .8 }); const jk = at(box(.5, .55, .08, jM), 0, .78, .23); jk.rotation.x = -.1; jkG.add(jk); jkG.add(at(box(.5, .05, .4, jM), 0, .5, .02)); for (const sx of [-.27, .27]) { const sl = at(box(.1, .5, .1, jM), sx, .6, .26); sl.rotation.z = sx * .4; jkG.add(sl); }
    jkG.add(at(box(.12, .05, .002, M(0xffffff)), -.12, .9, .275));
    obj('jacket', jkG, [-2.6, 7.2], '의자 위 붉은 점퍼', 1.6); col(-2.6, 8.4, .35);
    /* 펼쳐 놓은 구름고래 + 바구니 (W 밖: 떠오를 때 그대로) */
    const BAL = new THREE.Group(); P.add(BAL);
    const envP = new THREE.Group(); envP.position.set(MOUTH0[0], MOUTH0[1], 0); BAL.add(envP);
    const envM = envelope(c, envTex(c, { whale: true }), ES, 36); envP.add(envM); envP.rotation.z = Math.PI / 2; envP.scale.set(.06, 1, 1);
    const rig = basketRig(c, { w: 1.4, d: 1.2 }); const bkG = rig.g; bkG.position.set(BK0[0], BK0[1], 0); bkG.rotation.z = Math.PI / 2; BAL.add(bkG);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { /* 바구니↔풍선 줄 */ }
    const envG = new THREE.Group(); envG.position.set(-4.4, .55, 1.7); W.add(envG);
    const tearT = ctex(200, 140, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#15171c'; g.beginPath(); g.moveTo(70, 30); g.lineTo(132, 30); g.lineTo(160, 110); g.lineTo(40, 110); g.closePath(); g.fill(); g.strokeStyle = '#cfd8dc'; g.lineWidth = 3; g.setLineDash([6, 4]); g.stroke(); });
    const tear = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .77), new THREE.MeshBasicMaterial({ map: tearT, transparent: true, depthWrite: false })); tear.rotation.x = -Math.PI / 2; tear.rotation.z = .3; envG.add(tear);
    const patchT = ctex(200, 140, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#3d7bd0'; g.beginPath(); g.moveTo(62, 24); g.lineTo(140, 24); g.lineTo(170, 116); g.lineTo(30, 116); g.closePath(); g.fill(); g.strokeStyle = '#e0e0e0'; g.lineWidth = 6; g.stroke(); });
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .84), new THREE.MeshBasicMaterial({ map: patchT, transparent: true, depthWrite: false })); patch.rotation.x = -Math.PI / 2; patch.rotation.z = .3; patch.position.y = .005; patch.visible = false; envG.add(patch);
    hit(c, envG, 1.2, .3, 1.0, 0, .1, 0); obj('env', envG, [-4.4, 3.4], '찢어진 풍선 천', 1.9);
    const bkObj = new THREE.Group(); bkObj.position.set(4.0, 0, 0); P.add(bkObj); hit(c, bkObj, 1.4, 1.4, 1.4, 0, .7, 0); obj('basket', bkObj, [4.0, 1.7], '구름고래 바구니', 1.9);
    /* 이모·준호 (나중에 나타나요) */
    const imo = person(c, { top: 0x26575f, bot: 0x37474f, hair: 0x2b1d14, pony: 0xffd54f, shoe: 0x5d4037 }); imo.g.visible = false; P.add(imo.g);
    const jun = person(c, { top: 0xd84315, bot: 0x263238, hair: 0x1c1815, s: .84, shoe: 0xffffff }); jun.g.visible = false; P.add(jun.g);
    /* 줄전구·천장 등 */
    const bulbM = new THREE.MeshBasicMaterial({ color: 0xffe2a0 });
    for (const z of [-5.2, 5.2]) { const pts = []; for (let i = 0; i <= 80; i++) { const x = -HL + 1 + i * (HL * 2 - 2) / 80; const k = (i % 10) / 10; pts.push(new THREE.Vector3(x, 7.6 - Math.sin(k * Math.PI) * .45, z)); if (i % 2 === 0) W.add(at(new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), bulbM), x, 7.55 - Math.sin(k * Math.PI) * .45, z)); }
      W.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x222222 }))); }
    const hbM = M(0x37474f, { r: .5, m: .2 });
    for (const x of [-8, 0, 8]) for (const z of [-6.4, 6.4]) { const hg = new THREE.Group(); hg.position.set(x, 7.2, z); W.add(hg); hg.add(at(cyl(.02, .02, 1.6, hbM, 6), 0, .9, 0)); hg.add(at(cyl(.12, .42, .3, M(0x546e7a, { r: .4, side: THREE.DoubleSide }), 16, true), 0, 0, 0)); hg.add(at(new THREE.Mesh(new THREE.CircleGeometry(.36, 16), new THREE.MeshBasicMaterial({ color: 0xeaf4ff })), 0, -.14, 0)); hg.children[2].rotation.x = Math.PI / 2;
      const pl = new THREE.PointLight(0xdfeaff, 5.5, 20, 1.2); pl.position.set(x, 6.6, z); W.add(pl); }
    /* 걸린 깃발 줄 + 꼬마 열기구 모형 */
    { const pts = []; for (let i = 0; i <= 30; i++) { const x = -10 + i * 20 / 30; pts.push(new THREE.Vector3(x, 8.6 - Math.sin(i / 30 * Math.PI) * .6, -2.6)); } W.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x444444 })));
      for (let i = 1; i < 30; i += 1.5) { const x = -10 + i * 20 / 30; const tri = new THREE.Mesh(new THREE.ConeGeometry(.16, .4, 3), M([0xe53935, 0xfdd835, 0x2b66b8, 0x43a047][Math.floor(i) % 4], { r: .8 })); tri.rotation.x = Math.PI; tri.position.set(x, 8.6 - Math.sin(i / 30 * Math.PI) * .6 - .22, -2.6); W.add(tri); } }
    const mdl = miniBalloon(c, envTex(c, { cols: ['#e53935', '#fdd835', '#2b66b8'] }), .09); mdl.position.set(-3, 6.2, 3.6); W.add(mdl); W.add(at(cyl(.005, .005, 2.6, M(0x222222), 4), -3, 7.6, 3.6));
    /* 바깥 (지붕이 열리면 보여요): 들판·관측탑·축제장·마을·산 */
    const OUT = new THREE.Group(); W.add(OUT); OUT.visible = false;
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), M(0xffffff, { r: 1, map: fieldTex(c, [5, 5]) })); gr.rotation.x = -Math.PI / 2; gr.position.y = -.03; OUT.add(gr);
    const towerOut = towerModel(c); towerOut.position.set(-24, 0, -2); OUT.add(towerOut);
    const fest = festival(c, 14, 1); fest.position.set(34, 0, -38); OUT.add(fest);
    const vil = village(c, 26); vil.position.set(10, 0, 36); OUT.add(vil);
    const mtn = bigMountain(c); mtn.position.set(5, 0, -66); OUT.add(mtn);
    const ring = mountainRing(c, 58, 22, ['rgba(70,80,110,0)', 'rgba(70,82,112,.95)', 'rgba(52,62,84,1)'], 3); P.add(ring); ring.visible = false;
    /* 빛 */
    const hemi = new THREE.HemisphereLight(0x9fb2d0, 0x4a4036, .75); P.add(hemi); const amb = new THREE.AmbientLight(0xffffff, .32); P.add(amb);
    const dawn = new THREE.DirectionalLight(0xffd2a8, 0); dawn.position.set(30, 18, -8); P.add(dawn);
    return { W, BAL, envP, bkG, rig, panA, panB, cgD, hose, lampR, lampG, blades, tear, patch, imo, jun, OUT, ring, hemi, amb, dawn, lkDoor, rdLed, steam, cam: null, root: P.parent };
  },
  objects: {
    radio(a) {
      a.setFlag('radio');
      if (!a.flag('radio1')) { a.setFlag('radio1'); a.look('📻 이모 무전', '<div class="paper" style="line-height:1.75">“치직— 큰일이야! 공방의 <b>열쇠 꾸러미</b>(지붕·가스·큰 문)가 없어졌어. 어젯밤 <b>붉은여우팀 준호</b>가 우리 공방 창문 근처를 기웃거렸다던데… 설마?<br>나는 조종사 회의 때문에 지금 못 가. 칠판에 할 일을 적어 뒀어. 해 뜨기 전(<b>6시 12분</b>)까지 구름고래를 띄워야 해!<br>참, 내 사물함에 <b>손전등</b>이 있어. 비밀번호는 책상 위 <b>비행 기록장</b>을 보면 알 수 있어.”</div>', 'radio'); return; }
      let m;
      if (!a.flag('lockerOK')) m = '“내 사물함 비밀번호는 비행 기록장에 적힌 ‘지금까지 날아간 거리’야. 숫자로 바꿔서 눌러!”';
      else if (!a.flag('patched')) m = '“풍선 천에 찢어진 곳이 있으면 절대 못 띄워! 구멍과 똑같은 모양의 천 조각에 수선 테이프를 붙여서 막아 줘.”';
      else if (!a.flag('keys')) m = '“열쇠 꾸러미는 찾았어? 공방 안에 없다면 누가 가지고 나간 거야. 발자국이라도 남았으면 좋을 텐데…”';
      else if (!a.flag('fog')) m = '“찾았다고? 대단해! 출발 전에 탑지기 할아버지가 적어 둔 <b>높이별 바람 표</b>도 꼭 확인해. 관측탑 창유리에 있을 거야.”';
      else if (!a.flag('gas') || !a.flag('roof')) m = '“그 열쇠로 <b>가스 보관함</b>이랑 <b>지붕 열림 장치</b>를 열어 줘!”';
      else if (!a.flag('inflate')) m = '“준비 끝! 이제 <b>이륙 순서표</b>대로 하면 돼. 나도 지금 달려갈게!”';
      else m = '“거의 다 왔어! 바구니 옆에서 기다려!”';
      a.toast(`📻 ${m}`, 4200);
    },
    board(a) { a.setFlag('board'); a.look('작업 칠판', `${boardSVG()}<p>이모가 적어 둔 오늘 할 일이에요. 없어진 물건을 잘 봐요. <b>돈이나 비싼 물건은 그대로</b>예요.</p>`, 'board'); },
    poster(a) { a.setFlag('poster'); a.look('축제 포스터', posterSVG1(), 'poster'); },
    logbook(a) { a.setFlag('logbook'); a.look('비행 기록장', logbookSVG(), 'logbook'); },
    locker(a) {
      if (a.flag('lockerOK')) { a.toast('사물함은 열려 있어요. 이모의 비행 장갑과 모자만 남아 있어요.', 2000); return; }
      a.lock({ type: 'number', title: '이모 사물함', intro: '<p>번호 자물쇠에 쪽지: “내가 지금까지 날아간 거리(km)를 <b>숫자로</b>!”</p>', placeholder: '다섯 자리 수', max: 7, answer: '20307',
        wrong: v => { v = String(v).replace(/\D/g, ''); return v === '2307' ? '‘이만’은 20000이에요. 만의 자리까지 있는 다섯 자리 수예요.' : v === '200307' ? '이만 삼백칠 = 20000 + 307이에요. 여섯 자리가 아니라 다섯 자리!' : v === '20370' ? '‘칠’은 일의 자리, ‘삼백’은 백의 자리예요.' : v === '23007' ? '‘삼백’은 300이에요. 천의 자리가 아니라 백의 자리!' : v === '2000307' || v === '20000307' ? '만의 자리 2, 천의 자리 0, 백의 자리 3, 십의 자리 0, 일의 자리 7을 차례로 써요.' : null; },
        ok: '딸깍! 사물함이 열렸어요.', onSolve: () => { a.setFlag('lockerOK'); a.done('locker'); const r = a.refsOf(0); if (r) r.lo = 0; a.give('torch', '사물함에서 손전등을 챙겼어요! 🔦 고르면 앞을 비춰요.'); } });
    },
    sew(a) { if (a.flag('sew')) { a.toast('재봉대 서랍은 비었어요.', 1400); return; } a.setFlag('sew'); a.done('sew'); a.give('tape', '풍선 천 전용 수선 테이프를 찾았어요!'); },
    cabinet(a) {
      if (a.flag('cabOK')) { a.toast('사다리꼴 서랍은 비었어요.', 1400); return; }
      a.lock({ type: 'text', title: '천 조각 서랍장', intro: '<p>서랍마다 사각형 이름이 붙어 있어요: 직사각형 · 정사각형 · 평행사변형 · 마름모 · 사다리꼴.</p><p class="paper">“풍선 구멍과 <b>똑같은 모양</b>의 천 조각을 꺼내요. 서랍 이름을 쓰세요.”</p>', placeholder: '사각형 이름', answer: ['사다리꼴'],
        wrong: v => { v = String(v).replace(/\s/g, ''); return v === '평행사변형' ? '평행사변형은 마주 보는 두 쌍의 변이 모두 평행해요. 구멍은 양옆 변이 평행하지 않아요!' : v === '마름모' ? '마름모는 네 변의 길이가 모두 같아요. 구멍은 위 변이 아래 변보다 짧아요.' : v === '직사각형' || v === '정사각형' ? '구멍의 네 각은 직각이 아니에요.' : /삼각형/.test(v) ? '구멍은 변이 4개인 사각형이에요.' : '찢어진 풍선 천을 다시 봐요. 평행한 변이 몇 쌍인가요?'; },
        ok: '서랍이 스르륵 열렸어요!', onSolve: () => { a.setFlag('cabOK'); a.done('cabinet'); a.give('patch', '파란 사다리꼴 천 조각을 꺼냈어요.'); } });
    },
    env(a, sel) {
      if (a.flag('patched')) { a.toast('수선 조각이 단단히 붙었어요. 이제 바람이 새지 않아요.', 1800); return; }
      if (sel === 'patchT') { a.take('patchT'); a.setFlag('patched'); a.done('env'); a.good(); a.toast('수선 조각을 구멍에 꾹꾹 붙였어요. 딱 맞아요!', 2400); return; }
      if (sel === 'patch') { a.toast('천 조각만 대면 바람에 날아가요. <b>수선 테이프</b>와 합쳐서 붙여요.', 2400); return; }
      if (sel === 'tape') { a.toast('테이프만으로는 구멍이 너무 커요. 같은 모양 천 조각이 필요해요.', 2400); return; }
      if (sel) { a.wrongItem(); return; }
      a.setFlag('envSeen'); a.look('찢어진 풍선 천', `${tearSVG()}<p>바닥에 펼쳐 둔 구름고래 풍선 천에 구멍이 났어요! 위 변과 아래 변은 서로 <b>평행</b>하고, 양옆 변은 평행하지 않아요. 같은 모양 천 조각으로 막아야 해요.</p>`, 'tear');
    },
    jacket(a) { a.setFlag('jacket'); a.look('의자 위 붉은 점퍼', `${jacketSVG()}<p>붉은여우팀 점퍼예요. 이름표에 <b>4학년 준호</b>. 주머니에서 나온 쪽지는 커피 얼룩 때문에 한 낱말이 안 보여요. ‘반짝이는 고리를 물고 탑 쪽으로’…? 준호가 열쇠를 가지고 탑으로 간 걸까요?</p>`, 'jacket'); },
    badge(a) { a.setFlag('badge'); a.toast('바닥에 <b>붉은여우팀 배지</b>가 떨어져 있어요. 바로 위가 열려 있는 환기창이에요. 누가 여기 왔었을까요?', 3000); },
    window(a) { a.setFlag('window'); a.toast('높은 환기창이 조금 열려 있어요. 창틀에 <b>잔가지</b>가 잔뜩 끼어 있어요. 그런데 사람이 드나들기엔 너무 작은 틈인데…', 3200); },
    hook(a) { a.setFlag('hook'); a.toast('열쇠걸이 고리 세 개가 모두 비었어요. ‘지붕 · 가스 · 큰 문’. 바로 위에 환기창이 있어요.', 2800); },
    prints(a, sel) {
      if (sel !== 'torch') { a.toast('뒷문 앞이 어두워요. 바닥에 하얀 가루가 쏟아져 있는데… <b>불빛</b>으로 비춰 봐야겠어요.', 2600); return; }
      a.setFlag('prints'); a.done('prints'); a.look('분필 가루 위 발자국', `${printsSVG()}<p>쏟아진 분필 가루 위에 발자국이 두 가지! <b>작은 운동화 발자국</b>은 뒷문(관측탑 계단) 쪽으로 이어져요. 그리고 앞에 발가락 세 개, 뒤에 하나인 <b>작은 새 발자국</b>도 있어요.</p>`, 'prints');
    },
    thermos(a) { if (a.flag('thermos')) { a.toast('작업대에는 공구만 남았어요.', 1400); return; } a.setFlag('thermos'); a.done('thermos'); a.give('thermos', '이모의 보온병을 챙겼어요. 뜨거운 보리차라 김이 모락모락!'); },
    tower(a) { a.setFlag('tower'); a.toast('뒷문 너머 철제 계단을 빙글빙글 올라가요… 헉헉!', 1400); setTimeout(() => a.goRoom(1), 500); },
    bigdoor(a, sel) {
      if (sel === 'keys') { a.toast('📻 이모: “큰 문은 열면 안 돼! 바람이 세서 풍선이 날아가 버려. 열기구는 <b>지붕</b>으로 나가는 거야!”', 3600); return; }
      if (sel) { a.wrongItem(); return; }
      a.setFlag('bigdoor'); a.toast('커다란 미닫이 문이 쇠사슬과 자물쇠로 잠겨 있어요. 문틈으로 바람이 휘잉— 들어와요.', 2600);
    },
    gas(a, sel) {
      if (a.flag('gas')) { a.toast('가스통이 버너에 연결됐어요.', 1600); return; }
      if (sel === 'keys') { a.setFlag('gas'); a.done('gas'); a.good(); a.toast('가스 열쇠로 철망 문을 열고 가스통을 바구니 버너에 연결했어요. 치익— 준비 완료!', 3000); if (a.flag('roof')) a.take('keys'); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('철망으로 된 가스 보관함이에요. 노란 자물쇠로 잠겨 있어요. 가스가 없으면 버너를 켤 수 없어요.', 2600);
    },
    roofbox(a, sel) {
      if (a.flag('roof')) { a.toast('초록불! 지붕이 활짝 열렸어요.', 1600); return; }
      if (sel === 'keys') { a.setFlag('roof'); a.done('roofbox'); a.good(); a.toast('지붕 열쇠를 꽂아 돌리자 초록불! 끼이이익— 반달 지붕이 가운데부터 둘로 갈라지며 열려요!', 3400); if (a.flag('gas')) a.take('keys'); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('‘지붕 열림 장치’예요. 열쇠 구멍 옆에 빨간불이 켜져 있어요. 열쇠가 있어야 돌릴 수 있어요.', 2600);
    },
    panel(a) {
      if (a.flag('inflate')) { a.toast('순서표대로 하고 있어요!', 1400); return; }
      const need = !a.flag('patched') ? '풍선 천에 찢어진 곳이 있어요! 먼저 고쳐야 해요.' : !a.flag('gas') ? '가스가 연결되지 않았어요. 버너를 켤 수 없어요.' : !a.flag('roof') ? '지붕이 닫혀 있어요. 이대로 세우면 풍선이 지붕에 걸려요!' : !a.flag('fog') ? '📻 이모: “잠깐! 출발 전에 탑 유리창의 <b>높이별 바람 표</b>부터 확인해야 해!”' : null;
      if (need) { a.toast(`이륙 순서표: ${need}`, 3000); return; }
      a.lock({ type: 'order', title: '이륙 순서표', intro: '<p>이륙 순서표 카드가 바닥에 떨어져 뒤섞였어요. <b>차례를 나타내는 말</b>을 보고 순서대로 눌러요. 순서표와 상관없는 카드도 하나 섞여 있어요!</p>',
        items: ORDER_CARDS, order: ['check', 'fan', 'burn', 'board'],
        ok: '순서표 완성! 송풍기 스위치를 켜요.', onSolve: () => { a.setFlag('inflate'); a.done('panel'); a.done('fan');
          setTimeout(() => a.toast('부우우웅— 송풍기가 찬 바람을 넣자 풍선이 바닥에서 부풀어 올라요!', 3200), 1300);
          setTimeout(() => a.toast('화르르륵! 버너 불꽃으로 풍선 속 공기를 데우자 구름고래가 천천히 일어서요!', 3200), 8000);
          setTimeout(() => { a.setFlag('stand'); a.toast('“다 됐구나!” 이모가 뛰어 들어오고, 준호도 따라왔어요. 바구니를 눌러 타요!', 3600); }, 14500); } });
    },
    fan(a) { a.toast(a.flag('inflate') ? '부우우웅— 송풍기가 힘차게 돌아가요.' : '풍선에 찬 바람을 넣는 큰 송풍기예요. 이륙 순서표대로 켜야 해요.', 2200); },
    basket(a) {
      if (a.flag('aboard')) return;
      if (a.flag('stand')) { a.setFlag('aboard'); a.done('basket'); a.toast('이모, 준호와 함께 바구니에 올라탔어요. 이모가 버너를 길게 당겨요. 화르르륵—!', 3200);
        setTimeout(() => a.toast('구름고래가 둥실— 갈라진 지붕 틈으로 떠올라요!', 3200), 3600); setTimeout(() => a.toast('공방 지붕이 발아래로! 저 멀리 축제장과 해 뜨는 하늘이 보여요.', 3200), 7200); setTimeout(() => a.goRoom(2), 11500); return; }
      if (a.flag('inflate')) { a.toast('풍선이 일어서는 중이에요. 조금만 기다려요!', 1800); return; }
      a.toast('구름고래 바구니가 옆으로 누워 있어요. 버너는 멀쩡해요. 가스를 연결하고 이륙 순서표대로 하면 일으켜 세울 수 있어요.', 3000);
    },
    trophy(a) { a.toast('‘바람골 열기구 대회 1등 · 구름고래’ 반짝이는 트로피예요. 반짝이는 건 그대로 있네요.', 2400); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.W) return;
    r.steam.material.opacity = a.flag('thermos') ? 0 : .12 + Math.sin(tt * 2) * .05; r.steam.position.y = .55 + Math.sin(tt * 1.3) * .05;
    r.rdLed.visible = Math.sin(tt * 4) > -.2;
    if (a.flag('lockerOK')) { if (r.lo === undefined) r.lo = 9; r.lo += dt; r.lkDoor.rotation.y = -1.6 * sm(r.lo, 0, .8); }
    r.tear.visible = !a.flag('patched') && !a.flag('inflate'); r.patch.visible = a.flag('patched') && !a.flag('inflate');
    if (a.flag('gas')) { if (r.ge === undefined) r.ge = 9; r.ge += dt; r.cgD.rotation.y = 1.7 * sm(r.ge, 0, 1); r.hose.visible = true; }
    const roof = a.flag('roof');
    if (roof) { if (r.re === undefined) r.re = 9; r.re += dt; const u = sm(r.re, .6, 6.5); r.panA.rotation.x = -(SLOT + .08) * u; r.panB.rotation.x = (SLOT + .08) * u; r.hemi.intensity = .75 + .45 * u; r.hemi.color.setHex(u > .5 ? 0xc8d4ee : 0x9fb2d0); r.dawn.intensity = 1.3 * u; r.lampR.material.emissiveIntensity = .8 * (1 - u); r.lampG.material.emissiveIntensity = .9 * u; }
    r.OUT.visible = roof; r.ring.visible = roof;
    /* 풍선 부풀리기 → 세우기 */
    const inf = a.flag('inflate');
    let fanSp = 0;
    if (inf) {
      if (r.ie === undefined) r.ie = 40; r.ie += dt; const e = r.ie;
      const u1 = sm(e, 1.4, 7.6), u2 = sm(e, 8.0, 13.8);
      fanSp = e < 14 ? 18 : 6;
      r.envP.scale.x = .06 + .94 * u1;
      r.envP.rotation.z = (Math.PI / 2 - .42 * u1) * (1 - u2);
      r.envP.position.set(MOUTH0[0] + (MOUTH1[0] - MOUTH0[0]) * u2, MOUTH0[1] + 1.1 * u1 * (1 - u2) + (MOUTH1[1]) * u2, 0);
      r.bkG.rotation.z = Math.PI / 2 * (1 - u2); r.bkG.position.set(BK0[0] + (BK1[0] - BK0[0]) * u2, BK0[1] * (1 - u2), 0);
      const burn = (e > 7.4 && e < 14.5) || (a.flag('aboard') && Math.sin(tt * 1.7) > -.2) || (e >= 14.5 && Math.sin(tt * .9) > .75);
      r.rig.flames.forEach((f, i) => { f.visible = burn; f.scale.y = .8 + Math.sin(tt * 30 + i) * .2; }); r.rig.fL.intensity = burn ? 6 + Math.sin(tt * 25) * 1.5 : 0;
      const st = a.flag('stand'); r.imo.g.visible = st; r.jun.g.visible = st || a.flag('keys');
      if (st && !a.flag('aboard')) { r.imo.g.position.set(5.2, 0, 1.3); r.imo.g.rotation.y = yawTo(-1.2, -1.3) + Math.PI; r.jun.g.position.set(5.4, 0, -1.2); r.jun.g.rotation.y = yawTo(-1.4, 1.2) + Math.PI; r.imo.arms[1].rotation.x = -1.6 - Math.sin(tt * 4) * .3; }
    } else { r.jun.g.visible = a.flag('keys'); if (a.flag('keys')) { r.jun.g.position.set(8.8, 0, -1.4); r.jun.g.rotation.y = yawTo(-2, 1.5) + Math.PI; r.jun.arms[0].rotation.x = Math.sin(tt * 2) * .1; } }
    r.blades.rotation.x += dt * fanSp;
    /* 바구니 타고 떠오르기 */
    if (a.flag('aboard')) {
      if (r.le === undefined) r.le = 40; r.le += dt; const e = r.le; const lift = 36 * sm(e, 1.2, 11.5);
      r.W.position.y = -lift; r.ring.position.y = -lift * .3;
      r.imo.g.position.set(4.25, 0, .42); r.imo.g.rotation.y = yawTo(.6, 1) + Math.PI; r.jun.g.position.set(4.05, 0, -.44); r.jun.g.rotation.y = yawTo(-.2, -1) + Math.PI; r.imo.arms[1].rotation.x = -2.6; r.jun.arms[0].rotation.x = -2.2 + Math.sin(tt * 6) * .3;
      const S = a.S; if (S) { S.x = 3.45; S.z = 0; }
      r.cam = { x: 3.45, z: 0, yaw: -Math.PI / 2 + .25 * Math.sin(e * .25), pitch: .1 * sm(e, 0, 3) - .32 * sm(e, 4, 9) };
    }
  },
};
/* ================= 방 2: 바람 관측탑 꼭대기 ================= */
const vaneSVG = () => { let s = '<rect width="420" height="320" fill="#10202e"/><circle cx="200" cy="160" r="120" fill="#16314a" stroke="#4fc3f7" stroke-width="3"/>';
  for (let d = 0; d < 360; d += 15) { const a = d * Math.PI / 180, L = d % 90 === 0 ? 18 : d % 45 === 0 ? 12 : 7; s += `<line x1="${200 + Math.sin(a) * 120}" y1="${160 - Math.cos(a) * 120}" x2="${200 + Math.sin(a) * (120 - L)}" y2="${160 - Math.cos(a) * (120 - L)}" stroke="#b3e5fc" stroke-width="${d % 90 === 0 ? 3 : 1.5}"/>`; }
  s += '<text x="200" y="28" font-size="16" fill="#fff" text-anchor="middle">북 0°</text><text x="338" y="166" font-size="16" fill="#fff">동 90°</text><text x="200" y="304" font-size="16" fill="#fff" text-anchor="middle">남 180°</text><text x="22" y="166" font-size="16" fill="#fff">서 270°</text>';
  const a = 135 * Math.PI / 180; s += `<line x1="${200 - Math.sin(a) * 70}" y1="${160 + Math.cos(a) * 70}" x2="${200 + Math.sin(a) * 96}" y2="${160 - Math.cos(a) * 96}" stroke="#ff7043" stroke-width="7" stroke-linecap="round"/><polygon points="${200 + Math.sin(a) * 112},${160 - Math.cos(a) * 112} ${200 + Math.sin(a + .2) * 84},${160 - Math.cos(a + .2) * 84} ${200 + Math.sin(a - .2) * 84},${160 - Math.cos(a - .2) * 84}" fill="#ff7043"/><circle cx="200" cy="160" r="8" fill="#ff7043"/>`;
  s += '<text x="362" y="250" font-size="13" fill="#ffccbc" text-anchor="middle">바람이</text><text x="362" y="268" font-size="13" fill="#ffccbc" text-anchor="middle">불어오는 쪽</text><text x="362" y="40" font-size="13" fill="#b3e5fc" text-anchor="middle">풍속 4 m/s</text>';
  return SV('0 0 420 320', 380, s, '#10202e'); };
const logSVG = () => SV('0 0 520 330', 480, `<rect width="520" height="330" fill="#f6efdc"/><text x="260" y="32" font-size="19" text-anchor="middle" fill="#3e2723">바람골 관측탑 일지 — 탑지기 오 할아버지</text><line x1="20" y1="44" x2="500" y2="44" stroke="#8d6e63"/>
  <text x="26" y="76" font-size="15" fill="#4e342e">3월 20일 맑음: 까치 부부가 풍속계 기둥에 둥지를 짓기 시작했다.</text>
  <text x="26" y="110" font-size="15" fill="#4e342e">3월 24일 흐림: 나뭇가지뿐 아니라 <tspan fill="#c62828">철사·옷걸이</tspan>까지 물어 온다!</text>
  <text x="40" y="134" font-size="14" fill="#6d4c41">전봇대에 지은 까치 둥지의 철사 때문에 정전이 나기도 한단다.</text>
  <text x="26" y="170" font-size="15" fill="#4e342e">3월 26일: 알이 보인다. 새끼가 나갈 때까지 둥지는 그대로 두자.</text>
  <text x="26" y="206" font-size="15" fill="#4e342e">3월 27일 저녁: 내일 새벽 높이별 바람은 늘 하던 대로</text>
  <text x="40" y="230" font-size="15" fill="#1565c0">서쪽 창유리에 손가락으로 적어 둠. (종이는 바람에 날아가니까!)</text>
  <text x="40" y="256" font-size="15" fill="#1565c0">차가운 유리에 따뜻한 김이 서리면 글씨가 보인다.</text>
  <text x="26" y="296" font-size="13" fill="#8d6e63">※ 유리문은 닫히면 저절로 잠김. 번호는 그때그때 바람이 불어오는 방향의 각도!</text>`, '#f6efdc');
const fogSVG = () => { let s = '<rect width="460" height="300" fill="#c9d3da"/>'; for (let i = 0; i < 260; i++) s += `<circle cx="${(i * 97) % 460}" cy="${(i * 61) % 300}" r="${1 + (i % 4)}" fill="#eef3f6" opacity=".7"/>`;
  const L = [['3/28 새벽 바람 (흘러가는 쪽)', 34, 20], ['100 m  ↖ 북서쪽으로', 84, 24], ['300 m  → 동쪽으로', 124, 24], ['600 m  ↑ 북쪽으로', 164, 24], ['900 m  ← 서쪽으로', 204, 24], ['착륙장: 축제장 남쪽 큰 논', 258, 19]];
  for (const [t, y, f] of L) s += `<text x="30" y="${y}" font-size="${f}" fill="#3d5568" stroke="#7d93a3" stroke-width=".6" font-style="italic">${t}</text>`;
  return SV('0 0 460 300', 420, s, '#c9d3da'); };
const scopeSVG = () => SV('0 0 400 400', 320, `<rect width="400" height="400" fill="#111"/><circle cx="200" cy="200" r="190" fill="#9cc0dd"/><clipPath id="sc"><circle cx="200" cy="200" r="190"/></clipPath><g clip-path="url(#sc)">
  <rect x="0" y="210" width="400" height="200" fill="#7f9a55"/><rect x="40" y="300" width="230" height="80" fill="#b49a6a"/><path d="M120 318 L190 362 M190 318 L120 362" stroke="#fff" stroke-width="7"/>
  <rect x="150" y="196" width="80" height="18" fill="#6d4c41"/><rect x="146" y="178" width="88" height="6" fill="#e53935"/>
  ${[[60, 160, '#e53935'], [110, 140, '#43a047'], [270, 150, '#8e24aa'], [320, 168, '#1e88e5'], [230, 120, '#ff7043']].map(([x, y, cc]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="27" fill="${cc}"/><rect x="${x - 6}" y="${y + 30}" width="12" height="9" fill="#6d4c41"/><circle cx="${x}" cy="${y + 26}" r="6" fill="#ffd54f" opacity=".8"/>`).join('')}
  <circle cx="300" cy="248" r="6" fill="#f3d4b5"/><rect x="294" y="254" width="12" height="18" fill="#26575f"/><line x1="306" y1="256" x2="318" y2="240" stroke="#26575f" stroke-width="4"/>
  <text x="155" y="296" font-size="15" fill="#fff">큰 논 (흰 ✕)</text></g><circle cx="200" cy="200" r="190" fill="none" stroke="#000" stroke-width="10"/>`, '#111');
const nestSVG = () => { let s = '<rect width="460" height="260" fill="#cfd8dc"/><ellipse cx="230" cy="150" rx="190" ry="90" fill="#6d4c41"/>';
  for (let i = 0; i < 60; i++) { const a = i * .5, r = 60 + (i % 7) * 18; s += `<line x1="${230 + Math.cos(a) * r}" y1="${150 + Math.sin(a) * r * .45}" x2="${230 + Math.cos(a + 1.2) * r}" y2="${150 + Math.sin(a + 1.2) * r * .45}" stroke="${i % 5 === 0 ? '#9e9e9e' : '#8d6e63'}" stroke-width="${i % 5 === 0 ? 2 : 4}"/>`; }
  s += '<ellipse cx="230" cy="140" rx="90" ry="34" fill="#4e342e"/>'; for (let i = 0; i < 4; i++) s += `<ellipse cx="${200 + i * 20}" cy="140" rx="9" ry="12" fill="#a5c8b8"/><circle cx="${197 + i * 20}" cy="137" r="2" fill="#5d6b5f"/>`;
  s += '<path d="M60 110 L120 80 L180 110 Z" fill="none" stroke="#bdbdbd" stroke-width="4"/><path d="M300 200 L350 170 L400 200 Z" fill="none" stroke="#bdbdbd" stroke-width="4"/><path d="M330 90 q20 -30 40 0 q20 30 40 0" stroke="#e53935" stroke-width="5" fill="none"/>';
  s += '<circle cx="120" cy="190" r="22" fill="none" stroke="#e0e0e0" stroke-width="4"/>' + [0, 1, 2].map(i => `<rect x="${108 + i * 12}" y="206" width="6" height="26" fill="#ffd54f" transform="rotate(${-20 + i * 20} ${111 + i * 12} 206)"/>`).join('');
  s += '<text x="230" y="250" font-size="14" text-anchor="middle" fill="#263238">철사 옷걸이 · 빨간 털실 · 철사 고리 열쇠 꾸러미 · 그리고 알 4개</text>';
  return SV('0 0 460 260', 420, s, '#cfd8dc'); };
const TW = [24, 2];  /* 탑 기준으로 본 공방 위치 */
const room2 = {
  id: 'tower', name: '바람 관측탑 꼭대기',
  bounds: { type: 'circle', r: 4.4 },
  start: { x: -.2, z: -.65, yaw: Math.PI },
  backStart: { x: -.2, z: -.65, yaw: Math.PI },
  bg: 0x22304a, exposure: 1.3, models: [], decoys: ['heater'],
  sparkY: { vane: 1.35, gdoor: 1.9, junho: 1.9, log: 1.25, glass: 2.0, scope: 1.6, pole: 1.3, nest: 3.1, heater: .9, back: .5 },
  intro: '헉헉… 탑 꼭대기에 올라왔어요! 동그란 유리방 밖으로 새벽 들판이 내려다보여요. 그런데 유리문 밖 난간에 누가 있어요!',
  hints: [
    '풍향 계기판과 탑지기 일지를 봐요. 유리문 번호는 지금 바람이 불어오는 방향의 각도예요(북쪽이 0°, 시계 방향). 서쪽 창유리에는 손가락 글씨가 숨어 있어요.',
    '동쪽은 90°, 남쪽은 180°예요. 화살표는 그 둘의 딱 가운데! 유리 글씨는 따뜻한 김(수증기)이 서려야 보여요. 공방 작업대의 보온병을 가져와요. 둥지는 잠자리채만으로는 안 닿아요.',
    '90° + 45° = 135° → 유리문 1 · 3 · 5. 보온병을 서쪽 창유리에 쓰면 바람 표가 나타나요. 준호의 잠자리채 + 청소 양동이의 긴 장대 = 긴 뜰채 → 난간에서 둥지에 쓰면 🗝️ 열쇠 꾸러미!',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 29;
    const P = scene; const sky = skySphere(c, skyDawn(c, .52), 56); P.add(sky);
    const G = -20;
    /* 아래 땅 · 공방 · 축제장 · 마을 · 산 */
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), M(0xffffff, { r: 1, map: fieldTex(c, [4, 4]) })); gr.rotation.x = -Math.PI / 2; gr.position.y = G; P.add(gr);
    const hg = new THREE.Group(); hg.position.set(TW[0], G, TW[1]); P.add(hg);
    const shM = M(0xffffff, { r: .6, m: .08, map: corrTex(c, [7, 12], [176, 180, 184]), side: THREE.DoubleSide });
    hg.add(arcShell(c, HR, HL * 2, Math.PI, Math.PI / 2 - SLOT, shM)); hg.add(arcShell(c, HR, HL * 2, 1.5 * Math.PI + SLOT, Math.PI / 2 - SLOT, shM));
    const pA = new THREE.Group(), pB = new THREE.Group(); hg.add(pA, pB); const rM = M(0xffffff, { r: .55, m: .1, map: corrTex(c, [2, 12], [140, 152, 166]), side: THREE.DoubleSide });
    pA.add(arcShell(c, HR + .1, HL * 2, 1.5 * Math.PI - SLOT - .04, SLOT + .04, rM, 16)); pB.add(arcShell(c, HR + .1, HL * 2, 1.5 * Math.PI, SLOT + .04, rM, 16));
    for (const s of [-1, 1]) { const e = halfDisk(c, HR, [], M(0xc8ccd0, { r: .6, side: THREE.DoubleSide })); e.rotation.y = s * Math.PI / 2; e.position.x = -s * HL; hg.add(e); }
    const inner = new THREE.Mesh(new THREE.PlaneGeometry(HL * 2, HR * 1.9), M(0x6b6a66, { r: 1 })); inner.rotation.x = -Math.PI / 2; inner.position.y = .03; hg.add(inner);
    const wlk = at(box(9, 2.6, 2, M(0x8d8d8d, { r: .6 })), -HL - 4.5, 1.3, -5); hg.add(wlk);
    const fest = festival(c, 16, 1); fest.position.set(58, G, -36); P.add(fest);
    const vil = village(c, 30); vil.position.set(26, G, 44); P.add(vil); const vil2 = village(c, 14); vil2.position.set(-30, G, 30); P.add(vil2);
    const mtn = bigMountain(c); mtn.position.set(29, G, -64); P.add(mtn);
    const mtn2 = bigMountain(c, 26, 30, 7); mtn2.position.set(-40, G, -52); P.add(mtn2);
    const ring = mountainRing(c, 57, 30, ['rgba(70,80,110,0)', 'rgba(74,86,118,.95)', 'rgba(56,66,90,1)'], 5); ring.position.y = G + 11; P.add(ring);
    const mists = []; for (let i = 0; i < 14; i++) { const m = sprite(c, glowTex(c, '230,226,240'), 26 + rr() * 16, .2, false); m.position.set((rr() - .5) * 120, G + 2 + rr() * 3, (rr() - .5) * 120); P.add(m); mists.push(m); }
    /* 탑 몸통 (아래로) */
    const stM = M(0x9e9e9e, { r: .5, m: .3 });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) P.add(rod(c, [sx * 2.0, -.1, sz * 2.0], [sx * 4.4, G, sz * 4.4], .14, stM, 6));
    for (let k = 0; k < 5; k++) { const y0 = -k * 4, y1 = y0 - 4; const w0 = 2.0 + k * .48, w1 = 2.0 + (k + 1) * .48; for (let s = 0; s < 4; s++) { const a0 = s * Math.PI / 2; const p = (a, w, y) => [Math.cos(a) * w - Math.sin(a) * w, y, Math.sin(a) * w + Math.cos(a) * w]; P.add(rod(c, p(a0, w0, y0), p(a0 + Math.PI / 2, w1, y1), .05, stM, 4)); } }
    for (let i = 0; i < 18; i++) P.add(at(box(1.0, .06, .5, M(0x8a8a8a, { m: .3 })), Math.cos(i * 1.1) * .9, -1 - i * 1.05, Math.sin(i * 1.1) * .9));
    /* 방 바닥 · 아래 벽 · 유리 · 지붕 */
    const fl = new THREE.Mesh(new THREE.CircleGeometry(2.45, 40), M(0xffffff, { r: .8, map: plankTex(c, [2, 2], [150, 108, 72]) })); fl.rotation.x = -Math.PI / 2; P.add(fl);
    P.add(at(cyl(2.47, 2.47, .1, M(0x5d4037), 40), 0, -.06, 0));
    const lw = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.45, .9, 40, 1, true, .27, Math.PI * 2 - .54), M(0xece4d4, { r: .8, side: THREE.DoubleSide })); lw.position.y = .45; P.add(lw);
    const glassM = M(0xbfd8f0, { t: true, r: .05, op: .16, side: THREE.DoubleSide }); glassM.depthWrite = false;
    const muM = M(0x37474f, { r: .5, m: .2 });
    for (let i = 1; i < 12; i++) { const th = i * Math.PI / 6; const p = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 1.55), glassM); p.position.set(Math.sin(th) * 2.42, 1.675, Math.cos(th) * 2.42); p.rotation.y = th; P.add(p); }
    for (let i = 0; i < 12; i++) { const th = i * Math.PI / 6 + Math.PI / 12; P.add(at(box(.06, 1.6, .06, muM), Math.sin(th) * 2.44, 1.67, Math.cos(th) * 2.44)); }
    for (const y of [.9, 2.45]) { const t = new THREE.Mesh(new THREE.TorusGeometry(2.45, .04, 6, 48), muM); t.rotation.x = Math.PI / 2; t.position.y = y; P.add(t); }
    const rf = new THREE.Mesh(new THREE.ConeGeometry(2.85, 1.15, 40, 1, true), M(0xb23a2e, { r: .6, side: THREE.DoubleSide })); rf.position.y = 3.02; P.add(rf);
    const cei = new THREE.Mesh(new THREE.CircleGeometry(2.45, 40), M(0xf3ead8, { r: .9 })); cei.rotation.x = Math.PI / 2; cei.position.y = 2.47; P.add(cei);
    P.add(at(cyl(.18, .26, .16, M(0xfff3d6, { e: 0xffe0a0, ei: .8 }), 16), 0, 2.38, 0)); const lamp = new THREE.PointLight(0xffdcae, 5, 9, 1.3); lamp.position.set(0, 2.1, 0); P.add(lamp);
    /* 유리문 (남쪽) */
    const dH = new THREE.Group(); const th0 = -Math.PI / 12; dH.position.set(Math.sin(th0) * 2.42, 0, Math.cos(th0) * 2.42); P.add(dH);
    const dr = new THREE.Group(); dH.add(dr); const dw = 1.26; const dp = new THREE.Mesh(new THREE.PlaneGeometry(dw, 2.3), glassM); dp.position.set(dw / 2, 1.2, 0); dr.add(dp); dr.add(at(box(.05, 2.3, .05, muM), dw - .03, 1.2, 0)); dr.add(at(box(dw, .06, .05, muM), dw / 2, .05, 0)); dr.add(at(box(dw, .06, .05, muM), dw / 2, 2.33, 0));
    dr.add(at(box(.04, .28, .06, M(0xffd54f, { r: .3, m: .5 })), dw - .15, 1.1, -.03)); dH.rotation.y = -th0;
    const gdG = new THREE.Group(); gdG.position.set(0, 1.2, 2.4); P.add(gdG);
    const kpd = new THREE.Mesh(new THREE.PlaneGeometry(.22, .3), new THREE.MeshBasicMaterial({ map: ctex(88, 120, (g, w, h) => { g.fillStyle = '#263238'; g.fillRect(0, 0, w, h); g.fillStyle = '#80deea'; g.fillRect(8, 8, w - 16, 22); for (let k = 0; k < 9; k++) { g.fillStyle = '#b0bec5'; g.fillRect(10 + (k % 3) * 24, 40 + Math.floor(k / 3) * 24, 18, 18); } }) }));
    kpd.position.set(.75, 0, -.08); kpd.rotation.y = Math.PI; gdG.add(kpd); hit(c, gdG, 1.3, 2.2, .2, 0, 0, 0); obj('gdoor', gdG, [-.35, 1.55], '유리문', 1.8);
    /* 난간 (바깥 둥근 발코니) */
    const grT = ctex(64, 64, (g, w, h) => { g.fillStyle = '#5a5a5a'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a3a3a'; for (let i = 0; i < w; i += 8) { g.fillRect(i, 0, 3, h); g.fillRect(0, i, w, 2); } }, [10, 2]);
    const bal = new THREE.Mesh(new THREE.RingGeometry(2.45, 3.88, 48, 1), M(0xffffff, { r: .6, map: grT, side: THREE.DoubleSide })); bal.rotation.x = -Math.PI / 2; bal.position.y = -.01; P.add(bal);
    for (let i = 0; i < 32; i++) { const th = i * Math.PI / 16; P.add(at(box(.05, 1.05, .05, muM), Math.sin(th) * 3.8, .52, Math.cos(th) * 3.8)); }
    for (const y of [1.05, .55]) { const t = new THREE.Mesh(new THREE.TorusGeometry(3.8, .035, 6, 64), M(0xffd54f, { r: .4, m: .3 })); t.rotation.x = Math.PI / 2; t.position.y = y; P.add(t); }
    /* 풍속계 기둥 + 까치 둥지 (북북동, 난간 밖) */
    const thN = Math.PI * .89; const MX = Math.sin(thN) * 4.25, MZ = Math.cos(thN) * 4.25;
    P.add(at(cyl(.07, .07, 7.0, M(0x424242, { r: .5, m: .3 }), 8), MX, 1.9, MZ)); for (const y of [-.4, 1.2]) P.add(rod(c, [Math.sin(thN) * 3.8, y, Math.cos(thN) * 3.8], [MX, y + .2, MZ], .04, M(0x424242)));
    const ane = new THREE.Group(); ane.position.set(MX, 5.45, MZ); P.add(ane); for (let i = 0; i < 3; i++) { const arm = new THREE.Group(); arm.rotation.y = i * Math.PI * 2 / 3; ane.add(arm); arm.add(at(box(.5, .02, .02, M(0x9e9e9e)), .25, 0, 0)); const cup = new THREE.Mesh(new THREE.SphereGeometry(.08, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M(0xeceff1, { side: THREE.DoubleSide })); cup.rotation.z = Math.PI / 2; cup.position.set(.5, 0, 0); arm.add(cup); }
    const vane = new THREE.Group(); vane.position.set(MX, 5.1, MZ); P.add(vane); vane.add(at(box(.9, .02, .02, M(0x263238)), 0, 0, 0)); const vh = new THREE.Mesh(new THREE.ConeGeometry(.07, .2, 4), M(0xff7043)); vh.rotation.z = -Math.PI / 2; vh.position.x = .52; vane.add(vh); vane.add(at(box(.02, .22, .2, M(0x263238)), -.42, 0, 0));
    vane.rotation.y = Math.atan2(-1, 1);  /* 화살 끝(+x)이 남동쪽(+x,+z)을 가리켜요 */
    const sock = windsock(c, 1.3); sock.position.set(MX, 4.6, MZ); sock.rotation.y = Math.atan2(-1, 1) + Math.PI; P.add(sock); P.add(at(box(.4, .03, .03, M(0x424242)), MX, 4.6, MZ));
    const nestG = new THREE.Group(); nestG.position.set(MX + .02, 2.5, MZ - .05); P.add(nestG);
    const twM = M(0x5d4037, { r: .95 }), wireM = M(0xa0a0a0, { r: .35, m: .5 });
    const nb = new THREE.Mesh(new THREE.IcosahedronGeometry(.5, 1), twM); nb.scale.set(1, .75, 1); nestG.add(nb);
    for (let i = 0; i < 46; i++) { const a = rr() * 6.3, b = (rr() - .3) * 1.6; const p0 = [Math.cos(a) * .52 * Math.cos(b), Math.sin(b) * .38, Math.sin(a) * .52 * Math.cos(b)]; const p1 = [p0[0] + (rr() - .5) * .55, p0[1] + (rr() - .5) * .3, p0[2] + (rr() - .5) * .55]; nestG.add(rod(c, p0, p1, i % 6 === 0 ? .008 : .014, i % 6 === 0 ? wireM : twM, 4)); }
    const hgr = new THREE.Mesh(new THREE.TorusGeometry(.16, .01, 4, 3), wireM); hgr.position.set(.2, .32, .3); hgr.rotation.set(.3, .6, 0); nestG.add(hgr);
    const yarn = at(sph(.07, M(0xd32f2f, { r: .9 }), 8), -.28, .3, .22); nestG.add(yarn);
    const keyR = new THREE.Group(); keyR.position.set(.1, .38, .36); nestG.add(keyR); const kr = new THREE.Mesh(new THREE.TorusGeometry(.06, .008, 6, 14), wireM); keyR.add(kr); for (let i = 0; i < 3; i++) { const k = at(box(.022, .1, .006, M(0xffd54f, { r: .3, m: .6, e: 0x553300, ei: .3 })), -.03 + i * .03, -.09, 0); k.rotation.z = -.3 + i * .3; keyR.add(k); }
    const kglow = sprite(c, glowTex(c, '255,240,170'), .35, .45); kglow.position.set(.1, .38, .36); nestG.add(kglow);
    hit(c, nestG, 1.0, .9, 1.0, 0, 0, 0); obj('nest', nestG, [1.15, -2.92], '까치 둥지', 1.9);
    const mA = magpie(c, 1.25); mA.g.position.set(MX - .25, 2.86, MZ + .25); mA.g.rotation.y = yawTo(-MX, -MZ) + Math.PI; P.add(mA.g);
    const mB = magpie(c, 1.25); P.add(mB.g);
    /* 방 안 물건: 풍향 계기판(북) · 일지(북서) · 망원경(동북동) · 청소 양동이(남서) · 난로(남동) · 계단 구멍 */
    const csG = new THREE.Group(); csG.position.set(0, 0, -1.95); P.add(csG);
    csG.add(at(box(1.5, .8, .55, M(0x455a64, { r: .5 })), 0, .4, 0)); csG.add(at(box(1.5, .05, .6, M(0x263238)), 0, .82, 0));
    const vtex = ctex(256, 200, (g, w, h) => { g.fillStyle = '#10202e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4fc3f7'; g.lineWidth = 3; g.beginPath(); g.arc(128, 100, 80, 0, 7); g.stroke(); for (let d = 0; d < 360; d += 15) { const a = d * Math.PI / 180; g.beginPath(); g.moveTo(128 + Math.sin(a) * 80, 100 - Math.cos(a) * 80); g.lineTo(128 + Math.sin(a) * (d % 90 ? 72 : 64), 100 - Math.cos(a) * (d % 90 ? 72 : 64)); g.stroke(); }
      TXT(g, '북', 128, 10, 16, '#fff'); TXT(g, '동', 222, 100, 16, '#fff'); TXT(g, '남', 128, 192, 16, '#fff'); TXT(g, '서', 32, 100, 16, '#fff'); const a = 135 * Math.PI / 180; g.strokeStyle = '#ff7043'; g.lineWidth = 7; g.beginPath(); g.moveTo(128 - Math.sin(a) * 40, 100 + Math.cos(a) * 40); g.lineTo(128 + Math.sin(a) * 66, 100 - Math.cos(a) * 66); g.stroke(); });
    const vs = new THREE.Mesh(new THREE.PlaneGeometry(.62, .48), new THREE.MeshBasicMaterial({ map: vtex })); vs.position.set(-.3, 1.15, -.05); vs.rotation.x = -.25; csG.add(vs); csG.add(at(box(.66, .52, .04, M(0x212121)), -.3, 1.15, -.08)); csG.children[csG.children.length - 1].rotation.x = -.25;
    const bars = new THREE.Mesh(new THREE.PlaneGeometry(.5, .36), new THREE.MeshBasicMaterial({ map: ctex(128, 96, (g, w, h) => { g.fillStyle = '#0b1a12'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = '#69f0ae'; const v = 20 + ((i * 37) % 60); g.fillRect(8 + i * 14, h - 10 - v, 9, v); } TXT(g, '풍속', 64, 12, 13, '#b9f6ca'); }) }));
    bars.position.set(.42, 1.08, -.05); bars.rotation.x = -.25; csG.add(bars);
    obj('vane', csG, [0, -1.1], '풍향 계기판', 1.7); col(0, -1.95, .45);
    const lgG = new THREE.Group(); lgG.position.set(-1.38, 0, -1.16); P.add(lgG);
    lgG.add(at(cyl(.4, .4, .05, M(0x6d4c41), 18), 0, .75, 0)); lgG.add(at(cyl(.05, .07, .75, M(0x4e342e), 8), 0, .37, 0));
    const lb1 = at(box(.24, .025, .32, M(0xf6efdc)), -.12, .79, 0); lb1.rotation.z = .07; const lb2 = at(box(.24, .025, .32, M(0xf6efdc)), .12, .79, 0); lb2.rotation.z = -.07; lgG.add(lb1, lb2);
    lgG.add(at(cyl(.035, .035, .12, M(0xfafafa), 10), .28, .83, .15)); const hat = at(cyl(.16, .2, .1, M(0x5d4037), 14), -.2, .82, -.2); lgG.add(hat);
    obj('log', lgG, [-.8, -.7], '탑지기 일지', 1.7); col(-1.38, -1.16, .4);
    const thS = Math.atan2(58, -36); const scG = new THREE.Group(); scG.position.set(1.69, 0, -.62); P.add(scG);
    for (let i = 0; i < 3; i++) { const a = i * 2.1; scG.add(rod(c, [Math.cos(a) * .3, 0, Math.sin(a) * .3], [0, 1.1, 0], .015, M(0x37474f))); }
    const tube = new THREE.Group(); tube.position.y = 1.2; tube.rotation.y = thS + Math.PI; scG.add(tube); const tb = new THREE.Mesh(new THREE.CylinderGeometry(.05, .07, .7, 14), M(0xeceff1, { r: .4, m: .2 })); tb.rotation.x = Math.PI / 2 - .08; tube.add(tb); tube.add(at(cyl(.075, .075, .06, M(0x263238), 14), 0, .03, -.33)); tube.children[1].rotation.x = Math.PI / 2;
    obj('scope', scG, [1.05, -.55], '망원경', 1.7); col(1.69, -.62, .3);
    const pkG = new THREE.Group(); pkG.position.set(-1.19, 0, 1.42); P.add(pkG);
    pkG.add(at(cyl(.17, .14, .3, M(0x1e88e5, { r: .5 }), 14), 0, .15, 0)); const poleM = at(cyl(.02, .02, 2.1, M(0xbdbdbd, { r: .3, m: .4 }), 6), .05, 1.05, 0); poleM.rotation.z = .12; pkG.add(poleM); const sq = at(box(.3, .05, .04, M(0x212121)), .17, 2.1, 0); pkG.add(sq);
    obj('pole', pkG, [-.75, 1.0], '청소 양동이', 1.7); col(-1.19, 1.42, .28);
    const htG = new THREE.Group(); htG.position.set(1.19, 0, 1.42); P.add(htG); htG.add(at(cyl(.22, .24, .5, M(0x9e9e9e, { r: .4, m: .3 }), 16), 0, .25, 0)); htG.add(at(cyl(.16, .16, .1, M(0xff7043, { e: 0xff5722, ei: .8 }), 16), 0, .45, 0));
    const htL = new THREE.PointLight(0xff8a50, 2, 3, 1.5); htL.position.set(1.19, .7, 1.42); P.add(htL);
    obj('heater', htG, [.55, 1.1], '작은 석유난로', 1.6); col(1.19, 1.42, .3);
    const hcG = new THREE.Group(); hcG.position.set(.35, 0, .35); P.add(hcG);
    const hole = new THREE.Mesh(new THREE.PlaneGeometry(.8, .8), M(0x0d0d0d)); hole.rotation.x = -Math.PI / 2; hole.position.y = .005; hcG.add(hole);
    for (const [x, z, w, d] of [[.42, 0, .04, .84], [0, .42, .84, .04]]) { hcG.add(at(box(w, .04, d, M(0xffd54f, { m: .3 })), x, .9, z)); } for (const [x, z] of [[.42, .42], [.42, -.42], [-.42, .42]]) hcG.add(at(box(.04, .9, .04, M(0xffd54f, { m: .3 })), x, .45, z));
    const sl = new THREE.PointLight(0xffd8a0, 1.5, 3, 1.5); sl.position.set(.35, -.8, .35); P.add(sl);
    obj('back', hcG, [.35, -.5], '계단 내려가기', 1.6); col(.35, .35, .45);
    /* 김 서리면 보이는 서쪽 창유리 */
    const fgG = new THREE.Group(); fgG.position.set(-2.38, 1.65, 0); P.add(fgG);
    const fogT = ctex(300, 360, (g, w, h) => { g.fillStyle = 'rgba(225,232,238,.82)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(rr() * w, rr() * h, 1 + rr() * 2.5, 0, 7); g.fill(); }
      g.globalCompositeOperation = 'destination-out'; const L = [['3/28 새벽 바람', 34, 30], ['100m ↖북서', 100, 38], ['300m →동', 160, 38], ['600m ↑북', 220, 38], ['900m ←서', 280, 38], ['착륙: 남쪽 큰 논', 336, 28]]; for (const [t, y, s] of L) { g.font = `${s}px Jua, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.85)'; g.strokeText(t, w / 2, y); g.fillStyle = 'rgba(0,0,0,.85)'; g.fillText(t, w / 2, y); } g.globalCompositeOperation = 'source-over'; });
    const fog = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.45), new THREE.MeshBasicMaterial({ map: fogT, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); fog.rotation.y = Math.PI / 2; fgG.add(fog);
    const smudge = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.45), new THREE.MeshBasicMaterial({ map: ctex(120, 140, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.10)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(14, 20 + i * 20); g.lineTo(100, 20 + i * 20 + (rr() - .5) * 6); g.stroke(); } }), transparent: true, depthWrite: false, side: THREE.DoubleSide })); smudge.rotation.y = Math.PI / 2; smudge.position.x = .01; fgG.add(smudge);
    const stmS = sprite(c, glowTex(c, '245,248,250'), 1.2, 0, false); stmS.position.set(.4, -.2, 0); fgG.add(stmS);
    hit(c, fgG, .1, 1.4, 1.2, 0, 0, 0); obj('glass', fgG, [-1.45, 0], '서쪽 창유리', 1.7);
    /* 준호 */
    const jun = person(c, { top: 0xd84315, bot: 0x263238, hair: 0x1c1815, s: .84, shoe: 0xffffff }); jun.g.position.set(.45, 0, 3.2); jun.g.rotation.y = Math.PI; P.add(jun.g);
    const jnG = new THREE.Group(); jnG.position.set(.45, 0, 3.2); P.add(jnG); hit(c, jnG, .5, 1.5, .5, 0, .75, 0); obj('junho', jnG, [.45, 1.65], '난간의 준호', 1.9);
    const net = new THREE.Group(); jun.arms[1].add(net); net.position.set(0, -.5, .05); net.add(at(cyl(.012, .012, .7, M(0xffd54f), 6), 0, -.3, 0)); const nr = new THREE.Mesh(new THREE.TorusGeometry(.13, .01, 6, 16), M(0x43a047)); nr.position.y = -.7; nr.rotation.x = Math.PI / 2; net.add(nr);
    /* 빛 */
    const hemi = new THREE.HemisphereLight(0xb8c4e6, 0x5a4a40, .95); P.add(hemi); P.add(new THREE.AmbientLight(0xffffff, .3));
    const dl = new THREE.DirectionalLight(0xffc89a, .9); dl.position.set(40, 6, -10); P.add(dl);
    return { dr, dH, th0, jun, net, fog, stmS, mA, mB, ane, pA, pB, fest, mists, kglow, keyR, root: P.parent };
  },
  objects: {
    vane(a) { a.setFlag('vane'); a.look('풍향 계기판', `${vaneSVG()}<p>지붕 위 풍향계와 연결된 계기판이에요. 주황 화살표가 <b>바람이 불어오는 쪽</b>을 가리켜요. 눈금은 15°마다 있어요.</p>`, 'vane'); },
    log(a) { a.setFlag('log'); a.look('탑지기 일지', logSVG(), 'log'); },
    scope(a) { a.setFlag('scope'); a.look('망원경으로 본 축제장', `${scopeSVG()}<p>동북동쪽 멀리 축제장! 열기구들이 불을 밝히며 부풀고 있어요. 무대 앞에서 <b>이모</b>가 손을 흔들어요. 남쪽 큰 논에는 하얀 ✕ 표시가 있어요.</p>`, 'scope'); },
    heater(a) { a.toast('탑지기 할아버지의 작은 석유난로예요. 방 안이 따뜻해요. 그래서 창유리 바깥쪽은 차갑고 안쪽은…?', 2600); },
    back(a) { a.toast('철제 계단을 빙글빙글 내려가요.', 1000); setTimeout(() => a.goRoom(0), 400); },
    pole(a) { if (a.flag('pole')) { a.toast('양동이에는 걸레만 남았어요.', 1400); return; } a.setFlag('pole'); a.done('pole'); a.give('pole', '창문 닦는 긴 장대(2 m)를 챙겼어요. 끝에 무엇이든 끼울 수 있어요.'); },
    glass(a, sel) {
      if (a.flag('fog')) { a.look('김 서린 창유리', `${fogSVG()}<p>탑지기 할아버지가 손가락으로 적어 둔 <b>높이별 바람 표</b>예요. 화살표는 바람이 <b>흘러가는 쪽</b>이에요.</p>`, 'fog'); return; }
      if (sel === 'thermos') { a.take('thermos'); a.setFlag('fog'); a.done('glass'); a.good(); const r = a.refsOf(1); if (r) r.fe = 0;
        a.toast('보온병 뚜껑을 열자 하얀 김이 차가운 유리에 닿아 뿌옇게 서렸어요. 손가락 글씨가 나타나요!', 3000);
        setTimeout(() => a.look('김 서린 창유리', `${fogSVG()}<p>따뜻한 김(수증기)이 차가운 유리에 닿아 작은 물방울로 맺혔어요. 이것을 <b>응결</b>이라고 해요. 손가락이 지나간 자리만 물방울이 다르게 맺혀 글씨가 보여요!</p><p>탑지기 할아버지의 <b>높이별 바람 표</b>예요. 화살표는 바람이 <b>흘러가는 쪽</b>이에요.</p>`, 'fog'), 1300); return; }
      if (sel) { a.wrongItem(); return; }
      a.setFlag('glassSeen'); a.toast('차가운 서쪽 창유리예요. 손가락으로 쓴 것 같은 얼룩이 희미하게 있는데 읽을 수가 없어요. 입김만으로는 너무 작아요.', 3000);
    },
    gdoor(a) {
      if (a.flag('gdoor')) { a.toast('유리문이 열려 있어요. 난간으로 나갈 수 있어요. 아래를 보면 아찔해요!', 1800); return; }
      a.lock({ type: 'dial', title: '유리문 번호 자물쇠', intro: '<p>문에 붙은 쪽지: “번호는 <b>지금 바람이 불어오는 방향의 각도</b>. 북쪽 0°에서 <b>시계 방향</b>으로 잰 세 자리 수. — 탑지기”</p>',
        wheels: [['0', '1', '2', '3'], ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']], answer: ['1', '3', '5'],
        no: '삐— 아니에요. 북쪽 0°에서 시계 방향으로 재요. 동쪽은 90°, 남쪽은 180°예요. 화살표는 그 사이 딱 가운데!',
        ok: '삐빅! 유리문이 열렸어요.', onSolve: () => { a.setFlag('gdoor'); a.done('gdoor'); const r = a.refsOf(1); if (r) r.de = 0; setTimeout(() => a.toast('찬바람이 휘잉— 들어와요. 준호가 덜덜 떨며 난간을 꼭 잡고 있어요.', 2800), 1300); } });
    },
    junho(a) {
      if (!a.flag('gdoor')) { a.setFlag('junhoSeen'); a.toast('유리문 밖 난간에 붉은 점퍼를 입은 아이… <b>준호</b>다! 유리를 똑똑 두드려요. “문 좀 열어 줘! 닫히자마자 잠겼어. 밖에서는 안 열려!”', 3600); return; }
      if (!a.flag('junho')) { a.setFlag('junho'); a.done('junho');
        a.look('준호의 이야기', '<div class="paper" style="line-height:1.75">“고마워… 무서워서 죽는 줄 알았어. 그런데 나 <b>도둑 아니야!</b><br>어제 저녁에 공방 창문으로 <b>까치 두 마리</b>가 들어가더니, 반짝이는 <b>철사 고리</b>를 물고 이 탑으로 날아갔어. 아빠한테 말했는데 안 믿어서, 새벽에 혼자 확인하러 왔지. 배지는 창문을 들여다보다가 떨어뜨렸나 봐.<br>저기 풍속계 기둥 좀 봐! 저게 까치 둥지야. 이 잠자리채로 꺼내 보려 했는데 너무 짧아. 그리고… 높은 데는 너무 무서워.”</div><p class="small">준호가 잠자리채를 건네줘요. 쪽지의 얼룩진 낱말은 ‘<b>까치</b>’였어요!</p>', 'junho');
        a.give('net', '준호의 잠자리채를 받았어요.'); return; }
      a.toast(a.flag('keys') ? '준호: “찾았다! 역시 까치였어. 같이 내려가서 도울게!”' : '준호: “둥지는 난간 밖이라 손이 안 닿아. 더 긴 막대가 있으면 좋을 텐데…”', 2600);
    },
    nest(a, sel) {
      if (a.flag('keys')) { a.toast('까치 둥지예요. 알 4개는 그대로 두었어요. 까치 부부가 둥지로 돌아왔어요.', 2200); return; }
      if (!a.flag('gdoor')) { a.toast('유리 너머 풍속계 기둥에 커다란 둥지가 있어요. 나뭇가지 사이로 뭔가 반짝여요! 유리문을 열고 나가야 해요.', 3000); return; }
      const S = a.S; if (S && Math.hypot(S.x, S.z) < 2.6) { a.toast('난간으로 나가서 해야 해요.', 1600); return; }
      if (sel === 'longnet') { a.take('longnet'); a.setFlag('keys'); a.done('nest'); a.good();
        a.toast('긴 뜰채를 쭉 뻗어… 둥지는 망가뜨리지 않고 철사 고리 열쇠 꾸러미만 살짝 건져 냈어요!', 3200);
        setTimeout(() => { a.give('keys', '지붕·가스·큰 문 열쇠 꾸러미를 찾았어요!'); a.look('까치 둥지 속', `${nestSVG()}<p>범인은 <b>까치</b>였어요! 까치는 둥지를 튼튼하게 지으려고 나뭇가지와 함께 <b>철사·옷걸이</b>까지 물어 와요. 빨간 털실과 옷걸이도 여기 있네요. 둥지 안에는 <b>알 4개</b>가 있어서 둥지는 그대로 두기로 했어요.</p><p class="small">준호는 범인이 아니라, 먼저 범인을 알아챈 친구였어요.</p>`, 'nest'); }, 1300); return; }
      if (sel === 'net') { a.toast('잠자리채가 짧아서 둥지까지 닿지 않아요. 더 긴 막대에 끼우면…?', 2400); return; }
      if (sel === 'pole') { a.toast('장대만으로는 열쇠를 건질 수 없어요. 끝에 잠자리채를 끼우면…?', 2400); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('난간 밖 1.5 m쯤에 까치 둥지가 있어요. 철사 고리에 꿴 열쇠가 반짝여요! 손은 안 닿아요.', 2800);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.dr) return;
    r.ane.rotation.y += dt * 5;
    r.mists.forEach((m, i) => { m.position.x += Math.sin(tt * .05 + i) * dt * .3; });
    const roof = a.flag('roof'); r.pA.rotation.x = roof ? -(SLOT + .08) : 0; r.pB.rotation.x = roof ? SLOT + .08 : 0;
    r.fest.userData.bals.forEach((b, i) => { if (b.userData.glow) b.userData.glow.material.opacity = .35 + .35 * Math.max(0, Math.sin(tt * 2 + b.userData.ph)); });
    /* 까치: 하나는 둥지 위, 하나는 탑 주위를 빙글 */
    r.mA.head.rotation.y = Math.sin(tt * 1.7) * .6; r.mA.tail.rotation.x = -.18 + Math.sin(tt * 3) * .08;
    const ang = tt * .45; r.mB.g.position.set(Math.cos(ang) * 7.5, 3.2 + Math.sin(tt * .9) * .8, Math.sin(ang) * 7.5); r.mB.g.rotation.y = -ang; r.mB.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * Math.sin(tt * 14) * .7);
    /* 유리문 */
    const open = a.flag('gdoor'); if (open) { if (r.de === undefined) r.de = 9; r.de += dt; r.dr.rotation.y = -1.45 * sm(r.de, 0, .9); }
    /* 김 서림 */
    if (a.flag('fog')) { if (r.fe === undefined) r.fe = 9; r.fe += dt; r.fog.material.opacity = .92 * sm(r.fe, .1, 1.4); r.stmS.material.opacity = .35 * (1 - sm(r.fe, .5, 3)); }
    /* 준호 */
    const J = r.jun;
    if (a.flag('keys')) { J.g.visible = false; }
    else if (!open) { J.g.position.set(.45, 0, 3.15); J.g.rotation.y = Math.PI; J.arms[0].rotation.x = -1.7 + Math.max(0, Math.sin(tt * 7)) * .35; J.arms[1].rotation.x = 0; r.net.visible = true; }
    else { J.g.position.set(.9, 0, 3.15); J.g.rotation.y = yawTo(.4, -1) + Math.PI; J.arms[0].rotation.x = a.flag('junho') ? -2.3 : -.4; J.arms[1].rotation.x = a.flag('junho') ? 0 : -.3; r.net.visible = !a.flag('junho'); }
    if (!a.flag('keys')) r.kglow.material.opacity = .25 + .25 * Math.max(0, Math.sin(tt * 3)); else { r.kglow.visible = false; r.keyR.visible = false; }
    /* 유리 벽 통과 막기 (문이 열리면 문 쪽으로만) */
    const S = a.S; if (S) { const d = Math.hypot(S.x, S.z), th = Math.atan2(S.x, S.z); const inSec = open && Math.abs(th) < .3; if (r.side === undefined) r.side = d > 2.45 ? 1 : 0;
      if (!inSec && d > 2.08 && d < 2.85) { const tg = r.side ? 2.85 : 2.08; S.x *= tg / d; S.z *= tg / d; }
      let nd = Math.hypot(S.x, S.z); if (nd > 3.25) { S.x *= 3.25 / nd; S.z *= 3.25 / nd; nd = 3.25; } r.side = nd > 2.45 ? 1 : 0; }
  },
};
/* ================= 방 3: 하늘을 나는 구름고래 바구니 ================= */
const mapSVG = () => { const X = x => 70 + x * 40, Y = y => 340 - y * 40; let s = '<rect width="520" height="420" fill="#eef3e2"/>';
  for (let i = 0; i <= 12; i++) s += `<line x1="${30 + i * 40}" y1="20" x2="${30 + i * 40}" y2="380" stroke="#d5dcc4"/>`; for (let j = 0; j <= 9; j++) s += `<line x1="30" y1="${20 + j * 40}" x2="510" y2="${20 + j * 40}" stroke="#d5dcc4"/>`;
  s += `<path d="M30 352 C110 330 170 362 250 342 S390 330 510 346" stroke="#5f8fb8" stroke-width="7" fill="none"/>`;
  const cx = X(.5), cy = Y(4.1); [[120, 70, '200'], [92, 54, '400'], [64, 38, '600'], [34, 22, '800']].forEach(([rx, ry, t], i) => { s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx * .62}" ry="${ry * .9}" fill="${['#d9d2a8', '#cdb98a', '#b89a6a', '#a07c52'][i]}" stroke="#7a5a32" stroke-width="1.5"/><text x="${cx + rx * .62 - 30}" y="${cy + 4}" font-size="11" fill="#5d4037">${t}</text>`; });
  s += `<text x="${cx}" y="${cy - 2}" font-size="16" text-anchor="middle" fill="#3e2723">▲</text><text x="${cx}" y="${cy + 16}" font-size="11" text-anchor="middle" fill="#3e2723">800 m 산</text>`;
  const hx = X(7.4), hy = Y(2.2); [[70, 46, '200'], [40, 26, '400']].forEach(([rx, ry, t], i) => { s += `<ellipse cx="${hx}" cy="${hy}" rx="${rx}" ry="${ry}" fill="${['#e3dcb4', '#d2c294'][i]}" stroke="#8d6e3e" stroke-width="1.2"/><text x="${hx - rx + 4}" y="${hy + 4}" font-size="10" fill="#5d4037">${t}</text>`; });
  s += `<rect x="${X(0) - 16}" y="${Y(0) - 12}" width="32" height="20" rx="10" fill="#90a4ae"/><text x="${X(0)}" y="${Y(0) + 26}" font-size="13" text-anchor="middle" fill="#263238">공방(출발)</text>`;
  s += `<rect x="${X(6) - 22}" y="${Y(4) - 16}" width="44" height="30" fill="#9ccc65" stroke="#33691e"/><path d="M${X(6)} ${Y(4) - 16} l0 -22 l14 6 l-14 6" stroke="#c62828" fill="#e53935" stroke-width="2"/><text x="${X(6)}" y="${Y(4) + 30}" font-size="14" text-anchor="middle" fill="#1b5e20">축제장</text>`;
  s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(6)}" y2="${Y(0)}" stroke="#e65100" stroke-dasharray="5 5" stroke-width="2"/><line x1="${X(6)}" y1="${Y(0)}" x2="${X(6)}" y2="${Y(4)}" stroke="#e65100" stroke-dasharray="5 5" stroke-width="2"/>`;
  s += `<text x="${X(3)}" y="${Y(0) - 8}" font-size="12" text-anchor="middle" fill="#e65100">6 cm</text><text x="${X(6) + 8}" y="${Y(2)}" font-size="12" fill="#e65100">4 cm</text>`;
  s += '<g transform="translate(470 60)"><circle r="24" fill="#fff" stroke="#455a64"/><path d="M0 -20 L7 4 L0 -2 L-7 4 Z" fill="#c62828"/><text y="-28" font-size="13" text-anchor="middle" fill="#c62828">북</text></g>';
  s += `<rect x="300" y="392" width="80" height="6" fill="#263238"/><rect x="340" y="392" width="40" height="6" fill="#fff" stroke="#263238"/><text x="300" y="414" font-size="11" fill="#263238">0</text><text x="332" y="414" font-size="11" fill="#263238">500 m</text><text x="378" y="414" font-size="11" fill="#263238">1 km</text><text x="400" y="400" font-size="12" fill="#263238">(1 cm = 500 m, 한 칸 1 cm)</text>`;
  s += '<text x="40" y="408" font-size="13" fill="#263238">등고선 숫자 = 땅의 높이</text>';
  return SV('0 0 520 420', 500, s, '#eef3e2'); };
const guideSVG = () => { let s = '<rect width="480" height="360" fill="#f7f4e8"/>'; for (let i = 0; i <= 12; i++) s += `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="360" stroke="#e5e0cc"/>`; for (let j = 0; j <= 9; j++) s += `<line x1="0" y1="${j * 40}" x2="480" y2="${j * 40}" stroke="#e5e0cc"/>`;
  s += '<rect x="215" y="155" width="50" height="30" fill="#8d6e63"/><text x="240" y="175" font-size="13" text-anchor="middle" fill="#fff">무대</text>';
  s += '<rect x="200" y="30" width="80" height="60" fill="#e8f5e9" stroke="#66bb6a"/>' + [0, 1, 2, 3].map(i => [0, 1].map(j => `<circle cx="${214 + i * 18}" cy="${46 + j * 26}" r="6" fill="#43a047"/><rect x="${213 + i * 18}" y="${52 + j * 26}" width="2" height="6" fill="#5d4037"/>`).join('')).join('') + '<text x="240" y="24" font-size="16" text-anchor="middle" fill="#c62828">가</text>';
  s += [[46, 22], [36, 16], [26, 11], [16, 6]].map(([rx, ry]) => `<ellipse cx="100" cy="280" rx="${rx}" ry="${ry}" fill="none" stroke="#8d6e3e" stroke-width="2"/>`).join('') + '<text x="100" y="240" font-size="16" text-anchor="middle" fill="#c62828">나</text>';
  s += '<rect x="330" y="135" width="100" height="70" fill="#efe6c6" stroke="#a1887f"/>' + [0, 1, 2].map(i => [0, 1].map(j => `<path d="M${345 + i * 30} ${152 + j * 30} l0 8 M${341 + i * 30} ${156 + j * 30} l8 0" stroke="#6d8f3f" stroke-width="2"/>`).join('')).join('') + '<text x="380" y="128" font-size="16" text-anchor="middle" fill="#c62828">다</text>';
  s += '<rect x="330" y="260" width="100" height="70" fill="#efe6c6" stroke="#a1887f"/>' + [0, 1, 2].map(i => `<path d="M${345 + i * 30} ${287} l0 8 M${341 + i * 30} ${291} l8 0" stroke="#6d8f3f" stroke-width="2"/>`).join('') + '<line x1="310" y1="250" x2="450" y2="340" stroke="#455a64" stroke-width="3"/><text x="360" y="320" font-size="18">⚡</text><text x="380" y="254" font-size="16" text-anchor="middle" fill="#c62828">라</text>';
  s += '<line x1="265" y1="170" x2="330" y2="170" stroke="#e65100" stroke-dasharray="4 4" stroke-width="2"/><text x="297" y="164" font-size="11" text-anchor="middle" fill="#e65100">3 cm</text>';
  s += '<g transform="translate(46 46)"><circle r="26" fill="#fff" stroke="#455a64"/><path d="M-22 0 L2 -7 L-4 0 L2 7 Z" fill="#c62828"/><text x="-36" y="5" font-size="13" text-anchor="middle" fill="#c62828">북</text></g>';
  s += '<rect x="20" y="330" width="80" height="6" fill="#263238"/><rect x="60" y="330" width="40" height="6" fill="#fff" stroke="#263238"/><text x="16" y="352" font-size="10" fill="#263238">0</text><text x="50" y="352" font-size="10" fill="#263238">200 m</text><text x="92" y="352" font-size="10" fill="#263238">400 m</text>';
  s += '<g font-size="11" fill="#263238"><text x="130" y="318">범례:</text><path d="M168 312 l0 8 M164 316 l8 0" stroke="#6d8f3f" stroke-width="2"/><text x="178" y="318">논</text><circle cx="204" cy="314" r="5" fill="#43a047"/><text x="212" y="318">과수원</text><text x="250" y="318">⚡ 송전선</text><ellipse cx="164" cy="340" rx="10" ry="5" fill="none" stroke="#8d6e3e"/><text x="178" y="344">등고선(촘촘할수록 가파름)</text></g>';
  return SV('0 0 480 360', 440, s, '#f7f4e8'); };
const T3 = [300, -200], STG = [300, -260];
const ALT0 = 26, ALT1 = 42, ALT2 = 12;
function terrainTex(c) {
  const PX = x => (x + 110) / 520 * 1024, PY = z => (z + 370) / 480 * 1024;
  return c.ctex(1024, 1024, (g, w, h) => {
    const cols = ['#9c8a62', '#7fa04f', '#b3ab78', '#5f7f3e', '#a99668', '#8fae5c', '#c2b688'];
    g.fillStyle = '#8b9a5a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { const x = rr() * w, y = rr() * h, fw = 14 + rr() * 46, fh = 10 + rr() * 34; g.fillStyle = cols[i % cols.length]; g.fillRect(x, y, fw, fh); g.strokeStyle = 'rgba(70,60,40,.25)'; g.lineWidth = 1; g.strokeRect(x, y, fw, fh); }
    g.fillStyle = 'rgba(60,90,40,.55)'; g.beginPath(); g.ellipse(PX(10), PY(-85), 100, 100, 0, 0, 7); g.fill();
    g.strokeStyle = '#5f8fb8'; g.lineWidth = 9; g.beginPath(); [[-110, 40], [-40, 25], [40, 35], [120, 15], [200, 30], [260, 5], [330, 25], [410, 10]].forEach(([x, z], i) => i ? g.lineTo(PX(x), PY(z)) : g.moveTo(PX(x), PY(z))); g.stroke();
    g.strokeStyle = 'rgba(220,215,200,.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(PX(-110), PY(60)); g.lineTo(PX(410), PY(55)); g.stroke(); g.beginPath(); g.moveTo(PX(280), PY(110)); g.lineTo(PX(285), PY(-370)); g.stroke();
    g.fillStyle = '#86a34e'; g.fillRect(PX(275), PY(-280), PX(325) - PX(275), PY(-240) - PY(-280));
    g.fillStyle = '#c9b98a'; g.fillRect(PX(282), PY(-214), PX(318) - PX(282), PY(-186) - PY(-214));
    g.fillStyle = '#bfae7e'; g.fillRect(PX(222), PY(-212), PX(258) - PX(222), PY(-180) - PY(-212));
    g.fillStyle = '#6f9a48'; g.fillRect(PX(345), PY(-275), PX(375) - PX(345), PY(-245) - PY(-275));
  });
}
function instTrees(c, pts, col, s = 1) { const { THREE, M } = c; const geo = new THREE.IcosahedronGeometry(.9 * s, 0); geo.translate(0, 1.1 * s, 0); const im = new THREE.InstancedMesh(geo, M(col, { r: .9 }), pts.length); const m4 = new THREE.Matrix4();
  pts.forEach(([x, z, k], i) => { const sc = k || 1; m4.makeScale(sc, sc * 1.2, sc); m4.setPosition(x, 0, z); im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; return im; }
function instHouses(c, pts) { const { THREE, M } = c; const g = new THREE.Group(); const wg = new THREE.BoxGeometry(1, .7, .8); wg.translate(0, .35, 0); const rg = new THREE.ConeGeometry(.75, .5, 4); rg.rotateY(Math.PI / 4); rg.translate(0, .95, 0);
  const wm = new THREE.InstancedMesh(wg, M(0xffffff, { r: .9 }), pts.length), rm = new THREE.InstancedMesh(rg, M(0xffffff, { r: .8 }), pts.length); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color();
  const wc = [0xf5f0e6, 0xe8dcc8, 0xdfe6ea], rc = [0xb23a2e, 0x3a5f8c, 0x4f7a3a, 0x8d5a3a];
  pts.forEach(([x, z], i) => { e.set(0, rr() * 3, 0); q.setFromEuler(e); m4.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(1, 1, 1)); wm.setMatrixAt(i, m4); rm.setMatrixAt(i, m4); wm.setColorAt(i, col.setHex(wc[i % 3])); rm.setColorAt(i, col.setHex(rc[i % 4])); });
  g.add(wm, rm); return g; }
const room3 = {
  id: 'sky', name: '하늘을 나는 구름고래',
  bounds: { type: 'rect', hw: 1.15, hd: .85 },
  start: { x: 0, z: .1, yaw: -Math.PI / 2 },
  backStart: { x: 0, z: .1, yaw: -Math.PI / 2 },
  bg: 0xc4b7b8, exposure: 1.2, models: [], decoys: ['sand'],
  sparkY: { map: 1.45, alt: 1.45, radio3: 1.55, imo: 2.0, junho3: 1.8, sand: 1.25 },
  intro: '구름고래가 하늘로 떠올랐어요! 이모: “오늘은 네가 길잡이(항법사)야. 열기구는 운전대가 없어. 높이를 바꿔서 바람을 골라 타야 해!”',
  hints: [
    '바구니 앞쪽의 지도와, 탑 유리창의 높이별 바람 표(📒 수첩)를 같이 봐요. 열기구는 높이를 바꿔서, 그 높이에 부는 바람을 타고 방향을 바꿔요.',
    '축제장은 공방에서 동쪽으로 3 km, 북쪽으로 2 km예요. 그런데 공방 바로 북쪽에는 800 m 산(등고선)이 있으니 동쪽으로 먼저! 동쪽으로 부는 바람은 300 m, 북쪽으로 부는 바람은 600 m예요. 착륙장 안내도는 방위표의 ‘북’이 왼쪽을 가리켜요.',
    '고도계는 첫째 300 m, 둘째 600 m. 도착하면 본부 무전기: ① 다(넓은 빈 논) ② 3 cm × 200 m = 600 m ③ 북이 왼쪽이면 오른쪽은 남쪽 → 남쪽.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 39;
    const P = scene; const W = new THREE.Group(); P.add(W);
    const sky = skySphere(c, skyDawn(c, .86), 55); P.add(sky);
    const sunG = new THREE.Group(); P.add(sunG); const sunH = sprite(c, glowTex(c, '255,214,150'), 34, .75); sunG.add(sunH); const sunD = sprite(c, glowTex(c, '255,250,230'), 6.5, 1); sunG.add(sunD);
    const ring = mountainRing(c, 60, 26, ['rgba(120,110,140,0)', 'rgba(126,118,146,.9)', 'rgba(104,100,124,1)'], 11); P.add(ring);
    /* 땅 (1:10) */
    const tr = new THREE.Mesh(new THREE.PlaneGeometry(520, 480), M(0xffffff, { r: 1, map: terrainTex(c) })); tr.rotation.x = -Math.PI / 2; tr.position.set(150, 0, -130); W.add(tr);
    const mtn = bigMountain(c, 48, 85, 5); mtn.position.set(10, 0, -85); W.add(mtn);
    for (const [x, z, r, h, sd] of [[335, -100, 26, 22, 8], [268, -128, 22, 15, 9], [250, -318, 22, 17, 12], [-60, -20, 30, 24, 14], [120, -60, 26, 16, 16], [420, -60, 34, 26, 18]]) { const hl = bigMountain(c, r, h, sd); hl.position.set(x, 0, z); W.add(hl); }
    const hgM = new THREE.Group(); hgM.position.set(0, 0, 0); W.add(hgM); const shM = M(0xc8ccd0, { r: .6, side: THREE.DoubleSide });
    hgM.add(arcShell(c, 1.1, 2.8, Math.PI, Math.PI / 2 - SLOT, shM, 16)); hgM.add(arcShell(c, 1.1, 2.8, 1.5 * Math.PI + SLOT, Math.PI / 2 - SLOT, shM, 16));
    const tw = towerModel(c); tw.scale.setScalar(.1); tw.position.set(-2.4, 0, -.2); W.add(tw);
    const tp = []; for (let i = 0; i < 700; i++) { const a = rr() * 6.28, d = 20 + rr() * 50; const x = 10 + Math.cos(a) * d * 1.0, z = -85 + Math.sin(a) * d; tp.push([x, z, .8 + rr() * .7]); }
    for (let i = 0; i < 500; i++) { const x = -100 + rr() * 500, z = -360 + rr() * 460; if (Math.hypot(x - T3[0], z - T3[1]) < 40 || Math.hypot(x - STG[0], z - STG[1]) < 34) continue; if (Math.hypot(x - 10, z + 85) < 50) continue; tp.push([x, z, .6 + rr() * .6]); }
    W.add(instTrees(c, tp, 0x4f7a3a));
    const orch = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) orch.push([347 + i * 4.5, -273 + j * 4, .55]); W.add(instTrees(c, orch, 0x6aa84f, .8));
    const hs = []; for (const [vx, vz, n, R] of [[-30, 34, 40, 16], [150, 48, 50, 20], [330, -310, 30, 14], [70, -10, 18, 10], [400, 40, 26, 14], [200, -250, 16, 10]]) for (let i = 0; i < n; i++) { const a = rr() * 6.28, d = rr() * R; hs.push([vx + Math.cos(a) * d, vz + Math.sin(a) * d * .7]); }
    W.add(instHouses(c, hs));
    /* 축제장 (무대 주변 열기구들) */
    const fest = festival(c, 26, .35, { bs: 1.1 }); fest.position.set(STG[0], 0, STG[1] + 5); W.add(fest);
    /* 해돋이 착륙장 (다) · 송전선 (라) */
    const xM = M(0xffffff, { r: .6 }); for (const r0 of [.6, -.6]) { const b = at(box(9, .08, .9, xM), T3[0], .05, T3[1]); b.rotation.y = r0; W.add(b); }
    for (let i = 0; i < 4; i++) { const z = -240 + i * 24; const tg = new THREE.Group(); tg.position.set(236 + i * 2, 0, z); W.add(tg); tg.add(at(new THREE.Mesh(new THREE.ConeGeometry(.9, 6, 4, 1, true), M(0x9e9e9e, { t: true, r: .5, side: THREE.DoubleSide, op: .9 })), 0, 3, 0)); tg.add(at(box(3.2, .12, .12, M(0x757575)), 0, 5.4, 0)); }
    { const pts = []; for (let i = 0; i <= 3; i++) pts.push(new THREE.Vector3(236 + i * 2, 5.4, -240 + i * 24)); for (const dx of [-1.5, 1.5]) W.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(p => p.clone().add(new THREE.Vector3(dx, 0, 0)))), new THREE.LineBasicMaterial({ color: 0x333333 }))); }
    /* 내려앉을 때만 보이는 사람들 (실제 크기) */
    const LS = new THREE.Group(); LS.position.set(T3[0], 0, T3[1]); W.add(LS); LS.visible = false;
    const crowd = []; const tops = [0xffb300, 0x43a047, 0x1e88e5, 0xec407a, 0x8e24aa, 0xfafafa];
    for (let i = 0; i < 9; i++) { const p = person(c, { top: tops[i % tops.length], bot: 0x37474f, hair: [0x1c1815, 0x4e342e, 0x212121][i % 3], s: i % 3 === 2 ? .8 : 1 }); const a = -1.2 + i * .32; p.g.position.set(Math.cos(a) * 9, 0, Math.sin(a) * 9 - 4); p.g.rotation.y = yawTo(-Math.cos(a), -Math.sin(a) + .4) + Math.PI; LS.add(p.g); crowd.push(p); }
    const dad = person(c, { top: 0xd84315, bot: 0x263238, hair: 0x1c1815, beard: 0x2b1d14, cap: 0xbf360c }); dad.g.position.set(6, 0, 5); LS.add(dad.g);
    const gpa = person(c, { top: 0x6d4c41, bot: 0x4e342e, hair: 0xdedede, grey: true, glasses: true }); gpa.g.position.set(-5, 0, 6); LS.add(gpa.g);
    const truck = new THREE.Group(); truck.position.set(-9, 0, -3); truck.rotation.y = .5; LS.add(truck); truck.add(at(box(4.6, 1.2, 1.9, M(0xfafafa, { r: .45 })), 0, 1.0, 0)); truck.add(at(box(2.7, .4, 1.92, M(0x2b66b8)), -.9, 1.2, 0));
    for (let i = 0; i < 5; i++) { const fg = new THREE.Group(); fg.position.set(-12 + i * 6, 0, -9); LS.add(fg); fg.add(at(cyl(.04, .04, 3, M(0xeeeeee), 6), 0, 1.5, 0)); const fl = new THREE.Mesh(new THREE.PlaneGeometry(.9, .6), M([0xe53935, 0xfdd835, 0x2b66b8, 0x43a047, 0xff7043][i], { side: THREE.DoubleSide })); fl.position.set(.45, 2.7, 0); fg.add(fl); }
    /* 주변 하늘의 다른 열기구들 (실제 크기) */
    const AB = new THREE.Group(); P.add(AB); const abs = [];
    const pal = [['#e53935', '#fdd835'], ['#43a047', '#ffffff'], ['#8e24aa', '#ff9800'], ['#1e88e5', '#fdd835', '#e53935'], ['#ff7043', '#ffffff'], ['#00897b', '#ffeb3b'], ['#f06292', '#ffffff'], ['#d84315', '#ffcc80']];
    [[-22, 3, -26], [28, -6, -34], [-34, 9, 10], [16, 12, 30], [44, -3, 6], [-10, -12, 36], [24, 16, -14], [-40, -6, -14]].forEach(([x, y, z], i) => { const b = miniBalloon(c, envTex(c, { cols: pal[i], gores: 12, band: i % 3 === 0 ? '#ffffff' : null, fox: i === 7 }), .75); b.position.set(x, y - 6, z); b.userData.base = [x, y - 6, z]; b.userData.ph = i * 1.3; AB.add(b); abs.push(b); });
    /* 바구니 · 풍선 · 이모 · 준호 */
    const rig = basketRig(c, { w: 2.2, d: 1.6, fy: 2.55, part: false }); P.add(rig.g);
    const envM = envelope(c, envTex(c, { whale: true }), 1.0, 40); envM.position.y = 3.05; P.add(envM);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) P.add(rod(c, [sx * .42, 2.55, sz * .42], [sx * .68, 3.08, sz * .68], .012, M(0x5d4037)));
    const inGlow = new THREE.PointLight(0xffa860, 0, 12, 1.2); inGlow.position.set(0, 6, 0); P.add(inGlow);
    const imo = person(c, { top: 0x26575f, bot: 0x37474f, hair: 0x2b1d14, pony: 0xffd54f, shoe: 0x5d4037 }); imo.g.position.set(-.85, 0, -.48); imo.g.rotation.y = yawTo(1, .6) + Math.PI; P.add(imo.g);
    const jun = person(c, { top: 0xd84315, bot: 0x263238, hair: 0x1c1815, s: .84, shoe: 0xffffff }); jun.g.position.set(.8, 0, -.62); jun.g.rotation.y = yawTo(.2, 1) + Math.PI; P.add(jun.g);
    const imG = new THREE.Group(); imG.position.set(-.85, 0, -.48); P.add(imG); hit(c, imG, .45, 1.6, .45, 0, .8, 0); obj('imo', imG, [-.4, -.1], '이모', 1.5); col(-.85, -.48, .2);
    const jnG = new THREE.Group(); jnG.position.set(.8, 0, -.62); P.add(jnG); hit(c, jnG, .4, 1.3, .4, 0, .65, 0); obj('junho3', jnG, [.4, -.1], '준호', 1.5); col(.8, -.62, .2);
    const mpG = new THREE.Group(); mpG.position.set(1.13, 1.08, .45); P.add(mpG);
    mpG.add(at(box(.03, .42, .32, M(0x8d6e63)), 0, 0, 0)); const mpp = new THREE.Mesh(new THREE.PlaneGeometry(.29, .38), new THREE.MeshBasicMaterial({ map: ctex(128, 168, (g, w, h) => { g.fillStyle = '#eef3e2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8d6e3e'; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(34, 60, 26 - i * 6, 20 - i * 5, 0, 0, 7); g.stroke(); } g.strokeStyle = '#5f8fb8'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 140); g.bezierCurveTo(40, 130, 80, 150, 128, 136); g.stroke(); g.fillStyle = '#e53935'; g.fillRect(96, 70, 10, 8); TXT(g, '항공 지도', 64, 14, 15, '#263238'); }) }));
    mpp.position.x = -.02; mpp.rotation.y = -Math.PI / 2; mpG.add(mpp); obj('map', mpG, [.5, .25], '항공 지도', 1.5);
    const alG = new THREE.Group(); alG.position.set(1.13, 1.1, -.12); P.add(alG);
    alG.add(at(box(.08, .2, .34, M(0x263238, { r: .4 })), 0, 0, 0)); const ald = new THREE.Mesh(new THREE.PlaneGeometry(.3, .16), new THREE.MeshBasicMaterial({ map: ctex(128, 64, (g, w, h) => { g.fillStyle = '#0a1a14'; g.fillRect(0, 0, w, h); TXT(g, '고도', 30, 18, 15, '#80cbc4'); TXT(g, '300 m', 84, 40, 24, '#69f0ae'); }) }));
    ald.position.x = -.045; ald.rotation.y = -Math.PI / 2; alG.add(ald); obj('alt', alG, [.45, -.1], '고도계와 버너 손잡이', 1.5);
    const rdG = new THREE.Group(); rdG.position.set(.05, 1.15, .82); P.add(rdG); rdG.add(at(box(.12, .24, .07, M(0x212121, { r: .5 })), 0, .1, 0)); rdG.add(at(cyl(.008, .008, .2, M(0x111111), 4), .04, .32, 0)); const rLed = at(sph(.014, M(0xff5252, { e: 0xff1744, ei: .9 }), 6), -.03, .2, -.04); rdG.add(rLed);
    obj('radio3', rdG, [0, .3], '축제 본부 무전기', 1.5);
    const sdG = new THREE.Group(); sdG.position.set(-.72, .86, .9); P.add(sdG); const sb = at(sph(.14, M(0xc8b58a, { r: .95 }), 10), 0, 0, 0); sb.scale.set(1, 1.25, .8); sdG.add(sb); sdG.add(at(cyl(.008, .008, .3, M(0x5d4037), 4), 0, .25, 0));
    obj('sand', sdG, [-.5, .3], '모래주머니', 1.5);
    /* 빛·안개 */
    const hemi = new THREE.HemisphereLight(0xd6e2ff, 0x6b6a4a, 1.0); P.add(hemi); P.add(new THREE.AmbientLight(0xffffff, .28));
    const sunL = new THREE.DirectionalLight(0xffd7a8, 1.5); sunL.position.set(50, 8, -5); P.add(sunL);
    const fog = new THREE.Fog(0xc4b7b8, 20, 92);
    return { W, ring, sunG, sunL, AB, abs, rig, envM, inGlow, imo, jun, fest, LS, crowd, dad, gpa, fog, rLed, root: P.parent };
  },
  objects: {
    map(a) { a.setFlag('map'); a.look('바람골 항공 지도', `${mapSVG()}<p>축제장은 공방에서 <b>동쪽으로 6 cm, 북쪽으로 4 cm</b>(1 cm = 500 m). 공방 바로 북쪽에는 등고선이 촘촘한 <b>800 m 산</b>이 있어요.</p>`, 'map'); },
    alt(a) {
      if (a.flag('route')) { a.toast(a.flag('arrive') ? '이제 내려갈 차례예요. 본부 무전기를 눌러요.' : '고른 바람을 타고 날아가는 중이에요!', 1800); return; }
      a.lock({ type: 'dial', title: '고도계와 버너 손잡이', intro: '<p>이모: “어느 높이의 바람을 차례로 탈까? <b>첫째 바람</b>을 타고 가다가 <b>둘째 바람</b>으로 갈아타자!”</p><p class="small">탑 유리창의 높이별 바람 표는 📒 수첩에서 다시 볼 수 있어요. 지도의 등고선도 꼭 봐요.</p>',
        wheels: [['100 m', '300 m', '600 m', '900 m'], ['100 m', '300 m', '600 m', '900 m']], answer: ['300 m', '600 m'],
        no: '이모: “그렇게 가면 축제장에 못 가! 높이마다 바람이 흘러가는 쪽과, 지도의 등고선(산의 높이)을 다시 보자.”',
        ok: '이모: “좋아, 길잡이 말대로 가자!”', onSolve: () => { a.setFlag('route'); a.done('alt'); a.done('map'); const r = a.refsOf(2); if (r) r.fe = 0;
          setTimeout(() => a.toast('이모가 버너를 당겨 <b>300 m</b>로! 동쪽으로 흘러가는 바람을 타고 강을 따라 날아가요.', 3600), 1300);
          setTimeout(() => a.toast('“이제 <b>600 m</b>로 올라가자!” 화르르륵— 북쪽으로 흘러가는 바람으로 갈아탔어요.', 3600), 11500);
          setTimeout(() => a.toast('준호: “왼쪽 멀리 그 800 m 산 좀 봐! 처음부터 북쪽으로 갔으면 저 산에 부딪혔을 거야!”', 3600), 16500);
          setTimeout(() => a.toast('축제장 위에 도착! 이모가 꼭대기 공기 구멍 줄을 살짝 당겨 천천히 내려가요.', 3400), 23500);
          setTimeout(() => { a.setFlag('arrive'); a.toast('📻 치직— 축제 본부에서 무전이 와요! 무전기를 눌러요.', 3000); }, 27500); } });
    },
    radio3(a) {
      if (a.flag('land')) { a.toast('📻 본부: “구름고래, 착륙을 환영합니다!”', 1800); return; }
      if (!a.flag('route')) { a.toast('📻 본부: “구름고래, 해돋이 착륙장으로 오세요! 길은 길잡이에게 맡길게요.”', 2800); return; }
      if (!a.flag('arrive')) { a.toast('📻 본부: “구름고래가 보입니다! 조금만 더 오세요!”', 2200); return; }
      a.lock({ type: 'quiz', title: '📻 축제 본부 — 착륙 확인', intro: `<p>본부: “구름고래, 아래 <b>축제장 안내도</b>를 보고 세 가지를 확인해 주세요. 맞게 말하면 착륙 허가!”</p>${guideSVG()}`,
        qs: [['① 열기구가 내려앉기에 가장 안전한 곳은? (안내도의 기호를 봐요)', ['가', '나', '다', '라'], 2],
          ['② 무대에서 ‘다’까지 안내도에서 3 cm예요. 축척이 1 cm = 200 m라면 실제 거리는?', ['60 m', '600 m', '6 km'], 1],
          ['③ ‘다’는 무대에서 어느 쪽(방위)에 있나요? 방위표를 꼭 봐요!', ['북쪽', '동쪽', '남쪽', '서쪽'], 2]],
        ok: '📻 “확인 완료! 착륙 허가합니다!”', onSolve: () => { a.setFlag('land'); a.done('radio3'); const r = a.refsOf(2); if (r) r.le = 0;
          setTimeout(() => a.toast('이모가 빨간 줄을 당기자 꼭대기 공기 구멍이 열리고, 구름고래가 사뿐사뿐 내려가요.', 3400), 1300);
          setTimeout(() => a.toast('쿵! 바구니가 하얀 ✕ 표시 옆 빈 논에 살짝 내려앉았어요.', 3200), 7600);
          setTimeout(() => a.toast('준호 아빠: “준호야! 네 말이 맞았구나. 아빠가 안 믿어서 미안해.”', 3400), 11200);
          setTimeout(() => a.toast('이모: “준호야, 의심해서 정말 미안해. 네 덕분에 날 수 있었어!” 준호가 쑥스럽게 웃어요.', 3600), 14800);
          setTimeout(() => a.toast('탑지기 할아버지: “까치 둥지는 새끼가 다 클 때까지 그대로 두자꾸나. 열쇠는 이제 상자에 넣어 두렴!”', 3800), 18600);
          setTimeout(() => a.toast('해가 떠오르자 축제장의 열기구들이 한꺼번에 하늘로 떠올라요! 🎈🎈🎈', 3600), 22600);
          setTimeout(() => { ['map', 'alt', 'radio3', 'imo', 'junho3'].forEach(k => a.done(k)); a.win(); }, 27000); } });
    },
    imo(a) {
      const m = a.flag('land') ? '이모: “준호야, 의심해서 미안해. 그리고 정말 고마워!”' : a.flag('arrive') ? '이모: “본부에 착륙장을 정확히 알려 줘야 내릴 수 있어. 무전기를 눌러 줘!”' : a.flag('route') ? '이모: “좋아, 우리 길잡이 최고! 바람이 정말 표대로 불어.”' : '이모: “열기구는 운전대가 없어! 높이마다 바람이 흘러가는 쪽이 달라서, 높이를 바꿔 바람을 골라 타는 거야. 지도랑 바람 표를 보고 고도계로 알려 줘!”';
      a.setFlag('imo'); a.toast(m, 3600);
    },
    junho3(a) {
      const m = a.flag('land') ? '준호: “아빠! 진짜 범인은 까치였어!”' : a.flag('route') ? '준호: “와— 사람들이 개미만 해! 저기 강물이 반짝여.”' : '준호: “열기구는 처음 타 봐! 저 아래 공방이 장난감 같아. 북쪽엔 엄청 큰 산이 있네.”';
      a.setFlag('junho3'); a.toast(m, 3000);
    },
    sand(a) { a.toast('바구니 밖에 매단 모래주머니예요. 오늘은 버너로 높이를 맞추니까 쓸 일이 없대요.', 2400); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.W) return;
    if (a.refs === r && r.root && r.root.fog !== r.fog) r.root.fog = r.fog;
    if (r.e0 === undefined) r.e0 = 0; r.e0 += dt;
    let px = 0, pz = 0, alt = 8 + (ALT0 - 8) * sm(r.e0, .3, 7), climb = r.e0 < 7;
    if (a.flag('route')) { if (r.fe === undefined) r.fe = 40; r.fe += dt; const e = r.fe;
      px = T3[0] * sm(e, 1.5, 11); alt = ALT0 + (ALT1 - ALT0) * sm(e, 11, 14.5) - (ALT1 - ALT2) * sm(e, 23.5, 27); pz = T3[1] * sm(e, 14.5, 23.5); climb = e > 11 && e < 14.5; alt = Math.max(alt, ALT2); }
    if (a.flag('land')) { if (r.le === undefined) r.le = 40; r.le += dt; const e = r.le; px = T3[0] - 1.5 * (1 - sm(e, 0, 7)); pz = T3[1]; alt = ALT2 * (1 - sm(e, .5, 7.2)); climb = false; }
    r.W.position.set(-px, -alt, -pz); r.ring.position.y = -9.6 - alt * .1;
    const sunUp = sm(r.e0, 0, 40) * .5 + (a.flag('route') ? .3 * sm(r.fe, 0, 25) : 0) + (a.flag('land') ? .2 * sm(r.le, 0, 20) : 0);
    r.sunG.position.set(54, -1 + 9 * sunUp, -6); r.sunL.position.set(50, 4 + 14 * sunUp, -5);
    r.abs.forEach((b, i) => { const [x, y, z] = b.userData.base; b.position.set(x + Math.sin(tt * .1 + i) * 2, y + (ALT0 - alt) * .5 + Math.sin(tt * .4 + b.userData.ph) * .6, z); b.visible = !a.flag('land') || r.le < 6; });
    const burn = climb || Math.sin(tt * .8) > .82; r.rig.flames.forEach((f, i) => { f.visible = burn; f.scale.y = .8 + Math.sin(tt * 30 + i) * .2; }); r.rig.fL.intensity = burn ? 5 + Math.sin(tt * 25) : 0; r.inGlow.intensity = burn ? 3 : 0;
    r.imo.arms[1].rotation.x = burn ? -2.7 : -.2; r.jun.arms[0].rotation.x = a.flag('route') && !a.flag('land') ? -1.6 + Math.sin(tt * 2) * .2 : 0;
    r.rLed.visible = a.flag('arrive') && !a.flag('land') ? Math.sin(tt * 8) > 0 : true;
    /* 착륙 뒤: 사람들이 다가오고, 축제장 열기구들이 떠올라요 */
    r.LS.visible = alt < 5;
    if (a.flag('land')) { const e = r.le;
      r.crowd.forEach((p, i) => { const u = sm(e, 7.5, 11.5); const a0 = -1.2 + i * .32; const d = 9 - 3.2 * u; p.g.position.set(Math.cos(a0) * d, 0, Math.sin(a0) * d - 4 * (1 - u)); p.arms[i % 2].rotation.x = e > 8 ? -2.6 + Math.sin(tt * 6 + i) * .4 : 0; });
      const du = sm(e, 9.5, 12.5); r.dad.g.position.set(6 - 3.2 * du, 0, 5 - 2.6 * du); r.dad.g.rotation.y = yawTo(-3.2, -2.6) + Math.PI;
      const gu = sm(e, 16, 19); r.gpa.g.position.set(-5 + 2.4 * gu, 0, 6 - 3 * gu); r.gpa.g.rotation.y = yawTo(2.4, -3) + Math.PI;
      r.fest.userData.bals.forEach((b, i) => { const u = sm(e, 20 + (i % 7) * .5, 34 + (i % 5)); b.position.y = b.userData.base.y + u * (14 + (i % 4) * 4); });
    }
    r.fest.userData.bals.forEach((b, i) => { if (b.userData.glow) b.userData.glow.material.opacity = .3 + .3 * Math.max(0, Math.sin(tt * 2 + b.userData.ph)); });
  },
};
/* ================= 내보내기 ================= */
export default {
  id: 'g4-balloon-3d', title: '바람골 열기구와 철사 도둑', emoji: '🎈', subtitle: '4학년 · 수학 · 과학 · 사회 · 국어', grade: 4, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffcc80', night: '#1a2030', panel: 'rgba(24,30,48,.93)', box1: '#2b66b8', box2: '#1d4a8a', line: 'rgba(255,204,128,.45)' },
  story: '<p>오늘은 <b>바람골 봄 열기구 축제</b> 날! 해돋이(6시 12분)에 맞춰 이모의 열기구 <b>구름고래</b>가 축제의 첫 번째로 날아오르기로 했어요. 나는 새벽부터 반달 모양 지붕의 커다란 열기구 공방을 지키고 있어요.</p><p>그런데 이모가 조종사 회의에 간 사이, 무전기에서 다급한 목소리가 들려요. “큰일이야! <b>열쇠 꾸러미</b>가 없어졌어. 어젯밤 <b>붉은여우팀 준호</b>가 우리 공방을 기웃거렸다던데…”</p><p>해가 뜨기 전에 열쇠를 찾고, 찢어진 풍선을 고치고, 공방 지붕을 열어 구름고래를 띄워야 해요! 물건은 소지품에서 <b>골라서</b> 쓰고, 두 물건을 <b>합칠</b> 수도 있어요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>열쇠 꾸러미를 가져간 ‘철사 도둑’은 탑 꼭대기에 둥지를 짓던 <b>까치 부부</b>였어요. 까치는 둥지를 튼튼하게 하려고 나뭇가지와 함께 철사·옷걸이까지 물어 와요. 범인으로 의심받던 <b>준호</b>는 그걸 먼저 알아채고 혼자 탑에 올라갔던 거예요.</p><p>높이마다 다른 바람을 골라 탄 구름고래는 해돋이와 함께 착륙장에 내려앉았어요. 이모와 준호 아빠는 준호에게 사과했고, 둘은 다음 축제 때 같은 바구니를 타기로 약속했어요. 🎈🐦</p>',
  titles: ['🏆 바람을 읽는 꼬마 항법사', '🎈 구름고래 길잡이', '🔍 철사 도둑 탐정', '🐦 까치 둥지 지킴이'],
  items: {
    torch: { n: '손전등', e: '🔦', d: '이모의 손전등이에요. 고르면 앞을 환하게 비춰요. 어두운 바닥을 살펴볼 수 있어요.' },
    tape: { n: '수선 테이프', e: '🩹', d: '풍선 천 전용 수선 테이프예요. 천 조각과 합쳐 봐요.' },
    patch: { n: '사다리꼴 천 조각', e: '🔷', d: '풍선과 같은 파란 천 조각이에요. 위아래 변만 평행해요.' },
    patchT: { n: '수선 조각', e: '🧩', d: '테이프를 붙인 사다리꼴 천 조각이에요. 찢어진 풍선 천에 붙여요.' },
    thermos: { n: '보온병', e: '☕', d: '이모의 보온병이에요. 뜨거운 보리차라 뚜껑을 열면 하얀 김이 나와요.' },
    net: { n: '잠자리채', e: '🦋', d: '준호의 잠자리채예요. 손잡이가 짧아요.' },
    pole: { n: '긴 장대', e: '🧹', d: '창문 닦는 2 m 장대예요. 끝에 무엇이든 끼울 수 있어요.' },
    longnet: { n: '긴 뜰채', e: '🎣', d: '장대 끝에 잠자리채를 끼운 긴 뜰채예요. 멀리 있는 것도 건질 수 있어요.' },
    keys: { n: '열쇠 꾸러미', e: '🗝️', d: '철사 고리에 꿴 지붕·가스·큰 문 열쇠예요.' },
  },
  combos: [['patch', 'tape', 'patchT', '천 조각 가장자리에 수선 테이프를 꼼꼼히 붙였어요. 🧩 수선 조각 완성!'], ['net', 'pole', 'longnet', '장대 끝에 잠자리채를 단단히 끼웠어요. 🎣 긴 뜰채 완성!']],
  rooms: [room1, room2, room3],
};
