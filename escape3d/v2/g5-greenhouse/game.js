/* 5학년 「소나기 온실과 7년 만의 꽃」 — 방 3개, 한 방향 (씨앗 연구실 → 사막 온실 → 거대한 열대 돔)
   여름 방학 ‘꼬마 연구원’ 체험 날 오후, 갑자기 소나기와 천둥. 10초 정전 뒤 실험대의 씨앗 상자(멸종 위기 광릉요강꽃 씨앗)가 사라지고 문이 모두 잠겼어요.
   씨앗 연구실: 컨베이어를 수동으로 돌려 컨베이어에 실려 사막 온실로.
   사막 온실(비스듬한 유리 지붕의 기댄 온실): 물 주기 모노레일 수레를 불러 타고, 정글 위를 지나 열대 돔으로.
   거대한 열대 돔(지름 32 m 유리 돔): 큰 수련 잎에 판자를 깔고 연못을 건너, 로봇을 되돌리고 물길 문으로 돔 밖 연못까지 떠서 나가요.
   반전 ① ‘초록 돔 괴물’의 뜨거운 숨과 고약한 냄새 = 7년 만에 피는 타이탄 아룸(꽃차례가 체온만큼 뜨거워지고 썩은 냄새로 곤충을 불러요)
   반전 ② 씨앗 상자 도둑 = 정전 때 시계가 00:00으로 돌아가 ‘밤 12시 정리 규칙’을 그대로 따른 씨앗 로봇 SJ-3
   마지막 메타 퍼즐: 방마다 한 장씩 찾은 로봇 ‘되돌리기 명령 카드’(거울 글씨 → 선대칭으로 좌우 바꿔 읽기)
   교과: 수학(분수의 곱셈 84 × 3/4 = 63 / 직육면체 전개도의 마주 보는 면 / 소수의 곱셈 0.45 × 14 = 6.3, 5.5 × 8 = 44 / 선대칭) ·
         과학(산과 염기: 붉은 양배추 지시약, 수국과 산성 흙 / 생물과 환경: 사막 생물의 적응, 먹이 사슬과 분해자) */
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
  if (c.dress) c.dress(inner); return { g, arms, head, mouth, inner, eyeOpen, party };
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
function boulder(c, s, m, seed = 1) { if (c.nat) return c.nat.rock(s, m, seed); const { THREE } = c; const geo = new THREE.IcosahedronGeometry(s, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 1 + .22 * nz3(x * 3 + seed, y * 3, z * 3 - seed); p.setXYZ(i, x * k, y * k * .75, z * k); } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); }
function roundTree(c, h, rad, col, trunkCol = 0x5d4037) { const { THREE, M, cyl, at } = c; if (c.nat) return c.nat.tree(h, rad, M(col, { r: .85 }), M(trunkCol, { r: .9 }), rr); const g = new THREE.Group(); g.add(at(cyl(rad * .12, rad * .16, h * .45, M(trunkCol, { r: .9 }), 7), 0, h * .22, 0)); const lm = M(col, { r: .85 }); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(rad * (.62 + rr() * .3), 1), lm); b.position.set((rr() - .5) * rad * .8, h * .55 + rr() * h * .3, (rr() - .5) * rad * .8); g.add(b); } return g; }
function house(c, w, d, wallM, roofM, o = {}) { const { THREE, box, at } = c; const h = new THREE.Group(); h.add(at(box(w, 1.9, d, wallM), 0, .95, 0)); const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * .78, 1.1, 4), roofM); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); rf.position.y = 2.45; h.add(rf); if (o.winM) for (const k of [-.45, .45]) h.add(at(box(.5, .5, .02, o.winM), k * w * .7, 1.1, d / 2 + .02)); return h; }
const HITM = { m: null }; function hit(c, g, w, h, d, x = 0, y = 0, z = 0) { if (!HITM.m) HITM.m = new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }); const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), HITM.m); m.position.set(x, y, z); g.add(m); return m; }
/* ---------- 하늘 · 비 · 번개 ---------- */
function skySphere(c, tex, r = 56) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; return m; }
function skyStorm(c, k = 0) {
  return c.ctex(1024, 512, (g, w, h) => {
    const L = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
    const top = L([34, 40, 48], [120, 170, 220], k), mid = L([62, 70, 78], [190, 214, 230], k), hor = L([92, 100, 104], [255, 226, 170], k);
    const gr = g.createLinearGradient(0, 0, 0, h * .5); gr.addColorStop(0, `rgb(${top})`); gr.addColorStop(.6, `rgb(${mid})`); gr.addColorStop(1, `rgb(${hor})`); g.fillStyle = gr; g.fillRect(0, 0, w, h * .5);
    const lo = L([46, 54, 50], [120, 150, 110], k); const lg = g.createLinearGradient(0, h * .5, 0, h); lg.addColorStop(0, `rgb(${hor})`); lg.addColorStop(.06, `rgb(${lo})`); lg.addColorStop(1, `rgb(${shade(lo, -20)})`); g.fillStyle = lg; g.fillRect(0, h * .5, w, h * .5);
    for (let i = 0; i < 70; i++) { const x = rr() * w, y = h * (.05 + rr() * .4), cw = 60 + rr() * 200; const v = (1 - k) * (rr() * 30) + k * 60; const col = L([40, 46, 54], [250, 250, 252], k);
      for (let j = 0; j < 4; j++) { g.fillStyle = `rgba(${shade(col, v - 15)},${.18 + rr() * .25})`; g.beginPath(); g.ellipse(x + (rr() - .5) * cw, y + (rr() - .5) * 10, cw * (.3 + rr() * .4), 8 + rr() * 16, 0, 0, 7); g.fill(); } }
    if (k > .3) { const sg = g.createRadialGradient(w * .5, h * .38, 0, w * .5, h * .38, w * .22); sg.addColorStop(0, `rgba(255,240,200,${k * .9})`); sg.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = sg; g.fillRect(0, 0, w, h * .5); }
  });
}
/* 떨어지는 빗줄기: 선분 n개를 상자 안에서 떨어뜨려요 */
function rainField(c, n, x0, x1, z0, z1, y0, y1, col = 0xbfd3e0, op = .45, len = .5) {
  const { THREE } = c; const pos = new Float32Array(n * 6); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const st = []; for (let i = 0; i < n; i++) { const x = x0 + rr() * (x1 - x0), z = z0 + rr() * (z1 - z0), y = y0 + rr() * (y1 - y0); st.push([x, y, z]); }
  const m = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false }));
  const upd = dt => { for (let i = 0; i < n; i++) { const s = st[i]; s[1] -= dt * 14; if (s[1] < y0) s[1] += (y1 - y0); pos[i * 6] = s[0]; pos[i * 6 + 1] = s[1]; pos[i * 6 + 2] = s[2]; pos[i * 6 + 3] = s[0] + .04; pos[i * 6 + 4] = s[1] + len; pos[i * 6 + 5] = s[2]; } geo.attributes.position.needsUpdate = true; };
  upd(0); m.frustumCulled = false; return { m, upd };
}
/* 유리에 흐르는 빗물 자국 (투명) */
function streakTex(c, rep = [4, 2]) {
  return c.ctex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { const x = rr() * w, y = rr() * h, l = 10 + rr() * 60; g.strokeStyle = `rgba(225,238,245,${.18 + rr() * .3})`; g.lineWidth = 1 + rr() * 1.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (rr() - .5) * 6, y + l * .5, x + (rr() - .5) * 4, y + l); g.stroke(); g.fillStyle = 'rgba(235,245,250,.5)'; g.beginPath(); g.arc(x, y + l, 1.8, 0, 7); g.fill(); }
    for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(230,240,245,${.15 + rr() * .3})`; g.beginPath(); g.arc(rr() * w, rr() * h, .8 + rr() * 1.8, 0, 7); g.fill(); } }, rep);
}
/* 번개: 몇 초마다 두 번 번쩍 → 0~1 */
function flashOf(r, tt) {
  if (r.lnext === undefined) { r.lnext = tt + 3 + Math.random() * 3; r.lst = -9; }
  if (tt > r.lnext) { r.lst = tt; r.lnext = tt + 7 + Math.random() * 7; }
  const e = tt - r.lst; return e < .09 ? 1 : e < .2 ? .15 : e < .3 ? .75 : e < .55 ? .75 * (1 - (e - .3) / .25) : 0;
}
/* ---------- 바닥·벽 무늬 ---------- */
function brickTex(c, rep, base = [150, 82, 58]) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#9b9387'; g.fillRect(0, 0, w, h); const bh = 16, bw = 48;
    for (let y = 0, r = 0; y < h; y += bh, r++) for (let x = (r % 2) * -bw / 2; x < w; x += bw) { g.fillStyle = `rgb(${shade(base, (rr() - .5) * 40)})`; g.fillRect(x + 2, y + 2, bw - 4, bh - 4); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x + 2, y + bh - 5, bw - 4, 3); } }, rep);
}
function sandTex(c, rep, base = [214, 176, 122]) {
  return c.ctex(512, 512, (g, w, h) => { g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${shade(base, (rr() - .5) * 70)},.5)`; g.fillRect(rr() * w, rr() * h, 1.5, 1.5); }
    g.strokeStyle = 'rgba(150,110,60,.18)'; g.lineWidth = 2; for (let i = 0; i < 26; i++) { const y = rr() * h; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x / 40 + i) * 6); g.stroke(); } }, rep);
}
function tileTex(c, rep, a = '#d9dcd8', b = '#cfd3cf', line = 'rgba(120,130,125,.5)') {
  return c.ctex(256, 256, (g, w, h) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); }
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${rr() < .5 ? '90,100,95' : '255,255,255'},.12)`; g.fillRect(rr() * w, rr() * h, 2, 2); }
    g.strokeStyle = line; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } }, rep);
}
function stoneTex(c, rep, base = [128, 126, 116]) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#5b5a50'; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { const x = rr() * w, y = rr() * h, r = 12 + rr() * 22; g.fillStyle = `rgb(${shade(base, (rr() - .5) * 40)})`; g.beginPath(); g.ellipse(x, y, r, r * (.6 + rr() * .4), rr() * 3, 0, 7); g.fill(); }
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rr() < .5 ? '40,60,30' : '230,230,220'},.15)`; g.fillRect(rr() * w, rr() * h, 2, 2); } }, rep);
}
/* ---------- 식물 ---------- */
function ribTex(c, base = [70, 128, 72], ribs = 12, spine = '#fff6d0') {
  return c.ctex(256, 256, (g, w, h) => { for (let x = 0; x < w; x++) { const v = Math.cos(x / w * Math.PI * 2 * ribs) * 26; g.fillStyle = `rgb(${shade(base, v)})`; g.fillRect(x, 0, 1, h); }
    for (let i = 0; i < ribs; i++) for (let y = 6; y < h; y += 14) { const x = (i / ribs) * w; g.fillStyle = spine; g.beginPath(); g.arc(x, y + (i % 2) * 7, 1.6, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,248,220,.7)'; g.lineWidth = .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y - 3); g.moveTo(x, y); g.lineTo(x + 4, y - 3); g.stroke(); } });
}
function saguaro(c, h, arms = [[.42, 1, .55], [.55, -1, .45]], tex) {
  const { THREE, M } = c; const g = new THREE.Group(); const m = M(0xffffff, { r: .8, map: tex || ribTex(c) }); const r = .26 + h * .02;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(r * .92, r, h, 20, 1), m); trunk.position.y = h / 2; g.add(trunk); const cap = new THREE.Mesh(new THREE.SphereGeometry(r * .92, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), m); cap.position.y = h; g.add(cap);
  for (const [f, s, L] of arms) { const y0 = h * f, ar = r * .7; const pts = [[0, y0, 0], [s * r * 1.6, y0 + .15, 0], [s * r * 2.3, y0 + .6, 0], [s * r * 2.35, y0 + .6 + h * L, 0]].map(p => new THREE.Vector3(...p));
    const tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, ar, 14); g.add(new THREE.Mesh(tg, m)); const tp = new THREE.Mesh(new THREE.SphereGeometry(ar, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), m); tp.position.set(s * r * 2.35, y0 + .6 + h * L, 0); g.add(tp); }
  return g;
}
function barrelCactus(c, r, flower = 0xffc107) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(r, 22, 14), M(0xffffff, { r: .8, map: ribTex(c, [86, 140, 70], 18, '#ffe9a8') })); b.scale.y = .85; b.position.y = r * .75; g.add(b);
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; g.add(at(sph(r * .13, M(flower, { r: .6 }), 8), Math.cos(a) * r * .2, r * 1.55, Math.sin(a) * r * .2)); } return g; }
function pricklyPear(c, s = 1) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(0xffffff, { r: .8, map: c.ctex(128, 128, (gg, w, h) => { gg.fillStyle = '#5f9a4c'; gg.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { gg.fillStyle = '#e8e2b0'; gg.beginPath(); gg.arc(rr() * w, rr() * h, 1.6, 0, 7); gg.fill(); } }) });
  const pad = (x, y, z, rz, sc) => { const p = new THREE.Mesh(new THREE.SphereGeometry(.3, 16, 12), m); p.scale.set(sc, sc * 1.3, sc * .28); p.position.set(x, y, z); p.rotation.z = rz; g.add(p); return p; };
  pad(0, .38, 0, 0, 1); pad(.26, .85, 0, -.5, .8); pad(-.24, .82, .02, .45, .85); pad(.4, 1.25, 0, -.2, .6); pad(-.36, 1.25, 0, .3, .65); g.add(at3(c.sph(.06, M(0xc2185b), 8), .42, 1.6, 0)); g.scale.setScalar(s); return g; }
function spikyRosette(c, n, len, col, s = 1, tilt = .9) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(col, { r: .75, side: THREE.DoubleSide });
  for (let i = 0; i < n; i++) { const a = i / n * 6.28 + rr() * .3; const l = len * (.7 + rr() * .4); const geo = new THREE.ConeGeometry(.07 * s, l, 4); geo.translate(0, l / 2, 0); geo.scale(1, 1, .35); const lf = new THREE.Mesh(geo, m); lf.rotation.order = 'YXZ'; lf.rotation.y = a; lf.rotation.x = tilt * (.5 + rr() * .6); g.add(lf); }
  return g; }
function lithops(c, col = [176, 156, 128], s = 1) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(new THREE.Color(`rgb(${col})`), { r: .7 }); const top = M(new THREE.Color(`rgb(${shade(col, 30)})`), { r: .3, e: new THREE.Color(`rgb(${shade(col, -40)})`), ei: .15 });
  for (const k of [-1, 1]) { const h = new THREE.Mesh(new THREE.SphereGeometry(.09, 14, 10, k > 0 ? 0 : Math.PI, Math.PI), m); h.scale.set(1, .9, 1); h.position.x = k * .008; g.add(h); const t = new THREE.Mesh(new THREE.CircleGeometry(.075, 14, k > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI), top); t.rotation.x = -Math.PI / 2; t.position.set(k * .012, .081, 0); g.add(t); }
  g.scale.setScalar(s); return g; }
function pebble(c, col, s = 1) { const b = boulder(c, .085 * s, c.M(col, { r: .9 }), Math.floor(rr() * 99)); b.scale.y = .6; b.position.y = .03 * s; return b; }
/* 부활초: u = 0(오그라든 공) → 1(활짝 편 잎) */
function jericho(c) { const { THREE, M } = c; const g = new THREE.Group(); const fr = []; const dry = new THREE.Color(0x7a5a3a), wet = new THREE.Color(0x4f8a3a); const m = M(0x7a5a3a, { r: .9, side: THREE.DoubleSide });
  const tex = c.ctex(64, 128, (gg, w, h) => { gg.clearRect(0, 0, w, h); gg.fillStyle = '#fff'; for (let y = 6; y < h; y += 7) { const ww = w * .5 * (1 - y / h * .6); gg.beginPath(); gg.ellipse(w / 2 - ww * .4, y, ww * .45, 3.4, -.4, 0, 7); gg.ellipse(w / 2 + ww * .4, y, ww * .45, 3.4, .4, 0, 7); gg.fill(); } gg.fillRect(w / 2 - 2, 0, 4, h); });
  m.map = tex; m.alphaTest = .4; m.transparent = false;
  for (let i = 0; i < 18; i++) { const p = new THREE.Group(); p.rotation.y = i / 18 * 6.28 + (i % 2) * .17; g.add(p); const geo = new THREE.PlaneGeometry(.13, .3, 1, 6); geo.translate(0, .15, 0); const f = new THREE.Mesh(geo, m); p.add(f); fr.push(f); }
  const core = new THREE.Mesh(new THREE.SphereGeometry(.1, 12, 8), M(0x6b4a2e, { r: 1 })); g.add(core);
  const set = u => { fr.forEach((f, i) => { const k = i % 2 ? 1 : .8; f.rotation.x = (-.55 + 1.85 * u) * k + (i % 2 ? 0 : .05); f.position.z = (.11 - .08 * u) * k; f.position.y = .02 + .03 * (1 - u) * (i % 2); }); m.color.copy(dry).lerp(wet, u); core.scale.setScalar(1.05 - .75 * u); core.position.y = .1 - .07 * u; core.material.color.copy(dry).lerp(wet, u).multiplyScalar(.8); };
  set(0); return { g, set }; }
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function tortoise(c, s = 1) { const m = c.MD && c.MD('tortoise'); if (!m) return tortoiseOld(c, s); const g = new c.THREE.Group(); g.add(m); g.scale.setScalar(s); return { g, head: c.byName(m, 'head') }; }
function tortoiseOld(c, s = 1) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const shell = new THREE.Mesh(new THREE.SphereGeometry(.32, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(0xffffff, { r: .7, map: c.ctex(128, 64, (gg, w, h) => { gg.fillStyle = '#8d6e3f'; gg.fillRect(0, 0, w, h); gg.strokeStyle = '#4e3a1e'; gg.lineWidth = 3; for (let y = 0; y < 3; y++) for (let x = 0; x < 8; x++) { gg.beginPath(); const cx = x * 16 + (y % 2) * 8, cy = 10 + y * 20; for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28; gg.lineTo(cx + Math.cos(a) * 8, cy + Math.sin(a) * 9); } gg.closePath(); gg.stroke(); gg.fillStyle = '#b08a4e'; gg.fill(); } }) }));
  shell.scale.set(1, .8, 1.25); shell.position.y = .1; g.add(shell); const skin = M(0x9e8a62, { r: .9 }); const head = new THREE.Group(); head.position.set(0, .14, .42); g.add(head); head.add(sph(.08, skin, 10)); head.add(at(sph(.012, M(0x111111), 6), .05, .03, .05)); head.add(at(sph(.012, M(0x111111), 6), -.05, .03, .05));
  for (const [x, z] of [[.22, .25], [-.22, .25], [.22, -.25], [-.22, -.25]]) g.add(at(c.cyl(.05, .06, .12, skin, 8), x, .05, z)); g.scale.setScalar(s); return { g, head }; }
/* 열대 식물 */
function frondTex(c, col = '#3f8a3a', dark = '#2a6a2c') { return c.ctex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (let y = 8; y < h - 4; y += 6) { const t = y / h; const ww = w * .48 * Math.sin(t * Math.PI) ** .7; g.fillStyle = y % 12 ? col : dark; g.beginPath(); g.moveTo(w / 2, y); g.lineTo(w / 2 - ww, y + 10); g.lineTo(w / 2 - ww + 4, y + 13); g.lineTo(w / 2, y + 5); g.lineTo(w / 2 + ww - 4, y + 13); g.lineTo(w / 2 + ww, y + 10); g.closePath(); g.fill(); } g.fillStyle = '#6b5a2a'; g.fillRect(w / 2 - 1.5, 0, 3, h); }); }
function frond(c, len, wid, m, droop = .9) { const { THREE } = c; const geo = new THREE.PlaneGeometry(wid, len, 1, 8); geo.translate(0, len / 2, 0); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); const t = y / len; p.setZ(i, -droop * len * t * t * .6); p.setY(i, y * (1 - .25 * t * droop)); } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); }
function palm(c, h, m, lean = .15, n = 9) { const { THREE, M } = c; const g = new THREE.Group(); const trM = M(0xffffff, { r: .9, map: c.ctex(64, 256, (gg, w, hh) => { gg.fillStyle = '#7a6448'; gg.fillRect(0, 0, w, hh); for (let y = 0; y < hh; y += 10) { gg.fillStyle = 'rgba(60,45,30,.6)'; gg.fillRect(0, y, w, 3); } }, [1, 3]) });
  const pts = [[0, 0, 0], [lean * h * .3, h * .35, 0], [lean * h * .8, h * .7, 0], [lean * h, h, 0]].map(p => new THREE.Vector3(...p)); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, .16, 8), trM));
  const top = new THREE.Group(); top.position.set(lean * h, h, 0); g.add(top); for (let i = 0; i < n; i++) { const f = frond(c, 2.4 + rr() * .8, .9, m, .9 + rr() * .4); f.rotation.order = 'YXZ'; f.rotation.y = i / n * 6.28 + rr() * .3; f.rotation.x = -1.0 - rr() * .5; top.add(f); }
  return g; }
function bananaPlant(c, h, m) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(at(cyl(.12, .2, h, M(0x7d9a4a, { r: .8 }), 10), 0, h / 2, 0));
  for (let i = 0; i < 7; i++) { const f = frond(c, 1.9 + rr() * .7, .55, m, 1.1); f.rotation.order = 'YXZ'; f.rotation.y = i / 7 * 6.28 + rr() * .4; f.rotation.x = -.5 - rr() * .7; f.position.y = h - .1; g.add(f); } return g; }
function leafTex(c, col = '#3d8b3d', vein = '#9ccc65', o = {}) { return c.ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = col; g.beginPath(); g.moveTo(w / 2, 2); g.bezierCurveTo(w * 1.05, h * .3, w * .9, h * .85, w / 2, h - 2); g.bezierCurveTo(w * .1, h * .85, -w * .05, h * .3, w / 2, 2); g.fill();
  g.strokeStyle = vein; g.lineWidth = 2; g.beginPath(); g.moveTo(w / 2, 4); g.lineTo(w / 2, h - 4); g.stroke(); g.lineWidth = 1; for (let y = 16; y < h - 10; y += 12) { g.beginPath(); g.moveTo(w / 2, y); g.lineTo(w * .2, y - 8); g.moveTo(w / 2, y); g.lineTo(w * .8, y - 8); g.stroke(); }
  if (o.holes) { g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(w * (i % 2 ? .3 : .7), 26 + i * 15, 6, 4, 0, 0, 7); g.fill(); } g.globalCompositeOperation = 'source-over'; } }); }
function bush(c, n, r, mats, h = .8) { const { THREE } = c; const g = new THREE.Group(); const geo = new THREE.PlaneGeometry(.5, .5); geo.translate(0, .25, 0);
  for (let i = 0; i < n; i++) { const p = new THREE.Mesh(geo, mats[i % mats.length]); const a = rr() * 6.28, d = rr() * r; p.position.set(Math.cos(a) * d, rr() * h * .4, Math.sin(a) * d); p.rotation.set(-.4 - rr() * .9, a + (rr() - .5), 0, 'YXZ'); p.scale.setScalar(.7 + rr() * .9); g.add(p); } return g; }
function fern(c, s, m) { const { THREE } = c; const g = new THREE.Group(); for (let i = 0; i < 9; i++) { const f = frond(c, 1.0 * s, .42 * s, m, 1.2); f.rotation.order = 'YXZ'; f.rotation.y = i / 9 * 6.28 + rr() * .3; f.rotation.x = -.7 - rr() * .4; g.add(f); } return g; }
function hydrangea(c, col, s = 1) { const { THREE, M } = c; const g = new THREE.Group(); const lm = M(0x3f7a3a, { r: .8 }); const fm = M(col, { r: .7 }); const lg = new THREE.SphereGeometry(.16, 8, 6), fg = new THREE.SphereGeometry(.17, 10, 8);
  for (let i = 0; i < 9; i++) { const a = rr() * 6.28, d = rr() * .45; const l = new THREE.Mesh(lg, lm); l.position.set(Math.cos(a) * d, .25 + rr() * .3, Math.sin(a) * d); l.scale.set(1.3, .6, 1.3); g.add(l); }
  for (let i = 0; i < 7; i++) { const a = rr() * 6.28, d = rr() * .38; const f = new THREE.Mesh(fg, fm); f.position.set(Math.cos(a) * d, .55 + rr() * .25, Math.sin(a) * d); g.add(f); } g.scale.setScalar(s); return g; }
/* 빅토리아 수련 잎 (테두리가 위로 꺾인 큰 쟁반) */
function victoriaLeaf(c, r) { const { THREE, M } = c; const pts = [[0, 0], [r * .5, .005], [r * .9, .015], [r * .97, .05], [r, .13], [r * 1.02, .15]].map(([x, y]) => new THREE.Vector2(x, y));
  const tex = c.ctex(512, 128, (g, w, h) => { const gr = g.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, '#4d8f3a'); gr.addColorStop(.8, '#5aa043'); gr.addColorStop(.84, '#8a2b2b'); gr.addColorStop(1, '#b0413a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(160,210,110,.75)'; g.lineWidth = 2; for (let i = 0; i < 36; i++) { const x = i / 36 * w; g.beginPath(); g.moveTo(x, h); g.lineTo(x, h * .2); g.stroke(); }
    g.strokeStyle = 'rgba(40,80,30,.4)'; g.lineWidth = 1; for (let y = h * .25; y < h; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } });
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), M(0xffffff, { r: .6, map: tex, side: THREE.DoubleSide })); return m; }
function lilyPad(c, r, m) { const { THREE } = c; const p = new THREE.Mesh(new THREE.CircleGeometry(r, 18, .3, 6.0), m); p.rotation.x = -Math.PI / 2; return p; }
function waterLily(c, col = 0xfff5fb, s = 1) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(col, { r: .5, side: THREE.DoubleSide, e: 0x332233, ei: .2 });
  for (let k = 0; k < 2; k++) for (let i = 0; i < 8; i++) { const geo = new THREE.SphereGeometry(.12, 8, 6, 0, 1.2, 0, 1.6); const p = new THREE.Mesh(geo, m); p.scale.set(.6, 1.2, .9); p.rotation.order = 'YXZ'; p.rotation.y = i / 8 * 6.28 + k * .4; p.rotation.x = -.5 - k * .5; g.add(p); }
  g.add(at3(c.sph(.05, M(0xffd54f, { e: 0x664400, ei: .4 }), 8), 0, .06, 0)); g.scale.setScalar(s); return g; }
/* 타이탄 아룸 (7년 만의 꽃) */
function titanArum(c) { const { THREE, M, at, cyl } = c; const g = new THREE.Group();
  const spP = []; for (let i = 0; i <= 14; i++) { const t = i / 14; const y = t * 2.7; const r = .3 * (1 - t * .55) * (t < .9 ? 1 : Math.sqrt(Math.max(0, (1 - t) / .1))); spP.push(new THREE.Vector2(Math.max(r, .001), y)); }
  const spTex = c.ctex(64, 256, (gg, w, h) => { const gr = gg.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, '#6b5a2a'); gr.addColorStop(.25, '#c9b45a'); gr.addColorStop(1, '#e8d98a'); gg.fillStyle = gr; gg.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { gg.fillStyle = 'rgba(120,100,40,.25)'; gg.fillRect(rr() * w, rr() * h, 2, 3); } });
  const spadix = new THREE.Mesh(new THREE.LatheGeometry(spP, 20), M(0xffffff, { r: .7, map: spTex, e: 0x3a2a00, ei: .25 })); spadix.position.y = .55; g.add(spadix);
  const seg = 64, hs = 10; const geo = new THREE.CylinderGeometry(1, 1, 1, seg, hs, true); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); let y = p.getY(i) + .5; const a = Math.atan2(z, x); const prof = .34 + 1.0 * Math.sin(Math.min(1, y) * Math.PI * .62) + .1 * y; const ruf = 1 + .09 * Math.sin(a * 9) * y * y; const top = 1.0 + .18 * Math.sin(a * 5 + 1) + .25 * Math.cos(a); const yy = y * 1.5 * top; p.setXYZ(i, Math.cos(a) * prof * ruf, yy, Math.sin(a) * prof * ruf); }
  geo.computeVertexNormals();
  const outT = c.ctex(256, 128, (gg, w, h) => { gg.fillStyle = '#5d7a3a'; gg.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { gg.fillStyle = `rgba(${rr() < .5 ? '230,235,200' : '50,70,30'},.35)`; gg.fillRect(rr() * w, rr() * h, 2, 2); } gg.fillStyle = 'rgba(120,30,40,.8)'; gg.fillRect(0, 0, w, 6); });
  const outer = new THREE.Mesh(geo, M(0xffffff, { r: .7, map: outT, side: THREE.FrontSide })); outer.position.y = .2; g.add(outer);
  const inner = new THREE.Mesh(geo, M(0x6e1426, { r: .55, side: THREE.BackSide, e: 0x2a0008, ei: .35 })); inner.position.y = .2; inner.scale.setScalar(.985); g.add(inner);
  g.add(at(cyl(.7, .9, .4, M(0x5d4037, { r: 1 }), 20), 0, .2, 0)); return { g, spadix, outer, inner }; }
/* ---------- 씨앗 로봇 SJ-3 ---------- */
function robotSJ(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const body = M(0xeef3f2, { r: .35, m: .1 }), dark = M(0x37474f, { r: .5 }), mint = M(0x26a69a, { r: .4 });
  g.add(at(box(.62, .2, .55, dark), 0, .16, 0)); for (const [x, z] of [[.26, .2], [-.26, .2], [.26, -.2], [-.26, -.2]]) { const w = cyl(.1, .1, .07, M(0x212121, { r: .7 }), 14); w.rotation.z = Math.PI / 2; w.position.set(x, .1, z); g.add(w); }
  const torso = at(cyl(.24, .28, .62, body, 20), 0, .57, 0); g.add(torso); g.add(at(cyl(.25, .25, .07, mint, 20), 0, .63, 0));
  const head = new THREE.Group(); head.position.y = 1.02; g.add(head); head.add(box(.48, .32, .3, body)); head.add(at(cyl(.012, .012, .2, dark, 6), .14, .25, 0)); const led = at(sph(.03, M(0xff5252, { e: 0xff1744, ei: 1 }), 8), .14, .36, 0); head.add(led);
  const faceTex = c.ctex(256, 160, (gg, w, h) => { gg.fillStyle = '#0b1a1a'; gg.fillRect(0, 0, w, h); });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(.4, .25), new THREE.MeshBasicMaterial({ map: faceTex })); face.position.z = .152; head.add(face);
  const arms = [-1, 1].map(k => { const a = new THREE.Group(); a.position.set(k * .3, .78, 0); g.add(a); a.add(at(box(.08, .08, .34, dark), 0, 0, .17)); const fa = new THREE.Group(); fa.position.z = .34; a.add(fa); fa.add(at(box(.07, .07, .3, body), 0, 0, .15)); fa.add(at(box(.1, .05, .06, mint), -k * .03, 0, .31)); a.rotation.x = .25; return a; });
  return { g, head, face, faceTex, arms, led }; }
