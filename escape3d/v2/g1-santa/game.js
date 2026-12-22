/* 1학년 「산타 우체국의 사라진 편지」 — 방 2개 (산타 우체국 큰 홀 ↔ 순록 마당 자유 왕래 → 산타 썰매 비행 한 방향)
   크리스마스 이브 밤, 산타 할아버지께 쓴 편지를 빨간 우체통에 넣었더니 우체통이 “냠!” 하고 나까지 삼켰어요.
   떨어진 곳은 눈 덮인 산타 마을 우체국 큰 홀(높은 천장·네모 채광창 아래 트리·편지 분류 벽·벽난로·사물함·요정 간식 창고).
   요정 우체부 방울이: “세계 어린이 편지가 한 통도 없이 사라졌어요! 썰매는 밤 12시에 떠나야 하는데, 뒷마당에서 괴물 소리가 나요…”
   우체국 홀: 찢어진 내 편지 조각을 편지 차례대로 → 사물함(봉투마다 우표 10장 만들기) → 우체부 가방을 메고 빨간 우체통 미끄럼관을 타고 순록 마당으로!
   순록 마당(언덕 위 눈 마당): 썰매 위 꿈틀거리는 ‘담요 괴물’과 벽에 비친 커다란 그림자, 배고픈 순록들, 썰매 길 안내판. 뒷문 빗장을 풀면 홀과 마당을 마음대로 오가요.
   반전 ① 괴물 = 어린이 편지를 한 통도 빼지 않고 다 읽으려고 바구니째 썰매로 가져가 읽다 잠든 산타 할아버지 (코 고는 소리 “드르렁~”)
   반전 ② 우체통이 나까지 데려온 까닭 = 내 편지 끝인사 “할아버지도 감기 조심하세요!” — 남을 걱정해 주는 고운 마음
   탈출: 순록 여섯 마리를 썰매에 매고 짝수 번지 편지를 자루에 담아, 산타 썰매를 타고 출발 문을 지나 하늘로 → 골짜기 마을 큰 트리를 한 바퀴 → 커다란 달 앞을 지나 → 눈꽃길 24 우리 집 앞에 사뿐!
   교과: 수학(10이 되는 더하기 / 세 수의 덧셈 4+6+3 / 짝수와 홀수 / 위·오른쪽으로 한 칸씩 길 찾기) · 국어(편지의 차례: 받는 사람 → 첫인사 → 하고 싶은 말 → 끝인사·쓴 사람) · 통합(겨울: 크리스마스, 고마운 마음 나누기) */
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
/* ---------- A22 공용: 밤하늘·요정·순록·산타·썰매·선물·줄전구·눈 ---------- */
const DOTT = { t: null };
const DOT = c => DOTT.t || (DOTT.t = c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.3, 'rgba(255,255,255,.85)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }));
function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
/* 밤하늘(오로라·별) — u=.75 가 북쪽(-z), .5 가 동쪽(+x) */
function skyNight(c, o = {}) {
  return c.ctex(2048, 1024, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h * .5); gr.addColorStop(0, '#040918'); gr.addColorStop(.5, '#0b1a3c'); gr.addColorStop(.82, '#173764'); gr.addColorStop(1, '#2d5a82'); g.fillStyle = gr; g.fillRect(0, 0, w, h * .5);
    const lg = g.createLinearGradient(0, h * .5, 0, h); lg.addColorStop(0, '#2b4a68'); lg.addColorStop(.12, '#1b2f4a'); lg.addColorStop(1, '#0b1424'); g.fillStyle = lg; g.fillRect(0, h * .5, w, h * .5);
    for (let i = 0; i < 1100; i++) { const y = rr() * h * .47; const a = .25 + rr() * .75 * (1 - y / (h * .55)); g.fillStyle = `rgba(255,255,${215 + rr() * 40 | 0},${a})`; const s = rr() < .05 ? 2.6 : rr() < .3 ? 1.7 : 1.1; g.fillRect(rr() * w, y, s, s); }
    g.globalCompositeOperation = 'lighter';
    const band = (u0, u1, yc, amp, len, col, ph) => { const x0 = u0 * w, x1 = u1 * w; for (let x = x0; x < x1; x += 2) { const t = (x - x0) / (x1 - x0); const env = Math.sin(t * Math.PI); const y = h * (yc + amp * Math.sin(t * 9 + ph) + amp * .5 * Math.sin(t * 23 + ph * 2)); const L = h * len * (.45 + .55 * Math.abs(Math.sin(t * 61 + ph))) * env; const a = .26 * env * (.55 + .45 * Math.abs(Math.sin(t * 37 + ph * 3)));
      const lgA = g.createLinearGradient(0, y - L, 0, y + 6); lgA.addColorStop(0, `rgba(${col[1]},0)`); lgA.addColorStop(.55, `rgba(${col[1]},${a * .5})`); lgA.addColorStop(.9, `rgba(${col[0]},${a})`); lgA.addColorStop(1, `rgba(${col[0]},0)`); g.fillStyle = lgA; g.fillRect(x, y - L, 2.4, L + 6); } };
    (o.aurora || [[.5, 1.0, .33, .035, .16, ['110,255,180', '90,200,255'], 1], [.58, .92, .28, .03, .12, ['150,255,200', '190,130,255'], 4], [.02, .2, .36, .02, .08, ['110,255,190', '120,170,255'], 2]]).forEach(b => band(...b));
    g.globalCompositeOperation = 'source-over';
    const hz = g.createLinearGradient(0, h * .44, 0, h * .52); hz.addColorStop(0, 'rgba(70,110,150,0)'); hz.addColorStop(1, 'rgba(70,110,150,.55)'); g.fillStyle = hz; g.fillRect(0, h * .44, w, h * .08);
  });
}
function moonTex(c) { return c.ctex(256, 256, (g, w) => { const r = g.createRadialGradient(128, 128, 40, 128, 128, 128); r.addColorStop(0, 'rgba(255,250,225,1)'); r.addColorStop(.4, 'rgba(255,248,215,1)'); r.addColorStop(.43, 'rgba(255,240,200,.55)'); r.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); g.fillStyle = 'rgba(205,200,180,.35)'; for (const [x, y, s] of [[105, 100, 18], [150, 140, 12], [120, 155, 9], [160, 95, 8], [95, 140, 7]]) { g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); } }); }
/* 줄전구 (색마다 Points 하나) */
function sag(a, b, n, d) { const p = []; for (let i = 0; i <= n; i++) { const t = i / n; p.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - d * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]); } return p; }
function bulbs(c, pts, cols, size = .16) { const { THREE } = c; return cols.map((cc, ci) => { const arr = []; pts.forEach((p, i) => { if (i % cols.length === ci) arr.push(p[0], p[1], p[2]); }); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); return new THREE.Points(geo, new THREE.PointsMaterial({ color: cc, size, map: DOT(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); }); }
function wireLine(c, pts, col = 0x2e3b2e) { const { THREE } = c; const geo = new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(...p))); return new THREE.Line(geo, new THREE.LineBasicMaterial({ color: col })); }
/* 내리는 눈 */
function snowFall(c, n, cx, cz, hw, hd, h, size = .1, y0 = 0) { const { THREE } = c; const arr = new Float32Array(n * 3); for (let i = 0; i < n; i++) { arr[i * 3] = cx + (rr() * 2 - 1) * hw; arr[i * 3 + 1] = y0 + rr() * h; arr[i * 3 + 2] = cz + (rr() * 2 - 1) * hd; } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(arr, 3)); const P = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size, map: DOT(c), transparent: true, depthWrite: false, opacity: .9 })); P.userData = { cx, cz, hw, hd, h, y0 }; P.frustumCulled = false; return P; }
function snowStep(P, dt, tt) { const a = P.geometry.attributes.position, d = P.userData; for (let i = 0; i < a.count; i++) { let y = a.getY(i) - dt * (.55 + (i % 7) * .07); let x = a.getX(i) + Math.sin(tt * .8 + i) * dt * .25; if (y < d.y0) y += d.h; if (x > d.cx + d.hw) x -= d.hw * 2; else if (x < d.cx - d.hw) x += d.hw * 2; a.setXY(i, x, y); } a.needsUpdate = true; }
/* 말풍선·소리 글씨 */
function bubble(c, txt, w = 1.4, o = {}) { const { THREE } = c; const tex = c.ctex(512, 256, (g, W, H) => { g.clearRect(0, 0, W, H); if (!o.bare) { g.fillStyle = o.bg || 'rgba(255,255,255,.93)'; rrect(g, 10, 10, W - 20, H - 60, 50); g.fill(); g.beginPath(); g.moveTo(W * .42, H - 52); g.lineTo(W * .5, H - 8); g.lineTo(W * .58, H - 52); g.fill(); g.strokeStyle = o.line || '#6d4c41'; g.lineWidth = 6; rrect(g, 10, 10, W - 20, H - 60, 50); g.stroke(); }
    if (o.bare) { g.font = `${o.size || 110}px Jua, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 14; g.strokeStyle = o.line || '#2b1d3a'; g.strokeText(txt, W / 2, H / 2); g.fillStyle = o.col || '#fff3c4'; g.fillText(txt, W / 2, H / 2); }
    else { TXT(g, txt, W / 2, (H - 50) / 2 + 6, o.size || 84, o.col || '#4e342e'); g.lineWidth = 3; g.strokeStyle = o.col || '#4e342e'; g.strokeText && g.strokeText(txt, W / 2, (H - 50) / 2 + 6); } });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); sp.scale.set(w, w / 2, 1); sp.renderOrder = 5; return sp; }
/* 선물 상자 */
function gift(c, w, h, d, col, rib) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const bm = M(col, { r: .55 }), rm = M(rib, { r: .35, m: .25 }); g.add(at(box(w, h, d, bm), 0, h / 2, 0)); const rw = Math.min(.08, Math.min(w, d) * .16); g.add(at(box(w + .012, h + .012, rw, rm), 0, h / 2, 0)); g.add(at(box(rw, h + .012, d + .012, rm), 0, h / 2, 0));
  for (const k of [-1, 1]) { const lp = new THREE.Mesh(new THREE.TorusGeometry(Math.min(w, d) * .13, .022, 6, 14), rm); lp.position.set(k * Math.min(w, d) * .11, h + .035, 0); lp.rotation.set(0, Math.PI / 2, k * .5); g.add(lp); } return g; }
/* 요정 */
function elf(c, o = {}) {
  const { THREE, M, sph, at } = c;
  const p = person(c, { s: o.s || .62, top: o.top ?? 0x2e7d32, bot: o.bot ?? 0xc62828, shoe: 0x1b5e20, hair: o.hair ?? 0x8d5524, skin: 0xffdcc2, buttons: true, pony: o.pony });
  const H = p.head;
  const band = new THREE.Mesh(new THREE.TorusGeometry(.17, .045, 8, 22), M(0xffffff, { r: .95 })); band.position.set(0, .12, -.01); band.rotation.x = Math.PI / 2; H.add(band);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(.17, .44, 18), M(o.hat ?? 0xd32f2f, { r: .7 })); cone.position.set(0, .33, -.06); cone.rotation.x = -.38; H.add(cone);
  H.add(at(sph(.05, M(0xffd54f, { r: .3, m: .5, e: 0x6a4a00, ei: .45 }), 10), 0, .53, -.14));
  for (const k of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.05, .17, 8), M(0xffd0b4, { r: .8 })); e.position.set(k * .19, .02, -.01); e.rotation.z = -k * 1.2; H.add(e); }
  const col = new THREE.Mesh(new THREE.ConeGeometry(.3, .14, 10, 1, true), M(o.collar ?? 0xd32f2f, { r: .7, side: THREE.DoubleSide })); col.position.set(0, .8 + .62 - .02, 0); p.inner.add(col);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; p.inner.add(at(sph(.022, M(0xffd54f, { r: .3, m: .5 }), 6), Math.sin(a) * .29, 1.33, Math.cos(a) * .29)); }
  return p;
}
/* 순록 — 앞이 +z, 바닥 y=0. pose(1)=서기, pose(0)=눕기 */
/* 블렌더 모델 (파일이 없으면 예전 도형) */
const geoOf = (c, m, k) => { let q = null; const o = c.byName(m, k); o && o.traverse(z => { if (!q && z.isMesh) q = z.geometry; }); return q; };
function reindeer(c, o = {}) { const dm = c.MD && c.MD('deer'); if (!dm) return reindeerOld(c, o);
  const { THREE, M, sph, at } = c, s = o.s || 1, g = new THREE.Group(), R = new THREE.Group(); R.scale.setScalar(s); g.add(R);
  const vm = M(0xffffff, { r: .95 }).clone(); vm.vertexColors = true; const mk = (k, mat) => new THREE.Mesh(mat ? geoOf(c, dm, k) : c.tint(geoOf(c, dm, k), o.col ?? 0x8d5a3b, o.light ?? 0xeadbc4), mat || vm);
  const B = new THREE.Group(); B.position.y = 1.0; R.add(B); B.add(mk('rBody'));
  const N = new THREE.Group(); N.position.set(0, .16, .5); B.add(N); N.add(mk('rNeck'));
  const Hd = new THREE.Group(); Hd.position.set(0, .54, .26); N.add(Hd); Hd.add(mk('rHead')); Hd.add(mk('rEye', M(0x111111, { r: .15 }))); Hd.add(mk('rHL', new THREE.MeshBasicMaterial({ color: 0xffffff }))); Hd.add(mk('rNose', M(o.nose ?? 0x2b1d16, { r: .35 })));
  const A = o.antler ?? 1, ant = M(o.antCol ?? 0xdcc6a2, { r: .8 }); if (A > 0) { const an = mk('rAnt', ant); an.scale.setScalar(A * .92); Hd.add(an); } else for (const k of [-1, 1]) Hd.add(at(sph(.045, ant, 8), k * .08, .15, -.03));
  const colr = new THREE.Mesh(new THREE.TorusGeometry(.165, .034, 8, 22), M(o.collar ?? 0xc62828, { r: .6 })); colr.position.set(0, .22, .1); colr.rotation.x = Math.PI / 2 - .42; N.add(colr);
  const bell = at(sph(.06, M(0xffc107, { r: .25, m: .6, e: 0x553300, ei: .35 }), 12), 0, .1, .27); N.add(bell);
  const legs = []; for (const [x, z, k] of [[-.17, .42, 'rLegF'], [.17, .42, 'rLegF'], [-.17, -.45, 'rLegB'], [.17, -.45, 'rLegB']]) { const L = new THREE.Group(); L.position.set(x, -.06, z); L.add(mk(k)); B.add(L); legs.push(L); }
  const pose = u => { B.position.y = .4 + .6 * u; const f = 1 - u; legs.forEach((L, i) => { L.rotation.x = (i < 2 ? -1.5 : 1.5) * f; L.scale.y = .5 + .5 * u; }); N.rotation.x = .3 * f; }; pose(o.lie ? 0 : 1);
  return { g, R, B, N, Hd, legs, pose, bell, s }; }
function reindeerOld(c, o = {}) {
  const { THREE, M, cyl, sph, at } = c; const s = o.s || 1;
  const g = new THREE.Group(); const R = new THREE.Group(); R.scale.setScalar(s); g.add(R);
  const fur = M(o.col ?? 0x8d5a3b, { r: .92 }), light = M(o.light ?? 0xeadbc4, { r: .95 }), hoof = M(0x2b2420, { r: .6 }), ant = M(o.antCol ?? 0xdcc6a2, { r: .8 });
  const B = new THREE.Group(); B.position.y = 1.0; R.add(B);
  const torso = sph(1, fur, 22); torso.scale.set(.36, .38, .72); B.add(torso);
  const belly = sph(1, light, 16); belly.scale.set(.3, .25, .58); belly.position.set(0, -.15, 0); B.add(belly);
  const tail = at(sph(.1, light, 10), 0, .14, -.72); tail.scale.set(1, 1.3, .7); B.add(tail);
  const N = new THREE.Group(); N.position.set(0, .16, .5); B.add(N);
  N.add(rod(c, [0, 0, 0], [0, .5, .22], .16, fur, 10, .12));
  const ruff = sph(.2, light, 12); ruff.scale.set(1, 1.25, .8); ruff.position.set(0, .06, .14); N.add(ruff);
  const Hd = new THREE.Group(); Hd.position.set(0, .52, .26); N.add(Hd);
  const skull = sph(1, fur, 16); skull.scale.set(.17, .17, .24); Hd.add(skull);
  const snout = sph(1, fur, 14); snout.scale.set(.12, .11, .18); snout.position.set(0, -.06, .2); Hd.add(snout);
  Hd.add(at(sph(.058, M(o.nose ?? 0x2b1d16, { r: .35 }), 10), 0, -.04, .37));
  for (const k of [-1, 1]) { Hd.add(at(sph(.036, M(0x111111, { r: .2 }), 8), k * .11, .05, .14)); Hd.add(at(sph(.012, M(0xffffff, { e: 0xffffff, ei: .6 }), 6), k * .115, .066, .172));
    const ear = sph(1, fur, 10); ear.scale.set(.05, .11, .03); ear.position.set(k * .18, .1, -.03); ear.rotation.z = -k * 1.05; Hd.add(ear); }
  const A = o.antler ?? 1;
  if (A > 0) for (const k of [-1, 1]) { const b0 = [k * .07, .14, -.04], b1 = [k * .2 * A, .1 + .34 * A, -.1], b2 = [k * .34 * A, .1 + .6 * A, -.22];
    Hd.add(rod(c, b0, b1, .026, ant, 6, .02)); Hd.add(rod(c, b1, b2, .02, ant, 6, .015)); Hd.add(rod(c, b1, [k * .1 * A, .1 + .58 * A, .04], .016, ant, 5, .01)); Hd.add(rod(c, b2, [k * .5 * A, .1 + .72 * A, -.12], .014, ant, 5, .009)); Hd.add(rod(c, b2, [k * .28 * A, .1 + .84 * A, -.32], .014, ant, 5, .009)); }
  else for (const k of [-1, 1]) Hd.add(at(sph(.045, ant, 8), k * .08, .16, -.03));
  const colr = new THREE.Mesh(new THREE.TorusGeometry(.155, .032, 6, 18), M(o.collar ?? 0xc62828, { r: .6 })); colr.position.set(0, .2, .09); colr.rotation.x = Math.PI / 2 - .42; N.add(colr);
  const bell = at(sph(.06, M(0xffc107, { r: .25, m: .6, e: 0x553300, ei: .35 }), 10), 0, .1, .26); N.add(bell);
  const legs = []; for (const [x, z] of [[-.17, .42], [.17, .42], [-.17, -.45], [.17, -.45]]) { const L = new THREE.Group(); L.position.set(x, -.12, z); B.add(L); L.add(rod(c, [0, 0, 0], [0, -.5, 0], .078, fur, 8, .06)); L.add(rod(c, [0, -.5, 0], [0, -.86, .02], .05, light, 8, .042)); L.add(at(cyl(.05, .062, .08, hoof, 8), 0, -.9, .03)); legs.push(L); }
  const pose = u => { B.position.y = .4 + .6 * u; const f = 1 - u; legs.forEach((L, i) => { L.rotation.x = (i < 2 ? -1.5 : 1.5) * f; L.scale.y = .5 + .5 * u; }); N.rotation.x = .3 * f; };
  pose(o.lie ? 0 : 1);
  return { g, R, B, N, Hd, legs, pose, bell, s };
}
/* 산타 할아버지 — 앉은 모습, 원점 = 엉덩이(의자 높이) · 앞이 +z */
function santa(c) { const sm = c.MD && c.MD('santa'); if (!sm) return santaOld(c); const { THREE, M, box, sph, at } = c; const g = new THREE.Group(); const n = k => { const o = c.byName(sm, k); o.position.set(0, 0, 0); return o; };
  g.add(n('sLegs')); const T = new THREE.Group(); T.position.set(0, .04, -.04); g.add(T); T.add(n('sBody')); const Hd = new THREE.Group(); Hd.position.set(0, 1.27, .03); T.add(Hd); Hd.add(n('sHead'));
  const eO = new THREE.Group(), eC = new THREE.Group(); Hd.add(eO); Hd.add(eC); eO.add(n('sEye')); eO.visible = false; for (const k of [-1, 1]) { const e = new THREE.Mesh(new THREE.TorusGeometry(.026, .006, 6, 12, Math.PI), M(0x3a2a20)); e.position.set(k * .077, .045, .2); e.rotation.z = Math.PI; eC.add(e); }
  const mouth = at(sph(.03, M(0x8b2a2a, { r: .6 }), 10), 0, -.1, .2); mouth.scale.set(1.2, .6, .5); Hd.add(mouth); const hat = new THREE.Group(), pom = new THREE.Group(); Hd.add(hat); hat.add(pom);
  const arms = [-1, 1].map((k, i) => { const p = new THREE.Group(); p.position.set(k * .36, .9, 0); T.add(p); p.add(n('sArm' + i)); return p; });
  return { g, T, Hd, arms, eO, eC, mouth, hat, pom }; }
function santaOld(c) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group();
  const red = M(0xc62828, { r: .78 }), white = M(0xfbfbfb, { r: .95 }), skin = M(0xf5c9aa, { r: .7 }), blk = M(0x1d1d1d, { r: .45 }), gold = M(0xffc107, { r: .3, m: .6 });
  for (const k of [-1, 1]) { g.add(rod(c, [k * .15, .06, 0], [k * .17, .06, .46], .13, red, 10)); g.add(rod(c, [k * .17, .06, .46], [k * .17, -.4, .52], .11, red, 10));
    g.add(at(box(.2, .16, .34, blk), k * .17, -.48, .6)); const cf = new THREE.Mesh(new THREE.TorusGeometry(.11, .045, 6, 14), white); cf.position.set(k * .17, -.36, .52); cf.rotation.x = Math.PI / 2; g.add(cf); }
  const T = new THREE.Group(); T.position.set(0, .04, -.04); g.add(T);
  const belly = sph(1, red, 22); belly.scale.set(.43, .5, .41); belly.position.set(0, .42, .04); T.add(belly);
  const trim = new THREE.Mesh(new THREE.TorusGeometry(.37, .06, 8, 26), white); trim.rotation.x = Math.PI / 2; trim.position.set(0, .1, .04); trim.scale.set(1, .96, 1); T.add(trim);
  T.add(at(box(.11, .56, .05, white), 0, .52, .43));
  const belt = new THREE.Mesh(new THREE.TorusGeometry(.41, .05, 8, 28), blk); belt.rotation.x = Math.PI / 2; belt.position.set(0, .34, .04); belt.scale.set(1, .97, 1); T.add(belt);
  T.add(at(box(.15, .12, .04, gold), 0, .34, .45)); T.add(at(box(.09, .06, .05, blk), 0, .34, .455));
  T.add(at(sph(.31, red, 18), 0, .82, 0));
  const ncol = new THREE.Mesh(new THREE.TorusGeometry(.16, .07, 8, 18), white); ncol.rotation.x = Math.PI / 2; ncol.position.set(0, 1.04, .02); T.add(ncol);
  const Hd = new THREE.Group(); Hd.position.set(0, 1.25, .03); T.add(Hd);
  Hd.add(sph(.2, skin, 20)); Hd.add(at(sph(.055, M(0xf08080, { r: .6 }), 10), 0, -.01, .2));
  for (const k of [-1, 1]) { Hd.add(at(sph(.045, M(0xf4a3a3, { r: .8 }), 8), k * .12, -.04, .14)); const gl = new THREE.Mesh(new THREE.TorusGeometry(.05, .008, 6, 16), gold); gl.position.set(k * .075, .045, .19); Hd.add(gl); const br = at(box(.08, .025, .03, white), k * .075, .115, .18); br.rotation.z = k * -.15; Hd.add(br); }
  Hd.add(at(box(.05, .008, .01, gold), 0, .045, .2));
  const eO = new THREE.Group(), eC = new THREE.Group(); Hd.add(eO); Hd.add(eC);
  for (const k of [-1, 1]) { eO.add(at(sph(.022, M(0x1a1a1a, { r: .3 }), 8), k * .075, .045, .185)); eC.add(at(box(.05, .01, .01, M(0x3a2a20)), k * .075, .04, .19)); }
  eO.visible = false;
  const beard = sph(1, white, 18); beard.scale.set(.25, .26, .2); beard.position.set(0, -.15, .1); Hd.add(beard);
  const bc = new THREE.Mesh(new THREE.ConeGeometry(.2, .32, 14), white); bc.rotation.x = Math.PI; bc.position.set(0, -.36, .1); Hd.add(bc);
  for (const k of [-1, 1]) { const ms = sph(1, white, 10); ms.scale.set(.09, .04, .05); ms.position.set(k * .07, -.06, .2); ms.rotation.z = k * .35; Hd.add(ms); Hd.add(at(sph(.08, white, 10), k * .18, .0, -.05)); }
  const mouth = at(sph(.03, M(0x8b2a2a, { r: .6 }), 8), 0, -.1, .2); mouth.scale.set(1.2, .6, .5); Hd.add(mouth);
  const hb = new THREE.Mesh(new THREE.TorusGeometry(.2, .065, 8, 22), white); hb.rotation.x = Math.PI / 2; hb.position.set(0, .14, -.01); Hd.add(hb);
  const hat = new THREE.Group(); hat.position.set(0, .16, -.01); Hd.add(hat); const hc = new THREE.Mesh(new THREE.ConeGeometry(.2, .5, 18), red); hc.position.y = .22; hc.rotation.x = -.5; hat.add(hc);
  const pom = at(sph(.075, white, 12), 0, .42, -.2); hat.add(pom);
  const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .36, .9, 0); T.add(p); p.add(rod(c, [0, 0, 0], [k * .06, -.32, .1], .1, red, 9)); p.add(rod(c, [k * .06, -.32, .1], [k * .02, -.42, .36], .09, red, 9)); const cf = new THREE.Mesh(new THREE.TorusGeometry(.08, .04, 6, 12), white); cf.position.set(k * .025, -.41, .35); p.add(cf); p.add(at(sph(.08, white, 10), k * .02, -.43, .43)); return p; });
  return { g, T, Hd, arms, eO, eC, mouth, hat, pom };
}
/* 썰매 — 앞이 +z, 바닥 y=0 */
function sleighMesh(c) { const lm = c.MD && c.MD('sleigh'); if (!lm) return sleighMeshOld(c); const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); g.add(lm); const gold = M(0xffca28, { r: .28, m: .6, e: 0x3a2600, ei: .3 }), red = M(0xb71c1c, { r: .4 });
  const lamps = []; for (const k of [-1, 1]) { const L = new THREE.Group(); L.position.set(k * .74, 1.12, 1.1); g.add(L); L.add(at(cyl(.075, .09, .04, gold, 12), 0, -.1, 0)); const gl = at(cyl(.07, .07, .16, M(0xfff3c4, { e: 0xffc940, ei: .15 }), 12), 0, 0, 0); L.add(gl); L.add(at(cyl(.02, .1, .08, gold, 12), 0, .12, 0)); L.add(at(sph(.025, gold, 8), 0, .17, 0)); lamps.push(gl.material); }
  const bells = []; for (let i = 0; i < 5; i++) { const b = at(sph(.05, gold, 10), -.5 + i * .25, .9 - .07 * (1 - ((i - 2) / 2) ** 2), 1.52); g.add(b); bells.push(b); } return { g, lamps, bells, gold, red }; }
function sleighMeshOld(c) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group();
  const red = M(0xb71c1c, { r: .4, m: .1 }), gold = M(0xffca28, { r: .28, m: .6, e: 0x3a2600, ei: .3 }), inner = M(0x5a1212, { r: .8 }), velvet = M(0x1b5e20, { r: .9 });
  for (const k of [-1, 1]) { const x = k * .66; const pts = [[x, .34, -1.6], [x, .07, -1.4], [x, .03, -.6], [x, .03, .6], [x, .1, 1.18], [x, .38, 1.52], [x, .76, 1.62], [x, .93, 1.43], [x, .83, 1.26], [x, .7, 1.33]].map(p => new THREE.Vector3(...p));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 70, .046, 8, false), gold)); for (const z of [-1.05, -.2, .62]) g.add(rod(c, [x, .05, z], [x * .92, .44, z], .032, gold, 6)); }
  const sh = new THREE.Shape(); sh.moveTo(-1.38, .42); sh.lineTo(1.02, .42); sh.quadraticCurveTo(1.5, .46, 1.44, .98); sh.quadraticCurveTo(1.38, 1.3, 1.04, 1.06); sh.lineTo(.4, .95); sh.quadraticCurveTo(-.2, .9, -.6, 1.18); sh.lineTo(-1.08, 1.58); sh.quadraticCurveTo(-1.48, 1.52, -1.45, 1.2); sh.lineTo(-1.38, .42);
  const ex = new THREE.ExtrudeGeometry(sh, { depth: .07, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 2, curveSegments: 16 });
  for (const k of [-1, 1]) { const p = new THREE.Mesh(ex, red); p.rotation.y = -Math.PI / 2; p.position.x = k * .72 + (k < 0 ? .035 : .035); g.add(p);
    const tp = [[-1.45, 1.2], [-1.1, 1.6], [-.6, 1.2], [-.1, .94], [.4, .97], [1.04, 1.08], [1.38, 1.3], [1.46, .98]].map(([z, y]) => new THREE.Vector3(k * .76, y + .02, z)); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tp), 50, .03, 6, false), gold));
    for (const [z, y, r] of [[-.95, .82, .17], [.15, .68, .14], [.85, .72, .12]]) { const s = new THREE.Mesh(new THREE.TorusGeometry(r, .022, 6, 20), gold); s.position.set(k * .8, y, z); s.rotation.y = Math.PI / 2; g.add(s); const d = at(sph(.04, gold, 8), k * .8, y, z); g.add(d); } }
  g.add(at(box(1.42, .08, 2.5, inner), 0, .44, -.1));
  g.add(at(box(1.42, 1.05, .1, red), 0, .98, -1.36)); g.add(at(box(1.42, .5, .1, red), 0, .7, 1.02));
  g.add(at(box(1.3, .24, .74, velvet), 0, .6, -.88)); g.add(at(box(1.3, .62, .14, velvet), 0, 1.04, -1.25));
  g.add(at(box(1.3, .2, .62, velvet), 0, .58, .05));
  const lamps = []; for (const k of [-1, 1]) { const L = new THREE.Group(); L.position.set(k * .74, 1.0, 1.0); g.add(L); L.add(at(box(.14, .18, .14, M(0x3e2723, { r: .5 })), 0, 0, 0)); const gl = at(box(.11, .14, .11, M(0xfff3c4, { e: 0xffc940, ei: .15 })), 0, 0, .0); gl.scale.set(1.05, 1, 1.05); L.add(gl); L.add(at(cyl(.02, .08, .07, gold, 8), 0, .12, 0)); lamps.push(gl.material); }
  const bells = []; for (let i = 0; i < 5; i++) { const b = at(sph(.05, gold, 8), -.5 + i * .25, .92, 1.08); g.add(b); bells.push(b); }
  return { g, lamps, bells, gold, red };
}
/* 썰매 앞의 고삐 줄 */
function reinLine(c, a, b, m) { return rod(c, a, b, .018, m, 5); }
/* 양말 */
function stocking(c, col, cuff = 0xffffff) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const m = M(col, { r: .85 }); g.add(at(box(.22, .42, .1, m), 0, -.25, 0)); const ft = at(box(.32, .16, .1, m), .06, -.48, 0); g.add(ft); g.add(at(box(.26, .12, .12, M(cuff, { r: .95 })), 0, -.02, 0)); return g; }
/* 지팡이 사탕 */
function candyCane(c, h, r = .05) { const { THREE, M } = c; const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, h * .75, 0), new THREE.Vector3(.04 * h, h * .95, 0), new THREE.Vector3(.16 * h, h, 0), new THREE.Vector3(.26 * h, h * .92, 0), new THREE.Vector3(.29 * h, h * .78, 0)];
  const tex = c.ctex(64, 256, (g, w, hh) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, hh); g.fillStyle = '#d32f2f'; for (let y = -64; y < hh + 64; y += 36) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 30); g.lineTo(w, y + 44); g.lineTo(0, y + 14); g.fill(); } }, [1, h * 3]);
  return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, r, 10, false), M(0xffffff, { r: .35, map: tex })); }
/* 화환 */
function wreath(c, r = .45) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TorusGeometry(r, r * .3, 10, 28), M(0x1e5631, { r: .9 }))); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.add(at(sph(r * .08, M(i % 3 ? 0xd32f2f : 0xffd54f, { r: .4 }), 8), Math.cos(a) * r, Math.sin(a) * r, r * .22)); }
  const bow = new THREE.Group(); bow.position.set(0, -r, r * .25); g.add(bow); for (const k of [-1, 1]) { const l = sph(1, M(0xc62828, { r: .6 }), 10); l.scale.set(r * .28, r * .16, r * .08); l.position.x = k * r * .22; bow.add(l); } return g; }
/* 당근 그림 (캔버스) */
function drawCarrot(g, x, y, s) { g.save(); g.translate(x, y); g.rotate(-.5); g.fillStyle = '#ff8f1f'; g.beginPath(); g.moveTo(-s * .22, -s * .35); g.quadraticCurveTo(0, -s * .45, s * .22, -s * .35); g.lineTo(0, s * .55); g.closePath(); g.fill(); g.strokeStyle = '#c45f00'; g.lineWidth = Math.max(1, s * .05); for (const t of [-.12, .05, .2]) { g.beginPath(); g.moveTo(-s * .12, s * t); g.lineTo(s * .02, s * (t + .04)); g.stroke(); } g.fillStyle = '#43a047'; for (const k of [-1, 0, 1]) { g.beginPath(); g.ellipse(k * s * .1, -s * .52, s * .06, s * .17, k * .4, 0, 7); g.fill(); } g.restore(); }
const carrotSVG = (x, y, s = 1) => `<g transform="translate(${x},${y}) rotate(-28) scale(${s})"><path d="M-6 -9 Q0 -12 6 -9 L0 15 Z" fill="#ff8f1f"/><path d="M-3 -3 L1 -2 M-2 3 L1 4" stroke="#c45f00" stroke-width="1.2"/><ellipse cx="-3" cy="-14" rx="1.8" ry="4.6" fill="#43a047" transform="rotate(-20 -3 -14)"/><ellipse cx="0" cy="-15" rx="1.8" ry="5" fill="#43a047"/><ellipse cx="3" cy="-14" rx="1.8" ry="4.6" fill="#43a047" transform="rotate(20 3 -14)"/></g>`;
/* 썰매 길 지도 (5×4 칸) — 자물쇠 그림과 3D 지도판이 같은 그림 */
const MAPG = { cols: 5, rows: 4, start: [0, 3], home: [4, 0], route: [[0, 2], [0, 1], [1, 1], [2, 1], [2, 0], [3, 0]], lake: [[1, 3], [2, 3], [1, 2]], mtn: [[3, 1], [4, 1], [3, 2], [4, 2], [4, 3]], wood: [[0, 0], [1, 0]], tree: [1, 1] };
const MAPANS = ['up', 'up', 'right', 'right', 'up', 'right', 'right'];
function mapSVG() { const S = 70, ox = 10, oy = 10, W = MAPG.cols * S + 20, H = MAPG.rows * S + 46; const cell = ([x, y]) => [ox + x * S, oy + y * S]; let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;display:block;margin:6px auto;background:#e9f3fb;border-radius:12px">`;
  for (let y = 0; y < MAPG.rows; y++) for (let x = 0; x < MAPG.cols; x++) { const [px, py] = cell([x, y]); s += `<rect x="${px}" y="${py}" width="${S}" height="${S}" fill="#f7fbff" stroke="#b6cde0" stroke-width="2"/>`; }
  for (const p of MAPG.lake) { const [px, py] = cell(p); s += `<rect x="${px + 3}" y="${py + 3}" width="${S - 6}" height="${S - 6}" rx="14" fill="#9fd3f5"/><text x="${px + S / 2}" y="${py + S / 2 + 6}" font-size="15" text-anchor="middle" fill="#1e5f8c" font-family="Jua, sans-serif">얼음</text>`; }
  for (const p of MAPG.mtn) { const [px, py] = cell(p); s += `<polygon points="${px + 8},${py + S - 8} ${px + S / 2},${py + 10} ${px + S - 8},${py + S - 8}" fill="#9e9e9e"/><polygon points="${px + S / 2 - 9},${py + 27} ${px + S / 2},${py + 10} ${px + S / 2 + 9},${py + 27}" fill="#ffffff"/>`; }
  for (const p of MAPG.wood) { const [px, py] = cell(p); for (const [dx, dy] of [[18, 24], [44, 30], [28, 50]]) s += `<polygon points="${px + dx - 10},${py + dy + 14} ${px + dx},${py + dy - 10} ${px + dx + 10},${py + dy + 14}" fill="#2e7d32"/>`; }
  { const [px, py] = cell(MAPG.tree); s += `<polygon points="${px + 22},${py + 58} ${px + 35},${py + 16} ${px + 48},${py + 58}" fill="#1b5e20"/><text x="${px + 35}" y="${py + 20}" font-size="16" text-anchor="middle">⭐</text>`; }
  for (const p of MAPG.route) { const [px, py] = cell(p); s += `<text x="${px + (p[0] === MAPG.tree[0] && p[1] === MAPG.tree[1] ? 56 : S / 2)}" y="${py + (p[0] === MAPG.tree[0] && p[1] === MAPG.tree[1] ? 66 : S / 2 + 9)}" font-size="${p[0] === MAPG.tree[0] && p[1] === MAPG.tree[1] ? 18 : 26}" text-anchor="middle">🌟</text>`; }
  { const [px, py] = cell(MAPG.start); s += `<rect x="${px + 8}" y="${py + 22}" width="${S - 16}" height="${S - 30}" fill="#c62828"/><polygon points="${px + 4},${py + 24} ${px + S / 2},${py + 6} ${px + S - 4},${py + 24}" fill="#8e1b1b"/><text x="${px + S / 2}" y="${py + 52}" font-size="13" text-anchor="middle" fill="#fff" font-family="Jua, sans-serif">우체국</text>`; }
  { const [px, py] = cell(MAPG.home); s += `<rect x="${px + 12}" y="${py + 28}" width="${S - 24}" height="${S - 34}" fill="#ffe0b2" stroke="#8d6e63" stroke-width="2"/><polygon points="${px + 6},${py + 30} ${px + S / 2},${py + 8} ${px + S - 6},${py + 30}" fill="#1565c0"/><rect x="${px + 30}" y="${py + 44}" width="10" height="18" fill="#8d6e63"/>`; }
  s += `<text x="${W / 2}" y="${H - 14}" font-size="16" text-anchor="middle" fill="#37474f" font-family="Jua, sans-serif">🏠 오른쪽 위 = 우리 집(눈꽃길 24) · 🌟 = 썰매 길 · ⬆️는 위로 한 칸</text></svg>`; return s; }
function drawMap(g, W, H) { const S = Math.min((W - 40) / MAPG.cols, (H - 70) / MAPG.rows), ox = (W - S * MAPG.cols) / 2, oy = 30; const cell = ([x, y]) => [ox + x * S, oy + y * S];
  g.fillStyle = '#e9f3fb'; g.fillRect(0, 0, W, H); g.strokeStyle = '#b6cde0'; g.lineWidth = 3;
  for (let y = 0; y < MAPG.rows; y++) for (let x = 0; x < MAPG.cols; x++) { const [px, py] = cell([x, y]); g.fillStyle = '#f7fbff'; g.fillRect(px, py, S, S); g.strokeRect(px, py, S, S); }
  for (const p of MAPG.lake) { const [px, py] = cell(p); g.fillStyle = '#9fd3f5'; rrect(g, px + 5, py + 5, S - 10, S - 10, 18); g.fill(); }
  for (const p of MAPG.mtn) { const [px, py] = cell(p); g.fillStyle = '#9e9e9e'; g.beginPath(); g.moveTo(px + 10, py + S - 10); g.lineTo(px + S / 2, py + 12); g.lineTo(px + S - 10, py + S - 10); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(px + S / 2 - 13, py + 36); g.lineTo(px + S / 2, py + 12); g.lineTo(px + S / 2 + 13, py + 36); g.fill(); }
  for (const p of MAPG.wood) { const [px, py] = cell(p); g.fillStyle = '#2e7d32'; for (const [dx, dy] of [[.26, .34], [.62, .42], [.4, .7]]) { g.beginPath(); g.moveTo(px + S * dx - 14, py + S * dy + 20); g.lineTo(px + S * dx, py + S * dy - 14); g.lineTo(px + S * dx + 14, py + S * dy + 20); g.fill(); } }
  { const [px, py] = cell(MAPG.tree); g.fillStyle = '#1b5e20'; g.beginPath(); g.moveTo(px + S * .3, py + S * .85); g.lineTo(px + S * .5, py + S * .2); g.lineTo(px + S * .7, py + S * .85); g.fill(); g.fillStyle = '#ffd54f'; star(g, px + S * .5, py + S * .2, S * .1); }
  for (const p of MAPG.route) { const [px, py] = cell(p); const tr = p[0] === MAPG.tree[0] && p[1] === MAPG.tree[1]; g.fillStyle = '#ffb300'; star(g, px + S * (tr ? .82 : .5), py + S * (tr ? .82 : .5), S * (tr ? .13 : .22)); }
  { const [px, py] = cell(MAPG.start); g.fillStyle = '#c62828'; g.fillRect(px + 10, py + S * .35, S - 20, S * .5); g.fillStyle = '#8e1b1b'; g.beginPath(); g.moveTo(px + 6, py + S * .37); g.lineTo(px + S / 2, py + 8); g.lineTo(px + S - 6, py + S * .37); g.fill(); TXT(g, '우체국', px + S / 2, py + S * .66, S * .2, '#fff'); }
  { const [px, py] = cell(MAPG.home); g.fillStyle = '#ffe0b2'; g.fillRect(px + 14, py + S * .42, S - 28, S * .48); g.fillStyle = '#1565c0'; g.beginPath(); g.moveTo(px + 8, py + S * .44); g.lineTo(px + S / 2, py + 10); g.lineTo(px + S - 8, py + S * .44); g.fill(); g.fillStyle = '#8d6e63'; g.fillRect(px + S * .44, py + S * .62, S * .14, S * .28); }
  TXT(g, '산타 썰매 길 안내판', W / 2, 16, 26, '#37474f'); TXT(g, '🏠 우리 집 = 눈꽃길 24 · 별 표지판을 따라 가요', W / 2, H - 20, 22, '#37474f'); }
function star(g, x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.closePath(); g.fill(); }
/* ================= 방 1: 산타 우체국 큰 홀 ================= */
const PB = { hw: 7.5, hd: 6, H: 6 };
function brickTex2(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#d9c6b0'; g.fillRect(0, 0, w, h); const bh = 32, bw = 64; for (let y = 0; y < h; y += bh) for (let x = -((y / bh) % 2) * bw / 2; x < w; x += bw) { const v = (rr() - .5) * 40; g.fillStyle = `rgb(${158 + v | 0},${62 + v * .5 | 0},${46 + v * .4 | 0})`; g.fillRect(x + 3, y + 3, bw - 6, bh - 6); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x + 3, y + bh - 8, bw - 6, 5); } }, rep); }
function friezeTex(c) { return c.ctex(512, 64, (g, w, h) => { g.fillStyle = '#b71c1c'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd54f'; g.fillRect(0, 0, w, 5); g.fillRect(0, h - 5, w, 5); g.strokeStyle = '#fff'; g.lineWidth = 3; for (let x = 32; x < w; x += 64) { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(x, h / 2); g.lineTo(x + Math.cos(a) * 17, h / 2 + Math.sin(a) * 17); g.stroke(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(x, h / 2, 4, 0, 7); g.fill(); } }, [4, 1]); }
function quiltTex(c, a = '#c62828', b = '#2e7d32', rep) { return c.ctex(128, 128, (g, w) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 32, y * 32, 32, 32); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(x * 32 + 16, y * 32 + 16, 5, 0, 7); g.fill(); } g.strokeStyle = 'rgba(255,240,200,.6)'; g.setLineDash && g.setLineDash([4, 4]); g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, w); g.stroke(); g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } }, rep); }
/* 바깥 풍경 그림 (창밖) */
function villageNight(c) {
  return c.ctex(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#071330'); gr.addColorStop(.55, '#1d3f6e'); gr.addColorStop(.62, '#3d6690'); gr.addColorStop(.63, '#dfe9f3'); gr.addColorStop(1, '#b9c9d8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,240,${.3 + rr() * .7})`; g.fillRect(rr() * w, rr() * h * .5, 1.5, 1.5); }
    g.globalCompositeOperation = 'lighter'; for (let x = 0; x < w; x += 2) { const t = x / w; const y = h * (.24 + .05 * Math.sin(t * 8) + .02 * Math.sin(t * 27)); const L = h * (.08 + .1 * Math.abs(Math.sin(t * 40))); const a = .18 * (.5 + .5 * Math.sin(t * 13)); const l = g.createLinearGradient(0, y - L, 0, y); l.addColorStop(0, 'rgba(120,200,255,0)'); l.addColorStop(.7, `rgba(110,255,180,${a})`); l.addColorStop(1, 'rgba(110,255,180,0)'); g.fillStyle = l; g.fillRect(x, y - L, 2.5, L); } g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#2b3f58'; g.beginPath(); g.moveTo(0, h * .6); for (let x = 0; x <= w; x += 32) g.lineTo(x, h * (.5 + .06 * Math.sin(x * .013) + .03 * Math.sin(x * .05))); g.lineTo(w, h * .63); g.lineTo(0, h * .63); g.fill();
    const houses = [[60, 120, '#7a4a3a'], [190, 90, '#4e6b8a'], [330, 140, '#8a5a3a'], [520, 100, '#5c7a5a'], [660, 130, '#7a4a5a'], [820, 110, '#4e6b8a'], [930, 95, '#8a5a3a']];
    for (const [x, ww, col] of houses) { const base = h * .64, hh = ww * .55; g.fillStyle = col; g.fillRect(x, base - hh, ww, hh); g.fillStyle = '#f4f7fb'; g.beginPath(); g.moveTo(x - 10, base - hh + 2); g.lineTo(x + ww / 2, base - hh - ww * .4); g.lineTo(x + ww + 10, base - hh + 2); g.fill(); g.fillStyle = '#ffd36b'; for (let k = 0; k < 2; k++) g.fillRect(x + ww * (.2 + k * .42), base - hh * .7, ww * .18, hh * .32); g.fillStyle = 'rgba(255,211,107,.25)'; g.beginPath(); g.arc(x + ww / 2, base - hh * .5, ww * .7, 0, 7); g.fill(); }
    g.fillStyle = '#1e4d2b'; g.beginPath(); g.moveTo(w * .47, h * .64); g.lineTo(w * .5, h * .22); g.lineTo(w * .53, h * .64); g.fill(); for (let i = 0; i < 40; i++) { g.fillStyle = ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae'][i % 4]; const t = rr(); g.beginPath(); g.arc(w * .5 + (rr() - .5) * w * .06 * t * 1.1, h * (.24 + .4 * t), 2.5, 0, 7); g.fill(); } g.fillStyle = '#ffe57f'; star(g, w * .5, h * .21, 12);
    for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(rr() * w, rr() * h * .9, 1.5 + rr() * 2, 0, 7); g.fill(); }
  });
}
/* 구멍 뚫린 벽 (z 방향을 보는 평면) */
function holeWall(c, w, h, holes, m) { const { THREE } = c; const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.lineTo(-w / 2, 0);
  for (const [x, y0, hw, hh, arch] of holes) { const p = new THREE.Path(); p.moveTo(x - hw, y0); p.lineTo(x + hw, y0); p.lineTo(x + hw, y0 + hh - (arch ? hw : 0)); if (arch) p.absarc(x, y0 + hh - hw, hw, 0, Math.PI, false); else p.lineTo(x - hw, y0 + hh); p.lineTo(x - hw, y0); s.holes.push(p); }
  const geo = new THREE.ShapeGeometry(s, 24); const uv = geo.attributes.uv, pos = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + w / 2) / w, pos.getY(i) / h); return new THREE.Mesh(geo, m); }
