/* 4학년 「화산섬 탐험 기지」 — 지층과 화석 · 화산과 지진 · 각도(삼각형) · 분수의 덧셈 */
const HW = 4.6, HD = 3.8, H = 3.2;
let shake = 0;
const strataSvg = `<svg viewBox="0 0 220 150" style="width:220px;display:block;margin:8px auto"><g font-family="Jua" font-size="18" fill="#ffe0b2">${[['#e6cf9e', '㉠'], ['#a1887f', '㉡'], ['#d7b98e', '㉢'], ['#6d4c41', '㉣']].map(([c, n], i) => `<rect x="20" y="${10 + i * 33}" width="150" height="33" fill="${c}" stroke="#5d4037"/><text x="185" y="${32 + i * 33}">${n}</text>`).join('')}</g><ellipse cx="60" cy="110" rx="12" ry="7" fill="#f1e3c6" stroke="#8d6e63"/></svg>`;
const layerCard = (n, c) => `<svg viewBox="0 0 72 72"><rect x="8" y="18" width="56" height="36" rx="6" fill="${c}" stroke="#5d4037" stroke-width="3"/><text x="36" y="44" font-size="20" text-anchor="middle" fill="#fff" font-family="Jua" stroke="#3e2723" stroke-width=".8">${n}</text></svg>`;

