/* 2학년 「미술관에서 사라진 색깔」 — 방 2개 (해님 미술관 큰 전시실 ↔ 색칠 안 된 내 그림 속 동네, 액자로 자유롭게 드나들기 → 무지개를 밟고 건너 한 방향 탈출)
   토요일 오후, 엄마랑 해님 미술관 ‘어린이 그림 잔치’에 왔어요. 내 그림이 걸렸다는데 아무리 찾아도 안 보여요.
   엄마가 우산을 가지러 주차장에 간 사이 그림을 찾다가… 6시! 철컥, 문이 잠기고 불이 꺼졌어요. 그림마다 색깔이 하나씩 사라졌어요!
   미술관 큰 전시실(가로 18 m·높이 7 m 흰 전시실, 긴 천창, 레일 조명, 가운데 ‘쌓기나무 산’ 조각, 도형 모빌, 명화 7점, 어린이 그림 코너, 경비 데스크):
     말하는 앵무새 그림 초롱이 → 조명 조절판(벽시계 6시 25분) → 진열장(쌓기나무 14개) → 마법 붓으로 회색 그림 액자를 두드려 그림 속으로!
   그림 속 동네(종이 위 연필 그림 세상: 우리 집·사과나무·튤립·연못·그네, 비구름, 하늘의 점선 반원 ‘무지개’ 자리, 한쪽 구석 연필 해님):
     비구름 아래 웅크린 회색 괴물에게 칭찬하는 말 → 수수께끼(나는 누구일까요?) → 그림 속 잠자리채를 그림 밖으로 가져가면 진짜가 돼요
     → 전시실에서 꺾인 조명을 잠자리채로 돌려 그림을 비추면 그림 속 해님이 반짝 → 비 + 해 → 무지개 색 차례(빨주노초파남보)
   반전 ① 회색 괴물 = 1학년 때 내가 점선으로 자리만 그리고 색칠하지 못한 무지개 (빌려 먹은 색이 배 속에서 섞여 회색 진흙이 됨)
   반전 ② 아무리 찾아도 없던 내 그림 = 구석의 색 없는 회색 그림 「비 온 뒤 우리 동네」
   탈출: 문이 아니라, 하늘 점선 자리에 들어가 커다래진 무지개를 밟고 걸어 올라 그림 밖 미술관 앞 광장으로 내려와요(엄마와 진짜 무지개).
   교과: 수학(시각 읽기 6시 25분 / 쌓기나무 개수 3×3+2×2+1 / 여러 가지 도형 모빌) · 국어(칭찬하는 말 / 수수께끼) · 통합(우리 동네, 비 온 뒤 무지개, 미술관 예절) */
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
function skySphere(c, tex, r = 56) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; return m; }
function snowTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#f3f7fa'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${rr() < .5 ? '170,190,210' : '255,255,255'},${.15 + rr() * .3})`; g.fillRect(rr() * w, rr() * h, 2, 2); } for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(190,205,222,.18)'; g.beginPath(); g.ellipse(rr() * w, rr() * h, 20 + rr() * 30, 6 + rr() * 8, rr() * 3, 0, 7); g.fill(); } }, rep); }
const SV = (vb, w, inner, bg = '#fffdf6') => `<svg viewBox="${vb}" width="${w}" style="max-width:100%;display:block;margin:6px auto;background:${bg};border-radius:10px">${inner}</svg>`;
function snowPine(c, h) { const { THREE, M, cyl, at } = c; if (c.nat) return c.nat.pine(h, M(0x2f5a3a, { r: .85 }), M(0xf6fafc, { r: .7 }), M(0x5d4037, { r: .9 })); const g = new THREE.Group(); g.add(at(cyl(h * .03, h * .05, h * .3, M(0x5d4037, { r: .9 }), 6), 0, h * .15, 0)); const gm = M(0x2f5a3a, { r: .85 }), sm2 = M(0xf6fafc, { r: .7 });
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
/* ================= A23 공통: 연필·크레파스·물감 그림 도우미 ================= */
const DOTT = { t: null };
const DOT = c => DOTT.t || (DOTT.t = c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.3, 'rgba(255,255,255,.85)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }));
function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
function bubble(c, txt, w = 1.4, o = {}) { const { THREE } = c; const tex = c.ctex(512, 256, (g, W, H) => { g.clearRect(0, 0, W, H); g.fillStyle = o.bg || 'rgba(255,255,255,.95)'; rrect(g, 10, 10, W - 20, H - 60, 50); g.fill(); g.beginPath(); g.moveTo(W * .42, H - 52); g.lineTo(W * .5, H - 8); g.lineTo(W * .58, H - 52); g.fill(); g.strokeStyle = o.line || '#37474f'; g.lineWidth = 6; rrect(g, 10, 10, W - 20, H - 60, 50); g.stroke();
    const fs = o.size || 84; g.font = `${fs}px Jua, sans-serif`; const mw = g.measureText(txt).width; const s2 = mw > W - 70 ? fs * (W - 70) / mw : fs; TXT(g, txt, W / 2, (H - 50) / 2 + 6, s2, o.col || '#37474f'); });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); sp.scale.set(w, w / 2, 1); sp.renderOrder = 5; return sp; }

/* ---------- 연필·크레파스 ---------- */
const PEN = '#3c3934';
const jit = (v, j) => v + (rr() - .5) * j;
const ell = (cx, cy, rx, ry, n = 36, a0 = 0, a1 = Math.PI * 2) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
function pl(g, pts, lw = 4, col = PEN, close = false, j = 1.4) { g.lineCap = 'round'; g.lineJoin = 'round';
  for (let p = 0; p < 2; p++) { g.strokeStyle = col; g.globalAlpha = p ? .42 : .92; g.lineWidth = p ? lw * .55 : lw; g.beginPath(); const P = close ? [...pts, pts[0]] : pts; P.forEach(([x, y], i) => { const X = jit(x, j * (p + 1)), Y = jit(y, j * (p + 1)); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke(); }
  g.globalAlpha = 1; }
function poly(g, pts) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }
function cray(g, pts, col, o = {}) { g.save(); poly(g, pts); g.clip(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; pts.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
  const W = x1 - x0 + 8, H = y1 - y0 + 8; x0 -= 4; y0 -= 4; const st = o.step || 4.2, lw = o.lw || 5.2; g.strokeStyle = col; g.lineCap = 'round';
  if (o.flat) { g.globalAlpha = o.flat; g.fillStyle = col; g.fillRect(x0, y0, W, H); }
  for (let k = -H; k < W; k += st) { g.globalAlpha = (o.a ?? .85) * (.72 + rr() * .28); g.lineWidth = lw * (.7 + rr() * .5); g.beginPath(); g.moveTo(x0 + k + jit(0, 3), y0 + H + 2); g.lineTo(x0 + k + H * (o.slope ?? 1) + jit(0, 3), y0 - 2); g.stroke(); }
  g.globalAlpha = .2; g.fillStyle = '#fff'; const n = Math.min(4000, W * H / 260); for (let i = 0; i < n; i++) g.fillRect(x0 + rr() * W, y0 + rr() * H, 1 + rr() * 2.4, 1);
  g.restore(); g.globalAlpha = 1; }
function hatch(g, pts, o = {}) { g.save(); poly(g, pts); g.clip(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; pts.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
  g.strokeStyle = o.col || 'rgba(60,57,52,.22)'; g.lineWidth = o.lw || 1.6; const st = o.step || 9; for (let k = -(y1 - y0); k < x1 - x0; k += st) { g.beginPath(); g.moveTo(x0 + k, y1); g.lineTo(x0 + k + (y1 - y0), y0); g.stroke(); } g.restore(); }
function paperBg(g, w, h, tone = [248, 245, 236]) { g.fillStyle = `rgb(${tone})`; g.fillRect(0, 0, w, h); for (let i = 0; i < w * h / 90; i++) { g.fillStyle = `rgba(${shade(tone, (rr() - .5) * 18)},.5)`; g.fillRect(rr() * w, rr() * h, 1 + rr() * 2, 1 + rr() * 2); } }
function kidText(g, s, x, y, size, col = PEN, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.font = `${size}px Jua, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; [...s].forEach((ch, i, A) => { const cx = (i - (A.length - 1) / 2) * size * .92; g.save(); g.translate(cx, jit(0, size * .12)); g.rotate((rr() - .5) * .22); g.fillStyle = col; g.fillText(ch, 0, 0); g.restore(); }); g.restore(); }
function paperTex(c, rep, tone) { return c.ctex(256, 256, (g, w, h) => { paperBg(g, w, h, tone); for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(190,180,160,.12)'; g.lineWidth = 1; g.beginPath(); const y = rr() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + rr() * 6 - 3, w * .6, y + rr() * 6 - 3, w, y + rr() * 4 - 2); g.stroke(); } }, rep); }
function crayonRep(c, rep, col, base) { return c.ctex(256, 256, (g, w, h) => { paperBg(g, w, h, base || [248, 245, 236]); cray(g, [[-10, -10], [w + 10, -10], [w + 10, h + 10], [-10, h + 10]], col, { a: .7, step: 5 }); }, rep); }
/* 연필 별·해 얼굴 */
function sunFace(g, cx, cy, R, colored, lit) {
  const rays = 12; for (let i = 0; i < rays; i++) { const a = i / rays * Math.PI * 2; const p0 = [cx + Math.cos(a) * R * 1.18, cy + Math.sin(a) * R * 1.18], p1 = [cx + Math.cos(a) * R * 1.62, cy + Math.sin(a) * R * 1.62];
    if (colored) { g.strokeStyle = lit ? '#ff9800' : '#ffa726'; g.lineWidth = R * .16; g.lineCap = 'round'; g.globalAlpha = .9; g.beginPath(); g.moveTo(...p0); g.lineTo(...p1); g.stroke(); g.globalAlpha = 1; }
    pl(g, [p0, p1], R * .05); }
  if (colored) { cray(g, ell(cx, cy, R, R), '#ffd600', { lw: R * .09, step: R * .07 }); cray(g, ell(cx, cy, R * .9, R * .9, 30, Math.PI * .1, Math.PI * .9).concat([[cx, cy]]), '#ffab00', { a: .35, lw: R * .08, step: R * .09 }); }
  pl(g, ell(cx, cy, R, R), R * .06);
  for (const k of [-1, 1]) { g.fillStyle = PEN; g.beginPath(); g.arc(cx + k * R * .33, cy - R * .12, R * .09, 0, 7); g.fill(); if (colored) { g.fillStyle = 'rgba(244,67,54,.45)'; g.beginPath(); g.arc(cx + k * R * .55, cy + R * .2, R * .14, 0, 7); g.fill(); } }
  pl(g, ell(cx, cy + R * .12, R * .42, R * .34, 16, Math.PI * .15, Math.PI * .85), R * .06);
}

/* ---------- 명화 7점 (먹힌 색은 회색) ---------- */
const GRAYS = ['#9e9e9e', '#a8a8a8', '#8d8d8d', '#b3b3b3', '#7f7f7f'];
function dab(g, x, y, col, len = 10, lw = 5, ang) { g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; const a = ang ?? rr() * 6.3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke(); }
function dabs(g, n, x, y, w, h, cols, len = 12, lw = 6, ang) { for (let i = 0; i < n; i++) dab(g, x + rr() * w, y + rr() * h, cols[i % cols.length], len * (.6 + rr() * .7), lw * (.6 + rr() * .6), ang === undefined ? undefined : ang + (rr() - .5) * .5); }
function lick(g, pts, w = 26) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(120,120,120,.55)'; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.strokeStyle = 'rgba(170,170,170,.5)'; g.lineWidth = w * .45; g.stroke(); g.restore(); }
function grayed(col, eaten, k = 0) { return eaten ? GRAYS[k % GRAYS.length] : col; }
const PAINT = {
  apple(g, w, h, E) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3f4b30'); gr.addColorStop(1, '#262b1f'); g.fillStyle = gr; g.fillRect(0, 0, w, h); dabs(g, 260, 0, 0, w, h * .65, ['#4d5a3a', '#36412b', '#55623f'], 16, 7);
    g.fillStyle = '#6b4a2e'; g.fillRect(0, h * .64, w, h * .36); dabs(g, 120, 0, h * .64, w, h * .36, ['#7a5636', '#5b3e26'], 18, 6, 0);
    g.fillStyle = '#efe9dc'; poly(g, [[w * .08, h * .66], [w * .86, h * .63], [w * .93, h * .98], [w * .02, h * .99]]); g.fill(); dabs(g, 90, w * .1, h * .68, w * .8, h * .28, ['#d6d0c2', '#fffaf0', '#c9c3b6'], 14, 5, .2);
    g.fillStyle = '#c28a3c'; poly(g, [[w * .66, h * .64], [w * .64, h * .3], [w * .7, h * .24], [w * .82, h * .24], [w * .87, h * .3], [w * .85, h * .64]]); g.fill(); dabs(g, 40, w * .66, h * .28, w * .18, h * .34, ['#d49b4a', '#a8722e'], 10, 5); g.strokeStyle = '#a8722e'; g.lineWidth = 9; g.beginPath(); g.arc(w * .88, h * .42, h * .07, -1.4, 1.4); g.stroke();
    g.fillStyle = '#e8eef5'; g.beginPath(); g.ellipse(w * .4, h * .66, w * .22, h * .09, 0, 0, Math.PI); g.fill(); g.strokeStyle = '#3f6fb0'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(w * (.22 + i * .06), h * .7, 6, 0, 7); g.stroke(); }
    const AP = [[.3, .6], [.42, .57], [.53, .61], [.36, .5], [.6, .78]]; AP.forEach(([u, v], i) => { const x = w * u, y = h * v, r = h * .085; g.fillStyle = grayed('#c62828', E, i); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = E ? '#7a7a7a' : '#8e1b1b'; g.beginPath(); g.arc(x + r * .25, y + r * .25, r * .75, 0, 7); g.fill(); g.fillStyle = E ? '#bdbdbd' : '#ef5350'; g.beginPath(); g.arc(x - r * .3, y - r * .3, r * .32, 0, 7); g.fill(); g.strokeStyle = '#4e342e'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + 3, y - r - 10); g.stroke(); });
    if (E) lick(g, [[w * .3, h * .55], [w * .45, h * .62], [w * .58, h * .8], [w * .66, h * .96]]); },
  sunset(g, w, h, E) { const gr = g.createLinearGradient(0, 0, 0, h * .8); gr.addColorStop(0, E ? '#9a9a9a' : '#ff7b2e'); gr.addColorStop(.55, E ? '#b2b2b2' : '#ffa14a'); gr.addColorStop(1, E ? '#c9c9c9' : '#ffd08a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); dabs(g, 200, 0, 0, w, h * .75, E ? ['#a5a5a5', '#bcbcbc'] : ['#ff8f3d', '#ffb35c', '#ff9b45'], 22, 6, 0);
    g.fillStyle = '#fff1c9'; g.beginPath(); g.arc(w * .68, h * .62, h * .12, 0, 7); g.fill();
    g.fillStyle = '#5b4766'; poly(g, [[0, h * .74], [w * .2, h * .66], [w * .45, h * .72], [w * .7, h * .64], [w, h * .7], [w, h], [0, h]]); g.fill(); dabs(g, 80, 0, h * .72, w, h * .28, ['#4d3b57', '#6a5577'], 14, 6, 0);
    g.strokeStyle = '#2e211d'; g.lineCap = 'round'; const br = (x, y, a, l, d) => { if (d > 5) return; const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; g.lineWidth = 12 - d * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); br(x2, y2, a - .5 + rr() * .2, l * .72, d + 1); br(x2, y2, a + .45 + rr() * .2, l * .7, d + 1); if (d >= 3) { g.fillStyle = grayed('#ff6d00', E, d); g.beginPath(); g.arc(x2, y2 + 6, 7, 0, 7); g.fill(); } };
    br(w * .22, h, -Math.PI / 2, h * .3, 0);
    g.fillStyle = '#2e211d'; for (let i = 0; i < 4; i++) { const x = w * (.45 + i * .07), y = h * (.22 + (i % 2) * .05); g.beginPath(); g.moveTo(x - 9, y); g.quadraticCurveTo(x - 4, y - 5, x, y); g.quadraticCurveTo(x + 4, y - 5, x + 9, y); g.lineWidth = 3; g.strokeStyle = '#2e211d'; g.stroke(); }
    if (E) lick(g, [[w * .1, h * .2], [w * .35, h * .3], [w * .6, h * .25], [w * .9, h * .4]], 30); },
  sunflower(g, w, h, E) { g.fillStyle = '#2b7a8a'; g.fillRect(0, 0, w, h); dabs(g, 300, 0, 0, w, h * .8, ['#2f8696', '#256c7a', '#3592a2'], 16, 7);
    g.fillStyle = '#b98a50'; g.fillRect(0, h * .84, w, h * .16);
    g.strokeStyle = '#4c8a3a'; g.lineWidth = 7; const FL = [[.3, .28, .12], [.62, .22, .14], [.45, .45, .13], [.75, .48, .1]]; FL.forEach(([u, v]) => { g.beginPath(); g.moveTo(w * u, h * v); g.quadraticCurveTo(w * (u + .5) / 2, h * .62, w * .5, h * .72); g.stroke(); });
    g.fillStyle = '#c2643a'; poly(g, [[w * .36, h * .66], [w * .64, h * .66], [w * .7, h * .9], [w * .3, h * .9]]); g.fill(); dabs(g, 40, w * .34, h * .66, w * .32, h * .24, ['#d0744a', '#a8532e'], 10, 5);
    FL.forEach(([u, v, s], k) => { const x = w * u, y = h * v, R = w * s; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.save(); g.translate(x + Math.cos(a) * R * .8, y + Math.sin(a) * R * .8); g.rotate(a); g.fillStyle = grayed(i % 2 ? '#ffc400' : '#ffd740', E, i + k); g.beginPath(); g.ellipse(0, 0, R * .55, R * .2, 0, 0, 7); g.fill(); g.restore(); }
      g.fillStyle = '#5d3a1a'; g.beginPath(); g.arc(x, y, R * .5, 0, 7); g.fill(); g.fillStyle = '#3e2510'; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(x + (rr() - .5) * R * .7, y + (rr() - .5) * R * .7, 2.5, 0, 7); g.fill(); } });
    if (E) lick(g, [[w * .25, h * .2], [w * .5, h * .35], [w * .7, h * .45], [w * .8, h * .62]], 24); },
  jungle(g, w, h, E) { g.fillStyle = '#1d3644'; g.fillRect(0, 0, w, h); dabs(g, 160, 0, 0, w, h, ['#22404f', '#18303c'], 18, 8);
    const leaf = (x, y, a, L, col) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.beginPath(); g.ellipse(L / 2, 0, L / 2, L * .2, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke(); g.restore(); };
    for (let i = 0; i < 38; i++) leaf(rr() * w, rr() * h, rr() * 6.3, 60 + rr() * 90, grayed(['#2e7d32', '#43a047', '#66bb6a', '#1b5e20'][i % 4], E, i));
    for (let i = 0; i < 6; i++) { const x = rr() * w, y = rr() * h * .8; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.3; g.fillStyle = '#e91e63'; g.beginPath(); g.ellipse(x + Math.cos(a) * 9, y + Math.sin(a) * 9, 10, 6, a, 0, 7); g.fill(); } g.fillStyle = '#ffeb3b'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
    g.strokeStyle = '#6d4c41'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, h * .66); g.quadraticCurveTo(w * .5, h * .58, w, h * .7); g.stroke();
    if (E) lick(g, [[w * .1, h * .3], [w * .3, h * .5], [w * .55, h * .4], [w * .8, h * .6]], 30); },
  whale(g, w, h, E) { const sk = g.createLinearGradient(0, 0, 0, h * .42); sk.addColorStop(0, E ? '#cfcfcf' : '#bfe0fb'); sk.addColorStop(1, E ? '#e0e0e0' : '#e8f4fd'); g.fillStyle = sk; g.fillRect(0, 0, w, h * .42);
    const sea = g.createLinearGradient(0, h * .4, 0, h); sea.addColorStop(0, E ? '#9a9a9a' : '#1e6fd0'); sea.addColorStop(1, E ? '#6f6f6f' : '#0b3f8f'); g.fillStyle = sea; g.fillRect(0, h * .4, w, h * .6); dabs(g, 260, 0, h * .42, w, h * .58, E ? ['#a7a7a7', '#858585', '#bdbdbd'] : ['#2a7fe0', '#1559b3', '#5aa6f0', '#ffffff'], 20, 5, 0);
    const wx = w * .48, wy = h * .6; g.fillStyle = '#455a64'; g.beginPath(); g.ellipse(wx, wy, w * .2, h * .12, -.05, 0, 7); g.fill(); g.beginPath(); g.moveTo(wx + w * .17, wy); g.lineTo(wx + w * .3, wy - h * .12); g.lineTo(wx + w * .29, wy + h * .06); g.fill(); g.fillStyle = '#eceff1'; g.beginPath(); g.ellipse(wx - w * .03, wy + h * .06, w * .14, h * .05, 0, 0, Math.PI); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(wx - w * .14, wy - h * .02, 5, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(wx - w * .14, wy - h * .02, 2.6, 0, 7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 5; g.lineCap = 'round'; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(wx - w * .08, wy - h * .12); g.quadraticCurveTo(wx - w * .08 + i * 10, wy - h * .3, wx - w * .08 + i * 22, wy - h * .26); g.stroke(); }
    if (E) lick(g, [[w * .05, h * .8], [w * .3, h * .7], [w * .6, h * .85], [w * .95, h * .7]], 34); },
  starry(g, w, h, E) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, E ? '#8a8a8a' : '#141c6b'); gr.addColorStop(1, E ? '#a6a6a6' : '#2d3a9c'); g.fillStyle = gr; g.fillRect(0, 0, w, h); dabs(g, 240, 0, 0, w, h * .7, E ? ['#959595', '#7c7c7c', '#a2a2a2'] : ['#1f2a85', '#28349a', '#18206f'], 18, 6, 0);
    g.fillStyle = '#fff59d'; g.beginPath(); g.arc(w * .78, h * .2, h * .1, 0, 7); g.fill(); g.fillStyle = E ? '#919191' : '#1a237e'; g.beginPath(); g.arc(w * .81, h * .17, h * .09, 0, 7); g.fill();
    const star = (x, y, r) => { g.fillStyle = '#ffeb3b'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.closePath(); g.fill(); }; for (let i = 0; i < 16; i++) star(rr() * w * .9 + w * .05, rr() * h * .5 + 8, 5 + rr() * 8);
    g.fillStyle = '#1b2a1b'; poly(g, [[0, h * .72], [w * .3, h * .62], [w * .6, h * .7], [w, h * .6], [w, h], [0, h]]); g.fill();
    for (let i = 0; i < 7; i++) { const x = w * (.1 + i * .12), y = h * (.74 + (i % 3) * .04); g.fillStyle = '#3e3a30'; g.fillRect(x, y, 34, 26); g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x + 17, y - 16); g.lineTo(x + 38, y); g.fill(); g.fillStyle = '#ffd54f'; g.fillRect(x + 8, y + 8, 8, 8); g.fillRect(x + 20, y + 8, 8, 8); }
    if (E) lick(g, [[w * .1, h * .1], [w * .4, h * .3], [w * .55, h * .15], [w * .7, h * .45]], 30); },
  grape(g, w, h, E) { g.fillStyle = '#fff1dc'; g.fillRect(0, 0, w, h); dabs(g, 160, 0, 0, w, h, ['#ffe7c2', '#fff6e6', '#f9dcb0'], 18, 7);
    g.strokeStyle = '#8d6e63'; g.lineWidth = 12; g.beginPath(); g.moveTo(0, h * .18); g.lineTo(w, h * .14); g.stroke(); for (let i = 0; i < 4; i++) { g.lineWidth = 8; g.beginPath(); g.moveTo(w * (.12 + i * .26), h * .16); g.lineTo(w * (.12 + i * .26), h); g.stroke(); }
    for (let i = 0; i < 12; i++) { const x = rr() * w, y = h * .12 + rr() * h * .3; g.fillStyle = ['#558b2f', '#689f38', '#33691e'][i % 3]; g.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * 6.3; g.lineTo(x + Math.cos(a) * 30, y + Math.sin(a) * 26); g.lineTo(x + Math.cos(a + .6) * 14, y + Math.sin(a + .6) * 12); } g.fill(); }
    const bunch = (x, y, s, k) => { for (let r = 0; r < 6; r++) for (let i = 0; i <= 5 - r; i++) { const bx = x + (i - (5 - r) / 2) * s * 1.6, by = y + r * s * 1.35; g.fillStyle = grayed(['#6a1b9a', '#7b1fa2', '#8e24aa'][(i + r) % 3], E, i + r + k); g.beginPath(); g.arc(bx, by, s, 0, 7); g.fill(); g.fillStyle = E ? 'rgba(255,255,255,.35)' : 'rgba(225,190,231,.7)'; g.beginPath(); g.arc(bx - s * .3, by - s * .35, s * .3, 0, 7); g.fill(); } g.strokeStyle = '#5d4037'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x, y - s * 3); g.stroke(); };
    bunch(w * .25, h * .4, 13, 0); bunch(w * .55, h * .44, 15, 3); bunch(w * .82, h * .38, 12, 5);
    if (E) lick(g, [[w * .2, h * .45], [w * .45, h * .6], [w * .65, h * .5], [w * .85, h * .75]], 28); },
};
function parrotTex(c, E) { return c.ctex(256, 320, (g, w, h) => { g.clearRect(0, 0, w, h); const G = E ? '#9e9e9e' : '#43a047', G2 = E ? '#858585' : '#2e7d32';
  g.fillStyle = G2; poly(g, [[w * .44, h * .6], [w * .62, h * .6], [w * .56, h * .98], [w * .5, h * .98]]); g.fill(); g.fillStyle = E ? '#8a8a8a' : '#1e88e5'; poly(g, [[w * .48, h * .75], [w * .58, h * .75], [w * .54, h * .96]]); g.fill();
  g.fillStyle = G; g.beginPath(); g.ellipse(w * .52, h * .48, w * .2, h * .2, -.15, 0, 7); g.fill(); g.fillStyle = G2; g.beginPath(); g.ellipse(w * .6, h * .5, w * .12, h * .16, -.35, 0, 7); g.fill(); g.fillStyle = E ? '#a0a0a0' : '#1e88e5'; g.beginPath(); g.ellipse(w * .64, h * .58, w * .07, h * .09, -.35, 0, 7); g.fill();
  g.fillStyle = G; g.beginPath(); g.arc(w * .45, h * .24, w * .16, 0, 7); g.fill(); g.fillStyle = '#e53935'; g.beginPath(); g.ellipse(w * .44, h * .13, w * .1, h * .045, 0, 0, 7); g.fill();
  g.fillStyle = '#ffb300'; g.beginPath(); g.moveTo(w * .3, h * .22); g.quadraticCurveTo(w * .16, h * .26, w * .24, h * .34); g.lineTo(w * .33, h * .29); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(w * .42, h * .22, w * .05, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(w * .41, h * .22, w * .025, 0, 7); g.fill();
  g.fillStyle = '#5d4037'; g.fillRect(w * .42, h * .66, w * .04, h * .05); g.fillRect(w * .52, h * .66, w * .04, h * .05); }); }

/* ---------- 아이들 크레파스 그림 ---------- */
function kidDraw(g, w, h, k) { paperBg(g, w, h, [252, 250, 244]); cray(g, [[0, 0], [w, 0], [w, h * .16], [0, h * .2]], '#64b5f6', { lw: 7 }); cray(g, [[0, h * .78], [w, h * .74], [w, h], [0, h]], '#66bb6a', { lw: 7 });
  if (k === 0) { sunFace(g, w * .86, h * .2, h * .1, true); pl(g, [[w * .2, h * .78], [w * .2, h * .4], [w * .32, h * .4], [w * .55, h * .78]], 5); cray(g, [[w * .32, h * .4], [w * .36, h * .4], [w * .6, h * .78], [w * .55, h * .78]], '#e53935'); pl(g, [[w * .22, h * .78], [w * .22, h * .45]], 4); for (let i = 0; i < 2; i++) { const x = w * (.68 + i * .12); pl(g, ell(x, h * .52, 12, 12), 4); pl(g, [[x, h * .56], [x, h * .68], [x - 10, h * .76]], 4); pl(g, [[x, h * .68], [x + 10, h * .76]], 4); pl(g, [[x - 14, h * .6], [x + 14, h * .6]], 4); } kidText(g, '놀이터', w * .3, h * .9, 22); }
  if (k === 1) { cray(g, [[w * .55, h * .5], [w * .85, h * .5], [w * .85, h * .76], [w * .55, h * .76]], '#ffcc80'); cray(g, [[w * .5, h * .5], [w * .7, h * .3], [w * .9, h * .5]], '#e53935'); pl(g, [[w * .55, h * .5], [w * .85, h * .5], [w * .85, h * .76], [w * .55, h * .76]], 4, PEN, true); pl(g, [[w * .5, h * .5], [w * .7, h * .3], [w * .9, h * .5]], 4); cray(g, ell(w * .3, h * .62, w * .13, h * .09), '#8d6e63'); cray(g, ell(w * .18, h * .5, w * .07, h * .07), '#8d6e63'); pl(g, ell(w * .3, h * .62, w * .13, h * .09), 4); pl(g, ell(w * .18, h * .5, w * .07, h * .07), 4); g.fillStyle = PEN; g.beginPath(); g.arc(w * .16, h * .48, 3, 0, 7); g.fill(); for (const x of [.22, .28, .34, .4]) pl(g, [[w * x, h * .68], [w * x, h * .78]], 4); kidText(g, '우리 강아지', w * .32, h * .9, 20); }
  if (k === 2) { for (let i = 0; i < 3; i++) { const x = w * (.1 + i * .3); for (let s = 0; s < 4; s++) cray(g, [[x + s * w * .06, h * .34], [x + (s + 1) * w * .06, h * .34], [x + (s + 1) * w * .06, h * .44], [x + s * w * .06, h * .44]], s % 2 ? '#fff' : ['#e53935', '#1e88e5', '#fb8c00'][i]); pl(g, [[x, h * .34], [x + w * .24, h * .34], [x + w * .24, h * .72], [x, h * .72]], 4, PEN, true); for (let f = 0; f < 4; f++) { cray(g, ell(x + w * (.04 + f * .055), h * .62, 9, 9), ['#e53935', '#ffb300', '#7cb342', '#8e24aa'][f]); } } kidText(g, '시장 가는 길', w * .5, h * .9, 20); }
  if (k === 3) { cray(g, [[w * .1, h * .3], [w * .5, h * .3], [w * .5, h * .7], [w * .1, h * .7]], '#ffe0b2'); pl(g, [[w * .1, h * .3], [w * .5, h * .3], [w * .5, h * .7], [w * .1, h * .7]], 4, PEN, true); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { cray(g, [[w * (.14 + i * .12), h * (.36 + j * .16)], [w * (.22 + i * .12), h * (.36 + j * .16)], [w * (.22 + i * .12), h * (.46 + j * .16)], [w * (.14 + i * .12), h * (.46 + j * .16)]], '#4fc3f7'); } pl(g, [[w * .62, h * .74], [w * .62, h * .26]], 4); cray(g, [[w * .62, h * .26], [w * .8, h * .3], [w * .62, h * .36]], '#e53935'); pl(g, ell(w * .78, h * .84, w * .16, h * .06), 4); kidText(g, '운동장', w * .3, h * .9, 22); } }

/* ---------- 내 그림 「비 온 뒤 우리 동네」 (회색 / 해님만 / 알록달록) ---------- */
function myDrawing(g, w, h, mode) { const C = mode === 'color', SUN = mode !== 'gray'; SEED = 4242; paperBg(g, w, h, [250, 248, 240]);
  const S = w / 600; const P = (x, y) => [x * S, y * h / 440];
  if (C) cray(g, [P(0, 0), P(600, 0), P(600, 52), P(300, 62), P(0, 56)], '#64b5f6', { lw: 7 * S }); pl(g, [P(0, 56), P(150, 60), P(300, 62), P(450, 56), P(600, 52)], 3 * S);
  if (C) cray(g, [P(0, 330), P(600, 326), P(600, 440), P(0, 440)], '#81c784', { lw: 7 * S }); pl(g, [P(0, 330), P(200, 333), P(400, 328), P(600, 326)], 3 * S);
  for (let i = 0; i < 40; i++) { const x = rr() * 600, y = 345 + rr() * 80; pl(g, [P(x - 4, y), P(x, y - 8), P(x + 4, y)], 2 * S); }
  sunFace(g, ...P(66, 66), 40 * S, SUN, SUN);
  if (SUN) { g.save(); g.globalCompositeOperation = 'multiply'; const gr = g.createRadialGradient(...P(66, 66), 10 * S, ...P(66, 66), 170 * S); gr.addColorStop(0, 'rgba(255,235,150,.9)'); gr.addColorStop(1, 'rgba(255,235,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); }
  /* 집 */
  const HX = 50, HY = 205; if (C) { cray(g, [P(HX, HY), P(HX + 120, HY), P(HX + 120, HY + 125), P(HX, HY + 125)], '#ffe082'); cray(g, [P(HX - 12, HY), P(HX + 60, HY - 62), P(HX + 132, HY)], '#e53935'); cray(g, [P(HX + 48, HY + 62), P(HX + 76, HY + 62), P(HX + 76, HY + 125), P(HX + 48, HY + 125)], '#8d6e63'); for (const x of [HX + 12, HX + 86]) cray(g, [P(x, HY + 20), P(x + 24, HY + 20), P(x + 24, HY + 44), P(x, HY + 44)], '#4fc3f7'); }
  pl(g, [P(HX, HY), P(HX + 120, HY), P(HX + 120, HY + 125), P(HX, HY + 125)], 3 * S, PEN, true); pl(g, [P(HX - 12, HY), P(HX + 60, HY - 62), P(HX + 132, HY)], 3 * S); pl(g, [P(HX + 48, HY + 125), P(HX + 48, HY + 62), P(HX + 76, HY + 62), P(HX + 76, HY + 125)], 3 * S); for (const x of [HX + 12, HX + 86]) { pl(g, [P(x, HY + 20), P(x + 24, HY + 20), P(x + 24, HY + 44), P(x, HY + 44)], 2.5 * S, PEN, true); pl(g, [P(x + 12, HY + 20), P(x + 12, HY + 44)], 2 * S); }
  pl(g, [P(HX + 92, HY - 30), P(HX + 92, HY - 58), P(HX + 108, HY - 58), P(HX + 108, HY - 16)], 3 * S); pl(g, Array.from({ length: 20 }, (_, i) => P(HX + 100 + Math.cos(i * .9) * (4 + i * .6), HY - 66 - i * 3)), 2 * S);
  /* 사과나무 */
  if (C) { cray(g, [P(206, 330), P(220, 330), P(222, 262), P(204, 262)], '#8d6e63'); cray(g, ell(...P(213, 232), 42 * S, 40 * S), '#43a047'); for (let i = 0; i < 6; i++) cray(g, ell(...P(196 + (i % 3) * 16, 220 + Math.floor(i / 3) * 22), 6 * S, 6 * S), '#e53935'); }
  pl(g, [P(206, 330), P(204, 262)], 3 * S); pl(g, [P(220, 330), P(222, 262)], 3 * S); pl(g, ell(...P(213, 232), 42 * S, 40 * S), 3 * S); for (let i = 0; i < 6; i++) pl(g, ell(...P(196 + (i % 3) * 16, 220 + Math.floor(i / 3) * 22), 6 * S, 6 * S), 2 * S);
  /* 비구름 + 비 */
  const cl = [[270, 100], [300, 78], [336, 84], [356, 104], [340, 124], [290, 126]]; if (C) cray(g, cl.map(([x, y]) => P(x, y)), '#b0bec5'); pl(g, cl.map(([x, y]) => P(x, y)), 3 * S, PEN, true);
  if (mode !== 'color') for (let i = 0; i < 14; i++) { const x = 282 + (i % 7) * 11, y = 140 + Math.floor(i / 7) * 60 + (i % 2) * 18; pl(g, [P(x, y), P(x - 4, y + 22)], 2 * S, C ? '#1e88e5' : PEN); }
  /* 무지개 자리 (점선) / 무지개 */
  const RX = 470, RY = 330; if (C) { const cols = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#3949ab', '#8e24aa']; cols.forEach((cc, i) => { g.strokeStyle = cc; g.lineWidth = 10 * S; g.globalAlpha = .9; g.beginPath(); g.arc(...P(RX, RY), (128 - i * 9) * S, Math.PI, 0); g.stroke(); }); g.globalAlpha = 1; }
  else { g.setLineDash([9 * S, 9 * S]); for (const R of [130, 70]) { g.strokeStyle = PEN; g.lineWidth = 2.5 * S; g.beginPath(); g.arc(...P(RX, RY), R * S, Math.PI, 0); g.stroke(); } g.setLineDash([]); kidText(g, '무지개', ...P(RX, 182), 22 * S); }
  /* 회색 괴물(그림에 있을 때만) */
  if (mode !== 'color') { g.strokeStyle = '#8a8a8a'; g.lineWidth = 14 * S; g.lineCap = 'round'; g.beginPath(); g.arc(...P(312, 330), 20 * S, Math.PI, 0); g.stroke(); g.fillStyle = PEN; g.beginPath(); g.arc(...P(294, 322), 2.2 * S, 0, 7); g.fill(); }
  /* 튤립·연못·그네 */
  for (let i = 0; i < 5; i++) { const x = 360 + i * 16, y = 372 + (i % 2) * 10; if (C) cray(g, [P(x - 6, y - 16), P(x + 6, y - 16), P(x + 7, y - 4), P(x, y), P(x - 7, y - 4)], ['#e53935', '#fdd835', '#ec407a', '#fb8c00', '#ab47bc'][i]); pl(g, [P(x - 6, y - 16), P(x - 2, y - 10), P(x, y - 17), P(x + 2, y - 10), P(x + 6, y - 16), P(x + 7, y - 4), P(x, y), P(x - 7, y - 4)], 2 * S, PEN, true); pl(g, [P(x, y), P(x, y + 22)], 2 * S); }
  if (C) cray(g, ell(...P(500, 398), 50 * S, 16 * S), '#42a5f5'); pl(g, ell(...P(500, 398), 50 * S, 16 * S), 2.5 * S);
  pl(g, [P(520, 330), P(540, 268), P(560, 330)], 2.5 * S); pl(g, [P(552, 330), P(572, 268), P(592, 330)], 2.5 * S); pl(g, [P(540, 268), P(572, 268)], 2.5 * S); pl(g, [P(552, 270), P(552, 306)], 1.6 * S); pl(g, [P(562, 270), P(562, 306)], 1.6 * S); if (C) cray(g, [P(546, 306), P(568, 306), P(568, 312), P(546, 312)], '#fdd835'); pl(g, [P(546, 306), P(568, 306)], 3 * S);
  /* 길·제목 */
  pl(g, [P(HX + 62, HY + 125), P(150, 380), P(240, 410), P(300, 440)], 2.5 * S); pl(g, [P(HX + 78, HY + 125), P(180, 370), P(270, 400), P(330, 440)], 2.5 * S); if (C) cray(g, [P(HX + 62, HY + 125), P(HX + 78, HY + 125), P(180, 370), P(270, 400), P(330, 440), P(300, 440), P(240, 410), P(150, 380)], '#d7ccc8', { a: .7 });
  kidText(g, '비 온 뒤 우리 동네', ...P(150, 422), 20 * S, C ? '#6a1b9a' : PEN); }

/* ---------- 3D: 그림 액자 ---------- */
function framed(c, w, h, tex, o = {}) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const b = o.b ?? .07, d = o.d ?? .06; const fm = M(o.col ?? 0x2b2b2b, { r: o.r ?? .55, m: o.m ?? 0 });
  g.add(at(box(w + b * 2, b, d, fm), 0, h / 2 + b / 2, d / 2)); g.add(at(box(w + b * 2, b, d, fm), 0, -h / 2 - b / 2, d / 2)); g.add(at(box(b, h, d, fm), -w / 2 - b / 2, 0, d / 2)); g.add(at(box(b, h, d, fm), w / 2 + b / 2, 0, d / 2));
  if (o.mat) { g.add(at(box(w, h, .01, M(0xf7f4ec, { r: .9 })), 0, 0, .006)); }
  const pm = new THREE.MeshStandardMaterial({ map: tex, roughness: .8 }); const p = new THREE.Mesh(new THREE.PlaneGeometry(w - (o.mat || 0) * 2, h - (o.mat || 0) * 2), pm); p.position.z = .014; g.add(p); g.userData.pic = p; return g; }

/* ---------- 3D: 회색 괴물 (무지개가 될 아이) ---------- */
function arcCurve(c, R) { const { THREE } = c; return new THREE.CatmullRomCurve3(Array.from({ length: 25 }, (_, i) => { const a = Math.PI - i / 24 * Math.PI; return new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R, 0); })); }
function mudTex(c) { return c.ctex(512, 128, (g, w, h) => { g.fillStyle = '#8e8a84'; g.fillRect(0, 0, w, h); const cols = ['#7d7872', '#a19c95', '#6e6a65', '#99938b', 'rgba(229,57,53,.13)', 'rgba(30,136,229,.12)', 'rgba(253,216,53,.13)', 'rgba(67,160,71,.12)', 'rgba(142,36,170,.12)']; for (let i = 0; i < 260; i++) { g.strokeStyle = cols[i % cols.length]; g.lineWidth = 4 + rr() * 8; g.lineCap = 'round'; const x = rr() * w, y = rr() * h; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 20, y - 15 + rr() * 30, x + 40, y - 15 + rr() * 30, x + 60, y + (rr() - .5) * 20); g.stroke(); } }, [3, 1]); }
function monster(c) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const R = 1.25, tr = .42; const curve = arcCurve(c, R);
  const mm = new THREE.MeshStandardMaterial({ map: mudTex(c), roughness: .85 }); const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, tr, 16, false), mm); body.add(tube);
  const om = new THREE.MeshBasicMaterial({ color: 0x2a2724, side: THREE.BackSide }); const hull = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, tr + .045, 12, false), om); body.add(hull);
  for (const k of [-1, 1]) { body.add(at(sph(tr, mm, 16), k * R, 0, 0)); const hs = at(sph(tr + .045, om, 12), k * R, 0, 0); body.add(hs); }
  /* 얼굴 (왼쪽 끝) */
  const face = new THREE.Group(); face.position.set(-R, .22, .2); g.add(face);
  const eyes = [-1, 1].map(k => { const e = new THREE.Group(); e.position.set(k * .17, .14, .24); face.add(e); e.add(sph(.13, M(0xffffff, { r: .3 }), 14)); const pu = at(sph(.065, M(0x161616, { r: .2 }), 10), 0, -.01, .1); e.add(pu); const hl = at(sph(.022, M(0xffffff, { e: 0xffffff, ei: .6 }), 6), .03, .03, .15); e.add(hl); const brow = at(c.box(.15, .03, .02, M(0x2a2724)), 0, .17, .08); brow.rotation.z = -k * .35; e.add(brow); return { e, pu, brow }; });
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(.08, .018, 6, 12, Math.PI), M(0x3a2424)); mouth.position.set(0, -.07, .34); face.add(mouth);
  const tears = [-1, 1].map(k => { const t = at(sph(.045, new THREE.MeshStandardMaterial({ color: 0x9ec9ee, roughness: .2, transparent: true, opacity: .85 }), 8), k * .2, 0, .3); t.scale.y = 1.4; face.add(t); return t; });
  return { g, body, face, eyes, mouth, tears, tube, mm, R };
}
/* ---------- 3D: 일곱 빛깔 띠 (반지름 1 기준, 앞뒤 두께 dep) ---------- */
const RB_COLS = [0xe53935, 0xfb8c00, 0xfdd835, 0x43a047, 0x1e88e5, 0x3949ab, 0x8e24aa];
function rainbowBands(c, dep = 1.4, inner = .84) { const { THREE } = c; const g = new THREE.Group(); const bw = (1 - inner) / 7; const bands = RB_COLS.map((col, i) => { const ro = 1 - i * bw, ri = ro - bw; const sh = new THREE.Shape(); sh.absarc(0, 0, ro, 0, Math.PI, false); sh.lineTo(-ri, 0); sh.absarc(0, 0, ri, Math.PI, 0, true); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: dep, bevelEnabled: false, curveSegments: 72 }); geo.translate(0, 0, -dep / 2); const m = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .45, roughness: .55, transparent: true, opacity: 1 }); const mesh = new THREE.Mesh(geo, m); g.add(mesh); return mesh; });
  return { g, bands }; }
/* ================= 방 1: 해님 미술관 큰 전시실 ================= */
const PB = { hw: 9, hd: 6.5, H: 7 };
const PAINTS = [ // 종류, 벽, 자리, 가로, 세로, 제목, 먹힌 색, 액자 색
  ['apple', 'W', 1.4, 1.6, 1.25, '사과 정물', '빨강', 0x3e2723],
  ['sunset', 'W', -1.7, 2.0, 1.35, '감나무 노을', '주황', 0x8d6e63],
  ['sunflower', 'W', -4.6, 1.3, 1.7, '해바라기', '노랑', 0xc9a227],
  ['jungle', 'N', -5.2, 2.6, 1.8, '앵무새 정글', '초록', 0x2b2b2b],
  ['whale', 'N', -0.6, 3.0, 1.6, '고래 바다', '파랑', 0xe8e8e8],
  ['starry', 'N', 3.6, 2.2, 1.5, '별밤', '남색', 0xc9a227],
  ['grape', 'N', 7.0, 1.5, 1.2, '포도밭', '보라', 0x6d4c41],
];
const PCOL = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#3949ab', '#8e24aa'];
const KIDS = [['놀이터에서', '1반 김하늘'], ['우리 강아지', '1반 이도윤'], null, ['시장 가는 길', '3반 박서연'], ['학교 운동장', '3반 최지호']];
const KZ = [-3.7, -2.25, -0.2, 1.75, 3.2];
const GRAYZ = -0.2;
function onWall(g, wall, u, y, off = .03) { const { hw, hd } = PB; if (wall === 'W') { g.position.set(-hw + off, y, u); g.rotation.y = Math.PI / 2; } else if (wall === 'E') { g.position.set(hw - off, y, u); g.rotation.y = -Math.PI / 2; } else if (wall === 'N') { g.position.set(u, y, -hd + off); g.rotation.y = 0; } else { g.position.set(u, y, hd - off); g.rotation.y = Math.PI; } return g; }
function busy1(a) { const r = a.refsOf(0); return !!r && ((r.en !== undefined && r.en < 9) || (r.sp !== undefined && r.sp < 1.6) || (r.cs !== undefined && r.cs < 1.0)); }
/* 그림으로 보여 주는 것들 */
const CLOCK_SVG = (() => { let s = `<svg viewBox="0 0 220 220" width="200" style="display:block;margin:6px auto"><circle cx="110" cy="110" r="102" fill="#fffdf6" stroke="#37474f" stroke-width="8"/>`; for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r0 = i % 5 ? 92 : 86; s += `<line x1="${110 + Math.sin(a) * r0}" y1="${110 - Math.cos(a) * r0}" x2="${110 + Math.sin(a) * 97}" y2="${110 - Math.cos(a) * 97}" stroke="#37474f" stroke-width="${i % 5 ? 1.5 : 3.5}"/>`; } for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; s += `<text x="${110 + Math.sin(a) * 70}" y="${110 - Math.cos(a) * 70 + 8}" font-size="22" text-anchor="middle" fill="#263238" font-family="Jua, sans-serif">${i}</text>`; }
  const ha = (6 + 25 / 60) / 12 * Math.PI * 2, ma = 25 / 60 * Math.PI * 2; s += `<line x1="110" y1="110" x2="${110 + Math.sin(ha) * 48}" y2="${110 - Math.cos(ha) * 48}" stroke="#263238" stroke-width="9" stroke-linecap="round"/><line x1="110" y1="110" x2="${110 + Math.sin(ma) * 80}" y2="${110 - Math.cos(ma) * 80}" stroke="#c62828" stroke-width="5" stroke-linecap="round"/><circle cx="110" cy="110" r="7" fill="#263238"/></svg>`; return s; })();
function cubeSVG() { const c = 26, ox = 120, oy = 150; let s = `<svg viewBox="0 0 300 220" width="270" style="display:block;margin:6px auto;background:#fffdf6;border-radius:10px">`; const cube = (i, j, l) => { const x = ox + (i - j) * c * .9, y = oy + (i + j) * c * .45 - l * c; const top = `${x},${y} ${x + c * .9},${y + c * .45} ${x},${y + c * .9} ${x - c * .9},${y + c * .45}`, lf = `${x - c * .9},${y + c * .45} ${x},${y + c * .9} ${x},${y + c * 1.9} ${x - c * .9},${y + c * 1.45}`, rt = `${x},${y + c * .9} ${x + c * .9},${y + c * .45} ${x + c * .9},${y + c * 1.45} ${x},${y + c * 1.9}`; return `<polygon points="${top}" fill="#f0d3a0" stroke="#6d4c41" stroke-width="2"/><polygon points="${lf}" fill="#d9a86a" stroke="#6d4c41" stroke-width="2"/><polygon points="${rt}" fill="#c28a4c" stroke="#6d4c41" stroke-width="2"/>`; };
  const L = []; for (let l = 0; l < 3; l++) for (let i = 0; i < 3 - l; i++) for (let j = 0; j < 3 - l; j++) L.push([i, j, l]); L.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]) || p[2] - q[2]); L.forEach(p => s += cube(...p)); return s + '</svg>'; }
function cctvSVG() { return `<svg viewBox="0 0 320 200" width="300" style="display:block;margin:6px auto;background:#0f1a14;border-radius:10px"><text x="12" y="22" font-size="14" fill="#7cff9a" font-family="monospace">CAM 3 · 18:03</text><rect x="196" y="40" width="70" height="52" fill="none" stroke="#7cff9a" stroke-width="2" stroke-dasharray="4 3"/><text x="231" y="108" font-size="11" fill="#7cff9a" text-anchor="middle" font-family="Jua, sans-serif">③ 회색 그림</text>
  <path d="M40 170 Q70 110 100 170" fill="none" stroke="#9e9e9e" stroke-width="16" stroke-linecap="round"/><circle cx="44" cy="158" r="4" fill="#fff"/><path d="M128 170 L190 170" fill="none" stroke="#9e9e9e" stroke-width="16" stroke-linecap="round" opacity=".5"/><text x="70" y="196" font-size="12" fill="#7cff9a" text-anchor="middle" font-family="Jua, sans-serif">⌒ 구부렸다</text><text x="160" y="196" font-size="12" fill="#7cff9a" text-anchor="middle" font-family="Jua, sans-serif">― 폈다</text>
  <line x1="262" y1="20" x2="246" y2="36" stroke="#ffd54f" stroke-width="3"/><rect x="250" y="8" width="26" height="12" fill="#ffd54f" transform="rotate(35 263 14)"/><text x="290" y="54" font-size="12" fill="#ffd54f" text-anchor="middle" font-family="Jua, sans-serif">쿵!</text></svg>`; }
function guideSVG() { let s = `<svg viewBox="0 0 330 250" width="320" style="display:block;margin:6px auto;background:#fffdf6;border-radius:10px">`; PAINTS.forEach((p, i) => { const y = 14 + i * 33; s += `<rect x="10" y="${y}" width="40" height="26" rx="3" fill="${PCOL[i]}" stroke="#555"/><rect x="20" y="${y + 6}" width="20" height="14" rx="4" fill="#9e9e9e"/><text x="60" y="${y + 18}" font-size="15" fill="#3e2723" font-family="Jua, sans-serif">${'①②③④⑤⑥⑦'[i]} ${p[5]}</text><text x="230" y="${y + 18}" font-size="14" fill="#757575" font-family="Jua, sans-serif">${p[6]}이 회색으로!</text>`; }); return s + '</svg>'; }
function kidsSVG() { const rows = [['①', '1반 김하늘', '놀이터에서'], ['②', '1반 이도윤', '우리 강아지'], ['③', '2반 ★나★', '비 온 뒤 우리 동네'], ['④', '3반 박서연', '시장 가는 길'], ['⑤', '3반 최지호', '학교 운동장']]; let s = `<svg viewBox="0 0 330 200" width="320" style="display:block;margin:6px auto;background:#fffdf6;border-radius:10px"><text x="165" y="24" font-size="17" text-anchor="middle" fill="#6a1b9a" font-family="Jua, sans-serif">🖍️ 어린이 그림 잔치 · 걸린 자리</text>`; rows.forEach((r, i) => { const y = 56 + i * 30; s += `<text x="20" y="${y}" font-size="16" fill="#3e2723" font-family="Jua, sans-serif">${r[0]}</text><text x="50" y="${y}" font-size="15" fill="${i === 2 ? '#c62828' : '#3e2723'}" font-family="Jua, sans-serif">${r[1]}</text><text x="160" y="${y}" font-size="15" fill="#3e2723" font-family="Jua, sans-serif">「${r[2]}」</text>`; }); return s + '</svg>'; }
function grayLookSVG() { return `<svg viewBox="0 0 300 220" width="290" style="display:block;margin:6px auto;background:#fbfaf4;border-radius:6px;border:6px solid #c9a227"><path d="M0 40 Q150 46 300 38" fill="none" stroke="#555" stroke-width="1.5"/><circle cx="34" cy="38" r="20" fill="none" stroke="#555" stroke-width="2"/><path d="M14 112 L68 82 L122 112 Z M20 112 H116 V168 H20 Z" fill="none" stroke="#555" stroke-width="2"/><path d="M134 54 q12 -14 28 -4 q16 -6 22 10 q-6 12 -26 10 q-18 4 -24 -16z" fill="none" stroke="#555" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<line x1="${142 + i * 10}" y1="74" x2="${138 + i * 10}" y2="92" stroke="#555" stroke-width="1.5"/>`).join('')}<path d="M148 168 q8 -18 16 0" fill="none" stroke="#9e9e9e" stroke-width="7" stroke-linecap="round"/><path d="M186 168 A64 64 0 0 1 300 168" fill="none" stroke="#555" stroke-width="2" stroke-dasharray="6 6"/><text x="243" y="96" font-size="14" text-anchor="middle" fill="#555" font-family="Jua, sans-serif">무지개</text><path d="M0 168 Q150 172 300 166" fill="none" stroke="#555" stroke-width="1.5"/><text x="80" y="206" font-size="15" fill="#555" font-family="Jua, sans-serif">비 온 뒤 우리 동네</text></svg>`; }

const room1 = {
  id: 'gallery', name: '해님 미술관 큰 전시실',
  bounds: { type: 'rect', hw: PB.hw, hd: PB.hd },
  start: { x: 3.4, z: 3.4, yaw: .62 },
  backStart: { x: 7.0, z: GRAYZ, yaw: Math.PI / 2 },
  bg: 0x1a1f33, exposure: 1.25, models: [], decoys: ['umbrella'],
  sparkY: { parrot: 3.6, panel: 2.0, cctv: 1.7, guide: 1.7, sculpt: 2.6, case: 1.8, kidsboard: 2.5, gray: 2.25, spot: 4.7, door: 3.6, craft: 1.4 },
  intro: '철컥! 문이 잠기고 불이 꺼졌어요. 그림마다 색깔이 하나씩 사라졌어요! 어디선가 “꽥! 여기야!” 소리가… 앵무새 그림이 나를 부르나 봐요.',
  hints: [
    '앵무새 그림 <b>초롱이</b>에게 말을 걸어요. <b>조명 조절판</b>으로 불을 켜고, <b>유리 진열장</b>에서 마법 붓을 꺼내 <b>회색 그림</b> 액자를 두드려요.',
    '조명 조절판: 바로 위 <b>벽시계</b>를 보고 지금 시각을 맞춰요(짧은바늘은 시, 긴바늘은 분). 진열장: ‘쌓기나무 산’을 <b>층마다</b> 세어 더해요. 아래층에 숨은 쌓기나무도 있어요. 그림 속에서 <b>진짜 잠자리채</b>를 가지고 왔다면 꺾인 조명을 돌려요.',
    '벽시계: <b>6시 25분</b>. 쌓기나무: 1층 3×3=9, 2층 2×2=4, 3층 1 → <b>14</b>. 마법 붓을 골라 회색 그림을 눌러요. 꺾인 조명: 진짜 잠자리채를 골라 조명을 눌러요.',
  ],
  build(c) {
    const { THREE, scene, camera, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 2323;
    const P = scene; const W = new THREE.Group(); P.add(W); const { hw: HW, hd: HD, H } = PB;
    const hemi = new THREE.HemisphereLight(0x9fb4ff, 0x302838, .55); P.add(hemi); const amb = new THREE.AmbientLight(0x8090c0, .22); P.add(amb);
    const dusk = new THREE.PointLight(0x8597ff, 4, 15, 1.2); dusk.position.set(0, 6.4, 0); P.add(dusk);
    const exitL = new THREE.PointLight(0x40ff80, 1.4, 6, 1.3); exitL.position.set(0, 3.3, 6.0); P.add(exitL);
    const emg = [[-8.3, 3.2, -1.5], [8.3, 3.2, 1.0]].map(([x, y, z]) => { const L = new THREE.PointLight(0xffd9a0, 2.4, 8, 1.3); L.position.set(x, y, z); P.add(L); return L; });
    const lamps = [[-6.6, 5.4, -1.4], [-3.0, 5.4, -4.4], [3.4, 5.4, -4.4], [6.4, 5.4, -.6], [0, 5.4, 2.8], [-6.2, 4.4, 4.0], [5.6, 5.0, 4.4]].map(([x, y, z]) => { const L = new THREE.PointLight(0xfff3e0, 0, 14, 1.25); L.position.set(x, y, z); P.add(L); return L; });
    const fade = fader(c); P.add(fade);
    /* 바닥·벽·천장 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { r: .55, map: plankTex(c, [4, 3], [196, 160, 118], { n: 10 }) })); fl.rotation.x = -Math.PI / 2; W.add(fl);
    const wallM = M(0xffffff, { r: .95, map: noiseTex(c, [3, 1.5], [242, 240, 234], 6, 1600, 2) });
    const wallP = (w, h, x, y, z, ry) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallM); p.position.set(x, y, z); p.rotation.y = ry; W.add(p); return p; };
    wallP(HD * 2, H, -HW, H / 2, 0, Math.PI / 2); wallP(HD * 2, H, HW, H / 2, 0, -Math.PI / 2); wallP(HW * 2, H, 0, H / 2, -HD, 0);
    const DW = 1.8, DH = 3.2; wallP(HW - DW, H, -(HW + DW) / 2, H / 2, HD, Math.PI); wallP(HW - DW, H, (HW + DW) / 2, H / 2, HD, Math.PI); wallP(DW * 2, H - DH, 0, DH + (H - DH) / 2, HD, Math.PI);
    const baseM = M(0x4a4a4a, { r: .6 }); W.add(at(box(.04, .12, HD * 2, baseM), -HW + .02, .06, 0)); W.add(at(box(.04, .12, HD * 2, baseM), HW - .02, .06, 0)); W.add(at(box(HW * 2, .12, .04, baseM), 0, .06, -HD + .02)); W.add(at(box(HW - DW, .12, .04, baseM), -(HW + DW) / 2, .06, HD - .02)); W.add(at(box(HW - DW, .12, .04, baseM), (HW + DW) / 2, .06, HD - .02));
    const ceilM = M(0xf4f2ee, { r: .95, side: THREE.DoubleSide }); const SX = 5, SZ = 1.3;
    for (const [x0, x1, z0, z1] of [[-HW, HW, -HD, -SZ], [-HW, HW, SZ, HD], [-HW, -SX, -SZ, SZ], [SX, HW, -SZ, SZ]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), ceilM); p.rotation.x = Math.PI / 2; p.position.set((x0 + x1) / 2, H, (z0 + z1) / 2); W.add(p); }
    /* 긴 천창 (해 질 녘 하늘) */
    const skyT = ctex(1024, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a2f6e'); gr.addColorStop(1, '#6a5aa8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(255,255,255,${.3 + rr() * .6})`; g.fillRect(rr() * w, rr() * h * .7, 2, 2); } g.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(rr() * w, h * (.5 + rr() * .4), 80 + rr() * 80, 14, 0, 0, 7); g.fill(); } });
    const skyP = new THREE.Mesh(new THREE.PlaneGeometry(SX * 2, SZ * 2), new THREE.MeshBasicMaterial({ map: skyT })); skyP.rotation.x = Math.PI / 2; skyP.position.set(0, H + 1.5, 0); W.add(skyP);
    const glassSideM = new THREE.MeshBasicMaterial({ color: 0x4a4f8e, transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false });
    for (const k of [-1, 1]) { const g1 = new THREE.Mesh(new THREE.PlaneGeometry(SX * 2, 1.5), glassSideM); g1.position.set(0, H + .75, k * SZ); W.add(g1); const g2 = new THREE.Mesh(new THREE.PlaneGeometry(SZ * 2, 1.5), glassSideM); g2.rotation.y = Math.PI / 2; g2.position.set(k * SX, H + .75, 0); W.add(g2); }
    const mulM = M(0xe8e6e0, { r: .6 }); for (let i = -5; i <= 5; i++) { W.add(at(box(.06, .06, SZ * 2, mulM), i, H + 1.48, 0)); for (const k of [-1, 1]) W.add(at(box(.06, 1.5, .06, mulM), i, H + .75, k * SZ)); }
    /* 레일 조명 */
    const railM = M(0x2b2b2b, { r: .5 }); const lensMs = [];
    for (const z of [-5.0, 4.9]) W.add(at(box(HW * 2 - 1.6, .05, .06, railM), 0, H - .03, z)); for (const x of [-7.5, 7.5]) W.add(at(box(.06, .05, HD * 2 - 2, railM), x, H - .03, 0));
    const fixture = (x, z, tx, ty, tz) => { const g = new THREE.Group(); g.position.set(x, H - .08, z); W.add(g); g.add(at(cyl(.03, .03, .16, railM, 8), 0, -.08, 0)); const hd = new THREE.Group(); hd.position.y = -.18; g.add(hd); const can = cyl(.075, .1, .3, railM, 14); can.rotation.x = Math.PI / 2; hd.add(can); const lm = M(0x555555, { e: 0xfff2cc, ei: 0 }); lensMs.push(lm); const lens = cyl(.085, .085, .02, lm, 14); lens.rotation.x = Math.PI / 2; lens.position.z = .16; hd.add(lens); hd.lookAt(new THREE.Vector3(tx, ty, tz).sub(g.position).add(new THREE.Vector3(0, .18, 0)).add(g.position)); return hd; };
    /* 벽 빛 웅덩이 */
    const poolT = ctex(128, 128, g => { const r = g.createRadialGradient(64, 54, 4, 64, 64, 64); r.addColorStop(0, 'rgba(255,246,225,.9)'); r.addColorStop(.6, 'rgba(255,240,210,.35)'); r.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
    const pools = []; const pool = (w, h, wall, u, y) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: poolT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); onWall(p, wall, u, y, .012); W.add(p); pools.push(p); return p; };
    /* 명화 7점 */
    const paintTex = PAINTS.map(([k, , , w, h]) => { const pw = 512, ph = Math.round(512 * h / w); return [true, false].map(E => { SEED = 77 + k.length * 13; return ctex(pw, ph, (g, W2, H2) => PAINT[k](g, W2, H2, E)); }); });
    const pics = PAINTS.map(([k, wall, u, w, h, , , fc], i) => { const y = wall === 'W' ? 2.25 : 2.4; const f = framed(c, w, h, paintTex[i][0], { col: fc, b: .08, d: .07, m: fc === 0xc9a227 ? .55 : 0, r: fc === 0xc9a227 ? .35 : .55 }); onWall(f, wall, u, y); W.add(f); pool(w + 1.6, h + 1.9, wall, u, y + .15);
      const fx = wall === 'W' ? -7.5 : u, fz = wall === 'W' ? u + 1.2 : -5.0; fixture(fx, fz, wall === 'W' ? -HW : u, y, wall === 'W' ? u : -HD);
      const card = new THREE.Mesh(new THREE.PlaneGeometry(.36, .2), new THREE.MeshStandardMaterial({ roughness: .9, map: ctex(256, 140, (g, W2, H2) => { g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, W2, H2); TXT(g, `${'①②③④⑤⑥⑦'[i]} ${PAINTS[i][5]}`, W2 / 2, 50, 34, '#263238'); TXT(g, '해님 미술관 소장', W2 / 2, 104, 24, '#78909c'); }) })); const cg = new THREE.Group(); cg.add(card); onWall(cg, wall, wall === 'W' ? u + w / 2 + .38 : u + w / 2 + .38, 1.45, .02); if (wall === 'W') cg.position.z = u - w / 2 - .38; W.add(cg);
      return f; });
    /* 앵무새 (④ 앞에 오려 붙인 그림) */
    const parT = [parrotTex(c, true), parrotTex(c, false)];
    const parG = new THREE.Group(); parG.position.set(-5.33, 2.15, -HD + .1); W.add(parG); const parM = new THREE.MeshBasicMaterial({ map: parT[0], transparent: true, alphaTest: .4 }); const parP = new THREE.Mesh(new THREE.PlaneGeometry(.72, .9), parM); parP.position.y = .43; parG.add(parP);
    const parB = bubble(c, '꽥! 여기야!', 1.5); parB.position.set(-5.2, 3.95, -6.0); W.add(parB); const parB2 = bubble(c, '꽥!', 1.0); parB2.position.set(-5.2, 3.8, -6.0); parB2.visible = false; W.add(parB2);
    const titleW = new THREE.Mesh(new THREE.PlaneGeometry(6.4, .8), new THREE.MeshStandardMaterial({ transparent: true, roughness: 1, map: ctex(1024, 128, (g, w, h) => { g.clearRect(0, 0, w, h); TXT(g, '색깔 이야기 展 · 해님 미술관', w / 2, h / 2 + 4, 64, '#5d4a3a'); }) })); titleW.position.set(-.6, 4.6, -HD + .02); W.add(titleW);
    /* 어린이 그림 잔치 (동쪽 벽) */
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(8.4, .75), new THREE.MeshStandardMaterial({ roughness: 1, map: ctex(1536, 140, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); const cs = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#3949ab', '#8e24aa']; for (let i = 0; i < 48; i++) { g.fillStyle = cs[i % 7]; g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 16, 22); g.lineTo(i * 32 + 32, 0); g.fill(); } TXT(g, '🖍️ 어린이 그림 잔치 — 1학년 때 그린 「우리 동네」', w / 2, h * .62, 64, '#4a148c'); }) }));
    onWall(banner, 'E', -.25, 3.25, .02); W.add(banner);
    const kidT = [0, 1, 3, 4].map((k, i) => { SEED = 500 + i * 31; return ctex(400, 300, (g, w, h) => kidDraw(g, w, h, i)); });
    let ki = 0; KZ.forEach((z, i) => { if (i === 2) return; const f = framed(c, 1.0, .75, kidT[ki++], { col: 0xffffff, b: .05, d: .04, r: .5 }); onWall(f, 'E', z, 1.55); W.add(f); pool(1.9, 1.7, 'E', z, 1.65);
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(.62, .22), new THREE.MeshStandardMaterial({ roughness: .9, map: ctex(280, 100, (g, w, h) => { g.fillStyle = '#fffef8'; g.fillRect(0, 0, w, h); TXT(g, `${'①②③④⑤'[i]} 「${KIDS[i][0]}」`, w / 2, 36, 28, '#263238'); TXT(g, KIDS[i][1], w / 2, 74, 24, '#607d8b'); }) })); const tg = new THREE.Group(); tg.add(tag); onWall(tg, 'E', z, 1.0, .02); W.add(tg); });
    /* ③ 회색 그림 (내 그림) */
    const myT = { gray: ctex(600, 440, (g, w, h) => myDrawing(g, w, h, 'gray')), sun: ctex(600, 440, (g, w, h) => myDrawing(g, w, h, 'sun')), color: ctex(600, 440, (g, w, h) => myDrawing(g, w, h, 'color')) };
    const grayF = framed(c, 1.5, 1.1, myT.gray, { col: 0xd4a017, b: .09, d: .08, m: .6, r: .35 }); onWall(grayF, 'E', GRAYZ, 1.32); W.add(grayF); pool(2.3, 2.0, 'E', GRAYZ, 1.45);
    const myTag = new THREE.Mesh(new THREE.PlaneGeometry(.62, .22), new THREE.MeshStandardMaterial({ roughness: .9, map: ctex(280, 100, (g, w, h) => { g.fillStyle = '#fffef8'; g.fillRect(0, 0, w, h); TXT(g, '③ 「비 온 뒤 우리 동네」', w / 2, 36, 26, '#263238'); TXT(g, '2반 ○○○', w / 2, 74, 24, '#607d8b'); g.fillStyle = 'rgba(130,130,130,.9)'; g.beginPath(); g.ellipse(w * .55, h * .62, 90, 26, -.1, 0, 7); g.fill(); g.beginPath(); g.ellipse(w * .3, h * .3, 40, 16, .2, 0, 7); g.fill(); TXT(g, '③', 30, 36, 26, '#263238'); }) }));
    const mtg = new THREE.Group(); mtg.add(myTag); onWall(mtg, 'E', GRAYZ, .58, .02); W.add(mtg);
    const swirlM = new THREE.MeshBasicMaterial({ map: ctex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.translate(128, 128); for (let i = 0; i < 160; i++) { const a = i * .25, r = i * .75; g.fillStyle = `hsla(${i * 9},80%,70%,${.5 - i / 400})`; g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, 6, 0, 7); g.fill(); } }), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const swirl = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), swirlM); onWall(swirl, 'E', GRAYZ, 1.32, .14); W.add(swirl);
    /* 꺾인 조명 (회색 그림 위) */
    const spG = new THREE.Group(); spG.position.set(8.1, H - .08, GRAYZ + .3); W.add(spG); spG.add(at(cyl(.03, .03, .9, railM, 8), 0, -.45, 0)); W.add(at(box(.06, .05, 1.6, railM), 8.1, H - .03, GRAYZ + .3));
    const spHd = new THREE.Group(); spHd.position.y = -.95; spG.add(spHd); const spCan = cyl(.1, .14, .42, railM, 16); spCan.rotation.x = Math.PI / 2; spHd.add(spCan); const spLm = M(0x555555, { e: 0xfff2cc, ei: 0 }); const spLens = cyl(.12, .12, .02, spLm, 16); spLens.rotation.x = Math.PI / 2; spLens.position.z = .22; spHd.add(spLens);
    const spFloor = new THREE.Vector3(7.5, 0, GRAYZ + 1.3), spPic = new THREE.Vector3(HW, 1.32, GRAYZ); const aimAt = v => { const wp = new THREE.Vector3(); spG.localToWorld(wp.set(0, -.95, 0)); spHd.lookAt(v.clone().sub(wp).add(spHd.getWorldPosition(new THREE.Vector3()))); };
    spHd.lookAt(new THREE.Vector3(spFloor.x, spFloor.y, spFloor.z)); const qFloor = spHd.quaternion.clone(); spHd.lookAt(spPic); const qPic = spHd.quaternion.clone(); spHd.quaternion.copy(qFloor);
    const fpool = new THREE.Mesh(new THREE.CircleGeometry(.95, 32), new THREE.MeshBasicMaterial({ map: poolT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); fpool.rotation.x = -Math.PI / 2; fpool.position.set(spFloor.x, .012, spFloor.z); W.add(fpool);
    const beamM = new THREE.MeshBasicMaterial({ map: ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,240,200,0)'); gr.addColorStop(1, 'rgba(255,240,200,.55)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const beamGeo = new THREE.ConeGeometry(.9, 1, 24, 1, true); beamGeo.translate(0, -.5, 0); beamGeo.rotateX(-Math.PI / 2); const beam = new THREE.Mesh(beamGeo, beamM); beam.visible = false; W.add(beam);
    const picGlow = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.6), new THREE.MeshBasicMaterial({ map: poolT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); onWall(picGlow, 'E', GRAYZ, 1.32, .1); W.add(picGlow);
    /* 출품 목록 판 */
    const listP = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3), new THREE.MeshStandardMaterial({ roughness: .9, map: ctex(330, 390, (g, w, h) => { g.fillStyle = '#f3e5f5'; g.fillRect(0, 0, w, h); g.fillStyle = '#fffdf8'; g.fillRect(12, 12, w - 24, h - 24); TXT(g, '어린이 그림 잔치', w / 2, 46, 30, '#6a1b9a'); TXT(g, '걸린 자리 안내', w / 2, 84, 24, '#8e24aa'); const R = [['①', '김하늘'], ['②', '이도윤'], ['③', '★ 나 ★'], ['④', '박서연'], ['⑤', '최지호']]; R.forEach(([n, s], i) => { TXT(g, `${n}  ${s}`, w / 2, 136 + i * 46, 28, i === 2 ? '#c62828' : '#37474f'); }); }) }));
    const listG = new THREE.Group(); listG.add(listP); onWall(listG, 'E', 4.85, 1.55, .02); W.add(listG);
    /* 그리기 체험 탁자 (북동) + 무지개 노래 포스터 */
    const craftG = new THREE.Group(); craftG.position.set(7.0, 0, -4.9); W.add(craftG); craftG.add(at(cyl(.85, .85, .05, M(0xffe082, { r: .5 }), 32), 0, .5, 0)); craftG.add(at(cyl(.08, .12, .48, M(0xffffff, { r: .5 }), 10), 0, .24, 0));
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + .4; craftG.add(at(cyl(.2, .2, .3, M([0xef5350, 0x42a5f5, 0x66bb6a, 0xffca28][i], { r: .5 }), 14), Math.cos(a) * 1.2, .15, Math.sin(a) * 1.2)); }
    for (let i = 0; i < 3; i++) { const bx = at(box(.36, .05, .2, M(0xeeeeee, { r: .6 })), -.4 + i * .36, .55, -.2 + (i % 2) * .3); bx.rotation.y = i * .5; craftG.add(bx); for (let k = 0; k < 6; k++) { const cr = cyl(.012, .012, .16, M(0x9e9e9e, { r: .7 }), 6); cr.rotation.z = Math.PI / 2; cr.position.set(-.1 + k * .04, .03, 0); bx.add(cr); } }
    craftG.add(at(box(.5, .005, .36, M(0xffffff, { r: .9 })), .3, .53, .3));
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.1), new THREE.MeshStandardMaterial({ roughness: .9, map: ctex(300, 330, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); TXT(g, '🎵 무지개 노래', w / 2, 36, 30, '#37474f'); for (let i = 0; i < 7; i++) { g.strokeStyle = GRAYS[i % 5]; g.lineWidth = 15; g.beginPath(); g.arc(w / 2, 250, 120 - i * 15, Math.PI, 0); g.stroke(); } TXT(g, '빨·주·노·초·파·남·보', w / 2, 290, 28, '#37474f'); TXT(g, '(바깥부터 차례로!)', w / 2, 316, 20, '#78909c'); }) }));
    const posG = new THREE.Group(); posG.add(poster); onWall(posG, 'E', -5.4, 1.7, .02); W.add(posG);
    /* 가운데: 쌓기나무 산 */
    const scG = new THREE.Group(); scG.position.set(-2.4, 0, 1.0); W.add(scG); scG.add(at(box(2.3, .3, 2.3, M(0xfafafa, { r: .6 })), 0, .15, 0));
    const CS = .6, cubeMs = [0, 1, 2, 3].map(i => M(0xffffff, { r: .65, map: ctex(128, 128, (g, w, h) => { g.fillStyle = ['#e2b47a', '#d9a86a', '#e8c18e', '#cf9e62'][i]; g.fillRect(0, 0, w, h); for (let k = 0; k < 12; k++) { g.strokeStyle = 'rgba(120,80,40,.25)'; g.lineWidth = 2; g.beginPath(); const y = rr() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 6, w * .6, y - 6, w, y + 2); g.stroke(); } g.strokeStyle = '#6d4c41'; g.lineWidth = 7; g.strokeRect(3, 3, w - 6, h - 6); }) }));
    let cn = 0; for (let l = 0; l < 3; l++) for (let i = 0; i < 3 - l; i++) for (let j = 0; j < 3 - l; j++) { const cb = box(CS, CS, CS, cubeMs[(cn++) % 4]); cb.position.set((i - 1) * (CS + .015), .3 + CS / 2 + l * CS, (j - 1) * (CS + .015)); scG.add(cb); }
    const plq = new THREE.Group(); plq.position.set(0, 0, 1.45); scG.add(plq); plq.add(at(cyl(.03, .03, .8, M(0x9e9e9e, { m: .5, r: .4 }), 8), 0, .4, 0)); const plB = new THREE.Mesh(new THREE.PlaneGeometry(.56, .36), new THREE.MeshStandardMaterial({ roughness: .9, map: ctex(280, 180, (g, w, h) => { g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, w, h); TXT(g, '「쌓기나무 산」', w / 2, 40, 30, '#263238'); TXT(g, '나무, 2024', w / 2, 82, 22, '#78909c'); TXT(g, '보이지 않는 곳에도', w / 2, 120, 22, '#5d4037'); TXT(g, '쌓기나무가 숨어 있어요', w / 2, 150, 22, '#5d4037'); }) })); plB.position.set(0, .86, .02); plB.rotation.x = -.5; plq.add(plB);
    /* 유리 진열장 + 마법 붓 */
    const caseG = new THREE.Group(); caseG.position.set(2.4, 0, .6); W.add(caseG); caseG.add(at(box(.72, 1.0, .72, M(0xffffff, { r: .45 })), 0, .5, 0));
    const kp = new THREE.Mesh(new THREE.PlaneGeometry(.46, .5), new THREE.MeshStandardMaterial({ roughness: .8, map: ctex(230, 250, (g, w, h) => { g.fillStyle = '#fafafa'; g.fillRect(0, 0, w, h); TXT(g, '마법 붓', w / 2, 30, 30, '#6d4c41'); TXT(g, '그림 속으로 들어가는 붓', w / 2, 62, 17, '#8d6e63'); g.fillStyle = '#263238'; rrect(g, 30, 84, w - 60, 150, 12); g.fill(); g.fillStyle = '#9ccc65'; g.fillRect(44, 96, w - 88, 26); for (let i = 0; i < 9; i++) { g.fillStyle = '#eceff1'; rrect(g, 46 + (i % 3) * 48, 132 + Math.floor(i / 3) * 32, 40, 26, 5); g.fill(); TXT(g, String(i + 1), 66 + (i % 3) * 48, 146 + Math.floor(i / 3) * 32, 18, '#263238'); } }) })); kp.position.set(0, .62, .362); caseG.add(kp);
    const glassM = new THREE.MeshStandardMaterial({ color: 0xdff3ff, roughness: .05, transparent: true, opacity: .22, depthWrite: false }); const lid = new THREE.Group(); lid.position.y = 1.0; caseG.add(lid); lid.add(at(box(.64, .52, .64, glassM), 0, .26, 0)); const edgeM = M(0xb0bec5, { r: .3, m: .6 }); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) lid.add(at(box(.025, .52, .025, edgeM), x * .32, .26, z * .32)); lid.add(at(box(.66, .025, .66, edgeM), 0, .52, 0));
    caseG.add(at(box(.4, .08, .3, M(0xb71c1c, { r: .9 })), 0, 1.04, 0)); const brushG = new THREE.Group(); brushG.position.set(0, 1.14, 0); brushG.rotation.z = Math.PI / 2; brushG.rotation.y = .4; caseG.add(brushG); brushG.add(at(cyl(.018, .024, .36, M(0xffca28, { r: .3, m: .7, e: 0x553300, ei: .4 }), 10), 0, 0, 0)); brushG.add(at(cyl(.026, .026, .06, M(0xcfd8dc, { r: .3, m: .8 }), 10), 0, .2, 0)); brushG.add(at(new THREE.Mesh(new THREE.ConeGeometry(.03, .1, 10), M(0x8e24aa, { r: .6, e: 0x4a148c, ei: .5 })), 0, .27, 0));
    const caseGlow = sprite(c, glowTex(c, '255,220,120'), .9, .5); caseGlow.position.set(0, 1.18, 0); caseG.add(caseGlow);
    /* 도형 모빌 */
    const mob = new THREE.Group(); mob.position.set(.4, 5.9, -.2); W.add(mob); mob.add(at(cyl(.008, .008, 1.1, M(0x333333), 6), 0, .55 + .6, 0)); const barM = M(0x333333, { r: .4 }); const bar = cyl(.015, .015, 3.6, barM, 8); bar.rotation.z = Math.PI / 2; mob.add(bar);
    const mobS = [[3, 0xe53935], [32, 0xfdd835], [4, 0x1e88e5], [5, 0x43a047], [6, 0x8e24aa]].map(([n, cc], i) => { const h2 = new THREE.Group(); h2.position.set(-1.6 + i * .8, 0, 0); mob.add(h2); h2.add(at(cyl(.005, .005, .6 + (i % 2) * .4, M(0x333333), 4), 0, -(.3 + (i % 2) * .2), 0)); const s = cyl(.32, .32, .05, M(cc, { r: .45 }), n); s.rotation.x = Math.PI / 2; if (n === 4) s.rotation.y = Math.PI / 4; s.position.y = -(.95 + (i % 2) * .4); h2.add(s); return h2; });
    /* 의자·줄 기둥 */
    const benchM = M(0x263238, { r: .45 }), legM = M(0xb0bec5, { r: .3, m: .6 });
    for (const [x, z, ry] of [[-.6, -3.7, 0], [4.8, 3.5, Math.PI / 2]]) { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; W.add(b); b.add(at(box(2.0, .14, .55, benchM), 0, .45, 0)); for (const k of [-1, 1]) b.add(at(box(.06, .38, .5, legM), k * .85, .19, 0)); if (ry) { col(x, z - .5, .45); col(x, z + .5, .45); } else { col(x - .5, z, .45); col(x + .5, z, .45); } }
    const ropeM = M(0x8e1b1b, { r: .7 }); const posts = [-2.3, -.6, 1.1].map(x => { const pg = new THREE.Group(); pg.position.set(x, 0, -5.45); W.add(pg); pg.add(at(cyl(.15, .17, .04, legM, 16), 0, .02, 0)); pg.add(at(cyl(.025, .025, .9, legM, 8), 0, .45, 0)); pg.add(at(sph(.045, legM, 10), 0, .92, 0)); col(x, -5.45, .25); return pg; });
    for (let i = 0; i < 2; i++) { const x0 = [-2.3, -.6][i], x1 = [-.6, 1.1][i]; const cv = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x0, .85, -5.45), new THREE.Vector3((x0 + x1) / 2, .58, -5.45), new THREE.Vector3(x1, .85, -5.45)); W.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 16, .022, 6, false), ropeM)); }
    /* 경비 데스크 (남서) + 벽시계 + 조명 조절판 */
    const deskG = new THREE.Group(); deskG.position.set(-7.3, 0, 4.35); W.add(deskG); deskG.add(at(box(2.8, 1.0, .7, M(0x8d6e63, { r: .6, map: plankTex(c, [2, 1], [150, 110, 80], { n: 6, vert: true, noJoint: true }) })), 0, .5, 0)); deskG.add(at(box(2.9, .05, .78, M(0xf5f5f5, { r: .35 })), 0, 1.02, 0)); deskG.add(at(box(.7, .25, .4, M(0xeeeeee, { r: .5 })), .9, 1.17, -.1));
    const monT = ctex(320, 200, (g, w, h) => { g.fillStyle = '#0f1a14'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { const x = (i % 2) * w / 2, y = Math.floor(i / 2) * h / 2; g.strokeStyle = '#2e4d3a'; g.lineWidth = 3; g.strokeRect(x + 3, y + 3, w / 2 - 6, h / 2 - 6); g.fillStyle = '#1d2e24'; g.fillRect(x + 6, y + 6, w / 2 - 12, h / 2 - 12); } g.strokeStyle = '#9e9e9e'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.arc(w * .75, h * .95, 26, Math.PI, 0); g.stroke(); g.fillStyle = '#7cff9a'; g.font = '14px monospace'; g.fillText('CAM 3 18:03', w / 2 + 10, h / 2 + 20); g.fillText('REC ●', 10, 20); });
    const monG = new THREE.Group(); monG.position.set(.6, 1.04, -.05); deskG.add(monG); monG.add(at(box(.62, .42, .05, M(0x212121, { r: .4 })), 0, .32, 0)); const scr = new THREE.Mesh(new THREE.PlaneGeometry(.56, .36), new THREE.MeshBasicMaterial({ map: monT })); scr.position.set(0, .32, -.03); scr.rotation.y = Math.PI; monG.add(scr); monG.add(at(box(.06, .12, .06, M(0x212121)), 0, .06, 0));
    deskG.add(at(box(.12, .22, .06, M(0x37474f, { r: .5 })), -.6, 1.15, -.1)); deskG.add(at(cyl(.008, .008, .2, M(0x212121), 4), -.56, 1.34, -.1));
    const chair = new THREE.Group(); chair.position.set(-.4, 0, -.85); chair.rotation.y = Math.PI; deskG.add(chair); chair.add(at(box(.5, .08, .5, M(0x37474f)), 0, .48, 0)); chair.add(at(box(.5, .55, .07, M(0x37474f)), 0, .78, .24)); chair.add(at(cyl(.03, .03, .45, legM, 6), 0, .23, 0));
    col(-8.2, 4.35, .55); col(-7.3, 4.35, .55); col(-6.4, 4.35, .55);
    const keyB = new THREE.Mesh(new THREE.PlaneGeometry(.7, .5), new THREE.MeshStandardMaterial({ roughness: .9, map: ctex(280, 200, (g, w, h) => { g.fillStyle = '#d7ccc8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { g.fillStyle = '#795548'; g.beginPath(); g.arc(40 + i * 50, 60, 6, 0, 7); g.fill(); } TXT(g, '열쇠는 경비 아저씨가', w / 2, 120, 22, '#3e2723'); TXT(g, '가지고 퇴근해요', w / 2, 152, 22, '#3e2723'); }) })); const kbG = new THREE.Group(); kbG.add(keyB); onWall(kbG, 'S', -7.6, 1.7, .02); W.add(kbG);
    const clockG = new THREE.Group(); onWall(clockG, 'W', 3.1, 3.45, .05); W.add(clockG); const clk = cyl(.46, .46, .06, M(0x37474f, { r: .4 }), 40); clk.rotation.x = Math.PI / 2; clockG.add(clk);
    const clkFace = new THREE.Mesh(new THREE.CircleGeometry(.42, 40), new THREE.MeshBasicMaterial({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = '#37474f'; for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; g.lineWidth = i % 5 ? 2 : 5; g.beginPath(); g.moveTo(128 + Math.sin(a) * (i % 5 ? 112 : 104), 128 - Math.cos(a) * (i % 5 ? 112 : 104)); g.lineTo(128 + Math.sin(a) * 122, 128 - Math.cos(a) * 122); g.stroke(); } for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; TXT(g, String(i), 128 + Math.sin(a) * 86, 128 - Math.cos(a) * 86, 30, '#263238'); } }) })); clkFace.position.z = .035; clockG.add(clkFace);
    const hand = (len, wd, cc, ang, z) => { const p = new THREE.Group(); p.position.z = z; p.rotation.z = -ang; clockG.add(p); p.add(at(box(wd, len, .01, M(cc, { r: .5 })), 0, len / 2 - .04, 0)); return p; }; hand(.24, .05, 0x263238, (6 + 25 / 60) / 12 * Math.PI * 2, .045); hand(.36, .03, 0xc62828, 25 / 60 * Math.PI * 2, .055); clockG.add(at(cyl(.03, .03, .03, M(0x263238), 10), 0, 0, .06)).children.slice(-1)[0].rotation.x = Math.PI / 2;
    const panelG = new THREE.Group(); onWall(panelG, 'W', 3.1, 1.42, .04); W.add(panelG); panelG.add(at(box(.52, .7, .06, M(0xeceff1, { r: .4 })), 0, 0, 0));
    const panT = [false, true].map(on => ctex(208, 280, (g, w, h) => { g.fillStyle = '#eceff1'; g.fillRect(0, 0, w, h); TXT(g, '조명 조절판', w / 2, 26, 24, '#37474f'); g.fillStyle = '#102027'; rrect(g, 20, 46, w - 40, 60, 8); g.fill(); g.fillStyle = on ? '#9ccc65' : '#ff7043'; g.font = '22px monospace'; g.textAlign = 'center'; g.fillText(on ? '전등 켬' : '18:00 소등', w / 2, 84); for (let i = 0; i < 6; i++) { g.fillStyle = on ? '#ffd54f' : '#78909c'; rrect(g, 26 + (i % 3) * 56, 124 + Math.floor(i / 3) * 56, 44, 44, 8); g.fill(); } TXT(g, '지금 시각을 맞추세요', w / 2, 252, 19, '#546e7a'); }));
    const panP = new THREE.Mesh(new THREE.PlaneGeometry(.48, .65), new THREE.MeshBasicMaterial({ map: panT[0] })); panP.position.z = .032; panelG.add(panP);
    /* 작품 안내판 (입구 쪽, 북쪽을 봐요) */
    const guideG = new THREE.Group(); guideG.position.set(-3.2, 0, 5.3); guideG.rotation.y = Math.PI; W.add(guideG); guideG.add(at(cyl(.04, .05, 1.0, legM, 10), 0, .5, 0)); guideG.add(at(cyl(.25, .28, .04, legM, 16), 0, .02, 0));
    const gdT = ctex(400, 300, (g, w, h) => { g.fillStyle = '#263238'; g.fillRect(0, 0, w, h); TXT(g, '오늘의 전시: 색깔 이야기', w / 2, 30, 26, '#ffecb3'); PAINTS.forEach((p, i) => { const y = 62 + i * 33; g.fillStyle = PCOL[i]; rrect(g, 24, y - 12, 38, 24, 5); g.fill(); g.fillStyle = '#ffffff'; g.font = '20px Jua, sans-serif'; g.textAlign = 'left'; g.fillText(`${'①②③④⑤⑥⑦'[i]} ${p[5]}`, 76, y + 7); }); });
    const gdB = new THREE.Mesh(new THREE.PlaneGeometry(.8, .6), new THREE.MeshStandardMaterial({ map: gdT, roughness: .6 })); gdB.position.set(0, 1.12, -.08); gdB.rotation.x = -.55; gdB.rotation.y = Math.PI; guideG.add(gdB); guideG.add(at(box(.84, .64, .03, M(0x37474f)), 0, 1.11, -.06)).children.slice(-1)[0].rotation.x = .55; col(-3.2, 5.3, .4);
    /* 정문 (유리문) + 바깥 광장 */
    const outT = ctex(1024, 560, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h * .6); gr.addColorStop(0, '#2c2f6b'); gr.addColorStop(1, '#a0729a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(rr() * w, rr() * h * .4, 2, 2); } g.fillStyle = '#1d2238'; for (let i = 0; i < 8; i++) { const x = i * 140 + rr() * 40; g.beginPath(); g.arc(x, h * .58, 60 + rr() * 30, Math.PI, 0); g.fill(); } const pv = g.createLinearGradient(0, h * .6, 0, h); pv.addColorStop(0, '#3a3f5c'); pv.addColorStop(1, '#22263a'); g.fillStyle = pv; g.fillRect(0, h * .6, w, h * .4); for (const x of [150, 500, 860]) { g.fillStyle = '#111'; g.fillRect(x - 4, h * .3, 8, h * .35); const lg = g.createRadialGradient(x, h * .3, 2, x, h * .3, 60); lg.addColorStop(0, 'rgba(255,220,150,1)'); lg.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = lg; g.fillRect(x - 60, h * .3 - 60, 120, 120); g.fillStyle = 'rgba(255,220,150,.35)'; g.fillRect(x - 10, h * .66, 20, h * .3); } g.strokeStyle = 'rgba(200,210,255,.18)'; for (let i = 0; i < 30; i++) { g.lineWidth = 1 + rr() * 2; g.beginPath(); const y = h * (.65 + rr() * .33); g.moveTo(rr() * w, y); g.lineTo(rr() * w, y); g.stroke(); } });
    const outP = new THREE.Mesh(new THREE.PlaneGeometry(9, 5), new THREE.MeshBasicMaterial({ map: outT })); outP.position.set(0, 2.2, HD + 1.4); outP.rotation.y = Math.PI; W.add(outP);
    const dfM = M(0x37474f, { r: .4, m: .4 }); const dGlass = new THREE.MeshStandardMaterial({ color: 0xcfe8ff, roughness: .05, transparent: true, opacity: .18, depthWrite: false });
    for (const k of [-1, 1]) { const dg = new THREE.Group(); dg.position.set(k * DW / 2, 0, HD); W.add(dg); dg.add(at(box(DW - .04, DH - .04, .03, dGlass), 0, DH / 2, 0)); dg.add(at(box(DW, .08, .08, dfM), 0, DH - .04, 0)); dg.add(at(box(DW, .08, .08, dfM), 0, .04, 0)); dg.add(at(box(.08, DH, .08, dfM), -k * (DW / 2 - .04), DH / 2, 0)); dg.add(at(box(.08, DH, .08, dfM), k * (DW / 2 - .04), DH / 2, 0)); dg.add(at(box(.04, .8, .06, M(0xcfd8dc, { m: .8, r: .3 })), -k * (DW / 2 - .25), 1.1, -.08)); }
    W.add(at(box(DW * 2 + .2, .12, .12, dfM), 0, DH + .06, HD));
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(.5, .3), new THREE.MeshStandardMaterial({ roughness: .8, map: ctex(200, 120, (g, w, h) => { g.fillStyle = '#c62828'; rrect(g, 4, 4, w - 8, h - 8, 14); g.fill(); TXT(g, '닫힘', w / 2, 48, 44, '#fff'); TXT(g, 'CLOSED 18:00', w / 2, 92, 20, '#ffcdd2'); }) })); sign.position.set(.9, 1.6, HD - .06); sign.rotation.y = Math.PI; W.add(sign);
    const exitS = new THREE.Mesh(new THREE.BoxGeometry(.9, .32, .08), new THREE.MeshBasicMaterial({ map: ctex(270, 96, (g, w, h) => { g.fillStyle = '#00a651'; g.fillRect(0, 0, w, h); TXT(g, '🏃 비상구', w / 2, h / 2 + 2, 44, '#fff'); }) })); exitS.position.set(0, 3.62, HD - .06); exitS.rotation.y = Math.PI; W.add(exitS);
    W.add(at(box(2.6, .01, 1.2, M(0x37474f, { r: .95 })), 0, .005, HD - .9));
    /* 우산꽂이 (헛다리) */
    const umG = new THREE.Group(); umG.position.set(2.6, 0, 6.0); W.add(umG); umG.add(at(cyl(.17, .15, .55, M(0xb0bec5, { m: .7, r: .3 }), 18), 0, .275, 0)); const um = new THREE.Group(); um.position.set(.02, .3, 0); um.rotation.z = -.12; umG.add(um); um.add(at(new THREE.Mesh(new THREE.ConeGeometry(.09, .75, 12), M(0xffd600, { r: .5 })), 0, .5, 0)); um.add(at(cyl(.012, .012, .4, M(0x5d4037), 6), 0, 1.0, 0)); const hk = new THREE.Mesh(new THREE.TorusGeometry(.05, .014, 6, 12, Math.PI), M(0x5d4037)); hk.position.set(.05, 1.2, 0); um.add(hk); col(2.6, 6.0, .3);
    /* 회색 발자국 (자벌레처럼 꾹·꾹) */
    const FP = [[8.2, GRAYZ], [6.4, 1.6], [3.4, 2.4], [-.4, 3.1], [-4.4, 3.0], [-7.7, 1.6], [-7.8, -1.7], [-7.8, -4.4], [-5.2, -5.3], [-2.9, -4.6], [-.6, -4.7], [1.8, -4.6], [3.6, -5.3], [7.0, -5.3], [7.9, -2.8], [8.3, -.9]];
    const ftT = ctex(2048, 1480, (g, w, h) => { g.clearRect(0, 0, w, h); const X = x => (x + HW) / (HW * 2) * w, Z = z => (z + HD) / (HD * 2) * h; let acc = 0; for (let i = 0; i < FP.length - 1; i++) { const [x0, z0] = FP[i], [x1, z1] = FP[i + 1]; const L = Math.hypot(x1 - x0, z1 - z0); for (let d = 0; d < L; d += .14) { acc += .14; if (acc % .9 > .3) continue; const t = d / L, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; const a = Math.atan2(Z(z1) - Z(z0), X(x1) - X(x0)); g.save(); g.translate(X(x), Z(z)); g.rotate(a); g.fillStyle = 'rgba(110,108,104,.55)'; g.beginPath(); g.ellipse(0, 0, 13, 9, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(140,138,134,.35)'; g.beginPath(); g.ellipse(-6, 2, 7, 5, 0, 0, 7); g.fill(); g.restore(); } } });
    const ft = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), new THREE.MeshStandardMaterial({ map: ftT, transparent: true, roughness: .8, depthWrite: false })); ft.rotation.x = -Math.PI / 2; ft.position.y = .006; W.add(ft);
    /* 그림 밑 회색 침 자국 (액자 아래로 흐른 물감) */
    PAINTS.forEach(([k, wall, u, w, h], i) => { const d = new THREE.Mesh(new THREE.PlaneGeometry(.18, .5), new THREE.MeshBasicMaterial({ transparent: true, map: ctex(32, 128, (g, W2, H2) => { g.clearRect(0, 0, W2, H2); g.fillStyle = 'rgba(120,120,120,.7)'; g.fillRect(10, 0, 12, H2 * .8); g.beginPath(); g.arc(16, H2 * .8, 8, 0, 7); g.fill(); }), depthWrite: false })); const y = (wall === 'W' ? 2.25 : 2.4) - h / 2 - .3; onWall(d, wall, u + (i % 2 ? .3 : -.25) * w, y, .015); W.add(d); });
    /* 물체 등록 */
    const objP = (x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); W.add(g); return g; };
    obj('parrot', pics[3], [-5.2, -4.5], '앵무새 그림', 2.4);
    { const pg = objP(-8.6, 3.1); pg.add(panelG.clone()); pg.children[0].visible = false; obj('panel', pg, [-7.9, 3.1], '조명 조절판', 1.8); }
    { const g = objP(-6.7, 4.25); hit(c, g, .75, .55, .35, 0, 1.36, .05); obj('cctv', g, [-6.7, 3.1], 'CCTV 화면', 1.7); }
    obj('guide', guideG, [-3.2, 4.1], '작품 안내판', 1.8);
    obj('sculpt', scG, [-2.4, 3.0], '쌓기나무 산', 2.0);
    obj('case', caseG, [2.4, 1.75], '유리 진열장', 1.6);
    { const g = objP(8.7, 4.85); hit(c, g, .25, 1.5, 1.3, .2, 1.55, 0); obj('kidsboard', g, [7.6, 4.85], '그림 잔치 안내판', 1.8); }
    { const g = objP(8.7, GRAYZ); hit(c, g, .25, 1.6, 2.0, .2, 1.32, 0); obj('gray', g, [7.5, GRAYZ], '③ 회색 그림', 1.8); }
    { const g = objP(8.1, GRAYZ + .9); hit(c, g, 1.0, 1.0, 1.0, 0, 5.9, -.6); obj('spot', g, [7.1, 1.75], '꺾인 조명', 1.9); }
    { const g = objP(0, 6.3); hit(c, g, 3.6, 3.2, .3, 0, 1.6, .2); obj('door', g, [0, 5.2], '미술관 정문', 2.0); }
    obj('umbrella', umG, [2.6, 5.0], '우산꽂이', 1.6);
    obj('craft', craftG, [6.3, -3.6], '그리기 체험 탁자', 2.0);
    col(-2.4, 1.0, 1.45); col(2.4, .6, .55); col(7.0, -4.9, 1.05);
    return { P, W, camR: camera, fade, hemi, amb, dusk, emg, lamps, lensMs, pools, pics, paintTex, parT, parM, parG, parB, parB2, myT, grayF, swirl, swirlM, spHd, qFloor, qPic, spLm, fpool, beam, beamM, picGlow, lid, brushG, caseGlow, mob, mobS, panP, panT };
  },
  objects: {
    parrot(a) { if (busy1(a)) return;
      if (!a.flag('parrot')) { a.setFlag('parrot'); a.look('🦜 앵무새 그림 초롱이', `<div class="paper" style="line-height:1.85">“꽥! 나는 그림 속 앵무새 <b>초롱이</b>야. 큰일 났어!<br>6시에 불이 꺼지자 저 구석 <b>③번 회색 그림</b>에서 커다란 <b>회색 괴물</b>이 꿈틀꿈틀 기어 나왔어. 그러더니 그림마다 <b>색깔을 하나씩</b> 날름날름 먹어 버렸어. 내 초록 깃털 색도! 꽥!<br>다 먹고 나서는 다시 회색 그림 속으로 쏙 들어갔어.<br>그림 속으로 따라가려면 <b>유리 진열장</b>의 <b>마법 붓</b>으로 액자를 톡톡 두드려야 해. 아참, 깜깜하지? 경비 데스크 옆 <b>조명 조절판</b>으로 불부터 켜! 꽥!”</div>`, 'parrot'); return; }
      const t = !a.flag('lights') ? '꽥! 깜깜해! 조명 조절판! 바로 위에 벽시계! 꽥!' : !a.flag('case') ? '꽥! 마법 붓! 진열장! 쌓기나무 산을 세어 봐! 숨은 것도! 꽥!' : !a.flag('in1') ? '꽥! 마법 붓을 골라서 회색 그림 액자를 톡톡! 꽥!' : !a.flag('rainbow') ? '꽥! 그림 속 친구를 도와줘! 내 초록 깃털도 돌려받고 싶어! 꽥!' : '꽥! 내 초록 깃털이 돌아왔어! 고마워! 꽥꽥!';
      a.toast(`🦜 ${t}`, 2800); },
    panel(a, sel) { if (busy1(a)) return; if (sel) { a.wrongItem(); return; } if (a.flag('lights')) { a.toast('전시실 불이 환하게 켜져 있어요.', 1600); return; }
      a.lock({ type: 'dial', title: '조명 조절판', intro: `<p>“오후 6시가 되어 불이 저절로 꺼졌어요. 다시 켜려면 <b>지금 시각</b>을 맞추세요.”</p><p>조절판 바로 위 <b>벽시계</b>를 봐요!</p>${CLOCK_SVG}`,
        wheels: [Array.from({ length: 12 }, (_, i) => `${i + 1}시`), Array.from({ length: 12 }, (_, i) => `${String(i * 5).padStart(2, '0')}분`)], answer: ['6시', '25분'],
        ok: '딸깍! 전시실 불이 하나둘 켜져요.', no: '불이 안 켜져요. 짧은바늘은 시, 긴바늘은 분! 긴바늘이 1을 가리키면 5분, 2를 가리키면 10분이에요.',
        onSolve: () => { a.setFlag('lights'); a.done('panel'); const r = a.refsOf(0); if (r) r.lt = 0; } }); },
    cctv(a, sel) { if (busy1(a)) return; if (sel) { a.wrongItem(); return; } a.setFlag('cctv'); a.done('cctv'); a.look('📹 경비 데스크 CCTV', `${cctvSVG()}<p>18시 3분 화면이에요. ③번 회색 그림에서 길쭉한 <b>회색 괴물</b>이 나와요. 몸을 <b>둥글게 구부렸다(⌒) 폈다(―)</b> 하며 자벌레처럼 기어가요.</p><p>①번 빨간 사과 그림부터 차례로 색을 날름! 마지막에는 회색 그림 위 <b>조명</b>에 머리를 쿵 박고, 다시 그림 속으로 쏙 들어갔어요.</p>`, 'cctv'); },
    guide(a, sel) { if (busy1(a)) return; if (sel) { a.wrongItem(); return; } a.setFlag('guide'); a.done('guide'); a.look('🖼️ 작품 안내판', `<p>오늘의 전시 「색깔 이야기」 그림 일곱 점이에요. 그런데 그림마다 <b>한 가지 색</b>이 회색으로 변했어요!</p>${guideSVG()}<p class="small">빨강 → 주황 → 노랑 → 초록 → 파랑 → 남색 → 보라… 어디서 본 차례 같지 않나요?</p>`, 'guide'); },
    sculpt(a, sel) { if (busy1(a)) return; if (sel) { a.wrongItem(); return; } a.setFlag('sculpt'); a.done('sculpt'); a.look('🧱 「쌓기나무 산」', `${cubeSVG()}<p>나무 쌓기나무로 산처럼 쌓은 작품이에요. 이름표에 쓰여 있어요: <b>“보이지 않는 곳에도 쌓기나무가 숨어 있어요.”</b></p><p class="small">한 바퀴 돌며 살펴봐요. 층마다 몇 개씩일까요?</p>`, 'sculpt'); },
    case(a, sel) { if (busy1(a)) return; if (a.flag('case')) { a.toast('진열장이 텅 비었어요.', 1400); return; } if (sel) { a.wrongItem(); return; }
      if (!a.flag('lights')) { a.toast('깜깜해서 진열장 번호판이 잘 안 보여요. 먼저 불을 켜요.', 2400); return; }
      a.lock({ type: 'number', title: '유리 진열장', intro: `<p>진열장 안에 금빛 <b>마법 붓</b>이 반짝여요. 받침대에 쪽지가 붙어 있어요.</p><div class="paper">“그림 속으로 들어가는 마법 붓. 비밀번호는 전시실 한가운데 작품 <b>‘쌓기나무 산’</b>을 만든 <b>쌓기나무의 개수</b>예요. 보이지 않는 곳에 숨은 것까지 꼭 세어요!”</div>`, placeholder: '쌓기나무 개수', max: 2, answer: '14',
        wrong: v => { v = String(v).replace(/\D/g, ''); return v === '9' ? '위에서 보이는 칸만 셌어요. 2층·3층 아래에 숨은 쌓기나무도 세어요!' : v === '13' ? '거의 다 왔어요! 꼭대기 1개를 빠뜨리지 않았나요?' : v === '6' ? '앞에서 보이는 것만 셌어요. 층마다 세어 더해 봐요.' : (v === '10' || v === '12') ? '1층은 3개씩 3줄, 2층은 2개씩 2줄이에요.' : null; },
        ok: '딸깍! 진열장 뚜껑이 스르르 올라가요.', onSolve: () => { a.setFlag('case'); const r = a.refsOf(0); if (r) r.cs = 0; a.give('brush', '그림 액자를 톡톡 두드리면 그림 속으로 들어갈 수 있는 금빛 붓이래요.'); } }); },
    kidsboard(a, sel) { if (busy1(a)) return; if (sel) { a.wrongItem(); return; } a.setFlag('kidsboard'); a.done('kidsboard'); a.look('🖍️ 어린이 그림 잔치 안내판', `${kidsSVG()}<p>1학년 때 그린 「우리 동네」 그림들이 번호 자리마다 걸려 있어요. 내 그림은 <b>③번 자리</b>래요. 그런데 ③번 자리에는… 색이 하나도 없는 <b>회색 그림</b>만 걸려 있어요.</p>`, 'kids'); },
    gray(a, sel) { if (busy1(a)) return; const r = a.refsOf(0);
      if (a.flag('in1')) { if (sel) { a.wrongItem(); return; } if (r) { r.en = 0; r.enQ = 1; } return; }
      if (sel === 'brush') { a.take('brush'); a.setFlag('in1'); if (r) { r.en = 0; r.enQ = 0; } a.toast('마법 붓으로 액자를 톡, 톡, 톡! 그림이 빙글빙글 돌기 시작해요!', 2600); return; }
      if (sel) { a.wrongItem(); return; }
      a.setFlag('graySeen'); a.look('🖼️ ③번 회색 그림', `${grayLookSVG()}<p>다른 그림들은 알록달록한데, 이 그림만 <b>연필 선</b>뿐이고 색이 하나도 없어요. 이름표는 회색 물감에 얼룩져 이름이 안 보여요. 그림 아래 연필 글씨: <b>「비 온 뒤 우리 동네」</b></p><p>회색 발자국이 그림 속으로 쏙 이어지고, 그림 속에서 <b>“우르릉… 흑흑…”</b> 소리가 나요!</p>`, 'gray'); },
    spot(a, sel) { if (busy1(a)) return; const r = a.refsOf(0);
      if (a.flag('spot')) { a.toast('조명이 ③번 그림을 환하게 비추고 있어요.', 1600); return; }
      if (sel === 'realnet') { if (!a.flag('lights')) { a.toast('불이 꺼져 있어서 조명을 돌려도 소용없어요. 먼저 조명 조절판으로 불을 켜요.', 2800); return; }
        a.take('realnet'); a.setFlag('spot'); if (r) r.sp = 0; a.toast('잠자리채를 쭉 뻗어 꺾인 조명을 살살 밀었어요. 빛이 ③번 그림을 환하게 비춰요! 그림 속 <b>해님</b>이 반짝!', 3400); return; }
      if (sel) { a.wrongItem(); return; }
      a.done('spot'); a.toast(a.flag('lights') ? '조명이 툭 꺾여서 바닥만 비춰요. 너무 높아서 손이 안 닿아요. 긴 막대 같은 게 있으면 돌릴 수 있을 텐데…' : '③번 그림 위 조명이 툭 꺾여 바닥을 향하고 있어요. (지금은 꺼져 있어요.)', 3000); },
    door(a, sel) { if (busy1(a)) return; if (sel) { a.wrongItem(); return; } a.done('door'); a.toast('유리문이 꽁꽁 잠겼어요. 열쇠는 경비 아저씨가 가지고 퇴근하셨대요. 밖은 비가 그쳐서 바닥이 반짝반짝해요.', 3000); },
    umbrella(a) { if (busy1(a)) return; a.toast('누가 두고 간 노란 우산이에요. 비는 그쳤으니 지금은 필요 없겠어요.', 2400); },
    craft(a, sel) { if (busy1(a)) return; if (sel) { a.wrongItem(); return; } a.setFlag('craft'); a.done('craft'); a.look('🖍️ 그리기 체험 탁자', `<p>크레파스가 <b>몽땅 회색</b>이 됐어요! 괴물이 크레파스 색까지 날름 먹었나 봐요.</p><p>벽에 붙은 <b>무지개 노래</b> 그림도 색이 사라지고 글씨만 남았어요.</p><div class="paper" style="text-align:center;font-size:1.15em">🎵 빨 · 주 · 노 · 초 · 파 · 남 · 보 🎵<br><span class="small">(바깥 띠부터 차례로!)</span></div>`, 'craft'); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.W) return; const S = a.S;
    /* 반짝이: 진짜 잠자리채가 생기면 조명이 다시 반짝, 회색 그림은 처음과 해님이 뜬 뒤에만 반짝 */
    { const want = (id, w) => { if (!a.flag('walk') && a.flag('done:' + id) === w) a.setFlag('done:' + id, !w); }; if (a.has('realnet') && !a.flag('spot')) want('spot', true); want('gray', !a.flag('in1') || (a.flag('spot') && !a.flag('rainbow'))); }
    /* 불 켜기 */
    const lit = a.flag('lights'); let L = lit ? 1 : 0; if (lit) { if (r.lt === undefined) r.lt = 40; r.lt += dt; }
    r.lamps.forEach((l, i) => { const on = lit ? sm(r.lt, .15 + i * .16, .3 + i * .16) * (r.lt < 1.6 && Math.sin(tt * 60 + i) > .6 ? .4 : 1) : 0; l.intensity = 7.2 * on; });
    const LL = lit ? sm(r.lt, 0, 1.4) : 0; r.hemi.intensity = .55 + .5 * LL; r.hemi.color.setRGB(.62 + .38 * LL, .7 + .3 * LL, 1); r.amb.intensity = .22 + .26 * LL; r.dusk.intensity = 4 * (1 - .6 * LL); r.emg.forEach(e => e.intensity = 2.4 * (1 - LL));
    r.lensMs.forEach((m, i) => m.emissiveIntensity = lit ? 1.6 * sm(r.lt, .1 + i * .05, .3 + i * .05) : 0); r.pools.forEach((p, i) => p.material.opacity = .5 * (lit ? sm(r.lt, .2 + (i % 7) * .15, .5 + (i % 7) * .15) : 0)); r.panP.material.map = r.panT[lit ? 1 : 0];
    /* 앵무새 */
    r.parG.rotation.z = .06 * Math.sin(tt * 2.2) + (a.flag('parrot') ? 0 : .1 * Math.max(0, Math.sin(tt * 5))); r.parB.visible = !a.flag('parrot') && Math.sin(tt * 1.3) > -.3; r.parB2.visible = a.flag('parrot') && Math.sin(tt * .9) > .85;
    /* 모빌 */
    r.mob.rotation.y = tt * .12; r.mobS.forEach((m, i) => m.rotation.y = Math.sin(tt * .6 + i) * .8);
    /* 진열장 */
    if (a.flag('case')) { if (r.cs === undefined) r.cs = 40; r.cs += dt; const u = sm(r.cs, 0, .7); r.lid.position.y = 1.0 + .38 * u; r.lid.rotation.z = .25 * u; r.brushG.position.y = 1.14 + .5 * sm(r.cs, .3, .9); r.brushG.visible = r.cs < .95; r.caseGlow.visible = r.cs < .95; r.brushG.rotation.y = .4 + r.cs * 4; }
    else r.caseGlow.material.opacity = .4 + .2 * Math.sin(tt * 3);
    /* 꺾인 조명 → 그림 비추기 */
    const spot = a.flag('spot'); if (spot) { if (r.sp === undefined) r.sp = 40; r.sp += dt; }
    const su = spot ? sm(r.sp, .1, 1.3) : 0; r.spHd.quaternion.copy(r.qFloor).slerp(r.qPic, su);
    r.spLm.emissiveIntensity = lit ? 2.2 : 0; r.fpool.material.opacity = lit ? .55 * (1 - su) : 0; r.picGlow.material.opacity = lit ? .2 * su : 0;
    if (lit && su > .05) { const hp = r._hp || (r._hp = new a.THREE.Vector3()); r.spHd.getWorldPosition(hp); const tg = { x: PB.hw - .05, y: 1.32, z: GRAYZ }; const dx = tg.x - hp.x, dy = tg.y - hp.y, dz = tg.z - hp.z, len = Math.hypot(dx, dy, dz); r.beam.visible = true; r.beam.position.copy(hp); r.beam.scale.set(1, 1, len); r.beam.lookAt(tg.x, tg.y, tg.z); r.beamM.opacity = .28 * su; } else r.beam.visible = false;
    const myMap = a.flag('rainbow') ? r.myT.color : spot && su > .6 ? r.myT.sun : r.myT.gray; if (r.grayF.userData.pic.material.map !== myMap) r.grayF.userData.pic.material.map = myMap;
    /* 무지개가 뜨면 색이 돌아와요 */
    if (a.flag('rainbow') && !r.restored) { r.restored = 1; r.pics.forEach((f, i) => { f.userData.pic.material.map = r.paintTex[i][1]; }); r.parM.map = r.parT[1]; }
    /* 그림 속으로 들어가기 */
    let cam = null, fadeV = 0;
    if (r.en !== undefined && r.en < 9) { r.en += dt; const e = r.en, Q = r.enQ; const T = Q ? .7 : 2.4;
      if (!r.en0) r.en0 = { x: S && typeof S.x === 'number' ? S.x : 7.3, z: S && typeof S.z === 'number' ? S.z : GRAYZ };
      const u = sm(e, Q ? 0 : .6, T), x = r.en0.x + (PB.hw - .55 - r.en0.x) * u, z = r.en0.z + (GRAYZ - r.en0.z) * u; cam = { x, z, yaw: -Math.PI / 2, pitch: -.02 - .02 * u };
      r.swirlM.opacity = sm(e, Q ? 0 : .3, Q ? .4 : 1.2) * .9; r.swirl.rotation.z = -e * 3; fadeV = sm(e, T - .35, T);
      camApply(r, a, cam, -.13 * u);
      if (e >= T && !r.enGo) { r.enGo = 1; r.en = 99; a.goRoom(1); } }
    else { if (r.en === 99 || r.en === undefined) { r.enGo = 0; r.en0 = null; r.swirlM.opacity = 0; } camApply(r, a, null, 0); }
    fadeTo(r, fadeV);
  },
};

/* ================= 방 2: 그림 속 우리 동네 (+ 미술관 앞 광장) ================= */
const DW = { hw: 11, hd: 9.5 };
const ARC = { x: 4, z: -8.6, R: 10, inner: .855, dep: 1.4 };
const MON = { x: 1.2, z: -4.2, s: 1.3 };
const HOUSE = { x: -7.4, z: -3.8, w: 4.2, d: 3.2, h: 2.7 };
const GD = { x0: -14, z0: -12, w: 30, d: 22.5, ppm: 64 };
const ROAD = [[-7.4, -1.0], [-7.0, 1.2], [-5.6, 3.2], [-3.4, 5.0], [-1.2, 6.4], [-.2, 8.0], [.3, 10.5]];
const POND = { x: 7.4, z: 3.4, rx: 2.3, rz: 1.3 };
const TITLE = { x: 2.6, z: 3.5 };
const PUD = [[-6.6, 2.4, .5], [-2.6, 5.6, .42], [3.4, -2.4, .55]];
const SUNP = [-20, 16, -26];
const FR2 = { x: 0, y: 1.55, z: 9.0 };
const PX = 300; /* 미술관 앞 광장은 멀리 따로 만들어요 */
const WAVE = { x: ARC.x, z: ARC.z, D: 24 };
const gx = x => (x - GD.x0) * GD.ppm, gz = z => (z - GD.z0) * GD.ppm;
function segDist(px, pz, pts) { let best = 1e9; for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], [bx, bz] = pts[i]; const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz; let t = L ? ((px - ax) * dx + (pz - az) * dz) / L : 0; t = Math.max(0, Math.min(1, t)); best = Math.min(best, Math.hypot(px - ax - dx * t, pz - az - dz * t)); } return best; }
function smoothPath(pts, n = 8) { const out = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(j => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); } } out.push(pts[pts.length - 1]); return out; }
function offsetPath(pts, d) { return pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1; return [p[0] - dz / L * d, p[1] + dx / L * d]; }); }
function cloudPts(cx, cy, rx, ry, n = 7) { const out = []; const N = n * 10; for (let i = 0; i < N; i++) { const t = i / N * Math.PI * 2; const b = .86 + .2 * Math.abs(Math.sin(t * n / 2)); out.push([cx + Math.cos(t) * rx * b, cy + Math.sin(t) * ry * b * (Math.sin(t) > 0 ? .62 : 1)]); } return out; }
const lerpA = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
const mix = (a, b, t) => a + (b - a) * t;

