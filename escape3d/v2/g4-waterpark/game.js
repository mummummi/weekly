/* 4학년 「한밤의 워터파크와 꾸르륵 괴물」 — 방 3개 (탈의실 ↔ 파도풀 돔은 자유롭게 오가기 → 슬라이드 타워 꼭대기는 한 방향 → 용오름 슬라이드를 타고 바깥 풀로 탈출)
   4학년 우리 반 ‘생존 수영 교실’ 날, 파도섬 워터파크. “밤마다 파도풀 바닥을 꾸르륵 기어다니며 아이들이 잃어버린 물건을 꿀꺽 삼키는 괴물이 산대!”
   탈의실 휴게 의자에서 잠들었다 깨 보니 밤 9시 반, 불 꺼진 워터파크(돔 밤 잠금은 아침 7시에 풀림). 무전기 속 ‘구조대장 파도’가 길을 알려 줘요.
   탈의실(14×9 m 타일 방, 큰 유리창 너머 파도풀): 입장권(사물함 147번) → 사물함 찾기(147 ÷ 24 = 6 … 3 → 7줄 3칸) → 물안경
     분실물 막대그래프(눈금 한 칸 2개, 토 38 + 일 34 = 72) → 분실물 보관함 → 바람 빠진 튜브 / 물놀이 안전 차례 → 샤워실 지나 파도풀로
   파도풀 돔(지름 32 m 지오데식 유리 돔, 밤, 물속 조명): 물안경을 골라 물속 바닥 보기(숨은 단서: 삼각형 65°·45°·?) → 로봇 호출 번호 70
     → 괴물 = 청소 로봇 꾸르릉 3호 → 혼합물 분리 장치(체·자석·증발·거름) → 구조대 카드 / 구조대 의자의 발 펌프 + 바람 빠진 튜브 = 빵빵한 튜브
   슬라이드 타워 꼭대기(15 m 바깥 전망대, 돔과 바깥 풀이 내려다보임): 물길 밸브(평행·수직) → 생존 수영 시험 → 용오름 슬라이드 → 바깥 풀에 풍덩, 엄마와 경비 아저씨
   반전 ① 꾸르륵 괴물 = 밤마다 바닥을 청소하며 잃어버린 물건을 모아 두던 청소 로봇(빛나는 눈 = 전조등)
   반전 ② 무전기 속 구조대장 = 바로 그 청소 로봇(계단을 못 올라가서 나에게 부탁)
   교과: 수학(나눗셈 몫과 나머지 / 막대그래프 눈금 / 삼각형 세 각의 합 / 수직과 평행 / 소수 비교) · 과학(혼합물의 분리) · 체육(물놀이 안전·생존 수영) */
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
function skySphere(c, tex, r = 56) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; return m; }
function snowTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#f3f7fa'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${rr() < .5 ? '170,190,210' : '255,255,255'},${.15 + rr() * .3})`; g.fillRect(rr() * w, rr() * h, 2, 2); } for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(190,205,222,.18)'; g.beginPath(); g.ellipse(rr() * w, rr() * h, 20 + rr() * 30, 6 + rr() * 8, rr() * 3, 0, 7); g.fill(); } }, rep); }
const SV = (vb, w, inner, bg = '#fffdf6') => `<svg viewBox="${vb}" width="${w}" style="max-width:100%;display:block;margin:6px auto;background:${bg};border-radius:10px">${inner}</svg>`;
function snowPine(c, h) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(at(cyl(h * .03, h * .05, h * .3, M(0x5d4037, { r: .9 }), 6), 0, h * .15, 0)); const gm = M(0x2f5a3a, { r: .85 }), sm2 = M(0xf6fafc, { r: .7 });
  for (let i = 0; i < 4; i++) { const r = h * (.3 - i * .06), y = h * (.25 + i * .18); const cn = new THREE.Mesh(new THREE.ConeGeometry(r, h * .3, 9), gm); cn.position.y = y + h * .15; g.add(cn); const sn = new THREE.Mesh(new THREE.ConeGeometry(r * .82, h * .12, 9), sm2); sn.position.y = y + h * .24; g.add(sn); } return g; }
