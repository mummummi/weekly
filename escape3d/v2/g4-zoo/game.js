/* 4학년 「눈 오는 밤 동물원과 줄무늬 탈출범」 — 방 3개 (야행성 동물관 → 눈 내린 동물원 광장(허브) ↔ 사육사실·아기 동물 육아실, 광장과 사육사실은 자유롭게 오가기
   → 반달 쌤의 사파리 지프에 타서 내가 길을 안내하며 눈 덮인 겨울 사파리를 가로질러 정문 동물병원까지)
   12월 20일 토요일 밤 9시, 별빛 동물원 겨울밤 캠프. 야행성관에서 미션을 하던 중 “AI 카메라가 줄무늬 동물을 발견. 호랑이일 가능성 97%. 모든 문을 잠급니다.”
   무전기 속 사육사 반달 쌤이 길을 알려 줘요. 밖에선 눈이 펑펑, 어디선가 “어흥—”.
   야행성 동물관(25×6.4 m 별 천장 복도: 북쪽 유리 너머 동물 집 넷 — 수리부엉이 숲·과일박쥐 동굴·느림보 열대숲·사막여우 모래 언덕, 남쪽 개구리 연못):
     내 가방(무전기·손전등) → 화분 수레(match: 사막-선인장, 물 위-부레옥잠, 물속-검정말, 숲-참나무) → 서랍 속 미션 쪽지(🦉→🦇→🐒→🦊 동물 수)
     숨은 동물 세기: 부엉이 2(나무 구멍 속 눈), 박쥐 6(망고처럼 몸을 감싼 한 마리), 느림보 1(손전등으로 천장 덩굴에 거꾸로), 사막여우 3(굴속 귀) → 출구(number 2613)
   눈 내린 동물원 광장(36×26 m 밤 광장, 허브): 야행성관·맹수사(빈 운동장)·사육사실·기념품 가게·얼어붙은 분수·눈사람·갈대 연못·사파리 뒷문(동쪽 울타리 너머 겨울 사파리)
     눈 위 발자국(앞발 4·뒷발 3, 7 cm) + 동물 발자국 안내판 → AI 경보기(pick: 말레이맥) → 경보 낮춤
     도장대(고무 면 그림) → 사육사실 문(quiz: 도장을 찍으면 좌우가 바뀌어요 ③②④)
     갈대 연못: 🍼 따뜻한 우유병 → 아기 말레이맥 ‘수박이’ 등장(반전) → 🧺 이동장 → 🐾
     🪪 카드키 → 사파리 뒷문(경보가 낮아진 뒤) → 살아난 무전기가 있으면 반달 쌤 지프가 도착 → 지프(dir: ⬆⬆➡➡⬆➡, 곰 굴·늑대 쉼터·공사 중 얼음 다리 피하기)
   사육사실·육아실(16×11.2 m 나무 벽 방, 동쪽은 아기 동물 육아실): CCTV 6화면(호랑이 태백은 내실에서 쿨쿨), 화이트보드(달님 동물병원 검진·우유 일지), 체중계 기록지, 말레이맥 안내판,
     육아 사물함(text 21.36 = 85.2 − 63.84) → 🧺 이동장, 선반 🍼 빈 젖병 → 분유 제조기(dial: 3과 1/4 − 1과 2/4 − 1과 1/4 = 2/4 L, 2숟가락) → 따뜻한 우유병,
     구급함 🔋 + 꺼진 무전기 → 살아난 무전기(반달 쌤: 엄마 달님은 동물병원에), 열쇠 걸이 🪪 사파리 뒷문 카드키
   탈출: 지프 조수석에 앉아 눈 덮인 사파리 길(곰 굴 Zzz·따뜻한 바위 위 사자 가족=어흥의 주인·순록·나무다리·달 보며 우는 늑대) → 정문 동물병원 앞,
     수박이가 엄마 달님에게 달려가고 캠프 숙소의 친구들·선생님이 달려와요.
   반전: 줄무늬 탈출범 = 아기 말레이맥(아기 때만 줄무늬) · 사라진 느림보 = 천장에 거꾸로 · 어흥 = 사파리 사자 · 수박이는 엄마 냄새를 따라 나감.
   교과: 4-1 수학 평면도형의 이동(뒤집기), 4-2 수학 분수의 덧셈과 뺄셈(대분수), 소수의 덧셈과 뺄셈, 4-1 과학 식물의 생활, 동물 발자국·야행성 동물, 방위와 길 찾기, 동물원 관람 예절.
   엔진(kit.js·engine2.js)은 고치지 않아요. models: [] — 모두 기본 도형으로 지었어요. */
/* ---------- 공통 도우미 ---------- */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const TXTW = (g, s, x, y, size, col, maxW, al = 'center') => { let z = size; g.font = `${z}px Jua, sans-serif`; while (z > 8 && g.measureText && g.measureText(s).width > maxW) { z -= 1; g.font = `${z}px Jua, sans-serif`; } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const lines = (c, w, h, rows, bg = '#fffdf6', fg = '#333', size = 30, o = {}) => screen(c, w, h, 512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); if (o.border) { g.strokeStyle = o.border; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10); } const n = rows.length, lh = Math.min(size * 1.35, (H - 20) / n); rows.forEach((r, i) => { const [s, col, sz] = Array.isArray(r) ? r : [r, fg, size]; TXTW(g, s, W / 2, 10 + lh * (i + .5) + (H - 20 - lh * n) / 2, sz || size, col || fg, W - 30); }); }, o.extra || {});
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const redraw = (tex, draw) => { const cv = tex && tex.image; if (!cv || !cv.getContext) return; draw(cv.getContext('2d'), cv.width, cv.height); tex.needsUpdate = true; };
function rod(c, a, b, r, m, seg = 7, r2) { const { THREE } = c; const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const d = B.clone().sub(A); const L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r, r, L, seg), m); me.position.copy(A).add(B).multiplyScalar(.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return me; }
const glowTex = (c, rgb = '255,240,180') => c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(.35, `rgba(${rgb},.55)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
const angLerp = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;
let SEED = 7; const rr = () => { SEED = (SEED * 16807) % 2147483647; return (SEED - 1) / 2147483646; };
const sprite = (c, tex, s, op = 1, add = true) => { const { THREE } = c; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); sp.scale.set(s, s, 1); return sp; };
const shade = (rgb, v) => rgb.map(x => Math.max(0, Math.min(255, x + v | 0)));
const ell = (c, rx, ry, rz, m, s = 18) => { const e = c.sph(1, m, s); e.scale.set(rx, ry, rz); return e; };
const glassM = (c, col = 0xbfe6ff, op = .14) => { const m = c.M(col, { r: .1, t: true, op }); m.depthWrite = false; return m; };
const basicM = (c, col, o = {}) => new c.THREE.MeshBasicMaterial({ color: col, transparent: !!o.t || o.op !== undefined, opacity: o.op ?? 1, side: o.side ?? c.THREE.FrontSide, depthWrite: o.dw ?? !(o.t || o.op !== undefined), map: o.map || null, fog: false, blending: o.add ? c.THREE.AdditiveBlending : c.THREE.NormalBlending });
function plankTex(c, rep, base = [176, 124, 78], o = {}) {
  const n = o.n || 8, vert = !!o.vert;
  return c.ctex(256, 256, (g, w, h) => { const bw = (vert ? w : h) / n;
    for (let i = 0; i < n; i++) { const v = (rr() - .5) * 34; g.fillStyle = `rgb(${shade(base, v)})`; if (vert) g.fillRect(i * bw, 0, bw, h); else g.fillRect(0, i * bw, w, bw);
      g.strokeStyle = `rgba(${shade(base, -60)},.35)`; g.lineWidth = 1; for (let k = 0; k < 5; k++) { g.beginPath(); const o2 = i * bw + 3 + rr() * (bw - 6); if (vert) { g.moveTo(o2, 0); g.bezierCurveTo(o2 + 4, h * .3, o2 - 4, h * .6, o2 + 2, h); } else { g.moveTo(0, o2); g.bezierCurveTo(w * .3, o2 + 4, w * .6, o2 - 4, w, o2 + 2); } g.stroke(); }
      g.fillStyle = `rgba(${shade(base, -80)},.8)`; if (vert) g.fillRect(i * bw, 0, 2, h); else g.fillRect(0, i * bw, w, 2);
      if (!o.noJoint) { g.fillStyle = `rgba(${shade(base, -80)},.7)`; const j = rr() * (vert ? h : w); if (vert) g.fillRect(i * bw, j, bw, 2); else g.fillRect(j, i * bw, 2, bw); } }
  }, rep);
}
function noiseTex(c, rep, base, amp = 24, n = 2200, sz = 3) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${shade(base, (rr() - .5) * amp * 2)},.6)`; g.fillRect(rr() * w, rr() * h, 1 + rr() * sz, 1 + rr() * sz); } }, rep); }
function tileTex(c, rep, base = [220, 224, 228], line = 'rgba(90,100,110,.35)', n = 4) { return c.ctex(256, 256, (g, w, h) => { const s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = (rr() - .5) * 14; g.fillStyle = `rgb(${shade(base, v)})`; g.fillRect(i * s, j * s, s, s); } g.strokeStyle = line; g.lineWidth = 3; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); } }, rep); }
function person(c, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(o.s || 1); g.add(inner);
  const skin = M(o.skin ?? 0xf6d2b0, { r: .75 }), top = M(o.top ?? 0xe9e3d3, { r: .85, map: o.topMap || null }), bot = M(o.bot ?? 0x7b8fa6, { r: .85 }), hairM = M(o.hair ?? 0x1c1815, { r: .9 });
  let hip = .8;
  if (o.sit) { hip = .46; for (const k of [-1, 1]) { inner.add(at(box(.14, .14, .42, bot), k * .085, hip + .02, .2)); inner.add(at(box(.13, .44, .14, bot), k * .085, .24, .38)); inner.add(at(box(.15, .07, .22, M(o.shoe ?? 0x2b2b2b, { r: .6 })), k * .085, .035, .44)); } }
  else if (o.skirt) { inner.add(at(cyl(.17, .27, .46, M(o.skirt, { r: .85 }), 16), 0, .62, 0)); for (const k of [-1, 1]) { inner.add(at(box(.1, .42, .1, M(o.sock ?? 0xffffff, { r: .8 })), k * .085, .25, 0)); inner.add(at(box(.14, .08, .22, M(o.shoe ?? 0xe53935, { r: .6 })), k * .085, .04, .04)); } }
  else for (const k of [-1, 1]) { inner.add(at(box(.15, .74, .17, bot), k * .085, .45, 0)); inner.add(at(box(.16, .08, .25, M(o.shoe ?? 0xf5f5f5, { r: .6 })), k * .085, .04, .04)); }
  inner.add(at(cyl(.16, .21, .62, top, 16), 0, hip + .31, 0));
  if (o.coat) inner.add(at(cyl(.2, .26, .5, M(o.coat, { r: .85 }), 16), 0, hip + .22, 0));
  if (o.buttons) for (let i = 0; i < 3; i++) inner.add(at(sph(.022, M(0xffd54f, { r: .3, m: .4 }), 8), 0, hip + .2 + i * .14, .2 - i * .012));
  if (o.collar) { const cl = at(box(.12, .14, .03, M(o.collar, { r: .6 })), 0, hip + .54, .165); cl.rotation.z = Math.PI / 4; inner.add(cl); }
  if (o.scarf) { const sc = new THREE.Mesh(new THREE.TorusGeometry(.13, .05, 8, 16), M(o.scarf, { r: .9 })); sc.rotation.x = Math.PI / 2; sc.position.y = hip + .62; inner.add(sc); inner.add(at(box(.08, .25, .04, M(o.scarf, { r: .9 })), .07, hip + .48, .16)); }
  inner.add(at(cyl(.06, .06, .1, skin, 8), 0, hip + .66, 0));
  const head = new THREE.Group(); head.position.y = hip + .84; inner.add(head);
  head.add(sph(.17, skin, 18));
  const cap = new THREE.Mesh(new THREE.SphereGeometry(.179, 18, 10, 0, Math.PI * 2, 0, o.bob ? 1.75 : 1.25), hairM); cap.rotation.x = -.28; head.add(cap);
  if (o.bob) head.add(at(box(.38, .2, .2, hairM), 0, -.06, -.07));
  if (o.pony) { head.add(at(sph(.08, hairM, 10), 0, .06, -.2)); const pt = at(cyl(.05, .02, .26, hairM, 8), 0, -.08, -.26); pt.rotation.x = .3; head.add(pt); head.add(at(sph(.03, M(o.pony, { r: .6 }), 8), 0, .07, -.25)); }
  if (o.beanie) { head.add(at(new THREE.Mesh(new THREE.SphereGeometry(.185, 16, 8, 0, Math.PI * 2, 0, 1.3), M(o.beanie, { r: .95 })), 0, .03, -.005)); head.add(at(cyl(.186, .186, .06, M(o.beanieBand ?? 0xffffff, { r: .95 }), 16), 0, .04, 0)); head.add(at(sph(.055, M(o.beanieBand ?? 0xffffff, { r: .95 }), 8), 0, .2, -.02)); if (o.bearEars) for (const k of [-1, 1]) head.add(at(sph(.05, M(o.beanie, { r: .95 }), 8), k * .13, .16, 0)); }
  if (o.grey) { for (const k of [-1, 1]) head.add(at(sph(.07, M(0xdedede, { r: .9 }), 10), k * .15, -.02, -.02)); }
  if (o.beard) { const bm = M(o.beard, { r: .9 }); for (const k of [-1, 1]) { const ms = at(box(.09, .022, .025, bm), k * .045, -.06, .16); ms.rotation.z = k * -.25; head.add(ms); } }
  if (o.glasses) { const gm = M(0x3e2723, { r: .4 }); for (const k of [-1, 1]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.04, .007, 6, 16), gm); ring.position.set(k * .06, .005, .165); head.add(ring); } head.add(at(box(.04, .007, .007, gm), 0, .005, .17)); }
  if (o.headset) { const hm = M(0x263238, { r: .5 }); const band = new THREE.Mesh(new THREE.TorusGeometry(.18, .012, 6, 18, Math.PI), hm); band.position.y = .02; head.add(band); for (const k of [-1, 1]) head.add(at(cyl(.05, .05, .04, hm, 12), k * .18, 0, 0).rotateZ(Math.PI / 2)); head.add(rod(c, [.18, -.02, .03], [.07, -.08, .15], .008, hm, 4)); }
  for (const k of [-1, 1]) head.add(at(sph(.022, M(0x212121, { r: .4 }), 8), k * .06, 0, .155));
  for (const k of [-1, 1]) head.add(at(sph(.024, M(0xff9e80, { r: .9 }), 8), k * .1, -.05, .13));
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(.035, .01, 6, 10, Math.PI), M(0xb71c1c)); mouth.position.set(0, -.075, .155); mouth.rotation.z = Math.PI; head.add(mouth);
  const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .23, hip + .56, 0); inner.add(p); p.add(at(box(.1, .5, .11, o.sleeve ? M(o.sleeve, { r: .85 }) : top), 0, -.24, 0)); p.add(at(sph(.055, skin, 10), 0, -.51, 0)); return p; });
  if (c.dress) c.dress(inner); return { g, arms, head, mouth, inner };
}
function hexa(c, P, m) { const { THREE } = c; const g = new THREE.BoxGeometry(1, 1, 1); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = (p.getX(i) > 0 ? 'p' : 'n') + (p.getY(i) > 0 ? 'p' : 'n') + (p.getZ(i) > 0 ? 'p' : 'n'); const q = P[k]; p.setXYZ(i, q[0], q[1], q[2]); }
  g.computeVertexNormals(); return new THREE.Mesh(g, m); }
/* 움직이지 않는 메시를 재질별로 합쳐 그리기 횟수를 줄여요 */
function flatten(c, root, skip) {
  const { THREE } = c; root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const byMat = new Map(), keep = []; const skipSet = new Set(skip || []);
  (function walk(o) { for (const ch of o.children) { if (skipSet.has(ch)) { keep.push(ch); continue; } if (ch.isMesh && !Array.isArray(ch.material) && !ch.material.vertexColors && !ch.isInstancedMesh && !ch.isSkinnedMesh && ch.geometry && ch.geometry.attributes.position) { const mt = ch.material, key = [mt.uuid].join('|'); if (!byMat.has(key)) byMat.set(key, []); byMat.get(key).push(ch); } else if (ch.isMesh || ch.isSprite || ch.isLight || ch.isPoints || ch.isLine) { keep.push(ch); continue; } walk(ch); } })(root);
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
const hitBox = (c, w, h, d, y) => { const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); m.position.y = y ?? h / 2; return m; };
/* obj용 그룹: 장면(방 그룹)에 바로, 세계 좌표로 — 반짝이가 제자리에 떠요 */
function hotspot(c, id, x, z, w, h, d, pt, lab, range = 1.8, y) { const g = new c.THREE.Group(); g.position.set(x, 0, z); g.add(hitBox(c, w, h, d, y)); c.scene.add(g); c.obj(id, g, pt, lab, range); return g; }
const modalOn = () => { try { const m = document.getElementById('modal'); return !!(m && m.classList.contains('on')); } catch (e) { return false; } };
function skySphere(c, tex, r = 56) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; return m; }
function starSkyTex(c, seed = 2801, cols = ['#050a1e', '#0d1840', '#25305e', '#1a2038', '#0c0e18']) { SEED = seed; return c.ctex(2048, 1024, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, cols[0]); gr.addColorStop(.36, cols[1]); gr.addColorStop(.5, cols[2]); gr.addColorStop(.53, cols[3]); gr.addColorStop(1, cols[4]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) { const y = Math.pow(rr(), 1.25) * h * .49, x = rr() * w, s = rr() < .06 ? 2.2 : rr() < .3 ? 1.4 : .9; g.fillStyle = `rgba(${rr() < .2 ? '255,236,190' : '235,240,255'},${.3 + rr() * .6})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); } }); }
function moonSprite(c, s = 7) { const { THREE } = c; const t = c.ctex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(128, 128, 30, 128, 128, 128); gr.addColorStop(0, 'rgba(255,250,220,.55)'); gr.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(128, 128, 44, 0, 7); g.fill(); g.fillStyle = 'rgba(200,195,170,.5)'; for (const [x, y, r] of [[112, 116, 9], [140, 140, 7], [134, 108, 5], [118, 146, 5]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); sp.scale.set(s, s, 1); sp.renderOrder = -1; return sp; }
function mountainRing(c, r, hgt, cols, seed, dots = ['rgba(60,80,90,.35)', 'rgba(90,110,120,.3)', 'rgba(40,60,70,.3)', 'rgba(110,130,140,.3)']) {
  const { THREE } = c; SEED = seed;
  const tex = c.ctex(2048, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const N = 90; const pts = []; for (let i = 0; i <= N; i++) { const x = i / N * w; const y = h * (.28 + .32 * Math.abs(Math.sin(i * .37 + seed)) + .14 * Math.sin(i * 1.3 + seed * 2) + .06 * rr()); pts.push([x, y]); } pts[N][1] = pts[0][1];
    const gr = g.createLinearGradient(0, 0, 0, h); cols.forEach((cc, i) => gr.addColorStop(i / (cols.length - 1), cc)); g.fillStyle = gr; g.beginPath(); g.moveTo(0, h); pts.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(w, h); g.closePath(); g.fill();
    for (let i = 0; i < 700; i++) { const x = rr() * w; const k = Math.min(N, Math.round(x / w * N)); const top = pts[k][1]; const y = top + 6 + rr() * (h - top); g.fillStyle = dots[i % 4]; g.beginPath(); g.arc(x, y, 2 + rr() * 5, 0, 7); g.fill(); } });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, hgt, 64, 1, true), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.BackSide, depthWrite: false, fog: false }));
  m.renderOrder = -1; return m;
}
function snowTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#eef3f8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${rr() < .5 ? '170,190,210' : '255,255,255'},${.15 + rr() * .3})`; g.fillRect(rr() * w, rr() * h, 2, 2); } for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(190,205,222,.18)'; g.beginPath(); g.ellipse(rr() * w, rr() * h, 20 + rr() * 30, 6 + rr() * 8, rr() * 3, 0, 7); g.fill(); } }, rep); }
function snowPine(c, h, gm, sm2) { const { THREE, M, cyl, at } = c; if (c.nat) return c.nat.pine(h, gm || M(0x2a4f3a, { r: .85 }), sm2 || M(0xf1f6fa, { r: .7 }), M(0x4e342e, { r: .9 })); const g = new THREE.Group(); g.add(at(cyl(h * .03, h * .05, h * .3, M(0x4e342e, { r: .9 }), 6), 0, h * .15, 0)); gm = gm || M(0x2a4f3a, { r: .85 }); sm2 = sm2 || M(0xf1f6fa, { r: .7 });
  for (let i = 0; i < 4; i++) { const r = h * (.3 - i * .06), y = h * (.25 + i * .18); const cn = new THREE.Mesh(new THREE.ConeGeometry(r, h * .3, 9), gm); cn.position.y = y + h * .15; g.add(cn); const sn = new THREE.Mesh(new THREE.ConeGeometry(r * .82, h * .12, 9), sm2); sn.position.y = y + h * .24; g.add(sn); } return g; }
function bareTree(c, h, m, seed = 1) { const { THREE } = c; const g = new THREE.Group(); SEED = seed; const grow = (p, dir, len, r, d) => { const q = [p[0] + dir[0] * len, p[1] + dir[1] * len, p[2] + dir[2] * len]; g.add(rod(c, p, q, r * .7, m, 5, r)); if (d < 3) for (let k = 0; k < 2 + (d < 1 ? 1 : 0); k++) { const a = rr() * 6.28, t = .5 + rr() * .5; const nd = [dir[0] * .5 + Math.cos(a) * t, dir[1] * .7 + .3, dir[2] * .5 + Math.sin(a) * t]; const l = Math.hypot(...nd); grow(q, nd.map(v => v / l), len * .62, r * .62, d + 1); } }; grow([0, 0, 0], [0, 1, 0], h * .42, h * .035, 0); return g; }
function boulder(c, s, m, seed = 1) { if (c.nat) return c.nat.rock(s, m, seed); const { THREE } = c; const nz3 = (x, y, z) => Math.sin(x * 1.7 + y * .3) * Math.cos(z * 1.3 - x * .4) * .5 + Math.sin(y * 2.3 + z * .9) * .3 + Math.sin(x * 3.1 - z * 2.7 + y) * .2; const geo = new THREE.IcosahedronGeometry(s, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 1 + .22 * nz3(x * 3 + seed, y * 3, z * 3 - seed); p.setXYZ(i, x * k, y * k * .75, z * k); } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); }
function railing(c, len, h, m, n) { const { THREE, box, at } = c; const g = new THREE.Group(); g.add(at(box(len, .07, .08, m), 0, h, 0)); const k = n || Math.max(2, Math.round(len / .35)); for (let i = 0; i <= k; i++) g.add(at(box(.04, h, .04, m), -len / 2 + len * i / k, h / 2, 0)); return g; }
const SV = (vb, w, inner, bg = '#fffdf6') => `<svg viewBox="${vb}" width="${w}" style="max-width:100%;display:block;margin:6px auto;background:${bg};border-radius:10px">${inner}</svg>`;
const T = (x, y, s, size = 16, col = '#333', o = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${col}" text-anchor="middle" font-family="Jua, sans-serif" ${o}>${s}</text>`;
/* 3인칭 캐릭터 찾기 · 탈 것 카메라 */
function heroesOf(r) { const sc = r.P && r.P.parent; if (!sc || !sc.isScene) return []; if (!r._hs) r._hs = sc.children.filter(o => o.isGroup && (o.userData.legs || (o.children[0] && o.children[0].material && o.children[0].material.alphaTest > 0))); return r._hs; }
function hideHeroes(r) { for (const h of heroesOf(r)) h.visible = false; }
function fader(c) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.visible = false; return m; }
function fadeTo(r, op, col) { const f = r.fade; if (!f) return; if (col !== undefined) f.material.color.setHex(col); f.material.opacity = op; f.visible = op > .01; if (r.camR) f.position.copy(r.camR.position); }
/* 내리는 눈 */
function snowfall(c, n, w, h, d, size = .09) { const { THREE } = c; const pos = new Float32Array(n * 3); SEED = 991; for (let i = 0; i < n; i++) { pos[i * 3] = (rr() - .5) * w; pos[i * 3 + 1] = rr() * h; pos[i * 3 + 2] = (rr() - .5) * d; } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const tex = glowTex(c, '255,255,255'); const p = new THREE.Points(geo, new THREE.PointsMaterial({ size, map: tex, transparent: true, depthWrite: false, opacity: .9, color: 0xffffff })); p.userData = { w, h, d }; p.frustumCulled = false; return p; }
function snowStep(p, dt, tt) { const a = p.geometry.attributes.position, { w, h, d } = p.userData; for (let i = 0; i < a.count; i++) { let y = a.getY(i) - dt * (.55 + (i % 7) * .06); let x = a.getX(i) + Math.sin(tt * .7 + i) * dt * .15; if (y < 0) { y += h; } if (x > w / 2) x -= w; if (x < -w / 2) x += w; a.setY(i, y); a.setX(i, x); } a.needsUpdate = true; }
/* ===================== A29 모델: 동물·사람·지프 (앞쪽 = +z) ===================== */
function eyeGlow(c, col = 0xfff59d, r = .025) { return c.sph(r, basicM(c, col), 8); }
/* 아기 말레이맥 — 수박 같은 줄무늬·점무늬 */
function tapirTex(c) { return c.ctex(256, 128, (g, w, h) => { g.fillStyle = '#5a3a2a'; g.fillRect(0, 0, w, h); SEED = 2901; for (let i = 0; i < 9; i++) { const y = 20 + i * 10; g.strokeStyle = 'rgba(245,235,215,.92)'; g.lineWidth = 3; g.setLineDash([10 + rr() * 22, 5 + rr() * 6]); g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x * .05 + i) * 2.5); g.stroke(); } g.setLineDash([]); for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(245,235,215,.9)'; g.beginPath(); g.ellipse(rr() * w, 12 + rr() * (h - 24), 2 + rr() * 2.5, 1.5 + rr() * 1.5, 0, 0, 7); g.fill(); } g.fillStyle = 'rgba(40,25,18,.5)'; g.fillRect(0, h * .82, w, h * .18); }); }
function tapirBabyOld(c, tex) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const bm = M(0xffffff, { r: .85, map: tex }), dk = M(0x3b2519, { r: .8 }), wh = M(0xf3e9d6, { r: .8 });
  const body = ell(c, .2, .19, .34, bm); body.position.set(0, .37, 0); g.add(body);
  const head = new THREE.Group(); head.position.set(0, .44, .34); g.add(head); const hd = ell(c, .12, .12, .15, bm); head.add(hd);
  const snout = rod(c, [0, -.02, .12], [0, -.08, .25], .045, dk, 10, .055); head.add(snout);
  for (const k of [-1, 1]) { const ear = ell(c, .045, .055, .02, dk); ear.position.set(k * .09, .1, -.03); head.add(ear); const rim = new THREE.Mesh(new THREE.TorusGeometry(.045, .008, 5, 12), wh); rim.position.copy(ear.position); rim.scale.y = 1.2; head.add(rim); head.add(at(c.sph(.016, M(0x111111, { r: .3 }), 8), k * .085, .03, .1)); }
  const legs = []; for (const [x, z] of [[-.11, .2], [.11, .2], [-.11, -.2], [.11, -.2]]) { const l = new THREE.Group(); l.position.set(x, .3, z); g.add(l); l.add(at(cyl(.045, .04, .3, dk, 8), 0, -.15, 0)); legs.push(l); }
  g.add(at(c.sph(.03, dk, 6), 0, .42, -.34));
  g.userData = { legs, head }; return g; }