/* ---------- 종이 땅 (연필 선 / 크레파스) ---------- */
function groundDraw(g, w, h, C) { SEED = 777; g.clearRect(0, 0, w, h); const P = ([x, z]) => [gx(x), gz(z)]; const road = smoothPath(ROAD, 10); const rL = offsetPath(road, .78), rR = offsetPath(road, -.78);
  const pondE = (rx, rz, n = 44) => ell(gx(POND.x), gz(POND.z), rx * GD.ppm, rz * GD.ppm, n);
  if (C) { cray(g, [[0, 0], [w, 0], [w, h], [0, h]], '#8bc34a', { lw: 10, step: 7, a: .6 }); cray(g, [[0, 0], [w, 0], [w, h], [0, h]], '#66bb6a', { lw: 9, step: 9, a: .45, slope: -1 });
    for (let i = 0; i < 18; i++) cray(g, ell(rr() * w, rr() * h, 70 + rr() * 90, 34 + rr() * 40, 16), '#43a047', { lw: 8, step: 8, a: .3 });
    cray(g, [...rL, ...rR.slice().reverse()].map(P), '#d7ccc8', { lw: 9, step: 5, a: .95, flat: .5 });
    cray(g, pondE(POND.rx, POND.rz), '#42a5f5', { lw: 9, step: 5, a: .9, flat: .4 }); cray(g, ell(gx(POND.x - .5), gz(POND.z - .3), POND.rx * .5 * GD.ppm, POND.rz * .4 * GD.ppm, 24), '#bbdefb', { lw: 7, step: 6, a: .6 });
    for (const [x, z, s] of PUD) cray(g, ell(gx(x), gz(z), s * GD.ppm, s * .55 * GD.ppm, 20), '#90caf9', { lw: 6, step: 4, a: .9 });
    for (let i = 0; i < 70; i++) { const x = GD.x0 + 1.5 + rr() * (GD.w - 3), z = GD.z0 + 1.5 + rr() * (GD.d - 3); if (segDist(x, z, road) < 1.2) continue; g.fillStyle = ['#ffeb3b', '#ffffff', '#f48fb1', '#ce93d8'][i % 4]; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(gx(x) + Math.cos(k * 1.26) * 6, gz(z) + Math.sin(k * 1.26) * 6, 4.5, 0, 7); g.fill(); } g.fillStyle = '#ffa000'; g.beginPath(); g.arc(gx(x), gz(z), 3.4, 0, 7); g.fill(); } }
  hatch(g, ell(gx(-2.0), gz(-7.0), 1.6 * GD.ppm, .7 * GD.ppm, 24), { col: C ? 'rgba(27,94,32,.22)' : 'rgba(60,57,52,.16)', step: 9, lw: 2 });
  hatch(g, [[gx(HOUSE.x - HOUSE.w / 2 - .2), gz(HOUSE.z - HOUSE.d / 2 - .6)], [gx(HOUSE.x + HOUSE.w / 2 + .5), gz(HOUSE.z - HOUSE.d / 2 - .6)], [gx(HOUSE.x + HOUSE.w / 2 + .9), gz(HOUSE.z + HOUSE.d / 2 + .3)], [gx(HOUSE.x - HOUSE.w / 2 - .2), gz(HOUSE.z + HOUSE.d / 2 + .3)]], { col: C ? 'rgba(27,94,32,.2)' : 'rgba(60,57,52,.14)', step: 9, lw: 2 });
  const tick = C ? '#33691e' : PEN;
  for (let i = 0; i < 950; i++) { const x = GD.x0 + rr() * GD.w, z = GD.z0 + rr() * GD.d; if (segDist(x, z, road) < 1.05) continue; if (((x - POND.x) / (POND.rx + .35)) ** 2 + ((z - POND.z) / (POND.rz + .35)) ** 2 < 1) continue; if (Math.abs(x - TITLE.x) < 3.7 && Math.abs(z - TITLE.z) < .75) continue; const X = gx(x), Y = gz(z), s = 6 + rr() * 6; pl(g, [[X - s, Y], [X - s * .35, Y - s * 1.3], [X, Y - s * .15], [X + s * .4, Y - s * 1.4], [X + s, Y]], 2.2, tick, false, .8); }
  pl(g, rL.map(P), 3.4); pl(g, rR.map(P), 3.4); for (let i = 0; i < 14; i++) { const p = road[4 + i * 4]; if (!p) break; pl(g, ell(gx(p[0]) + (rr() - .5) * 30, gz(p[1]) + (rr() - .5) * 30, 5, 3, 8), 1.8, PEN, true); }
  pl(g, pondE(POND.rx, POND.rz), 3.6, PEN, true); for (let i = 0; i < 3; i++) pl(g, ell(gx(POND.x + .6 - i * .5), gz(POND.z + .1 + i * .25), 30 - i * 6, 9 - i, 12, Math.PI * 1.1, Math.PI * 1.9), 2, C ? '#0d47a1' : PEN);
  for (const [x, z, s] of PUD) pl(g, ell(gx(x), gz(z), s * GD.ppm, s * .55 * GD.ppm, 20), 2.6, PEN, true);
  g.setLineDash([10, 10]); g.strokeStyle = PEN; g.lineWidth = 3; for (const k of [-1, 1]) { const x0 = ARC.x + k * ARC.R * ARC.inner, x1 = ARC.x + k * ARC.R; g.strokeRect(Math.min(gx(x0), gx(x1)), gz(ARC.z - ARC.dep / 2), Math.abs(gx(x1) - gx(x0)), ARC.dep * GD.ppm); } g.setLineDash([]);
  kidText(g, '비 온 뒤 우리 동네', gx(TITLE.x), gz(TITLE.z), 50, C ? '#6a1b9a' : PEN); kidText(g, '1학년 2반 나', gx(TITLE.x + 2.6), gz(TITLE.z + .95), 24, C ? '#c62828' : PEN, -.06);
  g.save(); g.globalCompositeOperation = 'destination-out'; const F = 120; for (const [x0, y0, x1, y1, rx, ry, rw, rh] of [[0, 0, F, 0, 0, 0, F, h], [w, 0, w - F, 0, w - F, 0, F, h], [0, 0, 0, F, 0, 0, w, F], [0, h, 0, h - F, 0, h - F, w, F]]) { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(rx, ry, rw, rh); } g.restore(); }
