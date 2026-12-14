/* 5학년 「달빛 마법 학교의 시험」 (새 버전) — 방 3개 (물약 교실 ↔ 마법 온실 ↔ 달빛 종탑)
   보름달 뜨는 밤, 달빛 마법 학교 입학시험! 시험관은 보이지 않고 까만 고양이 한 마리만 졸졸 따라와요.
   “밤마다 ‘그림자 마녀’가 나타나 학생들의 마법을 훔쳐 간다”는 소문… 온실 유리벽에 커다란 그림자가 꿈틀!
   방 1 물약 교실(16 × 12 m, 높이 6 m, 둥실 떠다니는 촛불, 보글보글 가마솥, 물약 선반·선생님 책상)
     물약 선반(match 용질·용매·용액) → 유리 막대 · 가마솥 + 유리 막대(quiz 온도·물질마다 녹는 양) → 투명 물약
     선생님 책상(3/4 × 2/3 = 1/2) → 🟣 6 · 녹는 자물쇠 문 + 투명 물약
   방 2 마법 온실(20 × 14 m 유리 온실, 달빛, 빛나는 버섯, 거대한 화분, 반딧불이)
     버섯 화단 → 표본 슬라이드 · 현미경 + 슬라이드(match 균류·원생생물·세균) → ⚪ 1
     반전 ① 유리벽의 ‘그림자 마녀’ = 달빛을 따라 쑥쑥 자라는 마법 덩굴의 그림자 → 덩굴을 얻어요
     대칭 자물쇠 문(pick 선대칭 글자 ㅁ·ㅅ·ㅇ·ㅍ)
   방 3 달빛 종탑(지름 16 m, 높이 16 m 원통 탑, 큰 종, 벽난로, 둥근 달 창, 나선 계단)
     벽난로(match 전도·대류) → 짧은 줄 · 짧은 줄 + 덩굴 → 긴 종 줄 · 종 + 종 줄 → 🟠 9 · 종탑 문(🟠 🟣 ⚪ → 961)
     반전 ② 졸졸 따라다니던 까만 고양이 ‘까망이’가 바로 시험관 — 달빛 학교 교장 선생님!
     문 너머 발코니, 반짝이는 빛과 함께 교장 선생님으로 변신 → 빗자루를 타고 성 위를 한 바퀴, 등불과 불꽃놀이
   교과: 과학(용해와 용액, 다양한 생물, 열의 이동) · 수학(분수의 곱셈, 선대칭) */
import { flameAt, flameStep, TXT, label, screen, plane, sm, sprite, glowTex, noiseTex, person, skySphere, starSkyTex, moonSprite, fader, fadeTo, flatten, hitBox, modalOn, camApply, fireworks, fwStep, rr, setSeed } from '../engine/kit2.js?v=22';
const put = (p, o) => (p.add(o), o);

const SYM = [['m', 'ㅁ'], ['g', 'ㄱ'], ['s', 'ㅅ'], ['r', 'ㄹ'], ['o', 'ㅇ'], ['n', 'ㄴ'], ['p', 'ㅍ'], ['k', 'ㅋ']];
const stoneWall = (c, rep, a = '#4a4066', b = '#2e2846') => c.ctex(512, 512, (g, w, h) => { g.fillStyle = b; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.fillStyle = a; g.fillRect(x * 128 + (y % 2) * 64 + 4, y * 64 + 4, 120, 56); g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(x * 128 + (y % 2) * 64 + 4, y * 64 + 4, 120, 6); } }, rep);
const floorTex = (c, rep) => c.ctex(256, 256, (g, w) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#3a3050' : '#4c4268'; g.fillRect(x * 64, y * 64, 64, 64); } g.strokeStyle = '#ffd54f33'; g.lineWidth = 2; g.strokeRect(0, 0, w, w); }, rep);
function floatCandles(c, P, n, cx, cz, w, d, y0, y1) { const { THREE, M, cyl, at } = c; const arr = []; const fT = glowTex(c, '255,190,90'); for (let i = 0; i < n; i++) { const g = new THREE.Group(); g.add(at(cyl(.05, .05, .3, M(0xfff8e1, { r: .8 }), 8), 0, 0, 0)); const f = sprite(c, fT, .18, .7); f.position.y = .24; g.add(f); const fl = flameAt(c, g, 0, .14, 0, .07); const x = cx + (rr() - .5) * w, z = cz + (rr() - .5) * d, y = y0 + rr() * (y1 - y0); g.position.set(x, y, z); P.add(g); arr.push({ g, f, fl, x, y, z, o: rr() * 9 }); } for (let i = 0; i < 3; i++) { const L = new THREE.PointLight(0xffb35c, 5, 12, 1.4); L.position.set(cx + (i - 1) * w * .3, y1, cz); P.add(L); } return arr; }
function candleStep(arr, tt, cam) { arr.forEach(o => { o.g.position.y = o.y + Math.sin(tt * .8 + o.o) * .15; o.f.scale.setScalar(.18 * (1 + Math.sin(tt * 12 + o.o) * .12)); flameStep(o.fl, tt, cam); }); }
function blackCat(c) { const cm = c.MD ? c.MD('cat') : null; if (cm) { cm.traverse(o => { if (o.isMesh && o.material) { const n = o.material.name || ''; if (/catFur|catPatch/.test(n)) o.material.color.setHex(0x24212c); if (/catBow/.test(n)) { o.material.color.setHex(0xffd54f); if (o.material.emissive) { o.material.emissive.setHex(0x5a4000); } } if (/catEye/.test(n) && o.material.emissive) { o.material.color.setHex(0xc6ff7a); o.material.emissive.setHex(0x9ccc65); o.material.emissiveIntensity = .8; } if (/catPink/.test(n)) o.material.color.setHex(0x6a4a5a); } }); const g = new c.THREE.Group(); g.add(cm); const B = n => c.byName(cm, n) || new c.THREE.Group(); return { g, head: B('cat_head'), tail: B('cat_tail') }; } const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const fur = M(0x1c1a22, { r: .8 }); const body = at(sph(.2, fur, 12), 0, .25, 0); body.scale.set(1, .9, 1.5); g.add(body); const head = new THREE.Group(); head.position.set(0, .48, .25); g.add(head); head.add(at(sph(.14, fur, 12), 0, 0, 0)); for (const k of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.06, .14, 6), fur); e.position.set(k * .08, .13, 0); e.rotation.z = -k * .25; head.add(e); const eye = sprite(c, glowTex(c, '200,255,120'), .07, 1); eye.position.set(k * .055, .02, .13); head.add(eye); } const tail = new THREE.Group(); tail.position.set(0, .3, -.28); g.add(tail); const tl = at(cyl(.03, .025, .5, fur, 6), 0, .25, 0); tail.add(tl); tail.rotation.x = -.4; for (const [x, z] of [[-.08, .15], [.08, .15], [-.08, -.15], [.08, -.15]]) g.add(at(cyl(.03, .03, .2, fur, 6), x, .1, z)); const bell = at(sph(.035, M(0xffd54f, { e: 0x5a4000, ei: .6 }), 8), 0, .36, .34); g.add(bell); return { g, head, tail }; }
function catStep(C, tt) { C.tail.rotation.z = Math.sin(tt * 2) * .5; C.head.rotation.y = Math.sin(tt * .7) * .5; }
function moonWindow(c, P, x, y, z, ry, s) { const { THREE, M } = c; const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; P.add(g); g.add(new THREE.Mesh(new THREE.CircleGeometry(s, 32), new THREE.MeshBasicMaterial({ color: 0x1a2a5a }))); const mn = moonSprite(c, s * 1.2); mn.position.set(s * .3, s * .25, .05); g.add(mn); const ring = new THREE.Mesh(new THREE.TorusGeometry(s, .12, 8, 32), M(0x8d6e63)); g.add(ring); for (let i = 0; i < 2; i++) { const bar = new THREE.Mesh(new THREE.BoxGeometry(.08, s * 2, .08), M(0x8d6e63)); bar.rotation.z = i * Math.PI / 2; g.add(bar); } return g; }
function castle(c, P) { const { THREE, M, cyl, box, at } = c; const g = new THREE.Group(); P.add(g); const sM = M(0x8a7cb0, { r: 1 }), rM = M(0x3949ab, { r: .9 }); [[-22, -18, 3, 22], [18, -24, 3.5, 26], [-30, 10, 2.5, 18], [26, 14, 3, 20], [0, -36, 4, 30], [-10, 28, 2.5, 16]].forEach(([x, z, r2, h]) => { g.add(at(cyl(r2, r2 * 1.1, h, sM, 16), x, h / 2 - 14, z)); const cone = new THREE.Mesh(new THREE.ConeGeometry(r2 * 1.3, r2 * 2.4, 16), rM); cone.position.set(x, h - 14 + r2 * 1.2, z); g.add(cone); const wl = sprite(c, glowTex(c, '255,210,120'), 1.4, .9); wl.position.set(x, h - 16, z + r2 + .1); g.add(wl); }); g.add(at(box(70, 10, 70, M(0x2e2846, { r: 1 })), 0, -19, 0)); return g; }

