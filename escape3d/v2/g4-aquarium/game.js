/* 4학년 「새벽 아쿠아리움과 수중 터널의 인어」 — 방 3개, 모두 자유롭게 오가기 (화석·심해관 ↔ 고리 모양 수중 터널 ↔ 바다 동물 구조센터)
   → 구조 보트를 타고 수문 밖 새벽 바다로 나가 바다거북 느릿 할매를 방류하기
   8월 마지막 토요일 새벽 5시 10분, 푸른바다 아쿠아리움 ‘바다 생물 1박 캠프’. 4학년 친구들은 수중 터널에서 침낭을 깔고 잤어요.
   6시 해 뜰 때 바다거북 느릿 할매 방류 행사. 화장실에 다녀오다 화석·심해관에 들른 순간 규모 3.8 지진! 정전, 방수문 잠김.
   친구들과 선생님은 바닷가 광장으로 대피했고, 정문 통로는 쓰러진 진열장이 막았어요. 파랑 관장님이 인터컴으로 도와요.
   화석·심해관(18×12 m, 높이 5.2 m, 남색 비상등): 서쪽 지층 단면 벽(삼엽충·고사리·암모나이트·공룡 발자국·흙), 천장 향유고래 뼈, 북쪽 해파리 기둥 수조 셋·아귀 창,
     가운데 앵무조개 둥근 수조(살아 있는 화석), 남쪽 지진 안내 포스터·인터컴·쓰러진 안내판·막힌 정문 통로, 동쪽 핸들 달린 방수문
     지진 안전 퀴즈(quiz: 탁자 밑 머리 보호·계단·넓은 곳) → 방수문 / 새벽 미션 ① 화석 상자(order: 아래 지층부터 삼엽충→고사리→암모나이트→공룡 발자국) → 🔦 자외선 손전등
   수중 터널(지름 25.6 m 고리 모양 아크릴 터널, 대수조가 안팎과 머리 위를 감쌈): 처음 들어가면 머리 위로 ‘인어’가 휙! 물고기 떼·쥐가오리·상어, 캠프 자리(침낭·텐트·랜턴)
     인어 = 수중 칠판을 든 물결 쌤(공기통·물안경, 인어 쇼 연습 겸 아침 먹이 주다 지진으로 해치가 잠김, 반전 ①)
     새벽 미션 ③ 게시판(match: 관용 표현) → 🥅 꼬마 뜰채 / 쓰러진 텐트 → 텐트 폴대 / 뜰채 + 폴대 = 긴 뜰채
     🔦 자외선으로 바깥 유리 비추기 → 인어의 비밀 편지 ②(불가사리 창 → 해마 창 → 문어 창 대각선 수) → 관람창 오각형·육각형·팔각형 → 직원 문(number 5920)
     쿵… 쿵… 괴물 소리 = 방류 날 신나서 풀 벽을 두드리는 바다거북 느릿 할매(반전 ②)
   바다 동물 구조센터(22×16 m, 높이 7 m): 거북 재활 풀(바닥에 보트 열쇠), 진료 기록, 엑스레이, 상괭이 수조, 대수조 관찰창·해치 제어판(text 앵무조개 → 물결 쌤 구출),
     구명조끼 보관함(pick 정다각형: 정삼각형·정사각형·정오각형·정육각형), 물때 기록판·수문 조작판(dial 10분마다 12 cm → 5시 40분), 동쪽 수로의 주황 구조 보트
   탈출: 열쇠를 꽂으면 물결 쌤이 운전, 할매를 싣고 수로를 따라 수문 밖 새벽 바다로 → 해 뜨는 6시, 느릿 할매 방류 → 바닷가 광장의 친구들 손 흔들기.
   교과: 4-1 과학 지층과 화석, 4-2 과학 화산과 지진(지진 대처), 4-2 수학 다각형(대각선·정다각형), 4-1 수학 규칙 찾기, 국어 관용 표현.
   엔진(kit.js·engine2.js)은 고치지 않아요. models: ['mermaid', 'turtle', 'shark', 'ray', 'angler', 'porpoise', 'fishA', 'fishB', 'nautilus', 'whaleBones', 'kelp', 'coralA', 'coralB', 'coralC', 'clam', 'bagkit'] — 모두 기본 도형으로 지었어요. */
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
/* ===================== 공통: 바다 생물 · 물속 효과 ===================== */
const polar = (r, p) => [r * Math.cos(p), r * Math.sin(p)];
function mergeG(c, geos) { const { THREE } = c; const P = [], N = []; for (const g0 of geos) { const g = g0.index ? g0.toNonIndexed() : g0; if (!g.attributes.normal) g.computeVertexNormals(); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); return G; }
/* 물고기 한 마리 모양(머리 +x) */
function fishGeo(c, kind = 0) { const m = c.MD && c.MD(kind === 1 ? 'fishB' : 'fishA'); if (m) { let q = null; m.traverse(o => { if (!q && o.isMesh) q = o.geometry; }); if (q) { q = q.clone(); q.scale(1.1, 1.1, 1.1); return q; } } return fishGeoOld(c, kind); }
function fishGeoOld(c, kind = 0) { const { THREE } = c; const b = new THREE.SphereGeometry(1, 10, 7); b.scale(.5, kind === 1 ? .32 : .2, .11); const t = new THREE.BufferGeometry(); const tl = kind === 1 ? .24 : .18; t.setAttribute('position', new THREE.Float32BufferAttribute([-.42, 0, 0, -.78, tl, 0, -.78, -tl, 0, -.42, 0, 0, -.78, -tl, 0, -.78, tl, 0], 3)); t.computeVertexNormals();
  const d = new THREE.BufferGeometry(); d.setAttribute('position', new THREE.Float32BufferAttribute([.15, .17, 0, -.25, .17, 0, -.1, kind === 1 ? .42 : .3, 0, .15, .17, 0, -.1, kind === 1 ? .42 : .3, 0, -.25, .17, 0], 3)); d.computeVertexNormals(); return mergeG(c, [b, t, d]); }
/* 물고기 떼: 고리 궤도를 도는 InstancedMesh */
function school(c, n, o) { const { THREE } = c; const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .45, metalness: o.metal ?? .2, side: THREE.DoubleSide, emissive: o.em ?? 0x000000, emissiveIntensity: .35 }); const fg = fishGeo(c, o.kind || 0); if (fg.attributes.color) m.vertexColors = true; const im = new THREE.InstancedMesh(fg, m, n); im.frustumCulled = false; const col = new THREE.Color(); const F = [];
  for (let i = 0; i < n; i++) { F.push({ R: o.r0 + rr() * (o.r1 - o.r0), y: o.y0 + rr() * (o.y1 - o.y0), ph: rr() * Math.PI * 2, sp: (o.sp ?? .12) * (.85 + rr() * .3), s: o.s * (.8 + rr() * .4), w: rr() * 6 }); col.setHex(o.cols[i % o.cols.length]); im.setColorAt(i, col); }
  im.userData.F = F; im.userData.dir = o.dir ?? 1; im.userData.cx = o.cx ?? 0; im.userData.cz = o.cz ?? 0; return im; }
const _D = { o: null };
function schoolStep(c3, im, tt) { const THREE = c3; if (!_D.o) _D.o = new THREE.Object3D(); const D = _D.o; const F = im.userData.F, dir = im.userData.dir;
  for (let i = 0; i < F.length; i++) { const f = F[i]; const a = f.ph + tt * f.sp * dir; const x = im.userData.cx + Math.cos(a) * f.R, z = im.userData.cz + Math.sin(a) * f.R; const vx = -Math.sin(a) * dir, vz = Math.cos(a) * dir; D.position.set(x, f.y + Math.sin(tt * .7 + f.w) * .25, z); D.rotation.set(0, Math.atan2(-vz, vx) + Math.sin(tt * 9 + f.w) * .12, 0); D.scale.setScalar(f.s); D.updateMatrix(); im.setMatrixAt(i, D.matrix); }
  im.instanceMatrix.needsUpdate = true; }
/* 물결 빛(코스틱) 무늬 — 이어 붙여도 이음매가 없게 9번 그리기 */
function causticTex(c, rep, seed = 3505) { SEED = seed; return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.lineCap = 'round'; const pts = []; for (let i = 0; i < 26; i++) pts.push([rr() * w, rr() * h]);
  for (let i = 0; i < 70; i++) { const A = pts[i % 26], B = pts[(i * 7 + 3) % 26]; if (Math.hypot(A[0] - B[0], A[1] - B[1]) > 90) continue; const mx = (A[0] + B[0]) / 2 + (rr() - .5) * 30, my = (A[1] + B[1]) / 2 + (rr() - .5) * 30; g.strokeStyle = `rgba(200,240,255,${.35 + rr() * .4})`; g.lineWidth = 1.5 + rr() * 2.5;
    for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { g.beginPath(); g.moveTo(A[0] + ox, A[1] + oy); g.quadraticCurveTo(mx + ox, my + oy, B[0] + ox, B[1] + oy); g.stroke(); } } }, rep); }
/* 인어(= 인어 꼬리 옷을 입은 물결 쌤): 허리 y 0, 꼬리는 아래로 */
/* 블렌더 모델로 만든 바다 친구들 (파일이 없으면 예전 도형) */
function mermaid(c, o = {}) { const m = c.MD && c.MD('mermaid'); if (!m) return mermaidOld(c, o); const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(m); const n = k => c.byName(m, k);
  const arms = [n('armL'), n('armR')], head = n('head'), tail = [0, 1, 2, 3].map(k => n('tail' + k)); let slate = null;
  if (o.slate) { slate = screen(c, .46, .34, 256, 190, o.slate); slate.position.set(0, .3, .36); g.add(slate); g.add(at(box(.5, .38, .02, M(0xeceff1, { r: .6 })), 0, .3, .345)); arms.forEach((p, i) => { p.rotation.x = -1.05; p.rotation.z = (i ? -1 : 1) * .12; }); }
  return { g, tail, arms, head, slate }; }
function campBag(c, col) { const m = c.MD && c.MD('bagkit'); if (!m) return null; let q = null; const o = c.byName(m, 'bag'); o && o.traverse(z => { if (!q && z.isMesh) q = z.geometry; }); if (!q) return null; const mt = c.M(0xffffff, { r: .95 }).clone(); mt.vertexColors = true; return new c.THREE.Mesh(c.tint(q, col, 0xfaf3e6, 0x3a3f46), mt); }
/* 산호: 색은 재질로 칠해서 같은 색끼리 합쳐 그려요 */
function coralMesh(c, kind, m) { const q = c.MD && c.MD(['coralA', 'coralC', 'coralB'][kind % 3]); if (!q) return null; let geo = null; q.traverse(o => { if (o.isMesh) geo = o.geometry; }); return geo ? new c.THREE.Mesh(geo, m) : null; }
function mermaidOld(c, o = {}) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const skin = M(0xf2c9a6, { r: .7 }), top = M(o.top ?? 0x7e57c2, { r: .5 }), hairM = M(0x2a1a12, { r: .9 });
  const scaleT = c.ctex(128, 128, (q, w, h) => { q.fillStyle = '#26a69a'; q.fillRect(0, 0, w, h); for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) { const cx = x * 16 + (y % 2) * 8, cy = y * 16; q.fillStyle = (x + y) % 3 ? '#4db6ac' : '#9575cd'; q.beginPath(); q.arc(cx, cy, 9, 0, Math.PI); q.fill(); q.strokeStyle = 'rgba(255,255,255,.35)'; q.lineWidth = 1.5; q.beginPath(); q.arc(cx, cy, 8, .3, Math.PI - .3); q.stroke(); } }, [1, 3]);
  const tailM = M(0xffffff, { r: .35, m: .3, map: scaleT, e: 0x0a3a40, ei: .4 });
  g.add(at(cyl(.15, .17, .5, top, 14), 0, .27, 0)); g.add(at(cyl(.05, .05, .08, skin, 8), 0, .56, 0)); const head = at(sph(.125, skin, 16), 0, .68, 0); g.add(head);
  g.add(at(ell(c, .14, .15, .14, hairM), 0, .72, -.03)); g.add(at(ell(c, .13, .3, .06, hairM), 0, .5, -.13));
  g.add(at(box(.21, .08, .05, M(0x1a237e, { r: .2, m: .3 })), 0, .7, .1)); g.add(at(box(.17, .055, .01, M(0x80deea, { e: 0x2a7f8a, ei: .5, r: .05 })), 0, .7, .128));
  g.add(at(cyl(.022, .022, .07, M(0x212121), 8).rotateX(Math.PI / 2), 0, .6, .13));
  g.add(at(cyl(.065, .065, .42, M(0xffca28, { r: .3, m: .4 }), 12), 0, .3, -.2)); g.add(at(cyl(.02, .02, .07, M(0x37474f, { m: .6 }), 8), 0, .55, -.2));
  const arms = []; for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(s * .19, .48, 0); g.add(p); p.add(at(cyl(.045, .04, .42, skin, 8), 0, -.2, 0)); arms.push(p); }
  const tail = []; let par = g, L = [.34, .32, .3, .26]; for (let k = 0; k < 4; k++) { const p = new THREE.Group(); p.position.y = k ? -L[k - 1] : .02; par.add(p); const r0 = [.17, .15, .12, .085][k], r1 = [.15, .12, .085, .05][k]; p.add(at(cyl(r0, r1, L[k], tailM, 12), 0, -L[k] / 2, 0)); tail.push(p); par = p; }
  const fin = new THREE.Group(); fin.position.y = -L[3]; par.add(fin); const finM = M(0x9575cd, { r: .4, e: 0x2a1060, ei: .4, side: THREE.DoubleSide, t: true, op: .92 });
  for (const s of [-1, 1]) { const f = ell(c, .2, .1, .025, finM, 12); f.position.set(s * .15, -.08, 0); f.rotation.z = s * .7; fin.add(f); }
  let slate = null; if (o.slate) { slate = screen(c, .46, .34, 256, 190, o.slate); slate.position.set(0, .38, .3); g.add(slate); g.add(at(box(.5, .38, .02, M(0xeceff1, { r: .6 })), 0, .38, .285)); arms.forEach((p, i) => { p.rotation.x = -1.05; p.rotation.z = (i ? -1 : 1) * .25; }); }
  return { g, tail, arms, head, slate }; }
function tailWave(m, tt, amp = .22, sp = 4) { m.tail.forEach((p, k) => p.rotation.x = Math.sin(tt * sp - k * .8) * amp * (k ? 1 : .5)); }
/* 바다거북(앞 +z) */
function seaTurtle(c, s = 1) { const m = c.MD && c.MD('turtle'); if (!m) return seaTurtleOld(c, s); const { THREE } = c; const g = new THREE.Group(), inner = new THREE.Group(); inner.scale.setScalar(s); g.add(inner); const sp = new THREE.Group(); sp.rotation.y = -Math.PI / 2; sp.position.y = .11; sp.scale.setScalar(.92); sp.add(m); inner.add(sp);
  /* 모델은 +x가 앞이라 돌려서 넣고, 움직임은 예전과 같은 이름으로 이어요 */
  const fl = [['fl1', 1], ['fl0', -1], ['fl3', 1], ['fl2', -1]].map(([k]) => { const o = c.byName(m, k); return { rotation: { set z(v) { o.rotation.x = v; }, get z() { return o.rotation.x; } } }; });
  return { g, head: c.byName(m, 'head'), fl, inner }; }
function seaTurtleOld(c, s = 1) { const { THREE, M, at, sph } = c; const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(s); g.add(inner);
  const shT = c.ctex(256, 256, (q, w, h) => { q.fillStyle = '#7a4a24'; q.fillRect(0, 0, w, h); q.strokeStyle = '#3e2410'; q.lineWidth = 5; const hx = (x, y, r) => { q.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } q.closePath(); q.fillStyle = `rgb(${130 + (x * 7 % 30)},${78 + (y * 3 % 20)},38)`; q.fill(); q.stroke(); };
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) hx(x * 56 + (y % 2) * 28, y * 50 + 10, 30); });
  const shell = ell(c, .42, .17, .52, M(0xffffff, { r: .55, map: shT }), 24); shell.position.y = .14; inner.add(shell); inner.add(at(ell(c, .38, .07, .46, M(0xf0dca0, { r: .8 }), 16), 0, .06, 0));
  const skin = M(0x8d7a5a, { r: .8 }); const head = new THREE.Group(); head.position.set(0, .13, .5); inner.add(head); head.add(at(ell(c, .11, .09, .14, skin, 14), 0, 0, .1)); for (const s2 of [-1, 1]) head.add(at(sph(.018, M(0x111111), 8), s2 * .07, .03, .16));
  const fl = []; for (const [x, z, l, w] of [[.38, .26, .42, .12], [-.38, .26, .42, .12], [.3, -.38, .2, .09], [-.3, -.38, .2, .09]]) { const p = new THREE.Group(); p.position.set(x * .9, .1, z); inner.add(p); const f = ell(c, l / 2, .03, w, skin, 12); f.position.x = Math.sign(x) * l / 2.2; f.rotation.y = Math.sign(x) * -.5; p.add(f); fl.push(p); }
  return { g, head, fl, inner }; }