function waveTex(c) { const t = c.ctex(256, 192, (g, w, h) => { SEED = 5; g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const ox = (WAVE.x - GD.x0) / GD.w * w, oy = (WAVE.z - GD.z0) / GD.d * h, R = WAVE.D / GD.w * w; const gr = g.createRadialGradient(ox, oy, 0, ox, oy, R); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = rr() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.07)'; g.beginPath(); g.arc(rr() * w, rr() * h, 4 + rr() * 9, 0, 7); g.fill(); } }); if ('colorSpace' in t) t.colorSpace = c.THREE.NoColorSpace ?? ''; return t; }

/* ---------- 종이 하늘·연필 언덕 ---------- */
function skyDraw(g, w, h, C) { SEED = 99; paperBg(g, w, h, [250, 248, 240]);
  if (C) { const gr = g.createLinearGradient(0, 0, 0, h * .5); gr.addColorStop(0, 'rgba(66,165,245,.85)'); gr.addColorStop(.7, 'rgba(129,212,250,.55)'); gr.addColorStop(1, 'rgba(255,255,255,.1)'); g.fillStyle = gr; g.fillRect(0, 0, w, h * .5); cray(g, [[0, 0], [w, 0], [w, h * .46], [0, h * .46]], '#42a5f5', { lw: 10, step: 8, a: .3 }); g.fillStyle = '#c5e1a5'; g.fillRect(0, h * .5, w, h * .5); }
  for (let i = 0; i < 10; i++) { const cx = (i + .2 + rr() * .6) / 10 * w, cy = h * (.2 + rr() * .2), s = 34 + rr() * 30; const pts = cloudPts(cx, cy, s * 2.1, s); if (C) cray(g, pts, '#ffffff', { lw: 8, step: 4, a: .95, flat: .85 }); else hatch(g, pts, { col: 'rgba(60,57,52,.1)', step: 11 }); pl(g, pts, 3, C ? '#90a4ae' : PEN, true); }
  for (let i = 0; i < 16; i++) { const x = rr() * w, y = h * (.14 + rr() * .26), s = 9 + rr() * 8; pl(g, [[x - s, y - s * .5], [x - s * .45, y - s * .05], [x, y + s * .2], [x + s * .45, y - s * .05], [x + s, y - s * .5]], 2.6, PEN); } }
function hillsDraw(g, w, h, C) { SEED = 140; g.clearRect(0, 0, w, h);
  const row = (k, base, amp, f) => { const pts = []; for (let i = 0; i <= 128; i++) { const t = i / 128; pts.push([t * w, base - amp * (.55 * Math.abs(Math.sin(t * Math.PI * f[0] + k)) + .3 * Math.sin(t * Math.PI * 2 * f[1] + k * 2) + .15 * Math.sin(t * Math.PI * 2 * f[2]))]); } return pts; };
  const far = row(1.3, h * .5, h * .22, [6, 3, 11]), near = row(.4, h * .66, h * .16, [9, 5, 17]);
  [[far, '#a5d6a7', 0], [near, '#66bb6a', 1]].forEach(([pts, col, k]) => { const P2 = [...pts, [w, h], [0, h]]; g.fillStyle = C ? '#c5e1a5' : 'rgb(250,248,240)'; poly(g, P2); g.fill(); if (C) cray(g, P2, col, { lw: 7, step: 5, a: .8 }); else if (!k) hatch(g, P2, { col: 'rgba(60,57,52,.12)', step: 12 }); pl(g, pts, 3.2, C ? '#33691e' : PEN); });
  g.fillStyle = C ? '#c5e1a5' : 'rgb(250,248,240)'; g.fillRect(0, h * .84, w, h * .16); }

/* ---------- 오려 세운 그림들 ---------- */
function drawTree(g, w, h, C) { SEED = 31; g.clearRect(0, 0, w, h); const cx = w / 2;
  const trunk = [[cx - w * .07, h], [cx - w * .055, h * .58], [cx + w * .055, h * .58], [cx + w * .08, h]];
  const crown = cloudPts(cx, h * .36, w * .44, h * .32, 9).map(([x, y]) => [x, y > h * .45 ? h * .45 + (y - h * .45) * 1.6 : y]);
  if (C) { cray(g, trunk, '#8d6e63', { lw: 7 }); cray(g, crown, '#43a047', { lw: 8, step: 5 }); cray(g, ell(cx - w * .12, h * .26, w * .2, h * .1, 20), '#81c784', { lw: 7, a: .6 }); }
  else { g.fillStyle = 'rgba(250,248,240,.96)'; poly(g, crown); g.fill(); poly(g, trunk); g.fill(); }
  pl(g, trunk, 4, PEN); pl(g, [[cx - w * .02, h * .7], [cx - w * .1, h * .6]], 3); pl(g, crown, 4.5, PEN, true);
  for (const [ax, ay] of [[.32, .3], [.5, .2], [.66, .32], [.4, .46], [.6, .5], [.26, .52], [.74, .46], [.5, .38]]) { const pts = ell(w * ax, h * ay, w * .05, w * .05, 16); if (C) cray(g, pts, '#e53935', { lw: 5, step: 3, a: .95 }); pl(g, pts, 3); pl(g, [[w * ax, h * ay - w * .05], [w * ax + 3, h * ay - w * .08]], 2.5); } }
function drawTree2(g, w, h, C) { SEED = 41; g.clearRect(0, 0, w, h); const cx = w / 2; const trunk = [[cx - 8, h], [cx - 7, h * .5], [cx + 7, h * .5], [cx + 9, h]]; const crown = ell(cx, h * .32, w * .42, h * .28, 30);
  if (C) { cray(g, trunk, '#8d6e63', { lw: 5 }); cray(g, crown, '#7cb342', { lw: 6, step: 4 }); } else { g.fillStyle = 'rgba(250,248,240,.96)'; poly(g, crown); g.fill(); poly(g, trunk); g.fill(); }
  pl(g, trunk, 3.5, PEN, true); pl(g, crown, 4, PEN, true); for (let i = 0; i < 5; i++) pl(g, ell(cx + (rr() - .5) * w * .5, h * (.22 + rr() * .2), 10, 6, 10, 0, Math.PI), 2.2); }
function drawBush(g, w, h, C) { SEED = 45; g.clearRect(0, 0, w, h); const pts = cloudPts(w / 2, h * .58, w * .44, h * .34).map(([x, y]) => [x, Math.min(y, h * .94)]);
  if (C) { cray(g, pts, '#558b2f', { lw: 6, step: 4 }); } else { g.fillStyle = 'rgba(250,248,240,.96)'; poly(g, pts); g.fill(); }
  for (let i = 0; i < 4; i++) { const p = ell(w * (.25 + i * .17), h * (.5 + (i % 2) * .1), 9, 9, 12); if (C) cray(g, p, ['#ec407a', '#fdd835', '#ab47bc', '#ff7043'][i], { lw: 4, step: 3 }); pl(g, p, 2.2, PEN, true); }
  pl(g, pts, 3.5, PEN, true); }
function drawCloud(g, w, h, C) { SEED = 52; g.clearRect(0, 0, w, h); const pts = cloudPts(w / 2, h * .5, w * .42, h * .36, 8);
  if (C) { cray(g, pts, '#ffffff', { lw: 8, step: 4, a: 1, flat: .92 }); cray(g, ell(w * .5, h * .66, w * .34, h * .1, 20), '#bbdefb', { lw: 7, a: .55 }); }
  else { g.fillStyle = 'rgba(236,234,228,.97)'; poly(g, pts); g.fill(); hatch(g, pts, { col: 'rgba(60,57,52,.3)', lw: 2, step: 9 }); }
  pl(g, pts, 5, C ? '#78909c' : PEN, true);
  g.fillStyle = PEN; for (const k of [-1, 1]) { g.beginPath(); g.arc(w / 2 + k * w * .08, h * .44, 6, 0, 7); g.fill(); }
  if (C) pl(g, ell(w / 2, h * .5, w * .06, h * .07, 12, .3, Math.PI - .3), 3.4); else { pl(g, ell(w / 2, h * .62, w * .05, h * .05, 12, Math.PI * 1.15, Math.PI * 1.85), 3.4); for (const k of [-1, 1]) pl(g, [[w / 2 + k * w * .05, h * .37], [w / 2 + k * w * .11, h * .4]], 3); } }
function drawTulip(g, w, h, C, col) { SEED = 60; g.clearRect(0, 0, w, h); const cx = w / 2, top = h * .08, bw = w * .32;
  const head = [[cx - bw, top], [cx - bw * .45, top + h * .1], [cx, top - h * .01], [cx + bw * .45, top + h * .1], [cx + bw, top], [cx + bw * 1.05, top + h * .2], [cx + bw * .6, top + h * .32], [cx, top + h * .34], [cx - bw * .6, top + h * .32], [cx - bw * 1.05, top + h * .2]];
  const leaf = k => [[cx, h * .72], [cx + k * w * .38, h * .5], [cx + k * w * .3, h * .66], [cx + k * w * .06, h * .86]];
  if (C) { cray(g, head, col, { lw: 6, step: 3.5, a: .95 }); cray(g, leaf(-1), '#43a047', { lw: 5, step: 3.5 }); cray(g, leaf(1), '#43a047', { lw: 5, step: 3.5 }); } else { g.fillStyle = 'rgba(250,248,240,.96)'; poly(g, head); g.fill(); }
  pl(g, head, 3.2, PEN, true); pl(g, [[cx, top + h * .34], [cx + 2, h * .99]], 3.2, C ? '#2e7d32' : PEN); pl(g, leaf(-1), 2.8, PEN, true); pl(g, leaf(1), 2.8, PEN, true); }
function drawDuck(g, w, h, C) { SEED = 70; g.clearRect(0, 0, w, h); const body = ell(w * .46, h * .62, w * .36, h * .22, 24), head = ell(w * .74, h * .3, w * .14, w * .14, 18), beak = [[w * .86, h * .28], [w * .98, h * .33], [w * .86, h * .38]], wing = ell(w * .42, h * .58, w * .16, h * .09, 14, Math.PI, Math.PI * 2);
  if (C) { cray(g, body, '#fdd835', { lw: 6, step: 3.5 }); cray(g, head, '#fdd835', { lw: 6, step: 3.5 }); cray(g, beak, '#fb8c00', { lw: 5, step: 3 }); } else { g.fillStyle = 'rgba(250,248,240,.96)'; poly(g, body); g.fill(); poly(g, head); g.fill(); }
  pl(g, body, 3.4, PEN, true); pl(g, head, 3.4, PEN, true); pl(g, beak, 3, PEN, true); pl(g, wing, 3); g.fillStyle = PEN; g.beginPath(); g.arc(w * .77, h * .27, 4, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) pl(g, [[w * (.12 + i * .28), h * .9], [w * (.24 + i * .28), h * .87]], 2.5, C ? '#1e88e5' : PEN); }
function drawFly(g, w, h, C, col) { SEED = 80; g.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2; const wings = [ell(cx - w * .2, cy - h * .12, w * .2, h * .26, 16), ell(cx + w * .2, cy - h * .12, w * .2, h * .26, 16), ell(cx - w * .16, cy + h * .22, w * .14, h * .18, 14), ell(cx + w * .16, cy + h * .22, w * .14, h * .18, 14)];
  wings.forEach((p, i) => { if (C) cray(g, p, i < 2 ? col : '#fdd835', { lw: 4, step: 3 }); else { g.fillStyle = 'rgba(250,248,240,.96)'; poly(g, p); g.fill(); } }); wings.forEach(p => pl(g, p, 2.6, PEN, true)); pl(g, [[cx, cy - h * .3], [cx, cy + h * .36]], 4); pl(g, [[cx, cy - h * .3], [cx - w * .1, cy - h * .46]], 2); pl(g, [[cx, cy - h * .3], [cx + w * .1, cy - h * .46]], 2); }
function drawFence(g, w, h, C) { SEED = 90; g.clearRect(0, 0, w, h); const n = 7, pw = w / n * .62;
  for (const y of [.42, .78]) { const pts = [[0, h * y - 9], [w, h * y - 9], [w, h * y + 9], [0, h * y + 9]]; if (C) cray(g, pts, '#a1887f', { lw: 5 }); else { g.fillStyle = 'rgba(250,248,240,.97)'; poly(g, pts); g.fill(); } pl(g, pts, 3, PEN, true); }
  for (let i = 0; i < n; i++) { const x = (i + .5) * w / n; const pts = [[x - pw / 2, h], [x - pw / 2, h * .2], [x, h * .04], [x + pw / 2, h * .2], [x + pw / 2, h]]; if (C) cray(g, pts, '#d7ccc8', { lw: 5, step: 3.5, flat: .6 }); else { g.fillStyle = 'rgba(250,248,240,.97)'; poly(g, pts); g.fill(); } pl(g, pts, 3, PEN); } }
function drawNet(g, w, h) { SEED = 95; g.clearRect(0, 0, w, h); const cx = w / 2, hr = w * .4, hy = h * .17;
  const hoop = ell(cx, hy, hr, hr * 1.05, 28); g.fillStyle = 'rgba(250,248,240,.6)'; poly(g, hoop); g.fill(); g.save(); poly(g, hoop); g.clip(); g.strokeStyle = 'rgba(60,57,52,.5)'; g.lineWidth = 1.6; for (let k = -w; k < w * 2; k += 11) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + h * .35, h * .35); g.stroke(); g.beginPath(); g.moveTo(k + h * .35, 0); g.lineTo(k, h * .35); g.stroke(); } g.restore();
  pl(g, hoop, 4.5, PEN, true); g.fillStyle = 'rgba(250,248,240,.97)'; g.fillRect(cx - 6, hy + hr, 12, h - hy - hr); pl(g, [[cx - 5, hy + hr], [cx - 4, h * .99]], 4.5); pl(g, [[cx + 5, hy + hr], [cx + 6, h * .99]], 4.5); for (let i = 0; i < 6; i++) pl(g, [[cx - 6, h * (.45 + i * .09)], [cx + 6, h * (.47 + i * .09)]], 2); }
