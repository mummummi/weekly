/* 5학년 「해적선 보물 대탈출」 (새 버전) — 방 3개 (선장실 ↔ 화물 창고 ↔ 갑판)
   현장 체험 학습으로 간 항구의 해적선 체험관 ‘검은 갈매기호’. 구경하던 중 밧줄이 툭! 풀리더니 배가 바다로 둥실 떠내려가요.
   어디선가 들려오는 “닻을 올려라! 꽥!” — 전설 속 유령 선장의 목소리일까요?
   방 1 선장실(16 × 10 m, 흔들리는 등불, 선미 창으로 넘실대는 바다, 지도 탁자·물약 찬장·선장의 보물상자)
     물약 찬장(order 진한 용액부터) → 돋보기 · 돋보기 + 지도 탁자 → 항해 일지 깨알 글씨(45 km ÷ 3시간)
     선장의 보물상자(dial 24·36의 최대공약수 12 / 8·12의 최소공배수 24 → 1224) → 쇠갈고리 + ⚓ 3 · 문(15)
   방 2 화물 창고(18 × 12 m, 짐 상자 더미·평균 저울·물통·흔들리는 해먹)
     짐 상자(pick 정육면체 전개도) → 밧줄 · 평균 저울(12.5) → 🦜 8 · 물통 라벨(match 크기가 같은 분수) → 🐚 5
     반전 ① 유령 선장의 목소리 = 해먹 속 앵무새 ‘키키’. 매듭 풀기 놀이를 하다 항구의 밧줄까지 풀어 버렸어요!
     녹슨 문 + 쇠갈고리 → 갑판
   방 3 갑판(9 × 26 m, 높이 12 m 돛대와 돛, 망원대, 배종, 대포, 조타륜, 사방이 바다)
     쇠갈고리 + 밧줄 → 갈고리 밧줄 → 돛대 → 망원대까지 올라가 바다 위 화살표 바위 길(⬆ ⬆ ➡ ⬇ ➡)
     배종(quiz 가능성) → ☠️ 1 · 금화 보물상자(🦜 ⚓ ☠️ 🐚 → 8315) → 키 손잡이 · 조타륜 + 손잡이 → 뱃길 입력
     반전 ② 지도 속 ‘보물섬’은 학교 친구들과 선생님이 기다리는 바닷가 캠프장. 보물은 친구들이 준비한 환영 불꽃놀이!
   교과: 수학(최대공약수·최소공배수, 평균, 직육면체의 전개도, 크기가 같은 분수, 가능성) · 과학(용액의 진하기) · 속력 */
import { TXT, label, screen, plane, sm, sprite, glowTex, plankTex, noiseTex, person, skySphere, roundTree, railing, fader, fadeTo, flatten, hitBox, modalOn, camApply, fireworks, fwStep, rr, setSeed } from '../engine/kit2.js?v=22';
const put = (p, o) => (p.add(o), o);

const NETS = { cross: [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], zig: [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]], block: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], line: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [2, 0]] };
const netSvg = k => `<svg viewBox="0 0 90 60"><rect width="90" height="60" rx="8" fill="#2a1d12"/>${NETS[k].map(([x, y]) => `<rect x="${6 + x * 15}" y="${8 + y * 15}" width="14" height="14" fill="#e8c48a" stroke="#7a4a2a"/>`).join('')}</svg>`;
const ARROWS = ['up', 'up', 'right', 'down', 'right'];
const POTIONS = [['a', '물 100mL + 설탕 4숟가락'], ['b', '물 50mL + 설탕 3숟가락'], ['c', '물 200mL + 설탕 6숟가락'], ['d', '물 50mL + 설탕 5숟가락']];
const woodF = (c, rep) => plankTex(c, rep, [150, 100, 60], { n: 8 });
const woodW = (c, rep) => plankTex(c, rep, [110, 70, 40], { n: 6, vert: false });
function seaTex(c) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#1d6fa5'; g.fillRect(0, 0, w, h); for (let i = 0; i < 140; i++) { const x = rr() * w, y = rr() * h, l = 10 + rr() * 26; g.strokeStyle = `rgba(255,255,255,${.12 + rr() * .25})`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 4, x + l, y); g.stroke(); } }, [60, 60]); }
function skyTex(c) { return c.ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3d8fd6'); gr.addColorStop(.45, '#a9d8f5'); gr.addColorStop(.5, '#fbe7c6'); gr.addColorStop(.52, '#2a7ab0'); gr.addColorStop(1, '#14507a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }); }
function ocean(c, P, y) { const { THREE, M } = c; const t = seaTex(c); const m = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshBasicMaterial({ map: t, fog: false })); m.rotation.x = -Math.PI / 2; m.position.y = y; P.add(m); P.add(skySphere(c, skyTex(c), 260)); return { m, t }; }
function island(c, s, beach) { const { THREE, M, at } = c; const g = new THREE.Group(); const sand = new THREE.Mesh(new THREE.SphereGeometry(s, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(0xf0d9a0, { r: 1 })); sand.scale.y = .18; g.add(sand); const hill = new THREE.Mesh(new THREE.SphereGeometry(s * .62, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(0x4e9a4a, { r: 1 })); hill.scale.y = .55; hill.position.z = beach ? -s * .25 : 0; g.add(hill); for (let i = 0; i < (beach ? 9 : 4); i++) { const pt = palm(c, 4 + rr() * 2); const ang = rr() * Math.PI * 2, rad = s * (.45 + rr() * .3); pt.position.set(Math.cos(ang) * rad, s * .08, Math.sin(ang) * rad * (beach ? .6 : 1) - (beach ? s * .2 : 0)); g.add(pt); } return g; }
function palm(c, h) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const tr = at(cyl(.12, .2, h, M(0x8d6e4a, { r: .9 }), 7), 0, h / 2, 0); tr.rotation.z = .12; g.add(tr); for (let i = 0; i < 6; i++) { const lf = new THREE.Mesh(new THREE.ConeGeometry(.35, 2.4, 4), M(0x3d8b3d, { r: .9 })); lf.position.set(Math.cos(i) * .9 + .25, h - .1, Math.sin(i) * .9); lf.rotation.set(Math.sin(i) * 1.2, 0, -Math.cos(i) * 1.2 - Math.PI / 2 * 0); lf.rotation.z = Math.PI / 2 + .35; lf.rotation.y = -i; g.add(lf); } return g; }
function lantern(c, P, x, y, z) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); g.position.set(x, y, z); P.add(g); g.add(at(cyl(.01, .01, .5, M(0x222222), 4), 0, -.25, 0)); const body = new THREE.Group(); body.position.y = -.5; g.add(body); body.add(at(box(.28, .38, .28, M(0x3a2a1a, { r: .6 })), 0, -.2, 0)); body.add(at(box(.22, .3, .3, M(0xffd27a, { e: 0xffb040, ei: 1.4 })), 0, -.2, 0)); body.add(at(box(.3, .3, .22, M(0xffd27a, { e: 0xffb040, ei: 1.4 })), 0, -.2, 0)); const L = new THREE.PointLight(0xffb560, 6, 9, 1.4); L.position.y = -.7; g.add(L); return g; }
function barrelM(c, col = 0x8a5a34) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector2(.32 + Math.sin(t * Math.PI) * .06, t * .9)); } g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 16), M(col, { r: .85 }))); for (const y of [.12, .78]) g.add(at(cyl(.35, .35, .05, M(0x444444, { r: .5 }), 16), 0, y, 0)); g.add(at(cyl(.32, .32, .02, M(0x6d4426), 16), 0, .9, 0)); return g; }
function crate(c, s, col = 0xa0723f) { const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(at(box(s, s, s, M(col, { r: .9 })), 0, s / 2, 0)); for (const y of [.06, s - .06]) for (const k of [-1, 1]) { g.add(at(box(s + .02, .08, .08, M(0x6d4426)), 0, y, k * s / 2)); g.add(at(box(.08, .08, s + .02, M(0x6d4426)), k * s / 2, y, 0)); } return g; }
function parrot(c) { const pm = c.MD ? c.MD('parrot') : null; if (pm) { const g = new c.THREE.Group(); g.add(pm); const B = n => c.byName(pm, n) || new c.THREE.Group(); return { g, head: B('parrot_head'), wings: [B('parrot_wing0'), B('parrot_wing1')] }; } const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const red = M(0xe53935, { r: .7 }); const body = at(sph(.18, red, 12), 0, .25, 0); body.scale.set(.9, 1.3, .9); g.add(body); const head = new THREE.Group(); head.position.set(0, .5, .04); g.add(head); head.add(at(sph(.13, red, 12), 0, 0, 0)); head.add(at(sph(.08, M(0xffffff), 10), 0, .0, .07)); const bk = new THREE.Mesh(new THREE.ConeGeometry(.05, .14, 8), M(0xffc107)); bk.position.set(0, -.03, .15); bk.rotation.x = Math.PI / 2 + .5; head.add(bk); for (const k of [-1, 1]) head.add(at(sph(.022, M(0x111111), 6), k * .06, .03, .1)); const wings = [-1, 1].map(k => { const w = new THREE.Group(); w.position.set(k * .15, .35, 0); g.add(w); const f = at(box(.04, .3, .22, M(0x1e88e5, { r: .7 })), 0, -.12, 0); w.add(f); w.add(at(box(.04, .1, .18, M(0xffc107)), 0, -.3, 0)); return w; }); const tail = at(box(.08, .32, .04, M(0x1e88e5)), 0, .02, -.14); tail.rotation.x = .5; g.add(tail); for (const k of [-1, 1]) g.add(at(cyl(.015, .015, .12, M(0x555555), 4), k * .05, .05, 0)); return { g, head, wings }; }
function parrotStep(Pp, tt, fly) { Pp.wings.forEach((w, i) => w.rotation.z = fly ? (i ? -1 : 1) * (.4 + Math.sin(tt * 22) * .9) : (i ? -1 : 1) * .05); Pp.head.rotation.y = fly ? 0 : Math.sin(tt * 1.7) * .6; Pp.head.rotation.z = fly ? 0 : Math.sin(tt * 2.3) * .15; }
function bigShip(c, s) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); g.add(at(box(2 * s, 1 * s, 6 * s, M(0x5d3a1e)), 0, .5 * s, 0)); g.add(at(cyl(.08 * s, .08 * s, 5 * s, M(0x4e342e), 6), 0, 3 * s, 0)); g.add(at(box(.05, 2.4 * s, 2.6 * s, M(0xf5ead2)), 0, 3 * s, 0)); return g; }