function tapirAdultOld(c) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const bk = M(0x1d1a1a, { r: .7 }), wh = M(0xeeeae2, { r: .75 });
  g.add(at(ell(c, .42, .42, .78, bk), 0, .82, 0)); g.add(at(ell(c, .435, .435, .36, wh), 0, .83, -.12));
  const head = new THREE.Group(); head.position.set(0, .9, .78); g.add(head); head.add(ell(c, .22, .24, .3, bk)); head.add(rod(c, [0, -.06, .25], [0, -.2, .48], .07, bk, 10, .1));
  for (const k of [-1, 1]) { const ear = ell(c, .08, .1, .03, bk); ear.position.set(k * .17, .2, -.05); head.add(ear); const rim = new THREE.Mesh(new THREE.TorusGeometry(.08, .014, 5, 12), wh); rim.position.copy(ear.position); rim.scale.y = 1.2; head.add(rim); }
  for (const [x, z] of [[-.24, .45], [.24, .45], [-.24, -.45], [.24, -.45]]) g.add(at(cyl(.1, .09, .6, bk, 8), x, .3, z)); g.userData = { head }; return g; }
/* 사자 (엎드림) */
/* 블렌더로 만든 동물 모델을 써요 (없으면 예전 도형 모델). head 노드는 고개 움직임, eyeL/eyeR 자리에 밤눈 빛을 달아요. */
function glbAnimal(c, name, scale, eyeCol, eyeR = .02) { const m = c.MD && c.MD(name); if (!m) return null; const g = new c.THREE.Group(); m.scale.setScalar(scale); g.add(m); const head = c.byName(m, 'head') || m; if (eyeCol != null) for (const n of ['eyeL', 'eyeR']) { const e = c.byName(m, n); if (e) e.add(eyeGlow(c, eyeCol, eyeR / scale)); } g.userData = { head, glb: 1 }; return g; }
function lion(c, male, o = {}) { return glbAnimal(c, male ? 'lion' : 'lionF', .98, 0xc6ff70, .016) || lionOld(c, male, o); }
function lionOld(c, male, o = {}) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const fur = M(o.col ?? 0xc8a064, { r: .85 }), mane = M(0x7a4a22, { r: .95 }), dk = M(0x2b1d14, { r: .7 });
  g.add(at(ell(c, .38, .3, .75, fur), 0, .32, 0)); for (const k of [-1, 1]) { g.add(at(ell(c, .09, .07, .3, fur), k * .2, .08, .62)); g.add(at(ell(c, .12, .1, .26, fur), k * .26, .14, -.45)); }
  const head = new THREE.Group(); head.position.set(0, .62, .75); g.add(head); if (male) { const mn = new THREE.Mesh(new THREE.IcosahedronGeometry(.36, 1), mane); mn.scale.set(1, 1, .8); mn.position.z = -.06; head.add(mn); }
  head.add(ell(c, .2, .2, .22, fur)); head.add(at(ell(c, .11, .08, .1, M(0xe0c290, { r: .8 })), 0, -.07, .17)); head.add(at(c.sph(.03, dk, 6), 0, -.02, .25)); for (const k of [-1, 1]) { head.add(at(c.sph(.05, fur, 8), k * .14, .16, -.02)); const e = eyeGlow(c, 0xc6ff70, .022); e.position.set(k * .075, .05, .19); head.add(e); }
  const tail = rod(c, [0, .3, -.7], [.35, .05, -1.2], .03, fur, 5); g.add(tail); g.add(at(c.sph(.06, mane, 6), .37, .05, -1.22)); g.userData = { head }; return g; }
/* 늑대 (앉아서 우우—) */
function wolfOld(c) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const fur = M(0x8d939c, { r: .9 }), lt = M(0xd5d9de, { r: .9 });
  const body = ell(c, .2, .24, .42, fur); body.position.set(0, .48, -.05); body.rotation.x = -.6; g.add(body); g.add(at(ell(c, .14, .2, .14, lt), 0, .58, .18));
  for (const k of [-1, 1]) { g.add(at(cyl(.04, .035, .45, fur, 6), k * .1, .22, .2)); g.add(at(ell(c, .1, .12, .22, fur), k * .14, .16, -.22)); }
  const head = new THREE.Group(); head.position.set(0, .9, .18); head.rotation.x = -.75; g.add(head); head.add(ell(c, .12, .12, .14, fur)); const sn = new THREE.Mesh(new THREE.ConeGeometry(.07, .22, 8), lt); sn.rotation.x = Math.PI / 2; sn.position.z = .17; head.add(sn); for (const k of [-1, 1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(.04, .1, 4), fur); ear.position.set(k * .06, .12, -.02); head.add(ear); }
  const tail = rod(c, [0, .3, -.4], [0, .06, -.75], .05, fur, 6, .03); g.add(tail); g.userData = { head }; return g; }
/* 수리부엉이 */
function owlOld(c, s = 1) { const { THREE, M, at } = c; const g = new THREE.Group(); const br = M(0x7a5a3a, { r: .9 }), face = M(0xc9a77a, { r: .9 });
  g.add(at(ell(c, .16 * s, .24 * s, .15 * s, br), 0, .24 * s, 0)); const fc = ell(c, .13 * s, .12 * s, .05 * s, face); fc.position.set(0, .36 * s, .1 * s); g.add(fc);
  for (const k of [-1, 1]) { const e = c.sph(.035 * s, M(0xffb300, { e: 0xff8f00, ei: 1.2 }), 10); e.position.set(k * .055 * s, .38 * s, .14 * s); g.add(e); g.add(at(c.sph(.016 * s, M(0x111111), 6), k * .055 * s, .38 * s, .17 * s)); const tuft = new THREE.Mesh(new THREE.ConeGeometry(.03 * s, .1 * s, 4), br); tuft.position.set(k * .09 * s, .5 * s, 0); tuft.rotation.z = -k * .4; g.add(tuft); }
  const bk = new THREE.Mesh(new THREE.ConeGeometry(.018 * s, .05 * s, 5), M(0x3e2723)); bk.rotation.x = Math.PI / 2 + .5; bk.position.set(0, .33 * s, .15 * s); g.add(bk); return g; }
/* 과일박쥐 (거꾸로) */
function batOld(c, wrapped) { const { THREE, M, at } = c; const g = new THREE.Group(); const bm = M(wrapped ? 0x8d5a2b : 0x3a2a22, { r: .8 }), wm = M(0x241a16, { r: .85 });
  g.add(at(ell(c, .07, .13, .07, bm), 0, -.15, 0)); for (const k of [-1, 1]) { const w = ell(c, .05, .16, .09, wm); w.position.set(k * .05, -.16, .02); w.rotation.z = k * .15; g.add(w); }
  if (!wrapped) { const hd = ell(c, .05, .055, .06, M(0x6d4c41, { r: .8 })); hd.position.set(0, -.32, .02); g.add(hd); for (const k of [-1, 1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(.018, .05, 4), wm); ear.position.set(k * .03, -.37, 0); ear.rotation.z = Math.PI; g.add(ear); g.add(at(eyeGlow(c, 0xffe082, .008), k * .02, -.32, .07)); } }
  g.add(rod(c, [-.02, -.02, 0], [-.02, .04, 0], .006, wm, 4)); g.add(rod(c, [.02, -.02, 0], [.02, .04, 0], .006, wm, 4)); return g; }
/* 슬로로리스 (거꾸로 매달림) */
function lorisOld(c) { const { THREE, M, at } = c; const g = new THREE.Group(); const fur = M(0xa18262, { r: .9 }), dk = M(0x4e342e, { r: .9 });
  g.add(at(ell(c, .1, .13, .09, fur), 0, -.16, 0)); const hd = ell(c, .08, .075, .075, fur); hd.position.set(0, -.31, .03); g.add(hd);
  for (const k of [-1, 1]) { g.add(at(ell(c, .03, .035, .01, dk), k * .03, -.32, .1)); const e = c.sph(.02, M(0xffcc80, { e: 0xffa040, ei: 1.4 }), 8); e.position.set(k * .03, -.32, .1); g.add(e); g.add(rod(c, [k * .07, -.1, .02], [k * .05, .03, 0], .02, fur, 5)); g.add(rod(c, [k * .06, -.24, .0], [k * .1, .03, -.02], .02, fur, 5)); } return g; }
/* 사막여우 */
function fennecOld(c, earsOnly) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const fur = M(0xe8d2a8, { r: .9 }), inner = M(0xf2b8a0, { r: .9 });
  const hd = new THREE.Group(); hd.position.set(0, .3, .2); g.add(hd); if (!earsOnly) { hd.add(ell(c, .08, .075, .08, fur)); const sn = new THREE.Mesh(new THREE.ConeGeometry(.04, .1, 8), fur); sn.rotation.x = Math.PI / 2; sn.position.z = .1; hd.add(sn); hd.add(at(c.sph(.012, M(0x111111), 6), 0, 0, .15)); for (const k of [-1, 1]) hd.add(at(eyeGlow(c, 0xffd54f, .014), k * .035, .025, .07)); }
  for (const k of [-1, 1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(.06, .2, 3), fur); ear.position.set(k * .07, .15, -.01); ear.rotation.z = -k * .35; ear.scale.z = .45; hd.add(ear); const ie = new THREE.Mesh(new THREE.ConeGeometry(.04, .15, 3), inner); ie.position.set(k * .068, .14, .012); ie.rotation.z = -k * .35; ie.scale.z = .3; hd.add(ie); }
  if (!earsOnly) { g.add(at(ell(c, .09, .1, .17, fur), 0, .2, 0)); for (const [x, z] of [[-.05, .1], [.05, .1], [-.05, -.1], [.05, -.1]]) g.add(at(cyl(.018, .016, .14, fur, 6), x, .07, z)); g.add(rod(c, [0, .18, -.15], [0, .1, -.32], .045, fur, 6, .025)); } return g; }
function frogOld(c) { const { THREE, M, at } = c; const g = new THREE.Group(); const gm = M(0x6abf4b, { r: .5 }); g.add(at(ell(c, .06, .035, .07, gm), 0, .03, 0)); for (const k of [-1, 1]) { g.add(at(c.sph(.022, gm, 8), k * .03, .06, .04)); g.add(at(c.sph(.012, M(0x111111), 6), k * .032, .068, .055)); } return g; }
function reindeerOld(c) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const fur = M(0x7a5c45, { r: .9 }), lt = M(0xe6dccd, { r: .9 }), ant = M(0xc8b49a, { r: .7 });
  g.add(at(ell(c, .28, .3, .6, fur), 0, 1.05, 0)); g.add(at(ell(c, .2, .22, .2, lt), 0, 1.05, .45)); for (const [x, z] of [[-.15, .4], [.15, .4], [-.15, -.4], [.15, -.4]]) g.add(at(cyl(.05, .04, .85, fur, 6), x, .45, z));
  const neck = rod(c, [0, 1.15, .45], [0, 1.6, .75], .1, fur, 8); g.add(neck); const hd = new THREE.Group(); hd.position.set(0, 1.62, .82); g.add(hd); hd.add(ell(c, .1, .11, .2, fur)); hd.add(at(c.sph(.03, M(0x222222), 6), 0, -.03, .2));
  for (const k of [-1, 1]) { const a0 = [k * .06, .08, -.05], a1 = [k * .25, .45, -.15], a2 = [k * .2, .7, .05]; hd.add(rod(c, a0, a1, .02, ant, 5)); hd.add(rod(c, a1, a2, .018, ant, 5)); hd.add(rod(c, a1, [k * .4, .55, -.1], .015, ant, 5)); hd.add(rod(c, [k * .12, .22, -.08], [k * .1, .3, .1], .015, ant, 5)); } g.userData = { head: hd }; return g; }
/* 블렌더 모델 (없으면 예전 도형) */
function tapirBaby(c, tex) { const g = glbAnimal(c, 'tapirBaby', 1, null); if (!g) return tapirBabyOld(c, tex); g.userData.legs = [0, 1, 2, 3].map(k => c.byName(g, 'leg' + k) || new c.THREE.Object3D()); return g; }
function tapirAdult(c) { return glbAnimal(c, 'tapir', 1, null) || tapirAdultOld(c); }
function wolf(c, calm) { return glbAnimal(c, calm ? 'wolf2' : 'wolf', 1.1, calm ? 0xfff59d : null, .012) || wolfOld(c); }
function owl(c, s = 1) { return glbAnimal(c, 'owl', s * .95, null) || owlOld(c, s); }
function bat(c, wrapped) { return glbAnimal(c, wrapped ? 'batW' : 'bat', 1, wrapped ? null : 0xffe082, .008) || batOld(c, wrapped); }
function loris(c) { return glbAnimal(c, 'loris', 1, 0xffa040, .012) || lorisOld(c); }
function fennec(c, earsOnly) { return glbAnimal(c, earsOnly ? 'fennecEars' : 'fennec', 1, earsOnly ? null : 0xffd54f, .014) || fennecOld(c, earsOnly); }
function frog(c) { return glbAnimal(c, 'frog', 1, null) || frogOld(c); }
function reindeer(c) { return glbAnimal(c, 'reindeer', 1, null) || reindeerOld(c); }
/* 사파리 지프 (왼쪽 운전석) — 바닥 y=0, 앞 +z */
function safariJeep(c) { const m = c.MD && c.MD('jeep'); if (!m) return safariJeepOld(c); const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(m); const lamps = [];
  for (const k of [-1, 1]) { const l = at(cyl(.13, .13, .03, M(0xfff8e1, { e: 0xfff3c4, ei: 2 }), 18), k * .7, .98, 2.05); l.rotation.x = Math.PI / 2; g.add(l); lamps.push(l); }
  const gl = at(c.box(1.5, .62, .02, glassM(c, 0xcfe8ff, .16)), 0, 1.7, .53); gl.rotation.x = -.28; g.add(gl); const sg = label(c, .9, .2, '사파리 순찰 1', '#3e4a1c', '#fff8e1', 24); sg.position.set(0, .82, -2.02); sg.rotation.y = Math.PI; g.add(sg);
  g.userData.wheels = [0, 1, 2, 3].map(k => c.byName(m, 'jw' + k)); return { g, lamps, wheel: c.byName(m, 'jwheel') }; }
function safariJeepOld(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group();
  const stripe = c.ctex(256, 128, (q, w, h) => { q.fillStyle = '#d9c38c'; q.fillRect(0, 0, w, h); q.fillStyle = '#2d2a26'; for (let i = 0; i < 9; i++) { q.beginPath(); const x = i * 30 + 6; q.moveTo(x, 0); q.bezierCurveTo(x + 14, h * .3, x - 8, h * .6, x + 10, h); q.lineTo(x + 18, h); q.bezierCurveTo(x, h * .6, x + 22, h * .3, x + 12, 0); q.fill(); } });
  const body = M(0xffffff, { r: .6, map: stripe }), kh = M(0x6b7d3a, { r: .6 }), blk = M(0x1e1e1e, { r: .7 }), seat = M(0x5d4037, { r: .8 }), chrome = M(0xcfd8dc, { r: .3, m: .3 });
  g.add(at(box(1.9, .7, 4.0, body), 0, .85, 0)); g.add(at(box(1.86, .32, 1.3, kh), 0, 1.33, 1.25)); g.add(at(box(1.7, .08, .04, chrome), 0, .95, 2.02));
  for (const [x, z] of [[-.9, 1.3], [.9, 1.3], [-.9, -1.3], [.9, -1.3]]) { const w = at(cyl(.42, .42, .32, blk, 18), x, .42, z); w.rotation.z = Math.PI / 2; g.add(w); g.add(at(cyl(.2, .2, .34, chrome, 12), x, .42, z).rotateZ(Math.PI / 2)); }
  const lamps = []; for (const k of [-1, 1]) { const l = at(cyl(.12, .12, .06, M(0xfff8e1, { e: 0xfff3c4, ei: 2 }), 14), k * .62, 1.05, 2.03); l.rotation.x = Math.PI / 2; g.add(l); lamps.push(l); }
  g.add(at(box(1.8, .75, .04, glassM(c, 0xcfe8ff, .18)), 0, 1.83, .55)); g.add(at(box(1.84, .06, .06, blk), 0, 2.22, .55));
  const bar = M(0x2b2b2b, { r: .5, m: .2 }); for (const k of [-1, 1]) { g.add(rod(c, [k * .9, 1.2, .55], [k * .9, 2.25, .3], .035, bar, 6)); g.add(rod(c, [k * .9, 1.2, -1.8], [k * .9, 2.25, -1.6], .035, bar, 6)); g.add(rod(c, [k * .9, 2.25, .3], [k * .9, 2.25, -1.6], .035, bar, 6)); }
  g.add(rod(c, [-.9, 2.25, .3], [.9, 2.25, .3], .035, bar, 6)); g.add(rod(c, [-.9, 2.25, -1.6], [.9, 2.25, -1.6], .035, bar, 6));
  for (const x of [-.45, .45]) { g.add(at(box(.6, .12, .6, seat), x, 1.28, -.05)); g.add(at(box(.6, .7, .12, seat), x, 1.6, -.38)); } g.add(at(box(1.5, .12, .6, seat), 0, 1.28, -1.25)); g.add(at(box(1.5, .6, .12, seat), 0, 1.55, -1.58));
  g.add(at(box(1.8, .26, .1, blk), 0, 1.33, .62)); const wheel = new THREE.Mesh(new THREE.TorusGeometry(.17, .025, 6, 18), blk); wheel.position.set(.45, 1.62, .42); wheel.rotation.x = -.9; g.add(wheel);
  g.add(at(cyl(.36, .36, .22, blk, 16), 0, 1.25, -2.08).rotateX(Math.PI / 2));
  const sg = label(c, 1.2, .22, '사파리 순찰 1', '#3e4a1c', '#fff8e1', 24); sg.position.set(0, 1.0, -2.03); sg.rotation.y = Math.PI; g.add(sg);
  return { g, lamps, wheel }; }
/* 이동장 (바구니) */
function carrierBox(c) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const bm = M(0x8d6e63, { r: .85 }), gm = M(0x37474f, { r: .5, m: .2 });
  g.add(at(box(.72, .05, .5, bm), 0, .025, 0)); for (const k of [-1, 1]) { g.add(at(box(.72, .42, .05, bm), 0, .23, k * .23)); g.add(at(box(.05, .42, .5, bm), k * .34, .23, 0)); }
  for (let i = 0; i < 5; i++) g.add(at(box(.02, .38, .02, gm), .34, .23, -.16 + i * .08));
  g.add(at(box(.5, .04, .05, gm), 0, .5, 0)); g.add(rod(c, [-.25, .5, 0], [-.25, .44, 0], .02, gm, 4)); g.add(rod(c, [.25, .5, 0], [.25, .44, 0], .02, gm, 4)); return g; }
function lampPost(c, h = 3.6, col = 0xffe3a3) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); g.add(at(cyl(.06, .09, h, M(0x263238, { r: .6, m: .3 }), 8), 0, h / 2, 0)); g.add(at(cyl(.2, .14, .08, M(0x263238), 10), 0, h + .02, 0)); const bulb = at(sph(.2, M(0xffffff, { e: col, ei: 2.2 }), 12), 0, h - .14, 0); g.add(bulb); g.add(at(new THREE.Mesh(new THREE.ConeGeometry(.3, .18, 10), M(0xf1f6fa, { r: .8 })), 0, h + .14, 0)); return g; }
function bench(c, m, snow) { const { THREE, box, at } = c; const g = new THREE.Group(); g.add(at(box(1.8, .08, .5, m), 0, .45, 0)); g.add(at(box(1.8, .45, .06, m), 0, .72, -.22)); for (const k of [-1, 1]) g.add(at(box(.08, .45, .45, c.M(0x37474f)), k * .8, .22, 0)); if (snow) g.add(at(box(1.8, .06, .5, snow), 0, .52, 0)); return g; }
/* ===================== 방 1: 야행성 동물관 ‘달빛 숲’ (가로 26 m, 관람로 x −12.6~12.6, z −3.2~3.2) ===================== */
const HAB = [{ k: 'owl', x: -9.3, n: '🦉 수리부엉이 숲', col: 0x6f8cff }, { k: 'bat', x: -3.1, n: '🦇 과일박쥐 동굴', col: 0xff9a7a }, { k: 'lor', x: 3.1, n: '🐒 느림보 열대숲', col: 0x47e0b0 }, { k: 'fox', x: 9.3, n: '🦊 사막여우 모래 언덕', col: 0xffc590 }];
function nightWallTex(c, top, bot, sil) { return c.ctex(1024, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, w, h); SEED = 2911; g.fillStyle = sil; for (let i = 0; i < 18; i++) { const x = rr() * w, th = 90 + rr() * 140, tw = 8 + rr() * 10; g.fillRect(x, h - th, tw, th); for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + tw / 2 + (rr() - .5) * 60, h - th + rr() * 40, 20 + rr() * 30, 12 + rr() * 16, 0, 0, 7); g.fill(); } } for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(200,220,255,${.2 + rr() * .4})`; g.beginPath(); g.arc(rr() * w, rr() * h * .5, 1 + rr(), 0, 7); g.fill(); } }); }
function starCeilTex(c) { return c.ctex(1024, 256, (g, w, h) => { g.fillStyle = '#070b1f'; g.fillRect(0, 0, w, h); SEED = 2913; for (let i = 0; i < 420; i++) { const s = rr() < .08 ? 2.2 : 1; g.fillStyle = `rgba(${rr() < .3 ? '255,240,200' : '200,220,255'},${.4 + rr() * .6})`; g.beginPath(); g.arc(rr() * w, rr() * h, s, 0, 7); g.fill(); } }); }
/* 제미나이로 그린 전시장 배경 그림 (img/zoo_hab_*.webp). 판 비율에 맞게 가운데를 잘라 써요. */
const HAB_IMG = { owl: 'owl', bat: 'bat', lor: 'loris', fox: 'fox', pond: 'pond' };
function imgTex(c, url, aspect = 2) { const t = new c.THREE.TextureLoader().load(url); t.colorSpace = c.THREE.SRGBColorSpace; const k = Math.min(1, aspect / 2); t.repeat.set(k, 1); t.offset.set((1 - k) / 2, 0); t.anisotropy = 4; return t; }
function habBackTex(c, k, aspect = 5.6 / 3.6) { if (HAB_IMG[k]) return imgTex(c, `img/zoo_hab_${HAB_IMG[k]}.webp`, aspect); return habBackTexOld(c, k); }
function habBackTexOld(c, k) { return c.ctex(512, 256, (g, w, h) => { SEED = 2920 + k.length; const P = { owl: ['#0b1636', '#1d2f5c', 'rgba(10,20,40,.9)'], bat: ['#1a0d0d', '#3a1c16', 'rgba(20,8,6,.9)'], lor: ['#06231d', '#0f3d33', 'rgba(5,25,18,.9)'], pond: ['#08142a', '#0f3a3c', 'rgba(8,30,26,.9)'], fox: ['#2a1420', '#6a3324', 'rgba(60,24,14,.9)'] }[k]; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, P[0]); gr.addColorStop(1, P[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (k === 'owl') { g.fillStyle = 'rgba(255,250,220,.9)'; g.beginPath(); g.arc(400, 60, 26, 0, 7); g.fill(); g.fillStyle = P[2]; for (let i = 0; i < 8; i++) { const x = rr() * w; g.fillRect(x, 60 + rr() * 60, 10, h); g.beginPath(); g.ellipse(x + 5, 70 + rr() * 40, 40, 30, 0, 0, 7); g.fill(); } }
  if (k === 'bat') { g.fillStyle = P[2]; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(rr() * w, 0); g.lineTo(rr() * w, 30 + rr() * 80); g.lineTo(rr() * w, 0); g.fill(); g.beginPath(); g.moveTo(rr() * w, h); g.lineTo(rr() * w, h - 30 - rr() * 60); g.lineTo(rr() * w, h); g.fill(); } }
  if (k === 'lor') { for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${20 + rr() * 30},${70 + rr() * 60},${50 + rr() * 30},.7)`; g.beginPath(); g.ellipse(rr() * w, rr() * h, 18 + rr() * 26, 8 + rr() * 10, rr() * 3, 0, 7); g.fill(); } g.strokeStyle = 'rgba(30,60,30,.8)'; g.lineWidth = 4; for (let i = 0; i < 8; i++) { g.beginPath(); const x = rr() * w; g.moveTo(x, 0); g.bezierCurveTo(x + 30, 80, x - 30, 160, x + 10, h); g.stroke(); } }
  if (k === 'pond') { g.fillStyle = 'rgba(255,250,225,.85)'; g.beginPath(); g.arc(120, 46, 16, 0, 7); g.fill(); g.fillStyle = 'rgba(14,46,44,.95)'; g.fillRect(0, h * .62, w, h * .38); g.fillStyle = 'rgba(255,250,225,.25)'; for (let i = 0; i < 6; i++) g.fillRect(104 + rr() * 30, h * .66 + i * 12, 20 + rr() * 20, 3); for (let i = 0; i < 70; i++) { const x = rr() * w, hh = 50 + rr() * 90; g.strokeStyle = `rgba(${40 + rr() * 40},${70 + rr() * 40},${40 + rr() * 20},.9)`; g.lineWidth = 2 + rr() * 2; g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + (rr() - .5) * 20, h - hh * .5, x + (rr() - .5) * 30, h - hh); g.stroke(); if (rr() < .3) { g.fillStyle = 'rgba(110,80,50,.95)'; g.fillRect(x - 2 + (rr() - .5) * 20, h - hh - 10, 5, 16); } } }
  if (k === 'fox') { g.fillStyle = 'rgba(255,240,210,.9)'; g.beginPath(); g.arc(90, 50, 20, 0, 7); g.fill(); g.fillStyle = 'rgba(200,120,70,.8)'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 32) g.lineTo(x, h - 60 - Math.sin(x * .012) * 30); g.lineTo(w, h); g.fill(); g.fillStyle = 'rgba(30,60,30,.9)'; g.fillRect(380, 130, 12, 70); g.fillRect(366, 150, 14, 8); g.fillRect(366, 140, 8, 18); }
  for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(rr() * w, rr() * h * .4, 1, 0, 7); g.fill(); } }); }