/* 우리 집 */
function drawHouseFront(g, w, h, C) { SEED = 120; paperBg(g, w, h, [250, 248, 240]); if (C) cray(g, [[0, 0], [w, 0], [w, h], [0, h]], '#ffe082', { lw: 7, step: 5, a: .85 });
  const door = [[w * .42, h], [w * .42, h * .45], [w * .58, h * .45], [w * .58, h]]; if (C) cray(g, door, '#8d6e63', { lw: 6 }); pl(g, door, 4); g.fillStyle = PEN; g.beginPath(); g.arc(w * .555, h * .74, 5, 0, 7); g.fill();
  for (const [k, who] of [[.08, 'mom'], [.7, 'me']]) { const x = w * k, y = h * .2, ww = w * .22, wh = h * .34; const pts = [[x, y], [x + ww, y], [x + ww, y + wh], [x, y + wh]]; if (C) cray(g, pts, '#b3e5fc', { lw: 5, step: 4 }); pl(g, pts, 4, PEN, true);
    const fx = x + ww / 2, fy = y + wh * .58, fr = wh * .24; if (C) cray(g, ell(fx, fy, fr, fr, 18), '#ffcc80', { lw: 4, step: 3 }); pl(g, ell(fx, fy, fr, fr, 18), 2.6, PEN, true); g.fillStyle = PEN; for (const s of [-1, 1]) { g.beginPath(); g.arc(fx + s * fr * .38, fy - fr * .12, 2.6, 0, 7); g.fill(); } pl(g, ell(fx, fy + fr * .12, fr * .4, fr * .3, 10, .2, Math.PI - .2), 2.2);
    if (who === 'mom') pl(g, [[fx - fr * 1.15, fy + fr * 1.0], [fx - fr * 1.1, fy - fr * .6], [fx, fy - fr * 1.3], [fx + fr * 1.1, fy - fr * .6], [fx + fr * 1.15, fy + fr * 1.0]], 3, C ? '#5d4037' : PEN);
    else pl(g, [[fx - fr, fy - fr * .4], [fx - fr * .5, fy - fr * 1.1], [fx + fr * .3, fy - fr * 1.15], [fx + fr, fy - fr * .5]], 3, C ? '#3e2723' : PEN);
    kidText(g, who === 'mom' ? '엄마' : '나', fx, y + wh + 18, 22, C ? '#6a1b9a' : PEN); }
  kidText(g, '우리 집', w * .5, h * .3, 28, C ? '#c62828' : PEN); pl(g, [[3, 3], [w - 3, 3], [w - 3, h - 3], [3, h - 3]], 5, PEN, true); }
