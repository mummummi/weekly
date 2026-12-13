/* 3학년 「등대섬의 안개 괴물」 — 방 3개 (등대지기 관사 ↔ 안개 낀 언덕 마당 ↔ 등대 꼭대기 등명실, 마당을 가운데 두고 자유롭게 오가기 → 썰물 바닷길을 걸어 한 방향 탈출)
   3학년 우리 반 바닷가 캠프 날, 썰물 때만 열리는 바닷길을 건너 작은 ‘안개섬’ 옛 등대에 왔어요. “안개가 끼면 ‘부우우웅—’ 우는 안개 괴물이 산대!”
   관사 소파에서 깜빡 잠들었다 깨 보니 밤. 짙은 안개, 물에 잠긴 바닷길, 정전. 무전기: 선생님 “밤 11시 썰물에 데리러 갈게” / 고깃배 갈매기호 “등대 불이 꺼져서 고래바위가 안 보여!”
   등대지기 관사(10×7 m 돌집, 정전이라 손전등으로 살피기): 손전등 → 슬이 침대 밑 쪽지(손전등으로 보이는 숨은 단서) → 그림그래프 → 열쇠함(113) → 기계실 열쇠
     책장 국어사전 차례(갈매기·달빛·등대·등불·바다) → 탑 예비 열쇠 / 찢어진 가족사진 왼쪽 반쪽
   안개 언덕 마당(22×19 m 바깥, 안개·파도·하얀 등대 탑·빨간 눈의 ‘괴물’ 기계실): 기계실(무적=괴물의 정체, 점검표) → 부품함 물체와 물질 짝(렌즈-유리…) → 예비 전구
     돌 밑 보물 깡통(손전등) → 파도가 깎아 만든 것 고르기 → 사진 오른쪽 반쪽 → 사진 합치기(뒷면: 하얀빛, 1분에 6번) / 탑 열쇠로 등대 탑
   등명실(지름 5.6 m 둥근 유리방, 커다란 렌즈, 바깥 둘레 난간): 전구 갈기 → 등질 조절판(하얀빛·10초) → 꼬마 등대지기 시험 3문제 → 태엽 손잡이 → 렌즈가 돌며 불빛
   반전 ① 안개 괴물의 울음 = 안개 낀 날 배에게 섬을 알리는 무적(안개 신호) 소리
   반전 ② 쪽지를 쓴 ‘꼬마 등대지기 ☆슬☆’ = 25년 전 이 등대에 살던 3학년, 지금의 윤슬 선생님(노란 별 머리핀) / 갈매기호 선장 = 옛 등대지기, 선생님의 아버지
   탈출: 문이 아니라, 불빛이 돌아오고 안개가 걷힌 뒤 썰물에 드러난 바닷길을 걸어 손전등을 든 반 친구들과 선생님에게 가요.
   교과: 수학(그림그래프·세 자리 수 덧셈 / 1분=60초와 나눗셈 / 반직선 / 세 자리 수 뺄셈) · 과학(지표의 변화: 파도가 깎은 곳과 쌓인 곳 / 물체와 물질 / 소리의 전달) · 국어(국어사전에서 낱말 찾는 차례) */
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
/* ===================== A24 공통: 글·그림·텍스처·모델 ===================== */
const NOTE = (html, sign = '꼬마 등대지기 ☆슬☆') => `<div class="paper" style="background:#fff8dc;border:2px dashed #f2b705;line-height:1.75;text-align:left">✏️ ${html}<div style="text-align:right;margin-top:6px;color:#8d6e00">— ${sign}</div></div>`;
const JUA = 'font-family="Jua, sans-serif"';
/* ---------- SVG 그림 ---------- */
function boatIcon(x, y, big) { return big ? `<g transform="translate(${x},${y})"><path d="M0 15 L24 15 L20 21 L4 21 Z" fill="#6d4c41"/><path d="M11 1 L11 14 L2 14 Z" fill="#fff" stroke="#546e7a" stroke-width="1"/><path d="M13 3 L13 14 L21 14 Z" fill="#e53935"/></g>` : `<g transform="translate(${x},${y + 9})"><path d="M0 6 L12 6 L10 10 L2 10 Z" fill="#6d4c41"/><path d="M5.5 0 L5.5 5.5 L1.5 5.5 Z" fill="#fff" stroke="#546e7a" stroke-width=".8"/></g>`; }
const PICTO = [['6월', 2, 4], ['7월', 3, 1], ['8월', 4, 2], ['9월', 1, 6]];
function pictoSVG() {
  let s = `<text x="175" y="22" font-size="15" text-anchor="middle" fill="#1a237e" ${JUA}>안개섬 등대가 길을 밝혀 준 배 (2001년)</text>`;
  s += `<rect x="10" y="32" width="330" height="24" fill="#e3f2fd" stroke="#90a4ae"/><line x1="62" y1="32" x2="62" y2="216" stroke="#90a4ae"/><text x="36" y="49" font-size="13" text-anchor="middle" ${JUA} fill="#37474f">달</text><text x="200" y="49" font-size="13" text-anchor="middle" ${JUA} fill="#37474f">배의 수</text>`;
  PICTO.forEach(([m, b, k], i) => { const y = 56 + i * 40; s += `<rect x="10" y="${y}" width="330" height="40" fill="${i % 2 ? '#f7fbff' : '#fff'}" stroke="#90a4ae"/><text x="36" y="${y + 26}" font-size="15" text-anchor="middle" ${JUA} fill="#263238">${m}</text>`; let x = 72; for (let j = 0; j < b; j++) { s += boatIcon(x, y + 8, true); x += 29; } x += 4; for (let j = 0; j < k; j++) { s += boatIcon(x, y + 8, false); x += 16; } });
  s += `<g transform="translate(60,226)">${boatIcon(0, 0, true)}<text x="30" y="17" font-size="13" ${JUA} fill="#37474f">= 10척</text>${boatIcon(112, 0, false)}<text x="130" y="17" font-size="13" ${JUA} fill="#37474f">= 1척</text></g>`;
  return SV('0 0 350 256', 330, s);
}
function mapSVG() {
  let s = `<rect x="0" y="0" width="340" height="250" fill="#cfe3ef"/>`;
  s += `<path d="M40 120 Q40 60 100 46 Q170 26 240 46 Q300 64 292 126 Q288 176 236 194 Q170 214 104 198 Q46 182 40 120 Z" fill="#a5c58a" stroke="#6d8b55" stroke-width="3"/>`;
  s += `<path d="M232 190 Q268 214 300 236" stroke="#c8a96b" stroke-width="7" stroke-dasharray="7 6" fill="none"/><text x="282" y="224" font-size="11" ${JUA} fill="#5d4037" text-anchor="end">바닷길 → 솔마을 캠프장</text>`;
  s += `<rect x="56" y="104" width="34" height="46" fill="#fff" stroke="#5d4037"/><text x="73" y="162" font-size="11" ${JUA} text-anchor="middle" fill="#3e2723">관사</text>`;
  s += `<circle cx="166" cy="78" r="13" fill="#fff" stroke="#c62828" stroke-width="3"/><circle cx="166" cy="78" r="5" fill="#c62828"/><text x="166" y="104" font-size="11" ${JUA} text-anchor="middle" fill="#3e2723">등대</text>`;
  s += `<rect x="226" y="66" width="26" height="30" fill="#fff" stroke="#5d4037"/><path d="M252 74 L272 62 L272 92 L252 82 Z" fill="#78909c"/><text x="240" y="112" font-size="11" ${JUA} text-anchor="middle" fill="#3e2723">기계실</text>`;
  s += `<rect x="262" y="150" width="10" height="16" fill="#90a4ae"/><text x="248" y="146" font-size="10" ${JUA} text-anchor="middle" fill="#3e2723">쌍안경</text><rect x="216" y="176" width="16" height="10" fill="#8d6e63"/><text x="210" y="172" font-size="10" ${JUA} text-anchor="end" fill="#3e2723">선착장 계단</text>`;
  s += `<path d="M296 20 Q306 6 322 12 Q332 20 326 32 L316 32 Q316 22 306 26 L304 34 L294 34 Z" fill="#6d6d6d"/><text x="310" y="48" font-size="11" ${JUA} text-anchor="middle" fill="#263238">고래바위</text>`;
  s += `<g transform="translate(28,30)"><circle r="16" fill="#fff" stroke="#455a64"/><path d="M0 -14 L4 0 L0 14 L-4 0 Z" fill="#e53935"/><text y="-19" font-size="11" ${JUA} text-anchor="middle" fill="#c62828">북</text></g>`;
  s += `<text x="170" y="242" font-size="13" ${JUA} text-anchor="middle" fill="#0d47a1">안개섬 안내도</text>`;
  return SV('0 0 340 250', 330, s);
}
function rockSignSVG() {
  let s = `<rect width="340" height="230" fill="#fffdf6"/><text x="170" y="24" font-size="16" ${JUA} text-anchor="middle" fill="#4e342e">🪨 안개섬 바위 이야기</text>`;
  s += `<rect x="10" y="36" width="156" height="150" rx="10" fill="#e8eef3"/><path d="M14 176 L14 70 L50 60 L66 96 L66 176 Z" fill="#8d8478"/><path d="M98 176 L98 118 Q112 92 130 118 L130 176 Z M104 176 L104 140 Q113 124 124 140 L124 176 Z" fill="#8d8478" fill-rule="evenodd"/><path d="M14 162 Q40 150 66 162 Q92 174 120 160 Q146 150 162 162 L162 186 L14 186 Z" fill="#4f7fa6"/><path d="M60 120 q8 -10 16 0 q8 10 16 0" stroke="#fff" stroke-width="3" fill="none"/>`;
  s += `<text x="88" y="52" font-size="12" ${JUA} text-anchor="middle" fill="#bf360c">파도가 세게 치는 곳</text>`;
  s += `<rect x="174" y="36" width="156" height="150" rx="10" fill="#f3efe2"/><path d="M178 150 Q230 128 326 146 L326 186 L178 186 Z" fill="#e6cf95"/><path d="M178 168 Q250 160 326 170 L326 186 L178 186 Z" fill="#9a8a6a"/><path d="M178 140 Q250 136 326 140" stroke="#6fa8cf" stroke-width="5" fill="none"/>`;
  s += `<text x="252" y="52" font-size="12" ${JUA} text-anchor="middle" fill="#2e7d32">물결이 잔잔한 곳</text>`;
  s += `<text x="20" y="204" font-size="11.5" ${JUA} fill="#3e2723">파도는 오랫동안 바위를 <tspan fill="#bf360c">깎아요</tspan>. 깎아 낸 모래·자갈·고운 흙은</text><text x="20" y="221" font-size="11.5" ${JUA} fill="#3e2723">물결이 잔잔한 곳으로 옮겨져 <tspan fill="#2e7d32">쌓여요</tspan>.</text>`;
  return SV('0 0 340 230', 330, s);
}
function photoSVG(mode) {
  const L = mode !== 'R', R = mode !== 'L';
  let s = `<rect width="300" height="200" fill="#fdfaf2"/>`;
  const clipL = 'M0 0 L150 0 L144 30 L156 60 L146 92 L157 126 L145 160 L152 200 L0 200 Z', clipR = 'M150 0 L300 0 L300 200 L152 200 L145 160 L157 126 L146 92 L156 60 L144 30 Z';
  const art = `<rect x="10" y="10" width="280" height="180" fill="#9cc9e6"/><rect x="10" y="130" width="280" height="60" fill="#3f7fae"/><path d="M10 150 Q80 140 150 152 Q220 164 290 148 L290 190 L10 190 Z" fill="#7fae6a"/>`
    + `<path d="M132 150 L138 46 L162 46 L168 150 Z" fill="#fff" stroke="#9e9e9e"/><rect x="134" y="38" width="32" height="10" fill="#c62828"/><path d="M136 38 Q150 22 164 38 Z" fill="#c62828"/><rect x="141" y="72" width="18" height="6" fill="#c62828"/>`
    + `<g transform="translate(78,86)"><rect x="-17" y="26" width="34" height="48" rx="8" fill="#283593"/><circle cx="0" cy="12" r="15" fill="#f1c9a5"/><rect x="-16" y="-6" width="32" height="9" fill="#1a237e"/><rect x="-20" y="1" width="40" height="4" fill="#111"/><circle cx="-5" cy="12" r="1.8" fill="#333"/><circle cx="5" cy="12" r="1.8" fill="#333"/><path d="M-6 19 Q0 24 6 19" stroke="#8d3a2a" stroke-width="2" fill="none"/><text x="0" y="96" font-size="11" ${JUA} text-anchor="middle" fill="#fff">아빠</text></g>`
    + `<g transform="translate(214,104)"><rect x="-13" y="18" width="26" height="36" rx="7" fill="#ef6c00"/><circle cx="0" cy="6" r="12" fill="#f1c9a5"/><path d="M-12 2 Q0 -12 12 2 L12 -2 Q0 -16 -12 -2 Z" fill="#3e2723"/><circle cx="-13" cy="8" r="5" fill="#3e2723"/><circle cx="13" cy="8" r="5" fill="#3e2723"/><path d="M8 -9 l2 4 4 .5 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -.5 Z" fill="#ffd600" stroke="#f57f17" stroke-width=".8"/><circle cx="-4" cy="7" r="1.6" fill="#333"/><circle cx="4" cy="7" r="1.6" fill="#333"/><path d="M-4 12 Q0 15 4 12" stroke="#8d3a2a" stroke-width="1.6" fill="none"/><path d="M13 22 L22 8 M16 24 L26 12" stroke="#f1c9a5" stroke-width="3.5" stroke-linecap="round"/><text x="0" y="78" font-size="11" ${JUA} text-anchor="middle" fill="#fff">나(슬이)</text></g>`;
  s += `<defs><clipPath id="pc${mode}"><path d="${L && R ? 'M0 0 H300 V200 H0 Z' : L ? clipL : clipR}"/></clipPath></defs><g clip-path="url(#pc${mode})">${art}</g>`;
  if (L && R) s += `<path d="M150 0 L144 30 L156 60 L146 92 L157 126 L145 160 L152 200" stroke="#fff" stroke-width="2.2" fill="none" opacity=".9"/>`;
  else s += `<path d="${L ? 'M150 0 L144 30 L156 60 L146 92 L157 126 L145 160 L152 200' : 'M150 0 L144 30 L156 60 L146 92 L157 126 L145 160 L152 200'}" stroke="#d7ccc8" stroke-width="2" fill="none"/>`;
  s += `<text x="150" y="${L && R ? 22 : 22}" font-size="12" ${JUA} text-anchor="${L && !R ? 'start' : R && !L ? 'end' : 'middle'}" ${L && !R ? 'x="18"' : ''} fill="#fff"></text>`;
  return SV('0 0 300 200', 300, s, '#e0d6c2');
}
function scopeSVG(state) {
  const safe = state === 'safe';
  let s = `<rect width="320" height="190" fill="#11161c"/><defs><clipPath id="bino"><circle cx="105" cy="95" r="82"/><circle cx="215" cy="95" r="82"/></clipPath></defs><g clip-path="url(#bino)"><rect width="320" height="190" fill="${safe ? '#3a5677' : '#5b6672'}"/>`;
  s += `<rect y="112" width="320" height="78" fill="${safe ? '#22364f' : '#3c4650'}"/><path d="M196 112 Q204 70 228 66 Q258 64 268 92 Q276 108 270 112 L254 112 Q252 94 238 92 Q224 92 220 112 Z" fill="${safe ? '#1d2430' : '#4b545e'}" opacity="${safe ? 1 : .8}"/>`;
  s += safe ? `<g><path d="M60 118 L104 118 L98 128 L66 128 Z" fill="#1d2430"/><circle cx="74" cy="112" r="3" fill="#ff5252"/><circle cx="92" cy="112" r="3" fill="#69f0ae"/><circle cx="84" cy="100" r="3" fill="#fff"/></g><path d="M0 70 L320 40 L320 66 L0 86 Z" fill="#fff6c8" opacity=".25"/>`
    : `<g opacity=".85"><path d="M158 118 L196 118 L191 126 L163 126 Z" fill="#2b3139"/><circle cx="168" cy="112" r="3" fill="#ff5252"/><circle cx="186" cy="112" r="3" fill="#69f0ae"/><circle cx="177" cy="101" r="3" fill="#fff"/></g>`;
  for (let i = 0; i < 7; i++) s += `<ellipse cx="${(i * 53) % 320}" cy="${60 + (i * 31) % 70}" rx="${70 + i * 9}" ry="14" fill="#cfd8dc" opacity="${safe ? .08 : .3}"/>`;
  s += `</g><circle cx="105" cy="95" r="82" fill="none" stroke="#000" stroke-width="6"/><circle cx="215" cy="95" r="82" fill="none" stroke="#000" stroke-width="6"/>`;
  return SV('0 0 320 190', 310, s, '#11161c');
}
function pathSignSVG() {
  let s = `<rect width="320" height="200" fill="#fffdf6"/><text x="160" y="26" font-size="17" ${JUA} text-anchor="middle" fill="#0d47a1">🌊 신비의 바닷길</text>`;
  s += `<text x="160" y="52" font-size="12.5" ${JUA} text-anchor="middle" fill="#37474f">썰물 때만 바닷물이 빠져 길이 드러나요.</text>`;
  s += `<rect x="40" y="64" width="240" height="56" rx="10" fill="#e3f2fd"/><text x="160" y="86" font-size="13" ${JUA} text-anchor="middle" fill="#1565c0">오늘 밤 바닷길이 열리는 시각</text><text x="160" y="110" font-size="18" ${JUA} text-anchor="middle" fill="#c62828">밤 11시 ~ 새벽 1시</text>`;
  s += `<path d="M30 170 Q120 140 200 160 Q250 172 300 150" stroke="#c8a96b" stroke-width="8" stroke-dasharray="9 7" fill="none"/><circle cx="30" cy="170" r="8" fill="#8d6e63"/><text x="30" y="192" font-size="11" ${JUA} text-anchor="middle" fill="#3e2723">안개섬</text><circle cx="300" cy="150" r="8" fill="#8d6e63"/><text x="292" y="192" font-size="11" ${JUA} text-anchor="middle" fill="#3e2723">솔마을</text>`;
  return SV('0 0 320 200', 310, s);
}
function boardSVG(st) {
  const row = (y, name, ok, tip) => `<circle cx="28" cy="${y - 5}" r="7" fill="${ok ? '#43a047' : '#e53935'}"/><text x="44" y="${y}" font-size="13" ${JUA} fill="#263238">${name}</text><text x="306" y="${y}" font-size="12" ${JUA} text-anchor="end" fill="${ok ? '#2e7d32' : '#c62828'}">${tip}</text>`;
  let s = `<rect width="320" height="190" fill="#263238"/><rect x="8" y="8" width="304" height="174" rx="8" fill="#eceff1"/><text x="160" y="30" font-size="14" ${JUA} text-anchor="middle" fill="#0d47a1">⚙️ 안개섬 등대 자동 점검표</text>`;
  s += row(58, '발전기', true, '돌아가요');
  s += row(84, '무적 (안개 신호)', true, '안개 감지 · 울리는 중');
  s += row(110, '등명기 전구', st.bulb, st.bulb ? '새 전구' : '끊어짐 → 예비 전구로 갈기');
  s += row(136, '렌즈 돌리는 모터', st.wound, st.wound ? '돌아가요' : '멈춤 → 태엽을 감아 돌리기');
  s += row(162, '등질 (불빛 규칙)', st.pattern, st.pattern ? '맞춤' : '지워짐 → 조절판에서 맞추기');
  return SV('0 0 320 190', 310, s, '#263238');
}
/* ---------- 텍스처 ---------- */
function grassNight(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = 'rgb(58,74,60)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 3200; i++) { const v = rr(); g.fillStyle = v < .45 ? 'rgba(96,120,86,.5)' : v < .8 ? 'rgba(38,52,42,.55)' : 'rgba(120,128,96,.35)'; g.fillRect(rr() * w, rr() * h, 1 + rr() * 1.5, 3 + rr() * 6); } }, rep); }
function gravelTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = 'rgb(122,118,110)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const v = 90 + rr() * 90 | 0; g.fillStyle = `rgb(${v},${v - 4},${v - 10})`; g.beginPath(); g.ellipse(rr() * w, rr() * h, 2 + rr() * 4, 1.5 + rr() * 3, rr() * 3, 0, 7); g.fill(); } }, rep); }
function seaTex(c, rep, base = '#1d2f44') { return c.ctex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 340; i++) { const x = rr() * w, y = rr() * h, l = 10 + rr() * 30; g.strokeStyle = `rgba(${rr() < .5 ? '120,160,200' : '20,30,46'},${.25 + rr() * .3})`; g.lineWidth = 1.5 + rr() * 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 3 - rr() * 3, x + l, y); g.stroke(); } }, rep); }
function fogBlobTex(c) { return c.ctex(128, 128, (g, w, h) => { for (let i = 0; i < 14; i++) { const x = 30 + rr() * 68, y = 34 + rr() * 60, r = 18 + rr() * 26; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.34)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }); }
function plateTex(c, rep) { return c.ctex(128, 128, (g, w, h) => { g.fillStyle = '#3b3f44'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.save(); g.translate(x * 16 + 8 + (y % 2) * 8, y * 16 + 8); g.rotate((x + y) % 2 ? .78 : -.78); g.fillStyle = 'rgba(120,126,132,.55)'; g.fillRect(-5, -1.5, 10, 3); g.restore(); } }, rep); }
function grateTex(c, rep) { return c.ctex(128, 128, (g, w, h) => { g.fillStyle = '#2c2f33'; g.fillRect(0, 0, w, h); g.fillStyle = '#0c0e10'; for (let y = 0; y < 8; y++) for (let x = 0; x < 16; x++) g.fillRect(x * 8 + 2, y * 16 + 2, 4, 12); }, rep); }
function beamTex(c) { return c.ctex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,250,225,1)'); gr.addColorStop(.08, 'rgba(255,244,200,1)'); gr.addColorStop(.45, 'rgba(70,64,44,1)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }); }
/* 빛 기둥: 꼭짓점이 원점, +x 쪽으로 len 만큼 뻗어요 (CanvasTexture flipY → 캔버스 위쪽이 꼭짓점) */
function beamCone(c, len, rad, op = .5) { const { THREE } = c; const geo = new THREE.ConeGeometry(rad, len, 28, 1, true); geo.translate(0, -len / 2, 0); geo.rotateZ(Math.PI / 2); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: beamTex(c), transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false })); m.renderOrder = 5; return m; }
/* ---------- 모델 ---------- */
function towerModel(c, o = {}) {
  const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group();
  const H = o.H ?? 14, r0 = o.r0 ?? 2, r1 = o.r1 ?? 1.5, base = .5;
  const white = M(0xf1efe8, { r: .85, map: o.map || null }), red = M(0xb3302a, { r: .55 }), dark = M(0x23272c, { r: .5, m: .2 });
  g.add(at(cyl(r0 + .55, r0 + .7, base, M(0x8c877e, { r: .95 }), 10), 0, base / 2, 0));
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, H, 40, 1, true), white); body.position.y = base + H / 2; g.add(body);
  const top = base + H;
  g.add(at(cyl(r1 + .02, r1 + .08, .8, red, 40), 0, top - 1.4, 0));
  for (let i = 0; i < 5; i++) { const t = .18 + i * .15, y = base + H * t, rr2 = r0 + (r1 - r0) * t, ang = i * 1.9 + .6; const w = at(cyl(.14, .14, .5, dark, 8), Math.sin(ang) * (rr2 - .02), y, Math.cos(ang) * (rr2 - .02)); w.scale.set(1, 1, .3); w.lookAt(0, y, 0); w.rotateX(Math.PI / 2); g.add(w); }
  g.add(at(cyl(r1 + .78, r1 + .6, .22, dark, 36), 0, top + .11, 0));
  const rail = new THREE.Mesh(new THREE.TorusGeometry(r1 + .72, .035, 6, 48), dark); rail.rotation.x = Math.PI / 2; rail.position.y = top + 1.12; g.add(rail);
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; g.add(at(cyl(.025, .025, .9, dark, 5), Math.sin(a) * (r1 + .72), top + .67, Math.cos(a) * (r1 + .72))); }
  const lr = o.lr ?? r1 * .72;
  g.add(at(cyl(lr + .04, lr + .06, .55, red, 16), 0, top + .5, 0));
  const glassM = new THREE.MeshStandardMaterial({ color: 0x8fa3b6, roughness: .25, metalness: .1, emissive: 0xfff0c0, emissiveIntensity: 0, transparent: true, opacity: .62 });
  const glass = at(cyl(lr, lr, 1.35, glassM, 16), 0, top + 1.45, 0); g.add(glass);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.add(at(cyl(.025, .025, 1.35, dark, 4), Math.sin(a) * (lr + .01), top + 1.45, Math.cos(a) * (lr + .01))); }
  const dome = new THREE.Mesh(new THREE.SphereGeometry(lr + .12, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), red); dome.position.y = top + 2.12; dome.scale.y = .8; g.add(dome);
  g.add(at(sph(.13, dark, 10), 0, top + 2.12 + (lr + .12) * .8 + .08, 0)); g.add(at(cyl(.015, .015, .7, dark, 4), 0, top + 2.12 + (lr + .12) * .8 + .45, 0));
  return { g, glassM, top, lampY: top + 1.45 };
}
function boatModel(c) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group();
  const sh = new THREE.Shape(); sh.moveTo(-2.2, .5); sh.lineTo(2.0, .5); sh.quadraticCurveTo(2.8, .5, 3.0, 1.1); sh.lineTo(-2.4, 1.1); sh.lineTo(-2.4, .6); sh.closePath();
  const hullGeo = new THREE.ExtrudeGeometry(sh, { depth: 1.8, bevelEnabled: false }); hullGeo.translate(0, -.5, -.9);
  g.add(new THREE.Mesh(hullGeo, M(0xe8e4dc, { r: .7 })));
  g.add(at(box(5.2, .25, 1.82, M(0x1565c0, { r: .6 })), .2, .02, 0));
  g.add(at(box(1.4, 1.0, 1.3, M(0xf5f5f5, { r: .7 })), -.8, 1.1, 0)); g.add(at(box(1.5, .1, 1.4, M(0x1565c0, { r: .6 })), -.8, 1.65, 0));
  g.add(at(cyl(.04, .05, 2.4, M(0x37474f), 6), -.4, 2.6, 0));
  const lamp = (col, x, y, z) => { const s = sprite(c, glowTex(c, col), 1.6, .95); s.material.fog = false; s.position.set(x, y, z); g.add(s); return s; };
  const lights = [lamp('255,80,80', -.8, 1.5, -.75), lamp('90,255,150', -.8, 1.5, .75), lamp('255,250,230', -.4, 3.8, 0)];
  return { g, lights };
}
function whaleRock(c, m) {
  const { THREE } = c; const g = new THREE.Group();
  const parts = [[-3.2, 1.6, 0, 2.6, 3], [3.4, 1.4, 0, 2.3, 5], [0, 4.3, 0, 3.2, 7], [-1.6, 3.6, .3, 2.4, 11], [2.0, 3.5, -.2, 2.3, 13], [4.6, 2.8, .1, 1.4, 17]];
  for (const [x, y, z, s, sd] of parts) { const b = boulder(c, s, m, sd); b.position.set(x, y, z); b.scale.z = .8; g.add(b); }
  return g;
}
function fogPuffs(c, n, area, o = {}) {
  const { THREE } = c; const tex = fogBlobTex(c); const arr = [];
  for (let i = 0; i < n; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: o.col ?? 0xc8d2dc, transparent: true, opacity: (o.op ?? .22) * (.6 + rr() * .4), depthWrite: false, fog: o.fog ?? true })); const s = (o.s ?? 7) * (.7 + rr() * .6); sp.scale.set(s, s * .5, 1); sp.position.set(area[0] + rr() * (area[1] - area[0]), (o.y0 ?? .4) + rr() * (o.y1 ?? 3), area[2] + rr() * (area[3] - area[2])); sp.userData = { v: (.15 + rr() * .25) * (rr() < .5 ? -1 : 1), base: sp.material.opacity, ph: rr() * 6 }; arr.push(sp); }
  return arr;
}
function driftPuffs(arr, dt, tt, area) { for (const p of arr) { p.position.x += p.userData.v * dt; if (p.position.x > area[1]) p.position.x = area[0]; if (p.position.x < area[0]) p.position.x = area[1]; p.material.opacity = p.userData.base * (.75 + .25 * Math.sin(tt * .4 + p.userData.ph)); } }
function fogOn(r, a, col, near, far) { const root = r.P && r.P.parent; if (!root || !root.isScene) return null; if (!r.fogO) r.fogO = new a.THREE.Fog(col, near, far); if (root.fog !== r.fogO) root.fog = r.fogO; return r.fogO; }
function hornSound(a, v = 1) { if (!a.beep) return; try { a.beep(98, 2.4, 'sawtooth', .022 * v); a.beep(147, 2.1, 'sine', .07 * v); } catch (e) { } }
/* ===================== 방 1: 등대지기 관사 ===================== */
const CB = { hw: 5.0, hd: 3.5, H: 3.0 };
const T = s => s === 'torch' ? null : s;
const NOTE1 = NOTE('아빠! 열쇠함 비밀번호를 또 잊어버렸죠? 😝<br>거실 벽 <b>그림그래프</b>를 보세요. 6월부터 9월까지 우리 등대가 길을 밝혀 준 배를 <b>모두 더한 수</b>예요.<br>큰 배 그림 하나는 <b>10척</b>, 작은 배 그림 하나는 <b>1척</b>! 이제 안 잊어버리겠죠?');
const NOTE2 = NOTE('아빠! 탑 <b>예비 열쇠</b>는 책장 뒤 비밀 칸에 넣어 뒀어요.<br>비밀 칸은 커다란 책 다섯 권을 <b>국어사전에 나오는 차례대로</b> 눌러야 열려요.<br>첫 글자의 자음자 → 모음자 → 받침 차례로 견주고, 첫 글자가 같으면 <b>둘째 글자</b>를 견줘요!');
const BOOKS = [['dbl', '등불', '📘', '#1e5aa8'], ['bd', '바다', '📗', '#2e7d32'], ['gm', '갈매기', '📕', '#c62828'], ['dd', '등대', '📙', '#ef6c00'], ['dal', '달빛', '📒', '#f9a825']];
function drawPhoto(g, w, h, mode) {
  g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); const P = (x, y) => [x * w / 300, y * h / 200];
  g.save(); g.beginPath(); const tear = [[150, 0], [144, 30], [156, 60], [146, 92], [157, 126], [145, 160], [152, 200]];
  if (mode === 'L') { g.moveTo(0, 0); tear.forEach(([x, y]) => g.lineTo(...P(x, y))); g.lineTo(0, h); } else { g.moveTo(w, 0); tear.forEach(([x, y]) => g.lineTo(...P(x, y))); g.lineTo(w, h); } g.closePath(); g.clip();
  g.fillStyle = '#9cc9e6'; g.fillRect(...P(10, 10), 280 * w / 300, 180 * h / 200); g.fillStyle = '#3f7fae'; g.fillRect(...P(10, 130), 280 * w / 300, 60 * h / 200);
  g.fillStyle = '#7fae6a'; g.beginPath(); g.moveTo(...P(10, 150)); g.quadraticCurveTo(...P(80, 140), ...P(150, 152)); g.quadraticCurveTo(...P(220, 164), ...P(290, 148)); g.lineTo(...P(290, 190)); g.lineTo(...P(10, 190)); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(...P(132, 150)); g.lineTo(...P(138, 46)); g.lineTo(...P(162, 46)); g.lineTo(...P(168, 150)); g.fill(); g.fillStyle = '#c62828'; g.fillRect(...P(134, 36), 32 * w / 300, 12 * h / 200); g.fillRect(...P(141, 72), 18 * w / 300, 6 * h / 200);
  g.fillStyle = '#283593'; g.fillRect(...P(61, 112), 34 * w / 300, 48 * h / 200); g.fillStyle = '#f1c9a5'; g.beginPath(); g.arc(...P(78, 98), 15 * w / 300, 0, 7); g.fill(); g.fillStyle = '#1a237e'; g.fillRect(...P(62, 80), 32 * w / 300, 9 * h / 200); g.fillStyle = '#111'; g.fillRect(...P(58, 87), 40 * w / 300, 4 * h / 200);
  g.fillStyle = '#ef6c00'; g.fillRect(...P(201, 122), 26 * w / 300, 36 * h / 200); g.fillStyle = '#f1c9a5'; g.beginPath(); g.arc(...P(214, 110), 12 * w / 300, 0, 7); g.fill(); g.fillStyle = '#3e2723'; g.beginPath(); g.arc(...P(214, 104), 12 * w / 300, Math.PI, 0); g.fill(); g.beginPath(); g.arc(...P(201, 112), 5 * w / 300, 0, 7); g.arc(...P(227, 112), 5 * w / 300, 0, 7); g.fill(); g.fillStyle = '#ffd600'; g.beginPath(); g.arc(...P(223, 96), 4.5 * w / 300, 0, 7); g.fill();
  g.restore(); g.strokeStyle = '#cfc4ad'; g.lineWidth = 3; g.beginPath(); tear.forEach(([x, y], i) => i ? g.lineTo(...P(x, y)) : g.moveTo(...P(x, y))); g.stroke();
}
function drawPicto(g, w, h) {
  g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8d6e63'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  TXT(g, '등대가 길을 밝혀 준 배', w / 2, 44, 30, '#1a237e');
  PICTO.forEach(([m, b, k], i) => { const y = 80 + i * 58; g.fillStyle = i % 2 ? '#eef5fb' : '#fff'; g.fillRect(20, y, w - 40, 54); TXT(g, m, 56, y + 28, 24, '#263238');
    let x = 100; for (let j = 0; j < b; j++) { g.fillStyle = '#6d4c41'; g.fillRect(x, y + 34, 34, 10); g.fillStyle = '#e53935'; g.beginPath(); g.moveTo(x + 18, y + 8); g.lineTo(x + 18, y + 32); g.lineTo(x + 32, y + 32); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x + 15, y + 10); g.lineTo(x + 15, y + 32); g.lineTo(x + 3, y + 32); g.fill(); x += 42; }
    x += 6; for (let j = 0; j < k; j++) { g.fillStyle = '#6d4c41'; g.fillRect(x, y + 38, 16, 6); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x + 8, y + 24); g.lineTo(x + 8, y + 37); g.lineTo(x + 2, y + 37); g.fill(); x += 22; } });
  TXT(g, '큰 배 = 10척   작은 배 = 1척', w / 2, h - 30, 22, '#37474f');
}
function drawIslandMap(g, w, h) {
  g.fillStyle = '#d8e8f0'; g.fillRect(0, 0, w, h); g.fillStyle = '#a9c78f'; g.strokeStyle = '#6d8b55'; g.lineWidth = 5; g.beginPath(); g.ellipse(w * .5, h * .5, w * .38, h * .3, -.08, 0, 7); g.fill(); g.stroke();
  TXT(g, '안개섬 안내도', w / 2, 34, 30, '#0d47a1'); g.fillStyle = '#fff'; g.fillRect(w * .18, h * .44, 40, 50); TXT(g, '관사', w * .18 + 20, h * .44 + 70, 20, '#3e2723');
  g.fillStyle = '#c62828'; g.beginPath(); g.arc(w * .5, h * .33, 14, 0, 7); g.fill(); TXT(g, '등대', w * .5, h * .33 + 34, 20, '#3e2723'); g.fillStyle = '#90a4ae'; g.fillRect(w * .68, h * .3, 34, 30); TXT(g, '기계실', w * .7, h * .3 + 50, 20, '#3e2723');
  g.strokeStyle = '#a1887f'; g.setLineDash([10, 8]); g.lineWidth = 7; g.beginPath(); g.moveTo(w * .74, h * .72); g.quadraticCurveTo(w * .86, h * .86, w * .96, h * .94); g.stroke(); g.setLineDash([]); TXT(g, '바닷길', w * .86, h * .95, 18, '#5d4037');
  g.fillStyle = '#757575'; g.beginPath(); g.ellipse(w * .9, h * .14, 30, 16, 0, 0, 7); g.fill(); TXT(g, '고래바위', w * .9, h * .14 + 32, 18, '#263238');
}
function cottageWindowView(c, W) {
  const { THREE, M, box, at } = c;
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), M(0xffffff, { r: 1, map: grassNight(c, [16, 10]) })); gr.rotation.x = -Math.PI / 2; gr.position.set(4, -.02, -24); W.add(gr);
  const wallM = M(0x6f6a62, { r: 1 }); for (let i = 0; i < 9; i++) { const b = boulder(c, .5 + rr() * .3, wallM, i + 3); b.position.set(-6 + i * 1.4, .3, -8.5 - rr() * .4); W.add(b); }
  const t = towerModel(c, { H: 14 }); t.g.position.set(7.5, 0, -22); W.add(t.g);
  const eyes = [-.45, .45].map(k => { const s = sprite(c, glowTex(c, '255,60,40'), 1.4, .55); s.material.fog = false; s.position.set(14 + k, 4.4, -18.5); W.add(s); return s; });
  const puffs = fogPuffs(c, 16, [-10, 18, -30, -6], { op: .2, s: 8 }); puffs.forEach(p => W.add(p));
  return { eyes, puffs, towerGlass: t.glassM };
}
const room1 = {
  id: 'cottage', name: '등대지기 관사',
  bounds: { type: 'rect', hw: CB.hw, hd: CB.hd },
  start: { x: -3.0, z: 2.2, yaw: -1.0 },
  backStart: { x: 3.85, z: .95, yaw: Math.PI / 2 },
  bg: 0x0d1118, exposure: 1.35, models: [], decoys: ['rocker'],
  sparkY: { radio: 1.5, logbook: 1.5, picto: 2.35, torch: 1.9, keybox: 2.15, door1: 2.5, books: 2.4, map1: 2.2, photo1: 2.2, bed: 1.2 },
  intro: '으음… 여기가 어디지? 아, 등대지기 관사 전시관! 소파에서 깜빡 잠들었나 봐요. 깜깜하고, 창밖은 온통 안개… 멀리서 “부우우웅—” 괴물 울음 같은 소리가 들려요. 책상 위 무전기가 지지직거려요.',
  hints: [
    '깜깜하니 문 옆 걸이의 <b>손전등</b>부터 챙겨요. 무전기와 등대 일지도 살펴봐요. 곳곳에 <b>꼬마 등대지기 쪽지</b>가 숨어 있어요.',
    '<b>슬이 침대 밑</b>을 손전등으로 비추면 열쇠함 쪽지가 보여요. 그림그래프에서 6월~9월 배를 모두 더해요(큰 배 10척, 작은 배 1척). 책장 비밀 칸: 책 다섯 권을 <b>국어사전에 나오는 차례</b>대로 눌러요. 첫 글자가 같으면 둘째 글자를 견줘요.',
    '열쇠함: 24 + 31 + 42 + 16 = <b>113</b>. 책장: <b>갈매기 → 달빛 → 등대 → 등불 → 바다</b>. 액자 속 찢어진 가족사진도 챙기고, 손전등을 가진 채 관사 문으로 나가요.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 2401;
    const P = scene; const W = new THREE.Group(); P.add(W); const { hw: HW, hd: HD, H } = CB;
    const hemi = new THREE.HemisphereLight(0x5a6c92, 0x1c1612, .62); P.add(hemi); const amb = new THREE.AmbientLight(0x2c3858, .3); P.add(amb);
    const moon = new THREE.DirectionalLight(0x8fa8d8, .45); moon.position.set(2, 6, -10); P.add(moon); P.add(moon.target);
    const stoveL = new THREE.PointLight(0xff7a2a, 3.4, 5.5, 1.4); stoveL.position.set(3.2, .55, 2.5); P.add(stoveL);
    const exitL = new THREE.PointLight(0x40ff80, 1.1, 3.4, 1.5); exitL.position.set(4.55, 2.45, .95); P.add(exitL);
    const radL = new THREE.PointLight(0xffb84d, 1.0, 2.4, 1.5); radL.position.set(-.35, 1.15, -2.8); P.add(radL);
    /* 바닥·벽·천장 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { r: .7, map: plankTex(c, [3, 2.2], [132, 94, 62], { n: 9 }) })); fl.rotation.x = -Math.PI / 2; W.add(fl);
    const plM = M(0xffffff, { r: .95, map: noiseTex(c, [2.5, 1], [222, 216, 202], 10, 2400, 3) });
    const wnM = M(0xffffff, { r: .8, map: plankTex(c, [2.5, 1], [64, 112, 128], { n: 12, vert: true, noJoint: true }) });
    const wallSeg = (x0, x1, y0, y1, z, ry, mat) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), mat); if (ry === 0) p.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); else if (ry === Math.PI) p.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); else p.position.set(z, (y0 + y1) / 2, (x0 + x1) / 2); p.rotation.y = ry; W.add(p); return p; };
    const wall2 = (x0, x1, y0, y1, z, ry) => { if (y0 < 1.0) wallSeg(x0, x1, y0, Math.min(1.0, y1), z, ry, wnM); if (y1 > 1.0) wallSeg(x0, x1, Math.max(1.0, y0), y1, z, ry, plM); };
    const WINS = [-2.6, 0, 2.6], WW = 1.1, SILL = 1.0, WT = 2.3;
    wall2(-HW, HW, 0, SILL, -HD, 0); wall2(-HW, HW, WT, H, -HD, 0); const piers = [[-HW, -3.15], [-2.05, -.55], [.55, 2.05], [3.15, HW]]; for (const [a2, b2] of piers) wall2(a2, b2, SILL, WT, -HD, 0);
    wall2(-HW, HW, 0, H, HD, Math.PI);
    wall2(-HD, HD, 0, H, -HW, Math.PI / 2);
    wall2(-HD, .42, 0, H, HW, -Math.PI / 2); wall2(1.38, HD, 0, H, HW, -Math.PI / 2); wall2(.42, 1.38, 2.12, H, HW, -Math.PI / 2);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0x6b5a48, { r: .9, map: plankTex(c, [4, 2], [110, 86, 64], { n: 8 }) })); ceil.rotation.x = Math.PI / 2; ceil.position.y = H; W.add(ceil);
    const beamM = M(0x3e2c1f, { r: .8 }); for (let i = 0; i < 7; i++) W.add(at(box(.18, .2, HD * 2, beamM), -4.2 + i * 1.4, H - .1, 0));
    const trimM = M(0x2f5563, { r: .6 }); W.add(at(box(HW * 2, .05, .04, trimM), 0, 1.0, -HD + .02)); W.add(at(box(HW * 2, .05, .04, trimM), 0, 1.0, HD - .02)); W.add(at(box(.04, .05, HD * 2, trimM), -HW + .02, 1.0, 0)); W.add(at(box(.04, .05, HD * 2, trimM), HW - .02, 1.0, 0));
    /* 창문 3개 + 바깥 안개 */
    const frM = M(0xe8e4da, { r: .6 }); const glM = new THREE.MeshStandardMaterial({ color: 0x9fb6d0, roughness: .1, metalness: .1, transparent: true, opacity: .16, depthWrite: false });
    for (const x of WINS) { W.add(at(box(WW + .14, .08, .2, frM), x, SILL - .02, -HD + .02)); W.add(at(box(WW + .14, .08, .08, frM), x, WT + .02, -HD)); for (const k of [-1, 1]) W.add(at(box(.08, WT - SILL + .1, .1, frM), x + k * (WW / 2 + .03), (SILL + WT) / 2, -HD)); W.add(at(box(.04, WT - SILL, .05, frM), x, (SILL + WT) / 2, -HD)); W.add(at(box(WW, .04, .05, frM), x, (SILL + WT) / 2 + .1, -HD)); W.add(at(new THREE.Mesh(new THREE.PlaneGeometry(WW, WT - SILL), glM), x, (SILL + WT) / 2, -HD - .03)); }
    const outV = cottageWindowView(c, W);
    /* 문 (동쪽 벽) */
    const doorG = new THREE.Group(); doorG.position.set(HW, 0, .9); W.add(doorG);
    doorG.add(at(box(.08, 2.12, 1.0, M(0x7a4b2a, { r: .7, map: plankTex(c, [1, 1], [122, 76, 44], { n: 5, vert: true }) })), -.02, 1.06, 0));
    for (const [y, z] of [[1.6, -.2], [1.6, .2], [1.85, -.2], [1.85, .2]]) doorG.add(at(box(.02, .2, .3, glM), -.07, y, z));
    doorG.add(at(sph(.04, M(0xc9a227, { r: .3, m: .6 }), 10), -.1, 1.0, -.36)); doorG.add(at(box(.06, .1, 1.14, M(0x4a2f1c)), -.02, 2.14, 0));
    const exitS = new THREE.Mesh(new THREE.BoxGeometry(.06, .22, .56), new THREE.MeshBasicMaterial({ map: ctex(256, 96, (g, w, h) => { g.fillStyle = '#00a651'; g.fillRect(0, 0, w, h); TXT(g, '🏃 비상구', w / 2, h / 2 + 2, 44, '#fff'); }) })); exitS.position.set(-.05, 2.42, 0); exitS.rotation.y = -Math.PI / 2; doorG.add(exitS);
    hit(c, doorG, .2, 2.1, 1.0, -.05, 1.05, 0);
    /* 옷걸이·손전등 */
    const hookM = M(0x3e2723, { r: .6 }); W.add(at(box(.05, .08, 1.3, hookM), HW - .04, 1.82, -.55));
    const coat = new THREE.Group(); coat.position.set(HW - .2, 0, -.95); W.add(coat); coat.add(at(cyl(.2, .3, 1.0, M(0xf2c12e, { r: .7 }), 10), 0, 1.25, 0)); coat.add(at(sph(.17, M(0xf2c12e, { r: .7 }), 10), 0, 1.78, 0)); coat.scale.z = .6;
    const torchG = new THREE.Group(); torchG.position.set(HW - .07, 0, -.42); W.add(torchG);
    const torchM = new THREE.Group(); torchG.add(torchM); torchM.add(at(cyl(.045, .045, .26, M(0x37474f, { r: .4, m: .3 }), 10), -.03, 1.52, 0)); torchM.add(at(cyl(.065, .045, .08, M(0x37474f, { r: .4, m: .3 }), 10), -.03, 1.42, 0)); torchM.add(at(cyl(.06, .06, .01, M(0xfff3c4, { e: 0xfff3c4, ei: .25 }), 10), -.03, 1.38, 0)); torchM.add(at(box(.01, .2, .01, M(0x222)), -.03, 1.72, 0));
    hit(c, torchG, .2, .6, .4, -.05, 1.5, 0);
    /* 열쇠함 */
    const kbG = new THREE.Group(); kbG.position.set(HW - .07, 0, 2.05); W.add(kbG); const kbM = M(0x6d4c41, { r: .6 });
    kbG.add(at(box(.12, .72, .58, kbM), 0, 1.5, 0)); kbG.add(at(box(.02, .5, .38, glM), -.07, 1.56, -.04));
    for (let i = 0; i < 3; i++) kbG.add(at(box(.02, .1, .04, M(0xc9a227, { r: .3, m: .6 })), -.05, 1.62 - i * .12, -.12 + i * .1));
    const kp = new THREE.Mesh(new THREE.PlaneGeometry(.12, .16), new THREE.MeshBasicMaterial({ map: ctex(96, 128, (g, w, h) => { g.fillStyle = '#263238'; g.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { g.fillStyle = '#b0bec5'; g.fillRect(10 + (i % 3) * 28, 14 + Math.floor(i / 3) * 28, 20, 20); } }) })); kp.position.set(-.075, 1.5, .2); kp.rotation.y = -Math.PI / 2; kbG.add(kp);
    /* 책상·무전기 */
    const deskM = M(0x5d4030, { r: .7 }); W.add(at(box(1.5, .06, .7, deskM), 0, .76, -3.05)); for (const [x, z] of [[-.7, -2.75], [.7, -2.75], [-.7, -3.35], [.7, -3.35]]) W.add(at(box(.06, .76, .06, deskM), x, .38, z)); W.add(at(box(.5, .16, .62, deskM), .45, .62, -3.05));
    const chair = new THREE.Group(); chair.position.set(.1, 0, -2.35); W.add(chair); chair.add(at(box(.45, .05, .42, deskM), 0, .46, 0)); chair.add(at(box(.45, .5, .05, deskM), 0, .72, .2)); for (const [x, z] of [[-.2, -.18], [.2, -.18], [-.2, .18], [.2, .18]]) chair.add(at(box(.04, .46, .04, deskM), x, .23, z));
    const radioG = new THREE.Group(); radioG.position.set(-.35, 0, -3.05); W.add(radioG);
    radioG.add(at(box(.5, .32, .3, M(0x4e3b2c, { r: .5 })), 0, .95, 0));
    const radScr = M(0xffc46b, { e: 0xffa726, ei: .9 }); radioG.add(at(box(.3, .1, .01, radScr), 0, 1.01, .155)); for (const k of [-1, 1]) radioG.add(at(cyl(.035, .035, .03, M(0xd7ccc8, { r: .4 }), 10), k * .15, .88, .16).rotateX(Math.PI / 2));
    radioG.add(rod(c, [.18, 1.1, 0], [.3, 1.55, -.05], .008, M(0x9e9e9e, { m: .6, r: .3 })));
    const mic = at(box(.08, .14, .06, M(0x212121)), .4, .83, .05); mic.rotation.z = .5; radioG.add(mic);
    /* 등대 일지 전시대 */
    const lbG = new THREE.Group(); lbG.position.set(-2.6, 0, -2.95); W.add(lbG);
    lbG.add(at(box(.7, .9, .5, M(0x4a3426, { r: .7 })), 0, .45, 0)); lbG.add(at(box(.6, .04, .4, M(0xf3e7c9, { r: .8, map: ctex(256, 160, (g, w, h) => { g.fillStyle = '#f3e7c9'; g.fillRect(0, 0, w, h); g.fillStyle = '#5d4037'; for (let i = 0; i < 9; i++) { g.fillRect(16, 18 + i * 15, 90 + rr() * 20, 3); g.fillRect(140, 18 + i * 15, 80 + rr() * 30, 3); } g.fillRect(126, 0, 3, h); }) })), 0, .93, 0));
    lbG.add(at(box(.72, .3, .52, new THREE.MeshStandardMaterial({ color: 0xcfe3ff, transparent: true, opacity: .14, roughness: .1, depthWrite: false })), 0, 1.1, 0));
    /* 그림그래프 판 */
    const pgG = new THREE.Group(); pgG.position.set(4.1, 0, -HD + .03); W.add(pgG);
    pgG.add(at(box(1.34, 1.04, .04, M(0x5d4037)), 0, 1.65, 0)); pgG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.24, .94), M(0xffffff, { r: .9, map: ctex(512, 390, drawPicto) })), 0, 1.65, .025));
    /* 책장 */
    const bkG = new THREE.Group(); bkG.position.set(1.2, 0, HD - .22); W.add(bkG); const bkM = M(0x6b4a33, { r: .75 });
    bkG.add(at(box(1.9, 2.1, .04, bkM), 0, 1.05, .17)); for (const k of [-1, 1]) bkG.add(at(box(.05, 2.1, .4, bkM), k * .93, 1.05, 0)); for (let i = 0; i < 5; i++) bkG.add(at(box(1.86, .04, .38, bkM), 0, .06 + i * .5, 0));
    const bookCols = [0x8d2f2f, 0x2f5d8d, 0x4f7a3a, 0x8d6e2f, 0x5b3f7a, 0x37474f, 0xa1887f];
    for (let sh = 0; sh < 4; sh++) { if (sh === 2) continue; let x = -.86; while (x < .8) { const bw = .04 + rr() * .05, bh = .3 + rr() * .12; bkG.add(at(box(bw, bh, .26, M(bookCols[(rr() * 7) | 0], { r: .8 })), x + bw / 2, .08 + sh * .5 + bh / 2, -.02)); x += bw + .005; } }
    const bigBooks = []; BOOKS.forEach(([k, n, , cc], i) => { const sp = ctex(64, 256, (g, w, h) => { g.fillStyle = cc; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(4, 12, w - 8, 3); g.fillRect(4, h - 15, w - 8, 3); [...n].forEach((ch, j) => TXT(g, ch, w / 2, 58 + j * 52, 40, '#fff')); }); const bm = [M(cc, { r: .8 }), M(cc, { r: .8 }), M(cc, { r: .8 }), M(cc, { r: .8 }), M(cc, { r: .8 }), M(0xffffff, { r: .8, map: sp })]; const b = new THREE.Mesh(new THREE.BoxGeometry(.11, .42, .3), bm); b.position.set(-.55 + i * .26, 1.08 + .21, -.03); bkG.add(b); bigBooks.push(b); });
    /* 난로·흔들의자·조타륜 */
    const stG = new THREE.Group(); stG.position.set(3.2, 0, 3.0); W.add(stG); const ironM = M(0x2b2b2b, { r: .55, m: .4 });
    stG.add(at(box(.7, .62, .6, ironM), 0, .5, 0)); for (const [x, z] of [[-.3, -.25], [.3, -.25], [-.3, .25], [.3, .25]]) stG.add(at(box(.06, .2, .06, ironM), x, .1, z));
    const emberM = M(0xff6a1a, { e: 0xff5a10, ei: 1.4 }); stG.add(at(box(.3, .16, .01, emberM), 0, .5, -.305)); stG.add(at(cyl(.08, .08, 2.2, ironM, 10), .15, 1.9, .1)); stG.add(at(cyl(.14, .17, .18, M(0x8d6e63, { r: .4, m: .3 }), 14), -.12, .9, -.05));
    const rkG = new THREE.Group(); rkG.position.set(2.7, 0, 1.5); rkG.rotation.y = Math.PI * .8; W.add(rkG); const rkM = M(0x7b5034, { r: .7 });
    const rkIn = new THREE.Group(); rkG.add(rkIn); rkIn.add(at(box(.5, .05, .45, rkM), 0, .45, 0)); rkIn.add(at(box(.5, .6, .05, rkM), 0, .78, .24)); for (const k of [-1, 1]) { const rk = new THREE.Mesh(new THREE.TorusGeometry(.9, .025, 6, 20, .9), rkM); rk.rotation.set(0, Math.PI / 2, Math.PI * 1.5 - .45); rk.position.set(k * .22, .92, -.02); rkIn.add(rk); rkIn.add(at(box(.04, .42, .04, rkM), k * .22, .24, -.18)); rkIn.add(at(box(.04, .42, .04, rkM), k * .22, .24, .18)); }
    const whl = new THREE.Group(); whl.position.set(-1.0, 1.75, HD - .06); W.add(whl); whl.add(new THREE.Mesh(new THREE.TorusGeometry(.36, .03, 8, 28), rkM)); for (let i = 0; i < 8; i++) { const a2 = i / 8 * Math.PI * 2; whl.add(rod(c, [0, 0, 0], [Math.cos(a2) * .48, Math.sin(a2) * .48, 0], .018, rkM)); }
    /* 안내도 포스터 */
    const mpG = new THREE.Group(); mpG.position.set(-2.6, 0, HD - .03); W.add(mpG); mpG.add(at(box(1.1, .8, .03, M(0x37474f)), 0, 1.6, 0)); const mpP = new THREE.Mesh(new THREE.PlaneGeometry(1.02, .72), M(0xffffff, { r: .9, map: ctex(512, 360, drawIslandMap) })); mpP.position.set(0, 1.6, -.02); mpP.rotation.y = Math.PI; mpG.add(mpP);
    /* 소파 */
    const sfG = new THREE.Group(); sfG.position.set(-4.45, 0, 2.3); W.add(sfG); const sfM = M(0x6d3b3b, { r: .9 });
    sfG.add(at(box(.8, .42, 1.9, sfM), 0, .21, 0)); sfG.add(at(box(.22, .5, 1.9, sfM), -.3, .65, 0)); for (const k of [-1, 1]) sfG.add(at(box(.8, .3, .18, sfM), 0, .55, k * .92)); sfG.add(at(box(.6, .05, .9, M(0x9fa8da, { r: .95 })), .05, .45, .35));
    /* 가족사진 액자 (찢어진 왼쪽 반쪽) */
    const phG = new THREE.Group(); phG.position.set(-HW + .03, 0, .6); W.add(phG); phG.add(at(box(.04, .5, .66, M(0x5d4037)), 0, 1.65, 0));
    const phTex = ctex(300, 200, (g, w, h) => drawPhoto(g, w, h, 'L')); const phP = new THREE.Mesh(new THREE.PlaneGeometry(.58, .4), M(0xffffff, { r: .8, map: phTex })); phP.position.set(.025, 1.65, 0); phP.rotation.y = Math.PI / 2; phG.add(phP);
    const phBlank = new THREE.Mesh(new THREE.PlaneGeometry(.58, .4), M(0xe7dcc6, { r: .9 })); phBlank.position.set(.022, 1.65, 0); phBlank.rotation.y = Math.PI / 2; phBlank.visible = false; phG.add(phBlank);
    /* 슬이 침대 */
    const bdG = new THREE.Group(); bdG.position.set(-4.5, 0, -1.7); W.add(bdG); const bfM = M(0xd9c7a8, { r: .7 });
    bdG.add(at(box(.95, .3, 2.0, bfM), 0, .3, 0)); for (const [x, z] of [[-.42, -.95], [.42, -.95], [-.42, .95], [.42, .95]]) bdG.add(at(box(.07, .22, .07, bfM), x, .1, z));
    const quilt = M(0xffffff, { r: .95, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#23336e'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd54f'; for (let i = 0; i < 26; i++) { const x = rr() * w, y = rr() * h, s = 6 + rr() * 9; g.beginPath(); for (let k = 0; k < 10; k++) { const a2 = k / 10 * Math.PI * 2 - Math.PI / 2, rad = k % 2 ? s * .45 : s; g.lineTo(x + Math.cos(a2) * rad, y + Math.sin(a2) * rad); } g.fill(); } }) });
    bdG.add(at(box(.98, .12, 1.5, quilt), 0, .5, .2)); bdG.add(at(box(.6, .12, .35, M(0xf5f5f5, { r: .95 })), 0, .52, -.75)); bdG.add(at(box(.95, .75, .06, bfM), 0, .58, -1.0));
    const star = new THREE.Mesh(new THREE.CircleGeometry(.14, 5), M(0xffd54f, { r: .6, e: 0x6b5200, ei: .4 })); star.position.set(0, .78, -.965); bdG.add(star);
    bdG.add(at(box(.22, .04, .7, bfM), -.36, 1.6, .1)); bdG.add(at(box(.08, .1, .24, M(0x1565c0)), -.36, 1.67, -.05)); bdG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.3, .24), M(0xffffff, { r: .9, map: ctex(128, 100, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e53935'; g.lineWidth = 4; g.strokeRect(48, 18, 22, 70); g.fillStyle = '#ffd54f'; g.beginPath(); g.moveTo(70, 26); g.lineTo(120, 10); g.lineTo(120, 44); g.fill(); TXT(g, '우리 등대', 64, 92, 14, '#5d4037'); }) })), -.465, 1.95, .3).rotateY(Math.PI / 2));
    const nameT = new THREE.Mesh(new THREE.PlaneGeometry(.36, .1), new THREE.MeshBasicMaterial({ map: ctex(256, 72, (g, w, h) => { g.fillStyle = '#fff3c4'; g.fillRect(0, 0, w, h); TXT(g, '☆슬이 자리☆', w / 2, h / 2 + 2, 34, '#8d6e00'); }) })); nameT.position.set(0, .86, -.96); bdG.add(nameT);
    /* 깔개·천장 등 */
    const rug = new THREE.Mesh(new THREE.CircleGeometry(1.3, 40), M(0xffffff, { r: 1, map: ctex(256, 256, (g, w, h) => { for (let i = 12; i > 0; i--) { g.fillStyle = ['#8d5a3b', '#b98a5a', '#5f7c8a', '#a1675a'][i % 4]; g.beginPath(); g.arc(w / 2, h / 2, i * 10.6, 0, 7); g.fill(); } }) })); rug.rotation.x = -Math.PI / 2; rug.position.set(-.4, .01, .4); W.add(rug);
    const lamp = new THREE.Group(); lamp.position.set(-.4, H - .2, .3); W.add(lamp); lamp.add(at(cyl(.005, .005, .4, M(0x222), 4), 0, -.1, 0)); lamp.add(at(cyl(.12, .16, .3, M(0x37474f, { r: .4, m: .5 }), 10), 0, -.45, 0)); lamp.add(at(cyl(.1, .1, .22, new THREE.MeshStandardMaterial({ color: 0xbcd0e0, transparent: true, opacity: .35 }), 10), 0, -.45, 0));
    const fade = fader(c); P.add(fade);
    /* 부딪힘 */
    col(-.45, -3.05, .45); col(.45, -3.05, .45); col(-2.6, -2.95, .42); col(.55, HD - .25, .45); col(1.85, HD - .25, .45); col(3.2, 3.0, .5); col(2.7, 1.5, .42); col(-4.45, 1.75, .5); col(-4.45, 2.85, .5); col(-4.5, -1.15, .55); col(-4.5, -2.25, .55); col(HW - .2, -.95, .3);
    /* 조사할 것 */
    obj('radio', radioG, [-.35, -1.95], '무전기', 1.8);
    obj('logbook', lbG, [-2.6, -1.95], '등대 일지 전시대', 1.8);
    obj('picto', pgG, [4.1, -2.3], '그림그래프', 1.8);
    obj('torch', torchG, [3.85, -.45], '손전등 걸이', 1.7);
    obj('keybox', kbG, [3.95, 2.05], '열쇠함', 1.7);
    obj('door1', doorG, [3.85, .8], '관사 문', 1.8);
    obj('books', bkG, [1.2, 2.15], '책장', 1.9);
    obj('rocker', rkG, [2.4, .55], '흔들의자', 1.6);
    obj('map1', mpG, [-2.6, 2.35], '안개섬 안내도', 1.8);
    obj('photo1', phG, [-3.85, .6], '가족사진 액자', 1.8);
    obj('bed', bdG, [-3.3, -1.7], '슬이 침대', 1.8);
    return { P, W, camR: c.camera, fade, stoveL, emberM, exitL, radL, radScr, torchM, phP, phBlank, outV, rkIn, bigBooks };
  },
  objects: {
    radio(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.setFlag('radio'); a.done('radio');
      a.look('📻 무전기', `<div class="paper" style="text-align:left;line-height:1.8">📻 <b>지지직…</b><br>🧑‍🏫 “○○야, 들리니? 선생님이야. 바닷길에 물이 차서 지금은 못 건너가. 물이 빠지는 <b>밤 11시</b>에 꼭 데리러 갈게. 관사에서 기다리렴! 그 소파, 푹신하지? 거긴 선생님이… 아, 아니야.”<br><br>📻 <b>지지직… 지지직…</b><br>👴 “여기는 고깃배 <b>갈매기호</b>! 안개섬 등대 불이 꺼졌어! 안개가 짙어서 아무것도 안 보여… 평생을 저 불빛과 함께 살았는데… 이대로 가다간 <b>고래바위</b>에 부딪히겠어! 누가 등대 불 좀 켜 줘요!”</div><p class="small">말하는 단추를 눌러도 내 목소리는 안 가요. 무전기가 받기만 하나 봐요.</p>`, 'radio'); },
    logbook(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('logbook');
      a.look('📖 등대 일지 (2001년)', `<div class="paper" style="text-align:left;line-height:1.8"><b>9월 12일 맑음.</b> 슬이가 또 쪽지를 붙였다. “아빠, 또 비밀번호 잊어버렸지?” 열쇠함에도, 책장에도… 집 안이 슬이 쪽지투성이다. 덕분에 잊어버릴 수가 없다.<br><b>10월 3일 안개.</b> 렌즈 돌리는 모터가 또 멈춰서 옛날 <b>태엽</b>을 감아 돌렸다. 태엽 손잡이는 내가 자꾸 잃어버린다며 슬이가 <b>보물 상자</b>에 맡아 두었다.<br><b>10월 9일 흐림.</b> 슬이가 시험지처럼 문제를 내서 그 보물 상자를 잠갔다. 이름하여 ‘<b>꼬마 등대지기 시험</b>’. 나도 세 번 만에 붙었다.</div>`, 'logbook'); },
    picto(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('picto'); a.look('📊 그림그래프', `${pictoSVG()}<p class="small">옛 등대지기가 그린 그래프예요. 그림 하나가 1척은 아니에요!</p>`, 'picto'); },
    torch(a, sel) { if (sel) { a.wrongItem(); return; } if (a.has('torch') || a.flag('torchTaken')) { a.toast('빈 걸이예요.', 1200); return; } a.setFlag('torchTaken'); a.done('torch'); const r = a.refsOf(0); if (r) r.torchM.visible = false; a.give('torch', '고르면 앞을 환하게 비춰요. 깜깜한 곳의 숨은 쪽지를 찾을 수 있어요.'); },
    keybox(a, sel) { sel = T(sel); if (a.flag('keybox')) { a.toast('열쇠함은 이제 비어 있어요.', 1400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🔑 열쇠함', intro: `<p>유리문 안에 열쇠 꾸러미가 걸려 있어요. 이름표: <b>기계실</b>. 숫자 단추 자물쇠예요.</p>${a.flag('bednote') ? NOTE1 : '<p class="small">비밀번호 쪽지가 어딘가 숨어 있을 거예요. 깜깜한 곳을 비춰 봐요.</p>'}`, placeholder: '세 자리 수', max: 3, answer: '113',
        wrong: v => { v = String(v).replace(/\D/g, ''); return v === '23' ? '배 그림의 개수만 셌어요. 큰 배 그림 하나는 10척이에요!' : v === '103' ? '거의 다 왔어요! 일의 자리에서 받아올림한 1을 잊지 않았나요?' : v === '97' ? '9월은 더했나요? 6월부터 9월까지 넉 달이에요.' : v === '89' ? '6월도 더했나요?' : v === '42' ? '가장 많은 달만 골랐어요. 넉 달을 모두 더해요.' : null; },
        no: '열리지 않아요. 그림그래프를 다시 살펴봐요.', ok: '딸깍! 열쇠함 문이 열렸어요.', onSolve: () => { a.setFlag('keybox'); a.done('keybox'); a.give('mkey', '열쇠고리에 ‘기계실’이라고 쓰여 있어요.'); } }); },
    door1(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } if (!a.has('torch')) { a.toast('밖은 깜깜한 안개예요. 불빛 없이 나가면 위험해요. 손전등을 찾아요!', 2600); return; } a.done('door1'); a.goRoom(1); },
    books(a, sel) { sel = T(sel); if (a.flag('books')) { a.toast('책장 비밀 칸은 비어 있어요.', 1400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'order', title: '📚 책장 비밀 칸', intro: `<p>가운데 칸에 커다란 책 다섯 권이 꽂혀 있고, 책등에 낱말이 하나씩 쓰여 있어요. 책장 옆에 쪽지가 붙어 있어요.</p>${NOTE2}`, items: BOOKS.map(([k, n, e]) => ({ k, n, e })), order: ['gm', 'dal', 'dd', 'dbl', 'bd'],
        ok: '스르르… 책장 뒤 비밀 칸이 열렸어요!', onSolve: () => { a.setFlag('books'); a.done('books'); a.give('tkey', '커다란 놋쇠 열쇠예요. 꼬리표: ‘등대 탑 (예비)’.'); } }); },
    rocker(a) { a.toast('삐걱삐걱… 흔들의자예요. 지금은 쉴 때가 아니에요!', 2000); },
    map1(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('map1'); a.look('🗺️ 안개섬 안내도', `${mapSVG()}<p class="small">관사 문을 나가면 등대 탑과 기계실이 있는 언덕 마당이에요.</p>`, 'map1'); },
    photo1(a, sel) { sel = T(sel); if (sel) { a.wrongItem(); return; } if (a.flag('photo1')) { a.toast('빈 액자예요.', 1200); return; } a.setFlag('photo1'); a.done('photo1'); const r = a.refsOf(0); if (r) { r.phP.visible = false; r.phBlank.visible = true; }
      a.give('photoL', '찢어진 사진이에요. 오른쪽 반쪽은 어디 있을까요?'); setTimeout(() => a.look('🖼️ 찢어진 가족사진', `${photoSVG('L')}<p>등대 앞에서 찍은 가족사진인데 <b>반으로 찢겨</b> 있어요. 왼쪽에는 모자를 쓴 등대지기 아저씨가 웃고 있어요. 오른쪽 반쪽은 어디 갔을까요?</p>`, 'photo'), 600); },
    bed(a, sel) { if (sel === 'torch') { a.setFlag('bednote'); a.done('bed'); a.look('🔦 침대 밑 쪽지', `<p>손전등으로 비추니 침대 밑 판자에 빛바랜 쪽지가 붙어 있어요!</p>${NOTE1}`, 'note1'); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast(a.flag('bednote') ? '노란 별 이불이 덮인 작은 침대예요. 머리맡 이름표: ‘☆슬이 자리☆’.' : a.has('torch') ? '노란 별 이불, 이름표 ‘☆슬이 자리☆’. 침대 밑이 깜깜해요. 🔦 손전등을 골라 비춰 봐요.' : '노란 별 이불이 덮인 작은 침대. 머리맡에 ‘☆슬이 자리☆’. 침대 밑이 깜깜해서 하나도 안 보여요.', 2800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.W) return;
    fogOn(r, a, 0x141b26, 7, 34); photoCheck(a);
    r.stoveL.intensity = 3.1 + Math.sin(tt * 7.3) * .35 + Math.sin(tt * 13.1) * .2; r.emberM.emissiveIntensity = 1.25 + Math.sin(tt * 6.1) * .25;
    r.radScr.emissiveIntensity = .7 + (Math.sin(tt * 3.3) > .6 ? .5 : 0); r.radL.intensity = .8 + (Math.sin(tt * 3.3) > .6 ? .5 : 0);
    driftPuffs(r.outV.puffs, dt, tt, [-10, 18]);
    const hc = (tt % 22) / 22, hornOn = hc < .1; r.outV.eyes.forEach(e => e.material.opacity = hornOn ? .95 : .4 + .1 * Math.sin(tt * 2));
    if (hornOn && !r.hornT) { r.hornT = 1; if (a.S && a.S.started) hornSound(a, .45); } if (!hornOn) r.hornT = 0;
    if (a.flag('torchTaken')) r.torchM.visible = false;
    if (a.flag('photo1')) { r.phP.visible = false; r.phBlank.visible = true; }
    r.rkIn.rotation.x = Math.sin(tt * 1.6) * .05;
  },
};
/* ===================== 방 2: 안개 언덕 마당 ===================== */
const YB = { hw: 11, hd: 9.5 };
const TWR = { x: .5, z: -5.2 }, HH = { x: 7.6, z: -5.0, w: 3.2, d: 4.0, h: 2.8 };
const GRD = { x0: -18, z0: -14, w: 32, d: 28, ppm: 36 };
const PATHS = [[[-11, 3], [-7.5, 2.4], [-4, .6], [-1, -.4], [.5, -1.6]], [[-4, .6], [1, 1.6], [4.2, -.6], [5.4, -4.6]], [[1, 1.6], [5.2, 3.2], [8.6, 1.4], [10.2, 1.2]], [[5.2, 3.2], [6.4, 5.6], [7.6, 8.0], [8.6, 9.8], [8.8, 12]], [[5.2, 3.2], [8.8, 4.6]]];
const PICKROCK = [['a1', '구멍 뚫린 고래바위'], ['b1', '고운 모래사장'], ['a2', '깎아지른 바위 절벽'], ['b3', '넓은 갯벌'], ['a3', '바닷가 바위 동굴'], ['b2', '동글동글 자갈 해변']];
const rockPic = k => { const sea = '<path d="M0 38 Q12 34 24 38 Q36 42 48 38 Q54 36 60 38 L60 46 L0 46 Z" fill="#4f7fa6"/>'; const P = {
  a1: '<path d="M8 38 Q10 12 30 10 Q50 12 52 38 L42 38 Q40 24 30 24 Q20 24 18 38 Z" fill="#8a8173"/>',
  a2: '<path d="M6 38 L10 6 L26 4 L30 38 Z" fill="#8a8173"/><path d="M30 38 Q40 30 56 34" stroke="#fff" stroke-width="2" fill="none"/>',
  a3: '<path d="M4 38 L6 8 L56 8 L56 38 Z" fill="#8a8173"/><path d="M20 38 Q20 20 30 18 Q40 20 40 38 Z" fill="#2d2a26"/>',
  b1: '<path d="M0 34 Q30 22 60 30 L60 38 L0 38 Z" fill="#e8d39a"/><circle cx="46" cy="14" r="5" fill="#ffe082"/>',
  b2: '<path d="M0 34 Q30 24 60 30 L60 38 L0 38 Z" fill="#a1998a"/><circle cx="14" cy="31" r="3.4" fill="#7d7468"/><circle cx="24" cy="29" r="3" fill="#8f877a"/><circle cx="34" cy="29" r="3.6" fill="#6f675c"/><circle cx="44" cy="30" r="2.8" fill="#8f877a"/>',
  b3: '<path d="M0 32 Q30 28 60 32 L60 40 L0 40 Z" fill="#6d5f4b"/><circle cx="20" cy="33" r="1.5" fill="#3e3529"/><circle cx="38" cy="35" r="1.5" fill="#3e3529"/><path d="M44 30 l4 -4 m-2 4 l4 -3" stroke="#c0392b" stroke-width="1.5"/>' };
  return `<svg viewBox="0 0 60 46" width="64" style="display:block;margin:0 auto;border-radius:6px;background:#dfe9f0">${k[0] === 'a' ? sea + P[k] : P[k] + sea}</svg>`; };
const NOTE3 = NOTE('내 보물 깡통 자물쇠는 아빠가 만들어 준 <b>그림 단추 자물쇠</b>예요.<br><b>파도가 바위를 깎아서 만든 것</b> 그림만 모두 눌러야 열려요! 바위 이야기 안내판을 잘 읽어 보세요.');
const NOTE4 = NOTE('아빠! 부품함 자물쇠는 등대 물건이 <b>무엇으로 만들어졌는지</b> 맞혀야 열려요.<br>물건마다 꼭 필요한 성질을 떠올려 봐요. 🔍 빛이 잘 통과해야 해요 · 💪 바닷바람에도 튼튼해야 해요 · 💧 물이 스며들지 않고 잘 늘어나야 해요 · 🪵 물에 잘 뜨고 가벼워야 해요');
function busy2(a) { const r = a.refsOf(1); return !!r && r.mo !== undefined && r.mo < .9 && !a.flag('machineSeen'); }
function photoCheck(a) { if (a.has('photo') && !a.flag('photoSeen')) { a.setFlag('photoSeen'); a.look('🖼️ 다시 붙인 가족사진', `${photoSVG('full')}<p>모자를 쓴 등대지기 아빠와, <b>노란 별 머리핀</b>을 꽂은 여자아이 ‘슬이’예요. 사진 뒷면에 글씨가 있어요.</p>${NOTE('아빠! 우리 등대 <b>등질</b>(불빛 규칙)을 또 잊어버리면 이 사진을 보세요.<br>우리 등대 불빛은 <b>하얀빛</b>! <b>1분 동안 6번</b> 반짝여요. 반짝과 반짝 사이는 언제나 <b>똑같아요</b>.', '꼬마 등대지기 ☆슬☆ (2001년 가을, 3학년)')}`, 'photoFull'); } }
function groundDraw(g, w, h) {
  SEED = 77; const ppm = w / GRD.w, X = x => (x - GRD.x0) * ppm, Z = z => (z - GRD.z0) * ppm;
  g.fillStyle = 'rgb(60,76,62)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000 * (ppm / 36) ** 2; i++) { const v = rr(); g.fillStyle = v < .4 ? 'rgba(98,122,88,.45)' : v < .8 ? 'rgba(36,50,40,.5)' : 'rgba(124,130,98,.35)'; g.fillRect(rr() * w, rr() * h, 1 + rr() * 1.5, 3 + rr() * 6); }
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (const pass of [[ppm * 1.6, 'rgba(70,66,58,.7)'], [ppm * 1.3, 'rgb(120,114,104)']]) { g.lineWidth = pass[0]; g.strokeStyle = pass[1]; for (const pts of PATHS) { g.beginPath(); pts.forEach(([x, z], i) => { if (!i) g.moveTo(X(x), Z(z)); else { const [px, pz] = pts[i - 1]; g.quadraticCurveTo(X(px), Z(pz), X((px + x) / 2), Z((pz + z) / 2)); } }); const L = pts[pts.length - 1]; g.lineTo(X(L[0]), Z(L[1])); g.stroke(); } }
  for (const pts of PATHS) for (let i = 1; i < pts.length; i++) { const [x0, z0] = pts[i - 1], [x1, z1] = pts[i]; const n = Math.hypot(x1 - x0, z1 - z0) * 10 * ppm / 36 | 0; for (let k = 0; k < n; k++) { const u = rr(); const x = x0 + (x1 - x0) * u + (rr() - .5) * 1.0, z = z0 + (z1 - z0) * u + (rr() - .5) * 1.0; const v = 90 + rr() * 80 | 0; g.fillStyle = `rgb(${v},${v - 4},${v - 10})`; g.beginPath(); g.ellipse(X(x), Z(z), 2 + rr() * 3, 1.5 + rr() * 2, rr() * 3, 0, 7); g.fill(); } }
  for (let i = 0; i < 160; i++) { const x = GRD.x0 + rr() * GRD.w, z = GRD.z0 + rr() * GRD.d; g.fillStyle = ['rgba(230,230,240,.55)', 'rgba(255,236,150,.5)', 'rgba(200,170,230,.45)'][i % 3]; g.beginPath(); g.arc(X(x), Z(z), 2 + rr() * 2, 0, 7); g.fill(); }
}
function islandGeo(THREE) {
  const pts = [[-18, -12], [-9, -13.4], [-2, -12.6], [6, -13], [11.4, -10.5], [12.4, -6], [12.0, -1], [12.5, 4], [12.0, 9.5], [9.6, 12.6], [3, 12.2], [-5, 12.8], [-12, 12.4], [-18, 11]];
  const sh = new THREE.Shape(); pts.forEach(([x, z], i) => i ? sh.lineTo(x, -z) : sh.moveTo(x, -z));
  const geo = new THREE.ShapeGeometry(sh, 6); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - GRD.x0) / GRD.w, 1 - (p.getZ(i) - GRD.z0) / GRD.d);
  return { geo, pts };
}
function hornHouse(c) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const { w, d, h } = HH;
  const wallM = M(0xffffff, { r: .9, map: noiseTex(c, [2, 1], [214, 210, 200], 14, 2000, 3) }), trimM = M(0x8e2a20, { r: .6 }), conM = M(0x6e6a64, { r: .95 }), darkM = M(0x24282c, { r: .6 });
  const hw = w / 2, hd = d / 2, DW = .9;
  g.add(at(box(.2, h, d, wallM), hw - .1, h / 2, 0)); for (const k of [-1, 1]) g.add(at(box(w, h, .2, wallM), 0, h / 2, k * (hd - .1)));
  g.add(at(box(.2, h, hd - DW, wallM), -hw + .1, h / 2, -(hd + DW) / 2)); g.add(at(box(.2, h, hd - DW, wallM), -hw + .1, h / 2, (hd + DW) / 2)); g.add(at(box(.2, h - 2.2, DW * 2, wallM), -hw + .1, 2.2 + (h - 2.2) / 2, 0));
  g.add(at(box(w + .3, .2, d + .3, conM), 0, h + .1, 0)); for (const [x, z, ww, dd] of [[0, -hd - .05, w + .3, .2], [0, hd + .05, w + .3, .2], [hw + .05, 0, .2, d + .3], [-hw - .05, 0, .2, d + .3]]) g.add(at(box(ww, .35, dd, conM), x, h + .37, z));
  g.add(at(box(.02, .04, d + .02, trimM), -hw - .01, h - .3, 0));
  g.add(at(box(w - .4, .02, d - .4, M(0x5b5853, { r: .95 })), 0, .01, 0));
  const inL = new THREE.PointLight(0xffd59a, 2.2, 6, 1.3); inL.position.set(.2, h - .35, 0); g.add(inL); g.add(at(sph(.08, M(0xfff1c8, { e: 0xffe0a0, ei: 1.6 }), 10), .2, h - .3, 0));
  const gen = new THREE.Group(); gen.position.set(.55, 0, -1.0); g.add(gen); gen.add(at(box(1.1, .8, .7, M(0x2e6b4a, { r: .5, m: .3 })), 0, .5, 0)); gen.add(at(box(1.2, .1, .8, darkM), 0, .05, 0)); const fly = at(cyl(.3, .3, .1, M(0x9e9e9e, { r: .4, m: .6 }), 16), -.62, .55, 0); fly.rotation.z = Math.PI / 2; gen.add(fly); gen.add(at(cyl(.05, .05, 2.2, darkM, 8), .35, 1.9, .1)); gen.add(at(box(.3, .2, .02, M(0xffeb3b, { e: 0xffc107, ei: .6 })), .1, .65, .36));
  const tank = at(cyl(.32, .32, 1.3, M(0xb71c1c, { r: .45, m: .3 }), 16), .7, .66, 1.1); g.add(tank); g.add(at(sph(.32, M(0xb71c1c, { r: .45, m: .3 }), 14), .7, 1.31, 1.1));
  const brd = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .66), M(0xffffff, { r: .9, map: c.ctex(320, 190, (gg, ww, hh) => { gg.fillStyle = '#eceff1'; gg.fillRect(0, 0, ww, hh); TXT(gg, '⚙️ 자동 점검표', ww / 2, 26, 22, '#0d47a1'); for (let i = 0; i < 5; i++) { gg.fillStyle = i < 2 ? '#43a047' : '#e53935'; gg.beginPath(); gg.arc(30, 62 + i * 26, 8, 0, 7); gg.fill(); gg.fillStyle = '#455a64'; gg.fillRect(48, 58 + i * 26, 180, 8); } }) }));
  brd.position.set(hw - .21, 1.55, .2); brd.rotation.y = -Math.PI / 2; g.add(brd);
  const parts = new THREE.Group(); parts.position.set(-hw + .75, 0, .55); g.add(parts); parts.add(at(box(.7, .5, .5, M(0x546e7a, { r: .45, m: .4 })), 0, .25, 0)); const lid = new THREE.Group(); lid.position.set(0, .5, -.25); parts.add(lid); lid.add(at(box(.72, .06, .52, M(0x607d8b, { r: .45, m: .4 })), 0, .03, .25)); parts.add(at(box(.3, .1, .02, M(0xffeb3b)), 0, .34, .26));
  const leaves = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(-hw - .02, 0, k * DW); g.add(p); p.add(at(box(.06, 2.15, DW, M(0x8e2a20, { r: .55, m: .2 })), 0, 1.08, -k * DW / 2)); p.add(at(box(.08, .06, DW * .8, M(0x5d1a14)), -.02, 1.1, -k * DW / 2)); return p; });
  g.add(at(box(.05, .26, .5, M(0xffffff, { r: .8, map: c.ctex(200, 104, (gg, ww, hh) => { gg.fillStyle = '#1565c0'; gg.fillRect(0, 0, ww, hh); TXT(gg, '기계실', ww / 2, hh / 2 + 2, 48, '#fff'); }) })), -hw - .05, 2.45, 0).rotateY(0));
  const hornG = new THREE.Group(); hornG.position.set(.3, h + .55, -.3); hornG.rotation.y = -.56; g.add(hornG);
  const hornM = M(0x2f3439, { r: .45, m: .5 }); const horn = new THREE.Mesh(new THREE.CylinderGeometry(.14, .92, 2.5, 28, 1, true), hornM); horn.rotation.z = -Math.PI / 2; horn.position.x = 1.25; hornG.add(horn);
  const hornIn = new THREE.Mesh(new THREE.CylinderGeometry(.13, .9, 2.48, 28, 1, true), M(0x0e0f10, { r: .9, side: THREE.BackSide })); hornIn.rotation.z = -Math.PI / 2; hornIn.position.x = 1.25; hornG.add(hornIn);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(.92, .05, 8, 32), hornM); lip.rotation.y = Math.PI / 2; lip.position.x = 2.5; hornG.add(lip);
  hornG.add(at(box(.6, .5, .5, darkM), -.2, 0, 0)); hornG.add(at(box(.1, .5, .1, darkM), .2, -.42, 0));
  const eyeM = [-1, 1].map(() => M(0x550000, { e: 0xff2a10, ei: .6, r: .4 })); const eyes = [-1, 1].map((k, i) => { const e = at(sph(.13, eyeM[i], 12), -.1, .62, k * .34); hornG.add(e); return e; }); hornG.add(at(box(.08, .5, .8, darkM), -.1, .35, 0));
  const eyeGlow = [-1, 1].map(k => { const s = sprite(c, glowTex(c, '255,60,30'), 1.6, .5); s.material.fog = false; s.position.set(-.1, .62, k * .34); hornG.add(s); return s; });
  const eyeL = new THREE.PointLight(0xff3020, 1.6, 7, 1.4); eyeL.position.set(-.1, .8, 0); hornG.add(eyeL);
  return { g, leaves, hornG, horn, eyeM, eyeGlow, eyeL, lid, inL, fly };
}
function cottageExt(c) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group();
  const wallM = M(0xffffff, { r: .95, map: noiseTex(c, [3, 1.5], [214, 208, 196], 14, 2200, 3) }), roofM = M(0x3d4550, { r: .8, map: plankTex(c, [4, 3], [70, 78, 90], { n: 14 }) });
  g.add(at(box(5, 3.2, 8, wallM), -13.7, 1.6, 2.5));
  const roof = new THREE.Shape(); roof.moveTo(-2.9, 0); roof.lineTo(0, 2.1); roof.lineTo(2.9, 0); roof.closePath(); const rg = new THREE.ExtrudeGeometry(roof, { depth: 8.6, bevelEnabled: false }); rg.translate(0, 0, -4.3); const rm = new THREE.Mesh(rg, roofM); rm.position.set(-13.7, 3.2, 2.5); g.add(rm);
  g.add(at(box(.6, 1.6, .6, M(0x6d6a64, { r: .9 })), -12.6, 5.0, 4.2));
  const winM = M(0x2a2016, { e: 0xff8a3a, ei: .35 }); for (const z of [-.2, 5.6]) { g.add(at(box(.06, .9, .8, winM), -11.18, 1.7, z)); g.add(at(box(.08, 1.0, .06, M(0xe8e4da)), -11.16, 1.7, z)); }
  const door = new THREE.Group(); door.position.set(-11.2, 0, 3.0); g.add(door); door.add(at(box(.1, 2.1, 1.0, M(0x7a4b2a, { r: .7 })), .03, 1.05, 0)); door.add(at(cyl(.04, .04, .04, M(0xc9a227, { m: .6, r: .3 }), 8), .1, 1.0, -.36).rotateZ(Math.PI / 2)); door.add(at(box(.8, .14, 1.6, M(0x77736c, { r: .95 })), .4, .07, 0));
  const smokeTex = fogBlobTex(c); const smoke = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, color: 0xb0b4b8, transparent: true, opacity: .25, depthWrite: false })); s.scale.set(1.2, 1.2, 1); s.userData.ph = i / 6; g.add(s); smoke.push(s); }
  return { g, door, smoke };
}
const room2 = {
  id: 'yard', name: '안개 언덕 마당',
  bounds: { type: 'rect', hw: YB.hw, hd: YB.hd },
  start: { x: -9.7, z: 3.0, yaw: -1.05 },
  backStart: { x: .5, z: -.8, yaw: Math.PI },
  bg: 0x2b3540, exposure: 1.25, models: [], decoys: ['buoy'],
  sparkY: { machine: 2.6, parts: 1.4, tin: 1.0, rocksign: 2.1, scope: 1.9, pathsign: 2.0, tower: 2.8 },
  intro: '휘이잉… 안개가 자욱한 언덕 마당이에요. 하얀 등대 탑 꼭대기는 깜깜해요. 저쪽 작은 건물 지붕 위에서 빨간 눈 두 개가 번쩍! “부우우웅—” 안개 괴물이 울어요!',
  hints: [
    '‘괴물’이 우는 <b>기계실</b>은 관사 열쇠함의 기계실 열쇠로 열어요. <b>등대 탑 문</b>은 탑 열쇠로 열어요. 바닷길 안내판 가까이 있는 <b>평평한 돌</b> 밑도 손전등으로 비춰 봐요.',
    '부품함: 물건마다 꼭 필요한 성질(빛이 통과·튼튼함·물이 안 샘·물에 뜸)을 생각해 물질과 짝지어요. 보물 깡통: <b>바위 이야기 안내판</b>을 읽고, 파도가 깎아서 생긴 것만 골라요. 사진 반쪽 두 장은 소지품에서 <b>합쳐요</b>.',
    '부품함: 렌즈-유리, 난간-쇠(금속), 장화-고무, 노-나무. 보물 깡통: 구멍 뚫린 고래바위·깎아지른 바위 절벽·바닷가 바위 동굴. 사진 반쪽 두 장을 차례로 눌러 합친 뒤, 예비 전구와 사진을 챙겨 탑 문으로 올라가요.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 2402;
    const P = scene; const W = new THREE.Group(); P.add(W);
    const hemi = new THREE.HemisphereLight(0x95a8c4, 0x1d2329, .75); P.add(hemi); const amb = new THREE.AmbientLight(0x50607a, .32); P.add(amb);
    const moon = new THREE.DirectionalLight(0xb4c4e0, .45); moon.position.set(-8, 14, 6); P.add(moon); P.add(moon.target);
    const fade = fader(c); P.add(fade);
    /* 섬 꼭대기 땅·절벽·바다 */
    const { geo: igeo, pts: ipts } = islandGeo(THREE);
    const ground = new THREE.Mesh(igeo, M(0xffffff, { r: 1, map: ctex(GRD.w * GRD.ppm, GRD.d * GRD.ppm, groundDraw) })); W.add(ground);
    const rockM = M(0xffffff, { r: .95, map: noiseTex(c, [2, 2], [92, 88, 82], 30, 2600, 4) });
    for (let i = 0; i < ipts.length; i++) { const [x0, z0] = ipts[i], [x1, z1] = ipts[(i + 1) % ipts.length]; const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 2.6); for (let k = 0; k < n; k++) { const u = (k + .5) / n, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u; for (let j = 0; j < 3; j++) { const b = boulder(c, 1.4 + rr() * 1.2, rockM, i * 7 + k * 3 + j); const out = .4 + j * .7, cx = x * (1 + out / 14), cz = z * (1 + out / 14); b.position.set(cx, -1.2 - j * 3.2 - rr(), cz); b.scale.y = 1.4; W.add(b); } } }
    const seaT = seaTex(c, [30, 30]); const sea = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), M(0xffffff, { r: .35, m: .1, map: seaT })); sea.rotation.x = -Math.PI / 2; sea.position.y = -10; W.add(sea);
    /* 관사 바깥 */
    const ce = cottageExt(c); W.add(ce.g);
    /* 등대 탑 */
    const tw = towerModel(c, { H: 14, r0: 2.9, r1: 2.3, lr: 1.9 }); tw.g.position.set(TWR.x, 0, TWR.z); W.add(tw.g);
    const tdG = new THREE.Group(); tdG.position.set(TWR.x, 0, TWR.z + 2.95); W.add(tdG);
    tdG.add(at(box(1.1, 2.25, .16, M(0xb3302a, { r: .5, m: .2 })), 0, 1.6, 0)); tdG.add(at(box(1.3, .14, .3, M(0xe0ddd5)), 0, 2.8, .04)); tdG.add(at(box(1.5, .2, .7, M(0x8c877e, { r: .95 })), 0, .1, .45)); tdG.add(at(box(1.4, .2, .5, M(0x8c877e, { r: .95 })), 0, .3, .25));
    tdG.add(at(cyl(.05, .05, .05, M(0xc9a227, { m: .6, r: .3 }), 8), .35, 1.5, .1).rotateX(Math.PI / 2));
    const plq = new THREE.Mesh(new THREE.PlaneGeometry(.8, .2), new THREE.MeshBasicMaterial({ map: ctex(256, 64, (g, w, h) => { g.fillStyle = '#c9a227'; g.fillRect(0, 0, w, h); TXT(g, '안개섬 등대 1912', w / 2, h / 2 + 2, 30, '#3e2723'); }) })); plq.position.set(0, 2.95, .2); tdG.add(plq);
    const tdOpen = at(box(1.0, 2.15, .02, M(0x0a0b0d)), 0, 1.55, .09); tdOpen.visible = false; tdG.add(tdOpen);
    /* 기계실 (지붕 위 ‘괴물’ 무적) */
    const hh = hornHouse(c); hh.g.position.set(HH.x, 0, HH.z); W.add(hh.g);
    const mG = new THREE.Group(); mG.position.set(HH.x - HH.w / 2 - .1, 0, HH.z - .3); W.add(mG); hit(c, mG, .4, 2.4, 1.8, 0, 1.2, .3);
    const pG = new THREE.Group(); pG.position.set(HH.x - HH.w / 2 + .75, 0, HH.z + .55); W.add(pG); hit(c, pG, .75, .6, .55, 0, .3, 0);
    /* 동쪽 절벽 난간·쌍안경·안내판 */
    const railM = M(0xe8e4da, { r: .7 }); for (let z = -8.5; z <= 8.6; z += 1.7) { W.add(at(cyl(.06, .07, 1.0, railM, 8), 11.4, .5, z)); if (z < 8.5) W.add(rod(c, [11.4, .95, z], [11.4, .95, z + 1.7], .025, M(0x8d6e63))); }
    const scG = new THREE.Group(); scG.position.set(10.4, 0, 1.2); W.add(scG); const scM = M(0x546e7a, { r: .4, m: .5 });
    scG.add(at(cyl(.08, .12, 1.1, scM, 10), 0, .55, 0)); const scH = new THREE.Group(); scH.position.y = 1.25; scH.rotation.y = -Math.PI / 2; scG.add(scH); scH.add(at(box(.36, .26, .3, scM), 0, 0, 0)); for (const k of [-1, 1]) { const tb = at(cyl(.07, .08, .3, M(0x37474f, { r: .4, m: .5 }), 12), k * .09, .02, -.25); tb.rotation.x = Math.PI / 2; scH.add(tb); }
    const signBoard = (x, z, ry, w, h, draw) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; W.add(g); for (const k of [-1, 1]) g.add(at(box(.08, 1.6, .08, M(0x5d4037)), k * w * .42, .8, 0)); g.add(at(box(w + .1, h + .1, .06, M(0x4e342e)), 0, 1.45, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { r: .9, map: ctex(512, Math.round(512 * h / w), draw) })); p.position.set(0, 1.45, .035); g.add(p); return g; };
    const rsG = signBoard(10.0, 4.7, -Math.PI / 2, 1.3, .9, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); TXT(g, '🪨 안개섬 바위 이야기', w / 2, 40, 34, '#4e342e'); g.fillStyle = '#8a8173'; g.beginPath(); g.moveTo(40, 300); g.lineTo(50, 110); g.lineTo(150, 100); g.lineTo(170, 300); g.fill(); g.beginPath(); g.moveTo(200, 300); g.quadraticCurveTo(250, 120, 320, 300); g.fill(); g.fillStyle = '#e8d39a'; g.fillRect(340, 250, 150, 50); g.fillStyle = '#4f7fa6'; g.fillRect(20, 300, w - 40, 40); });
    const psG = signBoard(7.4, 9.0, Math.PI, 1.2, .8, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); TXT(g, '🌊 신비의 바닷길', w / 2, 46, 40, '#0d47a1'); TXT(g, '밤 11시 ~ 새벽 1시', w / 2, 140, 44, '#c62828'); TXT(g, '물이 차면 건너지 마세요!', w / 2, 240, 32, '#37474f'); });
    /* 선착장 계단 (물에 잠김) */
    const stM = M(0x8c877e, { r: .95 }); for (let i = 0; i < 9; i++) W.add(at(box(1.6, .3, .6, stM), 8.8, -.15 - i * .35, 10.0 + i * .55)); W.add(rod(c, [7.9, .7, 9.7], [9.7, .7, 9.7], .02, M(0xc62828))); for (const x of [7.9, 9.7]) W.add(at(cyl(.05, .05, .9, railM, 6), x, .45, 9.7));
    const seaPath = new THREE.Group(); W.add(seaPath); for (let i = 0; i < 9; i++) { const pole = at(cyl(.06, .06, 1.6, M(i % 2 ? 0xffffff : 0xc62828, { r: .6 }), 6), 10 + i * 2.6, -9.3, 15 + i * 2.2); seaPath.add(pole); }
    /* 벤치·평평한 돌·보물 깡통 */
    const bnG = new THREE.Group(); bnG.position.set(2.0, 0, 8.4); bnG.rotation.y = Math.PI; W.add(bnG); const bnM = M(0x7b5034, { r: .8 }); bnG.add(at(box(1.5, .06, .42, bnM), 0, .45, 0)); bnG.add(at(box(1.5, .35, .05, bnM), 0, .75, .2)); for (const k of [-1, 1]) bnG.add(at(box(.06, .45, .4, M(0x37474f)), k * .65, .22, 0));
    const tinG = new THREE.Group(); tinG.position.set(4.9, 0, 8.2); W.add(tinG); const flat = boulder(c, .55, rockM, 91); flat.scale.set(1.3, .35, 1.1); flat.position.y = .12; tinG.add(flat);
    const tinM = new THREE.Group(); tinM.position.set(0, .12, -.42); tinM.visible = false; tinG.add(tinM); tinM.add(at(cyl(.12, .12, .2, M(0x8d6e63, { r: .5, m: .5 }), 14), 0, 0, 0)); tinM.add(at(cyl(.125, .125, .03, M(0xc62828, { r: .5, m: .3 }), 14), 0, .11, 0));
    hit(c, tinG, 1.2, .5, 1.0, 0, .25, 0);
    /* 깃대·구명 튜브·갈매기 바위 */
    W.add(at(cyl(.05, .06, 6, M(0xe0e0e0, { r: .5 }), 8), 4.2, 3, -.6)); const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .5, 8, 1), M(0xffffff, { r: .9, side: THREE.DoubleSide, map: ctex(128, 64, (g, w, h) => { g.fillStyle = '#1565c0'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(0, 26, w, 12); }) })); flag.position.set(4.78, 5.6, -.6); W.add(flag); const flagBase = flag.geometry.attributes.position.array.slice();
    const buG = new THREE.Group(); buG.position.set(-4.0, 0, -1.9); W.add(buG); buG.add(at(box(.1, 1.4, .1, M(0x5d4037)), 0, .7, 0)); const ring = new THREE.Mesh(new THREE.TorusGeometry(.32, .1, 10, 24), M(0xff6d00, { r: .6 })); ring.position.set(0, 1.15, .1); buG.add(ring); for (let i = 0; i < 4; i++) { const st = at(box(.12, .22, .2, M(0xffffff)), Math.cos(i * Math.PI / 2) * .32, 1.15 + Math.sin(i * Math.PI / 2) * .32, .1); st.rotation.z = i * Math.PI / 2; buG.add(st); }
    const gulls = []; for (const [x, z] of [[-6.2, -10.6], [-8.6, -10.2], [-3.4, -11.0]]) { const rk = boulder(c, 1.1, rockM, x * 3 | 0); rk.position.set(x, -.2, z); W.add(rk); const gl = new THREE.Group(); gl.position.set(x, .75, z); W.add(gl); gl.add(at(sph(.16, M(0xf5f5f5, { r: .8 }), 10), 0, 0, 0)); gl.add(at(sph(.09, M(0xf5f5f5, { r: .8 }), 10), .14, .1, 0)); gl.add(at(box(.08, .03, .03, M(0xffb300)), .25, .1, 0)); gulls.push(gl); }
    const wallStones = M(0x6f6a62, { r: 1 }); for (let x = -12; x < 6; x += 1.1) { const b = boulder(c, .45 + rr() * .2, wallStones, x * 9 | 0); b.position.set(x, .25, -9.9 - rr() * .3); W.add(b); }
    /* 바다의 갈매기호·고래바위·마을 불빛 */
    const boat = boatModel(c); boat.g.position.set(36, -9.6, -4); boat.g.rotation.y = .4; W.add(boat.g);
    const wr = whaleRock(c, rockM); wr.position.set(31, -10, -12); wr.rotation.y = .5; wr.scale.setScalar(1.3); W.add(wr);
    for (let i = 0; i < 9; i++) { const s = sprite(c, glowTex(c, '255,206,120'), 1.4 + rr(), .45); s.material.fog = false; s.position.set(42 + rr() * 14, -6 + rr() * 2, 34 + rr() * 10); W.add(s); }
    /* 안개 */
    const puffs = fogPuffs(c, 30, [-16, 16, -13, 13], { op: .24, s: 8, y1: 3.4 }); puffs.forEach(p => W.add(p));
    const hornPuffs = []; for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: fogBlobTex(c), color: 0xdfe6ec, transparent: true, opacity: 0, depthWrite: false })); s.scale.set(2, 2, 1); W.add(s); hornPuffs.push(s); }
    /* 부딪힘 */
    col(TWR.x, TWR.z, 3.6); col(HH.x, HH.z - 1.0, 1.75); col(HH.x, HH.z + 1.0, 1.75); col(10.4, 1.2, .3); col(10.0, 4.7, .35); col(7.4, 9.0, .35); col(2.0, 8.4, .7); col(4.9, 8.2, .5); col(4.2, -.6, .2); col(-4.0, -1.9, .3);
    /* 조사할 것 */
    const bkG = new THREE.Group(); bkG.position.set(-10.95, 0, 3.0); W.add(bkG); hit(c, bkG, .14, 2.2, 1.1, -.2, 1.1, 0); obj('back', bkG, [-9.9, 3.0], '관사 문', 1.8);
    obj('machine', mG, [4.95, -5.3], '기계실', 2.0);
    obj('parts', pG, [4.95, -3.75], '예비 부품함', 2.0);
    obj('tower', tdG, [TWR.x, -.95], '등대 탑 문', 1.9);
    obj('scope', scG, [9.3, 1.2], '쌍안경', 1.7);
    obj('rocksign', rsG, [8.85, 4.7], '바위 이야기 안내판', 1.8);
    obj('pathsign', psG, [7.4, 7.85], '바닷길 안내판', 1.8);
    obj('tin', tinG, [4.9, 6.95], '평평한 돌', 1.8);
    obj('buoy', buG, [-4.0, -.8], '구명 튜브', 1.6);
    return { P, W, camR: c.camera, fade, hh, ce, tw, tdOpen, tinM, flat, puffs, hornPuffs, seaT, flag, flagBase, gulls, boat, sea };
  },
  objects: {
    back(a) { if (busy2(a)) return; a.goRoom(0); },
    machine(a, sel) { if (busy2(a)) return; sel = T(sel); const r = a.refsOf(1);
      if (a.flag('machine')) { if (sel) { a.wrongItem(); return; } a.look('⚙️ 기계실 자동 점검표', `${boardSVG({ bulb: a.flag('bulbIn'), wound: a.flag('wound'), pattern: a.flag('pattern') })}<p class="small">무적은 안개가 걷힐 때까지 저절로 울려요.</p>`); return; }
      if (sel === 'mkey') { a.take('mkey'); a.setFlag('machine'); if (r) r.mo = 0; a.toast('철컥! 기계실 문이 열렸어요. 안에서 기계 소리가 웅웅…', 1800); setTimeout(() => { a.setFlag('machineSeen'); a.done('machine'); a.look('🌫️ 안개 괴물의 정체', `<p>문을 열자 발전기가 웅웅 돌고, 빨간 공기 통에서 굵은 관이 지붕 위로 올라가요. 지붕 위 ‘괴물’은… 커다란 <b>나팔</b>이었어요! 빨간 눈은 <b>경고등</b>이고요.</p><div class="paper" style="text-align:left">📣 <b>무적(안개 신호)</b>: 안개가 끼면 저절로 ‘부우우웅—’ 울려서, 불빛이 안 보이는 배에게도 “여기 섬이 있어요!” 하고 알려 줘요. 짙은 안개가 불빛은 가려도, <b>소리는 공기를 타고 멀리멀리</b> 퍼져 나가거든요.</div>${boardSVG({ bulb: false, wound: false, pattern: false })}<p>점검표를 보니 등대 꼭대기 <b>전구가 끊어지고</b>, <b>렌즈 모터가 멈추고</b>, <b>등질 설정이 지워졌대요</b>. 무적 소리만으로는 갈매기호가 고래바위를 피하기 어려워요!</p>`, 'machine'); }, 1300); return; }
      if (sel) { a.wrongItem(); return; }
      if (!a.flag('mSeen')) { a.setFlag('mSeen'); a.look('😱 안개 괴물?!', `<p>안개 속에 작은 하얀 건물이 있어요. 지붕 위에 <b>커다란 입</b>을 쩍 벌린 무언가가 바다 쪽을 보고 있고, 머리 위 <b>빨간 눈 두 개</b>가 번쩍번쩍!</p><p>“부우우웅—” 하고 울 때마다 땅이 웅웅 떨려요. 철문에는 자물쇠가 걸려 있고 파란 팻말에 ‘<b>기계실</b>’이라고 쓰여 있어요.</p>`); return; }
      a.toast('철문이 잠겨 있어요. 파란 팻말: ‘기계실’. 열쇠가 있어야 해요.', 2200); },
    parts(a, sel) { if (busy2(a)) return; sel = T(sel); if (!a.flag('machine')) { a.toast('기계실 문이 잠겨 있어서 안을 볼 수 없어요.', 1800); return; } if (a.flag('parts')) { a.toast('부품함은 비어 있어요.', 1400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '🧰 예비 부품함', intro: `<p>문 바로 안쪽 부품함에 ‘<b>예비 전구</b>’ 상자가 보여요. 뚜껑 자물쇠에 그림 네 개와 고르기 칸이 있고, 쪽지가 붙어 있어요.</p>${NOTE4}`, left: ['🔍 등대 렌즈', '🪜 바깥 난간', '🥾 등대지기 장화', '🛶 작은 배의 노'], right: ['나무', '유리', '고무', '쇠(금속)'], answer: [1, 3, 2, 0],
        no: '딸깍… 안 열려요. 물건마다 필요한 성질(빛이 통과·튼튼함·물이 안 샘·물에 뜸)을 다시 생각해 봐요.', ok: '딸깍! 부품함 뚜껑이 열렸어요.', onSolve: () => { a.setFlag('parts'); a.done('parts'); const r = a.refsOf(1); if (r) r.lidT = 0; a.give('bulb', '등대 렌즈 한가운데에 끼우는 커다란 전구예요.'); } }); },
    tower(a, sel) { if (busy2(a)) return; sel = T(sel);
      if (a.flag('tower')) { if (sel) { a.wrongItem(); return; } a.toast('빙글빙글 나선 계단을 올라가요…', 1200); a.goRoom(2); return; }
      if (sel === 'tkey') { a.take('tkey'); a.setFlag('tower'); a.done('tower'); a.toast('철컥! 탑 문이 열렸어요. 빙글빙글 나선 계단 136칸을 올라가요…', 2200); a.goRoom(2); return; }
      if (sel) { a.wrongItem(); return; } a.toast('빨간 철문이 잠겨 있어요. 커다란 열쇠 구멍… 문 위 팻말: ‘안개섬 등대 1912’.', 2400); },
    scope(a, sel) { if (busy2(a)) return; sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('scope'); a.look('🔭 쌍안경', `${scopeSVG('fog')}<p>안개 사이로 고깃배 <b>갈매기호</b>의 빨강·초록 불빛이 깜빡여요. 그 앞에 커다란 <b>고래바위</b>가 어렴풋이… 배가 바위 쪽으로 점점 다가가요! 얼른 등대 불을 켜야 해요.</p>`); },
    rocksign(a, sel) { if (busy2(a)) return; sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('rocksign'); a.look('🪨 안개섬 바위 이야기', `${rockSignSVG()}<div class="paper" style="text-align:left;line-height:1.75"><b>파도가 세게 부딪치는 바위 바닷가</b>: 오랜 시간 파도가 바위를 <b>깎아요</b>. 바위가 깎여 가파른 <b>절벽</b>이 되고, 약한 곳은 파여서 <b>동굴</b>이 돼요. 동굴이 뚫리면 <b>구멍 뚫린 바위</b>가 되지요. 고래바위도 이렇게 생겼어요!<br><b>물결이 잔잔한 바닷가</b>: 파도가 깎아 낸 모래·자갈·고운 흙이 옮겨져 <b>쌓여요</b>. 그래서 모래사장, 자갈 해변, 갯벌이 생겨요.</div>`, 'rocks'); },
    pathsign(a, sel) { if (busy2(a)) return; sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('pathsign'); a.look('🌊 바닷길 안내판', `${pathSignSVG()}<p>선착장 계단은 바닷물에 잠겨 있어요. 선생님이 말한 대로 <b>밤 11시</b>가 되어야 바닷길이 열려요.</p>`); },
    tin(a, sel) { if (busy2(a)) return; const r = a.refsOf(1);
      if (!a.flag('tinFound')) { if (sel === 'torch') { a.setFlag('tinFound'); if (r) r.tinT = 0; a.toast('손전등으로 비추니 돌 밑 틈에 녹슨 <b>깡통</b>이 숨어 있어요! 끙차, 꺼냈어요.', 2600); return; } if (sel) { a.wrongItem(); return; } a.toast(a.has('torch') ? '평평한 돌 밑에 틈이 있어요. 깜깜해서 안이 안 보여요. 🔦 손전등을 골라 비춰 봐요.' : '평평한 돌 밑에 틈이 있는데 깜깜해서 하나도 안 보여요.', 2400); return; }
      if (a.flag('tin')) { a.toast('빈 보물 깡통이에요.', 1400); return; } sel = T(sel); if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '🥫 꼬마 등대지기의 보물 깡통', intro: `<p>깡통 뚜껑에 그림 단추 여섯 개가 있어요.</p>${NOTE3}`, items: PICKROCK.map(([k, n]) => ({ k, n, svg: rockPic(k) })), need: ['a1', 'a2', 'a3'], ok: '딸깍! 깡통 뚜껑이 열렸어요.',
        onSolve: () => { a.setFlag('tin'); a.done('tin'); a.give('photoR', '가족사진의 오른쪽 반쪽이에요. 소지품에서 왼쪽 반쪽과 합쳐 봐요.'); setTimeout(() => a.look('🥫 보물 깡통 속', `${photoSVG('R')}<p>깡통 안에 <b>찢어진 사진 반쪽</b>과 쪽지가 들어 있어요.</p>${NOTE('내 사진 반쪽은 내 보물 깡통에, 아빠 사진 반쪽은 아빠 액자에 넣어 둘게요.<br>아빠가 밤새 등대 꼭대기에서 일해도, 두 쪽을 <b>맞대어 붙이면</b> 우리 가족은 늘 함께예요! 사진 뒷면도 꼭 보세요!')}`, 'tin'), 1300); } }); },
    buoy(a) { if (busy2(a)) return; a.toast('주황색 구명 튜브예요. 바다에 빠진 사람에게 던져 주는 거예요. 지금은 쓸 일이 없어요.', 2400); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.W) return;
    fogOn(r, a, 0x2b3540, 2.5, 30);
    photoCheck(a);
    driftPuffs(r.puffs, dt, tt, [-16, 16]);
    r.seaT.offset.x = (tt * .006) % 1; r.seaT.offset.y = (tt * .004) % 1;
    /* 무적: 16초마다 ‘부우우웅—’ */
    const cyc = (tt % 16) / 16, on = cyc < .14, k = on ? Math.sin(cyc / .14 * Math.PI) : 0; const hh = r.hh;
    hh.eyeM.forEach(m => m.emissiveIntensity = .5 + k * 2.2); hh.eyeGlow.forEach(s => s.material.opacity = .35 + k * .6); hh.eyeL.intensity = 1.2 + k * 3;
    hh.horn.scale.set(1 + k * .03, 1 + k * .05, 1 + k * .05); hh.hornG.position.y = HH.h + .55 + Math.sin(tt * 60) * .006 * k;
    if (on && !r.hornT) { r.hornT = 1; if (a.S && a.S.started) hornSound(a, 1); r.hp = 0; } if (!on) r.hornT = 0;
    if (r.hp !== undefined) { r.hp += dt; const dir = new a.THREE.Vector3(Math.cos(.56), 0, -Math.sin(.56)); r.hornPuffs.forEach((s, i) => { const u = r.hp - i * .18; if (u < 0 || u > 2.6) { s.material.opacity = 0; return; } s.position.set(HH.x + .3 + dir.x * (2.6 + u * 2.2), HH.h + .55 + u * .3, HH.z - .3 + dir.z * (2.6 + u * 2.2)); const sc = 1.4 + u * 1.6; s.scale.set(sc, sc * .7, 1); s.material.opacity = .32 * Math.sin(Math.min(1, u / 2.6) * Math.PI); }); }
    /* 기계실 문 */
    if (a.flag('machine') && r.mo === undefined) r.mo = 1; if (r.mo !== undefined && r.mo < 1) r.mo = Math.min(1, r.mo + dt / 1.2); const mo = r.mo ? sm(r.mo, 0, 1) : 0;
    hh.leaves.forEach((p, i) => p.rotation.y = (i ? 1 : -1) * mo * 1.9); hh.fly.rotation.x += dt * 18;
    if (a.flag('parts') && r.lidT === undefined) r.lidT = 2; if (r.lidT !== undefined && r.lidT < 2) r.lidT += dt; hh.lid.rotation.x = r.lidT !== undefined ? -sm(r.lidT, 0, .8) * 1.6 : 0;
    /* 보물 깡통 */
    if (a.flag('tinFound') && r.tinT === undefined) r.tinT = 2; if (r.tinT !== undefined && r.tinT < 2) r.tinT += dt; const tu = r.tinT !== undefined ? sm(r.tinT, 0, .8) : 0; r.flat.rotation.x = -tu * .35; r.flat.position.y = .12 + tu * .12; r.tinM.visible = tu > .2 && !a.flag('tin');
    r.tdOpen.visible = a.flag('tower');
    /* 깃발·갈매기·연기·배 */
    const fp = r.flag.geometry.attributes.position; for (let i = 0; i < fp.count; i++) { const x0 = r.flagBase[i * 3]; fp.setZ(i, Math.sin(tt * 5 + x0 * 5) * .08 * (x0 + .55)); } fp.needsUpdate = true;
    r.gulls.forEach((g, i) => g.rotation.y = Math.sin(tt * .5 + i) * .4);
    r.ce.smoke.forEach(s => { const u = (tt * .12 + s.userData.ph) % 1; s.position.set(-12.6 + u * 1.5, 5.9 + u * 3, 4.2 - u * .8); const sc = .8 + u * 2.2; s.scale.set(sc, sc, 1); s.material.opacity = .26 * Math.sin(u * Math.PI); });
    r.boat.g.position.x = 36 - Math.min(9, tt * .03); r.boat.g.position.y = -9.6 + Math.sin(tt * 1.3) * .12; r.boat.g.rotation.z = Math.sin(tt * 1.1) * .05;
  },
};
/* ===================== 방 3: 등대 꼭대기 등명실 + 바닷길 ===================== */
const LR = { R: 2.8, gal: 4.5, bound: 4.6, lensY: 1.62, lampY: 2.22, gap: .19 };
const SPX = 300; const ISL = { x: -TWR.x, y: -14.7, z: -TWR.z };
const QUIZ = [
  ['<b>1번.</b> 등대 계단은 모두 <b>136칸</b>이에요. 지금까지 <b>58칸</b>을 올라왔다면, 남은 계단은 몇 칸일까요?', ['78칸', '88칸', '122칸'], 0],
  ['<b>2번.</b> 등대 불빛처럼 <b>한 점에서 시작해서 한쪽으로 끝없이</b> 늘인 곧은 선을 무엇이라고 할까요?', ['선분', '직선', '반직선'], 2],
  ['<b>3번.</b> 안개가 아주 짙은 날, 불빛보다 더 멀리까지 배에게 “여기 섬이 있어요!” 하고 알려 줄 수 있는 것은?', ['🔊 소리', '👤 그림자', '👃 냄새'], 0],
];
const NOTE5 = NOTE('아빠! 태엽 손잡이는 내 보물 상자에 맡아 둘게요. <b>꼬마 등대지기 시험</b> 세 문제를 모두 맞혀야 꺼낼 수 있어요.<br>하나라도 틀리면 처음부터! 아빠, 힘내요! 💪');
function busy3(a) { const r = a.refsOf(2); return !!r && r.lt !== undefined; }
function bubbleTex(c, lines, w = 512, h = 220, col = '#1a237e') { return c.ctex(w, h, (g) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fffdf6'; g.strokeStyle = '#37474f'; g.lineWidth = 8; const r2 = 40, x0 = 8, y0 = 8, x1 = w - 8, y1 = h - 52; g.beginPath(); g.moveTo(x0 + r2, y0); g.arcTo(x1, y0, x1, y1, r2); g.arcTo(x1, y1, x0, y1, r2); g.lineTo(w / 2 + 26, y1); g.lineTo(w / 2, h - 8); g.lineTo(w / 2 - 26, y1); g.arcTo(x0, y1, x0, y0, r2); g.arcTo(x0, y0, x1, y0, r2); g.closePath(); g.fill(); g.stroke(); lines.forEach((t, i) => TXT(g, t, w / 2, (y1 + y0) / 2 + (i - (lines.length - 1) / 2) * 62, 52, col)); }); }
function skyNightDraw(g, w, h) { SEED = 404; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#060c1d'); gr.addColorStop(.3, '#0c1836'); gr.addColorStop(.47, '#1d2f55'); gr.addColorStop(.5, '#34476d'); gr.addColorStop(.53, '#16223a'); gr.addColorStop(1, '#0a1120'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { const y = rr() * h * .46, a2 = .3 + rr() * .7; g.fillStyle = `rgba(255,255,${220 + rr() * 35 | 0},${a2 * (1 - y / (h * .5) * .6)})`; const s = rr() < .06 ? 2.6 : 1.3; g.fillRect(rr() * w, y, s, s); }
  for (let i = 0; i < 12; i++) { const x = rr() * w, y = h * (.3 + rr() * .14), rx = 80 + rr() * 140; g.fillStyle = 'rgba(160,176,206,.10)'; g.beginPath(); g.ellipse(x, y, rx, rx * .12, 0, 0, 7); g.fill(); } }
function sandTex(c, rep, base) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(${shade(base, -40)},.35)`; g.lineWidth = 2; g.beginPath(); const y = rr() * h; g.moveTo(0, y); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x * .08 + i) * 3); g.stroke(); } for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${shade(base, (rr() - .5) * 70)},.6)`; g.fillRect(rr() * w, rr() * h, 2, 2); } }, rep); }
const room3 = {
  id: 'lantern', name: '등대 꼭대기 등명실',
  bounds: { type: 'circle', r: LR.bound },
  start: { x: 1.25, z: -1.55, yaw: 2.63 },
  bg: 0x2b3540, exposure: 1.3, models: [], decoys: ['scope3'],
  sparkY: { lamp: 2.25, panel: 1.6, box: 1.1, clock: 1.3, rail: 1.6 },
  intro: '헉헉… 136칸 나선 계단 끝, 등대 꼭대기 등명실이에요! 둥근 유리방 한가운데 커다란 렌즈가 멈춰 있어요. 유리창 밖은 온통 안개… 저 아래 어딘가에 갈매기호가 있어요.',
  hints: [
    '등명실에서 할 일은 세 가지예요: 렌즈 속 <b>전구 갈기</b>, <b>등질 조절판</b> 맞추기, <b>태엽</b> 감기. 태엽 손잡이는 슬이의 <b>보물 상자</b>에 있어요.',
    '예비 전구를 골라 렌즈를 눌러요. 등질은 <b>다시 붙인 가족사진 뒷면</b>을 봐요(1분 = 60초). 보물 상자는 꼬마 등대지기 시험 세 문제(계단 뺄셈·곧은 선·안개 속 신호)를 풀어요.',
    '등질: <b>하얀빛, 10초</b>(60초 ÷ 6 = 10초). 시험: <b>78칸</b>(136 − 58), <b>반직선</b>, <b>소리</b>. 태엽 손잡이를 골라 태엽 장치를 누르면 불이 켜져요!',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 2403;
    const P = scene; const W = new THREE.Group(); P.add(W);
    const hemi = new THREE.HemisphereLight(0x9fb0c8, 0x23272d, .7); P.add(hemi); const amb = new THREE.AmbientLight(0x56657e, .35); P.add(amb);
    const moon = new THREE.DirectionalLight(0xb8c6e0, .4); moon.position.set(-6, 10, 4); P.add(moon); P.add(moon.target);
    const fade = fader(c); P.add(fade);
    const { R, gal } = LR, G = LR.gap;
    const ironM = M(0x2c3a33, { r: .55, m: .35 }), redM = M(0xa32a22, { r: .55, m: .2 }), brassM = M(0xc9a227, { r: .35, m: .6 }), darkM = M(0x1f2327, { r: .6, m: .3 });
    /* 바닥·회랑 */
    const fl = new THREE.Mesh(new THREE.CircleGeometry(R, 48), M(0xffffff, { r: .6, m: .3, map: plateTex(c, [5, 5]) })); fl.rotation.x = -Math.PI / 2; W.add(fl);
    const gf = new THREE.Mesh(new THREE.RingGeometry(R, gal + .15, 64, 1), M(0xffffff, { r: .6, m: .3, map: grateTex(c, [24, 2]), side: THREE.DoubleSide })); gf.rotation.x = -Math.PI / 2; gf.position.y = -.01; W.add(gf);
    W.add(at(new THREE.Mesh(new THREE.CylinderGeometry(gal + .15, gal + .15, .22, 64, 1, true), redM), 0, -.12, 0));
    const tb = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 4.0, 14.5, 48, 1, true), M(0xf1efe8, { r: .85 })); tb.position.y = -7.5; W.add(tb);
    for (let i = 0; i < 16; i++) { const a2 = i / 16 * Math.PI * 2; const br = rod(c, [Math.sin(a2) * 3.3, -1.1, Math.cos(a2) * 3.3], [Math.sin(a2) * (gal + .05), -.2, Math.cos(a2) * (gal + .05)], .06, darkM); W.add(br); }
    /* 아랫벽(철판)·유리·창살·문 */
    const pm = new THREE.Mesh(new THREE.CylinderGeometry(R, R, .95, 56, 1, true, G, Math.PI * 2 - G * 2), M(0x8e2a20, { r: .55, m: .2, side: THREE.DoubleSide })); pm.position.y = .475; W.add(pm);
    const glM = new THREE.MeshStandardMaterial({ color: 0xcfe6ff, roughness: .08, metalness: .1, transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide });
    const gm = new THREE.Mesh(new THREE.CylinderGeometry(R - .02, R - .02, 1.1, 56, 1, true, G, Math.PI * 2 - G * 2), glM); gm.position.y = 1.5; W.add(gm);
    const gm2 = new THREE.Mesh(new THREE.CylinderGeometry(R - .02, R - .02, 1.0, 56, 1, true), glM); gm2.position.y = 2.55; W.add(gm2);
    for (let i = 0; i < 18; i++) { const a2 = i / 18 * Math.PI * 2 + .17; if (Math.abs(Math.sin(a2)) * R < .62 && Math.cos(a2) > 0) continue; W.add(at(cyl(.03, .03, 2.1, darkM, 5), Math.sin(a2) * R, 2.0, Math.cos(a2) * R)); }
    for (const y of [.95, 2.05, 3.03]) { const t = new THREE.Mesh(new THREE.TorusGeometry(R, .035, 6, 72), darkM); t.rotation.x = Math.PI / 2; t.position.y = y; W.add(t); }
    const doorL = new THREE.Group(); doorL.position.set(Math.sin(G) * R, 0, Math.cos(G) * R); doorL.rotation.y = 1.55; W.add(doorL); doorL.add(at(box(.04, 2.0, .95, M(0x8e2a20, { r: .5, m: .2 })), 0, 1.0, .48)); doorL.add(at(box(.02, .9, .7, glM), .01, 1.4, .48));
    /* 지붕 */
    const roofO = new THREE.Mesh(new THREE.SphereGeometry(R + .18, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2), redM); roofO.scale.y = .48; roofO.position.y = 3.05; W.add(roofO);
    const roofI = new THREE.Mesh(new THREE.SphereGeometry(R + .1, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2), M(0x3a3f45, { r: .8, side: THREE.BackSide })); roofI.scale.y = .46; roofI.position.y = 3.05; W.add(roofI);
    W.add(at(sph(.26, darkM, 14), 0, 4.55, 0)); W.add(at(cyl(.02, .02, 1.0, darkM, 4), 0, 5.1, 0));
    /* 바깥 난간 */
    for (let i = 0; i < 40; i++) { const a2 = i / 40 * Math.PI * 2; W.add(at(cyl(.025, .025, 1.05, redM, 5), Math.sin(a2) * gal, .52, Math.cos(a2) * gal)); }
    for (const y of [.55, 1.05]) { const t = new THREE.Mesh(new THREE.TorusGeometry(gal, y > 1 ? .04 : .025, 6, 96), redM); t.rotation.x = Math.PI / 2; t.position.y = y; W.add(t); }
    /* 받침대·렌즈 */
    W.add(at(cyl(.72, .82, .2, ironM, 24), 0, .1, 0)); W.add(at(cyl(.5, .62, 1.4, ironM, 24), 0, .9, 0)); W.add(at(cyl(.86, .86, .08, brassM, 32), 0, LR.lensY - .02, 0)); for (let i = 0; i < 6; i++) { const a2 = i / 6 * Math.PI * 2; W.add(rod(c, [Math.cos(a2) * .6, .2, Math.sin(a2) * .6], [Math.cos(a2) * .8, LR.lensY - .06, Math.sin(a2) * .8], .03, brassM)); }
    const lens = new THREE.Group(); lens.position.y = LR.lensY; W.add(lens);
    const lgM = new THREE.MeshStandardMaterial({ color: 0xd6ecff, roughness: .05, metalness: .25, transparent: true, opacity: .42, emissive: 0xfff2c8, emissiveIntensity: .02, side: THREE.DoubleSide, depthWrite: false });
    const ringM = new THREE.MeshStandardMaterial({ color: 0xeaf6ff, roughness: .05, metalness: .3, transparent: true, opacity: .55, emissive: 0xfff2c8, emissiveIntensity: .03 });
    for (let k = 0; k < 4; k++) { const pg = new THREE.Group(); pg.rotation.y = k * Math.PI / 2; lens.add(pg);
      pg.add(at(box(1.1, 1.2, .03, lgM), 0, .6, .56)); for (let i = 1; i <= 5; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(i * .1, .018, 6, 32), ringM); t.position.set(0, .6, .58); pg.add(t); } pg.add(at(sph(.07, ringM, 12), 0, .6, .58));
      for (const x of [-.55, .55]) pg.add(at(box(.03, 1.22, .03, brassM), x, .6, .56)); pg.add(at(box(1.12, .03, .03, brassM), 0, 1.2, .56)); pg.add(at(box(1.12, .03, .03, brassM), 0, 0, .56)); }
    for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.72 - i * .14, .05, 6, 36), ringM); t.rotation.x = Math.PI / 2; t.position.y = 1.26 + i * .1; lens.add(t); }
    lens.add(at(cyl(.12, .25, .22, brassM, 16), 0, 1.66, 0)); lens.add(at(sph(.07, brassM, 10), 0, 1.8, 0));
    const sock = at(cyl(.06, .08, .22, darkM, 12), 0, LR.lampY - LR.lensY - .2, 0); lens.add(sock);
    const oldBulb = at(sph(.1, M(0x2b2b2b, { r: .3, t: true, op: .8 }), 14), 0, LR.lampY - LR.lensY, 0); lens.add(oldBulb);
    const bulbM = M(0xfff8e1, { e: 0xfff2c0, ei: .15, r: .2 }); const bulb = at(sph(.12, bulbM, 16), 0, LR.lampY - LR.lensY, 0); bulb.visible = false; lens.add(bulb);
    const lampL = new THREE.PointLight(0xfff0c8, 0, 10, 1.25); lampL.position.y = LR.lampY; W.add(lampL);
    const lampGlow = sprite(c, glowTex(c, '255,244,200'), 1.4, 0); lampGlow.material.fog = false; lampGlow.position.y = LR.lampY; W.add(lampGlow);
    const beams = []; for (let k = 0; k < 4; k++) for (const [rad, op] of [[6.5, .13], [2.6, .2]]) { const b = beamCone(c, 62, rad, 0); b.userData.op = op; b.position.y = LR.lampY - LR.lensY; b.rotation.y = -k * Math.PI / 2 - Math.PI / 2; b.visible = false; lens.add(b); beams.push(b); }
    /* 태엽 장치 (받침대 남쪽) */
    const ckG = new THREE.Group(); ckG.position.set(0, 0, .66); W.add(ckG); ckG.add(at(box(.6, .55, .3, darkM), 0, .55, 0));
    const gears = [[-.14, .62, .2], [.14, .5, .14]].map(([x, y, rad]) => { const gg = new THREE.Group(); gg.position.set(x, y, .17); ckG.add(gg); gg.add(new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, .03, 18), brassM).rotateX(Math.PI / 2)); for (let i = 0; i < 12; i++) { const a2 = i / 12 * Math.PI * 2; gg.add(at(box(.035, .05, .03, brassM), Math.cos(a2) * (rad + .02), Math.sin(a2) * (rad + .02), 0)); } return gg; });
    ckG.add(at(cyl(.035, .035, .1, brassM, 10), .2, .7, .2).rotateX(Math.PI / 2));
    const crank = new THREE.Group(); crank.position.set(.2, .7, .26); crank.visible = false; ckG.add(crank); crank.add(at(box(.03, .26, .03, M(0x9e9e9e, { m: .6, r: .3 })), 0, -.12, 0)); crank.add(at(cyl(.035, .035, .12, M(0x6d4c41), 10), 0, -.25, .06).rotateX(Math.PI / 2));
    ckG.add(at(cyl(.012, .012, 1.0, darkM, 4), -.2, -.2, .02));
    /* 등질 조절판 */
    const cnG = new THREE.Group(); cnG.position.set(2.1, 0, .2); cnG.rotation.y = -Math.PI / 2; W.add(cnG); cnG.add(at(box(.7, .9, .4, darkM), 0, .45, 0));
    const cnTex = ctex(256, 160, (g, w, h) => { g.fillStyle = '#c9a227'; g.fillRect(0, 0, w, h); g.fillStyle = '#2e2a20'; g.fillRect(8, 8, w - 16, h - 16); TXT(g, '등질 조절판', w / 2, 30, 26, '#ffd54f'); for (const x of [72, 184]) { g.fillStyle = '#eee'; g.beginPath(); g.arc(x, 96, 34, 0, 7); g.fill(); g.strokeStyle = '#333'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 96); g.lineTo(x + 20, 76); g.stroke(); } });
    const cnP = new THREE.Mesh(new THREE.PlaneGeometry(.66, .42), M(0xffffff, { r: .6, map: cnTex })); cnP.position.set(0, .98, .05); cnP.rotation.x = -.5; cnG.add(cnP);
    const cnLamp = M(0x550000, { e: 0xff3020, ei: .8 }); cnG.add(at(sph(.04, cnLamp, 10), .28, 1.12, -.05));
    /* 슬이 보물 상자 */
    const bxG = new THREE.Group(); bxG.position.set(-2.1, 0, .45); bxG.rotation.y = Math.PI / 2; W.add(bxG); bxG.add(at(box(.5, .35, .5, M(0x6d4c41)), 0, .18, 0));
    const chestM = M(0xffffff, { r: .7, map: ctex(256, 160, (g, w, h) => { g.fillStyle = '#1e3a8a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd54f'; for (let i = 0; i < 9; i++) { const x = 20 + rr() * (w - 40), y = 20 + rr() * (h - 40), s2 = 8 + rr() * 8; g.beginPath(); for (let k = 0; k < 10; k++) { const a2 = k / 10 * Math.PI * 2 - Math.PI / 2, rad = k % 2 ? s2 * .45 : s2; g.lineTo(x + Math.cos(a2) * rad, y + Math.sin(a2) * rad); } g.fill(); } TXT(g, '☆슬이 보물☆', w / 2, h - 22, 28, '#fff'); }) });
    bxG.add(at(box(.46, .26, .32, chestM), 0, .5, 0)); const bxLid = new THREE.Group(); bxLid.position.set(0, .63, -.16); bxG.add(bxLid); bxLid.add(at(box(.48, .06, .34, M(0x1e3a8a)), 0, .03, .17)); bxG.add(at(box(.08, .08, .02, brassM), 0, .55, .17));
    /* 계단 뚜껑 */
    const htG = new THREE.Group(); htG.position.set(0, 0, -2.15); W.add(htG); htG.add(at(new THREE.Mesh(new THREE.CircleGeometry(.42, 24), new THREE.MeshBasicMaterial({ color: 0x050607 })).rotateX(-Math.PI / 2), 0, .012, 0));
    const hl = new THREE.Group(); hl.position.set(0, 0, -.42); hl.rotation.x = -1.35; htG.add(hl); hl.add(at(box(.8, .04, .8, ironM), 0, 0, .4));
    const HRL = Math.PI * 2 - 1.3, HR0 = Math.PI / 2 + .65; const hr = new THREE.Mesh(new THREE.TorusGeometry(.48, .025, 6, 24, HRL), brassM); hr.rotation.x = Math.PI / 2; hr.rotation.z = HR0; hr.position.y = .9; htG.add(hr); for (let i = 0; i < 4; i++) { const a2 = HR0 + i * HRL / 3; htG.add(at(cyl(.02, .02, .9, brassM, 5), Math.cos(a2) * .48, .45, Math.sin(a2) * .48)); }
    /* 비상등 (배터리) */
    const emG = new THREE.Group(); emG.position.set(-1.95, 1.0, -1.92); emG.rotation.y = Math.atan2(1.95, 1.92); W.add(emG); emG.add(at(box(.34, .2, .12, M(0x37474f, { r: .5 })), 0, .1, 0)); emG.add(at(box(.28, .1, .02, M(0xfff3d6, { e: 0xffd49a, ei: 1.4 })), 0, .1, .065));
    const emL = new THREE.PointLight(0xffd49a, 3.2, 6.5, 1.3); emL.position.set(-1.7, 1.3, -1.65); W.add(emL);
    /* 회랑의 망원경 (헛다리) */
    const tsG = new THREE.Group(); tsG.position.set(-4.12, 0, 1.25); W.add(tsG); for (let i = 0; i < 3; i++) { const a2 = i / 3 * Math.PI * 2; tsG.add(rod(c, [0, 1.1, 0], [Math.cos(a2) * .3, 0, Math.sin(a2) * .3], .015, darkM)); } const tube = at(cyl(.05, .07, .7, brassM, 12), 0, 1.2, 0); tube.rotation.z = Math.PI / 2 - .2; tsG.add(tube);
    const rlG = new THREE.Group(); rlG.position.set(4.4, 0, -.6); W.add(rlG); hit(c, rlG, .3, 1.1, 1.4, 0, .55, 0);
    /* 저 아래 섬·바다 */
    const isl = new THREE.Group(); isl.position.set(ISL.x, ISL.y, ISL.z); W.add(isl);
    const { geo: ig2 } = islandGeo(THREE); isl.add(new THREE.Mesh(ig2, M(0xffffff, { r: 1, map: ctex(GRD.w * 14, GRD.d * 14, groundDraw) })));
    const rockM = M(0xffffff, { r: .95, map: noiseTex(c, [2, 2], [92, 88, 82], 30, 2600, 4) });
    const { pts: ip2 } = islandGeo(THREE); for (let i = 0; i < ip2.length; i++) { const [x0, z0] = ip2[i], [x1, z1] = ip2[(i + 1) % ip2.length]; const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 3.5); for (let k = 0; k < n; k++) { const u = (k + .5) / n; const b = boulder(c, 2 + rr(), rockM, i * 5 + k); b.position.set((x0 + (x1 - x0) * u) * 1.06, -3.5 - rr() * 2, (z0 + (z1 - z0) * u) * 1.06); b.scale.y = 2.2; isl.add(b); } }
    const hh3 = hornHouse(c); hh3.g.position.set(HH.x, 0, HH.z); isl.add(hh3.g); hh3.leaves.forEach((p, i) => p.rotation.y = (i ? 1 : -1) * 1.9);
    const ce3 = cottageExt(c); isl.add(ce3.g);
    const seaT = seaTex(c, [19, 19]); const sea = new THREE.Mesh(new THREE.CircleGeometry(62, 72), M(0xffffff, { r: .35, m: .1, map: seaT })); sea.rotation.x = -Math.PI / 2; sea.position.y = -10; isl.add(sea);
    const wr = whaleRock(c, rockM); wr.position.set(36, -10, -14); wr.rotation.y = .5; wr.scale.setScalar(1.3); isl.add(wr);
    const boat = boatModel(c); boat.g.position.set(44, -9.6, -2); boat.g.rotation.y = 2.16; isl.add(boat.g);
    for (let i = 0; i < 12; i++) { const s = sprite(c, glowTex(c, '255,206,120'), 1.6 + rr(), .5); s.material.fog = false; s.position.set(40 + rr() * 16, -7 + rr() * 2, 30 + rr() * 12); isl.add(s); }
    const puffs = fogPuffs(c, 26, [-22, 22, -22, 22], { op: .22, s: 12, y0: -9, y1: 10 }); puffs.forEach(p => { if (Math.abs(p.position.z) < 8 && p.position.y > -3) p.position.y -= 6; W.add(p); });
    const nightT = ctex(2048, 1024, skyNightDraw); const sky3 = skySphere(c, nightT, 70); sky3.material.transparent = true; sky3.material.opacity = 0; sky3.material.toneMapped = false; sky3.visible = false; W.add(sky3);
    /* ----- 바닷길 (마지막 장면) ----- */
    const PZ = new THREE.Group(); PZ.position.x = SPX; PZ.visible = false; P.add(PZ);
    const skyG = new THREE.Group(); PZ.add(skyG); const skyS = skySphere(c, nightT, 55); skyS.material.toneMapped = false; skyG.add(skyS);
    const moonS = sprite(c, glowTex(c, '220,230,255'), 16, .55); moonS.material.fog = false; moonS.position.set(-34, 18, -30); skyG.add(moonS); const moonD = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), new THREE.MeshBasicMaterial({ color: 0xf4f6ff, fog: false, toneMapped: false })); moonD.position.set(-34, 18, -30); moonD.lookAt(SPX, 1.45, 0); skyG.add(moonD);
    const pzSea = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.MeshBasicMaterial({ map: seaTex(c, [50, 50], '#13264a') })); pzSea.rotation.x = -Math.PI / 2; pzSea.position.y = -.28; PZ.add(pzSea);
    const wet = new THREE.Mesh(new THREE.PlaneGeometry(13, 86), M(0xffffff, { r: .8, map: sandTex(c, [3, 20], [92, 86, 74]) })); wet.rotation.x = -Math.PI / 2; wet.position.set(0, -.12, -28); PZ.add(wet);
    const path = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 86), M(0xffffff, { r: .9, map: sandTex(c, [1, 22], [168, 154, 124]) })); path.rotation.x = -Math.PI / 2; path.position.set(0, 0, -28); PZ.add(path);
    for (let i = 0; i < 40; i++) { const side = rr() < .5 ? -1 : 1, x = side * (2.3 + rr() * 4), z = 10 - rr() * 74; const pool = new THREE.Mesh(new THREE.CircleGeometry(.4 + rr() * .8, 18), new THREE.MeshBasicMaterial({ color: 0x1d3356 })); pool.rotation.x = -Math.PI / 2; pool.scale.x = 1.4; pool.position.set(x, -.1, z); PZ.add(pool); }
    for (let i = 0; i < 70; i++) { const b = boulder(c, .12 + rr() * .25, rockM, 300 + i); b.position.set((rr() < .5 ? -1 : 1) * (1.9 + rr() * 4.5), -.05, 10 - rr() * 74); PZ.add(b); }
    for (let i = 0; i < 26; i++) { const sw = new THREE.Mesh(new THREE.CircleGeometry(.35 + rr() * .3, 7), M(0x2e4a2a, { r: 1 })); sw.rotation.x = -Math.PI / 2; sw.position.set((rr() < .5 ? -1 : 1) * (1.8 + rr() * 3), -.09, 10 - rr() * 74); PZ.add(sw); }
    for (let i = 0; i < 7; i++) { const st = new THREE.Mesh(new THREE.CircleGeometry(.13, 5), M(0xff7043, { r: .8 })); st.rotation.x = -Math.PI / 2; st.rotation.z = rr() * 3; st.position.set((i % 2 ? 1 : -1) * (1.3 + rr() * .5), .015, 3 - i * 4.5); PZ.add(st); }
    for (let z = 8; z > -62; z -= 6) for (const x of [-2.2, 2.2]) PZ.add(at(cyl(.06, .06, 1.8, M(((z / 6) | 0) % 2 ? 0xffffff : 0xc62828, { r: .6 }), 6), x, .9, z));
    const mound = new THREE.Mesh(new THREE.SphereGeometry(15, 32, 16), M(0xffffff, { r: 1, map: noiseTex(c, [6, 3], [56, 62, 58], 24, 2400, 3) })); mound.scale.set(1, .5, .8); mound.position.set(0, -1.5, 30); PZ.add(mound);
    const tw2 = towerModel(c, { H: 13, r0: 2.0, r1: 1.6 }); tw2.g.position.set(.8, 5.2, 26); PZ.add(tw2.g); tw2.glassM.emissiveIntensity = 1.6;
    const lt2 = new THREE.Group(); lt2.position.set(.8, 5.2 + tw2.lampY, 26); PZ.add(lt2); const g2 = sprite(c, glowTex(c, '255,246,210'), 7, .9); g2.material.fog = false; lt2.add(g2);
    const beams2 = []; for (let k = 0; k < 4; k++) { const b = beamCone(c, 70, 7, .32); b.rotation.y = k * Math.PI / 2; lt2.add(b); beams2.push(b); }
    for (let i = 0; i < 16; i++) { const a2 = -Math.PI * .9 + i / 15 * Math.PI * .8 - Math.PI * .05, rx = 14.2 + rr() * 1.4; const b = boulder(c, .5 + rr() * .9, rockM, 500 + i); b.position.set(Math.cos(a2) * rx, -.4, 30 + Math.sin(a2) * rx * .8); if (Math.abs(b.position.x) < 2.6) continue; PZ.add(b); }
    const hut = new THREE.Group(); hut.position.set(-6, 5.0, 28); PZ.add(hut); hut.add(at(box(3, 2, 2.4, M(0xd8d2c4)), 0, 1, 0)); hut.add(at(box(.5, .5, .05, M(0x2a2016, { e: 0xff9a40, ei: .9 })), .6, 1.2, -1.23));
    const shore = new THREE.Mesh(new THREE.SphereGeometry(40, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2), M(0x1b2430, { r: 1 })); shore.scale.set(2.2, .12, .5); shore.position.set(0, -.6, -82); PZ.add(shore);
    const shoreY = (x, z) => -.6 + 4.8 * Math.sqrt(Math.max(0, 1 - (x / 88) ** 2 - ((z + 82) / 20) ** 2)); const lampT = glowTex(c, '255,206,120'), lampT2 = glowTex(c, '255,240,200');
    for (let i = 0; i < 30; i++) { const s = sprite(c, rr() < .7 ? lampT : lampT2, .7 + rr() * 1.1, .85); s.material.fog = false; const x = -40 + rr() * 80, z = -64 - rr() * 9; s.position.set(x, shoreY(x, z) + .35, z); PZ.add(s); }
    /* 반 친구들과 선생님 */
    const crowd = []; const mkTorch = (p) => { const tg = new THREE.Group(); tg.position.set(0, -.5, 0); p.arms[0].add(tg); tg.add(at(cyl(.035, .03, .22, M(0x37474f, { m: .4, r: .4 }), 8), 0, -.08, .04)); const gl = sprite(c, glowTex(c, '255,246,210'), .9, .95); gl.material.fog = false; gl.position.set(0, -.22, .04); tg.add(gl); const bm = beamCone(c, 5, .9, .16); bm.rotation.z = -Math.PI / 2; bm.position.set(0, -.2, .04); tg.add(bm); return { gl, bm }; };
    const teacher = person(c, { top: 0x3949ab, bot: 0x37474f, hair: 0x231a14, bob: true, skirt: 0x455a64, shoe: 0x5d4037, sock: 0x37474f }); teacher.g.position.set(0, 0, -24); PZ.add(teacher.g);
    const starPin = new THREE.Mesh(new THREE.CircleGeometry(.06, 5), new THREE.MeshBasicMaterial({ color: 0xffd600, side: THREE.DoubleSide, toneMapped: false })); starPin.position.set(.12, .12, .1); starPin.rotation.y = .6; teacher.head.add(starPin); const pinGlow = sprite(c, glowTex(c, '255,230,90'), .25, .8); pinGlow.material.fog = false; pinGlow.position.set(.12, .12, .1); teacher.head.add(pinGlow);
    const tT = mkTorch(teacher); crowd.push({ p: teacher, x: 0, z0: -24, z1: -5.8, t: tT });
    const kidSpec = [[-1.0, 1.6, 0xe53935, 0x1565c0, 1], [1.1, 1.4, 0x43a047, 0x37474f, 0], [-.4, 3.0, 0xfdd835, 0x5d4037, 1], [.8, 3.2, 0x8e24aa, 0x263238, 0], [-1.3, 4.4, 0x00acc1, 0x455a64, 0], [.3, 4.8, 0xff7043, 0x1a237e, 1], [1.4, 5.0, 0x6d4c41, 0x37474f, 0]];
    kidSpec.forEach(([x, dz, top, bot, girl], i) => { const k = person(c, { s: .78, top, bot, hair: 0x2a1e16, bob: !!girl, pony: girl && i % 2 ? 0xe91e63 : undefined }); k.g.position.set(x, 0, -24 - dz); PZ.add(k.g); crowd.push({ p: k, x, z0: -24 - dz, z1: -5.8 - dz, t: mkTorch(k) }); });
    const bubT = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTex(c, ['잘했어,', '꼬마 등대지기!']), transparent: true, opacity: 0, depthWrite: false, fog: false })); bubT.scale.set(2.0, .86, 1); PZ.add(bubT);
    const bubK = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTex(c, ['우와! 등대 불,', '네가 켰어?'], 512, 220, '#b71c1c'), transparent: true, opacity: 0, depthWrite: false, fog: false })); bubK.scale.set(2.4, 1.03, 1); PZ.add(bubK);
    /* 부딪힘: 유리벽(문 자리 빼고)·받침대·뚜껑·조절판·상자 */
    for (let a2 = 0; a2 < Math.PI * 2; a2 += .11) { const x = Math.sin(a2) * R, z = Math.cos(a2) * R; if (Math.abs(x) < .8 && z > 0) continue; col(x, z, .2); }
    col(0, 0, .75); col(0, -2.15, .3); col(.85, 2.76, .2); col(1.25, 2.77, .2); col(2.1, .2, .32); col(-2.1, .45, .32); col(-4.12, 1.25, .25);
    /* 조사할 것 */
    obj('back', htG, [0, -1.42], '계단 뚜껑', 1.6);
    obj('lamp', lens, [-1.15, -.75], '커다란 렌즈', 1.8);
    obj('panel', cnG, [1.4, .15], '등질 조절판', 1.7);
    obj('box', bxG, [-1.4, .3], '슬이 보물 상자', 1.7);
    obj('clock', ckG, [0, 1.5], '태엽 장치', 1.7);
    obj('rail', rlG, [3.7, -.6], '바깥 난간', 1.8);
    obj('scope3', tsG, [-3.6, 1.0], '망원경', 1.6);
    return { P, W, sky3, camR: c.camera, fade, lens, bulb, bulbM, oldBulb, lampL, lampGlow, beams, lgM, ringM, gears, crank, cnLamp, bxLid, puffs, seaT, boat, hh3, isl, PZ, skyG, beams2, lt2, crowd, bubT, bubK, teacher, hemi, amb, moon, doorL };
  },
  objects: {
    back(a) { if (busy3(a)) return; a.goRoom(1); },
    lamp(a, sel) { if (busy3(a)) return; sel = T(sel); const r = a.refsOf(2);
      if (a.flag('bulbIn')) { if (sel) { a.wrongItem(); return; } a.toast('새 전구가 렌즈 한가운데 끼워져 있어요.', 1600); return; }
      if (sel === 'bulb') { a.take('bulb'); a.setFlag('bulbIn'); a.done('lamp'); a.toast('까맣게 탄 전구를 빼고, 새 전구를 돌려 끼웠어요. 딸깍!', 2400); return; }
      if (sel) { a.wrongItem(); return; }
      a.look('💡 커다란 렌즈', `<p>내 키만 한 유리 렌즈예요! 동그란 고리 무늬 유리판 <b>네 장</b>이 네모나게 둘러싸고 있어요. 렌즈가 빙글 돌면 빛이 네 줄기의 빛 기둥이 되어 멀리멀리 뻗어 나가요.</p><p>그런데 한가운데 전구가 <b>까맣게 타서</b> 필라멘트가 끊어졌어요. 새 전구로 갈아야 해요.</p>`); },
    panel(a, sel) { if (busy3(a)) return; sel = T(sel); if (a.flag('pattern')) { a.toast('등질이 ‘하얀빛 · 10초에 한 번’으로 맞춰져 있어요.', 1800); return; } if (sel && sel !== 'photo') { a.wrongItem(); return; }
      a.lock({ type: 'dial', title: '🎛️ 등질 조절판', intro: `<p>등대마다 불빛 색과 반짝이는 간격(<b>등질</b>)이 달라요. 그래서 배는 반짝임만 보고도 어느 등대인지 알아요. 폭풍 때문에 지워진 우리 등대의 등질을 다시 맞춰요.</p><p class="small">불빛 색, 그리고 ‘몇 초에 한 번’ 반짝일지 골라요.</p>${a.has('photo') ? '<p class="small">📷 가족사진 뒷면: 하얀빛! 1분 동안 6번! 반짝 사이는 언제나 똑같이!</p>' : '<p class="small">우리 등대 등질이 적힌 곳이 어딘가 있을 거예요.</p>'}`,
        wheels: [['빨간빛', '초록빛', '하얀빛', '노란빛'], ['2초', '3초', '4초', '5초', '6초', '8초', '10초', '12초', '15초', '20초']], answer: ['하얀빛', '10초'],
        no: '삐— 우리 등대 등질이 아니에요. 1분은 60초! 60초 동안 똑같은 간격으로 6번 반짝이려면 몇 초에 한 번일까요?', ok: '띠링! 등질이 맞춰졌어요.', onSolve: () => { a.setFlag('pattern'); a.done('panel'); } }); },
    box(a, sel) { if (busy3(a)) return; sel = T(sel); if (a.flag('box')) { a.toast('빈 보물 상자예요. 바닥에 ‘합격!’ 도장이 찍혀 있어요.', 1800); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '📦 꼬마 등대지기 시험', intro: `<p>별무늬 상자 뚜껑에 시험지가 붙어 있어요.</p>${NOTE5}`, qs: QUIZ, ok: '딩동댕! 꼬마 등대지기 시험 합격! 상자가 열렸어요.',
        onSolve: () => { a.setFlag('box'); a.done('box'); const r = a.refsOf(2); if (r) r.bxT = 0; a.give('crank', '렌즈를 돌리는 태엽을 감는 손잡이예요.'); } }); },
    clock(a, sel) { if (busy3(a)) return; sel = T(sel); if (a.flag('wound')) return;
      if (sel === 'crank') { if (!a.flag('bulbIn')) { a.toast('태엽을 감기 전에, 렌즈 속 까맣게 탄 전구부터 갈아야 해요.', 2400); return; } if (!a.flag('pattern')) { a.toast('등질 조절판을 먼저 맞춰요. 엉뚱한 규칙으로 반짝이면 배가 어느 등대인지 헷갈려요!', 2800); return; }
        a.take('crank'); a.setFlag('wound'); a.done('clock'); const r = a.refsOf(2); if (r) r.lt = 0; return; }
      if (sel) { a.wrongItem(); return; } a.toast(a.has('crank') ? '렌즈를 돌리는 태엽 장치예요. 🔧 태엽 손잡이를 골라 끼워 감아요.' : '렌즈를 돌리는 옛날 태엽 장치예요. 손잡이 끼우는 구멍만 있고, 손잡이가 없어요.', 2400); },
    rail(a, sel) { if (busy3(a)) return; sel = T(sel); if (sel) { a.wrongItem(); return; } a.done('rail'); a.look('🌫️ 바깥 난간', `${scopeSVG('fog')}<p>찬 바닷바람이 불어요. 저 아래 기계실 지붕의 빨간 눈이 깜빡이고, 멀리 안개 속에서 <b>갈매기호</b>의 빨강·초록 불빛이 고래바위 쪽으로 다가가요. 서둘러요!</p>`); },
    scope3(a) { if (busy3(a)) return; a.toast('망원경으로 봐도 하얀 안개뿐이에요.', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.W) return; const S = a.S, THREE = a.THREE;
    const fog = fogOn(r, a, 0x2b3540, 3.5, 34); photoCheck(a);
    driftPuffs(r.puffs, dt, tt, [-18, 18]); r.seaT.offset.x = (tt * .005) % 1;
    const bulbIn = a.flag('bulbIn'); r.bulb.visible = bulbIn; r.oldBulb.visible = !bulbIn;
    r.cnLamp.emissive.set(a.flag('pattern') ? 0x20ff60 : 0xff3020);
    if (a.flag('box') && r.bxT === undefined) r.bxT = 2; if (r.bxT !== undefined && r.bxT < 2) r.bxT += dt; r.bxLid.rotation.x = r.bxT !== undefined ? -sm(r.bxT, 0, .8) * 1.7 : 0;
    const hc = (tt % 16) / 16, hk = hc < .14 ? Math.sin(hc / .14 * Math.PI) : 0; r.hh3.eyeM.forEach(m => m.emissiveIntensity = .5 + hk * 2.2); r.hh3.eyeGlow.forEach(s => s.material.opacity = .35 + hk * .6);
    if (hk > 0 && !r.hornT && !(r.lt > 4.4)) { r.hornT = 1; if (S && S.started) hornSound(a, .7); } if (!hk) r.hornT = 0;
    if (a.flag('wound') && r.lt === undefined) r.lt = 0;
    if (r.lt === undefined) { const d = Math.min(5, tt * .02); r.boat.g.position.set(44 - .55 * d, -9.6 + Math.sin(tt * 1.3) * .12, -2 - .83 * d); return; }
    /* ---------- 불이 켜지고 바닷길로 ---------- */
    r.lt += dt; const e = r.lt, C = r.camR; heroesOf(r).forEach(h => h.visible = false);
    if (!r.cam0) { const ok = S && typeof S.x === 'number'; r.cam0 = { x: ok ? S.x : .95, z: ok ? S.z : -1.0, yaw: ok ? S.yaw : 2.38, pitch: ok ? (S.pitch || 0) : 0 }; const c0 = r.cam0; r.curve = new THREE.CatmullRomCurve3([new THREE.Vector3(c0.x, 0, c0.z), new THREE.Vector3(.5, 0, 1.9), new THREE.Vector3(.15, 0, 3.6), new THREE.Vector3(2.9, 0, 3.05), new THREE.Vector3(4.15, 0, 1.2)]); }
    if (S && typeof S.x === 'number') { S.x = .95; S.z = -1.0; }
    const on = sm(e, .5, 1.4), spin = sm(e, .4, 3.2); r.lampL.intensity = on * 13; r.bulbM.emissiveIntensity = .15 + on * 3; r.lampGlow.material.opacity = on * .95; r.lampGlow.scale.setScalar(1.4 + on * 1.6);
    r.lgM.emissiveIntensity = .02 + on * .35; r.ringM.emissiveIntensity = .03 + on * .5;
    r.lensA = (r.lensA || 0) + dt * spin * (Math.PI * 2 / 40) * 6; r.lens.rotation.y = r.lensA;
    r.beams.forEach(b => { b.visible = on > .05; b.material.opacity = b.userData.op * sm(e, 1.0, 2.2); });
    r.gears.forEach((g, i) => g.rotation.z += dt * spin * (i ? -3 : 2)); r.crank.visible = e < 10.5; r.crank.rotation.z = -e * 5 * (1 - sm(e, 2, 3));
    const th = sm(e, 3.8, 7.6); if (fog && e < 10.5) { fog.near = 3.5 + th * 12; fog.far = 34 + th * 44; if (!r.fc0) { r.fc0 = new THREE.Color(0x2b3540); r.fc1 = new THREE.Color(0x131d33); } fog.color.lerpColors(r.fc0, r.fc1, th); } r.sky3.material.opacity = th; r.sky3.visible = th > .002; r.puffs.forEach(p => p.material.opacity *= 1 - th * .85);
    if (r.bx0 === undefined) { r.bx0 = r.boat.g.position.x; r.bz0 = r.boat.g.position.z; } const tt2 = sm(e, 5.0, 10.0); r.boat.g.rotation.y = 2.16 - tt2 * 2.4; r.boat.g.position.x = r.bx0 + tt2 * 6; r.boat.g.position.z = r.bz0 + tt2 * 5; r.boat.g.position.y = -9.6 + Math.sin(tt * 1.3) * .12;
    if (e > 6 && !r.radT) { r.radT = 1; a.toast('📻 갈매기호: “보인다! 안개섬 등대 불빛이다! 하얀빛, 10초에 한 번… 틀림없어! 고래바위를 피해서 돌아갈게. 고맙다, 꼬마 등대지기!”', 4200); }
    let cam;
    if (e < 10.5) {
      const c0 = r.cam0; const toLens = yawTo(-c0.x, -c0.z);
      if (e < 1.4) { const u = sm(e, 0, 1.2); cam = { x: c0.x, z: c0.z, yaw: lerpA2(c0.yaw, toLens, u), pitch: c0.pitch + (.34 - c0.pitch) * u }; }
      else if (e < 4.4) { const u = sm(e, 1.4, 4.4), p = r.curve.getPoint(u), p2 = r.curve.getPoint(Math.min(1, u + .04)); const dy = yawTo(p2.x - p.x, p2.z - p.z); const boatY = yawTo(r.boat.g.position.x + ISL.x - p.x, r.boat.g.position.z + ISL.z - p.z); cam = { x: p.x, z: p.z, yaw: lerpA2(lerpA2(toLens, dy, sm(e, 1.4, 2.0)), boatY, sm(e, 3.4, 4.4)), pitch: .34 - .34 * sm(e, 1.4, 2.4) - .42 * sm(e, 3.0, 4.4) }; }
      else { const p = r.curve.getPoint(1); const boatY = yawTo(r.boat.g.position.x + ISL.x - p.x, r.boat.g.position.z + ISL.z - p.z); cam = { x: p.x, z: p.z, yaw: boatY, pitch: -.42 - .03 * Math.sin(e) }; }
      cam.y = 1.45 + .15 * sm(e, 2.4, 4.4); fadeTo(r, sm(e, 9.5, 10.5));
    } else {
      const e2 = e - 10.5; if (!r.pz) { r.pz = 1; r.W.visible = false; r.PZ.visible = true; r.hemi.intensity = .45; r.amb.intensity = .25; r.moon.intensity = .7; if (fog) { fog.color.set(0x0f1a2e); fog.near = 30; fog.far = 160; } a.toast('…두 시간 뒤, 밤 11시. 바닷물이 쭉 빠지고 안개도 걷혔어요!', 3400); }
      fadeTo(r, 1 - sm(e2, .2, 1.4));
      const walk = sm(e2, 4.2, 9.2); const z = 4.0 - walk * 7.0; let yaw, pitch;
      if (e2 < 2.4) { yaw = Math.PI; pitch = .2; } else { const u = sm(e2, 2.4, 4.4); yaw = Math.PI * (1 - u); pitch = .2 - .24 * u; }
      cam = { x: SPX, z, yaw, pitch, y: 1.45 + Math.sin(e2 * 8) * .02 * (walk > 0 && walk < 1 ? 1 : 0) };
      r.skyG.position.set(0, 0, z);
      r.lt2.rotation.y = e * .9;
      r.crowd.forEach((m, i) => { const u = sm(e2, 3.0, 8.8); m.p.g.position.z = m.z0 + (m.z1 - m.z0) * u; const wk = u > 0 && u < 1; m.p.inner.position.y = wk ? Math.abs(Math.sin(e2 * 7 + i)) * .04 : 0; m.p.arms[1].rotation.x = wk ? Math.sin(e2 * 7 + i) * .5 : 0; m.p.arms[0].rotation.x = -1.0 - (i === 0 ? .5 * sm(e2, 9.2, 9.5) : 0); });
      const t0 = r.crowd[0]; const blink = e2 > 9.5 && e2 < 10.8 && ((e2 - 9.5) % .44) < .22; t0.t.gl.material.opacity = blink ? 1 : e2 > 9.5 && e2 < 10.8 ? .15 : .9; t0.t.gl.scale.setScalar(blink ? 2.2 : .9);
      r.bubT.position.set(0, 2.55, t0.p.g.position.z); r.bubT.material.opacity = sm(e2, 10.9, 11.3); r.bubK.position.set(-2.2, 2.0, r.crowd[1].p.g.position.z); r.bubK.material.opacity = sm(e2, 11.6, 12.0);
      if (e2 > 13.6 && !r.won) { r.won = 1; a.win(); }
    }
    r.cam = cam; if (C) { C.position.set(cam.x, cam.y, cam.z); C.rotation.set(cam.pitch, cam.yaw, 0); }
  },
};
function lerpA2(a0, a1, u) { let d = a1 - a0; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a0 + d * u; }

