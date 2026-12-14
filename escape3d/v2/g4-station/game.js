/* 4학년 「우주 정거장 수리」 — 방 3개 (한 방향으로 나아가는 구조)
   팔각 도킹 통로(정전·빨간 비상등, 큰 수, 자외선 숨은 글씨) → 둥근 물 순환 모듈(물의 상태 변화, 얼음 속 카드, 꺾은선그래프) → 지구가 보이는 유리 관제 돔(각도, 로봇 팔, 태양 전지판, 귀환 캡슐 발사)
   반전: 똑똑 두드리던 '외계인'은 얼어서 터진 물주머니였고, 마지막에는 모든 것이 우주인 최종 훈련 시뮬레이션이었어요. */

/* ---------- 공통 도우미 ---------- */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size, fg); }) }));
const basic = (c, col, op = 1, add = false) => new c.THREE.MeshBasicMaterial({ color: col, transparent: op < 1 || add, opacity: op, depthWrite: !(op < 1 || add), blending: add ? c.THREE.AdditiveBlending : c.THREE.NormalBlending, side: c.THREE.DoubleSide });
const screen = (c, w, h, pw, ph, draw) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw) }));
// 정거장 벽 판넬 무늬
const panelTex = (c, base, rep) => c.ctex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,50,70,.45)'; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8); g.lineWidth = 2; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); g.fillStyle = 'rgba(40,50,70,.5)'; for (const [x, y] of [[14, 14], [w - 14, 14], [14, h - 14], [w - 14, h - 14], [14, h / 2 - 10], [w - 14, h / 2 - 10]]) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(30, 30, w - 60, 40); g.fillStyle = 'rgba(30,60,120,.25)'; g.fillRect(30, h / 2 + 30, 50, 80); }, rep);
const space = (c, earth) => c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#02040c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .8 + .2})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } if (earth) { const gr = g.createRadialGradient(w / 2, h * 1.6, h * .7, w / 2, h * 1.6, h * 1.05); gr.addColorStop(0, '#2a74c9'); gr.addColorStop(.9, '#5fb0ff'); gr.addColorStop(1, 'rgba(120,200,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h * 1.6, h * 1.05, 0, 7); g.fill(); } });
function makeBolt(c) {
  const { THREE, M, sph, cyl, at, ctex } = c; const g = new THREE.Group();
  g.add(at(sph(.26, M(0xf5f7fa, { r: .35, m: .2 }), 20), 0, 0, 0));
  const face = new THREE.Mesh(new THREE.CircleGeometry(.17, 24), new THREE.MeshBasicMaterial({ map: ctex(128, 128, (x) => { x.fillStyle = '#0b1a33'; x.beginPath(); x.arc(64, 64, 64, 0, 7); x.fill(); x.strokeStyle = '#5ff3ff'; x.lineWidth = 9; x.lineCap = 'round'; for (const ex of [40, 88]) { x.beginPath(); x.arc(ex, 64, 13, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); } x.beginPath(); x.arc(64, 72, 20, Math.PI * .2, Math.PI * .8); x.stroke(); }) }));
  face.position.z = .262; g.add(face);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.31, .028, 8, 32), M(0x222222, { e: 0x40e0ff, ei: 1.2 })); ring.rotation.x = Math.PI / 2; g.add(ring);
  g.add(at(cyl(.012, .012, .16, M(0x90a4ae, { m: .6 }), 6), 0, .33, 0)); const tip = at(sph(.04, M(0xff5252, { e: 0xff5252, ei: 1 }), 8), 0, .42, 0); g.add(tip);
  for (const s of [-1, 1]) { const th = cyl(.06, .08, .1, M(0x90a4ae, { m: .6, r: .3 }), 12); th.rotation.z = Math.PI / 2; th.position.x = s * .28; g.add(th); }
  return { g, ring, tip };
}