/* ===================== 방 1: 물약 교실 ===================== */
const CX = 0, CZ = -.8;
const room1 = {
  id: 'potion', name: '물약 교실',
  bounds: { type: 'rect', hw: 7.6, hd: 5.6 },
  start: { x: 0, z: 4.4, yaw: 0 }, backStart: { x: 5.6, z: -4.2, yaw: Math.PI },
  bg: 0x120e1c, exposure: 1.2, models: ['cat', 'flame'], decoys: ['books', 'cat', 'board'],
  sparkY: { rack: 2.4, cauldron: 1.6, desk: 1.4, door: 3.0, books: 2.6, cat: 1.6, board: 2.8 },
  intro: '🧪 <b>물약 교실</b><br>보름달이 뜬 밤, 달빛 마법 학교 입학시험! 둥실둥실 촛불 사이로 <b>까만 고양이</b>가 나를 빤히 쳐다봐요. 교실 문은 <b>투명 물약</b>을 부어야 녹아 열린대요.',
  hints: ['<b>물약 선반</b>에서 유리 막대를 얻고, 유리 막대를 골라 <b>가마솥</b>에 써요. <b>선생님 책상</b>의 분수 문제도 풀어요.', '용질은 녹는 물질, 용매는 녹이는 물질, 용액은 녹아서 골고루 섞인 물이에요. 분수의 곱셈은 분자끼리, 분모끼리 곱해요.', '소금 = 용질, 물 = 용매, 소금물 = 용액. 백반은 물의 온도를 높이면 더 녹아요. 3/4 × 2/3 = <b>1/2</b>. 투명 물약을 골라 문에 부어요.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(5701);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 6;
    P.add(new THREE.HemisphereLight(0xb8a8ff, 0x1a1428, .45)); P.add(new THREE.AmbientLight(0x3a3060, .35));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), M(0xffffff, { r: .8, map: floorTex(c, [6, 4]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .95, map: stoneWall(c, [4, 1.5]) });
    S.add(plane(c, 16, H, wM, 0, H / 2, -6, 0)); S.add(plane(c, 16, H, wM, 0, H / 2, 6, Math.PI)); S.add(plane(c, 12, H, wM, -8, H / 2, 0, Math.PI / 2)); S.add(plane(c, 12, H, wM, 8, H / 2, 0, -Math.PI / 2));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), M(0x1e1830, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce); for (let x = -6; x <= 6; x += 3) S.add(at(box(.3, .4, 12, M(0x4e342e)), x, H - .2, 0));
    moonWindow(c, S, 0, 3.6, -5.95, 0, 1.4); moonWindow(c, S, -7.95, 3.6, -2, Math.PI / 2, 1.0); moonWindow(c, S, 7.95, 3.6, 2, -Math.PI / 2, 1.0);
    r.cand = floatCandles(c, P, 22, 0, 0, 13, 9, 3.6, 5.2);
    /* 가마솥(가운데) */
    const cg = new THREE.Group(); cg.position.set(CX, 0, CZ); P.add(cg); const pot = new THREE.Mesh(new THREE.SphereGeometry(1.0, 24, 16, 0, Math.PI * 2, Math.PI * .35, Math.PI * .65), M(0x222228, { r: .5, side: THREE.DoubleSide })); pot.position.y = 1.0; cg.add(pot); put(cg, at(new THREE.Mesh(new THREE.TorusGeometry(.92, .08, 8, 28), M(0x333340)), 0, 1.45, 0)).rotation.x = Math.PI / 2; for (let i = 0; i < 3; i++) { const lg = at(cyl(.06, .08, .6, M(0x222228), 6), Math.cos(i * 2.1) * .7, .3, Math.sin(i * 2.1) * .7); cg.add(lg); }
    r.liquid = new THREE.Mesh(new THREE.CircleGeometry(.88, 28), M(0x8d6e63, { e: 0x2a1a10, ei: .5, r: .3 })); r.liquid.rotation.x = -Math.PI / 2; r.liquid.position.y = 1.35; cg.add(r.liquid); r.fireL = new THREE.PointLight(0xff8a30, 4, 6, 1.5); r.fireL.position.set(CX, .2, CZ); P.add(r.fireL); r.cfl = []; for (let i = 0; i < 6; i++) { const an = i / 6 * Math.PI * 2; r.cfl.push(flameAt(c, P, CX + Math.cos(an) * .45, 0, CZ + Math.sin(an) * .45, .26 + (i % 2) * .08)); } r.flames = []; const flT = glowTex(c, '255,140,40'); for (let i = 0; i < 8; i++) { const s = sprite(c, flT, .4, .9); P.add(s); r.flames.push({ s, a: i / 8 * Math.PI * 2 }); }
    r.bub = []; const bT = glowTex(c, '220,220,255'); for (let i = 0; i < 16; i++) { const s = sprite(c, bT, .15, 0, false); P.add(s); r.bub.push({ s, o: rr(), x: (rr() - .5) * 1.2, z: (rr() - .5) * 1.2 }); }
    col(CX, CZ, 1.3); obj('cauldron', cg, [CX, CZ + 2.0], '커다란 가마솥', 2.2);
    /* 물약 선반(서쪽) */
    const rk = new THREE.Group(); rk.position.set(-7.5, 0, 2.4); rk.rotation.y = Math.PI / 2; P.add(rk); rk.add(at(box(3.0, 3.0, .6, M(0x4e342e)), 0, 1.5, 0)); const pc = [0xe040fb, 0x40c4ff, 0x69f0ae, 0xffd740, 0xff5252, 0x7c4dff]; for (let row = 0; row < 3; row++) { rk.add(at(box(2.8, .06, .5, M(0x3e2723)), 0, .8 + row * .8, .1)); for (let i = 0; i < 6; i++) { const b = at(sph(.13, M(pc[(i + row) % 6], { e: pc[(i + row) % 6], ei: .35, t: true, op: .85 }), 10), -1.1 + i * .44, 1.0 + row * .8, .15); rk.add(b); rk.add(at(cyl(.04, .05, .12, M(pc[(i + row) % 6], { e: pc[(i + row) % 6], ei: .35 }), 6), -1.1 + i * .44, 1.18 + row * .8, .15)); } } const rkl = label(c, 2.0, .3, '🧂 용질 · 💧 용매 · 🥤 용액', '#3e2723', '#ffd54f', 24); rkl.position.set(0, 3.15, .31); rk.add(rkl);
    col(-7.6, 2.4, 1.0); col(-7.6, 1.2, .7); col(-7.6, 3.6, .7); obj('rack', rk, [-6.2, 2.4], '물약 선반', 2.0);
    /* 선생님 책상(동쪽) */
    const dk = new THREE.Group(); dk.position.set(5.4, 0, 1.6); P.add(dk); dk.add(at(box(2.6, .12, 1.3, M(0x5d4037)), 0, .9, 0)); for (const [x, z] of [[-1.2, -.55], [1.2, -.55], [-1.2, .55], [1.2, .55]]) dk.add(at(cyl(.07, .09, .9, M(0x3e2723), 8), x, .45, z)); const sc = screen(c, .9, .6, 180, 120, (g, w, h) => { g.fillStyle = '#f3e5c0'; g.fillRect(0, 0, w, h); TXT(g, '3/4 × 2/3', w / 2, 44, 30, '#4e342e'); TXT(g, '숟가락?', w / 2, 90, 26, '#7b1fa2'); }); sc.rotation.x = -Math.PI / 2; sc.position.set(-.5, .97, 0); dk.add(sc); put(dk, at(cyl(.03, .02, .5, M(0x8d6e63), 6), .6, 1.05, .2)).rotation.z = 1.3; dk.add(at(sph(.04, M(0xffffff, { e: 0xffffff, ei: 1 }), 6), .85, 1.1, .2)); r.drw = new THREE.Group(); r.drw.position.set(.5, .72, .62); dk.add(r.drw); r.drw.add(at(box(.9, .2, .1, M(0x4e342e)), 0, 0, 0));
    col(5.4, 1.6, 1.3); col(4.4, 1.6, .7); col(6.4, 1.6, .7); obj('desk', dk, [5.4, 3.2], '선생님 책상', 2.0);
    /* 책장·칠판·고양이 */
    const bs = new THREE.Group(); bs.position.set(-3.6, 0, -5.6); P.add(bs); bs.add(at(box(3.2, 4.0, .6, M(0x4e342e)), 0, 2.0, 0)); const bT2 = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#3e2723'; g.fillRect(0, 0, w, h); for (let row = 0; row < 4; row++) { let x = 4; while (x < w - 8) { const bw = 10 + rr() * 14; g.fillStyle = ['#6a1b9a', '#283593', '#2e7d32', '#ad1457', '#ef6c00', '#00838f'][Math.floor(rr() * 6)]; g.fillRect(x, row * 64 + 8, bw, 52); g.fillStyle = '#ffd54f88'; g.fillRect(x + 2, row * 64 + 16, bw - 4, 3); x += bw + 2; } } }); bs.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.0, 3.8), M(0xffffff, { map: bT2 })), 0, 2.0, .31)); col(-3.6, -5.6, 1.6); obj('books', bs, [-3.6, -4.2], '마법 책장', 2.0);
    const bd = screen(c, 3.6, 1.8, 480, 240, (g, w, h) => { g.fillStyle = '#1b3a2a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8d6e63'; g.lineWidth = 10; g.strokeRect(0, 0, w, h); TXT(g, '입학시험 규칙', w / 2, 40, 30, '#ffffff'); TXT(g, '1. 시험관은 늘 너를 지켜본다', w / 2, 100, 24, '#ffeb3b'); TXT(g, '2. 그림자를 두려워 말 것', w / 2, 145, 24, '#ffeb3b'); TXT(g, '3. 종이 울리면 문이 열린다', w / 2, 190, 24, '#ffeb3b'); }); bd.position.set(3.4, 3.4, -5.95); P.add(bd); const bdH = new THREE.Group(); bdH.position.set(3.4, 0, -5.8); P.add(bdH); put(bdH, hitBox(c, 3.6, 2, .3)).position.y = 3.4; obj('board', bdH, [3.4, -4.4], '칠판', 2.4);
    r.cat = blackCat(c); r.cat.g.position.set(-3.0, 4.0, -5.2); r.cat.g.rotation.y = .3; P.add(r.cat.g); const catH = new THREE.Group(); catH.position.set(-3.0, 0, -5.0); P.add(catH); put(catH, hitBox(c, .8, .8, .8)).position.y = 4.3; obj('cat', catH, [-3.0, -3.8], '까만 고양이', 2.6);
    /* 녹는 자물쇠 문(동쪽 북) */
    r.dg = new THREE.Group(); r.dg.position.set(7.95, 0, -3.6); r.dg.rotation.y = -Math.PI / 2; P.add(r.dg); const arch = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, .2, 20, 1, false, 0, Math.PI), M(0x3e2723)); arch.rotation.z = Math.PI / 2; arch.rotation.y = Math.PI / 2; arch.position.y = 3.0; r.dg.add(arch); r.dg.add(at(box(2.4, 3.0, .2, M(0x3e2723)), 0, 1.5, 0)); r.dl = new THREE.Group(); r.dg.add(r.dl); r.dl.add(at(box(2.0, 2.9, .1, M(0x6d4c41, { r: .8 })), 0, 1.45, .1)); r.lockM = M(0x9e9e9e, { e: 0x7c4dff, ei: .3 }); r.lk = at(box(.4, .5, .15, r.lockM), .6, 1.4, .2); r.dl.add(r.lk); const ldl = label(c, 1.8, .34, '🌿 마법 온실', '#3e2723', '#b9f6ca', 28); ldl.position.set(0, 4.4, .12); r.dg.add(ldl);
    obj('door', r.dg, [6.4, -3.6], '녹는 자물쇠 문', 2.2);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    books(a) { a.toast('『주문 외우기 1권』, 『고양이와 친해지는 법』… 재미있지만 지금 시험과는 상관없어 보여요.', 2000); },
    board(a) { a.done('board'); a.look('📋 입학시험 규칙', '<div class="paper">1. 시험관은 늘 너를 지켜본다.<br>2. 그림자를 두려워 말 것.<br>3. 종이 울리면 문이 열린다.</div><p class="small">시험관은 어디 있을까요? 아무도 없는데…</p>'); },
    cat(a) { a.done('cat'); a.toast('까만 고양이가 금방울을 딸랑, 꼬리를 살랑. “야옹.” 목걸이에 <b>‘까망이’</b>라고 적혀 있어요. 어쩐지 시험지를 들여다보는 눈빛이에요.', 2600); },
    rack(a, sel) {
      if (a.flag('rack')) { a.toast('물약 병에 이름표가 가지런히 붙어 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '🧪 물약 선반', intro: '<div class="paper">“소금을 물에 녹여 소금물을 만들었다. 각각의 이름표를 붙여라.”</div>', left: ['🧂 소금 (녹는 물질)', '💧 물 (녹이는 물질)', '🥤 소금물 (녹아서 섞인 물)'], right: ['용매', '용액', '용질'], answer: [2, 0, 1],
        ok: '선반 서랍이 열렸어요! 유리 막대가 있어요.', onSolve: () => { a.setFlag('rack'); a.done('rack'); a.give('rod', '물약을 저을 수 있어요.'); } });
    },
    cauldron(a, sel) {
      if (a.flag('cauldron')) { a.toast('가마솥 물약이 맑고 투명해요.', 1200); return; }
      if (sel !== 'rod') { if (sel) { a.wrongItem(); return; } a.look('🍲 커다란 가마솥', '<p>가마솥 물에 <b>백반 가루</b>를 넣었는데 뿌옇기만 해요. 휘휘 저을 도구가 없어요.</p>'); return; }
      a.lock({ type: 'quiz', title: '🍲 투명 물약 만들기', intro: '<p>유리 막대로 열심히 저었는데도 바닥에 백반 가루가 조금 남았어요.</p>', qs: [['남은 백반을 더 녹이려면 어떻게 할까요?', ['물을 차갑게 식힌다', '물의 온도를 높인다', '백반을 더 넣는다'], 1], ['물의 양과 온도가 같을 때, 물질마다 녹는 양은?', ['모두 같다', '물질마다 다르다', '녹는 물질은 없다'], 1]],
        ok: '불을 세게 하자 가루가 다 녹아 투명한 물약이 되었어요!', onSolve: () => { a.setFlag('cauldron'); a.done('cauldron'); a.take('rod'); a.give('potion', '맑고 투명한 물약이에요.'); } });
    },
    desk(a, sel) {
      if (a.flag('desk')) { a.toast('서랍은 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'text', title: '📜 선생님 책상', intro: '<div class="paper">“마법 가루 <b>3/4 숟가락</b>의 <b>2/3</b>만큼을 넣어라.” 넣어야 하는 양은 몇 숟가락일까요? (예: 1/3)</div>', placeholder: '분수로 (예: 1/3)', max: 7, answer: ['1/2', '2/4', '6/12'], wrong: v => (String(v).replace(/\s/g, '') === '5/7' ? '분자끼리, 분모끼리 더하지 말고 곱해요!' : null),
        ok: '서랍이 열렸어요! 보라 보석이 반짝여요.', onSolve: () => { a.setFlag('desk'); a.done('desk'); a.give('gem1', '보석 뒷면에 숫자 <b>6</b>이 있어요.'); } });
    },
    door(a, sel) {
      if (a.flag('door1')) { a.toast('마법 온실로 가요.', 900); setTimeout(() => a.goRoom(1), 400); return; }
      if (sel !== 'potion') { if (sel) { a.wrongItem(); return; } a.toast(a.has('potion') ? '🧪 투명 물약을 골라 문 자물쇠에 부어 봐요!' : '자물쇠에 “투명 물약을 부으시오”라고 새겨져 있어요.', 2600); return; }
      a.take('potion'); a.setFlag('door1'); a.done('door'); a.good(); a.toast('물약을 붓자 자물쇠가 스르르 녹았어요! 까망이가 먼저 쪼르르 들어가요.', 2400); setTimeout(() => a.goRoom(1), 1800);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; candleStep(r.cand, tt, r.camR); catStep(r.cat, tt);
    const clear = a.flag('cauldron'); r.liquid.material.color.setHex(clear ? 0xb3e5fc : 0x8d6e63); r.liquid.material.emissive.setHex(clear ? 0x4fc3f7 : 0x2a1a10);
    r.flames.forEach(o => { o.s.position.set(CX + Math.cos(o.a + tt * .5) * .5, .15 + Math.abs(Math.sin(tt * 9 + o.a * 3)) * .15, CZ + Math.sin(o.a + tt * .5) * .5); o.s.scale.setScalar(.4 * (1 + Math.sin(tt * 11 + o.a) * .2)); }); r.fireL.intensity = 4 + Math.sin(tt * 13) * 1; r.cfl.forEach(f => flameStep(f, tt, r.camR));
    r.bub.forEach(o => { const q = (tt * .6 + o.o) % 1; o.s.position.set(CX + o.x * (1 - q * .3), 1.4 + q * 1.4, CZ + o.z * (1 - q * .3)); o.s.material.opacity = .6 * (1 - q); o.s.scale.setScalar(.12 + q * .3); });
    if (a.flag('desk')) r.drw.position.z = Math.min(.95, r.drw.position.z + dt);
    if (a.flag('door1')) { if (r.dT === undefined) r.dT = 0; r.dT += dt; r.lk.scale.y = Math.max(.01, 1 - r.dT); r.lockM.emissiveIntensity = 1.5; r.dl.rotation.y = -1.4 * sm(r.dT, .8, 2); r.dl.position.x = -sm(r.dT, .8, 2) * .4; }
  },
};

