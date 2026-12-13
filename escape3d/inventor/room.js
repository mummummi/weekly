/* 6학년 「비밀 발명가 연구실」 — 전기의 이용 · 연소와 소화 · 각기둥 · 비와 비율 */
const HW = 4.6, HD = 3.8, H = 3.3;
let power = false, safeOpen = 0, gearSpin = 0;

export default {
  title: '비밀 발명가 연구실', emoji: '💡', subtitle: '6학년 · 과학 · 수학', homeUrl: '../',
  theme: { gold: '#facc15', night: '#0f1e2e', panel: 'rgba(15,30,46,.9)', line: 'rgba(250,204,21,.4)', box1: '#18324a', box2: '#10253a', btnink: '#2a2200', btnshadow: '#b48a00' },
  bg: 0x0f1e2e, exposure: 1.1, heroColor: 0xf97316,
  story: `<p>유명한 발명가의 <b>비밀 연구실</b>에 견학을 왔어요. 그런데 정전! 불이 깜빡이더니 문이 <b>네 자리 비밀번호</b>로 잠겨 버렸어요.</p><p>연구실 곳곳의 <b>톱니 조각 4개</b>를 모아 비밀번호를 알아내세요. 반짝이는 ✨ 곳을 찾아가 보세요.</p>`,
  winText: `<p>문이 열리자 발명가가 박수를 쳐요. <i>“전기 회로, 연소의 조건, 각기둥, 비율까지! 너도 오늘부터 우리 연구실의 꼬마 발명가야!”</i></p>`,
  noteTip: '✨ 반짝이는 곳에 비밀이 숨어 있어요. 작업대의 로봇과 책장도 살펴보세요.',
  firstToast: '정전이에요! 문이 잠겼어요. ✨ 반짝이는 곳을 찾아가 봐요.',
  bounds: { type: 'rect', hw: HW, hd: HD }, start: { x: 0, z: 2.6, yaw: 0 },
  slots: [['⚡', '회로판'], ['🔥', '실험대'], ['📦', '각기둥'], ['🔐', '금고']], code: [3, 1, 8, 5],
  models: ['circuit', 'burntable', 'prismshelf', 'safe', 'workbench', 'shelf', 'pendant', 'door'],

  build({ THREE, scene, M, box, cyl, at, faceCenter, ctex, rnd, MD, byName, col, reg, spark }) {
    const floorTex = ctex(512, 512, (g, w) => { g.fillStyle = '#8b95a3'; g.fillRect(0, 0, w, w); for (let i = 0; i < 2000; i++) { g.fillStyle = `rgba(${rnd(60, 160) | 0},${rnd(60, 160) | 0},${rnd(70, 170) | 0},.15)`; g.fillRect(rnd(0, w), rnd(0, w), 2, 2); } g.strokeStyle = '#0003'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, w); g.stroke(); g.beginPath(); g.moveTo(0, i * w / 4); g.lineTo(w, i * w / 4); g.stroke(); } g.fillStyle = '#facc15'; for (let x = 0; x < w; x += 40) { g.save(); g.translate(x, w - 24); g.fillRect(0, 0, 20, 24); g.restore(); } }, [2.3, 1.9]);
    const wallTex = ctex(1024, 512, (g, w, h) => { g.fillStyle = '#1e3a4f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7dd3fc55'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { const x = rnd(40, w - 200), y = rnd(30, h * .5); g.strokeRect(x, y, rnd(80, 160), rnd(50, 100)); g.beginPath(); g.arc(x + 40, y + 30, 18, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, y + 80); g.lineTo(x + 140, y + 10); g.stroke(); } g.fillStyle = '#7dd3fc88'; g.font = '22px Jua, sans-serif'; ['F = ma', '⚙️ 설계도 #7', 'E = 💡', '직렬? 병렬?'].forEach((s, i) => g.fillText(s, rnd(20, w - 160), rnd(40, h * .6))); g.fillStyle = '#334155'; g.fillRect(0, h * .74, w, h * .26); g.fillStyle = '#facc15'; g.fillRect(0, h * .74, w, 6); }, [2, 1]);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { map: floorTex, r: .8 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0x1f2937, { r: .9 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = H; scene.add(ceil);
    for (let x = -HW + 1; x < HW; x += 2) scene.add(at(cyl(.08, .08, HD * 2, M(0x64748b, { m: .7, r: .4 }), 10), x, H - .2, 0)).rotation.x = Math.PI / 2;
    [[0, -HD, 0, HW * 2], [0, HD, Math.PI, HW * 2], [-HW, 0, Math.PI / 2, HD * 2], [HW, 0, -Math.PI / 2, HD * 2]].forEach(([x, z, ry, w]) => { const t = wallTex.clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / 5, 1); t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), M(0xffffff, { map: t, r: .85 })); m.position.set(x, H / 2, z); m.rotation.y = ry; scene.add(m); });
    const hemi = new THREE.HemisphereLight(0x9fc5ff, 0x2b2b2b, .55); scene.add(hemi);
    const amb = new THREE.AmbientLight(0x7090c0, .3); scene.add(amb);
    const lamps = [];
    for (const [x, z] of [[-2, -.3], [2, -.3], [0, 2.1]]) { let p = MD('pendant'); if (p) { p.position.set(x, H - 1.0, z); scene.add(p); } const L = new THREE.PointLight(0xffe4a8, 2.5, 7, 2); L.position.set(x, H - 1.3, z); scene.add(L); lamps.push(L); }
    const emg = new THREE.PointLight(0xff3b3b, 2, 6, 2); emg.position.set(-HW + .4, H - .4, HD - .4); scene.add(emg);
    scene.add(at(new THREE.Mesh(new THREE.SphereGeometry(.08, 12, 8), M(0xff3b3b, { e: 0xff3b3b, ei: 3 })), -HW + .15, H - .4, HD - .3));

    /* 회로판 (북쪽 벽) */
    let ci = MD('circuit'), bulbs = null; if (ci) bulbs = byName(ci, 'bulbs'); else { ci = new THREE.Group(); ci.add(at(box(1.6, 1.1, .06, M(0x1f6f43)), 0, 1.5, 0)); bulbs = new THREE.Group(); bulbs.add(at(new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 8), M(0xfff7d6, { e: 0xfff2b0, ei: .05 })), .35, 1.78, .07)); ci.add(bulbs); }
    faceCenter(ci, 0, -HD + .05, 0, 0); scene.add(ci);
    const bulbL = new THREE.PointLight(0xfff2b0, 0, 4, 2); bulbL.position.set(.35, 1.8, -HD + .5); scene.add(bulbL);
    reg('circuit', ci, [0, -2.8], '회로판 살펴보기', 1.8); spark('circuit', [0, 2.3, -HD + .2]);

    /* 연소 실험대 (서쪽) */
    let bt = MD('burntable'); if (!bt) { bt = new THREE.Group(); bt.add(at(box(1.4, .06, .7, M(0x37474f)), 0, .9, 0)); }
    faceCenter(bt, -HW + .45, -1.0, 0, -1.0); scene.add(bt);
    const fl = new THREE.PointLight(0xffb347, 1.6, 2.5, 2); fl.position.set(-HW + .6, 1.2, -1.0); scene.add(fl);
    reg('burn', bt, [-2.9, -1.0], '연소 실험대 살펴보기', 1.8); col(-HW + .45, -1.5, .45); col(-HW + .45, -.5, .45); spark('burn', [-HW + .5, 1.6, -1.0]);

    /* 각기둥 진열대 (동쪽) */
    let ps = MD('prismshelf'); if (!ps) { ps = new THREE.Group(); ps.add(at(box(1.3, .9, .5, M(0x7a4a2a)), 0, .45, 0)); }
    faceCenter(ps, HW - .35, -1.4, 0, -1.4); scene.add(ps);
    reg('prism', ps, [3.0, -1.4], '각기둥 진열대 보기', 1.8); col(HW - .35, -1.9, .4); col(HW - .35, -.9, .4); spark('prism', [HW - .35, 1.65, -1.4]);

    /* 금고 (북동) */
    let sf = MD('safe'), sDoor = null, sScreen = null; if (sf) { sDoor = byName(sf, 'safe_door'); sScreen = byName(sf, 'safe_screen'); } else { sf = new THREE.Group(); sf.add(at(box(.8, .9, .7, M(0x4b5563)), 0, .45, 0)); }
    faceCenter(sf, 3.4, -HD + .45, 3.4, 0); scene.add(sf);
    reg('safe', sf, [3.4, -2.5], '발명 금고 열어 보기', 1.6); col(3.4, -HD + .45, .5); spark('safe', [3.4, 1.3, -HD + .5]);

    /* 작업대 · 책장 */
    let wb = MD('workbench'), gears = null; if (wb) gears = byName(wb, 'gears'); else { wb = new THREE.Group(); wb.add(at(box(1.8, .07, .75, M(0x7a4a2a)), 0, .88, 0)); }
    faceCenter(wb, -HW + .45, 2.0, 0, 2.0); scene.add(wb);
    reg('robot', wb, [-3.0, 2.0], '작업대 로봇 보기', 1.7); col(-HW + .45, 1.3, .5); col(-HW + .45, 2.7, .5);
    let sh = MD('shelf'); if (!sh) { sh = new THREE.Group(); sh.add(at(box(1.9, 2.3, .45, M(0x4a2c1a)), 0, 1.15, 0)); }
    faceCenter(sh, HW - .3, 1.8, 0, 1.8); scene.add(sh);
    reg('books', sh, [3.3, 1.8], '책장 살펴보기', 1.7); col(HW - .3, 1.2, .5); col(HW - .3, 2.4, .5);

    /* 문 (남쪽) */
    let door = MD('door'), hinge, kpScreen;
    if (door) { hinge = byName(door, 'hinge'); kpScreen = byName(door, 'kp_screen'); }
    else { door = new THREE.Group(); hinge = new THREE.Group(); hinge.position.set(-.7, 0, 0); hinge.add(at(box(1.4, 2.45, .1, M(0x475569)), .7, 1.23, .03)); door.add(hinge); kpScreen = at(box(.22, .1, .02, M(0x102030, { e: 0xff5a5a, ei: .9 })), 1.12, 1.42, .08); door.add(kpScreen); }
    const kpL = new THREE.PointLight(0xff6a6a, 1.5, 2, 2); kpL.position.set(1.1, 1.4, .4); door.add(kpL);
    faceCenter(door, 1.2, HD - .06, 1.2, 0); scene.add(door);
    reg('door', door, [1.2, 2.8], '문 비밀번호 누르기', 1.8); spark('door', [1.2, 2.95, HD - .25]);

    return { bulbs, bulbL, lamps, hemi, emg, fl, sDoor, sDoorY0: sDoor ? sDoor.rotation.y : 0, sScreen, gears, hinge, hingeY0: hinge.rotation.y, kpScreen, kpL };
  },

  puzzles: {
    circuit(a) {
      if (a.S.digits[0] != null) return a.toast('전구가 환하게 켜져 있어요. ⚡ 칸 숫자는 3!');
      a.quizPuzzle({ title: '⚡ 회로판', intro: '전기를 다시 들어오게 하려면 회로판의 <b>세 문제를 연달아</b> 맞혀야 해요.',
        qs: [['전구를 <b>더 밝게</b> 켜려면 전지 2개를 어떻게 연결해야 할까요?', ['전지를 직렬로 연결한다', '전지를 병렬로 연결한다'], 0], ['전구 2개를 <b>병렬</b>로 연결하고 하나를 빼면 나머지 전구는?', ['함께 꺼진다', '계속 켜져 있다'], 1], ['전기를 절약하는 방법이 <b>아닌</b> 것은?', ['안 쓰는 플러그 뽑기', '냉장고 문을 자주 열어 두기', '빈 교실의 불 끄기'], 1]],
        hints: ['전지를 <b>직렬</b>로 연결하면 전구가 더 밝아지고, 병렬로 연결하면 밝기는 비슷하지만 더 오래 켜져요.', '병렬로 연결한 전구는 하나를 빼도 다른 길로 전기가 흘러요.'],
        okMsg: '지지직… 딸깍! 전기가 들어왔어요!', onSolve: () => { a.award(0, '<br>💡 연구실에 전기가 다시 들어왔어요!'); a.done('circuit'); power = true; } });
    },
    burn(a) {
      if (a.S.digits[1] != null) return a.toast('알코올램프가 파랗게 타고 있어요. 🔥 칸 숫자는 1!');
      a.pickPuzzle({ title: '🔥 연소 실험대', intro: '실험 노트: <i>“물질이 <b>타려면</b> 꼭 필요한 조건을 <b>모두</b> 골라라.”</i>',
        items: [{ k: 'fuel', e: '🪵', n: '탈 물질' }, { k: 'water', e: '💧', n: '물' }, { k: 'oxygen', e: '💨', n: '산소' }, { k: 'co2', e: '🫧', n: '이산화 탄소' }, { k: 'heat', e: '🔥', n: '발화점 이상의 온도' }, { k: 'sand', e: '⏳', n: '모래' }],
        need: ['fuel', 'oxygen', 'heat'], hints: ['연소의 조건은 <b>세 가지</b>예요. 하나라도 없으면 불이 꺼져요.', '물·이산화 탄소·모래는 오히려 불을 끄는(소화) 데 써요.'],
        okMsg: '화르륵! 실험대 서랍에서 톱니 조각이 나왔어요.', onSolve: () => { a.award(1); a.done('burn'); } });
    },
    prism(a) {
      if (a.S.digits[2] != null) return a.toast('각기둥 진열대 정리 완료! 📦 칸 숫자는 8!');
      a.numberPuzzle({ title: '📦 각기둥 진열대', intro: '진열대에 삼각기둥, 육각기둥, 사각기둥이 놓여 있어요. 가운데 이름표에 문제가 있어요.', q: '<svg viewBox="0 0 120 110" style="width:120px;display:block;margin:4px auto"><polygon points="30,20 60,8 90,20 90,40 60,52 30,40" fill="#f9a8d4" stroke="#9d174d" stroke-width="2"/><polygon points="30,40 60,52 90,40 90,90 60,102 30,90" fill="#f472b6" stroke="#9d174d" stroke-width="2"/><line x1="60" y1="52" x2="60" y2="102" stroke="#9d174d" stroke-width="2"/></svg>가운데 분홍색 <b>육각기둥</b>의 <b>모서리</b>는 모두 몇 개일까요?', answer: 18, len: 2,
        hints: ['위 밑면의 변, 아래 밑면의 변, 옆면이 만나는 모서리로 나누어 세어 봐요.', '각기둥의 모서리 수 = (한 밑면의 변의 수) × 3 → 6 × 3'], okMsg: '딸깍! 진열대 밑에서 톱니 조각이 나왔어요.', wrong: v => `${v}개? 다시 세어 볼까요?`,
        onSolve: () => { a.award(2); a.done('prism'); } });
    },
    safe(a) {
      if (a.S.digits[3] != null) return a.toast('금고가 활짝 열려 있어요. 🔐 칸 숫자는 5!');
      if (!power) return a.toast('금고 화면이 꺼져 있어요. 전기가 안 들어와요…<br><small>⚡ 회로판을 먼저 고쳐 봐요.</small>', 3400);
      a.numberPuzzle({ title: '🔐 발명 금고', intro: '금고 화면에 불이 들어오며 문제가 떴어요!', q: '발명 대회에 <b>40명</b>이 참가해서 <b>10명</b>이 상을 받았어요. 참가자 중 상을 받은 사람의 비율은 몇 %일까요?', answer: 25, len: 3,
        hints: ['비율 = 비교하는 양 ÷ 기준량 = 10 ÷ 40', '10/40 = 1/4 = 0.25 → 백분율은 × 100'], okMsg: '삐빅! 금고 문이 열리며 톱니 조각이 나왔어요.', wrong: v => `${v}%? 금고가 “삐—” 하고 울려요.`,
        onSolve: () => { a.award(3); a.done('safe'); safeOpen = .001; } });
    },
    robot(a) { gearSpin = 3; a.toast('🤖 “삐리리~ 나는 발명가의 조수 로봇! 직렬은 밝게, 병렬은 오래가요!”', 3600); },
    books(a) { a.toast('📗 「백분율 쉽게 알기」를 펼쳤어요.<br><small>“기준량을 100으로 볼 때의 비율 = 비율 × 100 (%)”</small>', 4200); }
  },

  onFrame(dt, tt, a) {
    const r = a.refs;
    const target = power ? 9 : (Math.sin(tt * 13) > .7 ? 2.5 : .4);
    r.lamps.forEach(L => L.intensity += (target - L.intensity) * .15);
    r.hemi.intensity = power ? 1.0 : .55; r.emg.intensity = power ? 0 : 1.5 + Math.sin(tt * 4) * 1.2;
    r.bulbL.intensity = power ? 5 : 0;
    if (r.bulbs) r.bulbs.traverse(o => { if (o.isMesh && o.material && o.material.emissiveIntensity !== undefined) o.material.emissiveIntensity = power ? 6 : .05; });
    if (r.sScreen && r.sScreen.material && r.sScreen.material.emissiveIntensity !== undefined) r.sScreen.material.emissiveIntensity = power ? 3 : .2;
    r.fl.intensity = 1.4 + Math.sin(tt * 11) * .3;
    if (safeOpen > 0 && r.sDoor) { safeOpen = Math.min(1, safeOpen + dt); r.sDoor.rotation.y = r.sDoorY0 - safeOpen * 1.6; }
    if (gearSpin > 0 && r.gears) { gearSpin = Math.max(0, gearSpin - dt); r.gears.rotation.y += dt * 2; }
    if (a.S.won) r.hinge.rotation.y = r.hingeY0 - a.S.exitOpen * 1.7;
  },
  onWin(a) { a.refs.kpScreen.material.emissive.set(0x5aff8a); a.refs.kpL.color.set(0x5aff8a); }
};
