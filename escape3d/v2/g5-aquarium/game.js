/* 5학년 「바다별 수족관과 여덟 팔 그림자」 — 방 3개 (바닷속 터널 → 대형 수조관 ↔ 문풀 연구실 → 잠수정을 타고 바다 위로 탈출)
   8월 14일 밤, 5학년 바다 과학 캠프 ‘수족관에서 하룻밤’. 바다별 수족관은 바닷속 20 m 바닥에 지은 해저 수족관이에요.
   11시 40분, 오늘 밤 바다별 부두에 야광충이 가득 피어 선생님과 친구들은 엘리베이터를 타고 바다 위 부두로 올라감. 나는 화장실에 있었음.
   (선생님은 내 침낭 속 커다란 고래상어 인형을 나로 보고 “곤히 자네—당직 선생님께 부탁드리자”.)
   11시 47분 ‘팟!’ 정전. 비상등만 파랗게, 방송: “누수 감지 — 수밀문 잠금, 엘리베이터 정지”. 머리 위 유리 터널 밖으로 커다란 여덟 팔 그림자가 “끼익… 끼익…”.
   친구 수첩 ‘바다별 수족관 괴담’: ① 밤마다 게가 사라지는 수조 ② 큰 수조 위를 지나가는 여덟 팔 그림자 ③ 깊은 바다의 유령 불빛 ④ 혼자 깜빡이는 전등
   바닷속 터널(길이 34 m 아크릴 터널, 대형 수조 한가운데: 고래상어 점박이·상어·가오리·거북·물고기 떼):
     활동지 ‘숨은 바다 친구 찾기’ → 모래·바위에 숨은 넙치·쏨뱅이·갑오징어(보호색) → 탐험 키트 상자(pick) → 자외선 손전등·채집 병
     당직 책상의 빈 쪽지 + 자외선 → 형광펜 글씨 “수밀문 번호 = 점박이 저녁밥 무게(대분수 숫자 차례로)” / 먹이 시간표: 크릴 1과 3/4 kg + 정어리 2/3 kg = 2와 5/12 kg → 수밀문(number) 2512
     터널 수심 안내판: 바닷속 20 m (메타 ①)
   대형 수조관(32×22 m, 높이 10 m, 북쪽에 바다를 바로 보는 24 m 큰 창, 관람 계단, 해파리 기둥, 문어 수조, 게 수조, 사육사 준비대):
     들어오면 수밀문이 다시 잠김(한 방향). 누수 경보 자리 = 문어 수조 앞 바닥 → 젖은 자국에 동그란 빨판 무늬 → 계단 위 대형 수조로 (반전 ① 누수 = 탈출한 대왕문어 팔봉이의 물 자국 / 반전 ② 그림자 = 팔 길이 4 m 팔봉이)
     문어 수조 위 조명이 젖어 지지직 (반전 ③ 정전 = 팔봉이가 조명에 물을 쏨) / 게 수조·사육사 일지 (괴담 ① = 팔봉이 밤 산책)
     야광 먹이 그물 포스터 + 자외선 → 사육사 준비대 서랍(match: 점박이 크릴·장수거북 해파리·팔봉이 꽃게) → 열쇠 꾸러미(배전반)·먹이 집게
     배전반 + 열쇠 → 정전 복구 순서(order: 젖은 문어 조명 내리기 → 주 차단기 → 산소 공급기 → 방송·수중 통화 → 전시관 조명)
     불이 켜지고 큰 창 밖 바다에 해콩호 (반전 ④ 유령 불빛 = 취수구를 살피러 나갔다 정전으로 못 들어온 당직 아쿠아리스트 한바다 선생님) / 방송: 유도등 2 m마다
     냉장고 → 냉동 새우 / 채집 병 + 새우 = 문어 놀이 병 / 문어 수조 + 먹이 집게 → 팔봉이 굴 속 출입 카드 / 직원 문 + 카드 → 문풀 연구실
   문풀 연구실(16×12 m, 높이 7 m, 가운데 6×4 m 문풀, 천장 크레인, 받침대) — 대형 수조관과 자유롭게 오감:
     취수관 거름망 상자 속 팔봉이(바다 냄새를 따라 관을 타고 옴) + 문어 놀이 병 → 방류 통으로
     문풀 제어판(dial 메타): ① 공기 압력 = 수심 ÷ 10 + 1 = 3기압 ② 받침대 = 해콩호 높이 2와 1/4 m × 2/3 = 1과 1/2 m ③ 유도등 = 둘레 20 m ÷ 2 m = 10개
     덮개가 열리고 해콩호가 떠오름 → 한바다 선생님 → 출발 전 약속(quiz: 등대 바위 굴·안전띠·야광충은 원생생물)
   탈출: 해콩호를 타고 문풀 아래로 → 수족관 바깥(방금 있던 큰 창) → 등대 바위에 팔봉이 방류(위장) → 떠오르기 → 야광충이 반짝이는 바다 위로 → 바다별 부두의 친구들 */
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
const nz3 = (x, y, z) => Math.sin(x * 1.7 + y * .3) * Math.cos(z * 1.3 - x * .4) * .5 + Math.sin(y * 2.3 + z * .9) * .3 + Math.sin(x * 3.1 - z * 2.7 + y) * .2;
function boulder(c, s, m, seed = 1) { if (c.nat) return c.nat.rock(s, m, seed); const { THREE } = c; const geo = new THREE.IcosahedronGeometry(s, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 1 + .22 * nz3(x * 3 + seed, y * 3, z * 3 - seed); p.setXYZ(i, x * k, y * k * .75, z * k); } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); }
function roundTree(c, h, rad, col, trunkCol = 0x5d4037) { const { THREE, M, cyl, at } = c; if (c.nat) return c.nat.tree(h, rad, M(col, { r: .85 }), M(trunkCol, { r: .9 }), rr); const g = new THREE.Group(); g.add(at(cyl(rad * .12, rad * .16, h * .45, M(trunkCol, { r: .9 }), 7), 0, h * .22, 0)); const lm = M(col, { r: .85 }); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(rad * (.62 + rr() * .3), 1), lm); b.position.set((rr() - .5) * rad * .8, h * .55 + rr() * h * .3, (rr() - .5) * rad * .8); g.add(b); } return g; }
const HITM = { m: null }; function hit(c, g, w, h, d, x = 0, y = 0, z = 0) { if (!HITM.m) HITM.m = new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }); const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), HITM.m); m.position.set(x, y, z); g.add(m); return m; }
function skySphere(c, tex, r = 56) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; return m; }
const SV = (vb, w, inner, bg = '#fffdf6') => `<svg viewBox="${vb}" width="${w}" style="max-width:100%;display:block;margin:6px auto;background:${bg};border-radius:10px">${inner}</svg>`;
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
function screenTint(c, col = 0xff2a1a) { const { THREE } = c; const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 997; m.visible = false; return m; }
function tintUpdate(m, cam, op) { if (!m || !cam) return; m.visible = op > .005; if (!m.visible) return; m.material.opacity = op; const d = .12, h = 2 * d * Math.tan((cam.fov || 70) * Math.PI / 360) * 1.1, w = h * (cam.aspect || 1.6) * 1.1; m.position.copy(cam.position); m.quaternion.copy(cam.quaternion); m.translateZ(-d); m.scale.set(w, h, 1); }
const modalOn = () => { try { const m = document.getElementById('modal'); return !!(m && m.classList.contains('on')); } catch (e) { return false; } };
/* ===================== A36 공통: 바닷속·수족관 생물·잠수정 ===================== */
const JUA = 'font-family="Jua, sans-serif"';
const D2R = Math.PI / 180;
const DEPTH = 20;                                    // 바닷속 20 m
const _D = { o: null }; const dmy = c => _D.o || (_D.o = new c.THREE.Object3D());
const yawX = (dx, dz) => Math.atan2(-dz, dx);       // 앞이 +x인 생물의 rotation.y
/* ---------- 무늬 ---------- */
function causticTex(c, seed = 5, rep = [1, 1]) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); SEED = seed; const n = 6; g.lineJoin = 'round';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i + .25 + rr() * .5) * w / n, y = (j + .25 + rr() * .5) * h / n; const pts = []; const R0 = w / n * .55; for (let k = 0; k < 7; k++) { const an = k / 7 * 6.283 + rr() * .5; const rad = R0 * (.7 + rr() * .45); pts.push([x + Math.cos(an) * rad, y + Math.sin(an) * rad]); }
    for (const [ox, oy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) { g.beginPath(); pts.forEach(([px, py], k) => k ? g.lineTo(px + ox, py + oy) : g.moveTo(px + ox, py + oy)); g.closePath(); g.strokeStyle = 'rgba(120,210,255,.28)'; g.lineWidth = 9; g.stroke(); g.strokeStyle = 'rgba(210,250,255,.85)'; g.lineWidth = 2.4; g.stroke(); } } }, rep); }
const sandTex = (c, rep) => noiseTex(c, rep, [196, 180, 140], 22, 3200, 3);
const rockTex = (c, rep) => noiseTex(c, rep, [96, 100, 104], 34, 2600, 5);
function spotTex(c, base = '#3f5566', dot = 'rgba(235,240,245,.92)') { return c.ctex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#e9eef2'); gr.addColorStop(.42, '#e9eef2'); gr.addColorStop(.5, base); gr.addColorStop(1, base); g.fillStyle = gr; g.fillRect(0, 0, w, h); SEED = 913; g.fillStyle = dot; for (let i = 0; i < 260; i++) { const y = h * (.5 + rr() * .5); g.beginPath(); g.arc(rr() * w, y, 2.5 + rr() * 4, 0, 7); g.fill(); } for (let k = 0; k < 9; k++) { g.fillRect(0, h * .55 + k * 12, w, 1.4); } }); }
function shellTex(c) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#5d6b3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2e3a1c'; g.lineWidth = 6; for (let i = -1; i < 5; i++) for (let j = -1; j < 5; j++) { const x = i * 64 + (j % 2) * 32, y = j * 56; g.beginPath(); for (let k = 0; k < 6; k++) { const an = k / 6 * 6.283 + .52; g.lineTo(x + Math.cos(an) * 34, y + Math.sin(an) * 34); } g.closePath(); g.fillStyle = `rgb(${110 + (i * 7 + j * 13) % 30},${96 + (i * 5) % 20},${52})`; g.fill(); g.stroke(); } }); }
/* ---------- 물고기 떼(인스턴스) ---------- */
function fishGeo(c) { const m = c.MD && c.MD('fishA'); if (m) { let q = null; m.traverse(o => { if (!q && o.isMesh) q = o.geometry; }); if (q) { q = q.clone(); q.scale(1.1, 1.1, 1.1); return q; } } return fishGeoOld(c); }
function fishGeoOld(c) { const { THREE } = c; const b = new THREE.SphereGeometry(.5, 10, 6); b.scale(1, .42, .2); const p = b.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); if (x < 0) { p.setY(i, p.getY(i) * (1 + x * .9)); p.setZ(i, p.getZ(i) * (1 + x * .9)); } }
  const t = new THREE.BufferGeometry(); t.setAttribute('position', new THREE.Float32BufferAttribute([-.42, 0, 0, -.78, .26, 0, -.78, -.26, 0, -.42, 0, 0, -.78, -.26, 0, -.78, .26, 0], 3)); t.computeVertexNormals();
  const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial(); g.add(new THREE.Mesh(b, m)); g.add(new THREE.Mesh(t, m)); const f = flatten(c, g); return f.children[0].geometry; }
function school(c, n, o) { const { THREE } = c; const geo = fishGeo(c); const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .45, metalness: .25, emissive: o.e ?? 0x000000, emissiveIntensity: .35, side: THREE.DoubleSide }); if (geo.attributes.color) mat.vertexColors = true; const im = new THREE.InstancedMesh(geo, mat, n); im.frustumCulled = false;
  const col = new THREE.Color(); const F = []; for (let i = 0; i < n; i++) { col.setHex(o.cols[i % o.cols.length]).offsetHSL(0, 0, (rr() - .5) * .12); im.setColorAt(i, col); F.push({ ph: rr() * 6.283, dr: (rr() - .5) * o.spread, dy: (rr() - .5) * o.spread * .6, s: o.size * (.8 + rr() * .4), w: .8 + rr() * .4 }); }
  im.userData = { F, o }; return im; }
function schoolStep(c, im, t) { if (!im || !im.visible) return; const { F, o } = im.userData; const d = dmy(c); const dir = o.dir || 1;
  for (let i = 0; i < F.length; i++) { const f = F[i]; const an = f.ph * .25 + t * o.speed * dir / o.R + (i / F.length) * o.arc; const R = o.R + f.dr + Math.sin(t * .4 + f.ph) * .4; const x = o.x + Math.cos(an) * R * (o.ex || 1), z = o.z + Math.sin(an) * R; const y = o.y + f.dy + Math.sin(t * .7 + f.ph) * .35;
    d.position.set(x, y, z); d.rotation.set(0, yawX(-Math.sin(an) * dir * (o.ex || 1), Math.cos(an) * dir), Math.sin(t * 6 * f.w + f.ph) * .06); d.scale.setScalar(f.s); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
  im.instanceMatrix.needsUpdate = true; }
/* ---------- 큰 바다 친구들 (앞이 +x) ---------- */
/* 블렌더 모델 (앞이 +x). 파일이 없으면 예전 도형 */
function sea(c, name, s) { const m = c.MD && c.MD(name); if (!m) return null; const g = new c.THREE.Group(); m.scale.setScalar(s); g.add(m); g.userData.n = k => c.byName(m, k); return g; }
function shark(c, L = 2.4, col = 0x7d8a96, tex) { const g = sea(c, tex ? 'whaleshark' : 'shark', L); if (!g) return sharkOld(c, L, col, tex); g.userData.tail = g.userData.n('tail'); return g; }
function sharkOld(c, L = 2.4, col = 0x7d8a96, tex) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const m = M(col, { r: .55, map: tex || null }), belly = M(0xe8eef2, { r: .6 });
  const body = sph(.5, m, 20); body.scale.set(L, L * .2, L * .22); g.add(body); const bl = sph(.5, belly, 16); bl.scale.set(L * .9, L * .14, L * .18); bl.position.y = -L * .04; g.add(bl);
  const fin = (w, h, mm) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(w * .55, h); s.lineTo(w, 0); s.closePath(); const ge = new THREE.ShapeGeometry(s); const me = new THREE.Mesh(ge, mm); me.material.side = THREE.DoubleSide; return me; };
  const df = fin(L * .22, L * .16, m); df.position.set(-L * .05, L * .08, 0); df.scale.x = -1; g.add(df);
  for (const k of [-1, 1]) { const pf = fin(L * .2, L * .15, m); pf.rotation.x = k * 1.75; pf.rotation.z = -.35; pf.position.set(L * .12, -L * .05, k * L * .08); g.add(pf); }
  const tail = new THREE.Group(); tail.position.x = -L * .45; g.add(tail); const tb = sph(.5, m, 12); tb.scale.set(L * .3, L * .07, L * .07); tb.position.x = -L * .1; tail.add(tb);
  const up = fin(L * .2, L * .22, m); up.rotation.z = Math.PI * .62; up.position.set(-L * .18, 0, 0); tail.add(up); const lo = fin(L * .14, L * .14, m); lo.rotation.z = Math.PI * 1.32; lo.position.set(-L * .2, 0, 0); tail.add(lo);
  for (const k of [-1, 1]) g.add(at(sph(.028 * L / 2.4, M(0x111111, { r: .3 }), 8), L * .38, L * .03, k * L * .07));
  g.userData.tail = tail; return g; }
function ray(c, S = 2.2, col = 0x37474f) { const g = sea(c, 'ray', S); if (!g) return rayOld(c, S, col); /* 예전 배열 순서: z−쪽 날개, z+쪽 날개 (z+쪽 날개는 거꾸로 된 축) */ g.userData.wings = [g.userData.n('wingR'), g.userData.n('wingL')]; return g; }
function rayOld(c, S = 2.2, col = 0x37474f) { const { THREE, M, sph, cyl, at } = c; const g = new THREE.Group(); const m = M(col, { r: .6, side: THREE.DoubleSide }), w = M(0xeceff1, { r: .7, side: THREE.DoubleSide });
  const body = sph(.5, m, 16); body.scale.set(S * .4, S * .07, S * .3); g.add(body); const wings = [];
  for (const k of [-1, 1]) { const s = new THREE.Shape(); s.moveTo(S * .2, 0); s.quadraticCurveTo(S * .05, S * .3, -S * .05, S * .56); s.quadraticCurveTo(-S * .1, S * .25, -S * .25, 0); s.closePath(); const wg = new THREE.Group(); wg.scale.z = k; g.add(wg); const me = new THREE.Mesh(new THREE.ShapeGeometry(s), m); me.rotation.x = Math.PI / 2; wg.add(me); const un = new THREE.Mesh(new THREE.ShapeGeometry(s), w); un.rotation.x = Math.PI / 2; un.position.y = -.01; un.scale.set(.85, .85, 1); wg.add(un); wings.push(wg); }
  const t = cyl(.02, .04, S * .7, m, 6); t.rotation.z = Math.PI / 2; t.position.x = -S * .55; g.add(t);
  for (const k of [-1, 1]) { const h = cyl(.03, .05, S * .14, m, 6); h.rotation.z = Math.PI / 2; h.position.set(S * .28, 0, k * S * .1); g.add(h); }
  g.userData.wings = wings; return g; }
function turtle(c, S = 1) { const g = sea(c, 'turtle', S); if (!g) return turtleOld(c, S); const n = g.userData.n; g.userData.fl = [[n('fl1'), -1, true], [n('fl0'), 1, true], [n('fl3'), -1, false], [n('fl2'), 1, false]]; return g; }
function turtleOld(c, S = 1) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const skin = M(0x8d9a5b, { r: .7 }); const sh = sph(.5, M(0xffffff, { r: .6, map: shellTex(c) }), 20); sh.scale.set(S * 1.1, S * .4, S * .9); sh.position.y = S * .05; g.add(sh);
  const pl = sph(.5, M(0xd7cc9a, { r: .8 }), 14); pl.scale.set(S * 1.0, S * .2, S * .82); pl.position.y = -S * .04; g.add(pl); const hd = sph(S * .17, skin, 12); hd.scale.set(1.3, .9, 1); hd.position.set(S * .66, S * .03, 0); g.add(hd);
  for (const k of [-1, 1]) hd.add(at(sph(.025, M(0x111111), 6), .12, .05, k * .1));
  const fl = []; for (const [fx, k, L] of [[.25, -1, .75], [.25, 1, .75], [-.35, -1, .35], [-.35, 1, .35]]) { const pg = new THREE.Group(); pg.position.set(S * fx, 0, k * S * .38); g.add(pg); const f = sph(.5, skin, 10); f.scale.set(S * .25, S * .05, S * L); f.position.z = k * S * L * .45; pg.add(f); fl.push([pg, k, fx > 0]); }
  g.userData.fl = fl; return g; }
function jelly(c, col, s = .35) { const { THREE, M, at } = c; const g = new THREE.Group(); const bm = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .7, transparent: true, opacity: .55, roughness: .3, side: THREE.DoubleSide, depthWrite: false });
  const bell = new THREE.Mesh(new THREE.SphereGeometry(s, 18, 8, 0, Math.PI * 2, 0, Math.PI * .5), bm); bell.scale.y = .62; g.add(bell);
  const gm = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, depthWrite: false }); for (let k = 0; k < 4; k++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(s * .18, s * .04, 5, 12), gm); ring.rotation.x = Math.PI / 2; ring.position.set(Math.cos(k * 1.571) * s * .3, s * .12, Math.sin(k * 1.571) * s * .3); g.add(ring); }
  const pos = []; for (let k = 0; k < 10; k++) { const an = k / 10 * 6.283; const x = Math.cos(an) * s * .9, z = Math.sin(an) * s * .9; pos.push(x, 0, z, x * .8, -s * 2.4, z * .8); } for (let k = 0; k < 4; k++) { const an = k * 1.571 + .4; pos.push(Math.cos(an) * s * .2, 0, Math.sin(an) * s * .2, Math.cos(an) * s * .4, -s * 1.6, Math.sin(an) * s * .4); }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: .6 }))); g.userData.bell = bell; return g; }
/* 대왕문어(머리 위, 팔 8개가 아래·옆으로). 팔은 마디 그룹을 이어 붙여 휘게 함 */
function octopus(c, S = 1, col = 0xd8572a, dark) { const { THREE, M, sph, cyl, at } = c; const g = new THREE.Group(); const m = dark ? new THREE.MeshBasicMaterial({ color: 0x02080d, transparent: true, opacity: .82, depthWrite: false }) : M(col, { r: .55 });
  const mantle = sph(.5, m, 20); mantle.scale.set(S * .62, S * .9, S * .62); mantle.position.set(-S * .25, S * .62, 0); mantle.rotation.z = .5; const ob = !dark && c.MD ? c.MD('octoBody') : null, os = ob ? c.MD('octoSeg') : null; let osM = null; if (ob) { ob.scale.setScalar(S); g.add(ob); os.traverse(o => { if (o.isMesh) osM = o; }); ob.traverse(o => { if (o.isMesh) { osM.material = o.material; } }); } else g.add(mantle); const hd = sph(.5, m, 16); hd.scale.set(S * .5, S * .38, S * .5); hd.position.y = S * .2; if (!ob) g.add(hd);
  if (!dark && !ob) for (const k of [-1, 1]) { const e = at(sph(S * .07, M(0xfff3c4, { r: .4 }), 10), S * .14, S * .3, k * S * .16); g.add(e); e.add(at(sph(S * .035, M(0x111111, { r: .2 }), 8), S * .04, 0, 0)); }
  const arms = []; const sm2 = dark ? m : M(0xf3b49a, { r: .6 });
  for (let k = 0; k < 8; k++) { const an = (k + .5) / 8 * 6.283; const root = new THREE.Group(); root.position.set(Math.cos(an) * S * .2, S * .05, Math.sin(an) * S * .2); root.rotation.y = -an; g.add(root); const segs = []; let parent = root; let L = S * .38, r = S * .085;
    for (let j = 0; j < 7; j++) { const jg = new THREE.Group(); if (j) jg.position.x = L / .82; parent.add(jg); if (ob) { const q = new THREE.Mesh(osM.geometry, osM.material); q.scale.set(L / .38, r / .085, r / .085); jg.add(q); } else { const sg = cyl(r * .72, r, L, m, 7); sg.rotation.z = Math.PI / 2; sg.position.x = L / 2; jg.add(sg); } if (!ob && !dark && j < 6) { const su = at(sph(r * .35, sm2, 6), L * .5, -r * .7, 0); su.scale.y = .5; jg.add(su); } segs.push(jg); parent = jg; L *= .82; r *= .78; }
    arms.push(segs); }
  g.userData.arms = arms; g.userData.mat = osM ? osM.material : m; return g; }
function octoPose(o, t, curl = .35, amp = .28, spd = 2) { const arms = o.userData.arms; for (let k = 0; k < arms.length; k++) { const segs = arms[k]; for (let j = 0; j < segs.length; j++) { segs[j].rotation.z = (j === 0 ? -.55 : -curl * .5) + Math.sin(t * spd + k * .9 + j * .7) * amp * (j ? 1 : .4); segs[j].rotation.y = Math.sin(t * spd * .7 + k * 1.3 + j * .5) * amp * .5; } } }
function kelp(c, h, col = 0x5d7f2e) { const km = c.MD && c.MD('kelp'); if (km) { const kg = new c.THREE.Group(); kg.rotation.order = 'YXZ'; km.scale.set(1.3, h / 4, 1.3); kg.add(km); kg.userData.ph = rr() * 6.283; return kg; } const { THREE } = c; const geo = new THREE.PlaneGeometry(.42, h, 1, 14); geo.translate(0, h / 2, 0); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, roughness: .8, side: THREE.DoubleSide, transparent: true, opacity: .92 })); m.userData.base = Float32Array.from(geo.attributes.position.array); m.userData.h = h; m.userData.ph = rr() * 6.283; return m; }
function kelpStep(list, t) { for (const k of list) { if (!k.geometry) { k.rotation.z = Math.sin(t * .9 + k.userData.ph) * .09; k.rotation.x = Math.cos(t * .7 + k.userData.ph) * .06; continue; } const p = k.geometry.attributes.position, b = k.userData.base, h = k.userData.h; for (let i = 0; i < p.count; i++) { const y = b[i * 3 + 1], u = y / h; p.setX(i, b[i * 3] + Math.sin(t * .9 + k.userData.ph + y * .35) * u * u * .9); p.setZ(i, b[i * 3 + 2] + Math.cos(t * .7 + k.userData.ph + y * .3) * u * u * .5); } p.needsUpdate = true; } }
function campBag(c, col) { const m = c.MD && c.MD('bagkit'); if (!m) return null; let q = null; const o = c.byName(m, 'bag'); o && o.traverse(z => { if (!q && z.isMesh) q = z.geometry; }); if (!q) return null; const mt = c.M(0xffffff, { r: .95 }).clone(); mt.vertexColors = true; return new c.THREE.Mesh(c.tint(q, col, 0xfaf3e6, 0x3a3f46), mt); }
/* 산호: 색은 재질로 칠해서 같은 색끼리 합쳐 그려요 */
function coralMesh(c, kind, m) { const q = c.MD && c.MD(['coralA', 'coralB', 'coralC', 'bagkit'][kind % 3]); if (!q) return null; let geo = null; q.traverse(o => { if (o.isMesh) geo = o.geometry; }); return geo ? new c.THREE.Mesh(geo, m) : null; }
function coral(c, kind, col, s = 1) { const cq = coralMesh(c, kind, c.M(col, { r: .8, e: col, ei: .08 })); if (cq) { const cg = new c.THREE.Group(); cq.scale.setScalar(s * 1.15); cq.rotation.y = rr() * 6.28; cg.add(cq); return cg; } const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const m = M(col, { r: .8, e: col, ei: .08 });
  if (kind === 0) { for (let i = 0; i < 7; i++) { const b = new THREE.Group(); b.rotation.set((rr() - .5) * 1.1, rr() * 6.28, (rr() - .5) * 1.1); g.add(b); const h = (.5 + rr() * .5) * s; b.add(at(cyl(.035 * s, .06 * s, h, m, 6), 0, h / 2, 0)); b.add(at(sph(.07 * s, m, 6), 0, h, 0)); } }
  else if (kind === 1) { const b = sph(.42 * s, m, 14); b.scale.y = .65; b.position.y = .18 * s; g.add(b); }
  else { for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.CircleGeometry(.36 * s, 12), new THREE.MeshStandardMaterial({ color: col, side: THREE.DoubleSide, roughness: .8 })); f.position.set((rr() - .5) * .3 * s, (.3 + rr() * .5) * s, (rr() - .5) * .3 * s); f.rotation.set(rr() * 3, rr() * 3, 0); g.add(f); } }
  return g; }
