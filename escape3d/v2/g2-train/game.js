/* 2학년 「단풍역의 마지막 기차」 — 방 2개 (한 방향: 대합실·승강장 → 막차 1호차)
   노을 지는 시골 간이역 대합실(높은 나무 천장) ↔ 개찰구 ↔ 승강장(캐노피·신호기·선로 전환기)
   → 신호를 바꾸고 선로 전환기를 당기면 차고에 있던 막차가 승강장으로 들어와요 → 1호차 → 기관실에서 노선을 넣고 출발
   반전: 노을 유령 = 짝꿍 하늘, 텅 빈 역 = 우리 반이 준비한 내 생일 깜짝 방탈출(역장 할아버지도 한편)
   교과: 수학(네 자리 수: 자릿값과 0 / 분류하기: 재료 기준 / 곱셈: 4씩 6묶음) · 국어(끝말잇기, 맞춤법 ‘수수께끼’, 인물의 마음)
         통합(마을: 역에서 일하는 사람들, 승강장 안전선) */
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
/* ---------- 텍스처 ---------- */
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
function gravelTex(c, rep) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#6f6558'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { const v = rr(); g.fillStyle = `rgb(${shade([120, 110, 98], (v - .5) * 90)})`; g.beginPath(); g.ellipse(rr() * w, rr() * h, 2 + rr() * 4, 1.5 + rr() * 3, rr() * 3, 0, 7); g.fill(); } }, rep);
}
/* 선로: 자갈 + 침목(그림) + 레일 두 줄 — x 방향으로 길이 len */
function railTrack(c, len, o = {}) {
  const { THREE, M, box } = c; const g = new THREE.Group(); const y = o.y ?? -1.1;
  const bed = new THREE.Mesh(new THREE.PlaneGeometry(len, 3.6), M(0xffffff, { r: 1, map: gravelTex(c, [len / 4, 1]) })); bed.rotation.x = -Math.PI / 2; bed.position.y = y - .2; g.add(bed);
  const slT = c.ctex(128, 128, (q, w, h) => { q.clearRect(0, 0, w, h); for (let i = 0; i < 2; i++) { q.fillStyle = '#5b4636'; q.fillRect(i * 64 + 12, 0, 40, h); q.fillStyle = 'rgba(0,0,0,.25)'; q.fillRect(i * 64 + 12, 0, 4, h); } }, [len / 1.3, 1]);
  const sl = new THREE.Mesh(new THREE.PlaneGeometry(len, 2.5), new THREE.MeshStandardMaterial({ map: slT, transparent: true, alphaTest: .4, roughness: .95 })); sl.rotation.x = -Math.PI / 2; sl.position.y = y - .17; g.add(sl);
  const rm = o.railM || M(0x8a8a8a, { r: .35, m: .5 });
  for (const k of [-1, 1]) { g.add(at3(box(len, .16, .08, rm), 0, y - .08, k * .72)); g.add(at3(box(len, .02, .085, M(0xd6d6d6, { r: .25, m: .6 })), 0, y + .005, k * .72)); }
  return g;
}
const at3 = (o, x, y, z) => { o.position.set(x, y, z); return o; };
/* ---------- 사람 ---------- */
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
  const party = o.party ? partyHat(c, o.party) : null; if (party) { party.position.set(.03, .17, 0); party.rotation.z = -.15; head.add(party); }
  const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .23, hip + .56, 0); inner.add(p); p.add(at(box(.1, .5, .11, top), 0, -.24, 0)); p.add(at(sph(.055, skin, 10), 0, -.51, 0)); return p; });
  if (c.dress) c.dress(inner); return { g, arms, head, mouth, inner, eyeOpen, party };
}
function partyHat(c, col) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const t = c.ctex(64, 64, (q, w, h) => { q.fillStyle = col; q.fillRect(0, 0, w, h); q.fillStyle = 'rgba(255,255,255,.85)'; for (let i = -2; i < 6; i++) { q.save(); q.translate(i * 16, 0); q.rotate(.5); q.fillRect(0, -10, 6, 100); q.restore(); } }); g.add(at(new THREE.Mesh(new THREE.ConeGeometry(.1, .28, 16), M(0xffffff, { r: .7, map: t })), 0, .14, 0)); g.add(at(sph(.035, M(0xfff176, { r: .8 }), 8), 0, .29, 0)); return g; }
function balloon(c, col, len = .6) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const b = sph(.16, M(col, { r: .25, m: .05 }), 16); b.scale.y = 1.18; b.position.y = len; g.add(b); g.add(at(c.cyl(.018, .03, .04, M(col), 8), 0, len - .2, 0)); g.add(rod(c, [0, 0, 0], [0, len - .2, 0], .004, M(0xeeeeee))); return g; }
/* ---------- 나무·풍경 ---------- */
function autumnTree(c, cols, h = 4, rad = 1.6, trunkCol = 0x5d4037) {
  const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const tm = M(trunkCol, { r: .95 });
  g.add(at(cyl(.12 * h / 4, .2 * h / 4, h * .55, tm, 8), 0, h * .275, 0));
  for (const [a, b] of [[.5, .6], [-.6, .7]]) g.add(rod(c, [0, h * .4, 0], [Math.cos(a * 4) * rad * .6, h * b, Math.sin(a * 4) * rad * .6], .06 * h / 4, tm, 6));
  const mats = cols.map(cc => M(cc, { r: .85 }));
  for (let i = 0; i < 9; i++) { const a = rr() * 6.28, d = rr() * rad * .7, s = rad * (.45 + rr() * .3); const b = sph(s, mats[i % mats.length], 10); b.position.set(Math.cos(a) * d, h * .62 + rr() * h * .3, Math.sin(a) * d); b.scale.y = .8; g.add(b); }
  return g;
}
function grassTuft(c, col = 0x7c8f3a) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(col, { r: .9, side: THREE.DoubleSide }); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.06, .35 + rr() * .2), m); p.position.set((rr() - .5) * .2, .17, (rr() - .5) * .2); p.rotation.set((rr() - .5) * .4, rr() * 3, (rr() - .5) * .5); g.add(p); } return g; }
function cosmosPatch(c, n = 14, w = 1.6, d = .5) {
  const { THREE, M, at } = c; const g = new THREE.Group(); const stem = M(0x5f7d2e, { r: .9 }); const cols = [0xf48fb1, 0xffffff, 0xe040fb, 0xf06292, 0xfce4ec];
  const pt = c.ctex(64, 64, (q, W, H) => { q.clearRect(0, 0, W, H); q.fillStyle = '#fff'; for (let i = 0; i < 8; i++) { q.save(); q.translate(32, 32); q.rotate(i * Math.PI / 4); q.beginPath(); q.ellipse(0, -16, 7, 15, 0, 0, 7); q.fill(); q.restore(); } q.fillStyle = '#fbc02d'; q.beginPath(); q.arc(32, 32, 6, 0, 7); q.fill(); });
  for (let i = 0; i < n; i++) { const x = (rr() - .5) * w, z = (rr() - .5) * d, h = .5 + rr() * .45; g.add(rod(c, [x, 0, z], [x + (rr() - .5) * .1, h, z], .008, stem, 4)); const f = new THREE.Mesh(new THREE.PlaneGeometry(.17, .17), new THREE.MeshStandardMaterial({ map: pt, color: cols[i % cols.length], transparent: true, alphaTest: .4, side: THREE.DoubleSide, roughness: .8 })); f.position.set(x, h, z); f.rotation.set(-.6 + rr() * .4, rr() * 3, 0); g.add(f); }
  return g;
}
function utilityPole(c, h = 7) { const { THREE, M, cyl, box, at } = c; const g = new THREE.Group(); const m = M(0x8d8578, { r: .9 }); g.add(at(cyl(.1, .14, h, m, 8), 0, h / 2, 0)); g.add(at(box(.08, .08, 1.4, M(0x5d5348)), 0, h - .5, 0)); for (const k of [-.55, 0, .55]) g.add(at(cyl(.04, .05, .1, M(0xe0e0e0, { r: .4 }), 6), 0, h - .41, k)); return g; }
/* 노을 하늘(안에서 보는 구) — u=0이 -x(서쪽) */
function skyTex(c, night = false) {
  return c.ctex(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h * .5);
    if (night) { gr.addColorStop(0, '#060a22'); gr.addColorStop(.7, '#16204a'); gr.addColorStop(1, '#2b3566'); }
    else { gr.addColorStop(0, '#3b3f86'); gr.addColorStop(.35, '#8a5fa0'); gr.addColorStop(.62, '#e9879a'); gr.addColorStop(.85, '#ffb070'); gr.addColorStop(1, '#ffd08a'); }
    g.fillStyle = gr; g.fillRect(0, 0, w, h * .5); g.fillStyle = night ? '#1a2148' : '#e8a070'; g.fillRect(0, h * .5, w, h * .5);
    if (!night) { for (const cx of [0, w]) { const r = g.createRadialGradient(cx, h * .47, 0, cx, h * .47, w * .32); r.addColorStop(0, 'rgba(255,236,170,.95)'); r.addColorStop(.25, 'rgba(255,170,90,.55)'); r.addColorStop(1, 'rgba(255,140,80,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h * .5); }
      for (let i = 0; i < 26; i++) { const x = rr() * w, y = h * (.12 + rr() * .3), cw = 40 + rr() * 120; const dx = Math.min(Math.abs(x), Math.abs(w - x)) / w; g.fillStyle = `rgba(${255},${150 + dx * 60 | 0},${140 + dx * 80 | 0},${.25 + rr() * .3})`; g.beginPath(); g.ellipse(x, y, cw, 5 + rr() * 8, 0, 0, 7); g.fill(); } }
    else { for (let i = 0; i < 700; i++) { const y = rr() * h * .47; g.fillStyle = `rgba(255,255,${220 + rr() * 35 | 0},${.3 + rr() * .7})`; const s = rr() < .08 ? 2.4 : 1.2; g.fillRect(rr() * w, y, s, s); } }
  });
}
/* 산 고리 (멀리 둘러싼 단풍 산) */
function mountainRing(c, r, hgt, cols, seed, alphaTop = 1) {
  const { THREE } = c; SEED = seed;
  const tex = c.ctex(2048, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const N = 90; const pts = []; for (let i = 0; i <= N; i++) { const x = i / N * w; const y = h * (.28 + .32 * Math.abs(Math.sin(i * .37 + seed)) + .14 * Math.sin(i * 1.3 + seed * 2) + .06 * rr()); pts.push([x, y]); } pts[N][1] = pts[0][1];
    const gr = g.createLinearGradient(0, 0, 0, h); cols.forEach((cc, i) => gr.addColorStop(i / (cols.length - 1), cc)); g.fillStyle = gr; g.beginPath(); g.moveTo(0, h); pts.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(w, h); g.closePath(); g.fill();
    for (let i = 0; i < 900; i++) { const x = rr() * w; const k = Math.min(N, Math.round(x / w * N)); const top = pts[k][1]; const y = top + 6 + rr() * (h - top); g.fillStyle = ['rgba(200,70,40,.35)', 'rgba(240,160,40,.35)', 'rgba(120,60,40,.3)', 'rgba(230,110,50,.3)'][i % 4]; g.beginPath(); g.arc(x, y, 2 + rr() * 5, 0, 7); g.fill(); } });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, hgt, 64, 1, true), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.BackSide, depthWrite: false, opacity: alphaTop, fog: false }));
  m.renderOrder = -1; return m;
}
/* ---------- 기차 (바깥 모습) — 앞이 -x, 바닥 y=0, 레일 윗면 y=-1.1 ---------- */
const CAR_L = 15.5, CAR_W = 3.0;
function winTex(c, kind) {
  return c.ctex(128, 80, (g, w, h) => { g.fillStyle = '#c9ced3'; g.fillRect(0, 0, w, h);
    const gl = g.createLinearGradient(0, 0, 0, h);
    if (kind === 'on') { gl.addColorStop(0, '#fff1c8'); gl.addColorStop(1, '#f7c879'); }
    else if (kind === 'curtain') { gl.addColorStop(0, '#ffd1dc'); gl.addColorStop(1, '#ff9fb8'); }
    else { gl.addColorStop(0, '#26323e'); gl.addColorStop(1, '#4d5c69'); }
    g.fillStyle = gl; g.beginPath(); g.roundRect ? g.roundRect(7, 6, w - 14, h - 12, 10) : g.rect(7, 6, w - 14, h - 12); g.fill();
    if (kind === 'on') { g.fillStyle = '#3f5fa8'; for (const x of [16, 70]) { g.beginPath(); g.roundRect ? g.roundRect(x, 44, 40, 34, 8) : g.rect(x, 44, 40, 34); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(x + 6, 44, 28, 9); g.fillStyle = '#3f5fa8'; } g.fillStyle = 'rgba(120,120,120,.8)'; g.fillRect(8, 14, w - 16, 3); }
    else if (kind === 'curtain') { g.strokeStyle = 'rgba(200,60,100,.35)'; g.lineWidth = 3; for (let x = 12; x < w - 8; x += 8) { g.beginPath(); g.moveTo(x, 8); g.quadraticCurveTo(x + 3, h / 2, x, h - 8); g.stroke(); } }
    else { g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(30, 6); g.lineTo(52, 6); g.lineTo(22, h - 6); g.lineTo(0, h - 6); g.fill(); }
  });
}
function trainCar(c, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const L = CAR_L, W = CAR_W, hl = L / 2;
  const cream = M(0xf1e4c4, { r: .55 }), red = M(0x9b2d2b, { r: .5 }), roofM = M(0x8a8f96, { r: .6, m: .2 }), under = M(0x2e2e30, { r: .8 }), dark = M(0x262626, { r: .6, m: .3 });
  g.add(at(box(L, 1.6, W, cream), 0, .05, 0)); g.add(at(box(L, 1.05, W, red), 0, 1.375, 0)); g.add(at(box(L + .01, .07, W + .01, M(0xe0892c, { r: .5 })), 0, .8, 0)); g.add(at(box(L, .55, W, cream), 0, 2.175, 0));
  const roof = cyl(1.5, 1.5, L, roofM, 28); roof.rotation.z = Math.PI / 2; roof.scale.set(.3, 1, 1); roof.position.y = 2.45; g.add(roof);
  for (const x of [-3.2, 3.2]) g.add(at(box(1.6, .28, 1.3, M(0xb0b5bb, { r: .5, m: .2 })), x, 2.85, 0));
  if (!o.second) { g.add(at(cyl(.09, .11, .5, dark, 10), -5.2, 3.0, .5)); g.add(at(box(.5, .12, .2, M(0xd0a020, { r: .4, m: .5 })), -6.6, 2.86, 0)); }
  g.add(at(box(L - 3, .35, W - .4, under), 0, -.9, 0));
  for (const bx of [-5.6, 5.6]) { g.add(at(box(2.6, .32, 2.1, dark), bx, -.82, 0)); for (const ax of [-.85, .85]) for (const z of [-.72, .72]) { const wh = cyl(.43, .43, .12, M(0x3b3b3b, { r: .5, m: .5 }), 18); wh.rotation.x = Math.PI / 2; wh.position.set(bx + ax, -.67, z); g.add(wh); } }
  const winM = new THREE.MeshStandardMaterial({ map: winTex(c, o.second ? 'curtain' : 'off'), roughness: .3, emissive: 0xffffff, emissiveMap: null, emissiveIntensity: 0 });
  const wins = [];
  for (const s of [-1, 1]) {
    for (const x of [-3.15, -1.05, 1.05, 3.15]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .82), winM); p.position.set(x, 1.37, s * (W / 2 + .006)); p.rotation.y = s > 0 ? 0 : Math.PI; g.add(p); wins.push(p); }
    for (const x of [o.second ? -6.6 : -6.7, 6.6]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.75, .82), winM); p.position.set(x, 1.37, s * (W / 2 + .006)); p.rotation.y = s > 0 ? 0 : Math.PI; g.add(p); }
  }
  /* 문: 양쪽 x=±4.9, 문짝 두 장 */
  const leafM = M(0xe8d9b6, { r: .5 }), leafWin = M(0x33404c, { r: .2 });
  const inT = c.ctex(128, 256, (q, w, h) => { const gr = q.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fff0cf'); gr.addColorStop(1, '#d9b98a'); q.fillStyle = gr; q.fillRect(0, 0, w, h); q.fillStyle = '#6b7a87'; q.fillRect(0, h * .86, w, h * .14); q.fillStyle = '#c0c4c8'; q.fillRect(w * .48, 0, 6, h * .86); q.fillStyle = '#3f5fa8'; q.fillRect(w * .62, h * .5, w * .38, h * .36); q.fillStyle = '#fff'; q.fillRect(w * .62, h * .5, w * .38, 10); });
  const doors = [];
  for (const s of [-1, 1]) for (const dx of [-4.9, 4.9]) {
    const hole = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.95), new THREE.MeshBasicMaterial({ map: inT })); hole.position.set(dx, .98, s * (W / 2 + .007)); hole.rotation.y = s > 0 ? 0 : Math.PI; g.add(hole);
    const lv = [-1, 1].map(k => { const lf = new THREE.Group(); lf.position.set(dx + k * .25, 0, s * (W / 2 + .02)); g.add(lf); lf.add(at(box(.5, 1.95, .03, leafM), 0, .98, 0)); lf.add(at(box(.34, .6, .035, leafWin), 0, 1.45, 0)); lf.add(at(box(.5, .05, .04, M(0x9b2d2b)), 0, 1.0, 0)); return lf; });
    doors.push({ s, dx, lv });
  }
  const plate = (txt, x, y, w2 = .8, h2 = .26) => { for (const s of [-1, 1]) { const p = label(c, w2, h2, txt, '#fdfbf3', '#222', 30); p.position.set(x, y, s * (W / 2 + .012)); p.rotation.y = s > 0 ? 0 : Math.PI; g.add(p); } };
  plate(o.second ? '2호차' : '1호차', o.second ? 6.6 : -3.6, .5, .62, .26);
  if (!o.second) { plate('2047', -6.7, .42, .8, .28); plate('단풍선', 0, .45, 1.0, .26); }
  /* 앞면 */
  let headM = null, glows = [], destM = null;
  if (!o.second) {
    const ft = c.ctex(300, 320, (q, w, h) => { const sy = v => h - (v + .75) / 3.2 * h; q.fillStyle = '#f1e4c4'; q.fillRect(0, 0, w, h); q.fillStyle = '#9b2d2b'; q.fillRect(0, sy(1.9), w, sy(.85) - sy(1.9)); q.fillStyle = '#e0892c'; q.fillRect(0, sy(.83), w, 6);
      q.fillStyle = '#1e2a35'; for (const x of [18, 156]) { q.beginPath(); q.roundRect ? q.roundRect(x, sy(1.86), 126, sy(.95) - sy(1.86), 12) : q.rect(x, sy(1.86), 126, sy(.95) - sy(1.86)); q.fill(); } q.fillStyle = 'rgba(255,255,255,.18)'; q.beginPath(); q.moveTo(40, sy(1.86)); q.lineTo(70, sy(1.86)); q.lineTo(30, sy(.95)); q.lineTo(18, sy(.95)); q.fill();
      q.fillStyle = '#1b1b1b'; q.fillRect(80, sy(2.38), 140, sy(1.98) - sy(2.38)); q.fillStyle = '#aaa'; q.fillRect(0, sy(-.55), w, 10); });
    const fp = new THREE.Mesh(new THREE.PlaneGeometry(W, 3.2), new THREE.MeshStandardMaterial({ map: ft, roughness: .5 })); fp.position.set(-hl - .012, .85, 0); fp.rotation.y = -Math.PI / 2; g.add(fp);
    const dT = c.ctex(256, 64, (q, w, h) => { q.fillStyle = '#141414'; q.fillRect(0, 0, w, h); TXT(q, '자두 마을', w / 2, h / 2 + 2, 40, '#ffb74d'); });
    destM = new THREE.MeshBasicMaterial({ map: dT, color: 0x555555 }); const dp = new THREE.Mesh(new THREE.PlaneGeometry(1.35, .36), destM); dp.position.set(-hl - .02, 2.18, 0); dp.rotation.y = -Math.PI / 2; g.add(dp);
    headM = M(0xdedede, { r: .2, e: 0xfff6d0, ei: 0 });
    for (const z of [-.95, .95]) { const hd = cyl(.14, .14, .06, headM, 18); hd.rotation.z = Math.PI / 2; hd.position.set(-hl - .03, .3, z); g.add(hd); const rim = cyl(.17, .17, .05, M(0x9b9b9b, { m: .5, r: .3 }), 18); rim.rotation.z = Math.PI / 2; rim.position.set(-hl - .01, .3, z); g.add(rim); const gw = sprite(c, glowTex(c, '255,246,210'), 1.6, 0); gw.position.set(-hl - .25, .3, z); g.add(gw); glows.push(gw); }
    const bump = at(box(.25, .3, 2.4, dark), -hl - .1, -.55, 0); g.add(bump);
  } else { g.add(at(box(.3, 2.3, 1.5, M(0x333333, { r: .9 })), -hl - .15, 1.0, 0)); }
  g.add(at(box(.3, 2.3, 1.5, M(0x333333, { r: .9 })), hl + .15, 1.0, 0));
  return { g, winM, wins, doors, headM, glows, destM };
}
/* ================= 역 (대합실·승강장·풍경) — 방 1과 방 2(창밖)가 함께 씀 ================= */
const FZ = -0.6, BZ = 6.6, WX = -10.8, EX = 4.4, OX = 10.8, WH = 3.9, RZ = 3.0, RY = 5.6, GX = -2.0;
const T1Z = -8.1, T2Z = -11.6, PE = -6.4, CAR1X = -7.0;
const CRK0 = -58, CRK1 = -44, TUN0 = -72, TUN1 = -96;
/* 벽 한 줄(구멍 뚫기) — axis 'x': z=fixed 에서 x 방향 */
function wallRun(c, P, axis, fixed, a0, a1, H, th, mat, ops, frameM, glassM) {
  const { THREE, box } = c; let cur = a0;
  const put = (s0, s1, y0, y1, m = mat, t = th) => { if (s1 - s0 < .01 || y1 - y0 < .01) return; const L = s1 - s0, mid = (s0 + s1) / 2; const b = axis === 'x' ? box(L, y1 - y0, t, m) : box(t, y1 - y0, L, m); b.position.set(axis === 'x' ? mid : fixed, (y0 + y1) / 2, axis === 'x' ? fixed : mid); P.add(b); return b; };
  for (const [s0, s1, y0, y1, kind] of ops.slice().sort((p, q) => p[0] - q[0])) {
    put(cur, s0, 0, H); put(s0, s1, 0, y0); put(s0, s1, y1, H); cur = s1;
    if (frameM) { const f = .09, t2 = th + .08; put(s0 - f, s0, y0, y1, frameM, t2); put(s1, s1 + f, y0, y1, frameM, t2); put(s0 - f, s1 + f, y1, y1 + f, frameM, t2); if (kind !== 'door' && kind !== 'gate') { put(s0 - f - .04, s1 + f + .04, y0 - f, y0, frameM, t2 + .1); put((s0 + s1) / 2 - .03, (s0 + s1) / 2 + .03, y0, y1, frameM, th + .03); const ty = y0 + (y1 - y0) * .64; put(s0, s1, ty - .03, ty + .03, frameM, th + .03);
        const gp = new THREE.Mesh(new THREE.PlaneGeometry(s1 - s0, y1 - y0), glassM); gp.position.set(axis === 'x' ? (s0 + s1) / 2 : fixed, (y0 + y1) / 2, axis === 'x' ? fixed : (s0 + s1) / 2); if (axis !== 'x') gp.rotation.y = Math.PI / 2; P.add(gp); } }
  }
  put(cur, a1, 0, H);
}
function slateTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#3d4552'; g.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) for (let k = 0; k < 9; k++) { const x = k * 32 - (r % 2) * 16, y = r * 32; g.fillStyle = `rgb(${shade([70, 79, 94], (rr() - .5) * 26)})`; g.fillRect(x + 1, y + 1, 30, 30); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, y + 29, 32, 3); } }, rep); }
function bench(c, len, m, legM) { const { THREE, box, at } = c; const g = new THREE.Group(); for (let i = 0; i < 3; i++) g.add(at(box(len, .05, .13, m), 0, .45, -.16 + i * .16)); for (let i = 0; i < 2; i++) { const b = at(box(len, .11, .04, m), 0, .65 + i * .17, -.27); b.rotation.x = .12; g.add(b); } for (const x of [-len / 2 + .15, len / 2 - .15]) { g.add(at(box(.05, .45, .5, legM), x, .225, 0)); g.add(at(box(.05, .45, .05, legM), x, .67, -.28)); } return g; }
function lampPendant(c, P, x, y, z, ints = 7) { const { THREE, M, cyl, sph, at } = c; P.add(rod(c, [x, WH, z], [x, y + .25, z], .012, M(0x222222))); const sh = new THREE.Mesh(new THREE.ConeGeometry(.32, .26, 20, 1, true), M(0x2e5e48, { r: .5, side: THREE.DoubleSide })); sh.position.set(x, y + .14, z); P.add(sh); P.add(at(sph(.09, M(0xfff3d0, { e: 0xffe2a0, ei: 1.6 }), 10), x, y + .05, z)); const L = new THREE.PointLight(0xffc98a, ints, 12, 1.3); L.position.set(x, y - .05, z); P.add(L); return L; }
function buildStation(c, P, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; SEED = 11; const R = {};
  const glassM = new THREE.MeshStandardMaterial({ color: 0xbfd8e6, roughness: .08, metalness: .1, transparent: true, opacity: o.inside ? .13 : .35, side: THREE.DoubleSide, emissive: o.inside ? 0x000000 : 0xffc070, emissiveIntensity: o.inside ? 0 : .55 });
  const boardM = M(0xffffff, { r: .8, map: plankTex(c, [7, 1], [236, 226, 200], { vert: true, n: 12, noJoint: true }) });
  const greenM = M(0x2e6b4f, { r: .55 }), whiteM = M(0xf4f1e8, { r: .6 }), steelG = M(0x3e6b55, { r: .5, m: .2 });
  /* 땅 */
  const stoneT = c.ctex(256, 128, (g, w, h) => { g.fillStyle = '#8f877a'; g.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { g.fillStyle = `rgb(${shade([150, 142, 128], (rr() - .5) * 40)})`; g.fillRect(k * 44 - (r % 2) * 22 + 2, r * 32 + 2, 40, 28); } }, [40, 1]);
  const grassT = noiseTex(c, [60, 14], [126, 122, 62], 26, 4000, 3);
  const sideMats = [M(0x7a7058, { r: 1 }), M(0x7a7058, { r: 1 }), M(0xffffff, { r: 1, map: grassT }), M(0x5a5040), M(0x7a7058), M(0xffffff, { r: 1, map: stoneT })];
  for (const [x0, x1] of [[-260, CRK0], [CRK1, 200]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 1.32, 66.4), sideMats); b.position.set((x0 + x1) / 2, -.66 - .01, 26.8); P.add(b); }
  const padT = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#c9a443'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { g.fillStyle = `rgba(${shade([150, 118, 40], (rr() - .5) * 30)},.55)`; g.fillRect(0, y, w, 3); } for (let i = 0; i < 1200; i++) { g.fillStyle = 'rgba(230,200,90,.5)'; g.fillRect(rr() * w, rr() * h, 2, 4); } g.fillStyle = 'rgba(110,90,40,.7)'; g.fillRect(0, 0, w, 4); g.fillRect(0, 0, 4, h); }, [40, 14]);
  for (const [x0, x1] of [[-260, CRK0], [CRK1, 200]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 120), M(0xffffff, { r: 1, map: padT })); f.rotation.x = -Math.PI / 2; f.position.set((x0 + x1) / 2, -1.34, -66.4); P.add(f); const gb = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 8), M(0xffffff, { r: 1, map: grassT })); gb.rotation.x = -Math.PI / 2; gb.position.set((x0 + x1) / 2, -1.335, -10.4); P.add(gb); }
  /* 개울 */
  const water = new THREE.Mesh(new THREE.PlaneGeometry(CRK1 - CRK0, 190), M(0x6f8fb3, { r: .15, m: .3, e: 0x553322, ei: .25 })); water.rotation.x = -Math.PI / 2; water.position.set((CRK0 + CRK1) / 2, -3.0, -30); P.add(water);
  for (const x of [CRK0, CRK1]) { const bk = box(1.2, 2.6, 190, M(0x6b5a44, { r: 1 })); bk.position.set(x + (x === CRK0 ? .6 : -.6), -1.9, -30); P.add(bk); }
  /* 승강장 */
  const platT = noiseTex(c, [12, 2], [184, 176, 162], 14, 3200, 3);
  const plat = new THREE.Mesh(new THREE.BoxGeometry(40, .06, 5.8), [M(0x9a9488), M(0x9a9488), M(0xffffff, { r: .9, map: platT }), M(0x777), M(0x9a9488), M(0x9a9488)]); plat.position.set(-2, -.02, (PE + FZ) / 2); P.add(plat);
  const tacT = c.ctex(64, 64, (g, w, h) => { g.fillStyle = '#f2c62c'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9a91c'; for (let y = 8; y < h; y += 16) for (let x = 8; x < w; x += 16) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } }, [80, 1]);
  const tac = new THREE.Mesh(new THREE.PlaneGeometry(40, .32), M(0xffffff, { r: .7, map: tacT })); tac.rotation.x = -Math.PI / 2; tac.position.set(-2, .015, -5.75); P.add(tac);
  P.add(at(box(40, .03, .1, whiteM), -2, .01, PE + .06));
  /* 선로 */
  const tr1 = railTrack(c, 460); tr1.position.set(-50, 0, T1Z); P.add(tr1);
  const tr2 = railTrack(c, 70); tr2.position.set(61, 0, T2Z); P.add(tr2);
  const sw = railTrack(c, 8.8); sw.position.set(22, 0, (T1Z + T2Z) / 2); sw.rotation.y = Math.atan2(T1Z - T2Z, 8); P.add(sw);
  /* 캐노피 */
  for (const x of [-9.5, -5.5, 1.5, 5.5, 9.5]) { P.add(at(cyl(.09, .11, 3.35, steelG, 10), x, 1.68, -4.7)); P.add(at(box(.12, .12, 4.3, steelG), x, 3.28, -2.7)); }
  const canT = plankTex(c, [10, 2], [214, 206, 190], { n: 8, noJoint: true });
  const can = box(26, .1, 5.0, M(0xffffff, { r: .8, map: canT })); can.position.set(-1, 3.4, -2.95); can.rotation.x = -.074; P.add(can);
  const canTop = box(26.1, .04, 5.05, M(0x8c3b2e, { r: .6 })); canTop.position.set(-1, 3.47, -2.95); canTop.rotation.x = -.074; P.add(canTop);
  P.add(at(box(26.1, .32, .08, M(0x8c3b2e, { r: .6 })), -1, 3.12, -5.42));
  for (const x of [-8, -4, 0, 4, 8]) { P.add(at(box(1.3, .05, .1, M(0xffffff, { e: 0xfff1d6, ei: 1.3 })), x, 3.2, -3.0)); }
  if (o.lights) for (const x of [-6, 1, 7.5]) { const L = new THREE.PointLight(0xfff0d0, 4.5, 11, 1.3); L.position.set(x, 3.0, -3.0); P.add(L); }
  /* 역 건물 벽 */
  const opsF = [[-10.2, -8.6, .9, 2.7], [-7.8, -6.2, .9, 2.7], [-5.4, -3.8, .9, 2.7], [GX - .7, GX + .7, 0, 2.6, 'gate'], [-.6, 1.0, .9, 2.7], [1.8, 3.4, .9, 2.7], [5.6, 7.6, .9, 2.7], [8.8, 9.8, 0, 2.2, 'door']];
  wallRun(c, P, 'x', FZ, WX, OX, WH, .2, boardM, opsF, greenM, glassM);
  wallRun(c, P, 'z', WX, FZ, BZ, WH, .2, boardM, [[.2, 1.6, .9, 2.7], [4.4, 5.8, .9, 2.7]], greenM, glassM);
  wallRun(c, P, 'x', BZ, WX, OX, WH, .2, boardM, [[-7.0, -6.0, 0, 2.15, 'door'], [-1.0, .8, .9, 2.7], [6.2, 8.2, .9, 2.7]], greenM, glassM);
  wallRun(c, P, 'z', OX, FZ, BZ, WH, .2, boardM, [[2.0, 4.0, .9, 2.7]], greenM, glassM);
  for (const [x0, x1] of [[WX, GX - .7], [GX + .7, OX]]) P.add(at(box(x1 - x0, .25, .26, greenM), (x0 + x1) / 2, .12, FZ - .02));
  /* 지붕 */
  const slM = M(0xffffff, { r: .75, map: slateTex(c, [12, 3]) }); const ang = Math.atan((RY - WH) / (RZ - FZ)), len = 4.1 / Math.cos(ang);
  for (const [zc, s] of [[(FZ - .5 + RZ) / 2, -1], [(RZ + BZ + .5) / 2, 1]]) { const rf = box(22.4, .14, len, slM); rf.position.set(0, (WH - .5 * Math.tan(ang) + RY) / 2 + .05, zc); rf.rotation.x = s * ang; P.add(rf); }
  P.add(at(box(22.5, .14, .34, M(0x2b3038, { r: .6 })), 0, RY + .1, RZ));
  const gab = new THREE.Shape(); gab.moveTo(FZ - .1, WH); gab.lineTo(RZ, RY); gab.lineTo(BZ + .1, WH); gab.lineTo(FZ - .1, WH);
  for (const x of [WX - .1, OX + .1]) { const gm = new THREE.Mesh(new THREE.ShapeGeometry(gab), M(0xffffff, { r: .8, map: plankTex(c, [3, 1], [236, 226, 200], { vert: true, n: 10, noJoint: true }), side: THREE.DoubleSide })); gm.rotation.y = -Math.PI / 2; gm.position.x = x; P.add(gm); }
  /* 역 이름 간판(건물 앞) */
  const nm = screen(c, 2.6, .62, 512, 122, (g, w, h) => { g.fillStyle = '#f7f1e1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2e6b4f'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); TXT(g, '단 풍 역', w / 2, h / 2 + 4, 76, '#2b2b2b'); });
  nm.position.set(GX, 3.05, FZ - .13); nm.rotation.y = Math.PI; P.add(nm);
  /* 화분·코스모스 */
  for (const x of [-8.2, -4.6, 2.2]) { P.add(at(box(1.1, .35, .4, M(0x8d6e63, { r: .9 })), x, .17, FZ - .35)); const cp = cosmosPatch(c, 10, 1.0, .3); cp.position.set(x, .3, FZ - .35); P.add(cp); }
  /* 끝 울타리 */
  for (const x of [-10.75, 10.75]) { for (let z = -6.0; z <= -1.0; z += 1.25) P.add(at(box(.07, 1.0, .07, whiteM), x, .5, z)); for (const y of [.45, .9]) P.add(at(box(.05, .06, 5.0, whiteM), x, y, -3.5)); }
  /* 역명판 */
  const sg = new THREE.Group(); sg.position.set(-7.5, 0, -4.9); P.add(sg); R.sign = sg;
  for (const x of [-.95, .95]) sg.add(at(cyl(.045, .045, 2.6, steelG, 8), x, 1.3, 0));
  const stT = c.ctex(512, 200, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2e6b4f'; g.fillRect(0, 0, w, 16); TXT(g, '단풍', w / 2, 72, 84, '#222'); g.font = '22px Jua, sans-serif'; g.fillStyle = '#666'; g.textAlign = 'center'; g.fillText('Danpung', w / 2, 120); g.fillStyle = '#2e6b4f'; g.fillRect(0, 140, w, 60); g.fillStyle = '#fff'; g.font = '34px Jua, sans-serif'; g.textAlign = 'left'; g.fillText('◀ 풍선', 16, 172); g.textAlign = 'right'; g.fillText('화단 ▶', w - 16, 172); });
  for (const s of [0, Math.PI]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.0, .78), new THREE.MeshBasicMaterial({ map: stT })); p.position.set(0, 2.2, s ? -.03 : .03); p.rotation.y = s; sg.add(p); }
  sg.add(at(box(2.06, .84, .05, M(0x9e9e9e, { r: .5 })), 0, 2.2, 0));
  /* 신호기 */
  const sigG = new THREE.Group(); sigG.position.set(10.25, 0, -6.1); P.add(sigG);
  sigG.add(at(cyl(.07, .09, 3.3, M(0x555555, { r: .5, m: .3 }), 8), 0, 1.65, 0)); sigG.add(at(box(.42, .9, .28, M(0x151515, { r: .6 })), 0, 3.45, 0));
  R.redM = M(0x661111, { r: .3, e: 0xff2a1a, ei: 1.8 }); R.grnM = M(0x0f3a1e, { r: .3, e: 0x2bff7a, ei: 0 });
  for (const [y, m] of [[3.68, R.redM], [3.22, R.grnM]]) for (const s of [-1, 1]) { const l = sph(.12, m, 14); l.position.set(0, y, s * .15); sigG.add(l); const hood = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .1, 14, 1, true, 0, Math.PI), M(0x151515, { side: THREE.DoubleSide })); hood.rotation.x = Math.PI / 2; hood.position.set(0, y + .02, s * .2); sigG.add(hood); }
  R.redG = sprite(c, glowTex(c, '255,70,50'), 1.1, .9); R.redG.position.set(0, 3.68, .3); sigG.add(R.redG); R.grnG = sprite(c, glowTex(c, '80,255,140'), 1.1, 0); R.grnG.position.set(0, 3.22, .3); sigG.add(R.grnG);
  /* 전신주·전깃줄 */
  const poles = []; for (let x = -40; x <= 70; x += 14) { if (x > CRK0 - 2 && x < CRK1 + 2) continue; const p = utilityPole(c, 7); p.position.set(x, -1.32, -13.2); P.add(p); poles.push(x); }
  for (let i = 0; i + 1 < poles.length; i++) for (const k of [-.55, 0, .55]) P.add(rod(c, [poles[i], 7 - 1.32 - .36, -13.2 + k], [poles[i + 1], 7 - 1.32 - .36, -13.2 + k], .012, M(0x222222), 4));
  /* 나무들 */
  const RED = [0xd84315, 0xc62828, 0xe65100, 0xb71c1c], YEL = [0xf2c12e, 0xe8a317, 0xffd54f], MIX = [0xef6c00, 0xf9a825, 0xd84315];
  SEED = 21; for (let i = 0; i < 46; i++) { const x = -64 + i * 3.4 + rr() * 2; if (x > CRK0 - 3 && x < CRK1 + 3) continue; if (x > 30 && x < 76) continue; const z = -16 - rr() * 9; const t = autumnTree(c, [RED, YEL, MIX][i % 3], 4 + rr() * 3, 1.6 + rr() * .8); t.position.set(x, -1.32, z); P.add(t); }
  for (const [x, z, k, h] of [[-4, 12, 2, 5.5], [8, 14, 0, 5], [-15, 10, 1, 6], [15, 9, 1, 4.5], [-24, 6, 0, 5], [24, 5, 2, 5.5], [-9, 18, 1, 6.5], [3, 20, 0, 6]]) { const t = autumnTree(c, [RED, YEL, MIX][k], h, 2.0); t.position.set(x, 0, z); P.add(t); }
  /* 감나무(뒤뜰) */
  const ps = autumnTree(c, [0x6d8a2a, 0x8a9a30, 0xa07a20], 5, 2.2); ps.position.set(-1.5, 0, 10.5); P.add(ps); for (let i = 0; i < 18; i++) { const a = rr() * 6.28, d = rr() * 1.9; P.add(at(sph(.13, M(0xff7a1a, { r: .5 }), 8), -1.5 + Math.cos(a) * d, 3.0 + rr() * 2.2, 10.5 + Math.sin(a) * d)); }
  /* 급수탑·차고 */
  const wt = new THREE.Group(); wt.position.set(38, -1.32, -17); P.add(wt); const rust = M(0x8a4b32, { r: .7 });
  for (const [x, z] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) wt.add(rod(c, [x, 0, z], [x * .8, 6, z * .8], .1, M(0x5a4a40), 6)); wt.add(at(cyl(2.2, 2.2, 3, rust, 20), 0, 7.5, 0)); wt.add(at(new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.2, 20), M(0x4a4f57, { r: .6 })), 0, 9.6, 0));
  const shed = new THREE.Group(); shed.position.set(60, 0, T2Z); P.add(shed); const shM = M(0x6e7a66, { r: .7, side: THREE.DoubleSide });
  for (const x of [-12, -4, 4, 12]) for (const z of [-2.6, 2.6]) shed.add(at(box(.25, 5.2, .25, M(0x4e4e4e)), x, 1.3, z));
  for (const s of [-1, 1]) { const r2 = box(25, .1, 3.2, shM); r2.position.set(0, 4.4, s * 1.45); r2.rotation.x = s * .45; shed.add(r2); }
  for (const s of [-1, 1]) shed.add(at(box(25, 3.2, .1, M(0x7d8a74, { r: .8 })), 0, 2.5, s * 2.7));
  /* 철교 */
  const br = new THREE.Group(); br.position.set((CRK0 + CRK1) / 2, -1.3, T1Z); P.add(br); const bM = M(0x46604f, { r: .5, m: .3 }); const BL = CRK1 - CRK0 + 1.4;
  br.add(at(box(BL, .4, 3.4, M(0x50504f)), 0, -.25, 0));
  for (const s of [-1, 1]) { br.add(at(box(BL, .22, .22, bM), 0, .1, s * 2.1)); br.add(at(box(BL - 2, .22, .22, bM), 0, 4.6, s * 2.1)); for (let i = 0; i <= 6; i++) { const x = -BL / 2 + 1 + i * (BL - 2) / 6; br.add(at(box(.18, 4.5, .18, bM), x, 2.35, s * 2.1)); if (i < 6) br.add(rod(c, [x, .1, s * 2.1], [x + (BL - 2) / 6, 4.6, s * 2.1], .07, bM, 5)); } }
  for (let i = 0; i <= 6; i++) br.add(at(box(.15, .15, 4.3, bM), -BL / 2 + 1 + i * (BL - 2) / 6, 4.6, 0));
  for (const x of [-BL / 2 + 2, 0, BL / 2 - 2]) br.add(at(box(1.2, 2.2, 3.0, M(0x8a8478, { r: 1 })), x, -1.6, 0));
  /* 터널 언덕 */
  const hill = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2), M(0xffffff, { r: 1, map: noiseTex(c, [6, 3], [120, 86, 50], 40, 3000, 6) })); hill.scale.set(26, 14, 30); hill.position.set((TUN0 + TUN1) / 2, -1.4, T1Z); P.add(hill);
  for (let i = 0; i < 40; i++) { const a = rr() * Math.PI * 2, d = rr() * .85; const hx = (TUN0 + TUN1) / 2 + Math.cos(a) * d * 26, hz = T1Z + Math.sin(a) * d * 30; const hy = -1.4 + 14 * Math.sqrt(Math.max(0, 1 - d * d)); if (Math.abs(hz - T1Z) < 3 && hx > TUN0 - 2) continue; const t = autumnTree(c, [RED, YEL, MIX][i % 3], 3.5, 1.5); t.position.set(hx, hy - .4, hz); P.add(t); }
  for (const [x, ry] of [[TUN0, 0], [TUN1, Math.PI]]) { const pg = new THREE.Group(); pg.position.set(x, -1.3, T1Z); pg.rotation.y = ry; P.add(pg); const sh2 = new THREE.Shape(); sh2.moveTo(-4.5, 0); sh2.lineTo(4.5, 0); sh2.lineTo(4.5, 7.5); sh2.lineTo(-4.5, 7.5); sh2.lineTo(-4.5, 0); const hp = new THREE.Path(); hp.moveTo(-2.4, 0); hp.lineTo(2.4, 0); hp.lineTo(2.4, 3.6); hp.absarc(0, 3.6, 2.4, 0, Math.PI, false); hp.lineTo(-2.4, 0); sh2.holes.push(hp); const fm = new THREE.Mesh(new THREE.ShapeGeometry(sh2), M(0xffffff, { r: 1, map: stoneT, side: THREE.DoubleSide })); fm.rotation.y = Math.PI / 2; fm.position.x = .02; pg.add(fm); }
  /* 터널 속 */
  const tl = TUN0 - TUN1; const tube = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.8, tl, 24, 1, true), M(0x1e1a16, { r: 1, side: THREE.BackSide, map: noiseTex(c, [8, 2], [52, 46, 40], 20, 1500, 4) })); tube.rotation.z = Math.PI / 2; tube.position.set((TUN0 + TUN1) / 2, 1.2, T1Z); P.add(tube); R.tube = tube;
  R.tunLamps = []; for (let x = TUN0 - 2; x > TUN1; x -= 4) for (const s of [-1, 1]) { const lp = at(sph(.08, M(0xffe0a0, { e: 0xffc060, ei: 2 }), 8), x, 1.6, T1Z + s * 2.35); P.add(lp); const gl = sprite(c, glowTex(c, '255,200,110'), .9, .8); gl.position.copy(lp.position); P.add(gl); }
  R.glassM = glassM;
  return R;
}
/* ---------- 그림(SVG) ---------- */
const SV = (vb, w, inner, bg = '#f6ead2') => `<svg viewBox="0 0 ${vb}" width="100%" style="max-width:${w}px;background:${bg};border-radius:12px">${inner}</svg>`;
function cubeSVG(x, y, s) { const d = s * .45; let g = `<g transform="translate(${x},${y})"><polygon points="0,${d} ${d},0 ${s + d},0 ${s},${d}" fill="#ffe082" stroke="#b28704"/><polygon points="${s},${d} ${s + d},0 ${s + d},${s} ${s},${s + d}" fill="#ffca28" stroke="#b28704"/><rect x="0" y="${d}" width="${s}" height="${s}" fill="#fff3c4" stroke="#b28704"/>`; for (let i = 1; i < 10; i++) g += `<line x1="${i * s / 10}" y1="${d}" x2="${i * s / 10}" y2="${s + d}" stroke="#d4b24c" stroke-width=".6"/><line x1="0" y1="${d + i * s / 10}" x2="${s}" y2="${d + i * s / 10}" stroke="#d4b24c" stroke-width=".6"/>`; return g + '</g>'; }
const blocksSVG = () => { let s = ''; const lab = ['천 모형', '백 모형', '십 모형', '일 모형']; for (let i = 0; i < 4; i++) s += `<rect x="${8 + i * 113}" y="8" width="105" height="150" rx="10" fill="#fffdf6" stroke="#c9b48a" stroke-width="2"/><text x="${60 + i * 113}" y="152" font-size="15" text-anchor="middle" fill="#5d4037">${lab[i]}</text>`;
  s += cubeSVG(20, 40, 36) + cubeSVG(62, 70, 36);
  s += `<text x="173" y="90" font-size="14" text-anchor="middle" fill="#a1887f">(하나도 없어요)</text>`;
  for (let k = 0; k < 4; k++) { s += `<rect x="${246 + k * 16}" y="30" width="10" height="100" fill="#81d4fa" stroke="#0277bd"/>`; for (let j = 1; j < 10; j++) s += `<line x1="${246 + k * 16}" y1="${30 + j * 10}" x2="${256 + k * 16}" y2="${30 + j * 10}" stroke="#0277bd" stroke-width=".7"/>`; }
  for (let k = 0; k < 7; k++) s += `<rect x="${360 + (k % 3) * 18}" y="${48 + Math.floor(k / 3) * 22}" width="13" height="13" fill="#ef9a9a" stroke="#c62828"/>`;
  return SV('0 0 460 166', 460, s); };