function turtleSwim(t, tt, sp = 3) { t.fl.forEach((p, i) => { p.rotation.z = Math.sin(tt * sp + (i < 2 ? 0 : 1.2)) * (i < 2 ? .45 : .25) * (i % 2 ? -1 : 1); }); t.head.rotation.y = Math.sin(tt * .8) * .15; }
/* 공기 방울 */
function bubbles(c, n, tex) { const { THREE } = c; const g = new THREE.Group(); const L = []; for (let i = 0; i < n; i++) { const s = sprite(c, tex, .08 + rr() * .1, .7, false); g.add(s); L.push({ s, v: .4 + rr() * .5, ph: rr() * 6 }); } g.userData.L = L; return g; }
function bubbleTex(c) { return c.ctex(64, 64, g => { g.strokeStyle = 'rgba(230,250,255,.9)'; g.lineWidth = 4; g.beginPath(); g.arc(32, 32, 24, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(24, 22, 6, 0, 7); g.fill(); }); }
/* ===================== 방 1: 화석·심해관 ===================== */
const W1 = '<p>📞 인터컴: “지직… 들리니? 나 <b>파랑 관장</b>이야! 방금 <b>규모 3.8 지진</b>이 났어. 건물은 튼튼하고, 기상청에서 지진 해일 걱정은 없대. 친구들과 선생님은 모두 <b>바닷가 광장</b>으로 대피했는데… 네가 안 보인다고 해서 깜짝 놀랐어!”</p><p>“지진이 나면 안전 시스템이 <b>방수문</b>을 몽땅 잠가. 정문 통로는 쓰러진 진열장이 막았고. 방수문은 문 옆 패널에서 <b>‘지진 안전 퀴즈’</b>를 맞히면 손으로 열 수 있어. 남쪽 벽 포스터를 잘 읽어 봐.”</p><p>“수중 터널을 지나면 <b>바다 동물 구조센터</b>야. 거기 수로에 <b>구조 보트</b>가 있어. 원래 6시 해 뜰 때 바다거북 <b>느릿 할매</b>를 방류하러 나갈 보트지. 그런데… 보트를 운전할 <b>물결 쌤</b>이 연락이 안 돼. 아침 먹이를 주러 갔는데…”</p><p class="small">(쿵… 어딘가에서 묵직한 소리가 울려요.)</p>';
const QUAKE_HTML = '<div style="background:#fff8e1;border:3px solid #ff8f00;border-radius:10px;padding:10px;font-size:15px;line-height:1.6"><b style="font-size:18px">🫨 지진이 나면 이렇게 해요!</b><br>' +
  '① <b>흔들릴 때</b>: 튼튼한 탁자 아래로 들어가 방석이나 가방으로 <b>머리를 보호</b>해요. 창문·유리·높은 진열장에서 떨어져요.<br>' +
  '② <b>흔들림이 멈추면</b>: 문을 열어 나갈 길을 만들고, <b>엘리베이터 말고 계단</b>으로 침착하게 나가요. 뛰거나 밀지 않아요.<br>' +
  '③ <b>건물 밖에서는</b>: 건물·전봇대·간판에서 떨어진 <b>넓은 곳</b>(운동장, 공터)으로 가요.<br>' +
  '④ 바닷가에서 ‘지진 해일 경보’가 울리면 바다에서 멀리, <b>높은 곳</b>으로!</div><p class="small">📏 <b>규모</b>: 지진의 세기를 나타내는 수. 숫자가 클수록 센 지진이에요. 우리나라에서도 해마다 작은 지진이 일어나요.</p>';
function strataSVG(withName) { const L = [['#4f3d2c', '흙'], ['#d6b36c', ''], ['#a85c48', ''], ['#9a7650', ''], ['#5d636b', '']]; let s = ''; L.forEach(([col], i) => { s += `<rect x="0" y="${i * 44}" width="340" height="44" fill="${col}"/>`; });
  s += '<path d="M0 6 Q40 0 80 5 T170 4 T260 6 T340 3 L340 0 L0 0Z" fill="#7cb342"/>';
  const tri = (x, y) => `<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="12" ry="16" fill="#3e4248"/>${[-9, -3, 3, 9].map(v => `<line x1="-11" y1="${v}" x2="11" y2="${v}" stroke="#9ea4ab" stroke-width="1.6"/>`).join('')}<line x1="0" y1="-15" x2="0" y2="15" stroke="#9ea4ab" stroke-width="1.6"/><ellipse cx="0" cy="-11" rx="9" ry="5" fill="#2e3136"/></g>`;
  const fern = (x, y) => `<g transform="translate(${x},${y}) rotate(-20)"><line x1="0" y1="16" x2="0" y2="-16" stroke="#4e3b22" stroke-width="2"/>${[-12, -6, 0, 6, 12].map(v => `<path d="M0 ${v} q-10 -4 -14 2 M0 ${v} q10 -4 14 2" stroke="#4e3b22" stroke-width="2" fill="none"/>`).join('')}</g>`;
  const amm = (x, y) => `<g transform="translate(${x},${y})"><path d="M0 0 m0 -2 a2 2 0 1 1 -2 2 a4 4 0 1 1 4 4 a7 7 0 1 1 -7 -7 a11 11 0 1 1 11 11 a15 15 0 1 1 -15 -15" stroke="#5a2a1e" stroke-width="2.4" fill="none"/></g>`;
  const foot = (x, y) => `<g transform="translate(${x},${y})" fill="#8a6a30"><ellipse cx="0" cy="6" rx="7" ry="6"/><ellipse cx="-9" cy="-7" rx="3" ry="9" transform="rotate(-25 -9 -7)"/><ellipse cx="0" cy="-10" rx="3" ry="9"/><ellipse cx="9" cy="-7" rx="3" ry="9" transform="rotate(25 9 -7)"/></g>`;
  s += [60, 170, 280].map(x => foot(x, 66)).join('') + [70, 190, 300].map(x => amm(x, 110)).join('') + [50, 160, 270].map(x => fern(x, 154)).join('') + [85, 205, 310].map(x => tri(x, 198)).join('');
  if (withName) { s += T(300, 30, '흙', 14, '#fff'); }
  return SV('0 0 340 220', 320, s, '#333'); }
const STRATA_HTML = () => strataSVG(true) + '<p>바닷가 절벽 <b>‘층층바위’</b>에서 그대로 떼어 온 진짜 지층 단면이에요. 층마다 다른 화석이 박혀 있어요: <b>공룡 발자국</b>, <b>암모나이트</b>, <b>고사리</b>, <b>삼엽충</b>… 맨 위는 풀이 자라는 흙이에요.</p><p class="small">지층 옆 안내: “물이 실어 온 자갈·모래·진흙이 오랜 세월 차곡차곡 쌓여 굳으면 지층이 돼요.”</p>';
const NAUT_HTML = '<div style="background:#0d2a4a;color:#e3f2fd;border-radius:10px;padding:10px;font-size:15px;line-height:1.6"><b style="font-size:18px">🐚 앵무조개 — ‘살아 있는 화석’</b><br>약 5억 년 전 바다에도 살았는데, 그때 화석과 <b>지금의 모습이 거의 똑같아서</b> ‘살아 있는 화석’이라고 불러요.<br>껍데기 속 방에 공기를 넣었다 뺐다 하며 바닷속을 둥둥 오르내려요. 촉수는 90개나 돼요!</div><p>수조 속에서 줄무늬 껍데기 셋이 천천히 빙글빙글 헤엄쳐요. 지진에도 끄떡없나 봐요.</p>';
function quakeQs() { return [
  ['<b>1.</b> 쿠르릉! 건물이 흔들리기 시작했어요. 가장 먼저 할 일은?', ['밖으로 바로 뛰어나간다', '튼튼한 탁자 밑에 들어가 머리를 보호한다', '엘리베이터를 타고 내려간다', '창문 옆에서 밖을 내다본다'], 1],
  ['<b>2.</b> 흔들림이 멈췄어요. 건물 밖으로 나갈 때는?', ['엘리베이터를 빨리 탄다', '짐을 모두 챙긴 다음 나간다', '친구를 앞질러 뛰어 나간다', '계단으로 침착하게 걸어 나간다'], 3],
  ['<b>3.</b> 건물 밖으로 나왔어요. 어디로 가서 기다릴까요?', ['높은 건물 바로 옆', '전봇대와 간판 아래', '건물과 떨어진 넓은 공터', '좁은 골목길 안'], 2]]; }
const FOSSILS = [{ k: 'foot', n: '공룡 발자국', e: '🐾' }, { k: 'tri', n: '삼엽충', e: '🪲' }, { k: 'amm', n: '암모나이트', e: '🐚' }, { k: 'fern', n: '고사리', e: '🌿' }];
/* 지층 벽 캔버스 */
function drawLayer(g, w, h, kind, col) { g.fillStyle = col; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rr() < .5 ? '255,255,255' : '0,0,0'},${.05 + rr() * .08})`; g.fillRect(rr() * w, rr() * h, 1 + rr() * 4, 1 + rr() * 2); }
  g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; for (let k = 1; k < 3; k++) { g.beginPath(); g.moveTo(0, h * k / 3); for (let x = 0; x <= w; x += 32) g.lineTo(x, h * k / 3 + Math.sin(x * .02 + k) * 3); g.stroke(); }
  const xs = [150, 420, 700, 900];
  for (const x0 of xs) { const x = x0 + (rr() - .5) * 60, y = h * .5 + (rr() - .5) * h * .2; g.save(); g.translate(x, y);
    if (kind === 'tri') { g.fillStyle = '#34383d'; g.beginPath(); g.ellipse(0, 0, 18, 26, .3, 0, 7); g.fill(); g.strokeStyle = '#a7adb3'; g.lineWidth = 2.4; g.rotate(.3); for (let v = -15; v <= 15; v += 6) { g.beginPath(); g.moveTo(-16, v); g.lineTo(16, v); g.stroke(); } g.beginPath(); g.moveTo(0, -24); g.lineTo(0, 24); g.stroke(); }
    if (kind === 'fern') { g.rotate(-.5); g.strokeStyle = '#3d2c18'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 30); g.lineTo(0, -30); g.stroke(); for (let v = -24; v <= 24; v += 8) { g.beginPath(); g.moveTo(0, v); g.quadraticCurveTo(-14, v - 6, -22, v + 2); g.moveTo(0, v); g.quadraticCurveTo(14, v - 6, 22, v + 2); g.stroke(); } }
    if (kind === 'amm') { g.strokeStyle = '#4a1f15'; g.lineWidth = 3.2; g.beginPath(); for (let t = 0; t < 18; t += .2) { const rad = 2 + t * 1.6; g.lineTo(Math.cos(t) * rad, Math.sin(t) * rad); } g.stroke(); for (let t = 4; t < 18; t += .8) { const rad = 2 + t * 1.6; g.beginPath(); g.moveTo(Math.cos(t) * rad * .8, Math.sin(t) * rad * .8); g.lineTo(Math.cos(t) * rad, Math.sin(t) * rad); g.stroke(); } }
    if (kind === 'foot') { g.fillStyle = '#7a5a26'; g.beginPath(); g.ellipse(0, 10, 12, 10, 0, 0, 7); g.fill(); for (const [dx, a] of [[-14, -.45], [0, 0], [14, .45]]) { g.beginPath(); g.ellipse(dx, -10, 5, 15, a, 0, 7); g.fill(); } }
    if (kind === 'soil') { g.fillStyle = 'rgba(30,20,10,.5)'; for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse((rr() - .5) * 80, (rr() - .5) * 20, 5 + rr() * 6, 4, 0, 0, 7); g.fill(); } }
    g.restore(); }
  if (kind === 'soil') { g.fillStyle = '#6b9b37'; g.fillRect(0, 0, w, 10); g.strokeStyle = '#7cb342'; g.lineWidth = 3; for (let x = 0; x < w; x += 7) { g.beginPath(); g.moveTo(x, 10); g.lineTo(x + (rr() - .5) * 6, -4); g.stroke(); } }
  g.strokeStyle = 'rgba(15,10,5,.75)'; g.lineWidth = 3; g.beginPath(); let cx = 600; g.moveTo(cx, 0); for (let y = 0; y <= h; y += 12) { cx += (rr() - .5) * 18; g.lineTo(cx, y); } g.stroke(); }
const room0 = {
  id: 'fossil', name: '화석·심해관',
  bounds: { type: 'rect', hw: 9, hd: 6 },
  start: { x: 0, z: 4.2, yaw: .3 }, backStart: { x: 7.3, z: .9, yaw: Math.PI / 2 },
  bg: 0x050c18, exposure: 1.25, models: ['mermaid', 'turtle', 'shark', 'ray', 'angler', 'porpoise', 'fishA', 'fishB', 'nautilus', 'whaleBones', 'kelp', 'coralA', 'coralB', 'coralC', 'clam', 'bagkit'], decoys: ['jelly', 'angler', 'whale', 'fallen', 'blocked'],
  sparkY: { intercom: 1.95, poster: 2.4, strata: 3.0, fossilbox: 1.4, nautilus: 2.6, wdoor: 2.75 },
  intro: '쿠르르릉! 바닥이 흔들리고 불이 꺼졌어요… 비상등이 켜지고, 수중 터널로 가는 방수문이 ‘쿵!’ 닫혀 버렸어요.',
  hints: [
    '남쪽 벽 <b>인터컴</b>부터 눌러요. 옆의 <b>지진 안내 포스터</b>를 읽고 동쪽 <b>방수문</b>에서 지진 안전 퀴즈를 풀어요. 서쪽 <b>지층 벽</b> 옆 <b>새벽 미션 ① 상자</b>와 가운데 <b>둥근 수조</b>도 살펴봐요.',
    '퀴즈: 흔들릴 땐 탁자 밑에서 머리 보호, 멈추면 계단으로, 밖에서는 건물에서 떨어진 넓은 곳. 화석 상자: 지층은 아래에서부터 차례로 쌓여요. <b>아래 지층일수록 먼저 쌓인(오래된) 지층</b>이에요.',
    '퀴즈: <b>탁자 밑 머리 보호 → 계단으로 침착하게 → 넓은 공터</b>. 화석 상자: <b>삼엽충 → 고사리 → 암모나이트 → 공룡 발자국</b> → 🔦 자외선 손전등. 둥근 수조의 <b>앵무조개</b>(살아 있는 화석)는 나중에 꼭 필요해요!',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, obj, col } = c; const P = c.scene; const r = { P, camR: c.camera }; const S = new THREE.Group(); SEED = 3501;
    P.add(new THREE.HemisphereLight(0x9ab8e8, 0x1a2436, 1.0)); P.add(new THREE.AmbientLight(0x4a5c84, .62));
    const PL = (col2, i, d, x, y, z, dec = 1.3) => { const L = new THREE.PointLight(col2, i, d, dec); L.position.set(x, y, z); P.add(L); return L; };
    PL(0xffd9a8, 9, 10, -6.4, 4.3, 0); r.nautL = PL(0x4fc3ff, 5, 5, 1.6, 2.7, .6); PL(0xc07cff, 5, 6.5, -3.8, 2.4, -4.3); r.redL = PL(0xff3b3b, 3, 5, 8.0, 2.9, 0); PL(0x9db8ff, 4, 13, 2.5, 4.6, 2.5);
    /* 바닥·천장·벽 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), M(0xffffff, { r: .8, map: tileTex(c, [9, 6], [50, 62, 84], 'rgba(10,20,40,.55)', 4) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), M(0x0c1424, { r: .95 })); ce.rotation.x = Math.PI / 2; ce.position.y = 5.2; S.add(ce);
    for (let i = 0; i < 6; i++) S.add(at(box(.5, .04, .5, M(0x223047, { e: 0x203858, ei: .6 })), -7 + i * 2.8, 5.17, -3));
    const wallM = M(0xffffff, { r: .9, map: noiseTex(c, [4, 2], [30, 52, 92], 8, 900, 3) }); const H = 5.2;
    const wpart = (w, h, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallM); m.position.set(x, y, z); m.rotation.y = ry; S.add(m); };
    wpart(12, H, -9, H / 2, 0, Math.PI / 2);
    wpart(11.8, H, -3.1, H / 2, -6, 0); wpart(3.2, H, 7.4, H / 2, -6, 0); wpart(3.0, .9, 4.3, .45, -6, 0); wpart(3.0, H - 2.5, 4.3, 2.5 + (H - 2.5) / 2, -6, 0);
    wpart(14.6, H, -1.7, H / 2, 6, Math.PI); wpart(1.2, H, 8.4, H / 2, 6, Math.PI); wpart(2.2, H - 2.6, 6.7, 2.6 + (H - 2.6) / 2, 6, Math.PI);
    wpart(5.2, H, 9, H / 2, -3.4, -Math.PI / 2); wpart(5.2, H, 9, H / 2, 3.4, -Math.PI / 2); wpart(1.6, H - 2.3, 9, 2.3 + (H - 2.3) / 2, 0, -Math.PI / 2);
    const base = M(0x0e1a2e, { r: .7 }); S.add(at(box(18, .16, .06, base), 0, .08, -5.97)); S.add(at(box(.06, .16, 12, base), -8.97, .08, 0));
    /* 서쪽: 지층 단면 벽 */
    const LAY = [['tri', '#5d636b', .72], ['fern', '#9a7650', .7], ['amm', '#a85c48', .72], ['foot', '#d6b36c', .7], ['soil', '#4f3d2c', .5]]; let y0 = .12;
    LAY.forEach(([k, cc, hh], i) => { const d = .32 + (i % 2) * .1; const m = box(d, hh, 7.6, M(0xffffff, { r: .95, map: c.ctex(1024, 96, (g, w, h) => drawLayer(g, w, h, k, cc)) })); m.position.set(-9 + d / 2, y0 + hh / 2, 0); S.add(m); y0 += hh; });
    S.add(at(box(.5, .12, 7.8, M(0x3a2a1e)), -8.75, .06, 0));
    for (let i = 0; i < 7; i++) S.add(at(boulder(c, .14 + rr() * .12, M(0x6d6256, { r: .95 }), i + 3), -8.1 + rr() * .5, .1, -3.2 + rr() * 6.4));
    { const pl = lines(c, 1.6, .34, ['지층 단면 — 바닷가 절벽 ‘층층바위’', '층마다 다른 화석이 들어 있어요'], '#2b1d12', '#ffe0b2', 26); pl.position.set(-8.6, 3.95, 0); pl.rotation.y = Math.PI / 2; S.add(pl); }
    const rope = M(0xc62828, { r: .6 }), post = M(0xd4af37, { m: .7, r: .3 });
    for (let i = 0; i < 5; i++) { const z = -3.6 + i * 1.8; S.add(at(cyl(.04, .05, .9, post, 10), -7.5, .45, z)); S.add(at(cyl(.14, .16, .05, post, 14), -7.5, .025, z)); col(-7.5, z, .12); if (i < 4) { const rp = rod(c, [-7.5, .82, z], [-7.5, .82, z + 1.8], .025, rope, 6); S.add(rp); } }
    hotspot(c, 'strata', -8.4, 0, .6, 3.4, 7.6, [-8.4, 0], '지층 단면 벽', 4.2);
    /* 새벽 미션 ① 화석 상자 */
    { const fb = new THREE.Group(); fb.position.set(-7.6, 0, 4.7); P.add(fb); const wood = M(0xffffff, { r: .7, map: plankTex(c, [1, 1], [150, 100, 60], { n: 5 }) });
      fb.add(at(box(.95, .7, .7, M(0x2d3a4e, { r: .7 })), 0, .35, 0)); fb.add(at(box(.9, .4, .62, wood), 0, .9, 0)); r.lid = new THREE.Group(); r.lid.position.set(-.45, 1.1, 0); fb.add(r.lid); r.lid.add(at(box(.92, .07, .64, wood), .46, .035, 0));
      for (let k = 0; k < 4; k++) r.lid.add(at(cyl(.07, .07, .02, M(0x1b120a), 14), .2 + k * .17, .075, 0));
      const tg = label(c, .86, .2, '새벽 미션 ① 화석 탐험대', '#ffca28', '#3e2723', 22); tg.position.set(.465, .92, 0); tg.rotation.y = Math.PI / 2; fb.add(tg);
      r.uvIn = at(cyl(.035, .035, .24, M(0x5e35b1, { e: 0x7c4dff, ei: .8 }), 10).rotateZ(Math.PI / 2), 0, 1.0, 0); r.uvIn.visible = false; fb.add(r.uvIn);
      col(-7.6, 4.7, .6); obj('fossilbox', fb, [-6.5, 4.2], '새벽 미션 ① 화석 상자', 1.8); }
    /* 천장: 향유고래 뼈 */
    { const wh = new THREE.Group(); wh.position.set(.5, 3.75, -1.2); P.add(wh); r.whale = wh; const bone = M(0xe8dcc4, { r: .8 });
      const wbm = c.MD('whaleBones'); if (wbm) wh.add(wbm); else {
      for (let i = 0; i < 30; i++) { const x = 3.4 - i * .3, s = i < 18 ? 1 : 1 - (i - 18) * .06; wh.add(at(box(.17 * s, .24 * s, .2 * s, bone), x, 0, 0)); wh.add(at(box(.04, .16 * s, .04, bone), x, .18 * s, 0)); }
      for (let i = 0; i < 11; i++) { const R = .8 - Math.abs(i - 3) * .05; const rb = new THREE.Mesh(new THREE.TorusGeometry(R, .035, 5, 14, Math.PI), bone); rb.rotation.set(0, Math.PI / 2, Math.PI); rb.position.set(2.7 - i * .33, -.05, 0); rb.scale.set(1, 1.05, 1); wh.add(rb); }
      wh.add(at(ell(c, 1.15, .5, .5, bone), 4.6, -.08, 0)); const jaw = at(box(2.1, .09, .14, bone), 4.75, -.6, 0); jaw.rotation.z = -.08; wh.add(jaw); for (let k = 0; k < 9; k++) wh.add(at(cyl(.015, .025, .08, M(0xfff8e1), 6), 4.0 + k * .19, -.52, 0));
      for (const s of [-1, 1]) { const fp = new THREE.Group(); fp.position.set(2.5, -.45, s * .45); fp.rotation.x = s * .6; wh.add(fp); for (let k = 0; k < 4; k++) fp.add(at(box(.06, .5 - k * .06, .05, bone), -.1 + k * .09, -.25, 0)); } }
      for (const x of [-3, 0, 3.6]) S.add(rod(c, [x + .5, 5.2, -1.2], [x + .5, 3.85, -1.2], .008, M(0x90a4ae), 4));
      hotspot(c, 'whale', .5, -1.2, 9.5, .3, 2.2, [.5, -1.2], '향유고래 뼈', 2.6, 3.6); }
    /* 북쪽: 해파리 기둥 수조 셋 */
    r.jel = []; const glowT = glowTex(c, '255,160,240');
    for (const [x, cc] of [[-5.6, 0xff80c0], [-3.8, 0x80e0ff], [-2.0, 0xd0a0ff]]) { S.add(at(cyl(.62, .66, .5, M(0x1a2236, { r: .5, m: .3 }), 24), x, .25, -5.15)); S.add(at(cyl(.62, .62, .2, M(0x1a2236, { r: .5, m: .3 }), 24), x, 3.4, -5.15));
      const wt = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 2.8, 24, 1, true), basicM(c, cc, { op: .14, side: THREE.DoubleSide })); wt.position.set(x, 1.9, -5.15); P.add(wt); P.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.52, .52, 2.8, 24, 1, true), glassM(c, 0xd0f0ff, .1)), x, 1.9, -5.15));
      for (let k = 0; k < 3; k++) { const jg = new THREE.Group(); const bell = new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), basicM(c, cc, { op: .6, add: true, side: THREE.DoubleSide })); jg.add(bell);
        for (let t = 0; t < 6; t++) { const tn = rod(c, [Math.cos(t) * .07, 0, Math.sin(t) * .07], [Math.cos(t) * .05, -.32 - rr() * .15, Math.sin(t) * .05], .006, basicM(c, cc, { op: .5, add: true }), 3); jg.add(tn); }
        jg.position.set(x + (rr() - .5) * .4, 1.0 + k * .8, -5.15 + (rr() - .5) * .4); P.add(jg); r.jel.push({ g: jg, y: jg.position.y, ph: rr() * 6 }); }
      const gl = sprite(c, glowT, 1.4, .35); gl.position.set(x, 1.9, -4.6); P.add(gl); col(x, -5.15, .66); }
    { const sg = lines(c, 3.6, .5, ['🌑 심해관 — 빛이 닿지 않는 깊은 바다'], '#0a1020', '#b3e5fc', 30); sg.position.set(-3.8, 4.05, -5.97); S.add(sg); }
    hotspot(c, 'jelly', -3.8, -5.15, 4.4, 3.4, .9, [-3.8, -3.8], '해파리 기둥 수조', 1.9);
    /* 아귀 창 */
    { const ni = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.6, 1.4), M(0x061226, { r: 1, side: THREE.BackSide })); ni.position.set(4.3, 1.7, -6.7); P.add(ni); const sand = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.4), M(0x2a3346)); sand.rotation.x = -Math.PI / 2; sand.position.set(4.3, .92, -6.7); P.add(sand);
      const an = new THREE.Group(); an.position.set(4.3, 1.55, -6.8); P.add(an); r.angler = an; const dk = M(0x2a2a30, { r: .7 }), am = c.MD('angler'); if (am) an.add(am); if (!am) an.add(ell(c, .42, .32, .3, dk)); if (!am) an.add(at(box(.5, .06, .36, M(0x111114)), .22, -.08, 0)); if (!am) for (let k = 0; k < 7; k++) { an.add(at(cyl(.005, .02, .09, M(0xfafafa), 5), .1 + k * .05, -.02, .14)); an.add(at(cyl(.02, .005, .09, M(0xfafafa), 5), .1 + k * .05, -.14, .14)); }
      if (!am) an.add(rod(c, [.1, .3, 0], [.45, .55, 0], .01, dk, 4)); r.lure = sprite(c, glowTex(c, '150,255,230'), .35, .9); r.lure.position.set(.47, am ? .43 : .55, 0); an.add(r.lure); an.add(at(sph(am ? .052 : .03, basicM(c, 0xb9fff0)), am ? .46 : .48, am ? .43 : .55, 0)); an.rotation.y = -.4; { const L = new THREE.PointLight(0x7fffe0, 3, 3, 1.5); L.position.set(4.6, 2.2, -6.4); P.add(L); }
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.6), glassM(c, 0x9fd8ff, .12)); gl.position.set(4.3, 1.7, -6.0); P.add(gl); S.add(at(box(3.2, .14, .14, M(0x263449, { m: .4 })), 4.3, .86, -5.98)); S.add(at(box(3.2, .14, .14, M(0x263449, { m: .4 })), 4.3, 2.54, -5.98));
      const lb = label(c, 2.2, .26, '아귀 — 머리 위 초롱으로 먹이를 꾀어요', '#0a1020', '#80deea', 20); lb.position.set(4.3, .65, -5.96); S.add(lb);
      hotspot(c, 'angler', 4.3, -5.9, 3, 1.8, .3, [4.3, -4.4], '아귀 창', 1.9, 1.7); }
    /* 가운데: 앵무조개 둥근 수조 */
    { const NX = 1.6, NZ = .6; S.add(at(cyl(1.15, 1.22, .8, M(0x15233a, { r: .5, m: .2 }), 32), NX, .4, NZ)); S.add(at(cyl(1.08, 1.08, .06, M(0xd6c08a, { r: 1 }), 32), NX, .83, NZ)); S.add(at(cyl(1.12, 1.12, .1, M(0x15233a, { m: .3 }), 32), NX, 2.25, NZ));
      P.add(at(new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 1.36, 32, 1, true), basicM(c, 0x2a8fd0, { op: .16, side: THREE.DoubleSide })), NX, 1.53, NZ)); P.add(at(new THREE.Mesh(new THREE.CylinderGeometry(1.03, 1.03, 1.36, 32, 1, true), glassM(c, 0xd8f4ff, .1)), NX, 1.53, NZ));
      for (let k = 0; k < 4; k++) S.add(at(boulder(c, .14 + rr() * .1, M(0x7b6f63, { r: .9 }), 20 + k), NX - .5 + rr(), .9, NZ - .5 + rr()));
      const stT = c.ctex(128, 64, (g, w, h) => { g.fillStyle = '#fff3e0'; g.fillRect(0, 0, w, h); g.fillStyle = '#a0522d'; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(i * 15, 0); g.quadraticCurveTo(i * 15 + 8, h * .5, i * 15 + 2, h); g.lineTo(i * 15 + 7, h); g.quadraticCurveTo(i * 15 + 14, h * .5, i * 15 + 6, 0); g.fill(); } });
      r.naut = []; for (let k = 0; k < 3; k++) { const ng = new THREE.Group(); const nm = c.MD('nautilus'); if (nm) { nm.scale.setScalar(.42); ng.add(nm); P.add(ng); r.naut.push({ g: ng, ph: k * 2.1, y: 1.2 + k * .22 }); continue; } const sh = new THREE.Mesh(new THREE.SphereGeometry(.15, 16, 12), M(0xffffff, { r: .4, map: stT })); sh.scale.set(1, .95, .62); ng.add(sh); ng.add(at(ell(c, .07, .08, .07, M(0x6d4c41)), .12, -.02, 0));
        for (let t = 0; t < 7; t++) ng.add(rod(c, [.16, -.04, (t - 3) * .015], [.27, -.08 + (t % 3) * .02, (t - 3) * .03], .006, M(0xd7ccc8), 3)); P.add(ng); r.naut.push({ g: ng, ph: k * 2.1, y: 1.2 + k * .22 }); }
      const pl = label(c, 1.3, .3, '앵무조개 (살아 있는 화석)', '#0d2a4a', '#ffe082', 22); pl.position.set(NX, .55, NZ + 1.2); S.add(pl);
      col(NX, NZ, 1.25); hotspot(c, 'nautilus', NX, NZ, 2.2, 2.4, 2.2, [NX, NZ], '앵무조개 수조', 2.7); }
    /* 남쪽: 인터컴 · 포스터 · 쓰러진 안내판 · 막힌 정문 통로 */
    { const ic = new THREE.Group(); ic.position.set(-5.6, 1.45, 5.95); P.add(ic); ic.add(at(box(.26, .36, .08, M(0xeceff1, { r: .5 })), 0, 0, 0)); ic.add(at(sph(.035, M(0x43a047, { e: 0x00e676, ei: 1 }), 8), 0, .12, -.05)); for (let k = 0; k < 4; k++) ic.add(at(box(.16, .012, .02, M(0x455a64)), 0, -.05 + k * .03, -.045)); const lb = label(c, .5, .12, '비상 인터컴', '#c62828', '#ffffff', 22); lb.position.set(0, .3, -.05); lb.rotation.y = Math.PI; ic.add(lb); obj('intercom', ic, [-5.6, 4.6], '비상 인터컴', 1.7); }
    { const ps = screen(c, 1.5, 1.9, 300, 380, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); g.fillStyle = '#ff8f00'; g.fillRect(0, 0, w, 56); TXT(g, '🫨 지진이 나면!', w / 2, 30, 30, '#fff');
        [['🪑', '탁자 밑 머리 보호'], ['🚶', '멈추면 계단으로'], ['🏟️', '넓은 곳으로'], ['⛰️', '해일 경보엔 높은 곳']].forEach(([e, s], i) => { g.fillStyle = i % 2 ? '#ffe0b2' : '#ffecb3'; g.fillRect(14, 70 + i * 74, w - 28, 64); TXT(g, e, 50, 102 + i * 74, 34); TXT(g, s, 175, 102 + i * 74, 24, '#4e342e'); }); });
      ps.position.set(-3.2, 1.85, 5.96); ps.rotation.y = Math.PI; P.add(ps); obj('poster', ps, [-3.2, 4.5], '지진 안내 포스터', 1.8); }
    { const fa = new THREE.Group(); fa.position.set(2.6, 0, 4.3); P.add(fa); const bd = box(2.2, 1.4, .08, M(0x1e3a5f, { r: .6 })); bd.position.set(0, .3, 0); bd.rotation.x = -1.25; fa.add(bd); const tx = label(c, 1.8, .3, '바다의 역사 46억 년', '#1e3a5f', '#ffffff', 26); tx.position.set(0, .36, .12); tx.rotation.x = -1.25; fa.add(tx);
      for (const [x, z] of [[-.6, .2], [.7, -.3], [.1, .6]]) fa.add(at(boulder(c, .07, M(0x9e9e9e), 7), x, .05, z)); for (let k = 0; k < 2; k++) fa.add(at(box(.08, .9, .08, M(0x37474f)), -.9 + k * 1.8, .04, -.55).rotateZ(Math.PI / 2)); col(2.6, 4.3, 1.0); obj('fallen', fa, [2.6, 2.9], '쓰러진 안내판', 1.8); }
    { const bl = new THREE.Group(); bl.position.set(6.7, 0, 6.4); P.add(bl); bl.add(at(box(2.4, 2.6, 1.0, M(0x070b12, { side: THREE.BackSide })), 0, 1.3, .2)); const cs = M(0x5d4037, { r: .7 }), gl = glassM(c, 0xcfe8ff, .25);
      const c1 = at(box(1.6, .9, .6, cs), -.2, .5, -.1); c1.rotation.z = .5; bl.add(c1); const c2 = at(box(1.4, .5, .6, gl), .3, 1.1, .1); c2.rotation.z = -.35; bl.add(c2); const c3 = at(box(.3, 2.2, .2, M(0x455a64)), .7, 1.0, -.2); c3.rotation.z = .7; bl.add(c3);
      const ex = label(c, 1.2, .3, '🚪 정문 · 비상구', '#1b5e20', '#ffffff', 26); ex.position.set(6.7, 2.85, 5.97); ex.rotation.y = Math.PI; P.add(ex);
      obj('blocked', bl, [6.7, 4.8], '정문 통로', 1.8); }
    /* 동쪽: 방수문 */
    { const steel = M(0x4b5d6e, { r: .45, m: .55 }); S.add(at(box(.3, .3, 2.2, steel), 8.85, 2.45, 0)); for (const s of [-1, 1]) S.add(at(box(.3, 2.6, .3, steel), 8.85, 1.3, s * .95));
      const cor = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.3, 1.6), M(0x0e2238, { side: THREE.BackSide, e: 0x0a2840, ei: .5 })); cor.position.set(10.2, 1.15, 0); P.add(cor);
      r.door = new THREE.Group(); r.door.position.set(8.92, 0, -.8); P.add(r.door); const leaf = M(0x5f7a90, { r: .4, m: .5 }); r.door.add(at(box(.12, 2.25, 1.6, leaf), 0, 1.13, .8));
      for (let k = 0; k < 10; k++) for (const zz of [.08, 1.52]) r.door.add(at(sph(.02, steel, 6), -.07, .15 + k * .22, zz));
      r.wheel = new THREE.Group(); r.wheel.position.set(-.14, 1.2, .8); r.door.add(r.wheel); const wm = M(0xc62828, { r: .4, m: .3 }); const tor = new THREE.Mesh(new THREE.TorusGeometry(.3, .035, 8, 24), wm); tor.rotation.y = Math.PI / 2; r.wheel.add(tor); for (let k = 0; k < 4; k++) { const sp = box(.03, .6, .03, wm); sp.rotation.x = k * Math.PI / 4; r.wheel.add(sp); } r.wheel.add(at(cyl(.06, .06, .08, steel, 12).rotateZ(Math.PI / 2), 0, 0, 0));
      r.lamp = at(sph(.08, M(0xff1744, { e: 0xff1744, ei: 1.2 }), 12), 8.8, 2.75, 0); P.add(r.lamp);
      const sg = label(c, 1.9, .34, '방수문 → 수중 터널', '#0d2a4a', '#ffffff', 30); sg.position.set(8.96, 3.15, 0); sg.rotation.y = -Math.PI / 2; S.add(sg);
      r.panel = screen(c, .5, .62, 200, 248, (g, w, h) => drawPanel(g, w, h, false)); r.panel.position.set(8.95, 1.45, 1.55); r.panel.rotation.y = -Math.PI / 2; P.add(r.panel); S.add(at(box(.06, .72, .6, M(0x263238)), 8.98, 1.45, 1.55));
      col({ valueOf: () => r.dOpen ? 8.3 : 999 }, -.85, .3); col({ valueOf: () => r.dOpen ? 7.7 : 999 }, -.9, .3);
      const dh = new THREE.Group(); dh.position.set(8.75, 0, 0); P.add(dh); dh.add(hitBox(c, .3, 2.5, 2.2)); obj('wdoor', dh, [7.5, .3], '방수문', 2.0); }
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    intercom(a, sel) { if (sel) { a.wrongItem(); return; } a.done('intercom'); a.look('📞 비상 인터컴 — 파랑 관장님', W1 + (a.flag('wdoor') ? '<p class="small">“방수문이 열렸구나! 터널은 동그란 고리 모양이야. 남쪽 끝 직원 문으로 가면 구조센터야.”</p>' : ''), 'w1'); },
    poster(a, sel) { if (sel) { a.wrongItem(); return; } a.done('poster'); a.look('🫨 지진 안내 포스터', QUAKE_HTML, 'quake'); },
    strata(a, sel) { if (sel === 'uv') { a.toast('자외선을 비추자 삼엽충 화석이 살짝 푸르게 빛나요! (화석 상자를 먼저 풀었네요)', 2200); return; } if (sel) { a.wrongItem(); return; } a.done('strata'); a.look('🪨 지층 단면 벽', STRATA_HTML(), 'strata'); },
    fossilbox(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('fbox')) { a.toast('상자 안은 비었어요. 자외선 손전등은 챙겼어요.', 1500); return; }
      a.lock({ type: 'order', title: '🧭 새벽 미션 ① 화석 탐험대', intro: '<p>뚜껑에 쪽지: <b>“옆 지층 벽을 보세요. <u>가장 먼저 쌓인 지층</u>의 화석부터 차례로 구멍에 넣으면 상자가 열려요!” — 물결 쌤</b></p><p class="small">화석 모형 네 개를 차례로 눌러요.</p>', items: FOSSILS, order: ['tri', 'fern', 'amm', 'foot'],
        ok: '딸깍! 뚜껑이 열렸어요.', onSolve: () => { a.setFlag('fbox'); a.done('fossilbox'); const r = a.refsOf(0); if (r) { r.lidT = 0; r.uvIn.visible = true; } setTimeout(() => { if (r) r.uvIn.visible = false; a.give('uv', '자외선 손전등이에요! 골라서 들면 보라색 빛이 나와요.'); a.look('📜 상자 속 쪽지', '<p style="background:#ede7f6;border-radius:8px;padding:8px">🧜‍♀️ <b>새벽 미션 ② 인어의 비밀 편지</b><br>“화석 탐험대 통과! 맨 아래 지층이 가장 먼저 쌓였지요. 이제 이 <b>자외선 손전등</b>을 들고 수중 터널로! 인어가 터널 유리에 <b>보통 빛으로는 안 보이는 편지</b>를 남겼대요.” — 물결 쌤</p>', 'm2'); }, 1300); } }); },
    nautilus(a, sel) { if (sel) { a.wrongItem(); return; } a.setFlag('naut'); a.done('nautilus'); a.look('🐚 앵무조개 수조', NAUT_HTML, 'naut'); },
    wdoor(a, sel) { if (a.flag('wdoor')) { a.done('wdoor'); a.toast('수중 터널로!', 900); a.goRoom(1); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '🚪 방수문 수동 열림 — 지진 안전 퀴즈', intro: '<p>패널 화면: <b>“⚠ 지진 감지! 방수문 잠김. 수동으로 열려면 지진 안전 퀴즈 세 문제를 모두 맞히세요.”</b></p>', qs: quakeQs(), ok: '삐빅! 수동 열림 허가.',
        onSolve: () => { a.setFlag('wdoor'); a.done('wdoor'); const r = a.refsOf(0); if (r) { r.dT = 0; redraw(r.panel.material.map, (g, w, h) => drawPanel(g, w, h, true)); } setTimeout(() => a.toast('끼이익… 핸들이 돌아가고 방수문이 열렸어요! 문을 눌러 수중 터널로!', 2800), 1200); } }); },
    jelly(a) { a.toast('해파리들이 둥실둥실. 해파리는 뇌도 심장도 없대요!', 1800); },
    angler(a) { a.toast('깊은 바다의 아귀. 머리 위 초롱이 깜빡… 먹이가 다가오길 기다려요.', 1800); },
    whale(a) { a.toast('길이 11 m 향유고래 뼈. 지진에 살짝 흔들리지만 튼튼한 줄에 매달려 있어요.', 1900); },
    fallen(a) { a.toast('‘바다의 역사’ 안내판이 쓰러졌어요. 다행히 아무도 안 다쳤어요.', 1800); },
    blocked(a) { a.toast('쓰러진 진열장이 정문 통로를 꽉 막았어요. 여기로는 못 나가요.', 1800); },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); if (!r || !r.P) return; const sc = r.P.parent; if (sc && sc.isScene && sc.fog) sc.fog = null;
    r.jel.forEach(j => { j.g.position.y = j.y + Math.sin(tt * .8 + j.ph) * .25; j.g.children[0].scale.y = 1 + Math.sin(tt * 3 + j.ph) * .18; });
    r.naut.forEach(n => { const ang = tt * .25 + n.ph; n.g.position.set(1.6 + Math.cos(ang) * .55, n.y + Math.sin(tt * .6 + n.ph) * .12, .6 + Math.sin(ang) * .55); n.g.rotation.y = -ang - Math.PI / 2; });
    r.whale.rotation.z = Math.sin(tt * .6) * .012; r.whale.rotation.x = Math.sin(tt * .45) * .01; r.lure.material.opacity = .6 + Math.sin(tt * 2.2) * .35; r.angler.position.y = 1.55 + Math.sin(tt * .7) * .04;
    const open = a.flag('wdoor'); r.redL.intensity = open ? 0 : 2 + Math.max(0, Math.sin(tt * 4)) * 3; r.lamp.material.emissive.setHex(open ? 0x00e676 : 0xff1744); r.lamp.material.color.setHex(open ? 0x00e676 : 0xff1744);
    if (r.dT !== undefined && r.dT < 3) { r.dT += dt; r.wheel.rotation.x = -sm(r.dT, 0, 1.4) * Math.PI * 3; r.door.rotation.y = -sm(r.dT, 1.3, 2.8) * 1.45; if (r.dT > 1.4) r.dOpen = 1; }
    else if (open && r.dT === undefined) { r.door.rotation.y = -1.45; r.dOpen = 1; }
    if (r.lidT !== undefined && r.lidT < 1) { r.lidT += dt; r.lid.rotation.z = sm(r.lidT, 0, 1) * 1.7; } else if (a.flag('fbox') && r.lidT === undefined) r.lid.rotation.z = 1.7; },
};
function drawPanel(g, w, h, ok) { g.fillStyle = '#0b1622'; g.fillRect(0, 0, w, h); g.fillStyle = ok ? '#1b5e20' : '#b71c1c'; g.fillRect(8, 8, w - 16, 60); TXT(g, ok ? '✔ 수동 열림' : '⚠ 지진 감지', w / 2, 38, 28, '#fff'); TXT(g, ok ? '방수문 열림' : '방수문 잠김', w / 2, 100, 26, ok ? '#a5d6a7' : '#ff8a80'); TXT(g, '수동 열림:', w / 2, 150, 22, '#b0bec5'); TXT(g, '지진 안전 퀴즈', w / 2, 182, 24, '#ffe082'); TXT(g, '👆 눌러요', w / 2, 222, 20, '#90caf9'); }
/* ===================== 방 2: 고리 모양 수중 터널 ===================== */
const RC = 10, TW = 2.8, CB = .6, PN = -Math.PI / 2, PS = Math.PI / 2, PSP = .2, UVP = PS - .55;
const THUD = ['쿵… 쿵… 터널 어딘가에서 묵직한 소리가 울려요. 괴물…?', '쿵! …남쪽 직원 문 너머에서 들려오는 것 같아요.', '쿵… 쿵쿵… 물고기 떼가 깜짝 놀라 흩어졌다 다시 모여요.'];
const SLATE_LINES = ['나 물결 쌤이야! 🧜‍♀️', '인어 쇼 연습하며 먹이 주다', '지진 → 해치가 잠겼어 😵', '공기는 40분 넉넉해!', '구조센터 ‘해치 제어판’', '비밀번호 = 살아 있는 화석', '직원 문 암호 → 비밀 편지 ②'];
function drawSlate(g, w, h) { g.fillStyle = '#fbfcfd'; g.fillRect(0, 0, w, h); g.strokeStyle = '#90a4ae'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); SLATE_LINES.forEach((s, i) => TXT(g, s, w / 2, 18 + i * 25.5, 19, i === 5 ? '#c62828' : '#1a237e')); }
const SLATE_HTML = '<p>유리 너머 ‘인어’가 다가와 <b>수중 칠판</b>을 들어 보였어요. 가까이서 보니… 등에 <b>노란 공기통</b>, 얼굴에 <b>물안경</b>? 인어 꼬리 옷을 입은 <b>사람</b>이에요!</p><div style="background:#fbfcfd;border:4px solid #90a4ae;border-radius:8px;padding:8px 12px;font-size:17px;line-height:1.7;color:#1a237e;font-family:Jua,sans-serif">나 <b>물결 쌤</b>이야! 🧜‍♀️ 인어 쇼 연습하면서 아침 먹이를 주는데 쿠르릉! 지진 때문에 대수조 <b>해치가 잠겼어</b> 😵<br>걱정 마, 공기는 <b>40분</b> 넉넉해!<br>구조센터의 <b>‘해치 제어판’</b>에 비밀번호를 넣어 줘.<br><span style="color:#c62828">비밀번호 = 화석·심해관에서 헤엄치는 <b>‘살아 있는 화석’</b>의 이름!</span><br>구조센터 직원 문 암호는 내 <b>‘비밀 편지 ②’</b>에 있어 (자외선!)</div><p class="small">물결 쌤이 엄지를 척 들고 꼬리를 살랑살랑 흔들어요.</p>';
const UV_LINES = ['💜 인어의 비밀 편지 ②', '구조센터 직원 문 암호는', '관람창 세 개에 숨어 있어요!', '불가사리 창 → 해마 창 → 문어 창', '창 모양의 대각선 수를 차례로', '이어 쓰세요 🧜‍♀️'];
const UV_HTML = '<div style="background:#120a24;color:#e1bee7;border-radius:10px;padding:12px;font-size:17px;line-height:1.75;text-shadow:0 0 8px #b388ff;font-family:Jua,sans-serif">💜 <b>인어의 비밀 편지 ②</b><br>구조센터 <b>직원 문 암호</b>는 남쪽 끝 <b>관람창 세 개</b>에 숨어 있어요!<br><span style="color:#fff59d">불가사리 창 → 해마 창 → 문어 창</span> 차례로,<br>창 모양의 <b>대각선 수</b>를 이어 쓰세요. 🧜‍♀️<br><span style="font-size:14px;color:#b39ddb">(미션 ④ 구조센터에서 느릿 할매 방류 돕기!)</span></div><p class="small">자외선을 비추자 유리에 보라색 글씨가 빛났어요. 형광 펜으로 쓴 글씨예요!</p>';
function polyPts(n, cx, cy, R, rot) { const P = []; for (let i = 0; i < n; i++) { const a = rot + i * 2 * Math.PI / n; P.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); } return P; }
const WIN = [['oct', 8, '문어', -Math.PI / 2 + Math.PI / 8], ['pent', 5, '불가사리', -Math.PI / 2], ['hex', 6, '해마', 0]];
function drawCreature(g, k, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s);
  if (k === 'oct') { g.fillStyle = '#e53935'; for (let i = 0; i < 8; i++) { const a = Math.PI * .15 + i * Math.PI * .7 / 7; g.strokeStyle = '#e53935'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 10); g.quadraticCurveTo(Math.cos(a) * 40, 20 + Math.sin(a) * 30, Math.cos(a) * 55, 40 + Math.sin(a * 3) * 10); g.stroke(); } g.beginPath(); g.ellipse(0, -14, 30, 34, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; for (const s2 of [-1, 1]) { g.beginPath(); g.arc(s2 * 11, -6, 7, 0, 7); g.fill(); } g.fillStyle = '#111'; for (const s2 of [-1, 1]) { g.beginPath(); g.arc(s2 * 11, -5, 3.5, 0, 7); g.fill(); } }
  if (k === 'pent') { g.fillStyle = '#ff8f00'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? 22 : 55; g.lineTo(Math.cos(a) * R, Math.sin(a) * R); } g.closePath(); g.fill(); g.fillStyle = '#ffcc80'; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(Math.cos(i) * (8 + i * 1.8), Math.sin(i) * (8 + i * 1.8), 2.5, 0, 7); g.fill(); } }
  if (k === 'hex') { g.fillStyle = '#fdd835'; g.strokeStyle = '#fdd835'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(2, -30); g.quadraticCurveTo(26, -8, 6, 14); g.quadraticCurveTo(-12, 34, 8, 44); g.stroke(); g.lineWidth = 9; g.beginPath(); g.arc(18, 46, 10, Math.PI, Math.PI * 2.6); g.stroke(); g.beginPath(); g.ellipse(0, -40, 15, 13, 0, 0, 7); g.fill(); g.fillRect(8, -48, 26, 9); g.fillStyle = '#111'; g.beginPath(); g.arc(-2, -43, 3, 0, 7); g.fill(); g.fillStyle = '#f9a825'; g.beginPath(); g.moveTo(-10, -50); g.lineTo(-20, -62); g.lineTo(-4, -54); g.fill(); }
  g.restore(); }
function drawWindows(g, w, h) { g.fillStyle = '#37474f'; g.fillRect(0, 0, w, h); g.fillStyle = '#455a64'; g.fillRect(10, 10, w - 20, h - 20); for (let i = 0; i < 26; i++) { g.fillStyle = '#263238'; g.beginPath(); g.arc(24 + i * 38.5, 22, 4, 0, 7); g.fill(); g.beginPath(); g.arc(24 + i * 38.5, h - 22, 4, 0, 7); g.fill(); }
  TXT(g, '🔭 바다 친구 관람창', w / 2, 46, 30, '#ffe082');
  WIN.forEach(([k, n, nm, rot], i) => { const cx = 190 + i * 322, cy = 205; const P = polyPts(n, cx, cy, 118, rot); const gr = g.createRadialGradient(cx, cy - 30, 10, cx, cy, 130); gr.addColorStop(0, '#4fc3f7'); gr.addColorStop(1, '#01579b');
    g.beginPath(); P.forEach(([x, y], j) => g[j ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); g.fillStyle = gr; g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,.18)'; for (let b = 0; b < 8; b++) { g.beginPath(); g.arc(cx - 70 + b * 22, cy + 60 - b * 17, 4 + b % 3, 0, 7); g.fill(); } g.fillStyle = '#d7c49e'; g.fillRect(cx - 130, cy + 75, 260, 60); drawCreature(g, k, cx, cy + 5, 1.15); g.restore();
    g.lineWidth = 14; g.strokeStyle = '#c8a24a'; g.lineJoin = 'round'; g.stroke(); g.lineWidth = 3; g.strokeStyle = '#7a5c1e'; g.stroke(); P.forEach(([x, y]) => { g.fillStyle = '#ffe082'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); });
    g.fillStyle = '#263238'; g.fillRect(cx - 80, 352, 160, 50); TXT(g, nm, cx, 378, 30, '#ffffff'); }); }
function winSVG() { let s = ''; WIN.forEach(([k, n, nm, rot], i) => { const cx = 70 + i * 120, cy = 70; const P = polyPts(n, cx, cy, 50, rot); s += `<polygon points="${P.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="#81d4fa" stroke="#c8a24a" stroke-width="5"/>` + P.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="#5d4037"/>`).join('') + T(cx, 145, nm + ' 창', 15, '#263238'); }); return SV('0 0 360 160', 340, s); }
const WIN_HTML = () => winSVG() + '<p>남쪽 끝 관람창 셋. 놋쇠 테두리 꼭짓점마다 작은 못이 박혀 있어요. 왼쪽부터 <b>문어</b>, <b>불가사리</b>, <b>해마</b>가 살아요.</p><p class="small">대각선: 다각형에서 <b>서로 이웃하지 않는 두 꼭짓점</b>을 이은 선분.</p>';
const IDIOMS = { left: ['🐙 문어 팔방이는 바다 마을 누구와도 친해서 아는 친구가 아주 많아요.', '🐋 고래 큰입이는 간식을 나눌 때 늘 한 아름씩 넉넉하게 나눠 줘요.', '🐡 복어 뽀글이는 누가 무슨 말을 하든 금세 그대로 믿어 버려요.', '🐢 거북 느릿 할매는 비밀을 들어도 절대 다른 데 옮기지 않아요.', '🦈 상어 쌩쌩이는 몰래 간식을 먹고도 안 먹은 척 딴청을 부려요.'], right: ['귀가 얇다', '시치미를 떼다', '발이 넓다', '입이 무겁다', '손이 크다', '눈이 높다'], answer: [2, 4, 0, 3, 1] };
function archRib(c, p, tube, m) { const rb = new c.THREE.Mesh(new c.THREE.TorusGeometry(TW, tube, 6, 28, Math.PI), m); const g = new c.THREE.Group(); g.add(rb); const [x, z] = polar(RC, p); g.position.set(x, CB, z); g.rotation.y = -p; return g; }
const faceIn = p => Math.atan2(-Math.cos(p), -Math.sin(p)), faceOut = p => Math.atan2(Math.cos(p), Math.sin(p));
const room1 = {
  id: 'tunnel', name: '수중 터널',
  bounds: { type: 'circle', r: 12.55 },
  start: { x: .9, z: -10.1, yaw: -Math.PI / 2 }, backStart: { x: .9, z: 10.1, yaw: -Math.PI / 2 },
  bg: 0x0b4a70, exposure: 1.15, models: ['mermaid', 'turtle', 'shark', 'ray', 'angler', 'porpoise', 'fishA', 'fishB', 'nautilus', 'whaleBones', 'kelp', 'coralA', 'coralB', 'coralC', 'clam', 'bagkit'], decoys: ['sleepbag', 'lantern', 'fishboard', 'r0door', 'clam'],
  sparkY: { mermaid: 2.3, tent: 1.3, campboard: 2.1, uvglass: 2.3, windows: 2.2, staffdoor: 2.5 },
  intro: '방수문을 지나자 온 사방이 바다! 동그란 고리 모양 수중 터널이에요. 캠프 침낭이 흩어져 있고… 쿵… 쿵… 어디선가 묵직한 소리가 울려요.',
  hints: [
    '머리 위를 헤엄친 건 누구일까요? 캠프 자리 안쪽 유리 앞의 <b>인어</b>를 눌러 칠판을 읽어요. 캠프의 <b>새벽 미션 ③ 게시판</b>과 쓰러진 <b>텐트</b>도 살펴요. 남쪽 끝 <b>직원 문</b>은 암호가 필요해요.',
    '‘비밀 편지 ②’는 🔦 자외선 손전등(화석·심해관 미션 ① 상자)을 <b>골라 든 채</b> 직원 문 동쪽의 <b>바깥 유리</b>를 비추면 보여요. 대각선은 서로 이웃하지 않는 두 꼭짓점을 이은 선분 — 한 꼭짓점에서 그을 수 있는 선분을 세고, 같은 선분을 두 번 세지 않게 조심해요. 꼬마 뜰채와 텐트 폴대는 소지품에서 합칠 수 있어요.',
    '관용 표현: 문어 → 발이 넓다, 고래 → 손이 크다, 복어 → 귀가 얇다, 거북 → 입이 무겁다, 상어 → 시치미를 떼다 → 🥅 꼬마 뜰채. 직원 문: 불가사리 오각형 5 · 해마 육각형 9 · 문어 팔각형 20 → <b>5920</b>. 🥅 꼬마 뜰채 + ⛺ 텐트 폴대 = 긴 뜰채.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, obj, col } = c; const P = c.scene; const r = { P, camR: c.camera }; const S = new THREE.Group(); SEED = 3521;
    r.fog = new THREE.FogExp2(0x0b4a70, .03);
    P.add(new THREE.HemisphereLight(0x9fe6ff, 0x0b2a44, 1.05)); P.add(new THREE.AmbientLight(0x2a6a9a, .55)); { const D = new THREE.DirectionalLight(0xc8ecff, .9); D.position.set(3, 20, 2); P.add(D); }
    const PL = (col2, i, d, x, y, z) => { const L = new THREE.PointLight(col2, i, d, 1.3); L.position.set(x, y, z); P.add(L); return L; };
    PL(0xffb060, 6, 7.5, ...[polar(9.6, -.12)].map(([x, z]) => [x, .8, z])[0]); PL(0xd8f0ff, 4, 7, 0, 2.7, -11.2); PL(0xd8f0ff, 4, 7, 0, 2.7, 11.2); PL(0x80e0ff, 4, 5, 7.4, 2.2, 0);
    /* 터널 바닥·턱·LED */
    const fl = new THREE.Mesh(new THREE.RingGeometry(7.2, 12.8, 128, 2), M(0xffffff, { r: .85, map: noiseTex(c, [6, 6], [30, 46, 66], 10, 1600, 2) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const curbM = M(0x22303f, { r: .6, side: THREE.DoubleSide }); for (const R of [7.2, 12.8]) { S.add(at(new THREE.Mesh(new THREE.CylinderGeometry(R, R, CB, 128, 1, true), curbM), 0, CB / 2, 0)); const cap = new THREE.Mesh(new THREE.RingGeometry(R - .08, R + .08, 128), M(0x8aa0b4, { r: .4, m: .5 })); cap.rotation.x = -Math.PI / 2; cap.position.y = CB + .005; S.add(cap); }
    for (const R of [7.33, 12.67]) { const led = new THREE.Mesh(new THREE.TorusGeometry(R, .025, 4, 200), basicM(c, 0x4dd0e1)); led.rotation.x = Math.PI / 2; led.position.y = .04; P.add(led); }
    /* 아크릴 아치(고리 모양 회전체) · 콘크리트 입구 */
    const prof = []; for (let i = 0; i <= 24; i++) { const t = i / 24 * Math.PI; prof.push(new THREE.Vector2(RC + TW * Math.cos(t), CB + TW * Math.sin(t))); }
    const glass = new THREE.MeshStandardMaterial({ color: 0xcfefff, transparent: true, opacity: .1, roughness: .05, metalness: .1, side: THREE.DoubleSide, depthWrite: false });
    for (const st of [PSP, Math.PI + PSP]) P.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 96, st, Math.PI - 2 * PSP), glass));
    const conc = M(0xffffff, { r: .9, side: THREE.DoubleSide, map: noiseTex(c, [3, 2], [92, 104, 118], 10, 1400, 3) });
    for (const st of [-PSP, Math.PI - PSP]) S.add(new THREE.Mesh(new THREE.LatheGeometry(prof.map(v => new THREE.Vector2(v.x, v.y)), 12, st, 2 * PSP), conc));
    const ribM = M(0x7f93a6, { r: .35, m: .6 }); for (let k = 0; k < 28; k++) { const p = k * Math.PI * 2 / 28 + .06; const near = q => Math.abs(Math.atan2(Math.sin(p - q), Math.cos(p - q))) < PSP + .06; if (near(PS) || near(PN)) continue; S.add(archRib(c, p, .045, ribM)); }
    const band = M(0x3c4a58, { r: .6, m: .3 }); for (const q of [PS, PN]) for (const s of [-1, 1]) S.add(archRib(c, q + s * PSP, .16, band));
    /* 입구 문 둘 */
    const door = (p, txt, colr) => { const g = new THREE.Group(); const [x, z] = polar(12.02, p); g.position.set(x, 0, z); g.rotation.y = faceIn(p); P.add(g); g.add(at(box(1.9, 2.55, 1.4, M(0x2a3644, { r: .6 })), 0, 1.27, -.7)); g.add(at(box(1.25, 2.15, .06, M(colr, { r: .45, m: .3 })), 0, 1.08, .03)); g.add(at(box(.08, .3, .06, M(0xcfd8dc, { m: .8, r: .2 })), .45, 1.05, .08));
      const lb = label(c, 1.7, .3, txt, '#0d2a4a', '#ffffff', 26); lb.position.set(0, 2.35, .1); g.add(lb); return g; };
    door(PN, '← 화석·심해관', 0x5f7a90); hotspot(c, 'r0door', ...polar(11.6, PN), 1.6, 2.4, .6, polar(10.6, PN), '화석·심해관 방수문', 1.9);
    { const g = door(PS, '바다 동물 구조센터 (직원 전용)', 0xff8f00); r.sdoorLeaf = g.children[1]; const kp = screen(c, .26, .36, 104, 144, (q, w, h) => { q.fillStyle = '#263238'; q.fillRect(0, 0, w, h); q.fillStyle = '#80cbc4'; q.fillRect(8, 8, w - 16, 30); for (let i = 0; i < 12; i++) { q.fillStyle = '#eceff1'; q.fillRect(12 + (i % 3) * 28, 46 + (i / 3 | 0) * 24, 22, 18); } }); kp.position.set(.85, 1.3, .07); g.add(kp); r.kpLed = at(sph(.025, M(0xff1744, { e: 0xff1744, ei: 1 }), 8), .85, 1.53, .08); g.add(r.kpLed);
      hotspot(c, 'staffdoor', ...polar(11.6, PS), 1.6, 2.4, .6, polar(10.6, PS), '직원 문', 1.9); }
    /* 관람창 판(남쪽 입구 안쪽 벽) */
    { const g = new THREE.Group(); const [x, z] = polar(7.66, PS); g.position.set(x, 0, z); g.rotation.y = faceOut(PS); P.add(g); const pn = screen(c, 2.5, 1.05, 1024, 430, drawWindows); pn.position.set(0, 1.33, 0); g.add(pn); g.add(at(box(2.62, 1.17, .08, M(0x263238, { r: .5, m: .4 })), 0, 1.33, -.05));
      g.add(at(railing(c, 2.4, .9, M(0xb0bec5, { m: .6, r: .3 })), 0, 0, .55)); for (const s of [-1, 0, 1]) { const [cx, cz] = polar(8.2, PS + s * .13); col(cx, cz, .22); }
      hotspot(c, 'windows', x, z, 2.6, 1.2, .5, polar(9.0, PS), '바다 친구 관람창', 2.0, 1.33); }
    /* 바깥 물속: 모래·바위·산호·해초 */
    const sandM = M(0xffffff, { r: 1, map: noiseTex(c, [10, 10], [196, 186, 150], 18, 2000, 2) });
    const sOut = new THREE.Mesh(new THREE.RingGeometry(12.85, 27, 96, 2), sandM); sOut.rotation.x = -Math.PI / 2; sOut.position.y = -.25; S.add(sOut); const sIn = new THREE.Mesh(new THREE.CircleGeometry(7.15, 64), sandM); sIn.rotation.x = -Math.PI / 2; sIn.position.y = -.25; S.add(sIn);
    r.caus = causticTex(c, [7, 7]); const cm = basicM(c, 0xffffff, { op: .28, add: true, map: r.caus }); for (const g0 of [new THREE.RingGeometry(12.85, 27, 96, 2), new THREE.CircleGeometry(7.15, 64), new THREE.RingGeometry(7.4, 12.6, 128, 2)]) { const m = new THREE.Mesh(g0, cm); m.rotation.x = -Math.PI / 2; m.position.y = g0.parameters.innerRadius === 7.4 ? .012 : -.22; if (g0.parameters.innerRadius === 7.4) m.material = basicM(c, 0x4aa8d8, { op: .06, add: true, map: r.caus }); P.add(m); }
    { const wallT = c.ctex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2b8cc4'); gr.addColorStop(.6, '#0f5c8c'); gr.addColorStop(1, '#0a3e60'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(20,40,50,${.3 + rr() * .3})`; g.beginPath(); g.ellipse(rr() * w, h - rr() * 70, 20 + rr() * 40, 14 + rr() * 30, 0, 0, 7); g.fill(); } }, [3, 1]);
      const tw = new THREE.Mesh(new THREE.CylinderGeometry(27, 27, 12, 64, 1, true), new THREE.MeshBasicMaterial({ map: wallT, side: THREE.BackSide })); tw.position.y = 5.7; S.add(tw); }
    { const surfT = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#5fb6e0'; g.fillRect(0, 0, w, h); const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * .7); gr.addColorStop(0, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.lineCap = 'round'; for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(220,248,255,${.1 + rr() * .18})`; g.lineWidth = 2 + rr() * 3; const x = rr() * w, y = rr() * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y + (rr() - .5) * 20, x + 40 + rr() * 30, y + (rr() - .5) * 10); g.stroke(); } }, [5, 5]);
      r.surf = surfT; const su = new THREE.Mesh(new THREE.CircleGeometry(27, 64), new THREE.MeshBasicMaterial({ map: surfT, side: THREE.DoubleSide, transparent: true, opacity: .6 })); su.rotation.x = Math.PI / 2; su.position.y = 9.2; P.add(su);
      const hf = new THREE.Group(); hf.position.set(0, 9.1, 0); P.add(hf); for (const [w, d, x, z] of [[2.2, .2, 0, 1], [2.2, .2, 0, -1], [.2, 2.2, 1, 0], [.2, 2.2, -1, 0]]) hf.add(at(box(w, .25, d, M(0x37474f, { m: .5 })), x, 0, z)); hf.add(at(box(1.8, .1, 1.8, M(0x546e7a, { m: .4 })), 0, .05, 0)); }
    r.shafts = []; for (let i = 0; i < 9; i++) { const sh = new THREE.Mesh(new THREE.CylinderGeometry(.25, 1.4, 9.5, 12, 1, true), basicM(c, 0xc8f0ff, { op: .05, add: true, side: THREE.DoubleSide })); const [x, z] = polar(i % 3 === 0 ? 3 + rr() * 3 : 14 + rr() * 9, rr() * 6.28); sh.position.set(x, 4.5, z); sh.rotation.z = (rr() - .5) * .3; P.add(sh); r.shafts.push(sh); }
    const rockM = M(0x5a6a6e, { r: .95 }), rock2 = M(0x6d6458, { r: .95 });
    for (const [x, z, s] of [[0, 0, 1.6], [1.7, 1.1, 1.1], [-1.4, -1.5, 1.2], [-1.8, 1.6, .8], [2.2, -1.6, .9]]) S.add(at(boulder(c, s, rockM, Math.round(x * 7 + 11)), x, -.2 + s * .3, z));
    for (let i = 0; i < 26; i++) { const [x, z] = polar(14 + rr() * 11, rr() * 6.28); S.add(at(boulder(c, .5 + rr() * 1.3, i % 2 ? rockM : rock2, i + 40), x, -.1, z)); }
    const corC = [0xff7043, 0xec407a, 0xffca28, 0xab47bc, 0x26c6da, 0xef5350];
    const coral = (x, z, k) => { const cm2 = M(corC[k % 6], { r: .7, e: corC[k % 6], ei: .12 }); { const cg = coralMesh(c, k, cm2); if (cg) { cg.scale.multiplyScalar(.75 + rr() * .7); cg.position.set(x, -.2, z); cg.rotation.y = rr() * 6; S.add(cg); return; } } if (k % 3 === 0) { for (let b = 0; b < 6; b++) S.add(rod(c, [x, -.2, z], [x + (rr() - .5) * .8, .3 + rr() * .7, z + (rr() - .5) * .8], .05, cm2, 5, .03)); }
      else if (k % 3 === 1) { const f = new THREE.Mesh(new THREE.CircleGeometry(.45 + rr() * .3, 14), M(corC[k % 6], { r: .8, side: THREE.DoubleSide })); f.position.set(x, .25, z); f.rotation.y = rr() * 3; S.add(f); }
      else S.add(at(ell(c, .35, .25, .35, cm2, 12), x, -.1, z)); };
    for (let i = 0; i < 30; i++) { const inner = i < 12; const [x, z] = polar(inner ? 3 + rr() * 3.6 : 13.3 + rr() * 3, rr() * 6.28); coral(x, z, i); }
    for (let i = 0; i < 10; i++) { const [x, z] = polar(i < 5 ? 6.4 : 13.6, rr() * 6.28); for (let k = 0; k < 7; k++) S.add(at(sph(.06, M(0xf48fb1, { e: 0xf06292, ei: .3 }), 6), x + (rr() - .5) * .3, -.1 + rr() * .15, z + (rr() - .5) * .3)); }
    r.kelp = []; const kelpM = M(0x4caf50, { r: .8, side: THREE.DoubleSide, e: 0x1b5e20, ei: .2 }); for (let i = 0; i < 22; i++) { const [x, z] = polar(i < 8 ? 4.5 + rr() * 2.3 : 13.4 + rr() * 6, rr() * 6.28); const h = 2.5 + rr() * 4; const kg = new THREE.Group(); kg.position.set(x, -.2, z); P.add(kg); const km = c.MD('kelp'); if (km) { km.scale.set(1.15, h / 4, 1.15); km.rotation.y = rr() * 6; kg.add(km); r.kelp.push({ g: kg, ph: rr() * 6 }); continue; } const kb = box(.16, h, .02, kelpM); kb.position.y = h / 2; kg.add(kb); for (let l = 0; l < 4; l++) kg.add(at(ell(c, .22, .08, .015, kelpM, 6), .12, h * (.3 + l * .17), 0)); r.kelp.push({ g: kg, ph: rr() * 6 }); }
    /* 인어 쇼 조개 무대(안쪽 가운데) */
    { const cg = new THREE.Group(); cg.position.set(.6, .8, .5); P.add(cg); const clm = c.MD('clam'); if (clm) { clm.position.y = .02; cg.add(clm); } else { const sh = M(0xf8bbd0, { r: .5, e: 0x6a2040, ei: .1, side: THREE.DoubleSide }); const lo = new THREE.Mesh(new THREE.SphereGeometry(1.3, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), sh); lo.scale.y = .4; cg.add(lo); const up = new THREE.Mesh(new THREE.SphereGeometry(1.3, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), sh); up.scale.y = .5; up.position.set(0, 0, -.25); up.rotation.x = -1.0; cg.add(up); cg.add(at(sph(.25, M(0xfffde7, { r: .1, m: .3, e: 0xffffff, ei: .2 }), 16), 0, .15, .2)); } cg.rotation.y = -1.3; }
    /* 물고기 떼 · 쥐가오리 · 상어 */
    r.sch = [school(c, 36, { r0: 2.4, r1: 5.8, y0: .8, y1: 5.5, s: .55, cols: [0xffd54f, 0x4fc3f7, 0xfff59d, 0x29b6f6], sp: .22 }), school(c, 90, { r0: 14, r1: 20, y0: 1, y1: 7.5, s: .42, cols: [0xcfd8dc, 0xb0bec5, 0xeceff1], metal: .8, dir: -1, sp: .1 }), school(c, 14, { kind: 1, r0: 13.5, r1: 18, y0: 1, y1: 4, s: .9, cols: [0xff7043, 0xef5350, 0xffa726], sp: .09 }), school(c, 26, { r0: 9, r1: 11, y0: 4.2, y1: 6.4, s: .38, cols: [0x81d4fa, 0xffffff], sp: .16, dir: -1 })];
    r.sch.forEach(s => P.add(s));
    r.rays = []; for (let i = 0; i < 2; i++) { const rm = c.MD('ray'); if (rm) { const g = new THREE.Group(); P.add(g); rm.rotation.y = -Math.PI / 2; rm.scale.setScalar(3.1); g.add(rm); const wh = k => { const o = c.byName(rm, k); return { rotation: { set z(v) { o.rotation.x = v; } } }; }; g.scale.setScalar(1.3); r.rays.push({ g, wings: [wh('wingL'), wh('wingR')], ph: i * Math.PI, R: 10 + i * .6, y: 4.9 + i * .5 }); continue; } const g = new THREE.Group(); P.add(g); const top = M(0x2f3a46, { r: .7 }), bel = M(0xe8eef2, { r: .7 }); g.add(ell(c, .45, .14, .75, top, 14)); const wings = []; for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.x = s * .3; g.add(p); const w2 = ell(c, .9, .05, .55, top, 14); w2.position.x = s * .85; w2.rotation.y = s * .35; p.add(w2); const b2 = ell(c, .8, .03, .45, bel, 12); b2.position.set(s * .8, -.03, 0); b2.rotation.y = s * .35; p.add(b2); wings.push(p); }
      g.add(rod(c, [0, 0, -.6], [0, 0, -2.2], .02, top, 4)); for (const s of [-1, 1]) g.add(at(ell(c, .06, .04, .18, top, 8), s * .25, 0, .78)); g.scale.setScalar(1.3); r.rays.push({ g, wings, ph: i * Math.PI, R: 10 + i * .6, y: 4.9 + i * .5 }); }
    if (c.MD('shark')) { const g = new THREE.Group(); P.add(g); const m = c.MD('shark'); m.scale.setScalar(3.1); g.add(m); r.shark = { g, tl: c.byName(m, 'tail') }; }
    else { const g = new THREE.Group(); P.add(g); const sk = M(0x78909c, { r: .5 }); const body = ell(c, 1.5, .36, .38, sk, 18); g.add(body); g.add(at(ell(c, .9, .2, .32, M(0xeceff1, { r: .5 }), 14), .1, -.14, 0)); const df = cyl(.01, .34, .5, sk, 4); df.position.set(.1, .45, 0); df.rotation.z = -.4; df.scale.z = .15; g.add(df);
      const tl = new THREE.Group(); tl.position.x = -1.4; g.add(tl); const tf = cyl(.01, .4, .8, sk, 4); tf.rotation.z = Math.PI / 2 + .3; tf.scale.z = .12; tf.position.set(-.3, .2, 0); tl.add(tf); const tf2 = tf.clone(); tf2.rotation.z = Math.PI / 2 - .5; tf2.position.set(-.25, -.12, 0); tl.add(tf2);
      for (const s of [-1, 1]) { const pf = ell(c, .4, .03, .16, sk, 8); pf.position.set(.4, -.2, s * .45); pf.rotation.y = s * -.6; g.add(pf); } for (const s of [-1, 1]) g.add(at(sph(.035, M(0x111111), 6), 1.25, .08, s * .17)); r.shark = { g, tl }; }
    /* 인어: 처음 들어올 때 머리 위로 휙 / 캠프 자리 안쪽 유리 앞 */
    r.swim = mermaid(c); r.swim.g.visible = false; P.add(r.swim.g); r.bub = bubbles(c, 14, bubbleTex(c)); r.bub.visible = false; P.add(r.bub);
    r.mer = mermaid(c, { slate: drawSlate }); r.mer.g.scale.setScalar(1.15); { const [x, z] = polar(6.85, 0); r.mer.g.position.set(x, .95, z); r.mer.g.rotation.y = faceOut(0); P.add(r.mer.g); r.mer.g.visible = false; const hb = hitBox(c, 1.0, 2.2, .6, .5); r.mer.g.add(hb); obj('mermaid', r.mer.g, polar(8.1, 0), '수중 칠판을 든 인어', 2.4); }
    /* 캠프 자리 */
    const bagCols = [0xef5350, 0x42a5f5, 0x66bb6a, 0xffca28, 0xab47bc, 0x26a69a, 0xff7043, 0x8d6e63];
    [[11.3, -.3], [11.3, -.16], [11.3, .02], [11.3, .16], [11.3, .3], [8.7, -.32], [8.7, -.18], [8.7, .2]].forEach(([R, p], i) => { const g = new THREE.Group(); const [x, z] = polar(R, p); g.position.set(x, 0, z); g.rotation.y = -p; S.add(g); { const cb = campBag(c, bagCols[i]); if (cb) { cb.rotation.y = R > 10 ? -Math.PI / 2 : Math.PI / 2; g.add(cb); return; } } const bag = new THREE.Mesh(new THREE.CapsuleGeometry(.3, 1.2, 4, 10), M(bagCols[i], { r: .85 })); bag.rotation.z = Math.PI / 2; bag.scale.set(.42, .85, .9); bag.position.y = .12; g.add(bag); g.add(at(box(.34, .09, .46, M(0xfafafa, { r: .9 })), (R > 10 ? 1 : -1) * .7, .1, 0)); });
    { const [x, z] = polar(11.95, .02); const bp = new THREE.Group(); bp.position.set(x, 0, z); bp.rotation.y = faceIn(.02); S.add(bp); bp.add(at(box(.42, .5, .24, M(0xff7043, { r: .8 })), 0, .25, 0)); bp.add(at(box(.3, .2, .06, M(0xffab91)), 0, .2, .14)); }
    hotspot(c, 'sleepbag', ...polar(11.3, .02), 1.6, .4, .8, polar(10.3, .02), '내 침낭', 1.6);
    { const [x, z] = polar(9.6, -.12); const lt = new THREE.Group(); lt.position.set(x, 0, z); P.add(lt); lt.add(at(cyl(.1, .12, .06, M(0x263238), 12), 0, .03, 0)); lt.add(at(cyl(.09, .09, .22, basicM(c, 0xffcc80), 12), 0, .17, 0)); lt.add(at(cyl(.1, .1, .05, M(0x263238), 12), 0, .31, 0)); lt.add(at(new THREE.Mesh(new THREE.TorusGeometry(.07, .01, 4, 12, Math.PI), M(0x90a4ae, { m: .6 })), 0, .34, 0)); const gl = sprite(c, glowTex(c, '255,200,120'), .9, .6); gl.position.y = .17; lt.add(gl); col(x, z, .15); obj('lantern', lt, [x, z], '캠프 랜턴', 1.5); }
    { const [x, z] = polar(11.35, .46); const tn = new THREE.Group(); tn.position.set(x, 0, z); tn.rotation.y = faceIn(.46); S.add(tn); const tm = M(0x29b6f6, { r: .85, side: THREE.DoubleSide }); const d = new THREE.Mesh(new THREE.SphereGeometry(.9, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), tm); d.scale.y = .9; tn.add(d); tn.add(at(new THREE.Mesh(new THREE.CircleGeometry(.4, 14, 0, Math.PI), M(0x0d47a1, { side: THREE.DoubleSide })), 0, 0, .86)); col(x, z, .9); }
    { const [x, z] = polar(11.3, -.48); const tn = new THREE.Group(); tn.position.set(x, 0, z); tn.rotation.y = faceIn(-.48); P.add(tn); const tm = M(0xffa726, { r: .85, side: THREE.DoubleSide }); const d = new THREE.Mesh(new THREE.SphereGeometry(.9, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), tm); d.scale.y = .28; d.rotation.z = .12; tn.add(d);
      r.poles = []; for (const [a1, a2] of [[[-.8, .05, -.3], [.6, .55, .4]], [[-.6, .05, .5], [.9, .45, -.3]]]) { const pl = rod(c, a1, a2, .022, M(0x90a4ae, { m: .7, r: .3 }), 6); tn.add(pl); r.poles.push(pl); } col(x, z, .7); obj('tent', tn, polar(10.2, -.48), '쓰러진 텐트', 1.7); }
    { const [x, z] = polar(11.75, .74); const eg = new THREE.Group(); eg.position.set(x, 0, z); eg.rotation.y = faceIn(.74); P.add(eg); const wd = M(0x8d6e63, { r: .7 }); for (const s of [-1, 1]) eg.add(rod(c, [s * .55, 0, .2], [s * .45, 1.95, 0], .03, wd, 6)); eg.add(rod(c, [0, 0, -.5], [0, 1.9, -.05], .03, wd, 6));
      const bd = screen(c, 1.2, .9, 480, 360, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); g.fillStyle = '#00897b'; g.fillRect(0, 0, w, 70); TXT(g, '🏕️ 새벽 미션 ③', w / 2, 36, 36, '#fff'); TXT(g, '바다 친구들의 관용 표현', w / 2, 110, 32, '#004d40'); TXT(g, '🐙  🐋  🐡  🐢  🦈', w / 2, 180, 46); TXT(g, '친구들 이야기에 맞는', w / 2, 250, 26, '#5d4037'); TXT(g, '관용 표현을 찾으면 보물 상자가 열려요!', w / 2, 290, 24, '#5d4037'); g.fillStyle = '#ffca28'; g.fillRect(0, h - 26, w, 26); });
      bd.position.set(0, 1.35, .08); bd.rotation.x = -.08; eg.add(bd); eg.add(at(box(1.26, .96, .04, wd), 0, 1.35, .05)); col(x, z, .4); obj('campboard', eg, polar(10.1, .74), '새벽 미션 ③ 게시판', 1.9); }
    { const [x, z] = polar(11.5, .95); const ch = new THREE.Group(); ch.position.set(x, 0, z); ch.rotation.y = faceIn(.95); P.add(ch); const wood = M(0xffffff, { r: .7, map: plankTex(c, [1, 1], [160, 100, 50], { n: 4 }) }); ch.add(at(box(.8, .45, .5, wood), 0, .225, 0)); for (const s of [-1, 1]) ch.add(at(box(.05, .47, .52, M(0xffc107, { m: .6, r: .3 })), s * .3, .225, 0));
      r.chLid = new THREE.Group(); r.chLid.position.set(0, .45, -.25); ch.add(r.chLid); const lid = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, .8, 14, 1, false, 0, Math.PI), wood); lid.rotation.z = Math.PI / 2; lid.position.z = .25; r.chLid.add(lid); r.lock = at(box(.12, .14, .05, M(0xffd54f, { m: .8, r: .2 })), 0, .36, .27); ch.add(r.lock); col(x, z, .45); }
    { const [x, z] = polar(12.0, Math.PI); const fb = new THREE.Group(); fb.position.set(x, 0, z); fb.rotation.y = faceIn(Math.PI); P.add(fb); fb.add(at(box(.08, 1.0, .08, M(0x546e7a)), -.6, .5, 0)); fb.add(at(box(.08, 1.0, .08, M(0x546e7a)), .6, .5, 0));
      const sc = screen(c, 1.4, .8, 448, 256, (g, w, h) => { g.fillStyle = '#e1f5fe'; g.fillRect(0, 0, w, h); TXT(g, '🐟 수중 터널의 친구들', w / 2, 30, 30, '#01579b'); ['🦈 흑기흉상어 · 하루 30 km 헤엄', '🐠 정어리 떼 · 수천 마리가 한 몸처럼', '🦑 쥐가오리 · 날개 길이 3 m', '🪸 산호 · 동물이에요!'].forEach((s, i) => TXT(g, s, w / 2, 80 + i * 44, 24, '#263238')); });
      sc.position.set(0, 1.25, .05); fb.add(sc); col(x, z, .35); obj('fishboard', fb, polar(10.6, Math.PI), '물고기 안내판', 1.8); }
    r.uvTxt = screen(c, 2.1, 1.05, 512, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.shadowColor = '#d500f9'; g.shadowBlur = 14; UV_LINES.forEach((s, i) => TXT(g, s, w / 2, 26 + i * 41, i ? 27 : 31, i === 3 ? '#fff59d' : '#ea80fc')); }, { transparent: true, opacity: .03, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    { const [x, z] = polar(12.3, UVP); r.uvTxt.position.set(x, 1.75, z); r.uvTxt.rotation.order = 'YXZ'; r.uvTxt.rotation.set(.42, faceIn(UVP), 0); P.add(r.uvTxt); hotspot(c, 'uvglass', ...polar(12.2, UVP), 2.0, 1.4, .4, polar(10.6, UVP), '바깥 유리', 2.4, 1.7); }
    col(0, 0, 7.3);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    mermaid(a, sel) { if (sel) { a.toast('두꺼운 유리 너머라 건넬 수 없어요. 물결 쌤이 고개를 저어요.', 1800); return; } a.setFlag('slate'); a.done('mermaid'); a.look('🧜‍♀️ 수중 칠판을 든 인어', SLATE_HTML, 'slate'); },
    tent(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('pole')) { a.toast('무너진 텐트예요. 폴대는 하나 챙겼어요.', 1400); return; } a.setFlag('pole'); a.done('tent'); const r = a.refsOf(1); if (r) r.poles[0].visible = false; a.give('pole', '지진에 무너진 텐트에서 폴대를 뽑아 쭉 폈어요. 1.8 m!'); },
    campboard(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('board')) { a.toast('미션 ③ 완료! 보물 상자는 비었어요.', 1400); return; }
      a.lock({ type: 'match', title: '🏕️ 새벽 미션 ③ 바다 친구들의 관용 표현', intro: '<p>게시판: <b>“바다 친구들 이야기에 꼭 맞는 관용 표현을 고르세요. 모두 맞히면 옆의 보물 상자 자물쇠가 열려요!”</b></p><p class="small">관용 표현: 두 낱말 이상이 합쳐져 원래 뜻과 다른 새로운 뜻으로 굳어진 말.</p>', left: IDIOMS.left, right: IDIOMS.right, answer: IDIOMS.answer,
        ok: '딸깍! 보물 상자 자물쇠가 열렸어요.', onSolve: () => { a.setFlag('board'); a.done('campboard'); const r = a.refsOf(1); if (r) { r.chT = 0; r.lock.visible = false; } setTimeout(() => a.give('net', '해변 체험용 꼬마 뜰채예요. 손잡이가 60 cm로 짧아요.'), 1300); } }); },
    uvglass(a, sel) { if (sel === 'uv') { a.setFlag('uvmsg'); a.done('uvglass'); a.look('💜 유리에 나타난 보라색 글씨', UV_HTML, 'uv'); return; } if (sel) { a.wrongItem(); return; } a.toast(a.has('uv') ? '유리에 희미한 얼룩… 🔦 자외선 손전등을 골라 들고 비춰 볼까요?' : '유리에 희미한 얼룩이 있어요. 보통 빛으로는 무슨 글씨인지 안 보여요.', 2200); },
    windows(a, sel) { if (sel) { a.wrongItem(); return; } a.done('windows'); a.look('🔭 바다 친구 관람창', WIN_HTML(), 'win'); },
    staffdoor(a, sel) { if (a.flag('sdoor')) { a.done('staffdoor'); a.toast('바다 동물 구조센터로!', 900); a.goRoom(2); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🔢 구조센터 직원 문', intro: '<p>문 옆 숫자판: <b>“직원 전용 — 네 자리 암호를 누르세요.”</b></p><p class="small">쿵… 문 너머에서 묵직한 소리가 또 들려요.</p>', answer: ['5920'], max: 6, placeholder: '암호',
        wrong: v => { const s = String(v).replace(/\D/g, ''); if (s.length > 4) return '같은 대각선을 두 번씩 센 건 아닐까요? 선분 ㄱㄷ과 ㄷㄱ은 같은 선분이에요.'; if (s === '2095' || s === '9520' || s === '2059' || s === '5209') return '숫자는 맞는 것 같은데… 창 순서는 불가사리 → 해마 → 문어!'; if (s.startsWith('59')) return '불가사리·해마 창은 맞아요! 문어 창의 대각선을 다시 세어 봐요.'; return '삐빅! 대각선은 서로 이웃하지 않는 두 꼭짓점을 이은 선분이에요. 변은 세지 않아요.'; },
        ok: '딩동! 직원 문이 열렸어요.', onSolve: () => { a.setFlag('sdoor'); a.done('staffdoor'); setTimeout(() => a.toast('철컥! 문을 눌러 바다 동물 구조센터로!', 2200), 1200); } }); },
    r0door(a) { a.toast('화석·심해관으로!', 900); a.goRoom(0); },
    sleepbag(a) { a.toast('내 침낭. 아직 따뜻해요. 가방 속엔 칫솔과 수건뿐…', 1700); },
    lantern(a) { a.toast('캠프 랜턴이 따뜻하게 켜져 있어요.', 1400); },
    fishboard(a) { a.toast('터널의 친구들 안내판. 상어는 하루 30 km나 헤엄친대요!', 1700); },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); if (!r || !r.P) return; const sc = r.P.parent; if (sc && sc.isScene && sc.fog !== r.fog) sc.fog = r.fog; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 1);
    r.caus.offset.set(Math.sin(tt * .13) * .3, tt * .02); r.surf.offset.set(tt * .01, Math.sin(tt * .1) * .2);
    r.sch.forEach(s => schoolStep(a.THREE, s, tt)); r.kelp.forEach(k => { k.g.rotation.z = Math.sin(tt * .7 + k.ph) * .08; k.g.rotation.x = Math.cos(tt * .5 + k.ph) * .06; });
    r.shafts.forEach((s, i) => s.material.opacity = .035 + Math.sin(tt * .4 + i) * .02);
    r.rays.forEach(o => { const an = o.ph + tt * .07; o.g.position.set(Math.cos(an) * o.R, o.y + Math.sin(tt * .5 + o.ph) * .3, Math.sin(an) * o.R); o.g.rotation.set(0, -an, 0); o.wings.forEach((w, j) => w.rotation.z = (j ? -1 : 1) * Math.sin(tt * 1.6 + o.ph) * .35); });
    { const an = -tt * .055; const sh = r.shark; sh.g.position.set(Math.cos(an) * 17, 2.3 + Math.sin(tt * .3) * .4, Math.sin(an) * 17); sh.g.rotation.y = Math.atan2(-(-Math.cos(an)), Math.sin(an)); sh.tl.rotation.y = Math.sin(tt * 3) * .3; }
    const swimDone = a.flag('mswim'); r.mer.g.visible = swimDone && !a.flag('hatch'); if (r.mer.g.visible) { r.mer.g.position.y = .95 + Math.sin(tt * 1.3) * .06; tailWave(r.mer, tt, .12, 2.2); r.mer.head.rotation.y = Math.sin(tt * .7) * .2; }
    if (live && !swimDone && r.swT === undefined) r.swT = -4.4;
    if (r.swT !== undefined && r.swT < .3 && r.swT + dt >= .3 && live) a.toast('앗! 머리 위로 커다란 무언가가 휙…!', 2400);
    if (r.swT !== undefined && r.swT < 7) { r.swT += dt; const k = sm(r.swT, .6, 5.6); const A = polar(16.5, -1.0), B = polar(10, -1.08), C2 = polar(4.6, -1.0); const q = 1 - k; const x = q * q * A[0] + 2 * q * k * B[0] + k * k * C2[0], z = q * q * A[1] + 2 * q * k * B[1] + k * k * C2[1], y = q * q * 2.6 + 2 * q * k * 5.2 + k * k * 2.6;
      const vx = 2 * q * (B[0] - A[0]) + 2 * k * (C2[0] - B[0]), vz = 2 * q * (B[1] - A[1]) + 2 * k * (C2[1] - B[1]), vy = 2 * q * (5.2 - 2.6) + 2 * k * (2.6 - 5.2); const sw = r.swim.g; sw.visible = r.swT > .5 && r.swT < 6.2; sw.position.set(x, y, z); r.tmpV = r.tmpV || new a.THREE.Vector3(); r.tmpV.set(vx, vy, vz).normalize(); sw.quaternion.setFromUnitVectors(new a.THREE.Vector3(0, -1, 0), r.tmpV.clone().negate()); tailWave(r.swim, tt, .35, 7);
      r.bub.visible = sw.visible; r.bub.userData.L.forEach((b, i) => { const age = (tt * b.v + b.ph) % 1.6; b.s.position.set(x - r.tmpV.x * (.6 + age), y + age * 1.2, z - r.tmpV.z * (.6 + age)); b.s.material.opacity = .8 * (1 - age / 1.6); });
      if (r.swT > 6.2 && !a.flag('mswim')) { a.setFlag('mswim'); r.bub.visible = false; if (live) a.toast('…인어?! 안쪽 수조로 사라졌어요. 캠프 자리 안쪽 유리 쪽에서 뭔가 하얀 게 보여요!', 3400); } }
    if (a.flag('mswim') && r.swT === undefined) r.swim.g.visible = false;
    { const sel = a.sel === 'uv'; let tgt = .03; if (sel) { const [ux, uz] = polar(12.3, UVP); const dx = ux - S.x, dz = uz - S.z, d = Math.hypot(dx, dz); const fx = -Math.sin(S.yaw), fz = -Math.cos(S.yaw); if (d < 5.5 && (dx * fx + dz * fz) / d > .45) tgt = 1; } const m = r.uvTxt.material; m.opacity += (tgt - m.opacity) * Math.min(1, dt * 4); }
    if (r.chT !== undefined && r.chT < 1) { r.chT += dt; r.chLid.rotation.x = -sm(r.chT, 0, 1) * 1.8; } else if (a.flag('board') && r.chT === undefined) { r.chLid.rotation.x = -1.8; r.lock.visible = false; }
    r.poles[0].visible = !a.flag('pole'); r.kpLed.material.emissive.setHex(a.flag('sdoor') ? 0x00e676 : 0xff1744); r.kpLed.material.color.setHex(a.flag('sdoor') ? 0x00e676 : 0xff1744);
    if (live && !a.flag('thud')) { r.thT = (r.thT ?? 14) + dt; if (r.thT > 30 && !modalOn()) { r.thT = 0; S.flags.thI = (S.flags.thI | 0) + 1; a.toast(THUD[(S.flags.thI - 1) % THUD.length], 3000); } } },
};
/* ===================== 방 3: 바다 동물 구조센터 → 구조 보트 ===================== */
const TPX = -4.5, TPZ = -2.4, TPR = 2.5, BOATP = [9.0, 1.5];
const CHART_HTML = '<div style="background:#fff;border:2px solid #4db6ac;border-radius:8px;padding:10px;font-size:15px;line-height:1.65"><b style="font-size:17px">🐢 진료 기록 — 느릿 할매</b><br>종: <b>붉은바다거북</b> (암컷, 나이 70살쯤)<br>등딱지 길이 98 cm · 몸무게 112 kg<br>구조: 3년 전 폐그물에 감겨 바닷가에 떠밀려 옴. 배 속 비닐 조각 치료 완료 ✔<br>방류: <b>오늘 해 뜰 때(6시)</b> — 구조 1호 보트로 먼바다까지<br><span style="color:#d84315">📝 메모: 방류 날 아침이면 신이 나서 앞지느러미로 풀 벽을 <b>쿵! 쿵!</b> 두드림 😊 (터널까지 울려요)</span></div>';
const SSAM_HTML = '<p>물결 쌤이 계단을 뛰어 내려왔어요. 젖은 머리, 손에는 반짝이는 <b>인어 꼬리 옷</b>!</p><p>“고마워! 인어 쇼 연습 겸 꼬리 옷을 입고 아침 먹이를 주는데 쿠르릉! 해치가 철컥 잠겨 버렸지 뭐야. 터널에서 날 보고 놀랐지? <b>인어는 바로 나</b>였어 🧜‍♀️”</p><p>“쿵쿵 소리? 그건 우리 <b>느릿 할매</b>야. 방류 날 아침이면 신나서 풀 벽을 쿵쿵 두드리거든.”</p><p>“해 뜰 때 할매를 바다로 보내 주자! 대신 세 가지가 필요해.<br>① 지진 때 <b>보트 열쇠</b>가 할매 풀 바닥에 빠졌어.<br>② 너는 <b>구명조끼</b>를 꼭 입어야 해. 보관함 암호는 <b>정다각형</b> 단추!<br>③ <b>수문</b>은 바닷물이 충분히 차올라야 열려. 물때 기록판을 보고 수문 조작판에 시각을 넣어 줘.”</p>';
const TIDE = [['4:40', 40], ['4:50', 52], ['5:00', 64], ['5:10', 76]];
function tideSVG() { let s = T(170, 24, '🌊 수로 바닷물 높이 기록 (물때)', 17, '#01579b'); TIDE.forEach(([t, v], i) => { const x = 40 + i * 70; s += `<rect x="${x - 30}" y="40" width="60" height="30" fill="#e1f5fe" stroke="#0277bd"/><rect x="${x - 30}" y="70" width="60" height="30" fill="#fff" stroke="#0277bd"/>` + T(x, 61, t, 15, '#01579b') + T(x, 91, v + ' cm', 15, '#333'); });
  s += `<rect x="290" y="40" width="40" height="60" fill="#eceff1" stroke="#90a4ae"/>` + T(310, 76, '⚡', 20); s += T(170, 128, '⚡ 5시 10분 지진으로 정전 — 기록이 멈췄어요', 13, '#c62828');
  s += `<rect x="20" y="142" width="300" height="34" rx="6" fill="#fff3e0" stroke="#ef6c00"/>` + T(170, 164, '⚓ 보트가 수문 턱을 넘으려면 112 cm 이상!', 15, '#e65100'); return SV('0 0 340 186', 330, s); }