/* 바닷속 먼지(마린 스노): 카메라 둘레 상자 안에서 천천히 가라앉음 */
function marineSnow(c, n = 500, R = 12, col = 0xd8f0ff, size = .06) { const { THREE } = c; const geo = new THREE.BufferGeometry(); const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = (rr() - .5) * 2 * R; p[i * 3 + 1] = (rr() - .5) * 2 * R; p[i * 3 + 2] = (rr() - .5) * 2 * R; } geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: col, size, transparent: true, opacity: .55, depthWrite: false })); pts.frustumCulled = false; pts.userData = { R, n, rel: Float32Array.from(p) }; return pts; }
function snowStep(pts, dt, cen) { if (!pts || !pts.visible) return; const { R, n, rel } = pts.userData; const a = pts.geometry.attributes.position.array; for (let i = 0; i < n; i++) { rel[i * 3 + 1] -= dt * .12; if (rel[i * 3 + 1] < -R) rel[i * 3 + 1] += 2 * R; let x = rel[i * 3], y = rel[i * 3 + 1], z = rel[i * 3 + 2]; const wx = ((x + R - (cen.x % (2 * R)) + 4 * R) % (2 * R)) - R, wy = ((y + R - (cen.y % (2 * R)) + 4 * R) % (2 * R)) - R, wz = ((z + R - (cen.z % (2 * R)) + 4 * R) % (2 * R)) - R; a[i * 3] = cen.x + wx; a[i * 3 + 1] = cen.y + wy; a[i * 3 + 2] = cen.z + wz; } pts.geometry.attributes.position.needsUpdate = true; }
/* ---------- 해콩호(2인승 체험 잠수정, 앞이 −z, 길이 3.5 m·높이 2.25 m) ---------- */
function subMarine(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const yel = M(0xffc928, { r: .4, m: .15 }), dk = M(0x37474f, { r: .5, m: .3 }), wh = M(0xeceff1, { r: .5 }), org = M(0xff7043, { r: .5 });
  const hull = sph(.5, yel, 28); hull.scale.set(1.9, 1.55, 2.5); hull.position.set(0, .2, .55); g.add(hull);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.0, 28, 18), new THREE.MeshStandardMaterial({ color: 0xbfe9ff, roughness: .05, metalness: .1, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false })); dome.position.set(0, .15, -.55); dome.renderOrder = 3; g.add(dome);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.98, .07, 8, 32), dk); rim.position.set(0, .15, -.32); g.add(rim); g.userData.rim = rim;
  g.add(at(cyl(.28, .3, .3, yel, 16), 0, 1.05, .7)); const lid = at(cyl(.3, .3, .06, org, 16), 0, 1.22, .7); g.add(lid); g.userData.lid = lid;
  for (const k of [-1, 1]) { const sk = box(.1, .08, 3.2, dk); sk.position.set(k * .62, -.95, .35); g.add(sk); g.add(at(box(.06, .3, .06, dk), k * .62, -.8, -.6)); g.add(at(box(.06, .3, .06, dk), k * .62, -.8, 1.3)); }
  const fin = box(.06, .6, .5, org); fin.position.set(0, .75, 1.65); g.add(fin);
  const props = []; for (const k of [-1, 1]) { const th = cyl(.2, .2, .5, dk, 14); th.rotation.x = Math.PI / 2; th.position.set(k * .78, -.15, 1.65); g.add(th); const pr = new THREE.Group(); pr.position.set(k * .78, -.15, 1.92); g.add(pr); for (let i = 0; i < 3; i++) { const bl = box(.05, .34, .02, wh); bl.rotation.z = i * 2.09; pr.add(bl); } props.push(pr); }
  const lights = []; for (const k of [-1, 1]) { const lh = cyl(.12, .14, .22, dk, 12); lh.rotation.x = Math.PI / 2; lh.position.set(k * .72, -.55, -.75); g.add(lh); const lens = new THREE.Mesh(new THREE.CircleGeometry(.11, 14), new THREE.MeshBasicMaterial({ color: 0xfff6d8 })); lens.position.set(k * .72, -.55, -.865); lens.rotation.y = Math.PI; g.add(lens); lights.push(lens); }
  const bask = new THREE.Group(); bask.position.set(0, -.88, -1.25); g.add(bask); const wm = M(0x90a4ae, { r: .4, m: .5 }); for (const [w, h, d, x, y, z] of [[.9, .04, .5, 0, -.18, 0], [.9, .04, .04, 0, .18, -.23], [.9, .04, .04, 0, .18, .23], [.04, .36, .04, -.43, 0, -.23], [.04, .36, .04, .43, 0, -.23], [.04, .36, .04, -.43, 0, .23], [.04, .36, .04, .43, 0, .23]]) bask.add(at(box(w, h, d, wm), x, y, z));
  for (let i = -2; i <= 2; i++) bask.add(at(box(.012, .36, .012, wm), i * .18, 0, -.23));
  g.userData.bask = bask;
  const nm = label(c, 1.3, .32, '해콩호', '#ffc928', '#263238', 54); for (const k of [-1, 1]) { const l2 = nm.clone(); l2.position.set(k * .955, .45, .95); l2.rotation.y = k * Math.PI / 2; g.add(l2); }
  const seats = []; for (const k of [-1, 1]) { const st = new THREE.Group(); st.position.set(k * .36, -.6, -.15); g.add(st); st.add(at(box(.5, .1, .5, M(0x455a64, { r: .8 })), 0, 0, 0)); st.add(at(box(.5, .6, .1, M(0x455a64, { r: .8 })), 0, .3, .25)); seats.push(st); }
  g.add(at(box(1.5, .5, .3, dk), 0, -.6, -.95));
  const dash = screen(c, .7, .22, 256, 80, (q, w, h) => { q.fillStyle = '#0b1e2b'; q.fillRect(0, 0, w, h); TXT(q, '수심 20 m', w / 2, 30, 26, '#80deea'); TXT(q, '배터리 ▮▮▮▯▯', w / 2, 62, 20, '#a5d6a7'); }); dash.position.set(0, -.33, -1.1); dash.rotation.x = -.6; g.add(dash); g.userData.dash = dash;
  { const sm3 = c.MD('sub'); if (sm3) { const keep = new Set([dome, rim, lid, bask, dash, ...props, ...lights]); g.children.slice().forEach(o => { if (keep.has(o)) return; if (o.geometry && o.geometry.type === 'PlaneGeometry') { o.scale.setScalar(.6); o.position.set(Math.sign(o.position.x) * .965, -.02, .98); return; } g.remove(o); }); g.add(sm3); } }
  g.userData.props = props; g.userData.lights = lights; g.userData.dome = dome; return g; }
/* ---------- 사람 무리(부두) ---------- */
function crowd(c, list) { const g = new c.THREE.Group(); for (const p of list) { const q = person(c, p.o); q.g.position.set(p.x, p.y || 0, p.z); q.g.rotation.y = p.ry || 0; if (p.arm) { q.arms[p.arm > 0 ? 1 : 0].rotation.z = p.arm > 0 ? 2.6 : -2.6; } g.add(q.g); } return g; }
/* ---------- 밤하늘(달·별) ---------- */
function nightSkyTex(c) { return c.ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); [[0, '#03061a'], [.35, '#0a1440'], [.5, '#1b2c66'], [.53, '#0c2a3d'], [1, '#04121d']].forEach(([t, cc]) => gr.addColorStop(t, cc)); g.fillStyle = gr; g.fillRect(0, 0, w, h); SEED = 4441;
  for (let i = 0; i < 900; i++) { const y = rr() * h * .48; const a = .35 + rr() * .65; g.fillStyle = `rgba(255,255,${220 + rr() * 35 | 0},${a})`; const s = rr() < .06 ? 2.2 : 1.1; g.fillRect(rr() * w, y, s, s); }
  g.fillStyle = 'rgba(200,215,255,.06)'; for (let i = 0; i < 60; i++) { g.beginPath(); g.ellipse(w * .55 + (rr() - .5) * 260, h * (.12 + rr() * .3), 60 + rr() * 80, 10 + rr() * 16, -.5, 0, 7); g.fill(); } }); }
function roomView(r, a, col, near, far, camFar) { const sc = r.P && r.P.parent; if (!sc || !sc.isScene) return; if (!r.fogO) r.fogO = new a.THREE.Fog(col, near, far); r.fogO.color.setHex(col); r.fogO.near = near; r.fogO.far = far; if (sc.fog !== r.fogO) sc.fog = r.fogO; if (sc.background && sc.background.isColor) sc.background.setHex(col); const C = r.camR; if (C && Math.abs(C.far - camFar) > .5) { C.far = camFar; C.updateProjectionMatrix(); } }
function signBoard(c, w, h, cw, ch, draw, post = 1.2, pc = 0x37474f) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const sc = screen(c, w, h, cw, ch, draw); sc.position.set(0, post + h / 2, .04); g.add(sc); g.add(at(box(w + .12, h + .12, .06, M(pc)), 0, post + h / 2, 0)); for (const s of [-1, 1]) g.add(at(box(.08, post + h / 2, .08, M(0x455a64)), s * (w / 2 - .1), (post + h / 2) / 2, -.05)); return g; }
/* 빨판 자국이 있는 젖은 물 자국 */
function wetTex(c) { return c.ctex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * .48); gr.addColorStop(0, 'rgba(40,70,90,.55)'); gr.addColorStop(.75, 'rgba(40,70,90,.35)'); gr.addColorStop(1, 'rgba(40,70,90,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(w / 2, h / 2, w * .48, h * .36, 0, 0, 7); g.fill();
  SEED = 77; for (let i = 0; i < 16; i++) { const x = w * (.2 + rr() * .6), y = h * (.3 + rr() * .4), r = 5 + rr() * 8; g.strokeStyle = 'rgba(230,245,255,.75)'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.fillStyle = 'rgba(20,40,55,.5)'; g.beginPath(); g.arc(x, y, r * .45, 0, 7); g.fill(); } }); }