function drawHouseSide(g, w, h, C, win) { SEED = 125; paperBg(g, w, h, [250, 248, 240]); if (C) cray(g, [[0, 0], [w, 0], [w, h], [0, h]], '#ffd54f', { lw: 7, step: 5, a: .8 });
  if (win) { const p = ell(w / 2, h * .42, w * .14, w * .14, 22); if (C) cray(g, p, '#b3e5fc', { lw: 5, step: 4 }); pl(g, p, 4, PEN, true); pl(g, [[w / 2 - w * .14, h * .42], [w / 2 + w * .14, h * .42]], 2.5); pl(g, [[w / 2, h * .42 - w * .14], [w / 2, h * .42 + w * .14]], 2.5); }
  pl(g, [[3, 3], [w - 3, 3], [w - 3, h - 3], [3, h - 3]], 5, PEN, true); }
function drawRoof(g, w, h, C) { SEED = 130; paperBg(g, w, h, [250, 248, 240]); if (C) cray(g, [[0, 0], [w, 0], [w, h], [0, h]], '#e53935', { lw: 7, step: 5, a: .9 });
  for (let row = 0; row < 6; row++) { const y = h * (.12 + row * .16); for (let i = 0; i < 12; i++) { const x = (i + (row % 2) * .5) * w / 11.5; pl(g, ell(x, y, w / 23, h * .06, 8, 0, Math.PI), 2.4, C ? '#8e1b1b' : PEN); } }
  pl(g, [[3, 3], [w - 3, 3], [w - 3, h - 3], [3, h - 3]], 5, PEN, true); }