export default {
  id: 'g3-lighthouse-3d', title: '등대섬의 안개 괴물', emoji: '🌊', subtitle: '3학년 · 수학 · 과학 · 국어', grade: 3, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#0f1a2e', panel: 'rgba(16,28,48,.93)', box1: '#c62828', box2: '#8e1b1b', line: 'rgba(255,213,79,.45)' },
  story: '<p>우리 반 바닷가 캠프 날! 늘 <b>노란 별 머리핀</b>을 꽂는 담임 <b>윤 선생님</b>을 따라, 썰물 때만 열리는 <b>바닷길</b>을 건너 작은 <b>안개섬</b>의 옛 등대에 왔어요. 선생님은 등대를 올려다보며 한참 말이 없으셨어요.</p><p>섬 할머니가 겁을 줬어요. “안개가 끼는 밤이면 이 섬에서 <b>‘부우우웅—’</b> 우는 <b>안개 괴물</b>이 나온단다. 빨간 눈이 번쩍번쩍하지.”</p><p>등대지기 관사 전시관을 구경하다 푹신한 소파에서 깜빡 잠이 들었는데… 눈을 떠 보니 밤이에요! 짙은 안개, 물에 잠긴 바닷길, 깜깜한 등대. 무전기에서 다급한 목소리가 들려요. 등대 불을 다시 켜서 배를 지켜 줘요!</p><p class="small">물건을 찾으면 소지품에서 골라 써요. 소지품 두 개를 차례로 누르면 <b>합칠</b> 수도 있어요. 🔦 손전등을 고르면 깜깜한 곳을 비춰 볼 수 있어요. 막히면 💡 힌트!</p>',
  winText: '<p>불빛이 돌아오자 <b>갈매기호</b>는 고래바위를 피해 무사히 항구로 돌아갔어요. 밤 11시, 물이 빠진 바닷길 저편에서 손전등 불빛들이 다가왔어요. 맨 앞에서 손전등을 세 번 깜빡인 사람은… <b>노란 별 머리핀</b>의 윤 선생님!</p><p>‘<b>안개 괴물</b>’의 정체는 안개 낀 날 배에게 섬이 여기 있다고 알려 주는 <b>무적(안개 신호기)</b> 소리였어요. 빨간 눈은 그 지붕의 경고등이었고요. 그리고 쪽지를 남긴 ‘꼬마 등대지기 ☆슬☆’은 25년 전 이 등대에 살던 3학년… 바로 <b>윤슬 선생님</b>이었어요!</p><p>다음 날 아침, 항구에서 갈매기호 선장님이 달려와 내 손을 꼭 잡았어요. “고맙다, 꼬마 등대지기!” 선장님은 바로 옛 등대지기, <b>선생님의 아버지</b>였대요. 🌊🗼✨</p>',
  titles: ['🏆 최고의 꼬마 등대지기', '🗼 안개섬의 불빛 지킴이', '🔦 손전등 탐정', '🌊 안개섬 손님'],
  items: {
    torch: { n: '손전등', e: '🔦', d: '고르면 앞을 환하게 비춰요. 깜깜한 곳, 침대 밑이나 돌 밑을 비춰 봐요.' },
    mkey: { n: '기계실 열쇠', e: '🗝️', d: '열쇠고리에 ‘기계실’이라고 쓰여 있어요. 마당의 빨간 눈 건물 문을 열 수 있을 것 같아요.' },
    tkey: { n: '등대 탑 열쇠', e: '🔑', d: '커다란 놋쇠 열쇠예요. 꼬리표: ‘등대 탑 (예비)’.' },
    photoL: { n: '사진 왼쪽 반쪽', e: '🖼️', d: '찢어진 가족사진 왼쪽 반쪽이에요. 모자를 쓴 등대지기 아저씨가 웃고 있어요.' },
    photoR: { n: '사진 오른쪽 반쪽', e: '🖼️', d: '가족사진 오른쪽 반쪽이에요. 노란 별 머리핀을 꽂은 여자아이가 웃고 있어요.' },
    photo: { n: '다시 붙인 가족사진', e: '📷', d: '뒷면: 우리 등대 불빛은 <b>하얀빛</b>! <b>1분 동안 6번</b> 반짝여요. 반짝과 반짝 사이는 언제나 <b>똑같아요</b>.' },
    bulb: { n: '예비 전구', e: '💡', d: '등대 렌즈 한가운데에 끼우는 커다란 전구예요.' },
    crank: { n: '태엽 손잡이', e: '🔧', d: '렌즈를 돌리는 태엽 장치에 끼워 감는 손잡이예요.' },
  },
  combos: [['photoL', 'photoR', 'photo', '찢어진 사진 반쪽 두 장을 맞대어 붙였어요! 📷 가족사진 완성! 뒷면에 무언가 쓰여 있어요.']],
  rooms: [room1, room2, room3],
};
