/* 5학년 「해적선 보물 대탈출」 — 방 3개
   선장실(속력·용액의 진하기·최대공약수/최소공배수) → 화물 창고(평균·전개도·크기가 같은 분수) → 갑판(가능성·메타 보물상자·방향) */
import { woodTex, wallTex, makeDoor, openDoor, lantern, railing } from '../engine/kit.js';

const NETS = {
  cross: [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]],
  zig: [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]],
  block: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
  line: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [2, 0]],
};
const netSvg = k => `<svg viewBox="0 0 90 60"><rect width="90" height="60" rx="8" fill="#2a1d12"/>${NETS[k].map(([x, y]) => `<rect x="${6 + x * 15}" y="${8 + y * 15}" width="14" height="14" fill="#e8c48a" stroke="#7a4a2a"/>`).join('')}</svg>`;
const ARROWS = ['up', 'up', 'right', 'down', 'right'];

/* ---------- 방 1 : 선장실 ---------- */
const HW1 = 4.0, HD1 = 3.6, H1 = 3.2;
const POTIONS = [['a', '물 100mL + 설탕 4숟가락'], ['b', '물 50mL + 설탕 3숟가락'], ['c', '물 200mL + 설탕 6숟가락'], ['d', '물 50mL + 설탕 5숟가락']];
const room1 = {
  id: 'cabin', name: '선장실', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 2.3, yaw: 0 }, backStart: { x: 0, z: -HD1 + 1.4, yaw: Math.PI }, bg: 0x1a1208, exposure: 1.15,
  models: ['maptable', 'chest', 'potions', 'lantern', 'barrel', 'door'],
  intro: '🏴‍☠️ <b>선장실</b><br>문에 숫자 자물쇠가 걸려 있어요. 선장의 물건들을 조사해 보세요.',
  hints: ['물약 찬장은 <b>진한 용액부터</b> 꽂아야 해요. 물 100mL에 설탕이 몇 숟가락인지로 바꿔 비교해 보세요. (50mL면 두 배, 200mL면 절반)', '찬장에서 얻은 돋보기를 골라 지도 탁자에 쓰면 깨알 글씨가 보여요. 항해 일지에서 몇 시간 동안 몇 km를 갔는지 찾아요.', '물약 순서: 50mL+5 → 50mL+3 → 100mL+4 → 200mL+6. 문은 45 km ÷ 3시간 = <b>15</b>. 보물상자는 최대공약수 12, 최소공배수 24 → <b>1224</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: woodTex(ctex, rnd, 26), wall: woodTex(ctex, rnd, 20), ceil: 0x3b2414, wallRep: 2 });
    for (let x = -HW1 + .5; x < HW1; x += 1.6) scene.add(at(box(.18, .18, HD1 * 2, M(0x3b2414)), x, H1 - .1, 0));
    scene.add(new THREE.HemisphereLight(0xffe0b2, 0x2a1a10, .7)); scene.add(new THREE.AmbientLight(0x503a28, .35));
    lantern(c, 0, H1 - .6, 0, 8); lantern(c, -2.6, H1 - .6, 1.6, 5);
    const win = new THREE.Mesh(new THREE.CircleGeometry(.35, 24), new THREE.MeshBasicMaterial({ color: 0x9fd8ff })); win.position.set(HW1 - .02, 1.8, -1.8); win.rotation.y = -Math.PI / 2; scene.add(win);
    const door = makeDoor(c, 0, -HD1 + .06, 0, 0, false); obj('door', door.d, [0, -HD1 + 1.1], '숫자 자물쇠 문');
    let mt = MD('maptable'); if (!mt) { mt = new THREE.Group(); mt.add(at(box(1.6, .07, 1.0, M(0x7a4a2a)), 0, .85, 0)); }
    const mapTex = ctex(256, 160, (g, w, h) => { g.fillStyle = '#ecd9a8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a07c4a'; g.lineWidth = 2; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 36, 0); g.lineTo(i * 36, h); g.stroke(); } g.fillStyle = '#7fb069'; g.beginPath(); g.ellipse(170, 80, 40, 26, .3, 0, 7); g.fill(); g.fillStyle = '#c0392b'; g.font = '28px sans-serif'; g.fillText('✕', 160, 90); g.fillStyle = '#5a3a22'; g.font = '9px sans-serif'; g.fillText('.......', 20, 150); });
    { const pp = at(new THREE.Mesh(new THREE.PlaneGeometry(1.0, .62), M(0xffffff, { map: mapTex })), 0, .9, 0); pp.rotation.x = -Math.PI / 2; mt.add(pp); }
    mt.position.set(0, 0, -.4); scene.add(mt); obj('map', mt, [0, .75], '지도 탁자', 1.7); col(-.5, -.4, .55); col(.5, -.4, .55);
    let pot = MD('potions'), potLock = null; if (pot) potLock = byName(pot, 'potion_lock'); else { pot = new THREE.Group(); pot.add(at(box(1.2, 1.6, .4, M(0x4a2c1a)), 0, .8, 0)); }
    faceTo(pot, -HW1 + .3, -.6, 0, -.6); scene.add(pot); obj('potions', pot, [-HW1 + 1.3, -.6], '물약 찬장'); col(-HW1 + .3, -1.1, .45); col(-HW1 + .3, -.1, .45);
    let chest = MD('chest'), lid = null; if (chest) lid = byName(chest, 'chest_lid'); else { chest = new THREE.Group(); chest.add(at(box(1.0, .5, .6, M(0x6b3d22)), 0, .25, 0)); lid = new THREE.Group(); lid.position.set(0, .5, -.3); lid.add(at(box(1.0, .12, .6, M(0x7a4a2a)), 0, .06, .3)); chest.add(lid); }
    faceTo(chest, HW1 - .6, 1.0, 0, 1.0); scene.add(chest); obj('chest', chest, [HW1 - 1.5, 1.0], '선장의 보물상자', 1.7); col(HW1 - .6, 1.0, .6);
    for (const [x, z] of [[-HW1 + .5, HD1 - .5], [-HW1 + 1.2, HD1 - .5]]) { let b = MD('barrel'); if (!b) { b = new THREE.Group(); b.add(at(cyl(.3, .3, .8, M(0x8a5a34)), 0, .4, 0)); } b.position.set(x, 0, z); scene.add(b); obj('barrel', b, [-HW1 + 1.0, HD1 - 1.4], '술통', 1.5); col(x, z, .35); }
    return { door, potLock, lid, lidX0: lid ? lid.rotation.x : 0 };
  },
  objects: {
    barrel(a) { a.toast('톡톡 두드려 보니 텅 빈 소리가 나요. 아무것도 없어요.'); },
    map(a, sel) {
      const log = '<div class="paper"><b>항해 일지</b><br>오전 9시에 항구를 떠나 <b>낮 12시</b>까지 쉬지 않고 <b>45 km</b>를 나아갔다. 바람이 일정해 빠르기가 처음부터 끝까지 같았다.</div>';
      if (sel === 'magnifier' || a.flag('tiny')) { const first = !a.flag('tiny'); a.setFlag('tiny'); return a.look('🔍 지도 구석의 깨알 글씨', `${log}<div class="paper" style="background:#fff3d6">선장실 문 비밀번호 = 우리 배가 <b>1시간 동안</b> 간 거리 (km)</div>${first ? '<p>돋보기로 보니 작은 글씨가 보여요!</p>' : ''}`, 'tiny'); }
      a.look('🗺️ 지도 탁자', `${log}<p class="small">지도 아래 구석에 개미만큼 작은 글씨가 있는데, 너무 작아서 읽을 수가 없어요.</p>`, 'log');
    },
    potions(a) {
      if (a.flag('potions')) return a.toast('물약 병이 가지런히 꽂혀 있어요.');
      a.lock({ type: 'order', title: '🧪 물약 찬장', intro: '찬장 문에 쪽지가 붙어 있어요.<div class="paper">“설탕물 병을 <b>가장 진한 것부터</b> 차례로 꽂아라. 그러면 찬장이 열린다.”</div>', items: POTIONS.map(([k, n]) => ({ k, n, e: '🧪' })), order: ['d', 'b', 'a', 'c'],
        ok: '찬장 문이 열렸어요! 안에 돋보기가 있어요.', onSolve: () => { a.setFlag('potions'); a.give('magnifier', '아주 작은 글씨도 크게 볼 수 있어요.'); } });
    },
    chest(a) {
      if (a.flag('chest')) return a.toast('보물상자는 비어 있어요.');
      a.lock({ type: 'dial', title: '🧰 선장의 보물상자', intro: '뚜껑에 글씨가 새겨져 있어요.<div class="paper">앞 두 자리 : <b>24와 36의 최대공약수</b><br>뒤 두 자리 : <b>8과 12의 최소공배수</b></div>', wheels: Array(4).fill('0123456789'.split('')), answer: ['1', '2', '2', '4'],
        ok: '덜컥! 상자가 열렸어요.', onSolve: () => { a.setFlag('chest'); a.give('hook', '단단한 쇠갈고리예요. 무언가를 걸거나 비틀 때 쓸 수 있겠어요.'); setTimeout(() => a.give('coin1', '닻이 그려진 금화예요.'), 1500); } });
    },
    door(a) {
      if (a.flag('door1')) return a.next();
      a.lock({ type: 'number', title: '🚪 선장실 문', intro: '두 자리 숫자 자물쇠예요.', placeholder: '숫자', max: 3, answer: '15', wrong: v => (String(v).trim() === '45' ? '45는 3시간 동안 간 거리예요!' : null), ok: '철컥! 문이 열렸어요. 화물 창고로!', onSolve: () => { a.setFlag('door1'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); if (a.flag('potions') && r.potLock) r.potLock.visible = false; if (a.flag('chest') && r.lid) r.lid.rotation.x = Math.max(r.lidX0 - 1.2, r.lid.rotation.x - dt * 2); if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 화물 창고 ---------- */
const HW2 = 4.4, HD2 = 3.8, H2 = 3.0;
const room2 = {
  id: 'hold', name: '화물 창고', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, backStart: { x: 1.5, z: -HD2 + 1.4, yaw: Math.PI }, bg: 0x120c06, exposure: 1.2,
  models: ['balance', 'crates', 'hammock', 'barrel', 'lantern', 'door'],
  intro: '📦 <b>화물 창고</b><br>갑판으로 가는 문이 녹슬어 꽉 끼어 있어요. 금화를 찾고 문을 열 방법을 찾아보세요.',
  hints: ['짐 상자에 적힌 무게 네 개를 모두 더한 뒤 상자 수로 나누면 평균이에요. 그 값을 저울에 넣으세요. 짐 상자 자물쇠는 정육면체가 되는 전개도를 <b>모두</b> 골라요.', '물통 라벨은 크기가 같은 분수끼리 짝지어요. 분모와 분자를 같은 수로 나눠(약분) 보세요. 녹슨 문은 선장실에서 얻은 갈고리를 골라 비틀어 열어요.', '평균 = (12+15+9+14) ÷ 4 = <b>12.5</b>. 전개도는 십자 모양과 계단 모양. 6/8=3/4, 10/15=2/3, 8/20=2/5, 5/30=1/6.'],
  build(c) {
    const { THREE, scene, M, box, cyl, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: woodTex(ctex, rnd, 22), wall: woodTex(ctex, rnd, 18), ceil: 0x2a190d, wallRep: 2 });
    for (let z = -HD2 + .4; z < HD2; z += 1.4) scene.add(at(box(HW2 * 2, .2, .2, M(0x2a190d)), 0, H2 - .1, z));
    scene.add(new THREE.HemisphereLight(0xffd9a0, 0x1a1008, .55)); scene.add(new THREE.AmbientLight(0x3a2a1a, .3));
    lantern(c, -1.8, H2 - .55, -.6, 7); lantern(c, 1.8, H2 - .55, 1.2, 7);
    const door = makeDoor(c, 1.5, -HD2 + .06, 1.5, 0, false); obj('door', door.d, [1.5, -HD2 + 1.1], '녹슨 갑판 문');
    const back = makeDoor(c, 0, HD2 - .06, 0, 0, true); obj('back', back.d, [0, HD2 - 1.1], '선장실로 돌아가기');
    let bal = MD('balance'), beam = null; if (bal) beam = byName(bal, 'bal_beam'); else { bal = new THREE.Group(); bal.add(at(box(.9, .08, .5, M(0x4a2c1a)), 0, .04, 0)); bal.add(at(cyl(.05, .04, 1.25, M(0xc9953e, { m: .8 })), 0, .66, 0)); beam = new THREE.Group(); beam.position.y = 1.25; beam.add(at(box(1.0, .05, .05, M(0xc9953e, { m: .8 })), 0, 0, 0)); bal.add(beam); }
    const stand = at(box(1.1, .7, .6, M(0x4a2c1a)), 0, .35, 0); const bg = new THREE.Group(); bg.add(stand); bal.position.y = .7; bg.add(bal);
    faceTo(bg, -2.6, -2.2, 0, 0); scene.add(bg); obj('balance', bg, [-1.9, -1.4], '평균 저울', 1.7); col(-2.6, -2.2, .6);
    let cr = MD('crates'); if (!cr) { cr = new THREE.Group(); cr.add(at(box(.8, .8, .8, M(0x9c6b3a)), 0, .4, 0)); cr.add(at(box(.6, .6, .6, M(0x8a5a2a)), .2, 1.1, .1)); }
    faceTo(cr, HW2 - .8, -1.6, 0, -1.6); scene.add(cr); obj('crates', cr, [HW2 - 1.9, -1.6], '짐 상자 더미', 1.8); col(HW2 - .8, -1.6, .8);
    let hm = MD('hammock'); if (!hm) { hm = new THREE.Group(); hm.add(at(box(1.6, .1, .7, M(0xefe6cf)), 0, .95, 0)); }
    faceTo(hm, HW2 - .45, 1.6, 0, 1.6); scene.add(hm); obj('hammock', hm, [HW2 - 1.4, 1.6], '해먹', 1.6); col(HW2 - .45, .55, .2); col(HW2 - .45, 2.65, .2); col(HW2 - .45, 1.6, .35);
    const labels = ['6/8', '10/15', '8/20', '5/30'];
    for (let i = 0; i < 4; i++) { const z = .3 + i * .75; let b = MD('barrel'); if (!b) { b = new THREE.Group(); b.add(at(cyl(.3, .3, .8, M(0x8a5a34)), 0, .4, 0)); } const t = ctex(128, 64, (g, w, h) => { g.fillStyle = '#f5e6c4'; g.fillRect(0, 0, w, h); g.fillStyle = '#3b2414'; g.font = '34px Jua, sans-serif'; g.textAlign = 'center'; g.fillText(labels[i], w / 2, 46); }); const lb = at(new THREE.Mesh(new THREE.PlaneGeometry(.34, .17), M(0xffffff, { map: t })), .33, .55, 0); lb.rotation.y = Math.PI / 2; b.add(lb); b.position.set(-HW2 + .5, 0, z); scene.add(b); col(-HW2 + .5, z, .35); obj('barrels', b, [-HW2 + 1.5, 1.4], '물통 라벨', 1.9); }
    return { door, back, beam };
  },
  objects: {
    back(a) { a.back(); },
    hammock(a) { a.toast('해먹 위에 해적 모자만 덩그러니 놓여 있어요. 모자 안에는 아무것도 없어요.'); },
    crates(a) {
      const w = '<div class="paper">짐 상자 옆면에 무게가 적혀 있어요.<br>🍎 사과 <b>12 kg</b> · 🧂 소금 <b>15 kg</b> · 🧵 밧줄 상자 <b>9 kg</b> · 🥖 빵 <b>14 kg</b></div>';
      a.note('weights', '📦 짐 상자 무게', w);
      if (a.flag('crates')) return a.look('📦 짐 상자 더미', w + '<p class="small">밧줄 상자는 이미 열었어요.</p>');
      a.lock({ type: 'pick', title: '📦 밧줄 상자 자물쇠', intro: w + '<p>밧줄 상자에 그림 자물쇠가 있어요. <b>접으면 정육면체 상자가 되는 전개도</b>를 모두 골라야 해요.</p>', items: [['cross', '전개도 ㉠'], ['block', '전개도 ㉡'], ['zig', '전개도 ㉢'], ['line', '전개도 ㉣']].map(([k, n]) => ({ k, n, svg: netSvg(k) })), need: ['cross', 'zig'],
        ok: '상자가 열렸어요! 튼튼한 밧줄이 들어 있어요.', onSolve: () => { a.setFlag('crates'); a.give('rope', '길고 튼튼한 밧줄이에요.'); } });
    },
    balance(a) {
      if (a.flag('balance')) return a.toast('저울이 반듯하게 균형을 잡고 있어요.');
      a.lock({ type: 'number', title: '⚖️ 평균 저울', intro: '<div class="paper">“이 창고 <b>짐 상자 네 개의 평균 무게</b>(kg)를 맞히면 저울이 균형을 잡는다.”</div><p class="small">짐 상자에 무게가 적혀 있대요.</p>', placeholder: '예: 10.5', max: 6, answer: ['12.5'], wrong: v => (String(v).trim() === '50' ? '50은 네 상자의 무게를 모두 더한 값이에요!' : null),
        ok: '저울이 균형을 잡자 접시에서 금화가 굴러 나왔어요!', onSolve: () => { a.setFlag('balance'); a.give('coin2', '앵무새가 그려진 금화예요.'); } });
    },
    barrels(a) {
      if (a.flag('barrels')) return a.toast('물통 라벨이 모두 짝지어졌어요.');
      a.lock({ type: 'match', title: '🛢️ 물통 라벨 맞추기', intro: '물통 마개에 쪽지가 꽂혀 있어요.<div class="paper">“물통의 양과 <b>크기가 같은 분수</b> 마개를 찾아 끼워라.”</div>', left: ['6/8', '10/15', '8/20', '5/30'], right: ['2/3', '1/6', '3/4', '2/5'], answer: [2, 0, 3, 1],
        ok: '마지막 물통 마개를 끼우자 바닥에서 금화가 나왔어요!', onSolve: () => { a.setFlag('barrels'); a.give('coin3', '조개가 그려진 금화예요.'); } });
    },
    door(a, sel) {
      if (a.flag('door2')) return a.next();
      if (sel !== 'hook' && sel !== 'grapple') return a.toast('문이 녹슬어 꽉 끼어 있어요. 틈에 끼워 비틀 <b>단단한 쇠붙이</b>가 있으면 좋겠어요.', 3000);
      a.setFlag('door2'); a.good(); a.toast('갈고리를 틈에 끼워 힘껏 비틀었더니 끼익— 문이 열렸어요!', 2400); setTimeout(() => a.next(), 1500);
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); if (r.beam) r.beam.rotation.z = a.flag('balance') ? 0 : Math.sin(tt * .8) * .05 + .18; if (a.flag('door2')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

/* ---------- 방 3 : 갑판 ---------- */
const HW3 = 3.8, HD3 = 6.4;
const room3 = {
  id: 'deck', name: '갑판', bounds: { type: 'rect', hw: HW3, hd: HD3 }, start: { x: 0, z: HD3 - 1.4, yaw: 0 }, bg: 0x8fd0f5, exposure: 1.0,
  models: ['mast', 'shipbell', 'goldchest', 'helm', 'cannon', 'door'],
  intro: '⛵ <b>갑판</b><br>드디어 바깥이에요! 보물섬으로 배를 몰아야 탈출할 수 있어요.',
  hints: ['돛대 줄사다리가 끊겨 있어요. 소지품에서 <b>갈고리와 밧줄</b>을 차례로 눌러 합친 뒤, 골라서 돛대에 쓰세요. 꼭대기에서 보물섬 가는 길이 보여요.', '배종 퀴즈는 가능성을 ‘불가능하다·반반이다·확실하다’로 말해요. 금화 4개를 모으면 보물상자 그림 순서대로 금화 숫자를 넣어요 (소지품을 눌러 숫자 확인).', '보물상자: 🦜 ⚓ ☠️ 🐚 → <b>8315</b>. 상자에서 나온 키 손잡이를 조타륜에 쓰고, 돛대에서 본 길 ⬆⬆➡⬇➡ 을 입력해요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    const deck = new THREE.Mesh(new THREE.PlaneGeometry(HW3 * 2 + .6, HD3 * 2 + .6), M(0xffffff, { map: woodTex(ctex, rnd, 30) })); deck.rotation.x = -Math.PI / 2; scene.add(deck);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), M(0x1e78b4, { r: .3, m: .1 })); sea.rotation.x = -Math.PI / 2; sea.position.y = -1.2; scene.add(sea);
    const hull = M(0x5d3a1e); scene.add(at(box(HW3 * 2 + .8, 1.4, HD3 * 2 + .8, hull), 0, -.72, 0));
    railing(c, -HW3 - .2, -HD3 - .2, -HW3 - .2, HD3 + .2); railing(c, HW3 + .2, -HD3 - .2, HW3 + .2, HD3 + .2); railing(c, -HW3 - .2, -HD3 - .2, HW3 + .2, -HD3 - .2); railing(c, -HW3 - .2, HD3 + .2, HW3 + .2, HD3 + .2);
    for (let i = 0; i < 6; i++) { const isl = new THREE.Mesh(new THREE.SphereGeometry(rnd(4, 9), 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(i % 2 ? 0x5fa35a : 0x7fb069)); const a = i / 6 * Math.PI * 2; isl.position.set(Math.cos(a) * 70, -1.2, Math.sin(a) * 70); isl.scale.y = .4; scene.add(isl); }
    scene.add(new THREE.HemisphereLight(0xdff3ff, 0x6b4a2a, 1.1)); const sun = new THREE.DirectionalLight(0xfff2d6, 1.6); sun.position.set(5, 10, 3); scene.add(sun);
    const back = makeDoor(c, 0, HD3 - .06, 0, 0, true); obj('back', back.d, [0, HD3 - 1.1], '창고로 돌아가기');
    let mast = MD('mast'); if (!mast) { mast = new THREE.Group(); mast.add(at(cyl(.2, .15, 6.2, M(0x7a4a2a)), 0, 3.1, 0)); mast.add(at(box(2.7, 2.2, .06, M(0xefe6cf)), 0, 3.4, .12)); }
    faceTo(mast, 0, -.6, 0, 6); scene.add(mast); obj('mast', mast, [0, .5], '돛대 줄사다리', 1.9); col(0, -.6, .45);
    let bell = MD('shipbell'), bellPart = null; if (bell) bellPart = byName(bell, 'bell'); else { bell = new THREE.Group(); bell.add(at(box(1.0, .12, .12, M(0x4a2c1a)), 0, 1.7, 0)); bellPart = at(cyl(.12, .22, .34, M(0xc9953e, { m: .8 })), 0, 1.36, 0); bell.add(bellPart); }
    faceTo(bell, 2.7, 2.6, 0, 2.6); scene.add(bell); obj('bell', bell, [1.8, 2.6], '배종', 1.7); col(2.7, 2.2, .15); col(2.7, 3.0, .15);
    let gc = MD('goldchest'), gcLid = null; if (gc) gcLid = byName(gc, 'gc_lid'); else { gc = new THREE.Group(); gc.add(at(box(1.0, .5, .62, M(0x7b2d26)), 0, .25, 0)); }
    const plate = ctex(256, 64, (g, w, h) => { g.fillStyle = '#3b2a08'; g.fillRect(0, 0, w, h); g.font = '40px sans-serif'; g.textAlign = 'center'; g.fillText('🦜⚓☠️🐚', w / 2, 48); });
    gc.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.6, .15), M(0xffffff, { map: plate, e: 0x332200, ei: .3 })), 0, .72, .1));
    faceTo(gc, -2.6, -3.6, 0, -3.6); scene.add(gc); obj('gold', gc, [-1.7, -3.6], '금화 보물상자', 1.7); col(-2.6, -3.6, .6);
    let helm = MD('helm'), wheel = null; if (helm) wheel = byName(helm, 'wheel'); else { helm = new THREE.Group(); helm.add(at(box(.3, 1.0, .3, M(0x4a2c1a)), 0, .5, 0)); wheel = at(new THREE.Mesh(new THREE.TorusGeometry(.48, .035, 8, 32), M(0x7a4a2a)), 0, 1.1, .1); helm.add(wheel); }
    const step = at(box(3.0, .25, 1.8, M(0x6b3d22)), 0, .12, -HD3 + 1.0); scene.add(step);
    helm.position.set(0, .25, -HD3 + 1.0); helm.rotation.y = 0; scene.add(helm); obj('helm', helm, [0, -HD3 + 2.4], '조타륜', 1.9); col(0, -HD3 + .9, .5);
    for (const x of [-HW3 + .5, HW3 - .5]) { let cn = MD('cannon'); if (!cn) { cn = new THREE.Group(); cn.add(at(box(.55, .3, .9, M(0x7a2e1e)), 0, .28, 0)); } faceTo(cn, x, 1.0, x * 3, 1.0); scene.add(cn); obj('cannon', cn, [x * .6, 1.0], '대포', 1.5); col(x, 1.0, .5); }
    return { back, bellPart, gcLid, gcY: gcLid ? gcLid.rotation.x : 0, wheel, sea };
  },
  objects: {
    back(a) { a.back(); },
    cannon(a) { a.toast('대포알이 하나도 없어요. 쏠 수 없겠어요.'); },
    mast(a, sel) {
      const view = '<div class="paper" style="background:#e3f4ff">망원대에 올라가 보니 바다 위에 바위가 화살표처럼 줄지어 있어요.<br><span style="font-size:30px">⬆ ⬆ ➡ ⬇ ➡</span><br><small>보물섬으로 가는 뱃길 순서</small></div>';
      if (a.flag('climb')) return a.look('🔭 망원대에서 본 바다', view, 'route');
      if (sel !== 'grapple') return a.look('⛵ 돛대 줄사다리', `<p>줄사다리가 중간에 끊겨 있어서 망원대까지 올라갈 수 없어요.</p><p class="small">위쪽 난간에 무언가를 <b>던져 걸 수 있다면</b> 올라갈 수 있을 것 같아요.${a.has('hook') && a.has('rope') ? ' (소지품의 물건 두 개를 합쳐 볼까요?)' : ''}</p>`);
      a.setFlag('climb'); a.look('🔭 갈고리 밧줄로 쑥쑥!', view, 'route');
    },
    bell(a) {
      if (a.flag('bell')) return a.toast('댕— 댕— 배종 소리가 바다에 울려요.');
      a.lock({ type: 'quiz', title: '🔔 배종 수수께끼', intro: '종 아래에 판자가 매달려 있어요. 세 문제를 연달아 맞히면 종이 울린대요.', qs: [['주사위 한 개를 굴릴 때 <b>7</b>이 나올 가능성은?', ['불가능하다', '반반이다', '확실하다'], 0], ['동전 한 개를 던질 때 <b>그림 면</b>이 나올 가능성은?', ['불가능하다', '반반이다', '확실하다'], 1], ['주사위 한 개를 굴릴 때 <b>6 이하</b>의 눈이 나올 가능성은?', ['~아닐 것 같다', '반반이다', '확실하다'], 2]],
        ok: '댕— 종이 울리자 종 안에서 금화가 떨어졌어요!', onSolve: () => { a.setFlag('bell'); a.give('coin4', '해골이 그려진 금화예요.'); } });
    },
    gold(a) {
      if (a.flag('gold')) return a.toast('보물상자 안은 반짝이는 금화로 가득해요!');
      const n = ['coin1', 'coin2', 'coin3', 'coin4'].filter(a.has).length;
      a.lock({ type: 'number', title: '💰 금화 보물상자', intro: `<p>상자 앞에 금화 구멍 4개와 그림판이 있어요.</p><div class="paper" style="text-align:center;font-size:32px">🦜 ⚓ ☠️ 🐚</div><p class="small">“금화 뒷면의 숫자를 그림 순서대로.” · 가진 금화 ${n}/4 (소지품을 눌러 숫자 확인)</p>`, placeholder: '네 자리 숫자', max: 4, answer: '8315',
        ok: '뚜껑이 열렸어요! 금화 사이에 조타륜 키 손잡이가 있어요.', onSolve: () => { a.setFlag('gold'); a.give('pin', '조타륜에 끼우는 손잡이예요.'); } });
    },
    helm(a, sel) {
      if (a.flag('helm')) return;
      if (!a.flag('pinIn')) { if (sel === 'pin') { a.take('pin'); a.setFlag('pinIn'); a.toast('🔧 키 손잡이를 끼웠어요! 이제 조타륜을 돌릴 수 있어요.', 2600); return; } return a.toast('조타륜의 <b>손잡이가 빠져 있어서</b> 돌릴 수가 없어요.', 2600); }
      a.lock({ type: 'dir', title: '☸️ 조타륜', intro: '보물섬으로 가는 뱃길 순서대로 배를 몰아요.', answer: ARROWS, ok: '배가 바람을 가르며 보물섬으로 나아가요!', onSolve: () => { a.setFlag('helm'); setTimeout(() => a.win(), 600); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(2); if (r.bellPart) r.bellPart.rotation.x = a.flag('bell') ? Math.sin(tt * 4) * .25 : 0; if (a.flag('gold') && r.gcLid) r.gcLid.rotation.x = Math.max(r.gcY - 1.3, r.gcLid.rotation.x - dt * 2); if (r.wheel && a.flag('helm')) r.wheel.rotation.z += dt * 2; r.sea.position.y = -1.2 + Math.sin(tt * .8) * .05; openDoor(r.back, 0); },
};

export default {
  id: 'g5-pirate-3d', title: '해적선 보물 대탈출', emoji: '🏴‍☠️', subtitle: '5학년 · 수학 · 과학', grade: 5, homeUrl: '../../',
  theme: { gold: '#f2c14e', night: '#0b2238', panel: 'rgba(20,30,48,.9)', box1: '#1b2f4a', box2: '#112036' },
  story: `<p>해적선 구경을 왔다가 배가 그만 바다로 나가 버렸어요! <b>선장실 → 화물 창고 → 갑판</b>을 지나 조타륜을 잡고 보물섬으로 배를 몰아야 해요.</p><p>방마다 물건을 조사하고, 얻은 <b>소지품을 골라 쓰거나 합쳐요</b>. 금화 4개는 여러 방에 흩어져 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>배가 보물섬 모래사장에 닿았어요. 선장 앵무새가 외쳐요. <i>“속력, 평균, 분수, 전개도, 가능성까지! 너야말로 진짜 선장이다!”</i></p>`,
  titles: ['🏆 전설의 해적 선장', '🧭 일등 항해사', '⚓ 용감한 선원', '🪣 갑판 청소부(다음엔 선원!)'],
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
  combos: [['hook', 'rope', 'grapple', '갈고리에 밧줄을 단단히 묶었어요!']],
  rooms: [room1, room2, room3],
};
