/* 4학년 「그림자 인형 극장」 (새 버전) — 방 3개 (분장실 ↔ 그림자 무대 ↔ 관객석)
   학교 연극제 날, 우리 반은 그림자 인형극 담당! 그런데 공연 직전 정전이 되고 극장 문이 모두 잠겨 버렸어요.
   무대 막에는 집채만 한 ‘극장 유령’ 그림자가 어슬렁… 관객석 어둠 속에선 “야옹” 소리도?
   방 1 분장실(16 × 10 m, 전구 달린 분장 거울, 의상 걸이, 소품 상자, 관객 수 포스터)
     의상 걸이(3, 7, 11, 15, □ = 19) → 손전등 · 분장 거울(90° 돌리기) → 인형 머리
     소품 상자 + 손전등 → 인형 몸통 + 🟨 8 · 머리 + 몸통 → 그림자 인형 · 문(막대그래프 최댓값 150)
   방 2 그림자 무대(20 × 14 m, 높이 8 m, 커다란 흰 막, 무대 조명, 밧줄·모래주머니, 소품 상자)
     소품 상자(pick 그림자가 진한 물체) → 전구 · 무대 조명 + 전구 → 불이 켜지자 막에 거대한 괴물 그림자!
     반전 ① 극장 유령 = 조명 바로 앞에 앉은 극장 고양이 ‘오페라’. 빛에 가까울수록 그림자가 커져요!
     막 + 그림자 인형(quiz 그림자 크기·모양) → 🟥 3 + 그림자 화살표(⬅ ⬆ ➡ ⬆) → 화살표 문
   방 3 관객석(24 × 22 m, 높이 11 m, 경사진 붉은 좌석, 샹들리에, 2층 조명실, 매표소, 큰 무대 막)
     앞줄 좌석 번호(2, 5, 8, 11, □ = 14) → 🟦 5 · 매표소(2.5 + 1.8 = 4.3) → 쪽지
     반전 ② 정전과 문 잠금의 범인도 오페라! 조명실 조종판 위에서 낮잠 자다 ‘전체 잠금’ 단추를 꾹 눌렀대요
     극장 출구(🟨 🟥 🟦 → 835) → 문이 열리며 전교생이 우르르 입장, 막이 오르고 그림자 인형극 시작! 박수와 꽃가루
   교과: 수학(규칙 찾기, 평면도형 돌리기, 막대그래프, 소수의 덧셈) · 과학(그림자와 거울, 빛과 그림자) */
import { TXT, label, screen, plane, sm, sprite, glowTex, plankTex, noiseTex, person, fader, fadeTo, flatten, hitBox, modalOn, camApply, confetti, confBurst, confStep, rr, setSeed } from '../engine/kit2.js?v=22';
const put = (p, o) => (p.add(o), o);

const barSvg = () => { const D = [['월', 120], ['화', 150], ['수', 90], ['목', 130], ['금', 110]]; return `<svg viewBox="0 0 260 150" style="width:100%;max-width:340px;display:block;margin:6px auto;background:#fffdf5;border-radius:10px"><text x="130" y="16" text-anchor="middle" font-size="12" font-family="Jua" fill="#5d4037">요일별 관객 수 (눈금 한 칸 = 10명)</text>${[0, 50, 100, 150].map(v => `<line x1="34" x2="250" y1="${130 - v * .7}" y2="${130 - v * .7}" stroke="#d7ccc8"/><text x="30" y="${134 - v * .7}" text-anchor="end" font-size="9" fill="#6d4c41">${v}</text>`).join('')}${D.map(([d, v], i) => `<rect x="${48 + i * 40}" y="${130 - v * .7}" width="22" height="${v * .7}" fill="#ff8a65"/><text x="${59 + i * 40}" y="144" text-anchor="middle" font-size="11" font-family="Jua" fill="#5d4037">${d}</text>`).join('')}</svg>`; };
const shapeSvg = (rot, flip) => `<svg viewBox="0 0 60 60" style="width:56px"><g transform="translate(30 30) rotate(${rot}) scale(${flip ? -1 : 1} 1) translate(-30 -30)"><path d="M12 12 H40 V24 H24 V48 H12 Z" fill="#7e57c2"/><circle cx="36" cy="18" r="3" fill="#fff"/></g></svg>`;
const woodF = (c, rep) => plankTex(c, rep, [130, 84, 52], { n: 8 });
const wallT = (c, rep, a = '#6a2a3a', b = '#4a1a28') => c.ctex(256, 256, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 6, h); g.fillStyle = '#c9a227'; g.fillRect(0, h * .78, w, 6); g.fillStyle = '#3a1018'; g.fillRect(0, h * .8, w, h * .2); }, rep);
const curtainT = (c, rep) => c.ctex(256, 256, (g, w, h) => { for (let x = 0; x < w; x++) { const v = .55 + .45 * Math.sin(x / w * Math.PI * 8); g.fillStyle = `rgb(${Math.floor(150 * v + 40)},${Math.floor(20 * v + 10)},${Math.floor(30 * v + 15)})`; g.fillRect(x, 0, 1, h); } g.fillStyle = '#c9a227'; g.fillRect(0, h - 14, w, 10); }, rep);
function bulbRing(c, P, x, y, z, w, h, ry) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; P.add(g); const bm = M(0xfff8e1, { e: 0xffe0a0, ei: 1.3 }); for (let i = 0; i < 6; i++) { g.add(at(sph(.06, bm, 8), -w / 2 + i * w / 5, h / 2, .04)); } for (let i = 1; i < 4; i++) { g.add(at(sph(.06, bm, 8), -w / 2, h / 2 - i * h / 4, .04)); g.add(at(sph(.06, bm, 8), w / 2, h / 2 - i * h / 4, .04)); } return g; }
function theaterCat(c) { const cm = c.MD ? c.MD('cat') : null; if (cm) { const g = new c.THREE.Group(); g.add(cm); const B = n => c.byName(cm, n) || new c.THREE.Group(); return { g, head: B('cat_head'), tail: B('cat_tail') }; } const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const fur = M(0xf5f0e6, { r: .85 }), pat = M(0xe0913a, { r: .85 }); const body = at(sph(.18, fur, 12), 0, .22, 0); body.scale.set(1, .9, 1.5); g.add(body); const spot = at(sph(.12, pat, 10), .06, .3, -.05); spot.scale.set(1, .6, 1.4); g.add(spot); const head = new THREE.Group(); head.position.set(0, .42, .22); g.add(head); head.add(at(sph(.13, fur, 12), 0, 0, 0)); head.add(at(sph(.08, pat, 8), .05, .06, .03)); for (const k of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.05, .12, 6), k > 0 ? pat : fur); e.position.set(k * .07, .12, 0); e.rotation.z = -k * .25; head.add(e); head.add(at(sph(.022, M(0x2e7d32, { e: 0x1b5e20, ei: .5 }), 6), k * .05, .02, .11)); } head.add(at(sph(.018, M(0xf48fb1), 6), 0, -.02, .13)); const bow = at(sph(.04, M(0xc62828), 6), 0, -.08, .1); bow.scale.set(2.2, 1, 1); head.add(bow); const tail = new THREE.Group(); tail.position.set(0, .28, -.25); g.add(tail); tail.add(at(cyl(.025, .02, .45, pat, 6), 0, .22, 0)); tail.rotation.x = -.5; for (const [x, z] of [[-.07, .14], [.07, .14], [-.07, -.14], [.07, -.14]]) g.add(at(cyl(.028, .028, .18, fur, 6), x, .09, z)); return { g, head, tail }; }
function catStep(C, tt) { C.tail.rotation.z = Math.sin(tt * 2) * .5; C.head.rotation.y = Math.sin(tt * .7) * .5; }
function seatRow(c, S, n, x0, z, y, dx, col) { const { THREE, M, box, at } = c; const sm2 = M(col, { r: .8 }), fr = M(0x3a1a10, { r: .8 }); for (let i = 0; i < n; i++) { const x = x0 + i * dx; S.add(at(box(.6, .12, .55, sm2), x, y + .45, z)); S.add(at(box(.6, .7, .12, sm2), x, y + .8, z + .25)); S.add(at(box(.06, .45, .5, fr), x - .32, y + .25, z)); } }
function spotLamp(c) { const { THREE, M, cyl, box, at } = c; const g = new THREE.Group(); g.add(at(cyl(.06, .12, 1.4, M(0x37474f), 8), 0, .7, 0)); const head = new THREE.Group(); head.position.y = 1.5; g.add(head); const can = at(cyl(.28, .22, .6, M(0x212121, { r: .4 }), 16), 0, 0, 0); can.rotation.x = Math.PI / 2; head.add(can); const lens = at(cyl(.24, .24, .02, M(0x555555), 16), 0, 0, .31); lens.rotation.x = Math.PI / 2; head.add(lens); return { g, head, lens }; }

