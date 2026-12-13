/* 2학년 「꼬마 수의사의 하루」 — 방 2개
   대기실(계절·길이·시각, 강아지에게 간식) → 진료실(모양 분류·곱셈구구·덧셈 문) */
import { wallTex, makeDoor, openDoor } from '../engine/kit.js';

function tileTex(ctex, a, b) { return ctex(256, 256, (g, w) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); } }, [5, 5]); }
function pendants(c, H, spots) { const { THREE, MD, at, cyl, M } = c; for (const [x, z] of spots) { let p = MD('pendant'); if (!p) { p = new THREE.Group(); p.add(at(cyl(.25, .35, .2, M(0x5eead4)), 0, 0, 0)); } p.position.set(x, H - 1.0, z); c.scene.add(p); const L = new THREE.PointLight(0xffffff, 7, 7, 2); L.position.set(x, H - 1.3, z); c.scene.add(L); } }
function pet(c, k, color) { const { THREE, MD, at, sph, M } = c; let g = MD(k); if (!g) { g = new THREE.Group(); g.add(at(sph(.22, M(color)), 0, .3, 0)); g.add(at(sph(.18, M(color)), 0, .58, -.2)); } return g; }
const SEASONS = [['spring', '꽃구경', '🌸'], ['summer', '물놀이', '🏖️'], ['autumn', '단풍놀이', '🍁'], ['winter', '눈사람 만들기', '⛄']];