function drawFace(tex, mode, txt) { redraw(tex, (g, w, h) => { g.fillStyle = '#0b1a1a'; g.fillRect(0, 0, w, h); g.fillStyle = mode === 'warn' ? '#ff8a65' : '#64ffda'; g.strokeStyle = g.fillStyle; g.lineWidth = 8;
  if (mode === 'happy') { for (const x of [80, 176]) { g.beginPath(); g.arc(x, 72, 22, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } g.beginPath(); g.arc(128, 100, 30, .2, Math.PI - .2); g.stroke(); }
  else if (mode === 'busy') { for (const x of [80, 176]) { g.beginPath(); g.ellipse(x, 66, 18, 24, 0, 0, 7); g.fill(); } g.font = '26px Jua, sans-serif'; g.textAlign = 'center'; g.fillText(txt || '정리 중…', 128, 138); }
  else { for (const x of [80, 176]) g.fillRect(x - 22, 60, 44, 10); g.font = '26px Jua, sans-serif'; g.textAlign = 'center'; g.fillText(txt || '', 128, 130); } }); }
function seedCase(c) { const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(at(box(.42, .22, .3, M(0xcfd8dc, { r: .3, m: .5 })), 0, .11, 0)); g.add(at(box(.43, .05, .31, M(0x1e88e5, { r: .4 })), 0, .15, 0));
  const lb = new THREE.Mesh(new THREE.PlaneGeometry(.26, .1), new THREE.MeshBasicMaterial({ map: c.ctex(256, 96, (gg, w, h) => { gg.fillStyle = '#fff'; gg.fillRect(0, 0, w, h); TXT(gg, '광릉요강꽃 씨앗', w / 2, 40, 30, '#0d47a1'); TXT(gg, '씨앗 금고행 · 냉장', w / 2, 76, 22, '#455a64'); }) })); lb.position.set(0, .08, .152); g.add(lb); return g; }
/* ---------- 컨베이어 · 비닐 발 ---------- */
function conveyor(c, len, wid, hgt) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const fr = M(0x90a4ae, { r: .4, m: .3 });
  const bt = c.ctex(64, 256, (gg, w, h) => { gg.fillStyle = '#2b2f33'; gg.fillRect(0, 0, w, h); gg.fillStyle = '#3c4247'; for (let y = 0; y < h; y += 16) gg.fillRect(0, y, w, 6); }, [1, len / 1.2]);
  const belt = new THREE.Mesh(new THREE.PlaneGeometry(wid, len), M(0xffffff, { r: .9, map: bt })); belt.rotation.x = -Math.PI / 2; belt.rotation.z = Math.PI / 2; belt.position.y = hgt + .005; g.add(belt);
  for (const k of [-1, 1]) g.add(at(box(len, .14, .05, fr), 0, hgt - .02, k * (wid / 2 + .03)));
  for (let x = -len / 2 + .3; x < len / 2; x += 1.1) for (const k of [-1, 1]) g.add(at(box(.06, hgt, .06, fr), x, hgt / 2, k * wid * .45));
  for (let x = -len / 2 + .1; x < len / 2; x += .25) { const r = cyl(.04, .04, wid, M(0x607d8b, { r: .4, m: .4 }), 8); r.rotation.x = Math.PI / 2; r.position.set(x, hgt - .05, 0); g.add(r); }
  return { g, bt }; }
function stripCurtain(c, w, h, n = 9) { const { THREE } = c; const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0xd8f0ee, roughness: .2, transparent: true, opacity: .45, side: THREE.DoubleSide, depthWrite: false }); const strips = [];
  for (let i = 0; i < n; i++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(w / n * 1.15, h), m); s.position.set(-w / 2 + (i + .5) * w / n, -h / 2, 0); const pv = new THREE.Group(); pv.add(s); pv.position.x = 0; g.add(pv); strips.push(pv); } return { g, strips }; }