function wetTrail(c, pts, s = .9) { const { THREE } = c; const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ map: wetTex(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); for (const [x, z, ry, y = .012] of pts) { const p = new THREE.Mesh(new THREE.PlaneGeometry(s, s * .8), m); p.rotation.set(-Math.PI / 2, 0, ry || 0); p.position.set(x, y, z); g.add(p); } return g; }
/* ===================== 방 1: 바닷속 터널 (대형 수조 한가운데, 길이 34 m 아크릴 터널, 동쪽 수밀문은 한 방향) ===================== */
const T1 = { L: 17, W: 3.2, B: 1.0 };                      // 터널 반 길이, 반 너비, 아래 벽 높이(아치 중심 높이)
const sandY = (x, z) => .95 + Math.max(0, Math.abs(z) - 4.6) * .13 + Math.sin(x * .7) * Math.cos(z * .9) * .06 + Math.sin(x * .23 + z * .31) * .1;
const FR = (a, b) => `<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1;font-size:.82em;margin:0 2px"><span style="border-bottom:2px solid currentColor;padding:0 2px">${a}</span><span style="padding:0 2px">${b}</span></span>`;
const MX = (w, a, b) => `${w}${FR(a, b)}`;
/* 고르기 카드 그림 */
const CRE = {
  flounder: ['넙치', '<ellipse cx="60" cy="42" rx="42" ry="22" fill="#c8b48a"/><path d="M18 42 L4 30 L6 54Z" fill="#b39d72"/>' + [[40, 36], [70, 48], [56, 30], [82, 38], [48, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#8d7a52"/>`).join('') + '<circle cx="88" cy="32" r="5" fill="#fff"/><circle cx="89" cy="32" r="2.5" fill="#222"/><circle cx="96" cy="40" r="5" fill="#fff"/><circle cx="97" cy="40" r="2.5" fill="#222"/>'],
  scorpion: ['쏨뱅이', '<path d="M18 46 Q50 18 96 38 Q104 44 96 52 Q50 66 18 46Z" fill="#9c5a3c"/><path d="M30 34 L36 16 L44 30 L50 14 L58 28 L66 16 L72 32" fill="#b5694a" stroke="#6d3b26" stroke-width="2"/><path d="M18 46 L4 34 L4 58Z" fill="#8a4a30"/>' + [[40, 46], [58, 50], [74, 44], [50, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#d9a07a"/>`).join('') + '<circle cx="88" cy="40" r="4.5" fill="#fff"/><circle cx="89" cy="40" r="2.2" fill="#222"/>'],
  cuttle: ['갑오징어', '<ellipse cx="62" cy="40" rx="34" ry="18" fill="#a1887f"/><path d="M28 40 Q20 24 30 22 M28 40 Q20 56 30 58" stroke="#8d6e63" stroke-width="5" fill="none"/>' + [0, 1, 2, 3].map(i => `<path d="M96 ${34 + i * 4} Q110 ${30 + i * 5} 116 ${34 + i * 4}" stroke="#8d6e63" stroke-width="3" fill="none"/>`).join('') + [[50, 36], [64, 44], [76, 34], [58, 30]].map(([x, y]) => `<path d="M${x - 5} ${y} L${x + 5} ${y}" stroke="#eee" stroke-width="3"/>`).join('') + '<circle cx="88" cy="38" r="4.5" fill="#fff"/><rect x="85" y="37" width="7" height="2.4" fill="#222"/>'],
  whale: ['고래상어', '<path d="M10 40 Q50 14 106 34 L106 46 Q50 66 10 40Z" fill="#455a64"/><path d="M10 40 L0 24 L2 56Z" fill="#37474f"/>' + [[30, 36], [44, 32], [58, 30], [72, 32], [86, 36], [38, 44], [52, 46], [66, 46], [80, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#eceff1"/>`).join('') + '<rect x="96" y="40" width="10" height="3" fill="#263238"/>'],
  shark: ['모래뱀상어', '<path d="M12 42 Q54 22 108 40 Q54 56 12 42Z" fill="#8d9aa6"/><path d="M50 30 L62 12 L68 32Z" fill="#7b8794"/><path d="M12 42 L0 26 L6 44 L0 58Z" fill="#7b8794"/><circle cx="94" cy="38" r="2.5" fill="#222"/><path d="M96 46 L104 44" stroke="#fff" stroke-width="2"/>'],
  ray: ['가오리', '<path d="M60 14 Q90 30 112 40 Q90 50 60 64 Q30 50 8 40 Q30 30 60 14Z" fill="#37474f"/><path d="M60 64 L60 78" stroke="#37474f" stroke-width="3"/><circle cx="70" cy="34" r="2.5" fill="#fff"/><circle cx="50" cy="34" r="2.5" fill="#fff"/>'],
  turtle: ['바다거북', '<ellipse cx="58" cy="42" rx="32" ry="22" fill="#6d7f3a"/><path d="M40 32 L58 26 L76 32 L76 52 L58 58 L40 52Z" fill="#8a9b52" stroke="#4e5c28" stroke-width="2"/><circle cx="98" cy="40" r="9" fill="#9aa66a"/><ellipse cx="78" cy="18" rx="12" ry="5" fill="#9aa66a" transform="rotate(-30 78 18)"/><ellipse cx="78" cy="66" rx="12" ry="5" fill="#9aa66a" transform="rotate(30 78 66)"/><circle cx="101" cy="37" r="2" fill="#222"/>'],
  nemo: ['흰동가리', '<ellipse cx="60" cy="40" rx="38" ry="20" fill="#ff8f00"/><path d="M22 40 L6 28 L6 52Z" fill="#ff8f00" stroke="#222" stroke-width="2"/>' + [44, 64, 84].map(x => `<rect x="${x - 4}" y="${22 + (x === 64 ? 0 : 4)}" width="8" height="${x === 64 ? 36 : 28}" fill="#fff" stroke="#222" stroke-width="1.5"/>`).join('') + '<circle cx="90" cy="36" r="3" fill="#222"/>'],
};
const creSVG = k => `<svg viewBox="0 0 120 80" width="120" height="80" style="background:#e3f2fd;border-radius:8px">${CRE[k][1]}</svg>`;
const R1H = {
  mybag: () => `<p>내 침낭이에요. 그런데 침낭 속에… 커다란 <b>고래상어 인형 ‘점박이 2호’</b>가 쏙 들어가 있어요! 불룩한 모양이 꼭 사람이 자는 것 같아요.</p><div class="paper" style="font-size:16px">📝 베개 위 쪽지: “곤히 자길래 깨우지 않았어. <b>당직 한바다 선생님</b>께 부탁드렸으니 걱정 마! 야광충 보고 12시 반에 내려올게. — 담임 선생님”</div><p>선생님은 인형을 나로 보셨나 봐요. 그런데… 한바다 선생님은 어디 계시지?</p>`,
  rumor: () => `<p>친구 준호 침낭 위에 펼쳐진 수첩이에요.</p><div class="paper" style="font-size:16px;font-family:serif">👻 <b>바다별 수족관 4대 괴담</b> (준호 조사)<br>① 밤마다 <b>게가 사라지는 수조</b><br>② 큰 수조 위를 지나가는 <b>여덟 팔 그림자</b><br>③ 깊은 바다에서 깜빡이는 <b>유령 불빛</b><br>④ 아무도 없는데 혼자 <b>지지직 꺼지는 전등</b><br><span class="small">“오늘 밤 다 확인한다!!” — 하고 제일 먼저 잠든 준호</span></div>`,
  board: () => `<div class="paper" style="font-size:16px;background:#e1f5fe">🌊 <b>아쿠아 나이트 캠프 — 바다별 수족관에서 하룻밤</b><br>· 여기는 <b>바닷속 20 m</b>, 대형 수조 한가운데 해저 터널!<br>· <b>11:40</b> 야광충 관찰 — 엘리베이터 타고 바다 위 <b>바다별 부두</b>로 · <b>12:00</b> 단체 사진</div><div class="paper" style="font-size:16px">🔎 <b>활동 ② 숨은 바다 친구 찾기</b><br>이 수조의 모래와 바위에는 주변과 <b>똑같은 색·무늬</b>로 몸을 숨긴 친구가 <b>세 마리</b> 있어요. (몸 색을 주변과 비슷하게 해서 숨는 것 = <b>보호색</b>)<br>터널 유리 가까이 가서 찾아보고, 세 친구를 모두 고르면 <b>탐험 키트 상자</b>가 열려요.<br><span class="small">상자 속: 자외선 손전등·채집 병 (활동 ③ 야광 관찰)</span></div>`,
  feed: () => `<p>동쪽 벽 화이트보드: 오늘 저녁 <b>먹이 시간표</b>예요.</p><div class="paper" style="font-size:17px;line-height:2"><b>🍽️ 대형 수조 저녁 먹이 (8월 14일)</b><br>🦈 고래상어 <b>점박이</b> (7시): 크릴 ${MX(1, 3, 4)} kg, 정어리 ${FR(2, 3)} kg<br>🐢 바다거북 <b>느긋이</b> (6시): 해파리 ${FR(1, 2)} kg, 오징어 ${FR(1, 4)} kg<br>🦈 모래뱀상어 형제 (6시 반): 고등어 ${FR(3, 4)} kg씩<br>🐟 정어리 떼: 크릴 가루 조금</div>`,
  desk: () => `<p>터널 동쪽 끝 <b>야간 당직 책상</b>. 배터리 등불만 켜져 있고 아무도 없어요. 이름표: <b>아쿠아리스트 한바다</b>.</p><div class="paper" style="font-size:16px">📋 야간 당직 일지 (8월 14일)<br>23:30 아이들 취침. 한 명은 인형 끌어안고 곤히 잠듦(?)<br>23:38 <b>취수구 물 흐름 약함</b> 경보 — 바깥 거름망에 뭐가 걸렸나?<br>23:41 <b>해콩호</b> 타고 밖에서 취수구 살펴보고 옴. 금방! — 한바다<br><span style="color:#c62828">※ 팔봉이 수조 뚜껑 꼭 잠그기!!</span></div><p class="small">펜꽂이에 <b>형광펜</b>이 꽂혀 있어요. 뚜껑에 “자외선을 비추면 보여요”.</p>`,
  note: uv => uv ? `<p>자외선을 비추자 빈 쪽지에 <b style="color:#76ff03;text-shadow:0 0 6px #76ff03">형광 글씨</b>가 떠올라요!</p><div class="paper" style="font-size:18px;background:#1a0b2e;color:#b2ff59;text-shadow:0 0 6px #76ff03">“수밀문 번호 자꾸 잊어버림!<br>→ <b>점박이 저녁밥 무게</b>야.<br>대분수로 계산해서 <b>자연수 · 분자 · 분모</b> 차례로 누르기!” — 한바다</div>` : `<p>노란 쪽지가 책상에 붙어 있어요. 그런데 <b>아무것도 안 쓰여</b> 있어요. 펜으로 꾹꾹 누른 자국만 희미하게…</p><p class="small">옆 펜꽂이의 형광펜 뚜껑: “자외선을 비추면 보여요”.</p>`,
  plaque: () => `<div class="paper" style="font-size:19px;text-align:center;background:#fff8e1">⚓ <b>바다별 수족관 해저 터널</b><br><b style="font-size:26px">바닷속 20 m</b><br><span class="small">머리 위로 바닷물이 20 m나 쌓여 있어요. 두께 30 cm 아크릴이 물의 힘을 버텨요.</span></div>`,
  liftdoor: () => `<p>서쪽 끝 <b>엘리베이터 홀 수밀문</b>. 빨간 등이 깜빡이고 화면에 글씨가 떠 있어요.</p><div class="paper" style="font-size:16px;background:#ffebee">🚨 <b>누수 감지 — 수밀문 잠금</b><br>엘리베이터: <b>정지</b> (정전)<br>위치: 대형 수조관 동쪽 바닥</div><p class="small">손잡이 바퀴가 꿈쩍도 안 해요. 물이 샌다고?! 😨 비상 전화도 먹통이에요.</p>`,
  shadow: () => `<p>머리 위 유리 밖으로 <b>커다란 그림자</b>가 미끄러지듯 지나가요. 길쭉한 다리가… 하나, 둘, 셋… <b>여덟 개</b>! 다리 끝에서 끝까지 내 키의 세 배는 되겠어요.</p><p>유리에 붙었다 떨어질 때마다 <b>“끼익… 끼익…”</b>. 괴담 ② 여덟 팔 그림자?! 😱</p>`,
  flounder: () => `<p>모래가… 움직였어요! 모래와 똑같은 색, 똑같은 점무늬의 <b>납작한 물고기</b>. 두 눈이 한쪽 위로 몰려 있어요. <b>넙치</b>예요!</p><p class="small">넙치는 몸 색과 무늬를 모래 바닥처럼 바꿔 숨어요(보호색). 숨은 친구 하나 찾았다!</p>`,
  scorpion: () => `<p>바위인 줄 알았는데 눈이 깜빡! 울퉁불퉁 붉은 갈색 바위 무늬에 가시 지느러미… <b>쏨뱅이</b>예요.</p><p class="small">바위와 똑같은 색으로 숨어 있다가 지나가는 작은 물고기를 덥석! 가시에 독이 있어서 만지면 안 돼요.</p>`,
  cuttle: () => `<p>바위 옆에서 갈색 얼룩무늬가 물결처럼 일렁여요. 몸 가장자리 지느러미가 하늘하늘… <b>갑오징어</b>예요!</p><p class="small">갑오징어는 피부 색을 순식간에 바꿔 바위·모래 색으로 숨어요. 숨은 친구 하나 더!</p>`,
};
const room1 = {
  id: 'tunnel', name: '바닷속 터널',
  bounds: { type: 'rect', hw: T1.L - .45, hd: T1.W - .3 },
  start: { x: -15.2, z: .4, yaw: -Math.PI / 2 },
  backStart: { x: 15.4, z: .2, yaw: Math.PI / 2 },
  bg: 0x0c3d5c, exposure: 1.25, models: ['shark', 'whaleshark', 'ray', 'turtle', 'octoBody', 'octoSeg', 'blueWhale', 'fishA', 'fishB', 'kelp', 'coralA', 'coralB', 'coralC', 'sub', 'bagkit'], decoys: ['walkway', 'wc', 'whale'],
  intro: '화장실에서 나오자 “팟!” 불이 꺼졌어요. 파란 비상등만 켜진 바닷속 터널, 친구들 침낭은 모두 텅 비었어요. 방송: “누수 감지 — 수밀문 잠금.” 머리 위에서 “끼익… 끼익…”',
  hints: [
    '가운데 <b>칠판(활동지)</b>을 읽고 터널 유리 가까이에서 모래·바위에 숨은 바다 친구 셋을 찾아요. 동쪽 끝 <b>당직 책상</b>과 <b>먹이 시간표</b>도 살펴봐요.',
    '숨은 친구: 모래와 똑같은 납작한 물고기, 바위와 똑같은 울퉁불퉁 물고기, 피부 색을 바꾸는 오징어 친구. 키트에서 얻은 <b>자외선 손전등</b>을 골라 책상 위 <b>빈 쪽지</b>를 눌러요. 분수의 덧셈은 <b>통분</b>부터!',
    '키트: <b>넙치 · 쏨뱅이 · 갑오징어</b>. 쪽지: 점박이 저녁밥 무게 → 1과 3/4 + 2/3 = 1과 9/12 + 8/12 = 1과 17/12 = 2와 5/12 → 수밀문 <b>2512</b>.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3611;
    const r = { P, camR: c.camera }; const S = new THREE.Group(); P.add(S); const { L, W, B } = T1;
    const hobj = (id, x, y, z, w, h, d, pt, lb, rg) => { const g = new THREE.Group(); g.position.set(x, y, z); hit(c, g, w, h, d); P.add(g); obj(id, g, pt, lb, rg); return g; };
    r.hemi = new THREE.HemisphereLight(0x7fc4ea, 0x14283a, .95); P.add(r.hemi); P.add(new THREE.AmbientLight(0x3f6a8a, .5));
    const moon = new THREE.DirectionalLight(0xa8dcff, 1.15); moon.position.set(6, 22, 4); P.add(moon);
    /* 수조: 모래·바위 벽·물 표면 */
    const sandM = M(0xffffff, { r: .95, map: sandTex(c, [10, 4]) });
    for (const k of [-1, 1]) { const ge = new THREE.PlaneGeometry(60, 17, 48, 14); ge.rotateX(-Math.PI / 2); const p = ge.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) + k * 11.8; p.setZ(i, z); p.setY(i, sandY(x, z)); } ge.computeVertexNormals(); S.add(new THREE.Mesh(ge, sandM)); }
    const tank = new THREE.Mesh(new THREE.BoxGeometry(60, 15, 40), M(0xffffff, { r: .95, map: rockTex(c, [8, 2]), side: THREE.BackSide })); tank.position.set(0, 6.5, 0); S.add(tank);
    const surf = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshBasicMaterial({ color: 0x9fe3ff, map: causticTex(c, 9, [5, 4]), transparent: true, opacity: .22, side: THREE.DoubleSide, depthWrite: false })); surf.rotation.x = Math.PI / 2; surf.position.y = 12.5; P.add(surf); r.surf = surf;
    r.cau = []; for (const k of [-1, 1]) { const ge = new THREE.PlaneGeometry(60, 15, 30, 8); ge.rotateX(-Math.PI / 2); const p = ge.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) + k * 11; p.setZ(i, z); p.setY(i, sandY(x, z) + .04); } const cm = new THREE.Mesh(ge, new THREE.MeshBasicMaterial({ map: causticTex(c, 21 + k, [7, 2]), transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false })); P.add(cm); r.cau.push(cm); }
    /* 바위·산호·다시마 */
    const rk = M(0xffffff, { r: .9, map: rockTex(c, [1, 1]) }); const rocks = [[-14, -6, 1.3], [-11, 7, 1.0], [-5, -9, 1.6], [0, 8.5, 1.2], [7, 4.9, .75], [8.5, -7, 1.4], [11.4, -5.2, .7], [14, 6, 1.5], [-2, -5.5, .6], [3, -11, 1.8], [-8, 11, 1.4], [12.6, 9.5, 1.1], [16, -9, 1.6]];
    rocks.forEach(([x, z, s], i) => { const b = boulder(c, s, rk, i + 3); b.position.set(x, sandY(x, z) + s * .25, z); S.add(b); });
    const cc = [0xff7043, 0xffb74d, 0xba68c8, 0xf06292, 0x4dd0e1, 0xffd54f]; for (let i = 0; i < 30; i++) { const k = i % 2 ? 1 : -1; const x = -16 + rr() * 32, z = k * (4.4 + rr() * 8); const cr = coral(c, i % 3, cc[i % cc.length], .7 + rr() * .7); cr.position.set(x, sandY(x, z), z); S.add(cr); }
    r.kelp = []; for (let i = 0; i < 16; i++) { const north = i < 8; const x = north ? 8.5 + rr() * 6.5 : -15 + rr() * 6, z = north ? -(5.5 + rr() * 6) : 5 + rr() * 6; const kp = kelp(c, 4 + rr() * 4.5); kp.position.set(x, sandY(x, z), z); kp.rotation.y = rr() * 3; P.add(kp); r.kelp.push(kp); }
    /* 숨은 친구 셋 (보호색) */
    const fl = new THREE.Group(); const flM = M(0xffffff, { r: .95, map: c.ctex(128, 64, (g, w, h) => { g.fillStyle = '#c4ae86'; g.fillRect(0, 0, w, h); SEED = 51; for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${130 + rr() * 80 | 0},${110 + rr() * 60 | 0},${70 + rr() * 50 | 0},.7)`; g.fillRect(rr() * w, rr() * h, 2 + rr() * 3, 2 + rr() * 3); } }) });
    const flB = sph(.5, flM, 18); flB.scale.set(1.05, .09, .6); fl.add(flB); const flT = new THREE.Mesh(new THREE.ConeGeometry(.22, .3, 4), flM); flT.rotation.z = Math.PI / 2; flT.scale.set(.18, 1, 1); flT.position.x = -.6; fl.add(flT);
    for (const k of [0, 1]) { const e = at(sph(.045, M(0xd9c9a0, { r: .5 }), 8), .32 + k * .07, .05, -.08 + k * .12); fl.add(e); e.add(at(sph(.025, M(0x1a1a1a), 6), .015, .02, 0)); }
    fl.position.set(-8.5, sandY(-8.5, -4.4) + .03, -4.4); fl.rotation.y = .6; P.add(fl); r.fl = fl; obj('flounder', fl, [-8.5, -2.3], '모래 바닥', 1.6);
    const rkS = boulder(c, .75, rk, 41); rkS.position.set(7.0, sandY(7, 4.7) + .1, 4.7); S.add(rkS);
    const sc = new THREE.Group(); const scM = M(0xffffff, { r: .9, map: c.ctex(128, 64, (g, w, h) => { g.fillStyle = '#7d5a4a'; g.fillRect(0, 0, w, h); SEED = 52; for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(${90 + rr() * 90 | 0},${70 + rr() * 50 | 0},${60 + rr() * 40 | 0},.75)`; g.fillRect(rr() * w, rr() * h, 2 + rr() * 5, 2 + rr() * 4); } }) });
    const scB = sph(.5, scM, 14); scB.scale.set(.62, .28, .26); sc.add(scB); const scH = sph(.17, scM, 10); scH.position.set(.25, .04, 0); scH.scale.set(1, .9, .95); sc.add(scH);
    for (let i = 0; i < 6; i++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(.03, .16, 4), scM); sp.position.set(.14 - i * .07, .16, 0); sc.add(sp); }
    for (const k of [-1, 1]) { const e = at(sph(.03, M(0xc8a07a, { r: .5 }), 6), .34, .1, k * .08); sc.add(e); e.add(at(sph(.016, M(0x111111), 6), .012, 0, 0)); }
    sc.position.set(7.0, sandY(7, 4.7) + .72, 4.45); sc.rotation.set(0, 2.2, .15); P.add(sc); r.sc = sc; obj('scorpion', sc, [7.0, 2.3], '울퉁불퉁 바위', 1.6);
    const cu = new THREE.Group(); const cuM = M(0xffffff, { r: .8, map: c.ctex(128, 64, (g, w, h) => { g.fillStyle = '#7a6a58'; g.fillRect(0, 0, w, h); SEED = 53; for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(${200 + rr() * 50 | 0},${190 + rr() * 40 | 0},${170},.6)`; g.lineWidth = 2 + rr() * 2; g.beginPath(); const x = rr() * w; g.moveTo(x, rr() * h); g.lineTo(x + 8 + rr() * 8, rr() * h); g.stroke(); } }) });
    const cuB = sph(.5, cuM, 16); cuB.scale.set(.7, .26, .34); cu.add(cuB); const skirt = new THREE.Mesh(new THREE.TorusGeometry(.3, .035, 4, 24), cuM); skirt.rotation.x = Math.PI / 2; skirt.scale.set(1.15, .52, 1); cu.add(skirt); r.skirt = skirt;
    for (let i = 0; i < 6; i++) { const t2 = cyl(.012, .025, .26, cuM, 5); t2.rotation.z = Math.PI / 2; t2.position.set(.45, -.02, (i - 2.5) * .028); cu.add(t2); }
    for (const k of [-1, 1]) cu.add(at(sph(.03, M(0xe0d6c0, { r: .5 }), 6), .26, .06, k * .14));
    cu.position.set(11.6, sandY(11.6, -4.5) + .55, -4.5); cu.rotation.y = -.4; P.add(cu); r.cu = cu; obj('cuttle', cu, [11.6, -2.3], '바위 옆 얼룩무늬', 1.6);
    /* 큰 바다 친구들 */
    r.whale = shark(c, 6.6, 0x455a64, spotTex(c)); r.whale.scale.y = 1.15; P.add(r.whale); obj('whale', r.whale, [0, 0], '고래상어 점박이', 30);
    r.sharks = [shark(c, 2.5), shark(c, 2.3, 0x8b96a0)]; r.sharks.forEach(s => P.add(s));
    r.rays = [ray(c, 2.4), ray(c, 1.8, 0x4e5b63)]; r.rays.forEach(s => P.add(s)); r.turtle = turtle(c, 1.1); P.add(r.turtle);
    r.schools = [school(c, 70, { cols: [0xcfd8dc, 0xb0bec5, 0xe0f7fa], size: .32, R: 4, ex: 1.6, x: -6, y: 6.2, z: -7.5, speed: 1.4, spread: 2.2, arc: 1.6 }), school(c, 45, { cols: [0xffd54f, 0xffca28, 0x4fc3f7], size: .26, R: 3, x: 9, y: 2.5, z: 7.8, speed: 1.1, spread: 1.6, arc: 2.5, dir: -1 }), school(c, 36, { cols: [0x29b6f6, 0x26c6da], size: .18, R: 2.2, x: -12, y: 2.4, z: 8.2, speed: .9, spread: 1.2, arc: 3 })];
    r.schools.forEach(s => P.add(s));
    /* 여덟 팔 그림자(탈출한 팔봉이) */
    const shG = new THREE.Group(); shG.visible = false; P.add(shG); const shI = new THREE.Group(); shI.rotation.y = -Math.PI / 2; shG.add(shI); const oc = octopus(c, 1.7, 0, true); shI.add(oc); r.shG = shG; r.oc = oc;
    obj('shadow', shG, [0, 0], '여덟 팔 그림자', 30);
    /* 터널: 바닥·무빙워크·아래 벽·아크릴·철 테 */
    const floorT = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#26323c'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); } }, [17, 3]);
    const fl0 = new THREE.Mesh(new THREE.PlaneGeometry(2 * L, 2 * W), M(0xffffff, { r: .5, m: .1, map: floorT })); fl0.rotation.x = -Math.PI / 2; S.add(fl0);
    r.fcau = new THREE.Mesh(new THREE.PlaneGeometry(2 * L, 2 * W), new THREE.MeshBasicMaterial({ map: causticTex(c, 33, [9, 2]), transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false })); r.fcau.rotation.x = -Math.PI / 2; r.fcau.position.y = .125; P.add(r.fcau);
    const wkT = c.ctex(128, 64, (g, w, h) => { g.fillStyle = '#1b1f23'; g.fillRect(0, 0, w, h); g.fillStyle = '#2e353c'; for (let i = 0; i < 16; i++) g.fillRect(i * 8, 0, 3, h); }, [40, 1]);
    S.add(at(box(2 * L - .4, .1, 1.5, M(0xffffff, { r: .6, map: wkT })), 0, .05, -2.15)); for (const z of [-2.92, -1.38]) S.add(at(box(2 * L - .4, .11, .06, M(0xffd600, { r: .5 })), 0, .055, z));
    S.add(at(box(.5, .12, 1.5, M(0x9e9e9e, { m: .6, r: .35 })), -L + .6, .06, -2.15)); S.add(at(box(.5, .12, 1.5, M(0x9e9e9e, { m: .6, r: .35 })), L - .6, .06, -2.15));
    hobj('walkway', -4, .1, -2.15, 3, .25, 1.5, [-4, -2.1], '무빙워크', 1.2);
    const baseM = M(0x37474f, { r: .7, m: .2 }); for (const k of [-1, 1]) { S.add(at(box(2 * L, B, .3, baseM), 0, B / 2, k * (W + .12))); S.add(at(box(2 * L, .06, .08, M(0x00b0ff, { e: 0x00b0ff, ei: 1.4 })), 0, B - .08, k * (W - .05))); }
    for (let x = -L + 1; x < L; x += 2) for (const k of [-1, 1]) S.add(at(box(.18, .03, .08, M(0x80d8ff, { e: 0x80d8ff, ei: 1.2 })), x, .02, k * (W - .25)));
    const acr = new THREE.Mesh(new THREE.CylinderGeometry(W, W, 2 * L, 48, 1, true, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0xcdefff, roughness: .05, metalness: .1, transparent: true, opacity: .1, side: THREE.DoubleSide, depthWrite: false })); acr.rotation.z = Math.PI / 2; acr.position.y = B; acr.renderOrder = 2; P.add(acr);
    const ribM = M(0x546e7a, { m: .6, r: .35 }); for (let x = -L + 2; x <= L - 2; x += 4) { const rb = new THREE.Mesh(new THREE.TorusGeometry(W + .04, .06, 6, 28, Math.PI), ribM); rb.rotation.y = Math.PI / 2; rb.position.set(x, B, 0); S.add(rb); }
    /* 양 끝 벽(아치 모양) */
    const archShape = (R0) => { const s = new THREE.Shape(); s.moveTo(-R0, 0); s.lineTo(-R0, B); for (let i = 0; i <= 28; i++) { const a = Math.PI - i / 28 * Math.PI; s.lineTo(R0 * Math.cos(a), B + R0 * Math.sin(a)); } s.lineTo(R0, 0); s.closePath(); return s; };
    const wallM = M(0x455a64, { r: .8, m: .15, side: THREE.DoubleSide }); for (const k of [-1, 1]) { const w = new THREE.Mesh(new THREE.ShapeGeometry(archShape(W + .3)), wallM); w.rotation.y = k * -Math.PI / 2; w.position.x = k * L; S.add(w); }
    const sdoor = (x, k) => { const g = new THREE.Group(); g.position.set(x, 0, -1.0); g.rotation.y = k * -Math.PI / 2; const fr = M(0x607d8b, { m: .55, r: .35 }); g.add(at(box(1.5, 2.45, .12, fr), 0, 1.22, .02)); const leaf = new THREE.Group(); leaf.position.set(-.6, 0, .1); g.add(leaf); const lf = at(box(1.2, 2.1, .1, M(0x78909c, { m: .5, r: .4 })), .6, 1.13, 0); leaf.add(lf); const wh = new THREE.Mesh(new THREE.TorusGeometry(.2, .03, 6, 18), M(0xffb300, { m: .4, r: .4 })); wh.position.set(.6, 1.2, .08); leaf.add(wh); for (let i = 0; i < 3; i++) { const sp = box(.4, .025, .025, M(0xffb300)); sp.rotation.z = i * 1.047; sp.position.copy(wh.position); leaf.add(sp); } const al = at(sph(.09, M(0xff1744, { e: 0xff1744, ei: 2 }), 10), 0, 2.6, .1); g.add(al); return { g, leaf, al }; };
    const dE = sdoor(L - .02, 1), dW = sdoor(-L + .02, -1); S.add(dW.g); P.add(dE.g); r.dE = dE; r.alW = dW.al;
    obj('door', dE.g, [L - 1.0, -1.0], '동쪽 수밀문', 1.3); hobj('liftdoor', -L + .25, 1.2, -1.0, .3, 2.4, 1.5, [-L + 1, -1], '엘리베이터 홀 수밀문', 1.3);
    const kpd = screen(c, .32, .42, 128, 168, (q, w, h) => { q.fillStyle = '#11181d'; q.fillRect(0, 0, w, h); q.fillStyle = '#00e676'; q.fillRect(10, 8, w - 20, 26); TXT(q, '* * * *', w / 2, 27, 16, '#06210f'); for (let i = 0; i < 12; i++) { const x = 18 + (i % 3) * 36, y = 46 + Math.floor(i / 3) * 29; q.fillStyle = '#37474f'; q.fillRect(x, y, 28, 22); TXT(q, '123456789*0#'[i], x + 14, y + 17, 15, '#fff'); } }); kpd.position.set(L - .05, 1.35, .05); kpd.rotation.y = -Math.PI / 2; P.add(kpd);
    const wcD = new THREE.Group(); wcD.position.set(-L + .05, 0, 1.9); wcD.rotation.y = Math.PI / 2; wcD.add(at(box(1.0, 2.1, .08, M(0x90a4ae, { r: .5 })), 0, 1.05, 0)); const wcl = label(c, .5, .3, '🚻 화장실', '#eceff1', '#263238', 40); wcl.position.set(0, 1.75, .05); wcD.add(wcl); S.add(wcD); hobj('wc', -L + .2, 1, 1.9, .2, 2, 1, [-L + 1, 1.9], '화장실 문', 1.2);
    for (const k of [-1, 1]) { const ex = label(c, .7, .26, '🏃 비상구', '#1b5e20', '#ffffff', 40); ex.material.color.setScalar(1.6); ex.position.set(k * (L - .06), 2.85, -1.0); ex.rotation.y = k * -Math.PI / 2; S.add(ex); }
    /* 수심 안내판 */
    const pl = screen(c, .9, .9, 256, 256, (q, w, h) => { q.fillStyle = '#b8892e'; q.beginPath(); q.arc(w / 2, h / 2, w / 2 - 2, 0, 7); q.fill(); q.fillStyle = '#ffe9b0'; q.beginPath(); q.arc(w / 2, h / 2, w / 2 - 14, 0, 7); q.fill(); TXT(q, '⚓ 해저 터널', w / 2, 74, 28, '#5d4012'); TXT(q, '바닷속', w / 2, 120, 30, '#5d4012'); TXT(q, '20 m', w / 2, 182, 62, '#8d1b1b'); }, { transparent: true }); pl.position.set(L - .06, 1.85, 1.0); pl.rotation.y = -Math.PI / 2; P.add(pl); obj('plaque', pl, [L - 1.2, 1.0], '수심 안내판', 1.4);
    const pl2 = pl.clone(); pl2.position.set(-L + .06, 3.0, 1.9); pl2.rotation.y = Math.PI / 2; S.add(pl2);
    /* 먹이 시간표(동쪽 벽) */
    const fb = screen(c, 1.5, 1.0, 384, 256, (q, w, h) => { q.fillStyle = '#fafafa'; q.fillRect(0, 0, w, h); q.strokeStyle = '#90a4ae'; q.lineWidth = 8; q.strokeRect(4, 4, w - 8, h - 8); TXT(q, '🍽️ 저녁 먹이', w / 2, 44, 30, '#1565c0'); TXT(q, '🦈 점박이: 크릴 · 정어리', w / 2, 100, 22, '#263238'); TXT(q, '🐢 느긋이: 해파리 · 오징어', w / 2, 146, 22, '#263238'); TXT(q, '🦈 모래뱀상어: 고등어', w / 2, 192, 22, '#263238'); TXT(q, '(눌러서 자세히)', w / 2, 234, 16, '#78909c'); }); fb.position.set(L - .06, 1.6, 2.35); fb.rotation.y = -Math.PI / 2; P.add(fb); obj('feed', fb, [L - 1.3, 2.2], '먹이 시간표', 1.4);
    /* 당직 책상 */
    const dk = new THREE.Group(); dk.position.set(14.3, 0, 2.45); P.add(dk); const wood = M(0x8d6e63, { r: .7 }); dk.add(at(box(1.5, .06, .7, wood), 0, .76, 0)); for (const [x, z] of [[-.68, -.3], [.68, -.3], [-.68, .3], [.68, .3]]) dk.add(at(box(.05, .76, .05, M(0x5d4037)), x, .38, z));
    const lant = new THREE.Group(); lant.position.set(-.45, .79, .05); dk.add(lant); lant.add(at(cyl(.09, .1, .22, M(0xfff3c4, { e: 0xffcc66, ei: 1.6 }), 10), 0, .12, 0)); lant.add(at(cyl(.1, .1, .03, M(0x424242), 10), 0, .245, 0)); const ll = new THREE.PointLight(0xffc870, 5, 6, 1.3); ll.position.set(-.45, 1.1, .05); dk.add(ll);
    const clip = at(box(.26, .015, .34, M(0xa1887f)), .1, .79, .05); clip.rotation.y = .2; dk.add(clip); clip.add(at(box(.22, .005, .28, M(0xffffff)), 0, .01, .02)); dk.add(at(cyl(.05, .045, .1, M(0x4fc3f7, { r: .5 }), 10), .55, .84, -.15)); dk.add(at(cyl(.04, .04, .12, M(0x546e7a), 8), .62, .85, .18)); for (let i = 0; i < 3; i++) dk.add(at(cyl(.008, .008, .15, M([0xc6ff00, 0xff4081, 0x40c4ff][i], { e: [0xc6ff00, 0xff4081, 0x40c4ff][i], ei: .5 }), 5), .6 + i * .02, .92, .18));
    const chair = new THREE.Group(); chair.position.set(0, 0, -.65); dk.add(chair); chair.add(at(box(.46, .06, .44, M(0x37474f)), 0, .46, 0)); chair.add(at(box(.46, .5, .06, M(0x37474f)), 0, .72, -.2)); chair.add(at(cyl(.03, .03, .44, M(0x9e9e9e), 6), 0, .22, 0));
    const nt = new THREE.Group(); nt.position.set(14.25, .795, 2.27); P.add(nt); const ntp = new THREE.Mesh(new THREE.PlaneGeometry(.2, .2), M(0xfff176, { r: .8 })); ntp.rotation.x = -Math.PI / 2; nt.add(ntp);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(.2, .2), new THREE.MeshBasicMaterial({ map: c.ctex(128, 128, (q, w, h) => { q.clearRect(0, 0, w, h); q.shadowColor = '#76ff03'; q.shadowBlur = 8; TXT(q, '수밀문 =', w / 2, 34, 18, '#b2ff59'); TXT(q, '점박이', w / 2, 66, 22, '#b2ff59'); TXT(q, '저녁밥 무게', w / 2, 98, 18, '#b2ff59'); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); glow.rotation.set(-Math.PI / 2, 0, Math.PI); glow.position.y = .004; glow.visible = false; nt.add(glow); r.glow = glow;
    hobj('desk', 15.0, .45, 2.5, .7, .9, .8, [14.0, 1.1], '당직 책상', 1.4); obj('note', nt, [14.0, 1.2], '노란 쪽지', 1.4);
    col(14.3, 2.5, .9);
    /* 침낭들 */
    const bagCols = [0xe53935, 0x1e88e5, 0x43a047, 0xfdd835, 0x8e24aa, 0xfb8c00, 0x00897b]; const bags = new THREE.Group(); S.add(bags);
    for (let i = 0; i < 26; i++) { const x = -11.4 + i * .93; if (Math.abs(x + 1.6) < .5 || Math.abs(x - 2.6) < .6) continue; const g = new THREE.Group(); g.position.set(x, 0, 1.45 + (i % 2) * .12); g.rotation.y = (rr() - .5) * .15; bags.add(g); const bm = M(bagCols[i % 7], { r: .85 }); { const cb = campBag(c, bagCols[i % 7]); if (cb) { cb.rotation.y = Math.PI; cb.scale.setScalar(.95); g.add(cb); if (i % 3 === 0) g.add(at(box(.3, .3, .18, M(bagCols[(i + 3) % 7], { r: .8 })), .2, .15, -1.1)); continue; } } const bb = box(.78, .14, 1.75, bm); bb.position.y = .07; g.add(bb); const flap = box(.76, .04, .7, bm); flap.position.set(.12, .16, -.25); flap.rotation.set(.08, 0, -.25); g.add(flap); g.add(at(box(.6, .12, .34, M(0xf5f5f5, { r: .9 })), 0, .13, .7)); if (i % 3 === 0) g.add(at(box(.3, .3, .18, M(bagCols[(i + 3) % 7], { r: .8 })), .2, .15, -1.1)); }
    const my = new THREE.Group(); my.position.set(-12.5, 0, 1.4); P.add(my); const mb = campBag(c, 0x5c6bc0); if (mb) { mb.rotation.y = Math.PI; my.add(mb); } else { my.add(at(box(.82, .16, 1.8, M(0x5c6bc0, { r: .85 })), 0, .08, 0)); my.add(at(box(.6, .12, .34, M(0xf5f5f5, { r: .9 })), 0, .14, .72)); }
    const plush = shark(c, 1.15, 0x5c8fc7, spotTex(c, '#5c8fc7')); plush.position.set(0, .3, -.05); plush.rotation.set(0, Math.PI / 2, Math.PI / 2 * .0); plush.scale.y = 1.4; my.add(plush); obj('mybag', my, [-12.5, -.2], '내 침낭', 1.4);
    const nb = new THREE.Group(); nb.position.set(-5.8, .17, 1.5); P.add(nb); nb.add(at(box(.34, .03, .24, M(0xffffff, { r: .8 })), 0, 0, 0)); nb.add(at(box(.34, .035, .02, M(0xe53935)), 0, 0, -.12)); obj('rumor', nb, [-5.8, .1], '친구 수첩', 1.4);
    /* 칠판(활동지)·탐험 키트 */
    const bd = signBoard(c, 1.4, 1.0, 360, 256, (q, w, h) => { q.fillStyle = '#fdfdfd'; q.fillRect(0, 0, w, h); TXT(q, '🌊 아쿠아 나이트 캠프', w / 2, 40, 26, '#0277bd'); TXT(q, '바닷속 20 m 해저 터널', w / 2, 82, 20, '#37474f'); TXT(q, '11:40 야광충 관찰 (부두)', w / 2, 120, 20, '#37474f'); TXT(q, '🔎 활동② 숨은 바다 친구', w / 2, 170, 22, '#c62828'); TXT(q, '세 마리를 찾아요!', w / 2, 210, 20, '#c62828'); }, .55); bd.position.set(-1.6, 0, 2.7); bd.rotation.y = Math.PI; P.add(bd); obj('board', bd, [-1.6, 1.4], '캠프 칠판', 1.4); col(-1.6, 2.7, .55);
    const kit = new THREE.Group(); kit.position.set(2.6, 0, 2.55); P.add(kit); kit.add(at(box(.8, .45, .5, M(0xff7043, { r: .6 })), 0, .225, 0)); const lid = new THREE.Group(); lid.position.set(0, .45, .25); kit.add(lid); lid.add(at(box(.82, .06, .52, M(0xff8a65, { r: .6 })), 0, .03, -.25)); r.kitLid = lid;
    const kl = label(c, .6, .14, '바다 탐험 키트', '#ffffff', '#bf360c', 40); kl.position.set(0, .3, -.255); kl.rotation.y = Math.PI; kit.add(kl); obj('kit', kit, [2.6, 1.3], '바다 탐험 키트', 1.4); col(2.6, 2.6, .45);
    const S2 = flatten(c, S); P.remove(S); P.add(S2);
    /* 비상등 */
    for (const x of [-12, -4, 4, 12]) { const pl3 = new THREE.PointLight(0x4fc3f7, 4, 9, 1.3); pl3.position.set(x, 2.6, 0); P.add(pl3); }
    r.alarmL = new THREE.PointLight(0xff1744, 0, 6, 1.5); r.alarmL.position.set(L - 1, 2.6, -1); P.add(r.alarmL);
    return r;
  },
  objects: {
    mybag(a) { a.done('mybag'); a.look('🛏️ 내 침낭', R1H.mybag(), 'n1_bag'); },
    rumor(a) { a.done('rumor'); a.look('📓 준호의 괴담 수첩', R1H.rumor(), 'n1_rumor'); },
    board(a) { a.done('board'); a.look('🌊 캠프 칠판', R1H.board(), 'n1_board'); },
    feed(a) { a.done('feed'); a.look('🍽️ 먹이 시간표', R1H.feed(), 'n1_feed'); },
    desk(a) { a.done('desk'); a.look('📋 당직 책상', R1H.desk(), 'n1_desk'); },
    note(a, sel) { if (sel === 'uv') { a.setFlag('noteUV'); a.done('note'); return a.look('🟨 빈 쪽지 + 자외선', R1H.note(true), 'n1_note'); } if (sel) return a.wrongItem(); if (a.flag('noteUV')) return a.look('🟨 형광 쪽지', R1H.note(true)); a.look('🟨 노란 쪽지', R1H.note(false)); },
    plaque(a) { a.done('plaque'); a.look('⚓ 수심 안내판', R1H.plaque(), 'n1_depth'); },
    liftdoor(a) { a.done('liftdoor'); a.look('🚨 엘리베이터 홀 수밀문', R1H.liftdoor(), 'n1_alarm'); },
    shadow(a) { if (!a.refsOf(0).shG.visible) return; a.setFlag('sawShadow'); a.look('🐙 여덟 팔 그림자', R1H.shadow(), 'n1_shadow'); },
    flounder(a, sel) { if (sel) return a.wrongItem(); a.setFlag('f_flounder'); a.look('🔎 숨은 친구 ①', R1H.flounder(), 'n1_flounder'); },
    scorpion(a, sel) { if (sel) return a.wrongItem(); a.setFlag('f_scorpion'); a.look('🔎 숨은 친구 ②', R1H.scorpion(), 'n1_scorpion'); },
    cuttle(a, sel) { if (sel) return a.wrongItem(); a.setFlag('f_cuttle'); a.look('🔎 숨은 친구 ③', R1H.cuttle(), 'n1_cuttle'); },
    kit(a, sel) { if (sel) return a.wrongItem(); if (a.flag('kitOpen')) return a.toast('탐험 키트 상자는 비었어요. 자외선 손전등과 채집 병은 내가 챙겼어요!', 1800);
      const n = ['f_flounder', 'f_scorpion', 'f_cuttle'].filter(f => a.flag(f)).length;
      a.lock({ type: 'pick', title: '🧰 바다 탐험 키트', intro: `<p>뚜껑 자물쇠에 바다 친구 카드 여덟 장이 붙어 있어요. <b>이 수조 모래·바위에 몸을 숨긴 친구 세 마리</b>를 골라 눌러요.</p><p class="small">지금까지 찾은 친구: ${n}마리</p>`, items: Object.keys(CRE).map(k => ({ k, n: CRE[k][0], svg: creSVG(k) })), need: ['flounder', 'scorpion', 'cuttle'],
        no: '딩— 다시 찾아봐요. 헤엄쳐 다니며 잘 보이는 친구가 아니라, 모래·바위와 똑같은 색으로 숨은 친구예요!', ok: '딸깍! 키트 상자가 열렸어요.',
        onSolve: () => { a.setFlag('kitOpen'); a.done('kit'); a.done('board'); a.give('uv', '보라색 빛을 비추면 형광 물질이 반짝여요. 소지품에서 골라 비춰 봐요!'); setTimeout(() => a.give('jar', '뚜껑을 돌려 여는 투명한 플라스틱 병이에요.'), 1800); } }); },
    door(a, sel) { if (sel) return a.wrongItem(); if (a.flag('r1open')) return a.goRoom(1);
      a.lock({ type: 'number', title: '🔒 동쪽 수밀문 비상 해제', intro: '<p>수밀문 옆 번호판: <b>“비상 해제 번호를 누르세요.”</b> 화면에 빨간 글씨 “누수 감지 — 대형 수조관 동쪽 바닥”.</p>', placeholder: '번호', max: 6, answer: ['2512'],
        wrong: v => { const s = String(v).replace(/\D/g, ''); if (s === '157') return '분모는 분모끼리, 분자는 분자끼리 더하면 안 돼요! 분모를 같게(통분) 만든 다음 더해요.'; if (s === '11712') return '17/12는 가분수예요. 1과 5/12로 바꿔서 자연수에 더해요!'; if (s === '21712' || s === '3512') return '자연수 부분을 다시 세어 봐요. 1 + 1 = 2예요.'; if (s === '1712' || s === '512') return '대분수의 숫자를 모두: 자연수 · 분자 · 분모 차례로!'; return null; },
        no: '삐— 틀렸어요. 점박이 저녁밥(크릴 + 정어리) 무게를 대분수로 구해서 자연수 → 분자 → 분모 차례로 눌러요.', ok: '삑! 철컥— 수밀문 바퀴가 스르르 돌아가요!',
        onSolve: () => { a.setFlag('r1open'); a.done('door'); a.note('n1_depth', '⚓ 수심 안내판', R1H.plaque()); setTimeout(() => a.goRoom(1), 1500); } }); },
    walkway(a) { a.toast('무빙워크: 정전으로 멈췄어요. 그냥 걸어서 가요!', 1600); },
    wc(a) { a.toast('방금 나온 화장실이에요. 비상등만 켜져 있고 아무도 없어요.', 1700); },
    whale(a) { a.toast('고래상어 점박이가 커다란 입을 벌리고 천천히 지나가요. 세상에서 제일 큰 물고기!', 2200); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 0);
    if (S.room === 0) roomView(r, a, 0x0c3d5c, 4, 36, 80);
    const t = tt; for (const cm of r.cau) { cm.material.map.offset.set(t * .012, t * .007); } r.fcau.material.map.offset.set(-t * .01, t * .006); r.surf.material.map.offset.set(t * .01, -t * .008);
    /* 고래상어: 기울인 타원으로 터널 위를 지나감 */
    { const an = t * .07, ca = Math.cos(.5), sa = Math.sin(.5); const lx = Math.cos(an) * 17, lz = Math.sin(an) * 7.5; const x = lx * ca - lz * sa, z = lx * sa + lz * ca; const dx0 = -Math.sin(an) * 17, dz0 = Math.cos(an) * 7.5; const dx = dx0 * ca - dz0 * sa, dz = dx0 * sa + dz0 * ca; r.whale.position.set(x, 6.6 + Math.sin(t * .2) * .3, z); r.whale.rotation.set(0, yawX(dx, dz), 0); r.whale.userData.tail.rotation.y = Math.sin(t * 1.6) * .25; }
    r.sharks.forEach((s, i) => { const o = i ? { x: 3, y: 3.4, z: 8.5, rx: 12, rz: 3.4, w: -.11 } : { x: -2, y: 2.6, z: -8.5, rx: 13, rz: 3.6, w: .12 }; const an = t * o.w + i * 2; s.position.set(o.x + Math.cos(an) * o.rx, o.y + Math.sin(t * .5 + i) * .2, o.z + Math.sin(an) * o.rz); s.rotation.y = yawX(-Math.sin(an) * o.rx * Math.sign(o.w), Math.cos(an) * o.rz * Math.sign(o.w)); s.userData.tail.rotation.y = Math.sin(t * 3 + i) * .35; });
    r.rays.forEach((s, i) => { const o = i ? { x: -3, y: 1.8, z: 9, rx: 7, rz: 3, w: .1 } : { x: -8, y: 5.4, z: 0, rx: 6.5, rz: 6.5, w: -.13 }; const an = t * o.w + i; s.position.set(o.x + Math.cos(an) * o.rx, o.y + Math.sin(t * .6 + i) * .25, o.z + Math.sin(an) * o.rz); s.rotation.y = yawX(-Math.sin(an) * o.rx * Math.sign(o.w), Math.cos(an) * o.rz * Math.sign(o.w)); s.rotation.z = Math.sin(t * .5) * .1; for (const [k, wg] of s.userData.wings.entries()) wg.rotation.x = (k ? -1 : 1) * Math.sin(t * 1.4 + i) * .35; });
    { const an = -t * .09; const tu = r.turtle; tu.position.set(7 + Math.cos(an) * 5.6, 5.0 + Math.sin(t * .3) * .3, Math.sin(an) * 5.6); tu.rotation.y = yawX(Math.sin(an) * 5.6, -Math.cos(an) * 5.6); for (const [pg, k, front] of tu.userData.fl) pg.rotation.x = k * Math.sin(t * 1.5 + (front ? 0 : 1.2)) * (front ? .45 : .25); }
    r.schools.forEach(s => schoolStep(a, s, t)); kelpStep(r.kelp, t);
    r.skirt.scale.x = 1.15 + Math.sin(t * 5) * .05; r.cu.position.y = sandY(11.6, -4.5) + .55 + Math.sin(t * .8) * .05;
    /* 숨은 친구는 눌러 찾으면 살짝 움직여 보임 */
    if (a.flag('f_flounder')) r.fl.position.y = sandY(-8.5, -4.4) + .03 + Math.max(0, Math.sin(t * 1.3)) * .05;
    /* 여덟 팔 그림자: 처음엔 18초 뒤, 그다음 70초마다(수밀문을 열기 전까지) */
    if (live && !a.flag('r1open')) { r.shT = (r.shT ?? -18) + dt; if (r.shT > 0 && !r.shG.visible) { r.shG.visible = true; r.shX = clamp((S.x || 0) + 3.5, -13, 13); r.shK = 0; if (!modalOn()) a.toast('머리 위에서 “끼익… 끼익…” 😨 커다란 그림자가 유리 위를 지나가요!', 2600); } }
    if (r.shG.visible) { r.shK += dt / 11; const th = -1.45 + r.shK * 2.9; const R0 = T1.W + .55; r.shG.position.set(r.shX + Math.sin(r.shK * 6) * .3, T1.B + Math.cos(th) * R0, Math.sin(th) * R0); r.shG.rotation.set(th, 0, 0); octoPose(r.oc, t, .08, .3, 2.6); if (live && Math.floor(r.shK * 8) !== r.shB) { r.shB = Math.floor(r.shK * 8); if (r.shB % 2 === 0) a.beep(1600 + r.shB * 40, .05, 'square', .02); }
      if (r.shK >= 1) { r.shG.visible = false; r.shT = -70; } }
    /* 자외선: 쪽지 형광 글씨 */
    r.glow.visible = a.sel === 'uv';
    /* 경보등 깜빡 · 문 열기 */
    const blink = (Math.sin(t * 5) > 0) && !a.flag('r1open'); r.dE.al.material.emissiveIntensity = blink ? 2.4 : .3; r.alW.material.emissiveIntensity = Math.sin(t * 5) > 0 ? 2.4 : .3; r.alarmL.intensity = blink ? 3 : 0;
    if (a.flag('r1open')) { r.dE.leaf.rotation.y = Math.max(-1.6, r.dE.leaf.rotation.y - dt * 1.4); r.dE.al.material.color.setHex(0x00e676); r.dE.al.material.emissive.setHex(0x00e676); }
    if (a.flag('kitOpen')) r.kitLid.rotation.x = Math.max(-1.9, r.kitLid.rotation.x - dt * 2.5);
  },
};
/* ===================== 방 2: 대형 수조관 (32×22 m, 높이 10 m, 북쪽 24 m 큰 창 너머 진짜 바다) ===================== */
const H2 = { W: 16, D: 11, H: 10 };
const SUBH = '2와 1/4';
const R2H = {
  window: on => on ? `<p>투광등이 켜지자 큰 창 밖 바다가 환하게 보여요. 산호 바위, 쥐가오리, 반짝이는 물고기 떼… 그리고 창 바로 앞에 떠 있는 <b>노란 잠수정</b>!</p><p>둥근 유리창 속에서 누군가 손을 크게 흔들어요. 이름표: <b>한바다</b>. 깊은 바다의 <b>유령 불빛</b>은 이 잠수정 불빛이었어요! (괴담 ③)</p>` : `<p>천장까지 닿는 <b>큰 창</b> 밖은 진짜 바다예요. 정전으로 투광등이 꺼져 새까매요.</p><p>저 멀리 어둠 속에서 <b>불빛 두 개</b>가 깜빡… 깜빡… 하며 천천히 움직여요. 괴담 ③ <b>깊은 바다의 유령 불빛</b>?! 😨</p>`,
  octosign: () => `<div class="paper" style="font-size:16px;background:#fff3e0">🐙 <b>대왕문어 팔봉이</b><br>· 그물에 걸려 다친 채 <b>등대 바위</b> 근처에서 구조됐어요. 잘린 다리 하나가 <b>다시 자라는 중</b>!<br>· 팔을 쭉 펴면 끝에서 끝까지 <b>4 m</b>.<br>· 뼈가 없어서 <b>부리보다 큰 틈</b>이면 어디든 빠져나가요. (탈출 명수!)<br>· 마음에 드는 조개·병뚜껑·반짝이는 물건을 모아 <b>굴 앞을 꾸며요</b>.<br>· 다 나아서 <b>8월 15일</b>, 원래 살던 등대 바위로 돌려보내요(방류).</div>`,
  tank: (card) => `<p>팔봉이 수조가… <b>텅 비었어요</b>! 뚜껑이 옆으로 밀려 있고, 수조 가장자리부터 바닥까지 물이 줄줄.</p><p>수조 바닥 바위 굴 앞에 조개껍데기, 병뚜껑, 숟가락… 팔봉이의 보물들이 놓여 있어요.${card ? '' : ' 그 사이에 <b>반짝이는 카드</b> 한 장! 물이 깊어서 손이 안 닿아요.'}</p>`,
  trail: () => `<p>문어 수조에서 시작된 <b>젖은 물 자국</b>이 바닥을 가로질러 남쪽 계단까지 이어져요. 자국마다 <b>동그란 빨판 무늬</b>가 찍혀 있어요.</p><p>누수 경보가 울린 ‘대형 수조관 동쪽 바닥’이 바로 여기예요. 물이 샌 게 아니라… <b>누가 물을 묻히고 기어간 거예요</b>! (반전 ① 누수의 정체)</p>`,
  sensor: () => `<div class="paper" style="font-size:16px;background:#ffebee">💧 <b>누수 감지기 3번</b> — 상태: <b>물 닿음!</b><br>물이 닿으면 모든 수밀문을 잠그고 엘리베이터를 멈춰요.</div><p>감지기 위로 빨판 무늬 물 자국이 지나가요. 수족관이 새는 게 아니었어요. 휴!</p>`,
  stairs: () => `<p>남쪽 벽 계단 위는 <b>대형 수조 먹이 주는 곳</b>. 문은 잠겼지만 문 아래 <b>2 cm 틈</b>으로 물 자국이 쏙 들어갔어요.</p><p>대형 수조는 바로 바닷속 터널을 감싼 그 수조! 터널 위를 지나간 <b>여덟 팔 그림자</b>는… 팔 길이 4 m의 <b>대왕문어 팔봉이</b>였어요! (반전 ②)</p>`,
  lamp: () => `<p>문어 수조 위 <b>조명</b>이 흠뻑 젖어 있어요. 전구 속에서 <b>지지직, 탁!</b> 작은 불꽃이 튀어요.</p><div class="paper" style="font-size:15px">⚠️ 이 전등 아래 바닥에 물을 쏜 자국이 동그랗게 퍼져 있어요.</div><p>팔봉이가 수조 위 불빛에 물을 쏘아 전등이 고장 나고, 그 바람에 <b>정전</b>이 된 거예요! 괴담 ④ <b>혼자 꺼지는 전등</b>도 팔봉이 장난이었나 봐요. (반전 ③)</p>`,
  crabs: () => `<p><b>꽃게 수조</b>. 이름표에는 “꽃게 <b>12마리</b>”인데 지금 보이는 건 <b>7마리</b>뿐이에요. 수조 뚜껑 틈에 빨판 자국이…</p><p>괴담 ① <b>게가 사라지는 수조</b>의 범인은 밤마다 산책 나와 게를 훔쳐 먹고 돌아간 팔봉이! (사육사 일지에도 적혀 있어요)</p>`,
  log: () => `<div class="paper" style="font-size:15px">📋 <b>사육사 일지 — 팔봉이</b> (한바다)<br>8/9 꽃게 수조 꽃게가 또 줄었다. 밤에 CCTV를 보니… 팔봉이가 수조를 넘어가 게를 먹고 <b>제 수조로 돌아감</b>! 범인 발견.<br>8/11 조명을 켜면 <b>물을 찍 쏘아</b> 끄려고 함. 밝은 게 싫은가 보다.<br>8/12 놀이 시간: <b>뚜껑 병에 새우</b>를 넣어 주면 뚜껑을 돌려 열고 먹음. 천재!<br>8/13 내 <b>출입 카드</b>를 낚아채서 굴 앞에 꾸며 둠. 내일 먹이 집게로 꺼낼 것. (예비 카드로 다님)<br>8/14 바다 냄새가 나는 쪽으로 자꾸 팔을 뻗음. 내일이 방류 날이라는 걸 아는 걸까?</div>`,
  poster: uv => uv ? `<p>자외선을 비추자 그림 사이에 <b style="color:#76ff03;text-shadow:0 0 6px #76ff03">형광 화살표</b>가 떠올라요! 화살표는 <b>먹이 → 먹는 동물</b> 쪽이에요.</p>${SV('0 0 360 220', 340, `<rect width="360" height="220" fill="#160b2a"/>${[['🌿', '미역', 40, 40], ['🦐', '크릴', 40, 110], ['🪼', '해파리', 40, 180], ['🦀', '꽃게', 180, 180]].map(([e, n, x, y]) => `<text x="${x}" y="${y}" font-size="26" text-anchor="middle">${e}</text><text x="${x}" y="${y + 20}" font-size="13" fill="#e1f5fe" text-anchor="middle" ${JUA}>${n}</text>`).join('')}${[['🦔', '성게', 180, 40], ['🦈', '점박이', 300, 70], ['🐢', '느긋이', 180, 110], ['🐙', '팔봉이', 300, 180]].map(([e, n, x, y]) => `<text x="${x}" y="${y}" font-size="26" text-anchor="middle">${e}</text><text x="${x}" y="${y + 20}" font-size="13" fill="#e1f5fe" text-anchor="middle" ${JUA}>${n}</text>`).join('')}<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#b2ff59"/></marker></defs>${[[64, 32, 152, 32], [64, 100, 270, 66], [64, 172, 152, 106], [206, 172, 272, 172]].map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b2ff59" stroke-width="3" marker-end="url(#ah)"/>`).join('')}`, '#160b2a')}` : `<p>남쪽 벽에 커다란 <b>‘바다 먹이 그물’</b> 그림이 있어요. 미역, 크릴, 해파리, 꽃게, 성게, 점박이, 느긋이, 팔봉이 그림만 있고… 이어 주는 선이 하나도 없어요.</p><p class="small">아래 글씨: “밤의 수족관 체험 — <b>자외선 등</b>을 비추면 숨은 화살표가 나타나요!”</p>`,
  pa: () => `<div class="paper" style="font-size:15.5px;background:#e3f2fd">📢 “지지직… 거기 누구 있니? 나는 당직 아쿠아리스트 <b>한바다</b>야! 지금 큰 창 밖 노란 잠수정 <b>해콩호</b> 안이야. 손 흔드는 거 보이지?<br>취수구 거름망에 뭐가 걸려 살피러 나왔는데, 정전이 되면서 <b>문풀 덮개</b>가 닫혀 버려 못 들어가고 있어. 배터리도 얼마 안 남았고… 인형 침낭 그 꼬마구나? 하하, 다행이다!<br>① 동쪽 <b>직원 문</b> 너머 <b>문풀 연구실</b>에서 덮개를 열어 줘. 내 출입 카드는 팔봉이가 낚아채서 <b>굴 속</b>에 있을 거야. <b>먹이 집게</b>로 꺼내렴.<br>② 문풀 제어판은 <b>세 가지</b>를 맞춰야 열려. 연구실 안내판을 잘 읽어 봐. 아, <b>유도등</b>은 문풀 둘레를 따라 <b>2 m마다 하나씩</b>, 네 귀퉁이에도 꼭 하나씩 있어.<br>③ 엘리베이터는 누수 경보가 풀릴 때까지 못 움직여. 해콩호로 같이 올라가자!<br>④ 팔봉이가 수조에 없지? 그 녀석, 바다 냄새 나는 쪽으로 갔을 거야. 꼭 데려가야 해!”</div>`,
  subposter: () => `<div class="paper" style="font-size:16px;background:#fffde7">🟡 <b>바다 체험 잠수정 ‘해콩호’</b><br>· 타는 사람: 2명 (조종사 + 1명)<br>· 길이 <b>3과 1/2 m</b> · 폭 1과 9/10 m · <b>높이 ${SUBH} m</b><br>· 가장 깊이: 100 m · 앞쪽 둥근 아크릴 창<br>· 집: <b>문풀 연구실</b> — 바닥에 뚫린 ‘달 웅덩이(문풀)’로 바다에 드나들어요.</div>`,
  sci: () => `<div class="paper" style="font-size:15px">🧪 <b>바닷물 과학 놀이</b>: 컵 세 개에 방울토마토가 하나씩. 맹물 컵의 토마토는 바닥에 가라앉고, 소금을 많이 녹인 컵일수록 토마토가 위로 떠요. 바닷물은 물 1 kg에 소금 약 35 g이 녹은 <b>용액</b>이래요.</div>`,
};
const BRK = [['b1', '문어 수조 조명 차단기 내리기', '⬇️'], ['b2', '주 차단기 올리기', '⚡'], ['b3', '수조 산소 공급기 올리기', '🫧'], ['b4', '안내 방송·수중 통화 올리기', '📢'], ['b5', '전시관 조명 올리기', '💡'], ['bx', '문어 수조 조명 차단기 올리기', '⬆️']];
function blueWhale(c, L = 11) { return sea(c, 'blueWhale', L) || blueWhaleOld(c, L); }
function blueWhaleOld(c, L = 11) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const m = M(0x4f6582, { r: .7 }), bl = M(0xb0bec5, { r: .8 }); const b = sph(.5, m, 24); b.scale.set(L, L * .11, L * .12); g.add(b); const be = sph(.5, bl, 18); be.scale.set(L * .8, L * .07, L * .1); be.position.set(L * .05, -L * .03, 0); g.add(be);
  const fl = new THREE.Shape(); fl.moveTo(0, 0); fl.quadraticCurveTo(-L * .05, L * .08, -L * .02, L * .13); fl.quadraticCurveTo(-L * .08, L * .06, -L * .1, 0); fl.quadraticCurveTo(-L * .08, -L * .06, -L * .02, -L * .13); fl.quadraticCurveTo(-L * .05, -L * .08, 0, 0); const fk = new THREE.Mesh(new THREE.ShapeGeometry(fl), M(0x4f6582, { r: .7, side: THREE.DoubleSide })); fk.rotation.x = Math.PI / 2; fk.position.x = -L * .48; g.add(fk);
  for (const k of [-1, 1]) { const p = sph(.5, m, 10); p.scale.set(L * .12, L * .012, L * .035); p.position.set(L * .22, -L * .04, k * L * .07); p.rotation.y = k * -.6; g.add(p); } g.add(at(sph(.08, M(0x111111), 6), L * .42, 0, L * .045)); g.add(at(sph(.08, M(0x111111), 6), L * .42, 0, -L * .045)); return g; }
const room2 = {
  id: 'hall', name: '대형 수조관',
  bounds: { type: 'rect', hw: H2.W - .4, hd: H2.D - .4 },
  start: { x: -6, z: 9.6, yaw: 0 },
  backStart: { x: 14.6, z: -8.4, yaw: Math.PI / 2 },
  bg: 0x03111c, exposure: 1.3, models: ['shark', 'whaleshark', 'ray', 'turtle', 'octoBody', 'octoSeg', 'blueWhale', 'fishA', 'fishB', 'kelp', 'coralA', 'coralB', 'coralC', 'sub', 'bagkit'], decoys: ['jelly', 'touch', 'sci', 'bluewhale', 'entry'],
  intro: '수밀문을 지나자 뒤에서 “쿵!” 다시 잠겼어요. 천장 높은 대형 수조관, 북쪽 큰 창 밖은 깜깜한 진짜 바다… 저 멀리 불빛 두 개가 깜빡여요.',
  hints: [
    '동쪽을 살펴봐요: 빈 <b>문어 수조</b>, 바닥의 <b>물 자국</b>, <b>사육사 준비대</b> 서랍, 벽의 <b>배전반</b>. 서랍을 열려면 남쪽 벽 <b>먹이 그물 포스터</b>를 자외선 손전등으로 비춰 봐요.',
    '서랍: 포스터 화살표(먹이 → 먹는 동물)대로 짝 맞추기. 배전반: 젖은 기구 먼저 내리기 → 주 차단기 → 물고기 숨 → 사람 연락 → 불빛. 불이 켜지면 방송을 듣고 냉장고·문어 수조를 살펴요. <b>채집 병 + 새우</b>를 합쳐요.',
    '서랍: 점박이-크릴 · 느긋이-해파리 · 팔봉이-꽃게 → 배전반 열쇠·먹이 집게. 배전반: 문어 조명 내리기 → 주 차단기 → 산소 공급기 → 방송·수중 통화 → 전시관 조명. 먹이 집게로 문어 수조 굴 → 출입 카드 → 동쪽 직원 문.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3621;
    const r = { P, camR: c.camera }; const S = new THREE.Group(); P.add(S); const { W, D, H } = H2;
    const hobj = (id, x, y, z, w, h, d, pt, lb, rg) => { const g = new THREE.Group(); g.position.set(x, y, z); hit(c, g, w, h, d); P.add(g); obj(id, g, pt, lb, rg); return g; };
    r.hemi = new THREE.HemisphereLight(0x5f86c0, 0x101822, .4); P.add(r.hemi); r.amb = new THREE.AmbientLight(0x50627a, .3); P.add(r.amb);
    /* 바닥·벽·천장 */
    const flT = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#2c3e50'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,200,255,.12)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); for (let x = 0; x <= w; x += 8) g.lineTo(x, i * 44 + 20 + Math.sin(x / w * 6.283 * 2) * 10); g.stroke(); } }, [8, 6]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, 2 * D), M(0xffffff, { r: .35, m: .15, map: flT })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wallM = M(0x1f3346, { r: .85 }), ceilM = M(0x121c27, { r: .9 });
    const cl = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, 2 * D), ceilM); cl.rotation.x = Math.PI / 2; cl.position.y = H; S.add(cl);
    for (const k of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(2 * D, H), wallM); w.rotation.y = -k * Math.PI / 2; w.position.set(k * W, H / 2, 0); S.add(w); }
    const sw = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, H), wallM); sw.rotation.y = Math.PI; sw.position.set(0, H / 2, D); S.add(sw);
    const WX = 12, WY0 = .7, WY1 = 9.1; const nwM = M(0x16283a, { r: .8 });
    S.add(at(box(2 * W, WY0, .5, nwM), 0, WY0 / 2, -D - .25)); S.add(at(box(2 * W, H - WY1, .5, nwM), 0, (H + WY1) / 2, -D - .25)); for (const k of [-1, 1]) S.add(at(box(W - WX, WY1 - WY0, .5, nwM), k * (W + WX) / 2, (WY0 + WY1) / 2, -D - .25));
    const frM = M(0x0b1620, { r: .5, m: .4 }); for (const [w, h, x, y] of [[2 * WX + .5, .3, 0, WY0], [2 * WX + .5, .3, 0, WY1], [.3, WY1 - WY0, -WX, (WY0 + WY1) / 2], [.3, WY1 - WY0, WX, (WY0 + WY1) / 2]]) S.add(at(box(w, h, .7, frM), x, y, -D));
    for (let x = -8; x <= 8; x += 8) S.add(at(box(.18, WY1 - WY0, .5, frM), x, (WY0 + WY1) / 2, -D));
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(2 * WX, WY1 - WY0), new THREE.MeshStandardMaterial({ color: 0xb3e5fc, roughness: .05, transparent: true, opacity: .07, depthWrite: false })); glass.position.set(0, (WY0 + WY1) / 2, -D - .05); P.add(glass);
    hobj('window', 0, (WY0 + WY1) / 2, -D - .3, 2 * WX, WY1 - WY0, .2, [0, -8.5], '큰 창', 9);
    const wl = label(c, 3.4, .5, '🌊 바다별 큰 창 — 바닷속 20 m', '#0b1620', '#80deea', 42); wl.position.set(0, .35, -D + .27); S.add(wl);
    /* 창밖 바다 */
    const SEA = new THREE.Group(); P.add(SEA); r.SEA = SEA; const sSand = M(0xffffff, { r: .95, map: sandTex(c, [12, 8]) });
    { const ge = new THREE.PlaneGeometry(110, 70, 44, 28); ge.rotateX(-Math.PI / 2); const p = ge.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 46.5; p.setZ(i, z); p.setY(i, -1.0 - Math.max(0, -z - 16) * .1 + Math.sin(x * .3) * Math.cos(z * .25) * .3 + Math.max(0, Math.abs(x) - 22) * .25); } ge.computeVertexNormals(); SEA.add(new THREE.Mesh(ge, sSand)); }
    const rk = M(0xffffff, { r: .9, map: rockTex(c, [1, 1]) }); for (let i = 0; i < 22; i++) { const x = (rr() - .5) * 60, z = -13 - rr() * 30, s = .8 + rr() * 2.4; const b = boulder(c, s, rk, 100 + i); b.position.set(x, -1 + s * .2 - Math.max(0, -z - 16) * .1, z); SEA.add(b); }
    const cc = [0xff7043, 0xf06292, 0xba68c8, 0xffd54f, 0x4dd0e1]; for (let i = 0; i < 26; i++) { const x = (rr() - .5) * 40, z = -12.5 - rr() * 16; const cr = coral(c, i % 3, cc[i % 5], .8 + rr()); cr.position.set(x, -1 - Math.max(0, -z - 16) * .1, z); SEA.add(cr); }
    r.kelp = []; for (let i = 0; i < 12; i++) { const x = (i < 6 ? -1 : 1) * (8 + rr() * 9), z = -13 - rr() * 9; const kp = kelp(c, 6 + rr() * 5); kp.position.set(x, -1 - Math.max(0, -z - 16) * .1, z); SEA.add(kp); r.kelp.push(kp); }
    r.manta = ray(c, 4.6, 0x263238); SEA.add(r.manta); r.turt = turtle(c, 1.2); SEA.add(r.turt);
    r.schools = [school(c, 80, { cols: [0xcfd8dc, 0xeceff1, 0xb0bec5], size: .34, R: 5, ex: 1.8, x: -4, y: 5, z: -22, speed: 1.6, spread: 2.6, arc: 1.4 }), school(c, 40, { cols: [0xffd54f, 0xff8a65], size: .28, R: 2.6, x: 7, y: 1.6, z: -15, speed: 1.0, spread: 1.4, arc: 2.6, dir: -1 })]; r.schools.forEach(s => SEA.add(s));
    /* 바깥 투광등(정전 땐 꺼짐) */
    r.flood = []; for (const x of [-7, 7]) { const fp = new THREE.PointLight(0xbfe8ff, 0, 34, 1.1); fp.position.set(x, 9.5, -14); P.add(fp); r.flood.push(fp); }
    /* 해콩호(유령 불빛) */
    const sub = subMarine(c); sub.rotation.y = Math.PI; sub.position.set(7, 4, -40); P.add(sub); r.sub = sub; const pilot = person(c, { s: .82, sit: true, top: 0x0277bd, bot: 0x263238, hair: 0x3e2723, pony: 0xff7043 }); pilot.g.position.set(-.36, -.93, -.2); pilot.g.rotation.y = Math.PI; sub.add(pilot.g); r.pilot = pilot;
    r.subGlow = []; for (const k of [-1, 1]) { const sp = sprite(c, glowTex(c, '255,244,214'), 3.2, .9); sp.material.fog = false; sp.position.set(k * .72, -.55, -1.2); sub.add(sp); r.subGlow.push(sp); }
    /* 관람석·대왕고래 모형 */
    const cush = M(0x3b6470, { r: .85 }), cush2 = M(0x2e5260, { r: .85 }); for (const [i, z] of [-1, 1.2, 3.4].entries()) for (const k of [-1, 1]) { const x0 = k * 5; S.add(at(box(8, .42 + i * .04, .8, i % 2 ? cush2 : cush), x0, .21 + i * .02, z)); for (let x = x0 - 3.6; x <= x0 + 3.6; x += .9) col(x, z, .5); }
    const bw = blueWhale(c, 11); bw.position.set(-2, 7.3, 1.5); bw.rotation.y = .25; S.add(bw); for (const [x, z] of [[-4.5, .8], [.6, 2.2]]) S.add(at(cyl(.01, .01, 2.6, M(0x90a4ae), 4), x, 8.7, z));
    hobj('bluewhale', -2, 7.3, 1.5, 9, 1.4, 1.4, [0, 2.3], '대왕고래 모형', 9);
    /* 서쪽: 해파리 기둥 수조·만지는 수조·과학 놀이 */
    r.jel = []; const jc = [0xff80ab, 0xb388ff, 0x80d8ff, 0x84ffff, 0xffab40]; [-8, -4.5, -1, 2.5, 6].forEach((z, i) => { const x = -13.6; S.add(at(cyl(.85, .9, .5, M(0x263238, { r: .6 }), 20), x, .25, z)); S.add(at(cyl(.85, .85, .14, M(0x263238, { r: .6 }), 20), x, 3.95, z));
      const tb = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, 3.4, 24, 1, true), new THREE.MeshBasicMaterial({ color: jc[i], transparent: true, opacity: .2, side: THREE.DoubleSide, depthWrite: false })); tb.position.set(x, 2.2, z); P.add(tb);
      const bgc = new THREE.Mesh(new THREE.CylinderGeometry(.68, .68, 3.3, 20, 1, true), new THREE.MeshBasicMaterial({ color: jc[i], transparent: true, opacity: .32, side: THREE.BackSide, depthWrite: false })); bgc.position.set(x, 2.2, z); P.add(bgc);
      for (let j = 0; j < 4; j++) { const je = jelly(c, jc[i], .17 + rr() * .07); je.position.set(x + (rr() - .5) * .7, 1.1 + j * .7, z + (rr() - .5) * .7); P.add(je); r.jel.push([je, rr() * 6]); }
      if (i === 1 || i === 3) { const pl = new THREE.PointLight(jc[i], 3, 8, 1.4); pl.position.set(x + 1.3, 2.2, z + (i === 1 ? -.5 : .5)); P.add(pl); } col(x, z, .95); });
    hobj('jelly', -13.6, 2.2, -1, 1.6, 3.4, 15.5, [-11.6, -1], '해파리 기둥 수조', 7.5);
    const tp = new THREE.Group(); tp.position.set(-8.5, 0, 8); S.add(tp); const tpb = cyl(1.6, 1.7, .75, M(0x546e7a, { r: .7 }), 28); tpb.scale.z = .6; tpb.position.y = .375; tp.add(tpb); const tpw = cyl(1.45, 1.45, .02, M(0x4fc3f7, { r: .1, t: true, op: .7 }), 28); tpw.scale.z = .6; tpw.position.y = .72; tp.add(tpw);
    for (let i = 0; i < 6; i++) { const st = new THREE.Group(); st.position.set((rr() - .5) * 2, .6, (rr() - .5) * 1.1); tp.add(st); for (let k = 0; k < 5; k++) { const arm = box(.2, .03, .05, M([0xff7043, 0xffb300, 0x7e57c2][i % 3], { r: .8 })); arm.rotation.y = k * 1.2566; arm.position.set(Math.cos(k * 1.2566) * .09, 0, -Math.sin(k * 1.2566) * .09); st.add(arm); } }
    for (const x of [-1.2, 0, 1.2]) col(-8.5 + x, 8, .75); hobj('touch', -8.5, .5, 8, 3.2, 1, 2, [-8.5, 6.6], '만지는 수조', 1.6);
    const sci = new THREE.Group(); sci.position.set(-13.4, 0, 9.4); S.add(sci); sci.add(at(box(1.6, .06, .7, M(0xeceff1)), 0, .8, 0)); for (const [x, z] of [[-.7, -.3], [.7, -.3], [-.7, .3], [.7, .3]]) sci.add(at(box(.05, .8, .05, M(0x90a4ae)), x, .4, z)); [-.45, 0, .45].forEach((x, i) => { sci.add(at(cyl(.09, .08, .22, M(0xe1f5fe, { t: true, op: .45 }), 12), x, .94, 0)); sci.add(at(sph(.04, M(0xe53935, { r: .5 }), 8), x, .86 + i * .07, 0)); });
    col(-13.4, 9.4, .8); hobj('sci', -13.4, 1.0, 9.4, 1.6, .5, .7, [-12.4, 8.3], '바닷물 과학 놀이', 1.5);
    /* 남쪽: 들어온 수밀문·먹이 그물 포스터·계단 */
    const ed = new THREE.Group(); ed.position.set(-6, 0, D - .02); ed.rotation.y = Math.PI; S.add(ed); ed.add(at(box(1.5, 2.45, .12, M(0x607d8b, { m: .55, r: .35 })), 0, 1.22, 0)); ed.add(at(box(1.2, 2.1, .1, M(0x78909c, { m: .5, r: .4 })), 0, 1.13, .06)); const ew = new THREE.Mesh(new THREE.TorusGeometry(.2, .03, 6, 18), M(0xffb300, { m: .4 })); ew.position.set(0, 1.2, .13); ed.add(ew);
    hobj('entry', -6, 1.2, D - .2, 1.5, 2.4, .3, [-6, 9.6], '들어온 수밀문', 1.3);
    const fwT = c.ctex(512, 320, (g, w, h) => { g.fillStyle = '#1b0f33'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7e57c2'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); TXT(g, '🌊 바다 먹이 그물', w / 2, 46, 34, '#e1f5fe'); const it = [['🌿', 70, 110], ['🦐', 70, 190], ['🪼', 70, 270], ['🦀', 250, 270], ['🦔', 250, 110], ['🦈', 430, 150], ['🐢', 250, 190], ['🐙', 430, 270]]; g.font = '38px sans-serif'; g.textAlign = 'center'; for (const [e, x, y] of it) g.fillText(e, x, y); TXT(g, '자외선 등을 비춰 보세요', w / 2, 294, 16, '#b39ddb'); });
    const fw = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), new THREE.MeshBasicMaterial({ map: fwT })); fw.position.set(3, 1.9, D - .03); fw.rotation.y = Math.PI; P.add(fw); obj('poster', fw, [3, 9.2], '먹이 그물 포스터', 1.6);
    const arT = c.ctex(512, 320, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#b2ff59'; g.fillStyle = '#b2ff59'; g.lineWidth = 7; g.shadowColor = '#76ff03'; g.shadowBlur = 12; const arr = (x1, y1, x2, y2) => { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); const an = Math.atan2(y2 - y1, x2 - x1); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - 18 * Math.cos(an - .45), y2 - 18 * Math.sin(an - .45)); g.lineTo(x2 - 18 * Math.cos(an + .45), y2 - 18 * Math.sin(an + .45)); g.fill(); }; arr(100, 100, 215, 100); arr(100, 182, 398, 148); arr(100, 262, 215, 190); arr(282, 262, 398, 262); });
    r.fwGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), new THREE.MeshBasicMaterial({ map: arT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); r.fwGlow.position.set(3, 1.9, D - .05); r.fwGlow.rotation.y = Math.PI; r.fwGlow.visible = false; P.add(r.fwGlow);
    const stM = M(0x455a64, { r: .7, m: .2 }); for (let i = 0; i < 12; i++) { const h = (i + 1) * .34; S.add(at(box(.5, h, 1.2, stM), 7.2 + i * .5, h / 2, D - .62)); } S.add(at(box(2.4, .2, 1.2, stM), 14.4, 4.08 - .1, D - .62)); S.add(at(box(2.4, 4.0, 1.2, M(0x37474f)), 14.4, 1.99, D - .62));
    for (let i = 0; i < 13; i++) S.add(at(cyl(.025, .025, 1, M(0xb0bec5, { m: .6 }), 5), 7.2 + i * .5, (i + 1) * .34 + .5, D - 1.2)); const rail = rod(c, [7.0, 1.2, D - 1.2], [13.2, 5.2, D - 1.2], .035, M(0xb0bec5, { m: .6 })); S.add(rail);
    const sd = at(box(1.1, 2.1, .08, M(0x546e7a, { m: .4 })), 14.4, 4.0 + 1.05, D - .05); S.add(sd); const sl = label(c, 1.4, .3, '대형 수조 먹이 주는 곳', '#263238', '#ffe082', 34); sl.position.set(14.4, 6.4, D - .06); sl.rotation.y = Math.PI; S.add(sl);
    for (let x = 7.4; x < 14; x += .7) col(x, D - .6, .7); hobj('stairs', 10.5, 2.4, D - .6, 7, 4.8, 1.3, [9, 8.6], '계단', 2.4);
    /* 동쪽: 문어 수조·조명·누수 감지기·꽃게 수조·준비대·냉장고·배전반·직원 문 */
    const OT = { x: 11, z: -4.5 }; const ot = new THREE.Group(); ot.position.set(OT.x, 0, OT.z); P.add(ot); ot.add(at(cyl(1.25, 1.3, .7, M(0x37474f, { r: .6 }), 28), 0, .35, 0));
    ot.add(at(new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 1.55, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xd7f2ff, roughness: .05, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false })), 0, 1.48, 0));
    ot.add(at(cyl(1.1, 1.1, 1.18, M(0x1e88e5, { r: .1, t: true, op: .38 }), 28), 0, 1.3, 0)); ot.add(at(cyl(1.1, 1.1, .02, M(0x29b6f6, { r: .05, t: true, op: .55 }), 28), 0, 1.9, 0));
    for (let i = 0; i < 5; i++) { const b = boulder(c, .25 + rr() * .2, rk, 200 + i); b.position.set(Math.cos(i * 1.3) * .6, .85, Math.sin(i * 1.3) * .6); ot.add(b); } const den = boulder(c, .5, rk, 222); den.position.set(-.3, .95, .25); den.scale.set(1.2, .8, 1); ot.add(den); ot.add(at(sph(.18, M(0x0a1218), 10), -.62, .9, .35));
    for (let i = 0; i < 6; i++) { const sh = at(sph(.06, M([0xffe0b2, 0xffccbc, 0xfff9c4][i % 3], { r: .5 }), 8), -.7 + i * .11, .76, .55 + (i % 2) * .08); sh.scale.y = .45; ot.add(sh); }
    r.cardM = at(box(.16, .01, .1, M(0xe0f7fa, { r: .2, m: .6, e: 0x4dd0e1, ei: .3 })), -.55, .77, .68); r.cardM.rotation.y = .5; ot.add(r.cardM);
    const lidO = new THREE.Group(); lidO.position.set(.55, 2.3, -.55); lidO.rotation.set(.12, .4, -.2); ot.add(lidO); lidO.add(at(cyl(1.16, 1.16, .06, M(0x90a4ae, { m: .4, r: .4, t: true, op: .85 }), 28), 0, 0, 0));
    col(OT.x, OT.z, 1.4); obj('tank', ot, [OT.x - 1.6, OT.z + 1.2], '팔봉이 수조', 1.6);
    const lp = new THREE.Group(); lp.position.set(OT.x + 1.5, 0, OT.z - 1.4); S.add(lp); lp.add(at(cyl(.06, .08, 3.4, M(0x37474f, { m: .4 }), 8), 0, 1.7, 0)); const arm = box(1.9, .06, .06, M(0x37474f, { m: .4 })); arm.rotation.y = -.75; arm.position.set(-.7, 3.4, .62); lp.add(arm); col(OT.x + 1.5, OT.z - 1.4, .3);
    const lh = new THREE.Group(); lh.position.set(OT.x, 3.25, OT.z); P.add(lh); lh.add(at(cyl(.12, .35, .3, M(0x263238, { m: .5, r: .4 }), 16), 0, 0, 0)); r.bulb = at(sph(.13, M(0xffe082, { e: 0xffb300, ei: 0 }), 12), 0, -.15, 0); lh.add(r.bulb);
    for (let i = 0; i < 6; i++) lh.add(at(sph(.025, M(0x81d4fa, { r: .05, t: true, op: .8 }), 6), (rr() - .5) * .5, -.25 - rr() * .1, (rr() - .5) * .5));
    r.spark = sprite(c, glowTex(c, '255,200,120'), .9, 0); r.spark.position.set(OT.x, 3.05, OT.z); P.add(r.spark); r.sparkL = new THREE.PointLight(0xffb74d, 0, 5, 1.5); r.sparkL.position.set(OT.x, 3.0, OT.z); P.add(r.sparkL);
    hobj('lamp', OT.x, 3.25, OT.z, .9, .6, .9, [OT.x - 1.6, OT.z + 1.2], '젖은 조명', 2.6);
    const trailPts = [[10.2, -3.0, .3], [9.9, -1.6, .2], [9.7, -.2, -.1], [9.6, 1.2, .2], [9.3, 2.6, 0], [9.0, 4.0, .3], [8.6, 5.4, .1], [8.2, 6.8, -.2], [7.8, 8.2, .2], [7.5, 9.6, .5]];
    for (let i = 0; i < 9; i++) trailPts.push([7.45 + i * .5, D - .6, 1.5, (i + 1) * .34 + .015]); S.add(wetTrail(c, trailPts, .95)); for (let i = 0; i < 5; i++) S.add(wetTrail(c, [[OT.x + Math.cos(i * 1.3) * 1.5, OT.z + Math.sin(i * 1.3) * 1.5, i]], .8));
    hobj('trail', 9.5, .05, 2.25, 1.4, .1, 7.5, [8.4, 2.2], '젖은 물 자국', 4);
    const sen = new THREE.Group(); sen.position.set(10.1, 0, -2.4); P.add(sen); sen.add(at(box(.3, .06, .2, M(0xeceff1)), 0, .03, 0)); r.senL = at(sph(.04, M(0xff1744, { e: 0xff1744, ei: 2 }), 8), .08, .08, 0); sen.add(r.senL); obj('sensor', sen, [9.0, -1.8], '누수 감지기', 1.4);
    const cr = new THREE.Group(); cr.position.set(13.9, 0, -.9); P.add(cr); cr.add(at(box(1.7, .8, .8, M(0x455a64)), 0, .4, 0)); cr.add(at(box(1.6, .7, .7, M(0x26c6da, { r: .1, t: true, op: .3 })), 0, 1.15, 0));
    for (let i = 0; i < 7; i++) { const cb = new THREE.Group(); cb.position.set(-.6 + i * .2, .88, (rr() - .5) * .4); cr.add(cb); const sh2 = sph(.08, M(0xc0562b, { r: .5 }), 10); sh2.scale.set(1.3, .45, 1); cb.add(sh2); for (const k of [-1, 1]) cb.add(at(box(.18, .015, .015, M(0xc0562b)), 0, -.01, k * .07)); }
    const crl = label(c, .9, .2, '꽃게 12마리', '#eceff1', '#263238', 40); crl.position.set(-.86, .55, 0); crl.rotation.y = -Math.PI / 2; cr.add(crl); col(13.9, -.9, .95); obj('crabs', cr, [12.3, -.9], '꽃게 수조', 1.6);
    const ks = new THREE.Group(); ks.position.set(12.4, 0, 3.4); P.add(ks); ks.add(at(box(.9, .95, 2.6, M(0xeceff1, { r: .6 })), 0, .475, 0)); ks.add(at(box(1.0, .05, 2.7, M(0x78909c, { r: .4, m: .3 })), 0, .97, 0));
    r.drw = new THREE.Group(); r.drw.position.set(-.46, .7, -.3); ks.add(r.drw); r.drw.add(at(box(.06, .22, .7, M(0x4fc3f7, { r: .5 })), 0, 0, 0)); r.drw.add(at(box(.04, .04, .3, M(0x37474f)), -.05, 0, 0)); ks.add(at(box(.06, .22, .7, M(0xcfd8dc)), -.46, .4, -.3)); ks.add(at(box(.06, .22, .7, M(0xcfd8dc)), -.46, .7, .55));
    const mlk = screen(c, .3, .16, 128, 64, (q, w, h) => { q.fillStyle = '#263238'; q.fillRect(0, 0, w, h); TXT(q, '🦈🐢🐙', w / 2, 40, 26, '#fff'); }); mlk.position.set(-.035, 0, 0); mlk.rotation.y = -Math.PI / 2; r.drw.add(mlk);
    const clip = at(box(.3, .015, .38, M(0xa1887f)), .05, 1.0, .5); ks.add(clip); clip.add(at(box(.26, .005, .32, M(0xffffff)), 0, .01, .02)); ks.add(at(cyl(.15, .13, .3, M(0x90a4ae, { m: .3 }), 14), .1, 1.15, -.9));
    for (const z of [-1, 0, 1]) col(12.4, 3.4 + z, .7); hobj('drawer', 11.9, .7, 3.1, .14, .3, .8, [11.0, 3.1], '준비대 서랍', 1.4); hobj('log', 12.45, 1.05, 3.9, .4, .12, .45, [11.0, 3.9], '사육사 일지', 1.4);
    const frg = new THREE.Group(); frg.position.set(15.15, 0, 5.6); P.add(frg); frg.add(at(box(.9, 2.0, .9, M(0xcfd8dc, { r: .4, m: .2 })), 0, 1.0, 0)); r.frD = new THREE.Group(); r.frD.position.set(-.46, 0, -.45); frg.add(r.frD); r.frD.add(at(box(.04, 1.95, .9, M(0xeceff1, { r: .35, m: .2 })), 0, 1.0, .45)); r.frD.add(at(box(.05, .5, .04, M(0x607d8b)), -.03, 1.1, .82));
    r.frLED = at(sph(.03, M(0xff1744, { e: 0xff1744, ei: 2 }), 6), -.49, 1.75, .2); frg.add(r.frLED); const frl = label(c, .6, .16, '먹이 냉장고', '#eceff1', '#1565c0', 40); frl.position.set(-.49, 1.55, 0); frl.rotation.y = -Math.PI / 2; frg.add(frl); col(15.15, 5.6, .7); obj('fridge', frg, [13.9, 5.6], '먹이 냉장고', 1.4);
    const pnl = new THREE.Group(); pnl.position.set(W - .06, 0, 8.3); pnl.rotation.y = -Math.PI / 2; P.add(pnl); pnl.add(at(box(1.0, 1.3, .16, M(0x78909c, { m: .4, r: .4 })), 0, 1.6, 0)); r.pnD = new THREE.Group(); r.pnD.position.set(-.5, 1.6, .09); pnl.add(r.pnD); r.pnD.add(at(box(1.0, 1.3, .03, M(0x90a4ae, { m: .4, r: .4 })), .5, 0, 0)); r.pnD.add(at(label(c, .7, .2, '⚡ 배전반', '#ffeb3b', '#212121', 44), .5, .4, .02));
    for (let i = 0; i < 6; i++) pnl.add(at(box(.1, .2, .06, M(i ? 0x37474f : 0xd32f2f)), -.33 + i * .13, 1.55, .09)); obj('panel', pnl, [W - 1.4, 8.3], '배전반', 1.4);
    const stf = new THREE.Group(); stf.position.set(W - .04, 0, -8.4); stf.rotation.y = -Math.PI / 2; P.add(stf); const jm = M(0x37474f, { m: .5, r: .35 }); stf.add(at(box(.14, 2.36, .16, jm), -.67, 1.18, .02)); stf.add(at(box(.14, 2.36, .16, jm), .67, 1.18, .02)); stf.add(at(box(1.48, .16, .16, jm), 0, 2.28, .02)); stf.add(at(box(1.2, 2.2, .02, M(0x05090c, { r: 1 })), 0, 1.1, -.03)); r.stfL = new THREE.Group(); r.stfL.position.set(-.6, 0, .02); stf.add(r.stfL); r.stfL.add(at(box(1.2, 2.2, .06, M(0x78909c, { m: .5, r: .4 })), .6, 1.1, 0)); r.stfL.add(at(box(.04, .3, .06, M(0xcfd8dc, { m: .6 })), 1.05, 1.1, .05)); r.stfL.add(at(box(.5, .34, .01, M(0xb0bec5, { e: 0x90a4ae, ei: .2, t: true, op: .6 })), .6, 1.65, .035));
    const rd = new THREE.Group(); rd.position.set(.95, 1.25, .1); stf.add(rd); rd.add(at(box(.16, .24, .04, M(0x263238)), 0, 0, 0)); r.rdL = at(sph(.025, M(0xff1744, { e: 0xff1744, ei: 2 }), 6), 0, .07, .03); rd.add(r.rdL);
    const stl = label(c, 1.7, .32, '관계자 외 출입 금지 · 문풀 연구실', '#c62828', '#ffffff', 36); stl.position.set(0, 2.62, .07); stf.add(stl); obj('staffdoor', stf, [W - 1.4, -8.4], '직원 문', 1.4);
    const spT = c.ctex(256, 340, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); g.fillStyle = '#e0a800'; g.beginPath(); g.moveTo(200, 128); g.lineTo(228, 100); g.lineTo(232, 150); g.closePath(); g.fill(); g.fillStyle = '#ffc928'; g.beginPath(); g.ellipse(118, 150, 88, 54, 0, 0, 7); g.fill(); g.fillStyle = '#b3e5fc'; g.strokeStyle = '#78909c'; g.lineWidth = 3; g.beginPath(); g.arc(60, 146, 42, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e0a800'; g.fillRect(96, 88, 40, 14); g.fillStyle = '#546e7a'; g.fillRect(56, 206, 128, 6); g.fillRect(76, 196, 6, 12); g.fillRect(156, 196, 6, 12); g.fillStyle = '#90a4ae'; g.fillRect(206, 140, 8, 26); g.strokeStyle = '#c62828'; g.fillStyle = '#c62828'; g.lineWidth = 2; g.beginPath(); g.moveTo(240, 88); g.lineTo(240, 212); g.stroke(); for (const y of [88, 212]) { g.beginPath(); g.moveTo(240, y); g.lineTo(235, y + (y < 100 ? 8 : -8)); g.lineTo(245, y + (y < 100 ? 8 : -8)); g.fill(); } g.strokeStyle = '#37474f'; g.fillStyle = '#37474f'; g.beginPath(); g.moveTo(18, 228); g.lineTo(232, 228); g.stroke(); for (const x of [18, 232]) { g.beginPath(); g.moveTo(x, 228); g.lineTo(x + (x < 100 ? 8 : -8), 223); g.lineTo(x + (x < 100 ? 8 : -8), 233); g.fill(); } TXT(g, '🟡 해콩호', w / 2, 42, 32, '#263238'); TXT(g, '높이 2와 1/4 m', w / 2, 270, 24, '#c62828'); TXT(g, '길이 3과 1/2 m', w / 2, 306, 22, '#37474f'); });
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.33), new THREE.MeshBasicMaterial({ map: spT })); sp.position.set(W - .04, 1.8, -6.3); sp.rotation.y = -Math.PI / 2; P.add(sp); obj('subposter', sp, [W - 1.4, -6.3], '해콩호 안내판', 1.4);
    const osg = signBoard(c, 1.1, .7, 256, 164, (q, w, h) => { q.fillStyle = '#fff3e0'; q.fillRect(0, 0, w, h); TXT(q, '🐙 대왕문어 팔봉이', w / 2, 44, 26, '#bf360c'); TXT(q, '팔 길이 4 m · 탈출 명수', w / 2, 92, 20, '#4e342e'); TXT(q, '8월 15일 방류!', w / 2, 136, 22, '#2e7d32'); }, .5); osg.position.set(OT.x - 1.3, 0, OT.z - 1.7); osg.rotation.y = .7; P.add(osg); obj('octosign', osg, [OT.x - 2.0, OT.z], '팔봉이 안내판', 1.5); col(OT.x - 1.3, OT.z - 1.7, .4);
    /* 방송 스피커(잠수부 공연 수중 통화) */
    const pa = new THREE.Group(); pa.position.set(-10.8, 0, -9.3); P.add(pa); pa.add(at(cyl(.05, .07, 2.6, M(0x37474f, { m: .4 }), 8), 0, 1.3, 0)); pa.add(at(box(.5, .4, .36, M(0x263238, { r: .5 })), 0, 2.7, 0)); r.paL = at(sph(.04, M(0x00e676, { e: 0x00e676, ei: 0 }), 6), .2, 2.55, .19); pa.add(r.paL);
    const pal = label(c, 1.2, .26, '🎤 잠수부 공연 통화기', '#263238', '#80deea', 34); pal.position.set(0, 2.1, .06); pa.add(pal); col(-10.8, -9.3, .3); obj('pa', pa, [-10.2, -8.0], '방송 스피커', 1.5);
    for (const [x, z, ry] of [[-6, D - .08, Math.PI], [W - .08, -8.4, -Math.PI / 2]]) { const ex = label(c, .7, .26, '🏃 비상구', '#1b5e20', '#ffffff', 40); ex.material.color.setScalar(1.6); ex.position.set(x, ry === Math.PI ? 2.95 : 3.02, z); ex.rotation.y = ry; S.add(ex); }
    const S2 = flatten(c, S); P.remove(S); P.add(S2);
    /* 실내 빛: 비상등(정전) ↔ 전시관 조명 */
    r.main = []; for (const [x, z] of [[-8, -5], [8, -5], [-8, 5.5], [8, 5.5]]) { const l = new THREE.PointLight(0x5c8dd6, 5, 22, 1.1); l.position.set(x, 8.6, z); P.add(l); r.main.push(l); }
    r.alarmL = new THREE.PointLight(0xff1744, 0, 7, 1.4); r.alarmL.position.set(10, 1.2, -2.4); P.add(r.alarmL);
    return r;
  },
  objects: {
    window(a) { a.done('window'); a.look('🌊 큰 창', R2H.window(a.flag('power')), a.flag('power') ? 'n2_sub' : 'n2_ghost'); },
    octosign(a) { a.done('octosign'); a.look('🐙 팔봉이 안내판', R2H.octosign(), 'n2_octo'); },
    tank(a, sel) { if (sel === 'tongs') { if (a.flag('gotCard')) return a.toast('굴 앞에는 조개껍데기와 병뚜껑만 남았어요.', 1600); a.setFlag('gotCard'); a.take('tongs'); a.give('card', '“바다별 수족관 · 한바다” 직원 출입 카드! 팔봉이가 굴 앞에 꾸며 두었던 보물이에요.'); return; }
      if (sel) return a.wrongItem(); a.done('tank'); a.look('🐙 빈 문어 수조', R2H.tank(a.flag('gotCard')), 'n2_tank'); },
    trail(a) { a.done('trail'); a.setFlag('sawTrail'); a.look('💧 젖은 물 자국', R2H.trail(), 'n2_trail'); },
    sensor(a) { a.done('sensor'); a.look('💧 누수 감지기', R2H.sensor(), 'n2_sensor'); },
    stairs(a) { a.done('stairs'); a.look('🪜 계단 위 문', R2H.stairs(), 'n2_stairs'); },
    lamp(a) { a.done('lamp'); a.look('💡 젖은 조명', R2H.lamp(), 'n2_lamp'); },
    crabs(a) { a.done('crabs'); a.look('🦀 꽃게 수조', R2H.crabs(), 'n2_crabs'); },
    log(a) { a.done('log'); a.look('📋 사육사 일지', R2H.log(), 'n2_log'); },
    poster(a, sel) { if (sel === 'uv') { a.setFlag('posterUV'); a.done('poster'); return a.look('🌊 먹이 그물 + 자외선', R2H.poster(true), 'n2_web'); } if (sel) return a.wrongItem(); a.look('🌊 먹이 그물 포스터', R2H.poster(a.flag('posterUV')), a.flag('posterUV') ? 'n2_web' : undefined); },
    subposter(a) { a.done('subposter'); a.look('🟡 해콩호 안내판', R2H.subposter(), 'n2_subspec'); },
    pa(a) { if (!a.flag('power')) return a.toast('스피커에서 아무 소리도 안 나요. 전기가 나갔어요.', 1700); a.setFlag('heardPA'); a.look('📢 잠수부 공연 통화기', R2H.pa(), 'n2_pa'); },
    drawer(a, sel) { if (sel) return a.wrongItem(); if (a.flag('drawerOpen')) return a.toast('서랍은 비었어요.', 1300);
      a.lock({ type: 'match', title: '🧺 먹이 바구니 서랍', intro: '<p>서랍 자물쇠: <b>“먹이 바구니를 먹는 동물과 짝 지어 주세요.”</b> 동물마다 알맞은 먹이를 골라요.</p>', left: ['🦈 고래상어 점박이', '🐢 바다거북 느긋이', '🐙 대왕문어 팔봉이'], right: ['🌿 미역', '🦐 크릴(동물성 플랑크톤)', '🪼 해파리', '🦀 꽃게'], answer: [1, 2, 3],
        no: '딩— 남쪽 벽 먹이 그물 포스터를 자외선으로 비춰 화살표를 확인해요. 화살표는 먹이 → 먹는 동물!', ok: '철컥! 서랍이 열렸어요.',
        onSolve: () => { a.setFlag('drawerOpen'); a.done('drawer'); a.take('uv'); a.give('keys', '꼬리표: ‘배전반 · 먹이 창고’. 사육사 열쇠 꾸러미예요. (다 쓴 자외선 손전등은 서랍에 넣어 두었어요.)'); setTimeout(() => a.give('tongs', '팔 길이만 한 먹이 집게. 수조 깊은 곳까지 닿아요.'), 1800); } }); },
    panel(a, sel) { if (a.flag('power')) return a.toast('차단기가 모두 제자리에 올라가 있어요. 문어 조명만 내려 두었어요.', 1700);
      if (!a.flag('panelOpen')) { if (sel === 'keys') { a.setFlag('panelOpen'); a.take('keys'); a.toast('철컥! 배전반 문이 열렸어요.', 1300); } else if (sel) return a.wrongItem(); else return a.toast('배전반 문이 잠겼어요. 열쇠 구멍 옆에 ‘사육사 열쇠’ 스티커가 있어요.', 1900); }
      a.lock({ type: 'order', title: '⚡ 정전 복구', intro: '<div class="paper" style="font-size:15px">⚡ <b>정전 복구 약속</b><br>1. <b>물에 젖은 전기 기구</b>의 차단기는 맨 먼저 내려 둔다.<br>2. 그다음 큰 스위치(<b>주 차단기</b>)를 올린다.<br>3. 생명을 지키는 장치부터 하나씩: <b>물고기 숨</b> → <b>사람 연락</b> → <b>불빛</b>은 맨 마지막.</div><p>차단기 카드를 순서대로 눌러요.</p>', items: BRK.map(([k, n, e]) => ({ k, n, e })), order: ['b1', 'b2', 'b3', 'b4', 'b5'],
        ok: '위이잉— 불이 들어와요!', onSolve: () => { a.setFlag('power'); a.done('panel'); a.done('lamp'); } }); },
    fridge(a, sel) { if (sel) return a.wrongItem(); if (!a.flag('power')) return a.toast('전자 잠금이 꺼져서 냉장고 문이 안 열려요. 전기가 들어와야 해요.', 1900); if (a.flag('gotShrimp')) return a.toast('냉장고 속엔 먹이 상자들뿐이에요.', 1300); a.setFlag('gotShrimp'); a.done('fridge'); a.give('shrimp', '팔봉이 간식 칸에서 꺼낸 새우 한 봉지.'); },
    staffdoor(a, sel) { if (a.flag('staffOpen')) { if (sel) return a.wrongItem(); return a.goRoom(2); }
      if (!a.flag('power')) return a.toast(sel === 'card' ? '카드 단말기가 꺼져 있어요. 전기부터!' : '직원 문이 잠겼어요. 카드 단말기도 꺼져 있어요.', 1800);
      if (sel === 'card') { a.setFlag('staffOpen'); a.take('card'); a.toast('삑! 초록불. 직원 문이 열렸어요.', 1400); setTimeout(() => a.goRoom(2), 1200); return; } if (sel) return a.wrongItem(); a.toast('카드 단말기에 빨간불: “출입 카드를 대세요.”', 1700); },
    jelly(a) { a.toast('보름달물해파리가 둥실둥실. 해파리관 불빛은 비상 전원이라 꺼지지 않았어요.', 2000); },
    touch(a) { a.toast('만지는 수조: 불가사리와 성게. 밤에는 쉬는 시간이에요!', 1700); },
    sci(a) { a.look('🧪 바닷물 과학 놀이', R2H.sci()); },
    bluewhale(a) { a.toast('천장에 매달린 대왕고래 모형. 진짜 대왕고래는 이보다 두 배 넘게 커요!', 1900); },
    entry(a) { a.toast('터널 수밀문은 다시 잠겼어요. 누수 경보 때문에 한 번 열리면 저절로 닫혀요.', 1900); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 1); const on = a.flag('power'); const t = tt;
    r.pw = clamp((r.pw ?? (on ? 1 : 0)) + (on ? dt / 2.5 : -1), 0, 1); const k = r.pw;
    if (S.room === 1) roomView(r, a, on ? 0x0a3d5e : 0x03111c, on ? 12 : 7, on ? 55 : 30, 90);
    r.hemi.intensity = .4 + k * .7; r.amb.intensity = .3 + k * .25; r.main.forEach(l => { l.intensity = 5 + k * 7; l.color.setRGB(.36 + .64 * k, .55 + .4 * k, .84 + .02 * k); }); r.flood.forEach(l => l.intensity = k * 30);
    /* 창밖 생물 */
    { const an = t * .08; r.manta.position.set(-2 + Math.cos(an) * 12, 4.5 + Math.sin(t * .3) * .6, -24 + Math.sin(an) * 6); r.manta.rotation.y = yawX(-Math.sin(an) * 12, Math.cos(an) * 6); r.manta.userData.wings.forEach((w, i) => w.rotation.x = (i ? -1 : 1) * Math.sin(t * 1.1) * .4); }
    { const an = -t * .1; const tu = r.turt; tu.position.set(6 + Math.cos(an) * 6, 2.5 + Math.sin(t * .4) * .3, -19 + Math.sin(an) * 3.5); tu.rotation.y = yawX(Math.sin(an) * 6, -Math.cos(an) * 3.5); for (const [pg, kk, fr] of tu.userData.fl) pg.rotation.x = kk * Math.sin(t * 1.4 + (fr ? 0 : 1.2)) * (fr ? .45 : .25); }
    r.schools.forEach(s => schoolStep(a, s, t)); kelpStep(r.kelp, t); for (const [je, ph] of r.jel) { const u = Math.sin(t * 2.2 + ph); je.userData.bell.scale.set(1 + u * .08, .62 - u * .1, 1 + u * .08); je.position.y += Math.sin(t * .8 + ph) * .002; }
    /* 해콩호: 정전 땐 멀리서 깜빡(유령 불빛) → 불이 켜지면 창 앞으로 */
    r.sk = clamp((r.sk ?? (on ? 1 : 0)) + (on ? dt / 9 : -1), 0, 1); const u = sm(r.sk, 0, 1); const sb = r.sub;
    sb.position.set(7 + (2.5 - 7) * u + Math.sin(t * .23) * (1 - u) * 3, 4 + (3.3 - 4) * u + Math.sin(t * .6) * .15, -40 + 23 * u); sb.rotation.y = Math.PI + Math.sin(t * .3) * .25 * (1 - u); sb.rotation.z = Math.sin(t * .5) * .03;
    const blinkOn = on ? 1 : ((t % 2.4) < 1.5 ? 1 : 0); r.subGlow.forEach(g => g.material.opacity = blinkOn * (on ? .55 : .9)); sb.userData.props.forEach(p => p.rotation.z += dt * 6);
    r.pilot.arms[1].rotation.z = on ? 2.4 + Math.sin(t * 6) * .4 : 0; r.pilot.arms[1].rotation.x = on ? -.3 : 0;
    /* 젖은 조명 불꽃: 정전 전까지 지지직 */
    const sp = !on && (Math.sin(t * 13) * Math.sin(t * 3.1) > .55); r.spark.material.opacity = sp ? .9 : 0; r.sparkL.intensity = sp ? 4 : 0; r.bulb.material.emissiveIntensity = sp ? 1.5 : 0;
    r.senL.material.emissiveIntensity = Math.sin(t * 6) > 0 ? 2.4 : .2; r.alarmL.intensity = on ? 0 : (Math.sin(t * 6) > 0 ? 2.5 : 0);
    r.fwGlow.visible = a.sel === 'uv';
    r.paL.material.emissiveIntensity = on ? 1.5 + Math.sin(t * 8) * .8 : 0; r.frLED.material.color.setHex(on ? 0x00e676 : 0xff1744); r.frLED.material.emissive.setHex(on ? 0x00e676 : 0xff1744); r.rdL.material.color.setHex(a.flag('staffOpen') ? 0x00e676 : on ? 0xffc400 : 0x330000); r.rdL.material.emissive.setHex(a.flag('staffOpen') ? 0x00e676 : on ? 0xffc400 : 0x000000);
    if (a.flag('drawerOpen')) r.drw.position.x = Math.max(-.86, r.drw.position.x - dt * 1.2);
    if (a.flag('panelOpen')) r.pnD.rotation.y = Math.max(-1.9, r.pnD.rotation.y - dt * 2.5);
    if (a.flag('gotShrimp')) r.frD.rotation.y = Math.max(-1.2, r.frD.rotation.y - dt * 2); else r.frD.rotation.y = Math.min(0, r.frD.rotation.y + dt * 2);
    if (a.flag('staffOpen')) r.stfL.rotation.y = Math.max(-1.5, r.stfL.rotation.y - dt * 1.6);
    r.cardM.visible = !a.flag('gotCard');
    /* 불이 켜지면 방송 */
    if (live && on && !a.flag('heardPA')) { r.paT = (r.paT ?? 0) + dt; if (r.paT > 3.2 && !modalOn()) { a.setFlag('heardPA'); a.look('📢 잠수부 공연 통화기', R2H.pa(), 'n2_pa'); } else if (r.paT > 3.2 && !r.paToast) { r.paToast = 1; a.toast('📢 스피커에서 목소리가 나와요! 창을 닫고 들어 봐요.', 2200); } }
    if (live && on && !r.onToast) { r.onToast = 1; a.toast('불이 들어왔어요! 큰 창 밖 바다가 환해지고… 노란 잠수정이 다가와요!', 2600); }
  },
};
/* ===================== 방 3: 문풀 연구실 (16×12 m, 높이 7 m, 가운데 6×4 m 문풀) + 해콩호 탈출 ===================== */
const L3 = { W: 8, D: 6, H: 7 }; const POOL = { x0: -3, x1: 3, z0: -2.5, z1: 1.5, y: -.45 }; const PC = { x: 0, z: -.5 };
const R3H = {
  ptable: () => `<div class="paper" style="font-size:16px">🫧 <b>수심과 공기 압력</b><br>물은 무거워서 깊이 내려갈수록 누르는 힘(압력)이 커져요. 물 위 공기는 <b>1기압</b>, 물속으로 <b>10 m</b> 내려갈 때마다 <b>1기압</b>씩 늘어요.<table style="margin:6px auto;border-collapse:collapse;font-size:16px;color:#263238">${[['수심', '공기 압력'], ['0 m', '1기압'], ['10 m', '2기압'], ['20 m', '<span style="color:#90a4ae">(물에 번졌어요)</span>'], ['30 m', '4기압'], ['40 m', '5기압']].map((rw, i) => `<tr>${rw.map(v => `<td style="padding:2px 14px;border:1px solid #b0bec5;${i ? '' : 'background:#e3f2fd'}">${v}</td>`).join('')}</tr>`).join('')}</table>문풀 연구실 안 공기 압력을 바깥 물의 압력과 <b>똑같이</b> 맞춰야 덮개를 열어도 물이 넘치지 않아요. (컵을 거꾸로 물에 넣으면 공기가 물을 막는 것처럼!)<br><span class="small">※ 문풀 연구실 수심 = 바닷속 터널 수심</span></div>`,
  cradle: () => `<div class="paper" style="font-size:16px;background:#fff3e0">🏗️ <b>받침대 내리기 규칙</b><br>잠수정이 떠오를 때 받침대가 아래에서 받쳐요.<br>받침대는 <b>잠수정 높이의 ${FR(2, 3)}</b>만큼 물속으로 내려요.<br><span class="small">잠수정 크기는 대형 수조관의 잠수정 안내판을 보세요.</span></div>`,
  pool: () => `<p>바닥에 뚫린 커다란 직사각형 웅덩이, <b>문풀(달 웅덩이)</b>이에요. 바닥 글씨: <b>가로 6 m · 세로 4 m</b>.</p><p>물 아래 3 m쯤에 철판 <b>덮개</b>가 꽉 닫혀 있어요. 정전 때 저절로 닫혔대요. 덮개 너머가 바로 바다!</p><p class="small">문풀 둘레를 따라 <b>유도등</b>을 켜 두어야 잠수정이 어두운 물속에서 문풀을 찾을 수 있어요.</p>`,
  filter: (got) => got ? `<p>거름망 상자는 비었어요. 팔봉이는 방류 통에서 병을 껴안고 쉬는 중!</p>` : `<p>동쪽 <b>취수관 거름망 상자</b> 속에서 붉은 팔이 꿈틀! 거름망 사이로 빨판 달린 팔이 쑥— <b>대왕문어 팔봉이</b>예요!</p><p>대형 수조에서 굵은 <b>취수관</b>을 타고 바다 냄새를 따라 여기까지 온 거예요. 그런데 문풀 덮개가 닫혀 바다로 못 나가고 거름망에 막혔어요. 바깥 취수구 물 흐름이 약해진 것도 팔봉이 때문!</p><p class="small">손을 뻗으니 팔을 쏙 숨겨요. 좋아하는 걸로 꾀어 내야겠어요. (사육사 일지: 놀이 시간에는…?)</p>`,
  tub: (got) => got ? `<p><b>방류 통</b> 속에서 팔봉이가 병을 꼭 껴안고 뚜껑을 빙글빙글 돌려요. 새우를 꺼내 먹고는 몸 색이 편안한 주황빛이 됐어요.</p>` : `<p>바퀴 달린 파란 <b>방류 통</b>. 바닷물이 반쯤 차 있어요. 이름표: “팔봉이 방류용 — 8월 15일 등대 바위”.</p>`,
  phone: (st) => st === 2 ? `<div class="paper" style="font-size:16px;background:#e3f2fd">📞 (한바다 선생님은 지금 문풀 옆에 계세요.)</div>` : `<div class="paper" style="font-size:15.5px;background:#e3f2fd">📞 <b>수중 통화기</b> — “한바다야! 연구실에 왔구나! 문풀 <b>제어판</b>에 세 가지를 넣어 줘.<br>① <b>공기 압력</b> — 북쪽 벽 표를 봐. 우리 연구실이 바닷속 몇 m인지는… 아까 터널에 있었지?<br>② <b>받침대 깊이</b> — 크레인 옆 안내판 규칙대로. 해콩호 키는 대형 수조관 안내판에!<br>③ <b>유도등 개수</b> — 문풀 둘레를 따라 2 m마다 하나, 네 귀퉁이에도 꼭 하나씩. 바닥에 문풀 크기가 적혀 있어.<br>그리고… 팔봉이 소리 안 들리니? 취수관 쪽에서 뭔가 긁는 소리가 날 거야!”</div>`,
  keeper: (got) => `<div class="paper" style="font-size:15.5px;background:#e8f5e9">🧑‍🔬 “고마워, 꼬마 아쿠아리스트! 덕분에 살았어. 엘리베이터는 누수 경보 점검 전까지 못 움직이니까 <b>해콩호로 같이 바다 위 부두</b>까지 올라가자. 친구들이 야광충 보며 기다리고 있을 거야!<br>${got ? '팔봉이도 찾았구나! 오늘 밤이 원래 방류 날이었어. 올라가는 길에 <b>등대 바위</b>에 내려 주자.' : '그런데 <b>팔봉이</b>는? 그 녀석을 두고 갈 순 없어. 오늘 밤이 바다로 돌아갈 날이거든! 연구실 어딘가에 있을 거야.'}<br>잠수정 앞에서 <b>출발 약속</b> 세 가지만 확인하고 타자!”</div>`,
  glow: () => `<div class="paper" style="font-size:16px;background:#e0f7fa">✨ <b>오늘 밤의 손님, 야광충</b><br>몸길이 1 mm쯤인 아주 작은 생물. 동물도 식물도 아닌 <b>원생생물</b>이에요(짚신벌레·유글레나와 같은 무리).<br>물결에 흔들리면 몸에서 <b>파란 빛</b>을 내요. 여름밤 바다에 많이 생기면 파도가 파랗게 반짝여요!</div>`,
};
const SAFE3 = [
  ['팔봉이를 바다로 돌려보낼 곳은 어디일까요?', ['문풀 바로 아래 모래밭', '팔봉이가 구조된 등대 바위 굴 (숨을 바위틈이 많은 곳)', '물이 따뜻한 수족관 수조'], 1],
  ['해콩호에 타면 맨 먼저 할 일은?', ['안전띠를 매고 손은 무릎 위에', '해치 손잡이를 꼭 잡고 있기', '아크릴 창에 손바닥 붙이기'], 0],
  ['오늘 밤 바다를 반짝이게 하는 야광충은 어떤 생물일까요?', ['물고기 알', '아주 작은 원생생물', '바다 곰팡이(균류)'], 1],
];
const GUIDE = (() => { const p = []; for (const x of [-3, -1, 1, 3]) for (const z of [POOL.z0, POOL.z1]) p.push([x, z]); for (const x of [-3, 3]) p.push([x, -.5]); return p; })();
/* 수족관 바깥 바다(탈출 길) — 방 3 좌표, 연구실 바닥 y = 0, 바다 위 y = DEPTH */
const RIDE = { reef: [-52, -1.3, -27.4], pier: [-62, 21.2, -52], surf: [-62, DEPTH + .15, -41] };
function softSurfTex(c) { return c.ctex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); SEED = 88; g.lineCap = 'round'; for (let i = 0; i < 46; i++) { const x = rr() * w, y = rr() * h, L = 30 + rr() * 70; g.strokeStyle = `rgba(190,235,255,${.12 + rr() * .22})`; g.lineWidth = 3 + rr() * 6; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + L * .3, y - 10, x + L * .6, y + 10, x + L, y); g.stroke(); for (const dx of [-w, w]) { g.beginPath(); g.moveTo(x + dx, y); g.bezierCurveTo(x + dx + L * .3, y - 10, x + dx + L * .6, y + 10, x + dx + L, y); g.stroke(); } } }, [10, 10]); }
function hallWinTex(c) { return c.ctex(1024, 360, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0f2236'); gr.addColorStop(.6, '#24476a'); gr.addColorStop(1, '#16314a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) { const x = 90 + i * 170, rg = g.createRadialGradient(x, 10, 2, x, 10, 120); rg.addColorStop(0, 'rgba(255,226,170,.85)'); rg.addColorStop(1, 'rgba(255,226,170,0)'); g.fillStyle = rg; g.fillRect(x - 120, 0, 240, 140); }
  const fl = g.createLinearGradient(0, 250, 0, h); fl.addColorStop(0, '#1d3b57'); fl.addColorStop(1, '#0c1c2b'); g.fillStyle = fl; g.fillRect(0, 250, w, h - 250);
  g.fillStyle = '#2f5e86'; g.beginPath(); g.ellipse(470, 88, 210, 30, -.04, 0, 7); g.fill(); g.beginPath(); g.moveTo(270, 92); g.lineTo(212, 62); g.lineTo(222, 92); g.lineTo(208, 122); g.closePath(); g.fill(); g.fillStyle = '#5d88ad'; g.beginPath(); g.ellipse(500, 104, 160, 10, -.04, 0, 7); g.fill(); g.strokeStyle = '#0d1b28'; g.lineWidth = 2; for (const x of [380, 560]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 70); g.stroke(); }
  const jc = [['255,202,40', 960], ['128,222,234', 890], ['179,157,219', 820], ['244,143,177', 755]]; for (const [cc, x] of jc) { const cg = g.createLinearGradient(x - 24, 0, x + 24, 0); cg.addColorStop(0, `rgba(${cc},.35)`); cg.addColorStop(.5, `rgba(${cc},.9)`); cg.addColorStop(1, `rgba(${cc},.35)`); g.fillStyle = cg; g.fillRect(x - 24, 140, 48, 140); g.fillStyle = '#0b1620'; g.fillRect(x - 28, 278, 56, 16); g.fillRect(x - 26, 132, 52, 9); g.fillStyle = 'rgba(255,255,255,.85)'; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x - 6 + (k % 2) * 12, 170 + k * 38, 9, Math.PI, 0); g.fill(); } }
  { const tg = g.createLinearGradient(60, 0, 180, 0); tg.addColorStop(0, 'rgba(41,182,246,.4)'); tg.addColorStop(.5, 'rgba(129,212,250,.85)'); tg.addColorStop(1, 'rgba(41,182,246,.4)'); g.fillStyle = tg; g.fillRect(60, 200, 120, 80); g.fillStyle = '#0b1620'; g.fillRect(52, 278, 136, 22); g.fillStyle = '#5d6d7e'; g.beginPath(); g.ellipse(120, 272, 40, 10, 0, 0, 7); g.fill(); }
  g.fillStyle = '#0a1724'; for (let row = 0; row < 3; row++) { g.fillRect(250 + row * 14, 268 + row * 28, 200 - row * 20, 18 + row * 3); g.fillRect(520 - row * 14, 268 + row * 28, 200 - row * 20, 18 + row * 3); }
  g.fillStyle = '#060d14'; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 10, w, 10); for (const x of [0, 256, 512, 768, 1016]) g.fillRect(x, 0, 8, h); }); }
