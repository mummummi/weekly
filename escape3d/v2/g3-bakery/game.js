/* 3학년 「마법 과자 공방 대소동」 (새 버전) — 방 3개, 자유롭게 오가기
   크리스마스 과자 축제 전날 밤. 파티시에 할머니가 “공방 문을 잠그고 마법 쿠키 열쇠를 구워 둬” 쪽지만 남기고 사라졌어요.
   창고에서는 바스락바스락 ‘과자 도둑’ 소리, 케이크는 세 조각이 감쪽같이 사라졌어요!
   방 1 반죽 주방(18 × 12 m, 벽돌 화덕·커다란 반죽기·구리 냄비·눈 오는 창)
     조리대: 밀가루 + 쿠키 통(number 6 × 8 = 48) → 막대사탕(4) · 냉장고(pick 자석에 붙는 것) → 달걀
     밀가루 + 달걀 → 반죽 → 화덕(number 2시 40분 + 40분 = 320) → 쿠키 열쇠 · 그런데 화덕에서 생강빵 쿠키 하나가 살아나 창고로 도망!
   방 2 과자 창고(18 × 13 m, 높은 사탕 선반·사다리·사탕 컨베이어·과자 부스러기 길)
     저울(number 1 kg 300 g + 700 g = 2000 g) → 동전 → 뽑기 기계 → 알사탕(7)
     케이크 탁자(quiz 5/8, 남은 것이 더 많다) → 초콜릿(1) · 사탕 선반 그림그래프 → 창고 문(number 34)
     반전 ① 과자 도둑 = 살아난 생강빵 쿠키 ‘진저’. 케이크 조각과 사탕을 어디론가 나르고 있었어요
   방 3 진열 가게(19 × 12 m, 설탕 나비 진열장·계산대·크리스마스트리·눈 오는 거리가 보이는 큰 창)
     나비 진열장(order 알 → 애벌레 → 번데기 → 어른벌레) → 계산대 쪽지 → 계산대(🍬 🍫 🍭 → 714) → 가게 열쇠
     반전 ② 할머니와 진저가 몰래 준비한 건… 오늘이 내 생일! 가게 문을 열면 눈 오는 광장에서 깜짝 생일 파티
   교과: 과학(자석에 붙는 물체, 동물의 한살이) · 수학(곱셈, 시각과 시간, 들이와 무게, 그림그래프, 분수) */
import { flameAt, flameStep, TXT, label, screen, plane, sm, clamp, rod, glowTex, sprite, plankTex, noiseTex, person, roundTree, skySphere, mountainRing, SV, fader, fadeTo, flatten, hitBox, modalOn, confetti, confBurst, confStep, camApply, bulbString, fireworks, fwStep, starSkyTex, rr, setSeed } from '../engine/kit2.js?v=22';
const put = (p, o) => (p.add(o), o);

/* ---------- 공통 무늬·모형 ---------- */
const BUTTERFLY = [['egg', '알', '🥚'], ['larva', '애벌레', '🐛'], ['pupa', '번데기', '🫘'], ['adult', '어른벌레(나비)', '🦋']];
const GRAPH = [['딸기 사탕', 3, 2, '#e91e63'], ['포도 사탕', 2, 5, '#7b1fa2'], ['레몬 사탕', 1, 8, '#fbc02d'], ['박하 사탕', 3, 4, '#26a69a']];
function graphSVG() { let s = `<text x="170" y="28" font-size="20" text-anchor="middle" font-family="Jua" fill="#4e342e">창고 사탕 그림그래프</text>`; GRAPH.forEach(([n, t, o, c], i) => { const y = 64 + i * 52; s += `<text x="14" y="${y + 6}" font-size="15" font-family="Jua" fill="#333">${n}</text>`; let x = 104; for (let k = 0; k < t; k++) { s += `<circle cx="${x}" cy="${y}" r="15" fill="${c}"/><circle cx="${x - 5}" cy="${y - 5}" r="4" fill="rgba(255,255,255,.6)"/>`; x += 36; } for (let k = 0; k < o; k++) { s += `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`; x += 18; } });
  s += `<circle cx="40" cy="282" r="15" fill="#888"/><text x="62" y="288" font-size="14" fill="#333" font-family="Jua">= 10개</text><circle cx="160" cy="282" r="7" fill="#888"/><text x="174" y="288" font-size="14" fill="#333" font-family="Jua">= 1개</text>`; return SV('0 0 340 300', 330, s); }
function cakeSVG() { let s = ''; for (let i = 0; i < 8; i++) { const a0 = i * Math.PI / 4 - Math.PI / 2, a1 = a0 + Math.PI / 4; const eaten = i < 3; s += `<path d="M110 110 L${110 + Math.cos(a0) * 90} ${110 + Math.sin(a0) * 90} A90 90 0 0 1 ${110 + Math.cos(a1) * 90} ${110 + Math.sin(a1) * 90} Z" fill="${eaten ? '#fff' : '#f8bbd0'}" stroke="${eaten ? '#bdbdbd' : '#ad1457'}" stroke-width="3" ${eaten ? 'stroke-dasharray="6 5"' : ''}/>`; if (!eaten) s += `<circle cx="${110 + Math.cos(a0 + .4) * 62}" cy="${110 + Math.sin(a0 + .4) * 62}" r="7" fill="#e53935"/>`; } s += '<text x="110" y="228" font-size="15" text-anchor="middle" font-family="Jua" fill="#6d4c41">점선 = 누군가 먹은 조각</text>'; return SV('0 0 220 240', 220, s); }
function fridgeSVG() { return ''; }
function brickTex(c, rep, base = [176, 84, 60]) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#d7ccc8'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) { const v = (rr() - .5) * 30; g.fillStyle = `rgb(${base[0] + v | 0},${base[1] + v | 0},${base[2] + v | 0})`; g.fillRect(x * 64 + (y % 2 ? 32 : 0) + 2, y * 32 + 2, 60, 28); } }, rep); }
function tileTex(c, a, b, rep) { return c.ctex(256, 256, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); } }, rep); }
function stripeWall(c, a, b, rep) { return c.ctex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(i * 32, 0, 32, h); } g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(20 + i * 44, 40 + (i % 2) * 90, 6, 0, 7); g.fill(); } }, rep); }
function ginger(c, s = 1) {
  const { THREE, M, box, sph, cyl, at } = c; const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(s); g.add(inner); const cm = M(0xb5651d, { r: .85 }), ic = M(0xffffff, { r: .5 });
  const body = put(inner, at(cyl(.22, .26, .5, cm, 16), 0, .55, 0)); body.scale.z = .45; const head = new THREE.Group(); head.position.y = 1.0; inner.add(head); const hd = put(head, at(sph(.2, cm, 16), 0, 0, 0)); hd.scale.z = .5;
  for (const k of [-1, 1]) head.add(at(sph(.03, M(0x212121), 6), k * .07, .04, .1)); const smile = new THREE.Mesh(new THREE.TorusGeometry(.07, .012, 6, 10, Math.PI), ic); smile.position.set(0, -.05, .1); smile.rotation.z = Math.PI; head.add(smile);
  for (let i = 0; i < 3; i++) inner.add(at(sph(.035, M([0xe53935, 0x43a047, 0xffeb3b][i], { r: .3 }), 8), 0, .72 - i * .13, .12));
  const legs = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .11, .32, 0); inner.add(p); const l = put(p, at(cyl(.08, .09, .32, cm, 10), 0, -.15, 0)); l.scale.z = .5; return p; });
  const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .24, .72, 0); inner.add(p); const a = put(p, at(cyl(.07, .08, .32, cm, 10), 0, -.14, 0)); a.scale.z = .5; p.rotation.z = k * .9; return p; });
  return { g, legs, arms, head };
}
function grandma(c) { return person(c, { top: 0xf48fb1, bot: 0x6d4c41, hair: 0xe0e0e0, grey: true, glasses: true, skirt: 0xad1457, shoe: 0x5d4037 }); }

