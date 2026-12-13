/* 5학년 「날씨 연구소의 비밀」 — 방 3개
   관측실(습도·이슬과 구름·직육면체 부피) → 실험실(속력·소수의 곱셈·구름 만들기) → 옥상 기상대(바람·강수량·메타 기상 풍선) */
import { woodTex, wallTex, makeDoor, openDoor, lampAt, railing } from '../engine/kit.js';

function pendants(c, H, spots) { const { THREE, MD, at, cyl, M } = c; for (const [x, z] of spots) { let p = MD('pendant'); if (!p) { p = new THREE.Group(); p.add(at(cyl(.25, .35, .2, M(0x546e7a)), 0, 0, 0)); } p.position.set(x, H - 1.0, z); c.scene.add(p); const L = new THREE.PointLight(0xffffff, 7, 7, 2); L.position.set(x, H - 1.3, z); c.scene.add(L); } }
const humTable = `<table class="rec" style="background:#fff;color:#123;border-radius:8px"><thead><tr><th style="color:#123">건구 온도</th><th style="color:#123">차 1℃</th><th style="color:#123">차 2℃</th><th style="color:#123">차 3℃</th><th style="color:#123">차 4℃</th></tr></thead><tbody><tr><td>18℃</td><td>90</td><td>80</td><td>71</td><td>62</td></tr><tr><td>20℃</td><td>91</td><td>83</td><td>74</td><td>66</td></tr><tr><td>22℃</td><td>92</td><td>83</td><td>76</td><td>68</td></tr></tbody></table><p class="small">습도표 (단위: %)</p>`;

