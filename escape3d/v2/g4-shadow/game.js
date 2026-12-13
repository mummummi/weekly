/* 4학년 「그림자 인형 극장」 — 방 3개
   분장실(규칙 찾기·도형 돌리기·막대그래프) → 그림자 무대(그림자가 생기는 물체·그림자 크기) → 관객석(규칙 찾기·소수의 덧셈·메타 표 조각) */
import { wallTex, woodTex, makeDoor, openDoor, lampAt } from '../engine/kit.js';

function pendants(c, H, spots, col = 0xffe0b2) { const { THREE, MD, at, cyl, M } = c; for (const [x, z] of spots) { let p = MD('pendant'); if (!p) { p = new THREE.Group(); p.add(at(cyl(.25, .35, .2, M(0x5d4037)), 0, 0, 0)); } p.position.set(x, H - 1.0, z); c.scene.add(p); const L = new THREE.PointLight(col, 7, 7, 2); L.position.set(x, H - 1.3, z); c.scene.add(L); } }
const barSvg = () => { const D = [['월', 120], ['화', 150], ['수', 90], ['목', 130], ['금', 110]]; return `<svg viewBox="0 0 260 150" style="width:100%;max-width:340px;display:block;margin:6px auto;background:#fffdf5;border-radius:10px"><text x="130" y="16" text-anchor="middle" font-size="12" font-family="Jua" fill="#5d4037">요일별 관객 수 (눈금 한 칸 = 10명)</text>${[0, 50, 100, 150].map(v => `<line x1="34" x2="250" y1="${130 - v * .7}" y2="${130 - v * .7}" stroke="#d7ccc8"/><text x="30" y="${134 - v * .7}" text-anchor="end" font-size="9" fill="#6d4c41">${v}</text>`).join('')}${D.map(([d, v], i) => `<rect x="${48 + i * 40}" y="${130 - v * .7}" width="22" height="${v * .7}" fill="#ff8a65"/><text x="${59 + i * 40}" y="144" text-anchor="middle" font-size="11" font-family="Jua" fill="#5d4037">${d}</text>`).join('')}</svg>`; };
const shapeSvg = (rot, flip) => `<svg viewBox="0 0 60 60" style="width:56px"><g transform="translate(30 30) rotate(${rot}) scale(${flip ? -1 : 1} 1) translate(-30 -30)"><path d="M12 12 H40 V24 H24 V48 H12 Z" fill="#7e57c2"/><circle cx="36" cy="18" r="3" fill="#fff"/></g></svg>`;