function drawGable(g, w, h, C) { SEED = 135; g.clearRect(0, 0, w, h); const tri = [[2, h - 2], [w / 2, 3], [w - 2, h - 2]]; g.fillStyle = 'rgb(250,248,240)'; poly(g, tri); g.fill(); if (C) cray(g, tri, '#ffd54f', { lw: 6, step: 5, a: .8 }); const p = ell(w / 2, h * .62, h * .16, h * .16, 18); if (C) cray(g, p, '#b3e5fc', { lw: 4, step: 3 }); pl(g, p, 3, PEN, true); pl(g, tri, 5, PEN, true); }
function drawBrick(g, w, h, C) { SEED = 138; paperBg(g, w, h, [250, 248, 240]); if (C) cray(g, [[0, 0], [w, 0], [w, h], [0, h]], '#a1503c', { lw: 6, step: 4, a: .9 }); for (let y = 12; y < h; y += 22) { pl(g, [[0, y], [w, y]], 2, PEN); for (let x = ((y / 22) % 2) * 20; x < w; x += 40) pl(g, [[x, y], [x, y + 22]], 2, PEN); } pl(g, [[3, 3], [w - 3, 3], [w - 3, h - 3], [3, h - 3]], 4, PEN, true); }
function drawSmoke(g, w, h) { SEED = 139; g.clearRect(0, 0, w, h); pl(g, Array.from({ length: 40 }, (_, i) => [w / 2 + Math.cos(i * .7) * (6 + i * .9), h - 6 - i * (h - 16) / 40]), 3, PEN); }
function drawSign(g, w, h, C) { SEED = 142; g.clearRect(0, 0, w, h); const board = [[w * .08, h * .08], [w * .92, h * .1], [w * .9, h * .5], [w * .1, h * .52]]; g.fillStyle = 'rgb(250,248,240)'; poly(g, board); g.fill(); if (C) cray(g, board, '#fff59d', { lw: 5, step: 4 }); pl(g, board, 4, PEN, true); pl(g, [[w * .5 - 6, h * .5], [w * .5 - 5, h]], 4); pl(g, [[w * .5 + 6, h * .5], [w * .5 + 7, h]], 4); kidText(g, '무지개 자리', w * .5, h * .3, 34, C ? '#6a1b9a' : PEN); }
/* 액자 너머로 보이는 미술관 (0: 색이 빠진 그림 / 1: 색이 돌아온 그림) */
function galDraw(g, w, h, mode) { SEED = 150; const E = mode === 0;
  const wg = g.createLinearGradient(0, 0, 0, h * .7); wg.addColorStop(0, '#cfc9bb'); wg.addColorStop(1, '#ece6d8'); g.fillStyle = wg; g.fillRect(0, 0, w, h * .7);
  const fg = g.createLinearGradient(0, h * .7, 0, h); fg.addColorStop(0, '#b48c62'); fg.addColorStop(1, '#8a6846'); g.fillStyle = fg; g.fillRect(0, h * .7, w, h * .3); for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(90,60,40,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, h * (.72 + i * .032)); g.lineTo(w, h * (.72 + i * .032)); g.stroke(); }
  g.fillStyle = '#5c5a55'; g.fillRect(0, h * .04, w, 6); for (let i = 0; i < 5; i++) { g.fillStyle = '#3a3936'; g.fillRect(w * (.1 + i * .2), h * .04, 14, 20); g.fillStyle = 'rgba(255,244,214,.35)'; poly(g, [[w * (.1 + i * .2) + 2, h * .08], [w * (.1 + i * .2) + 12, h * .08], [w * (.13 + i * .2) + 30, h * .5], [w * (.07 + i * .2) - 16, h * .5]]); g.fill(); }
  for (const [k, x, y, ww, hh] of [['apple', .06, .2, .22, .2], ['sunset', .37, .17, .27, .22], ['sunflower', .75, .14, .17, .28]]) { g.fillStyle = '#3e2723'; g.fillRect(w * x - 6, h * y - 6, w * ww + 12, h * hh + 12); g.save(); g.translate(w * x, h * y); PAINT[k](g, w * ww, h * hh, E); g.restore(); }
  const cs = 20, ox = w * .5, oy = h * .86; for (let l = 0; l < 3; l++) for (let i = 0; i < 3 - l; i++) { const x = ox + (i - (2 - l) / 2) * cs * 1.1, y = oy - l * cs; g.fillStyle = l % 2 ? '#d9b382' : '#c99a62'; g.fillRect(x - cs / 2, y - cs, cs, cs); g.strokeStyle = '#7a5a36'; g.lineWidth = 2; g.strokeRect(x - cs / 2, y - cs, cs, cs); }
  g.fillStyle = '#5d4037'; g.fillRect(w * .12, h * .8, w * .2, 10); g.fillRect(w * .14, h * .8, 6, 26); g.fillRect(w * .29, h * .8, 6, 26); g.fillRect(w * .68, h * .82, w * .2, 10); g.fillRect(w * .7, h * .82, 6, 24); g.fillRect(w * .85, h * .82, 6, 24);
  const vg = g.createRadialGradient(w / 2, h / 2, h * .3, w / 2, h / 2, w * .62); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,8,20,.55)'); g.fillStyle = vg; g.fillRect(0, 0, w, h); }
