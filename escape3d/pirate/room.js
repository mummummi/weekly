/* 5학년 「해적선 선장실」 — 약수와 배수 · 산과 염기 · 태양계 · 평균 */
const HW = 4.5, HD = 3.6, H = 3.0;
let wheelSpin = 0, armsSpin = 0, lidOpen = 0;
const planetSvg = (c, r, ring) => `<svg viewBox="0 0 72 72"><rect width="72" height="72" rx="10" fill="#0e2233"/><circle cx="8" cy="36" r="10" fill="#ffb703"/>${ring ? `<ellipse cx="40" cy="36" rx="${r + 9}" ry="5" fill="none" stroke="#d4c08a" stroke-width="3"/>` : ''}<circle cx="40" cy="36" r="${r}" fill="${c}"/></svg>`;

export default {
  title: '해적선 선장실', emoji: '🏴‍☠️', subtitle: '5학년 · 수학 · 과학', homeUrl: '../',
  theme: { gold: '#f2c14e', night: '#0b1c2a', panel: 'rgba(14,34,51,.88)', line: 'rgba(242,193,78,.4)', box1: '#163447', box2: '#0f2534', btnink: '#2a1c00', btnshadow: '#a87512' },
  bg: 0x0b1c2a, exposure: 1.1, heroColor: 0xd1495b,
  story: `<p>해적선 구경을 왔다가 <b>선장실</b>에 들어갔는데, 쾅! 문이 닫히고 <b>네 자리 비밀번호</b> 자물쇠가 걸렸어요. 배는 이미 바다로 나가고 있어요!</p><p>선장실 곳곳에 숨은 <b>금화 조각 4개</b>를 모아 비밀번호를 알아내세요. 반짝이는 ✨ 곳을 찾아가 보세요.</p>`,
  winText: `<p>문이 열리자 바닷바람이 휘익~ 선장이 껄껄 웃으며 말해요. <i>“최대공약수로 지도를 읽고, 산성 약병을 골라내고, 행성 순서에 평균까지! 오늘부터 너는 우리 배의 항해사다!”</i></p>`,
  noteTip: '✨ 반짝이는 곳에 비밀이 숨어 있어요. 보물 상자와 대포도 살펴보세요.',
  firstToast: '문이 잠겼어요! 🏴‍☠️ 반짝이는 곳을 찾아가 봐요.',
  bounds: { type: 'rect', hw: HW, hd: HD }, start: { x: 0, z: 2.5, yaw: 0 },
  slots: [['🗺️', '지도'], ['🧪', '약병'], ['🪐', '모형'], ['⚓', '조타륜']], code: [6, 2, 5, 7],
  models: ['chest', 'barrel', 'maptable', 'helm', 'potions', 'orrery', 'lantern', 'cannon', 'door'],

  build({ THREE, scene, M, box, cyl, at, faceCenter, ctex, rnd, MD, byName, col, reg, spark }) {
    const plankTex = (hue, light, rep) => ctex(512, 512, (g, w, h) => { const n = 8; for (let i = 0; i < n; i++) { const x = i * w / n; g.fillStyle = `hsl(${hue + rnd(-3, 3)},${40 + rnd(-6, 6)}%,${light + rnd(-4, 4)}%)`; g.fillRect(x, 0, w / n, h); g.fillStyle = '#0005'; g.fillRect(x, 0, 3, h); for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(0,0,0,${rnd(.04, .1)})`; g.beginPath(); const xx = x + rnd(4, w / n - 4); g.moveTo(xx, 0); g.bezierCurveTo(xx + rnd(-5, 5), h * .3, xx + rnd(-5, 5), h * .6, xx, h); g.stroke(); } for (const y of [rnd(0, h * .3), rnd(h * .6, h)]) { g.fillStyle = '#2a1a10'; g.beginPath(); g.arc(x + 8, y, 3, 0, 7); g.arc(x + w / n - 8, y, 3, 0, 7); g.fill(); } } }, rep);
    const sea = ctex(256, 256, (g, w) => { const gr = g.createLinearGradient(0, 0, 0, w); gr.addColorStop(0, '#7fd3f7'); gr.addColorStop(.5, '#bfe9ff'); gr.addColorStop(.52, '#1f78b4'); gr.addColorStop(1, '#0b3c6b'); g.fillStyle = gr; g.fillRect(0, 0, w, w); g.strokeStyle = '#ffffff66'; g.lineWidth = 3; for (let i = 0; i < 10; i++) { const y = rnd(140, 240), x = rnd(0, w); g.beginPath(); g.arc(x, y, 14, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } g.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(rnd(30, 220), rnd(25, 90), rnd(18, 30), 8, 0, 0, 7); g.fill(); } });
    const brass = M(0xc9953e, { r: .35, m: .8 }), dark = M(0x3b2414, { r: .7 });

    const world = new THREE.Group(); scene.add(world);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { map: plankTex(28, 34, [2, 1.6]), r: .6 })); floor.rotation.x = -Math.PI / 2; floor.rotation.z = Math.PI / 2; world.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { map: plankTex(24, 22, [2, 1.6]), r: .8 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = H; world.add(ceil);
    for (let x = -HW + .8; x < HW; x += 1.6) world.add(at(box(.18, .16, HD * 2, dark), x, H - .08, 0));
    [[0, -HD, 0, HW * 2], [0, HD, Math.PI, HW * 2], [-HW, 0, Math.PI / 2, HD * 2], [HW, 0, -Math.PI / 2, HD * 2]].forEach(([x, z, ry, w]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), M(0xffffff, { map: plankTex(26, 28, [w / 2.4, 1]), r: .8 })); m.position.set(x, H / 2, z); m.rotation.y = ry; world.add(m); const rail = at(box(w, .1, .06, dark), x, 1.0, z); rail.rotation.y = ry; rail.position.x += Math.sin(ry) * .03; rail.position.z += Math.cos(ry) * .03; world.add(rail); });
    const ports = [[-HW, -.4, Math.PI / 2], [-HW, 1.8, Math.PI / 2], [HW, -2.6, -Math.PI / 2], [HW, .3, -Math.PI / 2], [-1.6, -HD, 0], [1.6, -HD, 0]];
    for (const [x, z, ry] of ports) { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CircleGeometry(.32, 32), new THREE.MeshBasicMaterial({ map: sea }))); const ring = new THREE.Mesh(new THREE.TorusGeometry(.34, .05, 10, 32), brass); g.add(ring); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.add(at(new THREE.Mesh(new THREE.SphereGeometry(.025, 8, 6), brass), Math.cos(a) * .34, Math.sin(a) * .34, .04)); } g.position.set(x + Math.sin(ry) * .03, 1.75, z + Math.cos(ry) * .03); g.rotation.y = ry; world.add(g); }
    world.add(new THREE.HemisphereLight(0xbfe3ff, 0x3a2414, .8));
    world.add(new THREE.AmbientLight(0x5070a0, .4));
    for (const [x, z] of [[-2.2, .4], [2.2, .4], [0, -1.8], [0, 2.0]]) { let l = MD('lantern'); if (!l) { l = new THREE.Group(); l.add(at(cyl(.12, .12, .26, M(0xffd590, { e: 0xffb347, ei: 2 })), 0, -.28, 0)); } l.position.set(x, H - .62, z); world.add(l); const L = new THREE.PointLight(0xffc27a, 7, 6, 2); L.position.set(x, H - .95, z); world.add(L); }

    /* 지도 탁자 (가운데) */
    let mt = MD('maptable'); if (!mt) { mt = new THREE.Group(); mt.add(at(box(1.6, .07, 1.0, M(0x7a4a2a)), 0, .85, 0)); mt.add(at(box(1.2, .01, .75, M(0xe8d3a2)), 0, .89, 0)); }
    mt.position.set(0, 0, -.3); world.add(mt);
    reg('map', mt, [0, .75], '보물 지도 살펴보기', 1.8); col(-.5, -.3, .6); col(.5, -.3, .6); spark('map', [0, 1.5, -.3]);

    /* 조타륜 (북쪽) */
    let helm = MD('helm'), wheel = null; if (helm) wheel = byName(helm, 'wheel'); else { helm = new THREE.Group(); helm.add(at(box(.2, 1.05, .2, dark), 0, .52, 0)); wheel = at(new THREE.Mesh(new THREE.TorusGeometry(.48, .035, 8, 32), M(0x7a4a2a)), 0, 1.1, .1); helm.add(wheel); }
    faceCenter(helm, 0, -HD + .55); world.add(helm);
    reg('helm', helm, [0, -2.1], '조타륜 잡아 보기', 1.8); col(0, -HD + .55, .4); spark('helm', [0, 2.0, -HD + .6]);

    /* 약병 찬장 (동쪽) */
    let pot = MD('potions'), potLock = null; if (pot) potLock = byName(pot, 'potion_lock'); else { pot = new THREE.Group(); pot.add(at(box(1.4, 1.9, .45, M(0x7a4a2a)), 0, .95, 0)); }
    faceCenter(pot, HW - .28, -1.2, 0, -1.2); world.add(pot);
    reg('potions', pot, [3.3, -1.2], '약병 찬장 살펴보기', 1.8); col(HW - .28, -1.7, .45); col(HW - .28, -.7, .45); spark('potions', [HW - .3, 2.25, -1.2]);

    /* 태양계 모형 (서쪽) */
    let orr = MD('orrery'), arms = null; if (orr) arms = byName(orr, 'orrery_arms'); else { orr = new THREE.Group(); orr.add(at(cyl(.06, .08, 1.1, brass), 0, .55, 0)); arms = at(new THREE.Mesh(new THREE.SphereGeometry(.18, 20, 12), M(0xffb703, { e: 0xff9f1c, ei: 2 })), 0, 1.15, 0); orr.add(arms); }
    orr.position.set(-3.1, 0, -1.9); orr.scale.setScalar(.85); world.add(orr);
    const sunL = new THREE.PointLight(0xffb703, 3, 3, 2); sunL.position.set(-3.1, 1.0, -1.9); world.add(sunL);
    reg('orrery', orr, [-2.3, -1.0], '태양계 모형 살펴보기', 1.9); col(-3.1, -1.9, .9); spark('orrery', [-3.1, 2.0, -1.9]);

    /* 보물 상자 (북동) · 통 · 대포 */
    let chest = MD('chest'), lid = null; if (chest) lid = byName(chest, 'chest_lid'); else { chest = new THREE.Group(); chest.add(at(box(.9, .5, .55, M(0x8a5a34)), 0, .25, 0)); }
    faceCenter(chest, 3.4, -HD + .5, 3.4, 0); world.add(chest);
    reg('chest', chest, [3.4, -2.3], '보물 상자 열어 보기', 1.6); col(3.4, -HD + .5, .55);
    for (const [x, z] of [[-3.9, 3.0], [-3.3, 3.2], [-3.75, 2.45], [3.9, 3.0]]) { let b = MD('barrel'); if (!b) { b = new THREE.Group(); b.add(at(cyl(.3, .3, .8, M(0x8a5a34)), 0, .4, 0)); } b.position.set(x, 0, z); b.rotation.y = rnd(0, 6); world.add(b); col(x, z, .32); }
    let can = MD('cannon'); if (!can) { can = new THREE.Group(); can.add(at(box(.55, .3, .9, M(0x7a2e1e)), 0, .28, 0)); }
    can.position.set(HW - .7, 0, 1.9); can.rotation.y = Math.PI / 2; world.add(can);
    reg('cannon', can, [2.9, 1.9], '대포 살펴보기', 1.6); col(HW - .7, 1.9, .55);

    /* 문 (남쪽) */
    let door = MD('door'), hinge, kpScreen;
    if (door) { hinge = byName(door, 'hinge'); kpScreen = byName(door, 'kp_screen'); }
    else { door = new THREE.Group(); hinge = new THREE.Group(); hinge.position.set(-.7, 0, 0); hinge.add(at(box(1.4, 2.45, .1, M(0x6b3d22)), .7, 1.23, .03)); door.add(hinge); kpScreen = at(box(.22, .1, .02, M(0x102030, { e: 0xff5a5a, ei: .9 })), 1.12, 1.42, .08); door.add(kpScreen); }
    const kpL = new THREE.PointLight(0xff6a6a, 1.5, 2, 2); kpL.position.set(1.1, 1.4, .4); door.add(kpL);
    door.scale.set(1, .95, 1); faceCenter(door, -1.9, HD - .06, -1.9, 0); world.add(door);
    reg('door', door, [-1.9, 2.6], '문 비밀번호 누르기', 1.8); spark('door', [-1.9, 2.75, HD - .25]);

    return { world, wheel, arms, potLock, lid, lidX0: lid ? lid.rotation.x : 0, hinge, hingeY0: hinge.rotation.y, kpScreen, kpL };
  },

  puzzles: {
    map(a) {
      if (a.S.digits[0] != null) return a.toast('지도의 ✕ 표시를 찾았어요. 🗺️ 칸 숫자는 6!');
      a.numberPuzzle({ title: '🗺️ 보물 지도', intro: '지도 구석에 선장의 수수께끼가 적혀 있어요.', q: '“닻에서 출발해 <b>12와 18의 최대공약수</b>만큼 동쪽으로 가면 ✕가 있다!” 몇 칸을 가야 할까요?', answer: 6, len: 2,
        hints: ['12의 약수: 1, 2, 3, 4, 6, 12 / 18의 약수: 1, 2, 3, 6, 9, 18', '두 수에 모두 있는 약수(공약수) 중에서 <b>가장 큰 수</b>예요.'], okMsg: '✕ 자리를 누르자 지도 밑에서 금화 조각과 열쇠가 나왔어요!', wrong: v => `${v}칸? 그 자리엔 바다뿐이에요. 다시 생각해 봐요.`,
        onSolve: () => { a.giveItem('선장의 열쇠', '🗝️'); a.award(0, '<br>🗝️ <b>선장의 열쇠</b>도 얻었어요!'); a.done('map'); } });
    },
    potions(a) {
      if (a.S.digits[1] != null) return a.toast('산성 약병이 탁자에 나란히! 🧪 칸 숫자는 2!');
      if (!a.hasItem('선장의 열쇠')) return a.toast('찬장에 자물쇠가 걸려 있어요.<br><small>선장의 열쇠가 있어야 해요. 🗺️ 지도를 먼저 살펴봐요.</small>', 3600);
      a.pickPuzzle({ title: '🧪 약병 찬장', intro: '열쇠로 찬장을 열었어요! 쪽지: <i>“푸른 리트머스 종이를 <b>붉게</b> 바꾸는 약병만 <b>모두</b> 꺼내라.”</i>',
        items: [{ k: 'vinegar', e: '🍶', n: '식초' }, { k: 'soap', e: '🧼', n: '비눗물' }, { k: 'lemon', e: '🍋', n: '레몬즙' }, { k: 'lime', e: '🥛', n: '석회수' }, { k: 'soda', e: '🫧', n: '탄산수' }, { k: 'cleaner', e: '🧴', n: '유리 세정제' }],
        need: ['vinegar', 'lemon', 'soda'], hints: ['푸른 리트머스 종이를 붉게 바꾸는 건 <b>산성</b> 용액이에요. 신맛이 나는 것이 많아요.', '비눗물, 석회수, 유리 세정제는 붉은 리트머스 종이를 푸르게 바꾸는 <b>염기성</b> 용액이에요.'],
        okMsg: '리트머스 종이가 빨갛게! 찬장 바닥에서 금화 조각이 나왔어요.', onSolve: () => { a.award(1); a.done('potions'); if (a.refs.potLock) a.refs.potLock.visible = false; } });
    },
    orrery(a) {
      if (a.S.digits[2] != null) return a.toast('태양계 모형이 빙글빙글 돌고 있어요. 🪐 칸 숫자는 5!');
      a.orderPuzzle({ title: '🪐 태양계 모형', intro: '모형 받침에 글씨가 있어요. <i>“태양에서 <b>가까운 행성부터</b> 순서대로 끼우면 모형이 움직인다.”</i>',
        items: [['jupiter', '목성', '#e0a96d', 20, 0], ['earth', '지구', '#3a86ff', 11, 0], ['neptune', '해왕성', '#4361ee', 14, 0], ['mercury', '수성', '#b0a8a0', 7, 0]].map(([k, n, c, r, ring]) => ({ k, n, svg: planetSvg(c, r, ring) })), order: ['mercury', 'earth', 'jupiter', 'neptune'],
        hints: ['태양에서 가까운 순서: 수성 – 금성 – 지구 – 화성 – 목성 – 토성 – 천왕성 – 해왕성', '“수·금·지·화·목·토·천·해”로 외워요!'], okMsg: '철컥철컥… 모형이 돌아가며 금화 조각이 떨어졌어요!',
        onSolve: () => { a.award(2); a.done('orrery'); armsSpin = 1; } });
    },
    helm(a) {
      if (a.S.digits[3] != null) return a.toast('조타륜이 가볍게 돌아가요. ⚓ 칸 숫자는 7!');
      a.numberPuzzle({ title: '⚓ 조타륜', intro: '조타륜 가운데에 선장의 쪽지가 꽂혀 있어요.', q: '선원 4명이 오늘 잡은 물고기는 <b>5마리, 7마리, 6마리, 10마리</b>예요. 한 사람이 <b>평균</b> 몇 마리를 잡았을까요?', answer: 7, len: 2,
        hints: ['평균 = 자료 값을 모두 더한 수 ÷ 자료의 수', '(5 + 7 + 6 + 10) ÷ 4 = 28 ÷ 4'], okMsg: '조타륜이 끼익 돌아가며 금화 조각이 떨어졌어요!', wrong: v => `${v}마리? 조타륜이 꿈쩍도 안 해요.`,
        onSolve: () => { a.award(3); a.done('helm'); wheelSpin = 3; } });
    },
    chest(a) { if (!lidOpen) lidOpen = .001; a.toast('📔 보물 상자 속 선장의 일기: <b>“약수 중에서 두 수에 모두 있는 수가 공약수, 그중 가장 큰 수가 최대공약수!”</b><br><small>금화가 가득… 하지만 비밀번호 조각은 아니에요.</small>', 4800); },
    cannon(a) { a.beep(90, .4, 'sawtooth', .06); a.toast('💥 펑…은 하지 않아요! 대포알이 세 개 놓여 있어요.<br><small>지금은 탈출이 먼저!</small>', 3000); }
  },

  onFrame(dt, tt, a) {
    const r = a.refs;
    r.world.rotation.z = Math.sin(tt * .7) * .012; r.world.rotation.x = Math.sin(tt * .5) * .006;
    if (wheelSpin > 0 && r.wheel) { r.wheel.rotation.y += wheelSpin * dt; wheelSpin = Math.max(0, wheelSpin - dt * .8); }
    if (armsSpin && r.arms) r.arms.rotation.y += dt * .6;
    if (lidOpen > 0 && r.lid) { lidOpen = Math.min(1, lidOpen + dt * 1.2); r.lid.rotation.x = r.lidX0 - lidOpen * 1.1; }
    if (a.S.won) r.hinge.rotation.y = r.hingeY0 - a.S.exitOpen * 1.7;
  },
  onWin(a) { a.refs.kpScreen.material.emissive.set(0x5aff8a); a.refs.kpL.color.set(0x5aff8a); }
};