/* ---------- 방 1 : 대기실 ---------- */
const HW1 = 4.2, HD1 = 3.6, H1 = 3.1;
const room1 = {
  id: 'lobby', name: '대기실', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 2.3, yaw: 0 }, backStart: { x: 1.8, z: -HD1 + 1.4, yaw: Math.PI }, bg: 0xe0f7fa, exposure: 1.05,
  models: ['seasonframe', 'heightruler', 'reception', 'bench', 'puppy', 'pendant', 'door'],
  decoys: ['bench'], sparkY: { puppy: 1.2, ruler: 2.3 },
  intro: '🐶 <b>대기실</b><br>오늘은 내가 꼬마 수의사! 진료실 문 열쇠를 강아지가 물고 있대요.',
  hints: ['강아지가 배고파 보여요. 사진 액자 문제를 풀면 <b>뼈다귀 간식</b>이 나와요. 간식을 골라 강아지에게 써요.', '키 재기 자와 접수대 시계 문제도 풀어 보세요. 진료실에서 쓸 물건이 나와요.', '사진: 꽃구경 → 물놀이 → 단풍놀이 → 눈사람. 1 m 20 cm = <b>120</b> cm. 2시 30분의 30분 뒤는 <b>3시</b>.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: tileTex(ctex, '#e0f2f1', '#b2dfdb'), wall: wallTex(ctex, rnd, '#e1f5fe', '#b3e5fc', '#80cbc4'), ceil: 0xf5fdff });
    scene.add(new THREE.HemisphereLight(0xffffff, 0xb2dfdb, 1.05)); scene.add(new THREE.AmbientLight(0xe0f7fa, .3)); pendants(c, H1, [[-1.4, 0], [1.6, 0]]);
    const door = makeDoor(c, 1.8, -HD1 + .06, 1.8, 0, false); obj('door', door.d, [1.8, -HD1 + 1.1], '진료실 문');
    let sf = MD('seasonframe'); if (!sf) { sf = new THREE.Group(); sf.add(at(box(2.0, 1.0, .06, M(0xffffff)), 0, 1.8, 0)); }
    faceTo(sf, -1.8, -HD1 + .08, -1.8, 0); scene.add(sf); obj('season', sf, [-1.8, -HD1 + 1.2], '계절 사진 액자');
    let hr = MD('heightruler'); if (!hr) { hr = new THREE.Group(); hr.add(at(box(.3, 2.0, .05, M(0xfff59d)), 0, 1.0, 0)); }
    faceTo(hr, -HW1 + .1, .4, 0, .4); scene.add(hr); obj('ruler', hr, [-HW1 + 1.1, .4], '키 재기 자');
    let rc = MD('reception'); if (!rc) { rc = new THREE.Group(); rc.add(at(box(1.6, 1.0, .6, M(0x80cbc4)), 0, .5, 0)); }
    faceTo(rc, HW1 - .5, .6, 0, .6); scene.add(rc); obj('desk', rc, [HW1 - 1.5, .6], '접수대', 1.7); col(HW1 - .5, 0, .5); col(HW1 - .5, 1.2, .5);
    let bn = MD('bench'); if (!bn) { bn = new THREE.Group(); bn.add(at(box(1.6, .45, .45, M(0xffb74d)), 0, .22, 0)); }
    faceTo(bn, -2.4, HD1 - .4, -2.4, 0); scene.add(bn); obj('bench', bn, [-2.4, HD1 - 1.3], '대기 의자', 1.5); col(-2.8, HD1 - .4, .4); col(-2.0, HD1 - .4, .4);
    const pup = pet(c, 'puppy', 0xe0b07a); faceTo(pup, -.8, HD1 - .9, 0, 0); scene.add(pup); obj('puppy', pup, [-.5, HD1 - 1.8], '강아지 콩이', 1.6); col(-.8, HD1 - .9, .35);
    const keyM = at(box(.06, .02, .18, M(0xffd54f, { m: .8, r: .3 })), 0, .5, -.45); pup.add(keyM);
    return { door, pup, keyM };
  },
  objects: {
    bench(a) { a.toast('푹신한 대기 의자예요. 아무것도 없어요.'); },
    season(a) {
      if (a.flag('season')) return a.toast('사진이 계절 순서대로 걸려 있어요.');
      a.lock({ type: 'order', title: '🖼️ 계절 사진 액자', intro: '<div class="paper">“콩이의 사진을 <b>봄부터</b> 계절 순서대로 걸어 주세요!”</div>', items: SEASONS.map(([k, n, e]) => ({ k, n, e })), order: SEASONS.map(s => s[0]),
        ok: '액자 뒤에서 뼈다귀 간식이 떨어졌어요!', onSolve: () => { a.setFlag('season'); a.give('bone', '강아지가 좋아하는 간식이에요.'); } });
    },
    ruler(a) {
      if (a.flag('ruler')) return a.toast('키 재기 자예요.');
      a.lock({ type: 'number', title: '📏 키 재기 자', intro: '<div class="paper">어제 키를 잰 큰 개 바둑이는 <b>1 m 20 cm</b>였어요.<br>“몇 cm인지 쓰면 스티커를 줄게요!”</div>', placeholder: '몇 cm?', max: 4, answer: ['120'], wrong: v => (['102', '21', '12'].includes(String(v).trim()) ? '1 m는 100 cm예요. 100 cm와 20 cm를 더해 봐요!' : null),
        ok: '정답! 별 스티커를 받았어요.', onSolve: () => { a.setFlag('ruler'); a.give('star', '스티커에 숫자가 적혀 있어요.'); } });
    },
    desk(a) {
      if (a.flag('desk')) return a.toast('접수대 간호사 로봇이 손을 흔들어요.');
      a.lock({ type: 'quiz', title: '🕑 접수대 시계', intro: '접수대 시계가 <b>2시 30분</b>을 가리켜요. 간호사 로봇이 물어요.', qs: [['“고양이 나비의 진료는 <b>30분 뒤</b>예요. 몇 시일까요?”', ['2시', '3시', '3시 30분'], 1]],
        ok: '“딩동! 진료 카드를 줄게요.”', onSolve: () => { a.setFlag('desk'); a.give('card', '진료실 약장을 열 때 써요.'); } });
    },
    puppy(a, sel) {
      if (a.flag('puppy')) return a.toast('콩이가 꼬리를 살랑살랑 흔들어요. 🐾');
      if (sel !== 'bone') return a.toast('콩이가 입에 <b>열쇠</b>를 물고 있어요. 배가 고픈지 낑낑거려요.', 2600);
      a.take('bone'); a.setFlag('puppy'); a.good(); a.toast('콩이가 간식을 받고 열쇠를 툭 내려놓았어요!', 2400); setTimeout(() => a.give('key', '진료실 문 열쇠예요.'), 600);
    },
    door(a, sel) {
      if (a.flag('door1')) return a.next();
      if (sel !== 'key') return a.toast(a.has('key') ? '🔑 열쇠를 골라 문을 눌러요!' : '진료실 문이 잠겨 있어요.', 2200);
      a.take('key'); a.setFlag('door1'); a.good(); a.toast('딸깍! 진료실로 들어가요!'); setTimeout(() => a.next(), 1200);
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); r.keyM.visible = !a.flag('puppy'); r.pup.rotation.z = Math.sin(tt * (a.flag('puppy') ? 8 : 2)) * .03; if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 진료실 ---------- */
const HW2 = 4.0, HD2 = 3.4, H2 = 3.1;
const SHAPES = [['coin', '동전', '🪙'], ['book', '그림책', '📕'], ['button', '단추', '🔘'], ['cheese', '조각 치즈', '🧀'], ['clock', '동그란 시계', '🕒'], ['box', '선물 상자', '🎁']];
const room2 = {
  id: 'clinic', name: '진료실', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, bg: 0xf1f8e9, exposure: 1.05,
  models: ['exambed', 'medcabinet', 'kitten', 'pendant', 'door'],
  sparkY: { bed: 1.7 },
  intro: '🐱 <b>진료실</b><br>아기 고양이 나비가 진료를 기다려요. 진찰을 마치고 병원 밖으로 나가요!',
  hints: ['대기실에서 받은 <b>진료 카드</b>를 골라 약장에 써요. 약장에서 청진기를 꺼내요.', '청진기를 골라 고양이에게 써요. 별 스티커와 하트 스티커의 숫자를 <b>더하면</b> 나가는 문 비밀번호예요.', '동그라미 모양: 동전·단추·동그란 시계. 고양이 3마리 다리 = 4 × 3 = 12. 문: 25 + 38 = <b>63</b>.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: tileTex(ctex, '#f1f8e9', '#dcedc8'), wall: wallTex(ctex, rnd, '#f1f8e9', '#dcedc8', '#80cbc4'), ceil: 0xfbfff5 });
    scene.add(new THREE.HemisphereLight(0xffffff, 0xdcedc8, 1.05)); scene.add(new THREE.AmbientLight(0xf1f8e9, .3)); pendants(c, H2, [[0, 0]]);
    const door = makeDoor(c, -1.8, -HD2 + .06, -1.8, 0, false); obj('door', door.d, [-1.8, -HD2 + 1.1], '병원 나가는 문');
    const back = makeDoor(c, 0, HD2 - .06, 0, 0, true); obj('back', back.d, [0, HD2 - 1.1], '대기실로 돌아가기');
    let mc = MD('medcabinet'), lk = null; if (mc) lk = byName(mc, 'med_lock'); else { mc = new THREE.Group(); mc.add(at(box(1.2, 1.6, .4, M(0xffffff)), 0, .8, 0)); }
    faceTo(mc, 1.8, -HD2 + .3, 1.8, 0); scene.add(mc); obj('cabinet', mc, [1.8, -HD2 + 1.3], '약장'); col(1.8, -HD2 + .3, .65);
    let eb = MD('exambed'); if (!eb) { eb = new THREE.Group(); eb.add(at(box(1.3, .8, .65, M(0x5eead4)), 0, .4, 0)); }
    col(-HW2 + .6, .1, .45); col(-HW2 + .6, 1.1, .45);
    const cat = pet(c, 'kitten', 0x9e9e9e); cat.rotation.y = Math.PI / 2; cat.scale.setScalar(.8);
    const bg = new THREE.Group(); bg.add(eb); bg.add(cat); eb.position.set(0, 0, 0); cat.position.set(0, .86, 0); bg.position.set(-HW2 + .6, 0, .6); eb.rotation.y = Math.PI / 2; scene.add(bg); obj('bed', bg, [-HW2 + 1.7, .6], '아기 고양이 나비', 1.7);
    return { door, back, lk, cat };
  },
  objects: {
    back(a) { a.back(); },
    cabinet(a, sel) {
      if (a.flag('cabinet')) return a.toast('약장 문이 열려 있어요.');
      if (!a.flag('cardIn')) { if (sel === 'card') { a.take('card'); a.setFlag('cardIn'); a.toast('💳 진료 카드를 꽂았어요! 약장 자물쇠가 켜졌어요.', 2400); return; } return a.toast('약장에 <b>카드 꽂는 곳</b>이 있어요.', 2200); }
      a.lock({ type: 'pick', title: '💊 약장 자물쇠', intro: '<div class="paper">“<b>동그라미 모양</b>인 물건을 모두 골라 주세요.”</div>', items: SHAPES.map(([k, n, e]) => ({ k, n, e })), need: ['coin', 'button', 'clock'],
        ok: '약장이 열렸어요! 청진기가 있어요.', onSolve: () => { a.setFlag('cabinet'); a.give('steth', '몸속 소리를 들을 수 있어요.'); } });
    },
    bed(a, sel) {
      if (a.flag('bed')) return a.toast('나비가 기분 좋게 가르릉거려요. 🐾');
      if (sel !== 'steth') return a.toast('나비가 기운이 없어 보여요. <b>청진기</b>로 진찰해 볼까요?', 2400);
      a.lock({ type: 'quiz', title: '🩺 나비 진찰하기', intro: '청진기를 대니 “콩닥콩닥” 소리가 들려요. 나비가 문제를 내요!', qs: [['“나랑 친구 고양이 <b>3마리</b>의 다리는 모두 몇 개일까냥?” (고양이 한 마리 다리는 4개)', ['7개', '12개', '15개'], 1]],
        ok: '나비가 기운을 차리고 하트 스티커를 줬어요!', onSolve: () => { a.setFlag('bed'); a.give('heart', '스티커에 숫자가 적혀 있어요.'); } });
    },
    door(a) {
      if (a.flag('exit')) return;
      const n = ['star', 'heart'].filter(a.has).length;
      a.lock({ type: 'number', title: '🚪 병원 나가는 문', intro: `<div class="paper" style="text-align:center;font-size:26px">⭐ ＋ ❤️ ＝ ?</div><p class="small">“두 스티커의 숫자를 더하면 문이 열려요.” · 가진 스티커 ${n}/2 (소지품을 눌러 숫자 확인)</p>`, placeholder: '숫자', max: 3, answer: '63', wrong: v => (String(v).trim() === '513' ? '두 수를 나란히 붙이지 말고 더해 봐요!' : null),
        ok: '문이 열렸어요! 꼬마 수의사 임무 완료!', onSolve: () => { a.setFlag('exit'); setTimeout(() => a.win(), 700); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); if (a.flag('cabinet') && r.lk) r.lk.visible = false; r.cat.rotation.z = a.flag('bed') ? Math.sin(tt * 6) * .05 : 0; if (a.flag('exit')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

export default {
  id: 'g2-vet-3d', title: '꼬마 수의사의 하루', emoji: '🐶', subtitle: '2학년 · 수학 · 통합', grade: 2, homeUrl: '../../', sparkles: true,
  theme: { gold: '#2dd4bf', night: '#0f2e2b', panel: 'rgba(16,52,50,.9)', box1: '#134e4a', box2: '#0f3b38', line: 'rgba(45,212,191,.45)', btnink: '#042f2a', btnshadow: '#0f8f80' },
  story: `<p>오늘은 내가 동물 병원의 <b>꼬마 수의사</b>! <b>대기실 → 진료실</b>을 지나 아픈 동물을 돌보고 병원 밖으로 나가요.</p><p>✨ 반짝이는 곳을 조사해요. 찾은 물건은 아래에 모여요. <b>물건을 골라 놓고</b> 쓸 곳을 누르면 돼요!</p>`,
  winText: `<p>콩이와 나비가 꼬리를 흔들며 배웅해요. <i>“계절, 길이, 시각, 모양, 곱셈구구, 덧셈까지! 최고의 꼬마 수의사!”</i></p>`,
  titles: ['🏆 최고의 꼬마 수의사', '🩺 씩씩한 수의사', '🐾 친절한 간호사', '🐶 동물 친구'],
  items: {
    bone: { n: '뼈다귀 간식', e: '🦴', d: '강아지가 좋아하는 간식이에요.' },
    key: { n: '진료실 열쇠', e: '🔑', d: '진료실 문 열쇠예요.' },
    star: { n: '별 스티커', e: '⭐', d: '스티커에 숫자 <b>25</b>가 적혀 있어요.' },
    card: { n: '진료 카드', e: '💳', d: '진료실 약장을 열 때 써요.' },
    steth: { n: '청진기', e: '🩺', d: '몸속 소리를 들을 수 있어요.' },
    heart: { n: '하트 스티커', e: '❤️', d: '스티커에 숫자 <b>38</b>이 적혀 있어요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
