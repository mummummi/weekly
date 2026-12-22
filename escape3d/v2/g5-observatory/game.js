/* 5학년 「구름봉 천문대의 외눈 거인」 — 방 3개 (우주 전시관 ↔ 옥상 관측대·케이블카 승강장 ↔ 관측 돔. 옥상이 가운데, 모두 자유롭게 오가기 → 점검 곤돌라를 타고 구름 바다를 뚫고 내려가 탈출)
   여름 방학 별 캠프(8월 12일, 달 없는 밤). 해발 1,247 m 구름봉 천문대는 케이블카로만 오가요.
   소문: “구름봉 꼭대기 외눈 거인은 달 없는 밤이면 끼이이익 둥근 머리를 돌려 빨간 눈을 번쩍 떠. 그 눈에 찍히면… 별이 된대!”
   우주 전시관 우주 정거장 체험관 침낭에서 잠들었다 깨 보니 밤 10시 47분, 막차(10시 30분)는 떠났어요.
   우주 전시관(24×12 m, 높이 8 m. 서쪽 벽의 커다란 태양, 천장에 매단 행성 8개, 바닥 거리 띠, 북쪽 큰 창 너머 언덕 위 외눈 거인):
     내 가방(손전등, 활동지: 용돈 3,800원) / 행성 정보 키오스크(크기·거리 표, 지구 = 1) → 안내 데스크 서랍(match: 행성 수수께끼 → 화성·금성·토성) → 빨간 셀로판지
     손전등 + 셀로판지 = 빨간 손전등 → 별 관측 안내 포스터의 숨은 글씨(빨간 줄에 가린 파란 글씨) → 옥상 문 어림 퀴즈
     옥상 문(dial): 29명 ÷ 8명 → 올림 4대 · 3,800원 ÷ 1,000원 → 버림 3봉지 · 1,247 m → 백의 자리까지 반올림 1,200 → 2 ⇒ 4·3·2
   옥상 관측대와 케이블카 승강장(42×16 m 바깥. 은하수, 북서쪽 언덕 위 거인의 돔, 동쪽 지붕 아래 커다란 도르래 바퀴와 케이블, 발아래 구름 바다):
     건습구 습도계(건구 21 °C, 습구 18 °C → 차 3 °C) + 습도표 → 73 % → 돔 다리 문(number, 연구원의 규칙 “문 번호 = 지금 습도”)
     관측 돔(지름 8.6 m, 외눈 거인의 머리 = 자동 관측 돔. 빨간 눈 = 슬릿 사이 빨간 조명, 끼이익 = 돔 회전): 두 사진 깜빡여 보기(pick: 자리를 옮긴 천체 ㉢ 혜성·㉤ 소행성)
       → 새 천체 보고 → 관장님과 연결(점검 곤돌라 23:30, 행성 카드 셋, 북극성 아래 보관함) → 원격으로 서랍·보관함 잠금 풀림 → 금성 카드(5)
     카시오페이아자리로 북극성 찾기(북두칠성은 북서쪽 구름에 가림) → 북쪽 보관함 → 조종실 열쇠 (옆 보관함엔 명왕성 카드 헛다리)
     조종실: 기사님 딸 그림(W 모양 별자리) → 사물함(text: 카시오페이아) → 해왕성 카드(8) / 갈고리 장대 → 전시관 토성 고리 위 토성 카드(2)
     정지 장치(dial): 1,800 m ÷ 6분(360초) = 초속 5 m → 점검 곤돌라가 승강장에 멈춤 → 유령 승객 = 물주머니 인형 넷
     비상 운행 열쇠함(number, 마지막 메타): 태양에서 가까운 행성부터 금성 5 · 토성 2 · 해왕성 8 ⇒ 528 (명왕성은 행성이 아니에요) → 곤돌라 타고 출발
   탈출: 곤돌라가 승강장을 나서면 거인이 고개를 돌려 빨간 눈을 깜빡이며 배웅 → 구름 바다 속으로 → 구름 아래 마을 불빛과 하부 승강장의 선생님·친구들·관장님
   반전 ① 외눈 거인 = 자동 관측 돔(달 없는 밤에 슬릿을 열고 별을 따라 돎) ② 유령 케이블카 승객 = 시험용 물주머니 인형
   ③ “찍히면 별이 된다” = 거인의 눈(망원경)이 찍은 새 혜성에 내 이름이 붙어요 ④ 두고 간 까닭 = 내 모자를 쓴 우주복을 나로 셈
   교과: 과학(태양계 행성 크기·거리, 북극성 찾기·별자리, 행성과 별, 건습구 습도계·습도표, 구름, 속력) · 수학(어림하기: 올림·버림·반올림, 속력 계산) */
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
/* ===================== A26 공통: 하늘·산·구름 바다·외눈 거인(돔) ===================== */
const JUA = 'font-family="Jua, sans-serif"';
const D2R = Math.PI / 180;
/* 세계 좌표 = 옥상(방 2) 좌표. 북쪽 = −z, 동쪽 = +x. 옥상 바닥 y = 0 */
const HALL_OFF = { x: -8, y: -8.3, z: 0 };     // 전시관(방 1) 원점의 세계 위치
const DOME_OFF = { x: -24, y: 0, z: -20 };     // 관측 돔(방 3) 원점의 세계 위치
const RD = 4.4;                                 // 돔 반지름
const CLOUD_Y = -30;                            // 구름 바다 높이
const LAT = 37.5 * D2R, LST = 19.8;             // 8월 12일 밤 11시쯤의 하늘
/* ---------- 별 ---------- */
function altAz(raH, decD) { const H = (LST - raH) * 15 * D2R, d = decD * D2R; const sa = Math.sin(LAT) * Math.sin(d) + Math.cos(LAT) * Math.cos(d) * Math.cos(H); const alt = Math.asin(clamp(sa, -1, 1)); const az = Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(LAT) - Math.cos(d) * Math.cos(H) * Math.sin(LAT)); return [alt, (az + 2 * Math.PI) % (2 * Math.PI)]; }
const dirAA = (alt, az) => [Math.cos(alt) * Math.sin(az), Math.sin(alt), -Math.cos(alt) * Math.cos(az)];
function gal2eq(l, b) { const aG = 192.85948 * D2R, dG = 27.12825 * D2R, lN = 122.93192 * D2R; const L = l * D2R, B = b * D2R; const sd = Math.sin(dG) * Math.sin(B) + Math.cos(dG) * Math.cos(B) * Math.cos(lN - L); const y = Math.cos(B) * Math.sin(lN - L), x = Math.cos(dG) * Math.sin(B) - Math.sin(dG) * Math.cos(B) * Math.cos(lN - L); const ra = aG + Math.atan2(y, x); return [((ra / D2R / 15) % 24 + 24) % 24, Math.asin(sd) / D2R]; }
/* 북서쪽 구름 덩어리(북두칠성을 가림) */
const inCloudBank = (alt, az) => { const A = az / D2R, h = alt / D2R; return A > 300 && A < 349 && h < 31 + 4 * Math.sin((A - 300) / 49 * Math.PI * 3) ; };
/* [이름, 적경(시), 적위(도), 등급, 색] */
const STARS = [
  ['북극성', 2.5303, 89.2641, 1.98, '#fff4d6'], ['코카브', 14.8451, 74.1555, 2.08, '#ffc58a'], ['페르카드', 15.3456, 71.834, 3.0], ['', 17.5369, 86.5865, 4.3], ['', 16.7662, 82.0373, 4.2], ['', 15.7343, 77.7945, 4.3], ['', 16.2918, 75.7553, 4.9],
  ['카프', 0.153, 59.1498, 2.28], ['셰다르', 0.6751, 56.5373, 2.24, '#ffd2a0'], ['나비', 0.9451, 60.7167, 2.15], ['루크바', 1.4303, 60.2353, 2.68], ['세긴', 1.9066, 63.6701, 3.37],
  ['두베', 11.0621, 61.751, 1.79, '#ffd0a0'], ['메라크', 11.0307, 56.3824, 2.37], ['페크다', 11.8972, 53.6948, 2.44], ['메그레즈', 12.2571, 57.0326, 3.31], ['알리오트', 12.9005, 55.9598, 1.77], ['미자르', 13.3988, 54.9254, 2.27], ['알카이드', 13.7923, 49.3133, 1.86],
  ['직녀성', 18.6156, 38.7837, 0.03, '#dfe8ff'], ['', 18.8347, 33.3627, 3.5], ['', 18.9824, 32.6896, 3.25], ['', 18.7462, 37.6051, 4.3], ['', 18.9084, 36.8986, 4.3], ['', 18.7392, 39.67, 4.6],
  ['데네브', 20.6905, 45.2803, 1.25], ['사드르', 20.3705, 40.2567, 2.23, '#fff3dc'], ['', 20.7702, 33.9703, 2.48, '#ffe2b0'], ['', 19.7496, 45.1308, 2.87], ['알비레오', 19.512, 27.9597, 3.05, '#ffd27a'], ['', 21.2156, 30.2269, 3.2], ['', 19.9384, 35.0834, 3.9],
  ['견우성', 19.8464, 8.8683, 0.77, '#f6f4ff'], ['', 19.771, 10.6133, 2.72, '#ffd9a8'], ['', 19.9219, 6.4068, 3.71], ['', 19.4249, 3.1148, 3.36], ['', 19.1041, -4.8826, 3.44], ['', 19.0902, 13.8635, 2.99], ['', 20.1884, -.8215, 3.23],
  ['안타레스', 16.4901, -26.432, 1.06, '#ff8a5c'], ['', 16.0056, -22.6217, 2.29], ['', 16.0906, -19.8055, 2.62], ['', 15.9809, -26.1141, 2.89], ['', 16.3531, -25.5928, 2.88], ['', 16.598, -28.216, 2.82], ['', 16.8361, -34.2932, 2.29, '#ffd6a0'], ['', 16.8645, -38.0474, 3.0], ['', 16.9097, -42.362, 3.6], ['', 17.2026, -43.2392, 3.33], ['', 17.6219, -42.9978, 1.86], ['', 17.793, -40.127, 3.0], ['', 17.7081, -39.03, 2.39], ['샤울라', 17.5601, -37.1038, 1.62],
  ['', 18.4029, -34.3846, 1.85], ['', 18.9211, -26.2967, 2.05], ['', 19.0435, -29.8801, 2.6], ['', 18.3499, -29.8281, 2.7], ['', 18.4662, -25.4217, 2.8], ['', 18.0968, -30.4241, 2.98], ['', 18.7609, -26.9908, 3.17], ['', 19.1157, -27.6704, 3.3],
  ['아크투루스', 14.261, 19.1824, -.05, '#ffb870'], ['', 14.7498, 27.0742, 2.35, '#ffcf96'], ['', 13.9114, 18.3977, 2.68], ['', 14.5347, 38.3083, 3.03], ['', 15.0324, 40.3906, 3.5], ['', 15.2584, 33.3148, 3.47], ['', 15.5781, 26.7147, 2.23],
  ['', 16.5036, 21.4896, 2.78], ['', 16.6881, 31.6027, 2.81], ['', 17.2508, 36.8092, 3.16], ['', 16.7149, 38.9223, 3.48], ['', 17.0048, 30.9264, 3.92], ['', 17.2505, 24.8392, 3.14], ['', 17.5822, 12.56, 2.08], ['', 17.1729, -15.7249, 2.43],
  ['', .1398, 29.0904, 2.06], ['', 23.0629, 28.0828, 2.42, '#ffbf90'], ['', 23.0794, 15.2053, 2.48], ['', .2206, 15.1836, 2.83], ['', 21.7364, 9.875, 2.38, '#ffcf90'], ['', 1.1622, 35.6206, 2.05, '#ffc890'], ['', 2.065, 42.3297, 2.1, '#ffd9a0'],
  ['', 3.4054, 49.8612, 1.79], ['', 3.1361, 40.9556, 2.1], ['', 21.3096, 62.5856, 2.45], ['', 21.4777, 70.5607, 3.23], ['', 23.6558, 77.6323, 3.21], ['', 17.9434, 51.4889, 2.23, '#ffd0a0'], ['', 17.5072, 52.3014, 2.79], ['', 14.0731, 64.3758, 3.65], ['', 22.9608, -29.6222, 1.16],
  ['토성', .75, 1.5, .6, '#ffe6a8'],
];
function starTex(c) { return c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.18, 'rgba(255,255,255,.95)'); r.addColorStop(.42, 'rgba(255,255,255,.28)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }); }
/* 밝은 별 = 점(카메라를 따라다님) */
function starPoints(c, R = 60) {
  const { THREE } = c; const g = new THREE.Group(); const tex = starTex(c); const bins = [[-1, .6, 15], [.6, 1.4, 12], [1.4, 2.1, 9.5], [2.1, 2.7, 7.5], [2.7, 3.3, 6], [3.3, 5, 4.6]];
  const GUIDE = new Set(['북극성', '카프', '셰다르', '나비', '루크바', '세긴']); bins.push(['guide', 0, 11]);
  for (const [m0, m1, px] of bins) { const pos = [], col = []; for (const s of STARS) { if (m0 === 'guide' ? !GUIDE.has(s[0]) : (GUIDE.has(s[0]) || s[3] < m0 || s[3] >= m1)) continue; const [alt, az] = altAz(s[1], s[2]); if (alt < 1.5 * D2R || inCloudBank(alt, az)) continue; const d = dirAA(alt, az); pos.push(d[0] * R, d[1] * R, d[2] * R); const cc = new THREE.Color(s[4] || '#ffffff'); const k = s[3] > 3.3 && !GUIDE.has(s[0]) ? .75 : 1; col.push(cc.r * k, cc.g * k, cc.b * k); }
    if (!pos.length) continue; const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const p = new THREE.Points(geo, new THREE.PointsMaterial({ size: px, sizeAttenuation: false, map: tex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); p.renderOrder = -1; g.add(p); }
  return g;
}
/* 하늘 텍스처(정거원통): 밤하늘 그라데이션 + 은하수 + 희미한 별 + 북서쪽 구름 */
let SKYTEX = null;
function skyTexture(c) {
  if (SKYTEX) return SKYTEX;
  const W = 2048, H = 1024; SKYTEX = c.ctex(W, H, (g) => {
    const uvOf = (d) => { const th = Math.acos(clamp(d[1], -1, 1)); let ph = Math.atan2(d[2], -d[0]); if (ph < 0) ph += 2 * Math.PI; return [ph / (2 * Math.PI) * W, th / Math.PI * H, th]; };
    for (let y = 0; y < H; y++) { const alt = 90 - y / H * 180; let r, gg, b; if (alt > 0) { const k = Math.pow(1 - alt / 90, 2.2); r = 5 + 26 * k; gg = 9 + 30 * k; b = 22 + 44 * k; } else { const k = Math.min(1, -alt / 6); r = 31 - 6 * k; gg = 39 - 9 * k; b = 66 - 18 * k; } g.fillStyle = `rgb(${r | 0},${gg | 0},${b | 0})`; g.fillRect(0, y, W, 1); }
    const blob = (d, rad, fill) => { const [x, y, th] = uvOf(d); const ry = rad / Math.PI * H, sx = Math.min(8, 1 / Math.max(.12, Math.sin(th))); for (const ox of [0, -W, W]) { const cx = x + ox; if (cx + ry * sx < 0 || cx - ry * sx > W) continue; g.save(); g.translate(cx, y); g.scale(sx * W / (2 * H), 1); g.beginPath(); g.arc(0, 0, ry, 0, 7); g.fillStyle = fill(ry); g.fill(); g.restore(); } };
    const rg = (rgb, a) => (ry) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, ry); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(1, `rgba(${rgb},0)`); return q; };
    /* 지평선 가까이 마을 불빛이 구름에 비친 빛 */
    for (const [az, w, a] of [[150, 26, .22], [205, 18, .16], [100, 14, .12], [250, 16, .1]]) for (let k = -2; k <= 2; k++) blob(dirAA(2 * D2R, (az + k * w / 3) * D2R), 9 * D2R, rg('255,170,110', a * .5));
    /* 은하수 */
    SEED = 2601; g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 2600; i++) { const l = rr() * 360; const lc = ((l + 180) % 360) - 180; const bright = .35 + 1.25 * Math.exp(-Math.pow(lc / 32, 2)) + .55 * Math.exp(-Math.pow((l - 75) / 22, 2)) + .3 * Math.exp(-Math.pow((l - 120) / 25, 2)); const b = (rr() + rr() + rr() - 1.5) * 9 * (1 + .6 * Math.exp(-Math.pow(lc / 25, 2))); const [ra, de] = gal2eq(l, b); const [alt, az] = altAz(ra, de); if (alt < -.1) continue; const d = dirAA(alt, az); const tint = rr() < .25 ? '255,226,196' : '196,210,255'; blob(d, (1.2 + rr() * 3.2) * D2R, rg(tint, .035 * bright)); }
    for (let i = 0; i < 1500; i++) { const l = (rr() * 70 - 30 + 360) % 360, lc = ((l + 180) % 360) - 180; const b = (rr() + rr() - 1) * 6; const [ra, de] = gal2eq(l, b); const [alt, az] = altAz(ra, de); if (alt < -.1) continue; blob(dirAA(alt, az), (.6 + rr() * 1.5) * D2R, rg('255,236,214', .05 * Math.exp(-Math.pow(lc / 20, 2)))); }
    g.globalCompositeOperation = 'source-over';
    /* 검은 틈(은하수의 갈라진 띠) */
    for (let i = 0; i < 420; i++) { const l = 8 + rr() * 72, b = 1.6 + (rr() - .5) * 3.2 + (l < 30 ? 1.5 : 0); const [ra, de] = gal2eq(l, b); const [alt, az] = altAz(ra, de); if (alt < 0) continue; blob(dirAA(alt, az), (.9 + rr() * 1.6) * D2R, rg('6,10,22', .12)); }
    /* 희미한 별 */
    for (let i = 0; i < 9000; i++) { let d; if (i < 6000) { const u = rr() * 2 - 1, p = rr() * 2 * Math.PI; d = [Math.sqrt(1 - u * u) * Math.cos(p), u, Math.sqrt(1 - u * u) * Math.sin(p)]; } else { const [ra, de] = gal2eq(rr() * 360, (rr() + rr() - 1) * 10); const [alt, az] = altAz(ra, de); d = dirAA(alt, az); } if (d[1] < .01) continue; const [x, y, th] = uvOf(d); if (th < .06) continue; const m = rr(); const a = .25 + m * m * .65, s = .8 + m * 1.3; const sx = Math.min(6, 1 / Math.sin(th)); g.fillStyle = `rgba(${m > .8 ? '255,236,220' : '226,232,255'},${a})`; g.beginPath(); g.ellipse(x, y, s * sx * .5, s * .5, 0, 0, 7); g.fill(); }
    /* 밝은 별 자리 아래 작은 빛무리 */
    for (const s of STARS) { if (s[3] > 2.3) continue; const [alt, az] = altAz(s[1], s[2]); if (alt < 0) continue; blob(dirAA(alt, az), .9 * D2R, rg('220,230,255', .12)); }
    /* 북서쪽 구름 덩어리 */
    SEED = 77; for (let i = 0; i < 520; i++) { const A = 296 + rr() * 56, top = 30 + 4 * Math.sin((A - 300) / 49 * Math.PI * 3); const h = 2 + rr() * (top - 2); blob(dirAA(h * D2R, A * D2R), (2 + rr() * 5) * D2R, rg(rr() < .3 ? '40,44,62' : '22,26,42', .55)); }
    for (let i = 0; i < 90; i++) { const A = 300 + rr() * 48, top = 30 + 4 * Math.sin((A - 300) / 49 * Math.PI * 3); blob(dirAA((top - 1 + rr() * 2) * D2R, A * D2R), (1 + rr() * 2.5) * D2R, rg('70,74,98', .25)); }
  });
  SKYTEX.colorSpace = c.THREE.SRGBColorSpace; return SKYTEX;
}
/* 하늘 구 + 별 점: 카메라를 따라다니게 onFrame에서 skyFollow */
function skyDome(c) { const { THREE } = c; const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.SphereGeometry(70, 128, 64), new THREE.MeshBasicMaterial({ map: skyTexture(c), side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; g.add(m); g.add(starPoints(c)); return g; }
function skyFollow(sky, cam) { if (sky && cam) sky.position.copy(cam.position); }

/* ---------- 산(지형) ---------- */
const DOME_W = { x: DOME_OFF.x, z: DOME_OFF.z };
function terrainH(x, z) {
  const dD = Math.hypot(x - DOME_W.x, z - DOME_W.z), dH = Math.hypot(Math.max(0, Math.abs(x + 8) - 12), Math.max(0, Math.abs(z) - 6)), dS = Math.hypot(Math.max(0, Math.abs(x - 13) - 8), Math.max(0, Math.abs(z) - 8));
  const hD = -3.2 - .5 * Math.max(0, dD - 4.6) - .004 * dD * dD;
  const hH = -8.7 - .55 * dH - .006 * dH * dH;
  const hS = -4.6 - .62 * dS;
  const hC = x > 18 ? -4.6 - .56 * (x - 18) - .32 * Math.max(0, Math.abs(z) - 6) : -99;
  let h = Math.max(hD, hH, hS, hC, -76);
  h += Math.sin(x * .21 + z * .13) * .9 + Math.sin(x * .07 - z * .19) * 1.6 + Math.sin(x * .53 + z * .41) * .35;
  return h;
}
function terrainMesh(c, off, size = 300, seg = 150, cx = 40, cz = 0) {
  const { THREE, M } = c; const geo = new THREE.PlaneGeometry(size, size, seg, seg); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position; const cols = [];
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + cx, z = p.getZ(i) + cz; const h = terrainH(x, z); p.setXYZ(i, x - off.x, h - off.y, z - off.z); const k = clamp((h + 30) / 30, 0, 1); const rock = (Math.sin(x * 1.7) * Math.sin(z * 1.3) > .35) ? .18 : 0; cols.push(.13 + .07 * k + rock, .17 + .1 * k + rock * .8, .16 + .05 * k + rock); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals();
  const m = M(0xffffff, { r: .95 }); m.vertexColors = true; return new THREE.Mesh(geo, m);
}
/* 바위·풀·나무(산 위) */
function summitProps(c, off) {
  const { THREE, M, at } = c; const g = new THREE.Group(); SEED = 431; const rm = M(0x4d5560, { r: .95 }), gm = M(0x2f4a33, { r: .9 }), tm = M(0x1f3a28, { r: .9 });
  for (let i = 0; i < 70; i++) { const x = -60 + rr() * 140, z = -55 + rr() * 110; if (x > -22 && x < 23 && z > -9.5 && z < 9.5) continue; if (Math.hypot(x - DOME_W.x, z - DOME_W.z) < 6) continue; const h = terrainH(x, z); if (h < CLOUD_Y + 1) continue; const s = .6 + rr() * 1.8; const b = boulder(c, s, rm, i + 3); b.position.set(x - off.x, h - off.y + s * .2, z - off.z); g.add(b); }
  for (let i = 0; i < 60; i++) { const x = -60 + rr() * 140, z = -55 + rr() * 110; if (x > -22 && x < 23 && z > -9.5 && z < 9.5) continue; if (Math.hypot(x - DOME_W.x, z - DOME_W.z) < 7) continue; const h = terrainH(x, z); if (h < CLOUD_Y + 2) continue; const t = new THREE.Group(); const hh = 2.2 + rr() * 3; t.add(at(new THREE.Mesh(new THREE.ConeGeometry(hh * .32, hh, 7), tm), 0, hh * .62, 0)); t.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.08, .12, hh * .3, 5), M(0x3e2723)), 0, hh * .15, 0)); t.position.set(x - off.x, h - off.y, z - off.z); g.add(t); }
  for (let i = 0; i < 90; i++) { const x = -40 + rr() * 90, z = -40 + rr() * 80; if (x > -22 && x < 23 && z > -9.5 && z < 9.5) continue; const h = terrainH(x, z); if (h < CLOUD_Y + 1) continue; const t = new THREE.Mesh(new THREE.ConeGeometry(.35 + rr() * .3, .5 + rr() * .4, 5), gm); t.position.set(x - off.x, h - off.y + .2, z - off.z); g.add(t); }
  return flatten(c, g);
}
/* 구름 바다(카메라를 따라 움직이되 무늬는 땅에 고정) */
function cloudTex(c) { return c.ctex(512, 512, (g, w, h) => { g.fillStyle = '#8d95ad'; g.fillRect(0, 0, w, h); SEED = 919; for (let i = 0; i < 900; i++) { const x = rr() * w, y = rr() * h, r = 10 + rr() * 46; for (const ox of [0, -w, w]) for (const oy of [0, -h, h]) { const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); const v = rr() < .5 ? '205,212,232' : '96,104,128'; q.addColorStop(0, `rgba(${v},.22)`); q.addColorStop(1, `rgba(${v},0)`); g.fillStyle = q; g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2); } } }, [1, 1]); }
function cloudSea(c) {
  const { THREE } = c; const tex = cloudTex(c); tex.repeat.set(9, 9);
  const geo = new THREE.CircleGeometry(78, 48); geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, color: 0x6b7390, transparent: true, opacity: .97, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.renderOrder = 1;
  const glow = new THREE.Group(); for (const [x, z, s, a] of [[120, 45, 60, .3], [150, -30, 40, .22], [-40, 70, 46, .18], [60, 90, 40, .2], [-90, -20, 36, .12]]) { const sp = new THREE.Mesh(new THREE.CircleGeometry(s, 24), new THREE.MeshBasicMaterial({ map: glowTex(c, '255,160,90'), transparent: true, opacity: a, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); sp.rotation.x = -Math.PI / 2; sp.position.set(x, .2, z); glow.add(sp); }
  return { mesh: m, glow, tex };
}
function cloudFollow(cs, cam, off) { if (!cs || !cam) return; const wx = cam.position.x + off.x, wz = cam.position.z + off.z; cs.mesh.position.set(cam.position.x, CLOUD_Y - off.y, cam.position.z); cs.tex.offset.set(wx * 9 / 156, -wz * 9 / 156); cs.glow.position.set(-off.x, CLOUD_Y - off.y, -off.z); }

/* ---------- 외눈 거인 = 관측 돔 ---------- */
/* 돔이 바라보는 방위(라디안, 북쪽 0 → 동쪽 +). 12초마다 3.5초 동안 끼이이익 돌아요 */
const DOME_T = [64, 108, 152, 128, 92, 46];
function domeAz(tt) { const P = 12, k = Math.floor(tt / P), e = tt - k * P; const n = DOME_T.length; const a0 = DOME_T[((k - 1) % n + n) % n], a1 = DOME_T[k % n]; return (a0 + (a1 - a0) * sm(e, 0, 3.5)) * D2R; }
const domeMoving = tt => (tt % 12) < 3.5;
/* 반구 껍데기에서 슬릿(앞쪽 −z, 폭 w)을 뺀 것 */
function domeShellGeo(THREE, R, w, inside) {
  const src = new THREE.SphereGeometry(R, 72, 36, 0, Math.PI * 2, 0, Math.PI / 2).toNonIndexed(); const p = src.attributes.position, n = src.attributes.normal; const keep = [], kn = [];
  for (let i = 0; i < p.count; i += 3) { let cx = 0, cy = 0, cz = 0; for (let k = 0; k < 3; k++) { cx += p.getX(i + k); cy += p.getY(i + k); cz += p.getZ(i + k); } cx /= 3; cy /= 3; cz /= 3; if (Math.abs(cx) < w / 2 && cz < .9) continue; const order = inside ? [0, 2, 1] : [0, 1, 2]; for (const k of order) { keep.push(p.getX(i + k), p.getY(i + k), p.getZ(i + k)); kn.push(n.getX(i + k) * (inside ? -1 : 1), n.getY(i + k) * (inside ? -1 : 1), n.getZ(i + k) * (inside ? -1 : 1)); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(keep, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(kn, 3)); const uv = []; for (let i = 0; i < keep.length; i += 3) { const x = keep[i], y = keep[i + 1], z = keep[i + 2]; uv.push(Math.atan2(x, z) / (2 * Math.PI) + .5, Math.asin(clamp(y / R, -1, 1)) / (Math.PI / 2)); } geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return geo;
}
function domePanelTex(c) { return c.ctex(512, 256, (g, w, h) => { g.fillStyle = '#c9d0d8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 32; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.05)'; g.fillRect(i * w / 32, 0, w / 32, h); g.fillStyle = 'rgba(80,90,100,.5)'; g.fillRect(i * w / 32, 0, 2, h); } for (let j = 1; j < 6; j++) { g.fillStyle = 'rgba(80,90,100,.35)'; g.fillRect(0, j * h / 6, w, 2); } }); }
/* 바깥에서 본 거인: 바위 언덕 위 탑 + 돔 + 빨간 눈(슬릿) */
function giantExterior(c) {
  const { THREE, M, cyl, box, at } = c; const g = new THREE.Group(); const head = new THREE.Group(); head.position.y = 2.3; g.add(head);
  const wallM = M(0xe8ecef, { r: .6 }); g.add(at(cyl(RD + .05, RD + .25, 8.6, wallM, 40), 0, -2.0, 0));
  g.add(at(cyl(RD + .3, RD + .3, .25, M(0x90a4ae, { r: .5, m: .3 }), 40), 0, 2.25, 0));
  const shM = M(0xffffff, { r: .4, m: .35, map: domePanelTex(c) }); const shell = new THREE.Mesh(domeShellGeo(THREE, RD + .1, 1.5, false), shM); head.add(shell);
  const inM = new THREE.MeshBasicMaterial({ color: 0x5a0d0d, side: THREE.BackSide, fog: false }); head.add(new THREE.Mesh(new THREE.SphereGeometry(RD - .2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), inM));
  for (const s of [-1, 1]) for (let i = 0; i <= 12; i++) { const a = i / 12 * (Math.PI / 2 + .2); const y = Math.sin(a) * (RD + .14), zz = -Math.cos(a) * (RD + .14); if (zz > .9) continue; head.add(at(box(.12, .14, .5, M(0x78909c, { r: .5, m: .4 })), s * .8, y, zz)); }
  const tube = at(cyl(.3, .3, 2.6, M(0x263238, { r: .5 }), 14), 0, 1.4, -.9); tube.rotation.x = -.95; head.add(tube);
  const eye = sprite(c, glowTex(c, '255,40,30'), 4.2, .85); eye.position.set(0, 2.2, -RD + .3); head.add(eye);
  const eye2 = sprite(c, glowTex(c, '255,90,60'), 1.6, .9); eye2.position.set(0, 2.4, -RD + .1); head.add(eye2);
  const redL = new THREE.PointLight(0xff2a1a, 6, 14, 1.6); redL.position.set(0, 1.6, -RD + .8); head.add(redL);
  for (const [x, z, s] of [[2.5, 3.3, 3.2], [-3.4, 2.4, 2.6], [.4, -4.4, 2.9], [-4, -2, 2.4], [4.3, -1.2, 2.5]]) { const b = boulder(c, s, M(0x58606b, { r: .95 }), (x * 7 | 0) + 11); b.position.set(x * 1.15, -5.4 - s * .1, z * 1.15); g.add(b); }
  const winM = M(0x330a08, { e: 0xff3b2a, ei: .6 }); for (const a of [.6, 2.4, 4.2]) { const wnd = at(box(.5, .9, .1, winM), Math.sin(a) * (RD + .27), -.9, -Math.cos(a) * (RD + .27)); wnd.rotation.y = -a; g.add(wnd); }
  const dA = 135 * D2R, door = new THREE.Group(); door.position.set(Math.sin(dA) * (RD + .27), 0, -Math.cos(dA) * (RD + .27)); door.rotation.y = -dA + Math.PI; door.add(at(box(1.3, 2.2, .12, M(0x455a64, { r: .6, m: .3 })), 0, 1.1, 0)); door.add(at(box(.5, .4, .14, M(0x1a0505, { e: 0xff4433, ei: .8 })), 0, 1.6, 0)); g.add(door);
  return { g, head, eye, eye2, redL };
}
function giantUpdate(G, tt, over) { if (!G) return; const az = over ? over.az : domeAz(tt); G.head.rotation.y = -az; const bl = over && over.blink !== undefined ? over.blink : 1; const fl = .82 + .18 * Math.sin(tt * 2.1); G.eye.material.opacity = .85 * fl * bl; G.eye2.material.opacity = .9 * bl; G.redL.intensity = 6 * fl * bl; }
/* 다리(옥상 → 돔 문) */
function bridge(c, a, b) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); g.position.set(a[0], 0, a[1]); g.rotation.y = Math.atan2(-dx, -dz); const wood = M(0x6d4c41, { r: .85, map: plankTex(c, [1, L / 2], [120, 86, 60], { n: 6 }) }); g.add(at(box(1.7, .18, L, wood), 0, -.09, -L / 2)); const rm = M(0x90a4ae, { m: .4, r: .5 }); for (const s of [-1, 1]) { const rl = railing(c, L, 1.05, rm, Math.round(L / .5)); rl.rotation.y = Math.PI / 2; rl.position.set(s * .85, 0, -L / 2); g.add(rl); } for (let i = 1; i < L; i += 3) for (const s of [-1, 1]) g.add(at(box(.18, 6, .18, M(0x546e7a, { r: .7 })), s * .7, -3.1, -i)); return g; }
/* ---------- 움직이지 않는 장식 메시를 재질별로 하나로 합치기(그리기 횟수 줄이기) ---------- */
function flatten(c, root, skip) {
  const { THREE } = c; root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const byMat = new Map(), keep = []; const skipSet = new Set(skip || []);
  (function walk(o) { for (const ch of o.children) { if (skipSet.has(ch)) { keep.push(ch); continue; } if (ch.isMesh && !Array.isArray(ch.material) && !ch.material.vertexColors && !ch.isInstancedMesh && !ch.isSkinnedMesh && ch.geometry && ch.geometry.attributes.position) { const mt = ch.material, key = [mt.type, mt.color && mt.color.getHex(), mt.emissive && mt.emissive.getHex(), mt.emissiveIntensity, mt.roughness, mt.metalness, mt.map && mt.map.uuid, mt.transparent, mt.opacity, mt.side, mt.vertexColors, mt.depthWrite, mt.depthTest, mt.blending, mt.fog, ch.renderOrder].join('|'); if (!byMat.has(key)) byMat.set(key, []); byMat.get(key).push(ch); } else if (ch.isMesh || ch.isSprite || ch.isLight || ch.isPoints || ch.isLine) { keep.push(ch); continue; } walk(ch); } })(root);
  const out = new THREE.Group(); out.position.copy(root.position); out.quaternion.copy(root.quaternion); out.scale.copy(root.scale);
  const v = new THREE.Vector3(), M4 = new THREE.Matrix4(), N3 = new THREE.Matrix3();
  for (const [, list] of byMat) { const mat = list[0].material;
    const hasUV = list.every(m => m.geometry.attributes.uv), hasN = list.every(m => m.geometry.attributes.normal); const pos = [], nor = [], uv = [], idx = []; let base = 0;
    for (const m of list) { M4.multiplyMatrices(inv, m.matrixWorld); N3.getNormalMatrix(M4); const g = m.geometry, p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M4); pos.push(v.x, v.y, v.z); if (hasN) { v.fromBufferAttribute(n, i).applyMatrix3(N3).normalize(); nor.push(v.x, v.y, v.z); } if (hasUV) uv.push(u.getX(i), u.getY(i)); }
      if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + base); else for (let i = 0; i < p.count; i++) idx.push(i + base); base += p.count; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); if (hasN) geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); else geo.computeVertexNormals(); if (hasUV) geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeBoundingSphere();
    const mm = new THREE.Mesh(geo, mat); mm.renderOrder = list[0].renderOrder; out.add(mm); }
  for (const o of keep) { o.updateMatrixWorld(true); M4.multiplyMatrices(inv, o.matrixWorld); M4.decompose(o.position, o.quaternion, o.scale); out.add(o); }
  return out;
}
/* ===================== A26 케이블카: 줄·기둥·곤돌라·하부 승강장 ===================== */
const WH = { x: 9.5, z: 0 }, WR = 3.4, GRIP_Y = 5.2, HANG = 3.9, EXIT_X = 21;
const LINE = [[EXIT_X, GRIP_Y], [59, -12.8], [106, -40], [151, -66]];     // [x, 줄 높이]
const BOT = { x: 151, floor: -71.15 };
/* 곤돌라가 도는 길(한 바퀴): 위로 올라오는 줄(z −3.4) → 승강장 안 직선 → 큰 바퀴를 반 바퀴 → 내려가는 줄(z +3.4) → 아래에서 되돌기 */
const PATH = (() => {
  const segs = []; const L = (a, b) => segs.push({ k: 'l', a, b, len: Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) });
  const up = LINE.slice().reverse(); for (let i = 0; i < up.length - 1; i++) L([up[i][0], up[i][1], -WR], [up[i + 1][0], up[i + 1][1], -WR]);
  L([EXIT_X, GRIP_Y, -WR], [WH.x, GRIP_Y, -WR]);
  segs.push({ k: 'a', len: Math.PI * WR });
  L([WH.x, GRIP_Y, WR], [EXIT_X, GRIP_Y, WR]);
  for (let i = 0; i < LINE.length - 1; i++) L([LINE[i][0], LINE[i][1], WR], [LINE[i + 1][0], LINE[i + 1][1], WR]);
  L([BOT.x, LINE[3][1], WR], [BOT.x, LINE[3][1], -WR]);
  let s = 0; for (const g of segs) { g.s0 = s; s += g.len; } const total = s; const arc = segs.find(g => g.k === 'a'); const bay = arc.s0 + arc.len / 2;
  return { segs, total, bay, arcS0: arc.s0, arcS1: arc.s0 + arc.len };
})();
function pathAt(s) {
  s = ((s % PATH.total) + PATH.total) % PATH.total; let g = PATH.segs[0]; for (const q of PATH.segs) if (s >= q.s0) g = q; const u = (s - g.s0) / g.len;
  if (g.k === 'a') { const ph = u * Math.PI; return { x: WH.x - WR * Math.sin(ph), y: GRIP_Y, z: -WR * Math.cos(ph), nx: -Math.sin(ph), nz: -Math.cos(ph) }; }
  const x = g.a[0] + (g.b[0] - g.a[0]) * u, y = g.a[1] + (g.b[1] - g.a[1]) * u, z = g.a[2] + (g.b[2] - g.a[2]) * u; return { x, y, z, nx: 0, nz: z < 0 ? -1 : 1 };
}
/* 승강장 안에서는 느리게, 밖에서는 빠르게 */
function pathSpeed(s, ride) { const p = pathAt(s); if (p.y < CLOUD_Y - 8 && !ride) return 14; const k = sm(p.x, EXIT_X - 1, EXIT_X + 9); return ride ? 1.1 + k * 7.9 : 1.2 + k * 5.8; }
/* ---------- 곤돌라 ---------- */
function cabinTex(c) { return c.ctex(256, 128, (g, w, h) => { g.fillStyle = '#c62828'; g.fillRect(0, 0, w, h); g.fillStyle = '#fafafa'; g.fillRect(0, h * .62, w, h * .12); TXT(g, '구름봉 7', w / 2, h * .34, 34, '#ffffff'); }); }
function waterDummy(c, col = 0x4fc3f7) {
  const { THREE, M, at } = c; const g = new THREE.Group(); const m = M(col, { r: .15, m: .05, t: true, op: .82 });
  g.add(at(new THREE.Mesh(new THREE.CapsuleGeometry(.2, .32, 6, 12), m), 0, .38, 0)); g.add(at(new THREE.Mesh(new THREE.SphereGeometry(.15, 14, 10), m), 0, .78, 0));
  for (const s of [-1, 1]) { const arm = at(new THREE.Mesh(new THREE.CapsuleGeometry(.07, .26, 4, 8), m), s * .24, .42, .05); arm.rotation.z = s * .25; g.add(arm); const leg = at(new THREE.Mesh(new THREE.CapsuleGeometry(.08, .28, 4, 8), m), s * .1, .12, .22); leg.rotation.x = Math.PI / 2; g.add(leg); }
  const lb = new THREE.Mesh(new THREE.PlaneGeometry(.22, .12), new THREE.MeshBasicMaterial({ map: c.ctex(128, 72, (q, w, h) => { q.fillStyle = '#fff'; q.fillRect(0, 0, w, h); TXT(q, '75 kg', w / 2, h * .4, 30, '#0277bd'); TXT(q, '시험용', w / 2, h * .8, 18, '#555'); }) })); lb.position.set(0, .46, .205); g.add(lb);
  return g;
}
function cabinModel(c, o = {}) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const body = M(0xc62828, { r: .45, m: .2 }), white = M(0xf5f5f5, { r: .4 }), dark = M(0x263238, { r: .5, m: .4 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xb3e5fc, roughness: .05, metalness: .1, transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide });
  const W = 2.0, D = 1.8, y0 = -1.05, y1 = 1.15;
  g.add(at(box(W, .12, D, dark), 0, y0, 0)); g.add(at(box(W + .1, .14, D + .1, white), 0, y1, 0)); g.add(at(box(W * .7, .2, D * .7, body), 0, y1 + .16, 0));
  const pan = (w, h, x, y, z, ry, m) => { const p = at(box(w, h, .05, m), x, y, z); p.rotation.y = ry; g.add(p); return p; };
  const logoM = M(0xffffff, { r: .5, map: cabinTex(c) });
  pan(W, .75, 0, y0 + .43, -D / 2, 0, logoM); pan(D, .75, W / 2, y0 + .43, 0, Math.PI / 2, body); pan(D, .75, -W / 2, y0 + .43, 0, Math.PI / 2, body);
  for (const [w, x, z, ry] of [[W, 0, -D / 2, 0], [D, W / 2, 0, Math.PI / 2], [D, -W / 2, 0, Math.PI / 2]]) { const gl = new THREE.Mesh(new THREE.PlaneGeometry(w - .1, 1.3), glass); gl.position.set(x, y0 + 1.45, z); gl.rotation.y = ry; g.add(gl); }
  for (const [x, z] of [[-W / 2, -D / 2], [W / 2, -D / 2], [-W / 2, D / 2], [W / 2, D / 2]]) g.add(at(box(.1, y1 - y0, .1, white), x, (y0 + y1) / 2, z));
  /* 문(+z 쪽, 미닫이 두 짝) */
  const doors = []; for (const s of [-1, 1]) { const d = new THREE.Group(); d.position.set(s * .27, 0, D / 2); d.add(at(box(.54, .75, .05, body), 0, y0 + .43, 0)); const dg = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.3), glass); dg.position.y = y0 + 1.45; d.add(dg); d.add(at(box(.04, 2.0, .06, white), -s * .26, 0, .01)); g.add(d); doors.push(d); }
  for (const s of [-1, 1]) g.add(at(box(.46, .75, .05, body), s * .77, y0 + .43, D / 2)); for (const s of [-1, 1]) { const gl = new THREE.Mesh(new THREE.PlaneGeometry(.42, 1.3), glass); gl.position.set(s * .77, y0 + 1.45, D / 2); g.add(gl); }
  /* 의자 */
  for (const s of [-1, 1]) { g.add(at(box(.42, .1, D - .2, M(0x37474f, { r: .7 })), s * (W / 2 - .26), y0 + .48, 0)); g.add(at(box(.08, .5, D - .2, M(0x37474f, { r: .7 })), s * (W / 2 - .06), y0 + .78, 0)); }
  /* 천장 불빛 */
  const lamp = at(box(.7, .03, .4, new THREE.MeshBasicMaterial({ color: 0xfff1c9 })), 0, y1 - .08, 0); g.add(lamp);
  const light = new THREE.PointLight(0xffe0a6, o.light ?? 2.2, 5, 1.6); light.position.set(0, y1 - .3, 0); g.add(light);
  /* 매달린 팔과 집게 */
  g.add(at(cyl(.05, .05, HANG - 1.25, dark, 8), 0, y1 + (HANG - 1.25) / 2, 0)); g.add(at(box(.36, .3, .5, dark), 0, HANG - .05, 0)); g.add(at(cyl(.1, .1, .5, M(0x90a4ae, { m: .6, r: .3 }), 10), 0, HANG + .12, 0));
  /* 물주머니 인형 넷: 앞쪽(+x) 의자 두 끝, 뒤쪽(−x) 의자 두 끝 */
  const dummies = []; if (o.dummies !== false) for (const [x, z, ry] of [[W / 2 - .3, -.6, -Math.PI / 2], [W / 2 - .3, .6, -Math.PI / 2], [-W / 2 + .3, -.55, Math.PI / 2], [-W / 2 + .3, .62, Math.PI / 2]]) { const d = waterDummy(c); d.position.set(x, y0 + .52, z); d.rotation.y = ry; g.add(d); dummies.push(d); }
  return { g, doors, light, lamp, dummies };
}
function cabinPlace(cab, s) { const p = pathAt(s); cab.g.position.set(p.x, p.y - HANG, p.z); cab.g.rotation.y = Math.atan2(p.nx, p.nz); return p; }
/* ---------- 줄과 기둥(세계 좌표) ---------- */
function cableLines(c) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const rm = M(0x37474f, { r: .4, m: .6 });
  for (const z of [-WR, WR]) for (let i = 0; i < LINE.length - 1; i++) g.add(rod(c, [LINE[i][0], LINE[i][1] + .12, z], [LINE[i + 1][0], LINE[i + 1][1] + .12, z], .035, rm, 5));
  const sm2 = M(0x607d8b, { r: .5, m: .5 });
  for (let i = 1; i < LINE.length - 1; i++) { const [x, y] = LINE[i]; const base = terrainH(x, 0) - 1; const H = y - base; const tw = new THREE.Group(); tw.position.set(x, 0, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { tw.add(rod(c, [sx * 1.6, base, sz * 1.6], [sx * .45, y - .4, sz * .45], .12, sm2, 6)); }
    for (let k = 1; k < 6; k++) { const yy = base + H * k / 6, w = 1.6 - 1.15 * k / 6; for (const sz of [-1, 1]) tw.add(at(box(w * 2, .1, .1, sm2), 0, yy, sz * w)); for (const sx of [-1, 1]) tw.add(at(box(.1, .1, w * 2, sm2), sx * w, yy, 0)); }
    tw.add(at(box(.6, .5, WR * 2 + 1.4, sm2), 0, y - .2, 0)); for (const z of [-WR, WR]) { tw.add(at(box(1.8, .22, .5, M(0x455a64, { m: .5 })), 0, y, z)); for (const dx of [-.6, 0, .6]) { const sh = at(cyl(.16, .16, .12, M(0xb0bec5, { m: .7 }), 10), dx, y + .05, z); sh.rotation.x = Math.PI / 2; tw.add(sh); } }
    const red = sprite(c, glowTex(c, '255,60,40'), 1.2, .8); red.position.set(0, y + .8, 0); tw.add(red); g.add(tw); }
  return flatten(c, g);
}
/* ---------- 구름 아래: 하부 승강장·마을(탈출 장면) ---------- */
function townTex(c) { return c.ctex(512, 512, (g, w, h) => { g.fillStyle = '#0c0f14'; g.fillRect(0, 0, w, h); SEED = 3131; for (let i = 0; i < 26; i++) { g.strokeStyle = 'rgba(255,190,110,.25)'; g.lineWidth = 2; g.beginPath(); const y = rr() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + (rr() - .5) * 120, w * .6, y + (rr() - .5) * 120, w, y + (rr() - .5) * 60); g.stroke(); } for (let i = 0; i < 2600; i++) { const x = rr() * w, y = rr() * h; const v = rr(); g.fillStyle = v < .7 ? 'rgba(255,200,120,.85)' : v < .9 ? 'rgba(255,240,200,.9)' : 'rgba(170,210,255,.8)'; g.fillRect(x, y, 1 + (rr() < .15), 1 + (rr() < .15)); } }); }
function bottomScene(c) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const F = BOT.floor;
  const town = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), new THREE.MeshBasicMaterial({ map: townTex(c), fog: true })); town.rotation.x = -Math.PI / 2; town.position.set(200, -76.2, 0); g.add(town);
  for (let i = 0; i < 70; i++) { SEED = 500 + i; const x = 120 + rr() * 150, z = -70 + rr() * 140; if (Math.abs(z) < 12 && x < 175) continue; const hh = 2 + rr() * 4; const hs = at(box(3 + rr() * 4, hh, 3 + rr() * 4, M(0x263238, { r: .9 })), x, -76 + hh / 2, z); g.add(hs); const wn = sprite(c, glowTex(c, '255,200,120'), 2.2 + rr() * 2, .7); wn.position.set(x, -76 + hh * .6, z); g.add(wn); }
  /* 하부 승강장: 지붕과 바닥 */
  const st = new THREE.Group(); st.position.set(BOT.x, 0, 0); g.add(st);
  st.add(at(box(16, .5, 16, M(0x9e9e9e, { r: .9 })), 2, F - .25, 0)); st.add(at(box(17, .3, 17, M(0x37474f, { r: .6, m: .3 })), 2, F + 7.4, 0));
  for (const [x, z] of [[-6, -8], [-6, 8], [10, -8], [10, 8]]) st.add(at(box(.4, 7.4, .4, M(0x546e7a)), x, F + 3.7, z));
  st.add(at(cyl(WR, WR, .4, M(0x78909c, { m: .5, r: .4 }), 32), 3.5, LINE[3][1] + .2, 0));
  const sign = label(c, 5, 1, '구름봉 케이블카 하부 승강장', '#0d47a1', '#ffffff', 26); sign.position.set(-6.2, F + 6.4, 0); sign.rotation.y = -Math.PI / 2; st.add(sign);
  for (const [x, z] of [[-5, -7.5], [-5, 7.5], [9, -7.5], [9, 7.5]]) { const lp = sprite(c, glowTex(c, '255,236,200'), 3, .9); lp.position.set(x, F + 7, z); st.add(lp); }
  const L1 = new THREE.PointLight(0xffe2b8, 30, 26, 1.4); L1.position.set(0, F + 6, 0); st.add(L1);
  /* 기다리는 사람들(선생님·관장님·친구들) */
  const people = [];
  const add = (pp, x, z, ry) => { const p = pp.g; p.position.set(x, F, z); p.rotation.y = ry; st.add(p); people.push(pp); return pp; };
  add(person(c, { top: 0x1565c0, bot: 0x37474f, hair: 0x2b1d14 }), 2.3, 3.4, -Math.PI / 2);
  add(person(c, { top: 0xf5f5f5, bot: 0x5d4037, hair: 0x3e2723, bob: true }), 2.7, 1.5, -Math.PI / 2 + .35);
  const kidCols = [0xffca28, 0x66bb6a, 0xef5350, 0xab47bc, 0x29b6f6, 0xff7043]; const KP = [[1.6, 5.1], [2.6, 5.9], [3.7, 5.3], [1.9, .5], [3.3, .1], [4.4, 4.4]]; kidCols.forEach((k, i) => add(person(c, { top: k, s: .74, hair: i % 2 ? 0x1c1815 : 0x4e342e, bob: i % 3 === 0 }), KP[i][0], KP[i][1], -Math.PI / 2 + Math.atan2(3.4 - KP[i][1], KP[i][0] + 1) * .8));
  const torches = []; for (let i = 0; i < 4; i++) { const t = sprite(c, glowTex(c, '255,250,220'), 1.3, .95); t.position.set(KP[i * 1 + (i > 1 ? 1 : 0)][0] - .3, F + 1.1, KP[i * 1 + (i > 1 ? 1 : 0)][1]); st.add(t); torches.push(t); }
  /* 버스 */
  const bus = new THREE.Group(); bus.position.set(BOT.x - 22, F, 9); bus.rotation.y = .3; bus.add(at(box(9, 2.8, 2.5, M(0xfdd835, { r: .5 })), 0, 1.7, 0)); for (let i = 0; i < 6; i++) bus.add(at(box(1.1, .8, 2.56, M(0x332200, { e: 0xffd27a, ei: .7 })), -3.6 + i * 1.4, 2.3, 0)); g.add(bus);
  g.add(at(box(60, .1, 6, M(0x212121, { r: .9 })), BOT.x - 40, F - .05, 9));
  for (let i = 0; i < 6; i++) { const lp = sprite(c, glowTex(c, '255,214,150'), 3.4, .85); lp.position.set(BOT.x - 60 + i * 9, F + 5, 12.5); g.add(lp); }
  const fg = flatten(c, g, people.map(p => p.g)); return { g: fg, people, torches };
}
/* ===================== A26 단서 그림(SVG)·글 ===================== */
const PAPER = (html, bg = '#fffdf5', bd = '#d7ccc8') => `<div style="background:${bg};border:2px solid ${bd};border-radius:12px;padding:10px 12px;line-height:1.75;text-align:left">${html}</div>`;
const TBL = (rows, head) => `<table style="border-collapse:collapse;margin:6px auto;font-size:15px;text-align:center">${head ? `<tr>${head.map(h => `<th style="background:#283593;color:#fff;padding:4px 8px;border:1px solid #9fa8da">${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((d, i) => `<td style="padding:4px 8px;border:1px solid #c5cae9;${i === 0 ? 'background:#e8eaf6;font-weight:bold' : 'background:#fff'}">${d}</td>`).join('')}</tr>`).join('')}</table>`;
const PLANETS = [['수성', .4, .4], ['금성', .9, .7], ['지구', 1.0, 1.0], ['화성', .5, 1.5], ['목성', 11.2, 5.2], ['토성', 9.4, 9.6], ['천왕성', 4.0, 19.1], ['해왕성', 3.9, 30.0]];
const PCOL = { 수성: '#9e9e9e', 금성: '#f3d9a4', 지구: '#4f8fd8', 화성: '#d9653b', 목성: '#d8b38a', 토성: '#e8cf8f', 천왕성: '#9fe3ea', 해왕성: '#3f6fd8', 명왕성: '#c9b8a6' };
function planetSVGIcon(n, cx, cy, r) {
  const col = PCOL[n] || '#ccc'; let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/>`;
  if (n === '목성') s += `<rect x="${cx - r}" y="${cy - r * .35}" width="${r * 2}" height="${r * .18}" fill="#b07a4f" opacity=".7"/><rect x="${cx - r}" y="${cy + r * .15}" width="${r * 2}" height="${r * .16}" fill="#a86a3d" opacity=".7"/><ellipse cx="${cx + r * .35}" cy="${cy + r * .32}" rx="${r * .22}" ry="${r * .12}" fill="#c0503a"/>`;
  if (n === '토성') s = `<ellipse cx="${cx}" cy="${cy}" rx="${r * 2.1}" ry="${r * .55}" fill="none" stroke="#d8c08a" stroke-width="${r * .28}" transform="rotate(-18 ${cx} ${cy})"/>` + s + `<path d="M${cx - r * 1.9} ${cy + r * .2} Q ${cx} ${cy + r * 1.1} ${cx + r * 1.9} ${cy - r * .55}" fill="none" stroke="#d8c08a" stroke-width="${r * .28}" transform="rotate(-6 ${cx} ${cy})"/>`;
  if (n === '지구') s += `<path d="M${cx - r * .5} ${cy - r * .5} q ${r * .4} ${-r * .2} ${r * .6} ${r * .3} t ${r * .1} ${r * .6} q ${-r * .5} ${r * .1} ${-r * .7} ${-r * .2}z" fill="#5fae5a"/>`;
  if (n === '화성') s += `<ellipse cx="${cx}" cy="${cy - r * .82}" rx="${r * .4}" ry="${r * .14}" fill="#fff"/><circle cx="${cx + r * .3}" cy="${cy + r * .2}" r="${r * .25}" fill="#9c3f22" opacity=".6"/>`;
  if (n === '해왕성') s += `<ellipse cx="${cx - r * .3}" cy="${cy + r * .1}" rx="${r * .25}" ry="${r * .13}" fill="#1a3a8c"/>`;
  if (n === '명왕성') s += `<path d="M${cx - r * .2} ${cy} q ${r * .3} ${-r * .5} ${r * .7} ${-r * .1} q ${-r * .1} ${r * .6} ${-r * .7} ${r * .4}z" fill="#f2e7d8"/>`;
  return s;
}
/* ---------- 전시관 ---------- */
function activitySVG() {
  return SV('0 0 340 250', 340, `<rect x="6" y="6" width="328" height="238" rx="12" fill="#fffef6" stroke="#ffb300" stroke-width="3"/>
  <text x="170" y="34" text-anchor="middle" ${JUA} font-size="20" fill="#e65100">🌠 구름봉 여름 별 캠프 활동지</text>
  <text x="20" y="62" ${JUA} font-size="14" fill="#333">이름: 5학년 3반 ○○○ · 날짜: 8월 12일 (달 없는 밤!)</text>
  <text x="20" y="88" ${JUA} font-size="14" fill="#333">🕖 저녁 7시 별자리 이야기 → 8시 옥상 별 보기</text>
  <text x="20" y="110" ${JUA} font-size="14" fill="#333">🕘 9시 반 우주 전시관 자유 관람(우주 정거장 체험!)</text>
  <text x="20" y="132" ${JUA} font-size="14" fill="#c62828">🚡 10시 30분 막차 케이블카로 내려가요 — 늦으면 안 돼요!</text>
  <text x="20" y="160" ${JUA} font-size="14" fill="#333">💰 캠프 용돈: 한 사람에 3,800원 (기념품 가게에서 써요)</text>
  <text x="20" y="186" ${JUA} font-size="14" fill="#333">🔦 준비물: 손전등. 빨간 셀로판지는 안내 데스크에서!</text>
  <text x="20" y="208" ${JUA} font-size="13" fill="#6d4c41">(셀로판지를 손전등에 씌우면 ‘별 보기 손전등’ 완성)</text>
  <text x="20" y="232" ${JUA} font-size="12" fill="#999">밤 10시 이후 천문대 문은 저절로 잠기고, 돔은 자동 관측을 해요.</text>`);
}
function kioskSVG() {
  return `<p>화면에 <b>태양계 행성 비교표</b>가 떠 있어요. (지구를 1로 했을 때)</p>` + TBL(PLANETS.map(([n, s, d]) => [n, s.toFixed(1), d.toFixed(1)]), ['행성', '크기(지름)', '태양까지 거리']) + `<p class="small">태양은 지구보다 지름이 약 109배나 커요. 행성은 태양 둘레를 돌고, 스스로 빛을 내지 못해요. 2006년부터 명왕성은 행성이 아니라 ‘왜행성’이에요.</p>`;
}
function riddleHTML() { return `<p>서랍 자물쇠 옆에 관장님 손글씨 카드가 붙어 있어요. “<b>행성 정보 키오스크</b>의 표를 보면 풀 수 있지요!”</p><p class="small">세 수수께끼에 알맞은 행성을 하나씩 골라요.</p>`; }
const RIDDLES = ['① 나는 지구보다 작은 행성 가운데 태양에서 가장 멀리 있어요.', '② 나는 크기가 지구와 가장 비슷해요.', '③ 나는 태양까지 거리가 지구의 약 10배예요.'];
function posterSVG(decoded) {
  let noise = ''; if (!decoded) { SEED = 4242; for (let i = 0; i < 260; i++) { const x = 14 + rr() * 312, y = 92 + rr() * 196; noise += `<path d="M${x} ${y} q ${(rr() - .5) * 40} ${(rr() - .5) * 30} ${(rr() - .5) * 60} ${(rr() - .5) * 20}" stroke="#e53935" stroke-width="${2 + rr() * 3}" fill="none" opacity=".85"/>`; } }
  const tc = decoded ? '#111' : '#7e9ccc', bg = decoded ? '#f5c2c2' : '#fff8f0';
  return SV('0 0 340 300', 340, `<rect x="4" y="4" width="332" height="292" rx="10" fill="${bg}" stroke="#5c6bc0" stroke-width="3"/>
  <text x="170" y="30" text-anchor="middle" ${JUA} font-size="19" fill="${decoded ? '#311' : '#283593'}">🔭 별 관측 안내</text>
  <text x="170" y="54" text-anchor="middle" ${JUA} font-size="12.5" fill="${decoded ? '#311' : '#333'}">별을 볼 땐 빨간 불빛! 흰 불빛을 보면 어둠에 익숙해진</text>
  <text x="170" y="72" text-anchor="middle" ${JUA} font-size="12.5" fill="${decoded ? '#311' : '#333'}">눈이 처음부터 다시 적응해야 해요(20~30분).</text>
  <text x="170" y="104" text-anchor="middle" ${JUA} font-size="15" fill="${tc}">★ 옥상 관측대 문 번호 — 관장님의 어림 퀴즈 ★</text>
  <text x="20" y="134" ${JUA} font-size="13" fill="${tc}">① 별 캠프 사람(선생님까지) 모두 곤돌라를 타려면</text>
  <text x="34" y="153" ${JUA} font-size="13" fill="${tc}">곤돌라가 적어도 몇 대 있어야 할까요? (올림)</text>
  <text x="20" y="181" ${JUA} font-size="13" fill="${tc}">② 캠프 용돈으로 별 사탕을 몇 봉지까지 살 수 있을까요?</text>
  <text x="34" y="200" ${JUA} font-size="13" fill="${tc}">(버림)</text>
  <text x="20" y="228" ${JUA} font-size="13" fill="${tc}">③ 천문대 높이를 백의 자리까지 반올림하면,</text>
  <text x="34" y="247" ${JUA} font-size="13" fill="${tc}">백의 자리 숫자는 무엇일까요? (반올림)</text>
  <text x="170" y="278" text-anchor="middle" ${JUA} font-size="14" fill="${tc}">→ ①②③을 차례로 다이얼에 맞춰요.</text>${noise}`, decoded ? '#f8d7d7' : '#fffdf6');
}
function photoSVG() { let kids = ''; for (let i = 0; i < 27; i++) { const x = 40 + (i % 14) * 19.5 + (i >= 14 ? 9 : 0), y = i < 14 ? 104 : 136; kids += `<circle cx="${x}" cy="${y}" r="7" fill="#f6d2b0"/><rect x="${x - 7}" y="${y + 7}" width="14" height="16" rx="4" fill="${['#ffca28', '#66bb6a', '#ef5350', '#42a5f5', '#ab47bc'][i % 5]}"/>`; }
  return SV('0 0 340 220', 340, `<rect x="6" y="6" width="328" height="208" rx="8" fill="#1a237e"/><rect x="18" y="40" width="304" height="132" fill="#283593"/>${kids}<circle cx="28" cy="116" r="8" fill="#f6d2b0"/><rect x="20" y="124" width="16" height="26" rx="4" fill="#37474f"/><circle cx="312" cy="116" r="8" fill="#f6d2b0"/><rect x="304" y="124" width="16" height="26" rx="4" fill="#8d6e63"/>
  <text x="170" y="28" text-anchor="middle" ${JUA} font-size="16" fill="#fff59d">📸 구름봉 여름 별 캠프 단체 사진</text><text x="170" y="62" text-anchor="middle" ${JUA} font-size="11" fill="#c5cae9">(천문대 앞에서 · 오후 6시)</text>
  <text x="170" y="194" text-anchor="middle" ${JUA} font-size="14" fill="#fff">5학년 3반 친구 27명 + 선생님 2명</text>`);
}
function cablePosterSVG() {
  return SV('0 0 340 230', 340, `<rect x="4" y="4" width="332" height="222" rx="10" fill="#e3f2fd" stroke="#1565c0" stroke-width="3"/><text x="170" y="32" text-anchor="middle" ${JUA} font-size="19" fill="#0d47a1">🚡 구름봉 케이블카</text>
  <line x1="40" y1="70" x2="300" y2="170" stroke="#37474f" stroke-width="3"/><rect x="130" y="102" width="40" height="30" rx="6" fill="#c62828"/><rect x="136" y="107" width="28" height="12" fill="#bbdefb"/><line x1="150" y1="102" x2="150" y2="88" stroke="#37474f" stroke-width="3"/>
  <path d="M10 200 L 60 70 L 110 200z" fill="#81c784"/><path d="M200 200 L 300 160 L 336 200z" fill="#a5d6a7"/>
  <text x="200" y="90" ${JUA} font-size="14" fill="#0d47a1">곤돌라 한 대에</text><text x="200" y="110" ${JUA} font-size="20" fill="#c62828">8명</text><text x="232" y="110" ${JUA} font-size="14" fill="#0d47a1">까지 타요</text>
  <text x="170" y="216" text-anchor="middle" ${JUA} font-size="12" fill="#555">상부 승강장(천문대) ↔ 하부 승강장 · 길이 1,800 m</text>`);
}
function plaqueSVG() { return SV('0 0 300 150', 300, `<rect x="6" y="6" width="288" height="138" rx="10" fill="#5d4037" stroke="#3e2723" stroke-width="4"/><rect x="18" y="18" width="264" height="114" rx="6" fill="#d7b98e"/><text x="150" y="52" text-anchor="middle" ${JUA} font-size="20" fill="#3e2723">구름봉 천문대</text><text x="150" y="92" text-anchor="middle" ${JUA} font-size="30" fill="#3e2723">해발 1,247 m</text><text x="150" y="120" text-anchor="middle" ${JUA} font-size="12" fill="#5d4037">(바닷물 높이에서 잰 높이)</text>`); }
/* ---------- 옥상 ---------- */
function thermo(x, val, lab, wet) { const y0 = 210, k = 6; const h = (val - 5) * k; let ticks = ''; for (let t = 5; t <= 30; t += 1) { const y = y0 - (t - 5) * k; ticks += `<line x1="${x + 12}" y1="${y}" x2="${x + (t % 5 ? 17 : 22)}" y2="${y}" stroke="#555" stroke-width="1"/>`; if (t % 5 === 0) ticks += `<text x="${x + 26}" y="${y + 4}" ${JUA} font-size="11" fill="#333">${t}</text>`; }
  return `<rect x="${x - 6}" y="${y0 - 25 * k - 10}" width="12" height="${25 * k + 22}" rx="6" fill="#fff" stroke="#90a4ae"/><rect x="${x - 3}" y="${y0 - h}" width="6" height="${h + 8}" fill="#e53935"/><circle cx="${x}" cy="${y0 + 14}" r="9" fill="#e53935"/>${wet ? `<path d="M${x - 11} ${y0 + 4} q 11 -8 22 0 v 22 q -11 8 -22 0z" fill="#90caf9" opacity=".75"/><line x1="${x}" y1="${y0 + 28}" x2="${x}" y2="${y0 + 44}" stroke="#90caf9" stroke-width="3"/><rect x="${x - 14}" y="${y0 + 42}" width="28" height="12" rx="3" fill="#bbdefb"/>` : ''}${ticks}<text x="${x}" y="${y0 + 64}" text-anchor="middle" ${JUA} font-size="14" fill="#333">${lab}</text>`; }