/* ---------- 방 1 : 팔각 도킹 통로 (정전, 빨간 비상등) ---------- */
const R0 = 2.0, CY0 = R0 * Math.cos(Math.PI / 8), L0 = 13;
const octShape = (THREE, hole) => { const s = new THREE.Shape(); for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4, x = R0 * Math.cos(a), y = CY0 + R0 * Math.sin(a); k ? s.lineTo(x, y) : s.moveTo(x, y); } s.closePath(); if (hole) { const p = new THREE.Path(); p.absarc(0, 1.45, 1.0, 0, Math.PI * 2, true); s.holes.push(p); } return s; };
const CRATES = [['a', '가', '35000000', 0xf9a825], ['b', '나', '3억 50만', 0x29b6f6], ['c', '다', '삼억 오천만', 0xef5350], ['d', '라', '305000000', 0x66bb6a]];
const room1 = {
  id: 'dock', name: '도킹 통로', bounds: { type: 'rect', hw: 1.05, hd: 6.0 }, start: { x: 0, z: 5.0, yaw: 0 }, bg: 0x05070d, exposure: 1.15,
  models: [],
  decoys: ['food', 'shuttle'], sparkY: { bolt: 2.85, crate: 2.55, gauge: 2.55, locker: 2.6, marks: 2.55, fuse: 2.55, iris: 2.75, food: 2.4, shuttle: 2.5 },
  intro: '🚨 <b>도킹 통로</b><br>쿵! 우주 먼지가 부딪혀 전기가 나갔어요. 빨간 비상등만 깜빡깜빡… 둥둥 떠 있는 도우미 로봇 <b>볼트</b>에게 먼저 말을 걸어 봐요.',
  hints: ['볼트의 말을 듣고 <b>보급 화물 그물</b>의 상자를 번호표의 수가 작은 것부터 꺼내요. 오른쪽 <b>궤도 기록계</b>의 빈칸 수가 <b>공구함</b> 다이얼의 답이에요.', '작업등과 보라색 필터를 소지품에서 차례로 눌러 <b>합쳐요</b>. 자외선 전등을 골라 오른쪽 벽의 <b>지운 자국</b>을 비추면 퓨즈 상자 비밀번호 단서가 보여요.', '그물: <b>가 → 나 → 라 → 다</b> (3500만 < 3억 50만 < 3억 500만 < 3억 5000만). 공구함: <b>1억 · 8000만</b> (2000만씩 뛰어 세기). 퓨즈: 4억 2500만 = 425000000 → 천만의 자리 2, 백만의 자리 5 → <b>25</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, obj } = c;
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(R0, R0, L0, 8, 1, true, Math.PI / 8), M(0xffffff, { map: panelTex(c, '#d5dbe4', [8, 5]), r: .6, m: .15, side: THREE.DoubleSide })); tube.rotation.x = Math.PI / 2; tube.position.y = CY0; scene.add(tube);
    const grate = ctex(128, 128, (g, w) => { g.fillStyle = '#39424f'; g.fillRect(0, 0, w, w); g.fillStyle = '#1b2129'; for (let y = 6; y < w; y += 16) for (let x = 6; x < w; x += 16) g.fillRect(x, y, 10, 10); }, [3, 26]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.5, L0), M(0xffffff, { map: grate, r: .7, m: .4 })); fl.rotation.x = -Math.PI / 2; fl.position.y = .01; scene.add(fl);
    const capM = M(0xc3cad5, { r: .6, m: .2, side: THREE.DoubleSide });
    const capS = new THREE.Mesh(new THREE.ShapeGeometry(octShape(THREE, false)), capM); capS.position.z = L0 / 2; scene.add(capS);
    const capN = new THREE.Mesh(new THREE.ShapeGeometry(octShape(THREE, true), 32), capM); capN.position.z = -L0 / 2; scene.add(capN);
    for (const z of [5.8, 3.4, .1, -3.1, -5.6]) { const rg = new THREE.Mesh(new THREE.TorusGeometry(R0 - .02, .07, 6, 8), M(0x8a96a8, { m: .6, r: .4 })); rg.rotation.z = Math.PI / 8; rg.position.set(0, CY0, z); scene.add(rg); }
    for (const s of [-1, 1]) { const hr = cyl(.03, .03, L0 - .4, M(0xffc400, { r: .4 }), 8); hr.rotation.x = Math.PI / 2; hr.position.set(s * 1.76, 1.12, 0); scene.add(hr); [[0xe53935, 0], [0x1e88e5, .09], [0x43a047, .18]].forEach(([cl, o]) => { const cb = cyl(.035, .035, L0 - .2, M(cl, { r: .6 }), 6); cb.rotation.x = Math.PI / 2; cb.position.set(s * (1.5 - o), 3.05 + o * .9, 0); scene.add(cb); }); }
    const strip = M(0xdfe9ff, { e: 0xffffff, ei: 0 }); scene.add(at(box(.28, .03, L0 - .6, strip), 0, CY0 * 2 - .03, 0));
    const amb = new THREE.AmbientLight(0x50454c, .5); scene.add(amb); const hemi = new THREE.HemisphereLight(0xbfd0ff, 0x303040, .15); scene.add(hemi);
    const reds = [], whites = [];
    for (const z of [4.2, 0, -4.2]) { const L = new THREE.PointLight(0xff2a2a, 5, 7, 1.4); L.position.set(0, 3.2, z); scene.add(L); reds.push(L); scene.add(at(sph(.09, M(0xff3030, { e: 0xff2020, ei: 1.5 }), 10), 0, 3.55, z + .3)); const W = new THREE.PointLight(0xeef4ff, 0, 9, 1.2); W.position.set(0, 3.2, z); scene.add(W); whites.push(W); }
    // 남쪽 끝: 타고 온 우주선 문 (헛다리)
    const sh = new THREE.Group(); sh.add(at(cyl(.85, .85, .12, M(0x9aa5b4, { m: .6, r: .35 }), 32), 0, 1.45, 0)); sh.children[0].rotation.x = Math.PI / 2;
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(.3, .035, 8, 20), M(0xffc400, { r: .4 })); wheel.position.set(0, 1.25, .08); sh.add(wheel); for (let k = 0; k < 3; k++) { const sp = box(.6, .04, .04, M(0xffc400)); sp.position.set(0, 1.25, .08); sp.rotation.z = k * Math.PI / 3; sh.add(sp); }
    const pw = new THREE.Mesh(new THREE.CircleGeometry(.16, 20), new THREE.MeshBasicMaterial({ map: space(c, false) })); pw.position.set(0, 1.85, .07); sh.add(pw); sh.add(at(label(c, 1.2, .22, '🚀 우주선 출입구', '#263238', '#ffcc80', 30), 0, 2.55, .02));
    faceTo(sh, 0, L0 / 2 - .08, 0, 0); scene.add(sh); obj('shuttle', sh, [0, 5.3], '우주선 출입구');
    // 북쪽 끝: 조리개 문 (전기가 들어오면 열림)
    const ir = new THREE.Group(); const frame = new THREE.Mesh(new THREE.TorusGeometry(1.03, .1, 10, 40), M(0x546e7a, { m: .7, r: .3 })); frame.position.y = 1.45; ir.add(frame);
    const irLeds = []; for (let k = 0; k < 8; k++) { const ld = at(sph(.035, M(0xff3030, { e: 0xff3030, ei: 1.2 }), 6), Math.cos(k * Math.PI / 4) * 1.03, 1.45 + Math.sin(k * Math.PI / 4) * 1.03, .1); ir.add(ld); irLeds.push(ld); }
    const blades = []; for (let k = 0; k < 6; k++) { const phi = k * Math.PI / 3 + Math.PI / 6; const pv = new THREE.Group(); pv.position.set(Math.cos(phi) * 1.0, 1.45 + Math.sin(phi) * 1.0, .02 + k * .004); const bl = new THREE.Mesh(new THREE.CircleGeometry(1.0, 6, phi - Math.PI / 6, Math.PI / 3), M(k % 2 ? 0x5d6b7d : 0x71839a, { m: .6, r: .4, side: THREE.DoubleSide })); bl.position.set(-Math.cos(phi) * 1.0, -Math.sin(phi) * 1.0, 0); pv.add(bl); ir.add(pv); blades.push(pv); }
    const glimpse = new THREE.Mesh(new THREE.CylinderGeometry(.98, .98, 1.4, 24, 1, true), basic(c, 0x9fdcff)); glimpse.rotation.x = Math.PI / 2; glimpse.position.set(0, 1.45, -.75); ir.add(glimpse); ir.add(at(new THREE.Mesh(new THREE.CircleGeometry(.98, 24), basic(c, 0xe8f8ff)), 0, 1.45, -1.4));
    ir.add(at(label(c, 1.5, .26, '💧 물 순환 모듈 ▶', '#0d47a1', '#e3f2fd', 32), 0, 2.85, .03));
    faceTo(ir, 0, -L0 / 2 + .05, 0, 0); scene.add(ir); obj('iris', ir, [0, -5.2], '조리개 문');
    // 볼트 (공중에 둥둥)
    const bt = makeBolt(c); const bg = new THREE.Group(); bt.g.position.y = 2.3; bg.add(bt.g); faceTo(bg, .55, 3.3, 0, 5.5); scene.add(bg); obj('bolt', bg, [0, 4.3], '도우미 로봇 볼트', 2.0);
    // 보급 화물 그물 (왼쪽): 상자 4개
    const cr = new THREE.Group(); cr.add(at(box(1.5, 1.3, .06, M(0x3c4656, { m: .5, r: .5 })), 0, 1.75, -.27));
    CRATES.forEach(([, lb, num, colr], i) => { const bx = new THREE.Group(); bx.add(at(box(.5, .42, .36, M(colr, { r: .6 })), 0, 0, 0)); const tag = new THREE.Mesh(new THREE.PlaneGeometry(.46, .36), new THREE.MeshBasicMaterial({ map: ctex(256, 200, (g, w, h) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, h); g.strokeStyle = '#333'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); TXT(g, lb, w / 2, h * .3, 64, '#333'); TXT(g, num, w / 2, h * .72, num.length > 8 ? 36 : 42, '#0d2a7a'); }) })); tag.position.z = .185; bx.add(tag); bx.position.set(-.38 + (i % 2) * .76, 1.98 - Math.floor(i / 2) * .5, -.06); bx.rotation.z = rnd(-.07, .07); cr.add(bx); });
    const net = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.2), new THREE.MeshBasicMaterial({ map: ctex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#eceff1'; g.lineWidth = 2; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }), transparent: true, side: THREE.DoubleSide, depthWrite: false })); net.position.set(0, 1.75, .17); cr.add(net);
    cr.add(at(label(c, 1.3, .22, '📦 보급 화물 그물', '#263238', '#ffcc80', 30), 0, 2.55, -.22));
    faceTo(cr, -1.55, 2.2, 0, 2.2); scene.add(cr); obj('crate', cr, [-.35, 2.2], '보급 화물 그물');
    // 궤도 기록계 (오른쪽)
    const gg = new THREE.Group(); gg.add(at(box(1.1, .75, .08, M(0x2a3340, { m: .6 })), 0, 1.85, -.25));
    gg.add(at(screen(c, 1.0, .64, 512, 330, (g, w, h) => { g.fillStyle = '#04140c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#0f3d24'; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } TXT(g, '🛰️ 궤도 기록계', w / 2, 30, 30, '#7dffb0'); TXT(g, '지금까지 날아온 거리 (km)', w / 2, 66, 22, '#7dffb0'); ['1억 2000만', '1억 4000만', '1억 6000만', '?', '2억'].forEach((s, i) => TXT(g, s, w / 2, 110 + i * 44, 34, s === '?' ? '#ff5252' : '#b9ffd6')); }), 0, 1.85, -.2));
    faceTo(gg, 1.55, 1.0, 0, 1.0); scene.add(gg); obj('gauge', gg, [.35, 1.0], '궤도 기록계');
    // 공구함 (왼쪽): 다이얼 두 칸
    const lk = new THREE.Group(); lk.add(at(box(.9, 1.25, .34, M(0x607d8b, { m: .55, r: .45 })), 0, 1.7, -.12)); lk.add(at(box(.82, 1.15, .02, M(0x1c2530)), 0, 1.7, .05));
    const filt = at(cyl(.11, .11, .03, M(0x9c27b0, { t: true, op: .8, e: 0x6a1b9a, ei: .6 }), 20), 0, 1.55, -.02); filt.rotation.x = Math.PI / 2; lk.add(filt);
    const lid = new THREE.Group(); lid.position.set(-.45, 1.7, .07); lid.add(at(box(.88, 1.2, .04, M(0x78909c, { m: .55, r: .4 })), .44, 0, 0));
    for (const x of [.3, .58]) { const w = cyl(.09, .09, .05, M(0x263238, { m: .6 }), 16); w.rotation.x = Math.PI / 2; w.position.set(x, .02, .04); lid.add(w); lid.add(at(box(.02, .06, .01, M(0xffffff)), x, .08, .07)); }
    lid.add(at(label(c, .72, .16, '🔧 공구함', '#37474f', '#fff', 28), .44, .42, .03)); lk.add(lid);
    faceTo(lk, -1.55, -.8, 0, -.8); scene.add(lk); obj('locker', lk, [-.35, -.8], '공구함');
    // 지운 자국 (오른쪽 벽): 자외선으로 비추면 글씨
    const mk = new THREE.Group(); mk.add(at(box(1.1, .9, .04, M(0x3d4757, { r: .85 })), 0, 1.8, -.26));
    mk.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.0, .8), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: ctex(256, 200, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 14; i++) { g.strokeStyle = `rgba(200,210,225,${rnd(.08, .2)})`; g.lineWidth = rnd(8, 20); g.beginPath(); g.moveTo(rnd(10, w - 10), rnd(20, h - 20)); g.lineTo(rnd(10, w - 10), rnd(20, h - 20)); g.stroke(); } }) })), 0, 1.8, -.23));
    const uvText = new THREE.Mesh(new THREE.PlaneGeometry(1.0, .8), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: ctex(512, 410, (g, w, h) => { g.clearRect(0, 0, w, h); g.shadowColor = '#b388ff'; g.shadowBlur = 14; const L = [['퓨즈 상자 비밀번호', 40, '#e1bee7'], ['정거장 무게 4억 2500만 g', 38, '#80ffea'], ['① 천만의 자리 숫자', 36, '#e1bee7'], ['② 백만의 자리 숫자', 36, '#e1bee7'], ['— 교관 K', 30, '#b388ff']]; L.forEach(([s, z, cl], i) => TXT(g, s, w / 2, 50 + i * 78, z, cl)); }) })); uvText.position.set(0, 1.8, -.22); uvText.visible = false; mk.add(uvText);
    faceTo(mk, 1.55, -2.4, 0, -2.4); scene.add(mk); obj('marks', mk, [.35, -2.4], '벽의 지운 자국');
    // 퓨즈 상자 (왼쪽)
    const fz = new THREE.Group(); fz.add(at(box(.8, 1.0, .3, M(0xfdd835, { r: .5 })), 0, 1.75, -.14));
    fz.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.78, .14), new THREE.MeshBasicMaterial({ map: ctex(256, 48, (g, w, h) => { for (let x = -h; x < w; x += 32) { g.fillStyle = (x / 32) % 2 ? '#111' : '#fdd835'; g.beginPath(); g.moveTo(x, h); g.lineTo(x + 16, h); g.lineTo(x + 16 + h, 0); g.lineTo(x + h, 0); g.fill(); } }) })), 0, 2.18, .015));
    fz.add(at(screen(c, .4, .16, 256, 100, (g, w, h) => { g.fillStyle = '#081018'; g.fillRect(0, 0, w, h); TXT(g, '비밀번호 □□', w / 2, h / 2, 40, '#ff8a80'); }), -.12, 1.95, .015));
    for (let i = 0; i < 9; i++) fz.add(at(box(.07, .06, .02, M(0x37474f)), -.24 + (i % 3) * .1, 1.75 - Math.floor(i / 3) * .08, .02));
    const lever = new THREE.Group(); lever.position.set(.24, 1.8, .03); lever.add(at(box(.05, .28, .05, M(0x424242, { m: .6 })), 0, .14, 0)); lever.add(at(sph(.05, M(0xe53935), 10), 0, .3, 0)); fz.add(lever);
    const fuseLed = at(sph(.04, M(0xff3030, { e: 0xff3030, ei: 1.3 }), 8), .24, 1.45, .03); fz.add(fuseLed); fz.add(at(label(c, .7, .16, '⚡ 퓨즈 상자', '#212121', '#fdd835', 28), 0, 2.4, -.1));
    faceTo(fz, -1.55, -3.8, 0, -3.8); scene.add(fz); obj('fuse', fz, [-.35, -3.8], '퓨즈 상자');
    // 우주 식량 그물 (헛다리)
    const fd = new THREE.Group(); fd.add(at(box(1.0, .9, .04, M(0x455a64)), 0, 1.75, -.25)); const pouches = [];
    [[0xff7043, '비빔밥'], [0xffca28, '카레'], [0xef5350, '김치'], [0x8d6e63, '불고기'], [0xec407a, '딸기']].forEach(([cl, n], i) => { const p = new THREE.Group(); p.add(at(box(.24, .3, .05, M(cl, { r: .5 })), 0, 0, 0)); p.add(at(label(c, .2, .08, n, '#fff', '#333', 40), 0, -.04, .03)); p.position.set(-.3 + (i % 3) * .3, 1.95 - Math.floor(i / 3) * .4, -.12); p.userData.y = p.position.y; fd.add(p); pouches.push(p); });
    fd.add(at(label(c, .9, .18, '🍱 우주 식량', '#263238', '#ffe0b2', 28), 0, 2.38, -.2));
    faceTo(fd, 1.55, -4.4, 0, -4.4); scene.add(fd); obj('food', fd, [.35, -4.4], '우주 식량 그물');
    return { amb, hemi, reds, whites, strip, blades, irLeds, bolt: bt.g, boltRing: bt.ring, net, lid, filt, uvText, lever, fuseLed, pouches };
  },
  objects: {
    shuttle(a) { a.toast('우리를 태워 온 우주선은 벌써 떠났어요. 작은 창밖으로 별만 반짝반짝… 돌아갈 길은 귀환 캡슐뿐!', 2800); },
    food(a) { a.toast('우주 비빔밥, 우주 김치, 동결 건조 딸기가 둥둥 떠 있어요. 지금은 먹을 때가 아니에요! 😋', 2400); },
    bolt(a) {
      a.done('bolt');
      a.look('🤖 도우미 로봇 볼트', '<div class="paper">“삐빅! 반가워요, 새내기 우주인! 저는 도우미 로봇 <b>볼트</b>예요.<br>방금 작은 우주 먼지가 정거장에 <b>쿵</b> 부딪혀 전기가 나갔어요. 지구로 돌아가는 <b>귀환 캡슐</b>은 맨 위 <b>관제 돔</b>에 있어요.<br>가는 길: ① 여기서 <b>전기 켜기</b> → ② <b>물 순환 모듈</b> 고치기 → ③ 관제 돔에서 <b>캡슐 발사</b>!<br>퓨즈 상자 비밀번호는… 삐… 기억 칩이 지워졌어요. 누가 벽에 몰래 적어 뒀다던데…”</div>', 'bolt');
    },
    crate(a) {
      if (a.flag('crate')) return a.toast('화물 그물은 비었어요.');
      a.lock({ type: 'order', title: '📦 보급 화물 그물', intro: '<div class="paper">그물 잠금 화면: <b>“번호표의 수가 작은 상자부터 차례로 꺼내요.”</b><br>숫자로 쓴 것, 글자로 쓴 것, 섞어 쓴 것이 있어요. 모두 같은 방법으로 바꿔서 비교해 봐요.</div>',
        items: CRATES.map(([k, lb, num]) => ({ k, n: `${lb} 상자 · ${num}`, e: '📦' })), order: ['a', 'b', 'd', 'c'],
        ok: '척척! 상자를 순서대로 꺼내자 그물이 풀렸어요.', onSolve: () => { a.setFlag('crate'); a.give('lamp', '하얀 빛만 나와요. 무언가 끼울 홈이 있어요.'); } });
    },
    gauge(a) {
      a.done('gauge');
      a.look('🛰️ 궤도 기록계', '<div class="paper">지금까지 날아온 거리 (km)<br><b style="font-size:19px">1억 2000만 → 1억 4000만 → 1억 6000만 → <span style="color:#d32f2f">?</span> → 2억</b><br>정전 때 한 칸이 지워졌어요. 일정하게 뛰어 세고 있어요.</div>', 'gauge');
    },
    locker(a) {
      if (a.flag('locker')) return a.toast('공구함은 비었어요.');
      a.lock({ type: 'dial', title: '🔧 공구함 다이얼', intro: '<div class="paper">공구함 문에 다이얼 두 칸: <b>“궤도 기록계의 지워진 수를 맞춰요.”</b></div>', wheels: [['2억', '1억', '3억'], ['4000만', '6000만', '8000만', '9000만']], answer: ['1억', '8000만'],
        ok: '딸깍! 공구함이 열렸어요.', onSolve: () => { a.setFlag('locker'); a.give('filter', '보라색 유리 필터예요. 빛에 씌우면…?'); } });
    },
    marks(a, sel) {
      if (a.flag('marks')) return a.look('🟣 자외선 글씨', '<div class="paper">퓨즈 상자 비밀번호<br><b>정거장 무게 4억 2500만 g</b><br>① 천만의 자리 숫자 ② 백만의 자리 숫자<br>— 교관 K</div>', 'marks');
      if (sel !== 'uv') return a.toast(a.has('lamp') && a.has('filter') ? '작업등과 보라색 필터를 소지품에서 차례로 눌러 <b>합쳐</b> 봐요!' : a.has('lamp') ? '하얀 작업등으로 비추면 문질러 지운 자국만 보여요. 다른 빛이 필요해요.' : '벽에 누가 무언가를 쓰고 문질러 지운 자국이 있어요. 보통 빛으로는 안 보여요.', 2600);
      a.setFlag('marks');
      a.look('🟣 자외선으로 비췄더니!', '<div class="paper">보라 불빛을 비추자 지운 자국에서 형광 글씨가 반짝 떠올라요!<br><b style="font-size:19px">퓨즈 상자 비밀번호<br>정거장 무게 4억 2500만 g<br>① 천만의 자리 숫자 ② 백만의 자리 숫자</b><br>— 교관 K<br><small>교관 K…? 볼트도 처음 듣는 이름이래요.</small></div>', 'marks');
    },
    fuse(a) {
      if (a.flag('fuse')) return a.toast('퓨즈가 다시 연결됐어요. 정거장에 불이 환해요!');
      a.lock({ type: 'number', title: '⚡ 퓨즈 상자', intro: '<div class="paper">비밀번호 두 자리를 넣으면 퓨즈가 다시 연결돼요.<br>볼트: “벽 어딘가에 보이지 않는 글씨가 있대요!”</div>', placeholder: '두 자리', max: 2, answer: '25',
        wrong: v => { const s = String(v).trim(); return s === '42' ? '4는 억의 자리 숫자예요. 천만의 자리부터!' : s === '52' ? '순서를 바꿔 봐요. ① 천만 ② 백만.' : s === '50' || s === '20' ? '4억 2500만을 숫자로 써 보면 425000000이에요.' : null; },
        ok: '찌릿! 퓨즈가 연결됐어요.', onSolve: () => { a.setFlag('fuse'); setTimeout(() => a.toast('윙~ 불이 환하게 켜지고 조리개 문이 스르르 열려요!', 2600), 1300); } });
    },
    iris(a) {
      if (!a.flag('fuse')) return a.toast('조리개 문이 꽉 닫혀 있어요. 전기가 없어서 움직이지 않아요.', 2200);
      a.done('iris'); a.next();
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0), on = a.flag('fuse');
    r.k = Math.min(1, (r.k || 0) + (on ? dt * .7 : 0));
    r.reds.forEach((L, i) => { L.intensity = (1 - r.k) * (2.2 + Math.max(0, Math.sin(tt * 3 + i)) * 3); });
    r.whites.forEach(L => { L.intensity = r.k * 7; }); r.strip.emissiveIntensity = r.k * 1.4; r.amb.intensity = .5 + r.k * .25; r.hemi.intensity = .3 + r.k * .5;
    r.blades.forEach(b => b.scale.setScalar(Math.max(.03, 1 - r.k * .98))); r.irLeds.forEach(l => l.material.emissive.set(on ? 0x4cff7a : 0xff3030));
    r.bolt.position.y = 2.3 + Math.sin(tt * 1.6) * .06; r.bolt.rotation.y = Math.sin(tt * .8) * .4; r.boltRing.material.emissive.set(on ? 0x40e0ff : 0xff3030);
    r.net.visible = !a.flag('crate'); r.filt.visible = !a.flag('locker'); if (a.flag('locker')) r.lid.rotation.y = Math.max(-1.6, r.lid.rotation.y - dt * 2);
    r.uvText.visible = a.flag('marks');
    if (on) r.lever.rotation.x = Math.min(2.4, r.lever.rotation.x + dt * 3); r.fuseLed.material.emissive.set(on ? 0x4cff7a : 0xff3030);
    r.pouches.forEach((p, i) => { p.position.y = p.userData.y + Math.sin(tt * 1.2 + i) * .04; p.rotation.z = Math.sin(tt * .7 + i) * .25; });
  },
};