/* ===================== 방 1: 반죽 주방 ===================== */
const room1 = {
  id: 'kitchen', name: '반죽 주방',
  bounds: { type: 'rect', hw: 8.6, hd: 5.6 },
  start: { x: 3.0, z: 4.4, yaw: .3 }, backStart: { x: -7.4, z: 2.8, yaw: -1.6 },
  bg: 0x2a1622, exposure: 1.15, models: ['flame'], decoys: ['sink', 'spice', 'window', 'mixer'],
  sparkY: { memo: 2.4, counter: 2.0, fridge: 3.0, oven: 3.4, door: 3.0 },
  intro: '🧁 <b>반죽 주방</b><br>할머니는 어디 가셨을까요? 벽돌 화덕에서는 불씨가 깜빡이고, 저 아래 <b>창고</b>에서 <b>바스락바스락…</b> 무언가 과자를 먹는 소리가 나요!',
  hints: [
    '동쪽 벽 <b>할머니 쪽지</b>를 먼저 읽어요. 쿠키 열쇠를 구우려면 <b>반죽</b>이 필요해요. 가운데 <b>조리대</b>와 동쪽 <b>냉장고</b>를 살펴봐요.',
    '냉장고 자석판에는 <b>자석에 붙는 물건</b>만 골라요. 밀가루와 달걀을 소지품에서 차례로 눌러 <b>합치면</b> 반죽! 화덕 시계: 2시 40분에서 40분 뒤는?',
    '자석: <b>철 클립·철 못·철 숟가락</b>. 쿠키 통: 6 × 8 = <b>48</b>. 화덕: 3시 20분 → <b>320</b>. 쿠키 열쇠를 골라 서쪽 <b>창고 문</b>을 눌러요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(3101);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 5.4;
    P.add(new THREE.HemisphereLight(0xfff0e0, 0x5a3a40, .8)); P.add(new THREE.AmbientLight(0x8a6070, .3));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(17.6, 11.6), M(0xffffff, { r: .6, map: tileTex(c, '#fff5f8', '#ffd6e3', [6, 4]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: stripeWall(c, '#ffe0ec', '#ffc9dc', [5, 1]) }), wl = M(0x9fe0cf, { r: .7 });
    S.add(plane(c, 17.6, H, wM, 0, H / 2, -5.8, 0)); S.add(plane(c, 11.6, H, wM, 8.8, H / 2, 0, -Math.PI / 2)); S.add(plane(c, 11.6, H, wM, -8.8, H / 2, 0, Math.PI / 2));
    S.add(plane(c, 4.6, H, wM, -6.5, H / 2, 5.8, Math.PI)); S.add(plane(c, 4.6, H, wM, 6.5, H / 2, 5.8, Math.PI)); S.add(plane(c, 8.4, 1.0, wM, 0, .5, 5.8, Math.PI)); S.add(plane(c, 8.4, 1.4, wM, 0, H - .7, 5.8, Math.PI));
    for (const [w, x, z, ry] of [[17.6, 0, -5.78, 0], [11.6, 8.78, 0, -Math.PI / 2], [11.6, -8.78, 0, Math.PI / 2]]) S.add(plane(c, w, .9, wl, x, .45, z, ry));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(17.6, 11.6), M(0xfff7fa, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce); for (const x of [-6, -2, 2, 6]) S.add(at(box(.3, .3, 11.6, M(0x8d6e63, { r: .7 })), x, H - .15, 0));
    /* 남쪽 큰 창: 눈 오는 밤거리 */
    const win = screen(c, 8.4, 3.0, 512, 183, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1b3d'); gr.addColorStop(1, '#3a4a7a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const x = i * 60 - 10, bh = 60 + rr() * 60; g.fillStyle = '#1c1530'; g.fillRect(x, h - bh, 50, bh); g.fillStyle = '#ffffff'; g.fillRect(x - 2, h - bh - 6, 54, 8); g.fillStyle = 'rgba(255,200,110,.9)'; g.fillRect(x + 10, h - bh + 18, 10, 12); g.fillRect(x + 30, h - bh + 18, 10, 12); } ['#ff5252', '#ffeb3b', '#69f0ae', '#40c4ff'].forEach((cc, k) => { g.fillStyle = cc; for (let x = k * 14; x < w; x += 56) { g.beginPath(); g.arc(x, 30 + 10 * Math.sin(x / 40), 4, 0, 7); g.fill(); } }); g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 120; i++) g.fillRect(rr() * w, rr() * h, 2, 2); });
    win.position.set(0, 2.5, 5.78); win.rotation.y = Math.PI; S.add(win); for (const x of [-4.2, -1.4, 1.4, 4.2]) S.add(at(box(.16, 3.1, .16, M(0xffffff)), x, 2.5, 5.7)); for (const y of [1.0, 4.0]) S.add(at(box(8.6, .16, .2, M(0xffffff)), 0, y, 5.7));
    const wH = new THREE.Group(); wH.position.set(0, 0, 5.5); P.add(wH); wH.add(hitBox(c, 8, 3.4, .3)); obj('window', wH, [0, 4.4], '눈 오는 창', 2.4);
    /* 벽돌 화덕(북쪽) */
    const ov = new THREE.Group(); ov.position.set(0, 0, -5.0); P.add(ov); const bM = M(0xffffff, { r: .85, map: brickTex(c, [2, 2]) });
    ov.add(at(box(4.8, 3.4, 1.6, bM), 0, 1.7, 0)); const dome = put(ov, at(sph(2.2, bM, 24, ), 0, 3.3, -.1)); dome.scale.set(1.1, .55, .55); ov.add(at(box(1.2, 2.2, 1.2, bM), 1.2, 4.6, -.3));
    const mouth = new THREE.Mesh(new THREE.CircleGeometry(1.0, 24, 0, Math.PI), M(0x1a0a05, { r: 1 })); mouth.position.set(0, 1.5, .81); ov.add(mouth); ov.add(at(box(2.0, 1.5, .02, M(0x1a0a05)), 0, .75, .81));
    r.fireM = M(0xff7a1a, { e: 0xff5a00, ei: 1.2, t: true, op: .9 }); r.flames = []; for (let i = 0; i < 5; i++) { if (c.MD && c.MD('flame')) { r.flames.push(flameAt(c, ov, -.6 + i * .3, .12, .95, .27 + (i % 2) * .05)); } else { const f = new THREE.Mesh(new THREE.ConeGeometry(.18, .6, 8), r.fireM); f.position.set(-.6 + i * .3, .55, .4); ov.add(f); r.flames.push(f); } }
    r.ovL = new THREE.PointLight(0xff8a3d, 8, 9, 1.4); r.ovL.position.set(0, 1.2, -3.8); P.add(r.ovL);
    r.ovDoor = new THREE.Group(); r.ovDoor.position.set(0, .05, 1.12); ov.add(r.ovDoor); { const fm = M(0x37474f, { r: .4, m: .3 }); r.ovDoor.add(at(box(2.1, .16, .08, fm), 0, .08, 0)); r.ovDoor.add(at(box(2.1, .16, .08, fm), 0, 1.52, 0)); r.ovDoor.add(at(box(.16, 1.6, .08, fm), -.97, .8, 0)); r.ovDoor.add(at(box(.16, 1.6, .08, fm), .97, .8, 0)); r.ovDoor.add(at(box(1.9, .06, .1, fm), 0, .8, 0)); } r.ovGlassM = M(0x331a10, { e: 0xff7a1a, ei: .2, t: true, op: .25 }); r.ovDoor.add(at(box(1.8, 1.3, .03, r.ovGlassM), 0, .8, 0));
    const clk = screen(c, .7, .7, 160, 160, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(80, 80, 74, 0, 7); g.fill(); g.strokeStyle = '#ff8fb1'; g.lineWidth = 10; g.stroke(); for (let i = 1; i <= 12; i++) { const an = i * Math.PI / 6; TXT(g, String(i), 80 + Math.sin(an) * 54, 84 - Math.cos(an) * 54, 20, '#333'); } g.lineCap = 'round'; g.strokeStyle = '#333'; g.lineWidth = 8; const ah = (2 + 40 / 60) * Math.PI / 6; g.beginPath(); g.moveTo(80, 80); g.lineTo(80 + Math.sin(ah) * 32, 80 - Math.cos(ah) * 32); g.stroke(); g.strokeStyle = '#e53935'; g.lineWidth = 5; const am = 40 * Math.PI / 30; g.beginPath(); g.moveTo(80, 80); g.lineTo(80 + Math.sin(am) * 52, 80 - Math.cos(am) * 52); g.stroke(); }, { transparent: true });
    clk.position.set(0, 3.0, .82); ov.add(clk); const ovl = label(c, 2.2, .4, '🔥 마법 화덕', '#4e342e', '#ffcc80', 34); ovl.position.set(0, 2.45, .82); ov.add(ovl);
    for (let i = 0; i < 6; i++) { const lg = at(cyl(.12, .12, 1.1, M(0x6d4c41, { r: .9 }), 8), -2.2 + (i % 3) * .26, .14 + Math.floor(i / 3) * .25, 1.2); lg.rotation.x = Math.PI / 2; S.add(lg); }
    col(-1.6, -5.0, 1.2); col(0, -5.0, 1.2); col(1.6, -5.0, 1.2); obj('oven', ov, [0, -2.8], '마법 화덕', 2.6);
    r.steam = []; const stT = glowTex(c, '255,255,255'); for (let i = 0; i < 8; i++) { const s = sprite(c, stT, .8, 0, false); P.add(s); r.steam.push(s); }
    /* 가운데 조리대 + 반죽기 + 냄비 */
    const ct = new THREE.Group(); ct.position.set(-3.2, 0, .2); P.add(ct); ct.add(at(box(4.4, 1.0, 1.8, M(0xc58b5a, { r: .6 })), 0, .5, 0)); ct.add(at(box(4.6, .12, 2.0, M(0xfafafa, { r: .3 })), 0, 1.06, 0));
    r.flour = new THREE.Group(); r.flour.position.set(-1.3, 1.12, -.3); ct.add(r.flour); r.flour.add(at(box(.6, .8, .4, M(0xfafafa, { r: .9 })), 0, .4, 0)); r.flour.add(at(box(.4, .2, .41, M(0x8d6e63)), 0, .45, 0));
    const jar = new THREE.Group(); jar.position.set(-.2, 1.12, .3); ct.add(jar); jar.add(at(cyl(.32, .32, .6, M(0xe1f5fe, { t: true, op: .55, r: .1 }), 20), 0, .3, 0)); jar.add(at(cyl(.34, .34, .1, M(0xff8fb1, { r: .5 }), 20), 0, .65, 0)); for (let i = 0; i < 10; i++) jar.add(at(cyl(.1, .1, .03, M(0xd7a86e), 12), (rr() - .5) * .3, .06 + i * .05, (rr() - .5) * .3)); jar.add(at(box(.14, .16, .06, M(0x37474f)), 0, .35, .33));
    r.mixer = new THREE.Group(); r.mixer.position.set(1.3, 1.12, 0); ct.add(r.mixer); r.mixer.add(at(cyl(.45, .3, .5, M(0xb0bec5, { r: .3, m: .6 }), 20), 0, .25, 0)); r.mixer.add(at(box(.3, 1.2, .3, M(0xff8fb1, { r: .4 })), .55, .6, 0)); r.mixer.add(at(box(.9, .3, .3, M(0xff8fb1, { r: .4 })), .2, 1.2, 0)); r.whisk = new THREE.Group(); r.whisk.position.set(0, .9, 0); r.mixer.add(r.whisk); for (let i = 0; i < 4; i++) { const wr = put(r.whisk, new THREE.Mesh(new THREE.TorusGeometry(.12, .01, 4, 12), M(0xeceff1, { m: .7 }))); wr.rotation.y = i * Math.PI / 4; wr.position.y = -.15; }
    for (let i = 0; i < 5; i++) { const x = -5.0 + i * .9; S.add(rod(c, [x, H, .2], [x, H - 1.4, .2], .01, M(0x5d4037), 3)); const pan = at(cyl(.3 - i * .02, .22, .24, M(0xd08c4e, { r: .3, m: .8 }), 16), x, H - 1.6, .2); S.add(pan); }
    col(-4.6, .2, 1.1); col(-3.2, .2, 1.1); col(-1.8, .2, 1.1); obj('counter', ct, [-3.2, 2.0], '조리대와 쿠키 통', 2.4); const mxH = new THREE.Group(); mxH.position.set(-1.9, 1.5, .2); P.add(mxH); mxH.add(hitBox(c, .8, 1.4, .8)); obj('mixer', mxH, [-1.6, 1.8], '반죽기', 1.8);
    /* 냉장고(동쪽) */
    const fr = new THREE.Group(); fr.position.set(8.0, 0, -2.4); fr.rotation.y = -Math.PI / 2; P.add(fr); fr.add(at(box(1.6, 3.2, 1.2, M(0xb2ebf2, { r: .35 })), 0, 1.6, 0)); const fd = put(fr, at(box(1.62, .04, 1.22, M(0x80deea)), 0, 2.2, 0)); fd.scale.y = 1;
    fr.add(at(box(.08, .8, .1, M(0xeceff1, { m: .6 })), .62, 2.6, .62)); fr.add(at(box(.08, .8, .1, M(0xeceff1, { m: .6 })), .62, 1.3, .62)); const mp = at(box(.8, .6, .03, M(0x546e7a, { r: .4, m: .4 })), -.2, 2.6, .62); fr.add(mp); for (let i = 0; i < 4; i++) fr.add(at(box(.12, .12, .03, M([0xe53935, 0x1e88e5, 0xfdd835, 0x43a047][i])), -.45 + i * .17, 2.85, .64));
    const frl = label(c, 1.2, .26, '🧲 자석 자물쇠', '#ffffff', '#00838f', 28); frl.position.set(-.2, 3.05, .63); fr.add(frl); col(8.0, -2.4, 1.1); obj('fridge', fr, [6.4, -2.4], '자석 자물쇠 냉장고', 2.4);
    /* 할머니 쪽지 게시판(동쪽) */
    const bd = new THREE.Group(); bd.position.set(8.74, 0, 2.4); bd.rotation.y = -Math.PI / 2; P.add(bd); bd.add(at(box(2.0, 1.4, .06, M(0xd7a86e, { r: .9 })), 0, 2.2, 0)); const nt = screen(c, .9, .8, 200, 178, (g, w, h) => { g.fillStyle = '#fff59d'; g.fillRect(0, 0, w, h); TXT(g, '할머니 쪽지', w / 2, 26, 26, '#c2185b'); TXT(g, '쿠키 열쇠를', w / 2, 80, 24, '#4e342e'); TXT(g, '구워 둘 것!', w / 2, 116, 24, '#4e342e'); TXT(g, '♥', w / 2, 156, 28, '#e91e63'); }); nt.position.set(-.3, 2.2, .04); nt.rotation.z = .05; bd.add(nt);
    const pic = screen(c, .7, .55, 160, 126, (g, w, h) => { g.fillStyle = '#e3f2fd'; g.fillRect(0, 0, w, h); g.fillStyle = '#b5651d'; g.beginPath(); g.arc(80, 40, 18, 0, 7); g.fill(); g.fillRect(66, 56, 28, 40); g.fillRect(44, 60, 22, 10); g.fillRect(94, 60, 22, 10); TXT(g, '진저?', 80, 112, 18, '#333'); }); pic.position.set(.55, 2.3, .04); pic.rotation.z = -.08; bd.add(pic); obj('memo', bd, [7.0, 2.4], '할머니 쪽지 게시판', 2.2);
    /* 개수대·양념 선반 */
    const sk = new THREE.Group(); sk.position.set(4.6, 0, -5.1); P.add(sk); sk.add(at(box(2.6, 1.0, 1.1, M(0xffffff, { r: .4 })), 0, .5, 0)); sk.add(at(box(1.2, .1, .7, M(0x90a4ae, { m: .5 })), 0, 1.02, 0)); sk.add(rod(c, [0, 1.05, -.4], [0, 1.6, -.4], .04, M(0xb0bec5, { m: .7 }))); sk.add(rod(c, [0, 1.6, -.4], [0, 1.55, -.1], .04, M(0xb0bec5, { m: .7 }))); r.drip = at(sph(.04, M(0x81d4fa), 6), 0, 1.4, -.1); sk.add(r.drip); col(4.6, -5.1, 1.2); obj('sink', sk, [4.6, -3.6], '개수대', 2.0);
    const sp = new THREE.Group(); sp.position.set(-5.6, 0, -5.7); P.add(sp); sp.add(at(box(3.0, .1, .5, M(0x8d6e63)), 0, 2.6, .2)); sp.add(at(box(3.0, .1, .5, M(0x8d6e63)), 0, 3.4, .2)); for (let i = 0; i < 12; i++) sp.add(at(cyl(.1, .1, .3, M([0xffca28, 0xe53935, 0x6d4c41, 0x43a047][i % 4], { r: .5 }), 10), -1.3 + (i % 6) * .5, 2.82 + Math.floor(i / 6) * .8, .2)); obj('spice', sp, [-5.6, -4.0], '양념 선반', 2.0);
    /* 창고 문(서쪽) */
    r.dg = new THREE.Group(); r.dg.position.set(-8.72, 0, 2.8); r.dg.rotation.y = Math.PI / 2; P.add(r.dg); r.dg.add(at(box(2.2, 3.1, .1, M(0x8d6e63, { r: .7 })), 0, 1.55, 0)); r.dleaf = new THREE.Group(); r.dleaf.position.set(-.9, 0, .06); r.dg.add(r.dleaf); r.dleaf.add(at(box(1.8, 2.8, .1, M(0xff8fb1, { r: .6 })), .9, 1.4, 0)); { const kh = new THREE.Mesh(new THREE.CircleGeometry(.14, 16), M(0x3e2723)); kh.position.set(1.55, 1.3, .06); r.dleaf.add(kh); }
    const dl = label(c, 1.8, .34, '🍬 과자 창고', '#ffffff', '#c2185b', 30); dl.position.set(0, 3.3, .06); r.dg.add(dl); obj('door', r.dg, [-7.2, 2.8], '창고 문(쿠키 모양 열쇠 구멍)', 2.4);
    /* 살아나는 생강빵 쿠키 */
    r.gin = ginger(c, .9); r.gin.g.visible = false; P.add(r.gin.g);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    memo(a, sel) { if (sel) { a.wrongItem(); return; } a.done('memo'); a.look('📝 할머니 쪽지', '<div class="paper" style="line-height:1.8">“우리 꼬마 파티시에에게. 할머니는 <b>잠깐 볼일</b>이 있어서 나가 있을게. 오는 길에 공방 문을 잠그고, 마법 화덕에서 <b>쿠키 열쇠</b>를 구워 둬. 쿠키 열쇠로 창고와 가게를 오갈 수 있단다.<br>참, 반죽은 <b>밀가루와 달걀</b>로! 마법 쿠키는 가끔… <b>살아서 뛰어다니니</b> 조심하렴. 호호.”</div><p class="small">쪽지 옆에 생강빵 쿠키 그림과 “진저?”라는 글씨가 있어요.</p>', 'memo'); },
    counter(a, sel) {
      if (!a.flag('flour')) { if (sel) { a.wrongItem(); return; } a.setFlag('flour'); a.toast('조리대에서 <b>밀가루</b> 한 포대를 챙겼어요! 옆에 잠긴 <b>쿠키 통</b>도 있어요.', 2600); setTimeout(() => a.give('flour', '반죽에 꼭 필요해요.'), 300); return; }
      if (a.flag('jar')) { a.toast('쿠키 통은 비었어요.', 1300); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🍪 쿠키 통', intro: '<div class="paper">쿠키 통 뚜껑의 숫자 자물쇠: “통 안의 쿠키는 <b>한 줄에 8개씩, 6줄</b>이에요. 쿠키는 모두 몇 개일까요?”</div><div style="font-size:22px;text-align:center;line-height:1.3">' + '🍪'.repeat(8) + '<br>'.repeat(0) + '</div><p class="small">8개씩 6줄 = 8 × 6</p>', placeholder: '숫자', max: 3, answer: '48', wrong: v => { const s = String(v).trim(); return s === '14' ? '14는 6과 8을 더한 수예요. 몇 개씩 몇 줄이면 곱셈!' : s === '42' || s === '56' ? '구구단을 다시 떠올려 봐요. 8 × 6은?' : null; },
        ok: '뚜껑이 열렸어요! 쿠키 사이에 막대사탕이 꽂혀 있어요.', onSolve: () => { a.setFlag('jar'); a.done('counter'); a.give('candy1', '막대에 숫자 <b>4</b>가 적혀 있어요.'); } });
    },
    fridge(a, sel) {
      if (a.flag('fridge')) { a.toast('냉장고 안이 시원해요.', 1300); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '🧲 자석 자물쇠 냉장고', intro: '<div class="paper">냉장고 문에 자석판이 붙어 있어요. “<b>자석에 붙는 물건</b>만 모두 골라 붙이면 문이 열린다.”</div>', items: [['clip', '철 클립', '📎'], ['rubber', '고무줄', '➰'], ['nail', '철 못', '🔩'], ['chop', '나무젓가락', '🥢'], ['spoon', '철 숟가락', '🥄'], ['cup', '유리컵', '🥛'], ['coin', '10원 동전(구리)', '🪙']].map(([k, n, e]) => ({ k, n, e })), need: ['clip', 'nail', 'spoon'],
        ok: '척척 붙었어요! 냉장고 문이 열리고 신선한 달걀이 보여요.', onSolve: () => { a.setFlag('fridge'); a.done('fridge'); a.give('egg', '반죽에 넣을 신선한 달걀이에요.'); } });
    },
    oven(a, sel) {
      if (a.flag('oven')) { a.toast('화덕에서 고소한 냄새가 나요. 쿠키 하나가 도망갔어요!', 1800); return; }
      if (!a.flag('dough')) { if (sel === 'dough') { a.take('dough'); a.setFlag('dough'); a.toast('🥣 반죽을 쿠키 틀에 꾹 눌러 화덕에 넣었어요! 이제 시간을 맞춰요.', 2400); return; } if (sel === 'flour' || sel === 'egg') { a.toast('밀가루나 달걀만 넣으면 안 돼요. 소지품에서 둘을 차례로 눌러 <b>반죽</b>을 만들어요!', 2600); return; } if (sel) { a.wrongItem(); return; } a.look('🔥 마법 화덕', '<p>화덕 안에 불씨가 깜빡여요. 쿠키 <b>반죽</b>을 넣어야 구울 수 있어요. 화덕 위 시계는 <b>2시 40분</b>이에요.</p>'); return; }
      a.lock({ type: 'number', title: '⏰ 화덕 시계', intro: '<div class="paper">지금 시각은 <b>2시 40분</b>. 마법 쿠키는 <b>40분</b> 동안 구워야 해요.<br>쿠키가 다 구워지는 시각을 맞추세요. (예: 4시 05분 → 405)</div>', placeholder: '세 자리 숫자', max: 4, answer: ['320'], wrong: v => { const s = String(v).trim(); return s === '280' ? '2시 80분은 없어요! 60분은 1시간이에요.' : s === '240' ? '그건 지금 시각이에요. 40분이 지난 뒤는?' : s === '300' ? '2시 40분에서 20분이 지나면 3시! 20분이 더 남았어요.' : null; },
        ok: '띵! 쿠키가 다 구워졌어요!', onSolve: () => { a.setFlag('oven'); a.done('oven'); const r = a.refsOf(0); if (r) r.oT = 0; setTimeout(() => a.give('cookiekey', '쿠키 모양 열쇠예요. 아직 따끈따끈!'), 1400); } });
    },
    door(a, sel) {
      if (a.flag('door1')) { a.toast('창고로 내려가요.', 900); setTimeout(() => a.goRoom(1), 400); return; }
      if (sel === 'cookiekey') { a.take('cookiekey'); a.setFlag('door1'); a.done('door'); a.good(); a.toast('딸깍! 쿠키 열쇠가 딱 맞아요! 창고로 들어가요.', 1800); setTimeout(() => a.goRoom(1), 1500); return; } if (sel) { a.wrongItem(); return; }
      a.toast('문에 <b>쿠키 모양</b> 열쇠 구멍이 있어요. 문 너머에서 바스락바스락…', 2200);
    },
    window(a) { a.toast('눈이 펑펑! 거리에는 축제 전구가 반짝여요. 내일은 크리스마스 과자 축제예요.', 2200); },
    sink(a) { a.toast('똑… 똑… 수도꼭지에서 물방울이 떨어져요.', 1500); },
    spice(a) { a.toast('계피, 생강, 바닐라… 생강빵 쿠키에 쓰는 향신료예요.', 1800); },
    mixer(a) { a.beep(160, .3, 'sawtooth', .03); a.toast('위잉~ 반죽기가 혼자 돌아가요. 마법 공방이니까요!', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 0);
    r.flour.visible = !a.flag('flour'); r.whisk.rotation.y += dt * 8; r.drip.position.y = 1.4 - ((tt * .8) % 1) * .4;
    const bake = a.flag('dough') && !a.flag('oven'); r.fireM.emissiveIntensity = (bake ? 2.2 : 1.1) + Math.sin(tt * 9) * .3; r.flames.forEach((f, i) => { if (f.g) flameStep(f, tt, r.camR, bake ? 1.35 : 1); else f.scale.y = (bake ? 1.5 : 1) * (.8 + .3 * Math.sin(tt * 11 + i * 2)); }); r.ovL.intensity = (bake ? 13 : 7) + Math.sin(tt * 13) * 1.5; r.ovGlassM.emissiveIntensity = bake ? 1.6 + Math.sin(tt * 5) * .4 : .3;
    r.steam.forEach((s, i) => { const k = (tt * .35 + i / 8) % 1; s.position.set(1.2 + Math.sin(i * 3 + tt) * .2, 5.0 + k * 2.4, -5.3); s.material.opacity = (bake || a.flag('oven') ? .5 : .15) * (1 - k); s.scale.setScalar(.6 + k * 1.4); });
    /* 쿠키가 살아나 도망쳐요 */
    if (a.flag('oven')) { if (r.oT === undefined) r.oT = 99; r.oT += dt; const t = r.oT; r.ovDoor.rotation.x = 1.4 * sm(t, .2, 1.0); const G = r.gin; if (t < 9) { G.g.visible = true; const p0 = [0, 1.1, -4.0], p1 = [0, 0, -2.4], p2 = [-7.6, 0, 2.8]; let x, y, z;
        if (t < 1.8) { const u = sm(t, 1.0, 1.8); x = p0[0]; z = p0[2] + (p1[2] - p0[2]) * u; y = p0[1] * (1 - u) + Math.sin(u * Math.PI) * .8; }
        else { const u = sm(t, 2.6, 7.0); x = p1[0] + (p2[0] - p1[0]) * u; z = p1[2] + (p2[2] - p1[2]) * u; y = Math.abs(Math.sin(t * 10)) * .15; G.g.rotation.y = u > 0 && u < 1 ? Math.atan2(p2[0] - p1[0], p2[2] - p1[2]) : 0; }
        G.g.position.set(x, y, z); const st = Math.sin(t * 16); G.legs[0].rotation.x = st * .7; G.legs[1].rotation.x = -st * .7; G.arms[0].rotation.x = -st * .6; G.arms[1].rotation.x = st * .6;
        if (t > 1.4 && !r.ran && !modalOn()) { r.ran = 1; a.toast('으앗! 쿠키 하나가 벌떡 일어나 “메롱~” 하고 창고 쪽으로 도망가요!', 3000); } if (live && t > 2.6 && t < 7 && Math.floor(t * 5) !== r.stp) { r.stp = Math.floor(t * 5); a.beep(900 + (r.stp % 2) * 200, .04, 'square', .02); } }
      else G.g.visible = false; }
  },
};