function weatherSVG() { return SV('0 0 300 290', 300, `<rect x="4" y="4" width="292" height="282" rx="10" fill="#fafafa" stroke="#9e9e9e" stroke-width="2"/><text x="150" y="26" text-anchor="middle" ${JUA} font-size="16" fill="#37474f">백엽상 속 건습구 습도계</text>${thermo(90, 21, '건구 온도계', false)}${thermo(200, 18, '습구 온도계', true)}`, '#f5f5f5') + `<p class="small">습구 온도계는 물에 적신 헝겊으로 감싸 있어요. 물이 증발하면서 열을 빼앗아 가서, 건구 온도계보다 온도가 낮게 나와요.</p>`; }
const HUM = { 17: [100, 90, 80, 70, 61, 51], 18: [100, 90, 80, 71, 62, 53], 19: [100, 90, 81, 72, 63, 54], 20: [100, 91, 81, 72, 64, 56], 21: [100, 91, 82, 73, 65, 57], 22: [100, 91, 82, 74, 66, 58], 23: [100, 91, 83, 75, 67, 59] };
function humTableHTML() { return `<p><b>습도표</b> (단위: %) — 왼쪽은 <b>건구 온도</b>, 위쪽은 <b>건구 온도와 습구 온도의 차</b>예요.</p>` + TBL(Object.entries(HUM).map(([t, r]) => [t + ' °C', ...r]), ['건구 온도', '0', '1', '2', '3', '4', '5']) + `<p class="small">읽는 법: 건구 온도의 줄과 두 온도의 차의 칸이 만나는 곳의 수가 지금 습도예요.</p>`; }
function bridgeSignHTML() { return PAPER(`🔭 <b>관측 돔 다리 문</b><br>비밀번호는 <b>‘지금 습도(%)’</b>예요. 습도가 높으면 망원경 렌즈에 이슬이 맺히니까, 문을 열 때마다 꼭 습도부터 확인하라고 이렇게 정했어요.<br>※ 습도가 85 % 이상이면 돔을 열지 마세요!<br><span style="float:right">— 별지기 한별</span><br>`, '#fff8e1', '#ffb300'); }
function starChartSVG() {
  const st = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff59d"/>`;
  const dip = [[40, 168], [70, 160], [96, 168], [118, 152], [150, 156], [168, 182], [140, 188]].map(([x, y]) => st(x, y)).join('');
  const cas = [[226, 120], [246, 150], [266, 128], [288, 150], [306, 118]].map(([x, y]) => st(x, y)).join('');
  return SV('0 0 340 300', 340, `<rect width="340" height="300" rx="10" fill="#0d1440"/><text x="170" y="26" text-anchor="middle" ${JUA} font-size="17" fill="#fff">🧭 북극성 찾는 법</text>
  ${dip}<polyline points="40,168 70,160 96,168 118,152 150,156 168,182 140,188 118,152" fill="none" stroke="#7986cb" stroke-width="1.5"/>
  <line x1="168" y1="182" x2="150" y2="156" stroke="#ff8a80" stroke-width="2" stroke-dasharray="4 3"/><line x1="150" y1="156" x2="160" y2="70" stroke="#ff8a80" stroke-width="2" stroke-dasharray="4 3"/>
  ${cas}<polyline points="226,120 246,150 266,128 288,150 306,118" fill="none" stroke="#7986cb" stroke-width="1.5"/>
  <line x1="226" y1="120" x2="258" y2="172" stroke="#80cbc4" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="306" y1="118" x2="272" y2="174" stroke="#80cbc4" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="265" cy="176" r="3" fill="none" stroke="#80cbc4"/>
  <line x1="266" y1="128" x2="170" y2="66" stroke="#80cbc4" stroke-width="2" stroke-dasharray="4 3"/>
  ${st(164, 64, 6)}<text x="164" y="50" text-anchor="middle" ${JUA} font-size="15" fill="#fff59d">북극성</text>
  <text x="96" y="212" text-anchor="middle" ${JUA} font-size="13" fill="#c5cae9">북두칠성: 국자 끝 두 별 사이의 5배</text>
  <text x="266" y="100" text-anchor="middle" ${JUA} font-size="13" fill="#c5cae9">카시오페이아자리(W)</text>
  <text x="170" y="240" text-anchor="middle" ${JUA} font-size="12" fill="#e8eaf6">W의 바깥 두 선을 늘여 만나는 점과 가운데 별을 잇고,</text><text x="170" y="258" text-anchor="middle" ${JUA} font-size="12" fill="#e8eaf6">그 길이의 5배쯤 가면 북극성! 북극성이 있는 쪽이 북쪽이에요.</text>
  <text x="170" y="284" text-anchor="middle" ${JUA} font-size="12" fill="#ffcc80">※ 북극성은 아주 밝은 별이 아니에요. 가장 밝은 별 ≠ 북극성!</text>`) + `<p class="small">안내판 아래 오늘 밤 관측 메모: “22:30, 북서쪽 낮은 하늘에 구름 — <b>북두칠성이 구름에 가려 안 보임</b>. 은하수 끝자락의 W를 찾을 것.”</p>`;
}
function teleSaturnSVG() { return SV('0 0 300 200', 300, `<circle cx="150" cy="100" r="96" fill="#05070f"/><g transform="translate(150 100)">${planetSVGIcon('토성', 0, 0, 30)}</g><text x="150" y="190" text-anchor="middle" ${JUA} font-size="13" fill="#ffe082">토성 — 고리가 있는 행성</text>`, '#000'); }
function teleCabinSVG() { return SV('0 0 300 200', 300, `<circle cx="150" cy="100" r="96" fill="#070b18"/><line x1="40" y1="40" x2="270" y2="150" stroke="#546e7a" stroke-width="2"/><line x1="150" y1="92" x2="150" y2="110" stroke="#546e7a" stroke-width="3"/><rect x="118" y="108" width="64" height="52" rx="8" fill="#5d1010"/><rect x="124" y="114" width="52" height="24" fill="#ffe0a6"/>${[132, 145, 158, 170].map(x => `<circle cx="${x}" cy="124" r="4.5" fill="#1b1b1b"/><rect x="${x - 5}" y="128" width="10" height="10" rx="3" fill="#1b1b1b"/>`).join('')}<text x="150" y="186" text-anchor="middle" ${JUA} font-size="12" fill="#ffccbc">불 켜진 곤돌라 안에 넷이 꼼짝 않고 앉아 있어요…</text>`, '#000'); }
function teleMilkySVG() { let s = ''; SEED = 99; for (let i = 0; i < 260; i++) { const x = 50 + rr() * 200, y = 20 + rr() * 160; const d = Math.abs((y - 100) - (x - 150) * .5); if (d > 60 && rr() < .7) continue; s += `<circle cx="${x}" cy="${y}" r="${.5 + rr() * 1.4}" fill="#fff" opacity="${.4 + rr() * .6}"/>`; } return SV('0 0 300 200', 300, `<circle cx="150" cy="100" r="96" fill="#0a0e22"/>${s}<text x="150" y="192" text-anchor="middle" ${JUA} font-size="12" fill="#c5cae9">은하수 — 셀 수 없이 많은 별이 모인 띠</text>`, '#000'); }
/* ---------- 관측 돔 ---------- */
function domeLogHTML() { return PAPER(`📓 <b>관측 일지 — 별지기 한별</b><br>· 8월 12일, <b>그믐(달 없는 밤)</b> → 별 보기 최고! <b>22:00 자동 관측 시작</b>.<br>· 돔은 망원경이 별을 따라가도록 저절로 <b>끼이이익</b> 돌아요. (마을 아이들은 ‘외눈 거인이 머리 돌리는 소리’래요 ㅎㅎ)<br>· 돔 안은 <b>빨간 조명</b>: 눈이 어둠에 익숙한 채로 있도록. 슬릿을 열면 빨간 불빛이 새어 나가서, 멀리서 보면 <b>빨간 눈</b> 같대요.<br>· 망원경 카메라는 40분마다 같은 하늘을 찍어요. 두 사진을 번갈아 깜빡여 보면 <b>자리를 옮긴 천체</b>를 찾을 수 있어요. 별은 제자리, 행성·혜성·소행성은 자리를 옮겨요. 새 천체를 찾아 보고하면 이름을 붙일 수도 있다! → ‘거인의 눈에 찍히면 별이 된다’는 말이 여기서 나왔나? ㅋㅋ<br>· 나는 22:30 막차로 내려감. 내일 아침 첫 곤돌라로 올라올 것.`, '#fbe9e7', '#e57373'); }
function blinkSVG(mode) {
  /* mode: 'blink' = 번갈아 깜빡임, 'a' / 'b' = 한 장씩 */
  SEED = 2626; let fixed = ''; for (let i = 0; i < 42; i++) fixed += `<circle cx="${12 + rr() * 276}" cy="${12 + rr() * 176}" r="${.6 + rr() * 1.6}" fill="#fff" opacity="${.5 + rr() * .5}"/>`;
  const lab = (x, y, t) => `<text x="${x}" y="${y}" ${JUA} font-size="13" fill="#ffeb3b">${t}</text>`;
  const common = `<circle cx="60" cy="50" r="3.4" fill="#fff"/>${lab(66, 44, '㉠')}<circle cx="230" cy="60" r="2.2" fill="#fff"/>${lab(236, 54, '㉡')}<circle cx="70" cy="150" r="2.4" fill="#fff"/>${lab(76, 144, '㉣')}`;
  const A = `<g><circle cx="150" cy="96" r="4" fill="#cfe8ff" opacity=".9"/><path d="M150 96 L 178 84" stroke="#cfe8ff" stroke-width="5" opacity=".25"/>${lab(136, 88, '㉢')}<circle cx="196" cy="150" r="1.8" fill="#fff"/>${lab(202, 146, '㉤')}<circle cx="262" cy="128" r="3.2" fill="#fff"/>${lab(268, 122, '㉥')}<text x="10" y="194" ${JUA} font-size="11" fill="#90caf9">사진 1 · 22:00</text>`;
  const B = `<g><circle cx="138" cy="104" r="4" fill="#cfe8ff" opacity=".9"/><path d="M138 104 L 166 92" stroke="#cfe8ff" stroke-width="5" opacity=".25"/>${lab(124, 96, '㉢')}<circle cx="203" cy="144" r="1.8" fill="#fff"/>${lab(209, 140, '㉤')}<circle cx="262" cy="128" r="1.5" fill="#fff"/>${lab(268, 122, '㉥')}<line x1="20" y1="20" x2="110" y2="34" stroke="#fff" stroke-width="1" opacity=".55"/><text x="10" y="194" ${JUA} font-size="11" fill="#90caf9">사진 2 · 22:40</text>`;
  const an = (v) => `<animate attributeName="opacity" values="${v}" keyTimes="0;.5;.5;1" calcMode="discrete" dur="1.4s" repeatCount="indefinite"/>`;
  const inner = `<rect width="300" height="200" fill="#05070f"/>${fixed}${common}` + (mode === 'a' ? A + '</g>' : mode === 'b' ? B + '</g>' : A + an('1;1;0;0') + '</g>' + B.replace('<g>', '<g opacity="0">') + an('0;0;1;1') + '</g>');
  return SV('0 0 300 200', 300, inner, '#000');
}
function blinkIntroHTML() { return `<p>망원경 카메라가 40분 간격으로 같은 하늘을 찍은 사진 두 장이에요. 화면이 두 사진을 <b>번갈아 깜빡여</b> 보여 줘요.</p>${blinkSVG('blink')}<div style="display:flex;gap:4px">${blinkSVG('a')}${blinkSVG('b')}</div><p class="small">별은 제자리에 있어요. <b>자리를 옮긴 천체</b>를 모두 골라 ‘새 천체 보고’를 해요. (밝기만 바뀐 것은 자리를 옮긴 게 아니에요.)</p>`; }
function chatHTML() {
  const me = t => `<div style="text-align:right;margin:4px 0"><span style="display:inline-block;background:#fff59d;border-radius:12px 12px 2px 12px;padding:6px 10px;max-width:85%;text-align:left">${t}</span></div>`;
  const you = t => `<div style="margin:4px 0"><span style="display:inline-block;background:#e3f2fd;border-radius:12px 12px 12px 2px;padding:6px 10px;max-width:85%">👩‍🔬 <b>오은하 관장님</b><br>${t}</span></div>`;
  return `<div style="background:#263238;border-radius:12px;padding:8px;font-size:15px;line-height:1.6">${you('새 천체 보고…? 잠깐, 지금 천문대 컴퓨터에서 보낸 거니? 거기 누가 있어?!')}${me('5학년 3반 별 캠프 ○○예요! 체험관에서 잠들었다 깨 보니 아무도 없어요 ㅠㅠ')}${you('세상에! 선생님과 친구들이 <b>하부 승강장</b>에서 너를 애타게 찾고 있어. 나는 산 아래라 바로 못 올라가. 대신 지금 <b>점검 곤돌라 7호</b>가 사람 없이 계속 돌고 있으니 그걸 타고 내려오렴!')}${you('점검 곤돌라는 승강장에서 멈추지 않아. ① 승강장 <b>조종실 정지 장치</b>로 세우고 ② 곤돌라 문은 <b>비상 운행 열쇠</b>로 열어야 해.')}${you('조종실 열쇠는 기사님이 늘 옥상 <b>‘북극성 바로 아래’ 망원경 보관함</b>에 넣어 두셔. 보관함 잠금은 지금 원격으로 다 풀어 줄게!')}${you('비상 운행 열쇠함은 직원 셋이 한 장씩 가진 <b>행성 카드</b>로 열려. 한별 연구원 카드는 그 책상 서랍(지금 열어 줄게), 기사님 카드는 기사님 사물함, 내 카드는… 아이들 손 안 닿게 전시관 <b>토성 모형 고리 위</b>에 올려 뒀지 뭐야. 승강장 <b>갈고리 장대</b>를 쓰렴. 카드 숫자를 <b>태양에서 가까운 행성부터</b> 누르면 돼.')}${you('그리고… 네가 찾은 ㉢, 아직 아무도 보고하지 않은 <b>새 혜성</b> 같아! 내려오면 꼭 얘기하자 😊')}</div>`;
}
/* ---------- 승강장 ---------- */
function cctvSVG() { return SV('0 0 340 220', 340, `<rect width="340" height="220" fill="#0b0f14"/><rect x="0" y="150" width="340" height="70" fill="#37474f"/><rect x="20" y="40" width="300" height="12" fill="#263238"/>${[60, 90, 120, 150, 180].map((x, i) => `<circle cx="${x}" cy="${120 - (i % 2) * 4}" r="8" fill="#6d5a4b"/><rect x="${x - 8}" y="${128 - (i % 2) * 4}" width="16" height="26" rx="4" fill="${['#ffca28', '#66bb6a', '#ef5350', '#ab47bc', '#29b6f6'][i]}"/><circle cx="${x + 10}" cy="${132}" r="4" fill="#fffde7"/>`).join('')}<circle cx="236" cy="104" r="9" fill="#6d5a4b"/><rect x="226" y="113" width="20" height="40" rx="4" fill="#1565c0"/><rect x="246" y="108" width="6" height="10" fill="#90caf9"/><circle cx="276" cy="106" r="9" fill="#6d5a4b"/><rect x="266" y="115" width="20" height="38" rx="4" fill="#eeeeee"/>
  <text x="8" y="18" ${JUA} font-size="12" fill="#a5d6a7">● 하부 승강장 CAM 2 · 23:21</text><text x="170" y="206" text-anchor="middle" ${JUA} font-size="12" fill="#ffccbc">손전등을 든 친구들, 휴대폰을 든 선생님, 흰 옷의 어른…</text>`, '#000') + PAPER('🖥️ <b>운행 화면</b>: 점검 운행 중 · 곤돌라 7호 · 시험 하중 4개 탑재 · <b>승강장 정지: 수동(정지 장치)</b>', '#eceff1', '#90a4ae'); }
