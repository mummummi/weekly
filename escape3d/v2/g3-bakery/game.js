/* 3학년 「마법 과자 공방 대소동」 — 방 3개
   반죽 주방(자석의 이용·곱셈·시각) → 과자 창고(무게·그림그래프·분수) → 진열 가게(동물의 한살이·메타 계산대) */
import { wallTex, woodTex, makeDoor, openDoor } from '../engine/kit.js';

function tileTex(ctex, a, b) { return ctex(256, 256, (g, w) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); } }, [5, 5]); }
function pendants(c, H, spots) { const { THREE, MD, at, cyl, M } = c; for (const [x, z] of spots) { let p = MD('pendant'); if (!p) { p = new THREE.Group(); p.add(at(cyl(.25, .35, .2, M(0xff8fb1)), 0, 0, 0)); } p.position.set(x, H - 1.0, z); c.scene.add(p); const L = new THREE.PointLight(0xfff1d0, 7, 7, 2); L.position.set(x, H - 1.3, z); c.scene.add(L); } }
const BUTTERFLY = [['egg', '알', '🥚'], ['larva', '애벌레', '🐛'], ['pupa', '번데기', '🫘'], ['adult', '어른벌레(나비)', '🦋']];

/* ---------- 방 1 : 반죽 주방 ---------- */
const HW1 = 4.2, HD1 = 3.6, H1 = 3.2;
const room1 = {
  id: 'kitchen', name: '반죽 주방', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 2.3, yaw: 0 }, backStart: { x: 0, z: -HD1 + 1.4, yaw: Math.PI }, bg: 0xfde2ec, exposure: 1.05,
  models: ['oven', 'fridge', 'counter', 'pendant', 'door'],
  intro: '🧁 <b>반죽 주방</b><br>마법 쿠키를 구워야 문이 열린대요! 재료부터 모아 볼까요?',
  hints: ['냉장고 자석 자물쇠는 <b>자석에 붙는 물건</b>만 골라요. 냉장고 안에서 달걀을 꺼내요.', '조리대의 밀가루와 냉장고의 달걀을 소지품에서 차례로 누르면 <b>반죽</b>이 돼요. 반죽을 골라 오븐에 쓰세요.', '자석에 붙는 것: 클립·철 못·철 숟가락. 오븐: 2시 40분 + 40분 = 3시 20분 → <b>320</b>. 쿠키 통: 6 × 8 = <b>48</b>.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: tileTex(ctex, '#fff5f8', '#ffd6e3'), wall: wallTex(ctex, rnd, '#ffe0ec', '#ffc9dc', '#9fe0cf'), ceil: 0xfff7fa });
    scene.add(new THREE.HemisphereLight(0xffffff, 0xffc9dc, 1.0)); scene.add(new THREE.AmbientLight(0xffe6ef, .35)); pendants(c, H1, [[-1.5, 0], [1.5, 0]]);
    const door = makeDoor(c, 1.8, -HD1 + .06, 1.8, 0, false); obj('door', door.d, [1.8, -HD1 + 1.1], '쿠키 열쇠 문');
    let oven = MD('oven'), glass = null; if (oven) glass = byName(oven, 'oven_glass'); else { oven = new THREE.Group(); oven.add(at(box(1.2, 1.4, .7, M(0xff8fb1)), 0, .7, 0)); glass = at(box(.7, .4, .02, M(0x332222, { e: 0xff7a1a, ei: .1 })), 0, .7, .36); oven.add(glass); }
    faceTo(oven, -1.4, -HD1 + .45, -1.4, 0); scene.add(oven); obj('oven', oven, [-1.4, -HD1 + 1.5], '마법 오븐'); col(-1.4, -HD1 + .45, .75);
    let fr = MD('fridge'), fkey = null; if (fr) fkey = byName(fr, 'fridge_key'); else { fr = new THREE.Group(); fr.add(at(box(.9, 1.9, .7, M(0xb2ebf2)), 0, .95, 0)); }
    faceTo(fr, HW1 - .5, .4, 0, .4); scene.add(fr); obj('fridge', fr, [HW1 - 1.5, .4], '자석 자물쇠 냉장고'); col(HW1 - .5, .4, .6);
    let ct = MD('counter'), jar = null; if (ct) jar = byName(ct, 'cookie_jar'); else { ct = new THREE.Group(); ct.add(at(box(1.8, .9, .7, M(0xc58b5a)), 0, .45, 0)); }
    const flour = new THREE.Group(); flour.add(at(box(.3, .4, .2, M(0xfafafa)), 0, 0, 0)); flour.add(at(box(.2, .1, .21, M(0x8d6e63)), 0, .05, 0)); flour.position.set(.6, 1.15, 0); ct.add(flour);
    faceTo(ct, -HW1 + .45, .6, 0, .6); scene.add(ct); obj('counter', ct, [-HW1 + 1.5, .6], '조리대', 1.8); col(-HW1 + .45, 0, .5); col(-HW1 + .45, 1.2, .5);
    return { door, glass, fkey, flour };
  },
  objects: {
    counter(a) {
      if (!a.flag('flour')) { a.setFlag('flour'); a.toast('조리대에서 <b>밀가루</b> 한 봉지를 챙겼어요! 옆에 잠긴 <b>쿠키 통</b>도 있어요.', 2800); setTimeout(() => a.give('flour', '반죽에 꼭 필요해요.'), 300); return; }
      if (a.flag('jar')) return a.toast('쿠키 통은 비어 있어요.');
      a.lock({ type: 'number', title: '🍪 쿠키 통', intro: '쿠키 통 뚜껑에 숫자 자물쇠가 있어요.<div class="paper">통 안 쿠키는 <b>한 줄에 8개씩, 6줄</b>이에요. 쿠키는 모두 몇 개일까요?</div>', placeholder: '숫자', max: 3, answer: '48', wrong: v => (String(v).trim() === '14' ? '14는 6과 8을 더한 수예요. 몇 개씩 몇 줄이면 곱셈!' : null),
        ok: '뚜껑이 열렸어요! 쿠키 사이에 막대사탕이 있어요.', onSolve: () => { a.setFlag('jar'); a.give('candy1', '막대에 숫자가 적혀 있어요.'); } });
    },
    fridge(a) {
      if (a.flag('fridge')) return a.toast('냉장고 안이 시원해요.');
      a.lock({ type: 'pick', title: '🧲 자석 자물쇠 냉장고', intro: '냉장고 문에 자석판이 붙어 있어요.<div class="paper">“<b>자석에 붙는 물건</b>만 모두 골라 붙이면 문이 열린다.”</div>', items: [['clip', '철 클립', '📎'], ['rubber', '고무줄', '➰'], ['nail', '철 못', '🔩'], ['chop', '나무젓가락', '🥢'], ['spoon', '철 숟가락', '🥄'], ['cup', '유리컵', '🥛']].map(([k, n, e]) => ({ k, n, e })), need: ['clip', 'nail', 'spoon'],
        ok: '냉장고 문이 열렸어요! 신선한 달걀이 있어요.', onSolve: () => { a.setFlag('fridge'); a.give('egg', '반죽에 넣을 수 있어요.'); } });
    },
    oven(a, sel) {
      if (a.flag('oven')) return a.toast('오븐에서 고소한 냄새가 나요.');
      if (!a.flag('dough')) { if (sel === 'dough') { a.take('dough'); a.setFlag('dough'); a.toast('🥣 반죽을 오븐에 넣었어요! 이제 시간을 맞춰요.', 2400); return; } if (sel === 'flour' || sel === 'egg') return a.toast('밀가루나 달걀만 넣으면 안 돼요. 둘을 섞어 <b>반죽</b>을 만들어요!', 2600); return a.look('🔥 마법 오븐', '<p>오븐이 비어 있어요. 쿠키 <b>반죽</b>을 넣어야 해요.</p>'); }
      a.lock({ type: 'number', title: '⏰ 오븐 시계', intro: '<div class="paper">지금 시각은 <b>2시 40분</b>이에요. 마법 쿠키는 <b>40분</b> 동안 구워야 해요.</div><p>쿠키가 다 구워지는 시각을 맞추세요. (예: 4시 05분 → 405)</p>', placeholder: '세 자리 숫자', max: 4, answer: ['320'], wrong: v => (String(v).trim() === '280' ? '2시 80분은 없어요! 60분은 1시간이에요.' : null),
        ok: '띵! 쿠키가 다 구워졌어요. 쿠키 모양 열쇠가 나왔어요!', onSolve: () => { a.setFlag('oven'); a.give('cookiekey', '문 열쇠 구멍에 딱 맞을 것 같아요.'); } });
    },
    door(a, sel) {
      if (a.flag('door1')) return a.next();
      if (sel !== 'cookiekey') return a.toast(a.has('cookiekey') ? '🍪 쿠키 열쇠를 소지품에서 골라 문을 눌러요!' : '문에 <b>쿠키 모양</b> 열쇠 구멍이 있어요.', 2400);
      a.take('cookiekey'); a.setFlag('door1'); a.good(); a.toast('딸깍! 쿠키 열쇠로 문이 열렸어요!'); setTimeout(() => a.next(), 1200);
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); r.flour.visible = !a.flag('flour'); if (r.glass && r.glass.material) r.glass.material.emissiveIntensity = a.flag('dough') && !a.flag('oven') ? 1 + Math.sin(tt * 4) * .4 : .1; if (r.fkey) r.fkey.visible = !a.flag('fridge'); if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 과자 창고 ---------- */
const HW2 = 4.2, HD2 = 3.6, H2 = 3.0;
const GRAPH = [['딸기 사탕', 3, 2], ['포도 사탕', 2, 5], ['레몬 사탕', 1, 8], ['박하 사탕', 3, 4]];
const graphHtml = () => `<div class="paper"><b>창고 사탕 그림그래프</b> <small>(🍬큰 사탕 = 10개, 🍬작은 사탕 = 1개)</small><br>${GRAPH.map(([n, t, o]) => `${n} : <span style="font-size:22px">${'🍬'.repeat(t)}</span><span style="font-size:13px">${'🍬'.repeat(o)}</span>`).join('<br>')}</div>`;
const room2 = {
  id: 'store', name: '과자 창고', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, backStart: { x: -1.8, z: -HD2 + 1.4, yaw: Math.PI }, bg: 0xe8f5e9, exposure: 1.05,
  models: ['candyshelf', 'caketable', 'balance', 'gumball', 'pendant', 'door'],
  intro: '🍬 <b>과자 창고</b><br>사탕과 케이크가 가득해요! 창고 문 비밀번호는 사탕 선반에 숨어 있대요.',
  hints: ['저울 문제를 풀면 동전이 나와요. 동전을 골라 뽑기 기계에 쓰세요.', '사탕 선반의 그림그래프에서 큰 사탕은 10개, 작은 사탕은 1개예요. 창고 문은 <b>가장 많은 사탕의 수</b>예요.', '저울: 1 kg 300 g + 700 g = 2 kg = <b>2000</b> g. 사탕: 딸기 32, 포도 25, 레몬 18, 박하 34 → 문 <b>34</b>. 케이크: 8조각 중 3조각 먹으면 남은 것은 5/8.'],
  build(c) {
    const { THREE, scene, M, box, cyl, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: tileTex(ctex, '#f1f8e9', '#c8e6c9'), wall: wallTex(ctex, rnd, '#e0f7fa', '#b2ebf2', '#ff8fb1'), ceil: 0xf5fffa });
    scene.add(new THREE.HemisphereLight(0xffffff, 0xc8e6c9, 1.0)); scene.add(new THREE.AmbientLight(0xe0f7fa, .3)); pendants(c, H2, [[-1.4, 0], [1.6, .4]]);
    const door = makeDoor(c, -1.8, -HD2 + .06, -1.8, 0, false); obj('door', door.d, [-1.8, -HD2 + 1.1], '창고 문');
    const back = makeDoor(c, 0, HD2 - .06, 0, 0, true); obj('back', back.d, [0, HD2 - 1.1], '주방으로 돌아가기');
    let cs = MD('candyshelf'); if (!cs) { cs = new THREE.Group(); cs.add(at(box(1.8, 2.0, .45, M(0xff8fb1)), 0, 1.0, 0)); }
    faceTo(cs, HW2 - .3, -.6, 0, -.6); scene.add(cs); obj('candy', cs, [HW2 - 1.3, -.6], '사탕 선반', 1.8); col(HW2 - .3, -1.3, .5); col(HW2 - .3, .1, .5);
    let ck = MD('caketable'); if (!ck) { ck = new THREE.Group(); ck.add(at(box(1.0, .8, 1.0, M(0xffffff)), 0, .4, 0)); ck.add(at(cyl(.3, .3, .3, M(0xffc1d6)), 0, .95, 0)); }
    ck.position.set(-1.2, 0, .4); scene.add(ck); obj('cake', ck, [-.2, .9], '케이크 탁자', 1.7); col(-1.2, .4, .7);
    let bl = MD('balance'), beam = null; if (bl) beam = byName(bl, 'bal_beam'); else { bl = new THREE.Group(); bl.add(at(cyl(.05, .04, 1.25, M(0xc9953e)), 0, .66, 0)); }
    const st = at(box(.9, .6, .5, M(0xffffff)), 0, .3, 0); const bg = new THREE.Group(); bg.add(st); bl.position.y = .6; bg.add(bl);
    faceTo(bg, -HW2 + .6, -1.6, 0, -1.6); scene.add(bg); obj('balance', bg, [-HW2 + 1.6, -1.6], '과자 저울', 1.7); col(-HW2 + .6, -1.6, .55);
    let gb = MD('gumball'); if (!gb) { gb = new THREE.Group(); gb.add(at(box(.4, .9, .4, M(0xe53935)), 0, .45, 0)); }
    faceTo(gb, HW2 - .7, HD2 - .7, 0, 0); scene.add(gb); obj('gumball', gb, [HW2 - 1.5, HD2 - 1.5], '사탕 뽑기 기계', 1.6); col(HW2 - .7, HD2 - .7, .35);
    return { door, back, beam };
  },
  objects: {
    back(a) { a.back(); },
    candy(a) { a.look('🍬 사탕 선반', graphHtml() + '<p class="small">선반 맨 아래에 “창고 문 = <b>가장 많은 사탕</b>의 개수”라는 쪽지가 있어요.</p>', 'graph'); },
    balance(a) {
      if (a.flag('balance')) return a.toast('저울이 반듯해요.');
      a.lock({ type: 'number', title: '⚖️ 과자 저울', intro: '<div class="paper">저울 왼쪽 접시에 <b>1 kg 300 g</b> 밀가루, 오른쪽 접시에 <b>700 g</b> 설탕이 있어요.<br>“두 접시를 합한 무게를 <b>g 단위</b>로 쓰면 서랍이 열린다.”</div>', placeholder: '몇 g?', max: 5, answer: ['2000'], wrong: v => (String(v).trim() === '1000' ? '1 kg 300 g은 1300 g이에요!' : null),
        ok: '저울 서랍이 열리고 동전이 굴러 나왔어요!', onSolve: () => { a.setFlag('balance'); a.give('coin', '뽑기 기계에 넣을 수 있어요.'); } });
    },
    gumball(a, sel) {
      if (a.flag('gumball')) return a.toast('뽑기 기계 안 사탕이 알록달록해요.');
      if (sel !== 'coin') return a.toast('사탕 뽑기 기계예요. <b>동전</b>을 넣어야 돌릴 수 있어요.', 2200);
      a.take('coin'); a.setFlag('gumball'); a.good(); a.toast('동전을 넣고 손잡이를 드르륵 돌렸어요!', 1800); setTimeout(() => a.give('candy2', '포장지에 숫자가 적혀 있어요.'), 900);
    },
    cake(a) {
      if (a.flag('cake')) return a.toast('맛있어 보이는 케이크예요.');
      a.lock({ type: 'quiz', title: '🎂 케이크 탁자', intro: '케이크가 <b>똑같이 8조각</b>으로 나뉘어 있는데 <b>3조각</b>을 누가 먹었어요!', qs: [['남은 케이크는 전체의 얼마일까요?', ['3/8', '5/8', '3/5'], 1], ['남은 케이크와 먹은 케이크 중 더 많은 것은?', ['남은 케이크', '먹은 케이크', '똑같다'], 0]],
        ok: '케이크 접시 밑에서 초콜릿이 나왔어요!', onSolve: () => { a.setFlag('cake'); a.give('candy3', '포장지에 숫자가 적혀 있어요.'); } });
    },
    door(a) {
      if (a.flag('door2')) return a.next();
      a.lock({ type: 'number', title: '🚪 창고 문', intro: '두 자리 숫자 자물쇠예요.', placeholder: '숫자', max: 3, answer: '34', wrong: v => (['32', '25', '18'].includes(String(v).trim()) ? '그 사탕이 가장 많을까요? 다른 사탕도 세어 봐요!' : null), ok: '문이 열렸어요! 진열 가게로!', onSolve: () => { a.setFlag('door2'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); if (r.beam) r.beam.rotation.z = a.flag('balance') ? 0 : .12 + Math.sin(tt) * .03; if (a.flag('door2')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

/* ---------- 방 3 : 진열 가게 ---------- */
const HW3 = 4.4, HD3 = 3.8, H3 = 3.2;
const room3 = {
  id: 'shop', name: '진열 가게', bounds: { type: 'rect', hw: HW3, hd: HD3 }, start: { x: 0, z: HD3 - 1.3, yaw: 0 }, bg: 0xfff3e0, exposure: 1.05,
  models: ['showcase', 'register', 'counter', 'pendant', 'door'],
  decoys: ['shelf'],
  intro: '🏪 <b>진열 가게</b><br>마지막 방이에요! 계산대에서 가게 열쇠를 꺼내 밖으로 나가요.',
  hints: ['나비 진열장은 배추흰나비가 자라는 순서대로 눌러요. 알에서 시작해요.', '계산대 화면의 그림 순서대로 사탕에 적힌 숫자를 넣어요. 소지품의 사탕을 눌러 숫자를 확인하세요.', '나비: 알 → 애벌레 → 번데기 → 어른벌레. 계산대: 🍬 🍫 🍭 → <b>714</b>. 나온 가게 열쇠를 골라 큰 문에 써요.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW3, hd: HD3, h: H3, floor: woodTex(ctex, rnd, 34), wall: wallTex(ctex, rnd, '#fff3e0', '#ffe0b2', '#ff8fb1'), ceil: 0xfffaf2 });
    scene.add(new THREE.HemisphereLight(0xffffff, 0xffe0b2, 1.0)); scene.add(new THREE.AmbientLight(0xfff3e0, .3)); pendants(c, H3, [[-1.6, -.4], [1.6, -.4]]);
    const door = makeDoor(c, 0, -HD3 + .06, 0, 0, false); obj('door', door.d, [0, -HD3 + 1.1], '가게 큰 문');
    const back = makeDoor(c, 0, HD3 - .06, 0, 0, true); obj('back', back.d, [0, HD3 - 1.1], '창고로 돌아가기');
    let sc = MD('showcase'), lockM = null, doors = null; if (sc) { lockM = byName(sc, 'case_lock'); doors = byName(sc, 'case_doors'); } else { sc = new THREE.Group(); sc.add(at(box(1.6, 1.6, .5, M(0xffffff, { t: true, op: .6 })), 0, .8, 0)); }
    faceTo(sc, HW3 - .3, .4, 0, .4); scene.add(sc); obj('show', sc, [HW3 - 1.3, .4], '나비 진열장', 1.8); col(HW3 - .3, -.3, .45); col(HW3 - .3, 1.1, .45);
    let rg = MD('register'), drawer = null, screen = null; if (rg) { drawer = byName(rg, 'reg_drawer'); screen = byName(rg, 'reg_screen'); } else { rg = new THREE.Group(); rg.add(at(box(1.6, 1.0, .7, M(0xc58b5a)), 0, .5, 0)); }
    const plate = ctex(256, 64, (g, w, h) => { g.fillStyle = '#10251a'; g.fillRect(0, 0, w, h); g.font = '42px sans-serif'; g.textAlign = 'center'; g.fillText('🍬🍫🍭', w / 2, 48); });
    rg.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.42, .1), M(0xffffff, { map: plate, e: 0x113322, ei: .3 })), 0, 1.62, .1));
    faceTo(rg, -2.2, -1.4, 0, 0); scene.add(rg); obj('register', rg, [-1.5, -.6], '계산대', 1.8); col(-2.2, -1.4, .85);
    let ct = MD('counter'); if (!ct) { ct = new THREE.Group(); ct.add(at(box(1.8, .9, .7, M(0xc58b5a)), 0, .45, 0)); }
    faceTo(ct, -HW3 + .45, 1.6, 0, 1.6); scene.add(ct); obj('shelf', ct, [-HW3 + 1.5, 1.6], '빵 진열대', 1.6); col(-HW3 + .45, 1.0, .5); col(-HW3 + .45, 2.2, .5);
    return { door, back, lockM, doors, drawer, dz: drawer ? drawer.position.z : 0, screen };
  },
  objects: {
    back(a) { a.back(); },
    shelf(a) { a.toast('갓 구운 빵들이 진열되어 있어요. 냠냠, 하지만 단서는 없어요.'); },
    show(a) {
      if (a.flag('show')) return a.toast('진열장 속 나비 장식이 반짝여요.');
      a.lock({ type: 'order', title: '🦋 나비 진열장', intro: '<div class="paper">“배추흰나비가 <b>자라는 순서대로</b> 단추를 누르면 진열장이 열린다.”</div>', items: BUTTERFLY.map(([k, n, e]) => ({ k, n, e })), order: BUTTERFLY.map(b => b[0]),
        ok: '진열장이 열렸어요! 계산대 사용법 쪽지가 있어요.', onSolve: () => { a.setFlag('show'); setTimeout(() => a.look('📝 계산대 쪽지', '<div class="paper">“계산대 화면의 그림 순서대로, 사탕에 적힌 숫자를 누르면 서랍이 열려요. 가게 열쇠는 서랍 안에 있어요!”</div>', 'regnote'), 1300); } });
    },
    register(a) {
      if (a.flag('register')) return a.toast('계산대 서랍이 열려 있어요.');
      if (!a.flag('show')) return a.look('🧾 계산대', '<p>계산대 화면에 사탕 그림 세 개가 떠 있어요. 어떻게 쓰는지 모르겠어요.</p><p class="small">가게 어딘가에 사용법 쪽지가 있을 거예요.</p>');
      const n = ['candy1', 'candy2', 'candy3'].filter(a.has).length;
      a.lock({ type: 'number', title: '🧾 계산대', intro: `<div class="paper" style="text-align:center;font-size:32px">🍬 🍫 🍭</div><p class="small">가진 사탕 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '714',
        ok: '띠링! 서랍이 열리고 가게 열쇠가 나왔어요!', onSolve: () => { a.setFlag('register'); a.give('shopkey', '가게 큰 문 열쇠예요!'); } });
    },
    door(a, sel) {
      if (a.flag('exit')) return;
      if (sel !== 'shopkey') return a.toast(a.has('shopkey') ? '🗝️ 가게 열쇠를 골라 문을 눌러요!' : '가게 큰 문이 잠겨 있어요. 열쇠가 필요해요.', 2400);
      a.take('shopkey'); a.setFlag('exit'); a.good(); a.toast('딸랑! 가게 문이 열렸어요!', 1600); a.win();
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(2); if (a.flag('show')) { if (r.lockM) r.lockM.visible = false; if (r.doors) r.doors.visible = false; } if (a.flag('register') && r.drawer) r.drawer.position.z = Math.min(r.dz + .3, r.drawer.position.z + dt); if (r.screen && r.screen.material) r.screen.material.emissiveIntensity = a.flag('register') ? 2 : .5; if (a.flag('exit')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

export default {
  id: 'g3-bakery-3d', title: '마법 과자 공방 대소동', emoji: '🧁', subtitle: '3학년 · 수학 · 과학', grade: 3, homeUrl: '../../',
  theme: { gold: '#ff7aa8', night: '#3a1d2b', panel: 'rgba(70,30,52,.9)', box1: '#4a2538', box2: '#331827', line: 'rgba(255,143,177,.45)', btnink: '#3a0d22', btnshadow: '#c2457a' },
  story: `<p>파티시에 할머니의 마법 과자 공방에 갇혔어요! <b>반죽 주방 → 과자 창고 → 진열 가게</b>를 차례로 지나 밖으로 나가요.</p><p>찾은 물건은 아래 소지품에 모여요. <b>골라서 쓰거나, 두 개를 차례로 눌러 합칠 수</b> 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>딸랑! 문밖에서 할머니가 쿠키 바구니를 들고 기다리고 있어요. <i>“자석, 곱셈, 시각, 무게, 그래프, 분수, 나비까지! 꼬마 파티시에 합격!”</i></p>`,
  titles: ['🏆 전설의 파티시에', '👩‍🍳 수석 제빵사', '🧁 꼬마 제빵사', '🍪 쿠키 맛보기 담당'],
  sparkles: true,
  items: {
    flour: { n: '밀가루', e: '🌾', d: '반죽에 꼭 필요해요.' },
    egg: { n: '달걀', e: '🥚', d: '반죽에 넣을 수 있어요.' },
    dough: { n: '쿠키 반죽', e: '🥣', d: '오븐에 넣어 구울 수 있어요.' },
    cookiekey: { n: '쿠키 열쇠', e: '🍪', d: '쿠키 모양 열쇠예요.' },
    candy1: { n: '막대사탕', e: '🍭', d: '막대에 숫자 <b>4</b>가 적혀 있어요.' },
    coin: { n: '동전', e: '🪙', d: '뽑기 기계에 넣을 수 있어요.' },
    candy2: { n: '알사탕', e: '🍬', d: '포장지에 숫자 <b>7</b>이 적혀 있어요.' },
    candy3: { n: '초콜릿', e: '🍫', d: '포장지에 숫자 <b>1</b>이 적혀 있어요.' },
    shopkey: { n: '가게 열쇠', e: '🗝️', d: '가게 큰 문 열쇠예요!' },
  },
  combos: [['flour', 'egg', 'dough', '밀가루와 달걀을 섞어 쿠키 반죽을 만들었어요!']],
  rooms: [room1, room2, room3],
};