/* 식물 */
function cactusM(c) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const m = M(0x3f8f4a, { r: .7 }); g.add(at(cyl(.14, .16, 1.1, m, 10), 0, .55, 0)); g.add(at(sph(.14, m, 10), 0, 1.1, 0)); for (const k of [-1, 1]) { g.add(rod(c, [0, .5 + k * .05, 0], [k * .32, .55, 0], .08, m, 8)); g.add(at(cyl(.08, .08, .35, m, 8), k * .32, .72, 0)); g.add(at(sph(.08, m, 8), k * .32, .9, 0)); } g.add(at(sph(.06, M(0xff6f91, { r: .6 }), 8), 0, 1.25, 0)); return g; }
function hyacinthM(c) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const lm = M(0x4caf50, { r: .6 }), bulb = M(0x7cb342, { r: .6 }); for (let i = 0; i < 6; i++) { const a = i * 1.05; const b = at(ell(c, .045, .06, .045, bulb), Math.cos(a) * .09, .05, Math.sin(a) * .09); g.add(b); const lf = ell(c, .07, .012, .09, lm); lf.position.set(Math.cos(a) * .12, .14, Math.sin(a) * .12); lf.rotation.y = -a; lf.rotation.z = .6; g.add(lf); } for (let i = 0; i < 5; i++) g.add(at(sph(.03, M(0xb39ddb, { r: .5 }), 6), (rr() - .5) * .06, .25 + i * .035, (rr() - .5) * .06)); return g; }
function hornwortM(c) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(0x2e7d32, { r: .7 }); for (let i = 0; i < 7; i++) { const x = (rr() - .5) * .3, z = (rr() - .5) * .3; let p = [x, 0, z]; for (let k = 0; k < 5; k++) { const q = [p[0] + (rr() - .5) * .08, p[1] + .1, p[2] + (rr() - .5) * .08]; g.add(rod(c, p, q, .012, m, 4)); p = q; } } return g; }
function oakM(c) { const { THREE, M, sph, at } = c; const g = bareTree(c, 1.6, M(0x5d4037, { r: .9 }), 77); const lm = M(0x558b2f, { r: .85 }); for (let i = 0; i < 7; i++) g.add(at(sph(.22 + rr() * .1, lm, 8), (rr() - .5) * .7, 1.0 + rr() * .6, (rr() - .5) * .7)); return g; }
function potM(c, plant, col = 0xa1662f) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(at(cyl(.15, .11, .2, M(col, { r: .8 }), 12), 0, .1, 0)); plant.scale.setScalar(.38); plant.position.y = .2; g.add(plant); return g; }
const PLANTS = [['cactus', '선인장', '굵은 줄기에 물을 저장해요. 잎은 뾰족한 가시예요.'], ['hyacinth', '부레옥잠', '잎자루가 볼록하고, 속에 공기가 든 스펀지 같은 구멍이 있어요.'], ['hornwort', '검정말', '잎이 가늘고 부드러워요. 물살에 이리저리 휘어져요.'], ['oak', '참나무', '키가 크고 줄기가 굵어요. 넓적한 잎이 가을이면 떨어져요.']];
function plantCardSVG(k) { const P = { cactus: '<rect x="44" y="30" width="22" height="64" rx="10" fill="#3f8f4a"/><rect x="24" y="48" width="12" height="24" rx="6" fill="#3f8f4a"/><rect x="74" y="42" width="12" height="26" rx="6" fill="#3f8f4a"/><rect x="34" y="60" width="14" height="8" fill="#3f8f4a"/><rect x="62" y="56" width="14" height="8" fill="#3f8f4a"/>' + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${50 + (i % 2) * 10} ${38 + i * 9} l-6 -3 M${50 + (i % 2) * 10} ${38 + i * 9} l6 -3" stroke="#fff" stroke-width="1.5"/>`).join(''),
  hyacinth: '<rect x="0" y="80" width="110" height="30" fill="#7fb3d5"/>' + [0, 1, 2, 3, 4].map(i => `<ellipse cx="${30 + i * 12}" cy="78" rx="6" ry="9" fill="#7cb342" stroke="#33691e"/><ellipse cx="${26 + i * 13}" cy="56" rx="9" ry="13" fill="#4caf50" transform="rotate(${-30 + i * 15} ${26 + i * 13} 60)"/>`).join('') + '<circle cx="55" cy="34" r="6" fill="#b39ddb"/><circle cx="60" cy="26" r="5" fill="#b39ddb"/>',
  hornwort: '<rect x="0" y="10" width="110" height="100" fill="#4f8fb8"/><rect x="0" y="10" width="110" height="5" fill="#bfe3f5"/>' + [20, 40, 60, 80].map(x => `<path d="M${x} 108 C ${x + 12} 80, ${x - 12} 50, ${x + 6} 24" stroke="#1b5e20" stroke-width="3" fill="none"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M${x + 2} ${100 - i * 16} l-8 -4 M${x + 2} ${100 - i * 16} l8 -4" stroke="#2e7d32" stroke-width="1.5"/>`).join('')).join(''),
  oak: '<rect x="50" y="56" width="12" height="50" fill="#6d4c41"/><circle cx="56" cy="44" r="30" fill="#558b2f"/><ellipse cx="22" cy="100" rx="8" ry="4" fill="#d58a3a"/><ellipse cx="88" cy="96" rx="8" ry="4" fill="#c06a2a"/>' };
  return `<svg viewBox="0 0 110 110" width="74" height="74" style="background:#f7f3e6;border-radius:8px">${P[k]}</svg>`; }