function opBoardHTML() { return `<p><b>📋 운행 기록판</b></p>` + TBL([['23:00:00', '하부 출발', '23:06:00', '상부 도착'], ['23:12:00', '하부 출발', '23:18:00', '상부 도착']], ['출발 시각', '', '도착 시각', '']) + `<p>노선: 하부 승강장 ↔ 상부 승강장 <b>1,800 m</b> (곤돌라는 같은 빠르기로 움직여요)</p>`; }
function drawingSVG() { const pts = [[70, 90], [120, 150], [170, 104], [220, 150], [270, 86]]; return SV('0 0 340 230', 340, `<rect x="6" y="6" width="328" height="218" fill="#fffde7" stroke="#ffcc80" stroke-width="3"/><path d="M14 210 q 40 -14 80 0 t 80 0 t 80 0 t 80 0" stroke="#81c784" stroke-width="6" fill="none"/><polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#7e57c2" stroke-width="3" stroke-dasharray="6 4"/>${pts.map(([x, y]) => `<path d="M${x} ${y - 12} l 4 9 l 10 1 l -8 6 l 3 10 l -9 -6 l -9 6 l 3 -10 l -8 -6 l 10 -1z" fill="#ffd54f" stroke="#f9a825"/>`).join('')}<text x="170" y="40" text-anchor="middle" ${JUA} font-size="17" fill="#6a1b9a">우리 아빠가 제일 좋아하는 별자리!</text><text x="170" y="196" text-anchor="middle" ${JUA} font-size="13" fill="#5d4037">(아빠 사물함 비밀번호래요. 쉿! — 강하늘, 8살)</text>`); }
function notebookHTML() { return PAPER(`🗒️ <b>기사님 수첩</b><br>· 점검 운행: 손님 대신 <b>물주머니 인형 넷</b>(하나에 75 kg — 이름은 물방울·풍덩·찰랑·출렁 ㅎ)을 태우고 한 시간 동안 돌려요.<br>· 승강장에 세울 땐 정지 장치에 <b>곤돌라 속력(1초에 몇 m)</b>을 넣어야 멈출 자리를 딱 맞춰요.<br>· 조종실 열쇠는 늘 ‘북극성 아래’ 보관함에. 비상 운행 열쇠함 카드는 사물함에.`, '#f1f8e9', '#9ccc65'); }
function cardSVG(n, d, note) { return SV('0 0 180 250', 180, `<rect x="4" y="4" width="172" height="242" rx="14" fill="#1a237e" stroke="#ffd54f" stroke-width="4"/><rect x="16" y="16" width="148" height="150" rx="10" fill="#0d1240"/>${planetSVGIcon(n, 90, 92, n === '토성' ? 26 : 40)}<text x="90" y="194" text-anchor="middle" ${JUA} font-size="22" fill="#fff">${n}</text><text x="90" y="234" text-anchor="middle" ${JUA} font-size="34" fill="#ffd54f">${d}</text>${note ? `<text x="90" y="160" text-anchor="middle" ${JUA} font-size="10" fill="#9fa8da">${note}</text>` : ''}`, '#0d1240'); }
function keyboxHTML() { return PAPER(`🔐 <b>비상 운행 열쇠함</b><br>행성 카드 세 장의 숫자를 <b>태양에서 가까운 행성부터</b> 차례로 누르세요.<br><span class="small">(구름봉 직원 셋 — 관장, 별지기, 기사 — 이 한 장씩 보관)</span>`, '#fff3e0', '#ffb74d'); }
/* ===================== A26 텍스처(행성·태양·바닥·벽) ===================== */
function planetTex(c, n) {
  return c.ctex(512, 256, (g, w, h) => {
    const base = PCOL[n] || '#ccc'; g.fillStyle = base; g.fillRect(0, 0, w, h); SEED = n.charCodeAt(0) * 7 + 3;
    const band = (y, hh, col, a) => { g.fillStyle = col; g.globalAlpha = a; g.fillRect(0, y, w, hh); g.globalAlpha = 1; };
    if (n === '목성') { const cols = ['#c99566', '#f2dcb8', '#b8774a', '#efd7b0', '#c58a5c', '#e8c9a0', '#a96d43', '#f3e2c3']; let y = 0; let i = 0; while (y < h) { const hh = 10 + rr() * 22; band(y, hh, cols[i++ % cols.length], .85); y += hh; } for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,255,${rr() * .12})`; g.fillRect(rr() * w, rr() * h, 8 + rr() * 30, 2); } g.fillStyle = '#c0503a'; g.beginPath(); g.ellipse(w * .62, h * .64, 28, 15, 0, 0, 7); g.fill(); }
    else if (n === '토성') { const cols = ['#e8cf8f', '#d9b978', '#f0dca8', '#cfae6c', '#ead59c']; let y = 0, i = 0; while (y < h) { const hh = 14 + rr() * 26; band(y, hh, cols[i++ % cols.length], .9); y += hh; } }
    else if (n === '천왕성') { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#b6eef2'); q.addColorStop(1, '#86d5df'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
    else if (n === '해왕성') { const cols = ['#3f6fd8', '#355fc4', '#4a7be0']; let y = 0, i = 0; while (y < h) { const hh = 18 + rr() * 30; band(y, hh, cols[i++ % 3], 1); y += hh; } g.fillStyle = '#1a3a8c'; g.beginPath(); g.ellipse(w * .4, h * .58, 24, 12, 0, 0, 7); g.fill(); for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(rr() * w, h * .3 + rr() * 20, 20, 2); } }
    else if (n === '지구' || n === '지구2') { g.fillStyle = '#2f6fb8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { g.fillStyle = rr() < .7 ? '#4f9a4a' : '#b99a62'; g.beginPath(); g.ellipse(rr() * w, h * .2 + rr() * h * .6, 20 + rr() * 40, 12 + rr() * 30, rr() * 3, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 16, w, 16); for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(rr() * w, rr() * h, 20 + rr() * 30, 4 + rr() * 6, rr(), 0, 7); g.fill(); } }
    else if (n === '화성') { for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(120,40,20,${.2 + rr() * .3})`; g.beginPath(); g.ellipse(rr() * w, rr() * h, 10 + rr() * 40, 6 + rr() * 16, rr() * 3, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.fillRect(0, 0, w, 12); }
    else if (n === '금성') { for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(${rr() < .5 ? '255,240,200' : '200,170,110'},.25)`; g.beginPath(); g.ellipse(rr() * w, rr() * h, 30 + rr() * 60, 6 + rr() * 10, rr() * .4, 0, 7); g.fill(); } }
    else { for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${rr() < .5 ? '60,60,60' : '210,210,210'},.35)`; g.beginPath(); g.arc(rr() * w, rr() * h, 2 + rr() * 9, 0, 7); g.fill(); } }
  });
}
function ringTex(c) { return c.ctex(256, 8, (g, w, h) => { for (let x = 0; x < w; x++) { const u = x / w; let a = .75 + .2 * Math.sin(u * 60) ; if (u > .55 && u < .6) a = .08; if (u < .05) a = .2; g.fillStyle = `rgba(${226 - u * 40 | 0},${204 - u * 40 | 0},${150 - u * 30 | 0},${a})`; g.fillRect(x, 0, 1, h); } }); }
/* RingGeometry는 uv가 평면 기준이라, 반지름 방향으로 무늬가 가도록 uv를 바꿔요 */
function saturnRing(c, r0, r1) { const { THREE } = c; const geo = new THREE.RingGeometry(r0, r1, 96, 1); const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)); uv.setXY(i, (r - r0) / (r1 - r0), .5); } const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: ringTex(c), transparent: true, side: THREE.DoubleSide, roughness: .8, depthWrite: false })); m.rotation.x = -Math.PI / 2; return m; }
function sunTex(c) { return c.ctex(512, 256, (g, w, h) => { g.fillStyle = '#ff8f00'; g.fillRect(0, 0, w, h); SEED = 717; for (let i = 0; i < 2600; i++) { const v = rr(); g.fillStyle = v < .5 ? 'rgba(255,214,80,.35)' : 'rgba(220,90,0,.3)'; g.beginPath(); g.arc(rr() * w, rr() * h, 1.5 + rr() * 5, 0, 7); g.fill(); } for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(120,30,0,.55)'; g.beginPath(); g.arc(rr() * w, h * .3 + rr() * h * .4, 3 + rr() * 6, 0, 7); g.fill(); } }); }
function carpetTex(c) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#18204a'; g.fillRect(0, 0, w, h); SEED = 88; for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rr() < .5 ? '40,52,110' : '14,18,44'},.7)`; g.fillRect(rr() * w, rr() * h, 2, 2); } for (let i = 0; i < 24; i++) { g.fillStyle = 'rgba(255,236,170,.75)'; const x = rr() * w, y = rr() * h, s = 2 + rr() * 3; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, r = k % 2 ? s * .45 : s; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); } }, [6, 3]); }
function wallStarTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#121838'; g.fillRect(0, 0, w, h); SEED = 61; for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${.3 + rr() * .7})`; g.fillRect(rr() * w, rr() * h, 1 + (rr() < .2), 1 + (rr() < .2)); } }, rep); }
function deckTex(c, rep) { return plankTex(c, rep, [96, 78, 62], { n: 8 }); }
/* ===================== 방 1: 우주 전시관 ===================== */
const RLsel = s => s === 'redLight';
/* 화면을 빨갛게(빨간 손전등) — 카메라 바로 앞 얇은 판 */
function screenTint(c, col = 0xff2a1a) { const { THREE } = c; const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 997; m.visible = false; return m; }
function tintUpdate(m, cam, op) { if (!m || !cam) return; m.visible = op > .005; if (!m.visible) return; m.material.opacity = op; const d = .12, h = 2 * d * Math.tan((cam.fov || 70) * D2R / 2) * 1.1, w = h * (cam.aspect || 1.6) * 1.1; m.position.copy(cam.position); m.quaternion.copy(cam.quaternion); m.translateZ(-d); m.scale.set(w, h, 1); }
/* 손전등 불빛(흰색/빨간색) */
function handLight(c) { const { THREE } = c; const s = new THREE.SpotLight(0xffffff, 0, 11, .46, .6, 1.4); const t = new THREE.Object3D(); s.target = t; return { s, t }; }
function handLightUpdate(L, cam, sel) { if (!L || !cam) return; const on = sel === 'flash' || sel === 'redLight'; L.s.intensity = on ? (sel === 'flash' ? 26 : 30) : 0; L.s.color.setHex(sel === 'flash' ? 0xfff6e0 : 0xff3322); if (!on) return; L.s.position.copy(cam.position); const f = new c_V3(0, 0, -1).applyQuaternion(cam.quaternion); L.t.position.copy(cam.position).addScaledVector(f, 4); }
let c_V3 = null;
function posterCanvasTex(c, decoded) { return c.ctex(512, 452, (g, w, h) => {
  g.fillStyle = decoded ? '#f6c6c6' : '#fff8f0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5c6bc0'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
  const dark = decoded ? '#2a1010' : '#283593'; TXT(g, '🔭 별 관측 안내', w / 2, 44, 34, dark); TXT(g, '별을 볼 땐 빨간 불빛! 흰 불빛은 눈의 어둠 적응을 깨요.', w / 2, 88, 19, decoded ? '#2a1010' : '#333');
  const tc = decoded ? '#101010' : '#8aa8d6'; TXT(g, '★ 옥상 관측대 문 번호 — 관장님의 어림 퀴즈 ★', w / 2, 140, 22, tc);
  const L = ['① 별 캠프 사람 모두 곤돌라를 타려면 몇 대? (올림)', '② 캠프 용돈으로 별 사탕 몇 봉지까지? (버림)', '③ 천문대 높이, 백의 자리까지 반올림 → 백의 자리 숫자', '→ ①②③ 차례로 다이얼에!']; L.forEach((s, i) => TXT(g, s, w / 2, 196 + i * 52, 20, tc));
  if (!decoded) { SEED = 4242; for (let i = 0; i < 420; i++) { const x = 20 + rr() * (w - 40), y = 118 + rr() * (h - 140); g.strokeStyle = `rgba(229,57,53,${.7 + rr() * .3})`; g.lineWidth = 3 + rr() * 5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (rr() - .5) * 60, y + (rr() - .5) * 40, x + (rr() - .5) * 90, y + (rr() - .5) * 30); g.stroke(); } }
}); }
function issModule(c) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const wm = M(0xeceff1, { r: .6, side: THREE.DoubleSide });
  const pt = c.ctex(1024, 512, (q, w, h) => { q.fillStyle = '#d9d4c7'; q.fillRect(0, 0, w, h); SEED = 5150; const cw = w / 9, ch = h / 6; for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { const x = i * cw, y = j * ch; const v = rr(); q.fillStyle = v < .15 ? '#c8d6e5' : v < .25 ? '#e9e4d6' : '#dcd6c8'; q.fillRect(x + 4, y + 4, cw - 8, ch - 8); q.strokeStyle = '#9e9686'; q.lineWidth = 3; q.strokeRect(x + 4, y + 4, cw - 8, ch - 8); if (v > .6) { q.fillStyle = '#5c6bc0'; q.fillRect(x + cw * .2, y + ch * .3, cw * .25, ch * .12); q.fillStyle = '#fff'; q.fillRect(x + cw * .5, y + ch * .3, cw * .3, ch * .08); } if (v > .85) { q.fillStyle = '#263238'; for (let k = 0; k < 4; k++) { q.beginPath(); q.arc(x + cw * (.25 + k * .17), y + ch * .7, 5, 0, 7); q.fill(); } } if (v < .1) { q.strokeStyle = '#37474f'; q.lineWidth = 5; q.beginPath(); q.moveTo(x + cw * .2, y + ch * .5); q.lineTo(x + cw * .8, y + ch * .5); q.stroke(); } } for (let k = 0; k < 7; k++) { q.strokeStyle = ['#e53935', '#1e88e5', '#fdd835', '#43a047'][k % 4]; q.lineWidth = 3; q.beginPath(); const y = rr() * h; q.moveTo(0, y); q.bezierCurveTo(w * .3, y + 30, w * .6, y - 30, w, y + 10); q.stroke(); } q.fillStyle = '#ffca28'; for (let k = 0; k < 3; k++) q.fillRect(w * (.2 + k * .3), 0, 10, h); });
  const pm2 = M(0xffffff, { r: .7, side: THREE.DoubleSide, map: pt });
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 6, 40, 1, true, 240 * D2R, 240 * D2R), pm2); shell.rotation.z = Math.PI / 2; shell.position.y = 1.7; g.add(shell);
  for (const x of [-3, 3]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, .09, 8, 40), M(0xb0bec5, { m: .5, r: .4 })); ring.rotation.y = Math.PI / 2; ring.position.set(x, 1.7, 0); g.add(ring); const cap = new THREE.Mesh(new THREE.CircleGeometry(1.5, 40), wm); cap.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; cap.position.set(x, 1.7, 0); g.add(cap); }
  for (let i = -2; i <= 2; i++) { const tg = new THREE.TorusGeometry(1.46, .035, 6, 40, 240 * D2R); tg.rotateZ(60 * D2R); tg.rotateY(Math.PI / 2); const rib = new THREE.Mesh(tg, M(0xcfd8dc, { r: .5 })); rib.position.set(i * 1.2, 1.7, 0); g.add(rib); }
  g.add(at(box(6, .08, 1.6, M(0x90a4ae, { r: .7 })), 0, .36, .55));
  for (const z of [.95, 1.1]) g.add(at(box(5.6, .05, .05, M(0xffca28, { r: .4 })), 0, z + .8, 1.15));
  const bag = new THREE.Mesh(new THREE.CapsuleGeometry(.36, 1.15, 6, 14), M(0x1e88e5, { r: .7 })); bag.position.set(-.9, 1.62, 1.18); bag.scale.z = .5; g.add(bag); g.add(at(box(.5, .05, .05, M(0x424242)), -.9, 2.1, 1.24));
  const port = new THREE.Mesh(new THREE.CircleGeometry(.36, 30), new THREE.MeshBasicMaterial({ map: planetTex(c, '지구') })); port.position.set(1.4, 1.9, 1.38); port.rotation.y = Math.PI; g.add(port); g.add(at(new THREE.Mesh(new THREE.TorusGeometry(.38, .05, 8, 30), M(0x78909c, { m: .6 })), 1.4, 1.9, 1.36));
  g.add(at(box(.6, .4, .04, M(0x263238, { e: 0x1565c0, ei: .5 })), .4, 2.15, 1.34));
  const sg = label(c, 2.4, .42, '우주 정거장 체험관', '#0d47a1', '#ffffff', 22); sg.position.set(0, 3.45, -.9); sg.rotation.y = Math.PI; g.add(sg);
  return g;
}
const room1 = {
  id: 'hall', name: '우주 전시관',
  bounds: { type: 'rect', hw: 12, hd: 6 },
  start: { x: -6, z: 4.85, yaw: .3 },
  backStart: { x: 10.3, z: -3.7, yaw: Math.PI / 2 },
  bg: 0x0a0f24, exposure: 1.2, models: [], decoys: ['lift', 'planetar', 'scale', 'meteor', 'suit', 'gacha'],
  intro: '으아, 깜빡 잠들었어요! 시계는 밤 10시 47분… 막차는 10시 30분이었는데! 창밖 언덕 위에서 빨간 눈 하나가 끼이이익—',
  hints: [
    '체험관 바닥의 <b>내 가방</b>부터 열어 봐요. <b>행성 정보 키오스크</b>의 표를 보면 <b>안내 데스크 서랍</b>의 수수께끼를 풀 수 있어요. 서랍에서 나온 것은 손전등과 <b>합칠</b> 수 있어요.',
    '수수께끼: 지구보다 작은 행성은 수성·금성·화성이에요. 크기가 1.0에 가장 가까운 행성, 거리가 10쯤인 행성을 찾아요. <b>빨간 손전등</b>을 고르고 북쪽 벽 가운데 <b>별 관측 안내 포스터</b>를 비추면 숨은 글씨가 보여요. 퀴즈에 쓸 수는 동쪽 벽(단체 사진·케이블카 포스터·높이 표지판), 기념품 가게, 활동지에 있어요.',
    '서랍: ① 화성 ② 금성 ③ 토성. 손전등 + 빨간 셀로판지 = 빨간 손전등. 옥상 문: 29명 ÷ 8명 = 3.6… → <b>올림 4</b>대 · 3,800원 ÷ 1,000원 → <b>버림 3</b>봉지 · 1,247 m → 1,200 m → <b>2</b>. 다이얼 <b>4·3·2</b>.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; c_V3 = THREE.Vector3; SEED = 2611;
    const r = { P, camR: c.camera };
    P.add(new THREE.HemisphereLight(0x8fa0e0, 0x1a1a2a, .75)); P.add(new THREE.AmbientLight(0x3a4070, .5));
    /* 바닥·천장·벽 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(24, 12), M(0xffffff, { r: .95, map: carpetTex(c) })); fl.rotation.x = -Math.PI / 2; P.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(24, 12), new THREE.MeshBasicMaterial({ map: wallStarTex(c, [6, 3]), color: 0x9fa8da })); ce.rotation.x = Math.PI / 2; ce.position.y = 8; P.add(ce);
    const wm = M(0xffffff, { r: .9, map: wallStarTex(c, [5, 2]) }); P.add(plane(c, 24, 8, wm, 0, 4, 6, Math.PI)); P.add(plane(c, 12, 8, wm, -12, 4, 0, Math.PI / 2)); P.add(plane(c, 12, 8, wm, 12, 4, 0, -Math.PI / 2));
    const nw = M(0x161c40, { r: .8 }); P.add(at(box(24, .9, .3, nw), 0, .45, -6.05)); P.add(at(box(24, 1.4, .3, nw), 0, 7.3, -6.05)); P.add(at(box(1.6, 5.7, .3, nw), 0, 3.75, -6.05)); for (const s of [-1, 1]) P.add(at(box(.8, 5.7, .3, nw), s * 11.6, 3.75, -6.05));
    const fm = M(0x0d1026, { r: .6, m: .3 }); for (const x of [-8.6, -6, -3.4, 3.4, 6, 8.6]) P.add(at(box(.1, 5.7, .14, fm), x, 3.75, -6)); for (const s of [-1, 1]) P.add(at(box(10.4, .1, .14, fm), s * 6, 3.8, -6));
    const glass = new THREE.MeshStandardMaterial({ color: 0x9fb8ff, roughness: .05, metalness: .2, transparent: true, opacity: .07, depthWrite: false }); for (const s of [-1, 1]) P.add(plane(c, 10.4, 5.7, glass, s * 6, 3.75, -5.95));
    /* 바깥: 산·거인·하늘 */
    const off = HALL_OFF; P.add(terrainMesh(c, off, 160, 60, -10, -20)); P.add(summitProps(c, off));
    const G = giantExterior(c); G.g.position.set(DOME_OFF.x - off.x, DOME_OFF.y - off.y, DOME_OFF.z - off.z); P.add(G.g); r.G = G;
    const br = bridge(c, [-17 - off.x, -8 - off.z], [-20.55 - off.x, -16.35 - off.z]); br.position.y = -off.y; P.add(br);
    const roofEdge = at(box(26, .3, .3, M(0x37474f)), -off.x - 8 + 8, -off.y + .1, -8 - off.z + .3); P.add(roofEdge);
    r.sky = skyDome(c); P.add(r.sky);
    /* 태양 */
    const sunT = sunTex(c); const sun = new THREE.Mesh(new THREE.SphereGeometry(3.4, 48, 32, Math.PI / 2, Math.PI), new THREE.MeshBasicMaterial({ map: sunT, color: 0xffe0b0 })); sun.position.set(-12.35, 4.2, 0); P.add(sun); r.sunT = sunT;
    const sg1 = sprite(c, glowTex(c, '255,170,60'), 11, .55); sg1.position.set(-10.6, 4.2, 0); P.add(sg1); r.sunGlow = sg1;
    const sunL = new THREE.PointLight(0xffa64d, 30, 15, 1.1); sunL.position.set(-8.6, 4.2, 0); P.add(sunL);
    const sunSign = label(c, 2.6, .5, '태양 — 지름이 지구의 약 109배!', '#e65100', '#fff8e1', 20); sunSign.position.set(-8.75, 1.0, 2.6); sunSign.rotation.y = Math.PI / 2; P.add(sunSign);
    col(-10.1, 0, 1.45); col(-10.2, 1.9, 1.05); col(-10.2, -1.9, 1.05); col(-10.6, 2.9, .6); col(-10.6, -2.9, .6);
    /* 매달린 행성(크기 비교) */
    const ZP = -1.4; const PL = [['수성', -7.6, 4.8, .1], ['금성', -6.5, 4.7, .23], ['지구', -5.1, 4.6, .25], ['화성', -3.9, 4.8, .13], ['목성', -1.2, 5.4, 1.4], ['토성', 3.4, 5.0, 1.17], ['천왕성', 7.0, 4.9, .5], ['해왕성', 9.6, 4.8, .49]];
    r.planets = []; for (const [n, x, y, rad] of PL) { const m = new THREE.Mesh(new THREE.SphereGeometry(rad, 40, 24), M(0xffffff, { r: .85, map: planetTex(c, n) })); m.position.set(x, y, ZP); m.rotation.z = n === '천왕성' ? 1.6 : .1; P.add(m); r.planets.push(m); P.add(rod(c, [x, y + rad, ZP], [x, 8, ZP], .008, M(0xb0bec5), 4));
      const tag = label(c, Math.max(1.1, rad * 1.4), .42, n, '#1a237e', '#ffffff', 22); tag.rotation.x = -Math.PI / 2; tag.position.set(x, .012, ZP + Math.max(.9, rad + .5)); P.add(tag); }
    const moon = sph(.07, M(0xbdbdbd, { r: .9 }), 16); moon.position.set(-4.62, 4.75, ZP); P.add(moon);
    const ringG = new THREE.Group(); ringG.position.set(3.4, 5.0, ZP); ringG.rotation.z = .42; ringG.add(saturnRing(c, 1.45, 2.65)); P.add(ringG);
    const card = new THREE.Mesh(new THREE.PlaneGeometry(.5, .34), new THREE.MeshBasicMaterial({ map: c.ctex(128, 88, (g, w, h) => { g.fillStyle = '#1a237e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd54f'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); g.fillStyle = '#e8cf8f'; g.beginPath(); g.arc(w / 2, h / 2, 24, 0, 7); g.fill(); g.fillStyle = '#ffd54f'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.fillText('★', w / 2, h / 2 + 8); }), side: THREE.DoubleSide })); card.rotation.x = -Math.PI / 2; card.position.set(0, .02, 2.15); ringG.add(card); r.card = card;
    const glint = sprite(c, glowTex(c, '255,255,230'), .9, .9); glint.position.set(3.4, 5.08, ZP + 2.15); P.add(glint); r.glint = glint;
    const satG = new THREE.Group(); satG.position.set(3.4, 0, ZP + 2.15); const hb = at(box(1.1, .9, 1.1, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })), 0, 5.0, 0); satG.add(hb); P.add(satG); obj('saturn', satG, [3.4, 2.2], '토성 모형', 2.2);
    /* 바닥 거리 띠: 태양에서 해왕성까지 */
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(22.2, .5), new THREE.MeshBasicMaterial({ map: c.ctex(2048, 46, (g, w, h) => { g.fillStyle = '#0d1236'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffca28'; g.fillRect(0, h / 2 - 2, w, 4); const sc = (w - 30) / 30; PLANETS.forEach(([n, , d]) => { const x = 10 + d * sc; g.fillStyle = PCOL[n]; g.beginPath(); g.arc(x, h / 2, 9, 0, 7); g.fill(); g.font = '15px Jua, sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'center'; if (d > 3) g.fillText(n, x, 13); }); g.font = '17px Jua, sans-serif'; g.textAlign = 'left'; g.fillStyle = '#fff59d'; g.fillText('← 태양에서 해왕성까지: 행성 사이 거리를 줄여서 나타냈어요 (안쪽 행성 넷은 태양 곁에 모여 있어요)', 380, 40); }) })); strip.rotation.x = -Math.PI / 2; strip.position.set(-.8, .011, 1.75); P.add(strip);
    /* 우주 정거장 체험관(시작) */
    const iss = issModule(c); iss.position.set(-6, 0, 4.45); P.add(iss); for (const [x, z] of [[-9.05, 4.4], [-9.05, 5.3], [-2.95, 4.4], [-2.95, 5.3]]) col(x, z, .45);
    const bagG = new THREE.Group(); bagG.position.set(-5.0, 0, 5.15); bagG.add(at(box(.5, .34, .26, M(0xff7043, { r: .8 })), 0, .55, 0)); bagG.add(at(box(.36, .08, .27, M(0xffca28, { r: .7 })), 0, .66, 0)); P.add(bagG); obj('bag', bagG, [-5.0, 4.15], '내 별 캠프 가방', 1.6);
    /* 행성 정보 키오스크 */
    const kG = new THREE.Group(); kG.position.set(-1.0, 0, 2.75); kG.rotation.y = Math.PI; kG.add(at(box(.5, 1.0, .5, M(0x263238, { r: .5, m: .4 })), 0, .5, 0)); const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .7), new THREE.MeshBasicMaterial({ map: c.ctex(330, 210, (g, w, h) => { g.fillStyle = '#0d47a1'; g.fillRect(0, 0, w, h); TXT(g, '🪐 행성 비교표 (지구 = 1)', w / 2, 22, 18, '#fff'); PLANETS.forEach(([n, s, d], i) => { const y = 50 + i * 20; TXT(g, n, 50, y, 14, '#fff59d'); TXT(g, s.toFixed(1), 160, y, 14, '#fff'); TXT(g, d.toFixed(1), 260, y, 14, '#fff'); }); }) })); scr.position.set(0, 1.12, -.1); scr.rotation.x = -.75; kG.add(scr); kG.add(at(box(1.2, .06, .8, M(0x37474f, { m: .4 })), 0, 1.0, 0)); P.add(kG); col(-1.0, 2.75, .55); obj('kiosk', kG, [-1.0, 1.55], '행성 정보 키오스크', 1.6);
    const kL = new THREE.PointLight(0x64b5f6, 3, 4, 1.5); kL.position.set(-1, 1.6, 2.4); P.add(kL);
    /* 안내 데스크 */
    const dG = new THREE.Group(); dG.position.set(4.2, 0, 4.0); const dm = M(0xeceff1, { r: .5 }); dG.add(at(box(2.6, 1.05, .7, dm), 0, .52, 0)); dG.add(at(box(2.8, .06, .9, M(0x1565c0, { r: .4 })), 0, 1.08, 0)); dG.add(at(box(.7, .22, .04, M(0xb0bec5, { r: .4 })), .5, .78, -.37)); dG.add(at(box(.18, .04, .05, M(0x546e7a, { m: .6 })), .5, .78, -.4));
    const rc = new THREE.Mesh(new THREE.PlaneGeometry(.3, .2), new THREE.MeshBasicMaterial({ color: 0xfff8e1 })); rc.position.set(-.3, 1.22, -.2); rc.rotation.x = -.3; dG.add(rc); dG.add(at(cyl(.02, .02, .4, M(0x424242), 6), -.9, 1.3, 0)); dG.add(at(cyl(.12, .04, .12, M(0xffb300, { e: 0xffb300, ei: .6 }), 10), -.9, 1.5, -.05));
    const dsg = label(c, 1.8, .4, '안내 데스크', '#1565c0', '#ffffff', 22); dsg.position.set(0, 2.0, -.45); dsg.rotation.y = Math.PI; dG.add(dsg); P.add(dG); col(3.4, 4.0, .7); col(5.0, 4.0, .7); obj('desk', dG, [4.2, 2.7], '안내 데스크 서랍', 1.7);
    const dL = new THREE.PointLight(0xffc870, 3, 5, 1.5); dL.position.set(3.3, 1.7, 3.8); P.add(dL); for (const [x, y, z, i, d] of [[10.4, 3.2, .4, 7, 7], [-2, 6.6, 3.2, 8, 10], [6, 6.6, 3.2, 8, 10]]) { const L = new THREE.PointLight(0xfff0d8, i, d, 1.3); L.position.set(x, y, z); P.add(L); }
    /* 별 관측 안내 포스터(빨간 줄 속 숨은 글씨) */
    const pG = new THREE.Group(); pG.position.set(0, 0, -5.86); r.posterN = posterCanvasTex(c, false); r.posterD = posterCanvasTex(c, true); const pm = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.28), new THREE.MeshStandardMaterial({ map: r.posterN, roughness: .8 })); pm.position.y = 2.25; pG.add(pm); r.posterM = pm; P.add(pG); obj('poster', pG, [0, -3.95], '별 관측 안내 포스터', 2.0);
    /* 동쪽 벽: 옥상 문·표지판·포스터·사진·승강기 */
    const rdG = new THREE.Group(); rdG.position.set(11.92, 0, -3.7); for (const s of [-1, 1]) { rdG.add(at(box(.08, 2.5, .8, M(0x8796a5, { r: .45, m: .35 })), 0, 1.25, s * .42)); rdG.add(at(box(.06, .06, .6, M(0xcfd8dc, { m: .8, r: .3 })), -.06, 1.05, s * .42)); } rdG.add(at(box(.1, .1, 1.8, M(0x263238)), 0, 2.55, 0));
    const rsg = label(c, 1.8, .4, '옥상 관측대 ↑', '#4a148c', '#ffffff', 22); rsg.rotation.y = -Math.PI / 2; rsg.position.set(-.06, 2.9, 0); rdG.add(rsg); rdG.add(at(box(.08, .32, .22, M(0x212121, { e: 0x7c4dff, ei: .6 })), -.05, 1.35, -1.05)); P.add(rdG); { const L = new THREE.PointLight(0xfff0d8, 5, 4.2, 1.3); L.position.set(11.1, 2.7, -3.7); P.add(L); } obj('roofdoor', rdG, [10.5, -3.7], '옥상 관측대 문', 1.8);
    const clk = new THREE.Mesh(new THREE.CircleGeometry(.4, 30), new THREE.MeshBasicMaterial({ map: c.ctex(128, 128, (g, w, h) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.strokeStyle = '#333'; g.lineWidth = 4; g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillStyle = '#333'; g.fillRect(64 + Math.sin(a) * 52 - 2, 64 - Math.cos(a) * 52 - 2, 4, 4); } const hA = (10 + 47 / 60) / 12 * Math.PI * 2, mA = 47 / 60 * Math.PI * 2; g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.sin(hA) * 30, 64 - Math.cos(hA) * 30); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.sin(mA) * 46, 64 - Math.cos(mA) * 46); g.stroke(); }) })); clk.position.set(11.93, 4.4, -3.7); clk.rotation.y = -Math.PI / 2; P.add(clk);
    const wallBoard = (id, z, y, w, h, tex, lab) => { const g = new THREE.Group(); g.position.set(11.92, 0, z); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { r: .8, map: tex })); m.position.y = y; m.rotation.y = -Math.PI / 2; g.add(m); g.add(at(box(.04, h + .08, w + .08, M(0x37474f)), .03, y, 0)); P.add(g); obj(id, g, [10.7, z], lab, 1.7); return g; };
    wallBoard('plaque', -1.6, 1.7, .9, .45, c.ctex(256, 128, (g, w, h) => { g.fillStyle = '#d7b98e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5d4037'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); TXT(g, '구름봉 천문대', w / 2, 38, 26, '#3e2723'); TXT(g, '해발 1,247 m', w / 2, 88, 34, '#3e2723'); }), '높이 표지판');
    wallBoard('cposter', .4, 2.2, 1.1, .75, c.ctex(256, 175, (g, w, h) => { g.fillStyle = '#e3f2fd'; g.fillRect(0, 0, w, h); TXT(g, '🚡 구름봉 케이블카', w / 2, 26, 22, '#0d47a1'); g.strokeStyle = '#37474f'; g.lineWidth = 3; g.beginPath(); g.moveTo(20, 60); g.lineTo(236, 140); g.stroke(); g.fillStyle = '#c62828'; g.fillRect(110, 88, 34, 26); TXT(g, '한 대에 8명', w / 2, 158, 22, '#c62828'); }), '케이블카 포스터');
    wallBoard('photo', 2.5, 2.2, 1.2, .78, c.ctex(256, 168, (g, w, h) => { g.fillStyle = '#1a237e'; g.fillRect(0, 0, w, h); g.fillStyle = '#283593'; g.fillRect(14, 30, w - 28, 96); for (let i = 0; i < 29; i++) { const x = 26 + (i % 15) * 14.5, y = i < 15 ? 66 : 98; g.fillStyle = '#f6d2b0'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.fillStyle = ['#ffca28', '#66bb6a', '#ef5350', '#42a5f5'][i % 4]; g.fillRect(x - 5, y + 5, 10, 12); } TXT(g, '별 캠프 단체 사진', w / 2, 16, 16, '#fff59d'); TXT(g, '5학년 3반 27명 + 선생님 2명', w / 2, 146, 17, '#fff'); }), '단체 사진');
    const lfG = new THREE.Group(); lfG.position.set(11.9, 0, 3.9); lfG.add(at(box(.1, 2.3, 1.4, M(0x90a4ae, { m: .7, r: .3 })), 0, 1.15, 0)); lfG.add(at(box(.06, 2.3, .02, M(0x37474f)), -.05, 1.15, 0)); const lsg = label(c, .9, .3, '승강기', '#37474f', '#fff', 20); lsg.rotation.y = -Math.PI / 2; lsg.position.set(-.07, 2.6, 0); lfG.add(lsg); P.add(lfG); obj('lift', lfG, [10.6, 3.9], '승강기', 1.6);
    /* 남쪽 벽: 천체 투영관 문, 기념품 가게, 뽑기 기계 */
    const ptG = new THREE.Group(); ptG.position.set(.6, 0, 5.92); for (const s of [-1, 1]) ptG.add(at(box(.9, 2.6, .08, M(0x4a148c, { r: .6 })), s * .46, 1.3, 0)); const psg = label(c, 2.2, .42, '천체 투영관 · 오늘 상영 끝', '#311b92', '#ffffff', 20); psg.rotation.y = Math.PI; psg.position.set(0, 3.0, -.06); ptG.add(psg); P.add(ptG); obj('planetar', ptG, [.6, 4.7], '천체 투영관 문', 1.6);
    const shG = new THREE.Group(); shG.position.set(9.3, 0, 5.4); const wd = M(0x6d4c41, { r: .8 }); shG.add(at(box(4.4, 2.0, .06, wd), 0, 1.0, .24)); for (const x of [-2.2, 2.2]) shG.add(at(box(.06, 2.0, .5, wd), x, 1.0, 0)); for (const y of [.45, 1.0, 1.55]) shG.add(at(box(4.4, .04, .48, M(0x8d6e63, { r: .7 })), 0, y, 0)); const jm = [0xffd54f, 0xf48fb1, 0x81d4fa].map(cc => new THREE.MeshStandardMaterial({ color: cc, roughness: .3, transparent: true, opacity: .88 })); for (let k = 0; k < 3; k++) for (let j = 0; j < 9; j++) { const jar = at(cyl(.11, .11, .24, jm[(j + k) % 3], 10), -1.9 + j * .475, .59 + k * .55, -.05); shG.add(jar); }
    const ptag = label(c, 1.2, .34, '별 사탕 1봉지 1,000원', '#fff59d', '#c62828', 18); ptag.rotation.y = Math.PI; ptag.position.set(0, 2.15, -.27); shG.add(ptag); const shsg = label(c, 2.2, .42, '🛍️ 기념품 가게', '#00695c', '#ffffff', 22); shsg.rotation.y = Math.PI; shsg.position.set(0, 2.7, -.2); shG.add(shsg);
    for (const [x, n, s] of [[-1.3, '목성', .26], [0, '지구', .2], [1.3, '토성', .22]]) shG.add(at(sph(s, M(0xffffff, { r: .9, map: planetTex(c, n) }), 16), x, 2.06, -.05)); P.add(shG); for (const x of [7.8, 9.3, 10.8]) col(x, 5.45, .6); obj('shop', shG, [9.3, 4.05], '기념품 가게', 1.8);
    const gaG = new THREE.Group(); gaG.position.set(6.7, 0, 5.3); gaG.add(at(box(.7, 1.0, .6, M(0xe53935, { r: .5 })), 0, .5, 0)); gaG.add(at(sph(.36, new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .35, roughness: .1 }), 18), 0, 1.36, 0)); for (let i = 0; i < 6; i++) gaG.add(at(sph(.08, M([0xffeb3b, 0x4fc3f7, 0xab47bc][i % 3]), 8), (rr() - .5) * .4, 1.2 + rr() * .3, (rr() - .5) * .4)); const gsg = label(c, .9, .26, '행성 카드 뽑기', '#ffeb3b', '#b71c1c', 16); gsg.rotation.y = Math.PI; gsg.position.set(0, .8, -.31); gaG.add(gsg); P.add(gaG); col(6.7, 5.3, .5); obj('gacha', gaG, [6.7, 4.1], '뽑기 기계', 1.5);
    /* 북쪽: 우주복, 운석, 행성 몸무게 저울 */
    const suG = new THREE.Group(); suG.position.set(9.4, 0, -4.6); const su = person(c, { top: 0xf5f5f5, bot: 0xeeeeee, skin: 0xf5f5f5, hair: 0xf5f5f5, shoe: 0x9e9e9e }); suG.add(su.g); suG.add(at(sph(.27, new THREE.MeshStandardMaterial({ color: 0xffd54f, roughness: .05, metalness: .6, transparent: true, opacity: .7 }), 20), 0, 1.64, .04)); suG.add(at(box(.4, .5, .22, M(0xeceff1)), 0, 1.25, -.22));
    const capM = M(0xff7043, { r: .8 }); const capm = new THREE.Mesh(new THREE.SphereGeometry(.29, 18, 8, 0, Math.PI * 2, 0, 1.2), capM); capm.position.set(0, 1.7, .02); suG.add(capm); suG.add(at(box(.24, .03, .2, capM), 0, 1.78, .27)); suG.add(at(cyl(.5, .55, .12, M(0x37474f), 20), 0, .06, 0)); P.add(suG); col(9.4, -4.6, .55); obj('suit', suG, [9.4, -3.3], '우주복', 1.6);
    const meG = new THREE.Group(); meG.position.set(-8.6, 0, -4.4); meG.add(at(cyl(.4, .45, .9, M(0x37474f, { r: .5 }), 16), 0, .45, 0)); const rock = boulder(c, .42, M(0x4e4a46, { r: .6, m: .5 }), 9); rock.position.y = 1.08; meG.add(rock); meG.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .7, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .12, side: THREE.DoubleSide })), 0, 1.25, 0)); P.add(meG); col(-8.6, -4.4, .5); obj('meteor', meG, [-8.6, -3.1], '운석', 1.6);
    const scG = new THREE.Group(); scG.position.set(-3.0, 0, -4.55); scG.add(at(box(.9, .12, .9, M(0x90a4ae, { m: .5 })), 0, .06, 0)); scG.add(at(box(.1, 1.2, .1, M(0x607d8b)), 0, .66, -.4)); const scr2 = new THREE.Mesh(new THREE.PlaneGeometry(.7, .45), new THREE.MeshBasicMaterial({ map: c.ctex(200, 128, (g, w, h) => { g.fillStyle = '#004d40'; g.fillRect(0, 0, w, h); TXT(g, '행성 몸무게 저울', w / 2, 24, 18, '#a7ffeb'); TXT(g, '올라가 보세요!', w / 2, 76, 22, '#fff'); }) })); scr2.position.set(0, 1.35, -.35); scG.add(scr2); P.add(scG); obj('scale', scG, [-3.0, -3.25], '행성 몸무게 저울', 1.6);
    /* 창(외눈 거인이 보여요) */
    const wG = new THREE.Group(); wG.position.set(-5.6, 0, -5.85); const wh = at(box(5, 4, .05, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })), 0, 3.6, 0); wG.add(wh); P.add(wG); obj('window', wG, [-5.6, -4.2], '북쪽 큰 창', 2.4);
    /* 긴 의자 */
    for (const [x, z] of [[-3.4, .55], [6.4, -.2]]) { const b = new THREE.Group(); b.position.set(x, 0, z); b.add(at(box(2, .1, .5, M(0x5c6bc0, { r: .7 })), 0, .45, 0)); for (const s of [-1, 1]) b.add(at(box(.08, .45, .4, M(0x283593)), s * .85, .22, 0)); P.add(b); col(x - .6, z, .38); col(x + .6, z, .38); }
    /* 비상구 등 */
    for (const [x, z, ry] of [[11.9, -2.5, -Math.PI / 2], [-11.9, 4.4, Math.PI / 2]]) { const e = label(c, .6, .22, '🏃 비상구', '#2e7d32', '#ffffff', 16); e.position.set(x, 2.95, z); e.rotation.y = ry; P.add(e); }
    r.tint = screenTint(c); P.add(r.tint); r.hl = handLight(c); P.add(r.hl.s); P.add(r.hl.t);
    return r;
  },
  objects: {
    bag(a, sel) { if (sel) { a.wrongItem(); return; } a.done('bag'); a.setFlag('bag'); if (!a.has('flash') && !a.flag('gotFlash')) { a.setFlag('gotFlash'); a.give('flash', '가방 속 내 손전등이에요.'); setTimeout(() => a.look('📄 별 캠프 활동지', activitySVG(), 'activity'), 1300); return; } a.look('📄 별 캠프 활동지', activitySVG(), 'activity'); },
    kiosk(a, sel) { if (sel && !RLsel(sel) && sel !== 'flash') { a.wrongItem(); return; } a.done('kiosk'); a.look('🪐 행성 정보 키오스크', kioskSVG(), 'kiosk'); },
    desk(a, sel) { if (sel && !RLsel(sel) && sel !== 'flash') { a.wrongItem(); return; }
      if (a.flag('desk')) { a.toast('서랍은 비어 있어요. 셀로판지는 이미 챙겼어요.', 1800); return; }
      a.lock({ type: 'match', title: '🗄️ 안내 데스크 서랍 — 행성 수수께끼', intro: riddleHTML(), left: RIDDLES, right: PLANETS.map(p => p[0]), answer: [3, 1, 5],
        ok: '딸깍! 서랍이 열렸어요.', no: '행성 정보 키오스크의 표에서 크기와 거리를 하나씩 견주어 봐요.',
        onSolve: () => { a.setFlag('desk'); a.done('desk'); a.give('cello', '“셀로판지를 손전등에 씌우면 별 보기 손전등 완성!” — 관장님 쪽지'); } }); },
    poster(a, sel) {
      if (RLsel(sel)) { a.done('poster'); a.setFlag('posterRead'); a.look('🔴 빨간 불빛으로 비춘 포스터', posterSVG(true) + '<p class="small">빨간 줄은 빨간 불빛 속에서 종이 색과 같아져 사라지고, 파란 글씨만 까맣게 또렷해졌어요!</p>', 'poster'); return; }
      if (sel === 'flash') { a.toast('흰 불빛으로 비추니 빨간 줄이 더 또렷해져서 글씨가 안 보여요. 빨간 불빛이 필요해요!', 2600); return; }
      if (sel) { a.wrongItem(); return; }
      a.look('🔭 별 관측 안내 포스터', posterSVG(false) + '<p class="small">빨간 줄이 어지럽게 그어진 아래에 파란 글씨가 숨어 있는 것 같아요… 빨간 셀로판지로 보면 어떨까요?</p>'); },
    photo(a, sel) { if (sel && !RLsel(sel) && sel !== 'flash') { a.wrongItem(); return; } a.done('photo'); a.look('📸 단체 사진', photoSVG(), 'photo'); },
    cposter(a, sel) { if (sel && !RLsel(sel) && sel !== 'flash') { a.wrongItem(); return; } a.done('cposter'); a.look('🚡 케이블카 포스터', cablePosterSVG(), 'cposter'); },
    plaque(a, sel) { if (sel && !RLsel(sel) && sel !== 'flash') { a.wrongItem(); return; } a.done('plaque'); a.look('🪧 높이 표지판', plaqueSVG(), 'plaque'); },
    shop(a, sel) { if (sel && !RLsel(sel) && sel !== 'flash') { a.wrongItem(); return; } a.done('shop'); a.look('🛍️ 기념품 가게', '<p>가게는 문을 닫았어요. 진열장에 알록달록한 <b>별 사탕</b> 병과 행성 인형이 놓여 있어요.</p><p>가격표: <b>별 사탕 한 봉지 1,000원</b></p>', 'shop'); },
    roofdoor(a, sel) {
      if (a.flag('roof')) { a.toast('계단을 올라 옥상 관측대로!', 1200); a.goRoom(1); return; }
      if (sel && !RLsel(sel) && sel !== 'flash') { a.wrongItem(); return; }
      const D = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
      a.lock({ type: 'dial', title: '🚪 옥상 관측대 문', intro: '<p>문 옆에 숫자 다이얼 세 개가 달려 있어요. 위에 작은 글씨: “번호는 별 관측 안내 포스터에 숨겨 두었어요 — 관장”</p>', wheels: [D, D, D], answer: ['4', '3', '2'],
        ok: '철컥! 옥상으로 가는 계단 문이 열렸어요.', no: '곤돌라는 모두 타야 하니 올림, 별 사탕은 살 수 있는 만큼 버림, 높이는 백의 자리까지 반올림해요.',
        onSolve: () => { a.setFlag('roof'); a.done('roofdoor'); setTimeout(() => { a.toast('계단을 올라 옥상 관측대로!', 1400); a.goRoom(1); }, 1500); } }); },
    saturn(a, sel) {
      if (a.flag('cSat')) { a.toast('토성 고리 위는 이제 비어 있어요.', 1500); return; }
      if (sel === 'pole') { a.setFlag('cSat'); a.done('saturn'); a.take('pole'); const r = a.refsOf(0); if (r) r.cardFall = 0; a.give('cSaturn', '갈고리 장대로 고리 위 카드를 톡 건드렸더니 팔랑팔랑 떨어졌어요!'); setTimeout(() => a.look('🪐 토성 카드', cardSVG('토성', 2, '관장님 카드'), 'cardSat'), 1300); return; }
      if (sel && !RLsel(sel) && sel !== 'flash') { a.wrongItem(); return; }
      a.look('🪐 토성 모형', `<p>고리가 멋진 토성 모형이에요. 그런데 <b>고리 위에 카드 한 장</b>이 얹혀 반짝여요!</p><p>너무 높아서(4.9 m) 손이 닿지 않아요. 기다란 막대 같은 게 있으면 좋겠어요.</p>`); },
    window(a, sel) { if (sel && !RLsel(sel) && sel !== 'flash') { a.wrongItem(); return; } a.done('window'); if (a.flag('domeIn')) { a.look('🪟 북쪽 큰 창', '<p>언덕 위 ‘외눈 거인’이 보여요. 이제 알아요. 저건 <b>자동으로 별을 따라 도는 관측 돔</b>이고, 빨간 눈은 슬릿 사이로 새어 나온 빨간 조명이에요!</p>', 'window2'); return; }
      a.look('🪟 북쪽 큰 창', '<p>창밖 바위 언덕 위에 둥근 머리를 한 <b>외눈 거인</b>이 서 있어요! 가운데 세로로 갈라진 틈에서 <b>빨간 눈</b>이 번쩍이고, 가끔 <b>끼이이익—</b> 머리를 천천히 돌려요.</p><p class="small">머리 위로 은하수가 흐르고, 왼쪽 위로는 옥상에서 거인 쪽으로 이어진 다리가 보여요.</p>', 'window'); },
    lift(a) { a.toast('승강기는 밤에는 전기가 꺼져 있어요. 계단 문을 찾아봐요.', 2000); },
    planetar(a) { a.toast('🌌 천체 투영관 문은 잠겨 있어요. “오늘 상영 끝!”', 1800); },
    scale(a) { a.look('⚖️ 행성 몸무게 저울', '<p>올라서니 화면에 글씨가 떠요. “지구에서 40 kg인 친구는 목성에서 약 101 kg, 달에서는 약 7 kg!”</p><p class="small">재미있지만 지금은 갈 길이 급해요.</p>'); },
    meteor(a) { a.toast('진짜 운석이래요. 철이 많아 묵직하고, 자석이 붙는대요. 지금은 쓸 데가 없어요.', 2200); },
    suit(a) { a.look('🧑‍🚀 우주복', '<p>우주복 헬멧 위에 <b>내 별 캠프 모자</b>가 씌워져 있어요! 아까 친구들이랑 사진 찍는다고 씌워 놓고 깜빡했네요.</p><p class="small">어두운 데서 보면… 꼭 내가 서 있는 것 같기도 해요.</p>', 'suit'); },
    gacha(a) { a.toast('🎰 행성 카드 뽑기 기계는 전원이 꺼져 있어요.', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; const C = r.camR;
    skyFollow(r.sky, C); giantUpdate(r.G, tt);
    r.sunT.offset.x = (tt * .004) % 1; r.sunGlow.material.opacity = .5 + .06 * Math.sin(tt * 1.3);
    r.planets.forEach((p, i) => p.rotation.y = tt * (.05 + i * .01));
    const has = a.flag('cSat'); r.card.visible = !has; r.glint.visible = !has; r.glint.material.opacity = .45 + .45 * Math.max(0, Math.sin(tt * 3.1));
    const red = a.sel === 'redLight'; tintUpdate(r.tint, C, red ? .13 : 0); handLightUpdate(r.hl, C, a.sel);
    const pmap = red ? r.posterD : r.posterN; if (r.posterM.material.map !== pmap) { r.posterM.material.map = pmap; r.posterM.material.needsUpdate = true; }
    if (domeMoving(tt)) { if (!r.cr && a.S && a.S.started && !a.S.won && a.beep && a.S.room === 0) { r.cr = 1; try { a.beep(196, .35, 'sawtooth', .015); setTimeout(() => a.beep(174, .4, 'sawtooth', .015), 380); setTimeout(() => a.beep(150, .5, 'sawtooth', .012), 800); } catch (e) { } } } else r.cr = 0;
  },
};
/* ===================== 방 2: 옥상 관측대 + 케이블카 상부 승강장 ===================== */
const dyn = fn => ({ valueOf: fn });
function chainCols(col, pts, step = .42, r = .2) { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1]; const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / step)); for (let k = i ? 1 : 0; k <= n; k++) col(x0 + (x1 - x0) * k / n, z0 + (z1 - z0) * k / n, r); } }
const BENCH = { x: -8, z: 0, r: 2.1 };
const BOXN = [6, 7, 8, 1, 2, 3, 4, 5];       // 보관함 번호(북쪽부터 시계 방향) — 번호만 봐서는 방위를 알 수 없게
const boxAt = (k, r = BENCH.r) => { const a = k * 45 * D2R; return [BENCH.x + Math.sin(a) * r, BENCH.z - Math.cos(a) * r]; };
const BOXTXT = {
  2: '<p>접안렌즈 세 개와 렌즈 닦는 천이 들어 있어요.</p>',
  3: '<p>망원경 덮개 두 개와 건전지 한 묶음이 들어 있어요.</p>',
  4: '<p>모기 기피제와 무릎 담요… 한여름에도 산꼭대기 밤은 쌀쌀하대요.</p>',
  5: '<p>별자리 찾기 판(회전 성좌판)이 있어요. 날짜와 시각을 맞추면 오늘 밤 하늘의 별자리가 보여요.</p>',
  6: '<p>빈 보관함이에요. 안쪽에 쪽지가 붙어 있어요.</p><p>“이쪽 하늘 높이 가장 밝게 빛나는 별은 <b>직녀성</b>! 북극성은 그렇게 밝은 별이 아니에요.”</p>',
  7: '<p>빈 보관함이에요. 안쪽에 쪽지가 붙어 있어요.</p><p>“관측 돔이 있는 쪽이 북쪽이라고 생각했나요? 땡! 방향은 <b>별</b>에게 물어봐요.”</p>',
};
const STAT = { x: 4.2, z: 0 };                  // 곤돌라 타는 자리(울타리 문 앞)
function scopeModel(c, alt, az, o = {}) {
  const { THREE, M, cyl, box, at } = c; const g = new THREE.Group(); const dark = M(0x263238, { r: .5, m: .4 }), wh = M(o.col ?? 0xeceff1, { r: .35, m: .25 });
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + .3; g.add(rod(c, [Math.sin(a) * .55, 0, Math.cos(a) * .55], [0, 1.12, 0], .028, dark, 6)); }
  g.add(at(cyl(.09, .09, .22, dark, 10), 0, 1.2, 0));
  const head = new THREE.Group(); head.position.y = 1.32; head.rotation.y = -az; g.add(head);
  const tilt = new THREE.Group(); tilt.rotation.x = alt; head.add(tilt);
  const L = o.L ?? 1.35, R = o.R ?? .11; const tube = cyl(R, R, L, wh, 18); tube.rotation.x = Math.PI / 2; tube.position.z = -L * .25; tilt.add(tube);
  const dew = cyl(R * 1.15, R * 1.15, .3, dark, 18); dew.rotation.x = Math.PI / 2; dew.position.z = -L * .25 - L / 2 - .1; tilt.add(dew);
  const ep = cyl(.035, .035, .16, dark, 8); ep.position.set(0, .1, L * .2); tilt.add(ep);
  const fs = cyl(.03, .03, .35, dark, 8); fs.rotation.x = Math.PI / 2; fs.position.set(.14, .1, -L * .1); tilt.add(fs);
  return g;
}
function starBoardTex(c) { return c.ctex(512, 420, (g, w, h) => {
  g.fillStyle = '#0d1440'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7986cb'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
  TXT(g, '🧭 북극성 찾는 법', w / 2, 34, 30, '#ffffff');
  const st = (x, y, r = 5) => { g.fillStyle = '#fff59d'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const dip = [[60, 250], [105, 238], [144, 250], [177, 226], [225, 232], [252, 272], [210, 282]]; g.strokeStyle = '#7986cb'; g.lineWidth = 2; g.beginPath(); dip.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.lineTo(177, 226); g.stroke(); dip.forEach(([x, y]) => st(x, y));
  g.setLineDash([7, 5]); g.strokeStyle = '#ff8a80'; g.lineWidth = 3; g.beginPath(); g.moveTo(252, 272); g.lineTo(225, 232); g.lineTo(240, 102); g.stroke();
  const cas = [[340, 180], [370, 225], [400, 192], [432, 225], [460, 177]]; g.setLineDash([]); g.strokeStyle = '#7986cb'; g.lineWidth = 2; g.beginPath(); cas.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); cas.forEach(([x, y]) => st(x, y));
  g.setLineDash([5, 5]); g.strokeStyle = '#80cbc4'; g.beginPath(); g.moveTo(340, 180); g.lineTo(390, 258); g.moveTo(460, 177); g.lineTo(408, 262); g.moveTo(400, 192); g.lineTo(252, 98); g.stroke(); g.setLineDash([]);
  st(246, 96, 9); TXT(g, '북극성', 246, 72, 24, '#fff59d');
  TXT(g, '북두칠성: 국자 끝 두 별 사이의 5배', 156, 318, 18, '#c5cae9'); TXT(g, '카시오페이아자리(W)', 400, 150, 18, '#c5cae9');
  TXT(g, 'W의 바깥 두 선을 늘여 만나는 점과 가운데 별을 잇고 5배!', w / 2, 360, 18, '#e8eaf6'); TXT(g, '북극성이 있는 쪽이 북쪽 · 가장 밝은 별 ≠ 북극성', w / 2, 392, 18, '#ffcc80');
}); }
const room2 = {
  id: 'deck', name: '옥상 관측대와 케이블카 승강장',
  bounds: { type: 'rect', hw: 21, hd: 8 },
  start: { x: -1.9, z: -6.5, yaw: Math.PI / 2 },
  backStart: { x: -17.4, z: -6.4, yaw: -2.16 },
  bg: 0x050914, exposure: 1.15, models: [], decoys: ['tele4', 'vending', 'ticket', 'csign', 'bx2', 'bx3', 'bx4', 'bx5', 'bx6', 'bx7'],
  intro: '와아— 머리 위로 은하수가 쏟아져요! 그런데 언덕 위 외눈 거인이 바로 코앞이에요. 오른쪽 승강장에서는 불 켜진 곤돌라 하나가 사람도 없이 혼자 돌아가요. 안에… 누가 앉아 있다?!',
  hints: [
    '<b>백엽상</b>의 건구·습구 온도계를 읽고, <b>관측 돔 다리 문</b>에 붙은 습도표에서 지금 습도를 찾아요. 그 수가 다리 문 비밀번호예요. 흰 손전등을 켜면 별이 잘 안 보여요. 별을 볼 땐 빨간 손전등!',
    '습도: 건구 21 °C − 습구 18 °C = 3 °C → 21 °C 줄과 3 칸이 만나는 <b>73</b>. 돔에서 새 천체를 보고하면 관장님이 보관함 잠금을 풀어 줘요. <b>‘북극성 바로 아래’</b> 보관함을 찾아요. 북두칠성은 구름에 가렸으니 <b>별 안내판</b>대로 W 모양 <b>카시오페이아자리</b>로 북극성을 찾아요.',
    '북극성 쪽(북쪽) 보관함 6에 조종실 열쇠. 사물함은 하늘이 그림의 W → <b>카시오페이아</b>. 1,800 m를 6분(360초)에 → 1초에 <b>5 m</b> → 정지 장치 0·5. 갈고리 장대로 전시관 토성 고리 위 카드. 카드를 태양에서 가까운 차례(금성 5·토성 2·해왕성 8)로 → 열쇠함 <b>528</b>(명왕성은 행성이 아니에요). 열쇠로 곤돌라 문을 열고 타요!',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; c_V3 = THREE.Vector3; SEED = 2612;
    const r = { P, camR: c.camera }; const ST = new THREE.Group();
    P.add(new THREE.HemisphereLight(0x7d8cc4, 0x1c1a26, 1.0)); P.add(new THREE.AmbientLight(0x2c3352, .6));
    for (const [x, z] of [[-15, -1], [-3, 3], [-11, -5.5]]) { const L = new THREE.PointLight(0xff3a24, 1.8, 9, 1.4); L.position.set(x, .7, z); P.add(L); }
    { const L = new THREE.PointLight(0xffb27a, 5, 8, 1.3); L.position.set(BENCH.x, 2.6, BENCH.z); P.add(L); const L2 = new THREE.PointLight(0xffd8a0, 3, 5, 1.4); L2.position.set(-1.4, 2.5, -6.5); P.add(L2); }
    /* 하늘·산·구름·거인·줄 */
    r.sky = skyDome(c); P.add(r.sky);
    const O = { x: 0, y: 0, z: 0 }; P.add(terrainMesh(c, O)); P.add(summitProps(c, O));
    r.cs = cloudSea(c); P.add(r.cs.mesh); P.add(r.cs.glow);
    const G = giantExterior(c); G.g.position.set(DOME_OFF.x, DOME_OFF.y, DOME_OFF.z); P.add(G.g); r.G = G;
    P.add(cableLines(c)); r.bot = bottomScene(c); P.add(r.bot.g);
    /* 전시관 건물(옥상 아래) */
    const fac = M(0x1c2333, { r: .9 }); ST.add(at(box(24, 8.3, 12, fac), -8, -4.45, 0));
    for (const x of [-14, -2]) ST.add(plane(c, 10.4, 5.7, new THREE.MeshBasicMaterial({ color: 0x1e2a52 }), x, -4.55, -6.06, Math.PI));
    ST.add(at(box(26, .4, 16, M(0x37474f, { r: .8 })), -8, -.2, 0));
    /* 옥상 바닥과 난간 */
    const dk = new THREE.Mesh(new THREE.PlaneGeometry(26, 16), M(0xffffff, { r: .9, map: deckTex(c, [9, 6]) })); dk.rotation.x = -Math.PI / 2; dk.position.set(-8, .005, 0); P.add(dk);
    const rm = M(0x90a4ae, { m: .5, r: .4 });
    const rail = (x0, z0, x1, z1, h = 1.05) => { const L = Math.hypot(x1 - x0, z1 - z0); const g = railing(c, L, h, rm, Math.max(2, Math.round(L / 1.1))); g.add(at(box(L, .05, .05, rm), 0, h * .5, 0)); g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); g.rotation.y = -Math.atan2(z1 - z0, x1 - x0); ST.add(g); };
    rail(-21, -8, -18.4, -8); rail(-16.6, -8, 6, -8); rail(10, -8, 21, -8); rail(-21, 8, 21, 8); rail(-21, -8, -21, 8); rail(21, -8, 21, -4.6); rail(21, 4.6, 21, 8);
    /* 빨간 바닥 등(별 보는 곳은 빨간 불빛) */
    const redCap = M(0x3a0000, { e: 0xff2a1a, ei: 2.4 }); const rgt = glowTex(c, '255,50,30');
    for (const [x, z] of [[-20.3, -7.3], [-20.3, 0], [-20.3, 7.3], [-14, 7.3], [-8, 7.3], [-2, 7.3], [3.6, 7.3], [-13.6, -7.3], [-8, -7.3], [-3.2, -7.3], [3.6, -7.3]]) { ST.add(at(cyl(.07, .09, .6, M(0x263238), 8), x, .3, z)); ST.add(at(cyl(.09, .09, .08, redCap, 10), x, .64, z)); const s = sprite(c, rgt, .9, .5); s.position.set(x, .66, z); ST.add(s); }
    /* 계단실(전시관으로) */
    const hutM = M(0x546e7a, { r: .7 }); ST.add(at(box(2.4, 2.8, 2.2, hutM), .4, 1.4, -6.5)); ST.add(at(box(2.7, .15, 2.5, M(0x37474f)), .4, 2.87, -6.5));
    const stG = new THREE.Group(); stG.position.set(-.82, 0, -6.5); stG.add(at(box(.06, 2.1, 1.0, M(0x78909c, { r: .5, m: .3 })), -.03, 1.05, 0)); stG.add(at(box(.05, .05, .5, M(0xcfd8dc, { m: .8 })), -.08, 1.0, .1)); const sgn = label(c, 1.3, .3, '↓ 우주 전시관', '#1565c0', '#ffffff', 20); sgn.rotation.y = -Math.PI / 2; sgn.position.set(-.08, 2.35, 0); stG.add(sgn); const ex = label(c, .5, .18, '🏃 비상구', '#2e7d32', '#fff', 14); ex.rotation.y = -Math.PI / 2; ex.position.set(-.08, 2.05, 0); stG.add(ex); P.add(stG);
    chainCols(col, [[-.8, -7.6], [-.8, -5.4], [1.6, -5.4], [1.6, -7.6]], .4, .22); col(.4, -6.5, .95); obj('stairs', stG, [-1.9, -6.5], '전시관으로 내려가는 계단', 1.6);
    /* 백엽상(건습구 습도계) */
    const ws = new THREE.Group(); ws.position.set(-11.5, 0, -6.9); const wm = M(0xf5f5f5, { r: .6 });
    for (const [x, z] of [[-.3, -.22], [.3, -.22], [-.3, .22], [.3, .22]]) ws.add(at(box(.06, 1.25, .06, wm), x, .62, z));
    ws.add(at(box(.8, .7, .6, wm), 0, 1.55, 0)); for (let i = 0; i < 6; i++) { const lv = at(box(.74, .04, .05, M(0xe0e0e0, { r: .6 })), 0, 1.28 + i * .1, .31); lv.rotation.x = .6; ws.add(lv); }
    const wr = at(box(.95, .06, .76, wm), 0, 1.95, 0); wr.rotation.x = -.08; ws.add(wr); const wl = label(c, .6, .16, '백엽상', '#ffffff', '#37474f', 14); wl.position.set(0, 2.05, .4); ws.add(wl);
    P.add(ws); col(-11.5, -6.9, .5); obj('weather', ws, [-11.5, -5.7], '백엽상', 1.6);
    /* 관측 돔 다리 문 */
    const DOOR_W = [DOME_OFF.x + Math.sin(135 * D2R) * (RD + .3), DOME_OFF.z - Math.cos(135 * D2R) * (RD + .3)];
    P.add(bridge(c, [-17.5, -8], DOOR_W));
    const gt = new THREE.Group(); gt.position.set(-17.5, 0, -7.92); const gm = M(0x455a64, { r: .5, m: .4 });
    for (const s of [-1, 1]) gt.add(at(box(.14, 2.4, .14, gm), s * .95, 1.2, 0)); gt.add(at(box(2.04, .14, .14, gm), 0, 2.4, 0));
    const gsg = label(c, 1.9, .34, '🔭 관측 돔 다리', '#4a148c', '#ffffff', 20); gsg.position.set(0, 2.66, .02); gt.add(gsg);
    const gate = new THREE.Group(); gate.position.set(-.86, 0, 0); for (let i = 0; i < 9; i++) gate.add(at(box(.03, 1.0, .03, gm), .1 + i * .2, .62, 0)); gate.add(at(box(1.72, .05, .05, gm), .86, .14, 0)); gate.add(at(box(1.72, .05, .05, gm), .86, 1.1, 0)); gt.add(gate); r.gateP = gate;
    gt.add(at(box(.2, .3, .07, M(0x212121, { r: .4 })), 1.12, 1.25, .1)); r.gateLed = at(sph(.025, M(0x330000, { e: 0xff1744, ei: 2 }), 8), 1.12, 1.44, .14); gt.add(r.gateLed);
    const gsign = new THREE.Mesh(new THREE.PlaneGeometry(.62, .42), M(0xffffff, { r: .8, map: c.ctex(256, 174, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffb300'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); TXT(g, '비밀번호 =', w / 2, 40, 24, '#5d4037'); TXT(g, '지금 습도(%)', w / 2, 82, 28, '#c62828'); TXT(g, '습도표 ↓ 안쪽', w / 2, 132, 20, '#5d4037'); }) })); gsign.position.set(-1.35, 1.35, .1); gt.add(gsign); gt.add(at(box(.05, 1.3, .05, gm), -1.35, .65, .08));
    P.add(gt); obj('gate', gt, [-17.5, -6.7], '관측 돔 다리 문', 1.6);
    /* 별 안내판(북쪽 하늘을 보며 읽어요) */
    const sb = new THREE.Group(); sb.position.set(-8.6, 0, -7.6); for (const s of [-1, 1]) sb.add(at(box(.08, 1.3, .08, gm), s * .7, .65, 0)); const sbm = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.31), new THREE.MeshBasicMaterial({ map: starBoardTex(c), color: 0xc8c8d8 })); sbm.position.set(0, 1.55, .05); sb.add(sbm); sb.add(at(box(1.7, 1.4, .06, M(0x1a237e)), 0, 1.55, 0)); const sbl = new THREE.PointLight(0xff3020, 1.2, 2.6, 1.5); sbl.position.set(0, 2.5, .6); sb.add(sbl);
    P.add(sb); obj('chart', sb, [-8.6, -6.3], '별 안내판', 1.6);
    /* 둥근 쉼터와 망원경 보관함 여덟 개 */
    const bw = M(0xffffff, { r: .85, map: plankTex(c, [6, 1], [168, 128, 92], { n: 5 }) });
    const ringTop = new THREE.Mesh(new THREE.RingGeometry(1.75, 2.45, 56), bw); ringTop.rotation.x = -Math.PI / 2; ringTop.position.set(BENCH.x, .45, BENCH.z); ST.add(ringTop);
    for (const [rad, side] of [[2.45, THREE.FrontSide], [1.75, THREE.BackSide]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, .45, 56, 1, true), M(0x8d6e63, { r: .9, side })); w.position.set(BENCH.x, .225, BENCH.z); ST.add(w); }
    const pl = new THREE.Mesh(new THREE.CircleGeometry(1.75, 40), M(0x2f4a33, { r: .95 })); pl.rotation.x = -Math.PI / 2; pl.position.set(BENCH.x, .4, BENCH.z); ST.add(pl);
    ST.add(at(cyl(.06, .06, 1.6, gm, 8), BENCH.x, 1.2, BENCH.z)); const bsT = c.ctex(300, 110, (g, w, h) => { g.fillStyle = '#263238'; g.fillRect(0, 0, w, h); TXT(g, '🔭 망원경 보관함', w / 2, 36, 30, '#ffecb3'); TXT(g, '쓴 뒤엔 꼭 잠가요', w / 2, 80, 24, '#cfd8dc'); }); for (const ry of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) { const bs = new THREE.Mesh(new THREE.PlaneGeometry(1.0, .37), new THREE.MeshBasicMaterial({ map: bsT })); bs.rotation.y = ry; bs.position.set(BENCH.x + Math.sin(ry) * .2, 1.85, BENCH.z + Math.cos(ry) * .2); ST.add(bs); } ST.add(at(box(.42, .4, .42, M(0x263238)), BENCH.x, 1.85, BENCH.z));
    col(BENCH.x, BENCH.z, 2.5);
    r.boxes = []; const boxM = M(0xb0bec5, { r: .5, m: .2 }), lidM = M(0x90a4ae, { r: .5, m: .2 });
    for (let k = 0; k < 8; k++) {
      const [x, z] = boxAt(k); const a = k * 45 * D2R; const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.PI - a;
      g.add(at(box(.6, .4, .44, boxM), 0, .67, 0)); const hinge = new THREE.Group(); hinge.position.set(0, .875, -.22); hinge.add(at(box(.62, .05, .46, lidM), 0, .025, .23)); g.add(hinge);
      const nl = label(c, .22, .16, String(BOXN[k]), '#fff8e1', '#1a237e', 30); nl.position.set(-.1, .7, .225); g.add(nl);
      const led = at(sph(.026, M(0x330000, { e: 0xff1744, ei: 2.2 }), 8), .2, .78, .225); g.add(led);
      let inner = null; if (k === 0) { inner = new THREE.Group(); inner.add(at(cyl(.035, .035, .03, M(0xffc107, { m: .8, r: .3 }), 12), -.06, .89, 0)); const sh = at(box(.16, .02, .03, M(0xffc107, { m: .8, r: .3 })), .04, .89, 0); inner.add(sh); const tg = at(box(.1, .01, .14, M(0xfff8e1)), .14, .885, .04); inner.add(tg); g.add(inner); }
      if (k === 1) { inner = at(box(.16, .01, .22, M(0x1a237e, { e: 0x283593, ei: .3 })), 0, .885, 0); g.add(inner); }
      P.add(g); r.boxes.push({ hinge, led, inner, a: 0 });
      obj('bx' + k, g, boxAt(k, 3.25), '망원경 보관함 ' + BOXN[k], 1.45);
    }
    /* 망원경 넷 */
    const t1 = scopeModel(c, 13 * D2R, 98 * D2R); t1.position.set(-12.5, 0, 4.6); P.add(t1); col(-12.5, 4.6, .45); obj('tele1', t1, [-13.6, 4.4], '망원경 ①', 1.5);
    const t2 = scopeModel(c, -6 * D2R, 95 * D2R, { col: 0xffcc80 }); t2.position.set(2.8, 0, 6.2); P.add(t2); col(2.8, 6.2, .45); obj('tele2', t2, [1.65, 6.0], '망원경 ②', 1.5);
    const t3 = scopeModel(c, 66 * D2R, 60 * D2R, { L: 1.6, R: .14 }); t3.position.set(-17, 0, -2.8); P.add(t3); col(-17, -2.8, .45); obj('tele3', t3, [-17.9, -1.9], '망원경 ③', 1.5);
    const t4 = new THREE.Group(); t4.position.set(-15.8, 0, 5.4); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; t4.add(rod(c, [Math.sin(a) * .5, 0, Math.cos(a) * .5], [0, 1.1, 0], .028, M(0x263238), 6)); } const tarp = new THREE.Mesh(new THREE.ConeGeometry(.42, 1.4, 9), M(0x33691e, { r: .95 })); tarp.position.set(0, 1.4, 0); tarp.rotation.z = .5; t4.add(tarp); const tl = label(c, .5, .16, '수리 중', '#ffeb3b', '#b71c1c', 14); tl.position.set(0, 1.0, .45); t4.add(tl); P.add(t4); col(-15.8, 5.4, .45); obj('tele4', t4, [-15.8, 4.2], '덮개 씌운 망원경', 1.4);
    /* ---------- 케이블카 상부 승강장 ---------- */
    const cf = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), M(0x5c636d, { r: .92 })); cf.rotation.x = -Math.PI / 2; cf.position.set(13, .004, 0); ST.add(cf); ST.add(at(box(16, .6, 16, M(0x455a64, { r: .9 })), 13, -.3, 0));
    for (const [x, z] of [[6, -7.5], [6, 7.5], [13, -7.5], [13, 7.5], [20, -7.5], [20, 7.5]]) ST.add(at(cyl(.28, .32, 6, M(0x546e7a, { r: .8 }), 10), x, -3.3, z));
    ST.add(at(box(17, .35, 17, M(0x37474f, { r: .6, m: .3 })), 13, 7.65, 0)); for (const [x, z] of [[5.3, -8.2], [5.3, 8.2], [13, -8.2], [13, 8.2], [20.7, -8.2], [20.7, 8.2]]) ST.add(at(box(.3, 7.5, .3, M(0x607d8b, { m: .4, r: .5 })), x, 3.75, z));
    const ssg = label(c, 6.4, .9, '구름봉 케이블카 상부 승강장', '#0d47a1', '#ffffff', 30); ssg.rotation.y = -Math.PI / 2; ssg.position.set(4.6, 6.95, 0); ST.add(ssg);
    const wL = [[13, 6.9, 0, 20], [8, 6.9, -6.2, 9], [8, 6.9, 6.2, 9]]; for (const [x, y, z, i] of wL) { const L = new THREE.PointLight(0xffdcae, i, 15, 1.3); L.position.set(x, y, z); P.add(L); ST.add(at(box(.8, .08, .3, new THREE.MeshBasicMaterial({ color: 0xfff1d6 })), x, 7.43, z)); }
    /* 큰 바퀴(줄을 되돌리는 바퀴)와 레일 */
    const wheel = new THREE.Group(); wheel.position.set(WH.x, GRIP_Y + .12, WH.z); const wmM = M(0x78909c, { m: .6, r: .35 }), dkM = M(0x263238, { r: .5, m: .4 });
    const rim = new THREE.Mesh(new THREE.TorusGeometry(WR, .11, 8, 72), wmM); rim.rotation.x = Math.PI / 2; wheel.add(rim); for (let i = 0; i < 4; i++) { const sp = box(WR * 2, .1, .12, dkM); sp.rotation.y = i * Math.PI / 4; wheel.add(sp); } wheel.add(cyl(.5, .5, .5, dkM, 16)); P.add(wheel); r.wheel = wheel;
    ST.add(at(cyl(.2, .2, 1.4, dkM, 10), WH.x, 6.2, WH.z)); ST.add(at(box(2.8, 1.1, 2.8, M(0xb0bec5, { r: .5, m: .3 })), WH.x, 7.0, WH.z));
    for (const z of [-WR, WR]) { ST.add(rod(c, [EXIT_X, GRIP_Y + .12, z], [WH.x, GRIP_Y + .12, z], .06, wmM, 6)); for (const x of [12.5, 16.5, 20.5]) ST.add(rod(c, [x, GRIP_Y + .12, z], [x, 7.48, z], .05, dkM, 5)); }
    /* 울타리(곤돌라 길 둘레) */
    const ym = M(0xffc400, { r: .5 }); const fenceSeg = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0); const g = railing(c, L, 1.0, ym, Math.max(2, Math.round(L / 1.2))); g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); g.rotation.y = -Math.atan2(z1 - z0, x1 - x0); ST.add(g); };
    fenceSeg(5, -4.6, 5, -1.05); fenceSeg(5, 1.05, 5, 4.6); fenceSeg(5, -4.6, 20.6, -4.6); fenceSeg(5, 4.6, 20.6, 4.6);
    const fg = new THREE.Group(); fg.position.set(5, 0, 0); fg.add(at(box(.06, .06, 2.0, ym), 0, 1.0, 0)); fg.add(at(box(.06, .06, 2.0, ym), 0, .5, 0)); for (let i = 0; i < 6; i++) fg.add(at(box(.04, 1.0, .04, ym), 0, .5, -.9 + i * .36)); P.add(fg); r.fGate = fg;
    for (const [x, z, w, d] of [[4.55, 0, .14, 9.2], [12.8, -4.2, 15.6, .14], [12.8, 4.2, 15.6, .14]]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M(0xffd600, { r: .7 })); s.rotation.x = -Math.PI / 2; s.position.set(x, .012, z); ST.add(s); }
    chainCols(col, [[5, -4.6], [5, 4.6]], .38, .18); chainCols(col, [[5, -4.6], [20.7, -4.6]], .4, .18); chainCols(col, [[5, 4.6], [20.7, 4.6]], .4, .18);
    /* 점검 곤돌라 7호 */
    const cab = cabinModel(c); P.add(cab.g); r.cab = cab; cabinPlace(cab, PATH.bay); obj('cabin', cab.g, [STAT.x, STAT.z], '점검 곤돌라 7호', 1.6);
    /* 비상 운행 열쇠함(울타리 기둥) */
    const kb = new THREE.Group(); kb.position.set(4.6, 0, -2.4); kb.rotation.y = -Math.PI / 2; kb.add(at(cyl(.06, .06, 1.2, gm, 8), 0, .6, -.05)); kb.add(at(box(.42, .52, .16, M(0xff8f00, { r: .5 })), 0, 1.38, 0));
    const kpad = new THREE.Mesh(new THREE.PlaneGeometry(.3, .38), new THREE.MeshBasicMaterial({ map: c.ctex(96, 120, (g, w, h) => { g.fillStyle = '#3e2723'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffe0b2'; g.fillRect(8, 6, w - 16, 22); for (let i = 0; i < 12; i++) { g.fillStyle = '#efebe9'; g.fillRect(10 + (i % 3) * 27, 36 + (i / 3 | 0) * 20, 22, 15); } }) })); kpad.position.set(0, 1.38, .085); kb.add(kpad);
    r.kbLed = at(sph(.025, M(0x330000, { e: 0xff1744, ei: 2 }), 8), .16, 1.6, .09); kb.add(r.kbLed); const kbl = label(c, .6, .16, '비상 운행 열쇠함', '#bf360c', '#ffffff', 13); kbl.position.set(0, 1.72, .08); kb.add(kbl);
    P.add(kb); col(4.6, -2.4, .18); obj('keybox', kb, [3.6, -2.4], '비상 운행 열쇠함', 1.5);
    /* 조종실 */
    const bwM = M(0xeceff1, { r: .6 }), glassM = new THREE.MeshStandardMaterial({ color: 0xb3e5fc, roughness: .05, metalness: .1, transparent: true, opacity: .14, depthWrite: false, side: THREE.DoubleSide });
    ST.add(at(box(4.0, 1.0, .08, bwM), 8, .5, -5)); ST.add(plane(c, 4.0, 1.4, glassM, 8, 1.7, -5, 0)); ST.add(at(box(.08, 1.0, 3.0, bwM), 10, .5, -6.5)); ST.add(plane(c, 3.0, 1.4, glassM, 10, 1.7, -6.5, Math.PI / 2));
    ST.add(at(box(4.0, 2.5, .08, bwM), 8, 1.25, -8)); for (const [z0, z1] of [[-8, -7.0], [-6.0, -5]]) { ST.add(at(box(.08, 1.0, z1 - z0, bwM), 6, .5, (z0 + z1) / 2)); ST.add(plane(c, z1 - z0, 1.4, glassM, 6, 1.7, (z0 + z1) / 2, Math.PI / 2)); }
    ST.add(at(box(.08, .4, 1.0, bwM), 6, 2.3, -6.5)); ST.add(at(box(4.3, .15, 3.3, M(0x37474f)), 8, 2.5, -6.5)); for (const [x, z] of [[6, -5], [10, -5], [6, -8], [10, -8], [6, -7.0], [6, -6.0]]) ST.add(at(box(.1, 2.5, .1, M(0x607d8b)), x, 1.25, z));
    const bsn = label(c, 1.1, .3, '조종실', '#263238', '#ffeb3b', 20); bsn.rotation.y = -Math.PI / 2; bsn.position.set(5.94, 2.25, -6.5); ST.add(bsn);
    const bL = new THREE.PointLight(0xfff3d6, 3.2, 5.5, 1.4); bL.position.set(8, 2.2, -6.6); P.add(bL);
    const dr = new THREE.Group(); dr.position.set(6, 0, -7.0); dr.add(at(box(.06, 2.1, 1.0, M(0x78909c, { r: .5, m: .3 })), 0, 1.05, .5)); const dgl = new THREE.Mesh(new THREE.PlaneGeometry(.6, .7), glassM); dgl.rotation.y = Math.PI / 2; dgl.position.set(0, 1.5, .5); dr.add(dgl); dr.add(at(box(.08, .05, .16, M(0xb0bec5, { m: .8 })), -.06, 1.0, .85)); dr.add(at(box(.03, .14, .1, M(0xffc107, { m: .8 })), -.05, 1.15, .85)); P.add(dr); r.bDoor = dr;
    chainCols(col, [[6, -8], [6, -7.05]], .35, .2); chainCols(col, [[6, -5.95], [6, -5], [10, -5], [10, -8], [6, -8]], .38, .2);
    col(dyn(() => r.boothOpen ? 999 : 6.0), -6.5, .4); obj('booth', dr, [5.15, -6.5], '조종실 문', 1.6);
    /* 조종실 안: 정지 장치(콘솔) */
    const cs = new THREE.Group(); cs.position.set(8.1, 0, -5.45); cs.add(at(box(2.9, .8, .55, M(0x455a64, { r: .6 })), 0, .4, 0)); const top = at(box(2.9, .06, .62, M(0x263238, { r: .5 })), 0, .83, -.02); top.rotation.x = .25; cs.add(top);
    const scrn = new THREE.Mesh(new THREE.PlaneGeometry(.7, .32), new THREE.MeshBasicMaterial({ map: c.ctex(220, 100, (g, w, h) => { g.fillStyle = '#001b10'; g.fillRect(0, 0, w, h); TXT(g, '정지 장치', w / 2, 22, 20, '#69f0ae'); TXT(g, '속력 □□ m/초', w / 2, 62, 22, '#b9f6ca'); }) })); scrn.position.set(.2, .9, -.06); scrn.rotation.set(-1.3, Math.PI, 0, 'YXZ'); cs.add(scrn);
    for (const s of [-.5, -.32]) cs.add(at(cyl(.06, .06, .05, M(0xeeeeee, { r: .4 }), 14), s, .89, -.1));
    r.lever = new THREE.Group(); r.lever.position.set(.9, .88, -.05); r.lever.add(at(cyl(.02, .02, .3, M(0x9e9e9e, { m: .7 }), 6), 0, .15, 0)); r.lever.add(at(sph(.05, M(0xd32f2f), 10), 0, .3, 0)); r.lever.rotation.x = .5; cs.add(r.lever);
    r.cLed = at(sph(.03, M(0x330000, { e: 0xff1744, ei: 2 }), 8), 1.25, .9, -.05); cs.add(r.cLed);
    P.add(cs); for (const x of [6.9, 7.6, 8.3, 9.0, 9.55]) col(x, -5.4, .3); obj('console', cs, [8.1, -6.3], '곤돌라 정지 장치', 1.3);
    /* 기사님 수첩 */
    const nb = new THREE.Group(); nb.position.set(6.75, 0, -5.5); const nbm = at(box(.24, .03, .3, M(0x7cb342, { r: .7 })), 0, .87, 0); nbm.rotation.y = .3; nb.add(nbm); P.add(nb); obj('notebook', nb, [6.85, -6.35], '기사님 수첩', 1.2);
    /* CCTV(동쪽 벽) */
    const cc = new THREE.Group(); cc.position.set(9.9, 0, -6.4); for (const z of [-.33, .33]) { cc.add(at(box(.08, .42, .6, M(0x212121)), 0, 1.55, z)); const sc = new THREE.Mesh(new THREE.PlaneGeometry(.54, .36), new THREE.MeshBasicMaterial({ map: c.ctex(160, 106, (g, w, h) => { g.fillStyle = '#0b0f14'; g.fillRect(0, 0, w, h); g.fillStyle = '#37474f'; g.fillRect(0, h * .65, w, h * .35); for (let i = 0; i < 6; i++) { g.fillStyle = ['#ffca28', '#66bb6a', '#ef5350', '#ab47bc', '#29b6f6', '#1565c0'][i]; g.fillRect(14 + i * 22, 50, 12, 22); g.fillStyle = '#fffde7'; g.beginPath(); g.arc(24 + i * 22, 66, 3, 0, 7); g.fill(); } TXT(g, z < 0 ? 'CAM 2 하부' : 'CAM 1 상부', 46, 12, 12, '#a5d6a7'); }) })); sc.rotation.y = -Math.PI / 2; sc.position.set(-.05, 1.55, z); cc.add(sc); } P.add(cc); obj('cctv', cc, [9.0, -6.4], 'CCTV 화면', 1.3);
    /* 사물함 + 하늘이 그림 */
    const lk = new THREE.Group(); lk.position.set(9.5, 0, -7.55); lk.add(at(box(.62, 1.9, .5, M(0x5c6bc0, { r: .5, m: .3 })), 0, .95, 0)); const lh = new THREE.Group(); lh.position.set(-.31, 0, .26); lh.add(at(box(.6, 1.84, .03, M(0x3949ab, { r: .5, m: .3 })), .3, .95, 0)); lh.add(at(box(.1, .14, .05, M(0x212121)), .5, 1.0, .03)); lk.add(lh); r.lkDoor = lh; lk.add(at(box(.14, .02, .2, M(0x1a237e, { e: 0x283593, ei: .3 })), 0, 1.15, 0));
    const lkl = label(c, .5, .14, '기사 강○○', '#ffffff', '#283593', 13); lkl.position.set(0, 1.75, .3); lk.add(lkl); P.add(lk); col(9.5, -7.55, .42); obj('locker', lk, [8.6, -6.85], '기사님 사물함', 1.3);
    const dw = new THREE.Group(); dw.position.set(9.18, 0, -7.0); const dwm = new THREE.Mesh(new THREE.PlaneGeometry(.38, .27), new THREE.MeshBasicMaterial({ map: c.ctex(200, 140, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7e57c2'; g.lineWidth = 3; g.setLineDash([6, 4]); g.beginPath(); [[30, 40], [65, 95], [100, 58], [135, 95], [170, 36]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.setLineDash([]); [[30, 40], [65, 95], [100, 58], [135, 95], [170, 36]].forEach(([x, y]) => { g.fillStyle = '#ffd54f'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); }); g.fillStyle = '#81c784'; g.fillRect(0, h - 14, w, 14); }) })); dwm.rotation.y = -Math.PI / 2; dwm.position.set(0, 1.35, 0); dw.add(dwm); P.add(dw); obj('drawing', dw, [8.3, -6.6], '크레파스 그림', 1.2);
    /* 운행 기록판(북쪽 벽) */
    const ob = new THREE.Group(); ob.position.set(7.6, 0, -7.93); const obm = new THREE.Mesh(new THREE.PlaneGeometry(.9, .6), M(0xffffff, { r: .8, map: c.ctex(240, 160, (g, w, h) => { g.fillStyle = '#eceff1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#546e7a'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); TXT(g, '📋 운행 기록판', w / 2, 26, 20, '#263238'); for (let i = 0; i < 4; i++) { g.fillStyle = '#90a4ae'; g.fillRect(20, 50 + i * 24, w - 40, 3); } }) })); obm.position.set(0, 1.6, .02); ob.add(obm); P.add(ob); obj('opboard', ob, [7.6, -7.0], '운행 기록판', 1.3);
    /* 갈고리 장대 */
    const pg = new THREE.Group(); pg.position.set(6.4, 0, -7.65); const pm = new THREE.Group(); pm.add(at(cyl(.025, .025, 3.0, M(0xffb300, { r: .5 }), 8), 0, 1.5, 0)); const hk = new THREE.Mesh(new THREE.TorusGeometry(.08, .015, 6, 12, Math.PI * 1.3), M(0x9e9e9e, { m: .8 })); hk.position.set(.06, 3.0, 0); pm.add(hk); pm.rotation.z = -.06; pg.add(pm); P.add(pg); r.poleM = pm; obj('pole', pg, [7.0, -6.9], '갈고리 장대', 1.2);
    /* 승강장 남쪽: 자판기·매표소·안내판 */
    const vm = new THREE.Group(); vm.position.set(8.4, 0, 7.5); vm.rotation.y = Math.PI; vm.add(at(box(1.0, 1.9, .7, M(0xc62828, { r: .5 })), 0, .95, 0)); vm.add(at(box(.8, 1.0, .02, M(0x111111, { e: 0x90caf9, ei: .35 })), 0, 1.25, .36)); const vl = label(c, .5, .16, '고장', '#fff', '#c62828', 14); vl.position.set(0, .6, .37); vm.add(vl); P.add(vm); col(8.4, 7.5, .55); obj('vending', vm, [8.4, 6.2], '음료 자판기', 1.5);
    const tk = new THREE.Group(); tk.position.set(14, 0, 7.6); tk.rotation.y = Math.PI; tk.add(at(box(2.2, 2.4, 1.0, M(0x90a4ae, { r: .6 })), 0, 1.2, 0)); tk.add(at(box(1.0, .6, .02, M(0x0d1b2a, { e: 0x335577, ei: .3 })), 0, 1.4, .51)); const tkl = label(c, 1.6, .34, '매표소 · 운행 끝', '#37474f', '#ffffff', 18); tkl.position.set(0, 2.15, .52); tk.add(tkl); P.add(tk); col(13.3, 7.6, .55); col(14.7, 7.6, .55); obj('ticket', tk, [14, 6.3], '매표소', 1.5);
    const ci = new THREE.Group(); ci.position.set(18.5, 0, 7.7); ci.rotation.y = Math.PI; ci.add(at(box(.08, 1.2, .08, gm), -.6, .6, 0)); ci.add(at(box(.08, 1.2, .08, gm), .6, .6, 0)); const cim = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .9), M(0xffffff, { r: .8, map: c.ctex(280, 180, (g, w, h) => { g.fillStyle = '#e3f2fd'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1565c0'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); TXT(g, '🚡 구름봉 케이블카', w / 2, 30, 22, '#0d47a1'); TXT(g, '줄 한 바퀴 3,600 m', w / 2, 74, 20, '#333'); TXT(g, '곤돌라 한 대 8명', w / 2, 108, 20, '#333'); TXT(g, '상부 해발 1,247 m', w / 2, 142, 18, '#555'); }) })); cim.position.set(0, 1.55, .05); ci.add(cim); P.add(ci); obj('csign', ci, [18.5, 6.4], '케이블카 안내판', 1.5);
    P.add(flatten(c, ST)); r.tint = screenTint(c); P.add(r.tint); r.hl = handLight(c); P.add(r.hl.s); P.add(r.hl.t);
    return r;
  },
  objects: {
    stairs(a) { a.toast('계단을 내려가 우주 전시관으로!', 1200); a.goRoom(0); },
    weather(a, sel) { if (sel && sel !== 'flash' && sel !== 'redLight') { a.wrongItem(); return; } a.done('weather'); a.look('🌡️ 백엽상', weatherSVG(), 'weather'); },
    gate(a, sel) {
      if (a.flag('gateOpen')) { a.toast('다리를 건너 관측 돔으로!', 1200); a.goRoom(2); return; }
      if (sel && sel !== 'flash' && sel !== 'redLight') { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🔭 관측 돔 다리 문', intro: bridgeSignHTML() + humTableHTML(), answer: '73',
        wrong: v => { v = String(v).replace(/[^0-9]/g, ''); if (v === '71') return '습구 온도(18 °C) 줄을 봤어요. 왼쪽 줄은 건구 온도예요!'; if (v === '3') return '3은 두 온도의 차이예요. 차이 3 칸과 건구 온도 줄이 만나는 수를 찾아요.'; if (v === '39') return '두 온도를 더하면 안 돼요. 건구 온도 − 습구 온도 = 차이!'; if (v === '82' || v === '65' || v === '91' || v === '57') return '차이 칸을 다시 세어 봐요. 21 − 18 = ?'; if (v === '100') return '차이가 0일 때가 100 %예요. 지금은 두 온도가 달라요.'; if (v === '85') return '85 %는 돔을 닫는 기준이에요. 지금 습도를 구해요.'; return null; },
        ok: '삐빅! 습도 73 %. 다리 문이 열렸어요.', no: '백엽상의 두 온도계를 읽고 습도표에서 찾아요.',
        onSolve: () => { a.setFlag('gateOpen'); a.done('gate'); setTimeout(() => { a.toast('다리를 건너 관측 돔으로!', 1400); a.goRoom(2); }, 1500); } }); },
    chart(a, sel) { if (sel && sel !== 'flash' && sel !== 'redLight') { a.wrongItem(); return; } a.done('chart'); a.look('🧭 별 안내판', starChartSVG(), 'chart'); },
    bx0(a, sel) { boxOpen(a, sel, 0); }, bx1(a, sel) { boxOpen(a, sel, 1); }, bx2(a, sel) { boxOpen(a, sel, 2); }, bx3(a, sel) { boxOpen(a, sel, 3); },
    bx4(a, sel) { boxOpen(a, sel, 4); }, bx5(a, sel) { boxOpen(a, sel, 5); }, bx6(a, sel) { boxOpen(a, sel, 6); }, bx7(a, sel) { boxOpen(a, sel, 7); },
    tele1(a) { a.done('tele1'); a.look('🔭 망원경 ① — 동쪽 낮은 하늘', teleSaturnSVG() + '<p class="small">별처럼 보이지만 고리가 있는 <b>토성</b>이에요. 행성은 스스로 빛을 내지 못하고 햇빛을 반사해 빛나요.</p>', 'tele1'); },
    tele2(a) { a.done('tele2'); a.look('🔭 망원경 ② — 케이블카 줄', teleCabinSVG() + '<p class="small">점검 곤돌라가 아무도 없는 밤에 혼자 오르내려요. 그런데 안에 앉은 넷은… 한 번도 움직이지 않아요.</p>', 'tele2'); },
    tele3(a) { a.done('tele3'); a.look('🔭 망원경 ③ — 머리 위', teleMilkySVG() + '<p class="small">맨눈으로는 뿌연 구름 띠 같던 은하수가, 망원경으로 보니 수많은 별이에요!</p>', 'tele3'); },
    tele4(a) { a.toast('덮개가 씌워진 망원경이에요. “고장 — 수리 중” 쪽지가 붙어 있어요.', 2000); },
    keybox(a, sel) {
      if (a.flag('meta')) { a.toast('열쇠함은 비어 있어요. 비상 운행 열쇠는 내가 가졌어요.', 1800); return; }
      const cards = [['cSaturn', '토성 2'], ['cVenus', '금성 5'], ['cNeptune', '해왕성 8'], ['cPluto', '명왕성 7']].filter(([id]) => a.has(id)).map(([, t]) => t);
      a.lock({ type: 'number', title: '🔐 비상 운행 열쇠함', intro: keyboxHTML() + `<p class="small">내가 가진 카드: ${cards.length ? cards.join(' · ') : '아직 없어요'}</p>`, answer: '528',
        wrong: v => { v = String(v).replace(/[^0-9]/g, ''); if (v.includes('7')) return '명왕성은 2006년부터 행성이 아니에요(왜행성)! 명왕성 카드는 옛 기념 카드예요.'; if (v === '825') return '거꾸로예요! 태양에서 가까운 행성부터 눌러요.'; if (v === '258' || v === '582' || v === '285' || v === '852') return '카드를 찾은 차례가 아니라, 태양에서 가까운 행성부터예요. 수·금·지·화·목·토·천·해!'; if (v.length !== 3) return '카드 세 장의 숫자를 차례로 눌러요.'; return null; },
        ok: '딸깍! 열쇠함이 열렸어요.', no: '수·금·지·화·목·토·천·해 — 태양에서 가까운 행성부터 카드 숫자를 눌러요.',
        onSolve: () => { a.setFlag('meta'); a.done('keybox'); for (const id of ['cSaturn', 'cVenus', 'cNeptune']) a.take(id); a.give('opKey', '행성 카드 세 장은 열쇠함 홈에 꽂아 두고, 비상 운행 열쇠를 손에 넣었어요! 곤돌라 문을 열 수 있어요.'); } }); },
    booth(a, sel) {
      if (a.flag('boothOpen')) { a.toast('조종실 문이 열려 있어요. 안으로 들어가요.', 1500); return; }
      if (sel === 'stKey') { a.take('stKey'); a.setFlag('boothOpen'); a.done('booth'); a.good && a.good(); a.toast('철컥! 조종실 문이 열렸어요.', 1800); return; }
      if (sel && sel !== 'flash' && sel !== 'redLight') { a.wrongItem(); return; }
      a.toast(a.has('stKey') ? '소지품에서 <b>조종실 열쇠</b>를 골라 문을 눌러요!' : '조종실 문이 잠겨 있어요. 열쇠 구멍 옆에 ‘조종실’이라고 쓰여 있어요.', 2200); },
    console(a, sel) {
      if (a.flag('stopped')) { a.toast('정지 장치가 켜져 있어요. 곤돌라 7호가 승강장에 멈춰요.', 1800); return; }
      if (sel && sel !== 'flash' && sel !== 'redLight') { a.wrongItem(); return; }
      const D = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
      a.lock({ type: 'dial', title: '🛑 곤돌라 정지 장치', intro: '<p>화면: “곤돌라 <b>속력</b>(1초에 몇 m)을 넣으면 승강장 멈춤 자리에 딱 맞춰 세워요.”</p><p class="small">두 자리로 맞춰요. 예) 1초에 7 m → 0 · 7</p>', wheels: [D, D], answer: ['0', '5'],
        ok: '삐— 정지 장치 켜짐! 곤돌라 7호가 승강장으로 들어와요.', no: '운행 기록판을 봐요. 6분은 몇 초일까요? 1,800 m를 그 시간으로 나누어요.',
        onSolve: () => { a.setFlag('stopped'); a.done('console'); const r = a.refsOf(1); if (r) stopRequest(r); } }); },
    cctv(a) { a.done('cctv'); a.look('📺 CCTV 화면', cctvSVG(), 'cctv'); },
    locker(a, sel) {
      if (a.flag('lockerOpen')) { a.toast('사물함은 비어 있어요.', 1400); return; }
      if (sel && sel !== 'flash' && sel !== 'redLight') { a.wrongItem(); return; }
      a.lock({ type: 'text', title: '🗄️ 기사님 사물함', intro: '<p>사물함에 글자 자물쇠가 달려 있어요. <b>별자리 이름</b>을 넣는 칸이에요.</p>', answer: ['카시오페이아', '카시오페이아자리', '카시오페아', '카시오페아자리', 'cassiopeia'],
        wrong: v => { if (/북두|큰곰/.test(v)) return '북두칠성은 국자 모양이에요. 그림은 W 모양!'; if (/^w/i.test(v)) return 'W 모양 별자리의 이름을 한글로 써요.'; if (/백조|거문고|독수리|전갈/.test(v)) return '그 별자리는 W 모양이 아니에요.'; return null; },
        ok: '딸깍! 사물함이 열렸어요.', no: '하늘이의 그림 속 별자리 이름을 써요. 별 안내판에 같은 모양이 있어요.',
        onSolve: () => { a.setFlag('lockerOpen'); a.done('locker'); a.give('cNeptune', '사물함 속 기사님 행성 카드를 챙겼어요!'); setTimeout(() => a.look('🃏 기사님 카드', cardSVG('해왕성', 8, '기사님 카드'), 'cardNep'), 1300); } }); },
    drawing(a) { a.done('drawing'); a.look('🖍️ 사물함에 붙은 크레파스 그림', drawingSVG(), 'drawing'); },
    opboard(a) { a.done('opboard'); a.look('📋 운행 기록판', opBoardHTML(), 'opboard'); },
    notebook(a) { a.done('notebook'); a.look('🗒️ 기사님 수첩', notebookHTML(), 'notebook'); },
    pole(a) { if (a.flag('gotPole')) { a.toast('갈고리 장대는 이미 챙겼어요.', 1400); return; } a.setFlag('gotPole'); a.done('pole'); a.give('pole', '3 m짜리 갈고리 장대를 챙겼어요. 높은 데 걸린 것을 내릴 때 써요.'); },
    vending(a) { a.toast('자판기에 “고장” 쪽지가 붙어 있어요. 동전을 넣어도 아무것도 안 나와요.', 2000); },
    ticket(a) { a.toast('매표소 창구에 “오늘 운행 끝 — 막차 22:30” 팻말이 걸려 있어요.', 2000); },
    csign(a) { a.look('🚡 케이블카 안내판', '<p>🚡 구름봉 케이블카<br>· 줄 <b>한 바퀴</b> 길이 3,600 m<br>· 곤돌라 한 대에 8명<br>· 상부 승강장 해발 1,247 m</p><p class="small">줄은 올라가는 쪽과 내려가는 쪽이 이어진 고리 모양이에요.</p>'); },
    cabin(a, sel) {
      const r = a.refsOf(1); if (a.flag('ride')) return;
      if (!a.flag('stopped')) { if (sel && sel !== 'flash' && sel !== 'redLight') { a.wrongItem(); return; } a.done('cabinSeen'); a.look('🚡 점검 곤돌라 7호', '<p>불 켜진 빨간 곤돌라가 승강장을 천천히 돌아 나가요. 안에 <b>넷</b>이 꼼짝 않고 앉아 있어요… 문은 꼭 닫혀 있고, 승강장에서 <b>멈추지 않아요</b>!</p><p class="small">곤돌라 옆에 ‘점검 운행 중 · 7호’라고 쓰여 있어요.</p>', 'cabin'); return; }
      if (!r || !r.atBay) { a.toast('곤돌라가 승강장으로 들어오는 중이에요. 조금만 기다려요!', 1800); return; }
      if (!a.flag('cabOpen')) {
        if (sel === 'opKey') { a.take('opKey'); a.setFlag('cabOpen'); a.good && a.good(); a.toast('철컥, 스르르— 곤돌라 문이 열렸어요!', 1800); setTimeout(() => a.look('🫧 유령 승객의 정체', '<p>문이 열리자 네 승객이 또렷이 보였어요. 그런데… 말랑말랑 출렁이는 파란 <b>물주머니 인형</b>이에요! 배에 <b>‘75 kg 시험용’</b>이라고 쓰여 있어요.</p><p>사람 대신 무게를 싣고 점검 운행을 하던 거예요. 기사님 수첩 속 이름 그대로 — 물방울·풍덩·찰랑·출렁!</p><p class="small">곤돌라를 한 번 더 누르면 타요.</p>', 'dummies'), 1300); return; }
        if (sel && sel !== 'flash' && sel !== 'redLight') { a.wrongItem(); return; }
        a.toast(a.has('opKey') ? '소지품에서 <b>비상 운행 열쇠</b>를 골라 곤돌라를 눌러요!' : '곤돌라 문이 잠겨 있어요. <b>비상 운행 열쇠</b>가 필요해요.', 2200); return; }
      a.setFlag('ride'); a.done('cabin'); if (r) { r.rideT = 0; } a.toast('물주머니 친구들 사이에 쏙 앉았어요. 문이 닫혀요!', 2000); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const C = r.camR, THREE = a.THREE;
    r.boothOpen = a.flag('boothOpen');
    skyFollow(r.sky, C); cloudFollow(r.cs, C, { x: 0, y: 0, z: 0 });
    /* 흰 불빛을 켜면 어둠 적응이 깨져 별이 희미해져요 */
    const white = a.sel === 'flash' && r.rideT === undefined; r.dim = r.dim ?? 1; r.dim += ((white ? .28 : 1) - r.dim) * Math.min(1, dt * 2.5);
    r.sky.children[0].material.color.setScalar(.45 + .55 * r.dim); r.sky.children[1].children.forEach(p => p.material.opacity = r.dim);
    if (white && !r.wTold) { r.wTold = 1; a.toast('흰 불빛에 눈이 부셔서 희미한 별이 안 보여요! 별을 볼 땐 <b>빨간 불빛</b>이에요.', 2600); }
    const red = a.sel === 'redLight' && r.rideT === undefined; handLightUpdate(r.hl, C, r.rideT === undefined ? a.sel : null);
    /* 보관함: 보고 전에는 원격 잠금(빨강), 보고 뒤엔 초록 */
    const rep = a.flag('reported'); r.boxes.forEach((b, k) => { b.led.material.emissive.setHex(rep ? 0x00e676 : 0xff1744); const open = a.flag('bx' + k); b.a += ((open ? 1 : 0) - b.a) * Math.min(1, dt * 4); b.hinge.rotation.x = -1.9 * b.a; if (b.inner) b.inner.visible = b.a > .05 && !(k === 0 ? a.flag('gotSt') : a.flag('gotPluto')); });
    r.gateLed.material.emissive.setHex(a.flag('gateOpen') ? 0x00e676 : 0xff1744); r.gateA = (r.gateA || 0) + ((a.flag('gateOpen') ? 1 : 0) - (r.gateA || 0)) * Math.min(1, dt * 3); r.gateP.rotation.y = r.gateA * 1.5;
    r.kbLed.material.emissive.setHex(a.flag('meta') ? 0x00e676 : 0xff1744); r.cLed.material.emissive.setHex(a.flag('stopped') ? 0x00e676 : 0xff1744); r.lever.rotation.x = a.flag('stopped') ? -.5 : .5;
    r.bdA = (r.bdA || 0) + ((r.boothOpen ? 1 : 0) - (r.bdA || 0)) * Math.min(1, dt * 3); r.bDoor.rotation.y = -1.45 * r.bdA;
    r.lkA = (r.lkA || 0) + ((a.flag('lockerOpen') ? 1 : 0) - (r.lkA || 0)) * Math.min(1, dt * 3); r.lkDoor.rotation.y = -1.6 * r.lkA;
    r.poleM.visible = !a.flag('gotPole');
    /* 거인(돔) */
    let gOver = null;
    /* 곤돌라 */
    const cab = r.cab;
    if (a.flag('ride') && r.rideT === undefined) r.rideT = 0;
    if (r.rideT === undefined) {
      if (r.s === undefined) r.s = a.flag('stopped') ? PATH.bay : PATH.arcS0 - 9;
      let v; const stopped = a.flag('stopped');
      if (stopped) { let d = ((PATH.bay - r.s) % PATH.total + PATH.total) % PATH.total; if (d > PATH.total - .02) d = 0; v = d < .005 ? 0 : Math.min(Math.max(pathSpeed(r.s), 9), Math.max(.18, Math.sqrt(2 * .45 * d))); if (v * dt >= d) { r.s = PATH.bay; v = 0; } else r.s += v * dt; r.atBay = v === 0; }
      else { v = pathSpeed(r.s); r.s = (r.s + v * dt) % PATH.total; r.atBay = false; }
      r.v = v; cabinPlace(cab, r.s); r.wheel.rotation.y -= (pathAt(r.s).x < EXIT_X + .5 ? v : 0) * dt / WR;
      cab.light.intensity = 2.0 + (stopped ? 0 : .5 * Math.sin(tt * 17) * Math.sin(tt * 3.1));
      const op = a.flag('cabOpen') && r.atBay; r.dA = (r.dA || 0) + ((op ? 1 : 0) - (r.dA || 0)) * Math.min(1, dt * 2.5); cab.doors.forEach((d, i) => d.position.x = (i ? 1 : -1) * (.27 + .52 * r.dA)); r.fGate.position.z = 2.0 * r.dA;
      if (!r.saw && C && Math.hypot(cab.g.position.x - C.position.x, cab.g.position.z - C.position.z) < 9 && cab.g.position.x < EXIT_X && !stopped) { r.saw = 1; a.toast('불 켜진 곤돌라가 혼자 지나가요… 안에 넷이 꼼짝 않고 앉아 있어요!', 2600); }
      giantUpdate(r.G, tt); tintUpdate(r.tint, C, red ? .13 : 0);
      if (r.P.parent && r.P.parent.fog) r.P.parent.fog = null;
      return;
    }
    rideFrame(dt, tt, a, r);
  },
};
function stopRequest(r) { let d = ((PATH.bay - (r.s ?? PATH.bay)) % PATH.total + PATH.total) % PATH.total; if (d > 26) r.s = ((PATH.bay - 26) % PATH.total + PATH.total) % PATH.total; }
function boxOpen(a, sel, k) {
  if (sel && sel !== 'flash' && sel !== 'redLight') { a.wrongItem(); return; }
  if (!a.flag('reported')) { a.toast('🔒 빨간불 — “원격 잠금 중. 관측 돔 컴퓨터에서 풀 수 있어요.”', 2200); return; }
  const first = !a.flag('bx' + k); a.setFlag('bx' + k); a.done('bx' + k);
  if (k === 0) { if (!a.flag('gotSt')) { a.setFlag('gotSt'); a.give('stKey', '보관함 속에 ‘조종실’ 꼬리표가 달린 열쇠가 있어요!'); return; } a.toast('보관함 6은 이제 비어 있어요.', 1400); return; }
  if (k === 1) { if (!a.flag('gotPluto')) { a.setFlag('gotPluto'); a.give('cPluto', '보관함 속에 행성 카드 한 장이 있어요!'); setTimeout(() => a.look('🃏 행성 카드?', cardSVG('명왕성', 7, '2005 개관 기념') + '<p class="small">카드 뒷면: “구름봉 천문대 개관 기념 · 2005년”</p>', 'cardPlu'), 1300); return; } a.toast('보관함 7은 이제 비어 있어요.', 1400); return; }
  a.look('🔭 망원경 보관함 ' + BOXN[k], BOXTXT[k], first ? 'bx' + k : undefined);
}
function rideFrame(dt, tt, a, r) {
  const THREE = a.THREE, C = r.camR, cab = r.cab; r.rideT += dt; const t = r.rideT;
  heroesOf(r).forEach(h => h.visible = false);
  if (r.rs === undefined) { r.rs = PATH.bay; r.rv = 0; r.sEnd = PATH.segs[PATH.segs.length - 1].s0 - 1.0; }
  const p0 = pathAt(r.rs), dEnd = r.sEnd - r.rs;
  let target = t < 2.8 ? 0 : (p0.x < EXIT_X - 1.5 ? 2.5 : (p0.y > CLOUD_Y + 6 ? 9.5 : 12));
  target = Math.min(target, Math.sqrt(2 * 1.15 * Math.max(0, dEnd)));
  r.rv += clamp(target - r.rv, -3.2 * dt, 2.4 * dt); r.rs = Math.min(r.sEnd, r.rs + Math.max(0, r.rv) * dt);
  if (r.rs >= r.sEnd - .01 && r.arrT === undefined) r.arrT = t;
  const p = cabinPlace(cab, r.rs); r.wheel.rotation.y -= (p.x < EXIT_X + .5 ? r.rv : 0) * dt / WR;
  r.dA = Math.max(0, (r.dA ?? 1) - dt * 1.2); cab.doors.forEach((d, i) => d.position.x = (i ? 1 : -1) * (.27 + .52 * r.dA)); r.fGate.position.z = 2.0 * r.dA;
  cab.light.intensity = 2.0;
  const lb = sm(t, .3, 1.3) * (1 - sm(t, 5.0, 6.6)); cab.g.updateMatrixWorld(true); const pos = new THREE.Vector3(-.4 + .55 * lb, .6, .02 + .33 * lb).applyMatrix4(cab.g.matrixWorld);
  let yaw = cab.g.rotation.y - Math.PI / 2, pitch = -.1;
  /* 떠나기 전, 문 너머로 외눈 거인이 눈을 깜빡여요 */
  if (lb > 0) { const gx = DOME_OFF.x - pos.x, gz = DOME_OFF.z - pos.z; let d = Math.atan2(-gx, -gz) - yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); yaw += d * lb; pitch = pitch * (1 - lb) + Math.atan2(4 - pos.y, Math.hypot(gx, gz)) * lb; }
  const dn = sm(p.x, 58, 76) * (1 - sm(p.x, 96, 106)); pitch -= .28 * dn;
  const fin = sm(p.x, 132, 146); pitch -= .08 * fin;
  pitch += Math.sin(t * 1.7) * .006;
  C.position.copy(pos); C.rotation.set(pitch, yaw, 0); const fv = 70 - 24 * lb; if (Math.abs(C.fov - fv) > .01) { C.fov = fv; C.updateProjectionMatrix(); } r.cam = { x: pos.x, z: pos.z, y: pos.y, yaw, pitch };
  skyFollow(r.sky, C); cloudFollow(r.cs, C, { x: 0, y: 0, z: 0 });
  /* 거인이 곤돌라 쪽으로 머리를 돌리고 두 번 깜빡 */
  const cx = cab.g.position.x - DOME_OFF.x, cz = cab.g.position.z - DOME_OFF.z; const tAz = Math.atan2(cx, -cz);
  if (r.gAz === undefined) r.gAz = domeAz(tt); let dd = tAz - r.gAz; dd = Math.atan2(Math.sin(dd), Math.cos(dd)); r.gAz += dd * Math.min(1, dt * (lb > 0 ? 2.2 : .6));
  if (lb > .9 && r.blT === undefined) r.blT = t; const be = r.blT === undefined ? -1 : t - r.blT - .9; const blink = (be > 0 && be < .25) || (be > .55 && be < .8) ? .05 : 1;
  giantUpdate(r.G, tt, { az: r.gAz, blink });
  /* 구름 속 → 구름 아래 */
  const sc = r.P.parent; const cy = pos.y; const ck = 1 - clamp(Math.abs(cy - (CLOUD_Y - .8)) / 4.2, 0, 1); const below = cy < CLOUD_Y - .8;
  if (!r.fogC) r.fogC = new THREE.Fog(0x9aa1b6, .5, 260);
  if (sc) { if (ck > .001 || below) { sc.fog = r.fogC; r.fogC.color.setHex(below && ck < .5 ? 0x1a1f2e : 0xa3a9bd); r.fogC.near = ck > .001 ? .3 : 30; r.fogC.far = ck > .001 ? 6 + (1 - ck) * 200 : 240; } else sc.fog = null; if (sc.background && sc.background.isColor) sc.background.setHex(below ? 0x141826 : 0x050914); }
  r.sky.visible = !below; r.tint.material.color.setHex(0xc8cddd); tintUpdate(r.tint, C, ck * .92);
  r.bot.torches.forEach((s, i) => { s.position.y = BOT.floor + 1.3 + Math.sin(tt * 4 + i * 1.7) * .3; s.material.opacity = .7 + .3 * Math.sin(tt * 9 + i); });
  r.bot.people.forEach((h, i) => { if (i > 1) h.g.position.y = BOT.floor + Math.abs(Math.sin(tt * 5 + i)) * .14; if (h.arms && h.arms[1]) h.arms[1].rotation.z = 2.3 + .45 * Math.sin(tt * 7 + i * 1.3); });
  if (t > 3.0 && !r.m0) { r.m0 = 1; a.toast('덜컹— 곤돌라가 움직여요! 구름 아래로 출발!', 2000); }
  if (lb > .9 && !r.m1) { r.m1 = 1; a.toast('문 너머 언덕 위 외눈 거인이 끼이익 고개를 돌려 나를 봐요. 깜빡! 깜빡! 잘 가라고 인사하는 것 같아요.', 3200); }
  if (ck > .6 && !r.m2) { r.m2 = 1; a.toast('구름 바다 속으로 풍덩! 온통 하얘요…', 1800); }
  if (below && ck < .1 && !r.m3) { r.m3 = 1; a.toast('구름 아래로 나오자 반짝이는 마을 불빛! 승강장에서 손전등이 흔들려요!', 2800); }
  if (r.arrT !== undefined) { const e = t - r.arrT; if (e > .3 && !r.m4) { r.m4 = 1; a.toast('“찾았다!” 선생님과 친구들이 달려와요!', 2400); } if (!r.fade) { r.fade = fader({ THREE }); r.P.add(r.fade); } fadeTo(r, sm(e, 2.6, 4.0)); if (e > 4.2 && !r.wonT) { r.wonT = 1; if (!(a.S && a.S.won)) a.win(); } }
}
/* ===================== 방 3: 관측 돔 안(외눈 거인의 머릿속) ===================== */
const RW = 4.3;
const polar = (az, r) => [Math.sin(az * D2R) * r, -Math.cos(az * D2R) * r];
const faceIn = az => Math.atan2(-Math.sin(az * D2R), Math.cos(az * D2R));   // 벽에서 가운데를 보는 rotation.y
function pcTex(c, k) { return c.ctex(256, 160, (g, w, h) => { g.fillStyle = '#05070f'; g.fillRect(0, 0, w, h); SEED = 2626; for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${.4 + rr() * .6})`; g.fillRect(rr() * w, 16 + rr() * (h - 30), 2, 2); } g.fillStyle = '#cfe8ff'; g.beginPath(); g.arc(k ? 118 : 128, k ? 84 : 78, 5, 0, 7); g.fill(); g.fillStyle = '#90caf9'; g.font = '14px Jua, sans-serif'; g.fillText(k ? '사진 2 · 22:40' : '사진 1 · 22:00', 8, h - 8); g.fillStyle = '#ffeb3b'; g.fillText('깜빡이 비교 중…', 140, 14); }); }
const room3 = {
  id: 'dome', name: '관측 돔 안',
  bounds: { type: 'circle', r: 4.0 },
  start: { x: 2.35, z: 2.35, yaw: Math.PI / 4 },
  bg: 0x050914, exposure: 1.25, models: [], decoys: ['scope', 'ladder', 'mug', 'panel'],
  intro: '끼이이익— 문을 여니 온통 빨간 불빛! 가운데 커다란 망원경이 하늘을 노려보고, 머리 위 둥근 지붕이 천천히 돌아가요. 여기가 바로… 외눈 거인의 머릿속?!',
  hints: [
    '책상 위 <b>관측 일지</b>를 읽으면 외눈 거인의 정체를 알 수 있어요. 그리고 <b>컴퓨터</b>에서 40분 간격으로 찍은 두 사진을 견주어 봐요.',
    '별은 제자리에 있어요. 두 사진에서 <b>자리를 옮긴 것</b>만 골라요. 밝기만 바뀐 ㉥은 자리를 옮긴 게 아니에요.',
    '㉢(꼬리 달린 혜성)과 ㉤(작은 소행성)을 골라 보고해요. 그러면 관장님과 연락이 닿고, 책상 <b>서랍</b>이 열려 금성 카드를 얻어요. 옥상 망원경 보관함 잠금도 풀려요!',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; c_V3 = THREE.Vector3; SEED = 2613;
    const r = { P, camR: c.camera }; const ST = new THREE.Group();
    P.add(new THREE.HemisphereLight(0x5a2020, 0x120606, .55)); P.add(new THREE.AmbientLight(0x3a1414, .55));
    for (const az of [20, 150, 270]) { const [x, z] = polar(az, 3.1); const L = new THREE.PointLight(0xff2a1a, 4, 9, 1.3); L.position.set(x, 2.1, z); P.add(L); }
    r.sky = skyDome(c); P.add(r.sky);
    /* 바닥·벽·고리 */
    const fl = new THREE.Mesh(new THREE.CircleGeometry(RW, 64), M(0x2b2f36, { r: .95 })); fl.rotation.x = -Math.PI / 2; ST.add(fl);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(RW - .12, .03, 6, 80), M(0x330000, { e: 0xff1a10, ei: 2.2 })); ring.rotation.x = Math.PI / 2; ring.position.y = .05; ST.add(ring);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(RW, RW, 2.3, 72, 1, true), M(0x41464f, { r: .85, side: THREE.BackSide })); wall.position.y = 1.15; ST.add(wall);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(RW - .05, .09, 8, 80), M(0x5f6670, { r: .5, m: .4 })); rim.rotation.x = Math.PI / 2; rim.position.y = 2.3; ST.add(rim);
    for (let i = 0; i < 24; i++) { const [x, z] = polar(i * 15, RW - .06); const rb = at(box(.08, 2.3, .08, M(0x353a42, { r: .7 })), x, 1.15, z); ST.add(rb); }
    /* 돌아가는 지붕(슬릿 = 거인의 눈) */
    const head = new THREE.Group(); head.position.y = 2.3; P.add(head); r.head = head;
    head.add(new THREE.Mesh(domeShellGeo(THREE, RW, 1.5, true), M(0x7a808c, { r: .7, m: .2, side: THREE.DoubleSide })));
    for (let i = 1; i < 6; i++) { const a = i / 6 * Math.PI / 2; const rr2 = Math.cos(a) * (RW - .04), y = Math.sin(a) * (RW - .04); const rib = new THREE.Mesh(new THREE.TorusGeometry(rr2, .025, 5, 64, Math.PI * 2 - 2 * Math.asin(Math.min(1, .8 / rr2))), M(0x4a4f58, { r: .6 })); rib.rotation.x = Math.PI / 2; rib.rotation.z = -Math.PI / 2 + Math.asin(Math.min(1, .8 / rr2)); rib.position.y = y; head.add(rib); }
    for (const s of [-1, 1]) for (let i = 0; i <= 14; i++) { const a = i / 14 * (Math.PI / 2 + .1); const y = Math.sin(a) * (RW - .1), zz = -Math.cos(a) * (RW - .1); if (zz > .9) continue; const e = at(box(.1, .12, .42, M(0x2a2e35, { r: .5, m: .4 })), s * .8, y, zz); e.rotation.x = a - Math.PI / 2; head.add(e); }
    const sl = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .12), new THREE.MeshBasicMaterial({ color: 0xff3020, transparent: true, opacity: .55 })); sl.position.set(0, .2, -RW + .2); head.add(sl);
    /* 큰 망원경(지붕과 함께 돌아요) */
    ST.add(at(cyl(.55, .65, 1.1, M(0x37474f, { r: .6 }), 24), 0, .55, 0)); col(0, 0, .85);
    const tel = new THREE.Group(); tel.position.y = 1.15; P.add(tel); r.tel = tel; const wt = M(0xeceff1, { r: .35, m: .25 }), dk = M(0x263238, { r: .5, m: .4 });
    tel.add(at(cyl(.45, .45, .18, dk, 20), 0, .09, 0)); for (const s of [-1, 1]) tel.add(at(box(.12, 1.0, .4, dk), s * .5, .6, 0));
    const tilt = new THREE.Group(); tilt.position.y = .95; tilt.rotation.x = 42 * D2R; tel.add(tilt);
    const tube = cyl(.33, .33, 2.9, wt, 28); tube.rotation.x = Math.PI / 2; tube.position.z = -.45; tilt.add(tube);
    const tb2 = cyl(.36, .36, .3, dk, 28); tb2.rotation.x = Math.PI / 2; tb2.position.z = -1.95; tilt.add(tb2); const tb3 = cyl(.36, .36, .26, dk, 28); tb3.rotation.x = Math.PI / 2; tb3.position.z = 1.0; tilt.add(tb3);
    const cam = at(box(.24, .24, .3, M(0x111111, { r: .4 })), 0, 0, 1.25); tilt.add(cam); tilt.add(at(sph(.03, M(0x002200, { e: 0x00e676, ei: 2 }), 8), .08, .13, 1.25));
    const fsc = cyl(.07, .07, .7, dk, 10); fsc.rotation.x = Math.PI / 2; fsc.position.set(.42, .2, -.4); tilt.add(fsc);
    obj('scope', tel, polar(110, 1.6), '큰 망원경', 1.5);
    /* 책상: 컴퓨터·관측 일지·서랍 */
    const dG = new THREE.Group(); const [dx, dz] = polar(225, 3.72); dG.position.set(dx, 0, dz); dG.rotation.y = faceIn(225); dG.add(at(box(1.9, .07, .7, M(0x5d4037, { r: .7 })), 0, .78, 0)); for (const s of [-1, 1]) dG.add(at(box(.06, .76, .64, M(0x3e2723)), s * .9, .38, 0)); ST.add(dG);
    for (const az of [217, 225, 233]) { const [x, z] = polar(az, 3.72); col(x, z, .38); }
    const pcG = new THREE.Group(); const [px, pz] = polar(234, 3.78); pcG.position.set(px, 0, pz); pcG.rotation.y = faceIn(234); pcG.add(at(box(.7, .45, .05, M(0x111111, { r: .4 })), 0, 1.15, 0)); pcG.add(at(box(.08, .32, .08, M(0x212121)), 0, .95, -.05)); pcG.add(at(box(.5, .02, .18, M(0x263238)), 0, .82, .25));
    r.pcA = pcTex(c, 0); r.pcB = pcTex(c, 1); const ps = new THREE.Mesh(new THREE.PlaneGeometry(.64, .4), new THREE.MeshBasicMaterial({ map: r.pcA })); ps.position.set(0, 1.15, .03); pcG.add(ps); r.pcS = ps; P.add(pcG);
    const pcL = new THREE.PointLight(0x6d8bff, 1.6, 3.2, 1.5); pcL.position.set(px * .85, 1.3, pz * .85); P.add(pcL); obj('pc', pcG, polar(234, 2.5), '관측 컴퓨터', 1.4);
    const lgG = new THREE.Group(); const [lx, lz] = polar(222, 3.7); lgG.position.set(lx, 0, lz); lgG.rotation.y = faceIn(222); const lgm = at(box(.3, .035, .22, M(0xc62828, { r: .7 })), 0, .83, .12); lgm.rotation.y = .25; lgG.add(lgm); const lgp = at(box(.28, .01, .2, M(0xfff8e1)), .01, .852, .12); lgp.rotation.y = .25; lgG.add(lgp); P.add(lgG); obj('log', lgG, polar(222, 2.5), '관측 일지', 1.3);
    const drG = new THREE.Group(); const [ex, ez] = polar(214, 3.72); drG.position.set(ex, 0, ez); drG.rotation.y = faceIn(214); const drw = new THREE.Group(); drw.add(at(box(.5, .18, .55, M(0x6d4c41, { r: .7 })), 0, .62, 0)); drw.add(at(box(.14, .03, .03, M(0xb0bec5, { m: .8 })), 0, .62, .29)); r.drLed = at(sph(.022, M(0x330000, { e: 0xff1744, ei: 2 }), 8), .18, .66, .285); drw.add(r.drLed); drG.add(drw); r.drw = drw;
    const cardM = at(box(.12, .01, .17, M(0xffd54f, { e: 0x8d6e00, ei: .4 })), 0, .72, .05); drw.add(cardM); r.vCard = cardM; P.add(drG); obj('drawer3', drG, polar(214, 2.5), '책상 서랍', 1.3);
    const chair = new THREE.Group(); const [chx, chz] = polar(249, 3.2); chair.position.set(chx, 0, chz); chair.add(at(cyl(.24, .24, .06, M(0x212121), 16), 0, .48, 0)); chair.add(at(cyl(.04, .04, .45, M(0x9e9e9e, { m: .7 }), 8), 0, .24, 0)); chair.add(at(box(.42, .4, .05, M(0x212121)), 0, .8, .22)); ST.add(chair);
    /* 문(옥상으로) */
    const doG = new THREE.Group(); const [ox, oz] = polar(135, 3.98); doG.position.set(ox, 0, oz); doG.rotation.y = faceIn(135); doG.add(at(box(1.1, 2.15, .08, M(0x9eacb8, { r: .5, m: .3 })), 0, 1.08, -.22)); doG.add(at(box(.5, .2, .04, M(0x003300, { e: 0x00e676, ei: 1.6 })), 0, 2.32, -.17)); doG.add(at(box(.06, .2, .06, M(0xb0bec5, { m: .8 })), .4, 1.05, -.16));
    const dsg = label(c, .8, .22, '나가는 문 → 옥상', '#2e7d32', '#ffffff', 16); dsg.position.set(0, 1.85, -.16); doG.add(dsg); const dL = new THREE.PointLight(0x9cffc0, 1.6, 3.2, 1.5); dL.position.set(ox * .85, 2.2, oz * .85); P.add(dL); P.add(doG); obj('domeOut', doG, polar(135, 3.32), '옥상으로 나가는 문', 1.5);
    /* 헛다리: 사다리·머그잔·전기판 */
    const ldG = new THREE.Group(); const [qx, qz] = polar(315, 3.95); ldG.position.set(qx, 0, qz); ldG.rotation.y = faceIn(315); const lm = M(0xb0bec5, { m: .6, r: .4 }); for (const s of [-1, 1]) { const rl = at(box(.05, 3.4, .05, lm), s * .25, 1.6, .25); rl.rotation.x = -.2; ldG.add(rl); } for (let i = 0; i < 9; i++) { const rg = at(box(.5, .04, .04, lm), 0, .25 + i * .36, .38 - i * .072); ldG.add(rg); } P.add(ldG); col(qx, qz, .35); obj('ladder', ldG, polar(315, 2.75), '사다리', 1.4);
    const mgG = new THREE.Group(); const [mx, mz] = polar(270, 3.6); mgG.position.set(mx, 0, mz); mgG.add(at(cyl(.28, .28, .05, M(0x5d4037), 16), 0, .7, 0)); mgG.add(at(cyl(.04, .04, .68, M(0x3e2723), 8), 0, .34, 0)); mgG.add(at(cyl(.055, .05, .12, M(0xffffff, { r: .4 }), 14), .05, .79, 0)); const hd = new THREE.Mesh(new THREE.TorusGeometry(.035, .01, 6, 10), M(0xffffff)); hd.position.set(.11, .79, 0); mgG.add(hd); P.add(mgG); col(mx, mz, .32); obj('mug', mgG, polar(270, 2.6), '머그잔', 1.3);
    const pnG = new THREE.Group(); const [nx, nz] = polar(45, 3.98); pnG.position.set(nx, 0, nz); pnG.rotation.y = faceIn(45); pnG.add(at(box(.7, .9, .14, M(0x78909c, { r: .5, m: .4 })), 0, 1.4, -.22)); r.pnL = []; for (let i = 0; i < 3; i++) { const l = at(sph(.03, M(0x330000, { e: 0xff1744, ei: 2 }), 8), -.2 + i * .2, 1.7, -.14); pnG.add(l); r.pnL.push(l); } const pnl = label(c, .6, .16, '돔 전기판', '#ffeb3b', '#212121', 13); pnl.position.set(0, 1.25, -.145); pnG.add(pnl); P.add(pnG); obj('panel', pnG, polar(45, 2.9), '돔 전기판', 1.3);
    /* 벽 포스터(여름철 별자리) */
    const [fx, fz] = polar(0, RW - .07); const fp = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .8), M(0xffffff, { r: .8, map: c.ctex(256, 186, (g, w, h) => { g.fillStyle = '#0d1440'; g.fillRect(0, 0, w, h); TXT(g, '여름철 대삼각형', w / 2, 22, 20, '#fff59d'); const T = [[60, 70], [196, 60], [140, 150]]; g.strokeStyle = '#80cbc4'; g.lineWidth = 2; g.beginPath(); T.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.stroke(); T.forEach(([x, y]) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }); TXT(g, '직녀성', 60, 92, 14, '#c5cae9'); TXT(g, '데네브', 196, 82, 14, '#c5cae9'); TXT(g, '견우성', 140, 172, 14, '#c5cae9'); }) })); fp.position.set(fx, 1.5, fz); fp.rotation.y = faceIn(0); ST.add(fp);
    P.add(flatten(c, ST));
    r.tint = screenTint(c); P.add(r.tint); r.hl = handLight(c); P.add(r.hl.s); P.add(r.hl.t);
    return r;
  },
  objects: {
    pc(a, sel) {
      if (a.flag('reported')) { a.look('💬 관장님과 메시지', chatHTML(), 'chat'); return; }
      if (sel && sel !== 'flash' && sel !== 'redLight') { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '🖥️ 새 천체 찾기 — 깜빡이 비교', intro: blinkIntroHTML(), items: ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'].map((n, i) => ({ k: 'c' + (i + 1), n, e: '✨' })), need: ['c3', 'c5'],
        ok: '보고 완료! 화면에 메시지 창이 떴어요…', onSolve: () => { a.setFlag('reported'); a.done('pc'); setTimeout(() => a.look('💬 관장님과 메시지', chatHTML(), 'chat'), 1300); } }); },
    drawer3(a, sel) {
      if (sel && sel !== 'flash' && sel !== 'redLight') { a.wrongItem(); return; }
      if (!a.flag('reported')) { a.toast('서랍에 전자 잠금이 걸려 있어요. 빨간불이 깜빡여요. “원격으로만 열 수 있어요.”', 2200); return; }
      if (a.flag('gotVenus')) { a.toast('서랍은 비어 있어요.', 1400); return; }
      a.setFlag('gotVenus'); a.done('drawer3'); a.give('cVenus', '한별 연구원의 행성 카드를 챙겼어요!'); setTimeout(() => a.look('🃏 한별 연구원 카드', cardSVG('금성', 5, '별지기 한별'), 'cardVen'), 1300); },
    log(a) { a.done('log'); a.setFlag('logRead'); a.look('📓 관측 일지', domeLogHTML(), 'log'); },
    scope(a) { a.look('🔭 큰 망원경', '<p>지름 60 cm짜리 커다란 반사 망원경이에요. 눈을 대는 곳 대신 <b>카메라</b>가 달려 있어요.</p><p>돔이 끼이이익 돌 때마다 망원경도 함께 돌아 같은 별을 따라가요. 지구가 돌기 때문에 별이 하늘에서 조금씩 움직이는 것처럼 보이거든요.</p>'); },
    ladder(a) { a.toast('돔 슬릿을 고칠 때 쓰는 사다리예요. 올라가 봐도 하늘만 조금 가까워질 뿐!', 2000); },
    mug(a) { a.toast('‘별지기 한별’ 머그잔이에요. 식은 코코아가 반쯤 남아 있어요.', 1800); },
    panel(a) { a.toast('돔 전기판: “자동 관측 중 — 만지지 마세요!” 빨간 등이 깜빡여요.', 2000); },
    domeOut(a) { a.toast('다리를 건너 옥상으로!', 1200); a.goRoom(1); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const C = r.camR;
    skyFollow(r.sky, C); const az = domeAz(tt); r.head.rotation.y = -az; r.tel.rotation.y = -az;
    const white = a.sel === 'flash'; r.dim = r.dim ?? 1; r.dim += ((white ? .28 : 1) - r.dim) * Math.min(1, dt * 2.5); r.sky.children[0].material.color.setScalar(.45 + .55 * r.dim); r.sky.children[1].children.forEach(p => p.material.opacity = r.dim);
    handLightUpdate(r.hl, C, a.sel); tintUpdate(r.tint, C, a.sel === 'redLight' ? .1 : 0);
    const rep = a.flag('reported'); r.drLed.material.emissive.setHex(rep ? 0x00e676 : 0xff1744); r.drA = (r.drA || 0) + ((a.flag('gotVenus') ? 1 : 0) - (r.drA || 0)) * Math.min(1, dt * 3); r.drw.position.z = .38 * r.drA; r.vCard.visible = !a.flag('gotVenus');
    const k = (tt % 1.4) < .7 ? 0 : 1; const m = k ? r.pcB : r.pcA; if (r.pcS.material.map !== m) r.pcS.material.map = m;
    r.pnL.forEach((l, i) => l.material.emissiveIntensity = ((tt * 2 + i * .3) % 1) < .5 ? 2.2 : .3);
    if (domeMoving(tt)) { if (!r.cr && a.S && a.S.started && !a.S.won && a.S.room === 2) { r.cr = 1; try { a.beep(196, .35, 'sawtooth', .02); setTimeout(() => a.beep(174, .4, 'sawtooth', .02), 380); setTimeout(() => a.beep(150, .5, 'sawtooth', .016), 800); } catch (e) { } } } else r.cr = 0;
  },
};
/* ===================== 내보내기 ===================== */
export default {
  id: 'g5-observatory-3d', title: '구름봉 천문대의 외눈 거인', emoji: '🔭', subtitle: '5학년 · 과학 · 수학', grade: 5, homeUrl: '../../',
  theme: { gold: '#ffd54f', night: '#070b1e', panel: 'rgba(12,16,42,.94)', box1: '#3949ab', box2: '#1a237e', line: 'rgba(159,168,218,.45)' },
  story: '<p>오늘은 우리 5학년 3반 <b>여름 별 캠프</b> 날! 케이블카를 타고 해발 1,247 m <b>구름봉 천문대</b>에 올라왔어요. 마을 할머니들은 이렇게 말씀하셨죠. “구름봉 꼭대기엔 <b>외눈 거인</b>이 산단다. 밤마다 끼이이익 머리를 돌리며 빨간 눈으로 하늘을 노려보는데, 그 눈에 찍히면 <b>하늘의 별</b>이 된대.”</p><p>별자리 이야기를 듣고, 옥상에서 별을 보고, 우주 전시관 자유 관람 시간… 우주 정거장 체험관이 너무 아늑해서 그만 깜빡 잠이 들었어요.</p><p>눈을 떠 보니 밤 10시 47분. <b>막차는 10시 30분</b>이었어요! 창밖 언덕 위에서는 빨간 눈 하나가 번쩍, 승강장에서는 아무도 없는 곤돌라가 혼자 돌아가요. 그런데 그 안에 꼼짝 않고 앉은 넷은… 누구일까요?</p><p><b>천문대를 빠져나가 구름 아래 친구들에게 돌아가요!</b></p>',
  winText: '<p>곤돌라가 하부 승강장에 닿자마자 선생님과 친구들이 달려왔어요. “찾았다!” 담임 선생님은 나를 꼭 안고 한참 동안 놓아 주지 않으셨어요.</p><p>선생님이 머리를 긁적이며 말씀하셨어요. “막차 곤돌라에 타기 전에 셀 때 분명 스물아홉 명이었는데… 깜깜한 데서 <b>네 모자를 쓴 우주복</b>을 너로 센 거였구나!”</p><p>오은하 관장님이 휴대폰을 흔들며 다가오셨어요. “네가 보고한 ㉢, <b>아직 아무도 찾지 못한 새 혜성</b>이 맞대! 처음 찾은 사람 이름을 붙일 수 있단다.”</p><p>구름 위를 올려다보니 외눈 거인이 끼이이익 머리를 돌려 별을 바라봐요. ‘거인의 눈에 찍히면 별이 된다’는 이야기… 정말이었네요. 오늘 밤, 내 이름이 하늘에 올라가게 되었으니까요! 🌠</p>',
  titles: ['🏆 구름봉 별지기', '☄️ 새 혜성 발견자', '🧭 북극성 탐정', '🔭 별 캠프 손님'],
  items: {
    flash: { n: '손전등', e: '🔦', d: '내 손전등. 흰 불빛이 나와요.' },
    cello: { n: '빨간 셀로판지', e: '🟥', d: '손전등에 씌우면 빨간 불빛이 돼요. 손전등과 합쳐 봐요.' },
    redLight: { n: '빨간 손전등', e: '🔴', d: '별 보기 손전등! 빨간 불빛은 어둠에 익숙해진 눈을 지켜 줘요. 골라서 비춰 봐요.' },
    cSaturn: { n: '토성 카드', e: '🪐', d: '관장님 행성 카드. 숫자 2.' },
    cVenus: { n: '금성 카드', e: '🟡', d: '별지기 한별 연구원의 행성 카드. 숫자 5.' },
    cNeptune: { n: '해왕성 카드', e: '🔵', d: '기사님 행성 카드. 숫자 8.' },
    cPluto: { n: '명왕성 카드', e: '⚪', d: '‘2005 개관 기념’이라고 적힌 옛 카드. 숫자 7.' },
    stKey: { n: '조종실 열쇠', e: '🗝️', d: '‘조종실’ 꼬리표가 달린 열쇠.' },
    pole: { n: '갈고리 장대', e: '🪝', d: '3 m짜리 긴 장대. 끝에 갈고리가 달려 있어요.' },
    opKey: { n: '비상 운행 열쇠', e: '🔑', d: '점검 곤돌라 문을 여는 열쇠.' },
  },
  combos: [['flash', 'cello', 'redLight', '손전등에 빨간 셀로판지를 씌웠어요. 별 보기 손전등 완성! 🔴']],
  rooms: [room1, room2, room3],
};