function starTex(c) { return c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 30); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,250,220,.6)'); r.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, R = i % 2 ? 6 : 30; g.lineTo(32 + Math.cos(a) * R, 32 + Math.sin(a) * R); } g.closePath(); g.fill(); }); }
/* ---------- 미술관 앞 광장 ---------- */
function paverTex(c) { return c.ctex(256, 256, (g, w, h) => { SEED = 160; g.fillStyle = '#6f6c68'; g.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) for (let i = 0; i < 5; i++) { const x = (i + (r % 2) * .5) * w / 4.5 - 10, y = r * h / 8; const v = 150 + rr() * 40 | 0; g.fillStyle = `rgb(${v},${v - 4},${v - 10})`; g.fillRect(x + 2, y + 2, w / 4.5 - 4, h / 8 - 4); } for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(40,45,60,.25)'; g.beginPath(); g.ellipse(rr() * w, rr() * h, 10 + rr() * 30, 4 + rr() * 10, rr() * 3, 0, 7); g.fill(); } }, [16, 16]); }
function facadeDraw(g, w, h) { SEED = 170; g.fillStyle = '#e8e0d0'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 24) { g.fillStyle = 'rgba(150,140,120,.25)'; g.fillRect(0, y, w, 2); }
  g.fillStyle = '#d5cbb7'; g.fillRect(0, 0, w, h * .2); TXT(g, '해님 미술관', w / 2, h * .11, 56, '#5d4037');
  for (let i = 0; i < 7; i++) { const x = w * (.06 + i * .136); const wg = g.createLinearGradient(0, h * .3, 0, h * .9); wg.addColorStop(0, '#ffe3a3'); wg.addColorStop(1, '#ffb74d'); g.fillStyle = wg; g.fillRect(x, h * .3, w * .08, h * .6); g.strokeStyle = '#6d5a44'; g.lineWidth = 4; g.strokeRect(x, h * .3, w * .08, h * .6); g.beginPath(); g.moveTo(x + w * .04, h * .3); g.lineTo(x + w * .04, h * .9); g.stroke(); } }
function eveSkyDraw(g, w, h) { SEED = 180; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2f5fa8'); gr.addColorStop(.3, '#6f9fd8'); gr.addColorStop(.46, '#f6c79a'); gr.addColorStop(.5, '#ffd9a8'); gr.addColorStop(.56, '#9a8f8a'); gr.addColorStop(1, '#5d5a5c'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 14; i++) { const x = rr() * w, y = h * (.2 + rr() * .2), rx = 40 + rr() * 70; g.fillStyle = `rgba(255,${200 + rr() * 40 | 0},${170 + rr() * 40 | 0},.35)`; g.beginPath(); g.ellipse(x, y, rx, rx * .22, 0, 0, 7); g.fill(); } }
function skylineDraw(g, w, h) { SEED = 190; g.clearRect(0, 0, w, h); let x = 0; while (x < w) { const bw = 30 + rr() * 70, bh = h * (.18 + rr() * .4); g.fillStyle = `rgb(${60 + rr() * 20 | 0},${70 + rr() * 20 | 0},${100 + rr() * 20 | 0})`; g.fillRect(x, h * .78 - bh, bw, bh + h * .22); for (let k = 0; k < bw * bh / 260; k++) { if (rr() < .55) continue; g.fillStyle = 'rgba(255,214,140,.85)'; g.fillRect(x + 4 + rr() * (bw - 10), h * .78 - bh + 6 + rr() * (bh - 12), 4, 5); } x += bw + 4; } g.fillStyle = '#4a4f63'; g.fillRect(0, h * .78, w, h * .22); }

function busy2(a) { const r = a.refsOf(1); return !!r && ((r.ar2 !== undefined && r.ar2 < 1.3) || (r.sr !== undefined && r.sr < 2.8) || (r.rb !== undefined && r.rb < 9.0) || r.wk !== undefined); }
const COMPLIMENT = { title: '💬 괴물에게 건넬 말', intro: `<p>비구름 아래에서 회색 괴물이 엉엉 울어요. “다들 나보고 <b>회색 괴물</b>이래… 칙칙하고 무섭대…”</p><p>괴물의 마음이 따뜻해지는 <b>칭찬하는 말</b>을 <b>모두</b> 골라 건네 봐요.</p>`,
  items: [{ k: 'c1', n: '구부린 몸이 다리처럼 멋져!', e: '💬' }, { k: 'x1', n: '저리 가, 회색 괴물아!', e: '💬' }, { k: 'c2', n: '그림 보는 눈이 대단해!', e: '💬' }, { k: 'x2', n: '너 때문에 다 망가졌어!', e: '💬' }, { k: 'x3', n: '회색은 칙칙해서 싫어.', e: '💬' }, { k: 'c3', n: '혼자 돌아온 게 참 용감해.', e: '💬' }, { k: 'x4', n: '울보래요, 울보래요~', e: '💬' }, { k: 'c4', n: '목소리가 우렁차서 멋있어!', e: '💬' }],
  need: ['c1', 'c2', 'c3', 'c4'] };
const RIDDLE_Q = `<div class="paper" style="text-align:left;line-height:1.7">🌀 괴물의 수수께끼 <b>“나는 누구일까요?”</b><br>① 비가 그친 뒤 하늘에 나타났다가 <b>금방</b> 사라져요.<br>② <b>해님 빛</b>과 <b>빗방울</b>이 만나야 생겨요.<br>③ 몸을 둥글게 구부린 <b>다리</b> 모양이에요.<br>④ 원래는 <b>일곱 빛깔</b> 옷을 입어요.</div>`;
const RB_SW = [['r', '빨강', '#e53935'], ['o', '주황', '#fb8c00'], ['y', '노랑', '#fdd835'], ['g', '초록', '#43a047'], ['b', '파랑', '#1e88e5'], ['n', '남색', '#283593'], ['p', '보라', '#8e24aa'], ['k', '분홍', '#f48fb1'], ['w', '갈색', '#795548']];
const swSVG = col => `<svg viewBox="0 0 60 44" width="54" style="display:block;margin:0 auto"><path d="M6 34 Q8 10 30 8 Q52 10 54 34 Z" fill="${col}" stroke="#3c3934" stroke-width="2"/><rect x="8" y="30" width="44" height="8" rx="3" fill="#fffdf6" stroke="#3c3934" stroke-width="2"/></svg>`;
const room2 = {
  id: 'drawing', name: '그림 속 우리 동네',
  bounds: { type: 'rect', hw: DW.hw, hd: DW.hd },
  start: { x: 0, z: 5.6, yaw: 0 },
  bg: 0xf3f1ea, exposure: 1.1, models: [], decoys: ['swing'],
  sparkY: { frame2: 3.1, house: 4.9, netpole: 2.4, monster: 3.0, bridge: 2.4 },
  intro: '슈우욱! 그림 속으로 들어왔어요. 연필 선만 있는 하얀 동네… 어? 저건 우리 집이잖아! 땅에 크게 쓴 제목 「비 온 뒤 우리 동네」 — 1학년 때 내가 그린 그림이에요!',
  hints: [
    '비구름 아래 <b>회색 괴물</b>이 울고 있어요. 다가가서 따뜻한 <b>칭찬하는 말</b>을 골라 주고, 괴물이 내는 <b>수수께끼</b>를 풀어요.',
    '괴물은 <b>해님 빛</b>이 필요하대요. 우리 집 옆 <b>잠자리채</b>를 들고 <b>액자 창문</b>으로 미술관에 나가면 진짜가 돼요. 꺾인 조명을 돌려 해님이 반짝이면, 괴물에게 <b>무지개 색 차례</b>를 알려 줘요.',
    '칭찬하는 말: 멋져·대단해·용감해·멋있어 네 가지. 수수께끼: <b>무지개</b>. 색 차례: <b>빨·주·노·초·파·남·보</b> (분홍·갈색은 빼요). 무지개가 뜨면 왼쪽 발 <b>무지개 자리</b>를 눌러 건너요.',
  ],
  build(c) {
    const { THREE, scene, camera, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 2424;
    const P = scene; const W = new THREE.Group(); P.add(W);
    const tintMs = []; const tint = (m, k = 1) => { tintMs.push({ m, k, base: m.color.clone() }); return m; };
    const PNT = []; const paint = o => { PNT.push(Object.assign({ done: 0, pop: -1 }, o)); };
    const BM = (map, o = {}) => new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: .08, side: THREE.DoubleSide, toneMapped: false, ...o });
    /* 빛 */
    const hemi = new THREE.HemisphereLight(0xffffff, 0xb8b4a8, .85); P.add(hemi); const amb = new THREE.AmbientLight(0xffffff, .35); P.add(amb);
    const dir = new THREE.DirectionalLight(0xfff1d6, .35); dir.position.set(SUNP[0], SUNP[1], SUNP[2]); P.add(dir); P.add(dir.target);
    const fade = fader(c); fade.material.color.set(0xffffff); fade.material.toneMapped = false; P.add(fade);
    /* 종이 하늘·연필 언덕 (카메라를 따라와요) */
    const skyL = skySphere(c, ctex(2048, 1024, (g, w, h) => skyDraw(g, w, h, false)), 55); skyL.material.toneMapped = false; tint(skyL.material); P.add(skyL);
    const skyC = skySphere(c, ctex(2048, 1024, (g, w, h) => skyDraw(g, w, h, true)), 54); Object.assign(skyC.material, { transparent: true, opacity: 0, toneMapped: false }); skyC.renderOrder = -1.9; skyC.visible = false; tint(skyC.material); P.add(skyC);
    const hillGeo = new THREE.CylinderGeometry(44, 44, 13, 64, 1, true);
    const hillL = new THREE.Mesh(hillGeo, tint(new THREE.MeshBasicMaterial({ map: ctex(2048, 256, (g, w, h) => hillsDraw(g, w, h, false)), transparent: true, side: THREE.BackSide, depthWrite: false, toneMapped: false }))); hillL.renderOrder = -1; P.add(hillL);
    const hillC = new THREE.Mesh(hillGeo, tint(new THREE.MeshBasicMaterial({ map: ctex(2048, 256, (g, w, h) => hillsDraw(g, w, h, true)), transparent: true, opacity: 0, side: THREE.BackSide, depthWrite: false, toneMapped: false }))); hillC.renderOrder = -.9; hillC.visible = false; P.add(hillC);
    /* 종이 땅 + 연필 그림 땅 + 크레파스 땅(무지개가 뜨면 번져요) */
    const paperM = tint(new THREE.MeshBasicMaterial({ map: paperTex(c, [15, 15]), toneMapped: false })); const paperE = tintMs[tintMs.length - 1];
    const ground = new THREE.Mesh(new THREE.CircleGeometry(30, 64), paperM); ground.rotation.x = -Math.PI / 2; W.add(ground);
    const gW = GD.w * GD.ppm, gH = GD.d * GD.ppm; const decGeo = new THREE.PlaneGeometry(GD.w, GD.d);
    const decL = new THREE.Mesh(decGeo, tint(new THREE.MeshBasicMaterial({ map: ctex(gW, gH, (g, w, h) => groundDraw(g, w, h, false)), transparent: true, depthWrite: false, toneMapped: false }))); decL.rotation.x = -Math.PI / 2; decL.position.set(GD.x0 + GD.w / 2, .01, GD.z0 + GD.d / 2); W.add(decL);
    const decCM = tint(new THREE.MeshBasicMaterial({ map: ctex(gW, gH, (g, w, h) => groundDraw(g, w, h, true)), alphaMap: waveTex(c), transparent: true, alphaTest: .999, depthWrite: false, toneMapped: false }));
    const decC = new THREE.Mesh(decGeo, decCM); decC.rotation.x = -Math.PI / 2; decC.position.set(GD.x0 + GD.w / 2, .02, GD.z0 + GD.d / 2); decC.renderOrder = .5; decC.visible = false; W.add(decC);
    /* 오려 세운 그림 (늘 나를 바라봐요) */
    const bbs = [];
    const board = (draw, cw, ch, w, h, x, z, o = {}) => { const lt = ctex(cw, ch, (g, W2, H2) => draw(g, W2, H2, false, o.col)), ct = o.noColor ? null : ctex(cw, ch, (g, W2, H2) => draw(g, W2, H2, true, o.col)); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tint(BM(lt))); m.position.set(x, (o.y ?? 0) + h / 2, z); m.renderOrder = 2; (o.parent || W).add(m); if (o.face !== false) bbs.push(m); if (ct) paint({ mesh: m, mat: m.material, lt, ct, x: (o.parent ? o.parent.position.x : 0) + x, z: (o.parent ? o.parent.position.z : 0) + z }); return m; };
    board(drawTree, 400, 506, 3.4, 4.3, -2.0, -7.2); col(-2.0, -7.2, .5);
    board(drawTree2, 256, 384, 2.2, 3.3, 9.4, -6.8); col(9.4, -6.8, .4);
    [[-10.2, -6.4], [10.3, 1.2], [-9.6, 4.6], [6.2, -7.6]].forEach(([x, z]) => board(drawBush, 256, 192, 1.8, 1.35, x, z));
    [[4.5, .6, '#e53935'], [5.0, 1.15, '#fdd835'], [5.6, .5, '#ec407a'], [6.1, 1.25, '#fb8c00'], [-9.3, .25, '#ab47bc'], [-8.7, .6, '#e53935'], [-6.0, .35, '#fdd835']].forEach(([x, z, cc]) => board(drawTulip, 128, 256, .7, 1.4, x, z, { col: cc }));
    const duck = board(drawDuck, 256, 192, 1.0, .75, POND.x + .6, POND.z + .2, { y: -.05 }); col(POND.x, POND.z, 1.3);
    const flies = [['#fb8c00', 5.2, 1.0], ['#7e57c2', -7.2, .9]].map(([cc, x, z]) => board(drawFly, 128, 96, .55, .41, x, z, { col: cc, y: 1.2 }));
    const cloud = board(drawCloud, 512, 300, 5.0, 2.93, MON.x, MON.z - .5, { y: 4.4 });
    /* 해님 (멀리 하늘 왼쪽 위) + 미술관 빛줄기 */
    const sunLT = ctex(256, 256, g => { SEED = 9; sunFace(g, 128, 128, 70, false, false); }), sunCT = ctex(256, 256, g => { SEED = 9; sunFace(g, 128, 128, 70, true, true); });
    const sunS = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunLT, transparent: true, depthWrite: false, toneMapped: false })); sunS.position.set(...SUNP); sunS.scale.set(9, 9, 1); tint(sunS.material); W.add(sunS);
    const sunG = sprite(c, glowTex(c, '255,214,110'), 30, 0); sunG.material.toneMapped = false; sunG.position.set(...SUNP); sunG.visible = false; W.add(sunG);
    const sunOrb = [2.4, 1.6, 1.2, .9, .7, .5].map((sz, k) => { const o = sprite(c, glowTex(c, k ? '255,236,170' : '255,248,220'), sz, 0); o.material.toneMapped = false; o.visible = false; W.add(o); return o; });
    /* 비구름 아래 비·빗방울 고리·눈물 웅덩이 */
    const NR = 240, rainPos = new Float32Array(NR * 6), rainD = []; for (let i = 0; i < NR; i++) rainD.push([MON.x + (rr() - .5) * 4.2, rr() * 4.6, MON.z - .5 + (rr() - .5) * 2.2]);
    const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3)); const rainM = new THREE.LineBasicMaterial({ color: 0x5f5b56, transparent: true, opacity: .8, toneMapped: false });
    const rain = new THREE.LineSegments(rainGeo, rainM); rain.frustumCulled = false; W.add(rain);
    const rips = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(.09, .13, 20), new THREE.MeshBasicMaterial({ color: 0x6b6864, transparent: true, opacity: .5, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.set(MON.x + (rr() - .5) * 3.8, .03, MON.z - .5 + (rr() - .5) * 2.0); m.userData.ph = rr(); W.add(m); return m; });
    const tearP = new THREE.Mesh(new THREE.CircleGeometry(.6, 24), new THREE.MeshBasicMaterial({ color: 0x9ec9ee, transparent: true, opacity: .55, depthWrite: false, toneMapped: false })); tearP.rotation.x = -Math.PI / 2; tearP.scale.set(1.5, .8, 1); tearP.position.set(MON.x - 1.25 * MON.s, .025, MON.z + .75); W.add(tearP);
    /* 회색 괴물 */
    const MO = monster(c); MO.g.position.set(MON.x, 0, MON.z); MO.g.scale.setScalar(MON.s); W.add(MO.g); col(MON.x, MON.z, 1.7);
    const mBT = {}; for (const [k, t] of [['cry', '흑흑… 엉엉…'], ['ask', '나는 누구게?'], ['wait', '해님이 깜깜해…'], ['sun', '색 차례 알려 줘!'], ['wow', '와아아!']]) mBT[k] = bubble(c, t, 2.0).material.map;
    const monB = bubble(c, '흑흑… 엉엉…', 2.0); monB.material.toneMapped = false; monB.position.set(MON.x - 1.0, 2.75, MON.z + .6); W.add(monB);
    /* 하늘의 점선 무지개 자리 */
    const dashM = tint(new THREE.MeshBasicMaterial({ color: 0x45413c, transparent: true, toneMapped: false }));
    const dots = new THREE.Group(); dots.position.set(ARC.x, 0, ARC.z + ARC.dep / 2); W.add(dots);
    for (const R of [ARC.R, ARC.R * ARC.inner]) { const n = Math.round(Math.PI * R / .9); for (let i = 0; i < n; i++) { const t = (i + .25) / n * Math.PI; const d = box(.5, .07, .07, dashM); d.position.set(Math.cos(t) * R, Math.sin(t) * R, 0); d.rotation.z = t + Math.PI / 2; dots.add(d); } }
    for (const k of [-1, 1]) for (let i = 0; i < 2; i++) { const d = box(.4, .07, .07, dashM); d.position.set(k * (ARC.R * ARC.inner + ARC.R * (1 - ARC.inner) * (.25 + i * .5)), .06, 0); dots.add(d); }
    const rbLbl = new THREE.Sprite(new THREE.SpriteMaterial({ map: ctex(512, 192, (g, w, h) => { SEED = 7; g.clearRect(0, 0, w, h); kidText(g, '무지개', w / 2, h / 2, 110, PEN); }), transparent: true, depthWrite: false, toneMapped: false })); rbLbl.scale.set(3.4, 1.27, 1); rbLbl.position.set(ARC.x, ARC.R * (1 + ARC.inner) / 2, ARC.z + .8); tint(rbLbl.material); W.add(rbLbl);
    /* 무지개 (괴물이 변해요) */
    const roadify = (rb, dep) => { const t = ctex(16, 256, (g, w, h) => { RB_COLS.slice().reverse().forEach((cc, i) => { g.fillStyle = '#' + cc.toString(16).padStart(6, '0'); g.fillRect(0, i * h / 7, w, h / 7 + 1); }); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 1 / dep); t.offset.set(0, -(1 - dep) / dep); const rd = new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .45, roughness: .55, transparent: true }); rb.bands[0].material = [rb.bands[0].material, rd]; const vb = rb.bands[6], inM = vb.material.clone(); inM.color.set(0xd1c4e9); inM.emissive.set(0xb39ddb); vb.material = [vb.material, inM]; };
    const RB = rainbowBands(c, ARC.dep, ARC.inner); RB.g.visible = false; RB.bands.forEach(b => b.renderOrder = 3); roadify(RB, ARC.dep); W.add(RB.g);
    const orbs = RB_COLS.map(cc => { const s = sprite(c, glowTex(c, `${cc >> 16 & 255},${cc >> 8 & 255},${cc & 255}`), 1.2, 0); s.material.toneMapped = false; s.visible = false; W.add(s); return s; });
    const stT = starTex(c); const pops = Array.from({ length: 16 }, () => { const s = sprite(c, stT, 1, 0); s.material.toneMapped = false; s.visible = false; s.userData.t = 9; W.add(s); return s; });
    const flash = sprite(c, glowTex(c, '255,255,255'), 1, 0); flash.material.toneMapped = false; flash.visible = false; W.add(flash);
    /* 우리 집 (종이 상자 집) */
    const hg = new THREE.Group(); hg.position.set(HOUSE.x, 0, HOUSE.z); W.add(hg); col(HOUSE.x, HOUSE.z, 2.6);
    const hT = (fn, cw, ch, ...args) => [ctex(cw, ch, (g, w, h) => fn(g, w, h, false, ...args)), ctex(cw, ch, (g, w, h) => fn(g, w, h, true, ...args))];
    const [frL, frC] = hT(drawHouseFront, 512, 330), [sdL, sdC] = hT(drawHouseSide, 384, 330, true), [bkL, bkC] = hT(drawHouseSide, 512, 330, false), [rfL, rfC] = hT(drawRoof, 512, 256), [gbL, gbC] = hT(drawGable, 512, 240), [brL, brC] = hT(drawBrick, 128, 192);
    const hm = (t, k) => tint(new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), k);
    const hMats = [hm(sdL, .9), hm(sdL, .88), hm(bkL, 1), hm(bkL, 1), hm(frL, 1), hm(bkL, .84)];
    const hb = new THREE.Mesh(new THREE.BoxGeometry(HOUSE.w, HOUSE.h, HOUSE.d), hMats); hb.position.y = HOUSE.h / 2; hg.add(hb);
    const ridge = HOUSE.h + 1.5, eaveY = HOUSE.h - .1, ez = HOUSE.d / 2 + .3, rl = Math.hypot(ridge - eaveY, ez);
    const roofM = tint(new THREE.MeshBasicMaterial({ map: rfL, side: THREE.DoubleSide, toneMapped: false }), .96);
    for (const k of [-1, 1]) { const rp = new THREE.Mesh(new THREE.PlaneGeometry(HOUSE.w + .5, rl), roofM); rp.position.set(0, (ridge + eaveY) / 2, k * ez / 2); rp.rotation.x = -k * Math.atan2(ez, ridge - eaveY); hg.add(rp); }
    const gabM = tint(new THREE.MeshBasicMaterial({ map: gbL, transparent: true, alphaTest: .5, side: THREE.DoubleSide, toneMapped: false }), .92);
    for (const k of [-1, 1]) { const gp = new THREE.Mesh(new THREE.PlaneGeometry(HOUSE.d, 1.5), gabM); gp.position.set(k * (HOUSE.w / 2 + .01), HOUSE.h + .75, 0); gp.rotation.y = k * Math.PI / 2; hg.add(gp); }
    const chM = hm(brL, .9); const chim = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.3, .5), chM); chim.position.set(HOUSE.w * .26, HOUSE.h + 1.35, -.55); hg.add(chim);
    const smoke = new THREE.Sprite(new THREE.SpriteMaterial({ map: ctex(128, 256, drawSmoke), transparent: true, depthWrite: false, toneMapped: false })); smoke.scale.set(.8, 1.6, 1); smoke.position.set(HOUSE.w * .26, HOUSE.h + 2.9, -.55); tint(smoke.material); hg.add(smoke);
    [[hMats[0], sdL, sdC], [hMats[1], sdL, sdC], [hMats[4], frL, frC], [hMats[5], bkL, bkC], [roofM, rfL, rfC], [gabM, gbL, gbC], [chM, brL, brC]].forEach(([m, lt, ct], i) => paint({ mesh: i ? null : hg, mat: m, lt, ct, x: HOUSE.x, z: HOUSE.z, py: 2.6 }));
    /* 울타리·잠자리채 */
    const fT = [ctex(512, 192, (g, w, h) => drawFence(g, w, h, false)), ctex(512, 192, (g, w, h) => drawFence(g, w, h, true))];
    for (const [x0, x1] of [[-9.8, -8.4], [-6.4, -4.9]]) { const fm = tint(BM(fT[0])); const f = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, .9), fm); f.position.set((x0 + x1) / 2, .45, -.9); W.add(f); paint({ mesh: null, mat: fm, lt: fT[0], ct: fT[1], x: (x0 + x1) / 2, z: -.9 }); }
    col(-9.1, -.9, .6); col(-5.65, -.9, .7);
    const netG = new THREE.Group(); netG.position.set(-4.7, 0, -.7); W.add(netG);
    const netP = new THREE.Mesh(new THREE.PlaneGeometry(.62, 1.98), tint(BM(ctex(160, 512, drawNet)))); netP.position.set(.12, .97, 0); netP.rotation.set(0, -.3, -.2); netG.add(netP);
    /* 연필 그네 */
    const pencilM = tint(new THREE.MeshBasicMaterial({ color: 0x45413c, toneMapped: false }));
    const swG = new THREE.Group(); swG.position.set(8.0, 0, -2.8); W.add(swG); col(8.0, -2.8, 1.0);
    const swM = tint(new THREE.MeshBasicMaterial({ color: 0x45413c, toneMapped: false }));
    for (const kx of [-1, 1]) for (const kz of [-1, 1]) swG.add(rod(c, [kx * 1.15, 0, kz * .6], [kx * 1.02, 2.42, 0], .05, swM)); swG.add(rod(c, [-1.1, 2.42, 0], [1.1, 2.42, 0], .055, swM));
    const swPiv = new THREE.Group(); swPiv.position.set(0, 2.4, 0); swG.add(swPiv); for (const k of [-1, 1]) swPiv.add(rod(c, [k * .38, 0, 0], [k * .38, -1.85, 0], .02, pencilM));
    const seatM = tint(new THREE.MeshBasicMaterial({ color: 0xf5f3ec, toneMapped: false })); const seat = box(.95, .07, .38, seatM); seat.position.y = -1.88; swPiv.add(seat); seat.add(new THREE.LineSegments(new THREE.EdgesGeometry(seat.geometry), new THREE.LineBasicMaterial({ color: 0x45413c, toneMapped: false })));
    paint({ mesh: null, mat: swM, cc: 0xe53935, x: 8.0, z: -2.8 }); paint({ mesh: swG, mat: seatM, cc: 0xfdd835, x: 8.0, z: -2.8, py: 1.2 });
    /* 미술관으로 이어진 액자 창문 */
    const galA = ctex(512, 374, (g, w, h) => galDraw(g, w, h, 0)), galC = ctex(512, 374, (g, w, h) => galDraw(g, w, h, 1));
    const frG = framed(c, 2.6, 1.9, galA, { col: 0xc9a227, b: .16, d: .12, m: .1, r: .35 }); const frPic = frG.userData.pic; frPic.material = new THREE.MeshBasicMaterial({ map: galA, toneMapped: false });
    frG.add(at(box(2.92, 2.22, .02, M(0x6d4c41, { r: .9 })), 0, 0, -.012)); frG.position.set(FR2.x, FR2.y, FR2.z); frG.rotation.y = Math.PI; W.add(frG); col(-.8, 9.1, .7); col(.8, 9.1, .7);
    for (const k of [-1, 1]) W.add(rod(c, [FR2.x + k * 1.05, 0, FR2.z + .3], [FR2.x + k * .9, FR2.y - .6, FR2.z + .02], .04, pencilM));
    const frGlow = sprite(c, glowTex(c, '255,236,170'), 4.4, 0); frGlow.material.toneMapped = false; frGlow.position.set(FR2.x, FR2.y + .2, FR2.z - .35); frGlow.visible = false; W.add(frGlow);
    /* 무지개 자리 (왼쪽 발) */
    const brG = new THREE.Group(); brG.position.set(ARC.x - ARC.R * (1 + ARC.inner) / 2, 0, ARC.z); W.add(brG); hit(c, brG, 1.8, 2.4, 1.8, 0, 1.2, 0);
    board(drawSign, 256, 192, 1.3, .98, .2, 1.1, { parent: brG, face: false });
    /* ---------- 미술관 앞 광장 (마지막 장면) ---------- */
    const PZ = new THREE.Group(); PZ.position.set(PX, 0, 0); PZ.visible = false; P.add(PZ);
    const eSky = skySphere(c, ctex(1024, 512, eveSkyDraw), 55); eSky.material.toneMapped = false; PZ.add(eSky);
    const skl = new THREE.Mesh(new THREE.CylinderGeometry(46, 46, 16, 64, 1, true), new THREE.MeshBasicMaterial({ map: ctex(2048, 256, skylineDraw), transparent: true, side: THREE.BackSide, depthWrite: false, toneMapped: false, color: 0xc4c8dc })); skl.position.y = 5; skl.renderOrder = -1; PZ.add(skl);
    const pSun = sprite(c, glowTex(c, '255,190,120'), 26, .9); pSun.material.toneMapped = false; pSun.position.set(-48, 4, 14); PZ.add(pSun);
    const pg = new THREE.Mesh(new THREE.CircleGeometry(40, 48), M(0xd6d2cc, { r: .4, map: paverTex(c) })); pg.rotation.x = -Math.PI / 2; PZ.add(pg);
    for (const [x, z, s] of [[1.2, 3.6, 1.4], [-2.6, -1.4, 1.0], [4.8, -2.6, 1.6], [-5.2, 4.2, 1.2], [8, 1.5, 1.1]]) { const pd = new THREE.Mesh(new THREE.CircleGeometry(s, 24), M(0x3a4658, { r: .05, m: .3 })); pd.rotation.x = -Math.PI / 2; pd.scale.set(1, .55, 1); pd.position.set(x, .012, z); PZ.add(pd); }
    const mus = new THREE.Group(); mus.position.set(2, 0, -13); PZ.add(mus); const stoneM = M(0xd9d0be, { r: .85 });
    const facM = new THREE.MeshStandardMaterial({ map: ctex(1024, 384, facadeDraw), roughness: .85 }); mus.add(at(new THREE.Mesh(new THREE.BoxGeometry(26, 9.75, 7), [stoneM, stoneM, stoneM, stoneM, facM, stoneM]), 0, 4.875, 0));
    const winM = new THREE.MeshBasicMaterial({ color: 0xffd28a, toneMapped: false }); for (let i = 0; i < 7; i++) mus.add(at(new THREE.Mesh(new THREE.PlaneGeometry(26 * .075, 5.6), winM), -13 + 26 * (.1 + i * .136), 3.9, 3.52));
    for (let i = 0; i < 6; i++) mus.add(at(cyl(.4, .45, 7.4, M(0xf1ebdf, { r: .7 }), 16), -10 + i * 4, 3.7, 4.4));
    mus.add(at(box(26.4, .9, 1.6, M(0xe6dccb, { r: .8 })), 0, 7.85, 4.4)); for (let i = 0; i < 3; i++) mus.add(at(box(22 - i * 1.2, .2, 1.2, M(0xcfc6b4, { r: .9 })), 0, .1 + i * .2, 5.6 - i * .5));
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.5), new THREE.MeshBasicMaterial({ map: ctex(600, 440, (g, w, h) => myDrawing(g, w, h, 'color')), toneMapped: false })); banner.position.set(-6, 4.6, 4.75); mus.add(banner);
    const bnL = label(c, 3.4, .55, '어린이 그림 잔치', '#6a1b9a', '#fff', 26); bnL.material.toneMapped = false; bnL.position.set(-6, 3.05, 4.76); mus.add(bnL);
    const lampM = M(0x2b2b2b, { r: .5 }), bulbM = new THREE.MeshBasicMaterial({ color: 0xffe0a0, toneMapped: false });
    for (const [x, z] of [[-4.5, -3.2], [7.5, -3.6], [-3.6, 6.4], [7.4, 5.4]]) { PZ.add(at(cyl(.07, .09, 3.6, lampM, 8), x, 1.8, z)); PZ.add(at(sph(.22, bulbM, 12), x, 3.75, z)); }
    for (const [x, z] of [[-4.5, -3.2], [7.5, -3.6]]) { const L = new THREE.PointLight(0xffc27a, 6, 14, 1.3); L.position.set(x, 3.5, z); PZ.add(L); }
    for (const [x, z, s] of [[-9, -6, 1], [13, -6.5, 1.1], [-10, 6, .9], [14, 5, 1], [-14, -1, 1.2]]) { SEED = 300 + Math.round(x * 7); const t = roundTree(c, 4.2 * s, 1.6 * s, 0x5a8f3c); t.position.set(x, 0, z); PZ.add(t); }
    const mom = person(c, { s: 1.08, top: 0xf48fb1, bot: 0x37474f, hair: 0x3e2723, bob: true, shoe: 0x5d4037 }); mom.g.position.set(2.8, 0, -.4); mom.g.rotation.y = Math.atan2(.3 - 2.8, 2.4 + .4); PZ.add(mom.g);
    const umb = new THREE.Group(); umb.add(at(cyl(.016, .016, .95, M(0x5d4037), 6), 0, -.45, 0)); const ucone = new THREE.Mesh(new THREE.ConeGeometry(.1, .72, 10), M(0x1e88e5, { r: .6 })); ucone.rotation.x = Math.PI; ucone.position.y = -.62; umb.add(ucone); umb.position.set(0, -.5, .04); mom.arms[0].add(umb);
    const momT = { a: bubble(c, '여기야~!', 1.9).material.map, b: bubble(c, '무지개 타고 왔구나!', 1.9).material.map };
    const momB = bubble(c, '여기야~!', 1.9); momB.material.toneMapped = false; momB.position.set(2.8, 2.75, -.4); momB.visible = false; PZ.add(momB);
    const sRB = rainbowBands(c, .8, .86); sRB.g.position.set(53.4, -8, -11.8); sRB.g.rotation.y = -1.31; sRB.g.scale.set(22, 22, 1); sRB.bands.forEach((b, i) => { b.material = new THREE.MeshBasicMaterial({ color: RB_COLS[i], transparent: true, opacity: .34, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }); b.renderOrder = -1.5; }); PZ.add(sRB.g);
    const slRB = rainbowBands(c, 1.1, .8); slRB.g.position.set(-6.4, 0, 2.2); slRB.g.scale.set(6, 6, 1); slRB.bands.forEach(b => b.renderOrder = 3); roadify(slRB, 1.1); PZ.add(slRB.g);
    /* 누를 수 있는 것들 */
    obj('frame2', frG, [FR2.x, 7.5], '미술관 액자 창문', 1.7);
    obj('house', hg, [-7.4, -.2], '우리 집', 2.4);
    obj('netpole', netG, [-4.6, .6], '그림 잠자리채', 1.8);
    obj('monster', MO.g, [MON.x, -2.0], '회색 괴물', 2.4);
    obj('swing', swG, [7.0, -.8], '연필 그네', 1.8);
    obj('bridge', brG, [-4.0, -7.0], '무지개 자리', 2.1);
    return { P, W, camR: camera, fade, hemi, amb, dir, tintMs, paperE, PNT, bbs, skyL, skyC, hillL, hillC, decC, decCM, sunS, sunG, sunLT, sunCT, sunOrb, rain, rainM, rainD, rainPos, rainGeo, rips, tearP, MO, mBT, monB, dashM, dots, rbLbl, RB, orbs, pops, flash, hg, netG, swPiv, duck, flies, cloud, frPic, galA, galC, frGlow, PZ, mom, momB, momT, slRB, sRB };
  },
  objects: {
    frame2(a, sel) { if (busy2(a)) return; if (sel && sel !== 'net') { a.wrongItem(); return; }
      if (a.has('net')) { a.take('net'); a.give('realnet', '액자 밖으로 나오자 연필 잠자리채가 진짜 잠자리채로 변했어요! 손잡이가 길어서 높은 곳에도 닿아요.'); }
      else a.toast('액자 창문으로 미술관에 나가요.', 1300);
      a.goRoom(0); },
    house(a, sel) { if (busy2(a)) return; if (sel) { a.wrongItem(); return; } a.done('house'); a.setFlag('houseSeen');
      a.look('🏠 그림 속 우리 집', `<p>1학년 때 그린 <b>우리 집</b>이에요. 창문 두 개에 <b>엄마 얼굴</b>과 <b>내 얼굴</b>을 그려 넣었어요. 지붕은 빨강, 벽은 노랑으로 칠하려고 했는데… 아직 <b>연필 선</b>뿐이에요.</p><p>엄마는 지금쯤 미술관 앞에서 나를 찾고 계실 텐데…</p><p class="small">울타리 끝에 <b>연필로 그린 잠자리채</b>가 기대 있어요. 손잡이가 아주 길어요!</p>`, 'house'); },
    netpole(a, sel) { if (busy2(a)) return; if (a.flag('netpole')) return; if (sel) { a.wrongItem(); return; } a.setFlag('netpole'); const r = a.refsOf(1); if (r) r.netG.visible = false; a.give('net', '연필 선으로 그린 잠자리채예요. 손잡이가 아주 길어서 높은 곳에도 닿겠어요.'); },
    monster(a, sel) { if (busy2(a)) return; if (a.flag('rainbow')) return; if (sel) { a.toast('괴물이 고개를 저어요. “그건 필요 없어. 나한테 필요한 건… 따뜻한 말이랑 햇빛이야.”', 2600); return; }
      const askRiddle = () => a.lock({ type: 'quiz', title: '🌀 괴물의 수수께끼', intro: '<p>괴물이 눈물을 닦고 배시시 웃어요. “고마워… 그럼 내가 누군지 맞혀 볼래?”</p>', qs: [[RIDDLE_Q, ['☁️ 비구름', '🐛 자벌레', '🌈 무지개', '☀️ 해님'], 2]], ok: '딩동댕! 괴물 얼굴이 환해졌어요.',
        onSolve: () => { a.setFlag('riddle'); setTimeout(() => a.look('🌈 회색 괴물의 정체', `<p>괴물이 훌쩍이며 말해요. <b>“맞아, 나는 무지개야.”</b></p><p>“1학년 때 네가 하늘에 <b>점선</b>으로 내 자리만 그려 두고, 색칠을 못 한 채 그림을 냈잖아. 그래서 나는 색깔 옷 없이 <b>회색</b>으로 태어났어.”</p><p>“미술관 그림들한테 색을 하나씩 빌려 먹었는데… 배 속에서 다 <b>섞여서</b> 회색 진흙이 돼 버렸어. 무지개는 <b>비</b>만 온다고 뜨는 게 아니래. <b>해님</b>이 비춰야 일곱 빛깔이 된대.”</p><p>“그런데 그림 밖에 나갔다가 미술관 <b>조명</b>에 머리를 쾅! 조명이 꺾여서 우리 그림 속 해님이 깜깜해졌어. 너무 높아서 나는 못 고쳐…”</p><div class="paper">“참, 그림 속 물건은 <b>액자 밖으로 가지고 나가면 진짜</b>가 돼. 너희 집 울타리에 기대 있는 <b>잠자리채</b>라면 높은 조명에도 닿을 거야!”</div>`, 'monster'), 1300); } });
      if (!a.flag('calm')) { a.lock(Object.assign({ type: 'pick', ok: '괴물이 훌쩍훌쩍… 눈물을 뚝 그쳤어요!', onSolve: () => { a.setFlag('calm'); setTimeout(askRiddle, 1300); } }, COMPLIMENT)); return; }
      if (!a.flag('riddle')) { askRiddle(); return; }
      if (!a.flag('sunup')) { a.toast(a.flag('spot') ? '괴물: “해님 빛이 오고 있어!”' : a.has('realnet') ? '괴물: “진짜 잠자리채다! 액자 밖 미술관에서 꺾인 조명을 그림 쪽으로 돌려 줘!”' : '괴물: “해님이 깜깜해… 잠자리채를 들고 액자 창문으로 나가서 미술관의 꺾인 조명을 돌려 줘!”', 3200); return; }
      a.lock({ type: 'order', title: '🌈 무지개 색 차례', intro: '<p>괴물: “해님이 비춰 주니까 배 속 회색이 반짝반짝 나뉘기 시작했어! 그런데… 무슨 색부터 입어야 하지?”</p><p><b>바깥쪽 띠부터</b> 무지개 색을 차례대로 눌러 알려 줘요. 무지개에 없는 색도 섞여 있어요!</p>', items: RB_SW.map(([k, n, cc]) => ({ k, n, svg: swSVG(cc) })), order: ['r', 'o', 'y', 'g', 'b', 'n', 'p'], ok: '알록달록! 괴물 몸이 일곱 빛깔로 반짝여요!',
        onSolve: () => { a.setFlag('rainbow'); const r = a.refsOf(1); if (r) r.rb = -1.3; } }); },
    swing(a) { if (busy2(a)) return; a.toast('삐걱삐걱… 연필로 그린 그네예요. 지금은 그네 탈 때가 아니에요!', 2400); },
    bridge(a, sel) { if (busy2(a)) return; if (sel) { a.wrongItem(); return; }
      if (a.flag('rainbow')) { a.setFlag('walk'); const r = a.refsOf(1); if (r) r.wk = 0; a.toast('무지개 발에 살짝 올라섰더니… 무지개가 나를 태우고 스르르 올라가요!', 3000); return; }
      a.done('bridge'); a.look('⌒ 하늘의 점선 자리', `<p>하늘에 커다란 반원이 <b>점선</b>으로만 그려져 있어요. 가운데에는 연필로 <b>‘무지개’</b>라고 써 놨어요.</p><p>1학년 때 여기에 무지개를 그리려고 했었나 봐요. 그런데 색칠을 하나도 못 했어요! 발 자리 팻말에도 ‘무지개 자리’라고만 쓰여 있어요.</p>`, 'bridge'); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.W) return; const S = a.S, THREE = a.THREE; const hasS = !!S && typeof S.x === 'number';
    const fresh = r.lastTT === undefined || tt - r.lastTT > .3; r.lastTT = tt;
    if (fresh) { if (!a.flag('r2in')) { a.setFlag('r2in'); r.ar2 = 0; } else r.ar2b = 0; }
    const spot = a.flag('spot'), calm = a.flag('calm'), riddle = a.flag('riddle'), rainbow = a.flag('rainbow'), walk = a.flag('walk'), sunup = a.flag('sunup');
    if (spot && r.sr === undefined) r.sr = sunup ? 40 : 0; if (r.sr !== undefined && r.sr < 40) r.sr += dt;
    if (rainbow && r.rb === undefined) r.rb = 40; if (r.rb !== undefined && r.rb < 40) r.rb += dt;
    if (walk && r.wk === undefined) r.wk = 0; if (r.wk !== undefined) r.wk += dt;
    const sr = r.sr ?? -1, rb = r.rb ?? -9, wk = r.wk ?? -1;
    if (spot && sr < 40) { if (sr > 1.2 && !r.srT) { r.srT = 1; a.toast('그림 속 <b>해님</b>이 반짝! 미술관 조명 빛이 그림 속 해님까지 닿았어요. 비가 오는데 해가 났어요!', 3400); } if (sr > 3.0 && !sunup) a.setFlag('sunup'); }
    const sunU = spot ? sm(sr, .9, 2.2) : 0, colU = rainbow ? sm(rb, 4.0, 6.6) : 0;
    /* 색 바꾸기 (흐린 날 → 해님 → 무지개) */
    const T0 = [.8, .81, .84], T1 = [1, .975, .93]; const tr = mix(mix(T0[0], T1[0], sunU), 1, colU), tg = mix(mix(T0[1], T1[1], sunU), 1, colU), tb = mix(mix(T0[2], T1[2], sunU), 1, colU);
    r.paperE.base.setRGB(mix(1, .88, colU), mix(1, .96, colU), mix(1, .84, colU));
    for (const e of r.tintMs) e.m.color.setRGB(e.base.r * tr * e.k, e.base.g * tg * e.k, e.base.b * tb * e.k);
    r.skyC.visible = colU > .001; r.skyC.material.opacity = colU; r.hillC.visible = colU > .001; r.hillC.material.opacity = colU;
    const waveR = colU * WAVE.D * 1.05; r.decC.visible = colU > .001; r.decCM.alphaTest = clamp(1 - waveR / WAVE.D, .002, .999);
    const popAt = (x, y, z) => { const s = r.pops.find(q => q.userData.t >= .7); if (!s) return; s.userData.t = 0; s.position.set(x, y, z); s.visible = true; };
    for (const p of r.PNT) { if (!p.done && colU > 0 && waveR > Math.hypot(p.x - WAVE.x, p.z - WAVE.z)) { p.done = 1; p.pop = 0; if (p.ct) p.mat.map = p.ct; if (p.cc !== undefined) { const e = r.tintMs.find(t => t.m === p.mat); if (e) e.base.setHex(p.cc); } if (p.mesh && rb < 39) popAt(p.x, p.py ?? p.mesh.position.y + .3, p.z); }
      if (p.mesh && p.pop >= 0 && p.pop < .5) { p.pop += dt; p.mesh.scale.setScalar(p.pop >= .5 ? 1 : 1 + .22 * Math.sin(Math.min(1, p.pop / .45) * Math.PI)); } }
    for (const s of r.pops) { if (s.userData.t < .7) { s.userData.t += dt; const u = Math.min(1, s.userData.t / .7); s.scale.setScalar(.5 + 2.4 * u); s.material.opacity = (1 - u) * .95; s.material.rotation = u * 2; } else s.visible = false; }
    /* 해님·빛줄기 */
    r.sunS.material.map = sunU > .45 ? r.sunCT : r.sunLT; const sb = spot && sr < 40 ? 1 + .35 * Math.sin(Math.PI * clamp((sr - .9) / .7, 0, 1)) : 1; r.sunS.scale.setScalar(9 * sb * (1 + .03 * Math.sin(tt * 2) * sunU));
    r.sunG.visible = sunU > .01; r.sunG.material.opacity = sunU * (.7 + .15 * Math.sin(tt * 1.7)); r.sunS.material.rotation = sunU ? .05 * Math.sin(tt * .8) : 0;
    const orbOn = spot && sr >= 0 && sr < 1.1; r.sunOrb.forEach((o, k) => { const u = clamp((sr - .05 - k * .035) / .9, 0, 1); o.visible = orbOn && u > 0 && u < 1; if (!o.visible) return; const e = u * u * (3 - 2 * u), q = 1 - e, A = [FR2.x, FR2.y + .5, FR2.z - .4], B = SUNP, Cc = [(A[0] + B[0]) / 2, Math.max(A[1], B[1]) + 7, (A[2] + B[2]) / 2]; o.position.set(q * q * A[0] + 2 * q * e * Cc[0] + e * e * B[0], q * q * A[1] + 2 * q * e * Cc[1] + e * e * B[1], q * q * A[2] + 2 * q * e * Cc[2] + e * e * B[2]); o.material.opacity = (k ? .7 : 1) * Math.min(1, u * 6); });
    r.hemi.intensity = .85 + .4 * sunU + .1 * colU; r.dir.intensity = .35 + 1.6 * sunU; r.amb.intensity = .35 + .1 * sunU;
    /* 비·빗방울 */
    const rainA = rainbow ? 1 - sm(rb, 3.6, 4.8) : 1; r.rain.visible = rainA > .01;
    if (r.rain.visible) { r.rainM.opacity = .8 * rainA; const pa = r.rainPos; r.rainD.forEach((d, i) => { d[1] -= 6.5 * dt; if (d[1] < 0) d[1] += 4.6; const j = i * 6; pa[j] = d[0]; pa[j + 1] = d[1]; pa[j + 2] = d[2]; pa[j + 3] = d[0] - .03; pa[j + 4] = d[1] + .34; pa[j + 5] = d[2]; }); r.rainGeo.attributes.position.needsUpdate = true; }
    r.rips.forEach(m => { const u = (tt * .9 + m.userData.ph) % 1; m.visible = rainA > .01; m.scale.setScalar(1 + u * 4); m.material.opacity = .5 * (1 - u) * rainA; });
    r.tearP.visible = !rainbow || rb < 1; r.tearP.scale.set(1.5 * (calm ? .6 : 1), .8 * (calm ? .6 : 1), 1);
    /* 괴물 */
    const MO = r.MO, showMon = !rainbow || rb < 1.0; MO.g.visible = showMon;
    if (showMon) { const crying = !calm; const fl = calm && !rainbow ? .06 * Math.sin(tt * 1.6) : 0; const sq = rainbow ? 1 - .16 * sm(rb, 0, .9) : 1;
      MO.body.scale.set(1 + fl + (1 - sq) * .6, (1 - fl) * sq, 1); MO.g.position.y = crying ? Math.max(0, .02 * Math.sin(tt * 9)) : Math.max(0, .04 * Math.sin(tt * 2.4));
      MO.tears.forEach((t, i) => { t.visible = crying; if (crying) { const u = (tt * 1.3 + i * .5) % 1; t.position.y = -.05 - u * .3; t.material.opacity = .85 * (1 - u); } });
      MO.mouth.rotation.z = calm ? Math.PI : 0; MO.mouth.position.y = calm ? -.1 : -.07;
      MO.eyes.forEach((E, i) => { E.brow.rotation.z = (i ? -1 : 1) * (crying ? .35 : .05); E.e.scale.y = Math.sin(tt * .9 + i * .03) > .985 ? .15 : 1; });
      if (r.camR) { const lp = MO.face.worldToLocal((r._v || (r._v = new THREE.Vector3())).copy(r.camR.position)); const L = lp.length() || 1; MO.eyes.forEach(E => E.pu.position.set(clamp(lp.x / L * .07, -.05, .05), clamp(lp.y / L * .07, -.05, .05) - .01, .1)); }
      const gl = rainbow ? sm(rb, 0, .9) : 0; if (gl > 0) { MO.mm.emissive.setRGB(1, 1, 1); MO.mm.emissiveIntensity = gl * 1.2; } else if (sunup) { MO.mm.emissive.setHSL((tt * .15) % 1, .8, .5); MO.mm.emissiveIntensity = .1 + .05 * Math.sin(tt * 3); } else MO.mm.emissiveIntensity = 0; }
    let mb = null; if (showMon && !rainbow) { if (!calm) mb = Math.sin(tt * 1.3) > -.3 ? 'cry' : null; else if (!riddle) mb = Math.sin(tt * 1.1) > .2 ? 'ask' : null; else if (!sunup) mb = Math.sin(tt * .9) > .3 ? 'wait' : null; else mb = Math.sin(tt * 1.2) > 0 ? 'sun' : null; }
    if (rainbow && rb > -.3 && rb < 1.0) mb = 'wow'; r.monB.visible = !!mb; if (mb) { r.monB.material.map = r.mBT[mb]; r.monB.position.y = 2.75 + .05 * Math.sin(tt * 3); }
    /* 괴물 → 무지개 */
    r.flash.visible = false;
    if (rainbow) { if (rb > .7 && rb < 1.6) { const u = (rb - .7) / .9; r.flash.visible = true; r.flash.position.set(MON.x, 1.2, MON.z + .5); r.flash.scale.setScalar(1 + 9 * Math.sin(u * Math.PI)); r.flash.material.opacity = Math.sin(u * Math.PI); }
      r.RB.g.visible = rb >= 1.0;
      if (rb >= 1.0) { const u = sm(rb, 1.0, 3.6), Rc = mix(2.1, ARC.R, u); r.RB.g.position.set(mix(MON.x, ARC.x, u), Math.sin(u * Math.PI) * 1.2, mix(MON.z, ARC.z, u)); r.RB.g.scale.set(Rc, Rc, mix(.8, 1, u)); r.RB.g.rotation.z = .08 * Math.sin(u * Math.PI * 3) * (1 - u); const ei = .45 + .8 * (1 - sm(rb, 3.0, 4.6)) + (walk ? .15 : 0); r.RB.bands.forEach(b => { (Array.isArray(b.material) ? b.material : [b.material]).forEach(m => { m.emissiveIntensity = ei; }); }); }
      if (rb > 3.5 && !r.arcPop) { r.arcPop = 1; if (rb < 39) for (let i = 0; i < 9; i++) { const t = (i + .5) / 9 * Math.PI; popAt(ARC.x + Math.cos(t) * ARC.R * .93, Math.sin(t) * ARC.R * .93, ARC.z + .8); } } }
    const dotA = rainbow ? 1 - sm(rb, 2.8, 3.6) : 1; r.dashM.opacity = dotA; r.dots.visible = dotA > .01; r.rbLbl.material.opacity = dotA; r.rbLbl.visible = dotA > .01;
    if (rainbow) { const u = sm(rb, 5.0, 8.0); r.cloud.position.set(MON.x + 2.5 * u, 5.865 + 2.5 * u, MON.z - .5 - 3 * u); if (rb > 5) r.cloud.scale.setScalar(1 - .35 * u); }
    /* 일곱 빛깔 구슬이 미술관으로 */
    if (rainbow && rb > 5.8 && rb < 8.6) r.orbs.forEach((o, i) => { const u = clamp((rb - 5.9 - i * .12) / 1.6, 0, 1); o.visible = u > 0 && u < 1; if (!o.visible) return; const th = Math.PI / 2 + (i - 3) * .08, rr0 = ARC.R * (1 - (i + .5) / 7 * (1 - ARC.inner)); const p0 = [ARC.x + Math.cos(th) * rr0, Math.sin(th) * rr0, ARC.z + .8], p2 = [FR2.x, FR2.y, FR2.z - .1], cc = [(p0[0] + p2[0]) / 2 + (i - 3) * .6, 13, (p0[2] + p2[2]) / 2]; const e = u * u * (3 - 2 * u), q = 1 - e; o.position.set(q * q * p0[0] + 2 * q * e * cc[0] + e * e * p2[0], q * q * p0[1] + 2 * q * e * cc[1] + e * e * p2[1], q * q * p0[2] + 2 * q * e * cc[2] + e * e * p2[2]); o.material.opacity = Math.min(1, u * 5) * (1 - sm(u, .85, 1)); o.scale.setScalar(1.1 + .4 * Math.sin(tt * 12 + i)); });
    else r.orbs.forEach(o => { o.visible = false; });
    const galDone = rainbow && rb > 7.9; r.frPic.material.map = galDone ? r.galC : r.galA;
    const fFl = rainbow && rb > 7.4 && rb < 8.8; r.frGlow.visible = fFl || (spot && !galDone); r.frGlow.material.opacity = fFl ? Math.sin(clamp((rb - 7.4) / 1.4, 0, 1) * Math.PI) : .3 + .1 * Math.sin(tt * 2);
    if (rainbow && rb > 9.0 && !a.flag('rbLook')) { a.setFlag('rbLook'); a.look('🌈 무지개가 떴어요!', `<p>회색 괴물이 일곱 빛깔 <b>무지개</b>가 되어 하늘의 점선 자리에 쏙 들어갔어요! 우리 동네에도 색깔이 알록달록 번졌어요.</p><p>무지개가 빌려 먹었던 색깔 구슬 일곱 개는 액자 창문을 지나 <b>미술관 그림들</b>에게 돌아갔어요.</p><div class="paper">비가 그친 뒤 <b>해님</b>이 비추면 빗방울 사이로 햇빛이 나뉘어 <b>빨·주·노·초·파·남·보</b> 무지개가 떠요.</div><p>무지개: “이제 나를 밟고 건너가! 그림 밖, 엄마가 기다리는 곳까지 데려다줄게.” 무지개 <b>왼쪽 발(무지개 자리)</b>로 가 봐요.</p>`, 'rainbow'); }
    /* 살아 있는 그림 */
    const cp = r.camR ? r.camR.position : null; const ccx = cp ? cp.x : (hasS ? S.x : 0), ccz = cp ? cp.z : (hasS ? S.z : 5);
    for (const m of r.bbs) m.rotation.y = Math.atan2(ccx - m.position.x, ccz - m.position.z);
    r.duck.position.set(POND.x + .6 + .4 * Math.sin(tt * .4), .325 + .03 * Math.sin(tt * 2.2), POND.z + .2 + .2 * Math.sin(tt * .3));
    r.flies.forEach((f, i) => { const t = tt * .6 + i * 3, bx = i ? -7.2 : 5.2, bz = i ? .9 : 1.0; f.position.set(bx + Math.sin(t) * 1.2, 1.4 + .3 * Math.sin(t * 2.3), bz + Math.sin(t * 1.3) * .8); f.scale.x = .35 + .65 * Math.abs(Math.sin(tt * 9 + i)); });
    r.swPiv.rotation.x = .22 * Math.sin(tt * 1.4);
    /* 반짝이 */
    if (!walk) { const want = (id, w) => { if (a.flag('done:' + id) === w) a.setFlag('done:' + id, !w); };
      want('frame2', a.has('net') && !spot); want('monster', !rainbow && (!riddle || sunup)); want('bridge', rainbow && rb > 9); }
    /* 카메라 */
    let cam = null, lift = 0, fadeV = 0, direct = null;
    if (r.ar2 !== undefined && r.ar2 < 1.6) { r.ar2 += dt; const e = r.ar2, u = sm(e, 0, 1.15), b = Math.sin(sm(e, 1.0, 1.5) * Math.PI) * .12; cam = { x: 0, z: 5.6, yaw: 0, pitch: mix(-1.0, -.05, sm(e, .3, 1.3)) }; lift = mix(6.5, 0, u) - b; fadeV = 1 - sm(e, 0, .6); }
    else if (r.ar2b !== undefined && r.ar2b < .6) { r.ar2b += dt; fadeV = 1 - sm(r.ar2b, 0, .55); }
    if (!cam && spot && sr >= 0 && sr < 2.7 && hasS) { if (!r.sr0) r.sr0 = { yaw: S.yaw, pitch: S.pitch }; const b = sm(sr, .15, 1.0); const ty = yawTo(SUNP[0] - S.x, SUNP[2] - S.z), tp = Math.min(.5, Math.atan2(SUNP[1] - 1.45, Math.hypot(SUNP[0] - S.x, SUNP[2] - S.z))); cam = { x: S.x, z: S.z, yaw: lerpA(r.sr0.yaw, ty, b), pitch: mix(r.sr0.pitch, tp, b) }; }
    if (rainbow && rb >= 0 && rb < 8.9 && !walk) { if (!r.rb0) r.rb0 = { x: hasS ? S.x : MON.x, z: hasS ? S.z : -2.0 }; const m1 = sm(rb, .2, 2.6), px = mix(r.rb0.x, 2.6, m1), pz = mix(r.rb0.z, 7.2, m1), lt = sm(rb, .4, 3.4); const tx = mix(MON.x, ARC.x, lt), ty = mix(1.2, 4.6, lt), tz = mix(MON.z, ARC.z, lt);
      let yaw = yawTo(tx - px, tz - pz), pitch = Math.atan2(ty - 1.45, Math.hypot(tx - px, tz - pz)); const tb = sm(rb, 6.2, 7.6); if (tb > 0) { const fy = yawTo(FR2.x - px, FR2.z - pz), fp = Math.atan2(FR2.y - 1.45, Math.hypot(FR2.x - px, FR2.z - pz)); yaw = lerpA(yaw, fy, tb); pitch = mix(pitch, fp, tb) + Math.sin(tb * Math.PI) * .45; } cam = { x: px, z: pz, yaw, pitch }; }
    if (walk) { const e = wk;
      if (!r.wkInit) { r.wkInit = 1; for (const id of ['parrot', 'panel', 'cctv', 'guide', 'sculpt', 'case', 'kidsboard', 'gray', 'spot', 'door', 'umbrella', 'craft', 'frame2', 'house', 'netpole', 'monster', 'swing', 'bridge']) a.done(id); r.wk0 = { x: hasS ? S.x : -4, z: hasS ? S.z : -7, yaw: hasS ? S.yaw : -1.6, pitch: hasS ? S.pitch : 0 }; }
      for (const h of heroesOf(r)) h.visible = false;
      const Cx = ARC.x, Cz = ARC.z + .15, RR = ARC.R + 1.3, th0 = Math.PI - .35, th1 = .95, Y0 = -Math.PI / 2 - .15; let p, yaw, pitch;
      if (e < 1.3) { const u = sm(e, 0, 1.3); p = [mix(r.wk0.x, Cx + Math.cos(th0) * RR, u), mix(1.45, Math.sin(th0) * RR, u), mix(r.wk0.z, Cz, u)]; yaw = lerpA(r.wk0.yaw, Y0, u); pitch = mix(r.wk0.pitch, .4, u); }
      else if (e < 7.2) { const u = sm(e, 1.3, 7.2), th = mix(th0, th1, u); p = [Cx + Math.cos(th) * RR, Math.sin(th) * RR, Cz]; const look = sm(e, 3.4, 4.6) * (1 - .5 * sm(e, 5.2, 6.4)); yaw = Y0 - (Math.PI / 2 - .35) * look; pitch = clamp((th - Math.PI / 2) * .8, -.5, .45) * (1 - look) - .62 * look; fadeV = sm(e, 6.5, 7.2); }
      else { const e2 = e - 7.2;
        if (!r.pz) { r.pz = 1; r.PZ.visible = true; r.W.visible = false; for (const o of [r.skyL, r.skyC, r.hillL, r.hillC]) o.visible = false; r.hemi.color.set(0xffe6cf); r.hemi.groundColor.set(0x6d6a75); r.dir.color.set(0xffcf9a); r.dir.position.set(PX - 30, 9, 12); r.dir.target.position.set(PX, 0, 0); }
        r.hemi.intensity = 1.0; r.amb.intensity = .4; r.dir.intensity = 2.4; for (const o of [r.skyC, r.hillC]) o.visible = false;
        const u = sm(e2, 0, 3.2), th = mix(Math.PI / 2 + .2, .12, u), SR = 6 + 1.2; p = [PX - 6.4 + Math.cos(th) * SR, Math.sin(th) * SR + .2, 2.65]; const v = sm(e2, 3.0, 4.0); p = [mix(p[0], PX + .3, v), mix(p[1], 1.45, v), mix(p[2], 2.4, v)];
        yaw = lerpA(-Math.PI / 2, yawTo(PX + 2.8 - p[0], -.4 - p[2]), sm(e2, 1.8, 4.0)); pitch = mix(clamp(th - Math.PI / 2, -.5, .5) * .7, -.02, sm(e2, 2.6, 4.0)); fadeV = 1 - sm(e2, 0, .8);
        const so = 1 - sm(e2, 4.4, 6.0); r.slRB.bands.forEach(b => { (Array.isArray(b.material) ? b.material : [b.material]).forEach(m => { m.opacity = so; }); b.visible = e2 < 6.0; });
        const wv = Math.sin(tt * 7); r.mom.arms[1].rotation.z = 2.5 + .35 * wv; r.mom.arms[0].rotation.x = -.25; r.mom.head.rotation.z = .08 * Math.sin(tt * 1.6);
        r.momB.visible = e2 > 2.0 && e2 < 9; if (r.momB.visible) r.momB.material.map = e2 < 5.2 ? r.momT.a : r.momT.b;
        if (e2 > 4.0 && !r.landT) { r.landT = 1; a.toast('사뿐! 무지개 미끄럼틀 끝은 <b>해님 미술관 앞 광장</b>이에요. 엄마가 우산을 든 채 손을 흔들어요. “어머, 우리 꼬마 화가! 하늘에서 무지개를 타고 내려왔니?”', 4400); }
        if (e2 > 8.8 && !r.won) { r.won = 1; a.win(); } }
      direct = { p, yaw, pitch }; }
    if (direct) { const C = r.camR; if (hasS) { S.x = 9.6; S.z = 8.6; } if (C) { C.position.set(direct.p[0], direct.p[1], direct.p[2]); C.rotation.set(direct.pitch, direct.yaw, 0); } r.cam = { x: direct.p[0], z: direct.p[2], y: direct.p[1], yaw: direct.yaw, pitch: direct.pitch }; }
    else camApply(r, a, cam, lift);
    fadeTo(r, fadeV);
    /* 종이 하늘·언덕은 나를 따라와요 */
    const cq = r.camR ? r.camR.position : null; if (cq && !r.pz) { r.skyL.position.set(cq.x, 0, cq.z); r.skyC.position.set(cq.x, 0, cq.z); r.hillL.position.set(cq.x, 3.5, cq.z); r.hillC.position.set(cq.x, 3.5, cq.z); }
  },
};
export default {
  id: 'g2-gallery-3d', title: '미술관에서 사라진 색깔', emoji: '🎨', subtitle: '2학년 · 수학 · 국어 · 통합', grade: 2, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#1a1f33', panel: 'rgba(24,30,58,.93)', box1: '#8e24aa', box2: '#5e1780', line: 'rgba(255,213,79,.45)' },
  story: '<p>토요일 오후, 엄마랑 <b>해님 미술관</b> ‘어린이 그림 잔치’에 왔어요. 1학년 때 그린 내 그림도 걸렸대요! 그런데 아무리 찾아도 내 그림이 안 보여요.</p><p>엄마가 주차장에 우산을 가지러 간 사이 그림을 찾아 큰 전시실을 돌아다니다가… <b>6시</b>! 철컥, 문이 잠기고 불이 꺼졌어요. 그런데 이상해요. 걸려 있는 명화마다 <b>색깔이 하나씩</b> 사라졌어요! 바닥에는 <b>회색 발자국</b>이 찍혀 있고요.</p><p>누가 색깔을 가져갔을까요? 사라진 색깔을 찾고 미술관을 빠져나가요! 물건을 찾으면 소지품에서 골라 쓸 수 있어요.</p>',
  winText: '<p>무지개 미끄럼틀 끝에서 <b>엄마</b>가 손을 흔들며 기다리고 있었어요. 비가 그친 저녁 하늘에는 <b>진짜 무지개</b>가 떴고, 미술관 현관에는 알록달록하게 완성된 내 그림 「비 온 뒤 우리 동네」가 걸렸어요!</p><p>색깔 도둑 <b>회색 괴물</b>의 정체는 1학년 때 내가 점선으로 자리만 그려 두고 색칠하지 못한 <b>무지개</b>였고, 아무리 찾아도 없던 내 그림은 바로 구석에 걸린 <b>회색 그림</b>이었어요. 🌈🎨</p>',
  titles: ['🏆 최고의 꼬마 화가', '🌈 무지개 친구', '🎨 색깔 탐정', '🖼️ 미술관 손님'],
  items: {
    brush: { n: '마법 붓', e: '🖌️', d: '끝이 금빛으로 반짝이는 붓이에요. 그림 액자를 톡톡 두드리면 그림 속으로 들어갈 수 있대요.' },
    net: { n: '그림 잠자리채', e: '✏️', d: '그림 속 우리 집 울타리에 기대 있던, 연필 선으로 그린 잠자리채예요. 그림 밖으로 가지고 나가면 진짜가 된대요.' },
    realnet: { n: '진짜 잠자리채', e: '🥅', d: '액자 밖으로 나오자 진짜가 된 잠자리채예요. 손잡이가 길어서 높은 곳에도 닿아요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