/* ---------- 방 1 : 분장실 ---------- */
const HW1 = 4.2, HD1 = 3.6, H1 = 3.2;
const room1 = {
  id: 'dressing', name: '분장실', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 2.3, yaw: 0 }, backStart: { x: 1.6, z: -HD1 + 1.4, yaw: Math.PI }, bg: 0x241418, exposure: 1.15,
  models: ['costumerack', 'mirrorstand', 'chest', 'lamp', 'door'],
  intro: '🎭 <b>분장실</b><br>곧 그림자 인형극이 시작되는데 인형이 망가지고 문이 잠겼어요! 인형을 고치고 무대로 가요.',
  hints: ['의상 걸이의 번호표는 일정하게 커져요. 다음 번호를 넣으면 손전등이 나와요. 손전등을 골라 어두운 소품 상자를 비춰요.', '거울 앞 퍼즐은 도형을 돌린 모양을 골라요. 인형 머리와 몸을 소지품에서 차례로 눌러 합쳐요. 문 비밀번호는 벽 포스터 막대그래프에 있어요.', '번호표 3, 7, 11, 15 → <b>19</b>. 돌리기 퍼즐은 ‘시계 방향 90°’ 모양. 관객이 가장 많은 날은 화요일 <b>150</b>명.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: woodTex(ctex, rnd, 14), wall: wallTex(ctex, rnd, '#5d2a3a', '#3e1b27', '#8d6e63'), ceil: 0x2a1418 });
    scene.add(new THREE.HemisphereLight(0xffd8c0, 0x2a1418, .75)); scene.add(new THREE.AmbientLight(0x50303a, .3)); pendants(c, H1, [[-1.2, 0], [1.4, .4]]);
    const door = makeDoor(c, 1.6, -HD1 + .06, 1.6, 0, false); obj('door', door.d, [1.6, -HD1 + 1.1], '무대로 가는 문');
    const poster = new THREE.Group(); const pt = ctex(512, 300, (g, w, h) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, h); g.fillStyle = '#5d4037'; g.font = '30px Jua, sans-serif'; g.fillText('요일별 관객 수', 150, 40); const D = [120, 150, 90, 130, 110]; D.forEach((v, i) => { g.fillStyle = '#ff8a65'; g.fillRect(70 + i * 85, 270 - v * 1.4, 50, v * 1.4); g.fillStyle = '#5d4037'; g.font = '22px Jua'; g.fillText('월화수목금'[i], 85 + i * 85, 295); }); });
    poster.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.2, .7), M(0xffffff, { map: pt })), 0, 1.8, 0)); poster.position.set(-1.2, 0, -HD1 + .03); scene.add(poster); obj('poster', poster, [-1.2, -HD1 + 1.3], '관객 수 포스터', 1.8);
    let rk = MD('costumerack'); if (!rk) { rk = new THREE.Group(); rk.add(at(box(1.6, 1.0, .2, M(0x8e24aa)), 0, 1.1, 0)); }
    faceTo(rk, -HW1 + .5, .6, 0, .6); scene.add(rk); obj('rack', rk, [-HW1 + 1.5, .6], '의상 걸이', 1.8); col(-HW1 + .5, -.2, .3); col(-HW1 + .5, 1.4, .3);
    let mr = MD('mirrorstand'); if (!mr) { mr = new THREE.Group(); mr.add(at(box(.8, 1.0, .06, M(0xdfe9f3, { m: 1, r: .05 })), 0, 1.15, 0)); }
    const bulbs = new THREE.Group(); for (let i = 0; i < 5; i++) bulbs.add(at(c.sph(.04, M(0xfff59d, { e: 0xffee58, ei: 1.5 }), 10), -.36 + i * .18, 1.7, .05)); mr.add(bulbs);
    faceTo(mr, HW1 - .5, -.8, 0, -.8); scene.add(mr); obj('mirror', mr, [HW1 - 1.5, -.8], '분장 거울'); col(HW1 - .5, -.8, .45);
    let ch = MD('chest'), lid = null; if (ch) lid = c.byName(ch, 'chest_lid'); else { ch = new THREE.Group(); ch.add(at(box(1.0, .5, .6, M(0x6b3d22)), 0, .25, 0)); }
    faceTo(ch, HW1 - .8, HD1 - .7, 0, 0); scene.add(ch); obj('chest', ch, [HW1 - 1.6, HD1 - 1.5], '어두운 소품 상자', 1.7); col(HW1 - .8, HD1 - .7, .6);
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .55, depthWrite: false })); shade.rotation.x = -Math.PI / 2; shade.position.set(HW1 - 1.1, .01, HD1 - 1.1); scene.add(shade);
    return { door, lid, lidX: lid ? lid.rotation.x : 0 };
  },
  objects: {
    poster(a) { a.look('📊 관객 수 포스터', barSvg(), 'bars'); },
    rack(a) {
      if (a.flag('rack')) return a.toast('알록달록한 인형극 의상이 걸려 있어요.');
      a.lock({ type: 'number', title: '👗 의상 걸이', intro: '<div class="paper">의상 번호표가 차례로 <b>3, 7, 11, 15, □</b> 이렇게 걸려 있어요. 마지막 의상의 번호는?</div>', placeholder: '번호', max: 3, answer: '19',
        ok: '마지막 의상 주머니에서 손전등이 나왔어요!', onSolve: () => { a.setFlag('rack'); a.give('torch', '어두운 곳을 비출 수 있어요.'); } });
    },
    mirror(a) {
      if (a.flag('mirror')) return a.toast('거울 속 내 얼굴이 반짝반짝 빛나요!');
      a.lock({ type: 'quiz', title: '🪞 분장 거울 퍼즐', intro: `<div class="paper" style="text-align:center">이 조각을 <b>시계 방향으로 90°</b> 돌리면 어떤 모양일까요?<br>${shapeSvg(0, false)}</div>`, qs: [['알맞은 모양을 고르세요.', [shapeSvg(90, false), shapeSvg(-90, false), shapeSvg(0, true)], 0]],
        ok: '거울 아래 서랍에서 인형 머리가 나왔어요!', onSolve: () => { a.setFlag('mirror'); a.give('head', '그림자 인형의 머리예요.'); } });
    },
    chest(a, sel) {
      if (a.flag('chest')) return a.toast('소품 상자는 비어 있어요.');
      if (sel !== 'torch') return a.toast('구석이 너무 어두워서 상자 안이 안 보여요.', 2000);
      a.setFlag('chest'); a.look('🔦 소품 상자 안', '<p>손전등으로 비추니 <b>인형 몸통</b>과 반쪽짜리 <b>공연 표</b>가 보여요!</p>'); setTimeout(() => a.give('body', '그림자 인형의 몸통이에요.'), 400); setTimeout(() => a.give('ticketA', '표 조각 뒷면에 숫자가 있어요.'), 1600);
    },
    door(a) {
      if (a.flag('door1')) return a.next();
      a.lock({ type: 'number', title: '🚪 무대로 가는 문', intro: '<div class="paper">“관객이 <b>가장 많았던 요일</b>의 관객 수를 입력하세요.”</div>', placeholder: '명', max: 4, answer: '150', wrong: v => (String(v).trim() === '15' ? '눈금 한 칸이 10명이에요!' : null), ok: '문이 열렸어요! 그림자 무대로!', onSolve: () => { a.setFlag('door1'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); if (a.flag('chest') && r.lid) r.lid.rotation.x = Math.max(r.lidX - 1.2, r.lid.rotation.x - dt * 2); if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 그림자 무대 ---------- */
const HW2 = 4.6, HD2 = 4.0, H2 = 3.6;
const room2 = {
  id: 'stage', name: '그림자 무대', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, backStart: { x: -2.4, z: -HD2 + 1.6, yaw: Math.PI }, bg: 0x0a0a12, exposure: 1.2,
  models: ['shadowscreen', 'spotlight', 'crates', 'door'],
  intro: '🔦 <b>그림자 무대</b><br>무대 조명이 꺼져 있어요. 조명을 켜고 그림자 인형극을 시작해요!',
  hints: ['소품 상자 퍼즐은 <b>빛이 통과하지 못해 그림자가 진하게 생기는</b> 물건을 모두 골라요. 나온 전구를 조명에 써요.', '분장실에서 고친 그림자 인형을 골라 막(스크린)에 쓰면 그림자극이 시작돼요. 그림자 화살표가 문 순서예요.', '그림자가 진한 물체: 나무판·종이 상자·책. 그림자를 크게 하려면 인형을 <b>빛에 가깝게</b>. 문: ⬅ ⬆ ➡ ⬆.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: woodTex(ctex, rnd, 10), wall: wallTex(ctex, rnd, '#1a1a2e', '#101020', '#3e2723'), ceil: 0x0a0a12 });
    scene.add(new THREE.HemisphereLight(0xb0b8d8, 0x302820, .75)); scene.add(new THREE.AmbientLight(0x505068, .35)); lampAt(c, HW2 - .5, HD2 - .5, 6);
    const door = makeDoor(c, -2.4, -HD2 + .06, -2.4, 0, false); obj('door', door.d, [-2.4, -HD2 + 1.1], '화살표 자물쇠 문');
    const back = makeDoor(c, 0, HD2 - .06, 0, 0, true); obj('back', back.d, [0, HD2 - 1.1], '분장실로 돌아가기');
    let sc = MD('shadowscreen'), cloth = null; if (sc) cloth = byName(sc, 'ss_cloth'); else { sc = new THREE.Group(); cloth = at(box(2.5, 1.6, .02, M(0xfff3e0)), 0, 1.45, 0); sc.add(cloth); }
    faceTo(sc, 1.0, -HD2 + .8, 1.0, 3); scene.add(sc); obj('screen', sc, [1.0, -HD2 + 2.3], '그림자 막', 2.0); col(1.0, -HD2 + .8, .3); col(-.3, -HD2 + .8, .3); col(2.3, -HD2 + .8, .3);
    const shapes = []; [[-.6, 0], [0, .3], [.6, 0]].forEach(([x, y], i) => { const s = new THREE.Mesh(new THREE.CircleGeometry(.22, 3 + i), new THREE.MeshBasicMaterial({ color: 0x1a1a1a })); s.position.set(1.0 + x, 1.55 + y, -HD2 + .78); s.visible = false; scene.add(s); shapes.push(s); });
    const arrowTex = ctex(256, 64, (g, w, h) => { g.fillStyle = '#1a1a1a'; g.font = '46px sans-serif'; g.textAlign = 'center'; g.fillText('⬅ ⬆ ➡ ⬆', w / 2, 50); }); const arrows = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .4), new THREE.MeshBasicMaterial({ map: arrowTex, transparent: true })); arrows.position.set(1.0, 1.0, -HD2 + .78); arrows.visible = false; scene.add(arrows);
    let sp = MD('spotlight'), lens = null; if (sp) lens = byName(sp, 'sp_lens'); else { sp = new THREE.Group(); sp.add(at(box(.3, 1.8, .3, M(0x212121)), 0, .9, 0)); lens = at(c.sph(.15, M(0xfffde7, { e: 0xfff59d, ei: .2 })), 0, 1.8, -.2); sp.add(lens); }
    faceTo(sp, 1.0, .9, 1.0, -HD2); scene.add(sp); obj('spot', sp, [1.9, 1.3], '무대 조명', 1.7); col(1.0, .9, .35);
    const beam = new THREE.SpotLight(0xfff3d0, 0, 9, .5, .4, 1); beam.position.set(1.0, 1.8, .7); beam.target.position.set(1.0, 1.4, -HD2); scene.add(beam); scene.add(beam.target);
    let pb = MD('crates'); if (!pb) { pb = new THREE.Group(); pb.add(at(box(.8, .8, .8, M(0x9c6b3a)), 0, .4, 0)); }
    faceTo(pb, -HW2 + .8, 1.4, 0, 1.4); scene.add(pb); obj('props', pb, [-HW2 + 1.9, 1.4], '소품 상자', 1.7); col(-HW2 + .8, 1.4, .8);
    lampAt(c, -HW2 + .5, -HD2 + .5, 4);
    return { door, back, shapes, arrows, beam, lens, cloth };
  },
  objects: {
    back(a) { a.back(); },
    props(a) {
      if (a.flag('props')) return a.toast('소품 상자에 여러 물건이 들어 있어요.');
      a.lock({ type: 'pick', title: '📦 소품 상자', intro: '<div class="paper">“빛을 비추었을 때 <b>그림자가 진하게 생기는</b> 물건만 모두 골라라.”</div>', items: [['wood', '나무판', '🪵'], ['glass', '유리컵', '🥛'], ['box', '종이 상자', '📦'], ['film', '투명 필름', '🎞️'], ['book', '책', '📕'], ['bottle', '투명 플라스틱병', '🧴']].map(([k, n, e]) => ({ k, n, e })), need: ['wood', 'box', 'book'],
        ok: '상자 밑바닥에서 무대 조명용 전구가 나왔어요!', onSolve: () => { a.setFlag('props'); a.give('bulb', '무대 조명에 끼울 수 있어요.'); } });
    },
    spot(a, sel) {
      if (a.flag('light')) return a.toast('무대 조명이 그림자 막을 환하게 비추고 있어요.');
      if (sel !== 'bulb') return a.toast('무대 조명에 <b>전구가 빠져</b> 있어요.', 2200);
      a.take('bulb'); a.setFlag('light'); a.good(); a.toast('💡 전구를 끼우자 조명이 켜지고 그림자 막이 환해졌어요!', 2600);
    },
    screen(a, sel) {
      if (a.flag('show')) return a.look('🎭 그림자극', '<div class="paper" style="text-align:center;font-size:30px;background:#fff3e0">⬅ ⬆ ➡ ⬆</div><p class="small">그림자 인형이 춤추며 화살표 모양을 만들었어요.</p>', 'arrows');
      if (!a.flag('light')) return a.toast('막이 어두워서 그림자가 생기지 않아요. 조명이 필요해요.', 2400);
      if (sel !== 'puppet') return a.toast('환한 그림자 막이에요. <b>그림자 인형</b>을 대 보면 어떨까요?', 2400);
      a.lock({ type: 'quiz', title: '🎭 그림자 인형극', intro: '인형을 막과 조명 사이에 대자 막에 그림자가 생겼어요! 관객석에서 소리쳐요. “그림자를 더 크게!”', qs: [['그림자를 <b>더 크게</b> 만들려면?', ['인형을 조명에 더 가깝게 한다', '인형을 막에 더 가깝게 한다', '조명을 끈다'], 0], ['그림자의 모양은 무엇과 닮았을까요?', ['조명의 모양', '물체(인형)의 모양', '막의 색깔'], 1]],
        ok: '그림자극 대성공! 그림자들이 화살표를 만들고, 표 조각이 떨어졌어요!', onSolve: () => { a.setFlag('show'); a.take('puppet'); a.give('ticketB', '표 조각 뒷면에 숫자가 있어요.'); setTimeout(() => a.look('🎭 그림자극', '<div class="paper" style="text-align:center;font-size:30px;background:#fff3e0">⬅ ⬆ ➡ ⬆</div>', 'arrows'), 1300); } });
    },
    door(a) {
      if (a.flag('door2')) return a.next();
      a.lock({ type: 'dir', title: '🚪 화살표 자물쇠 문', intro: '그림자극에서 본 순서대로 눌러요.', answer: ['left', 'up', 'right', 'up'], ok: '문이 열렸어요! 관객석으로!', onSolve: () => { a.setFlag('door2'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); const on = a.flag('light'); r.beam.intensity = on ? 30 : 0; if (r.lens && r.lens.material && r.lens.material.emissiveIntensity !== undefined) r.lens.material.emissiveIntensity = on ? 3 : .2; if (r.cloth && r.cloth.material && r.cloth.material.emissiveIntensity !== undefined) r.cloth.material.emissiveIntensity = on ? .9 : .1; r.shapes.forEach((s, i) => { s.visible = a.flag('show'); s.position.y = 1.55 + Math.sin(tt * 2 + i) * .1; s.rotation.z = Math.sin(tt + i) * .3; }); r.arrows.visible = a.flag('show'); if (a.flag('door2')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

/* ---------- 방 3 : 관객석 ---------- */
const HW3 = 4.6, HD3 = 4.4, H3 = 3.8;
const room3 = {
  id: 'hall', name: '관객석', bounds: { type: 'rect', hw: HW3, hd: HD3 }, start: { x: 0, z: HD3 - 1.3, yaw: 0 }, bg: 0x1a0d12, exposure: 1.15,
  models: ['theaterseats', 'reception', 'door', 'pendant'],
  decoys: ['seatsB'],
  intro: '🎟️ <b>관객석</b><br>마지막 방이에요! 표 조각 3개를 모아 극장 출구를 열어요.',
  hints: ['앞줄 좌석 번호판의 규칙을 찾아 빈 번호를 맞혀요. 매표소 문제는 소수의 덧셈이에요.', '표 조각 3개를 모으면 출구의 그림 순서대로 표 조각 숫자를 넣어요. 소지품을 눌러 숫자를 확인해요.', '좌석 2, 5, 8, 11 → <b>14</b>. 2.5 + 1.8 = <b>4.3</b>. 출구: 🟨 🟥 🟦 → <b>835</b>.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, col, obj } = c;
    const carpet = ctex(256, 256, (g, w) => { g.fillStyle = '#7b1f2a'; g.fillRect(0, 0, w, w); g.strokeStyle = '#a33a45'; g.lineWidth = 3; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(rnd(0, w), rnd(0, w), rnd(10, 30), 0, 7); g.stroke(); } }, [5, 5]);
    c.rectRoom({ hw: HW3, hd: HD3, h: H3, floor: carpet, wall: wallTex(ctex, rnd, '#4a1520', '#2e0c14', '#c9953e'), ceil: 0x1a0d12 });
    scene.add(new THREE.HemisphereLight(0xffd8c0, 0x200808, .7)); scene.add(new THREE.AmbientLight(0x502030, .3)); pendants(c, H3, [[-2, 0], [2, 0], [0, -2]], 0xffd090);
    const curtain = new THREE.Group(); for (let i = 0; i < 12; i++) curtain.add(at(box(.36, 3.2, .1, M(i % 2 ? 0xb71c1c : 0x9a1010, { r: .8 })), -2.0 + i * .36, 1.6, 0)); curtain.position.set(0, 0, -HD3 + .1); scene.add(curtain);
    const door = makeDoor(c, -HW3 + .06, -1.6, 0, -1.6, false); obj('door', door.d, [-HW3 + 1.1, -1.6], '극장 출구');
    const plate = ctex(256, 64, (g, w, h) => { g.fillStyle = '#2e0c14'; g.fillRect(0, 0, w, h); g.font = '42px sans-serif'; g.textAlign = 'center'; g.fillText('🟨🟥🟦', w / 2, 48); });
    door.d.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.6, .15), M(0xffffff, { map: plate, e: 0x331111, ei: .3 })), 0, 2.85, .04));
    const back = makeDoor(c, 0, HD3 - .06, 0, 0, true); obj('back', back.d, [0, HD3 - 1.1], '무대로 돌아가기');
    for (const [id, z] of [['seatsA', -1.0], ['seatsB', 1.0]]) { let st = MD('theaterseats'); if (!st) { st = new THREE.Group(); st.add(at(box(3.2, .8, .6, M(0xc62828)), 0, .4, 0)); } faceTo(st, .6, z, .6, -HD3); scene.add(st); obj(id, st, [.6, z + 1.0], id === 'seatsA' ? '앞줄 좌석 번호판' : '뒷줄 좌석', 1.8); col(-.6, z, .45); col(.6, z, .45); col(1.8, z, .45); }
    let bo = MD('reception'); if (!bo) { bo = new THREE.Group(); bo.add(at(box(1.6, 1.0, .6, M(0xc9953e)), 0, .5, 0)); }
    faceTo(bo, HW3 - .5, 2.2, 0, 2.2); scene.add(bo); obj('booth', bo, [HW3 - 1.5, 2.2], '매표소', 1.7); col(HW3 - .5, 1.6, .5); col(HW3 - .5, 2.8, .5);
    return { door, back, curtain };
  },
  objects: {
    back(a) { a.back(); },
    seatsB(a) { a.toast('뒷줄 좌석에는 팝콘 부스러기만 떨어져 있어요.'); },
    seatsA(a) {
      if (a.flag('seats')) return a.toast('앞줄 좌석 번호판이 반짝여요.');
      a.lock({ type: 'number', title: '💺 앞줄 좌석 번호판', intro: '<div class="paper">앞줄 좌석 번호가 <b>2, 5, 8, 11, □</b> 차례로 붙어 있는데 하나가 비었어요.</div>', placeholder: '번호', max: 3, answer: '14',
        ok: '빈 좌석 밑에서 표 조각이 나왔어요!', onSolve: () => { a.setFlag('seats'); a.give('ticketC', '표 조각 뒷면에 숫자가 있어요.'); } });
    },
    booth(a) {
      if (a.flag('booth')) return a.toast('매표소 아저씨 인형이 손을 흔들어요.');
      a.lock({ type: 'number', title: '🍿 매표소', intro: '<div class="paper">팝콘은 <b>2.5천 원</b>, 음료는 <b>1.8천 원</b>이에요. 둘 다 사면 모두 몇 천 원일까요?</div>', placeholder: '예: 3.6', max: 5, answer: ['4.3'], wrong: v => (String(v).trim() === '3.13' || String(v).trim() === '43' ? '소수점의 자리를 맞춰 더해 봐요!' : null),
        ok: '정답! 매표소에서 출구 사용법 쪽지를 줬어요.', onSolve: () => { a.setFlag('booth'); setTimeout(() => a.look('📝 매표소 쪽지', '<div class="paper">“출구 문 위 그림 순서대로, <b>표 조각 뒷면 숫자</b>를 넣으면 문이 열려요.”</div>', 'exitnote'), 1300); } });
    },
    door(a) {
      if (a.flag('exit')) return;
      const n = ['ticketA', 'ticketB', 'ticketC'].filter(a.has).length;
      a.lock({ type: 'number', title: '🚪 극장 출구', intro: `<div class="paper" style="text-align:center;font-size:32px">🟨 🟥 🟦</div><p class="small">가진 표 조각 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '835',
        ok: '출구가 열렸어요! 박수갈채 속에 극장을 나가요!', onSolve: () => { a.setFlag('exit'); setTimeout(() => a.win(), 800); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(2); r.curtain.children.forEach((p, i) => { p.rotation.y = Math.sin(tt * .8 + i) * .05; }); if (a.flag('exit')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

export default {
  id: 'g4-shadow-3d', title: '그림자 인형 극장', emoji: '🎭', subtitle: '4학년 · 과학 · 수학', grade: 4, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffb74d', night: '#1a0d12', panel: 'rgba(42,16,24,.9)', box1: '#3a1620', box2: '#260e15', line: 'rgba(255,183,77,.42)' },
  story: `<p>그림자 인형극 공연 날! 그런데 인형이 망가지고 극장 문이 모두 잠겼어요. <b>분장실 → 그림자 무대 → 관객석</b>을 지나 공연을 성공시키고 밖으로 나가요.</p><p>찾은 물건은 아래 소지품에 모여요. <b>골라서 쓰거나, 두 개를 차례로 눌러 합칠 수</b> 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>짝짝짝! 관객들이 일어나 박수를 쳐요. <i>“규칙 찾기, 도형 돌리기, 막대그래프, 그림자, 소수까지! 최고의 인형극 감독이야!”</i></p>`,
  titles: ['🏆 전설의 인형극 감독', '🎭 수석 인형술사', '🔦 꼬마 조명 감독', '🎟️ 맨 앞줄 관객'],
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
