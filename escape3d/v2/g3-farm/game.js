/* 3학년 「꼬마 농부의 텃밭」 — 방 3개 (농장 마당을 중심으로 드나드는 구조)
   햇살 농장 마당(닭의 한살이·까마귀 까비·트랙터 수레 10kg) ↔ 씨앗 창고 헛간(분수 씨앗·손전등 합치기·어두운 다락 밑·저울 퀴즈) ↔ 비닐하우스(강낭콩 한살이·딸기 분수)
   교과: 동물의 한살이(닭), 식물의 한살이(강낭콩), 분수(전체의 몇 분의 몇), 들이와 무게(kg·g) */

/* ---------- 공통 도우미 ---------- */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
function wallPic(c, x, z, tx, tz, y, w, h, draw, frame = 0x5d4037) {
  const { THREE, M, box, at, scene } = c; const g = new THREE.Group();
  if (frame !== null) g.add(at(box(w + .1, h + .1, .04, M(frame)), 0, y, 0));
  g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { map: c.ctex(512, Math.round(512 * h / w), draw), r: .9 })), 0, y, .025));
  c.faceTo(g, x, z, tx, tz); scene.add(g); return g;
}
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size, fg); }) }));
const basic = (c, col, op = 1, add = false) => new c.THREE.MeshBasicMaterial({ color: col, transparent: op < 1 || add, opacity: op, depthWrite: !(op < 1 || add), blending: add ? c.THREE.AdditiveBlending : c.THREE.NormalBlending, side: c.THREE.DoubleSide });
function skyDome(c, top, bottom, r = 48) { const { THREE, scene, ctex } = c; const t = ctex(8, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(.5, bottom); gr.addColorStop(1, '#7a9a5a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }); scene.add(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide }))); }
// 세모 지붕 방 (용마루는 z 방향)
function gableRoom(c, { hw, hd, wh, rh, wallT, gableT, roofM, floorM }) {
  const { THREE, scene, M, box } = c;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, hd * 2), floorM); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(hd * 2, wh), M(0xffffff, { map: wallT, r: .85 })); w.position.set(s * hw, wh / 2, 0); w.rotation.y = -s * Math.PI / 2; scene.add(w); }
  const gab = new THREE.Shape(); gab.moveTo(-hw, 0); gab.lineTo(hw, 0); gab.lineTo(hw, wh); gab.lineTo(0, rh); gab.lineTo(-hw, wh); gab.closePath();
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.ShapeGeometry(gab), M(0xffffff, { map: gableT, r: .85 })); w.position.z = s * hd; if (s > 0) w.rotation.y = Math.PI; scene.add(w); }
  const ang = Math.atan2(rh - wh, hw), L = Math.hypot(hw, rh - wh);
  for (const s of [-1, 1]) { const rf = box(L + .2, .12, hd * 2 + .2, roofM); rf.position.set(s * hw / 2, (wh + rh) / 2 + .07, 0); rf.rotation.z = -s * ang; scene.add(rf); }
}
const birdMesh = (c, s = 1) => { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const blk = M(0x1c1c24, { r: .5, m: .2 }); const b = at(sph(.2 * s, blk, 12), 0, 0, 0); b.scale.set(.9, .85, 1.3); g.add(b); g.add(at(sph(.13 * s, blk, 10), 0, .17 * s, .2 * s)); const beak = new THREE.Mesh(new THREE.ConeGeometry(.04 * s, .14 * s, 6), M(0x37474f)); beak.rotation.x = Math.PI / 2; beak.position.set(0, .16 * s, .36 * s); g.add(beak); for (const x of [-.06, .06]) g.add(at(sph(.022 * s, M(0xffffff, { e: 0xffffff, ei: .3 }), 6), x * s, .2 * s, .3 * s)); const tail = at(new THREE.Mesh(new THREE.ConeGeometry(.08 * s, .25 * s, 4), blk), 0, -.02, -.3 * s); tail.rotation.x = -Math.PI / 2 - .3; g.add(tail); const wings = []; for (const x of [-1, 1]) { const w = new THREE.Group(); w.position.set(x * .15 * s, .05, 0); const wm = at(sph(.15 * s, blk, 8), x * .08 * s, 0, -.03); wm.scale.set(.4, .25, 1.1); w.add(wm); g.add(w); wings.push(w); } g.userData.wings = wings; return g; };

