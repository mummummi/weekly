/* 1학년 「별똥별 서커스와 사라진 마술사」 — 방 2개 (무대 뒤 마차 마당 ↔ 큰 서커스 천막, 자유롭게 오가기 → 사람 대포를 타고 천막 꼭대기 하늘 창으로 날아 광장 에어 매트에 착지)
   토요일 밤, 가족과 별똥별 서커스 구경. 마술사 뿅뿅 아저씨의 ‘사라지는 상자’에 들어간 나는 귓속말대로 상자 뒤 비밀 문으로 살금살금 나와 무대 뒤 마당에서 기다려요.
   “내가 데리러 갈게. 그다음엔 대포를 타고 ‘짠!’ 다시 나타나는 거야.” 그런데 번쩍! 우르르 쾅! 정전. 관객은 천막 앞 광장으로 나가고, 아저씨는 오지 않아요.
   마당 한쪽 커다란 쇠사슬 상자에서 쿵! 쿵! 쿵! 천막 벽에는 키가 3층만 한 그림자 거인이 흔들흔들…
   무대 뒤 마차 마당(30×19 m 밤 마당: 천막 뒷벽과 출연자 입구, 마술사 마차, 탈출 상자, 발전기, 삼각 깃발 줄, 의상 마차, 광대 자동차, 트램펄린, 팝콘 수레, 울타리):
     삼각 깃발 줄(빨강·빨강·노랑 되풀이, 두 장은 바람에 떨어짐) → 발전기(order: 빨강 → 노랑) → 불이 켜지고 천막에 들어갈 수 있어요 · 그림자 거인이 사라져요
     쿵쿵 상자: 불이 켜지면 목소리 “나 뿅뿅이야! 탈출 마술 연습하다 비밀 문이 끼었어. 열쇠는 천막 안 통통이 저글링 상자에!”
     의상 마차(dial: 모양 수수께끼 ● ■ ▲) → 반짝이 헬멧 · 그림자 거인의 정체 = 바람에 흔들리던 키다리 아저씨 옷
   큰 서커스 천막(지름 26 m, 꼭대기 15 m. 붉은 줄무늬 천, 기둥 둘, 둥근 무대, 관람석, 공중그네와 그물, 줄타기, 사람 대포 트럭, 악단 자리):
     오늘의 순서판 / 저글링 상자(number: 하늘의 공 8 + 바구니 공 5 = 13, 핀 6개는 헛다리) → 열쇠 → 마당 쿵쿵 상자에 쓰기 → 뿅뿅 아저씨 구출
     대포 조종판(pick: 가장 넓은 에어 매트 고르기 — 가장 긴 매트는 헛다리) → 반짝이 헬멧 쓰고 대포(quiz: 서커스 안전 약속) → 발사!
   탈출: 대포 속 셋·둘·하나 → 펑! 천막 꼭대기 하늘 창으로 슝 → 별하늘 아래 천막 위를 날아 → 광장 에어 매트에 통! → 가족과 관객의 박수
   반전 ① 쿵쿵 상자 = 탈출 마술 연습하다 갇힌 뿅뿅 아저씨(그래서 데리러 못 왔어요) ② 그림자 거인 = 등불 앞에서 바람에 흔들리던 키다리 아저씨 옷
   ③ 관객은 정전도 사라진 아이도 모두 마술인 줄 알았어요 — 오늘 밤 피날레의 주인공은 나!
   교과: 수학(규칙 찾기, 받아올림이 있는 덧셈 8 + 5, 세모·네모·동그라미의 특징, 넓이 비교) · 통합(안전 약속: 위험한 묘기는 따라 하지 않아요) */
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
/* ===================== A28 공통: 서커스 천막·전구 줄·삼각 깃발·마차·소품·사람들 ===================== */
const TENT = { R: 13, WALL: 5, TOP: 15, VENT: 1.4, PX: 3.6 };   // 천막 반지름·벽 높이·꼭대기 높이·하늘 창 반지름·기둥 x
/* 한 대씩 그려야 하는 큰 것들은 재질별로 묶어 그리기 횟수를 줄여요 */
function flatten(c, root, skip) {
  const { THREE } = c; root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const byMat = new Map(), keep = []; const skipSet = new Set(skip || []);
  (function walk(o) { for (const ch of o.children) { if (skipSet.has(ch)) { keep.push(ch); continue; } if (ch.isMesh && !Array.isArray(ch.material) && !ch.material.vertexColors && !ch.isInstancedMesh && !ch.isSkinnedMesh && ch.geometry && ch.geometry.attributes.position) { const mt = ch.material, key = [mt.type, mt.color && mt.color.getHex(), mt.emissive && mt.emissive.getHex(), mt.emissiveIntensity, mt.roughness, mt.metalness, mt.map && mt.map.uuid, mt.alphaMap && mt.alphaMap.uuid, mt.alphaTest, mt.transparent, mt.opacity, mt.side, mt.depthWrite, mt.depthTest, mt.blending, mt.fog, mt.polygonOffset, ch.renderOrder].join('|'); if (!byMat.has(key)) byMat.set(key, []); byMat.get(key).push(ch); } else if (ch.isMesh || ch.isSprite || ch.isLight || ch.isPoints || ch.isLine) { keep.push(ch); continue; } walk(ch); } })(root);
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
/* 상자 꼭짓점 여덟 개를 옮겨 날개·꼬리 같은 모양 만들기. k = [x부호][y부호][z부호] 문자열 예) 'pnp' */
function hexa(c, P, m) { const { THREE } = c; const g = new THREE.BoxGeometry(1, 1, 1); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = (p.getX(i) > 0 ? 'p' : 'n') + (p.getY(i) > 0 ? 'p' : 'n') + (p.getZ(i) > 0 ? 'p' : 'n'); const q = P[k]; p.setXYZ(i, q[0], q[1], q[2]); }
  g.computeVertexNormals(); return new THREE.Mesh(g, m); }
function screenTint(c, col = 0xff2a1a) { const { THREE } = c; const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 997; m.visible = false; return m; }
function tintUpdate(m, cam, op) { if (!m || !cam) return; m.visible = op > .005; if (!m.visible) return; m.material.opacity = op; const d = .12, h = 2 * d * Math.tan((cam.fov || 70) * Math.PI / 360) * 1.1, w = h * (cam.aspect || 1.6) * 1.1; m.position.copy(cam.position); m.quaternion.copy(cam.quaternion); m.translateZ(-d); m.scale.set(w, h, 1); }
const hitBox = (c, w, h, d) => { const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); m.position.y = h / 2; return m; };
const modalOn = () => { try { const m = document.getElementById('modal'); return !!(m && m.classList.contains('on')); } catch (e) { return false; } };
/* ---------- 무늬 ---------- */
function stripeTex(c, n, a = '#c62828', b = '#fff3e0') { return c.ctex(1024, 128, (g, w, h) => { const sw = w / (n * 2); for (let i = 0; i < n * 2; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(Math.floor(i * sw), 0, Math.ceil(sw) + 1, h); } g.strokeStyle = 'rgba(90,30,20,.22)'; g.lineWidth = 2; for (let i = 0; i <= n * 2; i++) { g.beginPath(); g.moveTo(i * sw, 0); g.lineTo(i * sw, h); g.stroke(); } const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.06)'); gr.addColorStop(1, 'rgba(0,0,0,.14)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }); }
function starSkyTex(c, seed = 2801) { SEED = seed; return c.ctex(2048, 1024, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#060a22'); gr.addColorStop(.38, '#101a44'); gr.addColorStop(.5, '#2b3566'); gr.addColorStop(.52, '#1a1f3a'); gr.addColorStop(1, '#0c0e18'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1500; i++) { const y = Math.pow(rr(), 1.25) * h * .49, x = rr() * w, s = rr() < .06 ? 2.2 : rr() < .3 ? 1.4 : .9; g.fillStyle = `rgba(${rr() < .2 ? '255,236,190' : '235,240,255'},${.35 + rr() * .65})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
  for (let i = 0; i < 9; i++) { const x = rr() * w, y = rr() * h * .38; g.fillStyle = 'rgba(255,255,240,.95)'; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,230,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x + 9, y); g.moveTo(x, y - 9); g.lineTo(x, y + 9); g.stroke(); } }); }
function grassTex(c, rep, base = [58, 92, 50]) { return noiseTex(c, rep, base, 22, 2600, 3); }
function paveTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#9c8f82'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 140 + Math.floor(rr() * 30); g.fillStyle = `rgb(${v},${v - 8},${v - 16})`; g.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(60,50,40,${rr() * .18})`; g.fillRect(rr() * w, rr() * h, 2, 2); } }, rep); }
function starShape(c, r1, r2, n = 5) { const s = new c.THREE.Shape(); for (let i = 0; i <= n * 2; i++) { const a = Math.PI / 2 + i * Math.PI / n, r = i % 2 ? r2 : r1; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? s.lineTo(x, y) : s.moveTo(x, y); } return s; }
function starMesh(c, r1, m, depth = .02) { const { THREE } = c; const geo = depth ? new THREE.ExtrudeGeometry(starShape(c, r1, r1 * .45), { depth, bevelEnabled: false }) : new THREE.ShapeGeometry(starShape(c, r1, r1 * .45)); return new THREE.Mesh(geo, m); }
/* 처진 줄 위의 점: a→b, 가운데가 sag만큼 내려가요 */
function sagAt(a, b, t, sag) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]; }
/* 전구 줄: 켜면 mats의 ei를 올려요 */
function bulbString(c, a, b, n, sag, cols, wireM) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const mats = cols.map(col => M(col, { r: .4, e: col, ei: .05 })); const wm = wireM || M(0x222222, { r: .8 });
  let prev = a; for (let i = 1; i <= 12; i++) { const p = sagAt(a, b, i / 12, sag); g.add(rod(c, prev, p, .012, wm, 4)); prev = p; }
  for (let i = 0; i < n; i++) { const p = sagAt(a, b, (i + .5) / n, sag); g.add(at(sph(.075, mats[i % mats.length], 8), p[0], p[1] - .09, p[2])); }
  return { g, mats }; }
/* 삼각 깃발 줄: cols에 null이면 그 자리는 비어 있어요 */
function pennants(c, a, b, cols, sag) { const { THREE, M } = c; const g = new THREE.Group(); const wm = M(0xeeeeee, { r: .8 }); let prev = a; for (let i = 1; i <= 14; i++) { const p = sagAt(a, b, i / 14, sag); g.add(rod(c, prev, p, .012, wm, 4)); prev = p; }
  const n = cols.length; const ang = Math.atan2(b[2] - a[2], b[0] - a[0]);
  cols.forEach((col, i) => { if (col == null) return; const t0 = (i + .12) / n, t1 = (i + .88) / n; const p0 = sagAt(a, b, t0, sag), p1 = sagAt(a, b, t1, sag); const tm = sagAt(a, b, (i + .5) / n, sag);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], tm[0], tm[1] - .75, tm[2]], 3)); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, M(col, { r: .7, side: THREE.DoubleSide }))); });
  return g; }
/* 천막 껍데기: inside면 안쪽 면(BackSide), 아니면 바깥 면 + 처마 장식 */
function tentShell(c, inside) { const { THREE, M, cyl, at } = c; const T = TENT; const g = new THREE.Group(); const side = inside ? THREE.BackSide : THREE.FrontSide;
  const wallM = M(0xffffff, { r: .9, map: stripeTex(c, 24), side, e: 0xffb060, ei: 0 }), roofM = M(0xffffff, { r: .9, map: stripeTex(c, 24), side, e: 0xffb060, ei: 0 });
  const R0 = inside ? T.R : T.R + .04; const wall = new THREE.Mesh(new THREE.CylinderGeometry(R0, R0, T.WALL, 72, 1, true), wallM); wall.position.y = T.WALL / 2; g.add(wall);
  const RB = inside ? T.R : T.R + .3, YB = inside ? T.WALL : T.WALL - .2; const roof = new THREE.Mesh(new THREE.CylinderGeometry(T.VENT + (inside ? 0 : .03), RB, T.TOP - YB, 72, 1, true), roofM); roof.position.y = (T.TOP + YB) / 2; g.add(roof);
  if (!inside) { const vm = [M(0xffc107, { r: .6, side: THREE.DoubleSide }), M(0xc62828, { r: .6, side: THREE.DoubleSide })]; for (let i = 0; i < 56; i++) { const a = i / 56 * Math.PI * 2; const p = new THREE.Mesh(new THREE.CircleGeometry(.42, 10, Math.PI, Math.PI), vm[i % 2]); p.position.set(Math.sin(a) * (RB + .02), YB + .02, Math.cos(a) * (RB + .02)); p.rotation.y = a; g.add(p); } }
  return { g, wallM, roofM }; }
/* 기둥(빨강·하양 감은 무늬) + 꼭대기 깃발 */
function kingPole(c, x, z, h, flagCol) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const t = c.ctex(64, 256, (q, w, hh) => { for (let i = 0; i < 16; i++) { q.fillStyle = i % 2 ? '#f5f5f5' : '#d32f2f'; q.beginPath(); q.moveTo(0, i * 32 - 32); q.lineTo(w, i * 32); q.lineTo(w, i * 32 + 16); q.lineTo(0, i * 32 - 16); q.fill(); } }, [1, 6]);
  g.add(at(cyl(.2, .26, h, M(0xffffff, { r: .6, map: t }), 12), x, h / 2, z)); g.add(at(c.sph(.26, M(0xffd54f, { r: .3, m: .3 }), 12), x, h + .2, z));
  if (flagCol) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .6), M(flagCol, { r: .7, side: THREE.DoubleSide })); f.position.set(x + .58, h - .1, z); g.add(f); g.userData.flag = f; } return g; }
/* 둥근 지붕 마차 (길이 방향 z, 문은 +x 쪽) */
function caravan(c, o = {}) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const L = o.L || 5, W = o.W || 2.3, H = o.H || 2.1, Y0 = .72;
  const body = M(o.col || 0x6a1b9a, { r: .6 }), trim = M(0xffc107, { r: .4, m: .25 }), roofM = M(o.roof || 0x4a148c, { r: .6 }); g.add(at(box(W, H, L, body), 0, Y0 + H / 2, 0));
  const rf = new THREE.Mesh(new THREE.CylinderGeometry(W / 2 + .1, W / 2 + .1, L + .3, 20, 1, false, Math.PI / 2, Math.PI), roofM); rf.rotation.x = Math.PI / 2; rf.position.y = Y0 + H; g.add(rf);
  for (const s of [-1, 1]) { g.add(at(box(W + .04, .08, L + .04, trim), 0, Y0 + H - .04 + (s < 0 ? -H + .1 : 0), 0)); const cap = new THREE.Mesh(new THREE.CircleGeometry(W / 2 + .1, 20, 0, Math.PI), roofM); cap.position.set(0, Y0 + H, s * (L / 2 + .15)); if (s < 0) cap.rotation.y = Math.PI; g.add(cap); }
  for (const zz of [-L / 2 + .9, L / 2 - .9]) for (const s of [-1, 1]) { const wh = at(cyl(.55, .55, .14, M(0x8d1c1c, { r: .6 }), 20), s * (W / 2 + .05), .56, zz); wh.rotation.z = Math.PI / 2; g.add(wh); const hub = at(cyl(.12, .12, .18, trim, 10), s * (W / 2 + .08), .56, zz); hub.rotation.z = Math.PI / 2; g.add(hub); for (let k = 0; k < 4; k++) { const sp = at(box(.05, 1.0, .05, trim), s * (W / 2 + .1), .56, zz); sp.rotation.x = k * Math.PI / 4; g.add(sp); } }
  g.add(at(box(.06, 1.75, .9, M(o.door || 0x311b92, { r: .5 })), W / 2 + .02, Y0 + .9, o.doorZ ?? 1.2)); g.add(at(c.sph(.05, trim, 8), W / 2 + .07, Y0 + .9, (o.doorZ ?? 1.2) - .32));
  for (let k = 0; k < 3; k++) g.add(at(box(.3, .12, .9, M(0x6d4c41, { r: .8 })), W / 2 + .55 - k * .18, .18 + k * .22, (o.doorZ ?? 1.2)));
  const wm = M(0x3a2a10, { r: .3, e: 0xffc46b, ei: o.lit ? .9 : .15 }); g.userData.winM = wm; for (const zz of o.wins || [-1.0]) { g.add(at(box(.06, .62, .8, wm), W / 2 + .02, Y0 + 1.25, zz)); g.add(at(box(.08, .08, .92, trim), W / 2 + .03, Y0 + 1.6, zz)); g.add(at(box(.08, .08, .92, trim), W / 2 + .03, Y0 + .9, zz)); }
  for (let k = 0; k < (o.stars ?? 5); k++) { const s = starMesh(c, .16 + (k % 2) * .06, trim, 0); s.position.set(W / 2 + .03, Y0 + .4 + ((k * 37) % 13) / 13 * (H - .6), -L / 2 + .4 + k * (L - .8) / Math.max(1, (o.stars ?? 5) - 1)); s.rotation.y = Math.PI / 2; g.add(s); }
  return g; }