function starShape(c, r, d, m) { const { THREE } = c; const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; const x = Math.cos(a) * q, y = Math.sin(a) * q; i ? s.lineTo(x, y) : s.moveTo(x, y); } s.closePath(); const ge = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: d * .3, bevelSize: r * .06, bevelSegments: 2 }); ge.translate(0, 0, -d / 2); return new THREE.Mesh(ge, m); }
const envSVG = (n, tag) => { let s = `<svg viewBox="0 0 150 84" width="150" style="vertical-align:middle;background:#fff8ec;border-radius:8px"><rect x="4" y="6" width="142" height="74" rx="6" fill="#fffdf6" stroke="#b08968" stroke-width="2"/><polyline points="4,6 75,46 146,6" fill="none" stroke="#d7b899" stroke-width="2"/>`;
  for (let i = 0; i < n; i++) { const x = 10 + (i % 5) * 18, y = 50 + Math.floor(i / 5) * 16; s += `<rect x="${x}" y="${y - 12}" width="15" height="14" fill="#e53935" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 1.5"/><text x="${x + 7.5}" y="${y - 1}" font-size="9" text-anchor="middle" fill="#fff">❄</text>`; }
  return s + `<text x="140" y="24" font-size="14" text-anchor="end" fill="#6d4c41" font-family="Jua, sans-serif">${tag}</text></svg>`; };
const PIECE = { to: ['산타 할아버지께'], hi: ['안녕하세요?', '저는 1학년이에요.'], wish: ['올해 동생이랑 사이좋게 지냈어요.', '그림책을 선물로 받고 싶어요.'], bye: ['할아버지도 감기 조심하세요!', '안녕히 계세요.', '— 눈꽃길 24에서'] };
const pieceSVG = (k, w = 210) => { const L = PIECE[k]; const H = 30 + L.length * 24; let s = `<svg viewBox="0 0 ${w} ${H}" width="${w}" style="max-width:100%"><path d="M4 6 L${w * .3} 2 L${w * .55} 8 L${w * .8} 3 L${w - 4} 7 L${w - 6} ${H - 8} L${w * .7} ${H - 3} L${w * .4} ${H - 9} L${w * .15} ${H - 4} L5 ${H - 7} Z" fill="#fffef6" stroke="#c9b48f" stroke-width="2"/>`;
  for (let y = 26; y < H - 6; y += 24) s += `<line x1="12" y1="${y + 4}" x2="${w - 12}" y2="${y + 4}" stroke="#d6e6f5" stroke-width="1.5"/>`;
  L.forEach((t, i) => { s += `<text x="16" y="${26 + i * 24}" font-size="16" fill="#3e2723" font-family="Jua, sans-serif">${t}</text>`; }); return s + '</svg>'; };
function needFree1(a) { const r = a.refsOf(0); return !!r && ((r.ar1 !== undefined && !a.flag('arr1')) || (r.sl !== undefined && r.sl < 2.2)); }