function outWorld(c, r) { const { THREE, M, box, cyl, sph, at } = c; const O = new THREE.Group(); O.visible = false; r.P.add(O); r.OUT = O; const S = new THREE.Group(); O.add(S); SEED = 3655;
  const seabed = (x, z) => -6 + Math.sin(x * .09) * Math.cos(z * .07) * .8 + Math.sin(x * .23 + z * .17) * .3;
  { const ge = new THREE.PlaneGeometry(200, 170, 60, 50); ge.rotateX(-Math.PI / 2); const p = ge.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) - 30, z = p.getZ(i) - 20; p.setX(i, x); p.setZ(i, z); p.setY(i, seabed(x, z)); } ge.computeVertexNormals(); S.add(new THREE.Mesh(ge, M(0xffffff, { r: .95, map: sandTex(c, [24, 20]) }))); }
  const con = M(0x5b6670, { r: .85 }), conD = M(0x3c4650, { r: .85 }), winM = new THREE.MeshBasicMaterial({ color: 0xffe9b8 });
  /* 연구실 겉(문풀 구멍) */
  S.add(at(box(16.6, .3, 3.2, con), 0, -2.05, -4.6)); S.add(at(box(16.6, .3, 4.0, con), 0, -2.05, 4.0)); S.add(at(box(4.6, .3, 4.4, con), -5.6, -2.05, PC.z)); S.add(at(box(4.6, .3, 4.4, con), 5.6, -2.05, PC.z));
  for (const k of [-1, 1]) { S.add(at(box(16.6, 9.4, .3, con), 0, 2.6, k * 6.3)); S.add(at(box(.3, 9.4, 12.6, con), k * 8.3, 2.6, 0)); } S.add(at(box(16.6, .3, 12.6, conD), 0, 7.4, 0));
  for (const [x, z] of [[-7, -5], [7, -5], [-7, 5], [7, 5]]) S.add(at(cyl(.35, .4, 4.2, conD, 10), x, -4.1, z));
  /* 대형 수조관 겉 + 불 켜진 큰 창 */
  S.add(at(box(32.6, 10.6, 22.6, con), -26, 5, 3)); const hw = new THREE.Mesh(new THREE.PlaneGeometry(24, 8.4), new THREE.MeshBasicMaterial({ map: hallWinTex(c) })); hw.position.set(-26, 4.9, -8.32); hw.rotation.y = Math.PI; S.add(hw);
  for (const x of [-33, -19]) { const sp = sprite(c, glowTex(c, '220,240,255'), 6, .5); sp.position.set(x, 9.9, -9.2); O.add(sp); } S.add(at(cyl(5.6, 6, 6, con, 18), -26, -3, 3));
  /* 대형 수조 건물·엘리베이터 탑 */
  S.add(at(box(50, 14, 36, conD), -30, 3, 34)); for (let i = 0; i < 8; i++) { const pw = new THREE.Mesh(new THREE.CircleGeometry(.5, 14), winM); pw.position.set(-52 + i * 6, 4, 15.9); pw.rotation.y = Math.PI; S.add(pw); }
  const tw = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 30, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0x9fe0ff, transparent: true, opacity: .25, roughness: .1, side: THREE.DoubleSide, depthWrite: false, emissive: 0x2a6a8a, emissiveIntensity: .4 })); tw.position.set(-62, 9, -58); O.add(tw);
  for (let y = -4; y < 22; y += 4) S.add(at(new THREE.Mesh(new THREE.TorusGeometry(2.32, .08, 6, 24), M(0x90a4ae, { m: .5 })), -62, y, -58)); S.children[S.children.length - 1].rotation.x = Math.PI / 2;
  S.children.filter(m => m.geometry && m.geometry.type === 'TorusGeometry').forEach(m => m.rotation.x = Math.PI / 2);
  const car = at(box(1.8, 2.2, 1.8, M(0xffffff, { e: 0xfff3c4, ei: .7, t: true, op: .7 })), -62, 7, -58); O.add(car); S.add(at(cyl(2.6, 3, 1.2, conD, 20), -62, -5.4, -58));
  /* 바위·산호·다시마 + 등대 바위 */
  const rk = M(0xffffff, { r: .9, map: rockTex(c, [1, 1]) }); for (let i = 0; i < 46; i++) { const x = -70 + rr() * 80, z = -48 + rr() * 30; if (Math.hypot(x - RIDE.reef[0], z - RIDE.reef[2] - 2) < 5) continue; const s = .6 + rr() * 2; const b = boulder(c, s, rk, 300 + i); b.position.set(x, seabed(x, z) + s * .2, z); S.add(b); }
  const reef = new THREE.Group(); reef.position.set(RIDE.reef[0], 0, RIDE.reef[2] - 1.8); S.add(reef); [[0, -4.5, 0, 3.4], [-2.4, -4.8, .6, 2.6], [2.3, -4.9, .2, 2.4], [-.4, -2.0, -.5, 2.2], [.8, -.2, -.3, 1.3], [-1.4, -1.2, .8, 1.4], [1.6, -2.4, 1.0, 1.5]].forEach(([x, y, z, s], i) => { const b = boulder(c, s, rk, 400 + i); b.position.set(x, y, z); reef.add(b); });
  const cave = new THREE.Mesh(new THREE.CircleGeometry(.55, 16), new THREE.MeshBasicMaterial({ color: 0x050a0d })); cave.position.set(RIDE.reef[0] + .05, RIDE.reef[1] - .05, RIDE.reef[2] + .32); O.add(cave);
  const lh = new THREE.Group(); lh.position.set(RIDE.reef[0] - .3, .9, RIDE.reef[2] - 1.4); S.add(lh); lh.add(at(cyl(.35, .5, 2.2, M(0xeceff1, { r: .6 }), 12), 0, 1.1, 0)); lh.add(at(cyl(.36, .36, .4, M(0xe53935, { r: .6 }), 12), 0, 1.6, 0)); const ll = sprite(c, glowTex(c, '255,240,200'), 1.6, .6); ll.position.set(RIDE.reef[0] - .3, 3.3, RIDE.reef[2] - 1.4); O.add(ll);
  const cc = [0xff7043, 0xf06292, 0xba68c8, 0xffd54f, 0x4dd0e1]; for (let i = 0; i < 40; i++) { const x = -60 + rr() * 64, z = -40 + rr() * 24; const crl = coral(c, i % 3, cc[i % 5], .8 + rr() * .8); crl.position.set(x, seabed(x, z), z); S.add(crl); }
  r.kelpO = []; for (let i = 0; i < 26; i++) { const x = -58 + rr() * 50, z = -26 + rr() * 16; if (Math.abs(z + 14.5) < 3) continue; const kp = kelp(c, 5 + rr() * 6); kp.position.set(x, seabed(x, z), z); O.add(kp); r.kelpO.push(kp); }
  const F = flatten(c, S); O.remove(S); O.add(F);
  r.schO = [school(c, 90, { cols: [0xcfd8dc, 0xeceff1], size: .36, R: 6, ex: 1.6, x: -30, y: 2, z: -22, speed: 1.5, spread: 3, arc: 1.4 }), school(c, 50, { cols: [0xffd54f, 0x4fc3f7], size: .3, R: 3, x: -50, y: 0, z: -22, speed: 1.1, spread: 1.6, arc: 2.4, dir: -1 }), school(c, 70, { cols: [0xb0bec5, 0x90caf9], size: .3, R: 4, x: -58, y: 9, z: -32, speed: 1.3, spread: 2.4, arc: 1.8 })]; r.schO.forEach(s => O.add(s));
  r.mantaO = ray(c, 4.2, 0x263238); O.add(r.mantaO);
  r.snow = marineSnow(c, 600, 10, 0xcfeeff, .05); O.add(r.snow);
  /* 물 표면(아래에서 본 모습) */
  r.surfB = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshBasicMaterial({ color: 0x8fd4f5, map: softSurfTex(c), transparent: true, opacity: 0, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending })); r.surfB.rotation.x = -Math.PI / 2; r.surfB.position.set(-50, DEPTH, -40); O.add(r.surfB);
  /* 야광충(물 위로 갈수록 많아짐) */
  { const n = 900; const geo = new THREE.BufferGeometry(); const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const an = rr() * 6.283, rad = Math.sqrt(rr()) * 16; const y = DEPTH - Math.pow(rr(), 2.2) * 12; p[i * 3] = RIDE.surf[0] + Math.cos(an) * rad; p[i * 3 + 1] = Math.min(y, DEPTH + .05); p[i * 3 + 2] = RIDE.surf[2] - 4 + Math.sin(an) * rad; } geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); r.glowP = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x4fe3ff, map: glowTex(c, '160,240,255'), size: .3, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); r.glowP.frustumCulled = false; O.add(r.glowP); }
  /* 바다 위: 밤하늘·달·물결·부두·친구들 */
  const UP = new THREE.Group(); UP.visible = false; r.P.add(UP); r.UP = UP;
  r.sky = skySphere(c, nightSkyTex(c), 70); UP.add(r.sky); const moon = sprite(c, glowTex(c, '255,250,225'), 9, .95, false); moon.material.fog = false; r.moon = moon; UP.add(moon); const moonC = sprite(c, c.ctex(64, 64, g => { g.fillStyle = '#fffbe8'; g.beginPath(); g.arc(32, 32, 28, 0, 7); g.fill(); g.fillStyle = 'rgba(200,200,180,.35)'; g.beginPath(); g.arc(24, 26, 6, 0, 7); g.arc(38, 40, 5, 0, 7); g.fill(); }), 3.2, 1, false); moonC.material.fog = false; r.moonC = moonC; UP.add(moonC);
  const seaT = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#04101d'; g.fillRect(0, 0, w, h); SEED = 71; for (let i = 0; i < 70; i++) { const y = rr() * h, x = rr() * w, L = 20 + rr() * 50; g.strokeStyle = `rgba(${60 + rr() * 60 | 0},${200 + rr() * 55 | 0},255,${.25 + rr() * .5})`; g.lineWidth = 1.5 + rr() * 2.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 4, x + L, y); g.stroke(); } }, [22, 22]);
  r.seaTop = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), new THREE.MeshBasicMaterial({ map: seaT, color: 0xffffff })); r.seaTop.rotation.x = -Math.PI / 2; r.seaTop.position.set(-62, DEPTH, -60); UP.add(r.seaTop);
  const PU = new THREE.Group(); UP.add(PU); const pc = M(0x8d9aa6, { r: .85 });
  PU.add(at(box(22, .6, 12, pc), RIDE.pier[0], RIDE.pier[1] - .3, RIDE.pier[2] - 4)); for (let x = -71; x <= -53; x += 4) for (const z of [-50.5, -59]) PU.add(at(cyl(.3, .3, 5, M(0x6d7a85), 8), x, DEPTH - 1.6, z));
  for (let x = -72.5; x <= -51.5; x += 1.5) PU.add(at(box(.06, 1.0, .06, M(0xcfd8dc, { m: .5 })), x, RIDE.pier[1] + .5, -46.2)); PU.add(at(box(21.2, .06, .06, M(0xcfd8dc, { m: .5 })), RIDE.pier[0], RIDE.pier[1] + 1.0, -46.2));
  PU.add(at(cyl(4, 4, 6, M(0xb3e5fc, { r: .1, t: true, op: .45 }), 24), -62, RIDE.pier[1] + 3, -57)); PU.add(at(cyl(4.3, 4.3, .4, M(0x546e7a), 24), -62, RIDE.pier[1] + 6.1, -57)); const twl = label(c, 5, .9, '바다별 부두', '#0b1620', '#80deea', 60); twl.position.set(-62, RIDE.pier[1] + 6.8, -52.9); PU.add(twl);
  r.lamps = []; for (const x of [-71, -64.5, -59.5, -53]) { PU.add(at(cyl(.07, .09, 3.4, M(0x37474f), 8), x, RIDE.pier[1] + 1.7, -47)); const gl = sprite(c, glowTex(c, '255,226,170'), 1.2, .85); gl.position.set(x, RIDE.pier[1] + 3.5, -47); UP.add(gl); r.lamps.push(gl); }
  const kidC = [0xe53935, 0x1e88e5, 0x43a047, 0xfdd835, 0x8e24aa, 0xfb8c00, 0x00897b, 0xf06292]; const list = []; for (let i = 0; i < 16; i++) { const x = -70.5 + i * 1.2 + (i % 2) * .2; if (i === 7 || i === 8) continue; list.push({ x, y: RIDE.pier[1], z: -47.1 - (i % 3) * .5, ry: 0, arm: i % 3 === 0 ? 1 : 0, o: { s: .82, top: kidC[i % 8], bot: 0x37474f, hair: 0x1c1815, pony: i % 4 === 1 ? 0xff4081 : undefined } }); }
  const cr = crowd(c, list); const crF = flatten(c, cr); UP.add(crF);
  r.wavers = []; for (const [x, o] of [[-61.9, { s: .82, top: 0xffeb3b, bot: 0x37474f, hair: 0x1c1815 }], [-60.7, { s: .82, top: 0x4fc3f7, bot: 0x263238, hair: 0x3e2723, pony: 0xff7043 }], [-63.2, { s: 1, top: 0x8d6e63, bot: 0x37474f, hair: 0x212121, glasses: true }]]) { const q = person(c, o); q.g.position.set(x, RIDE.pier[1], -47.0); UP.add(q.g); r.wavers.push(q); }
  for (const p of list.filter((_, i) => i % 2 === 0)) { const fl = sprite(c, glowTex(c, '255,250,220'), .9, .8); fl.position.set(p.x + .25, p.y + .95, p.z + .25); UP.add(fl); }
  r.moonL = new THREE.DirectionalLight(0xbcd2ff, 0); r.moonL.position.set(-20, 60, -120); r.P.add(r.moonL); r.pierL = new THREE.PointLight(0xffd9a0, 0, 26, 1.2); r.pierL.position.set(-62, RIDE.pier[1] + 4, -48); r.P.add(r.pierL);
}
const room3 = {
  id: 'moonpool', name: '문풀 연구실',
  bounds: { type: 'rect', hw: L3.W - .4, hd: L3.D - .4 },
  start: { x: -6.4, z: 4.0, yaw: -.96 },
  backStart: { x: -6.4, z: 4.0, yaw: -.96 },
  bg: 0x1b2430, exposure: 1.15, models: ['shark', 'whaleshark', 'ray', 'turtle', 'octoBody', 'octoSeg', 'blueWhale', 'fishA', 'fishB', 'kelp', 'coralA', 'coralB', 'coralC', 'sub', 'bagkit'], decoys: ['gear', 'tools', 'ladder', 'charger'],
  intro: '직원 문 너머는 노란 크레인이 매달린 문풀 연구실. 바닥 한가운데 바닷물이 찰랑이는 커다란 웅덩이가 있어요. 동쪽 상자 속에서 “끼익… 탁탁” 소리가!',
  hints: [
    '문풀 <b>제어판</b>에 세 가지를 맞춰요: ① 공기 압력(북쪽 벽 표 + 터널의 수심) ② 받침대 깊이(크레인 옆 안내판 + 대형 수조관의 해콩호 안내판) ③ 유도등 개수(바닥의 문풀 크기 + 방송에서 들은 간격). 동쪽 <b>거름망 상자</b>도 살펴봐요.',
    '① 물 위 1기압, 10 m마다 1기압씩 → 수심 20 m는? ② 해콩호 높이 2와 1/4 m의 2/3 → 9/4 × 2/3. ③ 문풀 둘레 = (6 + 4) × 2 = 20 m, 귀퉁이부터 2 m마다 하나씩 한 바퀴. 팔봉이는 <b>새우 넣은 뚜껑 병</b>을 좋아해요(채집 병 + 새우).',
    '제어판: <b>3기압 · 1과 1/2 m · 10개</b>. 거름망 상자에 문어 놀이 병 → 팔봉이가 방류 통으로. 해콩호 출발 약속: 등대 바위 굴 · 안전띠 · 원생생물.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3641;
    const r = { P, camR: c.camera }; const S = new THREE.Group(); P.add(S); const { W, D, H } = L3;
    const hobj = (id, x, y, z, w, h, d, pt, lb, rg) => { const g = new THREE.Group(); g.position.set(x, y, z); hit(c, g, w, h, d); P.add(g); obj(id, g, pt, lb, rg); return g; };
    r.hemi = new THREE.HemisphereLight(0xe3ecf5, 0x3a4048, .95); P.add(r.hemi); r.amb = new THREE.AmbientLight(0x8090a0, .4); P.add(r.amb);
    r.ceil = []; for (const [x, z] of [[-4.5, -3], [4.5, -3], [-4.5, 3.2], [4.5, 3.2]]) { const l = new THREE.PointLight(0xfff0d8, 7, 15, 1.2); l.position.set(x, 6.3, z); P.add(l); r.ceil.push(l); }
    /* 바닥(문풀 구멍)·벽·천장 */
    const plT = c.ctex(128, 128, (g, w, h) => { g.fillStyle = '#7b858e'; g.fillRect(0, 0, w, h); g.fillStyle = '#939da6'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.save(); g.translate(i * 16 + 8, j * 16 + 8); g.rotate((i + j) % 2 ? .6 : -.6); g.fillRect(-5, -1.5, 10, 3); g.restore(); } }, [1, 1]);
    const fm = (w, d) => { const t = plT.clone(); t.needsUpdate = true; t.repeat.set(w / 1.2, d / 1.2); return M(0xffffff, { r: .5, m: .3, map: t }); };
    for (const [x0, x1, z0, z1] of [[-W, W, -D, POOL.z0], [-W, W, POOL.z1, D], [-W, POOL.x0, POOL.z0, POOL.z1], [POOL.x1, W, POOL.z0, POOL.z1]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), fm(x1 - x0, z1 - z0)); f.rotation.x = -Math.PI / 2; f.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); S.add(f); }
    const wT = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#c9d3da'; g.fillRect(0, 0, w, h); g.fillStyle = '#b4c0c8'; g.fillRect(0, h * .62, w, h * .38); g.fillStyle = '#ffc928'; g.fillRect(0, h * .6, w, 6); for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x, 0, 2, h); } }, [6, 1]);
    const wM = M(0xffffff, { r: .7, map: wT }); for (const k of [-1, 1]) { const w1 = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, H), wM); w1.position.set(0, H / 2, k * D); w1.rotation.y = k > 0 ? Math.PI : 0; S.add(w1); const w2 = new THREE.Mesh(new THREE.PlaneGeometry(2 * D, H), wM); w2.position.set(k * W, H / 2, 0); w2.rotation.y = -k * Math.PI / 2; S.add(w2); }
    const cl = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, 2 * D), M(0x2f3a44, { r: .9 })); cl.rotation.x = Math.PI / 2; cl.position.y = H; S.add(cl);
    /* 문풀: 수직 벽·물·덮개·테두리 줄무늬·난간 */
    const shM = M(0x34424e, { r: .6, m: .3, side: THREE.DoubleSide }); const pw = POOL.x1 - POOL.x0, pd = POOL.z1 - POOL.z0;
    for (const k of [-1, 1]) { const a1 = new THREE.Mesh(new THREE.PlaneGeometry(pw, 3.2), shM); a1.position.set(PC.x, -1.6, PC.z + k * pd / 2); S.add(a1); const a2 = new THREE.Mesh(new THREE.PlaneGeometry(pd, 3.2), shM); a2.rotation.y = Math.PI / 2; a2.position.set(PC.x + k * pw / 2, -1.6, PC.z); S.add(a2); }
    r.water = new THREE.Mesh(new THREE.PlaneGeometry(pw, pd), new THREE.MeshStandardMaterial({ color: 0x0b4a5e, roughness: .15, metalness: .2, transparent: true, opacity: .82 })); r.water.rotation.x = -Math.PI / 2; r.water.position.set(PC.x, POOL.y, PC.z); P.add(r.water);
    r.wcau = new THREE.Mesh(new THREE.PlaneGeometry(pw, pd), new THREE.MeshBasicMaterial({ map: causticTex(c, 77, [2, 1.4]), transparent: true, opacity: .12, blending: THREE.AdditiveBlending, depthWrite: false })); r.wcau.rotation.x = -Math.PI / 2; r.wcau.position.set(PC.x, POOL.y + .01, PC.z); P.add(r.wcau);
    r.hatch = []; for (const k of [-1, 1]) { const hh = at(box(pw / 2, .2, pd, M(0x263238, { m: .5, r: .5 })), PC.x + k * pw / 4, -3.1, PC.z); P.add(hh); r.hatch.push(hh); }
    const hzT = c.ctex(128, 16, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#212121' : '#ffc928'; g.beginPath(); g.moveTo(i * 16, h); g.lineTo(i * 16 + 8, 0); g.lineTo(i * 16 + 24, 0); g.lineTo(i * 16 + 16, h); g.fill(); } }, [6, 1]);
    for (const [w, d, x, z] of [[pw + .6, .3, PC.x, POOL.z0 - .15], [pw + .6, .3, PC.x, POOL.z1 + .15], [.3, pd, POOL.x0 - .15, PC.z], [.3, pd, POOL.x1 + .15, PC.z]]) { const s1 = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M(0xffffff, { r: .6, map: hzT })); s1.rotation.x = -Math.PI / 2; s1.position.set(x, .006, z); S.add(s1); }
    const rlM = M(0xffc928, { r: .5, m: .2 }); const post = (x, z) => S.add(at(cyl(.035, .035, 1.05, rlM, 6), x, .52, z));
    for (let x = POOL.x0 - .4; x <= POOL.x1 + .41; x += 1.15) post(x, POOL.z0 - .4); for (let z = POOL.z0 - .4; z <= POOL.z1 + .41; z += 1.1) { post(POOL.x0 - .4, z); post(POOL.x1 + .4, z); } for (const x of [POOL.x0 - .4, -1.6, 1.6, POOL.x1 + .4]) post(x, POOL.z1 + .4);
    S.add(rod(c, [POOL.x0 - .4, 1.05, POOL.z0 - .4], [POOL.x1 + .4, 1.05, POOL.z0 - .4], .03, rlM)); for (const x of [POOL.x0 - .4, POOL.x1 + .4]) S.add(rod(c, [x, 1.05, POOL.z0 - .4], [x, 1.05, POOL.z1 + .4], .03, rlM)); S.add(rod(c, [POOL.x0 - .4, 1.05, POOL.z1 + .4], [-1.6, 1.05, POOL.z1 + .4], .03, rlM)); S.add(rod(c, [1.6, 1.05, POOL.z1 + .4], [POOL.x1 + .4, 1.05, POOL.z1 + .4], .03, rlM));
    for (let x = -2.4; x <= 2.41; x += 1.2) for (let z = -2.0; z <= 1.01; z += 1.0) col(x, z, .75);
    for (const [txt, x, z, ry, w] of [['◀── 가로 6 m ──▶', PC.x, POOL.z0 - .75, 0, 3.0], ['세로 4 m', POOL.x1 + .8, PC.z, Math.PI / 2, 1.6]]) { const lb = label(c, w, .38, txt, 'rgba(0,0,0,0)', '#ffe082', 44); lb.material.transparent = true; lb.rotation.set(-Math.PI / 2, 0, ry); lb.position.set(x, .012, z); S.add(lb); }
    r.guide = GUIDE.map(([x, z]) => { const g = at(cyl(.09, .11, .08, M(0x37474f, { e: 0x00e5ff, ei: 0 }), 10), x, .04, z); P.add(g); return g; });
    hobj('pool', PC.x, POOL.y, PC.z, pw, .2, pd, [PC.x, POOL.z1 + 1.1], '문풀', { valueOf: () => KV3.sub ? -1 : 3.5 });
    /* 크레인·받침대 */
    const crM = M(0xffb300, { r: .5, m: .3 }); S.add(at(box(2 * W, .45, .45, crM), 0, 6.35, PC.z)); r.trol = at(box(1.0, .4, .8, M(0x37474f, { m: .4 })), 0, 5.95, PC.z); P.add(r.trol);
    r.cab = cyl(.025, .025, 1, M(0x212121), 6); r.cab.position.set(0, 5, PC.z); P.add(r.cab);
    r.crd = new THREE.Group(); r.crd.position.set(0, 2.3, PC.z); P.add(r.crd); const og = M(0xff7043, { r: .5, m: .2 }); for (const x of [-1.1, 1.1]) { r.crd.add(at(box(.12, .12, 2.4, og), x, 0, 0)); for (const z of [-1.1, 1.1]) r.crd.add(at(box(.1, 1.6, .1, og), x, .8, z)); } r.crd.add(at(box(2.4, .1, .1, og), 0, 1.6, -1.1)); r.crd.add(at(box(2.4, .1, .1, og), 0, 1.6, 1.1)); r.crd.add(at(box(.6, .1, .6, og), 0, 1.65, 0));
    const crs = screen(c, 1.3, .95, 320, 234, (q, w, h) => { q.fillStyle = '#fff3e0'; q.fillRect(0, 0, w, h); q.strokeStyle = '#ff7043'; q.lineWidth = 8; q.strokeRect(4, 4, w - 8, h - 8); TXT(q, '🏗️ 받침대 내리기 규칙', w / 2, 44, 24, '#bf360c'); TXT(q, '잠수정 높이의', w / 2, 100, 26, '#3e2723'); TXT(q, '2/3 만큼 물속으로!', w / 2, 146, 28, '#c62828'); TXT(q, '(잠수정 안내판: 대형 수조관)', w / 2, 200, 17, '#6d4c41'); }); crs.position.set(W - .05, 1.9, -1.0); crs.rotation.y = -Math.PI / 2; P.add(crs); obj('cradle', crs, [W - 1.4, -1.0], '받침대 규칙', 1.5);
    /* 압력 표(북쪽 벽) */
    const ptT = screen(c, 1.6, 1.3, 320, 260, (q, w, h) => { q.fillStyle = '#f5f9fc'; q.fillRect(0, 0, w, h); q.strokeStyle = '#1565c0'; q.lineWidth = 8; q.strokeRect(4, 4, w - 8, h - 8); TXT(q, '🫧 수심과 공기 압력', w / 2, 38, 24, '#0d47a1'); [['0 m', '1기압'], ['10 m', '2기압'], ['20 m', '??'], ['30 m', '4기압'], ['40 m', '5기압']].forEach(([d, p], i) => { TXT(q, d, 90, 84 + i * 36, 22, '#263238'); TXT(q, p, 220, 84 + i * 36, 22, i === 2 ? '#90a4ae' : '#263238'); }); q.fillStyle = 'rgba(120,160,200,.35)'; q.beginPath(); q.ellipse(220, 150, 60, 20, .2, 0, 7); q.fill(); }); ptT.position.set(-1.6, 2.2, -D + .05); P.add(ptT); obj('ptable', ptT, [-1.6, -4.4], '압력 표', 1.6);
    /* 제어판 */
    const cs = new THREE.Group(); cs.position.set(-4.4, 0, -4.5); cs.rotation.y = .45; P.add(cs); cs.add(at(box(1.8, 1.0, .8, M(0x546e7a, { m: .3, r: .5 })), 0, .5, 0)); const top = at(box(1.8, .08, .9, M(0x37474f, { m: .3 })), 0, 1.06, .05); top.rotation.x = .2; cs.add(top);
    r.csT = c.ctex(384, 200, (q, w, h) => drawConsole(q, w, h, 0)); const csS = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .68), new THREE.MeshBasicMaterial({ map: r.csT })); csS.position.set(0, 1.55, -.3); cs.add(csS); cs.add(at(box(1.4, .78, .06, M(0x263238)), 0, 1.55, -.34));
    for (let i = 0; i < 3; i++) { { const kb = at(cyl(.09, .09, .06, M([0x29b6f6, 0xff7043, 0x00e5ff][i], { r: .4, e: [0x29b6f6, 0xff7043, 0x00e5ff][i], ei: .3 }), 14), -.5 + i * .5, 1.11, .1); kb.rotation.x = .2; cs.add(kb); } } col(-4.4, -4.5, 1.0); obj('panel', cs, [-3.7, -3.2], '문풀 제어판', 1.6);
    /* 취수관 거름망 상자 + 팔봉이 */
    const fb = new THREE.Group(); fb.position.set(6.7, 0, -4.4); P.add(fb); const stl = M(0x78909c, { m: .5, r: .4 }); fb.add(at(box(1.3, 1.2, .1, stl), 0, .6, -.55)); fb.add(at(box(1.3, .1, 1.2, stl), 0, 1.2, 0)); fb.add(at(box(1.3, .1, 1.2, stl), 0, .05, 0)); fb.add(at(box(.1, 1.2, 1.2, stl), .6, .6, 0));
    fb.add(at(box(.08, 1.2, .08, stl), -.62, .6, -.56)); fb.add(at(box(.08, 1.2, .08, stl), -.62, .6, .56)); for (let i = 0; i < 9; i++) fb.add(at(cyl(.012, .012, 1.1, M(0xcfd8dc, { m: .6 }), 4), -.63, .6, -.48 + i * .12)); for (let j = 0; j < 4; j++) { const hb = cyl(.012, .012, 1.1, M(0xcfd8dc, { m: .6 }), 4); hb.rotation.x = Math.PI / 2; hb.position.set(-.63, .2 + j * .27, 0); fb.add(hb); }
    fb.add(at(box(.1, 1.2, 1.2, stl), 0, .6, .55)); fb.children[fb.children.length - 1].scale.set(13, 1, .08);
    const pipe = cyl(.32, .32, 1.0, M(0x546e7a, { m: .4 }), 16); pipe.rotation.z = Math.PI / 2; pipe.position.set(7.85, .5, -4.4); P.add(pipe); { const mo = new THREE.Mesh(new THREE.CircleGeometry(.3, 18), new THREE.MeshBasicMaterial({ color: 0x05080a })); mo.position.set(7.24, .5, -4.4); mo.rotation.y = -Math.PI / 2; P.add(mo); } P.add(at(cyl(.36, .36, .14, M(0x37474f), 16), 7.42, .5, -4.4)); P.children[P.children.length - 1].rotation.z = Math.PI / 2; const pipeV = cyl(.32, .32, 3.2, M(0x546e7a, { m: .4 }), 16); pipeV.position.set(7.6, 2.3, -5.6); P.add(pipeV);
    const lbF = label(c, 1.0, .22, '취수관 거름망', '#37474f', '#ffe082', 40); lbF.position.set(-.67, 1.35, 0); lbF.rotation.y = -Math.PI / 2; fb.add(lbF);
    r.octF = octopus(c, .5, 0xd8572a); r.octF.position.set(6.5, .12, -4.4); r.octF.rotation.y = Math.PI; r.octF.userData.mat.emissive.setHex(0x4a1606); P.add(r.octF); col(6.7, -4.4, .9); obj('filter', fb, [5.3, -4.0], '거름망 상자', 1.5);
    /* 방류 통 */
    const tub = new THREE.Group(); tub.position.set(5.0, 0, 3.7); P.add(tub); tub.add(at(cyl(.6, .52, .7, M(0x1e88e5, { r: .5 }), 20), 0, .45, 0)); tub.add(at(cyl(.56, .56, .02, M(0x4fc3f7, { r: .1, t: true, op: .7 }), 20), 0, .72, 0)); for (const [x, z] of [[-.35, -.35], [.35, -.35], [-.35, .35], [.35, .35]]) tub.add(at(sph(.06, M(0x212121), 8), x, .06, z));
    const lbT = label(c, .8, .18, '방류 통', '#ffffff', '#1565c0', 40); lbT.position.set(0, .5, -.6); lbT.rotation.y = Math.PI; tub.add(lbT);
    r.octT = octopus(c, .26, 0xe07a3f); r.octT.position.set(5.0, .55, 3.7); r.octT.visible = false; P.add(r.octT); r.jarT = at(cyl(.06, .06, .16, M(0xe1f5fe, { t: true, op: .5 }), 10), 5.08, .78, 3.7); r.jarT.visible = false; P.add(r.jarT);
    col(5.0, 3.7, .7); obj('tub', tub, [4.0, 2.8], '방류 통', 1.5);
    /* 수중 통화기·야광충 포스터·장비 */
    const ph = new THREE.Group(); ph.position.set(-W + .06, 0, -2.4); ph.rotation.y = Math.PI / 2; P.add(ph); ph.add(at(box(.5, .7, .14, M(0xffc928, { r: .5 })), 0, 1.5, 0)); ph.add(at(box(.12, .4, .12, M(0x212121)), -.12, 1.55, .1)); r.phL = at(sph(.035, M(0x00e676, { e: 0x00e676, ei: 1.5 }), 6), .16, 1.75, .08); ph.add(r.phL);
    const phl = label(c, .9, .2, '📞 수중 통화기', '#263238', '#ffe082', 40); phl.position.set(0, 2.0, .08); ph.add(phl); obj('phone', ph, [-6.7, -2.4], '수중 통화기', 1.5);
    const gp = screen(c, 1.2, 1.5, 256, 320, (q, w, h) => { q.fillStyle = '#03121f'; q.fillRect(0, 0, w, h); SEED = 81; for (let i = 0; i < 300; i++) { q.fillStyle = `rgba(80,230,255,${rr() * .9})`; q.beginPath(); q.arc(rr() * w, 140 + rr() * 170, 1 + rr() * 2.5, 0, 7); q.fill(); } TXT(q, '✨ 야광충', w / 2, 50, 36, '#84ffff'); TXT(q, '바다의 파란 별', w / 2, 96, 22, '#b2ebf2'); }); gp.position.set(-2.6, 2.0, D - .05); gp.rotation.y = Math.PI; P.add(gp); obj('glow', gp, [-2.6, 4.6], '야광충 포스터', 1.6);
    const gear = new THREE.Group(); gear.position.set(1.6, 0, D - .35); S.add(gear); gear.add(at(box(2.6, .06, .06, M(0x9e9e9e, { m: .5 })), 0, 2.1, 0)); for (let i = 0; i < 4; i++) { const ws = new THREE.Group(); ws.position.set(-1.0 + i * .66, 1.4, 0); gear.add(ws); ws.add(at(box(.46, .7, .14, M([0x263238, 0x1565c0, 0x263238, 0xff7043][i], { r: .8 })), 0, 0, 0)); ws.add(at(box(.2, .6, .12, M([0x263238, 0x1565c0, 0x263238, 0xff7043][i], { r: .8 })), -.1, -.62, 0)); ws.add(at(box(.2, .6, .12, M([0x263238, 0x1565c0, 0x263238, 0xff7043][i], { r: .8 })), .1, -.62, 0)); }
    hobj('gear', 1.6, 1.3, D - .35, 2.6, 2, .4, [1.6, 4.6], '잠수복 걸이', 1.5);
    const tl = new THREE.Group(); tl.position.set(4.4, 0, -D + .06); S.add(tl); tl.add(at(box(2.0, 1.2, .04, M(0x8d6e63, { r: .8 })), 0, 1.8, 0)); for (let i = 0; i < 7; i++) tl.add(at(box(.06, .3 + (i % 3) * .1, .05, M([0xd32f2f, 0x1976d2, 0x9e9e9e][i % 3], { m: .4 })), -.8 + i * .27, 1.8, .04)); hobj('tools', 4.4, 1.8, -D + .1, 2, 1.2, .2, [4.4, -4.6], '공구 벽', 1.5);
    const ld = new THREE.Group(); ld.position.set(W - .25, 0, 4.4); S.add(ld); for (const z of [-.25, .25]) ld.add(at(box(.06, H, .06, M(0xb0bec5, { m: .5 })), 0, H / 2, z)); for (let y = .3; y < H; y += .35) ld.add(at(box(.05, .04, .5, M(0xb0bec5, { m: .5 })), 0, y, 0)); hobj('ladder', W - .25, 2, 4.4, .3, 4, .7, [W - 1.3, 4.4], '비상 사다리', 1.5);
    const ch = new THREE.Group(); ch.position.set(-6.7, 0, -4.9); S.add(ch); ch.add(at(box(1.3, 1.6, .7, M(0x455a64, { m: .3 })), 0, .8, 0)); for (let i = 0; i < 4; i++) ch.add(at(box(.18, .06, .02, M(i < 1 ? 0x00e676 : 0x37474f, { e: i < 1 ? 0x00e676 : 0, ei: 1 })), -.4 + i * .25, 1.2, .36)); col(-6.7, -4.9, .8); hobj('charger', -6.7, .8, -4.9, 1.3, 1.6, .7, [-6.2, -3.8], '충전기', 1.5);
    const bd = new THREE.Group(); bd.position.set(-W + .05, 0, 4.0); bd.rotation.y = Math.PI / 2; S.add(bd); bd.add(at(box(1.5, 2.5, .12, M(0x546e7a, { m: .5, r: .35 })), 0, 1.25, 0)); bd.add(at(box(1.2, 2.2, .08, M(0x78909c, { m: .5, r: .4 })), 0, 1.1, .06)); hobj('back', -W + .2, 1.2, 4.0, .3, 2.4, 1.4, [-6.6, 4.0], '대형 수조관으로', 1.4);
    const S2 = flatten(c, S); P.remove(S); P.add(S2);
    /* 해콩호(바다 아래에서 떠오름)·한바다 선생님 */
    r.sub = subMarine(c); r.sub.rotation.order = 'YXZ'; r.sub.rotation.y = Math.PI / 2; r.sub.position.set(PC.x, -9, PC.z); P.add(r.sub); r.sub.visible = false;
    r.pilot = person(c, { s: .82, sit: true, top: 0x0277bd, bot: 0x263238, hair: 0x3e2723, pony: 0xff7043 }); r.pilot.g.position.set(.36, -.93, -.2); r.pilot.g.rotation.y = Math.PI; r.sub.add(r.pilot.g); r.pilot.g.visible = false;
    r.subGlow = []; for (const k of [-1, 1]) { const sp = sprite(c, glowTex(c, '255,244,214'), 2.6, 0); sp.position.set(k * .72, -.55, -1.1); r.sub.add(sp); r.subGlow.push(sp); }
    r.spot = new THREE.SpotLight(0xfff3d8, 0, 28, .55, .5, 1.2); r.spot.position.set(0, -.4, -1.0); r.sub.add(r.spot); r.spot.target.position.set(0, -2.6, -9); r.sub.add(r.spot.target);
    obj('sub', r.sub, [PC.x, POOL.z1 + 1.1], '해콩호', { valueOf: () => KV3.sub ? 3.2 : -1 });
    r.keeper = person(c, { top: 0x0277bd, bot: 0x263238, hair: 0x3e2723, pony: 0xff7043 }); r.keeper.g.position.set(-2.2, -50, 2.9); P.add(r.keeper.g); obj('keeper', r.keeper.g, [-2.2, 3.8], '한바다 선생님', { valueOf: () => KV3.sub ? 1.5 : -1 });
    r.octR = octopus(c, .36, 0xd8572a); r.octR.visible = false; P.add(r.octR);
    r.poolL = new THREE.PointLight(0x40e0ff, 0, 9, 1.3); r.poolL.position.set(PC.x, -1.6, PC.z); P.add(r.poolL);
    r.bub = []; for (let i = 0; i < 14; i++) { const b = sprite(c, glowTex(c, '220,250,255'), .25, 0); b.position.set(PC.x + (rr() - .5) * 5, POOL.y - rr() * 2.5, PC.z + (rr() - .5) * 3.4); P.add(b); r.bub.push(b); }
    r.fade = fader(c); P.add(r.fade);
    outWorld(c, r);
    return r;
  },
  objects: {
    ptable(a) { a.done('ptable'); a.look('🫧 수심과 공기 압력', R3H.ptable(), 'n3_press'); },
    cradle(a) { a.done('cradle'); a.look('🏗️ 받침대 내리기 규칙', R3H.cradle(), 'n3_cradle'); },
    pool(a) { a.done('pool'); a.look('🌊 문풀', R3H.pool(), 'n3_pool'); },
    phone(a) { a.done('phone'); a.look('📞 수중 통화기', R3H.phone(a.flag('subUp') ? 2 : 1), a.flag('subUp') ? undefined : 'n3_phone'); },
    glow(a) { a.done('glow'); a.look('✨ 야광충', R3H.glow(), 'n3_glow'); },
    filter(a, sel) { if (a.flag('gotOcto')) { if (sel) return a.wrongItem(); return a.look('🐙 거름망 상자', R3H.filter(true)); }
      if (sel === 'toyJar') { a.setFlag('gotOcto'); a.take('toyJar'); a.done('filter'); a.look('🐙 팔봉이를 꾀어 내기', '<p>새우가 든 뚜껑 병을 거름망 앞에 대자 팔 여덟 개가 와락! 팔봉이가 병을 꼭 껴안고 뚜껑을 돌리기 시작해요.</p><p>그 틈에 거름망 뚜껑을 열고 병째 살살 들어 <b>방류 통</b>으로 옮겼어요. 팔봉이는 새우를 꺼내 먹느라 정신이 없어요! 🐙🦐</p>', 'n3_octo'); return; }
      if (sel === 'shrimp') return a.toast('새우를 내밀자 팔이 쑥— 새우만 쏙 빼 가고 다시 숨어요! 그냥 주면 안 되겠어요. 사육사 일지의 놀이 방법처럼…', 2600);
      if (sel === 'jar') return a.toast('빈 병엔 관심이 없나 봐요. 팔 끝으로 톡 건드려 보고는 그만.', 1900);
      if (sel) return a.wrongItem(); a.setFlag('sawOcto'); a.look('🐙 거름망 상자 속', R3H.filter(false), 'n3_filter'); },
    tub(a, sel) { if (sel === 'toyJar' && !a.flag('gotOcto')) return a.toast('팔봉이는 동쪽 거름망 상자 속에 있어요!', 1600); if (sel) return a.wrongItem(); a.look('🪣 방류 통', R3H.tub(a.flag('gotOcto'))); },
    panel(a, sel) { if (sel) return a.wrongItem(); if (a.flag('meta')) return a.toast('문풀 덮개가 열렸어요. 화면: “해콩호 도착 · 유도등 10개 켜짐”.', 1800);
      a.lock({ type: 'dial', title: '🌊 문풀 덮개 비상 개방', intro: '<p>제어판 화면: <b>“세 가지를 맞추고 열기를 누르세요.”</b></p><div class="paper" style="font-size:15px">① 연구실 <b>공기 압력</b> (바깥 물의 압력과 같게)<br>② 받침대를 물속으로 내릴 <b>깊이</b><br>③ 문풀 둘레에 켤 <b>유도등 개수</b></div>', wheels: [['1기압', '2기압', '3기압', '4기압', '5기압', '21기압'], ['1 m', '1과 1/4 m', '1과 1/2 m', '1과 3/4 m', '2 m', '2와 1/3 m'], ['5개', '8개', '10개', '12개', '20개', '24개']], answer: ['3기압', '1과 1/2 m', '10개'],
        no: '삐— 덮개가 꿈쩍 안 해요. 압력 표와 터널의 수심, 받침대 규칙과 해콩호 높이, 문풀 크기와 유도등 간격을 다시 맞춰 봐요.', ok: '띠링! 쉬이이— 공기가 차오르고, 덮개 잠금이 풀려요!',
        onSolve: () => { a.setFlag('meta'); a.done('panel'); a.done('ptable'); a.done('cradle'); a.done('pool'); } }); },
    sub(a, sel) { if (!a.flag('subUp')) return room3.objects.pool(a); if (sel) return a.wrongItem(); if (a.flag('ride')) return;
      if (!a.flag('gotOcto')) return a.toast('한바다 선생님: “잠깐! 팔봉이를 꼭 데려가야 해. 오늘 밤이 바다로 돌아갈 날이야!”', 2600);
      a.lock({ type: 'quiz', title: '🟡 해콩호 출발 약속', intro: '<p>한바다 선생님: “출발 전에 약속 세 가지!”</p>', qs: SAFE3, ok: '좋아, 출발!', onSolve: () => { a.setFlag('ride'); a.done('sub'); } }); },
    keeper(a, sel) { if (!a.flag('subUp')) return; if (sel === 'toyJar') return a.toast('“그건 팔봉이 놀이 병이구나! 팔봉이한테 줘 봐!”', 1800); if (sel) return a.wrongItem(); a.done('keeper'); a.look('🧑‍🔬 한바다 선생님', R3H.keeper(a.flag('gotOcto')), 'n3_keeper'); },
    back(a) { if (a.flag('ride')) return; a.goRoom(1); },
    gear(a) { a.toast('잠수복과 오리발이 걸려 있어요. 어린이 크기는 없어요!', 1600); },
    tools(a) { a.toast('렌치·드라이버·밧줄… 지금 필요한 건 없어요.', 1500); },
    ladder(a) { a.toast('위층 비상 통로 사다리. 누수 경보 때문에 위 뚜껑이 잠겼어요.', 1800); },
    charger(a) { a.toast('해콩호 충전기: 충전 단자는 문풀 옆에 있어요. 해콩호가 들어와야 충전하죠!', 1900); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2); const t = tt; KV3.sub = a.flag('subUp') && !a.flag('ride');
    if (S.room === 2 && !a.flag('ride')) roomView(r, a, 0x1b2430, 18, 60, 80);
    r.wcau.material.map.offset.set(t * .03, t * .02);
    /* 팔봉이 */
    const got = a.flag('gotOcto'); r.octF.visible = !got; if (!got) { octoPose(r.octF, t, .5, .35, 2.2); r.octF.position.x = 6.5 + Math.sin(t * .9) * .06; }
    r.octT.visible = got && !a.flag('ride'); r.jarT.visible = r.octT.visible; if (r.octT.visible) { octoPose(r.octT, t, .9, .25, 1.6); r.jarT.rotation.y += dt * 2; }
    r.phL.material.emissiveIntensity = a.flag('subUp') ? .2 : (Math.sin(t * 4) > 0 ? 2 : .2);
    /* 덮개 열기 → 받침대 → 해콩호 떠오름 */
    if (a.flag('meta')) { r.mt = (r.mt ?? (a.flag('subUp') ? 20 : 0)) + dt; } const mt = r.mt ?? -1;
    const ck = clamp(mt / 3, 0, 1); r.crd.position.y = 2.3 - sm(ck, 0, 1) * (2.3 - (POOL.y - 1.5)); r.cab.position.y = (5.9 + r.crd.position.y + 1.65) / 2; r.cab.scale.y = Math.max(.1, 5.9 - (r.crd.position.y + 1.65));
    r.guide.forEach((g, i) => { const on = mt > i * .25; g.material.emissiveIntensity = on ? 1.0 + Math.sin(t * 3 + i) * .25 : 0; g.material.color.setHex(on ? 0x00e5ff : 0x37474f); });
    const hk = sm(clamp((mt - 1) / 2, 0, 1), 0, 1); r.hatch.forEach((h, i) => h.position.x = PC.x + (i ? 1 : -1) * (1.5 + hk * 3.2)); r.poolL.intensity = hk * 6;
    r.bub.forEach((b, i) => { if (mt < 1 || a.flag('ride')) { b.material.opacity = 0; return; } b.position.y += dt * (.6 + (i % 4) * .2); if (b.position.y > POOL.y) b.position.y = POOL.y - 2.8; b.material.opacity = .5 * hk; });
    if (!a.flag('ride')) { if (mt >= 3) { r.sub.visible = true; const u = sm(clamp((mt - 3) / 6, 0, 1), 0, 1); r.sub.position.set(PC.x, -9 + u * (9 - .35) + (u >= 1 ? Math.sin(t * 1.2) * .04 : 0), PC.z); r.subGlow.forEach(g => g.material.opacity = .7); r.sub.userData.props.forEach(p => p.rotation.z += dt * 5 * (1 - u)); }
      if (mt >= 9 && !a.flag('subUp')) { a.setFlag('subUp'); if (live) a.toast('해콩호가 문풀 위로 “촤아—” 떠올랐어요! 해치가 열리고 한바다 선생님이 폴짝 뛰어나와요!', 3000); }
      if (a.flag('subUp')) { r.keeper.g.position.set(-2.2, 0, 2.9); r.keeper.g.rotation.y = yawTo((S.x ?? 0) + 2.2, (S.z ?? 0) - 2.9) + Math.PI; r.keeper.arms[1].rotation.z = 2.2 + Math.sin(t * 5) * .3; r.sub.userData.lid.position.set(0, 1.22, .7); r.sub.userData.lid.rotation.x = -1.3; } }
    if (live && a.flag('meta') && !r.metaToast) { r.metaToast = 1; a.toast('유도등 10개가 차례로 켜지고, 받침대가 물속으로 내려가요. 덮개가 열리자 문풀 아래에서 불빛이 다가와요!', 3200); }
    drawConsoleTick(r, a);
    if (a.flag('ride')) rideFrame(dt, a, r);
  },
};
function drawConsole(q, w, h, st) { q.fillStyle = '#0b1e2b'; q.fillRect(0, 0, w, h); TXT(q, '문풀 덮개 제어', w / 2, 34, 24, '#80deea'); if (st) { TXT(q, '덮개 열림 ✔', w / 2, 90, 28, '#69f0ae'); TXT(q, '3기압 · 1과 1/2 m · 유도등 10', w / 2, 140, 20, '#b2ebf2'); } else { TXT(q, '덮개 닫힘 (정전 안전 모드)', w / 2, 90, 20, '#ff8a80'); TXT(q, '① 압력  ② 받침대  ③ 유도등', w / 2, 140, 20, '#ffe082'); } }
function drawConsoleTick(r, a) { const st = a.flag('meta') ? 1 : 0; if (r.csSt === st) return; r.csSt = st; redraw(r.csT, (q, w, h) => drawConsole(q, w, h, st)); }
/* ---------- 해콩호 탈출: 문풀 → 바다 밑 → 큰 창 앞 → 등대 바위(방류) → 떠오르기 → 야광충 바다 위 부두 ---------- */
const _rv = { a: null, b: null, c: null, q: null };
const KV3 = { sub: false }; /* 해콩호가 떠오른 뒤에만 잠수정·선생님 버튼, 그 전엔 문풀 버튼 */
function angLerp(a0, a1, k) { let d = a1 - a0; d = Math.atan2(Math.sin(d), Math.cos(d)); return a0 + d * k; }
function rideFrame(dt0, a, r) { const { THREE } = a; const dt = Math.min(dt0, .1); if (!_rv.a) { _rv.a = new THREE.Vector3(); _rv.b = new THREE.Vector3(); _rv.c = new THREE.Vector3(); }
  const C = r.camR; if (!C) return; const sub = r.sub; const S = a.S || {};
  if (!r.rd) { r.rd = { t: 0, said: {} }; const V = (x, y, z) => new THREE.Vector3(x, y, z);
    r.rd.c1 = new THREE.CatmullRomCurve3([V(PC.x, -.35, PC.z), V(PC.x, -3.2, PC.z), V(-1, -5.2, -4), V(-6, -3.6, -12.5), V(-14, 2.2, -14.5), V(-26, 3.0, -14.6), V(-38, 2.8, -14.5), V(-47, .5, -19), V(-52, -.5, -23.2)], false, 'centripetal'); r.rd.c1.arcLengthDivisions = 600;
    r.rd.c2 = new THREE.CatmullRomCurve3([V(-52, -.5, -23.2), V(-55, 4, -27), V(-59, 10, -31), V(-61.5, 15.5, -35.5), V(-62, 19.0, -39.5), V(...RIDE.surf)], false, 'centripetal'); r.rd.c2.arcLengthDivisions = 400;
    r.rd.y0 = C.rotation.y; r.rd.p0 = C.rotation.x; r.rd.cp = C.position.clone(); r.rd.yS = Math.PI / 2; r.rd.pS = 0; r.rd.subYaw = Math.PI / 2;
    r.keeper.g.visible = false; r.pilot.g.visible = true; r.octR.visible = true; r.OUT.visible = true; r.sub.userData.dome.material.opacity = .04; r.sub.userData.rim.visible = false; r.spot.intensity = 0; r.sub.userData.lid.rotation.x = 0; r.sub.userData.lid.position.set(0, 1.22, .7); }
  const R = r.rd; R.t += dt; const t = R.t; heroesOf(r).forEach(h => h.visible = false);
  const say = (k, m, ms = 2800) => { if (R.said[k]) return; R.said[k] = 1; a.toast(m, ms); };
  /* 잠수정 위치 */
  let pos = _rv.a, tan = _rv.b; let surfaced = false;
  if (t < 3) { pos.set(PC.x, -.35 + Math.sin(t * 1.2) * .04, PC.z); tan.set(-1, 0, 0); }
  else if (t < 28) { const u = sm((t - 3) / 25, 0, 1); R.c1.getPointAt(u, pos); R.c1.getTangentAt(Math.min(.999, Math.max(.001, u)), tan); }
  else if (t < 34) { R.c1.getPointAt(1, pos); pos.y += Math.sin(t * 1.3) * .05; R.c1.getTangentAt(.999, tan); }
  else if (t < 47) { const u = sm((t - 34) / 13, 0, 1); R.c2.getPointAt(u, pos); R.c2.getTangentAt(Math.min(.999, Math.max(.001, u)), tan); }
  else { pos.set(...RIDE.surf); pos.y += Math.sin(t * 1.4) * .08; tan.set(0, 0, -1); surfaced = true; }
  const hz = Math.hypot(tan.x, tan.z); if (hz > .05 && t >= 3) R.subYaw = angLerp(R.subYaw, Math.atan2(-tan.x, -tan.z), Math.min(1, dt * 1.6)); const subPitch = t >= 3 && t < 47 ? clamp(Math.atan2(tan.y, Math.max(hz, .2)) * .6, -.3, .35) : 0;
  sub.position.copy(pos); sub.rotation.set(sub.rotation.x + (subPitch - sub.rotation.x) * Math.min(1, dt * 2), R.subYaw, Math.sin(t * .7) * .02);
  sub.userData.props.forEach(p => p.rotation.z += dt * (t > 3 && t < 47 ? 14 : 3)); r.subGlow.forEach(g => g.material.opacity = t > 2.5 ? .8 : .4);
  r.spot.intensity = t > 3 && pos.y < DEPTH - .5 ? 55 : 0;
  /* 팔봉이: 앞 바구니 → 등대 바위 */
  const bw = sub.userData.bask.getWorldPosition(_rv.c); const ok = r.octR, om = ok.userData.mat;
  if (t < 28.5) { ok.position.copy(bw); ok.position.y += .02; ok.rotation.y = R.subYaw; octoPose(ok, t, .9, .2, 1.8); }
  else { const u = sm(clamp((t - 28.5) / 3.2, 0, 1), 0, 1); const rf = RIDE.reef; ok.position.set(bw.x + (rf[0] - bw.x) * u, bw.y + (rf[1] - bw.y) * u + Math.sin(u * Math.PI) * .6, bw.z + (rf[2] + .3 - bw.z) * u); octoPose(ok, t, .2 + u * .5, .4, 3); const cu = sm(clamp((t - 31) / 1.6, 0, 1), 0, 1); om.color.setRGB(.85 + (.42 - .85) * cu, .34 + (.38 - .34) * cu, .16 + (.34 - .16) * cu);
    if (t > 32.6) { const v = sm(clamp((t - 32.6) / 1.4, 0, 1), 0, 1); ok.userData.arms[0][0].rotation.z = .9 + Math.sin(t * 7) * .5; ok.position.z -= v * .5; ok.scale.setScalar(Math.max(.01, 1 - v * .9)); } if (t > 34.2) ok.visible = false; }
  /* 카메라: 내 자리(오른쪽) */
  const seat = _rv.c.set(-.3, .2, -.62); sub.updateMatrixWorld(true); seat.applyMatrix4(sub.matrixWorld);
  let yawT = R.subYaw, pitT = sub.rotation.x * .8;
  if (t > 14 && t < 25) { const w = sm(t, 14, 16.5) * (1 - sm(t, 22.5, 25)); yawT += 1.05 * w; pitT += .1 * w; }
  if (t > 26 && t < 35) { const w = sm(t, 26, 28) * (1 - sm(t, 33.5, 35)); const dx = RIDE.reef[0] - seat.x, dy = RIDE.reef[1] - seat.y, dz = RIDE.reef[2] - seat.z; const yR = Math.atan2(-dx, -dz), pR = Math.atan2(dy, Math.hypot(dx, dz)); yawT = angLerp(yawT, yR, w); pitT = pitT + (pR - pitT) * w; }
  if (t > 35 && t < 47) pitT += .3 * sm(t, 35, 38) * (1 - sm(t, 44, 47));
  if (t >= 45) { const w = sm(t, 45, 48); const dx = RIDE.pier[0] - seat.x, dz = RIDE.pier[2] + 4.5 - seat.z; yawT = angLerp(yawT, Math.atan2(-dx, -dz), w); pitT = pitT * (1 - w) + .12 * w; }
  if (t < 3) { const u = sm(t / 2.6, 0, 1); C.position.lerpVectors(R.cp, seat, u); R.yS = angLerp(R.y0, yawT, u); R.pS = R.p0 + (pitT - R.p0) * u; }
  else { C.position.copy(seat); R.yS = angLerp(R.yS, yawT, Math.min(1, dt * 2.2)); R.pS += (pitT - R.pS) * Math.min(1, dt * 2.2); }
  if (surfaced || t > 46.3) C.position.y = Math.max(C.position.y, DEPTH + .55);
  C.rotation.order = 'YXZ'; C.rotation.set(R.pS, R.yS, 0); r.cam = { x: C.position.x, z: C.position.z, y: C.position.y, yaw: R.yS, pitch: R.pS }; if (a.S) { a.S.x = clamp(C.position.x, -7, 7); a.S.z = clamp(C.position.z, -5, 5); }
  /* 물속/물 위 바꾸기 */
  const cy = C.position.y; const under = cy < POOL.y - .05 && cy < DEPTH; const above = cy >= DEPTH;
  if (above) { roomView(r, a, 0x0a1430, 40, 170, 190); r.UP.visible = true; r.sky.position.copy(C.position); r.moon.position.set(C.position.x - 14, C.position.y + 22, C.position.z - 50); r.moonC.position.copy(r.moon.position); r.moonL.intensity = .9; r.pierL.intensity = 9; r.surfB.visible = false; }
  else if (under) { const k = clamp((cy - 4) / 14, 0, 1); const col = new THREE.Color(0x031c2c).lerp(new THREE.Color(0x0a3f5c), k); roomView(r, a, col.getHex(), .5, 22 + k * 8, 80); r.UP.visible = false; r.surfB.visible = true; r.surfB.material.opacity = .5 * clamp((cy - 8) / 10, 0, 1); r.moonL.intensity = 0; r.pierL.intensity = 0; }
  else { roomView(r, a, 0x1b2430, 18, 60, 80); }
  r.hemi.intensity = under ? .42 : above ? .35 : .95; r.hemi.color.setHex(under ? 0x4fa8d8 : above ? 0x8fa6d8 : 0xe3ecf5); r.amb.intensity = under ? .25 : above ? .2 : .4; r.ceil.forEach(l => l.intensity = under || above ? 0 : 7);
  /* 바닷속 움직임 */
  if (r.OUT.visible) { r.schO.forEach(s => schoolStep(a, s, t + 40)); kelpStep(r.kelpO, t); snowStep(r.snow, dt, C.position); r.snow.visible = under; const an = t * .1; r.mantaO.position.set(-34 + Math.cos(an) * 9, 5 + Math.sin(t * .3), -24 + Math.sin(an) * 5); r.mantaO.rotation.y = yawX(-Math.sin(an) * 9, Math.cos(an) * 5); r.mantaO.userData.wings.forEach((w, i) => w.rotation.x = (i ? -1 : 1) * Math.sin(t * 1.2) * .4); r.surfB.material.map.offset.set(t * .02, t * .015); }
  const gk = above ? 1 : clamp((cy - 9) / 9, 0, 1); r.glowP.material.opacity = gk * (.55 + Math.sin(t * 9) * .2); r.glowP.material.size = above ? .4 : .28;
  if (above) { r.seaTop.material.map.offset.set(t * .01, -t * .006); r.seaTop.material.color.setScalar(.75 + Math.sin(t * 2.3) * .25); r.wavers.forEach((q, i) => { q.arms[1].rotation.z = 2.3 + Math.sin(t * 7 + i) * .45; q.arms[0].rotation.z = i === 2 ? 0 : -2.3 - Math.sin(t * 7 + i + 1) * .45; }); }
  /* 말풍선 */
  if (t > .3) say('b', '한바다 선생님 옆자리에 쏙! 팔봉이는 앞 바구니에. 해치가 “철컥” 닫혀요.', 2600);
  if (t > 3.5) say('d', '“해콩호, 잠수!” 보글보글— 문풀 물속으로 가라앉아요.', 2600);
  if (t > 8.5) say('o', '덮개 아래로 빠져나오자 진짜 바다! 불빛 속에서 물고기 떼가 반짝여요.', 2800);
  if (t > 15.5) say('w', '왼쪽을 봐요! 아까 내가 있던 대형 수조관의 큰 창이 환하게 빛나요.', 2800);
  if (t > 22) say('m', '“수족관 밖에서 보니 신기하지? 이제 등대 바위로!”', 2400);
  if (t > 28.6) say('r1', '등대 바위 도착. 바구니 문이 열리자 팔봉이가 스르륵 바위로 미끄러져 가요.', 3000);
  if (t > 31.3) say('r2', '바위에 닿자 팔봉이 몸 색이 바위처럼 얼룩덜룩하게 변해요. 보호색!', 2800);
  if (t > 33) say('r3', '팔 하나를 흔들고 바위 굴 속으로 쏙. 잘 가, 팔봉이! 🐙👋', 2600);
  if (t > 36) say('u', '“이제 올라가자!” 수심 계기판 숫자가 줄어들어요. 20 m… 15 m… 10 m…', 2800);
  if (t > 41) say('g', '바다 위가 가까워지자 물속이 파랗게 반짝반짝! 해콩호가 지나가는 자리마다 야광충이 빛나요.', 3200);
  if (t > 47.4) say('s', '촤아— 물 위로! 파도마다 파란 빛이 일렁이는 밤바다, 둥근 달, 그리고 부두의 친구들!', 3200);
  if (t > 51) say('f', '“와아아! 쟤다! 잠수정 타고 왔어!” 손전등이 마구 흔들리고, 선생님이 두 팔을 번쩍 들어요.', 3200);
  /* 끝 */
  if (t > 55) { r.fade.material.color.setHex(0x000000); fadeTo(r, clamp((t - 55) / 1.6, 0, 1)); } else { const fl = clamp(1 - Math.abs(t - 46.3) / .45, 0, 1); r.fade.material.color.setHex(0xbfefff); fadeTo(r, fl * .85); }
  if (t > 57 && !R.won) { R.won = 1; a.win(); }
}
/* ===================== 내보내기 ===================== */
export default {
  id: 'g5-aquarium-3d', title: '바다별 수족관과 여덟 팔 그림자', emoji: '🐙', subtitle: '5학년 · 수학 · 과학', grade: 5, homeUrl: '../../',
  theme: { gold: '#84ffff', night: '#05182a', panel: 'rgba(8,30,52,.94)', box1: '#26c6da', box2: '#1565c0', line: 'rgba(132,255,255,.4)' },
  story: '<p>8월 14일 밤, 우리 5학년은 <b>바다별 수족관</b>에서 하룻밤을 자는 바다 과학 캠프를 왔어요. 바다별 수족관은 <b>바닷속 20 m</b> 바닥에 지은 해저 수족관! 머리 위로 고래상어가 지나가는 <b>바닷속 터널</b>에 침낭을 폈어요.</p><p>밤 11시 40분, 나는 화장실에 갔어요. 그사이 바다 위 부두에 <b>야광충</b>이 가득 피었다는 소식에 선생님과 친구들은 엘리베이터를 타고 올라갔대요.</p><p>11시 47분, <b>“팟!”</b> 불이 꺼졌어요. 방송이 울려요. <b>“누수 감지 — 수밀문 잠금. 엘리베이터 정지.”</b> 물이 샌다고?! 그때 머리 위 유리 밖으로 커다란 <b>여덟 팔 그림자</b>가 “끼익… 끼익…” 지나가요.</p><p>친구 수첩에 적힌 <b>바다별 수족관 괴담</b>이 떠올라요. 사라지는 게, 여덟 팔 그림자, 깊은 바다의 유령 불빛, 혼자 꺼지는 전등… 바다 위로 올라가 친구들을 만날 수 있을까요?</p>',
  winText: '<p>부두에 올라서자 친구들이 와르르 달려와 안아 줬어요. 선생님이 말씀하셨어요. “인형을 너로 알았지 뭐니! 그런데 잠수정을 타고 오다니!”</p><p>누수 경보의 정체는 탈출한 대왕문어 <b>팔봉이</b>가 남긴 물 자국, 여덟 팔 그림자도 팔봉이, 정전은 팔봉이가 조명에 쏜 물, 사라지던 꽃게도 팔봉이의 밤 산책! 깊은 바다의 유령 불빛은 밖에 갇혔던 <b>한바다 선생님의 해콩호</b>였어요.</p><p>팔봉이는 하루 먼저 고향 <b>등대 바위</b>로 돌아갔어요. 발밑에서는 파도가 부서질 때마다 야광충이 파랗게 반짝였어요. ✨🐙</p>',
  titles: ['🐙 꼬마 아쿠아리스트', '🌊 문풀 개방 대장', '✨ 야광충 바다 탐험가', '🔦 괴담 해결사'],
  items: {
    uv: { n: '자외선 손전등', e: '🔦', d: '보라색 빛을 비추면 형광 물질이 반짝여요. 숨은 글씨 찾기에 딱!' },
    jar: { n: '채집 병', e: '🫙', d: '뚜껑을 돌려 여는 투명한 플라스틱 병.' },
    keys: { n: '열쇠 꾸러미', e: '🔑', d: '꼬리표: ‘배전반 · 먹이 창고’.' },
    tongs: { n: '먹이 집게', e: '🥢', d: '팔 길이만 한 집게. 수조 깊은 곳까지 닿아요.' },
    shrimp: { n: '냉동 새우', e: '🦐', d: '팔봉이 간식 칸에서 꺼낸 새우 한 봉지.' },
    toyJar: { n: '문어 놀이 병', e: '🐙', d: '새우를 넣고 뚜껑을 닫은 병. 팔봉이가 제일 좋아하는 놀이!' },
    card: { n: '출입 카드', e: '🪪', d: '“바다별 수족관 · 한바다” 직원 출입 카드.' },
  },
  combos: [['jar', 'shrimp', 'toyJar', '채집 병에 새우를 넣고 뚜껑을 꼭 닫았어요! 문어 놀이 병 완성 🐙']],
  rooms: [room1, room2, room3],
};
