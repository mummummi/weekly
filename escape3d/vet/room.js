/* 2학년 「동물 병원」 — 곱셈구구 · 분류하기 · 길이 재기 · 시각 읽기 */
const HW = 4.6, HD = 3.8, H = 3.1;
let wag = 0;
const clockSvg = (h, m) => { const ha = (h % 12 + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180; const t = [...Array(12)].map((_, i) => { const a = i * 30 * Math.PI / 180; return `<text x="${60 + Math.sin(a) * 38}" y="${65 - Math.cos(a) * 38}" font-size="13" text-anchor="middle" fill="#334155" font-family="Jua">${i || 12}</text>`; }).join(''); return `<svg viewBox="0 0 120 120" style="width:140px;display:block;margin:6px auto"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#5eead4" stroke-width="6"/>${t}<line x1="60" y1="60" x2="${60 + Math.sin(ha) * 25}" y2="${60 - Math.cos(ha) * 25}" stroke="#334155" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="60" x2="${60 + Math.sin(ma) * 42}" y2="${60 - Math.cos(ma) * 42}" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#334155"/></svg>`; };

export default {
  title: '동물 병원', emoji: '🐶', subtitle: '2학년 · 수학 · 통합', homeUrl: '../',
  theme: { gold: '#2dd4bf', night: '#134e4a', panel: 'rgba(19,78,74,.9)', line: 'rgba(45,212,191,.45)', box1: '#1f5f5a', box2: '#164844', btnink: '#04302b', btnshadow: '#0f8a7c' },
  bg: 0xccfbf1, exposure: 1.0, heroColor: 0x2dd4bf,
  story: `<p>동물 병원에 <b>일일 수의사</b>로 왔어요! 그런데 원장님이 외출한 사이 문이 <b>네 자리 비밀번호</b>로 잠겼어요.</p><p>병원 곳곳의 <b>발바닥 도장 4개</b>를 모으면 비밀번호가 완성돼요. 반짝이는 ✨ 곳을 찾아가 보세요!</p>`,
  winText: `<p>문이 열리자 강아지가 꼬리를 흔들며 달려와요. 원장님이 말해요. <i>“곱셈구구, 동물 분류, 키 재기, 시계 보기까지! 오늘 최고의 꼬마 수의사였어요!”</i> 🐾</p>`,
  noteTip: '✨ 반짝이는 곳을 찾아가요. 사계절 액자와 대기 의자도 눌러 보세요.',
  firstToast: '문이 잠겼어요! 🐾 반짝이는 곳을 찾아가 봐요.',
  keysHelp: [['걷기', '왼쪽 화면 누르고 끌기 · W A S D'], ['둘러보기', '오른쪽 화면 끌기 · 마우스'], ['살펴보기', '노란 버튼 누르기 · E'], ['시점 바꾸기', '👀 버튼 · V']],
  bounds: { type: 'rect', hw: HW, hd: HD }, start: { x: .4, z: 2.7, yaw: 0 }, speed: 2.3,
  slots: [['🐶', '진료대'], ['💊', '약장'], ['📏', '키 재기'], ['⏰', '접수대']], code: [2, 4, 5, 3],
  models: ['exambed', 'medcabinet', 'heightruler', 'reception', 'seasonframe', 'bench', 'pendant', 'door'],

  build({ THREE, scene, M, box, cyl, at, faceCenter, ctex, rnd, MD, byName, col, reg, spark }) {
    const tile = ctex(512, 512, (g, w) => { const n = 6, s = w / n; for (let i = 0; i < n; i++)for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? '#f0fdfa' : '#e0f2fe'; g.fillRect(i * s, j * s, s, s); } g.strokeStyle = '#94a3b833'; g.lineWidth = 3; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, w); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); } }, [3, 2.5]);
    const paw = (g, x, y, s, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, s, s * .85, 0, 0, 7); g.fill(); for (const [dx, dy] of [[-1, -1.2], [-.35, -1.6], [.35, -1.6], [1, -1.2]]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, s * .38, 0, 7); g.fill(); } };
    const wallTex = ctex(1024, 512, (g, w, h) => { g.fillStyle = '#d1fae5'; g.fillRect(0, 0, w, h); for (let i = 0; i < 22; i++) paw(g, rnd(0, w), rnd(20, h * .6), rnd(8, 14), ['#99f6e4', '#bae6fd', '#fbcfe8'][i % 3]); g.fillStyle = '#5eead4'; g.fillRect(0, h * .72, w, h * .28); g.fillStyle = '#fff'; g.fillRect(0, h * .72, w, 8); }, [2, 1]);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { map: tile, r: .45 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xf8fafc, { r: .9 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = H; scene.add(ceil);
    [[0, -HD, 0, HW * 2], [0, HD, Math.PI, HW * 2], [-HW, 0, Math.PI / 2, HD * 2], [HW, 0, -Math.PI / 2, HD * 2]].forEach(([x, z, ry, w]) => { const t = wallTex.clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / 5, 1); t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), M(0xffffff, { map: t, r: .9 })); m.position.set(x, H / 2, z); m.rotation.y = ry; scene.add(m); });
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd1fae5, 1.25));
    scene.add(new THREE.AmbientLight(0xffffff, .45));
    for (const [x, z] of [[-2, -.5], [2, -.5], [0, 2]]) { let p = MD('pendant'); if (p) { p.position.set(x, H - 1.0, z); scene.add(p); } const L = new THREE.PointLight(0xfff7e0, 5, 7, 2); L.position.set(x, H - 1.3, z); scene.add(L); }
    const sign = at(new THREE.Mesh(new THREE.PlaneGeometry(1.6, .4), M(0xffffff, { map: ctex(400, 100, (g, w, h) => { g.fillStyle = '#0f766e'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '50px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('🐾 멈뭄미 동물 병원', w / 2, 68); }) })), 1.6, 2.65, HD - .03); sign.rotation.y = Math.PI; scene.add(sign);

    /* 진료대 + 강아지 */
    let eb = MD('exambed'); if (!eb) { eb = new THREE.Group(); eb.add(at(box(1.3, .08, .65, M(0x5eead4)), 0, .82, 0)); eb.add(at(new THREE.Mesh(new THREE.SphereGeometry(.18, 16, 10), M(0xe0b07a)), 0, .98, 0)); }
    eb.position.set(-1.0, 0, -.9); scene.add(eb);
    reg('bed', eb, [-1.0, .2], '강아지 진찰하기', 1.7); col(-1.4, -.9, .45); col(-.6, -.9, .45); spark('bed', [-1.0, 1.65, -.9]);

    /* 약장 (북쪽) */
    let mc = MD('medcabinet'), lock = null; if (mc) lock = byName(mc, 'med_lock'); else { mc = new THREE.Group(); mc.add(at(box(1.2, 1.7, .45, M(0xf8fafc)), 0, .85, 0)); }
    faceCenter(mc, 1.9, -HD + .3, 1.9, 0); scene.add(mc);
    reg('med', mc, [1.9, -2.5], '약장 살펴보기', 1.8); col(1.6, -HD + .3, .4); col(2.2, -HD + .3, .4); spark('med', [1.9, 2.15, -HD + .35]);

    /* 키 재기 자 (서쪽) */
    let hr = MD('heightruler'); if (!hr) { hr = new THREE.Group(); hr.add(at(box(.35, 1.8, .06, M(0xfde047)), 0, .9, 0)); }
    faceCenter(hr, -HW + .1, -1.6, 0, -1.6); scene.add(hr);
    reg('ruler', hr, [-3.4, -1.4], '키 재기 자 보기', 1.7); col(-HW + .35, -2.1, .35); spark('ruler', [-HW + .3, 2.1, -1.6]);

    /* 접수대 (동쪽) */
    let rc = MD('reception'); if (!rc) { rc = new THREE.Group(); rc.add(at(box(2.0, 1.0, .6, M(0xa7f3d0)), 0, .5, 0)); }
    faceCenter(rc, HW - .5, 1.1, 0, 1.1); scene.add(rc);
    const wall = at(new THREE.Mesh(new THREE.CircleGeometry(.32, 32), M(0xffffff, { map: ctex(256, 256, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.strokeStyle = '#5eead4'; g.lineWidth = 16; g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 10, 0, 7); g.stroke(); g.fillStyle = '#334155'; g.font = '30px Jua'; g.textAlign = 'center'; for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; g.fillText(i, w / 2 + Math.sin(a) * 88, w / 2 - Math.cos(a) * 88 + 10); } g.strokeStyle = '#334155'; g.lineWidth = 10; g.lineCap = 'round'; const ha = 3.5 * Math.PI / 6; g.beginPath(); g.moveTo(w / 2, w / 2); g.lineTo(w / 2 + Math.sin(ha) * 50, w / 2 - Math.cos(ha) * 50); g.stroke(); g.strokeStyle = '#ef4444'; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2, w / 2); g.lineTo(w / 2, w / 2 + 80); g.stroke(); }) })), HW - .03, 2.3, 1.1); wall.rotation.y = -Math.PI / 2; scene.add(wall);
    reg('desk', rc, [2.9, 1.1], '접수대 살펴보기', 1.8); col(HW - .5, .4, .45); col(HW - .5, 1.1, .45); col(HW - .5, 1.8, .45); spark('desk', [HW - .5, 1.75, 1.1]);

    /* 사계절 액자 · 대기 의자 */
    let sf = MD('seasonframe'); if (!sf) { sf = new THREE.Group(); sf.add(at(box(1.6, .5, .06, M(0xc08457)), 0, 1.6, 0)); }
    faceCenter(sf, -2.2, -HD + .08, -2.2, 0); scene.add(sf);
    reg('season', sf, [-2.2, -2.8], '사계절 액자 보기', 1.6); col(-2.2, -HD + .2, .3);
    let bn = MD('bench'); if (!bn) { bn = new THREE.Group(); bn.add(at(box(1.4, .06, .45, M(0xfda4af)), 0, .42, 0)); }
    faceCenter(bn, -3.0, HD - .35, -3.0, 0); scene.add(bn);
    reg('bench', bn, [-3.0, 2.6], '대기 의자 보기', 1.5); col(-3.5, HD - .35, .35); col(-2.5, HD - .35, .35);

    /* 문 (남쪽) */
    let door = MD('door'), hinge, kpScreen;
    if (door) { hinge = byName(door, 'hinge'); kpScreen = byName(door, 'kp_screen'); }
    else { door = new THREE.Group(); hinge = new THREE.Group(); hinge.position.set(-.7, 0, 0); hinge.add(at(box(1.4, 2.45, .1, M(0x0f766e)), .7, 1.23, .03)); door.add(hinge); kpScreen = at(box(.22, .1, .02, M(0x102030, { e: 0xff5a5a, ei: .9 })), 1.12, 1.42, .08); door.add(kpScreen); }
    const kpL = new THREE.PointLight(0xff6a6a, 1.5, 2, 2); kpL.position.set(1.1, 1.4, .4); door.add(kpL);
    faceCenter(door, 1.6, HD - .06, 1.6, 0); door.scale.set(1, .97, 1); scene.add(door);
    reg('door', door, [1.6, 2.8], '문 비밀번호 누르기', 1.8); spark('door', [1.6, 2.85, HD - .25]);

    return { eb, lock, hinge, hingeY0: hinge.rotation.y, kpScreen, kpL };
  },

  puzzles: {
    bed(a) {
      if (a.S.digits[0] != null) return a.toast('강아지가 꼬리를 살랑살랑! 🐶 칸 숫자는 2!');
      a.numberPuzzle({ title: '🐶 강아지 진찰', intro: '다리를 다친 강아지가 친구들과 함께 왔어요. 붕대를 감아 주려면 다리 수를 알아야 해요.', q: '<div style="font-size:34px;text-align:center">🐶 🐶 🐶</div>강아지 한 마리의 다리는 <b>4개</b>예요. 강아지 <b>3마리</b>의 다리는 모두 몇 개일까요?', answer: 12, len: 2,
        hints: ['4개씩 3묶음 → 4 × 3', '4단 곱셈구구: 4 × 1 = 4, 4 × 2 = 8, 4 × 3 = ?'], okMsg: '멍멍! 강아지 목걸이에서 발바닥 도장과 약장 열쇠가 나왔어요!', wrong: v => `${v}개? 다시 세어 볼까요?`,
        onSolve: () => { a.giveItem('약장 열쇠', '🗝️'); a.award(0, '<br>🗝️ <b>약장 열쇠</b>도 얻었어요!'); a.done('bed'); wag = 3; } });
    },
    med(a) {
      if (a.S.digits[1] != null) return a.toast('약장이 열려 있어요. 💊 칸 숫자는 4!');
      if (!a.hasItem('약장 열쇠')) return a.toast('약장이 자물쇠로 잠겨 있어요.<br><small>열쇠는 어디 있을까요? 🐶 진료대의 강아지를 먼저 진찰해 봐요.</small>', 3600);
      a.pickPuzzle({ title: '💊 약장', intro: '약장 안 쪽지: <i>“이 약은 <b>다리가 4개</b>인 동물에게만 줄 수 있어요. 해당하는 동물을 <b>모두</b> 골라요.”</i>',
        items: [{ k: 'dog', e: '🐶', n: '강아지' }, { k: 'hen', e: '🐔', n: '닭' }, { k: 'cat', e: '🐱', n: '고양이' }, { k: 'duck', e: '🦆', n: '오리' }, { k: 'rabbit', e: '🐰', n: '토끼' }, { k: 'turtle', e: '🐢', n: '거북' }, { k: 'parrot', e: '🦜', n: '앵무새' }],
        need: ['dog', 'cat', 'rabbit', 'turtle'], hints: ['동물을 <b>다리 수</b>라는 기준으로 나누어 봐요.', '닭·오리·앵무새는 다리가 2개인 새예요. 거북은 다리가 4개!'],
        okMsg: '딩동! 약장 안쪽에서 발바닥 도장이 나왔어요.', onSolve: () => { a.award(1); a.done('med'); if (a.refs.lock) a.refs.lock.visible = false; } });
    },
    ruler(a) {
      if (a.S.digits[2] != null) return a.toast('키 재기 끝! 📏 칸 숫자는 5!');
      a.numberPuzzle({ title: '📏 키 재기 자', intro: '오늘 진료받은 동물들의 키를 재어 기록해요.', q: '<div style="font-size:30px;text-align:center">🐰 30cm &nbsp; 🐶 ?</div>토끼의 키는 <b>30cm</b>예요. 강아지는 토끼보다 <b>15cm 더 커요</b>. 강아지의 키는 몇 cm일까요?', answer: 45, len: 2,
        hints: ['“더 크다”는 더하기로 구해요. 30 + 15', '30 + 10 = 40, 40 + 5 = ?'], okMsg: '키 재기 자 꼭대기의 기린 인형이 발바닥 도장을 떨어뜨렸어요!', wrong: v => `${v}cm? 자를 다시 볼까요?`,
        onSolve: () => { a.award(2); a.done('ruler'); } });
    },
    desk(a) {
      if (a.S.digits[3] != null) return a.toast('예약 시간을 맞혔어요. ⏰ 칸 숫자는 3!');
      a.numberPuzzle({ title: '⏰ 접수대', intro: `예약 수첩에 쪽지가 있어요: <i>“다음 손님은 벽시계가 가리키는 시각에 와요.”</i>${clockSvg(3, 30)}`, q: '시계는 <b>몇 시 몇 분</b>일까요?<br><small>예: 2시 10분이면 2 1 0 을 눌러요.</small>', answer: 330, len: 3,
        hints: ['짧은바늘은 “시”, 긴바늘은 “분”을 알려 줘요. 짧은바늘이 3과 4 사이에 있으면 3시예요.', '긴바늘이 6을 가리키면 30분! → 3시 30분 (3 3 0)'], okMsg: '딸랑! 접수대 종이 울리고 발바닥 도장이 나왔어요.', wrong: v => `${v}? 시계를 다시 보세요.`,
        onSolve: () => { a.award(3); a.done('desk'); } });
    },
    season(a) { a.toast('🌸 봄 → 🌊 여름 → 🍂 가을 → ⛄ 겨울<br><small>동물 친구들도 계절마다 다르게 지내요. 겨울잠을 자는 친구도 있어요!</small>', 4200); },
    bench(a) { a.toast('🪑 대기 의자 위에 동물 인형이 앉아 있어요.<br><small>“순서를 기다려요!”</small>', 2600); }
  },

  onFrame(dt, tt, a) {
    const r = a.refs;
    if (wag > 0) { wag = Math.max(0, wag - dt); r.eb.rotation.y = Math.sin(tt * 18) * .02 * wag; }
    if (a.S.won) r.hinge.rotation.y = r.hingeY0 - a.S.exitOpen * 1.7;
  },
  onWin(a) { a.refs.kpScreen.material.emissive.set(0x5aff8a); a.refs.kpL.color.set(0x5aff8a); }
};