/* ---------- 작은 그림(SVG) 도우미 ---------- */
const SV = (vb, w, inner, bg = '#fffdf6') => `<svg viewBox="${vb}" width="${w}" style="max-width:100%;display:block;margin:6px auto;background:${bg};border-radius:10px">${inner}</svg>`;
const tubeSVG = (fill, label) => `<svg viewBox="0 0 60 96" width="54" height="86"><rect x="22" y="6" width="16" height="70" rx="8" fill="#eef6f8" stroke="#90a4ae" stroke-width="2"/><rect x="23" y="36" width="14" height="38" rx="7" fill="${fill}"/><rect x="18" y="4" width="24" height="6" rx="2" fill="#90a4ae"/><text x="30" y="92" font-size="11" text-anchor="middle" fill="#37474f">${label || ''}</text></svg>`;
/* ================= 공통 그림 ================= */
const ARW = (d, x, y, s = 1, col = '#1b5e20') => { const r = { right: 0, down: 90, left: 180, up: 270 }[d]; return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M-22,-7 L6,-7 L6,-18 L24,0 L6,18 L6,7 L-22,7 Z" fill="${col}"/></g>`; };
/* 명령 카드: 진짜 명령(dirs)을 거울에 비친 모양으로 인쇄해요 */
const cardSVG = (n, dirs) => SV('0 0 360 210', 320, `<rect x="4" y="4" width="352" height="202" rx="16" fill="#e0f2f1" stroke="#00897b" stroke-width="4"/>
  <g transform="translate(360,0) scale(-1,1)"><text x="180" y="44" font-size="25" text-anchor="middle" fill="#004d40">SJ-3 되돌리기 명령 카드 ${n}</text>
  <text x="70" y="128" font-size="44" text-anchor="middle" fill="#00695c">${['①', '②', '③'][n - 1]}</text>${dirs.map((d, i) => `<text x="${150 + i * 110}" y="76" font-size="18" text-anchor="middle" fill="#00796b">${(n - 1) * 2 + i + 1}번</text>${ARW(d, 150 + i * 110, 128, 1.6, '#00695c')}`).join('')}
  <text x="180" y="190" font-size="16" text-anchor="middle" fill="#4db6ac">로봇 눈 전용 거울 글씨</text></g>`, '#f1f8e9');
const CARD_DIRS = [['left', 'up'], ['down', 'right'], ['left', 'down']];
const CARD_SEEN = ['➡️ ⬆️', '⬇️ ⬅️', '➡️ ⬇️'];

/* ================= 방 1: 씨앗 연구실 ================= */
const boardSVG = () => SV('0 0 520 330', 480, `<rect width="520" height="330" fill="#fbfbf8"/><rect x="0" y="0" width="520" height="12" fill="#90a4ae"/>
  <text x="260" y="44" font-size="23" text-anchor="middle" fill="#2e7d32">🌱 오늘의 꼬마 연구원 미션 🌱</text>
  <text x="26" y="84" font-size="17" fill="#263238">광릉요강꽃 씨앗 봉투 <tspan fill="#c62828" font-size="20">84</tspan>개 모음!</text>
  <text x="46" y="112" font-size="17" fill="#263238">→ 그중 <tspan fill="#1565c0" font-size="21">3/4</tspan>은 백두대간 씨앗 금고로 (파란 씨앗 상자에 넣음)</text>
  <text x="46" y="138" font-size="17" fill="#263238">→ 나머지는 연구실에서 싹 틔우기 실험</text>
  <rect x="24" y="152" width="472" height="34" rx="6" fill="#fff3e0"/><text x="260" y="175" font-size="16" text-anchor="middle" fill="#bf360c">관리 서랍 번호 = 씨앗 상자에 넣은 봉투 수 (— 윤)</text>
  <text x="26" y="218" font-size="16" fill="#37474f">⏰ 오후 5시: 냉장 트럭 도착 → 씨앗 상자 싣기</text>
  <text x="26" y="246" font-size="16" fill="#37474f">🌺 열대 돔 타이탄 아룸: 7년 만에 꽃봉오리! 오늘 필 듯?</text>
  <text x="26" y="274" font-size="16" fill="#37474f">🤖 로봇 명령 카드 3장 찾기 (어디 있는지는 SJ-3 규칙표에)</text>
  <text x="26" y="302" font-size="14" fill="#78909c">씨앗은 ‘차갑고 건조하게’ 보관해야 오래 살아요.</text>`);
const ruleSVG = () => SV('0 0 520 340', 480, `<rect width="520" height="340" fill="#eceff1"/><rect x="0" y="0" width="520" height="46" fill="#00897b"/><text x="260" y="31" font-size="22" text-anchor="middle" fill="#fff">씨앗지기 로봇 SJ-3 작업 규칙</text>
  <text x="24" y="80" font-size="17" fill="#263238">① 시계가 <tspan fill="#c62828">00:00 (밤 12시)</tspan>이 되면 ‘정리 모드’를 켜요.</text>
  <text x="24" y="110" font-size="17" fill="#263238">② 정리 모드: 모든 문 잠그기 → 화분 줄 맞추기 →</text>
  <text x="50" y="136" font-size="17" fill="#263238">파란 바구니의 물건을 ‘시원하고 그늘진 곳’으로 옮기기</text>
  <text x="24" y="166" font-size="17" fill="#263238">③ 다니는 길: 컨베이어 → 사막 온실 → 물 주기 모노레일 → 열대 돔</text>
  <text x="24" y="196" font-size="17" fill="#263238">④ 정리 모드 끄기: <tspan fill="#00695c">되돌리기 명령</tspan>(명령 카드 ①·②·③ 순서대로)</text>
  <rect x="20" y="214" width="480" height="108" rx="8" fill="#fffde7" stroke="#fbc02d"/><text x="36" y="240" font-size="15" fill="#5d4037">꼬마 연구원 미션 — 명령 카드 숨긴 곳 (윤 박사)</text>
  <text x="36" y="266" font-size="15" fill="#5d4037">① 연구실 SJ-3 충전대</text><text x="36" y="290" font-size="15" fill="#5d4037">② 사막 온실 ‘살아 있는 돌’ 전시대의 ‘죽은 척하는 풀’ 속</text><text x="36" y="314" font-size="15" fill="#5d4037">③ 열대 돔 수국 화단 중 ‘산성 흙’ 쪽에 묻어 둠</text>`);
const NET = { u: 30, ox: 40, oy: 30 };
const netSVG = (green = true) => { const { u, ox, oy } = NET; const col = green ? '#2e7d32' : '#9e9e9e'; const R = (x, y, w, h, t, nb) => `<rect x="${ox + x * u}" y="${oy + y * u}" width="${w * u}" height="${h * u}" fill="${green ? 'rgba(129,199,132,.18)' : 'none'}" stroke="${col}" stroke-width="3"/><text x="${ox + (x + w / 2) * u}" y="${oy + (y + h / 2) * u + 2}" font-size="26" text-anchor="middle" fill="${col}">${t}</text><text x="${ox + (x + w / 2) * u}" y="${oy + (y + h / 2) * u + 30}" font-size="20" text-anchor="middle" fill="${col}">${nb}</text>`;
  return SV('0 0 480 300', 460, `<rect width="480" height="300" fill="#f3efe0"/>${R(2, 0, 4, 2, '▲', '6')}${R(0, 2, 2, 3, '●', '3')}${R(2, 2, 4, 3, '★', '8')}${R(6, 2, 2, 3, '', '7')}${R(8, 2, 4, 3, '', '4')}${R(2, 5, 4, 2, '', '2')}
  <text x="300" y="${oy + 22}" font-size="15" fill="${col}">컨베이어 수동 운전 번호:</text><text x="300" y="${oy + 44}" font-size="15" fill="${col}">상자를 접었을 때</text><text x="300" y="${oy + 66}" font-size="15" fill="${col}">★ ● ▲ 면과 마주 보는</text><text x="300" y="${oy + 88}" font-size="15" fill="${col}">면의 수를 차례로!</text>
  <text x="300" y="${oy + 250}" font-size="13" fill="${col}">— 윤 (마주 보는 면은 모양과 크기가 같아요)</text>`, '#f3efe0'); };
const TUBES = [['vin', '식초', '#e53935'], ['soap', '비눗물', '#26a69a'], ['lem', '레몬즙', '#f06292'], ['lime', '석회수', '#c0ca33'], ['sug', '설탕물', '#7e57c2'], ['clean', '유리 세정제', '#43a047'], ['fizz', '탄산수', '#ec407a']];
const chartSVG = () => SV('0 0 520 250', 480, `<rect width="520" height="250" fill="#fff"/><text x="260" y="32" font-size="20" text-anchor="middle" fill="#4a148c">붉은 양배추 지시약 색깔표</text>
  ${[['#e53935', '빨강'], ['#f06292', '분홍'], ['#7e57c2', '보라'], ['#1e88e5', '파랑'], ['#43a047', '초록'], ['#c0ca33', '노랑']].map(([cc, t], i) => `<rect x="${30 + i * 78}" y="52" width="64" height="40" rx="6" fill="${cc}"/><text x="${62 + i * 78}" y="112" font-size="15" text-anchor="middle" fill="#333">${t}</text>`).join('')}
  <path d="M30,124 h142" stroke="#e53935" stroke-width="6"/><text x="101" y="148" font-size="16" text-anchor="middle" fill="#c62828">산성</text>
  <path d="M186,124 h64" stroke="#7e57c2" stroke-width="6"/><text x="218" y="148" font-size="16" text-anchor="middle" fill="#5e35b1">중성</text>
  <path d="M264,124 h220" stroke="#1e88e5" stroke-width="6"/><text x="374" y="148" font-size="16" text-anchor="middle" fill="#1565c0">염기성</text>
  <text x="260" y="186" font-size="15" text-anchor="middle" fill="#455a64">원래 지시약은 보라색이에요. 산성 용액에 넣으면 붉은 쪽으로,</text><text x="260" y="208" font-size="15" text-anchor="middle" fill="#455a64">염기성 용액에 넣으면 푸른·초록·노란 쪽으로 바뀌어요.</text>`);
const tubesSVG = () => SV('0 0 520 130', 480, TUBES.map(([, n, cc], i) => `<g transform="translate(${12 + i * 72},8)">${tubeSVG(cc, n).replace('<svg ', '<svg x="0" y="0" ')}</g>`).join(''), '#f5f5f5');

const room1 = {
  id: 'lab', name: '씨앗 연구실',
  bounds: { type: 'rect', hw: 6.0, hd: 4.0 },
  start: { x: -1.0, z: 2.1, yaw: .25 },
  backStart: { x: -1.0, z: 2.1, yaw: .25 },
  bg: 0x16201e, exposure: 1.25, models: ['tortoise'], decoys: ['vault', 'growth', 'door'],
  sparkY: { intercom: 1.9, board: 2.4, drawer: 1.1, fridge: 2.15, tubes: 1.3, chem: 2.2, sort: 1.35, dock: 1.5, note: 1.25, conv: 1.65, belt: 1.25, window: 2.75, clock: 3.0, tray: 1.25 },
  intro: '번쩍! 우르릉— 정전이 끝나고 불이 다시 들어왔는데… 실험대의 씨앗 상자가 사라지고 문이 잠겼어요! 벽의 인터폰이 지지직거려요.',
  hints: [
    '인터폰으로 윤 박사님 이야기를 듣고 화이트보드를 봐요. 관리 서랍에 컨베이어 비상 열쇠가 있어요. 컨베이어 수동 운전 번호는 연구 노트에 ‘보이지 않는 잉크’로 적혀 있어요.',
    '서랍 번호는 씨앗 상자에 넣은 봉투 수: 84개의 3/4이에요. 약품장은 지시약 색깔표를 보고 산성 용액만 골라요. 냉장고의 양배추 즙을 분무기에 담아 노트에 뿌려요. 충전대 틈의 카드는 핀셋으로!',
    '84 × 3/4 = 63 → 🔑 비상 열쇠. 약품장: 식초·레몬즙·탄산수 → 🧴 분무기. 🥬 양배추 즙 + 🧴 분무기 = 🟣 지시약 → 노트에 뿌리면 전개도. ★–4, ●–7, ▲–2 → 컨베이어 4·7·2. 분류대 🥢 핀셋으로 충전대의 📟 카드 ①을 꺼내고 컨베이어에 올라타요.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 41;
    const P = scene; const W = new THREE.Group(); P.add(W);
    const skyM = skySphere(c, skyStorm(c, 0), 55); P.add(skyM);
    const H = 3.2;
    /* 바닥 · 천장 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(12, 8), M(0xffffff, { r: .55, map: tileTex(c, [3, 2], '#dfe3df', '#d3d9d4') })); fl.rotation.x = -Math.PI / 2; W.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(12, 8), M(0xf4f6f4, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; W.add(ce);
    const panels = []; for (const [x, z, on] of [[-3.6, -1.6, 1], [0, -1.6, 0], [3.6, -1.6, 1], [-3.6, 1.8, 0], [0, 1.8, 1], [3.6, 1.8, 0]]) { const p = at(box(1.6, .04, .6, M(0xffffff, { e: on ? 0xd8f0ff : 0x445055, ei: on ? .9 : .3 })), x, H - .03, z); W.add(p); panels.push(p); }
    /* 벽: 아래는 민트색, 위는 흰색 */
    const wallT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#f1f3ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#9fd3c7'; g.fillRect(0, h * .68, w, h * .32); g.fillStyle = '#5fa898'; g.fillRect(0, h * .67, w, 4); }, [1, 1]);
    const wpiece = (x0, x1, y0, y1, z, rot) => { const w = x1 - x0, h = y1 - y0; const t = wallT.clone(); t.needsUpdate = true; t.repeat.set(w / 3.2, h / H); t.offset.set(0, y0 / H); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { r: .85, map: t })); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); const g2 = new THREE.Group(); g2.add(m); g2.rotation.y = rot; g2.position.z = 0; const holder = new THREE.Group(); holder.add(g2); return { holder, m }; };
    const addWall = (pieces, place) => { for (const [x0, x1, y0, y1] of pieces) { const { holder } = wpiece(x0, x1, y0, y1, 0, 0); place(holder); W.add(holder); } };
    addWall([[-6, -5.2, 0, H], [1.2, 6, 0, H], [-5.2, 1.2, 0, 1.05], [-5.2, 1.2, 2.65, H]], h => { h.position.z = -4; });
    addWall([[-6, 6, 0, H]], h => { h.rotation.y = Math.PI; h.position.z = 4; });
    addWall([[-4, 4, 0, H]], h => { h.rotation.y = Math.PI / 2; h.position.x = -6; });
    addWall([[-4, 2.2, 0, H], [3.4, 4, 0, H], [2.2, 3.4, 0, .55], [2.2, 3.4, 2.1, H]], h => { h.rotation.y = -Math.PI / 2; h.position.x = 6; });
    /* 북쪽 큰 창 (빗물이 흘러요) */
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.6), M(0x9fc6d6, { t: true, op: .22, r: .1 })); glass.position.set(-2, 1.85, -4.0); glass.material.depthWrite = false; W.add(glass);
    const stT = streakTex(c, [3, 1]); const streak = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.6), new THREE.MeshBasicMaterial({ map: stT, transparent: true, depthWrite: false })); streak.position.set(-2, 1.85, -3.99); W.add(streak);
    const mulM = M(0x546e7a, { r: .5, m: .3 }); for (const x of [-5.2, -3.1, -0.9, 1.2]) W.add(at(box(.08, 1.6, .12, mulM), x, 1.85, -4)); W.add(at(box(6.5, .08, .2, mulM), -2, 1.05, -3.95)); W.add(at(box(6.5, .08, .12, mulM), -2, 2.65, -4));
    /* 창밖: 비 오는 정원과 멀리 불 켜진 열대 돔 */
    const og = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), M(0x2d3b2c, { r: 1 })); og.rotation.x = -Math.PI / 2; og.position.set(0, -.3, -24); W.add(og);
    const domeO = new THREE.Group(); domeO.position.set(10, -.3, -26); W.add(domeO);
    const dGlow = new THREE.Mesh(new THREE.SphereGeometry(11, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x5f9a6a, transparent: true, opacity: .55, fog: false })); domeO.add(dGlow);
    for (let i = 0; i < 12; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(11.02, .07, 4, 24, Math.PI), new THREE.MeshBasicMaterial({ color: 0xcfd8dc })); rib.rotation.y = i / 12 * Math.PI; domeO.add(rib); }
    const arumSh = new THREE.Mesh(new THREE.ConeGeometry(.9, 4, 10), new THREE.MeshBasicMaterial({ color: 0x23301f })); arumSh.position.set(-1, 2, -2); domeO.add(arumSh);
    const steamO = sprite(c, glowTex(c, '230,240,235'), 6, .35, false); steamO.position.set(-1, 4.6, -2); domeO.add(steamO);
    for (let i = 0; i < 16; i++) { const t = roundTree(c, 3 + rr() * 2.5, 1.2 + rr() * .8, 0x24331f, 0x2b2118); t.position.set(-30 + i * 4 + rr() * 2, -.3, -14 - rr() * 14); W.add(t); }
    const desO = new THREE.Group(); desO.position.set(-10, -.3, -13); W.add(desO); desO.add(at(box(10, 1.2, 5, M(0x4e342e, { r: 1 })), 0, .6, 0)); desO.add(at(box(10, 5.2, .4, M(0x5d4037, { r: 1 })), 0, 2.6, -2.5)); const dRoof = new THREE.Mesh(new THREE.PlaneGeometry(10, 5.8), new THREE.MeshBasicMaterial({ color: 0xffb070, transparent: true, opacity: .55, side: THREE.DoubleSide })); dRoof.position.set(0, 3.1, 0); dRoof.rotation.x = -Math.PI / 2 + .72; desO.add(dRoof);
    for (const [x, z] of [[-6, -9], [2, -10], [-1, -16]]) { W.add(at(cyl(.05, .06, 3, M(0x333333), 6), x, 1.2, z)); const lp = sprite(c, glowTex(c, '255,220,150'), 1.2, .9); lp.position.set(x, 2.8, z); W.add(lp); }
    const rain = rainField(c, 520, -14, 16, -30, -4.4, -.3, 12); W.add(rain.m);
    /* 북쪽 긴 실험대 */
    const benchM = M(0xe8eceb, { r: .5 }), topM = M(0x37474f, { r: .35 }); W.add(at(box(7.4, .86, .66, benchM), -1.9, .43, -3.4)); W.add(at(box(7.5, .05, .72, topM), -1.9, .885, -3.4));
    for (let x = -5.3; x < 1.6; x += .92) W.add(at(box(.86, .7, .02, M(0xcfd8dc, { r: .5 })), x + .44, .45, -3.06));
    for (let x = -5.4; x <= 1.4; x += .9) col(x, -3.35, .48);
    /* 시험관 꽂이 (색깔표) */
    const tbG = new THREE.Group(); tbG.position.set(-4.4, .91, -3.45); W.add(tbG); tbG.add(at(box(1.1, .06, .24, M(0xffffff, { r: .4 })), 0, .12, 0));
    TUBES.forEach(([, , cc], i) => { const x = -.45 + i * .15; tbG.add(at(cyl(.025, .025, .22, M(0xeef6f8, { t: true, op: .5 }), 8), x, .14, 0)); tbG.add(at(cyl(.022, .022, .1, M(cc, { r: .3 }), 8), x, .08, 0)); });
    const chT = screen(c, .56, .34, 256, 160, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); TXT(g, '지시약 색깔표', w / 2, 24, 22, '#4a148c'); ['#e53935', '#f06292', '#7e57c2', '#1e88e5', '#43a047', '#c0ca33'].forEach((cc, i) => { g.fillStyle = cc; g.fillRect(16 + i * 38, 50, 32, 40); }); TXT(g, '산성 ← 중성 → 염기성', w / 2, 120, 20, '#333'); });
    chT.position.set(.1, .42, -.13); tbG.add(chT); hit(c, tbG, 1.1, .5, .4, 0, .2, 0); obj('tubes', tbG, [-4.4, -2.3], '시험관 꽂이와 색깔표', 1.9);
    /* 빈 파란 바구니 (씨앗 상자가 있던 곳) */
    const trG = new THREE.Group(); trG.position.set(-2.0, .91, -3.35); W.add(trG); trG.add(at(box(.6, .1, .42, M(0x1e88e5, { r: .4 })), 0, .05, 0)); trG.add(at(box(.52, .02, .34, M(0x0d47a1)), 0, .095, 0));
    const trk = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .3), new THREE.MeshBasicMaterial({ map: ctex(256, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(40,40,40,.55)'; for (let x = 6; x < w; x += 14) { g.fillRect(x, 14, 8, 6); g.fillRect(x, 44, 8, 6); } }), transparent: true, depthWrite: false }));
    trk.rotation.x = -Math.PI / 2; trk.position.set(.95, .005, 0); trG.add(trk); hit(c, trG, .7, .3, .5, 0, .1, 0); obj('tray', trG, [-2.0, -2.3], '텅 빈 파란 바구니', 1.9);
    /* 연구 노트 */
    const ntG = new THREE.Group(); ntG.position.set(-.2, .91, -3.3); W.add(ntG); ntG.add(at(box(.5, .03, .36, M(0x2e7d32, { r: .6 })), 0, .015, 0));
    const pageT = ctex(256, 180, (g, w, h) => { g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,160,200,.35)'; for (let y = 20; y < h; y += 16) { g.beginPath(); g.moveTo(8, y); g.lineTo(w - 8, y); g.stroke(); } g.fillStyle = '#bbb'; g.fillRect(w / 2 - 1, 0, 2, h); });
    const page = new THREE.Mesh(new THREE.PlaneGeometry(.46, .32), M(0xffffff, { r: .9, map: pageT })); page.rotation.x = -Math.PI / 2; page.position.y = .034; ntG.add(page); hit(c, ntG, .6, .2, .45, 0, .05, 0); obj('note', ntG, [-.2, -2.3], '윤 박사의 연구 노트', 1.9);
    /* 씨앗 금고 문 (둥근 강철 문) */
    const vG = new THREE.Group(); vG.position.set(4.3, 1.25, -3.96); W.add(vG); vG.add(new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, .1, 40), M(0x78909c, { r: .35, m: .4 }))); vG.children[0].rotation.x = Math.PI / 2;
    const vd = new THREE.Mesh(new THREE.CylinderGeometry(.92, .92, .14, 40), M(0xb0bec5, { r: .3, m: .45, map: ctex(128, 128, (g, w, h) => { g.fillStyle = '#b0bec5'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(rr() * w, rr() * h, 3, 1); } }) })); vd.rotation.x = Math.PI / 2; vd.position.z = .05; vG.add(vd);
    const wh = new THREE.Mesh(new THREE.TorusGeometry(.28, .03, 6, 20), M(0x455a64, { m: .5, r: .3 })); wh.position.z = .14; vG.add(wh); for (let i = 0; i < 3; i++) { const sp = box(.56, .04, .04, M(0x455a64, { m: .5 })); sp.rotation.z = i * Math.PI / 3; sp.position.z = .14; vG.add(sp); }
    const vl = label(c, .9, .2, '씨앗 금고 −18 °C', '#263238', '#80deea', 30); vl.position.set(0, 1.2, .02); vG.add(vl); const frost = sprite(c, glowTex(c, '220,240,255'), 1.2, .25, false); frost.position.set(0, -.8, .3); vG.add(frost);
    hit(c, vG, 2, 2, .3, 0, 0, .1); obj('vault', vG, [4.3, -2.6], '씨앗 금고 문', 2.0);
    /* 약품장 (동쪽 벽, 유리문) */
    const cG = new THREE.Group(); cG.position.set(5.72, 0, -1.8); cG.rotation.y = -Math.PI / 2; W.add(cG); const cabM = M(0xeceff1, { r: .4 });
    cG.add(at(box(1.4, .05, .5, cabM), 0, .02, 0)); cG.add(at(box(1.4, .05, .5, cabM), 0, 1.92, 0)); for (const k of [-1, 1]) cG.add(at(box(.05, 1.9, .5, cabM), k * .68, .96, 0)); cG.add(at(box(1.4, 1.9, .03, cabM), 0, .96, -.24));
    for (const y of [.5, 1.0, 1.45]) cG.add(at(box(1.3, .03, .44, M(0xffffff, { t: true, op: .6 })), 0, y, 0));
    const bcols = [0xe53935, 0x43a047, 0x7e57c2, 0xffb300, 0x1e88e5, 0x8d6e63, 0x26a69a]; for (let i = 0; i < 12; i++) { const y = [.52, 1.02, 1.47][i % 3], x = -.5 + Math.floor(i / 3) * .3 + (i % 2) * .08; cG.add(at(cyl(.05, .06, .22, M(bcols[i % 7], { r: .3, t: true, op: .85 }), 10), x, y + .12, (i % 2 ? .05 : -.08))); }
    const spr = new THREE.Group(); spr.position.set(.45, 1.02, .05); cG.add(spr); spr.add(at(cyl(.05, .055, .16, M(0xf5f5f5, { r: .3, t: true, op: .7 }), 10), 0, .08, 0)); spr.add(at(box(.06, .07, .1, M(0x1976d2)), 0, .2, .02));
    const cDoors = [-1, 1].map(k => { const h = new THREE.Group(); h.position.set(k * .68, .96, .25); cG.add(h); h.add(at(box(.68, 1.86, .03, M(0xcfe8f0, { t: true, op: .3, r: .1 })), -k * .34, 0, 0)); h.add(at(box(.68, .05, .04, cabM), -k * .34, .91, 0)); h.add(at(box(.68, .05, .04, cabM), -k * .34, -.91, 0)); return h; });
    const cl = label(c, .9, .2, '약품장 · 산성은 빨간 칸', '#c62828', '#ffffff', 30); cl.position.set(0, 2.1, .2); cG.add(cl); const lockL = at(sph(.04, M(0xff1744, { e: 0xff1744, ei: 1 }), 8), 0, 1.0, .29); cG.add(lockL);
    hit(c, cG, 1.4, 2, .6, 0, 1, 0); obj('chem', cG, [4.6, -1.8], '약품장', 2.0); col(5.6, -1.8, .55);
    /* 냉장고 (서쪽 벽) */
    const fG = new THREE.Group(); fG.position.set(-5.6, 0, -2.4); fG.rotation.y = Math.PI / 2; W.add(fG); fG.add(at(box(.8, 1.9, .7, M(0xf5f5f5, { r: .3 })), 0, .95, 0));
    const fDoor = new THREE.Group(); fDoor.position.set(.4, 0, .36); fG.add(fDoor); fDoor.add(at(box(.8, 1.86, .05, M(0xfafafa, { r: .3 })), -.4, .95, 0)); fDoor.add(at(box(.04, .5, .05, M(0x9e9e9e, { m: .5 })), -.72, 1.2, .05));
    const fl2 = label(c, .5, .14, '시약 냉장 4 °C', '#1565c0', '#fff', 30); fl2.position.set(-.4, 1.62, .03); fDoor.add(fl2);
    const jar = new THREE.Group(); jar.position.set(0, 1.05, .1); fG.add(jar); jar.add(at(cyl(.08, .08, .2, M(0x6a1b9a, { r: .2, t: true, op: .85 }), 12), 0, .1, 0)); jar.add(at(cyl(.085, .085, .04, M(0xffffff), 12), 0, .22, 0)); fG.add(at(box(.7, .03, .6, M(0xffffff, { t: true, op: .5 })), 0, 1.04, 0));
    hit(c, fG, .8, 1.9, .8, 0, .95, 0); obj('fridge', fG, [-4.6, -2.4], '냉장고', 1.9); col(-5.6, -2.4, .5);
    /* 콩나물 생장실 (보랏빛 LED) */
    const gG = new THREE.Group(); gG.position.set(-5.55, 0, -.3); gG.rotation.y = Math.PI / 2; W.add(gG); gG.add(at(box(1.1, 2.0, .8, M(0xe0e0e0, { r: .4 })), 0, 1.0, -.02));
    gG.add(at(box(1.0, 1.8, .02, M(0x221133, { e: 0x7c3aed, ei: .5 })), 0, 1.0, .39)); for (const y of [.5, 1.05, 1.6]) { gG.add(at(box(.9, .04, .5, M(0x9e9e9e)), 0, y, .1)); for (let i = 0; i < 6; i++) gG.add(at(cyl(.02, .02, .14, M(i % 2 ? 0xfff59d : 0xdce775, { e: 0x333300, ei: .3 }), 5), -.38 + i * .15, y + .08, .1)); }
    gG.add(at(box(1.0, 1.8, .02, M(0xd1c4e9, { t: true, op: .25 })), 0, 1.0, .42)); const gl = new THREE.PointLight(0xb46bff, 5, 5, 1.4); gl.position.set(0, 1.2, .9); gG.add(gl);
    hit(c, gG, 1.1, 2, .9, 0, 1, 0); obj('growth', gG, [-4.4, -.3], '콩나물 생장실', 2.0); col(-5.5, -.3, .6);
    /* 화이트보드 */
    const bd = screen(c, 2.2, 1.2, 512, 280, (g, w, h) => { g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, w, h); TXT(g, '🌱 꼬마 연구원 미션', w / 2, 34, 30, '#2e7d32'); TXT(g, '씨앗 봉투 84개 → 3/4은 씨앗 금고로', w / 2, 90, 26, '#263238'); TXT(g, '관리 서랍 번호 = 상자 속 봉투 수', w / 2, 140, 26, '#bf360c'); TXT(g, '오후 5시 냉장 트럭 ⏰', w / 2, 190, 24, '#37474f'); TXT(g, '타이탄 아룸 7년 만에 꽃봉오리!', w / 2, 238, 24, '#6a1b9a'); });
    const bdG = new THREE.Group(); bdG.position.set(-5.96, 1.6, 1.9); bdG.rotation.y = Math.PI / 2; W.add(bdG); bdG.add(bd); bdG.add(at(box(2.3, 1.3, .03, M(0x90a4ae)), 0, 0, -.02)); obj('board', bdG, [-4.6, 1.9], '화이트보드', 2.1);
    /* 씨앗 분류대 (가운데) */
    const sG = new THREE.Group(); sG.position.set(-2.2, 0, .6); W.add(sG); sG.add(at(box(2.2, .86, 1.0, M(0xe8eceb, { r: .5 })), 0, .43, 0)); sG.add(at(box(2.3, .05, 1.1, M(0x455a64, { r: .35 })), 0, .885, 0));
    for (let i = 0; i < 4; i++) { const tr = at(box(.36, .04, .26, M(0xffffff, { r: .5 })), -.75 + i * .42, .93, -.2); sG.add(tr); for (let k = 0; k < 6; k++) sG.add(at(sph(.018, M([0x5d4037, 0x8d6e63, 0x3e2723][k % 3]), 6), -.85 + i * .42 + (k % 3) * .08, .96, -.25 + Math.floor(k / 3) * .1)); }
    const lampA = rod(c, [.8, .9, .3], [.6, 1.4, .1], .02, M(0x607d8b, { m: .4 })); sG.add(lampA); sG.add(at(new THREE.Mesh(new THREE.TorusGeometry(.12, .025, 6, 20), M(0x607d8b, { m: .4 })), .55, 1.4, .05)); sG.children[sG.children.length - 1].rotation.x = Math.PI / 2;
    const tw = new THREE.Group(); tw.position.set(.1, .92, .25); sG.add(tw); for (const k of [-1, 1]) { const t = box(.2, .008, .012, M(0xcfd8dc, { m: .7, r: .2 })); t.rotation.y = k * .06; tw.add(t); }
    hit(c, sG, 2.2, 1, 1.0, 0, .5, 0); obj('sort', sG, [-2.2, 1.75], '씨앗 분류대', 1.9); col(-2.8, .6, .6); col(-1.6, .6, .6);
    /* 관리 책상과 서랍 */
    const dG = new THREE.Group(); dG.position.set(3.2, 0, .2); W.add(dG); dG.add(at(box(1.7, .05, .8, M(0x8d6e63, { r: .6 })), 0, .76, 0)); for (const [x, z] of [[-.8, -.35], [-.8, .35]]) dG.add(at(box(.05, .74, .05, M(0x5d4037)), x, .37, z));
    dG.add(at(box(.6, .72, .76, M(0xb0bec5, { r: .5 })), .52, .37, 0)); const drw = new THREE.Group(); drw.position.set(.52, .55, .38); dG.add(drw); drw.add(at(box(.56, .2, .6, M(0xcfd8dc, { r: .4 })), 0, 0, -.28)); drw.add(at(box(.2, .03, .03, M(0x455a64, { m: .5 })), 0, 0, .03));
    const kp = screen(c, .16, .1, 64, 40, (g, w, h) => { g.fillStyle = '#263238'; g.fillRect(0, 0, w, h); g.fillStyle = '#80cbc4'; for (let i = 0; i < 9; i++) g.fillRect(8 + (i % 3) * 18, 4 + Math.floor(i / 3) * 12, 12, 8); }); kp.position.set(.18, .08, .025); drw.add(kp);
    const keyM = new THREE.Group(); keyM.position.set(0, .05, -.2); drw.add(keyM); keyM.add(at(box(.12, .02, .04, M(0xffc107, { m: .6, r: .3 })), 0, 0, 0)); keyM.add(at(new THREE.Mesh(new THREE.TorusGeometry(.03, .01, 6, 12), M(0xffc107, { m: .6 })), -.08, 0, 0));
    const mon = at(box(.6, .38, .04, M(0x212121, { r: .3 })), -.3, 1.05, -.2); dG.add(mon); dG.add(at(box(.08, .2, .08, M(0x424242)), -.3, .85, -.2));
    const drP = new THREE.Group(); drP.position.set(3.72, .55, .58); W.add(drP); hit(c, drP, .6, .3, .7, 0, 0, -.25); obj('drawer', drP, [3.7, 1.45], '관리 서랍', 1.9); col(2.75, .2, .55); col(3.6, .2, .55);
    /* 남쪽: 문 · 인터폰 · 시계 */
    const dr = new THREE.Group(); dr.position.set(-4.2, 0, 3.96); W.add(dr); dr.add(at(box(1.2, 2.25, .08, M(0x78909c, { r: .4 })), 0, 1.12, 0)); dr.add(at(box(1.04, 2.12, .06, M(0xcfd8dc, { r: .4 })), 0, 1.08, -.03));
    const drL = at(sph(.05, M(0xff1744, { e: 0xff1744, ei: 1.2 }), 8), .4, 1.3, -.08); dr.add(drL); const dl = label(c, .9, .16, '정리 모드 — 잠김', '#b71c1c', '#fff', 30); dl.position.set(0, 1.9, -.07); dl.rotation.y = Math.PI; dr.add(dl);
    const ex = label(c, .5, .18, '비상구', '#1b5e20', '#ffffff', 34); ex.position.set(0, 2.5, -.05); ex.rotation.y = Math.PI; ex.material.color = new THREE.Color(1.4, 1.4, 1.4); dr.add(ex);
    hit(c, dr, 1.2, 2.2, .2, 0, 1.1, 0); obj('door', dr, [-4.2, 3.0], '연구실 문', 1.9);
    const ic = new THREE.Group(); ic.position.set(-2.9, 1.45, 3.96); ic.rotation.y = Math.PI; W.add(ic); ic.add(box(.22, .32, .05, M(0xeceff1, { r: .4 }))); const icL = at(sph(.018, M(0x76ff03, { e: 0x76ff03, ei: 1 }), 6), 0, .11, .03); ic.add(icL);
    for (let i = 0; i < 4; i++) ic.add(at(box(.14, .012, .01, M(0x546e7a)), 0, .02 - i * .025, .03)); ic.add(at(box(.08, .05, .02, M(0x26a69a)), 0, -.1, .03)); hit(c, ic, .3, .4, .2); obj('intercom', ic, [-2.9, 3.0], '인터폰', 1.8);
    const clT = ctex(256, 96, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); });
    const clk = new THREE.Mesh(new THREE.PlaneGeometry(.6, .22), new THREE.MeshBasicMaterial({ map: clT })); const ckG = new THREE.Group(); ckG.position.set(-1.5, 2.55, 3.97); ckG.rotation.y = Math.PI; ckG.add(clk); ckG.add(at(box(.66, .28, .04, M(0x37474f)), 0, 0, -.025)); W.add(ckG); hit(c, ckG, .7, .3, .2); obj('clock', ckG, [-1.5, 3.0], '벽시계', 2.2);
    /* 로봇 충전대 */
    const kG = new THREE.Group(); kG.position.set(-.3, 0, 3.45); W.add(kG); kG.add(at(cyl(.45, .5, .05, M(0xffeb3b, { r: .6 }), 24), 0, .025, 0)); kG.add(at(cyl(.36, .36, .055, M(0x37474f, { r: .6 }), 24), 0, .03, 0));
    kG.add(at(box(.7, 1.1, .1, M(0xeceff1, { r: .4 })), 0, .55, .42)); const kL = at(sph(.03, M(0xff9100, { e: 0xff9100, ei: 1 }), 8), 0, 1.0, .36); kG.add(kL);
    const rc = screen(c, .5, .34, 256, 176, (g, w, h) => { g.fillStyle = '#00897b'; g.fillRect(0, 0, w, 36); TXT(g, 'SJ-3 작업 규칙', w / 2, 20, 22, '#fff'); g.fillStyle = '#eceff1'; g.fillRect(0, 36, w, h - 36); ['① 00:00 → 정리 모드', '② 문 잠그기·화분 줄 맞추기', '③ 파란 바구니 → 시원한 곳', '④ 되돌리기: 카드 ①②③'].forEach((t, i) => TXT(g, t, 14, 58 + i * 32, 18, '#263238', 'left')); });
    rc.position.set(0, .72, .36); rc.rotation.y = Math.PI; kG.add(rc); const kc = at(box(.12, .08, .005, M(0xe0f2f1, { e: 0x004d40, ei: .1 })), .2, .32, .37); kG.add(kc);
    hit(c, kG, .9, 1.2, .5, 0, .5, .2); obj('dock', kG, [-.3, 2.45], '로봇 충전대 (비었어요)', 1.9); col(-.3, 3.55, .4);
    /* 컨베이어와 비닐 발 */
    const cv = conveyor(c, 5.4, .9, .75); cv.g.position.set(3.3, 0, 2.8); W.add(cv.g); for (let x = 1.0; x <= 5.6; x += .8) col(x, 2.8, .5);
    const cv2 = conveyor(c, 8, .9, .75); cv2.g.position.set(10, 0, 2.8); W.add(cv2.g);
    const tun = new THREE.Mesh(new THREE.BoxGeometry(8, 1.8, 1.4), M(0x37474f, { r: .9, side: THREE.BackSide })); tun.position.set(10, 1.25, 2.8); W.add(tun); const tEnd = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.8), new THREE.MeshBasicMaterial({ color: 0xffc078 })); tEnd.position.set(13.95, 1.25, 2.8); tEnd.rotation.y = -Math.PI / 2; W.add(tEnd); const tl = new THREE.PointLight(0xffb74d, 4, 6, 1.3); tl.position.set(12, 1.6, 2.8); W.add(tl);
    const sc = stripCurtain(c, 1.2, 1.55); sc.g.position.set(5.98, 2.08, 2.8); sc.g.rotation.y = Math.PI / 2; W.add(sc.g);
    const ol = label(c, 1.2, .18, '→ 사막 온실 화분 창고', '#5d4037', '#ffe0b2', 30); ol.position.set(5.96, 2.3, 2.8); ol.rotation.y = -Math.PI / 2; W.add(ol);
    hit(c, cv.g, 5.4, .3, 1.0, 0, .7, 0); obj('belt', cv.g, [3.3, 1.75], '컨베이어 벨트', 2.0);
    const cpG = new THREE.Group(); cpG.position.set(1.0, 0, 1.9); cpG.rotation.y = -.6; W.add(cpG); cpG.add(at(box(.14, 1.0, .14, M(0x607d8b, { r: .4 })), 0, .5, 0)); cpG.add(at(box(.5, .36, .12, M(0x455a64, { r: .4 })), 0, 1.12, .04));
    const cpT = ctex(256, 180, (g, w, h) => { g.fillStyle = '#102027'; g.fillRect(0, 0, w, h); TXT(g, '컨베이어 수동 운전', w / 2, 30, 24, '#80cbc4'); TXT(g, '🔑 비상 열쇠를 꽂으세요', w / 2, 100, 24, '#ffcc80'); });
    const cpS = new THREE.Mesh(new THREE.PlaneGeometry(.42, .28), new THREE.MeshBasicMaterial({ map: cpT })); cpS.position.set(0, 1.13, .105); cpG.add(cpS); hit(c, cpG, .5, 1.3, .3, 0, .7, 0); obj('conv', cpG, [1.3, 1.15], '컨베이어 조종판', 1.8); col(1.0, 1.9, .22);
    /* 창 쪽 번개 확인용 히트 */
    const wnG = new THREE.Group(); wnG.position.set(-2.6, 1.85, -3.98); W.add(wnG); hit(c, wnG, 3, 1.5, .1); obj('window', wnG, [-2.9, -2.35], '비 오는 창밖', 2.6);
    /* 빛 */
    P.add(new THREE.HemisphereLight(0xdfeaf0, 0x55524a, .6)); P.add(new THREE.AmbientLight(0xffffff, .28));
    for (const [x, z, i] of [[-3.6, -1.6, 6], [3.6, -1.6, 6], [0, 1.8, 6]]) { const L = new THREE.PointLight(0xe8f4ff, i, 10, 1.25); L.position.set(x, H - .3, z); W.add(L); }
    const ex2 = new THREE.PointLight(0xff3d3d, 1.5, 3, 1.5); ex2.position.set(-4.2, 2.4, 3.6); W.add(ex2);
    const flashL = new THREE.PointLight(0xcfe3ff, 0, 18, 1.1); flashL.position.set(-2, 2.4, -5.5); W.add(flashL);
    return { W, skyM, rain, stT, cv, cv2, sc, cDoors, lockL, spr, fDoor, jar, drw, keyM, pageT, page, clT, kc, kL, cpT, flashL, drL, icL, panels };
  },
  objects: {
    intercom(a) {
      if (!a.flag('ic1')) { a.setFlag('ic1'); a.done('intercom'); a.look('📞 인터폰 — 윤나래 박사', '<div class="paper" style="line-height:1.75">“치직— 괜찮니? 번개 때문에 10초쯤 정전이 됐어. 나는 트럭 맞으러 정문에 나와 있었는데, 연구실 문이 <b>잠겨서</b> 못 들어가겠어!<br>뭐? <b>씨앗 상자</b>가 없어졌다고? 오늘 <b>오후 5시 냉장 트럭</b>으로 백두대간 씨앗 금고에 보낼 <b>광릉요강꽃 씨앗</b>인데… 멸종 위기 식물이라 정말 소중해.<br>문은 정전 뒤에 ‘<b>정리 모드</b>’가 걸려서 안에서도 밖에서도 안 열려. 대신 <b>관리 서랍</b>의 <b>비상 열쇠</b>로 <b>컨베이어</b>를 수동으로 돌리면 사막 온실까지 나갈 수 있어. 서랍 번호는 <b>화이트보드</b>에 적어 뒀어.<br>그런데… 너도 이 냄새 맡았니? 열대 돔 쪽에서 뜨뜻하고 고약한 냄새가… 아이들이 말하는 ‘<b>초록 돔 괴물</b>’은 그냥 소문일 텐데.”</div>', 'ic1'); return; }
      let m;
      if (!a.flag('board')) m = '“화이트보드부터 봐! 서랍 번호가 거기 있어.”';
      else if (!a.flag('drawer')) m = '“서랍 번호는 상자에 넣은 봉투 수야. 84개의 <b>3/4</b>! 분수의 곱셈으로 계산해 봐.”';
      else if (!a.has('indic') && !a.flag('netSeen')) m = '“노트는 <b>베이킹 소다 물</b>로 써서 안 보여. 냉장고의 <b>붉은 양배추 즙</b>을 <b>분무기</b>에 담아 뿌려 봐. 분무기는 약품장 안에 있어!”';
      else if (!a.flag('conv')) m = '“노트에 나타난 상자 전개도를 머릿속으로 접어 봐. ★ 면과 <b>마주 보는</b> 면!”';
      else if (!a.has('card1')) m = '“충전대 틈에 미션 카드 ①을 꽂아 뒀는데 깊이 들어갔나 봐. 손가락은 안 들어가. 씨앗 분류대의 <b>핀셋</b>을 써!”';
      else m = '“이제 컨베이어에 올라타! 사막 온실에는 강 정원사님 메모가 있을 거야. 조심해!”';
      a.toast(`📞 ${m}`, 4200);
    },
    board(a) { a.setFlag('board'); a.look('화이트보드', boardSVG(), 'board'); },
    drawer(a) {
      if (a.flag('drawer')) { a.toast('서랍 안에는 고무줄과 볼펜만 남았어요.', 1500); return; }
      a.lock({ type: 'number', title: '관리 서랍', intro: '<p>숫자 자물쇠 옆에 윤 박사님 글씨: “<b>씨앗 상자에 넣은 봉투 수</b>”</p>', placeholder: '봉투 수', max: 4, answer: '63',
        wrong: v => { v = String(v).replace(/\D/g, ''); return v === '21' ? '그건 상자에 넣고 남은 봉투 수(1/4)예요.' : v === '28' ? '84 ÷ 3만 했네요. 3/4은 1/4이 3개예요.' : v === '252' ? '84 × 3만 하면 안 돼요. 3/4은 4로 나누는 것도 잊지 마요.' : v === '112' ? '84 ÷ 3/4이 아니라 84 × 3/4이에요. 전체보다 작아야 해요!' : v === '84' ? '84개 전부가 아니라 그중 3/4만 상자에 넣었어요.' : v === '81' || v === '87' ? '분수의 곱셈이에요: 84 × 3/4 = (84 ÷ 4) × 3' : null; },
        ok: '딸깍! 서랍이 열렸어요.', onSolve: () => { a.setFlag('drawer'); a.done('drawer'); const r = a.refsOf(0); if (r) r.dw = 0; a.give('key', '컨베이어 수동 운전용 비상 열쇠예요.');
          setTimeout(() => a.look('서랍 속 쪽지', '<div class="paper" style="line-height:1.8">“비상 열쇠: 컨베이어 수동 운전용.<br>수동 운전 번호는 내 <b>연구 노트</b>에 <b>보이지 않는 잉크(베이킹 소다 물)</b>로 적어 둠. 양배추 지시약을 뿌리면 보여요! — 윤나래”</div>', 'dnote'), 1300); } });
    },
    tubes(a) { a.setFlag('tubes'); a.look('시험관 꽂이와 색깔표', `${tubesSVG()}${chartSVG()}<p>오늘 수업 때 시험관마다 붉은 양배추 지시약을 떨어뜨려 둔 색이 그대로 남아 있어요.</p>`, 'tubes'); },
    chem(a) {
      if (a.flag('chem')) { a.toast('약품장 유리문이 열려 있어요. 산성 용액은 모두 빨간 칸에 정리했어요.', 1800); return; }
      a.lock({ type: 'pick', title: '약품장 정리 자물쇠', intro: '<p>문에 붙은 쪽지: “<b>산성 용액</b>만 빨간 칸으로! 산성 병을 <b>모두</b> 고르면 문이 열려요.”</p><p class="small">시험관 색은 양배추 지시약을 떨어뜨렸을 때의 색이에요. 시험관 꽂이 옆 색깔표를 떠올려 봐요.</p>',
        items: TUBES.map(([k, n, cc]) => ({ k, n, svg: tubeSVG(cc, '') })), need: ['vin', 'lem', 'fizz'],
        ok: '딸깍! 빨간불이 초록불로 바뀌고 유리문이 열렸어요.', onSolve: () => { a.setFlag('chem'); a.done('chem'); const r = a.refsOf(0); if (r) r.ce = 0; a.give('spray', '빈 분무기를 찾았어요. 무언가를 담아 뿌릴 수 있어요.'); } });
    },
    fridge(a) {
      if (a.flag('fridge')) { a.toast('냉장고에는 시약병들만 남았어요. 차가운 바람이 나와요.', 1500); return; }
      a.setFlag('fridge'); a.done('fridge'); const r = a.refsOf(0); if (r) r.fe = 0; a.give('cabbage', '윤 박사님이 수업 때 쓰려고 끓여 둔 보라색 붉은 양배추 즙이에요. 산과 염기를 알려 주는 지시약이 돼요.');
    },
    sort(a) { if (a.has('tweez') || a.flag('sort')) { a.toast('씨앗 분류대예요. 쟁반마다 씨앗이 크기별로 나뉘어 있어요.', 1600); return; } a.setFlag('sort'); a.done('sort'); a.give('tweez', '작은 씨앗을 집는 길고 가는 핀셋이에요. 좁은 틈에 쏙 들어가요.'); },
    dock(a, sel) {
      if (sel === 'tweez' && !a.has('card1') && !a.flag('card1')) { a.setFlag('card1'); a.done('dock'); a.give('card1', '거울 글씨로 된 명령 카드예요. 소지품에서 눌러 자세히 봐요.'); const r = a.refsOf(0); if (r) r.kc.visible = false;
        setTimeout(() => a.look('📟 명령 카드 ①', `${cardSVG(1, CARD_DIRS[0])}<p>글씨가 <b>거울에 비친 것처럼</b> 좌우가 뒤집혀 있어요. 로봇 눈 전용 카드래요.</p>`, 'card1'), 1300); return; }
      if (sel) { a.wrongItem(); return; }
      a.setFlag('rule'); a.look('로봇 충전대 — SJ-3 작업 규칙표', `${ruleSVG()}<p>충전대는 텅 비었고, 바닥에 고무바퀴 자국이 컨베이어 쪽으로 나 있어요. ${a.flag('card1') ? '' : '규칙표 아래 <b>좁은 틈</b>에 하얀 카드 끝이 보여요. 손가락은 안 들어가요.'}</p>`, 'rule');
    },
    note(a, sel) {
      if (a.flag('netSeen')) { a.look('연구 노트 (지시약으로 나타난 글씨)', `${netSVG()}`, 'net'); return; }
      if (sel === 'indic') { a.setFlag('netSeen'); a.done('note'); a.good(); const r = a.refsOf(0); if (r) r.nr = 1;
        a.toast('칙칙! 보라색 지시약을 뿌리자 빈 종이에 <b>초록색</b> 그림이 떠올라요!', 2600);
        setTimeout(() => a.look('연구 노트에 나타난 그림', `${netSVG()}<p>베이킹 소다 물은 <b>염기성</b>이라, 보라색 지시약이 닿은 자리만 <b>초록색</b>으로 바뀌어 글씨가 보여요.</p>`, 'net'), 1300); return; }
      if (sel === 'cabbage') { a.toast('즙을 노트에 그냥 부으면 다 젖어요. <b>분무기</b>에 담아 살살 뿌려요.', 2400); return; }
      if (sel) { a.wrongItem(); return; }
      a.setFlag('noteSeen'); a.toast('펼쳐 둔 연구 노트는 하얗게 비어 있어요. 그런데 종이가 군데군데 마른 물자국처럼 우글우글해요. 투명한 물로 무언가 쓴 걸까요?', 3200);
    },
    conv(a, sel) {
      if (a.flag('conv')) { a.toast('컨베이어가 사막 온실 쪽으로 돌아가요. 벨트에 올라타요!', 1800); return; }
      if (!a.flag('keyIn')) { if (sel === 'key') { a.take('key'); a.setFlag('keyIn'); const r = a.refsOf(0); if (r) r.keyOn = 1; a.toast('비상 열쇠를 꽂아 돌렸어요. 수동 운전 번호 화면이 켜져요!', 2200); } else { if (sel) { a.wrongItem(); return; } a.toast('컨베이어 수동 운전판이에요. <b>비상 열쇠</b> 구멍이 있어요.', 2200); } return; }
      a.lock({ type: 'dial', title: '컨베이어 수동 운전 번호', intro: '<p>화면: “수동 운전 번호 세 자리 — ★ ● ▲ 차례”</p><p class="small">번호는 윤 박사님 연구 노트에 있어요(📒 수첩에서 다시 볼 수 있어요).</p>',
        wheels: [0, 1, 2].map(() => ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']), answer: ['4', '7', '2'],
        no: '삐— 상자가 접히지 않아요! 전개도를 접으면 ★ 면과 마주 보는 면은 ★ 면과 닿지 않고, 모양과 크기가 같아요.',
        ok: '위이잉— 컨베이어가 움직여요!', onSolve: () => { a.setFlag('conv'); a.done('conv'); setTimeout(() => a.toast('벨트가 비닐 발 너머 사막 온실 쪽으로 돌아가요. SJ-3도 이 길로 갔을까요?', 3000), 1300); } });
    },
    belt(a) {
      if (a.flag('ride1')) return;
      if (!a.flag('conv')) { a.toast('컨베이어 벨트가 멈춰 있어요. 끝의 비닐 발 너머가 사막 온실 화분 창고래요. 벨트 위에 작은 바퀴 자국이…', 2600); return; }
      const miss = []; if (!a.has('indic')) miss.push('지시약 분무기'); if (!a.has('tweez')) miss.push('핀셋'); if (!a.has('card1')) miss.push('명령 카드 ①');
      if (miss.length) { a.toast(`잠깐! 한번 나가면 돌아올 수 없어요. 아직 챙기지 않은 것: <b>${miss.join(', ')}</b>`, 3200); return; }
      a.setFlag('ride1'); a.done('belt'); const r = a.refsOf(0); if (r) r.re = 0; const S = a.S; if (S && 'yaw' in S) S.yaw = -Math.PI / 2;
      a.toast('벨트 위에 쪼그려 앉았어요. 덜컹덜컹— 비닐 발을 지나 사막 온실로!', 3000);
      setTimeout(() => a.goRoom(1), 6900);
    },
    window(a) { a.setFlag('window'); a.toast('번쩍! 번개 불빛에 멀리 <b>열대 돔</b>이 보여요. 돔 한가운데 거대한 그림자가 우뚝 서 있고, 하얀 김이 피어올라요… 저게 ‘초록 돔 괴물’?', 3600); },
    clock(a) { a.setFlag('clock'); a.toast('벽시계가 <b>00:00</b>에서 깜빡여요. 정전 때 처음으로 돌아갔나 봐요. 내 손목시계는 오후 4시 20분인데…', 3200); },
    tray(a) { a.setFlag('tray'); a.toast('씨앗 상자가 있던 파란 바구니가 텅 비었어요. 옆에 작은 <b>고무바퀴 자국</b>이 컨베이어 쪽으로 이어져요. 사람 발자국은 없어요.', 3200); },
    vault(a) { a.toast('영하 18 °C 씨앗 금고 문이에요. 정전 중이라 꽉 잠겨 있어요. 씨앗은 차갑고 건조하게 두면 수십 년도 살아 있대요.', 3000); },
    growth(a) { a.toast('콩나물 생장실이에요. 빛을 받은 칸 콩나물은 떡잎이 초록색, 깜깜한 칸은 노랗고 가늘게 길쭉해요. 빛도 생물에게 영향을 줘요.', 3200); },
    door(a, sel) { if (sel === 'key') { a.toast('비상 열쇠가 안 들어가요. 이 열쇠는 컨베이어용이래요.', 2000); return; } if (sel) { a.wrongItem(); return; } a.toast('문 위 빨간 글씨: ‘정리 모드 — 잠김’. 손잡이가 꿈쩍도 안 해요.', 2200); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.W) return;
    const f = flashOf(r, tt); r.flashL.intensity = f * 30; r.skyM.material.color.setScalar(1 + f * 1.6);
    r.rain.upd(dt); r.stT.offset.y += dt * .25;
    if (r.ck === undefined) r.ck = 0; r.ck += dt; if (r.ck > .5) { r.ck = 0; r.cb = !r.cb; redraw(r.clT, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); if (r.cb) TXT(g, '00:00', w / 2, h / 2 + 4, 64, '#ff5252'); }); }
    r.drL.visible = Math.sin(tt * 3) > 0; r.kL.visible = Math.sin(tt * 5) > -.3;
    if (r.dw !== undefined) { r.dw += dt; r.drw.position.z = .38 + .4 * sm(r.dw, 0, .8); }
    if (r.ce !== undefined) { r.ce += dt; const u = sm(r.ce, 0, 1); r.cDoors[0].rotation.y = -1.6 * u; r.cDoors[1].rotation.y = 1.6 * u; r.lockL.material.color.set(0x00e676); r.lockL.material.emissive.set(0x00e676); }
    if (a.flag('chem')) r.spr.visible = false; if (a.flag('fridge')) { if (r.fe === undefined) r.fe = 9; r.fe += dt; r.fDoor.rotation.y = 1.5 * sm(r.fe, 0, .8) * (r.fe < 4 ? 1 : 1 - sm(r.fe, 4, 5)); r.jar.visible = false; }
    if (a.flag('drawer')) r.keyM.visible = false; if (a.flag('card1')) r.kc.visible = false;
    if ((r.nr || (a.flag('netSeen'))) && !r.nrDone) { r.nrDone = 1; redraw(r.pageT, (g, w, h) => { g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2e7d32'; g.lineWidth = 3; const u = 13, ox = 20, oy = 34; [[2, 0, 4, 2], [0, 2, 2, 3], [2, 2, 4, 3], [6, 2, 2, 3], [8, 2, 4, 3], [2, 5, 4, 2]].forEach(([x, y, ww, hh]) => g.strokeRect(ox + x * u, oy + y * u, ww * u, hh * u)); g.fillStyle = '#2e7d32'; g.font = '14px sans-serif'; g.fillText('★ ● ▲', 190, 60); g.fillText('↔ ?', 196, 84); }); }
    if ((a.flag('keyIn') || r.keyOn) && !r.cpOn) { r.cpOn = 1; redraw(r.cpT, (g, w, h) => { g.fillStyle = '#102027'; g.fillRect(0, 0, w, h); TXT(g, '수동 운전 번호', w / 2, 30, 24, '#80cbc4'); TXT(g, '★  ●  ▲', w / 2, 92, 40, '#fff59d'); TXT(g, '_  _  _', w / 2, 140, 34, '#fff'); }); }
    const on = a.flag('conv'); if (on) { r.cv.bt.offset.y -= dt * .6; r.cv2.bt.offset.y -= dt * .6; if (!r.cpGo) { r.cpGo = 1; redraw(r.cpT, (g, w, h) => { g.fillStyle = '#102027'; g.fillRect(0, 0, w, h); TXT(g, '수동 운전 중', w / 2, 60, 32, '#69f0ae'); TXT(g, '4 · 7 · 2  ▶▶', w / 2, 120, 30, '#fff'); }); } }
    r.sc.strips.forEach((s, i) => { s.rotation.x = on ? Math.sin(tt * 3 + i) * .06 : 0; });
    if (a.flag('ride1')) { if (r.re === undefined) r.re = 40; r.re += dt; const e = r.re;
      r.W.position.set(-7.6 * sm(e, 1.0, 6.9), -.62 * sm(e, 0, .8), -.8 * sm(e, 0, .8)); const S = a.S; if (S) { S.x = 1.4; S.z = 2.0; }
      r.sc.strips.forEach((s, i) => { const d = Math.abs(1.4 + 7.6 * sm(e, 1.0, 6.9) - 5.98); s.rotation.z = d < .8 ? Math.sin(tt * 12 + i) * .5 * (1 - d / .8) : 0; });
      r.cam = { x: 1.4, z: 2.0, yaw: -Math.PI / 2, pitch: -.1 }; }
  },
};
/* ================= 방 2: 사막 온실 (북쪽 벽돌벽에 기댄 비스듬한 유리 지붕) ================= */
const RY = z => 6.5 - .4556 * (z + 4.5);
const memoSVG = () => SV('0 0 520 330', 480, `<rect width="520" height="330" fill="#fff8e1"/><text x="260" y="34" font-size="21" text-anchor="middle" fill="#5d4037">강 정원사 메모 (화분대에 꽂혀 있어요)</text>
  ${['• 모노레일 열쇠를 또 잃어버렸네. 큰 선인장(사와로) 물 주다가', '   가시 사이로 떨어뜨린 듯. 가시 때문에 손을 못 넣겠어. 집게 같은 게 있어야…', '• 모노레일 운행 = 오늘 물 주기표대로 물통에 물(L)을 싣고 출발.', '   물 주기표는 북쪽 벽 게시판. 윤 박사님이 또 ‘보이지 않는 잉크’로 쓰셨다네.', '• 도구장 자물쇠는 아이들 미션용 ‘사막 생물 짝 맞추기’로 바꿔 놨음.', '• 타이탄 아룸 꽃봉오리에서 열이 난다! 오늘 꽃필 듯. 냄새 각오할 것.', '• 화분 열두 개는 내일 옮길 거니 그대로 둘 것. — 강'].map((t, i) => `<text x="22" y="${74 + i * 36}" font-size="15.5" fill="#4e342e">${t}</text>`).join('')}`);
const waterSVG = () => SV('0 0 520 250', 480, `<rect width="520" height="250" fill="#efe6d2"/><text x="260" y="40" font-size="22" text-anchor="middle" fill="#2e7d32">오늘 물 주기표 (지시약으로 나타난 초록 글씨)</text>
  <text x="40" y="92" font-size="18" fill="#2e7d32">• 열대 돔 수련 연못 화분: <tspan font-size="24">14</tspan>개</text><text x="40" y="132" font-size="18" fill="#2e7d32">• 화분 하나에 주는 물: <tspan font-size="24">0.45 L</tspan></text>
  <text x="40" y="176" font-size="18" fill="#2e7d32">• 모노레일 물통에 실을 물(L) = 화분 수 × 한 화분에 주는 양</text><text x="40" y="216" font-size="15" fill="#558b2f">(물을 꼭 맞게 실어야 수레가 기울지 않고 출발해요)</text>`, '#efe6d2');
const logSVG2 = () => SV('0 0 520 220', 480, `<rect width="520" height="220" fill="#102027"/><text x="260" y="36" font-size="20" text-anchor="middle" fill="#80cbc4">물 주기 모노레일 · 운행 기록</text>
  <text x="30" y="80" font-size="17" fill="#cfd8dc">14:10  강 정원사 — 열대 돔 물 주기</text><text x="30" y="112" font-size="17" fill="#ffab91">00:00  SJ-3 탑승 — ‘정리 모드’ · 짐 1개(파란 상자)</text><text x="30" y="144" font-size="17" fill="#cfd8dc">00:01  도착: 열대 돔 끝 승강장</text>
  <text x="30" y="186" font-size="16" fill="#fff59d">지금 수레 위치: 열대 돔 ▶  /  🗝️ 열쇠를 꽂고 운행 설정을 해 주세요</text>`, '#102027');
const LITH = [['k1', 0], ['k2', 1], ['k3', 0], ['k4', 0], ['k5', 1], ['k6', 0], ['k7', 1], ['k8', 0]];
const lithSVG = (live, i) => { const cols = ['#b8a58a', '#a99f8e', '#c2ab8c', '#9e978a', '#b3a28a', '#a89a84', '#bba78c', '#a3a08f']; const cc = cols[i];
  if (live) return `<svg viewBox="0 0 80 64" width="72" height="58"><ellipse cx="40" cy="52" rx="30" ry="7" fill="#d7c9a8"/><path d="M12,50 Q14,16 38,16 L38,50 Z" fill="${cc}"/><path d="M68,50 Q66,16 42,16 L42,50 Z" fill="${cc}"/><path d="M16,30 Q20,18 36,18 L36,30 Z" fill="#e9e1cf" opacity=".75"/><path d="M64,30 Q60,18 44,18 L44,30 Z" fill="#e9e1cf" opacity=".75"/><circle cx="24" cy="24" r="1.5" fill="#7a6a52"/><circle cx="56" cy="25" r="1.5" fill="#7a6a52"/><circle cx="30" cy="27" r="1.2" fill="#7a6a52"/><path d="M40,16 L40,50" stroke="#5d4a36" stroke-width="2.5"/></svg>`;
  const p = [['M14,48 Q10,26 30,20 Q52,14 64,30 Q72,46 56,50 Z'], ['M12,46 Q18,18 44,20 Q68,24 66,44 Q60,52 30,50 Z'], ['M16,48 Q12,30 26,22 Q40,12 56,22 Q70,34 62,48 Z']][i % 3][0];
  return `<svg viewBox="0 0 80 64" width="72" height="58"><ellipse cx="40" cy="52" rx="30" ry="7" fill="#d7c9a8"/><path d="${p}" fill="${cc}"/><path d="M24,28 Q34,22 46,26" stroke="#ddd2bd" stroke-width="3" fill="none" opacity=".6"/><circle cx="50" cy="38" r="2" fill="#8d8270"/></svg>`; };

function wcart(c) { const { THREE, M, box, cyl, at } = c; const cart = new THREE.Group(); const meM = new THREE.MeshStandardMaterial({ map: c.ctex(64, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#b0bec5'; g.lineWidth = 3; for (let i = 0; i <= w; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [6, 2]), transparent: true, alphaTest: .3, side: THREE.DoubleSide, roughness: .5, metalness: .3 }); const cfM = M(0x546e7a, { r: .4, m: .4 });
    cart.add(at(box(1.7, .06, 1.1, cfM), 0, 0, 0)); for (const k of [-1, 1]) { cart.add(at(box(1.7, .05, .05, M(0xffc107, { m: .3 })), 0, .95, k * .55)); cart.add(at(box(.05, .95, .05, cfM), .82, .48, k * .53)); cart.add(at(box(.05, .95, .05, cfM), -.82, .48, k * .53)); cart.add(at(box(.05, .95, .05, cfM), 0, .48, k * .53)); }
    cart.add(at(box(.05, .05, 1.1, M(0xffc107, { m: .3 })), .82, .95, 0)); const side = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .5), meM); side.position.set(0, .3, .55); cart.add(side); const side2 = side.clone(); side2.position.z = -.55; cart.add(side2);
    cart.add(at(cyl(.24, .24, .7, M(0x29b6f6, { r: .3, t: true, op: .8 }), 16), -.55, .38, -.2)); for (const k of [-1, 1]) cart.add(rod(c, [0, .95, k * .55], [0, 2.4, k * .12], .025, cfM)); cart.add(at(box(.7, .2, .25, cfM), 0, 2.5, 0)); for (const k of [-1, 1]) { const wh = cyl(.08, .08, .06, M(0x212121), 12); wh.rotation.x = Math.PI / 2; wh.position.set(k * .22, 2.62, 0); cart.add(wh); }
    const cl = label(c, .9, .16, '물 주기 수레', '#00695c', '#e0f2f1', 30); cl.position.set(0, .7, .57); cart.add(cl); return cart; }
const room2 = {
  id: 'desert', name: '사막 온실',
  bounds: { type: 'rect', hw: 10.0, hd: 4.5 },
  start: { x: -6.4, z: 1.0, yaw: -Math.PI / 2 },
  backStart: { x: -6.4, z: 1.0, yaw: -Math.PI / 2 },
  bg: 0x2a2620, exposure: 1.25, models: ['tortoise'], decoys: ['fox', 'turtle', 'pear'],
  sparkY: { memo: 1.4, cage: 1.9, barrel: 1.3, lith: 1.15, rose: 1.15, saguaro: 1.9, chart: 2.5, mono: 1.6, cart: 3.4, ddoor: 2.5, tracks: .35, pots: .9, vent: 1.8 },
  intro: '덜컹! 컨베이어가 사막 온실 화분 창고 쪽에 멈췄어요. 후끈한 공기, 모래 냄새… 비스듬한 유리 지붕 위로 소나기가 쏟아져요.',
  hints: [
    '화분대의 강 정원사 메모를 읽어요. 모노레일 수레를 불러 타야 열대 돔에 갈 수 있어요. 수레 열쇠는 큰 선인장 가시 사이에, 물 주기표는 북쪽 벽 게시판에 ‘보이지 않는 잉크’로 있어요. 명령 카드 ②는 ‘살아 있는 돌’ 전시대에 있어요.',
    '도구장은 사막 생물과 살아남는 방법을 짝지어요. 물뿌리개에 빗물을 받아 ‘죽은 척하는 풀’(부활초)에 주면 펴져요. 전시대는 가운데가 갈라지고 윗면에 창이 있는 것만 골라요. 열쇠는 연구실에서 가져온 핀셋으로, 게시판은 지시약으로!',
    '도구장: 선인장–잎이 가시·줄기에 물, 리톱스–돌멩이처럼, 사막여우–큰 귀, 사막거북–굴, 부활초–마르면 오그라들고 물 만나면 펴짐 → 🚿 물뿌리개 + 빗물 통 = 💧. 전시대: 나·마·사 → 부활초에 💧 → 📟 카드 ②. 🥢 핀셋 + 선인장 = 🗝️. 🟣 게시판 → 0.45 × 14 = 6.3 → 운행판에 6.3. 수레가 오면 타요.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 57;
    const P = scene; const W = new THREE.Group(); P.add(W);
    const skyM = skySphere(c, skyStorm(c, 0), 55); P.add(skyM);
    /* 모래 바닥과 모래 언덕 */
    const sandM = M(0xffffff, { r: 1, map: sandTex(c, [4, 2]) }); const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 9), sandM); fl.rotation.x = -Math.PI / 2; W.add(fl);
    for (const [x, z, sx, sz, h] of [[-8.4, -3.4, 2.2, 1.3, .55], [8.6, 2.6, 2.0, 1.6, .5], [-2.6, 3.7, 1.6, .9, .35], [1.2, -3.8, 1.8, .9, .4]]) { const d = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), sandM); d.scale.set(sx, h, sz); d.position.set(x, 0, z); W.add(d); }
    /* 북쪽 벽돌벽 + 벽화 */
    const bw = at(box(20.4, 6.6, .3, M(0xffffff, { r: .95, map: brickTex(c, [7, 2.6]) })), 0, 3.3, -4.65); W.add(bw);
    const mur = screen(c, 6, 2.6, 1024, 444, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffb74d'); gr.addColorStop(.6, '#ffe0b2'); gr.addColorStop(1, '#e6b673'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(w * .78, h * .3, 60, 0, 7); g.fill();
      g.fillStyle = '#d8a35a'; g.beginPath(); g.moveTo(0, h * .75); g.quadraticCurveTo(w * .3, h * .55, w * .55, h * .72); g.quadraticCurveTo(w * .8, h * .85, w, h * .7); g.lineTo(w, h); g.lineTo(0, h); g.fill();
      g.fillStyle = '#6d9a4c'; g.fillRect(w * .62, h * .35, 26, h * .45); g.fillRect(w * .62 - 40, h * .45, 40, 18); g.fillRect(w * .62 - 40, h * .35, 18, 28); g.fillRect(w * .62 + 26, h * .5, 36, 16); g.fillRect(w * .62 + 46, h * .4, 16, 26);
      g.fillStyle = '#e59a4c'; g.beginPath(); g.ellipse(w * .25, h * .72, 70, 34, 0, 0, 7); g.fill(); g.beginPath(); g.arc(w * .25 + 70, h * .6, 30, 0, 7); g.fill(); g.beginPath(); g.moveTo(w * .25 + 50, h * .52); g.lineTo(w * .25 + 40, h * .3); g.lineTo(w * .25 + 70, h * .48); g.fill(); g.beginPath(); g.moveTo(w * .25 + 80, h * .5); g.lineTo(w * .25 + 105, h * .28); g.lineTo(w * .25 + 98, h * .52); g.fill();
      g.fillStyle = '#2b2b2b'; g.beginPath(); g.arc(w * .25 + 78, h * .58, 4, 0, 7); g.fill(); g.fillStyle = '#8d6e3f'; g.beginPath(); g.ellipse(w * .45, h * .86, 40, 18, 0, 0, 7); g.fill(); TXT(g, '사막에서 살아남기', w * .5, 44, 44, '#6d4c41'); });
    const murG = new THREE.Group(); murG.position.set(-5.6, 2.2, -4.49); W.add(murG); murG.add(mur); obj('fox', murG, [-5.6, -3.3], '사막 벽화', 2.6);
    /* 남쪽: 낮은 벽돌 + 유리 */
    W.add(at(box(20.4, .5, .25, M(0xffffff, { r: .95, map: brickTex(c, [7, .3]) })), 0, .25, 4.6));
    const gM = M(0xb9d6d8, { t: true, op: .16, r: .08, side: THREE.DoubleSide }); gM.depthWrite = false; const sgl = new THREE.Mesh(new THREE.PlaneGeometry(20.4, 1.9), gM); sgl.position.set(0, 1.45, 4.6); W.add(sgl);
    const stT = streakTex(c, [8, 1]); const stM = new THREE.MeshBasicMaterial({ map: stT, transparent: true, depthWrite: false, side: THREE.DoubleSide }); const sst = new THREE.Mesh(new THREE.PlaneGeometry(20.4, 1.9), stM); sst.position.set(0, 1.45, 4.58); W.add(sst);
    const frM = M(0xeceff1, { r: .4, m: .2 }); for (let x = -10; x <= 10; x += 2.5) { W.add(at(box(.08, 1.9, .1, frM), x, 1.45, 4.6)); }
    /* 지붕 (비스듬한 유리) */
    const L = Math.hypot(9, 4.1), th = Math.atan2(4.1, 9);
    const roof = new THREE.Mesh(new THREE.PlaneGeometry(20.4, L), gM); roof.rotation.x = -Math.PI / 2 + th; roof.position.set(0, 4.45, 0); W.add(roof);
    const rst = new THREE.Mesh(new THREE.PlaneGeometry(20.4, L), new THREE.MeshBasicMaterial({ map: streakTex(c, [6, 3]), transparent: true, depthWrite: false, side: THREE.DoubleSide })); rst.rotation.x = -Math.PI / 2 + th; rst.position.set(0, 4.43, 0); W.add(rst);
    for (let x = -10; x <= 10.1; x += 2.5) { const rf = box(.1, .14, L, frM); rf.rotation.x = th; rf.position.set(x, 4.45, 0); W.add(rf); }
    W.add(at(box(20.4, .14, .14, frM), 0, 2.42, 4.6)); W.add(at(box(20.4, .2, .2, frM), 0, 6.45, -4.45));
    /* 서쪽 벽 (컨베이어 구멍) · 동쪽 벽 (모노레일 구멍) */
    const endWall = (x, hole, ry) => { const sg = ry > 0 ? -1 : 1; const sh = new THREE.Shape(); const pts = [[-4.5, 0], [4.5, 0], [4.5, 2.4], [-4.5, 6.5]].map(([z, y]) => [z * sg, y]); sh.moveTo(...pts[0]); for (const p of pts.slice(1)) sh.lineTo(...p); sh.lineTo(...pts[0]);
      const hp = new THREE.Path(); const [z0, z1, y0, y1] = hole; const hz = [[z0, y0], [z1, y0], [z1, y1], [z0, y1]].map(([z, y]) => [z * sg, y]); hp.moveTo(...hz[0]); for (const p of hz.slice(1)) hp.lineTo(...p); hp.lineTo(...hz[0]); sh.holes.push(hp);
      const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), M(0xefe4d0, { r: .9, side: THREE.DoubleSide })); m.rotation.y = ry; m.position.x = x; W.add(m); return m; };
    endWall(-10, [.4, 1.6, .55, 2.1], Math.PI / 2); endWall(10, [-4.45, -2.2, 1.9, 5.1], -Math.PI / 2);
    /* 바깥: 비 오는 정원 */
    const og = new THREE.Mesh(new THREE.PlaneGeometry(90, 50), M(0x2f3b2b, { r: 1 })); og.rotation.x = -Math.PI / 2; og.position.set(0, -.05, 28); W.add(og);
    for (let i = 0; i < 14; i++) { const t = roundTree(c, 3 + rr() * 3, 1.3 + rr(), 0x263524, 0x2b2118); t.position.set(-26 + i * 4 + rr() * 2, 0, 9 + rr() * 16); W.add(t); }
    const rainA = rainField(c, 380, -12, 12, 4.9, 16, -.1, 10); W.add(rainA.m); const rainB = [[-4.4, -1.5, 6.55], [-1.5, 1.5, 5.2], [1.5, 4.4, 3.85]].map(([z0, z1, y0]) => { const f = rainField(c, 90, -10, 10, z0, z1, y0, y0 + 7); W.add(f.m); return f; });
    /* 컨베이어 도착 */
    const cv = conveyor(c, 3.0, .9, .75); cv.g.position.set(-8.5, 0, 1.0); W.add(cv.g); for (const x of [-9.4, -8.4, -7.4]) col(x, 1.0, .5);
    const sc = stripCurtain(c, 1.2, 1.55); sc.g.position.set(-9.98, 2.08, 1.0); sc.g.rotation.y = Math.PI / 2; W.add(sc.g);
    /* 화분대 + 메모 */
    const bG = new THREE.Group(); bG.position.set(-8.0, 0, 3.85); W.add(bG); bG.add(at(box(2.2, .82, .7, M(0x8d6e63, { r: .8, map: plankTex(c, [1, 1], [150, 110, 80]) })), 0, .41, 0));
    for (let i = 0; i < 5; i++) bG.add(at(cyl(.12, .09, .18, M(0xc0663a, { r: .8 }), 12), -.8 + i * .4, .91, -.1)); bG.add(at(box(.4, .25, .3, M(0xbcaaa4, { r: .9 })), .75, .95, .1));
    const memo = screen(c, .42, .3, 256, 180, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); TXT(g, '강 정원사 메모', w / 2, 30, 24, '#5d4037'); for (let i = 0; i < 5; i++) { g.fillStyle = '#8d6e63'; g.fillRect(20, 60 + i * 22, 180 + (i % 2) * 30, 4); } });
    memo.position.set(-.3, 1.15, -.36); bG.add(memo); bG.add(at(box(.02, .5, .02, M(0x5d4037)), -.3, 1.0, -.37)); hit(c, bG, 2.2, 1.2, .8, 0, .6, 0); obj('memo', bG, [-8.0, 2.75], '화분대와 메모', 1.9); col(-8.6, 3.9, .5); col(-7.4, 3.9, .5);
    /* 도구장 (철망) */
    const tG = new THREE.Group(); tG.position.set(-9.45, 0, -2.8); tG.rotation.y = Math.PI / 2; W.add(tG); const meshT = ctex(64, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#b0bec5'; g.lineWidth = 3; for (let i = 0; i <= w; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [6, 8]);
    const meM = new THREE.MeshStandardMaterial({ map: meshT, transparent: true, alphaTest: .3, side: THREE.DoubleSide, roughness: .5, metalness: .3 });
    tG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.0), meM), 0, 1.0, .4)); for (const k of [-1, 1]) tG.add(at(box(.05, 2.0, .8, M(0x78909c, { m: .3 })), k * .8, 1.0, 0)); tG.add(at(box(1.65, .05, .8, M(0x78909c)), 0, 2.0, 0));
    tG.add(at(box(.04, 1.6, .04, M(0x8d6e63)), -.4, .8, -.1)); tG.add(at(box(.3, .1, .04, M(0x607d8b, { m: .5 })), -.4, 1.6, -.1)); tG.add(at(box(.04, 1.5, .04, M(0x8d6e63)), -.1, .75, -.15));
    const canM = new THREE.Group(); canM.position.set(.35, .2, 0); tG.add(canM); canM.add(at(cyl(.15, .17, .3, M(0x43a047, { r: .5, m: .2 }), 14), 0, 0, 0)); const sp = rod(c, [.12, .05, 0], [.38, .25, 0], .025, M(0x43a047, { m: .2 })); canM.add(sp);
    const pad = at(box(.14, .2, .06, M(0xffca28, { m: .4 })), .55, 1.1, .44); tG.add(pad); hit(c, tG, 1.7, 2.1, .9, 0, 1.0, 0); obj('cage', tG, [-8.2, -2.8], '철망 도구장', 1.9); col(-9.5, -2.8, .7);
    /* 빗물 통 (지붕 틈에서 빗물이 똑똑) */
    const rbG = new THREE.Group(); rbG.position.set(-3.2, 0, 3.9); W.add(rbG); rbG.add(at(cyl(.38, .34, .95, M(0x1e88e5, { r: .5 }), 18), 0, .48, 0)); const wtop = at(cyl(.35, .35, .02, M(0x5d9fd6, { r: .1, t: true, op: .8 }), 18), 0, .93, 0); rbG.add(wtop);
    const drip = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, RY(3.9) - .95, 6), M(0xb3e5fc, { t: true, op: .6 })); drip.position.y = (RY(3.9) + .95) / 2; rbG.add(drip); const rip = sprite(c, glowTex(c, '220,240,255'), .5, .5, false); rip.position.y = .96; rbG.add(rip);
    hit(c, rbG, .8, 1.0, .8, 0, .5, 0); obj('barrel', rbG, [-3.2, 2.85], '빗물 통', 1.8); col(-3.2, 3.9, .45);
    /* 거북 우리 */
    const pG = new THREE.Group(); pG.position.set(.6, 0, 2.4); W.add(pG); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28; const pst = at(box(.06, .4, .06, M(0x8d6e63)), Math.cos(a) * 1.3, .2, Math.sin(a) * 1.3); pG.add(pst); } const rail = new THREE.Mesh(new THREE.TorusGeometry(1.3, .025, 4, 36), M(0x8d6e63)); rail.rotation.x = Math.PI / 2; rail.position.y = .36; pG.add(rail);
    pG.add(at(box(.24, .02, .18, M(0x8bc34a, { r: .8 })), .4, .01, -.3)); const tort = tortoise(c, .9); pG.add(tort.g); hit(c, pG, 2.6, .5, 2.6, 0, .25, 0); obj('turtle', pG, [.6, .6], '사막거북 느림보', 2.2); col(.6, 2.4, 1.35);
    /* 큰 선인장 (사와로) + 가시 사이 열쇠 */
    const sgG = new THREE.Group(); sgG.position.set(3.6, 0, -1.6); W.add(sgG); sgG.add(saguaro(c, 4.6)); const kg = new THREE.Group(); kg.position.set(.22, 1.35, .2); sgG.add(kg); kg.add(box(.1, .02, .03, M(0xffc107, { m: .6, r: .3 }))); kg.add(at(new THREE.Mesh(new THREE.TorusGeometry(.03, .008, 6, 12), M(0xffc107, { m: .6 })), -.07, 0, 0)); const kgl = sprite(c, glowTex(c, '255,230,120'), .3, .8); kg.add(kgl);
    hit(c, sgG, 1.0, 2.2, 1.0, 0, 1.1, 0); obj('saguaro', sgG, [3.6, -.2], '큰 선인장 (사와로)', 1.9); col(3.6, -1.6, .45);
    /* 살아 있는 돌 전시대 (유리 뚜껑) + 부활초 */
    const lG = new THREE.Group(); lG.position.set(-1.8, 0, -3.8); W.add(lG); lG.add(at(box(1.9, .72, .8, M(0x8d6e63, { r: .7, map: plankTex(c, [1, 1], [140, 100, 70]) })), .35, .36, 0)); lG.add(at(box(1.8, .06, .72, M(0xd7c9a8, { r: 1 })), .35, .75, 0));
    const lids = new THREE.Group(); lids.position.set(.35, .78, -.36); lG.add(lids); const lidM = M(0xd8eef0, { t: true, op: .25, r: .05 }); lidM.depthWrite = false; lids.add(at(box(1.8, .3, .72, lidM), 0, .15, .36)); for (const [w, d, x, z] of [[1.82, .03, 0, 0], [1.82, .03, 0, .72], [.03, .74, -.9, .36], [.03, .74, .9, .36]]) lids.add(at(box(w, .03, d, M(0x90a4ae, { m: .2 })), x, .3, z));
    const LP = [[-.45, -.15, 0], [-.25, .12, 1], [-.05, -.12, 0], [.12, .14, 0], [-.42, .16, 1], [.0, .02, 0], [-.18, -.02, 1], [.2, -.1, 0]]; LP.forEach(([x, z, live], i) => { const o = live ? lithops(c, [176, 160, 130], .85) : pebble(c, [0xb8a58a, 0xa99f8e, 0xc2ab8c][i % 3], .9); o.position.x += x; o.position.z += z; o.position.y += .78; lG.add(o); });
    const lt = label(c, .7, .13, '살아 있는 돌 (리톱스)', '#5d4037', '#fff8e1', 30); lt.position.set(-.1, .55, .41); lG.add(lt);
    const jr = jericho(c); jr.g.position.set(.75, .8, 0); jr.g.scale.setScalar(1.25); lG.add(jr.g); lG.add(at(cyl(.2, .16, .05, M(0xc0663a, { r: .8 }), 16), .75, .78, 0));
    const jt = label(c, .5, .12, '부활초', '#33691e', '#f1f8e9', 30); jt.position.set(.75, .55, .41); lG.add(jt); const card2M = at(box(.12, .006, .08, M(0xe0f2f1, { e: 0x004d40, ei: .1 })), .75, .84, 0); card2M.visible = false; lG.add(card2M);
    const lgA = new THREE.Group(); lgA.position.set(-1.8, 0, -3.8); W.add(lgA); hit(c, lgA, .9, .5, .8, -.15, .8, 0); obj('lith', lgA, [-1.95, -2.65], '살아 있는 돌 전시대', 1.8);
    const rsG = new THREE.Group(); rsG.position.set(-1.05, 0, -3.8); W.add(rsG); hit(c, rsG, .5, .5, .7, 0, .85, 0); obj('rose', rsG, [-1.05, -2.65], '부활초', 1.8);
    col(-2.2, -3.85, .45); col(-1.2, -3.85, .45);
    /* 북쪽 벽 게시판 (물 주기표) */
    const chT = ctex(256, 160, (g, w, h) => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); TXT(g, '오늘 물 주기표', w / 2, 26, 24, '#6d4c41'); g.strokeStyle = '#bcaaa4'; g.lineWidth = 2; for (let i = 0; i < 4; i++) g.strokeRect(16, 46 + i * 26, w - 32, 22); });
    const chG = new THREE.Group(); chG.position.set(5.6, 1.7, -4.48); W.add(chG); chG.add(new THREE.Mesh(new THREE.PlaneGeometry(1.5, .95), M(0xffffff, { r: .9, map: chT }))); chG.add(at(box(1.6, 1.05, .03, M(0x6d4c41)), 0, 0, -.02)); obj('chart', chG, [5.0, -3.3], '물 주기표 게시판', 2.2);
    /* 모노레일: 레일 · 승강장 · 운행판 */
    const rlM = M(0x90a4ae, { r: .35, m: .5 }); W.add(at(box(22.5, .16, .12, rlM), 3.25, 4.75, -3.35)); W.add(at(box(22.5, .04, .3, rlM), 3.25, 4.66, -3.35)); for (let x = -7; x <= 10; x += 3.4) W.add(rod(c, [x, 4.8, -3.35], [x, RY(-3.35), -3.35], .03, rlM));
    const tunM = M(0x4a5a60, { r: .9, side: THREE.BackSide }); const tun = new THREE.Mesh(new THREE.BoxGeometry(9, 3.2, 2.4), tunM); tun.position.set(14.5, 3.5, -3.35); W.add(tun); W.add(at(box(9, .16, .12, rlM), 14.5, 4.75, -3.35));
    const tEnd = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.2), new THREE.MeshBasicMaterial({ color: 0x6fae7a })); tEnd.position.set(18.95, 3.5, -3.35); tEnd.rotation.y = -Math.PI / 2; W.add(tEnd); const tL = new THREE.PointLight(0x9ccc65, 4, 8, 1.3); tL.position.set(17, 4, -3.35); W.add(tL); for (const x of [11.2, 13.4, 15.6]) { W.add(at(box(.6, .05, .12, M(0xfff3c4, { e: 0xffe9a0, ei: 1.2 })), x, 5.07, -3.35)); } const tL2 = new THREE.PointLight(0xffe2a8, 3, 7, 1.3); tL2.position.set(12.5, 4.6, -3.35); W.add(tL2);
    const plG = new THREE.Group(); plG.position.set(7.5, 0, -3.45); W.add(plG); plG.add(at(box(2.6, .1, 2.1, M(0x78909c, { r: .5, m: .3 })), 0, 2.15, 0)); for (const [x, z] of [[-1.2, .95], [1.2, .95], [-1.2, -.95], [1.2, -.95]]) plG.add(at(box(.1, 2.15, .1, M(0x607d8b)), x, 1.07, z));
    for (const z of [.98]) plG.add(at(box(2.6, .05, .05, M(0xffc107)), 0, 3.05, z)); plG.add(at(box(.05, .9, .05, M(0xffc107)), 1.28, 2.6, .98));
    const ld = new THREE.Group(); ld.position.set(-1.45, 0, .1); plG.add(ld); for (const k of [-1, 1]) ld.add(at(box(.05, 2.25, .05, M(0xffc107, { m: .3 })), 0, 1.12, k * .25)); for (let y = .3; y < 2.2; y += .3) ld.add(at(box(.04, .04, .5, M(0xffc107, { m: .3 })), 0, y, 0));
    col(6.3, -2.5, .22); col(8.7, -2.5, .22); col(6.05, -3.35, .3);
    const mpG = new THREE.Group(); mpG.position.set(5.5, 0, -2.2); mpG.rotation.y = .5; W.add(mpG); mpG.add(at(box(.14, 1.0, .14, M(0x607d8b)), 0, .5, 0)); mpG.add(at(box(.5, .36, .12, M(0x37474f)), 0, 1.12, .04));
    const mpT = ctex(256, 180, (g, w, h) => { g.fillStyle = '#102027'; g.fillRect(0, 0, w, h); TXT(g, '물 주기 모노레일', w / 2, 30, 24, '#80cbc4'); TXT(g, '수레 위치: 열대 돔 ▶', w / 2, 90, 22, '#ffab91'); TXT(g, '🗝️ 열쇠를 꽂으세요', w / 2, 140, 22, '#fff59d'); });
    const mpS = new THREE.Mesh(new THREE.PlaneGeometry(.42, .28), new THREE.MeshBasicMaterial({ map: mpT })); mpS.position.set(0, 1.13, .105); mpG.add(mpS); hit(c, mpG, .5, 1.3, .3, 0, .7, 0); obj('mono', mpG, [5.2, -1.3], '모노레일 운행판', 1.8); col(5.5, -2.2, .22);
    /* 바퀴 자국 · 줄 맞춘 화분 · 환기구 */
    const trT = ctex(512, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(120,90,50,.55)'; for (let x = 0; x < w; x += 12) { g.fillRect(x, 12, 7, 7); g.fillRect(x, 44, 7, 7); } });
    const trG = new THREE.Group(); trG.position.set(-2.0, .012, -.6); W.add(trG); const tr1 = new THREE.Mesh(new THREE.PlaneGeometry(9.6, .5), new THREE.MeshBasicMaterial({ map: trT, transparent: true, depthWrite: false })); tr1.rotation.x = -Math.PI / 2; tr1.rotation.z = .18; trG.add(tr1);
    const tr2 = new THREE.Mesh(new THREE.PlaneGeometry(5.4, .5), new THREE.MeshBasicMaterial({ map: trT, transparent: true, depthWrite: false })); tr2.rotation.x = -Math.PI / 2; tr2.rotation.z = -.32; tr2.position.set(6.8, 0, -.95); trG.add(tr2);
    hit(c, trG, 1.2, .1, .8, -1.6, 0, .3); obj('tracks', trG, [-3.6, .9], '모래 위 바퀴 자국', 2.2);
    const ptG = new THREE.Group(); ptG.position.set(4.8, 0, 3.95); W.add(ptG); for (let i = 0; i < 12; i++) { const x = -2.75 + i * .5; ptG.add(at(cyl(.17, .12, .28, M(0xc0663a, { r: .8 }), 14), x, .14, 0)); const bc = barrelCactus(c, .1 + (i % 3) * .02, [0xffc107, 0xff7043, 0xf06292][i % 3]); bc.position.set(x, .26, 0); ptG.add(bc); }
    hit(c, ptG, 6, .5, .5, 0, .25, 0); obj('pots', ptG, [4.8, 2.9], '한 줄로 반듯한 화분들', 2.0); for (let x = 2.3; x <= 7.4; x += .85) col(x, 3.95, .3);
    const vG = new THREE.Group(); vG.position.set(9.92, 1.2, 2.2); vG.rotation.y = -Math.PI / 2; W.add(vG); vG.add(box(.9, .6, .05, M(0x78909c, { m: .4 }))); for (let i = 0; i < 6; i++) vG.add(at(box(.8, .03, .06, M(0x455a64)), 0, -.22 + i * .09, .03)); const stm = sprite(c, glowTex(c, '235,240,230'), .9, .25, false); stm.position.set(0, 0, .4); vG.add(stm);
    obj('vent', vG, [8.9, 2.2], '열대 돔 쪽 환기구', 1.8);
    /* 열대 돔으로 가는 유리문 (잠김) + 모노레일 표지 */
    const ddG = new THREE.Group(); ddG.position.set(9.9, 0, 0); ddG.rotation.y = -Math.PI / 2; W.add(ddG); for (const k of [-1, 1]) ddG.add(at(box(.1, 2.3, .12, frM), k * .75, 1.15, 0)); ddG.add(at(box(1.6, .12, .12, frM), 0, 2.3, 0));
    const fogT = ctex(128, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fc9a8'); gr.addColorStop(1, '#4f8a5a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rr() < .5 ? '40,100,50' : '200,230,200'},.35)`; g.beginPath(); g.ellipse(rr() * w, rr() * h, 10 + rr() * 20, 6 + rr() * 14, rr() * 3, 0, 7); g.fill(); } });
    for (const k of [-1, 1]) { const dp = new THREE.Mesh(new THREE.PlaneGeometry(.7, 2.18), M(0xffffff, { r: .2, map: fogT, e: 0x0e2a14, ei: .3 })); dp.position.set(k * .36, 1.12, .02); ddG.add(dp); ddG.add(at(box(.04, .5, .05, M(0xcfd8dc, { m: .3 })), k * .06, 1.1, .07)); }
    const dsT = ctex(256, 64, (g, w, h) => { g.fillStyle = '#1a0d0d'; g.fillRect(0, 0, w, h); TXT(g, '정리 모드 · 문 잠김', w / 2, 40, 26, '#ff5252'); }); const dsc = new THREE.Mesh(new THREE.PlaneGeometry(.7, .18), new THREE.MeshBasicMaterial({ map: dsT })); dsc.position.set(0, 2.55, .05); ddG.add(dsc);
    const dl2 = label(c, .9, .2, '열대 돔', '#1b5e20', '#e8f5e9', 34); dl2.position.set(0, 2.95, .03); ddG.add(dl2); hit(c, ddG, 1.5, 2.3, .3, 0, 1.15, 0); obj('ddoor', ddG, [8.7, 0], '열대 돔 유리문', 1.9);
    const ms = label(c, 1.8, .34, '열대 돔행 물 주기 모노레일 ▶', '#00695c', '#e0f2f1', 30); ms.position.set(9.95, 5.45, -3.3); ms.rotation.y = -Math.PI / 2; W.add(ms);
    /* 사막 식물들 */
    const prG = new THREE.Group(); prG.position.set(-7.2, 0, -3.5); W.add(prG); prG.add(pricklyPear(c, 1.1)); obj('pear', prG, [-7.0, -2.2], '부채선인장', 1.8); col(-7.2, -3.5, .55);
    for (const [x, z, s] of [[8.7, 3.5, 1.0], [-4.8, 3.6, .8], [2.0, 3.1, .7]]) { const ag = spikyRosette(c, 16, .9 * s, 0x6f9a7a, 1.2 * s); ag.position.set(x, .02, z); W.add(ag); col(x, z, .45 * s); }
    for (const [x, z, h] of [[-7.6, -1.0, 2.2], [9.1, -1.3, 3.2]]) { const sg = saguaro(c, h, [[.5, 1, .3]]); sg.position.set(x, 0, z); W.add(sg); col(x, z, .35); }
    for (const [x, z, r] of [[1.4, -3.6, .3], [2.0, -3.9, .22], [-.6, 1.0, .25], [-5.2, -.4, .32], [8.2, -.9, .26]]) { const bc = barrelCactus(c, r); bc.position.set(x, 0, z); W.add(bc); col(x, z, r + .1); }
    for (const [x, z, s] of [[-4.2, -2.6, 1], [6.6, 1.0, 1.2], [-1.0, 3.8, .8]]) { const b = boulder(c, .35 * s, M(0xb8956a, { r: 1 }), Math.floor(x * 10)); b.position.set(x, .15, z); b.scale.y = .6; W.add(b); col(x, z, .35 * s); }
    for (const [x, z] of [[-6.6, 3.6], [7.4, -.3], [-.9, -2.2]]) { const al = spikyRosette(c, 12, .55, 0x7fa86a, .9, .6); al.position.set(x, 0, z); W.add(al); }
    /* 모노레일 수레 (방 밖 P에 있어요: 탈 때 W만 움직여요) */
    const cart = wcart(c); cart.position.set(14, 2.2, -3.35); P.add(cart);
    const ctG = new THREE.Group(); ctG.position.set(7.4, 2.6, -3.35); W.add(ctG); hit(c, ctG, 1.8, 1.4, 1.2); obj('cart', ctG, [6.4, -1.75], '모노레일 승강장', 2.6);
    /* 빛 */
    P.add(new THREE.HemisphereLight(0xffe4c0, 0x6d5338, .85)); P.add(new THREE.AmbientLight(0xffffff, .32)); const dl = new THREE.DirectionalLight(0xa8b8c8, .35); dl.position.set(-3, 10, 6); P.add(dl);
    const lamps = []; for (const x of [-6.5, -2, 2.5, 7]) { const z = -1.2; const y = RY(z) - .9; W.add(rod(c, [x, RY(z), z], [x, y + .2, z], .015, M(0x37474f))); const sh = new THREE.Mesh(new THREE.ConeGeometry(.25, .22, 16, 1, true), M(0x37474f, { side: THREE.DoubleSide })); sh.position.set(x, y + .1, z); W.add(sh); const bl = at(sph(.08, M(0xffcc80, { e: 0xff9a40, ei: 1.5 }), 10), x, y, z); W.add(bl); const Lp = new THREE.PointLight(0xffa24f, 6.5, 10, 1.25); Lp.position.set(x, y - .1, z); W.add(Lp); lamps.push(Lp); }
    const flashL = new THREE.PointLight(0xcfe3ff, 0, 22, 1.0); flashL.position.set(0, 9, 3); W.add(flashL);
    return { W, skyM, rainA, rainB, stT, rst, sc, cv, cart, jr, lids, card2M, kg, chT, mpT, tort, stm, rip, flashL, lamps, canM };
  },
  objects: {
    memo(a) { a.setFlag('memo'); a.look('강 정원사 메모', memoSVG(), 'memo'); },
    cage(a) {
      if (a.flag('cage')) { a.toast('도구장 문이 열려 있어요. 갈퀴와 삽만 남았어요.', 1600); return; }
      a.lock({ type: 'match', title: '도구장 자물쇠 — 사막 생물 짝 맞추기', intro: '<p>강 정원사님의 미션 자물쇠예요. 생물과 <b>사막에서 살아남는 방법</b>을 짝지어요.</p>',
        left: ['🌵 선인장', '🪨 리톱스', '🦊 사막여우', '🐢 사막거북', '🌾 부활초'],
        right: ['커다란 귀로 몸의 열을 내보내요.', '비가 안 오면 바싹 말라 공처럼 오그라들었다가, 물을 만나면 다시 펴져요.', '잎이 가시로 변해 물이 덜 빠져나가고, 굵은 줄기에 물을 저장해요.', '땅에 굴을 파고 들어가 한낮의 더위를 피해요.', '돌멩이처럼 생겨서 동물 눈에 잘 띄지 않아요.'],
        answer: [2, 4, 0, 3, 1], no: '철컥! 아직 안 열려요. 생김새를 떠올려 봐요: 가시, 돌 같은 모양, 큰 귀, 땅굴, 말라도 다시 살아나기.',
        ok: '딸깍! 도구장 문이 열렸어요.', onSolve: () => { a.setFlag('cage'); a.done('cage'); a.give('can', '빈 초록 물뿌리개예요. 물을 담을 수 있어요.'); } });
    },
    barrel(a, sel) {
      if (sel === 'can') { a.take('can'); a.give('water', '빗물을 가득 받았어요. 💧 물뿌리개를 골라 식물에 물을 줄 수 있어요.'); a.setFlag('barrel'); a.done('barrel'); return; }
      if (sel === 'water') { a.toast('물뿌리개가 이미 가득 찼어요.', 1400); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('유리 지붕 틈으로 빗물이 똑똑 떨어져 파란 빗물 통이 찰랑찰랑해요. 담을 그릇이 있으면 좋겠어요.', 2600);
    },
    lith(a) {
      if (a.flag('lith')) { a.toast('유리 뚜껑이 열려 있어요. 리톱스는 윗면의 반투명한 ‘창’으로 빛을 받아들여요.', 2200); return; }
      a.lock({ type: 'pick', title: '살아 있는 돌 전시대', intro: '<p>유리 뚜껑 쪽지: “돌 사이에 숨은 <b>살아 있는 돌(리톱스)</b>만 <b>모두</b> 고르면 뚜껑이 열려요. 리톱스는 두꺼운 잎 두 장이 붙어 있어서 <b>가운데가 갈라져</b> 있고, 윗면에 빛이 들어가는 <b>반투명한 창</b>이 있어요.”</p>',
        items: LITH.map(([k, live], i) => ({ k, n: ['가', '나', '다', '라', '마', '바', '사', '아'][i], svg: lithSVG(live, i) })), need: ['k2', 'k5', 'k7'],
        ok: '딸깍! 유리 뚜껑이 스르륵 열렸어요.', onSolve: () => { a.setFlag('lith'); a.done('lith'); const r = a.refsOf(1); if (r) r.lo = 0; setTimeout(() => a.toast('뚜껑 안쪽, 갈색 공처럼 말라붙은 ‘부활초’ 화분 밑에 무언가 하얀 게 끼어 있어요.', 3000), 1300); } });
    },
    rose(a, sel) {
      if (a.flag('rose')) { a.toast('부활초가 초록 잎을 활짝 폈어요. 물을 만나 다시 살아났어요!', 1800); return; }
      if (!a.flag('lith')) { a.toast('유리 뚜껑 안에 갈색 공처럼 말라붙은 풀이 있어요. 이름표: ‘부활초’. 뚜껑이 잠겨 있어요.', 2400); return; }
      if (sel === 'water') { a.take('water'); a.setFlag('rose'); a.done('rose'); a.good(); const r = a.refsOf(1); if (r) r.ju = 0; a.toast('졸졸졸… 빗물을 주자 말라 오그라들었던 부활초가 천천히 잎을 펴요!', 3000);
        setTimeout(() => { a.give('card2', '펴진 잎 한가운데에 명령 카드 ②가 있었어요!'); setTimeout(() => a.look('📟 명령 카드 ②', `${cardSVG(2, CARD_DIRS[1])}<p>‘죽은 척하는 풀’ 속에 숨어 있던 카드예요. 이것도 <b>거울 글씨</b>예요.</p>`, 'card2'), 1300); }, 3200); return; }
      if (sel === 'indic') { a.toast('지시약은 아껴 둬요. 그냥 <b>물</b>이면 돼요.', 1800); return; }
      if (sel === 'can') { a.toast('물뿌리개가 비어 있어요. 빗물부터 받아요.', 1800); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('바싹 마른 갈색 공 같은 풀이에요. 죽은 것 같은데… 화분 밑에 카드가 꽉 끼어 꺼낼 수 없어요. 이 풀을 펴게 하려면?', 2800);
    },
    saguaro(a, sel) {
      if (a.has('mkey') || a.flag('saguaro')) { a.toast('키 4.6 m 사와로 선인장이에요. 사막에서는 이 굵은 줄기에 물을 저장해요.', 2000); return; }
      if (sel === 'tweez') { a.setFlag('saguaro'); a.done('saguaro'); a.give('mkey', '핀셋을 가시 사이로 쏙 넣어 열쇠고리를 집어 올렸어요. 하나도 안 따가워요!'); return; }
      if (sel) { a.toast('그건 가시 사이로 안 들어가요. 더 가늘고 긴 것이 필요해요.', 2000); return; }
      a.toast('굵은 선인장 가시 사이 깊숙한 곳에 노란 <b>열쇠</b>가 반짝여요! 손을 넣으면 가시에 찔려요. 가늘고 긴 집게가 있으면…', 2800);
    },
    chart(a, sel) {
      if (a.flag('chart')) { a.look('물 주기표', waterSVG(), 'water'); return; }
      if (sel === 'indic') { a.setFlag('chart'); a.done('chart'); a.good(); const r = a.refsOf(1); if (r) r.cr = 1; a.toast('칙칙! 지시약을 뿌리자 빈칸에 초록 글씨가 떠올라요.', 2200); setTimeout(() => a.look('물 주기표', `${waterSVG()}<p>윤 박사님이 또 베이킹 소다 물(염기성)로 썼어요.</p>`, 'water'), 1300); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('물 주기표 게시판이에요. 칸만 그려져 있고 텅 비었어요. 종이가 군데군데 우글우글… 어디서 본 것 같아요.', 2600);
    },
    mono(a, sel) {
      if (a.flag('mono')) { a.toast(a.flag('cartIn') ? '수레가 승강장에 와 있어요. 사다리로 올라가 타요!' : '수레가 열대 돔에서 돌아오고 있어요…', 1800); return; }
      if (!a.flag('mkeyIn')) { if (sel === 'mkey') { a.take('mkey'); a.setFlag('mkeyIn'); a.toast('모노레일 열쇠를 꽂아 돌렸어요. 운행 설정 화면이 떠요!', 2200); const r = a.refsOf(1); if (r) r.mk = 1; return; } if (sel) { a.wrongItem(); return; } a.setFlag('monoLog'); a.look('모노레일 운행판', logSVG2(), 'monolog'); return; }
      a.lock({ type: 'text', title: '모노레일 운행 설정', intro: '<p>화면: “이번 운행에 물통에 실을 <b>물의 양(L)</b>을 입력하세요. 물 주기표대로!”</p>', placeholder: '예: 2.5', max: 8, answer: ['6.3', '6.30', '6.3l', '6.3리터'],
        wrong: v => { const s = String(v).replace(/\s/g, '').replace(/l|리터/gi, ''); return s === '63' ? '소수점을 확인해요! 0.45는 1보다 작으니 14번 더해도 14보다 작아요.' : s === '0.63' ? '0.45 × 14 = 0.45 × 10 + 0.45 × 4 = 4.5 + 1.8이에요.' : s === '5.6' ? '0.4가 아니라 0.45예요.' : s === '14.45' ? '더하기가 아니라 곱하기예요.' : s === '6.03' || s === '6.21' ? '자리를 맞춰 다시 곱해 봐요: 45 × 14 = 630 → 소수 두 자리!' : '물 주기표를 다시 봐요: 화분 수 × 한 화분에 주는 양.'; },
        ok: '삐빅! 운행 설정 완료.', onSolve: () => { a.setFlag('mono'); a.done('mono'); const r = a.refsOf(1); if (r) r.ca = 0; setTimeout(() => a.toast('위이잉— 열대 돔 쪽 터널에서 물 주기 수레가 레일을 타고 돌아와요!', 3000), 1300); setTimeout(() => { a.setFlag('cartIn'); a.toast('수레가 승강장에 도착했어요. 노란 사다리로 올라가 타요!', 2600); }, 6500); } });
    },
    cart(a) {
      if (a.flag('ride2')) return;
      if (!a.flag('cartIn')) { a.toast('승강장 위 레일이 텅 비었어요. 운행 기록을 보면 수레는 지금 열대 돔에 가 있어요.', 2400); return; }
      const miss = []; if (!a.has('indic')) miss.push('지시약 분무기'); if (!a.has('card1')) miss.push('명령 카드 ①'); if (!a.has('card2')) miss.push('명령 카드 ②');
      if (miss.length) { a.toast(`잠깐! 수레를 타면 돌아올 수 없어요. 아직 챙기지 않은 것: <b>${miss.join(', ')}</b>`, 3200); return; }
      a.setFlag('ride2'); a.done('cart'); const r = a.refsOf(1); if (r) r.re = 0; const r3 = a.refsOf(2); if (r3) r3.ar = 0; const S = a.S; if (S && 'yaw' in S) S.yaw = -Math.PI / 2;
      a.toast('노란 사다리를 올라 수레에 탔어요. 출발! 수레가 레일을 따라 열대 돔으로 미끄러져 가요.', 3200);
      setTimeout(() => a.toast('터널 끝이 초록빛으로 환해져요…', 2400), 4600); setTimeout(() => a.goRoom(2), 8700);
    },
    ddoor(a) { a.setFlag('ddoor'); a.toast('열대 돔으로 가는 유리문이 꽉 잠겼어요. 문 위 화면에 빨간 글씨: ‘<b>정리 모드 · 문 잠김</b>’. 연구실 문이 잠긴 것과 똑같아요!', 3200); },
    tracks(a) { a.setFlag('tracks'); a.toast('모래 위에 작은 고무바퀴 자국 두 줄이 컨베이어에서 모노레일 승강장까지 곧게 이어져요. 바퀴 자국 옆에 사람 발자국은 하나도 없어요.', 3400); },
    pots(a) { a.setFlag('pots'); a.toast('선인장 화분 열두 개가 자로 잰 듯 한 줄로 반듯해요. 강 정원사 메모엔 ‘그대로 둘 것’이라 했는데… 누가 줄을 맞췄을까요?', 3200); },
    vent(a) { a.setFlag('vent'); a.toast('열대 돔과 이어진 환기구예요. 뜨뜻한 바람과 함께… 우웩! <b>썩은 고기 냄새</b> 같은 고약한 냄새가 훅 들어와요.', 3000); },
    fox(a) { a.toast('벽화 속 사막여우는 귀가 몸에 비해 아주 커요.', 1800); },
    turtle(a) { a.toast('사막거북 ‘느림보’가 상추를 오물오물 먹어요. 등딱지 무늬가 육각형이에요.', 2000); },
    pear(a) { a.toast('부채선인장이에요. 넓적한 부채는 잎이 아니라 <b>줄기</b>래요. 가시 조심!', 2000); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.W) return;
    const f = flashOf(r, tt); r.flashL.intensity = f * 40; r.skyM.material.color.setScalar(1 + f * 1.6);
    r.rainA.upd(dt); r.rainB.forEach(f => f.upd(dt)); r.stT.offset.y += dt * .25; r.rst.material.map.offset.y += dt * .2; r.rip.material.opacity = .3 + .2 * Math.sin(tt * 9);
    r.lamps.forEach((L, i) => { L.intensity = 6.5 + Math.sin(tt * 1.3 + i) * .4; }); r.stm.material.opacity = .2 + .12 * Math.sin(tt * 1.7); r.stm.position.z = .4 + ((tt * .3) % .6);
    const t = r.tort; const ang = tt * .08; t.g.position.set(Math.cos(ang) * .7, 0, Math.sin(ang) * .7); t.g.rotation.y = -ang; t.head.position.z = .42 + Math.sin(tt * 2) * .03;
    if (a.flag('cage')) r.canM.visible = false;
    if (a.flag('lith')) { if (r.lo === undefined) r.lo = 9; r.lo += dt; r.lids.rotation.x = -1.3 * sm(r.lo, 0, 1); }
    if (a.flag('rose')) { if (r.ju === undefined) r.ju = 9; r.ju += dt; r.jr.set(sm(r.ju, 0, 3)); r.card2M.visible = !a.has('card2') && r.ju > 2.6; } else r.jr.set(0);
    if (a.has('mkey') || a.flag('saguaro')) r.kg.visible = false;
    if ((r.cr || a.flag('chart')) && !r.crDone) { r.crDone = 1; redraw(r.chT, (g, w, h) => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); TXT(g, '오늘 물 주기표', w / 2, 26, 24, '#6d4c41'); TXT(g, '수련 화분 14개', w / 2, 66, 24, '#2e7d32'); TXT(g, '한 화분에 0.45 L', w / 2, 102, 24, '#2e7d32'); TXT(g, '물통 = 화분 수 × 0.45 L', w / 2, 138, 20, '#2e7d32'); }); }
    if ((r.mk || a.flag('mkeyIn')) && !r.mkDone) { r.mkDone = 1; redraw(r.mpT, (g, w, h) => { g.fillStyle = '#102027'; g.fillRect(0, 0, w, h); TXT(g, '운행 설정', w / 2, 30, 26, '#80cbc4'); TXT(g, '물통에 실을 물', w / 2, 86, 24, '#fff'); TXT(g, '□ . □ L', w / 2, 136, 30, '#fff59d'); }); }
    if (a.flag('mono')) { if (r.ca === undefined) r.ca = 9; r.ca += dt; }
    const rd = a.flag('ride2'); const cartX = a.flag('mono') ? 14 - 6.6 * sm(r.ca, 0, 5) : 14;
    if (!rd) r.cart.position.set(cartX, 2.2, -3.35);
    if (rd) { if (r.re === undefined) r.re = 40; r.re += dt; const e = r.re; const up = 2.2 * sm(e, 0, 1.6); const go = 9.0 * sm(e, 2.2, 8.7);
      r.W.position.set(-go, -up, 0); r.cart.position.set(7.4, 2.2 - up, -3.35); const S = a.S; if (S) { S.x = 7.4; S.z = -3.35; }
      r.cam = { x: 7.4, z: -3.35, yaw: -Math.PI / 2 + .15 * Math.sin(e * .6), pitch: -.08 }; }
  },
};
/* ================= 방 3: 열대 돔 (지름 32 m 유리 돔, 물에 잠긴 연못) ================= */
const PC = [0, -3], PR = 9.5;                 // 연못 가운데 · 반지름 (넘친 물)
const RA = [-12.6, 2.0], RB = [-5.0, 9.2];      // 모노레일이 들어오는 곳 → 내려 주는 곳
const LEAF0 = [-1.0, 2.7], LEAF1 = [-2.85, -9.9], LAND = [-3.0, -12.5], PIER_S = [-1.0, 7.3];
const thermoSVG = () => SV('0 0 520 300', 480, `<defs><radialGradient id="hA" cx="50%" cy="58%" r="52%"><stop offset="0" stop-color="#ffffff"/><stop offset=".22" stop-color="#fff176"/><stop offset=".5" stop-color="#ff7043"/><stop offset=".8" stop-color="#c2185b"/><stop offset="1" stop-color="#4a148c" stop-opacity="0"/></radialGradient></defs>
  <rect width="520" height="300" fill="#22104a"/><rect y="214" width="520" height="86" fill="#283593"/><path d="M0,214 Q130,200 260,212 T520,208 L520,214 L0,214 Z" fill="#3949ab"/>
  ${[[60, 150, 40, 70], [440, 140, 50, 80], [470, 190, 40, 40], [20, 200, 30, 30]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#5e35b1" opacity=".75"/>`).join('')}
  <ellipse cx="185" cy="140" rx="58" ry="104" fill="url(#hA)"/><path d="M150,70 Q185,10 220,70" stroke="#ff8a65" stroke-width="6" fill="none" opacity=".6"/><path d="M160,50 Q185,0 210,40" stroke="#ff7043" stroke-width="4" fill="none" opacity=".4"/>
  <rect x="318" y="168" width="44" height="46" rx="8" fill="#7e57c2"/><rect x="326" y="150" width="28" height="20" rx="4" fill="#7e57c2"/>
  <rect x="0" y="0" width="520" height="34" fill="rgba(0,0,0,.45)"/><text x="260" y="24" font-size="18" text-anchor="middle" fill="#fff">열화상 카메라 · 맞은편 기슭 (16:48)</text>
  <text x="185" y="270" font-size="22" text-anchor="middle" fill="#fff">36.2 °C</text><text x="340" y="244" font-size="18" text-anchor="middle" fill="#d1c4e9">21 °C</text><text x="470" y="282" font-size="15" text-anchor="middle" fill="#9fa8da">물 24 °C</text>
  <rect x="488" y="44" width="18" height="150" fill="url(#hA)"/><text x="480" y="56" font-size="12" text-anchor="end" fill="#fff">뜨거움</text><text x="480" y="192" font-size="12" text-anchor="end" fill="#fff">차가움</text>`, '#22104a');
const diarySVG = () => SV('0 0 520 330', 480, `<rect width="520" height="330" fill="#fffdf3"/><line x1="40" y1="0" x2="40" y2="330" stroke="#ef9a9a" stroke-width="2"/>${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${62 + i * 30}" x2="520" y2="${62 + i * 30}" stroke="#bbdefb"/>`).join('')}
  <text x="270" y="38" font-size="21" text-anchor="middle" fill="#1b5e20">‘7년 만의 꽃’ 관찰 일지 — 윤나래</text>
  ${['• 2019년: 커다란 잎 하나만 해마다 돋았다 지기를 7년.', '   땅속 알줄기(감자 같은 덩이)에 양분을 차곡차곡 모으는 중.', '• 지난주: 드디어 꽃봉오리! 하루에 10 cm씩 쑥쑥 자람.', '• 오늘 아침 키 약 2.9 m. 오늘 오후~밤에 필 것 같다!', '• 꽃은 딱 1~2일만 핀다. 피는 순간을 꼭 지켜볼 것.', '• 강 정원사 말: “필 때 냄새가 엄청나대요… 각오하세요.”', '• 이름: 타이탄 아룸 (별명은 비밀 — 피면 알게 됨 😉)'].map((t, i) => `<text x="52" y="${84 + i * 30}" font-size="15.5" fill="#37474f">${t}</text>`).join('')}`);
const webSVG = () => { const N = { ban: [90, 250, '🍃 바나나 잎', '#c8e6c9'], cat: [90, 140, '🐛 애벌레', '#fff9c4'], hop: [250, 220, '🦗 메뚜기', '#fff9c4'], bird: [250, 70, '🐦 새', '#ffe0b2'], frog: [400, 180, '🐸 개구리', '#ffe0b2'], snake: [420, 70, '🐍 뱀', '#ffccbc'], mush: [420, 290, '🍄 버섯', '#d7ccc8'] };
  const E = [['ban', 'cat'], ['ban', 'hop'], ['cat', 'bird'], ['hop', 'frog'], ['hop', 'bird'], ['frog', 'snake'], ['bird', 'snake']];
  const ar = ([a, b]) => { const [x1, y1] = N[a], [x2, y2] = N[b]; const L = Math.hypot(x2 - x1, y2 - y1); const ux = (x2 - x1) / L, uy = (y2 - y1) / L; return `<line x1="${x1 + ux * 40}" y1="${y1 + uy * 22}" x2="${x2 - ux * 46}" y2="${y2 - uy * 26}" stroke="#5d4037" stroke-width="3" marker-end="url(#ah)"/>`; };
  return SV('0 0 520 340', 480, `<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#5d4037"/></marker></defs><rect width="520" height="340" fill="#f1f8e9"/><text x="260" y="30" font-size="21" text-anchor="middle" fill="#1b5e20">열대 돔 생태계 — 먹이 그물</text>
  ${E.map(ar).join('')}${Object.values(N).map(([x, y, t, f]) => `<rect x="${x - 52}" y="${y - 18}" width="104" height="36" rx="18" fill="${f}" stroke="#8d6e63"/><text x="${x}" y="${y + 6}" font-size="16" text-anchor="middle" fill="#3e2723">${t}</text>`).join('')}
  <path d="M370,290 Q300,320 150,280" stroke="#8d6e63" stroke-width="2" stroke-dasharray="6 5" fill="none"/><text x="20" y="322" font-size="13.5" fill="#5d4037">화살표: 먹히는 것 → 먹는 것 · 버섯은 죽은 생물을 썩게 하는 ‘분해자’</text>`, '#f1f8e9'); };
const lsignSVG = () => SV('0 0 520 320', 480, `<rect width="520" height="320" fill="#e8f5e9"/><circle cx="80" cy="96" r="56" fill="#66a84a" stroke="#a5303a" stroke-width="8"/><path d="M80,40 L80,152 M24,96 L136,96 M40,56 L120,136 M120,56 L40,136" stroke="#a5d66b" stroke-width="2"/>
  <text x="300" y="44" font-size="21" text-anchor="middle" fill="#1b5e20">빅토리아 수련 — 세계에서 가장 큰 연잎</text>
  <text x="160" y="86" font-size="16" fill="#263238">• 잎 1 m²가 견디는 무게: 약 <tspan font-size="21" fill="#c62828">8 kg</tspan></text><text x="172" y="112" font-size="14" fill="#546e7a">(무게가 잎 전체에 골고루 퍼질 때만!)</text>
  <text x="160" y="146" font-size="16" fill="#263238">• 잎 뒷면의 굵은 잎맥이 뼈대처럼 받쳐 줘요.</text>
  <rect x="24" y="176" width="472" height="70" rx="10" fill="#fff"/><text x="260" y="204" font-size="17" text-anchor="middle" fill="#2e7d32">오늘 잰 잎 넓이</text><text x="260" y="232" font-size="19" text-anchor="middle" fill="#263238">잎 가: 4.5 m²   ·   잎 나: 5.5 m²   ·   잎 다: 3.8 m²</text>
  <text x="260" y="284" font-size="15.5" text-anchor="middle" fill="#c62828">⚠ 발로 그냥 밟으면 한 곳에 힘이 몰려 잎이 찢어져요!</text><text x="260" y="306" font-size="14" text-anchor="middle" fill="#546e7a">— 연잎 체험은 넓은 판을 깔고, 안전 퀴즈를 푼 뒤에만</text>`, '#e8f5e9');
const arumSVG = () => SV('0 0 520 330', 480, `<rect width="520" height="330" fill="#fff8f0"/><path d="M60,300 Q40,170 90,120 Q120,150 150,120 Q200,170 180,300 Z" fill="#7b1f35"/><path d="M60,300 Q46,190 90,140 L150,140 Q194,190 180,300 Z" fill="#9c2c45" opacity=".7"/><path d="M110,300 L112,60 Q120,30 128,60 L130,300 Z" fill="#e3cf7a"/><ellipse cx="120" cy="305" rx="80" ry="12" fill="#6d4c41"/>
  ${[[150, 36], [168, 54], [96, 40], [80, 62]].map(([x, y]) => `<path d="M${x},${y} q6,-10 0,-18" stroke="#ff8a65" stroke-width="3" fill="none"/>`).join('')}${[[180, 90], [196, 70], [60, 96], [200, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#333"/>`).join('')}
  <text x="250" y="40" font-size="20" fill="#4a148c">초록 돔 괴물의 정체</text><text x="250" y="68" font-size="17" fill="#880e4f">= 7년 만에 핀 타이탄 아룸</text>
  <text x="250" y="110" font-size="15" fill="#37474f">① 가운데 기둥(꽃이삭)이 스스로</text><text x="268" y="132" font-size="15" fill="#37474f">사람 체온쯤(약 36 °C)까지 뜨거워져요.</text>
  <text x="250" y="166" font-size="15" fill="#37474f">② 열기에 실려 냄새가 멀리 퍼져요.</text><text x="268" y="188" font-size="15" fill="#37474f">→ 뜨거운 숨결, 김이 피어오름</text>
  <text x="250" y="222" font-size="15" fill="#37474f">③ 썩은 고기 냄새로 파리·송장벌레를</text><text x="268" y="244" font-size="15" fill="#37474f">불러 꽃가루를 옮기게 해요.</text>
  <text x="250" y="282" font-size="15" fill="#2e7d32">꽃은 1~2일 만에 시들고, 다음 꽃은</text><text x="268" y="304" font-size="15" fill="#2e7d32">또 몇 년을 기다려야 해요.</text>`, '#fff8f0');
const sjLogSVG = () => SV('0 0 520 350', 480, `<rect width="520" height="350" fill="#0b1a1a"/><text x="260" y="32" font-size="20" text-anchor="middle" fill="#64ffda">SJ-3 작업 기록 다시 보기</text>
  ${[['16:15', '번개 → 정전 10초 → 시계가 00:00으로', '#ffab91'], ['00:00', '‘밤 12시’다! 정리 모드 켜기', '#ffab91'], ['00:00', '① 문 잠그기: 연구실·온실·돔·물길 수문', '#cfd8dc'], ['00:01', '② 사막 온실 화분 12개 줄 맞추기', '#cfd8dc'], ['00:02', '③ 파란 바구니 물건(씨앗 상자) 옮기기', '#cfd8dc'], ['', '   → ‘시원하고 그늘진 곳’ 찾는 중…', '#cfd8dc'], ['', '   사막 온실 34 °C ✖ · 아룸 옆 36 °C ✖', '#ff8a65'], ['', '   분무기 그늘 21 °C ✔ 여기서 지키기!', '#a5d6a7']].map(([t, s, col], i) => `<text x="30" y="${74 + i * 32}" font-size="16" fill="#80cbc4">${t}</text><text x="96" y="${74 + i * 32}" font-size="16" fill="${col}">${s}</text>`).join('')}`, '#0b1a1a');
const RCARDS = () => `<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0">${CARD_SEEN.map((t, i) => `<div style="background:#e0f2f1;border:2px solid #00897b;border-radius:10px;padding:4px 10px;color:#004d40">카드 ${['①', '②', '③'][i]}<br>${i * 2 + 1}번 <b>${t.split(' ')[0]}</b> · ${i * 2 + 2}번 <b>${t.split(' ')[1]}</b></div>`).join('')}</div><p style="font-size:.9em;text-align:center">(카드에 보이는 그대로 옮겨 적은 것)</p>`;

function skyClear(c) { return c.ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h * .5); gr.addColorStop(0, '#5d9be0'); gr.addColorStop(.7, '#a9d2f0'); gr.addColorStop(1, '#e8f3f0'); g.fillStyle = gr; g.fillRect(0, 0, w, h * .5);
  const lg = g.createLinearGradient(0, h * .5, 0, h); lg.addColorStop(0, '#d3e6da'); lg.addColorStop(.08, '#6f8f6a'); lg.addColorStop(1, '#4a6248'); g.fillStyle = lg; g.fillRect(0, h * .5, w, h * .5);
  for (let i = 0; i < 40; i++) { const x = rr() * w, y = h * (.1 + rr() * .3); for (let j = 0; j < 5; j++) { g.fillStyle = `rgba(255,255,255,${.35 + rr() * .3})`; g.beginPath(); g.ellipse(x + (rr() - .5) * 80, y + (rr() - .5) * 10, 30 + rr() * 50, 8 + rr() * 10, 0, 0, 7); g.fill(); } } }); }
const room3 = {
  id: 'dome', name: '열대 돔',
  bounds: { type: 'circle', r: 15.4 },
  start: { x: RB[0], z: RB[1], yaw: -.39 },
  bg: 0x1d2824, exposure: 1.2, models: ['tortoise'], decoys: ['banana', 'orchid', 'mist'],
  sparkY: { thermo: 2.0, diary: 1.4, web: 2.2, shed: 2.4, hydB: 1.3, hydP: 1.3, lsign: 2.3, scale: .9, flood: 1.8, pier: 1.9, raft: .9, arum: 3.6, robot: 1.8, gate: 1.9, leafx: .9 },
  intro: '수레가 터널을 빠져나오자 지름 32 m 유리 돔이 펼쳐져요! 발아래로 정글과 물에 잠긴 연못… 맞은편 기슭에서 하얀 김이 피어올라요.',
  hints: [
    '연못이 넘쳐 둘레길이 물에 잠겼어요. 맞은편 기슭으로 가려면 커다란 연잎을 타고 밧줄을 당겨 건너야 해요. 부두 옆 표지판과 저울을 보고, 오두막(도구 창고)에서 연잎에 깔 것을 찾아요. 명령 카드 ③은 수국 화단 중 ‘산성 흙’ 쪽에 묻혀 있어요.',
    '창고 자물쇠는 창고 벽 포스터의 먹이 사슬(바나나 잎부터)이에요. 수국 화단 흙에 지시약을 뿌려 붉게 변하는(산성) 쪽을 모종삽으로 파요. 부두 퀴즈: 잎 1 m²에 8 kg, 나(38 kg)+널빤지(4 kg). 맞은편에서는 거울 글씨 카드 세 장을 로봇에게 진짜 방향으로 입력해요.',
    '창고: 바나나 잎 → 메뚜기 → 개구리 → 뱀 (버섯은 분해자라 빼요) → 🪵 널빤지·⛏️ 모종삽. 파란 꽃 화단 + 🟣 → 붉은색 = 산성 → ⛏️ → 📟 ③. 부두: 44 kg / 잎 나 / 무게를 넓게 나누려고. 로봇: 카드 화살표의 왼쪽·오른쪽을 바꿔서 ⬅️⬆️⬇️➡️⬅️⬇️ → 수문이 열리면 타고 온 연잎을 눌러 물길로!',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 83;
    const P = scene; const W = new THREE.Group(); P.add(W);
    const skyA = skySphere(c, skyStorm(c, 0), 55); P.add(skyA); const skyB = skySphere(c, skyClear(c), 54); skyB.material.transparent = true; skyB.material.opacity = 0; skyB.renderOrder = -1; P.add(skyB);
    const mr = mountainRing(c, 50, 18, ['rgba(60,80,70,0)', 'rgba(58,78,66,.9)', 'rgba(40,56,48,1)'], 7); mr.position.y = 4; P.add(mr);
    const fm = (tex, col = 0xffffff) => { const m = M(col, { r: .8, map: tex, side: THREE.DoubleSide }); m.alphaTest = .45; m.transparent = false; return m; };
    const frM = fm(frondTex(c)), frM2 = fm(frondTex(c, '#4f9a3c', '#2f6f2a')), banM = fm(leafTex(c, '#4f9d3f', '#b5dc7a')), monM = fm(leafTex(c, '#2e7d32', '#81c784', { holes: 1 })), lfM = fm(leafTex(c, '#3d8b3d', '#9ccc65')), lfM2 = fm(leafTex(c, '#2f6b3a', '#8bc34a'));
    const a0 = Math.asin(1.6 / 16), a1 = Math.asin(1.6 / PR), a2 = Math.asin(1.6 / 6);
    const V = (x, z) => new THREE.Vector2(x, -z);
    const arcPts = (cx, cz, R, t0, t1, n, f) => { const o = []; for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; o.push(f(cx, cz, R, t)); } return o; };
    const domeArc = (t0, t1, n) => arcPts(0, 0, 16, t0, t1, n, (cx, cz, R, t) => V(R * Math.sin(t), -R * Math.cos(t)));
    /* 돔 바닥 (연못 + 물길 자리를 비운 땅) */
    { const pts = [...domeArc(a0, Math.PI * 2 - a0, 96), V(-1.6, -12.364), ...arcPts(PC[0], PC[1], PR, Math.PI * 2 - a1, a1, 80, (cx, cz, R, t) => V(cx + R * Math.sin(t), cz - R * Math.cos(t))), V(1.6, -12.364)];
      const sh = new THREE.Shape(pts); const g = new THREE.Mesh(new THREE.ShapeGeometry(sh), M(0xffffff, { r: 1, map: noiseTex(c, [.2, .2], [72, 84, 50], 26, 2600, 4) })); g.rotation.x = -Math.PI / 2; W.add(g); }
    /* 바깥 땅 (돔·물길·연꽃 연못 자리 비움) */
    { const sh = new THREE.Shape([V(-70, -80), V(70, -80), V(70, 60), V(-70, 60)]); const hp = new THREE.Path([...domeArc(a0, Math.PI * 2 - a0, 96), V(-1.6, -19.22), ...arcPts(0, -25, 6, -a2, -(Math.PI * 2 - a2), 60, (cx, cz, R, t) => V(cx + R * Math.sin(t), cz + R * Math.cos(t))), V(1.6, -19.22)]); sh.holes.push(hp);
      const g = new THREE.Mesh(new THREE.ShapeGeometry(sh), M(0xffffff, { r: 1, map: noiseTex(c, [.08, .08], [62, 92, 52], 22, 2400, 4) })); g.rotation.x = -Math.PI / 2; g.position.y = -.01; W.add(g); }
    /* 연못: 바닥 · 둘레 벽 · 잠긴 둘레길 · 물 */
    const stM = M(0xffffff, { r: .95, map: stoneTex(c, [10, 1]) });
    { const pb = at3(new THREE.Mesh(new THREE.CircleGeometry(PR, 48), M(0x22302a, { r: 1 })), PC[0], -.85, PC[1]); pb.rotation.x = -Math.PI / 2; W.add(pb); }
    const pw = new THREE.Mesh(new THREE.CylinderGeometry(PR, PR, .86, 72, 1, true), stM.clone()); pw.material.side = THREE.BackSide; pw.position.set(PC[0], -.43, PC[1]); W.add(pw);
    for (let i = 0; i < 60; i++) { const t = i / 60 * 6.28; const x = PC[0] + 8.3 * Math.sin(t), z = PC[1] - 8.3 * Math.cos(t); if (Math.abs(x) < 2.2 && z < -9) continue; const s = at(cyl(.36, .4, .5, M(0x9e9a8c, { r: .9 }), 10), x, -.47, z); W.add(s); }
    const ripT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#2f6a5d'; g.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(${rr() < .5 ? '150,200,190' : '20,60,50'},${.15 + rr() * .2})`; g.lineWidth = 1 + rr() * 2; g.beginPath(); const x = rr() * w, y = rr() * h; g.ellipse(x, y, 6 + rr() * 22, 2 + rr() * 5, 0, 0, 7); g.stroke(); } }, [5, 5]);
    const waterM = new THREE.MeshStandardMaterial({ color: 0xffffff, map: ripT, roughness: .15, metalness: .15, transparent: true, opacity: .84, depthWrite: false });
    const water = new THREE.Mesh(new THREE.CircleGeometry(PR, 72), waterM); water.rotation.x = -Math.PI / 2; water.position.set(PC[0], -.12, PC[1]); W.add(water);
    /* 물길 (연못 → 수문 → 바깥 연꽃 연못) */
    W.add(at(box(3.2, .05, 7.4, M(0x22302a, { r: 1 })), 0, -.86, -15.6)); for (const k of [-1, 1]) W.add(at(box(.24, .92, 7.4, stM), k * 1.72, -.4, -15.6));
    const cwIn = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.4), waterM); cwIn.rotation.x = -Math.PI / 2; cwIn.position.set(0, -.12, -13.55); W.add(cwIn);
    const waterM2 = waterM.clone(); waterM2.map = ripT; const cwOut = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.2), waterM2); cwOut.rotation.x = -Math.PI / 2; cwOut.position.set(0, -.34, -17.3); W.add(cwOut);
    /* 바깥 연꽃 연못 */
    { const pb = at3(new THREE.Mesh(new THREE.CircleGeometry(6, 40), M(0x22302a, { r: 1 })), 0, -.85, -25); pb.rotation.x = -Math.PI / 2; W.add(pb); } const ow = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, .86, 48, 1, true), stM); ow.material = stM.clone(); ow.material.side = THREE.BackSide; ow.position.set(0, -.43, -25); W.add(ow);
    const ow2 = new THREE.Mesh(new THREE.CircleGeometry(6, 48), waterM2); ow2.rotation.x = -Math.PI / 2; ow2.position.set(0, -.34, -25); W.add(ow2);
    const lotM = M(0x4f8f3c, { r: .7, side: THREE.DoubleSide }); for (let i = 0; i < 16; i++) { const a = rr() * 6.28, d = 1.2 + rr() * 4.2; const x = Math.sin(a) * d, z = -25 + Math.cos(a) * d; if (Math.abs(x) < 1.6 && z > -27) continue; const lp = lilyPad(c, .35 + rr() * .3, lotM); lp.position.set(x, -.3, z); W.add(lp); if (i % 3 === 0) { const fl = waterLily(c, 0xf48fb1, 1.6); fl.position.set(x + .2, -.26, z); W.add(fl); } }
    for (const [x, z, h] of [[-4.2, -27.5, .9], [3.8, -28.4, 1.1], [-3.0, -22.0, .8], [4.6, -23.6, .7]]) { const st = rod(c, [x, -.3, z], [x, h, z], .02, M(0x5d7a3a)); W.add(st); const lf = new THREE.Mesh(new THREE.SphereGeometry(.42, 14, 6, 0, 6.28, 0, 1.1), lotM); lf.position.set(x, h - .25, z); W.add(lf); const fl = waterLily(c, 0xf06292, 1.8); fl.position.set(x + .3, h * .7, z + .2); W.add(fl); }
    /* 바깥: 부두 · 사람들 · 냉장 트럭 · 나무 */
    W.add(at(box(3.6, .14, 1.6, M(0xffffff, { r: .8, map: plankTex(c, [2, 1], [150, 110, 76]) })), 0, .06, -31.6));
    const yun = person(c, { top: 0xfafafa, bot: 0x37474f, hair: 0x2b1d14, glasses: true, bob: true }); yun.g.position.set(-.9, .12, -31.7); W.add(yun.g); yun.arms[1].rotation.z = 2.6;
    const kang = person(c, { top: 0x558b2f, bot: 0x5d4037, hair: 0x3e2723, cap: 0x33691e, beard: 0x2b1d14 }); kang.g.position.set(.9, .12, -31.7); W.add(kang.g); kang.arms[0].rotation.z = -2.4;
    const trk = new THREE.Group(); trk.position.set(6.2, 0, -35.2); W.add(trk); trk.add(at(box(4.4, 2.3, 2.2, M(0xf5f5f5, { r: .5 })), .6, 1.55, 0)); trk.add(at(box(1.6, 1.6, 2.1, M(0x1565c0, { r: .4 })), -2.5, 1.2, 0)); trk.add(at(box(.05, .7, 1.8, M(0x90caf9, { r: .1 })), -3.31, 1.55, 0));
    for (const [x, z] of [[-2.4, 1.1], [-2.4, -1.1], [1.4, 1.1], [1.4, -1.1], [2.4, 1.1], [2.4, -1.1]]) { const w = cyl(.42, .42, .3, M(0x212121, { r: .8 }), 16); w.rotation.x = Math.PI / 2; w.position.set(x, .42, z); trk.add(w); }
    const tl = label(c, 3.6, .7, '❄ 백두대간 씨앗 금고 · 냉장', '#0d47a1', '#e3f2fd', 40); tl.position.set(.6, 1.7, 1.11); trk.add(tl);
    for (let i = 0; i < 18; i++) { const a = -2.6 + i * .3; const d = 22 + rr() * 10; const tx = Math.sin(a) * d, tz = -Math.cos(a) * d - 2; if (Math.hypot(tx, tz + 25) < 9.5 || Math.hypot(tx - 6.2, tz + 35.2) < 5.5) continue; const t = roundTree(c, 4 + rr() * 3, 1.6 + rr(), [0x2f5a2c, 0x3a6a32, 0x2a4f2a][i % 3], 0x4e342e); t.position.set(tx, 0, tz); W.add(t); }
    for (let i = 0; i < 16; i++) { const a = 1.0 + i * .26; const d = 21 + rr() * 8; const t = roundTree(c, 4 + rr() * 3, 1.5 + rr(), [0x2f5a2c, 0x3a6a32][i % 2], 0x4e342e); t.position.set(Math.sin(a) * d, 0, -Math.cos(a) * d); W.add(t); }
    const rbT = ctex(256, 16, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); ['#ff5252', '#ffab40', '#ffee58', '#69f0ae', '#40c4ff', '#7c4dff'].forEach((cc, i) => gr.addColorStop(i / 5, cc)); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    const rbM = new THREE.MeshBasicMaterial({ map: rbT, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false }); const rbw = new THREE.Mesh(new THREE.RingGeometry(18, 20.5, 64, 1, 0, Math.PI), rbM);
    { const uv = rbw.geometry.attributes.uv, pos = rbw.geometry.attributes.position; for (let i = 0; i < pos.count; i++) { const rad = Math.hypot(pos.getX(i), pos.getY(i)); uv.setXY(i, (rad - 18) / 2.5, .5); } } rbw.position.set(4, -4, -46); W.add(rbw);
    /* 돔: 유리 · 빗물 자국 · 철골 */
    const gM = M(0xcfe6e0, { t: true, op: .13, r: .05, side: THREE.DoubleSide }); gM.depthWrite = false;
    W.add(new THREE.Mesh(new THREE.SphereGeometry(16, 48, 14, 0, Math.PI * 2, 0, Math.PI / 2 - .35), gM)); W.add(new THREE.Mesh(new THREE.SphereGeometry(16, 44, 4, Math.PI * 1.5 + .2, Math.PI * 2 - .4, Math.PI / 2 - .35, .35), gM));
    const dsT = streakTex(c, [36, 12]); const dsM = new THREE.MeshBasicMaterial({ map: dsT, transparent: true, opacity: .5, depthWrite: false, side: THREE.BackSide }); W.add(new THREE.Mesh(new THREE.SphereGeometry(15.9, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), dsM));
    const ribM = M(0xe8efe8, { r: .4, m: .1 });
    for (let i = 0; i < 16; i++) { const th = Math.PI / 16 + i * Math.PI / 8; const rb = new THREE.Mesh(new THREE.TorusGeometry(16, .08, 5, 40, Math.PI / 2), ribM); rb.rotation.y = Math.PI / 2 - th; W.add(rb); }
    for (const y of [9.5, 13, 15.2]) { const R = Math.sqrt(256 - y * y); const rg = new THREE.Mesh(new THREE.TorusGeometry(R, .07, 5, 80), ribM); rg.rotation.x = Math.PI / 2; rg.position.y = y; W.add(rg); }
    { const y = 16 * Math.sin(.35), R = 16 * Math.cos(.35); const pg = new THREE.Group(); pg.rotation.x = Math.PI / 2; pg.position.y = y; W.add(pg); const rg = new THREE.Mesh(new THREE.TorusGeometry(R, .09, 5, 80, Math.PI * 2 - .4), ribM); rg.rotation.z = Math.PI * 1.5 + .2; pg.add(rg); }
    const bRing = new THREE.Mesh(new THREE.CylinderGeometry(16.05, 16.05, .5, 72, 1, true, Math.PI + .107, Math.PI * 2 - .214), M(0xb0aea4, { r: .9, side: THREE.DoubleSide })); bRing.position.y = .25; W.add(bRing);
    /* 북쪽 물길 문: 비스듬한 유리판 + 옆으로 미는 수문 */
    const gtG = new THREE.Group(); gtG.position.set(0, 2.75, -15.2); gtG.rotation.x = .17; W.add(gtG); for (const k of [-1, 1]) { gtG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.42, 5.6), gM), k * 2.4, 0, 0)); gtG.add(at(box(.12, 5.6, .14, ribM), k * 3.12, 0, 0)); gtG.add(at(box(.1, 5.6, .12, ribM), k * 1.72, 0, 0)); }
    gtG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.44, 2.8), gM), 0, 1.4, 0)); gtG.add(at(box(6.3, .14, .16, ribM), 0, 2.8, 0)); gtG.add(at(box(3.5, .14, .16, ribM), 0, -.05, 0));
    const sluice = new THREE.Group(); sluice.position.set(0, 0, -15.0); W.add(sluice); const slM = M(0x78909c, { r: .5, m: .3 });
    sluice.add(at(box(3.36, 1.25, .1, slM), 0, -.25, 0)); for (let i = 0; i < 4; i++) sluice.add(at(box(3.36, .05, .14, M(0x546e7a)), 0, -.75 + i * .33, 0)); const slG = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.2), gM); slG.position.y = 1.5; sluice.add(slG); sluice.add(at(box(3.4, .1, .12, slM), 0, 2.62, 0)); for (const k of [-1, 1]) sluice.add(at(box(.08, 3.0, .12, slM), k * 1.66, 1.1, 0));
    const slT = ctex(256, 64, (g, w, h) => { g.fillStyle = '#1a0d0d'; g.fillRect(0, 0, w, h); TXT(g, '수문 잠김 · 정리 모드', w / 2, 40, 26, '#ff5252'); }); const slS = new THREE.Mesh(new THREE.PlaneGeometry(.9, .22), new THREE.MeshBasicMaterial({ map: slT })); slS.position.set(0, .7, .07); sluice.add(slS);
    /* 바깥 비 */
    const rains = [[-30, 30, -50, -17.5], [-30, 30, 17.5, 40], [-45, -17.5, -17.5, 17.5], [17.5, 45, -17.5, 17.5]].map(([x0, x1, z0, z1]) => { const f = rainField(c, 260, x0, x1, z0, z1, -.1, 16); W.add(f.m); return f; });
    /* 모노레일 (서쪽에서 들어와 승강장 위로) + 승강장 */
    const rang = -Math.atan2(RB[1] - RA[1], RB[0] - RA[0]); const rlen = Math.hypot(RB[0] - RA[0], RB[1] - RA[1]); const rlM = M(0x90a4ae, { r: .35, m: .4 });
    const rail = new THREE.Group(); rail.position.set((RA[0] + RB[0]) / 2, 9.55, (RA[1] + RB[1]) / 2); rail.rotation.y = rang; W.add(rail); rail.add(box(rlen + 3.4, .16, .12, rlM)); rail.add(at(box(rlen + 3.4, .04, .3, rlM), 0, -.09, 0));
    for (const t of [-.45, .1, .62]) { const x = RA[0] + (RB[0] - RA[0]) * (t + .5) , z = RA[1] + (RB[1] - RA[1]) * (t + .5); W.add(rod(c, [x, 9.6, z], [x, Math.sqrt(Math.max(1, 256 - x * x - z * z)), z], .035, rlM)); }
    const hp = new THREE.Group(); hp.position.set(RB[0], 0, RB[1]); W.add(hp); hp.add(at(box(2.4, .12, 2.4, M(0xffffff, { r: .8, map: plankTex(c, [1, 1], [160, 118, 80]) })), 0, .06, 0)); for (const [x, z] of [[-1.15, 1.15], [1.15, 1.15], [-1.15, -1.15]]) hp.add(at(box(.08, .9, .08, M(0x6d4c41)), x, .5, z)); hp.add(at(box(2.4, .06, .06, M(0x6d4c41)), 0, .9, 1.15)); hp.add(at(box(.06, .06, 2.4, M(0x6d4c41)), -1.15, .9, 0));
    const hpl = label(c, 1.4, .26, '열대 돔 승강장', '#00695c', '#e0f2f1', 32); hpl.position.set(0, 1.15, 1.17); hpl.rotation.y = Math.PI; hp.add(hpl);
    const cart = wcart(c); cart.rotation.y = rang; P.add(cart); const cabM = M(0x37474f, { m: .3 }); const cables = [-1, 1].map(k => { const cb = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 1, 5), cabM); P.add(cb); return cb; });
    /* 길 (징검 판석) */
    const tileM = M(0xffffff, { r: .9, map: stoneTex(c, [1, 1], [150, 146, 132]) });
    const path = (pts) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1]; const L = Math.hypot(x1 - x0, z1 - z0); const n = Math.ceil(L / .8); for (let k = 0; k < n; k++) { const t = (k + .5) / n; const s = at(box(.62 + rr() * .2, .05, .55 + rr() * .2, tileM), x0 + (x1 - x0) * t + (rr() - .5) * .1, .025, z0 + (z1 - z0) * t + (rr() - .5) * .1); s.rotation.y = rr(); W.add(s); } } };
    path([[-5, 10.6], [-2.2, 9.6], [-1, 8.4]]); path([[-1, 8.6], [2.0, 9.0], [5.0, 9.4], [7.4, 8.0]]); path([[-6.2, 9.0], [-8.0, 7.0], [-9.0, 5.6]]); path([[0, 9.2], [1.5, 12.0], [3.0, 12.2]]);
    /* 줄 울타리 (정글 쪽 출입 금지) */
    for (const k of [-1, 1]) { const x0 = k * 7.5, x1 = k * 15.0; for (let i = 0; i <= 6; i++) { const x = x0 + (x1 - x0) * i / 6; W.add(at(cyl(.04, .05, .8, M(0x8d6e63), 6), x, .4, 3.0)); } W.add(rod(c, [x0, .72, 3.0], [x1, .72, 3.0], .015, M(0xffc107))); W.add(rod(c, [x0, .45, 3.0], [x1, .45, 3.0], .015, M(0xffc107))); const fs = label(c, 1.3, .3, '정글 구역 · 출입 금지', '#c62828', '#fff', 30); fs.position.set(k * 9.6, .95, 3.03); W.add(fs); }
    /* 식물: 정글 (양옆·맞은편) */
    const PL = (x, z, kind, s = 1, cl = false) => { let o; if (kind === 'palm') o = palm(c, Math.min(6 + s * 4, Math.sqrt(Math.max(9, 256 - x * x - z * z)) - 1.8), rr() < .5 ? frM : frM2, .08 + rr() * .1); else if (kind === 'ban') o = bananaPlant(c, 1.6 + s * 1.4, banM); else if (kind === 'fern') o = fern(c, s, frM2); else if (kind === 'bush') o = bush(c, 22, .8 * s, [lfM, lfM2, monM], 1.0 * s); else if (kind === 'mon') { o = new THREE.Group(); for (let i = 0; i < 7; i++) { const st = rod(c, [0, 0, 0], [Math.cos(i) * .5 * s, 1.0 * s + rr() * .4, Math.sin(i) * .5 * s], .02, M(0x4f7a3a)); o.add(st); const lf = new THREE.Mesh(new THREE.PlaneGeometry(.9 * s, .9 * s), monM); lf.position.set(Math.cos(i) * .6 * s, 1.05 * s + rr() * .4, Math.sin(i) * .6 * s); lf.rotation.set(-1.0, -i + Math.PI / 2, 0, 'YXZ'); o.add(lf); } }
      o.position.set(x, 0, z); o.rotation.y = rr() * 6.28; W.add(o); if (cl) col(x, z, cl); return o; };
    for (const [x, z, k, s] of [[-12.5, 1.5, 'palm', 1], [-10.5, -2.5, 'palm', .8], [-13.0, -5.0, 'palm', .6], [-9.0, 0.8, 'ban', 1], [-11.5, -.5, 'ban', .8], [-8.6, -3.6, 'bush', 1.4], [-12.6, -1.8, 'bush', 1.2], [-10.2, 2.0, 'fern', 1.2], [-13.6, 2.4, 'fern', 1], [-11.0, -7.0, 'bush', 1.3], [-9.4, -9.6, 'ban', .9], [-12.4, -8.4, 'mon', 1.4], [-8.2, 1.9, 'mon', 1.0],
      [12.0, 1.0, 'palm', .9], [10.6, -3.0, 'palm', 1.1], [13.4, -4.0, 'ban', 1], [9.2, 0.6, 'bush', 1.3], [11.4, -1.0, 'ban', .7], [13.8, 1.9, 'fern', 1.2], [9.9, 2.1, 'fern', 1], [11.8, -7.4, 'bush', 1.4], [9.4, -6.4, 'mon', 1.3], [8.3, -8.9, 'ban', .9], [13.2, -6.6, 'palm', .7],
      [4.0, -12.6, 'palm', .8], [6.4, -12.0, 'bush', 1.4], [8.0, -10.8, 'ban', 1], [3.2, -14.2, 'fern', 1.2], [5.6, -14.0, 'mon', 1.2], [2.6, -11.6, 'bush', 1.0], [-10.6, -10.6, 'palm', .5], [-8.8, -12.0, 'bush', 1.2], [-11.8, -9.6, 'fern', 1.3]]) PL(x, z, k, s);
    /* 식물: 가까운 기슭 (부딪힘 있음) */
    for (const [x, z, k, s, cl] of [[-2.2, 14.2, 'palm', .9, .4], [4.6, 13.8, 'palm', .7, .4], [-9.6, 11.0, 'palm', .6, .4], [9.8, 10.8, 'palm', .5, .4], [-4.0, 13.6, 'ban', .9, .5], [7.2, 12.2, 'ban', .8, .5], [0.4, 14.4, 'fern', 1.2, .6], [-7.0, 12.8, 'fern', 1.0, .5], [12.2, 8.2, 'bush', 1.0, .7], [-11.6, 8.0, 'bush', 1.1, .8], [12.6, 6.4, 'fern', 1.1, .6], [-13.2, 5.2, 'mon', 1.2, .8], [6.0, 4.9, 'fern', .9, .5], [-6.3, 5.4, 'fern', .9, .5]]) PL(x, z, k, s, cl);
    /* 덩굴 */
    for (let i = 0; i < 14; i++) { const t = i / 14 * 6.28 + .2; const R = 11 + rr() * 2.5; const x = Math.sin(t) * R, z = -Math.cos(t) * R; if (Math.abs(x) < 3.5 && z < -8) continue; const top = Math.sqrt(256 - R * R) - .2; const len = 3 + rr() * 3; W.add(rod(c, [x, top, z], [x + (rr() - .5) * .4, top - len, z], .015, M(0x4e6b2e))); for (let k = 0; k < 6; k++) { const lf = new THREE.Mesh(new THREE.PlaneGeometry(.22, .22), lfM); lf.position.set(x, top - len * (k + .5) / 6, z); lf.rotation.y = rr() * 6; W.add(lf); } }
    /* 연잎: 가 · 나 · 다 + 다른 잎들 */
    const tag = (t) => { const g = new THREE.Group(); g.add(rod(c, [0, 0, 0], [0, .55, 0], .012, M(0x795548))); const lb = label(c, .3, .3, t, '#fff8e1', '#4e342e', 60); lb.position.y = .6; g.add(lb); const lb2 = lb.clone(); lb2.rotation.y = Math.PI; g.add(lb2); return g; };
    const mkLeaf = (x, z, R, t) => { const g = new THREE.Group(); g.position.set(x, -.12, z); W.add(g); g.add(victoriaLeaf(c, R)); if (t) { const tg = tag(t); tg.position.set(R * .55, 0, R * .3); g.add(tg); } return g; };
    const leafA = mkLeaf(3.6, .2, 1.2, '가'), leafN = mkLeaf(LEAF0[0], LEAF0[1], 1.32, '나'), leafD = mkLeaf(-5.4, .6, 1.1, '다'); const others = [[-6.6, -4.2, 1.4], [4.6, -5.8, 1.5], [1.8, -9.6, 1.0], [6.8, -1.0, 1.2], [-6.2, -8.6, .9], [2.6, -3.2, 1.0], [7.6, -5.5, 1.0], [-4.4, 4.2, .9], [4.0, 4.0, .8]].map(([x, z, R]) => mkLeaf(x, z, R));
    const plankOn = at(box(1.4, .05, .45, M(0xffffff, { r: .8, map: plankTex(c, [1, 1], [176, 130, 84]) })), 0, .1, 0); plankOn.visible = false; leafN.add(plankOn);
    const lilyM = M(0x4f8f3c, { r: .7, side: THREE.DoubleSide }); for (let i = 0; i < 40; i++) { const a = rr() * 6.28, d = 2 + rr() * 7; const x = PC[0] + Math.sin(a) * d, z = PC[1] + Math.cos(a) * d; const lp = lilyPad(c, .22 + rr() * .2, lilyM); lp.position.set(x, -.1, z); W.add(lp); if (i % 4 === 0) { const fl = waterLily(c, [0xfff5fb, 0xf8bbd0, 0xb39ddb][i % 3], 1.3); fl.position.set(x + .1, -.08, z); W.add(fl); } }
    /* 부두 + 안전 퀴즈 문 + 밧줄 */
    const pierM = M(0xffffff, { r: .8, map: plankTex(c, [1, 4], [150, 108, 72]) }); W.add(at(box(1.3, .12, 3.6, pierM), -1.0, .02, 5.5)); for (const [x, z] of [[-1.6, 3.9], [-.4, 3.9], [-1.6, 5.4], [-.4, 5.4]]) W.add(at(cyl(.07, .07, 1.0, M(0x5d4037), 8), x, -.45, z));
    const pgG = new THREE.Group(); pgG.position.set(-1.0, 0, 7.15); W.add(pgG); for (const k of [-1, 1]) pgG.add(at(box(.1, 1.3, .1, M(0x6d4c41)), k * .7, .65, 0)); pgG.add(at(box(1.3, .9, .05, M(0x8d6e63, { r: .7 })), 0, .55, 0)); pgG.add(at(box(1.5, .12, .14, M(0x6d4c41)), 0, 1.3, 0));
    const pqT = ctex(256, 128, (g, w, h) => { g.fillStyle = '#e8f5e9'; g.fillRect(0, 0, w, h); TXT(g, '연잎 체험 부두', w / 2, 40, 28, '#1b5e20'); TXT(g, '안전 퀴즈를 풀면 열려요', w / 2, 88, 22, '#c62828'); }); const pq = new THREE.Mesh(new THREE.PlaneGeometry(.8, .4), new THREE.MeshBasicMaterial({ map: pqT })); pq.position.set(0, .7, .03); pgG.add(pq); const pgDoor = pgG;
    hit(c, pgG, 1.5, 1.4, .4, 0, .7, 0); obj('pier', pgG, [-1.0, 8.0], '연잎 체험 부두', 1.9); col(-1.75, 7.15, .2); col(-.25, 7.15, .2);
    const postM = M(0x6d4c41, { r: .9 }); W.add(at(cyl(.09, .1, 1.6, postM, 8), -1.0, .3, 3.95)); W.add(at(cyl(.09, .1, 1.7, postM, 8), -3.1, .35, -11.3));
    { const A = new THREE.Vector3(-1.0, 1.0, 3.95), B = new THREE.Vector3(-3.1, 1.05, -11.3); const mid = A.clone().lerp(B, .5); mid.y -= .45; W.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(A, mid, B), 40, .02, 5), M(0xd7ccc8, { r: .9 }))); }
    /* 연잎 안내판 · 저울 · 물난리 표지 */
    const lsG = new THREE.Group(); lsG.position.set(-3.0, 0, 7.4); lsG.rotation.y = .25; W.add(lsG); for (const k of [-1, 1]) lsG.add(at(box(.08, 1.7, .08, M(0x5d4037)), k * .6, .85, 0)); const lsT = ctex(512, 320, (g, w, h) => { g.fillStyle = '#e8f5e9'; g.fillRect(0, 0, w, h); g.fillStyle = '#66a84a'; g.beginPath(); g.arc(80, 120, 60, 0, 7); g.fill(); g.strokeStyle = '#a5303a'; g.lineWidth = 8; g.stroke(); TXT(g, '빅토리아 수련', 330, 60, 40, '#1b5e20'); TXT(g, '1 m²에 약 8 kg', 330, 130, 36, '#c62828'); TXT(g, '가 4.5 · 나 5.5 · 다 3.8 (m²)', w / 2, 240, 32, '#263238'); });
    lsG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.4, .88), M(0xffffff, { r: .9, map: lsT })), 0, 1.45, .05)); hit(c, lsG, 1.4, 1.8, .3, 0, .9, 0); obj('lsign', lsG, [-3.0, 8.5], '빅토리아 수련 안내판', 1.9); col(-3.6, 7.3, .2); col(-2.4, 7.55, .2);
    const scG = new THREE.Group(); scG.position.set(1.2, 0, 7.8); W.add(scG); scG.add(at(box(.7, .1, .6, M(0xeceff1, { r: .4 })), 0, .05, 0)); scG.add(at(box(.08, .9, .08, M(0x90a4ae)), 0, .5, -.28)); const scT = ctex(128, 64, (g, w, h) => { g.fillStyle = '#102027'; g.fillRect(0, 0, w, h); TXT(g, '0.0 kg', w / 2, 42, 30, '#80cbc4'); }); const scS = new THREE.Mesh(new THREE.PlaneGeometry(.34, .17), new THREE.MeshBasicMaterial({ map: scT })); scS.position.set(0, .98, -.23); scG.add(scS); scG.add(at(box(.4, .22, .06, M(0x546e7a)), 0, .98, -.28));
    hit(c, scG, .8, 1.0, .7, 0, .5, 0); obj('scale', scG, [1.4, 8.7], '몸무게 저울', 1.8);
    const flG = new THREE.Group(); flG.position.set(2.7, 0, 6.6); flG.rotation.y = -.2; W.add(flG); flG.add(at(box(.07, 1.4, .07, M(0x5d4037)), 0, .5, 0)); const flT = ctex(256, 160, (g, w, h) => { g.fillStyle = '#fff3e0'; g.fillRect(0, 0, w, h); TXT(g, '연못 둘레길', w / 2, 40, 30, '#5d4037'); TXT(g, '⚠ 물에 잠김', w / 2, 90, 34, '#c62828'); TXT(g, '수문이 닫혀 물이 안 빠져요', w / 2, 136, 22, '#5d4037'); });
    flG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.8, .5), M(0xffffff, { r: .9, map: flT })), 0, 1.15, .04)); hit(c, flG, .9, 1.4, .3, 0, .8, 0); obj('flood', flG, [3.0, 7.7], '물에 잠긴 둘레길 표지', 1.8); col(2.7, 6.6, .15);
    /* 열화상 카메라 */
    const thG = new THREE.Group(); thG.position.set(4.4, 0, 7.4); W.add(thG); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.28; thG.add(rod(c, [Math.cos(a) * .35, 0, Math.sin(a) * .35], [0, 1.25, 0], .02, M(0x37474f))); }
    const camB = new THREE.Group(); camB.position.y = 1.35; camB.rotation.y = .5; thG.add(camB); camB.add(box(.26, .2, .34, M(0xffb300, { r: .5 }))); { const ln = at(cyl(.07, .08, .12, M(0x212121), 12), 0, 0, -.22); ln.rotation.x = Math.PI / 2; camB.add(ln); }
    const thT = ctex(256, 160, (g, w, h) => { g.fillStyle = '#22104a'; g.fillRect(0, 0, w, h); g.fillStyle = '#283593'; g.fillRect(0, 110, w, 50); const r = g.createRadialGradient(90, 70, 4, 90, 70, 60); r.addColorStop(0, '#fff'); r.addColorStop(.3, '#ffeb3b'); r.addColorStop(.65, '#ff5722'); r.addColorStop(1, 'rgba(120,20,80,0)'); g.fillStyle = r; g.beginPath(); g.ellipse(90, 70, 34, 62, 0, 0, 7); g.fill(); g.fillStyle = '#7e57c2'; g.fillRect(160, 80, 26, 30); TXT(g, '36.2°C', 90, 150, 22, '#fff'); });
    const thS = new THREE.Mesh(new THREE.PlaneGeometry(.3, .19), new THREE.MeshBasicMaterial({ map: thT })); thS.position.set(0, .02, .175); camB.add(thS); hit(c, thG, .7, 1.6, .7, 0, .8, 0); obj('thermo', thG, [4.6, 8.5], '열화상 카메라', 1.8); col(4.4, 7.4, .35);
    /* 연구 탁자 + 관찰 일지 */
    const rtG = new THREE.Group(); rtG.position.set(6.7, 0, 9.4); rtG.rotation.y = -.5; W.add(rtG); rtG.add(at(box(1.6, .06, .8, M(0xffffff, { r: .7, map: plankTex(c, [1, 1], [190, 150, 104]) })), 0, .78, 0)); for (const [x, z] of [[-.72, -.32], [.72, -.32], [-.72, .32], [.72, .32]]) rtG.add(at(box(.06, .76, .06, M(0x5d4037)), x, .38, z));
    const nb = screen(c, .5, .34, 256, 170, (g, w, h) => { g.fillStyle = '#fffdf3'; g.fillRect(0, 0, w, h); g.fillStyle = '#ef9a9a'; g.fillRect(w / 2 - 1, 0, 2, h); TXT(g, '7년 만의 꽃', w / 4, 40, 22, '#1b5e20'); for (let i = 0; i < 5; i++) { g.fillStyle = '#90a4ae'; g.fillRect(14, 64 + i * 18, 100, 3); g.fillRect(w / 2 + 14, 30 + i * 22, 100, 3); } }); nb.rotation.x = -Math.PI / 2; nb.position.set(-.2, .82, .05); rtG.add(nb);
    for (let i = 0; i < 4; i++) { rtG.add(at(cyl(.07, .05, .1, M(0xc0663a), 10), .3 + (i % 2) * .2, .86, -.2 + Math.floor(i / 2) * .2)); rtG.add(at(sph(.06, M(0x66bb6a), 8), .3 + (i % 2) * .2, .95, -.2 + Math.floor(i / 2) * .2)); }
    hit(c, rtG, 1.6, .9, .8, 0, .45, 0); obj('diary', rtG, [5.9, 10.4], '연구 탁자와 관찰 일지', 1.8); col(6.3, 9.6, .5); col(7.1, 9.2, .5);
    /* 도구 창고 오두막 + 먹이 그물 포스터 */
    const shG = new THREE.Group(); shG.position.set(10.2, 0, 7.0); W.add(shG); const wdM = M(0xffffff, { r: .85, map: plankTex(c, [2, 2], [140, 98, 62]) });
    shG.add(at(box(.1, 2.2, 1.8, wdM), 1.1, 1.1, 0)); shG.add(at(box(2.2, 2.2, .1, wdM), 0, 1.1, -.9)); shG.add(at(box(2.2, 2.2, .1, wdM), 0, 1.1, .9)); shG.add(at(box(.1, .5, 1.8, wdM), -1.1, 1.95, 0)); for (const k of [-1, 1]) shG.add(at(box(.1, 1.7, .35, wdM), -1.1, .85, k * .72));
    const rf = at(box(2.6, .08, 2.3, M(0x5d4037, { r: .9 })), 0, 2.35, 0); rf.rotation.z = .12; shG.add(rf);
    const sdP = new THREE.Group(); sdP.position.set(-1.1, 0, -.55); shG.add(sdP); sdP.add(at(box(.06, 1.7, 1.1, M(0xffffff, { r: .8, map: plankTex(c, [1, 2], [120, 84, 52]) })), 0, .85, .55)); const lk = at(box(.12, .2, .2, M(0xffc107, { m: .3 })), -.08, 1.0, .95); sdP.add(lk);
    for (let i = 0; i < 4; i++) shG.add(at(box(.9, .05, .25, M(0xffffff, { r: .8, map: plankTex(c, [1, 1], [176, 130, 84]) })), .4, .3 + i * .06, -.4 + (i % 2) * .05)); shG.add(rod(c, [.7, 0, .5], [.75, 1.2, .55], .025, M(0x8d6e63))); shG.add(at(box(.15, .03, .12, M(0x90a4ae, { m: .3 })), .75, .05, .5));
    hit(c, shG, .3, 1.8, 1.4, -1.15, .9, 0); obj('shed', shG, [8.0, 7.2], '도구 창고 오두막', 1.9); col(10.2, 7.0, 1.3);
    const wbG = new THREE.Group(); wbG.position.set(10.2, 1.25, 7.96); W.add(wbG); const wbT = ctex(256, 168, (g, w, h) => { g.fillStyle = '#f1f8e9'; g.fillRect(0, 0, w, h); TXT(g, '먹이 그물', w / 2, 30, 28, '#1b5e20'); for (const [x, y, t] of [[50, 140, '🍃'], [120, 110, '🦗'], [190, 80, '🐸'], [220, 40, '🐍'], [60, 70, '🐛'], [120, 50, '🐦']]) TXT(g, t, x, y, 28, '#000', 'center'); });
    wbG.add(new THREE.Mesh(new THREE.PlaneGeometry(1.1, .72), M(0xffffff, { r: .9, map: wbT }))); obj('web', wbG, [10.2, 9.1], '먹이 그물 포스터', 1.8);
    /* 수국 화단 두 개 */
    const bed = (x, z, ry, colF, name) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; W.add(g); g.add(at(box(2.0, .3, 1.1, M(0x9e9a8c, { r: .9 })), 0, .15, 0)); const soil = at(box(1.85, .04, .95, M(0x4e3b2a, { r: 1 })), 0, .3, 0); g.add(soil); for (let i = 0; i < 3; i++) { const h = hydrangea(c, colF, 1.0); h.position.set(-.6 + i * .6, .3, (i % 2) * .15 - .1); g.add(h); }
      const lb = label(c, .7, .18, name, '#33691e', '#f1f8e9', 32); lb.position.set(0, .2, .56); g.add(lb); hit(c, g, 2.0, 1.0, 1.1, 0, .5, 0); return { g, soil }; };
    const hydB = bed(-9.4, 7.6, -.5, 0x5c8fe0, '수국 화단 ㄱ'), hydP = bed(-10.6, 4.4, -1.2, 0xf48fb1, '수국 화단 ㄴ'); obj('hydB', hydB.g, [-8.2, 8.5], '수국 화단 ㄱ (파란 꽃)', 1.9); obj('hydP', hydP.g, [-9.3, 5.1], '수국 화단 ㄴ (분홍 꽃)', 1.9); col(-9.4, 7.6, .8); col(-10.6, 4.4, .8);
    const card3M = at(box(.12, .006, .08, M(0xe0f2f1, { e: 0x004d40, ei: .1 })), .3, .33, .2); card3M.visible = false; hydB.g.add(card3M); const hole = at(cyl(.18, .18, .02, M(0x2b2018), 12), .3, .32, .2); hole.visible = false; hydB.g.add(hole);
    /* 헛다리: 바나나 · 난초 · 안개 분무기 */
    const bnG = new THREE.Group(); bnG.position.set(12.2, 0, 4.4); W.add(bnG); bnG.add(bananaPlant(c, 2.6, banM)); for (let i = 0; i < 6; i++) { const b = cyl(.04, .03, .22, M(0xf9d71c, { r: .6 }), 6); b.position.set(.12 + Math.cos(i) * .06, 2.0 - i * .05, Math.sin(i) * .06); b.rotation.z = .5; bnG.add(b); } obj('banana', bnG, [11.2, 5.0], '바나나 나무', 1.8); col(12.2, 4.4, .45);
    const orG = new THREE.Group(); orG.position.set(-7.6, 0, 11.6); W.add(orG); orG.add(at(cyl(.06, .08, 2.2, M(0x6d4c41), 8), 0, 1.1, 0)); orG.add(at(cyl(.3, .22, .25, M(0x8d6e63, { r: .9 }), 10), 0, 1.9, .3)); for (let i = 0; i < 9; i++) { const f = sph(.07, M([0xe1bee7, 0xf8bbd0, 0xffffff][i % 3], { r: .6 }), 8); f.position.set(Math.cos(i) * .25, 2.0 + (i % 3) * .1 - .25, .3 + Math.sin(i) * .25); f.scale.set(1.4, .6, 1.4); orG.add(f); }
    obj('orchid', orG, [-7.0, 10.6], '매달린 난초 바구니', 1.8); col(-7.6, 11.6, .3);
    const msG = new THREE.Group(); msG.position.set(3.0, 0, 13.2); W.add(msG); msG.add(at(box(.5, .7, .25, M(0x78909c, { m: .2 })), 0, .9, 0)); msG.add(at(cyl(.03, .03, 1.0, M(0x90a4ae), 6), 0, .25, 0)); const msS = screen(c, .3, .16, 128, 64, (g, w, h) => { g.fillStyle = '#102027'; g.fillRect(0, 0, w, h); TXT(g, '습도 92%', w / 2, 40, 26, '#80deea'); }); msS.position.set(0, 1.0, .13); msG.add(msS);
    obj('mist', msG, [3.0, 12.2], '안개 분무 조절기', 1.8); col(3.0, 13.2, .3);
    /* 맞은편 기슭: 뗏목 · 타이탄 아룸 · 로봇 · 그늘 잎 · 수문 조종판 · 타고 갈 연잎 자리 */
    const raG = new THREE.Group(); raG.position.set(-.9, -.1, -11.0); raG.rotation.y = .3; W.add(raG); for (let i = 0; i < 6; i++) { const lg = cyl(.09, .09, 1.6, M(0x8d6e63, { r: .9 }), 8); lg.rotation.z = Math.PI / 2; lg.position.set(0, .05, -.45 + i * .18); raG.add(lg); } const rmT = ctex(128, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(70,50,30,.75)'; for (let x = 6; x < w; x += 12) { g.fillRect(x, 14, 7, 7); g.fillRect(x, 42, 7, 7); } });
    const rm = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .7), new THREE.MeshBasicMaterial({ map: rmT, transparent: true, depthWrite: false })); rm.rotation.x = -Math.PI / 2; rm.position.y = .15; raG.add(rm); W.add(rod(c, [-.9, .1, -11.0], [-3.1, .9, -11.3], .015, M(0xd7ccc8))); hit(c, raG, 1.7, .5, 1.2, 0, .2, 0); obj('raft', raG, [-2.6, -12.6], '강 정원사의 뗏목', 2.6);
    const ar = titanArum(c); ar.g.position.set(-6.6, 0, -11.6); ar.g.scale.setScalar(.85); W.add(ar.g); const arH = new THREE.Group(); arH.position.set(-6.6, 0, -11.6); W.add(arH); hit(c, arH, 1.6, 3.2, 1.6, 0, 1.6, 0); obj('arum', arH, [-5.3, -12.9], '거대한 꽃 (초록 돔 괴물?)', 1.9); col(-6.6, -11.6, 1.0);
    const steam = []; for (let i = 0; i < 6; i++) { const sp = sprite(c, glowTex(c, '255,236,220'), 1.2, .18, false); sp.position.set(-6.6, 3.2, -11.6); W.add(sp); steam.push(sp); } const flies = []; for (let i = 0; i < 10; i++) { const f = sph(.025, M(0x111111), 5); W.add(f); flies.push(f); }
    const heatL = new THREE.PointLight(0xff8a50, 5, 8, 1.3); heatL.position.set(-6.0, 2.4, -11.0); W.add(heatL);
    const rbt = robotSJ(c); rbt.g.position.set(-4.0, 0, -13.9); rbt.g.rotation.y = .32; W.add(rbt.g); drawFace(rbt.faceTex, 'busy', '정리 중…'); const rbH = new THREE.Group(); rbH.position.set(-4.0, 0, -13.9); W.add(rbH); hit(c, rbH, .8, 1.3, .8, 0, .65, 0); obj('robot', rbH, [-3.5, -12.75], '씨앗지기 로봇 SJ-3', 1.9); col(-4.0, -13.9, .5);
    const rock = boulder(c, .32, M(0x8d8a80, { r: .9 }), 5); rock.position.set(-4.85, .18, -13.4); rock.scale.y = .6; W.add(rock); const sc = seedCase(c); sc.position.set(-4.85, .32, -13.4); sc.rotation.y = .4; W.add(sc);
    for (let i = 0; i < 5; i++) { const st = rod(c, [-5.3 + i * .05, 0, -14.6], [-4.6 + Math.cos(i * 1.3) * .9, 2.6 + i * .15, -14.0 + Math.sin(i * 1.3) * .6], .03, M(0x5d7a3a)); W.add(st); const lf = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.8), lfM2); lf.position.set(-4.6 + Math.cos(i * 1.3) * 1.0, 2.7 + i * .15, -14.0 + Math.sin(i * 1.3) * .7); lf.rotation.set(-1.25, i * 1.3, 0, 'YXZ'); W.add(lf); }
    const mists = []; for (let i = 0; i < 5; i++) { const sp = sprite(c, glowTex(c, '230,245,255'), 1.6, .12, false); sp.position.set(-4.2 + (i - 2) * .5, 1.6, -14.3); W.add(sp); mists.push(sp); } W.add(rod(c, [-6, 2.4, -14.6], [-2.6, 2.4, -14.6], .02, M(0x90a4ae)));
    const coolL = new THREE.PointLight(0x9ad8ff, 3, 6, 1.4); coolL.position.set(-3.6, 2.2, -13.4); W.add(coolL);
    const lvG = new THREE.Group(); lvG.position.set(-2.2, 0, -14.3); lvG.rotation.y = .6; W.add(lvG); lvG.add(at(box(.12, 1.0, .12, M(0x607d8b)), 0, .5, 0)); lvG.add(at(box(.45, .35, .14, M(0x37474f)), 0, 1.15, 0)); const lvT = ctex(128, 96, (g, w, h) => { g.fillStyle = '#1a0d0d'; g.fillRect(0, 0, w, h); TXT(g, '수문', w / 2, 36, 28, '#fff'); TXT(g, '잠김', w / 2, 76, 28, '#ff5252'); }); const lvS = new THREE.Mesh(new THREE.PlaneGeometry(.32, .24), new THREE.MeshBasicMaterial({ map: lvT })); lvS.position.set(0, 1.15, .075); lvG.add(lvS);
    hit(c, lvG, .5, 1.4, .3, 0, .7, 0); obj('gate', lvG, [-2.5, -13.4], '물길 수문 조종판', 1.8); col(-2.2, -14.3, .2);
    const lxG = new THREE.Group(); lxG.position.set(LEAF1[0], 0, LEAF1[1]); W.add(lxG); hit(c, lxG, 2.4, .5, 2.4, 0, .1, 0); obj('leafx', lxG, [-3.1, -12.2], '타고 온 연잎', 2.6);
    /* 빛 */
    P.add(new THREE.HemisphereLight(0xe8f5e9, 0x3e4f2e, 1.0)); const amb = new THREE.AmbientLight(0xffffff, .42); P.add(amb);
    for (const [x, y, z, cc, I] of [[-2, 6, 9, 0xfff1d6, 9], [6, 6, 8, 0xfff1d6, 8], [-9, 5, 6, 0xfff1d6, 6], [0, 7, -4, 0xe8fff0, 7]]) { const L = new THREE.PointLight(cc, I, 20, 1.2); L.position.set(x, y, z); W.add(L); }
    const flashL = new THREE.DirectionalLight(0xcfe3ff, 0); flashL.position.set(4, 20, 8); P.add(flashL); const sunL = new THREE.DirectionalLight(0xffe0b0, 0); sunL.position.set(-10, 14, -20); P.add(sunL);
    return { W, skyA, skyB, rains, dsT, dsM, water, cwIn, leafN, plankOn, sluice, slT, slS, cart, cables, steam, flies, rbt, sc, mists, lvT, hydB, hydP, card3M, hole, sdP, scT, flashL, sunL, rbM, amb, yun, kang, others, leafA, leafD, ripT };
  },
  objects: {
    thermo(a) { a.setFlag('thermo'); a.look('열화상 카메라', `${thermoSVG()}<p>맞은편 기슭에 사람 키보다 큰 무언가가 <b>사람 체온(36 °C)</b>만큼 뜨거워요! 꼭대기에서 뜨거운 김이 솟아요. 그 옆 네모난 것은 오히려 차가워요(21 °C).</p>`, 'thermo'); },
    diary(a) { a.setFlag('diary'); a.look('관찰 일지', diarySVG(), 'diary'); },
    web(a) { a.setFlag('web'); a.look('먹이 그물 포스터', webSVG(), 'web'); },
    shed(a) {
      if (a.flag('shed')) { a.toast('창고 문이 열려 있어요. 남은 건 갈퀴와 빈 화분뿐이에요.', 1600); return; }
      a.lock({ type: 'order', title: '도구 창고 자물쇠 — 먹이 사슬', intro: '<p>강 정원사님의 자물쇠: “<b>바나나 잎</b>에서 시작해 <b>먹고 먹히는 순서</b>대로 4장을 놓으면 열려요. 이 사슬에 들어가지 않는 카드가 하나 섞여 있어요.”</p>',
        items: [{ k: 'ban', n: '바나나 잎', e: '🍃' }, { k: 'hop', n: '메뚜기', e: '🦗' }, { k: 'frog', n: '개구리', e: '🐸' }, { k: 'snake', n: '뱀', e: '🐍' }, { k: 'mush', n: '버섯', e: '🍄' }], order: ['ban', 'hop', 'frog', 'snake'],
        ok: '철컥! 창고 문이 열렸어요.', onSolve: () => { a.setFlag('shed'); a.done('shed'); const r = a.refsOf(2); if (r) r.sd = 0; a.give('plank', '가볍고 넓은 널빤지예요 (4 kg).'); a.give('trowel', '흙을 팔 수 있는 모종삽이에요.'); } });
    },
    hydB(a, sel) {
      if (a.has('card3') || a.flag('hydB2')) { a.toast('파낸 자리를 다시 덮었어요. 파란 수국은 산성 흙을 좋아해요.', 1800); return; }
      if (sel === 'indic') { a.setFlag('hydB'); a.done('hydB'); a.good(); a.toast('칙칙! 흙이 <b>붉은색</b>으로 변했어요 → <b>산성</b> 흙이에요!', 2600); setTimeout(() => a.look('수국 화단 ㄱ', '<div class="paper" style="line-height:1.8">🟣 지시약을 뿌리자 흙이 <b style="color:#c62828">붉게</b> 변했어요. 이 화단은 <b>산성 흙</b>이에요.<br>재미있게도 수국은 <b>산성 흙에서 파란 꽃</b>, 염기성 흙에서 분홍 꽃이 피어요.<br>명령 카드 ③은 ‘산성 흙’ 쪽에 묻혀 있다고 했지요?</div>', 'hydB'), 1300); return; }
      if (sel === 'trowel') { if (!a.flag('hydB')) { a.toast('어느 화단이 ‘산성 흙’인지 아직 몰라요. 흙에 무언가를 뿌려 확인해 봐요.', 2400); return; } a.setFlag('hydB2'); a.give('card3', '산성 흙 속에서 명령 카드 ③을 파냈어요!'); setTimeout(() => a.look('📟 명령 카드 ③', `${cardSVG(3, CARD_DIRS[2])}<p>마지막 카드예요. 역시 <b>거울 글씨</b>예요. 이제 카드 세 장을 들고 로봇을 찾아요!</p>`, 'card3'), 1300); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast(a.flag('hydB') ? '붉게 변한 산성 흙이에요. 흙을 팔 도구가 있으면…' : '파란 수국이 활짝 핀 화단이에요. 흙이 촉촉해요.', 2000);
    },
    hydP(a, sel) {
      if (sel === 'indic') { a.setFlag('hydP'); a.done('hydP'); a.toast('칙칙! 흙이 <b>초록빛</b>으로 변했어요 → <b>염기성</b> 흙이에요. 산성 흙이 아니네요.', 2600); return; }
      if (sel === 'trowel') { a.toast(a.flag('hydP') ? '여기는 염기성 흙이에요. 카드는 ‘산성 흙’ 쪽에 있어요.' : '어느 화단이 ‘산성 흙’인지 먼저 확인해 봐요.', 2200); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast(a.flag('hydP') ? '초록빛으로 변한 염기성 흙이에요.' : '분홍 수국이 핀 화단이에요. 분홍색이니 산성일까요? 확인해 봐야 알아요!', 2200);
    },
    lsign(a) { a.setFlag('lsign'); a.look('빅토리아 수련 안내판', lsignSVG(), 'lsign'); },
    scale(a) { a.setFlag('scale'); a.done('scale'); const r = a.refsOf(2); if (r && !r.scd) { r.scd = 1; redraw(r.scT, (g, w, h) => { g.fillStyle = '#102027'; g.fillRect(0, 0, w, h); TXT(g, '38.0 kg', w / 2, 42, 30, '#80cbc4'); }); } a.toast('저울에 올라섰어요. 삐빅— <b>38.0 kg</b>! 꼬마 연구원 가방까지 메고 잰 몸무게예요.', 2600); },
    flood(a) { a.setFlag('flood'); a.toast('소나기로 넘친 물이 연못 둘레길을 덮었어요. ‘<b>수문이 닫혀</b> 물이 안 빠져요’… 수문은 누가 닫았을까요? 맞은편 기슭으로 가려면 물을 건너야 해요.', 3400); },
    pier(a, sel) {
      if (a.flag('pier')) return;
      if (!a.has('plank')) { a.toast(sel ? '그걸로는 안 돼요.' : '부두 끝에 커다란 연잎 ‘나’가 묶여 있어요. 하지만 그냥 밟으면 한 곳에 힘이 몰려 잎이 찢어진대요. 넓게 깔 판이 필요해요.', 2800); return; }
      if (!a.has('card3')) { a.toast('잠깐! 연잎을 타고 건너가면 이쪽으로 돌아올 수 없어요. 아직 챙기지 않은 것: <b>명령 카드 ③</b> (수국 화단의 ‘산성 흙’ 쪽)', 3400); return; }
      a.lock({ type: 'quiz', title: '연잎 체험 부두 — 안전 퀴즈', intro: '<p>세 문제를 모두 맞혀야 부두 문이 열려요. (내 몸무게 38 kg + 널빤지 4 kg)</p>',
        qs: [['잎 1 m²가 8 kg을 견뎌요. 넓이 <b>5.5 m²</b>인 잎은 몇 kg까지 견딜까요?', ['13.5 kg', '40.5 kg', '44 kg', '440 kg'], 2],
          ['나와 널빤지를 합하면 42 kg이에요. 어느 잎에 타야 안전할까요? (가 4.5 m² · 나 5.5 m² · 다 3.8 m²)', ['잎 가', '잎 나', '잎 다'], 1],
          ['왜 널빤지를 깔고 올라가야 할까요?', ['미끄러지지 않으려고', '무게를 넓게 나누어 한 곳이 찢어지지 않게 하려고', '노를 저으려고'], 1]],
        ok: '딸깍! 부두 문이 열렸어요.', onSolve: () => { a.setFlag('pier'); a.done('pier'); a.take('plank'); const r = a.refsOf(2); if (r) r.cr = -1.3;
          setTimeout(() => a.toast('널빤지를 연잎 ‘나’ 위에 깔고 조심조심 올라탔어요. 끄떡없어요!', 2600), 2600); setTimeout(() => a.toast('밧줄을 당겨요. 영차, 영차! 연잎이 미끄러지듯 나아가요.', 2600), 5600); setTimeout(() => a.toast('후끈… 맞은편에서 뜨거운 바람과 고약한 냄새가 와요!', 2600), 9600);
          setTimeout(() => { a.setFlag('cross'); a.toast('맞은편 기슭에 내렸어요.', 1800); }, 15200); } });
    },
    raft(a) { a.setFlag('raft'); a.done('raft'); a.toast('강 정원사님의 뗏목이 이쪽 기슭에 묶여 있어요. 뗏목 위에 진흙 묻은 <b>작은 고무바퀴 자국</b> 두 줄… 사막 온실 모래 위 자국과 똑같아요!', 3400); },
    arum(a) {
      if (a.flag('arum')) { a.toast('타이탄 아룸이 뜨거운 김을 내뿜어요. 우웩, 냄새!', 1600); return; }
      a.setFlag('arum'); a.done('arum'); a.look('😱 초록 돔 괴물의 정체!', `${arumSVG()}<p>키 3 m 가까운 거대한 꽃이 활짝 피었어요! 뜨거운 숨결도, 썩은 냄새도, 열화상 카메라의 36 °C도 모두 이 꽃이었어요. 관찰 일지의 ‘7년 만의 꽃’이 바로 오늘 핀 거예요!</p>`, 'arum');
    },
    robot(a) {
      if (a.flag('robot')) { a.toast('SJ-3: “다시는 시계만 보고 정리하지 않을게요. 삐빅!”', 1800); return; }
      if (!a.flag('robotSeen')) { a.setFlag('robotSeen'); a.look('씨앗지기 로봇 SJ-3', `<div class="paper" style="line-height:1.8">작은 고무바퀴 로봇이 분무기 그늘 아래 앉아 있어요. 옆 바위 위에는 파란 뚜껑의 <b>씨앗 상자</b>!<br>가슴 화면: “<b>정리 모드 실행 중</b> · 짐: 파란 상자 1개 · 위치: 시원하고 그늘진 곳 ✔”<br>상자를 집으려 하자 로봇이 팔을 쫙 벌려요. “삐— 정리 중인 물건이에요!”<br>화면 아래: <b>정리 모드 끄기 = 되돌리기 명령 6개 입력</b></div>`, 'robot1'); return; }
      const miss = ['card1', 'card2', 'card3'].filter(k => !a.has(k)).map(k => `명령 카드 ${{ card1: '①', card2: '②', card3: '③' }[k]}`);
      if (miss.length) { a.toast(`SJ-3: “되돌리기 명령은 카드 세 장이 다 있어야 해요.” 아직 없는 것: <b>${miss.join(', ')}</b>`, 3000); return; }
      a.lock({ type: 'dir', title: 'SJ-3 — 정리 모드 끄기', intro: `<p>카드 ①→②→③의 화살표를 <b>1번부터 6번까지</b> 차례로 눌러요. 그런데 카드는 <b>로봇 눈 전용 거울 글씨</b>예요. 사람이 누를 땐 거울에 비친 모습이 아닌 <b>진짜 방향</b>으로!</p>${RCARDS()}`,
        answer: ['left', 'up', 'down', 'right', 'left', 'down'], no: '삐— 명령이 달라요. 카드는 거울에 비친 글씨예요. 거울은 무엇을 뒤집을까요?',
        ok: '삐빅! 되돌리기 명령 확인. 정리 모드를 끕니다.', onSolve: () => { a.setFlag('robot'); a.done('robot'); a.good(); ['card1', 'card2', 'card3'].forEach(k => a.take(k)); const r = a.refsOf(2); if (r) { r.rb = 0; r.dr = 0; }
          setTimeout(() => { a.give('case', '광릉요강꽃 씨앗 상자예요. 상자 속 온도 4 °C, 무사해요!'); a.look('🤖 범인의 정체', `${sjLogSVG()}<p><b>도둑은 없었어요!</b> 번개로 정전이 되면서 시계가 <b>00:00</b>이 되자, SJ-3는 ‘밤 12시가 되면 정리 모드’ 규칙대로 문을 잠그고, 화분 줄을 맞추고, 파란 바구니의 씨앗 상자를 ‘시원하고 그늘진 곳’으로 옮겼던 거예요. <b>물길 수문</b>까지 잠가서 빗물이 빠지지 못해 연못이 넘쳤고요.</p><p>SJ-3: “씨앗을 지키려고 그랬어요. 수문을 열게요!” 끼이익— 수문이 열리고 물이 물길로 빠져나가요. 로봇 스피커에서 윤 박사님 목소리: “<b>타고 온 연잎</b>에 타! 물살이 바깥 연꽃 연못까지 데려다줄 거야. 트럭이 거기 있어!”</p>`, 'sjlog'); }, 1300); } });
    },
    gate(a) { a.setFlag('gate'); a.done('gate'); a.toast(a.flag('robot') ? '수문이 활짝 열렸어요. 물이 물길로 콸콸 빠져나가요!' : '물길 수문 조종판: ‘<b>정리 모드 — 잠김</b>. 관리 로봇 SJ-3만 열 수 있어요.’', 2600); },
    leafx(a) {
      if (a.flag('fin')) return;
      if (!a.flag('robot') || !a.has('case')) { a.toast('타고 온 연잎 ‘나’예요. 물길 쪽 수문이 닫혀 있고, 씨앗 상자도 아직 못 찾았어요.', 2400); return; }
      a.setFlag('fin'); Object.keys(room3.objects).forEach(k => a.done(k)); const r = a.refsOf(2); if (r) r.fe = 0;
      a.toast('씨앗 상자를 꼭 안고 연잎에 올라탔어요. 물살이 연잎을 물길 쪽으로 끌어당겨요!', 3000); setTimeout(() => a.toast('열린 수문을 지나 돔 밖으로!', 2400), 5400); setTimeout(() => a.toast('비가 그치고 해가 나요. 연꽃 연못가에서 윤 박사님과 강 정원사님이 손을 흔들어요!', 3200), 9000); setTimeout(() => a.win(), 14500);
    },
    banana(a) { a.toast('바나나가 주렁주렁! 바나나는 나무처럼 보여도 사실 커다란 <b>풀</b>이래요.', 2000); },
    orchid(a) { a.toast('나무에 매달려 사는 난초예요. 뿌리를 공기 중에 내놓고 물기를 빨아들여요.', 2000); },
    mist(a) { a.toast('안개 분무 조절기: 습도 92 %. 열대 우림처럼 축축하게 유지해요.', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.W) return; const S = a.S; const hasS = S && typeof S.x === 'number';
    const fin = a.flag('fin'); if (fin) { if (r.fe === undefined) r.fe = 40; } const fe = fin ? (r.fe += dt) : 0;
    const calm = a.flag('robot') ? sm(fe, 3, 10) : 0;
    const f = a.flag('robot') ? 0 : flashOf(r, tt); r.flashL.intensity = f * 2.2; r.skyA.material.color.setScalar(1 + f * 1.4);
    r.rains.forEach(R => { R.upd(dt); R.m.material.opacity = .45 * (1 - calm); }); r.dsT.offset.y += dt * .12; r.dsM.opacity = .5 * (1 - calm); r.skyB.material.opacity = calm; r.sunL.intensity = 1.6 * calm; r.rbM.opacity = .5 * sm(fe, 8, 13); r.amb.intensity = .42 + .25 * calm;
    r.ripT.offset.x += dt * .02; r.ripT.offset.y += dt * .013;
    /* 물 빠지기 */
    if (a.flag('robot')) { if (r.dr === undefined) r.dr = 40; r.dr += dt; } const WL = -.12 - .2 * (a.flag('robot') ? sm(r.dr, 1.5, 8) : 0); r.water.position.y = WL; r.cwIn.position.y = WL; [r.leafA, r.leafD, ...r.others].forEach(l => { l.position.y = WL; });
    if (a.flag('robot')) { r.sluice.position.x = 3.3 * sm(r.dr, .3, 2.5); if (!r.slDone) { r.slDone = 1; redraw(r.slT, (g, w, h) => { g.fillStyle = '#0d1f12'; g.fillRect(0, 0, w, h); TXT(g, '수문 열림', w / 2, 40, 28, '#69f0ae'); }); redraw(r.lvT, (g, w, h) => { g.fillStyle = '#0d1f12'; g.fillRect(0, 0, w, h); TXT(g, '수문', w / 2, 36, 28, '#fff'); TXT(g, '열림', w / 2, 76, 28, '#69f0ae'); }); drawFace(r.rbt.faceTex, 'happy'); r.rbt.led.material.color.set(0x69f0ae); r.rbt.led.material.emissive.set(0x00c853); } }
    /* 로봇 · 꽃 · 안개 · 파리 */
    r.rbt.head.rotation.y = Math.sin(tt * .7) * .25; r.rbt.arms.forEach((ar, k) => { ar.rotation.x = a.flag('robot') ? .25 + Math.sin(tt * 3 + k) * .5 : .25 + Math.sin(tt * 1.5 + k * 3) * .08; });
    if (a.has('case') || fin) r.sc.visible = false;
    r.steam.forEach((sp, i) => { const u = ((tt * .25 + i / 6) % 1); sp.position.set(-6.6 + Math.sin(i * 2 + tt * .5) * .3 * u, 2.9 + u * 3, -11.6 + Math.cos(i * 3) * .3 * u); sp.material.opacity = .22 * Math.sin(u * Math.PI); sp.scale.setScalar(.8 + u * 1.4); });
    r.flies.forEach((fl, i) => { const t = tt * (1.5 + i * .13) + i; fl.position.set(-6.6 + Math.cos(t) * (.5 + i * .06), 2.2 + Math.sin(t * 1.7) * .5 + (i % 3) * .3, -11.6 + Math.sin(t) * (.5 + i * .06)); });
    r.mists.forEach((sp, i) => { const u = ((tt * .3 + i / 5) % 1); sp.position.y = 2.3 - u * 1.6; sp.material.opacity = .16 * Math.sin(u * Math.PI); });
    if (a.flag('shed')) { if (r.sd === undefined) r.sd = 9; r.sd += dt; r.sdP.rotation.y = 1.6 * sm(r.sd, 0, 1); }
    if (a.flag('hydB')) r.hydB.soil.material.color.set(0xa33b3b); if (a.flag('hydP')) r.hydP.soil.material.color.set(0x7a9a3a); r.hole.visible = a.flag('hydB2'); r.card3M.visible = false;
    /* 도착: 모노레일 → 승강장으로 내려오기 */
    if (r.ar === undefined) r.ar = 40; r.ar += dt; const e = r.ar; const arriving = e < 10.2;
    const ux = sm(e, 0, 5.5); const lowY = -7 * (1 - sm(e, 6, 10)); const X = RA[0] + (RB[0] - RA[0]) * ux, Z = RA[1] + (RB[1] - RA[1]) * ux;
    const cartUp = 3.0 * sm(e, 11, 13);
    const Wp = r.W.position; const bx = arriving ? RB[0] : RB[0] + Wp.x, bz = arriving ? RB[1] : RB[1] + Wp.z, by = arriving ? 0 : cartUp + Wp.y; r.cart.position.set(bx, by, bz); const railY = 9.55 + (arriving ? lowY : Wp.y);
    r.cables.forEach((cb, k) => { const top = railY, bot = by + 2.5; const L = Math.max(.01, top - bot); cb.scale.y = L; cb.position.set(bx + (k ? .2 : -.2) * .726, (top + bot) / 2, bz + (k ? .2 : -.2) * .688); cb.visible = L > .05; });
    /* 연잎 건너기 */
    let mode = arriving ? 'arr' : 'free'; let cam = null;
    if (arriving) { r.W.position.set(RB[0] - X, lowY, RB[1] - Z); const yaw = -.8 + .41 * sm(e, 5, 10), pitch = -.42 + .37 * sm(e, 6, 10); cam = { x: RB[0], z: RB[1], yaw, pitch }; }
    else if (!fin) r.W.position.set(0, 0, 0);
    const lp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    let leafP = LEAF0;
    if (a.flag('pier')) { if (r.cr === undefined) r.cr = 40; r.cr += dt; const c2 = r.cr; r.plankOn.visible = true;
      const u2 = sm(c2, 3.2, 12.2); leafP = lp(LEAF0, LEAF1, u2);
      if (c2 < 14.6 && c2 > 0) { mode = 'ride'; let p; if (c2 < 3) p = lp(PIER_S, LEAF0, sm(c2, .2, 2.8)); else if (c2 < 12.6) p = leafP; else p = lp(LEAF1, LAND, sm(c2, 12.6, 14.4)); const yaw = c2 < 12.6 ? .146 : .146 - .5 * sm(c2, 12.6, 14.4); cam = { x: p[0], z: p[1], yaw, pitch: -.12 + .06 * Math.sin(c2 * 1.3) }; } }
    r.leafN.position.set(leafP[0], WL + (mode === 'ride' && r.cr > 3 && r.cr < 12.6 ? Math.sin(r.cr * 2.1) * .02 : 0), leafP[1]); r.leafN.rotation.y = a.flag('pier') ? r.cr * .05 : 0;
    /* 끝: 물길 따라 바깥 연꽃 연못으로 */
    if (fin) { mode = 'fin'; const PTS = [LEAF1, [-1.2, -11.9], [0, -13.6], [0, -16.5], [0, -20.5], [0, -24.6]]; const curve = r.fcurve || (r.fcurve = new THREE_CURVE(PTS)); const u3 = sm(fe, 1.4, 13.6); const q = curve.at(u3);
      const p0 = lp(LAND, LEAF1, sm(fe, 0, 1.4)); r.leafN.position.set(q[0], WL, q[1]); r.W.position.set(LEAF1[0] - q[0], 0, LEAF1[1] - q[1]);
      const d = curve.at(Math.min(1, u3 + .02)); const yaw = fe < 1.4 ? .3 : Math.atan2(-(d[0] - q[0]), -(d[1] - q[1]) - 1e-4) * (1 - sm(fe, 11, 13.6)); cam = { x: fe < 1.4 ? p0[0] : LEAF1[0], z: fe < 1.4 ? p0[1] : LEAF1[1], yaw, pitch: -.05 + .12 * sm(fe, 10, 13.6) };
      r.yun.arms[1].rotation.z = 2.6 + Math.sin(tt * 6) * .3; r.kang.arms[0].rotation.z = -2.4 - Math.sin(tt * 6 + 1) * .3; }
    r.cam = cam || undefined;
    if (hasS) { if (cam) { S.x = cam.x; S.z = cam.z; if (mode !== 'free') { S.yaw = cam.yaw; S.pitch = cam.pitch; } }
      else { const far = a.flag('cross'); for (let k = 0; k < 2; k++) { const dx = S.x - PC[0], dz = S.z - PC[1], dd = Math.hypot(dx, dz), pr = far ? 9.8 : 9.9; if (dd < pr) { S.x = PC[0] + dx / dd * pr; S.z = PC[1] + dz / dd * pr; } if (far) { if (S.x > -1.9) S.x = -1.9; if (S.z > -9.8) S.z = -9.8; } else if (S.z < 3.3) S.z = 3.3; } } }
  },
};
/* 끝 장면 물길: 점들을 부드럽게 잇는 곡선 (Catmull-Rom, 2D) */
function THREE_CURVE(P) { const seg = []; let tot = 0; for (let i = 0; i < P.length - 1; i++) { const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); seg.push(L); tot += L; }
  const cr = (p0, p1, p2, p3, t) => { const t2 = t * t, t3 = t2 * t; return .5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); };
  this.at = u => { let d = clamp(u, 0, 1) * tot, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const t = seg[i] ? Math.min(1, d / seg[i]) : 0; const g = k => P[clamp(k, 0, P.length - 1)]; return [0, 1].map(j => cr(g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j], t)); }; }

