/* 3학년 「쇠돌 광산의 수상한 방송」 — 방 3개 (수정 동굴을 가운데 두고 오가는 구조)
   소나기 오는 오후, 문 닫은 옛 광산의 광부 램프실(쇠문이 쾅 잠김) → 큰 바람개비(환풍기)를 멈추고 날개 사이로
   → 반딧불 벌레가 별처럼 빛나는 둥근 수정 동굴(지하 호수·폭포) ↔ 갱내 방송실(1975년 그대로)
   → 촛불로 바람이 불어오는 쪽을 찾고, 수문을 막아 폭포를 멈춘 뒤 폭포 뒤 숨은 굴로 걸어 나가요(소나기 뒤 무지개)
   반전 ① 녹음기 속 “거기 누구 있니?” 목소리는 지금 말하는 사람이 아니라 1975년에 남긴 녹음
   반전 ② 녹음 속 아이 ‘은별’ = 무뚝뚝한 관장 할머니(김은별). 어릴 때 똑같이 갇혔다가 고양이를 따라 나온 길을 남겨 둠
   교과: 수학(곱셈 24×4와 뺄셈 / 시간의 덧셈 3분 20초 + 2분 55초 / 평면도형: 직각) · 과학(동물의 생활: 생김새와 사는 곳 /
         물질의 상태: 고체·액체·기체, 움직이는 공기 = 바람) · 사회(옛날과 오늘날의 통신 수단) */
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
function rockTex(c, rep, base = [96, 84, 72], o = {}) {
  return c.ctex(512, 512, (g, w, h) => {
    g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 300; i++) { const v = (rr() - .5) * (o.amp || 46); g.fillStyle = `rgba(${shade(base, v)},.5)`; g.beginPath(); g.ellipse(rr() * w, rr() * h, 10 + rr() * 50, 6 + rr() * 26, rr() * 3, 0, 7); g.fill(); }
    g.strokeStyle = `rgba(${shade(base, -55)},.55)`; for (let i = 0; i < (o.cracks ?? 26); i++) { g.lineWidth = 1 + rr() * 2.5; g.beginPath(); let x = rr() * w, y = rr() * h; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (rr() - .5) * 70; y += rr() * 40; g.lineTo(x, y); } g.stroke(); }
    if (o.spark) for (let i = 0; i < o.spark; i++) { g.fillStyle = o.sparkCol || 'rgba(220,230,255,.9)'; const s = 1 + rr() * 1.6; g.fillRect(rr() * w, rr() * h, s, s); }
    if (o.vein) for (let i = 0; i < o.vein; i++) { g.strokeStyle = o.veinCol || 'rgba(190,170,140,.5)'; g.lineWidth = 2 + rr() * 4; g.beginPath(); const y = rr() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + (rr() - .5) * 90, w * .7, y + (rr() - .5) * 90, w, y + (rr() - .5) * 40); g.stroke(); }
  }, rep);
}
/* 울퉁불퉁한 둥근 동굴 껍데기 (안쪽에서 보이게). holes: [{ang, w, y0, y1}] 각도 방향의 면을 지워 굴 입구를 냄 */
function caveShell(c, R, sy, cy, holes, mat, amp = .8) {
  const { THREE } = c; const geo = new THREE.SphereGeometry(R, 84, 46); const p = geo.attributes.position; const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(); const d = 1 + amp / R * (nz3(n.x * 4, n.y * 4, n.z * 4) * 1.4 + nz3(n.x * 11 + 3, n.y * 11, n.z * 11) * .4); v.multiplyScalar(d); v.y = v.y * sy + cy; p.setXYZ(i, v.x, v.y, v.z); }
  const idx = geo.index.array, keep = [], up = [];
  for (let i = 0; i < idx.length; i += 3) { let cx = 0, cyy = 0, cz = 0; for (let k = 0; k < 3; k++) { cx += p.getX(idx[i + k]); cyy += p.getY(idx[i + k]); cz += p.getZ(idx[i + k]); } cx /= 3; cyy /= 3; cz /= 3;
    if (cyy < -.4) continue; const ang = Math.atan2(cz, cx); let drop = false;
    for (const hl of holes) { let da = Math.abs(ang - hl.ang); if (da > Math.PI) da = 2 * Math.PI - da; if (da < hl.w && cyy > hl.y0 && cyy < hl.y1) drop = true; }
    if (!drop) { keep.push(idx[i], idx[i + 1], idx[i + 2]); if (cyy > 4.2) up.push([idx[i], idx[i + 1], idx[i + 2]]); } }
  geo.setIndex(keep); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat); m.userData.up = up; m.userData.pos = p; return m;
}
/* 천장에 붙은 동굴 반딧불(빛 벌레) + 늘어진 실 */
function glowworms(c, shell, n, cols) {
  const { THREE } = c; const g = new THREE.Group(); const p = shell.userData.pos, up = shell.userData.up; const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
  const dot = c.ctex(32, 32, q => { const r = q.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.3, 'rgba(255,255,255,.7)'); r.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = r; q.fillRect(0, 0, 32, 32); });
  const layers = cols.map(() => []), lines = [];
  for (let i = 0; i < n; i++) { const t = up[Math.floor(rr() * up.length)]; A.fromBufferAttribute(p, t[0]); B.fromBufferAttribute(p, t[1]); C.fromBufferAttribute(p, t[2]); let u = rr(), w = rr(); if (u + w > 1) { u = 1 - u; w = 1 - w; } const P = A.clone().multiplyScalar(1 - u - w).addScaledVector(B, u).addScaledVector(C, w); const toC = new THREE.Vector3(-P.x, 3 - P.y, -P.z).normalize(); P.addScaledVector(toC, .12 + rr() * .1);
    layers[i % cols.length].push(P.x, P.y, P.z); if (i % 7 === 0) { const L = .08 + rr() * .25; lines.push(P.x, P.y, P.z, P.x, P.y - L, P.z); } }
  const mats = cols.map(([col, size]) => new THREE.PointsMaterial({ color: col, size, map: dot, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));
  layers.forEach((arr, i) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); g.add(new THREE.Points(geo, mats[i])); });
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3)); g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x6fd8e8, transparent: true, opacity: .09, depthWrite: false })));
  g.userData.mats = mats; return g;
}
function crystalCluster(c, col, n, s) {
  const { THREE } = c; const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .6, roughness: .12, metalness: 0, transparent: true, opacity: .9 });
  for (let i = 0; i < n; i++) { const h = s * (.35 + rr() * .9), r = s * (.06 + rr() * .07); const pr = new THREE.Group(); const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.05, h, 6), m); body.position.y = h / 2; pr.add(body); const tip = new THREE.Mesh(new THREE.ConeGeometry(r, r * 2.2, 6), m); tip.position.y = h + r * 1.1; pr.add(tip); pr.rotation.set((rr() - .5) * 1.1, rr() * 6, (rr() - .5) * 1.1); pr.position.set((rr() - .5) * s * .5, 0, (rr() - .5) * s * .5); g.add(pr); }
  return g;
}
function stalag(c, h, r, m, down = false) { const { THREE } = c; const g = new THREE.Mesh(new THREE.ConeGeometry(r, h, 9, 3), m); const p = g.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); const k = 1 + .18 * Math.sin(y * 7 + i); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.geometry.computeVertexNormals(); if (down) g.rotation.x = Math.PI; return g; }
function boulder(c, s, m, seed = 1) { if (c.nat) return c.nat.rock(s, m, seed); const { THREE } = c; const geo = new THREE.IcosahedronGeometry(s, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 1 + .22 * nz3(x * 3 + seed, y * 3, z * 3 - seed); p.setXYZ(i, x * k, y * k * .75, z * k); } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); }
/* ---------- 고양이 (검은 털 + 흰 양말) ---------- */
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function cat(c, o = {}) { const m = c.MD && c.MD('catB'); if (!m) return catOld(c, o); const g = new c.THREE.Group(); g.add(m); const n = k => c.byName(m, k);  return { g, head: n('head'), legs: [0, 1, 2, 3].map(k => n('leg' + k)), tail: n('tail'), segs: [0, 1, 2, 3, 4, 5].map(() => new c.THREE.Group()) }; }
function catOld(c, o = {}) {
  const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const fur = M(o.fur ?? 0x1f1c24, { r: .85 }), white = M(0xf4f4f4, { r: .8 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(.15, 14, 10), fur); body.scale.set(1, .92, 1.7); body.position.set(0, .27, 0); g.add(body);
  g.add(at(sph(.08, white, 10), 0, .25, .17));
  const head = new THREE.Group(); head.position.set(0, .42, .25); g.add(head); head.add(sph(.115, fur, 14));
  for (const k of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.045, .09, 4), fur); e.position.set(k * .065, .1, -.01); e.rotation.z = -k * .25; head.add(e); head.add(at(sph(.026, M(0xc6ff00, { e: 0x9ccc00, ei: .5, r: .3 }), 8), k * .045, .02, .095)); head.add(at(sph(.012, M(0x111111), 6), k * .045, .02, .118)); }
  head.add(at(sph(.05, white, 10), 0, -.035, .08)); head.add(at(sph(.014, M(0xf48fb1), 6), 0, -.012, .122));
  const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([kx, kz]) => { const l = new THREE.Group(); l.position.set(kx * .07, .2, kz * .15); g.add(l); l.add(at(cyl(.032, .03, .12, fur, 8), 0, -.06, 0)); l.add(at(cyl(.033, .035, .09, white, 8), 0, -.155, 0)); return l; });
  const tail = new THREE.Group(); tail.position.set(0, .32, -.24); g.add(tail); let par = tail; const segs = [];
  for (let i = 0; i < 6; i++) { const s = new THREE.Group(); s.position.y = i ? .07 : 0; s.rotation.x = i ? -.22 : -.55; par.add(s); s.add(at(cyl(.024, .028, .08, fur, 6), 0, .04, 0)); segs.push(s); par = s; }
  return { g, head, legs, tail, segs };
}
/* ---------- 광산 물건 ---------- */
function helmetM(c, col = 0xf2c230) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const m = M(col, { r: .45 }); const dome = new THREE.Mesh(new THREE.SphereGeometry(.15, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), m); g.add(dome); const brim = cyl(.19, .19, .015, m, 20); g.add(brim); g.add(at(cyl(.035, .035, .03, M(0x444444, { r: .5 }), 10), 0, .08, .14)); g.children[2].rotation.x = Math.PI / 2; const lens = at(cyl(.028, .028, .005, M(0xfff6d0, { e: 0xfff0b0, ei: .2 }), 10), 0, .08, .157); lens.rotation.x = Math.PI / 2; g.add(lens); g.userData.lens = lens; return g; }
function timberFrame(c, w, h, m, post = .2) { const { THREE, box, at } = c; const g = new THREE.Group(); for (const k of [-1, 1]) { const p = at(box(post, h, post, m), k * (w / 2), h / 2, 0); p.rotation.z = k * .04; g.add(p); } g.add(at(box(w + post * 2.2, post * 1.1, post * 1.1, m), 0, h + post * .4, 0)); return g; }
/* 오픈 릴 녹음기: 위에 릴 두 개 (y축으로 돔) */
function reelDeck(c, o = {}) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const W = o.w || .62, D = o.d || .4;
  g.add(at(box(W, .14, D, M(0x5d5650, { r: .55 })), 0, .07, 0)); g.add(at(box(W - .03, .01, D - .03, M(0xcfcac0, { r: .4, m: .3 })), 0, .145, 0));
  const reelT = c.ctex(128, 128, (q, w, h) => { q.fillStyle = '#c8c8cc'; q.beginPath(); q.arc(64, 64, 62, 0, 7); q.fill(); q.fillStyle = '#4e342e'; q.beginPath(); q.arc(64, 64, 46, 0, 7); q.fill(); q.fillStyle = '#c8c8cc'; q.beginPath(); q.arc(64, 64, 16, 0, 7); q.fill(); q.fillStyle = '#7a7a80'; for (let k = 0; k < 3; k++) { const a = k * 2.094; q.beginPath(); q.ellipse(64 + Math.cos(a) * 34, 64 + Math.sin(a) * 34, 11, 11, 0, 0, 7); q.fill(); } q.fillStyle = '#333'; q.beginPath(); q.arc(64, 64, 5, 0, 7); q.fill(); });
  const reels = [-1, 1].map(k => { const r = new THREE.Group(); r.position.set(k * W * .25, .16, -D * .08); g.add(r); const d = new THREE.Mesh(new THREE.CylinderGeometry(W * .2, W * .2, .016, 28), [M(0xb0b0b4, { r: .4 }), new THREE.MeshStandardMaterial({ map: reelT, roughness: .5 }), new THREE.MeshStandardMaterial({ map: reelT, roughness: .5 })]); r.add(d); return r; });
  g.add(at(box(W * .5, .005, .012, M(0x3e2723)), 0, .162, D * .12));
  const keys = [0xeeeeee, 0xeeeeee, 0xd32f2f, 0xeeeeee, 0x43a047]; keys.forEach((col, i) => g.add(at(box(.05, .03, .05, M(col, { r: .5 })), -W * .3 + i * .065, .16, D * .36)));
  const vu = [-1, 1].map(k => { const s = screen(c, .1, .05, 64, 32, (q, w, h) => { q.fillStyle = '#ffe9a8'; q.fillRect(0, 0, w, h); q.strokeStyle = '#333'; q.beginPath(); q.arc(w / 2, h, h * .8, Math.PI * 1.15, Math.PI * 1.85); q.stroke(); q.fillStyle = '#c62828'; q.fillRect(w * .72, 4, w * .2, 3); }); s.rotation.x = -Math.PI / 2; s.position.set(W * .3 + k * .06 - .06, .152, D * .3); g.add(s); return s; });
  const needle = [-1, 1].map(k => { const n = at(box(.003, .002, .035, M(0x111111)), W * .3 + k * .06 - .06, .156, D * .32); g.add(n); return n; });
  return { g, reels, needle };
}
function hornSpeaker(c, m) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const horn = new THREE.Mesh(new THREE.CylinderGeometry(.24, .05, .42, 20, 1, true), m || M(0x8d9a8a, { r: .5, side: THREE.DoubleSide })); horn.rotation.x = Math.PI / 2; horn.position.z = .21; g.add(horn); g.add(at(box(.14, .14, .14, M(0x4b5b4b, { r: .6 })), 0, 0, -.04)); return g; }
/* ---------- 바깥: 비 갠 하늘·마을 ---------- */
function skyTex2(c) {
  return c.ctex(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h * .5); gr.addColorStop(0, '#4f86c6'); gr.addColorStop(.55, '#8fbde6'); gr.addColorStop(.9, '#d9ecf7'); gr.addColorStop(1, '#eef6f6'); g.fillStyle = gr; g.fillRect(0, 0, w, h * .5); g.fillStyle = '#c9dbe0'; g.fillRect(0, h * .5, w, h * .5);
    const r = g.createRadialGradient(w * .62, h * .2, 0, w * .62, h * .2, w * .16); r.addColorStop(0, 'rgba(255,252,230,1)'); r.addColorStop(.2, 'rgba(255,245,200,.6)'); r.addColorStop(1, 'rgba(255,245,200,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h * .5);
    for (let i = 0; i < 34; i++) { const x = rr() * w, y = h * (.1 + rr() * .34), cw = 30 + rr() * 90; const dark = i % 3 === 0; for (let k = 0; k < 5; k++) { g.fillStyle = dark ? `rgba(150,160,175,${.35 + rr() * .2})` : `rgba(255,255,255,${.55 + rr() * .35})`; g.beginPath(); g.ellipse(x + (rr() - .5) * cw, y + (rr() - .5) * 10, cw * (.3 + rr() * .4), 8 + rr() * 12, 0, 0, 7); g.fill(); } }
  });
}
function rainbowMesh(c, R, wdt) {
  const { THREE } = c; const tex = c.ctex(256, 8, (g, w, h) => { const cols = ['rgba(150,60,200,0)', 'rgba(150,60,200,.55)', 'rgba(60,90,230,.6)', 'rgba(60,170,230,.6)', 'rgba(70,200,90,.6)', 'rgba(250,230,60,.65)', 'rgba(255,150,40,.62)', 'rgba(240,50,50,.6)', 'rgba(240,50,50,0)']; const gr = g.createLinearGradient(0, 0, w, 0); cols.forEach((cc, i) => gr.addColorStop(i / (cols.length - 1), cc)); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const geo = new THREE.RingGeometry(R - wdt, R, 96, 1, 0, Math.PI); const uv = geo.attributes.uv, p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const rad = Math.hypot(p.getX(i), p.getY(i)); uv.setXY(i, (rad - (R - wdt)) / wdt, .5); }
  return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }));
}
function roundTree(c, h, rad, col, trunkCol = 0x5d4037) { const { THREE, M, cyl, at } = c; if (c.nat) return c.nat.tree(h, rad, M(col, { r: .85 }), M(trunkCol, { r: .9 }), rr); const g = new THREE.Group(); g.add(at(cyl(rad * .12, rad * .16, h * .45, M(trunkCol, { r: .9 }), 7), 0, h * .22, 0)); const lm = M(col, { r: .85 }); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(rad * (.62 + rr() * .3), 1), lm); b.position.set((rr() - .5) * rad * .8, h * .55 + rr() * h * .3, (rr() - .5) * rad * .8); g.add(b); } return g; }
function house(c, w, d, wallM, roofM, o = {}) { const { THREE, box, at } = c; const h = new THREE.Group(); h.add(at(box(w, 1.9, d, wallM), 0, .95, 0)); const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * .78, 1.1, 4), roofM); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); rf.position.y = 2.45; h.add(rf); if (o.winM) for (const k of [-.45, .45]) h.add(at(box(.5, .5, .02, o.winM), k * w * .7, 1.1, d / 2 + .02)); return h; }
/* 흐르는 물 무늬 (폭포·빗줄기) */
function streakTex(c, col = '200,230,255', n = 70, a = .6) { return c.ctex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < n; i++) { const x = rr() * w, y = rr() * h, L = 20 + rr() * 70; const gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(.5, `rgba(${col},${a * (.4 + rr() * .6)})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(x, y, 1.5 + rr() * 3, L); g.fillRect(x, y - h, 1.5, L); } }); }
const HITM = { m: null }; function hit(c, g, w, h, d, x = 0, y = 0, z = 0) { if (!HITM.m) HITM.m = new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }); const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), HITM.m); m.position.set(x, y, z); g.add(m); return m; }
/* ================= 그림(SVG) ================= */
const SV = (vb, w, inner, bg = '#fffdf6') => `<svg viewBox="${vb}" width="${w}" style="max-width:100%;display:block;margin:6px auto;background:${bg};border-radius:10px">${inner}</svg>`;
const tapeSVG = () => SV('0 0 300 120', 260, `<rect x="10" y="20" width="280" height="90" rx="10" fill="#5d5650"/><rect x="18" y="26" width="264" height="56" rx="6" fill="#cfcac0"/>${[85, 215].map(x => `<circle cx="${x}" cy="54" r="24" fill="#c8c8cc"/><circle cx="${x}" cy="54" r="18" fill="#4e342e"/><circle cx="${x}" cy="54" r="6" fill="#c8c8cc"/>`).join('')}<line x1="85" y1="78" x2="215" y2="78" stroke="#3e2723" stroke-width="3"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${70 + i * 34}" y="88" width="26" height="14" rx="3" fill="${i === 2 ? '#d32f2f' : i === 4 ? '#43a047' : '#eee'}"/>`).join('')}<text x="150" y="16" font-size="13" text-anchor="middle" fill="#6d4c41">빙글빙글 돌아가는 녹음기</text>`, '#f3ece0');
const rackSVG = () => { let s = '<rect x="0" y="0" width="520" height="230" fill="#7a5a3c"/><text x="260" y="22" font-size="17" text-anchor="middle" fill="#ffe0b2">광부 램프 걸이</text>';
  for (let r = 0; r < 4; r++) { s += `<text x="16" y="${62 + r * 46}" font-size="13" fill="#ffe0b2">${r + 1}줄</text><rect x="40" y="${38 + r * 46}" width="470" height="4" fill="#3e2723"/>`;
    for (let k = 0; k < 24; k++) { const x = 52 + k * 19.2, y = 46 + r * 46; const empty = r === 3 && k >= 17; s += empty ? `<circle cx="${x}" cy="${y + 10}" r="6" fill="none" stroke="#ffe0b2" stroke-dasharray="2 2"/>` : `<rect x="${x - 5}" y="${y}" width="10" height="20" rx="3" fill="#37474f"/><circle cx="${x}" cy="${y + 4}" r="3.5" fill="#fff59d"/>`; } }
  s += '<text x="260" y="222" font-size="13" text-anchor="middle" fill="#ffe0b2">한 줄에 고리 24개 · 점선은 빈 고리</text>'; return SV('0 0 520 230', 500, s); };
const IT = {
  bongsu: '<svg viewBox="0 0 60 60" width="54"><path d="M14 56 L20 30 L40 30 L46 56 Z" fill="#9e9e9e" stroke="#616161" stroke-width="2"/><path d="M30 30 C22 22 34 18 28 10" stroke="#e65100" stroke-width="5" fill="none"/><circle cx="24" cy="8" r="6" fill="#bdbdbd"/><circle cx="34" cy="5" r="5" fill="#cfcfcf"/></svg>',
  pabal: '<svg viewBox="0 0 60 60" width="54"><ellipse cx="30" cy="34" rx="18" ry="9" fill="#8d6e63"/><rect x="44" y="18" width="7" height="18" rx="3" fill="#8d6e63" transform="rotate(20 47 27)"/><ellipse cx="52" cy="16" rx="7" ry="5" fill="#8d6e63"/><rect x="16" y="40" width="4" height="14" fill="#6d4c41"/><rect x="24" y="40" width="4" height="14" fill="#6d4c41"/><rect x="34" y="40" width="4" height="14" fill="#6d4c41"/><rect x="40" y="40" width="4" height="14" fill="#6d4c41"/><circle cx="30" cy="20" r="6" fill="#ffcc80"/><rect x="26" y="25" width="8" height="10" fill="#1565c0"/></svg>',
  letter: '<svg viewBox="0 0 60 60" width="54"><rect x="8" y="16" width="44" height="30" rx="3" fill="#fffde7" stroke="#8d6e63" stroke-width="2"/><path d="M8 18 L30 34 L52 18" fill="none" stroke="#8d6e63" stroke-width="2"/><rect x="40" y="20" width="8" height="9" fill="#e53935"/></svg>',
  phone: '<svg viewBox="0 0 60 60" width="54"><rect x="14" y="10" width="28" height="42" rx="3" fill="#8d5a34" stroke="#5d3a1a" stroke-width="2"/><circle cx="22" cy="18" r="4" fill="#cfd8dc"/><circle cx="34" cy="18" r="4" fill="#cfd8dc"/><rect x="20" y="28" width="16" height="6" rx="2" fill="#212121"/><path d="M42 30 h8 v10" stroke="#9e9e9e" stroke-width="3" fill="none"/><circle cx="50" cy="42" r="3" fill="#616161"/></svg>',
  mobile: '<svg viewBox="0 0 60 60" width="54"><rect x="18" y="6" width="24" height="48" rx="5" fill="#263238"/><rect x="21" y="11" width="18" height="34" rx="2" fill="#80deea"/><circle cx="30" cy="49" r="2.5" fill="#90a4ae"/></svg>',
};
const photoSVG = () => SV('0 0 460 250', 440, `<rect x="0" y="0" width="460" height="250" fill="#e9dcc3"/><rect x="14" y="14" width="300" height="200" fill="#a99a84"/><rect x="14" y="150" width="300" height="64" fill="#8d7f6c"/>
  ${[40, 84, 128, 214, 258].map((x, i) => `<rect x="${x - 15}" y="84" width="30" height="66" rx="6" fill="#5b524a"/><circle cx="${x}" cy="72" r="13" fill="#d7c3a8"/><path d="M${x - 16} 66 A16 14 0 0 1 ${x + 16} 66 Z" fill="#e0c060"/><rect x="${x - 19}" y="64" width="38" height="4" fill="#e0c060"/><circle cx="${x}" cy="56" r="3" fill="#fff8c0"/>`).join('')}
  <rect x="160" y="112" width="26" height="40" rx="6" fill="#7e8fa8"/><circle cx="173" cy="100" r="12" fill="#d7c3a8"/><path d="M161 96 A12 12 0 0 1 185 96" fill="#3b2f2a"/><path d="M176 88 l10 -6 l0 12 z M176 88 l-6 -9 l10 3 z" fill="#1e5bd6"/>
  <ellipse cx="173" cy="134" rx="13" ry="9" fill="#222"/><circle cx="184" cy="126" r="7" fill="#222"/><rect x="163" y="139" width="5" height="6" fill="#fff"/><rect x="176" y="139" width="5" height="6" fill="#fff"/>
  <text x="164" y="240" font-size="14" text-anchor="middle" fill="#5d4037">1975년 7월 · 쇠돌 광산 3갱 사람들</text>
  <rect x="330" y="14" width="116" height="140" fill="#fff"/><rect x="330" y="14" width="116" height="26" fill="#8d6e63"/><text x="388" y="33" font-size="15" text-anchor="middle" fill="#fff">1975년 7월</text>
  ${Array.from({ length: 31 }, (_, i) => { const d = i + 1, col = (d + 1) % 7, row = Math.floor((d + 1) / 7); return `<text x="${340 + col * 15}" y="${56 + row * 18}" font-size="10" fill="${col === 0 ? '#c62828' : '#555'}">${d}</text>`; }).join('')}
  <circle cx="${343 + ((28 + 1) % 7) * 15}" cy="${52 + Math.floor((28 + 1) / 7) * 18}" r="8" fill="none" stroke="#1e5bd6" stroke-width="2"/>
  <text x="388" y="176" font-size="12" text-anchor="middle" fill="#5d4037">빛바랜 벽 달력</text>`, '#e9dcc3');
const posterSVG = () => SV('0 0 300 330', 260, `<rect x="0" y="0" width="300" height="330" fill="#fff8e1"/><rect x="0" y="0" width="300" height="70" fill="#37474f"/><text x="150" y="32" font-size="22" text-anchor="middle" fill="#ffd54f">쇠돌 광산 체험관</text><text x="150" y="58" font-size="16" text-anchor="middle" fill="#fff">다음 주 토요일 문을 열어요!</text>
  <circle cx="150" cy="150" r="52" fill="#cfd8dc"/><circle cx="150" cy="160" r="30" fill="#f3d4b5"/><path d="M118 152 A32 34 0 0 1 182 152 L182 142 A32 30 0 0 0 118 142 Z" fill="#e0e0e0"/><circle cx="150" cy="118" r="14" fill="#e0e0e0"/><path d="M164 124 l14 -8 l0 16 z M164 124 l-4 -14 l12 6 z" fill="#1e5bd6"/><circle cx="140" cy="160" r="3" fill="#333"/><circle cx="160" cy="160" r="3" fill="#333"/><path d="M140 176 h20" stroke="#a1665e" stroke-width="3"/>
  <text x="150" y="232" font-size="18" text-anchor="middle" fill="#333">관장 <tspan font-weight="bold">김은별</tspan></text><text x="150" y="262" font-size="13" text-anchor="middle" fill="#555">“광산에서 태어나고 자랐어요.</text><text x="150" y="282" font-size="13" text-anchor="middle" fill="#555">갱도 안은 절대 혼자 들어가면 안 돼요!”</text><text x="150" y="315" font-size="12" text-anchor="middle" fill="#8d6e63">⛏ 광부 램프 체험 · 수정 동굴 구경 (안내자와 함께)</text>`);
const scribSVG = () => SV('0 0 360 140', 320, `<rect x="0" y="0" width="360" height="140" fill="#5d4632"/><text x="180" y="52" font-size="26" text-anchor="middle" fill="#d7c0a0" font-style="italic" stroke="#3e2b1c" stroke-width=".6">은별 ♡ 까망이</text><text x="180" y="96" font-size="20" text-anchor="middle" fill="#d7c0a0" stroke="#3e2b1c" stroke-width=".5">바람을 따라가면 밖!</text><text x="300" y="126" font-size="14" fill="#c9b08c">1975</text>`, '#5d4632');
/* ================= 방 1: 광부 램프실 ================= */
const HW1 = 4.8, HD1 = 3.6, H1 = 3.4;
const RACK_Z0 = -2.55, RACK_DZ = .17;
function wallHoles(c, w, h, holes, mat) { /* w×h 벽(왼쪽 아래 0,0), holes: [x0,y0,x1,y1] */
  const { THREE } = c; const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(w, 0); sh.lineTo(w, h); sh.lineTo(0, h); sh.lineTo(0, 0);
  for (const [x0, y0, x1, y1] of holes) { const p = new THREE.Path(); p.moveTo(x0, y0); p.lineTo(x0, y1); p.lineTo(x1, y1); p.lineTo(x1, y0); p.lineTo(x0, y0); sh.holes.push(p); }
  return new THREE.Mesh(new THREE.ShapeGeometry(sh), mat);
}
const room1 = {
  id: 'lamp', name: '광부 램프실',
  bounds: { type: 'rect', hw: HW1, hd: HD1 },
  start: { x: .6, z: 2.4, yaw: .3 },
  backStart: { x: 0, z: -2.3, yaw: Math.PI },
  bg: 0x2a2622, exposure: 1.25,
  models: ['catB'],
  decoys: ['lunch'],
  sparkY: { radio: 1.25, rack: 2.55, locker: 2.2, drawer: 1.0, exhibit: 1.75, brake: 2.0, fan: 2.95, cat: .8, photo: 2.35, poster: 2.25, wallphone: 2.05, door: 2.6, window: 2.4, scrib: .75, shelf: 1.95 },
  intro: '쾅! 소나기 바람에 쇠문이 닫히고 밖에서 철컥 잠겼어요. 그때 책상 위 낡은 녹음기가 “지지직…” 저절로 돌아가기 시작했어요!',
  hints: [
    '녹음기를 눌러 목소리를 들어 봐요. 큰 바람개비를 멈추는 손잡이, 그리고 깜깜한 동굴을 비출 불빛이 필요해요.',
    '사물함 번호는 램프 걸이에 걸린 램프 수예요(한 줄에 고리 24개씩 4줄, 빈 고리 7개). 손잡이는 이제 벽이 아니라 전시장 옛날 전화기에 있어요. 전시장 단추는 옛날 통신 수단부터 차례로 눌러요.',
    '24 × 4 = 96, 96 − 7 = 89 → 사물함에서 ⛑️ 안전모, 책상 서랍에서 🔋 전지 → 둘을 합쳐 🔦 헤드램프. 전시장은 봉수 → 파발 → 편지 → 전화기 → 휴대 전화 → 🔧 손잡이를 골라 멈춤 장치를 눌러요. 그다음 바람개비로 들어가요.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 18;
    const P = new THREE.Group(); scene.add(P);
    /* 바닥·천장 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW1 * 2, HD1 * 2), M(0xffffff, { r: .95, map: noiseTex(c, [3, 2], [92, 88, 82], 26, 3000, 4) })); fl.rotation.x = -Math.PI / 2; P.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(HW1 * 2, HD1 * 2), M(0xffffff, { r: .9, map: plankTex(c, [1, 3], [120, 92, 64], { n: 8 }) })); ce.rotation.x = Math.PI / 2; ce.position.y = H1; P.add(ce);
    const beamM = M(0x5a4030, { r: .85 });
    for (const z of [-2.2, -.4, 1.4, 3.1]) P.add(at(box(HW1 * 2, .22, .2, beamM), 0, H1 - .11, z));
    for (const x of [-3.2, 0, 3.2]) { const k = at(box(.16, .9, .14, beamM), x, H1 - .55, -.4); k.rotation.z = .5; P.add(k); }
    /* 벽 텍스처: 아래 초록 징두리 + 위 흰 회벽(얼룩) */
    const wallT = ctex(512, 512, (g, w, h) => { g.fillStyle = '#e6e0d2'; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(150,130,100,${.04 + rr() * .07})`; g.beginPath(); g.ellipse(rr() * w, rr() * h * .7, 20 + rr() * 60, 8 + rr() * 40, 0, 0, 7); g.fill(); } const y0 = h * (1 - 1.1 / H1); g.fillStyle = '#3f6b55'; g.fillRect(0, y0, w, h - y0); g.fillStyle = '#2c4d3d'; g.fillRect(0, y0 - 6, w, 10); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(20,30,25,${.08 + rr() * .1})`; g.fillRect(rr() * w, y0 + rr() * (h - y0), 2 + rr() * 30, 2 + rr() * 8); } });
    wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping; wallT.repeat.set(1 / 3, 1 / H1);
    const wallM = M(0xffffff, { r: .92, map: wallT });
    const ws = wallHoles(c, HW1 * 2, H1, [[HW1 + 1.75, 0, HW1 + 3.05, 2.3], [HW1 - 1.55, 1.0, HW1 - .25, 2.1], [HW1 - 3.65, 1.0, HW1 - 2.35, 2.1]], wallM); ws.rotation.y = Math.PI; ws.position.set(HW1, 0, HD1); P.add(ws);
    const ww = wallHoles(c, HD1 * 2, H1, [], wallM); ww.rotation.y = Math.PI / 2; ww.position.set(-HW1, 0, HD1); P.add(ww);
    const we = wallHoles(c, HD1 * 2, H1, [], wallM); we.rotation.y = -Math.PI / 2; we.position.set(HW1, 0, -HD1); P.add(we);
    /* 북쪽: 바위 벽 + 둥근 바람 굴 */
    const rockM = M(0xffffff, { r: .95, map: rockTex(c, [3, 1.2], [104, 92, 80], { spark: 120, vein: 3 }) });
    const rg = new THREE.PlaneGeometry(HW1 * 2, H1, 60, 22); const rp = rg.attributes.position;
    for (let i = 0; i < rp.count; i++) { const x = rp.getX(i), y = rp.getY(i) + H1 / 2; const d = Math.hypot(x, y - 1.45); rp.setZ(i, .16 * nz3(x * 1.3, y * 1.3, 1) * Math.min(1, Math.max(0, (d - 1.4) * 2))); }
    { const idx = rg.index.array, keep = []; for (let i = 0; i < idx.length; i += 3) { let cx = 0, cy = 0; for (let k = 0; k < 3; k++) { cx += rp.getX(idx[i + k]); cy += rp.getY(idx[i + k]) + H1 / 2; } cx /= 3; cy /= 3; if (Math.hypot(cx, cy - 1.45) > 1.3) keep.push(idx[i], idx[i + 1], idx[i + 2]); } rg.setIndex(keep); rg.computeVertexNormals(); }
    const rw = new THREE.Mesh(rg, rockM); rw.position.set(0, H1 / 2, -HD1); P.add(rw);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(1.36, .12, 10, 40), M(0x8a8478, { r: .8 })); collar.position.set(0, 1.45, -HD1 + .04); P.add(collar);
    const tun = new THREE.Mesh(new THREE.CylinderGeometry(1.33, 1.33, 3.4, 30, 1, true), M(0xffffff, { r: .95, map: rockTex(c, [4, 1], [70, 64, 58]), side: THREE.BackSide })); tun.rotation.x = Math.PI / 2; tun.position.set(0, 1.45, -HD1 - 1.7); P.add(tun);
    const endT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#05080c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(140,255,250,${.3 + rr() * .6})`; g.fillRect(rr() * w, rr() * h * .6, 1.6, 1.6); } const r = g.createRadialGradient(w * .6, h * .7, 0, w * .6, h * .7, w * .5); r.addColorStop(0, 'rgba(120,90,200,.45)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
    P.add(at(new THREE.Mesh(new THREE.CircleGeometry(1.34, 30), new THREE.MeshBasicMaterial({ map: endT })), 0, 1.45, -HD1 - 3.3));
    /* 바람개비(환풍기) */
    const fan = new THREE.Group(); fan.position.set(0, 1.45, -HD1 - .55); P.add(fan);
    const fanM = M(0x7d8c84, { r: .5, m: .3 }), bladeM = M(0x9aa79c, { r: .45, m: .25, side: THREE.DoubleSide });
    fan.add(at(cyl(.22, .22, .3, fanM, 18), 0, 0, 0)); fan.children[0].rotation.x = Math.PI / 2;
    const blades = []; for (let i = 0; i < 4; i++) { const b = new THREE.Group(); b.rotation.z = i * Math.PI / 2; fan.add(b); const bl = at(box(.46, 1.05, .03, bladeM), .05, .66, 0); bl.rotation.y = .45; b.add(bl); blades.push(b); }
    const guard = new THREE.Group(); guard.position.set(0, 1.45, -HD1 - .3); P.add(guard); const gM = M(0x555b58, { r: .5, m: .4 });
    guard.add(new THREE.Mesh(new THREE.TorusGeometry(1.25, .035, 6, 40), gM)); for (const a of [Math.PI / 4, -Math.PI / 4]) { const bar = box(2.5, .05, .05, gM); bar.rotation.z = a; guard.add(bar); }
    const streams = [-.5, 0, .5].map((x, i) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(.08, .6), M([0xe53935, 0xfdd835, 0x1e88e5][i], { r: .8, side: THREE.DoubleSide })); s.geometry.translate(0, -.3, 0); s.position.set(x, 1.25 * Math.cos(Math.asin(x / 1.25)), .02); guard.add(s); return s; });
    /* 멈춤 장치 */
    const brk = new THREE.Group(); brk.position.set(1.85, 0, -HD1 + .18); P.add(brk);
    brk.add(at(box(.46, .56, .24, M(0x5c6b63, { r: .6, m: .3 })), 0, 1.25, 0)); const gear = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .04, 14), M(0xb08d57, { r: .4, m: .5 })); gear.rotation.x = Math.PI / 2; gear.position.set(-.08, 1.32, .13); brk.add(gear);
    brk.add(at(box(.07, .07, .03, M(0x111111)), .12, 1.18, .13));
    const brS = label(c, .62, .22, '바람개비 멈춤 장치', '#ffd54f', '#3e2723', 30); brS.position.set(0, 1.68, .02); brk.add(brS);
    const brS2 = label(c, .62, .12, '손잡이를 끼워 돌리세요', '#fff8e1', '#5d4037', 24); brS2.position.set(0, .88, .13); brk.add(brS2);
    const crank = new THREE.Group(); crank.position.set(.12, 1.18, .16); crank.visible = false; brk.add(crank); crank.add(at(box(.025, .22, .025, M(0x9e9e9e, { m: .5, r: .4 })), 0, .1, 0)); crank.add(at(cyl(.025, .025, .1, M(0x6d4c41), 8), 0, .2, .05)); crank.children[1].rotation.x = Math.PI / 2;
    for (let i = 0; i < 3; i++) P.add(rod(c, [1.65 - i * .05, .95, -HD1 + .14], [.9 - i * .1, 1.5 + i * .15, -HD1 + .2], .012, M(0x333333)));
    obj('brake', brk, [1.8, -2.5], '바람개비 멈춤 장치', 1.6);
    const fanA = new THREE.Group(); fanA.position.set(0, 0, -HD1 + .05); P.add(fanA); fanA.add(at(box(2.4, 2.4, .05, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })), 0, 1.45, 0));
    obj('fan', fanA, [0, -2.6], '큰 바람개비', 1.7);
    /* 고양이 쇠밥 */
    const kt = cat(c); kt.g.position.set(-.9, 0, -2.75); kt.g.rotation.y = Math.PI * .85; P.add(kt.g); col(-.9, -2.75, .22);
    obj('cat', kt.g, [-.6, -2.0], '고양이 쇠밥', 1.5);
    /* 램프 걸이 (서쪽 벽) */
    const rack = new THREE.Group(); P.add(rack); const rackM = M(0x6d4c35, { r: .8 });
    rack.add(at(box(.06, 1.42, 4.3, rackM), -HW1 + .04, 1.66, RACK_Z0 + 23 * RACK_DZ / 2));
    const hookM = M(0xc9a35a, { r: .4, m: .6 }), headM = M(0x3a3f44, { r: .5, m: .2 }), lensM = M(0xfff8d8, { e: 0xffe9a0, ei: .15, r: .3 }), batM = M(0x4e3b2c, { r: .7 });
    const hookG = new THREE.BoxGeometry(.06, .02, .02), headG = new THREE.CylinderGeometry(.035, .035, .05, 10), lensG = new THREE.CircleGeometry(.03, 10), batG = new THREE.BoxGeometry(.035, .1, .07);
    for (let r = 0; r < 4; r++) { const y = 2.2 - r * .35; rack.add(at(box(.04, .03, 4.2, M(0x4a3426, { r: .8 })), -HW1 + .09, y + .04, RACK_Z0 + 23 * RACK_DZ / 2));
      for (let k = 0; k < 24; k++) { const z = RACK_Z0 + k * RACK_DZ; rack.add(at(new THREE.Mesh(hookG, hookM), -HW1 + .1, y, z)); if (r === 3 && k >= 17) continue;
        const h = new THREE.Mesh(headG, headM); h.rotation.z = Math.PI / 2; h.position.set(-HW1 + .13, y - .05, z); rack.add(h); const l = new THREE.Mesh(lensG, lensM); l.rotation.y = Math.PI / 2; l.position.set(-HW1 + .156, y - .05, z); rack.add(l); rack.add(at(new THREE.Mesh(batG, batM), -HW1 + .11, y - .17, z)); } }
    const rkS = label(c, 1.3, .2, '광부 램프 걸이', '#4a3426', '#ffe0b2', 30); rkS.position.set(-HW1 + .08, 2.5, -.6); rkS.rotation.y = Math.PI / 2; P.add(rkS);
    const rkA = new THREE.Group(); rkA.position.set(-HW1 + .2, 0, -.6); P.add(rkA); hit(c, rkA, .12, 1.4, 4.2, -.05, 1.66, 0); obj('rack', rkA, [-3.5, -.6], '광부 램프 걸이', 1.9);
    /* 긴 의자 + 도시락(헛다리) + 의자 밑 글씨 */
    const benchM = M(0x7b5b3e, { r: .8 });
    P.add(at(box(.42, .06, 3.6, benchM), -HW1 + .5, .45, -.55)); for (const z of [-2.2, -.55, 1.1]) P.add(at(box(.36, .43, .06, benchM), -HW1 + .5, .215, z));
    for (const z of [-2, -1, 0, 1]) col(-HW1 + .45, z, .32);
    const lunch = new THREE.Group(); lunch.position.set(-HW1 + .5, .48, .8); P.add(lunch); const alM = M(0xc8b98a, { r: .45, m: .55 });
    lunch.add(at(box(.24, .07, .16, alM), 0, .035, 0)); lunch.add(at(box(.24, .07, .16, alM), .02, .105, .03)); const ket = at(cyl(.07, .09, .14, M(0xd6c27a, { r: .4, m: .5 }), 14), 0, .07, -.3); lunch.add(ket);
    obj('lunch', lunch, [-3.5, .9], '양은 도시락', 1.5);
    const scr = new THREE.Group(); scr.position.set(-HW1 + .5, .3, -2.35); P.add(scr);
    const scrT = ctex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(215,192,160,.9)'; g.lineWidth = 3; TXT(g, '은별 ♡ 까망이', w / 2, 44, 30, 'rgba(215,192,160,.95)'); TXT(g, '바람을 따라가면 밖!', w / 2, 92, 24, 'rgba(215,192,160,.95)'); });
    const scrP = new THREE.Mesh(new THREE.PlaneGeometry(.4, .2), new THREE.MeshStandardMaterial({ map: scrT, transparent: true, roughness: .9 })); scrP.rotation.x = Math.PI / 2; scrP.position.set(0, .14, .2); scr.add(scrP);
    obj('scrib', scr, [-3.4, -2.3], '긴 의자 밑', 1.6);
    /* 책상·녹음기·서랍 */
    const dkM = M(0x6b4a33, { r: .75 });
    P.add(at(box(1.5, .06, .74, dkM), -1.3, .76, .5)); for (const [x, z] of [[-2, .16], [-2, .84], [-.6, .16], [-.6, .84]]) P.add(at(box(.06, .74, .06, dkM), x, .37, z));
    P.add(at(box(.5, .3, .7, dkM), -.85, .55, .5)); col(-1.75, .5, .45); col(-.85, .5, .45);
    const drw = new THREE.Group(); drw.position.set(-.85, .55, .86); P.add(drw); drw.add(at(box(.44, .22, .03, M(0x7d5a40, { r: .7 })), 0, 0, 0)); drw.add(at(box(.12, .025, .03, M(0xc9a35a, { m: .6, r: .4 })), 0, 0, .025));
    obj('drawer', drw, [-.6, 1.55], '책상 서랍', 1.5);
    const chair = new THREE.Group(); chair.position.set(-1.45, 0, 1.2); P.add(chair); chair.add(at(box(.42, .05, .42, dkM), 0, .46, 0)); chair.add(at(box(.42, .5, .05, dkM), 0, .72, .2)); for (const [x, z] of [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]]) chair.add(at(box(.04, .46, .04, dkM), x, .23, z)); col(-1.45, 1.2, .25);
    const dk = reelDeck(c); dk.g.position.set(-1.65, .79, .45); dk.g.rotation.y = .15; P.add(dk.g);
    obj('radio', dk.g, [-2.1, 1.5], '낡은 녹음기', 1.6);
    P.add(at(box(.2, .02, .28, M(0xf5f0e0, { r: .9 })), -1.0, .8, .35));
    /* 매달린 전등 */
    const pend = new THREE.Group(); pend.position.set(-1.2, H1, .5); P.add(pend);
    pend.add(at(cyl(.006, .006, .6, M(0x222222), 5), 0, -.3, 0)); const shd = new THREE.Mesh(new THREE.ConeGeometry(.22, .14, 20, 1, true), M(0x2f5d4a, { r: .5, side: THREE.DoubleSide })); shd.position.y = -.64; pend.add(shd);
    pend.add(at(sph(.055, M(0xfff3c4, { e: 0xffdd88, ei: 2.2 }), 10), 0, -.7, 0));
    const pL = new THREE.PointLight(0xffc98a, 10, 10, 1.25); pL.position.set(0, -.76, 0); pend.add(pL);
    /* 남쪽: 쇠문 · 포스터 · 전화 받침 · 창문 */
    const doorT = ctex(256, 512, (g, w, h) => { g.fillStyle = '#3d5248'; g.fillRect(0, 0, w, h); g.fillStyle = '#2d3d36'; g.fillRect(10, 10, w - 20, h - 20); g.fillStyle = '#4a6157'; g.fillRect(20, 20, w - 40, h - 40); for (let i = 0; i < 16; i++) for (const x of [14, w - 14]) { g.fillStyle = '#25332d'; g.beginPath(); g.arc(x, 20 + i * 30, 4, 0, 7); g.fill(); } for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(140,80,40,${.1 + rr() * .2})`; g.fillRect(rr() * w, rr() * h, 3 + rr() * 16, 2 + rr() * 10); } });
    const door = new THREE.Group(); door.position.set(-2.4, 0, HD1 - .03); P.add(door); door.add(at(box(1.3, 2.3, .08, M(0xffffff, { r: .5, m: .35, map: doorT })), 0, 1.15, 0));
    door.add(at(box(.3, .3, .02, M(0x0c1014)), 0, 1.75, -.05)); for (let i = 0; i < 3; i++) door.add(at(box(.02, .3, .03, M(0x222222, { m: .5 })), -.08 + i * .08, 1.75, -.06));
    door.add(at(box(.05, .4, .06, M(0x777777, { m: .6, r: .35 })), .45, 1.05, -.08));
    const dfr = M(0x2a2a2a, { r: .6 }); P.add(at(box(1.46, .1, .14, dfr), -2.4, 2.35, HD1)); for (const k of [-1, 1]) P.add(at(box(.08, 2.35, .14, dfr), -2.4 + k * .69, 1.17, HD1));
    obj('door', door, [-2.4, 2.6], '쇠문', 1.6);
    const post = new THREE.Group(); post.position.set(-1.1, 1.6, HD1 - .02); P.add(post); const posterP = new THREE.Mesh(new THREE.PlaneGeometry(.62, .68), new THREE.MeshStandardMaterial({ map: ctex(300, 330, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); g.fillStyle = '#37474f'; g.fillRect(0, 0, w, 70); TXT(g, '쇠돌 광산 체험관', w / 2, 30, 24, '#ffd54f'); TXT(g, '다음 주 토요일 개관!', w / 2, 56, 17, '#fff'); g.fillStyle = '#cfd8dc'; g.beginPath(); g.arc(w / 2, 150, 52, 0, 7); g.fill(); g.fillStyle = '#f3d4b5'; g.beginPath(); g.arc(w / 2, 160, 30, 0, 7); g.fill(); g.fillStyle = '#e0e0e0'; g.beginPath(); g.arc(w / 2, 122, 16, 0, 7); g.fill(); g.fillStyle = '#1e5bd6'; g.beginPath(); g.moveTo(w / 2 + 14, 124); g.lineTo(w / 2 + 30, 114); g.lineTo(w / 2 + 30, 134); g.fill(); TXT(g, '관장 김은별', w / 2, 236, 22, '#333'); TXT(g, '갱도는 혼자 들어가면 안 돼요!', w / 2, 280, 15, '#c62828'); }), roughness: .85 })); posterP.rotation.y = Math.PI; post.add(posterP);
    obj('poster', post, [-1.1, 2.5], '체험관 포스터', 1.5);
    const wph = new THREE.Group(); wph.position.set(-.15, 1.45, HD1 - .05); P.add(wph); wph.add(at(box(.36, .5, .06, M(0x8d6e52, { r: .7 })), 0, 0, 0)); for (const y of [.12, -.12]) wph.add(at(box(.04, .04, .06, M(0x555555, { m: .5 })), 0, y, -.05));
    const wpS = label(c, .4, .16, '전화기는 전시장으로!', '#fffde7', '#5d4037', 22); wpS.rotation.y = Math.PI; wpS.position.set(0, .36, -.04); wph.add(wpS);
    obj('wallphone', wph, [-.15, 2.6], '빈 전화기 받침', 1.5);
    /* 창문: 비 오는 바깥 */
    const outT = ctex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6f7c86'); gr.addColorStop(1, '#a8b2b0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(60,80,70,.85)'; g.beginPath(); g.moveTo(0, h * .62); for (let x = 0; x <= w; x += 16) g.lineTo(x, h * (.5 + .1 * Math.sin(x * .02) + .05 * Math.sin(x * .07))); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.fillStyle = 'rgba(45,62,50,.95)'; g.beginPath(); g.moveTo(0, h * .8); for (let x = 0; x <= w; x += 12) g.lineTo(x, h * (.72 + .06 * Math.sin(x * .03 + 1))); g.lineTo(w, h); g.lineTo(0, h); g.fill(); });
    const outM = new THREE.MeshBasicMaterial({ map: outT, color: 0xffffff });
    const rainT = streakTex(c, '230,240,255', 90, .7); rainT.wrapS = rainT.wrapT = THREE.RepeatWrapping; rainT.repeat.set(2, 1.5);
    const rainM = new THREE.MeshBasicMaterial({ map: rainT, transparent: true, depthWrite: false, opacity: .8 });
    const glassM = M(0xbfd6e0, { t: true, op: .16, r: .05 });
    for (const x of [.9, 3.0]) { { const op = at(new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.8), outM), x, 1.55, HD1 + .8); op.rotation.y = Math.PI; P.add(op); } const rp2 = at(new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), rainM), x, 1.55, HD1 + .3); rp2.rotation.y = Math.PI; P.add(rp2); P.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.1), glassM), x, 1.55, HD1 + .02)); const wf = M(0x4a5a52, { r: .7 }); for (const k of [-1, 1]) { P.add(at(box(1.42, .07, .16, wf), x, 1.55 + k * .58, HD1)); P.add(at(box(.07, 1.2, .16, wf), x + k * .68, 1.55, HD1)); } P.add(at(box(.04, 1.1, .05, wf), x, 1.55, HD1)); P.add(at(box(1.3, .04, .05, wf), x, 1.55, HD1)); P.add(at(box(1.5, .05, .25, wf), x, .98, HD1 - .08)); }
    const winA = new THREE.Group(); winA.position.set(3.0, 1.55, HD1 - .02); P.add(winA); hit(c, winA, 1.3, 1.1, .05); obj('window', winA, [2.2, 2.7], '창문', 1.6);
    const flashL = new THREE.PointLight(0xcfe0ff, 0, 12, 1.2); flashL.position.set(2, 2, HD1 - .4); P.add(flashL);
    /* 석유 램프 선반 (성냥) */
    const shf = new THREE.Group(); shf.position.set(-4.1, 1.35, HD1 - .16); P.add(shf); shf.add(at(box(.7, .04, .26, M(0x6b4a33)), 0, 0, 0));
    shf.add(at(cyl(.08, .1, .1, M(0xb08d57, { m: .5, r: .4 }), 12), -.15, .07, 0)); shf.add(at(cyl(.06, .08, .18, M(0xfff1c8, { t: true, op: .55, e: 0xffc060, ei: .8 }), 12), -.15, .21, 0)); shf.add(at(sph(.025, M(0xffd27a, { e: 0xffb040, ei: 2.5 }), 8), -.15, .2, 0));
    const oilL = new THREE.PointLight(0xffb060, 3.2, 5, 1.4); oilL.position.set(-.15, .25, -.15); shf.add(oilL);
    const mbox = new THREE.Group(); mbox.position.set(.18, .04, 0); shf.add(mbox); mbox.add(at(box(.12, .03, .08, M(0xd84315, { r: .7 })), 0, .015, 0)); mbox.add(at(box(.1, .031, .05, M(0xfff8e1, { r: .7 })), 0, .016, 0));
    obj('shelf', shf, [-3.6, 2.6], '석유 램프 선반', 1.5);
    /* 동쪽: 사물함 · 사진판 · 전시장 */
    const lkM = M(0x6f8a80, { r: .55, m: .25 }), lkD = M(0x7d978c, { r: .5, m: .25 });
    const names = ['박철', '이광수', '반장 김종수', '최돌이', '정만복', '오석'];
    let lkDoor = null;
    for (let i = 0; i < 6; i++) { const z = -2.75 + i * .5; P.add(at(box(.5, 1.9, .5, lkM), HW1 - .27, .95, z)); const dg = new THREE.Group(); dg.position.set(HW1 - .53, 0, z - .23); P.add(dg); const dd = at(box(.03, 1.8, .46, lkD), 0, .95, .23); dg.add(dd); for (let k = 0; k < 4; k++) dg.add(at(box(.035, .025, .3, M(0x4b5f57)), 0, 1.6 - k * .06, .23)); const np = label(c, .4, .1, names[i], '#fffde7', '#3e2723', 30); np.rotation.y = -Math.PI / 2; np.position.set(-.02, 1.35, .23); dg.add(np); if (i === 2) { lkDoor = dg; dg.add(at(cyl(.05, .05, .03, M(0x222222, { m: .4 }), 14), -.03, 1.0, .38)); dg.children[dg.children.length - 1].rotation.z = Math.PI / 2; } }
    for (let i = 0; i < 4; i++) { const hm = helmetM(c, [0xf2c230, 0xffffff, 0xf2c230, 0xe57c23][i]); hm.position.set(HW1 - .3, 1.92, -2.6 + i * .7); hm.rotation.y = -Math.PI / 2 + (rr() - .5); P.add(hm); }
    const safe = label(c, 1.6, .34, '안전 제일', '#c62828', '#fff', 60); safe.rotation.y = -Math.PI / 2; safe.position.set(HW1 - .02, 2.6, -1.5); P.add(safe);
    const lkA = new THREE.Group(); lkA.position.set(HW1 - .55, 0, -1.75); P.add(lkA); hit(c, lkA, .1, 1.8, .5, 0, .95, 0); obj('locker', lkA, [3.3, -1.6], '반장 사물함', 1.6);
    const pb = new THREE.Group(); pb.position.set(HW1 - .03, 1.6, .8); P.add(pb); pb.add(at(box(.03, .9, 1.5, M(0xb08a5a, { r: .9 })), 0, 0, 0));
    const phT = ctex(300, 200, (g, w, h) => { g.fillStyle = '#a99a84'; g.fillRect(0, 0, w, h); g.fillStyle = '#8d7f6c'; g.fillRect(0, h * .7, w, h * .3); [40, 84, 128, 214, 258].forEach(x => { g.fillStyle = '#5b524a'; g.fillRect(x - 15, 84, 30, 66); g.fillStyle = '#d7c3a8'; g.beginPath(); g.arc(x, 72, 13, 0, 7); g.fill(); g.fillStyle = '#e0c060'; g.fillRect(x - 17, 60, 34, 8); }); g.fillStyle = '#7e8fa8'; g.fillRect(160, 112, 26, 40); g.fillStyle = '#d7c3a8'; g.beginPath(); g.arc(173, 100, 12, 0, 7); g.fill(); g.fillStyle = '#1e5bd6'; g.fillRect(178, 84, 10, 8); g.fillStyle = '#222'; g.beginPath(); g.ellipse(173, 134, 13, 9, 0, 0, 7); g.fill(); });
    const ph = new THREE.Mesh(new THREE.PlaneGeometry(.66, .44), new THREE.MeshStandardMaterial({ map: phT, roughness: .8 })); ph.rotation.y = -Math.PI / 2; ph.position.set(-.02, .08, .3); pb.add(ph);
    const calT = ctex(128, 160, (g, w, h) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, h); g.fillStyle = '#8d6e63'; g.fillRect(0, 0, w, 30); TXT(g, '1975. 7', w / 2, 16, 18, '#fff'); g.fillStyle = '#999'; for (let i = 0; i < 31; i++) g.fillRect(8 + (i % 7) * 16, 40 + Math.floor(i / 7) * 22, 9, 9); });
    const cal = new THREE.Mesh(new THREE.PlaneGeometry(.3, .38), new THREE.MeshStandardMaterial({ map: calT, roughness: .9 })); cal.rotation.y = -Math.PI / 2; cal.position.set(-.02, .05, -.45); pb.add(cal);
    obj('photo', pb, [3.7, .65], '빛바랜 사진과 달력', 1.5);
    /* 전시장 */
    const ex = new THREE.Group(); ex.position.set(3.3, 0, 1.75); P.add(ex); col(3.3, 1.75, .72);
    ex.add(at(box(.62, .9, 1.4, M(0x8a5f3c, { r: .7 })), 0, .45, 0)); ex.add(at(box(.6, .02, 1.38, M(0xf3e7d0, { r: .9 })), 0, .91, 0));
    const exG = M(0xd6eef5, { t: true, op: .18, r: .05 }); ex.add(at(box(.6, .5, .02, exG), 0, 1.16, .69)); ex.add(at(box(.6, .5, .02, exG), 0, 1.16, -.69)); ex.add(at(box(.02, .5, 1.38, exG), .3, 1.16, 0)); ex.add(at(box(.6, .02, 1.4, exG), 0, 1.41, 0));
    const exDoor = new THREE.Group(); exDoor.position.set(-.3, 1.16, -.69); ex.add(exDoor); exDoor.add(at(box(.02, .5, 1.38, exG), 0, 0, .69));
    const mini = new THREE.Group(); mini.position.y = .92; ex.add(mini);
    mini.add(at(cyl(.05, .07, .14, M(0x9e9e9e, { r: .9 }), 8), 0, .07, -.5)); mini.add(at(sph(.04, M(0xbdbdbd, { r: 1 }), 8), 0, .2, -.5)); mini.add(at(sph(.03, M(0xff7043, { e: 0xff5722, ei: .6 }), 8), 0, .15, -.5));
    mini.add(at(box(.05, .06, .14, M(0x8d6e63)), 0, .07, -.25)); mini.add(at(box(.04, .06, .04, M(0x8d6e63)), 0, .12, -.17));
    mini.add(at(box(.12, .01, .08, M(0xfffde7)), 0, .01, 0)); const stp = at(box(.025, .012, .025, M(0xe53935)), -.03, .012, .025); mini.add(stp);
    const phn = new THREE.Group(); phn.position.set(0, 0, .25); mini.add(phn); phn.add(at(box(.1, .2, .08, M(0x8d5a34, { r: .6 })), 0, .1, 0)); for (const k of [-1, 1]) phn.add(at(sph(.02, M(0xcfd8dc, { m: .5 }), 8), -.05, .16, k * .02));
    const phCrank = new THREE.Group(); phCrank.position.set(0, .1, -.045); phn.add(phCrank); phCrank.add(at(box(.012, .012, .06, M(0x9e9e9e, { m: .5 })), 0, 0, -.03)); phCrank.add(at(cyl(.008, .008, .04, M(0x6d4c41), 6), 0, -.02, -.06));
    mini.add(at(box(.05, .1, .01, M(0x263238)), 0, .05, .5)); mini.add(at(box(.04, .08, .002, M(0x80deea, { e: 0x4dd0e1, ei: .3 })), -.006, .05, .5));
    const exS = label(c, .9, .2, '소식을 전하는 방법 · 옛날 → 오늘날', '#37474f', '#ffe082', 22); exS.position.set(-.32, .78, 0); exS.rotation.y = -Math.PI / 2; ex.add(exS);
    const btns = new THREE.Group(); btns.position.set(-.315, .62, 0); ex.add(btns); for (let i = 0; i < 5; i++) btns.add(at(box(.02, .05, .05, M([0xff7043, 0x8d6e63, 0xfffde7, 0x8d5a34, 0x26c6da][i], { r: .5 })), 0, 0, -.4 + i * .2));
    obj('exhibit', ex, [2.1, 1.8], '통신 수단 전시장', 1.6);
    /* 조명 */
    scene.add(new THREE.HemisphereLight(0xfff0dc, 0x3a3028, .75)); scene.add(new THREE.AmbientLight(0xffffff, .32));
    const wL = new THREE.PointLight(0xb8c8d8, 4, 9, 1.3); wL.position.set(2, 1.8, HD1 - .5); P.add(wL);
    const fL = new THREE.PointLight(0x9fdcff, 2.2, 6, 1.4); fL.position.set(0, 1.6, -HD1 - .2); P.add(fL);
    return { P, fan, streams, kt, lkDoor, crank, exDoor, phCrank, dk, rainT, outM, flashL, pend, pL, oilL };
  },
  objects: {
    radio(a) {
      const r = a.refsOf(0); if (r) r.play = 0;
      const again = a.flag('tape1');
      a.setFlag('tape1');
      a.look('📼 녹음기 속 목소리', `${tapeSVG()}<div class="paper" style="line-height:1.75">“지지직… <b>거기 누구 있니?</b> 문이 쾅 닫히면 이 녹음기가 저절로 켜지게 해 놨어.<br>무서워하지 마. 나도 여기 갇혀 본 적이 있거든.<br>쇠문은 밖에서만 열려. 하지만 <b>큰 바람개비</b> 너머 동굴에서는 늘 바람이 불어와. 바람이 들어오는 곳이 있으면 나가는 길도 있다는 뜻이야!<br>바람개비를 멈추려면 <b>멈춤 장치에 손잡이</b>를 끼워 돌려. 손잡이는… <b>벽에 걸린 전화기</b> 손잡이를 빼서 쓰면 돼.<br>깜깜한 동굴에 가려면 <b>광부 안전모 램프</b>에 불을 켜야 해. 반장 아저씨 사물함 번호는 <b>램프 걸이에 걸린 램프 수</b>래.<br>…지지직… 거기 누구 있니?”</div>${again ? '<p class="small">어? 아까와 <b>똑같은 말</b>만 되풀이해요. 내가 “여기 있어요!” 하고 외쳐도 대답하지 않아요.</p>' : '<p class="small">“여기 있어요!” 하고 대답해 봤지만, 목소리는 계속 하던 말만 해요.</p>'}`, 'tape1');
    },
    rack(a) { a.setFlag('rack'); a.look('광부 램프 걸이', `${rackSVG()}<p>광부 아저씨들은 일하러 들어갈 때 램프를 하나씩 가져갔대요. 걸이에는 <b>한 줄에 고리가 24개씩</b> 있어요. 맨 아랫줄 끝 고리 몇 개는 비어 있어요.</p>`, 'rack'); },
    locker(a) {
      if (a.flag('lockerOK')) { a.toast('반장 사물함은 열려 있어요. 안쪽은 텅 비었어요.', 1800); return; }
      a.lock({ type: 'number', title: '반장 사물함', intro: '<p>사물함에 번호 자물쇠가 달려 있어요. 문에 붙은 쪽지: “번호는 <b>램프 걸이에 걸린 램프 수</b>!”</p>', placeholder: '램프 수', max: 3, answer: '89',
        wrong: v => v === '96' ? '고리는 96개지만, 빈 고리 7개에는 램프가 없어요!' : v === '103' ? '빈 고리는 더하지 말고 빼야 해요.' : v === '28' ? '24 + 4가 아니라 24개씩 4줄이에요. 곱셈을 해 봐요.' : v === '17' ? '그건 한 줄에서 빈 고리를 뺀 수예요. 네 줄 모두 세어요.' : v === '86' || v === '88' || v === '90' ? '24 × 4를 다시 계산해 봐요. 20 × 4 = 80, 4 × 4 = 16이에요.' : null,
        ok: '딸깍! 사물함이 열렸어요.', onSolve: () => { a.setFlag('lockerOK'); a.done('locker'); const r = a.refsOf(0); if (r) r.lo = 0; a.give('helmet', '반장 아저씨의 광부 안전모를 찾았어요. 램프는 달렸는데 전지가 없어요.'); } });
    },
    drawer(a) { if (a.flag('drawer')) { a.toast('서랍은 비었어요.', 1400); return; } a.setFlag('drawer'); a.done('drawer'); a.give('battery', '서랍 속에서 램프 전지를 찾았어요!'); },
    exhibit(a) {
      if (a.flag('exOK')) { a.toast('전시장 유리문이 열려 있어요. 옛날 전화기 손잡이는 이미 챙겼어요.', 1800); return; }
      a.lock({ type: 'order', title: '통신 수단 전시장', intro: '<p>체험관 전시장 유리문이에요. 단추를 <b>옛날 → 오늘날</b> 차례로 누르면 열려요. 안에 <b>옛날 전화기</b>가 보여요!</p><p class="small">전시 설명: 산꼭대기 불과 연기 · 말을 타고 달리는 사람 · 우체부가 나르는 종이 · 전깃줄을 따라 오는 목소리 · 전깃줄 없이 어디서나</p>',
        items: [{ k: 'bongsu', n: '봉수', svg: IT.bongsu }, { k: 'pabal', n: '파발', svg: IT.pabal }, { k: 'letter', n: '편지', svg: IT.letter }, { k: 'phone', n: '전화기', svg: IT.phone }, { k: 'mobile', n: '휴대 전화', svg: IT.mobile }], order: ['bongsu', 'pabal', 'letter', 'phone', 'mobile'], no: '순서가 달라요. 가장 오래된 산꼭대기 불과 연기부터, 전깃줄 없이 어디서나 쓰는 것을 마지막에 눌러요.',
        ok: '철컥! 전시장 유리문이 열렸어요.', onSolve: () => { a.setFlag('exOK'); a.done('exhibit'); const r = a.refsOf(0); if (r) r.xo = 0; a.give('crank', '옛날 전화기에서 돌리는 손잡이를 쏙 빼냈어요. 녹음 속 아이는 이 전화기가 벽에 걸려 있다고 했는데…'); } });
    },
    brake(a, sel) {
      const r = a.refsOf(0);
      if (a.flag('fanStop')) { a.toast('바람개비가 멈췄어요. 날개 사이로 지나갈 수 있어요.', 1800); return; }
      if (sel === 'crank') { a.take('crank'); a.setFlag('fanStop'); a.done('brake'); a.good(); if (r) r.be = 0; a.toast('손잡이를 끼워 끼익… 끼익… 돌리자 바람개비가 천천히 멈췄어요!', 3000); setTimeout(() => a.toast('야옹~ 쇠밥이가 날개 사이로 쏙 들어가 버렸어요!', 2600), 3200); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('바람개비 멈춤 장치예요. 손잡이를 끼우는 네모난 구멍이 비어 있어요.', 2400);
    },
    fan(a) {
      const r = a.refsOf(0);
      if (!a.flag('fanStop')) { a.toast('커다란 바람개비(환풍기)가 동굴 쪽에서 불어오는 바람에 빙글빙글 돌아요. 매달린 리본이 <b>방 쪽으로</b> 펄럭여요. 이대로는 지나갈 수 없어요.', 3200); return; }
      if (!a.has('torch')) { a.toast('날개 너머는 깜깜해요. <b>불빛</b> 없이 들어가면 위험해요!', 2400); return; }
      a.done('fan'); if (r) r.go = 0; a.toast('헤드램프를 켜고 날개 사이로 조심조심 들어가요…', 1800); setTimeout(() => { if (r) r.go = undefined; a.next(); }, 1700);
    },
    cat(a) { if (a.flag('fanStop')) { a.toast('쇠밥이는 바람개비 너머로 가 버렸어요.', 1600); return; } a.setFlag('cat'); a.toast('관장 할머니 고양이 <b>쇠밥</b>이에요. 까만 털에 발만 하얀 양말을 신은 것 같아요. 바람개비 너머를 보며 “야옹!” 해요.', 3000); },
    photo(a) { a.setFlag('photo'); a.look('빛바랜 사진과 벽 달력', `${photoSVG()}<p>안전모를 쓴 광부 아저씨들 사이에 <b>파란 리본</b>을 단 여자아이가 <b>발이 하얀 검은 고양이</b>를 안고 웃고 있어요.</p>`, 'photo'); },
    poster(a) { a.setFlag('poster'); a.look('체험관 포스터', `${posterSVG()}<p>아까 무섭게 말씀하시던 관장 할머니 사진이에요. 머리에 <b>파란 리본 핀</b>이 있어요.</p>`, 'poster'); },
    wallphone(a) { a.setFlag('wallphone'); a.toast('벽에 전화기를 걸어 두던 나무 받침만 남아 있어요. 쪽지: “옛날 전화기는 <b>전시장</b>으로 옮김 — 체험관 준비 중”', 3200); },
    door(a) { a.setFlag('door'); a.toast('쇠문이 밖에서 잠겼어요. 아무리 밀어도 꿈쩍 안 해요. 작은 창살 너머로 소나기가 쏟아져요.', 2600); },
    window(a) { a.setFlag('window'); a.toast('쏴아아— 소나기가 쏟아져요. 번쩍! 번개도 쳐요. 외삼촌과 관장 할머니는 마을에 열쇠를 가지러 가셨어요.', 3000); },
    scrib(a, sel) {
      if (sel !== 'torch') { a.toast('긴 의자 밑이 깜깜해요. 뭔가 긁힌 자국 같은데… <b>불빛</b>으로 비춰 봐야겠어요.', 2400); return; }
      a.setFlag('scrib'); a.done('scrib'); a.look('긴 의자 밑에 긁힌 글씨', `${scribSVG()}<p>못으로 꾹꾹 긁어 쓴 글씨예요. 녹음 속 아이가 쓴 걸까요?</p>`, 'scrib');
    },
    lunch(a) { a.toast('광부 아저씨들이 쓰던 낡은 양은 도시락과 주전자예요. 텅 비어 있어요.', 2000); },
    shelf(a) { if (a.flag('match')) { a.toast('석유 램프가 따뜻하게 빛나요.', 1400); return; } a.setFlag('match'); a.done('shelf'); a.give('match', '석유 램프 옆 성냥갑을 챙겼어요. 불은 조심해서 써요!'); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return;
    const stop = a.flag('fanStop'); if (r.fs === undefined) r.fs = stop ? 0 : 2.4;
    if (stop) { if (r.be === undefined) r.fs = 0; else { r.be += dt; r.fs = Math.max(0, 2.4 * (1 - r.be / 2.6)); } } else r.fs = 2.4;
    r.fan.rotation.z -= r.fs * dt; if (stop && r.fs === 0) { const q = Math.PI / 2, rz = r.fan.rotation.z, tg = Math.round((rz - Math.PI / 4) / q) * q + Math.PI / 4; r.fan.rotation.z += (tg - rz) * Math.min(1, dt * 3); }
    r.streams.forEach((s, i) => { const k = r.fs / 2.4; s.rotation.x = -(.35 + .9 * k) + Math.sin(tt * (9 + i * 2) + i) * .25 * (k + .15); s.rotation.y = Math.sin(tt * 6 + i) * .2 * k; });
    if (r.be !== undefined) { r.crank.visible = true; r.crank.rotation.z = -Math.min(r.be, 2.6) * 6; } else if (stop) r.crank.visible = true;
    if (r.lo !== undefined) { r.lo += dt; r.lkDoor.rotation.y = sm(r.lo, 0, .8) * -1.6; } else if (a.flag('lockerOK')) r.lkDoor.rotation.y = -1.6;
    if (r.xo !== undefined) { r.xo += dt; r.exDoor.rotation.y = sm(r.xo, 0, .8) * 1.5; } else if (a.flag('exOK')) r.exDoor.rotation.y = 1.5;
    r.phCrank.visible = !a.flag('exOK');
    if (r.play === undefined) r.play = 0; r.play += dt; const spin = r.play < 14 ? 1 : 0; r.dk.reels.forEach((rl, i) => rl.rotation.y -= dt * spin * (i ? 2.4 : 3.1)); r.dk.needle.forEach((n, i) => n.rotation.y = spin * (Math.sin(tt * 13 + i * 2) * .35 + Math.sin(tt * 5.3) * .2));
    /* 고양이 */
    const k = r.kt; k.segs.forEach((s, i) => s.rotation.z = Math.sin(tt * 2.2 - i * .5) * .18);
    if (stop) { if (r.ce === undefined) r.ce = r.be !== undefined ? -3.2 : 99; r.ce += dt; const u = clamp(r.ce / 2.2, 0, 1); k.g.position.set(-.9 + u * .9, 0, -2.75 - u * 3.2); k.g.rotation.y = Math.PI; k.g.visible = r.ce < 2.2; k.legs.forEach((l, i) => l.rotation.x = r.ce > 0 && r.ce < 2.2 ? Math.sin(tt * 14 + i * Math.PI / 2 * (i % 2 ? 1 : 3)) * .5 : 0); }
    else { k.head.rotation.y = Math.sin(tt * .7) * .35; }
    /* 비·번개·전등 */
    r.rainT.offset.y = (tt * 1.6) % 1; r.rainT.offset.x = Math.sin(tt * .3) * .05;
    const fl = (Math.sin(tt * .37) > .985 ? 1 : 0) * (Math.sin(tt * 40) > 0 ? 1 : .3); r.flashL.intensity = fl * 18; r.outM.color.setScalar(1 + fl * 1.6);
    r.pend.rotation.z = Math.sin(tt * .9) * .03; r.pend.rotation.x = Math.sin(tt * .7 + 1) * .025; r.oilL.intensity = 3 + Math.sin(tt * 17) * .25 + Math.sin(tt * 7.3) * .2;
    /* 바람개비 속으로 들어가는 연출 */
    if (r.go !== undefined) { r.go += dt; r.P.position.z = sm(r.go, 0, 1.6) * 2.7; r.P.position.x = .75 * sm(r.go, 0, 1.0); } else { r.P.position.z = 0; r.P.position.x = 0; }
  },
};
/* ================= 방 2: 반짝 수정 동굴 (가운데 방) ================= */
const RC = 12.2, CSY = .82, CCY = -1.2;
const LAKE = [-2.5, -5.0, 3.0], FALLP = [2.4, -10.15], STAND2 = [2.3, -9.0], SLU = [-.2, -9.75], WROCK = [2.4, 2.2];
const CRK_A = [2.4, -10.3], CRK_B = [3.0, -16.9];
const chalkSVG = () => SV('0 0 520 300', 500, `<rect x="0" y="0" width="520" height="300" fill="#2b2a2e"/><text x="260" y="28" font-size="18" text-anchor="middle" fill="#fff">동굴 친구들은 어디서 어떻게 살까? — 은별</text>
  <g stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round">
  <path d="M30 60 h100"/><path d="M80 62 v14"/><path d="M56 104 Q80 70 104 104 Q92 96 80 108 Q68 96 56 104 Z"/><circle cx="80" cy="84" r="8"/><path d="M76 92 l-3 6 M84 92 l3 6"/>
  <path d="M170 150 Q215 118 260 150"/><ellipse cx="215" cy="104" rx="26" ry="16"/><path d="M190 112 l-12 10 l6 -2 l-4 8 M240 112 l12 10 l-6 -2 l4 8"/><circle cx="234" cy="98" r="2"/>
  <path d="M300 92 h120 M300 150 h120"/><path d="M320 118 Q345 100 370 118 Q345 136 320 118 Z"/><path d="M370 118 l14 -10 v20 Z"/><path d="M335 104 l6 -8 l6 8"/><path d="M330 98 q4 -6 8 0 M380 102 q4 -6 8 0"/>
  <path d="M440 150 l20 -24 l20 24"/><ellipse cx="470" cy="100" rx="22" ry="10"/><path d="M450 106 l-16 28 M486 106 l12 -30 l8 34"/><path d="M490 96 q20 -30 24 -40 M486 94 q10 -30 2 -44"/></g>
  <text x="80" y="140" font-size="15" text-anchor="middle" fill="#fff">박쥐</text><text x="80" y="160" font-size="12" text-anchor="middle" fill="#ddd">얇은 날개막</text><text x="80" y="176" font-size="12" text-anchor="middle" fill="#ddd">천장에 거꾸로!</text>
  <text x="215" y="176" font-size="15" text-anchor="middle" fill="#fff">두더지</text><text x="215" y="196" font-size="12" text-anchor="middle" fill="#ddd">삽 같은 앞발</text><text x="215" y="212" font-size="12" text-anchor="middle" fill="#ddd">흙 밑에 길이…</text>
  <text x="360" y="176" font-size="15" text-anchor="middle" fill="#fff">동굴 물고기</text><text x="360" y="196" font-size="12" text-anchor="middle" fill="#ddd">지느러미 · 아가미</text><text x="360" y="212" font-size="12" text-anchor="middle" fill="#ddd">호수 속에 첨벙</text>
  <text x="470" y="176" font-size="15" text-anchor="middle" fill="#fff">꼽등이</text><text x="470" y="196" font-size="12" text-anchor="middle" fill="#ddd">아주 긴 뒷다리</text><text x="470" y="212" font-size="12" text-anchor="middle" fill="#ddd">바위 위 폴짝!</text>
  <text x="260" y="262" font-size="15" text-anchor="middle" fill="#ffe082">생김새를 보면 사는 곳이 보여!</text><text x="260" y="286" font-size="13" text-anchor="middle" fill="#bbb">(분필 그림이 희미해요. 불빛을 비추니 겨우 보여요)</text>`, '#2b2a2e');
const SHP = {
  rtri: '<svg viewBox="0 0 60 60" width="54"><path d="M10 50 L10 12 L50 50 Z" fill="#a1887f" stroke="#4e342e" stroke-width="2"/></svg>',
  rect: '<svg viewBox="0 0 60 60" width="54"><rect x="6" y="18" width="48" height="26" fill="#a1887f" stroke="#4e342e" stroke-width="2"/></svg>',
  sq: '<svg viewBox="0 0 60 60" width="54"><rect x="12" y="12" width="36" height="36" fill="#a1887f" stroke="#4e342e" stroke-width="2"/></svg>',
  tri: '<svg viewBox="0 0 60 60" width="54"><path d="M30 8 L52 50 L8 50 Z" fill="#a1887f" stroke="#4e342e" stroke-width="2"/></svg>',
  para: '<svg viewBox="0 0 60 60" width="54"><path d="M18 16 L56 16 L42 46 L4 46 Z" fill="#a1887f" stroke="#4e342e" stroke-width="2"/></svg>',
  circ: '<svg viewBox="0 0 60 60" width="54"><circle cx="30" cy="30" r="21" fill="#a1887f" stroke="#4e342e" stroke-width="2"/></svg>',
};
/* 끝 장면 카메라 [시각, x, z, yaw, pitch] (동굴 그룹 W 기준 자리) */
const EK = [[0, 2.3, -9.0, -.05, .06], [1.4, 2.35, -10.0, -.06, .03], [4.6, 2.75, -13.4, -.1, 0], [7.4, 3.0, -16.6, -.12, -.04], [9.6, 3.1, -19.2, -.1, -.24], [12.4, 3.1, -19.3, 1.2, -.1], [18.6, 3.1, -19.3, 1.2, -.08], [21.6, 3.1, -19.3, .05, -.2], [40, 3.1, -19.3, 0, -.18]];
const ekAt = e => { let i = 0; while (i < EK.length - 2 && e > EK[i + 1][0]) i++; const [t0, ...A] = EK[i], [t1, ...B] = EK[i + 1]; const u = sm(e, t0, t1); return A.map((v, k) => v + (B[k] - v) * u); };
function outsideScene(c, W) {
  const { THREE, M, box, cyl, sph, at } = c; SEED = 41; const O = new THREE.Group(); W.add(O);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(58, 40, 20), new THREE.MeshBasicMaterial({ map: skyTex2(c), side: THREE.BackSide, depthWrite: false, fog: false })); sky.position.set(3, 0, -30); sky.rotation.y = Math.PI; sky.renderOrder = -2; O.add(sky);
  const mt = mountainRing(c, 54, 40, ['rgba(140,170,190,.0)', '#8aa6b8', '#6b947a', '#4f7f55'], 9); mt.position.set(3, -6, -40); O.add(mt);
  const mt2 = mountainRing(c, 44, 30, ['rgba(90,130,90,0)', '#5d8a58', '#4a7a46', '#3d6b3a'], 4); mt2.position.set(3, -12, -42); O.add(mt2);
  const vy = -24; const val = new THREE.Mesh(new THREE.PlaneGeometry(110, 72), M(0xffffff, { r: .95, map: c.ctex(512, 512, (g, w, h) => { g.fillStyle = '#6f9a4a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 140; i++) { g.fillStyle = ['#8fbf54', '#7cae4a', '#a7c96a', '#5e8a3e'][i % 4]; g.fillRect(rr() * w, rr() * h, 18 + rr() * 40, 12 + rr() * 26); } g.strokeStyle = '#d8c9a0'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, h * .62); g.bezierCurveTo(w * .3, h * .5, w * .6, h * .75, w, h * .58); g.stroke(); g.strokeStyle = '#8fc3df'; g.lineWidth = 16; g.beginPath(); g.moveTo(w * .05, 0); g.bezierCurveTo(w * .4, h * .3, w * .2, h * .6, w * .55, h); g.stroke(); }) })); val.rotation.x = -Math.PI / 2; val.position.set(3, vy, -58); O.add(val);
  const wallMs = [0xf3ede0, 0xe8e0cc, 0xfaf6ee].map(cc => M(cc, { r: .8 })), roofMs = [0x2e6fb0, 0xc0392b, 0x3e8e5a, 0x8e5a3c].map(cc => M(cc, { r: .6 }));
  for (let i = 0; i < 34; i++) { const x = -22 + rr() * 50, z = -38 - rr() * 30; const h = house(c, 2.4 + rr() * 1.4, 2 + rr() * 1.2, wallMs[i % 3], roofMs[i % 4]); h.position.set(x, vy, z); h.rotation.y = (rr() - .5) * .8; O.add(h); }
  const sch = new THREE.Group(); sch.position.set(14, vy, -48); O.add(sch); sch.add(at(box(9, 3.2, 3, M(0xf5e6c8)), 0, 1.6, 0)); sch.add(at(box(9.4, .3, 3.4, M(0x6d4c41)), 0, 3.3, 0)); sch.add(at(box(1.2, 4.6, 1.2, M(0xf5e6c8)), 4.2, 2.3, .3)); sch.add(at(box(11, .02, 7, M(0xc9a66b, { r: 1 })), 0, .02, 4.6));
  for (let i = 0; i < 40; i++) { const t = roundTree(c, 3 + rr() * 3, 1.3 + rr(), [0x4f8a3c, 0x3f7a35, 0x6a9e45][i % 3]); t.position.set(-30 + rr() * 66, vy, -30 - rr() * 40); O.add(t); }
  const mist = glowTex(c, '255,255,255'); for (let i = 0; i < 16; i++) { const s = sprite(c, mist, 14 + rr() * 10, .28, false); s.position.set(-20 + rr() * 50, vy + 4 + rr() * 6, -34 - rr() * 30); O.add(s); }
  const rb = rainbowMesh(c, 40, 4.6); rb.position.set(6, vy, -72); rb.material.opacity = 0; O.add(rb);
  /* 바위 턱(절벽 위) */
  const ledgeM = M(0xffffff, { r: .9, map: rockTex(c, [4, 4], [120, 112, 98], { cracks: 12 }) });
  const ledge = new THREE.Mesh(new THREE.CircleGeometry(3.6, 30), M(0xffffff, { r: .95, map: c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#6c7a4a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = ['#7f8f55', '#5b6a3c', '#8a8a78', '#6e6e60'][i % 4]; g.fillRect(rr() * w, rr() * h, 4 + rr() * 10, 3 + rr() * 8); } }, [3, 3]) })); ledge.rotation.x = -Math.PI / 2; ledge.position.set(2.8, .01, -17.6); O.add(ledge);
  for (const [x, y, z, s] of [[.2, .4, -15.4, 1.6], [5.6, .5, -15.2, 1.8], [-.6, 1.6, -14.6, 1.7], [6.4, 1.8, -14.8, 1.6], [2.0, 3.0, -14.4, 2.2], [4.4, 3.2, -14.6, 2.0], [6.6, -.2, -18.4, .9], [-.4, -.2, -18.0, .7], [6.0, -.4, -20.2, .6]]) { const b = boulder(c, s, ledgeM, x * 7 + z); b.position.set(x, y, z); O.add(b); }
  const cliff = new THREE.Mesh(new THREE.CylinderGeometry(3.7, 7, 25, 26, 4, true), ledgeM); cliff.position.set(2.8, -12.5, -17.6); O.add(cliff);
  { const A = new THREE.Vector3(-5.2, -2.3, -23.4), B = new THREE.Vector3(-.2, -.02, -19.4); const rp = new THREE.Mesh(new THREE.BoxGeometry(1.5, .1, A.distanceTo(B)), M(0xb59f7a, { r: 1 })); rp.position.copy(A).add(B).multiplyScalar(.5); rp.lookAt(B); O.add(rp); }
  for (let i = 0; i < 22; i++) { const a = rr() * 6.28, d = rr() * 3.3; const t = grassTuft(c, [0x6f9a3a, 0x86ad4a][i % 2]); t.position.set(2.8 + Math.cos(a) * d, 0, -17.6 + Math.sin(a) * d); O.add(t); }
  for (let i = 0; i < 20; i++) { const a = rr() * 6.28, d = rr() * 3.3; O.add(at(sph(.05, M([0xffeb3b, 0xffffff, 0xce93d8, 0xff8a80][i % 4], { r: .7 }), 6), 2.8 + Math.cos(a) * d, .12, -17.6 + Math.sin(a) * d)); }
  const pud = new THREE.Mesh(new THREE.CircleGeometry(.45, 18), M(0xbfd8e8, { r: .05, m: .3 })); pud.rotation.x = -Math.PI / 2; pud.position.set(4.3, .02, -17.4); pud.scale.set(1.4, 1, 1); O.add(pud);
  /* 할머니·외삼촌 */
  const gm = person(c, { skirt: 0x6a5a8a, top: 0xe8e2f0, hair: 0xdcdcdc, grey: true, bob: true, shoe: 0x5d4037, sock: 0xd7ccc8 });
  gm.head.add(at(sph(.075, M(0xdcdcdc, { r: .9 }), 10), 0, .08, -.15)); { const bw = new THREE.Group(); bw.position.set(.1, .12, -.1); gm.head.add(bw); for (const k of [-1, 1]) { const w = new THREE.Mesh(new THREE.ConeGeometry(.045, .09, 4), M(0x1e5bd6, { r: .5 })); w.rotation.z = k * Math.PI / 2; w.position.x = k * .045; bw.add(w); } bw.add(sph(.02, M(0x1e5bd6), 6)); }
  const umb = new THREE.Group(); umb.position.set(0, -.5, 0); gm.arms[1].add(umb); umb.add(at(cyl(.01, .01, .7, M(0x5d4037), 5), 0, .1, 0)); umb.rotation.x = .3;
  O.add(gm.g);
  const uc = person(c, { top: 0xf4c430, bot: 0x37474f, glasses: true, hair: 0x2b2018 }); O.add(uc.g);
  const ct = cat(c); O.add(ct.g);
  return { O, rb, gm, uc, ct };
}
const room2 = {
  id: 'cave', name: '반짝 수정 동굴',
  bounds: { type: 'circle', r: 10.6 },
  start: { x: 0, z: 9.0, yaw: 0 },
  backStart: { x: -8.7, z: 1.0, yaw: -Math.PI / 2 },
  bg: 0x07080c, exposure: 1.3,
  models: ['catB'],
  decoys: ['cart'],
  sparkY: { spk: 2.9, chalk: 2.2, bdoor: 2.6, lake: .9, bats: 2.6, wrock: 1.1, sluice: 1.9, falls: 2.3, cat2: .9 },
  intro: '날개 사이를 지나자… 와! 천장 가득 별처럼 빛나는 벌레들, 반짝이는 수정, 지하 호수와 폭포! 시원한 바람이 불어오고, 기둥 위 스피커에서 또 지지직 소리가 나요.',
  hints: [
    '기둥 위 스피커의 목소리를 들어 봐요. 방송실 문은 은별이의 동물 수수께끼로 잠겨 있어요. 문 옆 바위의 흰 그림을 🔦 헤드램프로 비춰 봐요.',
    '생김새를 보면 사는 곳을 알 수 있어요: 날개, 삽 같은 앞발, 지느러미, 긴 뒷다리. 방송실에서 양초를 구해 성냥으로 불을 붙이고, 바람 재는 바위에서 바람이 오는 쪽을 찾아요. 수문 장치에는 직각이 있는 판만 맞아요.',
    '박쥐 → 날아다니고 거꾸로 매달려 쉬어요, 두더지 → 땅속 굴, 동굴 물고기 → 물속, 꼽등이 → 바위 위를 뛰어요. 양초 + 성냥 → 🔥 촛불을 바위에 → 바람은 폭포 쪽! 수문 장치에서 직각삼각형·직사각형·정사각형 판을 골라요 → 폭포를 눌러 바위틈으로 나가요.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 23;
    const W = new THREE.Group(); scene.add(W);
    /* 동굴 껍데기·바닥 */
    const rockMat = M(0xffffff, { r: .92, map: rockTex(c, [7, 4], [86, 78, 74], { spark: 260, sparkCol: 'rgba(200,220,255,.9)', vein: 5, veinCol: 'rgba(150,140,170,.45)' }), side: THREE.BackSide });
    const angS = Math.PI / 2, angW = Math.atan2(1.0, -10.4), angC = Math.atan2(-10.5, 2.4);
    const shell = caveShell(c, RC, CSY, CCY, [{ ang: angS, w: .15, y0: -2, y1: 3.1 }, { ang: angW, w: .12, y0: -2, y1: 2.75 }, { ang: angC, w: .085, y0: -2, y1: 2.95 }], rockMat, .8); W.add(shell);
    const flT = rockTex(c, [6, 6], [70, 66, 64], { cracks: 30, spark: 80 });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(13.5, 48), M(0xffffff, { r: .7, map: flT })); floor.rotation.x = -Math.PI / 2; W.add(floor);
    for (let i = 0; i < 7; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(.3 + rr() * .4, 16), M(0x5a6a76, { r: .05, m: .2, e: 0x0c1a22, ei: 1, t: true, op: .55 })); p.rotation.x = -Math.PI / 2; const a = rr() * 6.28, d = 3 + rr() * 6; p.position.set(Math.cos(a) * d, .012, Math.sin(a) * d); p.scale.set(1.5, 1, 1); W.add(p); }
    /* 빛 벌레 */
    const gw = glowworms(c, shell, 2200, [[0x8ffcff, .13], [0x5ee8ff, .09], [0xc8fff2, .17]]); W.add(gw);
    /* 종유석·석순 */
    const stM = M(0xffffff, { r: .7, map: rockTex(c, [1, 2], [150, 138, 120], { cracks: 4 }) });
    for (let i = 0; i < 34; i++) { const t = shell.userData.up[Math.floor(rr() * shell.userData.up.length)]; const v = new THREE.Vector3().fromBufferAttribute(shell.userData.pos, t[0]); if (v.y < 5.5) continue; const s = stalag(c, .6 + rr() * 1.4, .12 + rr() * .2, stM, true); s.position.set(v.x * .97, v.y - .4, v.z * .97); W.add(s); }
    for (const [x, z, h] of [[-6.8, 5.6, 1.6], [-7.6, 4.2, 1.0], [6.0, 7.4, 1.8], [7.0, 6.4, 1.1], [-4.8, -8.7, 1.4], [5.4, -8.3, .9], [8.9, -5.0, 1.5], [-8.9, -3.6, 1.2], [-9.3, -1.9, .8], [4.4, 8.4, .9]]) { const s = stalag(c, h, h * .22, stM); s.position.set(x, h / 2, z); W.add(s); col(x, z, h * .22 + .05); }
    /* 수정 */
    const crys = [[6.6, -7.4, 0xb388ff, 1.7], [-7.2, -6.6, 0x64ffda, 1.3], [8.6, 4.4, 0xb388ff, 1.2], [-5.6, 8.0, 0x64ffda, 1.0], [9.6, -1.0, 0x80d8ff, .9], [-9.6, 6.2, 0xb388ff, .8], [-1.6, -9.9, 0x80d8ff, .8]];
    for (const [x, z, cc, s] of crys) { const g = crystalCluster(c, cc, 9, s); g.position.set(x, 0, z); W.add(g); col(x, z, s * .35); }
    for (const [x, z, cc] of [[6.0, -6.8, 0xb388ff], [-6.6, -6.0, 0x64ffda], [8.0, 4.0, 0xb388ff], [-5.2, 7.4, 0x64ffda]]) { const L = new THREE.PointLight(cc, 7, 10, 1.25); L.position.set(x, 1.4, z); W.add(L); }
    /* 지하 호수 + 빛 나는 물고기 */
    const lakeT = ctex(256, 256, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); r.addColorStop(0, '#1d6d78'); r.addColorStop(.75, '#0f3f4c'); r.addColorStop(1, '#0a2a33'); g.fillStyle = r; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(160,240,255,${.05 + rr() * .08})`; g.beginPath(); g.arc(w / 2, h / 2, rr() * w / 2, rr() * 6, rr() * 6 + 1); g.stroke(); } });
    const lake = new THREE.Mesh(new THREE.CircleGeometry(LAKE[2], 40), new THREE.MeshStandardMaterial({ map: lakeT, roughness: .08, metalness: .2, emissive: 0x0c3c44, emissiveIntensity: .8, transparent: true, opacity: .93 })); lake.rotation.x = -Math.PI / 2; lake.position.set(LAKE[0], .04, LAKE[1]); W.add(lake); col(LAKE[0], LAKE[1], LAKE[2]);
    const rimM = M(0xffffff, { r: .85, map: rockTex(c, [1, 1], [92, 86, 80]) }); for (let i = 0; i < 22; i++) { const a = i / 22 * 6.28; const b = boulder(c, .3 + rr() * .3, rimM, i); b.position.set(LAKE[0] + Math.cos(a) * (LAKE[2] + .1), .05, LAKE[1] + Math.sin(a) * (LAKE[2] + .1)); W.add(b); }
    const lkL = new THREE.PointLight(0x4fd8e8, 4, 8, 1.3); lkL.position.set(LAKE[0], .6, LAKE[1]); W.add(lkL);
    const fishM = M(0xeefcff, { e: 0x9ff4ff, ei: .8, r: .3 }); const fish = []; for (let i = 0; i < 6; i++) { const f = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), fishM); b.scale.set(1, .5, 2.2); f.add(b); const tl = new THREE.Mesh(new THREE.ConeGeometry(.06, .12, 4), fishM); tl.rotation.x = Math.PI / 2; tl.position.z = -.24; f.add(tl); f.userData = { r: .8 + rr() * 1.8, s: .25 + rr() * .3, p: rr() * 6 }; W.add(f); fish.push(f); }
    const lkA = new THREE.Group(); lkA.position.set(LAKE[0] + 2.2, 0, LAKE[1] + 2.0); W.add(lkA); hit(c, lkA, 1.4, .3, 1.4, 0, .1, 0); obj('lake', lkA, [.0, -2.6], '지하 호수', 1.7);
    /* 폭포 + 바위틈(출구) */
    const fallT = streakTex(c, '235,250,255', 120, .85); fallT.wrapS = fallT.wrapT = THREE.RepeatWrapping; fallT.repeat.set(1.5, 2.5);
    const fallT2 = streakTex(c, '200,235,255', 80, .7); fallT2.wrapS = fallT2.wrapT = THREE.RepeatWrapping; fallT2.repeat.set(2, 3);
    const fallG = new THREE.PlaneGeometry(1.9, 3.2, 4, 6); const fp = fallG.attributes.position; for (let i = 0; i < fp.count; i++) { const y = fp.getY(i), u = (y + 1.6) / 3.2; fp.setZ(i, -u * .5 + .08 * Math.sin(fp.getX(i) * 5)); fp.setX(i, fp.getX(i) * (1 - u * .35)); }
    const fallM = new THREE.MeshBasicMaterial({ map: fallT, transparent: true, depthWrite: false, opacity: .95, color: 0xdff6ff, side: THREE.DoubleSide });
    const fallM2 = new THREE.MeshBasicMaterial({ map: fallT2, transparent: true, depthWrite: false, opacity: .7, color: 0xbfe8ff, side: THREE.DoubleSide });
    const fall = new THREE.Group(); fall.position.set(FALLP[0], 1.6, FALLP[1] - .05); W.add(fall); fall.add(new THREE.Mesh(fallG, fallM)); const f2 = new THREE.Mesh(fallG, fallM2); f2.position.z = .06; f2.scale.x = 1.15; fall.add(f2);
    const fallBack = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3.2), new THREE.MeshBasicMaterial({ color: 0x8fb4c8, transparent: true, opacity: .7, depthWrite: false })); fallBack.position.set(0, 0, -.25); fall.add(fallBack);
    const mistT = glowTex(c, '220,240,255'); const mists = []; for (let i = 0; i < 7; i++) { const s = sprite(c, mistT, .8 + rr() * .8, .2, true); s.position.set(FALLP[0] + (rr() - .5) * 1.6, .3 + rr() * .6, FALLP[1] + .2 + rr() * .4); W.add(s); mists.push(s); }
    const basin = new THREE.Mesh(new THREE.CircleGeometry(1.3, 24), new THREE.MeshStandardMaterial({ color: 0x2f6f80, roughness: .1, metalness: .2, emissive: 0x0f3a44, emissiveIntensity: .6 })); basin.rotation.x = -Math.PI / 2; basin.position.set(FALLP[0], .03, FALLP[1] + .4); basin.scale.set(1.3, .7, 1); W.add(basin);
    const strm = new THREE.Mesh(new THREE.PlaneGeometry(.7, 7.2), new THREE.MeshStandardMaterial({ color: 0x2f6f80, roughness: .1, metalness: .2, emissive: 0x0f3a44, emissiveIntensity: .6 })); strm.rotation.x = -Math.PI / 2; strm.rotation.z = Math.atan2(LAKE[0] + 1.6 - FALLP[0], -(LAKE[1] - 2.3 - FALLP[1])); strm.position.set((FALLP[0] + LAKE[0] + 1.6) / 2, .025, (FALLP[1] + LAKE[1] - 2.3) / 2); W.add(strm);
    col(FALLP[0], FALLP[1], .6);
    for (let i = 0; i < 8; i++) { const b = boulder(c, .35 + rr() * .4, rimM, 40 + i); b.position.set(FALLP[0] + (i < 4 ? -1.4 : 1.4) + (rr() - .5) * .4, .1, FALLP[1] + .2 + (i % 4) * .25); W.add(b); }
    { const lip = boulder(c, .75, rimM, 55); lip.scale.set(1.6, .6, .8); lip.position.set(FALLP[0], 3.35, -10.85); W.add(lip); W.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.3, .3), new THREE.MeshBasicMaterial({ color: 0x050607 })), FALLP[0], 3.12, -10.66)); }
    const fallL = new THREE.PointLight(0xcfeaff, 3, 8, 1.3); fallL.position.set(FALLP[0], 2.2, FALLP[1] + 1.2); W.add(fallL);
    /* 바위틈 굴 */
    const cdx = CRK_B[0] - CRK_A[0], cdz = CRK_B[1] - CRK_A[1], cL = Math.hypot(cdx, cdz) + 1.2;
    const cg = new THREE.BoxGeometry(1.7, 2.9, cL, 6, 8, 18); const cpp = cg.attributes.position; for (let i = 0; i < cpp.count; i++) { const x = cpp.getX(i), y = cpp.getY(i), z = cpp.getZ(i); if (y > -1.4) { cpp.setX(i, x * (1 + .35 * nz3(y * 1.7, z * .9, 3))); cpp.setY(i, y + .25 * nz3(x * 2, z, 1) * (y > 0 ? 1 : .4)); } }
    cg.computeVertexNormals(); const inv = new THREE.MeshBasicMaterial({ visible: false }); const crkM = M(0xffffff, { r: .95, map: rockTex(c, [2, 4], [80, 74, 70], { cracks: 16 }), side: THREE.BackSide });
    const crk = new THREE.Mesh(cg, [crkM, crkM, crkM, crkM, inv, inv]); crk.position.set((CRK_A[0] + CRK_B[0]) / 2, 1.45, (CRK_A[1] + CRK_B[1]) / 2); crk.rotation.y = yawTo(cdx, cdz); W.add(crk);
    const fA = new THREE.Group(); fA.position.set(FALLP[0], 0, FALLP[1] + .1); W.add(fA); hit(c, fA, 1.9, 4, .3, 0, 2, -.2); obj('falls', fA, STAND2, '폭포', 1.6);
    /* 물막이 수문: 위쪽 막이판 + 나무 물길 + 아래 장치 */
    const wdM = M(0x6b4a33, { r: .85 }), wdM2 = M(0x8a6444, { r: .8 });
    const gate = at(box(1.4, .5, .1, wdM2), FALLP[0], 3.75, -10.55); W.add(gate);
    const FL = [[FALLP[0] - .4, 3.15, -10.45], [-.5, 2.95, -9.95], [-2.9, 2.65, -7.6]];
    for (let i = 0; i < 2; i++) { const [a1, b1, c1] = FL[i], [a2, b2, c2] = FL[i + 1]; const len = Math.hypot(a2 - a1, b2 - b1, c2 - c1); const tr = new THREE.Group(); tr.position.set((a1 + a2) / 2, (b1 + b2) / 2, (c1 + c2) / 2); tr.lookAt(a2, b2, c2); W.add(tr); tr.add(at(box(.5, .05, len, wdM), 0, -.15, 0)); for (const k of [-1, 1]) tr.add(at(box(.05, .3, len, wdM), k * .25, 0, 0)); }
    for (const [x, y, z] of FL.slice(1)) { W.add(at(box(.18, y, .18, wdM), x, y / 2, z)); W.add(at(box(.9, .12, .12, wdM), x, y - .3, z)); }
    const fall2 = new THREE.Mesh(new THREE.PlaneGeometry(.5, 2.6), new THREE.MeshBasicMaterial({ map: fallT2, transparent: true, depthWrite: false, opacity: 0, color: 0xdff6ff, side: THREE.DoubleSide })); fall2.position.set(-2.9, 1.3, -7.45); fall2.rotation.y = .4; W.add(fall2);
    const slu = new THREE.Group(); slu.position.set(SLU[0], 0, SLU[1]); slu.rotation.y = .05; W.add(slu); col(SLU[0], SLU[1] - .15, .55);
    slu.add(at(box(1.3, 1.1, .16, wdM), 0, .75, -.2)); for (const k of [-1, 1]) slu.add(at(box(.14, 1.5, .2, wdM), k * .72, .75, -.2));
    const slotM = M(0x241a12, { r: 1 }); const slots = [];
    const triS = new THREE.Shape(); triS.moveTo(-.16, -.14); triS.lineTo(-.16, .16); triS.lineTo(.16, -.14); triS.lineTo(-.16, -.14);
    [[new THREE.ShapeGeometry(triS), -.4], [new THREE.PlaneGeometry(.36, .2), 0], [new THREE.PlaneGeometry(.26, .26), .4]].forEach(([g, x]) => { const s = new THREE.Mesh(g, slotM); s.position.set(x, .82, -.11); slu.add(s); slots.push(s); });
    const plates = slots.map((s, i) => { const p = new THREE.Mesh(s.geometry, M(0xa1887f, { r: .8 })); p.position.copy(s.position); p.position.z += .02; p.visible = false; slu.add(p); return p; });
    const wheel = new THREE.Group(); wheel.position.set(.95, 1.0, .02); slu.add(wheel); wheel.add(new THREE.Mesh(new THREE.TorusGeometry(.3, .035, 8, 24), M(0x5d4037, { r: .6 }))); for (let i = 0; i < 4; i++) { const sp = box(.6, .04, .04, M(0x5d4037)); sp.rotation.z = i * Math.PI / 4; wheel.add(sp); }
    const sluS = label(c, .9, .16, '물막이 수문 장치', '#ffe082', '#3e2723', 30); sluS.position.set(0, 1.45, -.1); slu.add(sluS);
    W.add(rod(c, [SLU[0] + .9, 1.1, SLU[1] - .1], [FALLP[0] - .6, 3.7, -10.5], .02, M(0x3e3e3e, { m: .5, r: .5 })));
    W.add(rod(c, [1.0, 0, -9.7], [1.2, 3.1, -10.3], .05, wdM)); W.add(rod(c, [1.55, 0, -9.6], [1.75, 3.1, -10.2], .05, wdM)); for (let i = 1; i < 7; i++) W.add(rod(c, [1.0 + i * .029, i * .44, -9.7 - i * .086], [1.55 + i * .029, i * .44, -9.6 - i * .086], .025, wdM));
    obj('sluice', slu, [0, -8.7], '물막이 수문 장치', 1.6);
    /* 고양이 쇠밥 (폭포 옆 바위) */
    const ktR = boulder(c, .45, rimM, 77); ktR.position.set(4.0, .15, -8.6); W.add(ktR);
    const kt = cat(c); kt.g.position.set(4.0, .42, -8.6); kt.g.rotation.y = yawTo(FALLP[0] - 4.0, FALLP[1] - (-8.6)) + Math.PI; W.add(kt.g); col(4.0, -8.6, .45);
    obj('cat2', kt.g, [3.5, -7.6], '고양이 쇠밥', 1.6);
    /* 바람 재는 바위 + 광부 촛대 */
    const wr = new THREE.Group(); wr.position.set(WROCK[0], 0, WROCK[1]); W.add(wr); col(WROCK[0], WROCK[1], .45);
    const wrb = boulder(c, .55, rimM, 9); wrb.scale.set(1, .9, 1); wrb.position.y = .25; wr.add(wrb); wr.add(at(cyl(.4, .45, .06, M(0x6e665e, { r: .9 }), 16), 0, .62, 0));
    wr.add(at(cyl(.012, .02, .2, M(0x333333, { m: .5 }), 6), .05, .72, 0)); wr.add(at(box(.12, .015, .02, M(0x333333, { m: .5 })), .0, .66, 0));
    const wrS = label(c, .5, .14, '바람 재는 곳', '#2b2a2e', '#ffffff', 30); wrS.rotation.x = -Math.PI / 2 + .3; wrS.position.set(-.1, .655, .18); wr.add(wrS);
    const cdl = new THREE.Group(); cdl.position.set(.05, .78, 0); cdl.visible = false; wr.add(cdl); cdl.add(at(cyl(.022, .022, .12, M(0xfff8e1, { r: .7 }), 10), 0, 0, 0));
    const flame = new THREE.Group(); flame.position.y = .07; cdl.add(flame); const flm = new THREE.Mesh(new THREE.ConeGeometry(.022, .08, 8), new THREE.MeshBasicMaterial({ color: 0xffb74d, transparent: true, opacity: .95 })); flm.position.y = .04; flame.add(flm); const fgl = sprite(c, glowTex(c, '255,190,90'), .4, .8); fgl.position.y = .05; flame.add(fgl);
    const cdlL = new THREE.PointLight(0xffb060, 0, 4, 1.5); cdlL.position.set(.05, .95, 0); wr.add(cdlL);
    obj('wrock', wr, [2.0, 3.1], '바람 재는 바위', 1.6);
    /* 스피커 기둥 (테이프 둘째 이야기) */
    const spk = new THREE.Group(); spk.position.set(-2.2, 0, 7.4); W.add(spk); col(-2.2, 7.4, .2);
    spk.add(at(cyl(.07, .09, 2.7, wdM, 8), 0, 1.35, 0)); const hs = hornSpeaker(c); hs.position.set(0, 2.55, .1); hs.rotation.x = .15; spk.add(hs);
    spk.add(at(box(.24, .3, .12, M(0x4b5b4b, { r: .6 })), 0, 1.3, .1)); spk.add(at(cyl(.035, .035, .03, M(0x43a047, { e: 0x2e7d32, ei: .8 }), 10), 0, 1.34, .17)); spk.children[spk.children.length - 1].rotation.x = Math.PI / 2;
    const spkS = label(c, .5, .14, '갱내 방송 ▶', '#fffde7', '#3e2723', 30); spkS.position.set(0, 1.55, .12); spk.add(spkS);
    W.add(rod(c, [-2.2, 2.6, 7.4], [-6.5, 5.5, 5.0], .012, M(0x222222))); W.add(rod(c, [-6.5, 5.5, 5.0], [-9.8, 3.0, 1.6], .012, M(0x222222)));
    obj('spk', spk, [-1.6, 6.5], '갱내 스피커', 1.6);
    /* 남쪽: 바람개비 굴 (램프실로 돌아가기) */
    const tunS = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 4.4, 26, 1, true), M(0xffffff, { r: .95, map: rockTex(c, [4, 1], [74, 68, 62]), side: THREE.BackSide })); tunS.rotation.x = Math.PI / 2; tunS.position.set(0, 1.45, 12.3); W.add(tunS);
    const fanB = new THREE.Group(); fanB.position.set(0, 1.45, 13.6); W.add(fanB); fanB.add(new THREE.Mesh(new THREE.TorusGeometry(1.25, .04, 6, 32), M(0x555b58, { m: .4 }))); for (let i = 0; i < 4; i++) { const b = at(box(.46, 1.05, .03, M(0x9aa79c, { m: .25 })), 0, .66, 0); const bg = new THREE.Group(); bg.rotation.z = i * Math.PI / 2 + .4; bg.add(b); b.rotation.y = .45; fanB.add(bg); }
    W.add(at(new THREE.Mesh(new THREE.CircleGeometry(1.34, 26), new THREE.MeshBasicMaterial({ color: 0xffcf8a })), 0, 1.45, 14.4)); W.children[W.children.length - 1].rotation.y = Math.PI;
    const tsL = new THREE.PointLight(0xffc27a, 3, 7, 1.4); tsL.position.set(0, 1.5, 12.2); W.add(tsL);
    W.add(at(timberFrame(c, 2.6, 2.6, wdM, .22), 0, 0, 10.6));
    const mouthM = M(0xffffff, { r: .95, map: rockTex(c, [1.5, 1.5], [80, 72, 66], { spark: 40 }) });
    { const ring = new THREE.Mesh(new THREE.RingGeometry(1.34, 3.4, 36), mouthM); ring.rotation.y = Math.PI; ring.position.set(0, 1.45, 11.0); W.add(ring); }
    { const wm = wallHoles(c, 4.4, 3.8, [[1.2, 0, 3.2, 2.55]], mouthM); wm.rotation.y = Math.PI / 2; wm.position.set(-10.95, -.1, 3.2); W.add(wm); }
    const bkA = new THREE.Group(); bkA.position.set(0, 0, 10.35); W.add(bkA); hit(c, bkA, 2.6, 2.6, .1, 0, 1.3, .1); obj('back', bkA, [0, 9.4], '램프실로 돌아가기', 1.5);
    /* 서쪽: 방송실 굴 + 은별이 문 */
    const tw = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.5, 2.0), [inv, M(0x2a2018, { e: 0x4a2c14, ei: 1, side: THREE.BackSide }), M(0xffffff, { r: .95, map: rockTex(c, [2, 1], [74, 68, 62]), side: THREE.BackSide }), M(0xffffff, { r: .95, map: plankTex(c, [3, 1], [96, 76, 56]), side: THREE.BackSide }), M(0xffffff, { r: .95, map: rockTex(c, [2, 1], [74, 68, 62]), side: THREE.BackSide }), M(0xffffff, { r: .95, map: rockTex(c, [2, 1], [74, 68, 62]), side: THREE.BackSide })]); tw.position.set(-12.6, 1.25, 1.0); W.add(tw);
    for (const x of [-10.5, -11.8, -13.1]) { const tf = timberFrame(c, 1.7, 2.25, wdM, .18); tf.position.set(x, 0, 1.0); tf.rotation.y = Math.PI / 2; W.add(tf); }
    const bdP = new THREE.Group(); bdP.position.set(-10.62, 0, .25); W.add(bdP);
    const bdT = ctex(256, 512, (g, w, h) => { g.fillStyle = '#7a5a3c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#6d4f34' : '#856444'; g.fillRect(i * w / 5, 0, w / 5 - 3, h); } TXT(g, '방송실', w / 2, 70, 44, '#fffde7'); g.font = '40px sans-serif'; g.textAlign = 'center'; g.fillText('🦇 🐾', w / 2, 200); g.fillText('🐟 🦗', w / 2, 260); TXT(g, '수수께끼를 풀어야', w / 2, 340, 24, '#fffde7'); TXT(g, '열려요! — 은별', w / 2, 372, 24, '#fffde7'); });
    const bdD = at(box(.06, 2.1, 1.5, M(0xffffff, { r: .8, map: bdT })), 0, 1.05, .75); bdP.add(bdD); bdD.material.map.rotation = 0; bdP.add(at(box(.08, .08, .3, M(0x9e9e9e, { m: .5 })), .05, 1.0, 1.3));
    const bdLock = at(box(.12, .32, .3, M(0x8d6e63, { r: .7 })), .1, 1.0, 1.2); bdP.add(bdLock);
    const bdA = new THREE.Group(); bdA.position.set(-10.3, 0, 1.0); W.add(bdA); hit(c, bdA, .1, 2.1, 1.5, -.2, 1.05, 0); obj('bdoor', bdA, [-9.3, 1.0], '방송실 문', 1.6);
    const r3L = new THREE.PointLight(0xffc27a, 0, 6, 1.4); r3L.position.set(-12.5, 1.6, 1.0); W.add(r3L);
    /* 분필 그림 바위 */
    const chT = ctex(512, 320, (g, w, h) => { g.fillStyle = '#3a393d'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 4; g.lineCap = 'round'; const L = (pts) => { g.beginPath(); g.moveTo(...pts[0]); pts.slice(1).forEach(p => g.lineTo(...p)); g.stroke(); };
      L([[40, 60], [140, 60]]); g.beginPath(); g.ellipse(90, 100, 28, 18, 0, 0, 7); g.stroke(); L([[62, 100], [40, 126], [62, 118]]); L([[118, 100], [140, 126], [118, 118]]);
      g.beginPath(); g.ellipse(230, 110, 34, 20, 0, 0, 7); g.stroke(); L([[200, 122], [184, 140]]); L([[260, 122], [276, 140]]); L([[180, 170], [280, 170]]);
      g.beginPath(); g.ellipse(360, 110, 40, 16, 0, 0, 7); g.stroke(); L([[400, 110], [420, 96], [420, 124], [400, 110]]); for (let i = 0; i < 4; i++) L([[330 + i * 22, 150], [340 + i * 22, 140]]);
      g.beginPath(); g.ellipse(460, 120, 22, 10, 0, 0, 7); g.stroke(); L([[446, 126], [430, 160]]); L([[476, 126], [490, 92], [500, 160]]);
      TXT(g, '어디서 살까?', w / 2, 250, 40, 'rgba(255,255,255,.85)'); TXT(g, '— 은별', w - 80, 296, 26, 'rgba(255,255,255,.8)'); });
    const chalk = new THREE.Group(); chalk.position.set(-9.25, 0, 4.7); chalk.rotation.y = yawTo(9.25, -4.7) + Math.PI; W.add(chalk); col(-9.25, 4.7, .5);
    chalk.add(at(boulder(c, .9, rimM, 3), 0, .4, -.5)); const slab = at(box(2.4, 1.6, .3, M(0x5a585c, { r: .9 })), 0, 1.35, 0); slab.rotation.x = -.06; chalk.add(slab);
    const chP = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.38), new THREE.MeshStandardMaterial({ map: chT, roughness: .95, color: 0x3c3c3c })); chP.position.set(0, 1.36, .16); chP.rotation.x = -.06; chalk.add(chP);
    obj('chalk', chalk, [-8.2, 4.1], '분필 그림 바위', 1.7);
    /* 동쪽: 막힌 옛 갱도 + 광차(헛다리) + 박쥐 */
    const railM = M(0x7a6a5a, { m: .5, r: .5 }); const rl = new THREE.Group(); rl.position.set(8.5, 0, 4.4); rl.rotation.y = Math.atan2(-4.4, 8.5) + Math.PI / 2; W.add(rl); for (const k of [-.3, .3]) rl.add(at(box(.06, .06, 5.0, railM), k, .05, 0)); for (let i = 0; i < 8; i++) rl.add(at(box(.9, .05, .16, wdM), 0, .02, -2.3 + i * .62));
    const cart = new THREE.Group(); cart.position.set(7.4, 0, 3.85); cart.rotation.y = rl.rotation.y; W.add(cart); col(7.4, 3.85, .75);
    const cartM = M(0x6d5a4a, { m: .4, r: .6 }); const cg2 = new THREE.CylinderGeometry(.62, .45, .6, 4, 1, true); const cb = new THREE.Mesh(cg2, M(0x7a5d48, { m: .35, r: .6, side: THREE.DoubleSide })); cb.rotation.y = Math.PI / 4; cb.scale.set(1, 1, 1.4); cb.position.y = .62; cart.add(cb); for (const k of [-1, 1]) for (const j of [-1, 1]) { const wh = cyl(.14, .14, .06, cartM, 12); wh.rotation.z = Math.PI / 2; wh.position.set(k * .3, .15, j * .4); cart.add(wh); }
    for (let i = 0; i < 5; i++) cart.add(at(boulder(c, .14 + rr() * .1, M(0x3c3a40, { r: .5, m: .3 }), 60 + i), (rr() - .5) * .5, .85, (rr() - .5) * .6));
    obj('cart', cart, [6.3, 3.3], '녹슨 광차', 1.7);
    const cv = timberFrame(c, 1.8, 2.2, M(0x4e3a2a, { r: .9 }), .2); cv.position.set(10.6, 0, 4.9); cv.rotation.y = rl.rotation.y; cv.rotation.z = .12; W.add(cv);
    for (let i = 0; i < 9; i++) { const b = boulder(c, .4 + rr() * .5, rimM, 90 + i); b.position.set(10.4 + (rr() - .5) * 1.4, .2 + rr() * 1.4, 4.9 + (rr() - .5) * 1.4); W.add(b); }
    const bats = new THREE.Group(); bats.position.set(9.0, 0, -2.4); W.add(bats); const batM = M(0x1a1a1f, { r: .8 }); const batL = [];
    for (let i = 0; i < 9; i++) { const b = new THREE.Group(); b.position.set((rr() - .5) * 1.8, 5.2 + rr() * 1.1, (rr() - .5) * 1.6); bats.add(b); b.scale.setScalar(1.8); const bb = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), batM); bb.scale.set(1, 1.6, 1); b.add(bb); for (const k of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.12, .16), M(0x3a3440, { side: THREE.DoubleSide })); w.position.set(k * .07, 0, 0); w.rotation.y = k * .9; b.add(w); b.add(at(sph(.012, M(0xff8a80, { e: 0xff5252, ei: .6 }), 6), k * .025, -.07, .05)); } batL.push(b); }
    { const bL = new THREE.PointLight(0xb39ddb, 3, 5, 1.4); bL.position.set(8.4, 4.2, -2.2); W.add(bL); }
    obj('bats', bats, [8.1, -2.0], '박쥐들', 2.8);
    /* 천장 틈 빛 기둥 */
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.25, 1.1, 8.6, 18, 1, true), new THREE.MeshBasicMaterial({ color: 0xbcd6e8, transparent: true, opacity: .05, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); beam.position.set(-4.6, 4.3, 1.2); W.add(beam);
    const spot = new THREE.Mesh(new THREE.CircleGeometry(1.1, 20), new THREE.MeshBasicMaterial({ color: 0x9fb8c8, transparent: true, opacity: .25, depthWrite: false })); spot.rotation.x = -Math.PI / 2; spot.position.set(-4.6, .02, 1.2); W.add(spot);
    const drips = []; for (let i = 0; i < 8; i++) { const d = at(box(.012, .14, .012, new THREE.MeshBasicMaterial({ color: 0xd6ecff, transparent: true, opacity: .7 })), -4.6 + (rr() - .5) * 1.2, 8 * rr(), 1.2 + (rr() - .5) * 1.2); d.userData.v = 4 + rr() * 2; W.add(d); drips.push(d); }
    /* 바깥 (끝 장면) */
    const out = outsideScene(c, W);
    /* 조명 */
    const hemi = new THREE.HemisphereLight(0x9fb8ff, 0x2a2430, .75); scene.add(hemi); const amb = new THREE.AmbientLight(0xffffff, .28); scene.add(amb);
    const dl = new THREE.DirectionalLight(0xfff3dc, 0); dl.position.set(-20, 30, 10); scene.add(dl);
    return { W, gw, fish, fall, fallM, fallM2, fallBack, fallT, fallT2, mists, fall2, gate, slu, plates, wheel, kt, cdl, flame, cdlL, bdP, r3L, batL, drips, out, hemi, amb, dl };
  },
  objects: {
    spk(a) {
      a.setFlag('spk'); a.done('spk');
      a.look('📢 갱내 스피커 — 둘째 이야기', `<div class="paper" style="line-height:1.75">“지지직… 동굴에 잘 왔어! 반짝반짝 예쁘지? 천장의 별은 진짜 별이 아니라 <b>빛을 내는 작은 벌레</b>들이야.<br>나는 지금 서쪽 굴 <b>방송실</b>에서 말하고 있어. 방송실 문은 내가 만든 <b>동물 수수께끼</b>로 잠가 뒀지. 문 옆 바위에 그린 내 그림을 <b>불빛으로 비춰 봐</b>.<br>아 참, 어젯밤엔 우리 마을에 처음으로 <b>텔레비전</b>이 들어와서 온 동네 사람들이 우리 집 마당에 모였어! 흑백인데도 정말 신기했어.<br>…우리 까망이는 자꾸 <b>폭포 앞</b>에 가서 앉아. 왜 그럴까?”</div><p class="small">마을에 처음 들어온 흑백 텔레비전? 아주 옛날이야기 같아요.</p>`, 'tape2');
    },
    chalk(a, sel) {
      if (sel !== 'torch') { a.toast('바위에 흰 분필 그림이 희미하게 있어요. 너무 어두워서 잘 안 보여요. <b>불빛</b>으로 비춰 봐요.', 2600); return; }
      a.setFlag('chalk'); a.done('chalk'); a.look('분필 그림 — 동굴 친구들', chalkSVG(), 'chalk');
    },
    bdoor(a) {
      const r = a.refsOf(1);
      if (a.flag('bdoor')) { a.toast('방송실로 들어가요.', 900); setTimeout(() => a.goRoom(2), 400); return; }
      a.lock({ type: 'match', title: '은별이의 동물 수수께끼 자물쇠', intro: '<p>방송실 문에 나무 자물쇠가 달려 있어요. “동굴 친구들이 어떻게 사는지 맞혀 봐! — 은별”</p>',
        left: ['🦇 박쥐', '🐾 두더지', '🐟 동굴 물고기', '🦗 꼽등이'], right: ['땅속에 굴을 파며 살아요', '물속에서 지느러미로 헤엄쳐요', '날개로 날아다니고 거꾸로 매달려 쉬어요', '긴 뒷다리로 바위 위를 뛰어다녀요'], answer: [2, 0, 1, 3],
        no: '아직 아니에요. 분필 그림에서 생김새(날개, 앞발, 지느러미, 뒷다리)를 다시 봐요.',
        ok: '딸깍! 방송실 문이 열렸어요.', onSolve: () => { a.setFlag('bdoor'); a.done('bdoor'); if (r) r.de = 0; setTimeout(() => a.toast('방송실 안에서 누가 말하고 있을까요? 들어가 봐요!', 2400), 1300); } });
    },
    lake(a) { a.setFlag('lake'); a.toast('맑은 지하 호수예요. 하얗고 투명한 물고기들이 지느러미를 살랑이며 헤엄쳐요. 폭포 물이 흘러들어 와요.', 3000); },
    bats(a) { a.setFlag('bats'); a.toast('천장에 박쥐들이 <b>거꾸로 매달려</b> 자고 있어요. 얇은 날개막으로 몸을 감쌌어요. 쉿!', 2600); },
    cart(a) { a.toast('녹슨 광차(광석 수레)예요. 바퀴가 꽉 녹슬어 꿈쩍도 안 해요. 레일 끝 옛 갱도는 돌무더기로 막혔어요.', 2800); },
    cat2(a) { a.setFlag('cat2'); a.toast(a.flag('gate') ? '쇠밥이가 바위틈 앞에서 “야옹!” 하고 따라오라는 듯 꼬리를 세워요.' : '쇠밥이가 폭포 옆 바위에 앉아 폭포 쪽을 바라봐요. 수염이 바람에 살랑살랑 흔들려요.', 2800); },
    wrock(a, sel) {
      const r = a.refsOf(1);
      if (a.flag('wind')) { a.toast('촛불 불꽃이 남쪽(바람개비 굴 쪽)으로 누워요. 바람은 <b>폭포 쪽</b>에서 불어와요!', 2600); return; }
      if (sel === 'litcandle') { a.take('litcandle'); a.setFlag('wind'); a.done('wrock'); a.good(); if (r) r.we = 0; a.toast('촛대에 촛불을 꽂았어요. 불꽃이 남쪽으로 쓰러지듯 누워요!', 2600); setTimeout(() => a.look('바람이 오는 쪽', SV('0 0 420 170', 380, '<rect width="420" height="170" fill="#1f2230"/><text x="60" y="34" font-size="16" fill="#9fe3ff" text-anchor="middle">폭포 (북)</text><text x="360" y="34" font-size="16" fill="#ffcc80" text-anchor="middle">바람개비 굴 (남)</text><path d="M40 90 h80 M100 76 l20 14 l-20 14" stroke="#9fe3ff" stroke-width="4" fill="none"/><text x="80" y="124" font-size="14" fill="#9fe3ff" text-anchor="middle">바람 →</text><rect x="200" y="100" width="20" height="50" fill="#fff8e1"/><path d="M210 100 Q226 92 250 80 Q228 96 214 98 Z" fill="#ffb74d"/><text x="300" y="90" font-size="14" fill="#ffcc80">불꽃이 남쪽으로 누워요</text>', '#1f2230') + '<p>불꽃은 바람에 밀려 <b>바람이 가는 쪽</b>으로 누워요. 불꽃이 남쪽(바람개비 굴)으로 누웠으니, 바람은 반대쪽 <b>북쪽 — 폭포</b>에서 불어와요!</p><p class="paper">바람은 눈에 보이지 않는 <b>공기(기체)</b>가 움직이는 거예요. 바람이 들어오는 곳 = 밖과 이어진 곳!</p>', 'wind'), 2700); return; }
      if (sel === 'candle') { a.toast('양초에 불이 붙어 있지 않아요. 성냥과 합쳐 불을 붙여요.', 2200); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('평평한 바위에 쇠 촛대가 꽂혀 있어요. 분필 글씨: “바람 재는 곳”. 여기에 불 켠 초를 세우면 될 것 같아요.', 2800);
    },
    sluice(a) {
      const r = a.refsOf(1);
      if (a.flag('gate')) { a.toast('수문이 닫혀 폭포 물이 옆 물길로 흘러가요.', 1800); return; }
      if (!a.flag('wind')) { a.toast('물막이 수문 장치예요. 폭포 물을 막을 수 있대요. 그런데 왜 폭포를 막아야 할까요? 먼저 바람이 어디서 불어오는지 알아봐요.', 3200); return; }
      a.lock({ type: 'pick', title: '물막이 수문 장치', intro: '<p>바람은 폭포 쪽에서 불어와요! 폭포 물을 막으면 뒤에 길이 보일지도 몰라요.</p><p class="paper">수문 틀은 <b>네모 틀</b>이라 모서리가 모두 <b>직각</b>이에요. <b>직각이 있는 막이판</b>만 틀에 꼭 맞아요. 맞는 판을 <b>모두</b> 골라 끼워요.</p>',
        items: [{ k: 'tri', n: '가 판', svg: SHP.tri }, { k: 'rect', n: '나 판', svg: SHP.rect }, { k: 'circ', n: '다 판', svg: SHP.circ }, { k: 'rtri', n: '라 판', svg: SHP.rtri }, { k: 'para', n: '마 판', svg: SHP.para }, { k: 'sq', n: '바 판', svg: SHP.sq }], need: ['rect', 'rtri', 'sq'], no: '덜컹! 틀에 안 맞는 판이 끼었거나, 맞는 판을 덜 골랐어요. 직각(ㄴ자 모서리)이 있는 판을 모두 골라요.',
        ok: '척, 척, 척! 막이판이 꼭 맞았어요.', onSolve: () => { a.setFlag('gate'); a.done('sluice'); if (r) r.ge = 0; setTimeout(() => a.toast('끼익… 바퀴를 돌리자 위쪽 수문이 닫히고, 폭포 물이 옆 물길로 흘러가요. 폭포가 멈추자 뒤에 숨어 있던 <b>바위틈</b>이 보여요!', 3600), 1300); } });
    },
    falls(a) {
      const r = a.refsOf(1);
      if (!a.flag('gate')) { a.toast(a.flag('wind') ? '폭포가 쏴아아 쏟아져요. 물보라 사이로 시원한 바람이 불어와요. 폭포 물을 막을 방법이 없을까요?' : '높은 바위틈에서 폭포가 쏴아아 쏟아져요. 물보라가 시원해요.', 2800); return; }
      if (a.flag('out')) return;
      a.setFlag('out'); if (r) r.oe = 0;
      ['spk', 'chalk', 'bdoor', 'lake', 'bats', 'wrock', 'sluice', 'falls', 'cat2'].forEach(k => a.done(k)); ['radio', 'rack', 'locker', 'drawer', 'exhibit', 'brake', 'fan', 'cat', 'photo', 'poster', 'wallphone', 'door', 'window', 'scrib', 'shelf'].forEach(k => a.done(k)); ['deck', 'tapebox', 'map3', 'girldesk', 'basket', 'cabinet'].forEach(k => a.done(k));
      a.good();
      a.toast('쇠밥이를 따라 폭포가 멈춘 바위틈으로 들어가요. 바람이 얼굴에 솔솔 불어와요!', 3200);
      setTimeout(() => a.toast('저 앞에 환한 빛이 보여요!', 2600), 4200);
      setTimeout(() => a.toast('밖이다! 소나기가 그치고 하늘에 커다란 <b>무지개</b>가 떴어요. 🌈', 3200), 7800);
      setTimeout(() => a.toast('“쇠밥아! 얘야!” 관장 할머니와 외삼촌이 비탈길을 뛰어 올라와요.', 3200), 11500);
      setTimeout(() => a.toast('관장 할머니: “역시 이 길을 찾았구나. 그 녹음… <b>내가 열 살 때 남긴 거란다</b>.”', 3500), 15000);
      setTimeout(() => a.toast('관장 할머니: “나도 그 쇠문에 갇혔다가 우리 까망이를 따라 이 길로 나왔지. 길 잃은 아이가 또 생길까 봐 아빠랑 녹음해 두었어.”', 3900), 19000);
      setTimeout(() => a.toast('녹음 속 <b>은별</b>이가 바로 관장 할머니였어요! 파란 리본 핀을 꽂은 할머니가 활짝 웃어요. “드디어 <b>밖에서 만났구나</b>.”', 3900), 23200);
      setTimeout(() => a.win(), 27800);
    },
    back(a) { a.toast('바람개비 날개 사이로 램프실에 돌아가요.', 1200); setTimeout(() => a.goRoom(0), 400); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.W) return;
    r.gw.userData.mats.forEach((m, i) => { m.opacity = .7 + .3 * Math.sin(tt * (1.1 + i * .37) + i * 2); });
    r.fish.forEach((f, i) => { const u = f.userData; const t = tt * u.s + u.p; f.position.set(LAKE[0] + Math.cos(t) * u.r, .0, LAKE[1] + Math.sin(t) * u.r); f.rotation.y = -t + (i % 2 ? 0 : Math.PI); });
    r.fallT.offset.y = (tt * 1.4) % 1; r.fallT2.offset.y = (tt * 1.9) % 1; r.mists.forEach((m, i) => { m.material.opacity = (.14 + .08 * Math.sin(tt * 2 + i)) * r.fallM.opacity; });
    r.batL.forEach((b, i) => { b.rotation.z = Math.sin(tt * .8 + i) * .08; });
    r.drips.forEach(d => { d.position.y -= d.userData.v * dt; if (d.position.y < 0) d.position.y = 8.2; });
    r.kt.segs.forEach((s, i) => s.rotation.z = Math.sin(tt * 2 - i * .5) * .2); r.kt.head.rotation.y = Math.sin(tt * .6) * .3;
    /* 방송실 문 */
    if (a.flag('bdoor')) { if (r.de === undefined) r.de = 9; r.de += dt; r.bdP.rotation.y = sm(r.de, 0, 1) * 1.5; r.r3L.intensity = 4 * sm(r.de, 0, 1); }
    /* 촛불 */
    const wind = a.flag('wind'); r.cdl.visible = wind; if (wind) { r.flame.rotation.x = 1.05 + Math.sin(tt * 13) * .12; r.flame.rotation.z = Math.sin(tt * 7) * .1; r.cdlL.intensity = 1.6 + Math.sin(tt * 15) * .3; }
    /* 수문·폭포 */
    if (a.flag('gate')) { if (r.ge === undefined) r.ge = 9; r.ge += dt; const u = sm(r.ge, .3, 3.2); r.fallM.opacity = .95 * (1 - u); r.fallM2.opacity = .7 * (1 - u); r.fallBack.material.opacity = .7 * (1 - u); r.fall.visible = u < .999; r.fall2.material.opacity = .8 * sm(r.ge, 1.0, 3.0); r.gate.position.y = 3.75 - .55 * sm(r.ge, 0, 1.5); r.wheel.rotation.z = -sm(r.ge, 0, 1.6) * 7; r.plates.forEach(p => p.visible = true); r.fallT2.offset.y = (tt * 1.9) % 1; }
    if (a.flag('gate') && !a.flag('out')) { r.kt.g.position.set(2.9, 0, -9.9); r.kt.g.rotation.y = yawTo(0, -1) + Math.PI; }
    /* 끝 장면: 바위틈 → 바깥 */
    const O = r.out; const S = a.S;
    if (a.flag('out')) {
      if (r.oe === undefined) r.oe = 40; r.oe += dt; const e = r.oe;
      const [cx, cz, yaw, pitch] = ekAt(e); r.W.position.set(STAND2[0] - cx, 0, STAND2[1] - cz); r.cam = { x: STAND2[0], z: STAND2[1], yaw, pitch };
      if (S) { S.x = STAND2[0]; S.z = STAND2[1]; S.yaw = yaw; S.pitch = pitch; }
      const day = sm(e, 5.2, 8.0); r.dl.intensity = 1.7 * day; r.hemi.intensity = .75 + .35 * day; r.hemi.color.setHex(day > .5 ? 0xd8ecff : 0x9fb8ff); r.hemi.groundColor.setHex(day > .5 ? 0x6a7a50 : 0x2a2430); r.amb.intensity = .28 + .2 * day;
      O.rb.material.opacity = .85 * sm(e, 7.5, 10.5);
      const kc = O.ct; const ku = sm(e, 0, 8.6); kc.g.visible = true; kc.g.position.set(2.5 + ku * .8 + sm(e, 8.6, 12.5) * -1.0, 0, -10.6 - ku * 7.6 + sm(e, 8.6, 12.5) * -1.6); kc.g.rotation.y = e < 8.6 ? Math.PI + .08 : yawTo(-1.0, -1.6) + Math.PI; kc.legs.forEach((l, i) => l.rotation.x = (e < 12.5) ? Math.sin(tt * 14 + i * 1.6) * .5 : 0); kc.segs.forEach((s, i) => s.rotation.z = Math.sin(tt * 3 - i * .5) * .2);
      const wk = (p, t0, from, to, face) => { const u = sm(e, t0, t0 + 3.2); p.g.visible = e > t0 - .2; p.g.position.set(from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u, from[2] + (to[2] - from[2]) * u); p.g.rotation.y = u < 1 ? yawTo(to[0] - from[0], to[2] - from[2]) + Math.PI : face; p.inner.position.y = u < 1 ? Math.abs(Math.sin(e * 9)) * .04 : 0; };
      wk(O.gm, 10.4, [-4.8, -2.15, -23.1], [1.36, 0, -20.28], yawTo(1.74, .98) + Math.PI); wk(O.uc, 10.9, [-5.6, -2.45, -23.7], [.31, 0, -19.46], yawTo(2.79, .16) + Math.PI);
      O.gm.arms[1].rotation.x = e > 13.6 ? -1.2 - Math.sin(e * 3) * .3 : 0; O.uc.arms[0].rotation.x = e > 14 ? -2.4 + Math.sin(e * 6) * .3 : 0;
      if (e > 30 && !a.flag('won2')) { a.setFlag('won2'); a.win(); }
    } else { r.W.position.set(0, 0, 0); O.ct.g.visible = false; O.gm.g.visible = false; O.uc.g.visible = false; }
    O.O.visible = a.flag('gate') || a.flag('out');
  },
};
/* ================= 방 3: 갱내 방송실 ================= */
const HW3 = 3.0, HD3 = 2.4, H3 = 2.45;
const tapeBoxSVG = () => SV('0 0 480 250', 460, `<rect x="0" y="0" width="480" height="250" fill="#efe6d4"/>
  ${[['첫째 이야기', '램프실', '3분 20초', '#1e88e5'], ['둘째 이야기', '수정 동굴', '2분 55초', '#43a047'], ['셋째 이야기', '방송실', '?', '#e53935']].map(([a, b, t, cc], i) => `<rect x="${20 + i * 152}" y="20" width="136" height="120" rx="8" fill="#fff" stroke="${cc}" stroke-width="4"/><circle cx="${88 + i * 152}" cy="62" r="24" fill="#5d4037"/><circle cx="${88 + i * 152}" cy="62" r="8" fill="#ccc"/><text x="${88 + i * 152}" y="108" font-size="16" text-anchor="middle" fill="#333">${a} · ${b}</text><text x="${88 + i * 152}" y="130" font-size="18" text-anchor="middle" fill="${cc}" font-weight="bold">${t}</text>`).join('')}
  <text x="240" y="174" font-size="15" text-anchor="middle" fill="#4e342e">이야기 세 개를 테이프 하나에 이어서 녹음했어.</text>
  <text x="240" y="198" font-size="15" text-anchor="middle" fill="#4e342e">카운터는 맨 처음 <tspan font-weight="bold">0분 00초</tspan>부터 재!</text>
  <text x="240" y="222" font-size="15" text-anchor="middle" fill="#c62828">셋째 이야기는 둘째 이야기가 끝나는 곳부터야.</text>
  <text x="440" y="244" font-size="12" text-anchor="end" fill="#8d6e63">75. 7. 28. 은별</text>`, '#efe6d4');
