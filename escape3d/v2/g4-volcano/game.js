/* 4학년 「화산섬 구조 작전」 — 방 3개
   탐험 기지(지층·혼합물 분리·삼각형의 각) → 화석 동굴(화석·거울) → 화산 전망대(화산 분출물·지진 대처·메타 무전기) */
import { woodTex, wallTex, makeDoor, openDoor, lantern, railing } from '../engine/kit.js';

const LAYERS = [['a', '㉮ 모래층 (맨 위)', '#e8c98a'], ['b', '㉯ 자갈층', '#a1887f'], ['c', '㉰ 진흙층 (조개 화석)', '#8d6e63'], ['d', '㉱ 사암층 (맨 아래)', '#c2a476']];
const layerSvg = () => `<svg viewBox="0 0 200 120" style="width:100%;max-width:300px;display:block;margin:6px auto;border-radius:10px">${LAYERS.map(([k, n, c], i) => `<rect x="0" y="${i * 30}" width="200" height="30" fill="${c}"/><text x="10" y="${i * 30 + 20}" font-size="13" font-family="Jua" fill="#2b1a0e">${n}</text>`).join('')}</svg>`;
const mirrorSvg = `<svg viewBox="0 0 240 110" style="width:100%;max-width:320px;display:block;margin:6px auto;background:#2b2230;border-radius:12px"><g transform="translate(240,0) scale(-1,1)"><text x="120" y="72" text-anchor="middle" font-size="54" font-family="Jua" fill="#ffe082">마그마</text></g></svg>`;