/* ===================== 방 1: 선장실 ===================== */
const room1 = {
  id: 'cabin', far: 600, name: '선장실',
  bounds: { type: 'rect', hw: 7.6, hd: 4.6 },
  start: { x: 0, z: 3.4, yaw: 0 }, backStart: { x: -5.4, z: -3.2, yaw: Math.PI },
  bg: 0x1a1208, exposure: 1.15, models: [], decoys: ['portrait', 'feather', 'window', 'globe'],
  sparkY: { map: 1.4, potions: 2.2, chest: 1.2, door: 2.8, portrait: 2.6, feather: .6, window: 2.4, globe: 1.6 },
  intro: '🏴‍☠️ <b>선장실</b><br>“닻을 올려라! 꽥!” 어디선가 쉰 목소리가 들렸어요! 창밖은 온통 바다… 배가 떠내려가고 있어요!',
  hints: ['<b>물약 찬장</b>과 <b>선장의 보물상자</b>부터 풀어요. 찬장에서 나온 물건으로 <b>지도 탁자</b>의 깨알 글씨를 읽어요.', '물약은 물 100 mL에 설탕이 몇 숟가락인지로 바꿔 비교해요(50 mL면 두 배, 200 mL면 절반). 돋보기를 골라 지도 탁자에 써요.', '물약: 50 mL+5 → 50 mL+3 → 100 mL+4 → 200 mL+6. 보물상자: 최대공약수 12, 최소공배수 24 → <b>1224</b>. 문: 45 km ÷ 3시간 = <b>15</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(5101);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 4.5;
    P.add(new THREE.HemisphereLight(0xffe7c4, 0x2a1a0c, .55)); P.add(new THREE.AmbientLight(0x5a4030, .35));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), M(0xffffff, { r: .9, map: woodF(c, [4, 3]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: woodW(c, [4, 1.2]) });
    S.add(plane(c, 16, H, wM, 0, H / 2, 5, Math.PI)); S.add(plane(c, 10, H, wM, -8, H / 2, 0, Math.PI / 2)); S.add(plane(c, 10, H, wM, 8, H / 2, 0, -Math.PI / 2));
    S.add(plane(c, 16, 1.0, wM, 0, .5, -5, 0)); S.add(plane(c, 16, 1.2, wM, 0, H - .6, -5, 0)); for (const x of [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]) S.add(plane(c, 1.0, 2.3, wM, x, 2.15, -5, 0));
    for (let x = -6; x <= 6; x += 3) S.add(at(box(2.0, 2.3, .05, M(0x9ad3f5, { t: true, op: .18, r: .05 })), x, 2.15, -5.0)); for (let x = -7; x <= 7; x += 1) S.add(at(box(.06, 2.3, .08, M(0x3b2414)), x, 2.15, -4.98));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), M(0x3b2414, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce); for (let x = -7; x <= 7; x += 1.75) S.add(at(box(.22, .25, 10, M(0x2a190d)), x, H - .12, 0));
    r.sea = ocean(c, P, -2); r.ships = []; const isl = island(c, 14, false); isl.position.set(-60, -2, -110); P.add(isl);
    r.lan = [lantern(c, P, -3.5, H, -1), lantern(c, P, 3.5, H, -1), lantern(c, P, 0, H, 2.6)];
    /* 지도 탁자(가운데) */
    const mt = new THREE.Group(); mt.position.set(0, 0, -.6); P.add(mt); mt.add(at(box(3.0, .12, 1.8, M(0x6d4426)), 0, .9, 0)); for (const [x, z] of [[-1.3, -.7], [1.3, -.7], [-1.3, .7], [1.3, .7]]) mt.add(at(cyl(.07, .09, .9, M(0x4e2e18), 8), x, .45, z)); const mp = screen(c, 2.4, 1.4, 480, 280, (g, w, h) => { g.fillStyle = '#f0dcb0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a6a3a'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#7fb069'; g.beginPath(); g.ellipse(360, 90, 60, 36, .3, 0, 7); g.fill(); g.beginPath(); g.ellipse(110, 190, 46, 28, -.2, 0, 7); g.fill(); g.strokeStyle = '#a33'; g.setLineDash([10, 8]); g.lineWidth = 4; g.beginPath(); g.moveTo(110, 190); g.quadraticCurveTo(230, 80, 350, 90); g.stroke(); g.setLineDash([]); TXT(g, '✕', 360, 92, 40, '#c62828'); TXT(g, '보물섬', 360, 140, 24, '#5a3d1a'); g.fillStyle = '#5a3d1a'; g.font = '9px sans-serif'; g.fillText('문 비밀번호는…', 380, 262); }); mp.rotation.x = -Math.PI / 2; mp.position.y = .97; mt.add(mp);
    col(-1, -.6, 1.0); col(1, -.6, 1.0); obj('map', mt, [0, 1.3], '지도 탁자', 2.2);
    /* 물약 찬장(서쪽 벽) */
    const pc = new THREE.Group(); pc.position.set(-7.6, 0, 1.6); pc.rotation.y = Math.PI / 2; P.add(pc); pc.add(at(box(2.0, 2.6, .6, M(0x5d3a1e)), 0, 1.3, 0)); for (let i = 0; i < 3; i++) pc.add(at(box(1.8, .06, .5, M(0x3b2414)), 0, .7 + i * .7, .08)); const pcol = [0xe53935, 0x43a047, 0x1e88e5, 0xffb300, 0x8e24aa, 0x00acc1]; for (let i = 0; i < 9; i++) { const b = at(cyl(.07, .09, .3, M(pcol[i % 6], { t: true, op: .8, r: .1 }), 10), -.7 + (i % 5) * .35, .9 + Math.floor(i / 5) * .7, .12); pc.add(b); } r.pDoor = new THREE.Group(); r.pDoor.position.set(-.95, 0, .32); pc.add(r.pDoor); r.pDoor.add(at(box(1.9, 2.4, .04, M(0xbfe3f5, { t: true, op: .35 })), .95, 1.3, 0)); r.pDoor.add(at(box(.3, .3, .06, M(0xc9a227, { m: .2, e: 0x3a2800, ei: .5 })), 1.6, 1.3, .03));
    col(-7.6, 1.6, 1.0); col(-7.6, 2.4, .8); col(-7.6, .8, .8); obj('potions', pc, [-6.2, 1.6], '물약 찬장', 2.0);
    /* 선장의 보물상자(동쪽) */
    const cb = new THREE.Group(); cb.position.set(6.8, 0, 2.6); cb.rotation.y = -Math.PI / 2; P.add(cb); cb.add(at(box(1.3, .7, .8, M(0x7a2e1e, { r: .7 })), 0, .35, 0)); for (const x of [-.5, .5]) cb.add(at(box(.08, .72, .82, M(0xc9a227, { e: 0x3a2800, ei: .5 })), x, .36, 0)); r.lid = new THREE.Group(); r.lid.position.set(0, .7, -.4); cb.add(r.lid); const ld = at(cyl(.4, .4, 1.3, M(0x7a2e1e, { r: .7 }), 16, 1, false, 0, Math.PI), 0, 0, .4); ld.rotation.z = Math.PI / 2; r.lid.add(ld); cb.add(at(box(.5, .3, .06, M(0x222222)), 0, .45, .42)); const dl = label(c, .44, .2, '🔢 ▢▢▢▢', '#222', '#ffd54f', 24); dl.position.set(0, .45, .46); cb.add(dl);
    col(6.8, 2.6, .9); obj('chest', cb, [5.4, 2.6], '선장의 보물상자', 2.0);
    /* 지구본·선장 초상화·깃털 */
    const gb = new THREE.Group(); gb.position.set(6.6, 0, -3.4); P.add(gb); gb.add(at(cyl(.05, .25, 1.0, M(0x4e2e18), 8), 0, .5, 0)); const gl = at(sph(.42, M(0x4a90c2, { r: .6 }), 16), 0, 1.4, 0); gb.add(gl); r.globe = gl; col(6.6, -3.4, .5); obj('globe', gb, [5.4, -2.6], '지구본', 1.8);
    const pt = screen(c, 1.4, 1.8, 200, 260, (g, w, h) => { g.fillStyle = '#c9a227'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1d12'; g.fillRect(12, 12, w - 24, h - 24); g.fillStyle = '#f2c79a'; g.beginPath(); g.arc(100, 120, 42, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.moveTo(40, 92); g.lineTo(100, 40); g.lineTo(160, 92); g.fill(); g.fillRect(72, 106, 24, 16); g.fillStyle = '#5d4037'; g.fillRect(70, 150, 60, 30); g.fillStyle = '#e53935'; g.beginPath(); g.arc(160, 180, 18, 0, 7); g.fill(); TXT(g, '외눈 선장', w / 2, 236, 22, '#c9a227'); }); pt.position.set(4, 2.6, 4.97); pt.rotation.y = Math.PI; P.add(pt); const ptH = new THREE.Group(); ptH.position.set(4, 0, 4.8); P.add(ptH); put(ptH, hitBox(c, 1.6, 2, .3)).position.y = 2.6; obj('portrait', ptH, [4, 3.6], '선장 초상화', 2.0);
    const fe = new THREE.Group(); fe.position.set(-2.6, .02, 2.2); P.add(fe); for (let i = 0; i < 3; i++) { const f = at(box(.04, .01, .3, M([0xe53935, 0x1e88e5, 0xffc107][i])), i * .25, 0, i * .1); f.rotation.y = i * .8; fe.add(f); } fe.add(hitBox(c, .8, .2, .8)); obj('feather', fe, [-2.6, 3.2], '바닥의 깃털', 1.6);
    const wH = new THREE.Group(); wH.position.set(0, 0, -4.9); P.add(wH); put(wH, hitBox(c, 14, 2.3, .2)).position.y = 2.2; obj('window', wH, [-2.6, -3.8], '선미 창문', 1.8);
    /* 문(서쪽 북) → 화물 창고 */
    r.dg = new THREE.Group(); r.dg.position.set(-5.4, 0, 4.95); r.dg.rotation.y = Math.PI; P.add(r.dg); r.dg.add(at(box(1.8, 2.9, .12, M(0x2a190d)), 0, 1.45, 0)); r.dp = new THREE.Group(); r.dp.position.x = -.75; r.dg.add(r.dp); r.dp.add(at(box(1.5, 2.6, .1, M(0x6d4426, { r: .8 })), .75, 1.3, .06)); r.dp.add(at(box(.3, .3, .1, M(0xc9a227, { e: 0x3a2800, ei: .5 })), 1.25, 1.3, .12)); const ldl = label(c, 1.6, .3, '📦 화물 창고', '#2a190d', '#f2c14e', 26); ldl.position.set(0, 3.1, .07); r.dg.add(ldl);
    obj('door', r.dg, [-5.4, 3.6], '선장실 문', 2.2);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    portrait(a) { a.done('portrait'); a.look('🖼️ 외눈 선장', '<div class="paper">“검은 갈매기호의 전설 — 외눈 선장은 죽어서도 배를 떠나지 않는다. 밤마다 <b>‘닻을 올려라!’</b> 외치는 목소리가 들린다.”<br>초상화 속 선장의 어깨에는 <b>빨간 새</b>가 앉아 있어요.</div>', 'legend'); },
    feather(a) { a.done('feather'); a.toast('빨강·파랑·노랑 깃털이 떨어져 있어요. 유령이… 깃털을 흘리나요?', 2200); },
    window(a) { a.toast('창밖은 온통 출렁이는 바다예요. 항구가 점점 멀어져요!', 1800); },
    globe(a) { a.toast('빙글빙글 지구본이에요. 우리나라 바다에 작은 배 그림이 붙어 있어요.', 1800); },
    map(a, sel) {
      const log = '<div class="paper"><b>항해 일지</b><br>오전 9시에 항구를 떠나 <b>낮 12시</b>까지 쉬지 않고 <b>45 km</b>를 나아갔다. 바람이 일정해 빠르기가 처음부터 끝까지 같았다.</div>';
      if (sel === 'magnifier' || a.flag('tiny')) { const first = !a.flag('tiny'); a.setFlag('tiny'); a.done('map'); a.look('🔍 지도 구석의 깨알 글씨', `${log}<div class="paper" style="background:#fff3d6">선장실 문 비밀번호 = 우리 배가 <b>1시간 동안</b> 간 거리 (km)</div>${first ? '<p>돋보기로 보니 작은 글씨가 보여요!</p>' : ''}`, 'tiny'); return; }
      if (sel) { a.wrongItem(); return; }
      a.look('🗺️ 지도 탁자', `${log}<p class="small">지도 아래 구석에 개미만큼 작은 글씨가 있는데, 너무 작아서 읽을 수가 없어요.</p>`, 'log');
    },
    potions(a, sel) {
      if (a.flag('potions')) { a.toast('물약 병이 가지런히 꽂혀 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'order', title: '🧪 물약 찬장', intro: '<p>찬장 문에 쪽지가 붙어 있어요.</p><div class="paper">“설탕물 병을 <b>가장 진한 것부터</b> 차례로 꽂아라. 그러면 찬장이 열린다.”</div>', items: POTIONS.map(([k, n]) => ({ k, n, e: '🧪' })), order: ['d', 'b', 'a', 'c'],
        ok: '찬장 문이 열렸어요! 안에 돋보기가 있어요.', onSolve: () => { a.setFlag('potions'); a.done('potions'); a.give('magnifier', '아주 작은 글씨도 크게 볼 수 있어요.'); } });
    },
    chest(a, sel) {
      if (a.flag('chest')) { a.toast('보물상자는 비어 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'dial', title: '🧰 선장의 보물상자', intro: '<p>뚜껑에 글씨가 새겨져 있어요.</p><div class="paper">앞 두 자리 : <b>24와 36의 최대공약수</b><br>뒤 두 자리 : <b>8과 12의 최소공배수</b></div>', wheels: Array(4).fill('0123456789'.split('')), answer: ['1', '2', '2', '4'],
        ok: '덜컥! 상자가 열렸어요.', onSolve: () => { a.setFlag('chest'); a.done('chest'); a.give('hook', '단단한 쇠갈고리예요. 무언가를 걸거나 비틀 때 쓸 수 있겠어요.'); setTimeout(() => a.give('coin1', '뒷면에 숫자 <b>3</b>이 새겨져 있어요.'), 1500); } });
    },
    door(a, sel) {
      if (a.flag('door1')) { a.toast('화물 창고로 가요.', 900); setTimeout(() => a.goRoom(1), 400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🚪 선장실 문', intro: '<p>두 자리 숫자 자물쇠예요.</p>', placeholder: '숫자', max: 3, answer: '15', wrong: v => (String(v).trim() === '45' ? '45는 3시간 동안 간 거리예요!' : String(v).trim() === '135' ? '곱하지 말고 나눠요. 1시간 동안은?' : null),
        ok: '철컥! 문이 열렸어요. 화물 창고로!', onSolve: () => { a.setFlag('door1'); a.done('door'); setTimeout(() => a.goRoom(1), 1300); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return;
    r.sea.t.offset.set(tt * .004, tt * .01); r.sea.m.position.y = -2 + Math.sin(tt * .8) * .25;
    r.lan.forEach((l, i) => { l.rotation.z = Math.sin(tt * 1.1 + i) * .12; l.rotation.x = Math.sin(tt * .8 + i) * .08; }); r.globe.rotation.y += dt * .3;
    if (a.flag('potions')) r.pDoor.rotation.y = Math.max(-1.6, r.pDoor.rotation.y - dt * 2); if (a.flag('chest')) r.lid.rotation.x = Math.max(-1.3, r.lid.rotation.x - dt * 2);
    if (a.flag('door1')) r.dp.rotation.y = Math.max(-1.5, r.dp.rotation.y - dt * 2);
  },
};

/* ===================== 방 2: 화물 창고 ===================== */
const room2 = {
  id: 'hold', far: 600, name: '화물 창고',
  bounds: { type: 'rect', hw: 8.6, hd: 5.6 },
  start: { x: -6.2, z: 4.2, yaw: -.7 }, backStart: { x: -6.2, z: 4.2, yaw: -.7 },
  bg: 0x120c06, exposure: 1.2, models: ['parrot'], decoys: ['sacks', 'leak'],
  sparkY: { crates: 2.4, balance: 1.8, barrels: 1.6, hammock: 1.8, door: 2.8, back: 2.6, sacks: 1.0, leak: 2.0 },
  intro: '📦 <b>화물 창고</b><br>짐 상자와 물통이 가득해요. 해먹이 삐걱삐걱… 또 들려요. <b>“닻을 올려라! 꽥!”</b> 이번엔 아주 가까이서요!',
  hints: ['<b>짐 상자 더미</b>의 무게를 확인하고, <b>평균 저울</b>과 <b>물통 라벨</b>을 풀어요. 목소리가 나는 <b>해먹</b>도 살펴봐요.', '평균 = 네 상자의 무게를 모두 더해 상자 수로 나눠요. 전개도는 접어서 겹치는 면이 없는 것을 모두 골라요. 녹슨 문은 선장실에서 얻은 쇠갈고리를 골라 써요.', '평균 = (12 + 15 + 9 + 14) ÷ 4 = <b>12.5</b>. 전개도: 십자 모양과 계단 모양. 6/8 = 3/4, 10/15 = 2/3, 8/20 = 2/5, 5/30 = 1/6.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(5201);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 4.2;
    P.add(new THREE.HemisphereLight(0xffe7c4, 0x2a1a0c, .5)); P.add(new THREE.AmbientLight(0x5a4030, .35));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), M(0xffffff, { r: .9, map: woodF(c, [5, 3]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: woodW(c, [5, 1.2]) });
    S.add(plane(c, 18, H, wM, 0, H / 2, -6, 0)); S.add(plane(c, 18, H, wM, 0, H / 2, 6, Math.PI)); S.add(plane(c, 12, H, wM, -9, H / 2, 0, Math.PI / 2)); S.add(plane(c, 12, H, wM, 9, H / 2, 0, -Math.PI / 2));
    for (let x = -8; x <= 8; x += 2) S.add(at(box(.25, H, .25, M(0x3b2414)), x, H / 2, -5.85)); for (let x = -8; x <= 8; x += 2) S.add(at(box(.25, H, .25, M(0x3b2414)), x, H / 2, 5.85));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), M(0x2a190d, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce); for (let z = -5.5; z <= 5.5; z += 1.4) S.add(at(box(18, .22, .22, M(0x3b2414)), 0, H - .11, z));
    for (const z of [-3.6, 0, 3.6]) { const ph = at(cyl(.22, .22, .05, M(0xbfe3f5, { e: 0x6aa8d0, ei: .5 }), 14), 8.97, 3.0, z); ph.rotation.z = Math.PI / 2; S.add(ph); }
    r.lan = [lantern(c, P, -4, H, -1.5), lantern(c, P, 3, H, 1.5), lantern(c, P, 6, H, -3)];
    /* 짐 상자 더미(북쪽) */
    const cr = new THREE.Group(); cr.position.set(-1.0, 0, -4.6); P.add(cr); [[-1.6, 0, 1.0], [-.4, 0, 1.0], [.8, 0, 1.0], [-1.0, 1.0, .9], [.2, 1.0, .9], [-.4, 1.9, .8], [2.0, 0, .8]].forEach(([x, y, s]) => { const k = crate(c, s); k.position.set(x, y, 0); k.rotation.y = rr() * .2; cr.add(k); }); const wl = screen(c, 2.6, .5, 520, 100, (g, w, h) => { g.fillStyle = '#f5e6c4'; g.fillRect(0, 0, w, h); TXT(g, '🍎12 kg · 🧂15 kg · 🧵9 kg · 🥖14 kg', w / 2, h / 2, 30, '#3b2414'); }); wl.position.set(0, 1.3, .55); cr.add(wl);
    for (const x of [-2.6, -1.4, -.2, 1.0, 2.2]) col(-1.0 + x * .8, -4.6, .7); obj('crates', cr, [-1.0, -2.8], '짐 상자 더미', 2.2);
    /* 평균 저울(가운데) */
    const bl = new THREE.Group(); bl.position.set(2.6, 0, -.4); P.add(bl); bl.add(at(box(1.0, .2, .6, M(0x5d3a1e)), 0, .1, 0)); bl.add(at(cyl(.07, .07, 1.6, M(0xc9a227, { e: 0x3a2800, ei: .5 }), 8), 0, .9, 0)); r.beam = new THREE.Group(); r.beam.position.y = 1.7; bl.add(r.beam); r.beam.add(at(box(2.2, .08, .08, M(0xc9a227, { e: 0x3a2800, ei: .5 })), 0, 0, 0)); r.pans = []; for (const k of [-1, 1]) { const pn = new THREE.Group(); pn.position.x = k * 1.0; r.beam.add(pn); pn.add(at(cyl(.01, .01, .5, M(0x444444), 4), 0, -.25, 0)); pn.add(at(cyl(.32, .25, .06, M(0xc9a227, { e: 0x3a2800, ei: .5 }), 16), 0, -.52, 0)); r.pans.push(pn); }
    r.pans[0].add(at(crate(c, .3), 0, -.49, 0)); col(2.6, -.4, 1.0); obj('balance', bl, [2.6, 1.2], '평균 저울', 2.0);
    /* 물통들(동쪽) */
    const bg = new THREE.Group(); bg.position.set(7.6, 0, 1.6); P.add(bg); ['6/8', '10/15', '8/20', '5/30'].forEach((t, i) => { const b = barrelM(c); b.position.set(0, 0, -1.5 + i * 1.0); bg.add(b); const lb = label(c, .5, .26, t, '#f5e6c4', '#3b2414', 40); lb.position.set(-.38, .55, -1.5 + i * 1.0); lb.rotation.y = -Math.PI / 2; bg.add(lb); }); for (let i = 0; i < 4; i++) col(7.6, .1 + i, .45); obj('barrels', bg, [6.2, 1.6], '물통 라벨', 2.0);
    /* 해먹(서쪽) + 앵무새 */
    r.ham = new THREE.Group(); r.ham.position.set(-6.4, 2.2, -1.2); P.add(r.ham); for (const k of [-1, 1]) S.add(at(box(.2, H, .2, M(0x3b2414)), -6.4 + k * 1.6, H / 2, -1.2)); const hm = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 2.8, 16, 1, true, Math.PI * .6, Math.PI * .8), M(0xe8d4a8, { r: 1, side: THREE.DoubleSide })); hm.rotation.z = Math.PI / 2; hm.position.y = .2; r.ham.add(hm); const hat = new THREE.Group(); hat.position.set(.4, -.1, 0); r.ham.add(hat); hat.add(at(cyl(.3, .32, .12, M(0x111111), 3), 0, 0, 0)); const sk = label(c, .2, .2, '☠', '#111', '#fff', 60); sk.position.set(0, .02, .26); hat.add(sk);
    r.pr = parrot(c); r.pr.g.visible = false; P.add(r.pr.g); col(-6.4, -1.2, 1.4); col(-7.6, -1.2, .4); col(-5.2, -1.2, .4); obj('hammock', r.ham, [-6.4, .6], '삐걱거리는 해먹', 2.2);
    /* 자루·물 새는 곳 */
    const sa = new THREE.Group(); sa.position.set(-6.6, 0, 4.4); P.add(sa); for (let i = 0; i < 4; i++) { const s = at(sph(.4, M(0xc8b088, { r: 1 }), 10), (i % 2) * .7, .35 + Math.floor(i / 2) * .5, (i % 3) * .2); s.scale.y = .8; sa.add(s); } col(-6.3, 4.4, .9); obj('sacks', sa, [-5.0, 3.6], '곡식 자루', 1.8);
    const lk = new THREE.Group(); lk.position.set(5.0, 0, -5.8); P.add(lk); put(lk, hitBox(c, 1, 3, .3)).position.y = 2; r.drips = []; const dT = glowTex(c, '150,200,255'); for (let i = 0; i < 6; i++) { const s = sprite(c, dT, .12, .8, false); P.add(s); r.drips.push({ s, o: i / 6 }); } const pud = new THREE.Mesh(new THREE.CircleGeometry(.6, 20), M(0x6aa8d0, { t: true, op: .5, r: .05 })); pud.rotation.x = -Math.PI / 2; pud.position.set(5.0, .01, -5.2); P.add(pud); obj('leak', lk, [5.0, -4.0], '물이 새는 곳', 1.8);
    /* 녹슨 문(동쪽 북) → 갑판 계단 */
    r.dg = new THREE.Group(); r.dg.position.set(8.95, 0, -3.6); r.dg.rotation.y = -Math.PI / 2; P.add(r.dg); r.dg.add(at(box(1.8, 2.9, .12, M(0x2a190d)), 0, 1.45, 0)); r.dp = new THREE.Group(); r.dp.position.x = -.75; r.dg.add(r.dp); r.dp.add(at(box(1.5, 2.6, .1, M(0x7a5a3a, { r: .9 })), .75, 1.3, .06)); for (const y of [.5, 1.3, 2.1]) r.dp.add(at(box(1.5, .12, .12, M(0x8a4a2a, { r: 1 })), .75, y, .12)); const ldl = label(c, 1.4, .3, '⛵ 갑판', '#2a190d', '#f2c14e', 26); ldl.position.set(0, 3.1, .07); r.dg.add(ldl);
    obj('door', r.dg, [7.4, -3.6], '녹슨 문', 2.0);
    const bk = new THREE.Group(); bk.position.set(-8.95, 0, 3.8); bk.rotation.y = Math.PI / 2; P.add(bk); bk.add(at(box(1.6, 2.7, .12, M(0x6d4426)), 0, 1.35, 0)); const bkl = label(c, 1.4, .3, '선장실', '#2a190d', '#f2c14e', 26); bkl.position.set(0, 2.95, .07); bk.add(bkl); obj('back', bk, [-7.6, 3.8], '선장실로 가는 문', 2.0);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { a.toast('선장실로 가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    sacks(a) { a.toast('쌀과 콩이 든 곡식 자루예요. 한 자루에 작은 구멍이… 누가 쪼아 먹은 것 같아요.', 2000); },
    leak(a) { a.toast('천장에서 물이 똑똑 떨어져요. 빨리 육지로 가야겠어요!', 1600); },
    crates(a, sel) {
      const w = '<div class="paper">짐 상자 옆면에 무게가 적혀 있어요.<br>🍎 사과 <b>12 kg</b> · 🧂 소금 <b>15 kg</b> · 🧵 밧줄 상자 <b>9 kg</b> · 🥖 빵 <b>14 kg</b></div>';
      a.note('weights', '📦 짐 상자 무게', w); if (sel) { a.wrongItem(); return; }
      if (a.flag('crates')) { a.look('📦 짐 상자 더미', w + '<p class="small">밧줄 상자는 이미 열었어요.</p>'); return; }
      a.lock({ type: 'pick', title: '📦 밧줄 상자 자물쇠', intro: w + '<p>밧줄 상자에 그림 자물쇠가 있어요. <b>접으면 정육면체 상자가 되는 전개도</b>를 모두 골라야 해요.</p>', items: [['cross', '전개도 ㉠'], ['block', '전개도 ㉡'], ['zig', '전개도 ㉢'], ['line', '전개도 ㉣']].map(([k, n]) => ({ k, n, svg: netSvg(k) })), need: ['cross', 'zig'],
        ok: '상자가 열렸어요! 튼튼한 밧줄이 들어 있어요.', onSolve: () => { a.setFlag('crates'); a.done('crates'); a.give('rope', '길고 튼튼한 밧줄이에요.'); } });
    },
    balance(a, sel) {
      if (a.flag('balance')) { a.toast('저울이 반듯하게 균형을 잡고 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '⚖️ 평균 저울', intro: '<div class="paper">“이 창고 <b>짐 상자 네 개의 평균 무게</b>(kg)를 맞히면 저울이 균형을 잡는다.”</div><p class="small">짐 상자 더미에 무게가 적혀 있어요.</p>', placeholder: '예: 10.5', max: 6, answer: ['12.5'], wrong: v => (String(v).trim() === '50' ? '50은 네 상자의 무게를 모두 더한 값이에요!' : null),
        ok: '저울이 균형을 잡자 접시에서 금화가 굴러 나왔어요!', onSolve: () => { a.setFlag('balance'); a.done('balance'); a.give('coin2', '뒷면에 숫자 <b>8</b>이 새겨져 있어요.'); } });
    },
    barrels(a, sel) {
      if (a.flag('barrels')) { a.toast('물통 라벨이 모두 짝지어졌어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '🛢️ 물통 라벨 맞추기', intro: '<p>물통 마개에 쪽지가 꽂혀 있어요.</p><div class="paper">“물통의 양과 <b>크기가 같은 분수</b> 마개를 찾아 끼워라.”</div>', left: ['6/8', '10/15', '8/20', '5/30'], right: ['2/3', '1/6', '3/4', '2/5'], answer: [2, 0, 3, 1],
        ok: '마지막 물통 마개를 끼우자 바닥에서 금화가 나왔어요!', onSolve: () => { a.setFlag('barrels'); a.done('barrels'); a.give('coin3', '뒷면에 숫자 <b>5</b>가 새겨져 있어요.'); } });
    },
    hammock(a) {
      if (a.flag('kiki')) { a.toast('키키: “닻을 올려라! 꽥! 매듭 풀기 재밌어!”', 1800); return; }
      a.setFlag('kiki'); a.done('hammock'); const r = a.refsOf(1); if (r) r.kT = 0; a.beep(1400, .08, 'square', .05);
      setTimeout(() => a.look('🦜 유령 선장의 정체!', '<div class="paper" style="line-height:1.8">해먹을 흔들자 해적 모자 밑에서 <b>빨간 앵무새</b>가 푸드덕 날아올랐어요! “닻을 올려라! 꽥!”<br>목에 달린 이름표: <b>‘키키’ — 검은 갈매기호 체험관 마스코트</b>.<br>부리에는 밧줄 조각이 물려 있어요. 체험관 아저씨가 가르쳐 준 <b>매듭 풀기 놀이</b>에 빠진 키키가 항구에 묶여 있던 <b>배의 밧줄까지 풀어 버린</b> 거였어요!<br>유령 선장의 목소리도, 바닥의 깃털도 모두 키키였어요.</div>', 'kiki'), 1200);
    },
    door(a, sel) {
      if (a.flag('door2')) { a.toast('갑판으로 올라가요.', 900); setTimeout(() => a.goRoom(2), 400); return; }
      if (sel !== 'hook' && sel !== 'grapple') { if (sel) { a.wrongItem(); return; } a.toast('문이 녹슬어 꽉 끼어 있어요. 틈에 끼워 비틀 <b>단단한 쇠붙이</b>가 있으면 좋겠어요.', 3000); return; }
      a.setFlag('door2'); a.done('door'); a.good(); a.toast('갈고리를 틈에 끼워 힘껏 비틀었더니 끼익— 문이 열렸어요!', 2400); setTimeout(() => a.goRoom(2), 1600);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return;
    r.lan.forEach((l, i) => { l.rotation.z = Math.sin(tt * 1.1 + i) * .12; l.rotation.x = Math.sin(tt * .8 + i) * .08; }); r.ham.rotation.x = Math.sin(tt * 1.1) * .12;
    r.beam.rotation.z = a.flag('balance') ? 0 : Math.sin(tt * .8) * .05 + .18; r.pans.forEach(p => p.rotation.z = -r.beam.rotation.z);
    r.drips.forEach(o => { const q = (tt * .8 + o.o) % 1; o.s.position.set(5.0, 4.0 - q * 4, -5.2); o.s.material.opacity = .8 * (1 - q * .5); });
    if (a.flag('door2')) r.dp.rotation.y = Math.max(-1.5, r.dp.rotation.y - dt * 2);
    const K = r.pr; if (a.flag('kiki')) { if (r.kT === undefined) r.kT = 9; r.kT += dt; const t = r.kT; K.g.visible = true; if (t < 2.5) { const q = sm(t, 0, 2.5); K.g.position.set(-6.0 + q * 3.2, 2.4 + Math.sin(q * Math.PI) * 1.2, -1.2 + q * .4); K.g.rotation.y = Math.PI / 2; parrotStep(K, tt, true); } else { K.g.position.set(-2.8, 2.2 + Math.sin(tt * 2) * .02, -.8); K.g.rotation.y = Math.sin(tt * .7) * .6; parrotStep(K, tt, false); }
      if (!r.lb) { r.lb = 1; } }
  },
};

/* ===================== 방 3: 갑판 ===================== */
const MZ = 1.0;
const room3 = {
  id: 'deck', far: 600, name: '갑판',
  bounds: { type: 'rect', hw: 4.0, hd: 12.2 },
  start: { x: 2.6, z: 10.6, yaw: .2 },
  bg: 0x8fd0f5, exposure: 1.0, models: ['parrot'], decoys: ['cannon', 'flag', 'anchor'],
  sparkY: { mast: 3.0, bell: 2.6, gold: 1.4, helm: 2.0, cannon: 1.2, flag: 3.0, anchor: 1.6, back: 2.0 },
  intro: '⛵ <b>갑판</b><br>파란 하늘, 끝없는 바다! 키키가 돛대 위를 빙빙 돌며 외쳐요. “보물섬! 보물섬! 꽥!” 조타륜을 잡고 배를 몰아야 해요.',
  hints: ['돛대 줄사다리가 끊겨 있어요. 소지품에서 <b>쇠갈고리와 밧줄</b>을 차례로 눌러 합친 뒤, 골라서 돛대에 써요. 망원대에서 뱃길이 보여요.', '배종 퀴즈는 가능성을 ‘불가능하다·반반이다·확실하다’로 말해요. 금화 4개를 모으면 보물상자 그림 순서대로 금화 숫자를 넣어요(소지품을 눌러 숫자 확인).', '보물상자: 🦜 8 · ⚓ 3 · ☠️ 1 · 🐚 5 → <b>8315</b>. 상자에서 나온 키 손잡이를 조타륜에 쓰고, 망원대에서 본 길 ⬆ ⬆ ➡ ⬇ ➡ 을 입력해요.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(5301);
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    P.add(new THREE.HemisphereLight(0xdff2ff, 0x6a5a40, .9)); const sun = new THREE.DirectionalLight(0xfff3d6, 1.1); sun.position.set(20, 30, 10); P.add(sun);
    r.W = new THREE.Group(); P.add(r.W); r.sea = ocean(c, r.W, -2.2);
    const isl = [[-70, -120, 16], [90, -60, 12], [-110, 40, 18], [60, 120, 14]]; isl.forEach(([x, z, s]) => { const g = island(c, s, false); g.position.set(x, -2.2, z); r.W.add(g); });
    r.tIsl = island(c, 30, true); r.tIsl.position.set(0, -2.2, -260); r.W.add(r.tIsl); const lh = new THREE.Group(); lh.position.set(18, 0, 0); r.tIsl.add(lh); lh.add(at(cyl(1.2, 1.6, 12, M(0xffffff, { r: .7 }), 12), 0, 6, 0)); for (let i = 0; i < 3; i++) lh.add(at(cyl(1.25 - i * .1, 1.35 - i * .1, 1.2, M(0xe53935), 12), 0, 2 + i * 3.6, 0)); lh.add(at(cyl(1.0, 1.0, 1.4, M(0xfff59d, { e: 0xffeb3b, ei: 1 }), 12), 0, 12.6, 0));
    r.kids = []; for (let i = 0; i < 10; i++) { const p = person(c, { top: [0xe53935, 0x1e88e5, 0x43a047, 0xffb300, 0x8e24aa, 0x00897b, 0xf06292, 0x3949ab, 0xff7043, 0x26a69a][i], bot: 0x37474f, hair: [0x3e2723, 0x212121, 0x5d4037][i % 3], s: 1.5, cap: i % 3 === 0 ? 0xffc107 : null }); p.g.position.set(-12 + i * 2.6, 30 * .18 - .1, 22 - (i % 2) * 2); r.tIsl.add(p.g); r.kids.push(p); } r.tch = person(c, { top: 0x5c6bc0, bot: 0x37474f, hair: 0x212121, glasses: true, s: 1.7 }); r.tch.g.position.set(14, 30 * .18 - .1, 20); r.tIsl.add(r.tch.g);
    const ban = label(c, 14, 2.2, '🎉 5학년 친구들 환영! 🎉', '#ffeb3b', '#c62828', 60); ban.position.set(0, 9, 18); r.tIsl.add(ban); for (const k of [-1, 1]) r.tIsl.add(at(cyl(.2, .2, 9, M(0x8d6e4a), 6), k * 7, 9 / 2 + 4, 18));
    r.fw = fireworks(c); r.fw.g.position.set(0, -14, -20); r.fw.g.scale.setScalar(2.2); r.tIsl.add(r.fw.g);
    /* 배 몸통·갑판 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(9, 26), M(0xffffff, { r: .9, map: woodF(c, [3, 8]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const hullM = M(0x4a2c16, { r: .8 }); for (const k of [-1, 1]) { S.add(at(box(.3, 1.1, 26, hullM), k * 4.65, .55, 0)); S.add(at(box(.4, .12, 26, M(0x8a5a34)), k * 4.65, 1.15, 0)); S.add(at(box(.6, 3, 26, hullM), k * 4.9, -1.2, 0)); }
    S.add(at(box(9.6, 1.1, .3, hullM), 0, .55, 13.1)); S.add(at(box(9.6, 3, .6, hullM), 0, -1.2, 13.2)); const bow = new THREE.Mesh(new THREE.ConeGeometry(4.9, 7, 4, 1, true), hullM); bow.rotation.x = -Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.scale.set(1, 1, .5); bow.position.set(0, -.6, -16.3); S.add(bow); S.add(at(box(9.6, 1.1, .3, hullM), 0, .55, -13.1));
    put(S, at(cyl(.12, .2, 6, M(0x6d4426), 8), 0, 2.2, -16.5)).rotation.x = -1.2;
    /* 돛대 + 돛 + 망원대 */
    const mast = new THREE.Group(); mast.position.set(0, 0, MZ); P.add(mast); mast.add(at(cyl(.28, .36, 13, M(0x6d4426, { r: .8 }), 12), 0, 6.5, 0)); for (const [y, w] of [[5, 7], [9.2, 5.2]]) { put(mast, at(cyl(.1, .1, w, M(0x5d3a1e), 6), 0, y + 2.6, 0)).rotation.z = Math.PI / 2; const sail = new THREE.Mesh(new THREE.PlaneGeometry(w - .4, 3.2, 8, 4), M(0xf5ead2, { r: 1, side: THREE.DoubleSide })); const pa = sail.geometry.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), yy = pa.getY(i); pa.setZ(i, -Math.cos(x / (w / 2) * Math.PI / 2) * .8 * (1 - Math.abs(yy) / 4)); } sail.geometry.computeVertexNormals(); sail.position.set(0, y + 1.0, .2); mast.add(sail); }
    const skl = label(c, 1.6, 1.6, '☠', '#f5ead2', '#111111', 200); skl.material.transparent = true; skl.position.set(0, 6.0, .95); mast.add(skl);
    const nest = new THREE.Group(); nest.position.y = 11.4; mast.add(nest); nest.add(at(cyl(.9, .7, .8, M(0x5d3a1e), 14, 1, true), 0, 0, 0)); nest.add(at(cyl(.9, .9, .08, M(0x4e2e18), 14), 0, -.4, 0));
    r.flag = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0, 8, 2), M(0x111111, { r: 1, side: THREE.DoubleSide })); r.flag.position.set(.8, 13.2, 0); mast.add(r.flag); const fs = label(c, .5, .5, '☠', '#111', '#fff', 90); fs.position.set(.8, 13.2, .01); mast.add(fs);
    r.ropeL = new THREE.Group(); mast.add(r.ropeL); for (let i = 0; i < 8; i++) { r.ropeL.add(at(box(1.2, .04, .04, M(0xb08a5a)), 0, 1.0 + i * .45, -.6)); } for (const k of [-1, 1]) { r.ropeL.add(at(box(.04, 3.6, .04, M(0xb08a5a)), k * .6, 2.6, -.6)); r.ropeL.add(at(box(.04, 2.2, .04, M(0xb08a5a)), k * .6, 9.8, -.6)); } r.ropeNew = new THREE.Group(); r.ropeNew.visible = false; mast.add(r.ropeNew); r.ropeNew.add(at(box(.06, 7, .06, M(0xd8b88a)), .2, 7.8, -.55)); r.ropeNew.add(at(box(.3, .2, .2, M(0x555555)), .2, 11.4, -.6));
    col(0, MZ, .7); const mH = new THREE.Group(); mH.position.set(0, 0, MZ - .6); P.add(mH); put(mH, hitBox(c, 1.4, 4, .4)).position.y = 2; obj('mast', mH, [0, MZ - 2.0], '돛대 줄사다리', 2.2);
    /* 바다 위 화살표 바위 (망원대에서만 보여요) */
    r.rocks = new THREE.Group(); r.rocks.position.set(0, -2.1, -40); r.W.add(r.rocks); const arrowShape = (dir) => { const sh = new THREE.Shape(); sh.moveTo(0, 2.2); sh.lineTo(1.6, .4); sh.lineTo(.6, .4); sh.lineTo(.6, -2); sh.lineTo(-.6, -2); sh.lineTo(-.6, .4); sh.lineTo(-1.6, .4); sh.lineTo(0, 2.2); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .4, bevelEnabled: false }), M(0x6d6a66, { r: 1 })); m.rotation.x = -Math.PI / 2; m.rotation.z = { up: 0, right: -Math.PI / 2, down: Math.PI, left: Math.PI / 2 }[dir]; return m; }; ARROWS.forEach((d, i) => { const m = arrowShape(d); m.position.set(-12 + i * 6, 0, 0); m.scale.setScalar(1.3); r.rocks.add(m); });
    /* 배종(남쪽) */
    const bl = new THREE.Group(); bl.position.set(-2.8, 0, 6.4); P.add(bl); for (const k of [-1, 1]) bl.add(at(box(.18, 2.6, .18, M(0x5d3a1e)), k * .6, 1.3, 0)); bl.add(at(box(1.5, .18, .2, M(0x5d3a1e)), 0, 2.6, 0)); r.bell = new THREE.Group(); r.bell.position.y = 2.5; bl.add(r.bell); const bpts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; bpts.push(new THREE.Vector2(.12 + t * t * .32, -t * .7)); } r.bell.add(new THREE.Mesh(new THREE.LatheGeometry(bpts, 18), M(0xc9a227, { e: 0x3a2800, ei: .5, r: .35, side: THREE.DoubleSide }))); r.bell.add(at(sph(.08, M(0x6d4c41), 8), 0, -.68, 0)); const bpl = label(c, 1.0, .5, '가능성 퀴즈', '#5d3a1e', '#f2c14e', 30); bpl.position.set(0, 1.0, .12); bl.add(bpl); col(-2.8, 6.4, .8); obj('bell', bl, [-2.8, 7.8], '배종', 2.0);
    /* 금화 보물상자(동쪽) */
    const gc = new THREE.Group(); gc.position.set(3.4, 0, -3.0); gc.rotation.y = -Math.PI / 2; P.add(gc); gc.add(at(box(1.4, .75, .9, M(0x7a2e1e, { r: .7 })), 0, .38, 0)); for (const x of [-.55, .55]) gc.add(at(box(.08, .77, .92, M(0xc9a227, { e: 0x3a2800, ei: .5 })), x, .38, 0)); r.gcLid = new THREE.Group(); r.gcLid.position.set(0, .75, -.45); gc.add(r.gcLid); const gl2 = at(cyl(.45, .45, 1.4, M(0x7a2e1e, { r: .7 }), 16, 1, false, 0, Math.PI), 0, 0, .45); gl2.rotation.z = Math.PI / 2; r.gcLid.add(gl2); const gpl = label(c, 1.0, .26, '🦜 ⚓ ☠️ 🐚', '#2a190d', '#ffffff', 36); gpl.position.set(0, .45, .47); gc.add(gpl); r.gold = new THREE.Mesh(new THREE.SphereGeometry(.5, 12, 6), M(0xffd54f, { e: 0x5a4000, ei: .6, r: .4 })); r.gold.scale.set(1.2, .3, .7); r.gold.position.set(0, .72, 0); r.gold.visible = false; gc.add(r.gold);
    col(3.4, -3.0, .9); obj('gold', gc, [2.0, -3.0], '금화 보물상자', 2.0);
    /* 조타륜(북쪽 뒤 갑판) */
    const hg = new THREE.Group(); hg.position.set(0, 0, -10.4); P.add(hg); hg.add(at(box(.5, 1.3, .5, M(0x5d3a1e)), 0, .65, 0)); r.wheel = new THREE.Group(); r.wheel.position.set(0, 1.5, .35); hg.add(r.wheel); r.wheel.add(at(new THREE.Mesh(new THREE.TorusGeometry(.7, .06, 8, 24), M(0x8a5a34, { r: .7 })), 0, 0, 0)); put(r.wheel, at(cyl(.14, .14, .2, M(0xc9a227, { e: 0x3a2800, ei: .5 }), 10), 0, 0, 0)).rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const sp = new THREE.Group(); sp.rotation.z = i * Math.PI / 4; r.wheel.add(sp); sp.add(at(cyl(.035, .035, .95, M(0x8a5a34), 6), 0, .47, 0)); sp.add(at(cyl(.05, .04, .25, M(0x6d4426), 6), 0, .95, 0)); } r.pinK = at(cyl(.07, .06, .35, M(0xc9a227, { e: 0x3a2800, ei: .6 }), 8), 0, .35, .12); r.pinK.rotation.x = Math.PI / 2; r.wheel.add(r.pinK);
    col(0, -10.4, .5); obj('helm', hg, [0, -8.8], '조타륜', 2.0);
    /* 대포·깃발·닻 */
    for (const [x, z] of [[-3.9, -1.0], [3.9, 3.0], [-3.9, 3.0]]) { const cn = new THREE.Group(); cn.position.set(x, 0, z); cn.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; P.add(cn); cn.add(at(box(.7, .3, 1.0, M(0x5d3a1e)), 0, .3, 0)); for (const k of [-1, 1]) for (const zz of [-.35, .35]) { const w = at(cyl(.18, .18, .08, M(0x4e2e18), 10), k * .38, .2, zz); w.rotation.z = Math.PI / 2; cn.add(w); } const brl = at(cyl(.16, .22, 1.4, M(0x2b2b2b, { r: .4 }), 12), 0, .6, -.3); brl.rotation.x = Math.PI / 2 + .1; cn.add(brl); col(x, z, .6); obj(x < 0 && z < 0 ? 'cannon' : 'cannon', cn, [x * .6, z], '대포', 1.8); }
    const an = new THREE.Group(); an.position.set(3.6, 0, 9.4); P.add(an); an.add(at(cyl(.08, .08, 1.6, M(0x37474f), 8), 0, .9, 0)); put(an, at(new THREE.Mesh(new THREE.TorusGeometry(.5, .07, 8, 16, Math.PI), M(0x37474f)), 0, .4, 0)).rotation.z = Math.PI; an.add(at(new THREE.Mesh(new THREE.TorusGeometry(.15, .04, 6, 12), M(0x37474f)), 0, 1.8, 0)); an.add(at(box(.9, .1, .1, M(0x37474f)), 0, 1.4, 0)); col(3.6, 9.4, .5); obj('anchor', an, [2.4, 9.4], '닻', 1.8);
    const fH = new THREE.Group(); fH.position.set(-3.2, 0, -12.6); P.add(fH); fH.add(at(cyl(.06, .06, 3.4, M(0x5d3a1e), 6), 0, 1.7, 0)); r.flag2 = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .8, 6, 2), M(0x1565c0, { side: THREE.DoubleSide })); r.flag2.position.set(.6, 3.0, 0); fH.add(r.flag2); col(-3.2, -12.6, .3); obj('flag', fH, [-2.4, -11.4], '깃발', 1.8);
    /* 화물 창고로 내려가는 계단 */
    const bk = new THREE.Group(); bk.position.set(-2.4, 0, 11.6); P.add(bk); bk.add(at(box(1.8, .25, 1.6, M(0x3b2414)), 0, .12, 0)); bk.add(at(box(1.6, .02, 1.4, M(0x120c06)), 0, .26, 0)); for (const k of [-1, 1]) put(bk, railing(c, 1.6, .9, M(0x6d4426), 3)).position.set(k * .9, 0, 0); bk.children[bk.children.length - 1].rotation.y = Math.PI / 2; bk.children[bk.children.length - 2].rotation.y = Math.PI / 2; col(-2.4, 11.6, .9); obj('back', bk, [-2.4, 10.0], '화물 창고로 내려가는 계단', 2.0);
    r.pr = parrot(c); P.add(r.pr.g); r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { if (a.flag('helm')) return; a.toast('화물 창고로 내려가요.', 900); setTimeout(() => a.goRoom(1), 400); },
    cannon(a) { a.toast('대포알이 하나도 없어요. 쏠 수 없겠어요.', 1400); },
    flag(a) { a.toast('바람에 펄럭이는 파란 깃발이에요. 바람이 북쪽에서 불어와요.', 1600); },
    anchor(a) { a.toast('닻이 갑판에 올라와 있어요. 그래서 배가 떠내려가는구나!', 1800); },
    mast(a, sel) {
      const view = '<div class="paper" style="background:#e3f4ff">망원대에 올라가 보니 바다 위에 바위가 <b>화살표처럼</b> 줄지어 있어요.<br><span style="font-size:30px">⬆ ⬆ ➡ ⬇ ➡</span><br><small>보물섬으로 가는 뱃길 순서</small><br>저 멀리 빨간 줄무늬 <b>등대</b>가 있는 섬이 보여요!</div>';
      if (a.flag('climb')) { a.look('🔭 망원대에서 본 바다', view, 'route'); return; }
      if (sel !== 'grapple') { if (sel) { a.wrongItem(); return; } a.look('⛵ 돛대 줄사다리', `<p>줄사다리가 중간에 끊겨 있어서 망원대까지 올라갈 수 없어요.</p><p class="small">위쪽 망원대 난간에 무언가를 <b>던져 걸 수 있다면</b> 올라갈 수 있을 것 같아요.${a.has('hook') && a.has('rope') ? ' (소지품의 물건 두 개를 합쳐 볼까요?)' : ''}</p>`); return; }
      a.setFlag('climb'); a.done('mast'); a.take('grapple'); const r = a.refsOf(2); if (r) r.cT = 0; a.toast('휙— 철컥! 갈고리 밧줄이 망원대에 걸렸어요. 영차영차 올라가요!', 2400);
    },
    bell(a, sel) {
      if (a.flag('bell')) { a.toast('댕— 댕— 배종 소리가 바다에 울려요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '🔔 배종 수수께끼', intro: '<p>종 아래에 판자가 매달려 있어요. 세 문제를 연달아 맞히면 종이 울린대요.</p>', qs: [['주사위 한 개를 굴릴 때 <b>7</b>이 나올 가능성은?', ['불가능하다', '반반이다', '확실하다'], 0], ['동전 한 개를 던질 때 <b>그림 면</b>이 나올 가능성은?', ['불가능하다', '반반이다', '확실하다'], 1], ['주사위 한 개를 굴릴 때 <b>6 이하</b>의 눈이 나올 가능성은?', ['~아닐 것 같다', '반반이다', '확실하다'], 2]],
        ok: '댕— 종이 울리자 종 안에서 금화가 떨어졌어요!', onSolve: () => { a.setFlag('bell'); a.done('bell'); a.give('coin4', '뒷면에 숫자 <b>1</b>이 새겨져 있어요.'); } });
    },
    gold(a, sel) {
      if (a.flag('gold')) { a.toast('보물상자 안은 반짝이는 금화로 가득해요!', 1200); return; } if (sel) { a.wrongItem(); return; }
      const n = ['coin1', 'coin2', 'coin3', 'coin4'].filter(k => a.has(k)).length;
      a.lock({ type: 'number', title: '💰 금화 보물상자', intro: `<p>상자 앞에 금화 구멍 4개와 그림판이 있어요.</p><div class="paper" style="text-align:center;font-size:32px">🦜 ⚓ ☠️ 🐚</div><p class="small">“금화 뒷면의 숫자를 그림 순서대로.” · 가진 금화 ${n}/4 (소지품을 눌러 숫자 확인)</p>`, placeholder: '네 자리 숫자', max: 4, answer: '8315', wrong: v => (String(v).trim() === '3851' ? '금화를 얻은 순서가 아니라 그림 순서예요: 🦜 ⚓ ☠️ 🐚' : null),
        ok: '뚜껑이 열렸어요! 금화 사이에 조타륜 키 손잡이가 있어요.', onSolve: () => { a.setFlag('gold'); a.done('gold'); a.give('pin', '조타륜에 끼우는 손잡이예요.'); } });
    },
    helm(a, sel) {
      if (a.flag('helm')) return;
      if (!a.flag('pinIn')) { if (sel === 'pin') { a.take('pin'); a.setFlag('pinIn'); a.done('pinIn'); a.toast('🔧 키 손잡이를 끼웠어요! 이제 조타륜을 돌릴 수 있어요.', 2600); return; } if (sel) { a.wrongItem(); return; } a.toast('조타륜의 <b>손잡이가 빠져 있어서</b> 돌릴 수가 없어요.', 2600); return; }
      a.lock({ type: 'dir', title: '☸️ 조타륜', intro: `<p>보물섬으로 가는 뱃길 순서대로 배를 몰아요.</p>${a.flag('climb') ? '<div class="paper" style="text-align:center;font-size:26px">⬆ ⬆ ➡ ⬇ ➡</div>' : '<p class="small">뱃길은 높은 곳에서 봐야 보인대요.</p>'}`, answer: ARROWS,
        ok: '키키: “출발! 꽥!” 배가 바람을 가르며 나아가요!', onSolve: () => { a.setFlag('helm'); a.done('helm'); const r = a.refsOf(2); if (r) r.eT = 0; } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2);
    r.sea.t.offset.set(tt * .004, tt * .02 + (r.eT ? r.eT * .03 : 0)); r.sea.m.position.y = -2.2 + Math.sin(tt * .8) * .2;
    const fa = r.flag.geometry.attributes.position; for (let i = 0; i < fa.count; i++) fa.setZ(i, Math.sin(fa.getX(i) * 3 + tt * 6) * .12 * (fa.getX(i) + .8)); fa.needsUpdate = true; r.flag2.rotation.y = Math.sin(tt * 3) * .2;
    r.bell.rotation.x = a.flag('bell') ? Math.sin(tt * 4) * .25 : Math.sin(tt * .9) * .04; r.ropeNew.visible = a.flag('climb'); r.pinK.visible = a.flag('pinIn');
    if (a.flag('gold')) { r.gcLid.rotation.x = Math.max(-1.3, r.gcLid.rotation.x - dt * 2); r.gold.visible = true; }
    const K = r.pr; if (!a.flag('helm')) { const q = tt * .35; K.g.position.set(Math.cos(q) * 3.5, 9 + Math.sin(tt) * .4, MZ + Math.sin(q) * 3.5); K.g.rotation.y = -q; parrotStep(K, tt, true); }
    /* 돛대 오르기 */
    if (r.cT !== undefined && r.cT < 99) { if (!modalOn()) r.cT += dt; const t = r.cT; const up = sm(t, .2, 2.6) * (1 - sm(t, 4.0, 6.0)); camApply(r, a, { x: .3, z: MZ - .9, yaw: 0, pitch: -.15 - up * .55 }, up * 9.6);
      if (t > 2.7 && !r.cm) { r.cm = 1; a.look('🔭 망원대에서 본 바다', '<div class="paper" style="background:#e3f4ff">망원대에 올라가 보니 바다 위에 바위가 <b>화살표처럼</b> 줄지어 있어요.<br><span style="font-size:30px">⬆ ⬆ ➡ ⬇ ➡</span><br><small>보물섬으로 가는 뱃길 순서</small><br>저 멀리 빨간 줄무늬 <b>등대</b>가 있는 섬이 보여요!</div>', 'route'); }
      if (t > 6.1) { r.cT = 99; camApply(r, a, { x: .3, z: MZ - 1.8, yaw: 0, pitch: 0 }); camApply(r, a, null); } return; }
    if (!a.flag('helm')) { camApply(r, a, null); return; }
    if (r.eT === undefined) r.eT = 0; r.eT += dt; const t = r.eT;
    r.wheel.rotation.z = Math.sin(t * 2.2) * 1.2 * (1 - sm(t, 6, 8));
    /* 뱃길: 세상이 배 주위로 돌고 다가와요 */
    const turn = sm(t, 1.5, 3) * .35 - sm(t, 3.2, 4.6) * .35 + sm(t, 4.8, 6) * .0; r.W.rotation.y = turn; r.W.position.z = sm(t, 1, 13) * 195;
    if (t > 2 && !r.m1 && !modalOn()) { r.m1 = 1; a.toast('⬆ ⬆ ➡ ⬇ ➡ — 화살표 바위 사이를 요리조리! 키키가 앞장서 날아가요.', 3000); }
    K.g.position.set(Math.sin(t * .8) * 1.2, 4 + Math.sin(t * 2) * .3, -14 - sm(t, 2, 6) * 4); K.g.rotation.y = Math.PI; parrotStep(K, tt, true);
    if (t > 8.5 && !r.m2) { r.m2 = 1; a.toast('저 섬이에요! 등대 아래 바닷가에 누가 손을 흔들어요… 우리 반 친구들과 선생님이에요!', 3400); }
    r.kids.forEach((p, i) => { p.arms[i % 2].rotation.x = -2.6 + Math.sin(tt * 6 + i) * .4; p.g.position.y = 30 * .18 - .1 + (t > 9 ? Math.abs(Math.sin(tt * 5 + i)) * .3 : 0); }); r.tch.arms[1].rotation.x = -2.4 + Math.sin(tt * 4) * .3;
    fwStep(r.fw, t - 11, live, a);
    const cu = sm(t, .2, 2.2); camApply(r, a, { x: 1.6 * cu, z: -8.8 - 3.6 * cu, yaw: Math.sin(tt * .3) * .03, pitch: .02 + sm(t, 11, 13) * .2 }, cu * .8);
    if (t > 12.5 && !r.m3) { r.m3 = 1; a.toast('선생님: “얘들아, 무사했구나! 친구들이 환영 불꽃놀이를 준비했단다!”', 3400); }
    fadeTo(r, sm(t, 17, 18.5)); if (t > 18.7 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); }
  },
};

