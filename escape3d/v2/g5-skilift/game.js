/* 5학년 「하늘봉 리프트와 눈털보 발자국」 — 방 3개 (스키 하우스 대여실 → 베이스 광장 허브 ↔ 리프트 운전실, 대여실·운전실은 광장과 자유롭게 오가기 → 리프트를 타고 해맞이 전망대로 탈출)
   1월 1일 새벽, 5학년 겨울 스키 캠프. 6시 50분 ‘새해 해맞이 특별 운행’ 첫 리프트로 친구들과 선생님이 1~26번 의자를 타고 정상 해맞이 전망대로 출발.
   나는 부츠가 안 맞아 대여실에 남았다가 늦음(선생님: “털보 할아버지께 말해 뒀으니 다음 의자로 올라와!”). 직원 뒷문이 바람에 쾅 닫혀 저절로 잠김.
   6시 55분 리프트가 멈춤. 창밖 눈밭에 커다란 둥근 발자국, 운전실 창에 하얀 털북숭이 괴물, 산 위에서 “우우우—” 소리. 전설: 눈 오는 새벽이면 설인 ‘눈털보’가 리프트를 멈춘대.
   스키 하우스 대여실(22×12 m, 높이 4.6 m 통나무 산장, 북쪽 통유리 너머 광장·리프트·슬로프):
     폴 꽂이(pick: 키 145 cm × 0.7 = 101.5 → 가장 가까운 100 cm) → 폴 / 겨울 과학 놀이터 ‘열 탐정’(match: 벽난로 대류·숟가락 전도·두 겹 유리 단열) → 자석
     폴 + 자석 = 자석 낚싯대 / 유리문 비밀번호(number: 부츠 상자 전개도에서 ★·●·▲과 마주 보는 면 4·1·7 → 417)
     노선도(리프트 길이 1,800 m) · 해맞이 포스터(해돋이 7:38, 3분 전 도착) · 1984년 ‘눈털보’ 신문 · 대여 카드 · 직원 쪽지
   베이스 광장(바깥 41×27 m 허브, 새벽 눈, 리프트 아래 정거장·슬로프·꼭대기 전망대 불빛, 구조대 오두막, 운전실, 정설차, 눈사람, 눈썰매장):
     설피 발자국(오두막 → 타는 곳 → 슬로프 위) · 보통 신발 자국(운전실 → 오두막) · 오두막 설피 걸이 한 켤레 빔
     구조대 오두막(order: 가능성 불가능 → 아닐 것 같다 → 반반 → 일 것 같다 → 확실) → 솜사탕의 공·구조 일지
     타는 곳 앞 배수 격자 + 자석 낚싯대 → 운전실 열쇠 / 어린이 탑승 안내판(주황 덮개 4번째마다, 노란 안전바 6번째마다)
   리프트 운전실(6.4×5.2 m 유리 부스, 서·북·동 창 너머 리프트):
     반전 ② 괴물 = 구조견 사모예드 솜사탕(문이 쾅 닫혀 갇힘) → 공을 주면 탑승 기록부에서 비켜 줌
     무전기: 반전 ① 발자국 = 설피 신은 운전원 털보 할아버지, 7번 기둥 위 / 반전 ③ 7번 기둥 풍속계에 상고대가 얼어 ‘측정 불가’ 안전 정지 / 반전 ④ “우우우” = 의자 위 친구들 노래
     털옷·1984년 사진: 그때의 ‘눈털보’ = 젊은 털보 할아버지와 첫 구조견
     운전대(dial 메타): ① 평균 풍속 8(7·9·6·8·10, 얼어서 --- 빼기) ② 속력 3.0 m/초(1,800 m ÷ 600초, 7:25 → 7:35) ③ 어린이 탑승 의자 36(4와 6의 공배수, 1~26번 다음)
   탈출: 리프트 다시 운행 → 개찰구 안전 약속(quiz) → 솜사탕과 36번 의자 → 기둥 1~7, 7번 기둥의 털보 할아버지 → 눈이 그치고 하늘이 밝아짐 → 꼭대기 해맞이 전망대 → 새해 첫 해 */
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
/* ===================== A33 공통: 새벽 하늘·설산·리프트·광장 ===================== */
const JUA = 'font-family="Jua, sans-serif"';
const D2R = Math.PI / 180;
/* 방 2(베이스 광장) 좌표가 세계 좌표. 북쪽(−z)이 하늘봉 슬로프, 해는 동쪽(+x)에서 떠요 */
const LX = 6;                               // 리프트 가운데 x
const LW = 2.4;                             // 바퀴 반지름(올라가는 줄 x = LX − LW, 내려오는 줄 x = LX + LW)
const L0 = { y: 3.3, z: -9.6 };             // 아래 바퀴(광장)
const L1 = { y: 100.2, z: -199.6 };         // 꼭대기 바퀴(해맞이 전망대)
const CH_N = 60;                             // 의자 수
const HOUSE = { x: -3, z: 21 };              // 스키 하우스(방 1) 가운데 — 방 1 좌표 + HOUSE = 세계 좌표
const BOOTH = { x: 15, y: .6, z: -9.5 };     // 리프트 운전실(방 3) 바닥 가운데
const HUT = { x: -15, z: -3 };               // 구조대 오두막
const RAMP = { x: LX - LW, z: -8.2 };        // 타는 곳
const SUNRISE = [Math.cos(8 * D2R), 0, -Math.sin(8 * D2R)];   // 해 뜨는 쪽(동쪽에서 조금 북쪽)
const slopeY = (x, z) => { let k = (z < -13 ? Math.min(-13 - z, 191) * .42 : 0) + (z < -165 ? Math.min(-165 - z, 39) * .5 : 0); if (z < -206) k -= (-206 - z) * .7; const dx = Math.abs(x - LX);
  const wS = z > -13 ? .15 : z > -165 ? Math.min(1, (-13 - z) / 20 + .15) : Math.max(0, 1 - (-165 - z) / 15); let side = Math.max(0, dx - 22) * .35 * wS; if (z < -172) side -= Math.max(0, dx - 14) * .45 * Math.min(1, (-172 - z) / 12);
  return Math.min(k + side, 200) + (z < -13 ? .6 * Math.sin(x * .13) * Math.cos(z * .07) : 0); };
/* ---------- 하늘(새벽) ---------- */
function dawnSkyTex(c) { return c.ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); [[0, '#060b26'], [.22, '#101a48'], [.38, '#26346e'], [.46, '#4a4f88'], [.5, '#8a7aa0'], [.52, '#4a5280'], [.7, '#363e66'], [1, '#262c4a']].forEach(([s, col]) => gr.addColorStop(s, col)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  /* 동쪽(u = .5) 새벽빛 */ for (const ox of [0]) { const rg = g.createRadialGradient(w * .5 + ox, h * .5, 0, w * .5 + ox, h * .5, w * .3); rg.addColorStop(0, 'rgba(255,196,130,.95)'); rg.addColorStop(.25, 'rgba(255,150,120,.55)'); rg.addColorStop(.6, 'rgba(170,110,160,.22)'); rg.addColorStop(1, 'rgba(120,90,160,0)'); g.fillStyle = rg; g.fillRect(0, h * .2, w, h * .32); }
  SEED = 3301; for (let i = 0; i < 260; i++) { const x = rr() * w, y = rr() * h * .42; const fade = 1 - Math.min(1, Math.abs(x - w * .5) < w * .18 ? (1 - Math.abs(x - w * .5) / (w * .18)) : 0); g.fillStyle = `rgba(255,255,255,${(.25 + rr() * .65) * fade * (1 - y / (h * .5))})`; g.fillRect(x, y, 1.6, 1.6); }
  for (let i = 0; i < 14; i++) { const y = h * (.3 + rr() * .17), x = rr() * w, L = 50 + rr() * 160, ry = 2 + rr() * 4; const near = 1 - Math.min(1, Math.abs(x - w * .5) / (w * .35)); for (const ox of [-w, 0, w]) { g.fillStyle = `rgba(${200 + near * 55 | 0},${120 + near * 60 | 0},${150 - near * 30 | 0},${.12 + near * .35})`; g.beginPath(); g.ellipse(x + ox, y, L, ry, 0, 0, 7); g.fill(); } } }); }
/* 먼 산줄기 고리(카메라를 따라가요): 캔버스 실루엣 + 알파 */
function ridgeTex(c, seed, cols, hMin, hMax, lights) { return c.ctex(2048, 256, (g, w, h) => { g.clearRect(0, 0, w, h); SEED = seed; const pts = []; let y = h * (1 - (hMin + hMax) / 2); for (let x = 0; x <= w; x += 16) { y += (rr() - .5) * 26; y = Math.max(h * (1 - hMax), Math.min(h * (1 - hMin), y)); pts.push([x, y]); } pts[pts.length - 1][1] = pts[0][1];
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, cols[0]); gr.addColorStop(1, cols[1]); g.fillStyle = gr; g.beginPath(); g.moveTo(0, h); pts.forEach(([x, yy]) => g.lineTo(x, yy)); g.lineTo(w, h); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(235,240,255,.35)'; g.lineWidth = 3; g.beginPath(); pts.forEach(([x, yy], i) => i ? g.lineTo(x, yy + 2) : g.moveTo(x, yy + 2)); g.stroke();
  if (lights) for (let i = 0; i < 90; i++) { const x = rr() * w; const k = Math.floor(x / 16); const yy = pts[Math.min(k, pts.length - 1)][1]; g.fillStyle = `rgba(255,${200 + rr() * 40 | 0},140,${.5 + rr() * .5})`; g.fillRect(x, yy + 10 + rr() * (h - yy - 14), 2, 2); } }); }
function ridgeRing(c, r, hgt, y0, tex, op = 1) { const { THREE } = c; tex.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, hgt, 64, 1, true), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.BackSide, depthWrite: false, fog: false, opacity: op })); m.position.y = y0 + hgt / 2; m.renderOrder = -1; return m; }
function skyGroup(c) { const { THREE } = c; const g = new THREE.Group(); const sky = skySphere(c, dawnSkyTex(c), 62); g.add(sky); g.userData.sky = sky;
  const r1 = ridgeRing(c, 58, 22, -9, ridgeTex(c, 3311, ['#3d4a7c', '#1b2242'], .25, .7, false)); g.add(r1); const r2 = ridgeRing(c, 54, 16, -9, ridgeTex(c, 3313, ['#56689a', '#202a4c'], .15, .55, true)); g.add(r2);
  const sun = new THREE.Group(); g.add(sun); g.userData.sun = sun; const p = new THREE.Vector3(...SUNRISE).multiplyScalar(60);
  const halo = sprite(c, glowTex(c, '255,170,110'), 40, .5); halo.position.copy(p); sun.add(halo); const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: c.ctex(128, 128, (q) => { const rg = q.createRadialGradient(64, 64, 0, 64, 64, 64); rg.addColorStop(0, '#fffbe8'); rg.addColorStop(.45, '#ffe08a'); rg.addColorStop(.62, 'rgba(255,170,80,.9)'); rg.addColorStop(1, 'rgba(255,140,70,0)'); q.fillStyle = rg; q.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false, fog: false })); core.scale.set(7, 7, 1); core.position.copy(p); sun.add(core); sun.userData.core = core; sun.userData.halo = halo;
  sun.children.forEach(s => { s.material.fog = false; s.renderOrder = -1; }); g.userData.rings = [r1, r2]; return g; }
/* 높이 올라가면 먼 산줄기를 조금 내려요 */
function skyAlt(sg, y) { sg.userData.rings.forEach((r, i) => { if (r.userData.y0 === undefined) r.userData.y0 = r.position.y; r.position.y = r.userData.y0 - Math.max(0, y) * (.075 + i * .01); }); }
/* 하늘 밝기 k(0 어둑 → 1 해돋이), 해 높이(도) */
function skyDawn(sg, k, sunEl) { const s = sg.userData.sky; s.material.color.setRGB(.55 + .45 * k, .55 + .45 * k, .62 + .38 * k); sg.userData.rings.forEach(r => r.material.color.setRGB(.6 + .4 * k, .6 + .4 * k, .65 + .35 * k)); const sun = sg.userData.sun; const el = (sunEl ?? -6) * D2R; sun.rotation.set(0, 0, 0); sun.children.forEach(o => { o.position.set(SUNRISE[0] * 60 * Math.cos(el), 60 * Math.sin(el), SUNRISE[2] * 60 * Math.cos(el)); }); sun.userData.core.visible = sunEl > -3.5; sun.userData.halo.material.opacity = .15 + .5 * k; }
/* ---------- 눈밭·눈 ---------- */
function snowTex(c, rep, groom) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#eef3fb'; g.fillRect(0, 0, w, h); SEED = 3321; for (let i = 0; i < 1800; i++) { const v = rr(); g.fillStyle = v < .5 ? 'rgba(170,190,225,.18)' : 'rgba(255,255,255,.6)'; g.fillRect(rr() * w, rr() * h, 2, 2); } if (groom) { g.strokeStyle = 'rgba(160,180,215,.16)'; g.lineWidth = 2; for (let x = 0; x < w; x += 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } } }, rep); }
function snowFall(c, n = 700, R = 14, H = 12) { const { THREE } = c; const geo = new THREE.BufferGeometry(); const p = new Float32Array(n * 3); SEED = 3331; for (let i = 0; i < n; i++) { p[i * 3] = (rr() - .5) * 2 * R; p[i * 3 + 1] = rr() * H; p[i * 3 + 2] = (rr() - .5) * 2 * R; } geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const tex = c.ctex(32, 32, (g) => { const rg = g.createRadialGradient(16, 16, 0, 16, 16, 16); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.5, 'rgba(255,255,255,.6)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, 32, 32); });
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: .09, map: tex, transparent: true, depthWrite: false, opacity: .9, fog: false })); pts.userData = { R, H, n }; pts.frustumCulled = false; return pts; }
function snowStep(pts, dt, cam, amount = 1, skip) { if (!pts) return; const { R, H, n } = pts.userData; const a = pts.geometry.attributes.position; const arr = a.array; if (!pts.userData.L) pts.userData.L = Float32Array.from(arr); const Lp = pts.userData.L; pts.material.opacity = .9 * amount; pts.visible = amount > .02; if (!pts.visible) return; const cx = cam.x, cy = cam.y, cz = cam.z;
  for (let i = 0; i < n; i++) { let x = Lp[i * 3], y = Lp[i * 3 + 1], z = Lp[i * 3 + 2]; y -= dt * (.9 + (i % 7) * .08); x += Math.sin(y * 1.3 + i) * dt * .25; if (y < cy - 3) y += H; if (y > cy - 3 + H) y -= H; if (x < cx - R) x += 2 * R; if (x > cx + R) x -= 2 * R; if (z < cz - R) z += 2 * R; if (z > cz + R) z -= 2 * R; Lp[i * 3] = x; Lp[i * 3 + 1] = y; Lp[i * 3 + 2] = z;
    const hide = skip && x > skip[0] && x < skip[1] && z > skip[2] && z < skip[3]; arr[i * 3] = x; arr[i * 3 + 1] = hide ? -999 : y; arr[i * 3 + 2] = z; } a.needsUpdate = true; }
/* ---------- 나무·가로등·사람 ---------- */
function pine(c, h = 6, snow = true) { const { THREE, M, cyl, at } = c; if (c.nat) return c.nat.pine(h, M(0x1f4a3a, { r: .9 }), snow ? M(0xf2f6fb, { r: .8 }) : null, M(0x4e342e, { r: .9 })); const g = new THREE.Group(); g.add(at(cyl(.12, .18, h * .25, M(0x4e342e, { r: .9 }), 6), 0, h * .12, 0)); const gm = M(0x1f4a3a, { r: .9 }), sw = M(0xf2f6fb, { r: .8 });
  for (let i = 0; i < 4; i++) { const r = h * (.34 - i * .065), y = h * (.28 + i * .17); const cn = new THREE.Mesh(new THREE.ConeGeometry(r, h * .3, 8), gm); cn.position.y = y; g.add(cn); if (snow) { const sc = new THREE.Mesh(new THREE.ConeGeometry(r * .78, h * .12, 8), sw); sc.position.y = y + h * .1; g.add(sc); } } return g; }
function lampPost(c, h = 5.5) { const { THREE, M, cyl, box, at } = c; const g = new THREE.Group(); g.add(at(cyl(.07, .1, h, M(0x37474f, { m: .5, r: .5 }), 8), 0, h / 2, 0)); g.add(at(box(.5, .16, .3, M(0x263238)), .2, h, 0)); const bulb = at(box(.36, .04, .2, M(0xfff1c4, { e: 0xffcc80, ei: 2.2 })), .2, h - .1, 0); g.add(bulb); const gl = sprite(c, glowTex(c, '255,205,140'), 3.2, .6); gl.position.set(.2, h - .2, 0); g.add(gl); g.userData.glow = gl; return g; }
/* ---------- 리프트: 줄·의자·기둥 ---------- */
const LINE_LEN = Math.hypot(L1.z - L0.z, L1.y - L0.y);
const LOOP_LEN = 2 * LINE_LEN + 2 * Math.PI * LW;
const CH_SP = LOOP_LEN / CH_N;
/* 고리 위 s(0 = 타는 곳 바로 뒤, 바퀴를 막 돈 곳)에서의 줄 위치·방향. 올라가는 줄 → 꼭대기 바퀴 → 내려오는 줄 → 아래 바퀴 */
function loopAt(s, out) { s = ((s % LOOP_LEN) + LOOP_LEN) % LOOP_LEN; const ux = 0, uy = (L1.y - L0.y) / LINE_LEN, uz = (L1.z - L0.z) / LINE_LEN; let x, y, z, dir;
  if (s < LINE_LEN) { x = LX - LW; y = L0.y + uy * s; z = L0.z + uz * s; dir = 0; }
  else if (s < LINE_LEN + Math.PI * LW) { const a = (s - LINE_LEN) / LW; x = LX - LW * Math.cos(a); y = L1.y; z = L1.z - LW * Math.sin(a); dir = 1; }
  else if (s < 2 * LINE_LEN + Math.PI * LW) { const k = s - LINE_LEN - Math.PI * LW; x = LX + LW; y = L1.y - uy * k; z = L1.z - uz * k; dir = 2; }
  else { const a = (s - 2 * LINE_LEN - Math.PI * LW) / LW; x = LX + LW * Math.cos(a); y = L0.y; z = L0.z + LW * Math.sin(a); dir = 3; }
  out.set(x, y, z); return dir; }
/* 의자 번호 k(1~60)의 고리 위치: 26번이 타는 곳에서 12 m 올라간 곳(멈춘 때), off = 운행으로 나아간 거리 */
const chairS = (k, off) => 12 + (26 - k) * CH_SP + off;
/* 의자 60개(인스턴스로 한 번에 그려요): 고리 위치는 chairS·loopAt. 의자 원점 = 줄 잡는 곳, 앉는 자리는 y −2.3, 앞(가는 쪽) = +z */
const SEAT_Y = -2.3, BAR_UP = -1.25, BAR_DOWN = .885;
function chairFleet(c, parent) { const { THREE, M, box, cyl, at } = c; const steel = M(0x90a4ae, { m: .6, r: .4 }), dark = M(0x37474f, { m: .4, r: .5 }), blue = M(0x1565c0, { r: .6 });
  const T = new THREE.Group(); T.add(at(box(.3, .18, .26, dark), 0, .02, 0)); T.add(at(cyl(.045, .045, .9, steel, 6), 0, -.45, -.02)); T.add(rod(c, [0, -.9, -.02], [0, SEAT_Y + 1.25, -.34], .045, steel, 6));
  const sy = SEAT_Y; T.add(at(box(2.05, .06, .06, steel), 0, sy + 1.25, -.34)); for (const sx of [-1, 1]) { T.add(rod(c, [sx * 1.0, sy + 1.25, -.34], [sx * 1.0, sy + .02, -.3], .03, steel, 5)); T.add(rod(c, [sx * 1.0, sy + .02, -.3], [sx * 1.0, sy - .02, .33], .03, steel, 5)); T.add(at(box(.05, .05, .6, steel), sx * .99, sy + .5, .0)); }
  T.add(at(box(1.9, .09, .58, blue), 0, sy + .04, .05)); T.add(at(box(1.9, .62, .08, blue), 0, sy + .38, -.26)); T.add(at(box(2.0, .05, .64, steel), 0, sy - .03, .04));
  const F = flatten(c, T); const ims = F.children.map(m => { const im = new THREE.InstancedMesh(m.geometry, m.material, CH_N); im.frustumCulled = false; parent.add(im); return im; });
  const barG = kid => { const B = new THREE.Group(); const m = kid ? M(0xffd600, { r: .4, e: 0x7a6400, ei: .25 }) : steel; for (const sx of [-1, 1]) { B.add(at(box(.05, .05, 1.1, m), sx * .97, 0, .55)); const p = at(box(.04, .7, .04, m), sx * .5, -.22, 1.37); p.rotation.x = -BAR_DOWN; B.add(p); } B.add(at(box(1.98, .05, .05, m), 0, 0, 1.1)); if (kid) { const p = at(box(.06, .7, .06, m), 0, -.22, 1.37); p.rotation.x = -BAR_DOWN; B.add(p); } const fr = at(box(1.4, .05, .26, m), 0, -.443, 1.641); fr.rotation.x = -BAR_DOWN; B.add(fr); return flatten(c, B).children[0]; };
  const kidN = Math.floor(CH_N / 6), bubN = Math.floor(CH_N / 4);
  const barA = barG(false), barK = barG(true); const imA = new THREE.InstancedMesh(barA.geometry, barA.material, CH_N - kidN), imK = new THREE.InstancedMesh(barK.geometry, barK.material, kidN); [imA, imK].forEach(m => { m.frustumCulled = false; parent.add(m); });
  const bubGeo = new THREE.SphereGeometry(1.1, 18, 8, 0, Math.PI, 0, Math.PI / 2); bubGeo.scale(1, .8, .75); const imB = new THREE.InstancedMesh(bubGeo, M(0xff7043, { t: true, op: .45, r: .2, side: THREE.DoubleSide }), bubN); imB.frustumCulled = false; parent.add(imB);
  /* 번호판: 한 장의 그림(8×8칸)에서 잘라 쓰는 사각형 120장, 매 프레임 꼭짓점 계산 */
  const atlas = c.ctex(512, 512, (q) => { q.fillStyle = '#0d47a1'; q.fillRect(0, 0, 512, 512); for (let k = 1; k <= CH_N; k++) { const i = k - 1, x = (i % 8) * 64, y = Math.floor(i / 8) * 64; q.fillStyle = '#ffffff'; q.fillRect(x + 3, y + 3, 58, 58); q.fillStyle = '#0d47a1'; q.font = 'bold 40px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(String(k), x + 32, y + 34); } });
  const nq = CH_N * 2, lp = new Float32Array(nq * 12), luv = new Float32Array(nq * 8), lidx = []; for (let k = 1; k <= CH_N; k++) for (let f = 0; f < 2; f++) { const q2 = (k - 1) * 2 + f, i = k - 1, u0 = (i % 8) / 8, v0 = 1 - (Math.floor(i / 8) + 1) / 8, u1 = u0 + 1 / 8, v1 = v0 + 1 / 8; const uv = [u0, v0, u1, v0, u1, v1, u0, v1]; luv.set(uv, q2 * 8); const b = q2 * 4; lidx.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  const lgeo = new THREE.BufferGeometry(); lgeo.setAttribute('position', new THREE.BufferAttribute(lp, 3)); lgeo.setAttribute('uv', new THREE.BufferAttribute(luv, 2)); lgeo.setIndex(lidx); const lab = new THREE.Mesh(lgeo, new THREE.MeshBasicMaterial({ map: atlas, side: THREE.DoubleSide })); lab.frustumCulled = false; parent.add(lab);
  const LQ = [[[.2, -.64, -.07], [-.2, -.64, -.07], [-.2, -.36, -.07], [.2, -.36, -.07]], [[-.2, -.64, .03], [.2, -.64, .03], [.2, -.36, .03], [-.2, -.36, .03]]];
  return { ims, imA, imK, imB, lab, lp, LQ, kidN, bubN }; }
/* 의자에 앉은 친구들(인스턴스): 몸·머리·모자·팔·다리 */
function friendFleet(c, parent, list) { const { THREE } = c; const n = list.length; const mk = (geo, col) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: col, roughness: .8 }), n * (geo.userData.per || 1)); m.frustumCulled = false; parent.add(m); return m; };
  const bodyG = new THREE.SphereGeometry(.2, 10, 8); bodyG.scale(1, 1.25, .85); const headG = new THREE.SphereGeometry(.12, 10, 8); const hatG = new THREE.SphereGeometry(.13, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2); const armG = new THREE.BoxGeometry(.075, .34, .075); armG.translate(0, -.15, 0); armG.userData.per = 2; const legG = new THREE.BoxGeometry(.3, .11, .42); legG.translate(0, 0, .2); 
  const F = { body: mk(bodyG, 0xffffff), head: mk(headG, 0xf2c9a0), hat: mk(hatG, 0xffffff), arm: mk(armG, 0xffffff), leg: mk(legG, 0x263238), list, n };
  const col = new THREE.Color(); list.forEach((f, i) => { col.setHex(f.top); F.body.setColorAt(i, col); F.arm.setColorAt(i * 2, col); F.arm.setColorAt(i * 2 + 1, col); col.setHex(f.hat); F.hat.setColorAt(i, col); }); return F; }