/* ---------- 방 1 : 탐험 기지 ---------- */
const HW1 = 4.4, HD1 = 3.6, H1 = 3.2;
const room1 = {
  id: 'base', name: '탐험 기지', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 2.3, yaw: 0 }, backStart: { x: 0, z: -HD1 + 1.4, yaw: Math.PI }, bg: 0x1d1410, exposure: 1.15,
  models: ['strata', 'beakerbench', 'anglebench', 'seismo', 'crates', 'lantern', 'door'],
  intro: '⛺ <b>탐험 기지</b><br>쿠르릉! 화산이 흔들리기 시작했어요. 동굴로 가는 문 열쇠를 찾아요!',
  hints: ['실험대 쪽지대로 섞인 것을 나누는 방법을 짝지으면 <b>자석</b>을 얻어요. 지진계 옆 <b>막대</b>와 자석을 소지품에서 차례로 누르면 합쳐져요.', '자석 막대를 골라 짐 상자 틈에 쓰면 쇠 열쇠를 꺼낼 수 있어요. 열쇠를 골라 문에 쓰세요. 지층 표본은 <b>아래층이 먼저</b> 쌓여요.', '분리: 콩과 좁쌀→체, 철가루와 모래→자석, 흙탕물→거름종이, 소금물→증발. 지층: ㉱→㉰→㉯→㉮. 각도: 180 − 50 − 70 = <b>60</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: woodTex(ctex, rnd, 32), wall: wallTex(ctex, rnd, '#5d4037', '#3e2723', '#2e7d32'), ceil: 0x3e2723 });
    scene.add(new THREE.HemisphereLight(0xffe0b2, 0x3e2723, .8)); scene.add(new THREE.AmbientLight(0x50382a, .35));
    lantern(c, -1.6, H1 - .6, 0, 8); lantern(c, 1.8, H1 - .6, .6, 8);
    const door = makeDoor(c, 0, -HD1 + .06, 0, 0, false); obj('door', door.d, [0, -HD1 + 1.1], '동굴로 가는 문');
    let st = MD('strata'), mag = null; if (st) mag = byName(st, 'magnifier'); else { st = new THREE.Group(); LAYERS.forEach(([, , cc], i) => st.add(at(box(1.2, .3, .4, M(cc)), 0, 1.6 - i * .3, 0))); }
    faceTo(st, -2.9, -HD1 + .55, -2.9, 0); scene.add(st); obj('strata', st, [-2.9, -HD1 + 1.5], '지층 표본'); col(-2.9, -HD1 + .55, .7);
    let bb = MD('beakerbench'); if (!bb) { bb = new THREE.Group(); bb.add(at(box(1.4, .9, .6, M(0x455a64)), 0, .45, 0)); }
    faceTo(bb, -HW1 + .4, .9, 0, .9); scene.add(bb); obj('beaker', bb, [-HW1 + 1.4, .9], '혼합물 실험대'); col(-HW1 + .4, .4, .45); col(-HW1 + .4, 1.4, .45);
    let ab = MD('anglebench'); if (!ab) { ab = new THREE.Group(); ab.add(at(box(1.4, .9, .6, M(0x6d4c41)), 0, .45, 0)); }
    faceTo(ab, HW1 - .55, -1.0, 0, -1.0); scene.add(ab); obj('angle', ab, [HW1 - 1.5, -1.0], '삼각자 제도대'); col(HW1 - .55, -1.5, .45); col(HW1 - .55, -.5, .45);
    let sm = MD('seismo'); if (!sm) { sm = new THREE.Group(); sm.add(at(box(.8, 1.0, .5, M(0x37474f)), 0, .5, 0)); }
    const stick = at(cyl(.025, .025, 1.1, M(0xa1887f), 8), .55, .55, .1); stick.rotation.z = .25; sm.add(stick);
    faceTo(sm, 2.6, -HD1 + .5, 2.6, 0); scene.add(sm); obj('seismo', sm, [2.6, -HD1 + 1.4], '지진계', 1.6); col(2.6, -HD1 + .5, .5);
    let cr = MD('crates'); if (!cr) { cr = new THREE.Group(); cr.add(at(box(.8, .8, .8, M(0x9c6b3a)), 0, .4, 0)); }
    faceTo(cr, HW1 - .9, 2.2, 0, 2.2); scene.add(cr); obj('crates', cr, [HW1 - 2.0, 2.2], '짐 상자 틈', 1.7); col(HW1 - .9, 2.2, .8);
    return { door, mag, stick };
  },
  objects: {
    strata(a) {
      if (a.flag('strata')) return a.toast('지층 표본 서랍은 이미 열려 있어요.');
      a.lock({ type: 'order', title: '🪨 지층 표본 서랍', intro: `표본 서랍에 쪽지가 있어요.${layerSvg()}<div class="paper">“지층이 <b>쌓인 순서대로</b>(가장 먼저 쌓인 층부터) 버튼을 눌러라.”</div>`, items: LAYERS.map(([k, n]) => ({ k, n, e: '🪨' })), order: ['d', 'c', 'b', 'a'],
        ok: '서랍이 열렸어요! 탐험용 헤드랜턴이 들어 있어요.', onSolve: () => { a.setFlag('strata'); a.give('torch', '어두운 곳을 비출 수 있어요.'); } });
    },
    beaker(a) {
      if (a.flag('beaker')) return a.toast('실험이 끝난 실험대예요.');
      a.lock({ type: 'match', title: '⚗️ 혼합물 실험대', intro: '<div class="paper">“섞여 있는 것을 나누는 알맞은 방법을 모두 짝지으면 상자가 열린다.”</div>', left: ['🫘 콩과 좁쌀', '🧲 철가루와 모래', '🟤 흙탕물', '🧂 소금물'], right: ['물을 증발시키기', '자석 대기', '거름종이로 거르기', '체로 거르기'], answer: [3, 1, 2, 0],
        ok: '딸깍! 실험대 상자에서 자석이 나왔어요.', onSolve: () => { a.setFlag('beaker'); a.give('magnet', '쇠붙이를 끌어당겨요.'); } });
    },
    angle(a) {
      if (a.flag('angle')) return a.toast('제도대 서랍은 비어 있어요.');
      a.lock({ type: 'number', title: '📐 삼각자 제도대', intro: '<div class="paper">삼각형 모양 서랍이에요. 두 각에 <b>50°</b>와 <b>70°</b>라고 적혀 있고, 나머지 한 각 자리에 숫자 자물쇠가 있어요.</div>', q: '나머지 한 각은 몇 도일까요?', placeholder: '각도 (숫자만)', max: 3, answer: '60', wrong: v => (String(v).trim() === '120' ? '120°는 두 각을 더한 값이에요. 삼각형 세 각의 합은 180°!' : null),
        ok: '서랍이 열렸어요! 빨간 보석이 반짝여요.', onSolve: () => { a.setFlag('angle'); a.give('gem1', '뒷면에 숫자가 새겨져 있어요.'); } });
    },
    seismo(a) { if (!a.flag('stick')) { a.setFlag('stick'); a.toast('지진계 옆에 세워 둔 <b>긴 막대</b>를 챙겼어요.', 2400); setTimeout(() => a.give('stick', '손이 닿지 않는 곳에 쓸 수 있겠어요.'), 300); return; } a.toast('지진계 바늘이 조금씩 흔들리고 있어요…'); },
    crates(a, sel) {
      if (a.flag('key')) return a.toast('상자 틈은 이제 비어 있어요.');
      if (sel === 'magrod') { a.setFlag('key'); a.take('magrod'); a.look('🧲 자석 막대로 쏙!', '<p>틈 깊숙이 자석 막대를 넣자 <b>쇠 열쇠</b>가 딸깍 붙어 나왔어요!</p>'); setTimeout(() => a.give('key', '동굴로 가는 문 열쇠예요.'), 400); return; }
      if (sel === 'magnet') return a.toast('자석은 있는데 손이 틈 안까지 안 닿아요. <b>길게</b> 만들 방법이 없을까요?', 2600);
      if (sel === 'stick') return a.toast('막대로 열쇠를 건드렸지만 쇠 열쇠가 막대에 붙지 않아요.', 2400);
      a.look('📦 짐 상자 틈', '<p>상자 사이 좁은 틈 아래에 <b>쇠 열쇠</b>가 떨어져 있어요. 손이 닿지 않아요!</p>');
    },
    door(a, sel) {
      if (a.flag('door1')) return a.next();
      if (sel !== 'key') return a.toast(a.has('key') ? '🔑 열쇠를 소지품에서 골라 문을 눌러요!' : '문이 잠겨 있어요. 열쇠 구멍이 있어요.', 2200);
      a.take('key'); a.setFlag('door1'); a.good(); a.toast('철컥! 문이 열렸어요. 동굴로!'); setTimeout(() => a.next(), 1200);
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); if (r.stick) r.stick.visible = !a.flag('stick'); if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 화석 동굴 ---------- */
const HW2 = 4.6, HD2 = 4.0, H2 = 3.4;
const room2 = {
  id: 'cave', name: '화석 동굴', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, backStart: { x: 1.8, z: -HD2 + 1.4, yaw: Math.PI }, bg: 0x050505, exposure: 1.3,
  models: ['fossilslab', 'stalagmites', 'mirrorstand', 'door', 'lantern'],
  intro: '🦴 <b>화석 동굴</b><br>무척 어두워요. 헤드랜턴을 골라 앞을 비춰 보세요!',
  hints: ['헤드랜턴(🔦)을 골라 둔 채로 돌아다니면 앞이 보여요. 종유석 아래 바닥을 조사하면 붓이 있어요.', '붓을 골라 화석 바위에 쓰면 흙이 털려요. 화석 이름을 맞혀요. 동굴 문 글자는 <b>거울</b>에 헤드랜턴을 비추면 보여요 — 거울에 비친 글자는 좌우가 바뀌어 있어요!', '화석: 삼엽충=바다, 고사리=육지 식물, 공룡 뼈=육지 동물. 동굴 문 암호는 <b>마그마</b>.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    const rockTex = ctex(256, 256, (g, w, h) => { g.fillStyle = '#4a3d33'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(60, 120)},${rnd(50, 90)},${rnd(40, 70)},.5)`; g.beginPath(); g.arc(rnd(0, w), rnd(0, h), rnd(2, 14), 0, 7); g.fill(); } }, [3, 3]);
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: rockTex, wall: rockTex, ceil: rockTex });
    scene.add(new THREE.HemisphereLight(0x8090a0, 0x201810, .16)); scene.add(new THREE.AmbientLight(0x303040, .08));
    const glow = new THREE.PointLight(0x66ffcc, 2.5, 5, 2); glow.position.set(-2.6, 1.0, 2.4); scene.add(glow);
    for (let i = 0; i < 8; i++) { const cr = new THREE.Mesh(new THREE.OctahedronGeometry(rnd(.08, .18)), M(0x5effd0, { e: 0x22cc99, ei: 1.2 })); cr.position.set(-2.6 + rnd(-.6, .6), rnd(.05, .4), 2.4 + rnd(-.5, .5)); scene.add(cr); }
    const door = makeDoor(c, 1.8, -HD2 + .06, 1.8, 0, false); obj('door', door.d, [1.8, -HD2 + 1.1], '글자 자물쇠 문');
    const back = makeDoor(c, 0, HD2 - .06, 0, 0, true); obj('back', back.d, [0, HD2 - 1.1], '기지로 돌아가기');
    let fs = MD('fossilslab'), dust = null; if (fs) dust = byName(fs, 'fs_dust'); else { fs = new THREE.Group(); fs.add(at(box(1.6, 1.1, .25, M(0x857060)), 0, .75, 0)); dust = at(box(1.3, .8, .03, M(0xa08a6e)), 0, .78, .14); fs.add(dust); }
    faceTo(fs, -HW2 + .45, -1.2, 0, -1.2); scene.add(fs); obj('fossil', fs, [-HW2 + 1.5, -1.2], '흙 묻은 화석 바위'); col(-HW2 + .45, -1.9, .4); col(-HW2 + .45, -.5, .4);
    for (const [x, z, s] of [[HW2 - 1.0, 1.8, 1], [-2.0, -HD2 + .8, .8], [HW2 - .8, -1.4, .9]]) { let sg = MD('stalagmites'); if (!sg) { sg = new THREE.Group(); sg.add(at(new THREE.Mesh(new THREE.ConeGeometry(.3, 1.2, 8), M(0x6d5a4a)), 0, .6, 0)); } sg.position.set(x, 0, z); sg.scale.setScalar(s); scene.add(sg); col(x, z, .9 * s); if (x > 3 && z > 1) obj('rocks', sg, [x - 1.5, z], '종유석 아래 바닥', 1.8); }
    let mr = MD('mirrorstand'), glass = null; if (mr) glass = byName(mr, 'ms_glass'); else { mr = new THREE.Group(); glass = at(box(.7, .9, .02, M(0xdfe9f3, { m: 1, r: .05 })), 0, 1.15, 0); mr.add(glass); }
    faceTo(mr, 0, -.6, 0, 3); scene.add(mr); obj('mirror', mr, [0, .5], '커다란 거울', 1.6); col(0, -.6, .45);
    const wordTex = ctex(256, 96, (g, w, h) => { g.fillStyle = '#00000000'; g.clearRect(0, 0, w, h); g.translate(w, 0); g.scale(-1, 1); g.fillStyle = '#ffe082'; g.font = '60px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('마그마', w / 2, 70); });
    const word = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .52), new THREE.MeshBasicMaterial({ map: wordTex, transparent: true })); word.position.set(0, 1.7, HD2 - .03); word.rotation.y = Math.PI; word.visible = false; scene.add(word);
    return { door, back, dust, word };
  },
  objects: {
    back(a) { a.back(); },
    rocks(a, sel) {
      if (a.flag('brush')) return a.toast('뾰족한 종유석들이 늘어서 있어요.');
      if (sel !== 'torch') return a.toast('너무 어두워서 바닥이 하나도 안 보여요.', 2000);
      a.setFlag('brush'); a.toast('헤드랜턴으로 비추니 바닥에 <b>붓</b>이 떨어져 있어요!', 2400); setTimeout(() => a.give('brush', '흙먼지를 살살 털 수 있어요.'), 300);
    },
    fossil(a, sel) {
      if (a.flag('fossil')) return a.toast('깨끗해진 화석이 멋지게 드러나 있어요.');
      if (!a.flag('clean')) { if (sel === 'brush') { a.setFlag('clean'); a.toast('🖌️ 붓으로 살살 흙을 털어 냈어요! 화석이 드러났어요.', 2600); return; } return a.look('🪨 흙 묻은 바위', '<p>바위에 무언가 모양이 보이는데 <b>흙먼지</b>가 잔뜩 덮여 있어요.</p>'); }
      a.lock({ type: 'match', title: '🦴 화석 이름표', intro: '바위 아래에 화석 이름표 상자가 있어요.<div class="paper">“화석을 보고 그 생물이 살던 곳을 짝지어라.”</div>', left: ['🦖 공룡 뼈 화석', '🌿 고사리 화석', '🐚 삼엽충 화석'], right: ['바다에 살던 동물', '육지에 살던 동물', '육지에 살던 식물'], answer: [1, 2, 0],
        ok: '이름표 상자가 열리고 초록 보석이 나왔어요!', onSolve: () => { a.setFlag('fossil'); a.give('gem2', '뒷면에 숫자가 새겨져 있어요.'); } });
    },
    mirror(a, sel) {
      if (sel === 'torch' || a.flag('mirror')) { const first = !a.flag('mirror'); a.setFlag('mirror'); return a.look('🪞 거울에 비친 글자', `${first ? '<p>헤드랜턴 빛이 거울에 반사되어 뒤쪽 벽을 비추자 글자가 나타났어요!</p>' : ''}${mirrorSvg}<p class="small">거울에 비친 모습은 좌우가 바뀌어 보여요.</p>`, 'mirror'); }
      a.toast('커다란 거울이에요. 너무 어두워서 아무것도 비치지 않아요.', 2200);
    },
    door(a) {
      if (a.flag('door2')) return a.next();
      a.lock({ type: 'text', title: '🚪 글자 자물쇠 문', intro: '세 글자를 입력하는 자물쇠예요. 동굴 어딘가에 빛으로만 보이는 글자가 있대요.', placeholder: '세 글자', max: 5, answer: ['마그마'], wrong: v => (String(v).trim() === '마그마'.split('').reverse().join('') ? '거울에 비친 글자는 좌우가 바뀌어요. 다시 생각해 봐요!' : null), ok: '문이 열렸어요! 화산 전망대로!', onSolve: () => { a.setFlag('door2'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); if (r.dust) r.dust.visible = !a.flag('clean'); r.word.visible = a.flag('mirror'); if (a.flag('door2')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

/* ---------- 방 3 : 화산 전망대 ---------- */
const HW3 = 4.2, HD3 = 4.6;
const room3 = {
  id: 'lookout', name: '화산 전망대', bounds: { type: 'rect', hw: HW3, hd: HD3 }, start: { x: 0, z: HD3 - 1.3, yaw: 0 }, bg: 0xf0a070, exposure: 1.0,
  models: ['volcanotable', 'radio', 'crates', 'door'],
  intro: '🌋 <b>화산 전망대</b><br>저 멀리 화산이 연기를 뿜어요! 무전기로 구조 헬리콥터를 불러야 해요.',
  hints: ['구급 상자는 지진이 났을 때 알맞은 행동을 고르면 열려요. 그 안의 건전지를 골라 무전기에 쓰세요.', '화산 모형 탁자는 화산 분출물이 고체·액체·기체 중 무엇인지 짝지어요. 보석 3개를 모으면 무전기 그림 순서대로 보석 숫자를 넣어요.', '분출물: 화산재·화산탄=고체, 용암=액체, 화산 가스=기체. 무전기 주파수 🟢 🔵 🔴 → <b>296</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), M(0x5b4636, { r: 1 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -.02; scene.add(ground);
    const deck = new THREE.Mesh(new THREE.PlaneGeometry(HW3 * 2 + .4, HD3 * 2 + .4), M(0xffffff, { map: woodTex(ctex, rnd, 28) })); deck.rotation.x = -Math.PI / 2; deck.position.y = .01; scene.add(deck);
    railing(c, -HW3 - .1, -HD3 - .1, HW3 + .1, -HD3 - .1); railing(c, -HW3 - .1, -HD3 - .1, -HW3 - .1, HD3 + .1); railing(c, HW3 + .1, -HD3 - .1, HW3 + .1, HD3 + .1);
    const vol = new THREE.Mesh(new THREE.ConeGeometry(22, 18, 40, 1, true), M(0x4e342e, { r: 1 })); vol.position.set(0, 7, -45); scene.add(vol);
    const lava = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, .6, 24), new THREE.MeshBasicMaterial({ color: 0xff5722 })); lava.position.set(0, 15.8, -45); scene.add(lava);
    for (let i = 0; i < 5; i++) { const lv = new THREE.Mesh(new THREE.BoxGeometry(.8, 10, .2), new THREE.MeshBasicMaterial({ color: 0xff7043 })); lv.position.set(-4 + i * 2, 10, -38 + Math.abs(i - 2)); lv.rotation.z = (i - 2) * .25; scene.add(lv); }
    const puffs = []; for (let i = 0; i < 8; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(3, 12, 8), M(0x757575, { r: 1, t: true, op: .7 })); p.position.set(rnd(-3, 3), 18 + i * 2.5, -45 + rnd(-2, 2)); scene.add(p); puffs.push(p); }
    scene.add(new THREE.HemisphereLight(0xffe0c0, 0x5b4636, 1.0)); const sun = new THREE.DirectionalLight(0xffcc99, 1.4); sun.position.set(-6, 10, 4); scene.add(sun);
    const back = makeDoor(c, 0, HD3 - .06, 0, 0, true); obj('back', back.d, [0, HD3 - 1.1], '동굴로 돌아가기');
    let vt = MD('volcanotable'), smoke = null; if (vt) smoke = byName(vt, 'smoke'); else { vt = new THREE.Group(); vt.add(at(box(1.4, .9, .8, M(0x6d4c41)), 0, .45, 0)); }
    faceTo(vt, -2.4, -1.6, 0, 0); scene.add(vt); obj('volcano', vt, [-1.6, -.8], '화산 모형 탁자', 1.7); col(-2.4, -1.6, .75);
    let rd = MD('radio'), screen = null; if (rd) screen = byName(rd, 'radio_screen'); else { rd = new THREE.Group(); rd.add(at(box(1.1, .82, .6, M(0x6d4c41)), 0, .41, 0)); screen = at(box(.3, .12, .02, M(0x0d1a12, { e: 0x3cff7a, ei: .3 })), -.12, 1.12, .14); rd.add(screen); rd.add(at(box(.7, .4, .35, M(0x4b5d3a)), 0, 1.05, 0)); }
    const plate = ctex(256, 64, (g, w, h) => { g.fillStyle = '#1b2a1b'; g.fillRect(0, 0, w, h); g.font = '42px sans-serif'; g.textAlign = 'center'; g.fillText('🟢🔵🔴', w / 2, 48); });
    rd.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.45, .11), M(0xffffff, { map: plate, e: 0x112211, ei: .3 })), 0, 1.4, .06));
    faceTo(rd, 1.6, -HD3 + .8, 0, 0); scene.add(rd); obj('radio', rd, [1.2, -HD3 + 1.9], '구조 무전기', 1.7); col(1.6, -HD3 + .8, .6);
    let kit = MD('crates'); if (!kit) { kit = new THREE.Group(); kit.add(at(box(.8, .8, .8, M(0x9c6b3a)), 0, .4, 0)); }
    const cross = ctex(64, 64, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#e53935'; g.fillRect(24, 8, 16, 48); g.fillRect(8, 24, 48, 16); });
    const kb = at(box(.5, .35, .3, M(0xffffff, { map: cross })), 0, 1.0, .1); kit.add(kb);
    faceTo(kit, HW3 - .9, .6, 0, .6); scene.add(kit); obj('kit', kit, [HW3 - 2.0, .6], '구급 상자', 1.7); col(HW3 - .9, .6, .8);
    return { back, smoke, screen, puffs };
  },
  objects: {
    back(a) { a.back(); },
    kit(a) {
      if (a.flag('kit')) return a.toast('구급 상자는 비어 있어요.');
      a.lock({ type: 'quiz', title: '⛑️ 구급 상자', intro: '상자 뚜껑에 지진 안전 퀴즈가 있어요. 두 문제를 연달아 맞혀야 열려요.', qs: [['교실에 있을 때 땅이 크게 흔들리면 먼저 어떻게 할까요?', ['책상 아래로 들어가 머리를 보호한다', '창문 밖을 내다본다', '엘리베이터를 타고 내려간다'], 0], ['흔들림이 멈춘 뒤 건물 밖으로 나갈 때 알맞은 것은?', ['엘리베이터를 탄다', '계단을 이용해 넓은 곳으로 간다', '건물 벽 바로 옆에 서 있는다'], 1]],
        ok: '구급 상자가 열렸어요! 무전기용 건전지가 들어 있어요.', onSolve: () => { a.setFlag('kit'); a.give('battery', '무전기에 넣을 수 있어요.'); } });
    },
    volcano(a) {
      if (a.flag('volcano')) return a.toast('화산 모형에서 하얀 연기가 피어올라요.');
      a.lock({ type: 'match', title: '🌋 화산 모형 탁자', intro: '<div class="paper">“화산이 분출할 때 나오는 물질이 <b>고체·액체·기체</b> 중 무엇인지 짝지어라.”</div>', left: ['🌫️ 화산 가스', '🔥 용암', '🌑 화산재', '🪨 화산탄'], right: ['고체', '액체', '기체'], answer: [2, 1, 0, 0],
        ok: '모형 화산이 퐁! 하고 파란 보석을 뿜었어요!', onSolve: () => { a.setFlag('volcano'); a.give('gem3', '뒷면에 숫자가 새겨져 있어요.'); } });
    },
    radio(a, sel) {
      if (a.flag('radio')) return;
      if (!a.flag('batt')) { if (sel === 'battery') { a.take('battery'); a.setFlag('batt'); a.toast('🔋 건전지를 넣었어요! 무전기 화면이 켜졌어요.', 2400); return; } return a.look('📻 구조 무전기', '<p>무전기 화면이 꺼져 있어요. 뒤쪽 <b>건전지 칸이 비어 있어요.</b></p>'); }
      const n = ['gem1', 'gem2', 'gem3'].filter(a.has).length;
      a.lock({ type: 'number', title: '📻 구조 무전기', intro: `<p>주파수 다이얼 위에 보석 그림이 붙어 있어요.</p><div class="paper" style="text-align:center;font-size:32px">🟢 🔵 🔴</div><p class="small">“보석 뒷면의 숫자를 그림 순서대로 맞추면 구조대와 연결된다.” · 가진 보석 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '296',
        ok: '“여기는 구조대! 지금 헬리콥터가 출발합니다!”', onSolve: () => { a.setFlag('radio'); setTimeout(() => a.win(), 800); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(2); r.puffs.forEach((p, i) => { p.position.y += dt * .8; if (p.position.y > 38) p.position.y = 18; }); if (r.smoke) r.smoke.visible = a.flag('volcano'); if (r.screen && a.flag('batt')) r.screen.material.emissiveIntensity = 2; openDoor(r.back, 0); },
};

export default {
  id: 'g4-volcano-3d', title: '화산섬 구조 작전', emoji: '🌋', subtitle: '4학년 · 과학 · 수학', grade: 4, homeUrl: '../../',
  theme: { gold: '#ffb74d', night: '#1d120c', panel: 'rgba(40,24,16,.9)', box1: '#3a2418', box2: '#24160e', line: 'rgba(255,183,77,.4)' },
  story: `<p>화산섬 탐험 기지에 왔는데 쿠르릉! 화산이 깨어났어요. <b>탐험 기지 → 화석 동굴 → 화산 전망대</b>를 지나 무전기로 구조 헬리콥터를 불러야 해요.</p><p>찾은 물건은 아래 소지품에 모여요. <b>골라서 다른 물건에 쓰거나, 두 개를 차례로 눌러 합칠 수</b> 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>두두두두— 구조 헬리콥터가 전망대 위에 도착했어요! <i>“지층, 혼합물, 각도, 화석, 거울, 화산까지 척척! 최고의 꼬마 탐험가야!”</i></p>`,
  titles: ['🏆 전설의 화산 탐험가', '🧭 베테랑 탐험 대원', '🎒 씩씩한 탐험 대원', '⛑️ 구조받은 꼬마 탐험가'],
  sparkles: true,
  items: {
    torch: { n: '헤드랜턴', e: '🔦', d: '골라 두면 앞을 환하게 비춰요.' },
    magnet: { n: '자석', e: '🧲', d: '쇠붙이를 끌어당겨요.' },
    stick: { n: '긴 막대', e: '🦯', d: '손이 닿지 않는 곳에 쓸 수 있어요.' },
    magrod: { n: '자석 막대', e: '🧲', d: '긴 막대 끝에 자석을 달았어요!' },
    key: { n: '쇠 열쇠', e: '🔑', d: '동굴로 가는 문 열쇠예요.' },
    gem1: { n: '빨간 보석', e: '🔴', d: '뒷면에 숫자 <b>6</b>이 새겨져 있어요.' },
    brush: { n: '붓', e: '🖌️', d: '흙먼지를 살살 털 수 있어요.' },
    gem2: { n: '초록 보석', e: '🟢', d: '뒷면에 숫자 <b>2</b>가 새겨져 있어요.' },
    battery: { n: '건전지', e: '🔋', d: '무전기에 넣을 수 있어요.' },
    gem3: { n: '파란 보석', e: '🔵', d: '뒷면에 숫자 <b>9</b>가 새겨져 있어요.' },
  },
  combos: [['magnet', 'stick', 'magrod', '막대 끝에 자석을 묶었어요!']],
  rooms: [room1, room2, room3],
};