/* 쇠사슬 탈출 상자 (뚜껑은 뒤쪽 모서리에 경첩) */
function escapeTrunk(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const W = 1.5, H = .9, D = .95, Y0 = .32; const bm = M(0x1a237e, { r: .55 }), gm = M(0xffc107, { r: .35, m: .45 }), ch = M(0x9e9e9e, { r: .35, m: .6 });
  g.add(at(box(W + .3, .12, D + .3, M(0x4e342e, { r: .8 })), 0, .16, 0)); for (const s of [-1, 1]) for (const t of [-1, 1]) { const wh = at(cyl(.12, .12, .08, M(0x212121), 12), s * (W / 2), .12, t * (D / 2)); wh.rotation.x = Math.PI / 2; g.add(wh); }
  g.add(at(box(W, H, D, bm), 0, Y0 + H / 2, 0)); for (const s of [-1, 1]) for (const t of [-1, 1]) g.add(at(box(.1, H + .04, .1, gm), s * (W / 2), Y0 + H / 2, t * (D / 2)));
  const lid = new THREE.Group(); lid.position.set(0, Y0 + H, -D / 2); g.add(lid); lid.add(at(box(W + .04, .14, D + .04, bm), 0, .07, D / 2)); lid.add(at(box(W + .08, .04, D + .08, gm), 0, .15, D / 2));
  for (let i = 0; i < 4; i++) { const s = starMesh(c, .09, gm, 0); s.position.set(-.5 + i * .33, Y0 + .45, D / 2 + .01); g.add(s); }
  const chainG = new THREE.Group(); g.add(chainG); for (const xx of [-.45, .45]) for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const r = new THREE.Mesh(new THREE.TorusGeometry(.055, .014, 5, 10), ch); const y = Y0 + H / 2 + Math.sin(a) * (H / 2 + .1), z = Math.cos(a) * (D / 2 + .08); r.position.set(xx, Math.max(Y0 - .02, y), z); r.rotation.set(a, i % 2 ? Math.PI / 2 : 0, 0); chainG.add(r); }
  const lock = new THREE.Group(); lock.position.set(.45, Y0 + .3, D / 2 + .14); chainG.add(lock); lock.add(at(box(.18, .2, .08, gm), 0, 0, 0)); const sh = new THREE.Mesh(new THREE.TorusGeometry(.065, .018, 6, 12, Math.PI), ch); sh.position.y = .1; lock.add(sh);
  return { g, lid, chainG }; }
/* 발전기: 노란 상자 + 색 단추 넷 + 불빛 */
function generatorModel(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const y = M(0xfbc02d, { r: .5 }), dk = M(0x263238, { r: .6 });
  g.add(at(box(2.0, 1.25, 1.1, y), 0, .75, 0)); g.add(at(box(2.1, .1, 1.2, dk), 0, .1, 0)); for (const s of [-1, 1]) { const wh = at(cyl(.18, .18, .1, M(0x212121), 12), s * .75, .18, .6); wh.rotation.x = Math.PI / 2; g.add(wh); }
  for (let i = 0; i < 7; i++) g.add(at(box(.9, .04, .02, dk), -.45, .5 + i * .1, .56)); g.add(at(cyl(.07, .07, .7, M(0x616161, { m: .5, r: .4 }), 8), .75, 1.65, -.3));
  const pan = new THREE.Group(); pan.position.set(.55, .95, .56); g.add(pan); pan.add(at(box(.75, .55, .04, dk), 0, 0, 0)); const cols = [0xe53935, 0xfdd835, 0x1e88e5, 0x43a047]; const btns = cols.map((col, i) => { const b = at(cyl(.06, .06, .05, M(col, { r: .4, e: col, ei: .25 }), 12), -.25 + i * .165, -.1, .04); b.rotation.x = Math.PI / 2; pan.add(b); return b; });
  const lamp = c.sph(.06, M(0x550000, { e: 0xff1744, ei: 1.2 }), 10); lamp.position.set(0, .14, .05); pan.add(lamp); g.userData = { lamp, btns };
  return g; }
/* 광대 자동차 */
function clownCar(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const b = M(0xfdd835, { r: .45 }); g.add(at(box(1.3, .55, 2.0, b), 0, .62, 0)); const top = new THREE.Mesh(new THREE.SphereGeometry(.7, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), b); top.scale.set(.9, .75, 1.1); top.position.set(0, .88, -.1); g.add(top);
  for (const s of [-1, 1]) for (const t of [-1, 1]) { const wh = at(cyl(.36, .36, .22, M(0xe53935, { r: .5 }), 18), s * .7, .36, t * .68); wh.rotation.z = Math.PI / 2; g.add(wh); g.add(at(sph(.1, M(0xffffff), 8), s * .82, .36, t * .68)); }
  for (const s of [-1, 1]) g.add(at(sph(.11, M(0xffffff, { e: 0xfff59d, ei: .5 }), 10), s * .42, .7, 1.0)); g.add(at(sph(.13, M(0xe53935), 10), 0, .62, 1.05)); const ant = rod(c, [.4, 1.25, -.6], [.4, 2.0, -.6], .012, M(0x424242), 4); g.add(ant); const fl = at(sph(.12, M(0xff4081), 8), .4, 2.05, -.6); g.add(fl);
  const win = M(0x90caf9, { r: .2, m: .1, e: 0x203040, ei: .4 }); g.add(at(box(.9, .3, .04, win), 0, 1.02, .5)); return g; }
/* 트램펄린 */
function trampoline(c) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const fr = new THREE.Mesh(new THREE.TorusGeometry(1.6, .07, 8, 36), M(0x1565c0, { r: .5 })); fr.rotation.x = Math.PI / 2; fr.position.y = .75; g.add(fr); const mat = new THREE.Mesh(new THREE.CircleGeometry(1.45, 32), M(0x212121, { r: .9 })); mat.rotation.x = -Math.PI / 2; mat.position.y = .7; g.add(mat);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.add(at(cyl(.04, .04, .75, M(0x9e9e9e, { m: .5, r: .4 }), 6), Math.cos(a) * 1.55, .37, Math.sin(a) * 1.55)); } return g; }
/* 팝콘 수레 */
function popcornCart(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); g.add(at(box(1.2, .8, .8, M(0xc62828, { r: .5 })), 0, .75, 0)); for (const s of [-1, 1]) { const wh = at(cyl(.3, .3, .06, M(0xffc107, { r: .4 }), 16), s * .62, .32, 0); wh.rotation.z = Math.PI / 2; g.add(wh); }
  g.add(at(box(1.1, .7, .7, M(0xe3f2fd, { r: .05, t: true, op: .28 })), 0, 1.5, 0)); SEED = 913; const pm = M(0xfff3c4, { r: .9 }); for (let i = 0; i < 46; i++) g.add(at(sph(.05, pm, 6), (rr() - .5) * .95, 1.2 + rr() * rr() * .4, (rr() - .5) * .55));
  for (const s of [-1, 1]) g.add(at(cyl(.025, .025, .9, M(0xeeeeee), 6), s * .55, 2.3, 0)); const cn = new THREE.Mesh(new THREE.ConeGeometry(.95, .5, 8, 1, true), M(0xffffff, { r: .7, map: stripeTex(c, 4), side: THREE.DoubleSide })); cn.position.y = 3.0; g.add(cn); g.add(at(box(1.2, .22, .05, M(0xffeb3b, { r: .6 })), 0, 1.0, .42)); return g; }
/* 나무 울타리(길이 len, x 방향) */
function fence(c, len, h = 1.2, m) { const { THREE, box, at } = c; const g = new THREE.Group(); const fm = m || c.M(0x8d6e63, { r: .85 }); for (const y of [.35, h - .2]) g.add(at(box(len, .1, .06, fm), 0, y, 0)); const n = Math.round(len / .32); for (let i = 0; i <= n; i++) { const p = at(box(.12, h, .04, fm), -len / 2 + i * len / n, h / 2, .05); g.add(p); } return g; }
/* 의상 마차: 길이 z, 서쪽(−x) 옆판이 아래로 젖혀져 열려요 */
function costumeWagon(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const L = 4.4, W = 2.2, H = 2.3, Y0 = .72; const bm = M(0x2e7d32, { r: .6 }), gm = M(0xffc107, { r: .4, m: .25 });
  g.add(at(box(W, .1, L, bm), 0, Y0 + .05, 0)); g.add(at(box(.08, H, L, bm), W / 2, Y0 + H / 2, 0)); for (const s of [-1, 1]) g.add(at(box(W, H, .08, bm), 0, Y0 + H / 2, s * L / 2)); g.add(at(box(W + .3, .12, L + .3, M(0x1b5e20, { r: .6 })), 0, Y0 + H + .06, 0));
  for (const zz of [-1.4, 1.4]) for (const s of [-1, 1]) { const wh = at(cyl(.5, .5, .14, M(0x8d1c1c, { r: .6 }), 18), s * (W / 2 + .05), .52, zz); wh.rotation.z = Math.PI / 2; g.add(wh); }
  g.add(at(box(.05, .05, L - .3, M(0x9e9e9e, { m: .6, r: .3 })), -.1, Y0 + H - .25, 0)); const cm = [0xe91e63, 0x1e88e5, 0xffeb3b, 0x8e24aa, 0x00acc1, 0xff7043]; for (let i = 0; i < 6; i++) { const zz = -1.7 + i * .66; g.add(at(box(.08, .5, .05, M(0x9e9e9e)), -.1, Y0 + H - .45, zz)); g.add(at(box(.35, .85, .55, M(cm[i], { r: .8 })), -.1, Y0 + H - 1.05, zz)); if (i % 2 === 0) { const tu = new THREE.Mesh(new THREE.ConeGeometry(.45, .35, 12, 1, true), M(0xf8bbd0, { r: .9, side: THREE.DoubleSide })); tu.position.set(-.1, Y0 + H - 1.55, zz); g.add(tu); } }
  const sh = new THREE.Group(); sh.position.set(-.55, Y0 + .55, 0); g.add(sh); sh.add(at(box(.5, .06, L - .4, M(0x6d4c41, { r: .8 })), 0, 0, 0)); const hm = M(0xffd54f, { r: .25, m: .55, e: 0x553300, ei: .3 }); const helm = []; for (let i = 0; i < 3; i++) { const hh = new THREE.Mesh(new THREE.SphereGeometry(.17, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), hm); hh.position.set(0, .04, -.9 + i * .9); sh.add(hh); helm.push(hh); const st = starMesh(c, .06, M(0xe53935), 0); st.position.set(.18, .12, -.9 + i * .9); st.rotation.y = Math.PI / 2; sh.add(st); }
  const panel = new THREE.Group(); panel.position.set(-W / 2 - .04, Y0 + .1, 0); g.add(panel); panel.add(at(box(.07, H - .1, L - .1, bm), 0, (H - .1) / 2, 0)); for (let k = 0; k < 5; k++) { const st = starMesh(c, .2 + (k % 2) * .08, gm, 0); st.position.set(-.04, .45 + (k * 0.37 % 1.4), -1.6 + k * .8); st.rotation.y = -Math.PI / 2; panel.add(st); }
  panel.add(at(box(.08, .08, L - .1, gm), 0, H - .15, 0)); panel.add(at(box(.08, .08, L - .1, gm), 0, .04, 0));
  return { g, panel, helm }; }
/* 키다리 아저씨 옷 걸이(장대다리 바지 + 긴 외투 + 높은 모자) */
function stiltCostume(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const sway = new THREE.Group(); g.add(sway); const pm = M(0x5d4037, { r: .8 });
  for (let k = 0; k < 3; k++) { const ft = at(box(.9, .06, .1, pm), 0, .04, 0); ft.rotation.y = k * Math.PI / 3; g.add(ft); } sway.add(at(cyl(.04, .05, 3.5, pm, 8), 0, 1.75, 0)); sway.add(at(box(.9, .05, .05, M(0x9e9e9e, { m: .5 })), 0, 3.1, 0));
  const st = c.ctex(64, 256, (q, w, h) => { for (let i = 0; i < 16; i++) { q.fillStyle = i % 2 ? '#212121' : '#6a1b9a'; q.fillRect(0, i * 16, w, 16); } }, [1, 3]); const tm = M(0xffffff, { r: .85, map: st });
  for (const s of [-1, 1]) { sway.add(at(box(.18, 2.15, .18, tm), s * .16, 1.2, 0)); sway.add(at(box(.3, .14, .45, M(0xc62828, { r: .6 })), s * .16, .1, .08)); }
  sway.add(at(box(.78, 1.05, .34, M(0x311b92, { r: .8 })), 0, 2.6, 0)); for (let i = 0; i < 3; i++) sway.add(at(sph(.04, M(0xffc107), 6), 0, 2.85 - i * .25, .18)); for (const s of [-1, 1]) { const sl = at(box(.16, .95, .16, M(0x311b92, { r: .8 })), s * .48, 2.55, 0); sl.rotation.z = s * .12; sway.add(sl); }
  sway.add(at(sph(.2, M(0xf5f5f5, { r: .6 }), 14), 0, 3.35, 0)); sway.add(at(cyl(.16, .16, .45, M(0x111111, { r: .5 }), 14), 0, 3.75, 0)); sway.add(at(cyl(.28, .28, .03, M(0x111111, { r: .5 }), 16), 0, 3.53, 0)); sway.add(at(cyl(.165, .165, .07, M(0xc62828), 14), 0, 3.6, 0));
  return { g, sway }; }
/* 그림자 거인: 천막 바깥 벽(+지붕 아랫부분)에 붙는 띠. cx,cz = 천막 가운데, ang = 천막 가운데에서 본 방향(+z 기준, 라디안), W = 너비 */
function giantShadow(c, cx, cz, ang, W) { const { THREE } = c; const T = TENT; const tex = c.ctex(256, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,1)'; g.shadowColor = 'rgba(0,0,0,1)'; g.shadowBlur = 10;
    for (const s of [-1, 1]) g.fillRect(w / 2 + s * 22 - 12, h * .42, 24, h * .58); g.beginPath(); g.moveTo(w / 2 - 62, h * .44); g.lineTo(w / 2 + 62, h * .44); g.lineTo(w / 2 + 52, h * .2); g.lineTo(w / 2 - 52, h * .2); g.closePath(); g.fill();
    for (const s of [-1, 1]) { g.save(); g.translate(w / 2 + s * 60, h * .22); g.rotate(s * .25); g.fillRect(-11, 0, 22, h * .2); g.restore(); }
    g.beginPath(); g.arc(w / 2, h * .16, 30, 0, 7); g.fill(); g.fillRect(w / 2 - 26, h * .015, 52, h * .1); g.fillRect(w / 2 - 46, h * .1, 92, 10); });
  const R1 = T.R + .12, RB = T.R + .3, YB = T.WALL - .2; const rAt = y => y <= YB ? R1 : RB - (y - YB) * (RB - T.VENT) / (T.TOP - YB) + .06; const ys = [0, 1.6, 3.2, YB, YB + 1.2, YB + 2.4, YB + 3.6], H = ys[ys.length - 1];
  const pos = [], uv = [], idx = []; ys.forEach((y, j) => { for (const k of [0, 1]) { const a = ang + (k - .5) * W / R1; const r = rAt(y); pos.push(cx + Math.sin(a) * r, y, cz + Math.cos(a) * r); uv.push(k, y / H); } }); for (let j = 0; j < ys.length - 1; j++) { const a = j * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: .72, depthWrite: false, side: THREE.DoubleSide, color: 0xffffff })); m.renderOrder = 2; return m; }
/* 모자·사람들 */
function topHat(c, s = 1, col = 0x111111, band = 0xc62828) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(at(cyl(.15 * s, .15 * s, .26 * s, M(col, { r: .45 }), 16), 0, .13 * s, 0)); g.add(at(cyl(.25 * s, .25 * s, .02 * s, M(col, { r: .45 }), 18), 0, .01 * s, 0)); g.add(at(cyl(.152 * s, .152 * s, .05 * s, M(band, { r: .5 }), 16), 0, .05 * s, 0)); return g; }
function magician(c) { const { THREE, M, at } = c; const p = person(c, { top: 0x1c1b33, bot: 0x1c1b33, hair: 0x3e2723, beard: 0x3e2723, buttons: true, collar: 0xffffff, shoe: 0x111111 }); const h = topHat(c, 1.15); h.position.set(0, .14, -.01); p.head.add(h);
  const cape = new THREE.Mesh(new THREE.CylinderGeometry(.24, .5, 1.25, 16, 1, true, Math.PI * .55, Math.PI * .9), M(0x8e1b1b, { r: .7, side: THREE.DoubleSide })); cape.position.set(0, 1.12, -.04); p.inner.add(cape); const wand = rod(c, [0, -.5, 0], [0, -.5, .42], .015, M(0x111111), 5); p.arms[1].add(wand); p.arms[1].add(at(c.sph(.025, M(0xffffff), 6), 0, -.5, .43)); return p; }