/* ---------- 방 2 : 둥근 물 순환 모듈 ---------- */
const RW = 5.2, H1 = 3.8;
const GRAPH = [[8, 40], [10, 36], [12, 30], [14, 22], [16, 20]];
const gx = h => 50 + (h - 8) / 8 * 280, gy = L => 200 - (L - 18) / 24 * 170;
function graphSVG() {
  let s = '<svg viewBox="0 0 360 250" width="100%" style="max-width:420px;background:#fff;border-radius:8px">';
  for (let L = 18; L <= 42; L += 2) s += `<line x1="50" x2="330" y1="${gy(L)}" y2="${gy(L)}" stroke="${L % 4 ? '#eceff1' : '#cfd8dc'}"/>`;
  for (let L = 20; L <= 40; L += 4) s += `<text x="44" y="${gy(L) + 4}" font-size="11" text-anchor="end">${L}</text>`;
  for (let h = 8; h <= 16; h++) s += `<line x1="${gx(h)}" x2="${gx(h)}" y1="200" y2="${h % 2 ? 196 : 30}" stroke="${h % 2 ? '#90a4ae' : '#eceff1'}"/>`;
  [['오전 8시', 8], ['10시', 10], ['낮 12시', 12], ['오후 2시', 14], ['4시', 16]].forEach(([t, h]) => { s += `<text x="${gx(h)}" y="218" font-size="11" text-anchor="middle">${t}</text>`; });
  s += '<polyline points="50,200 50,30" stroke="#455a64" fill="none"/><polyline points="50,200 330,200" stroke="#455a64" fill="none"/><polyline points="44,206 50,200 44,196 50,190" stroke="#455a64" fill="none"/>';
  s += `<polyline points="${GRAPH.map(([h, L]) => `${gx(h)},${gy(L)}`).join(' ')}" stroke="#1565c0" stroke-width="3" fill="none"/>`;
  GRAPH.forEach(([h, L]) => { s += `<circle cx="${gx(h)}" cy="${gy(L)}" r="4.5" fill="#1565c0"/><text x="${gx(h) + 6}" y="${gy(L) - 8}" font-size="11" fill="#0d47a1">${L}</text>`; });
  s += `<line x1="${gx(11)}" x2="${gx(11)}" y1="30" y2="200" stroke="#e53935" stroke-dasharray="4 4"/><text x="${gx(11)}" y="24" font-size="13" fill="#e53935" text-anchor="middle">11시 ?</text>`;
  s += '<text x="190" y="242" font-size="12" text-anchor="middle" fill="#37474f">물 탱크에 남은 물의 양 (L) · 세로 눈금 한 칸 = 2L</text></svg>';
  return s;
}
const room2 = {
  id: 'water', name: '물 순환 모듈', bounds: { type: 'circle', r: 4.7 }, start: { x: 0, z: 3.9, yaw: 0 }, bg: 0x081420, exposure: 1.05,
  models: [],
  decoys: ['garden'], sparkY: { bolt2: 2.85, column: 2.1, heater: 2.25, net: 2.35, graph: 2.6, hatch: 2.3, garden: 2.2 },
  intro: '💧 <b>물 순환 모듈</b><br>둥근 방 가운데 커다란 물기둥이 멈춰 있어요. 그런데… <b>똑… 똑…</b> 어디선가 벽을 두드리는 소리가 들려요!',
  hints: ['가운데 <b>물 순환 장치</b> 화면에서 물의 상태 변화 이름을 짝지어요. 장치가 돌아가면 <b>물 데우개</b>에 전기가 들어가요. 똑똑 소리가 나는 오른쪽 <b>수납 그물</b>도 열어 봐요.', '<b>얼음 덩어리</b>를 골라 물 데우개에 넣고 안전 점검 퀴즈를 풀면 카드가 나와요. 카드를 골라 <b>천장 해치</b>에 대고, 암호는 <b>물 탱크 그래프</b>에서 읽어요.', '짝: 얼음 주머니 → 녹음, 젖은 수건 → 증발, 보글보글 거품 → 끓음, 차가운 관의 물방울 → 응결. 퀴즈: <b>늘어나요 / 그대로예요 / 수증기</b>. 해치: 10시 36L와 12시 30L의 한가운데 → <b>33</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(RW, RW, H1, 48, 1, true), M(0xffffff, { map: panelTex(c, '#e6ecf3', [12, 1.4]), r: .55, m: .1, side: THREE.BackSide })); wall.position.y = H1 / 2; scene.add(wall);
    const deck = ctex(512, 512, (g, w) => { g.fillStyle = '#8796a8'; g.fillRect(0, 0, w, w); g.strokeStyle = '#6b7a8c'; g.lineWidth = 6; for (let r = 40; r < w / 2; r += 52) { g.beginPath(); g.arc(w / 2, w / 2, r, 0, 7); g.stroke(); } for (let k = 0; k < 16; k++) { g.beginPath(); g.moveTo(w / 2, w / 2); g.lineTo(w / 2 + Math.cos(k * Math.PI / 8) * w, w / 2 + Math.sin(k * Math.PI / 8) * w); g.stroke(); } });
    const fl = new THREE.Mesh(new THREE.CircleGeometry(RW, 48), M(0xffffff, { map: deck, r: .7, m: .3 })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const ce = new THREE.Mesh(new THREE.CircleGeometry(RW, 48), M(0xdfe5ec, { map: panelTex(c, '#dde3ea', [6, 6]), r: .6 })); ce.rotation.x = Math.PI / 2; ce.position.y = H1; scene.add(ce);
    const lring = new THREE.Mesh(new THREE.TorusGeometry(2.6, .07, 6, 48), M(0xffffff, { e: 0xeaf6ff, ei: 1.3 })); lring.rotation.x = Math.PI / 2; lring.position.y = H1 - .06; scene.add(lring);
    for (const y of [.05, H1 - .05]) { const t = new THREE.Mesh(new THREE.TorusGeometry(RW - .05, .06, 6, 64), M(0x90a4ae, { m: .6 })); t.rotation.x = Math.PI / 2; t.position.y = y; scene.add(t); }
    scene.add(new THREE.HemisphereLight(0xdff3ff, 0x2a3a4a, .85)); scene.add(new THREE.AmbientLight(0x30404a, .3));
    for (let k = 0; k < 3; k++) { const L = new THREE.PointLight(0xe8f6ff, 6, 9, 1.2); L.position.set(Math.cos(k * 2.1) * 2.8, 3.3, Math.sin(k * 2.1) * 2.8); scene.add(L); }
    const cyan = new THREE.PointLight(0x40c0ff, 2.5, 6, 1.5); cyan.position.set(0, 1.6, 1.3); scene.add(cyan);
    // 가운데 물기둥
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(.8, .8, H1 - .7, 32, 1, true), M(0xcfefff, { t: true, op: .22, r: .05, m: .1, side: THREE.DoubleSide })); glass.position.y = H1 / 2; scene.add(glass);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(.74, .74, 1, 32), M(0x2fa8ff, { t: true, op: .55, r: .1, e: 0x0d5fa8, ei: .35 })); scene.add(water);
    for (const y of [.18, H1 - .18]) scene.add(at(cyl(.95, .95, .36, M(0x90a4ae, { m: .6, r: .35 }), 32), 0, y, 0));
    for (let k = 0; k < 4; k++) { const p = cyl(.05, .05, 1.5, M(0xb0bec5, { m: .6 }), 8); p.rotation.z = Math.PI / 2; p.position.set(Math.cos(k * Math.PI / 2) * 1.6, H1 - .3, Math.sin(k * Math.PI / 2) * 1.6); p.rotation.y = -k * Math.PI / 2; scene.add(p); }
    const bubbles = []; for (let i = 0; i < 18; i++) { const b = at(sph(rnd(.03, .06), M(0xe3f6ff, { t: true, op: .7, e: 0xbfe9ff, ei: .4 }), 8), rnd(-.5, .5), rnd(.4, 1), rnd(-.5, .5)); scene.add(b); bubbles.push(b); }
    col(0, 0, 1.05);
    // 물 순환 장치 조종대 (물기둥 앞)
    const cs = new THREE.Group(); cs.add(at(box(.9, 1.0, .35, M(0x546e7a, { m: .5, r: .4 })), 0, .5, 0)); const tilt = new THREE.Group(); tilt.position.set(0, 1.05, .05); tilt.rotation.x = -.5; cs.add(tilt);
    tilt.add(at(box(.95, .6, .06, M(0x263238)), 0, .25, 0));
    const scrOff = screen(c, .86, .52, 512, 310, (g, w, h) => { g.fillStyle = '#1a0606'; g.fillRect(0, 0, w, h); TXT(g, '⚠️ 물 순환 장치 정지', w / 2, 70, 40, '#ff6e6e'); TXT(g, '물의 상태 변화', w / 2, 150, 34, '#ffcdd2'); TXT(g, '이름표를 바르게 짝지어 주세요', w / 2, 210, 30, '#ffcdd2'); TXT(g, '녹음 · 증발 · 끓음 · 응결', w / 2, 270, 30, '#fff59d'); }); scrOff.position.set(0, .25, .035); tilt.add(scrOff);
    const scrOn = screen(c, .86, .52, 512, 310, (g, w, h) => { g.fillStyle = '#04140c'; g.fillRect(0, 0, w, h); TXT(g, '✅ 물 순환 장치 가동 중', w / 2, 90, 40, '#7dffb0'); TXT(g, '물 데우개 전기 공급 OK', w / 2, 180, 32, '#b9ffd6'); TXT(g, '물 탱크 채우는 중…', w / 2, 240, 30, '#b9ffd6'); }); scrOn.position.set(0, .25, .036); scrOn.visible = false; tilt.add(scrOn);
    faceTo(cs, 0, 1.25, 0, 5); scene.add(cs); obj('column', cs, [0, 2.3], '물 순환 장치'); col(0, 1.25, .45);
    // 물 데우개 (서쪽)
    const ht = new THREE.Group(); ht.add(at(cyl(.45, .45, 1.1, M(0xcfd8dc, { m: .5, r: .35 }), 24), 0, .95, -.15)); ht.add(at(cyl(.47, .47, .08, M(0x78909c, { m: .6 }), 24), 0, 1.5, -.15)); ht.add(at(cyl(.3, .35, .4, M(0x607d8b, { m: .6 }), 16), 0, .2, -.15));
    const heatWin = new THREE.Mesh(new THREE.CircleGeometry(.2, 24), M(0x263238, { e: 0x1565c0, ei: .5, r: .2 })); heatWin.position.set(0, .95, .32); ht.add(heatWin); ht.add(at(new THREE.Mesh(new THREE.TorusGeometry(.21, .025, 6, 24), M(0x455a64, { m: .6 })), 0, .95, .32));
    ht.add(at(cyl(.05, .05, .25, M(0x90a4ae, { m: .6 }), 8), .2, 1.65, -.15)); const steams = []; for (let i = 0; i < 5; i++) { const s2 = at(sph(.08, basic(c, 0xffffff, .5), 8), .2, 1.8, -.15); s2.userData.o = i / 5; ht.add(s2); steams.push(s2); }
    ht.add(at(label(c, .9, .2, '♨️ 물 데우개', '#37474f', '#ffccbc', 30), 0, 1.95, -.15));
    const line = cyl(.008, .008, 1.4, M(0x9e9e9e), 4); line.rotation.z = Math.PI / 2; line.position.set(-.2, 2.3, -.35); ht.add(line); const towel = new THREE.Mesh(new THREE.PlaneGeometry(.4, .5), M(0x81d4fa, { side: THREE.DoubleSide, r: .9 })); towel.position.set(-.6, 2.05, -.35); ht.add(towel);
    faceTo(ht, -4.45, .3, 0, .3); scene.add(ht); obj('heater', ht, [-3.3, .3], '물 데우개'); col(-4.45, .3, .6);
    // 수납 그물 (동쪽): 똑똑 소리의 정체
    const nt = new THREE.Group(); nt.add(at(box(1.6, 1.5, .06, M(0x455a64, { r: .6 })), 0, 1.5, -.3));
    for (const [x, y, cl] of [[-.45, 1.1, 0x8d6e63], [.4, 1.9, 0x5c6bc0], [-.3, 1.95, 0x26a69a], [.45, 1.05, 0xffb74d]]) { const bag = at(sph(.24, M(cl, { r: .8 }), 12), x, y, -.12); bag.scale.set(1, .8, .6); nt.add(bag); }
    const ice = new THREE.Mesh(new THREE.IcosahedronGeometry(.2, 0), M(0xb3e5fc, { t: true, op: .85, r: .1, e: 0x4fc3f7, ei: .25 })); ice.position.set(0, 1.5, -.05); nt.add(ice); const card = at(box(.14, .09, .01, M(0xffd54f, { e: 0x664400, ei: .3 })), 0, 0, 0); ice.add(card);
    nt.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.35), new THREE.MeshBasicMaterial({ map: ctex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#eceff1'; g.lineWidth = 3; for (let i = -w; i <= w * 2; i += 28) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); g.beginPath(); g.moveTo(i, h); g.lineTo(i + h, 0); g.stroke(); } }), transparent: true, side: THREE.DoubleSide, depthWrite: false })), 0, 1.5, .18));
    const pipe = cyl(.08, .08, 1.8, M(0xe1f5fe, { r: .2, m: .3, e: 0x81d4fa, ei: .15 }), 12); pipe.rotation.z = Math.PI / 2; pipe.position.set(0, 2.55, -.15); nt.add(pipe); for (let i = 0; i < 9; i++) nt.add(at(sph(.022, M(0xe1f5fe, { t: true, op: .8, r: .05 }), 6), -.8 + i * .2, 2.46, -.1));
    nt.add(at(label(c, 1.0, .2, '🧺 수납 그물', '#37474f', '#e1f5fe', 30), 0, 2.85, -.25));
    faceTo(nt, 4.45, -1.2, 0, -1.2); scene.add(nt); obj('net', nt, [3.3, -1.0], '수납 그물');
    // 물 탱크 그래프 (북동쪽)
    const gr = new THREE.Group(); gr.add(at(box(1.5, 1.05, .06, M(0x263238)), 0, 1.75, -.06));
    gr.add(at(screen(c, 1.4, .97, 720, 500, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.save(); g.scale(w / 360, h / 250); g.strokeStyle = '#eceff1'; g.lineWidth = 1; for (let L = 18; L <= 42; L += 2) { g.strokeStyle = L % 4 ? '#eceff1' : '#cfd8dc'; g.beginPath(); g.moveTo(50, gy(L)); g.lineTo(330, gy(L)); g.stroke(); } for (let L = 20; L <= 40; L += 4) TXT(g, String(L), 36, gy(L), 11, '#333'); for (let hh = 8; hh <= 16; hh++) { g.strokeStyle = hh % 2 ? '#90a4ae' : '#eceff1'; g.beginPath(); g.moveTo(gx(hh), 200); g.lineTo(gx(hh), hh % 2 ? 196 : 30); g.stroke(); } [['오전 8시', 8], ['10시', 10], ['낮 12시', 12], ['오후 2시', 14], ['4시', 16]].forEach(([t, hh]) => TXT(g, t, gx(hh), 214, 11, '#333')); g.strokeStyle = '#455a64'; g.beginPath(); g.moveTo(50, 30); g.lineTo(50, 200); g.lineTo(330, 200); g.stroke(); g.beginPath(); g.moveTo(44, 206); g.lineTo(50, 200); g.lineTo(44, 196); g.lineTo(50, 190); g.stroke(); g.strokeStyle = '#1565c0'; g.lineWidth = 3; g.beginPath(); GRAPH.forEach(([hh, L], i) => i ? g.lineTo(gx(hh), gy(L)) : g.moveTo(gx(hh), gy(L))); g.stroke(); GRAPH.forEach(([hh, L]) => { g.fillStyle = '#1565c0'; g.beginPath(); g.arc(gx(hh), gy(L), 4.5, 0, 7); g.fill(); TXT(g, String(L), gx(hh) + 12, gy(L) - 9, 11, '#0d47a1'); }); g.strokeStyle = '#e53935'; g.lineWidth = 1.5; g.setLineDash && g.setLineDash([4, 4]); g.beginPath(); g.moveTo(gx(11), 30); g.lineTo(gx(11), 200); g.stroke(); TXT(g, '11시 ?', gx(11), 20, 13, '#e53935'); TXT(g, '📈 물 탱크에 남은 물의 양 (L)', 190, 238, 13, '#37474f'); g.restore(); }), 0, 1.75, -.02));
    faceTo(gr, 3.25, -3.25, 0, 0); scene.add(gr); obj('graph', gr, [2.4, -2.4], '물 탱크 그래프');
    // 천장 해치 (북쪽): 사다리 + 카드 구멍 + 암호판
    const hg = new THREE.Group(); for (const x of [-.25, .25]) hg.add(at(box(.05, H1, .05, M(0xffc400, { r: .5 })), x, H1 / 2, -.45)); for (let y = .35; y < H1; y += .35) hg.add(at(box(.5, .04, .04, M(0xffc400, { r: .5 })), 0, y, -.42));
    const hring = new THREE.Mesh(new THREE.TorusGeometry(.6, .07, 8, 28), M(0x78909c, { m: .6 })); hring.rotation.x = Math.PI / 2; hring.position.set(0, H1 - .03, .2); hg.add(hring);
    const hlid = new THREE.Group(); hlid.position.set(-.55, H1 - .06, .2); const hl = cyl(.55, .55, .06, M(0x90a4ae, { m: .6, r: .35 }), 28); hl.position.x = .55; hlid.add(hl); const hw = new THREE.Mesh(new THREE.TorusGeometry(.2, .025, 6, 16), M(0xffc400)); hw.rotation.x = Math.PI / 2; hw.position.set(.55, -.04, 0); hlid.add(hw); hg.add(hlid);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.55, .9, H1, 20, 1, true), basic(c, 0xe8f8ff, .12, true)); beam.position.set(0, H1 / 2, .2); beam.visible = false; hg.add(beam);
    const kp = new THREE.Group(); kp.position.set(.85, 1.4, -.4); kp.add(at(box(.42, .55, .08, M(0x37474f, { m: .5 })), 0, 0, 0)); kp.add(at(screen(c, .34, .14, 256, 104, (g, w, h) => { g.fillStyle = '#081018'; g.fillRect(0, 0, w, h); TXT(g, '암호 □□ L', w / 2, h / 2, 40, '#80d8ff'); }), 0, .14, .045)); for (let i = 0; i < 6; i++) kp.add(at(box(.08, .06, .02, M(0x90a4ae)), -.1 + (i % 3) * .1, -.03 - Math.floor(i / 3) * .08, .05)); kp.add(at(box(.2, .03, .02, M(0x111111)), 0, -.22, .05)); const kled = at(sph(.025, M(0xff3030, { e: 0xff3030, ei: 1.3 }), 6), .16, -.22, .05); kp.add(kled); hg.add(kp);
    hg.add(at(label(c, 1.2, .22, '⬆ 관제 돔 해치', '#0d47a1', '#e3f2fd', 30), 0, 2.7, -.38));
    faceTo(hg, 0, -4.55, 0, 0); scene.add(hg); obj('hatch', hg, [0, -3.3], '천장 해치');
    // 우주 텃밭 (북서쪽, 헛다리)
    const gd = new THREE.Group(); for (const y of [.7, 1.5]) { gd.add(at(box(1.3, .08, .5, M(0xeceff1, { m: .3 })), 0, y, -.1)); for (let i = 0; i < 5; i++) { const l = at(sph(.12, M(0x7cb342, { r: .9 }), 8), -.5 + i * .25, y + .12, -.1); l.scale.y = .7; gd.add(l); } gd.add(at(box(1.2, .04, .06, M(0xff4fd8, { e: 0xff4fd8, ei: 1.4 })), 0, y + .55, -.1)); }
    gd.add(at(box(1.4, 2.2, .04, M(0x37474f)), 0, 1.1, -.37)); gd.add(at(label(c, 1.0, .2, '🥬 우주 텃밭', '#37474f', '#f8bbd0', 30), 0, 2.4, -.3));
    const pinkL = new THREE.PointLight(0xff60e0, 2, 3, 1.5); pinkL.position.set(0, 1.3, .4); gd.add(pinkL);
    faceTo(gd, -3.25, -3.25, 0, 0); scene.add(gd); obj('garden', gd, [-2.4, -2.4], '우주 텃밭');
    // 들어온 조리개 문(남쪽) + 둥근 창 2개
    const en = new THREE.Group(); en.add(at(new THREE.Mesh(new THREE.TorusGeometry(1.03, .1, 10, 40), M(0x546e7a, { m: .7 })), 0, 1.45, 0)); en.add(at(new THREE.Mesh(new THREE.CircleGeometry(1.0, 32), basic(c, 0xc8d4e0)), 0, 1.45, -.05)); faceTo(en, 0, RW - .08, 0, 0); scene.add(en);
    for (const s of [-1, 1]) { const pw = new THREE.Group(); pw.add(at(new THREE.Mesh(new THREE.CircleGeometry(.5, 28), new THREE.MeshBasicMaterial({ map: space(c, true) })), 0, 1.7, 0)); pw.add(at(new THREE.Mesh(new THREE.TorusGeometry(.52, .06, 8, 28), M(0x90a4ae, { m: .6 })), 0, 1.7, .02)); faceTo(pw, s * 3.55, 3.75, 0, 0); scene.add(pw); }
    // 볼트
    const bt = makeBolt(c); const bg = new THREE.Group(); bt.g.position.y = 2.3; bg.add(bt.g); faceTo(bg, 1.7, 2.6, 0, 4.5); scene.add(bg); obj('bolt2', bg, [1.0, 3.4], '볼트', 2.0);
    return { water, bubbles, scrOff, scrOn, heatWin, steams, ice, hlid, beam, kled, bolt: bt.g };
  },
  objects: {
    garden(a) { a.toast('분홍 불빛 아래에서 우주 상추가 자라요. 뿌리에 물이 조금씩 똑똑… 아직 수확할 때가 아니에요.', 2600); },
    bolt2(a) {
      a.done('bolt2');
      a.look('🤖 볼트', '<div class="paper">“삐… 삐빅! 저 소리 들려요? <b>똑… 똑…</b> 수납 그물 쪽에서 누가 벽을 두드려요! 외, 외계인일지도 몰라요! 😱<br>저는 여기 숨어 있을게요. 먼저 가운데 <b>물 순환 장치</b>를 고쳐 주세요. 물 데우개도 거기서 전기를 받아요.”</div>', 'bolt2');
    },
    column(a) {
      if (a.flag('column')) return a.toast('물 순환 장치가 윙윙 돌아가요. 물 탱크가 차오르고 있어요.');
      a.lock({ type: 'match', title: '💧 물 순환 장치', intro: '<div class="paper">정전 때 화면의 이름표가 뒤죽박죽 섞였어요. 정거장에서 본 모습과 <b>물의 상태 변화</b> 이름을 바르게 짝지어요.</div>',
        left: ['🧊 얼음 주머니가 출렁출렁 물주머니가 됐어요', '🧺 젖은 수건이 저절로 바싹 말랐어요', '♨️ 물 데우개 속 물 안에서도 거품이 보글보글', '🥶 차가운 냉각관 겉에 물방울이 송골송골'],
        right: ['응결 (수증기 → 물)', '녹음 (얼음 → 물)', '끓음 (물 속과 물 표면에서 수증기로)', '증발 (물 표면에서 천천히 수증기로)'], answer: [1, 3, 2, 0],
        ok: '위이잉~ 물 순환 장치가 다시 돌아가요!', onSolve: () => { a.setFlag('column'); setTimeout(() => a.toast('물기둥이 차오르고, 물 데우개에 빨간불이 켜졌어요.', 2400), 1300); } });
    },
    net(a) {
      if (a.flag('net')) return a.toast('그물 속은 이제 조용해요. 똑똑 소리도 멈췄어요.');
      a.setFlag('net');
      a.look('🧊 똑똑의 정체', '<div class="paper">조심조심 그물을 열어 보니… 외계인이 아니라 꽁꽁 언 <b>얼음 덩어리</b>예요!<br>정전 때 모듈이 추워져 물주머니가 얼었는데, 물이 얼면서 <b>부피가 늘어나</b> 주머니가 터졌대요. 그 얼음이 바람을 타고 둥둥 떠다니며 벽을 똑똑 두드린 거예요.<br>얼음 속에 노란 <b>카드</b> 한 장이 갇혀 있어요! 볼트: “휴~ 외계인 아니었네요. 😅”</div>', 'net');
      setTimeout(() => a.give('iceblock', '얼음 속에 노란 카드가 갇혀 있어요.'), 600);
    },
    heater(a, sel) {
      if (a.flag('heater')) return a.toast('물 데우개 속 물이 보글보글 끓어요. 위로 수증기가 모락모락.');
      if (!a.flag('column')) return a.toast('물 데우개가 차갑게 꺼져 있어요. 물 순환 장치가 멈춰서 전기가 안 들어와요.', 2400);
      if (sel !== 'iceblock') return a.toast(a.has('iceblock') ? '🧊 얼음 덩어리를 골라 물 데우개에 넣어 봐요!' : '물 데우개가 따뜻해졌어요. 이걸로 무언가를 녹일 수 있겠어요.', 2400);
      a.lock({ type: 'quiz', title: '♨️ 물 데우개 안전 점검', intro: '<div class="paper">얼음을 넣기 전에 안전 점검 퀴즈를 풀어요.</div>',
        qs: [['물주머니가 꽁꽁 얼어 터졌어요. 물이 얼면 <b>부피</b>는?', ['줄어들어요', '그대로예요', '늘어나요'], 2], ['얼음 덩어리가 녹아 물이 되면 <b>무게</b>는?', ['늘어나요', '그대로예요', '줄어들어요'], 1], ['물이 끓을 때 물속에서 생기는 <b>거품</b>의 정체는?', ['공기', '수증기', '얼음'], 1]],
        ok: '안전 점검 통과! 얼음을 퐁당 넣었어요.', onSolve: () => { a.take('iceblock'); a.setFlag('heater'); setTimeout(() => a.look('♨️ 얼음이 녹았어요', '<div class="paper">얼음이 스르르 녹아 물이 되었어요(얼음 → 물). 물 위로 떠오른 카드를 건졌어요. <b>관제 돔 출입 카드</b>!<br>카드 뒷면 글씨: <i>“해치 암호는 물 탱크 그래프에 있다. — 교관 K”</i><br>또 교관 K예요. 대체 누구일까요?</div>', 'heater'), 1300); setTimeout(() => a.give('domecard', '천장 해치의 카드 구멍에 대 봐요.'), 1900); } });
    },
    graph(a) { a.done('graph'); a.look('📈 물 탱크 그래프', `<div class="paper">${graphSVG()}<br>2시간마다 물 탱크에 남은 물의 양을 쟀어요. 정전 때문에 <b>오전 11시</b> 기록이 지워졌어요.</div>`, 'graph'); },
    hatch(a, sel) {
      if (a.flag('hatch')) return a.next();
      if (!a.flag('hatchcard')) {
        if (sel !== 'domecard') return a.toast(a.has('domecard') ? '💳 출입 카드를 골라 카드 구멍에 대 봐요!' : '사다리 위 천장 해치 옆 카드 구멍에 빨간불이 깜빡여요. 관제 돔 출입 카드가 필요해요.', 2600);
        a.take('domecard'); a.setFlag('hatchcard'); a.toast('삑! 카드 확인. 이제 해치 암호를 넣어요.', 1600);
      }
      a.lock({ type: 'number', title: '🔢 천장 해치 암호', intro: '<div class="paper">암호판: <b>“해치 암호 = 오전 11시에 물 탱크에 있던 물의 양(L)”</b><br>물 탱크 그래프의 선을 따라 읽어 봐요.</div>', placeholder: '몇 L?', max: 2, answer: '33',
        wrong: v => { const s = String(v).trim(); return s === '36' || s === '30' ? '10시와 12시 사이, 그 한가운데를 읽어요.' : s === '8' ? '8L는 가장 많이 줄어든 양이에요. 11시의 물의 양을 찾아요.' : s === '34' || s === '32' ? '거의 다 왔어요! 36과 30의 한가운데는?' : null; },
        ok: '철컥! 천장 해치가 열리고 몸이 둥실 떠올라요~', onSolve: () => { a.setFlag('hatch'); a.done('hatch'); setTimeout(() => a.next(), 1600); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1), fixed = a.flag('column');
    r.level = Math.min(fixed ? 2.9 : .7, Math.max(r.level || .7, .7) + (fixed ? dt * .4 : 0)); r.water.scale.y = r.level; r.water.position.y = .36 + r.level / 2;
    r.bubbles.forEach((b, i) => { b.position.y += dt * (fixed ? .7 + (i % 3) * .2 : .08); if (b.position.y > .36 + r.level - .05) b.position.y = .45; });
    r.scrOff.visible = !fixed; r.scrOn.visible = fixed;
    r.heatWin.material.emissive.set(fixed ? 0xff7a00 : 0x1565c0); r.heatWin.material.emissiveIntensity = fixed ? .8 + Math.sin(tt * 4) * .25 : .5;
    r.steams.forEach(s => { const p = (tt * .4 + s.userData.o) % 1; s.visible = fixed; s.position.y = 1.8 + p * .9; s.position.x = .2 + Math.sin(p * 6) * .08; s.scale.setScalar(.6 + p * 1.6); s.material.opacity = .45 * (1 - p); });
    if (!a.flag('net')) { const k = Math.abs(Math.sin(tt * 1.6)); r.ice.position.set(Math.sin(tt * .5) * .3, 1.5 + Math.sin(tt * .9) * .15, -.18 + k * .1); r.ice.rotation.set(tt * .6, tt * .4, 0); } else r.ice.visible = false;
    if (a.flag('hatch')) { r.hlid.rotation.z = Math.max(-1.7, r.hlid.rotation.z - dt * 2); r.beam.visible = true; }
    r.kled.material.emissive.set(a.flag('hatchcard') ? 0x4cff7a : 0xff3030);
    r.bolt.position.y = 2.3 + Math.sin(tt * 1.6) * .06; r.bolt.rotation.y = Math.sin(tt * 3) * .25;
  },
};

/* ---------- 방 3 : 지구가 보이는 유리 관제 돔 ---------- */
const RD = 6.5;
const BTN = [['b1', '45°', '🔵', '#1e88e5'], ['b2', '120°', '🟠', '#fb8c00'], ['b3', '90°', '🟢', '#43a047'], ['b4', '95°', '🟣', '#8e24aa'], ['b5', '180°', '🔴', '#e53935'], ['b6', '170°', '🟡', '#fdd835']];
const SOLAR_SVG = '<svg viewBox="0 0 600 225" width="100%" style="max-width:540px;background:#0b1a33;border-radius:10px"><g fill="none" stroke-width="3">'
  + '<polyline points="20,190 280,190" stroke="#b0bec5"/><polyline points="20,190 210,30" stroke="#ffd54f" stroke-dasharray="8 5"/><polyline points="280,190 172.6,62" stroke="#64b5f6" stroke-width="6"/>'
  + '<polyline points="161.9,71 170.9,81.7 181.6,72.7" stroke="#fff"/><path d="M 52 190 A 32 32 0 0 0 44.5 169.4" stroke="#fff"/><path d="M 248 190 A 32 32 0 0 1 259.4 165.5" stroke="#ff8a80"/>'
  + '<polyline points="350,185 533.8,185 460.4,27.7 350,91.5 350,185" stroke="#64b5f6" stroke-width="4"/><polyline points="364,185 364,171 350,171" stroke="#fff"/></g>'
  + '<g font-size="16" fill="#fff" font-family="sans-serif"><text x="62" y="178">40°</text><text x="236" y="176" fill="#ff8a80" font-size="20">㉠</text><text x="200" y="22" fill="#ffd54f">☀ 햇빛</text><text x="236" y="112" fill="#64b5f6">전지판</text><text x="150" y="212" fill="#b0bec5">바닥</text>'
  + '<text x="360" y="108">120°</text><text x="452" y="62">85°</text><text x="502" y="176" fill="#ff8a80" font-size="20">㉡</text><text x="415" y="212" fill="#b0bec5">전지판 버팀 틀</text></g></svg>';
const room3 = {
  id: 'dome', name: '관제 돔', bounds: { type: 'circle', r: 5.6 }, start: { x: 0, z: 3.4, yaw: 0 }, bg: 0x01030a, exposure: 1.1,
  models: [],
  decoys: ['holo', 'scope'], sparkY: { bolt3: 2.85, arm: 2.15, solar: 2.15, fog: 2.45, capsule: 2.75, holo: 2.3, scope: 2.0 },
  intro: '🌍 <b>관제 돔</b><br>와아! 유리 돔 너머로 커다란 파란 지구가 보여요. 귀환 캡슐은… 정거장 바깥에 둥둥 떠 있어요!',
  hints: ['서쪽 <b>로봇 팔 조종대</b>의 카드대로 팔을 돌려요. ⬆에서 시작해서 한 번 돌릴 때마다 팔이 가리키는 쪽을 차례로 입력해요.', '동쪽 <b>태양 전지판</b> 화면의 두 그림에서 모르는 각을 구해요(삼각형 세 각의 합 180°, 사각형 네 각의 합 360°). 차가운 <b>관측 창</b>에 입김을 불면 발사 버튼 단서가 보여요.', '로봇 팔: <b>➡ ⬅ ⬇ ➡</b>. 전지판: 180 − 90 − 40 = <b>50°</b>, 360 − 90 − 120 − 85 = <b>65°</b>. 발사 버튼: 둔각인 <b>120°, 95°, 170°</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    const sv = []; for (let i = 0; i < 1500; i++) { const u = rnd(-1, 1), th = rnd(0, Math.PI * 2), s = Math.sqrt(1 - u * u); sv.push(70 * s * Math.cos(th), 70 * u, 70 * s * Math.sin(th)); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sv, 3)); const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false })); scene.add(stars);
    const earthT = ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1c56a3'); gr.addColorStop(.5, '#2a74c9'); gr.addColorStop(1, '#1c56a3'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const blob = (x, y, r, cl) => { g.fillStyle = cl; g.beginPath(); for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2, rr = r * (.6 + Math.random() * .6); g.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr * .8); } g.closePath(); g.fill(); }; for (let i = 0; i < 9; i++) { const x = rnd(0, w), y = rnd(h * .2, h * .8); for (let k = 0; k < 7; k++) blob(x + rnd(-70, 70), y + rnd(-45, 45), rnd(25, 60), k % 3 ? '#4f8f3a' : '#9a8550'); } g.fillStyle = '#f4f8ff'; g.fillRect(0, 0, w, h * .06); g.fillRect(0, h * .94, w, h * .06); g.globalAlpha = .55; g.fillStyle = '#ffffff'; for (let i = 0; i < 70; i++) { g.beginPath(); g.ellipse(rnd(0, w), rnd(h * .1, h * .9), rnd(20, 70), rnd(5, 14), rnd(-.4, .4), 0, 7); g.fill(); } g.globalAlpha = 1; });
    const earth = new THREE.Group(); earth.position.set(0, -20, -36); const eb = new THREE.Mesh(new THREE.SphereGeometry(30, 64, 32), M(0xffffff, { map: earthT, r: .85, e: 0x0a1a3a, ei: .45 })); earth.add(eb); earth.add(new THREE.Mesh(new THREE.SphereGeometry(30.9, 64, 32), new THREE.MeshBasicMaterial({ color: 0x6ec6ff, transparent: true, opacity: .35, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false }))); scene.add(earth);
    const sunP = new THREE.Vector3(40, 22, 28); scene.add(at(sph(1.6, basic(c, 0xfff6d0), 16), sunP.x, sunP.y, sunP.z)); scene.add(at(sph(4, basic(c, 0xffe9a0, .25, true), 16), sunP.x, sunP.y, sunP.z));
    const sun = new THREE.DirectionalLight(0xfff1d6, 1.5); sun.position.copy(sunP); scene.add(sun);
    const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x1a2230, .6); scene.add(hemi); const amb = new THREE.AmbientLight(0x223044, .35); scene.add(amb);
    // 바닥, 아래 벽, 유리 돔, 뼈대
    const deck = ctex(512, 512, (g, w) => { g.fillStyle = '#5a6778'; g.fillRect(0, 0, w, w); g.strokeStyle = '#3f4a58'; g.lineWidth = 5; for (let r = 30; r < w / 2; r += 44) { g.beginPath(); g.arc(w / 2, w / 2, r, 0, 7); g.stroke(); } for (let k = 0; k < 24; k++) { g.beginPath(); g.moveTo(w / 2, w / 2); g.lineTo(w / 2 + Math.cos(k * Math.PI / 12) * w, w / 2 + Math.sin(k * Math.PI / 12) * w); g.stroke(); } });
    const fl = new THREE.Mesh(new THREE.CircleGeometry(RD, 64), M(0xffffff, { map: deck, r: .6, m: .35 })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const lw = new THREE.Mesh(new THREE.CylinderGeometry(RD, RD, 1.0, 64, 1, true), M(0xffffff, { map: panelTex(c, '#b9c3cf', [16, 1]), r: .5, m: .2, side: THREE.DoubleSide })); lw.position.y = .5; scene.add(lw);
    const ledR = new THREE.Mesh(new THREE.TorusGeometry(RD - .15, .03, 6, 96), M(0x40e0ff, { e: 0x40e0ff, ei: 1.5 })); ledR.rotation.x = Math.PI / 2; ledR.position.y = .04; scene.add(ledR);
    const glassM = M(0xbfe6ff, { t: true, op: .07, r: .05, m: .3, side: THREE.DoubleSide }); glassM.depthWrite = false;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(RD, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), glassM); dome.position.y = 1.0; scene.add(dome);
    const ribM = M(0xdfe6ee, { m: .6, r: .3 });
    for (let k = 0; k < 4; k++) { const rb = new THREE.Mesh(new THREE.TorusGeometry(RD, .06, 6, 48, Math.PI), ribM); rb.rotation.y = k * Math.PI / 4; rb.position.y = 1.0; scene.add(rb); }
    for (const e of [0, .45, .9, 1.25]) { const rr = new THREE.Mesh(new THREE.TorusGeometry(RD * Math.cos(e), e ? .05 : .09, 6, 64), ribM); rr.rotation.x = Math.PI / 2; rr.position.y = 1.0 + RD * Math.sin(e); scene.add(rr); }
    // 훈련 종료 화면 (반전 때 나타남)
    const endT = ctex(1024, 512, (g, w, h) => { g.fillStyle = '#e6ebf1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c3ccd8'; g.lineWidth = 2; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } TXT(g, '🎓 우주인 훈련 시뮬레이션 종료', w / 2, h * .64, 62, '#1a3a6a'); TXT(g, '최종 합격 ✔', w / 2, h * .8, 52, '#2e7d32'); }, [4, 1]); endT.repeat.x = -4;
    const endM = new THREE.MeshBasicMaterial({ map: endT, transparent: true, opacity: 0, side: THREE.BackSide, depthWrite: false }); const endDome = new THREE.Mesh(new THREE.SphereGeometry(RD - .1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), endM); endDome.position.y = 1.0; endDome.visible = false; scene.add(endDome);
    // 올라온 바닥 해치 (남쪽)
    const fh = new THREE.Mesh(new THREE.TorusGeometry(.6, .07, 8, 28), M(0x78909c, { m: .6 })); fh.rotation.x = Math.PI / 2; fh.position.set(0, .04, 4.7); scene.add(fh); scene.add(at(new THREE.Mesh(new THREE.CircleGeometry(.56, 28), basic(c, 0x9fdcff)), 0, .02, 4.7)); scene.children[scene.children.length - 1].rotation.x = -Math.PI / 2; col(0, 4.7, .65);
    // 지구 홀로그램 탁자 (가운데, 헛다리)
    const ho = new THREE.Group(); ho.add(at(cyl(.85, 1.0, .9, M(0x37474f, { m: .5, r: .4 }), 32), 0, .45, 0)); ho.add(at(cyl(.88, .88, .04, M(0x40e0ff, { e: 0x40e0ff, ei: 1.2 }), 32), 0, .92, 0));
    const holoG = new THREE.Group(); holoG.position.y = 1.55; holoG.add(new THREE.Mesh(new THREE.SphereGeometry(.42, 16, 12), new THREE.MeshBasicMaterial({ color: 0x40e0ff, wireframe: true, transparent: true, opacity: .55 }))); holoG.add(new THREE.Mesh(new THREE.SphereGeometry(.4, 16, 12), basic(c, 0x1e88e5, .25, true))); const orb = new THREE.Mesh(new THREE.TorusGeometry(.65, .01, 6, 48), basic(c, 0x80ffff, .7, true)); orb.rotation.x = 1.3; holoG.add(orb); const dot = at(sph(.04, basic(c, 0xffffff), 8), .65, 0, 0); const dotG = new THREE.Group(); dotG.rotation.x = 1.3 - Math.PI / 2; dotG.add(dot); holoG.add(dotG); ho.add(holoG);
    ho.add(new THREE.Mesh(new THREE.ConeGeometry(.5, .6, 24, 1, true), basic(c, 0x40e0ff, .1, true))); ho.children[ho.children.length - 1].position.y = 1.22; ho.children[ho.children.length - 1].rotation.x = Math.PI;
    ho.position.set(0, 0, -.6); scene.add(ho); obj('holo', ho, [0, .9], '지구 홀로그램 탁자'); col(0, -.6, 1.05);
    // 조종대 만들기 (책상 + 기울인 화면)
    const desk = (x, z, draw, tag, tagCol) => { const g = new THREE.Group(); g.add(at(box(1.6, .85, .7, M(0x455a64, { m: .5, r: .4 })), 0, .43, 0)); const tl = new THREE.Group(); tl.position.set(0, .9, -.1); tl.rotation.x = -.75; g.add(tl); tl.add(at(box(1.5, .95, .05, M(0x1c2530)), 0, .45, 0)); const scr = screen(c, 1.4, .86, 700, 430, draw); scr.position.set(0, .45, .03); tl.add(scr); g.add(at(label(c, 1.2, .22, tag, '#102030', tagCol, 30), 0, 2.05, -.88)); g.add(at(box(.08, 1.25, .08, M(0x37474f)), 0, 1.4, -.92)); faceTo(g, x, z, 0, 0); scene.add(g); col(x, z, .75); return g; };
    const armDesk = desk(-5.0, -1.0, (g, w, h) => { g.fillStyle = '#071528'; g.fillRect(0, 0, w, h); TXT(g, '🦾 로봇 팔 조종 카드', w / 2, 42, 40, '#80d8ff'); TXT(g, '지금 팔이 가리키는 쪽: ⬆ (위)', w / 2, 100, 32, '#fff59d'); ['① 시계 방향으로 90°', '② 시계 반대 방향으로 180°', '③ 시계 방향으로 270°', '④ 시계 반대 방향으로 90°'].forEach((s, i) => TXT(g, s, 60, 165 + i * 56, 34, '#e3f2fd', 'left')); TXT(g, '돌릴 때마다 팔이 가리키는 쪽을 차례로!', w / 2, 400, 26, '#ffab91'); }, '🦾 로봇 팔 조종대', '#80d8ff');
    const stick = new THREE.Group(); stick.add(at(cyl(.02, .02, .25, M(0x212121), 6), 0, .12, 0)); stick.add(at(sph(.05, M(0xe53935), 10), 0, .26, 0)); stick.position.set(.55, .85, .2); armDesk.add(stick);
    obj('arm', armDesk, [-3.8, -.8], '로봇 팔 조종대');
    const solDesk = desk(5.0, -1.0, (g, w, h) => { g.fillStyle = '#0b1a33'; g.fillRect(0, 0, w, h); TXT(g, '☀️ 태양 전지판 각도 맞추기', w / 2, 34, 34, '#fff59d'); g.save(); g.translate(20, 60); g.scale(660 / 600, 330 / 225); g.lineWidth = 3; g.strokeStyle = '#b0bec5'; g.beginPath(); g.moveTo(20, 190); g.lineTo(280, 190); g.stroke(); g.strokeStyle = '#ffd54f'; g.beginPath(); g.moveTo(20, 190); g.lineTo(210, 30); g.stroke(); g.strokeStyle = '#64b5f6'; g.lineWidth = 6; g.beginPath(); g.moveTo(280, 190); g.lineTo(172.6, 62); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(350, 185); g.lineTo(533.8, 185); g.lineTo(460.4, 27.7); g.lineTo(350, 91.5); g.closePath(); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(161.9, 71); g.lineTo(170.9, 81.7); g.lineTo(181.6, 72.7); g.stroke(); g.beginPath(); g.moveTo(364, 185); g.lineTo(364, 171); g.lineTo(350, 171); g.stroke(); TXT(g, '40°', 70, 175, 18, '#fff'); TXT(g, '㉠', 246, 172, 24, '#ff8a80'); TXT(g, '☀ 햇빛', 215, 20, 18, '#ffd54f'); TXT(g, '전지판', 262, 110, 18, '#64b5f6'); TXT(g, '120°', 378, 104, 18, '#fff'); TXT(g, '85°', 462, 58, 18, '#fff'); TXT(g, '㉡', 508, 172, 24, '#ff8a80'); g.restore(); }, '☀️ 태양 전지판 조종대', '#fff59d');
    for (const x of [-.4, .4]) { const kb = cyl(.07, .07, .05, M(0xb0bec5, { m: .6 }), 16); kb.position.set(x, .87, .22); solDesk.add(kb); }
    obj('solar', solDesk, [3.8, -.8], '태양 전지판 조종대');
    // 바깥 로봇 팔 (서쪽)
    const armB = new THREE.Group(); armB.position.set(-9.5, 0, -2.0); armB.add(at(cyl(.35, .45, 3.0, M(0xeceff1, { m: .3, r: .4 }), 16), 0, .5, 0)); const shoulder = new THREE.Group(); shoulder.position.y = 2.1; armB.add(shoulder); shoulder.add(at(sph(.35, M(0x90a4ae, { m: .5 }), 12), 0, 0, 0));
    const up1 = cyl(.18, .18, 3.0, M(0xffffff, { r: .4 }), 12); up1.position.y = 1.5; const upG = new THREE.Group(); upG.rotation.z = -.5; upG.add(up1); shoulder.add(upG); const elbow = new THREE.Group(); elbow.position.y = 3.0; upG.add(elbow); elbow.add(at(sph(.25, M(0x90a4ae, { m: .5 }), 12), 0, 0, 0)); const fo = cyl(.15, .15, 2.6, M(0xffffff, { r: .4 }), 12); fo.position.y = 1.3; elbow.add(fo); elbow.rotation.z = 1.6; const hand = new THREE.Group(); hand.position.y = 2.6; elbow.add(hand); hand.add(at(cyl(.22, .15, .3, M(0x546e7a, { m: .6 }), 12), 0, .1, 0)); for (const s of [-1, 1]) hand.add(at(box(.06, .3, .1, M(0x37474f)), s * .14, .35, 0));
    scene.add(armB);
    // 바깥 태양 전지판 (동쪽)
    const truss = at(box(.3, .3, 14, M(0xb0bec5, { m: .6 })), 13, 3.0, -2.0); scene.add(truss); const wings = []; const panelT = ctex(256, 128, (g, w, h) => { g.fillStyle = '#0d2a6b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5c8fe6'; g.lineWidth = 2; for (let x = 0; x <= w; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } });
    for (const z of [-7, -3.4, .2, 3.8]) for (const s of [-1, 1]) { const wg = new THREE.Group(); wg.position.set(13, 3.0, z); const pn = new THREE.Mesh(new THREE.BoxGeometry(.05, 2.6, 3.0), M(0xffffff, { map: panelT, r: .25, m: .5, e: 0x1a3a8a, ei: .2 })); pn.position.y = s * 1.5; wg.add(pn); scene.add(wg); wings.push(wg); }
    // 귀환 캡슐 + 출입구 (북쪽)
    const bay = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 3.2, 28, 1, true), M(0xffffff, { map: panelTex(c, '#c9d2dd', [6, 1]), r: .5, side: THREE.DoubleSide })); bay.rotation.x = Math.PI / 2; bay.position.set(0, 1.45, -7.9); scene.add(bay); scene.add(at(new THREE.Mesh(new THREE.CircleGeometry(1.1, 28), M(0x8796a8, { side: THREE.DoubleSide })), 0, 1.45, -9.45));
    const bayL = new THREE.PointLight(0xffffff, 3, 4, 1.5); bayL.position.set(0, 2.2, -7.2); scene.add(bayL);
    const cap = new THREE.Group(); const capTilt = new THREE.Group(); cap.add(capTilt); const cbody = new THREE.Group(); cbody.rotation.x = Math.PI / 2; capTilt.add(cbody);
    cbody.add(at(cyl(.45, .9, 1.3, M(0xf2f4f7, { r: .35, m: .3 }), 28), 0, 0, 0)); cbody.add(at(cyl(.93, .93, .15, M(0x5d4037, { r: .8 }), 28), 0, -.7, 0)); cbody.add(at(cyl(.3, .45, .2, M(0x90a4ae, { m: .6 }), 20), 0, .75, 0));
    cbody.add(at(cyl(.7, .75, .1, M(0x1565c0), 28), 0, -.25, 0)); for (let k = 0; k < 3; k++) { const wnd = new THREE.Mesh(new THREE.CircleGeometry(.1, 16), M(0x0d1b2a, { e: 0x40c4ff, ei: .4 })); const an = k * 2.1; wnd.position.set(Math.sin(an) * .7, .1, Math.cos(an) * .7); wnd.lookAt(Math.sin(an) * 3, .1, Math.cos(an) * 3); cbody.add(wnd); }
    const flame = new THREE.Mesh(new THREE.ConeGeometry(.6, 2.2, 16, 1, true), basic(c, 0xffa040, .85, true)); flame.position.y = -1.9; flame.rotation.x = Math.PI; flame.visible = false; cbody.add(flame);
    const capA = new THREE.Vector3(-7.5, 4.0, -12), capB = new THREE.Vector3(0, 1.45, -8.2); cap.position.copy(capA); scene.add(cap);
    const port = new THREE.Group(); port.add(at(new THREE.Mesh(new THREE.TorusGeometry(1.05, .12, 10, 40), M(0x78909c, { m: .7, r: .3 })), 0, 1.45, -.4));
    port.add(at(new THREE.Mesh(new THREE.TorusGeometry(1.2, .05, 6, 40), M(0xfdd835, { e: 0x5a4a00, ei: .4 })), 0, 1.45, -.38)); const pglass = new THREE.Mesh(new THREE.CircleGeometry(1.0, 32), M(0xbfe6ff, { t: true, op: .18, r: .05 })); pglass.material.depthWrite = false; pglass.position.set(0, 1.45, -.42); port.add(pglass);
    const pnl = new THREE.Group(); pnl.position.set(1.55, 0, -.1); pnl.add(at(box(.6, 1.0, .4, M(0x455a64, { m: .5 })), 0, .5, 0)); const ptl = new THREE.Group(); ptl.position.set(0, 1.0, 0); ptl.rotation.x = -.7; pnl.add(ptl); ptl.add(at(box(.62, .5, .05, M(0x1c2530)), 0, .2, 0));
    ptl.add(at(screen(c, .58, .44, 384, 292, (g, w, h) => { g.fillStyle = '#0b1220'; g.fillRect(0, 0, w, h); TXT(g, '🚀 발사 버튼', w / 2, 30, 30, '#ffcc80'); BTN.forEach(([, deg, , cl], i) => { const x = 70 + (i % 3) * 122, y = 110 + Math.floor(i / 3) * 112; g.fillStyle = cl; g.beginPath(); g.arc(x, y, 30, 0, 7); g.fill(); TXT(g, deg, x, y + 50, 28, '#fff'); }); }), 0, .2, .03));
    port.add(pnl); port.add(at(label(c, 1.6, .26, '🚀 귀환 캡슐 출입구', '#3e2723', '#ffcc80', 32), 0, 2.85, -.4));
    faceTo(port, 0, -5.9, 0, 0); scene.add(port); obj('capsule', port, [0, -4.5], '귀환 캡슐 출입구'); col(1.55, -5.8, .45);
    // 관측 창 (북동쪽): 입김을 불면 글씨
    const fw = new THREE.Group(); fw.add(at(cyl(.08, .1, 1.1, M(0x546e7a, { m: .5 }), 10), 0, .55, -.1)); fw.add(at(new THREE.Mesh(new THREE.TorusGeometry(.55, .07, 8, 32), M(0x90a4ae, { m: .6, r: .3 })), 0, 1.6, 0));
    fw.add(at(new THREE.Mesh(new THREE.CircleGeometry(.52, 32), new THREE.MeshBasicMaterial({ map: space(c, true) })), 0, 1.6, -.03));
    fw.add(at(new THREE.Mesh(new THREE.CircleGeometry(.52, 32), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: ctex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(230,245,255,.6)'; g.lineWidth = 2; for (let i = 0; i < 26; i++) { const an = rnd(0, 6.28), r1 = rnd(.78, .95) * w / 2; g.beginPath(); g.moveTo(w / 2 + Math.cos(an) * r1, h / 2 + Math.sin(an) * r1); g.lineTo(w / 2 + Math.cos(an + rnd(-.2, .2)) * w / 2, h / 2 + Math.sin(an + rnd(-.2, .2)) * w / 2); g.stroke(); } }) })), 0, 1.6, -.01));
    const fog = new THREE.Mesh(new THREE.CircleGeometry(.52, 32), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: ctex(256, 256, (g, w, h) => { g.fillStyle = 'rgba(235,245,255,.82)'; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, 7); g.fill(); g.globalCompositeOperation = 'destination-out'; TXT(g, '발사 버튼은', w / 2, 80, 30, '#000'); TXT(g, '둔각만!', w / 2, 130, 48, '#000'); TXT(g, '— 교관 K', w / 2, 185, 24, '#000'); g.globalCompositeOperation = 'source-over'; }) })); fog.position.set(0, 1.6, .01); fog.visible = false; fw.add(fog);
    fw.add(at(label(c, 1.0, .2, '❄️ 관측 창 (아주 차가워요)', '#102030', '#b3e5fc', 26), 0, 2.32, 0));
    faceTo(fw, 3.4, -4.6, 0, 0); scene.add(fw); obj('fog', fw, [2.5, -3.4], '관측 창'); col(3.4, -4.6, .3);
    // 망원경 (헛다리)
    const sc = new THREE.Group(); for (let k = 0; k < 3; k++) { const lg = new THREE.Group(); lg.rotation.y = k * 2.1; const leg = cyl(.025, .025, 1.2, M(0x37474f), 6); leg.position.set(0, .55, .22); leg.rotation.x = -.35; lg.add(leg); sc.add(lg); } const tt2 = new THREE.Group(); tt2.position.y = 1.15; tt2.rotation.x = .6; tt2.add(at(cyl(.1, .13, 1.0, M(0xeceff1, { r: .4 }), 14), 0, .3, 0)); tt2.add(at(cyl(.14, .14, .08, M(0x263238), 14), 0, .82, 0)); sc.add(tt2);
    faceTo(sc, -3.5, 3.6, -8, 8); scene.add(sc); obj('scope', sc, [-2.6, 2.6], '망원경'); col(-3.5, 3.6, .45);
    // 볼트
    const bt = makeBolt(c); const bg = new THREE.Group(); bt.g.position.y = 2.3; bg.add(bt.g); faceTo(bg, 2.2, 2.6, 0, 4.5); scene.add(bg); obj('bolt3', bg, [1.5, 3.3], '볼트', 2.0);
    return { root: scene, stars, earth, eb, sun, hemi, amb, endDome, endM, holoG, shoulder, upG, elbow, wings, cap, capTilt, capA, capB, flame, fog, bolt: bt.g, boltRing: bt.ring };
  },
  objects: {
    holo(a) { a.toast('지구 홀로그램이 빙글빙글~ 작은 점 하나가 지구를 돌고 있어요. 바로 우리 정거장이에요!', 2600); },
    scope(a) { a.toast('망원경으로 보니 울퉁불퉁 달이 보여요. 토끼는… 안 보이네요. 🐰', 2200); },
    bolt3(a) {
      a.done('bolt3');
      a.look('🤖 볼트', '<div class="paper">“삐빅! 드디어 관제 돔이에요! 저 아래 파란 지구 보여요?<br>귀환 캡슐이 정거장 바깥에 둥둥 떠 있어요. ① <b>로봇 팔</b>로 캡슐을 붙잡아 출입구에 붙이고, ② <b>태양 전지판</b>을 해 쪽으로 돌려 전기를 모은 다음, ③ <b>발사 버튼</b>을 눌러요!”</div>', 'bolt3');
    },
    fog(a) {
      if (a.flag('fog')) return a.look('🌫️ 관측 창 글씨', '<div class="paper">흐려진 유리에 나타난 글씨: <b>“발사 버튼은 둔각만! — 교관 K”</b><br><small>둔각: 직각(90°)보다 크고 평각(180°)보다 작은 각</small></div>', 'fog');
      a.setFlag('fog');
      a.look('🌫️ 차가운 관측 창', '<div class="paper">아주 차가운 관측 창에 입김을 호~ 불었어요. 유리가 뿌옇게 흐려져요. 입김 속 <b>수증기</b>가 차가운 유리에 닿아 작은 물방울이 된 거예요(<b>응결</b>).<br>그런데 흐려진 유리에 손가락으로 쓴 글씨가 나타났어요!<br><b style="font-size:20px">“발사 버튼은 둔각만! — 교관 K”</b><br><small>둔각: 직각(90°)보다 크고 평각(180°)보다 작은 각</small></div>', 'fog');
    },
    arm(a) {
      if (a.flag('arm')) return a.toast('로봇 팔이 캡슐을 출입구에 꼭 붙여 놓았어요.');
      a.lock({ type: 'dir', title: '🦾 로봇 팔 조종', intro: '<div class="paper">조종 카드: 로봇 팔은 지금 <b>⬆ (위)</b>를 가리켜요. 차례로 돌린 뒤, 돌릴 때마다 팔이 가리키는 쪽을 입력해요.<br>① 시계 방향으로 <b>90°</b><br>② 시계 반대 방향으로 <b>180°</b><br>③ 시계 방향으로 <b>270°</b><br>④ 시계 반대 방향으로 <b>90°</b></div>', answer: ['right', 'left', 'down', 'right'],
        ok: '위잉~ 철컥! 로봇 팔이 캡슐을 붙잡았어요.', onSolve: () => { a.setFlag('arm'); setTimeout(() => a.toast('로봇 팔이 캡슐을 끌어와 출입구에 붙이고 있어요. 창밖을 봐요!', 2600), 1300); } });
    },
    solar(a) {
      if (a.flag('solar')) return a.toast('태양 전지판이 해를 똑바로 바라봐요. 전기가 가득!');
      a.lock({ type: 'dial', title: '☀️ 태양 전지판 각도', intro: `<div class="paper">햇빛이 전지판에 <b>직각</b>으로 닿아야 전기가 가장 많이 생겨요. 두 그림의 모르는 각을 구해 다이얼을 맞춰요.<br>${SOLAR_SVG}<br>㉠ 햇빛·바닥·전지판이 만든 <b>삼각형</b> · ㉡ 네 각이 있는 <b>버팀 틀(사각형)</b></div>`, wheels: [['30°', '40°', '50°', '65°', '70°'], ['30°', '40°', '50°', '65°', '70°']], answer: ['50°', '65°'],
        ok: '지이잉~ 전지판이 해를 향해 돌아가요!', onSolve: () => { a.setFlag('solar'); } });
    },
    capsule(a) {
      if (a.flag('launch')) return;
      if (!a.flag('arm')) return a.toast('캡슐이 아직 정거장 밖에 둥둥 떠 있어요. 로봇 팔로 붙잡아 와야 해요.', 2600);
      if (!a.flag('solar')) return a.toast('캡슐이 붙었지만 발사 화면이 깜깜해요. 태양 전지판으로 전기를 모아야 해요.', 2600);
      a.lock({ type: 'pick', title: '🚀 캡슐 발사 버튼', intro: '<div class="paper">발사 버튼이 여섯 개! 버튼마다 각도가 적혀 있어요. 맞는 버튼만 <b>모두</b> 골라요.<br>볼트: “단서는 아주 차가운 곳에 숨어 있대요…”</div>',
        items: BTN.map(([k, deg, e]) => ({ k, n: deg, e })), need: ['b2', 'b4', 'b6'],
        ok: '삐-빅! 발사 준비 완료!', onSolve: () => {
          a.setFlag('launch'); a.done('capsule');
          setTimeout(() => a.look('🚀 발사!', '<div class="paper">캡슐에 올라타 안전띠를 꽉! 볼트도 옆자리에 쏙.<br><b style="font-size:22px">5… 4… 3… 2… 1… 발사!</b><br>쿠르르릉— 몸이 의자에 꾹 눌려요. 그런데… <b>덜컹!</b> 창밖의 지구가 <b>툭</b> 꺼지더니, 하얀 화면에 글씨가 떠올라요.<br><i>“우주인 훈련 시뮬레이션 종료”</i> …?!</div>'), 1300);
          setTimeout(() => a.win(), 5200);
        } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2);
    r.earth.rotation.y += dt * .015; r.holoG.rotation.y += dt * .5;
    r.bolt.position.y = 2.3 + Math.sin(tt * 1.6) * .06; r.bolt.rotation.y = Math.sin(tt * .8) * .4;
    if (a.flag('arm')) r.armT = Math.min(1, (r.armT || 0) + dt * .3); const t = r.armT || 0, e = t * t * (3 - 2 * t);
    if (!a.flag('launch')) { r.cap.position.lerpVectors(r.capA, r.capB, e); r.capTilt.rotation.z = (1 - e) * .7; r.capTilt.rotation.y = (1 - e) * .5 + (1 - e) * Math.sin(tt * .5) * .1; }
    r.upG.rotation.z = -.5 + e * 1.0; r.elbow.rotation.z = 1.6 - e * .9; r.shoulder.rotation.y = e * -.9;
    if (a.flag('solar')) r.solT = Math.min(1, (r.solT || 0) + dt * .4); const st = r.solT || 0; r.wings.forEach((w, i) => { w.rotation.z = .1 + st * .75; w.children[0].material.emissiveIntensity = .2 + st * .5; });
    r.fog.visible = a.flag('fog');
    if (a.flag('launch')) {
      r.lt = (r.lt || 0) + dt; const lt = r.lt;
      r.root.position.x = lt < 3 ? Math.sin(lt * 60) * .025 * Math.min(1, lt) : 0;
      if (lt > .8) { r.flame.visible = lt < 3.5; r.cap.position.z -= dt * Math.min(30, (lt - .8) * 14); }
      if (lt > 2.2) { r.endDome.visible = true; r.endM.opacity = Math.min(.96, (lt - 2.2) * .7); if (r.endM.opacity > .9) { r.stars.visible = false; r.earth.visible = false; } r.hemi.intensity = .6 + Math.min(1, lt - 2.2) * .5; r.boltRing.material.emissive.set(0x7cff8a); }
    }
  },
};

export default {
  id: 'g4-station-3d', title: '우주 정거장 수리', emoji: '🛰️', subtitle: '4학년 · 수학 · 과학', grade: 4, homeUrl: '../../', sparkles: true,
  theme: { gold: '#7fd8ff', night: '#050a1a', panel: 'rgba(10,22,48,.92)', box1: '#173463', box2: '#0e2247', line: 'rgba(127,216,255,.45)' },
  story: '<p>오늘은 새내기 우주인의 첫 우주 근무 날! 셔틀을 타고 우주 정거장 <b>별바다호</b>에 막 도착했어요.</p><p>그런데 도킹하자마자 <b>쿵!</b> 작은 우주 먼지가 정거장에 부딪혀 전기가 나갔어요. 빨간 비상등만 깜빡깜빡… 타고 온 셔틀은 이미 떠났고, 지구로 돌아갈 방법은 맨 위 관제 돔의 <b>귀환 캡슐</b>뿐이에요.</p><p>도우미 로봇 <b>볼트</b>와 함께 <b>도킹 통로 → 물 순환 모듈 → 관제 돔</b>을 차례로 고치고 캡슐을 띄워요! 찾은 물건은 소지품에서 <b>골라서 쓰거나, 두 개를 차례로 눌러 합칠 수</b> 있어요. 막히면 💡 힌트!</p>',
  winText: '<p>캡슐 문이 열리자 박수 소리가 쏟아져요! 여기는 우주가 아니라 지구의 <b>우주인 훈련 센터</b>. 지금까지 모든 것이 마지막 <b>훈련 시뮬레이션</b>이었어요.</p><p>숨은 글씨를 남긴 <b>교관 K</b>가 웃으며 말해요. “자외선 글씨, 얼음 속 카드, 입김 글씨까지 모두 찾았구나! 큰 수, 물의 상태 변화, 꺾은선그래프, 각도까지 척척. <b>최종 합격!</b>” 볼트가 삐빅 윙크해요. “사실 저도 훈련용 로봇이었어요!” 🚀</p>',
  titles: ['🏆 우주인 최종 합격', '🚀 믿음직한 정비사', '🛰️ 새내기 우주인', '🌍 우주 구경꾼'],
  items: {
    lamp: { n: '작업등', e: '💡', d: '하얀 빛만 나와요. 무언가 끼울 홈이 있어요.' },
    filter: { n: '보라색 필터', e: '🟣', d: '보라색 유리 필터예요. 빛에 씌우면…?' },
    uv: { n: '자외선 전등', e: '🔦', d: '골라 놓으면 보라 불빛이 켜져요. 숨은 글씨를 비춰 봐요.' },
    iceblock: { n: '얼음 덩어리', e: '🧊', d: '얼음 속에 노란 카드가 갇혀 있어요.' },
    domecard: { n: '관제 돔 출입 카드', e: '💳', d: '천장 해치의 카드 구멍에 대 봐요.' },
  },
  combos: [['lamp', 'filter', 'uv', '작업등에 보라색 필터를 끼웠어요! 자외선 전등 완성. 골라 놓으면 보라 불빛이 켜져요. 🔦']],
  rooms: [room1, room2, room3],
};