const _m4 = { }; 
function liftTower(c, n, h) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const steel = M(0x78909c, { m: .5, r: .45 }); g.add(at(cyl(.32, .42, h, steel, 10), 0, h / 2, 0)); g.add(at(box(LW * 2 + 1.2, .35, .5, steel), 0, h, 0));
  for (const s of [-1, 1]) { g.add(at(box(1.4, .25, .35, M(0x455a64, { m: .5 })), s * LW, h + .25, 0)); for (let i = 0; i < 4; i++) g.add(at(cyl(.12, .12, .1, M(0x263238), 10).rotateZ(Math.PI / 2), s * LW, h + .45, -.5 + i * .33)); }
  g.add(at(box(.7, h * .9, .05, M(0x546e7a, { m: .4 })), 0, h * .45, .38)); const pl = label(c, .7, .5, String(n), '#ffeb3b', '#212121', 30); pl.position.set(0, h - 1.2, .45); g.add(pl); const pl2 = pl.clone(); pl2.rotation.y = Math.PI; pl2.position.z = -.45; g.add(pl2);
  g.add(at(box(2.2, .08, 1.0, M(0x607d8b, { m: .4 })), 0, h - .6, .6)); g.userData.h = h; return g; }
function bullWheel(c, y) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const w = new THREE.Group(); w.position.y = y; g.add(w); const tm = M(0xffc107, { m: .4, r: .4 }); const ring = new THREE.Mesh(new THREE.TorusGeometry(LW, .12, 8, 40), tm); ring.rotation.x = Math.PI / 2; w.add(ring);
  for (let i = 0; i < 8; i++) { const sp = at(box(LW * 2, .1, .1, M(0x607d8b, { m: .5 })), 0, 0, 0); sp.rotation.y = i * Math.PI / 8; w.add(sp); } w.add(at(cyl(.45, .45, .5, M(0x455a64, { m: .5 }), 14), 0, 0, 0)); g.userData.wheel = w; return g; }
/* ---------- 설피 발자국·설피 ---------- */
function shoeTex(c) { const t = c.ctex(128, 192, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(70,92,145,.62)'; g.beginPath(); g.ellipse(w / 2, h / 2, w * .44, h * .46, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(35,50,95,.85)'; g.lineWidth = 9; g.stroke(); g.lineWidth = 4; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(w / 2 + i * 14 - 40, 10); g.lineTo(w / 2 + i * 14 + 40, h - 10); g.stroke(); g.beginPath(); g.moveTo(w / 2 + i * 14 + 40, 10); g.lineTo(w / 2 + i * 14 - 40, h - 10); g.stroke(); } g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.ellipse(w / 2, h / 2, w * .44, h * .46, 0, 0, 7); g.fill(); }); return t; }
function footprints(c, path, gap = 1.05) { const { THREE } = c; const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ map: shoeTex(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); const geo = new THREE.PlaneGeometry(.5, .78); let side = 1;
  for (let i = 0; i < path.length - 1; i++) { const [x0, z0] = path[i], [x1, z1] = path[i + 1]; const L = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(L / gap); const yaw = Math.atan2(x1 - x0, z1 - z0); for (let k = 0; k < n; k++) { const u = k / n; const px = x0 + (x1 - x0) * u + Math.cos(yaw) * .32 * side, pz = z0 + (z1 - z0) * u - Math.sin(yaw) * .32 * side; const p = new THREE.Mesh(geo, m); p.rotation.set(-Math.PI / 2, 0, yaw + Math.PI); p.position.set(px, slopeY(px, pz) + .03, pz); g.add(p); side = -side; } } return g; }
function seolpi(c, s = 1) { const { THREE, M } = c; const g = new THREE.Group(); const wm = M(0x8d6e63, { r: .8 }); const rim = new THREE.Mesh(new THREE.TorusGeometry(.26 * s, .025 * s, 6, 20), wm); rim.scale.set(1, 1.5, 1); g.add(rim); for (let i = -2; i <= 2; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.012 * s, .7 * s, .012 * s), M(0xbcaaa4)); b.position.x = i * .08 * s; b.rotation.z = .5; g.add(b); const b2 = b.clone(); b2.rotation.z = -.5; g.add(b2); } return g; }
/* ---------- 사모예드 솜사탕 ---------- */
/* 블렌더 모델 (없으면 예전 도형) */
function samoyed(c, s = 1) { const m = c.MD && c.MD('samoyed'); if (!m) return samoyedOld(c, s); const g = new c.THREE.Group(), body = new c.THREE.Group(); body.scale.setScalar(s); g.add(body); body.add(m); const n = k => c.byName(m, k); g.userData = { head: n('head'), legs: [0, 1, 2, 3].map(k => n('leg' + k)), tail: n('tail'), body }; return g; }
function samoyedOld(c, s = 1) { const { THREE, M, sph, at, cyl } = c; const g = new THREE.Group(); const fur = M(0xfbfbf7, { r: 1 }); const body = new THREE.Group(); body.scale.setScalar(s); g.add(body);
  const b = sph(.32, fur, 14); b.scale.set(1, .9, 1.45); b.position.set(0, .5, 0); body.add(b); const chest = sph(.27, fur, 12); chest.position.set(0, .58, .32); body.add(chest);
  const head = new THREE.Group(); head.position.set(0, .86, .45); body.add(head); head.add(sph(.2, fur, 14)); const mz = sph(.1, fur, 10); mz.scale.set(1, .8, 1.3); mz.position.set(0, -.05, .17); head.add(mz); head.add(at(sph(.035, M(0x212121, { r: .3 }), 8), 0, -.02, .3));
  for (const k of [-1, 1]) { head.add(at(sph(.025, M(0x1a1a1a, { r: .3 }), 8), k * .08, .04, .17)); const ear = new THREE.Mesh(new THREE.ConeGeometry(.07, .15, 6), fur); ear.position.set(k * .11, .17, -.02); ear.rotation.z = -k * .3; head.add(ear); }
  const tongue = at(new THREE.Mesh(new THREE.BoxGeometry(.06, .015, .08), M(0xf48fb1)), 0, -.11, .22); tongue.rotation.x = .4; head.add(tongue);
  const legs = []; for (const [x, z] of [[-.15, .3], [.15, .3], [-.15, -.3], [.15, -.3]]) { const l = new THREE.Group(); l.position.set(x, .38, z); body.add(l); l.add(at(cyl(.07, .06, .38, fur, 8), 0, -.19, 0)); legs.push(l); }
  const tail = new THREE.Group(); tail.position.set(0, .68, -.42); body.add(tail); const tb = sph(.16, fur, 10); tb.scale.set(1, .8, 1.5); tb.position.set(0, .1, .05); tail.add(tb); tail.rotation.x = -.8;
  g.userData = { head, legs, tail, body }; return g; }
/* ---------- 건물들 ---------- */
function signBoard(c, w, h, cw, ch, draw, post = 1.2) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const sc = screen(c, w, h, cw, ch, draw); sc.position.set(0, post + h / 2, .04); g.add(sc); g.add(at(box(w + .12, h + .12, .06, M(0x37474f)), 0, post + h / 2, 0)); for (const s of [-1, 1]) g.add(at(box(.08, post + h / 2, .08, M(0x455a64)), s * (w / 2 - .1), (post + h / 2) / 2, -.05)); return g; }
/* 스키 하우스 유리 앞면(방 1 북쪽 벽과 같은 배치): 유리창 x = −9.1·−5.9·−2.7·.5·9.6, 문 x = 5.5 */
const HGL = [[-9.1, 2.8], [-5.9, 2.8], [-2.7, 2.8], [.5, 2.8], [3.25, 1.3], [7.75, 1.3], [9.6, 2.0]], HDOOR = 5.5;
function skiHouseExt(c) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const W = 22, D = 12, H = 5.2; const wall = M(0x6d4c41, { r: .85, map: plankTex(c, [6, 2], [120, 82, 56]) });
  g.add(at(box(W, H, D, wall), 0, H / 2, D / 2 + .02)); const roof = new THREE.Mesh(new THREE.BoxGeometry(W + 1.4, .5, D + 1.6), M(0xf4f7fb, { r: .8 })); roof.position.set(0, H + .25, D / 2); g.add(roof);
  const glass = M(0xffd9a0, { e: 0xffb060, ei: 1.0, r: .3 }); for (const [x, w] of HGL) g.add(at(box(w, 3.4, .08, glass), x, 2.0, -.03)); g.add(at(box(2.4, 2.7, .08, M(0xffe7c2, { e: 0xffc070, ei: 1.3 })), HDOOR, 1.35, -.04)); g.add(at(box(.06, 2.7, .1, M(0x3e2723)), HDOOR, 1.35, -.1));
  for (const x of [-10.6, -7.5, -4.3, -1.1, 2.05, 4.3, 6.7, 8.5, 10.65]) g.add(at(box(.14, 3.8, .16, M(0x3e2723)), x, 2.1, -.1)); g.add(at(box(W, .2, .18, M(0x3e2723)), 0, 3.75, -.1));
  const lb = label(c, 6.4, .9, '스키 하우스 · 장비 대여', '#3e2723', '#ffe0b2', 30); lb.position.set(-4, 4.5, -.12); lb.rotation.y = Math.PI; g.add(lb);
  const cn = new THREE.Mesh(new THREE.BoxGeometry(3.4, .12, 1.4), M(0x3e2723)); cn.position.set(HDOOR, 2.95, -.7); g.add(cn);
  const gl = sprite(c, glowTex(c, '255,190,120'), 9, .35); gl.position.set(-2, 2.2, -1.2); g.add(gl); return g; }
function boothExt(c) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const W = 6.4, D = 5.2, H = 2.8; const fr = M(0x455a64, { m: .4, r: .5 });
  g.add(at(box(W + .4, .6, D + .4, M(0x78909c)), 0, -.3, 0)); g.add(at(box(W + .8, .3, D + .8, M(0xf4f7fb)), 0, H + .15, 0)); g.add(at(box(W + .9, .12, D + .9, fr), 0, H + .02, 0));
  const gm = M(0x8fb6d8, { t: true, op: .35, r: .1, m: .2 }); for (const [x, z, w, ry] of [[0, -D / 2, W, 0], [-W / 2, 0, D, Math.PI / 2], [W / 2, 0, D, Math.PI / 2]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, H * .62), gm); p.position.set(x, H * .62, z); p.rotation.y = ry; g.add(p); }
  g.add(at(box(W, H * .3, .1, fr), 0, H * .15, -D / 2)); g.add(at(box(.1, H * .3, D, fr), -W / 2, H * .15, 0)); g.add(at(box(.1, H * .3, D, fr), W / 2, H * .15, 0));
  { const wm = M(0x546e7a); g.add(at(box(1.0, H, .1, wm), -2.7, H / 2, D / 2 + .02)); g.add(at(box(3.4, H, .1, wm), 1.5, H / 2, D / 2 + .02)); g.add(at(box(2.0, 1.0, .1, wm), -1.2, .5, D / 2 + .02)); g.add(at(box(2.0, H - 2.2, .1, wm), -1.2, 2.2 + (H - 2.2) / 2, D / 2 + .02)); const fr2 = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.2), M(0xdfe9f5, { t: true, op: .32, r: .2, e: 0xffe2b0, ei: .25 })); fr2.position.set(-1.2, 1.6, D / 2 + .05); g.add(fr2); for (const x of [-2.2, -.2]) g.add(at(box(.08, 1.3, .14, fr), x, 1.6, D / 2 + .04)); g.add(at(box(2.1, .08, .14, fr), -1.2, 2.22, D / 2 + .04)); g.add(at(box(2.1, .08, .14, fr), -1.2, .98, D / 2 + .04)); } const door = at(box(1.0, 2.2, .08, M(0xeceff1)), 1.6, 1.1, D / 2 + .08); g.add(door); g.add(at(box(.1, .04, .04, M(0x263238)), 1.25, 1.1, D / 2 + .14));
  const inL = sprite(c, glowTex(c, '255,220,170'), 5, .35); inL.position.set(0, 1.8, 0); g.add(inL);
  for (let i = 0; i < 3; i++) g.add(at(box(1.4, .2, .4, M(0x90a4ae)), 1.6, -.5 + i * .2, D / 2 + .9 - i * .35));
  const lb = label(c, 2.4, .4, '리프트 운전실', '#0d47a1', '#ffffff', 24); lb.position.set(-1.2, H - .35, D / 2 + .09); g.add(lb); return g; }
function patrolHut(c, noDoor) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const W = 5.2, D = 4.2, H = 2.8; const log = M(0x8d5a3b, { r: .9 });
  for (let i = 0; i < 9; i++) { const y = .16 + i * .31; g.add(at(cyl(.16, .16, D + .3, log, 8).rotateX(Math.PI / 2), -W / 2, y, 0)); g.add(at(cyl(.16, .16, D + .3, log, 8).rotateX(Math.PI / 2), W / 2, y, 0)); g.add(at(cyl(.16, .16, W + .3, log, 8).rotateZ(Math.PI / 2), 0, y + .15, -D / 2)); g.add(at(cyl(.16, .16, W + .3, log, 8).rotateZ(Math.PI / 2), 0, y + .15, D / 2)); }
  for (const s of [-1, 1]) { const rf = new THREE.Mesh(new THREE.BoxGeometry(W + 1.2, .25, D / 2 + .9), M(0xf4f7fb, { r: .8 })); rf.position.set(0, H + .75, s * (D / 4 + .2)); rf.rotation.x = s * .55; g.add(rf); }
  const tri = new THREE.Shape([new THREE.Vector2(-D / 2, 0), new THREE.Vector2(D / 2, 0), new THREE.Vector2(0, 1.4)]); for (const s of [-1, 1]) { const gb = new THREE.Mesh(new THREE.ShapeGeometry(tri), M(0x6d4c41, { side: THREE.DoubleSide })); gb.position.set(s * W / 2, H, 0); gb.rotation.y = Math.PI / 2; g.add(gb); }
  if (!noDoor) g.add(at(box(.08, 2.1, 1.0, M(0xc62828)), W / 2 + .18, 1.05, .6)); const crossT = c.ctex(128, 128, (q) => { q.fillStyle = '#ffffff'; q.fillRect(0, 0, 128, 128); q.fillStyle = '#d32f2f'; q.fillRect(44, 12, 40, 104); q.fillRect(12, 44, 104, 40); }); const cr = new THREE.Mesh(new THREE.PlaneGeometry(.8, .8), M(0xffffff, { map: crossT })); cr.position.set(W / 2 + .2, 2.4, -.9); cr.rotation.y = Math.PI / 2; g.add(cr);
  const lb = label(c, 2.0, .4, '스키 구조대', '#d32f2f', '#ffffff', 26); lb.position.set(W / 2 + .2, 2.4, .6); lb.rotation.y = Math.PI / 2; g.add(lb);
  /* 설피 걸이: 두 켤레 + 빈 고리 */ for (let i = 0; i < 3; i++) { const z = -1.7 + i * .55; g.add(at(cyl(.02, .02, .2, M(0x9e9e9e), 6).rotateZ(Math.PI / 2), W / 2 + .3, 1.95, z)); if (i < 2) { const sp = seolpi(c, 1); sp.position.set(W / 2 + .32, 1.55, z); sp.rotation.y = Math.PI / 2; g.add(sp); } }
  const tb = new THREE.Group(); tb.position.set(W / 2 + 1.5, 0, -1.2); g.add(tb); tb.add(at(box(.7, .25, 2.2, M(0xe53935)), 0, .15, 0)); tb.add(at(box(.75, .05, 2.25, M(0xffeb3b)), 0, .3, 0)); return g; }
function snowcat(c) { const m = c.MD && c.MD('snowcat'); if (!m) return snowcatOld(c); const g = new c.THREE.Group(); g.add(m); const lb = label(c, 1.5, .32, '정설차', '#d32f2f', '#ffffff', 22); lb.position.set(1.06, 1.28, .9); lb.rotation.y = Math.PI / 2; g.add(lb); return g; }
function snowcatOld(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const red = M(0xd32f2f, { r: .5 }); for (const s of [-1, 1]) { g.add(at(box(.9, .9, 4.6, M(0x263238, { r: .8 })), s * 1.35, .45, 0)); for (let i = 0; i < 5; i++) g.add(at(cyl(.36, .36, .92, M(0x455a64), 12).rotateZ(Math.PI / 2), s * 1.35, .45, -1.8 + i * .9)); }
  g.add(at(box(2.2, 1.0, 3.6, red), 0, 1.3, -.1)); g.add(at(box(1.9, 1.2, 1.7, red), 0, 2.4, .5)); g.add(at(box(1.7, .8, .05, M(0x90caf9, { r: .1, m: .3 })), 0, 2.55, -.36)); g.add(at(box(3.8, 1.0, .25, M(0xffc107, { m: .3 })), 0, .6, -2.9)); for (const s of [-1, 1]) { g.add(at(box(.16, .1, .1, M(0xfff8e1, { e: 0xfff3c4, ei: 1.5 })), s * .7, 3.1, -.35)); } const lb = label(c, 1.6, .3, '정설차', '#d32f2f', '#ffffff', 22); lb.position.set(1.12, 1.4, 0); lb.rotation.y = Math.PI / 2; g.add(lb); return g; }
function snowman(c) { const m = c.MD && c.MD('snowman'); if (!m) return snowmanOld(c); const g = new c.THREE.Group(); g.add(m); return g; }
function snowmanOld(c) { const { THREE, M, sph, cyl, at } = c; const g = new THREE.Group(); const sw = M(0xf7f9fd, { r: .9 }); g.add(at(sph(.75, sw, 16), 0, .7, 0)); g.add(at(sph(.55, sw, 16), 0, 1.7, 0)); g.add(at(sph(.4, sw, 16), 0, 2.45, 0));
  const nose = new THREE.Mesh(new THREE.ConeGeometry(.07, .35, 8), M(0xff7043)); nose.rotation.x = Math.PI / 2; nose.position.set(0, 2.45, .5); g.add(nose); for (const k of [-1, 1]) g.add(at(sph(.05, M(0x212121), 8), k * .14, 2.58, .34)); for (let i = 0; i < 3; i++) g.add(at(sph(.06, M(0x5d4037), 8), 0, 1.45 + i * .22, .52 - i * .03));
  g.add(at(cyl(.42, .42, .16, M(0xe53935), 16), 0, 2.07, 0)); g.add(at(cyl(.3, .32, .4, M(0x263238), 16), 0, 2.95, 0)); g.add(at(cyl(.45, .45, .04, M(0x263238), 16), 0, 2.76, 0));
  for (const k of [-1, 1]) { g.add(rod(c, [k * .5, 1.8, 0], [k * 1.2, 2.3, .1], .03, M(0x5d4037), 5)); } return g; }
function tubePark(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const L = 26, Hh = 6; const ang = Math.atan2(Hh, L);
  const hill = new THREE.Mesh(new THREE.BoxGeometry(11, .6, Math.hypot(L, Hh)), M(0xffffff, { r: .9, map: snowTex(c, [3, 6], true) })); hill.position.set(0, Hh / 2 - .2, 0); hill.rotation.x = ang; g.add(hill);
  for (const s of [-1, 0, 1]) g.add(at(box(.12, .5, Math.hypot(L, Hh)), s * 3.2, Hh / 2 + .2, 0).rotateX(ang)); 
  const belt = new THREE.Mesh(new THREE.BoxGeometry(1.0, .12, Math.hypot(L, Hh)), M(0x263238, { r: .7 })); belt.position.set(5.0, Hh / 2 + .15, 0); belt.rotation.x = ang; g.add(belt);
  const tun = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, Math.hypot(L, Hh), 12, 1, true, -Math.PI / 2, Math.PI), M(0xb3e5fc, { t: true, op: .4, side: THREE.DoubleSide })); tun.rotation.x = Math.PI / 2 + ang; tun.rotation.order = 'XYZ'; tun.position.set(5.0, Hh / 2 + .3, 0); g.add(tun);
  const tcols = [0xe53935, 0xffeb3b, 0x1e88e5, 0x43a047, 0xff7043]; for (let i = 0; i < 6; i++) { const tb = new THREE.Mesh(new THREE.TorusGeometry(.5, .22, 8, 16), M(tcols[i % 5], { r: .5 })); tb.rotation.x = Math.PI / 2; tb.position.set(-3 + (i % 3) * 1.3, .25 + Math.floor(i / 3) * .45, L / 2 + 2.2); g.add(tb); }
  const sg = signBoard(c, 2.6, .8, 256, 80, (q, w, h) => { q.fillStyle = '#0277bd'; q.fillRect(0, 0, w, h); TXT(q, '눈썰매장 ⛄', w / 2, h / 2 + 2, 34, '#ffffff'); }, 1.0); sg.position.set(-1, 0, L / 2 + 3.4); sg.rotation.y = 0; g.add(sg); return g; }