/* ---------- 방 1 : 햇살 농장 마당 (오가는 중심) ---------- */
const HW0 = 7.5, HD0 = 7.5;
const CROPS = [['pumpkin', '호박 상자', '🎃', '4kg 500g'], ['potato', '감자 자루', '🥔', '3kg 200g'], ['cabbage', '배추 상자', '🥬', '2kg 300g'], ['corn', '옥수수 묶음', '🌽', '2kg 700g'], ['tomato', '토마토 상자', '🍅', '1kg 600g']];
const room1 = {
  id: 'yard', name: '햇살 농장 마당', bounds: { type: 'rect', hw: HW0, hd: HD0 }, start: { x: 1.2, z: 5.4, yaw: 0 }, backStart: { x: 0, z: 1.8, yaw: 0 }, bg: 0x8fd3ff, exposure: 1.0,
  models: [],
  decoys: ['scarecrow'], sparkY: { porch: 2.6, coop: 2.2, barn: 3.8, greenhouse: 3.0, crow: 3.65, trailer: 1.9, tractor: 3.2 },
  intro: '🌾 <b>햇살 농장 마당</b><br>추수 잔치 날 아침! 그런데 트랙터 열쇠가 없어졌어요. 큰 나무 위에서 까마귀 <b>까비</b>가 반짝이는 걸 물고 “까악!” 울어요. 먼저 할머니 집 현관을 살펴봐요.',
  hints: ['현관의 <b>할머니 쪽지</b>를 읽고 <b>닭장</b> 그림 자물쇠를 풀어 창고 열쇠를 얻어요. 씨앗 창고는 왼쪽(서쪽) 빨간 헛간이에요.', '<b>비닐하우스</b>(오른쪽) 자물쇠는 헛간 어두운 구석의 글씨로 풀어요. 까비는 <b>반짝이는 물건</b>과 열쇠를 바꿔 줄지도 몰라요. 수레에는 꼭 <b>10kg</b>만 실어요.', '닭장: 알 ↔ 21일 품기, 병아리 ↔ 솜털·삐약, 큰 병아리 ↔ 깃털이 나기 시작, 다 자란 닭 ↔ 볏·알 낳기. 비닐하우스: <b>알 · 씨 · 알</b>. 수레: <b>호박 + 감자 + 배추</b> (4kg 500g + 3kg 200g + 2kg 300g).'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    skyDome(c, '#5fb8f0', '#d8f1ff');
    scene.add(at(sph(2.5, basic(c, 0xfff6c8), 16), 22, 30, -28));
    const clouds = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group(); for (let k = 0; k < 4; k++) { const p = at(sph(rnd(1.4, 2.4), basic(c, 0xffffff, .92), 10), k * 1.8 - 2.7, rnd(-.3, .4), rnd(-.5, .5)); p.scale.y = .55; g.add(p); } g.position.set(rnd(-30, 30), rnd(18, 24), rnd(-35, -10) * (i % 2 ? 1 : -1)); g.userData.v = rnd(.3, .6); scene.add(g); clouds.push(g); }
    for (const [x, z, r] of [[-28, -30, 16], [5, -40, 20], [32, -26, 14], [-38, 8, 14], [38, 12, 16], [0, 40, 18]]) { const h = at(sph(r, M(0x7cb342, { r: .95 }), 18), x, -r * .72, z); scene.add(h); }
    const grass = ctex(256, 256, (g, w) => { g.fillStyle = '#7cb342'; g.fillRect(0, 0, w, w); for (let i = 0; i < 700; i++) { g.fillStyle = `hsl(${rnd(80, 110)},${rnd(40, 60)}%,${rnd(28, 46)}%)`; g.fillRect(rnd(0, w), rnd(0, w), 2, rnd(3, 7)); } }, [14, 14]);
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), M(0xffffff, { map: grass, r: .95 })); gr.rotation.x = -Math.PI / 2; scene.add(gr);
    const dirt = ctex(128, 128, (g, w) => { g.fillStyle = '#b08a5a'; g.fillRect(0, 0, w, w); for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(90,60,30,${rnd(.1, .3)})`; g.fillRect(rnd(0, w), rnd(0, w), 3, 3); } }, [2, 8]);
    for (const [x, z, w, d] of [[0, 0, 2.2, 15.2], [0, .8, 15.2, 1.8]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M(0xffffff, { map: dirt, r: 1 })); p.rotation.x = -Math.PI / 2; p.position.set(x, .01, z); scene.add(p); }
    scene.add(new THREE.HemisphereLight(0xffffff, 0x6a8f3a, .95)); const sun = new THREE.DirectionalLight(0xfff3d6, 1.3); sun.position.set(5, 12, -3); scene.add(sun); const fill = new THREE.DirectionalLight(0xfff0e0, .6); fill.position.set(-5, 6, 7); scene.add(fill);
    // 울타리 (문·헛간·비닐하우스·집 자리는 비워요)
    const fM = M(0xd7b98e, { r: .8 }); const fence = (x1, z1, x2, z2) => { const len = Math.hypot(x2 - x1, z2 - z1), g = new THREE.Group(); g.add(at(box(len, .08, .06, fM), 0, .9, 0)); g.add(at(box(len, .08, .06, fM), 0, .5, 0)); for (let i = 0; i <= Math.round(len / 1.2); i++) g.add(at(box(.1, 1.15, .1, fM), -len / 2 + i * len / Math.round(len / 1.2), .57, 0)); g.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2); g.rotation.y = -Math.atan2(z2 - z1, x2 - x1); scene.add(g); };
    const E = 7.7; fence(-E, -E, -1.7, -E); fence(1.7, -E, E, -E); fence(-E, -E, -E, -3.8); fence(-E, 4.8, -E, E); fence(E, -E, E, -1.6); fence(E, 3.6, E, E); fence(-E, E, -4.8, E); fence(3.0, E, E, E);
    // 농장 대문 (북쪽, 행진 길)
    const gates = []; for (const s of [-1, 1]) { const h = new THREE.Group(); h.position.set(s * 1.65, 0, -E); const p = new THREE.Group(); p.add(at(box(1.55, .1, .06, fM), 0, 1.15, 0)); p.add(at(box(1.55, .1, .06, fM), 0, .45, 0)); const dg = at(box(1.7, .08, .06, fM), 0, .8, 0); dg.rotation.z = s * .45; p.add(dg); p.position.x = -s * .78; h.add(p); scene.add(h); gates.push(h); scene.add(at(box(.18, 1.6, .18, M(0x8d6e63)), s * 1.72, .8, -E)); }
    const arch = new THREE.Group(); arch.add(at(box(.15, 3.2, .15, M(0x8d6e63)), -1.9, 1.6, 0)); arch.add(at(box(.15, 3.2, .15, M(0x8d6e63)), 1.9, 1.6, 0)); arch.add(at(label(c, 3.6, .55, '🎉 햇살 마을 추수 잔치 →', '#e65100', '#fff', 34), 0, 3.0, .05)); for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.14, .3, 3), M([0xe53935, 0xfdd835, 0x1e88e5][i % 3], { side: THREE.DoubleSide })); f.rotation.x = Math.PI; f.position.set(-1.7 + i * .42, 2.55, .02); arch.add(f); } arch.position.z = -E - .3; scene.add(arch);
    for (let i = 0; i < 8; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3), M(0xb08a5a, { map: dirt })); r.rotation.x = -Math.PI / 2; r.position.set(0, .012, -E - 1.5 - i * 3); scene.add(r); }
    // 빨간 헛간 앞면 (서쪽) + 큰 문 → 씨앗 창고
    const bn = new THREE.Group(); const red = M(0xb3261e, { r: .7 }); bn.add(at(box(8.4, 4.6, .3, red), 0, 2.3, -.15));
    const gb = new THREE.Shape(); gb.moveTo(-4.2, 0); gb.lineTo(4.2, 0); gb.lineTo(2.6, 1.6); gb.lineTo(0, 2.6); gb.lineTo(-2.6, 1.6); gb.closePath(); const gm = new THREE.Mesh(new THREE.ShapeGeometry(gb), red); gm.position.set(0, 4.6, 0); bn.add(gm);
    for (const [x, y, w, h] of [[0, 4.62, 8.6, .14], [-4.15, 2.3, .14, 4.6], [4.15, 2.3, .14, 4.6]]) bn.add(at(box(w, h, .06, M(0xffffff)), x, y, .04));
    bn.add(at(box(1.0, .9, .06, M(0x5d4037)), 0, 5.6, .04)); bn.add(at(label(c, 2.2, .5, '🌱 씨앗 창고', '#ffffff', '#b3261e', 40), 0, 4.15, .08));
    const bdoor = new THREE.Group(); bdoor.add(at(box(2.9, 3.3, .08, M(0x8e1b14, { r: .7 })), 0, 1.65, .08)); for (const [w, h, rz] of [[2.9, .12, 0], [.12, 3.3, 0], [3.9, .12, .85], [3.9, .12, -.85]]) { const t = box(w, h, .04, M(0xffffff)); t.position.set(0, 1.65, .13); t.rotation.z = rz; bdoor.add(t); }
    bdoor.add(at(box(.3, .2, .08, M(0x424242, { m: .7 })), .3, 1.6, .17)); bn.add(bdoor);
    faceTo(bn, -7.55, .5, 0, .5); scene.add(bn); obj('barn', bn, [-5.7, .5], '씨앗 창고 문 (헛간)', 2.0);
    // 비닐하우스 끝 (동쪽)
    const gh = new THREE.Group(); const plast = M(0xf2fff2, { t: true, op: .6, r: .3, side: THREE.DoubleSide, e: 0xcfe8cf, ei: .25 });
    const tun = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 10, 24, 1, true, Math.PI / 2, Math.PI), plast); tun.rotation.x = Math.PI / 2; tun.position.z = -5; gh.add(tun);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(2.4, 24, 0, Math.PI), plast); gh.add(cap);
    for (let i = 0; i < 6; i++) { const rb = new THREE.Mesh(new THREE.TorusGeometry(2.42, .04, 6, 20, Math.PI), M(0xeceff1, { m: .6 })); rb.position.z = -i * 2; gh.add(rb); }
    const gd = new THREE.Group(); gd.add(at(box(1.3, 2.1, .05, M(0xe8f5e9, { t: true, op: .75 })), 0, 1.05, .04)); for (const x of [-.68, .68]) gd.add(at(box(.08, 2.2, .08, M(0x90a4ae, { m: .6 })), x, 1.1, .05)); gd.add(at(box(1.44, .08, .08, M(0x90a4ae)), 0, 2.2, .05)); gd.add(at(box(.18, .26, .06, M(0x2e7d32)), .45, 1.1, .09)); gh.add(gd);
    gh.add(at(label(c, 1.8, .4, '🌿 비닐하우스', '#2e7d32', '#fff', 40), 0, 2.55, .06));
    faceTo(gh, 7.55, 1.0, 0, 1.0); scene.add(gh); obj('greenhouse', gh, [5.8, 1.0], '비닐하우스 문', 2.0);
    // 할머니 집 현관 (남쪽): 쪽지 + 까비의 선물
    const hs = new THREE.Group(); hs.add(at(box(7.2, 3.4, .3, M(0xffe7c2, { r: .8 })), 0, 1.7, -.15)); const tile = ctex(256, 128, (g, w, h) => { g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7f1d14'; g.lineWidth = 3; for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } for (let y = 0; y < h; y += 16) for (let x = (y / 16 % 2) * 12; x < w; x += 24) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 16); g.stroke(); } }, [4, 2]); const rf = box(8.0, .25, 3.4, M(0xffffff, { map: tile, r: .8 })); rf.position.set(0, 3.95, -.55); rf.rotation.x = .5; hs.add(rf); hs.add(at(box(8.0, .12, .12, M(0x6d4c41)), 0, 3.25, .9)); hs.add(at(box(.5, .9, .5, M(0x8d6e63)), 2.4, 4.7, -1.0)); const lamp = at(sph(.1, M(0xfff59d, { e: 0xffe082, ei: 1.2 }), 10), -.3, 2.35, .25); hs.add(lamp);
    hs.add(at(box(1.1, 2.1, .08, M(0x795548)), -.3, 1.05, .04)); for (const x of [-2.5, 2.0]) { hs.add(at(box(1.2, .9, .05, M(0x90caf9, { r: .2, m: .1 })), x, 1.9, .03)); hs.add(at(box(1.3, .08, .12, M(0xffffff)), x, 1.42, .06)); }
    for (const x of [-1.2, .6]) hs.add(at(cyl(.06, .06, 2.4, M(0xffffff), 8), x, 1.2, 1.4));
    for (let i = 0; i < 2; i++) hs.add(at(box(1.6, .15, .4, M(0x8d6e63)), -.3, .07 + i * .15, .4 - i * .2));
    hs.add(at(box(.7, .5, .04, M(0x6d4c41)), .55, 1.45, .04)); hs.add(at(label(c, .6, .4, '할머니 쪽지', '#fff9c4', '#5d4037', 30), .55, 1.45, .07));
    const gifts = new THREE.Group(); [[0xe53935, -.7], [0x1e88e5, -.45], [0xfdd835, -.2], [0xbdbdbd, .05]].forEach(([cl, x], i) => { const g2 = at(cyl(.05, .05, .02, M(cl, { m: i === 3 ? .9 : .2, r: .3 }), 12), x, .31, .45); gifts.add(g2); }); gifts.add(at(sph(.04, M(0x80deea, { t: true, op: .8, r: .1 }), 8), .2, .34, .45)); hs.add(gifts);
    faceTo(hs, -.6, 7.55, -.6, 0); scene.add(hs); col(.6, 6.15, .12); col(-1.2, 6.15, .12); obj('porch', hs, [-.6, 5.9], '할머니 집 현관', 2.0);
    // 닭장 (남서쪽)
    const cp = new THREE.Group(); cp.add(at(box(1.6, 1.2, 1.3, M(0xd84315, { r: .8 })), -.6, .75, -.3)); const cr2 = box(1.9, .1, 1.6, M(0x5d4037)); cr2.position.set(-.6, 1.45, -.3); cr2.rotation.x = .2; cp.add(cr2); cp.add(at(box(.4, .5, .04, M(0x3e2723)), -.6, .6, .36));
    const ramp = box(.35, .04, .8, M(0x8d6e63)); ramp.position.set(-.6, .18, .7); ramp.rotation.x = .45; cp.add(ramp);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.0, 1.4), new THREE.MeshStandardMaterial({ color: 0xcfd8dc, transparent: true, opacity: .35, wireframe: true })); mesh.position.set(.9, .5, -.2); cp.add(mesh);
    cp.add(at(box(.5, .4, .06, M(0x795548)), -.6, 1.05, .37)); cp.add(at(label(c, .45, .32, '🐔 그림 자물쇠', '#fffde7', '#bf360c', 24), -.6, 1.05, .41));
    const hens = []; for (const [x, z, s] of [[.6, -.3, 1], [1.2, .1, 1], [.9, .3, .45], [1.3, -.5, .45], [.5, .2, .45]]) { const h = new THREE.Group(); const isChick = s < 1; const bodyC = isChick ? 0xffeb3b : 0xffffff; h.add(at(sph(.18 * s, M(bodyC, { r: .8 }), 10), 0, .2 * s, 0)); h.add(at(sph(.1 * s, M(bodyC), 8), 0, .36 * s, .12 * s)); if (!isChick) h.add(at(box(.03, .08, .1, M(0xe53935)), 0, .46, .1)); const bk = new THREE.Mesh(new THREE.ConeGeometry(.025 * s + .01, .06, 5), M(0xff9800)); bk.rotation.x = Math.PI / 2; bk.position.set(0, .35 * s, .22 * s); h.add(bk); h.position.set(x, 0, z); h.userData.o = rnd(0, 6); cp.add(h); hens.push(h); }
    faceTo(cp, -5.2, 4.6, 0, 0); scene.add(cp); obj('coop', cp, [-3.7, 3.3], '닭장', 2.0); col(-5.2, 4.6, 1.1); col(-4.6, 3.8, .7);
    // 큰 나무 + 까비 + 둥지 (북동쪽): 낮은 가지 끝에 둥지와 까비
    const bark = M(0x6d4c41, { r: .9 }); const tr = new THREE.Group(); tr.add(at(cyl(.35, .55, 3.8, bark, 10), 0, 1.9, 0));
    const limb = (g, x1, y1, z1, x2, y2, z2, r) => { const a1 = new THREE.Vector3(x1, y1, z1), b1 = new THREE.Vector3(x2, y2, z2); const m = cyl(r * .7, r, a1.distanceTo(b1), bark, 8); m.position.copy(a1).add(b1).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b1.clone().sub(a1).normalize()); g.add(m); };
    limb(tr, 0, 3.0, 0, 1.3, 3.9, -.4, .15); limb(tr, 0, 2.3, 0, -.5, 2.8, 1.55, .13);
    for (const [x, y, z, r] of [[0, 4.9, 0, 1.9], [-1.3, 4.6, -.4, 1.3], [1.4, 4.6, -.3, 1.4], [.2, 6.0, .1, 1.4], [-.2, 4.6, -1.2, 1.3], [1.0, 4.7, .4, 1.1]]) tr.add(at(sph(r, M(0x558b2f, { r: .9 }), 12), x, y, z));
    for (const [x, y, z] of [[-.9, 4.0, .6], [1.6, 4.0, .5], [.4, 3.9, 1.0]]) tr.add(at(sph(.09, M(0xe53935, { r: .5 }), 8), x, y, z));
    faceTo(tr, 5.4, -4.6, 0, 0); scene.add(tr); col(5.4, -4.6, .65); tr.updateMatrixWorld(true);
    // 까비 자리(가지 끝)를 따로 묶어서 반짝이가 나뭇잎 속에 묻히지 않게
    const pp = tr.localToWorld(new THREE.Vector3(-.5, 0, 1.55)); const perch = new THREE.Group(); perch.position.set(pp.x, 0, pp.z); perch.quaternion.copy(tr.quaternion);
    const nest = new THREE.Mesh(new THREE.TorusGeometry(.26, .11, 8, 16), M(0x8d6e63, { r: 1 })); nest.rotation.x = Math.PI / 2; nest.position.set(.25, 2.66, -.77); perch.add(nest); perch.add(at(cyl(.2, .14, .12, M(0x6d4c41, { r: 1 }), 12), .25, 2.6, -.77));
    const shine = []; for (let i = 0; i < 4; i++) { const s2 = at(sph(.05, M([0xffd54f, 0xe0e0e0, 0x80deea, 0xffd54f][i], { m: .9, r: .15, e: 0x332200, ei: .4 }), 8), .25 + Math.cos(i * 1.6) * .12, 2.8, -.77 + Math.sin(i * 1.6) * .12); perch.add(s2); shine.push(s2); }
    const crow = birdMesh(c, 1.5); crow.position.set(0, 3.08, 0); perch.add(crow); const ck = at(box(.06, .2, .02, M(0xffd54f, { m: .9, r: .2, e: 0x664400, ei: .6 })), 0, .24, .6); crow.add(ck);
    scene.add(perch); obj('crow', perch, [2.5, -2.3], '큰 나무 위 까비', 2.4);
    // 허수아비 (헛다리) + 텃밭 고랑
    const sc = new THREE.Group(); sc.add(at(cyl(.05, .05, 2.2, M(0x8d6e63), 6), 0, 1.1, 0)); sc.add(at(box(1.6, .08, .08, M(0x8d6e63)), 0, 1.5, 0)); sc.add(at(box(.6, .7, .25, M(0x1565c0, { r: .9 })), 0, 1.35, 0)); sc.add(at(sph(.25, M(0xe6cfa0, { r: 1 }), 12), 0, 1.95, 0)); sc.add(at(cyl(.45, .45, .04, M(0xfbc02d), 16), 0, 2.15, 0)); sc.add(at(cyl(.22, .26, .22, M(0xfbc02d), 12), 0, 2.27, 0));
    const fth = at(box(.03, .18, .01, M(0x111111)), .1, 2.42, 0); fth.rotation.z = .4; sc.add(fth); faceTo(sc, -4.0, -4.2, 0, 0); scene.add(sc); obj('scarecrow', sc, [-3.0, -3.0], '허수아비', 1.6); col(-4.0, -4.2, .3);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = -6.4 + i * .7, z = -5.4 + r * 1.0; if (Math.hypot(x + 4, z + 4.2) < .6) continue; scene.add(at(sph(.22, M(r === 1 ? 0x9ccc65 : 0x66bb6a, { r: .9 }), 8), x, .15, z)); }
    for (const [x, z, s] of [[2.3, -1.0, .45], [2.7, -.4, .35], [-2.4, -1.5, .4], [4.6, 5.5, .5]]) { const p = at(sph(s, M(0xef6c00, { r: .7 }), 12), x, s * .7, z); p.scale.y = .75; scene.add(p); scene.add(at(cyl(.03, .04, .15, M(0x5d4037), 5), x, s * 1.3, z)); col(x, z, s); }
    const well = new THREE.Group(); well.add(at(cyl(.7, .75, .8, M(0x9e9e9e, { r: .95 }), 16), 0, .4, 0)); well.add(at(cyl(.6, .6, .02, M(0x1a237e), 16), 0, .75, 0)); for (const x of [-.65, .65]) well.add(at(box(.1, 1.6, .1, M(0x6d4c41)), x, 1.2, 0)); const wr = box(1.7, .1, 1.1, M(0xb3261e)); wr.position.y = 2.0; well.add(wr); well.position.set(4.6, 0, 3.8); scene.add(well); col(4.6, 3.8, .85);
    // 트랙터 + 수레 (북쪽, 대문 앞)
    const tc = new THREE.Group(); const tm = new THREE.Group(); tc.add(tm); const tred = M(0xd32f2f, { r: .45, m: .2 }), blk = M(0x212121, { r: .9 });
    tm.add(at(box(1.1, .8, 1.5, tred), 0, 1.0, .5)); tm.add(at(box(1.3, .3, 2.6, tred), 0, .65, 0)); tm.add(at(box(.9, .06, .02, M(0x9e9e9e, { m: .7 })), 0, 1.1, 1.26)); for (const x of [-.35, .35]) tm.add(at(sph(.09, M(0xfff59d, { e: 0xfff59d, ei: 1 }), 8), x, 1.05, 1.27));
    tm.add(at(cyl(.06, .06, .7, M(0x424242, { m: .7 }), 8), .35, 1.7, .8)); tm.add(at(box(.6, .1, .5, M(0x212121)), 0, 1.15, -.6)); tm.add(at(box(.6, .5, .1, M(0x212121)), 0, 1.4, -.85)); const sw = new THREE.Mesh(new THREE.TorusGeometry(.17, .025, 6, 16), M(0x212121)); sw.position.set(0, 1.55, -.25); sw.rotation.x = -1.0; tm.add(sw);
    for (const [x, z] of [[-.7, -1.1], [.7, -1.1], [-.7, -.2], [.7, -.2]]) tm.add(at(cyl(.04, .04, 1.6, M(0x37474f), 6), x * .9, 2.1, z * .85));
    tm.add(at(box(1.5, .08, 1.3, M(0xd32f2f)), 0, 2.9, -.6));
    const wheels = []; for (const [x, z, r] of [[-.82, -.6, .78], [.82, -.6, .78], [-.72, .95, .42], [.72, .95, .42]]) { const w = cyl(r, r, .34, blk, 20); w.rotation.z = Math.PI / 2; w.position.set(x, r, z); tm.add(w); const hub = cyl(r * .45, r * .45, .36, M(0xfdd835), 14); hub.rotation.z = Math.PI / 2; hub.position.set(x, r, z); tm.add(hub); wheels.push(w); }
    const crowRide = birdMesh(c, 1.2); crowRide.position.set(0, 3.08, -.6); crowRide.visible = false; tm.add(crowRide);
    faceTo(tc, 0, -4.7, 0, -30); scene.add(tc); obj('tractor', tc, [1.9, -4.4], '빨간 트랙터', 2.2); col(0, -5.4, .95); col(0, -4.1, .95);
    const tl = new THREE.Group(); tl.add(at(box(1.7, .12, 2.1, M(0x8d6e63)), 0, .75, 0)); for (const s of [-1, 1]) { tl.add(at(box(.08, .45, 2.1, M(0xa1887f)), s * .85, 1.0, 0)); const w = cyl(.42, .42, .2, blk, 16); w.rotation.z = Math.PI / 2; w.position.set(s * .95, .42, 0); tl.add(w); } tl.add(at(box(1.7, .45, .08, M(0xa1887f)), 0, 1.0, -1.05)); tl.add(at(box(1.7, .45, .08, M(0xa1887f)), 0, 1.0, 1.05)); tl.add(at(box(.1, .1, 1.0, M(0x424242)), 0, .6, 1.5));
    const cargo = new THREE.Group(); cargo.add(at(sph(.35, M(0xef6c00, { r: .7 }), 12), -.4, 1.1, -.5)); cargo.add(at(box(.6, .45, .5, M(0x8d6e63)), .35, 1.05, -.4)); cargo.add(at(sph(.3, M(0x9ccc65), 10), -.3, 1.05, .45)); cargo.add(at(box(.5, .35, .5, M(0xd7ccc8)), .4, 1.0, .5)); cargo.visible = false; tl.add(cargo);
    const tlab = label(c, 1.5, .3, '행진 수레 · 꼭 10kg!', '#fffde7', '#5d4037', 26); tlab.position.set(-.9, 1.0, 0); tlab.rotation.y = -Math.PI / 2; tl.add(tlab);
    faceTo(tl, 0, -1.8, 0, -30); scene.add(tl); obj('trailer', tl, [1.8, -1.8], '행진 수레', 2.0); col(0, -1.8, 1.15);
    for (const [x, z] of [[-6.2, -1.2], [6.4, -3.0], [-2.2, 6.6]]) { const hb = at(box(1.0, .55, .6, M(0xe6c45a, { r: 1 })), x, .28, z); hb.rotation.y = rnd(0, 1); scene.add(hb); col(x, z, .55); }
    return { clouds, gates, hens, crow, ck, shine, tm, tc, tl, wheels, crowRide, cargo };
  },
  objects: {
    scarecrow(a) { a.toast('허수아비 모자 위에 까만 깃털이 꽂혀 있어요. 까비를 하나도 못 겁주나 봐요. 😅', 2400); },
    porch(a) {
      a.done('porch');
      a.look('🏡 할머니 쪽지', '<div class="paper"><i>“우리 꼬마 농부에게. 할머니는 잔치 준비하러 먼저 마을에 간다.<br>① <b>트랙터 열쇠</b>가 아침에 없어졌어! 분명 저 까마귀 녀석 짓이야. 까비는 <b>반짝이는 것</b>을 좋아하니 바꿔 주면 돌려줄지도 몰라.<br>② <b>행진 수레</b>에는 수확물을 꼭 <b>10kg</b>만 싣자.<br>③ 씨앗 창고 열쇠는 <b>닭장</b> 안에 걸어 두었단다.”</i><br><br>현관 계단에 병뚜껑, 단추, 유리구슬이 줄지어 놓여 있어요. 쪽지 끝에 한 줄 더: <i>“요즘 누가 자꾸 이런 걸 갖다 놓는지 원…”</i></div>', 'porch');
    },
    coop(a) {
      if (a.flag('coop')) return a.toast('삐약삐약~ 병아리들이 모이를 콕콕 쪼아요.');
      a.lock({ type: 'match', title: '🐔 닭장 그림 자물쇠', intro: '<div class="paper">할머니가 만든 그림 자물쇠예요. <b>닭의 한살이</b> 모습과 알맞은 설명을 짝지어요.</div>',
        left: ['🥚 알', '🐣 병아리', '🐥 큰 병아리', '🐓 다 자란 닭'], right: ['볏과 꽁지깃이 자라고, 암탉은 알을 낳아요', '어미 닭이 약 21일 동안 품어 줘요', '솜털이 빠지고 깃털이 나기 시작해요', '몸이 솜털로 덮여 있고 삐약삐약 울어요'], answer: [1, 3, 2, 0],
        ok: '찰칵! 닭장 문이 열렸어요.', onSolve: () => { a.setFlag('coop'); a.give('barnkey', '닭장 안 못에 걸려 있던 씨앗 창고 열쇠예요.'); } });
    },
    barn(a, sel) {
      if (a.flag('barn')) return a.goRoom(1);
      if (sel !== 'barnkey') return a.toast(a.has('barnkey') ? '🗝️ 창고 열쇠를 골라 문에 써요!' : '헛간 문이 자물쇠로 잠겼어요. 할머니 쪽지에 열쇠 자리가 적혀 있었어요.', 2400);
      a.take('barnkey'); a.setFlag('barn'); a.toast('덜컹! 헛간 문이 열렸어요.', 1400); setTimeout(() => a.goRoom(1), 900);
    },
    greenhouse(a) {
      if (a.flag('greenhouse')) return a.goRoom(2);
      a.lock({ type: 'dial', title: '🌿 비닐하우스 그림 자물쇠', intro: '<div class="paper">문고리에 바퀴가 세 개 달린 그림 자물쇠가 있어요.<br>첫째 바퀴 🐔 <b>닭</b>, 둘째 바퀴 🌱 <b>강낭콩</b>, 셋째 바퀴 🦋 <b>배추흰나비</b>.</div>', wheels: [['닭', '병아리', '알'], ['꽃', '잎', '싹', '씨'], ['나비', '번데기', '애벌레', '알']], answer: ['알', '씨', '알'],
        ok: '스르륵~ 비닐하우스 문이 열렸어요. 안은 따뜻해요!', onSolve: () => { a.setFlag('greenhouse'); setTimeout(() => a.goRoom(2), 1300); } });
    },
    crow(a, sel) {
      if (a.flag('crow')) return a.toast('까비가 둥지에서 “까악~” 하고 반갑게 고개를 끄덕여요.');
      if (sel !== 'brass') return a.toast(a.has('brass') ? '✨ 반짝이는 저울추를 골라 까비에게 내밀어 봐요!' : '까비가 반짝이는 <b>트랙터 열쇠</b>를 부리에 물고 고개를 갸웃해요. 둥지 속에도 무언가 반짝반짝… 맨손으로는 바꿔 주지 않을 것 같아요.', 2800);
      a.take('brass'); a.setFlag('crow');
      a.look('🐦 까비와 바꾸기', '<div class="paper">놋쇠 저울추를 높이 들어 햇빛에 반짝이자, 까비가 휙 내려와 저울추를 물고 대신 <b>트랙터 열쇠</b>를 툭 떨어뜨려요.<br>그런데 열쇠와 함께 하나가 더 떨어졌어요. 작고 반짝이는… <b>할머니 반지</b>?! 할머니가 오래전에 잃어버렸다던 바로 그 반지예요!<br>현관 앞 병뚜껑과 단추도… 혹시 까비가 가져다 놓은 <b>선물</b>이었을까요?</div>', 'crow');
      setTimeout(() => a.give('tractorkey', '빨간 트랙터 열쇠예요.'), 600);
    },
    trailer(a, sel) {
      if (a.flag('trailer')) return a.toast('수레에 수확물이 꼭 10kg 실렸어요!');
      if (sel !== 'harvest') return a.toast(a.has('harvest') ? '🧺 수확 바구니를 골라 수레에 실어요!' : '행진 수레가 텅 비었어요. 비닐하우스에서 수확해 와야 해요.', 2400);
      a.lock({ type: 'pick', title: '🛒 행진 수레 싣기', intro: '<div class="paper">수레 팻말: <b>“꼭 10kg만 실어요!”</b> 더 무거우면 바퀴가 빠지고, 가벼우면 할머니가 서운해하셔요.<br>1kg = 1000g이에요. 무게를 더해서 딱 10kg가 되게 골라요.</div>',
        items: CROPS.map(([k, n, e, w]) => ({ k, n: `${n} ${w}`, e })), need: ['pumpkin', 'potato', 'cabbage'],
        ok: '영차! 딱 10kg! 수레 바퀴가 튼튼하게 버텨요.', onSolve: () => { a.take('harvest'); a.setFlag('trailer'); } });
    },
    tractor(a, sel) {
      if (a.flag('exit')) return;
      if (!a.flag('trailer')) return a.toast(a.has('tractorkey') ? '먼저 <b>행진 수레</b>에 수확물을 실어야 출발할 수 있어요.' : '트랙터 열쇠 구멍이 비었어요. 열쇠는… 까비 부리에서 반짝였는데!', 2600);
      if (sel !== 'tractorkey') return a.toast(a.has('tractorkey') ? '🔑 트랙터 열쇠를 골라 시동을 걸어요!' : '트랙터 열쇠가 없어요. 큰 나무 위 까비에게 가 봐요.', 2400);
      a.take('tractorkey'); a.setFlag('exit'); a.done('tractor');
      a.toast('부르릉~ 부릉부릉! 트랙터 시동이 걸렸어요!', 1800);
      setTimeout(() => a.look('🚜 추수 잔치 행진', '<div class="paper">대문이 활짝 열리고 빨간 트랙터가 수레를 끌고 마을로 출발해요. 그때 까비가 날아와 트랙터 지붕에 사뿐히 앉았어요. <i>“까악!”</i><br>마을 사람들이 손을 흔들고, 할머니는 반지를 보고 깜짝 놀라 눈물이 글썽!</div>'), 1500);
      setTimeout(() => a.win(), 3800);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0);
    r.clouds.forEach(g => { g.position.x += dt * g.userData.v; if (g.position.x > 40) g.position.x = -40; });
    r.hens.forEach((h, i) => { h.rotation.x = Math.max(0, Math.sin(tt * 3 + h.userData.o)) * .5; h.rotation.y = Math.sin(tt * .5 + i) * .8; });
    const traded = a.flag('crow'); r.ck.visible = !traded; r.crow.userData.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * (Math.sin(tt * (traded ? 4 : 1.5)) * .2 + .1); }); r.crow.rotation.y = Math.sin(tt * .7) * .5;
    r.shine.forEach((s, i) => { s.material.emissiveIntensity = .3 + Math.max(0, Math.sin(tt * 2 + i * 1.7)) * 1.2; });
    r.cargo.visible = a.flag('trailer');
    if (a.flag('exit')) {
      r.crow.visible = false; r.crowRide.visible = true; r.crowRide.userData.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * Math.sin(tt * 8) * .4; });
      r.gates.forEach((g, i) => { g.rotation.y = (i ? 1 : -1) * Math.min(1.5, Math.abs(g.rotation.y) + dt * 1.2); });
      r.tc.position.z = Math.max(-26, r.tc.position.z - dt * 1.6); r.tl.position.z = r.tc.position.z + 2.9; r.tm.position.y = Math.sin(tt * 20) * .015; r.wheels.forEach(w => { w.rotation.x += dt * 3; });
    }
  },
};

/* ---------- 방 2 : 씨앗 창고 (높고 어둑한 헛간) ---------- */
const HW1 = 4.2, HD1 = 3.6, WH1 = 3.4, RH1 = 6.0;
const room2 = {
  id: 'barn', name: '씨앗 창고', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 3.0, z: .2, yaw: Math.PI / 2 }, bg: 0x1a120a, exposure: 1.1,
  models: [],
  decoys: ['goat'], sparkY: { tools: 2.3, seeds: 2.2, loft: 1.7, scale: 1.8 },
  intro: '🌾 <b>씨앗 창고</b><br>천장이 아주 높은 헛간이에요. 지붕 틈으로 햇살이 비스듬히 들어오고, 건초 냄새가 가득해요. 왼쪽 다락 밑 구석은 깜깜해요.',
  hints: ['<b>공구 벽</b>에서 빈 손전등을, <b>씨앗 선반</b> 서랍에서 건전지를 얻어 소지품에서 차례로 눌러 <b>합쳐요</b>. 씨앗 봉지 12개의 1/3, 1/4을 구해 봐요.', '손전등을 골라 켠 채 <b>다락 밑 어두운 구석</b>을 비춰요. 오래된 <b>저울</b>의 문제를 풀면 반짝이는 저울추가 나와요.', '씨앗 서랍: 12 − 4 − 3 = <b>5</b>. 저울: <b>1200g / 1500g 호박 / 4개</b>. 다락 밑 글씨: 비닐하우스 자물쇠는 모두 <b>한살이의 첫 모습</b>으로!'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    const planks = rep => ctex(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(${12 + rnd(-4, 4)},${38 + rnd(-6, 6)}%,${24 + rnd(-4, 4)}%)`; g.fillRect(i * w / 8, 0, w / 8, h); g.fillStyle = '#0006'; g.fillRect(i * w / 8, 0, 3, h); for (let k = 0; k < 6; k++) { g.fillStyle = `rgba(0,0,0,${rnd(.05, .15)})`; g.fillRect(i * w / 8 + rnd(6, w / 8 - 6), rnd(0, h), 2, rnd(20, 80)); } } }, rep);
    const floorT = ctex(256, 256, (g, w) => { g.fillStyle = '#6b5232'; g.fillRect(0, 0, w, w); for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(230,200,110,${rnd(.25, .6)})`; g.lineWidth = 1.5; const x = rnd(0, w), y = rnd(0, w), a2 = rnd(0, 3.14); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a2) * 14, y + Math.sin(a2) * 14); g.stroke(); } }, [4, 4]);
    gableRoom(c, { hw: HW1, hd: HD1, wh: WH1, rh: RH1, wallT: planks([3, 1]), gableT: planks([1, 1]), roofM: M(0x4e342e, { r: .9 }), floorM: M(0xffffff, { map: floorT, r: .95 }) });
    const beam = M(0x3e2723, { r: .8 }); for (const z of [-2.4, 0, 2.4]) { scene.add(at(box(HW1 * 2, .22, .22, beam), 0, WH1 - .1, z)); scene.add(at(box(.22, RH1 - WH1, .22, beam), 0, (WH1 + RH1) / 2, z)); }
    scene.add(new THREE.HemisphereLight(0xffe8c0, 0x3a2a1a, .7)); scene.add(new THREE.AmbientLight(0x4a3a2a, .3));
    const shafts = []; for (const [x, z, rz] of [[.8, -1.2, .35], [1.8, 1.4, .3], [-.4, .6, .32]]) { const s = new THREE.Mesh(new THREE.BoxGeometry(.35, 6.5, .6), basic(c, 0xfff0c0, .09, true)); s.position.set(x, 3.0, z); s.rotation.z = rz; scene.add(s); shafts.push(s); }
    const dust = []; for (let i = 0; i < 120; i++) dust.push(rnd(-2, 3), rnd(.3, 5), rnd(-2.5, 2.5)); const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dust, 3)); const dustP = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xffe9b0, size: .03, transparent: true, opacity: .7, depthWrite: false })); scene.add(dustP);
    for (const [x, z] of [[1.2, -2.2], [1.4, 2.0]]) { scene.add(at(cyl(.01, .01, 1.2, M(0x222222), 4), x, WH1 - .6, z)); scene.add(at(cyl(.1, .1, .25, M(0xffd590, { e: 0xffb347, ei: 2 }), 10), x, WH1 - 1.25, z)); const L = new THREE.PointLight(0xffc27a, 6, 7, 1.6); L.position.set(x, WH1 - 1.4, z); scene.add(L); }
    // 마당으로 나가는 큰 미닫이 문 (동쪽 벽)
    const bk = new THREE.Group(); bk.add(at(box(2.6, 3.0, .1, M(0x8e1b14, { r: .7 })), 0, 1.5, 0)); for (const rz of [.85, -.85]) { const t = box(3.6, .1, .04, M(0xe0e0e0)); t.position.set(0, 1.5, .06); t.rotation.z = rz; bk.add(t); } bk.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.06, 2.9), basic(c, 0xfff6d0)), 1.33, 1.5, .02)); bk.add(at(label(c, 1.4, .3, '◀ 농장 마당', '#2e7d32', '#fff', 34), 0, 3.25, .06));
    faceTo(bk, HW1 - .06, 0, 0, 0); scene.add(bk); obj('back', bk, [3.1, 0], '농장 마당으로');
    // 다락 (서쪽) + 사다리
    const loft = new THREE.Group(); loft.add(at(box(2.0, .16, HD1 * 2, M(0x6d4c41)), -3.2, 2.6, 0)); for (const z of [-2.6, 0, 2.6]) loft.add(at(box(.18, 2.6, .18, beam), -2.25, 1.3, z)); for (let i = 0; i <= 6; i++) loft.add(at(box(.06, .7, .06, M(0x5d4037)), -2.25, 3.0, -3.3 + i * 1.1)); loft.add(at(box(.06, .06, HD1 * 2, M(0x5d4037)), -2.25, 3.35, 0));
    for (const [x, z] of [[-3.5, -2.6], [-3.0, -1.4], [-3.6, 1.5], [-3.2, 2.7], [-3.4, .2]]) loft.add(at(box(1.0, .55, .65, M(0xe6c45a, { r: 1 })), x, 2.96, z)); scene.add(loft);
    const ld = new THREE.Group(); for (const x of [-.22, .22]) ld.add(at(box(.06, 3.1, .06, M(0x8d6e63)), x, 1.5, 0)); for (let i = 0; i < 9; i++) ld.add(at(box(.44, .05, .05, M(0x8d6e63)), 0, .3 + i * .33, 0)); ld.position.set(-2.0, 0, 1.6); ld.rotation.z = -.2; scene.add(ld); col(-2.0, 1.6, .3);
    col(-2.25, -2.6, .25); col(-2.25, 0, .25); col(-2.25, 2.6, .25);
    // 다락 밑 어두운 구석 (손전등으로 비추면 할머니 글씨)
    const dk = new THREE.Group(); const dark = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.5, 2.4), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .62, depthWrite: false })); dark.position.set(0, 1.25, 0); dk.add(dark);
    dk.add(at(box(.9, .5, .6, M(0xc9a84a, { r: 1 })), -.3, .25, .6)); const hint = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .9), new THREE.MeshBasicMaterial({ transparent: true, map: ctex(512, 288, (g, w, h) => { g.clearRect(0, 0, w, h); TXT(g, '비닐하우스 자물쇠는', w / 2, h * .22, 36, '#fff59d'); TXT(g, '모두 “한살이의 첫 모습”으로!', w / 2, h * .5, 34, '#fff59d'); TXT(g, '— 할머니 🌱', w * .7, h * .8, 32, '#ffe082'); }) })); hint.position.set(-.93, 1.3, 0); hint.rotation.y = Math.PI / 2; hint.visible = false; dk.add(hint);
    const feathers = []; for (let i = 0; i < 3; i++) { const f = at(box(.03, .01, .22, M(0x111111)), .2 + i * .15, .02, -.4 + i * .3); f.rotation.y = i; dk.add(f); feathers.push(f); }
    dk.position.set(-3.25, 0, -2.1); scene.add(dk); obj('loft', dk, [-1.9, -2.1], '다락 밑 어두운 구석', 1.8);
    // 공구 벽 (북쪽)
    const tw = new THREE.Group(); tw.add(at(box(2.2, 1.6, .05, M(0xc8a97e, { r: .9 })), 0, 1.6, 0)); for (let i = 0; i < 40; i++) tw.add(at(sph(.012, M(0x5d4037), 4), -1.0 + (i % 10) * .22, 1.0 + Math.floor(i / 10) * .38, .03));
    [[-.75, 0x9e9e9e], [-.35, 0x8d6e63], [.05, 0x9e9e9e]].forEach(([x, cl], i) => { tw.add(at(box(.05, 1.3, .04, M(0x8d6e63)), x, 1.55, .06)); tw.add(at(box(i === 1 ? .4 : .22, i === 1 ? .06 : .26, .03, M(cl, { m: .6 })), x, i === 1 ? 2.2 : .95, .07)); });
    const fl = new THREE.Group(); fl.add(at(cyl(.05, .05, .28, M(0x1565c0), 10), 0, 0, 0)); fl.add(at(cyl(.07, .05, .08, M(0x90a4ae, { m: .7 }), 10), 0, .17, 0)); fl.position.set(.6, 1.5, .1); fl.rotation.z = .2; tw.add(fl);
    tw.add(at(label(c, 1.0, .22, '🔧 공구 벽', '#3e2723', '#ffe0b2', 30), 0, 2.55, .04));
    faceTo(tw, .6, -HD1 + .05, .6, 0); scene.add(tw); obj('tools', tw, [.6, -2.4], '공구 벽');
    // 씨앗 선반 (남쪽) — 봉지 12개 + 서랍
    const sh = new THREE.Group(); const shM = M(0x6d4c41, { r: .8 }); for (const x of [-1.0, 1.0]) sh.add(at(box(.08, 1.9, .45, shM), x, .95, 0)); for (const y of [.3, .95, 1.6]) sh.add(at(box(2.1, .06, .45, shM), 0, y, 0));
    const crate = new THREE.Group(); crate.add(at(box(.9, .3, .38, M(0xa1887f)), 0, .15, 0)); for (let i = 0; i < 12; i++) { const p = at(box(.11, .2, .02, M(0xd7c3a0, { r: .9 })), -.36 + (i % 6) * .145, .3 + Math.floor(i / 6) * .02, -.1 + Math.floor(i / 6) * .14); p.rotation.x = -.15; crate.add(p); } crate.position.set(-.45, .98, 0); sh.add(crate);
    for (let i = 0; i < 4; i++) sh.add(at(cyl(.08, .08, .22, M([0x8bc34a, 0xffb74d, 0xf06292, 0x9575cd][i], { t: true, op: .8 }), 10), .35 + i * .2, 1.74, 0));
    sh.add(at(box(.7, .22, .4, M(0x8d6e63)), .5, .18 + .3, .02)); sh.add(at(box(.14, .05, .03, M(0xc9a227, { m: .8 })), .5, .48, .23)); sh.add(at(box(.16, .1, .02, M(0x263238)), .78, .48, .23));
    sh.add(at(label(c, 1.2, .24, '🌱 씨앗 선반', '#33691e', '#fff', 30), 0, 2.05, .2));
    faceTo(sh, .6, HD1 - .25, .6, 0); scene.add(sh); obj('seeds', sh, [.6, 2.3], '씨앗 선반'); col(-.2, HD1 - .3, .35); col(.6, HD1 - .3, .35); col(1.4, HD1 - .3, .35);
    // 오래된 저울 + 저울추 상자 (가운데 앞)
    const sc = new THREE.Group(); sc.add(at(box(.8, .12, .6, M(0x546e7a, { m: .5 })), 0, .06, 0)); sc.add(at(box(.1, 1.0, .1, M(0x455a64, { m: .5 })), 0, .6, -.25));
    const dial = new THREE.Mesh(new THREE.CircleGeometry(.24, 24), M(0xffffff, { r: .7, map: ctex(128, 128, (g, w) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, w); g.strokeStyle = '#333'; g.lineWidth = 3; for (let i = 0; i < 10; i++) { const a2 = -Math.PI * .75 + i * Math.PI * 1.5 / 9; g.beginPath(); g.moveTo(w / 2 + Math.cos(a2) * 44, w / 2 + Math.sin(a2) * 44); g.lineTo(w / 2 + Math.cos(a2) * 56, w / 2 + Math.sin(a2) * 56); g.stroke(); } TXT(g, 'kg', w / 2, w * .75, 18, '#333'); g.strokeStyle = '#d32f2f'; g.lineWidth = 4; g.beginPath(); g.moveTo(w / 2, w / 2); g.lineTo(w / 2 + 40, w / 2 - 22); g.stroke(); }) })); dial.position.set(0, 1.15, -.19); sc.add(dial); sc.add(at(cyl(.26, .26, .06, M(0x37474f, { m: .5 }), 24), 0, 1.15, -.23)); sc.children[sc.children.length - 1].rotation.x = Math.PI / 2;
    const wb = new THREE.Group(); wb.add(at(box(.5, .22, .34, M(0x5d4037)), 0, .11, 0)); const wlid = new THREE.Group(); wlid.position.set(0, .22, -.17); wlid.add(at(box(.52, .04, .36, M(0x6d4c41)), 0, .02, .17)); wb.add(wlid); const wts = []; for (let i = 0; i < 3; i++) { const w2 = at(cyl(.05 + i * .015, .06 + i * .015, .1 + i * .03, M(0xd4a017, { m: .9, r: .25 }), 12), -.14 + i * .14, .25, 0); wb.add(w2); wts.push(w2); } wb.add(at(box(.16, .08, .02, M(0x263238)), 0, .12, .18)); wb.position.set(.75, 0, .1); sc.add(wb);
    faceTo(sc, -.6, 1.4, 0, -1); scene.add(sc); obj('scale', sc, [-.2, .3], '오래된 저울'); col(-.6, 1.4, .5);
    // 염소 메에 (헛다리) + 울타리
    const gt = new THREE.Group(); const gw = M(0xf5f5f5, { r: .9 }); const gb2 = at(sph(.3, gw, 12), 0, .6, 0); gb2.scale.set(1, .8, 1.5); gt.add(gb2); gt.add(at(sph(.16, gw, 10), 0, .85, .45)); for (const x of [-.06, .06]) { const hn = at(new THREE.Mesh(new THREE.ConeGeometry(.03, .18, 6), M(0x8d6e63)), x, 1.02, .4); hn.rotation.x = -.5; gt.add(hn); } gt.add(at(new THREE.Mesh(new THREE.ConeGeometry(.04, .14, 6), gw), 0, .7, .55)); gt.children[gt.children.length - 1].rotation.x = Math.PI;
    for (const [x, z] of [[-.15, .3], [.15, .3], [-.15, -.3], [.15, -.3]]) gt.add(at(cyl(.04, .04, .4, M(0xeeeeee), 6), x, .2, z)); const jaw = at(sph(.06, gw, 8), 0, .78, .55); gt.add(jaw); for (const s of [-1, 1]) { gt.add(at(sph(.025, M(0x3e2723), 6), s * .1, .9, .55)); const ear = at(box(.14, .04, .07, gw), s * .18, .9, .42); ear.rotation.z = s * -.4; gt.add(ear); } gt.add(at(new THREE.Mesh(new THREE.ConeGeometry(.04, .12, 6), M(0xd7ccc8)), 0, .68, .58)); gt.rotation.y = Math.PI / 2; gt.position.x = -.2;
    const pen = new THREE.Group(); pen.add(gt); pen.add(at(box(1.6, .06, .06, M(0x8d6e63)), 0, .8, .9)); pen.add(at(box(1.6, .06, .06, M(0x8d6e63)), 0, .45, .9)); pen.add(at(box(.8, .5, .6, M(0xe6c45a, { r: 1 })), .3, .25, -.6));
    faceTo(pen, 2.8, -2.4, 0, 0); scene.add(pen); obj('goat', pen, [1.8, -1.6], '염소 메에', 1.6); col(2.8, -2.4, .8);
    for (const [x, z] of [[3.3, 2.7], [2.6, 3.0], [3.4, -3.1]]) { scene.add(at(box(1.0, .55, .65, M(0xe6c45a, { r: 1 })), x, .28, z)); col(x, z, .55); }
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(.5, .05, 6, 16), M(0x5d4037)); wheel.position.set(-1.4, .52, -3.45); scene.add(wheel);
    return { shafts, dustP, dark, hint, fl, wlid, wts, jaw };
  },
  objects: {
    back(a) { a.goRoom(0); },
    goat(a) { a.toast('염소 메에가 건초를 우물우물… “메에~” 열쇠는 안 먹었대요.', 2200); },
    tools(a) {
      if (a.flag('tools')) return a.toast('삽, 갈퀴, 호미가 가지런히 걸려 있어요.');
      a.setFlag('tools'); a.toast('공구 벽 고리에 손전등이 걸려 있어요! 그런데 켜지지 않아요…', 2200); setTimeout(() => a.give('flashlight', '건전지가 없어서 켜지지 않아요.'), 900);
    },
    seeds(a) {
      if (a.flag('seeds')) return a.toast('씨앗 서랍은 비었어요.');
      a.lock({ type: 'number', title: '🌱 씨앗 서랍', intro: '<div class="paper">서랍 자물쇠에 할머니 메모가 붙어 있어요.<br><i>“상자 속 씨앗 봉지 <b>12개</b> 중에서 <b>1/3</b>은 상추, <b>1/4</b>은 당근, 나머지는 모두 무 씨앗이란다. <b>무 씨앗 봉지</b>는 몇 개일까?”</i></div>', placeholder: '몇 개?', max: 2, answer: '5',
        wrong: v => { const s = String(v).trim(); return s === '4' ? '4개는 상추 봉지(12의 1/3)예요.' : s === '3' ? '3개는 당근 봉지(12의 1/4)예요.' : s === '7' || s === '8' || s === '9' ? '상추와 당근을 둘 다 빼야 해요.' : null; },
        ok: '덜컥! 씨앗 서랍이 열렸어요.', onSolve: () => { a.setFlag('seeds'); a.give('battery', '손전등에 넣을 수 있을 것 같아요.'); } });
    },
    loft(a, sel) {
      if (a.flag('loft')) return a.look('🔦 다락 밑 글씨', '<div class="paper">비닐하우스 자물쇠는 모두 <b>“한살이의 첫 모습”</b>으로! — 할머니 🌱</div>', 'loft');
      if (sel !== 'torch') return a.toast(a.has('flashlight') && a.has('battery') ? '손전등과 건전지를 소지품에서 차례로 눌러 <b>합쳐</b> 봐요!' : '다락 밑 구석이 너무 깜깜해요. 벽에 무언가 쓰여 있는 것 같은데… 불빛이 있으면 좋겠어요.', 2600);
      a.setFlag('loft');
      a.look('🔦 다락 밑 구석', '<div class="paper">손전등으로 비추니 벽에 할머니 글씨가 보여요.<br><b style="font-size:20px">“비닐하우스 자물쇠는 모두 ‘한살이의 첫 모습’으로!”</b><br>바닥에는 까만 깃털 몇 개가 흩어져 있어요. 까비가 여기도 다녀갔나 봐요.</div>', 'loft');
    },
    scale(a) {
      if (a.flag('scale')) return a.toast('저울추 상자는 비었어요. 반짝이는 저울추는 소지품에 있어요.');
      a.lock({ type: 'quiz', title: '⚖️ 오래된 저울', intro: '<div class="paper">저울 옆 <b>저울추 상자</b>에 퀴즈 자물쇠가 걸려 있어요. 상자 틈으로 금빛 놋쇠 저울추가 반짝여요!</div>',
        qs: [['저울 바늘이 <b>1kg 200g</b>을 가리켜요. 몇 g일까요?', ['120g', '1020g', '1200g'], 2], ['가장 <b>무거운</b> 것은?', ['1kg 50g 감자', '1500g 호박', '1kg 5g 양파'], 1], ['양팔 저울에서 <b>사과 2개 = 배 1개</b>, <b>배 2개 = 수박 1개</b>예요. 수박 1개는 사과 몇 개와 무게가 같을까요?', ['2개', '3개', '4개'], 2]],
        ok: '딸깍! 저울추 상자가 열렸어요.', onSolve: () => { a.setFlag('scale'); a.give('brass', '햇빛에 비추면 금빛으로 반짝반짝!'); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1);
    r.shafts.forEach((s, i) => { s.material.opacity = .07 + Math.sin(tt * .6 + i) * .03; });
    const p = r.dustP.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) + Math.sin(tt * .5 + i) * dt * .05 - dt * .02; if (y < .2) y = 5; p.setY(i, y); } p.needsUpdate = true;
    r.dark.visible = !a.flag('loft'); r.hint.visible = a.flag('loft');
    r.fl.visible = !a.flag('tools');
    if (a.flag('scale')) r.wlid.rotation.x = Math.max(-1.7, r.wlid.rotation.x - dt * 2); r.wts[1].visible = !a.flag('scale');
    r.jaw.position.y = .78 + Math.abs(Math.sin(tt * 6)) * .02;
  },
};

/* ---------- 방 3 : 비닐하우스 (길고 둥근 터널, 아주 밝음) ---------- */
const GR = 3.6, HD2 = 7.2;
const BEANS = [['ga', '가', '꽃이 핀 강낭콩'], ['na', '나', '흙 위의 씨앗'], ['da', '다', '꼬투리가 주렁주렁'], ['ra', '라', '떡잎 두 장이 나온 싹'], ['ma', '마', '본잎이 나고 줄기가 쑥']];
const room3 = {
  id: 'greenhouse', name: '비닐하우스', bounds: { type: 'rect', hw: 3.4, hd: HD2 }, start: { x: .5, z: 5.6, yaw: 0 }, bg: 0xdff4ff, exposure: 1.0,
  models: [],
  decoys: ['cabbage'], sparkY: { beans: 1.8, strawberry: 1.2 },
  intro: '🌿 <b>비닐하우스</b><br>와, 따뜻해요! 햇빛이 비닐을 뚫고 환하게 들어와요. 맨 안쪽 작업대에 강낭콩 화분 다섯 개가 나란히 있어요.',
  hints: ['맨 안쪽 <b>강낭콩 화분</b>을 한살이 순서대로 놓으면 작업대 서랍이 열려요. 씨앗에서 시작해 열매로 끝나요.', '서랍 속 <b>수확 가위</b>를 골라 왼쪽 <b>딸기 밭</b>에 써요. 8줄에 3개씩, 모두 24개 중 3/8이 익었어요.', '화분: <b>나(씨) → 라(싹) → 마(잎·줄기) → 가(꽃) → 다(꼬투리)</b>. 딸기: 24의 1/8은 3개 → 3/8은 <b>9</b>개.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    skyDome(c, '#6cc3f5', '#e3f6ff', 40);
    const grass = ctex(128, 128, (g, w) => { g.fillStyle = '#8bc34a'; g.fillRect(0, 0, w, w); for (let i = 0; i < 200; i++) { g.fillStyle = `hsl(${rnd(80, 110)},50%,${rnd(30, 45)}%)`; g.fillRect(rnd(0, w), rnd(0, w), 2, 4); } }, [16, 16]);
    const out = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), M(0xffffff, { map: grass })); out.rotation.x = -Math.PI / 2; out.position.y = -.01; scene.add(out);
    const plast = M(0xf4fff4, { t: true, op: .55, r: .35, side: THREE.DoubleSide, e: 0xe0f2e0, ei: .3 });
    const tun = new THREE.Mesh(new THREE.CylinderGeometry(GR, GR, HD2 * 2, 32, 1, true, Math.PI / 2, Math.PI), plast); tun.rotation.x = Math.PI / 2; scene.add(tun);
    for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(GR, 32, 0, Math.PI), plast); e.position.z = s * HD2; scene.add(e); }
    for (let i = 0; i <= 8; i++) { const rb = new THREE.Mesh(new THREE.TorusGeometry(GR - .02, .04, 6, 28, Math.PI), M(0xeceff1, { m: .6, r: .3 })); rb.position.z = -HD2 + i * HD2 * 2 / 8; scene.add(rb); }
    scene.add(at(box(.06, .06, HD2 * 2, M(0xeceff1, { m: .6 })), 0, GR - .05, 0));
    const soil = ctex(128, 128, (g, w) => { g.fillStyle = '#5d4037'; g.fillRect(0, 0, w, w); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(30,15,5,${rnd(.1, .4)})`; g.fillRect(rnd(0, w), rnd(0, w), 2, 2); } }, [2, 6]);
    const path = ctex(128, 128, (g, w) => { g.fillStyle = '#cfc6b4'; g.fillRect(0, 0, w, w); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(90,80,60,${rnd(.1, .3)})`; g.beginPath(); g.arc(rnd(0, w), rnd(0, w), rnd(1, 3), 0, 7); g.fill(); } }, [2, 10]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(GR * 2, HD2 * 2), M(0xffffff, { map: path, r: 1 })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9ccc65, 1.15)); const sun = new THREE.DirectionalLight(0xfff8e1, 1.1); sun.position.set(3, 10, 2); scene.add(sun);
    // 양쪽 두둑 (높은 밭)
    for (const s of [-1, 1]) { const bed = new THREE.Group(); bed.add(at(box(2.0, .32, 10.2, M(0x8d6e63, { r: .8 })), 0, .16, 0)); const top = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 10.1), M(0xffffff, { map: soil, r: 1 })); top.rotation.x = -Math.PI / 2; top.position.y = .33; bed.add(top); bed.position.set(s * 2.05, 0, .2); scene.add(bed); for (let z = -4.6; z <= 5.0; z += 1.0) col(s * 2.05, z, .75); }
    // 서쪽 북쪽 반: 토마토 덩굴
    for (let i = 0; i < 4; i++) { const z = -4.4 + i * 1.1, t = new THREE.Group(); t.add(at(cyl(.02, .02, 1.8, M(0x8d6e63), 5), 0, 1.2, 0)); for (let k = 0; k < 5; k++) t.add(at(sph(.2, M(0x43a047, { r: .9 }), 8), rnd(-.15, .15), .6 + k * .3, rnd(-.15, .15))); for (let k = 0; k < 4; k++) t.add(at(sph(.07, M(k % 2 ? 0xe53935 : 0x7cb342, { r: .4 }), 8), rnd(-.2, .2), .7 + rnd(0, 1.0), rnd(-.2, .2))); t.position.set(-2.0, .32, z); scene.add(t); }
    // 동쪽 북쪽 반: 상추 줄
    for (let i = 0; i < 4; i++) for (const x of [1.6, 2.4]) { const l = at(sph(.18, M(0x9ccc65, { r: .9 }), 8), x, .42, -4.4 + i * 1.0); l.scale.y = .6; scene.add(l); }
    // 딸기 밭 (서쪽 남쪽 반) — 8줄
    const sb = new THREE.Group(); const berry = (red) => { const g2 = new THREE.Group(); const b = new THREE.Mesh(new THREE.ConeGeometry(.055, .1, 8), M(red ? 0xe53935 : 0xaed581, { r: .4 })); b.rotation.x = Math.PI; g2.add(b); g2.add(at(cyl(.04, .03, .02, M(0x2e7d32), 6), 0, .055, 0)); return g2; };
    for (let i = 0; i < 8; i++) { const z = -1.6 + i * .5; for (let k = 0; k < 3; k++) { const x = -.5 + k * .5, pl = at(sph(.15, M(0x388e3c, { r: .9 }), 8), x, .4, z); pl.scale.y = .5; sb.add(pl); const bb = berry([0, 3, 5].includes((i * 3 + k) % 8)); bb.position.set(x + .1, .43, z + .17); sb.add(bb); } }
    sb.add(at(label(c, 1.0, .24, '🍓 딸기 밭 · 8줄', '#fff', '#c62828', 30), 0, .8, 2.3)); sb.children[sb.children.length - 1].rotation.x = -.4;
    sb.position.set(-2.0, 0, 2.0); scene.add(sb); obj('strawberry', sb, [-.6, 2.0], '딸기 밭', 2.0);
    // 배추 밭 + 배추흰나비 (헛다리)
    const cb = new THREE.Group(); for (let i = 0; i < 6; i++) { const cg = new THREE.Group(); cg.add(at(sph(.22, M(0xc5e1a5, { r: .8 }), 10), 0, .5, 0)); for (let k = 0; k < 5; k++) { const lf = at(sph(.2, M(0x7cb342, { r: .9 }), 8), Math.cos(k * 1.26) * .18, .45, Math.sin(k * 1.26) * .18); lf.scale.set(1, .35, 1); cg.add(lf); } cg.position.set(i % 2 ? .45 : -.45, 0, -1.4 + Math.floor(i / 2) * 1.2); cb.add(cg); }
    const flies = []; for (let i = 0; i < 4; i++) { const bf = new THREE.Group(); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CircleGeometry(.07, 8), M(0xfafafa, { side: THREE.DoubleSide, r: .6 })); w.position.x = s * .06; const wg = new THREE.Group(); wg.add(w); bf.add(wg); } bf.userData = { o: rnd(0, 6), x: rnd(-.5, .5), z: rnd(-1.5, 1.5) }; cb.add(bf); flies.push(bf); }
    cb.position.set(2.0, 0, 2.0); scene.add(cb); obj('cabbage', cb, [.6, 2.0], '배추 밭', 1.8);
    // 작업대 + 강낭콩 화분 5개 (맨 안쪽)
    const wbn = new THREE.Group(); wbn.add(at(box(3.0, .08, .9, M(0xa1887f)), 0, .85, 0)); for (const x of [-1.4, 1.4]) for (const z of [-.38, .38]) wbn.add(at(box(.08, .85, .08, M(0x8d6e63)), x, .42, z));
    const drawer = at(box(.9, .2, .7, M(0x8d6e63)), .8, .68, .1); wbn.add(drawer); wbn.add(at(box(.15, .04, .03, M(0xc9a227, { m: .8 })), .8, .68, .46));
    const shears = new THREE.Group(); for (const s of [-1, 1]) { const bl = box(.03, .01, .22, M(0xb0bec5, { m: .9 })); bl.rotation.y = s * .25; shears.add(bl); } shears.add(at(new THREE.Mesh(new THREE.TorusGeometry(.04, .012, 6, 12), M(0xe53935)), -.03, 0, .14)); shears.position.set(.8, .81, .1); shears.visible = false; wbn.add(shears);
    const pots = {}; BEANS.forEach(([k, lb], i) => { const p = new THREE.Group(); p.add(at(cyl(.16, .12, .26, M(0xd84315, { r: .8 }), 14), 0, .13, 0)); p.add(at(cyl(.15, .15, .02, M(0x4e342e), 14), 0, .26, 0)); const st = M(0x66bb6a, { r: .8 }), lf = M(0x43a047, { r: .8 });
      if (k === 'na') { const sd = at(sph(.05, M(0xad1457, { r: .5 }), 8), 0, .29, 0); sd.scale.set(1.4, .8, 1); p.add(sd); }
      if (k === 'ra') { p.add(at(cyl(.012, .012, .12, st, 5), 0, .33, 0)); for (const s of [-1, 1]) { const ct = at(sph(.045, M(0xc0ca33, { r: .7 }), 8), s * .05, .4, 0); ct.scale.set(1, .5, .8); p.add(ct); } }
      if (['ma', 'ga', 'da'].includes(k)) { p.add(at(cyl(.015, .015, .55, st, 5), 0, .54, 0)); for (let j = 0; j < 5; j++) { const l2 = at(sph(.07, lf, 8), Math.cos(j * 1.3) * .09, .4 + j * .09, Math.sin(j * 1.3) * .09); l2.scale.set(1, .3, .7); p.add(l2); } }
      if (k === 'ga') for (let j = 0; j < 4; j++) p.add(at(sph(.035, M(0xf8bbd0, { r: .6 }), 6), Math.cos(j * 1.7) * .1, .6 + j * .05, Math.sin(j * 1.7) * .1));
      if (k === 'da') for (let j = 0; j < 4; j++) { const pd = at(cyl(.028, .02, .22, M(0x7cb342, { r: .6 }), 6), Math.cos(j * 1.6) * .12, .5 + j * .05, Math.sin(j * 1.6) * .12); pd.rotation.z = .35; p.add(pd); }
      const tag = at(label(c, .14, .14, lb, '#fffde7', '#333', 150), .12, .4, .1); p.add(tag); p.position.set(-1.1 + i * .48, .89, -.1); wbn.add(p); pots[k] = p; });
    wbn.add(at(label(c, 1.8, .3, '🌱 강낭콩 한살이 화분', '#2e7d32', '#fff', 32), 0, 1.75, -.4));
    faceTo(wbn, 0, -6.4, 0, 0); scene.add(wbn); obj('beans', wbn, [0, -5.0], '작업대 강낭콩 화분', 2.0); col(-1.0, -6.4, .5); col(0, -6.4, .5); col(1.0, -6.4, .5);
    // 뒷문 (남쪽 끝) → 마당
    const bd = new THREE.Group(); bd.add(at(box(1.3, 2.1, .05, M(0xe8f5e9, { t: true, op: .75 })), 0, 1.05, 0)); for (const x of [-.68, .68]) bd.add(at(box(.08, 2.2, .08, M(0x90a4ae, { m: .6 })), x, 1.1, 0)); bd.add(at(box(1.44, .08, .08, M(0x90a4ae)), 0, 2.2, 0)); bd.add(at(label(c, 1.2, .26, '◀ 농장 마당', '#2e7d32', '#fff', 32), 0, 2.45, .05));
    faceTo(bd, 0, HD2 - .05, 0, 0); scene.add(bd); obj('back', bd, [0, 6.0], '농장 마당으로');
    // 꾸밈: 물뿌리개, 호스 릴, 매달린 화분, 온도계
    const can = new THREE.Group(); can.add(at(cyl(.15, .17, .3, M(0x26a69a, { m: .3 }), 12), 0, .15, 0)); const sp = at(cyl(.02, .03, .35, M(0x26a69a), 6), .2, .25, 0); sp.rotation.z = -.9; can.add(sp); can.position.set(.8, 0, 6.4); scene.add(can);
    const reel = new THREE.Mesh(new THREE.TorusGeometry(.3, .08, 8, 18), M(0x43a047)); reel.position.set(-.9, .45, 6.6); scene.add(reel);
    for (const z of [-3, 0, 3]) { scene.add(at(cyl(.005, .005, .8, M(0x555555), 4), 0, GR - .45, z)); const hp = at(sph(.22, M(0x66bb6a, { r: .9 }), 10), 0, GR - .9, z); scene.add(hp); scene.add(at(cyl(.18, .14, .2, M(0x8d6e63), 10), 0, GR - 1.0, z)); for (let k = 0; k < 4; k++) scene.add(at(sph(.04, M(0xf06292), 6), Math.cos(k * 1.6) * .18, GR - .85, z + Math.sin(k * 1.6) * .18)); }
    const th = wallPic(c, 2.6, 6.95, 2.6, 0, 1.7, .3, .5, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#e53935'; g.fillRect(w * .42, h * .25, w * .16, h * .6); TXT(g, '28°C', w / 2, h * .12, 70, '#333'); }, 0x90a4ae);
    return { flies, drawer, shears, pots, sb, th };
  },
  objects: {
    back(a) { a.goRoom(0); },
    cabbage(a) { a.toast('배추흰나비가 팔랑팔랑~ 잎 뒤에는 좁쌀만 한 노란 <b>알</b>과 초록 <b>애벌레</b>가 꼬물꼬물. 배추는 아직 덜 자랐어요.', 3000); },
    beans(a) {
      if (a.flag('beans')) return a.toast('강낭콩 화분이 한살이 순서대로 나란히 놓였어요.');
      a.lock({ type: 'order', title: '🌱 강낭콩 한살이 화분', intro: `<div class="paper">작업대에 할머니 메모: <i>“강낭콩이 자라는 <b>순서대로</b> 화분을 놓으면 서랍이 열린단다.”</i><br>${BEANS.map(([, lb, d]) => `<b>${lb}</b> ${d}`).join(' · ')}</div>`,
        items: BEANS.map(([k, lb, d]) => ({ k, n: `${lb} 화분 · ${d}`, e: '🪴' })), order: ['na', 'ra', 'ma', 'ga', 'da'],
        ok: '씨앗 → 싹 → 잎과 줄기 → 꽃 → 열매! 작업대 서랍이 스르르 열려요.', onSolve: () => { a.setFlag('beans'); a.give('shears', '잘 익은 열매를 똑똑 딸 수 있어요.'); } });
    },
    strawberry(a, sel) {
      if (a.flag('strawberry')) return a.toast('빨간 딸기를 다 땄어요. 남은 건 아직 초록색이에요.');
      if (sel !== 'shears') return a.toast(a.has('shears') ? '✂️ 수확 가위를 골라 딸기 밭에 써요!' : '딸기가 주렁주렁! 그런데 맨손으로 따면 줄기가 상해요. 할머니는 꼭 <b>수확 가위</b>를 쓰라고 하셨어요.', 2600);
      a.lock({ type: 'number', title: '🍓 딸기 수확', intro: '<div class="paper">딸기 밭은 <b>8줄</b>이고, 줄마다 딸기가 <b>3개</b>씩, 모두 <b>24개</b> 달렸어요.<br>할머니 메모: <i>“그중 <b>3/8</b>이 빨갛게 익었단다. 익은 것만 따렴.”</i><br>몇 개를 딸 수 있을까요?</div>', placeholder: '몇 개?', max: 2, answer: '9',
        wrong: v => { const s = String(v).trim(); return s === '3' ? '3개는 1/8만큼이에요. 3/8은 그 3배!' : s === '8' || s === '24' ? '24개를 8묶음으로 나누어 봐요. 한 묶음은 몇 개?' : s === '15' ? '15개는 아직 덜 익은 딸기 수예요.' : null; },
        ok: '똑똑똑… 빨간 딸기 9개를 바구니에 담았어요!', onSolve: () => { a.take('shears'); a.setFlag('strawberry'); a.look('🧺 수확 바구니', '<div class="paper">딸기 9개를 담은 바구니 옆에 할머니가 미리 싸 둔 <b>수확물 꾸러미</b>가 있어요.<br>🎃 호박 상자 4kg 500g · 🥔 감자 자루 3kg 200g · 🥬 배추 상자 2kg 300g · 🌽 옥수수 묶음 2kg 700g · 🍅 토마토 상자 1kg 600g<br>모두 챙겨서 마당의 <b>행진 수레</b>로 가져가요!</div>', 'harvest'); setTimeout(() => a.give('harvest', '딸기와 수확물 꾸러미예요. 행진 수레에 실어요.'), 500); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2);
    r.flies.forEach(b => { const u = b.userData; b.position.set(u.x + Math.sin(tt * .7 + u.o) * .4, .9 + Math.sin(tt * 1.3 + u.o) * .2, u.z + Math.cos(tt * .5 + u.o) * .5); b.children.forEach((w, i) => { w.rotation.y = (i ? -1 : 1) * Math.abs(Math.sin(tt * 14 + u.o)) * 1.1; }); });
    if (a.flag('beans')) r.drawer.position.z = Math.min(.45, r.drawer.position.z + dt * .6);
  },
};

export default {
  id: 'g3-farm-3d', title: '꼬마 농부의 텃밭', emoji: '🚜', subtitle: '3학년 · 과학 · 수학', grade: 3, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#1b2a12', panel: 'rgba(30,48,20,.9)', box1: '#3b5a24', box2: '#2a4218', line: 'rgba(255,213,79,.42)' },
  story: '<p>오늘은 햇살 마을 <b>추수 잔치</b> 날! 할머니 농장의 빨간 트랙터가 수확물을 싣고 <b>트랙터 행진</b> 맨 앞에 서기로 했어요. 꼬마 농부인 나는 할머니 대신 준비를 맡았지요.</p><p>그런데 트랙터 열쇠가 감쪽같이 사라졌어요! 마당의 큰 나무 위에서 까마귀 <b>까비</b>가 반짝이는 무언가를 물고 “까악!” 울어요.</p><p><b>농장 마당을 중심으로 씨앗 창고와 비닐하우스를 오가며</b> 행진 준비를 끝내요! 찾은 물건은 소지품에서 <b>골라서 쓰거나, 두 개를 차례로 눌러 합칠 수</b> 있어요. 막히면 💡 힌트!</p>',
  winText: '<p>부릉부릉~ 빨간 트랙터가 수확물을 가득 싣고 마을 행진 맨 앞에서 출발해요! 트랙터 지붕 위에는 까마귀 <b>까비</b>가 당당하게 앉아 있어요.</p><p>알고 보니 현관 앞 병뚜껑과 단추는 모두 까비가 가져온 <b>선물</b>이었어요. 할머니가 닭 모이를 나눠 준 게 고마웠던 거래요. 거기에 오래전 잃어버린 <b>할머니 반지</b>까지! 올해 추수 잔치의 주인공은 바로 까비예요. 🐦🚜</p>',
  titles: ['🏆 햇살 농장 으뜸 농부', '🐦 까비의 단짝', '🌱 새싹 농부', '🌾 농장 구경꾼'],
  items: {
    barnkey: { n: '창고 열쇠', e: '🗝️', d: '씨앗 창고(헛간) 문 열쇠예요.' },
    flashlight: { n: '빈 손전등', e: '🔦', d: '건전지가 없어서 켜지지 않아요.' },
    battery: { n: '건전지', e: '🔋', d: '손전등에 넣을 수 있을 것 같아요.' },
    torch: { n: '손전등', e: '🔦', d: '골라 놓으면 불이 켜져요. 어두운 곳을 비춰 봐요.' },
    brass: { n: '놋쇠 저울추', e: '✨', d: '햇빛에 비추면 금빛으로 반짝반짝!' },
    shears: { n: '수확 가위', e: '✂️', d: '잘 익은 열매를 똑똑 딸 수 있어요.' },
    harvest: { n: '수확 바구니', e: '🧺', d: '딸기와 수확물 꾸러미예요. 행진 수레에 실어요.' },
    tractorkey: { n: '트랙터 열쇠', e: '🔑', d: '빨간 트랙터 열쇠예요.' },
  },
  combos: [['flashlight', 'battery', 'torch', '손전등에 건전지를 끼웠어요! 이제 골라 놓으면 불이 켜져요. 🔦']],
  rooms: [room1, room2, room3],
};
