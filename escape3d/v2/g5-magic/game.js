/* 5학년 「달빛 마법 학교의 시험」 — 방 3개
   물약 교실(용해와 용액·분수의 곱셈) → 마법 온실(다양한 생물·선대칭) → 종탑(열의 이동·메타 보석) */
import { wallTex, woodTex, makeDoor, openDoor, lampAt } from '../engine/kit.js';

function candles(c, spots) { const { THREE, at, cyl, sph, M } = c; for (const [x, y, z] of spots) { const g = new THREE.Group(); g.add(at(cyl(.04, .04, .22, M(0xfff8e1), 8), 0, .11, 0)); g.add(at(sph(.03, M(0xffb300, { e: 0xffa000, ei: 2 }), 8), 0, .26, 0)); g.position.set(x, y, z); c.scene.add(g); const L = new THREE.PointLight(0xffb35c, 2.2, 4, 2); L.position.set(x, y + .4, z); c.scene.add(L); } }
const stoneWall = (c, a = '#3b3352', b = '#2a2440', rep) => c.ctex(512, 512, (g, w, h) => { g.fillStyle = b; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.fillStyle = a; g.fillRect(x * 128 + (y % 2) * 64 + 4, y * 64 + 4, 120, 56); } }, rep);

/* ---------- 방 1 : 물약 교실 ---------- */
const HW1 = 4.2, HD1 = 3.8, H1 = 3.6;
const room1 = {
  id: 'potion', name: '물약 교실', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 2.5, yaw: 0 }, backStart: { x: 0, z: -HD1 + 1.4, yaw: Math.PI }, bg: 0x120e1e, exposure: 1.2,
  models: ['cauldron', 'potions', 'desk', 'shelf', 'door'],
  decoys: ['shelf'],
  intro: '🧪 <b>물약 교실</b><br>마법 학교 입학시험이에요! 교실 문은 <b>투명 물약</b>을 부으면 녹아 열린대요.',
  hints: ['물약 선반은 소금물에서 녹는 것·녹이는 것·녹은 것을 짝지어요. 나온 유리 막대를 골라 가마솥에 써요.', '가마솥 바닥에 녹지 않은 가루가 남으면 어떻게 해야 더 녹을까요? 만든 투명 물약을 골라 문에 써요.', '소금=용질, 물=용매, 소금물=용액. 가마솥: 물의 온도를 높인다. 책상: 3/4 × 2/3 = <b>1/2</b>.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: woodTex(ctex, rnd, 270), wall: stoneWall(c), ceil: 0x1a1428, wallRep: 3 });
    scene.add(new THREE.HemisphereLight(0xb8a8ff, 0x1a1020, .55)); scene.add(new THREE.AmbientLight(0x403060, .3));
    candles(c, [[-HW1 + .3, 1.2, -1.6], [HW1 - .3, 1.2, 1.8], [-1.2, 1.0, -HD1 + .3]]);
    const win = new THREE.Mesh(new THREE.CircleGeometry(.5, 32), new THREE.MeshBasicMaterial({ color: 0xcfd8ff })); win.position.set(0, 2.6, -HD1 + .02); scene.add(win);
    const door = makeDoor(c, 1.8, -HD1 + .06, 1.8, 0, false); obj('door', door.d, [1.8, -HD1 + 1.1], '자물쇠가 달린 교실 문');
    let cd = MD('cauldron'), liq = null; if (cd) liq = byName(cd, 'cd_liq'); else { cd = new THREE.Group(); cd.add(at(c.sph(.45, M(0x2b2b2f)), 0, .55, 0)); liq = at(c.cyl(.38, .38, .04, M(0x66bb6a, { e: 0x69f0ae, ei: .6 })), 0, .8, 0); cd.add(liq); }
    const fire = new THREE.PointLight(0xff7a2a, 2, 3, 2); fire.position.set(0, .3, 0); cd.add(fire);
    cd.position.set(0, 0, -.2); scene.add(cd); obj('cauldron', cd, [0, 1.0], '커다란 가마솥', 1.8); col(0, -.2, .55);
    let pt = MD('potions'), plk = null; if (pt) plk = byName(pt, 'potion_lock'); else { pt = new THREE.Group(); pt.add(at(box(1.2, 1.6, .4, M(0x4a2c1a)), 0, .8, 0)); }
    faceTo(pt, -HW1 + .3, .6, 0, .6); scene.add(pt); obj('rack', pt, [-HW1 + 1.3, .6], '물약 선반'); col(-HW1 + .3, .1, .45); col(-HW1 + .3, 1.1, .45);
    let dk = MD('desk'); if (!dk) { dk = new THREE.Group(); dk.add(at(box(1.8, .08, .85, M(0x7a4a2a)), 0, .78, 0)); }
    faceTo(dk, HW1 - .5, -.6, 0, -.6); scene.add(dk); obj('desk', dk, [HW1 - 1.5, -.6], '선생님 책상'); col(HW1 - .5, -1.2, .55); col(HW1 - .5, 0, .55);
    let sh = MD('shelf'); if (!sh) { sh = new THREE.Group(); sh.add(at(box(1.9, 2.3, .45, M(0x4a2c1a)), 0, 1.15, 0)); }
    faceTo(sh, -1.8, HD1 - .3, -1.8, 0); scene.add(sh); obj('shelf', sh, [-1.8, HD1 - 1.3], '마법 책장', 1.7); col(-2.5, HD1 - .3, .5); col(-1.1, HD1 - .3, .5);
    return { door, liq, plk };
  },
  objects: {
    shelf(a) { a.toast('『주문 외우기 1권』… 재미있지만 지금 시험과는 상관없어 보여요.'); },
    rack(a) {
      if (a.flag('rack')) return a.toast('물약 병이 반듯하게 놓여 있어요.');
      a.lock({ type: 'match', title: '🧪 물약 선반', intro: '<div class="paper">“소금을 물에 녹여 소금물을 만들었다. 각각의 이름표를 붙여라.”</div>', left: ['🧂 소금 (녹는 물질)', '💧 물 (녹이는 물질)', '🥤 소금물 (녹아서 섞인 물)'], right: ['용매', '용액', '용질'], answer: [2, 0, 1],
        ok: '선반 서랍이 열렸어요! 유리 막대가 있어요.', onSolve: () => { a.setFlag('rack'); a.give('rod', '물약을 저을 수 있어요.'); } });
    },
    cauldron(a, sel) {
      if (a.flag('cauldron')) return a.toast('가마솥 물약이 맑게 반짝여요.');
      if (sel !== 'rod') return a.look('🍲 커다란 가마솥', '<p>가마솥 물에 <b>백반 가루</b>를 넣었는데 휘휘 저을 도구가 없어요.</p>');
      a.lock({ type: 'quiz', title: '🍲 투명 물약 만들기', intro: '유리 막대로 열심히 저었는데도 바닥에 백반 가루가 조금 남았어요.', qs: [['남은 백반을 더 녹이려면 어떻게 할까요?', ['물을 차갑게 식힌다', '물의 온도를 높인다', '백반을 더 넣는다'], 1], ['물의 양과 온도가 같을 때, 물질마다 녹는 양은?', ['모두 같다', '물질마다 다르다', '녹는 물질은 없다'], 1]],
        ok: '불을 세게 하자 가루가 다 녹아 투명한 물약이 되었어요!', onSolve: () => { a.setFlag('cauldron'); a.take('rod'); a.give('potion', '맑고 투명한 물약이에요.'); } });
    },
    desk(a) {
      if (a.flag('desk')) return a.toast('선생님 책상 서랍은 비어 있어요.');
      a.lock({ type: 'text', title: '📜 선생님 책상', intro: '<div class="paper">“마법 가루 <b>3/4 숟가락</b>의 <b>2/3</b>만큼을 넣어라.” 넣어야 하는 양은 몇 숟가락일까요? (예: 1/3)</div>', placeholder: '분수로 (예: 1/3)', max: 7, answer: ['1/2', '2/4', '6/12'], wrong: v => (String(v).replace(/\s/g, '') === '5/7' ? '분자끼리, 분모끼리 더하지 말고 곱해요!' : null),
        ok: '서랍이 열렸어요! 보라 보석이 반짝여요.', onSolve: () => { a.setFlag('desk'); a.give('gem1', '보석 뒷면에 숫자가 있어요.'); } });
    },
    door(a, sel) {
      if (a.flag('door1')) return a.next();
      if (sel !== 'potion') return a.toast(a.has('potion') ? '🧪 투명 물약을 골라 문 자물쇠에 부어 봐요!' : '자물쇠에 “투명 물약을 부으시오”라고 새겨져 있어요.', 2600);
      a.take('potion'); a.setFlag('door1'); a.good(); a.toast('물약을 붓자 자물쇠가 스르르 녹았어요!'); setTimeout(() => a.next(), 1300);
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); if (r.liq && r.liq.material && r.liq.material.color) { r.liq.material.color.set(a.flag('cauldron') ? 0xb3e5fc : 0x66bb6a); r.liq.position.y = (r.liq.userData.y0 ??= r.liq.position.y) + Math.sin(tt * 3) * .01; } if (a.flag('rack') && r.plk) r.plk.visible = false; if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 마법 온실 ---------- */
const HW2 = 4.4, HD2 = 4.0, H2 = 3.6;
const SYM = [['m', 'ㅁ'], ['g', 'ㄱ'], ['s', 'ㅅ'], ['r', 'ㄹ'], ['o', 'ㅇ'], ['n', 'ㄴ'], ['p', 'ㅍ'], ['k', 'ㅋ']];
const room2 = {
  id: 'green', name: '마법 온실', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, backStart: { x: -1.8, z: -HD2 + 1.4, yaw: Math.PI }, bg: 0x0e1e14, exposure: 1.15,
  models: ['microscope', 'door', 'pendant'],
  intro: '🌿 <b>마법 온실</b><br>신기한 생물들이 가득해요! 현미경으로 관찰하고 대칭 문을 열어요.',
  hints: ['버섯 화단에서 표본 슬라이드를 챙겨요. 슬라이드를 골라 현미경에 쓰면 생물 분류 퀴즈가 나와요.', '온실 문은 <b>선대칭</b>인 자음(반으로 접으면 똑같이 겹치는 글자)을 모두 골라요.', '곰팡이·버섯=균류, 짚신벌레·해캄=원생생물, 대장균=세균. 선대칭: ㅁ·ㅅ·ㅇ·ㅍ.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    const tile = ctex(256, 256, (g, w) => { g.fillStyle = '#6d5a4a'; g.fillRect(0, 0, w, w); g.fillStyle = '#7d6a58'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) g.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); }, [6, 6]);
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: tile, wall: c.ctex(256, 256, (g, w) => { g.fillStyle = '#c8e6c9'; g.fillRect(0, 0, w, w); g.strokeStyle = '#2e7d32'; g.lineWidth = 8; g.strokeRect(0, 0, w, w); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, w); g.moveTo(0, w / 2); g.lineTo(w, w / 2); g.stroke(); }), ceil: 0xc8e6c9, wallRep: 1.5 });
    scene.add(new THREE.HemisphereLight(0xe8ffe8, 0x2e4a2e, 1.0)); const sun = new THREE.DirectionalLight(0xfffde7, .8); sun.position.set(3, 8, 2); scene.add(sun);
    const door = makeDoor(c, -1.8, -HD2 + .06, -1.8, 0, false); obj('door', door.d, [-1.8, -HD2 + 1.1], '대칭 자물쇠 문');
    const back = makeDoor(c, 0, HD2 - .06, 0, 0, true); obj('back', back.d, [0, HD2 - 1.1], '물약 교실로 돌아가기');
    let ms = MD('microscope'); if (!ms) { ms = new THREE.Group(); ms.add(at(box(1.0, .85, .6, M(0x7a4a2a)), 0, .42, 0)); ms.add(at(cyl(.05, .05, .4, M(0x263238)), 0, 1.2, 0)); }
    faceTo(ms, HW2 - .5, -1.2, 0, -1.2); scene.add(ms); obj('micro', ms, [HW2 - 1.5, -1.2], '현미경'); col(HW2 - .5, -1.2, .6);
    const bed = new THREE.Group(); bed.add(at(box(2.0, .4, 1.0, M(0x5d4037)), 0, .2, 0)); bed.add(at(box(1.9, .05, .9, M(0x3e2723)), 0, .41, 0)); for (let i = 0; i < 9; i++) { const mu = new THREE.Group(); mu.add(at(cyl(.03, .04, .14, M(0xfff8e1), 8), 0, .07, 0)); mu.add(at(sph(.08, M(i % 2 ? 0xe53935 : 0xffb74d), 10), 0, .16, 0)); mu.position.set(rnd(-.8, .8), .42, rnd(-.35, .35)); mu.scale.setScalar(rnd(.8, 1.4)); bed.add(mu); }
    bed.position.set(-HW2 + 1.2, 0, 1.2); scene.add(bed); obj('bed', bed, [-HW2 + 1.2, 2.3], '버섯 화단', 1.7); col(-HW2 + .7, 1.2, .55); col(-HW2 + 1.7, 1.2, .55);
    const pots = new THREE.Group(); for (let i = 0; i < 3; i++) { const p = new THREE.Group(); p.add(at(cyl(.22, .16, .35, M(0xd84315)), 0, .17, 0)); for (let k = 0; k < 5; k++) { const lf = at(sph(.14, M(0x43a047), 8), rnd(-.12, .12), .45 + rnd(0, .3), rnd(-.12, .12)); lf.scale.set(1, .5, 1); p.add(lf); } p.position.set(i * .6, 0, 0); pots.add(p); }
    pots.position.set(1.4, 0, HD2 - .7); scene.add(pots); obj('pots', pots, [2.0, HD2 - 1.7], '마법 화분', 1.5); col(1.4, HD2 - .7, .3); col(2.0, HD2 - .7, .3); col(2.6, HD2 - .7, .3);
    return { door, back };
  },
  objects: {
    back(a) { a.back(); },
    pots(a) { if (!a.flag('vine')) { a.setFlag('vine'); a.toast('화분에서 길게 자란 <b>마법 덩굴</b>을 조심조심 잘라 챙겼어요.', 2600); setTimeout(() => a.give('vine', '길고 튼튼한 덩굴이에요.'), 300); return; } a.toast('잎이 반짝이는 마법 화분이에요.'); },
    bed(a) { if (!a.flag('slide')) { a.setFlag('slide'); a.toast('버섯 화단 옆에서 <b>표본 슬라이드</b>를 챙겼어요. 현미경으로 볼 수 있겠어요!', 2600); setTimeout(() => a.give('slide', '현미경으로 관찰할 표본이에요.'), 300); return; } a.toast('알록달록한 버섯들이 쑥쑥 자라고 있어요.'); },
    micro(a, sel) {
      if (a.flag('micro')) return a.toast('현미경 속 작은 생물들이 꼬물꼬물 움직여요.');
      if (sel !== 'slide') return a.toast('현미경 받침이 비어 있어요. 관찰할 <b>표본</b>이 필요해요.', 2400);
      a.lock({ type: 'match', title: '🔬 현미경 관찰', intro: '슬라이드를 올리니 여러 생물이 보여요! 관찰 기록장에 무리를 짝지어 적어요.', left: ['🍄 곰팡이·버섯', '🦠 짚신벌레·해캄', '🧫 대장균'], right: ['세균', '균류', '원생생물'], answer: [1, 2, 0],
        ok: '관찰 기록 완성! 현미경 서랍에서 하얀 보석이 나왔어요.', onSolve: () => { a.setFlag('micro'); a.take('slide'); a.give('gem2', '보석 뒷면에 숫자가 있어요.'); } });
    },
    door(a) {
      if (a.flag('door2')) return a.next();
      a.lock({ type: 'pick', title: '🚪 대칭 자물쇠 문', intro: '<div class="paper">“한 직선을 따라 접었을 때 <b>완전히 겹치는(선대칭인)</b> 글자만 모두 눌러라.”</div>', items: SYM.map(([k, n]) => ({ k, n: '', e: `<b style="font-size:34px;font-family:Jua">${n}</b>` })), need: ['m', 's', 'o', 'p'],
        ok: '문이 열렸어요! 종탑으로!', onSolve: () => { a.setFlag('door2'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); if (a.flag('door2')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

/* ---------- 방 3 : 종탑 ---------- */
const R3 = 4.8, H3 = 5.0;
const room3 = {
  id: 'tower', name: '달빛 종탑', bounds: { type: 'circle', r: R3 }, start: { x: 0, z: R3 - 1.3, yaw: 0 }, bg: 0x0a0a1a, exposure: 1.2,
  models: ['shipbell', 'door', 'lamp'],
  decoys: ['window'],
  intro: '🔔 <b>달빛 종탑</b><br>마지막 시험! 보석 3개를 모아 종탑 문을 열면 입학 성공이에요.',
  hints: ['벽난로 문제는 열이 이동하는 방법(전도·대류)을 짝지어요. 나온 짧은 줄은 온실 화분의 덩굴과 합쳐야 종까지 닿아요.', '보석 3개의 숫자를 종탑 문 위 그림 순서대로 넣어요. 소지품을 눌러 숫자를 확인해요.', '프라이팬 손잡이=전도, 난로 위 공기·냄비 물=대류. 문: 🟠 🟣 ⚪ → <b>961</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    const floor = new THREE.Mesh(new THREE.CircleGeometry(R3, 48), M(0xffffff, { map: woodTex(ctex, rnd, 260) })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const wt = stoneWall(c, '#4a4060', '#332c48', [6, 1]);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R3, R3, H3, 48, 1, true), M(0xffffff, { map: wt, side: THREE.BackSide })); wall.position.y = H3 / 2; scene.add(wall);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(R3, 3, 48, 1, true), M(0x2a2440, { side: THREE.BackSide })); roof.position.y = H3 + 1.5; scene.add(roof);
    scene.add(new THREE.HemisphereLight(0xb8a8ff, 0x1a1020, .55)); scene.add(new THREE.AmbientLight(0x403060, .3));
    const moon = new THREE.Mesh(new THREE.CircleGeometry(.7, 32), new THREE.MeshBasicMaterial({ color: 0xfff9c4 })); moon.position.set(0, 3.2, -R3 + .05); scene.add(moon);
    const mL = new THREE.PointLight(0xdfe6ff, 5, 9, 2); mL.position.set(0, 3, -R3 + 1.2); scene.add(mL);
    const winG = new THREE.Group(); winG.add(moon); obj('window', winG, [0, -R3 + 2.2], '둥근 달 창문', 2.2);
    const door = makeDoor(c, -R3 + .15, -.6, 0, -.6, false); obj('door', door.d, [-R3 + 1.3, -.6], '종탑 문');
    const plate = ctex(256, 64, (g, w, h) => { g.fillStyle = '#1a1428'; g.fillRect(0, 0, w, h); g.font = '42px sans-serif'; g.textAlign = 'center'; g.fillText('🟠🟣⚪', w / 2, 48); });
    door.d.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.6, .15), M(0xffffff, { map: plate, e: 0x221133, ei: .3 })), 0, 2.85, .04));
    const back = makeDoor(c, 0, R3 - .15, 0, 0, true); obj('back', back.d, [0, R3 - 1.2], '온실로 돌아가기');
    const fp = new THREE.Group(); fp.add(at(box(1.6, 1.3, .6, M(0x5d4037)), 0, .65, 0)); fp.add(at(box(1.0, .7, .62, M(0x1a1010)), 0, .45, .02)); const flames = []; for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.09, .35, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xff9800 : 0xff5722 })); f.position.set(-.3 + i * .15, .3, .2); fp.add(f); flames.push(f); } const fl = new THREE.PointLight(0xff7a2a, 4, 5, 2); fl.position.set(0, .6, .8); fp.add(fl);
    const pan = at(cyl(.2, .2, .04, M(0x37474f, { m: .7 }), 16), 0, 1.33, .1); fp.add(pan); fp.add(at(box(.35, .03, .05, M(0x37474f, { m: .7 })), .35, 1.33, .1));
    faceTo(fp, R3 - .55, .4, 0, 0); scene.add(fp); obj('fire', fp, [R3 - 1.7, .4], '벽난로', 1.8); col(R3 - .6, .4, .75);
    let bl = MD('shipbell'), bell = null; if (bl) bell = byName(bl, 'bell'); else { bl = new THREE.Group(); bl.add(at(box(1.0, .12, .12, M(0x4a2c1a)), 0, 1.7, 0)); bell = at(cyl(.12, .22, .34, M(0xc9953e, { m: .8 })), 0, 1.36, 0); bl.add(bell); }
    bl.position.set(0, 0, -.4); bl.scale.setScalar(1.3); scene.add(bl); obj('bell', bl, [0, .9], '커다란 종', 1.8); col(-.55, -.4, .15); col(.55, -.4, .15);
    lampAt(c, -2.6, 2.8, 5);
    return { door, back, bell, flames };
  },
  objects: {
    back(a) { a.back(); },
    window(a) { a.toast('둥근 창문으로 보름달이 환하게 보여요.'); },
    fire(a) {
      if (a.flag('fire')) return a.toast('벽난로가 따뜻하게 타오르고 있어요.');
      a.lock({ type: 'match', title: '🔥 벽난로의 시험', intro: '<div class="paper">“열이 이동하는 방법을 짝지어라. 고체에서는 <b>전도</b>, 액체와 기체에서는 <b>대류</b>로 이동한다.”</div>', left: ['🍳 프라이팬 손잡이까지 뜨거워진다', '🔥 난로 위의 데워진 공기가 위로 올라간다', '🍲 냄비 속 물이 위아래로 돌며 데워진다'], right: ['전도', '대류'], answer: [0, 1, 1],
        ok: '불꽃이 춤추더니 벽난로 위에서 짧은 줄이 내려왔어요!', onSolve: () => { a.setFlag('fire'); a.give('rope', '종에 매기엔 조금 짧아요.'); } });
    },
    bell(a, sel) {
      if (a.flag('bell')) return a.toast('댕— 종소리가 학교에 울려 퍼져요.');
      if (sel === 'rope' || sel === 'vine') return a.toast('줄이 너무 짧아서 종까지 닿지 않아요. <b>더 길게</b> 만들 수 없을까요?', 2600);
      if (sel !== 'bellrope') return a.toast('커다란 종이에요. 그런데 <b>종 줄</b>이 없어서 울릴 수가 없어요.', 2400);
      a.take('bellrope'); a.setFlag('bell'); a.good(); a.toast('줄을 매달고 힘껏 당기자 댕— 종 안에서 주황 보석이 떨어졌어요!', 2800); setTimeout(() => a.give('gem3', '보석 뒷면에 숫자가 있어요.'), 900);
    },
    door(a) {
      if (a.flag('exit')) return;
      const n = ['gem1', 'gem2', 'gem3'].filter(a.has).length;
      a.lock({ type: 'number', title: '🚪 종탑 문', intro: `<div class="paper" style="text-align:center;font-size:32px">🟠 🟣 ⚪</div><p class="small">“보석 뒷면 숫자를 그림 순서대로.” · 가진 보석 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '961',
        ok: '문이 열리고 교장 선생님이 박수를 쳐요. 입학 시험 합격!', onSolve: () => { a.setFlag('exit'); setTimeout(() => a.win(), 800); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(2); r.flames.forEach((f, i) => { f.scale.y = 1 + Math.sin(tt * 9 + i) * .3; }); if (r.bell) r.bell.rotation.x = a.flag('bell') ? Math.sin(tt * 4) * .25 : 0; if (a.flag('exit')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

export default {
  id: 'g5-magic-3d', title: '달빛 마법 학교의 시험', emoji: '🧙', subtitle: '5학년 · 과학 · 수학', grade: 5, homeUrl: '../../',
  theme: { gold: '#d1b3ff', night: '#120e1e', panel: 'rgba(30,22,50,.9)', box1: '#2a2046', box2: '#1c1630', line: 'rgba(209,179,255,.42)', btnink: '#1c0b38', btnshadow: '#7c4dcc' },
  story: `<p>달빛 마법 학교 입학시험 날! <b>물약 교실 → 마법 온실 → 달빛 종탑</b>의 시험을 통과하고 종탑 문을 열면 합격이에요.</p><p>앞 방 물건을 뒤 방에서 써야 할 수도 있어요. <b>소지품을 골라 쓰거나 합쳐요.</b> 막히면 💡 힌트!</p>`,
  winText: `<p>교장 선생님이 지팡이를 들어 올려요. <i>“용해와 용액, 분수의 곱셈, 생물 분류, 대칭, 열의 이동까지! 너는 오늘부터 우리 학교 학생이다!”</i></p>`,
  titles: ['🏆 수석 입학 대마법사', '🧙 우등 마법사', '✨ 새내기 마법사', '🪄 마법 견학생'],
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