/* ===================== 방 2: 마법 온실 ===================== */
const room2 = {
  id: 'green', far: 600, name: '마법 온실',
  bounds: { type: 'rect', hw: 9.6, hd: 6.6 },
  start: { x: -7.6, z: 5.0, yaw: -.7 }, backStart: { x: -7.6, z: 5.0, yaw: -.7 },
  bg: 0x0c1428, exposure: 1.2, models: ['cat', 'flame'], decoys: ['flower', 'fountain'],
  sparkY: { shadow: 3.4, pots: 2.6, bed: 1.0, micro: 1.8, door: 3.0, back: 2.6, flower: 1.6, fountain: 1.4 },
  intro: '🌿 <b>마법 온실</b><br>달빛이 쏟아지는 유리 온실! 버섯이 빛나고 반딧불이가 날아요. 그런데 동쪽 유리벽에 <b>커다란 그림자</b>가 꿈틀꿈틀… 설마 <b>그림자 마녀</b>?',
  hints: ['<b>버섯 화단</b>에서 표본 슬라이드를 챙겨 <b>현미경</b>에 써요. 유리벽의 <b>그림자</b>도 용기 내어 살펴봐요.', '곰팡이·버섯은 균류, 짚신벌레·해캄은 원생생물, 대장균은 세균이에요. 대칭 문은 한 직선으로 접어 완전히 겹치는 글자를 모두 골라요.', '현미경: 균류·원생생물·세균. 대칭 문: <b>ㅁ · ㅅ · ㅇ · ㅍ</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(5801);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 7;
    P.add(new THREE.HemisphereLight(0xa8c4ff, 0x1a2a1a, .6)); const ml = new THREE.DirectionalLight(0xcfe0ff, .7); ml.position.set(-10, 20, -6); P.add(ml); P.add(new THREE.AmbientLight(0x30406a, .35));
    P.add(skySphere(c, starSkyTex(c, 5801), 200)); const mn = moonSprite(c, 16); mn.position.set(-60, 60, -110); P.add(mn);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 14), M(0xffffff, { r: 1, map: noiseTex(c, [6, 4], [70, 90, 60], 18, 2200, 3) })); fl.rotation.x = -Math.PI / 2; S.add(fl); const path = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 14), M(0xffffff, { r: .9, map: floorTex(c, [1, 5]) })); path.rotation.x = -Math.PI / 2; path.position.y = .01; S.add(path);
    const gM = M(0xbfe3f5, { t: true, op: .12, r: .05, side: THREE.DoubleSide }), fM = M(0x2e4a3a, { r: .6 });
    for (const [w, x, z, ry] of [[20, 0, -7, 0], [20, 0, 7, Math.PI], [14, -10, 0, Math.PI / 2], [14, 10, 0, -Math.PI / 2]]) { S.add(plane(c, w, H, gM, x, H / 2, z, ry)); }
    for (let x = -10; x <= 10; x += 2.5) { S.add(at(box(.12, H, .12, fM), x, H / 2, -7)); S.add(at(box(.12, H, .12, fM), x, H / 2, 7)); } for (let z = -7; z <= 7; z += 2.33) { S.add(at(box(.12, H, .12, fM), -10, H / 2, z)); S.add(at(box(.12, H, .12, fM), 10, H / 2, z)); }
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 20, 20, 1, true, 0, Math.PI), gM); roof.rotation.z = Math.PI / 2; roof.scale.set(1, 1, 1); roof.position.y = H; S.add(roof); for (let i = 0; i <= 8; i++) { const a2 = i / 8 * Math.PI; const rib = new THREE.Mesh(new THREE.TorusGeometry(7, .08, 6, 20, Math.PI), fM); rib.rotation.y = Math.PI / 2; rib.position.set(-10 + i * 2.5, H, 0); S.add(rib); }
    for (let i = 0; i < 14; i++) { const x = (rr() < .5 ? -1 : 1) * (2.4 + rr() * 6.5), z = -6 + rr() * 12; if (Math.abs(x) > 8.6 && z > 3) continue; const lf = new THREE.Mesh(new THREE.ConeGeometry(.4 + rr() * .4, 1.4 + rr() * 1.6, 6), M([0x2e7d32, 0x388e3c, 0x1b5e20][i % 3], { r: .9 })); lf.position.set(x, .7, z); S.add(lf); }
    r.fly = []; const fT = glowTex(c, '200,255,120'); for (let i = 0; i < 30; i++) { const s = sprite(c, fT, .18, .9); P.add(s); r.fly.push({ s, x: (rr() - .5) * 18, z: (rr() - .5) * 12, y: .8 + rr() * 3, o: rr() * 9 }); }
    /* 빛나는 버섯 화단(서쪽 북) */
    const bed = new THREE.Group(); bed.position.set(-6.4, 0, -4.4); P.add(bed); bed.add(at(box(4.0, .4, 2.0, M(0x5d4037)), 0, .2, 0)); const mc = [0xff4081, 0x40c4ff, 0xffd740, 0x69f0ae, 0xe040fb]; for (let i = 0; i < 12; i++) { const x = -1.7 + rr() * 3.4, z = -.8 + rr() * 1.6, h = .2 + rr() * .5; bed.add(at(cyl(.05, .06, h, M(0xfff8e1), 6), x, .4 + h / 2, z)); const cap = new THREE.Mesh(new THREE.SphereGeometry(.15 + rr() * .15, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(mc[i % 5], { e: mc[i % 5], ei: .7 })); cap.position.set(x, .4 + h, z); bed.add(cap); } const bl = new THREE.PointLight(0xe040fb, 4, 6, 1.5); bl.position.set(-6.4, 1.2, -4.4); P.add(bl); r.slideM = at(box(.3, .02, .12, M(0xe1f5fe, { e: 0x80d8ff, ei: .5 })), 1.6, .42, .8); bed.add(r.slideM);
    col(-6.4, -4.4, 1.2); col(-7.8, -4.4, .8); col(-5.0, -4.4, .8); obj('bed', bed, [-6.4, -2.8], '빛나는 버섯 화단', 2.0);
    /* 현미경 탁자(가운데 서쪽) */
    const mt = new THREE.Group(); mt.position.set(-3.6, 0, 1.6); P.add(mt); mt.add(at(box(1.6, .1, 1.0, M(0xeceff1)), 0, .9, 0)); for (const [x, z] of [[-.7, -.4], [.7, -.4], [-.7, .4], [.7, .4]]) mt.add(at(box(.07, .9, .07, M(0x90a4ae)), x, .45, z)); const ms = new THREE.Group(); ms.position.y = .95; mt.add(ms); ms.add(at(box(.4, .06, .35, M(0x263238)), 0, .03, 0)); ms.add(at(box(.08, .5, .08, M(0x37474f)), 0, .3, -.12)); const tube = at(cyl(.05, .06, .35, M(0x455a64), 10), 0, .5, 0); tube.rotation.x = .4; ms.add(tube); ms.add(at(box(.24, .03, .2, M(0xb0bec5)), 0, .18, .02)); r.slideOn = at(box(.22, .015, .08, M(0xe1f5fe, { e: 0x80d8ff, ei: .5 })), 0, .2, .02); r.slideOn.visible = false; ms.add(r.slideOn);
    col(-3.6, 1.6, .9); obj('micro', mt, [-3.6, 3.0], '현미경', 2.0);
    /* 거대 화분 + 마법 덩굴(동쪽) — 그림자의 정체 */
    const pt = new THREE.Group(); pt.position.set(7.6, 0, -1.0); P.add(pt); pt.add(at(cyl(1.1, .85, 1.2, M(0x8d5a3a, { r: .9 }), 20), 0, .6, 0)); pt.add(at(cyl(1.0, 1.0, .1, M(0x4e342e), 20), 0, 1.18, 0)); r.vine = new THREE.Group(); r.vine.position.y = 1.2; pt.add(r.vine); r.vseg = []; let prev = r.vine; for (let i = 0; i < 9; i++) { const sg = new THREE.Group(); sg.position.y = i ? .55 : 0; prev.add(sg); sg.add(at(cyl(.07, .09, .6, M(0x43a047, { r: .8 }), 6), 0, .3, 0)); const lf = new THREE.Mesh(new THREE.SphereGeometry(.16, 8, 6), M(0x66bb6a, { r: .8 })); lf.scale.set(1.6, .3, 1); lf.position.set(i % 2 ? .2 : -.2, .35, 0); sg.add(lf); r.vseg.push(sg); prev = sg; } const fw = at(sph(.2, M(0xffeb3b, { e: 0xffc107, ei: 1 }), 10), 0, .6, 0); prev.add(fw);
    col(7.6, -1.0, 1.3); obj('pots', pt, [6.0, -1.0], '거대한 마법 화분', 2.2);
    r.shadow = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ map: c.ctex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(10,10,20,.85)'; g.beginPath(); g.moveTo(128, 256); g.bezierCurveTo(90, 180, 170, 140, 120, 80); g.bezierCurveTo(100, 50, 150, 20, 140, 0); g.lineTo(160, 0); g.bezierCurveTo(175, 30, 125, 55, 145, 85); g.bezierCurveTo(195, 145, 115, 185, 148, 256); g.fill(); for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(100 + (i % 2) * 70, 230 - i * 30, 30, 12, (i % 2 ? -.5 : .5), 0, 7); g.fill(); } g.beginPath(); g.arc(150, 8, 22, 0, 7); g.fill(); }), transparent: true, depthWrite: false })); r.shadow.position.set(9.93, 3.4, -1.0); r.shadow.rotation.y = -Math.PI / 2; P.add(r.shadow); const shH = new THREE.Group(); shH.position.set(9.8, 0, -1.0); P.add(shH); put(shH, hitBox(c, .3, 5, 4)).position.y = 3; obj('shadow', shH, [8.4, 1.4], '유리벽의 그림자', 2.6);
    /* 꽃·분수 */
    const fo = new THREE.Group(); fo.position.set(1.6, 0, -2.6); P.add(fo); fo.add(at(cyl(1.3, 1.4, .5, M(0x9e9eb0, { r: .8 }), 20), 0, .25, 0)); fo.add(at(cyl(1.15, 1.15, .05, M(0x4fc3f7, { t: true, op: .7, e: 0x0288d1, ei: .3 }), 20), 0, .48, 0)); fo.add(at(cyl(.15, .2, 1.4, M(0x9e9eb0), 10), 0, 1.0, 0)); r.drops = []; const dT = glowTex(c, '160,220,255'); for (let i = 0; i < 12; i++) { const s = sprite(c, dT, .12, .8, false); P.add(s); r.drops.push({ s, a: i / 12 * Math.PI * 2 }); } col(1.6, -2.6, 1.5); obj('fountain', fo, [1.6, -.6], '달빛 분수', 2.0);
    const flw = new THREE.Group(); flw.position.set(3.6, 0, 4.4); P.add(flw); for (let i = 0; i < 9; i++) { const x = (i % 3) * .5, z = Math.floor(i / 3) * .5; flw.add(at(cyl(.02, .02, .6, M(0x43a047), 4), x, .3, z)); flw.add(at(sph(.1, M([0xff4081, 0xffeb3b, 0xe040fb][i % 3], { e: [0xff4081, 0xffeb3b, 0xe040fb][i % 3], ei: .4 }), 8), x, .65, z)); } col(4.1, 4.9, .9); obj('flower', flw, [4.1, 3.4], '노래하는 꽃', 1.8);
    r.cat = blackCat(c); r.cat.g.position.set(-1.2, 0, 5.0); P.add(r.cat.g);
    /* 대칭 자물쇠 문(북쪽 가운데) */
    r.dg = new THREE.Group(); r.dg.position.set(0, 0, -6.95); P.add(r.dg); r.dg.add(at(box(3.0, 3.6, .25, M(0x2e4a3a)), 0, 1.8, 0)); r.dl = new THREE.Group(); r.dg.add(r.dl); r.dl.add(at(box(2.4, 3.2, .1, M(0x6d4c41, { r: .8 })), 0, 1.6, .15)); const syl = label(c, 1.8, .7, 'ㅁ ㄱ ㅅ ㄹ ㅇ ㄴ ㅍ ㅋ', '#4e342e', '#ffd54f', 40); syl.position.set(0, 2.0, .21); r.dl.add(syl); const dl = label(c, 1.8, .34, '🔔 달빛 종탑', '#2e4a3a', '#ffd54f', 28); dl.position.set(0, 3.9, .14); r.dg.add(dl); obj('door', r.dg, [0, -5.4], '대칭 자물쇠 문', 2.4);
    const bk = new THREE.Group(); bk.position.set(-9.95, 0, 5.0); bk.rotation.y = Math.PI / 2; P.add(bk); bk.add(at(box(2.0, 3.0, .15, M(0x6d4c41)), 0, 1.5, 0)); const bkl = label(c, 1.4, .3, '물약 교실', '#3e2723', '#ffd54f', 26); bkl.position.set(0, 3.2, .1); bk.add(bkl); obj('back', bk, [-8.4, 5.0], '물약 교실로 가는 문', 2.0);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { a.toast('물약 교실로 가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    flower(a) { a.toast('꽃잎을 건드리니 “라라라~” 작은 노랫소리가 나요!', 1600); },
    fountain(a) { a.toast('달빛을 담은 분수예요. 물방울이 은빛으로 반짝여요.', 1600); },
    shadow(a) {
      if (a.flag('vineGot')) { a.toast('그림자 마녀의 정체는 마법 덩굴이었어요. 덩굴이 고개를 끄덕여요.', 1800); return; }
      a.done('shadow'); a.look('👤 유리벽의 그림자', '<div class="paper">유리벽에 비친 그림자가 꿈틀꿈틀 위로 뻗어 가요. 길쭉한 몸, 구불구불한 팔, 둥근 머리…<br>그런데 그림자는 <b>바깥</b>이 아니라 <b>안쪽</b>에서 비친 거예요. 달빛이 들어오는 쪽 반대편에 생겼어요. 그림자 바로 앞에는… <b>거대한 화분</b>!</div>', 'shadow');
    },
    pots(a, sel) {
      if (a.flag('vineGot')) { a.toast('덩굴이 잎을 살랑살랑 흔들어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.setFlag('vineGot'); a.done('pots'); const r = a.refsOf(1); if (r) r.vT = 0;
      setTimeout(() => a.look('🌿 그림자 마녀의 정체!', '<div class="paper" style="line-height:1.8">화분에 다가가자 덩굴이 스르르 몸을 숙이며 노란 꽃을 내밀어요. 덩굴이 움직이자 유리벽의 그림자도 똑같이 움직여요!<br>소문 속 <b>‘그림자 마녀’</b>는 달빛을 따라 밤마다 쑥쑥 자라는 <b>마법 덩굴의 그림자</b>였어요. 학생들 마법을 훔친 게 아니라, 길을 잃은 학생들에게 길을 알려 주던 착한 덩굴이래요.<br>덩굴이 자기 줄기 한 가닥을 툭 끊어 건네줘요. <i>“종탑에서 필요할 거야.”</i></div>', 'vine'), 1400); setTimeout(() => a.give('vine', '길고 튼튼한 덩굴이에요.'), 1800);
    },
    bed(a, sel) {
      if (a.flag('slide')) { a.toast('알록달록한 버섯들이 쑥쑥 자라고 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.setFlag('slide'); a.done('bed'); a.toast('버섯 화단 옆에서 <b>표본 슬라이드</b>를 챙겼어요. 현미경으로 볼 수 있겠어요!', 2600); setTimeout(() => a.give('slide', '현미경으로 관찰할 표본이에요.'), 300);
    },
    micro(a, sel) {
      if (a.flag('micro')) { a.toast('관찰 기록장이 완성되어 있어요.', 1200); return; }
      if (sel !== 'slide') { if (sel) { a.wrongItem(); return; } a.toast('현미경 받침이 비어 있어요. 관찰할 <b>표본</b>이 필요해요.', 2400); return; }
      a.lock({ type: 'match', title: '🔬 현미경 관찰', intro: '<p>슬라이드를 올리니 여러 생물이 보여요! 관찰 기록장에 무리를 짝지어 적어요.</p>', left: ['🍄 곰팡이·버섯', '🦠 짚신벌레·해캄', '🧫 대장균'], right: ['세균', '균류', '원생생물'], answer: [1, 2, 0],
        ok: '관찰 기록 완성! 현미경 서랍에서 하얀 보석이 나왔어요.', onSolve: () => { a.setFlag('micro'); a.done('micro'); a.take('slide'); a.give('gem2', '보석 뒷면에 숫자 <b>1</b>이 있어요.'); } });
    },
    door(a, sel) {
      if (a.flag('door2')) { a.toast('달빛 종탑으로 가요.', 900); setTimeout(() => a.goRoom(2), 400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '🚪 대칭 자물쇠 문', intro: '<div class="paper">“한 직선을 따라 접었을 때 <b>완전히 겹치는(선대칭인)</b> 글자만 모두 눌러라.”</div>', items: SYM.map(([k, n]) => ({ k, n: '', e: `<b style="font-size:34px;font-family:Jua">${n}</b>` })), need: ['m', 's', 'o', 'p'],
        ok: '문이 열렸어요! 달빛 종탑으로!', onSolve: () => { a.setFlag('door2'); a.done('door'); setTimeout(() => a.goRoom(2), 1300); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return;
    r.fly.forEach(o => o.s.position.set(o.x + Math.sin(tt * .5 + o.o) * .8, o.y + Math.sin(tt * .9 + o.o) * .4, o.z + Math.cos(tt * .4 + o.o) * .8)); r.fly.forEach((o, i) => o.s.material.opacity = .5 + .5 * Math.sin(tt * 3 + o.o));
    r.drops.forEach(o => { const q = (tt * .9 + o.a) % 1; o.s.position.set(1.6 + Math.cos(o.a) * q * .9, 1.7 + q * .6 - q * q * 1.5, -2.6 + Math.sin(o.a) * q * .9); });
    const got = a.flag('vineGot'); if (got && r.vT === undefined) r.vT = 9; if (r.vT !== undefined) r.vT += dt; const bow = got ? sm(r.vT, 0, 1.2) * (1 - sm(r.vT, 2.5, 4)) : 0;
    r.vseg.forEach((s, i) => { s.rotation.z = Math.sin(tt * .8 + i * .5) * .08 + bow * .22; s.rotation.x = Math.sin(tt * .6 + i * .4) * .05; }); r.shadow.scale.set(1 + Math.sin(tt * .8) * .03 + bow * .2, 1 + Math.sin(tt * .5) * .04, 1); r.shadow.rotation.z = -bow * .4 + Math.sin(tt * .8) * .03;
    r.slideM.visible = !a.flag('slide'); r.slideOn.visible = a.flag('micro');
    catStep(r.cat, tt); const ca = tt * .25; r.cat.g.position.set(-1.5 + Math.cos(ca) * .6, 0, 4.2 + Math.sin(ca) * .4); r.cat.g.rotation.y = -ca + Math.PI;
    if (a.flag('door2')) { if (r.dT === undefined) r.dT = 0; r.dT += dt; r.dl.position.y = -3.4 * sm(r.dT, 0, 1.4); }
  },
};

/* ===================== 방 3: 달빛 종탑 ===================== */
const TR = 8;
const room3 = {
  id: 'tower', far: 600, name: '달빛 종탑',
  bounds: { type: 'circle', r: 7.2 },
  start: { x: 0, z: 6.0, yaw: 0 },
  bg: 0x0e0a18, exposure: 1.2, models: ['cat', 'flame'], decoys: ['window', 'stairs', 'portraits'],
  sparkY: { fire: 1.6, bell: 2.6, door: 3.0, window: 4.2, stairs: 2.0, portraits: 3.0, back: 2.6 },
  intro: '🔔 <b>달빛 종탑</b><br>높이가 아득한 둥근 탑! 꼭대기에 <b>커다란 종</b>이 매달려 있어요. 까망이가 종탑 문 앞에 앉아 꼬리를 살랑. 마지막 시험이에요!',
  hints: ['<b>벽난로</b>의 열 이동 시험을 풀면 줄이 나와요. 종을 울리기에 줄이 짧다면 온실에서 얻은 것과 <b>이어 봐요</b>.', '전도는 고체를 따라, 대류는 액체·기체가 직접 움직이며 열을 옮겨요. 짧은 줄과 덩굴을 소지품에서 차례로 눌러 합친 뒤 종에 써요.', '프라이팬 손잡이 = 전도, 데워진 공기·냄비 물 = 대류. 종탑 문: 🟠 9 · 🟣 6 · ⚪ 1 → <b>961</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(5901);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 16;
    P.add(new THREE.HemisphereLight(0xb8a8ff, 0x1a1428, .45)); P.add(new THREE.AmbientLight(0x3a3060, .35));
    const fl = new THREE.Mesh(new THREE.CircleGeometry(TR, 40), M(0xffffff, { r: .8, map: floorTex(c, [5, 5]) })); fl.rotation.x = -Math.PI / 2; S.add(fl); const star = label(c, 4, 4, '✦', '#00000000', '#ffd54f', 300); star.material.transparent = true; star.rotation.x = -Math.PI / 2; star.position.y = .02; S.add(star);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(TR, TR, H, 40, 1, true), M(0xffffff, { r: .95, map: stoneWall(c, [8, 4]), side: THREE.BackSide })); wall.position.y = H / 2; S.add(wall);
    const ce = new THREE.Mesh(new THREE.CircleGeometry(TR, 40), M(0x1e1830)); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    for (let i = 0; i < 18; i++) { const a2 = i / 18 * Math.PI * 2 + 2.0; const y = .5 + i * .62; const st = at(box(1.8, .18, .8, M(0x5d4037)), Math.cos(a2) * (TR - 1.0), y, Math.sin(a2) * (TR - 1.0)); st.rotation.y = -a2; S.add(st); }
    const stH = new THREE.Group(); stH.position.set(Math.cos(2.4) * (TR - 1.2), 0, Math.sin(2.4) * (TR - 1.2)); P.add(stH); put(stH, hitBox(c, 2, 2, 2)).position.y = 1; obj('stairs', stH, [Math.cos(2.4) * (TR - 2.6), Math.sin(2.4) * (TR - 2.6)], '나선 계단', 2.0);
    r.cand = floatCandles(c, P, 26, 0, 0, 10, 10, 3.5, 11);
    moonWindow(c, S, 0, 9.5, -TR + .05, 0, 2.2); const wH = new THREE.Group(); wH.position.set(0, 0, -TR + .3); P.add(wH); put(wH, hitBox(c, 4, 4, .3)).position.y = 9.5; obj('window', wH, [0, -4.4], '둥근 달 창', 2.6); const mb = new THREE.PointLight(0xcfe0ff, 6, 18, 1.2); mb.position.set(0, 9, -5); P.add(mb);
    /* 큰 종 */
    r.bell = new THREE.Group(); r.bell.position.set(0, 12.5, 0); P.add(r.bell); S.add(at(box(TR * 2, .5, .5, M(0x4e342e)), 0, 13.6, 0)); const bpts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; bpts.push(new THREE.Vector2(.5 + t * t * 1.4, -t * 2.6)); } r.bell.add(new THREE.Mesh(new THREE.LatheGeometry(bpts, 28), M(0xd4a73a, { e: 0x3a2800, ei: .5, r: .35, side: THREE.DoubleSide }))); r.bell.add(at(sph(.25, M(0x6d4c41), 10), 0, -2.6, 0)); r.bell.add(at(cyl(.15, .15, 1.0, M(0x4e342e), 8), 0, .5, 0));
    r.bRope = at(cyl(.04, .04, 3.6, M(0xc8a46a), 6), 0, -4.4, 0); r.bRope.visible = false; r.bell.add(r.bRope); r.shortRope = at(cyl(.04, .04, 1.2, M(0xc8a46a), 6), 0, -3.2, 0); r.bell.add(r.shortRope); r.shortRope.visible = false;
    const blH = new THREE.Group(); P.add(blH); put(blH, hitBox(c, 2, 9, 2)).position.y = 5; obj('bell', blH, [1.6, 1.6], '커다란 종', 2.6); col(0, 0, .5);
    /* 벽난로(서쪽) */
    const fp = new THREE.Group(); fp.position.set(-TR + .6, 0, 0); fp.rotation.y = Math.PI / 2; P.add(fp); fp.add(at(box(3.0, 2.6, 1.0, M(0x6d6070, { r: .9 })), 0, 1.3, 0)); fp.add(at(box(1.8, 1.4, 1.02, M(0x1a1010)), 0, .8, .01)); fp.add(at(box(3.4, .25, 1.2, M(0x4e342e)), 0, 2.7, .1)); fp.add(at(box(1.2, 5, .8, M(0x6d6070, { r: .9 })), 0, 5.4, -.1)); r.ff = []; const ffT = glowTex(c, '255,130,40'); for (let i = 0; i < 9; i++) { const s = sprite(c, ffT, .5, .9); P.add(s); r.ff.push({ s, o: rr(), x: (rr() - .5) * 1.2 }); } r.fireL = new THREE.PointLight(0xff8030, 8, 9, 1.4); r.fireL.position.set(-TR + 1.6, 1.0, 0); P.add(r.fireL); r.ffl = [[-TR + 1.5, -.4, .34], [-TR + 1.5, 0, .46], [-TR + 1.5, .4, .32]].map(([x, z, sc]) => flameAt(c, P, x, .15, z, sc)); r.ropeHang = at(cyl(.04, .04, 1.0, M(0xc8a46a), 6), 1.2, 2.3, .6); fp.add(r.ropeHang); r.ropeHang.visible = false;
    col(-TR + .9, 0, 1.6); obj('fire', fp, [-TR + 2.8, 0], '벽난로', 2.2);
    /* 초상화들 */
    const pr = new THREE.Group(); P.add(pr); [[.7, '#7b1fa2'], [1.1, '#1565c0'], [1.5, '#2e7d32']].forEach(([a2, col2], i) => { const pp = screen(c, 1.1, 1.4, 120, 160, (g, w, h) => { g.fillStyle = '#d4a73a'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1428'; g.fillRect(8, 8, w - 16, h - 16); g.fillStyle = col2; g.beginPath(); g.moveTo(60, 20); g.lineTo(30, 70); g.lineTo(90, 70); g.fill(); g.fillStyle = '#f2c79a'; g.beginPath(); g.arc(60, 88, 20, 0, 7); g.fill(); if (i === 1) { g.fillStyle = '#111'; g.beginPath(); g.arc(60, 140, 14, 0, 7); g.fill(); } }); const ang = -Math.PI / 2 + a2; pp.position.set(Math.cos(ang) * (TR - .05), 3.2, Math.sin(ang) * (TR - .05)); pp.lookAt(0, 3.2, 0); pr.add(pp); }); const prH = new THREE.Group(); prH.position.set(Math.cos(-Math.PI / 2 + 1.1) * (TR - .4), 0, Math.sin(-Math.PI / 2 + 1.1) * (TR - .4)); P.add(prH); put(prH, hitBox(c, 1.5, 2, 1.5)).position.y = 3.2; obj('portraits', prH, [Math.cos(-Math.PI / 2 + 1.1) * (TR - 2.2), Math.sin(-Math.PI / 2 + 1.1) * (TR - 2.2)], '역대 교장 초상화', 2.2);
    /* 종탑 문(동쪽) → 발코니 */
    r.dg = new THREE.Group(); r.dg.position.set(TR - .1, 0, 0); r.dg.rotation.y = -Math.PI / 2; P.add(r.dg); r.dg.add(at(box(2.8, 3.6, .3, M(0x3e2723)), 0, 1.8, 0)); const hole = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.3), new THREE.MeshBasicMaterial({ map: starSkyTex(c, 5903) })); hole.position.set(0, 1.65, -.2); hole.rotation.y = Math.PI; r.dg.add(hole); const hole2 = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.3), new THREE.MeshBasicMaterial({ map: starSkyTex(c, 5903) })); hole2.position.set(0, 1.65, .02); r.dg.add(hole2); r.dl = new THREE.Group(); r.dl.position.x = -1.1; r.dg.add(r.dl); r.dl.add(at(box(2.2, 3.3, .12, M(0x6d4c41, { r: .8 })), 1.1, 1.65, .16)); const gpl = label(c, 1.4, .42, '🟠 🟣 ⚪', '#3e2723', '#ffffff', 44); gpl.position.set(1.1, 2.2, .23); r.dl.add(gpl); obj('door', r.dg, [TR - 1.8, 0], '종탑 문', 2.2);
    const bk = new THREE.Group(); bk.position.set(0, 0, TR - .1); bk.rotation.y = Math.PI; P.add(bk); bk.add(at(box(2.0, 3.0, .2, M(0x6d4c41)), 0, 1.5, 0)); const bkl = label(c, 1.4, .3, '마법 온실', '#3e2723', '#b9f6ca', 26); bkl.position.set(0, 3.2, .12); bk.add(bkl); obj('back', bk, [0, TR - 1.6], '마법 온실로 가는 문', 2.0);
    /* 까망이 · 교장 선생님 */
    r.cat = blackCat(c); r.cat.g.position.set(TR - 1.6, 0, 1.4); r.cat.g.rotation.y = -Math.PI / 2 - .6; P.add(r.cat.g);
    r.head = person(c, { top: 0x311b92, bot: 0x1a1428, hair: 0xe0e0e0, grey: true, glasses: true, skirt: 0x311b92 }); r.head.g.visible = false; P.add(r.head.g); const hat = new THREE.Mesh(new THREE.ConeGeometry(.28, .7, 16), M(0x311b92)); hat.position.y = 1.95; r.head.g.add(hat); const brim = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .03, 20), M(0x311b92)); brim.position.y = 1.62; r.head.g.add(brim);
    r.spark = []; const spT = glowTex(c, '255,240,160'); for (let i = 0; i < 40; i++) { const s = sprite(c, spT, .2, 0); P.add(s); r.spark.push({ s, a: rr() * 6.28, y: rr() * 2, rad: .3 + rr() * .6 }); }
    /* 바깥: 성·달·등불·불꽃놀이(발코니 너머) */
    r.O = new THREE.Group(); P.add(r.O); r.O.add(skySphere(c, starSkyTex(c, 5902), 200)); const mn = moonSprite(c, 26); mn.position.set(60, 50, 80); r.O.add(mn); const cs = castle(c, r.O); r.moonL = new THREE.DirectionalLight(0xc8d4ff, 0); r.moonL.position.set(60, 50, 80); r.O.add(r.moonL); r.oHemi = new THREE.HemisphereLight(0x8090d0, 0x302848, 0); r.O.add(r.oHemi);
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(TR + .5, TR + .8, H + 14, 40, 1, true), M(0xffffff, { r: .95, map: stoneWall(c, [8, 5], '#5a4f7a', '#3a3256') })); outer.position.y = (H - 14) / 2; r.O.add(outer); const oRoof = new THREE.Mesh(new THREE.ConeGeometry(TR + 1.6, 9, 40), M(0x283593, { r: .8 })); oRoof.position.y = H + 4.5; r.O.add(oRoof); const bal = at(new THREE.Mesh(new THREE.CylinderGeometry(3, 3, .3, 24, 1, false, -Math.PI / 2, Math.PI), M(0x6d6070)), TR + .3, 0, 0); r.O.add(bal);
    r.lan = []; const lT = glowTex(c, '255,190,90'); for (let i = 0; i < 80; i++) { const s = sprite(c, lT, 1.3, 0); r.O.add(s); const la = rr() * 6.28, ld = 14 + rr() * 30; r.lan.push({ s, x: Math.cos(la) * ld, z: Math.sin(la) * ld, o: rr() }); }
    r.fw = fireworks(c); r.fw.g.position.set(0, -12, 0); r.fw.g.scale.setScalar(1.6); r.O.add(r.fw.g);
    r.broom = new THREE.Group(); r.broom.visible = false; P.add(r.broom); put(r.broom, at(cyl(.04, .05, 1.8, M(0x8d6e63), 6), 0, 0, 0)).rotation.x = Math.PI / 2; const bri = new THREE.Mesh(new THREE.ConeGeometry(.22, .6, 10), M(0xd4a73a)); bri.rotation.x = -Math.PI / 2; bri.position.z = 1.1; r.broom.add(bri);
    r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { if (a.flag('exit')) return; a.toast('마법 온실로 가요.', 900); setTimeout(() => a.goRoom(1), 400); },
    window(a) { a.toast('둥근 창문으로 보름달이 환하게 보여요. 달빛이 종을 비춰요.', 1600); },
    stairs(a) { a.toast('나선 계단은 종 위 다락까지 이어져요. 계단 중간이 무너져 올라갈 수 없어요.', 1800); },
    portraits(a) { a.done('portraits'); a.look('🖼️ 역대 교장 초상화', '<div class="paper">세 분의 교장 선생님 초상화가 걸려 있어요. 가운데 지금의 교장 선생님 초상화… 발치에 <b>까만 고양이</b>가 그려져 있어요! 그런데 교장 선생님 본인 얼굴은 반쯤 그림자에 가려져 있어요.</div>'); },
    fire(a, sel) {
      if (a.flag('fire')) { a.toast('벽난로 불꽃이 춤을 춰요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '🔥 벽난로의 시험', intro: '<div class="paper">“열이 이동하는 방법을 짝지어라. 고체에서는 <b>전도</b>, 액체와 기체에서는 <b>대류</b>로 이동한다.”</div>', left: ['🍳 프라이팬 손잡이까지 뜨거워진다', '🔥 난로 위의 데워진 공기가 위로 올라간다', '🍲 냄비 속 물이 위아래로 돌며 데워진다'], right: ['전도', '대류'], answer: [0, 1, 1],
        ok: '불꽃이 춤추더니 벽난로 위에서 짧은 줄이 내려왔어요!', onSolve: () => { a.setFlag('fire'); a.done('fire'); a.give('rope', '종에 매기엔 조금 짧아요.'); } });
    },
    bell(a, sel) {
      if (a.flag('bell')) { a.toast('댕— 댕— 종소리가 탑 안에 울려 퍼져요.', 1400); return; }
      if (sel === 'rope' || sel === 'vine') { a.toast('줄이 너무 짧아서 종까지 닿지 않아요. <b>더 길게</b> 만들 수 없을까요?', 2600); return; }
      if (sel !== 'bellrope') { if (sel) { a.wrongItem(); return; } a.toast('커다란 종이에요. 그런데 <b>종 줄</b>이 없어서 울릴 수가 없어요.', 2400); return; }
      a.take('bellrope'); a.setFlag('bell'); a.done('bell'); a.good(); const r = a.refsOf(2); if (r) r.bT = 0; a.toast('줄을 매달고 힘껏 당기자 댕— 댕— 종 안에서 주황 보석이 떨어졌어요! 까망이가 “야옹!” 하고 기지개를 켜요.', 3200); setTimeout(() => a.give('gem3', '보석 뒷면에 숫자 <b>9</b>가 있어요.'), 1200);
    },
    door(a, sel) {
      if (a.flag('exit')) return; if (sel) { a.wrongItem(); return; }
      const n = ['gem1', 'gem2', 'gem3'].filter(k => a.has(k)).length;
      a.lock({ type: 'number', title: '🚪 종탑 문', intro: `<div class="paper" style="text-align:center;font-size:32px">🟠 🟣 ⚪</div><p class="small">“보석 뒷면 숫자를 그림 순서대로.” · 가진 보석 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '961', wrong: v => (String(v).trim() === '619' ? '보석을 얻은 순서가 아니라 그림 순서예요: 🟠 🟣 ⚪' : null),
        ok: '딸깍! 종탑 문이 열리고 달빛이 쏟아져 들어와요…', onSolve: () => { a.setFlag('exit'); a.done('door'); const r = a.refsOf(2); if (r) r.eT = 0; } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2);
    candleStep(r.cand, tt, r.camR); r.ff.forEach(o => { const q = (tt * 1.2 + o.o) % 1; o.s.position.set(-TR + 1.5, .4 + q * 1.0, o.x); o.s.material.opacity = .9 * (1 - q); o.s.scale.setScalar(.6 * (1 - q * .5)); }); r.fireL.intensity = 8 + Math.sin(tt * 13) * 1.5; r.ffl.forEach(f => flameStep(f, tt, r.camR));
    r.ropeHang.visible = false; r.bRope.visible = a.flag('bell'); if (a.flag('bell')) { if (r.bT === undefined) r.bT = 9; r.bT += dt; r.bell.rotation.z = Math.sin(r.bT * 4) * .3 * Math.max(.15, 1 - r.bT / 6); if (live && r.bT < 4 && Math.floor(r.bT * 1.3) !== r.bk) { r.bk = Math.floor(r.bT * 1.3); a.beep(196, .9, 'triangle', .07); } } else r.bell.rotation.z = Math.sin(tt * .5) * .02;
    catStep(r.cat, tt);
    r.lan.forEach(o => { const q = (tt * .03 + o.o) % 1; o.s.position.set(o.x, -10 + q * 40, o.z); o.s.material.opacity = a.flag('exit') ? .9 * Math.min(1, (1 - q) * 3) * sm(r.eT || 0, 5, 7) : 0; });
    if (!a.flag('exit')) { camApply(r, a, null); return; }
    if (r.eT === undefined) r.eT = 0; r.eT += dt; const t = r.eT;
    r.dl.rotation.y = -1.6 * sm(t, 0, 1.6);
    /* 까망이가 발코니로 → 반짝 → 교장 선생님 */
    const cq = sm(t, 1.0, 3.0); r.cat.g.position.set(TR - 1.6 - cq * .4, 0, 1.4 - cq * 1.4); r.cat.g.rotation.y = -Math.PI / 2; r.cat.g.visible = t < 4.6; r.cat.g.scale.setScalar(1 + sm(t, 3.6, 4.6) * 2);
    r.spark.forEach(o => { const on = t > 3.4 && t < 6.5; o.s.material.opacity = on ? .9 * (1 - sm(t, 5.2, 6.5)) : 0; const sp = t * 3 + o.a; o.s.position.set(TR - 2.0 + Math.cos(sp) * o.rad * (1 + sm(t, 3.4, 5) * .6), o.y + sm(t, 3.4, 5) * .5, Math.sin(sp) * o.rad * (1 + sm(t, 3.4, 5) * .6)); });
    if (live && t > 3.5 && !r.b1) { r.b1 = 1; [880, 1175, 1568].forEach((f, i) => setTimeout(() => a.beep(f, .2, 'sine', .05), i * 120)); }
    r.head.g.visible = t > 4.4; r.head.g.position.set(TR - 2.0, 0, 0); r.head.g.rotation.y = -Math.PI / 2; r.head.arms[1].rotation.x = t > 5 ? -2.6 + Math.sin(tt * 3) * .2 : 0;
    if (t > 5.0 && !r.m1 && !modalOn()) { r.m1 = 1; a.look('🐈‍⬛ 반전! 시험관의 정체', '<div class="paper" style="line-height:1.8">반짝이는 빛 속에서 까망이가 점점 커지더니 — 보랏빛 망토의 <b>교장 선생님</b>이 나타났어요!<br><i>“놀랐니? 입학시험의 시험관은 처음부터 너와 함께 있었단다. 물약 교실에서도, 온실에서도, 바로 이 종탑에서도! 그림자를 두려워하지 않고, 배운 것을 차근차근 써먹는 모습… 아주 훌륭했어.”</i><br>교장 선생님이 지팡이로 빗자루 하나를 불러와요. <i>“자, 합격 기념 비행이다!”</i></div>', 'head'); }
    if (r.m1 && !modalOn() && r.mc === undefined) r.mc = t; const tc = r.mc !== undefined ? t - r.mc : 0;
    if (r.mc === undefined) { const u = sm(t, .2, 2.0); camApply(r, a, { x: (S.x ?? TR - 1.8) * (1 - u) + (TR - 5.2) * u, z: (S.z ?? 0) * (1 - u) + .4 * u, yaw: -Math.PI / 2 * u + (S.yaw ?? -Math.PI / 2) * (1 - u), pitch: -.02 }); return; }
    /* 빗자루 비행: 탑 바깥을 크게 돌아요 */
    const fq = sm(tc, .5, 12); const ang = -fq * Math.PI * 1.4; const rad = 13 + fq * 8; const fx = Math.cos(ang) * rad + 2, fz = Math.sin(ang) * rad, fy = 2 + Math.sin(fq * Math.PI) * 14 + fq * 4;
    r.broom.visible = true; r.broom.position.set(fx, fy - .6 + (tc < .5 ? 0 : 0), fz); r.broom.rotation.y = Math.atan2(-Math.sin(ang), Math.cos(ang)) * 0 - ang - Math.PI; r.broom.rotation.z = .15;
    r.moonL.intensity = 1.1; r.oHemi.intensity = .8; camApply(r, a, { x: fx, z: fz, yaw: -ang + .95, pitch: .06 + Math.sin(tc * .7) * .04 }, fy - 1.45 + .2);
    if (tc > 1.5 && !r.m2) { r.m2 = 1; a.toast('휘이잉~ 빗자루가 둥실! 달빛 학교 위를 날아요! 🧹', 2800); }
    fwStep(r.fw, tc - 3, live, a); if (tc > 6 && !r.m3) { r.m3 = 1; a.toast('성 곳곳에서 등불이 떠오르고 불꽃이 터져요. “신입생 환영!” 🎆', 3200); }
    fadeTo(r, sm(tc, 13, 14.5)); if (tc > 14.7 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); }
  },
};

export default {
  id: 'g5-magic-3d', saveVer: 2, title: '달빛 마법 학교의 시험', emoji: '🔮', subtitle: '5학년 · 과학 · 수학', grade: 5, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#120e1c', panel: 'rgba(30,22,48,.92)', box1: '#2a2040', box2: '#1c1530', line: 'rgba(255,213,79,.42)' },
  story: `<p>보름달이 뜨는 밤, <b>달빛 마법 학교 입학시험</b> 날이에요! 그런데 시험관은 보이지 않고, <b>까만 고양이</b> 한 마리만 졸졸 따라와요.</p><p>학교에는 “밤마다 <b>그림자 마녀</b>가 나타나 학생들의 마법을 훔쳐 간다”는 무서운 소문이 돌아요…</p><p><b>물약 교실 ↔ 마법 온실 ↔ 달빛 종탑</b>의 시험을 통과하고 종탑 문을 열면 합격! 물건은 <b>골라서</b> 쓰거나 <b>두 개를 합칠</b> 수 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>빗자루를 타고 달빛 학교 위를 한 바퀴! 등불과 불꽃놀이가 신입생을 환영해요. 🧹🌕</p><p>교장 선생님: <i>“용해와 용액, 분수의 곱셈, 생물 분류, 선대칭, 열의 이동까지! 그림자도 두려워하지 않았지. 너는 오늘부터 달빛 마법 학교의 학생이다!”</i></p>`,
  titles: ['🏆 대마법사 후보생', '🌕 달빛 장학생', '🧪 꼬마 물약 장인', '🐈‍⬛ 까망이의 친구'],
  items: {
    rod: { n: '유리 막대', e: '🥢', d: '물약을 저을 수 있어요.' },
    potion: { n: '투명 물약', e: '🧪', d: '맑고 투명한 물약이에요.' },
    gem1: { n: '보라 보석', e: '🟣', d: '보석 뒷면에 숫자 <b>6</b>이 있어요.' },
    slide: { n: '표본 슬라이드', e: '🔬', d: '현미경으로 관찰할 표본이에요.' },
    gem2: { n: '하얀 보석', e: '⚪', d: '보석 뒷면에 숫자 <b>1</b>이 있어요.' },
    rope: { n: '짧은 줄', e: '🪢', d: '종에 매기엔 조금 짧아요.' },
    vine: { n: '마법 덩굴', e: '🌿', d: '길고 튼튼한 덩굴이에요.' },
    bellrope: { n: '긴 종 줄', e: '🪢', d: '줄과 덩굴을 이어 길게 만들었어요.' },
    gem3: { n: '주황 보석', e: '🟠', d: '보석 뒷면에 숫자 <b>9</b>가 있어요.' },
  },
  combos: [['rope', 'vine', 'bellrope', '줄과 덩굴을 단단히 이었어요!']],
  rooms: [room1, room2, room3],
};