function clownPerson(c, top = 0x43a047, bot = 0xfdd835) { const { THREE, M, sph, at } = c; const p = person(c, { top, bot, hair: 0xff7043, shoe: 0xe53935 }); p.head.add(at(sph(.045, M(0xe53935, { r: .4 }), 10), 0, -.02, .17)); for (const s of [-1, 1]) p.head.add(at(sph(.1, M(0xff7043, { r: .9 }), 10), s * .17, .06, -.02)); const ruff = new THREE.Mesh(new THREE.TorusGeometry(.17, .05, 6, 14), M(0xffffff, { r: .8 })); ruff.rotation.x = Math.PI / 2; ruff.position.y = 1.46; p.inner.add(ruff); return p; }
function ringmaster(c) { const p = person(c, { top: 0xc62828, bot: 0xf5f5f5, buttons: true, hair: 0x1c1815, beard: 0x1c1815, shoe: 0x111111 }); const h = topHat(c, 1.1, 0x111111, 0xffc107); h.position.set(0, .14, -.01); p.head.add(h); return p; }
/* 사람 대포 트럭: 앞 = +z. 포신은 (0, PIV_Y, PIV_Z)에서 elev 각도로 +z 쪽 위를 봐요 */
const CANNON = { PIV_Y: 1.95, PIV_Z: -1.3, L: 5.4, R: .52 };
function cannonTruck(c, elev) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const red = M(0xc62828, { r: .45 }), gold = M(0xffc107, { r: .35, m: .4 }), dk = M(0x212121, { r: .7 });
  g.add(at(box(2.4, .5, 4.6, dk), 0, .75, 0)); const sk = c.ctex(512, 128, (q, w, h) => { q.fillStyle = '#b71c1c'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffd54f'; q.fillRect(0, 8, w, 8); q.fillRect(0, h - 16, w, 8); TXT(q, '★ 별똥별 사람 대포 ★', w / 2, h / 2 + 2, 40, '#ffeb3b'); });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.0), M(0xffffff, { r: .6, map: sk })); p.position.set(s * 1.21, 1.0, 0); p.rotation.y = s * Math.PI / 2; g.add(p); }
  g.add(at(box(2.42, .1, 4.62, gold), 0, 1.5, 0)); for (const zz of [-1.6, 0, 1.6]) for (const s of [-1, 1]) { const wh = at(cyl(.42, .42, .3, dk, 16), s * 1.12, .42, zz); wh.rotation.z = Math.PI / 2; g.add(wh); const hb = at(cyl(.16, .16, .32, gold, 10), s * 1.14, .42, zz); hb.rotation.z = Math.PI / 2; g.add(hb); }
  g.add(at(box(1.6, .5, 1.4, red), 0, 1.8, CANNON.PIV_Z)); for (const s of [-1, 1]) g.add(at(box(.12, .9, .9, gold), s * .7, 2.0, CANNON.PIV_Z));
  const piv = new THREE.Group(); piv.position.set(0, CANNON.PIV_Y, CANNON.PIV_Z); piv.rotation.x = Math.PI / 2 - elev; g.add(piv); const L = CANNON.L, R = CANNON.R;
  const bt = c.ctex(256, 256, (q, w, h) => { q.fillStyle = '#d32f2f'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffd54f'; for (let i = 0; i < 6; i++) { const x = (i % 3) * 85 + 42, y = Math.floor(i / 3) * 128 + 64; q.save(); q.translate(x, y); q.beginPath(); for (let k = 0; k <= 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 9 : 22; q.lineTo(Math.cos(a) * r, Math.sin(a) * r); } q.fill(); q.restore(); } }, [2, 2]);
  piv.add(at(new THREE.Mesh(new THREE.CylinderGeometry(R + .08, R - .02, L, 24, 1, true), M(0xffffff, { r: .4, map: bt })), 0, L / 2 - .6, 0)); const inner = new THREE.Mesh(new THREE.CylinderGeometry(R, R - .06, L, 24, 1, true), M(0x2a1b12, { r: .9, side: THREE.BackSide })); inner.position.y = L / 2 - .6; piv.add(inner);
  for (const yy of [.3, 1.6, 2.9, 4.2]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(R + .08, .05, 6, 24), gold); ring.rotation.x = Math.PI / 2; ring.position.y = yy; piv.add(ring); } const mouth = new THREE.Mesh(new THREE.TorusGeometry(R + .1, .1, 8, 28), gold); mouth.rotation.x = Math.PI / 2; mouth.position.y = L - .6; piv.add(mouth);
  piv.add(at(sph(R - .02, red, 16), 0, -.6, 0)); { const ax = at(cyl(.12, .12, 1.5, gold, 10), 0, 0, 0); ax.rotation.z = Math.PI / 2; piv.add(ax); }
  const ld = new THREE.Group(); ld.position.set(1.35, 0, -2.0); g.add(ld); for (const s of [-1, 1]) ld.add(at(box(.06, 2.0, .06, M(0x9e9e9e, { m: .5, r: .4 })), 0, 1.0, s * .22)); for (let k = 0; k < 6; k++) ld.add(at(box(.05, .05, .44, M(0x9e9e9e, { m: .5, r: .4 })), 0, .25 + k * .32, 0));
  return { g, piv }; }
/* 관람석 한 칸: 북쪽에서 시계 방향 각도(라디안) aN0→aN1, 안쪽 반지름 r */
function riserSeg(c, r, y0, h, aN0, aN1, m) { const geo = new c.THREE.CylinderGeometry(r, r, h, 40, 1, true, Math.PI - aN1, aN1 - aN0); const me = new c.THREE.Mesh(geo, m); me.position.y = y0 + h / 2; return me; }
function treadSeg(c, r0, r1, y, aN0, aN1, m) { const geo = new c.THREE.RingGeometry(r0, r1, 40, 1, Math.PI / 2 - aN1, aN1 - aN0); const me = new c.THREE.Mesh(geo, m); me.rotation.x = -Math.PI / 2; me.position.y = y; return me; }
/* 그물(투명 격자) */
function netMesh(c, w, d) { const { THREE } = c; const t = c.ctex(256, 256, (g, W, H) => { g.clearRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,1)'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, H); g.stroke(); g.beginPath(); g.moveTo(0, i * 32); g.lineTo(W, i * 32); g.stroke(); } }, [w / 2, d / 2]); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .4, side: THREE.DoubleSide, color: 0xa1887f })); m.rotation.x = -Math.PI / 2; return m; }
function ladderModel(c, h, w = .5, m) { const { THREE, box, at } = c; const g = new THREE.Group(); const lm = m || c.M(0xb0bec5, { m: .5, r: .35 }); for (const s of [-1, 1]) g.add(at(box(.05, h, .05, lm), s * w / 2, h / 2, 0)); for (let y = .3; y < h; y += .32) g.add(at(box(w, .04, .04, lm), 0, y, 0)); return g; }
/* 저글링 공·핀, 외발자전거, 큰 공 */
function pinModel(c, col) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const m = M(col, { r: .4 }); g.add(at(cyl(.025, .05, .22, M(0xffffff, { r: .4 }), 8), 0, .11, 0)); g.add(at(sph(.065, m, 10), 0, .3, 0)); g.add(at(cyl(.06, .03, .12, m, 8), 0, .4, 0)); g.add(at(sph(.03, m, 8), 0, .47, 0)); return g; }
function unicycle(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const w = new THREE.Mesh(new THREE.TorusGeometry(.32, .04, 8, 24), M(0x212121, { r: .7 })); w.rotation.y = Math.PI / 2; w.position.y = .36; g.add(w); for (let k = 0; k < 6; k++) { const s = at(box(.02, .62, .02, M(0xbdbdbd, { m: .6 })), 0, .36, 0); s.rotation.x = k * Math.PI / 6; g.add(s); } g.add(rod(c, [0, .36, 0], [0, 1.2, -.05], .02, M(0xe53935), 6)); g.add(at(box(.14, .06, .3, M(0x212121)), 0, 1.22, -.05)); return g; }
function bigBall(c, r, a = '#e53935', b = '#ffffff') { const { THREE, M } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), M(0xffffff, { r: .45, map: stripeTex(c, 3, a, b) })); return m; }
/* 사라지는 상자(문이 열려 있어요) */
function vanishBox(c) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const pm = M(0x4a148c, { r: .5 }), gm = M(0xffc107, { r: .35, m: .4 }); g.add(at(box(1.1, .12, 1.1, gm), 0, .06, 0)); g.add(at(box(1.0, 2.1, .06, pm), 0, 1.17, -.5)); for (const s of [-1, 1]) g.add(at(box(.06, 2.1, 1.0, pm), s * .5, 1.17, 0)); g.add(at(box(1.08, .1, 1.08, gm), 0, 2.27, 0));
  const door = new THREE.Group(); door.position.set(.5, 0, .5); g.add(door); door.rotation.y = -1.9; door.add(at(box(1.0, 2.1, .05, pm), -.5, 1.17, 0)); for (let k = 0; k < 4; k++) { const s = starMesh(c, .1 + (k % 2) * .05, gm, 0); s.position.set(-.25 - (k % 2) * .45, .6 + k * .4, .03); door.add(s); }
  const q = label(c, .5, .5, '?', '#4a148c', '#ffd54f', 60); q.position.set(0, 1.6, -.46); g.add(q); return g; }
/* 에어 매트(가운데 윗면 top을 눌러 찌그러뜨릴 수 있어요) */
function airMat(c, W = 8, D = 6, H = 1.1) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const bm = M(0x1e88e5, { r: .5 }), ym = M(0xfdd835, { r: .5 }); const top = new THREE.Group(); g.add(top); top.add(at(box(W - .6, H, D - .6, bm), 0, H / 2, 0));
  for (const s of [-1, 1]) { const b1 = at(cyl(.4, .4, W, ym, 14), 0, H - .3, s * (D / 2 - .3)); b1.rotation.z = Math.PI / 2; top.add(b1); const b2 = at(cyl(.4, .4, D, ym, 14), s * (W / 2 - .3), H - .3, 0); b2.rotation.x = Math.PI / 2; top.add(b2); }
  const lb = label(c, 3.6, .9, '착지 매트', '#1565c0', '#ffffff', 46); lb.rotation.set(-Math.PI / 2, 0, Math.PI); lb.position.set(0, H + .01, 0); top.add(lb); return { g, top }; }
/* 매표소·가로등·솜사탕 트럭 */
function ticketBooth(c) { const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(at(box(2.4, 2.4, 1.8, M(0xfff3e0, { r: .7 })), 0, 1.2, 0)); g.add(at(box(1.4, .8, .05, M(0x263238, { e: 0xffe0a0, ei: .8 })), 0, 1.45, .92)); const aw = new THREE.Mesh(new THREE.BoxGeometry(2.8, .1, 1.0), M(0xffffff, { r: .7, map: stripeTex(c, 6) })); aw.position.set(0, 2.15, 1.2); aw.rotation.x = .3; g.add(aw);
  const s = label(c, 2.2, .5, '매표소', '#c62828', '#ffffff', 40); s.position.set(0, 2.75, .92); g.add(s); g.add(at(box(2.6, .2, 2.0, M(0xc62828, { r: .6 })), 0, 2.5, 0)); return g; }
function lampPost(c, h = 3.6) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); g.add(at(cyl(.06, .09, h, M(0x263238, { r: .6, m: .3 }), 8), 0, h / 2, 0)); g.add(at(sph(.22, M(0xffffff, { e: 0xffe3a3, ei: 2.2 }), 12), 0, h + .15, 0)); return g; }
function candyTruck(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); g.add(at(box(2.2, 2.0, 4.2, M(0xf8bbd0, { r: .6 })), 0, 1.5, 0)); g.add(at(box(.05, .9, 2.4, M(0x37474f, { e: 0xfff0c8, ei: .9 })), -1.12, 1.8, .2)); for (const zz of [-1.4, 1.4]) for (const s of [-1, 1]) { const wh = at(cyl(.4, .4, .25, M(0x212121), 14), s * 1.05, .4, zz); wh.rotation.z = Math.PI / 2; g.add(wh); }
  const s = label(c, 2.6, .6, '솜사탕 · 팝콘', '#ffffff', '#ad1457', 34); s.position.set(-1.13, 2.75, .2); s.rotation.y = -Math.PI / 2; g.add(s); return g; }
/* 마을 불빛 띠(멀리 둘레) */
function townRing(c, r, h, seed) { const { THREE } = c; SEED = seed; const tex = c.ctex(2048, 256, (g, w, hh) => { g.clearRect(0, 0, w, hh); let x = 0; while (x < w) { const bw = 20 + rr() * 50, bh = 30 + rr() * 130; g.fillStyle = `rgb(${18 + rr() * 14},${20 + rr() * 14},${38 + rr() * 20})`; g.fillRect(x, hh - bh, bw, bh); for (let yy = hh - bh + 8; yy < hh - 6; yy += 12) for (let xx = x + 4; xx < x + bw - 5; xx += 9) if (rr() < .42) { g.fillStyle = rr() < .8 ? 'rgba(255,214,140,.95)' : 'rgba(170,220,255,.9)'; g.fillRect(xx, yy, 4, 5); } x += bw + rr() * 6; } });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 64, 1, true), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -1; return m; }
function moonSprite(c, s = 7) { const { THREE } = c; const t = c.ctex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(128, 128, 30, 128, 128, 128); gr.addColorStop(0, 'rgba(255,250,220,.55)'); gr.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(128, 128, 44, 0, 7); g.fill(); g.fillStyle = 'rgba(200,195,170,.5)'; for (const [x, y, r] of [[112, 116, 9], [140, 140, 7], [134, 108, 5], [118, 146, 5]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); sp.scale.setScalar(s); sp.renderOrder = -1; return sp; }
/* 꽃가루(색종이) 한 무리 */
function confetti(c, n = 160) { const { THREE } = c; const cols = [0xff5252, 0xffeb3b, 0x40c4ff, 0x69f0ae, 0xe040fb, 0xffffff]; const g = new THREE.Group(); const geo = new THREE.PlaneGeometry(.12, .08); const ms = cols.map(col => new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide })); const P = []; SEED = 4401; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geo, ms[i % ms.length]); g.add(m); P.push({ m, v: new THREE.Vector3((rr() - .5) * 6, 4 + rr() * 6, (rr() - .5) * 6), s: rr() * 6 }); } g.visible = false; return { g, P }; }
/* ===================== A28 단서 그림·글 ===================== */
const JUA28 = `font-family="Jua, 'Nanum Gothic', sans-serif"`;
const CARD = (inner, bg = '#fff8e1', bd = '#ffb74d') => `<div style="background:${bg};border:2px solid ${bd};border-radius:12px;padding:10px 14px;color:#3e2723;line-height:1.7">${inner}</div>`;
/* 삼각 깃발 줄: 빨강·빨강·노랑 되풀이, 8·9번째는 떨어짐 */
const FLAG_ROW = ['#e53935', '#e53935', '#fdd835', '#e53935', '#e53935', '#fdd835', '#e53935', null, null];
function flagsSVG() { let s = `<path d="M10 30 Q 210 58 410 30" fill="none" stroke="#9e9e9e" stroke-width="2"/>`; FLAG_ROW.forEach((col, i) => { const x0 = 18 + i * 43, t = (i + .5) / 9, y = 30 + 28 * 4 * t * (1 - t) * .9; if (col) s += `<polygon points="${x0},${y - 2} ${x0 + 36},${y - 2} ${x0 + 18},${y + 46}" fill="${col}" stroke="#5d4037" stroke-width="1.5"/>`; else s += `<polygon points="${x0},${y - 2} ${x0 + 36},${y - 2} ${x0 + 18},${y + 46}" fill="none" stroke="#90a4ae" stroke-width="2" stroke-dasharray="5 4"/><text x="${x0 + 18}" y="${y + 24}" text-anchor="middle" ${JUA28} font-size="20" fill="#78909c">?</text>`; s += `<text x="${x0 + 18}" y="${y + 66}" text-anchor="middle" ${JUA28} font-size="12" fill="#8d6e63">${i + 1}</text>`; });
  return SV('0 0 420 130', 420, s, '#1c2340'); }
function genIntroHTML() { return CARD(`⚡ <b>천막 발전기 켜는 법</b><br>“마당 위 <b>삼각 깃발 줄</b>은 정해진 차례대로 되풀이돼요. 바람에 떨어진 <b>두 깃발</b>의 색을 차례대로 누르면 발전기가 켜져요.”<br><small>— 무대 감독 아저씨</small>`, '#fffde7', '#fbc02d'); }
function trunkDarkHTML() { return `<p>쇠사슬로 꽁꽁 묶인 커다란 상자예요. 안에서 <b>쿵! 쿵! 쿵!</b> 소리가 나고, 상자가 덜컹덜컹 흔들려요.</p><p class="small">너무 깜깜해서 무서워요… 불이 켜지면 다시 와 봐요.</p>`; }
function trunkVoiceHTML() { return `<p>불빛 아래에서 보니 상자에 종이가 붙어 있어요. <b>“탈출 마술 연습 중 — 뿅뿅”</b></p><p>그때 상자 안에서 목소리가 들려요. <b>“거기 누구 있니? 나야, 마술사 뿅뿅 아저씨!</b> 다음 순서인 탈출 마술을 준비하려고 상자에 들어갔는데, 비밀 문이 꽉 끼어 버렸어. 그래서 너를 데리러 못 갔단다. 미안해!”</p><p>“바깥 자물쇠 <b>열쇠</b>는 광대 <b>통통이</b>가 맡아 뒀어. 천막 안 <b>저글링 공 상자</b> 속에 있을 거야!”</p>`; }
function wagonRiddleHTML() { return CARD(`🎭 <b>의상 마차 자물쇠 — 모양 수수께끼</b><br>① 뾰족한 곳도 곧은 선도 없어요. 데굴데굴 잘 굴러가요.<br>② 뾰족한 곳이 <b>4군데</b>, 곧은 선이 <b>4개</b>예요.<br>③ 뾰족한 곳이 <b>3군데</b>, 곧은 선이 <b>3개</b>예요.<br><small>①②③의 모양을 차례대로 맞춰요.</small>`, '#e8f5e9', '#81c784'); }
function giantHTML() { return `<p>불이 켜지고 보니… 키가 3층만 한 그림자 거인의 정체는 <b>키다리 아저씨 옷</b>이었어요!</p><p>장대다리 바지와 긴 외투, 높은 모자를 건 옷걸이가 바람에 흔들흔들. 의상 마차에 걸린 <b>등불</b>이 비추어서 천막 벽에 커다란 그림자가 생긴 거예요.</p><p class="small">불빛에 가까운 물체일수록 그림자가 크게 생겨요.</p>`; }
function programHTML() { return CARD(`🎪 <b>오늘의 순서 — 별똥별 서커스</b><br>1. 링마스터 인사<br>2. 외발자전거 행진<br>3. 광대 <b>통통이</b>의 저글링<br>4. 줄타기<br>5. 마술사 <b>뿅뿅</b>의 사라지는 상자 <small>(관객 한 명과 함께!)</small><br>6. 공중그네<br>7. 마술사 <b>뿅뿅</b>의 탈출 상자<br>8. 🎆 사람 대포 — “다시 나타나기!”`, '#fff3e0', '#ff8a65'); }
function jugglePosterSVG() { let s = `<rect width="420" height="230" fill="#fff8e1"/><text x="210" y="24" text-anchor="middle" ${JUA28} font-size="17" fill="#c62828">🤹 통통이의 저글링 쇼</text>`;
  const bc = ['#e53935', '#fdd835', '#1e88e5', '#43a047', '#8e24aa', '#fb8c00', '#00acc1', '#ec407a']; for (let i = 0; i < 8; i++) { const a = Math.PI * (1.08 + i * .84 / 7); s += `<circle cx="${130 + Math.cos(a) * 95}" cy="${150 + Math.sin(a) * 105}" r="11" fill="${bc[i]}" stroke="#5d4037" stroke-width="1.2"/>`; }
  s += `<circle cx="130" cy="128" r="16" fill="#ffe0b2" stroke="#5d4037"/><circle cx="130" cy="131" r="4" fill="#e53935"/><path d="M114 120 q-8 -12 -2 -16 M146 120 q8 -12 2 -16" stroke="#ff7043" stroke-width="6" fill="none"/><rect x="117" y="144" width="26" height="40" rx="6" fill="#43a047"/><path d="M117 150 l-24 -18 M143 150 l24 -18" stroke="#43a047" stroke-width="7"/><rect x="119" y="184" width="9" height="26" fill="#fdd835"/><rect x="132" y="184" width="9" height="26" fill="#fdd835"/>`;
  s += `<path d="M262 170 h70 l-8 40 h-54 z" fill="#a1887f" stroke="#5d4037"/>`; [[278, 165], [297, 163], [316, 165], [287, 152], [306, 152]].forEach(([x, y], i) => s += `<circle cx="${x}" cy="${y}" r="10" fill="${bc[(i + 2) % 8]}" stroke="#5d4037" stroke-width="1.2"/>`); s += `<text x="297" y="226" text-anchor="middle" ${JUA28} font-size="12" fill="#5d4037">바구니</text>`;
  for (let i = 0; i < 6; i++) { const x = 352 + (i % 3) * 20, y = 92 + Math.floor(i / 3) * 52; s += `<rect x="${x - 3}" y="${y}" width="6" height="16" fill="#eeeeee" stroke="#9e9e9e"/><ellipse cx="${x}" cy="${y + 26}" rx="7" ry="11" fill="#ff7043" stroke="#9e9e9e"/><circle cx="${x}" cy="${y + 42}" r="4" fill="#ff7043"/>`; } s += `<text x="372" y="210" text-anchor="middle" ${JUA28} font-size="12" fill="#5d4037">핀 걸이</text>`;
  return SV('0 0 420 230', 420, s) + `<p class="small">상자에 쓰인 말: “하늘에 던진 공과 바구니 속 공, <b>공을 모두</b> 세면 그 수가 비밀번호!”</p>`; }