/* ---------- 광장·슬로프 전체(방마다 다시 지어요) — o.house: 스키 하우스 겉, o.booth: 운전실 겉 ---------- */
function plaza(c, o = {}) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const S = new THREE.Group(); g.add(S); const R = { g, chairs: [], friends: [] }; SEED = 3401;
  /* 땅: 광장 + 슬로프 */
  const gm = M(0xffffff, { r: .95, map: snowTex(c, [30, 56], true) }); const geo = new THREE.PlaneGeometry(150, 290, 50, 116); geo.rotateX(-Math.PI / 2); const gp = geo.attributes.position; for (let i = 0; i < gp.count; i++) { const x = gp.getX(i) + LX, z = gp.getZ(i) - 95; gp.setY(i, slopeY(x, z)); } geo.computeVertexNormals(); const ground = new THREE.Mesh(geo, gm); ground.position.set(LX, 0, -95); S.add(ground);
  /* 슬로프 가장자리 나무·가로등 */
  for (let z = 30; z > -215; z -= 7) for (const side of [-1, 1]) { const n = z > -14 ? 0 : 2; for (let j = 0; j < n; j++) { const x = LX + side * (17 + rr() * 30), zz = z + (rr() - .5) * 6; if (zz < -178 && side > 0) continue; const t = pine(c, 5 + rr() * 4); t.position.set(x, slopeY(x, zz) - .2, zz); t.rotation.y = rr() * 6; S.add(t); } }
  for (const [x, z] of [[-26, 24], [-24, -8], [-30, 8], [24, 22], [28, 6], [27, -6], [-18, 30], [14, 32], [30, -14], [-28, -16], [-20, 16]]) { const t = pine(c, 6 + rr() * 3); t.position.set(x, 0, z); S.add(t); }
  R.lamps = []; for (let z = -24; z > -200; z -= 22) { const x = LX - 11, lp = lampPost(c, 5.5); lp.position.set(x, slopeY(x, z), z); S.add(lp); R.lamps.push(lp); }
  for (const [x, z] of [[-8, 8], [10, 10], [-12, -8], [20, -2], [-2.6, -5.0]]) { const lp = lampPost(c, 5); lp.position.set(x, 0, z); lp.rotation.y = rr() * 6; S.add(lp); R.lamps.push(lp); }
  /* 리프트: 기둥·줄·바퀴 */
  const TZ = [-26, -50, -74, -98, -122, -146, -170]; R.towers = TZ.map((z, i) => { const cy = L0.y + (L1.y - L0.y) * (L0.z - z) / (L0.z - L1.z); const ty = slopeY(LX, z); const tw = liftTower(c, i + 1, cy - ty + .2); tw.position.set(LX, ty, z); S.add(tw); return tw; });
  const cm = M(0x263238, { m: .5, r: .5 }); for (const s of [-1, 1]) S.add(rod(c, [LX + s * LW, L0.y + .02, L0.z], [LX + s * LW, L1.y + .02, L1.z], .03, cm, 5));
  const bw = bullWheel(c, L0.y); bw.position.set(LX, 0, L0.z); g.add(bw); R.wheel = bw.userData.wheel; const tw2 = bullWheel(c, L1.y); tw2.position.set(LX, 0, L1.z); g.add(tw2); R.wheelT = tw2.userData.wheel;
  /* 아래 정거장: 지붕·기계실·타는 곳·문 */
  const st = new THREE.Group(); st.position.set(LX, 0, L0.z); S.add(st); for (const [x, z] of [[-3.4, 2.6], [3.4, 2.6], [-3.4, -2.6], [3.4, -2.6]]) st.add(at(box(.3, 5.2, .3, M(0x546e7a, { m: .4 })), x, 2.6, z)); st.add(at(box(8.2, .4, 6.4, M(0x1565c0, { r: .6 })), 0, 5.35, 0)); st.add(at(box(8.6, .25, 6.8, M(0xf4f7fb)), 0, 5.65, 0));
  st.add(at(box(2.6, 3.0, 3.0, M(0x90a4ae, { r: .7 })), 3.0, 1.5, 4.6)); st.add(at(box(2.8, .2, 3.2, M(0xf4f7fb)), 3.0, 3.1, 4.6)); const stl = label(c, 4.2, .6, '하늘봉 2번 리프트', '#1565c0', '#ffffff', 30); stl.position.set(0, 4.75, 3.25); st.add(stl);
  const plat = new THREE.Group(); plat.position.set(LX - LW, 0, -9.3); S.add(plat); plat.add(at(box(2.6, .55, 5.6, M(0x5d4037, { r: .8, map: plankTex(c, [1, 3], [110, 80, 60]) })), 0, .27, 0)); plat.add(at(box(2.4, .02, .25, M(0xffd600, { e: 0x665500, ei: .3 })), 0, .56, -1.2)); for (let i = 0; i < 3; i++) plat.add(at(box(2.6, .18, .4, M(0x795548)), 0, .09 + i * .18 - .0, 3.0 - i * .2 + .4));
  /* 타는 곳 앞: 개찰구 + 줄 서는 곳 */
  for (const x of [LX - LW - 1.0, LX - LW + 1.0]) { S.add(at(box(.25, 1.0, .7, M(0x90a4ae, { m: .4 })), x, .5, -4.9)); } S.add(at(box(.9, .06, .06, M(0xffd600)), LX - LW, .9, -4.9));
  for (const x of [LX - LW - 1.6, LX - LW + 1.6]) for (let i = 0; i < 5; i++) S.add(at(cyl(.04, .04, 1.0, M(0x546e7a), 6), x, .5, -4 + i * 1.6)); for (const x of [LX - LW - 1.6, LX - LW + 1.6]) S.add(rod(c, [x, .95, -4], [x, .95, 2.4], .03, M(0x1565c0), 5));
  /* 의자 60개 + 의자 위 친구들(1~25번 5학년, 26번 선생님 두 분) */ R.CF = chairFleet(c, g); R.barRot = {};
  const FL = []; for (let k = 1; k <= 26; k++) for (let j = 0; j < 2; j++) { SEED = 3500 + k * 3 + j; FL.push({ k, x: -.45 + j * .9, sc: k === 26 ? 1.55 : 1.3, top: [0xef5350, 0x42a5f5, 0xffee58, 0x66bb6a, 0xab47bc, 0xffa726, 0x26c6da][(k + j * 3) % 7], hat: k === 26 ? 0x3e2723 : [0xe53935, 0xfdd835, 0x1e88e5, 0xffffff, 0x43a047, 0xff7043][(k * 3 + j) % 6], ph: rr() * 6 }); } R.FR = friendFleet(c, g, FL);
  R.o = new THREE.Object3D(); R.o.rotation.order = 'YXZ'; R.o2 = new THREE.Object3D(); R.m = new THREE.Matrix4(); R.v = new THREE.Vector3(); R.Z = new THREE.Matrix4().makeScale(0, 0, 0); R.mats = []; for (let k = 0; k <= CH_N; k++) R.mats.push(new THREE.Matrix4());
  /* 꼭대기: 정거장 + 해맞이 전망대 */
  const top = new THREE.Group(); top.position.set(LX, 0, L1.z); S.add(top); const ty = L1.y - 2.3 - .5;
  top.add(at(box(9, ty - 88, 8.6, M(0x8d99ae, { r: .9 })), 0, (ty + 88) / 2, -3.7)); top.add(at(box(9.5, .3, 9, M(0x6d4c41, { map: plankTex(c, [3, 3], [120, 86, 60]) })), 0, ty + .15, -3.9)); for (const [x, z] of [[-3.6, .2], [3.6, .2], [-3.6, -7.4], [3.6, -7.4]]) top.add(at(box(.3, 5, .3, M(0x546e7a)), x, ty + 2.5, z)); top.add(at(box(8.6, .4, 8.2, M(0x1565c0)), 0, ty + 5.1, -3.6)); top.add(at(box(9, .25, 8.6, M(0xf4f7fb)), 0, ty + 5.4, -3.6));
  const deck = new THREE.Group(); deck.position.set(LX + 11, 0, L1.z - 2); S.add(deck); deck.add(at(box(14, ty - 86, 16, M(0x8d99ae, { r: .9 })), 0, (ty + 86) / 2, 0)); deck.add(at(box(14.4, .3, 16.4, M(0x8d6e63, { map: plankTex(c, [4, 4], [140, 100, 70]) })), 0, ty + .15, 0)); for (let i = 0; i <= 14; i++) { deck.add(at(box(.08, .8, .08, M(0x5d4037)), 7.1, ty + .7, -7.5 + i * 15 / 14)); } deck.add(at(box(.1, .08, 16, M(0x5d4037)), 7.1, ty + 1.08, 0));
  const bn = label(c, 8, 1.1, '하늘봉 해맞이 전망대 1,458 m', '#c62828', '#fff8e1', 30); bn.position.set(-1, ty + 3.6, -7.4); deck.add(bn); for (const s of [-1, 1]) deck.add(at(box(.16, 3.6, .16, M(0x5d4037)), -1 + s * 4.1, ty + 1.8, -7.6));
  for (let i = 0; i < 12; i++) { const lt = sph(.18, M(0xffe0a0, { e: 0xffa040, ei: 1.8 }), 8); lt.position.set(-6 + i * 1.1, ty + 2.6 - Math.abs(Math.sin(i * .7)) * .4, 7.6); deck.add(lt); }
  R.summitY = ty; R.deck = deck; R.top = top; R.sumGlows = []; for (let i = 0; i < 5; i++) { const sg2 = sprite(c, glowTex(c, '255,200,140'), 3.2, .45); sg2.material.fog = false; sg2.position.set(-5 + i * 2.6, ty + 2.6, 7.6); deck.add(sg2); R.sumGlows.push(sg2); }
  const sumC = new THREE.Group(); sumC.position.copy(deck.position); g.add(sumC); for (let i = 0; i < 18; i++) { SEED = 3600 + i; const sd = i < 9 ? -1 : 1, jj = i % 9; const p = person(c, { s: .72, top: [0xef5350, 0x42a5f5, 0xffee58, 0x66bb6a, 0xab47bc, 0xffa726, 0x26c6da][i % 7], bot: 0x37474f, hair: 0x1c1815, pony: rr() < .4 ? 0xe91e63 : undefined }); p.g.position.set(jj >= 5 ? 5.6 : 6.55, ty + .3, sd * (1.2 + (jj % 5) * .95 + (jj >= 5 ? .5 : 0))); p.g.rotation.y = Math.PI / 2 + (rr() - .5) * .5; sumC.add(p.g); } { const F2 = flatten(c, sumC); g.remove(sumC); g.add(F2); R.summitCrowd = F2; F2.visible = false; }
  /* 구조대 오두막·정설차·눈사람·눈썰매장·울타리 */
  const hut = patrolHut(c, o.noHutDoor); hut.position.set(HUT.x, 0, HUT.z); S.add(hut);
  const cat = snowcat(c); cat.position.set(17, 0, 7); cat.rotation.y = -Math.PI / 2 + .3; S.add(cat);
  const sm1 = snowman(c); sm1.position.set(-5, 0, 3); sm1.rotation.y = .4; S.add(sm1);
  const tp = tubePark(c); tp.position.set(-38, 0, 5); tp.rotation.y = Math.PI / 2; S.add(tp);
  const fm = M(0xff6d00, { r: .8 }); for (const [x0, z0, x1, z1] of [[-21, -13, -21, 26], [21.5, -13, 21.5, 26], [-21, -13.5, -1, -13.5], [13, -13.5, 21.5, -13.5]]) { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 2.5); for (let i = 0; i <= n; i++) S.add(at(cyl(.04, .04, 1.2, M(0x37474f), 5), x0 + (x1 - x0) * i / n, .6, z0 + (z1 - z0) * i / n)); const net = new THREE.Mesh(new THREE.PlaneGeometry(L, .9), M(0xff6d00, { side: THREE.DoubleSide, t: true, op: .75 })); net.position.set((x0 + x1) / 2, .65, (z0 + z1) / 2); net.rotation.y = Math.atan2(-(z1 - z0), x1 - x0); S.add(net); }
  /* 발자국: 운전실 → 오두막(보통 신발), 오두막 → 타는 곳 → 슬로프 위(설피) */
  { const bootM = new THREE.MeshBasicMaterial({ color: 0x55658c, transparent: true, opacity: .7, depthWrite: false }); const bg = new THREE.PlaneGeometry(.12, .28); const path = [[BOOTH.x + 1.6, BOOTH.z + 3.6], [8, -3], [-6, -2.2], [HUT.x + 3.2, HUT.z + .6]]; let sd = 1; for (let i = 0; i < path.length - 1; i++) { const [x0, z0] = path[i], [x1, z1] = path[i + 1]; const L = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(L / .38); const yaw = Math.atan2(x1 - x0, z1 - z0); for (let k = 0; k < n; k++) { const u = k / n; const p = new THREE.Mesh(bg, bootM); p.rotation.set(-Math.PI / 2, 0, yaw + Math.PI); p.position.set(x0 + (x1 - x0) * u + Math.cos(yaw) * .12 * sd, .025, z0 + (z1 - z0) * u - Math.sin(yaw) * .12 * sd); S.add(p); sd = -sd; } } }
  S.add(footprints(c, [[HUT.x + 3.2, HUT.z - .6], [-4, -6.5], [RAMP.x - .6, -6.4], [LX, -12.5], [LX - .4, -40], [LX + .3, -80], [LX - .2, -120], [LX, -168]], 1.0));
  /* 표지판 */
  const sg = signBoard(c, 2.4, 1.5, 320, 200, (q, w, h) => { q.fillStyle = '#0d47a1'; q.fillRect(0, 0, w, h); TXT(q, '어린이 혼자 탈 때', w / 2, 30, 26, '#ffeb3b'); TXT(q, '주황 덮개: 4번째 의자마다', w / 2, 82, 22, '#ffccbc'); TXT(q, '노란 안전바: 6번째 의자마다', w / 2, 122, 22, '#fff59d'); TXT(q, '→ 둘 다 있는 의자!', w / 2, 170, 26, '#ffffff'); }, 1.0); sg.position.set(LX - LW - 3.2, 0, -3.2); sg.rotation.y = .5; S.add(sg); R.ruleSign = sg;
  if (o.house) { const h = skiHouseExt(c); h.position.set(HOUSE.x, 0, HOUSE.z - 6); S.add(h); }
  if (o.booth) { const b = boothExt(c); b.position.set(BOOTH.x, BOOTH.y, BOOTH.z); g.add(b); R.boothG = b; const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.55), new THREE.MeshBasicMaterial({ map: furTex(c), transparent: true, depthWrite: false })); sh.position.set(BOOTH.x - 1.2, BOOTH.y + 1.45, BOOTH.z + 2.56); g.add(sh); R.shadow = sh; }
  /* 정적 메시 합치기 */
  const F = flatten(c, S); g.remove(S); g.add(F); return R; }
/* 광장 움직임: 의자 자리(off = 운행으로 나아간 거리), 바퀴, 가로등 */
const _v = { x: 0, y: 0, z: 0, set(a, b, c2) { this.x = a; this.y = b; this.z = c2; return this; } }, _w = { x: 0, y: 0, z: 0, set(a, b, c2) { this.x = a; this.y = b; this.z = c2; return this; } };
const sWrap = s => ((s % LOOP_LEN) + LOOP_LEN) % LOOP_LEN;
function chairMat(R, k, off, tt) { const s = chairS(k, off); loopAt(s, _v); loopAt(s + .5, _w); const o = R.o; o.position.set(_v.x, _v.y, _v.z); o.rotation.set(Math.sin(tt * 1.1 + k) * .03, Math.atan2(_w.x - _v.x, _w.z - _v.z), 0); o.updateMatrix(); return o.matrix; }
function plazaStep(R, tt, off, waveAll = false) { if (!R || !R.CF) return; const CF = R.CF, o2 = R.o2, m = R.m, v = R.v; let ia = 0;
  for (let k = 1; k <= CH_N; k++) { const Mk = R.mats[k].copy(chairMat(R, k, off, tt)); for (const im of CF.ims) im.setMatrixAt(k - 1, Mk);
    o2.position.set(0, SEAT_Y + 1.15, -.2); o2.rotation.set(R.barRot[k] ?? BAR_UP, 0, 0); o2.scale.setScalar(1); o2.updateMatrix(); m.multiplyMatrices(Mk, o2.matrix); if (k % 6 === 0) CF.imK.setMatrixAt(k / 6 - 1, m); else CF.imA.setMatrixAt(ia++, m);
    if (k % 4 === 0) { o2.position.set(0, SEAT_Y + .2, -.25); o2.rotation.set(R.bubRot ?? -1.7, 0, 0); o2.updateMatrix(); m.multiplyMatrices(Mk, o2.matrix); CF.imB.setMatrixAt(k / 4 - 1, m); }
    for (let f = 0; f < 2; f++) for (let j = 0; j < 4; j++) { v.set(...CF.LQ[f][j]).applyMatrix4(Mk); const q = ((k - 1) * 2 + f) * 12 + j * 3; CF.lp[q] = v.x; CF.lp[q + 1] = v.y; CF.lp[q + 2] = v.z; } }
  for (const im of [...CF.ims, CF.imA, CF.imK, CF.imB]) im.instanceMatrix.needsUpdate = true; CF.lab.geometry.attributes.position.needsUpdate = true;
  const F = R.FR; F.list.forEach((f, i) => { const on = sWrap(chairS(f.k, off)) < LINE_LEN - 1.5; const Mk = R.mats[f.k]; const put = (im, idx, x, y, z, rx, rz, sc) => { if (!on) { im.setMatrixAt(idx, R.Z); return; } o2.position.set(x, y, z); o2.rotation.set(rx, 0, rz); o2.scale.setScalar(sc); o2.updateMatrix(); m.multiplyMatrices(Mk, o2.matrix); im.setMatrixAt(idx, m); };
    const sc = f.sc, y0 = SEAT_Y + .05; put(F.body, i, f.x, y0 + .3 * sc, -.1, 0, 0, sc); put(F.head, i, f.x, y0 + .62 * sc, -.08, 0, 0, sc); put(F.hat, i, f.x, y0 + .66 * sc, -.08, -.15, 0, sc); put(F.leg, i, f.x, y0 + .05, -.05, 0, 0, sc);
    const wave = waveAll || (R.waveK && Math.abs(f.k - R.waveK) < 6); for (const sd of [-1, 1]) { const w2 = wave && (sd > 0) === (f.x > 0); put(F.arm, i * 2 + (sd > 0 ? 1 : 0), f.x + sd * .2 * sc, y0 + .46 * sc, -.08, w2 ? 0 : -.6, w2 ? sd * (2.5 + .35 * Math.sin(tt * 7 + f.ph)) : sd * .15, sc); } });
  for (const k of ['body', 'head', 'hat', 'arm', 'leg']) F[k].instanceMatrix.needsUpdate = true;
  if (R.summitCrowd) R.summitCrowd.visible = off > 8; if (R.wheel) R.wheel.rotation.y = -off / LW; if (R.wheelT) R.wheelT.rotation.y = -off / LW; }
/* ---------- 리프트 운행 상태(세 방이 함께 써요) ---------- */
const LIFT = { off: 0, t: 0 };
const OFF_WAIT = 55;   // 다시 돌린 뒤 36번 의자가 타는 곳 바로 앞(바퀴 뒤)에서 기다리는 자리
function liftTick(dt, a, live) { if (!a.flag('liftOn') || a.flag('ride')) return; if (!live) { LIFT.off = OFF_WAIT; return; } LIFT.t += dt; LIFT.off = Math.min(OFF_WAIT, LIFT.off + dt * Math.min(3.2, .4 + LIFT.t * .7) * (1 - .8 * sm(LIFT.off, OFF_WAIT - 6, OFF_WAIT))); if (OFF_WAIT - LIFT.off < .05) LIFT.off = OFF_WAIT; }
/* 방마다 안개·먼 거리 */
function roomView(r, a, col, near, far, camFar) { const sc = r.P && r.P.parent; if (!sc || !sc.isScene) return; if (!r.fogO) r.fogO = new a.THREE.Fog(col, near, far); r.fogO.color.setHex(col); r.fogO.near = near; r.fogO.far = far; if (sc.fog !== r.fogO) sc.fog = r.fogO; const C = r.camR; if (C && Math.abs(C.far - camFar) > .5) { C.far = camFar; C.updateProjectionMatrix(); } }
/* 털북숭이 괴물(창에 붙은 솜사탕) 그림 */
function furTex(c) { return c.ctex(256, 320, (q, w, h) => { q.clearRect(0, 0, w, h); SEED = 3371; for (let i = 0; i < 2600; i++) { const a = rr() * 6.283, rad = Math.sqrt(rr()); const cx = w / 2 + Math.cos(a) * rad * w * .42, cy = h * .55 + Math.sin(a) * rad * h * .42; q.strokeStyle = `rgba(${235 + rr() * 20 | 0},${238 + rr() * 17 | 0},${245},${.25 + rr() * .4})`; q.lineWidth = 1 + rr() * 2.5; q.beginPath(); q.moveTo(cx, cy); q.lineTo(cx + Math.cos(a) * (6 + rr() * 16), cy + Math.sin(a) * (6 + rr() * 16)); q.stroke(); }
  for (const k of [-1, 1]) { q.fillStyle = 'rgba(240,244,250,.9)'; q.beginPath(); q.moveTo(w / 2 + k * 40, h * .32); q.lineTo(w / 2 + k * 74, h * .08); q.lineTo(w / 2 + k * 92, h * .36); q.fill(); }
  q.fillStyle = 'rgba(15,18,30,.92)'; for (const k of [-1, 1]) { q.beginPath(); q.ellipse(w / 2 + k * 34, h * .46, 11, 13, 0, 0, 7); q.fill(); } q.beginPath(); q.ellipse(w / 2, h * .6, 15, 11, 0, 0, 7); q.fill();
  q.fillStyle = 'rgba(255,255,255,.9)'; for (const k of [-1, 1]) { q.beginPath(); q.arc(w / 2 + k * 34 + 4, h * .44, 3.5, 0, 7); q.fill(); }
  for (const k of [-1, 1]) { q.fillStyle = 'rgba(245,246,250,.95)'; q.beginPath(); q.ellipse(w / 2 + k * 70, h * .9, 30, 22, 0, 0, 7); q.fill(); q.strokeStyle = 'rgba(120,120,130,.6)'; q.lineWidth = 2; for (let j = -1; j <= 1; j++) { q.beginPath(); q.moveTo(w / 2 + k * 70 + j * 12, h * .86); q.lineTo(w / 2 + k * 70 + j * 12, h * .97); q.stroke(); } } }); }
/* ===================== 방 1: 스키 하우스 대여실 (가운데 (0,0) = 세계 HOUSE, 북쪽(−z) 통유리 너머 광장) ===================== */
const RW = 11, RD = 6, RH = 4.6;
const POLES = [90, 95, 100, 105, 110];
function netSVG() { const C = 66, ox = 30, oy = 16; const cells = [[1, 0, '▲', '#e53935'], [0, 1, '●', '#1e88e5'], [1, 1, '★', '#f9a825'], [2, 1, '1', '#37474f'], [1, 2, '7', '#37474f'], [1, 3, '4', '#37474f']];
  let s = ''; cells.forEach(([cx, cy, t, col]) => { const x = ox + cx * C, y = oy + cy * C; s += `<rect x="${x}" y="${y}" width="${C}" height="${C}" fill="#fff8e1" stroke="#6d4c41" stroke-width="2.5"/><text x="${x + C / 2}" y="${y + C / 2 + 13}" text-anchor="middle" font-size="${/\d/.test(t) ? 34 : 36}" fill="${col}" ${JUA}>${t}</text>`; });
  s += `<text x="${ox + 2 * C + 8}" y="${oy + 3 * C + 40}" font-size="14" fill="#8d6e63" ${JUA}>상자를 펼친 그림</text>`;
  return SV('0 0 330 300', 300, s); }