/* ================= 내보내기 ================= */
export default {
  id: 'g5-greenhouse-3d', title: '소나기 온실과 7년 만의 꽃', emoji: '🌺', subtitle: '5학년 · 수학 · 과학', grade: 5, homeUrl: '../../', sparkles: true,
  theme: { gold: '#c5e1a5', night: '#10201b', panel: 'rgba(16,36,30,.93)', box1: '#2e7d32', box2: '#1b5e20', line: 'rgba(197,225,165,.45)' },
  story: '<p>여름 방학 ‘꼬마 연구원’ 체험 날, 나는 식물 연구소 <b>씨앗 연구실</b>에서 윤나래 박사님을 돕고 있었어요. 오후 4시 15분, 천둥과 함께 소나기가 쏟아지고 <b>10초 동안 정전</b>이 됐어요.</p><p>불이 다시 켜지자… 5시에 냉장 트럭으로 ‘백두대간 씨앗 금고’에 보낼 <b>광릉요강꽃 씨앗 상자</b>가 감쪽같이 사라졌어요! 문은 모두 잠겼고, 바깥에 나가 계신 박사님의 인터폰만 울려요.</p><p>게다가 연구소 사람들 사이에는 “열대 돔에 <b>초록 돔 괴물</b>이 산다. 뜨거운 숨을 내쉬고 지독한 냄새를 풍긴다”는 소문까지… 5시 전에 씨앗 상자를 찾아 줘! 물건은 소지품에서 <b>골라서</b> 쓰고, 두 물건을 <b>합칠</b> 수도 있어요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>연잎 ‘나’는 물살을 타고 물길을 지나 바깥 <b>연꽃 연못</b>에 닿았어요. 비가 그치고 무지개가 떴어요. 씨앗 상자는 4 °C 그대로, 무사히 냉장 트럭에 실렸어요!</p><p><b>도둑은 없었어요.</b> 정전으로 시계가 00:00이 되자 씨앗지기 로봇 SJ-3가 ‘밤 12시 정리 규칙’대로 문과 수문을 잠그고 씨앗 상자를 ‘시원하고 그늘진 곳’으로 옮겼던 거예요. 그리고 <b>초록 돔 괴물</b>은 7년 만에 꽃을 피운 <b>타이탄 아룸</b>이었어요. 🌺</p><p>윤 박사님: “분수와 소수의 곱셈, 산성과 염기성, 먹이 사슬, 사막과 물가 생물의 적응까지… 오늘 너는 진짜 연구원이었어!”</p>',
  titles: ['🔬 꼬마 씨앗 연구원', '🌵 사막 온실 탐정', '🪷 연잎 뱃사공', '🤖 로봇 마음 해독가'],
  items: {
    key: { n: '비상 열쇠', e: '🔑', d: '서랍 속에 있던 작은 금색 열쇠예요. 열쇠 구멍이 있는 기계에 꽂아 봐요.' },
    cabbage: { n: '붉은 양배추 즙', e: '🥬', d: '보라색 양배추 즙이에요. 산성을 만나면 붉게, 염기성을 만나면 초록·노랑으로 변해요. 분무기에 담으면 뿌릴 수 있어요.' },
    spray: { n: '빈 분무기', e: '🧴', d: '깨끗한 빈 분무기예요. 무언가를 담아 뿌릴 수 있어요.' },
    indic: { n: '양배추 지시약 분무기', e: '🟣', d: '붉은 양배추 즙을 담은 분무기예요. 골라서 뿌리면 숨은 글씨가 나타나거나 산성·염기성을 알 수 있어요.' },
    tweez: { n: '씨앗 핀셋', e: '🥢', d: '길고 가는 씨앗 분류용 핀셋이에요. 좁은 틈에 있는 것도 집을 수 있어요.' },
    card1: { n: '명령 카드 ①', e: '📟', d: 'SJ-3 되돌리기 명령 카드 ① (거울 글씨). 보이는 그대로: 1번 <b>➡️</b> · 2번 <b>⬆️</b>' },
    card2: { n: '명령 카드 ②', e: '📟', d: 'SJ-3 되돌리기 명령 카드 ② (거울 글씨). 보이는 그대로: 3번 <b>⬇️</b> · 4번 <b>⬅️</b>' },
    card3: { n: '명령 카드 ③', e: '📟', d: 'SJ-3 되돌리기 명령 카드 ③ (거울 글씨). 보이는 그대로: 5번 <b>➡️</b> · 6번 <b>⬇️</b>' },
    can: { n: '빈 물뿌리개', e: '🚿', d: '도구장에서 꺼낸 초록 물뿌리개예요. 텅 비었어요.' },
    water: { n: '빗물 물뿌리개', e: '💧', d: '빗물을 가득 받은 물뿌리개예요. 식물에 물을 줄 수 있어요.' },
    mkey: { n: '모노레일 열쇠', e: '🗝️', d: '노란 고리가 달린 물 주기 모노레일 열쇠예요.' },
    plank: { n: '널빤지', e: '🪵', d: '가볍고 넓은 널빤지예요. 무게는 4 kg. 넓게 깔면 무게가 골고루 퍼져요.' },
    trowel: { n: '모종삽', e: '⛏️', d: '흙을 팔 수 있는 작은 모종삽이에요.' },
    case: { n: '씨앗 상자', e: '🧰', d: '광릉요강꽃 씨앗 상자예요. 파란 뚜껑, 상자 속 4 °C. 꼭 지켜야 해요!' },
  },
  combos: [['cabbage', 'spray', 'indic', '양배추 즙을 분무기에 담았어요. 🟣 지시약 분무기 완성!']],
  rooms: [room1, room2, room3],
};