/* 에어 매트 카드 */
const MATS = [['m1', '㉮', 7, 2], ['m2', '㉯', 3, 3], ['m3', '㉰', 5, 4], ['m4', '㉱', 4, 3]];
function matCard(i) { const [, n, w, h] = MATS[i]; const u = 12, x0 = (104 - w * u) / 2, y0 = 14 + (64 - h * u) / 2; let s = `<rect width="104" height="96" rx="8" fill="#e3f2fd"/>`; for (let a = 0; a < w; a++) for (let b = 0; b < h; b++) s += `<rect x="${x0 + a * u}" y="${y0 + b * u}" width="${u}" height="${u}" fill="${(a + b) % 2 ? '#1e88e5' : '#42a5f5'}" stroke="#0d47a1" stroke-width=".8"/>`; s += `<text x="52" y="90" text-anchor="middle" ${JUA28} font-size="14" fill="#0d47a1">${n} 매트</text>`; return `<svg viewBox="0 0 104 96" width="104">${s}</svg>`; }
function matIntroHTML() { return `<p>🎯 <b>대포 조종판</b>: “광장에 펼칠 <b>에어 매트</b>를 골라요. 날아가는 사람이 안전하게 떨어지려면 <b>가장 넓은</b> 매트가 필요해요!”</p><p class="small">매트는 크기가 같은 작은 네모 칸으로 그려져 있어요.</p>`; }
const SAFE_QS = [['대포 안에서는 어떻게 할까요?', ['손을 흔들며 인사해요', '두 팔을 몸에 꼭 붙이고 몸을 쭉 펴요', '벌떡 일어나 밖을 봐요'], 1], ['헬멧은 언제 벗을까요?', ['날아가는 동안 벗어요', '대포에 타기 전에 벗어요', '매트에 내려서 멈춘 뒤에 벗어요'], 2], ['집에 가서 서커스 묘기를 따라 해도 될까요?', ['안 돼요! 서커스 단원이 안전 장비를 갖추고 오래 연습해서 하는 거예요', '이불만 있으면 괜찮아요', '친구랑 같이 하면 괜찮아요'], 0]];
function freedHTML() { return `<p>열쇠를 돌리자 철컥! 쇠사슬이 촤르르 풀리고 뚜껑이 벌떡— <b>“짜잔!”</b> 상자 속에서 마술사 <b>뿅뿅 아저씨</b>가 튀어나왔어요.</p><p>“고마워, 꼬마 마술사! 쿵쿵 소리는 나였단다. 무서웠지? 이제 우리 마술을 끝내자. 광장에 있는 가족 앞에 <b>사람 대포</b>를 타고 ‘짠!’ 하고 다시 나타나는 거야.”</p><p>“대포에 타려면 ① 의상 마차의 <b>반짝이 헬멧</b>을 쓰고 ② 대포 조종판에서 광장에 펼칠 <b>에어 매트</b>를 골라야 해. 나는 먼저 대포 옆에 가 있을게!”</p>`; }
function vanishHTML() { return `<p>내가 들어갔던 <b>사라지는 상자</b>예요. 뒤쪽 벽을 살짝 밀면… 비밀 문! 여기로 살금살금 빠져나가 무대 뒤 마당으로 갔었지요.</p><p class="small">상자 바닥에 반짝이 가루가 떨어져 있어요.</p>`; }
/* ===================== 방 1: 무대 뒤 마차 마당 (천막 가운데 = (0, TZ)) ===================== */
const TZ = 24.5;
/* 마당 바닥 무늬 */
function lanternModel(c) { const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(at(box(.24, .32, .24, M(0xfff3c4, { e: 0xffb74d, ei: 1.6, t: true, op: .9 })), 0, 0, 0)); g.add(at(box(.3, .05, .3, M(0x3e2723)), 0, .19, 0)); g.add(at(box(.3, .05, .3, M(0x3e2723)), 0, -.19, 0)); return g; }
const room1 = {
  id: 'yard', name: '무대 뒤 마차 마당',
  bounds: { type: 'rect', hw: 15, hd: 9.5 },
  start: { x: -3.0, z: 7.4, yaw: -1.8 },
  backStart: { x: 0, z: 8.4, yaw: 0 },
  bg: 0x0b1024, exposure: 1.25, models: [], decoys: ['car', 'tramp', 'popcorn', 'gate'],
  sparkY: { gen: 1.9, flags: 3.2, trunk: 1.7, caravan: 2.4, wagon: 2.9, giant: 4.3, curtain: 3.6 },
  intro: '번쩍! 우르르 쾅! 서커스의 불이 모두 꺼졌어요. 어디선가 쿵! 쿵! 쿵!… 천막 벽에는 커다란 그림자 거인이 흔들흔들…',
  hints: [
    '천막 안이 깜깜해서 들어갈 수 없어요. 마당 북쪽 <b>삼각 깃발 줄</b>을 살펴보고, 옆의 <b>발전기</b> 단추를 눌러 불을 켜요. 동쪽 <b>의상 마차</b>의 모양 수수께끼도 풀어 봐요.',
    '깃발은 <b>빨강·빨강·노랑</b>이 되풀이돼요. 7번째가 빨강이니 그다음은? 모양 수수께끼: 뾰족한 곳이 없으면 동그라미, 4군데면 네모, 3군데면 세모예요. 불이 켜진 뒤 <b>쿵쿵 상자</b>에 다가가 목소리를 들어 봐요.',
    '발전기: <b>빨강 → 노랑</b>. 의상 마차: <b>● ■ ▲</b>. 쿵쿵 상자는 천막 안 저글링 상자에서 찾은 <b>열쇠</b>를 골라 눌러요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 2801;
    const r = { P, camR: c.camera, bulbs: [], lights: [] }; const S = new THREE.Group();
    r.hemi = new THREE.HemisphereLight(0x8aa0d8, 0x1c2418, .8); P.add(r.hemi); P.add(new THREE.AmbientLight(0x3a4660, .45)); const moonL = new THREE.DirectionalLight(0xb8c8ff, .45); moonL.position.set(30, 40, -10); P.add(moonL);
    /* 하늘·달·언덕·마을 */
    P.add(skySphere(c, starSkyTex(c, 2811), 60)); const moon = moonSprite(c, 8); moon.position.set(34, 26, -30); P.add(moon);
    const hills = mountainRing(c, 54, 12, ['#16213a', '#0d1526'], 7, 1, ['rgba(30,50,40,.4)', 'rgba(20,40,30,.4)', 'rgba(40,60,50,.3)', 'rgba(25,45,35,.3)']); hills.position.y = 3.6; P.add(hills); const town = townRing(c, 50, 7, 2821); town.position.y = 3.0; P.add(town);
    /* 땅 */
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(90, 80), M(0xffffff, { r: .95, map: grassTex(c, [30, 26]) })); gr.rotation.x = -Math.PI / 2; gr.position.z = 6; S.add(gr);
    const dirt = M(0xffffff, { r: .95, map: noiseTex(c, [6, 3], [132, 108, 78], 20, 1800, 3), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); for (const [x, z, w, d] of [[0, 0, 4.0, 22], [-4, 1.0, 16, 3.6], [6, -3.0, 14, 3.4]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), dirt); p.rotation.x = -Math.PI / 2; p.position.set(x, .01, z); S.add(p); }
    /* 천막(바깥) + 기둥 꼭대기 깃발 */
    const tent = tentShell(c, false); tent.g.position.set(0, 0, TZ); P.add(tent.g); r.tent = tent; for (const s of [-1, 1]) S.add(kingPole(c, s * TENT.PX, TZ, 16.6, s < 0 ? 0xffeb3b : 0x42a5f5)); { const cap = new THREE.Mesh(new THREE.ConeGeometry(1.7, 1.1, 24), M(0xc62828, { r: .8 })); cap.position.set(0, TENT.TOP + .5, TZ); S.add(cap); }
    /* 출연자 입구(천막 북쪽) */
    const ent = new THREE.Group(); ent.position.set(0, 0, TZ - TENT.R - .6); P.add(ent); const gm = M(0xffc107, { r: .35, m: .35 }); for (const s of [-1, 1]) ent.add(at(box(.2, 3.4, .2, gm), s * 1.5, 1.7, 0)); ent.add(at(box(3.4, .4, .24, M(0x7b1fa2, { r: .6 })), 0, 3.5, 0));
    r.entM = M(0x330000, { r: .5, e: 0xff5252, ei: .15 }); const sgn = label(c, 2.6, .34, '★ 출연자 입구 ★', '#4a148c', '#ffeb3b', 30); sgn.position.set(0, 3.5, -.13); sgn.rotation.y = Math.PI; ent.add(sgn);
    r.curtL = []; for (const s of [-1, 1]) { const cu = new THREE.Group(); cu.position.set(s * 1.4, 0, .1); ent.add(cu); cu.add(at(box(1.42, 3.25, .08, M(0x8e1b1b, { r: .9 })), -s * .71, 1.62, 0)); r.curtL.push(cu); }
    const eb = bulbString(c, [-1.6, 3.85, -.16], [1.6, 3.85, -.16], 9, .0, [0xffeb3b, 0xff7043]); ent.add(eb.g); r.bulbs.push(...eb.mats); r.entDark = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 3.2), new THREE.MeshBasicMaterial({ color: 0x000000 })); r.entDark.position.set(0, 1.6, .3); r.entDark.rotation.y = Math.PI; ent.add(r.entDark);
    const enH = new THREE.Group(); enH.position.set(0, 0, 9.5); P.add(enH); enH.add(hitBox(c, 3.0, 3.4, .3)); obj('curtain', enH, [0, 8.6], '출연자 입구(천막 안으로)', 2.2);
    /* 울타리·문 */
    const fm = M(0x8d6e63, { r: .85 }); for (const [x0, x1] of [[-15.8, -1.3], [1.3, 15.8]]) { const f = fence(c, x1 - x0, 1.3, fm); f.position.set((x0 + x1) / 2, 0, -10.4); S.add(f); } for (const s of [-1, 1]) { const f = fence(c, 23, 1.3, fm); f.rotation.y = Math.PI / 2; f.position.set(s * 15.8, 0, 1.1); S.add(f); }
    const gate = new THREE.Group(); gate.position.set(0, 0, -10.4); P.add(gate); for (const s of [-1, 1]) { gate.add(at(box(1.2, 1.5, .06, M(0x6d4c41, { r: .8 })), s * .62, .85, 0)); gate.add(at(box(.14, 1.9, .14, M(0x5d4037)), s * 1.3, .95, 0)); } gate.add(at(box(.14, .18, .1, M(0x9e9e9e, { m: .6, r: .3 })), 0, .95, .08)); const gs = label(c, 2.2, .36, '관계자 외 출입 금지', '#ffffff', '#c62828', 26); gs.position.set(0, 1.85, .05); gate.add(gs);
    const gtH = new THREE.Group(); gtH.position.set(0, 0, -9.5); P.add(gtH); gtH.add(hitBox(c, 2.6, 1.8, .3)); obj('gate', gtH, [0, -8.7], '울타리 문', 1.6);
    SEED = 2831; for (let i = 0; i < 16; i++) { const a = -Math.PI * .95 + i * Math.PI * .9 / 15, rad = 22 + rr() * 8; const t = roundTree(c, 4 + rr() * 3, 1.6 + rr() * .8, 0x1e3a2a, 0x3e2723); t.position.set(Math.cos(a) * rad * 1.1, 0, -12 + Math.sin(a) * rad * .5); S.add(t); }
    /* 마술사 마차 */
    const cv = caravan(c, { col: 0x6a1b9a, roof: 0x4a148c, door: 0x311b92, wins: [-1.0], stars: 6, lit: false, doorZ: 1.2 }); cv.position.set(-12.3, 0, -1.2); P.add(cv); r.cvWin = cv.userData.winM; const nt = label(c, .7, .45, '연습 중', '#fff8e1', '#4a148c', 34); nt.position.set(-11.1, 1.9, 0); nt.rotation.y = Math.PI / 2; P.add(nt);
    const cvs = label(c, 3.2, .5, '✨ 뿅뿅 마술단 ✨', '#4a148c', '#ffeb3b', 34); cvs.position.set(-11.12, 2.55, -1.6); cvs.rotation.y = Math.PI / 2; P.add(cvs); col(-12.3, -2.6, 1.55); col(-12.3, .2, 1.55);
    obj('caravan', cv, [-10.0, 0.0], '마술사 마차', 1.6);
    /* 탈출 상자(쿵쿵) */
    const tr = escapeTrunk(c); tr.g.position.set(-8.4, 0, 2.4); tr.g.rotation.y = Math.PI / 2; P.add(tr.g); r.trunk = tr; const ttag = label(c, .9, .3, '탈출 마술 연습 중', '#fffde7', '#1a237e', 22); ttag.position.set(.0, .95, .49); tr.g.add(ttag); col(-8.4, 2.4, 1.0);
    obj('trunk', tr.g, [-6.9, 2.4], '쿵쿵 쇠사슬 상자', 1.6);
    r.mag = magician(c); r.mag.g.position.set(-8.4, -1.6, 2.4); r.mag.g.rotation.y = Math.PI / 2; r.mag.g.visible = false; P.add(r.mag.g);
    /* 발전기 + 삼각 깃발 줄 */
    const gen = generatorModel(c); gen.position.set(-10.2, 0, -7.6); gen.rotation.y = .5; P.add(gen); r.gen = gen; col(-10.2, -7.6, 1.25); for (let i = 0; i < 5; i++) { const t0 = i / 5, t1 = (i + 1) / 5; S.add(rod(c, [-9.4 + t0 * 4, .05, -6.9 + t0 * 4], [-9.4 + t1 * 4, .05, -6.9 + t1 * 4], .035, M(0x212121, { r: .7 }), 5)); }
    obj('gen', gen, [-9.3, -6.0], '천막 발전기', 1.6);
    const fg = new THREE.Group(); fg.position.set(-5.6, 0, -8.8); P.add(fg); fg.add(pennants(c, [-7.6, 4.4, 0], [7.6, 4.4, 0], FLAG_ROW.map(cc => cc && parseInt(cc.slice(1), 16)), .55)); for (const s of [-1, 1]) fg.add(at(cyl(.06, .08, 4.6, M(0x6d4c41, { r: .8 }), 8), s * 7.7, 2.3, 0));
    obj('flags', fg, [-4.5, -6.3], '삼각 깃발 줄', 3.2);
    /* 전구 줄(정전이라 꺼져 있어요) */
    const bcol = [0xffeb3b, 0xff7043, 0x40c4ff, 0x69f0ae, 0xff4081]; for (const [a, b] of [[[-13, 4.8, -4], [13, 4.8, -4]], [[-13, 4.8, 3.6], [13, 4.8, 3.6]], [[-6, 4.6, -9.5], [-6, 4.6, 9]], [[6, 4.6, -9.5], [6, 4.6, 9]]]) { const bs = bulbString(c, a, b, 22, .7, bcol); S.add(bs.g); r.bulbs.push(...bs.mats); }
    for (const [x, z] of [[-13, -4], [13, -4], [-13, 3.6], [13, 3.6], [-6, -9.5], [6, -9.5], [-6, 9], [6, 9]]) S.add(at(cyl(.07, .09, 5, M(0x5d4037, { r: .8 }), 8), x, 2.5, z));
    for (const [x, z] of [[-13, -4], [13, -4], [-13, 3.6], [13, 3.6], [-6, 9], [6, 9]]) col(x, z, .25);
    /* 의상 마차 + 등불 + 키다리 아저씨 옷 */
    const wg = costumeWagon(c); wg.g.position.set(12.0, 0, -3.0); P.add(wg.g); r.wagon = wg; col(12.0, -4.3, 1.45); col(12.0, -1.7, 1.45); const wsg = label(c, 2.2, .42, '의상 마차', '#1b5e20', '#ffeb3b', 34); wsg.position.set(10.82, 3.35, -3.0); wsg.rotation.y = -Math.PI / 2; P.add(wsg);
    const rid = screen(c, .9, .62, 300, 206, (q, w, h) => { q.fillStyle = '#fffde7'; q.fillRect(0, 0, w, h); TXT(q, '모양 수수께끼', w / 2, 26, 26, '#1b5e20'); TXT(q, '① 뾰족한 곳 없음', w / 2, 74, 24, '#3e2723'); TXT(q, '② 뾰족한 곳 4군데', w / 2, 116, 24, '#3e2723'); TXT(q, '③ 뾰족한 곳 3군데', w / 2, 158, 24, '#3e2723'); }); rid.position.set(-.06, 1.15, .9); rid.rotation.y = -Math.PI / 2; wg.panel.add(rid);
    const dl = new THREE.Group(); dl.position.set(-.06, 1.0, -.2); wg.panel.add(dl); dl.add(at(box(.06, .34, .5, M(0x37474f, { r: .4, m: .5 })), 0, 0, 0)); for (let k = 0; k < 3; k++) dl.add(at(box(.07, .2, .12, M(0xeceff1, { r: .5 })), -.02, 0, -.15 + k * .15));
    obj('wagon', wg.g, [9.6, -3.0], '의상 마차', 1.6);
    const ln = lanternModel(c); ln.position.set(10.75, 2.55, -.55); P.add(ln); S.add(rod(c, [10.95, 3.1, -.55], [10.75, 2.75, -.55], .015, M(0x3e2723), 4)); r.lanL = new THREE.PointLight(0xffb74d, 4.5, 11, 1.3); r.lanL.position.set(10.6, 2.5, -.3); P.add(r.lanL);
    const sc = stiltCostume(c); sc.g.position.set(9.0, 0, 4.4); P.add(sc.g); r.costume = sc; col(9.0, 4.4, .55);
    obj('giant', sc.g, [7.7, 3.3], '키다리 그림자', 1.8);
    r.shadow = new THREE.Group(); r.shadow.position.set(0, 0, TZ); P.add(r.shadow); const shm = giantShadow(c, 0, 0, 2.657, 3.3); r.shadow.add(shm); r.shadowM = shm.material;
    /* 광대 자동차·트램펄린·팝콘 수레 (헛다리) */
    const car = clownCar(c); car.position.set(6.4, 0, .4); car.rotation.y = .6; P.add(car); col(6.4, .4, 1.25); obj('car', car, [5.0, -.9], '광대 자동차', 1.6);
    const tp = trampoline(c); tp.position.set(2.6, 0, -4.8); P.add(tp); col(2.6, -4.8, 1.7); obj('tramp', tp, [2.6, -2.6], '트램펄린', 1.6);
    const pc = popcornCart(c); pc.position.set(-4.4, 0, 4.9); pc.rotation.y = .3; P.add(pc); col(-4.4, 4.9, .8); obj('popcorn', pc, [-3.4, 3.6], '팝콘 수레', 1.5);
    /* 그 밖의 소품: 나무 탁자, 통, 상자, 큰 공, 외발자전거 */
    const wd = M(0x8d6e63, { r: .85 }); S.add(at(box(2.2, .08, .9, wd), 1.6, .78, 3.6)); for (const s of [-1, 1]) { S.add(at(box(.08, .78, .8, wd), 1.6 + s * .95, .39, 3.6)); S.add(at(box(2.2, .06, .3, wd), 1.6, .45, 3.6 + s * .75)); } col(1.6, 3.6, 1.0); S.add(at(cyl(.06, .05, .12, M(0xe53935), 8), 1.2, .88, 3.5)); S.add(at(cyl(.06, .05, .12, M(0x1e88e5), 8), 1.9, .88, 3.7));
    for (const [x, z, cc] of [[-13.6, 6.4, 0x6d4c41], [-13.0, 7.3, 0x795548], [13.6, 6.6, 0x6d4c41]]) { S.add(at(cyl(.42, .42, .95, M(cc, { r: .85 }), 14), x, .48, z)); col(x, z, .5); }
    for (const [x, z, s] of [[13.4, 2.0, .9], [13.8, 3.0, .7], [12.9, 2.9, .6]]) { S.add(at(box(s, s, s, M(0xa1887f, { r: .9 })), x, s / 2, z)); } col(13.4, 2.5, .9);
    for (const [x, z, rd, a, b] of [[-1.6, -8.2, .45, '#e53935', '#ffffff'], [-.6, -8.6, .32, '#1e88e5', '#ffeb3b']]) { const bb = bigBall(c, rd, a, b); bb.position.set(x, rd, z); S.add(bb); } col(-1.2, -8.4, .7);
    const uc = unicycle(c); uc.position.set(-6.6, 0, -8.9); uc.rotation.y = .3; S.add(uc);
    /* 불빛 */
    for (const [x, y, z, I, D] of [[-3, 4.2, -3, 5, 13], [6, 4.2, -2, 5, 13], [0, 4.0, 6.5, 5, 11], [-9, 4.0, 4, 4, 10], [-9, 3.5, -6, 4, 9]]) { const L = new THREE.PointLight(0xffe0b0, 0, D, 1.3); L.position.set(x, y, z); P.add(L); r.lights.push([L, I]); }
    r.cvL = new THREE.PointLight(0xffc46b, 1.6, 6, 1.4); r.cvL.position.set(-10.4, 2.2, -1.0); P.add(r.cvL); r.entL = new THREE.PointLight(0xff8a65, 0, 8, 1.3); r.entL.position.set(0, 3.2, 9.6); P.add(r.entL);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    gen(a, sel) {
      if (a.flag('power')) { a.toast('부르릉… 발전기가 힘차게 돌아가요.', 1400); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'order', title: '⚡ 천막 발전기 — 색 단추', intro: genIntroHTML() + flagsSVG(), items: [{ k: 'red', n: '빨강', e: '🔴' }, { k: 'yellow', n: '노랑', e: '🟡' }, { k: 'blue', n: '파랑', e: '🔵' }, { k: 'green', n: '초록', e: '🟢' }], order: ['red', 'yellow'],
        ok: '부르르릉! 발전기가 돌아가요. 마당과 천막에 불이 반짝 켜졌어요!', onSolve: () => { a.setFlag('power'); a.done('gen'); const r = a.refsOf(0); if (r) r.pwT = 0; setTimeout(() => a.toast('천막 벽의 그림자 거인이… 사라졌어요?!', 2200), 2600); } }); },
    flags(a, sel) { if (sel) { a.wrongItem(); return; } a.done('flags'); a.look('🚩 삼각 깃발 줄', flagsSVG() + '<p>마당 위에 걸린 삼각 깃발이에요. 색이 정해진 차례대로 되풀이돼요. 그런데 끝의 <b>두 장</b>이 바람에 날아가 버렸어요.</p><p class="small">1번부터 차례로 색을 읽어 봐요. 어떤 색들이 되풀이될까요?</p>', 'flags'); },
    trunk(a, sel) {
      if (a.flag('freed')) { a.toast('텅 빈 탈출 상자예요. 뚜껑이 활짝 열려 있어요.', 1500); return; }
      if (!a.flag('power')) { if (sel) { a.wrongItem(); return; } a.look('📦 쿵쿵 쇠사슬 상자', trunkDarkHTML()); return; }
      if (sel === 'key') { a.take('key'); a.setFlag('freed'); a.done('trunk'); const r = a.refsOf(0); if (r) r.freeT = 0; a.toast('철컥! 자물쇠가 풀렸어요!', 1600); setTimeout(() => a.look('🎩 짜잔! 뿅뿅 아저씨', freedHTML(), 'freed'), 2300); return; }
      if (sel) { a.wrongItem(); return; }
      a.setFlag('heard'); a.done('trunkTalk'); a.look('📦 쿵쿵 상자 속 목소리', trunkVoiceHTML(), 'voice'); },
    caravan(a, sel) { if (sel) { a.wrongItem(); return; } a.done('caravan'); a.look('🚌 뿅뿅 마술단 마차', '<p>보라색 마차에 금빛 별이 잔뜩 그려져 있어요. 문은 잠겨 있고, 문 옆에 쪽지가 붙어 있어요.</p><p><b>“잠깐 탈출 마술 연습 중 — 뿅뿅”</b></p><p class="small">연습은 어디서 하고 있을까요? 아저씨는 왜 나를 데리러 오지 않았을까요?</p>', 'caravan'); },
    wagon(a, sel) {
      if (a.flag('wagon')) { a.toast('의상 마차는 활짝 열려 있어요. 반짝이 헬멧은 이미 챙겼어요.', 1600); return; }
      if (sel) { a.wrongItem(); return; }
      const W = ['▲', '■', '●'];
      a.lock({ type: 'dial', title: '🎭 의상 마차 자물쇠', intro: wagonRiddleHTML(), wheels: [W, W, W], answer: ['●', '■', '▲'], no: '뾰족한 곳의 수를 세어 봐요. 하나도 없으면 ●, 4군데면 ■, 3군데면 ▲!',
        ok: '딸깍! 의상 마차의 옆판이 스르르 내려와요.', onSolve: () => { a.setFlag('wagon'); a.done('wagon'); const r = a.refsOf(0); if (r) r.wgT = 0; setTimeout(() => a.give('helmet', '선반 위 반짝이 헬멧을 챙겼어요. 사람 대포를 탈 때 쓰는 헬멧이래요!'), 1500); } }); },
    giant(a, sel) { if (sel) { a.wrongItem(); return; } if (!a.flag('power')) { a.look('👤 깜깜한 곳의 키다리', '<p>깜깜한 마차 옆에 키가 아주아주 큰 누군가가 서 있어요… 천막 벽의 그림자 거인도 이 녀석과 똑같이 흔들흔들!</p><p class="small">너무 어두워서 잘 안 보여요. 불이 켜지면 다시 봐요.</p>'); return; } a.done('giant'); a.look('👖 그림자 거인의 정체', giantHTML(), 'giant'); },
    curtain(a, sel) { if (sel) { a.wrongItem(); return; } if (!a.flag('power')) { a.toast('천막 안이 너무 깜깜해요. 먼저 불을 켜야 들어갈 수 있어요.', 2000); return; } a.done('curtain'); a.toast('빨간 커튼을 젖히고 큰 천막 안으로!', 1300); a.goRoom(1); },
    car(a) { a.toast('빵빵! 광대 자동차예요. 너무 작아서 내가 타면 문이 안 닫혀요.', 2000); },
    tramp(a) { a.toast('통통! 높이 뛰어 봐도 울타리는 못 넘어요. 서커스 단원이 연습하는 곳이에요.', 2200); },
    popcorn(a) { a.toast('팝콘 기계가 꺼져 있어요. 고소한 냄새만 솔솔…', 1800); },
    gate(a) { a.toast('울타리 문이 자물쇠로 꽁꽁 잠겼어요. 가족이 있는 광장은 천막 반대쪽이에요.', 2200); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; const C = r.camR; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 0); const THREE = a.THREE;
    const pw = a.flag('power'); if (pw && r.pwT === undefined) r.pwT = 9; if (r.pwT !== undefined) r.pwT += dt; const k = r.pwT === undefined ? 0 : sm(r.pwT, 0, 1.6);
    r.bulbs.forEach((m, i) => m.emissiveIntensity = .05 + k * (1.5 + .35 * Math.sin(tt * 3 + i * 1.7))); r.tent.wallM.emissiveIntensity = k * .12; r.tent.roofM.emissiveIntensity = k * .09; r.lights.forEach(([L, I]) => L.intensity = I * k); r.entL.intensity = 4 * k; r.hemi.intensity = .8 + k * .25;
    const lp = r.gen.userData.lamp; if (lp) lp.material.emissive.setHex(k > .5 ? 0x00e676 : 0xff1744);
    /* 그림자 거인: 흔들흔들, 불이 켜지면 사라져요 */
    const sw = .07 * Math.sin(tt * .9) + .03 * Math.sin(tt * 2.3 + 1); r.costume.sway.rotation.z = sw; r.costume.sway.rotation.x = sw * .4; r.shadow.rotation.y = -sw * .22; r.shadowM.opacity = .72 * (1 - k); r.shadow.visible = k < .99;
    /* 쿵쿵 상자 */
    const fr = a.flag('freed'); const tg = r.trunk.g;
    if (!fr) { const ph = tt % 6.5; const knock = ph < 1.2 ? Math.max(0, Math.sin(ph * Math.PI * 2.5)) : 0; tg.rotation.z = knock * .03 * Math.sin(tt * 40); tg.position.y = knock * .03;
      const n = Math.floor(tt / 6.5); if (live && r.kn !== n && ph > .05) { r.kn = n; const d = C ? Math.hypot(C.position.x + 8.4, C.position.z - 2.4) : 99; if (d < 11) { [0, .4, .8].forEach(t0 => setTimeout(() => a.beep(70, .12, 'square', .05), t0 * 1000)); if (!r.kt && d < 8) { r.kt = 1; a.toast(pw ? '쿵! 쿵! 쿵! “거기… 누구 있어요?” 상자 안에서 목소리가!' : '쿵! 쿵! 쿵! 쇠사슬 상자가 혼자 덜컹거려요!', 2400); } } } }
    else { tg.rotation.z = 0; tg.position.y = 0; if (r.freeT === undefined) r.freeT = 99; r.freeT += dt; const t = r.freeT; r.trunk.lid.rotation.x = -1.9 * sm(t, 0, .6); r.trunk.chainG.visible = t < .3;
      const m = r.mag.g; if (r.magHold === undefined && t > 2.4) r.magHold = 1; if (r.magHold === 1 && t > 2.6 && !modalOn()) { r.magHold = 2; r.walk0 = t; } const tw = r.walk0 === undefined ? 0 : t - r.walk0;
      if (tw < 6.2 && !r.magGone) { m.visible = true; const up = sm(t, .2, 1.0), hop = sm(t, 1.0, 1.7), w = sm(tw, .3, 5.8); let x = -8.4 + hop * 1.3, z = 2.4, y = -1.6 + up * 1.9; if (t > 1.0) y = .3 * (1 - hop) + Math.sin(hop * Math.PI) * .45; if (w > 0) { x = -7.1 + w * 7.1; z = 2.4 + w * 6.2; y = Math.abs(Math.sin(tw * 6)) * .04; }
        m.position.set(x, y, z); m.rotation.y = w > 0 ? Math.atan2(7.1, 6.2) : Math.PI / 2; const wave = t < 1.7 || r.walk0 === undefined; r.mag.arms[1].rotation.x = wave ? -2.5 + .35 * Math.sin(tt * 7) : -.4 * Math.sin(tw * 6); r.mag.arms[0].rotation.x = t < 1.7 ? -2.5 : wave ? 0 : .4 * Math.sin(tw * 6); } else m.visible = false; }
    /* 의상 마차 옆판 */
    if (a.flag('wagon')) { if (r.wgT === undefined) r.wgT = 9; r.wgT += dt; r.wagon.panel.rotation.z = Math.PI / 2 * sm(r.wgT, 0, 1.2); r.wagon.helm.forEach((h, i) => h.visible = !(i === 1 && r.wgT > 1.6)); }
    /* 입구 커튼(들어갈 수 있으면 살짝 벌어져요) */
    const op = k * .35; r.curtL.forEach((cu, i) => cu.rotation.y = (i ? -1 : 1) * op); r.entDark.material.color.setRGB(k * 1.0, k * .72, k * .42);
  },
};
/* ===================== 방 2: 큰 서커스 천막 (가운데 (0,0), 북쪽 −z = 무대 뒤 마당, 남쪽 +z = 광장) ===================== */
const D2R = Math.PI / 180;
const CAN = { X: 0, Z: -6.4 }; const CAN_ELEV = Math.atan2(TENT.TOP - CANNON.PIV_Y, -(CAN.Z + CANNON.PIV_Z));
const room2 = {
  id: 'bigtop', name: '큰 서커스 천막',
  bounds: { type: 'circle', r: 11.8 },
  start: { x: 2.8, z: -10.2, yaw: 2.87 },
  bg: 0x120a08, exposure: 1.25, models: [], decoys: ['drum', 'vanish', 'unicycle', 'mainflap', 'ladder', 'hat'],
  sparkY: { curtain: 3.2, program: 2.4, juggle: 1.5, panel: 1.8, cannon: 3.2 },
  intro: '우아! 불이 켜진 큰 천막 안이에요. 꼭대기까지 15 m! 둥근 무대 북쪽에서 빨간 사람 대포가 천막 꼭대기를 노려보고 있어요.',
  hints: [
    '북서쪽 <b>저글링 상자</b>의 그림을 보고 <b>공</b>을 모두 세어요. 상자에서 나온 것은 마당의 쿵쿵 상자에 써요. 마술사 아저씨를 구한 뒤에는 <b>대포 조종판</b>에서 에어 매트를 골라요.',
    '하늘에 던진 공 <b>8개</b>와 바구니 속 공 <b>5개</b>를 더해요(핀은 공이 아니에요). 8에 2를 더하면 10, 남은 3을 더하면? 매트는 작은 네모 칸이 <b>가장 많은</b> 것이 가장 넓어요. 길다고 넓은 건 아니에요!',
    '저글링 상자 <b>13</b>. 대포 조종판: <b>㉰ 매트</b>(20칸). 의상 마차의 <b>반짝이 헬멧</b>을 골라 대포를 누르고, 안전 약속 세 가지에 답해요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 2851;
    const r = { P, camR: c.camera, people: [] }; const S = new THREE.Group(); const X = new THREE.Group();
    r.hemi = new THREE.HemisphereLight(0xffe6cc, 0x3a2016, .95); P.add(r.hemi); P.add(new THREE.AmbientLight(0x50403a, .45));
    /* 천막 안쪽 껍데기·바닥 */
    const sh = tentShell(c, true); P.add(sh.g); r.shell = sh;
    const fl = new THREE.Mesh(new THREE.CircleGeometry(TENT.R, 64), M(0xffffff, { r: .85, map: plankTex(c, [10, 10], [120, 74, 46]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const sd = new THREE.Mesh(new THREE.CircleGeometry(6.3, 56), M(0xffffff, { r: .95, map: noiseTex(c, [5, 5], [206, 170, 118], 22, 2600, 3), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); sd.rotation.x = -Math.PI / 2; sd.position.y = .01; S.add(sd);
    const logo = starMesh(c, 1.6, M(0xffca28, { r: .6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 0); logo.rotation.x = -Math.PI / 2; logo.position.y = .02; S.add(logo);
    /* 둥근 무대 턱 */
    const ct = c.ctex(1024, 64, (q, w, h) => { q.fillStyle = '#b71c1c'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffd54f'; for (let i = 0; i < 24; i++) { const x = i * w / 24 + 21; q.beginPath(); for (let k = 0; k <= 10; k++) { const aa = -Math.PI / 2 + k * Math.PI / 5, rd = k % 2 ? 7 : 17; q.lineTo(x + Math.cos(aa) * rd, 32 + Math.sin(aa) * rd); } q.fill(); } });
    const cw = new THREE.Mesh(new THREE.CylinderGeometry(6.65, 6.65, .5, 72, 1, true), M(0xffffff, { r: .6, map: ct })); cw.position.y = .25; S.add(cw); const ci = new THREE.Mesh(new THREE.CylinderGeometry(6.3, 6.3, .5, 72, 1, true), M(0x8e1b1b, { r: .7, side: THREE.BackSide })); ci.position.y = .25; S.add(ci); const ctp = new THREE.Mesh(new THREE.RingGeometry(6.3, 6.65, 72), M(0xfff3e0, { r: .6 })); ctp.rotation.x = -Math.PI / 2; ctp.position.y = .5; S.add(ctp);
    /* 기둥 둘 + 공중그네 + 그물 */
    for (const s of [-1, 1]) { S.add(kingPole(c, s * TENT.PX, 0, 16.6, null)); col(s * TENT.PX, 0, .35); const pf = at(box(1.3, .1, 1.3, M(0x6d4c41, { r: .8 })), s * (TENT.PX + .45), 9.0, 0); S.add(pf); S.add(at(box(1.3, .5, .04, M(0xffc107, { r: .5 })), s * (TENT.PX + .45), 9.35, .65)); }
    const tz = new THREE.Group(); P.add(tz); r.trap = tz; tz.position.set(0, 12.6, 0); for (const s of [-1, 1]) tz.add(rod(c, [s * .55, 0, 0], [s * .55, -4.6, 0], .012, M(0xeeeeee), 4)); tz.add(at(cyl(.035, .035, 1.2, M(0xffd54f, { m: .3 }), 8), 0, -4.6, 0).rotateZ(Math.PI / 2));
    const nt = netMesh(c, 8.6, 4.8); nt.position.set(0, 2.4, 0); S.add(nt); for (const s of [-1, 1]) for (const t of [-1, 1]) { S.add(at(cyl(.05, .05, 2.4, M(0x9e9e9e, { m: .5 }), 6), s * 4.3, 1.2, t * 2.4)); col(s * 4.3, t * 2.4, .12); } for (const t of [-1, 1]) S.add(at(box(8.6, .06, .06, M(0x9e9e9e)), 0, 2.4, t * 2.4)); for (const s of [-1, 1]) S.add(at(box(.06, .06, 4.8, M(0x9e9e9e)), s * 4.3, 2.4, 0));
    /* 줄타기: 사다리 둘 + 줄 */
    for (const s of [-1, 1]) { const ld = ladderModel(c, 5.2, .55); ld.position.set(s * 8.0, 0, 1.6); ld.rotation.y = Math.PI / 2; S.add(ld); S.add(at(box(.9, .08, .9, M(0x6d4c41)), s * 8.0, 5.25, 1.6)); col(s * 8.0, 1.6, .4); } S.add(rod(c, [-8, 5.35, 1.6], [8, 5.2, 1.6], .018, M(0xf5f5f5), 5));
    const ldH = new THREE.Group(); ldH.position.set(-8.0, 0, 1.6); P.add(ldH); ldH.add(hitBox(c, .9, 5.2, .9)); obj('ladder', ldH, [-6.8, 1.3], '줄타기 사다리', 1.5);
    /* 관람석 (북쪽 무대 뒤 쪽과 남쪽 통로는 비어 있어요) */
    const T = 6, R0 = 8.5, ST = .62, RS = .45; const rm = M(0x4e342e, { r: .85, side: THREE.BackSide }), tm2 = M(0x795548, { r: .85 }); const seatC = [0xc62828, 0x1565c0, 0xf9a825];
    const secs = [[55 * D2R, 170 * D2R], [190 * D2R, 305 * D2R]];
    for (const [a0, a1] of secs) { for (let i = 0; i < T; i++) { const rr0 = R0 + i * ST, y0 = i * RS; S.add(riserSeg(c, rr0, y0, RS, a0, a1, rm)); S.add(treadSeg(c, rr0, rr0 + ST, y0 + RS, a0, a1, tm2)); S.add(treadSeg(c, rr0 + .06, rr0 + .36, y0 + RS + .012, a0, a1, M(seatC[i % 3], { r: .7 }))); }
      S.add(riserSeg(c, R0 + T * ST, 0, T * RS + 1.0, a0, a1, rm));
      for (const aN of [a0, a1]) for (let i = 0; i < T; i++) { const rc = R0 + i * ST + ST / 2, h = (i + 1) * RS; const b = at(box(ST, h, .08, M(0x3e2723, { r: .85 })), Math.sin(aN) * rc, h / 2, -Math.cos(aN) * rc); b.rotation.y = Math.PI / 2 - aN; S.add(b); }
      for (let aN = a0 + .04; aN <= a1 - .02; aN += .085) col(Math.sin(aN) * 8.85, -Math.cos(aN) * 8.85, .45); }
    for (const aN of [170 * D2R, 190 * D2R]) for (let rr1 = 9.0; rr1 <= 12.4; rr1 += .7) col(Math.sin(aN) * rr1, -Math.cos(aN) * rr1, .35);
    SEED = 2861; const pbm = M(0xffffff, { r: .7, map: stripeTex(c, 3, '#e53935', '#ffffff') }); for (let i = 0; i < 14; i++) { const sec = secs[i % 2], aN = sec[0] + rr() * (sec[1] - sec[0]), tier = Math.floor(rr() * T); const rc = R0 + tier * ST + .2; S.add(at(box(.16, .22, .12, pbm), Math.sin(aN) * rc, (tier + 1) * RS + .12, -Math.cos(aN) * rc)); }
    /* 정문(광장 쪽, 바깥에서 묶였어요) */
    const mf = new THREE.Group(); mf.position.set(0, 0, 12.75); P.add(mf); { const vm = M(0x4a148c, { r: .75 }), gm2 = M(0xffc107, { r: .35, m: .4 }); for (const s of [-1, 1]) { const pnl = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.6, .06), vm); pnl.position.set(s * .76, 1.8, 0); pnl.rotation.y = s * .04; mf.add(pnl); mf.add(at(box(.14, 3.7, .14, gm2), s * 1.58, 1.85, -.04)); for (let k = 0; k < 4; k++) { const st = starMesh(c, .13, gm2, .01); st.position.set(s * (.45 + (k % 2) * .5), .8 + k * .75, -.05); st.rotation.y = Math.PI; mf.add(st); } } for (const y of [1.2, 1.7, 2.2]) { const kn = new THREE.Mesh(new THREE.TorusGeometry(.12, .035, 6, 14), M(0xd7b98e, { r: .9 })); kn.position.set(0, y, -.06); mf.add(kn); } } mf.add(at(box(3.4, .3, .2, M(0x7b1fa2, { r: .6 })), 0, 3.75, 0)); const ms = label(c, 2.6, .34, '광장으로 나가는 문', '#4a148c', '#ffeb3b', 28); ms.position.set(0, 3.75, -.12); ms.rotation.y = Math.PI; mf.add(ms);
    const mfH = new THREE.Group(); mfH.position.set(0, 0, 11.6); P.add(mfH); mfH.add(hitBox(c, 2.6, 3.4, .3)); obj('mainflap', mfH, [0, 10.6], '광장으로 나가는 문', 1.6);
    /* 무대 뒤 마당으로 가는 커튼(북쪽) */
    const bc = new THREE.Group(); bc.position.set(0, 0, -12.75); P.add(bc); for (const s of [-1, 1]) bc.add(at(box(1.45, 3.3, .08, M(0x8e1b1b, { r: .9 })), s * .74, 1.65, 0)); bc.add(at(box(3.4, .36, .2, M(0x7b1fa2, { r: .6 })), 0, 3.5, 0)); const bs = label(c, 2.6, .32, '무대 뒤 마당으로', '#4a148c', '#ffeb3b', 28); bs.position.set(0, 3.5, .12); bc.add(bs);
    const bcH = new THREE.Group(); bcH.position.set(0, 0, -11.6); P.add(bcH); bcH.add(hitBox(c, 2.6, 3.2, .3)); obj('curtain', bcH, [0, -10.5], '무대 뒤 마당으로', 1.8);
    /* 악단 자리 + 북 (헛다리) */
    const bd = new THREE.Group(); bd.position.set(-6.6, 0, -8.8); P.add(bd); bd.add(at(cyl(1.9, 1.9, .4, M(0x5d4037, { r: .8 }), 32), 0, .2, 0)); const dr = at(cyl(.42, .42, .36, M(0xfafafa, { r: .5 }), 20), .2, .85, .3); dr.rotation.x = Math.PI / 2; bd.add(dr); bd.add(at(cyl(.43, .43, .06, M(0xc62828), 20), .2, .85, .49).rotateX(Math.PI / 2)); const fc = starMesh(c, .22, M(0xffc107), 0); fc.position.set(.2, .85, .53); bd.add(fc);
    bd.add(at(cyl(.22, .22, .16, M(0xeceff1, { r: .4 }), 16), -.5, .95, .2)); bd.add(at(cyl(.3, .3, .015, M(0xffd54f, { m: .5, r: .3 }), 18), -.9, 1.5, -.1)); bd.add(at(cyl(.015, .015, 1.1, M(0x9e9e9e), 5), -.9, .95, -.1)); for (const [x, z] of [[.9, -.6], [-.2, -.9]]) { bd.add(at(cyl(.2, .2, .45, M(0x6d4c41), 10), x, .62, z)); } col(-6.6, -8.8, 2.0);
    obj('drum', bd, [-4.3, -7.0], '악단 북', 2.0);
    /* 오늘의 순서판 */
    const pg = new THREE.Group(); pg.position.set(-3.4, 0, -10.2); pg.rotation.y = .35; P.add(pg); for (const s of [-1, 1]) pg.add(at(box(.08, 2.2, .08, M(0x5d4037)), s * .7, 1.1, 0)); const pgs = screen(c, 1.5, 1.2, 300, 240, (q, w, h) => { q.fillStyle = '#fff3e0'; q.fillRect(0, 0, w, h); q.strokeStyle = '#ff8a65'; q.lineWidth = 8; q.strokeRect(4, 4, w - 8, h - 8); TXT(q, '오늘의 순서', w / 2, 30, 26, '#c62828'); ['1 링마스터 인사', '2 외발자전거', '3 통통이 저글링', '4 줄타기', '5 사라지는 상자', '6 공중그네', '7 탈출 상자', '8 사람 대포!'].forEach((t, i) => TXT(q, t, i < 4 ? 80 : 222, 70 + (i % 4) * 40, 17, i === 7 ? '#c62828' : '#4e342e')); }); pgs.position.set(0, 1.55, .05); pg.add(pgs); col(-3.4, -10.2, .6);
    obj('program', pg, [-3.0, -8.6], '오늘의 순서판', 1.6);
    /* 사람 대포 트럭 */
    const cn = cannonTruck(c, CAN_ELEV); cn.g.position.set(CAN.X, 0, CAN.Z); P.add(cn.g); r.cannon = cn; col(0, -7.7, 1.35); col(0, -5.2, 1.35); col(1.35, -8.4, .3);
    const capG = new THREE.Group(); capG.position.set(0, TENT.TOP, 0); P.add(capG); r.cap = capG; capG.add(at(new THREE.Mesh(new THREE.ConeGeometry(1.75, 1.0, 24, 1, true), M(0x8e1b1b, { r: .8, side: THREE.DoubleSide })), 0, .5, 0)); capG.add(at(new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), M(0x2a1410, { r: .9, side: THREE.DoubleSide })), 0, .02, 0).rotateX(Math.PI / 2));
    obj('cannon', cn.g, [-2.2, -5.6], '사람 대포', 1.8);
    /* 대포 조종판 */
    const pn = new THREE.Group(); pn.position.set(2.5, 0, -4.9); P.add(pn); pn.add(at(box(.8, 1.0, .5, M(0x37474f, { r: .5, m: .3 })), 0, .5, 0)); const top = at(box(.9, .08, .6, M(0x263238, { r: .5 })), 0, 1.04, 0); top.rotation.x = .35; pn.add(top); r.panScr = screen(c, .52, .3, 208, 120, (q, w, h) => { q.fillStyle = '#0d2a1a'; q.fillRect(0, 0, w, h); TXT(q, '매트 고르기', w / 2, 40, 26, '#7fffb0'); TXT(q, '㉮ ㉯ ㉰ ㉱', w / 2, 86, 26, '#c8ffe0'); }); r.panScr.position.set(-.12, 1.12, .06); r.panScr.rotation.x = -1.22; pn.add(r.panScr);
    r.btnM = M(0x550000, { r: .4, e: 0xff1744, ei: .4 }); pn.add(at(cyl(.08, .09, .06, r.btnM, 14), .25, 1.13, .02)); col(2.5, -4.9, .5);
    obj('panel', pn, [2.5, -3.5], '대포 조종판', 1.5);
    r.mag = magician(c); r.mag.g.position.set(3.5, 0, -5.8); r.mag.g.rotation.y = -.6; r.mag.g.visible = false; P.add(r.mag.g); col({ valueOf: () => r.mag.g.visible ? 3.5 : 999 }, -5.8, .35);
    /* 저글링 상자 + 바구니 + 핀 걸이 + 포스터 */
    const jg = new THREE.Group(); jg.position.set(-6.6, 0, -4.4); jg.rotation.y = .75; P.add(jg); jg.add(at(box(.9, .6, .6, M(0xffffff, { r: .6, map: stripeTex(c, 3, '#43a047', '#fff59d') })), 0, .3, 0)); jg.add(at(box(.94, .06, .64, M(0xffc107, { r: .5 })), 0, .62, 0)); const jl = at(box(.2, .2, .06, M(0x263238, { r: .4, m: .4 })), 0, .32, .32); jg.add(jl); jg.add(at(box(.14, .05, .02, M(0x7fffb0, { e: 0x00e676, ei: .8 })), 0, .37, .36));
    obj('juggle', jg, [-5.3, -3.5], '통통이 저글링 상자', 1.5); col(-6.6, -4.4, .55);
    const bk = new THREE.Group(); bk.position.set(-7.6, 0, -3.5); S.add(bk); bk.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.36, .28, .42, 16, 1, true), M(0xa1887f, { r: .9, side: THREE.DoubleSide })), 0, .21, 0)); bk.add(at(cyl(.28, .28, .02, M(0x8d6e63), 16), 0, .01, 0)); const bcols = [0x1e88e5, 0x43a047, 0x8e24aa, 0xfb8c00, 0x00acc1]; bcols.forEach((cc, i) => bk.add(at(sph(.1, M(cc, { r: .4 }), 10), Math.cos(i * 1.3) * .14, .36 + (i > 2 ? .12 : 0), Math.sin(i * 1.3) * .14))); col(-7.6, -3.5, .4);
    const pr = new THREE.Group(); pr.position.set(-5.4, 0, -5.6); S.add(pr); pr.add(at(box(.8, .06, .3, M(0x6d4c41)), 0, .9, 0)); for (const s of [-1, 1]) pr.add(at(box(.05, .9, .05, M(0x6d4c41)), s * .38, .45, 0)); for (let i = 0; i < 6; i++) { const pm = pinModel(c, 0xff7043); pm.position.set(-.3 + (i % 3) * .3, i < 3 ? .93 : .02, i < 3 ? 0 : .2); if (i >= 3) pm.rotation.z = Math.PI / 2; pr.add(pm); } col(-5.4, -5.6, .4);
    const ps = new THREE.Group(); ps.position.set(-8.0, 0, -5.6); ps.rotation.y = .9; S.add(ps); for (const s of [-1, 1]) ps.add(at(box(.07, 2.4, .07, M(0x5d4037)), s * .9, 1.2, 0)); const post = screen(c, 1.9, 1.05, 420, 232, (q, w, h) => { q.fillStyle = '#fff8e1'; q.fillRect(0, 0, w, h); TXT(q, '🤹 통통이의 저글링 쇼', w / 2, 26, 24, '#c62828'); const cc = ['#e53935', '#fdd835', '#1e88e5', '#43a047', '#8e24aa', '#fb8c00', '#00acc1', '#ec407a']; for (let i = 0; i < 8; i++) { const aa = Math.PI * (1.08 + i * .84 / 7); q.fillStyle = cc[i]; q.beginPath(); q.arc(130 + Math.cos(aa) * 95, 150 + Math.sin(aa) * 105, 11, 0, 7); q.fill(); } q.fillStyle = '#ffe0b2'; q.beginPath(); q.arc(130, 128, 16, 0, 7); q.fill(); q.fillStyle = '#43a047'; q.fillRect(117, 144, 26, 40); q.fillStyle = '#a1887f'; q.fillRect(265, 170, 64, 40); for (let i = 0; i < 5; i++) { q.fillStyle = cc[(i + 2) % 8]; q.beginPath(); q.arc(278 + (i % 3) * 19, i < 3 ? 165 : 152, 10, 0, 7); q.fill(); } q.fillStyle = '#ff7043'; for (let i = 0; i < 6; i++) { q.beginPath(); q.ellipse(352 + (i % 3) * 20, 118 + Math.floor(i / 3) * 52, 7, 11, 0, 0, 7); q.fill(); } }); post.position.set(0, 1.75, .05); ps.add(post); col(-8.0, -5.6, .5);
    /* 마술 탁자(모자 속 토끼 인형, 헛다리) */
    const mt = new THREE.Group(); mt.position.set(6.6, 0, -4.4); mt.rotation.y = -.75; P.add(mt); mt.add(at(cyl(.6, .6, .85, M(0x1a1a2e, { r: .8 }), 20), 0, .425, 0)); mt.add(at(cyl(.66, .66, .04, M(0xffc107, { r: .4, m: .3 }), 20), 0, .86, 0)); const hat = topHat(c, 1.3); hat.rotation.x = Math.PI; hat.position.set(-.1, 1.22, 0); mt.add(hat); mt.add(at(sph(.11, M(0xffffff, { r: .8 }), 12), -.1, 1.25, 0)); for (const s of [-1, 1]) { const ear = at(sph(.05, M(0xffffff, { r: .8 }), 8), -.1 + s * .05, 1.4, 0); ear.scale.set(.7, 2.2, .6); mt.add(ear); } mt.add(rod(c, [.25, .9, .1], [.6, .9, -.2], .015, M(0x111111), 5));
    for (let i = 0; i < 4; i++) { const cd = at(box(.12, .005, .17, M(i % 2 ? 0xffffff : 0xffebee, { r: .6 })), .25 + i * .05, .885, .25 - i * .03); cd.rotation.y = i * .3; mt.add(cd); } col(6.6, -4.4, .7);
    obj('hat', mt, [5.3, -3.5], '마술 모자', 1.5);
    /* 사라지는 상자(무대 위, 헛다리) · 외발자전거 · 큰 공 */
    const vb = vanishBox(c); vb.position.set(3.0, 0, 2.7); vb.rotation.y = Math.PI + .5; P.add(vb); col(3.0, 2.7, .8); obj('vanish', vb, [1.8, 1.4], '사라지는 상자', 1.6);
    const uni = new THREE.Group(); uni.position.set(5.4, 0, 3.0); P.add(uni); for (let i = 0; i < 3; i++) { const u = unicycle(c); u.position.set((i - 1) * .55, 0, 0); uni.add(u); } uni.add(at(box(2.0, .08, .3, M(0x6d4c41)), 0, 1.25, -.2)); for (const s of [-1, 1]) uni.add(at(box(.06, 1.3, .06, M(0x6d4c41)), s * .95, .65, -.2)); col(5.4, 3.0, .7); obj('unicycle', uni, [4.4, 1.6], '외발자전거', 1.6);
    for (const [x, z, rd] of [[-2.6, 3.6, .55], [-1.6, 4.4, .38]]) { const bb = bigBall(c, rd, '#1e88e5', '#ffeb3b'); bb.position.set(x, rd, z); S.add(bb); } col(-2.2, 4.0, .7);
    /* 조명 기둥(양쪽) */
    for (const s of [-1, 1]) { const sp = new THREE.Group(); sp.position.set(s * 7.5, 0, -6.4); S.add(sp); sp.add(at(cyl(.06, .08, 3.2, M(0x37474f), 8), 0, 1.6, 0)); const hd = at(cyl(.22, .3, .5, M(0x263238, { m: .4, r: .4 }), 12), 0, 3.3, 0); hd.rotation.x = 1.0; hd.rotation.z = -s * .6; sp.add(hd); col(s * 7.5, -6.4, .35); }
    /* 지붕 솔기 전구 + 벽 위 전구 고리 */
    const rb = [0xffeb3b, 0xff7043, 0x40c4ff, 0xff4081]; for (let i = 0; i < 8; i++) { const aa = i / 8 * Math.PI * 2 + Math.PI / 8; const p0 = [Math.sin(aa) * 1.8, 14.5, Math.cos(aa) * 1.8], p1 = [Math.sin(aa) * 12.4, 5.25, Math.cos(aa) * 12.4]; const bs2 = bulbString(c, p0, p1, 16, .25, rb); S.add(bs2.g); bs2.mats.forEach(m => m.emissiveIntensity = 1.5); }
    for (let i = 0; i < 48; i++) { const aa = i / 48 * Math.PI * 2; S.add(at(sph(.08, M(rb[i % 4], { e: rb[i % 4], ei: 1.4 }), 8), Math.sin(aa) * 12.8, 4.85, Math.cos(aa) * 12.8)); }
    for (const [x, y, z, cc] of [[-1.2, 13.4, .6, 0xff4081], [.9, 13.6, -.4, 0x40c4ff], [.2, 13.2, 1.1, 0xffeb3b]]) { S.add(at(sph(.32, M(cc, { r: .3 }), 12), x, y, z)); S.add(rod(c, [x, y - .32, z], [x + .1, y - 1.3, z + .1], .005, M(0xffffff), 3)); }
    /* 불빛 */
    const L0 = new THREE.PointLight(0xfff0d8, 14, 32, 1.15); L0.position.set(0, 11, 0); P.add(L0); for (let i = 0; i < 4; i++) { const aa = (i + .5) * Math.PI / 2; const L = new THREE.PointLight(0xffe0c0, 7, 16, 1.25); L.position.set(Math.sin(aa) * 7.5, 7, Math.cos(aa) * 7.5); P.add(L); } const LN = new THREE.PointLight(0xffe0c0, 6, 13, 1.25); LN.position.set(0, 5, -8.5); P.add(LN);
    for (const s of [-1, 1]) { const sl = new THREE.SpotLight(0xfff4d6, 40, 24, .38, .6, 1.2); sl.position.set(s * 7.5, 3.4, -6.4); sl.target.position.set(s * 1.0, 0, 1.0); P.add(sl); P.add(sl.target); }
    /* 바깥(대포를 타고 날아갈 때만 보여요) */
    buildOutside(c, r, X); P.add(X);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    curtain(a, sel) { if (sel) { a.wrongItem(); return; } a.toast('빨간 커튼을 젖히고 무대 뒤 마당으로…', 1200); a.goRoom(0); },
    program(a, sel) { if (sel) { a.wrongItem(); return; } a.done('program'); a.look('🎪 오늘의 순서판', programHTML() + '<p class="small">5번 ‘사라지는 상자’에서 사라진 사람이 바로 나예요! 7번은 뿅뿅 아저씨의 탈출 상자, 8번은 사람 대포예요.</p>', 'program'); },
    juggle(a, sel) {
      if (a.flag('gotKey')) { a.toast('저글링 상자는 비어 있어요.', 1300); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🤹 통통이 저글링 상자', intro: jugglePosterSVG(), answer: '13', max: 3, placeholder: '공은 모두 몇 개?',
        wrong: v => { const n = parseInt(String(v).replace(/[^0-9]/g, ''), 10); const T = { 19: '핀 6개까지 더했어요. 핀은 공이 아니에요! 공만 세어요.', 3: '빼지 말고 모두 더해요. 하늘의 공과 바구니 속 공을 모아요.', 85: '8과 5를 나란히 쓰지 말고 더해요.', 58: '5와 8을 나란히 쓰지 말고 더해요.', 8: '하늘의 공 8개만 셌어요. 바구니 속 공도 세어요.', 5: '바구니 속 공 5개만 셌어요. 하늘의 공도 세어요.', 6: '핀은 공이 아니에요!', 14: '거의 다 왔어요! 하늘의 공 8개에서 이어서, 바구니 속 공을 하나씩 짚으며 9, 10, … 하고 세어 봐요.', 12: '거의 다 왔어요! 하늘의 공 8개에서 이어서, 바구니 속 공을 하나씩 짚으며 9, 10, … 하고 세어 봐요.', 11: '거의 다 왔어요! 하늘의 공 8개에서 이어서, 바구니 속 공을 하나씩 짚으며 9, 10, … 하고 세어 봐요.' }; return T[n] || '하늘에 던진 공과 바구니 속 공을 모두 세어요. 8에 2를 더해 10을 만들고, 남은 3을 더해요.'; },
        ok: '딸깍! 상자가 열렸어요.', onSolve: () => { a.setFlag('gotKey'); a.done('juggle'); setTimeout(() => a.give('key', '상자 속에 커다란 열쇠가! 꼬리표: “뿅뿅 탈출 상자 — 통통이가 맡아 둠”'), 1200); } }); },
    panel(a, sel) {
      if (a.flag('mat')) { a.toast('광장에 ㉰ 매트를 펼쳤대요. 이제 대포에 타요!', 1600); return; }
      if (sel) { a.wrongItem(); return; }
      if (!a.flag('freed')) { a.toast('조종판에 “마술사 뿅뿅 전용” 딱지가 붙어 있어요. 화면이 잠겨 있어요.', 2000); return; }
      a.lock({ type: 'pick', title: '🎯 대포 조종판 — 에어 매트 고르기', intro: matIntroHTML(), items: MATS.map((m, i) => ({ k: m[0], n: m[1] + ' 매트', svg: matCard(i) })), need: ['m3'],
        ok: '삐빅! 무전기: “광장 여러분, ㉰ 매트를 펼쳐 주세요!” 멀리서 “네에!” 소리가 들려요.', onSolve: () => { a.setFlag('mat'); a.done('panel'); } }); },
    cannon(a, sel) {
      if (a.flag('launch')) return;
      if (!a.flag('freed')) { if (sel) { a.wrongItem(); return; } a.look('🎆 사람 대포', '<p>하늘을 향한 커다란 빨간 대포예요. 옆에 “★ 별똥별 사람 대포 ★”라고 쓰여 있어요. 포신 끝이 천막 꼭대기의 둥근 <b>하늘 창</b>을 똑바로 겨누고 있어요.</p><p class="small">대포는 마술사 뿅뿅 아저씨만 쏠 수 있대요. 아저씨는 어디 있을까요?</p>', 'cannonSeen'); return; }
      if (!a.flag('mat')) { if (sel) { a.wrongItem(); return; } a.toast('뿅뿅 아저씨: “먼저 대포 조종판에서 광장에 펼칠 에어 매트를 골라 줘!”', 2400); return; }
      if (!a.flag('helmetOn')) { if (sel !== 'helmet') { if (sel) { a.wrongItem(); return; } a.toast(a.has('helmet') ? '뿅뿅 아저씨: “반짝이 헬멧을 골라서 써야 해!”' : '뿅뿅 아저씨: “의상 마차의 반짝이 헬멧이 꼭 필요해!”', 2400); return; } a.take('helmet'); a.setFlag('helmetOn'); a.toast('반짝이 헬멧을 딸깍! 머리에 꼭 맞아요.', 1500); }
      a.lock({ type: 'quiz', title: '🪖 대포 타기 전 안전 약속', intro: '<p>뿅뿅 아저씨: “대포에 타기 전에 <b>안전 약속</b>을 확인하자!”</p>', qs: SAFE_QS,
        ok: '“좋아, 준비 끝! 대포 속으로 쏙 들어가자!”', onSolve: () => { a.setFlag('launch'); a.done('cannon'); const r = a.refsOf(1); if (r) r.flyT = 0; } }); },
    drum(a) { a.toast('둥! 둥! 북을 치니 천막 안에 소리가 쩌렁쩌렁 울려요.', 1800); },
    vanish(a) { a.look('🎩 사라지는 상자', vanishHTML(), 'vanish'); },
    unicycle(a) { a.toast('외발자전거 셋이 나란히! 바퀴가 하나라서 균형 잡기가 아주 어렵대요.', 2000); },
    mainflap(a) { a.toast('광장으로 나가는 문이 바깥에서 꽁꽁 묶여 있어요. 밖에서 사람들이 웅성웅성…', 2200); },
    ladder(a) { a.toast('줄타기 사다리예요. 너무 높아요! 줄타기는 서커스 단원만 해요.', 1800); },
    hat(a) { a.toast('마술 모자 속에서 토끼 인형이 빼꼼! 열쇠는 없어요.', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 1);
    const fr = a.flag('freed'); r.mag.g.visible = fr && r.flyT === undefined; if (fr) { const r1 = a.refsOf(0); if (r1) r1.magGone = true; r.mag.arms[1].rotation.x = -.5 + .25 * Math.sin(tt * 2); }
    r.trap.rotation.x = .12 * Math.sin(tt * .8); r.btnM.emissiveIntensity = a.flag('mat') ? .6 + .6 * Math.abs(Math.sin(tt * 4)) : .25;
    if (a.flag('launch') && r.flyT === undefined) r.flyT = 0;
    if (r.flyT !== undefined) flyFrame(dt, tt, a, r, live);
  },
};
/* ===================== 방 2 바깥: 천막 겉모습·광장·에어 매트·관객 + 사람 대포 비행 ===================== */
const MAT = { x: 0, z: 31, W: 7.5, D: 6, H: 1.1 };
const FAM = { x: -.2, z: 35.1 };
function shareMats(g, cache) { g.traverse(o => { if (!o.isMesh) return; const m = o.material, k = [m.color && m.color.getHex(), m.emissive && m.emissive.getHex(), m.emissiveIntensity].join('|'); if (!cache.has(k)) cache.set(k, m); o.material = cache.get(k); }); }
function fireworks(c) { const { THREE } = c; const tex = glowTex(c, '255,255,255'); const g = new THREE.Group(); const B = [];
  const spec = [[-7, 22, -3, 0xff5252], [6, 24, -1, 0x40c4ff], [0, 26.5, -5, 0xffeb3b], [-3, 24.5, 2, 0x69f0ae], [8, 21.5, -6, 0xe040fb], [-9, 25, -7, 0xffffff]];
  SEED = 5501; spec.forEach(([x, y, z, col], i) => { const n = 80; const pos = new Float32Array(n * 3); const vel = []; for (let k = 0; k < n; k++) { const u = rr() * 2 - 1, th = rr() * Math.PI * 2, s = Math.sqrt(1 - u * u); vel.push(new THREE.Vector3(s * Math.cos(th), u, s * Math.sin(th)).multiplyScalar(3.6 + rr() * 1.4)); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const m = new THREE.PointsMaterial({ color: col, size: 1.0, map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); const p = new THREE.Points(geo, m); p.position.set(x, y, z); p.visible = false; p.frustumCulled = false; g.add(p); B.push({ p, vel, t0: i * .5 }); });
  return { g, B }; }
function fwStep(F, e, live, a) { F.B.forEach((b, i) => { const t = e - b.t0; if (t < 0 || t > 2.8) { b.p.visible = false; return; } if (!b.p.visible && live) a.beep(70 + i * 7, .35, 'sawtooth', .05); b.p.visible = true; const at2 = b.p.geometry.attributes.position; const k = 1 - Math.exp(-2.4 * t); for (let j = 0; j < b.vel.length; j++) { const v = b.vel[j]; at2.setXYZ(j, v.x * k, v.y * k - .8 * t * t, v.z * k); } at2.needsUpdate = true; b.p.material.opacity = 1 - sm(t, 1.5, 2.8); }); }
function buildOutside(c, r, X) {
  const { THREE, M, box, cyl, sph, at } = c; const S2 = new THREE.Group();
  const sky = skySphere(c, starSkyTex(c, 2871), 62); sky.position.set(0, 0, 12); X.add(sky); const moon = moonSprite(c, 9); moon.position.set(30, 30, 44); X.add(moon);
  const hills = mountainRing(c, 57, 12, ['#16213a', '#0d1526'], 11, 1, ['rgba(30,50,40,.4)', 'rgba(20,40,30,.4)', 'rgba(40,60,50,.3)', 'rgba(25,45,35,.3)']); hills.position.set(0, 3.0, 12); X.add(hills); const town = townRing(c, 53, 9, 2891); town.position.set(0, 3.2, 12); X.add(town);
  SEED = 2901; const gr = new THREE.Mesh(new THREE.PlaneGeometry(130, 130), M(0xffffff, { r: .95, map: grassTex(c, [40, 40], [50, 80, 44]) })); gr.rotation.x = -Math.PI / 2; gr.position.set(0, -.03, 12); S2.add(gr);
  const pv = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), M(0xffffff, { r: .9, map: paveTex(c, [16, 12]) })); pv.rotation.x = -Math.PI / 2; pv.position.set(0, -.01, 30); S2.add(pv);
  /* 천막 겉 + 꼭대기 깃발 + 정문 */
  const ts = tentShell(c, false); ts.wallM.emissiveIntensity = .1; ts.roofM.emissiveIntensity = .07; X.add(ts.g);
  for (const s of [-1, 1]) { S2.add(at(cyl(.2, .22, 3.6, M(0xd32f2f, { r: .6 }), 10), s * TENT.PX, 14.8, 0)); S2.add(at(sph(.26, M(0xffd54f, { r: .3, m: .3 }), 10), s * TENT.PX, 16.8, 0)); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .65), M(s < 0 ? 0xffeb3b : 0x42a5f5, { r: .7, side: THREE.DoubleSide })); f.position.set(s * TENT.PX + .62, 16.3, 0); S2.add(f); }
  const ent = new THREE.Group(); ent.position.set(0, 0, 13.6); S2.add(ent); const gm = M(0xffc107, { r: .35, m: .35 }); for (const s of [-1, 1]) ent.add(at(box(.24, 4.2, .24, gm), s * 1.9, 2.1, 0)); ent.add(at(box(4.4, .7, .3, M(0x7b1fa2, { r: .6 })), 0, 4.4, 0)); const es = label(c, 4.0, .6, '★ 별똥별 서커스 ★', '#7b1fa2', '#ffeb3b', 28); es.position.set(0, 4.4, .16); ent.add(es); for (const s of [-1, 1]) ent.add(at(box(1.7, 3.8, .06, M(0xffffff, { r: .9, map: stripeTex(c, 2) })), s * .9, 1.9, -.05));
  const cache = new Map(); const eb = bulbString(c, [-2.1, 4.85, .2], [2.1, 4.85, .2], 12, 0, [0xffeb3b, 0xff7043]); eb.mats.forEach(m => m.emissiveIntensity = 1.6); ent.add(eb.g);
  /* 천막 꼭대기에서 땅으로 내려오는 전구 줄 */
  const rb = [0xffeb3b, 0xff7043, 0x40c4ff, 0x69f0ae, 0xff4081]; for (let i = 0; i < 10; i++) { const aa = i / 10 * Math.PI * 2 + .3; const p0 = [Math.sin(aa) * 1.9, 15.3, Math.cos(aa) * 1.9], p1 = [Math.sin(aa) * 24, .6, Math.cos(aa) * 24 + (Math.cos(aa) > 0 ? 6 : 0)]; const bs = bulbString(c, p0, p1, 28, 1.6, rb); bs.mats.forEach(m => m.emissiveIntensity = 1.6); shareMats(bs.g, cache); S2.add(bs.g); }
  /* 광장: 매표소·솜사탕 트럭·팝콘 수레·가로등·현수막 */
  const tb = ticketBooth(c); tb.position.set(-10.5, 0, 19.5); tb.rotation.y = .5; S2.add(tb); const ck = candyTruck(c); ck.position.set(11.5, 0, 22); ck.rotation.y = -.15; S2.add(ck); const pc = popcornCart(c); pc.position.set(-9.5, 0, 37); pc.rotation.y = 2.4; S2.add(pc);
  for (const [x, z] of [[-9, 17], [9, 17], [-13, 29], [13, 29], [-9, 42], [9, 42]]) { const lp = lampPost(c); lp.position.set(x, 0, z); S2.add(lp); }
  for (const [x, z] of [[-6, 29], [6, 29], [0, 37]]) { const L = new THREE.PointLight(0xffe6c0, 7, 13, 1.3); L.position.set(x, 4.5, z); X.add(L); }
  for (const s of [-1, 1]) S2.add(at(cyl(.08, .08, 5, M(0x5d4037), 8), s * 4.6, 2.5, 38.2)); const bn = label(c, 8.6, 1.2, '★ 사라졌던 꼬마 마술사의 귀환! ★', '#c62828', '#ffeb3b', 28); bn.position.set(0, 4.3, 38.2); bn.rotation.y = Math.PI; S2.add(bn);
  /* 에어 매트 */
  const am = airMat(c, MAT.W, MAT.D, MAT.H); am.g.position.set(MAT.x, 0, MAT.z); X.add(am.g); r.matTop = am.top;
  /* 관객: 매트를 둘러싼 두 줄 (남쪽 가족 자리·북쪽 길은 비워 둠) */
  const tops = [0xe57373, 0x64b5f6, 0x81c784, 0xffb74d, 0xba68c8, 0x4db6ac, 0xf06292, 0xa1887f, 0x90a4ae, 0xfff176], bots = [0x37474f, 0x5d4037, 0x283593, 0x424242, 0x6d4c41];
  r.crowd = []; SEED = 2911; let ci = 0; for (let row = 0; row < 2; row++) for (let k = 0; k < 18; k++) { const ph = (k + row * .5) / 18 * Math.PI * 2 + (rr() - .5) * .1; const x = MAT.x + Math.sin(ph) * (6.8 + row * 1.1), z = MAT.z + Math.cos(ph) * (5.6 + row * 1.1); if (z > MAT.z + 2.4 && Math.abs(x) < 5.4) continue; if (z < MAT.z - 3.5 && Math.abs(x) < 2.6) continue;
    const kid = rr() < .3; const p = person(c, { s: kid ? .72 : .95 + rr() * .1, top: tops[ci % tops.length], bot: bots[ci % bots.length], hair: rr() < .5 ? 0x3e2723 : 0x1c1815, bob: rr() < .3, pony: kid && rr() < .5 ? 0xff4081 : undefined }); p.g.position.set(x, 0, z); p.g.rotation.y = Math.atan2(MAT.x - x, MAT.z - z); if (ci % 3 === 0) { X.add(p.g); r.crowd.push(p); } else S2.add(p.g); ci++; }
  const fam = [[-1.5, 35.3, { top: 0xf48fb1, bot: 0x37474f, hair: 0x3e2723, bob: true }], [1.1, 35.5, { top: 0x1e88e5, bot: 0x424242, hair: 0x1c1815, glasses: true }], [-.2, 34.5, { s: .68, top: 0xffeb3b, skirt: 0xff7043, hair: 0x3e2723, pony: 0xe91e63 }]];
  r.family = fam.map(([x, z, o]) => { const p = person(c, o); p.g.position.set(x, 0, z); p.g.rotation.y = Math.atan2(MAT.x - x, MAT.z - z); X.add(p.g); return p; });
  const rm = ringmaster(c); rm.g.position.set(4.3, 0, 34.0); rm.g.rotation.y = Math.atan2(MAT.x - 4.3, MAT.z - 34.0); X.add(rm.g); const mg = new THREE.Mesh(new THREE.ConeGeometry(.13, .36, 14, 1, true), M(0xffffff, { r: .5, side: THREE.DoubleSide })); mg.rotation.x = -Math.PI / 2; mg.position.set(0, 1.57, .4); rm.inner.add(mg); rm.arms[1].rotation.x = -1.25; r.rm = rm;
  const cl = clownPerson(c); cl.g.position.set(-4.4, 0, 34.2); cl.g.rotation.y = Math.atan2(MAT.x + 4.4, MAT.z - 34.2); X.add(cl.g); r.clown = cl;
  const mt = magician(c); mt.g.scale.setScalar(2.2); mt.g.position.set(0, 11.2, 0); mt.g.rotation.y = 0; mt.g.visible = false; X.add(mt.g); r.magTop = mt; const glow = sprite(c, glowTex(c, '255,230,150'), 8, .7); glow.position.set(0, 16.6, -.8); glow.visible = false; X.add(glow); r.magGlow = glow; const mL = new THREE.PointLight(0xfff0c8, 0, 9, 1.2); mL.position.set(0, 17.6, 3.6); X.add(mL); r.magL = mL;
  const fw = fireworks(c); X.add(fw.g); r.fw = fw;
  X.add(flatten(c, S2)); X.visible = false; r.X = X;
  /* 화면 덮개(검정·하양)·꽃가루: 방 그룹에 바로 (바깥이 숨겨져 있어도 써야 하니까) */
  r.fade = fader(c); r.P.add(r.fade); r.tint = screenTint(c, 0xffffff); r.P.add(r.tint); r.conf = confetti(c, 180); r.P.add(r.conf.g);
}
/* 비행 길: 포신 속 → 포구 → 하늘 창 → 꼭대기 → 매트 (길이로 재서 높이에 따라 빠르기를 바꿈) */
function flyCurve(THREE) { const piv = new THREE.Vector3(CAN.X, CANNON.PIV_Y, CAN.Z + CANNON.PIV_Z), dir = new THREE.Vector3(0, Math.sin(CAN_ELEV), Math.cos(CAN_ELEV));
  const pts = [piv.clone().addScaledVector(dir, 1.0), piv.clone().addScaledVector(dir, CANNON.L - .7), new THREE.Vector3(0, TENT.TOP, 0), new THREE.Vector3(0, 19.2, 4.9), new THREE.Vector3(0, 21.0, 10.6), new THREE.Vector3(0, 19.0, 16.6), new THREE.Vector3(0, 13.4, 22.4), new THREE.Vector3(0, 6.6, 27.6), new THREE.Vector3(MAT.x, MAT.H + .8, MAT.z)];
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); curve.arcLengthDivisions = 800; return { curve, piv, dir, total: curve.getLength() }; }
const flySpeed = y => Math.sqrt(25 + 2 * 5.2 * Math.max(0, 21 - y));
const angTo = (a, b, w) => { const d = Math.atan2(Math.sin(b - a), Math.cos(b - a)); return a + d * w; };
function flyFrame(dt, tt, a, r, live) {
  const THREE = a.THREE, C = r.camR; if (!C) return;
  if (r.flyT === 0 && modalOn()) return;
  r.flyT += dt; const t = r.flyT;
  if (!r.fly) { r.fly = flyCurve(THREE); r.fs = 0; r.fv = 0; }
  heroesOf(r).forEach(h => h.visible = false);
  const F = r.fly, T0 = 4.7; let pos, yaw = Math.PI, pitch = CAN_ELEV, sqz = 0;
  if (t < .7) { /* 사다리 올라 대포 속으로 (화면이 어두워짐) */
    fadeTo(r, sm(t, 0, .6)); if (!r.mm0) { r.mm0 = 1; a.toast('사다리를 올라가 대포 속으로 쏘옥— 반짝이 헬멧 끈을 꼭 맸어요.', 2200); }
  } else if (t < T0) { /* 포신 속: 하늘 창이 열리고 카운트다운 */
    r.X.visible = true; pos = F.curve.getPointAt(0); fadeTo(r, 1 - sm(t, .8, 1.5));
    r.cap.position.y = TENT.TOP + 3.2 * sm(t, 1.6, 3.0); r.cap.position.x = 3.0 * sm(t, 2.3, 3.4);
    const msg = [[1.4, '뿅뿅 아저씨: “하늘 창, 열려라— 수리수리 마수리!” 동그란 구멍 너머로 별이 보여요.', 2000], [2.3, '셋!', 700], [3.0, '둘!', 700], [3.7, '하나!', 700], [4.4, '발사!!', 900]]; msg.forEach(([tm, s, d], i) => { if (t > tm && !r['mm' + (i + 1)]) { r['mm' + (i + 1)] = 1; a.toast(s, d); if (live) a.beep(i ? 520 + i * 90 : 330, .12, 'triangle', .06); } });
    if (live && t > 2.0 && t < 4.5) { const n = Math.floor(t * 12); if (r.drN !== n) { r.drN = n; a.beep(140 + (n % 2) * 20, .05, 'square', .025); } }
  } else if (r.fs < F.total - .001) { /* 펑! 날아가요 */
    const tf = t - T0;
    if (!r.boom) { r.boom = 1; if (live) { a.beep(55, .7, 'sawtooth', .14); a.beep(90, .4, 'square', .08); } confBurst(r.conf, F.curve.getPointAt(.06), 7, 6); a.toast('펑!!! 슈우우웅— 하늘 창을 지나 밤하늘로!', 2200); }
    const p0 = F.curve.getPointAt(r.fs / F.total); r.fv = Math.min(flySpeed(p0.y), 3 + 70 * tf); r.fs = Math.min(F.total, r.fs + r.fv * dt); const u = r.fs / F.total; pos = F.curve.getPointAt(u);
    const ah = F.curve.getPointAt(Math.min(1, (r.fs + 5) / F.total)); const w = sm(u, .3, .56); ah.y -= 4 * sm(u, .16, .34); const tg = ah.lerp(new THREE.Vector3(MAT.x, .6, MAT.z + 1.6), w); const d = tg.sub(pos); yaw = Math.atan2(-d.x, -d.z); pitch = clamp(Math.atan2(d.y, Math.hypot(d.x, d.z)), -1.25, 1.35);
    if (u > .5 && !r.m7) { r.m7 = 1; a.toast('와아— 천막 위를 날아요! 반짝이는 광장… 저기 파란 매트!', 2400); if (live) a.beep(880, .2, 'sine', .04); }
    if (r.fs >= F.total - .001) { r.landT = t; }
  }
  if (r.landT !== undefined) { /* 통! 착지 → 가족 → 천막 꼭대기 */
    const e = t - r.landT; pos = F.curve.getPointAt(1).clone();
    if (!r.land) { r.land = 1; r.yawL = r.yawS; r.pitL = r.pitS; if (live) a.beep(200, .25, 'sine', .1); confBurst(r.conf, new THREE.Vector3(MAT.x, 3, MAT.z), 6, 9); a.toast('통! 통! 에어 매트에 폭신하게 착지!', 1800); }
    pos.y += .6 * Math.exp(-2.6 * e) * Math.abs(Math.sin(e * 6.5)) - .25 * Math.exp(-6 * e); sqz = .3 * Math.exp(-4 * e) * Math.abs(Math.cos(e * 6.5));
    const yF = yawTo(FAM.x - pos.x, FAM.z - pos.z), pF = Math.atan2(1.15 - pos.y, Math.hypot(FAM.x - pos.x, FAM.z - pos.z)); const yT = yawTo(-pos.x, -pos.z), pT = Math.atan2(17.5 - pos.y, Math.hypot(pos.x, pos.z));
    const w2 = sm(e, .3, 1.5), w3 = sm(e, 4.2, 5.8); yaw = angTo(angTo(r.yawL, yF, w2), yT, w3); pitch = (r.pitL * (1 - w2) + pF * w2) * (1 - w3) + pT * w3;
    r.family.forEach((p, i) => { const k = Math.sin(tt * 7 + i); p.arms[1].rotation.z = 2.6 + .35 * k; p.arms[0].rotation.z = -(2.6 + .35 * Math.sin(tt * 7 + i + 1)); if (i === 2) p.g.position.y = Math.abs(Math.sin(tt * 8)) * .18; });
    const mv = e > 4.4; r.magTop.g.visible = r.magGlow.visible = mv; r.magTop.g.position.y = 11.2 + 2.9 * sm(e, 4.4, 5.4); r.magTop.arms[1].rotation.z = 2.5 + .4 * Math.sin(tt * 6); r.magTop.arms[0].rotation.z = -(2.3 + .3 * Math.sin(tt * 6 + 1)); r.magGlow.material.opacity = .6 * sm(e, 4.6, 5.6); r.magL.intensity = 14 * sm(e, 4.4, 5.2);
    fwStep(r.fw, e - 5.2, live, a);
    const msg = [[1.0, '링마스터: “여러분! 사라졌던 꼬마 마술사가 하늘을 날아 돌아왔습니다!” 짝짝짝짝!', 2800], [2.8, '엄마, 아빠, 동생이 달려와요. “우리 꼬마 마술사, 최고였어!”', 2600], [5.2, '천막 꼭대기 하늘 창에서 뿅뿅 아저씨가 쏙 나와 손을 흔들어요. 펑! 펑! 불꽃놀이!', 3200]]; msg.forEach(([tm, s, d], i) => { if (e > tm && !r['ml' + i]) { r['ml' + i] = 1; a.toast(s, d); } });
    fadeTo(r, sm(e, 8.6, 9.8)); if (e > 10.0 && !r.wonT) { r.wonT = 1; if (!(a.S && a.S.won)) a.win(); }
  }
  /* 관객 박수·팔 흔들기, 매트 찌그러짐, 꽃가루 */
  const cheer = !!r.boom; r.crowd.forEach((p, i) => { const k = Math.sin(tt * 6 + i * 1.7); p.arms[1].rotation.z = cheer ? 2.4 + .4 * k : .1; p.arms[0].rotation.z = cheer ? -(2.4 + .4 * Math.sin(tt * 6 + i)) : -.1; }); r.rm.arms[0].rotation.z = cheer ? -(2.2 + .3 * Math.sin(tt * 5)) : 0; r.clown.arms[1].rotation.z = cheer ? 2.5 + .5 * Math.sin(tt * 8) : .2; r.clown.arms[0].rotation.z = cheer ? -(2.5 + .5 * Math.sin(tt * 8 + 1)) : -.2;
  r.matTop.scale.y = 1 - sqz; confStep(r.conf, dt);
  const tb = r.boom && r.landT === undefined ? t - T0 : 9; tintUpdate(r.tint, C, tb < .7 ? 1 - sm(tb, 0, .7) : 0);
  /* 카메라 */
  if (!pos) return; if (r.yawS === undefined || t < T0) { r.yawS = yaw; r.pitS = pitch; } else { const kf = Math.min(1, dt * 7); r.yawS = angTo(r.yawS, yaw, kf); r.pitS += (pitch - r.pitS) * kf; }
  C.position.copy(pos); C.rotation.set(r.pitS, r.yawS, 0); r.cam = { x: pos.x, z: pos.z, y: pos.y, yaw: r.yawS, pitch: r.pitS }; if (r.fade) r.fade.position.copy(C.position);
}
function confBurst(cf, p, up, spread) { SEED = 4400 + Math.floor(p.z * 7 + p.y * 3) % 900; cf.g.visible = true; cf.P.forEach(o => { o.m.position.set(p.x + (rr() - .5) * .6, p.y + (rr() - .5) * .6, p.z + (rr() - .5) * .6); o.v.set((rr() - .5) * spread, up * (.5 + rr()), (rr() - .5) * spread); o.s = rr() * 6; }); }
function confStep(cf, dt) { if (!cf.g.visible) return; cf.P.forEach(o => { o.v.y -= 3.2 * dt; o.v.multiplyScalar(1 - Math.min(.5, 1.1 * dt)); if (o.v.y < -1.2) o.v.y = -1.2; o.m.position.addScaledVector(o.v, dt); o.s += dt * 5; o.m.rotation.set(o.s, o.s * .7, o.s * 1.3); }); }
/* ===================== 내보내기 ===================== */
export default {
  id: 'g1-circus-3d', title: '별똥별 서커스와 사라진 마술사', emoji: '🎪', subtitle: '1학년 · 수학 · 통합', grade: 1, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#140c24', panel: 'rgba(32,14,44,.93)', box1: '#c62828', box2: '#7b1fa2', line: 'rgba(255,213,79,.45)' },
  story: '<p>토요일 밤, 가족과 함께 <b>별똥별 서커스</b>를 보러 왔어요. 마술사 <b>뿅뿅 아저씨</b>가 외쳤어요. “사라지는 상자에 들어갈 꼬마 친구?” 손을 번쩍 든 내가 뽑혔어요!</p><p>상자 속에서 아저씨가 귓속말을 했어요. “뒤쪽 비밀 문으로 살금살금 나가서 <b>무대 뒤 마당</b>에서 기다려. 내가 데리러 갈게. 그다음엔 <b>사람 대포</b>를 타고 ‘짠!’ 다시 나타나는 거야.”</p><p>그런데 번쩍! 우르르 쾅! <b>정전</b>이에요. 아저씨는 오지 않고, 마당 구석 쇠사슬 상자에서는 <b>쿵! 쿵! 쿵!</b> 천막 벽에는 커다란 <b>그림자 거인</b>이 흔들흔들…</p><p>불을 켜고 뿅뿅 아저씨를 찾아 마술을 끝내요! 물건을 찾으면 소지품에서 <b>골라서</b> 써요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>펑! 천막 꼭대기 하늘 창으로 슝— 별하늘을 날아 광장의 파란 <b>에어 매트</b>에 통! 관객들이 모두 일어나 손뼉을 쳤어요. “사라졌던 꼬마 마술사가 돌아왔다!” 엄마, 아빠, 동생이 달려와 나를 꼭 안아 주었어요.</p><p>쇠사슬 상자 속 쿵쿵 소리는 탈출 마술을 연습하다 비밀 문이 끼어 갇힌 <b>뿅뿅 아저씨</b>였고, 그림자 거인은 등불 앞에서 바람에 흔들리던 <b>키다리 아저씨 옷</b>이었어요. 관객들은 정전도, 사라진 아이도 모두 <b>마술</b>인 줄 알았대요. 오늘 밤 피날레의 주인공은 바로 나! 🎪✨</p>',
  titles: ['🏆 별똥별 서커스 피날레 스타', '🎩 꼬마 마술사', '🤹 저글링 셈 박사', '🎪 서커스 손님'],
  items: {
    key: { n: '탈출 상자 열쇠', e: '🔑', d: '커다란 금빛 열쇠예요. 꼬리표: “뿅뿅 탈출 상자 — 통통이가 맡아 둠”' },
    helmet: { n: '반짝이 헬멧', e: '🪖', d: '별 스티커가 반짝반짝 붙은 사람 대포 헬멧. 대포를 타기 전에 꼭 써야 해요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