function poleSVG(cm, i) { const L = 40 + (cm - 85) * 3.2; return `<svg viewBox="0 0 70 130" width="62"><line x1="35" y1="${120 - L}" x2="35" y2="118" stroke="#455a64" stroke-width="4"/><rect x="29" y="${120 - L}" width="12" height="22" rx="4" fill="${['#e53935', '#fb8c00', '#43a047', '#1e88e5', '#8e24aa'][i]}"/><circle cx="35" cy="112" r="7" fill="none" stroke="#263238" stroke-width="2.5"/></svg>`; }
const R1H = {
  card: () => `<p>계산대 위에 내 이름이 적힌 <b>장비 대여 카드</b>가 있어요.</p><div class="paper" style="font-size:16px">🎿 하늘봉 스키장 · 장비 대여 카드<br>이름: <b>나</b> (5학년 겨울 캠프)<br>키: <b>145 cm</b> · 몸무게: 38 kg · 발: 225 mm<br>부츠: 225 ✔ (226~230은 안 맞음!) · 헬멧: S ✔<br>폴: <span style="color:#c62828">아직 안 받음 — 폴 꽂이에서 스스로 고르기</span></div><p class="small">카드 뒤에 선생님 글씨: “털보 할아버지께 말해 뒀어. 다 챙기면 <b>다음 의자</b>로 올라오렴!”</p>`,
  memo: () => `<p>계산대 모니터에 노란 쪽지가 붙어 있고, 화면에 빨간 글씨가 깜빡여요.</p><div class="paper" style="font-size:17px">🖥️ 리프트 상태: <b style="color:#c62828">운행 중지 06:55</b><br>사유: 7번 기둥 풍속계 — <b>측정 불가</b></div><div class="paper" style="font-size:17px;background:#fff59d">“오늘 새벽 장비실 정리 끝! 우리도 해맞이 보러 먼저 올라감.<br><b>유리문 비밀번호는 부츠 상자 수수께끼의 답</b>이야. 늦게 온 손님 있으면 알려 줘.<br><span style="float:right">— 털보”</span><br></div><p class="small">털보 할아버지는 리프트 운전원이래요. 그런데 리프트가 멈춘 뒤로 아무 소식이 없어요.</p>`,
  bootbox: () => `<p>부츠 진열대 앞 받침대에 커다란 <b>부츠 상자</b>가 있어요. 보이는 면에는 <b style="color:#f9a825">★</b>(앞), <b style="color:#e53935">▲</b>(위), <b style="color:#1e88e5">●</b>(왼쪽)이 그려져 있고, 나머지 세 면에는 수가 숨어 있대요. 옆 팻말:</p>${netSVG()}<div class="paper" style="font-size:16px">🥾 부츠 상자 수수께끼<br>이 그림을 접어 상자를 만들면, <b>★과 마주 보는 면</b>, <b>●과 마주 보는 면</b>, <b>▲과 마주 보는 면</b>에는 어떤 수가 있을까요?<br>그 수를 차례대로 이어 쓰면 세 자리 수가 돼요.</div>`,
  history: () => `<p>벽에 오래된 액자가 걸려 있어요. 누렇게 바랜 신문 기사예요.</p><div class="paper" style="font-size:16px;font-family:serif"><b style="font-size:21px">하늘봉에 ‘눈털보’ 나타났다?!</b><br><span class="small">1984년 1월 2일 · 강원 새벽신문</span><br>새해 첫날 새벽, 하늘봉 슬로프에서 온몸이 <b>하얀 털</b>로 덮인 커다란 무언가가 목격되었다. 눈 위에는 사람 발보다 몇 배 큰 <b>둥근 발자국</b>이 산 위로 이어져 있었다. 그날 새벽 멈췄던 리프트는 해 뜨기 직전 다시 움직였다고 한다. 주민들은 “눈 오는 새벽이면 눈털보가 리프트를 세운다”고 말한다.</div><p class="small">흐릿한 사진 속, 하얀 털북숭이 옆에 하얀 개 한 마리가 서 있어요.</p>`,
  trailmap: () => `<p>커다란 <b>스키장 안내도</b>예요.</p>${SV('0 0 360 220', 330, `<rect width="360" height="220" fill="#e3f2fd"/><path d="M0 200 L120 120 L200 40 L240 30 L300 70 L360 60 L360 220 L0 220Z" fill="#fafafa" stroke="#90a4ae"/><line x1="70" y1="190" x2="232" y2="42" stroke="#1565c0" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6].map(i => { const x = 70 + (i + 1) * 20.3, y = 190 - (i + 1) * 18.5; return `<rect x="${x - 3}" y="${y}" width="6" height="12" fill="#546e7a"/><text x="${x + 6}" y="${y + 14}" font-size="10" fill="#37474f" ${JUA}>${i + 1}</text>`; }).join('')}<circle cx="70" cy="190" r="7" fill="#1565c0"/><circle cx="232" cy="42" r="8" fill="#e53935"/><text x="246" y="34" font-size="14" fill="#c62828" ${JUA}>해맞이 전망대</text><text x="246" y="52" font-size="12" fill="#c62828" ${JUA}>1,458 m</text><text x="84" y="208" font-size="13" fill="#0d47a1" ${JUA}>베이스 광장</text><text x="14" y="26" font-size="16" fill="#0d47a1" ${JUA}>하늘봉 2번 리프트 (2인승)</text>`, '#e3f2fd')}<div class="paper" style="font-size:16px">🚡 하늘봉 2번 리프트 · 길이 <b>1,800 m</b> · 기둥 7개 · 의자 60개<br>속력은 운전실에서 정해요(초속 1.5 m ~ 4 m).</div>`,
  poster: () => `<div class="paper" style="font-size:18px;text-align:center;background:#fff3e0">☀️ <b>2027 새해 해맞이 특별 운행</b> ☀️<br>1월 1일 · 첫 리프트 <b>6시 50분</b><br>하늘봉 해돋이 <b>7시 38분</b><br><span style="color:#c62828">해돋이 <b>3분 전</b>까지 꼭 전망대에 도착하세요!</span></div><p class="small">아래에 우리 캠프 일정표가 붙어 있어요. “6:50 리프트 탑승 → 해맞이 → 떡국 아침”</p>`,
  window: () => `<p>통유리 밖은 아직 어둑한 새벽, 눈이 펑펑 내려요. 광장 너머 <b>리프트</b>가 멈춰 있고, 산 위로 이어진 의자마다 우리 반 친구들이 매달려 있어요!</p><p>그리고 광장 눈밭에… <b>사람 발보다 몇 배나 큰 둥근 발자국</b>이 산 위로 줄줄이 이어져 있어요. 😨</p><div class="paper" style="font-size:15px">🪟 유리창 귀퉁이 스티커: “이 창은 <b>두 겹 유리(복층 유리)</b>예요. 유리 사이 공기층이 바깥의 추위를 잘 막아 줘요.”</div>`,
  fire: () => `<p>통나무가 타닥타닥 타는 <b>벽난로</b>. 불 위의 데워진 공기가 굴뚝 옆으로 <b>위로 올라가요</b>. 이상하게도 발밑보다 <b>천장 쪽이 먼저 따뜻</b>해요. 데워진 공기는 위로, 차가운 공기는 아래로 돌고 돌아요.</p>`,
  cocoa: () => `<p>누가 마시다 둔 따끈한 <b>코코아</b>에 <b>쇠숟가락</b>이 꽂혀 있어요. 숟가락 손잡이 끝을 만져 보니… 앗, 뜨거워! 코코아에 닿은 쪽부터 숟가락을 <b>따라</b> 열이 손잡이까지 왔어요.</p>`,
  science: () => `<div class="paper" style="font-size:16px">🔬 <b>겨울 과학 놀이터 — 열 탐정</b><br>열이 이동하는 방법을 알아봐요!<br>· <b>전도</b>: 고체에서 열이 물질을 <b>따라</b> 이동해요.<br>· <b>대류</b>: 액체나 기체에서 데워진 것이 <b>위로 올라가며</b> 열이 이동해요.<br>· <b>단열</b>: 두 물질 사이에서 열이 <b>잘 이동하지 못하게 막아요</b>.<br>이 방 안에서 찾은 ‘열 이야기’ 셋을 알맞은 말과 이으면 <b>자석 낚시</b> 상자가 열려요!</div>`,
};
const HEAT_L = ['🔥 벽난로를 켜면 천장 쪽부터 따뜻해져요', '🥄 코코아에 꽂은 쇠숟가락 손잡이가 뜨거워져요', '🪟 두 겹 유리창이라 바깥 추위가 덜 들어와요'];
function skiTex(c, col, stripe) { return c.ctex(32, 256, (q, w, h) => { q.fillStyle = col; q.fillRect(0, 0, w, h); q.fillStyle = stripe; q.fillRect(0, h * .35, w, 26); q.fillRect(0, h * .62, w, 10); q.fillStyle = 'rgba(255,255,255,.6)'; q.fillRect(4, 8, w - 8, 18); }); }
function chandelier(c) { const { THREE, M, box, sph, at } = c; const g = new THREE.Group(); const cols = ['#e53935', '#1e88e5', '#fdd835', '#43a047']; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const sk = new THREE.Mesh(new THREE.BoxGeometry(.1, .025, 1.7), M(0xffffff, { map: skiTex(c, cols[i % 4], '#212121'), r: .5 })); sk.position.set(Math.sin(a) * .95, 0, Math.cos(a) * .95); sk.rotation.y = a; g.add(sk); const b = sph(.07, M(0xfff3d6, { e: 0xffc070, ei: 2.6 }), 8); b.position.set(Math.sin(a) * 1.75, .06, Math.cos(a) * 1.75); g.add(b); }
  g.add(at(new THREE.Mesh(new THREE.TorusGeometry(1.75, .03, 6, 32), M(0x3e2723)).rotateX(Math.PI / 2), 0, 0, 0)); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; g.add(rod(c, [Math.sin(a) * 1.75, 0, Math.cos(a) * 1.75], [0, 1.0, 0], .012, M(0x3e2723), 4)); } return g; }