const TIDE_HTML = () => tideSVG() + '<p>화이트보드 아래 메모: <b>“바닷물은 밀물 때 10분마다 똑같은 만큼씩 차올라요.”</b></p>';
const REG = [['tri', '㉠'], ['rh', '㉡'], ['sq', '㉢'], ['hexeq', '㉣'], ['pent', '㉤'], ['rect', '㉥'], ['hex', '㉦']];
function regSVG(k) { let V; const reg = (n, R, rot) => polyPts(n, 50, 52, R, rot);
  if (k === 'tri') V = reg(3, 44, -Math.PI / 2); if (k === 'sq') V = reg(4, 42, Math.PI / 4); if (k === 'pent') V = reg(5, 42, -Math.PI / 2); if (k === 'hex') V = reg(6, 42, 0);
  if (k === 'rh') V = [[50, 8], [78, 52], [50, 96], [22, 52]]; if (k === 'rect') V = [[8, 28], [92, 28], [92, 76], [8, 76]];
  if (k === 'hexeq') { const D = [0, 30, 150, 180, 210, 330].map(d => d * Math.PI / 180); V = []; let x = 0, y = 0; for (const d of D) { V.push([x, y]); x += Math.cos(d) * 30; y += Math.sin(d) * 30; } const mx = V.reduce((a, p) => a + p[0], 0) / 6, my = V.reduce((a, p) => a + p[1], 0) / 6; V = V.map(([x2, y2]) => [x2 - mx + 50, y2 - my + 52]); }
  let s = `<polygon points="${V.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="#ffe0b2" stroke="#e65100" stroke-width="3"/>`;
  const eq = { tri: 1, sq: 1, pent: 1, hex: 1, rh: 1, hexeq: 1, rect: 0 }[k];
  V.forEach((A, i) => { const B = V[(i + 1) % V.length]; const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2; const n = eq ? 1 : (i % 2 ? 2 : 1); for (let t = 0; t < n; t++) { const o = (t - (n - 1) / 2) * 4.5, cx = mx + dx / L * o, cy = my + dy / L * o; s += `<line x1="${(cx - nx * 5).toFixed(1)}" y1="${(cy - ny * 5).toFixed(1)}" x2="${(cx + nx * 5).toFixed(1)}" y2="${(cy + ny * 5).toFixed(1)}" stroke="#1565c0" stroke-width="2.4"/>`; } });
  return `<svg viewBox="0 0 100 104" width="80">${s}</svg>`; }