/* 서식지 그림(2D) — 동물 수 세기 단서 */
function habSVG(k, lit) {
  const bg = { owl: '#14234a', bat: '#2b1612', lor: '#0b2c25', fox: '#4a2219' }[k]; let s = `<rect width="420" height="230" fill="${bg}"/>`;
  const owlS = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="16" ry="24" fill="#7a5a3a"/><ellipse cx="0" cy="-8" rx="13" ry="11" fill="#c9a77a"/><circle cx="-5" cy="-9" r="4.5" fill="#ffb300"/><circle cx="5" cy="-9" r="4.5" fill="#ffb300"/><circle cx="-5" cy="-9" r="2" fill="#111"/><circle cx="5" cy="-9" r="2" fill="#111"/><path d="M-12 -18 l-4 -9 l8 5 Z M12 -18 l4 -9 l-8 5 Z" fill="#7a5a3a"/><path d="M0 -5 l-2 4 l4 0 Z" fill="#3e2723"/></g>`;
  const batS = (x, y) => `<g transform="translate(${x} ${y})"><line x1="0" y1="-14" x2="0" y2="-4" stroke="#222" stroke-width="2"/><ellipse cx="0" cy="10" rx="9" ry="15" fill="#2a1d18"/><ellipse cx="0" cy="28" rx="6" ry="6" fill="#6d4c41"/><path d="M-4 32 l-3 6 l5 -3 Z M4 32 l3 6 l-5 -3 Z" fill="#2a1d18"/><circle cx="-2.5" cy="28" r="1.3" fill="#ffe082"/><circle cx="2.5" cy="28" r="1.3" fill="#ffe082"/></g>`;
  if (k === 'owl') { s += '<circle cx="360" cy="40" r="20" fill="#fffbe6" opacity=".85"/><path d="M60 230 C 70 160, 50 90, 90 40 L 112 40 C 90 100, 110 160, 104 230 Z" fill="#3e2a1e"/><path d="M98 70 C 180 64, 250 80, 330 70" stroke="#3e2a1e" stroke-width="9" fill="none"/><ellipse cx="88" cy="120" rx="13" ry="18" fill="#0a0a0a"/><circle cx="83" cy="118" r="3.5" fill="#ffcc33"/><circle cx="93" cy="118" r="3.5" fill="#ffcc33"/>' + owlS(240, 50) + '<path d="M0 210 C 100 196, 300 200, 420 214 L 420 230 L 0 230 Z" fill="#2b3a24"/>' + T(330, 222, '수리부엉이 숲', 14, '#ffe9b0'); }
  if (k === 'bat') { s += '<path d="M0 0 L420 0 L420 30 C 320 46, 100 40, 0 30 Z" fill="#170b08"/><path d="M40 34 C 160 44, 280 40, 390 34" stroke="#4e342e" stroke-width="8" fill="none"/>' + [60, 110, 165, 230, 290].map(x => batS(x, 52)).join('') + '<g transform="translate(345 52)"><line x1="0" y1="-14" x2="0" y2="-4" stroke="#222" stroke-width="2"/><ellipse cx="0" cy="12" rx="11" ry="17" fill="#c27b2c"/><path d="M-3 -6 l-3 -4 M3 -6 l3 -4" stroke="#222" stroke-width="1.5"/><path d="M-5 28 l-2 4 M5 28 l2 4" stroke="#7a4b1c" stroke-width="2"/></g>' + '<ellipse cx="210" cy="200" rx="70" ry="12" fill="#795548"/><ellipse cx="185" cy="190" rx="16" ry="11" fill="#f0a030"/><ellipse cx="225" cy="188" rx="16" ry="11" fill="#e8962a"/><path d="M245 192 q 18 -20 26 0" stroke="#fdd835" stroke-width="8" fill="none"/>' + T(330, 222, '과일박쥐 동굴', 14, '#ffd8c8') + T(210, 160, '먹이 접시: 망고·바나나', 12, '#ffcc80'); }
  if (k === 'lor') { s += '<path d="M0 22 C 120 34, 300 18, 420 26" stroke="#2e5a2e" stroke-width="7" fill="none"/>' + [40, 120, 200, 280, 360].map((x, i) => `<path d="M${x} 24 C ${x + 20} 80, ${x - 20} 140, ${x + 8} 230" stroke="#24502a" stroke-width="4" fill="none"/><ellipse cx="${x + 12}" cy="${90 + i * 13}" rx="20" ry="9" fill="#2f6b3a"/>`).join('') + '<rect x="0" y="0" width="420" height="16" fill="#061a14"/>';
    if (lit) s += '<defs><radialGradient id="lt"><stop offset="0" stop-color="#fff3c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient></defs><circle cx="250" cy="52" r="70" fill="url(#lt)"/><g transform="translate(250 30)"><path d="M-10 -6 L -12 -14 M10 -6 L 12 -14" stroke="#a18262" stroke-width="5"/><ellipse cx="0" cy="12" rx="13" ry="17" fill="#a18262"/><ellipse cx="0" cy="34" rx="12" ry="10" fill="#a18262"/><ellipse cx="-5" cy="34" rx="5" ry="6" fill="#4e342e"/><ellipse cx="5" cy="34" rx="5" ry="6" fill="#4e342e"/><circle cx="-5" cy="34" r="3" fill="#ffcc80"/><circle cx="5" cy="34" r="3" fill="#ffcc80"/></g>' + T(330, 72, '거꾸로 매달린 느림보!', 14, '#fff3c4');
    s += T(330, 222, '느림보 열대숲', 14, '#c8ffe8'); }
  if (k === 'fox') { s += '<circle cx="70" cy="40" r="16" fill="#fff1d6" opacity=".9"/><path d="M0 170 C 80 120, 160 150, 230 130 C 300 110, 360 150, 420 140 L 420 230 L 0 230 Z" fill="#c98a52"/><ellipse cx="330" cy="168" rx="34" ry="16" fill="#2a1408"/><path d="M314 160 l-10 -30 l18 22 Z M344 160 l10 -30 l-18 22 Z" fill="#e8d2a8"/><path d="M316 156 l-5 -18 l9 13 Z M342 156 l5 -18 l-9 13 Z" fill="#f2b8a0"/>' + [[110, 150], [200, 140]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="10" rx="20" ry="13" fill="#e8d2a8"/><circle cx="18" cy="-4" r="10" fill="#e8d2a8"/><path d="M12 -10 l-6 -24 l12 16 Z M24 -10 l6 -24 l-12 16 Z" fill="#e8d2a8"/><circle cx="21" cy="-5" r="1.8" fill="#111"/><path d="M-18 8 q -14 6 -16 18" stroke="#e8d2a8" stroke-width="7" fill="none"/></g>`).join('') + T(330, 222, '사막여우 모래 언덕', 14, '#ffe0c0'); }
  return SV('0 0 420 230', 420, s, bg);
}
function habFact(k) { return { owl: '<p class="small">🦉 <b>수리부엉이</b> — 눈이 아주 커서 어두운 밤에도 잘 봐요. 고개를 뒤쪽까지 빙그르르 돌릴 수 있고, 부드러운 깃털 덕분에 소리 없이 날아요.</p>', bat: '<p class="small">🦇 <b>과일박쥐</b> — 거꾸로 매달려 쉬어요. 추우면 날개로 몸을 돌돌 감싸 따뜻하게 해요. 그러면 꼭 과일처럼 보여요!</p>', lor: '<p class="small">🐒 <b>슬로로리스 ‘느림보’</b> — 아주아주 천천히 움직여요. 커다란 눈으로 밤에 먹이를 찾고, 나뭇가지에 거꾸로 매달리기를 좋아해요.</p>', fox: '<p class="small">🦊 <b>사막여우</b> — 몸에 비해 귀가 아주 커요. 큰 귀로 몸의 열을 내보내고, 모래 속 작은 벌레 소리도 들어요. 낮에는 굴속에서 쉬어요.</p>' }[k]; }
const W1 = '<p>📻 “지지직… 들리니? 나 <b>반달 쌤</b>이야! 다들 정문 옆 <b>캠프 숙소</b>로 대피했어. 넌… 야행성관이구나?</p><p>“AI 카메라가 <b>줄무늬 동물</b>이 우리 밖에 나온 걸 봤대. 그래서 동물원의 문이 모두 저절로 잠겼어. 걱정 마, 침착하게 내 말 잘 들어.”</p><p>“야행성관 출구는 <b>캠프 미션 번호</b>로도 열려. 아까 미션 쪽지를 사육사 <b>화분 수레</b> 서랍에 넣어 뒀거든. 수레 화분을 제자리에 넣어야 서랍이 열려.”</p><p class="small">(밖에서 멀리… <b>어흥?</b>)</p>';
const room1 = {
  id: 'night', name: '야행성 동물관',
  bounds: { type: 'rect', hw: 12.6, hd: 3.2 },
  start: { x: 2.2, z: -1.4, yaw: 0.55 },
  backStart: { x: 11.0, z: .4, yaw: Math.PI / 2 },
  bg: 0x050814, exposure: 1.35, models: ['lion', 'lionF', 'tapir', 'tapirBaby', 'wolf', 'wolf2', 'jeep', 'owl', 'bat', 'batW', 'loris', 'fennec', 'fennecEars', 'frog', 'reindeer'], decoys: ['entry0', 'board0'],
  sparkY: { bag: 1.4, owlhab: 2.6, bathab: 2.6, lorhab: 2.6, foxhab: 2.6, pond: 1.6, cart: 1.6, exit0: 2.6 },
  intro: '삐— 삐—! “맹수 탈출 경보!” 철컥, 야행성관 문이 모두 잠겼어요. 의자 위 내 가방 속 무전기가 지지직…',
  hints: [
    '의자 위 <b>내 가방</b>부터 열어 무전기를 들어요. 출구 번호의 힌트는 <b>화분 수레</b> 서랍 속 미션 쪽지에 있어요. 수레의 화분을 알맞은 동물 집에 넣어 주세요.',
    '사막은 물이 적으니 줄기에 물을 모으는 식물, 물 위에는 공기주머니로 뜨는 식물, 물속에는 가늘고 부드러운 잎의 식물, 낙엽이 쌓이는 숲에는 넓은 잎이 떨어지는 나무. 미션 쪽지의 차례대로 집마다 동물 수를 세요. 위쪽·구석·굴 속까지! 느림보 숲은 <b>손전등을 골라서</b> 눌러 봐요.',
    '화분: 사막 = 선인장, 물 위 = 부레옥잠, 물속 = 검정말, 숲 = 참나무. 출구 번호 <b>2613</b> (부엉이 2 · 박쥐 6 · 느림보 1 · 사막여우 3).',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, obj, col } = c; const P = c.scene; const r = { P, camR: c.camera, anim: [] }; const S = new THREE.Group(); SEED = 2900;
    P.add(new THREE.HemisphereLight(0x6a7ab8, 0x262636, 1.0)); P.add(new THREE.AmbientLight(0x45507a, .55));
    const moonL = new THREE.PointLight(0x9fb4ff, 6, 22, 1.2); moonL.position.set(0, 4.2, 0); P.add(moonL);
    for (const x of [-8, 8]) { const L = new THREE.PointLight(0x8aa0ff, 3.5, 12, 1.3); L.position.set(x, 4, .5); P.add(L); }
    /* 바닥·천장·벽 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(26, 6.8), M(0xffffff, { r: .95, map: noiseTex(c, [8, 2], [34, 38, 52], 10, 1600, 3) })); fl.rotation.x = -Math.PI / 2; fl.position.z = .05; S.add(fl);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(26, 6.8), new THREE.MeshBasicMaterial({ map: starCeilTex(c) })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 4.6, .05); S.add(ceil);
    const moonLamp = sph(.5, basicM(c, 0xfff6d8), 20); moonLamp.position.set(-1.5, 4.35, .3); S.add(moonLamp); const moonCut = sph(.5, basicM(c, 0x070b1f), 20); moonCut.position.set(-1.25, 4.4, .42); S.add(moonCut);
    const wallT = nightWallTex(c, '#0c1430', '#141c36', 'rgba(6,10,22,.95)'); const wm = M(0xffffff, { r: .95, map: wallT });
    const sw = new THREE.Mesh(new THREE.PlaneGeometry(19.4, 4.6), wm); sw.position.set(3.3, 2.3, 3.45); sw.rotation.y = Math.PI; S.add(sw);
    for (const s of [-1, 1]) { const ew = new THREE.Mesh(new THREE.PlaneGeometry(7, 4.6), wm); ew.position.set(s * 13, 2.3, 0); ew.rotation.y = -s * Math.PI / 2; S.add(ew); }
    /* LED 바닥 불빛 */
    const ledM = basicM(c, 0x5ad1ff); for (let x = -12; x <= 12; x += 1.2) for (const z of [-3.0, 3.1]) S.add(at(box(.18, .02, .06, ledM), x, .012, z));
    /* 관람 난간 */
    const railM = M(0x2a2f3e, { r: .5, m: .2 }); for (const h of HAB) { const rl = railing(c, 5.2, .9, railM, 8); rl.position.set(h.x, 0, -2.75); S.add(rl); }
    /* 서식지 4칸 */
    const stoneM = M(0x2b2b33, { r: .9, map: noiseTex(c, [3, 1], [48, 48, 58], 16, 1200, 3) }); const fascia = M(0x0e1222, { r: .8 });
    for (let i = 0; i <= 4; i++) { const x = -12.4 + i * 6.2; S.add(at(box(.6, 4.6, .8, stoneM), x, 2.3, -3.6)); }
    r.habL = {};
    for (const h of HAB) { const hx = h.x;
      S.add(at(box(5.6, .55, .5, stoneM), hx, .275, -3.55)); S.add(at(box(5.6, 1.2, .5, fascia), hx, 4.0, -3.55));
      const sg = label(c, 2.6, .36, h.n, '#0b1020', '#ffe9b0', 26); sg.position.set(hx, 3.9, -3.29); P.add(sg);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.85), glassM(c, 0x9fd8ff, .1)); gl.position.set(hx, 1.97, -3.42); P.add(gl);
      const back = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.6), new THREE.MeshBasicMaterial({ map: habBackTex(c, h.k), color: 0xb8b8b8 })); back.position.set(hx, 1.8, -7.35); S.add(back);
      for (const s of [-1, 1]) { const sd = new THREE.Mesh(new THREE.PlaneGeometry(4, 3.6), M(0x101418, { r: .95 })); sd.position.set(hx + s * 2.8, 1.8, -5.35); sd.rotation.y = -s * Math.PI / 2; S.add(sd); }
      const top = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4), M(0x0a0d14)); top.rotation.x = Math.PI / 2; top.position.set(hx, 3.4, -5.35); S.add(top);
      const L = new THREE.PointLight(h.col, h.k === 'fox' || h.k === 'bat' ? 3.6 : 5, 7, 1.3); L.position.set(hx, 3.1, -5.0); P.add(L); r.habL[h.k] = L;
      const pl = label(c, 1.5, .3, h.n.replace(/^\S+ /, ''), '#1c2235', '#cfe3ff', 22); pl.position.set(hx + 1.7, .32, -3.29); P.add(pl); }
    /* 부엉이 숲 */
    { const hx = -9.3; const ground = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4), M(0x2b3a24, { r: .95, map: noiseTex(c, [3, 2], [43, 58, 36], 18, 1000, 4) })); ground.rotation.x = -Math.PI / 2; ground.position.set(hx, .56, -5.35); S.add(ground);
      const tm = M(0x3e2a1e, { r: .95 }); const trunk = cyl(.35, .45, 2.9, tm, 10); trunk.position.set(hx + 1.6, 2.0, -6.3); S.add(trunk); S.add(rod(c, [hx + 1.6, 2.4, -6.3], [hx - 2.6, 2.3, -5.4], .1, tm, 6)); S.add(rod(c, [hx + 1.6, 3.0, -6.3], [hx - 1.0, 3.3, -6.6], .08, tm, 6));
      const hole = ell(c, .16, .22, .05, basicM(c, 0x050505)); hole.position.set(hx + 1.6, 2.65, -5.92); S.add(hole); for (const k of [-1, 1]) { const e = eyeGlow(c, 0xffc83a, .028); e.position.set(hx + 1.6 + k * .06, 2.7, -5.87); P.add(e); }
      const o1 = owl(c, 1.3); o1.position.set(hx - 1.4, 2.42, -5.55); P.add(o1); r.owl = o1;
      r.oak = oakM(c); r.oak.position.set(hx - 1.8, .56, -4.7); r.oak.visible = false; P.add(r.oak); const ring = new THREE.Mesh(new THREE.TorusGeometry(.35, .04, 6, 16), M(0x795548)); ring.rotation.x = Math.PI / 2; ring.position.set(hx - 1.8, .6, -4.7); S.add(ring); }
    /* 박쥐 동굴 */
    { const hx = -3.1; const rm = M(0x3a2620, { r: .95 }); const ground = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4), M(0x3b2a22, { r: .95 })); ground.rotation.x = -Math.PI / 2; ground.position.set(hx, .56, -5.35); S.add(ground);
      for (const [x, z, s] of [[-2.2, -6.6, 1.1], [2.1, -6.8, 1.2], [-1.0, -7.0, .8], [1.4, -4.6, .6], [-2.3, -4.4, .5]]) { const b = boulder(c, s, rm, x * 3); b.position.set(hx + x, .56 + s * .4, z); S.add(b); }
      S.add(rod(c, [hx - 2.6, 3.2, -5.2], [hx + 2.6, 3.25, -5.6], .07, M(0x4e342e), 6)); r.bats = [];
      [[-1.9, -5.25], [-1.1, -5.3], [-.3, -5.33], [.4, -5.38], [1.15, -5.45]].forEach(([x, z], i) => { const b = bat(c, false); b.position.set(hx + x, 3.16, z); P.add(b); r.bats.push(b); });
      const wb = bat(c, true); wb.position.set(hx + 1.95, 3.17, -5.52); P.add(wb); r.bats.push(wb);
      S.add(at(cyl(.45, .35, .08, M(0x795548), 16), hx + .2, .7, -4.6)); for (const [x, cc] of [[-.12, 0xf0a030], [.18, 0xe8962a]]) S.add(at(ell(c, .11, .07, .08, M(cc, { r: .6 })), hx + .2 + x, .78, -4.6)); }
    /* 느림보 열대숲 */
    { const hx = 3.1; const ground = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4), M(0x1d3a2a, { r: .95 })); ground.rotation.x = -Math.PI / 2; ground.position.set(hx, .56, -5.35); S.add(ground);
      const vm = M(0x2e5a2e, { r: .9 }), lm = M(0x2f6b3a, { r: .8, side: THREE.DoubleSide }); const leafG = (() => { const s = new THREE.Shape(); s.moveTo(-.3, 0); s.bezierCurveTo(-.18, .17, .1, .16, .32, 0); s.bezierCurveTo(.1, -.16, -.18, -.17, -.3, 0); const q = new THREE.ShapeGeometry(s, 6), p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -.35 * p.getX(i) ** 2 + .3 * Math.abs(p.getY(i))); q.computeVertexNormals(); return q; })();
      S.add(rod(c, [hx - 2.7, 3.3, -5.0], [hx + 2.7, 3.32, -5.6], .06, M(0x4e342e), 6)); for (let i = 0; i < 8; i++) { const x = hx - 2.4 + i * .7; S.add(rod(c, [x, 3.3, -5.2 - (i % 3) * .3], [x + .2, .6, -5.6 - (i % 2) * .5], .025, vm, 4)); }
      for (let i = 0; i < 26; i++) { const lf = new THREE.Mesh(leafG, lm); lf.position.set(hx - 2.5 + rr() * 5, .9 + rr() * 2.3, -4.2 - rr() * 2.6); lf.rotation.set(rr() * 2, rr() * 3, rr()); S.add(lf); }
      for (let i = 0; i < 6; i++) { const lf = new THREE.Mesh(new THREE.PlaneGeometry(.55, .3), lm); lf.position.set(hx + .3 + (rr() - .5) * 1.0, 3.12, -4.85 - rr() * .3); lf.rotation.set(Math.PI / 2 + (rr() - .5) * .6, 0, rr() * 3); S.add(lf); }
      r.lor = loris(c); r.lor.position.set(hx + .35, 3.32, -5.05); P.add(r.lor); }
    /* 사막여우 언덕 */
    { const hx = 9.3; const sand = M(0xe0bf8e, { r: .95, map: noiseTex(c, [3, 2], [224, 191, 142], 12, 1600, 2) }); const ground = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4), sand); ground.rotation.x = -Math.PI / 2; ground.position.set(hx, .56, -5.35); S.add(ground);
      for (const [x, z, s] of [[-1.5, -6.6, 1.3], [1.3, -6.4, 1.1], [0, -5.2, .8]]) { const d = ell(c, s * 1.4, s * .45, s, sand); d.position.set(hx + x, .56, z); S.add(d); }
      const hole = ell(c, .32, .16, .05, basicM(c, 0x1a0c06)); hole.position.set(hx + 1.3, .9, -5.45); S.add(hole);
      const ears = fennec(c, true); ears.position.set(hx + 1.3, .62, -5.62); P.add(ears); r.foxEars = ears.children[0];
      r.foxes = []; for (const [x, z, ry] of [[-1.6, -4.6, .6], [-.3, -5.6, -.4]]) { const f = fennec(c); f.position.set(hx + x, .58, z); f.rotation.y = ry; P.add(f); r.foxes.push(f); }
      r.cactus = cactusM(c); r.cactus.position.set(hx + 2.0, .56, -4.4); r.cactus.visible = false; P.add(r.cactus); const ring = new THREE.Mesh(new THREE.TorusGeometry(.3, .04, 6, 16), M(0x8d6e63)); ring.rotation.x = Math.PI / 2; ring.position.set(hx + 2.0, .6, -4.4); S.add(ring); }
    /* 남쪽: 개구리 연못(움푹 들어간 칸) */
    { const px = -9.3; S.add(at(box(5.6, .7, .4, stoneM), px, .35, 3.55)); const gl = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.4), glassM(c, 0x9fd8ff, .1)); gl.position.set(px, 1.4, 3.5); gl.rotation.y = Math.PI; P.add(gl);
      S.add(at(box(5.6, 2.5, .4, fascia), px, 3.35, 3.55)); const sg = label(c, 2.2, .34, '🐸 개구리 연못', '#0b1020', '#c8ffd0', 26); sg.position.set(px, 3.1, 3.33); sg.rotation.y = Math.PI; P.add(sg);
      const wb = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.4), new THREE.MeshBasicMaterial({ map: habBackTex(c, 'pond', 5.6 / 2.4), color: 0xb8b8b8 })); wb.position.set(px, 1.6, 6.0); wb.rotation.y = Math.PI; S.add(wb);
      for (const s of [-1, 1]) { const sd = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 4.6), M(0x101418)); sd.position.set(px + s * 2.8, 2.3, 4.75); sd.rotation.y = -s * Math.PI / 2; S.add(sd); }
      const water = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.3), M(0x1f6b7a, { r: .15, t: true, op: .85, e: 0x0a3a44, ei: .6 })); water.rotation.x = -Math.PI / 2; water.position.set(px, .55, 4.8); P.add(water); r.water = water;
      const bed = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.3), M(0x18302a)); bed.rotation.x = -Math.PI / 2; bed.position.set(px, .1, 4.8); S.add(bed);
      for (const [x, z] of [[-1.8, 4.2], [1.6, 5.4], [.4, 4.3]]) { const b = boulder(c, .35, M(0x3a4a40, { r: .9 }), x); b.position.set(px + x, .5, z); S.add(b); const f = frog(c); f.position.set(px + x, .72, z); f.rotation.y = Math.PI + x; P.add(f); }
      for (const [x, z] of [[-.6, 5.2], [2.2, 4.4]]) { const lp = new THREE.Mesh(new THREE.CircleGeometry(.22, 14), M(0x3d8b40, { r: .6 })); lp.rotation.x = -Math.PI / 2; lp.position.set(px + x, .565, z); S.add(lp); }
      r.hya = hyacinthM(c); r.hya.position.set(px - .9, .5, 4.6); r.hya.visible = false; P.add(r.hya); r.horn = hornwortM(c); r.horn.position.set(px + 1.0, .12, 5.0); r.horn.visible = false; P.add(r.horn);
      const pl = new THREE.PointLight(0x5ad1c0, 3.5, 6, 1.3); pl.position.set(px, 2.4, 4.6); P.add(pl); }
    /* 큰 나무 기둥과 가지 */
    { const tm = M(0x2a2018, { r: .95, map: noiseTex(c, [1, 3], [52, 40, 30], 20, 1400, 3) }); S.add(at(cyl(.7, 1.0, 4.6, tm, 12), .4, 2.3, 3.35)); for (const [a, b] of [[[.4, 3.6, 3.2], [-4, 4.5, 1.0]], [[.4, 3.9, 3.2], [5, 4.55, .2]], [[.4, 4.2, 3.2], [1.5, 4.55, -2.6]]]) S.add(rod(c, a, b, .14, tm, 6, .25)); const lm = M(0x1f3d2a, { r: .9, side: THREE.DoubleSide }); for (let i = 0; i < 40; i++) { const lf = new THREE.Mesh(new THREE.PlaneGeometry(.5, .25), lm); lf.position.set(-4 + rr() * 9, 4.2 + rr() * .35, -2.4 + rr() * 5.4); lf.rotation.set(Math.PI / 2 + (rr() - .5), 0, rr() * 3); S.add(lf); } }
    /* 의자와 내 가방 */
    { const bm = M(0x6d4c41, { r: .8 }); const bc = bench(c, bm); bc.position.set(-2.8, 0, 3.05); bc.rotation.y = Math.PI; S.add(bc); col(-3.5, 3.1, .45); col(-2.1, 3.1, .45);
      const bag = new THREE.Group(); bag.position.set(-2.4, .49, 2.95); P.add(bag); bag.add(at(box(.38, .45, .22, M(0xe65100, { r: .7 })), 0, .225, 0)); bag.add(at(box(.3, .2, .06, M(0xbf360c, { r: .7 })), 0, .15, -.13)); bag.add(at(new THREE.Mesh(new THREE.TorusGeometry(.1, .02, 6, 12, Math.PI), M(0x3e2723)), 0, .45, 0)); r.bag = bag;
      const bh = new THREE.Group(); bh.position.set(-2.6, 0, 3.0); P.add(bh); bh.add(hitBox(c, 1.6, 1.0, .7)); obj('bag', bh, [-2.6, 2.1], '내 캠프 가방', 1.6); }
    /* 화분 수레 */
    { const cart = new THREE.Group(); cart.position.set(3.6, 0, 2.3); P.add(cart); const cm = M(0x546e7a, { r: .5, m: .3 }); cart.add(at(box(1.3, .06, .7, cm), 0, .7, 0)); cart.add(at(box(1.3, .06, .7, cm), 0, .25, 0)); for (const [x, z] of [[-.6, -.3], [.6, -.3], [-.6, .3], [.6, .3]]) { cart.add(at(cyl(.025, .025, .7, cm, 6), x, .45, z)); cart.add(at(cyl(.06, .06, .05, M(0x111111), 10).rotateX(Math.PI / 2), x, .06, z)); }
      const dr = at(box(1.1, .18, .62, M(0x78909c, { r: .5 })), 0, .5, 0); cart.add(dr); r.drawer = dr; cart.add(at(box(.2, .04, .03, M(0xffc107)), 0, .5, .33));
      r.pots = PLANTS.map(([k], i) => { const pl = k === 'cactus' ? cactusM(c) : k === 'hyacinth' ? hyacinthM(c) : k === 'hornwort' ? hornwortM(c) : oakM(c); const p = potM(c, pl, k === 'hornwort' ? 0x90caf9 : 0xa1662f); p.position.set(-.45 + i * .3, .73, (i % 2) * .16 - .08); cart.add(p); return p; });
      const tag = label(c, .9, .22, '청소 끝! 제자리에 넣어 주세요', '#fff8e1', '#4e342e', 18); tag.position.set(0, .45, .36); cart.add(tag);
      col(3.6, 2.3, .75); obj('cart', cart, [3.6, 1.1], '사육사 화분 수레', 1.7); }
    /* 사육사 알림판 */
    { const bd = lines(c, 1.7, 1.0, [['야행성관 알림', '#1a237e', 36], '밤 10시 ‘낮 모드’: 불이 환해지면', '야행성 동물들은 잠자리에 들어요', ['🚫 플래시 · 유리 두드리기 · 먹이 주기', '#c62828', 24]], '#fffde7', '#333', 26, { border: '#90a4ae' }); bd.position.set(7.4, 1.65, 3.42); bd.rotation.y = Math.PI; P.add(bd); const bh = new THREE.Group(); bh.position.set(7.4, 0, 3.1); P.add(bh); bh.add(hitBox(c, 1.8, 2.2, .3)); obj('board0', bh, [7.4, 2.2], '사육사 알림판', 1.6); }
    /* 출구(동쪽 벽) */
    { const ex = new THREE.Group(); ex.position.set(12.95, 0, .3); ex.rotation.y = -Math.PI / 2; P.add(ex); const fr = M(0x263238, { r: .5, m: .3 }); ex.add(at(box(2.4, .16, .2, fr), 0, 2.6, 0)); for (const s of [-1, 1]) ex.add(at(box(.16, 2.6, .2, fr), s * 1.12, 1.3, 0));
      r.doors0 = [-1, 1].map(s => { const h = new THREE.Group(); h.position.set(s * 1.02, 0, .02); ex.add(h); h.add(at(box(1.0, 2.45, .06, M(0x37474f, { r: .45, m: .3 })), -s * .5, 1.23, 0)); h.add(at(box(.5, 1.0, .02, glassM(c, 0x88aacc, .35)), -s * .5, 1.6, .04)); h.add(at(box(.05, .4, .05, M(0xb0bec5, { m: .5, r: .3 })), -s * .85, 1.15, .06)); return h; });
      const es = label(c, 1.6, .34, '관람 출구 →', '#1b5e20', '#ffffff', 30); es.position.set(0, 2.92, .12); ex.add(es);
      r.kp0 = at(box(.3, .42, .06, M(0x111111, { e: 0xff1744, ei: 1 })), 1.6, 1.35, .1); ex.add(r.kp0); ex.add(at(box(.22, .14, .02, basicM(c, 0x220000)), 1.6, 1.45, .14));
      r.beacon0 = at(sph(.12, M(0xff1744, { e: 0xff1744, ei: 2 }), 10), 0, 3.25, .15); ex.add(r.beacon0); r.bL = new THREE.PointLight(0xff2a2a, 0, 6, 1.4); r.bL.position.set(12.3, 3.1, .3); P.add(r.bL);
      const eh = new THREE.Group(); eh.position.set(12.5, 0, .3); P.add(eh); eh.add(hitBox(c, .4, 2.6, 2.6)); obj('exit0', eh, [11.1, .3], '관람 출구', 1.7); }
    /* 들어온 문(서쪽, 헛다리) */
    { const en = new THREE.Group(); en.position.set(-12.95, 0, .3); en.rotation.y = Math.PI / 2; P.add(en); en.add(at(box(2.2, 2.5, .08, M(0x37474f, { r: .5 })), 0, 1.25, 0)); const es = label(c, 1.4, .3, '입구 (들어오는 곳)', '#37474f', '#ffffff', 24); es.position.set(0, 2.75, .06); en.add(es); const eh = new THREE.Group(); eh.position.set(-12.5, 0, .3); P.add(eh); eh.add(hitBox(c, .4, 2.5, 2.2)); obj('entry0', eh, [-11.2, .3], '들어온 문', 1.6); }
    /* 서식지 조사 자리 */
    for (const h of HAB) { const hh = new THREE.Group(); hh.position.set(h.x, 0, -3.4); P.add(hh); hh.add(hitBox(c, 5.2, 2.8, .3, 1.9)); obj(h.k + 'hab', hh, [h.x, -2.2], h.n.replace(/^\S+ /, ''), 2.0); }
    { const ph = new THREE.Group(); ph.position.set(-9.3, 0, 3.4); P.add(ph); ph.add(hitBox(c, 5.2, 1.6, .3, 1.2)); obj('pond', ph, [-9.3, 2.2], '개구리 연못', 2.0); }
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    bag(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('bag')) { a.look('🎒 내 캠프 가방', '<p>간식 봉지와 장갑만 남았어요. 손전등과 무전기는 챙겼어요.</p>' + MISSION_HTML); return; } a.setFlag('bag'); a.done('bag'); a.give('radio'); setTimeout(() => a.give('torch', '어두운 곳은 손전등을 골라 놓고 눌러 봐요.'), 300); a.look('📻 가방 속 무전기 — 반달 쌤', W1 + MISSION_HTML, 'w1'); },
    cart(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('plants')) { a.look('🗒️ 미션 쪽지 (수레 서랍)', NOTE0_HTML, 'note0'); return; }
      a.lock({ type: 'match', title: '🪴 화분 수레 — 제자리 찾기', intro: '<p>쪽지: <b>“청소 끝! 화분을 알맞은 집에 넣어 주세요. 다 맞게 넣으면 서랍이 열려요. — 반달”</b></p><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">' + PLANTS.map(([k, n, d]) => `<div style="width:150px;text-align:center;font-size:13px">${plantCardSVG(k)}<br><b>${n}</b><br>${d}</div>`).join('') + '</div><p class="small">사는 곳의 환경과 식물의 생김새를 견주어 봐요.</p>',
        left: ['🦊 사막여우 모래 언덕<br><small>비가 거의 오지 않아요</small>', '🐸 개구리 연못 — 물 위에 둥둥', '🐸 개구리 연못 — 물속에 잠겨서', '🦉 수리부엉이 숲<br><small>가을이면 낙엽이 쌓여요</small>'], right: ['참나무', '검정말', '북극버들', '선인장', '부레옥잠'], answer: [3, 4, 1, 0],
        no: '사막은 물이 귀해요. 물 위에 뜨려면 공기가, 물속에서는 휘어지는 잎이, 숲에는 낙엽 지는 나무가 어울려요.', ok: '딸깍! 수레 서랍이 열렸어요.', onSolve: () => { a.setFlag('plants'); a.done('cart'); const r = a.refsOf(0); r.plT = 0; setTimeout(() => a.look('🗒️ 미션 쪽지 (수레 서랍)', NOTE0_HTML, 'note0'), 1300); } }); },
    owlhab(a, sel) { if (sel && sel !== 'torch') { a.wrongItem(); return; } a.done('owlhab'); a.look('🦉 수리부엉이 숲', habSVG('owl') + habFact('owl') + (a.flag('plants') ? '<p class="small">🌳 참나무 화분이 제자리에 있어요.</p>' : '<p class="small">빈 화분 자리가 하나 있어요.</p>'), 'h_owl'); },
    bathab(a, sel) { if (sel && sel !== 'torch') { a.wrongItem(); return; } a.done('bathab'); a.look('🦇 과일박쥐 동굴', habSVG('bat') + habFact('bat'), 'h_bat'); },
    lorhab(a, sel) { if (sel && sel !== 'torch') { a.wrongItem(); return; }
      if (sel === 'torch' || a.flag('loris')) { const first = !a.flag('loris'); a.setFlag('loris'); a.done('lorhab'); a.look('🐒 느림보 열대숲' + (first ? ' — 찾았다!' : ''), habSVG('lor', true) + (first ? '<p>손전등으로 위쪽을 비추자… 반짝! 천장 덩굴에 <b>거꾸로 매달린 느림보</b>가 커다란 눈으로 나를 내려다보고 있었어요. 처음부터 쭉 거기 있었던 거예요!</p>' : '') + habFact('lor'), 'h_lor'); return; }
      a.look('🐒 느림보 열대숲', habSVG('lor', false) + '<p>덩굴과 잎만 보여요… 느림보가 없어졌어요?! 설마 느림보도 탈출…?</p><p class="small">너무 어두워요. 소지품에서 <b>손전등</b>을 골라 놓고 다시 눌러 봐요.</p>'); },
    foxhab(a, sel) { if (sel && sel !== 'torch') { a.wrongItem(); return; } a.done('foxhab'); a.look('🦊 사막여우 모래 언덕', habSVG('fox') + habFact('fox') + (a.flag('plants') ? '<p class="small">🌵 선인장 화분이 제자리에 있어요.</p>' : '<p class="small">빈 화분 자리가 하나 있어요.</p>'), 'h_fox'); },
    pond(a, sel) { if (sel) { a.wrongItem(); return; } a.done('pond'); a.look('🐸 개구리 연못', `<p>청개구리 세 마리가 바위 위에서 “개굴!” 밤이 되면 깨어나는 개구리들이에요.</p><p>${a.flag('plants') ? '물 위에는 부레옥잠이 둥둥, 물속에는 검정말이 하늘하늘 흔들려요.' : '물 위 화분 자리와 물속 화분 자리가 비어 있어요.'}</p>`); },
    board0(a) { a.look('📋 야행성관 알림판', '<p><b>야행성관은 낮과 밤이 거꾸로예요.</b> 낮에는 어둡게 해서 동물들이 깨어 있고, 밤 10시에 ‘낮 모드’로 불이 환해지면 잠자리에 들어요.</p><p>🚫 사진기 플래시 터뜨리지 않기 · 🚫 유리 두드리지 않기 · 🚫 먹이 주지 않기</p><p class="small">동물들이 놀라지 않게 조용히 살펴봐요.</p>'); },
    entry0(a) { a.toast('들어온 문은 경보 때문에 밖에서 잠겼어요. 출구 쪽으로 가 봐요.', 2000); },
    exit0(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('exit0')) { a.toast('눈 내리는 광장으로!', 1200); a.goRoom(1); return; }
      a.lock({ type: 'number', title: '🔢 관람 출구 — 캠프 미션 번호', intro: '<p>경보 때문에 잠겼어요. 화면: <b>“캠프 미션 번호 네 자리를 누르세요.”</b></p>', answer: '2613', max: 4, placeholder: '네 자리',
        wrong: v => { v = String(v).replace(/\D/g, ''); if (v.length !== 4) return '네 자리 수를 눌러요. 미션 쪽지의 차례대로!'; if (v[2] === '0') return '느림보 숲이 정말 텅 비었을까요? 손전등을 골라 위쪽까지 비춰 봐요.'; if (v[1] === '5') return '박쥐를 다시 세어 봐요. 과일처럼 보이는 것도 자세히 보면… 다리와 귀가 있어요!'; if (v[1] === '7' || v[1] === '8') return '먹이 접시의 망고는 박쥐가 아니에요.'; if (v[3] === '2') return '사막여우 굴속을 봐요. 커다란 귀 두 개가 쏙!'; if (v[0] === '1') return '부엉이 숲의 나무 구멍 속에서 반짝이는 두 눈은?'; return '차례는 🦉 → 🦇 → 🐒 → 🦊. 구석·위쪽·굴속까지 살펴 세어요.'; },
        ok: '삐빅! 출구 잠금이 풀렸어요.', onSolve: () => { a.setFlag('exit0'); a.done('exit0'); const r = a.refsOf(0); r.exT = 0; setTimeout(() => a.toast('문이 열렸어요. 문을 눌러 밖으로 나가요!', 2200), 1300); } }); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; const sc = r.P.parent; if (sc && sc.isScene && sc.fog) sc.fog = null;
    r.owl.rotation.y = Math.sin(tt * .35) * 1.1; r.bats.forEach((b, i) => b.rotation.z = Math.sin(tt * 1.2 + i) * .06); r.lor.rotation.z = Math.sin(tt * .25) * .08;
    r.foxes.forEach((f, i) => (f.userData.head || f.children[0]).rotation.y = Math.sin(tt * .8 + i * 2) * .4); if (r.foxEars) r.foxEars.rotation.z = Math.sin(tt * 3) * .05;
    const rep = a.flag('reported'); const bl = rep ? 0 : (Math.sin(tt * 5) > 0 ? 1 : .15); r.beacon0.material.emissiveIntensity = .3 + bl * 2.5; r.bL.intensity = bl * 4;
    if (a.flag('plants')) { if (r.plT === undefined) r.plT = 9; r.plT += dt; const k = sm(r.plT, .2, 1.4); r.pots.forEach(p => p.visible = r.plT < .2); for (const m of [r.oak, r.cactus, r.hya, r.horn]) { m.visible = true; m.scale.setScalar(Math.max(.01, k)); } r.drawer.position.z = .3 * sm(r.plT, 0, .6); }
    if (a.flag('exit0')) { if (r.exT === undefined) r.exT = 9; r.exT += dt; const k = sm(r.exT, 0, 1.2); r.doors0.forEach((h, i) => h.rotation.y = (i ? 1 : -1) * k * 1.3); r.kp0.material.emissive.setHex(0x00e676); }
  },
};
const MISSION_HTML = '<div class="hint"><b>🗺️ 밤 산책 미션 지도</b><br>① 야행성관 — 출구 번호를 찾아라!<br>② 광장 — 도장 미션을 풀고 사육사실로!<br>③ 사육사실 — 아기 동물에게 밤 우유를!</div>';
const NOTE0_HTML = '<p><b>캠프 미션 ① — 깨어 있는 동물을 찾아라!</b></p><p>출구 번호 네 자리 = 집마다 <b>사는 동물의 수</b>를 이 차례대로 써요.</p><p style="font-size:26px;text-align:center">🦉 → 🦇 → 🐒 → 🦊</p><p class="small">어두운 구석, 위쪽, 굴속까지 꼼꼼히! 몇몇은 꼭꼭 숨어 있어요. — 반달 쌤</p>';
/* ===================== 방 2: 눈 내린 동물원 광장 (x −18~18, z −13~13. 북쪽 −z = 맹수사, 동쪽 +x = 사파리, 남쪽 +z = 사육사실) ===================== */
const SAF = { x0: 26, z0: -3, d: 11 };   // 사파리 길 격자: 칸 (i, j) → (26 + 11i, −3 − 11j)
const node = (i, j) => [SAF.x0 + SAF.d * i, SAF.z0 - SAF.d * j];
const ROUTE = ['up', 'up', 'right', 'right', 'up', 'right'];
const TRAIL = [[11.6, 12.4], [13.2, 9.5], [15.4, 6.5], [16.7, 2.5], [16.9, -1.0], [16.2, -5.0], [13.5, -8.0], [9.0, -10.0], [3.5, -10.6], [-2.5, -10.4], [-7.0, -10.0], [-10.2, -9.6], [-11.8, -9.0]];
function pawTex(c) { return c.ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(120,140,170,.75)'; g.beginPath(); g.ellipse(64, 80, 24, 20, 0, 0, 7); g.fill(); for (const [x, y, r] of [[38, 46, 11], [58, 36, 12], [78, 38, 12], [94, 52, 9]]) { g.beginPath(); g.ellipse(x, y, r, r * 1.2, 0, 0, 7); g.fill(); } }); }
function pawTex3(c) { return c.ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(120,140,170,.75)'; g.beginPath(); g.ellipse(64, 82, 22, 18, 0, 0, 7); g.fill(); for (const [x, y, r] of [[42, 46, 12], [64, 34, 13], [86, 46, 12]]) { g.beginPath(); g.ellipse(x, y, r, r * 1.2, 0, 0, 7); g.fill(); } }); }
function paveTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#8d8a86'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const v = 128 + Math.floor(rr() * 26); g.fillStyle = `rgb(${v},${v - 4},${v - 8})`; g.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); } for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(240,246,252,${rr() * .5})`; g.fillRect(rr() * w, rr() * h, 3, 3); } }, rep); }
function trackSVG(k, big = 1) { const s = big * 70; const B = (x, y, rx, ry, f = '#5d4037') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`; let in_ = '';
  if (k === 'tiger' || k === 'lion') in_ = B(35, 46, 15, 12) + B(17, 25, 6, 8) + B(29, 17, 6, 8) + B(42, 17, 6, 8) + B(53, 25, 6, 8);
  if (k === 'bear') in_ = B(35, 48, 20, 12) + [12, 23, 35, 47, 58].map(x => B(x, 26, 5, 7) + `<path d="M${x} 19 l0 -9" stroke="#5d4037" stroke-width="2"/>`).join('');
  if (k === 'tapir') in_ = B(30, 44, 11, 9) + B(18, 28, 6, 8) + B(30, 22, 6, 8) + B(42, 28, 6, 8) + B(51, 40, 4, 5) + `<g transform="translate(36 0)">${B(14, 60, 0, 0)}</g>`;
  if (k === 'giraffe') in_ = `<path d="M22 12 C 8 30, 12 58, 30 60 C 32 40, 32 26, 22 12 Z M46 12 C 60 30, 56 58, 38 60 C 36 40, 36 26, 46 12 Z" fill="#5d4037"/>`;
  if (k === 'zebra') in_ = `<path d="M14 54 C 10 20, 58 20, 54 54 L 44 54 C 46 34, 22 34, 24 54 Z" fill="#5d4037"/>`;
  return `<svg viewBox="0 0 70 70" width="${s}" height="${s}">${in_}</svg>`; }
const TRACKS = [['tiger', '시베리아호랑이', '둥근 발바닥, 발가락 4개, 발톱 자국 없음 (약 15 cm)'], ['lion', '사자', '호랑이와 비슷, 발가락 4개 (약 13 cm)'], ['bear', '불곰', '발가락 5개, 넓은 발바닥, 긴 발톱 자국 (약 25 cm)'], ['tapir', '말레이맥', '둥근 발굽 발가락 — 앞발 4개, 뒷발 3개 (어른 약 17 cm, 아기는 훨씬 작아요)'], ['giraffe', '기린', '두 쪽으로 갈라진 큰 발굽 (약 30 cm)'], ['zebra', '얼룩말', '말발굽처럼 하나로 된 발굽 (약 12 cm)']];
const TRACKBOARD_HTML = () => '<p><b>🐾 동물 발자국 안내판</b> — 눈 오는 날, 발자국으로 동물을 알아봐요!</p><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">' + TRACKS.map(([k, n, d]) => `<div style="text-align:center;font-size:13px;background:#f5efe0;border-radius:8px;padding:4px">${trackSVG(k)}<br><b>${n}</b><br>${d}</div>`).join('') + '</div>';
function printsSVG() { const F = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="0" cy="8" rx="7" ry="6" fill="#7f93b3"/><ellipse cx="-8" cy="-3" rx="3.6" ry="4.6" fill="#7f93b3"/><ellipse cx="-2" cy="-8" rx="3.6" ry="4.6" fill="#7f93b3"/><ellipse cx="5" cy="-6" rx="3.6" ry="4.6" fill="#7f93b3"/><ellipse cx="10" cy="2" rx="2.4" ry="3" fill="#7f93b3"/></g>`, H = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="0" cy="8" rx="7" ry="6" fill="#7f93b3"/><ellipse cx="-7" cy="-3" rx="3.8" ry="4.8" fill="#7f93b3"/><ellipse cx="0" cy="-8" rx="3.8" ry="4.8" fill="#7f93b3"/><ellipse cx="7" cy="-3" rx="3.8" ry="4.8" fill="#7f93b3"/></g>`;
  let s = '<rect width="420" height="200" fill="#eef3f8"/>'; for (let i = 0; i < 6; i++) { const x = 40 + i * 62, y = 110 + (i % 2 ? -24 : 24); s += (i % 2 ? H : F)(x, y, 90) + (i % 2 ? '' : ''); } s += T(70, 40, '앞발', 15, '#455a64') + T(132, 40, '뒷발', 15, '#455a64') + '<path d="M20 180 L400 180" stroke="#90a4ae" stroke-width="2"/><path d="M40 180 l0 -6 M102 180 l0 -6" stroke="#90a4ae" stroke-width="2"/>' + T(71, 196, '10 cm', 12, '#607d8b') + '<path d="M370 110 l30 0 l-8 -6 M400 110 l-8 6" stroke="#ef5350" stroke-width="3" fill="none"/>' + T(380, 92, '가는 쪽', 12, '#ef5350');
  return SV('0 0 420 200', 420, s, '#eef3f8'); }
/* 도장 문제: 4 × 4 칸 무늬 · 동물 · 글자 */
function stampSVG(kind, tf = 'id', size = 84) { const W = 100; let inner = '';
  if (kind === 'grid') { const cells = [[0, 0], [0, 1], [0, 2], [1, 2], [3, 0], [2, 3]]; inner = '<rect x="10" y="10" width="80" height="80" fill="#fff" stroke="#999"/>' + [1, 2, 3].map(i => `<path d="M${10 + i * 20} 10 v80 M10 ${10 + i * 20} h80" stroke="#ccc"/>`).join('') + cells.map(([x, y], i) => `<rect x="${10 + x * 20}" y="${10 + y * 20}" width="20" height="20" fill="${i === 4 ? '#1e88e5' : '#e53935'}"/>`).join(''); }
  if (kind === 'giraffe') inner = '<rect x="10" y="10" width="80" height="80" fill="#fff"/><path d="M26 86 L30 58 L34 86 M44 86 L46 58 L50 86 M24 60 C 26 48, 52 46, 58 56 L 62 24 L 70 16 L 78 20 L 74 26 L 68 26 L 64 58 C 60 66, 30 68, 24 60 Z" fill="#f9a825" stroke="#6d4c41" stroke-width="2"/><circle cx="72" cy="20" r="1.6" fill="#111"/><path d="M68 14 l-1 -5 M72 13 l1 -5" stroke="#6d4c41" stroke-width="2"/>';
  if (kind === 'word') inner = '<rect x="10" y="10" width="80" height="80" fill="#fff"/><text x="50" y="66" font-size="44" text-anchor="middle" fill="#c62828" font-family="Jua, sans-serif" transform="translate(100 0) scale(-1 1)">맥</text>';
  const T2 = { id: '', lr: 'translate(100 0) scale(-1 1)', r90: 'rotate(90 50 50)', r180: 'rotate(180 50 50)', ud: 'translate(0 100) scale(1 -1)' }[tf];
  return `<svg viewBox="0 0 ${W} ${W}" width="${size}" height="${size}" style="background:#fff;border-radius:8px"><g transform="${T2}">${inner}</g></svg>`; }
function stampQs() { const opt = (k, tfs) => tfs.map(t => stampSVG(k, t, 74));
  return [
    ['<b>1.</b> 이 도장을 찍으면? (손잡이 ▲가 위)<br>' + stampSVG('grid', 'id', 96), opt('grid', ['id', 'r90', 'lr', 'r180']), 2],
    ['<b>2.</b> 기린 도장을 찍으면?<br>' + stampSVG('giraffe', 'id', 96), opt('giraffe', ['r180', 'lr', 'id', 'r90']), 1],
    ['<b>3.</b> 글자 도장을 찍으면?<br>' + stampSVG('word', 'id', 96), opt('word', ['id', 'r180', 'r90', 'lr']), 3],
  ]; }
function safariMapSVG() { const X = i => 60 + i * 90, Y = j => 330 - j * 90; let s = '<rect width="400" height="380" fill="#eef3f8"/>';
  s += `<path d="M20 ${Y(2) - 45} C 140 ${Y(2) - 55}, 260 ${Y(2) - 35}, 390 ${Y(2) - 45}" stroke="#90caf9" stroke-width="16" fill="none"/>` + T(355, Y(2) - 52, '얼어붙은 개울', 11, '#1565c0');
  const E = (a, b, cut) => `<path d="M${X(a[0])} ${Y(a[1])} L${X(b[0])} ${Y(b[1])}" stroke="${cut ? '#cfd8dc' : '#8d6e63'}" stroke-width="10" stroke-linecap="round"/>`;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { if (i < 3) s += E([i, j], [i + 1, j]); if (j < 3 && !(j === 2 && i !== 2 && i !== 0)) s += E([i, j], [i, j + 1]); }
  s += `<rect x="${X(2) - 12}" y="${Y(2) - 52}" width="24" height="16" fill="#a1887f" stroke="#5d4037"/>` + T(X(2) + 40, Y(2) - 38, '나무다리', 11, '#5d4037');
  s += `<rect x="${X(0) - 12}" y="${Y(2) - 52}" width="24" height="16" fill="#b3e5fc" stroke="#0277bd"/><path d="M${X(0) - 14} ${Y(2) - 56} l28 22 M${X(0) + 14} ${Y(2) - 56} l-28 22" stroke="#e53935" stroke-width="4"/>` + T(X(0) + 46, Y(2) - 60, '얼음 다리(공사 중)', 11, '#c62828');
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s += `<circle cx="${X(i)}" cy="${Y(j)}" r="7" fill="#fff" stroke="#6d4c41" stroke-width="3"/>`;
  s += `<text x="${X(1)}" y="${Y(1) + 9}" font-size="28" text-anchor="middle">🐻</text>` + T(X(1), Y(1) + 30, '곰 굴(겨울잠)', 11, '#4e342e');
  s += `<text x="${X(2)}" y="${Y(0) + 9}" font-size="28" text-anchor="middle">🐺</text>` + T(X(2), Y(0) + 30, '늑대 쉼터', 11, '#37474f');
  s += `<text x="${X(0) + 44}" y="${Y(2) + 34}" font-size="22" text-anchor="middle">🦁</text>` + T(X(0) + 44, Y(2) + 50, '사자 바위', 11, '#e65100');
  s += `<text x="${X(1) + 46}" y="${Y(1) - 36}" font-size="22" text-anchor="middle">🦌</text>`;
  s += `<rect x="${X(0) - 34}" y="${Y(0) + 14}" width="68" height="22" rx="6" fill="#2e7d32"/>` + T(X(0), Y(0) + 30, '사파리 뒷문', 12, '#fff');
  s += `<rect x="${X(3) - 40}" y="${Y(3) - 38}" width="80" height="24" rx="6" fill="#c62828"/>` + T(X(3), Y(3) - 21, '정문·동물병원', 12, '#fff');
  s += '<g transform="translate(360 330)"><circle r="18" fill="#fff" stroke="#607d8b"/><path d="M0 -14 L5 0 L0 -4 L-5 0 Z" fill="#c62828"/><text y="-20" font-size="12" text-anchor="middle" font-family="Jua">북</text></g>';
  return SV('0 0 400 380', 400, s, '#eef3f8'); }
const SAFARI_RULES = '<ul style="margin:4px 0 0;padding-left:18px;font-size:14px"><li>🐻 <b>곰 굴</b> 앞 갈림길은 지나지 않아요. (엔진 소리에 겨울잠이 깨요)</li><li>🐺 <b>늑대 쉼터</b> 갈림길에는 차가 들어가지 않아요.</li><li>❄️ 얼어붙은 개울은 <b>나무다리</b>로만 건너요.</li><li>🦁 사자 바위 옆은 지나가도 괜찮아요. (창문 닫고 천천히)</li><li>그리고 <b>가장 짧은 길</b>로! 화살표 하나 = 갈림길 한 칸.</li></ul>';
const room2 = {
  id: 'plaza', name: '눈 내린 동물원 광장',
  bounds: { type: 'rect', hw: 18, hd: 13 },
  start: { x: -16.0, z: 2.0, yaw: -Math.PI / 2 },
  backStart: { x: 5.0, z: 10.6, yaw: 0 },
  bg: 0x0b1226, exposure: 1.2, models: ['lion', 'lionF', 'tapir', 'tapirBaby', 'wolf', 'wolf2', 'jeep', 'owl', 'bat', 'batW', 'loris', 'fennec', 'fennecEars', 'frog', 'reindeer'], decoys: ['fountain', 'shop', 'vending', 'snowman', 'zoomap', 'nightdoor'],
  sparkY: { prints: 1.0, trackboard: 2.6, kiosk: 3.4, tigeryard: 2.8, reeds: 2.2, stamps: 2.2, keeperdoor: 3.0, gate: 3.6, safarimap: 2.6, jeep: 3.2 },
  intro: '하얀 눈이 펑펑. 광장 곳곳에 빨간 경보등이 번쩍번쩍… 눈 위에 작은 발자국이 길게 이어져 있어요.',
  hints: [
    '눈 위 <b>발자국</b>을 살펴보고, <b>동물 발자국 안내판</b>과 견주어 <b>AI 경보기</b>에 진짜 주인을 알려요. 사육사실 문은 옆 <b>도장대</b>를 보고 도장 미션을 풀면 열려요.',
    '발자국은 둥근 발가락이 앞발 4개, 뒷발 3개! 호랑이는 발가락이 늘 4개예요. 도장은 찍으면 <b>왼쪽과 오른쪽이 바뀌어요</b>(손잡이 ▲가 위). 갈대숲의 아기는 따뜻한 우유로 달래고 이동장에 넣어요. 사파리 길은 곰 굴·늑대 쉼터·공사 중 다리를 피한 가장 짧은 길!',
    'AI 경보기: <b>말레이맥</b>. 도장 미션: ③ → ② → ④ 번째 그림(왼쪽·오른쪽이 바뀐 것). 갈대숲에 🍼 따뜻한 우유병 → 🧺 이동장. 카드키로 사파리 뒷문 → 지프 길 안내: <b>⬆️ ⬆️ ➡️ ➡️ ⬆️ ➡️</b>.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, obj, col } = c; const P = c.scene; const r = { P, camR: c.camera, beacons: [] }; const S = new THREE.Group(); SEED = 2930;
    r.hemi = new THREE.HemisphereLight(0x8a9cd0, 0x2a3040, .9); P.add(r.hemi); P.add(new THREE.AmbientLight(0x3a4670, .45)); const moonL = new THREE.DirectionalLight(0xc0d0ff, .55); moonL.position.set(-30, 40, 20); P.add(moonL);
    r.sky = skySphere(c, starSkyTex(c, 2931, ['#040818', '#0c1636', '#27325e', '#1c2440', '#141a2c']), 60); P.add(r.sky); r.moon = moonSprite(c, 7); P.add(r.moon); r.mtn = mountainRing(c, 54, 12, ['#1b2440', '#121a30'], 3); r.mtn.position.y = 4; P.add(r.mtn);
    r.fog = new THREE.Fog(0x161d36, 30, 90);
    /* 땅 */
    const snow = M(0xffffff, { r: .9, map: snowTex(c, [40, 40]) }); const gr = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), snow); gr.rotation.x = -Math.PI / 2; gr.position.set(20, 0, -10); S.add(gr);
    const pave = new THREE.Mesh(new THREE.CircleGeometry(7.5, 40), M(0xffffff, { r: .85, map: paveTex(c, [3, 3]), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); pave.rotation.x = -Math.PI / 2; pave.position.set(0, .01, 1); S.add(pave);
    const pathM = M(0xffffff, { r: .85, map: paveTex(c, [1, 6]), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); for (const [x, z, w, d] of [[-12, 2, 12, 2.6], [5, 9, 2.6, 6], [10, -3, 14, 2.6], [0, -8, 2.6, 8]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), pathM); p.rotation.x = -Math.PI / 2; p.position.set(x, .008, z); S.add(p); }
    /* 발자국 */
    { const t4 = pawTex(c), t3 = pawTex3(c); const m4 = new THREE.MeshBasicMaterial({ map: t4, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), m3 = new THREE.MeshBasicMaterial({ map: t3, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      const pts = []; for (let i = 0; i < TRAIL.length - 1; i++) { const [x0, z0] = TRAIL[i], [x1, z1] = TRAIL[i + 1]; const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / .5)); for (let k = 0; k < n; k++) pts.push([x0 + (x1 - x0) * k / n, z0 + (z1 - z0) * k / n, Math.atan2(x1 - x0, z1 - z0)]); }
      pts.forEach(([x, z, a], i) => { const side = i % 2 ? 1 : -1; const p = new THREE.Mesh(new THREE.PlaneGeometry(.16, .16), i % 2 ? m3 : m4); p.rotation.set(-Math.PI / 2, 0, a + Math.PI); p.position.set(x + Math.cos(a) * side * .09, .02, z - Math.sin(a) * side * .09); S.add(p); }); }
    /* 야행성관 건물(서쪽) */
    { const b = new THREE.Group(); const wm = M(0x1a2442, { r: .85 }); b.add(at(box(8, 6, 16, wm), -22, 3, 2)); b.add(at(box(8.4, .3, 16.4, M(0xf1f6fa, { r: .8 })), -22, 6.1, 2)); const dm = M(0x0d1220); b.add(at(box(.1, 2.6, 2.4, M(0x37474f)), -17.98, 1.3, 2)); const dr = at(box(.12, 2.4, 2.0, new THREE.MeshBasicMaterial({ color: 0x2a3560 })), -17.95, 1.2, 2); b.add(dr);
      const sg = label(c, 4.6, .8, '🌙 야행성 동물관 · 달빛 숲', '#0d1530', '#ffe9b0', 34); sg.position.set(-17.9, 4.3, 2); sg.rotation.y = Math.PI / 2; P.add(sg); S.add(b); for (let z = -5; z <= 9; z += 7) { const w = at(box(.06, 1.2, 1.6, basicM(c, 0x3a4a80)), -17.96, 2.6, z); S.add(w); }
      const nh = new THREE.Group(); nh.position.set(-17.6, 0, 2); P.add(nh); nh.add(hitBox(c, .5, 2.6, 2.4)); obj('nightdoor', nh, [-16.4, 2], '야행성관 문', 1.6); }
    /* 사육사실 건물(남쪽) */
    { const wood = M(0xffffff, { r: .85, map: plankTex(c, [4, 1], [120, 82, 52], { vert: true }) }); const b = new THREE.Group(); b.add(at(box(14, 4, 7, wood), 7, 2, 16.5)); const roof = M(0x2e5a3a, { r: .8 }); const rf = at(box(15, .3, 8, roof), 7, 4.3, 16.5); b.add(rf); b.add(at(box(15, .25, 8, M(0xf1f6fa, { r: .8 })), 7, 4.55, 16.5));
      for (const x of [1.6, 9.0]) { b.add(at(box(1.8, 1.1, .06, basicM(c, 0xffc477)), x, 2.0, 12.98)); b.add(at(box(1.9, .08, .1, M(0x4e342e)), x, 1.42, 12.98)); }
      b.add(at(box(1.5, 2.4, .08, M(0x5d4037, { r: .7 })), 5, 1.2, 12.97)); b.add(at(box(.12, .5, .04, M(0xffc107, { m: .3 })), 5.55, 1.15, 12.92)); S.add(b);
      const sg = label(c, 5.2, .6, '사육사실 · 아기 동물 육아실', '#2e5a3a', '#fff8e1', 30); sg.position.set(5.6, 3.4, 12.94); sg.rotation.y = Math.PI; P.add(sg);
      r.kdoorL = new THREE.PointLight(0xffc477, 4, 8, 1.3); r.kdoorL.position.set(5, 3, 11.8); P.add(r.kdoorL);
      const bd = new THREE.Group(); bd.position.set(11.6, 0, 12.97); P.add(bd); bd.add(at(box(1.0, 2.0, .06, M(0x795548, { r: .7 })), .45, 1.0, 0)); bd.rotation.y = .5; const gap = at(box(.9, 1.9, .04, basicM(c, 0xffb050)), 11.55, .95, 12.99); S.add(gap);
      const kh = new THREE.Group(); kh.position.set(5, 0, 12.7); P.add(kh); kh.add(hitBox(c, 1.8, 2.6, .4)); obj('keeperdoor', kh, [5, 11.4], '사육사실 문', 1.8);
      for (let x = -.5; x <= 14.5; x += 3) col(x, 13.4, .2); }
    /* 도장대 */
    { const st = new THREE.Group(); st.position.set(1.8, 0, 11.6); P.add(st); st.add(at(cyl(.25, .3, 1.0, M(0x6d4c41), 10), 0, .5, 0)); st.add(at(box(.9, .5, .6, M(0xff8f00, { r: .6 })), 0, 1.25, 0)); const fc = label(c, .8, .4, '🐯 도장 미션 ②', '#ff8f00', '#3e2723', 26); fc.position.set(0, 1.25, -.31); fc.rotation.y = Math.PI; st.add(fc); for (let i = 0; i < 3; i++) { st.add(at(cyl(.06, .06, .14, M(0x5d4037), 8), -.25 + i * .25, 1.57, 0)); st.add(at(cyl(.08, .08, .04, M(0xc62828), 10), -.25 + i * .25, 1.49, 0)); } st.add(at(box(.9, .04, .6, M(0xf1f6fa)), 0, 1.52, 0)); col(1.8, 11.6, .55); obj('stamps', st, [1.8, 10.4], '도장대', 1.6); }
    /* 맹수사(북쪽) */
    { const stone = M(0x6b6f78, { r: .9, map: noiseTex(c, [4, 1], [107, 111, 120], 18, 1400, 3) }); S.add(at(box(19, .9, .6, stone), .5, .45, -13.3)); const gl = new THREE.Mesh(new THREE.PlaneGeometry(19, 1.6), glassM(c, 0xbfe6ff, .12)); gl.position.set(.5, 1.7, -13.35); P.add(gl); for (let x = -9; x <= 10; x += 2.4) S.add(at(box(.08, 1.7, .08, M(0x37474f)), x, 1.75, -13.35));
      const moat = new THREE.Mesh(new THREE.PlaneGeometry(19, 2.6), M(0xa8c8e0, { r: .2, e: 0x203040, ei: .3 })); moat.rotation.x = -Math.PI / 2; moat.position.set(.5, -.4, -15); S.add(moat); for (const z of [-13.7, -16.3]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(19, .45), stone); w.position.set(.5, -.2, z); w.rotation.y = z < -15 ? 0 : Math.PI; S.add(w); }
      const yard = new THREE.Mesh(new THREE.PlaneGeometry(22, 12), snow); yard.rotation.x = -Math.PI / 2; yard.position.set(.5, .02, -22.4); S.add(yard);
      const rk = M(0x5f6670, { r: .9 }); for (const [x, z, s] of [[-5, -19, 1.4], [6, -20, 1.8], [2, -23, 1.1], [-7.5, -24, 1.6]]) { const b = boulder(c, s, rk, x); b.position.set(x, s * .5, z); S.add(b); S.add(at(ell(c, s * .9, s * .25, s * .9, M(0xf1f6fa)), x, s * .95, z)); }
      S.add(rod(c, [-2, .3, -18], [1.5, .25, -17.2], .22, M(0x5d4037), 7)); const pool = new THREE.Mesh(new THREE.CircleGeometry(2.2, 24), M(0xb3d4ea, { r: .2 })); pool.rotation.x = -Math.PI / 2; pool.position.set(-2, .03, -22); S.add(pool);
      const house = new THREE.Group(); house.add(at(box(9, 3.2, 3.4, stone), 0, 1.6, 0)); house.add(at(box(9.6, .35, 4, M(0xf1f6fa)), 0, 3.35, 0)); for (const x of [-2.2, 2.2]) house.add(at(box(1.2, 1.6, .06, M(0x3e2723)), x, .8, 1.72)); const hs = label(c, 2.4, .4, '내실', '#37474f', '#fff', 30); hs.position.set(0, 2.5, 1.73); house.add(hs); house.position.set(.5, 0, -27); S.add(house);
      const sg = lines(c, 2.6, .9, [['🐯 시베리아호랑이 ‘태백’', '#e65100', 34], '눈과 추위를 좋아해요 · 몸무게 약 200 kg'], '#fffde7', '#333', 26); sg.position.set(-4.5, 1.3, -12.95); P.add(sg);
      const th = new THREE.Group(); th.position.set(.5, 0, -13.2); P.add(th); th.add(hitBox(c, 6, 2.6, .4)); obj('tigeryard', th, [.5, -12.0], '맹수사 운동장', 2.2); }
    hotspot(c, 'prints', 2.5, -10.6, 2.2, .5, 1.2, [2.5, -9.3], '눈 위 발자국', 1.8);
    /* 갈대 연못(북서쪽) */
    { const ice = new THREE.Mesh(new THREE.CircleGeometry(1, 32), M(0xc4dcec, { r: .15, e: 0x1a2a3a, ei: .3, polygonOffset: true, polygonOffsetFactor: -1 })); ice.rotation.x = -Math.PI / 2; ice.scale.set(3.4, 2.4, 1); ice.position.set(-12.8, .015, -8.0); S.add(ice);
      const reedM = M(0xb89a5a, { r: .9 }), headM = M(0x6d4c41, { r: .9 }); SEED = 2941; for (let i = 0; i < 70; i++) { const a = rr() * 6.28, rad = 2.6 + rr() * 1.6; const x = -12.8 + Math.cos(a) * rad * 1.2, z = -8.0 + Math.sin(a) * rad * .9 - (Math.sin(a) < 0 ? .8 : 0); if (Math.sin(a) > .3 && Math.cos(a) > -.2) continue; const h = 1.2 + rr() * .8; S.add(rod(c, [x, 0, z], [x + (rr() - .5) * .3, h, z + (rr() - .5) * .3], .015, reedM, 4)); if (rr() < .6) S.add(at(cyl(.035, .035, .22, headM, 6), x, h - .1, z)); }
      r.baby = tapirBaby(c, tapirTex(c)); r.baby.position.set(-13.6, 0, -10.6); r.baby.rotation.y = .4; P.add(r.baby); r.babyEyes = [-1, 1].map(k => { const e = eyeGlow(c, 0xfff9c4, .03); e.position.set(-13.4 + k * .09, .5, -10.2); P.add(e); return e; });
      const rh = new THREE.Group(); rh.position.set(-12.4, 0, -8.6); P.add(rh); rh.add(hitBox(c, 4, 1.8, 3)); obj('reeds', rh, [-10.6, -7.0], '갈대 연못', 2.2); col(-12.8, -8.0, 2.4); col(-14.8, -8.4, 1.6); }
    /* 분수(가운데, 얼어 있음) */
    { const fm = M(0x9e9e9e, { r: .7 }); S.add(at(cyl(2.2, 2.3, .6, fm, 32), 0, .3, 1)); S.add(at(cyl(2.0, 2.0, .05, M(0xcfe6f5, { r: .1 }), 32), 0, .58, 1)); S.add(at(cyl(.3, .4, 1.6, fm, 12), 0, 1.4, 1)); S.add(at(cyl(.9, .5, .2, fm, 16), 0, 2.2, 1));
      const br = M(0x8d6e3c, { r: .4, m: .5 }); const st = new THREE.Group(); st.position.set(0, 2.3, 1); st.add(at(ell(c, .32, .3, .55, br), 0, .55, 0)); st.add(rod(c, [0, .7, .4], [0, 1.6, .7], .1, br, 8)); st.add(at(ell(c, .12, .1, .2, br), 0, 1.65, .82)); for (const [x, z] of [[-.15, .3], [.15, .3], [-.15, -.3], [.15, -.3]]) st.add(at(cyl(.05, .05, .5, br, 6), x, .2, z)); S.add(st);
      for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; const ic = new THREE.Mesh(new THREE.ConeGeometry(.05, .35, 5), M(0xe1f5fe, { r: .1 })); ic.rotation.x = Math.PI; ic.position.set(Math.cos(a) * .85, 1.98, 1 + Math.sin(a) * .85); S.add(ic); }
      col(0, 1, 2.5); const fh = new THREE.Group(); fh.position.set(0, 0, 1); P.add(fh); fh.add(hitBox(c, 4.4, 1.2, 4.4)); obj('fountain', fh, [0, -2.0], '얼어붙은 분수', 2.0); }
    /* 안내판들 */
    { const tb = new THREE.Group(); tb.position.set(-4.6, 0, -6.6); tb.rotation.y = .5; P.add(tb); for (const s of [-1, 1]) tb.add(at(box(.1, 2.2, .1, M(0x5d4037)), s * .95, 1.1, 0)); const face = screen(c, 1.9, 1.2, 512, 324, (g, w, h) => { g.fillStyle = '#f5efe0'; g.fillRect(0, 0, w, h); TXT(g, '🐾 동물 발자국 안내판', w / 2, 34, 34, '#4e342e'); for (let i = 0; i < 6; i++) { const x = 90 + (i % 3) * 165, y = 120 + Math.floor(i / 3) * 110; g.fillStyle = '#6d4c41'; g.beginPath(); g.ellipse(x, y, 22, 18, 0, 0, 7); g.fill(); for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x - 24 + k * 16, y - 30, 7, 9, 0, 0, 7); g.fill(); } TXT(g, TRACKS[i][1], x, y + 40, 22, '#3e2723'); } }); face.position.set(0, 1.6, .06); tb.add(face); tb.add(at(box(2.0, 1.3, .06, M(0x6d4c41)), 0, 1.6, 0)); col(-4.6, -6.6, .7); obj('trackboard', tb, [-3.8, -5.2], '동물 발자국 안내판', 1.8);
      const zm = new THREE.Group(); zm.position.set(-8, 0, 6.2); zm.rotation.y = 2.3; P.add(zm); for (const s of [-1, 1]) zm.add(at(box(.1, 2.3, .1, M(0x37474f)), s * 1.05, 1.15, 0)); const zf = screen(c, 2.0, 1.3, 512, 333, (g, w, h) => { g.fillStyle = '#e8f5e9'; g.fillRect(0, 0, w, h); TXT(g, '별빛 동물원 안내도', w / 2, 30, 32, '#1b5e20'); g.fillStyle = '#a5d6a7'; g.fillRect(30, 60, w - 60, h - 90); const P2 = [['야행성관', 70, 160], ['광장', 220, 170], ['맹수사', 220, 90], ['사육사실', 260, 250], ['사파리', 380, 150], ['정문·숙소·동물병원', 400, 80]]; for (const [n, x, y] of P2) { g.fillStyle = '#2e7d32'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); TXT(g, n, x, y + 22, 18, '#1b5e20'); } g.strokeStyle = '#c62828'; g.lineWidth = 3; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(220, 170); g.lineTo(380, 150); g.lineTo(400, 80); g.stroke(); }); zf.position.set(0, 1.65, .06); zm.add(zf); zm.add(at(box(2.1, 1.4, .06, M(0x37474f)), 0, 1.65, 0)); col(-8, 6.2, .8); obj('zoomap', zm, [-7, 5.0], '동물원 안내도', 1.8);
      const sm2 = new THREE.Group(); sm2.position.set(15.8, 0, -8.6); sm2.rotation.y = -Math.PI / 2; P.add(sm2); for (const s of [-1, 1]) sm2.add(at(box(.1, 2.3, .1, M(0x5d4037)), s * 1.05, 1.15, 0)); const sf = screen(c, 2.0, 1.4, 400, 280, (g, w, h) => { g.fillStyle = '#eef3f8'; g.fillRect(0, 0, w, h); TXT(g, '겨울 사파리 길 안내도', w / 2, 24, 26, '#33691e'); g.strokeStyle = '#8d6e63'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(60 + i * 90, 60); g.lineTo(60 + i * 90, 250); g.stroke(); g.beginPath(); g.moveTo(60, 60 + i * 63); g.lineTo(330, 60 + i * 63); g.stroke(); } TXT(g, '🐻', 150, 187, 26); TXT(g, '🐺', 240, 250, 26); }); sf.position.set(0, 1.65, .06); sm2.add(sf); sm2.add(at(box(2.1, 1.5, .06, M(0x5d4037)), 0, 1.65, 0)); col(15.8, -8.6, .8); obj('safarimap', sm2, [14.6, -8.6], '사파리 길 안내도', 1.8); }
    /* AI 경보기 */
    { const k = new THREE.Group(); k.position.set(5, 0, -7.6); P.add(k); k.add(at(cyl(.12, .16, 3.2, M(0x455a64, { m: .3, r: .5 }), 10), 0, 1.6, 0)); k.add(at(box(.9, .7, .12, M(0x263238)), 0, 1.45, .14)); r.kScr = screen(c, .78, .58, 256, 190, (g, w, h) => drawKiosk(g, w, h, false)); r.kScr.position.set(0, 1.45, .21); k.add(r.kScr); k.add(at(box(.4, .25, .3, M(0xeceff1)), 0, 3.0, .1)); k.add(at(cyl(.08, .08, .1, M(0x111111), 10).rotateX(Math.PI / 2), 0, 3.0, .28)); const bc = at(sph(.14, M(0xff1744, { e: 0xff1744, ei: 2 }), 10), 0, 3.35, 0); k.add(bc); r.beacons.push(bc); const sg = label(c, 1.0, .2, 'AI 맹수 경보기', '#263238', '#ffeb3b', 22); sg.position.set(0, 1.95, .21); k.add(sg); col(5, -7.6, .4); obj('kiosk', k, [5, -6.3], 'AI 경보기', 1.6); }
    /* 경보 기둥 · 가로등 · 벤치 · 나무 · 눈사람 · 가게 */
    for (const [x, z] of [[-9, -12], [10, -12], [17, 4], [-16, 8]]) { S.add(at(cyl(.07, .09, 3.4, M(0x37474f), 8), x, 1.7, z)); const bc = at(sph(.16, M(0xff1744, { e: 0xff1744, ei: 2 }), 10), x, 3.5, z); P.add(bc); r.beacons.push(bc); col(x, z, .2); }
    r.alarmL = new THREE.PointLight(0xff2020, 0, 20, 1.3); r.alarmL.position.set(0, 4, -6); P.add(r.alarmL);
    for (const [x, z] of [[-6, -4], [6, -3], [-6, 7], [8, 7], [-13, -2], [13, -9], [-12, 10]]) { const lp = lampPost(c); lp.position.set(x, 0, z); S.add(lp); col(x, z, .2); }
    for (const [x, z, I] of [[-6, -4, 6], [6, -3, 6], [-6, 7, 5], [8, 7, 5], [13, -9, 5]]) { const L = new THREE.PointLight(0xffd8a0, I, 13, 1.25); L.position.set(x, 3.3, z); P.add(L); }
    const bm = M(0x6d4c41, { r: .8 }), snowM = M(0xf4f8fb, { r: .8 }); for (const [x, z, ry] of [[-3.6, 4.6, 2.6], [3.6, 4.6, -2.6], [-3.4, -3.0, .6], [9.5, -1.0, -1.6]]) { const b = bench(c, bm, snowM); b.position.set(x, 0, z); b.rotation.y = ry; S.add(b); col(x, z, .8); }
    SEED = 2951; for (const [x, z, h] of [[-16, -11, 5], [-16.5, 11.5, 4.5], [16.5, 11, 5], [-1, 12.2, 3.6], [-14, 4.5, 4], [12, -12, 4.5], [-9, -12.6, 4], [16.8, -12, 4]]) { const t = snowPine(c, h); t.position.set(x, 0, z); S.add(t); col(x, z, .7); }
    for (let i = 0; i < 26; i++) { const a = rr() * 6.28; const x = Math.cos(a) * (24 + rr() * 8), z = Math.sin(a) * (20 + rr() * 6); if (x > 18 || (z < -14 && Math.abs(x) < 11)) continue; const t = snowPine(c, 4 + rr() * 3); t.position.set(x, 0, z); S.add(t); }
    { const sn = new THREE.Group(); sn.position.set(10, 0, 4); P.add(sn); sn.add(at(sph(.55, snowM, 16), 0, .5, 0)); sn.add(at(sph(.38, snowM, 16), 0, 1.25, 0)); sn.add(at(new THREE.Mesh(new THREE.ConeGeometry(.06, .3, 8), M(0xff7043)).rotateX(Math.PI / 2), 0, 1.25, .45)); for (const k of [-1, 1]) sn.add(at(sph(.04, M(0x111111), 6), k * .12, 1.36, .33)); sn.add(at(cyl(.3, .3, .3, M(0xc62828), 14), 0, 1.65, 0)); const ss = label(c, .7, .2, '4학년 2반 작품', '#ffffff', '#c62828', 22); ss.position.set(0, .4, .56); sn.add(ss); col(10, 4, .6); obj('snowman', sn, [9.2, 5.2], '눈사람', 1.5); }
    { const sh = new THREE.Group(); sh.position.set(-12, 0, 11); P.add(sh); sh.add(at(box(4.4, 2.8, 2.6, M(0xfff3e0, { r: .8 })), 0, 1.4, 0)); const aw = at(box(4.8, .12, 1.2, M(0xffffff, { r: .7, map: noiseTex(c, [1, 1], [230, 90, 70], 30, 300, 6) })), 0, 2.7, -1.6); aw.rotation.x = -.3; sh.add(aw); sh.add(at(box(3.6, 1.4, .06, M(0x90a4ae, { m: .3, r: .5 })), 0, 1.2, -1.32)); const sg = label(c, 2.4, .4, '기념품 가게', '#d84315', '#fff', 30); sg.position.set(0, 2.25, -1.34); sg.rotation.y = Math.PI; sh.add(sg); col(-12, 11, 2.2); col(-10.4, 11, 1.4); col(-13.6, 11, 1.4); obj('shop', sh, [-12, 8.8], '기념품 가게', 1.8);
      const vd = new THREE.Group(); vd.position.set(-5.8, 0, 12.2); P.add(vd); vd.add(at(box(1.0, 1.9, .8, M(0xc62828, { r: .5 })), 0, .95, 0)); vd.add(at(box(.7, 1.0, .04, M(0xeceff1, { e: 0xfff8e1, ei: .5 })), -.05, 1.25, -.41)); col(-5.8, 12.2, .7); obj('vending', vd, [-5.8, 11.0], '자판기', 1.5); }
    /* 동쪽 울타리 + 사파리 뒷문 */
    { const fm = M(0x6d4c41, { r: .85 }); for (const [z0, z1] of [[-13.5, -5.6], [-.4, 13.5]]) { const L = z1 - z0; const f = new THREE.Group(); for (const y of [.5, 1.3, 2.1]) f.add(at(box(.08, .1, L, fm), 0, y, 0)); for (let k = 0; k <= Math.round(L / 1.5); k++) f.add(at(box(.14, 2.4, .14, fm), 0, 1.2, -L / 2 + k * L / Math.round(L / 1.5))); f.position.set(18.3, 0, (z0 + z1) / 2); S.add(f); }
      const arch = new THREE.Group(); arch.position.set(18.3, 0, -3); P.add(arch); for (const s of [-1, 1]) arch.add(at(box(.5, 4.2, .5, fm), 0, 2.1, s * 2.65)); arch.add(at(box(.6, .7, 6, fm), 0, 4.2, 0)); const as = label(c, 4.6, .5, '겨울 사파리 · 순찰 차량 전용', '#33691e', '#fff8e1', 30); as.position.set(-.31, 4.2, 0); as.rotation.y = -Math.PI / 2; arch.add(as);
      r.gates = [-1, 1].map(s => { const h = new THREE.Group(); h.position.set(0, 0, s * 2.4); arch.add(h); const pm = M(0x8d6e63, { r: .8 }); for (let k = 0; k < 5; k++) h.add(at(box(.1, 2.6, .44, pm), 0, 1.4, -s * (.25 + k * .48))); h.add(at(box(.12, .14, 2.4, M(0x4e342e)), 0, 2.3, -s * 1.2)); h.add(at(box(.12, .14, 2.4, M(0x4e342e)), 0, .7, -s * 1.2)); return h; });
      const rd = new THREE.Group(); rd.position.set(17.6, 0, -.3); P.add(rd); rd.add(at(box(.14, 1.2, .14, M(0x37474f)), 0, .6, 0)); rd.add(at(box(.2, .3, .2, M(0x263238)), 0, 1.3, 0)); r.reader = at(box(.12, .08, .04, M(0x111111, { e: 0xff1744, ei: 1.5 })), -.11, 1.35, 0); rd.add(r.reader);
      r.gateCol = { v: 18.0 }; const gx = { valueOf: () => r.gateCol.v }; for (let z = -4.6; z <= -1.4; z += .8) col(gx, z, .4);
      const gh = new THREE.Group(); gh.position.set(17.8, 0, -3); P.add(gh); gh.add(hitBox(c, .6, 3, 4.6)); obj('gate', gh, [16.4, -3], '사파리 뒷문', 2.0); }
    /* ----- 사파리(울타리 너머, 탈출 길) ----- */
    buildSafari(c, r, S);
    /* 지프 */
    { const J = safariJeep(c); r.jeep = J; J.g.position.set(40, 0, -3); J.g.rotation.y = -Math.PI / 2; P.add(J.g); J.g.visible = false;
      r.drv = person(c, { top: 0x4e6b2e, bot: 0x3e4a2a, sit: true, beanie: 0x4e342e, bearEars: true, beanieBand: 0xf5f5f5, scarf: 0xfdd835, s: .95 }); r.drv.g.position.set(.45, .92, -.25); J.g.add(r.drv.g);
      r.box = carrierBox(c); r.box.position.set(.35, 1.34, -1.25); r.box.scale.setScalar(.9); J.g.add(r.box); r.box.visible = false;
      r.head = new THREE.SpotLight(0xfff3d0, 0, 40, .55, .5, 1.2); r.head.position.set(0, 1.1, 2.1); J.g.add(r.head); r.head.target.position.set(0, 0, 14); J.g.add(r.head.target);
      const jh = new THREE.Group(); jh.position.set(19.4, 0, -3); P.add(jh); jh.add(hitBox(c, 1.2, 2.4, 4)); obj('jeep', jh, [16.6, -3.2], '반달 쌤의 지프', 2.4); }
    /* 끝 장면 사람들·엄마 맥 */
    { r.kids = []; const cols = [[0xe53935, 0x1565c0], [0x43a047, 0x37474f], [0xfdd835, 0x5d4037], [0x8e24aa, 0x263238], [0x1e88e5, 0x424242], [0xff7043, 0x3949ab]]; cols.forEach(([t, b], i) => { const p = person(c, { top: t, bot: b, s: .78, coat: t, beanie: [0xffffff, 0xf48fb1, 0x90caf9][i % 3], scarf: [0xfdd835, 0x80deea, 0xffab91][i % 3], pony: i % 2 ? 0xffeb3b : null, bob: i === 2 }); p.g.position.set(57 + (i % 3) * .9, 0, -44.5 + Math.floor(i / 3) * .9); P.add(p.g); r.kids.push(p); });
      r.teacher = person(c, { top: 0x37474f, bot: 0x263238, coat: 0x6d4c41, scarf: 0xc62828, glasses: true, bob: true }); r.teacher.g.position.set(55.6, 0, -43.6); P.add(r.teacher.g); r.vet = person(c, { top: 0xffffff, bot: 0x546e7a, coat: 0xffffff, glasses: true, hair: 0x5d4037 }); r.vet.g.position.set(66.5, 0, -38.0); r.vet.g.rotation.y = -1.2; P.add(r.vet.g);
      r.mom = tapirAdult(c); r.mom.position.set(65.2, 0, -36.3); r.mom.rotation.y = -Math.PI / 2; P.add(r.mom); }
    /* 내리는 눈 */
    r.snow = snowfall(c, 900, 40, 12, 40, .1); P.add(r.snow);
    r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    nightdoor(a) { a.toast('야행성관으로 돌아가요.', 1000); a.goRoom(0); },
    prints(a, sel) { if (sel) { a.wrongItem(); return; } a.done('prints'); a.look('🐾 눈 위의 발자국', printsSVG() + '<p>아주 작은 발자국이 사육사실 쪽에서 시작해 사파리 뒷문까지 갔다가… 맹수사 앞을 지나 <b>갈대 연못</b> 쪽으로 이어져요.</p><p>발가락이 둥글고 뭉툭해요. 큰 발자국과 작은 발자국이 번갈아 찍혔는데, <b>앞발은 발가락 4개, 뒷발은 3개</b>예요. 길이는 손가락 하나만 해요(약 7 cm).</p>', 'prints'); },
    trackboard(a, sel) { if (sel) { a.wrongItem(); return; } a.done('trackboard'); a.look('🐾 동물 발자국 안내판', TRACKBOARD_HTML(), 'tracks'); },
    kiosk(a, sel) { if (sel) { a.wrongItem(); return; }
      if (a.flag('reported')) { a.look('📟 AI 맹수 경보기', '<p>화면: <b>“줄무늬 동물 = 말레이맥(맹수 아님). 경보 단계: 낮음.”</b></p><p class="small">빨간 경보등이 꺼졌어요.</p>'); return; }
      a.lock({ type: 'pick', title: '📟 AI 맹수 경보기 — 발자국 확인', intro: '<p>화면: <b>“21:04 줄무늬 동물 발견 — 호랑이일 가능성 97%. 맹수 탈출 경보!”</b></p><div style="background:#263238;color:#cfd8dc;border-radius:8px;padding:6px;text-align:center;font-size:13px">' + SV('0 0 220 90', 220, '<rect width="220" height="90" fill="#37474f"/><ellipse cx="110" cy="55" rx="34" ry="20" fill="#6d4c3d"/><path d="M80 52 h60 M82 60 h56 M86 46 h48" stroke="#eee" stroke-width="2" stroke-dasharray="7 4"/><ellipse cx="146" cy="50" rx="14" ry="12" fill="#6d4c3d"/><path d="M158 52 l10 6" stroke="#4e342e" stroke-width="6"/>' + T(110, 18, 'CCTV 21:04 (흐릿함)', 11, '#b0bec5'), '#37474f') + '줄무늬는 보이지만 너무 흐려요…</div><p>“카메라가 헷갈릴 수 있어요. <b>눈 위 발자국의 주인</b>을 골라 다시 알려 주세요.”</p>',
        items: TRACKS.map(([k, n]) => ({ k, n, svg: trackSVG(k, .9) })), need: ['tapir'],
        ok: '삐빅! “다시 확인했어요. 줄무늬 동물 = 말레이맥. 맹수가 아니에요!”', onSolve: () => { a.setFlag('reported'); a.done('kiosk'); const r = a.refsOf(1); if (r && r.kScr) redraw(r.kScr.material.map, (g, w, h) => drawKiosk(g, w, h, true)); setTimeout(() => { const alive = a.has('radio'); if (!alive) { a.look('📟 AI 맹수 경보기', a.has('radio2') ? '<p>📻 “말레이맥? 그럼 <b>육아실의 아기 맥 ‘수박이’</b>가 맞구나! 줄무늬 때문에 카메라가 착각했어.”</p><p>“경보가 낮아졌으니 <b>사파리 뒷문</b>을 카드키로 열 수 있어. 문이 열리면 바로 지프 몰고 갈게!”</p>' : '<p>화면: <b>“줄무늬 동물 = 말레이맥(맹수 아님). 경보 단계: 낮음. 사파리 뒷문 잠금을 풀 수 있어요.”</b></p><p class="small">꺼진 무전기를 살려서 반달 쌤께 알려야 해요.</p>', 'w3x'); return; } a.look('📻 반달 쌤', '<p>“말레이맥? 맥이라고?! 그럼… <b>육아실의 아기 맥 ‘수박이’</b>야! 줄무늬가 있으니까 카메라가 호랑이로 착각했구나.”</p><p>“사육사실로 가 봐! 문은 옆 <b>도장대</b>의 캠프 미션 ②로 열려. 수박이 우유 시간이 밤 10시인데… 지지직… 배터리가… 지지—”</p><p class="small">뚝. 무전기 불이 꺼졌어요.</p>', 'w3'); if (alive) { a.take('radio'); setTimeout(() => a.give('radiodead', '배터리가 다 됐어요. 건전지가 있으면…'), 400); } }, 1300); } }); },
    tigeryard(a, sel) { if (sel) { a.wrongItem(); return; } a.done('tigeryard'); if (a.flag('cctv')) { a.look('🐯 맹수사 운동장', '<p>운동장은 텅 비었지만 이제 무섭지 않아요. CCTV에서 봤듯이 <b>태백이는 내실에서 쿨쿨</b> 자고 있어요. 겨울밤에는 내실 문이 닫혀요.</p>'); return; } a.look('🐯 맹수사 운동장', '<p>유리 너머 넓은 운동장에 눈이 소복이 쌓였어요. 바위, 통나무, 얼어붙은 물웅덩이… 그런데 <b>호랑이가 안 보여요!</b></p><p>정말 태백이가 탈출한 걸까요? 운동장 눈 위에는 호랑이 발자국이 하나도 없어요. 저 뒤 <b>내실</b> 문은 꼭 닫혀 있어요.</p><p class="small">사육사실에 CCTV가 있을 거예요.</p>', 'tyard'); },
    reeds(a, sel) { const r = a.refsOf(1);
      if (a.flag('caught')) { a.toast('갈대 연못이 고요해요. 수박이는 이동장 속에서 새근새근.', 1600); return; }
      if (!a.flag('milked')) {
        if (sel === 'milk') { a.take('milk'); a.setFlag('milked'); if (r) r.milkT = 0; a.toast('따뜻한 우유병을 내밀자… 바스락!', 1800); setTimeout(() => a.look('🍼 줄무늬 탈출범의 정체!', MILKED_HTML, 'suba'), 2600); return; }
        if (sel === 'carrier') { a.toast('이동장을 들이밀자 갈대숲 더 깊이 쏙 숨어 버렸어요. 먼저 배고픈 아기를 달래야겠어요.', 2400); return; }
        if (sel) { a.wrongItem(); return; }
        a.done('reeds0'); a.look('🌾 갈대 연못', '<p>얼어붙은 연못가 갈대숲에서 <b>“삐이— 삐이—”</b> 휘파람 같은 소리가 나요. 갈대 사이로 작은 눈 두 개가 반짝!</p><p>다가가면 바스락, 더 깊이 숨어요. 몹시 배고프고 추운 것 같아요.</p><p class="small">발자국이 여기서 멈췄어요.</p>', 'reeds'); return; }
      if (sel === 'carrier') { a.take('carrier'); a.setFlag('caught'); a.done('reeds'); if (r) r.boxT = 0; a.toast('수박이가 이동장 속 담요 위로 폴짝!', 1800); setTimeout(() => a.give('babybox', '이제 엄마에게 데려다줘요. 사파리 뒷문으로!'), 1900); return; }
      if (sel) { a.wrongItem(); return; } a.toast('수박이가 내 발치에 꼭 붙어 있어요. 이동장에 태워 데려가요.', 2000); },
    stamps(a, sel) { if (sel) { a.wrongItem(); return; } a.done('stamps'); a.look('🐯 도장대 — 캠프 미션 ②', '<p>도장 세 개가 걸려 있어요. 고무 면에 새긴 그림을 보면…</p><div style="display:flex;gap:10px;justify-content:center">' + ['grid', 'giraffe', 'word'].map(k => stampSVG(k, 'id', 90)).join('') + '</div><p>안내: <b>“손잡이의 ▲ 표시가 위로 오게 잡고 꾹! 종이에 찍힌 무늬를 맞히면 사육사실 문이 열려요.”</b></p><p class="small">도장을 종이에 찍으면 무늬가 어떻게 바뀔까요? 손바닥에 도장을 찍었다고 생각해 봐요.</p>', 'stamps'); },
    keeperdoor(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('door2')) { a.goRoom(2); return; }
      a.lock({ type: 'quiz', title: '🚪 사육사실 문 — 도장 미션 ②', intro: '<p>문 옆 화면: <b>“도장을 종이에 찍었을 때 나오는 무늬를 고르세요.”</b></p>', qs: stampQs(), ok: '딸깍! 사육사실 문이 열렸어요.', onSolve: () => { a.setFlag('door2'); a.done('keeperdoor'); setTimeout(() => a.goRoom(2), 1400); } }); },
    gate(a, sel) { const r = a.refsOf(1);
      if (a.flag('gate')) { if (!a.flag('radio2')) a.toast('문은 열렸지만 아무도 없어요… 무전기로 반달 쌤께 알려야 해요.', 2400); else a.toast('지프가 기다리고 있어요!', 1400); return; }
      if (sel === 'card') { if (!a.flag('reported')) { a.toast('삐빅! “맹수 탈출 경보 중에는 열 수 없어요.” AI 경보기에 발자국 주인부터 알려요.', 2600); return; }
        a.take('card'); a.setFlag('gate'); a.done('gate'); if (r) { r.gateT = 0; r.reader.material.emissive.setHex(0x00e676); } a.toast('삐빅! 사파리 뒷문이 끼이익— 열렸어요.', 2000);
        if (a.flag('radio2')) setTimeout(() => a.look('📻 반달 쌤', '<p>“문 열렸구나! 지금 지프 몰고 사파리 길로 가는 중이야. 조금만 기다려!”</p>', 'w5'), 1800); return; }
      if (sel) { a.wrongItem(); return; } a.look('🚧 사파리 뒷문', '<p>커다란 나무 문이에요. 위에는 <b>“겨울 사파리 · 순찰 차량 전용”</b>. 옆 기둥에 <b>카드키 읽는 곳</b>이 있어요.</p><p class="small">울타리 너머 눈 덮인 사파리 저 멀리… 정문 쪽 불빛이 보여요.</p>'); },
    jeep(a, sel) { if (!a.flag('jeepHere')) { if (a.flag('gate')) a.toast(a.flag('radio2') ? '지프가 오는 중이에요. 부르릉…' : '아무도 없어요. 무전기로 반달 쌤을 불러야 해요.', 1800); else a.toast('울타리 너머 눈 덮인 사파리예요.', 1400); return; }
      if (!a.has('babybox')) { a.look('🚙 반달 쌤', '<p>“왔구나! 많이 춥지? 그런데… <b>수박이</b>는? 아기를 두고 갈 순 없어. 갈대 연못 쪽 발자국을 따라가 봐. 우유로 달래서 이동장에 태워 와!”</p>'); return; }
      if (a.flag('ride')) return;
      a.lock({ type: 'dir', title: '🗺️ 길 안내 — “어느 길로 갈까?”', intro: '<p>반달 쌤: <b>“밤 사파리 길은 나도 처음이야. 네가 지도를 보고 길을 알려 줘! 북쪽이 위야.”</b></p>' + safariMapSVG() + SAFARI_RULES, answer: ROUTE, no: '곰 굴과 늑대 쉼터 갈림길을 지나지 않고, 나무다리로 개울을 건너는 가장 짧은 길을 다시 찾아봐요.',
        ok: '“좋아, 그 길로 출발!”', onSolve: () => { a.take('babybox'); a.setFlag('ride'); a.done('jeep'); const r = a.refsOf(1); if (r) r.rideT = 0; } }); },
    safarimap(a, sel) { if (sel) { a.wrongItem(); return; } a.done('safarimap'); a.look('🗺️ 겨울 사파리 길 안내도', safariMapSVG() + SAFARI_RULES, 'safarimap'); },
    fountain(a) { a.toast('분수가 꽁꽁 얼어 고드름이 주렁주렁. 꼭대기에는 코끼리 동상이 있어요.', 2000); },
    shop(a) { a.toast('기념품 가게는 문을 닫았어요. 진열장에 호랑이 인형이 잔뜩!', 1800); },
    vending(a) { a.toast('따뜻한 코코아 자판기… 동전이 없어요.', 1600); },
    snowman(a) { a.toast('낮에 우리 반이 만든 눈사람이에요. 빨간 모자를 쓴 채 꿋꿋이 서 있어요.', 2000); },
    zoomap(a) { a.look('🗺️ 별빛 동물원 안내도', '<p>야행성관 · 광장 · 맹수사 · 사육사실은 동물원 뒤쪽이에요. <b>정문·캠프 숙소·동물병원</b>은 사파리 건너편 동쪽 끝!</p><p class="small">걸어서 가는 길은 경보 때문에 모두 잠겼어요. 사파리를 가로지르는 순찰 길이 가장 빨라요.</p>'); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const C = r.camR; const sc = r.P.parent; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 1);
    if (sc && sc.isScene) sc.fog = r.fog;
    if (C) { r.sky.position.set(C.position.x, 0, C.position.z); r.mtn.position.set(C.position.x, 4, C.position.z); r.moon.position.set(C.position.x - 30, 24, C.position.z + 26); r.snow.position.set(C.position.x, 0, C.position.z); }
    snowStep(r.snow, dt, tt);
    if (live && !a.flag('w2') && !modalOn()) { a.setFlag('w2'); setTimeout(() => a.look('📻 반달 쌤', W2, 'w2'), 600); }
    /* 경보등 */
    const rep = a.flag('reported'); const bl = rep ? 0 : (Math.sin(tt * 5) > 0 ? 1 : .1); r.beacons.forEach(b => b.material.emissiveIntensity = rep ? .1 : .3 + bl * 2.6); r.alarmL.intensity = bl * 3;
    /* 수박이 */
    const b = r.baby; const milked = a.flag('milked'), caught = a.flag('caught');
    if (!milked) { b.position.set(-13.6, 0, -10.6); b.rotation.y = .4 + Math.sin(tt * .7) * .2; b.userData.head.rotation.x = Math.sin(tt * 2) * .1; r.babyEyes.forEach(e => e.visible = Math.sin(tt * 1.3) > -.8); }
    else { r.babyEyes.forEach(e => e.visible = false); if (r.milkT === undefined) r.milkT = 9; r.milkT += dt; const t = r.milkT; const k = sm(t, 0, 2.2); b.position.set(-13.6 + k * 2.6, 0, -10.6 + k * 2.9); b.rotation.y = .7; b.userData.legs.forEach((l, i) => l.rotation.x = t < 2.2 ? Math.sin(t * 12 + i * Math.PI) * .5 : 0); b.userData.head.rotation.x = t > 2.2 ? .25 + Math.sin(t * 6) * .08 : 0;
      if (caught) { if (r.boxT === undefined) r.boxT = 9; r.boxT += dt; b.visible = r.boxT < .8; } }
    /* 사파리 뒷문 */
    if (a.flag('gate')) { if (r.gateT === undefined) r.gateT = 9; r.gateT += dt; const k = sm(r.gateT, 0, 2); r.gates.forEach((h, i) => h.rotation.y = (i ? -1 : 1) * k * 1.45); if (k > .8) r.gateCol.v = 999; }
    /* 지프가 오기 */
    if (a.flag('gate') && a.flag('radio2') && !a.flag('ride')) { if (r.arrT === undefined) r.arrT = a.flag('jeepHere') ? 99 : 0; r.arrT += dt; const t = r.arrT; const J = r.jeep.g; J.visible = true; r.head.intensity = 30;
      if (t < 6) { const k = sm(t, 0, 6); const p = jeepArrive(k); J.position.set(p[0], 0, p[1]); J.rotation.y = p[2]; } else { J.position.set(21.2, 0, -3); J.rotation.y = -Math.PI / 2; if (!a.flag('jeepHere')) { a.setFlag('jeepHere'); a.toast('부르릉! 반달 쌤의 지프가 도착했어요. 지프를 눌러요!', 2600); } r.drv.arms[1].rotation.x = -2.4 + Math.sin(tt * 6) * .3; } }
    /* 탈출: 지프 타고 사파리 가로지르기 */
    if (a.flag('ride')) { rideFrame(r, dt, tt, a, live); if (C) { r.sky.position.set(C.position.x, 0, C.position.z); r.mtn.position.set(C.position.x, 4, C.position.z); r.moon.position.set(C.position.x - 30, 24, C.position.z + 26); r.snow.position.set(C.position.x, 0, C.position.z); } }
  },
};
const W2 = '<p>📻 “나왔구나! 광장이지? 눈이 많이 와서 길이 미끄러워. 조심해!”</p><p>“혹시 눈 위에 <b>발자국</b>이 보이니? 맹수 발자국인지 확인해서 광장의 <b>AI 경보기</b>에 진짜 주인을 알려 줘. 경보 단계를 낮춰야 문이 열려.”</p><p>“발자국 모양은 <b>동물 발자국 안내판</b>에 있어. 맹수사 앞에는 가까이 가지 말고!”</p><p class="small">(어디선가 또… <b>어흥—</b>)</p>';
const MILKED_HTML = '<p>갈대 사이로 쪼르르 나온 건… 갈색 몸에 하얀 줄무늬와 점무늬가 박힌 <b>아기 말레이맥 ‘수박이’</b>! 꼭 작은 수박 같아요.</p><p>수박이는 우유병을 꼭 물고 꿀꺽꿀꺽. 다 먹더니 내 다리에 얼굴을 비벼요.</p><p><b>줄무늬 탈출범의 정체</b>는 호랑이가 아니라 줄무늬 아기 맥이었어요. 흐릿한 카메라가 줄무늬만 보고 호랑이로 착각한 거예요.</p><p class="small">이제 🧺 이동장에 태워 데려가요.</p>';
function drawKiosk(g, w, h, ok) { g.fillStyle = ok ? '#1b5e20' : '#b71c1c'; g.fillRect(0, 0, w, h); TXT(g, ok ? '경보 단계: 낮음' : '⚠ 맹수 탈출 경보', w / 2, 40, 30, '#fff'); TXT(g, ok ? '말레이맥 (맹수 아님)' : '줄무늬 동물 · 호랑이 97%', w / 2, 95, 24, '#ffeb3b'); TXT(g, ok ? '사파리 순찰 길 열기 가능' : '발자국으로 다시 확인하세요', w / 2, 145, 20, '#fff'); }
function jeepArrive(k) { const pts = [[26, -18, 0], [26, -6.5, 0], [24.6, -3.6, -Math.PI / 4], [21.2, -3, -Math.PI / 2]]; const u = Math.min(2.999, k * 3), i = Math.floor(u), f = u - i; const A = pts[i], B = pts[i + 1]; return [lerp(A[0], B[0], f), lerp(A[1], B[1], f), lerp(A[2], B[2], f)]; }
/* ----- 사파리: 길·곰 굴·늑대 언덕·사자 바위·순록·개울·다리·정문 ----- */
function zzzSprite(c) { const t = c.ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#e3f2fd'; g.font = 'bold 40px Jua, sans-serif'; g.fillText('Z', 20, 100); g.font = 'bold 30px Jua, sans-serif'; g.fillText('z', 62, 62); g.font = 'bold 22px Jua, sans-serif'; g.fillText('z', 92, 30); }); const sp = new c.THREE.Sprite(new c.THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); sp.scale.set(1.4, 1.4, 1); return sp; }
function buildSafari(c, r, S) {
  const { THREE, M, box, cyl, sph, at } = c; const P = c.scene; SEED = 2961;
  const dirt = M(0xffffff, { r: .95, map: noiseTex(c, [1, 4], [150, 140, 128], 26, 1800, 3), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const road = (a, b, w = 3.2) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, L + w), dirt); p.rotation.x = -Math.PI / 2; p.rotation.z = Math.atan2(b[0] - a[0], -(b[1] - a[1])); p.position.set((a[0] + b[0]) / 2, .012, (a[1] + b[1]) / 2); S.add(p); };
  road([18.3, -3], node(0, 0));
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { if (i < 3) road(node(i, j), node(i + 1, j)); if (j < 3) { if (j === 2 && (i === 1 || i === 3)) { const a = node(i, 2); road(a, [a[0], -28.6]); const b = node(i, 3); road([b[0], -32.4], b); } else road(node(i, j), node(i, j + 1)); } }
  /* 갈림길 표지 */
  const postM = M(0x6d4c41, { r: .85 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const [x, z] = node(i, j); S.add(at(cyl(.06, .06, 1.6, postM, 6), x - 2.2, .8, z + 2.2)); S.add(at(box(.5, .3, .05, M(0xfff8e1)), x - 2.2, 1.5, z + 2.2)); }
  /* 개울과 다리 */
  const ice = new THREE.Mesh(new THREE.PlaneGeometry(80, 3.2), M(0xb5d6ee, { r: .1, e: 0x1a2c40, ei: .35 })); ice.rotation.x = -Math.PI / 2; ice.position.set(48, -.15, -30.5); S.add(ice);
  for (const z of [-28.7, -32.3]) for (let x = 10; x < 88; x += 3.2) { const m = at(ell(c, 1.9, .35, .6, M(0xf1f6fa, { r: .85 })), x + rr(), .0, z); S.add(m); }
  const wd = M(0x8d6e63, { r: .85 }), dk = M(0x5d4037, { r: .85 });
  { const [bx] = node(2, 2); for (let k = 0; k < 12; k++) S.add(at(box(3.4, .12, .34, wd), bx, .3, -33 + k * .44)); for (const s of [-1, 1]) { S.add(at(box(.12, .12, 5.4, dk), bx + s * 1.7, 1.1, -30.5)); for (let k = 0; k < 4; k++) S.add(at(box(.12, 1, .12, dk), bx + s * 1.7, .6, -32.6 + k * 1.4)); } }
  { const [bx] = node(0, 2); const ic = M(0xd7ecf7, { r: .2 }); for (let k = 0; k < 12; k++) if (k < 4 || k > 7) S.add(at(box(3.0, .1, .34, ic), bx, .2, -33 + k * .44)); for (const s of [-1, 1]) { const cn = new THREE.Group(); cn.add(at(new THREE.Mesh(new THREE.ConeGeometry(.22, .6, 10), M(0xff6d00, { r: .5 })), 0, .3, 0)); cn.add(at(cyl(.15, .17, .08, M(0xffffff), 10), 0, .32, 0)); cn.position.set(bx + s * 1.2, 0, -27.8); S.add(cn); } S.add(at(box(3.2, .35, .1, M(0xffffff, { map: c.ctex(256, 32, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#fff' : '#e53935'; g.beginPath(); g.moveTo(i * 32, h); g.lineTo(i * 32 + 16, 0); g.lineTo(i * 32 + 48, 0); g.lineTo(i * 32 + 32, h); g.fill(); } }) })), bx, .9, -27.7)); for (const s of [-1, 1]) S.add(at(box(.1, .9, .1, dk), bx + s * 1.5, .45, -27.7)); const sg = label(c, 1.6, .4, '얼음 다리 공사 중', '#ffeb3b', '#c62828', 28); sg.position.set(bx, 1.45, -27.6); P.add(sg); }
  /* 곰 굴 (겨울잠) */
  { const [x, z] = node(1, 1); const rk = M(0x6b6560, { r: .9 }); for (const [dx, dz, s] of [[-1.6, -1.2, 1.8], [1.4, -1.4, 1.6], [0, -2.2, 2.0], [-2.6, .4, 1.1], [2.4, .2, 1.0]]) { const b = boulder(c, s, rk, dx + 3); b.position.set(x + dx, s * .55, z + dz); S.add(b); S.add(at(ell(c, s * .8, s * .22, s * .8, M(0xf1f6fa)), x + dx, s * 1.05, z + dz)); } const hole = ell(c, .9, .8, .3, basicM(c, 0x0a0806)); hole.position.set(x - .1, .55, z - .5); S.add(hole); r.zzz = zzzSprite(c); r.zzz.position.set(x + .3, 2.8, z - .5); P.add(r.zzz); const sg = label(c, 2.0, .42, '쉿! 곰 굴 · 겨울잠 중', '#4e342e', '#ffe0b2', 26); sg.position.set(x - 1.6, 1.2, z + 2.2); sg.rotation.y = -.5; P.add(sg); S.add(at(box(.1, 1.2, .1, dk), x - 1.6, .6, z + 2.15)); }
  /* 늑대 언덕 */
  { const [x, z] = node(2, 0); S.add(at(ell(c, 5, 2.2, 4.2, M(0xeef3f8, { r: .9 })), x, 0, z - 3)); r.wolves = []; for (const [dx, dz, ry, howl] of [[0, -3.2, -1.2, 1], [-1.4, -2.2, -.6, 0], [1.2, -2.0, -2.2, 0]]) { const w = wolf(c, !howl); w.position.set(x + dx, 1.9 + (howl ? .15 : 0), z + dz); w.rotation.y = ry; if (!howl) w.userData.head.rotation.x = w.userData.glb ? 0 : .1; P.add(w); r.wolves.push(w); } const sg = label(c, 1.8, .4, '늑대 쉼터 · 진입 금지', '#37474f', '#fff', 26); sg.position.set(x - 2.6, 1.2, z + 2.0); P.add(sg); S.add(at(box(.1, 1.2, .1, dk), x - 2.6, .6, z + 1.95)); }
  /* 사자 바위 (따뜻한 바위) */
  { const hot = M(0x7a6458, { r: .8, e: 0xff7a40, ei: .1 }); for (const [x, z, s] of [[31.2, -20.6, 1.5], [32.6, -23.0, 1.2]]) { const b = boulder(c, s, hot, x); b.scale.y = .5; b.position.set(x, s * .25, z); S.add(b); } r.lions = []; for (const [x, z, male, ry] of [[31.0, -20.3, 1, -1.8], [32.4, -22.9, 0, -1.3], [29.6, -23.6, 0, -2.2]]) { const l = lion(c, !!male, { col: male ? 0xc8a064 : 0xd3ae74 }); l.position.set(x, male ? .55 : (x < 30 ? 0 : .45), z); l.rotation.y = ry; P.add(l); r.lions.push(l); } const L = new THREE.PointLight(0xff8a50, 5, 9, 1.4); L.position.set(31.5, 1.6, -21.6); P.add(L); const sg = label(c, 1.8, .4, '사자 바위 · 창문 닫기', '#e65100', '#fff', 26); sg.position.set(28.4, 1.3, -17.4); sg.rotation.y = -Math.PI / 2; P.add(sg); S.add(at(box(.1, 1.3, .1, dk), 28.4, .65, -17.4)); }
  /* 순록 */
  r.deer = []; for (const [x, z, ry] of [[41, -19.5, .8], [43.2, -20.6, -.4], [40.2, -21.8, 2.2]]) { const d = reindeer(c); d.position.set(x, 0, z); d.rotation.y = ry; P.add(d); r.deer.push(d); }
  /* 나무 */
  for (let i = 0; i < 60; i++) { const x = 20 + rr() * 62, z = 6 - rr() * 56; let ok = true; for (let ii = 0; ii < 4 && ok; ii++) { const [nx] = node(ii, 0); if (Math.abs(x - nx) < 4) ok = false; } for (let jj = 0; jj < 4 && ok; jj++) { const [, nz] = node(0, jj); if (Math.abs(z - nz) < 4) ok = false; } if (Math.abs(z + 30.5) < 4) ok = false; if (x > 52 && z < -32) ok = false; if (!ok) continue; const t = snowPine(c, 4 + rr() * 3.5); t.position.set(x, 0, z); S.add(t); }
  /* 정문 쪽: 동물병원·캠프 숙소·정문 */
  { const wall = M(0xf5f5f0, { r: .8 }), roof = M(0x37474f, { r: .7 }); const h = new THREE.Group(); h.position.set(69.5, 0, -40.5); h.add(at(box(8, 4, 6, wall), 0, 2, 0)); h.add(at(box(8.6, .3, 6.6, roof), 0, 4.15, 0)); h.add(at(box(8.6, .2, 6.6, M(0xf1f6fa)), 0, 4.35, 0)); for (const z of [-1.6, 1.6]) h.add(at(box(.06, 1.2, 1.4, basicM(c, 0xffe0a0)), -4.02, 2.2, z)); S.add(h); const sg = label(c, 3.8, .6, '🐾 별빛 동물병원', '#00695c', '#ffffff', 34); sg.position.set(65.45, 3.3, -40.5); sg.rotation.y = -Math.PI / 2; P.add(sg);
    const fm = M(0x8d6e63, { r: .85 }); for (const [a, b] of [[[63, -34.5], [65.5, -34.5]], [[63, -34.5], [63, -38.5]], [[63, -38.5], [65.5, -38.5]]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const f = new THREE.Group(); f.add(at(box(L, .1, .08, fm), 0, .9, 0)); f.add(at(box(L, .1, .08, fm), 0, .45, 0)); for (let k = 0; k <= Math.round(L / 1); k++) f.add(at(box(.1, 1.1, .1, fm), -L / 2 + k * L / Math.round(L / 1), .55, 0)); f.position.set((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2); f.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); S.add(f); }
    const hl = new THREE.PointLight(0xffe0a0, 7, 14, 1.3); hl.position.set(63.5, 3.2, -38); P.add(hl);
    const lodge = new THREE.Group(); lodge.position.set(56, 0, -49); lodge.add(at(box(9, 3.4, 5, M(0xffffff, { r: .85, map: plankTex(c, [3, 1], [150, 100, 62]) })), 0, 1.7, 0)); const rf = new THREE.Mesh(new THREE.ConeGeometry(6.6, 2.2, 4), M(0x6d2a1e, { r: .8 })); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, .6); rf.position.y = 4.5; lodge.add(rf); for (const x of [-2.6, 0, 2.6]) lodge.add(at(box(1.3, 1.0, .06, basicM(c, 0xffc477)), x, 1.9, 2.52)); S.add(lodge); const ls = label(c, 3.2, .5, '캠프 숙소', '#5d4037', '#fff8e1', 32); ls.position.set(56, 3.1, -46.45); P.add(ls); const ll = new THREE.PointLight(0xffc477, 6, 14, 1.3); ll.position.set(56, 3, -45); P.add(ll);
    const arch = new THREE.Group(); arch.position.set(78, 0, -36); for (const s of [-1, 1]) arch.add(at(box(.8, 5, .8, M(0x8d6e63)), 0, 2.5, s * 4)); arch.add(at(box(1, 1.2, 9, M(0x2e7d32)), 0, 5.2, 0)); S.add(arch); const as = label(c, 7, 1.0, '⭐ 별빛 동물원 ⭐', '#2e7d32', '#fff59d', 40); as.position.set(77.45, 5.2, -36); as.rotation.y = -Math.PI / 2; P.add(as);
    for (const [x, z] of [[60, -40], [66, -33], [72, -40]]) { const lp = lampPost(c); lp.position.set(x, 0, z); S.add(lp); } }
}
/* ----- 탈출 장면 ----- */
const RIDE_PTS = [[21.2, -3], [24.0, -3], [25.6, -4.3], [26, -6.5], [26, -14], [26, -22.4], [26.6, -24.4], [28.6, -25], [37, -25], [45.4, -25], [47.4, -25.6], [48, -27.6], [48, -30.5], [48, -33.4], [48.6, -35.4], [50.6, -36], [57, -36], [60.2, -36]];
const RIDE_LINES = [[3, '반달 쌤: “꽉 잡아! 사파리 길로 출발!”'], [14, '“쉿… 오른쪽 저 바위 굴이 곰 굴이야. 겨울잠 자는 중이니 살금살금.”'], [22, '“봐! 따뜻한 바위 위의 사자 가족. 아까 들린 ‘어흥’의 주인공이야. 밤마다 ‘여기는 우리 땅!’ 하고 울거든.”'], [36, '“눈밭의 순록들도 안녕! 이제 나무다리로 개울을 건너자.”'], [46, '덜컹덜컹… “늑대들이 달을 보며 노래하네. 아우우—”'], [58, '“저기 불 켜진 곳이 정문 동물병원이야. 수박이 엄마 ‘달님’이 오늘 밤 거기서 자거든.”']];
function rideFrame(r, dt, tt, a, live) {
  const THREE = a.THREE; const C = r.camR; const J = r.jeep.g;
  if (r.rideT === undefined) r.rideT = 0; r.rideT += dt; const t = r.rideT;
  if (!r.curve) { r.curve = new THREE.CatmullRomCurve3(RIDE_PTS.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal'); r.curve.arcLengthDivisions = 600; r.L = r.curve.getLength(); r.s = 0; r.lineI = 0; }
  if (t < 1.0) { fadeTo(r, t / 1.0); return; }
  if (!r.setup) { r.setup = 1; J.visible = true; r.box.visible = true; r.head.intensity = 40; hideHeroes(r); }
  fadeTo(r, Math.max(0, 1 - (t - 1.0) / .9));
  if (a.S) { a.S.x = 17; a.S.z = 12; }
  const L = r.L; const p = r.curve.getPointAt(Math.min(1, r.s / L)), tg = r.curve.getTangentAt(Math.min(.999, r.s / L));
  if (t > 1.6 && r.s < L) { let v = 6.2; const near = (x, z, R) => Math.hypot(p.x - x, p.z - z) < R; if (near(31, -21.5, 9)) v = 2.6; if (near(48, -30.5, 3.4)) v = 2.4; if (L - r.s < 9) v = Math.max(.5, (L - r.s) * .7); r.s = Math.min(L, r.s + v * dt); }
  const head = Math.atan2(tg.x, tg.z); const brY = Math.abs(p.x - 48) < 2.5 ? .3 * sm(2.9 - Math.abs(p.z + 30.5), 0, .5) : 0; J.position.set(p.x, 0, p.z); J.rotation.y = head; J.position.y = brY + Math.abs(Math.sin(t * 7)) * .02 * (r.s < L ? 1 : 0);
  r.drv.arms.forEach(ar => ar.rotation.x = -1.2); r.drv.g.visible = !(r.F > 1.2); r.drv.head.rotation.y = Math.sin(t * .8) * .15;
  while (r.lineI < RIDE_LINES.length && r.s >= RIDE_LINES[r.lineI][0]) { if (live) a.toast(RIDE_LINES[r.lineI][1], 3600); r.lineI++; }
  const done = r.s >= L - .05; if (done) { if (r.F === undefined) r.F = 0; r.F += dt; }
  const F = r.F || 0;
  /* 카메라: 오른쪽(조수석) 자리 */
  const up = sm(F, .3, 1.5); const lx = -.45, ly = lerp(2.02, 2.55, up) + brY, lz = lerp(-.05, .15, up), ch = Math.cos(head), shh = Math.sin(head); const cx = p.x + lx * ch + lz * shh, cz = p.z - lx * shh + lz * ch;
  let yaw = Math.atan2(-tg.x, -tg.z); let pitch = lerp(-.06, -.17, up);
  const looks = [[31.2, -21.4, 13, .9], [37, -14.5, 10, .7], [42, -20.5, 9, .6], [48, -6, 20, .5]]; for (const [x, z, R, k] of looks) { const d = Math.hypot(cx - x, cz - z); if (d < R) { const want = Math.atan2(-(x - cx), -(z - cz)); const w = (1 - d / R) * k; yaw = angLerp(yaw, want, Math.min(1, w * 1.6)); } }
  if (done) { const toMom = Math.atan2(-(64.6 - cx), -(-36.4 - cz)), toKids = Math.atan2(-(59 - cx), -(-40 - cz)); const w1 = sm(F, 0, 1.6), w2 = sm(F, 4.2, 5.6); yaw = angLerp(angLerp(yaw, toMom, w1), toKids, w2); }
  if (C) { C.position.set(cx, ly + (r.s < L ? Math.sin(t * 9) * .012 : 0), cz); C.rotation.set(pitch, yaw, 0); }
  /* 동물들 */
  if (r.zzz) r.zzz.position.y = 2.8 + Math.sin(tt * 1.5) * .2; r.wolves.forEach((w, i) => { if (i === 0) w.userData.head.rotation.x = (w.userData.glb ? 0 : -.75) + Math.sin(tt * .9) * .12; }); r.lions.forEach((l, i) => l.userData.head.rotation.y = Math.sin(tt * .5 + i) * .4); r.deer.forEach((d, i) => d.userData.head.rotation.x = .4 + Math.sin(tt * .7 + i) * .3);
  /* 도착 장면 */
  const b = r.baby; if (done) { r.box.visible = F < 1.0; if (F > 1.0) { b.visible = true; const k = sm(F, 1.0, 3.6); b.position.set(lerp(60.6, 64.0, k), 0, lerp(-35.0, -36.3, k)); b.rotation.y = Math.atan2(3.4, -1.3); b.userData.legs.forEach((l, i) => l.rotation.x = k < 1 ? Math.sin(F * 12 + i * Math.PI) * .5 : 0); if (k >= 1) { b.userData.head.rotation.x = .1 + Math.sin(F * 4) * .1; r.mom.userData.head.rotation.x = .25 + Math.sin(F * 3) * .08; } }
    if (!r.said1 && F > 1.2) { r.said1 = 1; if (live) a.toast('이동장 문을 열자 수박이가 폴짝! “삐이—” 엄마 ‘달님’에게 쪼르르 달려가 코를 비벼요.', 3600); }
    const kk = sm(F, 3.0, 5.4); r.kids.forEach((p2, i) => { const sx = 57 + (i % 3) * .9, sz = -44.5 + Math.floor(i / 3) * .9; const ex = 57.6 + i * .7, ez = -39.6 + (i % 2) * .5; p2.g.position.set(lerp(sx, ex, kk), Math.abs(Math.sin(F * 10 + i)) * .05 * (kk > 0 && kk < 1 ? 1 : 0), lerp(sz, ez, kk)); p2.g.rotation.y = Math.atan2(cx - p2.g.position.x, cz - p2.g.position.z); p2.arms[i % 2].rotation.x = F > 4 ? -2.6 + Math.sin(F * 8 + i) * .35 : 0; });
    r.teacher.g.position.set(lerp(55.6, 56.6, kk), 0, lerp(-43.6, -40.4, kk)); r.teacher.g.rotation.y = Math.atan2(cx - 56.6, cz + 40.4); r.teacher.arms[1].rotation.x = F > 4.5 ? -2.4 + Math.sin(F * 6) * .3 : 0;
    if (!r.said2 && F > 4.2) { r.said2 = 1; if (live) a.toast('“찾았다!” 우리 반 친구들과 선생님이 손전등을 흔들며 달려와요!', 3400); }
    if (!r.won && F > 8.0) { r.won = 1; a.win(); } }
}
/* ===================== 방 3: 사육사실·아기 동물 육아실 (x −8~8, z −5.6~5.6, 북쪽 문 = 광장) ===================== */
function cctvSVG() { const scr = (x, y, title, inner, cap, red) => `<g transform="translate(${x} ${y})"><rect width="128" height="96" rx="6" fill="#0d1b2a" stroke="${red ? '#ef5350' : '#455a64'}" stroke-width="3"/>${inner}<rect y="0" width="128" height="16" fill="#00000088"/>${T(64, 12, title, 10, '#cfd8dc')}${T(64, 90, cap, 10, red ? '#ffcdd2' : '#b2dfdb')}</g>`;
  const tiger = '<ellipse cx="64" cy="58" rx="34" ry="16" fill="#e08a2e"/><path d="M40 52 l4 12 M50 48 l3 16 M60 46 l2 18 M72 46 l-1 18 M82 49 l-3 14" stroke="#222" stroke-width="3"/><circle cx="94" cy="52" r="12" fill="#e08a2e"/><path d="M90 50 h3 M97 50 h3" stroke="#222" stroke-width="2"/><path d="M30 60 q -10 6 0 12" stroke="#e08a2e" stroke-width="5" fill="none"/>' + T(104, 34, 'z z', 12, '#e3f2fd');
  const yard = '<rect x="0" y="16" width="128" height="62" fill="#cfd8dc"/><ellipse cx="40" cy="60" rx="16" ry="8" fill="#90a4ae"/><ellipse cx="96" cy="56" rx="12" ry="7" fill="#90a4ae"/>';
  const crib = '<rect x="20" y="40" width="70" height="34" fill="#c8a165"/><path d="M20 40 v34 M38 40 v34 M56 40 v34 M74 40 v34 M90 40 v34" stroke="#6d4c41" stroke-width="2"/><rect x="100" y="26" width="18" height="48" fill="#ffb74d" opacity=".9"/>' + T(64, 34, '텅…', 12, '#ffe0b2');
  const plaza = '<rect x="0" y="16" width="128" height="62" fill="#b0bec5"/><ellipse cx="70" cy="58" rx="16" ry="8" fill="#6d4c3d"/><path d="M56 56 h28 M58 60 h24" stroke="#eee" stroke-width="2" stroke-dasharray="4 3"/><circle cx="88" cy="54" r="6" fill="#6d4c3d"/>' + T(40, 40, '?', 22, '#ef5350');
  const gate = '<rect x="0" y="16" width="128" height="62" fill="#90a4ae"/><rect x="40" y="26" width="48" height="50" fill="#8d6e63"/><path d="M64 26 v50" stroke="#4e342e" stroke-width="3"/>' + '<g fill="#5d6f87">' + [0, 1, 2, 3].map(i => `<ellipse cx="${30 + i * 8}" cy="${74 - i * 2}" rx="2" ry="1.5"/>`).join('') + '</g>';
  const reeds = '<rect x="0" y="16" width="128" height="62" fill="#1c2833"/>' + [10, 22, 34, 80, 96, 112].map(x => `<path d="M${x} 78 l2 -46" stroke="#8d7a4a" stroke-width="2"/>`).join('') + '<circle cx="58" cy="60" r="2" fill="#fff59d"/><circle cx="66" cy="60" r="2" fill="#fff59d"/>';
  let s = '<rect width="420" height="236" fill="#263238"/>';
  s += scr(4, 6, '① 맹수사 내실 2번 방', tiger, '태백 💤 20:00부터 계속 잠', false) + scr(146, 6, '② 맹수사 운동장', yard, '겨울밤엔 내실에서 자요', false) + scr(288, 6, '③ 아기 동물 육아실', crib, '20:52 뒷문 열림', true);
  s += scr(4, 122, '④ 광장 동쪽', plaza, '21:04 AI: 호랑이? 97%', true) + scr(146, 122, '⑤ 사파리 뒷문', gate, '20:58 작은 발자국', false) + scr(288, 122, '⑥ 갈대 연못', reeds, '21:10 반짝이는 눈 두 개', false);
  return SV('0 0 420 236', 420, s, '#263238'); }
const WB_HTML = '<div style="background:#fff;border:3px solid #90a4ae;border-radius:8px;padding:8px;font-size:15px"><b>12월 20일(토) 사육사실 일정</b><br>· 오후 4시: <b>달님(엄마 맥)</b> 건강 검진 → <b>정문 옆 동물병원</b>으로 이동, 오늘 밤은 병원에서 자요<br>· 수박이는 오늘 밤 처음으로 혼자 자요 — 밤 우유 꼭!<br>· 밤 9시부터: 캠프 밤 산책 미션 (반달)<hr><b>🍼 수박이 우유 일지</b> (하루에 <b>3과 1/4 L</b>를 먹어요)<br>아침 7시 — <b>1과 2/4 L</b> ✔<br>낮 1시 — <b>1과 1/4 L</b> ✔<br>밤 10시 — <b>남은 만큼</b> ( ? )<br><span style="color:#c62828">※ 분유 가루는 우유 <b>1/4 L마다 1숟가락</b></span></div>';
const TAPIR_HTML = '<p style="text-align:center">' + SV('0 0 300 120', 300, '<ellipse cx="90" cy="66" rx="58" ry="30" fill="#6d4c3d"/><path d="M40 58 h100 M44 68 h92 M50 78 h80" stroke="#f3e9d6" stroke-width="4" stroke-dasharray="12 6"/><circle cx="150" cy="58" r="20" fill="#6d4c3d"/><path d="M168 62 q 14 4 16 14" stroke="#3b2519" stroke-width="8" fill="none"/>' + T(90, 112, '아기 (줄무늬·점무늬)', 12, '#4e342e') + '<ellipse cx="230" cy="62" rx="44" ry="26" fill="#1d1a1a"/><rect x="214" y="37" width="34" height="51" fill="#eeeae2"/><circle cx="276" cy="54" r="16" fill="#1d1a1a"/>' + T(232, 112, '어른 (앞뒤는 검정·가운데 하양)', 12, '#4e342e'), '#fff8e1') + '</p><p><b>말레이맥</b> — 코가 짧은 코끼리처럼 길쭉해요. <b>아기 때는</b> 갈색 몸에 하얀 <b>줄무늬와 점무늬</b>가 있어서 꼭 ‘수박’ 같아요. 숲속 나뭇잎 사이로 햇빛이 얼룩덜룩 비치는 곳에서 몸을 숨기기 좋아요.</p><p>여섯 달쯤 지나면 줄무늬가 사라지고 엄마처럼 앞뒤는 까맣고 가운데는 하얀 몸이 돼요. 헤엄을 아주 잘하고, <b>“삐이—” 휘파람 같은 소리</b>로 엄마를 불러요.</p><p class="small">발가락: 앞발 4개 · 뒷발 3개</p>';
const SCALE_HTML = '<p>바닥에 놓인 큰 체중계와 기록지예요.</p><div style="background:#fffde7;border:2px dashed #a1887f;border-radius:8px;padding:8px"><b>⚖️ 아기 동물 몸무게 재는 법</b><br>아기 동물은 체중계 위에 가만히 있지 않아요! 사육사가 <b>안고 함께 잰 다음</b>, <b>사육사 몸무게를 빼요</b>.<hr>12월 20일 오후 3시<br>· 반달 쌤이 수박이를 안고 잰 무게: <b>85.2 kg</b><br>· 반달 쌤 혼자 잰 무게: <b>63.84 kg</b><br>· 수박이 몸무게: ( &nbsp;?&nbsp; ) kg</div>';
const room3 = {
  id: 'keeper', name: '사육사실·육아실',
  bounds: { type: 'rect', hw: 7.6, hd: 5.1 },
  start: { x: -2, z: -4.2, yaw: Math.PI },
  bg: 0x1a1410, exposure: 1.25, models: ['lion', 'lionF', 'tapir', 'tapirBaby', 'wolf', 'wolf2', 'jeep', 'owl', 'bat', 'batW', 'loris', 'fennec', 'fennecEars', 'frog', 'reindeer'], decoys: ['fridge', 'sofa', 'kettle'],
  sparkY: { cctv: 2.4, whiteboard: 2.3, pen: 1.4, tapirinfo: 2.2, scale: 1.0, locker: 2.2, shelf: 2.0, milkmachine: 1.7, firstaid: 2.0, keys: 2.1, backdoor: 2.2, keeperexit: 2.6 },
  intro: '따뜻한 사육사실! 그런데 육아실의 아기 침대가 텅 비었어요. 뒷문이 살짝 열려 찬 바람이 솔솔…',
  hints: [
    '서쪽 벽 <b>CCTV</b>로 정말 무슨 일이 있었는지 봐요. 북쪽 <b>화이트보드</b>의 우유 일지, 육아실 <b>체중계 기록지</b>를 읽고 <b>분유 제조기</b>와 <b>육아 사물함</b>을 열어요. 꺼진 무전기는 <b>구급함</b>의 건전지와 합쳐요.',
    '우유: 하루 3과 1/4 L에서 아침 1과 2/4 L, 낮 1과 1/4 L를 빼요. 분유는 1/4 L마다 1숟가락. 사물함: 85.2 − 63.84 — 소수점끼리 맞추어 세로로! 85.2는 85.20이에요. 빈 젖병은 선반에 있어요.',
    'CCTV를 보고, 선반의 🍼 빈 젖병을 골라 분유 제조기에 <b>2/4 L · 2숟가락</b>. 육아 사물함 <b>21.36</b> → 🧺 이동장. 📻 꺼진 무전기 + 🔋 건전지. 열쇠 걸이의 🪪 사파리 뒷문 카드키를 챙겨 광장으로!',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, obj, col } = c; const P = c.scene; const r = { P, camR: c.camera }; const S = new THREE.Group(); SEED = 2971;
    P.add(new THREE.HemisphereLight(0xfff1dc, 0x4a3a2a, 1.0)); P.add(new THREE.AmbientLight(0x7a6a5a, .5)); for (const [x, z] of [[-4, -1], [3, -1], [-1, 3.5]]) { const L = new THREE.PointLight(0xffe2b8, 7, 12, 1.25); L.position.set(x, 2.9, z); P.add(L); S.add(at(cyl(.3, .3, .05, M(0xffffff, { e: 0xfff3d0, ei: 1.5 }), 16), x, 3.17, z)); }
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 11.2), M(0xffffff, { r: .8, map: tileTex(c, [8, 6], [186, 170, 146], 'rgba(90,70,50,.35)', 4) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(16, 11.2), M(0xf5efe6, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = 3.2; S.add(ce);
    const wood = M(0xffffff, { r: .85, map: plankTex(c, [5, 1], [170, 128, 86], { vert: true }) });
    for (const [x, z, ry, w] of [[0, -5.6, 0, 16], [0, 5.6, Math.PI, 16], [-8, 0, Math.PI / 2, 11.2], [8, 0, -Math.PI / 2, 11.2]]) { const t = wood.map.clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / 3, 1); t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 3.2), M(0xffffff, { r: .85, map: t })); m.position.set(x, 1.6, z); m.rotation.y = ry; S.add(m); }
    /* 북쪽 벽: 문·창문·열쇠 걸이·화이트보드 */
    S.add(at(box(1.5, 2.4, .08, M(0x5d4037, { r: .7 })), -2, 1.2, -5.55)); S.add(at(box(.12, .5, .04, M(0xffc107, { m: .3 })), -1.45, 1.15, -5.5)); const ds = label(c, 1.2, .26, '광장으로', '#2e5a3a', '#fff', 26); ds.position.set(-2, 2.6, -5.54); P.add(ds);
    for (const x of [-5.6, 5.6]) { S.add(at(box(1.6, 1.0, .05, basicM(c, 0x1a2740)), x, 1.9, -5.57)); S.add(at(box(1.7, .08, .12, M(0x4e342e)), x, 1.38, -5.52)); }
    const eh = new THREE.Group(); eh.position.set(-2, 0, -5.4); P.add(eh); eh.add(hitBox(c, 1.6, 2.4, .3)); obj('keeperexit', eh, [-2, -4.3], '광장으로 나가는 문', 1.6);
    { const kb = new THREE.Group(); kb.position.set(-4.0, 0, -5.52); P.add(kb); kb.add(at(box(1.2, .8, .05, M(0x8d6e63)), 0, 1.7, 0)); for (let i = 0; i < 6; i++) { const x = -.45 + (i % 3) * .45, y = 1.95 - Math.floor(i / 3) * .4; kb.add(at(cyl(.015, .015, .08, M(0x9e9e9e, { m: .5 }), 6).rotateX(Math.PI / 2), x, y, .05)); const tag = at(box(.22, .14, .01, M([0xe53935, 0x43a047, 0x1e88e5, 0xfdd835, 0x8e24aa, 0xff7043][i])), x, y - .12, .04); kb.add(tag); if (i === 3) r.cardTag = tag; } const kl = label(c, 1.1, .16, '열쇠·카드 걸이', '#4e342e', '#fff', 22); kl.position.set(0, 2.2, .04); kb.add(kl); obj('keys', kb, [-4.0, -4.3], '열쇠 걸이', 1.5); }
    { const wb = screen(c, 2.4, 1.35, 512, 288, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); TXT(g, '12/20 일정 · 수박이 우유 일지', w / 2, 26, 26, '#1565c0'); const L = ['오후 4시 달님 → 동물병원 검진', '수박이 오늘 밤 혼자 — 밤 우유!', '하루 3과 1/4 L', '아침 1과 2/4 ✔  낮 1과 1/4 ✔', '밤 10시: 남은 만큼 ?', '분유 1/4 L마다 1숟가락']; L.forEach((s, i) => TXT(g, s, w / 2, 66 + i * 37, 23, i === 4 ? '#c62828' : '#333')); }); wb.position.set(2.4, 1.75, -5.54); P.add(wb); S.add(at(box(2.5, 1.45, .04, M(0xb0bec5, { m: .3 })), 2.4, 1.75, -5.58)); obj('whiteboard', wb, [2.4, -4.3], '화이트보드', 1.6); }
    /* 서쪽 벽: CCTV·책상·소파 */
    { const cw = new THREE.Group(); cw.position.set(-7.95, 0, -.6); cw.rotation.y = Math.PI / 2; P.add(cw); cw.add(at(box(3.4, 1.8, .1, M(0x263238)), 0, 1.95, 0)); const tex = [0, 1, 2, 3, 4, 5].map(i => c.ctex(128, 96, (g, w, h) => { g.fillStyle = ['#2b2418', '#90a4ae', '#3a2e1e', '#78909c', '#6d6458', '#0e1820'][i]; g.fillRect(0, 0, w, h); if (i === 0) { g.fillStyle = '#e08a2e'; g.beginPath(); g.ellipse(64, 60, 34, 14, 0, 0, 7); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 3; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(44 + k * 9, 50); g.lineTo(46 + k * 9, 70); g.stroke(); } } if (i === 2) { g.fillStyle = '#c8a165'; g.fillRect(20, 50, 60, 30); } if (i === 3) { g.fillStyle = '#6d4c3d'; g.beginPath(); g.ellipse(70, 60, 14, 8, 0, 0, 7); g.fill(); } if (i === 5) { g.fillStyle = '#fff59d'; g.fillRect(56, 50, 4, 4); g.fillRect(66, 50, 4, 4); } g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, 0, w, 14); g.fillStyle = i === 2 || i === 3 ? '#ff5252' : '#b2dfdb'; g.font = '11px sans-serif'; g.fillText('CAM ' + (i + 1), 4, 11); }));
      tex.forEach((t, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, .75), new THREE.MeshBasicMaterial({ map: t })); m.position.set(-1.1 + (i % 3) * 1.1, 2.35 - Math.floor(i / 3) * .82, .06); cw.add(m); });
      const dk = M(0x6d4c41, { r: .7 }); S.add(at(box(1.0, .08, 3.2, dk), -7.3, .8, -.6)); for (const z of [-2.0, .8]) S.add(at(box(.9, .8, .08, dk), -7.3, .4, z)); S.add(at(box(.5, .04, .3, M(0x37474f)), -7.3, .86, -.6)); const ch = new THREE.Group(); ch.add(at(box(.5, .08, .5, M(0x37474f)), 0, .5, 0)); ch.add(at(box(.5, .6, .08, M(0x37474f)), .22, .8, 0).rotateY(Math.PI / 2)); ch.add(at(cyl(.04, .04, .5, M(0x9e9e9e), 6), 0, .25, 0)); ch.position.set(-6.4, 0, -.4); S.add(ch);
      col(-7.3, -1.6, .6); col(-7.3, .4, .6); const ctv = new THREE.Group(); ctv.position.set(-7.6, 0, -.6); P.add(ctv); ctv.add(hitBox(c, .4, 1.8, 3.2, 1.95)); obj('cctv', ctv, [-6.3, -.6], 'CCTV 화면', 1.8); }
    { const so = new THREE.Group(); so.position.set(-6.9, 0, -3.9); P.add(so); const sm3 = M(0x5c6bc0, { r: .9 }); so.add(at(box(1.0, .45, 2.0, sm3), 0, .32, 0)); so.add(at(box(.3, .6, 2.0, sm3), -.38, .7, 0)); for (const s of [-1, 1]) so.add(at(box(1.0, .5, .25, sm3), 0, .5, s * .95)); col(-6.9, -4.4, .6); col(-6.9, -3.4, .6); obj('sofa', so, [-5.6, -3.9], '낡은 소파', 1.5); }
    /* 남쪽 벽: 냉장고·싱크대·분유 제조기·선반·구급함 */
    { const fr = new THREE.Group(); fr.position.set(-7.1, 0, 5.0); P.add(fr); fr.add(at(box(1.1, 2.0, .9, M(0xeceff1, { r: .4 })), 0, 1.0, 0)); fr.add(at(box(.05, .5, .05, M(0x9e9e9e, { m: .5 })), .4, 1.3, -.47)); const fl2 = label(c, .7, .18, '호랑이·사자 고기', '#ffffff', '#c62828', 20); fl2.position.set(0, 1.7, -.46); fl2.rotation.y = Math.PI; fr.add(fl2); col(-7.1, 5.0, .7); obj('fridge', fr, [-7.0, 3.8], '먹이 냉장고', 1.5);
      const cm = M(0xd7ccc8, { r: .6 }); S.add(at(box(4.6, .9, .7, M(0x8d6e63, { r: .8 })), -3.7, .45, 5.2)); S.add(at(box(4.7, .06, .76, cm), -3.7, .93, 5.2)); S.add(at(box(.8, .05, .5, M(0x90a4ae, { m: .5, r: .3 })), -5.2, .95, 5.2)); S.add(rod(c, [-5.2, .95, 5.45], [-5.2, 1.3, 5.3], .02, M(0x9e9e9e, { m: .5 }), 6)); for (let x = -5.8; x <= -1.6; x += .6) col(x, 5.2, .45);
      const kt = new THREE.Group(); kt.position.set(-4.3, .96, 5.1); P.add(kt); kt.add(at(cyl(.12, .14, .22, M(0xc62828, { r: .4 }), 12), 0, .11, 0)); kt.add(at(new THREE.Mesh(new THREE.TorusGeometry(.08, .015, 6, 12, Math.PI), M(0x212121)), 0, .25, 0)); obj('kettle', kt, [-4.3, 4.0], '전기 주전자', 1.4);
      const mm = new THREE.Group(); mm.position.set(-2.6, .96, 5.15); P.add(mm); mm.add(at(box(.7, .75, .5, M(0xfafafa, { r: .4 })), 0, .37, 0)); mm.add(at(box(.5, .22, .02, basicM(c, 0x0d47a1)), 0, .55, -.26)); r.mmScr = screen(c, .46, .18, 256, 100, (g, w, h) => { g.fillStyle = '#0d47a1'; g.fillRect(0, 0, w, h); TXT(g, '🍼 분유 제조기', w / 2, 34, 30, '#fff'); TXT(g, '양 · 숟가락 고르기', w / 2, 74, 24, '#bbdefb'); }); r.mmScr.position.set(0, .55, -.27); r.mmScr.rotation.y = Math.PI; mm.add(r.mmScr); mm.add(at(box(.24, .06, .2, M(0x90a4ae)), 0, .1, -.3)); obj('milkmachine', mm, [-2.6, 4.0], '분유 제조기', 1.5);
      const sh = new THREE.Group(); sh.position.set(-.8, 0, 5.4); P.add(sh); for (const y of [1.3, 1.75]) sh.add(at(box(1.4, .05, .35, M(0x8d6e63)), 0, y, 0)); for (let i = 0; i < 3; i++) sh.add(at(cyl(.1, .1, .3, M(0xfff8e1), 10), -.45 + i * .3, 1.48, 0)); r.bottleOnShelf = at(cyl(.06, .07, .26, M(0xe3f2fd, { r: .2 }), 10), .45, 1.9, 0); sh.add(r.bottleOnShelf); sh.add(at(sph(.05, M(0xffcc80), 8), .45, 2.06, 0)); obj('shelf', sh, [-.8, 4.2], '젖병 선반', 1.5);
      const fa = new THREE.Group(); fa.position.set(.9, 0, 5.55); P.add(fa); fa.add(at(box(.6, .45, .14, M(0xffffff, { r: .5 })), 0, 1.7, 0)); fa.add(at(box(.08, .26, .02, M(0xe53935)), 0, 1.7, -.08)); fa.add(at(box(.26, .08, .02, M(0xe53935)), 0, 1.7, -.08)); obj('firstaid', fa, [.9, 4.3], '구급함', 1.5); }
    /* 육아실(동쪽): 울타리 침대·보온등·안내판·체중계·사물함·뒷문 */
    { const pm = M(0xc8a165, { r: .8 }); const pen = new THREE.Group(); pen.position.set(5.2, 0, -3.1); P.add(pen); for (const [w, d, x, z] of [[3.2, .06, 0, -1.2], [3.2, .06, 0, 1.2], [.06, 2.4, -1.6, 0], [.06, 2.4, 1.6, 0]]) { pen.add(at(box(w, .08, d || .06, pm), x, .9, z)); } for (let k = 0; k <= 8; k++) { pen.add(at(box(.05, .9, .05, pm), -1.6 + k * .4, .45, -1.2)); pen.add(at(box(.05, .9, .05, pm), -1.6 + k * .4, .45, 1.2)); } for (let k = 0; k <= 6; k++) { pen.add(at(box(.05, .9, .05, pm), -1.6, .45, -1.2 + k * .4)); pen.add(at(box(.05, .9, .05, pm), 1.6, .45, -1.2 + k * .4)); }
      const straw = M(0xe0c070, { r: 1, map: noiseTex(c, [2, 2], [224, 192, 112], 30, 1600, 4) }); pen.add(at(box(3.1, .12, 2.3, straw), 0, .06, 0)); pen.add(at(ell(c, .5, .12, .4, straw), .3, .15, .2)); const toy = at(sph(.18, M(0x43a047, { r: .5 }), 14), -.8, .26, -.5); pen.add(toy); pen.add(at(box(.36, .02, .02, M(0x1b5e20)), -.8, .26, -.32)); const nm = label(c, 1.1, .26, '🍉 수박이 침대', '#fff8e1', '#4e342e', 24); nm.position.set(-.6, 1.12, 1.24); pen.add(nm);
      const hl = new THREE.PointLight(0xff5a30, 5, 4.5, 1.5); hl.position.set(5.2, 2.4, -3.1); P.add(hl); S.add(at(cyl(.12, .3, .3, M(0x212121), 12), 5.2, 2.7, -3.1)); S.add(at(sph(.14, M(0xff7043, { e: 0xff5722, ei: 2 }), 10), 5.2, 2.55, -3.1)); S.add(rod(c, [5.2, 3.2, -3.1], [5.2, 2.85, -3.1], .015, M(0x212121), 4));
      for (let k = -1.6; k <= 1.6; k += .5) { col(5.2 + k, -1.9, .3); col(5.2 + k, -4.3, .3); } col(3.6, -3.1, .4); col(6.8, -3.1, .4); obj('pen', pen, [5.2, -.9], '수박이 침대', 1.9); }
    { const ib = screen(c, 1.6, 1.1, 400, 275, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); TXT(g, '말레이맥을 소개해요', w / 2, 28, 30, '#4e342e'); g.fillStyle = '#6d4c3d'; g.beginPath(); g.ellipse(120, 130, 70, 38, 0, 0, 7); g.fill(); g.strokeStyle = '#f3e9d6'; g.lineWidth = 5; g.setLineDash([16, 8]); for (const y of [116, 130, 144]) { g.beginPath(); g.moveTo(60, y); g.lineTo(180, y); g.stroke(); } g.setLineDash([]); g.fillStyle = '#1d1a1a'; g.beginPath(); g.ellipse(290, 130, 70, 38, 0, 0, 7); g.fill(); g.fillStyle = '#eeeae2'; g.fillRect(262, 92, 50, 76); TXT(g, '아기', 120, 200, 26, '#4e342e'); TXT(g, '어른', 290, 200, 26, '#4e342e'); TXT(g, '아기는 수박 무늬!', w / 2, 245, 26, '#c62828'); }); ib.position.set(7.95, 1.8, -1.0); ib.rotation.y = -Math.PI / 2; P.add(ib); obj('tapirinfo', ib, [6.6, -.6], '말레이맥 안내판', 1.6); }
    { const sc = new THREE.Group(); sc.position.set(4.0, 0, 1.6); P.add(sc); sc.add(at(box(1.2, .12, 1.0, M(0x78909c, { m: .3, r: .4 })), 0, .06, 0)); sc.add(at(box(.3, .7, .06, M(0x546e7a)), 0, .4, -.48)); sc.add(at(box(.36, .2, .05, basicM(c, 0x1b5e20)), 0, .75, -.48)); const clip = at(box(.3, .4, .02, M(0xfffde7)), .3, .5, -.52); sc.add(clip); obj('scale', sc, [4.0, .4], '체중계와 기록지', 1.5); }
    { const lk = new THREE.Group(); lk.position.set(7.6, 0, 2.6); lk.rotation.y = -Math.PI / 2; P.add(lk); lk.add(at(box(1.2, 2.0, .6, M(0x4db6ac, { r: .5 })), 0, 1.0, 0)); lk.add(at(box(.02, 1.9, .02, M(0x00695c)), 0, 1.0, .31)); r.lockKP = at(box(.16, .22, .03, M(0x111111, { e: 0xff1744, ei: 1 })), .4, 1.2, .32); lk.add(r.lockKP); const ll = label(c, 1.0, .2, '수박이 용품함', '#004d40', '#fff', 24); ll.position.set(0, 1.85, .31); lk.add(ll); r.lockDoor = new THREE.Group(); r.lockDoor.position.set(-.6, 0, .31); lk.add(r.lockDoor); r.lockDoor.add(at(box(1.18, 1.96, .02, M(0x26a69a, { r: .5 })), .6, 1.0, .01)); col(7.6, 2.6, .7); obj('locker', lk, [6.4, 2.6], '수박이 용품함', 1.5); }
    { const bd = new THREE.Group(); bd.position.set(7.95, 0, 4.6); P.add(bd); const hinge = new THREE.Group(); hinge.position.set(0, 0, -.55); bd.add(hinge); hinge.add(at(box(.06, 2.1, 1.1, M(0x795548, { r: .7 })), 0, 1.05, .55)); hinge.rotation.y = -.5; bd.add(at(box(.02, 2.05, 1.05, basicM(c, 0x0d1530)), .04, 1.05, 0)); const sl = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), M(0xf1f6fa, { r: .9 })); sl.rotation.x = -Math.PI / 2; sl.position.set(7.3, .01, 4.6); S.add(sl); const t4 = pawTex(c); const pm2 = new THREE.MeshBasicMaterial({ map: t4, transparent: true, depthWrite: false }); for (let k = 0; k < 3; k++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.15, .15), pm2); p.rotation.x = -Math.PI / 2; p.position.set(7.0 + k * .3, .02, 4.4 + (k % 2) * .2); S.add(p); } obj('backdoor', bd, [6.6, 4.6], '육아실 뒷문', 1.6); }
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    keeperexit(a) { a.done('keeperexit'); a.toast('눈 내리는 광장으로!', 1000); a.goRoom(1); },
    cctv(a, sel) { if (sel) { a.wrongItem(); return; } a.setFlag('cctv'); a.done('cctv'); a.look('📺 CCTV 화면 — 오늘 밤 무슨 일이?', cctvSVG() + '<p>① <b>태백이는 내실에서 저녁 8시부터 쭉 쿨쿨</b> 자고 있어요. 호랑이는 탈출하지 않았어요!</p><p>③ 8시 52분, 육아실 뒷문이 열리고 → ⑤ 작은 동물이 사파리 뒷문 쪽으로 갔다가 → ④ 9시 4분 광장의 AI 카메라가 줄무늬를 보고 “호랑이?” → ⑥ 갈대 연못에 반짝이는 눈 두 개.</p><p class="small">흐릿한 화면 속 줄무늬 동물… 맹수 경보는 카메라의 착각이었을까요?</p>', 'cctv'); },
    whiteboard(a, sel) { if (sel) { a.wrongItem(); return; } a.done('whiteboard'); a.look('📋 화이트보드', WB_HTML, 'wb'); },
    pen(a, sel) { if (sel) { a.wrongItem(); return; } a.done('pen'); a.look('🍉 수박이 침대', '<p>보온등이 빨갛게 켜진 아기 침대예요. 지푸라기가 둥글게 눌려 있고, 수박 무늬 공 장난감이 굴러다녀요. 그런데… <b>침대가 텅 비었어요!</b></p><p>울타리 한쪽 문고리가 풀려 있고, 지푸라기 부스러기가 <b>육아실 뒷문</b> 쪽으로 이어져요.</p>', 'pen'); },
    tapirinfo(a, sel) { if (sel) { a.wrongItem(); return; } a.done('tapirinfo'); a.look('📖 말레이맥 안내판', TAPIR_HTML, 'tapir'); },
    scale(a, sel) { if (sel) { a.wrongItem(); return; } a.done('scale'); a.look('⚖️ 체중계와 기록지', SCALE_HTML, 'scale'); },
    locker(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('locker')) { a.toast('용품함은 비었어요. 이동장은 챙겼어요.', 1400); return; }
      a.lock({ type: 'text', title: '🔐 수박이 용품함', intro: '<p>문에 붙은 쪽지: <b>“비밀번호 = 오늘 잰 수박이 몸무게 (kg, 소수점까지 그대로)”</b></p>' + SCALE_HTML.replace('<p>바닥에 놓인 큰 체중계와 기록지예요.</p>', ''), answer: ['21.36'], max: 8, placeholder: '예: 12.34',
        wrong: v => { const s = String(v).replace(/\s|kg/g, ''); if (s === '149.04') return '두 무게를 더했어요. 안고 잰 무게에서 반달 쌤 무게를 빼야 해요!'; if (s === '2136' || s === '21,36') return '소수점을 꼭 찍어요.'; if (/^(22\.36|21\.46|22\.46|21\.44)$/.test(s)) return '받아내림을 다시 확인해요. 85.2를 85.20으로 생각하고 소수 둘째 자리부터 빼요.'; if (/^(84\.56|78\.84|0\.?6\.?36)$/.test(s) || s === '7.88' || s === '21.4') return '소수점끼리 맞추어 세로로 써요. 85.2는 85.20과 같아요.'; return '85.2 − 63.84 를 계산해요. 소수점끼리 줄을 맞추고, 빈자리에는 0을 채워요.'; },
        ok: '딸깍! 용품함이 열렸어요.', onSolve: () => { a.setFlag('locker'); a.done('locker'); const r = a.refsOf(2); if (r) { r.lockKP.material.emissive.setHex(0x00e676); r.lockDoor.rotation.y = -1.6; } setTimeout(() => a.give('carrier', '담요가 깔린 수박이 이동장이에요.'), 1200); } }); },
    shelf(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('bottle')) { a.toast('분유 통만 남았어요.', 1200); return; } a.setFlag('bottle'); a.done('shelf'); const r = a.refsOf(2); if (r) r.bottleOnShelf.visible = false; a.give('bottle', '분유 제조기에 대 보면 우유를 만들 수 있어요.'); },
    milkmachine(a, sel) { if (a.flag('milkmade')) { a.toast('분유 제조기가 쉬고 있어요. 따뜻한 우유는 이미 만들었어요.', 1600); return; }
      if (sel !== 'bottle') { if (sel) { a.wrongItem(); return; } a.look('🍼 분유 제조기', '<p>젖병을 아래에 놓고, <b>우유 양</b>과 <b>분유 숟가락 수</b>를 고르면 따뜻한 우유가 나와요.</p><p class="small">젖병이 필요해요. 소지품에서 젖병을 골라 놓고 눌러요.</p>'); return; }
      const W1 = ['1/4 L', '2/4 L', '3/4 L', '1 L', '1과 1/4 L', '1과 2/4 L'], W2 = ['1숟가락', '2숟가락', '3숟가락', '4숟가락', '5숟가락', '6숟가락'];
      a.lock({ type: 'dial', title: '🍼 분유 제조기 — 수박이 밤 우유', intro: WB_HTML, wheels: [W1, W2], answer: ['2/4 L', '2숟가락'], no: '하루 양에서 아침과 낮에 먹은 양을 빼요. 대분수끼리 뺄 때 분수 부분이 모자라면 1을 4/4로 바꿔요. 숟가락은 1/4 L마다 1개!',
        ok: '위이잉— 따뜻한 우유가 젖병에 쪼르르!', onSolve: () => { a.setFlag('milkmade'); a.done('milkmachine'); a.take('bottle'); setTimeout(() => a.give('milk', '사람 체온쯤으로 따뜻해요. 배고픈 아기를 달래 줄 거예요.'), 1200); } }); },
    firstaid(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('battery')) { a.toast('구급함에는 붕대와 반창고만 남았어요.', 1400); return; } a.setFlag('battery'); a.done('firstaid'); a.give('battery', '무전기에 넣을 수 있을 것 같아요. 소지품에서 무전기와 합쳐 봐요.'); },
    keys(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('card')) { a.toast('필요한 카드는 챙겼어요.', 1200); return; } a.setFlag('card'); a.done('keys'); const r = a.refsOf(2); if (r && r.cardTag) r.cardTag.visible = false; a.look('🔑 열쇠·카드 걸이', '<p>맹수사 · 코끼리사 · 육아실 · <b>사파리 뒷문</b> · 창고 · 차고… 꼬리표가 달린 열쇠와 카드가 걸려 있어요.</p><p><b>사파리 뒷문</b> 카드키를 챙겼어요. 사파리 길은 정문 쪽으로 이어진대요.</p>'); a.give('card'); },
    backdoor(a, sel) { if (sel) { a.wrongItem(); return; } a.done('backdoor'); a.look('🚪 육아실 뒷문', '<p>뒷문이 살짝 열려 있고, 문틈으로 눈이 날아 들어와요. 문 앞 눈 위에 손가락만 한 <b>작은 발자국</b>이 밖으로 이어져요.</p><p>문고리 옆 쪽지: <b>“딸깍 소리가 날 때까지 꼭 밀어 닫기!”</b> 아마 바람에 문이 살짝 열린 틈으로…</p>', 'backdoor'); },
    fridge(a) { a.toast('먹이 냉장고예요. 호랑이와 사자의 고기가 들어 있어요. 아기 맥은 고기를 안 먹어요!', 2200); },
    sofa(a) { a.toast('사육사 선생님들이 밤에 쉬는 소파예요. 담요가 구겨져 있어요.', 1800); },
    kettle(a) { a.toast('전기 주전자예요. 아기 우유는 분유 제조기로 정확하게 만들어요.', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const sc = r.P.parent; if (sc && sc.isScene && sc.fog) sc.fog = null; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2);
    if (live && a.has('radio') && !modalOn()) { a.take('radio'); a.look('📻 반달 쌤', '<p>“사육사실이구나? 잘했어! 육아실을 살펴봐 줘… 그리고 광장의 AI 경보기에 발자국 주인을… 지지직… 배터리가… 지지—”</p><p class="small">뚝. 무전기 불이 꺼졌어요.</p>', 'w3b'); setTimeout(() => a.give('radiodead', '배터리가 다 됐어요. 건전지가 있으면…'), 400); }
  },
};
/* ===================== 내보내기 ===================== */
const W4 = '<p>📻 “지지직… 들리니? 휴, 다행이다!”</p><p>“방금 동물병원에서 연락이 왔어. 오후에 <b>엄마 맥 ‘달님’</b>이 건강 검진 때문에 <b>정문 옆 동물병원</b>으로 옮겨 갔대. 수박이는 엄마 냄새를 따라 나간 거야!”</p><p>“밤 10시 우유를 들고 수박이를 달래서 <b>이동장</b>에 태워 줘. 그리고 사육사실 <b>카드키</b>로 광장 동쪽 <b>사파리 뒷문</b>을 열면 내가 지프를 몰고 데리러 갈게. 사파리 길로 가로질러 정문까지 가자!”</p>';
export default {
  id: 'g4-zoo-3d', title: '눈 오는 밤 동물원과 줄무늬 탈출범', emoji: '🐾', subtitle: '4학년 · 수학 · 과학 · 도덕', grade: 4, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffe082', night: '#0c1226', panel: 'rgba(14,22,44,.93)', box1: '#2e7d32', box2: '#5d4037', line: 'rgba(255,224,130,.45)' },
  story: '<p>12월 20일 토요일, 우리 반은 <b>별빛 동물원 겨울밤 캠프</b>에 왔어요. 밤 9시, 사육사 <b>반달 쌤</b>이 무전기를 건네며 말했어요. “야행성 동물관부터 캠프 미션 시작! 무전기로 길을 알려 줄게.”</p><p>그런데 동물관에 들어서자마자 <b>삐이— 삐이—</b> 빨간 불이 번쩍! 방송이 나와요. <b>“AI 카메라가 줄무늬 동물을 발견했습니다. 호랑이일 가능성 97%. 모든 문을 잠급니다.”</b></p><p>밖에서는 눈이 펑펑, 어디선가 <b>어흥—</b>. 정말 호랑이 태백이가 탈출한 걸까요? 사라진 동물관 동물까지 찾아내고, 줄무늬 탈출범의 정체를 밝혀 동물원을 빠져나가요!</p><p>물건을 찾으면 소지품에서 <b>골라서</b> 써요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>부르릉— 눈 덮인 사파리 길을 가로질러 <b>정문 동물병원</b>에 도착! 이동장 문을 열자 수박이가 “삐이—” 휘파람 소리를 내며 엄마 <b>달님</b>에게 달려가 코를 비볐어요. 기다리던 친구들과 선생님이 뛰어와 손뼉을 쳤어요.</p><p>호랑이로 몰린 <b>줄무늬 탈출범</b>은 엄마를 찾아 나선 아기 말레이맥이었고, 흐릿한 AI 카메라가 줄무늬만 보고 착각한 거였어요. 사라진 느림보는 천장에 거꾸로 매달려 자고 있었고, 무서운 <b>어흥</b> 소리는 따뜻한 바위 위 사파리 사자들의 잠꼬대였지요. 태백이는 지금도 내실에서 쿨쿨! 🐾❄️</p>',
  titles: ['🏆 별빛 동물원 명예 사육사', '🐾 발자국 탐정', '🍼 아기 동물 돌보미', '❄️ 겨울밤 캠프 대원'],
  items: {
    torch: { n: '손전등', e: '🔦', d: '캠프 가방 속 손전등. 골라 들고 어두운 곳을 누르면 비춰요.' },
    radio: { n: '무전기', e: '📻', d: '반달 쌤과 이어진 무전기. 배터리 표시가 깜빡깜빡…' },
    radiodead: { n: '꺼진 무전기', e: '📻', d: '배터리가 다 돼서 꺼졌어요. 건전지를 넣으면 살아날 거예요.' },
    battery: { n: '건전지', e: '🔋', d: '구급함에 들어 있던 새 건전지 두 개.' },
    radio2: { n: '살아난 무전기', e: '📻', d: '새 건전지를 넣었어요. 반달 쌤과 다시 이야기할 수 있어요.' },
    bottle: { n: '빈 젖병', e: '🍼', d: '아기 동물용 큰 젖병. 분유 제조기에 놓으면 우유를 만들 수 있어요.' },
    milk: { n: '따뜻한 우유병', e: '🍼', d: '수박이 밤 10시 우유. 체온쯤으로 따뜻해요.' },
    carrier: { n: '이동장', e: '🧺', d: '담요가 깔린 아기 동물 이동장.' },
    babybox: { n: '수박이(이동장 속)', e: '🐾', d: '배부른 수박이가 담요 위에서 꾸벅꾸벅 졸아요.' },
    card: { n: '사파리 뒷문 카드키', e: '🪪', d: '노란 꼬리표: “사파리 뒷문 — 광장 동쪽”' },
  },
  combos: [
    ['radiodead', 'battery', 'radio2', '딸깍! 새 건전지를 넣었어요. 무전기 불이 들어와요!', a => { a.setFlag('radio2'); setTimeout(() => a.look('📻 반달 쌤', W4 + (a.flag('reported') ? '' : '<p class="small">“아, 광장 AI 경보기에 발자국 주인도 꼭 알려 줘. 경보 중에는 뒷문이 안 열려!”</p>'), 'w4'), 1300); }],
  ],
  rooms: [room1, room2, room3],
};