const room1 = {
  id: 'rental', name: '스키 하우스 대여실',
  bounds: { type: 'rect', hw: RW - .15, hd: RD - .15 },
  start: { x: -.6, z: -1.2, yaw: .15 },
  backStart: { x: HDOOR, z: -4.6, yaw: Math.PI },
  bg: 0x161c34, exposure: 1.18, models: ['samoyed', 'snowcat', 'snowman'], decoys: ['skis', 'backdoor', 'lost', 'clock', 'sofa'],
  intro: '탕! 바람에 직원 뒷문이 닫히며 철컥, 잠겼어요. 유리문 밖, 멈춰 선 리프트 의자에 우리 반 친구들이 매달려 있어요. 그리고 눈밭에… 커다란 둥근 발자국이!',
  hints: [
    '북쪽 <b>유리문</b> 비밀번호는 계산대의 <b>직원 쪽지</b>가 알려 줘요. 서쪽 <b>폴 꽂이</b>에서는 계산대의 <b>대여 카드</b>를 보고 내 폴을 골라요. 동쪽 <b>과학 놀이터</b>의 열 이야기는 이 방의 벽난로·코코아·유리창에서 찾아요.',
    '폴 길이 = 키 × 0.7 → 145 × 0.7 = 101.5 → 가장 가까운 길이를 골라요. 열: 위로 올라가며 → 대류, 물질을 따라 → 전도, 막아 줌 → 단열. 부츠 상자 그림은 접었을 때 <b>한 칸 건너</b> 있는 면끼리 마주 봐요(가운데 줄 세로 넷: ▲·★·7·4).',
    '폴: <b>100 cm</b>. 열 탐정: 벽난로 <b>대류</b> · 숟가락 <b>전도</b> · 두 겹 유리 <b>단열</b>. 유리문: ★↔4, ●↔1, ▲↔7 → <b>417</b>. 폴과 자석은 꼭 챙겨서 <b>합쳐 두면</b> 밖에서 쓸모가 있어요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3311;
    const r = { P, camR: c.camera, fires: [] }; const S = new THREE.Group();
    r.hemi = new THREE.HemisphereLight(0x8ea6dc, 0x3a3040, .7); P.add(r.hemi); P.add(new THREE.AmbientLight(0x6b6a88, .38));
    const moon = new THREE.DirectionalLight(0x9fb6ff, .55); moon.position.set(-10, 20, -30); P.add(moon);
    for (const x of [-5, 4.5]) { const pl = new THREE.PointLight(0xffc887, 9, 13, 1.4); pl.position.set(x, 3.6, .3); P.add(pl); }
    const fl = new THREE.PointLight(0xff8a3a, 6, 9, 1.5); fl.position.set(9.8, 1.2, -.0); P.add(fl); r.fireL = fl;
    /* 바깥: 하늘·광장·리프트 */
    r.sky = skyGroup(c); P.add(r.sky); skyDawn(r.sky, 0, -6);
    const W = plaza(c, { booth: true }); W.g.position.set(-HOUSE.x, -.06, -HOUSE.z); P.add(W.g); r.W = W;
    r.snow = snowFall(c, 900, 16, 14); P.add(r.snow);
    /* 바닥·벽·천장 */
    const floorM = M(0xffffff, { r: .85, map: plankTex(c, [6, 3], [150, 106, 70]) }); const fl0 = new THREE.Mesh(new THREE.PlaneGeometry(RW * 2, RD * 2), floorM); fl0.rotation.x = -Math.PI / 2; S.add(fl0);
    const wallM = M(0xffffff, { r: .9, map: plankTex(c, [5, 2], [138, 92, 60]) }); const wallM2 = M(0xffffff, { r: .9, map: plankTex(c, [3, 2], [138, 92, 60]) });
    S.add(at(box(RW * 2, RH, .2, wallM), 0, RH / 2, RD + .1)); S.add(at(box(.2, RH, RD * 2, wallM2), -RW - .1, RH / 2, 0)); S.add(at(box(.2, RH, RD * 2, wallM2), RW + .1, RH / 2, 0));
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(RW * 2, RD * 2), M(0xffffff, { r: .9, map: plankTex(c, [6, 3], [110, 74, 48]) })); ceil.rotation.x = Math.PI / 2; ceil.position.y = RH; S.add(ceil);
    for (let i = 0; i < 9; i++) S.add(at(box(.24, .3, RD * 2, M(0x4e342e)), -RW + 1.2 + i * 2.6, RH - .15, 0)); S.add(at(box(RW * 2, .34, .3, M(0x4e342e)), 0, RH - .2, 0));
    /* 북쪽 통유리 */
    const glassM = M(0xa8c8f0, { t: true, op: .1, r: .05, m: .1 }); const frm = M(0x3e2723, { r: .7 });
    S.add(at(box(RW * 2, .3, .2, frm), 0, .15, -RD)); S.add(at(box(RW * 2, RH - 3.7, .2, wallM), 0, 3.7 + (RH - 3.7) / 2, -RD));
    for (const [x, w] of HGL) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, 3.4), glassM); p.position.set(x, 2.0, -RD); P.add(p); }
    for (const x of [-10.6, -7.5, -4.3, -1.1, 2.05, 4.3, 6.7, 8.5, 10.65]) S.add(at(box(.14, 3.6, .2, frm), x, 1.95, -RD)); S.add(at(box(RW * 2, .12, .2, frm), 0, 3.72, -RD));
    /* 유리문(두 짝) + 번호판 */
    { const g = new THREE.Group(); g.position.set(HDOOR, 0, -RD); P.add(g); for (const s of [-1, 1]) { const lf = new THREE.Group(); lf.position.set(s * 1.2, 0, 0); g.add(lf); const pn = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 2.6), glassM); pn.position.set(-s * .6, 1.35, .02); lf.add(pn); lf.add(at(box(1.2, .1, .1, frm), -s * .6, .05, 0)); lf.add(at(box(1.2, .1, .1, frm), -s * .6, 2.65, 0)); lf.add(at(box(.08, 2.7, .1, frm), -s * 1.17, 1.35, 0)); lf.add(at(box(.04, .9, .04, M(0xb0bec5, { m: .8, r: .3 })), -s * 1.05, 1.15, .1)); r['leaf' + s] = lf; }
      const kp = new THREE.Group(); kp.position.set(1.45, 1.3, .12); g.add(kp); kp.add(at(box(.24, .34, .05, M(0x263238)), 0, 0, 0)); const ks = screen(c, .18, .07, 64, 26, (q, w, h) => { q.fillStyle = '#0a2a12'; q.fillRect(0, 0, w, h); TXT(q, '* * *', w / 2, h / 2 + 1, 16, '#69f0ae'); }); ks.position.set(0, .1, .03); kp.add(ks); for (let i = 0; i < 9; i++) kp.add(at(box(.04, .035, .02, M(0xcfd8dc)), -.06 + (i % 3) * .06, .02 - Math.floor(i / 3) * .05, .03)); r.keypadSc = ks;
      const lb = label(c, 1.3, .24, '🔒 비밀번호', '#263238', '#ffffff', 22); lb.position.set(1.45, 1.62, .13); g.add(lb);
      hit(c, g, 2.6, 2.7, .3, 0, 1.35, 0); obj('door', g, [HDOOR, -4.6], '유리문(비밀번호)', 2.2); }
    /* 창 보기(가운데 유리) */
    { const g = new THREE.Group(); g.position.set(-2.7, 0, -RD + .05); P.add(g); const st = label(c, .5, .22, '복층 유리', '#e3f2fd', '#1565c0', 18); st.position.set(1.0, .7, .03); g.add(st); hit(c, g, 2.6, 3.0, .2, 0, 1.9, 0); obj('window', g, [-2.7, -4.6], '통유리 밖', 2.3); }
    /* ---- 서쪽: 스키 걸이 ---- */
    { const g = new THREE.Group(); g.position.set(-RW + .25, 0, 0); P.add(g); g.add(at(box(.1, .1, 6.4, M(0x5d4037)), .15, .35, .4)); g.add(at(box(.1, .1, 6.4, M(0x5d4037)), .15, 1.55, .4)); const cols = ['#e53935', '#1e88e5', '#fdd835', '#43a047', '#8e24aa', '#ff7043', '#00acc1', '#f5f5f5'];
      for (let i = 0; i < 22; i++) { const sk = new THREE.Mesh(new THREE.BoxGeometry(.03, 1.65, .09), M(0xffffff, { map: skiTex(c, cols[i % 8], i % 3 ? '#212121' : '#ffffff'), r: .5 })); sk.position.set(.22 + (i % 2) * .05, .86, -2.6 + Math.floor(i / 2) * .55 + (i % 2) * .1); sk.rotation.z = .12; sk.rotation.y = Math.PI / 2; g.add(sk); }
      const lb = label(c, 2.6, .4, '대여 스키 · 보드', '#3e2723', '#ffe0b2', 24); lb.position.set(.13, 2.3, .4); lb.rotation.y = Math.PI / 2; g.add(lb); col(-RW + .5, -2.0, .6); col(-RW + .5, 0, .6); col(-RW + .5, 2.0, .6); col(-RW + .5, 3.4, .6); obj('skis', g, [-9.2, .6], '대여 스키 걸이', 2.2); }
    /* ---- 북서쪽: 폴 꽂이 ---- */
    { const g = new THREE.Group(); g.position.set(-9.7, 0, -4.5); g.rotation.y = .5; P.add(g); g.add(at(box(1.9, .5, .55, M(0x8d6e63, { r: .8 })), 0, .25, 0)); g.add(at(box(1.9, .05, .55, M(0x4e342e)), 0, .52, 0));
      POLES.forEach((cm, i) => { const x = -.76 + i * .38; for (let j = 0; j < 4; j++) { const L = cm / 100; const pg = new THREE.Group(); pg.position.set(x + (j % 2 - .5) * .1, .1, (Math.floor(j / 2) - .5) * .16); pg.rotation.z = (j % 2 - .5) * .12; g.add(pg); pg.add(at(cyl(.011, .011, L, M(0x90a4ae, { m: .7, r: .3 }), 5), 0, L / 2, 0)); pg.add(at(cyl(.025, .022, .16, M([0xe53935, 0xfb8c00, 0x43a047, 0x1e88e5, 0x8e24aa][i]), 8), 0, L - .06, 0)); }
        const tg = label(c, .3, .16, String(cm), '#fff8e1', '#3e2723', 22); tg.position.set(x, .32, .285); g.add(tg); });
      const sg = screen(c, 1.5, .62, 360, 150, (q, w, h) => { q.fillStyle = '#fff8e1'; q.fillRect(0, 0, w, h); q.strokeStyle = '#6d4c41'; q.lineWidth = 6; q.strokeRect(3, 3, w - 6, h - 6); TXT(q, '내 폴 고르기', w / 2, 34, 30, '#bf360c'); TXT(q, '알맞은 폴 길이 = 키 × 0.7', w / 2, 82, 26, '#3e2723'); TXT(q, '→ 가장 가까운 길이(cm)', w / 2, 122, 24, '#3e2723'); }); sg.position.set(0, 1.85, -.1); g.add(sg); g.add(at(box(.06, 1.6, .06, M(0x4e342e)), 0, .8, -.15));
      col(-9.7, -4.5, 1.0); obj('poles', g, [-8.3, -3.3], '폴 꽂이', 2.0); }
    /* ---- 가운데: 대여 계산대 ---- */
    { const g = new THREE.Group(); g.position.set(-1.5, 0, 1.4); P.add(g); g.add(at(box(6.2, 1.0, .8, M(0xffffff, { r: .8, map: plankTex(c, [3, 1], [120, 80, 52]) })), 0, .5, 0)); g.add(at(box(6.4, .06, .95, M(0x3e2723)), 0, 1.03, 0));
      const lb = label(c, 2.6, .36, '장비 대여 · RENTAL', '#3e2723', '#ffe0b2', 26); lb.position.set(0, .7, -.41); lb.rotation.y = Math.PI; g.add(lb); const lb2 = lb.clone(); lb2.rotation.y = 0; lb2.position.z = .41; void lb2;
      /* 모니터·쪽지 */ const mon = new THREE.Group(); mon.position.set(1.9, 1.06, .05); g.add(mon); mon.add(at(box(.08, .3, .08, M(0x263238)), 0, .15, 0)); mon.add(at(box(.7, .45, .05, M(0x212121)), 0, .5, 0)); const ms = screen(c, .64, .39, 256, 156, (q, w, h) => { q.fillStyle = '#1a0d0d'; q.fillRect(0, 0, w, h); TXT(q, '리프트', w / 2, 30, 26, '#ffcdd2'); TXT(q, '운행 중지', w / 2, 76, 40, '#ff5252'); TXT(q, '06:55', w / 2, 122, 30, '#ffcdd2'); }); ms.position.set(0, .5, -.03); ms.rotation.y = Math.PI; mon.add(ms); r.monSc = ms;
      const note = new THREE.Mesh(new THREE.PlaneGeometry(.16, .16), M(0xfff176, { e: 0x5c5400, ei: .15 })); note.position.set(.26, .64, -.06); note.rotation.y = Math.PI; note.rotation.z = .1; mon.add(note);
      /* 대여 카드·종 */ const card = new THREE.Mesh(new THREE.PlaneGeometry(.22, .14), M(0xffffff, { map: c.ctex(128, 80, (q, w, h) => { q.fillStyle = '#ffffff'; q.fillRect(0, 0, w, h); q.fillStyle = '#1565c0'; q.fillRect(0, 0, w, 18); TXT(q, '대여 카드', w / 2, 10, 13, '#fff'); TXT(q, '키 145', w / 2, 46, 18, '#212121'); }) })); card.rotation.x = -Math.PI / 2; card.rotation.z = Math.PI; card.position.set(-1.5, 1.065, -.15); g.add(card);
      g.add(at(sph(.06, M(0xffc107, { m: .7, r: .3 }), 10), -.4, 1.1, -.1)); g.add(at(cyl(.07, .07, .02, M(0x212121), 10), -.4, 1.065, -.1));
      for (let i = 0; i < 4; i++) g.add(at(box(.18, .06, .28, M([0xe53935, 0x1e88e5, 0x43a047, 0xfdd835][i], { r: .9 })), -2.6 + i * .22, 1.09, .2));
      /* 직원 의자 */ g.add(at(cyl(.22, .22, .06, M(0x5d4037), 12), .6, .65, .9)); g.add(at(cyl(.03, .03, .6, M(0x37474f), 6), .6, .33, .9));
      for (let x = -2.8; x <= 2.81; x += 1.4) col(-1.5 + x, 1.4, .62);
      const cg = new THREE.Group(); cg.position.set(-3.0, 0, 1.25); P.add(cg); hit(c, cg, .6, .3, .5, 0, 1.1, 0); obj('card', cg, [-3.0, .05], '대여 카드', 1.8);
      const mg = new THREE.Group(); mg.position.set(.4, 0, 1.25); P.add(mg); hit(c, mg, .9, .8, .5, 0, 1.45, 0); obj('memo', mg, [.4, .05], '모니터와 노란 쪽지', 1.8); }
    /* ---- 남서쪽: 부츠 진열대 + 부츠 상자 ---- */
    { const g = new THREE.Group(); g.position.set(-8.2, 0, RD - .35); P.add(g); for (let i = 0; i < 4; i++) g.add(at(box(4.4, .05, .5, M(0x6d4c41)), 0, .35 + i * .5, 0)); for (const x of [-2.2, 2.2]) g.add(at(box(.06, 2.2, .5, M(0x4e342e)), x, 1.1, 0));
      const bc = [0x263238, 0xe53935, 0x1e88e5, 0xfdd835, 0xeceff1, 0x43a047]; for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) { const x = -1.95 + j * .6; for (const s of [-1, 1]) { const bt = new THREE.Group(); bt.position.set(x + s * .1, .38 + i * .5, 0); g.add(bt); const m = M(bc[(i * 3 + j) % 6], { r: .5 }); bt.add(at(box(.13, .26, .14, m), 0, .13, -.04)); bt.add(at(box(.13, .08, .3, m), 0, .04, .02)); } }
      const lb = label(c, 2.2, .36, '부츠 · 헬멧', '#3e2723', '#ffe0b2', 24); lb.position.set(0, 2.45, .05); g.add(lb); col(-8.2, RD - .35, .6); col(-6.6, RD - .35, .6); col(-9.8, RD - .35, .6); }
    { const g = new THREE.Group(); g.position.set(-8.0, 0, 3.6); g.rotation.y = 2.59; P.add(g); g.add(at(box(.9, .75, .9, M(0x5d4037, { r: .8 })), 0, .375, 0));
      const face = (t, col2) => M(0xffffff, { map: c.ctex(128, 96, (q, w, h) => { q.fillStyle = '#ff8f00'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffe0b2'; q.fillRect(6, 6, w - 12, h - 12); TXT(q, t, w / 2, h / 2 + 4, 56, col2); }) }); const plain = M(0xffe0b2, { r: .8 });
      const bx = new THREE.Mesh(new THREE.BoxGeometry(.66, .46, .5), [plain, face('●', '#1e88e5'), face('▲', '#e53935'), plain, face('★', '#f9a825'), plain]); bx.position.set(0, .98, 0); g.add(bx);
      const cd = screen(c, .5, .36, 160, 116, (q, w, h) => { q.fillStyle = '#fffde7'; q.fillRect(0, 0, w, h); TXT(q, '부츠 상자', w / 2, 22, 20, '#bf360c'); TXT(q, '수수께끼', w / 2, 50, 20, '#bf360c'); q.strokeStyle = '#6d4c41'; q.lineWidth = 2; [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]].forEach(([x, y]) => q.strokeRect(56 + x * 14, 62 + y * 12, 14, 12)); }); cd.position.set(.0, .62, .46); cd.rotation.x = -.3; g.add(cd);
      col(-8.0, 3.6, .7); obj('bootbox', g, [-7.2, 2.3], '부츠 상자 수수께끼', 1.9); }
    /* ---- 남쪽 벽: 뒷문·신문·시계·안내도·포스터 ---- */
    { const g = new THREE.Group(); g.position.set(-3.4, 0, RD - .02); P.add(g); g.add(at(box(1.2, 2.3, .08, M(0x8d6e63, { r: .7 })), 0, 1.15, -.04)); g.add(at(box(1.0, .06, .06, M(0xb0bec5, { m: .8 })), 0, 1.05, -.12)); const lb = label(c, .9, .2, '직원 전용', '#c62828', '#ffffff', 20); lb.position.set(0, 1.8, -.1); lb.rotation.y = Math.PI; g.add(lb); g.add(at(box(1.4, .12, .12, M(0x3e2723)), 0, 2.36, -.05)); obj('backdoor', g, [-3.4, 4.6], '직원 뒷문', 2.0); }
    { const g = new THREE.Group(); g.position.set(-.7, 1.75, RD - .04); g.rotation.y = Math.PI; P.add(g); const np = frameBox(c, 1.2, .9, c.ctex(256, 192, (q, w, h) => { q.fillStyle = '#efe6cf'; q.fillRect(0, 0, w, h); TXT(q, '하늘봉에 ‘눈털보’', w / 2, 24, 24, '#212121'); TXT(q, '나타났다?!', w / 2, 52, 24, '#212121'); q.fillStyle = '#8d8a80'; q.fillRect(20, 72, 110, 104); q.fillStyle = 'rgba(250,250,250,.85)'; q.beginPath(); q.ellipse(70, 120, 26, 40, 0, 0, 7); q.fill(); q.beginPath(); q.ellipse(70, 152, 34, 10, 0, 0, 7); q.fill(); q.beginPath(); q.ellipse(104, 156, 14, 10, 0, 0, 7); q.fill(); q.fillStyle = 'rgba(60,60,60,.5)'; for (let i = 0; i < 7; i++) q.fillRect(142, 78 + i * 14, 96, 5); }), 0x3e2723); g.add(np);
      const ph = frameBox(c, .7, .5, c.ctex(160, 112, (q, w, h) => { q.fillStyle = '#a1887f'; q.fillRect(0, 0, w, h); q.fillStyle = '#eceff1'; q.beginPath(); q.moveTo(0, h); q.lineTo(w * .5, 20); q.lineTo(w, h); q.fill(); q.strokeStyle = '#37474f'; q.lineWidth = 2; q.beginPath(); q.moveTo(20, 100); q.lineTo(140, 30); q.stroke(); TXT(q, '1983 리프트 개통', w / 2, 100, 14, '#3e2723'); }), 0x3e2723); ph.position.set(-1.1, -.15, 0); g.add(ph);
      obj('history', g, [-.7, 4.4], '오래된 신문 액자', 2.0); }
    { const g = new THREE.Group(); g.position.set(1.5, 3.15, RD - .05); g.rotation.y = Math.PI; P.add(g); g.add(at(cyl(.32, .32, .06, M(0x3e2723), 24).rotateX(Math.PI / 2), 0, 0, -.02)); const fc = screen(c, .56, .56, 160, 160, (q, w, h) => { q.fillStyle = '#fffaf0'; q.beginPath(); q.arc(80, 80, 78, 0, 7); q.fill(); q.fillStyle = '#3e2723'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; q.fillRect(80 + Math.sin(a) * 64 - 3, 80 - Math.cos(a) * 64 - 3, 6, 6); } q.strokeStyle = '#212121'; q.lineCap = 'round'; q.lineWidth = 7; q.beginPath(); q.moveTo(80, 80); const ah = (7 + 5 / 60) / 12 * Math.PI * 2; q.lineTo(80 + Math.sin(ah) * 36, 80 - Math.cos(ah) * 36); q.stroke(); q.lineWidth = 4; q.beginPath(); q.moveTo(80, 80); const am = 5 / 60 * Math.PI * 2; q.lineTo(80 + Math.sin(am) * 58, 80 - Math.cos(am) * 58); q.stroke(); }); fc.position.z = .02; g.add(fc); obj('clock', g, [1.5, 4.4], '벽시계', 3.0); }
    { const g = new THREE.Group(); g.position.set(3.9, 1.9, RD - .05); g.rotation.y = Math.PI; P.add(g); const tm = frameBox(c, 2.5, 1.55, c.ctex(512, 320, (q, w, h) => { q.fillStyle = '#e3f2fd'; q.fillRect(0, 0, w, h); q.fillStyle = '#fafafa'; q.beginPath(); q.moveTo(0, h); q.lineTo(170, 170); q.lineTo(290, 50); q.lineTo(340, 40); q.lineTo(430, 100); q.lineTo(w, 80); q.lineTo(w, h); q.fill(); q.strokeStyle = '#90a4ae'; q.lineWidth = 2; q.stroke(); q.strokeStyle = '#1565c0'; q.lineWidth = 5; q.beginPath(); q.moveTo(100, 280); q.lineTo(330, 58); q.stroke(); for (let i = 1; i <= 7; i++) { q.fillStyle = '#455a64'; q.fillRect(100 + i * 28.7 - 4, 280 - i * 27.7 + 4, 8, 18); } q.fillStyle = '#e53935'; q.beginPath(); q.arc(330, 58, 10, 0, 7); q.fill(); TXT(q, '하늘봉 2번 리프트', 140, 30, 28, '#0d47a1'); TXT(q, '1,800 m', 260, 170, 30, '#c62828'); TXT(q, '해맞이 전망대', 420, 30, 22, '#c62828'); TXT(q, '베이스 광장', 110, 304, 20, '#0d47a1'); }), 0x1565c0); g.add(tm); obj('trailmap', g, [3.9, 4.2], '스키장 안내도', 2.2); }
    { const g = new THREE.Group(); g.position.set(6.7, 1.75, RD - .05); g.rotation.y = Math.PI; P.add(g); const pm = frameBox(c, 1.0, 1.4, c.ctex(200, 280, (q, w, h) => { const gr = q.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a237e'); gr.addColorStop(.6, '#ff8a65'); gr.addColorStop(1, '#ffe0b2'); q.fillStyle = gr; q.fillRect(0, 0, w, h); q.fillStyle = '#ffd54f'; q.beginPath(); q.arc(w / 2, h * .62, 38, Math.PI, 0); q.fill(); q.fillStyle = '#37474f'; q.beginPath(); q.moveTo(0, h * .66); q.lineTo(60, h * .56); q.lineTo(120, h * .64); q.lineTo(w, h * .55); q.lineTo(w, h); q.lineTo(0, h); q.fill(); TXT(q, '2027 새해', w / 2, 34, 28, '#ffffff'); TXT(q, '해맞이 특별 운행', w / 2, 66, 22, '#ffe082'); TXT(q, '해돋이 7:38', w / 2, 232, 26, '#3e2723'); TXT(q, '3분 전 도착!', w / 2, 262, 20, '#c62828'); }), 0xffffff); g.add(pm); obj('poster', g, [6.7, 4.4], '해맞이 포스터', 2.0); }
    { const g = new THREE.Group(); g.position.set(9.9, 0, 5.1); P.add(g); g.add(at(box(1.0, .7, .7, M(0x1565c0, { r: .6 })), 0, .35, 0)); const lb = label(c, .9, .18, '잃어버린 물건', '#ffffff', '#1565c0', 18); lb.position.set(0, .55, -.36); lb.rotation.y = Math.PI; g.add(lb); for (let i = 0; i < 5; i++) g.add(at(sph(.1, M([0xe53935, 0xfdd835, 0x43a047, 0x8e24aa, 0xff7043][i], { r: 1 }), 8), -.3 + i * .15, .72, (i % 2) * .15 - .05)); col(9.9, 5.1, .65); obj('lost', g, [9.0, 3.9], '잃어버린 물건 상자', 1.8); }
    /* ---- 동쪽: 벽난로·소파·코코아 ---- */
    { const g = new THREE.Group(); g.position.set(RW - .2, 0, 0); P.add(g); const st = M(0x8d8a86, { r: .95, map: noiseTex(c, [2, 2], [140, 136, 130]) }); g.add(at(box(.8, 2.3, 2.8, st), -.2, 1.15, 0)); g.add(at(box(.6, RH - 2.3, 1.4, st), -.1, 2.3 + (RH - 2.3) / 2, 0)); g.add(at(box(.1, .9, 1.3, M(0x1a1210)), -.61, .75, 0)); g.add(at(box(1.0, .1, 3.0, M(0x4e342e)), -.3, 2.32, 0));
      for (let i = 0; i < 3; i++) { const lg = cyl(.08, .08, .9, M(0x5d4037), 8); lg.rotation.x = Math.PI / 2; lg.rotation.y = (i - 1) * .3; lg.position.set(-.45, .4 + (i === 1 ? .1 : 0), 0); g.add(lg); }
      for (let i = 0; i < 3; i++) { const f = sprite(c, glowTex(c, '255,150,60'), .7 - i * .12, .85, true); f.position.set(-.5, .62 + i * .14, (i - 1) * .22); g.add(f); r.fires.push(f); }
      const lb = new THREE.Group(); lb.position.set(-.72, 2.6, 0); lb.rotation.y = -Math.PI / 2; g.add(lb); for (let i = 0; i < 3; i++) { const pk = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 8), M([0xe53935, 0x1e88e5, 0xfdd835][i], { r: .7 })); pk.scale.set(1, 1.15, .8); pk.position.set(-.5 + i * .5, 0, 0); lb.add(pk); }
      col(RW - .4, -1.0, .6); col(RW - .4, 0, .6); col(RW - .4, 1.0, .6); obj('fire', g, [9.6, 1.9], '벽난로', 2.4); }
    { const g = new THREE.Group(); g.position.set(7.1, 0, 0); g.rotation.y = -Math.PI / 2; P.add(g); const sm2 = M(0xb71c1c, { r: .9, map: c.ctex(64, 64, (q, w, h) => { q.fillStyle = '#b71c1c'; q.fillRect(0, 0, w, h); q.fillStyle = 'rgba(0,0,0,.25)'; q.fillRect(0, 20, w, 8); q.fillRect(20, 0, 8, h); q.fillStyle = 'rgba(255,235,59,.3)'; q.fillRect(0, 44, w, 3); q.fillRect(44, 0, 3, h); }, [3, 1]) }); g.add(at(box(2.4, .45, .9, sm2), 0, .3, 0)); g.add(at(box(2.4, .6, .2, sm2), 0, .75, -.38)); for (const s of [-1, 1]) g.add(at(box(.2, .62, .9, sm2), s * 1.2, .45, 0)); col(7.1, -.7, .6); col(7.1, .7, .6); obj('sofa', g, [6.2, 1.8], '빨간 소파', 2.0); }
    { const g = new THREE.Group(); g.position.set(8.6, 0, .2); P.add(g); g.add(at(cyl(.45, .45, .06, M(0x6d4c41), 18), 0, .45, 0)); g.add(at(cyl(.06, .08, .42, M(0x4e342e), 8), 0, .21, 0)); g.add(at(cyl(.06, .05, .12, M(0xfafafa), 14), 0, .54, 0)); g.add(at(cyl(.055, .055, .01, M(0x5d3a1a), 14), 0, .595, 0)); const sp = at(box(.012, .2, .02, M(0xcfd8dc, { m: .9, r: .25 })), .02, .64, 0); sp.rotation.z = -.25; g.add(sp);
      const stm = sprite(c, glowTex(c, '255,255,255'), .25, .25); stm.position.set(0, .75, 0); g.add(stm); r.steam = stm; col(8.6, .2, .55); obj('cocoa', g, [8.3, 1.75], '코코아 컵', 1.8); }
    /* ---- 북동쪽: 겨울 과학 놀이터 ---- */
    { const g = new THREE.Group(); g.position.set(8.9, 0, -3.7); g.rotation.y = .25; P.add(g); g.add(at(box(1.8, .06, .85, M(0x80deea, { r: .6 })), 0, .72, 0)); for (const s of [-1, 1]) for (const t of [-1, 1]) g.add(at(box(.06, .7, .06, M(0xffffff)), s * .8, .35, t * .36));
      const bd = screen(c, 1.3, .9, 300, 208, (q, w, h) => { q.fillStyle = '#e0f7fa'; q.fillRect(0, 0, w, h); q.strokeStyle = '#00838f'; q.lineWidth = 6; q.strokeRect(3, 3, w - 6, h - 6); TXT(q, '겨울 과학 놀이터', w / 2, 30, 26, '#006064'); TXT(q, '🔍 열 탐정', w / 2, 72, 32, '#bf360c'); TXT(q, '전도 · 대류 · 단열', w / 2, 116, 24, '#37474f'); TXT(q, '이 방에서 열 이야기', w / 2, 154, 20, '#00695c'); TXT(q, '3개를 찾아요!', w / 2, 182, 20, '#00695c'); }); bd.position.set(0, 1.25, -.3); bd.rotation.x = -.12; g.add(bd); g.add(at(box(1.36, .96, .04, M(0x006064)), 0, 1.25, -.34));
      const fb = new THREE.Group(); fb.position.set(.45, .76, .15); g.add(fb); fb.add(at(box(.5, .2, .34, M(0x1e88e5, { r: .5 })), 0, .1, 0)); const lid = new THREE.Group(); lid.position.set(0, .2, -.17); fb.add(lid); lid.add(at(box(.52, .03, .36, M(0x1565c0)), 0, .015, .17)); r.fishLid = lid; const fl2 = label(c, .46, .1, '자석 낚시', '#1565c0', '#ffffff', 16); fl2.position.set(0, .1, .175); fb.add(fl2);
      for (let i = 0; i < 4; i++) { const fish = new THREE.Mesh(new THREE.PlaneGeometry(.12, .06), M([0xff7043, 0xfdd835, 0x66bb6a, 0xab47bc][i], { side: THREE.DoubleSide })); fish.rotation.x = -Math.PI / 2; fish.position.set(-.55 + i * .14, .755, .2 + (i % 2) * .08); g.add(fish); }
      col(8.9, -3.7, .95); obj('science', g, [8.6, -2.3], '겨울 과학 놀이터', 2.0); }
    /* 샹들리에 */ for (const x of [-5, 4.5]) { const ch = chandelier(c); ch.position.set(x, RH - 1.0, .3); S.add(ch); }
    /* 깔개 */ { const rg = new THREE.Mesh(new THREE.CircleGeometry(1.8, 28), M(0xffffff, { r: 1, map: c.ctex(128, 128, (q, w, h) => { q.fillStyle = '#5d4037'; q.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { q.strokeStyle = ['#ffcc80', '#d84315', '#fff3e0'][i % 3]; q.lineWidth = 5; q.beginPath(); q.arc(64, 64, 60 - i * 9, 0, 7); q.stroke(); } }) })); rg.rotation.x = -Math.PI / 2; rg.position.set(8.4, .012, .1); S.add(rg); }
    P.add(flatten(c, S));
    r.fade = fader(c); P.add(r.fade);
    return r;
  },
  objects: {
    door(a, sel) { if (sel) return a.wrongItem(); if (a.flag('r1open')) { a.goRoom(1); return; }
      a.lock({ type: 'number', title: '🔒 유리문 비밀번호', intro: `<p>유리문 손잡이 옆에 숫자 번호판이 있어요. 세 자리 비밀번호를 누르면 문이 열려요.</p><div class="paper" style="font-size:15px">“유리문 비밀번호는 <b>부츠 상자 수수께끼의 답</b>” — 털보</div>`, placeholder: '세 자리 수', max: 3, answer: ['417'],
        wrong: v => { const s = String(v).trim(); if (s === '714') return '거꾸로 썼어요! ★ → ● → ▲ 차례대로예요.'; if (s === '471' || s === '147' || s === '174' || s === '741') return '수는 맞게 찾았는데 차례가 달라요. ★과 마주 보는 면부터!'; if (/^[0-9]{3}$/.test(s) && s.includes('7') && s.includes('1') && !s.includes('4')) return '★과 마주 보는 면을 다시 찾아봐요. 세로로 이어진 네 칸은 한 칸 건너 마주 봐요.'; return null; },
        no: '부츠 상자 그림을 머릿속으로 접어 봐요. 접었을 때 서로 닿지 않고 마주 보는 면을 찾아요.', ok: '삐리릭— 딸깍! 유리문이 열렸어요. 찬 바람이 휙 들어와요!',
        onSolve: () => { a.setFlag('r1open'); a.done('bootbox'); a.done('memo'); setTimeout(() => a.goRoom(1), 1200); } }); },
    window(a) { a.done('window'); a.look('🪟 통유리 밖', R1H.window(), 'n1_window'); },
    poles(a, sel) { if (sel) return a.wrongItem(); if (a.flag('gotPole')) return a.toast('내 폴(100 cm)은 이미 챙겼어요.', 1500);
      a.lock({ type: 'pick', title: '🎿 내 폴 고르기', intro: '<p>폴 꽂이 팻말: <b>알맞은 폴 길이 = 키 × 0.7</b>, 계산한 길이와 <b>가장 가까운</b> 폴을 골라요. 내 키는… 어디 적혀 있었더라?</p>', items: POLES.map((cm, i) => ({ k: 'p' + cm, n: cm + ' cm', svg: poleSVG(cm, i) })), need: ['p100'],
        no: '키 × 0.7을 소수의 곱셈으로 계산해 봐요. 그 길이와 차이가 가장 작은 폴 하나!', ok: '딱 맞아요! 손잡이를 쥐니 팔꿈치가 직각이 돼요.', onSolve: () => { a.setFlag('gotPole'); a.done('poles'); a.done('card'); a.give('pole', '내 키에 맞는 100 cm 폴이에요. 끝이 뾰족한 쇠 막대!'); } }); },
    card(a) { a.done('card'); a.look('🎫 장비 대여 카드', R1H.card(), 'n1_card'); },
    memo(a) { a.done('memo'); a.look('🖥️ 모니터와 노란 쪽지', R1H.memo(), 'n1_memo'); },
    bootbox(a, sel) { if (sel) return a.wrongItem(); a.done('bootbox'); a.look('🥾 부츠 상자 수수께끼', R1H.bootbox(), 'n1_box'); },
    history(a) { a.done('history'); a.look('📰 1984년 신문', R1H.history(), 'n1_news'); },
    trailmap(a) { a.done('trailmap'); a.look('🗺️ 스키장 안내도', R1H.trailmap(), 'n1_map'); },
    poster(a) { a.done('poster'); a.look('☀️ 해맞이 포스터', R1H.poster(), 'n1_poster'); },
    fire(a) { a.done('fire'); a.look('🔥 벽난로', R1H.fire(), 'n1_fire'); },
    cocoa(a, sel) { if (sel) return a.wrongItem(); a.done('cocoa'); a.look('☕ 코코아 컵', R1H.cocoa(), 'n1_cocoa'); },
    science(a, sel) { if (sel) return a.wrongItem(); if (a.flag('gotMagnet')) return a.toast('자석 낚시 상자는 비었어요. 자석은 내가 챙겼어요!', 1600);
      a.lock({ type: 'match', title: '🔍 열 탐정', intro: R1H.science(), left: HEAT_L, right: ['전도', '대류', '단열'], answer: [1, 0, 2],
        no: '벽난로·코코아·유리창을 다시 살펴봐요. 위로 올라가며? 물질을 따라? 막아 줘서?', ok: '딩동댕! 자석 낚시 상자 뚜껑이 톡 열렸어요.',
        onSolve: () => { a.setFlag('gotMagnet'); a.done('science'); a.done('fire'); a.done('cocoa'); a.done('window'); a.give('magnet', '자석 낚시 놀이의 강한 자석! 쇠붙이가 착 달라붙어요.'); } }); },
    skis(a) { a.toast('형형색색 대여 스키가 줄지어 서 있어요. 오늘 해맞이는 스키 없이 리프트만 타고 올라가요.', 2400); },
    backdoor(a, sel) { if (sel) return a.toast('문이 꽉 잠겼어요. 이 문은 바깥에서만 열 수 있어요.', 1800); a.toast('직원 뒷문은 쾅 닫히면 저절로 잠겨요. 손잡이가 꿈쩍도 안 해요. 나가려면 북쪽 유리문!', 2400); },
    lost(a) { a.toast('짝 잃은 벙어리장갑, 털모자, 고글… 쓸 만한 건 없어요.', 1900); },
    clock(a) { a.toast('벽시계: 7시 5분. 해돋이까지 33분 남았어요!', 2000); },
    sofa(a) { a.toast('폭신한 빨간 소파. 지금은 앉아 있을 때가 아니에요!', 1700); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 0); const C = r.camR;
    if (S.room === 0) { roomView(r, a, 0x1c2446, 30, 240, 260); if (C) { r.sky.position.copy(C.position); snowStep(r.snow, dt, C.position, 1, [-RW, RW, -RD + .05, RD]); } }
    liftTick(dt, a, live); plazaStep(r.W, tt, LIFT.off);
    r.fires.forEach((f, i) => { const k = .75 + .25 * Math.sin(tt * (9 + i * 3)) * Math.sin(tt * (5.3 + i)); f.material.opacity = .6 + .35 * k; f.scale.setScalar((.7 - i * .12) * (.85 + .3 * k)); }); if (r.fireL) r.fireL.intensity = 5 + 1.5 * Math.sin(tt * 11) * Math.sin(tt * 7.3);
    if (r.steam) { r.steam.position.y = .75 + (tt * .2 % .3); r.steam.material.opacity = .25 * (1 - (tt * .2 % .3) / .3); }
    if (r.fishLid) r.fishLid.rotation.x += ((a.flag('gotMagnet') ? -1.6 : 0) - r.fishLid.rotation.x) * Math.min(1, dt * 4);
    const op = a.flag('r1open') ? 1 : 0; for (const s of [-1, 1]) if (r['leaf' + s]) { const lf = r['leaf' + s]; lf.position.x += ((s * 1.2 + s * .9 * op) - lf.position.x) * Math.min(1, dt * 3); }
    if (a.flag('liftOn') && !r.monOk) { r.monOk = 1; redraw(r.monSc.material.map, (q, w, h) => { q.fillStyle = '#0d1a10'; q.fillRect(0, 0, w, h); TXT(q, '리프트', w / 2, 30, 26, '#c8e6c9'); TXT(q, '운행 중', w / 2, 76, 40, '#69f0ae'); TXT(q, '3.0 m/초', w / 2, 122, 30, '#c8e6c9'); }); }
  },
};
/* ===================== 방 2: 베이스 광장 (세계 좌표 그대로, 북쪽 −z = 슬로프·리프트) ===================== */
const GRATE = { x: 1.0, z: -5.8 };
const HUTDOOR = { x: HUT.x + 2.6 + .2, z: HUT.z + .6 };
const ODDS = [['e1', '해가 서쪽에서 뜨기', '🌄'], ['e2', '주머니에서 빨간 공', '🔴'], ['e3', '동전의 그림 면', '🪙'], ['e4', '주머니에서 파란 공', '🔵'], ['e5', '12월 31일 다음 날 1월 1일', '📅']];
const ODDS_SVG = () => SV('0 0 360 92', 330, `<line x1="45" y1="40" x2="315" y2="40" stroke="#37474f" stroke-width="4"/>${[0, .25, .5, .75, 1].map((p, i) => `<line x1="${45 + p * 270}" y1="30" x2="${45 + p * 270}" y2="50" stroke="#37474f" stroke-width="3"/><text x="${45 + p * 270}" y="${i % 2 ? 76 : 20}" text-anchor="middle" font-size="12" fill="#263238" ${JUA}>${['불가능하다', '~아닐 것 같다', '반반이다', '~일 것 같다', '확실하다'][i]}</text>`).join('')}<text x="45" y="64" text-anchor="middle" font-size="11" fill="#78909c">0</text><text x="180" y="64" text-anchor="middle" font-size="11" fill="#78909c">1/2</text><text x="315" y="64" text-anchor="middle" font-size="11" fill="#78909c">1</text>`);
const SAFE_QS = [
  ['타는 곳 노란 선에 섰어요. 의자가 뒤에서 다가올 때는?', ['의자 쪽으로 달려가 먼저 잡는다', '뒤를 돌아보며 기다리다가, 의자가 무릎 뒤에 닿으면 앉는다', '의자에 뛰어 올라탄다'], 1],
  ['의자에 앉자마자 할 일은?', ['안전바를 내리고 등을 깊숙이 기댄다', '일어서서 사진을 찍는다', '의자를 그네처럼 흔든다'], 0],
  ['올라가다가 장갑을 떨어뜨렸어요!', ['손을 쭉 뻗어 잡는다', '안전바를 올리고 뛰어내린다', '그대로 두고, 내린 뒤 직원에게 알린다'], 2],
];
const R2H = {
  monster: () => `<p>운전실 창에 <b>하얀 털북숭이</b>가 딱 붙어 있어요! 까만 눈 두 개가 나를 빤히 봐요. 숨을 쉴 때마다 유리가 뿌옇게 흐려지고… 창을 <b>쿵쿵</b> 두드려요.</p><p>문은 단단히 잠겨 있어요. 이게 바로 전설의 <b>눈털보</b>?! 😱</p>`,
  prints: () => `<p>눈밭에 <b>사람 발보다 서너 배 큰 둥근 발자국</b>이 찍혀 있어요. 발자국 안에 <b>그물 같은 격자무늬</b>가 있어요.</p><p>발자국은 서쪽 <b>구조대 오두막</b>에서 나와 리프트 <b>타는 곳 앞</b>을 지나, 리프트 줄 아래 슬로프를 따라 <b>산 위로</b> 이어져요. 발가락 자국은… 없어요.</p>`,
  boots: () => `<p>이쪽엔 평범한 <b>어른 신발 자국</b>이 있어요(280 mm쯤). 운전실 문 앞에서 나와 광장을 가로질러 서쪽 <b>구조대 오두막</b>으로 들어갔어요.</p><p class="small">오두막에서 다시 나온 신발 자국은 없어요. 대신 그 자리에서 커다란 둥근 발자국이 시작돼요!</p>`,
  rack: () => `<p>오두막 벽에 걸린 <b>설피 걸이</b>. 나무 테에 끈을 그물처럼 엮은 커다란 눈신이에요. 신발에 묶으면 깊은 눈에 빠지지 않는대요.</p><p>고리 <b>세 개</b> 중 두 개에만 설피가 걸려 있고, <b>한 켤레가 비었어요</b>. 걸이 밑 눈 위에 둥근 격자무늬 자국이 꾹!</p>`,
  grate: (has) => has ? '<p>배수구 격자 아래는 이제 녹은 눈물만 졸졸 흘러요.</p>' : `<p>타는 곳 앞 바닥의 <b>배수구 쇠 격자</b>. 틈 사이로 들여다보니 40 cm쯤 아래에 <b>열쇠고리</b>가 반짝여요. 꼬리표에 ‘<b>운전실</b>’!</p><p>격자는 바닥에 단단히 박혀 있고, 틈이 좁아서 손가락도 안 들어가요. 쇠로 된 열쇠를 <b>긴 막대로 끌어 올릴</b> 방법이 없을까요?</p>`,
  sign: () => `<div class="paper" style="font-size:16px;background:#e3f2fd">🚡 <b>어린이 혼자 탈 때 꼭 읽어요</b><br>· 주황색 <b>바람막이 덮개</b>는 <b>4번째 의자마다</b> 달려 있어요(4번, 8번, 12번, …).<br>· 노란 <b>어린이 안전바</b>(다리 사이 막대)는 <b>6번째 의자마다</b> 달려 있어요(6번, 12번, …).<br>· 어린이 혼자 탈 때는 <b>둘 다 있는 의자</b>에 타요. 운전실에서 그 의자 번호를 ‘어린이 탑승 의자’로 맞춰 주면 그 의자가 올 때 리프트가 천천히 움직여요.</div>`,
  chairs: () => `<p>리프트 의자마다 번호판이 달려 있어요. 바퀴 옆 의자는 <b>28번(주황 덮개)</b>, 내려오는 줄 첫 의자들이 <b>30번(노란 안전바)</b>, <b>32번(주황 덮개)</b>…</p><p>올라가는 줄에는 우리 반 친구들이 두 명씩 앉아 있어요. 맨 뒤 <b>26번 의자에는 선생님 두 분</b>, 그 앞으로 25번, 24번… 1번까지! 친구들이 덜덜 떨며 손을 흔들어요.</p>`,
  hutIn: () => `<p>구조대 오두막 안은 난로 덕분에 따뜻해요. 벽에 <b>구조 일지</b>가 걸려 있어요.</p><div class="paper" style="font-size:16px">🚑 스키 구조대 일지 — 1월 1일<br>06:50 해맞이 특별 운행 시작. 5학년 캠프 1~26번 의자.<br>06:55 리프트 멈춤! 7번 기둥 <b>풍속계 ‘측정 불가’</b>. 상고대가 꽁꽁 언 듯.<br>06:58 눈이 깊다. <b>설피</b> 신고 7번 기둥으로 올라감. 무전기 챙김. — 털보</div><div class="paper" style="font-size:15px;background:#fff8e1">🐾 구조견 <b>솜사탕</b> 돌보기 수첩<br>· 사모예드, 4살. 털이 아주 많고 하얘요.<br>· <b>공</b>을 보면 물고 있던 것도 내려놓고 쫓아가요.<br>· 리프트 타는 연습 100번 넘게 했어요.</div><p>책상 위 바구니에 <b>빨간 공</b>이 하나 있어요. 가져가요!</p>`,
};
const room2 = {
  id: 'plaza', name: '베이스 광장',
  bounds: { type: 'rect', hw: 20.4, hd: 13.3 },
  start: { x: HDOOR + HOUSE.x, z: 12.6, yaw: 0 },
  backStart: { x: BOOTH.x + 1.6, z: -4.7, yaw: Math.PI * .6 },
  bg: 0x1a2140, exposure: 1.15, models: ['samoyed', 'snowcat', 'snowman'], decoys: ['snowman', 'snowcat', 'tube', 'summit', 'dog'],
  intro: '찬 바람과 함박눈! 리프트는 멈췄고 광장엔 아무도 없어요. 눈밭에 둥근 발자국이 줄줄이… 그리고 동쪽 운전실 창에 하얀 털북숭이가 붙어 있어요!',
  hints: [
    '동쪽 유리 부스가 <b>리프트 운전실</b>이에요. 문이 잠겼으니 열쇠가 필요해요. 큰 <b>둥근 발자국</b>과 작은 <b>신발 자국</b>을 따라가 보고, 서쪽 <b>구조대 오두막</b>도 살펴봐요. 리프트 <b>타는 곳 앞 바닥</b>도 잘 봐요.',
    '오두막 자물쇠는 가능성이 작은 일부터: 불가능하다 → ~아닐 것 같다 → 반반이다 → ~일 것 같다 → 확실하다. 빨간 공 1개·파란 공 3개 주머니예요. 격자 아래 열쇠는 손이 안 닿아요. <b>폴</b>과 <b>자석</b>을 합쳐 낚아요.',
    '오두막: 해가 서쪽 → 빨간 공 → 동전 그림 면 → 파란 공 → 12월 31일 다음 날. 자석 낚싯대로 배수구 격자 → 운전실 열쇠 → 운전실 문. 리프트가 다시 돌면 개찰구 안전 약속: <b>뒤돌아보고 무릎에 닿으면 앉기 · 안전바 내리기 · 떨어뜨린 건 그대로 두고 직원에게</b>.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3341;
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    r.hemi = new THREE.HemisphereLight(0x9fb3e8, 0x30304a, .85); P.add(r.hemi); r.amb = new THREE.AmbientLight(0x5a6488, .35); P.add(r.amb);
    r.moon = new THREE.DirectionalLight(0x9fb6ff, .6); r.moon.position.set(-20, 30, -30); P.add(r.moon);
    r.sunL = new THREE.DirectionalLight(0xffb27a, 0); r.sunL.position.set(SUNRISE[0] * 60, 6, SUNRISE[2] * 60); P.add(r.sunL);
    for (const [x, y, z, cl, it, d] of [[2.5, 3.6, 12.6, 0xffc887, 10, 14], [15, 3.2, -5.6, 0xffd3a0, 6, 9], [5, 5.2, -8, 0xdfe8ff, 7, 15]]) { const pl = new THREE.PointLight(cl, it, d, 1.4); pl.position.set(x, y, z); P.add(pl); }
    r.sky = skyGroup(c); P.add(r.sky); skyDawn(r.sky, 0, -6);
    const W = plaza(c, { house: true, booth: true, noHutDoor: true }); P.add(W.g); r.W = W;
    r.snow = snowFall(c, 1500, 18, 14); P.add(r.snow);
    { const g = new THREE.Group(); g.position.set(HDOOR + HOUSE.x, 0, HOUSE.z - 6); P.add(g); hit(c, g, 2.6, 2.8, .4, 0, 1.4, -.1); obj('house', g, [HDOOR + HOUSE.x, 12.6], '스키 하우스 유리문', 2.0); }
    /* 오두막 문(열림) */
    { const g = new THREE.Group(); g.position.set(HUTDOOR.x, 0, HUTDOOR.z); P.add(g); const hinge = new THREE.Group(); hinge.position.set(0, 0, -.5); g.add(hinge); hinge.add(at(box(.08, 2.1, 1.0, M(0xc62828, { r: .6 })), 0, 1.05, .5)); hinge.add(at(box(.06, .06, .14, M(0xffd54f, { m: .6 })), .06, 1.05, .85)); r.hutHinge = hinge;
      const dk = new THREE.Mesh(new THREE.PlaneGeometry(.95, 2.05), M(0x2a1a10, { e: 0xffa050, ei: .35 })); dk.rotation.y = Math.PI / 2; dk.position.set(-.05, 1.03, 0); g.add(dk);
      const lb = label(c, 1.1, .24, '🔒 가능성 자물쇠', '#ffffff', '#c62828', 20); lb.position.set(.1, 1.45, .1); lb.rotation.y = Math.PI / 2; g.add(lb); r.hutLock = lb;
      obj('hut', g, [HUTDOOR.x + 1.4, HUTDOOR.z], '구조대 오두막 문', 1.8); }
    { const g = new THREE.Group(); g.position.set(HUT.x + 2.7, 0, HUT.z - 1.15); P.add(g); hit(c, g, .3, 1.0, 1.7, 0, 1.75, 0); obj('rack', g, [HUT.x + 4.1, HUT.z - 1.3], '설피 걸이', 1.6); }
    col(HUT.x - 1.3, HUT.z - 1.0, 1.4); col(HUT.x + 1.3, HUT.z - 1.0, 1.4); col(HUT.x - 1.3, HUT.z + 1.0, 1.4); col(HUT.x + 1.3, HUT.z + 1.0, 1.4); col(HUT.x + 4.6, HUT.z - 2.9, .7);
    /* 발자국 보기 */
    { const g = new THREE.Group(); g.position.set(-4, 0, -6.4); P.add(g); hit(c, g, 2.0, .15, 2.0, 0, .05, 0); obj('prints', g, [-4, -5.0], '커다란 둥근 발자국', 2.2); }
    { const g = new THREE.Group(); g.position.set(8, 0, -3.0); P.add(g); hit(c, g, 2.0, .15, 1.4, 0, .05, 0); obj('boots', g, [7.6, -1.7], '작은 신발 자국', 2.2); }
    /* 배수구 격자 + 열쇠 반짝 */
    { const g = new THREE.Group(); g.position.set(GRATE.x, 0, GRATE.z); P.add(g); const gt = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .6), M(0xffffff, { m: .6, r: .4, map: c.ctex(128, 64, (q, w, h) => { q.fillStyle = '#101418'; q.fillRect(0, 0, w, h); q.fillStyle = '#90a4ae'; for (let i = 0; i <= 12; i++) q.fillRect(i * 10.4, 0, 4, h); q.fillRect(0, 0, w, 4); q.fillRect(0, h - 4, w, 4); }) })); gt.rotation.x = -Math.PI / 2; gt.position.y = .03; g.add(gt);
      const gl = sprite(c, glowTex(c, '255,230,150'), .35, .8); gl.position.set(.18, .05, .05); g.add(gl); r.keyGlint = gl; hit(c, g, 1.3, .2, .7, 0, .1, 0); obj('grate', g, [GRATE.x, -4.4], '배수구 격자', 1.6); }
    /* 개찰구·안내 화면 */
    { const g = new THREE.Group(); g.position.set(LX - LW, 0, -4.9); P.add(g); hit(c, g, 1.8, 1.1, .5, 0, .6, 0); obj('gate', g, [LX - LW, -3.4], '개찰구', 1.6);
      const k = new THREE.Group(); k.position.set(5.75, 0, -4.5); P.add(k); k.add(at(box(.12, 1.2, .12, M(0x455a64)), 0, .6, 0)); k.add(at(box(.7, .5, .08, M(0x263238)), 0, 1.45, 0)); const ks = screen(c, .64, .44, 256, 176, (q, w, h) => drawKiosk(q, w, h, false)); ks.position.set(0, 1.45, .045); k.add(ks); r.kiosk = ks; col(5.75, -4.5, .3); }
    /* 운전실 문·창 */
    { const g = new THREE.Group(); g.position.set(BOOTH.x + 1.6, 0, BOOTH.z + 2.7); P.add(g); hit(c, g, 1.1, 2.4, .3, 0, BOOTH.y + 1.1, 0); obj('booth', g, [BOOTH.x + 1.6, -5.1], '운전실 문', 1.8); }
    { const g = new THREE.Group(); g.position.set(BOOTH.x - 1.2, 0, BOOTH.z + 2.7); P.add(g); hit(c, g, 2.0, 1.3, .3, 0, BOOTH.y + 1.6, 0); obj('boothWin', g, [BOOTH.x - 1.2, -4.9], '운전실 창', 2.3); }
    for (const x of [12.4, 14.2, 16.0, 17.6]) for (const z of [-11.2, -8.2]) col(x, z, 1.35);
    /* 리프트 보기·안내판 */
    { const g = new THREE.Group(); g.position.set(LX, 0, L0.z); P.add(g); hit(c, g, 5.6, 3.0, 5.0, 0, 3.6, 0); obj('chairs', g, [6.7, -2.6], '리프트 의자', 2.6); }
    { const g = new THREE.Group(); g.position.set(.4, 0, -3.2); P.add(g); hit(c, g, 2.4, 1.6, .3, 0, 1.8, 0).rotation.y = .5; obj('sign', g, [1.2, -1.7], '어린이 탑승 안내판', 1.9); col(.4, -3.2, .5); }
    /* 꾸밈: 눈사람·정설차·눈썰매장·산꼭대기 */
    { const g = new THREE.Group(); g.position.set(-5, 0, 3); P.add(g); hit(c, g, 1.6, 3.2, 1.6, 0, 1.6, 0); obj('snowman', g, [-4.3, 4.7], '눈사람', 2.0); col(-5, 3, .9); }
    { const g = new THREE.Group(); g.position.set(17, 0, 7); P.add(g); hit(c, g, 3.4, 3.2, 4.0, 0, 1.6, 0).rotation.y = .3; obj('snowcat', g, [13.6, 7.6], '빨간 정설차', 2.4); col(17, 7, 2.6); }
    { const g = new THREE.Group(); g.position.set(-20.6, 0, 5); P.add(g); hit(c, g, .3, 1.6, 6, 0, .8, 0); obj('tube', g, [-19.2, 5], '눈썰매장 울타리', 2.0); }
    { const g = new THREE.Group(); g.position.set(LX + 8, 0, L1.z); P.add(g); hit(c, g, 30, 14, 16, 0, R2SUMY, 0); obj('summit', g, [3.6, 3.0], '산꼭대기 전망대', 14); }
    for (const [x, z] of [[-8, 8], [10, 10], [-12, -8], [20, -2], [-2.6, -5.0]]) col(x, z, .25);
    for (let z = -4; z <= 2.41; z += .6) { col(2.0, z, .2); col(5.2, z, .2); } col(LX - LW - 1.0, -4.9, .3); col(LX - LW + 1.0, -4.9, .3); r.gateCol = { v: LX - LW }; col({ valueOf: () => r.gateCol.v }, -4.9, .55);
    for (let x = 1.7; x <= 10.6; x += .9) col(x, -6.0, .5); col(8.4, -5.0, 1.2); col(9.6, -5.0, 1.2);
    /* 솜사탕(리프트를 다시 돌린 뒤 개찰구 옆에서 기다려요) */
    { const d = samoyed(c, 1); d.position.set(2.9, 0, -2.9); d.rotation.y = -.4; P.add(d); r.dog = d; d.visible = false; const g = new THREE.Group(); g.position.set(2.9, 0, -2.9); P.add(g); hit(c, g, .7, .9, 1.0, 0, .5, 0); obj('dog', g, [3.2, -1.9], '솜사탕', 1.6); r.dogHit = g; g.visible = false; }
    /* 7번 기둥의 털보 할아버지 */
    { const tw = W.towers[6]; const h = tw.userData.h; const p = person(c, { s: 1.0, top: 0xf2f2ee, bot: 0xe8e8e2, hair: 0xd7ccc8, beard: 0xeeeeee, cap: 0xc62828 }); p.g.position.set(LX - .7, tw.position.y + h - .56, tw.position.z + .75); P.add(p.g); r.tb = p;
      for (const s of [-1, 1]) { const sp = seolpi(c, .9); sp.rotation.x = -Math.PI / 2; sp.position.set(LX - .7 + s * .16, tw.position.y + h - .54, tw.position.z + .78); P.add(sp); } }
    /* 꼭대기 선생님(끝 장면) */
    { const p = person(c, { s: .95, top: 0x5c6bc0, bot: 0x37474f, hair: 0x1c1815, glasses: true }); p.g.position.set(LX + 11 + 5.9, W.summitY + .3, L1.z - 2 - 1.8); p.g.rotation.y = -Math.PI / 2; P.add(p.g); r.teacher = p; p.g.visible = false; }
    /* 구름 바다(꼭대기에서만) */
    { const ct = c.ctex(512, 512, (q, w, h) => { q.clearRect(0, 0, w, h); SEED = 3399; for (let i = 0; i < 70; i++) { const x = rr() * w, y = rr() * h, rad = 30 + rr() * 70; for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { const g2 = q.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad); g2.addColorStop(0, 'rgba(255,255,255,.55)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = g2; q.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2); } } }, [6, 6]);
      const cs = new THREE.Mesh(new THREE.RingGeometry(135, 900, 72, 3), new THREE.MeshBasicMaterial({ map: ct, color: 0x8a8fc0, transparent: true, opacity: .9, depthWrite: false, fog: false, side: THREE.DoubleSide })); cs.rotation.x = -Math.PI / 2; cs.position.set(LX, 74, L1.z); cs.renderOrder = -1; cs.visible = false; P.add(cs); r.cloudSea = cs; }
    r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    house(a, sel) { if (sel) return a.wrongItem(); a.goRoom(0); },
    booth(a, sel) { if (a.flag('boothOpen')) { if (sel) return a.wrongItem(); a.goRoom(2); return; }
      if (sel === 'opKey') { a.take('opKey'); a.setFlag('boothOpen'); a.toast('철컥! 운전실 열쇠가 딱 맞아요. 문을 여는 순간—', 1500); setTimeout(() => a.goRoom(2), 1100); return; }
      if (sel) return a.wrongItem(); a.toast(a.has('opKey') ? '운전실 열쇠를 골라서 문을 눌러요.' : '운전실 문이 잠겼어요. 안에서 뭔가 쿵쿵 부딪혀요… 열쇠가 필요해요!', 2200); },
    boothWin(a) { if (a.flag('r3in')) return a.toast('창 안이 비었어요. ‘괴물’의 정체는 이제 알아요!', 1800); a.done('boothWin'); a.look('😱 운전실 창', R2H.monster(), 'n2_monster'); },
    hut(a, sel) { if (!a.flag('hutOpen')) { if (sel) return a.wrongItem();
        a.lock({ type: 'order', title: '🔒 구조대 오두막 ‘가능성 사다리’', intro: `<p>오두막 문에 어제 캠프 수학 시간에 쓰던 <b>가능성 사다리 자물쇠</b>가 걸려 있어요. 일이 일어날 가능성이 <b>작은 것부터 큰 것</b> 차례로 카드를 놓으면 열려요.</p>${ODDS_SVG()}<div class="paper" style="font-size:15px">주머니 속: <b style="color:#e53935">빨간 공 1개</b>, <b style="color:#1e88e5">파란 공 3개</b> (하나만 꺼내요)<br>동전: 그림 면 하나, 숫자 면 하나</div>`, items: ODDS.map(([k, n, e]) => ({ k, n, e })), order: ODDS.map(o => o[0]),
          ok: '철커덕! 사다리 자물쇠가 풀리고 빨간 문이 열렸어요.', onSolve: () => { a.setFlag('hutOpen'); a.done('hut'); setTimeout(() => { a.look('🚑 구조대 오두막 안', R2H.hutIn(), 'n2_hut'); a.setFlag('gotBall'); a.give('ball', '구조견 솜사탕이 제일 좋아하는 빨간 공!'); }, 900); } }); return; }
      if (sel) return a.wrongItem(); a.look('🚑 구조대 오두막 안', R2H.hutIn(), 'n2_hut'); },
    rack(a) { a.done('rack'); a.look('🥾 설피 걸이', R2H.rack(), 'n2_rack'); },
    prints(a) { a.done('prints'); a.look('👣 커다란 둥근 발자국', R2H.prints(), 'n2_prints'); },
    boots(a) { a.done('boots'); a.look('👞 작은 신발 자국', R2H.boots(), 'n2_boots'); },
    grate(a, sel) { if (a.flag('gotKey')) { if (sel) return a.wrongItem(); return a.look('🕳️ 배수구 격자', R2H.grate(true)); }
      if (sel === 'magnetPole') { a.take('magnetPole'); a.setFlag('gotKey'); a.done('grate'); a.toast('자석 낚싯대를 격자 틈으로 쏙… 딸깍! 열쇠고리가 자석에 붙어 올라왔어요!', 2400); setTimeout(() => a.give('opKey', '꼬리표에 ‘운전실’이라고 쓰인 열쇠!'), 1200); return; }
      if (sel === 'pole') return a.toast('폴 끝이 열쇠에 톡 닿긴 하는데… 집어 올릴 수가 없어요. 끝에 무언가 붙일 수 있다면?', 2600);
      if (sel === 'magnet') return a.toast('자석이 짧아서 40 cm 아래까지 손이 안 닿아요. 긴 막대 끝에 달면?', 2400);
      if (sel) return a.wrongItem(); a.look('🕳️ 배수구 격자', R2H.grate(false), 'n2_grate'); },
    gate(a, sel) { if (sel) return a.wrongItem(); if (a.flag('ride')) return;
      if (!a.flag('liftOn')) return a.toast(a.flag('r3in') ? '리프트가 아직 멈춰 있어요. 운전실 운전대를 맞춰야 해요!' : '개찰구가 잠겼어요. 화면: “운행 중지 — 운전실에서 다시 운행하세요.”', 2400);
      a.lock({ type: 'quiz', title: '🚡 어린이 혼자 타기 안전 약속', intro: '<p>개찰구 화면: “어린이 탑승 의자 <b>36번</b>이 와요! 안전 약속 세 가지를 맞히면 개찰구가 열려요.” 솜사탕이 꼬리를 붕붕 흔들어요.</p>', qs: SAFE_QS,
        ok: '삐빅! 개찰구가 열렸어요. 노란 선으로 가요!', onSolve: () => { a.setFlag('ride'); a.done('gate'); } }); },
    chairs(a) { a.done('chairs'); a.look('🚡 리프트 의자', R2H.chairs(), 'n2_chairs'); },
    sign(a) { a.done('sign'); a.look('🚡 어린이 탑승 안내판', R2H.sign(), 'n2_sign'); },
    snowman(a) { a.toast('당근 코 눈사람. 목도리에 ‘5학년 캠프 작품’이라고 쓰여 있어요.', 2000); },
    snowcat(a) { a.toast('빨간 정설차. 밤새 슬로프를 다듬었대요. 문은 잠겨 있어요.', 1900); },
    tube(a) { a.toast('울타리 너머 눈썰매장. 해맞이 끝나고 아침에 탈 거예요!', 1800); },
    summit(a) { a.toast(a.flag('heardRadio') ? '산꼭대기 해맞이 전망대 불빛. 저 위에서 친구들이 기다려요!' : '산꼭대기 해맞이 전망대에 불빛이 깜빡여요. 그쪽에서 낮고 긴 소리가… “우우우우—” 😨', 2400); },
    dog(a, sel) { if (sel === 'ball') return a.toast('솜사탕은 벌써 공을 물고 있어요!', 1400); if (sel) return a.wrongItem(); a.toast('솜사탕이 내 장갑을 핥아요. “멍!” 같이 올라가자!', 1600); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 1); const C = r.camR;
    const riding = a.flag('ride');
    if (S.room === 1 && !riding) { roomView(r, a, 0x26304f, 30, 270, 340); if (C) { r.sky.position.copy(C.position); snowStep(r.snow, dt, C.position, 1); } }
    liftTick(dt, a, live);
    /* 오두막 문·열쇠 반짝·운전실 괴물 */
    if (r.hutHinge) r.hutHinge.rotation.y += ((a.flag('hutOpen') ? 1.7 : 0) - r.hutHinge.rotation.y) * Math.min(1, dt * 3); if (r.hutLock) r.hutLock.visible = !a.flag('hutOpen');
    if (r.keyGlint) { r.keyGlint.visible = !a.flag('gotKey'); r.keyGlint.material.opacity = .35 + .45 * Math.max(0, Math.sin(tt * 3)); }
    const sh = r.W.shadow; if (sh) { sh.visible = !a.flag('r3in'); sh.position.y = BOOTH.y + 1.45 + Math.abs(Math.sin(tt * 2.2)) * .06 * (Math.sin(tt * .5) > .3 ? 1 : 0); sh.position.x = BOOTH.x - 1.2 + Math.sin(tt * .7) * .15; }
    const dogOn = a.flag('liftOn') && !riding; r.dog.visible = dogOn || (riding && r.dogOnChair); r.dogHit.visible = dogOn;
    if (dogOn) { const u = r.dog.userData; u.tail.rotation.z = Math.sin(tt * 9) * .5; u.head.rotation.y = Math.sin(tt * .9) * .4; r.dog.position.set(2.9, 0, -2.9); r.dog.rotation.set(0, -.4, 0); }
    if (a.flag('liftOn') && !r.kioskOk) { r.kioskOk = 1; redraw(r.kiosk.material.map, (q, w, h) => drawKiosk(q, w, h, true)); }
    if (r.teacher) r.teacher.g.visible = riding;
    /* “우우우—” */
    if (live && !a.flag('heardRadio')) { r.howl = (r.howl ?? 14) - dt; if (r.howl < 0) { r.howl = 46; if (!modalOn()) { a.toast('산 위에서 낮고 긴 소리가 울려요. “우우우우우—” 😨', 2600); a.beep(150, .6, 'sine', .05); } } }
    /* 7번 기둥 털보 할아버지: 망치질 → 손 흔들기 */
    if (r.tb) { const busy = !a.flag('liftOn'); const p = r.tb; p.arms[1].rotation.x = busy ? -1.6 + .5 * Math.abs(Math.sin(tt * 5)) : 0; if (!busy) { p.arms[1].rotation.z = 2.5 + .35 * Math.sin(tt * 7); p.arms[0].rotation.z = -(2.5 + .35 * Math.sin(tt * 7 + 1)); } }
    if (riding) rideFrame(dt, tt, a, r, live); else plazaStep(r.W, tt, LIFT.off);
  },
};
const R2SUMY = L1.y - 2.3;
function drawKiosk(q, w, h, on) { q.fillStyle = on ? '#0d2a14' : '#2a0d0d'; q.fillRect(0, 0, w, h); TXT(q, '하늘봉 2번 리프트', w / 2, 26, 22, '#ffffff'); TXT(q, on ? '운행 중' : '운행 중지', w / 2, 74, 40, on ? '#69f0ae' : '#ff5252'); TXT(q, on ? '어린이 탑승 의자 36번' : '운전실에서 다시 운행', w / 2, 120, 20, on ? '#ffeb3b' : '#ffcdd2'); TXT(q, on ? '개찰구를 눌러요 ▶' : '', w / 2, 152, 18, '#c8e6c9'); }
/* ---- 리프트 타고 해맞이 전망대로 ---- */
function rideFrame(dt0, tt, a, r, live) {
  const THREE = a.THREE, C = r.camR, W = r.W; if (!C) return; if (r.rT === undefined) { if (modalOn()) { plazaStep(W, tt, LIFT.off); return; } r.rT = 0; r.v = 1.2; LIFT.off = Math.max(LIFT.off, OFF_WAIT - 3); C.far = 420; C.updateProjectionMatrix(); r.stand = new THREE.Vector3(LX - LW, .55 + 1.42, L0.z - .15); }
  const dt = Math.min(dt0, .1); r.rT += dt; const t = r.rT; heroesOf(r).forEach(h => h.visible = false);
  const s36 = () => sWrap(chairS(36, LIFT.off) + 40) - 40;
  const say = (key, s, d) => { if (!r['ry' + key]) { r['ry' + key] = 1; a.toast(s, d); if (live) a.beep(720, .08, 'sine', .04); } };
  /* 리프트 속도 */
  if (r.seatT === undefined) r.v = s36() < -3.2 ? 2.2 : 1.0; else if (r.offT === undefined) { const e = t - r.seatT; r.v = 1.0 + 7.6 * sm(e, 2.4, 7) * (1 - .8 * sm(s36(), LINE_LEN - 26, LINE_LEN - 3)); } else r.v = Math.max(1.5, r.v - dt * 2);
  LIFT.off += r.v * dt; plazaStep(W, tt, LIFT.off, r.seatT !== undefined);
  const s = s36(); const Mk = W.mats[36]; const p = new THREE.Vector3(); let pos, yaw, pitch = -.08;
  /* 1) 노란 선에서 뒤돌아 기다리기 */
  if (r.seatT === undefined) { say(0, '노란 선에 섰어요. 뒤를 돌아보니… 주황 덮개와 노란 안전바, 36번 의자가 바퀴를 돌아 와요!', 2600); pos = r.stand.clone(); p.set(0, SEAT_Y + .5, 0).applyMatrix4(Mk); yaw = yawTo(p.x - pos.x, p.z - pos.z); pitch = Math.atan2(p.y - pos.y, Math.hypot(p.x - pos.x, p.z - pos.z));
    if (s > -.9) { r.seatT = t; r.dogOnChair = 1; } }
  /* 2) 앉아서 올라가기 */
  else if (r.offT === undefined) { const e = t - r.seatT; p.set(-.5, SEAT_Y + .74, .06).applyMatrix4(Mk); pos = p.clone(); if (e < .9) pos.lerpVectors(r.stand, p, sm(e, 0, .9));
    say(1, '털썩! 의자가 무릎 뒤에 닿자 쏙 앉았어요. 솜사탕도 옆자리에 폴짝!', 2200); if (e > 1.3) say(2, '철컥— 노란 어린이 안전바를 내렸어요. 등을 깊숙이 기대고 꽉!', 2400);
    W.barRot[36] = BAR_UP + (BAR_DOWN - BAR_UP) * sm(e, 1.3, 2.4) * (1 - sm(s, LINE_LEN - 14, LINE_LEN - 7));
    yaw = 0; pitch = .02;
    if (e < 1.2) { yaw = (1 - sm(e, .2, 1.2)) * Math.PI * .8; }
    if (s > 4 && s < 26) { const k = sm(s, 4, 9) * (1 - sm(s, 20, 26)); yaw += k * -2.0; pitch += k * -.35; say(3, '발밑으로 광장이 멀어져요. 운전실 창은 텅 비었고… 눈털보 괴물은 지금 내 옆에서 꼬리를 흔들어요!', 3000); }
    if (s > 34) say(4, '앞쪽 의자들에서 노랫소리가 내려와요. “우우우~ 새해 해야 솟아라~” 산에서 들리던 소리가 바로 이거였어요!', 3400);
    if (s > 92) say(5, '눈이 그쳤어요. 하늘 끝이 분홍빛으로 물들어요. 해돋이까지 몇 분 안 남았어요!', 2800);
    const tw = W.towers[6]; const tp = new THREE.Vector3(LX - .7, tw.position.y + tw.userData.h + .9, tw.position.z + .75); if (s > 150 && s < 196) { const k = sm(s, 150, 160) * (1 - sm(s, 186, 196)); const yT = yawTo(tp.x - pos.x, tp.z - pos.z), pT = Math.atan2(tp.y - pos.y, Math.hypot(tp.x - pos.x, tp.z - pos.z)); yaw = yaw + (Math.atan2(Math.sin(yT - yaw), Math.cos(yT - yaw))) * k; pitch = pitch * (1 - k) + pT * k; say(6, '7번 기둥이에요! 커다란 설피를 신은 털보 할아버지가 풍속계 옆에서 손을 흔들어요. “잘했다, 꼬마야!”', 3200); }
    if (s > 198) { pitch += .12 * sm(s, 198, 205); say(7, '꼭대기 정거장! 안전바를 올리고… 내릴 준비!', 2000); }
    if (s > LINE_LEN - 1.2) { r.offT = t; r.offP = pos.clone(); } }
  /* 3) 내려서 전망대 난간으로 */
  if (r.offT !== undefined) { const e = t - r.offT; const ty = W.summitY; const A = r.offP, B = new THREE.Vector3(LX - 3.0, ty + 1.45, L1.z - 5.0), B2 = new THREE.Vector3(LX + 6, ty + 1.45, L1.z - 5.4), Cc = new THREE.Vector3(LX + 15.6, ty + 1.45, L1.z - 2); const u = sm(e, 0, 5.6);
    pos = u < .3 ? A.clone().lerp(B, u / .3) : u < .6 ? B.clone().lerp(B2, (u - .3) / .3) : B2.clone().lerp(Cc, (u - .6) / .4); pos.y += Math.abs(Math.sin(e * 6)) * .04 * (u < 1 ? 1 : 0); r.dogOnChair = 0;
    say(8, '폴짝, 내렸어요! 전망대 난간에서 친구들이 손짓해요. “여기야, 여기!”', 2400);
    yaw = angLerp(angLerp(.5, -Math.PI / 2, sm(e, 1.4, 2.6)), -Math.PI / 2 + .05, sm(e, 3, 5)); pitch = -.05 + .09 * sm(e, 3, 5); const e3 = e - 5.4; if (e3 > 3.6 && e3 < 7.6) yaw += .55 * sm(e3, 3.6, 4.4) * (1 - sm(e3, 6.6, 7.6));
    const e2 = e - 5.4; const el = -2.6 + 6.5 * sm(e2, 0, 9); r.sunEl = el;
    if (e2 > .8) say(9, '7시 38분. 동쪽 산줄기 너머로 새해 첫 해가 빼꼼—!', 2600); if (e2 > 4) say(10, '“와아아아!” 친구들과 선생님이 함께 소리쳐요. 선생님이 내 어깨를 꼭 안아 주셨어요.', 3000); if (e2 > 7.4) say(11, '무전기 너머 털보 할아버지: “1984년 그날도 이렇게 해가 떴지. 새해 복 많이 받아라!” 솜사탕이 꼬리를 흔들어요.', 3600);
    if (r.teacher) { const tp2 = r.teacher; tp2.arms[1].rotation.z = e2 > 3 ? 2.4 + .3 * Math.sin(tt * 6) : .1; tp2.g.rotation.y = -Math.PI / 2 + (e2 > 3 ? .0 : 0); }
    fadeTo(r, sm(e2, 11.4, 12.8)); if (e2 > 13.1 && !r.wonT) { r.wonT = 1; if (!(a.S && a.S.won)) a.win(); } }
  if (W.sumGlows) W.sumGlows.forEach(g2 => g2.visible = !(pos && pos.z < -150));
  /* 솜사탕: 의자 옆자리 → 내려서 내 옆 */
  const d = r.dog; if (r.dogOnChair) { d.visible = true; p.set(.5, SEAT_Y + .06, .02).applyMatrix4(Mk); d.position.copy(p); d.rotation.set(0, chairYaw(36, LIFT.off), 0); d.scale.setScalar(.78); d.userData.tail.rotation.z = Math.sin(tt * 9) * .5; }
  else if (r.offT !== undefined) { d.visible = true; d.scale.setScalar(1); d.position.set(pos.x + .2, W.summitY + .3, pos.z + .9); d.rotation.set(0, Math.PI / 2, 0); d.userData.tail.rotation.z = Math.sin(tt * 9) * .5; }
  else if (r.seatT === undefined) { d.visible = true; d.position.set(LX - LW + 1.0, .55, L0.z - .6); d.rotation.set(0, Math.PI * .9, 0); }
  /* 하늘·안개·눈 */
  const pr = clamp(s / LINE_LEN, 0, 1); const sunEl = r.sunEl ?? (-6 + 3.2 * pr); const kk = .1 + .55 * pr + .35 * sm(sunEl, -2.6, 3.5);
  skyDawn(r.sky, kk, sunEl); skyAlt(r.sky, pos.y); r.sunL.intensity = 1.6 * sm(sunEl, -1, 3); r.hemi.intensity = .85 + .5 * kk; r.moon.intensity = .6 * (1 - kk);
  const fc = new THREE.Color(0x26304f).lerp(new THREE.Color(0x8a86b0), kk); roomView(r, a, fc.getHex(), 40 + 120 * pr, 270 + 500 * pr, 420);
  r.sky.position.copy(pos); snowStep(r.snow, dt, pos, 1 - sm(pr, .28, .45)); if (r.cloudSea) { r.cloudSea.visible = pos.y > 78; r.cloudSea.material.color.setRGB(.55 + .45 * kk, .56 + .3 * kk, .75 + .05 * kk); }
  if (r.yS === undefined || t < .05) { r.yS = yaw; r.pS = pitch; } else { const kf = Math.min(1, dt * 3.2); r.yS = angLerp(r.yS, yaw, kf); r.pS += (pitch - r.pS) * kf; }
  C.position.copy(pos); C.rotation.set(r.pS, r.yS, 0); r.cam = { x: pos.x, z: pos.z, y: pos.y, yaw: r.yS, pitch: r.pS }; if (a.S) { a.S.x = clamp(pos.x, -20, 20); a.S.z = clamp(pos.z, -13, 13); }
  if (r.fade) r.fade.position.copy(C.position);
}
const angLerp = (a, b, w) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * w;
function chairYaw(k, off) { const s = chairS(k, off); loopAt(s, _v); loopAt(s + .5, _w); return Math.atan2(_w.x - _v.x, _w.z - _v.z); }
/* ===================== 방 3: 리프트 운전실 (가운데 (0,0) = 세계 BOOTH, 바닥 y = BOOTH.y, 남쪽 +z = 문) ===================== */
const BW = 3.2, BD = 2.6, BH = 2.8;
const WIND = [['06:55', '---'], ['06:57', '---'], ['06:59', '---'], ['07:01', '---'], ['07:03', '---'], ['07:05', '---'], ['07:07', '---'], ['07:09', '---'], ['07:11', '---'], ['07:13', '---'], ['07:15', '7'], ['07:17', '9'], ['07:19', '6'], ['07:21', '8'], ['07:23', '10']];
const R3H = {
  dog: () => `<p>하얀 털이 구름처럼 북슬북슬, 까만 눈과 까만 코… 창에 붙어 있던 <b>털북숭이 괴물</b>의 정체는 커다란 개 <b>사모예드</b>였어요! 목걸이 이름표: <b>“구조견 솜사탕”</b>.</p><p>할아버지가 나갈 때 문이 바람에 쾅 닫혀 혼자 갇혀 있었나 봐요. 지금은 바닥에 떨어진 <b>탑승 기록부</b> 위에 납작 엎드려서, 손을 뻗으면 “으르릉~” 하며 꼬리를 흔들어요. 놀아 달라는 걸까요?</p>`,
  log: () => `<div class="paper" style="font-size:16px">📋 <b>하늘봉 2번 리프트 탑승 기록부</b> — 1월 1일 해맞이 특별 운행<br>06:50 ~ 06:54 탑승<br>· <b>1번 ~ 25번</b>: 5학년 캠프 친구들 (의자마다 2명)<br>· <b>26번</b>: 담임 선생님, 2반 선생님<br>· 늦게 오는 어린이 1명 → <b>어린이 혼자 탈 수 있는 의자</b> 중 <b>26번 다음 첫 의자</b>에 태울 것!<br><span style="float:right">— 운전원 털보</span><br></div><p class="small">‘어린이 혼자 탈 수 있는 의자’가 무엇인지는 광장 <b>타는 곳 안내판</b>에 있었어요.</p>`,
  monitor: () => `<p>운전대 왼쪽 화면: <b>7번 기둥 풍속계</b> 기록이에요.</p><div class="paper" style="padding:4px"><table style="margin:4px auto;border-collapse:collapse;font-size:15px;color:#263238">${WIND.map(([t, v]) => `<tr><td style="padding:1px 10px;border-bottom:1px solid #b0bec5">${t}</td><td style="padding:1px 10px;border-bottom:1px solid #b0bec5;text-align:right;color:${v === '---' ? '#c62828' : '#1b5e20'}">${v === '---' ? '--- (측정 불가)' : '초속 ' + v + ' m'}</td></tr>`).join('')}</table></div><div class="paper" style="font-size:15px">⚠️ <b>최근 10분 평균 풍속</b>이 초속 10 m 이상이면 운행 금지.<br>지금 시각은 벽시계를 보세요. ‘---’는 얼음 때문에 재지 못한 칸이에요.</div>`,
  towers: () => `<p>벽에 붙은 <b>리프트 기둥 그림</b>이에요.</p>${SV('0 0 340 150', 320, `<rect width="340" height="150" fill="#eceff1"/><line x1="20" y1="130" x2="320" y2="24" stroke="#1565c0" stroke-width="3"/>${[1, 2, 3, 4, 5, 6, 7].map(i => { const x = 20 + i * 37.5, y = 130 - i * 13.25; return `<rect x="${x - 3}" y="${y}" width="6" height="${150 - y}" fill="#78909c"/><text x="${x}" y="${y - 6}" text-anchor="middle" font-size="12" fill="#263238" ${JUA}>${i}</text>`; }).join('')}<text x="300" y="30" font-size="18">🌀</text><text x="262" y="22" text-anchor="end" font-size="12" fill="#c62828" ${JUA}>7번: 풍속계</text>`, '#eceff1')}<p class="small">풍속계는 꼭대기 바로 아래 <b>7번 기둥</b>에만 있어요. 풍속계가 ‘측정 불가’가 되면 리프트는 안전을 위해 저절로 멈춰요.</p>`,
  coat: () => `<p>옷걸이에 <b>하얀 양털 외투</b>와 빨간 털모자가 걸려 있어요. 이름표: <b>‘리프트 운전원 김털보’</b>. 외투 주머니에 빛바랜 사진이 꽂혀 있어요.</p><div class="paper" style="font-size:15px">📷 사진 속: 하얀 털외투를 입고 <b>커다란 설피</b>를 신은 젊은 청년, 그리고 하얀 개 한 마리. 뒤에 적힌 글:<br>“1984년 1월 1일. 첫 구조견 <b>눈송이</b>와 7번 기둥 얼음 깨고 내려오다가 찍힘. 다음 날 신문에 ‘<b>눈털보</b>’로 나왔다! 하하. — 털보”</div><p>대여실 액자 속 ‘눈털보’는… <b>젊은 털보 할아버지</b>였어요!</p>`,
  radio: (on) => on ? `<div class="paper" style="font-size:16px">📻 “털보다! <b>리프트가 돈다!</b> 36번 의자가 천천히 타는 곳으로 내려간다. 솜사탕도 데려가라. 그 녀석은 리프트 타는 연습을 백 번도 넘게 했지. 개찰구에서 안전 약속 잊지 말고! 7번 기둥에서 손 흔들게!”</div>` : `<div class="paper" style="font-size:16px">📻 “지지직… 운전실, 운전실! 여기 <b>7번 기둥</b>, 털보다. 풍속계에 꽁꽁 언 <b>상고대 얼음</b>은 망치로 다 깨 냈다. 거기 누구 있니? …멍멍? 솜사탕 말고! 하하.<br>아, 대여실의 늦은 꼬마구나! 선생님께 들었다. 내가 설피 신고 여기까지 올라와서 운전실까지 내려가려면 한참 걸려. 네가 해 줘야겠다. <b>운전대</b>에서 세 가지만 맞추고 운행을 누르면 돼.<br>① <b>최근 10분 평균 풍속</b> — 왼쪽 화면을 봐라. 10이 넘으면 절대 안 돼!<br>② <b>속력</b> — 해돋이 <b>3분 전까지</b> 꼭대기에 닿게. 지금이 몇 시인지 시계를 봐. 리프트 길이는 대여실 안내도에 있다.<br>③ <b>어린이 탑승 의자</b> — 탑승 기록부를 봐라. 솜사탕이 깔고 앉아 있으면 <b>공</b>을 보여 줘!”</div><div class="paper" style="font-size:16px;background:#e8f5e9">📻 “선생님이에요! 아이들은 다 괜찮아요. 춥다고 다 같이 <b>‘우우우~ 새해 해야 솟아라~’</b> 노래를 부르며 버티는 중이에요. 우리 꼬마, 힘내!”</div><p class="small">산에서 들리던 “우우우—”는… 친구들 노랫소리였어요!</p>`,
};
function windScreen(q, w, h) { q.fillStyle = '#06131f'; q.fillRect(0, 0, w, h); TXT(q, '7번 기둥 풍속', w / 2, 20, 18, '#80deea'); WIND.slice(-8).forEach(([t, v], i) => { TXT(q, t, 70, 48 + i * 19, 14, '#b0bec5'); TXT(q, v === '---' ? '---' : v + ' m/s', 180, 48 + i * 19, 14, v === '---' ? '#ff5252' : '#69f0ae'); }); }
function consoleScreen(q, w, h, on) { q.fillStyle = on ? '#08200f' : '#1a1206'; q.fillRect(0, 0, w, h); TXT(q, '운행 설정', w / 2, 22, 20, '#ffe082'); [['풍속', on ? '8' : '?'], ['속력', on ? '3.0' : '?'], ['의자', on ? '36' : '?']].forEach(([k, v], i) => { TXT(q, k, 40 + i * 88, 56, 15, '#cfd8dc'); TXT(q, v, 40 + i * 88, 90, 26, on ? '#69f0ae' : '#ffab40'); }); TXT(q, on ? '● 운행 중' : '■ 정지', w / 2, 124, 18, on ? '#69f0ae' : '#ff5252'); }
const room3 = {
  id: 'booth', name: '리프트 운전실',
  bounds: { type: 'rect', hw: BW - .1, hd: BD - .1 },
  start: { x: 1.6, z: 1.7, yaw: .35 },
  backStart: { x: 1.6, z: 1.7, yaw: .35 },
  bg: 0x161c34, exposure: 1.15, models: ['samoyed', 'snowcat', 'snowman'], decoys: ['heater', 'view', 'cctv'],
  intro: '문을 열자 하얀 털북숭이가 와락 달려들었어요! …그리고 내 얼굴을 할짝할짝. 눈털보 괴물의 정체는 커다란 하얀 개였어요!',
  hints: [
    '<b>무전기</b>를 눌러 할아버지 말을 들어요. 솜사탕이 <b>탑승 기록부</b> 위에 엎드려 있으니 오두막에서 가져온 <b>공</b>을 솜사탕에게 써요. 왼쪽 <b>풍속 화면</b>, 남쪽 벽 <b>시계</b>, 기록부를 보고 <b>운전대</b>를 맞춰요.',
    '① 평균 = 모두 더한 값 ÷ 개수 (‘---’ 칸은 빼고 최근 10분만). ② 속력 = 거리 ÷ 걸린 시간: 리프트 길이(대여실 안내도), 도착해야 할 시각(포스터: 해돋이 3분 전), 지금 시각(시계)으로 걸린 시간을 초로! ③ 주황 덮개 4번째마다, 노란 안전바 6번째마다 → 4와 6의 공배수 중 26보다 큰 첫 수.',
    '운전대: <b>8 · 3.0 · 36</b> (7+9+6+8+10=40, 40÷5=8 / 7:25 → 7:35 = 10분 = 600초, 1,800÷600=3 / 12·24·36 중 26 다음 36). 리프트가 돌면 문으로 나가 광장 개찰구로!',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3381;
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    r.hemi = new THREE.HemisphereLight(0x9fb3e8, 0x30304a, .7); P.add(r.hemi); P.add(new THREE.AmbientLight(0x5a6488, .35));
    const moon = new THREE.DirectionalLight(0x9fb6ff, .5); moon.position.set(-20, 30, -30); P.add(moon);
    const tube = new THREE.PointLight(0xf3f6ff, 4.5, 7, 1.5); tube.position.set(0, BH - .3, .2); P.add(tube); const warm = new THREE.PointLight(0xffb070, 2.5, 4, 1.6); warm.position.set(2.6, .6, .3); P.add(warm); r.warm = warm;
    r.sky = skyGroup(c); P.add(r.sky); skyDawn(r.sky, 0, -6);
    const W = plaza(c, { house: true }); W.g.position.set(-BOOTH.x, -BOOTH.y, -BOOTH.z); P.add(W.g); r.W = W;
    r.snow = snowFall(c, 1100, 16, 14); P.add(r.snow);
    /* 바닥·벽·유리 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(BW * 2, BD * 2), M(0xffffff, { r: .95, map: c.ctex(128, 128, (q, w, h) => { q.fillStyle = '#3a4049'; q.fillRect(0, 0, w, h); q.fillStyle = '#2c3138'; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) if ((i + j) % 2) q.fillRect(i * 8 + 2, j * 8 + 2, 4, 4); }, [6, 5]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wm = M(0xcfd8dc, { r: .8 }), fr = M(0x455a64, { m: .4, r: .5 }), glass = M(0x9fc3e6, { t: true, op: .12, r: .05, m: .1 }); const LOW = .84, TOP = 2.6;
    S.add(at(box(BW * 2, LOW, .1, wm), 0, LOW / 2, -BD)); S.add(at(box(.1, LOW, BD * 2, wm), -BW, LOW / 2, 0)); S.add(at(box(.1, LOW, BD * 2, wm), BW, LOW / 2, 0));
    for (const [x, z, w2, ry] of [[0, -BD, BW * 2, 0], [-BW, 0, BD * 2, Math.PI / 2], [BW, 0, BD * 2, Math.PI / 2]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w2, TOP - LOW), glass); p.position.set(x, (LOW + TOP) / 2, z); p.rotation.y = ry; P.add(p); S.add(at(box(ry ? .12 : w2, BH - TOP, ry ? w2 : .12, wm), x, (TOP + BH) / 2, z)); }
    for (const x of [-BW, -1.6, 0, 1.6, BW]) S.add(at(box(.08, TOP - LOW, .12, fr), x, (LOW + TOP) / 2, -BD)); for (const z of [-BD, -.9, .9, BD]) for (const x of [-BW, BW]) S.add(at(box(.12, TOP - LOW, .08, fr), x, (LOW + TOP) / 2, z));
    S.add(at(box(BW * 2, .06, .14, fr), 0, LOW, -BD)); for (const x of [-BW, BW]) S.add(at(box(.14, .06, BD * 2, fr), x, LOW, 0));
    /* 남쪽 벽: 창(괴물이 붙어 있던 곳)·문 */ S.add(at(box(1.0, BH, .1, wm), -2.7, BH / 2, BD)); S.add(at(box(1.3, BH, .1, wm), .45, BH / 2, BD)); S.add(at(box(1.1, BH - 2.2, .1, wm), 1.65, 2.2 + (BH - 2.2) / 2, BD)); S.add(at(box(1.0, BH, .1, wm), 2.7, BH / 2, BD)); S.add(at(box(2.0, 1.0, .1, wm), -1.2, .5, BD)); S.add(at(box(2.0, BH - 2.2, .1, wm), -1.2, 2.2 + (BH - 2.2) / 2, BD));
    { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.2), M(0xdfe9f5, { t: true, op: .25, r: .2 })); p.position.set(-1.2, 1.6, BD - .02); p.rotation.y = Math.PI; P.add(p); }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(BW * 2, BD * 2), M(0xeceff1, { r: .9 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = BH; S.add(ceil); S.add(at(box(1.4, .05, .18, M(0xffffff, { e: 0xf3f6ff, ei: 1.6 })), 0, BH - .03, .2));
    /* 문(안쪽) */ { const g = new THREE.Group(); g.position.set(1.6, 0, BD - .06); P.add(g); g.add(at(box(1.0, 2.2, .06, M(0xeceff1, { r: .6 })), 0, 1.1, 0)); g.add(at(box(.12, .04, .05, M(0x263238)), -.35, 1.1, -.06)); hit(c, g, 1.0, 2.2, .2, 0, 1.1, 0); obj('door', g, [1.6, 1.75], '문(광장으로)', 1.6); }
    /* ---- 서쪽: 운전대 ---- */
    { const g = new THREE.Group(); g.position.set(-BW + .45, 0, -.35); P.add(g); g.add(at(box(.8, .82, 3.4, M(0x546e7a, { r: .6 })), 0, .41, 0)); const top = new THREE.Mesh(new THREE.BoxGeometry(.85, .05, 3.45), M(0x263238)); top.position.set(0, .85, 0); g.add(top);
      const pan = new THREE.Group(); pan.position.set(.05, .95, 0); pan.rotation.z = -.5; g.add(pan); pan.add(at(box(.5, .04, 2.6, M(0x37474f, { m: .3, r: .5 })), 0, 0, 0));
      const btn = [[0xff1744, .35, -1.05, '비상 정지'], [0x00e676, .1, .95, '운행'], [0xffea00, -.1, .55, ''], [0x2979ff, -.1, .25, ''], [0xffea00, -.1, -.05, ''], [0x2979ff, -.1, -.35, '']]; btn.forEach(([cl, x, z]) => { const b = cyl(.055, .055, .05, M(cl, { e: cl, ei: .6, r: .4 }), 14); b.position.set(x, .045, z); pan.add(b); });
      const scr = screen(c, .62, .36, 256, 150, (q, w, h) => consoleScreen(q, w, h, false)); scr.position.set(.02, .03, .15); scr.rotation.set(-Math.PI / 2, 0, Math.PI / 2); pan.add(scr); r.conSc = scr;
      for (let i = 0; i < 3; i++) { const kb = cyl(.06, .06, .06, M(0xeceff1, { m: .3 }), 16); kb.position.set(-.13, .04, .02 + (i - 1) * .2 - .5); pan.add(kb); }
      const lb = label(c, .9, .16, '운전대 · 운행 설정', '#263238', '#ffe082', 18); lb.position.set(.43, .65, 0); lb.rotation.y = Math.PI / 2; g.add(lb);
      /* 풍속 화면 */ const mon = new THREE.Group(); mon.position.set(-.05, .88, -1.35); g.add(mon); mon.add(at(box(.08, .3, .08, M(0x263238)), 0, .15, 0)); mon.add(at(box(.05, .48, .66, M(0x212121)), 0, .5, 0)); const ws = screen(c, .62, .44, 256, 190, windScreen); ws.position.set(.03, .5, 0); ws.rotation.y = Math.PI / 2; mon.add(ws);
      const mg = new THREE.Group(); mg.position.set(-BW + .5, 0, -1.7); P.add(mg); hit(c, mg, .2, .55, .7, 0, 1.38, 0); obj('monitor', mg, [-1.7, -1.5], '풍속 기록 화면', 1.6);
      /* CCTV */ const cc = new THREE.Group(); cc.position.set(-.05, .88, 1.2); g.add(cc); cc.add(at(box(.05, .4, .55, M(0x212121)), 0, .45, 0)); const cs = screen(c, .5, .34, 192, 130, (q, w, h) => { q.fillStyle = '#0b1a14'; q.fillRect(0, 0, w, h); q.fillStyle = '#2e5c45'; q.fillRect(20, 70, 150, 40); q.strokeStyle = '#9ccc65'; q.lineWidth = 3; q.beginPath(); q.moveTo(60, 0); q.lineTo(80, 120); q.stroke(); TXT(q, 'CAM 1 타는 곳', w / 2, 16, 14, '#c5e1a5'); }); cs.position.set(.03, .45, 0); cs.rotation.y = Math.PI / 2; cc.add(cs);
      const cg = new THREE.Group(); cg.position.set(-BW + .5, 0, 1.0); P.add(cg); hit(c, cg, .2, .45, .6, 0, 1.33, 0); obj('cctv', cg, [-1.7, 1.0], 'CCTV 화면', 1.5);
      const kg = new THREE.Group(); kg.position.set(-BW + .5, 0, -.35); P.add(kg); hit(c, kg, .6, .3, 1.4, 0, 1.0, 0); obj('console', kg, [-1.6, -.3], '운전대', 1.5);
      col(-BW + .45, -1.4, .5); col(-BW + .45, -.35, .5); col(-BW + .45, .7, .5); col(-BW + .45, 1.2, .5); }
    /* 운전원 의자 */ { const g = new THREE.Group(); g.position.set(-1.75, 0, .4); P.add(g); g.add(at(cyl(.25, .25, .08, M(0x263238), 14), 0, .5, 0)); g.add(at(box(.45, .5, .06, M(0x263238)), 0, .8, .22)); g.add(at(cyl(.03, .03, .45, M(0x90a4ae), 6), 0, .25, 0)); col(-1.75, .4, .3); }
    /* ---- 북쪽 책상: 무전기 ---- */
    { const g = new THREE.Group(); g.position.set(.6, 0, -BD + .35); P.add(g); g.add(at(box(2.4, .05, .6, M(0x8d6e63, { r: .7 })), 0, .78, 0)); for (const x of [-1.1, 1.1]) g.add(at(box(.05, .78, .55, M(0x6d4c41)), x, .39, 0));
      const rd = new THREE.Group(); rd.position.set(-.3, .8, 0); g.add(rd); rd.add(at(box(.5, .22, .3, M(0x37474f, { m: .3 })), 0, .11, 0)); rd.add(at(box(.2, .08, .02, M(0x69f0ae, { e: 0x00c853, ei: 1 })), -.08, .15, .16)); rd.add(at(cyl(.008, .008, .5, M(0x212121), 4), .2, .45, -.05)); rd.add(at(box(.08, .14, .05, M(0x212121)), .32, .1, .12)); const led = sph(.02, M(0xff1744, { e: 0xff1744, ei: 2 }), 6); led.position.set(.18, .18, .16); rd.add(led); r.radioLed = led;
      g.add(at(box(.3, .03, .22, M(0x1565c0)), .6, .8, .05)); g.add(at(cyl(.05, .05, .1, M(0xffffff), 10), .95, .85, -.1));
      const rg = new THREE.Group(); rg.position.set(.3, 0, -BD + .35); P.add(rg); hit(c, rg, .6, .5, .4, 0, 1.0, 0); obj('radio', rg, [.3, -1.0], '무전기', 1.5); col(.6, -BD + .35, .6); col(-.5, -BD + .35, .5); col(1.6, -BD + .35, .5); }
    /* 탑승 기록부(바닥) + 솜사탕 */
    { const g = new THREE.Group(); g.position.set(-.3, 0, -.9); P.add(g); const bk = new THREE.Mesh(new THREE.BoxGeometry(.42, .03, .3), M(0x1565c0)); bk.position.y = .015; bk.rotation.y = .3; g.add(bk); const pg = new THREE.Mesh(new THREE.PlaneGeometry(.38, .27), M(0xfffde7)); pg.rotation.set(-Math.PI / 2, 0, .3); pg.position.y = .032; g.add(pg); r.book = g; obj('log', g, [-.3, .3], '탑승 기록부', 1.5); }
    { const d = samoyed(c, 1); P.add(d); r.dog = d; const ball = sph(.08, M(0xe53935, { r: .5 }), 10); ball.visible = false; d.userData.head.add(ball); ball.position.set(0, -.12, .28); r.dogBall = ball; const g = new THREE.Group(); P.add(g); hit(c, g, .8, .9, 1.2, 0, .45, 0); r.dogHit = g; obj('dog', g, [.3, .4], '하얀 털북숭이', 1.6); }
    { const g = new THREE.Group(); g.position.set(2.45, 0, -1.85); P.add(g); g.add(at(cyl(.55, .6, .14, M(0x8d6e63, { r: 1 }), 18), 0, .07, 0)); g.add(at(cyl(.45, .45, .06, M(0xe1bee7, { r: 1 }), 18), 0, .13, 0)); const lb = label(c, .6, .14, '솜사탕', '#ffffff', '#8e24aa', 16); lb.position.set(0, .22, .58); g.add(lb); col(2.45, -1.85, .55); }
    /* 동쪽: 난로·옷걸이·기둥 그림·시계 */
    { const g = new THREE.Group(); g.position.set(BW - .35, 0, .3); P.add(g); g.add(at(box(.3, .6, .8, M(0xb71c1c, { r: .5 })), 0, .3, 0)); for (let i = 0; i < 5; i++) g.add(at(box(.02, .4, .7, M(0xff6e40, { e: 0xff3d00, ei: .9 })), -.16, .32, 0).translateZ(0).translateY(0)); col(BW - .35, .3, .45); obj('heater', g, [2.0, .3], '전기 난로', 1.4); }
    { const g = new THREE.Group(); g.position.set(BW - .4, 0, 1.95); P.add(g); g.add(at(cyl(.03, .04, 1.8, M(0x5d4037), 6), 0, .9, 0)); for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; g.add(at(box(.3, .03, .03, M(0x5d4037)), Math.cos(a) * .12, 1.75, Math.sin(a) * .12).rotateY(-a)); }
      const coat = new THREE.Mesh(new THREE.CylinderGeometry(.18, .32, 1.0, 12), M(0xf5f5ef, { r: 1, map: c.ctex(64, 64, (q, w, h) => { q.fillStyle = '#f5f5ef'; q.fillRect(0, 0, w, h); SEED = 3391; for (let i = 0; i < 300; i++) { q.fillStyle = `rgba(200,200,190,${rr() * .5})`; q.fillRect(rr() * w, rr() * h, 2, 2); } }) })); coat.position.set(-.1, 1.22, 0); g.add(coat); const hat = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0xc62828, { r: .9 })); hat.position.set(.05, 1.82, 0); g.add(hat);
      const ph = new THREE.Mesh(new THREE.PlaneGeometry(.14, .1), M(0xd7ccc8)); ph.position.set(-.29, 1.3, .1); ph.rotation.y = -Math.PI / 2; g.add(ph); col(BW - .4, 1.95, .4); obj('coat', g, [1.9, 1.6], '하얀 털외투', 1.5); }
    { const g = new THREE.Group(); g.position.set(-2.7, 1.65, BD - .06); g.rotation.y = Math.PI; P.add(g); const tm = frameBox(c, .8, .55, c.ctex(256, 176, (q, w, h) => { q.fillStyle = '#eceff1'; q.fillRect(0, 0, w, h); q.strokeStyle = '#1565c0'; q.lineWidth = 4; q.beginPath(); q.moveTo(10, 160); q.lineTo(246, 20); q.stroke(); for (let i = 1; i <= 7; i++) { const x = 10 + i * 29.5, y = 160 - i * 17.5; q.fillStyle = '#78909c'; q.fillRect(x - 3, y, 6, h - y); TXT(q, String(i), x, y - 10, 16, '#263238'); } TXT(q, '🌀', 216, 58, 22); TXT(q, '리프트 기둥', 70, 22, 20, '#0d47a1'); }), 0x455a64); g.add(tm); obj('towers', g, [-2.0, 1.9], '기둥 그림', 1.6); }
    { const g = new THREE.Group(); g.position.set(.45, 2.15, BD - .06); g.rotation.y = Math.PI; P.add(g); g.add(at(cyl(.2, .2, .05, M(0x263238), 20).rotateX(Math.PI / 2), 0, 0, -.02)); const fc = screen(c, .34, .34, 128, 128, (q, w, h) => { q.fillStyle = '#ffffff'; q.beginPath(); q.arc(64, 64, 62, 0, 7); q.fill(); q.fillStyle = '#263238'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; q.fillRect(64 + Math.sin(a) * 52 - 2, 64 - Math.cos(a) * 52 - 2, 4, 4); } TXT(q, '12', 64, 22, 14, '#263238'); TXT(q, '6', 64, 108, 14, '#263238'); TXT(q, '3', 108, 66, 14, '#263238'); TXT(q, '9', 20, 66, 14, '#263238'); q.strokeStyle = '#111'; q.lineCap = 'round'; q.lineWidth = 6; q.beginPath(); q.moveTo(64, 64); const ah = (7 + 25 / 60) / 12 * Math.PI * 2; q.lineTo(64 + Math.sin(ah) * 28, 64 - Math.cos(ah) * 28); q.stroke(); q.lineWidth = 3.5; q.beginPath(); q.moveTo(64, 64); const am = 25 / 60 * Math.PI * 2; q.lineTo(64 + Math.sin(am) * 46, 64 - Math.cos(am) * 46); q.stroke(); }); fc.position.z = .02; g.add(fc); obj('clock', g, [.45, 1.6], '벽시계', 1.6); }
    { const g = new THREE.Group(); g.position.set(0, 0, -BD); P.add(g); hit(c, g, 3.0, 1.6, .1, -1.5, 1.7, 0); obj('view', g, [-.9, -1.2], '북쪽 창 밖', 1.8); }
    P.add(flatten(c, S));
    r.fade = fader(c); P.add(r.fade);
    return r;
  },
  objects: {
    door(a, sel) { if (sel) return a.wrongItem(); if (a.flag('liftOn')) a.setFlag('dogOut'); a.goRoom(1); },
    dog(a, sel) { if (a.flag('liftOn')) { if (sel) return a.wrongItem(); return a.toast('솜사탕이 문 앞에서 꼬리를 붕붕! “멍!” 같이 나가자는 것 같아요.', 1800); }
      if (a.flag('dogMoved')) { if (sel) return a.wrongItem(); return a.toast('솜사탕이 방석에 누워 빨간 공을 꼭 물고 있어요. 행복해 보여요!', 1800); }
      if (sel === 'ball') { a.take('ball'); a.setFlag('dogMoved'); a.done('dog'); a.toast('빨간 공을 보이자 솜사탕이 기록부를 박차고 폴짝! 공을 받아 물고 제 방석으로 쏙 들어갔어요.', 2800); return; }
      if (sel) return a.wrongItem(); a.look('🐾 하얀 털북숭이', R3H.dog(), 'n3_dog'); },
    log(a, sel) { if (sel === 'ball') return room3.objects.dog(a, sel); if (sel) return a.wrongItem(); if (!a.flag('dogMoved')) return a.toast('솜사탕이 탑승 기록부 위에 납작 엎드려 있어요. 손을 뻗으니 “으르릉~” (놀아 달라는 소리 같아요)', 2600); a.done('log'); a.look('📋 탑승 기록부', R3H.log(), 'n3_log'); },
    monitor(a) { a.done('monitor'); a.look('🌀 7번 기둥 풍속 기록', R3H.monitor(), 'n3_wind'); },
    clock(a) { a.done('clock'); a.toast('벽시계: 7시 25분. 해돋이(7시 38분)까지 13분!', 2200); },
    radio(a) { a.setFlag('heardRadio'); a.done('radio'); a.look('📻 무전기', R3H.radio(a.flag('liftOn')), a.flag('liftOn') ? 'n3_radio2' : 'n3_radio'); },
    coat(a) { a.done('coat'); a.look('🧥 하얀 털외투', R3H.coat(), 'n3_coat'); },
    towers(a) { a.done('towers'); a.look('🗼 리프트 기둥 그림', R3H.towers(), 'n3_towers'); },
    console(a, sel) { if (sel) return a.wrongItem(); if (a.flag('liftOn')) return a.toast('리프트가 초속 3 m로 힘차게 돌아요. 화면: 어린이 탑승 의자 36번 대기 중.', 2200);
      a.lock({ type: 'dial', title: '🎛️ 운전대 · 운행 설정', intro: '<p>운전대 화면: “세 가지를 맞추고 <b>운행</b>을 누르세요.”</p><div class="paper" style="font-size:15px">① 최근 10분 <b>평균 풍속</b>(초속 m) — 10 이상이면 운행 금지<br>② 리프트 <b>속력</b>(초속 m) — 해돋이 3분 전까지 꼭대기 도착<br>③ <b>어린이 탑승 의자</b> 번호 — 그 의자가 올 때 천천히</div>', wheels: [Array.from({ length: 16 }, (_, i) => String(i)), ['1.5', '2.0', '2.5', '3.0', '3.5', '4.0'], ['12', '24', '30', '36', '48', '60']], answer: ['8', '3.0', '36'],
        no: '삐— 설정이 맞지 않아요. 풍속 화면·시계·포스터·안내도·기록부·광장 안내판을 다시 맞춰 봐요.', ok: '띠링! 초록불이 켜지고… 위이잉— 큰 바퀴가 돌기 시작했어요!',
        onSolve: () => { a.setFlag('liftOn'); a.setFlag('heardRadio'); LIFT.t = 0; a.done('console'); a.done('monitor'); a.done('clock'); a.done('log'); setTimeout(() => a.toast('창밖으로 의자들이 스르르 움직여요. 위쪽 의자에서 “와아아!” 함성이 들려요!', 2600), 1600); setTimeout(() => a.look('📻 무전기', R3H.radio(true), 'n3_radio2'), 4600); } }); },
    heater(a) { a.toast('빨갛게 달아오른 전기 난로. 솜사탕이 추울까 봐 켜 두셨나 봐요.', 1800); },
    view(a) { a.toast(a.flag('liftOn') ? '북쪽 창 밖으로 의자들이 줄지어 산을 올라가요!' : '북쪽 창 밖, 리프트 줄이 산 위로 까마득히 이어져요. 의자마다 친구들이 매달려 꼼짝 않고 있어요.', 2200); },
    cctv(a) { a.toast(a.flag('liftOn') ? 'CCTV: 타는 곳에 아무도 없어요. 36번 의자가 기다리고 있어요.' : 'CCTV 화면: 텅 빈 타는 곳. 바닥 배수구 근처에 뭔가 반짝였던 것 같아요.', 2000); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2); const C = r.camR;
    if (S.room === 2) { if (!a.flag('r3in')) a.setFlag('r3in'); roomView(r, a, 0x26304f, 30, 260, 300); if (C) { r.sky.position.copy(C.position); snowStep(r.snow, dt, C.position, 1, [-BW - .1, BW + .1, -BD - .1, BD + .1]); } }
    liftTick(dt, a, live); plazaStep(r.W, tt, LIFT.off);
    /* 솜사탕: 기록부 위 → 방석 → 문 앞 */
    const d = r.dog, u = d.userData; let px, pz, ry, lie = 0;
    if (a.flag('liftOn')) { px = 1.0; pz = 1.6; ry = Math.PI * .8; } else if (a.flag('dogMoved')) { px = 2.45; pz = -1.85; ry = -2.4; lie = 1; } else { px = -.3; pz = -.95; ry = .5; lie = 1; }
    d.position.x += (px - d.position.x) * Math.min(1, dt * 3); d.position.z += (pz - d.position.z) * Math.min(1, dt * 3); d.rotation.y = ry; u.body.position.y = lie ? -.2 : 0; u.legs.forEach((l, i) => l.rotation.x = lie ? (i < 2 ? -1.3 : 1.3) : 0);
    u.tail.rotation.z = Math.sin(tt * (lie ? 4 : 9)) * .5; u.head.rotation.y = Math.sin(tt * .8) * .35; u.head.rotation.x = lie ? .15 : 0; r.dogBall.visible = a.flag('dogMoved'); r.dogHit.position.set(d.position.x, 0, d.position.z);
    r.book.visible = true; if (r.radioLed) r.radioLed.material.emissiveIntensity = a.flag('heardRadio') ? .4 : 1 + 1.5 * Math.max(0, Math.sin(tt * 6));
    if (r.warm) r.warm.intensity = 2.4 + .2 * Math.sin(tt * 3);
    if (a.flag('liftOn') && !r.conOk) { r.conOk = 1; redraw(r.conSc.material.map, (q, w, h) => consoleScreen(q, w, h, true)); }
  },
};
/* ===================== 내보내기 ===================== */
export default {
  id: 'g5-skilift-3d', title: '하늘봉 리프트와 눈털보 발자국', emoji: '🎿', subtitle: '5학년 · 수학 · 과학', grade: 5, homeUrl: '../../',
  theme: { gold: '#ffd180', night: '#141b36', panel: 'rgba(22,30,58,.94)', box1: '#4fc3f7', box2: '#3949ab', line: 'rgba(255,209,128,.45)' },
  story: '<p>1월 1일 새벽, 우리 5학년은 <b>하늘봉 스키장</b>으로 겨울 캠프를 왔어요. 오늘은 <b>새해 해맞이 특별 운행</b>! 6시 50분, 친구들과 선생님은 첫 리프트를 타고 산꼭대기 <b>해맞이 전망대</b>로 출발했어요.</p><p>나는 부츠가 맞지 않아 스키 하우스 대여실에 남았어요. 선생님이 손을 흔드셨죠. “털보 할아버지께 말해 뒀으니 <b>다음 의자</b>로 올라와!”</p><p>그런데 6시 55분, 리프트가 <b>뚝</b> 멈췄어요. 직원 뒷문은 바람에 쾅 닫혀 잠겨 버렸고, 창밖 눈밭에는 <b>사람 발보다 몇 배 큰 둥근 발자국</b>이 산 위로 이어져 있어요. 산 위에서는 “우우우—” 낮은 소리…</p><p>스키장 사람들이 하던 이야기가 떠올라요. <b>“눈 오는 새벽이면 설인 눈털보가 리프트를 멈춘대.”</b> 해돋이는 <b>7시 38분</b>. 친구들에게 가야 해요!</p>',
  winText: '<p>전망대 난간에서 친구들과 나란히 새해 첫 해를 봤어요. 선생님이 웃으며 말씀하셨어요. “리프트를 다시 돌린 게 우리 반 꼬마라니! 털보 할아버지가 무전으로 다 들려주셨어.”</p><p>눈털보의 정체는 설피를 신고 7번 기둥에 올라가 얼음을 깬 <b>털보 할아버지</b>, 창에 붙은 괴물은 구조견 <b>솜사탕</b>, “우우우—”는 추위를 이기려는 친구들의 노래였어요. 1984년 신문 속 눈털보도… 젊은 털보 할아버지였고요!</p><p>솜사탕이 내 장갑을 핥았어요. 새해 복 많이 받아, 솜사탕! 🌅</p>',
  titles: ['🏆 하늘봉 리프트 운전왕', '🌅 새해 첫 해 지킴이', '🎿 꼬마 구조대원', '❄️ 눈털보 탐정'],
  items: {
    pole: { n: '스키 폴', e: '🦯', d: '내 키에 맞는 100 cm 폴. 끝이 뾰족한 쇠 막대예요.' },
    magnet: { n: '강한 자석', e: '🧲', d: '자석 낚시 놀이의 강한 자석. 쇠붙이가 착 달라붙어요.' },
    magnetPole: { n: '자석 낚싯대', e: '🎣', d: '폴 끝에 자석을 묶었어요. 손이 안 닿는 곳의 쇠붙이를 낚아 올려요.' },
    ball: { n: '빨간 공', e: '🔴', d: '구조견 솜사탕이 제일 좋아하는 공.' },
    opKey: { n: '운전실 열쇠', e: '🗝️', d: '꼬리표에 ‘운전실’. 광장 동쪽 리프트 운전실 문 열쇠예요.' },
  },
  combos: [['pole', 'magnet', 'magnetPole', '폴 끝에 자석을 꽁꽁 묶었어요! 자석 낚싯대 완성 🎣']],
  rooms: [room1, room2, room3],
};