/* ===================== 방 1: 분장실 ===================== */
const room1 = {
  id: 'dress', name: '분장실',
  bounds: { type: 'rect', hw: 7.6, hd: 4.6 },
  start: { x: 0, z: 3.4, yaw: 0 }, backStart: { x: 5.6, z: -3.4, yaw: Math.PI },
  bg: 0x1a1014, exposure: 1.15, models: [], decoys: ['makeup', 'sofa'],
  sparkY: { rack: 2.0, mirror: 2.0, chest: 1.0, poster: 2.4, door: 2.8, makeup: 1.4, sofa: 1.0 },
  intro: '🎭 <b>분장실</b><br>연극제 공연 직전! 그런데 정전이 되더니 문이 모두 잠겼어요. 그림자 인형은 머리와 몸통이 떨어져 망가졌고요. 인형을 고치고 무대로 가요!',
  hints: ['<b>의상 걸이</b>의 번호 규칙과 <b>분장 거울</b>의 도형 돌리기를 풀어요. 어두운 <b>소품 상자</b>는 손전등을 골라 비춰요. 문 비밀번호는 <b>관객 수 포스터</b>에 있어요.', '번호는 4씩 커져요. 시계 방향 90° 돌리면 위쪽이 오른쪽으로 가요. 인형 머리와 몸통을 소지품에서 차례로 눌러 합쳐요.', '의상 번호 <b>19</b>. 포스터에서 가장 긴 막대는 화요일 <b>150</b>명.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(4401);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 4.2;
    P.add(new THREE.HemisphereLight(0xffe6d0, 0x2a1418, .5)); P.add(new THREE.AmbientLight(0x5a3a40, .35));
    for (const [x, z] of [[-4, 0], [4, 0]]) { const L = new THREE.PointLight(0xffe0b0, 6, 11, 1.3); L.position.set(x, H - .4, z); P.add(L); S.add(at(cyl(.4, .5, .2, M(0x5d4037), 12), x, H - .1, z)); }
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), M(0xffffff, { r: .85, map: woodF(c, [5, 3]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: wallT(c, [4, 1], '#7a5a6a', '#5a3a4a') });
    S.add(plane(c, 16, H, wM, 0, H / 2, -5, 0)); S.add(plane(c, 16, H, wM, 0, H / 2, 5, Math.PI)); S.add(plane(c, 10, H, wM, -8, H / 2, 0, Math.PI / 2)); S.add(plane(c, 10, H, wM, 8, H / 2, 0, -Math.PI / 2));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), M(0x2a1418, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    /* 분장 거울(북쪽, 3개) */
    const mg = new THREE.Group(); mg.position.set(-1.5, 0, -4.7); P.add(mg); mg.add(at(box(6.0, .9, .7, M(0xeceff1)), 0, .45, 0)); for (let i = 0; i < 3; i++) { mg.add(at(box(1.5, 1.4, .05, M(0xcfe8f5, { e: 0x334455, ei: .35, r: .02 })), -2 + i * 2, 1.9, -.3)); bulbRing(c, P, -1.5 - 2 + i * 2, 1.9, -5.0, 1.7, 1.6, 0); } r.mirShape = label(c, .5, .5, '', '#00000000', '#ffffff', 10); const shp = screen(c, .6, .6, 120, 120, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#7e57c2'; g.beginPath(); g.moveTo(24, 24); g.lineTo(80, 24); g.lineTo(80, 48); g.lineTo(48, 48); g.lineTo(48, 96); g.lineTo(24, 96); g.fill(); }); shp.material.transparent = true; shp.position.set(0, 1.9, -.26); mg.add(shp); for (const x of [-2, 2]) mg.add(at(sph(.12, M([0xf48fb1, 0x80deea][x > 0 ? 1 : 0]), 10), x, 1.0, 0)); r.mDrw = new THREE.Group(); mg.add(r.mDrw); r.mDrw.add(at(box(.9, .2, .1, M(0xb0bec5)), 0, .6, .36));
    col(-1.5, -4.7, 1.0); col(-3.5, -4.7, 1.0); col(.5, -4.7, 1.0); col(-5.5, -4.7, .6); col(2.5, -4.7, .6); obj('mirror', mg, [-1.5, -3.2], '분장 거울', 2.0);
    const mkH = new THREE.Group(); mkH.position.set(-3.5, 0, -4.4); P.add(mkH); put(mkH, hitBox(c, 1, .4, .6)).position.y = 1.0; obj('makeup', mkH, [-3.5, -3.2], '분장 도구', 1.8);
    /* 의상 걸이(서쪽) */
    const rk = new THREE.Group(); rk.position.set(-7.0, 0, 1.4); rk.rotation.y = Math.PI / 2; P.add(rk); put(rk, at(cyl(.04, .04, 3.2, M(0x9e9e9e), 6), 0, 2.0, 0)).rotation.z = Math.PI / 2; for (const x of [-1.6, 1.6]) rk.add(at(cyl(.04, .04, 2.0, M(0x9e9e9e), 6), x, 1.0, 0)); const cc = [0xe53935, 0x1e88e5, 0xffb300, 0x43a047, 0x8e24aa]; const nums = ['3', '7', '11', '15', '?']; for (let i = 0; i < 5; i++) { const cl = at(box(.5, 1.2, .12, M(cc[i], { r: .9 })), -1.2 + i * .6, 1.3, 0); cl.rotation.y = .2; rk.add(cl); const tg = label(c, .3, .2, nums[i], '#fff8e1', '#3e2723', 44); tg.position.set(-1.2 + i * .6, 1.75, .1); rk.add(tg); }
    col(-7.0, 1.4, 1.0); col(-7.0, .2, .6); col(-7.0, 2.6, .6); obj('rack', rk, [-5.6, 1.4], '의상 걸이', 2.0);
    /* 소품 상자(동쪽 남, 어두운 구석) */
    const ch = new THREE.Group(); ch.position.set(6.8, 0, 3.6); ch.rotation.y = -Math.PI / 2; P.add(ch); ch.add(at(box(1.4, .7, .9, M(0x5d4037, { r: .8 })), 0, .35, 0)); r.chLid = new THREE.Group(); r.chLid.position.set(0, .7, -.45); ch.add(r.chLid); r.chLid.add(at(box(1.42, .1, .92, M(0x4e342e)), 0, .05, .45)); const shade = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.4, 2.4), M(0x000000, { t: true, op: .55 })); shade.position.set(6.8, 1.2, 3.6); P.add(shade); r.shade = shade;
    col(6.8, 3.6, .9); obj('chest', ch, [5.2, 3.6], '구석의 소품 상자', 2.0);
    /* 관객 수 포스터(동쪽) */
    const ps = screen(c, 2.4, 1.6, 360, 240, (g, w, h) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, h); TXT(g, '요일별 관객 수 (한 칸 = 10명)', w / 2, 20, 18, '#5d4037'); const D = [['월', 120], ['화', 150], ['수', 90], ['목', 130], ['금', 110]]; D.forEach(([d, v], i) => { g.fillStyle = '#ff8a65'; g.fillRect(50 + i * 60, 210 - v * 1.1, 34, v * 1.1); TXT(g, d, 67 + i * 60, 226, 18, '#5d4037'); }); g.strokeStyle = '#d7ccc8'; for (let v = 0; v <= 150; v += 50) { g.beginPath(); g.moveTo(40, 210 - v * 1.1); g.lineTo(w - 10, 210 - v * 1.1); g.stroke(); } }); ps.position.set(7.97, 2.4, -1.0); ps.rotation.y = -Math.PI / 2; P.add(ps); const psH = new THREE.Group(); psH.position.set(7.8, 0, -1.0); P.add(psH); put(psH, hitBox(c, .3, 1.8, 2.4)).position.y = 2.4; obj('poster', psH, [6.4, -1.0], '관객 수 포스터', 2.2);
    const sf = new THREE.Group(); sf.position.set(-4.0, 0, 3.9); P.add(sf); sf.add(at(box(2.4, .5, .9, M(0x8e24aa, { r: .9 })), 0, .35, 0)); sf.add(at(box(2.4, .7, .25, M(0x8e24aa, { r: .9 })), 0, .85, .35)); col(-4.0, 3.9, 1.2); obj('sofa', sf, [-4.0, 2.3], '대기실 소파', 1.8);
    /* 문(동쪽 북) */
    r.dg = new THREE.Group(); r.dg.position.set(7.95, 0, -3.4); r.dg.rotation.y = -Math.PI / 2; P.add(r.dg); r.dg.add(at(box(1.8, 2.9, .12, M(0x3e2723)), 0, 1.45, 0)); r.dp = new THREE.Group(); r.dp.position.x = -.75; r.dg.add(r.dp); r.dp.add(at(box(1.5, 2.6, .1, M(0x6d4c41, { r: .8 })), .75, 1.3, .06)); r.dp.add(at(box(.6, .3, .1, M(0x000000, { e: 0xffab40, ei: .5 })), .75, 1.5, .12)); const ldl = label(c, 1.6, .3, '🔦 그림자 무대', '#3e2723', '#ffcc80', 26); ldl.position.set(0, 3.1, .07); r.dg.add(ldl);
    obj('door', r.dg, [6.4, -3.4], '무대로 가는 문', 2.2);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    makeup(a) { a.toast('분, 립스틱, 수염 스티커… 그런데 바닥에 작은 <b>고양이 발자국</b>이 찍혀 있어요!', 2000); },
    sofa(a) { a.toast('소파 위에 흰 털과 주황 털이 묻어 있어요. 누가 여기서 낮잠을 잤나 봐요.', 2000); },
    poster(a) { a.done('poster'); a.look('📊 관객 수 포스터', barSvg(), 'bars'); },
    rack(a, sel) {
      if (a.flag('rack')) { a.toast('의상이 가지런히 걸려 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '👗 의상 걸이', intro: '<div class="paper">의상 번호표가 차례로 <b>3, 7, 11, 15, □</b> 이렇게 걸려 있어요. 마지막 의상의 번호는?</div>', placeholder: '번호', max: 3, answer: '19', wrong: v => (String(v).trim() === '18' ? '4씩 커지는 규칙이에요!' : null),
        ok: '마지막 의상 주머니에서 손전등이 나왔어요!', onSolve: () => { a.setFlag('rack'); a.done('rack'); a.give('torch', '어두운 곳을 비출 수 있어요.'); } });
    },
    mirror(a, sel) {
      if (a.flag('mirror')) { a.toast('거울 서랍은 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '🪞 분장 거울 퍼즐', intro: `<div class="paper" style="text-align:center">이 조각을 <b>시계 방향으로 90°</b> 돌리면 어떤 모양일까요?<br>${shapeSvg(0, false)}</div>`, qs: [['알맞은 모양을 고르세요.', [shapeSvg(90, false), shapeSvg(-90, false), shapeSvg(0, true)], 0]],
        ok: '거울 아래 서랍에서 인형 머리가 나왔어요!', onSolve: () => { a.setFlag('mirror'); a.done('mirror'); a.give('head', '그림자 인형의 머리예요.'); } });
    },
    chest(a, sel) {
      if (a.flag('chest')) { a.toast('소품 상자는 비었어요.', 1200); return; }
      if (sel !== 'torch') { if (sel) { a.wrongItem(); return; } a.toast('구석이 너무 어두워서 상자 안이 안 보여요.', 2000); return; }
      a.setFlag('chest'); a.done('chest'); a.look('🔦 소품 상자 안', '<p>손전등으로 비추니 <b>인형 몸통</b>과 반쪽짜리 <b>공연 표</b>가 보여요! 상자 모서리엔 고양이 털이 잔뜩…</p>'); setTimeout(() => a.give('body', '그림자 인형의 몸통이에요.'), 400); setTimeout(() => a.give('ticketA', '표 조각 뒷면에 숫자 <b>8</b>이 있어요.'), 1600);
    },
    door(a, sel) {
      if (a.flag('door1')) { a.toast('그림자 무대로 가요.', 900); setTimeout(() => a.goRoom(1), 400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🚪 무대로 가는 문', intro: '<div class="paper">“관객이 <b>가장 많았던 요일</b>의 관객 수를 입력하세요.”</div>', placeholder: '명', max: 4, answer: '150', wrong: v => (String(v).trim() === '15' ? '눈금 한 칸이 10명이에요!' : null),
        ok: '문이 열렸어요! 그림자 무대로!', onSolve: () => { a.setFlag('door1'); a.done('door'); setTimeout(() => a.goRoom(1), 1300); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return;
    r.shade.visible = !a.flag('chest'); if (a.flag('chest')) r.chLid.rotation.x = Math.max(-1.5, r.chLid.rotation.x - dt * 2); if (a.flag('mirror')) r.mDrw.position.z = Math.min(.4, r.mDrw.position.z + dt);
    if (a.flag('door1')) r.dp.rotation.y = Math.max(-1.5, r.dp.rotation.y - dt * 2);
  },
};

/* ===================== 방 2: 그림자 무대 ===================== */
const SCZ = -4.6, LX = 0, LZ = 3.2;
const room2 = {
  id: 'stage', name: '그림자 무대',
  bounds: { type: 'rect', hw: 9.6, hd: 6.6 },
  start: { x: -8.0, z: 5.2, yaw: -.7 }, backStart: { x: -8.0, z: 5.2, yaw: -.7 },
  bg: 0x0c0a10, exposure: 1.2, models: ['cat'], decoys: ['sandbag', 'ropes'],
  sparkY: { props: 1.4, spot: 2.2, screen: 3.4, door: 2.8, back: 2.6, sandbag: .8, ropes: 2.4 },
  intro: '🔦 <b>그림자 무대</b><br>깜깜한 무대 뒤편! 커다란 흰 막과 꺼진 무대 조명이 보여요. 조명을 켜야 그림자 인형극을 할 수 있어요.',
  hints: ['<b>소품 상자</b>에서 전구를 찾아 <b>무대 조명</b>에 끼워요. 막에 나타난 괴물 그림자가 무섭다면… <b>조명 쪽</b>을 다시 살펴봐요.', '빛을 잘 통과시키지 못하는 물체가 진한 그림자를 만들어요. 물체가 조명에 가까울수록 그림자가 커져요. 그림자 인형을 골라 막에 써요.', '소품: <b>나무판·종이 상자·책</b>. 그림자를 크게 = 인형을 조명에 가깝게, 모양 = 물체를 닮아요. 문: ⬅ ⬆ ➡ ⬆.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(4501);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 8;
    r.hemi = new THREE.HemisphereLight(0xc8c0e0, 0x1a1418, .3); P.add(r.hemi); P.add(new THREE.AmbientLight(0x40303a, .3)); const work = new THREE.PointLight(0x9ab0ff, 4, 14, 1.4); work.position.set(-6, 5, 3); P.add(work);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 14), M(0xffffff, { r: .85, map: plankTex(c, [6, 4], [60, 48, 44], { n: 10 }) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0x241a22, { r: 1 }); S.add(plane(c, 20, H, wM, 0, H / 2, -7, 0)); S.add(plane(c, 20, H, wM, 0, H / 2, 7, Math.PI)); S.add(plane(c, 14, H, wM, -10, H / 2, 0, Math.PI / 2)); S.add(plane(c, 14, H, wM, 10, H / 2, 0, -Math.PI / 2));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(20, 14), M(0x120c10)); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce); for (let x = -8; x <= 8; x += 2) S.add(at(box(.15, .15, 14, M(0x3a3a3a)), x, H - .6, 0));
    /* 흰 막(북쪽) */
    r.scrM = M(0xf5f0e6, { e: 0x000000, r: 1, side: THREE.DoubleSide }); const sc = new THREE.Mesh(new THREE.PlaneGeometry(10, 5.6), r.scrM); sc.position.set(0, 3.4, SCZ); S.add(sc); S.add(at(box(10.6, .3, .3, M(0x3e2723)), 0, 6.3, SCZ)); S.add(at(box(10.6, .3, .3, M(0x3e2723)), 0, .5, SCZ)); for (const k of [-1, 1]) S.add(at(box(.3, 6.2, .3, M(0x3e2723)), k * 5.15, 3.3, SCZ)); for (const k of [-1, 1]) { const cu = new THREE.Mesh(new THREE.PlaneGeometry(3, 7, 16, 1), M(0xffffff, { r: 1, map: curtainT(c, [2, 1]), side: THREE.DoubleSide })); const pa = cu.geometry.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 6) * .12); cu.position.set(k * 6.8, 3.5, SCZ + .2); S.add(cu); }
    /* 막에 비치는 그림자들 */
    const shMat = (draw) => new THREE.MeshBasicMaterial({ map: c.ctex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(15,10,15,.92)'; draw(g, w, h); }), transparent: true, depthWrite: false });
    r.monster = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 5.2), shMat((g) => { g.beginPath(); g.ellipse(128, 170, 70, 60, 0, 0, 7); g.fill(); g.beginPath(); g.arc(128, 92, 52, 0, 7); g.fill(); g.beginPath(); g.moveTo(84, 60); g.lineTo(70, 4); g.lineTo(112, 46); g.fill(); g.beginPath(); g.moveTo(172, 60); g.lineTo(186, 4); g.lineTo(144, 46); g.fill(); g.beginPath(); g.moveTo(190, 200); g.quadraticCurveTo(250, 160, 230, 90); g.lineTo(242, 88); g.quadraticCurveTo(262, 170, 196, 214); g.fill(); g.fillStyle = 'rgba(255,240,200,.9)'; g.beginPath(); g.ellipse(108, 88, 9, 14, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(148, 88, 9, 14, 0, 0, 7); g.fill(); }));
    r.monster.position.set(0, 3.3, SCZ + .03); r.monster.visible = false; P.add(r.monster);
    r.pupSh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.4), shMat((g) => { g.beginPath(); g.arc(128, 60, 34, 0, 7); g.fill(); g.beginPath(); g.moveTo(80, 100); g.lineTo(176, 100); g.lineTo(196, 220); g.lineTo(60, 220); g.fill(); g.fillRect(122, 220, 12, 36); g.beginPath(); g.moveTo(100, 30); g.lineTo(128, 0); g.lineTo(156, 30); g.fill(); })); r.pupSh.position.set(0, 3.1, SCZ + .03); r.pupSh.visible = false; P.add(r.pupSh);
    r.arrows = []; ['⬅', '⬆', '➡', '⬆'].forEach((t, i) => { const m = label(c, 1.4, 1.4, t, '#00000000', '#1a1018', 220); m.material.transparent = true; m.position.set(-3.3 + i * 2.2, 3.4, SCZ + .04); m.visible = false; P.add(m); r.arrows.push(m); });
    const scH = new THREE.Group(); scH.position.set(0, 0, SCZ + .2); P.add(scH); put(scH, hitBox(c, 10, 5.6, .3)).position.y = 3.4; obj('screen', scH, [0, SCZ + 3.2], '그림자 막', 2.8); for (let x = -5; x <= 5; x += 1) col(x, SCZ, .3);
    /* 무대 조명(가운데 남) */
    r.sp = spotLamp(c); r.sp.g.position.set(LX, 0, LZ); P.add(r.sp.g); r.spL = new THREE.SpotLight(0xfff3d6, 0, 20, .55, .4, 1); r.spL.position.set(LX, 1.5, LZ - .2); r.spL.target.position.set(0, 3.2, SCZ); P.add(r.spL); P.add(r.spL.target); r.spBeam = new THREE.Mesh(new THREE.CylinderGeometry(.25, 3.2, Math.abs(SCZ - LZ), 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff3d6, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); r.spBeam.rotation.x = Math.PI / 2; r.spBeam.position.set(LX, 2.3, (SCZ + LZ) / 2); P.add(r.spBeam);
    col(LX, LZ, .5); obj('spot', r.sp.g, [LX + 1.6, LZ + 1.2], '무대 조명', 2.0);
    r.cat = theaterCat(c); r.cat.g.position.set(LX, 0, LZ - .6); r.cat.g.rotation.y = Math.PI; r.cat.g.visible = false; P.add(r.cat.g);
    /* 소품 상자(서쪽) */
    const pb = new THREE.Group(); pb.position.set(-7.6, 0, -1.6); P.add(pb); pb.add(at(box(1.6, .8, 1.0, M(0x8d6e63)), 0, .4, 0)); pb.add(at(box(.6, .5, .05, M(0xa1887f)), -.3, .95, 0)); pb.add(at(cyl(.1, .1, .3, M(0xe1f5fe, { t: true, op: .5 }), 10), .4, 1.0, .2)); pb.add(at(box(.3, .4, .06, M(0xc62828)), .2, 1.0, -.2)); col(-7.6, -1.6, 1.0); obj('props', pb, [-6.0, -1.6], '소품 상자', 2.0);
    /* 밧줄·모래주머니 */
    const rp = new THREE.Group(); rp.position.set(9.6, 0, -1.0); P.add(rp); for (let i = 0; i < 6; i++) rp.add(at(cyl(.02, .02, 7, M(0xc8a46a), 4), 0, 3.6, -1.5 + i * .6)); rp.add(at(box(.3, 1.4, 4, M(0x5d4037)), -.1, 1.2, 0)); obj('ropes', rp, [8.2, -1.0], '무대 밧줄', 2.0); col(9.4, -1.0, .6); col(9.4, -2.6, .6); col(9.4, .6, .6);
    const sb = new THREE.Group(); sb.position.set(7.6, 0, 4.6); P.add(sb); for (let i = 0; i < 5; i++) { const s = at(sph(.3, M(0xc8b088, { r: 1 }), 10), (i % 3) * .55, .25 + Math.floor(i / 3) * .4, 0); s.scale.y = .7; sb.add(s); } col(8.1, 4.6, .9); obj('sandbag', sb, [7.6, 3.2], '모래주머니', 1.8);
    /* 화살표 문(동쪽 북) + 돌아가는 문 */
    r.dg = new THREE.Group(); r.dg.position.set(9.95, 0, -5.0); r.dg.rotation.y = -Math.PI / 2; P.add(r.dg); r.dg.add(at(box(1.8, 2.9, .12, M(0x3e2723)), 0, 1.45, 0)); r.dp = new THREE.Group(); r.dp.position.x = -.75; r.dg.add(r.dp); r.dp.add(at(box(1.5, 2.6, .1, M(0x6d4c41, { r: .8 })), .75, 1.3, .06)); const arl = label(c, 1.2, .36, '⬜ ⬜ ⬜ ⬜', '#3e2723', '#ffcc80', 40); arl.position.set(.75, 1.8, .12); r.dp.add(arl); const ldl = label(c, 1.6, .3, '🎟️ 관객석', '#3e2723', '#ffcc80', 26); ldl.position.set(0, 3.1, .07); r.dg.add(ldl); obj('door', r.dg, [8.4, -5.0], '화살표 자물쇠 문', 2.2);
    const bk = new THREE.Group(); bk.position.set(-9.95, 0, 5.2); bk.rotation.y = Math.PI / 2; P.add(bk); bk.add(at(box(1.6, 2.7, .12, M(0x6d4c41)), 0, 1.35, 0)); const bkl = label(c, 1.4, .3, '분장실', '#3e2723', '#ffcc80', 26); bkl.position.set(0, 2.95, .07); bk.add(bkl); obj('back', bk, [-8.6, 5.2], '분장실로 가는 문', 2.0);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { a.toast('분장실로 가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    sandbag(a) { a.toast('무대 장치를 고정하는 모래주머니예요. 무거워요!', 1400); },
    ropes(a) { a.toast('막과 배경을 올리고 내리는 밧줄이에요.', 1400); },
    props(a, sel) {
      if (a.flag('props')) { a.toast('소품 상자는 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '📦 소품 상자', intro: '<div class="paper">“빛을 비추었을 때 <b>그림자가 진하게 생기는</b> 물건만 모두 골라라.”</div>', items: [['wood', '나무판', '🪵'], ['glass', '유리컵', '🥛'], ['box', '종이 상자', '📦'], ['film', '투명 필름', '🎞️'], ['book', '책', '📕'], ['bottle', '투명 플라스틱병', '🧴']].map(([k, n, e]) => ({ k, n, e })), need: ['wood', 'box', 'book'],
        ok: '상자 밑바닥에서 무대 조명용 전구가 나왔어요!', onSolve: () => { a.setFlag('props'); a.done('props'); a.give('bulb', '무대 조명에 끼울 수 있어요.'); } });
    },
    spot(a, sel) {
      if (!a.flag('light')) {
        if (sel !== 'bulb') { if (sel) { a.wrongItem(); return; } a.toast('무대 조명에 <b>전구가 빠져</b> 있어요.', 2200); return; }
        a.take('bulb'); a.setFlag('light'); a.done('spot'); const r = a.refsOf(1); if (r) r.lT = 0; a.good(); a.toast('💡 전구를 끼우자 무대 조명이 번쩍! 그런데 막에… <b>집채만 한 괴물 그림자</b>가 나타났어요! 크아앙?!', 3200); return;
      }
      if (!a.flag('cat')) { a.setFlag('cat'); a.done('cat'); const r = a.refsOf(1); if (r) r.cT = 0;
        setTimeout(() => a.look('🐱 극장 유령의 정체!', '<div class="paper" style="line-height:1.8">조명 쪽을 살펴보니 — 조명 바로 앞에 <b>조그만 고양이</b>가 동그랗게 앉아 있어요! 흰 바탕에 주황 얼룩, 목엔 빨간 리본. 리본 이름표: <b>‘오페라’ — 극장 고양이</b>.<br>막의 <b>괴물 그림자</b>는 바로 오페라였어요! 물체가 <b>빛에 가까울수록 그림자는 커져요.</b> 손바닥만 한 고양이도 조명 코앞에 앉으면 집채만 한 괴물이 되는 거예요.<br>오페라가 “야옹” 하더니 관객석 쪽으로 쪼르르 달아나요.</div>', 'cat'), 1200); return; }
      if (sel) { a.wrongItem(); return; } a.toast('무대 조명이 흰 막을 환하게 비춰요.', 1400);
    },
    screen(a, sel) {
      if (a.flag('show')) { a.look('🎭 그림자 화살표', '<div class="paper" style="text-align:center;font-size:30px;background:#fff3e0">⬅ ⬆ ➡ ⬆</div>', 'arrows'); return; }
      if (!a.flag('light')) { if (sel) { a.wrongItem(); return; } a.toast('막이 깜깜해요. 조명이 있어야 그림자극을 할 수 있어요.', 2000); return; }
      if (!a.flag('cat')) { a.toast('으악! 막에 거대한 괴물 그림자가! 그림자가 생기는 <b>조명 쪽</b>을 뒤돌아보니…', 2200); setTimeout(() => room2.objects.spot(a, null), 900); return; }
      if (sel !== 'puppet') { if (sel) { a.wrongItem(); return; } a.toast('환한 그림자 막이에요. <b>그림자 인형</b>을 대 보면 어떨까요?', 2400); return; }
      a.lock({ type: 'quiz', title: '🎭 그림자 인형극 리허설', intro: '<p>인형을 막과 조명 사이에 대자 막에 그림자가 생겼어요! 객석에서 누군가 소리쳐요. “그림자를 더 크게!”</p>', qs: [['그림자를 <b>더 크게</b> 만들려면?', ['인형을 조명에 더 가깝게 한다', '인형을 막에 더 가깝게 한다', '조명을 끈다'], 0], ['그림자의 모양은 무엇과 닮았을까요?', ['조명의 모양', '물체(인형)의 모양', '막의 색깔'], 1]],
        ok: '리허설 대성공! 그림자들이 화살표를 만들고, 표 조각이 떨어졌어요!', onSolve: () => { a.setFlag('show'); a.done('screen'); a.take('puppet'); const r = a.refsOf(1); if (r) r.sT = 0; a.give('ticketB', '표 조각 뒷면에 숫자 <b>3</b>이 있어요.'); setTimeout(() => a.look('🎭 그림자 화살표', '<div class="paper" style="text-align:center;font-size:30px;background:#fff3e0">⬅ ⬆ ➡ ⬆</div>', 'arrows'), 2600); } });
    },
    door(a, sel) {
      if (a.flag('door2')) { a.toast('관객석으로 가요.', 900); setTimeout(() => a.goRoom(2), 400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'dir', title: '🚪 화살표 자물쇠 문', intro: `<p>그림자극에서 본 순서대로 눌러요.</p>${a.flag('show') ? '<div class="paper" style="text-align:center;font-size:26px">⬅ ⬆ ➡ ⬆</div>' : ''}`, answer: ['left', 'up', 'right', 'up'],
        ok: '문이 열렸어요! 관객석으로!', onSolve: () => { a.setFlag('door2'); a.done('door'); setTimeout(() => a.goRoom(2), 1300); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const on = a.flag('light'); if (on && r.lT === undefined) r.lT = 9; if (r.lT !== undefined) r.lT += dt; const k = on ? sm(r.lT, 0, .6) : 0;
    r.spL.intensity = k * 60; r.spBeam.material.opacity = k * .08; r.scrM.emissive.setHex(on ? 0x6a6050 : 0); r.hemi.intensity = .3 + k * .25; r.sp.head.rotation.x = -.08;
    const catOn = a.flag('cat'); if (catOn && r.cT === undefined) r.cT = 9; if (r.cT !== undefined) r.cT += dt;
    r.monster.visible = on && (!catOn || r.cT < 1.6); r.monster.scale.set(1 + Math.sin(tt * 1.3) * .04, 1 + Math.sin(tt * 1.7) * .05, 1); r.monster.position.x = Math.sin(tt * .6) * .3; if (catOn) r.monster.scale.multiplyScalar(Math.max(.05, 1 - sm(r.cT, .6, 1.6)));
    r.cat.g.visible = on && (!catOn || r.cT < 3.6); catStep(r.cat, tt); if (catOn) { const q = sm(r.cT, 1.2, 3.4); r.cat.g.position.set(LX + q * 9, 0, LZ - .6 - q * 8); r.cat.g.rotation.y = q > 0 ? Math.atan2(9, -8) : Math.PI; }
    const sh = a.flag('show'); if (sh && r.sT === undefined) r.sT = 9; if (r.sT !== undefined) r.sT += dt; r.pupSh.visible = sh && r.sT < 2.4; if (r.pupSh.visible) { r.pupSh.scale.setScalar(1 + Math.sin(r.sT * 2) * .25); r.pupSh.position.x = Math.sin(r.sT * 1.5) * 1.5; } r.arrows.forEach((m, i) => m.visible = sh && r.sT > 2.2 + i * .25);
    if (a.flag('door2')) r.dp.rotation.y = Math.max(-1.5, r.dp.rotation.y - dt * 2);
  },
};

/* ===================== 방 3: 관객석 ===================== */
const STZ = -9.0;
const room3 = {
  id: 'hall', name: '관객석',
  bounds: { type: 'rect', hw: 11.4, hd: 10.4 },
  start: { x: 10.0, z: 8.4, yaw: .8 },
  bg: 0x100810, exposure: 1.2, models: ['cat'], decoys: ['chandelier', 'seatsB'],
  sparkY: { seats: 1.6, booth: 2.0, console: 2.0, door: 3.0, chandelier: 6.0, seatsB: 1.4, back: 2.6 },
  intro: '🎟️ <b>관객석</b><br>텅 빈 관객석이 끝없이 펼쳐져 있어요. 커다란 무대 막은 내려져 있고요. 어둠 속 어딘가에서… “야옹?” 표 조각 3개를 모아 극장 출구를 열어요!',
  hints: ['<b>앞줄 좌석 번호판</b>과 <b>매표소</b> 문제를 풀어요. 뒤쪽 계단 위 <b>조명실 조종판</b>도 살펴봐요.', '좌석 번호는 3씩 커져요. 소수의 덧셈은 소수점의 자리를 맞춰 더해요. 출구는 문 위 그림 순서대로 표 조각 숫자를 넣어요.', '좌석 <b>14</b>. 매표소 2.5 + 1.8 = <b>4.3</b>. 출구: 🟨 8 · 🟥 3 · 🟦 5 → <b>835</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(4601);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 11;
    r.hemi = new THREE.HemisphereLight(0xffe0c8, 0x1a0c10, .45); P.add(r.hemi); P.add(new THREE.AmbientLight(0x50303a, .35));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(24, 22), M(0x7a1a2a, { r: 1, map: noiseTex(c, [6, 6], [120, 30, 44], 14, 2200, 3) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: wallT(c, [5, 2]) }); S.add(plane(c, 22, H, wM, -12, H / 2, 0, Math.PI / 2)); S.add(plane(c, 22, H, wM, 12, H / 2, 0, -Math.PI / 2)); S.add(plane(c, 24, H, wM, 0, H / 2, 11, Math.PI)); S.add(plane(c, 24, H, wM, 0, H / 2, -11, 0));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(24, 22), M(0x2a1018, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    for (let i = 0; i < 6; i++) { const L = new THREE.PointLight(0xffd8a8, 0, 10, 1.4); L.position.set(i % 2 ? 11.4 : -11.4, 4, -6 + Math.floor(i / 2) * 6); P.add(L); S.add(at(sph(.2, M(0xfff3e0, { e: 0xffd8a8, ei: 1 }), 10), i % 2 ? 11.8 : -11.8, 4, -6 + Math.floor(i / 2) * 6)); } r.wallL = P.children.filter(o => o.isPointLight);
    /* 무대(북쪽) + 큰 막 */
    S.add(at(box(24, 1.2, 4.0, M(0x3e2723)), 0, .6, STZ - .2)); const stf = new THREE.Mesh(new THREE.PlaneGeometry(24, 4), M(0xffffff, { r: .8, map: plankTex(c, [6, 1], [140, 92, 58], { n: 8 }) })); stf.rotation.x = -Math.PI / 2; stf.position.set(0, 1.21, STZ - .2); S.add(stf); S.add(at(box(24, 2.2, .6, M(0x6a1020)), 0, H - 1.1, STZ + 1.6)); S.add(at(box(.6, H, .8, M(0xc9a227, { e: 0x3a2800, ei: .3 })), -11.4, H / 2, STZ + 1.6)); S.add(at(box(.6, H, .8, M(0xc9a227, { e: 0x3a2800, ei: .3 })), 11.4, H / 2, STZ + 1.6));
    r.curtain = new THREE.Mesh(new THREE.PlaneGeometry(22.2, 8.6, 40, 1), M(0xffffff, { r: 1, map: curtainT(c, [6, 1]) })); const cpa = r.curtain.geometry.attributes.position; for (let i = 0; i < cpa.count; i++) cpa.setZ(i, Math.sin(cpa.getX(i) * 2.4) * .18); r.curtain.geometry.computeVertexNormals(); r.curtain.position.set(0, 1.2 + 4.3, STZ + 1.2); P.add(r.curtain);
    r.screenB = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), M(0xfff3e0, { e: 0x8a7a60, ei: .8, r: 1 })); r.screenB.position.set(0, 4.6, STZ - 1.8); P.add(r.screenB); r.show = []; const shp = (draw) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(3, 3.6), new THREE.MeshBasicMaterial({ map: c.ctex(128, 160, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(20,12,18,.95)'; draw(g); }), transparent: true, depthWrite: false })); P.add(m); return m; }; r.show.push(shp((g) => { g.beginPath(); g.arc(64, 34, 20, 0, 7); g.fill(); g.beginPath(); g.moveTo(36, 58); g.lineTo(92, 58); g.lineTo(104, 140); g.lineTo(24, 140); g.fill(); g.beginPath(); g.moveTo(48, 18); g.lineTo(64, 0); g.lineTo(80, 18); g.fill(); })); r.show.push(shp((g) => { g.beginPath(); g.ellipse(64, 110, 36, 30, 0, 0, 7); g.fill(); g.beginPath(); g.arc(64, 64, 26, 0, 7); g.fill(); g.beginPath(); g.moveTo(42, 48); g.lineTo(36, 18); g.lineTo(58, 40); g.fill(); g.beginPath(); g.moveTo(86, 48); g.lineTo(92, 18); g.lineTo(70, 40); g.fill(); })); r.show.forEach(m => { m.position.set(0, 4.4, STZ - 1.78); m.visible = false; });
    /* 좌석(경사) */
    for (let row = 0; row < 8; row++) { const z = -4.0 + row * 1.6, y = row * .28; if (row) for (const sx of [-7.375, 7.375]) S.add(at(box(6.1, y, 1.6, M(0x5a1020, { r: 1 })), sx, y / 2, z)); /* 계단식 바닥은 좌석 아래에만(가운데 통로는 평평) */ seatRow(c, S, 8, -10.0, z, y, .75, 0xb71c1c); seatRow(c, S, 8, 4.75, z, y, .75, 0xb71c1c); }
    for (let x = -11; x <= 11; x += 1.1) col(x, -7.7, .55); /* 무대 앞에서 멈추게 */
    for (let row = 0; row < 8; row++) for (const x of [-9.6, -8.4, -7.2, -6.0, -5.0, 5.0, 6.0, 7.2, 8.4, 9.6]) col(x, -4.0 + row * 1.6, .72);
    const frontNums = [['2', 0], ['5', 1], ['8', 2], ['11', 3], ['?', 4]]; frontNums.forEach(([t, i]) => { const lb = label(c, .4, .24, t, '#fff8e1', '#3e2723', 40); lb.position.set(-10.0 + (i + 1) * .75, .55, -4.32); S.add(lb); }); const stH = new THREE.Group(); stH.position.set(-7.4, 0, -4.0); P.add(stH); put(stH, hitBox(c, 5, 1.2, 1)).position.y = .6; obj('seats', stH, [-7.4, -5.6], '앞줄 좌석 번호판', 2.2);
    const sbH = new THREE.Group(); sbH.position.set(7.4, 0, 1.0); P.add(sbH); put(sbH, hitBox(c, 5, 1.6, 4)).position.y = 1.2; obj('seatsB', sbH, [3.6, 1.0], '빈 객석', 2.2);
    /* 샹들리에 */
    r.chand = new THREE.Group(); r.chand.position.set(0, H - 1.6, 0); P.add(r.chand); r.chand.add(at(cyl(.02, .02, 1.6, M(0xc9a227), 4), 0, .8, 0)); put(r.chand, at(new THREE.Mesh(new THREE.TorusGeometry(1.2, .06, 8, 24), M(0xc9a227, { e: 0x3a2800, ei: .5 })), 0, 0, 0)).rotation.x = Math.PI / 2; for (let i = 0; i < 12; i++) { const ang = i / 12 * Math.PI * 2; r.chand.add(at(sph(.1, M(0xfff8e1, { e: 0xffe0a0, ei: 1.2 }), 8), Math.cos(ang) * 1.2, .1, Math.sin(ang) * 1.2)); r.chand.add(at(new THREE.Mesh(new THREE.OctahedronGeometry(.08), M(0xe1f5fe, { t: true, op: .8 })), Math.cos(ang) * 1.2, -.25, Math.sin(ang) * 1.2)); } r.chL = new THREE.PointLight(0xffe0b0, 2, 22, 1.2); r.chL.position.set(0, H - 2.2, 0); P.add(r.chL); const chH = new THREE.Group(); chH.position.set(0, 0, 0); P.add(chH); put(chH, hitBox(c, 2.6, 1.2, 2.6)).position.y = H - 1.6; obj('chandelier', chH, [0, 2.0], '샹들리에', 3.0);
    /* 매표소(동쪽 남) */
    const bo = new THREE.Group(); bo.position.set(7.6, 0, 10.2); bo.rotation.y = Math.PI; P.add(bo); bo.add(at(box(2.6, 1.2, 1.0, M(0x6d4c41)), 0, .6, 0)); bo.add(at(box(2.6, 1.4, .06, M(0xcfe8f5, { t: true, op: .3 })), 0, 1.9, -.2)); bo.add(at(box(2.8, .3, 1.1, M(0xc62828)), 0, 2.75, -.1)); const bl = label(c, 2.0, .3, '🍿 2.5 · 🥤 1.8 (천 원)', '#c62828', '#ffffff', 28); bl.position.set(0, 2.75, .46); bo.add(bl); const clerk = person(c, { top: 0xc62828, bot: 0x37474f, hair: 0x5d4037, s: .9 }); clerk.g.position.set(0, 0, -.6); clerk.g.rotation.y = 0; bo.add(clerk.g); col(7.6, 10.2, 1.15); obj('booth', bo, [7.6, 8.4], '매표소', 2.0);
    /* 조명실(서쪽 남, 계단 위) */
    const cb = new THREE.Group(); cb.position.set(-8.4, 0, 10.0); cb.rotation.y = Math.PI; P.add(cb); for (let i = 0; i < 5; i++) cb.add(at(box(1.6, .3 + i * .3, .5, M(0x4e342e)), 2.2, (.3 + i * .3) / 2, -1.6 + i * .5)); cb.add(at(box(3.0, 1.6, 2.4, M(0x3e2723)), 0, .8, 0)); cb.add(at(box(2.6, .9, 1.2, M(0x263238)), 0, 2.05, -.2)); r.btn = []; const bcol = [0xff5252, 0xffeb3b, 0x69f0ae, 0x40c4ff]; for (let i = 0; i < 12; i++) { const bm = M(bcol[i % 4], { e: bcol[i % 4], ei: .2 }); cb.add(at(cyl(.06, .06, .04, bm, 10), -1.0 + (i % 6) * .4, 2.52, -.5 + Math.floor(i / 6) * .4)); r.btn.push(bm); } r.bigBtn = M(0xd50000, { e: 0xff1744, ei: .8 }); cb.add(at(cyl(.14, .14, .06, r.bigBtn, 14), .9, 2.53, .2)); const cbl = label(c, 1.4, .26, '조명실 · 전체 잠금', '#263238', '#ff8a80', 26); cbl.position.set(0, 2.25, .41); cb.add(cbl); r.cat = theaterCat(c); r.cat.g.position.set(.6, 2.5, 0); r.cat.g.rotation.y = -.6; cb.add(r.cat.g);
    col(-8.4, 10.0, 1.6); col(-10.6, 10.0, .8); obj('console', cb, [-8.4, 8.4], '조명실 조종판', 2.4);
    /* 관객(엔딩) */
    r.aud = []; const acol = [0xe53935, 0x1e88e5, 0x43a047, 0xffb300, 0x8e24aa, 0x00897b, 0xf06292, 0x3949ab, 0xff7043, 0x26a69a]; const ag = new THREE.Group(); P.add(ag); for (let row = 0; row < 8; row++) for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) { const g = new THREE.Group(); const x = (k ? 4.75 : -10.0) + (i * 2 + (row % 2)) * .75, z = -4.0 + row * 1.6 + .05, y = row * .28; g.position.set(x, y, z); g.add(at(cyl(.2, .24, .6, M(acol[(row * 8 + k * 4 + i) % 10], { r: .9 }), 8), 0, .8, 0)); g.add(at(sph(.17, M(0xf6d2b0, { r: .8 }), 10), 0, 1.28, 0)); g.add(at(sph(.18, M([0x3e2723, 0x212121, 0x5d4037][i % 3], { r: .9 }), 10), 0, 1.36, .04)); g.visible = false; ag.add(g); r.aud.push({ g, y, d: rr() }); }
    /* 출구(남쪽 큰 문) */
    r.ex = new THREE.Group(); r.ex.position.set(0, 0, 10.95); r.ex.rotation.y = Math.PI; P.add(r.ex); r.ex.add(at(box(5.2, 4.4, .3, M(0x3e2723)), 0, 2.2, 0)); r.exL = new THREE.Group(); r.exL.position.x = -2.3; r.ex.add(r.exL); r.exL.add(at(box(2.3, 4.0, .15, M(0x8d1a2a, { r: .8 })), 1.15, 2.0, .18)); r.exR = new THREE.Group(); r.exR.position.x = 2.3; r.ex.add(r.exR); r.exR.add(at(box(2.3, 4.0, .15, M(0x8d1a2a, { r: .8 })), -1.15, 2.0, .18)); const exl = label(c, 2.4, .5, '🟨 🟥 🟦', '#3e2723', '#ffffff', 50); exl.position.set(0, 4.7, .18); r.ex.add(exl); const exs = label(c, 1.6, .3, 'EXIT 출구', '#1b5e20', '#ffffff', 30); exs.position.set(0, 5.2, .18); r.ex.add(exs); r.exGlow = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.0), new THREE.MeshBasicMaterial({ color: 0xfff3d6 })); r.exGlow.position.set(0, 2.0, -.1); r.exGlow.rotation.y = Math.PI; r.ex.add(r.exGlow);
    obj('door', r.ex, [0, 9.2], '극장 출구', 2.4);
    const bk = new THREE.Group(); bk.position.set(11.95, 0, 8.4); bk.rotation.y = -Math.PI / 2; P.add(bk); bk.add(at(box(1.6, 2.7, .12, M(0x6d4c41)), 0, 1.35, 0)); const bkl = label(c, 1.4, .3, '그림자 무대', '#3e2723', '#ffcc80', 26); bkl.position.set(0, 2.95, .07); bk.add(bkl); obj('back', bk, [10.6, 8.4], '무대 뒤로 가는 문', 2.0);
    r.conf = confetti(c, 200); r.conf.g.visible = false; P.add(r.conf.g); r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { if (a.flag('exit')) return; a.toast('그림자 무대로 가요.', 900); setTimeout(() => a.goRoom(1), 400); },
    chandelier(a) { a.toast('반짝반짝 샹들리에예요. 정전이라 불빛이 희미해요.', 1500); },
    seatsB(a) { a.toast('텅 빈 객석이에요. 원래라면 전교생이 앉아 있어야 할 시간인데…', 1800); },
    console(a) {
      a.done('console'); if (a.flag('caught')) { a.toast('오페라가 조종판 옆에서 꾸벅꾸벅 졸아요.', 1600); return; } a.setFlag('caught');
      a.look('🐱 정전과 문 잠금의 범인!', '<div class="paper" style="line-height:1.8">계단 위 조명실에 올라가 보니 — 조종판 한가운데 <b>오페라</b>가 동그랗게 누워 꾸벅꾸벅!<br>오페라 엉덩이 밑에 깔린 커다란 빨간 단추에 <b>‘전체 조명 끄기 · 전체 문 잠금’</b>이라고 적혀 있어요.<br>따뜻한 조종판 위에서 낮잠을 자던 오페라가 단추를 꾹 눌러 버린 거예요! 그래서 정전이 되고, 문이 잠기고, 관객들은 밖에서 못 들어오고 있었던 거죠.<br><span class="small">잠금은 출구 문에서 공연 표로만 풀 수 있대요.</span></div>', 'caught');
    },
    seats(a, sel) {
      if (a.flag('seats')) { a.toast('앞줄 좌석 번호가 모두 채워졌어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '💺 앞줄 좌석 번호판', intro: '<div class="paper">앞줄 좌석 번호가 <b>2, 5, 8, 11, □</b> 차례로 붙어 있는데 하나가 비었어요.</div>', placeholder: '번호', max: 3, answer: '14', wrong: v => (String(v).trim() === '13' ? '3씩 커지는 규칙이에요!' : null),
        ok: '빈 좌석 밑에서 표 조각이 나왔어요!', onSolve: () => { a.setFlag('seats'); a.done('seats'); a.give('ticketC', '표 조각 뒷면에 숫자 <b>5</b>가 있어요.'); } });
    },
    booth(a, sel) {
      if (a.flag('booth')) { a.toast('매표소 언니가 손을 흔들어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🍿 매표소', intro: '<div class="paper">팝콘은 <b>2.5천 원</b>, 음료는 <b>1.8천 원</b>이에요. 둘 다 사면 모두 몇 천 원일까요?</div>', placeholder: '예: 3.6', max: 5, answer: ['4.3'], wrong: v => (String(v).trim() === '3.13' || String(v).trim() === '43' ? '소수점의 자리를 맞춰 더해 봐요!' : null),
        ok: '정답! 매표소에서 출구 사용법 쪽지를 줬어요.', onSolve: () => { a.setFlag('booth'); a.done('booth'); setTimeout(() => a.look('📝 매표소 쪽지', '<div class="paper">“출구 문 위 그림 순서대로, <b>표 조각 뒷면 숫자</b>를 넣으면 잠금이 풀려요. 문밖에서 다들 기다리고 있어요!”</div>', 'exitnote'), 1300); } });
    },
    door(a, sel) {
      if (a.flag('exit')) return; if (sel) { a.wrongItem(); return; }
      const n = ['ticketA', 'ticketB', 'ticketC'].filter(k => a.has(k)).length;
      a.lock({ type: 'number', title: '🚪 극장 출구', intro: `<div class="paper" style="text-align:center;font-size:32px">🟨 🟥 🟦</div><p class="small">“표 조각 뒷면 숫자를 그림 순서대로.” · 가진 표 조각 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '835', wrong: v => (String(v).trim() === '853' ? '표 조각을 얻은 순서가 아니라 그림 순서예요: 🟨 🟥 🟦' : null),
        ok: '딸깍! 잠금이 풀렸어요. 극장 불이 하나둘 켜져요…', onSolve: () => { a.setFlag('exit'); a.done('door'); const r = a.refsOf(2); if (r) r.eT = 0; } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2);
    catStep(r.cat, tt); r.chand.rotation.y = Math.sin(tt * .3) * .05; r.btn.forEach((m, i) => m.emissiveIntensity = .2 + (Math.sin(tt * 3 + i) > .6 ? .8 : 0));
    if (!a.flag('exit')) { camApply(r, a, null); return; }
    if (r.eT === undefined) r.eT = 0; r.eT += dt; const t = r.eT;
    const lit = sm(t, .3, 2.5); r.wallL.forEach(L => L.intensity = lit * 6); r.chL.intensity = 2 + lit * 14; r.hemi.intensity = .45 + lit * .4; r.bigBtn.emissiveIntensity = .8 * (1 - lit);
    r.exL.rotation.y = -1.4 * sm(t, 1, 2.6); r.exR.rotation.y = 1.4 * sm(t, 1, 2.6);
    if (t > 1.2 && !r.m1) { r.m1 = 1; a.toast('문이 활짝 열리자 — 와아아! 밖에서 기다리던 <b>전교생</b>이 우르르 들어와요!', 3200); }
    r.aud.forEach((o, i) => { const st = 2 + o.d * 3.5; o.g.visible = t > st; if (o.g.visible) { const q = sm(t, st, st + .6); o.g.position.y = o.y + (1 - q) * .6 + (t > 11 ? Math.abs(Math.sin(tt * 8 + i)) * .12 : 0); } });
    /* 무대로 시선 → 막이 오르고 그림자극 */
    const cu = sm(t, 1.0, 3.2); camApply(r, a, { x: (S.x ?? 0) * (1 - cu) + 0 * cu, z: (S.z ?? 8) * (1 - cu) + 7.2 * cu, yaw: (r.y0 ?? (r.y0 = S.yaw ?? 0)) * (1 - cu), pitch: .08 * cu }, cu * 2.2);
    r.curtain.position.y = 1.2 + 4.3 + sm(t, 6, 9) * 8.6; r.curtain.scale.y = 1 - sm(t, 6, 9) * .3;
    if (t > 6 && !r.m2) { r.m2 = 1; a.toast('막이 스르르 오르고 그림자 인형극이 시작돼요! 🎭', 2800); }
    const sw = t > 8.5; r.show.forEach((m, i) => { m.visible = sw; m.position.x = (i ? 3 : -3) + Math.sin(tt * .8 + i * 2) * 1.6; m.scale.setScalar(1 + Math.sin(tt * 1.2 + i) * .25); });
    if (t > 12.5 && !r.m3) { r.m3 = 1; confBurst(r.conf, { x: 0, y: 6, z: 2 }, 5, 7); a.toast('짝짝짝짝! 관객들이 모두 일어나 박수를 쳐요. 오페라도 무대 위에서 꾸벅 인사! 🐱', 3400); } confStep(r.conf, dt);
    if (live && t > 12.5 && t < 15 && Math.floor(t * 10) !== r.cl) { r.cl = Math.floor(t * 10); a.beep(800 + rr() * 900, .03, 'square', .015); }
    fadeTo(r, sm(t, 17, 18.5)); if (t > 18.7 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); }
  },
};

export default {
  id: 'g4-shadow-3d', saveVer: 2, title: '그림자 인형 극장', emoji: '🎭', subtitle: '4학년 · 수학 · 과학', grade: 4, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffcc80', night: '#1a1014', panel: 'rgba(40,20,28,.92)', box1: '#3a1c28', box2: '#26121a', line: 'rgba(255,204,128,.45)' },
  story: `<p>학교 연극제 날, 우리 반은 <b>그림자 인형극</b> 담당이에요! 그런데 공연 직전 갑자기 정전이 되고, 극장 문이 모두 잠겨 버렸어요. 그림자 인형도 망가졌고요.</p><p>게다가 무대 막에는 집채만 한 <b>‘극장 유령’ 그림자</b>가 어슬렁거린다는 소문…</p><p><b>분장실 ↔ 그림자 무대 ↔ 관객석</b>을 지나 인형을 고치고, 공연을 성공시키고, 극장 문을 열어요. 물건은 <b>골라서</b> 쓰거나 <b>두 개를 합칠</b> 수 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>막이 오르고 그림자 인형극 대성공! 전교생의 박수갈채가 쏟아져요. 🎭👏</p><p>연극부 선생님: <i>“규칙 찾기, 도형 돌리기, 막대그래프, 그림자의 성질, 소수의 덧셈까지! 극장 유령의 정체도 밝혀냈구나. 최고의 인형극 감독이야!”</i></p>`,
  titles: ['🏆 천재 인형극 감독', '🎭 무대 조명 마스터', '🐱 오페라의 단짝', '🎟️ 꼬마 안내원'],
  items: {
    torch: { n: '손전등', e: '🔦', d: '어두운 곳을 비출 수 있어요.' },
    head: { n: '인형 머리', e: '🙂', d: '그림자 인형의 머리예요.' },
    body: { n: '인형 몸통', e: '🧥', d: '그림자 인형의 몸통이에요.' },
    puppet: { n: '그림자 인형', e: '🎎', d: '막대 끝에 달린 그림자 인형이에요.' },
    ticketA: { n: '노란 표 조각', e: '🟨', d: '뒷면에 숫자 <b>8</b>이 있어요.' },
    bulb: { n: '전구', e: '💡', d: '무대 조명에 끼울 수 있어요.' },
    ticketB: { n: '빨간 표 조각', e: '🟥', d: '뒷면에 숫자 <b>3</b>이 있어요.' },
    ticketC: { n: '파란 표 조각', e: '🟦', d: '뒷면에 숫자 <b>5</b>가 있어요.' },
  },
  combos: [['head', 'body', 'puppet', '머리와 몸통을 이어 그림자 인형을 고쳤어요!']],
  rooms: [room1, room2, room3],
};