const ttSVG = () => SV('0 0 460 190', 460, `<rect x="0" y="0" width="460" height="190" rx="12" fill="#2f4f3f"/><text x="230" y="30" font-size="20" text-anchor="middle" fill="#fff59d">열차 시간표 (단풍역 → 자두 마을)</text>
<g font-size="17" fill="#ffffff"><text x="40" y="66">기차</text><text x="190" y="66">떠나는 때</text><text x="340" y="66">열차 번호</text></g><line x1="20" y1="76" x2="440" y2="76" stroke="#9ccc65"/>
<g font-size="18" fill="#e8f5e9"><text x="40" y="104">첫차</text><text x="190" y="104">아침</text><text x="340" y="104">1015</text><text x="40" y="136">낮 기차</text><text x="190" y="136">낮</text><text x="340" y="136">1320</text></g>
<g font-size="18" fill="#ffcc80"><text x="40" y="168">막차</text><text x="190" y="168">해 질 녘</text><text x="340" y="168">아래 그림 ⬇</text></g>`);
const IT = {
  spoon: '<svg viewBox="0 0 60 60" width="54"><ellipse cx="30" cy="16" rx="11" ry="14" fill="#cfd8dc" stroke="#607d8b" stroke-width="2"/><rect x="27" y="28" width="6" height="28" rx="3" fill="#b0bec5" stroke="#607d8b" stroke-width="2"/></svg>',
  wspoon: '<svg viewBox="0 0 60 60" width="54"><ellipse cx="30" cy="16" rx="11" ry="14" fill="#d7a86e" stroke="#8d5a2b" stroke-width="2"/><rect x="27" y="28" width="6" height="28" rx="3" fill="#c48a4e" stroke="#8d5a2b" stroke-width="2"/></svg>',
  nail: '<svg viewBox="0 0 60 60" width="54"><rect x="18" y="8" width="24" height="6" rx="2" fill="#90a4ae" stroke="#455a64" stroke-width="2"/><path d="M27 14 L33 14 L31 50 L30 56 L29 50 Z" fill="#b0bec5" stroke="#455a64" stroke-width="2"/></svg>',
  mitten: '<svg viewBox="0 0 60 60" width="54"><path d="M18 52 L18 22 Q18 8 30 8 Q42 8 42 22 L42 52 Z" fill="#e53935" stroke="#8e0000" stroke-width="2"/><path d="M18 30 Q8 28 10 20 Q14 14 20 22" fill="#e53935" stroke="#8e0000" stroke-width="2"/><rect x="16" y="44" width="28" height="10" fill="#fff" stroke="#8e0000" stroke-width="2"/></svg>',
  can: '<svg viewBox="0 0 60 60" width="54"><rect x="16" y="10" width="28" height="42" rx="4" fill="#cfd8dc" stroke="#546e7a" stroke-width="2"/><rect x="16" y="22" width="28" height="16" fill="#ff8f00"/><ellipse cx="30" cy="10" rx="14" ry="4" fill="#eceff1" stroke="#546e7a" stroke-width="2"/></svg>',
  ball: '<svg viewBox="0 0 60 60" width="54"><circle cx="30" cy="30" r="20" fill="#ff7043" stroke="#bf360c" stroke-width="2"/><path d="M10 30 Q30 18 50 30 M30 10 Q20 30 30 50" stroke="#bf360c" stroke-width="2" fill="none"/></svg>',
  clip: '<svg viewBox="0 0 60 60" width="54"><path d="M24 50 L24 14 Q24 6 32 6 Q40 6 40 14 L40 44 Q40 52 32 52 Q28 52 28 46 L28 18" fill="none" stroke="#78909c" stroke-width="4" stroke-linecap="round"/></svg>',
  bear: '<svg viewBox="0 0 60 60" width="54"><circle cx="17" cy="16" r="8" fill="#a1887f" stroke="#5d4037" stroke-width="2"/><circle cx="43" cy="16" r="8" fill="#a1887f" stroke="#5d4037" stroke-width="2"/><circle cx="30" cy="32" r="20" fill="#a1887f" stroke="#5d4037" stroke-width="2"/><circle cx="23" cy="28" r="2.5"/><circle cx="37" cy="28" r="2.5"/><ellipse cx="30" cy="38" rx="7" ry="5" fill="#d7ccc8"/></svg>',
};
const calSVG = () => { let s = `<rect x="0" y="0" width="300" height="250" rx="10" fill="#fff"/><rect x="0" y="0" width="300" height="40" rx="10" fill="#e57373"/><text x="150" y="28" font-size="22" text-anchor="middle" fill="#fff">10월</text>`; const D = ['일', '월', '화', '수', '목', '금', '토']; D.forEach((d, i) => s += `<text x="${24 + i * 42}" y="62" font-size="14" text-anchor="middle" fill="${i === 0 ? '#e53935' : '#555'}">${d}</text>`); for (let d = 1; d <= 31; d++) { const k = d + 3, x = 24 + (k % 7) * 42, y = 90 + Math.floor(k / 7) * 32; s += `<text x="${x}" y="${y}" font-size="15" text-anchor="middle" fill="${k % 7 === 0 ? '#e53935' : '#333'}">${d}</text>`; if (d === 23) s += `<circle cx="${x}" cy="${y - 5}" r="14" fill="none" stroke="#e53935" stroke-width="3"/><g transform="translate(${x + 4},${y - 34})"><rect x="0" y="8" width="16" height="9" fill="#f8bbd0" stroke="#ad1457"/><rect x="7" y="2" width="2" height="6" fill="#ffca28"/></g>`; } return SV('0 0 300 250', 300, s, '#fff'); };
const signSVG = () => SV('0 0 420 150', 420, `<rect x="10" y="10" width="400" height="130" rx="8" fill="#fff" stroke="#9e9e9e" stroke-width="3"/><rect x="10" y="10" width="400" height="10" fill="#2e6b4f"/><text x="210" y="74" font-size="50" text-anchor="middle" fill="#222">단풍</text><rect x="10" y="98" width="400" height="42" fill="#2e6b4f"/><text x="24" y="127" font-size="22" fill="#fff">◀ 다음 역: 풍선</text><text x="396" y="127" font-size="22" text-anchor="end" fill="#fff">이전 역: 화단 ▶</text>`, '#dfe8e3');
/* ================= 방 1: 단풍역 대합실·승강장 ================= */
const PATH = [[90, T2Z], [26, T2Z], [18, T1Z], [-90, T1Z]];
const PSEG = []; { let acc = 0; for (let i = 0; i + 1 < PATH.length; i++) { const [x0, z0] = PATH[i], [x1, z1] = PATH[i + 1], L = Math.hypot(x1 - x0, z1 - z0); PSEG.push([acc, L, x0, z0, x1, z1]); acc += L; } }
const pathAt = s => { for (const [a, L, x0, z0, x1, z1] of PSEG) if (s <= a + L) { const u = Math.max(0, (s - a) / L); return [x0 + (x1 - x0) * u, z0 + (z1 - z0) * u]; } const q = PSEG[PSEG.length - 1]; return [q[4], q[5]]; };
const SF0 = 90 - 34, SF1 = PSEG[2][0] + (18 - (CAR1X - CAR_L / 2));
function placeCar(car, sc) { const a = pathAt(sc + 5.6), b = pathAt(sc - 5.6); car.position.set((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2); car.rotation.y = Math.atan2(a[1] - b[1], -(a[0] - b[0])); }
const room1 = {
  id: 'station', name: '단풍역',
  bounds: { hw: 10.5, hd: 6.6 },
  start: { x: -6.5, z: 5.6, yaw: -0.63 },
  bg: 0x2a2438, exposure: 1.15,
  models: [],
  decoys: ['vend'],
  sparkY: { gate: 1.9, grandpa: 1.75, hat: .55, notebook: .9, timetable: 2.0, ticket: 1.9, lost: 2.3, calendar: 2.45, sign: 3.0, sbox: 1.8, lever: 1.7, train: 2.4 },
  intro: '화장실에서 나와 보니 대합실에 아무도 없어요! 선생님도 친구들도 사라졌어요. 개찰구에 쪽지가 붙어 있어요.',
  hints: [
    '개찰구에 붙은 쪽지를 먼저 읽어요. 기차표는 발권기에서, 신호 상자 열쇠는 유실물 보관함에서 찾을 수 있어요.',
    '발권기에는 막차 열차 번호를 눌러요. 시간표의 수 모형 그림(천·백·십·일 모형)을 네 자리 수로 써요. 유실물 보관함에서는 ‘쇠로 만든 물건’만 모두 골라요.',
    '열차 번호는 2047(천 모형 2, 백 모형 0, 십 모형 4, 일 모형 7)! 기차표를 골라 개찰구를 눌러요. 유실물은 은색 숟가락·못·깡통·클립 → 신호 상자 열쇠를 골라 신호 상자를 눌러요 → 초록불이 되면 선로 전환기 → 기차 문.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c;
    const P = new THREE.Group(); scene.add(P);
    const sky = new THREE.Mesh(new THREE.SphereGeometry(66, 40, 20), new THREE.MeshBasicMaterial({ map: skyTex(c), side: THREE.BackSide, depthWrite: false, fog: false })); sky.renderOrder = -2; scene.add(sky);
    scene.add(mountainRing(c, 60, 26, ['rgba(120,90,140,.0)', '#7c5a7e', '#8f4f45', '#5e4232'], 3));
    const sun = sprite(c, glowTex(c, '255,214,140'), 26, .95); sun.position.set(-58, 3.5, -16); scene.add(sun);
    scene.add(new THREE.HemisphereLight(0xffd9b4, 0x5a4636, .9)); scene.add(new THREE.AmbientLight(0xffe0c0, .32));
    const dl = new THREE.DirectionalLight(0xffb27a, 1.5); dl.position.set(-40, 14, -8); scene.add(dl);
    const ST = buildStation(c, P, { inside: true, lights: true });
    /* ----- 대합실 안 ----- */
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(OX - WX, BZ - FZ), M(0xffffff, { r: .75, map: plankTex(c, [5, 4], [164, 114, 70], { n: 8 }) })); floor.rotation.x = -Math.PI / 2; floor.position.set((WX + OX) / 2, .006, (FZ + BZ) / 2); P.add(floor);
    const ceilM = M(0xffffff, { r: .85, map: plankTex(c, [7, 2], [196, 148, 98], { n: 10, noJoint: true }) }); const ang = Math.atan((RY - WH) / (RZ - FZ));
    for (const [z0, z1, s] of [[FZ, RZ, -1], [RZ, BZ, 1]]) { const L2 = (z1 - z0) / Math.cos(ang); const cb = box(OX - WX, .04, L2, ceilM); cb.position.set((WX + OX) / 2, (WH + RY) / 2 - .16, (z0 + z1) / 2); cb.rotation.x = s * ang; P.add(cb); }
    const beamM = M(0x6d4426, { r: .8 });
    for (const x of [-8, -4, 0, 7.6]) { P.add(at(box(.2, .22, BZ - FZ, beamM), x, WH - .05, (FZ + BZ) / 2)); P.add(at(box(.16, RY - WH - .2, .16, beamM), x, (WH + RY) / 2 - .15, RZ)); }
    P.add(at(box(OX - WX, .2, .2, beamM), (WX + OX) / 2, RY - .3, RZ));
    const wainM = M(0xffffff, { r: .7, map: plankTex(c, [6, 1], [138, 88, 52], { vert: true, n: 14, noJoint: true }) });
    for (const [x0, x1] of [[WX, GX - .7], [GX + .7, EX]]) P.add(at(box(x1 - x0, .9, .03, wainM), (x0 + x1) / 2, .45, FZ + .115));
    P.add(at(box(.03, .9, BZ - FZ, wainM), WX + .115, .45, (FZ + BZ) / 2));
    for (const [x0, x1] of [[WX, -7.0], [-6.0, EX]]) P.add(at(box(x1 - x0, .9, .03, wainM), (x0 + x1) / 2, .45, BZ - .115));
    /* 매표소 벽(대합실 ↔ 역무실) */
    const glassI = new THREE.MeshStandardMaterial({ color: 0xcfe3ee, roughness: .05, transparent: true, opacity: .16, side: THREE.DoubleSide });
    wallRun(c, P, 'z', EX, FZ, BZ, WH, .2, M(0xffffff, { r: .9, map: noiseTex(c, [3, 1], [240, 232, 214], 8, 1200) }), [[2.9, 4.3, 1.05, 2.0]], M(0x6d4426, { r: .7 }), glassI);
    P.add(at(box(.03, .9, BZ - FZ, wainM), EX - .115, .45, (FZ + BZ) / 2));
    P.add(at(box(.45, .06, 1.7, M(0x8d5a32, { r: .6 })), EX - .25, 1.02, 3.6));
    const tkS = label(c, 1.3, .32, '매표소', '#2e6b4f', '#fff', 30); tkS.position.set(EX - .12, 2.3, 3.6); tkS.rotation.y = -Math.PI / 2; P.add(tkS);
    const tkN = label(c, 1.2, .3, '발권기를 이용해 주세요 →', '#fffde7', '#5d4037', 18); tkN.position.set(EX - .125, 1.75, 3.6); tkN.rotation.y = -Math.PI / 2; P.add(tkN);
    /* 역무실 안 (창구 너머) */
    P.add(at(box(1.0, .75, 1.8, M(0x7b5a3a, { r: .7 })), 5.6, .375, 3.6)); P.add(at(box(.3, .02, .4, M(0xfff8e1)), 5.6, .76, 3.3)); P.add(at(cyl(.1, .14, .16, M(0x222222), 12), 5.5, .83, 4.1)); P.add(at(box(.2, .1, .26, M(0x1b5e20)), 5.7, .8, 3.9));
    const lampO = new THREE.PointLight(0xffd8a0, 2.2, 6, 1.4); lampO.position.set(6.2, 2.4, 3.6); P.add(lampO);
    const hook = at(cyl(.02, .02, .2, M(0x8d6e63), 6), 6.9, 2.0, BZ - .2); hook.rotation.x = Math.PI / 2; P.add(hook); const hkL = label(c, .7, .22, '역장 모자', '#fff8e1', '#5d4037', 18); hkL.position.set(6.9, 2.35, BZ - .12); hkL.rotation.y = Math.PI; P.add(hkL);
    /* 벤치·역장 할아버지 */
    const benchM = M(0xa8743f, { r: .7 }), legM = M(0x3b3b3b, { r: .5, m: .3 });
    const bA = new THREE.Group(); bA.position.set(-5.4, 0, 2.4); bA.rotation.y = Math.PI; P.add(bA); bA.add(bench(c, 2.6, benchM, legM));
    const gp = person(c, { sit: true, sleep: true, cap: 0x1f2a44, top: 0x24324f, bot: 0x24324f, buttons: true, grey: true, beard: 0xdcdcdc, hair: 0x9e9e9e, skin: 0xf0c8a4 }); gp.g.position.set(-.5, 0, .12); bA.add(gp.g); gp.head.rotation.x = .32; gp.arms.forEach(p => { p.rotation.x = -.7; });
    const paper = screen(c, .55, .4, 128, 96, (g, w, h) => { g.fillStyle = '#f2efe6'; g.fillRect(0, 0, w, h); g.fillStyle = '#333'; g.font = '16px Jua, sans-serif'; g.fillText('단풍 신문', 8, 18); for (let i = 0; i < 6; i++) g.fillRect(8, 30 + i * 10, 50 + (i % 2) * 40, 3); g.fillStyle = '#bbb'; g.fillRect(70, 30, 50, 40); }, { side: THREE.DoubleSide }); paper.rotation.x = -Math.PI / 2 + .25; paper.position.set(-.5, .62, .25); bA.add(paper);
    col(-6.3, 2.4, .5); col(-4.5, 2.4, .5);
    obj('grandpa', bA, [-5.4, 1.2], '역장 할아버지', 1.9);
    const hatG = new THREE.Group(); hatG.position.set(-6.65, 0, 2.75); P.add(hatG); const ph = partyHat(c, '#ec407a'); ph.rotation.z = 1.3; ph.position.set(0, .1, 0); hatG.add(ph); hatG.add(at(box(.3, .01, .3, M(0xffffff, { t: true, op: 0 })), 0, .05, 0));
    obj('hat', hatG, [-6.7, 1.35], '의자 밑 고깔모자', 1.6);
    const bB = new THREE.Group(); bB.position.set(.6, 0, 2.4); bB.rotation.y = Math.PI; P.add(bB); bB.add(bench(c, 2.6, benchM, legM)); col(-.3, 2.4, .5); col(1.5, 2.4, .5);
    const nb = new THREE.Group(); nb.position.set(1.3, .48, 2.35); P.add(nb); nb.add(at(box(.34, .03, .25, M(0x42a5f5, { r: .6 })), 0, 0, 0)); const nbL = screen(c, .3, .2, 96, 64, (g, w, h) => { g.fillStyle = '#e3f2fd'; g.fillRect(0, 0, w, h); TXT(g, '받아쓰기', w / 2, 22, 18, '#0d47a1'); TXT(g, '하늘', w / 2, 46, 18, '#333'); }); nbL.rotation.x = -Math.PI / 2; nbL.position.y = .017; nb.add(nbL);
    obj('notebook', nb, [1.3, 1.3], '받아쓰기 공책', 1.6);
    /* 난로 */
    const stv = new THREE.Group(); stv.position.set(-2.4, 0, 4.4); P.add(stv); const iron = M(0x262626, { r: .45, m: .5 });
    stv.add(at(cyl(.42, .42, .85, iron, 20), 0, .58, 0)); stv.add(at(cyl(.47, .47, .05, iron, 20), 0, 1.03, 0)); for (let i = 0; i < 3; i++) { const a = i * 2.1; stv.add(at(box(.05, .16, .05, iron), Math.cos(a) * .3, .08, Math.sin(a) * .3)); }
    const fire = at(cyl(.14, .14, .02, M(0xff7a20, { e: 0xff5a10, ei: 2 }), 16), 0, .5, -.42); fire.rotation.x = Math.PI / 2; stv.add(fire);
    stv.add(rod(c, [0, 1.05, 0], [0, 4.6, 0], .08, iron, 10)); stv.add(at(sph(.17, M(0xb0bec5, { r: .3, m: .6 }), 14), .15, 1.2, 0));
    const fireL = new THREE.PointLight(0xff7a30, 2.4, 5, 1.4); fireL.position.set(-2.4, .6, 3.8); P.add(fireL); col(-2.4, 4.4, .55);
    lampPendant(c, P, -7.2, 3.1, 2.4, 6.5); lampPendant(c, P, -2.0, 3.1, 2.0, 6.5); lampPendant(c, P, 1.8, 3.1, 4.4, 6);
    /* 벽시계·안전 포스터 */
    const clk = screen(c, .7, .7, 128, 128, (g, w, h) => { g.fillStyle = '#fffdf2'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#4e342e'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#333'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.fillRect(64 + Math.sin(a) * 48 - 2, 64 - Math.cos(a) * 48 - 2, 4, 4); } g.lineCap = 'round'; g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.sin(6.1 * Math.PI / 6) * 28, 64 - Math.cos(6.1 * Math.PI / 6) * 28); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.sin(.4 * Math.PI) * 44, 64 - Math.cos(.4 * Math.PI) * 44); g.stroke(); }, { transparent: true }); clk.position.set(GX, 3.25, FZ + .13); P.add(clk);
    const pos = screen(c, .8, 1.05, 200, 262, (g, w, h) => { g.fillStyle = '#fff59d'; g.fillRect(0, 0, w, h); g.fillStyle = '#f9a825'; g.fillRect(0, 0, w, 40); TXT(g, '안전한 기차역', w / 2, 22, 24, '#fff'); g.fillStyle = '#90a4ae'; g.fillRect(0, 150, w, 60); g.fillStyle = '#ffd600'; g.fillRect(0, 140, w, 12); g.fillStyle = '#5d4037'; g.beginPath(); g.arc(100, 95, 16, 0, 7); g.fill(); g.fillRect(90, 110, 20, 34); TXT(g, '노란 선 안쪽에서', w / 2, 226, 22, '#c62828'); TXT(g, '기다려요!', w / 2, 250, 22, '#c62828'); }); pos.position.set(-3.25, 1.75, FZ + .13); P.add(pos);
    /* 개찰구 */
    const gate = new THREE.Group(); gate.position.set(GX, 0, FZ); P.add(gate);
    for (const s of [-1, 1]) gate.add(at(box(.18, 1.0, .6, M(0x9e9e9e, { r: .4, m: .4 })), s * .62, .5, .25));
    const reader = at(box(.2, .08, .26, M(0x37474f)), -.62, 1.04, .35); gate.add(reader); const rdL = M(0xff5252, { e: 0xff2020, ei: 1.2 }); gate.add(at(box(.12, .015, .12, rdL), -.62, 1.09, .35));
    const bar = new THREE.Group(); bar.position.set(-.52, .8, .3); gate.add(bar); bar.add(at(box(1.0, .07, .07, M(0xffc107, { r: .5 })), .5, 0, 0)); for (let i = 0; i < 3; i++) bar.add(at(box(.14, .075, .075, M(0x222222)), .2 + i * .3, 0, 0));
    const noteP = screen(c, .32, .4, 96, 120, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e91e63'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(10, 20 + i * 18); g.quadraticCurveTo(48, 14 + i * 18 + (i % 2) * 8, 86, 20 + i * 18); g.stroke(); } g.fillStyle = '#ffca28'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r2 = i % 2 ? 6 : 13; g.lineTo(78 + Math.cos(a) * r2, 104 + Math.sin(a) * r2); } g.fill(); }); noteP.position.set(.62, 1.15, .56); gate.add(noteP);
    obj('gate', gate, [GX, .6], '개찰구', 1.8);
    /* 시간표 */
    const tt = screen(c, 2.2, 1.5, 512, 350, (g, w, h) => { g.fillStyle = '#5d3f22'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f4f3f'; g.fillRect(14, 14, w - 28, h - 28); TXT(g, '열차 시간표', w / 2, 48, 34, '#fff59d'); const rows = [['첫차', '아침', '1015'], ['낮 기차', '낮', '1320'], ['막차', '해 질 녘', '']]; rows.forEach((r, i) => { const y = 110 + i * 70; g.fillStyle = i === 2 ? '#ffcc80' : '#e8f5e9'; g.font = '30px Jua, sans-serif'; g.textAlign = 'left'; g.fillText(r[0], 40, y); g.fillText(r[1], 190, y); g.fillText(r[2], 350, y); }); g.fillStyle = '#ffe082'; g.fillRect(350, 230, 26, 26); g.fillRect(380, 238, 26, 26); g.fillStyle = '#81d4fa'; for (let k = 0; k < 4; k++) g.fillRect(414 + k * 8, 222, 5, 40); g.fillStyle = '#ef9a9a'; for (let k = 0; k < 7; k++) g.fillRect(452 + (k % 3) * 9, 228 + Math.floor(k / 3) * 10, 7, 7); });
    const ttG = new THREE.Group(); ttG.position.set(EX - .13, 2.5, 1.3); ttG.rotation.y = -Math.PI / 2; P.add(ttG); ttG.add(tt);
    obj('timetable', ttG, [3.0, 1.3], '열차 시간표', 2.2);
    /* 발권기 */
    const kio = new THREE.Group(); kio.position.set(3.85, 0, 5.4); kio.rotation.y = -Math.PI / 2; P.add(kio);
    kio.add(at(box(.75, 1.55, .5, M(0x1e5aa8, { r: .45 })), 0, .78, 0)); kio.add(at(box(.8, .12, .55, M(0x0d3c78)), 0, 1.6, 0));
    const ksc = screen(c, .5, .38, 160, 120, (g, w, h) => { g.fillStyle = '#e3f2fd'; g.fillRect(0, 0, w, h); TXT(g, '막차 기차표', w / 2, 26, 22, '#0d47a1'); TXT(g, '열차 번호', w / 2, 56, 20, '#333'); g.fillStyle = '#fff'; g.fillRect(30, 72, 100, 30); g.strokeStyle = '#90caf9'; g.strokeRect(30, 72, 100, 30); TXT(g, '_ _ _ _', 80, 88, 22, '#555'); }); ksc.position.set(0, 1.25, .26); kio.add(ksc);
    kio.add(at(box(.4, .05, .06, M(0x111111)), 0, .72, .26)); const kl = label(c, .55, .14, '기차표', '#0d3c78', '#fff', 22); kl.position.set(0, 1.66, .28); kio.add(kl);
    col(3.85, 5.4, .45);
    obj('ticket', kio, [2.8, 5.0], '무인 발권기', 1.8);
    /* 달력 */
    const cal = new THREE.Group(); cal.position.set(-2.8, 1.75, BZ - .13); cal.rotation.y = Math.PI; P.add(cal);
    cal.add(screen(c, .62, .72, 150, 174, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#e57373'; g.fillRect(0, 0, w, 32); TXT(g, '10월', w / 2, 17, 22, '#fff'); g.fillStyle = '#444'; g.font = '13px Jua, sans-serif'; g.textAlign = 'center'; for (let d = 1; d <= 31; d++) { const k = d + 3; g.fillText(String(d), 12 + (k % 7) * 20.5, 50 + Math.floor(k / 7) * 24); } const k = 26; g.strokeStyle = '#e53935'; g.lineWidth = 3; g.beginPath(); g.arc(12 + (k % 7) * 20.5, 46 + Math.floor(k / 7) * 24, 10, 0, 7); g.stroke(); }));
    obj('calendar', cal, [-2.8, 5.3], '대합실 달력', 1.8);
    /* 자판기(헛다리) */
    const vd = new THREE.Group(); vd.position.set(2.3, 0, 6.15); vd.rotation.y = Math.PI; P.add(vd);
    vd.add(at(box(1.0, 1.9, .75, M(0xc62828, { r: .4 })), 0, .95, 0)); vd.add(at(screen(c, .78, 1.0, 160, 200, (g, w, h) => { g.fillStyle = '#eceff1'; g.fillRect(0, 0, w, h); const cs = ['#ef5350', '#ffca28', '#66bb6a', '#42a5f5', '#ab47bc', '#ff7043']; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { g.fillStyle = cs[(r * 4 + k) % 6]; g.fillRect(14 + k * 36, 14 + r * 62, 24, 44); g.fillStyle = '#fff'; g.fillRect(14 + k * 36, 30 + r * 62, 24, 8); } }, { }), 0, 1.25, .38));
    vd.add(at(box(.5, .14, .05, M(0x222222)), 0, .3, .38)); col(2.3, 6.15, .5);
    obj('vend', vd, [2.3, 5.0], '음료수 자판기', 1.7);
    /* 유실물 보관함 */
    const lc = new THREE.Group(); lc.position.set(WX + .38, 0, 3.0); lc.rotation.y = Math.PI / 2; P.add(lc); const cw = M(0x7a4a26, { r: .6 });
    lc.add(at(box(1.7, .08, .5, cw), 0, 1.92, 0)); lc.add(at(box(1.7, .08, .5, cw), 0, .05, 0)); for (const x of [-.82, .82]) lc.add(at(box(.06, 1.9, .5, cw), x, .97, 0)); lc.add(at(box(1.7, 1.9, .03, cw), 0, .97, -.24));
    for (const y of [.7, 1.32]) lc.add(at(box(1.62, .04, .46, cw), 0, y, 0));
    const bkC = [0x9e9e9e, 0xbc8f5a, 0xe57373, 0x8d6e63]; const bkN = ['쇠', '나무', '천', '고무'];
    for (let i = 0; i < 4; i++) { const x = -.6 + i * .4; const bk = new THREE.Group(); bk.position.set(x, .74, .02); lc.add(bk); bk.add(at(box(.34, .22, .3, M(0xc8a46a, { r: .9 })), 0, .11, 0)); const bl = label(c, .3, .15, bkN[i], '#fffde7', '#4e342e', 34); bl.position.set(0, .12, .16); bk.add(bl); }
    const junk = [[0xcfd8dc, 'box'], [0xe53935, 'sph'], [0xa1887f, 'sph'], [0xd7a86e, 'box'], [0xff7043, 'sph'], [0x90a4ae, 'box'], [0x42a5f5, 'box'], [0xffca28, 'sph']];
    junk.forEach(([cc, k], i) => { const m = M(cc, { r: .6 }); const o2 = k === 'box' ? box(.14, .1, .1, m) : sph(.07, m, 10); o2.position.set(-.65 + i * .19, 1.42, (i % 2) * .08); o2.rotation.y = i; lc.add(o2); });
    for (let i = 0; i < 3; i++) lc.add(at(box(.3, .3, .25, M([0x6d4c41, 0x546e7a, 0xc0ca33][i], { r: .8 })), -.5 + i * .5, .25, 0));
    const lcS = label(c, 1.4, .28, '유실물 보관함', '#2e6b4f', '#fff', 28); lcS.position.set(0, 2.2, .05); lc.add(lcS);
    obj('lost', lc, [-9.2, 3.0], '유실물 보관함', 1.9);
    /* 화장실 문·화분 */
    const rd = at(box(.95, 2.1, .06, M(0x8d6e63, { r: .7 })), -6.5, 1.05, BZ - .12); P.add(rd); const rdS = label(c, .7, .22, '화장실', '#fff', '#333', 28); rdS.position.set(-6.5, 2.35, BZ - .15); rdS.rotation.y = Math.PI; P.add(rdS);
    const pot = new THREE.Group(); pot.position.set(-9.9, 0, 5.8); P.add(pot); pot.add(at(cyl(.28, .22, .45, M(0xb35a35, { r: .8 }), 14), 0, .22, 0)); for (let i = 0; i < 9; i++) { const lf = sph(.16, M(0x2e7d32, { r: .6 }), 8); lf.scale.set(1, .35, .6); lf.position.set(Math.cos(i) * .2, .6 + i * .1, Math.sin(i * 2) * .2); lf.rotation.z = Math.cos(i) * .6; pot.add(lf); } pot.add(at(cyl(.025, .03, 1.4, M(0x5d4037), 6), 0, 1.0, 0)); col(-9.9, 5.8, .4);
    /* ----- 승강장 물건 ----- */
    obj('sign', ST.sign, [-7.5, -3.6], '역 이름판', 2.0);
    const sb = new THREE.Group(); sb.position.set(8.8, 0, -1.6); P.add(sb); const grey = M(0x8d969c, { r: .5, m: .3 });
    sb.add(at(box(.9, .15, .5, M(0x666666)), 0, .07, 0)); sb.add(at(box(.86, 1.3, .44, grey), 0, .8, 0)); sb.add(at(box(.94, .06, .5, grey), 0, 1.48, 0));
    const sbIn = at(box(.7, 1.1, .02, M(0x263238)), 0, .8, -.21); sb.add(sbIn); const sw = new THREE.Group(); sw.position.set(0, .8, -.24); sb.add(sw); sw.add(at(box(.08, .4, .06, M(0xe0e0e0)), 0, .15, 0)); const knob = at(sph(.07, M(0xd32f2f, { r: .4 }), 10), 0, .35, 0); sw.add(knob);
    const sbD = new THREE.Group(); sbD.position.set(-.43, .8, -.23); sb.add(sbD); sbD.add(at(box(.86, 1.26, .04, grey), .43, 0, 0)); const wl = screen(c, .36, .3, 96, 80, (g, w, h) => { g.fillStyle = '#ffd600'; g.beginPath(); g.moveTo(w / 2, 4); g.lineTo(w - 4, h - 4); g.lineTo(4, h - 4); g.fill(); TXT(g, '신호', w / 2, h * .66, 22, '#222'); }, { transparent: true }); wl.position.set(.43, .25, -.025); wl.rotation.y = Math.PI; sbD.add(wl); sbD.add(at(box(.06, .1, .05, M(0x444444)), .75, -.1, -.03));
    col(8.8, -1.6, .5);
    obj('sbox', sb, [8.8, -2.8], '신호 상자', 1.8);
    const lv = new THREE.Group(); lv.position.set(9.9, 0, -5.4); P.add(lv); lv.add(at(box(.7, .3, .5, M(0x3a3a3a)), 0, .15, 0));
    const arm = new THREE.Group(); arm.position.set(0, .3, 0); lv.add(arm); arm.rotation.z = -.6; const stp = c.ctex(32, 128, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#111' : '#f5f5f5'; g.fillRect(0, i * 16, w, 16); } });
    arm.add(at(cyl(.04, .05, 1.25, M(0xffffff, { map: stp, r: .5 }), 8), 0, .62, 0)); arm.add(at(sph(.08, M(0xd32f2f, { r: .4 }), 10), 0, 1.27, 0)); arm.add(at(sph(.16, M(0x222222, { r: .5, m: .3 }), 12), 0, -.05, 0));
    const lvS = label(c, .9, .22, '선로 전환기', '#ffd600', '#222', 26); lvS.position.set(0, .2, .26); lv.add(lvS);
    col(9.9, -5.4, .35);
    obj('lever', lv, [8.9, -4.9], '선로 전환기', 1.8);
    const pbn = bench(c, 1.8, benchM, legM); pbn.position.set(4.6, 0, -2.0); pbn.rotation.y = Math.PI; P.add(pbn); col(4.6, -2.0, .6);
    P.add(at(cyl(.22, .2, .7, M(0x546e7a, { r: .5 }), 12), -9.0, .35, -1.3)); col(-9.0, -1.3, .3);
    /* ----- 막차 ----- */
    const car1 = trainCar(c), car2 = trainCar(c, { second: true }); P.add(car1.g); P.add(car2.g);
    placeCar(car1.g, SF0 - CAR_L / 2); placeCar(car2.g, SF0 - CAR_L / 2 - CAR_L - .4);
    const trZone = new THREE.Group(); trZone.position.set(CAR1X + 4.9, 0, -6.33); P.add(trZone); trZone.add(at(box(1.1, 2.0, .05, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })), 0, 1.0, 0));
    obj('train', trZone, [CAR1X + 4.9, -5.3], '막차 1호차 문', 1.9);
    return { P, ST, car1, car2, gp, bar, rdL, sbD, sw, arm, hatG, winOn: winTex(c, 'on') };
  },
  objects: {
    gate(a, sel) {
      const r = a.refsOf(0);
      if (a.flag('gate')) { a.toast('개찰구가 열려 있어요. 승강장과 대합실을 오갈 수 있어요.', 2000); return; }
      if (sel === 'ticket') { a.take('ticket'); a.setFlag('gate'); a.done('gate'); a.good(); if (r) r.ge0 = 0; a.toast('삑! 개찰구가 기차표를 확인했어요. 문이 열렸어요. 승강장으로 나가요!', 2800); return; }
      if (sel) { a.wrongItem(); return; }
      if (!a.flag('note1')) { a.setFlag('note1'); a.look('개찰구에 붙은 쪽지', `<div class="paper" style="font-size:1.05em;line-height:1.7">🎈 막차를 타고 싶니? 그럼 내 <b>수수께기</b>를 풀어 봐!<br>① <b>발권기</b>에서 막차 기차표를 뽑아. 열차 번호는 <b>시간표</b>에 있어.<br>② 기차표를 <b>개찰구</b>에 대면 승강장으로 나갈 수 있어.<br>③ <b>신호 상자</b>를 열어 신호를 초록불로 바꿔. 열쇠는 역장 할아버지가 <b>유실물 보관함</b>에 넣어 두셨대.<br>④ <b>선로 전환기</b>를 당기면 차고에서 쉬던 막차가 달려와!<br><span style="float:right">— 노을 유령 👻</span><br></div><p class="small">크레파스로 삐뚤빼뚤 쓴 글씨예요. 쪽지 귀퉁이에 <b>반짝이 별 스티커</b>가 붙어 있어요. ⭐</p>`, 'note1'); return; }
      a.toast('개찰구가 닫혀 있어요. <b>막차 기차표</b>를 골라서 대야 열려요.', 2400);
    },
    grandpa(a) {
      const r = a.refsOf(0); if (r) r.gt = (r.gt || 0) + 1;
      if (a.flag('called')) { a.toast('할아버지가 앉아 계시던 자리에 <b>신문만</b> 남아 있어요. 할아버지는 어디 가셨을까요?', 2600); return; }
      if (!a.flag('grandpa')) { a.setFlag('grandpa'); a.look('역장 할아버지', '<p>역장 할아버지가 긴 의자에서 꾸벅꾸벅 주무세요. 무릎 위에 신문이 펼쳐져 있어요. 아무리 불러도 일어나지 않으세요.</p><p>“음냐… 막차는… 차고에서 쉬고 있지… 쿨…”</p>', 'grandpa'); return; }
      if (r && r.gt === 3) { a.toast('어? 할아버지가 <b>실눈</b>을 살짝 떴다가 얼른 감았어요. 정말 주무시는 걸까요?', 3000); return; }
      if (!a.flag('ticketOK')) { a.toast('할아버지: “음냐… 열차 번호는… 시간표에… 천, 백, 십, 일… 쿨쿨…”', 2600); return; }
      if (!a.flag('gate')) { a.toast('할아버지: “음냐… 기차표는 개찰구에 ‘삑’… 쿨…”', 2400); return; }
      if (!a.flag('sorted')) { a.toast('할아버지: “음냐… 열쇠는… 쇠 바구니에… 쿨쿨…”', 2400); return; }
      if (!a.flag('green')) { a.toast('할아버지: “음냐… 신호가 초록불이어야… 기차가 오지… 쿨…”', 2400); return; }
      a.toast('할아버지: “음냐… 선로 전환기를… 힘껏… 쿨…”', 2400);
    },
    hat(a) { a.setFlag('hat'); a.toast('긴 의자 밑에 반짝반짝한 <b>고깔모자</b>가 떨어져 있어요. 생일잔치 때 쓰는 모자인데… 왜 기차역에 있을까요?', 3200); },
    notebook(a) { a.setFlag('notebook'); a.look('누가 두고 간 받아쓰기 공책', '<p>표지에 <b>2학년 1반 하늘</b>이라고 쓰여 있어요. 내 짝꿍 공책이에요!</p><div class="paper">받아쓰기 3번: <s>수수께기</s> → <b style="color:#c62828">수수께끼</b><br><span class="small">빨간 펜으로 선생님이 고쳐 주셨어요. 공책 귀퉁이에 <b>반짝이 별 스티커</b>가 붙어 있어요. ⭐</span></div><p class="small">어? 개찰구 쪽지에도 ‘수수께기’라고 쓰여 있었는데…</p>', 'notebook'); },
    calendar(a) { a.setFlag('calendar'); a.look('대합실 달력', `${calSVG()}<p>오늘 날짜에 빨간 동그라미가 있고, 누군가 크레파스로 작은 <b>케이크</b>를 그려 놓았어요.</p><p>오늘은… <b>내 생일</b>이에요! 그런데 왜 기차역 달력에 표시가 되어 있을까요?</p>`, 'calendar'); },
    vend(a) { a.toast('음료수 자판기예요. 동전이 하나도 없어서 아무것도 살 수 없어요.', 2200); },
    timetable(a) { a.setFlag('timetable'); a.look('열차 시간표', `${ttSVG()}<p>막차 열차 번호는 <b>수 모형</b>으로 그려 놓았어요.</p>${blocksSVG()}<p class="small">천 모형·백 모형·십 모형·일 모형이 각각 몇 개인지 세어 <b>네 자리 수</b>로 써 봐요.</p>`, 'timetable'); },
    ticket(a) {
      if (a.flag('ticketOK')) { a.toast('막차 기차표는 벌써 뽑았어요.', 1800); return; }
      a.lock({ type: 'number', title: '무인 발권기', intro: '<p>화면: “<b>막차</b> 기차표를 뽑으려면 <b>열차 번호 네 자리</b>를 누르세요.”</p><p class="small">열차 번호는 대합실 <b>시간표</b>에 있어요.</p>', placeholder: '열차 번호', max: 4, answer: '2047',
        wrong: v => v === '247' ? '백 모형이 하나도 없어요. 그럴 때는 백의 자리에 0을 써야 해요!' : v === '2470' ? '십 모형 4개는 40, 일 모형 7개는 7이에요. 자리를 다시 맞춰 봐요.' : v === '7402' ? '네 자리 수는 가장 큰 천의 자리부터 써요.' : v === '2407' ? '백 모형은 하나도 없어요. 파란 막대는 십 모형이에요.' : (v === '1015' || v === '1320') ? '그건 다른 기차 번호예요. 막차 번호를 찾아요!' : null,
        ok: '띠리링~ 기차표가 나왔어요!', onSolve: () => { a.setFlag('ticketOK'); a.done('ticket'); a.give('ticket', '막차 기차표를 뽑았어요. 「단풍 → 자두 마을 · 2047 열차」'); } });
    },
    lost(a) {
      if (a.flag('sorted')) { a.toast('바구니가 재료대로 가지런히 정리되어 있어요: 쇠, 나무, 천, 고무.', 2200); return; }
      a.lock({ type: 'pick', title: '유실물 보관함', intro: '<p>잃어버린 물건을 모아 두는 보관함이에요. 그런데 바구니 속 물건이 모두 뒤죽박죽 섞여 있어요!</p><p class="paper">📝 역장 할아버지 메모: “유실물은 <b>만든 재료</b>에 따라 나누어 둘 것. 신호 상자 열쇠는 <b>쇠 바구니</b> 밑에!”</p><p>쇠 바구니에 넣을 물건을 <b>모두</b> 골라요.</p>',
        items: [{ k: 'spoon', n: '은색 숟가락', svg: IT.spoon }, { k: 'wspoon', n: '나무 숟가락', svg: IT.wspoon }, { k: 'mitten', n: '털장갑', svg: IT.mitten }, { k: 'nail', n: '못', svg: IT.nail }, { k: 'ball', n: '고무공', svg: IT.ball }, { k: 'can', n: '깡통', svg: IT.can }, { k: 'bear', n: '곰 인형', svg: IT.bear }, { k: 'clip', n: '클립', svg: IT.clip }], need: ['spoon', 'nail', 'can', 'clip'],
        ok: '쇠 바구니가 딱 맞게 채워졌어요!', onSolve: () => { a.setFlag('sorted'); a.done('lost'); a.give('key', '쇠 바구니 밑에서 신호 상자 열쇠가 나왔어요!'); } });
    },
    sign(a) { a.setFlag('sign'); a.look('역 이름판', `${signSVG()}<p>막차는 왼쪽(◀) <b>풍선</b> 쪽으로 달려가요. 그런데 역 이름이 이상해요. 화단 → 단풍 → 풍선… <b>끝말잇기</b>처럼 이어져 있어요!</p>`, 'sign'); },
    sbox(a, sel) {
      const r = a.refsOf(0);
      if (a.flag('green')) { a.toast('신호등이 <b>초록불</b>이에요. 이제 기차가 와도 돼요!', 2000); return; }
      if (sel === 'key') { a.take('key'); a.setFlag('green'); a.done('sbox'); a.good(); if (r) r.se = 0; a.toast('딸깍! 신호 상자를 열고 손잡이를 올리자 신호등이 <b>초록불</b>로 바뀌었어요!', 3000); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('쇠로 된 신호 상자예요. 자물쇠로 잠겨 있어요. 승강장 끝 신호등은 <b>빨간불</b>이에요.', 2600);
    },
    lever(a) {
      const r = a.refsOf(0);
      if (a.flag('called')) { a.toast('선로가 승강장 쪽으로 이어졌어요.', 1800); return; }
      if (!a.flag('green')) { a.toast('선로 전환기예요. 차고 선로와 승강장 선로를 이어 줘요. 그런데 신호가 <b>빨간불</b>이라 아직 당기면 안 돼요.', 3000); return; }
      a.setFlag('called'); a.done('lever'); a.good(); if (r) r.ae = 0;
      a.toast('영차! 선로 전환기를 당기자 ‘철컥’ 선로가 움직였어요!', 2200);
      setTimeout(() => a.toast('빠아앙~! 차고에서 막차가 불을 켜고 달려와요. <b>노란 선 안쪽</b>으로 물러나요!', 3200), 2000);
      setTimeout(() => { if (!a.flag('arrived')) { a.setFlag('arrived'); a.toast('치익— 막차가 승강장에 멈추고 문이 열렸어요!', 2600); } }, 10600);
    },
    train(a) {
      if (!a.flag('arrived')) { a.toast(a.flag('called') ? '기차가 들어오고 있어요. 노란 선 안쪽에서 기다려요!' : '여기는 승강장 끝이에요. 노란 선 밖으로 나가면 위험해요!', 2200); return; }
      a.done('train'); a.toast('막차 1호차에 올라타요!', 1600); a.next();
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return;
    /* 개찰구·벽 막기 */
    const S = a.S;
    if (S) { if (r.pz === undefined) { r.pz = S.z; r.px = S.x; }
      if (S.z > FZ - .35 && S.z < FZ + .35) { if (a.flag('gate') && Math.abs(r.px - GX) < .55) S.x = clamp(S.x, GX - .4, GX + .4); else S.z = r.pz >= FZ ? FZ + .35 : FZ - .35; }
      if (S.z > FZ && S.x > EX - .35) S.x = EX - .35;
      if (S.z < -5.8) S.z = -5.8;
      r.px = S.x; r.pz = S.z; }
    const open = a.flag('gate'); if (open) { if (r.ge0 === undefined) r.ge0 = 99; r.ge0 += dt; } r.bar.rotation.y = open ? sm(r.ge0 || 99, 0, .7) * 1.5 : 0; r.rdL.emissive.setHex(open ? 0x20ff60 : 0xff2020); r.rdL.color.setHex(open ? 0x66ff99 : 0xff5252);
    /* 할아버지 실눈 */
    const gone = a.flag('called'); r.gp.g.visible = !gone; if (r.gp.eyeOpen) r.gp.eyeOpen.visible = !gone && (tt % 6.5) < .55;
    if (!gone) { r.gp.inner.position.y = Math.sin(tt * 1.6) * .006; r.gp.head.rotation.x = .32 + Math.sin(tt * 1.6) * .05; }
    /* 신호 */
    const gr = a.flag('green'); if (gr) { if (r.se === undefined) r.se = 99; r.se += dt; }
    const ge = gr ? sm(r.se, .2, .7) : 0; r.ST.redM.emissiveIntensity = 1.8 * (1 - ge); r.ST.grnM.emissiveIntensity = 2.2 * ge; r.ST.redG.material.opacity = .9 * (1 - ge); r.ST.grnG.material.opacity = .9 * ge;
    r.sbD.rotation.y = gr ? -sm(r.se, 0, .6) * 1.9 : 0; r.sw.rotation.x = gr ? -sm(r.se, .5, .9) * .9 : .5;
    /* 선로 전환기·막차 */
    const called = a.flag('called'); if (called) { if (r.ae === undefined) r.ae = a.flag('arrived') ? 99 : 0; r.ae += dt; }
    const e = called ? r.ae : 0; r.arm.rotation.z = -.6 + sm(e, 0, .6) * 1.2;
    const u = called ? sm(e, 1.4, 10.2) : 0; const sf = SF0 + (SF1 - SF0) * u;
    placeCar(r.car1.g, sf - CAR_L / 2); placeCar(r.car2.g, sf - CAR_L / 2 - CAR_L - .4);
    const lit = called ? sm(e, .8, 1.6) : 0; r.car1.headM.emissiveIntensity = 2.4 * lit; r.car1.glows.forEach(g => { g.material.opacity = .9 * lit; }); r.car1.destM.color.setScalar(.33 + .67 * lit);
    if (lit > 0 && !r.lon) { r.lon = true; r.car1.winM.map = r.winOn; r.car1.winM.emissiveMap = r.winOn; r.car1.winM.emissive.setHex(0xffffff); r.car1.winM.emissiveIntensity = .55; r.car1.winM.needsUpdate = true; r.car2.winM.emissiveMap = r.car2.winM.map; r.car2.winM.emissive.setHex(0xffffff); r.car2.winM.emissiveIntensity = .6; }
    const dOpen = called ? sm(e, 10.4, 11.2) : 0; r.car1.doors.forEach(d => { if (d.s > 0) { d.lv[0].position.x = d.dx - .25 - dOpen * .5; d.lv[1].position.x = d.dx + .25 + dOpen * .5; } });
    if (called && e > 11.2 && !a.flag('arrived')) a.setFlag('arrived');
    const arr = a.flag('arrived'); if (!arr && !a.flag('train0')) a.setFlag('train0'); if (arr && a.flag('train0')) a.setFlag('train0', false);
  },
};
/* ================= 방 2: 막차 1호차 (객차 안 + 기관실) ================= */
const CH = 2.05, HZ = 1.45, CX0 = -7.75, CX1 = 7.75, PX = -5.6;
const GRID = [['토끼', '개구리', '감자', '자두'], ['소풍', '선물', '물감', '나무'], ['단풍', '풍선', '사과', '바다']];
const mapSVG = () => { let s = '<rect x="0" y="0" width="460" height="250" rx="12" fill="#1f3b2f"/>'; const P2 = (r, k) => [70 + k * 106, 46 + r * 78];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { const [x, y] = P2(r, k); if (k < 3) s += `<line x1="${x}" y1="${y}" x2="${x + 106}" y2="${y}" stroke="#8d8d8d" stroke-width="6"/><line x1="${x}" y1="${y}" x2="${x + 106}" y2="${y}" stroke="#d7ccc8" stroke-width="2" stroke-dasharray="4 4"/>`; if (r < 2) s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 78}" stroke="#8d8d8d" stroke-width="6"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 78}" stroke="#d7ccc8" stroke-width="2" stroke-dasharray="4 4"/>`; }
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { const [x, y] = P2(r, k); const st = r === 2 && k === 0, en = r === 0 && k === 3; s += `<rect x="${x - 40}" y="${y - 18}" width="80" height="36" rx="18" fill="${st ? '#ffcc80' : en ? '#f48fb1' : '#fffdf6'}" stroke="#3e2723" stroke-width="2"/><text x="${x}" y="${y + 7}" font-size="19" text-anchor="middle" fill="#3e2723">${GRID[r][k]}</text>`; }
  s += '<text x="70" y="244" font-size="14" text-anchor="middle" fill="#ffcc80">🚂 출발</text><text x="388" y="18" font-size="14" text-anchor="middle" fill="#f8bbd0">🏠 우리 마을</text>';
  return SV('0 0 460 250', 460, s, '#1f3b2f'); };
const lineSVG2 = () => SV('0 0 460 110', 460, `<line x1="40" y1="55" x2="420" y2="55" stroke="#2e6b4f" stroke-width="8"/>${[40, 116, 192, 268, 344, 420].map((x, i) => `<circle cx="${x}" cy="55" r="12" fill="${i === 0 ? '#ffcc80' : i === 5 ? '#f48fb1' : '#fff'}" stroke="#2e6b4f" stroke-width="4"/><text x="${x}" y="92" font-size="17" text-anchor="middle" fill="#333">${i === 0 ? '단풍' : i === 5 ? '자두 마을' : '?'}</text>`).join('')}<text x="230" y="24" font-size="15" text-anchor="middle" fill="#c62828">역 이름이 지워졌어요!</text>`, '#fffdf6');
/* 달리는 거리 (속도를 조각조각 이은 것) */
const VK = [[0, 0], [4, 3], [10, 3], [13, 6], [17, 9], [60, 9]];
const distAt = e => { let d = 0; for (let i = 0; i + 1 < VK.length; i++) { const [t0, v0] = VK[i], [t1, v1] = VK[i + 1]; if (e <= t0) break; const t = Math.min(e, t1); const vt = v0 + (v1 - v0) * (t - t0) / (t1 - t0); d += (v0 + vt) / 2 * (t - t0); } return d; };
const CAMK = [[0, -6.25, 0, Math.PI / 2, .03], [4.5, -6.25, 0, Math.PI / 2, .03], [6.4, -3.15, 0, Math.PI * 1.5, -.12], [9.2, -3.15, 0, Math.PI * 1.5, -.24], [12.5, -3.15, 0, Math.PI * 1.5, -.12], [19.4, -3.15, 0, Math.PI * 1.5, -.08], [21.0, -3.15, .1, Math.PI, .02], [24.0, -3.15, .1, Math.PI, .02], [25.3, -3.15, 0, Math.PI * 1.5, -.24], [40, -3.15, 0, Math.PI * 1.5, -.24]];
const camAt = e => { let k = 1; while (k < CAMK.length - 1 && e > CAMK[k][0]) k++; const A = CAMK[k - 1], B = CAMK[k], u = sm(e, A[0], B[0]); return [A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u, A[3] + (B[3] - A[3]) * u, A[4] + (B[4] - A[4]) * u]; };
const PARTY = [['ghost', -1.85, 0], ['teacher', -1.15, -.5], ['k1', -.85, .4], ['k2', -.2, -.3], ['k3', .4, .34], ['k4', 1.0, -.22], ['gpa', 1.75, .42]];
function cake(c) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); g.add(at(cyl(.26, .26, .03, M(0xeeeeee, { r: .3, m: .2 }), 24), 0, 0, 0)); g.add(at(cyl(.21, .21, .14, M(0xfff3e0, { r: .7 }), 24), 0, .09, 0)); g.add(at(cyl(.215, .215, .03, M(0xf48fb1, { r: .6 }), 24), 0, .17, 0)); g.add(at(cyl(.14, .14, .1, M(0xfce4ec, { r: .7 }), 24), 0, .23, 0));
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.add(at(sph(.03, M(0xe53935, { r: .4 }), 8), Math.cos(a) * .17, .2, Math.sin(a) * .17)); }
  const flames = []; for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; const x = Math.cos(a) * .08, z = Math.sin(a) * .08; g.add(at(cyl(.009, .009, .1, M([0x42a5f5, 0xffca28, 0x66bb6a, 0xef5350, 0xab47bc][i]), 6), x, .33, z)); const f = sprite(c, glowTex(c, '255,200,90'), .12, 1); f.position.set(x, .4, z); g.add(f); flames.push(f); }
  const L = new THREE.PointLight(0xffb060, 1.6, 3, 1.5); L.position.y = .5; g.add(L); return { g, flames, L }; }
function ghostSheet(c) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const m = M(0xffffff, { r: .9, side: THREE.DoubleSide }); const body = new THREE.Mesh(new THREE.CylinderGeometry(.2, .42, .95, 20, 1, true), m); body.position.y = .62; g.add(body); const hd = new THREE.Mesh(new THREE.SphereGeometry(.24, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), m); hd.position.y = 1.09; g.add(hd); const e = M(0x222222); for (const k of [-1, 1]) { const ey = sph(.035, e, 8); ey.scale.set(.8, 1.3, .4); ey.position.set(k * .08, 1.12, .2); g.add(ey); } const mo = sph(.03, e, 8); mo.scale.set(1.2, .8, .4); mo.position.set(0, 1.0, .23); g.add(mo); return g; }
const room2 = {
  id: 'train', name: '막차 1호차',
  bounds: { hw: 7.6, hd: 1.05 },
  start: { x: 4.6, z: .2, yaw: Math.PI / 2 },
  bg: 0x2a2438, exposure: 1.15,
  models: [],
  decoys: ['mandarin'],
  sparkY: { cabdoor: 1.8, racks: 2.25, seat: 1.15, speaker: 2.2, gangway: 1.8, linemap: 1.95, route: 1.5, throttle: 1.35, cap: .95 },
  intro: '기차에 올라타자 “치익—” 문이 닫혔어요! 1호차 안에는 아무도 없어요. 맨 앞 기관실로 가 봐요.',
  hints: [
    '기관실 문에는 두 자리 다이얼 자물쇠가 있어요. 문에 붙은 쪽지를 읽고, 창문 위 선반의 선물 상자를 살펴봐요.',
    '선반은 양쪽 창문 위에 3개씩, 모두 6개예요. 상자는 선반마다 4개씩! 기관실 노선 지도는 끝말잇기로 이어지는 역만 따라가요(단풍 → 풍○ → …).',
    '4씩 6묶음 = 24 → 다이얼을 2, 4로 맞춰요. 노선 지도는 ➡️ ⬆️ ➡️ ⬆️ ➡️ (단풍 → 풍선 → 선물 → 물감 → 감자 → 자두). 그다음 출발 레버를 당겨요!',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c;
    const sky = new THREE.Mesh(new THREE.SphereGeometry(66, 40, 20), new THREE.MeshBasicMaterial({ map: skyTex(c), side: THREE.BackSide, depthWrite: false, fog: false })); sky.renderOrder = -2; scene.add(sky);
    const nightSky = skyTex(c, true); SEED = 5;
    const mtn = mountainRing(c, 60, 26, ['rgba(120,90,140,.0)', '#7c5a7e', '#8f4f45', '#5e4232'], 3); scene.add(mtn);
    const sun = new THREE.Group(); scene.add(sun);
    const moon = new THREE.Group(); moon.position.set(-8, 9.5, 54); scene.add(moon); moon.add(new THREE.Mesh(new THREE.CircleGeometry(2.6, 32), new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false }))); const mg = sprite(c, glowTex(c, '255,246,210'), 14, .7); mg.position.z = -.1; moon.add(mg); moon.lookAt(0, 1.5, 0); moon.visible = false;
    const hemi = new THREE.HemisphereLight(0xffd9b4, 0x5a4636, .9), amb = new THREE.AmbientLight(0xffe0c0, .3), dl = new THREE.DirectionalLight(0xffb27a, 1.5); dl.position.set(-40, 14, 0); scene.add(hemi, amb, dl);
    /* 창밖 세상 */
    const OUT = new THREE.Group(); OUT.position.set(-CAR1X, 0, -T1Z); scene.add(OUT);
    const ST = buildStation(c, OUT, { inside: false, lights: false });
    /* 밤 마을(터널 너머) — 자두 마을 */
    const vil = new THREE.Group(); OUT.add(vil); SEED = 31;
    const houseM = [0xe8dcc0, 0xd7c4a0, 0xf0e6d0].map(cc => M(cc, { r: .8 })), roofM2 = [0x7a3b2e, 0x3f4f6a, 0x5b4a3a].map(cc => M(cc, { r: .7 })), winY = M(0xffd27a, { e: 0xffc35a, ei: 1.6 });
    for (let i = 0; i < 46; i++) { const x = TUN1 - 26 - i * 3.6 - rr() * 2, z = 3 + rr() * 20, y = Math.max(0, (z - 6) * .22); const h = new THREE.Group(); h.position.set(x, y, z); h.rotation.y = (rr() - .5) * .6; vil.add(h); const w = 2.4 + rr() * 1.4, d = 2.2 + rr(); h.add(at(box(w, 1.9, d, houseM[i % 3]), 0, .95, 0)); const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * .78, 1.1, 4), roofM2[i % 3]); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); rf.position.y = 2.45; h.add(rf); for (const k of [-.45, .45]) h.add(at(box(.5, .5, .02, winY), k * w * .7, 1.1, -d / 2 - .02)); const gl = sprite(c, glowTex(c, '255,210,120'), 3.2, .7); gl.position.set(0, 1.1, -d / 2 - .3); h.add(gl); }
    for (let x = TUN1 - 8; x > -330; x -= 13) { const lp = new THREE.Group(); lp.position.set(x, 0, -4.6); vil.add(lp); lp.add(at(cyl(.05, .06, 3.2, M(0x333333), 6), 0, 1.6, 0)); lp.add(at(sph(.12, M(0xfff2c0, { e: 0xffe08a, ei: 2 }), 8), 0, 3.25, 0)); const g2 = sprite(c, glowTex(c, '255,226,150'), 2.2, .85); g2.position.set(0, 3.25, 0); lp.add(g2); }
    for (let i = 0; i < 26; i++) { const t = autumnTree(c, [[0x6b3a5a, 0x7e4a2a], [0x4a3a5a, 0x5a3a2a]][i % 2], 4 + rr() * 2, 1.7); t.position.set(TUN1 - 12 - i * 9 - rr() * 4, -1.32, -16 - rr() * 8); vil.add(t); }
    /* ----- 객차 안 ----- */
    const CAR = new THREE.Group(); scene.add(CAR);
    const panelM = M(0xffffff, { r: .7, map: noiseTex(c, [4, 1], [236, 228, 208], 6, 900) }), trimM = M(0x9c8a6a, { r: .5, m: .2 }), glassC = new THREE.MeshBasicMaterial({ color: 0xcfe3ee, transparent: true, opacity: .07, side: THREE.DoubleSide, depthWrite: false });
    const floorT = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#7d8c80'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${shade([125, 140, 128], (rr() - .5) * 40)},.6)`; g.fillRect(rr() * w, rr() * h, 3, 3); } g.fillStyle = '#5f6e63'; g.fillRect(0, h * .42, w, h * .16); }, [8, 1]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(CX1 - CX0, HZ * 2), M(0xffffff, { r: .8, map: floorT })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, .005, 0); CAR.add(fl);
    const winOps = [[-3.85, -2.45, .85, 1.85], [-1.75, -.35, .85, 1.85], [.35, 1.75, .85, 1.85], [2.45, 3.85, .85, 1.85], [-7.05, -6.35, .85, 1.85], [6.2, 7.0, .85, 1.85], [-5.4, -4.4, 0, 1.95, 'door'], [4.4, 5.4, 0, 1.95, 'door']];
    for (const s of [-1, 1]) wallRun(c, CAR, 'x', s * HZ, CX0, CX1, CH, .08, panelM, winOps, trimM, glassC);
    const ceil = new THREE.Mesh(new THREE.CylinderGeometry(HZ, HZ, CX1 - CX0, 28, 1, true, 0, Math.PI), M(0xf4efe2, { r: .8, side: THREE.DoubleSide })); ceil.rotation.z = Math.PI / 2; ceil.scale.set(.36, 1, 1); ceil.position.y = CH; CAR.add(ceil);
    /* 문(닫힘) */
    for (const s of [-1, 1]) for (const dx of [-4.9, 4.9]) for (const k of [-1, 1]) { const lf = at(box(.5, 1.95, .04, M(0xe8d9b6, { r: .5 })), dx + k * .25, .98, s * (HZ - .02)); CAR.add(lf); CAR.add(at(box(.34, .6, .045, M(0x33404c, { r: .2, t: true, op: .55 })), dx + k * .25, 1.45, s * (HZ - .02))); }
    /* 천장 등·선풍기·손잡이 */
    const lampM = M(0xffffff, { e: 0xfff1d6, ei: 1.4 }); for (const z of [-.42, .42]) for (let x = -4.6; x < 7.2; x += 2.0) CAR.add(at(box(1.5, .04, .12, lampM), x + .75, 2.47, z));
    const carLights = []; for (const x of [-3.6, -.6, 2.4, 5.6]) { const L = new THREE.PointLight(0xfff0d4, 3.4, 7.5, 1.3); L.position.set(x, 2.25, 0); CAR.add(L); carLights.push(L); }
    const fans = []; for (const x of [-2.1, 2.1]) { const f = new THREE.Group(); f.position.set(x, 2.42, 0); CAR.add(f); f.add(at(cyl(.1, .12, .12, M(0x9e9e9e, { r: .4, m: .4 }), 12), 0, 0, 0)); for (let i = 0; i < 3; i++) { const b = at(box(.42, .015, .09, M(0x90a4ae, { r: .4, m: .3 })), Math.cos(i * 2.09) * .22, -.06, Math.sin(i * 2.09) * .22); b.rotation.y = -i * 2.09; f.add(b); } fans.push(f); }
    const strapM = M(0xd8d8d8, { r: .4, m: .4 }); for (const z of [-.62, .62]) { CAR.add(rod(c, [-4.3, 2.1, z], [7.4, 2.1, z], .015, strapM, 6)); for (let x = -4.0; x < 7.2; x += .62) { CAR.add(rod(c, [x, 2.1, z], [x, 1.85, z], .008, M(0x8a8a8a), 4)); const ring = new THREE.Mesh(new THREE.TorusGeometry(.06, .012, 6, 14), M(0xfafafa, { r: .5 })); ring.position.set(x, 1.79, z); ring.rotation.y = Math.PI / 2; CAR.add(ring); } }
    /* 좌석 */
    const moqT = c.ctex(64, 64, (g, w, h) => { g.fillStyle = '#2f5aa8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = rr() < .5 ? 'rgba(20,40,90,.5)' : 'rgba(90,130,200,.4)'; g.fillRect(rr() * w, rr() * h, 2, 2); } }, [2, 2]);
    const seatM = M(0xffffff, { r: .9, map: moqT }), frameM = M(0x8a8f96, { r: .5, m: .3 }), clothM = M(0xfafafa, { r: .9 });
    const seat = (x, s, face) => { const g = new THREE.Group(); g.position.set(x, 0, s * 1.02); CAR.add(g); g.add(at(box(.5, .14, .82, seatM), 0, .45, 0)); const bk = at(box(.12, .72, .82, seatM), -face * .28, .86, 0); g.add(bk); g.add(at(box(.13, .2, .7, clothM), -face * .3, 1.12, 0)); g.add(at(box(.46, .38, .76, frameM), 0, .19, 0)); g.add(at(box(.5, .05, .06, frameM), 0, .62, -s * .4)); return g; };
    for (const bx of [-3.15, -1.05, 1.05, 3.15]) for (const s of [-1, 1]) { seat(bx - .62, s, 1); seat(bx + .62, s, -1); CAR.add(at(box(.38, .04, .3, M(0x8d6e63, { r: .6 })), bx, .76, s * 1.28)); }
    /* 커튼 */
    const curM = M(0xe7c9a0, { r: .9 }); for (const s of [-1, 1]) for (const [x0, x1] of [[-3.85, -2.45], [-1.75, -.35], [.35, 1.75], [2.45, 3.85]]) for (const x of [x0 + .08, x1 - .08]) CAR.add(at(box(.14, 1.0, .05, curM), x, 1.4, s * (HZ - .08)));
    /* 선반·선물 상자 (선반 6개 × 4개) */
    const giftCols = [0xe53935, 0x1e88e5, 0xfdd835, 0x43a047, 0x8e24aa, 0xfb8c00]; const ribbonM = M(0xffffff, { r: .5 });
    const racks = []; SEED = 77;
    for (const s of [-1, 1]) for (const rx of [-3.1, 0, 3.1]) { const rk = new THREE.Group(); rk.position.set(rx, 1.98, s * 1.2); CAR.add(rk); racks.push(rk);
      for (const z of [-.2, .2]) rk.add(at(box(1.8, .03, .03, frameM), 0, 0, z)); for (let i = 0; i < 7; i++) rk.add(at(box(.02, .02, .45, frameM), -.85 + i * .283, 0, 0)); for (const x of [-.85, .85]) rk.add(rod(c, [x, 0, s * .2], [x, .2, s * .25], .015, frameM, 5));
      for (let i = 0; i < 4; i++) { const w = .26 + rr() * .1, h = .18 + rr() * .1; const gb = new THREE.Group(); gb.position.set(-.6 + i * .4, .02 + h / 2, (rr() - .5) * .1); gb.rotation.y = (rr() - .5) * .3; rk.add(gb); gb.add(box(w, h, .26, M(giftCols[(i + (rx > 0 ? 2 : 0) + (s > 0 ? 1 : 0)) % 6], { r: .5 }))); gb.add(box(w + .005, h + .005, .04, ribbonM)); gb.add(box(.04, h + .005, .265, ribbonM)); gb.add(at(sph(.04, ribbonM, 8), 0, h / 2 + .02, 0)); } }
    const rkW = new THREE.Group(); rkW.position.set(0, 0, 1.0); CAR.add(rkW); CAR.updateMatrixWorld(true); rkW.attach(racks[4]); obj('racks', rkW, [0, .2], '선반 위 선물 상자', 2.0);
    /* 내 자리 */
    const mySeat = new THREE.Group(); mySeat.position.set(-1.65, 0, -1.0); CAR.add(mySeat); const card = label(c, .3, .16, '오늘의 주인공 자리', '#fff59d', '#c2185b', 20); card.position.set(-.27, 1.12, 0); card.rotation.y = Math.PI / 2; mySeat.add(card); mySeat.add(at(cyl(.012, .012, .1, M(0x42a5f5), 6), .02, .57, .1)); mySeat.add(at(box(.2, .01, .2, M(0xffffff, { t: true, op: 0 })), 0, .53, 0));
    obj('seat', mySeat, [-1.65, -.05], '창가 자리', 1.6);
    /* 귤 봉지(헛다리) */
    const mand = new THREE.Group(); mand.position.set(3.15, .78, -1.25); CAR.add(mand); for (let i = 0; i < 5; i++) mand.add(at(sph(.055, M(0xff9800, { r: .6 }), 10), (i % 3 - 1) * .08, .05 + Math.floor(i / 3) * .07, (i % 2) * .06)); mand.add(at(box(.3, .16, .2, M(0xff5252, { t: true, op: .35 })), 0, .08, .02));
    const mdW = new THREE.Group(); mdW.position.set(3.15, 0, -1.0); CAR.add(mdW); CAR.updateMatrixWorld(true); mdW.attach(mand); obj('mandarin', mdW, [3.15, -.1], '귤 봉지', 1.6);
    /* 스피커 */
    const spk = new THREE.Group(); spk.position.set(1.05, 2.5, 0); CAR.add(spk); spk.add(at(cyl(.16, .16, .05, M(0xdddddd, { r: .4 }), 18), 0, 0, 0)); const grill = at(cyl(.12, .12, .01, M(0x555555, { r: .6 }), 18), 0, -.03, 0); spk.add(grill);
    obj('speaker', spk, [1.05, 0], '안내 방송 스피커', 1.4);
    /* 앞 칸막이(기관실 문) */
    const partM = M(0xd9ccb0, { r: .6 });
    CAR.add(at(box(.08, CH + .5, HZ - .45, partM), PX, (CH + .5) / 2, -(HZ + .45) / 2)); CAR.add(at(box(.08, CH + .5, HZ - .45, partM), PX, (CH + .5) / 2, (HZ + .45) / 2)); CAR.add(at(box(.08, .6, .9, partM), PX, 2.25, 0));
    const cdoor = new THREE.Group(); cdoor.position.set(PX - .02, 0, 0); CAR.add(cdoor); const cdP = new THREE.Group(); cdoor.add(cdP);
    cdP.add(at(box(.05, 1.95, .9, M(0x8a5a36, { r: .6 })), 0, .98, 0)); cdP.add(at(box(.055, .45, .5, M(0x22303c, { r: .2, t: true, op: .7 })), 0, 1.5, 0));
    const dl2 = at(box(.12, .22, .16, M(0xc9a227, { r: .3, m: .6 })), .07, 1.05, -.3); cdP.add(dl2); for (const k of [-1, 1]) { const dd = at(cyl(.04, .04, .03, M(0x333333), 12), .14, 1.05 + k * .05, -.3); dd.rotation.z = Math.PI / 2; cdP.add(dd); }
    const nt2 = screen(c, .24, .3, 80, 100, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e91e63'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(8, 18 + i * 18); g.quadraticCurveTo(40, 12 + i * 18, 72, 18 + i * 18); g.stroke(); } g.fillStyle = '#ffca28'; g.beginPath(); g.arc(62, 86, 8, 0, 7); g.fill(); }); nt2.position.set(.04, 1.5, .25); nt2.rotation.y = Math.PI / 2; cdP.add(nt2);
    const csign = label(c, .8, .16, '기관실', '#37474f', '#fff', 30); csign.position.set(PX + .05, 2.2, 0); csign.rotation.y = Math.PI / 2; CAR.add(csign);
    obj('cabdoor', cdoor, [-4.7, 0], '기관실 문', 1.7);
    const lmap = new THREE.Group(); lmap.position.set(PX + .05, 1.55, .95); lmap.rotation.y = Math.PI / 2; CAR.add(lmap); lmap.add(screen(c, .78, .5, 200, 128, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); TXT(g, '노선도', w / 2, 18, 18, '#2e6b4f'); g.fillStyle = '#2e6b4f'; g.fillRect(14, 62, w - 28, 6); for (let i = 0; i < 6; i++) { g.fillStyle = i === 0 ? '#ffcc80' : i === 5 ? '#f48fb1' : '#fff'; g.beginPath(); g.arc(18 + i * 33, 65, 8, 0, 7); g.fill(); g.strokeStyle = '#2e6b4f'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#333'; g.font = '14px Jua, sans-serif'; g.textAlign = 'center'; g.fillText(i === 0 ? '단풍' : i === 5 ? '자두' : '?', 18 + i * 33, 94); } }));
    obj('linemap', lmap, [-4.7, .4], '1호차 노선도', 1.5);
    /* 뒤 통로 문(2호차) + 2호차 입구 */
    const gwd = new THREE.Group(); gwd.position.set(7.62, 0, 0); CAR.add(gwd);
    CAR.add(at(box(.08, CH + .5, HZ - .45, partM), CX1, (CH + .5) / 2, -(HZ + .45) / 2)); CAR.add(at(box(.08, CH + .5, HZ - .45, partM), CX1, (CH + .5) / 2, (HZ + .45) / 2)); CAR.add(at(box(.08, .6, .9, partM), CX1, 2.25, 0));
    const gwP = new THREE.Group(); gwd.add(gwP); gwP.add(at(box(.05, 1.95, .9, M(0x8a5a36, { r: .6 })), .1, .98, 0)); gwP.add(at(box(.055, .45, .5, M(0xffb3c8, { e: 0xff7aa0, ei: .5 })), .09, 1.5, 0));
    const kp = screen(c, .5, .34, 160, 108, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); TXT(g, '공사 중!', w / 2, 30, 30, '#e53935'); TXT(g, '절대 들어오지 마시오', w / 2, 74, 18, '#333'); }); kp.position.set(.06, 1.0, 0); kp.rotation.y = -Math.PI / 2; gwP.add(kp);
    gwP.add(rod(c, [.05, .02, .15], [-.5, .01, .3], .006, M(0xf06292), 4)); gwP.add(at(sph(.03, M(0xf06292), 6), -.5, .02, .3));
    const pink = new THREE.Group(); pink.position.set(CX1, 0, 0); CAR.add(pink); const pm = M(0xffc1d6, { r: .8, side: THREE.BackSide }); pink.add(at(box(2.4, 2.4, 2.6, pm), 1.25, 1.2, 0)); const bn = label(c, 1.3, .3, '♥ 생일 축하해 ♥', '#ff80ab', '#fff', 30); bn.position.set(2.3, 2.0, 0); bn.rotation.y = -Math.PI / 2; pink.add(bn); for (let i = 0; i < 6; i++) { const bl = balloon(c, [0xff5252, 0xffeb3b, 0x40c4ff, 0x69f0ae, 0xe040fb, 0xffab40][i], .7); bl.position.set(1.2 + (i % 3) * .4, 1.2, -1.0 + i * .4); pink.add(bl); } const pL = new THREE.PointLight(0xff9fc0, 2.5, 5, 1.3); pL.position.set(1.4, 1.8, 0); pink.add(pL);
    obj('gangway', gwd, [6.7, 0], '2호차 통로 문', 1.7);
    /* ----- 기관실 ----- */
    const cab = new THREE.Group(); CAR.add(cab);
    cab.add(at(box(.1, .9, HZ * 2, M(0x9b2d2b)), CX0 + .05, .45, 0)); cab.add(at(box(.1, .6, HZ * 2, M(0xd9ccb0)), CX0 + .05, 2.3, 0)); cab.add(at(box(.1, 1.1, .2, M(0x333333)), CX0 + .05, 1.45, 0));
    for (const s of [-1, 1]) { const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.05), new THREE.MeshBasicMaterial({ color: 0xd8ecf5, transparent: true, opacity: .08, side: THREE.DoubleSide, depthWrite: false })); ws.position.set(CX0 + .06, 1.45, s * .7); ws.rotation.y = Math.PI / 2; cab.add(ws); const wp = rod(c, [CX0 + .12, 1.0, s * .7], [CX0 + .12, 1.6, s * .55], .012, M(0x111111), 4); cab.add(wp); }
    const desk = new THREE.Group(); desk.position.set(-7.32, 0, 0); cab.add(desk); desk.add(at(box(.6, .95, HZ * 2 - .1, M(0x4a5560, { r: .6 })), 0, .48, 0)); const top3 = at(box(.62, .06, HZ * 2 - .1, M(0x2f3740, { r: .5 })), 0, .98, 0); top3.rotation.z = -.25; desk.add(top3);
    const gauge = (z, txt, col2) => { const gg = screen(c, .26, .26, 96, 96, (g, w, h) => { g.fillStyle = '#111'; g.beginPath(); g.arc(48, 48, 46, 0, 7); g.fill(); g.strokeStyle = '#eee'; g.lineWidth = 3; g.beginPath(); g.arc(48, 48, 38, 2.4, 7.0); g.stroke(); for (let i = 0; i < 9; i++) { const a = 2.4 + i * .575; g.beginPath(); g.moveTo(48 + Math.cos(a) * 30, 48 + Math.sin(a) * 30); g.lineTo(48 + Math.cos(a) * 38, 48 + Math.sin(a) * 38); g.stroke(); } g.strokeStyle = col2; g.lineWidth = 4; g.beginPath(); g.moveTo(48, 48); g.lineTo(48 + Math.cos(3) * 30, 48 + Math.sin(3) * 30); g.stroke(); TXT(g, txt, 48, 72, 14, '#ccc'); }, { transparent: true }); gg.position.set(.02, 1.13, z); gg.rotation.set(0, Math.PI / 2, 0); gg.rotateX(-.25); desk.add(gg); };
    gauge(-1.0, '속도', '#ff5252'); gauge(.95, '공기', '#69f0ae');
    for (let i = 0; i < 6; i++) desk.add(at(cyl(.025, .025, .03, M([0xe53935, 0x43a047, 0xfdd835, 0x1e88e5, 0xffffff, 0xfb8c00][i], { e: [0xe53935, 0x43a047, 0xfdd835, 0x1e88e5, 0xffffff, 0xfb8c00][i], ei: .5 }), 10), .2, 1.03, -.35 + i * .14));
    const rsc = screen(c, .5, .34, 200, 136, (g, w, h) => { g.fillStyle = '#0d1b2a'; g.fillRect(0, 0, w, h); TXT(g, '노선을 입력하세요', w / 2, 40, 22, '#80deea'); TXT(g, '단풍 → ? → 자두', w / 2, 90, 22, '#fff'); });
    const rG = new THREE.Group(); rG.position.set(-7.12, 1.25, 0); cab.add(rG); rsc.rotation.y = Math.PI / 2; rsc.rotateX(-.35); rG.add(rsc); rG.add(at(box(.04, .4, .56, M(0x222222)), -.04, 0, 0));
    obj('route', rG, [-6.6, 0], '노선 지도 화면', 1.4);
    const thr = new THREE.Group(); thr.position.set(-7.1, 1.0, -.72); cab.add(thr); thr.add(at(box(.24, .1, .24, M(0x37474f)), 0, 0, 0)); const hnd = new THREE.Group(); hnd.position.set(0, .05, 0); thr.add(hnd); hnd.add(at(cyl(.025, .025, .3, M(0xb0bec5, { m: .5, r: .3 }), 8), 0, .15, 0)); hnd.add(at(sph(.055, M(0xd32f2f, { r: .4 }), 10), 0, .32, 0)); hnd.rotation.z = .5;
    const thL = label(c, .4, .1, '출발 레버', '#ffd600', '#222', 22); thL.position.set(.13, .02, 0); thL.rotation.y = Math.PI / 2; thr.add(thL);
    obj('throttle', thr, [-6.6, -.3], '출발 레버', 1.3);
    const dseat = new THREE.Group(); dseat.position.set(-6.45, 0, -.88); cab.add(dseat); dseat.add(at(cyl(.05, .06, .45, frameM, 8), 0, .23, 0)); dseat.add(at(box(.45, .1, .45, M(0x3e2723, { r: .7 })), 0, .5, 0)); dseat.add(at(box(.1, .55, .45, M(0x3e2723, { r: .7 })), .22, .8, 0));
    const capG = new THREE.Group(); capG.position.set(0, .58, 0); dseat.add(capG); const cm2 = M(0x1f2a44, { r: .6 }); capG.add(at(cyl(.2, .18, .1, cm2, 20), 0, .05, 0)); capG.add(at(cyl(.215, .2, .03, cm2, 20), 0, .11, 0)); capG.add(at(cyl(.182, .182, .035, M(0xffc107, { r: .3, m: .3 }), 20), 0, .02, 0)); const brim = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .015, 16, 1, false, -Math.PI / 2, Math.PI), M(0x111111)); brim.position.set(-.1, .0, 0); brim.rotation.y = Math.PI / 2; capG.add(brim);
    obj('cap', dseat, [-6.4, -.3], '운전석', 1.1);
    const cabL = new THREE.PointLight(0xfff0d4, 1.6, 3.5, 1.4); cabL.position.set(-6.6, 2.2, 0); cab.add(cabL);
    /* ----- 생일 손님들 ----- */
    const party = {}; const hats = ['#ec407a', '#42a5f5', '#ffca28', '#66bb6a', '#ab47bc'];
    party.ghost = person(c, { s: .74, top: 0xffb74d, bot: 0x5c6bc0, hair: 0x3e2723, bob: true, party: '#ff7043', skin: 0xf6d2b0 });
    party.k1 = person(c, { s: .72, top: 0xef5350, skirt: 0x7e57c2, hair: 0x2b1b12, pony: 0xff4081, party: hats[1] });
    party.k2 = person(c, { s: .75, top: 0x26a69a, bot: 0x37474f, hair: 0x1c1815, party: hats[2], glasses: true });
    party.k3 = person(c, { s: .71, top: 0xffee58, skirt: 0x42a5f5, hair: 0x3b2314, bob: true, party: hats[3] });
    party.k4 = person(c, { s: .76, top: 0x5c6bc0, bot: 0x6d4c41, hair: 0x1c1815, party: hats[4] });
    party.teacher = person(c, { s: 1.0, top: 0xa1887f, skirt: 0x455a64, hair: 0x2b1b12, bob: true, glasses: true, sock: 0x37474f, shoe: 0x3e2723 });
    party.gpa = person(c, { s: .98, cap: 0x1f2a44, top: 0x24324f, bot: 0x24324f, buttons: true, grey: true, beard: 0xdcdcdc, hair: 0x9e9e9e, shoe: 0x222222 });
    for (const k in party) { const p = party[k]; p.g.position.set(9.4, 0, 0); p.g.rotation.y = -Math.PI / 2; CAR.add(p.g); p.g.visible = false; }
    const ck = cake(c); ck.g.position.set(0, 1.04, .55); ck.g.scale.setScalar(.9); party.ghost.inner.add(ck.g); party.ghost.arms.forEach(p => { p.rotation.x = -1.2; });
    const sheet = ghostSheet(c); sheet.scale.setScalar(1.05); party.ghost.g.add(sheet);
    ['k1', 'k2', 'k3', 'k4'].forEach((k, i) => { const bl = balloon(c, [0xff5252, 0xffeb3b, 0x40c4ff, 0x69f0ae][i], .95); bl.position.set(i % 2 ? -.25 : .25, .95, .05); party[k].g.add(bl); party[k].arms[1].rotation.z = -.9; });
    party.gpa.arms[1].rotation.z = -2.6;
    const ban = label(c, .9, .26, '생일 축하해!', '#fff59d', '#d81b60', 30); ban.position.set(0, 1.42, .38); party.teacher.g.add(ban); party.teacher.arms.forEach(p => { p.rotation.x = -1.3; });
    /* 색종이 */
    const conf = []; const cfC = [0xff5252, 0xffeb3b, 0x40c4ff, 0x69f0ae, 0xe040fb, 0xffab40]; SEED = 99;
    for (let i = 0; i < 70; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.05, .03), new THREE.MeshBasicMaterial({ color: cfC[i % 6], side: THREE.DoubleSide })); p.userData = { x: -2.6 + rr() * 3.2, z: (rr() - .5) * 2.2, v: .35 + rr() * .4, w: rr() * 6, d: rr() * 1.5 }; p.visible = false; CAR.add(p); conf.push(p); }
    return { OUT, ST, CAR, sky, skyDay: sky.material.map, nightSky, mtn, sun, moon, hemi, amb, dl, cdP, gwP, hnd, rsc, party, ck, sheet, conf, fans, carLights };
  },
  objects: {
    cabdoor(a) {
      const r = a.refsOf(1);
      if (a.flag('cabOpen')) { a.toast('기관실 문이 열려 있어요. 안으로 들어가 봐요!', 1800); return; }
      a.lock({ type: 'dial', title: '기관실 문 다이얼 자물쇠', intro: '<div class="paper" style="line-height:1.7">🎈 기관실 문 번호는 <b>선반 위 선물 상자</b>가 모두 몇 개인지야! 상자는 선반마다 <b>4개씩</b> 올려 두었지. 킥킥.<br><span style="float:right">— 노을 유령 👻⭐</span><br></div><p class="small">두 자리 수를 맞춰요. 왼쪽이 십의 자리, 오른쪽이 일의 자리예요.</p>',
        wheels: [['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']], answer: ['2', '4'], no: '꿈쩍도 안 해요. 선반이 모두 몇 개인지 양쪽을 다 세고, 4씩 몇 묶음인지 생각해 봐요.',
        ok: '딸깍! 기관실 문이 스르르 열렸어요.', onSolve: () => { a.setFlag('cabOpen'); a.done('cabdoor'); if (r) r.ce = 0; } });
    },
    racks(a) { a.setFlag('racks'); a.look('선반 위 선물 상자', '<p>창문 위 선반마다 예쁘게 포장한 상자가 <b>4개씩</b> 놓여 있어요. 선반은 양쪽 창문 위에 있어요.</p><p>상자마다 이름표가 붙어 있어요: <b>“오늘의 주인공에게 🎁”</b><br>누구에게 주는 선물일까요?</p>', 'racks'); },
    seat(a) { a.setFlag('seat'); a.toast('창가 자리에 <b>“오늘의 주인공 자리”</b> 이름표가 붙어 있어요. 의자 위에는 파란 생일 초가 하나… 누가 놓아 둔 걸까요?', 3000); },
    mandarin(a) { a.toast('귤 한 봉지예요. 새콤달콤해 보이지만 지금은 먹을 때가 아니에요.', 2000); },
    speaker(a) { a.setFlag('speaker'); a.toast('딩동댕~ “이 열차는 자두 마을까지 가는 생, 생일… 아, 아니! <b>막차</b>입니다. 쿨럭!” 어디서 많이 들어 본 목소리예요.', 3600); },
    gangway(a) {
      const r = a.refsOf(1); if (r) r.gw = (r.gw || 0) + 1;
      if (r && r.gw > 1) { a.toast('문이 안쪽에서 잠겨 있어요. 귀를 대 보니… “쿨럭!” 할아버지 기침 소리 같은 게 들렸어요!', 2800); return; }
      a.setFlag('gangway'); a.toast('2호차로 가는 문이에요. 크레파스 글씨: “<b>공사 중! 절대 들어오지 마시오</b>” 문 너머에서 “킥킥… 쉿!” 소리가 나고, 문 밑으로 <b>풍선 끈</b>이 삐죽 나와 있어요.', 3800);
    },
    linemap(a) { a.setFlag('linemap'); a.look('1호차 노선도', `${lineSVG2()}<p>노선도의 역 이름이 지워졌어요. 그 옆에 크레파스 낙서가 있어요.</p><p class="paper">“역 이름은 <b>끝말잇기</b>로 이어져! 기관실 노선 지도에서 집에 가는 길을 찾아. — 노을 유령 👻”</p>`, 'linemap'); },
    route(a) {
      const r = a.refsOf(1);
      if (!a.flag('cabOpen')) { a.toast('기관실 문이 잠겨 있어요.', 1600); return; }
      if (a.flag('routeOK')) { a.toast('노선 입력 완료: 단풍 → 풍선 → 선물 → 물감 → 감자 → 자두 마을', 2400); return; }
      a.lock({ type: 'dir', title: '기관실 노선 지도', intro: `${mapSVG()}<p>노을 유령: “<b>끝말잇기</b>로 이어지는 역만 따라가면 우리 마을 <b>자두</b>에 도착해! 앞 역 이름의 <b>끝 글자</b>로 시작하는 옆 역으로 한 칸씩 가.”</p><p class="small">출발은 🚂 단풍역. 한 칸 갈 때마다 화살표를 하나씩 눌러요.</p>`,
        answer: ['right', 'up', 'right', 'up', 'right'], no: '길이 끊겼어요! 앞 역의 끝 글자로 시작하는 역인지 하나씩 확인해 봐요.',
        ok: '삐— 노선 입력 완료! 자두 마을까지 가는 길이 정해졌어요.', onSolve: () => { a.setFlag('routeOK'); a.done('route'); if (r && r.rsc) redraw(r.rsc.material.map, (g, w, h) => { g.fillStyle = '#0d1b2a'; g.fillRect(0, 0, w, h); TXT(g, '노선 입력 완료 ✔', w / 2, 34, 22, '#69f0ae'); TXT(g, '단풍→풍선→선물', w / 2, 76, 20, '#fff'); TXT(g, '→물감→감자→자두', w / 2, 108, 20, '#fff'); }); } });
    },
    throttle(a) {
      const r = a.refsOf(1);
      if (!a.flag('cabOpen')) { a.toast('기관실 문이 잠겨 있어요.', 1600); return; }
      if (a.flag('go')) return;
      if (!a.flag('routeOK')) { a.toast('출발 레버예요. <b>노선 지도</b>에 가는 길을 먼저 입력해야 움직여요.', 2400); return; }
      a.setFlag('go'); ['cabdoor', 'racks', 'seat', 'speaker', 'gangway', 'linemap', 'route', 'throttle', 'cap'].forEach(k => a.done(k)); a.good(); if (r) { r.fe = 0; }
      a.toast('빠아앙~! 출발 레버를 당기자 막차가 덜컹, 움직이기 시작했어요!', 3000);
      setTimeout(() => a.toast('♪ 생일 축하합니다~ 생일 축하합니다~ ♪ 어? 뒤쪽 2호차에서 노랫소리가 들려요!', 3600), 4500);
      setTimeout(() => a.toast('하늘: “짜잔~! 노을 유령은 바로 나야! 생일 축하해!” 친구들: “생일 축하해~!” 🎉', 3400), 11000);
      setTimeout(() => a.toast('선생님: “우리 반 친구들이 너를 위해 <b>생일 방탈출</b>을 준비했단다. 아까는 많이 서운했지?”', 3500), 14300);
      setTimeout(() => a.toast('역장 할아버지: “허허, 자는 척하느라 혼났구먼! 꼬마 기관사, 운전 솜씨가 훌륭하구나.”', 3400), 17600);
      setTimeout(() => a.toast('덜컹덜컹… 터널을 빠져나오자 밤하늘에 별이 가득해요! 저 멀리 우리 동네 <b>자두 마을</b> 불빛이 반짝여요.', 3600), 21000);
      setTimeout(() => a.toast('소원을 빌고… 후~! 촛불을 껐어요. 서운했던 마음이 사르르 녹았어요. 💛', 3400), 25400);
      setTimeout(() => a.win(), 29000);
    },
    cap(a) { if (!a.flag('cabOpen')) { a.toast('기관실 문이 잠겨 있어요.', 1600); return; } a.setFlag('cap'); a.toast('운전석에 <b>역장 모자</b>가 놓여 있어요. 역무실 모자걸이에 없던 바로 그 모자예요! 할아버지가 여기 다녀가셨나 봐요.', 3200); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.CAR) return; const S = a.S;
    r.fans.forEach((f, i) => { f.rotation.y += dt * (2.5 + i); });
    const go = a.flag('go');
    if (!go) { r.t2 = (r.t2 || 0) + dt; if (r.t2 > 4.5 && !a.flag('ann')) { a.setFlag('ann'); a.toast('딩동댕~ “이 열차는 자두 마을까지 가는 생, 생일… 아, 아니! <b>막차</b>입니다. 쿨럭!”', 3600); }
      if (S && !a.flag('cabOpen') && S.x < PX + .45) S.x = PX + .45; }
    const co = a.flag('cabOpen'); if (co) { if (r.ce === undefined) r.ce = 99; r.ce += dt; } r.cdP.position.z = co ? -sm(r.ce, 0, .9) * .92 : 0;
    if (!go) { r.OUT.position.x = -CAR1X; r.party.ghost.g.visible = false; return; }
    if (r.fe === undefined) r.fe = 99; r.fe += dt; const e = r.fe;
    r.hnd.rotation.z = .5 - sm(e, 0, .5) * 1.1;
    const d = distAt(e); r.OUT.position.x = -CAR1X + d; r.CAR.position.y = d > .1 ? Math.sin(e * 13) * .006 + Math.sin(e * 3.1) * .004 : 0;
    /* 터널·밤 */
    const xc = -3.15 + CAR1X - d; const tin = sm(-xc, -TUN0 - 2, -TUN0 + 3), tout = sm(-xc, -TUN1 - 1, -TUN1 + 4), dark = tin * (1 - tout), night = tout;
    if (night > 0 && r.sky.material.map !== r.nightSky) { r.sky.material.map = r.nightSky; r.sky.material.needsUpdate = true; }
    if (night === 0 && r.sky.material.map !== r.skyDay) { r.sky.material.map = r.skyDay; r.sky.material.needsUpdate = true; }
    r.sun.visible = night === 0; r.moon.visible = night > 0; r.mtn.material.color.setScalar(1 - .75 * Math.max(dark, night));
    r.hemi.intensity = .9 * (1 - dark) * (1 - night) + .38 * night; r.hemi.color.setHex(night > 0 ? 0x8090c8 : 0xffd9b4); r.dl.intensity = 1.5 * (1 - Math.max(dark, night)) + .35 * night; r.amb.intensity = .3 * (1 - dark) + .05;
    /* 카메라 */
    const [cx, cz, cy, cp] = camAt(e); r.cam = { x: cx, z: cz, yaw: cy, pitch: cp };
    if (S) { S.x = cx; S.z = cz; S.yaw = cy; S.pitch = cp; }
    /* 2호차 문·손님들 */
    r.gwP.position.z = sm(e, 6.0, 6.9) * .9;
    PARTY.forEach(([k, tx, tz], i) => { const p = r.party[k]; const t0 = 6.2 + i * .4; const tt2 = e - t0; p.g.visible = tt2 > 0; if (tt2 <= 0) return; const x0 = 9.4, dist = x0 - tx; const walk = Math.min(dist, tt2 * 2.6); const x = x0 - walk; const side = sm(walk, dist - .6, dist); p.g.position.set(x, 0, tz * side); p.g.rotation.y = -Math.PI / 2; const moving = walk < dist; p.inner.position.y = moving ? Math.abs(Math.sin(tt2 * 10)) * .03 : Math.abs(Math.sin(e * 4 + i)) * .025 * (e > 9.5 ? 1 : 0); if (k !== 'ghost' && k !== 'teacher') p.arms[0].rotation.x = moving ? Math.sin(tt2 * 10) * .5 : Math.sin(e * 5 + i) * .3; if (k === 'gpa') p.arms[1].rotation.x = Math.sin(e * 6) * .4; });
    const lift = sm(e, 10.6, 11.5); r.sheet.position.y = lift * 1.4; r.sheet.scale.setScalar(1.05 * (1 - lift * .9)); r.sheet.visible = lift < .98;
    r.conf.forEach((p, i) => { const u = p.userData; const t = e - 10.8 - u.d * .4; p.visible = t > 0 && t < 7; if (!p.visible) return; p.position.set(u.x + Math.sin(t * 2 + u.w) * .15, 2.35 - t * u.v, u.z + Math.cos(t * 1.7 + u.w) * .12); p.rotation.set(t * 3 + u.w, t * 2, 0); if (p.position.y < .05) p.visible = false; });
    const blown = e > 25.6; r.ck.flames.forEach(f => { f.visible = !blown; f.material.opacity = .85 + Math.sin(tt * 20 + f.position.x * 40) * .15; }); r.ck.L.intensity = blown ? 0 : 1.6;
    if (e > 31 && !a.flag('won2')) { a.setFlag('won2'); a.win(); }
  },
};
/* ================= 내보내기 ================= */
export default {
  id: 'g2-train-3d', title: '단풍역의 마지막 기차', emoji: '🚂', subtitle: '2학년 · 수학 · 국어 · 통합', grade: 2, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffcc80', night: '#231a2e', panel: 'rgba(38,28,44,.93)', box1: '#9b2d2b', box2: '#6d1f1e', line: 'rgba(255,204,128,.45)' },
  story: '<p>오늘은 내 <b>생일</b>이에요. 그런데 단풍역으로 가을 체험 학습을 온 오늘, 친구들도 선생님도 생일 이야기는 한마디도 안 했어요. 짝꿍 <b>하늘</b>이는 나만 보면 킥킥 웃고 도망가고요. 조금… 서운했어요.</p><p>돌아가는 막차를 기다리다 화장실에 다녀왔어요. 그런데 나와 보니 <b>대합실이 텅 비었어요!</b> 해는 뉘엿뉘엿 지고, 역장 할아버지는 쿨쿨 주무시고, 개찰구에는 이상한 쪽지가 붙어 있어요.</p><p>막차를 타고 집에 돌아가야 해요! 물건을 찾으면 소지품에서 <b>골라서</b> 써요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>노을 유령의 정체는 짝꿍 <b>하늘</b>이었어요! 텅 빈 역도, 수상한 쪽지도 모두 우리 반이 준비한 <b>생일 깜짝 방탈출</b>이었지요. 자는 척하던 역장 할아버지도 한편이었어요.</p><p>별이 가득한 밤, 막차는 친구들의 노랫소리를 싣고 우리 마을 <b>자두 마을</b>로 달려가요. “생일 축하해!” 🎂🚂✨</p>',
  titles: ['🏆 최고의 꼬마 기관사', '🚂 막차의 주인공', '🎈 노을 유령 탐정', '🍁 단풍역 손님'],
  items: {
    ticket: { n: '막차 기차표', e: '🎫', d: '「단풍 → 자두 마을 · 2047 열차」 막차 기차표예요. 개찰구에 대면 열려요.' },
    key: { n: '신호 상자 열쇠', e: '🔑', d: '쇠 바구니 밑에서 나온 열쇠예요. 승강장 신호 상자를 열 수 있어요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