const map3SVG = () => SV('0 0 480 230', 460, `<rect x="0" y="0" width="480" height="230" fill="#f4f0e2"/><text x="240" y="26" font-size="18" text-anchor="middle" fill="#37474f">쇠돌 광산 갱내 방송 구역도</text>
  <rect x="30" y="140" width="110" height="56" rx="6" fill="#ffe0b2" stroke="#8d6e63"/><text x="85" y="166" font-size="15" text-anchor="middle">램프실</text><text x="85" y="186" font-size="12" text-anchor="middle" fill="#6d4c41">📢 첫째 이야기</text>
  <ellipse cx="250" cy="120" rx="90" ry="60" fill="#d1c4e9" stroke="#5e35b1"/><text x="250" y="114" font-size="15" text-anchor="middle">수정 동굴</text><text x="250" y="134" font-size="12" text-anchor="middle" fill="#4527a0">📢 둘째 이야기</text>
  <rect x="360" y="140" width="100" height="56" rx="6" fill="#c8e6c9" stroke="#2e7d32"/><text x="410" y="166" font-size="15" text-anchor="middle">방송실</text><text x="410" y="186" font-size="12" text-anchor="middle" fill="#1b5e20">📼 녹음 장치</text>
  <line x1="140" y1="166" x2="166" y2="150" stroke="#8d6e63" stroke-width="5"/><line x1="334" y1="140" x2="360" y2="160" stroke="#8d6e63" stroke-width="5"/>
  <path d="M260 60 q10 -18 22 -24" stroke="#1565c0" stroke-width="2" fill="none" stroke-dasharray="4 3"/><text x="300" y="40" font-size="13" fill="#1565c0">폭포 · 까망이 길?</text><text x="250" y="78" font-size="16" text-anchor="middle">💧</text>`, '#f4f0e2');