/* ===================== 방 2: 과자 창고 ===================== */
const room2 = {
  id: 'store', name: '과자 창고',
  bounds: { type: 'rect', hw: 8.6, hd: 6.0 },
  start: { x: 7.2, z: 3.4, yaw: 1.5 }, backStart: { x: -5.6, z: -4.6, yaw: 2.6 },
  bg: 0x1e1a2a, exposure: 1.15, models: [], decoys: ['conveyor', 'ladder', 'sacks'],
  sparkY: { candy: 3.6, balance: 2.2, gumball: 2.6, cake: 2.0, door: 3.0, crumbs: .8, back: 2.8 },
  intro: '🍬 <b>과자 창고</b><br>높은 사탕 선반이 줄지어 있어요. 바닥에는 <b>과자 부스러기</b>가 길게 이어지고… 방금 선반 사이로 무언가 <b>쪼르르</b> 지나갔어요!',
  hints: [
    '바닥의 <b>과자 부스러기</b>를 따라가 봐요. 서쪽 <b>저울</b>, 남동쪽 <b>뽑기 기계</b>, 가운데 <b>케이크 탁자</b>, 동쪽 <b>사탕 선반</b>을 살펴봐요.',
    '1 kg = 1000 g이에요. 저울 서랍의 동전은 뽑기 기계에! 케이크는 8조각 중 3조각이 없어요. 창고 문 비밀번호는 그림그래프에서 <b>가장 많은 사탕</b>의 수예요.',
    '저울: 1300 + 700 = <b>2000</b> g. 케이크: <b>5/8</b>, 남은 케이크가 더 많아요. 사탕: 딸기 32, 포도 25, 레몬 18, 박하 34 → 북쪽 창고 문 <b>34</b>.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(3201);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 6.4;
    P.add(new THREE.HemisphereLight(0xfff0e8, 0x403050, .75)); P.add(new THREE.AmbientLight(0x6a5a80, .3));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(17.6, 12.6), M(0xffffff, { r: .7, map: plankTex(c, [3, 2], [168, 120, 82], { n: 7 }) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: brickTex(c, [6, 3], [160, 110, 96]) });
    S.add(plane(c, 17.6, H, wM, 0, H / 2, -6.3, 0)); S.add(plane(c, 17.6, H, wM, 0, H / 2, 6.3, Math.PI)); S.add(plane(c, 12.6, H, wM, -8.8, H / 2, 0, Math.PI / 2)); S.add(plane(c, 12.6, H, wM, 8.8, H / 2, 0, -Math.PI / 2));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(17.6, 12.6), M(0x3e2c2c, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce); for (const z of [-4, 0, 4]) S.add(at(box(17.6, .35, .35, M(0x5d4037)), 0, H - .2, z));
    for (const [x, z] of [[-4, -2], [3, -2], [-1, 3.6], [5, 3.6]]) { S.add(rod(c, [x, H, z], [x, H - 1.6, z], .01, M(0x333333), 3)); S.add(at(sph(.28, M(0xfff3c4, { e: 0xffd27f, ei: 1.6 }), 12), x, H - 1.8, z)); const L = new THREE.PointLight(0xffd8a0, 10, 11, 1.3); L.position.set(x, H - 2.0, z); P.add(L); }
    /* 높은 사탕 선반 세 줄(가운데) */
    const shelfRow = (x, z, len) => { const g = new THREE.Group(); g.position.set(x, 0, z); S.add(g); const wd = M(0x8d6e63, { r: .7 }); for (const s of [-1, 1]) g.add(at(box(.15, 4.2, .9, wd), s * len / 2, 2.1, 0)); for (let i = 0; i < 4; i++) { g.add(at(box(len, .1, .9, wd), 0, .4 + i * 1.2, 0)); for (let k = 0; k < len / .5 - 1; k++) { const cc = [0xe91e63, 0x7b1fa2, 0xfbc02d, 0x26a69a, 0xff7043][(k + i) % 5]; if (rr() < .8) g.add(at(cyl(.18, .18, .5, M(0xffffff, { t: true, op: .45, r: .1 }), 10), -len / 2 + .5 + k * .5, .72 + i * 1.2, 0)); g.add(at(sph(.13, M(cc, { r: .3 }), 8), -len / 2 + .5 + k * .5, .62 + i * 1.2, 0)); } } return g; };
    shelfRow(-3.4, -.6, 4.0); shelfRow(-3.4, 2.4, 4.0); for (const z of [-.6, 2.4]) for (let x = -5.0; x <= -1.8; x += .8) col(x, z, .5);
    /* 사탕 선반(그림그래프, 동쪽 벽) */
    const cs = new THREE.Group(); cs.position.set(8.5, 0, -.8); cs.rotation.y = -Math.PI / 2; P.add(cs); cs.add(at(box(4.6, 4.4, .6, M(0xff8fb1, { r: .6 })), 0, 2.2, -.1)); const gs = screen(c, 3.8, 3.4, 380, 340, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); TXT(g, '창고 사탕 그림그래프', w / 2, 28, 26, '#4e342e'); GRAPH.forEach(([n, t, o, cc], i) => { const y = 82 + i * 64; TXT(g, n, 60, y, 20, '#333'); let x = 130; g.fillStyle = cc; for (let k = 0; k < t; k++) { g.beginPath(); g.arc(x, y, 18, 0, 7); g.fill(); x += 42; } for (let k = 0; k < o; k++) { g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); x += 20; } }); TXT(g, '큰 사탕 10개 · 작은 사탕 1개', w / 2, h - 20, 18, '#6d4c41'); });
    gs.position.set(0, 2.5, .22); cs.add(gs); obj('candy', cs, [6.6, -.8], '사탕 선반(그림그래프)', 2.6); col(8.3, -2.2, .7); col(8.3, -.8, .7); col(8.3, .6, .7);
    /* 저울(서쪽) */
    const bl = new THREE.Group(); bl.position.set(-7.6, 0, -3.8); P.add(bl); bl.add(at(box(1.6, 1.0, 1.0, M(0xfff8e1, { r: .6 })), 0, .5, 0)); bl.add(at(cyl(.06, .08, 1.4, M(0xc9953e, { r: .3, m: .7 }), 10), 0, 1.7, 0)); r.beam = new THREE.Group(); r.beam.position.y = 2.4; bl.add(r.beam); r.beam.add(at(box(1.8, .08, .08, M(0xc9953e, { r: .3, m: .7 })), 0, 0, 0));
    r.pans = [-1, 1].map(s => { const pg = new THREE.Group(); pg.position.x = s * .85; r.beam.add(pg); pg.add(rod(c, [0, 0, 0], [0, -.6, 0], .01, M(0x8d6e63), 3)); pg.add(at(cyl(.32, .25, .08, M(0xc9953e, { r: .3, m: .7 }), 16), 0, -.62, 0)); pg.add(at(s < 0 ? box(.3, .36, .24, M(0xfafafa)) : cyl(.14, .14, .3, M(0xffffff, { r: .4 }), 12), 0, -.4, 0)); return pg; });
    col(-7.6, -3.8, 1.0); obj('balance', bl, [-6.0, -3.6], '과자 저울', 2.2);
    /* 뽑기 기계(남동쪽) */
    const gb = new THREE.Group(); gb.position.set(6.8, 0, 4.8); P.add(gb); gb.add(at(cyl(.4, .5, 1.2, M(0xe53935, { r: .4 }), 16), 0, .6, 0)); gb.add(at(sph(.75, M(0xe1f5fe, { t: true, op: .4, r: .05 }), 20), 0, 1.85, 0)); for (let i = 0; i < 30; i++) { const a2 = rr() * 6.28, rd = rr() * .55, y = 1.4 + rr() * .7; gb.add(at(sph(.1, M([0xffeb3b, 0x42a5f5, 0x66bb6a, 0xff7043, 0xab47bc][i % 5], { r: .3 }), 8), Math.cos(a2) * rd, y, Math.sin(a2) * rd)); } gb.add(at(sph(.2, M(0xe53935), 12), 0, 2.65, 0)); r.handle = new THREE.Group(); r.handle.position.set(0, .9, .45); gb.add(r.handle); r.handle.add(at(box(.36, .06, .06, M(0xb0bec5, { m: .7 })), 0, 0, .02));
    col(6.8, 4.8, .8); obj('gumball', gb, [5.4, 3.6], '사탕 뽑기 기계', 2.2);
    /* 케이크 탁자(가운데 동쪽) */
    const ck = new THREE.Group(); ck.position.set(2.4, 0, 1.4); P.add(ck); ck.add(at(cyl(.9, .9, .08, M(0xffffff, { r: .4 }), 24), 0, .95, 0)); ck.add(at(cyl(.12, .2, .95, M(0xd7a86e), 10), 0, .47, 0));
    for (let i = 3; i < 8; i++) { const sl = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .45, 6, 1, false, i * Math.PI / 4, Math.PI / 4), M(0xf8bbd0, { r: .6 })); sl.position.y = 1.22; ck.add(sl); const top = new THREE.Mesh(new THREE.CylinderGeometry(.61, .61, .04, 6, 1, false, i * Math.PI / 4, Math.PI / 4), M(0xffffff)); top.position.y = 1.46; ck.add(top); ck.add(at(sph(.06, M(0xe53935), 8), Math.sin(i * Math.PI / 4 + .4) * .4, 1.52, Math.cos(i * Math.PI / 4 + .4) * .4)); }
    col(2.4, 1.4, 1.0); obj('cake', ck, [2.4, 3.2], '케이크 탁자', 2.2);
    /* 사탕 컨베이어(북쪽 벽) */
    const cv = new THREE.Group(); cv.position.set(1.4, 0, -5.4); P.add(cv); cv.add(at(box(8, .2, 1.0, M(0x37474f, { r: .5 })), 0, 1.1, 0)); for (const x of [-3.6, 0, 3.6]) cv.add(at(box(.2, 1.1, .8, M(0x546e7a)), x, .55, 0)); r.cvC = []; for (let i = 0; i < 12; i++) { const cc = put(cv, at(sph(.16, M([0xe91e63, 0xfbc02d, 0x26a69a, 0x7b1fa2][i % 4], { r: .3 }), 10), 0, 1.36, 0)); r.cvC.push(cc); }
    cv.add(at(box(1.4, 1.8, 1.4, M(0xff8fb1, { r: .5 })), -4.6, 2.0, 0)); const cvl = label(c, 2.6, .36, '사탕 컨베이어', '#ffffff', '#c2185b', 28); cvl.position.set(0, 2.2, .52); cv.add(cvl); for (let x = -3.6; x <= 3.6; x += .8) col(1.4 + x, -5.4, .55); obj('conveyor', cv, [1.4, -3.8], '사탕 컨베이어', 2.4);
    /* 사다리·밀가루 포대 */
    const ld = new THREE.Group(); ld.position.set(-1.5, 0, 4.6); ld.rotation.z = 0; P.add(ld); for (const x of [-.4, .4]) ld.add(rod(c, [x, 0, 1.0], [x, 4.6, 0], .05, M(0x8d6e63))); for (let i = 1; i < 10; i++) ld.add(rod(c, [-.4, i * .46, 1.0 - i * .1], [.4, i * .46, 1.0 - i * .1], .03, M(0x8d6e63))); obj('ladder', ld, [-1.5, 3.4], '사다리', 1.8);
    const sc = new THREE.Group(); sc.position.set(-7.4, 0, 3.6); P.add(sc); for (let i = 0; i < 5; i++) { const sb = put(sc, at(sph(.5, M(0xfafafa, { r: .95 }), 12), (i % 3) * .8 - .8, .45 + Math.floor(i / 3) * .7, (i % 2) * .4)); sb.scale.set(1, .8, .8); } col(-7.4, 3.6, 1.3); obj('sacks', sc, [-5.8, 3.6], '밀가루 포대', 2.0);
    /* 과자 부스러기 길 */
    const crM = M(0xd7a86e, { r: .9 }); for (let i = 0; i < 40; i++) { const u = i / 39; const x = 7.0 - u * 9.0 + Math.sin(u * 9) * .6, z = 2.8 - u * 7.6 + Math.cos(u * 7) * .4; S.add(at(box(.08 + rr() * .06, .03, .08, crM), x, .02, z)); }
    const crH = new THREE.Group(); crH.position.set(3.4, 0, -.6); P.add(crH); crH.add(hitBox(c, 2, .6, 2)); obj('crumbs', crH, [4.0, .4], '과자 부스러기 길', 2.2);
    /* 문: 북서쪽 가게 문, 동쪽 주방 문 */
    r.dg = new THREE.Group(); r.dg.position.set(-5.6, 0, -6.22); P.add(r.dg); r.dg.add(at(box(2.2, 3.2, .12, M(0x6d4c41, { r: .6 })), 0, 1.6, 0)); r.dleaf = new THREE.Group(); r.dleaf.position.set(-.9, 0, .07); r.dg.add(r.dleaf); r.dleaf.add(at(box(1.8, 2.9, .08, M(0x26a69a, { r: .5 })), .9, 1.45, 0)); r.dleaf.add(at(box(.36, .5, .1, M(0x37474f)), 1.5, 1.5, .02)); for (let i = 0; i < 2; i++) r.dleaf.add(at(box(.1, .14, .02, M(0x000000, { e: 0x69f0ae, ei: .7 })), 1.45 + i * .12, 1.62, .08));
    const dl2 = label(c, 1.8, .34, '🏪 진열 가게', '#ffffff', '#00897b', 30); dl2.position.set(0, 3.4, .07); r.dg.add(dl2); obj('door', r.dg, [-5.6, -4.6], '가게로 가는 창고 문', 2.4);
    const bk = new THREE.Group(); bk.position.set(8.74, 0, 3.4); bk.rotation.y = -Math.PI / 2; P.add(bk); bk.add(at(box(2.0, 3.0, .1, M(0xff8fb1, { r: .6 })), 0, 1.5, 0)); const bkl = label(c, 1.4, .3, '반죽 주방', '#ffffff', '#c2185b', 28); bkl.position.set(0, 3.2, .06); bk.add(bkl); obj('back', bk, [7.4, 3.4], '반죽 주방으로 가는 문', 2.2);
    /* 진저 */
    r.gin = ginger(c, .9); P.add(r.gin.g);
    r.carry = at(new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .22, 6, 1, false, 0, Math.PI / 4), M(0xf8bbd0)), 0, 1.2, .1); r.gin.g.add(r.carry);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { a.toast('반죽 주방으로 올라가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    crumbs(a) { a.done('crumbs'); a.look('🍪 과자 부스러기 길', '<div class="paper">바닥에 <b>생강빵 부스러기</b>와 분홍 <b>케이크 크림</b>이 점점이 이어져요. 발자국은 아주 작고, 쿠키 모양이에요!<br>길은 케이크 탁자를 지나 <b>북쪽 가게 문</b> 아래 틈으로 사라져요.</div><p class="small">과자 도둑은… 혹시 화덕에서 도망친 그 쿠키?</p>', 'crumbs'); },
    candy(a, sel) { if (sel) { a.wrongItem(); return; } a.done('candy'); a.look('🍬 사탕 선반', graphSVG() + '<p class="small">선반 맨 아래 쪽지: “가게로 가는 창고 문 비밀번호 = <b>가장 많은 사탕</b>의 개수”</p>', 'graph'); },
    balance(a, sel) {
      if (a.flag('balance')) { a.toast('저울이 반듯해요.', 1300); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '⚖️ 과자 저울', intro: '<div class="paper">왼쪽 접시에 <b>1 kg 300 g</b> 밀가루, 오른쪽 접시에 <b>700 g</b> 설탕이 있어요.<br>“두 접시를 합한 무게를 <b>g 단위</b>로 쓰면 서랍이 열린다.”</div><p class="small">1 kg = 1000 g</p>', placeholder: '몇 g?', max: 5, answer: ['2000'], wrong: v => { const s = String(v).trim(); return s === '1000' ? '1 kg 300 g은 1300 g이에요!' : s === '1003' || s === '1000700' ? 'kg를 g으로 바꾼 다음 더해 봐요. 1 kg 300 g = 1300 g' : s === '2' ? '단위가 g이에요. 2 kg은 몇 g일까요?' : null; },
        ok: '저울 서랍이 열리고 동전이 굴러 나왔어요!', onSolve: () => { a.setFlag('balance'); a.done('balance'); a.give('coin', '뽑기 기계에 넣을 수 있는 동전이에요.'); } });
    },
    gumball(a, sel) {
      if (a.flag('gumball')) { a.toast('뽑기 기계 안 사탕이 알록달록해요.', 1300); return; }
      if (sel === 'coin') { a.take('coin'); a.setFlag('gumball'); a.done('gumball'); a.good(); const r = a.refsOf(1); if (r) r.gT = 0; a.toast('동전을 넣고 손잡이를 드르륵 돌렸어요!', 1800); setTimeout(() => a.give('candy2', '포장지에 숫자 <b>7</b>이 적혀 있어요.'), 1200); return; } if (sel) { a.wrongItem(); return; }
      a.toast('사탕 뽑기 기계예요. <b>동전</b>을 넣어야 돌릴 수 있어요.', 2000);
    },
    cake(a, sel) {
      if (a.flag('cake')) { a.toast('남은 케이크 다섯 조각이 맛있어 보여요.', 1500); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '🎂 케이크 탁자', intro: cakeSVG() + '<p>케이크가 <b>똑같이 8조각</b>으로 나뉘어 있는데 <b>3조각</b>이 감쪽같이 사라졌어요!</p>', qs: [['남은 케이크는 전체의 얼마일까요?', ['3/8', '5/8', '3/5'], 1], ['남은 케이크와 사라진 케이크 중 더 많은 것은?', ['남은 케이크', '사라진 케이크', '똑같다'], 0]],
        ok: '케이크 접시 밑에서 초콜릿이 나왔어요!', onSolve: () => { a.setFlag('cake'); a.done('cake'); a.give('candy3', '포장지에 숫자 <b>1</b>이 적혀 있어요.'); } });
    },
    door(a, sel) {
      if (a.flag('door2')) { a.toast('진열 가게로 가요.', 900); setTimeout(() => a.goRoom(2), 400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🚪 가게로 가는 창고 문', intro: '<p>두 자리 숫자 자물쇠예요. 문 아래 틈으로 케이크 크림 자국이 이어져요.</p>', placeholder: '숫자', max: 3, answer: '34', wrong: v => { const s = String(v).trim(); return ['32', '25', '18'].includes(s) ? '그 사탕이 가장 많을까요? 다른 사탕도 세어 봐요!' : s === '7' || s === '9' ? '큰 사탕은 10개예요. 큰 사탕 3개와 작은 사탕 4개는?' : null; },
        ok: '딸깍! 문이 열렸어요. 진열 가게로!', onSolve: () => { a.setFlag('door2'); a.done('door'); setTimeout(() => a.goRoom(2), 1300); } });
    },
    conveyor(a) { a.toast('사탕이 줄지어 흘러가요. 졸졸졸~', 1500); },
    ladder(a) { a.toast('높은 선반에 올라가는 사다리예요. 위에는 빈 사탕 병뿐이에요.', 1800); },
    sacks(a) { a.toast('밀가루 포대가 잔뜩! 한 포대에 작은 쿠키 발자국이 찍혀 있어요.', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 1);
    r.cvC.forEach((cc, i) => { cc.position.x = ((tt * .9 + i * .66) % 8) - 4; cc.rotation.x = tt * 3 + i; });
    r.beam.rotation.z = a.flag('balance') ? 0 : -.14 + Math.sin(tt) * .03; r.pans.forEach(p => p.rotation.z = -r.beam.rotation.z);
    if (a.flag('gumball')) { if (r.gT === undefined) r.gT = 9; r.gT += dt; r.handle.rotation.z = -Math.PI * 2 * sm(r.gT, 0, 1.0); }
    /* 진저: 선반 사이를 쪼르르, 케이크 조각을 들고 */
    const G = r.gin; if (!a.flag('door2')) { const ph = tt * .32; const pts = [[6.0, 2.8], [2.6, 3.2], [-.2, .9], [-1.2, -2.2], [-5.2, -4.0], [-1.2, -2.2], [-.2, .9], [2.6, 3.2]]; const n = pts.length; const k = Math.floor(ph) % n, u = ph - Math.floor(ph); const A = pts[k], B = pts[(k + 1) % n]; const e = sm(u, .1, .9);
      G.g.position.set(A[0] + (B[0] - A[0]) * e, Math.abs(Math.sin(tt * 12)) * .1 * (e > 0 && e < 1 ? 1 : 0), A[1] + (B[1] - A[1]) * e); G.g.rotation.y = Math.atan2(B[0] - A[0], B[1] - A[1]); const st = e > 0 && e < 1 ? Math.sin(tt * 16) : 0; G.legs[0].rotation.x = st * .7; G.legs[1].rotation.x = -st * .7; G.arms[0].rotation.x = -2.6; G.arms[1].rotation.x = -2.6;
      if (live && e > 0 && e < 1 && Math.floor(tt * 5) !== r.stp) { r.stp = Math.floor(tt * 5); const d = Math.hypot((S.x ?? 0) - G.g.position.x, (S.z ?? 0) - G.g.position.z); if (d < 7) a.beep(1000 + (r.stp % 2) * 200, .03, 'square', .02); if (!r.seen && d < 5) { r.seen = 1; a.toast('앗! 생강빵 쿠키가 케이크 조각을 머리에 이고 쪼르르~ 선반 사이로 숨었어요!', 2800); } } }
    else G.g.visible = false;
    if (a.flag('door2')) { if (r.dT === undefined) r.dT = 0; r.dT += dt; r.dleaf.rotation.y = -1.5 * sm(r.dT, 0, 1); }
  },
};

