/* 1학년 「장난감 나라」 — 수 세기 · 여러 가지 모양 · 모으기(덧셈) · 낱말 만들기 */
const HW = 4.5, HD = 3.8, H = 3.2;
let trainRun = 0, rock = 0;
const letterSvg = (ch, c) => `<svg viewBox="0 0 72 72"><rect x="6" y="6" width="60" height="60" rx="10" fill="${c}"/><rect x="6" y="6" width="60" height="60" rx="10" fill="none" stroke="#0002" stroke-width="4"/><text x="36" y="50" font-size="38" text-anchor="middle" fill="#fff" font-family="Jua, sans-serif">${ch}</text></svg>`;

export default {
  title: '장난감 나라', emoji: '🧸', subtitle: '1학년 · 수학 · 국어', homeUrl: '../',
  theme: { gold: '#ffb703', night: '#1d3557', panel: 'rgba(29,53,87,.9)', line: 'rgba(255,183,3,.45)', box1: '#25466e', box2: '#1b355a', btnink: '#3a2600', btnshadow: '#c98600' },
  bg: 0x8ecae6, exposure: 1.0, heroColor: 0xef4444,
  story: `<p>장난감 나라에 놀러 왔어요. 그런데 문이 <b>잠겼어요!</b> 🔒</p><p>반짝이는 ✨ 장난감을 찾아가 문제를 풀면 <b>숫자</b>가 나와요. 숫자 4개를 모으면 문이 열려요!</p>`,
  winText: `<p>문이 활짝! 곰 인형이 손을 흔들어요. <i>“블록 세기, 공 모양, 기차 모으기, 낱말 만들기까지 다 했구나! 최고야!”</i> 👏</p>`,
  noteTip: '✨ 반짝이는 장난감을 찾아가 보세요. 흔들목마도 타 볼 수 있어요!',
  firstToast: '문이 잠겼어요! ✨ 반짝이는 장난감을 찾아요.',
  keysHelp: [['걷기', '왼쪽 화면 누르고 끌기 · W A S D'], ['둘러보기', '오른쪽 화면 끌기 · 마우스'], ['살펴보기', '노란 버튼 누르기'], ['시점 바꾸기', '👀 버튼']],
  bounds: { type: 'rect', hw: HW, hd: HD }, start: { x: 0, z: 2.6, yaw: 0 }, speed: 2.2,
  slots: [['🧱', '블록'], ['⚽', '모양'], ['🚂', '기차'], ['🔤', '글자']], code: [8, 2, 6, 3],
  models: ['toyshelf', 'shapebox', 'trainset', 'kidtable', 'rockinghorse', 'pendant', 'door'],

  build({ THREE, scene, M, box, cyl, at, faceCenter, ctex, rnd, MD, byName, col, reg, spark }) {
    const matTex = ctex(512, 512, (g, w) => { const cs = ['#ff8fab', '#ffd166', '#8ecae6', '#90be6d', '#c77dff', '#ffb4a2']; const n = 4, s = w / n; for (let i = 0; i < n; i++)for (let j = 0; j < n; j++) { g.fillStyle = cs[(i * 3 + j * 2) % cs.length]; g.fillRect(i * s, j * s, s, s); g.fillStyle = '#ffffff55'; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(i * s + (k % 2 ? 0 : s), j * s + s / 2 + (k - 1) * 20, 14, 0, 7); g.fill(); } } g.strokeStyle = '#ffffffaa'; g.lineWidth = 4; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, w); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); } }, [2.2, 1.9]);
    const wallTex = ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9bd7f5'); gr.addColorStop(1, '#d8f1ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const rb = ['#ef4444', '#fb923c', '#facc15', '#22c55e', '#3b82f6', '#a855f7']; rb.forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 14; g.beginPath(); g.arc(w * .3, h * .75, 220 - i * 14, Math.PI, 0); g.stroke(); }); g.fillStyle = '#fff'; for (let i = 0; i < 7; i++) { const x = rnd(0, w), y = rnd(30, h * .45); for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(x + k * 26, y + (k % 2) * 8, 24, 0, 7); g.fill(); } } g.fillStyle = '#fde68a'; g.fillRect(0, h * .78, w, h * .22); g.fillStyle = '#f59e0b'; for (let x = 0; x < w; x += 48) { g.beginPath(); g.moveTo(x, h * .78); g.lineTo(x + 24, h * .84); g.lineTo(x + 48, h * .78); g.fill(); } }, [2, 1]);
    const ceilTex = ctex(256, 256, (g, w) => { g.fillStyle = '#fff7ed'; g.fillRect(0, 0, w, w); g.fillStyle = '#fde047'; for (let i = 0; i < 10; i++) { const x = rnd(0, w), y = rnd(0, w), s = rnd(6, 12); g.beginPath(); for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; g.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); g.lineTo(x + Math.cos(a + Math.PI / 5) * s * .45, y + Math.sin(a + Math.PI / 5) * s * .45); } g.fill(); } }, [3, 3]);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { map: matTex, r: .8 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { map: ceilTex, r: .9 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = H; scene.add(ceil);
    [[0, -HD, 0, HW * 2], [0, HD, Math.PI, HW * 2], [-HW, 0, Math.PI / 2, HD * 2], [HW, 0, -Math.PI / 2, HD * 2]].forEach(([x, z, ry, w]) => { const t = wallTex.clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / 5, 1); t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), M(0xffffff, { map: t, r: .9 })); m.position.set(x, H / 2, z); m.rotation.y = ry; scene.add(m); });
    scene.add(new THREE.HemisphereLight(0xffffff, 0xffe4b5, 1.3));
    scene.add(new THREE.AmbientLight(0xffffff, .5));
    for (const [x, z] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) { let p = MD('pendant'); if (p) { p.position.set(x, H - 1.0, z); scene.add(p); } const L = new THREE.PointLight(0xfff1c1, 5, 7, 2); L.position.set(x, H - 1.3, z); scene.add(L); }
    /* 풍선 장식 */
    const bc = [0xef4444, 0x3b82f6, 0xfacc15, 0x22c55e, 0xa855f7];
    for (let i = 0; i < 7; i++) { const b = at(new THREE.Mesh(new THREE.SphereGeometry(.18, 16, 12), M(bc[i % 5], { r: .3 })), -HW + .4 + rnd(0, .3), 2.4 + rnd(0, .4), -1 + i * .5); b.scale.y = 1.2; scene.add(b); }

    /* 장난감 선반 (북쪽) */
    let shelf = MD('toyshelf'); if (!shelf) { shelf = new THREE.Group(); shelf.add(at(box(1.8, 1.5, .4, M(0xf5d0a9)), 0, .75, 0)); }
    faceCenter(shelf, -1.8, -HD + .25, -1.8, 0); scene.add(shelf);
    reg('shelf', shelf, [-1.8, -2.6], '장난감 선반 보기', 1.8); col(-2.3, -HD + .25, .45); col(-1.3, -HD + .25, .45); spark('shelf', [-1.8, 1.85, -HD + .3]);

    /* 모양 상자 */
    let sb = MD('shapebox'); if (!sb) { sb = new THREE.Group(); sb.add(at(box(.9, .55, .6, M(0x60a5fa)), 0, .27, 0)); }
    sb.position.set(2.0, 0, -1.7); scene.add(sb);
    reg('shapebox', sb, [2.0, -.75], '모양 상자 보기', 1.6); col(2.0, -1.7, .55); spark('shapebox', [2.0, 1.0, -1.7]);

    /* 기차 선로 (서쪽 바닥) */
    let ts = MD('trainset'), train = null; if (ts) train = byName(ts, 'train'); else { ts = new THREE.Group(); train = new THREE.Group(); train.add(at(box(.26, .14, .16, M(0xef4444)), .9, .12, 0)); ts.add(train); }
    ts.position.set(-2.7, 0, .7); scene.add(ts);
    reg('train', ts, [-1.45, .7], '기차 보기', 1.6); col(-2.7, .7, 1.05); spark('train', [-2.7, .9, .7]);

    /* 꼬마 책상 (동쪽) */
    let kt = MD('kidtable'); if (!kt) { kt = new THREE.Group(); kt.add(at(box(1.2, .05, .7, M(0xfde68a)), 0, .55, 0)); }
    faceCenter(kt, 3.4, 1.3, 0, 1.3); scene.add(kt);
    reg('table', kt, [2.4, 1.3], '글자 블록 보기', 1.7); col(3.4, .9, .45); col(3.4, 1.7, .45); spark('table', [3.4, 1.15, 1.3]);

    /* 흔들목마 */
    let horse = MD('rockinghorse'); if (!horse) { horse = new THREE.Group(); horse.add(at(new THREE.Mesh(new THREE.SphereGeometry(.25, 16, 10), M(0xfbbf24)), 0, .55, 0)); }
    horse.position.set(-3.4, 0, -2.4); horse.rotation.y = .6; scene.add(horse);
    reg('horse', horse, [-2.6, -1.8], '흔들목마 타기', 1.5); col(-3.4, -2.4, .5);

    /* 문 (남쪽) */
    let door = MD('door'), hinge, kpScreen;
    if (door) { hinge = byName(door, 'hinge'); kpScreen = byName(door, 'kp_screen'); }
    else { door = new THREE.Group(); hinge = new THREE.Group(); hinge.position.set(-.7, 0, 0); hinge.add(at(box(1.4, 2.45, .1, M(0xef4444)), .7, 1.23, .03)); door.add(hinge); kpScreen = at(box(.22, .1, .02, M(0x102030, { e: 0xff5a5a, ei: .9 })), 1.12, 1.42, .08); door.add(kpScreen); }
    const kpL = new THREE.PointLight(0xff6a6a, 1.5, 2, 2); kpL.position.set(1.1, 1.4, .4); door.add(kpL);
    faceCenter(door, 2.3, HD - .06, 2.3, 0); scene.add(door);
    reg('door', door, [2.3, 2.8], '문 숫자 누르기', 1.8); spark('door', [2.3, 2.95, HD - .25]);

    return { train, horse, hinge, hingeY0: hinge.rotation.y, kpScreen, kpL };
  },

  puzzles: {
    shelf(a) {
      if (a.S.digits[0] != null) return a.toast('블록은 8개! 🧱 칸 숫자는 8!');
      a.numberPuzzle({ title: '🧱 블록 세기', intro: '선반 가운데 칸에 블록이 있어요.', q: '<div style="font-size:34px;letter-spacing:4px;text-align:center">🟥🟦🟨🟩<br>🟪🟧🟥🟦</div>블록은 모두 <b>몇 개</b>일까요?', answer: 8, len: 1,
        hints: ['하나, 둘, 셋… 손가락으로 하나씩 짚으며 세어 봐요.', '위에 4개, 아래에 4개. 4 하고 4를 모으면?'], okMsg: '맞아요! 블록 탑에서 숫자 별이 나왔어요! ⭐', wrong: v => `${v}개? 다시 세어 볼까요?`,
        onSolve: () => { a.award(0); a.done('shelf'); } });
    },
    shapebox(a) {
      if (a.S.digits[1] != null) return a.toast('공 모양을 다 넣었어요! ⚽ 칸 숫자는 2!');
      a.pickPuzzle({ title: '⚽ 공 모양 찾기', intro: '모양 상자 쪽지: <b>“공 모양을 모두 넣어 주세요!”</b>',
        items: [{ k: 'soccer', e: '⚽', n: '축구공' }, { k: 'dice', e: '🎲', n: '주사위' }, { k: 'orange', e: '🍊', n: '귤' }, { k: 'can', e: '🥫', n: '통조림 캔' }, { k: 'gift', e: '🎁', n: '선물 상자' }, { k: 'marble', e: '🔮', n: '구슬' }],
        need: ['soccer', 'orange', 'marble'], hints: ['공 모양은 어느 쪽으로 굴려도 데굴데굴 굴러가요.', '주사위·선물 상자는 상자 모양, 캔은 둥근기둥 모양이에요.'],
        okMsg: '쏙쏙! 상자에서 숫자 별이 나왔어요! ⭐', onSolve: () => { a.award(1); a.done('shapebox'); } });
    },
    train(a) {
      if (a.S.digits[2] != null) return a.toast('칙칙폭폭! 🚂 칸 숫자는 6!');
      a.numberPuzzle({ title: '🚂 기차 놀이', intro: '빨간 기관차가 손님 칸을 끌고 있어요.', q: '<div style="font-size:32px;text-align:center">🚂 + 🚃🚃🚃🚃🚃</div>기관차 <b>1칸</b>과 손님 칸 <b>5칸</b>을 모으면 모두 몇 칸일까요?', answer: 6, len: 1,
        hints: ['1 하고 5를 모아요.', '5 다음 수는 무엇일까요?'], okMsg: '칙칙폭폭~ 기차가 출발하며 숫자 별을 떨어뜨렸어요! ⭐', wrong: v => `${v}칸? 다시 세어 봐요.`,
        onSolve: () => { a.award(2); a.done('train'); trainRun = 1; } });
    },
    table(a) {
      if (a.S.digits[3] != null) return a.toast('도토리! 🔤 칸 숫자는 3!');
      a.orderPuzzle({ title: '🔤 글자 블록', intro: '<span style="font-size:40px">🌰</span> 다람쥐가 좋아하는 열매 이름을 만들어요. 글자 블록을 순서대로 눌러요.',
        items: [['ri', '리', '#22c55e'], ['do', '도', '#ef4444'], ['ro', '로', '#a855f7'], ['to', '토', '#3b82f6']].map(([k, n, c]) => ({ k, n, svg: letterSvg(n, c) })), order: ['do', 'to', 'ri'],
        hints: ['다람쥐 🐿️ 가 볼에 가득 넣는 열매예요.', '도 - 토 - 리'], okMsg: '도토리! 딩동댕~ 숫자 별이 나왔어요! ⭐', onSolve: () => { a.award(3); a.done('table'); } });
    },
    horse(a) { rock = 2.5; a.toast('🐴 히히힝~ 흔들흔들! 재미있다!', 2200); }
  },

  onFrame(dt, tt, a) {
    const r = a.refs;
    if (trainRun && r.train) r.train.rotation.y += dt * .9;
    if (rock > 0) { rock = Math.max(0, rock - dt); r.horse.rotation.z = Math.sin(tt * 6) * .18 * Math.min(1, rock); } else r.horse.rotation.z = 0;
    if (a.S.won) r.hinge.rotation.y = r.hingeY0 - a.S.exitOpen * 1.7;
  },
  onWin(a) { a.refs.kpScreen.material.emissive.set(0x5aff8a); a.refs.kpL.color.set(0x5aff8a); }
};