export default {
  id: 'g5-pirate-3d', saveVer: 2, title: '해적선 보물 대탈출', emoji: '🏴‍☠️', subtitle: '5학년 · 수학 · 과학', grade: 5, homeUrl: '../../', sparkles: true,
  theme: { gold: '#f2c14e', night: '#0b2238', panel: 'rgba(20,30,48,.92)', box1: '#1b2f4a', box2: '#112036', line: 'rgba(242,193,78,.42)' },
  story: `<p>현장 체험 학습으로 간 항구의 해적선 체험관 <b>‘검은 갈매기호’</b>. 선장실을 구경하던 중 배를 묶어 둔 밧줄이 툭! 풀리더니, 배가 바다로 둥실둥실 떠내려가요!</p><p>어디선가 쉰 목소리가 들려요. <b>“닻을 올려라! 꽥!”</b> 전설 속 <b>외눈 선장의 유령</b>일까요?</p><p><b>선장실 ↔ 화물 창고 ↔ 갑판</b>을 지나 조타륜을 잡고 지도 속 <b>보물섬</b>으로 배를 몰아요. 물건은 <b>골라서</b> 쓰거나 <b>두 개를 합칠</b> 수 있어요. 금화 4개는 여러 방에 흩어져 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>배가 등대 섬 바닷가에 닿았어요. 친구들의 환호와 불꽃놀이가 밤하늘을 수놓아요! 🎆</p><p>키키: <i>“닻을 올려라! 꽥! 속력, 용액의 진하기, 최대공약수, 평균, 전개도, 분수, 가능성까지! 너야말로 진짜 선장이다! 꽥!”</i></p>`,
  titles: ['🏆 전설의 해적 선장', '🧭 일등 항해사', '⚓ 용감한 선원', '🦜 키키의 단짝'],
  items: {
    magnifier: { n: '돋보기', e: '🔍', d: '아주 작은 글씨도 크게 볼 수 있어요.' },
    hook: { n: '쇠갈고리', e: '🪝', d: '무언가를 걸거나 비틀 때 쓸 수 있어요.' },
    rope: { n: '밧줄', e: '🪢', d: '길고 튼튼한 밧줄이에요.' },
    grapple: { n: '갈고리 밧줄', e: '🪝', d: '높은 곳에 던져 걸 수 있어요.' },
    coin1: { n: '닻 금화', e: '⚓', d: '뒷면에 숫자 <b>3</b>이 새겨져 있어요.' },
    coin2: { n: '앵무새 금화', e: '🦜', d: '뒷면에 숫자 <b>8</b>이 새겨져 있어요.' },
    coin3: { n: '조개 금화', e: '🐚', d: '뒷면에 숫자 <b>5</b>가 새겨져 있어요.' },
    coin4: { n: '해골 금화', e: '☠️', d: '뒷면에 숫자 <b>1</b>이 새겨져 있어요.' },
    pin: { n: '키 손잡이', e: '🔧', d: '조타륜에 끼우는 손잡이예요.' },
  },
  combos: [['hook', 'rope', 'grapple', '쇠갈고리에 밧줄을 단단히 묶었어요!']],
  rooms: [room1, room2, room3],
};
