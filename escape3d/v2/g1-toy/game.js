/* 1학년 「장난감 나라 대모험」 — 방 2개
   장난감 방(수 세기·여러 가지 모양, 태엽 열쇠로 기차 움직이기) → 놀이 정원(몇 시·덧셈, 곰 인형에게 풍선) */
import { wallTex, makeDoor, openDoor, railing } from '../engine/kit.js';

function tileTex(ctex, a, b) { return ctex(256, 256, (g, w) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); } }, [5, 5]); }
function clockSvg(h, m = 0) { const ah = ((h % 12) + m / 60) * 30 * Math.PI / 180, am = m * 6 * Math.PI / 180; return `<svg viewBox="0 0 120 120" style="width:130px;display:block;margin:6px auto"><circle cx="60" cy="60" r="54" fill="#fff" stroke="#ff8fb1" stroke-width="8"/>${Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${60 + Math.sin(a) * 40}" y="${66 - Math.cos(a) * 40}" text-anchor="middle" font-size="14" font-family="Jua" fill="#333">${i + 1}</text>`; }).join('')}<line x1="60" y1="60" x2="${60 + Math.sin(ah) * 26}" y2="${60 - Math.cos(ah) * 26}" stroke="#333" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="60" x2="${60 + Math.sin(am) * 40}" y2="${60 - Math.cos(am) * 40}" stroke="#e53935" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="5" fill="#333"/></svg>`; }

/* ---------- 방 1 : 장난감 방 ---------- */
const HW1 = 4.2, HD1 = 3.6, H1 = 3.1;
const SHAPES = [['ball', '공', '⚽'], ['dice', '주사위', '🎲'], ['coin', '동전', '🪙'], ['box', '선물 상자', '🎁'], ['donut', '도넛', '🍩'], ['tri', '삼각 김밥', '🍙']];
const room1 = {
  id: 'toyroom', name: '장난감 방', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 2.4, yaw: 0 }, backStart: { x: -1.8, z: -HD1 + 1.4, yaw: Math.PI }, bg: 0xfff8e1, exposure: 1.05,
  models: ['toyshelf', 'trainset', 'shapebox', 'rockinghorse', 'pendant', 'door'],
  decoys: ['horse'], sparkY: { train: 1.2, shapes: 1.3 },
  intro: '🧸 <b>장난감 방</b><br>✨ 반짝이는 곳을 눌러 봐요! 장난감 기차가 문 열쇠를 싣고 있대요.',
  hints: ['블록 선반의 블록을 세어 보세요. 다 세면 <b>태엽 열쇠</b>가 나와요.', '태엽 열쇠를 아래에서 골라 놓고 기차를 눌러요. 기차가 문 열쇠를 가져다줘요.', '블록은 <b>8</b>개. 동그라미 모양은 공·동전·도넛. 문 열쇠를 골라 문을 눌러요.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: tileTex(ctex, '#fff3c4', '#ffe082'), wall: wallTex(ctex, rnd, '#e3f2fd', '#bbdefb', '#ffb703'), ceil: 0xfffdf5 });
    scene.add(new THREE.HemisphereLight(0xffffff, 0xffe082, 1.1)); scene.add(new THREE.AmbientLight(0xfff8e1, .3));
    for (const x of [-1.4, 1.6]) { let p = MD('pendant'); if (!p) { p = new THREE.Group(); } p.position.set(x, H1 - 1.0, 0); scene.add(p); const L = new THREE.PointLight(0xffffff, 7, 7, 2); L.position.set(x, H1 - 1.3, 0); scene.add(L); }
    const door = makeDoor(c, -1.8, -HD1 + .06, -1.8, 0, false); obj('door', door.d, [-1.8, -HD1 + 1.1], '정원으로 가는 문');
    let sh = MD('toyshelf'); if (!sh) { sh = new THREE.Group(); sh.add(at(box(1.8, 1.6, .4, M(0xffb703)), 0, .8, 0)); }
    faceTo(sh, 1.6, -HD1 + .25, 1.6, 0); scene.add(sh); obj('shelf', sh, [1.6, -HD1 + 1.3], '블록 선반'); col(1.6, -HD1 + .25, .9);
    let ts = MD('trainset'), train = null; if (ts) train = byName(ts, 'train'); else { ts = new THREE.Group(); train = new THREE.Group(); train.add(at(box(.26, .14, .16, M(0xef4444)), .9, .12, 0)); ts.add(train); }
    const keyM = at(box(.06, .03, .16, M(0xffd54f, { m: .8, r: .3 })), .9, .3, 0); if (train) train.add(keyM);
    ts.position.set(-1.2, 0, .6); scene.add(ts); obj('train', ts, [-1.2, 1.9], '멈춘 장난감 기차', 1.9); col(-1.2, .6, 1.0);
    let sb = MD('shapebox'); if (!sb) { sb = new THREE.Group(); sb.add(at(box(.9, .55, .6, M(0x60a5fa)), 0, .27, 0)); }
    faceTo(sb, HW1 - .6, 1.4, 0, 1.4); scene.add(sb); obj('shapes', sb, [HW1 - 1.6, 1.4], '모양 상자', 1.6); col(HW1 - .6, 1.4, .5);
    let hs = MD('rockinghorse'); if (!hs) { hs = new THREE.Group(); hs.add(at(new THREE.Mesh(new THREE.SphereGeometry(.25, 16, 10), M(0xfbbf24)), 0, .55, 0)); }
    faceTo(hs, -HW1 + .7, -1.2, 0, 0); scene.add(hs); obj('horse', hs, [-HW1 + 1.6, -1.0], '흔들 목마', 1.5); col(-HW1 + .7, -1.2, .5);
    return { door, train, keyM, hs };
  },
  objects: {
    horse(a) { a.toast('흔들흔들~ 목마를 타 보니 재미있어요! 하지만 단서는 없어요.'); },
    shelf(a) {
      if (a.flag('shelf')) return a.toast('블록이 알록달록 놓여 있어요.');
      a.lock({ type: 'number', title: '🧱 블록 선반', intro: `<div class="paper" style="text-align:center;font-size:30px">🟥🟧🟨🟩<br>🟦🟪🟫⬜</div><p>“블록이 <b>모두 몇 개</b>인지 세어 보세요!”</p>`, placeholder: '숫자', max: 2, answer: ['8', '08'],
        ok: '딩동댕! 선반에서 태엽 열쇠가 떨어졌어요.', onSolve: () => { a.setFlag('shelf'); a.give('windup', '장난감을 움직이게 해요.'); } });
    },
    shapes(a) {
      if (a.flag('shapes')) return a.toast('모양 상자 뚜껑이 열려 있어요.');
      a.lock({ type: 'pick', title: '🔵 모양 상자', intro: '<div class="paper">“<b>동그라미(○) 모양</b>인 것을 모두 골라 넣어요!”</div>', items: SHAPES.map(([k, n, e]) => ({ k, n, e })), need: ['ball', 'coin', 'donut'],
        ok: '뚜껑이 열리고 빨간 풍선이 둥실 떠올랐어요!', onSolve: () => { a.setFlag('shapes'); a.give('balloon', '누군가에게 선물하면 좋아할 것 같아요.'); } });
    },
    train(a, sel) {
      if (a.flag('train')) return a.toast('칙칙폭폭! 기차가 신나게 달려요.');
      if (sel !== 'windup') return a.toast('기차가 멈춰 있어요. 기차 위에 <b>열쇠</b>가 실려 있어요! 기차를 움직이려면…', 2600);
      a.take('windup'); a.setFlag('train'); a.good(); a.toast('끼릭끼릭~ 태엽을 감았더니 기차가 달려와 열쇠를 내려 줬어요!', 2600); setTimeout(() => a.give('key', '정원으로 가는 문 열쇠예요.'), 900);
    },
    door(a, sel) {
      if (a.flag('door1')) return a.next();
      if (sel !== 'key') return a.toast(a.has('key') ? '🔑 열쇠를 골라 문을 눌러요!' : '문이 잠겨 있어요.', 2000);
      a.take('key'); a.setFlag('door1'); a.good(); a.toast('딸깍! 정원으로 나가요!'); setTimeout(() => a.next(), 1200);
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); if (r.train && a.flag('train')) r.train.rotation.y += dt * .9; r.keyM.visible = !a.flag('train'); if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 놀이 정원 ---------- */
const HW2 = 4.4, HD2 = 4.4;
const room2 = {
  id: 'garden', name: '놀이 정원', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, bg: 0xaee3ff, exposure: 1.0,
  models: ['kidtable', 'teddy', 'door'],
  sparkY: { flowers: 1.0, teddy: 1.6 },
  intro: '🌷 <b>놀이 정원</b><br>정원 문을 열고 집으로 돌아가요! 곰 인형이 무언가 갖고 싶은가 봐요.',
  hints: ['장난감 방에서 얻은 <b>풍선</b>을 골라 곰 인형에게 줘 보세요.', '작은 탁자의 시계 문제를 풀면 정원 문 비밀번호 힌트가 나와요. 꽃밭의 꽃을 세어요.', '시계는 <b>3시</b>. 빨간 꽃 3송이 + 노란 꽃 4송이 = <b>7</b>. 정원 열쇠를 골라 문을 누르고 7을 넣어요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    const grass = ctex(256, 256, (g, w) => { g.fillStyle = '#8bd36b'; g.fillRect(0, 0, w, w); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(80, 120)},${rnd(170, 210)},${rnd(80, 110)},.6)`; g.fillRect(rnd(0, w), rnd(0, w), 2, 6); } }, [8, 8]);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), M(0xffffff, { map: grass })); ground.rotation.x = -Math.PI / 2; scene.add(ground);
    const fenceC = [[-HW2 - .2, -HD2 - .2, HW2 + .2, -HD2 - .2], [-HW2 - .2, -HD2 - .2, -HW2 - .2, HD2 + .2], [HW2 + .2, -HD2 - .2, HW2 + .2, HD2 + .2]]; fenceC.forEach(f => railing(c, ...f, .8));
    for (let i = 0; i < 10; i++) { const tr = new THREE.Group(); tr.add(at(cyl(.15, .2, 1.6, M(0x8d6e63)), 0, .8, 0)); tr.add(at(sph(.9, M(0x4caf50)), 0, 2.1, 0)); const a2 = i / 10 * Math.PI * 2; tr.position.set(Math.cos(a2) * 12, 0, Math.sin(a2) * 12); scene.add(tr); }
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8bd36b, 1.1)); const sun = new THREE.DirectionalLight(0xfff5e0, 1.4); sun.position.set(4, 10, 6); scene.add(sun);
    const door = makeDoor(c, 0, -HD2 + .06, 0, 0, false); obj('door', door.d, [0, -HD2 + 1.1], '정원 문');
    let kt = MD('kidtable'); if (!kt) { kt = new THREE.Group(); kt.add(at(box(1.0, .55, .7, M(0xffb703)), 0, .27, 0)); }
    faceTo(kt, -2.6, -1.0, 0, 0); scene.add(kt); obj('table', kt, [-1.8, -.4], '작은 탁자와 시계', 1.7); col(-2.6, -1.0, .6);
    let td = MD('teddy'); if (!td) { td = new THREE.Group(); td.add(at(sph(.32, M(0xb5835a)), 0, .42, 0)); td.add(at(sph(.27, M(0xb5835a)), 0, .92, 0)); }
    td.scale.setScalar(1.1); faceTo(td, 2.6, -.6, 0, 1); scene.add(td); obj('teddy', td, [1.8, 0], '곰 인형 뭉치', 1.7); col(2.6, -.6, .45);
    const bal = new THREE.Group(); bal.add(at(sph(.22, M(0xe53935, { r: .3 })), 0, 2.0, 0)); bal.add(at(cyl(.005, .005, 1.0, M(0xffffff), 4), 0, 1.35, 0)); bal.position.set(2.9, 0, -.6); bal.visible = false; scene.add(bal);
    const fl = new THREE.Group(); fl.add(at(box(2.2, .2, 1.0, M(0x795548)), 0, .1, 0));
    [[0xe53935, 3], [0xfdd835, 4]].forEach(([cc, n], row) => { for (let i = 0; i < n; i++) { const f = new THREE.Group(); f.add(at(cyl(.015, .015, .4, M(0x388e3c), 5), 0, .4, 0)); f.add(at(sph(.09, M(cc)), 0, .62, 0)); f.add(at(sph(.04, M(0xfff59d)), 0, .64, .06)); f.position.set(-.8 + i * (1.6 / (n - 1 || 1)), 0, -.25 + row * .5); fl.add(f); } });
    fl.position.set(1.4, 0, 2.6); scene.add(fl); obj('flowers', fl, [1.4, 1.5], '꽃밭', 1.7); col(.6, 2.6, .55); col(2.2, 2.6, .55);
    return { door, td, bal };
  },
  objects: {
    flowers(a) { a.look('🌷 꽃밭', '<p>예쁜 꽃밭이에요! 빨간 꽃과 노란 꽃이 피어 있어요.</p><div class="paper" style="text-align:center;font-size:28px">🌹🌹🌹<br>🌼🌼🌼🌼</div>', 'flowers'); },
    table(a) {
      if (a.flag('table')) return a.look('⏰ 작은 탁자', '<div class="paper">“정원 문 비밀번호는 <b>꽃밭의 꽃을 모두 더한 수</b>!”</div>', 'gatehint');
      a.lock({ type: 'quiz', title: '⏰ 작은 탁자의 시계', intro: clockSvg(3), qs: [['시계는 <b>몇 시</b>를 가리킬까요?', ['3시', '6시', '12시'], 0]],
        ok: '딩동! 시계 밑에서 쪽지가 나왔어요.', onSolve: () => { a.setFlag('table'); setTimeout(() => a.look('📝 쪽지', '<div class="paper">“정원 문 비밀번호는 <b>꽃밭의 꽃을 모두 더한 수</b>!”</div>', 'gatehint'), 1300); } });
    },
    teddy(a, sel) {
      if (a.flag('teddy')) return a.toast('뭉치가 풍선을 들고 활짝 웃어요! 🎈');
      if (sel !== 'balloon') return a.toast('곰 인형 뭉치가 시무룩해요. “나… <b>빨간 풍선</b>이 갖고 싶어.”', 2600);
      a.take('balloon'); a.setFlag('teddy'); a.good(); a.toast('“우와, 고마워!” 뭉치가 정원 열쇠를 줬어요!', 2400); setTimeout(() => a.give('gatekey', '정원 문 열쇠예요.'), 700);
    },
    door(a, sel) {
      if (a.flag('exit')) return;
      if (!a.flag('gateOpen')) { if (sel !== 'gatekey') return a.toast(a.has('gatekey') ? '🗝️ 정원 열쇠를 골라 문을 눌러요!' : '정원 문이 잠겨 있어요. 열쇠 구멍과 숫자 버튼이 있어요.', 2400); a.take('gatekey'); a.setFlag('gateOpen'); a.toast('열쇠를 돌렸어요! 이제 숫자를 눌러요.', 2000); return; }
      a.lock({ type: 'number', title: '🚪 정원 문 숫자', intro: '숫자 하나를 누르는 자물쇠예요.', placeholder: '숫자', max: 2, answer: ['7', '07'], wrong: v => (String(v).trim() === '34' ? '3과 4를 붙이지 말고 더해 봐요!' : null),
        ok: '문이 활짝 열렸어요! 집으로 가요!', onSolve: () => { a.setFlag('exit'); setTimeout(() => a.win(), 700); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); r.bal.visible = a.flag('teddy'); r.bal.position.y = Math.sin(tt * 2) * .05; r.td.rotation.z = a.flag('teddy') ? Math.sin(tt * 5) * .05 : 0; if (a.flag('exit')) openDoor(r.door, dt); },
};

export default {
  id: 'g1-toy-3d', title: '장난감 나라 대모험', emoji: '🧸', subtitle: '1학년 · 수학 · 통합', grade: 1, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffb703', night: '#1b2a4a', panel: 'rgba(27,42,74,.9)', box1: '#23386a', box2: '#1b2a4a', line: 'rgba(255,183,3,.45)' },
  story: `<p>장난감 나라에 놀러 왔다가 문이 잠겨 버렸어요! <b>장난감 방 → 놀이 정원</b>을 지나 집으로 돌아가요.</p><p>✨ 반짝이는 곳을 눌러요. 찾은 물건은 아래에 모여요. <b>물건을 눌러 고른 다음</b> 쓸 곳을 누르면 돼요!</p>`,
  winText: `<p>장난감 친구들이 손을 흔들어요. <i>“수 세기, 모양, 시계, 덧셈까지 척척! 또 놀러 와!”</i></p>`,
  titles: ['🏆 장난감 나라 영웅', '🌟 반짝반짝 탐험가', '🧸 장난감 친구', '🎈 씩씩한 꼬마'],
  items: {
    windup: { n: '태엽 열쇠', e: '🗝️', d: '장난감을 움직이게 해요.' },
    key: { n: '문 열쇠', e: '🔑', d: '정원으로 가는 문 열쇠예요.' },
    balloon: { n: '빨간 풍선', e: '🎈', d: '누군가에게 선물하면 좋아할 것 같아요.' },
    gatekey: { n: '정원 열쇠', e: '🗝️', d: '정원 문 열쇠예요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
