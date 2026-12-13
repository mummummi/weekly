/* 3학년 「달 기지에서 지구로」 — 방 3개
   우주선 조종실(지구의 모습·시각과 시간) → 달 표면(물질의 상태·달의 모습·길이) → 귀환 캡슐(나눗셈·메타 크리스털) */
import { makeDoor, openDoor } from '../engine/kit.js';

const panelTex = (c, a = '#cfd8dc', b = '#90a4ae', rep) => c.ctex(256, 256, (g, w) => { g.fillStyle = a; g.fillRect(0, 0, w, w); g.strokeStyle = b; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, w - 8); for (const [x, y] of [[16, 16], [w - 16, 16], [16, w - 16], [w - 16, w - 16]]) { g.fillStyle = b; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } }, rep);
function lights(c, H, spots) { const { THREE } = c; for (const [x, z] of spots) { const L = new THREE.PointLight(0xe3f2fd, 6, 7, 2); L.position.set(x, H - .4, z); c.scene.add(L); c.scene.add(c.at(c.box(.8, .05, .3, c.M(0xffffff, { e: 0xe3f2fd, ei: 1.5 })), x, H - .03, z)); } }

/* ---------- 방 1 : 우주선 조종실 ---------- */
const HW1 = 3.8, HD1 = 3.6, H1 = 3.0;
const room1 = {
  id: 'cockpit', name: '우주선 조종실', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 2.3, yaw: 0 }, backStart: { x: 0, z: -HD1 + 1.4, yaw: Math.PI }, bg: 0x05081a, exposure: 1.1,
  models: ['console', 'cabinet', 'chair', 'door'],
  decoys: ['chair'],
  intro: '🚀 <b>우주선 조종실</b><br>달에 착륙했어요! 바깥으로 나가려면 우주복과 산소통이 필요해요.',
  hints: ['큰 창문으로 지구를 관찰하고 퀴즈를 풀면 우주 헬멧이 나와요. 조종판은 시각 계산 문제예요.', '헬멧과 산소통을 소지품에서 차례로 누르면 <b>우주복 세트</b>가 돼요. 우주복을 골라 공기 차단문에 써요.', '지구는 둥글고, 육지보다 바다가 더 넓어요. 10시 20분 + 50분 = 11시 10분 → <b>1110</b>.'],
  build(c) {
    const { THREE, scene, M, box, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: panelTex(c, '#90a4ae', '#607d8b', [4, 4]), wall: panelTex(c), ceil: 0xeceff1, wallRep: 1.5 });
    scene.add(new THREE.HemisphereLight(0xffffff, 0x607d8b, .9)); lights(c, H1, [[-1.2, 0], [1.2, 0]]);
    const win = new THREE.Group(); const stars = ctex(512, 256, (g, w, h) => { g.fillStyle = '#020412'; g.fillRect(0, 0, w, h); for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.3, 1)})`; g.fillRect(rnd(0, w), rnd(0, h), 2, 2); } });
    win.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.3), new THREE.MeshBasicMaterial({ map: stars })), 0, 1.75, 0));
    const earthT = ctex(256, 128, (g, w, h) => { g.fillStyle = '#1e6fd0'; g.fillRect(0, 0, w, h); g.fillStyle = '#4caf50'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(rnd(0, w), rnd(20, h - 20), rnd(10, 26), rnd(8, 18), rnd(0, 3), 0, 7); g.fill(); } g.fillStyle = '#ffffffaa'; for (let i = 0; i < 10; i++) g.fillRect(rnd(0, w), rnd(0, h), rnd(10, 30), 3); });
    const earth = at(new THREE.Mesh(new THREE.SphereGeometry(.42, 32, 20), new THREE.MeshBasicMaterial({ map: earthT })), .6, 1.85, .15); win.add(earth);
    win.add(at(box(3.2, .12, .1, M(0x455a64)), 0, 2.45, .04)); win.add(at(box(3.2, .12, .1, M(0x455a64)), 0, 1.05, .04));
    win.position.set(-.3, 0, -HD1 + .03); scene.add(win); obj('window', win, [-.3, -HD1 + 1.6], '큰 창문(지구)', 1.9);
    let cn = MD('console'), scr = null; if (cn) scr = c.byName(cn, 'console_screen'); else { cn = new THREE.Group(); cn.add(at(box(1.8, .9, .7, M(0xeceff1)), 0, .45, 0)); }
    faceTo(cn, -.3, -HD1 + 1.2, -.3, 3); scene.add(cn); obj('console', cn, [-.3, -.6], '조종판', 1.7); col(-1.0, -HD1 + 1.2, .45); col(.4, -HD1 + 1.2, .45);
    let ch = MD('chair'); if (ch) { faceTo(ch, -.3, -.9, -.3, -HD1); scene.add(ch); obj('chair', ch, [.6, -.3], '조종석', 1.3); col(-.3, -.9, .3); }
    let lk = MD('cabinet'), drawer = null; if (lk) drawer = c.byName(lk, 'drawer'); else { lk = new THREE.Group(); lk.add(at(box(1.1, 1.15, .55, M(0xb0bec5)), 0, .58, 0)); }
    faceTo(lk, HW1 - .35, 1.0, 0, 1.0); scene.add(lk); obj('locker', lk, [HW1 - 1.3, 1.0], '장비 사물함'); col(HW1 - .35, 1.0, .6);
    const door = makeDoor(c, HW1 - .06, -1.6, 0, -1.6, false); obj('door', door.d, [HW1 - 1.1, -1.6], '공기 차단문');
    return { door, earth, scr, drawer, dz: drawer ? drawer.position.z : 0 };
  },
  objects: {
    chair(a) { a.toast('푹신한 조종석이에요. 안전띠가 풀려 있어요.'); },
    window(a) {
      if (a.flag('window')) return a.toast('파랗고 둥근 지구가 아름답게 보여요.');
      a.lock({ type: 'quiz', title: '🌍 창밖의 지구', intro: '창밖으로 파란 지구가 보여요! 관찰 일지를 써 볼까요?', qs: [['지구의 모양은?', ['네모나다', '둥글다', '납작한 원판이다'], 1], ['지구 표면에서 더 넓은 것은?', ['육지', '바다', '둘이 똑같다'], 1]],
        ok: '관찰 일지 완성! 창문 아래 칸에서 우주 헬멧이 나왔어요.', onSolve: () => { a.setFlag('window'); a.give('helmet', '우주복 헬멧이에요.'); } });
    },
    console(a) {
      if (a.flag('console')) return a.toast('조종판 화면에 “산소통 준비 완료”가 떠 있어요.');
      a.lock({ type: 'number', title: '🖥️ 조종판', intro: '<div class="paper">“지구에서 <b>10시 20분</b>에 출발한 보급선이 <b>50분</b> 뒤에 도착합니다. 도착 시각을 입력하세요.” (예: 9시 05분 → 905)</div>', placeholder: '숫자', max: 4, answer: ['1110'], wrong: v => (String(v).trim() === '1070' ? '10시 70분은 없어요! 60분은 1시간이에요.' : null),
        ok: '삐빅! 조종판 아래에서 산소통이 나왔어요.', onSolve: () => { a.setFlag('console'); a.give('oxygen', '숨을 쉴 수 있게 해 주는 산소통이에요.'); } });
    },
    locker(a) {
      if (a.flag('locker')) return a.toast('사물함은 비어 있어요.');
      a.setFlag('locker'); a.look('🧰 장비 사물함', '<p>사물함 안에 우주복 몸체가 걸려 있어요. 헬멧과 산소통을 연결하는 자리가 비어 있어요.</p><p class="small">사물함 문 안쪽 메모: “달 기지 2,300 m 북쪽 · 귀환 캡슐은 크리스털 2개로 작동”</p>', 'locker');
    },
    door(a, sel) {
      if (a.flag('door1')) return a.next();
      if (sel === 'helmet' || sel === 'oxygen') return a.toast('헬멧이나 산소통 하나만으로는 밖에 나갈 수 없어요. 둘을 <b>합쳐</b> 우주복 세트를 만들어요!', 2800);
      if (sel !== 'suit') return a.toast('“우주복을 입지 않으면 문이 열리지 않습니다.”', 2400);
      a.take('suit'); a.setFlag('door1'); a.good(); a.toast('칙— 공기 차단문이 열렸어요. 달 표면으로!'); setTimeout(() => a.next(), 1300);
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); r.earth.rotation.y += dt * .2; if (a.flag('locker') && r.drawer) r.drawer.position.z = Math.min(r.dz + .3, r.drawer.position.z + dt); if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 달 표면 ---------- */
const HW2 = 5.0, HD2 = 5.0;
const room2 = {
  id: 'moon', name: '달 표면', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, backStart: { x: 0, z: -HD2 + 1.6, yaw: Math.PI }, bg: 0x020412, exposure: 1.05,
  models: ['rover', 'stalagmites', 'crates', 'door'],
  intro: '🌕 <b>달 표면</b><br>폴짝폴짝! 달에서는 몸이 가벼워요. 탐사차를 움직여 크리스털을 찾고 귀환 캡슐로 가요.',
  hints: ['암석 상자는 <b>고체</b>인 것만 골라요. 상자에서 나온 건전지를 골라 탐사차에 써요.', '달 표면 퀴즈는 달의 특징이에요. 귀환 캡슐 문은 2 km 300 m를 m로 바꿔요.', '고체: 돌·얼음·나무 블록. 달에는 공기와 물이 없고, 운석 구덩이가 많아요. 문: <b>2300</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    const dust = ctex(256, 256, (g, w) => { g.fillStyle = '#9e9e9e'; g.fillRect(0, 0, w, w); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(100, 170) | 0},${rnd(100, 170) | 0},${rnd(100, 170) | 0},.5)`; g.fillRect(rnd(0, w), rnd(0, w), 2, 2); } }, [20, 20]);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), M(0xffffff, { map: dust, r: 1 })); ground.rotation.x = -Math.PI / 2; scene.add(ground);
    for (let i = 0; i < 14; i++) { const cr = new THREE.Mesh(new THREE.TorusGeometry(rnd(.5, 1.4), .12, 6, 24), M(0x8a8a8a, { r: 1 })); cr.rotation.x = Math.PI / 2; const a2 = rnd(0, Math.PI * 2), d = rnd(6.5, 30); cr.position.set(Math.cos(a2) * d, .02, Math.sin(a2) * d); scene.add(cr); }
    [[-3.2, -2.6, .9], [3.0, 2.6, .7]].forEach(([x, z, r]) => { const cr = new THREE.Mesh(new THREE.TorusGeometry(r, .1, 6, 24), M(0x8a8a8a, { r: 1 })); cr.rotation.x = Math.PI / 2; cr.position.set(x, .02, z); scene.add(cr); });
    const skyStars = new THREE.Group(); for (let i = 0; i < 120; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(rnd(.05, .15), 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); const a2 = rnd(0, Math.PI * 2), e = rnd(.15, 1.3); s.position.set(Math.cos(a2) * Math.cos(e) * 60, Math.sin(e) * 60, Math.sin(a2) * Math.cos(e) * 60); skyStars.add(s); } scene.add(skyStars);
    const earth = new THREE.Mesh(new THREE.SphereGeometry(4, 32, 20), new THREE.MeshBasicMaterial({ color: 0x3f8ee8 })); earth.position.set(-18, 22, -40); scene.add(earth);
    scene.add(new THREE.HemisphereLight(0xe0e0ff, 0x303030, .7)); const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(6, 10, 3); scene.add(sun);
    const ship = new THREE.Group(); ship.add(at(cyl(1.2, 1.4, 2.6, M(0xeceff1, { m: .3 })), 0, 1.6, 0)); ship.add(at(new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.4, 24), M(0xe53935)), 0, 3.6, 0)); for (let i = 0; i < 4; i++) { const lg = at(box(.12, 1.2, .12, M(0x90a4ae)), Math.cos(i * 1.57) * 1.3, .5, Math.sin(i * 1.57) * 1.3); lg.rotation.z = Math.cos(i * 1.57) * .3; lg.rotation.x = -Math.sin(i * 1.57) * .3; ship.add(lg); }
    ship.position.set(2.0, 0, HD2 + 1.6); scene.add(ship);
    const back = makeDoor(c, 0, HD2 - .06, 0, 0, true); obj('back', back.d, [0, HD2 - 1.1], '우주선으로 돌아가기');
    const capsule = new THREE.Group(); capsule.add(at(sph(1.3, M(0xeceff1, { m: .3 }), 24), 0, 1.0, -.8)); const door = makeDoor(c, 0, 0, 0, 1, false); capsule.add(door.d); capsule.position.set(0, 0, -HD2 + .3); scene.add(capsule); obj('door', capsule, [0, -HD2 + 1.6], '귀환 캡슐 문', 1.9); col(-1.0, -HD2 + .2, .6); col(1.0, -HD2 + .2, .6);
    let rv = MD('rover'), dish = null, lamp = null; if (rv) { dish = byName(rv, 'rv_dish'); lamp = byName(rv, 'rv_light'); } else { rv = new THREE.Group(); rv.add(at(box(1.2, .4, 1.6, M(0xeceff1)), 0, .55, 0)); }
    faceTo(rv, -2.6, 1.4, 0, 0); scene.add(rv); obj('rover', rv, [-1.5, 1.0], '멈춘 탐사차', 1.8); col(-2.6, 1.4, .9);
    let rk = MD('crates'); if (!rk) { rk = new THREE.Group(); rk.add(at(box(.8, .8, .8, M(0x9c6b3a)), 0, .4, 0)); }
    faceTo(rk, 3.0, -1.2, 0, 0); scene.add(rk); obj('rocks', rk, [2.0, -.6], '암석 상자', 1.7); col(3.0, -1.2, .8);
    const sign = new THREE.Group(); sign.add(at(box(.08, 1.4, .08, M(0x90a4ae)), 0, .7, 0)); sign.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.9, .5), M(0xffffff, { map: ctex(256, 140, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); g.fillStyle = '#263238'; g.font = '26px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('🌕 달 탐사 퀴즈', w / 2, 55); g.fillText('누르면 문제!', w / 2, 100); }) })), 0, 1.4, .05)); sign.position.set(-1.0, 0, -1.4); sign.rotation.y = .4; scene.add(sign); obj('quiz', sign, [-.6, -.4], '달 탐사 퀴즈판', 1.6); col(-1.0, -1.4, .2);
    return { back, door, dish, lamp, rv };
  },
  objects: {
    back(a) { a.back(); },
    rocks(a) {
      if (a.flag('rocks')) return a.toast('암석 상자 안에 달 돌멩이가 가득해요.');
      a.lock({ type: 'pick', title: '🪨 암석 상자', intro: '<div class="paper">“모양과 부피가 일정한 <b>고체</b>만 모두 골라 상자에 넣어라.”</div>', items: [['stone', '돌멩이', '🪨'], ['water', '물', '💧'], ['ice', '얼음', '🧊'], ['juice', '주스', '🧃'], ['block', '나무 블록', '🧱'], ['air', '공기', '🌬️']].map(([k, n, e]) => ({ k, n, e })), need: ['stone', 'ice', 'block'],
        ok: '상자가 열리고 탐사차 건전지가 나왔어요!', onSolve: () => { a.setFlag('rocks'); a.give('battery', '탐사차에 넣을 수 있어요.'); } });
    },
    rover(a, sel) {
      if (a.flag('rover')) return a.toast('탐사차가 부릉부릉 신나게 움직여요.');
      if (sel !== 'battery') return a.toast('탐사차가 멈춰 있어요. <b>건전지 칸</b>이 비어 있어요.', 2400);
      a.take('battery'); a.setFlag('rover'); a.good(); a.toast('🔋 건전지를 넣자 탐사차가 움직이며 운석 구덩이에서 크리스털을 주워 왔어요!', 3000); setTimeout(() => a.give('crystal1', '크리스털 안에 숫자가 비쳐요.'), 900);
    },
    quiz(a) {
      if (a.flag('quiz')) return a.toast('퀴즈판 불이 초록색이에요.');
      a.lock({ type: 'quiz', title: '🌕 달 탐사 퀴즈', intro: '퀴즈판 화면이 켜졌어요. 두 문제를 연달아 맞혀요.', qs: [['달 표면에 많이 있는 둥근 구덩이는?', ['운석 구덩이', '호수', '화산 분화구 바다'], 0], ['달에 대한 설명으로 알맞은 것은?', ['공기와 물이 없다', '바다가 육지보다 넓다', '구름이 많이 낀다'], 0]],
        ok: '정답! 퀴즈판 아래에서 두 번째 크리스털이 나왔어요.', onSolve: () => { a.setFlag('quiz'); a.give('crystal2', '크리스털 안에 숫자가 비쳐요.'); } });
    },
    door(a) {
      if (a.flag('door2')) return a.next();
      a.lock({ type: 'number', title: '🚪 귀환 캡슐 문', intro: '<div class="paper">“달 기지에서 캡슐까지의 거리 <b>2 km 300 m</b>를 <b>m</b>로 입력하시오.”</div>', placeholder: 'm', max: 5, answer: '2300', wrong: v => (String(v).trim() === '2003' || String(v).trim() === '230' ? '1 km는 1000 m예요!' : null), ok: '캡슐 문이 열렸어요!', onSolve: () => { a.setFlag('door2'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); if (r.dish) r.dish.rotation.z += dt * (a.flag('rover') ? 1.5 : 0); if (a.flag('rover') && r.rv) r.rv.position.x = -2.6 + Math.sin(tt * .5) * .4; if (a.flag('door2')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

/* ---------- 방 3 : 귀환 캡슐 ---------- */
const R3 = 3.6, H3 = 3.2;
const room3 = {
  id: 'capsule', name: '귀환 캡슐', bounds: { type: 'circle', r: R3 }, start: { x: 0, z: R3 - 1.2, yaw: 0 }, bg: 0x05081a, exposure: 1.1,
  models: ['console', 'chair'],
  intro: '🛸 <b>귀환 캡슐</b><br>크리스털 2개를 꽂고 엔진에 에너지를 나누어 주면 지구로 출발해요!',
  hints: ['엔진 배분판은 나눗셈이에요. 에너지 24칸을 엔진 4개에 똑같이 나눠요.', '크리스털 2개의 숫자를 발사판 그림 순서대로 넣어요. 소지품을 눌러 숫자를 확인해요.', '24 ÷ 4 = <b>6</b>. 발사 코드: 💎 🔷 → <b>38</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, at, faceTo, ctex, rnd, MD, col, obj } = c;
    const floor = new THREE.Mesh(new THREE.CircleGeometry(R3, 40), M(0xffffff, { map: panelTex(c, '#90a4ae', '#607d8b', [3, 3]) })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R3, R3, H3, 40, 1, true), M(0xeceff1, { side: THREE.BackSide })); wall.position.y = H3 / 2; scene.add(wall);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(R3, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), M(0xcfd8dc, { side: THREE.BackSide })); dome.position.y = H3; scene.add(dome);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x607d8b, .9)); const L = new THREE.PointLight(0xe3f2fd, 8, 8, 2); L.position.set(0, H3, 0); scene.add(L);
    const port = new THREE.Mesh(new THREE.CircleGeometry(.6, 32), new THREE.MeshBasicMaterial({ color: 0x3f8ee8 })); port.position.set(0, 1.9, -R3 + .05); scene.add(port);
    let cn = MD('console'); if (!cn) { cn = new THREE.Group(); cn.add(at(box(1.8, .9, .7, M(0xeceff1)), 0, .45, 0)); }
    const plate = ctex(256, 64, (g, w, h) => { g.fillStyle = '#0b2238'; g.fillRect(0, 0, w, h); g.font = '42px sans-serif'; g.textAlign = 'center'; g.fillText('💎🔷', w / 2, 48); });
    cn.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.4, .1), M(0xffffff, { map: plate, e: 0x113355, ei: .4 })), 0, 1.7, .3));
    faceTo(cn, 0, -R3 + 1.2, 0, 3); scene.add(cn); obj('launch', cn, [0, -.6], '발사 조종판', 1.7); col(-.7, -R3 + 1.2, .45); col(.7, -R3 + 1.2, .45);
    const eng = new THREE.Group(); for (let i = 0; i < 4; i++) { eng.add(at(cyl(.15, .15, .9, M(0x607d8b, { m: .5 })), -.5 + i * .33, .45, 0)); } eng.add(at(box(1.5, .1, .4, M(0x37474f)), .0, .95, 0)); eng.position.set(-R3 + .9, 0, .6); eng.rotation.y = Math.PI / 2; scene.add(eng); obj('engine', eng, [-R3 + 2.0, .6], '엔진 에너지 배분판', 1.7); col(-R3 + .9, .6, .8);
    let ch = MD('chair'); if (ch) { faceTo(ch, 1.6, .8, 0, -3); scene.add(ch); col(1.6, .8, .3); }
    return { port };
  },
  objects: {
    engine(a) {
      if (a.flag('engine')) return a.toast('엔진 4개에 에너지가 똑같이 채워졌어요.');
      a.lock({ type: 'number', title: '⚡ 엔진 에너지 배분판', intro: '<div class="paper">에너지 <b>24칸</b>을 엔진 <b>4개</b>에 <b>똑같이</b> 나누어 넣어야 해요. 엔진 하나에 몇 칸씩 넣을까요?</div>', placeholder: '칸', max: 3, answer: '6', wrong: v => (String(v).trim() === '20' || String(v).trim() === '28' ? '빼거나 더하지 말고 똑같이 나누어요!' : null),
        ok: '엔진 4개가 위잉— 동시에 켜졌어요!', onSolve: () => a.setFlag('engine') });
    },
    launch(a) {
      if (a.flag('launch')) return;
      if (!a.flag('engine')) return a.toast('“엔진 에너지를 먼저 배분하세요.”', 2200);
      const n = ['crystal1', 'crystal2'].filter(a.has).length;
      a.lock({ type: 'number', title: '🚀 발사 조종판', intro: `<div class="paper" style="text-align:center;font-size:32px">💎 🔷</div><p class="small">“크리스털 속 숫자를 그림 순서대로.” · 가진 크리스털 ${n}/2 (소지품을 눌러 숫자 확인)</p>`, placeholder: '두 자리', max: 2, answer: '38',
        ok: '3, 2, 1… 발사! 캡슐이 지구를 향해 날아올라요!', onSolve: () => { a.setFlag('launch'); setTimeout(() => a.win(), 1200); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(2); if (a.flag('launch') && r.port.material.color && r.port.material.color.setHSL) r.port.material.color.setHSL((tt * .3) % 1, .6, .5); },
};

export default {
  id: 'g3-moon-3d', title: '달 기지에서 지구로', emoji: '🌕', subtitle: '3학년 · 과학 · 수학', grade: 3, homeUrl: '../../', sparkles: true,
  theme: { gold: '#4fc3f7', night: '#05081a', panel: 'rgba(12,20,44,.9)', box1: '#142447', box2: '#0c1830', line: 'rgba(79,195,247,.42)', btnink: '#04263a', btnshadow: '#1f7fae' },
  story: `<p>달 탐사를 마친 우주 비행사! 이제 지구로 돌아가야 해요. <b>우주선 조종실 → 달 표면 → 귀환 캡슐</b>을 지나 발사 버튼을 눌러요.</p><p>찾은 물건은 아래에 모여요. <b>골라서 쓰거나, 두 개를 차례로 눌러 합칠 수</b> 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>창밖으로 파란 지구가 점점 커져요. <i>“지구와 달, 시각, 고체, 길이, 나눗셈까지! 우주 비행사 임무 완수!”</i></p>`,
  titles: ['🏆 전설의 우주 비행사', '🚀 우주 탐사 대장', '🧑‍🚀 꼬마 우주 비행사', '🌕 달 구경꾼'],
  items: {
    helmet: { n: '우주 헬멧', e: '⛑️', d: '우주복 헬멧이에요.' },
    oxygen: { n: '산소통', e: '🧯', d: '숨을 쉴 수 있게 해 주는 산소통이에요.' },
    suit: { n: '우주복 세트', e: '🧑‍🚀', d: '헬멧과 산소통을 연결했어요. 이제 밖에 나갈 수 있어요!' },
    battery: { n: '건전지', e: '🔋', d: '탐사차에 넣을 수 있어요.' },
    crystal1: { n: '하얀 크리스털', e: '💎', d: '크리스털 안에 숫자 <b>3</b>이 비쳐요.' },
    crystal2: { n: '파란 크리스털', e: '🔷', d: '크리스털 안에 숫자 <b>8</b>이 비쳐요.' },
  },
  combos: [['helmet', 'oxygen', 'suit', '헬멧과 산소통을 연결해 우주복 세트를 완성했어요!']],
  rooms: [room1, room2, room3],
};