function drawSlate2(g, w, h) { g.fillStyle = '#fbfcfd'; g.fillRect(0, 0, w, h); g.strokeStyle = '#90a4ae'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); TXT(g, '여기야! 👋', w / 2, 34, 30, '#1a237e'); TXT(g, '왼쪽 해치 제어판', w / 2, 84, 24, '#1a237e'); TXT(g, '비밀번호 =', w / 2, 122, 22, '#c62828'); TXT(g, '살아 있는 화석!', w / 2, 156, 26, '#c62828'); }
function drawGate(g, w, h, ok) { g.fillStyle = '#0d1b2a'; g.fillRect(0, 0, w, h); TXT(g, '🚪 수문 조작판', w / 2, 30, 26, '#80deea'); TXT(g, '열림 예약 시각', w / 2, 80, 22, '#b0bec5'); TXT(g, ok ? '5 : 40  ✔' : '-- : --', w / 2, 130, 44, ok ? '#69f0ae' : '#ffab40'); TXT(g, ok ? '수문 열림 준비 완료' : '수위 112 cm 이상일 때', w / 2, 180, 20, '#cfd8dc'); }
const room2 = {
  id: 'rescue', name: '바다 동물 구조센터',
  bounds: { type: 'rect', hw: 11, hd: 8 },
  start: { x: -9.4, z: 4.2, yaw: -Math.PI / 2 },
  bg: 0x0c1822, exposure: 1.1, models: ['mermaid', 'turtle', 'shark', 'ray', 'angler', 'porpoise', 'fishA', 'fishB', 'nautilus', 'whaleBones', 'kelp', 'coralA', 'coralB', 'coralC', 'clam', 'bagkit'], decoys: ['tunneldoor', 'porpoise', 'xray', 'fridge', 'tankwin', 'ssam'],
  sparkY: { pool: 1.4, chart: 2.2, hatch: 2.1, ssam: 2.1, vestbox: 2.5, tide: 2.6, gatepanel: 1.8, boat: 1.6 },
  intro: '바다 동물 구조센터! 쿵! 쿵! 묵직한 소리가 바로 여기서 울려요. 동그란 풀 속에서 커다란 그림자가 빙글빙글…',
  hints: [
    '동그란 <b>거북 풀</b> 바닥에 반짝이는 게 있어요. 서쪽 <b>대수조 관찰창</b> 옆 <b>해치 제어판</b>에서 물결 쌤을 구하고, 남쪽 <b>구명조끼 보관함</b>, 북쪽 <b>물때 기록판</b>과 <b>수문 조작판</b>, 수로의 <b>구조 보트</b>를 살펴요.',
    '해치 비밀번호는 화석·심해관 둥근 수조의 ‘살아 있는 화석’ 이름. 거북 풀은 깊어서 손이 안 닿아요 → 터널에서 만든 긴 뜰채! 정다각형은 <b>변의 길이도, 각의 크기도</b> 모두 같아요. 바닷물은 10분마다 같은 만큼(12 cm) 차올라요.',
    '해치: <b>앵무조개</b>. 보관함: <b>㉠ 정삼각형 · ㉢ 정사각형 · ㉤ 정오각형 · ㉦ 정육각형</b> (㉡ 마름모·㉣ 변만 같은 육각형은 각이 달라요). 수문: 76 → 88 → 100 → 112 → <b>5시 40분</b>. 긴 뜰채를 골라 거북 풀 → 🔑, 열쇠를 골라 <b>보트</b>에!',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, obj, col } = c; const P = c.scene; const r = { P, camR: c.camera }; const S = new THREE.Group(); SEED = 3541;
    P.add(new THREE.HemisphereLight(0xeaf6ff, 0x40505c, .95)); P.add(new THREE.AmbientLight(0x8090a0, .45));
    for (const [x, z] of [[-6, -1], [1, 2], [6, -3]]) { const L = new THREE.PointLight(0xf4fbff, 9, 15, 1.2); L.position.set(x, 5.6, z); P.add(L); S.add(at(cyl(.35, .5, .3, M(0x37474f, { m: .5 }), 14), x, 6.0, z)); S.add(at(cyl(.3, .3, .02, basicM(c, 0xfffde7), 14), x, 5.84, z)); S.add(rod(c, [x, 6.15, z], [x, 7, z], .01, M(0x546e7a), 4)); }
    r.sunL = new THREE.DirectionalLight(0xffc89a, 0); r.sunL.position.set(30, 12, -40); P.add(r.sunL); r.skyL = new THREE.HemisphereLight(0xffd8c0, 0x204060, 0); P.add(r.skyL);
    /* 바닥·벽·천장 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(18, 16), M(0xffffff, { r: .55, map: noiseTex(c, [6, 5], [176, 190, 196], 8, 1500, 2) })); fl.rotation.x = -Math.PI / 2; fl.position.x = -2; S.add(fl);
    for (const z of [-5, 0, 5]) S.add(at(box(2.4, .012, .3, M(0x78909c, { m: .5, r: .4 })), -1, .006, z));
    const tileM = M(0xffffff, { r: .4, map: tileTex(c, [8, 1], [178, 226, 230], 'rgba(60,110,120,.35)', 8) }), upM = M(0xeef3f5, { r: .85 }), H = 7;
    const wp = (w, h, x, y, z, ry, m) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.set(x, y, z); me.rotation.y = ry; S.add(me); };
    wp(18, 1.6, -2, .8, -8, 0, tileM); wp(18, H - 1.6, -2, 1.6 + (H - 1.6) / 2, -8, 0, upM); wp(4, H - 4.6, 9, 4.6 + (H - 4.6) / 2, -8, 0, upM);
    wp(22, 1.6, 0, .8, 8, Math.PI, tileM); wp(22, H - 1.6, 0, 1.6 + (H - 1.6) / 2, 8, Math.PI, upM);
    wp(16, H, 11, H / 2, 0, -Math.PI / 2, upM);
    wp(5.4, 1.6, -11, .8, -5.3, Math.PI / 2, tileM); wp(5.4, H - 1.6, -11, 1.6 + (H - 1.6) / 2, -5.3, Math.PI / 2, upM); wp(2.4, 1.0, -11, .5, -1.4, Math.PI / 2, tileM); wp(2.4, H - 2.9, -11, 2.9 + (H - 2.9) / 2, -1.4, Math.PI / 2, upM); wp(8.2, 1.6, -11, .8, 3.9, Math.PI / 2, tileM); wp(8.2, H - 1.6, -11, 1.6 + (H - 1.6) / 2, 3.9, Math.PI / 2, upM);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(22, 16), M(0xcfd8dc, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    for (let i = 0; i < 6; i++) { const x = -9 + i * 3.6; S.add(at(box(.18, .4, 16, M(0x90a4ae, { m: .5, r: .4 })), x, 6.75, 0)); if (i % 2 === 0) S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3), basicM(c, 0x1a2c4a)), x + 1.8, 6.99, -2).rotateX(Math.PI / 2)); }
    /* 동쪽 수로 · 수문 */
    const wat = new THREE.Mesh(new THREE.PlaneGeometry(4, 16.1), M(0x2a7fa8, { r: .15, m: .1, t: true, op: .85 })); wat.rotation.x = -Math.PI / 2; wat.position.set(9, -.35, 0); r.wat = wat; P.add(wat);
    S.add(at(box(4, .1, 16, M(0x0d3a52)), 9, -1.8, 0)); S.add(at(box(.2, 1.8, 16, M(0x8a9aa6, { r: .8 })), 6.95, -.9, 0)); S.add(at(box(.24, .06, 16, M(0xfdd835, { r: .5 })), 6.95, .03, 0));
    S.add(at(box(.1, 1.8, 16, M(0x6d7d88)), 10.98, -.9, 0)); const rl = M(0xfdd835, { m: .3, r: .4 }); for (const [z0, z1] of [[-7.8, -.7], [3.7, 7.8]]) { const g = railing(c, z1 - z0, 1.0, rl, Math.round((z1 - z0) / .9)); g.rotation.y = Math.PI / 2; g.position.set(6.75, 0, (z0 + z1) / 2); S.add(g); }
    for (const z of [-.7, 3.7]) S.add(at(cyl(.12, .14, .5, M(0x37474f, { m: .5 }), 10), 6.8, .25, z));
    for (let z = -7.5; z <= 7.5; z += 1) col(9.0, z, 2.0);
    r.shut = new THREE.Group(); r.shut.position.set(9, 4.7, -8.05); P.add(r.shut); { const stT = c.ctex(64, 256, (g, w, h) => { g.fillStyle = '#90a4ae'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.fillStyle = '#607d8b'; g.fillRect(0, y, w, 4); g.fillStyle = '#b0bec5'; g.fillRect(0, y + 5, w, 2); } }, [1, 4]); const sh = box(4.05, 6.5, .12, M(0xffffff, { r: .6, m: .4, map: stT })); sh.position.y = -3.25; r.shut.add(sh); r.shutM = sh; }
    S.add(at(box(4.4, .8, .9, M(0x455a64, { m: .4 })), 9, 5.0, -8.4)); { const lb = label(c, 2.6, .36, '수문 → 바다', '#01579b', '#ffffff', 30); lb.position.set(9, 5.0, -7.94); S.add(lb); }
    /* 거북 재활 풀 */
    { const pg = new THREE.Group(); pg.position.set(TPX, 0, TPZ); P.add(pg); const pt = tileTex(c, [10, 1], [120, 200, 220], 'rgba(30,90,110,.4)', 6); pg.add(at(new THREE.Mesh(new THREE.CylinderGeometry(TPR, TPR, .95, 64, 1, true), M(0xffffff, { r: .4, map: pt, side: THREE.DoubleSide })), 0, .475, 0));
      const rim = new THREE.Mesh(new THREE.TorusGeometry(TPR, .1, 8, 64), M(0xeceff1, { r: .4 })); rim.rotation.x = Math.PI / 2; rim.position.y = .95; pg.add(rim); const bot = new THREE.Mesh(new THREE.CircleGeometry(TPR, 48), M(0x7fd3e8, { r: .6 })); bot.rotation.x = -Math.PI / 2; bot.position.y = .03; pg.add(bot);
      r.ripT = c.ctex(128, 128, (g, w, h) => { g.fillStyle = '#3fa7d6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(230,250,255,.35)'; g.lineWidth = 2; g.beginPath(); g.arc(rr() * w, rr() * h, 4 + rr() * 12, rr() * 6, rr() * 6 + 1.6); g.stroke(); } }, [3, 3]);
      const wt = new THREE.Mesh(new THREE.CircleGeometry(TPR - .02, 48), M(0xffffff, { r: .1, m: .1, t: true, op: .5, map: r.ripT })); wt.rotation.x = -Math.PI / 2; wt.position.y = .8; pg.add(wt);
      r.key = new THREE.Group(); r.key.position.set(.4, .07, .5); pg.add(r.key); const gold = M(0xffd54f, { m: .9, r: .2, e: 0x6a5000, ei: .3 }); const kr = new THREE.Mesh(new THREE.TorusGeometry(.06, .015, 6, 14), gold); kr.rotation.x = Math.PI / 2; r.key.add(kr); r.key.add(at(box(.2, .015, .03, gold), .14, 0, 0)); r.key.add(at(box(.03, .015, .05, gold), .22, 0, .03)); r.key.add(at(box(.12, .02, .08, M(0xff7043)), -.12, 0, 0)); r.glint = sprite(c, glowTex(c, '255,240,180'), .5, .8); r.glint.position.y = .12; r.key.add(r.glint);
      r.tur = seaTurtle(c, 1); r.tur.g.position.y = .35; pg.add(r.tur.g); r.ring = new THREE.Mesh(new THREE.TorusGeometry(.3, .03, 4, 32), basicM(c, 0xe0f7fa, { op: 0, add: true })); r.ring.rotation.x = Math.PI / 2; r.ring.position.y = .82; pg.add(r.ring);
      const np = label(c, 1.5, .3, '느릿 할매 · 붉은바다거북', '#00695c', '#ffffff', 24); np.position.set(0, .55, TPR + .01); pg.add(np);
      col(TPX, TPZ, TPR + .1); hotspot(c, 'pool', TPX, TPZ, 5.0, 1.0, 5.0, [TPX, TPZ], '거북 재활 풀', 3.9); }
    /* 북쪽 벽: 진료 기록 · 엑스레이 · 물때 기록판 · 수문 조작판 */
    { const ch = lines(c, 1.2, 1.5, ['🐢 진료 기록', '느릿 할매', '붉은바다거북', '등딱지 98 cm', '방류: 오늘 6시'], '#ffffff', '#004d40', 30, { border: '#4db6ac' }); ch.position.set(-3.2, 1.75, -7.95); P.add(ch); obj('chart', ch, [-3.2, -6.4], '진료 기록', 1.8); }
    { const xr = screen(c, 1.4, 1.0, 280, 200, (g, w, h) => { g.fillStyle = '#e3f2fd'; g.fillRect(0, 0, w, h); g.fillStyle = '#0a0f14'; g.fillRect(10, 10, w - 20, h - 20); g.strokeStyle = 'rgba(220,235,255,.85)'; g.lineWidth = 3; g.beginPath(); g.ellipse(w / 2, h / 2, 90, 64, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(w / 2 + 104, h / 2, 18, 14, 0, 0, 7); g.stroke(); for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(w / 2 - 80 + i * 40, h / 2 - 55); g.lineTo(w / 2 - 80 + i * 40, h / 2 + 55); g.stroke(); } g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(w / 2 - 20, h / 2 - 8, 30, 14); TXT(g, '3년 전', 50, 28, 18, '#fff'); });
      xr.position.set(-.8, 1.8, -7.95); P.add(xr); obj('xray', xr, [-.8, -6.4], '엑스레이 판독기', 1.8); }
    { const tb = new THREE.Group(); tb.position.set(3.4, 0, -7.95); P.add(tb); tb.add(at(box(1.9, 1.3, .04, M(0xb0bec5, { m: .5 })), 0, 1.8, -.02)); const sc = screen(c, 1.8, 1.2, 540, 360, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); TXT(g, '🌊 수로 바닷물 높이', w / 2, 30, 30, '#01579b'); TIDE.forEach(([t, v], i) => { TXT(g, t, 70 + i * 115, 100, 30, '#01579b'); TXT(g, v + ' cm', 70 + i * 115, 150, 30, '#333'); }); TXT(g, '⚡ 정전', 70 + 4 * 115 - 30, 125, 26, '#c62828'); g.strokeStyle = '#ef6c00'; g.lineWidth = 4; g.strokeRect(30, 220, w - 60, 70); TXT(g, '⚓ 수문 턱 넘기: 112 cm 이상!', w / 2, 255, 30, '#e65100'); TXT(g, '밀물: 10분마다 똑같이 차올라요', w / 2, 325, 24, '#5d4037'); }); sc.position.set(0, 1.8, .01); tb.add(sc); obj('tide', tb, [3.4, -6.4], '물때 기록판', 1.8); }
    { const gp = new THREE.Group(); gp.position.set(5.8, 0, -7.1); P.add(gp); gp.add(at(box(.6, 1.0, .5, M(0x37474f, { r: .5 })), 0, .5, 0)); const hd = at(box(.7, .5, .12, M(0x263238)), 0, 1.15, .05); hd.rotation.x = -.5; gp.add(hd); r.gateScr = screen(c, .6, .42, 256, 200, (g, w, h) => drawGate(g, w, h, false)); r.gateScr.position.set(0, 1.17, .12); r.gateScr.rotation.x = -.5; gp.add(r.gateScr);
      gp.add(at(cyl(.06, .06, .05, M(0xd50000, { e: 0x400000 }), 12), .2, 1.02, .25)); col(5.8, -7.1, .45); obj('gatepanel', gp, [5.6, -5.8], '수문 조작판', 1.8); }
    /* 서쪽: 대수조 관찰창 · 해치 제어판 · 계단 · 터널 문 */
    { const tk = new THREE.Mesh(new THREE.BoxGeometry(3.4, 4.6, 3.2), new THREE.MeshBasicMaterial({ map: c.ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5ec2ee'); gr.addColorStop(1, '#0a3e60'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), side: THREE.BackSide })); tk.position.set(-12.7, 2.1, -1.4); P.add(tk);
      for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(fishGeo(c), M([0xffd54f, 0x4fc3f7, 0xff7043][i % 3], { r: .5, side: THREE.DoubleSide })); f.scale.setScalar(.4); f.position.set(-13.6 + rr() * 2, .8 + rr() * 2.6, -2.6 + rr() * 2.4); f.rotation.y = rr() * 6; P.add(f); }
      P.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.9), glassM(c, 0xbfe9ff, .12)).rotateY(Math.PI / 2), -10.98, 1.95, -1.4)); for (const [w, h, y, z] of [[.12, 2.1, 1.95, -2.6], [.12, 2.1, 1.95, -.2], [2.5, .12, .96, -1.4], [2.5, .12, 2.94, -1.4]]) S.add(at(box(.14, h === 2.1 ? 2.1 : .12, h === 2.1 ? .12 : 2.5, M(0x546e7a, { m: .5 })), -10.95, y, z));
      r.mer2 = mermaid(c, { slate: drawSlate2 }); r.mer2.g.position.set(-12.2, 1.0, -1.4); r.mer2.g.rotation.y = Math.PI / 2; P.add(r.mer2.g); hotspot(c, 'tankwin', -10.95, -1.4, .3, 1.9, 2.4, [-9.6, -1.4], '대수조 관찰창', 1.8, 1.95); }
    { const hp = new THREE.Group(); hp.position.set(-10.9, 0, -3.6); P.add(hp); hp.add(at(box(.16, .9, .7, M(0x263238, { r: .5 })), 0, 1.45, 0)); r.hatchScr = screen(c, .56, .4, 224, 160, (g, w, h) => drawHatch(g, w, h, false)); r.hatchScr.position.set(.09, 1.55, 0); r.hatchScr.rotation.y = Math.PI / 2; hp.add(r.hatchScr); for (let k = 0; k < 10; k++) hp.add(at(box(.02, .06, .07, M(0xeceff1)), .09, 1.13 + (k / 5 | 0) * .09, -.2 + (k % 5) * .1));
      const lb = label(c, .9, .2, '대수조 해치 제어판', '#c62828', '#ffffff', 20); lb.position.set(.09, 2.05, 0); lb.rotation.y = Math.PI / 2; hp.add(lb); obj('hatch', hp, [-9.6, -3.6], '해치 제어판', 1.8); }
    { const st = M(0x78909c, { m: .5, r: .4 }); for (let i = 0; i < 11; i++) { const x = -6.4 - i * .34, y = .15 + i * .29; S.add(at(box(.34, .06, 1.1, st), x, y, -7.35)); } S.add(at(box(1.4, .08, 1.3, st), -10.3, 3.35, -7.3)); S.add(rod(c, [-6.3, 1.0, -6.8], [-10.0, 4.2, -6.8], .025, rl, 6)); for (let i = 0; i < 5; i++) S.add(rod(c, [-6.3 - i * .9, 0, -6.8], [-6.3 - i * .9, 1.0 + i * .78, -6.8], .02, rl, 5));
      S.add(at(box(.1, 2.0, 1.0, M(0x455a64, { m: .4 })), -10.95, 4.4, -7.3)); const lb = label(c, 1.2, .22, '↑ 대수조 위 해치', '#263238', '#ffffff', 20); lb.position.set(-10.9, 5.6, -7.3); lb.rotation.y = Math.PI / 2; S.add(lb); for (const x of [-7, -8, -9, -10.2]) col(x, -7.3, .62); }
    { const td = new THREE.Group(); td.position.set(-10.95, 0, 4.2); P.add(td); td.add(at(box(.1, 2.3, 1.5, M(0xff8f00, { r: .45, m: .3 })), 0, 1.15, 0)); td.add(at(box(.14, 2.5, .12, M(0x455a64)), 0, 1.25, -.8)); td.add(at(box(.14, 2.5, .12, M(0x455a64)), 0, 1.25, .8)); const lb = label(c, 1.4, .26, '← 수중 터널', '#0d2a4a', '#ffffff', 24); lb.position.set(.07, 2.6, 0); lb.rotation.y = Math.PI / 2; td.add(lb); obj('tunneldoor', td, [-9.8, 4.2], '수중 터널 문', 1.8); }
    /* 남쪽: 구명조끼 보관함 · 냉장고 · 상괭이 수조 */
    { const vb = new THREE.Group(); vb.position.set(1.4, 0, 7.75); vb.rotation.y = Math.PI; P.add(vb); vb.add(at(box(1.7, 2.2, .5, M(0xef6c00, { r: .5 })), 0, 1.1, 0)); vb.add(at(box(1.4, 1.5, .02, glassM(c, 0xd0f0ff, .25)), -.05, 1.25, .26));
      for (let k = 0; k < 4; k++) { const v = new THREE.Group(); v.position.set(-.55 + k * .33, 1.25, .1); vb.add(v); v.add(at(box(.28, .55, .12, M(0xff6d00, { r: .7 })), 0, 0, 0)); v.add(at(box(.29, .05, .13, M(0xeeeeee)), 0, -.1, 0)); v.add(at(box(.29, .05, .13, M(0xeeeeee)), 0, .1, 0)); if (k === 0) r.vest0 = v; }
      const kp = screen(c, .5, .32, 250, 160, (g, w, h) => { g.fillStyle = '#263238'; g.fillRect(0, 0, w, h); TXT(g, '정다각형 단추만!', w / 2, 22, 22, '#ffe082'); const sh = [[3, -Math.PI / 2], [4, Math.PI / 4], [5, -Math.PI / 2], [6, 0]]; for (let i = 0; i < 7; i++) { const x = 22 + i * 34, y = 90; g.fillStyle = '#eceff1'; g.fillRect(x - 15, y - 26, 30, 52); g.strokeStyle = '#e65100'; g.lineWidth = 2; g.beginPath(); const n = [3, 4, 4, 6, 5, 4, 6][i]; for (let j = 0; j < n; j++) { const a = (i === 3 ? .4 : 0) + j * 2 * Math.PI / n; g.lineTo(x + Math.cos(a) * 11 * (i === 5 ? 1.2 : 1), y + Math.sin(a) * (i === 5 ? 7 : 11)); } g.closePath(); g.stroke(); } TXT(g, '구명조끼 보관함', w / 2, 140, 20, '#90caf9'); });
      kp.position.set(.62, 2.05, .26); vb.add(kp); const lb = label(c, 1.5, .24, '🦺 구명조끼 보관함', '#ffffff', '#e65100', 24); lb.position.set(0, 2.38, .26); vb.add(lb); col(1.4, 7.75, .75); obj('vestbox', vb, [1.4, 6.5], '구명조끼 보관함', 1.9); }
    { const fr = new THREE.Group(); fr.position.set(4.8, 0, 7.6); P.add(fr); fr.add(at(box(1.0, 1.9, .7, M(0xeceff1, { r: .4, m: .2 })), 0, .95, 0)); fr.add(at(box(.05, .5, .05, M(0x90a4ae, { m: .7 })), -.35, 1.2, -.37)); const lb = label(c, .8, .18, '🐟 먹이 냉장고', '#0277bd', '#ffffff', 20); lb.position.set(0, 1.6, -.36); lb.rotation.y = Math.PI; fr.add(lb); col(4.8, 7.6, .6); obj('fridge', fr, [4.8, 6.3], '먹이 냉장고', 1.6); }
    { const pt2 = new THREE.Group(); pt2.position.set(-7.4, 0, 6.6); P.add(pt2); pt2.add(at(box(2.6, .9, 1.6, M(0xb2dfdb, { r: .5 })), 0, .45, 0)); pt2.add(at(box(2.4, .02, 1.4, M(0x4fc3f7, { t: true, op: .6, r: .1 })), 0, .915, 0)); r.porp = at(c.MD('porpoise') || ell(c, .45, .16, .16, M(0x90a4ae, { r: .4 })), 0, .96, 0); pt2.add(r.porp); const lb = label(c, 1.4, .22, '아기 상괭이 · 회복 중', '#004d40', '#ffffff', 20); lb.position.set(0, .6, -.81); lb.rotation.y = Math.PI; pt2.add(lb); col(-7.4, 6.6, 1.2); obj('porpoise', pt2, [-7.4, 5.0], '상괭이 수조', 1.8); }
    /* 물결 쌤(구출 후) */
    r.ssam = person(c, { top: 0x263238, bot: 0x263238, hair: 0x3e2723, shoe: 0x111111 }); r.ssam.g.position.set(-8.6, 0, -4.6); r.ssam.g.rotation.y = Math.PI / 2; r.ssam.g.visible = false; P.add(r.ssam.g); { const tl = at(cyl(.12, .04, .9, M(0x26a69a, { r: .35, m: .3, e: 0x0a3a40, ei: .4 }), 10), .3, .9, .15); tl.rotation.z = .5; r.ssam.g.add(tl); r.ssamTail = tl; }
    { const hb = new THREE.Group(); r.ssam.g.add(hb); hb.add(hitBox(c, .7, 1.8, .7)); obj('ssam', r.ssam.g, [-7.6, -4.4], '물결 쌤', 1.9); }
    /* 구조 보트 */
    { const b = new THREE.Group(); b.position.set(BOATP[0], -.35, BOATP[1]); P.add(b); r.boat = b; const tube = M(0xff6d00, { r: .6 }), hull = M(0xeceff1, { r: .5 }), dk = M(0x37474f, { r: .7 });
      b.add(at(box(1.5, .5, 3.6, hull), 0, 0, .15)); b.add(at(box(1.4, .04, 3.4, dk), 0, .26, .15));
      for (const s of [-1, 1]) { const t = cyl(.27, .27, 3.3, tube, 16); t.rotation.x = Math.PI / 2; t.position.set(s * .82, .25, .35); b.add(t); }
      const bow = new THREE.Mesh(new THREE.TorusGeometry(.82, .27, 12, 20, Math.PI), tube); bow.rotation.set(Math.PI / 2, 0, 0); bow.position.set(0, .25, -1.3); b.add(bow);
      const tg = label(c, 1.0, .2, '구조 1호', '#ff6d00', '#ffffff', 22); tg.position.set(1.1, .3, .3); tg.rotation.y = Math.PI / 2; b.add(tg);
      b.add(at(box(.6, .75, .5, M(0xfafafa, { r: .4 })), 0, .65, 1.0)); const wh = new THREE.Mesh(new THREE.TorusGeometry(.16, .025, 6, 16), dk); wh.position.set(0, 1.0, .72); wh.rotation.x = -.5; b.add(wh); b.add(at(box(.6, .35, .03, glassM(c, 0xd0f0ff, .35)), 0, 1.2, .75).rotateX(-.3));
      b.add(at(box(.4, .6, .4, M(0x212121, { r: .4 })), 0, .55, 2.05)); b.add(at(cyl(.05, .05, .6, M(0x424242), 8), 0, 0, 2.1));
      b.add(at(box(1.2, .3, .45, M(0x546e7a)), 0, .41, -.1)); b.add(at(box(1.1, .04, .9, M(0x4fc3f7, { r: .9 })), 0, .29, -1.15));
      r.bt = seaTurtle(c, .8); r.bt.g.position.set(0, .33, -1.35); r.bt.g.rotation.y = Math.PI; r.bt.g.visible = false; b.add(r.bt.g);
      for (const z of [-1.5, 0, 1.5]) S.add(at(cyl(.12, .16, .45, M(0x263238), 10), 7.15, .22, BOATP[1] + z));
      S.add(rod(c, [7.15, .4, BOATP[1] - 1.5], [8.3, .1, BOATP[1] - 1.3], .02, M(0xffffff), 4)); S.add(rod(c, [7.15, .4, BOATP[1] + 1.5], [8.3, .1, BOATP[1] + 1.6], .02, M(0xffffff), 4));
      obj('boat', b, [6.4, BOATP[1]], '구조 1호 보트', 2.3); }
    /* 바깥: 새벽 바다 (탈출 때만 보임) */
    { const X = new THREE.Group(); X.visible = false; P.add(X); r.X = X;
      const fac = M(0xffffff, { r: .8, map: c.ctex(512, 160, (g, w, h) => { g.fillStyle = '#dfe9ee'; g.fillRect(0, 0, w, h); g.fillStyle = '#0277bd'; g.fillRect(0, 0, w, 14); g.fillStyle = '#4fc3f7'; g.fillRect(0, 14, w, 5); for (let i = 0; i < 16; i++) { g.fillStyle = 'rgba(40,80,110,.55)'; g.fillRect(14 + i * 31, 40, 20, 26); g.fillRect(14 + i * 31, 84, 20, 26); } g.fillStyle = '#b0bec5'; g.fillRect(0, h - 22, w, 22); }, [3, 1]) }); for (const [w, h, x, y] of [[49, 14, -17.5, 3], [29, 14, 25.5, 3], [4, 7.4, 9, 8.3]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fac); m.position.set(x, y, -8.03); m.rotation.y = Math.PI; X.add(m); }
      const sg = label(c, 8, .9, '🐠 푸른바다 아쿠아리움', '#0277bd', '#ffffff', 34); sg.position.set(-4, 6.5, -8.06); sg.rotation.y = Math.PI; X.add(sg);
      r.skyT = c.ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1b2b5e'); gr.addColorStop(.3, '#4a4f8f'); gr.addColorStop(.43, '#e08aa0'); gr.addColorStop(.5, '#ffb877'); gr.addColorStop(.53, '#ffd8a0'); gr.addColorStop(1, '#30506a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(255,255,255,${rr() * .6})`; g.fillRect(rr() * w, rr() * h * .22, 1.5, 1.5); } for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(255,${170 + rr() * 60 | 0},${150 + rr() * 60 | 0},.35)`; g.beginPath(); g.ellipse(rr() * w, h * (.33 + rr() * .1), 40 + rr() * 90, 5 + rr() * 6, 0, 0, 7); g.fill(); } });
      r.sky = new THREE.Mesh(new THREE.SphereGeometry(62, 40, 20), new THREE.MeshBasicMaterial({ map: r.skyT, side: THREE.BackSide, fog: false, depthWrite: false })); r.sky.renderOrder = -2; X.add(r.sky);
      r.sun = new THREE.Group(); X.add(r.sun); { const st = c.ctex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(.18, 'rgba(255,210,120,.95)'); gr.addColorStop(.45, 'rgba(255,150,80,.35)'); gr.addColorStop(1, 'rgba(255,120,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, transparent: true, depthWrite: false, fog: false })); sp.scale.set(16, 16, 1); r.sun.add(sp); r.sunSp = sp; }
      const seaT = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#2b5f86'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.strokeStyle = `rgba(${rr() < .3 ? '255,200,160' : '180,220,240'},${.15 + rr() * .3})`; g.lineWidth = 1.5; const x = rr() * w, y = rr() * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y - 3, x + 12 + rr() * 10, y); g.stroke(); } }, [40, 30]);
      r.seaT = seaT; const sea = new THREE.Mesh(new THREE.PlaneGeometry(260, 160), M(0xffffff, { r: .3, m: .1, map: seaT })); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -.38, -88.2); X.add(sea);
      r.glit = new THREE.Mesh(new THREE.PlaneGeometry(5, 60), basicM(c, 0xffc890, { op: .35, add: true, map: c.ctex(64, 256, (g, w, h) => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,240,200,${rr()})`; g.fillRect(rr() * w, rr() * h, 3 + rr() * 6, 1.5); } }) })); r.glit.rotation.x = -Math.PI / 2; r.glit.position.y = -.33; X.add(r.glit);
      const sandM = M(0xe8cf9c, { r: 1 }); const bch = new THREE.Mesh(new THREE.PlaneGeometry(40, 70), sandM); bch.rotation.x = -Math.PI / 2; bch.rotation.z = .35; bch.position.set(44, -.25, -40); X.add(bch); const dune = new THREE.Mesh(new THREE.PlaneGeometry(30, 80), M(0x6b8f4e, { r: 1 })); dune.rotation.x = -Math.PI / 2; dune.rotation.z = .35; dune.position.set(62, -.1, -48); X.add(dune);
      for (let i = 0; i < 9; i++) { const hl = ell(c, 10 + rr() * 8, 4 + rr() * 5, 8, M(0x3d4f6a, { r: 1 }), 12); hl.position.set(55 + rr() * 30, -1, -60 - i * 9); X.add(hl); }
      const brk = M(0x9e9e9e, { r: .95 }); for (let i = 0; i < 14; i++) X.add(at(boulder(c, 1.1 + rr() * .5, brk, 60 + i), -13 + rr() * .6, -.2, -10 - i * 2.2)); X.add(at(cyl(.7, .8, 4.2, M(0xe53935, { r: .6 }), 14), -13, 2.0, -41)); X.add(at(cyl(.55, .7, .9, M(0xffffff), 14), -13, 4.5, -41)); r.bl = at(sph(.3, basicM(c, 0xfff59d), 10), -13, 5.1, -41); X.add(r.bl);
      r.crowd = []; const tops = [0xe53935, 0x1e88e5, 0xfdd835, 0x43a047, 0x8e24aa, 0xff7043, 0x00acc1, 0xec407a, 0x5d4037, 0x3949ab];
      for (let i = 0; i < 10; i++) { const kid = i < 8; const p = person(c, { top: tops[i], bot: kid ? 0x37474f : 0x263238, s: kid ? .78 : 1.0, hair: i % 3 ? 0x1c1815 : 0x4e342e }); p.g.position.set(24.2 + (i % 5) * .9 + (i > 4 ? .6 : 0), -.2, -29.5 - i * .75); p.g.rotation.y = -Math.PI / 2 - .4; X.add(p.g); r.crowd.push(p); }
      const bn = lines(c, 4.4, .7, ['🐢 느릿 할매, 잘 가요!'], '#fff8e1', '#e65100', 40); bn.position.set(27.4, 2.4, -33.2); bn.rotation.y = -Math.PI / 2 - .4; X.add(bn); for (const s of [-1, 1]) X.add(at(cyl(.05, .05, 2.6, M(0x8d6e63), 6), 27.4 + Math.sin(-.4) * s * 2.2, 1.0, -33.2 + Math.cos(.4) * s * 2.2));
      r.gulls = []; const gT = c.ctex(64, 32, (g, w, h) => { g.strokeStyle = '#263238'; g.lineWidth = 4; g.beginPath(); g.moveTo(4, 20); g.quadraticCurveTo(18, 4, 32, 18); g.quadraticCurveTo(46, 4, 60, 20); g.stroke(); }); for (let i = 0; i < 6; i++) { const sp = sprite(c, gT, 1.2, .9, false); sp.scale.set(1.4, .7, 1); X.add(sp); r.gulls.push({ sp, ph: rr() * 6, R: 8 + rr() * 10, y: 7 + rr() * 5 }); }
      r.fturt = seaTurtle(c, .9); r.fturt.g.visible = false; X.add(r.fturt.g); r.splash = sprite(c, glowTex(c, '230,250,255'), 2.4, 0, true); X.add(r.splash); }
    r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    pool(a, sel) { const r = a.refsOf(2); if (a.flag('key')) { if (sel) { a.wrongItem(); return; } a.toast('느릿 할매가 빙글빙글 헤엄쳐요. 오늘 바다로 돌아가요!', 1600); return; }
      if (sel === 'longnet') { a.setFlag('key'); a.take('longnet'); a.done('pool'); if (r) r.key.visible = false; a.give('key', '긴 뜰채로 풀 바닥의 보트 열쇠를 건졌어요! 할매가 뜰채를 톡 건드렸어요.'); return; }
      if (sel === 'net') { a.toast('꼬마 뜰채는 너무 짧아서 바닥까지 안 닿아요! 손잡이를 길게 늘일 막대가 있으면…', 2400); return; }
      if (sel === 'pole') { a.toast('폴대만으로는 건질 수 없어요. 끝에 그물이 있어야 해요!', 2000); return; } if (sel) { a.wrongItem(); return; }
      a.toast('풀 바닥에 주황 꼬리표 달린 <b>열쇠</b>가 반짝! 물이 깊고 할매가 헤엄쳐서 손이 안 닿아요.', 2600); },
    chart(a, sel) { if (sel) { a.wrongItem(); return; } a.done('chart'); a.setFlag('thudK'); a.look('🐢 진료 기록', CHART_HTML, 'chart'); },
    hatch(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('hatch')) { a.toast('대수조 해치가 열려 있어요.', 1300); return; }
      a.lock({ type: 'text', title: '🔐 대수조 해치 제어판', intro: '<p>화면: <b>“⚠ 지진 감지로 해치가 잠겼습니다. 관리자 비밀번호를 입력하세요.”</b></p><p class="small">관찰창 너머 물결 쌤의 칠판: “비밀번호 = 살아 있는 화석!”</p>', answer: ['앵무조개'], max: 10, placeholder: '비밀번호',
        wrong: v => /삼엽충|암모나이트|고사리|공룡/.test(v) ? '그건 화석으로만 남은 생물이에요. 지금도 ‘살아서’ 헤엄치는 화석은?' : /해파리|아귀|고래/.test(v) ? '화석·심해관의 다른 친구예요. 5억 년 전 모습 그대로인 친구는?' : '삐빅! 화석·심해관 가운데 둥근 수조를 떠올려 봐요.',
        ok: '철컥! 대수조 해치가 열렸어요!', onSolve: () => { a.setFlag('hatch'); a.done('hatch'); const r = a.refsOf(2); if (r) { r.hT = 0; redraw(r.hatchScr.material.map, (g, w, h) => drawHatch(g, w, h, true)); } setTimeout(() => a.toast('관찰창 너머 인어가 쑥 위로 헤엄쳐 올라갔어요… 계단 위에서 발소리가!', 2600), 1200); setTimeout(() => { a.look('🧜‍♀️ 물결 쌤', SSAM_HTML, 'ssam'); }, 4200); } }); },
    ssam(a, sel) { if (sel === 'key' || sel === 'vest') { a.toast('물결 쌤: “좋아! 보트로 가자. 수로 옆 구조 1호!”', 1800); return; } if (sel) { a.toast('물결 쌤: “그건 지금 필요 없을 것 같아!”', 1500); return; } a.done('ssam'); a.look('🧜‍♀️ 물결 쌤', SSAM_HTML, 'ssam'); },
    vestbox(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('vest')) { a.toast('구명조끼는 이미 챙겼어요.', 1300); return; }
      a.lock({ type: 'pick', title: '🦺 구명조끼 보관함', intro: '<p>단추판: <b>“정다각형 단추를 모두 누르세요.”</b></p><p class="small">파란 눈금은 길이가 같은 변이에요.</p>', items: REG.map(([k, n]) => ({ k, n, svg: regSVG(k) })), need: ['tri', 'sq', 'pent', 'hex'],
        ok: '철컥! 보관함이 열렸어요.', onSolve: () => { a.setFlag('vest'); a.done('vestbox'); const r = a.refsOf(2); if (r) r.vest0.visible = false; setTimeout(() => { a.give('vest', '꼭 맞게 입고 끈을 조였어요! 보트에 탈 준비 완료.'); a.toast('“변의 길이도, 각의 크기도 모두 같아야 정다각형!”', 2200); }, 1300); } }); },
    tide(a, sel) { if (sel) { a.wrongItem(); return; } a.done('tide'); a.look('🌊 물때 기록판', TIDE_HTML(), 'tide'); },
    gatepanel(a, sel) { if (sel) { a.wrongItem(); return; } if (a.flag('gate')) { a.toast('수문 열림 예약: 5시 40분 ✔', 1400); return; }
      a.lock({ type: 'dial', title: '🚪 수문 조작판 — 열림 예약', intro: '<p>화면: <b>“수위가 수문 턱(112 cm) 이상이 되는 가장 이른 시각을 예약하세요. 그보다 이르면 보트 바닥이 턱에 걸려요!”</b></p>', wheels: [['4시', '5시', '6시'], ['00분', '10분', '20분', '30분', '40분', '50분']], answer: ['5시', '40분'],
        ok: '띠링! 5시 40분 수문 열림 예약.', onSolve: () => { a.setFlag('gate'); a.done('gatepanel'); const r = a.refsOf(2); if (r) redraw(r.gateScr.material.map, (g, w, h) => drawGate(g, w, h, true)); setTimeout(() => a.toast('76 → 88 → 100 → 112 cm! 10분마다 12 cm씩 차올라요.', 2400), 1200); } }); },
    boat(a, sel) { if (a.flag('ride')) return;
      if (!a.flag('hatch')) { a.toast('보트 운전석이 비었어요. 어른이 운전해야 해요… 물결 쌤을 먼저 구해요!', 2400); return; }
      if (!a.has('vest')) { a.toast('물결 쌤: “구명조끼부터 입어야 해! 보관함 암호는 정다각형 단추야.”', 2400); return; }
      if (!a.flag('gate')) { a.toast('물결 쌤: “수문이 닫혀 있어. 수문 조작판에 열 시각을 넣어 줘. 물때 기록판을 보면 알 수 있어!”', 2600); return; }
      if (sel !== 'key') { if (sel) { a.wrongItem(); return; } a.toast(a.has('key') ? '보트 열쇠(🔑)를 골라서 꽂아요.' : '물결 쌤: “보트 열쇠가 없어! 지진 때 할매 풀 바닥에 빠졌어…”', 2200); return; }
      a.take('key'); a.take('vest'); a.take('uv'); a.setFlag('ride'); a.done('boat'); const r = a.refsOf(2); if (r) { r.rideT = 0; } },
    tunneldoor(a) { a.toast('수중 터널로!', 900); a.goRoom(1); },
    tankwin(a) { a.toast(a.flag('hatch') ? '대수조에 물고기들만 헤엄쳐요. 물결 쌤은 밖으로 나왔어요!' : '관찰창 너머 인어가 칠판을 톡톡: “여기야! 왼쪽 해치 제어판! 비밀번호 = 살아 있는 화석!”', 2600); },
    porpoise(a) { a.toast('아기 상괭이 ‘방울이’. 웃는 얼굴의 우리 바다 돌고래예요. 아직 회복 중!', 1900); },
    xray(a) { a.toast('3년 전 할매 엑스레이. 배 속에 비닐 조각이… 지금은 다 치료했어요. 바다에 쓰레기를 버리면 안 돼요!', 2400); },
    fridge(a) { a.toast('냉동 오징어·고등어·새우… 할매 아침밥이에요.', 1600); },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(2); if (!r || !r.P) return; const sc = r.P.parent; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2); const ride = a.flag('ride') && r.rideT !== undefined;
    if (live && a.flag('ride') && r.rideT === undefined) r.rideT = 0;
    if (sc && sc.isScene) { if (!ride && sc.fog) sc.fog = null; }
    r.key.visible = !a.flag('key'); r.vest0.visible = !a.flag('vest');
    r.ripT.offset.set(tt * .02, Math.sin(tt * .3) * .1); r.glint.material.opacity = .4 + Math.sin(tt * 3) * .35; r.porp.position.x = Math.sin(tt * .5) * .7; r.porp.rotation.y = Math.cos(tt * .5) > 0 ? 0 : Math.PI;
    if (!ride) { const an = tt * .35; const T0 = r.tur; T0.g.position.set(Math.cos(an) * 1.45, .35 + Math.sin(tt * .8) * .05, Math.sin(an) * 1.45); T0.g.rotation.y = -an; turtleSwim(T0, tt, 2.6);
      r.bT = (r.bT ?? 6) + dt; if (r.bT > 14 && live) { r.bT = 0; r.ring.position.set(Math.cos(an) * 2.2, .82, Math.sin(an) * 2.2); r.ringT = 0; if (a.beep) a.beep(70, .18); if (!a.flag('thud')) { a.setFlag('thud'); setTimeout(() => a.toast('쿵! 바다거북이 앞지느러미로 풀 벽을 두드렸어요. 터널까지 울리던 ‘쿵쿵’ 소리가 바로 이거였어요!', 3600), 200); } }
      if (r.ringT !== undefined && r.ringT < 1.5) { r.ringT += dt; r.ring.scale.setScalar(1 + r.ringT * 3); r.ring.material.opacity = .7 * (1 - r.ringT / 1.5); } }
    if (!a.flag('hatch')) { r.mer2.g.position.y = 1.0 + Math.sin(tt * 1.2) * .07; tailWave(r.mer2, tt, .12, 2); r.mer2.arms[1].rotation.z = -.25 + Math.sin(tt * 4) * .08; }
    else { if (r.hT !== undefined && r.hT < 3) { r.hT += dt; r.mer2.g.position.y = 1.0 + sm(r.hT, 0, 2.2) * 3.5; tailWave(r.mer2, tt, .4, 8); r.mer2.g.visible = r.hT < 2.2; r.ssam.g.visible = r.hT > 2.6; } else { r.mer2.g.visible = false; if (!ride) r.ssam.g.visible = true; }
      if (!ride && r.ssam.g.visible) { r.ssam.g.rotation.y = Math.atan2(S.x - r.ssam.g.position.x, S.z - r.ssam.g.position.z); r.ssam.arms[1].rotation.x = Math.sin(tt * 2) * .1; } }
    if (ride) rideBoat(r, dt, tt, a, live); },
};
function drawHatch(g, w, h, ok) { g.fillStyle = '#10202c'; g.fillRect(0, 0, w, h); g.fillStyle = ok ? '#1b5e20' : '#b71c1c'; g.fillRect(6, 6, w - 12, 44); TXT(g, ok ? '✔ 해치 열림' : '⚠ 해치 잠김', w / 2, 28, 24, '#fff'); TXT(g, '대수조 위 먹이 해치', w / 2, 80, 18, '#b0bec5'); TXT(g, ok ? '물결 쌤 구출!' : '비밀번호: ▢▢▢▢', w / 2, 120, 22, ok ? '#a5d6a7' : '#ffe082'); }
/* 탈출: 구조 보트 → 수문 → 새벽 바다 → 방류 */
const BOAT_LINES = [[.3, '부르릉! 물결 쌤이 시동을 걸고, 느릿 할매를 보트 앞에 살며시 눕혔어요.'], [2.0, '5시 40분 — 덜컹덜컹, 수문이 올라가요! 새벽빛이 쏟아져 들어와요.'], [6.0, '수문 밖은 분홍빛 새벽 바다! 바닷바람이 짭조름해요.'], [12.5, '“여기야!” 먼바다에 보트가 멈췄어요. 수평선 위로 해가 빼꼼…'], [14.8, '6시 정각. 물결 쌤과 함께 하나, 둘, 셋! 느릿 할매가 바다로 미끄러져 들어가요.'], [19.0, '할매가 물 위로 고개를 쏙 내밀고 우리를 돌아봤어요. 고마워! 잘 가요!'], [22.0, '바닷가 광장에서 친구들과 선생님, 파랑 관장님이 손을 흔들어요!']];
let BOATC = null;
function boatCurve(THREE) { if (!BOATC) { BOATC = new THREE.CatmullRomCurve3([new THREE.Vector3(9, 0, 1.5), new THREE.Vector3(9, 0, -6), new THREE.Vector3(9, 0, -14), new THREE.Vector3(10.5, 0, -24), new THREE.Vector3(13.5, 0, -31), new THREE.Vector3(16.8, 0, -35.5)], false, 'centripetal'); BOATC.arcLengthDivisions = 600; } return BOATC; }
function rideBoat(r, dt, tt, a, live) { const THREE = a.THREE; r.rideT += dt; const t = r.rideT; const C = r.camR; const sc = r.P.parent;
  if (!r.rs) { r.rs = 1; r.li = 0; hideHeroes(r); r.X.visible = true; r.bt.g.visible = true; r.tur.g.visible = false; r.boat.add(r.ssam.g); r.ssam.g.visible = true; r.ssam.g.position.set(0, .28, 1.35); r.ssam.g.rotation.y = Math.PI; r.ssamTail.visible = false; r.ssam.arms[0].rotation.x = -.9; r.ssam.arms[1].rotation.x = -.9; if (sc && sc.isScene) sc.fog = new THREE.Fog(0xf2c2a0, 40, 95); }
  while (r.li < BOAT_LINES.length && t >= BOAT_LINES[r.li][0]) { if (live) a.toast(BOAT_LINES[r.li][1], 3400); r.li++; }
  const ok = sm(t, .5, 4.5); r.shutM.scale.y = Math.max(.02, 1 - ok); r.shutM.position.y = -3.25 * r.shutM.scale.y; const lk = sm(t, 1, 6); r.sunL.intensity = lk * 2.4; r.skyL.intensity = lk * .9;
  const cv = boatCurve(THREE), L = cv.getLength(); const u = sm(t, 2.2, 12.8); const s = u * L; const p = cv.getPointAt(Math.min(1, s / L)); const dir = cv.getTangentAt(Math.min(.999, s / L)); const yawB = Math.atan2(-dir.x, -dir.z);
  const bob = Math.sin(tt * 1.6) * .05 * sm(t, 5, 7); r.boat.position.set(p.x, -.35 + bob, p.z); r.boat.rotation.set(Math.sin(tt * 1.3) * .03 * sm(t, 5, 7) - (u > 0 && u < 1 ? .04 : 0), yawB, Math.sin(tt * 1.1) * .03 * sm(t, 5, 7));
  r.seaT.offset.set(tt * .004, tt * .006);
  /* 할매 방류 */
  const rel = t - 14.8; if (rel > 0) { const k = sm(rel, 0, 1.6); if (rel < 1.6) { r.bt.g.position.set(-k * .3, .33 + Math.sin(k * Math.PI) * .3 - k * .6, -1.35 - k * 1.5); r.bt.g.rotation.x = -k * .5; }
    else { if (r.bt.g.visible) { r.bt.g.visible = false; r.fturt.g.visible = true; const w = new THREE.Vector3(-.35, 0, -3.1).applyEuler(r.boat.rotation).add(r.boat.position); r.relP = w; r.relD = new THREE.Vector3(-.3, 0, -1).applyEuler(new THREE.Euler(0, yawB, 0)).normalize(); r.splash.position.set(w.x, .3, w.z); r.spT = 0; }
      const ft = rel - 1.6; const fp = r.relP.clone().addScaledVector(r.relD, ft * 1.1); const up = sm(ft, 2.5, 3.2) - sm(ft, 5.2, 6.0); r.fturt.g.position.set(fp.x, -.62 + up * .3 - sm(ft, 8.5, 10) * 1.0, fp.z); r.fturt.g.rotation.set(0, Math.atan2(r.relD.x, r.relD.z), 0); r.fturt.head.rotation.x = up > .5 ? -.5 : 0; turtleSwim(r.fturt, tt, 2.4); r.fturt.g.visible = ft < 10; } }
  if (r.spT !== undefined && r.spT < 1.2) { r.spT += dt; r.splash.material.opacity = .9 * (1 - r.spT / 1.2); const s2 = 1.5 + r.spT * 3; r.splash.scale.set(s2, s2 * .5, 1); }
  /* 바닷가 사람들 */
  const cheer = t > 21.5; r.crowd.forEach((pp, i) => { pp.arms.forEach((ar, j) => ar.rotation.x = cheer ? -2.7 + Math.sin(tt * 7 + i + j) * .4 : (j ? -.3 : 0)); pp.g.position.y = -.25 + (cheer ? Math.abs(Math.sin(tt * 6 + i)) * .1 : 0); });
  r.bl.material.color.setHex(Math.sin(tt * 3) > 0 ? 0xfff59d : 0x8d6e00);
  /* 카메라: 보트 앞자리 */
  const seat = new THREE.Vector3(.3, 1.3, .15).applyEuler(r.boat.rotation).add(r.boat.position); if (C) { C.position.copy(seat);
    const ahead = p.clone().addScaledVector(dir, 7); let yaw = Math.atan2(-(ahead.x - seat.x), -(ahead.z - seat.z)), pitch = lerp(-.12, -.02, sm(t, 2, 6));
    if (u >= 1 || t > 12.8) { const tp = r.fturt.g.visible ? r.fturt.g.position : (r.relP || new THREE.Vector3(seat.x - 2, 0, seat.z)); const bt = new THREE.Vector3(-.2, .1, -2.4).applyEuler(r.boat.rotation).add(r.boat.position); const look = rel > 1.4 ? tp : bt; const yT = Math.atan2(-(look.x - seat.x), -(look.z - seat.z)); const pT = Math.atan2(look.y - seat.y, Math.hypot(look.x - seat.x, look.z - seat.z));
      const yC = Math.atan2(-(26 - seat.x), -(-32.5 - seat.z)); const k1 = sm(t, 13.0, 15.0), k2 = sm(t, 20.5, 23.0); yaw = angLerp(angLerp(yaw, yT, k1), yC, k2); pitch = lerp(lerp(pitch, pT, k1), -.02, k2); }
    C.rotation.set(pitch, yaw, 0, 'YXZ'); r.sky.position.copy(C.position); r.sun.position.set(C.position.x + 30, 3.4 + sm(t, 6, 20) * 2.6, C.position.z - 46); r.glit.position.set((C.position.x + r.sun.position.x) / 2, -.33, (C.position.z + r.sun.position.z) / 2); r.glit.rotation.z = Math.atan2(-30, 46); r.sunSp.material.opacity = .6 + sm(t, 6, 20) * .4; }
  r.gulls.forEach(gl => { const an = gl.ph + tt * .2; gl.sp.position.set(14 + Math.cos(an) * gl.R, gl.y + Math.sin(tt + gl.ph) * .4, -30 + Math.sin(an) * gl.R); gl.sp.scale.y = .5 + Math.abs(Math.sin(tt * 4 + gl.ph)) * .4; });
  if (t > 25.5 && !r.won) { r.won = 1; a.win(); } }
/* ===================== 내보내기 ===================== */
export default {
  id: 'g4-aquarium-3d', title: '새벽 아쿠아리움과 수중 터널의 인어', emoji: '🐠', subtitle: '4학년 · 과학 · 수학 · 국어', grade: 4, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#061a2e', panel: 'rgba(8,30,52,.93)', box1: '#00897b', box2: '#1565c0', line: 'rgba(128,222,234,.45)' },
  story: '<p>8월 마지막 토요일, <b>푸른바다 아쿠아리움 ‘바다 생물 1박 캠프’</b>. 우리 반은 동그란 <b>수중 터널</b>에서 침낭을 깔고 잤어요. 어젯밤 친구들이 속삭였어요. <b>“새벽이면 터널에 인어가 나타난대!”</b></p><p>새벽 5시 10분, 화장실에 다녀오다 <b>화석·심해관</b>에 들른 순간… <b>쿠르르릉!</b> 바닥이 흔들리고 불이 꺼졌어요. <b>지진</b>이에요! 비상등이 켜지고 방수문이 ‘쿵’ 닫혔어요.</p><p>오늘 해 뜰 때는 바다거북 <b>느릿 할매</b>를 바다로 돌려보내는 날. 그런데 어디선가 <b>쿵… 쿵…</b> 묵직한 소리가 울려요. 침착하게, 바다로 가는 길을 찾아요!</p><p>물건을 찾으면 소지품에서 <b>골라서</b> 써요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>6시 정각, 수평선 위로 해가 떠올랐어요. 물결 쌤과 함께 “하나, 둘, 셋!” 느릿 할매가 반짝이는 바다로 미끄러져 들어갔어요. 할매는 물 위로 고개를 쏙 내밀어 우리를 한 번 돌아보고는, 먼바다로 천천히 헤엄쳐 갔어요. 🐢</p><p>터널의 인어는 인어 꼬리 옷을 입고 아침 먹이를 주던 <b>물결 쌤</b>, 쿵쿵 괴물 소리는 방류 날이 신나서 풀 벽을 두드리던 <b>느릿 할매</b>였어요. 바닷가 광장의 친구들과 선생님, 파랑 관장님이 손을 흔들어요. 지진에도 침착했던 오늘의 <b>바다 구조대원</b>은 바로 나! 🌅</p>',
  titles: ['🏆 바다 구조대장', '🧜‍♀️ 인어의 단짝 탐험가', '🐚 화석 탐험대원', '🐠 아쿠아리움 캠프 친구'],
  items: {
    uv: { n: '자외선 손전등', e: '🔦', d: '보라색 빛이 나오는 손전등. 골라서 들면 형광 글씨가 보여요.' },
    net: { n: '꼬마 뜰채', e: '🥅', d: '해변 체험용 뜰채. 손잡이가 60 cm로 짧아요. 길게 늘일 막대가 있으면…' },
    pole: { n: '텐트 폴대', e: '🏕️', d: '쭉 펴면 1.8 m! 끝에 무언가를 끼울 수 있어요.' },
    longnet: { n: '긴 뜰채', e: '🥅', d: '텐트 폴대에 꼬마 뜰채를 끼운 2 m 넘는 긴 뜰채.' },
    key: { n: '보트 열쇠', e: '🔑', d: '주황 꼬리표: “구조 1호”' },
    vest: { n: '구명조끼', e: '🦺', d: '보트를 탈 때 꼭 입어야 해요.' },
  },
  combos: [['net', 'pole', 'longnet', '폴대를 쭉 펴서 뜰채 손잡이에 끼웠어요! 2 m 넘는 긴 뜰채 완성!']],
  rooms: [room0, room1, room2],
};