const room1 = {
  id: 'post', name: '산타 우체국 큰 홀',
  bounds: { type: 'rect', hw: 7.5, hd: 6 },
  start: { x: -4.3, z: 3.1, yaw: -.8 },
  backStart: { x: -5.6, z: -4.4, yaw: -2.3 },
  bg: 0x0c1830, exposure: 1.22, models: ['snowman', 'deer', 'santa', 'sleigh'], decoys: ['gifts'],
  sparkY: { elf: 1.85, basket: 1.25, pieces: .45, mailbox: 2.85, lockers: 2.35, notice: 2.55, sortwall: 2.6, mug: 1.95, pot: 1.15, snack: 2.6, backdoor: 2.75, frontdoor: 3.3 },
  intro: '쿵! 커다란 바구니 속으로 떨어졌어요. 여기는 눈 덮인 산타 마을 우체국! 요정 우체부 방울이가 덜덜 떨고 있어요. 말을 걸어 봐요.',
  hints: [
    '방울이에게 말을 걸어요. 바닥에 떨어진 <b>내 편지 조각</b>을 주워 <b>빨간 우체통</b>에 넣고, <b>우체부 사물함</b>에서 우체부 가방을 찾아요.',
    '사물함: 봉투마다 우표를 더 붙여 <b>10</b>이 되게 짝지어요(3과 7처럼). 우체통: 편지는 <b>받는 사람 → 첫인사 → 하고 싶은 말 → 끝인사</b> 차례예요. 우체통 입이 열리면 가방을 골라 우체통을 눌러요. 간식 창고 번호는 마당에 있는 <b>배고픈 순록들</b>이 알려 줘요.',
    '사물함: 3장→7장, 6장→4장, 8장→2장, 1장→9장. 우체통: 산타 할아버지께 → 안녕하세요? → 올해 동생이랑… → 할아버지도 감기 조심하세요! 간식 창고: 밥그릇이 빈 순록 번개 4 + 눈꽃 6 + 콩이 3 = <b>13</b>. 코코아: 벽난로 선반의 머그컵을 골라 코코아 냄비를 눌러요.',
  ],
  build(c) {
    const { THREE, scene, camera, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 2212;
    const P = scene; const W = new THREE.Group(); P.add(W); const { hw: HW, hd: HD, H } = PB;
    P.add(new THREE.HemisphereLight(0xfff0d8, 0x4a3426, .95)); P.add(new THREE.AmbientLight(0xfff0dd, .4));
    const fade = fader(c); P.add(fade);
    const lamps = [];
    for (const [x, y, z, i, cc] of [[-4.2, 5.0, 2.6, 7, 0xfff0d0], [3.8, 5.0, 2.8, 7, 0xfff0d0], [-1.8, 4.8, -3.6, 7, 0xfff0d0], [0.4, 3.2, -.6, 6, 0xffe2b0], [-5.4, 2.4, -1.6, 5, 0xffe7b8], [5.6, 3.6, -4.4, 5, 0xffeedd]]) { const L = new THREE.PointLight(cc, i, 13, 1.25); L.position.set(x, y, z); P.add(L); lamps.push(L); }
    const fireL = new THREE.PointLight(0xff8a3d, 7, 9, 1.3); fireL.position.set(6.5, .9, -1.6); P.add(fireL);
    /* 바닥·러그 */
    const floorM = M(0xffffff, { r: .7, map: plankTex(c, [3, 2.4], [148, 96, 58], { n: 8 }) });
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), floorM); fl.rotation.x = -Math.PI / 2; W.add(fl);
    const rug = new THREE.Mesh(new THREE.CircleGeometry(2.7, 48), M(0xffffff, { r: .95, map: ctex(256, 256, (g, w) => { g.fillStyle = '#ffd54f'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.fillStyle = '#a31515'; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.strokeStyle = '#ffd54f'; g.lineWidth = 4; g.beginPath(); g.arc(128, 128, 96, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.beginPath(); g.arc(128 + Math.cos(a) * 107, 128 + Math.sin(a) * 107, 3.5, 0, 7); g.fill(); } }) })); rug.rotation.x = -Math.PI / 2; rug.position.set(.4, .006, -.6); W.add(rug);
    /* 벽 */
    const plasterM = M(0xffffff, { r: .92, map: noiseTex(c, [3, 1.5], [240, 228, 204], 10, 1600, 3) }); const wainM = M(0xffffff, { r: .6, map: plankTex(c, [2, 1], [44, 96, 62], { n: 7, vert: true, noJoint: true }) }); const railM = M(0xc8a24a, { r: .35, m: .4 }); const trimM = M(0x4e2f1d, { r: .6 });
    const frM = M(0xffffff, { r: .7, map: friezeTex(c) });
    const winHoles = [[-4.4, 1.0, .8, 2.7, true], [4.6, 1.0, .8, 2.7, true], [1.0, 0, 1.25, 3.25, true]];
    const sW = holeWall(c, HW * 2, H, winHoles, plasterM); sW.position.set(0, 0, HD); sW.rotation.y = Math.PI; W.add(sW);
    const nW = holeWall(c, HW * 2, H, [[6.3, 0, .68, 2.6, false]], plasterM); nW.position.set(0, 0, -HD); W.add(nW);
    for (const k of [-1, 1]) { const ew = new THREE.Mesh(new THREE.PlaneGeometry(HD * 2, H), plasterM); ew.position.set(k * HW, H / 2, 0); ew.rotation.y = -k * Math.PI / 2; W.add(ew); }
    const wain = (x, z, w, ry) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.15), wainM); p.position.set(x, .575, z); p.rotation.y = ry; W.add(p); const rl = at(box(w, .07, .06, railM), x, 1.18, z); rl.rotation.y = ry; W.add(rl); };
    wain(-HW + .01, 0, HD * 2, Math.PI / 2); wain(HW - .01, 0, HD * 2, -Math.PI / 2); for (const [x0, x1] of [[-HW, -5.25], [-3.55, -.3], [2.3, 3.75], [5.45, HW]]) wain((x0 + x1) / 2, HD - .01, x1 - x0, Math.PI); wain(-1, -HD + .01, 12.6, 0);
    for (const [x, z, w, ry] of [[0, HD - .03, HW * 2, Math.PI], [0, -HD + .03, HW * 2, 0], [-HW + .03, 0, HD * 2, Math.PI / 2], [HW - .03, 0, HD * 2, -Math.PI / 2]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, .5), frM); f.position.set(x, 5.45, z); f.rotation.y = ry; W.add(f); }
    /* 천장 + 가운데 높은 채광탑 */
    const ceilM = M(0xffffff, { r: .85, map: plankTex(c, [3, 3], [92, 58, 36], { n: 10 }), side: THREE.DoubleSide }); const CX = .4, CZ = -.6, CR = 1.9;
    for (const [x0, x1, z0, z1] of [[-HW, HW, -HD, CZ - CR], [-HW, HW, CZ + CR, HD], [-HW, CX - CR, CZ - CR, CZ + CR], [CX + CR, HW, CZ - CR, CZ + CR]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), ceilM); p.rotation.x = Math.PI / 2; p.position.set((x0 + x1) / 2, H, (z0 + z1) / 2); W.add(p); }
    const beamM = M(0x4a2c1a, { r: .7 });
    for (const x of [-5.6, -3.2, 4.4, 6.4]) W.add(at(box(.28, .32, HD * 2, beamM), x, H - .16, 0)); for (const z of [-4.2, 2.6, 4.6]) W.add(at(box(HW * 2, .26, .24, beamM), 0, H - .3, z));
    const cupM = M(0xffffff, { r: .9, side: THREE.DoubleSide, map: ctex(256, 64, (g, w, h) => { g.fillStyle = '#5b3a24'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { g.fillStyle = '#0d1d3d'; g.fillRect(14 + i * 62, 12, 40, 40); g.fillStyle = 'rgba(140,230,200,.35)'; g.fillRect(14 + i * 62, 12, 40, 18); g.fillStyle = '#fff'; for (let k = 0; k < 5; k++) g.fillRect(16 + i * 62 + rr() * 36, 14 + rr() * 36, 1.5, 1.5); g.strokeStyle = '#3a2416'; g.lineWidth = 3; g.strokeRect(14 + i * 62, 12, 40, 40); g.beginPath(); g.moveTo(34 + i * 62, 12); g.lineTo(34 + i * 62, 52); g.stroke(); } }) });
    for (const [x, z, ry] of [[CX, CZ - CR, 0], [CX, CZ + CR, 0], [CX - CR, CZ, Math.PI / 2], [CX + CR, CZ, Math.PI / 2]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(CR * 2, 1.7), cupM); p.position.set(x, H + .85, z); p.rotation.y = ry; W.add(p); }
    const skyP = new THREE.Mesh(new THREE.PlaneGeometry(CR * 2, CR * 2), new THREE.MeshBasicMaterial({ map: ctex(256, 256, (g, w) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 180); gr.addColorStop(0, '#20406e'); gr.addColorStop(1, '#060d22'); g.fillStyle = gr; g.fillRect(0, 0, w, w); for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,255,240,${.4 + rr() * .6})`; g.fillRect(rr() * w, rr() * w, 1.6, 1.6); } g.globalCompositeOperation = 'lighter'; for (let x = 0; x < w; x += 2) { const y = 90 + 40 * Math.sin(x * .03); const l = g.createLinearGradient(0, y - 60, 0, y); l.addColorStop(0, 'rgba(90,255,180,0)'); l.addColorStop(1, 'rgba(90,255,180,.28)'); g.fillStyle = l; g.fillRect(x, y - 60, 2.4, 60); } }) })); skyP.rotation.x = Math.PI / 2; skyP.position.set(CX, H + 1.7, CZ); W.add(skyP);
    for (const k of [-1, 1]) { W.add(at(box(CR * 2, .12, .12, beamM), CX, H + 1.66, CZ + k * .6)); W.add(at(box(.12, .12, CR * 2, beamM), CX + k * .6, H + 1.66, CZ)); }
    /* 창밖 풍경 */
    const vtex = villageNight(c); const back = new THREE.Mesh(new THREE.PlaneGeometry(26, 13), new THREE.MeshBasicMaterial({ map: vtex })); back.position.set(0, 3.3, HD + 4.5); back.rotation.y = Math.PI; W.add(back);
    W.add(at(box(26, .1, 4.5, M(0xe8f0f6, { r: .9 })), 0, -.05, HD + 2.3));
    const glassM = M(0xcfe6ff, { t: true, op: .18, r: .05 }); glassM.depthWrite = false; const frameWM = M(0x5d3a22, { r: .6 });
    for (const x of [-4.4, 4.6]) { const gz = HD - .05; const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.7), glassM); gl.position.set(x, 2.35, gz); W.add(gl); W.add(at(box(.07, 2.7, .08, frameWM), x, 2.35, gz)); for (const y of [1.6, 2.4, 3.0]) W.add(at(box(1.6, .06, .08, frameWM), x, y, gz)); W.add(at(box(1.85, .1, .3, frameWM), x, .98, gz - .12));
      const arch = new THREE.Mesh(new THREE.TorusGeometry(.8, .06, 6, 20, Math.PI), frameWM); arch.position.set(x, 2.9, gz); W.add(arch); for (const k of [-1, 1]) W.add(at(box(.1, 1.92, .1, frameWM), x + k * .82, 1.94, gz));
      const frost = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.7), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: ctex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 160; i++) { const e = rr() < .5 ? [rr() * w, h - rr() * 40] : [rr() < .5 ? rr() * 18 : w - rr() * 18, rr() * h]; g.fillStyle = `rgba(255,255,255,${.3 + rr() * .5})`; g.beginPath(); g.arc(e[0], e[1], 2 + rr() * 6, 0, 7); g.fill(); } }) })); frost.position.set(x, 2.35, gz - .02); W.add(frost);
      const wr = wreath(c, .26); wr.position.set(x, 3.9, gz - .06); wr.rotation.y = Math.PI; W.add(wr); }
    /* 앞문 (꽁꽁 언 큰 문) */
    const fdG = new THREE.Group(); fdG.position.set(1.0, 0, HD - .02); W.add(fdG);
    const doorM = M(0xffffff, { r: .6, map: plankTex(c, [1, 1], [110, 62, 36], { n: 5, vert: true }) });
    for (const k of [-1, 1]) { const lf = at(box(1.2, 2.6, .1, doorM), k * .62, 1.3, 0); fdG.add(lf); fdG.add(at(sph(.06, railM, 8), k * .16, 1.3, -.08)); const wr2 = wreath(c, .22); wr2.position.set(k * .62, 1.95, -.08); wr2.rotation.y = Math.PI; fdG.add(wr2); }
    const tr = new THREE.Mesh(new THREE.CircleGeometry(1.25, 24, 0, Math.PI), M(0xdbefff, { r: .2, e: 0x9fc6e8, ei: .25 })); tr.position.set(0, 2.62, .02); tr.rotation.y = Math.PI; fdG.add(tr);
    const dArch = new THREE.Mesh(new THREE.TorusGeometry(1.27, .09, 6, 24, Math.PI), frameWM); dArch.position.set(0, 2.62, 0); fdG.add(dArch); for (const k of [-1, 1]) fdG.add(at(box(.16, 2.65, .16, frameWM), k * 1.3, 1.32, 0));
    const iceM = M(0xe3f4ff, { r: .1, t: true, op: .85, e: 0x7fb8e0, ei: .2 });
    for (let i = 0; i < 14; i++) { const ic = new THREE.Mesh(new THREE.ConeGeometry(.045 + rr() * .03, .2 + rr() * .4, 6), iceM); ic.rotation.x = Math.PI; ic.position.set(-1.2 + i * .185, 2.55 - .1 - rr() * .12, -.08); fdG.add(ic); }
    const frostD = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.6), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const ed = rr(); const x = ed < .35 ? rr() * w : ed < .55 ? rr() * 16 : ed < .75 ? w - rr() * 16 : rr() * w; const y = ed < .35 ? h - rr() * 26 : rr() * h; g.fillStyle = `rgba(235,248,255,${.35 + rr() * .5})`; g.beginPath(); g.arc(x, y, 1.5 + rr() * 5, 0, 7); g.fill(); } g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(56, 0, 16, h); }) })); frostD.position.set(0, 1.3, -.065); frostD.rotation.y = Math.PI; fdG.add(frostD);
    const fdHold = new THREE.Group(); fdHold.position.set(1.0, 0, HD - .4); W.add(fdHold); hit(c, fdHold, 2.6, 3.0, .4, 0, 1.5, .2);
    obj('frontdoor', fdHold, [1.0, 4.4], '꽁꽁 언 앞문', 2.0);
    /* 뒷문 (북쪽 서편) */
    const bdG = new THREE.Group(); bdG.position.set(-6.3, 0, -HD + .02); W.add(bdG);
    const bdHinge = new THREE.Group(); bdHinge.position.set(-.64, 0, 0); bdG.add(bdHinge);
    const bdLeaf = at(box(1.28, 2.56, .09, doorM), .64, 1.28, .04); bdHinge.add(bdLeaf);
    const porth = new THREE.Mesh(new THREE.CircleGeometry(.2, 20), new THREE.MeshBasicMaterial({ color: 0xffc46b })); porth.position.set(.64, 1.85, .095); bdHinge.add(porth); const prr = new THREE.Mesh(new THREE.TorusGeometry(.21, .035, 6, 20), railM); prr.position.set(.64, 1.85, .1); bdHinge.add(prr);
    bdHinge.add(at(sph(.055, railM, 8), 1.12, 1.25, .12));
    for (const k of [-1, 1]) bdG.add(at(box(.12, 2.68, .14, frameWM), k * .72, 1.34, .05)); bdG.add(at(box(1.56, .14, .14, frameWM), 0, 2.67, .05));
    const bdSign = label(c, 1.1, .3, '순록 마당 →', '#2e5a3a', '#fff8e1', 26); bdSign.position.set(0, 3.0, .07); bdG.add(bdSign);
    const yardV = new THREE.Mesh(new THREE.PlaneGeometry(4, 3.2), new THREE.MeshBasicMaterial({ map: ctex(256, 200, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1e44'); gr.addColorStop(.55, '#284f7c'); gr.addColorStop(.56, '#dde8f2'); gr.addColorStop(1, '#a9bccd'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(255,255,240,.8)'; g.fillRect(rr() * w, rr() * h * .5, 1.4, 1.4); } g.fillStyle = 'rgba(255,200,120,.5)'; g.beginPath(); g.arc(150, 120, 40, 0, 7); g.fill(); g.fillStyle = '#8b2a1a'; g.fillRect(120, 104, 70, 22); g.fillStyle = '#5d3a22'; g.fillRect(10, 70, 80, 50); g.fillStyle = '#eef3f8'; g.beginPath(); g.moveTo(0, 72); g.lineTo(50, 50); g.lineTo(100, 72); g.fill(); }) })); yardV.position.set(-6.3, 1.5, -HD - 1.6); W.add(yardV);
    W.add(at(box(2.2, .05, 1.8, M(0xe8f0f6, { r: .9 })), -6.3, -.02, -HD - .9));
    const bdHold = new THREE.Group(); bdHold.position.set(-6.3, 0, -5.55); W.add(bdHold); hit(c, bdHold, 1.5, 2.7, .5, 0, 1.35, -.2);
    obj('backdoor', bdHold, [-6.0, -4.5], '뒷문 (순록 마당)', 2.0);
    const snoreR1 = bubble(c, '크르렁…', 1.5, { bare: true, size: 96, col: '#e8d5ff', line: '#3a1f5c' }); snoreR1.position.set(-5.6, 3.1, -5.5); snoreR1.material.opacity = 0; W.add(snoreR1);
    /* 편지 분류 벽 */
    const SWX0 = -4.9, SWX1 = 4.1, SWY0 = .95, SWY1 = 5.15, SWZ = -HD + .02, NC = 12, NR = 7;
    const cabM = M(0xffffff, { r: .65, map: plankTex(c, [2, 1], [120, 74, 44], { n: 6 }) }); const darkIn = M(0x2a1a10, { r: .95 });
    W.add(at(box(SWX1 - SWX0 + .2, SWY0, .62, cabM), (SWX0 + SWX1) / 2, SWY0 / 2, SWZ + .31));
    for (let i = 0; i < 6; i++) W.add(at(sph(.035, railM, 8), SWX0 + .75 + i * 1.5, .5, SWZ + .63));
    W.add(at(box(SWX1 - SWX0, SWY1 - SWY0, .03, darkIn), (SWX0 + SWX1) / 2, (SWY0 + SWY1) / 2, SWZ + .015));
    const cw = (SWX1 - SWX0) / NC, ch = (SWY1 - SWY0) / NR;
    for (let i = 0; i <= NC; i++) W.add(at(box(i === NC / 2 ? .1 : .04, SWY1 - SWY0, .44, cabM), SWX0 + i * cw, (SWY0 + SWY1) / 2, SWZ + .22));
    for (let j = 0; j <= NR; j++) W.add(at(box(SWX1 - SWX0 + .04, .04, .44, cabM), (SWX0 + SWX1) / 2, SWY0 + j * ch, SWZ + .22));
    for (let j = 0; j < NR; j++) { const strip = new THREE.Mesh(new THREE.PlaneGeometry(SWX1 - SWX0, .1), new THREE.MeshBasicMaterial({ map: ctex(1024, 32, (g, w, h) => { g.fillStyle = '#f3e6c8'; g.fillRect(0, 0, w, h); for (let i = 0; i < NC; i++) { const n = i < 6 ? 2 * (j * 6 + i + 1) : 2 * (j * 6 + (i - 6)) + 1; g.fillStyle = i < 6 ? '#b71c1c' : '#1b5e20'; g.font = '24px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), (i + .5) * w / NC, h / 2 + 1); } }) })); strip.position.set((SWX0 + SWX1) / 2, SWY0 + (NR - j - 1) * ch + .07, SWZ + .445); W.add(strip); }
    const swSign = label(c, 4.2, .42, '⬅ 짝수 번지        홀수 번지 ➡', '#7f1d1d', '#fff3c4', 34); swSign.position.set((SWX0 + SWX1) / 2, SWY1 + .32, SWZ + .3); W.add(swSign);
    const swTitle = label(c, 2.4, .34, '편지 분류 벽', '#2e5a3a', '#fff8e1', 30); swTitle.position.set((SWX0 + SWX1) / 2, SWY1 + .76, SWZ + .3); W.add(swTitle);
    const swG = new THREE.Group(); swG.position.set(-.4, 0, -5.4); W.add(swG); hit(c, swG, 8.6, 4.2, .3, 0, 3.0, -.1);
    obj('sortwall', swG, [-.4, -3.2], '편지 분류 벽', 2.6);
    const ladder = new THREE.Group(); ladder.position.set(3.1, 0, -5.1); ladder.rotation.x = -.18; W.add(ladder); for (const k of [-1, 1]) ladder.add(at(box(.07, 4.9, .07, trimM), k * .28, 2.45, 0)); for (let i = 0; i < 12; i++) ladder.add(at(box(.56, .05, .06, trimM), 0, .35 + i * .38, 0)); W.add(at(box(SWX1 - SWX0, .05, .05, railM), (SWX0 + SWX1) / 2, 4.95, SWZ + .62));
    /* 분류 탁자 */
    const tblM = M(0xffffff, { r: .6, map: plankTex(c, [2, 1], [160, 112, 70], { n: 4 }) });
    W.add(at(box(6.0, .08, .9, tblM), -.6, .92, -4.15)); for (const [x, z] of [[-3.5, -4.5], [2.3, -4.5], [-3.5, -3.8], [2.3, -3.8]]) W.add(at(box(.08, .9, .08, trimM), x, .45, z));
    for (let i = 0; i < 5; i++) { const tray = new THREE.Group(); tray.position.set(-3.0 + i * 1.2, .97, -4.15); W.add(tray); tray.add(at(box(.7, .03, .45, M(0xc9a26b, { r: .8 })), 0, 0, 0)); for (const k of [-1, 1]) { tray.add(at(box(.7, .1, .02, M(0xb08550)), 0, .05, k * .22)); tray.add(at(box(.02, .1, .45, M(0xb08550)), k * .35, .05, 0)); } }
    W.add(at(cyl(.06, .06, .12, M(0x6d4c41), 10), 1.9, 1.02, -4.0)); W.add(at(box(.14, .05, .09, M(0x3e2723)), 1.9, 1.1, -4.0));
    col(-3.0, -4.15, .5); col(-1.6, -4.15, .5); col(-.2, -4.15, .5); col(1.2, -4.15, .5); col(2.3, -4.15, .4);
    /* 빨간 우체통 미끄럼관 (북동 모서리) */
    const mbG = new THREE.Group(); mbG.position.set(6.2, 0, -4.75); W.add(mbG); const mbFace = new THREE.Group(); mbG.add(mbFace); mbFace.rotation.y = Math.atan2(-5.0, 3.75);
    const mbRed = M(0xd32f2f, { r: .35, m: .1 }), mbDark = M(0x8e1b1b, { r: .5 });
    mbFace.add(at(cyl(.78, .82, 2.1, mbRed, 32), 0, 1.05, 0)); const dome = new THREE.Mesh(new THREE.SphereGeometry(.8, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), mbRed); dome.position.y = 2.1; dome.scale.y = .55; mbFace.add(dome);
    mbFace.add(at(cyl(.86, .86, .14, mbDark, 32), 0, 2.12, 0)); mbFace.add(at(cyl(.88, .9, .16, mbDark, 32), 0, .08, 0)); mbFace.add(at(sph(.13, railM, 10), 0, 2.58, 0));
    for (const k of [-1, 1]) { const ew = at(sph(.15, M(0xffffff, { r: .4 }), 14), k * .28, 1.75, .7); ew.scale.z = .5; mbFace.add(ew); mbFace.add(at(sph(.075, M(0x1a1a1a, { r: .3 }), 10), k * .28, 1.75, .77)); mbFace.add(at(sph(.025, M(0xffffff, { e: 0xffffff, ei: .6 }), 6), k * .28 + .03, 1.79, .8)); mbFace.add(at(sph(.07, M(0xff8a80, { r: .7 }), 8), k * .5, 1.5, .62)); }
    const mouthBack = at(box(1.0, .5, .04, M(0x120808, { r: 1 })), 0, 1.25, .62); mbFace.add(mouthBack);
    const jawU = at(box(1.12, .1, .1, mbDark), 0, 1.53, .72), jawL = new THREE.Group(); jawL.position.set(0, 1.0, .72); mbFace.add(jawU); mbFace.add(jawL); const lip = at(box(1.12, .1, .1, mbDark), 0, .0, 0); jawL.add(lip); const lipFill = at(box(1.0, .5, .06, mbRed), 0, .26, -.02); jawL.add(lipFill);
    const slotTxt = label(c, .9, .2, '편지 넣는 곳', '#8e1b1b', '#ffe082', 24); slotTxt.position.set(0, .82, .8); mbFace.add(slotTxt);
    const mbSign = label(c, 1.5, .36, '산타 할아버지께 ✉', '#fff8e1', '#b71c1c', 30); mbSign.position.set(0, 2.28, .88); mbFace.add(mbSign);
    const chuteIn = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 1.4, 24, 1, true), M(0xffffff, { r: .6, side: THREE.BackSide, map: ctex(64, 64, (g, w) => { g.fillStyle = '#e53935'; g.fillRect(0, 0, w, w); g.fillStyle = '#ffffff'; for (let y = -64; y < 128; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 40); g.lineTo(w, y + 50); g.lineTo(0, y + 10); g.fill(); } }, [3, 2]) })); chuteIn.rotation.x = Math.PI / 2; chuteIn.position.set(0, 1.2, -.1); chuteIn.visible = false; mbFace.add(chuteIn);
    const mbHit = hit(c, mbG, 1.7, 2.7, 1.7, 0, 1.35, 0);
    col(6.2, -4.75, .95);
    obj('mailbox', mbG, [4.9, -3.5], '빨간 우체통 미끄럼관', 2.0);
    /* 공기 관 (천장을 지나는 유리 관과 편지 캡슐) */
    const tubePts = [[6.2, 2.7, -4.75], [6.2, 5.2, -4.75], [5.8, 5.55, -5.3], [3.0, 5.55, -5.55], [-2.0, 5.55, -5.55], [-5.0, 5.55, -5.3], [-6.4, 5.55, -3.6], [-6.6, 5.55, -1.0], [-6.6, 4.0, -1.0], [-6.6, 2.5, -1.0]].map(p => new THREE.Vector3(...p));
    const tubeC = new THREE.CatmullRomCurve3(tubePts, false, 'catmullrom', .2); const tubeGM = M(0xcfe8ff, { t: true, op: .3, r: .1 }); tubeGM.depthWrite = false;
    W.add(new THREE.Mesh(new THREE.TubeGeometry(tubeC, 160, .11, 10, false), tubeGM));
    for (let i = 0; i <= 26; i++) { const p = tubeC.getPointAt(i / 26), tg = tubeC.getTangentAt(i / 26); const rg = new THREE.Mesh(new THREE.TorusGeometry(.12, .025, 6, 14), railM); rg.position.copy(p); rg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tg); W.add(rg); }
    const caps = []; for (let i = 0; i < 3; i++) { const cp = new THREE.Mesh(new THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(.07, .16, 4, 8) : new THREE.CylinderGeometry(.07, .07, .3, 8), M(i === 1 ? 0xffd54f : 0xff7043, { r: .3, m: .3, e: 0x442200, ei: .3 })); W.add(cp); caps.push(cp); }
    /* 창구 (서쪽) */
    const ctrG = new THREE.Group(); ctrG.position.set(-5.95, 0, -1.6); W.add(ctrG);
    const ctrM = M(0xffffff, { r: .55, map: plankTex(c, [1, 2], [96, 52, 30], { n: 8 }) }); const ctrTop = M(0xffffff, { r: .45, map: plankTex(c, [1, 3], [176, 122, 70], { n: 6 }) });
    ctrG.add(at(box(.7, 1.08, 4.4, ctrM), 0, .54, 0)); ctrG.add(at(box(.86, .06, 4.56, ctrTop), .04, 1.11, 0));
    for (let i = 0; i < 4; i++) ctrG.add(at(box(.04, .62, .82, M(0x6e3b20, { r: .5 })), .37, .55, -1.62 + i * 1.08));
    const brassM = M(0xd4a84a, { r: .3, m: .65 });
    for (let i = 0; i < 3; i++) { const z = -1.45 + i * 1.45; ctrG.add(at(box(.08, .1, 1.3, brassM), -.05, 2.35, z)); const ar = new THREE.Mesh(new THREE.TorusGeometry(.5, .035, 6, 18, Math.PI), brassM); ar.position.set(-.05, 1.82, z); ar.rotation.y = Math.PI / 2; ctrG.add(ar); for (let b = 0; b < 7; b++) { const zz = z - .45 + b * .15; const top = 1.82 + Math.sqrt(Math.max(0, .25 - (zz - z) ** 2)); ctrG.add(at(cyl(.012, .012, top - 1.32, brassM, 5), -.05, 1.32 + (top - 1.32) / 2, zz)); } ctrG.add(at(box(.08, .06, 1.1, brassM), -.05, 1.32, z));
      const sg = label(c, .9, .26, ['편지', '우표', '소포'][i], '#2e5a3a', '#fff3c4', 30); sg.position.set(.02, 2.55, z); sg.rotation.y = Math.PI / 2; ctrG.add(sg); }
    for (const z of [-2.18, -.73, .73, 2.18]) ctrG.add(at(box(.1, 1.4, .1, M(0x5d3a22, { r: .6 })), -.05, 1.82, z));
    ctrG.add(at(box(.1, .14, 4.56, M(0x5d3a22, { r: .6 })), -.05, 2.62, 0));
    const stampB = new THREE.Mesh(new THREE.PlaneGeometry(.9, .55), new THREE.MeshBasicMaterial({ map: ctex(256, 160, (g, w, h) => { g.fillStyle = '#fff8ec'; g.fillRect(0, 0, w, h); g.fillStyle = '#5d4037'; g.font = '22px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('산타 우체국 규칙', w / 2, 26); g.fillText('편지 한 통 = 눈송이 우표 10장!', w / 2, 56); for (let i = 0; i < 10; i++) { g.fillStyle = '#e53935'; g.fillRect(18 + i * 23, 78, 18, 20); g.fillStyle = '#fff'; g.fillText('❄', 27 + i * 23, 95); } g.fillStyle = '#5d4037'; g.fillText('모자라면 더 붙여요', w / 2, 136); }) }));
    stampB.position.set(.2, 1.5, .4); stampB.rotation.y = Math.PI / 2; stampB.rotation.x = 0; ctrG.add(stampB); const sbStand = at(box(.04, .5, .5, M(0x5d3a22)), .17, 1.38, .4); ctrG.add(sbStand);
    const bellD = new THREE.Group(); bellD.position.set(.2, 1.14, -1.0); ctrG.add(bellD); bellD.add(at(cyl(.1, .1, .02, M(0x5d4037), 14), 0, .01, 0)); const bd2 = new THREE.Mesh(new THREE.SphereGeometry(.09, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0xe0e0e0, { r: .2, m: .8 })); bd2.position.y = .02; bellD.add(bd2);
    for (let i = 0; i < 4; i++) { const env = at(box(.02, .16, .24, M(0xfffdf6, { r: .9 })), .25, 1.15, 1.3 + i * .05); env.rotation.z = -1.45; env.position.y = 1.15 + i * .006; ctrG.add(env); }
    const inkp = at(box(.14, .03, .1, M(0x1a237e)), .2, 1.15, -1.6); ctrG.add(inkp); const rstamp = at(cyl(.03, .04, .12, M(0x6d4c41), 8), .2, 1.22, -1.8); ctrG.add(rstamp);
    const scaleG = new THREE.Group(); scaleG.position.set(.18, 1.14, 1.9); ctrG.add(scaleG); scaleG.add(at(cyl(.1, .14, .1, brassM, 14), 0, .05, 0)); scaleG.add(at(cyl(.2, .2, .02, brassM, 18), 0, .16, 0));
    for (let i = 0; i < 6; i++) { const gb = gift(c, .4 + (i % 3) * .12, .3 + (i % 2) * .16, .36, [0x8d6e63, 0xa1887f, 0xd7ccc8][i % 3], 0xc62828); gb.position.set(-7.25, 1.2 + Math.floor(i / 3) * .75, -3.2 + (i % 3) * 1.4); W.add(gb); }
    W.add(at(box(.5, .05, 4.4, ctrM), -7.25, 1.2, -1.6)); W.add(at(box(.5, .05, 4.4, ctrM), -7.25, 1.95, -1.6));
    col(-5.95, -3.4, .45); col(-5.95, -2.5, .45); col(-5.95, -1.6, .45); col(-5.95, -.7, .45); col(-5.95, .2, .45);
    const elfC = elf(c, { s: .6, top: 0x388e3c, hat: 0x1565c0, hair: 0x5d4037 }); elfC.g.position.set(-6.75, -.1, -2.4); elfC.g.rotation.y = Math.PI / 2; W.add(elfC.g);
    /* 우체부 사물함 */
    const lkG = new THREE.Group(); lkG.position.set(-7.22, 0, 2.1); W.add(lkG);
    const lkM = M(0xc62828, { r: .45, m: .1 }), lkIn = M(0x3e2723, { r: .9 });
    lkG.add(at(box(.56, 2.1, 2.5, lkM), 0, 1.05, 0)); lkG.add(at(box(.5, 2.0, 2.4, lkIn), .05, 1.05, 0));
    const lkDoors = [], LKN = [3, 6, 8, 1];
    for (let i = 0; i < 4; i++) { const z = .9 - i * .6; const hg = new THREE.Group(); hg.position.set(.3, 0, z - .29); lkG.add(hg); const d = new THREE.Group(); hg.add(d); d.add(at(box(.04, 1.9, .56, lkM), .0, 1.05, .29)); for (let v = 0; v < 4; v++) d.add(at(box(.045, .03, .3, M(0x7f0000)), .0, 1.7 + v * .07, .29)); d.add(at(sph(.03, railM, 8), .03, 1.05, .5));
      const np = label(c, .14, .14, String(i + 1), '#ffd54f', '#5d1010', 40); np.position.set(.03, 1.88, .29); np.rotation.y = Math.PI / 2; d.add(np);
      const en = new THREE.Mesh(new THREE.PlaneGeometry(.4, .25), new THREE.MeshBasicMaterial({ map: ctex(160, 100, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b08968'; g.lineWidth = 3; g.strokeRect(2, 2, w - 4, h - 4); g.beginPath(); g.moveTo(2, 2); g.lineTo(w / 2, h * .55); g.lineTo(w - 2, 2); g.stroke(); for (let k = 0; k < LKN[i]; k++) { g.fillStyle = '#e53935'; g.fillRect(10 + (k % 5) * 28, 52 + Math.floor(k / 5) * 22, 22, 18); } }) })); en.position.set(.03, 1.38, .29); en.rotation.y = Math.PI / 2; d.add(en);
      lkDoors.push(d); }
    const bagM = M(0x8d5a2b, { r: .7 }); const bagG = new THREE.Group(); bagG.position.set(.08, .92, .3); lkG.add(bagG); bagG.add(at(box(.18, .36, .44, bagM), 0, 0, 0)); bagG.add(at(box(.2, .2, .46, M(0xc62828, { r: .6 })), .01, .1, 0)); bagG.add(at(sph(.04, railM, 8), .11, .05, 0)); const strap = new THREE.Mesh(new THREE.TorusGeometry(.24, .02, 6, 16, Math.PI), bagM); strap.position.set(0, .18, 0); strap.rotation.y = Math.PI / 2; bagG.add(strap);
    for (const z of [-.9, -.3, .9]) { const coat = at(box(.12, .7, .3, M(0x2e7d32, { r: .9 })), .05, 1.35, z); lkG.add(coat); lkG.add(at(new THREE.Mesh(new THREE.ConeGeometry(.12, .3, 10), M(0xd32f2f)), .05, 1.92, z)); }
    const lkTitle = label(c, 1.6, .3, '우체부 사물함', '#2e5a3a', '#fff8e1', 28); lkTitle.position.set(.31, 2.3, 0); lkTitle.rotation.y = Math.PI / 2; lkG.add(lkTitle);
    hit(c, lkG, .8, 2.2, 2.6, .2, 1.1, 0); col(-7.1, 1.45, .45); col(-7.1, 2.1, .45); col(-7.1, 2.75, .45);
    obj('lockers', lkG, [-5.7, 2.1], '우체부 사물함', 2.0);
    /* 편지 들어오는 관 + 텅 빈 바구니 (남서) */
    const BX = -5.75, BZ = 4.65;
    const inT = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, 2.6, 24, 1, true), M(0xb87333, { r: .35, m: .6, side: THREE.DoubleSide })); inT.position.set(BX, H - 1.3, BZ); W.add(inT);
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(.42, .75, .45, 24, 1, true), M(0xb87333, { r: .35, m: .6, side: THREE.DoubleSide })); funnel.position.set(BX, H - 2.82, BZ); W.add(funnel);
    for (const y of [H - .5, H - 1.6, H - 2.5]) { const rg = new THREE.Mesh(new THREE.TorusGeometry(.44, .04, 6, 20), railM); rg.rotation.x = Math.PI / 2; rg.position.set(BX, y, BZ); W.add(rg); }
    const inSign = label(c, 1.6, .3, '세계 어린이 편지 ⬇', '#fff8e1', '#1b5e20', 26); inSign.position.set(BX + .55, H - 1.0, BZ - .5); inSign.rotation.y = Math.PI / 4; W.add(inSign);
    const bkG = new THREE.Group(); bkG.position.set(BX, 0, BZ); W.add(bkG);
    const wickT = ctex(128, 64, (g, w, h) => { g.fillStyle = '#b8864b'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) for (let x = (y / 8 % 2) * 8; x < w; x += 16) { g.fillStyle = '#d4a66a'; g.fillRect(x, y, 10, 6); } g.fillStyle = 'rgba(80,50,20,.35)'; for (let y = 0; y < h; y += 8) g.fillRect(0, y + 6, w, 2); }, [6, 2]);
    bkG.add(at(new THREE.Mesh(new THREE.CylinderGeometry(1.0, .85, .75, 30, 1, true), M(0xffffff, { r: .9, map: wickT, side: THREE.DoubleSide })), 0, .375, 0));
    const brim = new THREE.Mesh(new THREE.TorusGeometry(1.0, .07, 8, 30), M(0x9c6b35, { r: .8 })); brim.rotation.x = Math.PI / 2; brim.position.y = .75; bkG.add(brim);
    bkG.add(at(cyl(.85, .85, .04, M(0xd9b26f, { r: 1 }), 30), 0, .1, 0)); for (let i = 0; i < 26; i++) { const st = box(.02, .02, .3 + rr() * .3, M(0xe6c77f)); st.position.set((rr() - .5) * 1.4, .14, (rr() - .5) * 1.4); st.rotation.y = rr() * 3; bkG.add(st); }
    const bkSign = label(c, 1.2, .26, '편지 바구니', '#7f1d1d', '#fff3c4', 26); bkSign.position.set(.0, .62, -1.02); bkSign.rotation.y = Math.PI; bkG.add(bkSign);
    const bkSign2 = label(c, 1.2, .26, '편지 바구니', '#7f1d1d', '#fff3c4', 26); bkSign2.position.set(.72, .55, -.72); bkSign2.rotation.y = Math.PI * .75; bkG.add(bkSign2);
    const fluff = at(sph(.06, M(0xd32f2f, { r: 1 }), 8), .55, .79, -.62); bkG.add(fluff); bkG.add(at(sph(.04, M(0xffffff, { r: 1 }), 8), .6, .82, -.58));
    col(BX, BZ, 1.15);
    obj('basket', bkG, [-4.3, 3.3], '텅 빈 편지 바구니', 2.0);
    /* 큰 장화 발자국 (바구니 → 뒷문) + 과자 부스러기 */
    const prM = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: ctex(64, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(60,40,30,.55)'; g.beginPath(); g.ellipse(w / 2, h * .32, w * .38, h * .27, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(w / 2, h * .8, w * .3, h * .15, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(w * (.3 + rr() * .4), h * (.2 + rr() * .7), 2, 0, 7); g.fill(); } }) });
    const prPath = [[-4.7, 3.9], [-4.1, 3.0], [-3.4, 2.0], [-2.9, .9], [-3.0, -.3], [-3.5, -1.4], [-4.2, -2.4], [-4.9, -3.3], [-5.6, -4.2]];
    prPath.forEach(([x, z], i) => { const nx = prPath[Math.min(i + 1, prPath.length - 1)], pv = prPath[Math.max(i - 1, 0)]; const ang = Math.atan2(nx[0] - pv[0], nx[1] - pv[1]); const s = (i % 2 ? 1 : -1) * .17; const p = new THREE.Mesh(new THREE.PlaneGeometry(.34, .62), prM); p.rotation.x = -Math.PI / 2; p.rotation.z = -ang + Math.PI; p.position.set(x + Math.cos(ang) * s, .008 + i * .0004, z - Math.sin(ang) * s); W.add(p); });
    for (let i = 0; i < 14; i++) { const t = rr() * (prPath.length - 1); const k = Math.floor(t), f = t - k; const a = prPath[k], b = prPath[Math.min(k + 1, prPath.length - 1)]; const cr = box(.05, .025, .04, M(0xc68642, { r: .9 })); cr.position.set(a[0] + (b[0] - a[0]) * f + (rr() - .5) * .4, .013, a[1] + (b[1] - a[1]) * f + (rr() - .5) * .4); cr.rotation.y = rr() * 3; W.add(cr); }
    /* 찢어진 내 편지 조각 */
    const pcG = new THREE.Group(); pcG.position.set(-3.85, 0, 3.75); W.add(pcG); const pcs = [];
    [[-.2, .1, .3], [.18, -.12, -.5], [.05, .28, 1.1], [-.3, -.22, 2.0]].forEach(([x, z, r], i) => { const pc = new THREE.Mesh(new THREE.PlaneGeometry(.3, .22), M(0xfffef6, { r: .9, side: THREE.DoubleSide, map: ctex(96, 64, (g, w, h) => { g.fillStyle = '#fffef6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#cfe0f2'; g.lineWidth = 2; for (let y = 14; y < h; y += 14) { g.beginPath(); g.moveTo(4, y); g.lineTo(w - 4, y); g.stroke(); } g.strokeStyle = '#3e2723'; g.lineWidth = 2; for (let y = 10; y < h - 4; y += 14) { g.beginPath(); g.moveTo(8, y); for (let x = 8; x < w - 10; x += 6) g.lineTo(x, y + (rr() - .5) * 4); g.stroke(); } }) })); pc.rotation.x = -Math.PI / 2; pc.rotation.z = r; pc.position.set(x, .012 + i * .002, z); pcG.add(pc); pcs.push(pc); });
    hit(c, pcG, .9, .2, .9, 0, .1, 0);
    obj('pieces', pcG, [-3.6, 3.0], '찢어진 편지 조각', 1.7);
    /* 크리스마스 트리 (가운데) */
    const TX = CX, TZ = CZ; const trG = new THREE.Group(); trG.position.set(TX, 0, TZ); W.add(trG);
    trG.add(at(cyl(.55, .45, .5, M(0x8d5a2b, { r: .8 }), 18), 0, .25, 0)); for (const y of [.08, .42]) { const hb2 = new THREE.Mesh(new THREE.TorusGeometry(.53, .03, 6, 20), brassM); hb2.rotation.x = Math.PI / 2; hb2.position.y = y; trG.add(hb2); }
    const skirt = new THREE.Mesh(new THREE.CircleGeometry(1.7, 36), M(0xb71c1c, { r: .9 })); skirt.rotation.x = -Math.PI / 2; skirt.position.y = .012; trG.add(skirt);
    const needleT = ctex(128, 128, (g, w, h) => { g.fillStyle = '#1f5a32'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.strokeStyle = ['#2e7d44', '#174a29', '#3f8f55', '#1b5e33'][i % 4]; g.lineWidth = 2; const x = rr() * w, y = rr() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rr() - .5) * 8, y + 8 + rr() * 6); g.stroke(); } }, [3, 1]);
    const tierM = M(0xffffff, { r: .9, map: needleT });
    const tiers = [[1.75, 1.3, .55], [1.5, 1.2, 1.35], [1.22, 1.1, 2.12], [.95, 1.0, 2.85], [.68, .9, 3.55], [.42, .8, 4.2]];
    for (const [r, h, y] of tiers) { const cn = new THREE.Mesh(new THREE.ConeGeometry(r, h, 22, 1, true), tierM); cn.position.y = y + h / 2; trG.add(cn); const un = new THREE.Mesh(new THREE.CircleGeometry(r, 22), M(0x163f24, { r: 1 })); un.rotation.x = Math.PI / 2; un.position.y = y + .01; trG.add(un); }
    trG.add(at(cyl(.12, .15, 4.4, M(0x4e342e), 8), 0, 2.6, 0));
    const ornCols = [0xd32f2f, 0xffc107, 0x1e88e5, 0xeceff1, 0x8e24aa]; const orn = [];
    for (let i = 0; i < 46; i++) { const ti = i % tiers.length, [r, h, y] = tiers[ti]; const v = .2 + rr() * .7; const rad2 = r * (1 - v) * .97 + .04, a = rr() * Math.PI * 2; const m = M(ornCols[i % 5], { r: .2, m: .5, e: ornCols[i % 5], ei: .08 }); const o = sph(.07 + rr() * .04, m, 12); o.position.set(Math.cos(a) * rad2, y + h * v - .05, Math.sin(a) * rad2); trG.add(o); orn.push(o); }
    for (let i = 0; i < 9; i++) { const a = i * 2.3 + .5, ti = 1 + (i % 4), [r, h, y] = tiers[ti]; const v = .55, rad2 = r * (1 - v) + .05; const bl = new THREE.Mesh(new THREE.ConeGeometry(.08, .13, 10, 1, true), M(0xffd54f, { r: .25, m: .7, side: THREE.DoubleSide })); bl.position.set(Math.cos(a) * rad2, y + h * v, Math.sin(a) * rad2); trG.add(bl); }
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + .3, [r, h, y] = tiers[1 + (i % 3)]; const cc = candyCane(c, .3, .018); cc.position.set(Math.cos(a) * r * .55, y + h * .4, Math.sin(a) * r * .55); cc.rotation.y = -a; trG.add(cc); }
    const helix = []; for (let i = 0; i <= 220; i++) { const t = i / 220; const y = .7 + t * 4.4; const r = 1.62 * (1 - (y - .55) / 5.2) + .05; const a = t * Math.PI * 2 * 5.5; helix.push([Math.cos(a) * r, y, Math.sin(a) * r]); }
    const tLights = bulbs(c, helix, [0xff5252, 0xffd740, 0x40c4ff, 0x69f0ae], .17); tLights.forEach(p => trG.add(p));
    const garl = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helix.map(([x, y, z]) => new THREE.Vector3(x * 1.02, y - .1, z * 1.02))), 300, .022, 5, false), M(0xffd54f, { r: .3, m: .6, e: 0x5a3c00, ei: .3 })); trG.add(garl);
    const topStar = starShape(c, .32, .08, M(0xffd54f, { r: .25, m: .5, e: 0xffb300, ei: .9 })); topStar.position.y = 5.32; trG.add(topStar); const sGlow = sprite(c, glowTex(c, '255,220,120'), 1.6, .8); sGlow.position.y = 5.32; trG.add(sGlow);
    col(TX, TZ, 1.55);
    /* 선물 더미 (헛다리) */
    const gfG = new THREE.Group(); gfG.position.set(TX, 0, TZ + 1.7); W.add(gfG);
    [[-.7, .1, .55, .45, .5, 0xd32f2f, 0xffd54f], [-.05, .2, .42, .6, .42, 0x1565c0, 0xffffff], [.55, 0, .5, .35, .5, 0x2e7d32, 0xd32f2f], [.25, -.4, .36, .3, .36, 0xffd54f, 0xc62828], [-.45, -.35, .3, .26, .3, 0x8e24aa, 0xffd54f]].forEach(([x, z, w, h, d, cc, rb], i) => { const gb = gift(c, w, h, d, cc, rb); gb.position.set(x, 0, z); gb.rotation.y = i * .5; gfG.add(gb); });
    hit(c, gfG, 1.8, .7, 1.0, 0, .35, 0);
    obj('gifts', gfG, [TX, TZ + 3.0], '트리 밑 선물 더미', 1.8);
    /* 방울이 */
    const el = elf(c, { s: .64, top: 0x2e7d32, hat: 0xd32f2f, hair: 0xa0522d, pony: 0xffd54f }); el.g.position.set(-2.9, 0, 1.75); el.g.rotation.y = Math.atan2(-4.3 + 2.9, 3.1 - 1.75); W.add(el.g);
    const elBag = at(box(.16, .2, .08, bagM), .2, .62, .05); el.inner.add(elBag);
    const elG = new THREE.Group(); elG.position.set(-2.9, 0, 1.75); W.add(elG); hit(c, elG, .7, 1.2, .7, 0, .6, 0); col(-2.9, 1.75, .35);
    obj('elf', elG, [-3.7, 2.6], '요정 우체부 방울이', 1.9);
    const elSay = bubble(c, '덜덜덜…', .9); elSay.position.set(-2.9, 1.42, 1.75); W.add(elSay);
    /* 알림판 (남쪽 벽) */
    const ntG = new THREE.Group(); ntG.position.set(-1.95, 0, HD - .04); W.add(ntG);
    const ntT = ctex(512, 360, (g, w, h) => { g.fillStyle = '#b5835a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rr() < .5 ? '120,80,50' : '210,170,120'},.35)`; g.fillRect(rr() * w, rr() * h, 3, 3); } g.strokeStyle = '#5d3a22'; g.lineWidth = 16; g.strokeRect(0, 0, w, h);
      const note = (x, y, ww, hh, bg, lines, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = bg; g.fillRect(-ww / 2, -hh / 2, ww, hh); g.fillStyle = '#c62828'; g.beginPath(); g.arc(0, -hh / 2 + 10, 6, 0, 7); g.fill(); lines.forEach((t, i) => TXT(g, t, 0, -hh / 2 + 34 + i * 30, 23, '#3e2723')); g.restore(); };
      note(130, 95, 210, 130, '#fff9c4', ['🦌 썰매 출발', '밤 12시 정각!'], -.05); note(370, 105, 230, 150, '#ffffff', ['산타 할아버지 말씀', '어린이 편지는', '한 통도 빼지 않고', '내가 다 읽는단다!'], .04); note(140, 265, 220, 140, '#e1f5fe', ['순록 당근은', '요정 간식 창고에', '(번호 = 배고픈 순록', '당근 수 모두 더하기)'], .03); note(375, 270, 220, 120, '#ffe0e0', ['미끄럼관은', '우체부 가방 멘', '우체부만!'], -.04); });
    ntG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.2), M(0xffffff, { r: .9, map: ntT })), 0, 1.85, -.01)); ntG.children[0].rotation.y = Math.PI;
    const ntHold = new THREE.Group(); ntHold.position.set(-1.95, 0, HD - .3); W.add(ntHold); hit(c, ntHold, 1.8, 1.3, .2, 0, 1.85, .2);
    obj('notice', ntHold, [-1.95, 4.4], '우체국 알림판', 1.9);
    /* 벽난로 (동쪽) */
    const FX = HW, FZ = -1.6; const fpG = new THREE.Group(); fpG.position.set(FX, 0, FZ); W.add(fpG);
    const brickM = M(0xffffff, { r: .85, map: brickTex2(c, [2, 3]) }), brickM2 = M(0xffffff, { r: .85, map: brickTex2(c, [1.5, 2.5]) });
    fpG.add(at(box(.6, H, 2.4, brickM), -.3, H / 2, 0)); fpG.add(at(box(.3, 1.5, .55, brickM2), -.75, .75, -1.0)); fpG.add(at(box(.3, 1.5, .55, brickM2), -.75, .75, 1.0)); fpG.add(at(box(.3, .4, 2.6, brickM2), -.75, 1.3, 0));
    fpG.add(at(box(.08, 1.1, 1.45, M(0x1a0f0a, { r: 1 })), -.62, .55, 0)); fpG.add(at(box(.9, .1, 2.9, M(0x8a8178, { r: .8 })), -.9, .05, 0));
    fpG.add(at(box(.42, .1, 2.95, M(0x5d3a22, { r: .55 })), -.85, 1.53, 0));
    for (let i = 0; i < 3; i++) { const lg = cyl(.08, .08, .75, M(0x5d4037, { r: .9 }), 8); lg.rotation.z = Math.PI / 2; lg.rotation.y = .3 * (i - 1); lg.position.set(-.45, .16 + (i === 2 ? .12 : 0), -.15 + i * .15); fpG.add(lg); }
    const flames = []; for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.12 - (i % 2) * .03, .5, 8), M(i % 2 ? 0xffd54f : 0xff7043, { e: i % 2 ? 0xffc107 : 0xff5722, ei: 1.4, t: true, op: .9 })); f.position.set(-.45, .38, -.3 + i * .15); fpG.add(f); flames.push(f); }
    const fGlow = sprite(c, glowTex(c, '255,150,60'), 1.6, .7); fGlow.position.set(-.5, .55, 0); fpG.add(fGlow);
    const potG = new THREE.Group(); potG.position.set(-.5, .78, 0); fpG.add(potG); potG.add(new THREE.Mesh(new THREE.SphereGeometry(.22, 18, 10, 0, Math.PI * 2, Math.PI * .35, Math.PI * .65), M(0xb87333, { r: .35, m: .6, side: THREE.DoubleSide }))); const coc = new THREE.Mesh(new THREE.CircleGeometry(.19, 18), M(0x5d3317, { r: .4, e: 0x2a1205, ei: .3 })); coc.rotation.x = -Math.PI / 2; coc.position.y = .1; potG.add(coc); potG.position.y = .7;
    potG.add(rod(c, [-.2, .1, 0], [0, .45, 0], .012, M(0x333333), 5)); potG.add(rod(c, [.2, .1, 0], [0, .45, 0], .012, M(0x333333), 5)); fpG.add(rod(c, [-.05, 1.25, 0], [-.5, 1.25, 0], .02, M(0x333333), 5));
    const steam = []; for (let i = 0; i < 6; i++) { const s = sprite(c, glowTex(c, '255,255,255'), .35, .3, false); s.position.set(-.5, 1.0, 0); fpG.add(s); steam.push(s); }
    const stkNames = ['구름', '번개', '눈꽃', '별똥', '바람', '콩이'], stkCols = [0xc62828, 0x2e7d32, 0xc62828, 0x2e7d32, 0xc62828, 0x2e7d32];
    const SZ = [-1.25, -.88, -.51, .51, .88, 1.25]; for (let i = 0; i < 6; i++) { const st = stocking(c, stkCols[i]); st.position.set(-1.07, 1.48, SZ[i]); st.rotation.y = -Math.PI / 2; fpG.add(st); const tg = label(c, .22, .1, stkNames[i], '#fff8e1', '#5d1010', 30); tg.position.set(-1.14, 1.4, SZ[i]); tg.rotation.y = -Math.PI / 2; fpG.add(tg); }
    const mGar = sag([-.95, 1.62, -1.45], [-.95, 1.62, 1.45], 18, .12); fpG.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mGar.map(p => new THREE.Vector3(...p))), 40, .07, 7, false), M(0x1e5631, { r: .9 }))); bulbs(c, mGar, [0xff5252, 0xffd740, 0x40c4ff], .14).forEach(p => fpG.add(p));
    const clockG = new THREE.Group(); clockG.position.set(-.8, 1.58, 0); fpG.add(clockG); clockG.add(at(box(.18, .36, .42, M(0x5d3a22, { r: .5 })), 0, .18, 0)); const cf = new THREE.Mesh(new THREE.CircleGeometry(.14, 24), new THREE.MeshBasicMaterial({ map: ctex(128, 128, (g, w) => { g.fillStyle = '#fff8e1'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#3e2723'; for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2 - Math.PI / 2; TXT(g, String(i), 64 + Math.cos(a) * 48, 64 + Math.sin(a) * 48, 18, '#3e2723'); } g.strokeStyle = '#3e2723'; g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 - 26, 64 + 15); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 20); g.stroke(); }) })); cf.position.set(-.095, .22, 0); cf.rotation.y = -Math.PI / 2; clockG.add(cf);
    const wr3 = wreath(c, .55); wr3.position.set(-.61, 3.3, 0); wr3.rotation.y = -Math.PI / 2; fpG.add(wr3);
    col(6.95, -1.6, .75); col(6.95, -2.6, .5); col(6.95, -.6, .5);
    const potHold = new THREE.Group(); potHold.position.set(FX - .5, 0, FZ); W.add(potHold); hit(c, potHold, .6, .6, .6, 0, 1.0, 0);
    obj('pot', potHold, [5.6, -1.6], '코코아 냄비', 1.9);
    const mugG = new THREE.Group(); mugG.position.set(FX - .82, 1.58, FZ + 1.15); W.add(mugG);
    const mugB = new THREE.Mesh(new THREE.CylinderGeometry(.11, .1, .22, 18, 1, true), M(0xffffff, { r: .4, side: THREE.DoubleSide, map: ctex(128, 64, (g, w, h) => { g.fillStyle = '#fafafa'; g.fillRect(0, 0, w, h); g.fillStyle = '#c62828'; g.fillRect(0, 0, w, 12); g.fillRect(0, h - 10, w, 10); g.fillStyle = '#f5c9aa'; g.beginPath(); g.arc(w * .25, h * .5, 12, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(w * .25, h * .62, 11, 0, Math.PI); g.fill(); g.fillStyle = '#c62828'; g.beginPath(); g.moveTo(w * .25 - 13, h * .42); g.lineTo(w * .25 + 13, h * .42); g.lineTo(w * .25 + 4, h * .1); g.fill(); g.fillStyle = '#c62828'; TXT(g, '할아버지 컵', w * .7, h * .5, 16, '#c62828'); }) }));
    mugB.position.y = .11; mugG.add(mugB); mugG.add(at(cyl(.1, .1, .01, M(0xfafafa), 16), 0, .005, 0)); const hdl = new THREE.Mesh(new THREE.TorusGeometry(.06, .018, 6, 12, Math.PI), M(0xfafafa, { r: .4 })); hdl.position.set(0, .11, .11); hdl.rotation.set(0, Math.PI / 2, -Math.PI / 2); mugG.add(hdl); hit(c, mugG, .35, .35, .35, 0, .12, 0);
    const mugHold = new THREE.Group(); mugHold.position.set(FX - .82, 0, FZ + 1.15); W.add(mugHold); mugHold.attach(mugG);
    obj('mug', mugHold, [5.6, -.4], '산타 할아버지 머그컵', 1.9);
    /* 안락의자 + 과자 접시 + 숨은 요정 */
    const chG = new THREE.Group(); chG.position.set(5.2, 0, 1.35); chG.rotation.y = Math.atan2(7.2 - 5.2, -1.6 - 1.35); W.add(chG); const velM = M(0x9b1c1c, { r: .9 });
    chG.add(at(box(1.05, .45, .95, velM), 0, .3, 0)); chG.add(at(box(1.05, 1.0, .25, velM), 0, .8, -.42)); for (const k of [-1, 1]) chG.add(at(box(.2, .62, .9, velM), k * .55, .45, 0)); chG.add(at(box(.9, .14, .75, M(0xb71c1c, { r: .95 })), 0, .58, .05));
    const blk = at(box(.7, .04, .6, M(0xffffff, { r: 1, map: quiltTex(c) })), .1, .66, .1); blk.rotation.y = .3; chG.add(blk);
    col(5.2, 1.35, .7);
    const tbG = new THREE.Group(); tbG.position.set(6.2, 0, 2.15); W.add(tbG); tbG.add(at(cyl(.3, .3, .04, M(0x6d4c41), 18), 0, .62, 0)); tbG.add(at(cyl(.04, .06, .6, M(0x5d4037), 8), 0, .31, 0)); tbG.add(at(cyl(.18, .16, .02, M(0xffffff, { r: .3 }), 16), 0, .65, 0)); for (let i = 0; i < 5; i++) tbG.add(at(box(.04, .02, .03, M(0xc68642)), (rr() - .5) * .2, .67, (rr() - .5) * .2)); const glass = at(cyl(.04, .035, .14, M(0xffffff, { t: true, op: .5 }), 10), .12, .71, -.08); tbG.add(glass); col(6.2, 2.15, .35);
    const elfH = elf(c, { s: .55, top: 0xc62828, bot: 0x2e7d32, hat: 0x2e7d32 }); elfH.g.position.set(4.75, -.5, 2.0); elfH.g.rotation.y = Math.atan2(-4.75, -2.0); W.add(elfH.g);
    /* 요정 간식 창고 */
    const snG = new THREE.Group(); snG.position.set(HW - .3, 0, 3.25); W.add(snG);
    const cupM2 = M(0x2e6b3f, { r: .55 }); snG.add(at(box(.58, 2.3, 1.5, cupM2), 0, 1.15, 0)); snG.add(at(box(.62, .12, 1.6, M(0x1f4a2b)), 0, 2.33, 0));
    const snIn = at(box(.5, 2.1, 1.4, M(0x3e2a1e, { r: .9 })), .05, 1.15, 0); snG.add(snIn);
    const snDoors = []; for (const k of [-1, 1]) { const hg = new THREE.Group(); hg.position.set(-.3, 0, k * .72); snG.add(hg); const d = new THREE.Group(); hg.add(d); d.add(at(box(.05, 2.1, .7, cupM2), 0, 1.15, -k * .35)); d.add(at(box(.06, 1.5, .5, M(0x3d8b55, { r: .5 })), -.01, 1.15, -k * .35)); d.add(at(sph(.04, railM, 8), -.05, 1.15, -k * .62)); snDoors.push(d); }
    const snEmb = new THREE.Mesh(new THREE.CircleGeometry(.2, 20), new THREE.MeshBasicMaterial({ map: ctex(128, 128, (g, w) => { g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); drawCarrot(g, 52, 66, 80); g.strokeStyle = '#c62828'; g.lineWidth = 10; g.beginPath(); g.moveTo(92, 110); g.lineTo(92, 40); g.arc(80, 40, 12, 0, Math.PI, true); g.stroke(); }) })); snEmb.position.set(-.34, 1.95, .38); snEmb.rotation.y = -Math.PI / 2; snDoors[0].add(snEmb);
    const kp = new THREE.Mesh(new THREE.PlaneGeometry(.22, .3), new THREE.MeshBasicMaterial({ map: ctex(96, 128, (g, w, h) => { g.fillStyle = '#c8a24a'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b2a1b'; g.fillRect(10, 8, w - 20, 22); for (let i = 0; i < 9; i++) { g.fillStyle = '#fff8e1'; g.fillRect(14 + (i % 3) * 24, 40 + Math.floor(i / 3) * 26, 18, 18); TXT(g, String(i + 1), 23 + (i % 3) * 24, 50 + Math.floor(i / 3) * 26, 14, '#3e2723'); } }) })); kp.position.set(-.34, 1.3, -.3); kp.rotation.y = -Math.PI / 2; snDoors[1].add(kp);
    const snSign = label(c, 1.3, .28, '요정 간식 창고', '#7f1d1d', '#fff3c4', 28); snSign.position.set(-.32, 2.58, 0); snSign.rotation.y = -Math.PI / 2; snG.add(snSign);
    const carrots = new THREE.Group(); carrots.position.set(.05, 1.0, 0); snG.add(carrots); carrots.add(at(cyl(.22, .18, .2, M(0xb8864b, { r: .9 }), 14), 0, 0, 0)); for (let i = 0; i < 13; i++) { const cr = new THREE.Mesh(new THREE.ConeGeometry(.035, .28, 8), M(0xff8f1f, { r: .6 })); const a = i * 2.4; cr.position.set(Math.cos(a) * .1, .2, Math.sin(a) * .1); cr.rotation.set(Math.PI + Math.sin(a) * .3, 0, Math.cos(a) * .3); carrots.add(cr); }
    for (const [y, cc] of [[1.6, 0xffcc80], [.5, 0xffffff]]) for (let i = 0; i < 4; i++) snG.add(at(cyl(.08, .08, .03, M(cc, { r: .8 }), 12), .05, y, -.45 + i * .3));
    for (let i = 0; i < 3; i++) { const cc = candyCane(c, .4, .025); cc.position.set(.05, 1.75, .3 + i * .1); cc.rotation.y = Math.PI / 2; snG.add(cc); }
    col(HW - .3, 3.25, .8);
    obj('snack', snG, [5.9, 3.25], '요정 간식 창고', 1.9);
    /* 별 등불·벽 화환·줄전구 */
    const starLs = [];
    for (const [x, y, z, s] of [[-4.2, 4.6, 2.6, .5], [3.8, 4.7, 2.8, .55], [-1.8, 4.5, -3.6, .45], [5.2, 4.8, -.5, .4]]) { const st = starShape(c, s, .2, M(0xfff1c1, { r: .6, e: 0xffc04d, ei: .85 })); st.position.set(x, y, z); W.add(st); W.add(rod(c, [x, y + s * .9, z], [x, H, z], .008, M(0x333333), 4)); const gl = sprite(c, glowTex(c, '255,210,130'), s * 4, .5); gl.position.set(x, y, z); W.add(gl); starLs.push(st); }
    const wallLights = []; for (const [a, b] of [[[-7.3, 5.0, -5.8], [-7.3, 5.0, 5.8]], [[7.3, 5.0, -5.8], [7.3, 5.0, 5.8]], [[-7.3, 5.0, 5.8], [7.3, 5.0, 5.8]], [[-7.3, 5.0, -5.8], [7.3, 5.0, -5.8]]]) { const n = Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 1.6); for (let i = 0; i < n; i++) { const p0 = [a[0] + (b[0] - a[0]) * i / n, a[1], a[2] + (b[2] - a[2]) * i / n], p1 = [a[0] + (b[0] - a[0]) * (i + 1) / n, a[1], a[2] + (b[2] - a[2]) * (i + 1) / n]; const pts = sag(p0, p1, 10, .35); W.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 16, .06, 6, false), M(0x1e5631, { r: .9 }))); wallLights.push(...pts); W.add(at(sph(.07, M(0xc62828, { r: .5 }), 8), p0[0], p0[1], p0[2])); } }
    const wLights = bulbs(c, wallLights, [0xff5252, 0xffd740, 0x40c4ff, 0x69f0ae], .16); wLights.forEach(p => W.add(p));
    return { P, W, camR: camera, up: new THREE.Vector3(0, 1, 0), fade, lamps, fireL, flames, fGlow, steam, caps, tubeC, tLights, wLights, orn, sGlow, el, elSay, elfC, elfH, snoreR1, bdHinge, porth, lkDoors, bagG, snDoors, carrots, jawL, jawU, mouthBack, chuteIn, mbFace, mugG, pcG, starLs, potG };
  },
  objects: {
    elf(a) {
      if (needFree1(a)) return;
      if (!a.flag('talk')) { a.setFlag('talk'); a.done('elf'); a.look('🧝 요정 우체부 방울이', `<div class="paper" style="line-height:1.8">“앗, 어린이다! 우체통이 너를 데려왔구나. 나는 요정 우체부 <b>방울이</b>야.<br>큰일 났어! 오늘 밤 <b>12시</b>에 산타 할아버지 썰매가 떠나야 하는데, 세계 어린이 편지가 <b>바구니에서 몽땅 사라졌어</b>. 산타 할아버지도 아침부터 안 보이셔.<br>게다가 뒷마당에서 <b>괴물 소리</b>가 나… 크르렁… 드르렁… 😱 뒷문은 마당 쪽 빗장이 걸려서 열리지도 않아.<br>마당에 가려면 저 <b>빨간 우체통 미끄럼관</b>을 타야 해. 그런데 우체통은 <b>바르게 쓴 편지</b>만 꿀꺽 삼키고, 미끄럼관은 <b>우체부 가방</b>을 멘 우체부만 탈 수 있어!”</div>`, 'elf'); return; }
      let m;
      if (!a.flag('mailed')) m = a.has('pieces') ? '“편지 조각을 주웠구나! 우체통을 눌러서 차례대로 이어 붙여 봐.”' : '“바구니 옆에 떨어진 종이 조각… 혹시 네 편지 아니야?”';
      else if (!a.flag('lockers')) m = '“우체통이 입을 쩍 벌렸어! 이제 <b>우체부 가방</b>만 있으면 돼. 사물함 봉투에 우표를 10장씩!”';
      else if (!a.flag('slid')) m = '“가방을 <b>골라서</b> 우체통을 눌러 봐. 슝~ 하고 마당까지 금방이야!”';
      else if (!a.flag('snack')) m = '“순록들이 배가 고프다고? 당근은 <b>요정 간식 창고</b>에 있어. 번호는 <b>배고픈 순록들이 먹을 당근 수</b>를 모두 더한 수야!”';
      else if (!a.flag('cocoa') && !a.flag('awake')) m = a.flag('heard') ? '“괴물이 ‘코코아’라고 잠꼬대를 했다고?! 벽난로에 코코아가 끓고 있어. 선반의 <b>머그컵</b>에 담아 가!”' : '“괴물이 무서워… 그래도 마당에서 괴물이 하는 말을 잘 들어 봐. 무언가 원하는 게 있는 것 같아.”';
      else m = '“어서 마당으로! 썰매가 12시에 떠나야 해!”';
      a.toast(`🧝 ${m}`, 3800);
    },
    basket(a) { if (needFree1(a)) return; a.setFlag('basket'); a.done('basket'); a.look('🧺 텅 빈 편지 바구니', '<p>세계 어린이들이 보낸 편지가 천장 관을 타고 이 바구니로 들어와요. 그런데 지금은 <b>한 통도 없어요</b>.</p><p>바구니 둘레에 <b>엄청 큰 장화 발자국</b>이 찍혀 있어요. 요정들 발보다 훨씬 커요! 발자국은 <b>뒷문</b> 쪽으로 이어지고, 길에는 <b>과자 부스러기</b>가 떨어져 있어요. 바구니 끝에는 <b>빨간 털 뭉치</b>가 걸려 있어요.</p>', 'basket'); },
    pieces(a) { if (needFree1(a)) return; if (a.has('pieces') || a.flag('mailed')) return; a.setFlag('pieces'); a.done('pieces'); const r = a.refsOf(0); if (r) r.pcG.visible = false; a.give('pieces', '우체통에 빨려 들어올 때 네 조각으로 찢어진 내 편지예요.'); },
    mailbox(a, sel) {
      if (needFree1(a)) return; const r = a.refsOf(0);
      if (!a.flag('mailed')) {
        if (sel === 'pieces') { a.lock({ type: 'order', title: '빨간 우체통', intro: '<p>우체통 입에 쪽지가 붙어 있어요: <b>“바르게 이어 붙인 편지만 꿀꺽!”</b></p><p>내 편지 조각 네 개를 <b>편지 차례</b>대로 눌러요.</p>', items: ['to', 'hi', 'wish', 'bye'].map(k => ({ k, n: PIECE[k][0], svg: pieceSVG(k, 200) })), order: ['to', 'hi', 'wish', 'bye'],
          ok: '꿀꺽! 우체통이 편지를 삼키고 입을 쩍 벌렸어요.', onSolve: () => { a.take('pieces'); a.setFlag('mailed'); if (r) r.mo = 0; setTimeout(() => a.toast('우체통 입 속에 빙글빙글 <b>미끄럼관</b>이 보여요! 우체부 가방이 있으면 탈 수 있대요.', 3200), 1300); } }); return; }
        if (sel) { a.wrongItem(); return; }
        a.toast('빨간 우체통이 입을 꼭 다물고 있어요. 쪽지: <b>“바르게 이어 붙인 편지만 꿀꺽!”</b>', 2800); return; }
      if (sel === 'bag' || a.flag('slid')) { if (sel === 'bag') a.take('bag'); a.setFlag('slid'); a.done('mailbox'); const S = a.S; if (r) { r.sl = 0; r.x0 = S && typeof S.x === 'number' ? S.x : 4.9; r.z0 = S && typeof S.z === 'number' ? S.z : -3.5; r.y0 = S && typeof S.yaw === 'number' ? S.yaw : 0; }
        a.toast(a.flag('r2') ? '다시 미끄럼관으로 슝~' : '우체부 가방을 메고 우체통 입 속으로… 하나, 둘, 셋! 슝~', 2000);
        setTimeout(() => { const r2 = a.refsOf(1); room2.start = { x: 5.0, z: 3.6, yaw: 2.05 }; if (r2) r2.ar = 0; a.goRoom(1); }, 1700); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('우체통 입 속에 빙글빙글 미끄럼관이 보여요. <b>우체부 가방</b>을 멘 우체부만 탈 수 있대요!', 2800);
    },
    lockers(a, sel) {
      if (needFree1(a)) return;
      if (a.flag('lockers')) { a.toast('사물함에는 요정 우체부 옷과 모자만 걸려 있어요.', 1800); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '우체부 사물함', intro: '<p>사물함 문마다 봉투가 붙어 있어요. 산타 우체국 규칙: <b>편지 한 통에는 눈송이 우표 10장!</b></p><p>봉투마다 우표를 몇 장 더 붙여야 <b>10장</b>이 될까요? 알맞게 짝지어요.</p>',
        left: LKN_().map((n, i) => `${envSVG(n, (i + 1) + '번')} <b>${n}장</b> +`), right: ['우표 2장', '우표 4장', '우표 5장', '우표 7장', '우표 9장'], answer: [3, 1, 0, 4],
        ok: '딸깍딸깍! 사물함 문이 모두 열렸어요.', onSolve: () => { a.setFlag('lockers'); a.done('lockers'); const r = a.refsOf(0); if (r) r.lk = 0; setTimeout(() => a.give('bag', '산타 우체국 꼬마 우체부 가방이에요. 이걸 메면 나도 우체부!'), 1300); } });
    },
    notice(a) { if (needFree1(a)) return; a.setFlag('notice'); a.done('notice'); a.look('📌 우체국 알림판', '<div class="paper" style="line-height:1.9">🦌 <b>썰매 출발: 밤 12시 정각!</b><br>🎅 산타 할아버지 말씀: “어린이 편지는 <b>한 통도 빼지 않고 내가 다 읽는단다!</b>”<br>🥕 순록 당근은 <b>요정 간식 창고</b>에 (번호 = <b>배고픈 순록들이 먹을 당근 수</b>를 모두 더하기)<br>👜 미끄럼관은 <b>우체부 가방</b>을 멘 우체부만!</div>', 'notice'); },
    sortwall(a) { if (needFree1(a)) return; a.setFlag('sortwall'); a.done('sortwall'); a.look('📮 편지 분류 벽', `<p>칸마다 번지수가 붙어 있어요. <b>왼쪽은 짝수 번지</b>(2, 4, 6, 8 …), <b>오른쪽은 홀수 번지</b>(1, 3, 5, 7 …) 칸이에요.</p>${SV('0 0 360 96', 360, '<g font-family="Jua, sans-serif"><text x="90" y="20" font-size="16" text-anchor="middle" fill="#b71c1c">짝수: 둘씩 짝이 딱 맞아요</text>' + [0, 1, 2].map(i => `<circle cx="${50 + i * 30}" cy="44" r="9" fill="#e53935"/><circle cx="${50 + i * 30}" cy="68" r="9" fill="#e53935"/>`).join('') + '<text x="90" y="92" font-size="14" text-anchor="middle" fill="#5d4037">6 = 둘씩 3묶음</text><text x="270" y="20" font-size="16" text-anchor="middle" fill="#1b5e20">홀수: 하나가 남아요</text>' + [0, 1].map(i => `<circle cx="${240 + i * 30}" cy="44" r="9" fill="#43a047"/><circle cx="${240 + i * 30}" cy="68" r="9" fill="#43a047"/>`).join('') + '<circle cx="300" cy="44" r="9" fill="#43a047"/><text x="270" y="92" font-size="14" text-anchor="middle" fill="#5d4037">5 = 둘씩 2묶음 + 1</text></g>')}<p>그런데 칸이 <b>모두 텅 비었어요</b>. 편지가 정말 한 통도 없어요!</p>`, 'sortwall'); },
    mug(a) { if (needFree1(a)) return; if (a.flag('mug')) return; a.setFlag('mug'); a.done('mug'); const r = a.refsOf(0); if (r) r.mugG.visible = false; a.give('mug', '산타 할아버지 얼굴이 그려진 커다란 컵이에요. 텅 비었어요.'); },
    pot(a, sel) {
      if (needFree1(a)) return;
      if (sel === 'mug') { a.take('mug'); a.setFlag('cocoa'); a.done('pot'); a.give('cocoa', '김이 모락모락, 달콤한 코코아 냄새가 솔솔 나요.'); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast(a.flag('cocoa') ? '코코아가 아직 보글보글 끓고 있어요. 달콤한 냄새!' : '구리 냄비에 <b>코코아</b>가 보글보글 끓고 있어요. 담을 <b>컵</b>이 있으면 좋겠어요.', 2600);
    },
    snack(a, sel) {
      if (needFree1(a)) return;
      if (a.flag('snack')) { a.toast('간식 창고에는 쿠키와 지팡이 사탕만 남았어요.', 1800); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '요정 간식 창고', intro: `<p>문에 요정 글씨가 있어요: <b>“배고픈 순록들이 먹을 당근 수를 모두 더해서 누르면, 딱 그만큼 당근이 나와요!”</b></p><p class="small">순록들은 뒷마당 순록 우리에 살아요.</p>`, placeholder: '당근 수', max: 3, answer: '13',
        wrong: v => { v = String(v).replace(/\D/g, ''); return v === '21' ? '순록 여섯 마리 당근을 모두 더했어요. 밥을 먹은 순록 말고, 밥그릇이 빈 배고픈 순록만!' : v === '8' ? '그건 밥을 다 먹은 순록들(구름·별똥·바람)이에요. 배고픈 순록은 누구일까요?' : v === '10' ? '4와 6을 더하면 10! 배고픈 순록이 한 마리 더 있어요.' : (v === '7' || v === '9') ? '배고픈 순록 한 마리를 빠뜨렸어요. 밥그릇이 빈 순록은 세 마리예요.' : null; },
        ok: '딩동! 창고 문이 열리고 당근 바구니가 쏙 나왔어요.', onSolve: () => { a.setFlag('snack'); a.done('snack'); const r = a.refsOf(0); if (r) r.sn = 0; setTimeout(() => a.give('carrot', '배고픈 순록 세 마리에게 줄 당근 13개예요.'), 1300); } });
    },
    backdoor(a, sel) {
      if (needFree1(a)) return;
      if (a.flag('unbar')) { a.done('backdoor'); a.toast('순록 마당으로 나가요.', 900); room2.start = { x: -5.0, z: 5.9, yaw: 0 }; setTimeout(() => a.goRoom(1), 250); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('문 너머에서 <b>“크르렁… 드르렁…”</b> 소리가 나요. 마당 쪽에 빗장이 걸려서 꿈쩍도 안 해요.', 2800);
    },
    frontdoor(a) { if (needFree1(a)) return; a.done('frontdoor'); a.toast('앞문이 눈보라에 <b>꽁꽁 얼어붙었어요</b>. 고드름까지 주렁주렁! 여기로는 집에 갈 수 없어요.', 2800); },
    gifts(a) { if (needFree1(a)) return; a.toast('예쁘게 포장한 선물 상자들이에요. 이름표에 “크리스마스 아침까지 열지 마세요!”라고 쓰여 있어요.', 2600); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.W) return; const S = a.S;
    /* 불·조명·트리 */
    const fl = .8 + .2 * Math.sin(tt * 13) * Math.sin(tt * 7.3); r.fireL.intensity = 6 + 2.2 * fl; r.flames.forEach((f, i) => { f.scale.y = .75 + .35 * Math.abs(Math.sin(tt * (6 + i) + i)); f.scale.x = f.scale.z = .9 + .15 * Math.sin(tt * 9 + i); }); r.fGlow.material.opacity = .55 + .2 * fl;
    r.steam.forEach((s, i) => { const t = (tt * .45 + i / r.steam.length) % 1; s.position.y = 1.0 + t * .9; s.position.z = Math.sin(tt + i) * .06; s.material.opacity = .28 * Math.sin(t * Math.PI); s.scale.setScalar(.25 + t * .35); });
    r.tLights.forEach((p, i) => { p.material.opacity = .55 + .45 * Math.max(0, Math.sin(tt * 2.2 + i * 1.7)); }); r.wLights.forEach((p, i) => { p.material.opacity = .6 + .4 * Math.max(0, Math.sin(tt * 1.6 + i * 2.1)); }); r.sGlow.material.opacity = .65 + .2 * Math.sin(tt * 2);
    r.starLs.forEach((s, i) => { s.rotation.y = Math.sin(tt * .5 + i) * .25; });
    r.caps.forEach((cp, i) => { const u = (tt * .11 + i / 3) % 1; cp.position.copy(r.tubeC.getPointAt(u)); const tg = r.tubeC.getTangentAt(u); cp.quaternion.setFromUnitVectors(r.up, tg); });
    /* 요정들 */
    const tremble = a.flag('mailed') ? .01 : .03; r.el.inner.rotation.z = Math.sin(tt * 40) * tremble; r.el.arms[1].rotation.x = -.4 + Math.sin(tt * 3) * .2;
    r.elSay.visible = !a.flag('talk'); if (r.elSay.visible) r.elSay.position.y = 1.42 + Math.sin(tt * 3) * .03;
    const pk = Math.max(0, Math.sin(tt * .9)); r.elfC.g.position.y = -.45 + .7 * pk * pk; r.elfH.g.position.y = -.5 + .72 * Math.max(0, Math.sin(tt * .7 + 2)) ** 2;
    /* 뒷문 너머 코 고는 소리 */
    const sn = (tt % 4.6) / 4.6; const snOn = !a.flag('awake'); r.snoreR1.visible = snOn; if (snOn) { r.snoreR1.material.opacity = sn > .55 && sn < .95 ? Math.sin((sn - .55) / .4 * Math.PI) : 0; r.snoreR1.scale.set(1.5 + .2 * Math.sin(tt * 6), .75 + .1 * Math.sin(tt * 6), 1); }
    r.porth.material.color.setHSL(.09, 1, .55 + (snOn && sn > .55 && sn < .95 ? .12 * Math.sin((sn - .55) / .4 * Math.PI) : 0));
    /* 열리는 것들 */
    if (a.flag('mailed')) { if (r.mo === undefined) r.mo = 40; r.mo += dt; const u = sm(r.mo, 0, .8); r.jawL.position.y = 1.0 - .42 * u; r.jawU.position.y = 1.53 + .08 * u; r.mouthBack.scale.y = 1 + 1.6 * u; r.mouthBack.position.y = 1.25 - .17 * u; r.chuteIn.visible = u > .3; r.mbFace.rotation.z = r.mo < 1.2 ? Math.sin(r.mo * 30) * .02 * (1 - u) : 0; }
    if (a.flag('lockers')) { if (r.lk === undefined) r.lk = 40; r.lk += dt; r.lkDoors.forEach((d, i) => { d.rotation.y = 1.7 * sm(r.lk, i * .15, .6 + i * .15); }); r.bagG.visible = r.lk < 1.4; }
    if (a.flag('snack')) { if (r.sn === undefined) r.sn = 40; r.sn += dt; r.snDoors[0].rotation.y = -1.6 * sm(r.sn, 0, .7); r.snDoors[1].rotation.y = 1.6 * sm(r.sn, 0, .7); r.carrots.visible = r.sn < 1.4; }
    if (a.flag('unbar')) { if (r.bd === undefined) r.bd = 40; r.bd += dt; r.bdHinge.rotation.y = -1.45 * sm(r.bd, 0, 1); }
    r.mugG.visible = !a.flag('mug'); r.pcG.visible = !a.flag('pieces');
    /* 연출: 처음 떨어지기 · 미끄럼관 타기 */
    let cam = null, lift = 0, fadeV = 0; const started = !S || S.started !== false;
    if (!a.flag('arr1') && started) { if (r.ar1 === undefined) r.ar1 = 0; r.ar1 += dt; const e = r.ar1; const fall = sm(e, 0, .55), climb = sm(e, 1.1, 2.4);
      cam = { x: -5.75 + (-4.3 + 5.75) * climb, z: 4.65 + (3.1 - 4.65) * climb, yaw: -.8 * sm(e, .9, 2.3) + (1 - sm(e, .9, 2.3)) * .2, pitch: -1.2 * (1 - sm(e, .45, 1.2)) + .05 * climb }; lift = 2.2 * (1 - fall) - .75 * fall * (1 - climb) + Math.sin(sm(e, .55, .95) * Math.PI) * .18; fadeV = 1 - sm(e, 0, .35);
      if (e > 2.5) { a.setFlag('arr1'); } }
    if (r.sl !== undefined && r.sl < 2.2) { r.sl += dt; const e = r.sl; const tx = 5.45, tz = -4.0; const u = sm(e, 0, .9), v = sm(e, .9, 1.7); const ty = yawTo(6.2 - tx, -4.75 - tz);
      let d = ty - r.y0; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      cam = { x: r.x0 + (tx - r.x0) * u + (6.0 - tx) * v, z: r.z0 + (tz - r.z0) * u + (-4.55 - tz) * v, yaw: r.y0 + d * u, pitch: -.15 * u - .35 * v }; lift = -.3 * u - .1 * v; fadeV = sm(e, 1.3, 1.75); }
    camApply(r, a, cam, lift); fadeTo(r, fadeV);
  },
};
function LKN_() { return [3, 6, 8, 1]; }
/* ================= 방 2: 순록 마당 (썰매 출발장) ================= */
const MOON = [.1, .45, -.887];
const STALL = [ // 이름, z, 크기, 색, 당근, 배고픔
  ['구름', -5, 1.0, 0xa58e78, 5, false], ['번개', -3, .97, 0x6d4428, 4, true], ['눈꽃', -1, .93, 0xbca08a, 6, true],
  ['별똥', 1, .9, 0x8d5a3b, 2, false], ['바람', 3, .88, 0x7a5236, 1, false], ['콩이', 5, .7, 0xa0703f, 3, true]];
const HITCH = [[.42, -2.4], [1.58, -2.4], [.42, -.75], [1.58, -.75], [.42, .9], [1.58, .9]];
const RIDE_PTS = [[1, 0, 3.4], [1, 0, -3], [1, .3, -9], [1.5, 2.6, -14.5], [4, 3.8, -21], [7, 1.2, -28.5], [8.8, .8, -36.5], [14, 1.2, -40.3], [20, 3.5, -42], [25, 6.5, -44.5], [31, 7.5, -46], [37, 7.3, -46.5], [43, 4.5, -46.2], [50, -2.5, -45], [57, -9.5, -43], [62, -13.5, -41.4], [66.5, -14, -40.8]];
const HOME = [65, -14, -31.5], GT = [14, -14, -33], MOON_E = 9.8;
const letterSVG = n => `<svg viewBox="0 0 120 78" width="110"><rect x="3" y="5" width="114" height="68" rx="6" fill="#fffdf6" stroke="#b08968" stroke-width="2"/><polyline points="3,5 60,40 117,5" fill="none" stroke="#d7b899" stroke-width="2"/><rect x="92" y="10" width="18" height="20" fill="#e53935" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 1.5"/><text x="60" y="66" font-size="30" text-anchor="middle" fill="#3e2723" font-family="Jua, sans-serif">${n}</text></svg>`;
function stallSVG() { let s = '<svg viewBox="0 0 600 230" width="100%" style="max-width:600px;display:block;margin:6px auto;background:#f6ead2;border-radius:12px"><g font-family="Jua, sans-serif">';
  STALL.forEach(([nm, , , , cr, hungry], i) => { const x = 50 + i * 100; s += `<rect x="${x - 46}" y="8" width="92" height="214" rx="8" fill="${hungry ? '#efe0c4' : '#f3e9d6'}" stroke="#8d6e63" stroke-width="2"/><rect x="${x - 40}" y="14" width="80" height="34" rx="6" fill="#5d3a22"/><text x="${x}" y="38" font-size="20" text-anchor="middle" fill="#fff3c4">${nm}</text>`;
    if (hungry) s += `<g transform="translate(${x},120)"><ellipse cx="0" cy="12" rx="32" ry="14" fill="#8d5a3b"/><circle cx="26" cy="0" r="10" fill="#8d5a3b"/><path d="M30 -8 l6 -12 M24 -9 l-2 -12" stroke="#c9a77c" stroke-width="3"/><text x="0" y="-14" font-size="15" text-anchor="middle" fill="#6d4c41">배고파요…</text></g>`;
    else s += `<g transform="translate(${x},100)"><ellipse cx="0" cy="10" rx="28" ry="14" fill="#8d5a3b"/><rect x="-22" y="18" width="5" height="26" fill="#8d5a3b"/><rect x="16" y="18" width="5" height="26" fill="#8d5a3b"/><circle cx="26" cy="-8" r="10" fill="#8d5a3b"/><path d="M30 -16 l6 -12 M24 -17 l-2 -12" stroke="#c9a77c" stroke-width="3"/><text x="0" y="-30" font-size="15" text-anchor="middle" fill="#2e7d32">배불러요!</text></g>`;
    s += `<rect x="${x - 32}" y="160" width="64" height="20" rx="6" fill="#8d6e63"/>`; if (!hungry) for (let k = 0; k < 3; k++) s += carrotSVG(x - 16 + k * 16, 156, .8); else s += `<text x="${x}" y="196" font-size="13" text-anchor="middle" fill="#8d6e63">(밥그릇이 텅)</text>`;
    s += `<g>${carrotSVG(x - 22, 212, .75)}<text x="${x + 8}" y="218" font-size="17" text-anchor="middle" fill="#3e2723">${cr}개</text></g>`; });
  return s + '</g></svg>'; }
function pine2(c, h, m1, m2) { const { THREE, at } = c; const g = new THREE.Group(); const cn = new THREE.Mesh(new THREE.ConeGeometry(h * .32, h * .85, 8), m1); cn.position.y = h * .5; g.add(cn); const sn = new THREE.Mesh(new THREE.ConeGeometry(h * .2, h * .32, 8), m2); sn.position.y = h * .78; g.add(sn); return g; }
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function snowman(c, s = 1) { const m = c.MD && c.MD('snowman'); if (!m) return snowmanOld(c, s); const g = new c.THREE.Group(); m.scale.setScalar(s * .56); g.add(m); return g; }
function snowmanOld(c, s = 1) { const { THREE, M, sph, cyl, at } = c; const g = new THREE.Group(); const sw = M(0xfbfdff, { r: .9 }), coal = M(0x1d1d1d, { r: .5 });
  for (const [r, y] of [[.42, .38], [.32, .95], [.23, 1.38]]) g.add(at(sph(r * s, sw, 16), 0, y * s, 0));
  for (const k of [-1, 1]) { g.add(at(sph(.03 * s, coal, 6), k * .08 * s, 1.43 * s, .2 * s)); g.add(rod(c, [k * .28 * s, 1.0 * s, 0], [k * .7 * s, 1.3 * s, .05 * s], .02 * s, M(0x5d4037), 5)); }
  const nose = new THREE.Mesh(new THREE.ConeGeometry(.04 * s, .22 * s, 8), M(0xff8f1f, { r: .6 })); nose.rotation.x = Math.PI / 2; nose.position.set(0, 1.37 * s, .3 * s); g.add(nose);
  for (let i = 0; i < 3; i++) g.add(at(sph(.03 * s, coal, 6), 0, (.8 + i * .14) * s, (.3 - Math.abs(i - 1) * .01) * s));
  const sc = new THREE.Mesh(new THREE.TorusGeometry(.2 * s, .05 * s, 6, 16), M(0xd32f2f, { r: .8 })); sc.rotation.x = Math.PI / 2; sc.position.y = 1.2 * s; g.add(sc); g.add(at(cyl(.15 * s, .15 * s, .2 * s, coal, 14), 0, 1.66 * s, 0)); g.add(at(cyl(.24 * s, .24 * s, .03 * s, coal, 16), 0, 1.56 * s, 0)); return g; }
function vHouse(c, w, d, hh, wallCol, roofCol, litM) { const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(at(box(w, hh, d, M(wallCol, { r: .85 })), 0, hh / 2, 0)); const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) * .56, hh * .7, 4), M(0xf2f6fa, { r: .8 })); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); rf.position.y = hh + hh * .35; g.add(rf);
  for (const k of [-1, 1]) { const wn = at(box(w * .22, hh * .28, .05, litM), k * w * .24, hh * .55, d / 2 + .01); g.add(wn); } g.add(at(box(.16, .3, .02, litM), 0, hh * .2, -d / 2 - .01)); g.add(at(box(w * .3, hh * .25, .05, litM), 0, hh * .55, -d / 2 - .01)); return g; }
function lanternG(c, s = 1, ei = 1.1) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const dk = M(0x2e1f17, { r: .5, m: .2 });
  g.add(at(box(.22 * s, .3 * s, .22 * s, M(0xfff3c4, { e: 0xffc04a, ei })), 0, 0, 0)); g.add(at(box(.3 * s, .05 * s, .3 * s, dk), 0, .175 * s, 0)); g.add(at(box(.26 * s, .04 * s, .26 * s, dk), 0, -.17 * s, 0));
  const rf = new THREE.Mesh(new THREE.ConeGeometry(.2 * s, .12 * s, 4), dk); rf.rotation.y = Math.PI / 4; rf.position.y = .26 * s; g.add(rf); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(at(box(.025 * s, .3 * s, .025 * s, dk), x * .115 * s, 0, z * .115 * s));
  g.add(at(cyl(.025 * s, .025 * s, .07 * s, dk, 6), 0, .35 * s, 0)); return g; }