/* ===================== 방 3: 진열 가게 ===================== */
const room3 = {
  id: 'shop', name: '진열 가게',
  bounds: { type: 'rect', hw: 9.0, hd: 5.6 },
  start: { x: -5.6, z: -4.2, yaw: -2.6 },
  bg: 0x1a1428, exposure: 1.15, models: [], decoys: ['tree', 'bread', 'window'],
  sparkY: { show: 3.2, register: 2.6, door: 3.4, ginger: 1.8, back: 2.8 },
  intro: '🏪 <b>진열 가게</b><br>반짝이는 크리스마스트리와 설탕 나비 진열장! 큰 창밖으로 눈 오는 광장이 보여요. 그런데 계산대 뒤에서 무언가 <b>쏙</b> 고개를 내밀었어요…',
  hints: [
    '계산대 뒤를 살펴 과자 도둑의 정체를 확인해요. 동쪽 <b>나비 진열장</b>을 먼저 열면 계산대 사용법이 나와요.',
    '나비 진열장은 배추흰나비가 자라는 차례대로 눌러요. 계산대 화면의 그림 순서대로, 사탕에 적힌 숫자를 넣어요(소지품을 눌러 숫자 확인).',
    '나비: 알 → 애벌레 → 번데기 → 어른벌레. 계산대: 🍬7 🍫1 🍭4 → <b>714</b>. 가게 열쇠를 골라 남쪽 큰 문을 눌러요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(3301);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 5.2;
    P.add(new THREE.HemisphereLight(0xfff3e0, 0x4a3a50, .8)); P.add(new THREE.AmbientLight(0x806a7a, .3));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(18.4, 11.6), M(0xffffff, { r: .55, map: plankTex(c, [3, 2], [200, 150, 104], { n: 8 }) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: stripeWall(c, '#fff3e0', '#ffe0b2', [5, 1]) });
    S.add(plane(c, 18.4, H, wM, 0, H / 2, -5.8, 0)); S.add(plane(c, 11.6, H, wM, -9.2, H / 2, 0, Math.PI / 2)); S.add(plane(c, 11.6, H, wM, 9.2, H / 2, 0, -Math.PI / 2));
    for (const x of [-8.2, -1.6, 1.6, 8.2]) S.add(at(box(x === -1.6 || x === 1.6 ? .4 : 2.0, H, .3, M(0xfff3e0, { r: .8 })), x, H / 2, 5.8)); S.add(at(box(18.4, H - 4.0, .3, M(0xfff3e0)), 0, H - (H - 4.0) / 2, 5.8)); for (const x of [-4.5, 4.5]) S.add(at(box(5.4, .7, .3, M(0xffe0b2)), x, .35, 5.8));
    for (const x0 of [-7.2, 1.8]) { const gl = put(S, at(box(5.4, 3.3, .05, M(0xb3e5fc, { t: true, op: .14, r: .05 })), x0 + 2.7, 2.35, 5.82)); } for (let z = -8.2; z <= 8.2; z += .5) col(z, 5.8, .3);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(18.4, 11.6), M(0xfffaf2, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    for (const [x, z] of [[-4, -1], [4, -1], [0, 2.4]]) { S.add(rod(c, [x, H, z], [x, H - 1.1, z], .01, M(0x333333), 3)); S.add(at(cyl(.15, .55, .4, M(0xff8fb1, { r: .5 }), 16), x, H - 1.3, z)); const L = new THREE.PointLight(0xfff0d6, 12, 12, 1.3); L.position.set(x, H - 1.6, z); P.add(L); }
    /* 바깥 광장(눈·집·전구) */
    const X = new THREE.Group(); P.add(X); X.add(skySphere(c, starSkyTex(c, 3311), 64)); const sn = new THREE.Mesh(new THREE.PlaneGeometry(70, 40), M(0xffffff, { r: .9, map: noiseTex(c, [10, 6], [236, 242, 250], 10, 1600, 3) })); sn.rotation.x = -Math.PI / 2; sn.position.set(0, -.01, 26); X.add(sn);
    for (let i = 0; i < 9; i++) { const hx = -18 + i * 4.6, hz = 21 + (i % 2) * 2; const hg = new THREE.Group(); hg.position.set(hx, 0, hz); X.add(hg); hg.add(at(box(3.4, 3.4, 3, M([0xffcc80, 0xef9a9a, 0x90caf9, 0xa5d6a7][i % 4], { r: .8 })), 0, 1.7, 0)); const rf = put(hg, new THREE.Mesh(new THREE.ConeGeometry(2.7, 1.8, 4), M(0xffffff, { r: .8 }))); rf.rotation.y = Math.PI / 4; rf.position.y = 4.3; hg.add(at(box(.7, .7, .05, M(0x332200, { e: 0xffc46b, ei: 1.2 })), -.7, 2.0, -1.52)); hg.add(at(box(.7, .7, .05, M(0x332200, { e: 0xffc46b, ei: 1.2 })), .7, 2.0, -1.52)); }
    const xt = new THREE.Group(); xt.position.set(0, 0, 18); X.add(xt); for (let i = 0; i < 5; i++) xt.add(at(new THREE.Mesh(new THREE.ConeGeometry(2.6 - i * .45, 2.0, 12), M(0x2e7d32, { r: .8 })), 0, 1.4 + i * 1.3, 0)); xt.add(at(sph(.4, M(0xffeb3b, { e: 0xffeb3b, ei: 1.5 }), 10), 0, 8.2, 0));
    r.bulbs = []; for (const [a0, b0] of [[[-14, 4.2, 13], [14, 4.2, 13]], [[-14, 4.6, 16], [14, 4.6, 16]]]) { const bs = bulbString(c, a0, b0, 30, .9, [0xff5252, 0xffeb3b, 0x69f0ae, 0x40c4ff]); X.add(bs.g); r.bulbs.push(...bs.mats); }
    const pl = new THREE.PointLight(0xfff0c8, 14, 30, 1.2); pl.position.set(0, 6, 13); X.add(pl);
    r.snow = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xffffff, size: .09, transparent: true, opacity: .9, depthWrite: false })); { const n = 700, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = (rr() - .5) * 40; pos[i * 3 + 1] = rr() * 12; pos[i * 3 + 2] = 6.5 + rr() * 22; } r.snow.geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3)); } r.snow.frustumCulled = false; X.add(r.snow);
    r.crowd = []; for (let i = 0; i < 7; i++) { const p = person(c, { top: [0xe53935, 0x1e88e5, 0x43a047, 0xffb300, 0x8e24aa, 0x00897b, 0xf06292][i], bot: 0x37474f, hair: [0x3e2723, 0x212121, 0x5d4037][i % 3], cap: i % 3 === 0 ? 0xc62828 : null, s: i % 2 ? .75 : 1 }); p.g.position.set(-4.2 + i * 1.4, 0, 12.0 + (i % 2) * .8); p.g.rotation.y = Math.PI; p.g.visible = false; X.add(p.g); r.crowd.push(p); }
    r.gma = grandma(c); r.gma.g.position.set(.2, 0, 10.4); r.gma.g.rotation.y = Math.PI; r.gma.g.visible = false; X.add(r.gma.g); r.cakeOut = new THREE.Group(); r.cakeOut.position.set(.2, 1.0, 10.05); X.add(r.cakeOut); r.cakeOut.add(at(cyl(.5, .5, .5, M(0xf8bbd0, { r: .6 }), 20), 0, 0, 0)); r.cakeOut.add(at(cyl(.36, .36, .3, M(0xffffff, { r: .6 }), 20), 0, .4, 0)); r.candles = []; for (let i = 0; i < 5; i++) { const an = i * 1.2566; r.cakeOut.add(at(cyl(.025, .025, .2, M(0x42a5f5), 6), Math.cos(an) * .22, .65, Math.sin(an) * .22)); const fl2 = at(sph(.04, M(0xffeb3b, { e: 0xffa000, ei: 2 }), 6), Math.cos(an) * .22, .78, Math.sin(an) * .22); r.cakeOut.add(fl2); r.candles.push(fl2); } r.cakeOut.visible = false;
    r.ban = label(c, 5.0, .8, '🎂 생일 축하해! 🎂', '#e91e63', '#ffffff', 48); r.ban.position.set(0, 4.0, 13.2); r.ban.rotation.y = Math.PI; r.ban.visible = false; X.add(r.ban);
    r.fw = fireworks(c); r.fw.g.position.set(0, -8, 30); X.add(r.fw.g);
    /* 큰 문(남쪽 가운데) */
    r.dg = new THREE.Group(); r.dg.position.set(0, 0, 5.78); P.add(r.dg); r.leaves = [-1, 1].map(s => { const hg = new THREE.Group(); hg.position.set(s * 1.4, 0, 0); r.dg.add(hg); hg.add(at(box(1.38, 3.8, .1, M(0x8d6e63, { r: .6 })), -s * .69, 1.9, 0)); hg.add(at(box(1.0, 2.0, .11, M(0xb3e5fc, { t: true, op: .3 })), -s * .69, 2.3, 0)); hg.add(at(sph(.07, M(0xffc107, { m: .6 }), 8), -s * 1.2, 1.7, -.08)); return hg; });
    const bell = at(sph(.14, M(0xffc107, { m: .7, r: .3 }), 10), .3, 4.05, -.1); r.dg.add(bell); r.bell = bell; const dsg = label(c, 2.8, .44, '🧁 마법 과자 공방', '#4e342e', '#ffcc80', 32); dsg.position.set(0, 4.45, -.17); dsg.rotation.y = Math.PI; r.dg.add(dsg);
    obj('door', r.dg, [0, 3.8], '가게 큰 문', 2.6);
    /* 나비 진열장(동쪽) */
    const sc = new THREE.Group(); sc.position.set(8.4, 0, -.6); sc.rotation.y = -Math.PI / 2; P.add(sc); sc.add(at(box(3.6, 1.0, 1.2, M(0xffffff, { r: .5 })), 0, .5, 0)); sc.add(at(box(3.6, 1.6, 1.2, M(0xe1f5fe, { t: true, op: .25, r: .05 })), 0, 1.8, 0)); sc.add(at(box(3.7, .1, 1.3, M(0xff8fb1)), 0, 2.65, 0));
    const stages = [[-1.2, 'egg'], [-.4, 'larva'], [.4, 'pupa'], [1.2, 'adult']]; stages.forEach(([x, k]) => { const pd = at(cyl(.3, .3, .06, M(0xffffff, { r: .3 }), 16), x, 1.04, 0); sc.add(pd); });
    sc.add(at(sph(.1, M(0xfff9c4, { r: .3 }), 10), -1.2, 1.15, 0)); const lv = new THREE.Group(); lv.position.set(-.4, 1.12, 0); sc.add(lv); for (let i = 0; i < 6; i++) lv.add(at(sph(.06, M(0x7cb342, { r: .5 }), 8), -.17 + i * .07, Math.abs(Math.sin(i)) * .03, 0)); { const pp = at(sph(.08, M(0xc5e1a5, { r: .5 }), 10), .4, 1.25, 0); pp.scale.set(.8, 1.8, .8); sc.add(pp); }
    r.fly = new THREE.Group(); r.fly.position.set(1.2, 1.3, 0); sc.add(r.fly); r.wings = [-1, 1].map(s => { const wg = new THREE.Group(); r.fly.add(wg); const w = put(wg, at(new THREE.Mesh(new THREE.CircleGeometry(.18, 16), M(0xffffff, { side: THREE.DoubleSide, r: .4 })), s * .16, 0, 0)); w.scale.y = 1.3; return wg; });
    r.caseLock = at(box(.3, .3, .1, M(0xffc107, { m: .6 })), 0, 1.3, .62); sc.add(r.caseLock); const scl = label(c, 2.2, .36, '🦋 설탕 나비 진열장', '#ffffff', '#c2185b', 28); scl.position.set(0, 2.95, .55); sc.add(scl);
    col(8.4, -2.0, .8); col(8.4, -.6, .8); col(8.4, .8, .8); obj('show', sc, [6.6, -.6], '설탕 나비 진열장', 2.4);
    /* 계산대(서쪽) */
    const rg = new THREE.Group(); rg.position.set(-7.4, 0, .6); P.add(rg); rg.add(at(box(1.6, 1.2, 4.6, M(0xc58b5a, { r: .6 })), 0, .6, 0)); rg.add(at(box(1.8, .1, 4.8, M(0xfafafa, { r: .3 })), 0, 1.25, 0)); const reg = new THREE.Group(); reg.position.set(.1, 1.3, -.6); rg.add(reg); reg.add(at(box(1.0, .6, 1.0, M(0x37474f, { r: .4, m: .4 })), 0, .3, 0)); r.drawer = at(box(.9, .2, .9, M(0x546e7a)), .1, .1, 0); reg.add(r.drawer);
    const rs = screen(c, .7, .3, 210, 90, (g, w, h) => { g.fillStyle = '#10251a'; g.fillRect(0, 0, w, h); g.font = '52px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🍬🍫🍭', w / 2, h / 2); }); rs.position.set(.52, .75, 0); rs.rotation.y = Math.PI / 2; reg.add(rs);
    for (let i = 0; i < 4; i++) rg.add(at(cyl(.22, .22, .35, M(0xffffff, { t: true, op: .4 }), 12), 0, 1.48, .6 + i * .5));
    col(-7.4, -1.2, .9); col(-7.4, .6, .9); col(-7.4, 2.4, .9); obj('register', rg, [-5.6, -.2], '계산대', 2.4);
    /* 빵 진열대(북쪽)·크리스마스트리(북동쪽) */
    const bs = new THREE.Group(); bs.position.set(-1.6, 0, -5.2); P.add(bs); for (let i = 0; i < 3; i++) { bs.add(at(box(6.0, .1, 1.0, M(0x8d6e63)), 0, .9 + i * .9, 0)); for (let k = 0; k < 8; k++) { const br = put(bs, at(sph(.22, M([0xd7a86e, 0xc58b5a, 0xffcc80][(k + i) % 3], { r: .8 }), 10), -2.6 + k * .74, 1.1 + i * .9, 0)); br.scale.set(1.4, .7, .9); } } bs.add(at(box(6.2, 2.9, .1, M(0x6d4c41)), 0, 1.6, -.5)); for (let x = -4.4; x <= 1.2; x += .8) col(x, -5.2, .6); obj('bread', bs, [-1.6, -3.6], '빵 진열대', 2.2);
    const tr = new THREE.Group(); tr.position.set(6.6, 0, -4.4); P.add(tr); for (let i = 0; i < 4; i++) tr.add(at(new THREE.Mesh(new THREE.ConeGeometry(1.6 - i * .32, 1.3, 12), M(0x2e7d32, { r: .8 })), 0, 1.0 + i * .85, 0)); r.orn = []; for (let i = 0; i < 16; i++) { const an = i * 2.4, y = .8 + (i / 16) * 3.0, rd = 1.4 - (i / 16) * 1.1; const m = M([0xff5252, 0xffeb3b, 0x40c4ff, 0xffffff][i % 4], { e: [0xff5252, 0xffeb3b, 0x40c4ff, 0xffffff][i % 4], ei: .6 }); tr.add(at(sph(.09, m, 8), Math.cos(an) * rd, y, Math.sin(an) * rd)); r.orn.push(m); } tr.add(at(sph(.22, M(0xffeb3b, { e: 0xffd600, ei: 1.5 }), 10), 0, 4.6, 0)); col(6.6, -4.4, 1.4); obj('tree', tr, [5.4, -2.8], '크리스마스트리', 2.2);
    const wH = new THREE.Group(); wH.position.set(-4.5, 0, 5.5); P.add(wH); wH.add(hitBox(c, 5, 3.4, .3)); obj('window', wH, [-4.5, 4.2], '큰 창', 2.2);
    /* 창고 문(북서쪽) */
    const bk = new THREE.Group(); bk.position.set(-6.4, 0, -5.78); P.add(bk); bk.add(at(box(2.0, 3.0, .1, M(0x26a69a, { r: .5 })), 0, 1.5, 0)); const bkl = label(c, 1.4, .3, '과자 창고', '#ffffff', '#00897b', 28); bkl.position.set(0, 3.2, .06); bk.add(bkl); obj('back', bk, [-6.4, -4.4], '과자 창고로 가는 문', 2.2);
    /* 계산대 뒤 진저 */
    r.gin = ginger(c, .95); r.gin.g.position.set(-8.4, 0, 3.4); r.gin.g.rotation.y = Math.PI / 2; P.add(r.gin.g); const gH = new THREE.Group(); gH.position.set(-8.2, 0, 3.4); P.add(gH); gH.add(hitBox(c, 1.0, 1.4, 1.0)); obj('ginger', gH, [-6.4, 3.6], '계산대 뒤', 2.4);
    r.slices = new THREE.Group(); r.slices.position.set(-8.4, 0, 4.6); P.add(r.slices); for (let i = 0; i < 3; i++) { const s2 = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .45, 6, 1, false, 0, Math.PI / 4), M(0xf8bbd0)); s2.position.set(0, .25 + i * .47, 0); s2.rotation.y = i * .5; r.slices.add(s2); }
    r.conf = confetti(c, 180); r.conf.g.visible = false; P.add(r.conf.g); r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { if (a.flag('exit')) return; a.toast('과자 창고로 가요.', 900); setTimeout(() => a.goRoom(1), 400); },
    ginger(a, sel) {
      if (a.flag('ginger')) { a.toast('진저: “쉿! 이따 깜짝 놀랄 일이 있을 거야. 히히!”', 2000); return; } if (sel) { a.wrongItem(); return; }
      a.setFlag('ginger'); a.done('ginger'); a.look('🍪 과자 도둑의 정체!', '<div class="paper" style="line-height:1.8">계산대 뒤에 숨어 있던 건 화덕에서 도망친 <b>생강빵 쿠키 ‘진저’</b>! 옆에는 사라졌던 <b>케이크 세 조각</b>이 차곡차곡 쌓여 있어요.<br><i>“히익, 들켰다! 과자를 훔친 게 아니야! 할머니 심부름이야. 케이크 조각이랑 사탕을 모아서… 아차, 비밀인데!”</i><br><i>“계산대 서랍에 <b>가게 열쇠</b>가 있어. 문을 열면 다 알게 될 거야. 히히!”</i></div><p class="small">진저는 도둑이 아니었어요. 그런데 할머니는 무엇을 준비하고 계신 걸까요?</p>', 'ginger');
    },
    show(a, sel) {
      if (a.flag('show')) { a.toast('진열장 속 설탕 나비가 팔랑팔랑 날갯짓해요.', 1600); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'order', title: '🦋 설탕 나비 진열장', intro: '<div class="paper">진열장 자물쇠: “배추흰나비가 <b>자라는 차례대로</b> 단추를 누르면 진열장이 열린다.”</div><p class="small">진열장 안에 설탕으로 만든 알, 애벌레, 번데기, 나비가 놓여 있어요.</p>', items: BUTTERFLY.map(([k, n, e]) => ({ k, n, e })), order: BUTTERFLY.map(b => b[0]),
        ok: '진열장이 열리고 설탕 나비가 팔랑팔랑 날아올랐어요! 쪽지가 있어요.', onSolve: () => { a.setFlag('show'); a.done('show'); const r = a.refsOf(2); if (r) r.sT = 0; setTimeout(() => a.look('📝 계산대 사용법', '<div class="paper">“계산대 화면의 <b>그림 순서대로</b>, 사탕 포장지에 적힌 숫자를 누르면 서랍이 열려요. 가게 열쇠는 서랍 안에! — 할머니”</div>', 'regnote'), 1400); } });
    },
    register(a, sel) {
      if (a.flag('register')) { a.toast('계산대 서랍이 열려 있어요.', 1300); return; } if (sel) { a.wrongItem(); return; }
      if (!a.flag('show')) { a.look('🧾 계산대', '<p>계산대 화면에 <b>🍬 🍫 🍭</b> 그림 세 개가 떠 있어요. 어떻게 쓰는지 모르겠어요.</p><p class="small">가게 어딘가에 사용법 쪽지가 있을 거예요.</p>'); return; }
      const n = ['candy1', 'candy2', 'candy3'].filter(k => a.has(k)).length;
      a.lock({ type: 'number', title: '🧾 계산대', intro: `<div class="paper" style="text-align:center;font-size:32px">🍬 🍫 🍭</div><p class="small">가진 사탕 ${n}/3 (소지품을 눌러 숫자를 확인해요)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '714', wrong: v => { const s = String(v).trim(); return s === '471' || s === '417' || s === '174' ? '화면 그림 순서를 다시 봐요. 🍬 → 🍫 → 🍭 차례!' : s === '12' ? '더하는 게 아니라, 숫자를 차례로 늘어놓아요.' : null; },
        ok: '띠링! 서랍이 열리고 가게 열쇠가 나왔어요!', onSolve: () => { a.setFlag('register'); a.done('register'); a.give('shopkey', '가게 큰 문 열쇠예요!'); } });
    },
    door(a, sel) {
      if (a.flag('exit')) return;
      if (sel === 'shopkey') { a.take('shopkey'); a.setFlag('exit'); a.done('door'); a.good(); const r = a.refsOf(2); if (r) r.eT = 0; a.toast('딸랑딸랑! 가게 문이 열렸어요!', 1600); return; } if (sel) { a.wrongItem(); return; }
      a.toast(a.has('shopkey') ? '🗝️ 가게 열쇠를 골라 문을 눌러요!' : '가게 큰 문이 잠겨 있어요. 창밖 광장에 사람들이 모여 있는 것 같아요…', 2400);
    },
    tree(a) { a.toast('반짝반짝 크리스마스트리! 꼭대기 별이 빛나요.', 1600); },
    bread(a) { a.toast('갓 구운 빵 냄새~ 냠냠, 하지만 단서는 없어요.', 1600); },
    window(a) { a.toast('눈 오는 광장에 마을 사람들이 몰래몰래 모이고 있어요. 무슨 일일까요?', 2200); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2);
    const p = r.snow.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * (.8 + (i % 5) * .15); if (y < 0) y += 12; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(tt + i) * dt * .1); } p.needsUpdate = true;
    r.bulbs.forEach((m, i) => m.emissiveIntensity = 1 + .6 * Math.sin(tt * 3 + i)); r.orn.forEach((m, i) => m.emissiveIntensity = .4 + .5 * Math.max(0, Math.sin(tt * 2 + i)));
    const G = r.gin; if (!a.flag('ginger')) { const pk = Math.max(0, Math.sin(tt * .9)); G.g.position.set(-8.4, -.5 + pk * .55, 3.4); G.head.rotation.z = Math.sin(tt * 2) * .2; } else if (!a.flag('exit')) { G.g.position.set(-7.0, Math.abs(Math.sin(tt * 4)) * .08, 3.4); G.arms[1].rotation.x = -2.6 + Math.sin(tt * 8) * .4; G.g.rotation.y = Math.PI / 2; }
    if (a.flag('show')) { if (r.sT === undefined) r.sT = 9; r.sT += dt; r.caseLock.visible = false; const u = sm(r.sT, 0, 2.5); r.fly.position.set(1.2, 1.3 + u * .7 + Math.sin(tt * 2) * .1, Math.sin(tt) * .2 * u); r.wings.forEach((w, i) => w.rotation.y = (i ? -1 : 1) * (.2 + Math.abs(Math.sin(tt * 10)) * .9)); } else r.wings.forEach(w => w.rotation.y = 0);
    if (a.flag('register')) r.drawer.position.x = Math.min(.5, r.drawer.position.x + dt);
    /* 탈출: 문 열고 광장으로 → 깜짝 생일 파티 */
    if (a.flag('exit')) { if (r.eT === undefined) r.eT = 0; r.eT += dt; const t = r.eT; r.leaves[0].rotation.y = 1.6 * sm(t, 0, 1.3); r.leaves[1].rotation.y = -1.6 * sm(t, 0, 1.3); r.bell.rotation.z = Math.sin(t * 20) * .5 * Math.max(0, 1 - t);
      if (t > .8 && !modalOn()) { const x0 = r.x0 ?? (r.x0 = S.x ?? 0), z0 = r.z0 ?? (r.z0 = S.z ?? 3.8); const u = sm(t, 1.0, 4.0); camApply(r, a, { x: x0 + (0 - x0) * u, z: z0 + (8.4 - z0) * u, yaw: Math.PI + Math.sin(tt * .3) * .05 * sm(t, 6, 8), pitch: .02 + sm(t, 7, 10) * .25 }, 0); }
      if (t > 2.6) { r.crowd.forEach((pp, i) => { pp.g.visible = true; pp.arms[i % 2].rotation.x = -2.6 + Math.sin(tt * 6 + i) * .4; pp.g.position.y = Math.abs(Math.sin(tt * 5 + i)) * .1; }); r.gma.g.visible = true; r.gma.arms[1].rotation.x = -2.5 + Math.sin(tt * 5) * .3; r.cakeOut.visible = true; r.ban.visible = t > 3.4; r.candles.forEach((f, i) => f.scale.setScalar(.8 + .3 * Math.sin(tt * 20 + i))); G.g.visible = true; G.g.position.set(.9 + 0, Math.abs(Math.sin(tt * 6)) * .2, 10.3); G.g.rotation.y = Math.PI; G.arms[0].rotation.x = -2.8; G.arms[1].rotation.x = -2.8; }
      if (t > 3.4 && !r.cf) { r.cf = 1; confBurst(r.conf, { x: 0, y: 3.5, z: 10.5 }, 4, 6); a.toast('“짜잔! 생일 축하해!” 할머니와 마을 사람들, 그리고 진저까지!', 3400); }
      const notes = [392, 392, 440, 392, 523, 494, 392, 392, 440, 392, 587, 523]; const n = Math.floor((t - 3.6) / .42); if (live && n >= 0 && n < notes.length && r.nn !== n) { r.nn = n; a.beep(notes[n], .35, 'triangle', .05); }
      confStep(r.conf, dt); fwStep(r.fw, t - 6.5, live, a); fadeTo(r, sm(t, 12.6, 13.8)); if (t > 14 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); } }
    else camApply(r, a, null);
  },
};

export default {
  id: 'g3-bakery-3d', saveVer: 2, title: '마법 과자 공방 대소동', emoji: '🧁', subtitle: '3학년 · 수학 · 과학', grade: 3, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ff7aa8', night: '#3a1d2b', panel: 'rgba(70,30,52,.9)', box1: '#4a2538', box2: '#331827', line: 'rgba(255,143,177,.45)', btnink: '#3a0d22', btnshadow: '#c2457a' },
  story: `<p>크리스마스 과자 축제 전날 밤, 파티시에 할머니의 <b>마법 과자 공방</b>. 할머니는 <b>“쿠키 열쇠를 구워 둬”</b>라는 쪽지만 남기고 어디론가 사라졌어요.</p><p>그런데 창고에서는 <b>바스락바스락</b> 과자 먹는 소리, 케이크는 세 조각이 감쪽같이 없어졌어요. <b>과자 도둑</b>이 있는 걸까요?</p><p><b>반죽 주방 ↔ 과자 창고 ↔ 진열 가게</b>를 오가며 수수께끼를 풀고 가게 문을 열어요. 물건은 <b>골라서</b> 쓰거나 <b>두 개를 합칠</b> 수 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>가게 문이 열리자 눈 오는 광장에 불빛이 반짝! 할머니와 마을 사람들, 그리고 생강빵 쿠키 진저가 케이크를 들고 외쳐요. <b>“생일 축하해!”</b> 🎂</p><p>할머니: <i>“자석, 곱셈, 시각, 무게, 그래프, 분수, 나비 한살이까지! 오늘의 주인공은 꼬마 파티시에 너란다.”</i> 진저가 찡긋 윙크해요. 🍪</p>`,
  titles: ['🏆 전설의 파티시에', '👩‍🍳 수석 제빵사', '🍪 진저의 단짝', '🎂 오늘의 주인공'],
  items: {
    flour: { n: '밀가루', e: '🌾', d: '반죽에 꼭 필요해요.' },
    egg: { n: '달걀', e: '🥚', d: '반죽에 넣을 수 있어요.' },
    dough: { n: '쿠키 반죽', e: '🥣', d: '화덕에 넣어 구울 수 있어요.' },
    cookiekey: { n: '쿠키 열쇠', e: '🍪', d: '쿠키 모양 열쇠예요. 창고 문에 맞을 것 같아요.' },
    candy1: { n: '막대사탕', e: '🍭', d: '막대에 숫자 <b>4</b>가 적혀 있어요.' },
    coin: { n: '동전', e: '🪙', d: '뽑기 기계에 넣을 수 있어요.' },
    candy2: { n: '알사탕', e: '🍬', d: '포장지에 숫자 <b>7</b>이 적혀 있어요.' },
    candy3: { n: '초콜릿', e: '🍫', d: '포장지에 숫자 <b>1</b>이 적혀 있어요.' },
    shopkey: { n: '가게 열쇠', e: '🗝️', d: '가게 큰 문 열쇠예요!' },
  },
  combos: [['flour', 'egg', 'dough', '밀가루와 달걀을 섞어 쿠키 반죽을 만들었어요!']],
  rooms: [room1, room2, room3],
};