const girlSVG = () => SV('0 0 500 260', 480, `<rect x="0" y="0" width="500" height="260" fill="#d7c4a5"/>
  <rect x="16" y="16" width="146" height="150" fill="#fff" transform="rotate(-3 89 91)"/><ellipse cx="88" cy="110" rx="34" ry="24" fill="#222"/><circle cx="88" cy="72" r="20" fill="#222"/><path d="M72 58 l4 -14 l8 10 M104 58 l-4 -14 l-8 10" fill="#222"/><circle cx="81" cy="72" r="4" fill="#c6ff00"/><circle cx="95" cy="72" r="4" fill="#c6ff00"/>${[62, 78, 98, 114].map(x => `<rect x="${x - 5}" y="128" width="10" height="10" rx="3" fill="#fff" stroke="#999"/>`).join('')}<text x="88" y="156" font-size="14" text-anchor="middle" fill="#333">우리 까망이 (양말 신은 발!)</text>
  <rect x="176" y="20" width="150" height="150" fill="#fff" transform="rotate(2 251 95)"/><path d="M190 140 A60 60 0 0 1 312 140" stroke="#e53935" stroke-width="5" fill="none"/><path d="M196 140 A54 54 0 0 1 306 140" stroke="#fdd835" stroke-width="5" fill="none"/><path d="M202 140 A48 48 0 0 1 300 140" stroke="#43a047" stroke-width="5" fill="none"/><path d="M208 140 A42 42 0 0 1 294 140" stroke="#1e88e5" stroke-width="5" fill="none"/><rect x="236" y="96" width="26" height="44" fill="#90caf9"/><path d="M249 92 v-14 m0 0 l-6 6 m6 -6 l6 6" stroke="#333" stroke-width="2"/><text x="251" y="162" font-size="13" text-anchor="middle" fill="#333">폭포 뒤로 나가면 무지개!</text>
  <rect x="340" y="24" width="144" height="146" fill="#fffde7" transform="rotate(-2 412 97)"/><text x="412" y="70" font-size="22" text-anchor="middle" fill="#c62828">밖에서</text><text x="412" y="102" font-size="22" text-anchor="middle" fill="#c62828">만나자!</text><text x="412" y="140" font-size="26" text-anchor="middle">🎀</text>
  <rect x="120" y="186" width="260" height="60" rx="6" fill="#81c784"/><text x="250" y="214" font-size="18" text-anchor="middle" fill="#1b5e20">국어 공책</text><text x="250" y="236" font-size="15" text-anchor="middle" fill="#1b5e20">3학년 2반 김은별</text>`, '#d7c4a5');
