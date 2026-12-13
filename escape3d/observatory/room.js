/* 6학년 「한밤의 천문대」 — 달의 위상 · 비례배분 · 원의 넓이 · 계절의 변화 */
const R = 6.5, H = 4.2;
let animDrawer = 0;

function moonCanvas(g, s, ph) { const c = s / 2, r = s * .4; g.fillStyle = '#10163a'; g.fillRect(0, 0, s, s); g.fillStyle = '#3a3f5c'; g.beginPath(); g.arc(c, c, r, 0, 7); g.fill(); g.fillStyle = '#fff3c4'; g.beginPath(); if (ph === 'full') { g.arc(c, c, r, 0, 7); } else if (ph === 'first') { g.arc(c, c, r, -Math.PI / 2, Math.PI / 2); } else if (ph === 'last') { g.arc(c, c, r, Math.PI / 2, Math.PI * 1.5); } else { g.arc(c, c, r, -Math.PI / 2, Math.PI / 2); g.fill(); g.fillStyle = '#3a3f5c'; g.beginPath(); g.ellipse(c, c, r * .62, r, 0, 0, 7); } g.fill(); }
function moonSvg(k) { const r = 30, c = 36; let lit = ''; if (k === 'full') lit = `<circle cx="${c}" cy="${c}" r="${r}" fill="#fff3c4"/>`; else if (k === 'first') lit = `<path d="M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}Z" fill="#fff3c4"/>`; else if (k === 'last') lit = `<path d="M${c} ${c - r}A${r} ${r} 0 0 0 ${c} ${c + r}Z" fill="#fff3c4"/>`; else lit = `<path d="M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}Z" fill="#fff3c4"/><ellipse cx="${c}" cy="${c}" rx="${r * .62}" ry="${r}" fill="#3a3f5c"/>`; return `<svg viewBox="0 0 72 72"><rect width="72" height="72" rx="10" fill="#10163a"/><circle cx="${c}" cy="${c}" r="${r}" fill="#3a3f5c"/>${lit}</svg>`; }
function chartCanvas(reveal) { return (g, w, h) => { g.fillStyle = '#0e1638'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffc85a'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); g.strokeStyle = '#ffffff22'; g.lineWidth = 1; for (let i = 1; i < 8; i++) { g.beginPath(); g.arc(w / 2, h / 2, i * 42, 0, 7); g.stroke(); } const cons = [[[120, 90], [170, 120], [220, 100], [260, 140], [300, 130], [330, 180], [290, 200]], [[520, 80], [560, 140], [600, 110], [650, 160]], [[140, 330], [190, 300], [240, 340], [200, 380]], [[540, 300], [600, 330], [650, 290], [700, 350], [620, 380]]]; g.strokeStyle = '#9fb4ff88'; g.lineWidth = 2; cons.forEach(cn => { g.beginPath(); cn.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); cn.forEach(([x, y]) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }); }); g.fillStyle = '#ffc85a'; g.font = '28px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('별지기의 별자리 지도', w / 2, h - 24); if (reveal) { g.fillStyle = 'rgba(120,255,200,.92)'; g.shadowColor = '#5fffc0'; g.shadowBlur = 18; g.font = '34px Jua, sans-serif'; g.fillText('둥근 창문의 반지름은 10cm', w / 2, h / 2 - 20); g.fillText('창문의 넓이를 구하라! (원주율 3.14)', w / 2, h / 2 + 28); g.shadowBlur = 0; } }; }

export default {
  title: '한밤의 천문대', emoji: '🔭', subtitle: '6학년 · 과학 · 수학', homeUrl: '../',
  story: `<p>별지기 할머니의 천문대를 구경하다가 깜빡 잠이 들었어요. 눈을 떠 보니 밤이고, 문이 <b>네 자리 비밀번호</b>로 잠겨 있어요!</p><p>천문대 곳곳에 숨은 <b>별 조각 4개</b>를 모으면 비밀번호가 완성돼요. 반짝이는 ✨ 곳을 찾아가 살펴보세요.</p>`,
  winText: `<p>문밖으로 새벽빛이 들어와요. 별지기 할머니가 웃으며 말해요. <i>“달의 모양, 비례배분, 원의 넓이, 계절까지… 너야말로 진짜 별지기구나!”</i></p>`,
  noteTip: '✨ 반짝이는 곳에 비밀이 숨어 있어요. 책장과 지구의에도 도움이 되는 이야기가 있어요.',
  bounds: { type: 'circle', r: R }, start: { x: 0, z: 4.6, yaw: 0 },
  slots: [['🌙', '달'], ['🗄️', '서랍'], ['🗺️', '지도'], ['🔭', '망원경']], code: [4, 7, 9, 2],
  models: ['telescope', 'desk', 'chair', 'cabinet', 'door', 'globe', 'shelf', 'lamp'],

  build({ THREE, scene, M, box, cyl, at, faceCenter, ctex, rnd, MD, byName, col, reg, spark }) {
    const woodTex = ctex(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { const y = i * h / 8; g.fillStyle = `hsl(${24 + rnd(-3, 3)},${42 + rnd(-6, 6)}%,${26 + rnd(-4, 5)}%)`; g.fillRect(0, y, w, h / 8); g.strokeStyle = '#0004'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(0,0,0,${rnd(.03, .09)})`; g.lineWidth = 1; g.beginPath(); const yy = y + rnd(4, h / 8 - 4); g.moveTo(0, yy); g.bezierCurveTo(w * .3, yy + rnd(-4, 4), w * .6, yy + rnd(-4, 4), w, yy); g.stroke(); } g.fillStyle = '#0003'; g.fillRect(rnd(0, w), y, 3, h / 8); } }, [5, 5]);
    const wallTex = ctex(512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1b2457'); gr.addColorStop(1, '#141a42'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff10'; g.lineWidth = 2; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let i = 0; i < 40; i++) { const x = rnd(0, w), y = rnd(0, h * .7), s = rnd(2, 5); g.fillStyle = `rgba(255,220,140,${rnd(.25, .6)})`; g.beginPath(); for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; g.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); g.lineTo(x + Math.cos(a + Math.PI / 5) * s * .45, y + Math.sin(a + Math.PI / 5) * s * .45); } g.fill(); } g.fillStyle = '#5a3a22'; g.fillRect(0, h * .76, w, h * .24); g.fillStyle = '#ffc85a55'; g.fillRect(0, h * .76, w, 6); }, [10, 1]);
    const domeTex = ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05081a'); gr.addColorStop(1, '#16205a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.2, .95)})`; const s = Math.random() < .06 ? 2.4 : 1.1; g.fillRect(rnd(0, w), rnd(0, h), s, s); } g.globalAlpha = .18; for (let i = 0; i < 6; i++) { const r = g.createRadialGradient(rnd(0, w), rnd(0, h * .6), 0, rnd(0, w), rnd(0, h * .6), rnd(80, 200)); r.addColorStop(0, '#8a7bff'); r.addColorStop(1, '#0000'); g.fillStyle = r; g.fillRect(0, 0, w, h); } g.globalAlpha = 1; });
    const rugTex = ctex(512, 512, (g, w) => { g.fillStyle = '#5b1f2e'; g.fillRect(0, 0, w, w); const c = w / 2; for (let r = 240; r > 10; r -= 34) { g.strokeStyle = r % 68 ? '#d9a441' : '#8e3446'; g.lineWidth = 10; g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); } g.fillStyle = '#ffc85a'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.arc(c + Math.cos(a) * 150, c + Math.sin(a) * 150, 9, 0, 7); g.fill(); } });
    const brass = M(0xc9953e, { r: .35, m: .8 }), darkWood = M(0x4a2c1a, { r: .6 }), wood = M(0x7a4a2a, { r: .6 }), navyMetal = M(0x26305f, { r: .4, m: .5 });

    /* 방 */
    const floor = new THREE.Mesh(new THREE.CircleGeometry(R, 72), M(0xffffff, { map: woodTex, r: .55 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 72, 1, true), M(0xffffff, { map: wallTex, side: THREE.BackSide, r: .85 })); wall.position.y = H / 2; scene.add(wall);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ map: domeTex, side: THREE.BackSide })); dome.position.y = H; scene.add(dome);
    for (let i = 0; i < 4; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(R - .04, .05, 8, 64, Math.PI), brass); rib.position.y = H; rib.rotation.y = i * Math.PI / 4; scene.add(rib); }
    [[1.0, .04], [H, .07]].forEach(([y, t]) => { const tr = new THREE.Mesh(new THREE.TorusGeometry(R - .03, t, 8, 96), brass); tr.rotation.x = Math.PI / 2; tr.position.y = y; scene.add(tr); });
    { const pts = []; for (let i = 0; i < 500; i++) { const th = Math.random() * Math.PI * 2, ph = Math.acos(rnd(.08, 1)); const r = R - .1; pts.push(Math.cos(th) * Math.sin(ph) * r, H + Math.cos(ph) * r, Math.sin(th) * Math.sin(ph) * r); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xfff6dd, size: .05, sizeAttenuation: true }))); }
    const moon = new THREE.Mesh(new THREE.SphereGeometry(.45, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff3c4 })); moon.position.set(-2.2, H + 5.2, -2.6); scene.add(moon);
    const rug = new THREE.Mesh(new THREE.CircleGeometry(2.4, 48), M(0xffffff, { map: rugTex, r: .95 })); rug.rotation.x = -Math.PI / 2; rug.position.y = .005; scene.add(rug);
    scene.add(new THREE.HemisphereLight(0x8d9bff, 0x2a1a10, .9));
    scene.add(new THREE.AmbientLight(0x404a80, .5));
    function lamp(x, z) { let g = MD('lamp'); if (!g) { g = new THREE.Group(); g.add(at(cyl(.18, .22, .06, brass), 0, .03, 0)); g.add(at(cyl(.025, .025, 1.5, brass, 8), 0, .78, 0)); g.add(at(cyl(.18, .3, .3, M(0xffe2a0, { e: 0xffb347, ei: .9 })), 0, 1.6, 0)); } const L = new THREE.PointLight(0xffc07a, 9, 8, 2); L.position.y = 1.5; g.add(L); g.position.set(x, 0, z); scene.add(g); col(x, z, .3); }
    lamp(-4.3, 3.9); lamp(4.4, 3.8); lamp(3.1, -5.3);

    /* 망원경 (가운데) */
    let tel = MD('telescope');
    if (!tel) { tel = new THREE.Group(); tel.add(at(cyl(.55, .7, .25, navyMetal), 0, .12, 0)); tel.add(at(cyl(.22, .3, 1.1, navyMetal), 0, .75, 0)); tel.add(at(box(.5, .3, .5, brass), 0, 1.38, 0)); const tube = new THREE.Group(); tube.add(at(cyl(.24, .3, 2.8, M(0x3a4fa8, { r: .35, m: .6 })), 0, .4, 0)); tube.add(at(cyl(.32, .32, .22, brass), 0, 1.75, 0)); tube.add(at(cyl(.07, .07, .35, brass, 12), 0, -1.1, 0)); tube.position.set(0, 1.55, 0); tube.rotation.x = -.75; tel.add(tube); }
    scene.add(tel); reg('tel', tel, [0, 0], '큰 망원경 들여다보기', 2.1); col(0, 0, .85); spark('tel', [0, 2.9, 0]);

    /* 책상 (서쪽) */
    let desk = MD('desk'); const deskModel = !!desk;
    if (!desk) { desk = new THREE.Group(); desk.add(at(box(1.8, .08, .85, wood), 0, .78, 0)); for (const [x, z] of [[-.82, -.36], [.82, -.36], [-.82, .36], [.82, .36]]) desk.add(at(box(.08, .78, .08, darkWood), x, .39, z)); }
    const dL = new THREE.PointLight(0xffd59a, 6, 4, 2); dL.position.set(-.6, 1.25, -.1); desk.add(dL);
    ['cres', 'first', 'full', 'last'].sort(() => Math.random() - .5).forEach((ph, i) => { const t = ctex(128, 128, (g, w) => moonCanvas(g, w, ph)); const p = new THREE.Mesh(new THREE.PlaneGeometry(.24, .24), M(0xffffff, { map: t, r: .8 })); p.rotation.x = -Math.PI / 2; p.rotation.z = rnd(-.2, .2); p.position.set(deskModel ? -.42 + i * .26 : -.3 + i * .3, deskModel ? .81 : .825, deskModel ? .06 : .1); desk.add(p); });
    let chair = MD('chair'); if (chair) { chair.position.set(.15, 0, .85); chair.rotation.y = Math.PI + .3; desk.add(chair); }
    faceCenter(desk, -5.4, 0.2); scene.add(desk);
    reg('desk', desk, [-4.4, 0.2], '책상 위 달 카드 살펴보기'); col(-5.4, -.45, .6); col(-5.4, .85, .6); spark('desk', [-5.0, 1.35, .2]);

    /* 서랍장 (북서) */
    let cab = MD('cabinet'), drawer, torchMesh;
    if (cab) { drawer = byName(cab, 'drawer'); torchMesh = byName(cab, 'torch'); }
    else { cab = new THREE.Group(); cab.add(at(box(1.1, 1.15, .55, darkWood), 0, .58, 0)); drawer = new THREE.Group(); drawer.add(at(box(.96, .3, .5, wood), 0, 0, 0)); drawer.position.set(0, .82, .04); cab.add(drawer); torchMesh = new THREE.Group(); drawer.add(torchMesh); }
    const drawerZ0 = drawer.position.z;
    faceCenter(cab, -3.7, -4.8); scene.add(cab);
    reg('cab', cab, [-3.1, -4.0], '잠긴 서랍 열어 보기'); col(-3.7, -4.8, .7); spark('cab', [-3.5, 1.6, -4.5]);

    /* 별자리 지도 (북쪽 벽) */
    const chartPlain = ctex(800, 500, chartCanvas(false)), chartLit = ctex(800, 500, chartCanvas(true));
    const chartMat = M(0xffffff, { map: chartPlain, r: .9 });
    const chart = new THREE.Group(); chart.add(at(box(2.8, 1.85, .06, darkWood), 0, 1.95, -.02)); chart.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.62), chartMat), 0, 1.95, .015));
    faceCenter(chart, 0, -6.36); scene.add(chart);
    reg('chart', chart, [0, -5.5], '별자리 지도 살펴보기', 1.9); spark('chart', [0, 3.1, -6.1]);

    /* 지구의 (북동) */
    const gt = ctex(256, 128, (g, w, h) => { g.fillStyle = '#2b6cb0'; g.fillRect(0, 0, w, h); g.fillStyle = '#48a868'; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(rnd(0, w), rnd(20, h - 20), rnd(10, 34), rnd(8, 22), rnd(0, 3), 0, 7); g.fill(); } });
    let globe = MD('globe'), ball;
    if (globe) { ball = byName(globe, 'globe_ball'); ball.material = M(0xffffff, { map: gt, r: .45 }); }
    else { globe = new THREE.Group(); globe.add(at(cyl(.03, .03, .7, brass, 8), 0, .42, 0)); ball = at(new THREE.Mesh(new THREE.SphereGeometry(.3, 28, 18), M(0xffffff, { map: gt, r: .5 })), 0, 1.0, 0); ball.rotation.z = .41; globe.add(ball); }
    globe.position.set(4.3, 0, -3.6); globe.rotation.y = -.6; scene.add(globe);
    reg('globe', globe, [3.6, -3.0], '지구의 돌려 보기', 1.7); col(4.3, -3.6, .4);

    /* 책장 (동쪽) */
    let shelf = MD('shelf');
    if (!shelf) { shelf = new THREE.Group(); shelf.add(at(box(1.9, 2.3, .45, darkWood), 0, 1.15, -.02)); }
    faceCenter(shelf, 5.7, -.6); scene.add(shelf);
    reg('shelf', shelf, [4.8, -.5], '책장 살펴보기', 1.8); col(5.6, -1.3, .55); col(5.6, .1, .55);

    /* 문 (남쪽) */
    let door = MD('door'), hinge, kpScreen;
    if (door) { hinge = byName(door, 'hinge'); kpScreen = byName(door, 'kp_screen'); }
    else { door = new THREE.Group(); door.add(at(box(1.8, 2.75, .1, darkWood), 0, 1.37, -.04)); hinge = new THREE.Group(); hinge.position.set(-.7, 0, 0); hinge.add(at(box(1.4, 2.45, .1, M(0x6b3d22, { r: .55 })), .7, 1.23, .03)); door.add(hinge); kpScreen = at(box(.22, .1, .02, M(0x102030, { e: 0xff5a5a, ei: .9 })), 1.12, 1.42, .08); door.add(kpScreen); }
    const kpL = new THREE.PointLight(0xff6a6a, 1.5, 2, 2); kpL.position.set(1.1, 1.4, .4); door.add(kpL);
    faceCenter(door, 0, 6.42); scene.add(door);
    reg('door', door, [0, 5.5], '문 비밀번호 누르기', 1.9); spark('door', [0, 2.95, 6.2]);

    return { drawer, drawerZ0, torchMesh, chartMat, chartLit, ball, hinge, hingeY0: hinge.rotation.y, kpScreen, kpL };
  },

  puzzles: {
    desk(a) {
      if (a.S.digits[0] != null) return a.toast('달 카드가 순서대로 놓여 있어요. 🌙 칸 숫자는 4!');
      a.orderPuzzle({ title: '🌙 책상 위 달 카드', intro: '할머니의 쪽지: <i>“음력 한 달 동안 저녁 하늘의 달이 보이는 순서대로 놓아 보렴. 음력 2~3일 무렵부터 시작이란다.”</i>',
        items: [['cres', '초승달'], ['first', '상현달'], ['full', '보름달'], ['last', '하현달']].map(([k, n]) => ({ k, n, svg: moonSvg(k) })), order: ['cres', 'first', 'full', 'last'],
        hints: ['달은 오른쪽부터 차올라요. 오른쪽이 가늘게 빛나는 달이 처음이에요.', '음력 7~8일 무렵 오른쪽 반달(상현달) → 15일 무렵 보름달 → 22~23일 무렵 왼쪽 반달(하현달)'],
        okMsg: '딸깍! 책상 서랍 밑에서 별 조각이 굴러 나왔어요.', onSolve: () => { a.award(0, ' — 달이 오른쪽부터 차오르는 순서를 맞혔어요'); a.done('desk'); } });
    },
    cab(a) {
      if (a.S.digits[1] != null) return a.toast('서랍은 이미 열려 있어요.');
      a.numberPuzzle({ title: '🗄️ 잠긴 서랍', intro: '서랍에 숫자 자물쇠가 달려 있고, 쪽지가 붙어 있어요.', q: '별사탕 <b>35개</b>를 형과 동생이 <b>3 : 4</b>로 나누어 가지려고 해요. 동생은 몇 개를 가질까요?', answer: 20, len: 2,
        hints: ['전체 35개를 3 + 4 = 7묶음으로 나눈다고 생각해요.', '한 묶음은 35 ÷ 7 = 5개. 동생은 그중 4묶음이에요.'], okMsg: '철컥! 서랍이 열렸어요.', wrong: v => `${v}개? 자물쇠가 꿈쩍도 안 해요.`,
        onSolve: () => { a.giveItem('손전등', '🔦'); a.award(1, '<br>🔦 서랍 안에서 <b>손전등</b>도 찾았어요!'); a.done('cab'); animDrawer = 1; } });
    },
    chart(a) {
      if (a.S.digits[2] != null) return a.toast('별자리 지도에 원 문제가 빛나고 있어요. 🗺️ 칸 숫자는 9!');
      if (!a.hasItem('손전등')) return a.toast('지도가 너무 어두워서 잘 안 보여요.<br><small>빛을 비출 물건이 필요할 것 같아요…</small>', 3400);
      if (!a.S.torchOn) a.setTorch(true);
      const m = a.refs.chartMat; m.map = a.refs.chartLit; m.emissive.set(0x1a6b4f); m.emissiveIntensity = .25; m.needsUpdate = true;
      a.numberPuzzle({ title: '🗺️ 별자리 지도', intro: '손전등을 비추자 숨어 있던 초록 글씨가 나타났어요!', q: '둥근 창문의 반지름은 <b>10cm</b>예요. 창문의 넓이는 몇 cm²일까요? (원주율 3.14)', answer: 314, len: 3,
        hints: ['원의 넓이 = 반지름 × 반지름 × 원주율', '10 × 10 × 3.14 를 계산해요.'], okMsg: '지도 뒤에서 별 조각이 툭 떨어졌어요!', wrong: v => `${v}cm²? 글씨가 다시 흐려졌다가 돌아와요. 다시 계산해 봐요.`,
        onSolve: () => { a.award(2); a.done('chart'); } });
    },
    tel(a) {
      if (a.S.digits[3] != null) return a.toast('망원경 렌즈에 별 조각이 반짝여요. 🔭 칸 숫자는 2!');
      a.quizPuzzle({ title: '🔭 큰 망원경', intro: '렌즈를 들여다보니 글자가 떠올라요. <b>세 문제를 연달아</b> 맞히면 렌즈가 열린대요.',
        qs: [['태양의 남중 고도가 가장 높은 계절은?', ['봄', '여름', '가을', '겨울'], 1], ['낮의 길이가 가장 짧은 계절은?', ['봄', '여름', '가을', '겨울'], 3], ['우리나라에 계절이 바뀌는 까닭은?', ['지구가 스스로 돌아서', '지구의 자전축이 기울어진 채 태양 둘레를 돌아서', '달이 지구 둘레를 돌아서', '태양이 지구 둘레를 돌아서'], 1]],
        hints: ['남중 고도가 높을수록 그림자는 짧고, 낮은 길어요.', '지구의를 살펴보세요. 축이 비스듬히 기울어져 있어요.'], okMsg: '렌즈가 스르륵 열리며 별 조각이 나왔어요!', onSolve: () => { a.award(3); a.done('tel'); } });
    },
    globe(a) { a.refs.ball.userData.spin = 2.5; a.toast('지구의를 돌렸어요. 축이 <b>23.5°</b> 비스듬히 기울어져 있네요.<br><small>이렇게 기운 채로 태양 둘레를 돌아요.</small>', 4000); },
    shelf(a) { a.toast('📕 「원과 친해지기」 책을 펼쳤어요.<br><small>“원주율은 약 3.14 — 원의 넓이는 반지름 × 반지름 × 원주율”</small>', 4200); }
  },

  onFrame(dt, tt, a) {
    const r = a.refs, b = r.ball;
    if (b.userData.spin) { b.rotation.y += b.userData.spin * dt; b.userData.spin *= .985; if (b.userData.spin < .05) b.userData.spin = 0; }
    if (animDrawer && r.drawer.position.z < r.drawerZ0 + .36) { r.drawer.position.z += dt * .8; if (r.drawer.position.z >= r.drawerZ0 + .36) setTimeout(() => { r.torchMesh.visible = false; }, 600); }
    if (a.S.won) r.hinge.rotation.y = r.hingeY0 - a.S.exitOpen * 1.7;
  },
  onWin(a) { a.refs.kpScreen.material.emissive.set(0x5aff8a); a.refs.kpL.color.set(0x5aff8a); }
};