function railing(c, len, h, m, n) { const { THREE, box, at } = c; const g = new THREE.Group(); g.add(at(box(len, .08, .1, m), 0, h, 0)); const k = n || Math.max(2, Math.round(len / .35)); for (let i = 0; i <= k; i++) g.add(at(box(.04, h, .04, m), -len / 2 + len * i / k, h / 2, 0)); return g; }
function frameBox(c, w, h, tex, fcol = 0x6d4c41) { const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(at(box(w + .1, h + .1, .04, M(fcol, { r: .6 })), 0, 0, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { r: .85, map: tex })); p.position.z = .025; g.add(p); return g; }
function heroesOf(r) { const sc = r.P && r.P.parent; if (!sc || !sc.isScene) return []; if (!r._hs) r._hs = sc.children.filter(o => o.isGroup && (o.userData.legs || (o.children[0] && o.children[0].material && o.children[0].material.alphaTest > 0))); return r._hs; }
function camApply(r, a, cam, lift = 0) {
  const S = a.S, hasS = S && typeof S.x === 'number', C = r.camR; const third = heroesOf(r).some(h => h.visible);
  if (cam) { r.cam = { x: cam.x, z: cam.z, yaw: cam.yaw, pitch: cam.pitch, y: 1.45 + lift }; if (hasS) { S.x = cam.x; S.z = cam.z; S.yaw = cam.yaw; S.pitch = cam.pitch; } if (C && !third) { C.position.x = cam.x; C.position.z = cam.z; C.rotation.set(cam.pitch, cam.yaw, 0); } }
  else r.cam = undefined;
  if (lift) { if (C) C.position.y += lift; for (const h of heroesOf(r)) if (h.visible) h.position.y += lift; }
}
function fader(c) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.visible = false; return m; }
function fadeTo(r, op) { const f = r.fade; if (!f) return; f.material.opacity = op; f.visible = op > .01; if (r.camR) f.position.copy(r.camR.position); }
/* ===================== A25 공통: 글·그림·텍스처·모델 ===================== */
const JUA = 'font-family="Jua, sans-serif"';
const RADIO = (html) => `<div class="paper" style="background:#e1f5fe;border:2px solid #29b6f6;line-height:1.8;text-align:left">📻 ${html}</div>`;
const T = s => s === 'goggles' ? null : s;
/* 돔 중심 기준 좌표: 돔 반지름 16, 슬라이드 타워 중심 TW (돔 밖 동쪽) */
const DOME = { R: 16, pool: 14.3, edge: -1.5 };
const TW = { x: 19.5, z: 3.5, H: 15 };
const TRI = { A: [-6, -6], B: [6, -6], C: [-2.18, -14.18] };
const PALMS = [[-9, 7.5, 5.2], [-12.3, 7.2, 4.6], [11.0, 4.8, 5], [12.6, 1.2, 4.4], [-4, 11, 4.8], [3.5, 11.6, 4.4]];
const poolY = z => -.45 + (z + 1.5) / 12.8 * 1.35;
/* ---------- SVG 그림 ---------- */
function ticketSVG() {
  return SV('0 0 340 150', 320, `<rect x="4" y="4" width="332" height="142" rx="12" fill="#e0f7fa" stroke="#00838f" stroke-width="3" stroke-dasharray="8 4"/><text x="170" y="34" font-size="19" ${JUA} text-anchor="middle" fill="#006064">🌊 파도섬 워터파크 입장권</text><text x="22" y="66" font-size="14" ${JUA} fill="#37474f">4학년 2반 생존 수영 교실 · 13:40</text><text x="22" y="92" font-size="14" ${JUA} fill="#37474f">이름: ○○  ·  키 1.42 m</text><rect x="22" y="104" width="150" height="32" rx="8" fill="#fff" stroke="#f57c00" stroke-width="2"/><text x="97" y="126" font-size="18" ${JUA} text-anchor="middle" fill="#e65100">사물함 147번</text><g fill="#263238">${[...Array(22)].map((_, i) => `<rect x="${196 + i * 6}" y="104" width="${i % 3 ? 2 : 4}" height="32"/>`).join('')}</g>`, '#fff');
}
function lockerGuideSVG() {
  let s = `<rect width="340" height="214" fill="#fffdf6"/><text x="170" y="26" font-size="17" ${JUA} text-anchor="middle" fill="#00695c">🔑 사물함 찾기 안내</text>`;
  s += `<g transform="translate(22,40)">`; for (let r = 0; r < 4; r++) for (let k = 0; k < 8; k++) { const n = r * 24 + k + 1; s += `<rect x="${k * 22}" y="${r * 22}" width="20" height="20" rx="3" fill="${r === 1 && k === 5 ? '#ffcc80' : '#b2ebf2'}" stroke="#4dd0e1"/><text x="${k * 22 + 10}" y="${r * 22 + 14}" font-size="8" ${JUA} text-anchor="middle" fill="#37474f">${n}</text>`; } s += `<text x="180" y="12" font-size="11" ${JUA} fill="#546e7a">… 24칸</text><text x="180" y="34" font-size="11" ${JUA} fill="#546e7a">… 48칸</text><text x="60" y="104" font-size="11" ${JUA} fill="#546e7a">⋮ 모두 8줄</text></g>`;
  s += `<text x="20" y="166" font-size="13" ${JUA} fill="#263238">· 한 줄에 <tspan fill="#d84315">24칸</tspan>씩, 줄은 <tspan fill="#d84315">위에서부터</tspan>, 칸은 <tspan fill="#d84315">왼쪽부터</tspan> 세요.</text><text x="20" y="190" font-size="13" ${JUA} fill="#263238">· 예) 30번: 30 ÷ 24 = 1 … 6 → 꽉 찬 줄 1개 다음, 2줄 6칸</text>`;
  return SV('0 0 340 214', 330, s);
}
const BARS = [['월', 14], ['화', 8], ['수', 12], ['목', 10], ['금', 16], ['토', 38], ['일', 34]];
function barSVG() {
  let s = `<rect width="340" height="250" fill="#fff"/><text x="170" y="22" font-size="15" ${JUA} text-anchor="middle" fill="#0d47a1">요일별 분실물 수 (지난주)</text>`;
  const X0 = 46, Y0 = 214, H1 = 8.6; for (let v = 0; v <= 40; v += 2) { const y = Y0 - v / 2 * H1; s += `<line x1="${X0}" y1="${y}" x2="330" y2="${y}" stroke="${v % 10 ? '#eceff1' : '#b0bec5'}"/>`; if (v % 10 === 0) s += `<text x="${X0 - 6}" y="${y + 4}" font-size="11" ${JUA} text-anchor="end" fill="#455a64">${v}</text>`; }
  s += `<text x="16" y="44" font-size="11" ${JUA} fill="#455a64">(개)</text>`;
  BARS.forEach(([d, v], i) => { const x = X0 + 14 + i * 39, h = v / 2 * H1; s += `<rect x="${x}" y="${Y0 - h}" width="24" height="${h}" fill="${i > 4 ? '#ff8a65' : '#4fc3f7'}"/><text x="${x + 12}" y="${Y0 + 18}" font-size="13" ${JUA} text-anchor="middle" fill="#263238">${d}</text>`; });
  s += `<line x1="${X0}" y1="${Y0}" x2="330" y2="${Y0}" stroke="#37474f" stroke-width="2"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="34" stroke="#37474f" stroke-width="2"/>`;
  return SV('0 0 340 250', 330, s);
}
function safetySVG() {
  const P = [['🦵', '굳은 근육으로 헤엄치면 다리에 쥐가 나요. 물 가까이 가기 <tspan fill="#d84315">전에</tspan> 몸부터 쭉쭉!'], ['💓', '찬물이 몸에 갑자기 닿으면 심장이 깜짝! 들어가기 전에 몸을 <tspan fill="#d84315">먼저 적셔요</tspan>.'], ['👀', '물에 들어가기 <tspan fill="#d84315">바로 전</tspan>, 머리카락과 눈을 지켜 주는 것을 써요.'], ['⚠️', '깊이를 모르는 물에 절대 뛰어들지 마요. <tspan fill="#d84315">발부터 천천히</tspan>!']];
  let s = `<rect width="340" height="262" fill="#e3f2fd"/><text x="170" y="26" font-size="17" ${JUA} text-anchor="middle" fill="#0d47a1">🏊 물놀이 안전 수칙</text>`;
  P.forEach(([e, t], i) => { const y = 42 + i * 54; s += `<rect x="12" y="${y}" width="316" height="48" rx="10" fill="#fff" stroke="#90caf9"/><text x="34" y="${y + 32}" font-size="22" text-anchor="middle">${e}</text><text x="58" y="${y + 20}" font-size="11.5" ${JUA} fill="#263238">${t.replace(/(.{0,30}[ .!])/, '$1</text><text x="58" y="' + (y + 38) + '" font-size="11.5" ' + JUA + ' fill="#263238">')}</text>`; });
  return SV('0 0 340 262', 330, s);
}
function triSVG() {
  return SV('0 0 340 230', 330, `<rect width="340" height="230" fill="#4fb6d6"/><g stroke="#e0f7fa" stroke-width="1" opacity=".35">${[...Array(12)].map((_, i) => `<line x1="${i * 30}" y1="0" x2="${i * 30}" y2="230"/><line x1="0" y1="${i * 22}" x2="340" y2="${i * 22}"/>`).join('')}</g><path d="M60 196 L290 196 L132 34 Z" fill="none" stroke="#fffde7" stroke-width="6" stroke-linejoin="round"/><path d="M92 196 A32 32 0 0 0 74 168" fill="none" stroke="#ffeb3b" stroke-width="3"/><text x="104" y="180" font-size="18" ${JUA} fill="#fff59d">65°</text><path d="M258 196 A32 32 0 0 1 267 172" fill="none" stroke="#ffeb3b" stroke-width="3"/><text x="214" y="182" font-size="18" ${JUA} fill="#fff59d">45°</text><text x="132" y="76" font-size="24" ${JUA} text-anchor="middle" fill="#ff8a80">?</text><text x="170" y="222" font-size="12" ${JUA} text-anchor="middle" fill="#004d61">로봇 청소 길 · 물음표 각이 호출 번호</text>`, '#4fb6d6');
}
function robotSVG() {
  return SV('0 0 340 150', 320, `<rect width="340" height="150" rx="12" fill="#fff8e1"/><ellipse cx="80" cy="96" rx="58" ry="34" fill="#ffc107"/><rect x="22" y="100" width="116" height="20" rx="6" fill="#263238"/><circle cx="62" cy="86" r="9" fill="#fffde7" stroke="#f57f17" stroke-width="3"/><circle cx="98" cy="86" r="9" fill="#fffde7" stroke="#f57f17" stroke-width="3"/><path d="M68 104 Q80 112 92 104" stroke="#263238" stroke-width="3" fill="none"/><text x="160" y="44" font-size="17" ${JUA} fill="#e65100">꾸르릉 3호</text><text x="160" y="70" font-size="12" ${JUA} fill="#37474f">수영장 바닥 청소 로봇</text><text x="160" y="92" font-size="12" ${JUA} fill="#37474f">밤 9시 ~ 아침 6시 자동 청소</text><text x="160" y="114" font-size="12" ${JUA} fill="#37474f">주운 물건 → 분실물 보관함</text><text x="160" y="136" font-size="11" ${JUA} fill="#8d6e63">말하기 기능 · 무전기 연결 ☑</text>`, '#fff8e1');
}
function swimSVG() {
  const L = [['🛟', '구명조끼는 몸에 꼭 맞게, 다리(가랑이) 끈까지 채워요.'], ['🌟', '물에 빠지면 하늘을 보고 팔다리를 쫙! 누워 뜨기로 버텨요.'], ['📢', '친구가 빠지면 뛰어들지 말고 “도와주세요!” 알리고 119!'], ['🧴', '빈 페트병·튜브처럼 물에 뜨는 것을 던져 줘요.']];
  let s = `<rect width="340" height="250" fill="#fff3e0"/><text x="170" y="26" font-size="17" ${JUA} text-anchor="middle" fill="#e65100">🛟 생존 수영, 꼭 기억해요!</text>`;
  L.forEach(([e, t], i) => { const y = 44 + i * 50; s += `<rect x="12" y="${y}" width="316" height="42" rx="10" fill="#fff" stroke="#ffcc80"/><text x="34" y="${y + 29}" font-size="21" text-anchor="middle">${e}</text><text x="56" y="${y + 26}" font-size="11.5" ${JUA} fill="#3e2723">${t}</text>`; });
  return SV('0 0 340 250', 330, s);
}
const VALVES = [['v1', '㉮', 60], ['v2', '㉯', 0], ['v3', '㉰', 90], ['v4', '㉱', 135], ['v5', '㉲', 30], ['v6', '㉳', 0]];
function valveSVG(ang, lab) {
  const a0 = -25 * Math.PI / 180, a1 = a0 - ang * Math.PI / 180, L = 34;
  const ln = (cx, cy, a, l) => `${cx - Math.cos(a) * l},${cy - Math.sin(a) * l} ${cx + Math.cos(a) * l},${cy + Math.sin(a) * l}`;
  return `<svg viewBox="0 0 96 80" width="96" height="80" style="display:block;margin:0 auto"><rect width="96" height="80" rx="8" fill="#eceff1"/><polyline points="${ln(48, 22, a0, 40)}" stroke="#ff9800" stroke-width="9" stroke-linecap="round"/><polyline points="${ln(48, 52, a1, L)}" stroke="#1e88e5" stroke-width="4" stroke-linecap="round"/><circle cx="48" cy="52" r="7" fill="#e53935" stroke="#fff" stroke-width="2"/><text x="10" y="74" font-size="12" ${JUA} fill="#37474f">${lab}</text></svg>`;
}
function heightSVG() {
  return SV('0 0 300 150', 290, `<rect width="300" height="150" rx="10" fill="#fff"/><text x="150" y="30" font-size="17" ${JUA} text-anchor="middle" fill="#c62828">🐉 용오름 슬라이드</text><text x="20" y="62" font-size="14" ${JUA} fill="#263238">· 키 <tspan fill="#c62828">1.35 m</tspan> 이상만 탈 수 있어요.</text><text x="20" y="88" font-size="14" ${JUA} fill="#263238">· 꼭 <tspan fill="#c62828">튜브</tspan>에 앉아서, 누워 타지 않기!</text><text x="20" y="114" font-size="14" ${JUA} fill="#263238">· 초록불에 출발, 끝나면 바로 풀 밖으로</text><text x="20" y="138" font-size="12" ${JUA} fill="#607d8b">(내 키 1.42 m는 1.35 m보다 커요 ✔)</text>`);
}
/* ---------- 텍스처 ---------- */
function tileTex(c, rep, base = '#f2fafc', line = '#b8d8e2', n = 8) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = `rgba(255,255,255,${rr() * .3})`; g.fillRect(i * s + 1, j * s + 1, s - 2, s - 2); } g.strokeStyle = line; g.lineWidth = 2; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); } }, rep);
}
function causticDraw(g, w, h, base, col, n = 60) {
  g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = col; g.lineWidth = 2.4;
  for (let i = 0; i < n; i++) { const x = rr() * w, y = rr() * h, r = 14 + rr() * 22, pts = []; for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2 + rr() * .3, r2 = r * (.7 + rr() * .5); pts.push([Math.cos(a) * r2, Math.sin(a) * r2]); }
    for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.beginPath(); pts.forEach(([px, py], k) => k ? g.lineTo(x + px + dx, y + py + dy) : g.moveTo(x + px + dx, y + py + dy)); g.closePath(); g.stroke(); } }
}
const waterTex = (c, rep) => c.ctex(256, 256, (g, w, h) => causticDraw(g, w, h, '#2bb3d6', 'rgba(215,252,255,.6)'), rep);
const poolFloorTex = (c, rep) => c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#5fc9e6'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 1.5; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } g.globalAlpha = .5; causticDraw(g, w, h, 'rgba(0,0,0,0)', 'rgba(255,255,255,.55)', 40); g.globalAlpha = 1; }, rep);
function lockerTex(c) {
  return c.ctex(1536, 512, (g, w, h) => { const cs = 64; for (let r = 0; r < 8; r++) for (let k = 0; k < 24; k++) { const n = r * 24 + k + 1, x = k * cs, y = r * cs; const hue = [['#4dd0e1', '#26c6da'], ['#81d4fa', '#4fc3f7'], ['#ffe082', '#ffd54f']][Math.floor(k / 8)];
      g.fillStyle = hue[(r + k) % 2]; g.fillRect(x, y, cs, cs); g.strokeStyle = '#37474f'; g.lineWidth = 3; g.strokeRect(x + 1.5, y + 1.5, cs - 3, cs - 3); g.fillStyle = 'rgba(255,255,255,.35)'; for (let s = 0; s < 3; s++) g.fillRect(x + 10, y + 10 + s * 6, 26, 2.5);
      g.fillStyle = '#fff'; g.fillRect(x + 8, y + 36, 30, 18); g.fillStyle = '#263238'; g.font = 'bold 15px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), x + 23, y + 46); g.fillStyle = '#546e7a'; g.beginPath(); g.arc(x + 51, y + 44, 5, 0, 7); g.fill(); } });
}
function nightSkyDraw(g, w, h) { SEED = 505; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#050a1c'); gr.addColorStop(.32, '#0b1838'); gr.addColorStop(.47, '#1c2f58'); gr.addColorStop(.5, '#3a4f7c'); gr.addColorStop(.53, '#18243e'); gr.addColorStop(1, '#0b1222'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1000; i++) { const y = rr() * h * .47; g.fillStyle = `rgba(255,255,${220 + rr() * 35 | 0},${(.3 + rr() * .7) * (1 - y / (h * .5) * .55)})`; const s = rr() < .06 ? 2.6 : 1.3; g.fillRect(rr() * w, y, s, s); }
  for (let i = 0; i < 60; i++) { const x = rr() * w, y = h * (.49 + rr() * .02); g.fillStyle = `rgba(255,${190 + rr() * 50 | 0},120,.8)`; g.fillRect(x, y, 2, 2); } }
/* ---------- 모델 ---------- */
function domeGeos(THREE, R) {
  const ico = new THREE.IcosahedronGeometry(R, 4); const p = ico.attributes.position, keep = [];
  for (let i = 0; i < p.count; i += 3) { const cy = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3; if (cy > -.3) for (let k = 0; k < 3; k++) keep.push(p.getX(i + k), Math.max(0, p.getY(i + k)), p.getZ(i + k)); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(keep, 3)); geo.computeVertexNormals();
  return { geo, edges: new THREE.EdgesGeometry(geo, 1) };
}
function domeShell(c, op = .1) {
  const { THREE } = c; const g = new THREE.Group(); const { geo, edges } = domeGeos(THREE, DOME.R);
  const glass = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xbfe6f5, roughness: .1, metalness: .2, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false })); g.add(glass);
  const fr = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0xd8e4ea, transparent: true, opacity: .7 })); g.add(fr);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(DOME.R, .18, 6, 96), c.M(0xb0bec5, { r: .5, m: .4 })); ring.rotation.x = Math.PI / 2; ring.position.y = .2; g.add(ring);
  return { g, glass, fr };
}
function leafGeo(THREE, L) { const geo = new THREE.PlaneGeometry(L, .75, 8, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + L / 2, y = p.getY(i); const w = Math.sin(Math.min(1, x / L * 1.15) * Math.PI * .5 + .2) * (1 - x / L * .75); p.setXYZ(i, x, -x * x * .13, y * w); } geo.computeVertexNormals(); return geo; }
function palm(c, h = 5, lean = .25) {
  const { THREE, M, sph, at } = c; const g = new THREE.Group(); const trunkM = M(0x8d6e4f, { r: .9 }); const n = 7; let prev = [0, 0, 0];
  for (let i = 1; i <= n; i++) { const t = i / n; const p = [Math.sin(t * 1.4) * lean * h * .6, t * h, 0]; g.add(rod(c, prev, p, .17 - (t - 1 / n) * .05, trunkM, 7, .15 - t * .05)); prev = p; }
  const leafM = M(0x2e8b3e, { r: .8, side: THREE.DoubleSide }), leafM2 = M(0x3fa34d, { r: .8, side: THREE.DoubleSide });
  for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2 + rr() * .3; const leaf = new THREE.Mesh(leafGeo(THREE, 2.2 + rr() * .7), k % 2 ? leafM : leafM2); leaf.position.set(...prev); leaf.rotation.set(0, -a, 0); leaf.rotateZ(.2 + rr() * .3); g.add(leaf); }
  for (let k = 0; k < 3; k++) g.add(at(sph(.15, M(0x5d4037, { r: .7 }), 8), prev[0] + Math.cos(k * 2.1) * .18, prev[1] - .22, Math.sin(k * 2.1) * .18));
  return g;
}
function lounger(c, col = 0xffffff) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const m = M(col, { r: .6 }); g.add(at(box(.7, .08, 1.5, m), 0, .32, .1)); const bk = at(box(.7, .08, .7, m), 0, .55, -.75); bk.rotation.x = .7; g.add(bk); for (const [x, z] of [[-.3, .7], [.3, .7], [-.3, -.5], [.3, -.5]]) g.add(at(box(.05, .3, .05, M(0x9e9e9e, { m: .5, r: .4 })), x, .15, z)); return g; }
function umbrella(c, col) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(at(cyl(.03, .03, 2.3, M(0xeeeeee), 6), 0, 1.15, 0)); const cn = new THREE.Mesh(new THREE.ConeGeometry(1.3, .5, 8, 1, true), M(col, { r: .7, side: THREE.DoubleSide })); cn.position.y = 2.3; g.add(cn); return g; }
function robotModel(c) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const inner = new THREE.Group(); g.add(inner);
  const bodyM = M(0xffc107, { r: .4, m: .1 }), darkM = M(0x263238, { r: .5 }), blueM = M(0x1e88e5, { r: .8 });
  const shell = new THREE.Mesh(new THREE.SphereGeometry(.62, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), bodyM); shell.scale.set(1.0, .6, 1.15); shell.position.y = .2; inner.add(shell);
  inner.add(at(box(1.25, .2, 1.45, darkM), 0, .12, 0));
  const brushes = [-.62, .62].map(z => { const b = at(cyl(.11, .11, 1.2, blueM, 10), 0, .11, z); b.rotation.z = Math.PI / 2; inner.add(b); return b; });
  inner.add(at(box(.9, .05, .05, M(0x9e9e9e, { m: .6, r: .3 })), 0, .62, -.15)); for (const x of [-.42, .42]) inner.add(at(box(.05, .28, .05, M(0x9e9e9e, { m: .6, r: .3 })), x, .5, -.15));
  const eyeM = M(0xfffde7, { e: 0xfff3b0, ei: 1.6 }); const eyes = [-.22, .22].map(x => { const e = at(sph(.085, eyeM, 12), x, .36, .68); inner.add(e); inner.add(at(cyl(.11, .11, .04, darkM, 14), x, .36, .65).rotateX(Math.PI / 2)); return e; });
  const glows = [-.22, .22].map(x => { const s = sprite(c, glowTex(c, '255,246,200'), 1.1, .8); s.material.fog = false; s.position.set(x, .36, .75); inner.add(s); return s; });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(.34, .16), new THREE.MeshBasicMaterial({ map: c.ctex(128, 64, (gg, w, h) => { gg.fillStyle = '#102027'; gg.fillRect(0, 0, w, h); gg.strokeStyle = '#4dd0e1'; gg.lineWidth = 6; gg.beginPath(); gg.arc(w / 2, 18, 22, .4, Math.PI - .4); gg.stroke(); }) })); face.position.set(0, .48, .5); face.rotation.x = -.55; inner.add(face);
  const bin = new THREE.Group(); bin.position.set(0, .2, -.62); inner.add(bin); bin.add(at(box(.7, .3, .26, M(0x0288d1, { r: .5 })), 0, .12, -.1)); const lid = new THREE.Group(); lid.position.set(0, .28, 0); bin.add(lid); lid.add(at(box(.72, .04, .28, M(0x01579b, { r: .5 })), 0, 0, -.12));
  return { g, inner, eyes, glows, brushes, lid, face };
}
function towerModel(c) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const H = TW.H;
  const colM = M(0xeceff1, { r: .5, m: .3 }), blueM = M(0x1976d2, { r: .6 }), orM = M(0xff7043, { r: .6 }), deckM = M(0xffffff, { r: .8, map: plankTex(c, [3, 3], [150, 112, 80]) });
  for (const [x, z] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) g.add(at(box(.3, H, .3, colM), x, H / 2, z));
  for (let y = 2.5; y < H; y += 2.5) { const i = Math.round(y / 2.5); const m = i % 2 ? blueM : orM; for (const [x, z, w, d] of [[0, -2.4, 4.8, .14], [0, 2.4, 4.8, .14], [-2.4, 0, .14, 4.8], [2.4, 0, .14, 4.8]]) g.add(at(box(w, .45, d, m), x, y, z)); g.add(at(box(4.6, .12, 4.6, M(0x90a4ae, { r: .7 })), 0, y - .3, 0)); }
  for (let i = 0; i < 12; i++) { const y0 = i * 1.25, k = i % 2 ? 1 : -1; g.add(rod(c, [k * 1.4, y0 + .1, -1.6], [-k * 1.4, y0 + 1.2, 1.6], .05, colM)); }
  const plat = at(box(7, .3, 7, deckM), 0, H - .15, 0); g.add(plat);
  const seg = (x0, z0, x1, z1) => { const w = Math.abs(x1 - x0) || .06, d = Math.abs(z1 - z0) || .06; g.add(at(box(w, .06, d, orM), (x0 + x1) / 2, H + 1.05, (z0 + z1) / 2)); g.add(at(box(w, .05, d, colM), (x0 + x1) / 2, H + .55, (z0 + z1) / 2)); };
  seg(-3.45, -3.45, -.8, -3.45); seg(.8, -3.45, 3.45, -3.45); seg(-3.45, 3.45, 3.45, 3.45); seg(3.45, -3.45, 3.45, 3.45); seg(-3.45, -3.45, -3.45, .1); seg(-3.45, 1.7, -3.45, 3.45);
  for (let i = 0; i <= 14; i++) { const t = -3.45 + i * .493; for (const [x, z] of [[t, -3.45], [t, 3.45], [-3.45, t], [3.45, t]]) { if (Math.abs(x) < .8 && z < 0) continue; if (x < 0 && Math.abs(z - .9) < .8 && Math.abs(x) > 3) continue; g.add(at(box(.04, 1.05, .04, colM), x, H + .52, z)); } }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(5.2, 1.8, 4, 1, true), M(0xffffff, { r: .7, side: THREE.DoubleSide, map: c.ctex(256, 64, (gg, w, h) => { for (let i = 0; i < 8; i++) { gg.fillStyle = i % 2 ? '#ff5252' : '#fffde7'; gg.fillRect(i * w / 8, 0, w / 8, h); } }) })); roof.rotation.y = Math.PI / 4; roof.position.y = H + 4.2; g.add(roof);
  for (const [x, z] of [[-3.3, -3.3], [3.3, -3.3], [-3.3, 3.3], [3.3, 3.3]]) g.add(at(cyl(.06, .06, 3.3, colM, 6), x, H + 1.65, z));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, .8), new THREE.MeshBasicMaterial({ map: c.ctex(512, 120, (gg, w, h) => { gg.fillStyle = '#c62828'; gg.fillRect(0, 0, w, h); TXT(gg, '🐉 용오름 슬라이드', w / 2, h / 2 + 4, 62, '#fff59d'); }), side: THREE.DoubleSide })); sign.position.set(0, H + 2.7, 3.5); g.add(sign);
  const sign2 = sign.clone(); sign2.position.set(0, H + 2.7, -3.5); g.add(sign2);
  return { g, plat };
}
function redCurve(THREE) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z); const pts = [V(0, TW.H + .7, -1.7), V(0, TW.H + .55, -2.7), V(0, TW.H + .3, -3.7)];
  for (let i = 0; i <= 40; i++) { const u = i / 40, th = -Math.PI / 2 + .25 + u * (2 * Math.PI + Math.PI / 4 - .25), y = TW.H - .5 - u * 10.0; pts.push(V(4.4 * Math.cos(th), y, 4.4 * Math.sin(th))); }
  pts.push(V(5.0, 3.85, -1.3), V(6.9, 2.75, 1.1), V(8.4, 1.65, 3.4), V(9.4, .95, 5.2), V(9.9, .7, 6.2)); return new THREE.CatmullRomCurve3(pts, false, 'centripetal');
}
function blueCurve(THREE) { const V = (x, y, z) => new THREE.Vector3(x, y, z); return new THREE.CatmullRomCurve3([V(-2.7, TW.H + .4, .9), V(-4.4, TW.H - .1, 1.2), V(-7.0, 12.6, 2.4), V(-9.4, 9.8, 4.6), V(-10.6, 6.6, 6.6), V(-10.7, 3.6, 7.4), V(-10.4, 1.4, 6.8), V(-10.3, .7, 6.2)], false, 'centripetal'); }
function slideMesh(c, curve, col, op = 1, rad = .65, seg = 260) {
  const { THREE } = c; const geo = new THREE.TubeGeometry(curve, seg, rad, 18, false);
  const m = new THREE.MeshStandardMaterial({ color: col, roughness: .35, metalness: .05, side: THREE.DoubleSide, transparent: op < 1, opacity: op, depthWrite: op >= 1 });
  return new THREE.Mesh(geo, m);
}
function slideSupports(c, curve, n = 14) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(0xb0bec5, { r: .5, m: .4 }); for (let i = 1; i < n; i++) { const p = curve.getPointAt(i / n); if (p.y < 1) continue; g.add(rod(c, [p.x, 0, p.z], [p.x, p.y - .6, p.z], .07, m, 6)); } return g; }
function outdoorPool(c) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const P = { x: 11, z: 8, w: 9, d: 6 };
  const dsh = new THREE.Shape(); const X0 = P.x - 7, X1 = P.x + 9, Z0 = P.z - 6.5, Z1 = P.z + 6.5; dsh.moveTo(X0, -Z0); dsh.lineTo(X1, -Z0); dsh.lineTo(X1, -Z1); dsh.lineTo(X0, -Z1); dsh.closePath(); const hole = new THREE.Path(); hole.moveTo(P.x - P.w / 2, -(P.z - P.d / 2)); hole.lineTo(P.x - P.w / 2, -(P.z + P.d / 2)); hole.lineTo(P.x + P.w / 2, -(P.z + P.d / 2)); hole.lineTo(P.x + P.w / 2, -(P.z - P.d / 2)); hole.closePath(); dsh.holes.push(hole);
  const dgeo = new THREE.ShapeGeometry(dsh); dgeo.rotateX(-Math.PI / 2); const deck = new THREE.Mesh(dgeo, M(0xffffff, { r: .9, map: tileTex(c, [.25, .25], '#d7ccc8', '#a1887f', 4) })); deck.position.y = .02; g.add(deck);
  const basin = new THREE.Mesh(new THREE.BoxGeometry(P.w, 1.2, P.d), [0, 1, 2, 3, 4, 5].map(i => i === 2 ? new THREE.MeshBasicMaterial({ visible: false }) : M(0xffffff, { r: .6, map: tileTex(c, [3, 1], '#4fc3f7', '#e1f5fe', 6), side: THREE.BackSide }))); basin.position.set(P.x, -.58, P.z); g.add(basin);
  const wM = new THREE.MeshStandardMaterial({ color: 0x40c4ff, roughness: .1, metalness: .1, transparent: true, opacity: .78, emissive: 0x0288d1, emissiveIntensity: .55, map: waterTex(c, [3, 2]) }); const water = new THREE.Mesh(new THREE.PlaneGeometry(P.w, P.d), wM); water.rotation.x = -Math.PI / 2; water.position.set(P.x, -.12, P.z); g.add(water);
  for (const [x, z, w, d] of [[P.x, P.z - P.d / 2 - .2, P.w + .8, .4], [P.x, P.z + P.d / 2 + .2, P.w + .8, .4], [P.x - P.w / 2 - .2, P.z, .4, P.d], [P.x + P.w / 2 + .2, P.z, .4, P.d]]) g.add(at(box(w, .1, d, M(0xfafafa, { r: .7 })), x, .05, z));
  for (const [x, z] of [[P.x - 3, P.z - 3.6], [P.x + 3, P.z - 3.6], [P.x + 5.6, P.z + 2.8], [P.x - 3, P.z + 3.6]]) { g.add(at(cyl(.06, .08, 3, M(0x37474f, { r: .5 }), 6), x, 1.5, z)); g.add(at(c.sph(.18, M(0xfff3e0, { e: 0xffcc80, ei: 1.6 }), 10), x, 3.05, z)); const s = sprite(c, glowTex(c, '255,210,140'), 2.2, .7); s.material.fog = false; s.position.set(x, 3.05, z); g.add(s); }
  const pl = new THREE.PointLight(0x4fc3f7, 6, 14, 1.4); pl.position.set(P.x, .6, P.z); g.add(pl); const pl2 = new THREE.PointLight(0xffcc80, 5, 16, 1.4); pl2.position.set(P.x + 4, 3, P.z); g.add(pl2);
  for (let i = 0; i < 3; i++) { const l = lounger(c, 0xffffff); l.position.set(P.x + 5.4, 0, P.z - 2 + i * 1.6); l.rotation.y = -Math.PI / 2; g.add(l); }
  return { g, water, P };
}
function groundOut(c, r = 70) { const { THREE, M } = c; const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48), M(0xffffff, { r: 1, map: noiseTex(c, [30, 30], [38, 58, 40], 18, 2200, 3) })); m.rotation.x = -Math.PI / 2; m.position.y = -.03; return m; }
function townLights(c, n, x0, x1, z0, z1, y0 = .5, y1 = 3) { const g = new c.THREE.Group(); const t1 = glowTex(c, '255,206,120'), t2 = glowTex(c, '255,240,210'); for (let i = 0; i < n; i++) { const s = sprite(c, rr() < .7 ? t1 : t2, .8 + rr() * 1.2, .85); s.material.fog = false; s.position.set(x0 + rr() * (x1 - x0), y0 + rr() * (y1 - y0), z0 + rr() * (z1 - z0)); g.add(s); } return g; }
function bubbleTex(c, lines, col = '#0d47a1', w = 512, h = 220) { return c.ctex(w, h, (g) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fffdf6'; g.strokeStyle = '#37474f'; g.lineWidth = 8; const r2 = 40, x0 = 8, y0 = 8, x1 = w - 8, y1 = h - 52; g.beginPath(); g.moveTo(x0 + r2, y0); g.arcTo(x1, y0, x1, y1, r2); g.arcTo(x1, y1, x0, y1, r2); g.lineTo(w / 2 + 26, y1); g.lineTo(w / 2, h - 8); g.lineTo(w / 2 - 26, y1); g.arcTo(x0, y1, x0, y0, r2); g.arcTo(x0, y0, x1, y0, r2); g.closePath(); g.fill(); g.stroke(); lines.forEach((t, i) => TXT(g, t, w / 2, (y1 + y0) / 2 + (i - (lines.length - 1) / 2) * 62, 52, col)); }); }
/* 돔 안 파도풀 (돔 중심 기준). lite: 멀리서 보는 간단한 모습 */
function poolShape(THREE, inset = 0) { const sh = new THREE.Shape(); const R = DOME.pool - inset, e = DOME.edge - inset; const a0 = Math.asin(-e / R); sh.moveTo(-R * Math.cos(a0), -e); for (let i = 0; i <= 48; i++) { const a = Math.PI - a0 - i / 48 * (Math.PI - 2 * a0); sh.lineTo(R * Math.cos(a), R * Math.sin(a)); } sh.closePath(); return sh; }
function domePool(c, lite) {
  const { THREE, M, box, at } = c; const g = new THREE.Group();
  const dsh = new THREE.Shape(); dsh.absarc(0, 0, DOME.R, 0, Math.PI * 2, false); dsh.holes.push(poolShape(THREE)); const dgeo = new THREE.ShapeGeometry(dsh, 48); dgeo.rotateX(-Math.PI / 2); { const q = dgeo.attributes.position, u = dgeo.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, q.getX(i) / 32 + .5, -q.getZ(i) / 32 + .5); } const deck = new THREE.Mesh(dgeo, M(0xffffff, { r: .85, map: plankTex(c, [10, 10], [186, 146, 104], { n: 10 }) })); g.add(deck);
  const sh = poolShape(THREE); const fgeo = new THREE.ShapeGeometry(sh, 24); fgeo.rotateX(-Math.PI / 2); const fp = fgeo.attributes.position; for (let i = 0; i < fp.count; i++) fp.setY(i, poolY(fp.getZ(i))); fgeo.computeVertexNormals();
  const fuv = fgeo.attributes.uv; for (let i = 0; i < fuv.count; i++) fuv.setXY(i, fp.getX(i) / 4, fp.getZ(i) / 4);
  const floor = new THREE.Mesh(fgeo, M(0xffffff, { r: .6, map: poolFloorTex(c, [1, 1]), e: 0x0f6f8a, ei: .35 })); floor.material.map.repeat.set(1, 1); g.add(floor);
  const wgeo = new THREE.ShapeGeometry(sh, 24); wgeo.rotateX(-Math.PI / 2); const wp = wgeo.attributes.position, wuv = wgeo.attributes.uv; for (let i = 0; i < wuv.count; i++) wuv.setXY(i, wp.getX(i) / 6, wp.getZ(i) / 6);
  const wT = waterTex(c, [1, 1]); const wM = new THREE.MeshStandardMaterial({ color: 0x5fd3f0, roughness: .08, metalness: .1, transparent: true, opacity: .55, map: wT, emissive: 0x0b7fa6, emissiveIntensity: .7, depthWrite: false, side: THREE.DoubleSide }); const water = new THREE.Mesh(wgeo, wM); water.position.y = -.14; water.renderOrder = 2; g.add(water);
  const wallM = M(0xffffff, { r: .6, map: tileTex(c, [30, 1], '#4fc3f7', '#e1f5fe', 8), e: 0x0b6a85, ei: .3, side: THREE.DoubleSide });
  const pts = sh.getPoints(60).map(p => ({ x: p.x, z: -p.y })); for (let i = 0; i < pts.length; i++) { const p0 = pts[i], p1 = pts[(i + 1) % pts.length]; const len = Math.hypot(p1.x - p0.x, p1.z - p0.z); if (len < .01) continue; const mz = (p0.z + p1.z) / 2, d = poolY(mz) - .02; const wl = new THREE.Mesh(new THREE.PlaneGeometry(len, -d), wallM); wl.position.set((p0.x + p1.x) / 2, d / 2, mz); wl.rotation.y = -Math.atan2(p1.z - p0.z, p1.x - p0.x); g.add(wl); }
  const cope = M(0xfafafa, { r: .7 }); g.add(at(box(2 * Math.sqrt(DOME.pool ** 2 - DOME.edge ** 2) + .4, .08, .35, cope), 0, .04, DOME.edge + .1));
  const glowT = glowTex(c, '120,230,255'); const lamps = []; for (let i = 0; i < 18; i++) { const u = (i + .5) / 18; const a = Math.PI + .12 + u * (Math.PI - .24); const R = DOME.pool - .05; const x = R * Math.cos(a), z = R * Math.sin(a); if (z > DOME.edge - .4) continue; const y = poolY(z) * .55; const s = sprite(c, glowT, 2.6, .55); s.material.fog = false; s.position.set(x * .985, y, z * .985); g.add(s); lamps.push(s); }
  for (let i = 0; i < 7; i++) { const x = -10.5 + i * 3.5; const s = sprite(c, glowT, 2.4, .5); s.material.fog = false; s.position.set(x, -.5, DOME.edge - .1); g.add(s); lamps.push(s); }
  const pl = new THREE.PointLight(0x4dd0e1, lite ? 10 : 16, 26, 1.2); pl.position.set(0, .8, -8); g.add(pl);
  const pl2 = new THREE.PointLight(0x4dd0e1, lite ? 5 : 9, 18, 1.3); pl2.position.set(-6, .6, -4); g.add(pl2); const pl3 = pl2.clone(); pl3.position.set(6, .6, -4); g.add(pl3);
  return { g, water, wT, floor, lamps };
}
/* 돔 일부만(가까운 쪽 유리를 빼고) */
function domePart(c, keep, op = .08) {
  const { THREE } = c; const { geo } = domeGeos(THREE, DOME.R); const p = geo.attributes.position, arr = [];
  for (let i = 0; i < p.count; i += 3) { const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3; if (keep(cx, cz)) for (let k = 0; k < 3; k++) arr.push(p.getX(i + k), p.getY(i + k), p.getZ(i + k)); }
  const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); g2.computeVertexNormals();
  const g = new THREE.Group(); g.add(new THREE.Mesh(g2, new THREE.MeshStandardMaterial({ color: 0xbfe6f5, roughness: .1, metalness: .2, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false })));
  g.add(new THREE.LineSegments(new THREE.EdgesGeometry(g2, 1), new THREE.LineBasicMaterial({ color: 0xd8e4ea, transparent: true, opacity: .7 }))); return g;
}
/* 로봇 청소 길(세모) 위치: 일정한 속도, 앞을 내다보며 부드럽게 돌기 */
const TRI_L = (() => { const L = [TRI.A, TRI.B, TRI.C]; return L.map((p, i) => Math.hypot(L[(i + 1) % 3][0] - p[0], L[(i + 1) % 3][1] - p[1])); })();
function triAt(u) { const L = [TRI.A, TRI.B, TRI.C], tot = TRI_L[0] + TRI_L[1] + TRI_L[2]; u = ((u % tot) + tot) % tot; let k = 0; while (u > TRI_L[k]) { u -= TRI_L[k]; k++; } const f = u / TRI_L[k], p0 = L[k], p1 = L[(k + 1) % 3]; return [p0[0] + (p1[0] - p0[0]) * f, p0[1] + (p1[1] - p0[1]) * f]; }
function robotOnPath(t, sp = 1.15) { const u = t * sp, [x, z] = triAt(u), [x2, z2] = triAt(u + .9); return { x, z, ang: Math.atan2(x2 - x, z2 - z) }; }
/* 물안경 가리개: 카메라 앞에 붙는 렌즈 모양 */
function goggleMask(c) {
  const { THREE } = c; const tex = c.ctex(512, 256, (g, w, h) => { g.fillStyle = 'rgba(2,30,42,.92)'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-out'; for (const cx of [w * .29, w * .71]) { g.filter = 'blur(10px)'; g.fillStyle = '#000'; g.beginPath(); g.ellipse(cx, h * .5, w * .215, h * .4, 0, 0, 7); g.fill(); } g.filter = 'none'; g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(90,225,255,.13)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,188,212,.85)'; g.lineWidth = 7; for (const cx of [w * .29, w * .71]) { g.beginPath(); g.ellipse(cx, h * .5, w * .222, h * .41, 0, 0, 7); g.stroke(); } });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 998; m.visible = false; return m;
}
function goggleUpdate(m, cam, on) { m.visible = !!on; if (!on || !cam) return; m.position.copy(cam.position); m.quaternion.copy(cam.quaternion); m.translateZ(-.12); const h = 2 * .12 * Math.tan((cam.fov || 70) * Math.PI / 360) * 1.04; m.scale.set(h * (cam.aspect || 1.6) * 1.04, h, 1); }
/* 위가 트인 반원 미끄럼 홈(빨간 슬라이드) — 단면 각 a0~a1 (아래쪽이 3π/2) */
function flumeGeo(THREE, curve, seg = 260, rad = .65, a0 = Math.PI + .35, a1 = 2 * Math.PI - .35, rs = 14) {
  const pos = [], uv = [], idx = [], U = new THREE.Vector3(0, 1, 0), L = curve.getLength();
  for (let i = 0; i <= seg; i++) { const u = i / seg, p = curve.getPointAt(u), t = curve.getTangentAt(u).normalize(); const s = new THREE.Vector3().crossVectors(t, U).normalize(), n = new THREE.Vector3().crossVectors(s, t).normalize();
    for (let j = 0; j <= rs; j++) { const ph = a0 + (a1 - a0) * j / rs; pos.push(p.x + rad * (Math.cos(ph) * s.x + Math.sin(ph) * n.x), p.y + rad * (Math.cos(ph) * s.y + Math.sin(ph) * n.y), p.z + rad * (Math.cos(ph) * s.z + Math.sin(ph) * n.z)); uv.push(j / rs, u * L / 2); } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < rs; j++) { const a = i * (rs + 1) + j, b = a + rs + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function flumeMesh(c, curve, col) { const { THREE } = c; const m = new THREE.Mesh(flumeGeo(THREE, curve), new THREE.MeshStandardMaterial({ color: col, roughness: .35, metalness: .05, side: THREE.DoubleSide })); const rim = new THREE.Mesh(flumeGeo(THREE, curve, 260, .67, Math.PI + .33, Math.PI + .37, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide })); const rim2 = new THREE.Mesh(flumeGeo(THREE, curve, 260, .67, 2 * Math.PI - .37, 2 * Math.PI - .33, 1), rim.material); const g = new THREE.Group(); g.add(m, rim, rim2); return g; }
function flumeWater(c, curve) { const { THREE } = c; const tex = c.ctex(64, 128, (g, w, h) => { g.fillStyle = 'rgba(120,220,255,.55)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3; for (let k = 0; k < 7; k++) { const y = rr() * h; g.beginPath(); g.moveTo(rr() * 20, y); g.quadraticCurveTo(w / 2, y + 10, w - rr() * 20, y + 4); g.stroke(); } }, [1, 1]); return new THREE.Mesh(flumeGeo(THREE, curve, 260, .62, 1.5 * Math.PI - .7, 1.5 * Math.PI + .7, 6), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide })); }
/* 돔 중심 기준 바깥 땅: 돔과 바깥 풀 자리는 구멍 */
function groundAll(c) {
  const { THREE, M } = c; const sh = new THREE.Shape(); sh.absarc(0, 0, 78, 0, Math.PI * 2, false); const h1 = new THREE.Path(); h1.absarc(0, 0, 15.95, 0, Math.PI * 2, true); sh.holes.push(h1);
  const px = TW.x + 11, pz = TW.z + 8, h2 = new THREE.Path(); h2.moveTo(px - 4.5, -(pz - 3)); h2.lineTo(px - 4.5, -(pz + 3)); h2.lineTo(px + 4.5, -(pz + 3)); h2.lineTo(px + 4.5, -(pz - 3)); h2.closePath(); sh.holes.push(h2);
  const geo = new THREE.ShapeGeometry(sh, 64); geo.rotateX(-Math.PI / 2); const m = new THREE.Mesh(geo, M(0xffffff, { r: 1, map: noiseTex(c, [1 / 5, 1 / 5], [34, 52, 38], 18, 2200, 3) })); m.position.y = -.03; return m;
}
/* ===================== 방 1: 탈의실 ===================== */
const LB = { hw: 7, hd: 4.5, H: 3.2 };
const DOFF1 = { x: 2.0, y: -3.5, z: -21.0 }; /* 탈의실은 2층: 북쪽 창 = 돔의 동쪽 방향, 돔 서쪽 가장자리 위 */
const ROWS = [...Array(8)].map((_, i) => `${i + 1}줄`), COLS = [...Array(24)].map((_, i) => `${i + 1}칸`);
const NOTE_CAGE = `<div class="paper" style="background:#fffde7;border:2px dashed #fbc02d;line-height:1.75;text-align:left">📌 분실물 보관함 비밀번호는 지난주 <b>주말(토요일·일요일)</b>에 들어온 분실물을 <b>모두 더한 수</b>예요. 옆 막대그래프를 보세요.<div style="text-align:right;color:#8d6e00">— 구조대 사무실</div></div>`;
function radioLook1() { return RADIO('<b>지지직… 꾸르륵…</b> 아, 아, 들리니? 여기는 <b>구조대장 파도</b>. 탈의실에 꼬마 구조대원이 남아 있다는 걸 알고 있어. 걱정 마!<br>워터파크 돔은 밤 9시가 되면 저절로 잠겨서 <b>아침 7시</b>에야 문이 열려. 하지만 길이 하나 있지. 바깥 풀까지 이어진 <b>용오름 슬라이드</b>!<br>먼저 네 <b>사물함</b>에서 물안경을 챙기고, 샤워실을 지나 파도풀로 와. 사물함 번호는 입장권에 있을 거야. <b>꾸르륵…</b> 아, 미안. 물이 좀 들어갔네.') + '<p class="small">말하기 단추를 눌러도 대답이 없어요. 듣기만 되는 무전기인가 봐요.</p>'; }
function lockerSmall(c) { return c.ctex(128, 96, (g, w, h) => { g.fillStyle = '#4dd0e1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#37474f'; g.lineWidth = 5; g.strokeRect(2, 2, w - 4, h - 4); g.fillStyle = 'rgba(255,255,255,.35)'; for (let s = 0; s < 3; s++) g.fillRect(18, 14 + s * 9, 52, 4); g.fillStyle = '#cfd8dc'; g.fillRect(12, 52, 66, 32); g.fillStyle = 'rgba(120,144,156,.5)'; g.fillRect(18, 60, 50, 6); g.fillRect(24, 70, 36, 5); g.fillStyle = '#546e7a'; g.beginPath(); g.arc(100, 66, 9, 0, 7); g.fill(); }); }
const room1 = {
  id: 'locker', name: '탈의실',
  bounds: { type: 'rect', hw: LB.hw, hd: LB.hd },
  start: { x: -4.6, z: 1.6, yaw: -.75 },
  backStart: { x: 4.5, z: -3.4, yaw: Math.PI },
  bg: 0x0b1424, exposure: 1.2, models: [], decoys: ['dryer', 'vending', 'exit'],
  sparkY: { rest: 1.2, radio: 1.4, guide: 2.1, lockers: 1.2, graph: 2.2, cage: 2.1, poster: 2.45, shower: 2.05, window: 2.95 },
  intro: '으음… 휴게 의자에서 깜빡 잠들었어요! 시계는 밤 9시 30분. 유리창 너머 파도풀 바닥에서 빛나는 눈 두 개가 꾸르륵… 꾸르륵…',
  hints: [
    '책상 위 <b>무전기</b>를 먼저 들어 봐요. 휴게 의자의 내 가방에서 <b>입장권</b>을 찾고, <b>사물함 찾기 안내판</b>도 읽어요. 분실물 보관함 옆 막대그래프도 살펴봐요.',
    '사물함: 한 줄에 24칸이니 147 ÷ 24의 <b>몫과 나머지</b>를 구해요. 몫만큼 줄이 꽉 차요. 보관함: 막대그래프의 <b>세로 눈금 한 칸</b>이 몇 개인지 먼저 봐요. 샤워실: 물놀이 안전 수칙 포스터에서 “전에”, “바로 전” 같은 말을 찾아 차례를 정해요.',
    '사물함: 147 ÷ 24 = 6 … 3 → <b>7줄 3칸</b>. 보관함: 토요일 38 + 일요일 34 = <b>72</b>. 샤워실: <b>준비 운동 → 샤워로 몸 적시기 → 수영모·물안경 → 발부터 천천히</b>. 물안경을 챙긴 뒤 샤워실로 가요.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 2501;
    const P = scene; const { hw, hd, H } = LB;
    P.add(new THREE.HemisphereLight(0xa8c4d4, 0x2a2f36, .42)); P.add(new THREE.AmbientLight(0x5a6b80, .2));
    const wallT = tileTex(c, [7, 1.6], '#f4fafc', '#c5dde5', 8), wallM = M(0xffffff, { r: .55, map: wallT }), wallS = M(0xffffff, { r: .55, map: tileTex(c, [4.5, 1.6], '#f4fafc', '#c5dde5', 8) });
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, hd * 2), M(0xffffff, { r: .7, map: tileTex(c, [9, 6], '#9fb8c6', '#7a95a5', 6) })); fl.rotation.x = -Math.PI / 2; P.add(fl);
    const cl = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, hd * 2), M(0xeef3f5, { r: .9 })); cl.rotation.x = Math.PI / 2; cl.position.y = H; P.add(cl);
    for (let i = 0; i < 6; i++) P.add(at(box(1.2, .04, .6, M(0xdfe7ea, { r: .6 })), -4.5 + (i % 3) * 4.5, H - .03, i < 3 ? -2 : 2));
    P.add(plane(c, hd * 2, H, wallS, -hw, H / 2, 0, Math.PI / 2)); P.add(plane(c, hd * 2, H, wallS, hw, H / 2, 0, -Math.PI / 2)); P.add(plane(c, hw * 2, H, wallM, 0, H / 2, hd, Math.PI));
    const nw = (x0, x1, y0, y1) => { const p = plane(c, x1 - x0, y1 - y0, M(0xffffff, { r: .55, map: tileTex(c, [(x1 - x0) / 2, (y1 - y0) / 2], '#f4fafc', '#c5dde5', 8) }), (x0 + x1) / 2, (y0 + y1) / 2, -hd, 0); P.add(p); };
    nw(-hw, -5.6, 0, H); nw(1.6, 3.4, 0, H); nw(5.6, hw, 0, H); nw(-5.6, 1.6, 0, .6); nw(-5.6, 1.6, 2.7, H); nw(3.4, 5.6, 2.4, H);
    const band = M(0x26c6da, { r: .5 }); for (const [x, z, w, d] of [[0, hd - .02, hw * 2, .02], [-hw + .02, 0, .02, hd * 2], [hw - .02, 0, .02, hd * 2]]) P.add(at(box(w, .12, d, band), x, 1.15, z)); P.add(at(box(1.9, .12, .02, band), -6.3, 1.15, -hd + .02)); P.add(at(box(1.4, .12, .02, band), 6.3, 1.15, -hd + .02));
    /* 유리창 */
    const glassM = new THREE.MeshStandardMaterial({ color: 0xcfefff, roughness: .05, metalness: .1, transparent: true, opacity: .12, depthWrite: false }); P.add(plane(c, 7.2, 2.1, glassM, -2, 1.65, -hd + .02, 0));
    const frM = M(0x607d8b, { r: .5, m: .3 }); for (let i = 0; i <= 4; i++) P.add(at(box(.08, 2.14, .1, frM), -5.6 + i * 1.8, 1.65, -hd)); P.add(at(box(7.3, .1, .14, frM), -2, .6, -hd)); P.add(at(box(7.3, .1, .14, frM), -2, 2.7, -hd)); P.add(at(box(7.3, .06, .3, M(0xfafafa, { r: .6 })), -2, .56, -hd + .12)); P.add(at(cyl(.03, .03, 7.1, M(0xb0bec5, { m: .6, r: .3 }), 8), -2, 1.0, -hd + .28).rotateZ(Math.PI / 2)); for (let i = 0; i <= 4; i++) P.add(at(box(.04, .44, .04, M(0xb0bec5, { m: .6, r: .3 })), -5.5 + i * 1.75, .8, -hd + .28));
    const winG = new THREE.Group(); winG.position.set(-2, 0, -hd + .15); P.add(winG); hit(c, winG, 7.2, 2.1, .1, 0, 1.65, -.1);
    const winL = new THREE.PointLight(0x4dd0e1, 4, 9, 1.2); winL.position.set(-2, 2.7, -2.4); P.add(winL);
    /* 시계 */
    const clk = new THREE.Mesh(new THREE.CircleGeometry(.3, 28), new THREE.MeshBasicMaterial({ map: ctex(128, 128, (g, w, h) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.strokeStyle = '#37474f'; g.lineWidth = 6; g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillStyle = '#37474f'; g.fillRect(64 + Math.sin(a) * 50 - 2, 64 - Math.cos(a) * 50 - 2, 4, 4); } g.lineCap = 'round'; g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.sin(9.5 / 12 * Math.PI * 2) * 30, 64 - Math.cos(9.5 / 12 * Math.PI * 2) * 30); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 64 + 46); g.stroke(); }) })); clk.position.set(-6.3, 2.55, -hd + .02); P.add(clk);
    /* 사물함 벽 */
    const lkG = new THREE.Group(); lkG.position.set(0, 0, hd - .4); P.add(lkG); const lkI = new THREE.Group(); lkI.position.z = .34; lkG.add(lkI); lkI.add(at(box(9.8, 2.44, .1, M(0x37474f, { r: .6 })), 0, 1.32, .02));
    const lkP = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 2.24), M(0xffffff, { r: .45, m: .2, map: lockerTex(c) })); lkP.position.set(0, 1.32, -.04); lkP.rotation.y = Math.PI; lkI.add(lkP);
    lkI.add(at(box(9.8, .2, .5, M(0xeceff1, { r: .6 })), 0, .1, -.2)); lkI.add(at(box(9.8, .08, .45, M(0xeceff1, { r: .6 })), 0, 2.5, -.18));
    const LX = c3 => 4.8 - .4 * (c3 - .5), LY = r => 2.44 - .28 * (r - .5);
    const lkIn = at(box(.38, .26, .1, M(0x1c2329)), LX(3), LY(7), -.09); lkI.add(lkIn); lkI.add(at(box(.3, .07, .004, M(0xf48fb1, { r: .9 })), LX(3), LY(7) - .08, -.142)); lkI.add(at(box(.3, .012, .005, M(0xffffff)), LX(3), LY(7) - .06, -.143));
    const lkDoor = new THREE.Group(); lkDoor.position.set(LX(3) + .2, LY(7), -.15); lkI.add(lkDoor); const ldp = new THREE.Mesh(new THREE.PlaneGeometry(.4, .28), M(0xffffff, { r: .45, m: .2, map: lockerSmall(c) })); ldp.rotation.y = Math.PI; ldp.position.x = -.2; lkDoor.add(ldp);
    /* 지워진 번호표: 아래 네 줄 */
    const smM = new THREE.MeshBasicMaterial({ map: ctex(96, 48, (g, w, h) => { g.fillStyle = '#e3e9ec'; g.fillRect(0, 0, w, h); g.filter = 'blur(3px)'; for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(${90 + rr() * 60 | 0},${110 + rr() * 40 | 0},${130 + rr() * 30 | 0},.55)`; g.beginPath(); g.ellipse(20 + rr() * 56, 14 + rr() * 22, 8 + rr() * 14, 4 + rr() * 6, rr() * 3, 0, 7); g.fill(); } g.filter = 'none'; g.fillStyle = 'rgba(120,140,150,.5)'; g.fillRect(0, h - 8, w, 8); }) }); for (let r = 5; r <= 8; r++) for (let k = 1; k <= 24; k++) { if (r === 7 && k === 3) continue; const sp = new THREE.Mesh(new THREE.PlaneGeometry(.23 + rr() * .04, .1), smM); sp.position.set(LX(k) + .056, LY(r) - .057, -.05); sp.rotation.set(0, Math.PI, (rr() - .5) * .3); lkI.add(sp); }
    for (const [x0, x1] of [[-4.2, -.6], [.6, 4.2]]) { const bg = new THREE.Group(); bg.position.set((x0 + x1) / 2, 0, 2.6); P.add(bg); bg.add(at(box(x1 - x0, .07, .38, M(0xffffff, { r: .7, map: plankTex(c, [2, 1], [190, 150, 110], { n: 4 }) })), 0, .45, 0)); for (const s of [-1, 1]) bg.add(at(box(.06, .45, .3, M(0x90a4ae, { m: .5, r: .4 })), s * ((x1 - x0) / 2 - .2), .22, 0)); for (let x = x0 + .25; x < x1; x += .5) col(x, 2.6, .25); }
    /* 사물함 안내판 */
    const gdG = new THREE.Group(); gdG.position.set(5.6, 0, hd - .03); gdG.rotation.y = Math.PI; P.add(gdG); gdG.add(at(box(1.06, .76, .03, M(0x00897b)), 0, 1.6, -.01));
    gdG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.0, .7), new THREE.MeshBasicMaterial({ map: ctex(400, 280, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); TXT(g, '🔑 사물함 찾기 안내', w / 2, 32, 30, '#00695c'); for (let r = 0; r < 3; r++) for (let k = 0; k < 10; k++) { g.fillStyle = r === 1 && k === 5 ? '#ffcc80' : '#b2ebf2'; g.fillRect(30 + k * 28, 64 + r * 28, 24, 24); } TXT(g, '한 줄에 24칸씩!', w / 2, 192, 30, '#d84315'); TXT(g, '줄은 위에서부터, 칸은 왼쪽부터', w / 2, 236, 24, '#37474f'); }) })), 0, 1.6, .01));
    /* 휴게 의자 */
    const rsG = new THREE.Group(); rsG.position.set(-5.7, 0, 3.1); P.add(rsG);
    for (const [x, z, col2, s] of [[-.4, .2, 0xff7043, 1], [.75, .45, 0x42a5f5, .9], [-.6, -1.1, 0xffca28, .85]]) { const bb = new THREE.Mesh(new THREE.SphereGeometry(.5 * s, 18, 12), M(col2, { r: .9 })); bb.scale.set(1.1, .6, 1.1); bb.position.set(x, .3 * s, z); rsG.add(bb); }
    rsG.add(at(cyl(.35, .35, .05, M(0xffffff, { r: .6 }), 20), .6, .42, -.75)); rsG.add(at(cyl(.05, .05, .4, M(0x90a4ae), 8), .6, .2, -.75));
    const bag = new THREE.Group(); bag.position.set(.2, .25, -.4); rsG.add(bag); bag.add(at(box(.42, .32, .22, M(0x7e57c2, { r: .8 })), 0, .16, 0)); bag.add(at(box(.3, .02, .02, M(0xfafafa)), 0, .33, .11));
    col(-6.1, 3.3, .55); col(-4.95, 3.55, .5); col(-6.3, 2.0, .45); col(-5.1, 2.35, .35);
    /* 드라이어 거울 */
    const drG = new THREE.Group(); drG.position.set(-hw + .3, 0, -2.4); P.add(drG); drG.add(at(box(.6, .85, 2.8, M(0xffffff, { r: .6, map: plankTex(c, [1, 2], [210, 200, 190], { n: 3 }) })), 0, .42, 0)); drG.add(at(box(.62, .05, 2.84, M(0xeeeeee)), 0, .87, 0));
    const mir = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .9), M(0xa9c2cc, { r: .2, m: .3, e: 0x1d3540, ei: .6 })); mir.position.set(-.28, 1.55, 0); mir.rotation.y = Math.PI / 2; drG.add(mir); for (const z of [-.9, 0, .9]) { drG.add(at(box(.14, .2, .1, M(0xf5f5f5)), .1, 1.0, z)); drG.add(at(cyl(.04, .04, .12, M(0x9e9e9e)), .2, 1.0, z).rotateZ(Math.PI / 2)); }
    for (const z of [-3.6, -2.6, -1.6]) col(-6.6, z, .35);
    /* 자판기 */
    const vdG = new THREE.Group(); vdG.position.set(-hw + .45, 0, .3); P.add(vdG); vdG.add(at(box(.8, 1.9, .9, M(0x1565c0, { r: .5 })), 0, .95, 0));
    const vdS = new THREE.Mesh(new THREE.PlaneGeometry(.75, 1.1), new THREE.MeshBasicMaterial({ map: ctex(150, 220, (g, w, h) => { g.fillStyle = '#e3f2fd'; g.fillRect(0, 0, w, h); const E = ['🛟', '🥽', '🧢', '🩴', '🧴', '🦆']; for (let i = 0; i < 6; i++) { g.font = '30px sans-serif'; g.textAlign = 'center'; g.fillText(E[i], 38 + (i % 2) * 74, 50 + Math.floor(i / 2) * 64); } g.fillStyle = '#1565c0'; g.font = '16px Jua'; g.fillText('튜브·물안경 자판기', w / 2, 212); }) })); vdS.rotation.y = Math.PI / 2; vdS.position.set(.41, 1.2, 0); vdG.add(vdS); col(-6.55, .3, .55);
    /* 구조대 책상과 무전기 */
    const dkG = new THREE.Group(); dkG.position.set(3.6, 0, 1.0); P.add(dkG); dkG.add(at(box(1.6, .06, .7, M(0xffffff, { r: .7, map: plankTex(c, [1, 1], [200, 160, 120], { n: 4 }) })), 0, .75, 0)); for (const [x, z] of [[-.74, -.3], [.74, -.3], [-.74, .3], [.74, .3]]) dkG.add(at(box(.05, .75, .05, M(0xc62828)), x, .37, z));
    dkG.add(at(box(1.5, .3, .03, M(0xc62828, { r: .6 })), 0, .55, .33));
    const rad = new THREE.Group(); rad.position.set(-.3, .78, .05); dkG.add(rad); rad.add(at(box(.12, .26, .07, M(0x212121, { r: .5 })), 0, .13, 0)); rad.add(at(cyl(.012, .012, .22, M(0x424242), 5), .04, .37, 0)); const led = at(sph(.018, M(0x1b5e20, { e: 0x00e676, ei: 1.5 }), 8), -.03, .23, .04); rad.add(led);
    dkG.add(at(box(.3, .01, .22, M(0xfafafa)), .35, .785, 0)); dkG.add(at(cyl(.025, .03, .07, M(0xffeb3b), 8), .05, .8, .15).rotateZ(Math.PI / 2));
    const dl = new THREE.Group(); dl.position.set(.62, .78, -.18); dkG.add(dl); dl.add(at(cyl(.08, .08, .03, M(0x37474f), 12), 0, .015, 0)); dl.add(rod(c, [0, 0, 0], [0, .38, .05], .015, M(0x37474f))); dl.add(at(new THREE.Mesh(new THREE.ConeGeometry(.1, .14, 14, 1, true), M(0xffb300, { side: THREE.DoubleSide })), 0, .38, .12)); const dlb = at(sph(.04, M(0xfff8e1, { e: 0xffe0a0, ei: 2 }), 8), 0, .34, .12); dl.add(dlb);
    const dkL = new THREE.PointLight(0xffd59a, 4, 6, 1.4); dkL.position.set(4.2, 1.2, .9); P.add(dkL);
    const chair = new THREE.Group(); chair.position.set(3.6, 0, .25); P.add(chair); chair.add(at(box(.45, .05, .45, M(0x37474f)), 0, .46, 0)); chair.add(at(box(.45, .5, .05, M(0x37474f)), 0, .72, -.22)); chair.add(at(cyl(.03, .03, .46, M(0x9e9e9e)), 0, .23, 0));
    for (const x of [2.9, 3.45, 4.0, 4.3]) col(x, 1.0, .35); col(3.6, .25, .3);
    /* 분실물 보관함 */
    const cgG = new THREE.Group(); cgG.position.set(hw - .32, 0, -.9); P.add(cgG); const cgM = M(0x607d8b, { r: .4, m: .6 });
    for (const [y, h] of [[.03, .06], [1.92, .06], [.98, .04]]) cgG.add(at(box(.6, h, 1.4, cgM), 0, y, 0)); for (const z of [-.7, .7]) cgG.add(at(box(.6, 1.95, .04, cgM), 0, .97, z));
    const mesh = ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#b0bec5'; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 16); g.lineTo(w, i * 16); g.stroke(); } }, [4, 6]);
    const cgDoor = new THREE.Group(); cgDoor.position.set(-.31, 0, -.7); cgG.add(cgDoor); const cgFront = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.86), new THREE.MeshStandardMaterial({ map: mesh, transparent: true, alphaTest: .3, side: THREE.DoubleSide, roughness: .4, metalness: .6, color: 0xcfd8dc })); cgFront.rotation.y = -Math.PI / 2; cgFront.position.set(0, .97, .7); cgDoor.add(cgFront); cgDoor.add(at(box(.04, .16, .1, M(0xffb300, { m: .5, r: .3 })), -.03, 1.0, 1.25));
    const ftg = new THREE.TorusGeometry(.3, .08, 8, 22); { const q = ftg.attributes.position; for (let i = 0; i < q.count; i++) q.setXYZ(i, q.getX(i) * (1 + (rr() - .5) * .12), q.getY(i) * (1 + (rr() - .5) * .12), q.getZ(i) * .22 + (rr() - .5) * .03); ftg.computeVertexNormals(); } const ftube = new THREE.Mesh(ftg, M(0xffd600, { r: .55 })); ftube.rotation.x = Math.PI / 2; ftube.position.set(.02, 1.04, .15); cgG.add(ftube);
    for (const [z, cc] of [[-.4, 0xe53935], [-.15, 0x43a047]]) { const fl2 = at(box(.12, .03, .28, M(cc)), .05, .08, z); cgG.add(fl2); } cgG.add(at(sph(.13, M(0xff4081, { r: .6 }), 12), .05, 1.15, -.35)); cgG.add(at(box(.3, .1, .4, M(0x80deea, { r: .9 })), 0, .1, .35));
    col(6.6, -1.5, .35); col(6.6, -.9, .35); col(6.6, -.3, .35);
    /* 막대그래프·안전 수칙 포스터 */
    const poster = (z, w, h, draw) => { const g = new THREE.Group(); g.position.set(hw - .02, 1.6, z); g.rotation.y = -Math.PI / 2; P.add(g); g.add(at(box(w + .06, h + .06, .02, M(0x455a64)), 0, 0, -.01)); g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: ctex(Math.round(400 * w), Math.round(400 * h), draw) })), 0, 0, .005)); return g; };
    const grG = poster(.95, .95, .75, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); TXT(g, '요일별 분실물 수', w / 2, 24, 24, '#0d47a1'); const X0 = 40, Y0 = h - 30; for (let v = 0; v <= 40; v += 2) { const y = Y0 - v * 5.6; g.strokeStyle = v % 10 ? '#eceff1' : '#b0bec5'; g.beginPath(); g.moveTo(X0, y); g.lineTo(w - 10, y); g.stroke(); } BARS.forEach(([d, v], i) => { g.fillStyle = i > 4 ? '#ff8a65' : '#4fc3f7'; g.fillRect(X0 + 12 + i * 45, Y0 - v * 5.6, 28, v * 5.6); TXT(g, d, X0 + 26 + i * 45, Y0 + 16, 18, '#263238'); }); });
    const psG = poster(-3.4, .8, 1.0, (g, w, h) => { g.fillStyle = '#e3f2fd'; g.fillRect(0, 0, w, h); TXT(g, '🏊 물놀이 안전 수칙', w / 2, 30, 28, '#0d47a1'); ['🦵', '💓', '👀', '⚠️'].forEach((e, i) => { g.fillStyle = '#fff'; g.fillRect(16, 60 + i * 80, w - 32, 68); g.font = '36px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(e, 50, 94 + i * 80); g.fillStyle = '#90a4ae'; for (let k = 0; k < 3; k++) g.fillRect(84, 76 + i * 80 + k * 14, 180 - k * 30, 6); }); });
    /* 출구 */
    const exG = new THREE.Group(); exG.position.set(hw - .03, 0, 3.3); exG.rotation.y = -Math.PI / 2; P.add(exG); exG.add(at(box(1.1, 2.15, .06, M(0x546e7a, { r: .5, m: .4 })), 0, 1.07, 0)); exG.add(at(box(.9, .06, .08, M(0xbdbdbd, { m: .6 })), 0, 1.0, .05)); exG.add(at(sph(.05, M(0x550000, { e: 0xff1744, ei: 2 }), 8), .42, 1.9, .05));
    const exS = new THREE.Mesh(new THREE.PlaneGeometry(.7, .25), new THREE.MeshBasicMaterial({ map: ctex(256, 90, (g, w, h) => { g.fillStyle = '#00c853'; g.fillRect(0, 0, w, h); TXT(g, '🏃 비상구', w / 2, h / 2 + 3, 46, '#fff'); }) })); exS.position.set(0, 2.45, .05); exG.add(exS); const exL = new THREE.PointLight(0x00e676, 1.5, 4, 1.5); exL.position.set(hw - .5, 2.4, 3.3); P.add(exL);
    /* 물 마시는 곳·젖은 바닥 표지·화분 */
    P.add(at(box(.36, 1.05, .36, M(0xeceff1, { r: .5 })), 6.65, .52, 2.0)); P.add(at(cyl(.13, .13, .4, M(0x81d4fa, { t: true, op: .7 }), 12), 6.65, 1.25, 2.0)); col(6.65, 2.0, .3);
    const wf = new THREE.Group(); wf.position.set(1.9, 0, -2.5); P.add(wf); for (const s of [-1, 1]) { const pnl = at(box(.36, .62, .02, M(0xffd600, { r: .6 })), 0, .3, s * .1); pnl.rotation.x = s * .2; wf.add(pnl); } col(1.9, -2.5, .25);
    for (const [x, z] of [[-6.5, -4.0], [6.5, -4.0]]) { P.add(at(cyl(.22, .17, .4, M(0xd84315, { r: .8 }), 12), x, .2, z)); const pl = palm(c, 1.3, .1); pl.position.set(x, .35, z); pl.scale.setScalar(.42); P.add(pl); col(x, z, .3); }
    /* 샤워실 통로 */
    const shW = M(0xffffff, { r: .4, map: tileTex(c, [2, 1.2], '#e0f7fa', '#80deea', 8) });
    P.add(plane(c, 4, 2.4, shW, 3.4, 1.2, -6.5, Math.PI / 2)); P.add(plane(c, 4, 2.4, shW, 5.6, 1.2, -6.5, -Math.PI / 2)); const shF = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 4), M(0xffffff, { r: .7, map: tileTex(c, [2, 4], '#b2dfdb', '#80cbc4', 6) })); shF.rotation.x = -Math.PI / 2; shF.position.set(4.5, .005, -6.5); P.add(shF); const shC = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 4), M(0xeeeeee)); shC.rotation.x = Math.PI / 2; shC.position.set(4.5, 2.4, -6.5); P.add(shC);
    for (const z of [-5.4, -6.5, -7.6]) for (const s of [-1, 1]) { const x = 4.5 + s * 1.02; P.add(at(cyl(.07, .05, .06, M(0xbdbdbd, { m: .7, r: .3 }), 10), x, 2.0, z).rotateZ(Math.PI / 2)); P.add(at(box(.03, .5, .03, M(0xbdbdbd, { m: .7 })), x + s * .05, 1.75, z)); }
    const endGlow = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.4), new THREE.MeshBasicMaterial({ map: ctex(220, 240, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b3a4a'); gr.addColorStop(1, '#4fc3f7'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#e0f7fa'; g.fillRect(30, 40, 160, 64); TXT(g, '⬇ 파도풀', w / 2, 72, 34, '#006064'); for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(255,255,255,${.25 + i * .1})`; g.fillRect(10, 150 + i * 18, w - 20, 8); } }) })); endGlow.position.set(4.5, 1.2, -8.5); P.add(endGlow); const shL = new THREE.PointLight(0x4dd0e1, 4, 7, 1.3); shL.position.set(4.5, 1.8, -6.5); P.add(shL);
    const shDoors = [-1, 1].map(s => { const d = at(box(1.1, 2.3, .04, new THREE.MeshStandardMaterial({ color: 0xb3e5fc, transparent: true, opacity: .35, roughness: .1 })), 4.5 + s * .55, 1.15, -4.62); P.add(d); return d; });
    P.add(at(box(2.3, .1, .14, frM), 4.5, 2.4, -4.55));
    const shG = new THREE.Group(); shG.position.set(2.75, 0, -4.44); P.add(shG); shG.add(at(box(.5, .7, .04, M(0x263238, { r: .4 })), 0, 1.45, 0)); const shScr = new THREE.Mesh(new THREE.PlaneGeometry(.42, .5), new THREE.MeshBasicMaterial({ map: ctex(170, 200, (g, w, h) => { g.fillStyle = '#004d61'; g.fillRect(0, 0, w, h); TXT(g, '🚿 샤워실', w / 2, 30, 26, '#e0f7fa'); TXT(g, '안전 차례대로', w / 2, 80, 20, '#80deea'); TXT(g, '눌러 주세요', w / 2, 108, 20, '#80deea'); for (let i = 0; i < 4; i++) { g.fillStyle = '#26c6da'; g.fillRect(24 + i * 32, 140, 24, 24); } }) })); shScr.position.set(0, 1.45, .025); shG.add(shScr);
    /* 창 너머 돔 (멀리) */
    const DG = new THREE.Group(); DG.position.set(DOFF1.x, DOFF1.y, DOFF1.z); DG.rotation.y = Math.PI / 2; P.add(DG); const dp = domePool(c, true); DG.add(dp.g); DG.add(domePart(c, (x, z) => x > -9, .07));
    for (const [x, z, h] of PALMS) { const pm = palm(c, h, .25); pm.position.set(x, 0, z); pm.rotation.y = rr() * 6; DG.add(pm); }
    for (let i = 0; i < 6; i++) { const l = lounger(c, i % 2 ? 0xffffff : 0x4fc3f7); l.position.set(-8 + i * 3.2, 0, 4.2); DG.add(l); }
    const sky = skySphere(c, ctex(2048, 1024, nightSkyDraw), 62); P.add(sky);
    const eyesW = [-1, 1].map(() => { const s = sprite(c, glowTex(c, '255,240,170'), 1.7, .95); s.material.fog = false; s.renderOrder = 3; DG.add(s); return s; });
    const rbody = sprite(c, glowTex(c, '4,18,26'), 2.2, .75, false); rbody.renderOrder = 3; DG.add(rbody);
    /* 부딪힘 */
    col(-1.95, -4.2, .2);
    /* 조사할 것 */
    obj('rest', rsG, [-4.4, 2.0], '휴게 의자와 내 가방', 1.8);
    obj('radio', dkG, [3.6, 2.0], '구조대 책상의 무전기', 1.8);
    obj('guide', gdG, [5.6, 3.55], '사물함 찾기 안내판', 1.8);
    obj('lockers', lkG, [0, 3.45], '사물함', 3.2);
    obj('graph', grG, [5.9, .95], '막대그래프', 1.8);
    obj('cage', cgG, [5.7, -.9], '분실물 보관함', 1.8);
    obj('poster', psG, [5.9, -3.4], '물놀이 안전 수칙', 1.8);
    obj('shower', shG, [2.9, -3.4], '샤워실 문', 1.8);
    obj('window', winG, [-2.0, -3.3], '파도풀 유리창', 2.0);
    obj('dryer', drG, [-5.6, -2.4], '드라이어', 1.8);
    obj('vending', vdG, [-5.6, .3], '튜브 자판기', 1.8);
    obj('exit', exG, [6.0, 3.3], '출구', 1.8);
    const gog = goggleMask(c); P.add(gog);
    return { P, camR: c.camera, wT: dp.wT, eyesW, rbody, lkDoor, cgDoor, shDoors, led, ftube, gog };
  },
  objects: {
    rest(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('rest'); a.look('🎫 내 입장권', `<p>휴게 의자 옆 내 수영 가방 주머니에서 입장권을 찾았어요.</p>${ticketSVG()}`, 'ticket'); },
    radio(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('radio'); a.setFlag('radio1'); a.look('📻 구조대 무전기', radioLook1(), 'radio1'); },
    guide(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('guide'); a.look('🔑 사물함 찾기 안내', lockerGuideSVG(), 'guide'); },
    lockers(a, sel) { sel = T(sel); if (a.flag('lockers')) { a.toast('147번 사물함은 비어 있어요. 물안경은 이미 챙겼어요.', 1600); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'dial', title: '🔑 사물함 147번 찾기', intro: `<p>사물함이 한 줄에 <b>24칸</b>씩 <b>8줄</b>, 모두 192칸이에요. 내 사물함은 <b>147번</b>! 그런데 아래쪽 번호표들이 물에 젖어 지워졌어요.</p><p class="small">147번은 몇째 줄, 몇째 칸일까요? 줄은 위에서부터, 칸은 왼쪽부터 세요.</p>`,
        wheels: [ROWS, COLS], answer: ['7줄', '3칸'], no: '덜컹! 147번이 아니에요. 147 ÷ 24의 몫은 꽉 찬 줄의 수, 나머지는 그다음 줄의 칸이에요.', ok: '딸깍! 147번 사물함이 열렸어요.',
        onSolve: () => { a.setFlag('lockers'); a.done('lockers'); const r = a.refsOf(0); if (r) r.lkT = 0; a.give('goggles', '고르면 물속을 또렷하게 볼 수 있어요. 파도풀 가장자리에서 써 봐요.'); } }); },
    graph(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('graph'); a.look('📊 요일별 분실물 수', `${barSVG()}<p class="small">세로 눈금을 잘 보세요. 굵은 선마다 10씩 커져요.</p>`, 'graph'); },
    cage(a, sel) { sel = T(sel); if (a.flag('cage')) { a.toast('분실물 보관함은 열려 있어요.', 1400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🧺 분실물 보관함', intro: `<p>철망 안에 바람 빠진 노란 튜브, 슬리퍼, 수영모가 보여요. 숫자 자물쇠에 쪽지가 붙어 있어요.</p>${NOTE_CAGE}`, placeholder: '두 자리 수', max: 3, answer: '72',
        wrong: v => { v = String(v).replace(/\D/g, ''); return v === '36' ? '막대의 칸 수만 셌어요. 세로 눈금 한 칸은 2개예요!' : v === '38' ? '토요일만 셌어요. 일요일도 더해요!' : v === '34' ? '일요일만 셌어요. 토요일도 더해요!' : v === '132' ? '일주일을 모두 더했어요. 주말만 더해요!' : v === '19' || v === '17' ? '눈금 한 칸은 1개가 아니라 2개예요.' : null; },
        ok: '철컥! 보관함 문이 열렸어요.', onSolve: () => { a.setFlag('cage'); a.done('cage'); const r = a.refsOf(0); if (r) { r.cgT = 0; r.ftube.visible = false; } a.give('flatTube', '바람이 쏙 빠진 커다란 튜브예요. 공기를 넣으면 탈 수 있을 것 같아요.'); } }); },
    poster(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('poster'); a.look('🏊 물놀이 안전 수칙', safetySVG(), 'safety'); },
    shower(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; }
      if (a.flag('shower')) { a.toast('따뜻한 샤워실을 지나 파도풀로 가요!', 1200); a.goRoom(1); return; }
      if (!a.has('goggles')) { a.toast('물놀이장에 들어가려면 수영모와 <b>물안경</b>이 필요해요. 내 사물함에 있을 거예요!', 2600); return; }
      a.lock({ type: 'order', title: '🚿 샤워실 문', intro: '<p>샤워실 유리문 옆 화면에 글씨가 떠 있어요. “물놀이장에 들어가기 전, <b>안전 차례</b>대로 단추를 눌러 주세요.”</p><p class="small">네 가지만 골라 차례대로 눌러요.</p>',
        items: [{ k: 'warm', n: '준비 운동하기', e: '🤸' }, { k: 'wet', n: '샤워로 몸 적시기', e: '🚿' }, { k: 'cap', n: '수영모·물안경 쓰기', e: '🥽' }, { k: 'feet', n: '발부터 천천히 들어가기', e: '🦶' }, { k: 'eat', n: '배불리 먹고 바로 들어가기', e: '🍔' }, { k: 'dive', n: '머리부터 풍덩 뛰어들기', e: '🤽' }],
        order: ['warm', 'wet', 'cap', 'feet'], ok: '띠링! 샤워기에서 따뜻한 물이 쏴아— 유리문이 열렸어요.', onSolve: () => { a.setFlag('shower'); a.done('shower'); const r = a.refsOf(0); if (r) r.shT = 0; setTimeout(() => { a.toast('따뜻한 샤워실을 지나 계단을 내려가요…', 1600); a.goRoom(1); }, 1900); } }); },
    window(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('window'); if (a.flag('dock')) { a.look('🪟 유리창 너머 파도풀', '<p>꾸르릉 3호가 물 밖 충전 패드에 얌전히 앉아 두 눈(전조등)을 깜빡이고 있어요. 이제 하나도 안 무서워요!</p>', 'window2'); return; } a.look('🪟 유리창 너머 파도풀', '<p>2층 탈의실 유리창 아래로 파도풀이 내려다보여요. 물속 조명만 파랗게 켜진 파도풀 바닥에서 <b>빛나는 눈 두 개</b>가 꾸르륵 꾸르륵 기어다녀요. 지나간 자리는 반짝반짝 깨끗해지고요.</p><p>형들이 말한 <b>꾸르륵 괴물</b>일까요? 그런데… 늘 같은 길로만 빙글빙글 돌고 있어요. <b>세모 모양</b>으로요.</p>', 'window'); },
    dryer(a) { a.toast('드라이어는 밤이라 전기가 끊겼어요. 위이잉~ 소리도 안 나요.', 1800); },
    vending(a) { a.toast('튜브·물안경 자판기예요. 동전이 없어요… 지금은 쓸 수 없어요.', 1800); },
    exit(a) { a.toast('철컥! 잠겨 있어요. 문 위 안내: “밤 9시 ~ 아침 7시 자동 잠금”', 2200); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return;
    r.wT.offset.set((tt * .02) % 1, (tt * .013) % 1); goggleUpdate(r.gog, r.camR, a.sel === 'goggles');
    r.led.material.emissiveIntensity = (tt % 1.2) < .6 ? 2 : .2;
    let { x, z, ang } = robotOnPath(tt), y = poolY(z) + .36; if (a.flag('dock')) { x = -5; z = -.85; ang = 0; y = .5; }
    r.rbody.position.set(x, a.flag('dock') ? .1 : poolY(z) + .2, z); r.rbody.visible = !a.flag('dock'); r.eyesW.forEach((s, i) => { const sx = (i ? .25 : -.25); s.position.set(x + Math.cos(ang) * sx + Math.sin(ang) * .6, y, z - Math.sin(ang) * sx + Math.cos(ang) * .6); s.material.opacity = .75 + .25 * Math.sin(tt * 3 + i); });
    if (r.lkT !== undefined && r.lkT < 2) r.lkT += dt; if (a.flag('lockers') && r.lkT === undefined) r.lkT = 2; r.lkDoor.rotation.y = r.lkT !== undefined ? -sm(r.lkT, 0, .7) * 1.9 : 0;
    if (r.cgT !== undefined && r.cgT < 2) r.cgT += dt; if (a.flag('cage') && r.cgT === undefined) { r.cgT = 2; r.ftube.visible = false; } r.cgDoor.rotation.y = r.cgT !== undefined ? -sm(r.cgT, 0, .8) * 1.6 : 0;
    if (r.shT !== undefined && r.shT < 2) r.shT += dt; if (a.flag('shower') && r.shT === undefined) r.shT = 2; const so = r.shT !== undefined ? sm(r.shT, 0, 1) : 0; r.shDoors.forEach((d, i) => d.position.x = 4.5 + (i ? 1 : -1) * (.55 + so * .95));
    const gc = tt % 14; if (gc < .1 && !r.gT && a.S && a.S.started && !a.S.won && a.beep) { r.gT = 1; try { a.beep(150, .12, 'triangle', .05); setTimeout(() => a.beep(118, .14, 'triangle', .05), 150); setTimeout(() => a.beep(92, .22, 'triangle', .05), 320); } catch (e) { } } if (gc > .5) r.gT = 0;
  },
};
/* ===================== 방 2: 파도풀 돔 (지름 32 m) ===================== */
const ST2 = { x0: -14.0, x1: -9.8, z0: 1.4, z1: 3.6, H: 3.5, n: 16 };
const RAMP = { x: -5, z0: -5.6, z1: -1.5 }, PAD = { x: -5, z: -.85 }, SPL = { x: 9.0, z: 8.4, r: 2.2 };
const LOUNGE_X = [-8, -4.8, -1.6, 1.6, 4.8, 8];
function radioLook2() { return RADIO('<b>지지직… 꾸르륵…</b> 잘 내려왔어, 꼬마 구조대원! 바깥으로 나갈 길은 동쪽 <b>용오름 슬라이드</b>뿐이야. 그런데 슬라이드 타워 문은 <b>구조대 카드</b>를 대야 열려. 그 카드를… 물속에서 눈이 빛나는 저 녀석이 꿀꺽 삼켜 버렸지 뭐야!<br>무서워 말고 <b>물안경</b>을 쓰고 물속을 들여다봐. 녀석이 다니는 길에 녀석을 불러내는 번호가 숨어 있어. 그 번호를 <b>도킹 기둥</b>에 넣으면 녀석이 물 밖으로 나올 거야.<br>참, 슬라이드는 <b>튜브</b> 없이는 못 타! <b>감시탑 의자</b>에 발 펌프가 걸려 있을 거야.') + '<p class="small">초소 책상 위 무전기예요. 이번에도 듣기만 돼요.</p>'; }
function triDecalTex(c) {
  return c.ctex(1024, 1024, (g, w, h) => {
    g.clearRect(0, 0, w, h); const X = x => (x + 8) / 16 * w, Y = z => (1 + z / 16) * h; const P3 = [TRI.A, TRI.B, TRI.C].map(([x, z]) => [X(x), Y(z)]);
    g.lineJoin = 'round'; g.lineCap = 'round';
    g.strokeStyle = 'rgba(255,253,231,.35)'; g.lineWidth = 34; g.beginPath(); P3.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.stroke();
    g.strokeStyle = '#fffde7'; g.lineWidth = 14; g.stroke();
    for (let i = 0; i < 3; i++) { const [x0, y0] = P3[i], [x1, y1] = P3[(i + 1) % 3]; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, an = Math.atan2(y1 - y0, x1 - x0); g.save(); g.translate(mx, my); g.rotate(an); g.fillStyle = '#ffeb3b'; g.beginPath(); g.moveTo(26, 0); g.lineTo(-14, -20); g.lineTo(-14, 20); g.closePath(); g.fill(); g.restore(); }
    const arc = (k, deg, lab, col) => { const [x, y] = P3[k], [xa, ya] = P3[(k + 1) % 3], [xb, yb] = P3[(k + 2) % 3]; const a1 = Math.atan2(ya - y, xa - x), a2 = Math.atan2(yb - y, xb - x); g.strokeStyle = col; g.lineWidth = 9; g.beginPath(); let s = a1, e = a2; let d = e - s; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; g.arc(x, y, 70, s, s + d, d < 0); g.stroke(); const am = s + d / 2; g.font = 'bold 76px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = 'rgba(0,60,80,.8)'; g.strokeText(lab, x + Math.cos(am) * 150, y + Math.sin(am) * 150); g.fillStyle = col; g.fillText(lab, x + Math.cos(am) * 150, y + Math.sin(am) * 150); };
    arc(0, 65, '65°', '#fff59d'); arc(1, 45, '45°', '#fff59d'); arc(2, 70, '?', '#ff8a80');
  });
}
function lifeChair(c) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const wm = M(0xfafafa, { r: .5 }), rm = M(0xe53935, { r: .6 });
  for (const [x, z] of [[-.55, -.45], [.55, -.45], [-.55, .55], [.55, .55]]) g.add(rod(c, [x * 1.15, 0, z * 1.2], [x * .7, 2.1, z * .6], .05, wm, 8));
  for (const y of [.5, 1.0, 1.5]) g.add(at(box(.9, .05, .05, wm), 0, y, .5 - y * .09));
  g.add(at(box(.9, .1, .75, rm), 0, 2.15, 0)); g.add(at(box(.9, .6, .08, rm), 0, 2.48, .36)); for (const s of [-1, 1]) g.add(at(box(.06, .3, .7, wm), s * .45, 2.35, 0));
  g.add(at(cyl(.03, .03, 1.5, wm, 6), .4, 2.9, .3)); const um = new THREE.Mesh(new THREE.ConeGeometry(.9, .45, 8, 1, true), M(0xff7043, { r: .7, side: THREE.DoubleSide })); um.position.set(.4, 3.7, .3); g.add(um);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.28, .08, 8, 18), M(0xff5722, { r: .6 })); ring.position.set(-.5, 1.3, .62); ring.rotation.y = .3; g.add(ring);
  const pump = new THREE.Group(); pump.position.set(.32, .9, .66); g.add(pump); pump.add(at(box(.26, .1, .34, M(0xffca28, { r: .5 })), 0, -.45, .05)); pump.add(at(box(.22, .06, .2, M(0x37474f)), 0, -.37, .05)); pump.add(rod(c, [0, -.4, -.1], [0, .1, -.04], .015, M(0x212121))); pump.add(at(cyl(.03, .03, .05, M(0x9e9e9e), 6), 0, .12, -.04));
  return { g, pump };
}
function booth(c) {
  const { THREE, M, box, at } = c; const g = new THREE.Group(); const rm = M(0xd32f2f, { r: .6 }), wm = M(0xfafafa, { r: .6 });
  g.add(at(box(1.8, 2.5, .1, rm), 0, 1.25, -.6)); for (const s of [-1, 1]) g.add(at(box(.1, 2.5, 1.3, rm), s * .9, 1.25, 0)); g.add(at(box(2.1, .12, 1.6, wm), 0, 2.56, .05));
  g.add(at(box(1.8, .9, .1, rm), 0, .45, .6)); g.add(at(box(1.9, .06, .5, M(0xffffff, { r: .7, map: plankTex(c, [1, 1], [200, 160, 120], { n: 3 }) })), 0, .93, .5));
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .36), new THREE.MeshBasicMaterial({ map: c.ctex(512, 108, (gg, w, h) => { gg.fillStyle = '#fafafa'; gg.fillRect(0, 0, w, h); TXT(gg, '🛟 구조대 초소', w / 2, h / 2 + 3, 58, '#c62828'); }) })); sg.position.set(0, 2.25, .66); g.add(sg);
  const rad = new THREE.Group(); rad.position.set(-.35, .96, .45); g.add(rad); rad.add(at(box(.13, .28, .08, M(0x212121, { r: .5 })), 0, .14, 0)); rad.add(at(c.cyl(.012, .012, .24, M(0x424242), 5), .045, .4, 0)); const led = at(c.sph(.02, M(0x1b5e20, { e: 0x00e676, ei: 1.5 }), 8), -.03, .24, .045); rad.add(led);
  g.add(at(box(.3, .01, .22, M(0xfafafa)), .3, .965, .5)); const rg = new THREE.Mesh(new THREE.TorusGeometry(.3, .08, 8, 18), M(0xff5722, { r: .6 })); rg.position.set(.96, 1.4, .1); rg.rotation.y = Math.PI / 2; g.add(rg);
  return { g, led };
}
const room2 = {
  id: 'wave', name: '파도풀 돔',
  bounds: { type: 'circle', r: 16 },
  start: { x: -7.6, z: 2.5, yaw: -Math.PI / 2 },
  backStart: { x: -7.6, z: 2.5, yaw: -Math.PI / 2 },
  bg: 0x07101f, exposure: 1.15, models: [], decoys: ['bucket', 'snack', 'wavebtn'],
  sparkY: { pa: 2.9, swim: 2.7, pool: 1.1, dock: 1.75, robot: 1.5, chair: 4.2, gate: 3.0 },
  intro: '와, 한밤의 파도풀! 물속 조명만 파랗게 켜져 있어요. 빛나는 눈이 물속을 빙글빙글 돌고 있어요…',
  hints: [
    '<b>구조대 초소</b>의 무전기를 먼저 들어 봐요. <b>물안경</b>을 고른 채로 파도풀 가장자리를 눌러 물속을 들여다봐요. <b>감시탑 의자</b>도 살펴보고, <b>생존 수영 안내판</b>도 꼭 읽어 둬요(나중에 필요해요).',
    '물속 세모 길의 두 각은 65°, 45°예요. 삼각형 세 각을 모두 더하면 180°! 로봇 쓰레기통: 알갱이 크기가 다르면 체, 쇠는 자석, 물에 녹은 소금은 물을 증발, 물에 안 녹는 흙은 거름종이. 바람 빠진 튜브와 펌프는 소지품에서 차례로 눌러 <b>합쳐요</b>.',
    '도킹 기둥 <b>70</b> (180 − 65 − 45). 로봇: 블록 섞인 모래 → 체, 쇠 머리핀 → 자석, 소금물 → 증발, 흙탕물 → 거름종이. 바람 빠진 튜브 + 발 펌프 = 빵빵한 튜브. <b>구조대 카드</b>를 골라 동쪽 <b>슬라이드 타워 문</b>에 대요.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 2502; const P = scene;
    P.add(new THREE.HemisphereLight(0x9cc0de, 0x1b2430, .4)); P.add(new THREE.AmbientLight(0x4a5a70, .16));
    const moon = new THREE.DirectionalLight(0xa8c0ff, .3); moon.position.set(-20, 30, -12); P.add(moon);
    P.add(skySphere(c, ctex(2048, 1024, nightSkyDraw), 64));
    P.add(groundAll(c));
    for (let i = 0; i < 70; i++) { const an = rr() * Math.PI * 2, rd = 42 + rr() * 16; const s = sprite(c, glowTex(c, rr() < .7 ? '255,206,120' : '255,240,210'), .8 + rr() * 1.3, .85); s.material.fog = false; s.position.set(Math.cos(an) * rd, .6 + rr() * 3.5, Math.sin(an) * rd); P.add(s); }
    /* 돔·파도풀 */
    const ds = domeShell(c, .1); P.add(ds.g); const dp = domePool(c, false); P.add(dp.g);
    const decal = new THREE.Mesh(dp.floor.geometry.clone(), new THREE.MeshBasicMaterial({ map: triDecalTex(c), transparent: true, opacity: 0, depthWrite: false })); { const q = decal.geometry.attributes.position, u = decal.geometry.attributes.uv; for (let i = 0; i < q.count; i++) { q.setY(i, q.getY(i) + .03); u.setXY(i, (q.getX(i) + 8) / 16, -q.getZ(i) / 16); } q.needsUpdate = true; } decal.renderOrder = 1; P.add(decal);
    /* 수심 표시·파도 기계 창살·파도풀 간판 */
    for (const x of [-10, 0, 10]) { const t = new THREE.Mesh(new THREE.PlaneGeometry(.7, .22), new THREE.MeshBasicMaterial({ map: ctex(160, 50, (g, w, h) => { g.fillStyle = '#fafafa'; g.fillRect(0, 0, w, h); TXT(g, '수심 0.5 m', w / 2, h / 2 + 2, 26, '#0d47a1'); }) })); t.rotation.x = -Math.PI / 2; t.position.set(x, .085, -1.42); P.add(t); }
    for (let i = 0; i < 9; i++) { const an = Math.PI + .5 + i * (Math.PI - 1) / 8, R = DOME.pool - .02; const gx = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .5), M(0x37474f, { r: .5, map: ctex(64, 32, (g, w, h) => { g.fillStyle = '#455a64'; g.fillRect(0, 0, w, h); g.fillStyle = '#1c262b'; for (let k = 0; k < 8; k++) g.fillRect(4 + k * 7.6, 4, 4, h - 8); }) })); gx.position.set(Math.cos(an) * R, poolY(Math.sin(an) * R) * .55, Math.sin(an) * R); gx.lookAt(0, gx.position.y, 0); P.add(gx); }
    const bigS = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.3), new THREE.MeshBasicMaterial({ map: ctex(900, 195, (g, w, h) => { g.fillStyle = '#01579b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4fc3f7'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); TXT(g, '🌊 파도섬 파도풀 🌊', w / 2, h / 2 + 4, 104, '#e1f5fe'); }) })); bigS.position.set(0, 6.0, -14.2); P.add(bigS); P.add(at(box(6.2, .1, .1, M(0x90a4ae)), 0, 6.7, -14.25));
    for (const s of [-1, 1]) P.add(rod(c, [s * 2.8, 6.6, -14.25], [s * 2.4, 13.6, -6.2], .025, M(0x90a4ae)));
    /* 깃발 줄 */
    const flagT = ['#ef5350', '#ffca28', '#66bb6a', '#42a5f5', '#ab47bc']; for (let i = 0; i < 28; i++) { const x = -13 + i * (26 / 27), y = 6.3 - Math.sin(i / 27 * Math.PI) * 1.2; const f = new THREE.Mesh(new THREE.ConeGeometry(.16, .34, 3), M(new THREE.Color(flagT[i % 5]).getHex(), { r: .7 })); f.rotation.z = Math.PI; f.position.set(x, y - .2, -7.5); P.add(f); }
    P.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([...Array(29)].map((_, i) => new THREE.Vector3(-13 + i * (26 / 28), 6.3 - Math.sin(i / 28 * Math.PI) * 1.2, -7.5))), new THREE.LineBasicMaterial({ color: 0xcfd8dc })));
    /* 청소 로봇 경사로·충전 패드 */
    const rLen = Math.hypot(RAMP.z1 - RAMP.z0, -.02 - poolY(RAMP.z0)), rAng = Math.atan2(-.02 - poolY(RAMP.z0), RAMP.z1 - RAMP.z0);
    const ramp = at(box(1.5, .08, rLen, M(0x90a4ae, { r: .6, map: ctex(64, 256, (g, w, h) => { g.fillStyle = '#9fb2bb'; g.fillRect(0, 0, w, h); g.fillStyle = '#7d8f97'; for (let k = 0; k < 16; k++) g.fillRect(0, k * 16, w, 5); }) })), RAMP.x, (-.02 + poolY(RAMP.z0)) / 2 - .04, (RAMP.z0 + RAMP.z1) / 2); ramp.rotation.x = -rAng; P.add(ramp);
    const robG = new THREE.Group(); robG.position.set(PAD.x, 0, PAD.z); P.add(robG);
    robG.add(at(box(1.5, .08, 1.3, M(0xffffff, { r: .6, map: ctex(128, 112, (g, w, h) => { g.fillStyle = '#263238'; g.fillRect(0, 0, w, h); g.save(); g.beginPath(); g.rect(10, 10, w - 20, h - 20); g.rect(w, 0, -w, h); g.clip('evenodd'); for (let k = -10; k < 30; k++) { g.fillStyle = k % 2 ? '#ffca28' : '#212121'; g.beginPath(); g.moveTo(k * 12, 0); g.lineTo(k * 12 + 12, 0); g.lineTo(k * 12 + 12 - h, h); g.lineTo(k * 12 - h, h); g.fill(); } g.restore(); TXT(g, '⚡', w / 2, h / 2 + 2, 40, '#ffeb3b'); }) })), 0, .04, 0));
    const rb = robotModel(c); robG.add(rb.g);
    /* 도킹 기둥 */
    const dkG = new THREE.Group(); dkG.position.set(-6.8, 0, -.8); P.add(dkG); dkG.add(at(box(.42, 1.35, .32, M(0xeceff1, { r: .5, m: .2 })), 0, .67, 0)); dkG.add(at(box(.46, .14, .36, M(0xffca28)), 0, .07, 0));
    const dkScr = new THREE.Mesh(new THREE.PlaneGeometry(.34, .3), new THREE.MeshBasicMaterial({ map: ctex(170, 150, (g, w, h) => { g.fillStyle = '#004d40'; g.fillRect(0, 0, w, h); TXT(g, '🔌 로봇 부르기', w / 2, 26, 22, '#b2dfdb'); TXT(g, '모퉁이 각도', w / 2, 66, 22, '#e0f2f1'); g.fillStyle = '#e0f2f1'; g.fillRect(40, 92, 90, 34); TXT(g, '? °', w / 2, 110, 26, '#004d40'); }) })); dkScr.position.set(0, 1.08, .165); dkG.add(dkScr);
    const dkLed = at(sph(.045, M(0x7f0000, { e: 0xff1744, ei: 2 }), 10), 0, 1.4, 0); dkG.add(dkLed);
    /* 감시탑 의자 */
    const ch = lifeChair(c); ch.g.position.set(4.2, 0, -.9); P.add(ch.g);
    /* 구조대 초소 */
    const bt = booth(c); bt.g.position.set(-11.6, 0, 5.4); bt.g.rotation.y = Math.atan2(.887, -.463); P.add(bt.g); const btL = new THREE.PointLight(0xffd59a, 3, 9, 1.4); btL.position.set(-10.8, 2.3, 4.9); P.add(btL);
    /* 생존 수영 안내판 */
    const swG = new THREE.Group(); swG.position.set(-6.8, 0, 9.6); swG.rotation.y = Math.atan2(.447, -.894); P.add(swG); for (const s of [-1, 1]) swG.add(at(cyl(.05, .05, 2.4, M(0x90a4ae), 8), s * .9, 1.2, -.03));
    swG.add(at(box(1.96, 1.36, .05, M(0xef6c00)), 0, 1.7, -.03)); swG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.86, 1.26), new THREE.MeshBasicMaterial({ map: ctex(744, 504, (g, w, h) => { g.fillStyle = '#fff3e0'; g.fillRect(0, 0, w, h); TXT(g, '🛟 생존 수영, 꼭 기억해요!', w / 2, 44, 44, '#e65100'); ['🛟', '🌟', '📢', '🧴'].forEach((e, i) => { const x = 20 + (i % 2) * 362, y = 92 + Math.floor(i / 2) * 200; g.fillStyle = '#fff'; g.fillRect(x, y, 342, 186); g.font = '70px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(e, x + 60, y + 93); g.fillStyle = '#ffcc80'; for (let k = 0; k < 4; k++) g.fillRect(x + 120, y + 40 + k * 32, 190 - k * 24, 12); }); }) })), 0, 1.7, .0));
    /* 유아풀(파란 슬라이드 끝) */
    const spG = new THREE.Group(); spG.position.set(SPL.x, 0, SPL.z); P.add(spG);
    spG.add(at(new THREE.Mesh(new THREE.CylinderGeometry(SPL.r + .15, SPL.r + .15, .38, 40, 1, true), M(0x4fc3f7, { r: .5, side: THREE.DoubleSide })), 0, .19, 0)); spG.add(at(new THREE.Mesh(new THREE.TorusGeometry(SPL.r + .15, .1, 6, 40), M(0xfafafa, { r: .6 })).rotateX(Math.PI / 2), 0, .38, 0));
    const spW = new THREE.Mesh(new THREE.CircleGeometry(SPL.r + .1, 40), new THREE.MeshStandardMaterial({ color: 0x80deea, roughness: .1, transparent: true, opacity: .75, emissive: 0x0097a7, emissiveIntensity: .6, map: waterTex(c, [2, 2]) })); spW.rotation.x = -Math.PI / 2; spW.position.y = .26; spG.add(spW);
    spG.add(at(cyl(.12, .16, 1.3, M(0x81c784, { r: .6 }), 10), -.6, .65, -.4)); const cap = new THREE.Mesh(new THREE.SphereGeometry(.85, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0xef5350, { r: .6 })); cap.scale.y = .55; cap.position.set(-.6, 1.3, -.4); spG.add(cap); for (let k = 0; k < 6; k++) { const an = k / 6 * Math.PI * 2; spG.add(at(sph(.09, M(0xffffff), 6), -.6 + Math.cos(an) * .45, 1.45, -.4 + Math.sin(an) * .45)); }
    /* 모래놀이 양동이 */
    const bkG = new THREE.Group(); bkG.position.set(4.6, 0, 8.8); P.add(bkG); bkG.add(at(cyl(.2, .14, .3, M(0x42a5f5, { r: .6 }), 14), 0, .15, 0)); bkG.add(at(box(.08, .02, .4, M(0xffca28)), .3, .02, .1)); bkG.add(rod(c, [.3, .02, -.1], [.3, .35, -.35], .02, M(0xffca28)));
    /* 매점 */
    const ksG = new THREE.Group(); ksG.position.set(0, 0, 13.6); ksG.rotation.y = Math.PI; P.add(ksG); ksG.add(at(box(3, 2.4, 1.5, M(0xfff3e0, { r: .7 })), 0, 1.2, 0)); ksG.add(at(box(2.6, 1.3, .04, M(0xffffff, { r: .5, m: .3, map: ctex(64, 128, (g, w, h) => { g.fillStyle = '#b0bec5'; g.fillRect(0, 0, w, h); g.fillStyle = '#78909c'; for (let k = 0; k < 16; k++) g.fillRect(0, k * 8, w, 2); }) })), 0, 1.35, .76));
    const kS = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .45), new THREE.MeshBasicMaterial({ map: ctex(480, 90, (g, w, h) => { g.fillStyle = '#ff7043'; g.fillRect(0, 0, w, h); TXT(g, '🍦 매점 · 🍟 간식', w / 2, h / 2 + 3, 50, '#fff'); }) })); kS.position.set(0, 2.25, .77); ksG.add(kS); ksG.add(at(box(3.2, .12, 1.9, M(0x26a69a)), 0, 2.46, .15));
    /* 파도 기계 단추 */
    const wvG = new THREE.Group(); wvG.position.set(11.0, 0, -.7); P.add(wvG); wvG.add(at(cyl(.05, .05, 1.1, M(0x90a4ae), 8), 0, .55, 0)); wvG.add(at(box(.34, .3, .16, M(0x1565c0)), 0, 1.2, 0)); wvG.add(at(cyl(.08, .08, .05, M(0x8e0000, { e: 0x5a0000, ei: .5 }), 14).rotateX(Math.PI / 2), 0, 1.22, .09));
    /* 슬라이드 타워 문(동쪽) */
    const gtG = new THREE.Group(); gtG.position.set(15.35, 0, 3.5); gtG.rotation.y = -Math.PI / 2; P.add(gtG); const gfm = M(0xc62828, { r: .5, m: .2 }); const gtL = new THREE.PointLight(0xffb0a0, 5, 9, 1.3); gtL.position.set(14.0, 3.0, 3.5); P.add(gtL);
    gtG.add(at(box(.14, 2.7, .3, gfm), -1.2, 1.35, 0)); gtG.add(at(box(.14, 2.7, .3, gfm), 1.2, 1.35, 0)); gtG.add(at(box(2.54, .2, .3, gfm), 0, 2.75, 0));
    const gdoors = [-1, 1].map(s => { const d = at(box(1.12, 2.55, .05, new THREE.MeshStandardMaterial({ color: 0xb3e5fc, transparent: true, opacity: .32, roughness: .1 })), s * .57, 1.28, 0); gtG.add(d); return d; });
    const gS = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .5), new THREE.MeshBasicMaterial({ map: ctex(480, 100, (g, w, h) => { g.fillStyle = '#c62828'; g.fillRect(0, 0, w, h); TXT(g, '🐉 용오름 슬라이드 타워 ➡', w / 2, h / 2 + 3, 44, '#fff59d'); }) })); gS.position.set(0, 3.12, .16); gtG.add(gS); gtG.add(at(box(2.5, .54, .1, M(0x7f0000)), 0, 3.12, .1)); const tunL = new THREE.PointLight(0xfff3e0, 3, 6, 1.4); tunL.position.set(16.4, 2.2, 3.5); P.add(tunL);
    const rdr = new THREE.Group(); rdr.position.set(1.5, 1.25, .12); gtG.add(rdr); rdr.add(at(box(.18, .28, .06, M(0x263238)), 0, 0, 0)); const rdL = at(sph(.03, M(0x7f0000, { e: 0xff1744, ei: 2 }), 8), 0, .09, .035); rdr.add(rdL); rdr.add(at(box(.12, .08, .01, M(0x80deea, { e: 0x26c6da, ei: .6 })), 0, -.04, .035));
    const tun = new THREE.Group(); tun.position.set(16.3, 0, 3.5); P.add(tun); tun.add(at(box(1.9, .1, 2.6, M(0x78909c)), 0, .05, 0)); for (const s of [-1, 1]) tun.add(at(box(1.9, 2.8, .1, M(0x90a4ae, { r: .6 })), 0, 1.4, s * 1.3)); tun.add(at(box(1.9, .1, 2.7, M(0x90a4ae)), 0, 2.85, 0));
    /* 탈의실 계단(서쪽) */
    const stG0 = new THREE.Group(); stG0.position.set(-11.9, 0, 2.5); P.add(stG0); const stG = new THREE.Group(); stG.position.set(11.9, 0, -2.5); stG0.add(stG); const stM = M(0xffffff, { r: .6, map: tileTex(c, [1, 2], '#e0f2f1', '#80cbc4', 4) }), stE = M(0xffca28, { r: .6 });
    const run = (ST2.x1 - ST2.x0) / ST2.n, rise = ST2.H / ST2.n; for (let i = 0; i < ST2.n; i++) { const h = ST2.H - i * rise, x = ST2.x0 + (i + .5) * run; stG.add(at(box(run + .01, h, ST2.z1 - ST2.z0, stM), x, h / 2, (ST2.z0 + ST2.z1) / 2)); stG.add(at(box(.06, .02, ST2.z1 - ST2.z0, stE), x + run / 2 - .04, h + .005, (ST2.z0 + ST2.z1) / 2)); }
    stG.add(at(box(1.3, ST2.H, ST2.z1 - ST2.z0, stM), ST2.x0 - .65, ST2.H / 2, (ST2.z0 + ST2.z1) / 2));
    for (const z of [ST2.z0 - .05, ST2.z1 + .05]) { stG.add(rod(c, [ST2.x1, 1.0, z], [ST2.x0, ST2.H + 1.0, z], .035, M(0xb0bec5, { m: .6, r: .3 }))); for (let i = 0; i <= 4; i++) { const x = ST2.x1 + (ST2.x0 - ST2.x1) * i / 4, y = ST2.H * i / 4; stG.add(rod(c, [x, y, z], [x, y + 1.0, z], .02, M(0xb0bec5, { m: .6, r: .3 }))); } }
    stG.add(at(box(.1, 2.5, 2.4, M(0x546e7a)), -15.35, ST2.H + 1.25, 2.5)); const stD = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.2), new THREE.MeshBasicMaterial({ map: ctex(180, 220, (g, w, h) => { const gg = g.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#b2ebf2'); gg.addColorStop(1, '#4dd0e1'); g.fillStyle = gg; g.fillRect(0, 0, w, h); TXT(g, '⬆ 탈의실 (2층)', w / 2, 40, 22, '#006064'); }) })); stD.rotation.y = Math.PI / 2; stD.position.set(-15.28, ST2.H + 1.15, 2.5); stG.add(stD);
    /* 바깥: 탈의실 건물(2층 창이 돔을 내려다봄) */
    const bld = new THREE.Group(); P.add(bld); bld.add(at(box(9, 7.4, 14, M(0xe0e0e0, { r: .8 })), -21, 3.7, -2)); bld.add(at(box(1.2, 2.4, 2.2, M(0xcfd8dc, { r: .7 })), -16.0, ST2.H + 1.2, 2.5));
    const bwin = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 2.1), new THREE.MeshBasicMaterial({ map: ctex(360, 105, (g, w, h) => { g.fillStyle = '#9fe3ee'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, 0, w, 22); g.fillStyle = '#455a64'; for (let k = 0; k <= 4; k++) g.fillRect(k * (w - 6) / 4, 0, 6, h); }) })); bwin.rotation.y = Math.PI / 2; bwin.position.set(-16.48, ST2.H + 1.65, -4.0); bld.add(bwin);
    /* 바깥: 슬라이드 타워·슬라이드·바깥 풀 */
    const twG = new THREE.Group(); twG.position.set(TW.x, 0, TW.z); P.add(twG); const tw = towerModel(c); twG.add(tw.g);
    const rc = redCurve(THREE), bc = blueCurve(THREE); twG.add(flumeMesh(c, rc, 0xe53935)); twG.add(slideMesh(c, bc, 0x1e88e5)); twG.add(slideSupports(c, rc, 16)); twG.add(slideSupports(c, bc, 10)); const op = outdoorPool(c); twG.add(op.g);
    for (let i = 1; i < 10; i++) { const p = bc.getPointAt(i / 10), wx = p.x + TW.x, wz = p.z + TW.z; if (p.y >= 1 && Math.hypot(wx, wz) < 15.4) col(wx, wz, .3); }
    /* 야자수·선베드·파라솔·가로등 */
    for (const [x, z, h] of PALMS) { P.add(at(cyl(.62, .55, .5, M(0xbcaaa4, { r: .8 }), 16), x, .25, z)); const pm = palm(c, h, .25); pm.position.set(x, .45, z); pm.rotation.y = rr() * 6; P.add(pm); col(x, z, .72); }
    LOUNGE_X.forEach((x, i) => { const l = lounger(c, i % 2 ? 0xffffff : 0x4fc3f7); l.position.set(x, 0, 4.2); P.add(l); col(x, 3.65, .45); col(x, 4.55, .45); });
    for (const [x, cc] of [[-3.2, 0xff7043], [3.2, 0x26c6da], [6.4, 0xffca28]]) { const u = umbrella(c, cc); u.position.set(x, 0, 4.1); u.rotation.y = rr(); P.add(u); col(x, 4.1, .12); }
    for (const [x, z] of [[-13.6, 7.8], [13.4, 7.4], [-3.4, 14.6], [6.6, 13.6]]) { P.add(at(cyl(.05, .07, 3.2, M(0x37474f), 6), x, 1.6, z)); P.add(at(sph(.16, M(0xfff3e0, { e: 0xffcc80, ei: 1.5 }), 10), x, 3.25, z)); const s = sprite(c, glowTex(c, '255,210,140'), 2.0, .65); s.position.set(x, 3.25, z); P.add(s); col(x, z, .15); }
    /* 부딪힘 */
    for (let x = -15.4; x <= 15.41; x += .45) col(x, -1.85, .25);
    for (const x of [-14.6, -13.5, -12.4, -11.3, -10.4]) col(x, 2.5, 1.1);
    col(-11.6, 5.4, 1.0); col(-6.8, 9.6, .9); col(SPL.x, SPL.z, SPL.r + .25); col(4.6, 8.8, .3); col(-1.0, 13.6, .9); col(1.0, 13.6, .9); col(4.2, -.9, .7); col(11.0, -.7, .25); col(-6.8, -.8, .35); col(PAD.x, PAD.z, .75);
    /* 조사할 것 */
    const poolG = new THREE.Group(); poolG.position.set(0, 0, -1.6); P.add(poolG); hit(c, poolG, 26, 1.2, .3, 0, .4, 0);
    obj('back', stG0, [-8.9, 2.5], '탈의실 계단', 1.8);
    obj('pa', bt.g, [-10.18, 4.66], '구조대 초소', 1.9);
    obj('swim', swG, [-6.13, 8.26], '생존 수영 안내판', 1.9);
    obj('pool', poolG, [0, -.7], '파도풀 물속', 6);
    obj('dock', dkG, [-6.8, .45], '로봇 도킹 기둥', 1.6);
    obj('robot', robG, [-5.0, .45], '충전 패드', 1.6);
    obj('chair', ch.g, [4.2, .5], '감시탑 의자', 1.8);
    obj('gate', gtG, [14.1, 3.5], '슬라이드 타워 문', 2.0);
    obj('bucket', bkG, [4.0, 8.0], '양동이', 1.6);
    obj('snack', ksG, [0, 11.5], '매점', 2.0);
    obj('wavebtn', wvG, [11.0, .5], '파도 기계 단추', 1.6);
    const gog = goggleMask(c); P.add(gog);
    return { P, camR: c.camera, wT: dp.wT, water: dp.water, decal, rb, robG, dkLed, dkScr, pump: ch.pump, led: bt.led, rdL, gdoors, gog, spWT: spW.material.map };
  },
  objects: {
    back(a, sel) { a.goRoom(0); },
    pa(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('pa'); a.setFlag('radio2'); a.look('📻 구조대 초소 무전기', radioLook2(), 'radio2'); },
    swim(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('swim'); a.look('🛟 생존 수영 안내판', `${swimSVG()}<p class="small">오늘 생존 수영 교실에서 배운 내용이에요. 잘 기억해 둬요!</p>`, 'swim'); },
    pool(a, sel) {
      if (sel === 'goggles') { a.done('pool'); a.setFlag('uw'); a.look('🥽 물안경으로 본 물속', `<p>물안경을 쓰니 물속이 또렷해요! 빛나는 눈의 주인은 둥글고 노란 무언가인데, 너무 빨라서 잘 안 보여요. 그 녀석이 지나가는 바닥에 <b>세모 길</b>이 그려져 있어요.</p>${triSVG()}<p class="small">모퉁이마다 각도가 적혀 있는데, 마지막 모퉁이는 물때가 껴서 <b>?</b>로만 보여요.</p>`, 'tri'); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast(a.flag('uw') ? '물안경을 고르면 물속 세모 길이 다시 보여요.' : '물이 출렁여서 바닥이 잘 안 보여요. <b>물안경</b>을 고르고 다시 들여다볼까요?', 2400); },
    dock(a, sel) { sel = T(sel); if (a.flag('dock')) { a.toast('도킹 기둥에 초록불이 켜져 있어요. 로봇이 충전 중이에요.', 1800); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🔌 로봇 도킹 기둥', intro: '<p>기둥 화면에 글씨가 떠 있어요.</p><div class="paper" style="background:#e0f2f1;border:2px solid #00897b;line-height:1.7;text-align:left">🤖 <b>청소 로봇 불러들이기</b><br>로봇 청소 길(세모)의 <b>물음표 모퉁이 각도</b>를 넣으면 로봇이 충전하러 돌아와요.</div><p class="small">숫자만 넣어요. (° 빼고)</p>', placeholder: '각도', max: 3, answer: '70',
        wrong: v => { v = String(v).replace(/\D/g, ''); return v === '110' ? '두 각을 더하기만 했어요. 세모의 세 각을 모두 더하면 180°예요!' : v === '115' || v === '135' ? '한 각만 뺐어요. 180에서 65와 45를 둘 다 빼요.' : v === '20' ? '두 각의 차를 구했어요. 세 각의 합 180°를 떠올려요.' : v === '250' ? '네모(사각형)는 360°지만 세모(삼각형)는 180°예요!' : null; },
        ok: '삐빅! 도킹 신호를 보냈어요. 물속 눈이 이쪽으로 다가와요!', onSolve: () => { a.setFlag('dock'); a.done('dock'); const r = a.refsOf(1); if (r) r.dkT = 0; } }); },
    robot(a, sel) { sel = T(sel);
      if (!a.flag('dock')) { if (sel) { a.wrongItem(); return; } a.toast('노랑·검정 줄무늬 <b>충전 패드</b>예요. 비어 있어요. 물속 빛나는 눈이… 여기서 충전하는 걸까요?', 2600); return; }
      if (!a.flag('robotUp')) { a.toast('꾸르륵… 꾸르륵… 무언가 경사로를 타고 올라오고 있어요!', 1600); return; }
      if (a.flag('robot')) { a.toast('꾸르릉 3호가 두 눈을 깜빡여요. 고맙다는 걸까요?', 1600); return; }
      if (sel) { a.wrongItem(); return; }
      if (!a.flag('robotSeen')) { a.setFlag('robotSeen'); a.look('🤖 꾸르륵 괴물의 정체', `<p>물 밖으로 올라온 ‘꾸르륵 괴물’은… 노란 <b>청소 로봇</b>이었어요! 빛나는 두 눈은 <b>전조등</b>, 꾸르륵 소리는 바닥 물때를 빨아들이는 소리였어요.</p>${robotSVG()}<p>등에 달린 쓰레기통 속에서 <b>구조대 카드</b>가 반짝여요! 물건을 ‘꿀꺽 삼킨다’는 소문은… 청소하며 주운 물건을 모아 두는 거였나 봐요. 로봇을 다시 눌러 쓰레기통을 열어 봐요.</p>`, 'robotSeen'); return; }
      a.lock({ type: 'match', title: '🗑️ 꾸르릉 3호 쓰레기통', intro: '<p>몸통 화면: “쓰레기통이 꽉 찼어요! 섞여 있는 것들을 <b>알맞은 방법</b>으로 나누어야 뚜껑이 열려요.”</p><p class="small">섞인 것마다 나누는 방법을 하나씩 골라요.</p>',
        left: ['🧱 모래 속에 섞인 장난감 블록', '📎 모래 속에 떨어진 쇠 머리핀', '🧂 소금물에서 소금만 얻기', '🟤 흙탕물에서 흙 걸러 내기'], right: ['🧲 자석을 대어 붙이기', '🧻 거름종이로 거르기', '🥅 체로 거르기', '☀️ 물을 증발시키기'], answer: [2, 0, 3, 1],
        no: '삐— 나누는 방법이 맞지 않는 것이 있어요. 알갱이 크기, 자석에 붙는지, 물에 녹아 있는지 생각해 봐요.', ok: '띠링! 쓰레기통 뚜껑이 열렸어요.',
        onSolve: () => { a.setFlag('robot'); a.done('robot'); a.give('card', '슬라이드 타워 문을 여는 카드예요. 동쪽 타워 문에 대 봐요.'); } }); },
    chair(a, sel) { sel = T(sel); if (a.flag('chair')) { a.toast('감시탑 의자예요. 구조대원이 높은 곳에서 수영장을 지켜보는 자리예요.', 1800); return; } if (sel) { a.wrongItem(); return; }
      a.setFlag('chair'); a.done('chair'); const r = a.refsOf(1); if (r && r.pump) r.pump.visible = false; a.give('pump', '발로 밟아 공기를 넣는 펌프예요. 바람 빠진 것과 합쳐 볼까요?'); },
    gate(a, sel) {
      if (a.flag('gate')) { a.goRoom(2); return; }
      if (sel !== 'card') { if (sel && sel !== 'goggles') { a.wrongItem(); return; } a.toast('슬라이드 타워 문이에요. 카드 대는 곳에 “<b>구조대 카드</b>를 대 주세요”라고 쓰여 있어요.', 2400); return; }
      if (!a.has('tube') && !(a.has('flatTube') && a.has('pump'))) { a.toast('잠깐! 무전기 목소리가 그랬죠. 슬라이드는 <b>튜브</b> 없이는 못 타요. 튜브와 펌프를 먼저 챙겨요.', 3000); return; }
      a.setFlag('gate'); a.done('gate'); a.take('card'); a.toast('삐빅! 초록불이 켜지고 문이 열렸어요. 타워 계단을 빙글빙글 올라가요…', 2600); setTimeout(() => a.goRoom(2), 1500); },
    bucket(a) { a.toast('모래놀이 양동이와 삽이에요. 지금은 쓸 데가 없어요.', 1600); },
    snack(a) { a.toast('🍦 매점 셔터가 내려와 있어요. “오늘 영업 끝!”', 1800); },
    wavebtn(a) { a.toast('🌊 파도 기계 단추예요. “밤에는 작동하지 않습니다.” 눌러도 꿈쩍 안 해요.', 2000); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return;
    r.wT.offset.set((tt * .025) % 1, (tt * .016) % 1); r.spWT.offset.set((tt * .04) % 1, 0); r.water.position.y = -.14 + Math.sin(tt * 1.3) * .012;
    const g = a.sel === 'goggles'; goggleUpdate(r.gog, r.camR, g); r.decal.material.opacity = g ? 1 : 0; r.water.material.opacity = g ? .3 : .55;
    r.led.material.emissiveIntensity = (tt % 1.2) < .6 ? 2 : .2;
    const rb = r.rb; let x, y, z, ang, moving = true, pitch = 0;
    if (a.flag('dock') && r.dkT === undefined) r.dkT = 99;
    if (r.dkT === undefined) { ({ x, z, ang } = robotOnPath(tt)); y = poolY(z); r.last = [x, y, z, ang]; }
    else {
      if (!r.dkP) { const p0 = r.last || [TRI.A[0], poolY(TRI.A[1]), TRI.A[1], 0]; r.dkP = [[p0[0], p0[1], p0[2]], [RAMP.x, poolY(RAMP.z0), RAMP.z0 - .3], [RAMP.x, poolY(RAMP.z0), RAMP.z0], [RAMP.x, -.02, RAMP.z1], [PAD.x, .08, PAD.z]]; r.dkL = r.dkP.slice(1).map((q, i) => Math.hypot(q[0] - r.dkP[i][0], q[1] - r.dkP[i][1], q[2] - r.dkP[i][2])); r.dkA = p0[3]; }
      r.dkT += dt; let d = r.dkT * 1.5, k = 0; while (k < r.dkL.length && d > r.dkL[k]) { d -= r.dkL[k]; k++; }
      if (k >= r.dkL.length) { [x, y, z] = r.dkP[r.dkP.length - 1]; ang = 0; moving = false; if (!a.flag('robotUp')) { a.setFlag('robotUp'); if (r.dkT < 90) a.toast('꾸르륵! 빛나는 눈이 경사로를 타고 물 밖 충전 패드로 올라왔어요!', 2600); } }
      else { const q0 = r.dkP[k], q1 = r.dkP[k + 1], f = d / (r.dkL[k] || 1); x = q0[0] + (q1[0] - q0[0]) * f; y = q0[1] + (q1[1] - q0[1]) * f; z = q0[2] + (q1[2] - q0[2]) * f; const ta = Math.atan2(q1[0] - q0[0], q1[2] - q0[2]); let da = ta - r.dkA; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; r.dkA += da * Math.min(1, dt * 4); ang = r.dkA; if (k === 3) pitch = -.2; }
    }
    rb.g.position.set(x - PAD.x, y, z - PAD.z); rb.g.rotation.y = ang; rb.inner.rotation.x = pitch;
    if (moving) rb.brushes.forEach(b => b.rotation.x += dt * 9); rb.lid.rotation.x = a.flag('robot') ? -1.1 : 0;
    rb.glows.forEach((s, i) => s.material.opacity = .7 + .2 * Math.sin(tt * 3 + i));
    r.dkLed.material.color.setHex(a.flag('dock') ? 0x00c853 : 0x7f0000); r.dkLed.material.emissive.setHex(a.flag('dock') ? 0x00e676 : 0xff1744);
    if (a.flag('chair') && r.pump.visible) r.pump.visible = false;
    r.rdL.material.emissive.setHex(a.flag('gate') ? 0x00e676 : 0xff1744); const go = a.flag('gate') ? 1 : 0; r.gdoors.forEach((d, i) => d.position.x = (i ? 1 : -1) * (.57 + go * .9));
    const gc = tt % 9; if (gc < .1 && !r.gT && a.S && a.S.started && !a.S.won && a.beep && !a.flag('dock')) { r.gT = 1; try { a.beep(150, .12, 'triangle', .05); setTimeout(() => a.beep(118, .14, 'triangle', .05), 150); setTimeout(() => a.beep(92, .22, 'triangle', .05), 320); } catch (e) { } } if (gc > .5) r.gT = 0;
  },
};
/* ===================== 방 3: 슬라이드 타워 꼭대기 (높이 15 m) ===================== */
const HT = { x: -2.2, z: 2.6 };
function radioLook3() { return RADIO('<b>지지직… 꾸르륵…</b> 타워 꼭대기까지 왔구나, 정말 대단해! 이제 마지막이야.<br>빨간 <b>용오름 슬라이드</b>는 물이 흘러야 안전하게 내려갈 수 있어. <b>물 펌프 밸브판</b>에서 굵은 주황 관과 <b>평행한 관 두 개</b>, 그리고 <b>수직인 관 한 개</b>만 열어 줘.<br>출발 문은 <b>생존 수영 퀴즈</b>를 맞혀야 열려. 꼭 <b>빵빵한 튜브</b>에 앉아서 내려가야 해! 아, 남쪽 난간 너머로 바깥 풀을 내려다봐. 누가 기다리고 있는지… 꾸르륵!') + '<p class="small">타워 기둥에 달린 스피커에서 나는 목소리예요.</p>'; }
function valvePanelTex(c) {
  return c.ctex(640, 400, (g, w, h) => { g.fillStyle = '#eceff1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#90a4ae'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); TXT(g, '💧 빨간 슬라이드 물 펌프', w / 2, 30, 30, '#37474f');
    const a0 = -25 * Math.PI / 180; g.lineCap = 'round'; g.strokeStyle = '#ff9800'; g.lineWidth = 26; g.beginPath(); g.moveTo(w / 2 - Math.cos(a0) * 260, 120 - Math.sin(a0) * 260); g.lineTo(w / 2 + Math.cos(a0) * 260, 120 + Math.sin(a0) * 260); g.stroke();
    VALVES.forEach(([k, lab, ang], i) => { const cx = 70 + (i % 3) * 250, cy = 215 + Math.floor(i / 3) * 110; if (i % 3 === 1) { } const x = 80 + i * 96, y = 300; const a1 = a0 - ang * Math.PI / 180; g.strokeStyle = '#1e88e5'; g.lineWidth = 10; g.beginPath(); g.moveTo(x - Math.cos(a1) * 38, y - Math.sin(a1) * 38); g.lineTo(x + Math.cos(a1) * 38, y + Math.sin(a1) * 38); g.stroke(); g.fillStyle = '#e53935'; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); TXT(g, lab, x, y + 62, 28, '#37474f'); });
  });
}
const room3 = {
  id: 'top', name: '슬라이드 꼭대기',
  bounds: { type: 'rect', hw: 3.4, hd: 3.4 },
  start: { x: .8, z: 1.6, yaw: .25 },
  bg: 0x050a1c, exposure: 1.15, models: [], decoys: ['blueS', 'stairs'],
  sparkY: { valves: 2.3, speaker: 3.1, slide: 1.9, height: 2.5, view: 1.7 },
  intro: '휘이잉— 높이 15 m 슬라이드 타워 꼭대기예요! 올라온 계단 문은 등 뒤에서 철컥 잠겼어요. 이제 내려갈 길은 미끄럼뿐!',
  hints: [
    '기둥의 <b>스피커</b> 목소리를 먼저 들어 봐요. <b>물 펌프 밸브판</b>으로 슬라이드에 물을 흘리고, 빨간 슬라이드 <b>출발 문</b>을 열어요. 남쪽 난간 너머도 내려다봐요.',
    '밸브판: 굵은 주황 관과 같은 방향으로 나란한(평행) 파란 관 두 개, 직각으로 만나는(수직) 파란 관 한 개. 출발 문 퀴즈는 파도풀의 <b>생존 수영 안내판</b>을 떠올려요. 출발할 땐 소지품에서 <b>빵빵한 튜브</b>를 골라요.',
    '밸브: <b>㉯, ㉰, ㉳</b>. 퀴즈: 누워 뜨기 → “도와주세요!”·119·물에 뜨는 것 던지기 → 몸에 꼭 맞게 다리 끈까지. 그다음 <b>빵빵한 튜브</b>를 고른 채로 슬라이드 출발대를 눌러요.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 2503; const P = scene; const H = TW.H;
    P.add(new THREE.HemisphereLight(0x9cb8e0, 0x1b2430, .45)); P.add(new THREE.AmbientLight(0x4a5a70, .18));
    const moon = new THREE.DirectionalLight(0xb0c4ff, .45); moon.position.set(-10, 20, 8); P.add(moon);
    const deckL = new THREE.PointLight(0xffd59a, 4, 10, 1.3); deckL.position.set(0, 3.0, 0); P.add(deckL);
    P.add(skySphere(c, ctex(2048, 1024, nightSkyDraw), 66));
    const moonS = sprite(c, glowTex(c, '255,250,225'), 7, .95); moonS.material.fog = false; moonS.position.set(-30, 34, 40); P.add(moonS); const moonD = new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), new THREE.MeshBasicMaterial({ color: 0xfffbe6, fog: false })); moonD.position.copy(moonS.position); moonD.lookAt(0, 0, 0); P.add(moonD);
    /* 땅·돔·탈의실 건물 (돔 중심 기준 W) */
    const W = new THREE.Group(); W.position.set(-TW.x, -H, -TW.z); P.add(W); W.add(groundAll(c));
    for (let i = 0; i < 90; i++) { const an = rr() * Math.PI * 2, rd = 44 + rr() * 20; const s = sprite(c, glowTex(c, rr() < .7 ? '255,206,120' : '255,240,210'), 1 + rr() * 1.6, .85); s.material.fog = false; s.position.set(Math.cos(an) * rd, .6 + rr() * 4, Math.sin(an) * rd); W.add(s); }
    const ds = domeShell(c, .1); W.add(ds.g); const dp = domePool(c, true); W.add(dp.g);
    for (const [x, z, h] of PALMS) { const pm = palm(c, h, .25); pm.position.set(x, .45, z); pm.rotation.y = rr() * 6; W.add(pm); }
    LOUNGE_X.forEach((x, i) => { const l = lounger(c, i % 2 ? 0xffffff : 0x4fc3f7); l.position.set(x, 0, 4.2); W.add(l); });
    const rb = robotModel(c); rb.g.position.set(PAD.x, .08, PAD.z); W.add(rb.g); rb.glows.forEach(s => s.scale.setScalar(2.2));
    const bigEyes = [-1, 1, 0].map(k => { const s = sprite(c, glowTex(c, k ? '255,236,150' : '255,190,80'), k ? 2.4 : 7.0, 0); s.material.fog = false; s.position.set(PAD.x + k * .5, k ? .7 : .9, PAD.z + .75); W.add(s); return s; });
    W.add(at(box(9, 7.4, 14, M(0xe0e0e0, { r: .8 })), -21, 3.7, -2)); const bwin = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 2.1), new THREE.MeshBasicMaterial({ color: 0x9fe3ee })); bwin.rotation.y = Math.PI / 2; bwin.position.set(-16.48, ST2.H + 1.65, -4.0); W.add(bwin);
    /* 타워·슬라이드·바깥 풀 (타워 기준 T3) */
    const T3 = new THREE.Group(); T3.position.set(0, -H, 0); P.add(T3); const tw = towerModel(c); T3.add(tw.g);
    const rc = redCurve(THREE), bc = blueCurve(THREE); T3.add(flumeMesh(c, rc, 0xe53935)); const fw = flumeWater(c, rc); fw.visible = false; T3.add(fw); T3.add(slideMesh(c, bc, 0x1e88e5)); T3.add(slideSupports(c, rc, 16)); T3.add(slideSupports(c, bc, 10));
    const op = outdoorPool(c); T3.add(op.g);
    /* 엄마와 야간 경비원(바깥 풀 남쪽) */
    const mom = person(c, { top: 0xf06292, bot: 0x37474f, hair: 0x3e2723, bob: true, s: .95, shoe: 0xffffff }); mom.g.position.set(15.2, 0, 13.0); mom.g.rotation.y = Math.PI + .5; T3.add(mom.g);
    const grd = person(c, { top: 0x283593, bot: 0x1a1a2e, cap: 0x1a237e, buttons: true, collar: 0xfafafa, s: 1.0, shoe: 0x212121 }); grd.g.position.set(16.9, 0, 12.2); grd.g.rotation.y = Math.PI + .75; T3.add(grd.g);
    const torches = [mom, grd].map(p => { p.arms[1].rotation.x = -1.1; const tg = new THREE.Group(); tg.position.set(0, -.55, .05); p.arms[1].add(tg); tg.add(at(cyl(.035, .03, .2, M(0x263238), 8).rotateX(Math.PI / 2), 0, 0, .06)); const s = sprite(c, glowTex(c, '255,250,220'), .9, .95); s.material.fog = false; s.position.set(0, 0, .2); tg.add(s); const beam = new THREE.Mesh(new THREE.ConeGeometry(.55, 4, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff8e1, transparent: true, opacity: .06, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); beam.rotation.x = -Math.PI / 2; beam.position.set(0, 0, 2.1); tg.add(beam); return tg; });
    /* 탑 위: 계단 구멍(올라온 곳) */
    const htG = new THREE.Group(); htG.position.set(HT.x, 0, HT.z); P.add(htG); htG.add(at(box(1.3, .02, 1.3, M(0x1c262b)), 0, .015, 0)); for (const [x, z, w, d] of [[0, -.66, 1.36, .05], [.66, 0, .05, 1.36], [-.66, 0, .05, 1.36]]) { htG.add(at(box(w, .05, d, M(0xff7043)), x, 1.0, z)); htG.add(at(box(w, .05, d, M(0xeceff1)), x, .5, z)); } for (const [x, z] of [[-.66, -.66], [.66, -.66], [-.66, .66], [.66, .66]]) htG.add(at(box(.05, 1.0, .05, M(0xeceff1)), x, .5, z));
    htG.add(at(box(1.2, .6, .05, M(0x546e7a)), 0, .3, .62)); const lockS = new THREE.Mesh(new THREE.PlaneGeometry(.5, .2), new THREE.MeshBasicMaterial({ map: ctex(200, 80, (g, w, h) => { g.fillStyle = '#b71c1c'; g.fillRect(0, 0, w, h); TXT(g, '🔒 자동 잠김', w / 2, h / 2 + 2, 30, '#fff'); }) })); lockS.position.set(0, .75, -.69); lockS.rotation.y = Math.PI; htG.add(lockS);
    col(HT.x, HT.z, .75);
    /* 물 펌프 밸브판(동쪽 난간) */
    const vG = new THREE.Group(); vG.position.set(3.2, 0, -.4); vG.rotation.y = -Math.PI / 2; P.add(vG); for (const s of [-1, 1]) vG.add(at(box(.07, 2.1, .07, M(0x90a4ae)), s * .82, 1.05, -.06)); vG.add(at(box(1.7, 1.06, .05, M(0x607d8b)), 0, 1.55, -.05));
    vG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0), new THREE.MeshBasicMaterial({ map: valvePanelTex(c) })), 0, 1.55, -.02));
    vG.add(at(cyl(.12, .12, 2.4, M(0xff9800, { r: .5 }), 12), 0, .32, -.12).rotateZ(Math.PI / 2)); const pumpM = at(box(.5, .4, .4, M(0x1565c0, { r: .5, m: .3 })), .5, .2, -.25); vG.add(pumpM); const pumpL = at(sph(.05, M(0x7f0000, { e: 0xff1744, ei: 2 }), 8), .5, .45, -.05); vG.add(pumpL);
    col(3.0, -.4, .45);
    /* 스피커(북동 기둥) */
    const spG = new THREE.Group(); spG.position.set(3.15, 0, -3.15); P.add(spG); const horn = new THREE.Mesh(new THREE.ConeGeometry(.22, .4, 16, 1, true), M(0xeceff1, { r: .5, side: THREE.DoubleSide })); horn.position.set(-.18, 2.55, .18); horn.rotation.set(Math.PI / 2, 0, 0); horn.lookAt(-1, 2.3, 1); horn.rotateX(-Math.PI / 2); spG.add(horn); spG.add(at(box(.18, .26, .1, M(0x212121)), -.05, 1.6, .05)); const spLed = at(sph(.02, M(0x1b5e20, { e: 0x00e676, ei: 1.5 }), 8), -.05, 1.7, .11); spG.add(spLed); hit(c, spG, .5, 1.4, .5, -.1, 2.0, .1);
    /* 빨간 슬라이드 출발대 */
    const slG = new THREE.Group(); slG.position.set(0, 0, -2.2); P.add(slG); for (const s of [-1, 1]) slG.add(at(cyl(.06, .06, 1.6, M(0xeceff1), 10), s * .9, .8, 0));
    const bar = new THREE.Group(); bar.position.set(-.9, 1.0, 0); slG.add(bar); bar.add(at(box(1.8, .08, .06, M(0xffca28)), .9, 0, 0)); for (let k = 0; k < 4; k++) bar.add(at(box(.2, .085, .065, M(0x212121)), .3 + k * .45, 0, 0));
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.5, .38), new THREE.MeshBasicMaterial({ map: ctex(200, 152, (g, w, h) => { g.fillStyle = '#1a237e'; g.fillRect(0, 0, w, h); TXT(g, '🐉 출발 문', w / 2, 28, 26, '#fff59d'); TXT(g, '생존 수영', w / 2, 70, 24, '#e8eaf6'); TXT(g, '퀴즈 3문제!', w / 2, 104, 24, '#e8eaf6'); }) })); scr.position.set(-1.15, 1.35, .05); slG.add(scr); slG.add(at(box(.54, .42, .04, M(0x263238)), -1.15, 1.35, .02));
    const tl = [0xff1744, 0x00e676].map((cc, i) => { const m = at(sph(.07, M(0x220000, { e: cc, ei: 0 }), 10), .9, 1.75 + i * .18, .07); slG.add(m); return m; }); slG.add(at(box(.18, .4, .1, M(0x212121)), .9, 1.84, 0));
    hit(c, slG, 1.8, 1.4, .4, 0, .7, -.3); col(0, -2.4, .7); col(0, -3.1, .7); col(-.9, -2.2, .12); col(.9, -2.2, .12);
    /* 키 안내판 */
    const hgG = new THREE.Group(); hgG.position.set(1.7, 0, -2.75); P.add(hgG); hgG.add(at(cyl(.04, .04, 1.9, M(0x90a4ae), 8), 0, .95, 0)); hgG.add(at(box(.82, .46, .03, M(0xc62828)), 0, 1.75, .02)); hgG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.76, .4), new THREE.MeshBasicMaterial({ map: ctex(300, 158, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); TXT(g, '키 1.35 m 이상!', w / 2, 40, 34, '#c62828'); g.fillStyle = '#c62828'; g.fillRect(40, 80, 6, 64); for (let k = 0; k < 6; k++) g.fillRect(46, 84 + k * 11, 14, 3); TXT(g, '튜브 꼭!', w / 2 + 30, 115, 30, '#263238'); }) })), 0, 1.75, .04)); col(1.7, -2.75, .15);
    /* 남쪽 난간(바깥 풀이 내려다보임) */
    const vwG = new THREE.Group(); vwG.position.set(2.65, 0, 2.65); vwG.rotation.y = Math.atan2(.85, .55); P.add(vwG); vwG.add(at(cyl(.05, .07, 1.1, M(0x455a64), 8), 0, .55, 0)); const scp = new THREE.Group(); scp.position.set(0, 1.18, 0); scp.rotation.x = -.5; vwG.add(scp); scp.add(at(box(.34, .2, .3, M(0x00897b, { r: .4, m: .3 })), 0, 0, 0)); for (const s of [-1, 1]) scp.add(at(cyl(.06, .07, .3, M(0x004d40, { r: .4, m: .3 }), 12).rotateX(Math.PI / 2), s * .08, .02, .26)); scp.add(at(box(.3, .06, .08, M(0x263238)), 0, .02, -.18)); col(2.65, 2.65, .25);
    /* 파란 슬라이드 입구(점검 중) */
    const blG = new THREE.Group(); blG.position.set(-3.0, 0, .9); P.add(blG); for (const k of [-1, 1]) blG.add(at(box(.05, 1.0, .05, M(0xffca28)), .3, .5, k * .8)); for (let i = 0; i < 2; i++) blG.add(at(box(.04, .1, 1.6, M(0xffffff, { map: ctex(128, 16, (g, w, h) => { for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#212121' : '#ffeb3b'; g.fillRect(k * 16, 0, 16, h); } }) })), .3, .55 + i * .35, 0));
    const blS = new THREE.Mesh(new THREE.PlaneGeometry(.9, .3), new THREE.MeshBasicMaterial({ map: ctex(270, 90, (g, w, h) => { g.fillStyle = '#ffeb3b'; g.fillRect(0, 0, w, h); TXT(g, '🚧 점검 중', w / 2, h / 2 + 2, 44, '#212121'); }) })); blS.position.set(.34, 1.15, 0); blS.rotation.y = Math.PI / 2; blG.add(blS); col(-2.9, .9, .7);
    /* 타는 장면 소품 */
    const rider = new THREE.Group(); rider.visible = false; P.add(rider); const rt = new THREE.Mesh(new THREE.TorusGeometry(.36, .11, 10, 26), M(0xffd600, { r: .5 })); rt.rotation.x = Math.PI / 2 - .35; rt.position.set(0, -.56, -.52); rider.add(rt);
    const splash = []; for (let i = 0; i < 16; i++) { const s = sprite(c, glowTex(c, '235,252,255'), .5 + rr() * .4, 0, false); s.userData.v = [(rr() - .5) * 3, 2.5 + rr() * 2.5, (rr() - .5) * 3]; T3.add(s); splash.push(s); }
    const uw = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), new THREE.MeshBasicMaterial({ color: 0x0097a7, transparent: true, opacity: 0, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false })); uw.renderOrder = 999; uw.visible = false; P.add(uw);
    const bub = (lines, col2, w = 512, h = 220) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTex(c, lines, col2, w, h), transparent: true, depthTest: false, depthWrite: false, fog: false })); s.renderOrder = 1000; s.visible = false; return s; };
    const bMom = bub(['찾았다!', '다친 데는 없니?'], '#ad1457'); bMom.scale.set(2.3, 1.0, 1); bMom.position.set(14.7, 2.55, 12.9); T3.add(bMom);
    const bGrd = bub(['구조대장 “파도”?', '구조대원은 6시에', '다 퇴근했는데…?'], '#1a237e', 512, 290); bGrd.scale.set(2.5, 1.42, 1); bGrd.position.set(17.3, 2.9, 12.0); T3.add(bGrd);
    const bBot = bub(['꾸르륵!', '잘 가, 꼬마 구조대원!'], '#e65100'); bBot.scale.set(22, 9.5, 1); bBot.position.set(PAD.x + 3, 10.5, PAD.z + 5); W.add(bBot);
    const gog = goggleMask(c); P.add(gog);
    /* 조사할 것 */
    obj('valves', vG, [2.1, -.4], '물 펌프 밸브판', 1.8);
    obj('speaker', spG, [2.0, -2.0], '스피커', 1.8);
    obj('slide', slG, [0, -1.2], '빨간 슬라이드 출발대', 1.8);
    obj('height', hgG, [1.3, -1.6], '키 안내판', 1.6);
    obj('view', vwG, [1.75, 1.75], '망원경', 1.7);
    obj('blueS', blG, [-1.8, .9], '파란 슬라이드', 1.7);
    obj('stairs', htG, [-1.1, 1.9], '올라온 계단', 1.6);
    return { P, camR: c.camera, rc, fw, tl, bar, pumpL, spLed, rider, splash, uw, bMom, bGrd, bBot, bigEyes, rb, torches, mom, grd, gog, wT: dp.wT, opW: op.water.material.map, P0: op.P };
  },
  objects: {
    speaker(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('speaker'); a.look('📢 타워 스피커', radioLook3(), 'radio3'); },
    valves(a, sel) { sel = T(sel); if (a.flag('valves')) { a.toast('물 펌프가 웅웅 돌아가요. 빨간 슬라이드에 물이 흘러요!', 1800); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '🚰 슬라이드 물 펌프 밸브판', intro: '<p>밸브판 위로 굵은 <b style="color:#ef6c00">주황 관</b>이 지나가고, 그 아래 가는 <b style="color:#1e88e5">파란 관</b> 여섯 개에 빨간 밸브가 달려 있어요.</p><div class="paper" style="background:#e3f2fd;border:2px solid #42a5f5;line-height:1.7;text-align:left">💧 <b>빨간 슬라이드 물 켜기</b><br>굵은 주황 관과 <b>평행한</b> 관 두 개, <b>수직인</b> 관 한 개만 열어요. 다른 관을 열면 물이 엉뚱한 데로 새요!</div><p class="small">열 밸브 세 개를 골라 확인을 눌러요.</p>',
        items: VALVES.map(([k, lab, ang]) => ({ k, n: `${lab} 관`, svg: valveSVG(ang, lab) })), need: ['v2', 'v3', 'v6'],
        ok: '우우웅— 펌프가 돌아가고 빨간 슬라이드에 물이 콸콸 흘러요!', onSolve: () => { a.setFlag('valves'); a.done('valves'); } }); },
    slide(a, sel) {
      if (a.flag('ride')) return;
      if (!a.flag('valves')) { if (sel && T(sel) && sel !== 'tube' && sel !== 'flatTube') { a.wrongItem(); return; } a.toast('빨간 슬라이드 안이 바싹 말라 있어요. 물이 안 흐르면 위험해요! <b>물 펌프</b>부터 켜요.', 2600); return; }
      if (!a.flag('gateQ')) { if (sel && T(sel) && sel !== 'tube' && sel !== 'flatTube') { a.wrongItem(); return; }
        a.lock({ type: 'quiz', title: '🐉 출발 문 — 생존 수영 퀴즈', intro: '<p>출발 문 화면: “생존 수영 세 문제를 모두 맞혀야 문이 열려요! 하나라도 틀리면 처음부터.”</p>',
          qs: [['물에 빠졌는데 발이 바닥에 안 닿아요. 어떻게 버틸까요?', ['🌟 하늘을 보고 팔다리를 쫙 펴고 누워 뜨기', '🙌 두 팔을 번쩍 들고 허우적거리기', '🏊 힘이 다 빠질 때까지 빨리 헤엄치기'], 0],
            ['친구가 물에 빠졌어요! 내가 할 일은?', ['🤽 얼른 뛰어들어 친구를 끌어낸다', '📢 “도와주세요!” 외치고 119에 알린 뒤, 물에 뜨는 것을 던져 준다', '🙈 무서우니까 못 본 척한다'], 1],
            ['구명조끼를 바르게 입는 방법은?', ['👕 지퍼만 대충 올린다', '🎒 가방처럼 한쪽 어깨에만 걸친다', '🛟 몸에 꼭 맞게 조이고 다리(가랑이) 끈까지 채운다'], 2]],
          ok: '딩동댕! 출발 문이 스르르 열리고 초록불이 켜졌어요.', onSolve: () => { a.setFlag('gateQ'); } }); return; }
      if (sel === 'flatTube') { a.toast('바람 빠진 튜브로는 못 타요! <b>펌프</b>와 합쳐서 바람을 넣어요.', 2400); return; }
      if (sel !== 'tube') { a.toast('튜브 없이 타면 위험해요! 소지품에서 <b>빵빵한 튜브</b>를 고르고 출발대를 눌러요.', 2600); return; }
      a.take('tube'); a.setFlag('ride'); a.done('slide'); const r = a.refsOf(2); if (r) r.rideT = 0; a.toast('튜브에 쏙 앉았어요. 하나, 둘, 셋— 출발!', 2000); },
    height(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('height'); a.look('📏 키 안내판', `${heightSVG()}<p>입장권에 적힌 내 키는 <b>1.42 m</b>! 1.35 m와 견주면 소수 첫째 자리 3과 4를 비교해서… 4가 크니까, 나는 탈 수 있어요.</p>`, 'height'); },
    view(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('view'); a.look('🔭 망원경으로 내려다보기', '<p>망원경으로 타워 아래를 내려다봐요. 빨간 슬라이드가 빙글빙글 돌아 <b>바깥 풀</b>로 풍덩 떨어지게 되어 있어요!</p><p>바깥 풀 건너편에 손전등 불빛 두 개가 왔다 갔다 해요. 한 사람은 야간 경비원 아저씨, 또 한 사람은… 분홍 옷을 입은 <b>엄마</b>예요! 엄마가 내 이름을 부르며 여기저기 비춰 보고 있어요. 얼른 내려가요!</p>', 'view'); },
    blueS(a) { a.toast('🚧 파란 슬라이드는 “점검 중” 띠가 둘러져 있어요. 게다가 돔 안 유아풀로 떨어지는 길이라, 다시 잠긴 돔으로 돌아가 버려요!', 3000); },
    stairs(a) { a.toast('올라온 계단이에요. 아래층 타워 문이 “자동 잠김”이 되어 버렸어요. 내려갈 길은 미끄럼뿐!', 2400); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return;
    r.wT.offset.set((tt * .02) % 1, (tt * .013) % 1); r.opW.offset.set((tt * .03) % 1, (tt * .02) % 1);
    goggleUpdate(r.gog, r.camR, a.sel === 'goggles' && r.rideT === undefined);
    const on = a.flag('valves'); r.fw.visible = on; if (on) r.fw.material.map.offset.y = (r.fw.material.map.offset.y - dt * 1.6) % 1;
    r.pumpL.material.emissive.setHex(on ? 0x00e676 : 0xff1744); r.spLed.material.emissiveIntensity = (tt % 1.2) < .6 ? 2 : .2;
    const q = a.flag('gateQ'); r.tl[0].material.emissiveIntensity = q ? 0 : 2; r.tl[1].material.emissiveIntensity = q ? 2 : 0;
    if (q && r.barA === undefined) r.barA = 0; if (r.barA !== undefined && r.barA < 1) r.barA = Math.min(1, r.barA + dt * .8); r.bar.rotation.z = (r.barA || 0) * 1.45;
    r.torches.forEach((t, i) => { t.rotation.y = Math.sin(tt * .9 + i * 2) * .45; t.rotation.x = Math.PI / 2 - .35 + Math.sin(tt * .7 + i) * .12; });
    if (a.flag('ride') && r.rideT === undefined) r.rideT = 0;
    if (r.rideT === undefined) return;
    r.rideT += dt; const t = r.rideT, C = r.camR, H = TW.H, THREE = a.THREE; heroesOf(r).forEach(h => h.visible = false);
    let pos = new THREE.Vector3(), yaw = 0, pitch = 0, roll = 0; const look = (p, tgt) => { const d = tgt.clone().sub(p); yaw = Math.atan2(-d.x, -d.z); pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)); };
    const T0 = 1.2, T1 = 11.2; r.rider.visible = t < T1 + .3;
    if (t < T0) { const p0 = r.rc.getPointAt(0); pos.set(p0.x, p0.y - H + .35, p0.z + .9 - sm(t, 0, T0) * .9); look(pos, new THREE.Vector3(0, -1.2, -6)); }
    else if (t < T1) { const f = (t - T0) / (T1 - T0), u = Math.min(.999, Math.pow(f, 1.18)); const p = r.rc.getPointAt(u), p2 = r.rc.getPointAt(Math.min(1, u + .035)); pos.set(p.x, p.y - H + .32, p.z); look(pos, new THREE.Vector3(p2.x, p2.y - H + .1, p2.z)); pitch = clamp(pitch, -.55, .15); const tg = r.rc.getTangentAt(u); roll = clamp(-tg.x * .0 + (u < .8 ? .22 : 0), -.3, .3); }
    else { const E = r.rc.getPointAt(1), tg = r.rc.getTangentAt(1); tg.y = 0; tg.normalize(); const s1 = t - T1;
      if (s1 < 1.2) { const k = sm(s1, 0, .5), k2 = sm(s1, .55, 1.2); pos.set(E.x + tg.x * 1.6 * sm(s1, 0, .8), E.y - H + .32 - k * 1.25 + k2 * .85, E.z + tg.z * 1.6 * sm(s1, 0, .8)); look(pos, pos.clone().add(new THREE.Vector3(tg.x, -.3 + k2 * .3, tg.z))); r.uw.visible = true; r.uw.material.opacity = .62 * (sm(s1, .25, .45) - sm(s1, .8, 1.15)); }
      else { r.uw.visible = false; const B0 = new THREE.Vector3(E.x + tg.x * 1.6, E.y - H + .32 - 1.25 + .85, E.z + tg.z * 1.6), B1 = new THREE.Vector3(13.6, B0.y, 10.0), B2 = new THREE.Vector3(13.3, -H + 1.45, 11.9); const B = B0.clone().lerp(B1, sm(s1, 1.3, 3.6)).lerp(B2, sm(t, 18.0, 19.2)); pos.copy(B); const momP = new THREE.Vector3(15.6, -H + 1.6, 12.6), domeP = new THREE.Vector3(-TW.x + PAD.x, -H + 3.5, -TW.z + PAD.z); const k = sm(t, 19.0, 20.8); const tgt = momP.clone().lerp(domeP, k); const k0 = sm(s1, 1.2, 2.2); const fwd = B.clone().add(new THREE.Vector3(tg.x, -.1, tg.z)); look(pos, fwd.lerp(tgt, k0)); pos.y += Math.sin(t * 2.2) * .03; }
      r.splash.forEach(s => { const e = s1 - .3; if (e < 0 || e > 1.6) { s.material.opacity = 0; return; } const v = s.userData.v; s.position.set(E.x + tg.x * 1.6 + v[0] * e, E.y - .2 + v[1] * e - 4.9 * e * e, E.z + tg.z * 1.6 + v[2] * e); s.material.opacity = .9 * (1 - e / 1.6); }); }
    C.position.copy(pos); C.rotation.set(pitch, yaw, roll); r.uw.position.copy(pos); r.cam = { x: pos.x, z: pos.z, y: pos.y, yaw, pitch };
    r.rider.position.copy(pos); r.rider.rotation.set(pitch, yaw, roll, 'YXZ');
    r.bMom.visible = t > 12.8 && t < 16.2; r.bGrd.visible = t > 16.4 && t < 20.2; r.bBot.visible = t > 20.5;
    const bl = t > 19.8 ? ((t * 2.2) % 1 < .7 ? 1 : .15) : 0; r.bigEyes.forEach(s => s.material.opacity = bl);
    if (t > 14.2 && !r.saidMe) { r.saidMe = 1; a.toast('“엄마! 구조대장 파도 아저씨가 무전기로 길을 다 알려 줬어요!”', 2600); }
    if (t > 25 && !r.wonT) { r.wonT = 1; if (!(a.S && a.S.won)) a.win(); }
  },
};
/* ===================== 내보내기 ===================== */
export default {
  id: 'g4-waterpark-3d', title: '한밤의 워터파크와 꾸르륵 괴물', emoji: '🌊', subtitle: '4학년 · 수학 · 과학 · 체육', grade: 4, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#0b1830', panel: 'rgba(10,30,52,.93)', box1: '#0288d1', box2: '#01579b', line: 'rgba(129,212,250,.45)' },
  story: '<p>오늘은 우리 4학년 2반 <b>생존 수영 교실</b> 날! 커다란 유리 돔 안에 파도풀이 있는 <b>파도섬 워터파크</b>에 왔어요. 6학년 형들이 겁을 줬어요. “밤이 되면 파도풀 바닥을 <b>꾸르륵 괴물</b>이 기어다닌대. 두 눈이 번쩍번쩍 빛나고, 아이들이 잃어버린 물건을 <b>꿀꺽</b> 삼킨다더라!”</p><p>수영을 마치고 2층 탈의실 휴게 의자에 앉았다가… 깜빡 잠이 들었어요. 눈을 떠 보니 불 꺼진 탈의실, 시계는 <b>밤 9시 30분</b>! 워터파크 문은 <b>아침 7시</b>까지 저절로 잠겨요. 그때 구조대 책상 위 무전기가 지지직 울려요.</p><p class="small">물건을 찾으면 소지품에서 골라 써요. 소지품 두 개를 차례로 누르면 <b>합칠</b> 수도 있어요. 🥽 물안경을 고르면 물속이 또렷하게 보여요. 막히면 💡 힌트!</p>',
  winText: '<p>바깥 풀에서 기다리던 <b>엄마</b>가 나를 꼭 안아 주었어요. 야간 경비원 아저씨는 고개를 갸웃했어요. “구조대장 ‘파도’? 우리 구조대원들은 저녁 6시에 다 퇴근했는데…?”</p><p>그때 돔 안에서 두 눈이 반짝반짝, 스피커에서 “꾸르륵!” 소리가 났어요. 무전기 속 ‘구조대장 파도’의 정체는… 파도풀 담당 청소 로봇 <b>꾸르릉 3호</b>! 무전기에 연결된 말하기 기능으로 나를 도와준 거였어요. 밤새 정해진 청소 길만 돌아야 해서 스스로는 물 밖에 나올 수 없으니, 나에게 도킹 번호를 찾게 한 거예요.</p><p>‘꾸르륵 괴물’이 꿀꺽 삼킨다던 물건들은 모두 분실물 보관함으로 옮겨지고 있었대요. 다음 주 생존 수영 교실 날, 나는 꾸르릉 3호에게 반짝반짝 새 이름표를 선물했어요. 🌊🤖🛟</p>',
  titles: ['🏆 최고의 꼬마 구조대원', '🛟 생존 수영 박사', '🥽 물속 탐정', '🌊 파도섬 손님'],
  items: {
    goggles: { n: '물안경', e: '🥽', d: '고르면 물속을 또렷하게 볼 수 있어요. 파도풀 가장자리에서 써 봐요.' },
    flatTube: { n: '바람 빠진 튜브', e: '🟡', d: '분실물 보관함에 있던 노란 튜브예요. 바람이 쏙 빠져 납작해요.' },
    pump: { n: '발 펌프', e: '🦶', d: '발로 쿵쿵 밟아 공기를 넣는 펌프예요.' },
    tube: { n: '빵빵한 튜브', e: '🛟', d: '바람을 꽉 채운 튜브! 슬라이드는 꼭 튜브에 앉아서 타요.' },
    card: { n: '구조대 카드', e: '🪪', d: '슬라이드 타워 문을 여는 카드예요. 뒷면: “파도섬 구조대”' },
  },
  combos: [['flatTube', 'pump', 'tube', '발 펌프를 쿵쿵쿵 밟았더니… 튜브가 빵빵해졌어요! 🛟']],
  rooms: [room1, room2, room3],
};