function busy2(a) { const r = a.refsOf(1); return !!r && ((r.ar !== undefined && r.ar < 2.4) || (r.wk !== undefined && r.wk < 3.4) || a.flag('ride')); }

const room2 = {
  id: 'yard', name: '순록 마당',
  bounds: { type: 'rect', hw: 9.5, hd: 7.5 },
  start: { x: 5.0, z: 3.6, yaw: 2.05 },
  backStart: { x: -5.0, z: 5.9, yaw: 0 },
  bg: 0x0b1530, exposure: 1.25, models: ['snowman', 'deer', 'santa', 'sleigh'], decoys: ['bell', 'gate'],
  sparkY: { sleigh: 2.5, stalls: 3.3, barrel: 1.4, bar: 2.9, map: 2.5, bell: 3.2, gate: 4.8 },
  intro: '슝~ 쿵! 우편 자루 더미 위로 떨어졌어요. 썰매 쪽에서 “드르렁~ 크르렁~” 무서운 소리가… 벽에는 커다란 괴물 그림자가 꿈틀거려요!',
  hints: [
    '순록들이 배가 고파 누워 있어요. 빈 당근 통 쪽지를 보고 <b>뒷문 빗장</b>을 풀어 우체국 홀에 다녀와요. 썰매 위 ‘괴물’의 <b>잠꼬대</b>도 잘 들어 봐요.',
    '간식 창고 번호는 <b>밥그릇이 빈 순록 세 마리</b>의 당근 수를 더한 수예요. 괴물은 <b>코코아</b>를 찾아요 — 우체국 벽난로에서 머그컵에 담아 와요. <b>썰매 길 안내판</b>은 별 표지판을 따라 한 칸에 화살표 하나!',
    '당근을 골라 <b>순록 우리</b>를 누르고, 코코아를 골라 <b>썰매</b>를 눌러요. 지도: ⬆️⬆️➡️➡️⬆️➡️➡️. 편지 자루: <b>6, 12, 18, 20번지</b>(짝수). 모두 마치면 썰매를 눌러 출발!',
  ],
  build(c) {
    const { THREE, scene, camera, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 2222;
    const P = scene; const W = new THREE.Group(); P.add(W);
    const rideC = new THREE.CatmullRomCurve3(RIDE_PTS.map(p => new THREE.Vector3(...p)), false, 'centripetal'); const rideL = rideC.getLength(); const rideS = rideC.getSpacedPoints(220);
    const clear = (x, z, top) => { if (Math.hypot(x - HOME[0], z - HOME[2]) < 8 || Math.hypot(x - GT[0], z - GT[2]) < 7) return false; for (const q of rideS) if (q.y < top + 2.5 && Math.hypot(q.x - x, q.z - z) < 4.5) return false; return true; };
    const sky = skySphere(c, skyNight(c), 56); P.add(sky);
    const mtn = mountainRing(c, 58, 30, ['#e6eef8', '#9fb3cc', '#4a6284', '#26395a'], 5, 1, ['rgba(30,60,62,.2)', 'rgba(40,70,82,.16)', 'rgba(22,50,52,.18)', 'rgba(60,90,104,.14)']); mtn.position.y = 1; P.add(mtn);
    const moon = sprite(c, moonTex(c), 15, 1, false); moon.material.fog = false; moon.material.color.setRGB(.86, .86, .82); moon.renderOrder = -1; P.add(moon); const moonG = sprite(c, glowTex(c, '230,235,255'), 40, .22); moonG.renderOrder = -1; P.add(moonG);
    const hemi = new THREE.HemisphereLight(0xa9c3ee, 0x46526e, .85); P.add(hemi); const amb = new THREE.AmbientLight(0x8e9cc8, .42); P.add(amb);
    const moonL = new THREE.DirectionalLight(0xc6d8ff, 1.0); moonL.position.set(MOON[0] * 30, MOON[1] * 30, MOON[2] * 30); P.add(moonL); P.add(moonL.target);
    const fade = fader(c); P.add(fade);
    const warm = (x, y, z, i, d = 8) => { const L = new THREE.PointLight(0xffc27a, i, d, 1.25); L.position.set(x, y, z); W.add(L); return L; };
    /* 눈 땅·언덕·골짜기 */
    const snowM = M(0xffffff, { r: .95, map: snowTex(c, [8, 8]) }), slopeM = M(0xdfe8f1, { r: 1, map: snowTex(c, [10, 2]) }), floorM = M(0xd9e4ef, { r: 1, map: snowTex(c, [30, 30]) });
    const top = new THREE.Mesh(new THREE.CircleGeometry(16, 64), snowM); top.rotation.x = -Math.PI / 2; W.add(top);
    const hill = new THREE.Mesh(new THREE.CylinderGeometry(16, 34, 14, 64, 1, true), slopeM); hill.position.y = -7; W.add(hill);
    const vfl = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), floorM); vfl.rotation.x = -Math.PI / 2; vfl.position.set(20, -14, -30); W.add(vfl);
    const pineM1 = M(0x24503a, { r: .9 }), pineM2 = M(0xf4f8fc, { r: .8 });
    for (let i = 0; i < 46; i++) { const a = rr() * Math.PI * 2, rad = 17 + rr() * 15; const x = Math.cos(a) * rad, z = Math.sin(a) * rad; if (z > 9 && Math.abs(x) < 14) continue; if (Math.abs(x - 1) < 4 && z < -12 && z > -30) continue; const y = -14 * Math.min(1, Math.max(0, (rad - 16) / 18)); const ph = 3 + rr() * 3.5; if (!clear(x, z, y + ph)) continue; const p = pine2(c, ph, pineM1, pineM2); p.position.set(x, y, z); W.add(p); }
    /* 마을 (골짜기) */
    const litM = M(0xffd27a, { e: 0xffb84d, ei: 1.1, r: .6 });
    const hcols = [0x9c5b3d, 0x5f7f9a, 0xb07c4f, 0x6d8b62, 0xa35c6a, 0x7c6a9a, 0xc08a5a];
    const villa = [[-14, -40], [-6, -44], [4, -48], [24, -24], [30, -30], [36, -24], [30, -52], [22, -55], [40, -56], [-20, -30], [-28, -40], [12, -58], [0, -60], [44, -30], [56, -34], [57, -51], [46, -62], [-10, -54], [18, -44], [5, -38], [73, -51], [75, -29], [64, -60]];
    villa.forEach(([x, z], i) => { const hs = vHouse(c, 3 + (i % 3) * .8, 3 + (i % 2) * .9, 2.4 + (i % 3) * .5, hcols[i % hcols.length], 0, litM); hs.position.set(x, -14, z); hs.rotation.y = (i * 1.3) % (Math.PI * 2); W.add(hs); });
    for (let i = 0; i < 40; i++) { const x = -30 + rr() * 110, z = -20 - rr() * 52; if (Math.hypot(x, z) < 36) continue; const ph = 2.5 + rr() * 3; if (!clear(x, z, -14 + ph)) continue; let hit2 = false; for (const [vx, vz] of villa) if (Math.hypot(vx - x, vz - z) < 4) hit2 = true; if (hit2) continue; const p = pine2(c, ph, pineM1, pineM2); p.position.set(x, -14, z); W.add(p); }
    const vLamps = []; for (let i = 0; i < 26; i++) { const x = -24 + rr() * 85, z = -22 - rr() * 45; if (Math.hypot(x, z) < 35) continue; vLamps.push([x, -12.6, z]); } bulbs(c, vLamps, [0xffd27a], 1.2).forEach(p => W.add(p));
    /* 마을 광장 큰 트리 */
    const gt = new THREE.Group(); gt.position.set(...GT); W.add(gt);
    const gtM = M(0x1f5a37, { r: .9 }); for (let i = 0; i < 6; i++) { const r0 = 5 - i * .75, hh = 4.2 - i * .3; const cn = new THREE.Mesh(new THREE.ConeGeometry(r0, hh, 14), gtM); cn.position.y = 1.2 + i * 2.6 + hh / 2; gt.add(cn); }
    gt.add(at(cyl(.5, .7, 2, M(0x5d4037), 10), 0, 1, 0));
    const gtL = []; for (let i = 0; i <= 160; i++) { const t = i / 160, y = 1.6 + t * 15, rad = 4.8 * (1 - t) + .3, a = t * Math.PI * 2 * 7; gtL.push([Math.cos(a) * rad, y, Math.sin(a) * rad]); } const gtB = bulbs(c, gtL, [0xff5252, 0xffd740, 0x40c4ff, 0x69f0ae], .5); gtB.forEach(p => gt.add(p));
    const gtStar = starShape(c, .9, .25, M(0xffd54f, { e: 0xffb300, ei: 1.2, r: .3 })); gtStar.position.y = 17.4; gt.add(gtStar); const gtGlow = sprite(c, glowTex(c, '255,220,120'), 6, .8); gtGlow.position.y = 17.4; gt.add(gtGlow);
    /* 우리 집 (눈꽃길 24) */
    const home = new THREE.Group(); home.position.set(...HOME); home.rotation.y = Math.PI; W.add(home);
    home.add(at(box(6, 3.2, 5, M(0xfff1dc, { r: .85 })), 0, 1.6, 0)); home.add(at(box(4.4, 2.6, 4, M(0xfff1dc, { r: .85 })), -.4, 4.5, -.2));
    for (const [w, y, d, x] of [[6.6, 3.2, 5.6, 0], [5, 5.8, 4.6, -.4]]) { const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) * .55, 1.8, 4), M(0x2f5f9a, { r: .7 })); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); rf.position.set(x, y + .9, 0); home.add(rf); const sn = rf.clone(); sn.material = M(0xf6f9fc, { r: .8 }); sn.scale.multiplyScalar(.82); sn.position.y += .3; home.add(sn); }
    for (const [x, y] of [[-1.8, 1.5], [1.8, 1.5], [-1.6, 4.4], [.8, 4.4]]) { home.add(at(box(1.1, 1.0, .06, litM), x, y, 2.53)); home.add(at(box(1.2, .08, .1, M(0xffffff)), x, y - .55, 2.55)); }
    home.add(at(box(1.1, 2.0, .08, M(0x8d5a2b, { r: .6 })), 0, 1.0, 2.53)); const hwr = wreath(c, .3); hwr.position.set(0, 1.5, 2.6); home.add(hwr);
    const hpl = label(c, 1.6, .4, '눈꽃길 24', '#1b3a5c', '#fff8e1', 30); hpl.position.set(2.2, 2.6, 2.56); home.add(hpl);
    const hmb = new THREE.Group(); hmb.position.set(-2.4, 0, 4.2); home.add(hmb); hmb.add(at(cyl(.32, .34, 1.2, M(0xd32f2f, { r: .4 }), 18), 0, .6, 0)); const hmd = new THREE.Mesh(new THREE.SphereGeometry(.32, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0xd32f2f, { r: .4 })); hmd.position.y = 1.2; hmd.scale.y = .5; hmb.add(hmd); hmb.add(at(box(.36, .06, .05, M(0x220a0a)), 0, .9, .32)); const hFlag = new THREE.Group(); hFlag.position.set(.36, .7, 0); hmb.add(hFlag); hFlag.add(at(box(.05, .62, .05, M(0xffc107, { r: .4, e: 0x553300, ei: .3 })), 0, .31, 0)); hFlag.add(at(box(.05, .22, .3, M(0xffc107, { r: .4, e: 0x553300, ei: .3 })), 0, .5, .15)); hFlag.rotation.x = Math.PI / 2; const hLet = new THREE.Mesh(new THREE.PlaneGeometry(.3, .2), M(0xfffdf6, { r: .9, side: THREE.DoubleSide })); hLet.position.set(0, .93, .34); hLet.rotation.x = -.35; hLet.visible = false; hmb.add(hLet);
    const hsm = snowman(c, .9); hsm.position.set(2.8, 0, 4.0); hsm.rotation.y = -.4; home.add(hsm);
    const hL = new THREE.PointLight(0xffc27a, 9, 14, 1.2); hL.position.set(0, 2.5, 5); home.add(hL);
    bulbs(c, sag([-3.3, 3.3, 2.7], [3.3, 3.3, 2.7], 20, .2), [0xff5252, 0xffd740, 0x40c4ff, 0x69f0ae], .22).forEach(p => home.add(p));
    /* 우체국 뒷벽 (남쪽) */
    const facT = ctex(2048, 640, (g, w, h) => { g.fillStyle = '#efe6d6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rr() < .5 ? '210,196,170' : '255,250,240'},.35)`; g.fillRect(rr() * w, rr() * h, 3, 3); }
      const X = x => (13 - x) / 26 * w, Y = y => h - y / 7.5 * h; g.fillStyle = '#4a2c1a'; for (const y of [.25, 3.6, 7.3]) g.fillRect(0, Y(y) - 9, w, 18); for (let x = -13; x <= 13; x += 2.6) g.fillRect(X(x) - 8, 0, 16, h);
      for (let x = -13; x < 13; x += 2.6) { g.lineWidth = 10; g.strokeStyle = '#4a2c1a'; g.beginPath(); g.moveTo(X(x), Y(3.6)); g.lineTo(X(x + 2.6), Y(7.3)); g.stroke(); }
      const win = (x, y, ww, hh) => { g.fillStyle = '#3b2414'; g.fillRect(X(x) - ww / 2 - 10, Y(y) - hh / 2 - 10, ww + 20, hh + 20); const gr = g.createLinearGradient(0, Y(y) - hh / 2, 0, Y(y) + hh / 2); gr.addColorStop(0, '#ffe7a8'); gr.addColorStop(1, '#ffb55a'); g.fillStyle = gr; g.fillRect(X(x) - ww / 2, Y(y) - hh / 2, ww, hh); g.fillStyle = '#3b2414'; g.fillRect(X(x) - 4, Y(y) - hh / 2, 8, hh); g.fillRect(X(x) - ww / 2, Y(y) - 4, ww, 8); };
      for (const x of [-10.4, -1.9, 1.3, 7.8, 10.4]) win(x, 2.0, 100, 120); for (const x of [-10.4, -7.8, -5.0, -2.2, 1.3, 6.5, 9.4]) win(x, 5.5, 90, 110);
      g.fillStyle = 'rgba(40,25,15,.8)'; g.beginPath(); g.arc(X(-2.2) + 18, Y(5.5) + 30, 14, 0, 7); g.fill(); g.beginPath(); g.moveTo(X(-2.2) + 4, Y(5.5) + 30); g.lineTo(X(-2.2) + 18, Y(5.5) - 2); g.lineTo(X(-2.2) + 32, Y(5.5) + 30); g.fill(); });
    const fac = new THREE.Mesh(new THREE.PlaneGeometry(26, 7.5), M(0xffffff, { r: .9, map: facT })); fac.rotation.y = Math.PI; fac.position.set(0, 3.75, 7.5); W.add(fac);
    const roofM = M(0x7a2e22, { r: .8 }); const rf = at(box(27, .3, 6, roofM), 0, 8.6, 9.6); rf.rotation.x = -.42; W.add(rf); const rfs = at(box(27.2, .35, 5.6, M(0xf4f8fc, { r: .85 })), 0, 8.85, 9.5); rfs.rotation.x = -.42; W.add(rfs);
    W.add(at(box(1.2, 3, 1.2, M(0x8a3b2a, { r: .9 })), 6.5, 9.6, 9.4)); const smoke = []; for (let i = 0; i < 6; i++) { const s = sprite(c, glowTex(c, '220,225,235'), 1.2, .25, false); W.add(s); smoke.push(s); }
    const iceM = M(0xe3f4ff, { r: .1, t: true, op: .85, e: 0x7fb8e0, ei: .2 }); for (let i = 0; i < 40; i++) { const ic = new THREE.Mesh(new THREE.ConeGeometry(.05 + rr() * .04, .25 + rr() * .5, 6), iceM); ic.rotation.x = Math.PI; ic.position.set(-12.8 + i * .64, 7.35 - rr() * .1, 7.35); W.add(ic); }
    for (let i = 0; i < 9; i++) { const sp = sph(1, snowM, 12); sp.scale.set(1.2 + rr(), .35 + rr() * .3, .9); sp.position.set(-12 + i * 3, 0, 7.1); W.add(sp); }
    /* 괴물 그림자 */
    const shadowTex = (santaUp) => ctex(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); const col = 'rgba(30,14,52,.9)'; g.fillStyle = col; g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = 26;
      if (!santaUp) { g.beginPath(); g.ellipse(256, 420, 200, 170, 0, Math.PI, 0); g.lineTo(456, 512); g.lineTo(56, 512); g.closePath(); g.fill();
        const horn = (x, y, hw, hh, an) => { g.save(); g.translate(x, y); g.rotate(an); g.beginPath(); g.moveTo(-hw / 2, 0); g.lineTo(-hw / 2, -hh + hw / 2); g.arc(0, -hh + hw / 2, hw / 2, Math.PI, 0); g.lineTo(hw / 2, 0); g.closePath(); g.fill(); g.beginPath(); g.ellipse(hw * .3, -hh + hw * .2, hw * .78, hw * .46, 0, 0, 7); g.fill(); g.restore(); };
        horn(350, 300, 54, 160, .35); horn(412, 342, 48, 136, .62);
        g.beginPath(); g.moveTo(118, 330); g.quadraticCurveTo(100, 170, 44, 124); g.quadraticCurveTo(150, 150, 204, 300); g.closePath(); g.fill(); g.beginPath(); g.arc(48, 112, 38, 0, 7); g.fill();
        for (let i = 0; i < 16; i++) { const an = Math.PI + (i + .5) / 16 * Math.PI; const x = 256 + Math.cos(an) * 198, y = 420 + Math.sin(an) * 168; g.beginPath(); g.moveTo(x - 15, y + 8); g.lineTo(x + Math.cos(an) * 30, y + Math.sin(an) * 30); g.lineTo(x + 15, y + 8); g.fill(); } }
      else { g.beginPath(); g.ellipse(256, 436, 150, 128, 0, Math.PI, 0); g.lineTo(406, 512); g.lineTo(106, 512); g.closePath(); g.fill(); g.beginPath(); g.arc(256, 254, 62, 0, 7); g.fill();
        g.beginPath(); g.moveTo(198, 272); g.quadraticCurveTo(256, 404, 314, 272); g.fill();
        g.beginPath(); g.moveTo(196, 238); g.quadraticCurveTo(250, 118, 382, 150); g.lineTo(318, 232); g.closePath(); g.fill(); g.beginPath(); g.arc(390, 150, 26, 0, 7); g.fill();
        g.beginPath(); g.moveTo(142, 384); g.lineTo(84, 254); g.lineTo(122, 238); g.lineTo(178, 362); g.closePath(); g.fill(); g.fillRect(58, 192, 60, 60); g.lineWidth = 12; g.beginPath(); g.arc(122, 222, 18, -Math.PI / 2, Math.PI / 2); g.stroke();
        g.beginPath(); g.moveTo(372, 384); g.lineTo(440, 262); g.lineTo(476, 282); g.lineTo(406, 398); g.closePath(); g.fill(); g.beginPath(); g.arc(464, 254, 28, 0, 7); g.fill(); } });
    const shM1 = new THREE.MeshBasicMaterial({ map: shadowTex(false), transparent: true, depthWrite: false }), shM2 = new THREE.MeshBasicMaterial({ map: shadowTex(true), transparent: true, depthWrite: false, opacity: 0 });
    const shd1 = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 5.2), shM1); shd1.rotation.y = Math.PI; shd1.position.set(1.35, 2.75, 7.44); W.add(shd1); const shd2 = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), shM2); shd2.rotation.y = Math.PI; shd2.position.set(1.35, 2.55, 7.43); W.add(shd2);
    /* 뒷문 + 빗장 */
    const doorM = M(0xffffff, { r: .6, map: plankTex(c, [1, 1], [110, 62, 36], { n: 5, vert: true }) }); const frM = M(0x4a2c1a, { r: .6 }), ironM = M(0x37474f, { r: .4, m: .6 });
    const bdG = new THREE.Group(); bdG.position.set(-5.0, 0, 7.45); W.add(bdG);
    for (const k of [-1, 1]) bdG.add(at(box(.16, 2.75, .2, frM), k * .74, 1.37, -.02)); bdG.add(at(box(1.64, .18, .2, frM), 0, 2.72, -.02));
    const inside = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.6), new THREE.MeshBasicMaterial({ map: ctex(128, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffcf7a'); gr.addColorStop(1, '#b86a2a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(30,90,50,.8)'; g.beginPath(); g.moveTo(30, 200); g.lineTo(64, 60); g.lineTo(98, 200); g.fill(); g.fillStyle = '#ffd54f'; star(g, 64, 58, 10); }) })); inside.rotation.y = Math.PI; inside.position.set(0, 1.3, .25); bdG.add(inside);
    const bdHinge = new THREE.Group(); bdHinge.position.set(.66, 0, 0); bdG.add(bdHinge); const leaf = at(box(1.3, 2.58, .09, doorM), -.65, 1.29, -.06); bdHinge.add(leaf); bdHinge.add(at(sph(.055, M(0xc8a24a, { m: .5 }), 8), -1.15, 1.25, -.13));
    const bar = new THREE.Group(); bar.position.set(.85, 1.3, -.2); bdG.add(bar); bar.add(at(box(1.9, .16, .12, M(0x6d4c41, { r: .8 })), -.85, 0, 0));
    for (const x of [-.6, .6]) bdG.add(at(box(.1, .28, .2, ironM), x, 1.3, -.18));
    const bdLamp = lanternG(c, .9); bdLamp.position.set(-5.0, 3.0, 7.22); W.add(bdLamp); W.add(at(box(.05, .05, .3, frM), -5.0, 3.38, 7.34)); warm(-5.0, 2.9, 6.8, 5, 7);
    const bdSign = label(c, 1.1, .3, '우체국 뒷문', '#2e5a3a', '#fff8e1', 26); bdSign.rotation.y = Math.PI; bdSign.position.set(-5.0, 3.55, 7.38); W.add(bdSign);
    const barHold = new THREE.Group(); barHold.position.set(-5.0, 0, 7.0); W.add(barHold); hit(c, barHold, 1.6, 2.7, .5, 0, 1.35, .1);
    obj('bar', barHold, [-5.0, 5.9], '뒷문 빗장', 2.0);
    /* 미끄럼관 끝 + 우편 자루 더미 */
    const chuteT = ctex(64, 64, (g, w) => { g.fillStyle = '#e53935'; g.fillRect(0, 0, w, w); g.fillStyle = '#ffffff'; for (let y = -64; y < 128; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 40); g.lineTo(w, y + 50); g.lineTo(0, y + 10); g.fill(); } }, [8, 1]);
    const chC = new THREE.CatmullRomCurve3([[4.2, 4.7, 7.9], [4.2, 4.5, 7.0], [4.35, 3.4, 6.2], [4.55, 2.2, 5.85]].map(p => new THREE.Vector3(...p)));
    W.add(new THREE.Mesh(new THREE.TubeGeometry(chC, 30, .46, 18, false), M(0xffffff, { r: .45, map: chuteT, side: THREE.DoubleSide })));
    const chRim = new THREE.Mesh(new THREE.TorusGeometry(.47, .06, 6, 20), M(0xffd54f, { r: .3, m: .5 })); chRim.position.copy(chC.getPoint(1)); chRim.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), chC.getTangent(1)); W.add(chRim);
    const sackM = M(0x9c7a54, { r: .95 }); for (const [x, z, s] of [[4.7, 5.7, 1], [5.4, 5.3, .8], [4.1, 5.2, .75], [5.0, 6.3, .85], [4.4, 6.2, .7]]) { const sk = sph(.6 * s, sackM, 14); sk.scale.set(1, .55, .85); sk.position.set(x, .3 * s, z); W.add(sk); W.add(at(cyl(.06 * s, .1 * s, .18 * s, M(0x6d5032), 8), x, .62 * s, z)); }
    col(4.75, 5.75, .95);
    /* 순록 우리 (서쪽) */
    const woodM = M(0xffffff, { r: .8, map: plankTex(c, [3, 1], [120, 78, 48], { n: 6, vert: true }) }), beamM2 = M(0x5d3a22, { r: .7 });
    W.add(at(box(.12, 3.3, 12.8, woodM), -9.45, 1.65, 0)); { const ewG = new THREE.ShapeGeometry(new THREE.Shape([[-9.5, 0], [-6.9, 0], [-6.9, 2.8], [-9.5, 3.42]].map(([x, y]) => new THREE.Vector2(x, y)))); const ewM = M(0xffffff, { r: .8, map: plankTex(c, [.42, .42], [120, 78, 48], { n: 6, vert: true }), side: THREE.DoubleSide }); for (const z of [-6.35, 6.35]) { const ew = new THREE.Mesh(ewG, ewM); ew.position.z = z; W.add(ew); } }
    const roof = at(box(3.4, .14, 13.4, M(0x6d3b22, { r: .8 })), -8.15, 3.1, 0); roof.rotation.z = -.23; W.add(roof); const roofS = at(box(3.5, .22, 13.5, M(0xf4f8fc, { r: .85 })), -8.17, 3.27, 0); roofS.rotation.z = -.23; W.add(roofS);
    W.add(at(box(.18, .24, 12.8, beamM2), -7.0, 2.62, 0)); for (const z of [-6.3, -4, -2, 0, 2, 4, 6.3]) W.add(at(box(.17, 2.62, .17, beamM2), -7.0, 1.31, z));
    for (const z of [-4, -2, 0, 2, 4]) W.add(at(box(2.3, 1.35, .08, woodM), -8.25, .68, z));
    const hayM = M(0xe2c46a, { r: 1 }); const deer = [], doors = [], bowls = [], plates = [];
    STALL.forEach(([nm, z, s, cc, cr, hungry], i) => {
      for (let k = 0; k < 3; k++) { const hy = sph(.5, hayM, 10); hy.scale.set(1.2, .22, .9); hy.position.set(-8.6 + (k % 2) * .4, .05, z - .5 + k * .45); W.add(hy); }
      const R = reindeer(c, { s, col: cc, antler: i === 5 ? 0 : 1 - (i % 3) * .08, lie: hungry, collar: [0xc62828, 0x1565c0, 0x2e7d32, 0xf9a825, 0x6a1b9a, 0xd81b60][i] }); R.g.position.set(-8.3, 0, z); R.g.rotation.y = Math.PI / 2; W.add(R.g); R.home = [-8.3, z]; R.hungry = hungry; deer.push(R);
      const hg = new THREE.Group(); hg.position.set(-6.95, 0, z - .95); W.add(hg); const dr = new THREE.Group(); hg.add(dr); dr.add(at(box(.07, .64, 1.84, woodM), 0, .42, .95)); dr.add(at(box(.08, .08, 1.84, beamM2), 0, .76, .95)); const xb = rod(c, [.04, .15, .1], [.04, .7, 1.8], .03, beamM2, 5); dr.add(xb); doors.push(hg);
      const bw = new THREE.Group(); bw.position.set(.18, .56, .95); dr.add(bw); bw.add(at(box(.3, .16, .7, M(0x8d6e63, { r: .8 })), 0, 0, 0)); bw.add(at(box(.24, .04, .64, M(0x3e2723)), 0, .06, 0));
      const full = new THREE.Group(); bw.add(full); for (let k = 0; k < 5; k++) { const ca = new THREE.Mesh(new THREE.ConeGeometry(.035, .22, 7), M(0xff8f1f, { r: .6 })); ca.rotation.z = Math.PI / 2 + (k % 2 ? .3 : -.3); ca.position.set(0, .12, -.24 + k * .12); full.add(ca); } full.visible = !hungry; bowls.push(full);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .5), new THREE.MeshBasicMaterial({ map: ctex(384, 136, (g, w, h) => { g.fillStyle = '#5d3a22'; rrect(g, 0, 0, w, h, 16); g.fill(); g.strokeStyle = '#c8a24a'; g.lineWidth = 6; rrect(g, 5, 5, w - 10, h - 10, 12); g.stroke(); TXT(g, nm, 104, 70, 64, '#fff3c4'); drawCarrot(g, 230, 70, 60); TXT(g, `${cr}개`, 312, 72, 54, '#ffd180'); }) })); pl.position.set(-6.88, 2.18, z); pl.rotation.y = Math.PI / 2; W.add(pl); plates.push(pl);
      col(-8.3, z, .7); });
    for (const z of [-4, 0, 4]) { const ln = new THREE.Group(); ln.position.set(-6.85, 2.25, z); W.add(ln); ln.add(lanternG(c, .8)); warm(-6.6, 2.0, z, 4.5, 6); }
    const stHold = new THREE.Group(); stHold.position.set(-7.4, 0, 0); W.add(stHold); hit(c, stHold, 1.0, 2.6, 12.4, 0, 1.3, 0);
    obj('stalls', stHold, [-5.4, 0], '순록 우리', 3.2);
    /* 빈 당근 통 */
    const brG = new THREE.Group(); brG.position.set(-6.1, 0, 6.35); W.add(brG); brG.add(at(cyl(.42, .36, .9, M(0xffffff, { r: .85, map: plankTex(c, [2, 1], [140, 92, 54], { n: 8, vert: true }) }), 16), 0, .45, 0)); for (const y of [.15, .75]) { const hp = new THREE.Mesh(new THREE.TorusGeometry(.41, .025, 6, 18), ironM); hp.rotation.x = Math.PI / 2; hp.position.y = y; brG.add(hp); }
    brG.add(at(cyl(.36, .36, .02, M(0x2a1a10), 16), 0, .7, 0)); const brNote = label(c, .5, .34, '당근 없음!', '#fffde7', '#c62828', 30); brNote.position.set(.25, .52, -.38); brNote.rotation.y = 2.56; brG.add(brNote);
    col(-6.1, 6.35, .55);
    obj('barrel', brG, [-5.4, 5.3], '텅 빈 당근 통', 1.8);
    /* 울타리·출발 문·썰매 길 */
    const fenceT = ctex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#7a5236'; for (let x = 6; x < w; x += 32) { g.beginPath(); g.moveTo(x, h); g.lineTo(x, 20); g.lineTo(x + 10, 6); g.lineTo(x + 20, 20); g.lineTo(x + 20, h); g.fill(); } g.fillRect(0, 40, w, 14); g.fillRect(0, 96, w, 14); g.fillStyle = '#f4f8fc'; for (let x = 6; x < w; x += 32) g.fillRect(x + 1, 8, 18, 10); }, [1, 1]);
    const fenceM = new THREE.MeshStandardMaterial({ map: fenceT, transparent: true, alphaTest: .5, side: THREE.DoubleSide, roughness: .9 });
    const fence = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0); const t = fenceT.clone(); t.needsUpdate = true; t.wrapS = THREE.RepeatWrapping; t.repeat.set(L / 2.2, 1); const m = fenceM.clone(); m.map = t; const p = new THREE.Mesh(new THREE.PlaneGeometry(L, 1.25), m); p.position.set((x0 + x1) / 2, .62, (z0 + z1) / 2); p.rotation.y = Math.atan2(-(z1 - z0), x1 - x0); W.add(p); const cap = at(box(L, .08, .14, M(0xf4f8fc)), (x0 + x1) / 2, 1.27, (z0 + z1) / 2); cap.rotation.y = p.rotation.y; W.add(cap); };
    fence(-9.5, -7.45, -1.6, -7.45); fence(3.6, -7.45, 9.5, -7.45); fence(9.45, -7.45, 9.45, 7.2);
    const fl1 = [...sag([-9.4, 1.5, -7.5], [-1.6, 1.5, -7.5], 16, .25), ...sag([3.6, 1.5, -7.5], [9.4, 1.5, -7.5], 12, .25), ...sag([9.5, 1.5, -7.4], [9.5, 1.5, 7.0], 26, .3)]; bulbs(c, fl1, [0xff5252, 0xffd740, 0x40c4ff, 0x69f0ae], .2).forEach(p => W.add(p));
    const gateG = new THREE.Group(); gateG.position.set(1.0, 0, -7.45); W.add(gateG); const postM = M(0x6d3b22, { r: .7 });
    for (const k of [-1, 1]) { gateG.add(at(box(.4, 4.3, .4, postM), k * 2.4, 2.15, 0)); gateG.add(at(box(.5, .14, .5, M(0xf4f8fc)), k * 2.4, 4.36, 0)); const gl = new THREE.Group(); gl.position.set(k * 2.4, 4.6, 0); gateG.add(gl); gl.add(lanternG(c, 1.2)); }
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.4, .14, 8, 30, Math.PI), postM); arch.position.y = 3.5; gateG.add(arch);
    const gSign = label(c, 2.6, .55, '✦ 썰매 출발 ✦', '#b71c1c', '#fff3c4', 40); gSign.position.set(0, 4.5, .12); gSign.rotation.y = Math.PI; gateG.add(gSign); const gSign2 = gSign.clone(); gSign2.rotation.set(0, 0, 0); gSign2.position.z = -.12; gateG.add(gSign2);
    for (let i = 0; i < 7; i++) { const a = Math.PI * (i + 1) / 8; const bl = at(sph(.09, M(0xffc107, { r: .25, m: .6, e: 0x553300, ei: .3 }), 8), Math.cos(a) * 2.4, 3.5 + Math.sin(a) * 2.4 - .25, 0); gateG.add(bl); }
    const gLeaves = []; for (const k of [-1, 1]) { const hg = new THREE.Group(); hg.position.set(k * 2.2, 0, 0); gateG.add(hg); const t = fenceT.clone(); t.needsUpdate = true; t.wrapS = THREE.RepeatWrapping; t.repeat.set(1, 1); const m = fenceM.clone(); m.map = t; const lf = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.9), m); lf.position.set(-k * 1.1, .95, 0); hg.add(lf); hg.add(at(box(2.2, .1, .12, M(0xf4f8fc)), -k * 1.1, 1.92, 0)); gLeaves.push(hg); }
    hit(c, gateG, 4.6, 3.5, .5, 0, 1.8, 0);
    obj('gate', gateG, [1.0, -4.2], '썰매 출발 문', 2.6);
    const rwT = ctex(128, 512, (g, w, h) => { g.fillStyle = '#d7e2ee'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rr() < .5 ? '180,195,215' : '255,255,255'},.4)`; g.fillRect(rr() * w, rr() * h, 2, 2); } g.fillStyle = 'rgba(150,170,195,.6)'; g.fillRect(w * .2, 0, 6, h); g.fillRect(w * .8 - 6, 0, 6, h); }, [1, 4]);
    const rw = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 19), M(0xffffff, { r: .95, map: rwT })); rw.rotation.x = -Math.PI / 2; rw.position.set(1.0, .01, -6.0); W.add(rw);
    const rwLamps = []; for (const z of [-1.2, -4.6, -10.5, -13.5]) for (const x of [-.6, 2.6]) { const lp = new THREE.Group(); lp.position.set(x, 0, z); W.add(lp); lp.add(at(cyl(.05, .06, 1.3, M(0x333333), 6), 0, .65, 0)); const gm = at(box(.18, .24, .18, M(0xfff3c4, { e: 0xffc940, ei: .5 })), 0, 1.42, 0); lp.add(gm); rwLamps.push(gm.material); if (z > -7) col(x, z, .15); }
    for (const [x, z, h] of [[8.6, -6.6, 3.6], [8.7, -3.2, 3.0], [8.6, 5.6, 3.4], [-6.2, -6.9, 2.8], [6.0, -6.8, 2.6], [-3.4, -6.8, 2.8]]) { const p = snowPine(c, h); p.position.set(x, 0, z); W.add(p); col(x, z, .5); }
    /* 썰매 길 안내판 */
    const mapG = new THREE.Group(); mapG.position.set(6.7, 0, -1.6); mapG.rotation.y = Math.atan2(1.0 - 6.7, 2.0 + 1.6) * 0 - Math.PI / 2 + .25; W.add(mapG);
    for (const k of [-1, 1]) mapG.add(at(box(.09, 1.9, .09, beamM2), k * .7, .95, 0)); const mapTex = ctex(512, 448, (g, w, h) => drawMap(g, w, h)); const mapP = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.31), M(0xffffff, { r: .9, map: mapTex })); mapP.position.set(0, 1.45, .06); mapP.rotation.x = -.12; mapG.add(mapP);
    mapG.add(at(box(1.62, .08, .1, beamM2), 0, 2.13, .03)); mapG.add(at(box(1.62, .08, .1, beamM2), 0, .79, .1)); const mapSnow = at(box(1.7, .1, .2, M(0xf4f8fc)), 0, 2.2, .03); mapG.add(mapSnow);
    const routeGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.31), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, map: ctex(512, 448, (g, w, h) => { g.clearRect(0, 0, w, h); const S = Math.min((w - 40) / MAPG.cols, (h - 70) / MAPG.rows), ox = (w - S * MAPG.cols) / 2, oy = 30; const pts = [MAPG.start, ...MAPG.route, MAPG.home].map(([x, y]) => [ox + (x + .5) * S, oy + (y + .5) * S]); g.strokeStyle = 'rgba(255,210,80,1)'; g.lineWidth = 14; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }) }));
    routeGlow.position.set(0, 1.45, .07); routeGlow.rotation.x = -.12; mapG.add(routeGlow);
    const mpL = new THREE.PointLight(0xffe0a0, 3, 4, 1.4); mpL.position.set(0, 2.4, .6); mapG.add(mpL);
    col(6.7, -1.6, .55);
    obj('map', mapG, [5.3, -1.2], '썰매 길 안내판', 2.0);
    /* 종 기둥 (헛다리) */
    const blG = new THREE.Group(); blG.position.set(7.9, 0, 3.6); W.add(blG); blG.add(at(box(.24, 2.8, .24, postM), 0, 1.4, 0)); blG.add(at(box(1.0, .14, .14, postM), -.4, 2.7, 0)); blG.add(at(box(.3, .1, .3, M(0xf4f8fc)), 0, 2.85, 0));
    const bigBell = new THREE.Group(); bigBell.position.set(-.75, 2.6, 0); blG.add(bigBell); bigBell.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.14, .34, .45, 18, 1, true), M(0xffc107, { r: .25, m: .7, side: THREE.DoubleSide })), 0, -.25, 0)); bigBell.add(at(sph(.14, M(0xffc107, { r: .25, m: .7 }), 12), 0, -.04, 0)); bigBell.add(at(sph(.06, M(0x6d4c41), 8), 0, -.48, 0));
    blG.add(rod(c, [-.75, 2.15, 0], [-.55, .9, .05], .015, M(0xe8d5b5), 4)); col(7.9, 3.6, .4);
    obj('bell', blG, [6.0, 2.6], '커다란 종', 2.0);
    /* 썰매 + 산타 + 담요 괴물 */
    const RIDE = new THREE.Group(); RIDE.position.set(1.0, 0, 3.4); RIDE.rotation.order = 'YXZ'; RIDE.rotation.y = Math.PI; W.add(RIDE);
    const SL = sleighMesh(c); RIDE.add(SL.g);
    const san = santa(c); san.g.position.set(.32, .74, -.8); RIDE.add(san.g); san.g.visible = false; san.T.rotation.x = -.38; san.Hd.rotation.x = .35; san.Hd.rotation.z = .25;
    const qM = M(0xffffff, { r: 1, map: quiltTex(c, '#c62828', '#2e7d32', [3, 2]) }), qM2 = M(0xffffff, { r: 1, map: quiltTex(c, '#c62828', '#2e7d32', [2, 1]) });
    const lump = sph(1, qM, 28); lump.scale.set(.7, .5, .72); lump.position.set(.1, .95, -.62); RIDE.add(lump); const lump2 = sph(1, qM, 20); lump2.scale.set(.42, .36, .4); lump2.position.set(.08, .6, -.45); lump.add(lump2); lump2.scale.divide(lump.scale);
    const bootS = new THREE.Group(); RIDE.add(bootS); for (const [x, z] of [[.42, .02], [.02, .05]]) { const bt = at(box(.19, .34, .17, M(0x1d1d1d, { r: .45 })), x, 1.0, z); bt.rotation.x = .55; bootS.add(bt); const cf = new THREE.Mesh(new THREE.TorusGeometry(.11, .045, 6, 12), M(0xfbfbfb)); cf.position.set(x, .9, z - .1); cf.rotation.x = Math.PI / 2 + .55; bootS.add(cf); }
    const hatTip = new THREE.Group(); hatTip.position.set(.38, 1.5, -1.22); RIDE.add(hatTip); const htc = new THREE.Mesh(new THREE.ConeGeometry(.12, .4, 12), M(0xc62828, { r: .78 })); htc.rotation.x = -1.2; hatTip.add(htc); hatTip.add(at(sph(.08, M(0xfbfbfb), 10), 0, .07, -.2));
    const lap = at(box(.86, .14, .5, qM2), .3, .98, -.3); lap.visible = false; RIDE.add(lap);
    const mugS = new THREE.Group(); mugS.position.set(.02, -.4, .5); san.arms[1].add(mugS); mugS.add(at(cyl(.08, .07, .16, M(0xfafafa, { r: .4 }), 14), 0, 0, 0)); mugS.add(at(cyl(.07, .07, .01, M(0x5d3317), 12), 0, .08, 0)); mugS.visible = false;
    const myLetter = new THREE.Mesh(new THREE.PlaneGeometry(.26, .18), M(0xfffef6, { r: .9, side: THREE.DoubleSide })); myLetter.position.set(-.02, -.4, .48); myLetter.rotation.x = -.6; san.arms[0].add(myLetter); myLetter.visible = false;
    const lettersG = new THREE.Group(); W.add(lettersG); const envM = M(0xfffdf6, { r: .9, side: THREE.DoubleSide }), envM2 = M(0xfff3e0, { r: .9, side: THREE.DoubleSide });
    for (let i = 0; i < 16; i++) { const e = new THREE.Mesh(new THREE.PlaneGeometry(.3, .2), i % 2 ? envM : envM2); const a = rr() * Math.PI * 2, rad = 1.6 + rr() * 1.4; e.position.set(1.0 + Math.cos(a) * rad * .8, .015 + i * .001, 3.6 + Math.sin(a) * rad); e.rotation.x = -Math.PI / 2; e.rotation.z = rr() * 3; lettersG.add(e); }
    const sack = new THREE.Group(); sack.position.set(-.85, 0, 4.4); W.add(sack); const sk = sph(.55, M(0xc62828, { r: .85 }), 18); sk.scale.set(1, 1.1, .9); sk.position.y = .55; sack.add(sk); const skTop = at(cyl(.18, .3, .3, M(0xc62828, { r: .85 }), 14), 0, 1.15, 0); sack.add(skTop);
    for (let i = 0; i < 6; i++) { const e = new THREE.Mesh(new THREE.PlaneGeometry(.26, .18), envM); e.position.set((rr() - .5) * .3, 1.3 + rr() * .08, (rr() - .5) * .2); e.rotation.set(-1.2 + rr() * .6, rr() * 3, rr() - .5); sack.add(e); }
    const rope = new THREE.Mesh(new THREE.TorusGeometry(.2, .03, 6, 16), M(0xffd54f, { r: .4, m: .3 })); rope.rotation.x = Math.PI / 2; rope.position.y = 1.08; sack.add(rope);
    const lantG = new THREE.Group(); lantG.position.set(1.0, 0, 1.62); W.add(lantG); { const lg = lanternG(c, 1.15, 1.3); lg.position.y = .2; lantG.add(lg); } const lantL = warm(1.0, .55, 1.5, 6, 9);
    const reins = new THREE.Group(); W.add(reins); reins.visible = false; const reinM = M(0x7a3b1f, { r: .7 });
    for (const k of [-1, 1]) { reins.add(reinLine(c, [1.0 + k * .7, .95, 1.95], [1.0 + k * .95, .95, -2.4], reinM)); } reins.add(reinLine(c, [1.0, .55, 1.9], [1.0, .55, -2.6], reinM));
    for (const z of [.9, -.75, -2.4]) reins.add(reinLine(c, [1.0 - .95, .95, z], [1.0 + .95, .95, z], reinM));
    col(1.0, 2.2, .75); col(1.0, 3.3, .85); col(1.0, 4.4, .85);
    const slHold = new THREE.Group(); slHold.position.set(1.0, 0, 3.4); W.add(slHold); hit(c, slHold, 1.7, 2.0, 3.4, 0, 1.0, 0);
    obj('sleigh', slHold, [2.6, 3.7], '빨간 썰매', 2.4);
    const snoreB = bubble(c, '드르렁~', 1.7, { bare: true, size: 108, col: '#f3e5ff', line: '#3a1f5c' }); snoreB.position.set(.8, 2.3, 4.1); W.add(snoreB);
    const talkB = bubble(c, '', 1.7); talkB.visible = false; W.add(talkB); const talkTex = {};
    for (const t of ['하아암~', '호호호!', '코코아!', '이랴~ 출발!', '메리 크리스마스!', '킁킁', '💗']) talkTex[t] = bubble(c, t, 1.7).material.map;
    const kongB = bubble(c, '킁킁', .8); kongB.visible = false; W.add(kongB);
    /* 내리는 눈 */
    const snowP = snowFall(c, 900, 1, 0, 13, 11, 12, .11); W.add(snowP);
    const moonDir = new THREE.Vector3(...MOON).normalize();
    /* 썰매 길 곡선 + 속도 */
    const shape = e => sm(e, .9, 3.4) * (1 - sm(e, 13.2, 15.4)); let K = 0; const DT = .02, prof = [0]; for (let e = 0; e < 16; e += DT) { K += shape(e) * DT; prof.push(K); }
    return { P, W, camR: camera, fade, sky, mtn, moon, moonG, moonDir, hemi, amb, hFlag, hLet, snowP, smoke, shd1, shd2, deer, doors, bowls, bdHinge, bar, RIDE, SL, san, lump, bootS, hatTip, lap, mugS, myLetter, sack, lettersG, reins, snoreB, talkB, talkTex, kongB, gLeaves, routeGlow, rwLamps, mapP, gtB, rideC, rideL, prof, PK: K, PDT: DT, lantL, bigBell, home };
  },
  objects: {
    sleigh(a, sel) {
      if (busy2(a)) return; const r = a.refsOf(1);
      if (!a.flag('awake')) {
        if (sel === 'cocoa') { a.take('cocoa'); a.setFlag('awake'); if (r) r.wk = 0; a.toast('따끈한 코코아를 담요 앞에 살며시 내밀었어요… 킁킁? 담요가 꿈틀꿈틀!', 3000);
          setTimeout(() => a.look('🎅 괴물의 정체는…', '<div class="paper" style="line-height:1.85">담요 속 괴물은 바로 <b>산타 할아버지</b>였어요!<br>“하아암~ 음, 이 달콤한 냄새는… 코코아! 호호호, 고맙구나, 꼬마 우체부야. 어린이 편지를 <b>한 통도 빼지 않고</b> 다 읽고 싶어서, 바구니째 썰매로 가져와 읽다가 그만 깜빡 잠이 들었지 뭐냐. 내 코 고는 소리가 괴물 소리 같았다고? 호호호!<br>그런데 방금 미끄럼관으로 <b>네 편지</b>가 내 무릎에 쏙 떨어졌단다. ‘할아버지도 감기 조심하세요!’ — 빨간 우체통은 <b>남을 걱정해 주는 마음씨 고운 어린이</b>를 알아보고 데려온단다. 오늘 밤 날 도와줄 꼬마 우체부로 말이야!<br>자, 오늘 첫 길은 <b>눈꽃길 짝수 번지</b> 집들이야. 썰매를 다시 눌러서 편지를 자루에 나눠 담아 다오.”</div>', 'santa'), 3700); return; }
        if (sel === 'carrot') { a.toast('담요 속 괴물은 당근에 관심이 없나 봐요. 당근은 순록들 먹이예요!', 2400); return; }
        if (sel) { a.wrongItem(); return; }
        a.setFlag('heard'); a.look('🫣 썰매 위 담요 더미', '<p>커다란 담요 더미가 들썩들썩… <b>“드르렁~ 크르렁~”</b> 코를 골아요. 담요 밖으로 <b>커다란 까만 장화</b>가 삐죽 나와 있어요. 썰매 둘레 눈밭에는 <b>편지</b>가 잔뜩 흩어져 있고, 옆에는 <b>빨간 자루</b>도 있어요!</p><p>그때 담요 속에서 잠꼬대가 들려요.<br><b>“음냐… 따끈한… 코오~코아… 한 잔만…”</b></p>', 'lump'); return; }
      if (!a.flag('loaded')) { if (sel) { a.wrongItem(); return; }
        a.lock({ type: 'pick', title: '빨간 편지 자루', intro: '<p>산타 할아버지: “오늘 밤 첫 길은 <b>눈꽃길 짝수 번지</b> 집들이란다. 네 집 <b>24번지</b>도 짝수지! <b>짝수 번지</b> 편지만 골라 빨간 자루에 담아 다오.”</p><p class="small">짝수: 둘씩 짝을 지으면 남는 것이 없는 수 (2, 4, 6, 8, 10 …)</p>',
          items: [7, 12, 15, 6, 20, 11, 18, 9].map(n => ({ k: 'n' + n, n: `눈꽃길 ${n}`, svg: letterSVG(n) })), need: ['n12', 'n6', 'n20', 'n18'],
          ok: '척척! 짝수 번지 편지를 빨간 자루에 모두 담았어요.', onSolve: () => { a.setFlag('loaded'); const r2 = a.refsOf(1); if (r2) r2.ld = 0; setTimeout(() => { const miss = []; if (!a.flag('fed')) miss.push('순록들 밥 주기'); if (!a.flag('route')) miss.push('썰매 길 정하기'); a.toast(miss.length ? `🎅 “편지 자루 준비 끝! 이제 <b>${miss.join('</b>, <b>')}</b>만 하면 출발이란다.”` : '🎅 “모든 준비 끝! 썰매에 타거라!”', 3400); }, 1300); } }); return; }
      const miss = []; if (!a.flag('fed')) miss.push('배고픈 순록들 밥 주기'); if (!a.flag('route')) miss.push('썰매 길 안내판에서 길 정하기');
      if (miss.length) { a.toast(`🎅 “편지 자루는 준비됐단다. 이제 <b>${miss.join('</b>, <b>')}</b>만 하면 출발이야!”`, 3200); return; }
      a.setFlag('ride'); if (r) r.rd = 0; a.toast('산타 할아버지 옆자리에 쏙! “자, 꽉 잡거라. 이랴~!”', 2600);
    },
    stalls(a, sel) {
      if (busy2(a)) return; const r = a.refsOf(1);
      if (a.flag('fed')) { a.toast('순록들이 배불리 먹고 썰매 앞에 줄을 섰어요. 딸랑딸랑!', 2000); return; }
      if (sel === 'carrot') { a.take('carrot'); a.setFlag('fed'); a.done('stalls'); if (r) r.fd = 0; a.toast('밥그릇이 빈 순록들에게 당근을 나눠 주었어요. 아삭아삭! 순록들이 벌떡 일어나요!', 3000); return; }
      if (sel) { a.wrongItem(); return; }
      a.setFlag('stallsSeen'); a.look('🦌 순록 우리', `${stallSVG()}<p>순록 여섯 마리가 살아요. 문패에 이름과 <b>하루에 먹는 당근 수</b>가 쓰여 있어요. 밥그릇이 <b>텅 빈</b> 순록들은 배가 고파 힘없이 누워 있어요.</p>`, 'stalls');
    },
    barrel(a) { if (busy2(a)) return; a.setFlag('barrel'); a.done('barrel'); a.look('🪣 텅 빈 당근 통', '<div class="paper">당근 통이 텅 비었어요. 뚜껑 안쪽에 요정 쪽지가 붙어 있어요.<br><b>“당근이 똑 떨어졌어요! 우체국 홀의 요정 간식 창고에서 가져가세요. 창고 번호는 배고픈 순록들이 먹을 당근 수를 모두 더한 수! — 요정들”</b></div>', 'barrel'); },
    bar(a, sel) {
      if (busy2(a)) return; const r = a.refsOf(1);
      if (a.flag('unbar')) { a.toast('우체국 홀로 들어가요.', 900); setTimeout(() => a.goRoom(0), 250); return; }
      if (sel) { a.wrongItem(); return; }
      a.setFlag('unbar'); a.done('bar'); if (r) r.ub = 0; a.toast('끙차! 무거운 빗장을 들어 올리자 뒷문이 열렸어요. 이제 우체국 홀과 마당을 마음대로 오갈 수 있어요!', 3200);
    },
    map(a, sel) {
      if (busy2(a)) return;
      if (a.flag('route')) { a.look('🗺️ 썰매 길 안내판', `${mapSVG()}<p>별 길이 반짝반짝 빛나요. 썰매 길 준비 끝!</p>`); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'dir', title: '썰매 길 안내판', intro: `<p>산타 썰매는 <b>별 표지판 🌟</b>을 따라 날아요. 우체국에서 우리 집까지, <b>한 칸에 화살표 하나</b>씩 차례로 눌러요.</p>${mapSVG()}`, answer: MAPANS, no: '별 길에서 벗어났어요. 우체국에서부터 별을 한 칸씩 따라가요.',
        ok: '반짝! 안내판에 별 길이 환하게 켜졌어요.', onSolve: () => { a.setFlag('route'); a.done('map'); const r = a.refsOf(1); if (r) r.rt = 0; } });
    },
    bell(a) { if (busy2(a)) return; const r = a.refsOf(1); if (r) r.bl = 0; a.toast(a.flag('awake') ? '댕그랑~! 순록들이 귀를 쫑긋 세워요.' : '댕그랑~! …그런데 담요 더미는 “드르렁~” 더 크게 코를 골아요. 종소리로는 안 깨나 봐요.', 2600); },
    gate(a) { if (busy2(a)) return; a.toast('썰매가 하늘로 떠날 때 열리는 출발 문이에요. 언덕 아래 골짜기 마을 쪽에서 커다란 트리 꼭대기가 반짝여요.', 2800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.W) return; const S = a.S; const THREE = a.THREE;
    if (!a.flag('r2')) a.setFlag('r2');
    { const r1 = a.refsOf(0); if (r1 && r1.sl !== undefined && r1.sl < 2.2) r1.sl = 9; }
    snowStep(r.snowP, dt, tt);
    r.smoke.forEach((s, i) => { const t = (tt * .12 + i / r.smoke.length) % 1; s.position.set(6.5 + Math.sin(t * 6 + i) * .4, 11.2 + t * 5, 9.4 - t * 2); s.material.opacity = .22 * Math.sin(t * Math.PI); s.scale.setScalar(1 + t * 2.5); });
    r.gtB.forEach((p, i) => { p.material.opacity = .55 + .45 * Math.max(0, Math.sin(tt * 2 + i * 1.6)); });
    const awake = a.flag('awake'), fed = a.flag('fed'), ride = a.flag('ride');
    /* 코 고는 담요 괴물 */
    const br = Math.sin(tt * 1.37); r.lump.scale.y = .74 * (1 + .05 * br); r.shd1.scale.set(1 + .04 * br, 1 + .06 * br, 1);
    const snPh = (tt % 4.6) / 4.6, snA = snPh > .5 && snPh < .95 ? Math.sin((snPh - .5) / .45 * Math.PI) : 0;
    r.snoreB.visible = !awake && snA > .02; if (r.snoreB.visible) { r.snoreB.material.opacity = snA; r.snoreB.position.y = 2.2 + snA * .25; r.snoreB.scale.set(1.7 + .2 * Math.sin(tt * 7), .85 + .1 * Math.sin(tt * 7), 1); }
    r.lantL.intensity = 5.5 + .6 * Math.sin(tt * 11) * Math.sin(tt * 4.3);
    /* 산타 깨어나기 */
    if (awake) { if (r.wk === undefined) r.wk = 40; r.wk += dt; const e = r.wk; const u = sm(e, .5, 1.5);
      r.lump.visible = e < 1.5; r.lump.position.y = 1.0 - .3 * u; r.lump.position.z = -.66 + .4 * u; r.lump.scale.set(.66 * (1 - .3 * u), .6 * (1 - .7 * u), .66 * (1 - .4 * u)); r.san.g.visible = e > .45; r.bootS.visible = e < .9; r.hatTip.visible = e < .9; r.lap.visible = e >= 1.4;
      r.san.T.rotation.x = -.38 * (1 - sm(e, .7, 1.6)); r.san.Hd.rotation.x = .35 * (1 - sm(e, .7, 1.6)); r.san.Hd.rotation.z = .25 * (1 - sm(e, .7, 1.6)); if (!ride) { const tu = sm(e, 1.4, 2.4); r.san.T.rotation.y = -.3 * tu; r.san.Hd.rotation.y = -.75 * tu + .08 * Math.sin(tt * .9) * tu; } r.san.eO.visible = e > 1.3; r.san.eC.visible = e <= 1.3;
      const st = sm(e, 1.6, 2.2) * (1 - sm(e, 2.8, 3.3)); r.san.arms[0].rotation.z = -2.2 * st; r.san.arms[1].rotation.z = 2.2 * st; r.mugS.visible = e > 3.1 && !ride; if (e > 3.1 && !ride) r.san.arms[1].rotation.x = -.5 - .15 * Math.sin(tt * 1.3);
      r.myLetter.visible = e > 1.6 && !ride; if (e > 1.6 && !ride) r.san.arms[0].rotation.x = -.4;
      r.shd1.material.opacity = 1 - sm(e, .6, 1.6); r.shd2.material.opacity = sm(e, 1.2, 2.2) * .95; }
    let say = null; if (awake && r.wk < 6.2 && r.wk > 1.4) say = r.wk < 2.9 ? '하아암~' : r.wk < 4.6 ? '호호호!' : '코코아!';
    /* 편지 자루 싣기 */
    if (a.flag('loaded')) { if (r.ld === undefined) r.ld = 40; r.ld += dt; const u = sm(r.ld, .2, 1.4); const x0 = -.85, z0 = 4.4, x1 = 1.3, z1 = 3.0; r.sack.position.set(x0 + (x1 - x0) * u, Math.sin(u * Math.PI) * 1.4 + .62 * u, z0 + (z1 - z0) * u); r.sack.rotation.y = u * 2.5; r.lettersG.children.forEach((e, i) => { const v = sm(r.ld, .1 + i * .04, .7 + i * .04); e.visible = v < 1; e.position.y = .015 + Math.sin(v * Math.PI) * 1.2; }); }
    /* 썰매 길 */
    if (a.flag('route')) { if (r.rt === undefined) r.rt = 40; r.rt += dt; r.routeGlow.material.opacity = sm(r.rt, 0, .8) * (.55 + .35 * Math.sin(tt * 3)); r.SL.lamps.forEach(m => { m.emissiveIntensity = .15 + 1.2 * sm(r.rt, .3, 1); }); r.rwLamps.forEach((m, i) => { m.emissiveIntensity = .5 + 1.0 * sm(r.rt, .2 + i * .1, .5 + i * .1); }); }
    /* 종 흔들기 */
    if (r.bl !== undefined && r.bl < 2) { r.bl += dt; r.bigBell.rotation.z = Math.sin(r.bl * 9) * .5 * (1 - r.bl / 2); }
    /* 뒷문 빗장 */
    if (a.flag('unbar')) { if (r.ub === undefined) r.ub = 40; r.ub += dt; const u = sm(r.ub, 0, .6); r.bar.position.y = 1.3 + .5 * u; r.bar.rotation.z = 1.35 * u; r.bdHinge.rotation.y = 1.5 * sm(r.ub, .6, 1.5); }
    /* 순록: 밥 먹고 줄 서기 */
    const kong = r.deer[5];
    if (fed) { if (r.fd === undefined) r.fd = 99; r.fd += dt; const e = r.fd;
      r.bowls.forEach((b, i) => { b.visible = true; b.scale.setScalar(STALL[i][5] ? Math.min(1, sm(e, 0, .5)) : 1); });
      r.doors.forEach((d, i) => { d.rotation.y = 1.55 * sm(e, 2.3, 3.0); });
      r.deer.forEach((R, i) => { if (R.hungry) { R.pose(sm(e, 1.1, 2.1)); R.N.rotation.x += .45 * Math.max(0, Math.sin(Math.min(e, 1.2) * 6)) * (1 - sm(e, 1.0, 1.3)); }
        const t0 = 3.0 + (i % 2 ? (i - 1) / 2 * .45 : 1.6 + i / 2 * .45); const path = [[-8.3, STALL[i][1]], [-5.6, STALL[i][1]], [-.9, HITCH[i][1]], [HITCH[i][0], HITCH[i][1]]];
        if (!R.seg) { R.seg = []; let L = 0; for (let k = 1; k < path.length; k++) { const l = Math.hypot(path[k][0] - path[k - 1][0], path[k][1] - path[k - 1][1]); R.seg.push([L, l]); L += l; } R.len = L; R.path = path; }
        const d = Math.max(0, Math.min(R.len, (e - t0) * 2.6)); let k = 0; while (k < R.seg.length - 1 && d > R.seg[k][0] + R.seg[k][1]) k++; const f = R.seg[k][1] ? (d - R.seg[k][0]) / R.seg[k][1] : 1; const p0 = path[k], p1 = path[k + 1];
        if (!ride) { R.g.position.set(p0[0] + (p1[0] - p0[0]) * f, 0, p0[1] + (p1[1] - p0[1]) * f); const walking = e > t0 && d < R.len; const hd = walking ? Math.atan2(p1[0] - p0[0], p1[1] - p0[1]) : d >= R.len ? (i === 5 && !awake ? 0 : Math.PI) : Math.PI / 2; let cur = R.g.rotation.y, df = hd - cur; while (df > Math.PI) df -= Math.PI * 2; while (df < -Math.PI) df += Math.PI * 2; R.g.rotation.y = cur + df * Math.min(1, dt * 8);
          const ph = tt * 9 + i; R.legs.forEach((L, j) => { L.rotation.x = walking ? Math.sin(ph + (j === 0 || j === 3 ? 0 : Math.PI)) * .5 : L.rotation.x * .8; }); R.B.position.y = R.hungry && e < 2.1 ? R.B.position.y : 1.0 + (walking ? Math.abs(Math.sin(ph)) * .04 : 0); } });
      r.reins.visible = e > 9.6;
      if (!awake && e > 10.5) { kong.Hd.rotation.y = .25 * Math.sin(tt * 1.7); kong.Hd.rotation.x = .3 + .2 * Math.sin(tt * 7); const sh = Math.sin(tt * 1.1) > .2; r.kongB.visible = sh; if (sh) { r.kongB.position.set(1.58, 1.75 + .05 * Math.sin(tt * 4), 1.45); r.kongB.material.map = r.talkTex[Math.sin(tt * .55) > 0 ? '킁킁' : '💗']; } } else { r.kongB.visible = false; if (e > 10.5) { kong.Hd.rotation.y *= .9; kong.Hd.rotation.x *= .9; } } }
    else r.deer.forEach((R, i) => { if (R.hungry) { R.N.rotation.x = .12 + .05 * Math.sin(tt * .8 + i); R.Hd.rotation.y = .2 * Math.sin(tt * .3 + i); } else { R.Hd.rotation.y = .3 * Math.sin(tt * .5 + i * 2); R.N.rotation.x = .08 * Math.sin(tt * .7 + i); } });
    /* 썰매 타고 날아가기 */
    let cam = null, fadeV = 0; let rideCam = null;
    if (ride) { if (r.rd === undefined) r.rd = 0; r.rd += dt; const e = r.rd;
      if (!r.rdInit) { r.rdInit = 1; for (const id of ['sleigh', 'stalls', 'barrel', 'bar', 'map', 'bell', 'gate']) a.done(id); r.deer.forEach((R, i) => { R.g.position.set(HITCH[i][0], 0, HITCH[i][1]); R.g.rotation.y = Math.PI; R.pose(1); r.RIDE.attach(R.g); }); r.RIDE.attach(r.reins); r.reins.visible = true; r.sack.visible = false; r.lettersG.visible = false; r.kongB.visible = false; r.mugS.visible = false; r.myLetter.visible = false; r.lap.visible = true; r.lump.visible = false; r.bootS.visible = false; r.hatTip.visible = false; r.san.g.visible = true; r.san.eO.visible = true; r.san.eC.visible = false; r.san.T.rotation.set(0, 0, 0); r.san.Hd.rotation.set(0, 0, 0); r.shd1.visible = false; r.shd2.visible = false; }
      r.gLeaves.forEach((g, k) => { g.rotation.y = (k ? -1 : 1) * 1.7 * sm(e, 0, 1.2); });
      const idx = Math.min(r.prof.length - 1, Math.floor(e / r.PDT)); const u = Math.min(1, r.prof[idx] / r.PK); const pos = r.rideC.getPointAt(u), tg = r.rideC.getTangentAt(Math.min(.999, u)); const tg2 = r.rideC.getTangentAt(Math.min(.999, u + .01));
      const head = Math.atan2(tg.x, tg.z), head2 = Math.atan2(tg2.x, tg2.z); let dh = head2 - head; while (dh > Math.PI) dh -= Math.PI * 2; while (dh < -Math.PI) dh += Math.PI * 2; const bank = clamp(dh * 6, -.38, .38) * sm(e, 2, 3);
      const fly = sm(e, 2.4, 3.6) * (1 - sm(e, 13.6, 14.6));
      r.RIDE.position.copy(pos); r.RIDE.rotation.set(-Math.asin(clamp(tg.y, -1, 1)) * .8, head, -bank);
      r.deer.forEach((R, i) => { const ph = tt * 10 + i * .7; R.legs.forEach((L, j) => { const g = Math.sin(ph + (j < 2 ? 0 : 1.2)); L.rotation.x = fly > .5 ? (j < 2 ? -.9 : .9) + g * .25 : (e > .9 && e < 14.6 ? g * .7 : L.rotation.x * .9); }); R.B.position.y = 1.0 + Math.sin(ph * .5) * .05 * fly; R.Hd.rotation.x = -.15 * fly; });
      r.SL.bells.forEach((b, i) => { b.position.y = .92 + Math.sin(tt * 18 + i) * .02; });
      r.san.arms.forEach(A => { A.rotation.x = -.6 * (1 - sm(e, 14.8, 15.4)); });
      r.hFlag.rotation.x = Math.PI / 2 * (1 - sm(e, 16.0, 16.6)); r.hLet.visible = e > 15.8;
      if (e < 2.2) say = '이랴~ 출발!';
      const M0 = MOON_E - 1.1, M1 = MOON_E + 1.1, inMoon = e > M0 && e < M1;
      r.hemi.intensity = inMoon ? .22 : .85; r.amb.intensity = inMoon ? .08 : .42; r.moon.scale.setScalar(inMoon ? 44 : 15); r.moonG.scale.setScalar(inMoon ? 100 : 40);
      if (inMoon) { if (!r.mc) { const idm = Math.min(r.prof.length - 1, Math.floor(MOON_E / r.PDT)); const pm = r.rideC.getPointAt(Math.min(1, r.prof[idm] / r.PK)); r.mc = pm.clone().addScaledVector(r.moonDir, -30); r.mc.y -= 1.5; r.mt = pm.clone().addScaledVector(r.moonDir, 10); }
        rideCam = { p: r.mc, look: r.mt }; fadeV = Math.max(1 - sm(e, M0, M0 + .3), sm(e, M1 - .3, M1)); }
      else { const seat = new THREE.Vector3(-.42, 1.52, -.72); r.RIDE.localToWorld(seat); const yawC = head + Math.PI; let ext = 0;
        if (e > 15.0) { if (r.extT === undefined) { let d = yawTo(HOME[0] - seat.x, HOME[2] - 2.5 - seat.z) - yawC; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; r.extT = d; } ext = r.extT * sm(e, 15.0, 16.4); }
        const look = -.85 * (sm(e, 5.6, 6.3) - sm(e, 7.4, 8.1));
        rideCam = { p: seat, yaw: yawC + ext + look, pitch: -.1 - (e < 3 ? 0 : .08) + .2 * sm(e, 15.0, 16.4) + Math.asin(clamp(tg.y, -1, 1)) * .5 * (1 - sm(e, 13.6, 14.4)), roll: bank * .7 };
        fadeV = e < .5 ? 1 - sm(e, 0, .5) : (e > M0 - .3 && e <= M0) ? sm(e, M0 - .3, M0) : (e >= M1 && e < M1 + .3) ? 1 - sm(e, M1, M1 + .3) : 0; }
      if (!r.landT && e > 14.6) { r.landT = 1; a.toast('사뿐! 눈꽃길 24, 우리 집 앞이에요. 산타 할아버지가 우리 집 우체통에 <b>답장</b>을 쏙 넣어 주셨어요. “메리 크리스마스! 호호호!”', 3600); }
      if (!r.won && e > 18.4) { r.won = 1; a.win(); } }
    /* 말풍선 */
    if (say) { r.talkB.visible = true; r.talkB.material.map = r.talkTex[say]; const hp = new THREE.Vector3(); if (ride) { r.RIDE.localToWorld(hp.set(-.2, 2.05, 2.0)); r.talkB.scale.set(1.0, .5, 1); } else { r.san.Hd.localToWorld(hp.set(0, .95, .1)); r.talkB.scale.set(1.7, .85, 1); } r.talkB.position.copy(hp); } else r.talkB.visible = false;
    /* 반짝이 조절 */
    if (!ride) { const want = !a.flag('loaded') || (fed && a.flag('route')); if (a.flag('done:sleigh') === want) a.setFlag('done:sleigh', !want); }
    /* 도착 연출 */
    if (r.ar !== undefined && r.ar < 2.4) { r.ar += dt; const e = r.ar; const u = sm(e, .3, .95), b = Math.sin(sm(e, .95, 1.3) * Math.PI) * .22, v = sm(e, 1.25, 2.3);
      cam = { x: 4.55 + (4.7 - 4.55) * u + (5.0 - 4.7) * v, z: 6.0 + (5.55 - 6.0) * u + (3.6 - 5.55) * v, yaw: .15 * (1 - v) + 2.05 * v, pitch: -.95 * (1 - u) - .25 * u * (1 - v) + .02 * v }; const lift = (2.3 - 1.45) * (1 - u) + (.85 - 1.45) * u * (1 - v) + b; fadeV = 1 - sm(e, 0, .35); camApply(r, a, cam, lift); }
    else if (rideCam) { const C = r.camR; for (const h of heroesOf(r)) h.visible = false; if (S && typeof S.x === 'number') { S.x = 1.0; S.z = 3.4; }
      if (C) { C.position.copy(rideCam.p); if (rideCam.look) { C.lookAt(rideCam.look); } else C.rotation.set(rideCam.pitch, rideCam.yaw, rideCam.roll); }
      const lk = rideCam.look, dx = lk ? lk.x - rideCam.p.x : 0, dy = lk ? lk.y - rideCam.p.y : 0, dz = lk ? lk.z - rideCam.p.z : 0; r.cam = { x: rideCam.p.x, z: rideCam.p.z, y: rideCam.p.y, yaw: lk ? Math.atan2(-dx, -dz) : rideCam.yaw, pitch: lk ? Math.atan2(dy, Math.hypot(dx, dz)) : rideCam.pitch }; }
    else camApply(r, a, null, 0);
    fadeTo(r, fadeV);
    /* 하늘·달·산은 카메라를 따라와요 */
    const cp = r.camR ? r.camR.position : new THREE.Vector3(S ? S.x || 0 : 0, 1.45, S ? S.z || 0 : 0); r.sky.position.copy(cp); r.mtn.position.set(cp.x, ride ? 1 + Math.min(0, cp.y - 8) * .2 : 1, cp.z);
    r.moon.position.copy(cp).addScaledVector(r.moonDir, 52); r.moonG.position.copy(r.moon.position);
  },
};

export default {
  id: 'g1-santa-3d', title: '산타 우체국의 사라진 편지', emoji: '📮', subtitle: '1학년 · 수학 · 국어 · 통합', grade: 1, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#0f1d3a', panel: 'rgba(18,32,64,.93)', box1: '#c62828', box2: '#8e1b1b', line: 'rgba(255,213,79,.45)' },
  story: '<p>크리스마스 이브 밤, 산타 할아버지께 쓴 편지를 빨간 우체통에 쏙 넣었어요. 그런데 우체통이 <b>“냠!”</b> 하더니 <b>나까지</b> 꿀꺽 삼켜 버렸어요!</p><p>미끄럼관을 타고 슝~ 떨어진 곳은 눈 덮인 <b>산타 마을 우체국</b>. 요정 우체부 <b>방울이</b>가 덜덜 떨며 말해요. “큰일 났어요! 세계 어린이들의 편지가 <b>한 통도 없이</b> 사라졌어요. 썰매는 밤 12시에 떠나야 하는데… 게다가 뒷마당에서 <b>“크르렁~” 괴물 소리</b>가 나요!”</p><p>사라진 편지를 찾고 산타 썰매가 떠날 수 있게 도와줘요! 물건을 찾으면 소지품에서 <b>골라서</b> 써요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>썰매가 사뿐히 내려앉은 곳은… <b>눈꽃길 24, 우리 집</b> 앞이에요! 우리 집 빨간 우체통 깃발이 번쩍 올라갔어요. 산타 할아버지의 <b>답장</b>이에요. <i>“고맙다, 꼬마 우체부야. 너도 감기 조심하거라! 호호호!”</i></p><p>뒷마당 괴물의 정체는 어린이 편지를 한 통도 빼지 않고 읽다가 잠든 <b>산타 할아버지의 코 고는 소리</b>였고, 빨간 우체통은 <b>남을 걱정해 주는 고운 마음</b>을 알아보고 나를 데려간 거래요. 🎅🦌📮</p>',
  titles: ['🏆 최고의 꼬마 우체부', '🦌 순록들의 단짝', '☕ 코코아 배달왕', '📮 산타 우체국 손님'],
  items: {
    pieces: { n: '내 편지 조각 4개', e: '📄', d: '우체통에 빨려 들어올 때 네 조각으로 찢어진 내 편지예요. 편지 차례대로 이어야 해요.' },
    bag: { n: '우체부 가방', e: '👜', d: '산타 우체국 꼬마 우체부 가방이에요. 이걸 메면 나도 우체부!' },
    mug: { n: '커다란 머그컵', e: '🍵', d: '산타 할아버지 얼굴이 그려진 커다란 컵이에요. 텅 비었어요.' },
    cocoa: { n: '따끈한 코코아', e: '☕', d: '김이 모락모락, 달콤한 코코아 냄새가 솔솔 나요.' },
    carrot: { n: '당근 13개', e: '🥕', d: '배고픈 순록 세 마리에게 줄 당근 13개예요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