export default {
  title: '화산섬 탐험 기지', emoji: '🌋', subtitle: '4학년 · 과학 · 수학', homeUrl: '../',
  theme: { gold: '#ffb74d', night: '#1b2a1f', panel: 'rgba(27,42,31,.9)', line: 'rgba(255,183,77,.45)', box1: '#2b4232', box2: '#1d3024', btnink: '#3a1f00', btnshadow: '#c77d1a' },
  bg: 0x1b2a1f, exposure: 1.1, heroColor: 0x43a047,
  story: `<p>화산섬 탐험대의 <b>연구 기지</b>에 견학 왔어요. 그런데 쿠르릉! 땅이 흔들리더니 문이 <b>네 자리 비밀번호</b>로 잠겨 버렸어요.</p><p>기지 곳곳에 숨은 <b>용암 조각 4개</b>를 모아 비밀번호를 알아내고 탈출하세요! 반짝이는 ✨ 곳을 찾아가 보세요.</p>`,
  winText: `<p>문이 열리자 탐험대장이 달려와요. <i>“지층 순서, 화산 분출물, 삼각형의 각, 분수 덧셈까지! 너라면 우리 탐험대에 들어와도 되겠어!”</i></p>`,
  noteTip: '✨ 반짝이는 곳에 비밀이 숨어 있어요. 지진계와 창밖 화산도 살펴보세요.',
  firstToast: '쿠르릉… 문이 잠겼어요! ✨ 반짝이는 곳을 찾아가 봐요.',
  bounds: { type: 'rect', hw: HW, hd: HD }, start: { x: 0, z: 2.6, yaw: 0 },
  slots: [['🪨', '지층'], ['🌋', '화산'], ['📐', '제도대'], ['🧪', '실험대']], code: [1, 9, 6, 7],
  models: ['strata', 'volcanotable', 'anglebench', 'beakerbench', 'seismo', 'crates', 'lantern', 'door'],

  build({ THREE, scene, M, box, cyl, at, faceCenter, ctex, rnd, MD, byName, col, reg, spark }) {
    const plank = (hue, light, rep, vertical) => ctex(512, 512, (g, w, h) => { const n = 8; for (let i = 0; i < n; i++) { const p = i * w / n; g.fillStyle = `hsl(${hue + rnd(-3, 3)},${38 + rnd(-6, 6)}%,${light + rnd(-4, 4)}%)`; vertical ? g.fillRect(p, 0, w / n, h) : g.fillRect(0, p, w, h / n); g.fillStyle = '#0004'; vertical ? g.fillRect(p, 0, 3, h) : g.fillRect(0, p, w, 3); } }, rep);
    const view = ctex(1024, 512, (g, w, h) => { const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#ff8a65'); sky.addColorStop(.6, '#ffcc80'); sky.addColorStop(1, '#ffe0b2'); g.fillStyle = sky; g.fillRect(0, 0, w, h); g.fillStyle = '#8d8d8d88'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(w * .55 + rnd(-40, 80) + i * 18, h * .32 - i * 26, 40 + i * 9, 0, 7); g.fill(); } g.fillStyle = '#4e342e'; g.beginPath(); g.moveTo(w * .25, h); g.lineTo(w * .5, h * .38); g.lineTo(w * .6, h * .38); g.lineTo(w * .85, h); g.fill(); g.strokeStyle = '#ff5722'; g.lineWidth = 10; for (const dx of [-30, 10, 40]) { g.beginPath(); g.moveTo(w * .55, h * .4); g.quadraticCurveTo(w * .55 + dx, h * .6, w * .55 + dx * 2, h * .95); g.stroke(); } g.fillStyle = '#ff7043'; g.beginPath(); g.ellipse(w * .55, h * .39, 48, 10, 0, 0, 7); g.fill(); g.fillStyle = '#2e7d32'; for (let i = 0; i < 26; i++) { const x = rnd(0, w), y = h * .82 + rnd(0, 40); g.beginPath(); g.arc(x, y, rnd(25, 50), 0, 7); g.fill(); } g.fillStyle = '#1b5e20'; for (let i = 0; i < 6; i++) { const x = rnd(0, w); g.fillRect(x, h * .55, 8, h * .4); for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + 4, h * .55, 50, 10, k * .6, 0, 7); g.fill(); } } });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { map: plank(30, 40, [2, 1.6]), r: .7 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { map: plank(32, 46, [2, 1.6]), r: .9 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = H; scene.add(ceil);
    [[0, -HD, 0, HW * 2], [0, HD, Math.PI, HW * 2], [-HW, 0, Math.PI / 2, HD * 2], [HW, 0, -Math.PI / 2, HD * 2]].forEach(([x, z, ry, w]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), M(0xffffff, { map: plank(34, 52, [w / 2.4, 1], true), r: .85 })); m.position.set(x, H / 2, z); m.rotation.y = ry; scene.add(m); });
    const frame = M(0x5d4037, { r: .7 });
    const win = at(new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.5), new THREE.MeshBasicMaterial({ map: view })), 0, 1.9, -HD + .02); scene.add(win);
    for (const [w, h, x, y] of [[3.6, .1, 0, 2.68], [3.6, .1, 0, 1.12], [.1, 1.6, -1.75, 1.9], [.1, 1.6, 1.75, 1.9], [.06, 1.5, -.57, 1.9], [.06, 1.5, .57, 1.9]]) scene.add(at(box(w, h, .08, frame), x, y, -HD + .05));
    for (let x = -HW + .9; x < HW; x += 1.8) scene.add(at(box(.16, .16, HD * 2, frame), x, H - .08, 0));
    scene.add(new THREE.HemisphereLight(0xfff3e0, 0x4e342e, 1.0));
    scene.add(new THREE.AmbientLight(0xffe0b2, .4));
    const winL = new THREE.PointLight(0xff8a50, 6, 8, 2); winL.position.set(0, 2, -HD + .8); scene.add(winL);
    for (const [x, z] of [[-2.2, 0], [2.2, 0], [0, -1.9], [0, 2.0]]) { let l = MD('lantern'); if (l) { l.position.set(x, H - .62, z); scene.add(l); } const L = new THREE.PointLight(0xffd18a, 6, 6, 2); L.position.set(x, H - .95, z); scene.add(L); }

    /* 지층 표본대 (북서) */
    let st = MD('strata'), mag = null; if (st) mag = byName(st, 'magnifier'); else { st = new THREE.Group(); st.add(at(box(.6, 1.4, .4, M(0xa1887f)), 0, .7, 0)); }
    faceCenter(st, -3.6, -3.0); scene.add(st);
    reg('strata', st, [-2.8, -2.2], '지층 표본 살펴보기', 1.8); col(-3.6, -3.0, .55); spark('strata', [-3.6, 1.85, -3.0]);

    /* 화산 모형 (가운데) */
    let vt = MD('volcanotable'), smoke = null; if (vt) smoke = byName(vt, 'smoke'); else { vt = new THREE.Group(); vt.add(at(cyl(.12, .48, .5, M(0x5d4037)), 0, 1.05, 0)); }
    vt.position.set(0, 0, -.6); scene.add(vt);
    const lavaL = new THREE.PointLight(0xff5722, 3, 3, 2); lavaL.position.set(0, 1.6, -.6); scene.add(lavaL);
    reg('volcano', vt, [0, .5], '화산 모형 살펴보기', 1.7); col(0, -.6, .75); spark('volcano', [0, 1.95, -.6]);

    /* 제도대 (동쪽) */
    let ab = MD('anglebench'); if (!ab) { ab = new THREE.Group(); ab.add(at(box(1.3, .05, .8, M(0xe8eef5)), 0, .9, 0)); }
    faceCenter(ab, HW - .55, -1.2, 0, -1.2); scene.add(ab);
    reg('angle', ab, [2.9, -1.2], '제도대 살펴보기', 1.8); col(HW - .55, -1.7, .5); col(HW - .55, -.7, .5); spark('angle', [HW - .55, 1.55, -1.2]);

    /* 실험대 (서쪽) */
    let bb = MD('beakerbench'); if (!bb) { bb = new THREE.Group(); bb.add(at(box(1.6, .9, .7, M(0xeceff1)), 0, .45, 0)); }
    faceCenter(bb, -HW + .4, 1.1, 0, 1.1); scene.add(bb);
    reg('beaker', bb, [-3.0, 1.1], '실험대 비커 살펴보기', 1.8); col(-HW + .4, .6, .5); col(-HW + .4, 1.6, .5); spark('beaker', [-HW + .45, 1.55, 1.1]);

    /* 지진계 · 상자 */
    let sm = MD('seismo'); if (!sm) { sm = new THREE.Group(); sm.add(at(box(.6, .5, .45, M(0x2e7d32)), 0, .25, 0)); }
    faceCenter(sm, 3.1, -3.25, 3.1, 0); scene.add(sm);
    reg('seismo', sm, [3.1, -2.4], '지진계 살펴보기', 1.6); col(3.1, -3.25, .45);
    let cr = MD('crates'); if (!cr) { cr = new THREE.Group(); cr.add(at(box(.5, .5, .5, M(0xa1724e)), 0, .25, 0)); }
    cr.position.set(3.5, 0, 2.8); cr.rotation.y = .4; scene.add(cr); col(3.6, 2.8, .7);

    /* 문 (남쪽) */
    let door = MD('door'), hinge, kpScreen;
    if (door) { hinge = byName(door, 'hinge'); kpScreen = byName(door, 'kp_screen'); }
    else { door = new THREE.Group(); hinge = new THREE.Group(); hinge.position.set(-.7, 0, 0); hinge.add(at(box(1.4, 2.45, .1, M(0x6d4c41)), .7, 1.23, .03)); door.add(hinge); kpScreen = at(box(.22, .1, .02, M(0x102030, { e: 0xff5a5a, ei: .9 })), 1.12, 1.42, .08); door.add(kpScreen); }
    const kpL = new THREE.PointLight(0xff6a6a, 1.5, 2, 2); kpL.position.set(1.1, 1.4, .4); door.add(kpL);
    faceCenter(door, -1.6, HD - .06, -1.6, 0); scene.add(door);
    reg('door', door, [-1.6, 2.8], '문 비밀번호 누르기', 1.8); spark('door', [-1.6, 2.95, HD - .25]);

    return { scene, mag, smoke, lavaL, hinge, hingeY0: hinge.rotation.y, kpScreen, kpL };
  },

  puzzles: {
    strata(a) {
      if (a.S.digits[0] != null) return a.toast('지층 순서를 맞혔어요. 🪨 칸 숫자는 1!');
      a.orderPuzzle({ title: '🪨 지층 표본', intro: `표본 상자 쪽지: <i>“지층이 <b>먼저 쌓인 것부터</b> 순서대로 골라 보렴.”</i>${strataSvg}`,
        items: [['a', '㉠', '#e6cf9e'], ['b', '㉡', '#a1887f'], ['c', '㉢', '#d7b98e'], ['d', '㉣', '#6d4c41']].map(([k, n, c]) => ({ k, n: n + ' 층', svg: layerCard(n, c) })), order: ['d', 'c', 'b', 'a'],
        hints: ['지층은 물에 실려 온 자갈·모래·진흙이 <b>아래에서 위로</b> 차곡차곡 쌓여 만들어져요.', '그래서 보통 <b>맨 아래층</b>이 가장 먼저 쌓였어요. ㉣부터!'],
        okMsg: '딸깍! 표본 상자가 열리고 용암 조각과 돋보기가 나왔어요.', onSolve: () => { a.giveItem('돋보기', '🔍'); a.award(0, '<br>🔍 <b>돋보기</b>도 얻었어요!'); a.done('strata'); if (a.refs.mag) a.refs.mag.visible = false; } });
    },
    volcano(a) {
      if (a.S.digits[1] != null) return a.toast('화산 모형에서 연기가 몽글몽글. 🌋 칸 숫자는 9!');
      a.pickPuzzle({ title: '🌋 화산 모형', intro: '모형 받침의 쪽지: <i>“화산이 분출할 때 나오는 물질을 <b>모두</b> 골라라.”</i>',
        items: [{ k: 'lava', e: '🔥', n: '용암' }, { k: 'sea', e: '🌊', n: '바닷물' }, { k: 'ash', e: '🌫️', n: '화산재' }, { k: 'sand', e: '🏖️', n: '모래사장' }, { k: 'gas', e: '💨', n: '화산 가스' }, { k: 'snow', e: '❄️', n: '눈' }, { k: 'rock', e: '🪨', n: '화산 암석 조각' }],
        need: ['lava', 'ash', 'gas', 'rock'], hints: ['화산 분출물에는 고체·액체·기체가 모두 있어요.', '액체: 용암 / 기체: 화산 가스 / 고체: 화산재, 화산 암석 조각'],
        okMsg: '부글부글! 화산 모형 꼭대기에서 용암 조각이 튀어나왔어요.', onSolve: () => { a.award(1); a.done('volcano'); a.refs.lavaL.intensity = 8; } });
    },
    angle(a) {
      if (a.S.digits[2] != null) return a.toast('제도대의 서랍이 열려 있어요. 📐 칸 숫자는 6!');
      a.numberPuzzle({ title: '📐 제도대', intro: '각도기 옆에 삼각형 그림과 쪽지가 있어요.', q: '<svg viewBox="0 0 200 110" style="width:200px;display:block;margin:4px auto"><polygon points="15,100 185,100 70,15" fill="#e3f2fd" stroke="#1565c0" stroke-width="3"/><text x="28" y="94" font-family="Jua" font-size="16" fill="#1565c0">50°</text><text x="150" y="94" font-family="Jua" font-size="16" fill="#1565c0">70°</text><text x="62" y="40" font-family="Jua" font-size="18" fill="#c62828">?</text></svg>삼각형의 두 각이 <b>50°</b>와 <b>70°</b>예요. 나머지 한 각은 몇 도일까요?', answer: 60, len: 3,
        hints: ['삼각형 세 각의 크기를 모두 더하면 <b>180°</b>예요.', '180 − 50 − 70 = ?'], okMsg: '찰칵! 제도대 서랍에서 용암 조각이 나왔어요.', wrong: v => `${v}°? 각도기가 고개를 저어요. 다시 계산해 봐요.`,
        onSolve: () => { a.award(2); a.done('angle'); } });
    },
    beaker(a) {
      if (a.S.digits[3] != null) return a.toast('비커 물을 합쳤어요. 🧪 칸 숫자는 7!');
      if (!a.hasItem('돋보기')) return a.toast('비커 눈금이 너무 작아서 안 보여요.<br><small>크게 볼 수 있는 물건이 있으면 좋겠어요… 🪨 지층 표본 상자를 살펴봐요.</small>', 3800);
      a.numberPuzzle({ title: '🧪 실험대', intro: '🔍 돋보기로 비커 눈금을 읽었어요!', q: '비커 ㉮에는 물이 <b>3/8 L</b>, 비커 ㉯에는 <b>4/8 L</b> 들어 있어요. 두 비커의 물을 큰 통에 모두 부으면 몇/8 L일까요?<br><small>분자(위의 수)만 눌러요.</small>', answer: 7, len: 1,
        hints: ['분모가 같은 분수끼리 더할 때는 <b>분모는 그대로</b>, 분자끼리 더해요.', '3/8 + 4/8 = (3 + 4)/8'], okMsg: '보글보글! 큰 통 바닥에서 용암 조각이 떠올랐어요.', wrong: v => `${v}/8 L? 눈금이 맞지 않아요. 다시 계산해 봐요.`,
        onSolve: () => { a.award(3); a.done('beaker'); } });
    },
    seismo(a) { shake = 1.2; a.toast('📈 지진계 바늘이 흔들려요!<br><small>지진이 나면 탁자 밑으로 들어가 머리를 보호하고, 흔들림이 멈추면 넓은 곳으로 대피해요.</small>', 4600); }
  },

  onFrame(dt, tt, a) {
    const r = a.refs;
    if (r.smoke) { r.smoke.position.y = Math.sin(tt * 1.3) * .03; r.smoke.rotation.y += dt * .4; }
    r.lavaL.intensity += ((a.S.digits[1] != null ? 8 : 3) + Math.sin(tt * 7) * .8 - r.lavaL.intensity) * .1;
    if (shake > 0) { shake = Math.max(0, shake - dt); r.scene.position.x = Math.sin(tt * 40) * .02 * shake; } else r.scene.position.x = 0;
    if (a.S.won) r.hinge.rotation.y = r.hingeY0 - a.S.exitOpen * 1.7;
  },
  onWin(a) { a.refs.kpScreen.material.emissive.set(0x5aff8a); a.refs.kpL.color.set(0x5aff8a); }
};