/* ---------- 방 1 : 관측실 ---------- */
const HW1 = 4.2, HD1 = 3.6, H1 = 3.2;
const room1 = {
  id: 'obs', name: '관측실', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 2.3, yaw: 0 }, backStart: { x: 1.6, z: -HD1 + 1.4, yaw: Math.PI }, bg: 0x0f1d2b, exposure: 1.15,
  models: ['hygrometer', 'desk', 'shelf', 'chair', 'lamp', 'door'],
  decoys: ['chair'],
  intro: '🌤️ <b>관측실</b><br>날씨 박사님이 사라졌어요! 연구소 문은 오늘의 <b>습도</b>로 잠겨 있대요.',
  hints: ['건습구 습도계에서 건구 온도와 습구 온도를 읽고 그 <b>차</b>를 구해요. 책장의 습도표에서 찾아요.', '책상 빗물 통은 직육면체 부피(가로 × 세로 × 높이), 책장은 이슬·안개·구름이 생기는 곳을 짝지어요.', '건구 20℃, 습구 17℃ → 차 3℃ → 습도 <b>74</b>%. 부피 20 × 10 × 5 = <b>1000</b>. 이슬=물체 표면, 안개=지표면 근처, 구름=높은 하늘.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: woodTex(ctex, rnd, 200), wall: wallTex(ctex, rnd, '#e3f2fd', '#bbdefb', '#546e7a'), ceil: 0xf5f9ff });
    scene.add(new THREE.HemisphereLight(0xffffff, 0x90a4ae, .95)); scene.add(new THREE.AmbientLight(0xe3f2fd, .3)); pendants(c, H1, [[-1.4, 0], [1.4, 0]]);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0), new THREE.MeshBasicMaterial({ color: 0x9ed5ff })); win.position.set(-1.2, 1.9, -HD1 + .02); scene.add(win);
    const door = makeDoor(c, 1.6, -HD1 + .06, 1.6, 0, false); obj('door', door.d, [1.6, -HD1 + 1.1], '습도 자물쇠 문');
    let hy = MD('hygrometer'); if (!hy) { hy = new THREE.Group(); hy.add(at(box(.7, 1.1, .08, M(0x7a4a2a)), 0, 1.45, 0)); }
    faceTo(hy, -1.2, -HD1 + .5, -1.2, 0); scene.add(hy); obj('hygro', hy, [-1.2, -HD1 + 1.5], '건습구 습도계'); col(-1.2, -HD1 + .5, .35);
    let dk = MD('desk'); if (!dk) { dk = new THREE.Group(); dk.add(at(box(1.8, .08, .85, M(0x7a4a2a)), 0, .78, 0)); }
    const tank = at(box(.4, .2, .25, M(0x81d4fa, { t: true, op: .5 })), .4, .92, 0); dk.add(tank);
    faceTo(dk, -HW1 + .5, .8, 0, .8); scene.add(dk); obj('desk', dk, [-HW1 + 1.5, .8], '빗물 통 책상'); col(-HW1 + .5, .2, .55); col(-HW1 + .5, 1.4, .55);
    let ch = MD('chair'); if (ch) { faceTo(ch, -2.4, 2.2, -HW1, 2.2); scene.add(ch); obj('chair', ch, [-1.8, 2.2], '의자', 1.4); col(-2.4, 2.2, .3); }
    let sh = MD('shelf'); if (!sh) { sh = new THREE.Group(); sh.add(at(box(1.9, 2.3, .45, M(0x4a2c1a)), 0, 1.15, 0)); }
    faceTo(sh, HW1 - .3, .6, 0, .6); scene.add(sh); obj('shelf', sh, [HW1 - 1.3, .6], '날씨 책장', 1.8); col(HW1 - .3, -.1, .5); col(HW1 - .3, 1.3, .5);
    lampAt(c, HW1 - .5, HD1 - .5, 5);
    return { door };
  },
  objects: {
    chair(a) { a.toast('박사님이 앉던 의자예요. 따뜻한 걸 보니 방금까지 계셨나 봐요!'); },
    hygro(a) { a.look('🌡️ 건습구 습도계', '<div class="paper">왼쪽 <b>건구 온도계</b>: 20℃<br>오른쪽 <b>습구 온도계</b>(젖은 헝겊): 17℃</div><p class="small">습도는 두 온도의 차를 습도표에서 찾아 알아낸대요.</p>', 'hygro'); },
    shelf(a) {
      a.note('humtable', '📊 습도표', humTable);
      if (a.flag('shelf')) return a.look('📚 날씨 책장', humTable);
      a.lock({ type: 'match', title: '📚 날씨 책장', intro: `${humTable}<p>책장 아래 상자에 퀴즈가 있어요. “수증기가 응결해 생기는 곳을 짝지어라.”</p>`, left: ['💧 이슬', '🌫️ 안개', '☁️ 구름'], right: ['높은 하늘의 공기 중', '차가워진 물체의 표면', '지표면 가까운 공기 중'], answer: [1, 2, 0],
        ok: '상자가 열렸어요! 해 모양 배지가 들어 있어요.', onSolve: () => { a.setFlag('shelf'); a.give('badge1', '배지 뒷면에 숫자가 있어요.'); } });
    },
    desk(a) {
      if (a.flag('desk')) return a.toast('빗물 통 서랍은 비어 있어요.');
      a.lock({ type: 'number', title: '🧊 빗물 통 서랍', intro: '<div class="paper">책상 위 빗물 통은 <b>가로 20 cm, 세로 10 cm, 높이 5 cm</b>인 직육면체예요.<br>“통의 부피(cm³)를 쓰면 서랍이 열린다.”</div>', placeholder: 'cm³', max: 5, answer: '1000', wrong: v => (String(v).trim() === '35' ? '세 수를 더하지 말고 곱해요!' : null),
        ok: '서랍이 열렸어요! 건전지가 있어요.', onSolve: () => { a.setFlag('desk'); a.give('battery', '기계에 넣을 수 있어요.'); } });
    },
    door(a) {
      if (a.flag('door1')) return a.next();
      a.lock({ type: 'number', title: '🚪 습도 자물쇠 문', intro: '<div class="paper">“지금 이 방의 <b>습도(%)</b>를 입력하시오.”</div>', placeholder: '%', max: 3, answer: '74', wrong: v => (String(v).trim() === '3' ? '3은 두 온도의 차예요. 습도표에서 찾아요!' : null), ok: '삑! 문이 열렸어요. 실험실로!', onSolve: () => { a.setFlag('door1'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 실험실 ---------- */
const HW2 = 4.2, HD2 = 3.6, H2 = 3.2;
const room2 = {
  id: 'lab', name: '구름 실험실', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, backStart: { x: -1.6, z: -HD2 + 1.4, yaw: Math.PI }, bg: 0x10202a, exposure: 1.15,
  models: ['beakerbench', 'crates', 'pendant', 'door'],
  intro: '🧪 <b>구름 실험실</b><br>박사님의 실험 노트: “<b>구름을 만들면</b> 옥상 문 비밀번호가 보인다.”',
  hints: ['냉동고 문제를 풀면 얼음, 태풍 실험대 문제를 풀면 페트리 접시가 나와요. 둘을 소지품에서 합쳐요.', '얼음 접시를 골라 따뜻한 물이 든 구름 병에 쓰면 병 안에 구름이 생기고 글자가 보여요.', '얼음 0.4 × 3 = <b>1.2</b>. 태풍 A는 시속 50 km, B는 시속 60 km → <b>B</b>가 더 빨라요. 옥상 문: <b>응결</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    const tile = ctex(256, 256, (g, w) => { g.fillStyle = '#eceff1'; g.fillRect(0, 0, w, w); g.strokeStyle = '#b0bec5'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, w); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } }, [5, 4]);
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: tile, wall: wallTex(ctex, rnd, '#e0f2f1', '#b2dfdb', '#455a64'), ceil: 0xf5ffff });
    scene.add(new THREE.HemisphereLight(0xffffff, 0x90a4ae, .9)); scene.add(new THREE.AmbientLight(0xe0f2f1, .3)); pendants(c, H2, [[-1.4, 0], [1.4, 0]]);
    const door = makeDoor(c, -1.6, -HD2 + .06, -1.6, 0, false); obj('door', door.d, [-1.6, -HD2 + 1.1], '옥상 문');
    const back = makeDoor(c, 0, HD2 - .06, 0, 0, true); obj('back', back.d, [0, HD2 - 1.1], '관측실로 돌아가기');
    let bb = MD('beakerbench'); if (!bb) { bb = new THREE.Group(); bb.add(at(box(1.4, .9, .6, M(0x455a64)), 0, .45, 0)); }
    faceTo(bb, -HW2 + .4, .6, 0, .6); scene.add(bb); obj('typhoon', bb, [-HW2 + 1.4, .6], '태풍 실험대'); col(-HW2 + .4, .1, .45); col(-HW2 + .4, 1.1, .45);
    let fz = MD('crates'); if (!fz) { fz = new THREE.Group(); fz.add(at(box(.8, .8, .8, M(0x9c6b3a)), 0, .4, 0)); }
    const frz = at(box(.7, .5, .5, M(0xe1f5fe)), 0, 1.05, 0); fz.add(frz);
    faceTo(fz, HW2 - .8, -1.4, 0, -1.4); scene.add(fz); obj('freezer', fz, [HW2 - 1.9, -1.4], '작은 냉동고', 1.7); col(HW2 - .8, -1.4, .8);
    const jarG = new THREE.Group(); jarG.add(at(box(.9, .8, .6, M(0x546e7a)), 0, .4, 0)); jarG.add(at(cyl(.22, .22, .5, M(0xe1f5fe, { t: true, op: .3, r: .05 }), 24), 0, 1.05, 0)); jarG.add(at(cyl(.21, .21, .12, M(0x4fc3f7, { t: true, op: .6 }), 24), 0, .86, 0));
    const cloud = new THREE.Group(); for (let i = 0; i < 6; i++) cloud.add(at(sph(rnd(.06, .1), M(0xffffff, { t: true, op: .85 }), 10), rnd(-.1, .1), 1.12 + rnd(0, .15), rnd(-.1, .1))); cloud.visible = false; jarG.add(cloud);
    const dish = at(cyl(.24, .24, .03, M(0xb3e5fc, { t: true, op: .7 }), 24), 0, 1.31, 0); dish.visible = false; jarG.add(dish);
    jarG.position.set(1.6, 0, 1.6); scene.add(jarG); obj('jar', jarG, [1.6, .6], '구름 병', 1.6); col(1.6, 1.6, .55);
    return { door, back, cloud, dish };
  },
  objects: {
    back(a) { a.back(); },
    freezer(a) {
      if (a.flag('freezer')) return a.toast('냉동고 안이 텅 비었어요.');
      a.lock({ type: 'number', title: '🧊 작은 냉동고', intro: '<div class="paper">얼음 한 판의 무게는 <b>0.4 kg</b>이에요. 얼음 <b>3판</b>의 무게는 몇 kg일까요?</div>', placeholder: '예: 2.5', max: 5, answer: ['1.2'], wrong: v => (String(v).trim() === '12' ? '소수점 위치를 다시 확인해 봐요!' : null),
        ok: '냉동고가 열렸어요! 얼음을 꺼냈어요.', onSolve: () => { a.setFlag('freezer'); a.give('ice', '아주 차가워요.'); } });
    },
    typhoon(a) {
      if (a.flag('typhoon')) return a.toast('태풍 모형이 빙글빙글 돌아요.');
      a.lock({ type: 'quiz', title: '🌀 태풍 실험대', intro: '<div class="paper">태풍 A는 <b>3시간</b> 동안 <b>150 km</b>, 태풍 B는 <b>2시간</b> 동안 <b>120 km</b>를 이동했어요.</div>', qs: [['태풍 A의 속력은?', ['시속 50 km', '시속 150 km', '시속 450 km'], 0], ['더 빠른 태풍은?', ['태풍 A', '태풍 B', '둘이 같다'], 1]],
        ok: '실험대 서랍에서 페트리 접시가 나왔어요!', onSolve: () => { a.setFlag('typhoon'); a.give('dish', '얇은 유리 접시예요.'); } });
    },
    jar(a, sel) {
      const word = '<div class="paper" style="text-align:center;font-size:30px;background:#e3f2fd">응 결</div><p class="small">병 안 구름 사이로 글자가 비쳐요. “옥상 문 비밀번호”</p>';
      if (a.flag('jar')) return a.look('☁️ 구름 병', word, 'cloudword');
      if (sel === 'ice') return a.toast('얼음을 그냥 넣으면 녹아 버려요. 병 <b>뚜껑 위</b>에 올릴 접시가 있으면…', 2600);
      if (sel !== 'icedish') return a.look('🫙 구름 병', '<p>병 안에 <b>따뜻한 물</b>이 조금 들어 있어요.</p><div class="paper">“병 위를 <b>차갑게</b> 하면 수증기가 응결해 구름이 생긴다.”</div>');
      a.take('icedish'); a.setFlag('jar'); a.good(); setTimeout(() => a.look('☁️ 병 안에 구름이 생겼어요!', word + '<p>구름 병 받침에서 구름 배지도 떨어졌어요!</p>', 'cloudword'), 300); setTimeout(() => a.give('badge2', '배지 뒷면에 숫자가 있어요.'), 600);
    },
    door(a) {
      if (a.flag('door2')) return a.next();
      a.lock({ type: 'text', title: '🚪 옥상 문', intro: '두 글자 낱말 자물쇠예요.', placeholder: '두 글자', max: 4, answer: ['응결'], ok: '문이 열렸어요! 옥상 기상대로!', onSolve: () => { a.setFlag('door2'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); r.cloud.visible = a.flag('jar'); r.dish.visible = a.flag('jar'); r.cloud.rotation.y += dt * .3; if (a.flag('door2')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

/* ---------- 방 3 : 옥상 기상대 ---------- */
const HW3 = 4.4, HD3 = 4.4;
const room3 = {
  id: 'roof', name: '옥상 기상대', bounds: { type: 'rect', hw: HW3, hd: HD3 }, start: { x: 0, z: HD3 - 1.3, yaw: 0 }, bg: 0x8ecaf0, exposure: 1.0,
  models: ['anemometer', 'raingauge', 'weatherballoon', 'door'],
  intro: '🎈 <b>옥상 기상대</b><br>저 기상 풍선을 띄우면 박사님께 신호가 간대요! 배지 3개를 모아요.',
  hints: ['관측실에서 얻은 <b>건전지</b>를 골라 풍향 풍속계에 써요. 우량계 문제를 풀면 헬륨 통이 나와요.', '헬륨 통을 골라 기상 풍선에 쓰면 풍선이 부풀어요. 배지 3개의 숫자를 풍선 화면 그림 순서대로 넣어요.', '바람은 기압이 <b>높은 곳에서 낮은 곳</b>으로. 강수량 2.5 × 4 = <b>10</b> mm. 풍선: 🌀 ☀️ ☁️ → <b>247</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    const roof = ctex(256, 256, (g, w) => { g.fillStyle = '#90a4ae'; g.fillRect(0, 0, w, w); g.strokeStyle = '#78909c'; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, w); g.stroke(); } }, [6, 6]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW3 * 2 + .4, HD3 * 2 + .4), M(0xffffff, { map: roof })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    scene.add(at(box(HW3 * 2 + .6, 6, HD3 * 2 + .6, M(0xcfd8dc)), 0, -3.02, 0));
    const city = new THREE.Group(); for (let i = 0; i < 40; i++) { const h = rnd(2, 12); const b = at(box(rnd(2, 4), h, rnd(2, 4), M([0xb0bec5, 0x90a4ae, 0xcfd8dc][i % 3])), 0, h / 2 - 6, 0); const a2 = rnd(0, Math.PI * 2), d = rnd(14, 40); b.position.x = Math.cos(a2) * d; b.position.z = Math.sin(a2) * d; city.add(b); } scene.add(city);
    for (let i = 0; i < 8; i++) { const cl = new THREE.Group(); for (let k = 0; k < 4; k++) cl.add(at(sph(rnd(1.2, 2.2), M(0xffffff, { r: 1 }), 12), k * 1.6, rnd(-.3, .3), rnd(-.4, .4))); const a2 = i / 8 * Math.PI * 2; cl.position.set(Math.cos(a2) * 35, rnd(14, 22), Math.sin(a2) * 35); scene.add(cl); }
    railing(c, -HW3 - .1, -HD3 - .1, HW3 + .1, -HD3 - .1); railing(c, -HW3 - .1, -HD3 - .1, -HW3 - .1, HD3 + .1); railing(c, HW3 + .1, -HD3 - .1, HW3 + .1, HD3 + .1);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x90a4ae, 1.1)); const sun = new THREE.DirectionalLight(0xfff5e0, 1.4); sun.position.set(5, 10, 4); scene.add(sun);
    const back = makeDoor(c, 0, HD3 - .06, 0, 0, true); obj('back', back.d, [0, HD3 - 1.1], '실험실로 돌아가기');
    let an = MD('anemometer'), cups = null, vane = null; if (an) { cups = byName(an, 'an_cups'); vane = byName(an, 'an_vane'); } else { an = new THREE.Group(); an.add(at(cyl(.04, .04, 2, M(0xb0bec5)), 0, 1, 0)); cups = new THREE.Group(); cups.position.y = 2.05; an.add(cups); }
    an.position.set(-2.6, 0, -1.6); scene.add(an); obj('anemo', an, [-1.8, -.8], '풍향 풍속계', 1.7); col(-2.6, -1.6, .3);
    let rg = MD('raingauge'); if (!rg) { rg = new THREE.Group(); rg.add(at(cyl(.15, .15, 1.0, M(0xe1f5fe)), 0, .5, 0)); }
    rg.position.set(2.8, 0, .4); scene.add(rg); obj('rain', rg, [1.9, .4], '우량계', 1.6); col(2.8, .4, .3);
    let wb = MD('weatherballoon'), ball = null, screen = null; if (wb) { ball = byName(wb, 'wb_balloon'); screen = byName(wb, 'wb_screen'); } else { wb = new THREE.Group(); wb.add(at(box(.6, .5, .6, M(0xc69c6d)), 0, .25, 0)); ball = new THREE.Group(); ball.add(at(sph(.6, M(0xfff59d)), 0, 2.1, 0)); wb.add(ball); }
    const plate = ctex(256, 64, (g, w, h) => { g.fillStyle = '#10251a'; g.fillRect(0, 0, w, h); g.font = '42px sans-serif'; g.textAlign = 'center'; g.fillText('🌀☀️☁️', w / 2, 48); });
    wb.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.4, .1), M(0xffffff, { map: plate, e: 0x113322, ei: .3 })), 0, .85, .32));
    wb.position.set(0, 0, -2.4); scene.add(wb); obj('balloon', wb, [0, -1.3], '기상 풍선', 1.8); col(0, -2.4, .45);
    return { back, cups, vane, ball, screen, wb };
  },
  objects: {
    back(a) { a.back(); },
    anemo(a, sel) {
      if (a.flag('anemo')) return a.toast('풍속계 컵이 쌩쌩 돌아가요.');
      if (!a.flag('batt')) { if (sel === 'battery') { a.take('battery'); a.setFlag('batt'); a.toast('🔋 건전지를 넣었어요! 풍향 풍속계 화면이 켜졌어요.', 2400); return; } return a.toast('풍향 풍속계가 멈춰 있어요. 아래 상자에 <b>건전지 칸</b>이 비어 있어요.', 2600); }
      a.lock({ type: 'quiz', title: '🌬️ 풍향 풍속계', intro: '화면에 문제가 떠요.', qs: [['바람은 어디에서 어디로 불까요?', ['기압이 낮은 곳 → 높은 곳', '기압이 높은 곳 → 낮은 곳', '항상 북쪽 → 남쪽'], 1], ['맑은 날 낮에 바닷가에서 부는 바람은?', ['바다에서 육지로 부는 바닷바람', '육지에서 바다로 부는 육지바람', '바람이 불지 않는다'], 0]],
        ok: '정답! 풍속계 상자에서 소용돌이 배지가 나왔어요.', onSolve: () => { a.setFlag('anemo'); a.give('badge3', '배지 뒷면에 숫자가 있어요.'); } });
    },
    rain(a) {
      if (a.flag('rain')) return a.toast('우량계에 빗물이 조금 고여 있어요.');
      a.lock({ type: 'number', title: '🌧️ 우량계', intro: '<div class="paper">어젯밤 비가 <b>1시간에 2.5 mm</b>씩 <b>4시간</b> 동안 내렸어요.<br>“모두 몇 mm 내렸는지 쓰면 받침대가 열린다.”</div>', placeholder: 'mm', max: 5, answer: ['10', '10.0'], wrong: v => (String(v).trim() === '6.5' ? '더하지 말고 곱해요!' : String(v).trim() === '100' ? '소수점 위치를 다시 확인해요!' : null),
        ok: '받침대가 열리고 헬륨 통이 나왔어요!', onSolve: () => { a.setFlag('rain'); a.give('helium', '풍선을 부풀릴 수 있어요.'); } });
    },
    balloon(a, sel) {
      if (a.flag('balloon')) return;
      if (!a.flag('inflate')) { if (sel === 'helium') { a.take('helium'); a.setFlag('inflate'); a.toast('🎈 헬륨을 넣었더니 풍선이 빵빵하게 부풀었어요! 이제 출발 코드를 넣어요.', 3000); return; } return a.toast('기상 풍선이 납작하게 쭈그러져 있어요. 풍선을 <b>부풀릴 것</b>이 필요해요.', 2600); }
      const n = ['badge1', 'badge2', 'badge3'].filter(a.has).length;
      a.lock({ type: 'number', title: '🎈 기상 풍선 출발', intro: `<div class="paper" style="text-align:center;font-size:32px">🌀 ☀️ ☁️</div><p class="small">“배지 뒷면 숫자를 그림 순서대로.” · 가진 배지 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '247',
        ok: '풍선이 하늘 높이 날아올랐어요! 박사님이 신호를 받았대요!', onSolve: () => { a.setFlag('balloon'); setTimeout(() => a.win(), 1600); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(2); if (r.cups) r.cups.rotation.y += dt * (a.flag('batt') ? 6 : .3); if (r.vane) r.vane.rotation.y = Math.sin(tt * .4) * .5; if (r.ball) { const s = a.flag('inflate') ? 1 : .45; r.ball.scale.set(s, s, s); if (a.flag('balloon')) r.wb.position.y += dt * 1.5; } if (r.screen && r.screen.material) r.screen.material.emissiveIntensity = a.flag('inflate') ? 2 : .3; openDoor(r.back, 0); },
};

export default {
  id: 'g5-weather-3d', title: '날씨 연구소의 비밀', emoji: '🌦️', subtitle: '5학년 · 과학 · 수학', grade: 5, homeUrl: '../../',
  theme: { gold: '#4fc3f7', night: '#0b1a26', panel: 'rgba(12,30,44,.9)', box1: '#12304a', box2: '#0c2236', line: 'rgba(79,195,247,.4)', btnink: '#04263a', btnshadow: '#1f7fae' },
  story: `<p>날씨 박사님의 연구소에 놀러 왔는데 박사님이 사라지고 문이 잠겼어요! <b>관측실 → 구름 실험실 → 옥상 기상대</b>를 지나 기상 풍선을 띄워 박사님께 신호를 보내요.</p><p>앞 방 물건을 뒤 방에서 써야 할 수도 있어요. <b>소지품을 골라 쓰거나 합쳐요.</b> 막히면 💡 힌트!</p>`,
  winText: `<p>풍선이 구름 속으로 사라지자 박사님의 목소리가 들려요. <i>“습도, 응결, 부피, 소수의 곱셈, 속력, 바람까지! 훌륭한 기상 연구원이구나!”</i></p>`,
  titles: ['🏆 전설의 기상 박사', '🌦️ 수석 기상 연구원', '🌤️ 꼬마 기상 연구원', '☂️ 우산 챙긴 견학생'],
  items: {
    badge1: { n: '해 배지', e: '☀️', d: '배지 뒷면에 숫자 <b>4</b>가 있어요.' },
    battery: { n: '건전지', e: '🔋', d: '기계에 넣을 수 있어요.' },
    ice: { n: '얼음', e: '🧊', d: '아주 차가워요.' },
    dish: { n: '페트리 접시', e: '🍽️', d: '얇은 유리 접시예요.' },
    icedish: { n: '얼음 접시', e: '🧊', d: '접시에 얼음을 올렸어요. 아주 차가워요!' },
    badge2: { n: '구름 배지', e: '☁️', d: '배지 뒷면에 숫자 <b>7</b>이 있어요.' },
    badge3: { n: '소용돌이 배지', e: '🌀', d: '배지 뒷면에 숫자 <b>2</b>가 있어요.' },
    helium: { n: '헬륨 통', e: '🧪', d: '풍선을 부풀릴 수 있어요.' },
  },
  combos: [['ice', 'dish', 'icedish', '접시에 얼음을 올렸어요!']],
  rooms: [room1, room2, room3],
};