const room3 = {
  id: 'studio', name: '갱내 방송실',
  bounds: { type: 'rect', hw: HW3, hd: HD3 },
  start: { x: 2.1, z: .3, yaw: Math.PI / 2 },
  backStart: { x: 2.1, z: .3, yaw: Math.PI / 2 },
  bg: 0x1d1a17, exposure: 1.3,
  models: ['catB'],
  decoys: ['mic'],
  sparkY: { deck: 1.9, tapebox: 1.85, map3: 2.15, girldesk: 1.2, basket: .6, cabinet: 1.95 },
  intro: '방송실 문을 열자… 아무도 없어요! 먼지 쌓인 방송 장치와 낡은 책상뿐이에요. 그럼 그 목소리는 어디서 들려온 걸까요?',
  hints: [
    '녹음기 카운터를 셋째 이야기가 시작하는 곳에 맞춰야 해요. 선반의 테이프 상자 메모를 봐요. 빨간 비상함은 은별이의 세 가지 수수께끼로 열려요.',
    '셋째 이야기는 첫째(3분 20초)와 둘째(2분 55초)가 끝난 다음부터예요. 초끼리 더해 60초가 넘으면 1분으로 바꿔요. 비상함: 돌은 고체, 물은 액체, 바람(공기)은 기체예요.',
    '3분 20초 + 2분 55초 = 6분 15초 → 다이얼 6 · 1 · 5. 비상함은 고체 → 액체 → 기체로 답하면 🕯️ 양초가 나와요. 양초 + 성냥 = 🔥 촛불을 들고 동굴로 돌아가요.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, col, obj } = c; SEED = 31;
    const P = new THREE.Group(); scene.add(P);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW3 * 2, HD3 * 2), M(0xffffff, { r: .85, map: plankTex(c, [2, 2], [112, 86, 62], { n: 10 }) })); fl.rotation.x = -Math.PI / 2; P.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(HW3 * 2, HD3 * 2), M(0xffffff, { r: .9, map: plankTex(c, [1, 2], [92, 70, 52], { n: 8, vert: true }) })); ce.rotation.x = Math.PI / 2; ce.position.y = H3; P.add(ce);
    const wdM = M(0x5a4030, { r: .85 });
    for (const x of [-1.8, 0, 1.8]) P.add(at(box(.2, .2, HD3 * 2, wdM), x, H3 - .1, 0));
    for (const [x, z] of [[-HW3 + .1, -HD3 + .1], [HW3 - .1, -HD3 + .1], [-HW3 + .1, HD3 - .1], [HW3 - .1, HD3 - .1]]) P.add(at(box(.2, H3, .2, wdM), x, H3 / 2, z));
    const rkT = rockTex(c, [2, 1], [96, 86, 76], { spark: 60 }); rkT.repeat.set(1 / 2.5, 1 / H3);
    const rkM = M(0xffffff, { r: .95, map: rkT });
    const wN = wallHoles(c, HW3 * 2, H3, [], rkM); wN.position.set(-HW3, 0, -HD3); P.add(wN);
    const wS = wallHoles(c, HW3 * 2, H3, [], rkM); wS.rotation.y = Math.PI; wS.position.set(HW3, 0, HD3); P.add(wS);
    const wW = wallHoles(c, HD3 * 2, H3, [], rkM); wW.rotation.y = Math.PI / 2; wW.position.set(-HW3, 0, HD3); P.add(wW);
    const wE = wallHoles(c, HD3 * 2, H3, [[HD3 - .8, 0, HD3 + .2, 2.1]], rkM); wE.rotation.y = -Math.PI / 2; wE.position.set(HW3, 0, -HD3); P.add(wE);
    const plM = M(0xffffff, { r: .85, map: plankTex(c, [3, 1], [128, 98, 70], { n: 10, vert: true }) });
    P.add(at(box(HW3 * 2, 1.2, .04, plM), 0, .6, -HD3 + .03)); P.add(at(box(HW3 * 2, 1.2, .04, plM), 0, .6, HD3 - .03)); P.add(at(box(.04, 1.2, HD3 * 2, plM), -HW3 + .03, .6, 0));
    P.add(at(box(.04, 1.2, HD3 - .8 + .0, plM), HW3 - .03, .6, -HD3 / 2 - .4 + .2)); P.add(at(box(.04, 1.2, HD3 - 1.2, plM), HW3 - .03, .6, HD3 - (HD3 - 1.2) / 2));
    /* 동쪽 문 → 동굴 */
    const tE = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.1, 1.0), [new THREE.MeshBasicMaterial({ visible: false }), new THREE.MeshBasicMaterial({ visible: false }), M(0xffffff, { r: .95, map: rockTex(c, [1, 1], [70, 64, 58]), side: THREE.BackSide }), M(0x3a3028, { side: THREE.BackSide }), M(0xffffff, { r: .95, map: rockTex(c, [1, 1], [70, 64, 58]), side: THREE.BackSide }), M(0xffffff, { r: .95, map: rockTex(c, [1, 1], [70, 64, 58]), side: THREE.BackSide })]); tE.position.set(HW3 + 1.2, 1.05, .3); P.add(tE);
    const glowEnd = ctex(128, 128, (g, w, h) => { g.fillStyle = '#04070b'; g.fillRect(0, 0, w, h); for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(140,255,250,${.3 + rr() * .6})`; g.fillRect(rr() * w, rr() * h * .5, 1.4, 1.4); } });
    const ge = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.1), new THREE.MeshBasicMaterial({ map: glowEnd })); ge.rotation.y = -Math.PI / 2; ge.position.set(HW3 + 2.38, 1.05, .3); P.add(ge);
    const tf = timberFrame(c, 1.0, 2.1, wdM, .14); tf.rotation.y = Math.PI / 2; tf.position.set(HW3 - .05, 0, .3); P.add(tf);
    const bkA = new THREE.Group(); bkA.position.set(HW3 - .05, 0, .3); P.add(bkA); hit(c, bkA, .1, 2.1, 1.0, .1, 1.05, 0); obj('back', bkA, [2.2, .3], '수정 동굴로 돌아가기', 1.4);
    /* 서쪽: 방송 장치 */
    const desk = at(box(.75, .78, 2.6, M(0x6b4a33, { r: .75 })), -HW3 + .42, .39, -.2); P.add(desk); col(-HW3 + .45, -1.0, .45); col(-HW3 + .45, -.2, .45); col(-HW3 + .45, .6, .45);
    const dk = reelDeck(c, { w: .9, d: .6 }); dk.g.rotation.z = -Math.PI / 2; dk.g.position.set(-HW3 + .14, 1.32, -.85); P.add(dk.g);
    const dkA = new THREE.Group(); dkA.position.set(-HW3 + .4, 0, -.85); P.add(dkA); hit(c, dkA, .3, .95, .7, -.2, 1.32, 0);
    const cntT = ctex(128, 48, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); TXT(g, '0 : 0 0', w / 2, h / 2, 30, '#ffeb3b'); });
    const cnt = new THREE.Mesh(new THREE.PlaneGeometry(.22, .08), new THREE.MeshBasicMaterial({ map: cntT })); cnt.rotation.y = Math.PI / 2; cnt.position.set(-HW3 + .32, .86, -.85); P.add(cnt);
    obj('deck', dkA, [-1.7, -.85], '큰 녹음기', 1.6);
    const mx = new THREE.Group(); mx.position.set(-HW3 + .45, .78, .35); P.add(mx); const mxb = at(box(.5, .12, .9, M(0x4e4a46, { r: .6 })), 0, .06, 0); mxb.rotation.z = .2; mx.add(mxb);
    for (let i = 0; i < 8; i++) mx.add(at(cyl(.02, .02, .03, M([0xd32f2f, 0xfdd835, 0xeeeeee, 0x43a047][i % 4], { r: .5 }), 8), .05 + (i % 2) * .1, .14 + (i % 2) * .02, -.35 + Math.floor(i / 2) * .2));
    for (const z of [-.1, .2]) { const vu = screen(c, .14, .08, 64, 40, (q, w, h) => { q.fillStyle = '#ffe9a8'; q.fillRect(0, 0, w, h); q.strokeStyle = '#333'; q.beginPath(); q.arc(w / 2, h, h * .8, Math.PI * 1.15, Math.PI * 1.85); q.stroke(); }, { color: 0xffffff }); vu.rotation.y = Math.PI / 2; vu.rotation.x = 0; vu.position.set(.26, .3, z); mx.add(vu); }
    const mic = new THREE.Group(); mic.position.set(-HW3 + .5, .78, 1.0); P.add(mic); mic.add(at(cyl(.08, .09, .02, M(0x333333, { m: .5 }), 14), 0, .01, 0)); mic.add(at(cyl(.008, .008, .3, M(0x9e9e9e, { m: .6 }), 6), 0, .16, 0)); const mh = at(cyl(.04, .04, .1, M(0xb0b0b0, { m: .6, r: .3 }), 12), .02, .34, 0); mh.rotation.z = .5; mic.add(mh);
    obj('mic', mic, [-1.7, 1.0], '마이크', 1.5);
    const air = new THREE.Group(); air.position.set(-HW3 + .05, 1.95, -.2); P.add(air); const airT = ctex(256, 96, (g, w, h) => { g.fillStyle = '#b71c1c'; g.fillRect(0, 0, w, h); TXT(g, '방송 중', w / 2, h / 2, 52, '#fff'); }); const airP = new THREE.Mesh(new THREE.PlaneGeometry(.6, .22), new THREE.MeshStandardMaterial({ map: airT, emissive: 0xff3b3b, emissiveIntensity: .25, emissiveMap: airT })); airP.rotation.y = Math.PI / 2; air.add(airP); air.add(at(box(.06, .26, .66, M(0x333333)), -.04, 0, 0));
    const airL = new THREE.PointLight(0xff4040, .6, 3, 1.5); airL.position.set(-HW3 + .4, 1.9, -.2); P.add(airL);
    const spkC = at(box(.4, .55, .35, M(0x3e3a36, { r: .7 })), -HW3 + .3, 1.6, 1.0); P.add(spkC); const sg = at(cyl(.12, .12, .01, M(0x6d6a66, { r: .8 }), 16), -HW3 + .5, 1.62, 1.0); sg.rotation.z = Math.PI / 2; P.add(sg);
    /* 북쪽: 교환대 · 테이프 선반 · 구역도 · 시계 */
    const sb = new THREE.Group(); sb.position.set(1.55, 0, -HD3 + .3); P.add(sb); col(1.55, -HD3 + .3, .5);
    sb.add(at(box(1.0, 1.25, .45, M(0x7a5536, { r: .75 })), 0, .62, 0)); const jkT = ctex(256, 128, (g, w, h) => { g.fillStyle = '#2b2b2b'; g.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) for (let k = 0; k < 4; k++) { g.fillStyle = '#c9a35a'; g.beginPath(); g.arc(20 + i * 42, 20 + k * 30, 7, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(20 + i * 42, 20 + k * 30, 3, 0, 7); g.fill(); } });
    const jk = new THREE.Mesh(new THREE.PlaneGeometry(.86, .45), new THREE.MeshStandardMaterial({ map: jkT, roughness: .6 })); jk.position.set(0, 1.0, .231); sb.add(jk);
    for (let i = 0; i < 5; i++) sb.add(rod(c, [-.35 + i * .17, .9, .24], [-.3 + i * .15, .45, .34], .008, M([0xd32f2f, 0x212121, 0x1565c0, 0x212121, 0xd32f2f][i])));
    const tsh = new THREE.Group(); tsh.position.set(.25, 1.3, -HD3 + .14); P.add(tsh); tsh.add(at(box(1.0, .04, .26, wdM), 0, 0, 0));
    [0x1e88e5, 0x43a047, 0xe53935].forEach((cc, i) => { const tb = at(box(.26, .26, .04, M(0xf5f0e6, { r: .8 })), -.32 + i * .32, .15, 0); tb.rotation.x = -.12; tsh.add(tb); tsh.add(at(box(.24, .05, .045, M(cc)), -.32 + i * .32, .24, 0)); });
    obj('tapebox', tsh, [.25, -1.35], '테이프 상자', 1.5);
    const mp = new THREE.Group(); mp.position.set(-1.25, 1.55, -HD3 + .04); P.add(mp); const mpT = ctex(384, 192, (g, w, h) => { g.fillStyle = '#f4f0e2'; g.fillRect(0, 0, w, h); TXT(g, '갱내 방송 구역도', w / 2, 22, 22, '#37474f'); g.fillStyle = '#ffe0b2'; g.fillRect(20, 110, 90, 50); g.fillStyle = '#d1c4e9'; g.beginPath(); g.ellipse(w / 2, 100, 70, 46, 0, 0, 7); g.fill(); g.fillStyle = '#c8e6c9'; g.fillRect(w - 110, 110, 90, 50); g.strokeStyle = '#8d6e63'; g.lineWidth = 5; g.beginPath(); g.moveTo(110, 135); g.lineTo(130, 120); g.moveTo(w - 130, 120); g.lineTo(w - 110, 135); g.stroke(); });
    mp.add(new THREE.Mesh(new THREE.PlaneGeometry(.9, .45), new THREE.MeshStandardMaterial({ map: mpT, roughness: .85 }))); mp.add(at(box(.96, .51, .02, wdM), 0, 0, -.015));
    obj('map3', mp, [-1.25, -1.4], '방송 구역도', 1.5);
    const clk = new THREE.Group(); clk.position.set(-.35, 2.0, -HD3 + .04); P.add(clk); clk.add(cyl(.16, .16, .03, M(0x6d4c41), 20)); clk.children[0].rotation.x = Math.PI / 2; const cf = new THREE.Mesh(new THREE.CircleGeometry(.14, 20), M(0xfff8e1)); cf.position.z = .017; clk.add(cf); const hh = at(box(.012, .08, .005, M(0x222222)), .03, -.01, .02); hh.rotation.z = -2.0; clk.add(hh); const mm = at(box(.008, .11, .005, M(0x222222)), 0, -.05, .021); mm.rotation.z = Math.PI; clk.add(mm);
    /* 북동: 빨간 비상함 */
    const cab = new THREE.Group(); cab.position.set(2.45, 0, -HD3 + .2); P.add(cab); cab.add(at(box(.6, .85, .32, M(0xc62828, { r: .5, m: .2 })), 0, 1.25, 0));
    const cabT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#c62828'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(w / 2 - 22, 40, 44, 120); g.fillRect(w / 2 - 60, 78, 120, 44); TXT(g, '비상함', w / 2, 210, 46, '#fff'); });
    const cabF = new THREE.Mesh(new THREE.PlaneGeometry(.56, .8), new THREE.MeshStandardMaterial({ map: cabT, roughness: .5 })); cabF.position.set(0, 1.25, .165); cab.add(cabF);
    const cabLock = at(box(.1, .12, .05, M(0xffd54f, { m: .5, r: .4 })), .2, 1.05, .19); cab.add(cabLock);
    const cabDoor = new THREE.Group(); cabDoor.position.set(-.28, 0, .17); cab.add(cabDoor); cabDoor.visible = false; cabDoor.add(at(box(.56, .8, .02, M(0xb71c1c)), .28, 1.25, 0));
    obj('cabinet', cab, [2.0, -1.3], '빨간 비상함', 1.5);
    /* 남쪽: 은별이 자리 */
    const gd = new THREE.Group(); gd.position.set(-.8, 0, HD3 - .32); P.add(gd); col(-.8, HD3 - .32, .45);
    gd.add(at(box(.9, .04, .5, M(0x9c7a52, { r: .7 })), 0, .62, 0)); for (const [x, z] of [[-.4, -.2], [.4, -.2], [-.4, .2], [.4, .2]]) gd.add(at(box(.04, .62, .04, M(0x7a5a3c)), x, .31, z));
    gd.add(at(box(.3, .005, .22, M(0xffffff, { r: .9 })), -.15, .645, -.02)); gd.add(at(box(.22, .02, .3, M(0x81c784, { r: .8 })), .22, .65, 0));
    for (let i = 0; i < 6; i++) { const cr = at(cyl(.008, .008, .09, M([0xe53935, 0xfdd835, 0x43a047, 0x1e88e5, 0x8e24aa, 0x212121][i]), 6), -.38 + i * .03, .65, -.15); cr.rotation.z = Math.PI / 2; gd.add(cr); }
    const bow = new THREE.Group(); bow.position.set(.05, .66, -.12); gd.add(bow); for (const k of [-1, 1]) { const w = new THREE.Mesh(new THREE.ConeGeometry(.04, .08, 4), M(0x1e5bd6, { r: .5 })); w.rotation.z = k * Math.PI / 2; w.position.x = k * .04; bow.add(w); }
    const drawT = [0, 1, 2].map(i => ctex(160, 160, (g, w, h) => { g.fillStyle = i === 2 ? '#fffde7' : '#fff'; g.fillRect(0, 0, w, h); if (i === 0) { g.fillStyle = '#222'; g.beginPath(); g.ellipse(80, 100, 36, 24, 0, 0, 7); g.fill(); g.beginPath(); g.arc(80, 64, 22, 0, 7); g.fill(); g.fillStyle = '#c6ff00'; g.fillRect(70, 60, 6, 6); g.fillRect(86, 60, 6, 6); g.fillStyle = '#fff'; for (const x of [56, 72, 88, 104]) g.fillRect(x - 5, 118, 10, 10); } else if (i === 1) { ['#e53935', '#fdd835', '#43a047', '#1e88e5'].forEach((cc, k) => { g.strokeStyle = cc; g.lineWidth = 6; g.beginPath(); g.arc(80, 130, 64 - k * 7, Math.PI, 0); g.stroke(); }); g.fillStyle = '#90caf9'; g.fillRect(68, 90, 24, 40); } else { TXT(g, '밖에서', w / 2, 60, 34, '#c62828'); TXT(g, '만나자!', w / 2, 104, 34, '#c62828'); } }));
    drawT.forEach((t, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.34, .34), new THREE.MeshStandardMaterial({ map: t, roughness: .9 })); p.rotation.y = Math.PI; p.rotation.z = (i - 1) * .06; p.position.set(-1.25 + i * .45, 1.3, HD3 - .05); P.add(p); });
    const dlamp = new THREE.Group(); dlamp.position.set(-1.12, .64, HD3 - .22); P.add(dlamp); dlamp.add(at(cyl(.06, .07, .02, M(0x2e7d32)), 0, 0, 0)); dlamp.add(at(cyl(.008, .008, .3, M(0x2e7d32)), 0, .15, 0)); const dsh = new THREE.Mesh(new THREE.ConeGeometry(.08, .1, 14, 1, true), M(0x2e7d32, { side: THREE.DoubleSide })); dsh.position.set(.05, .3, 0); dsh.rotation.z = -.6; dlamp.add(dsh);
    const dL = new THREE.PointLight(0xffd08a, 3.2, 4, 1.4); dL.position.set(-1.0, .9, HD3 - .3); P.add(dL);
    obj('girldesk', gd, [-.8, 1.1], '은별이 책상', 1.5);
    const cot = new THREE.Group(); cot.position.set(-2.25, 0, 1.6); P.add(cot); col(-2.4, 1.6, .45); col(-1.9, 1.6, .3);
    cot.add(at(box(1.1, .06, .7, M(0x5d7a4a, { r: .9 })), 0, .42, 0)); for (const [x, z] of [[-.5, -.3], [.5, -.3], [-.5, .3], [.5, .3]]) cot.add(at(box(.04, .42, .04, M(0x5d4037)), x, .21, z)); cot.add(at(box(.4, .1, .6, M(0xb0a090, { r: 1 })), -.3, .5, 0));
    const bsk = new THREE.Group(); bsk.position.set(.85, 0, HD3 - .45); P.add(bsk); col(.85, HD3 - .45, .35);
    const bskT = ctex(128, 64, (g, w, h) => { g.fillStyle = '#b8874f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5f30'; g.lineWidth = 3; for (let x = 0; x < w; x += 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 4, h); g.stroke(); } for (let y = 0; y < h; y += 10) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 3); g.stroke(); } }, [3, 1]);
    bsk.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.3, .26, .2, 20, 1, true), M(0xffffff, { map: bskT, side: THREE.DoubleSide, r: .9 })), 0, .1, 0)); bsk.add(at(cyl(.26, .26, .02, M(0xb8874f), 20), 0, .01, 0)); bsk.add(at(cyl(.24, .24, .06, M(0xc9726a, { r: 1 }), 18), 0, .06, 0));
    const bkS = label(c, .3, .09, '까망이 집', '#fffde7', '#3e2723', 34); bkS.position.set(0, .15, .31); bsk.add(bkS);
    obj('basket', bsk, [.85, 1.1], '고양이 바구니', 1.5);
    /* 먼지·거미줄·전등 */
    const dust = []; const dT = glowTex(c, '255,240,210'); for (let i = 0; i < 26; i++) { const d = sprite(c, dT, .04 + rr() * .03, .5, true); d.position.set((rr() - .5) * 4, .5 + rr() * 1.8, (rr() - .5) * 3); d.userData = { p: rr() * 6, s: .1 + rr() * .2 }; P.add(d); dust.push(d); }
    const webT = ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(235,235,235,.55)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(i * .19) * w, Math.sin(i * .19) * h); g.stroke(); } for (let r = 16; r < 128; r += 16) { g.beginPath(); g.arc(0, 0, r, 0, Math.PI / 2); g.stroke(); } });
    for (const [x, z, ry] of [[-HW3 + .02, -HD3 + .02, Math.PI / 4], [HW3 - .02, HD3 - .02, -Math.PI * .75]]) { const wb = new THREE.Mesh(new THREE.PlaneGeometry(.6, .6), new THREE.MeshBasicMaterial({ map: webT, transparent: true, depthWrite: false, side: THREE.DoubleSide })); wb.position.set(x, H3 - .3, z); wb.rotation.y = ry; wb.rotation.z = Math.PI; P.add(wb); }
    const bulbG = new THREE.Group(); bulbG.position.set(0, H3 - .35, -.1); P.add(bulbG); bulbG.add(at(cyl(.005, .005, .3, M(0x222222), 5), 0, .15, 0)); bulbG.add(at(sph(.05, M(0xfff3c4, { e: 0xffd27a, ei: 2.2 }), 10), 0, 0, 0)); for (let i = 0; i < 4; i++) { const cg = box(.005, .14, .005, M(0x333333)); cg.position.set(Math.cos(i * 1.57) * .07, 0, Math.sin(i * 1.57) * .07); bulbG.add(cg); }
    const bL = new THREE.PointLight(0xffc98a, 8, 8, 1.3); bL.position.set(0, H3 - .45, -.1); P.add(bL);
    scene.add(new THREE.HemisphereLight(0xffe8cc, 0x3a3028, .8)); scene.add(new THREE.AmbientLight(0xffffff, .3));
    return { P, dk, cntT, cabDoor, cabLock, dust, bulbG };
  },
  objects: {
    deck(a) {
      const r = a.refsOf(2);
      const play3 = () => a.look('📼 셋째 이야기', `<div class="paper" style="line-height:1.75">“…지지직… 셋째 이야기야. 이걸 다 들으면 넌 꼭 밖으로 나갈 수 있어.<br>바람은 눈에 보이지 않는 <b>공기가 움직이는 것</b>이야. 바람이 어디서 불어오는지 보려면 <b>촛불</b>을 켜 봐. 불꽃은 바람에 밀려서 바람이 가는 쪽으로 눕거든. 양초는 <b>빨간 비상함</b>에 넣어 뒀어.<br>폭포 옆 <b>수문 장치</b> 틀은 네모 틀이라 모서리가 모두 <b>직각</b>이야. 직각이 있는 막이판만 꼭 맞아!<br>나도 그날 우리 까망이를 따라 나갔어. 무서웠지만 밖에 나가니까 무지개가 떠 있더라.<br>— <b>1975년 7월 28일</b>, 열 살 <b>김은별</b>. 언젠가 꼭 <b>밖에서 만나자</b>!”</div><p class="small">1975년이면… 50년도 더 전이에요! 지금까지 들은 목소리는 아주 오래전에 녹음해 둔 거였어요. 그런데 ‘김은별’이라는 이름, 어디서 봤더라?</p>`, 'tape3');
      if (a.flag('tape3')) { if (r) r.pe = 0; play3(); return; }
      a.lock({ type: 'dial', title: '큰 녹음기 카운터', intro: '<p>테이프가 걸려 있는 큰 녹음기예요. 카운터를 <b>셋째 이야기가 시작하는 곳</b>에 맞추고 ▶를 눌러요.</p><p class="small">왼쪽부터 <b>분</b> · <b>초의 십의 자리</b> · <b>초의 일의 자리</b>예요.</p>',
        wheels: [['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], ['0', '1', '2', '3', '4', '5'], ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']], answer: ['6', '1', '5'],
        no: '지지직… 그 자리에는 이야기가 없어요. 3분 20초와 2분 55초를 더해 봐요. 60초는 1분이에요!',
        ok: '찰칵, ▶ 릴이 돌아가기 시작했어요!', onSolve: () => { a.setFlag('tape3'); a.done('deck'); if (r) { r.pe = 0; redraw(r.cntT, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); TXT(g, '6 : 1 5', w / 2, h / 2, 30, '#ffeb3b'); }); } setTimeout(play3, 1300); } });
    },
    tapebox(a) { a.setFlag('tapebox'); a.look('테이프 상자 메모', tapeBoxSVG(), 'tapebox'); },
    map3(a) { a.setFlag('map3'); a.look('갱내 방송 구역도', `${map3SVG()}<p>스피커가 램프실과 수정 동굴에 있고, 녹음 장치는 이 방송실에 있어요. 폭포 쪽에 연필로 <b>“까망이 길?”</b>이라고 적혀 있어요.</p>`, 'map3'); },
    girldesk(a) { a.setFlag('girldesk'); a.look('은별이 책상', `${girlSVG()}<p>책상 위에 <b>파란 리본</b>이 하나 놓여 있어요. 먼지가 뽀얗게 쌓였어요. 공책 이름은 <b>3학년 2반 김은별</b> — 나랑 같은 3학년이에요!</p>`, 'girldesk'); },
    basket(a) { a.setFlag('basket'); a.toast('‘까망이 집’ 이름표가 붙은 고양이 바구니예요. 까만 털 몇 가닥이랑… 하얀 털도 있어요. 쇠밥이처럼 발이 하얀 고양이였을까요?', 3200); },
    mic(a) { a.toast('“아— 아— 마이크 시험 중!” …스위치를 눌러도 아무 소리도 안 나요. 이 방에는 녹음기만 남아 있어요.', 2600); },
    cabinet(a) {
      const r = a.refsOf(2);
      if (a.flag('cabOK')) { a.toast('비상함은 비었어요.', 1400); return; }
      a.lock({ type: 'quiz', title: '빨간 비상함', intro: '<p class="paper">“광산에는 세 친구가 있어. 단단한 <b>바위</b>, 흐르는 <b>물</b>, 보이지 않는 <b>바람</b>. 세 친구가 무엇인지 맞히면 열려! — 은별”</p>',
        qs: [['① 바위처럼 <b>모양과 크기가 변하지 않고</b> 손으로 잡을 수 있는 것은?', ['고체', '액체', '기체'], 0], ['② 물처럼 <b>담는 그릇에 따라 모양이 바뀌지만</b> 양은 그대로인 것은?', ['기체', '고체', '액체'], 2], ['③ 눈에 보이지 않지만 공간을 차지하고, <b>움직이면 바람</b>이 되는 것은?', ['액체', '기체', '고체'], 1]], no: '삐— 틀렸어요. 모양이 그대로면 고체, 그릇에 따라 모양이 바뀌면 액체, 눈에 안 보이고 공간을 가득 채우면 기체예요.',
        ok: '딸깍! 비상함이 열렸어요.', onSolve: () => { a.setFlag('cabOK'); a.done('cabinet'); if (r) r.co = 0; a.give('candle', '비상함에서 양초를 꺼냈어요. 불을 붙이려면 성냥이 필요해요.'); } });
    },
    back(a) { a.toast('수정 동굴로 돌아가요.', 900); setTimeout(() => a.goRoom(1), 400); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return;
    if (r.pe !== undefined) { r.pe += dt; const on = r.pe < 16 ? 1 : 0; r.dk.reels.forEach((rl, i) => rl.rotation.y -= dt * on * (i ? 2.2 : 2.9)); r.dk.needle.forEach((n, i) => n.rotation.y = on * Math.sin(tt * 12 + i) * .4); }
    r.cabDoor.visible = a.flag('cabOK'); if (a.flag('cabOK')) { if (r.co === undefined) r.co = 9; r.co += dt; r.cabDoor.rotation.y = -sm(r.co, 0, .8) * 1.7; r.cabLock.visible = false; }
    r.dust.forEach(d => { const u = d.userData; d.position.y += Math.sin(tt * u.s * 3 + u.p) * .0015; d.position.x += Math.cos(tt * u.s + u.p) * .001; });
    r.bulbG.rotation.z = Math.sin(tt * .8) * .03;
  },
};
/* ================= 내보내기 ================= */
export default {
  id: 'g3-mine-3d', title: '쇠돌 광산의 수상한 방송', emoji: '⛏️', subtitle: '3학년 · 수학 · 과학 · 사회', grade: 3, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#15171c', panel: 'rgba(28,30,36,.93)', box1: '#3f6b55', box2: '#2c4d3d', line: 'rgba(255,213,79,.45)' },
  story: '<p>여름 방학에 외삼촌을 따라 산골 마을 <b>쇠돌 광산</b>에 왔어요. 오래전에 문 닫은 광산이 다음 주에 <b>체험관</b>으로 다시 문을 연대요. 파란 리본 핀을 꽂은 <b>관장 할머니</b>는 나를 보자마자 “갱도 안에는 절대 들어가면 안 된다!” 하고 무섭게 말씀하셨어요.</p><p>외삼촌과 할머니가 마을로 열쇠를 가지러 간 사이, 할머니의 고양이 <b>쇠밥</b>이가 광부 램프실로 쏙 들어가 버렸어요. 따라 들어간 순간, 우르릉 쾅! 소나기 바람에 무거운 쇠문이 닫히고 밖에서 철컥 잠겼어요.</p><p>그때 어디선가 들려오는 목소리… “거기 누구 있니?” 물건은 소지품에서 <b>골라서</b> 쓰고, 두 물건을 <b>합칠</b> 수도 있어요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>녹음기 속 목소리는 50년 전, 열 살 <b>김은별</b>이 남긴 녹음이었어요. 그 아이가 바로 <b>관장 할머니</b>! 할머니도 어릴 때 램프실에 갇혔다가 고양이 까망이를 따라 폭포 뒤 바람길로 나왔대요. 그래서 길 잃은 아이를 위해 녹음을 남겨 두고, 아이들이 혼자 갱도에 들어가지 않도록 늘 엄하게 말씀하셨던 거예요.</p><p>소나기가 그친 하늘에 무지개가 떴어요. 할머니가 웃으며 말했어요. “체험관 첫 번째 꼬마 안내자는 너로 하자!” ⛏️🌈</p>',
  titles: ['🏆 바람을 읽는 꼬마 광부', '⛏️ 쇠돌 광산 탐험가', '🔦 헤드램프 탐정', '🐾 쇠밥이 친구'],
  items: {
    helmet: { n: '광부 안전모', e: '⛑️', d: '반장 아저씨의 안전모예요. 램프가 달렸지만 전지가 없어 불이 안 켜져요.' },
    battery: { n: '램프 전지', e: '🔋', d: '광부 램프에 끼우는 전지예요. 안전모와 합쳐 봐요.' },
    torch: { n: '헤드램프', e: '🔦', d: '불 켠 안전모 램프예요. 고르면 앞을 환하게 비춰요. 어두운 곳의 숨은 글씨를 볼 수 있어요.' },
    crank: { n: '전화기 손잡이', e: '🔧', d: '옛날 전화기를 돌리던 손잡이예요. 네모난 구멍에 끼워 돌릴 수 있어요.' },
    match: { n: '성냥갑', e: '📦', d: '석유 램프 옆에 있던 성냥이에요. 불은 조심해서!' },
    candle: { n: '양초', e: '🕯️', d: '비상함에서 나온 양초예요. 아직 불이 붙어 있지 않아요. 성냥과 합쳐 봐요.' },
    litcandle: { n: '불 켠 촛불', e: '🔥', d: '살랑살랑 흔들리는 촛불이에요. 불꽃이 눕는 쪽을 보면 바람이 어디서 오는지 알 수 있어요.' },
  },
  combos: [['helmet', 'battery', 'torch', '딸깍! 안전모 램프에 불이 들어왔어요. 🔦 헤드램프를 고르면 앞을 비출 수 있어요.'], ['candle', 'match', 'litcandle', '치익— 성냥을 그어 양초에 불을 붙였어요. 불꽃이 살랑살랑 흔들려요.']],
  rooms: [room1, room2, room3],
};
