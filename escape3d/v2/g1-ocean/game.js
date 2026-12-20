/* 1학년 「바닷속 친구들」 — 방 2개 (한 방향으로 나아가는 구조)
   길쭉한 원통 잠수함 퐁당호(모양 세기·레버 길이 비교·바닥 해치) → 넓고 둥근 산호 마을(문어 선장 구하기·시계탑 4시 30분·엄마 고래 부르기)
   교과: 여러 가지 모양(▲■●), 길이 비교(가장 길다·가장 짧다), 시계 보기(몇 시, 몇 시 30분), 9까지의 수 가르기 */

/* ---------- 공통 도우미 ---------- */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size, fg); }) }));
const glow = (c, col, op = 1, add = false) => new c.THREE.MeshBasicMaterial({ color: col, transparent: op < 1 || add, opacity: op, depthWrite: !(op < 1 || add), blending: add ? c.THREE.AdditiveBlending : c.THREE.NormalBlending, side: c.THREE.DoubleSide });

// 작은 물고기 (몸통 + 꼬리), +x 쪽이 머리
function fish(c, col, s = 1) {
  const { THREE, M, sph, at } = c; const g = new THREE.Group();
  const b = at(sph(.1 * s, M(col, { r: .5 }), 10), 0, 0, 0); b.scale.set(1.5, 1, .55); g.add(b);
  const t = new THREE.Mesh(new THREE.ConeGeometry(.07 * s, .12 * s, 4), M(col, { r: .5 })); t.rotation.z = Math.PI / 2; t.position.x = -.18 * s; t.scale.set(1, 1, .4); g.add(t);
  return g;
}

/* ---------- 모양 그림 (사물함 번호 단서) : ▲5 ■3 ●6 ---------- */
const CIR = [[95, 150, 28, '#ff8a3d'], [255, 85, 22, '#ffd54f'], [190, 40, 10, '#e3f2fd'], [205, 72, 7, '#e3f2fd'], [60, 45, 9, '#e3f2fd'], [355, 35, 11, '#e3f2fd']];
const TRI = [[121, 150, 150, 128, 150, 172, '#ff8a3d'], [275, 85, 298, 70, 298, 100, '#ffd54f'], [262, 170, 300, 132, 338, 170, '#e53935'], [150, 240, 175, 195, 200, 240, '#78909c'], [345, 240, 365, 205, 385, 240, '#78909c']];
const SQU = [[270, 170, 60, '#8d6e63'], [25, 195, 40, '#ffb300'], [215, 205, 35, '#4db6ac']];
function shapeCanvas(g, w, h) {
  const k = w / 400; g.save(); g.scale(k, h / 250);
  const sky = g.createLinearGradient(0, 0, 0, 250); sky.addColorStop(0, '#81d4fa'); sky.addColorStop(1, '#1e88c0'); g.fillStyle = sky; g.fillRect(0, 0, 400, 250);
  g.strokeStyle = '#2e7d32'; g.lineWidth = 5; for (const x0 of [12, 112, 244, 392]) { g.beginPath(); g.moveTo(x0, 250); for (let y = 250; y > 150; y -= 10) g.lineTo(x0 + Math.sin(y / 9) * 5, y); g.stroke(); }
  g.fillStyle = '#ffe0a3'; g.beginPath(); g.moveTo(0, 250); for (let x = 0; x <= 400; x += 20) g.quadraticCurveTo(x + 10, 236, x + 20, 244); g.lineTo(400, 250); g.closePath(); g.fill();
  for (const [x, y, s, cl] of SQU) { g.fillStyle = cl; g.fillRect(x, y, s, s); }
  for (const [a, b, d, e, f, h2, cl] of TRI) { g.fillStyle = cl; g.beginPath(); g.moveTo(a, b); g.lineTo(d, e); g.lineTo(f, h2); g.closePath(); g.fill(); }
  for (const [x, y, r, cl] of CIR) { g.fillStyle = cl; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.restore();
}
const shapeSVG = () => `<svg viewBox="0 0 400 250" width="100%" style="max-width:440px;border-radius:10px;display:block;margin:6px auto"><defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#81d4fa"/><stop offset="1" stop-color="#1e88c0"/></linearGradient></defs><rect width="400" height="250" fill="url(#sea)"/>${[12, 112, 244, 392].map(x0 => `<polyline fill="none" stroke="#2e7d32" stroke-width="5" points="${Array.from({ length: 11 }, (_, i) => `${(x0 + Math.sin((250 - i * 10) / 9) * 5).toFixed(1)},${250 - i * 10}`).join(' ')}"/>`).join('')}<path d="M0 250 ${Array.from({ length: 20 }, (_, i) => `Q${i * 20 + 10} 236 ${i * 20 + 20} 244`).join(' ')} L400 250Z" fill="#ffe0a3"/>${SQU.map(([x, y, s, cl]) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${cl}"/>`).join('')}${TRI.map(([a, b, d, e, f, h, cl]) => `<polygon points="${a},${b} ${d},${e} ${f},${h}" fill="${cl}"/>`).join('')}${CIR.map(([x, y, r, cl]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cl}"/>`).join('')}</svg>`;

/* ---------- 시계 그림 (시간표) ---------- */
function clockSVG(h, m, R = 34) {
  const ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180, c = R + 4;
  const nums = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${(c + Math.sin(a) * R * .78).toFixed(1)}" y="${(c - Math.cos(a) * R * .78 + 3.5).toFixed(1)}" font-size="${R * .3}" text-anchor="middle" fill="#333">${i + 1}</text>`; }).join('');
  return `<svg width="${c * 2}" height="${c * 2}" style="vertical-align:middle"><circle cx="${c}" cy="${c}" r="${R}" fill="#fff" stroke="#5d4037" stroke-width="3"/>${nums}<line x1="${c}" y1="${c}" x2="${(c + Math.sin(ma) * R * .78).toFixed(1)}" y2="${(c - Math.cos(ma) * R * .78).toFixed(1)}" stroke="#1565c0" stroke-width="2.5" stroke-linecap="round"/><line x1="${c}" y1="${c}" x2="${(c + Math.sin(ha) * R * .48).toFixed(1)}" y2="${(c - Math.cos(ha) * R * .48).toFixed(1)}" stroke="#d32f2f" stroke-width="4" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="3" fill="#333"/></svg>`;
}
function clockCanvas(g, cx, cy, R, h, m) {
  g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.strokeStyle = '#5d4037'; g.lineWidth = 4; g.stroke();
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; TXT(g, String(i), cx + Math.sin(a) * R * .78, cy - Math.cos(a) * R * .78, R * .28, '#333'); }
  const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30; g.lineCap = 'round';
  g.strokeStyle = '#1565c0'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ma) * R * .78, cy - Math.cos(ma) * R * .78); g.stroke();
  g.strokeStyle = '#d32f2f'; g.lineWidth = 7; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ha) * R * .48, cy - Math.cos(ha) * R * .48); g.stroke();
}
const TIMES = [['🐠', '물고기 학교 가는 시각', 9, 0, '9시'], ['🦀', '꽃게 시장 여는 시각', 12, 30, '12시 30분'], ['🐢', '거북 할머니 낮잠 시각', 2, 0, '2시'], ['🐋', '엄마 고래가 지나가는 시각', 4, 30, '?']];

/* ---------- 방 1 : 노란 잠수함 퐁당호 (길쭉한 원통 방) ---------- */
const RX = 2.2, RY = 1.7, CY = .9, HD1 = 5.5;
const hullX = y => RX * Math.sqrt(Math.max(0, 1 - ((y - CY) / RY) ** 2));
// 둥근 벽에 붙이는 받침: g는 통로 쪽 바닥(반짝이 위치), p는 둥근 벽면에 맞춰 기울어진 판
function hullMount(c, side, z, y, inset = .1) {
  const { THREE, scene } = c; const g = new THREE.Group(); const x = side * (hullX(y) - inset); g.position.set(side * 1.3, 0, z); scene.add(g);
  const p = new THREE.Group(); p.position.set(x - side * 1.3, y, 0); g.add(p); g.updateMatrixWorld(true);
  p.lookAt(x - x / (RX * RX), y - (y - CY) / (RY * RY), z); return { g, p };
}
const LEVERS = [['o', '주황', '🟠', .38, 0xfb8c00, '#fb8c00'], ['r', '빨강', '🔴', .14, 0xe53935, '#e53935'], ['g', '초록', '🟢', .48, 0x43a047, '#43a047'], ['y', '노랑', '🟡', .3, 0xfdd835, '#fdd835'], ['b', '파랑', '🔵', .23, 0x1e88e5, '#1e88e5']];
const room1 = {
  id: 'sub', name: '노란 잠수함 퐁당호', bounds: { type: 'rect', hw: 2.0, hd: HD1 }, start: { x: 0, z: 4.6, yaw: 0 }, backStart: { x: .5, z: 4.1, yaw: 0 }, bg: 0x08202e, exposure: 1.05,
  models: ['helm'],
  decoys: ['periscope'], sparkY: { cockpit: 1.9, picture: 2.2, locker: 2.05, levers: 2.1, hatch: .7 },
  intro: '🟡 <b>노란 잠수함 퐁당호</b><br>쿵! 잠수함이 멈추고 빨간 불이 깜빡여요. 앞쪽 큰 창밖에서 무언가 꿈틀거려요… 선장님은 어디 갔을까요?',
  hints: ['맨 앞 <b>조종석</b>에서 선장님 쪽지를 읽어요. 사물함 번호는 벽에 걸린 <b>모양 그림</b> 속에 숨어 있어요.', '그림 속 ▲, ■, ● 모양을 하나씩 세어 사물함 바퀴를 맞춰요. 해치 옆 <b>레버 판</b>에서는 <b>가장 긴</b> 레버와 <b>가장 짧은</b> 레버를 골라요.', '사물함: <b>▲5 · ■3 · ●6</b>. 레버: <b>초록(가장 길어요) + 빨강(가장 짧아요)</b>. 해치가 열리면 잠수 헬멧을 골라 해치를 눌러요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    // 원통 몸체 (노란 철판 + 리벳)
    const hull = ctex(512, 512, (g, w, h) => { g.fillStyle = '#f3d36b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a43a'; g.lineWidth = 6; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); } g.fillStyle = '#a8862a'; for (let i = 0; i <= 4; i++) for (let j = 0; j < 16; j++) { g.beginPath(); g.arc(j * w / 16 + 16, i * h / 4 + 10, 4, 0, 7); g.fill(); } }, [8, 3]);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, HD1 * 2, 48, 1, true), M(0xffffff, { map: hull, side: THREE.BackSide, r: .55, m: .25 }));
    tube.rotation.x = Math.PI / 2; tube.scale.set(RX, 1, RY); tube.position.y = CY; scene.add(tube);
    const grate = ctex(256, 256, (g, w) => { g.fillStyle = '#5f6b73'; g.fillRect(0, 0, w, w); g.strokeStyle = '#3f484e'; g.lineWidth = 5; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.lineTo(i * w / 8, w); g.stroke(); g.beginPath(); g.moveTo(0, i * w / 8); g.lineTo(w, i * w / 8); g.stroke(); } }, [4, 12]);
    const fw = hullX(0); const floor = new THREE.Mesh(new THREE.PlaneGeometry(fw * 2 + .1, HD1 * 2), M(0xffffff, { map: grate, r: .5, m: .5 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    for (const s of [-1, 1]) { const cap = new THREE.Mesh(new THREE.CircleGeometry(1, 48), M(0xe8c45a, { r: .6, m: .3 })); cap.scale.set(RX, RY, 1); cap.position.set(0, CY, -s * HD1); if (s < 0) cap.rotation.y = Math.PI; scene.add(cap); }
    // 천장 관과 불빛
    for (const x of [-1.25, 1.25]) { const p = cyl(.05, .05, HD1 * 2, M(0x9e9e9e, { m: .7, r: .35 }), 10); p.rotation.x = Math.PI / 2; p.position.set(x, CY + RY * Math.sqrt(1 - (x / RX) ** 2) - .1, 0); scene.add(p); }
    scene.add(new THREE.HemisphereLight(0xfff3d6, 0x2a2418, .75)); scene.add(new THREE.AmbientLight(0x404858, .35));
    for (const z of [-3.6, 0, 3.6]) { scene.add(at(box(.5, .05, .9, M(0xffffff, { e: 0xfff3c4, ei: 1.6 })), 0, CY + RY - .06, z)); const L = new THREE.PointLight(0xffefc8, 4, 6, 1.8); L.position.set(0, 2.2, z); scene.add(L); }
    // 빨간 경고등 (빙글빙글)
    const alarm = new THREE.Group(); alarm.add(at(cyl(.12, .14, .12, M(0x424242), 12), 0, 0, 0)); const lamp = at(sph(.1, M(0xff1744, { e: 0xff1744, ei: 2, t: true, op: .9 }), 12), 0, -.08, 0); alarm.add(lamp);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(.35, 1.2, 12, 1, true), glow(c, 0xff1744, .18, true)); beam.rotation.z = Math.PI / 2; beam.position.set(.6, -.08, 0); alarm.add(beam);
    alarm.position.set(0, CY + RY - .1, -2.6); scene.add(alarm); const red = new THREE.PointLight(0xff3030, 3, 7, 1.6); red.position.set(0, 2.1, -2.6); scene.add(red);
    // 조종석 (계기판 + 큰 둥근 창 + 창밖의 커다란 눈)
    const ck = new THREE.Group();
    ck.add(at(box(2.5, .9, .7, M(0x37474f, { r: .5, m: .4 })), 0, .45, 0)); const top = at(box(2.5, .08, .8, M(0x263238, { m: .5 })), 0, .92, .02); top.rotation.x = .25; ck.add(top);
    for (let i = 0; i < 12; i++) ck.add(at(sph(.04, M([0xff5252, 0x69f0ae, 0xffd740, 0x40c4ff][i % 4], { e: [0xff5252, 0x69f0ae, 0xffd740, 0x40c4ff][i % 4], ei: 1.5 }), 8), -1.0 + (i % 6) * .4, .98 + Math.floor(i / 6) * .03, .12 - Math.floor(i / 6) * .14));
    let helm = MD('helm'); if (!helm) { helm = new THREE.Group(); const rim = new THREE.Mesh(new THREE.TorusGeometry(.26, .03, 8, 24), M(0x8d6e63, { r: .5 })); helm.add(rim); for (let i = 0; i < 4; i++) { const sp = box(.56, .03, .03, M(0x6d4c41)); sp.rotation.z = i * Math.PI / 4; helm.add(sp); } }
    helm.scale.setScalar(.9); helm.position.set(0, 1.25, .3); helm.rotation.x = -.35; ck.add(helm);
    const note = at(label(c, .32, .22, '쪽지 ✉', '#fff9c4', '#5d4037', 34), .75, 1.0, .28); note.rotation.x = -1.2; ck.add(note);
    const win = new THREE.Group(); win.position.set(0, 1.6, -.4);
    win.add(new THREE.Mesh(new THREE.CircleGeometry(.85, 40), new THREE.MeshBasicMaterial({ map: ctex(256, 256, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, 10, w / 2, w / 2, w / 2); gr.addColorStop(0, '#3fa7d6'); gr.addColorStop(1, '#0b3d5c'); g.fillStyle = gr; g.fillRect(0, 0, w, w); }) })));
    const eye = new THREE.Group(); const white = at(sph(.42, M(0xf5f5f5, { r: .3 }), 24), 0, 0, .02); white.scale.set(1.25, .8, .15); eye.add(white);
    const pupil = at(sph(.2, M(0x101820, { r: .2 }), 18), 0, 0, .06); pupil.scale.set(1, 1, .2); eye.add(pupil); eye.add(at(sph(.05, M(0xffffff, { e: 0xffffff, ei: 1 }), 8), .07, .07, .1));
    const lid = at(sph(.44, M(0x5c7a99, { r: .6 }), 24), 0, .2, .09); lid.scale.set(1.3, .1, .16); eye.add(lid); win.add(eye);
    win.add(at(new THREE.Mesh(new THREE.TorusGeometry(.87, .07, 10, 40), M(0xb8860b, { m: .8, r: .3 })), 0, 0, .05));
    ck.add(win);
    for (const x of [-.6, .6]) { const seat = new THREE.Group(); seat.add(at(cyl(.06, .06, .45, M(0x616161, { m: .6 }), 8), 0, .22, 0)); seat.add(at(box(.45, .1, .45, M(0xc62828, { r: .6 })), 0, .5, 0)); seat.add(at(box(.45, .5, .08, M(0xc62828, { r: .6 })), 0, .78, .2)); seat.position.set(x, 0, .9); ck.add(seat); }
    ck.position.set(0, 0, -HD1 + .45); scene.add(ck); obj('cockpit', ck, [0, -3.3], '조종석', 2.4);
    col(-.7, -4.95, .6); col(.7, -4.95, .6); col(-.6, -4.15, .3); col(.6, -4.15, .3);
    // 모양 그림 (왼쪽 벽)
    const pic = hullMount(c, -1, -2.2, 1.5); pic.p.add(at(box(1.42, .97, .04, M(0x0d47a1)), 0, 0, -.02)); pic.p.add(new THREE.Mesh(new THREE.PlaneGeometry(1.3, .8125), M(0xffffff, { map: ctex(512, 320, shapeCanvas), r: .9 })));
    pic.p.children[1].position.z = .01; pic.p.add(at(label(c, .9, .16, '바닷속 모양 그림', '#0d47a1', '#fff', 30), 0, -.57, .01));
    obj('picture', pic.g, [-.85, -2.2], '모양 그림');
    // 잠수복 사물함 (오른쪽 벽)
    const lk = new THREE.Group(); lk.add(at(box(.45, 1.85, .8, M(0x607d8b, { r: .45, m: .5 })), 0, .925, 0));
    const ldoor = new THREE.Group(); ldoor.position.set(-.235, 0, -.38); ldoor.add(at(box(.03, 1.7, .74, M(0x78909c, { r: .4, m: .5 })), 0, .92, .37));
    for (let i = 0; i < 3; i++) { const wh = at(cyl(.07, .07, .04, M(0xfafafa), 16), -.02, 1.0, .2 + i * .17); wh.rotation.z = Math.PI / 2; ldoor.add(wh); ldoor.add(at(label(c, .1, .1, ['▲', '■', '●'][i], '#fafafa', '#c62828', 120), -.045, 1.0, .2 + i * .17)); ldoor.children[ldoor.children.length - 1].rotation.y = -Math.PI / 2; }
    ldoor.add(at(label(c, .5, .14, '🤿 잠수복', '#263238', '#ffeb3b', 34), -.02, 1.55, .37)); ldoor.children[ldoor.children.length - 1].rotation.y = -Math.PI / 2;
    lk.add(ldoor); const hel = new THREE.Group(); hel.add(at(sph(.17, M(0xffc107, { m: .5, r: .3 }), 16), 0, 1.2, 0)); hel.add(at(sph(.11, M(0x80deea, { t: true, op: .6 }), 12), -.12, 1.2, 0)); lk.add(hel);
    lk.position.set(1.52, 0, -1.0); scene.add(lk); obj('locker', lk, [.5, -1.0], '잠수복 사물함'); col(1.5, -1.2, .35); col(1.5, -.8, .35);
    // 둥근 창 (밖으로 물고기가 지나가요)
    const ports = [];
    for (const [s, z] of [[-1, -3.9], [-1, -.5], [-1, 1.6], [-1, 3.9], [1, -3.9], [1, .7], [1, 4.3]]) {
      const m = hullMount(c, s, z, 1.6, .03); m.p.add(new THREE.Mesh(new THREE.CircleGeometry(.27, 24), new THREE.MeshBasicMaterial({ color: 0x2f8fc4 })));
      m.p.add(at(new THREE.Mesh(new THREE.TorusGeometry(.29, .05, 8, 24), M(0xb8860b, { m: .8, r: .3 })), 0, 0, .02));
      const f = fish(c, [0xff7043, 0xffee58, 0x80cbc4][ports.length % 3], .8); f.position.z = .01; f.userData.o = rnd(0, 1); m.p.add(f); ports.push(f);
    }
    // 잠망경 (헛다리)
    const per = new THREE.Group(); per.add(at(cyl(.07, .07, 1.3, M(0x546e7a, { m: .6 }), 10), 0, 1.95, 0)); per.add(at(box(.18, .22, .3, M(0x37474f, { m: .5 })), 0, 1.3, .05)); per.add(at(box(.5, .06, .06, M(0x37474f, { m: .5 })), 0, 1.25, 0));
    per.position.set(-.75, 0, .6); scene.add(per); obj('periscope', per, [.1, .9], '잠망경', 1.6); col(-.75, .6, .25);
    // 비상 해치 레버 판 (오른쪽 벽)
    const lv = hullMount(c, 1, 2.8, 1.5); lv.p.add(at(box(1.1, .78, .05, M(0x455a64, { m: .4 })), 0, 0, -.02)); lv.p.add(at(box(1.0, .05, .08, M(0x263238)), 0, -.28, .03));
    lv.p.add(at(label(c, 1.0, .14, '⚠ 비상 해치 레버', '#ffeb3b', '#212121', 30), 0, .32, .01));
    const levers = {}; LEVERS.forEach(([k, , , len, cl], i) => { const pv = new THREE.Group(); pv.position.set(-.4 + i * .2, -.26, .07); pv.add(at(cyl(.022, .022, len, M(0xbdbdbd, { m: .8, r: .3 }), 8), 0, len / 2, 0)); pv.add(at(sph(.05, M(cl, { r: .4 }), 12), 0, len + .02, 0)); lv.p.add(pv); levers[k] = pv; });
    obj('levers', lv.g, [.85, 2.8], '해치 레버 판');
    // 바닥 해치
    const ht = new THREE.Group(); ht.add(at(new THREE.Mesh(new THREE.CircleGeometry(.52, 32), new THREE.MeshBasicMaterial({ color: 0x1565c0 })), 0, .005, 0)); ht.children[0].rotation.x = -Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.56, .05, 8, 32), M(0x9e9e9e, { m: .8, r: .3 })); rim.rotation.x = Math.PI / 2; rim.position.y = .03; ht.add(rim);
    const hinge = new THREE.Group(); hinge.position.set(0, .04, -.52); const lidm = at(cyl(.52, .52, .06, M(0x78909c, { m: .6, r: .35 }), 28), 0, 0, .52); hinge.add(lidm);
    const hw = new THREE.Mesh(new THREE.TorusGeometry(.2, .03, 8, 20), M(0xc62828, { r: .4 })); hw.rotation.x = Math.PI / 2; hw.position.set(0, .06, .52); hinge.add(hw); hinge.add(at(box(.4, .02, .04, M(0xc62828)), 0, .06, .52)); ht.add(hinge);
    const water = ht.children[0]; ht.position.set(-.45, 0, 2.8); scene.add(ht); obj('hatch', ht, [-.45, 3.95], '바닥 해치', 1.6);
    // 뒤쪽 꾸밈 (기관실 둥근 문, 짐 상자, 선장 모자)
    const ed = new THREE.Group(); ed.add(at(cyl(.6, .6, .08, M(0x78909c, { m: .5 }), 28), 0, 1.05, 0)); ed.children[0].rotation.x = Math.PI / 2; const ew = new THREE.Mesh(new THREE.TorusGeometry(.22, .035, 8, 20), M(0xc62828)); ew.position.set(0, 1.05, .07); ed.add(ew);
    ed.add(at(label(c, .6, .14, '기관실', '#263238', '#fff', 30), 0, 1.85, .05)); faceTo(ed, 0, HD1 - .05, 0, 0); scene.add(ed);
    for (const [x, z, s] of [[1.25, 4.9, .45], [1.2, 4.35, .35]]) { scene.add(at(box(s, s, s, M(0x8d6e63, { r: .8 })), x, s / 2, z)); col(x, z, s * .75); }
    const hat = new THREE.Group(); hat.add(at(cyl(.16, .16, .1, M(0x1a237e), 16), 0, 0, 0)); hat.add(at(cyl(.24, .24, .02, M(0x1a237e), 16), 0, -.05, 0)); hat.add(at(box(.1, .05, .01, M(0xffd54f, { m: .7 })), 0, 0, .16)); hat.position.set(-1.3, 1.6, 4.7); hat.rotation.z = .2; scene.add(hat);
    return { eye, lid, pupil, alarm, red, ports, ldoor, hel, levers, hinge, water };
  },
  objects: {
    cockpit(a) {
      a.done('cockpit');
      a.look('🪟 조종석', '<div class="paper">창밖에서 <b>커다란 눈</b>이 끔뻑끔뻑! <i>“뿌우우…”</i> 낮은 소리가 들리고 잠수함이 꼼짝도 안 해요.<br><br>계기판에 선장님 쪽지가 붙어 있어요.<br><i>“밖에 무엇이 있는지 살펴보고 올게. 내가 늦으면 <b>잠수 헬멧</b>을 쓰고 <b>바닥 해치</b>로 나오렴. 헬멧은 사물함에 있고, 사물함 번호는 벽에 걸린 <b>모양 그림</b> 속에 숨어 있단다. — 문어 선장 여덟이 🐙”</i></div>', 'cockpit');
    },
    picture(a) { a.done('picture'); a.look('🖼️ 바닷속 모양 그림', `${shapeSVG()}<div class="paper">▲, ■, ● 모양이 <b>각각 몇 개</b>인지 세어 보세요.<br>크기나 색깔이 달라도 <b>생김새가 같으면 같은 모양</b>이에요!</div>`, 'picture'); },
    locker(a) {
      if (a.flag('locker')) return a.toast('사물함은 비었어요. 잠수 헬멧은 소지품에 있어요.');
      const w = s => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => s + n);
      a.lock({ type: 'dial', title: '🔒 잠수복 사물함', intro: '<div class="paper">자물쇠 바퀴 3개에 <b>▲, ■, ●</b>가 그려져 있어요.<br>선장님 글씨: <i>“모양 그림 속 모양의 수를 맞추렴.”</i></div>', wheels: [w('▲'), w('■'), w('●')], answer: ['▲5', '■3', '●6'],
        ok: '철컥! 사물함이 열렸어요.', onSolve: () => { a.setFlag('locker'); a.give('helmet', '물속에서도 숨을 쉴 수 있어요. 해치에서 골라 써요.'); } });
    },
    periscope(a) { a.toast('잠망경을 들여다보니 저 위 바다 위 하늘에 갈매기만 날아요. 우리는 아직 깊은 바닷속이에요.', 2600); },
    levers(a) {
      if (a.flag('levers')) return a.toast('레버 두 개가 내려가 있어요. 바닥 해치가 열렸어요!');
      const bars = LEVERS.map(([, , e, len, , css]) => `<div style="text-align:center"><div style="width:24px;height:${Math.round(len * 250)}px;background:${css};border-radius:9px 9px 2px 2px;margin:0 auto;box-shadow:inset -5px 0 0 rgba(0,0,0,.18)"></div><div style="font-size:20px;margin-top:4px">${e}</div></div>`).join('');
      a.lock({ type: 'pick', title: '⚠ 비상 해치 레버', intro: `<div class="paper">레버 판 글씨: <b>“가장 긴 레버와 가장 짧은 레버를 함께 내리세요.”</b><div style="display:flex;align-items:flex-end;justify-content:center;gap:20px;margin:10px 0;padding:6px 0;border-bottom:4px solid #6d4c41">${bars}</div>레버 아래쪽 끝이 한 줄에 맞춰져 있어요. 위쪽 끝을 견주어 봐요.</div>`,
        items: LEVERS.map(([k, n, e]) => ({ k, n: n + ' 레버', e })), need: ['g', 'r'],
        ok: '덜컹! 바닥 해치가 열리고 바닷물이 찰랑거려요!', onSolve: () => a.setFlag('levers') });
    },
    hatch(a, sel) {
      if (a.flag('hatch')) return a.next();
      if (!a.flag('levers')) return a.toast('둥근 해치가 꽉 잠겨 있어요. 바로 옆 벽의 <b>레버 판</b>을 살펴봐요.', 2400);
      if (sel !== 'helmet') return a.toast(a.has('helmet') ? '🤿 잠수 헬멧을 골라 쓰고 해치를 눌러요!' : '찰랑찰랑 바닷물! 이대로 나가면 숨을 쉴 수 없어요. <b>잠수 헬멧</b>이 필요해요.', 2600);
      a.take('helmet'); a.setFlag('hatch'); a.toast('헬멧을 쓰고 해치 아래 사다리로… 퐁당! 🫧', 1800); setTimeout(() => a.next(), 1300);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0);
    const b = (tt % 3.2) < .25 ? Math.sin((tt % 3.2) / .25 * Math.PI) : 0; r.lid.scale.y = .1 + b * .9; r.lid.position.y = .2 - b * .2; r.pupil.position.x = Math.sin(tt * .7) * .12;
    r.alarm.rotation.y += dt * 3; r.red.intensity = 2 + Math.sin(tt * 6) * 1.5;
    r.ports.forEach(f => { const u = (tt * .12 + f.userData.o) % 1; f.position.x = -.22 + u * .44; f.position.y = Math.sin(tt * 2 + f.userData.o * 9) * .05; f.visible = u > .04 && u < .96; });
    if (a.flag('locker')) r.ldoor.rotation.y = Math.max(-1.6, r.ldoor.rotation.y - dt * 2); r.hel.visible = !a.flag('locker');
    if (a.flag('levers')) { for (const k of ['g', 'r']) r.levers[k].rotation.z = Math.max(-1.4, r.levers[k].rotation.z - dt * 2); r.hinge.rotation.x = Math.max(-1.9, r.hinge.rotation.x - dt * 1.2); }
    r.water.material.color.setHSL(.57, .8, .38 + Math.sin(tt * 3) * .05);
  },
};

/* ---------- 방 2 : 산호 마을 (넓고 둥근 바닷속 마을) ---------- */
const R2 = 7.5;
const room2 = {
  id: 'reef', name: '산호 마을', bounds: { type: 'circle', r: R2 }, start: { x: 0, z: .3, yaw: 0 }, bg: 0x0a3a5a, exposure: 1.05,
  models: ['chest'],
  decoys: ['chest'], sparkY: { whale: 3.3, kelp: 2.6, board: 2.7, tower: 4.4, rock: 2.6 },
  intro: '🪸 <b>산호 마을</b><br>사다리를 타고 바닷속으로 내려왔어요. 위를 올려다보니… 퐁당호를 꼭 끌어안은 <b>커다란 아기 고래</b>가 훌쩍이고 있어요! 미역 숲 쪽에서는 “살려 줘~” 소리도 들려요.',
  hints: ['<b>아기 고래</b>와 미역 숲의 <b>문어 선장님</b>에게 가 봐요. 선장님 다리는 모두 8개! 미역 밖으로 나온 다리를 세어요.', '<b>산호 마을 시간표</b>에서 🐋 줄의 시계를 읽고 가운데 <b>시계탑</b> 바늘을 맞춰요. 긴바늘이 6을 가리키면 “몇 시 30분”이에요.', '감긴 다리: 8은 3과 <b>5</b>. 시계탑: <b>4시 30분</b> → 짧은바늘은 4와 5 사이, 긴바늘은 6. 종이 울리면 소라 나팔을 골라 <b>고래 바위</b>를 눌러요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    // 바닷물 하늘 (위는 밝고 아래는 깊은 파랑)
    const seaT = ctex(8, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#a6e6f7'); gr.addColorStop(.35, '#3aa6d0'); gr.addColorStop(.6, '#126a99'); gr.addColorStop(1, '#06304d'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(R2 + .3, 40, 24), new THREE.MeshBasicMaterial({ map: seaT, side: THREE.BackSide })));
    const sand = ctex(512, 512, (g, w) => { g.fillStyle = '#e9d29a'; g.fillRect(0, 0, w, w); g.strokeStyle = 'rgba(180,150,90,.35)'; g.lineWidth = 4; for (let y = 10; y < w; y += 26) { g.beginPath(); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x / 30 + y) * 6); g.stroke(); } for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(120,100,60,${rnd(.1, .3)})`; g.fillRect(rnd(0, w), rnd(0, w), 2, 2); } }, [4, 4]);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(R2 + .3, 56), M(0xffffff, { map: sand, r: .95 })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const caus = ctex(256, 256, (g, w) => { g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; for (let i = 0; i < 28; i++) { g.beginPath(); const x = rnd(0, w), y = rnd(0, w); g.moveTo(x, y); g.bezierCurveTo(x + rnd(-40, 40), y + rnd(-40, 40), x + rnd(-40, 40), y + rnd(-40, 40), x + rnd(-50, 50), y + rnd(-50, 50)); g.stroke(); } }, [3, 3]);
    const cm = new THREE.Mesh(new THREE.CircleGeometry(R2, 48), new THREE.MeshBasicMaterial({ map: caus, color: 0x9fe8ff, transparent: true, opacity: .22, depthWrite: false, blending: THREE.AdditiveBlending })); cm.rotation.x = -Math.PI / 2; cm.position.y = .02; scene.add(cm);
    scene.add(new THREE.HemisphereLight(0xb3ecff, 0x0b3550, 1.0)); scene.add(new THREE.AmbientLight(0x2a6080, .35));
    const sun = new THREE.DirectionalLight(0xdff6ff, 1.0); sun.position.set(2, 10, 3); scene.add(sun);
    const rays = []; for (const [x, z, t] of [[-2.5, 1, .12], [2.8, -1.5, -.1], [.5, 4.2, .06], [-4.2, -3.2, -.08]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.25, 1.4, 8, 16, 1, true), glow(c, 0xe0f7ff, .06, true)); r.position.set(x, 4, z); r.rotation.z = t; scene.add(r); rays.push(r); }
    // 가장자리 바위
    for (let i = 0; i < 16; i++) { const t = i / 16 * Math.PI * 2 + .1; const s = rnd(.8, 1.3); const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), M([0x4f6d7a, 0x5b7c8a, 0x456070][i % 3], { r: .9 })); rk.position.set(Math.cos(t) * (R2 + .2), s * .45, Math.sin(t) * (R2 + .2)); rk.scale.y = .7; rk.rotation.y = rnd(0, 3); scene.add(rk); col(rk.position.x, rk.position.z, s * .9); }
    // 산호·말미잘·불가사리 꾸밈
    const coral = (x, z, cl, s = 1) => { const g = new THREE.Group(); const mt = M(cl, { r: .6 }); for (let i = 0; i < 6; i++) { const br = at(cyl(.05 * s, .08 * s, rnd(.6, 1.1) * s, mt, 6), 0, .4 * s, 0); br.rotation.set(rnd(-.6, .6), 0, rnd(-.6, .6)); br.position.set(rnd(-.15, .15) * s, .35 * s, rnd(-.15, .15) * s); g.add(br); g.add(at(sph(.08 * s, mt, 8), br.position.x + Math.sin(br.rotation.z) * -.4 * s, .75 * s, br.position.z + Math.sin(br.rotation.x) * .4 * s)); } g.position.set(x, 0, z); scene.add(g); col(x, z, .45 * s); return g; };
    const fan = (x, z, cl) => { const f = new THREE.Mesh(new THREE.CircleGeometry(.7, 20, 0, Math.PI), M(cl, { r: .7, side: THREE.DoubleSide })); f.position.set(x, .05, z); f.lookAt(0, .05, 0); scene.add(f); col(x, z, .35); return f; };
    const corals = [coral(-2.7, -4.6, 0xff6f91), coral(3.3, -4.7, 0xffa64d, 1.2), coral(-6.0, -3.0, 0xba68c8, 1.3), coral(6.1, 2.6, 0xff6f91, 1.2), coral(1.4, 6.5, 0xffd54f), coral(-1.8, 6.6, 0xff8a65, 1.1), coral(-6.2, 3.6, 0xffa64d), coral(5.6, -3.9, 0xba68c8)];
    const fans = [fan(-4.6, -5.0, 0xef5350), fan(4.7, 5.2, 0xab47bc), fan(6.6, -1.9, 0xff7043)];
    const anem = []; for (const [x, z, cl] of [[-2.3, 2.6, 0xf48fb1], [2.6, 1.5, 0xce93d8], [-4.4, -1.8, 0xffcc80]]) { const g = new THREE.Group(); g.add(at(cyl(.22, .28, .25, M(0x8d6e63), 12), 0, .12, 0)); for (let i = 0; i < 14; i++) { const tn = at(cyl(.02, .03, .4, M(cl, { r: .5 }), 5), Math.cos(i) * .14, .42, Math.sin(i) * .14); tn.rotation.set(Math.sin(i) * .4, 0, Math.cos(i) * .4); g.add(tn); } g.position.set(x, 0, z); scene.add(g); col(x, z, .35); anem.push(g); }
    for (const [x, z, cl] of [[-1.2, -1.2, 0xff7043], [1.8, 3.2, 0xffca28], [-3.3, 1.4, 0xef5350], [4.8, 1.0, 0xff8a65]]) { const st = new THREE.Group(); for (let i = 0; i < 5; i++) { const arm = at(new THREE.Mesh(new THREE.ConeGeometry(.06, .22, 6), M(cl, { r: .6 })), 0, 0, 0); arm.rotation.x = Math.PI / 2; arm.rotation.z = i * Math.PI * 2 / 5; arm.position.set(Math.sin(i * Math.PI * 2 / 5) * .1, .03, Math.cos(i * Math.PI * 2 / 5) * .1); st.add(arm); } st.position.set(x, 0, z); st.rotation.y = rnd(0, 3); scene.add(st); }
    // 물고기 떼 + 거품
    const schools = []; for (const [rr, y, sp, cl] of [[4.6, 3.6, .25, 0xffee58], [5.6, 2.0, -.18, 0x4fc3f7]]) { const g = new THREE.Group(); for (let i = 0; i < 9; i++) { const f = fish(c, cl, 1.6); f.position.set(rnd(-.5, .5), rnd(-.4, .4), rnd(-.6, .6)); g.add(f); } g.userData = { rr, y, sp, a: rnd(0, 6) }; scene.add(g); schools.push(g); }
    const bubbles = []; for (let i = 0; i < 18; i++) { const b = at(sph(rnd(.03, .07), M(0xe1f5fe, { t: true, op: .55, r: .1 }), 8), 0, 0, 0); b.userData = { x: [-2.7, 3.3, -6, 6.1, 1.4, 0][i % 6] + rnd(-.3, .3), z: [-4.6, -4.7, -3, 2.6, 6.5, 1.8][i % 6] + rnd(-.3, .3), o: rnd(0, 7), s: rnd(.6, 1.2) }; scene.add(b); bubbles.push(b); }
    // 퐁당호 (아기 고래가 꼭 붙잡고 있어요) + 내려온 사다리
    const sub = new THREE.Group(); const yel = M(0xffd54f, { r: .4, m: .1, e: 0x7a5a00, ei: .4 });
    const body = cyl(.85, .85, 3.0, yel, 28); body.rotation.z = Math.PI / 2; sub.add(body); for (const s of [-1, 1]) sub.add(at(sph(.85, yel, 24), s * 1.5, 0, 0));
    sub.add(at(cyl(.35, .4, .6, yel, 18), .3, .95, 0)); sub.add(at(cyl(.04, .04, .7, M(0x546e7a, { m: .6 }), 8), .45, 1.5, 0));
    const prop = new THREE.Group(); for (let i = 0; i < 3; i++) { const bl = box(.04, .5, .14, M(0x9e9e9e, { m: .8 })); bl.rotation.x = i * Math.PI * 2 / 3; prop.add(bl); } prop.position.x = -2.4; sub.add(prop);
    for (const x of [-.9, 0, .9]) { const pw = new THREE.Mesh(new THREE.CircleGeometry(.2, 18), new THREE.MeshBasicMaterial({ color: 0x81d4fa })); pw.position.set(x, .05, .86); sub.add(pw); const pr = new THREE.Mesh(new THREE.TorusGeometry(.21, .04, 8, 18), M(0xb8860b, { m: .8 })); pr.position.set(x, .05, .86); sub.add(pr); }
    sub.add(at(label(c, 1.1, .3, '퐁당호', '#ffd54f', '#c62828', 60), -.5, .45, .8)); sub.children[sub.children.length - 1].rotation.x = -.5;
    sub.position.set(0, 2.3, -5.0); scene.add(sub);
    // 아기 고래
    const whale = new THREE.Group(); const wb = M(0x7fa7c9, { r: .55 });
    const wbody = at(sph(1, wb, 28), 0, 0, 0); wbody.scale.set(2.0, .95, 1.05); whale.add(wbody); const belly = at(sph(1, M(0xe3f2fd, { r: .6 }), 24), .2, -.32, .15); belly.scale.set(1.6, .6, .85); whale.add(belly);
    for (const s of [-1, 1]) { const fl2 = at(sph(.5, wb, 14), .6, -.75, s * .9); fl2.scale.set(.7, .25, 1.1); fl2.rotation.x = s * .9; whale.add(fl2); }
    const tail = new THREE.Group(); tail.add(at(cyl(.35, .55, .9, wb, 14), 0, 0, 0)); tail.children[0].rotation.z = Math.PI / 2; for (const s of [-1, 1]) { const fk = at(sph(.45, wb, 12), -.55, .05, s * .45); fk.scale.set(.5, .12, 1.1); fk.rotation.y = s * .5; tail.add(fk); } tail.position.set(-2.2, .2, 0); whale.add(tail);
    const tears = []; for (const s of [1]) { whale.add(at(sph(.13, M(0x0d1b2a, { r: .2 }), 12), 1.45, .2, s * .68)); whale.add(at(sph(.04, M(0xffffff, { e: 0xffffff }), 6), 1.5, .25, s * .79)); for (let i = 0; i < 3; i++) { const t = at(sph(.05, M(0x81d4fa, { t: true, op: .8, e: 0x81d4fa, ei: .5 }), 8), 1.45, 0, .78); t.userData.o = i / 3; whale.add(t); tears.push(t); } }
    whale.add(at(box(.5, .03, .03, M(0x37474f)), 1.6, -.25, .62)); whale.children[whale.children.length - 1].rotation.y = -.6;
    const wpos = new THREE.Group(); whale.position.set(-2.3, 3.6, -.6); whale.rotation.y = -.45; wpos.add(whale); wpos.position.set(2.6, 0, -4.6); scene.add(wpos);
    obj('whale', wpos, [1.6, -2.4], '아기 고래', 2.6);
    const lad = new THREE.Group(); for (const x of [-.2, .2]) lad.add(at(cyl(.02, .02, 1.5, M(0xbcaaa4), 6), x, .75, 0)); for (let y = .2; y < 1.45; y += .3) { const rg = box(.44, .04, .04, M(0x8d6e63)); rg.position.y = y; lad.add(rg); } lad.position.set(0, 0, -4.6); scene.add(lad);
    obj('back', lad, [-.5, -3.7], '사다리 (퐁당호로 올라가기)', 1.6);
    // 엄마 고래 (종이 울리면 나타나요)
    const mom = new THREE.Group(); const mb = M(0x3f6e96, { r: .5 }); const mbody = at(sph(1, mb, 28), 0, 0, 0); mbody.scale.set(3.0, 1.2, 1.35); mom.add(mbody);
    const mbel = at(sph(1, M(0xd6ecfa, { r: .6 }), 24), .3, -.45, 0); mbel.scale.set(2.5, .75, 1.1); mom.add(mbel); const mt = new THREE.Group(); mt.add(at(cyl(.45, .8, 1.3, mb, 14), 0, 0, 0)); mt.children[0].rotation.z = Math.PI / 2; for (const s of [-1, 1]) { const fk = at(sph(.65, mb, 12), -.8, .05, s * .65); fk.scale.set(.5, .12, 1.1); fk.rotation.y = s * .5; mt.add(fk); } mt.position.set(-3.3, .25, 0); mom.add(mt);
    for (const s of [-1, 1]) { mom.add(at(sph(.16, M(0x0d1b2a), 10), 2.2, .25, s * .95)); const ff = at(sph(.7, mb, 12), .9, -.9, s * 1.1); ff.scale.set(.8, .2, 1.2); mom.add(ff); }
    mom.visible = false; mom.position.set(0, 6, -1); scene.add(mom);
    // 미역 숲 + 문어 선장 (다리 3개만 밖으로 나와 있어요)
    const kf = new THREE.Group(); const kelps = [];
    for (let i = 0; i < 16; i++) { const k = new THREE.Group(); const h = rnd(2.0, 3.6); const n = Math.round(h / .3); for (let j = 0; j < n; j++) { const seg = new THREE.Mesh(new THREE.PlaneGeometry(.22, .32), M(j % 2 ? 0x2e7d32 : 0x388e3c, { side: THREE.DoubleSide, r: .7 })); seg.position.set(Math.sin(j * .8) * .05, .16 + j * .3, 0); seg.rotation.y = j * .5; k.add(seg); } const a = rnd(0, 6.3), d = rnd(.2, 1.1); k.position.set(Math.cos(a) * d, 0, Math.sin(a) * d); k.userData.o = rnd(0, 6); kf.add(k); kelps.push(k); }
    const cap = new THREE.Group(); const red = M(0xe57373, { r: .55 }); const head = at(sph(.45, red, 20), 0, 1.25, 0); head.scale.set(1, 1.15, 1); cap.add(head);
    for (const s of [-1, 1]) { cap.add(at(sph(.11, M(0xffffff), 10), s * .17, 1.25, .38)); cap.add(at(sph(.055, M(0x111111), 8), s * .17, 1.25, .47)); }
    cap.add(at(cyl(.3, .3, .16, M(0x1a237e), 18), 0, 1.72, 0)); cap.add(at(cyl(.38, .38, .03, M(0x1a237e), 18), .04, 1.64, .05)); cap.add(at(box(.14, .07, .01, M(0xffd54f, { m: .7 })), 0, 1.74, .3));
    const arms = []; for (let i = 0; i < 8; i++) { const arm = new THREE.Group(); for (let j = 0; j < 6; j++) arm.add(at(sph(.1 - j * .012, red, 8), j * .17, 0, 0)); const free = i < 3; arm.position.set(0, free ? 1.0 : .8, 0); arm.rotation.y = free ? -Math.PI / 2 - .6 + i * .6 : i * .8; arm.rotation.z = free ? .3 : -.5; arm.visible = free; arm.userData.free = free; cap.add(arm); arms.push(arm); }
    cap.position.set(.4, 0, 0); cap.rotation.y = Math.PI / 2; kf.add(cap);
    kf.position.set(-5.4, 0, .4); scene.add(kf); obj('kelp', kf, [-3.6, .4], '미역 숲 (문어 선장님)', 2.4); col(-5.4, .4, 1.25);
    // 산호 마을 시간표 (게시판)
    const bd = new THREE.Group(); for (const x of [-.75, .75]) bd.add(at(cyl(.06, .07, 1.9, M(0x6d4c41), 8), x, .95, 0));
    bd.add(at(box(1.75, 1.25, .06, M(0x8d6e63)), 0, 1.45, 0));
    const tt = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), M(0xffffff, { r: .9, map: ctex(512, 352, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); TXT(g, '🪸 산호 마을 시간표', w / 2, 34, 34, '#5d4037'); TIMES.forEach(([e, n, hh, mm, s], i) => { const x = 64 + i * 128; clockCanvas(g, x, 150, 48, hh, mm); TXT(g, e, x, 232, 40); TXT(g, n.replace(' 시각', ''), x, 278, 19, '#4e342e'); TXT(g, s, x, 316, 28, s === '?' ? '#d32f2f' : '#1565c0'); }); }) }));
    tt.position.set(0, 1.45, .035); bd.add(tt); faceTo(bd, -3.9, 5.3, 0, 0); scene.add(bd); obj('board', bd, [-3.1, 4.2], '산호 마을 시간표'); col(-3.9, 5.3, .5);
    // 조개 시계탑 (마을 한가운데)
    const tw = new THREE.Group(); tw.add(at(cyl(.75, .9, .5, M(0xb0bec5, { r: .8 }), 20), 0, .25, 0)); tw.add(at(cyl(.5, .65, 2.0, M(0xffccbc, { r: .7 }), 20), 0, 1.5, 0));
    for (let i = 0; i < 5; i++) { const rg = new THREE.Mesh(new THREE.TorusGeometry(.6 - i * .02, .05, 8, 24), M(0xff8a65, { r: .6 })); rg.rotation.x = Math.PI / 2; rg.position.y = .7 + i * .42; tw.add(rg); }
    const CK = 2.85; tw.add(at(cyl(.75, .75, .25, M(0xf8bbd0, { r: .5 }), 24), 0, CK, 0)); tw.children[tw.children.length - 1].rotation.x = Math.PI / 2;
    const face = new THREE.Mesh(new THREE.CircleGeometry(.66, 32), M(0xffffff, { r: .8, map: ctex(256, 256, (g, w) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, w); for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; TXT(g, String(i), w / 2 + Math.sin(a) * 100, w / 2 - Math.cos(a) * 100, 34, '#4e342e'); } }) })); face.position.set(0, CK, .13); tw.add(face);
    const hourH = new THREE.Group(); hourH.add(at(box(.07, .3, .02, M(0xd32f2f)), 0, .15, 0)); hourH.position.set(0, CK, .15); tw.add(hourH);
    const minH = new THREE.Group(); minH.add(at(box(.04, .48, .02, M(0x1565c0)), 0, .24, 0)); minH.position.set(0, CK, .17); tw.add(minH); tw.add(at(sph(.05, M(0x333333), 8), 0, CK, .19));
    const bellP = new THREE.Group(); bellP.position.set(0, CK + 1.15, 0); const bell = new THREE.Mesh(new THREE.ConeGeometry(.35, .5, 18, 1, true), M(0xffd54f, { m: .8, r: .25, side: THREE.DoubleSide })); bell.position.y = -.2; bellP.add(bell); bellP.add(at(sph(.08, M(0xffb300, { m: .8 }), 8), 0, -.45, 0)); tw.add(bellP);
    tw.add(at(cyl(.03, .03, .5, M(0x8d6e63), 6), 0, CK + 1.35, 0)); tw.add(at(new THREE.Mesh(new THREE.TorusGeometry(.4, .05, 6, 20, Math.PI), M(0xff8a65)), 0, CK + .95, 0));
    const hc = new THREE.Group(); const shell = at(new THREE.Mesh(new THREE.ConeGeometry(.2, .45, 12), M(0xffe0b2, { r: .6 })), 0, .25, 0); shell.rotation.z = -1.1; hc.add(shell); hc.add(at(sph(.1, M(0xef5350), 8), .2, .12, .05)); for (const s of [-1, 1]) hc.add(at(sph(.03, M(0x111111), 6), .26, .2, s * .05)); hc.position.set(.7, .5, .6); tw.add(hc);
    faceTo(tw, 0, 2.4, 0, -3); scene.add(tw); obj('tower', tw, [0, .75], '조개 시계탑', 2.4); col(0, 2.4, .95);
    // 고래 바위 (동쪽)
    const rk = new THREE.Group(); const big = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4, 1), M(0x93a9b3, { r: .9 })); big.scale.set(1, .75, 1); big.position.y = .7; rk.add(big);
    rk.add(at(cyl(1.0, 1.15, .15, M(0xa7bcc4, { r: .85 }), 16), 0, 1.6, 0));
    const tab = new THREE.Group(); tab.add(at(box(1.3, .9, .12, M(0x7d939d, { r: .9 })), 0, 0, 0));
    const carve = new THREE.Mesh(new THREE.PlaneGeometry(1.16, .78), M(0xffffff, { r: .9, map: ctex(384, 258, (g, w, h) => { g.fillStyle = '#d7e3e8'; g.fillRect(0, 0, w, h); g.fillStyle = '#4f6f80'; g.beginPath(); g.ellipse(w * .52, h * .44, w * .28, h * .2, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(w * .26, h * .44); g.lineTo(w * .1, h * .26); g.lineTo(w * .14, h * .44); g.lineTo(w * .1, h * .62); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(w * .7, h * .4, 7, 0, 7); g.fill(); g.strokeStyle = '#4f6f80'; g.lineWidth = 5; for (const dx of [-14, 0, 14]) { g.beginPath(); g.moveTo(w * .6, h * .22); g.quadraticCurveTo(w * .6 + dx, h * .08, w * .6 + dx * 2, h * .06); g.stroke(); } TXT(g, '🐚 → 🐋', w * .5, h * .74, 34, '#37474f'); TXT(g, '고래를 부르는 바위', w * .5, h * .9, 30, '#37474f'); }) }));
    carve.position.z = .065; tab.add(carve); tab.position.set(0, .8, 1.42); tab.rotation.x = -.2; rk.add(tab);
    rk.add(at(label(c, 1.2, .26, '🐋 고래 바위', '#37474f', '#fff59d', 34), 0, 2.05, .6));
    faceTo(rk, 5.4, -.8, 0, -.6); scene.add(rk); obj('rock', rk, [3.1, -.6], '고래 바위', 2.4); col(5.4, -.8, 1.3);
    // 가라앉은 보물 상자 (헛다리) + 옆걸음 꽃게
    let ch = MD('chest'); if (!ch) { ch = new THREE.Group(); ch.add(at(box(.9, .5, .55, M(0x6d4c41)), 0, .25, 0)); const lidc = at(cyl(.28, .28, .9, M(0x795548), 12, 1, false, 0, Math.PI), 0, .5, 0); lidc.rotation.z = Math.PI / 2; ch.add(lidc); ch.add(at(box(.12, .14, .04, M(0xffd54f, { m: .8 })), 0, .45, .29)); }
    faceTo(ch, 3.8, 4.4, 0, 0); scene.add(ch); obj('chest', ch, [3.0, 3.4], '낡은 보물 상자', 1.6); col(3.8, 4.4, .55);
    const crab = new THREE.Group(); const cb = at(sph(.16, M(0xe53935, { r: .5 }), 12), 0, .12, 0); cb.scale.set(1.3, .6, 1); crab.add(cb); for (const s of [-1, 1]) { crab.add(at(sph(.06, M(0xe53935), 8), s * .24, .16, .1)); crab.add(at(sph(.03, M(0x111111), 6), s * .06, .22, .12)); for (let i = 0; i < 3; i++) { const lg = box(.16, .02, .02, M(0xc62828)); lg.position.set(s * .2, .06, -.06 + i * .06); lg.rotation.z = s * -.5; crab.add(lg); } }
    crab.position.set(2.2, 0, 5.2); scene.add(crab);
    return { cm, rays, schools, bubbles, kelps, arms, cap, tears, whale, sub, prop, mom, hourH, minH, bellP, crab, anem, corals, fans };
  },
  objects: {
    back(a) { a.back(); },
    chest(a) { a.toast('끼이익… 낡은 보물 상자를 열어 보니 모래와 빈 조개껍데기뿐이에요.', 2400); },
    whale(a) {
      if (a.flag('exit')) return a.toast('아기 고래가 엄마 곁에서 꼬리를 살랑살랑 흔들어요. 🐋');
      if (a.flag('bell')) return a.toast(a.flag('done:whale') ? '아기 고래: “엄마다! 엄마~! 그런데 엄마가 나를 못 봐… 고래 바위에서 알려 줄래?”' : '아기 고래가 위를 보며 “엄마다!” 하고 외쳐요. 고래 바위에서 엄마에게 알려 줘요!', 2800);
      a.done('whale');
      a.look('🐋 커다란 눈의 주인', '<div class="paper">창밖의 커다란 눈은 바로 이 <b>아기 고래</b>였어요! 아기 고래가 훌쩍이며 말해요.<br><i>“훌쩍… 엄마를 따라가다 길을 잃었어. 그런데 노란 배에서 <b>‘뿌우~’</b> 소리가 나길래 엄마인 줄 알고 꼭 붙잡았어… 놀라게 해서 미안해.”</i><br><i>“엄마는 저녁마다 <b>시계탑 종</b>이 울릴 때 산호 마을 위를 지나가. 그런데 내가 꼬리로 시계탑을 쿵 쳐서 바늘이 멈춰 버렸어… 엉엉.”</i></div>', 'whale');
    },
    kelp(a) {
      if (a.flag('kelp')) return a.toast('문어 선장님: “시계탑 종이 울리면 <b>고래 바위</b>에서 소라 나팔을 불렴!”', 2600);
      a.lock({ type: 'number', title: '🐙 미역에 감긴 문어 선장님', intro: '<div class="paper"><i>“얘야, 여기야! 무슨 일인지 살펴보러 왔다가 미역 숲에 다리가 감겼지 뭐야!”</i><br><br>문어 선장님 다리는 모두 <b>8개</b>예요.<br>미역 밖으로 나와 흔드는 다리는 <b>3개</b>예요.<br>미역에 <b>감긴 다리</b>는 몇 개일까요? 그만큼 미역을 풀어 줘요!</div>', placeholder: '몇 개?', max: 2, answer: '5',
        wrong: v => { const s = String(v).trim(); return s === '11' ? '모두 합쳐서 8개예요. 8보다 많을 수는 없어요!' : s === '3' ? '3개는 밖에 나와 흔드는 다리예요. 감긴 다리는?' : s === '8' ? '8개는 선장님 다리 전부예요!' : null; },
        ok: '“영차! 고마워!” 미역이 스르르 풀렸어요.', onSolve: () => { a.setFlag('kelp'); setTimeout(() => { a.look('🐙 문어 선장 여덟이', '<div class="paper"><i>“휴, 살았다! 그 커다란 녀석은 길 잃은 <b>아기 고래</b>였구나. 엄마 고래는 <b>시계탑 종</b>이 울릴 때 이 위를 지나간단다. 시계는 <b>산호 마을 시간표</b>를 보고 맞추렴.<br>엄마 고래가 나타나면 <b>고래 바위</b>에서 이 <b>소라 나팔</b>을 불어 ‘아기 여기 있어요!’ 하고 알려 주자.”</i></div>', 'kelp'); a.give('conch', '불면 “뿌우우~” 하고 큰 소리가 나요.'); }, 1300); } });
    },
    board(a) {
      a.done('board');
      a.look('🪸 산호 마을 시간표', `<div class="paper"><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;text-align:center">${TIMES.map(([e, n, h, m, s]) => `<div>${clockSVG(h, m)}<div style="font-size:15px">${e} ${n}</div><b style="color:${s === '?' ? '#d32f2f' : '#1565c0'}">${s === '?' ? '몇 시일까요?' : s}</b></div>`).join('')}</div><div style="margin-top:8px">빨간 바늘은 <b>짧은바늘</b>, 파란 바늘은 <b>긴바늘</b>이에요.</div></div>`, 'board');
    },
    tower(a) {
      if (a.flag('bell')) return a.toast('똑딱똑딱… 시계탑이 <b>4시 30분</b>을 가리켜요.');
      a.lock({ type: 'quiz', title: '🕰️ 조개 시계탑', intro: '<div class="paper">시계탑 아래 소라게 시계지기 <b>똑딱이</b>가 말해요.<br><i>“아기 고래 꼬리에 부딪혀 바늘이 멈췄어! 엄마 고래가 지나가는 시각으로 바늘을 맞추면 종이 울린단다. 시각은 <b>산호 마을 시간표</b>에 있어.”</i></div>',
        qs: [['시간표에서 🐋 <b>엄마 고래가 지나가는 시각</b>은?', ['4시', '4시 30분', '5시 30분'], 1], ['시계탑 바늘을 <b>4시 30분</b>에 맞추려면?', ['짧은바늘 4, 긴바늘 12', '짧은바늘 6, 긴바늘 4와 5 사이', '짧은바늘 4와 5 사이, 긴바늘 6'], 2]],
        ok: '똑딱똑딱… 댕~ 댕~ 시계탑 종이 울려요!', onSolve: () => { a.setFlag('bell'); a.done('tower'); setTimeout(() => a.toast('저 위에서 “뿌우우~~!” 엄마 고래가 나타났어요! 그런데 아기를 못 찾고 빙글빙글 돌기만 해요.', 3400), 1600); } });
    },
    rock(a, sel) {
      if (a.flag('exit')) return;
      if (!a.flag('bell')) return a.toast('바위에 소라 무늬와 글씨가 새겨져 있어요: <b>“고래를 부르는 바위”</b>. 그런데 지금은 바다 위에 아무도 지나가지 않아요.', 3000);
      if (sel !== 'conch') return a.toast(a.has('conch') ? '🐚 소라 나팔을 골라 고래 바위에서 불어요!' : '엄마 고래가 저 위에서 빙글빙글 돌아요. 큰 소리로 알릴 물건이 필요해요. 미역 숲의 문어 선장님에게 가 봐요!', 2800);
      a.take('conch'); a.setFlag('exit'); a.done('rock');
      a.toast('“뿌우우우~~!” 소라 나팔 소리가 바닷속에 울려 퍼져요!', 1800);
      setTimeout(() => a.look('🐋 엄마 고래와 아기 고래', '<div class="paper">나팔 소리를 들은 엄마 고래가 쑤욱 내려와 아기 고래를 꼭 안아 줘요.<br>아기 고래는 그제야 퐁당호를 놓아주었어요. 엄마 고래가 넓은 등을 내밀며 말해요.<br><i>“우리 아기를 찾아 줘서 고마워요. 바다 위까지 태워 줄게요!”</i><br>문어 선장님과 함께 엄마 고래 등에 올라타요. 🌊</div>'), 1500);
      setTimeout(() => a.win(), 3600);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1);
    r.cm.material.map.offset.set(tt * .02, tt * .013); r.rays.forEach((m, i) => { m.material.opacity = .05 + Math.sin(tt * .8 + i) * .025; });
    r.schools.forEach(g => { const u = g.userData; const t = u.a + tt * u.sp; g.position.set(Math.cos(t) * u.rr, u.y + Math.sin(tt + u.a) * .3, Math.sin(t) * u.rr); g.rotation.y = -t + (u.sp > 0 ? -Math.PI / 2 : Math.PI / 2); g.children.forEach((f, i) => { f.rotation.y = Math.sin(tt * 8 + i) * .15; }); });
    r.bubbles.forEach(b => { const u = b.userData; const y = ((tt * .5 * u.s + u.o) % 7); b.position.set(u.x + Math.sin(tt * 2 + u.o) * .1, y, u.z); });
    r.kelps.forEach(k => { k.rotation.z = Math.sin(tt * 1.1 + k.userData.o) * .08; k.rotation.x = Math.cos(tt * .9 + k.userData.o) * .06; });
    r.anem.forEach((g, i) => { g.rotation.y = Math.sin(tt + i) * .2; });
    r.crab.position.x = 2.2 + Math.sin(tt * .6) * .9;
    r.prop.rotation.x += dt * (a.flag('exit') ? 8 : .3);
    const freed = a.flag('kelp');
    r.arms.forEach((arm, i) => { if (freed) arm.visible = true; if (arm.visible) arm.rotation.x = Math.sin(tt * 3 + i) * .35; });
    r.cap.position.y = freed ? Math.min(.9, r.cap.position.y + dt * .6) + Math.sin(tt * 2) * .003 : 0;
    r.tears.forEach(t => { const u = (tt * .5 + t.userData.o) % 1; t.position.set(1.45 + u * .1, .05 - u * 1.4, .8); t.visible = !a.flag('exit') && !a.flag('bell'); });
    r.whale.rotation.z = Math.sin(tt * 1.4) * .03; r.whale.children[0].scale.y = .95 + Math.sin(tt * 1.4) * .02;
    if (a.flag('bell')) {
      r.minH.rotation.z += (-Math.PI - r.minH.rotation.z) * Math.min(1, dt * 2); r.hourH.rotation.z += (-Math.PI * .75 - r.hourH.rotation.z) * Math.min(1, dt * 2);
      r.bellP.rotation.z = Math.sin(tt * 7) * .35 * Math.max(0, 1 - ((tt % 6) / 3));
      r.mom.visible = true;
      if (!a.flag('exit')) { const t = tt * .22; r.mom.position.set(Math.cos(t) * 3.0, 5.9, -1 + Math.sin(t) * 3.0); r.mom.rotation.y = -t - Math.PI / 2; }
    }
    if (a.flag('exit')) {
      const m = r.mom.position; m.x += (-1.8 - m.x) * dt * .8; m.y += (5.3 - m.y) * dt * .8; m.z += (-2.4 - m.z) * dt * .8; r.mom.rotation.y += (0 - r.mom.rotation.y) * dt;
      const w = r.whale.position; w.x += (0 - w.x) * dt * .6; w.y += (4.4 - w.y) * dt * .6; w.z += (1.6 - w.z) * dt * .6;
      r.sub.position.y = Math.min(3.2, r.sub.position.y + dt * .25);
    }
  },
};

export default {
  id: 'g1-ocean-3d', title: '바닷속 친구들', emoji: '🐳', subtitle: '1학년 · 수학', grade: 1, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffe066', night: '#06243a', panel: 'rgba(8,40,66,.9)', box1: '#0e4a6e', box2: '#08324d', line: 'rgba(255,224,102,.42)' },
  story: '<p>오늘은 노란 꼬마 잠수함 <b>퐁당호</b>를 타고 바닷속 체험을 가는 날! 운전은 문어 선장 <b>여덟이</b>가 해요.</p><p>그런데 산호 마을 가까이에서 <b>“쿵!”</b> 잠수함이 멈춰 버렸어요. 둥근 창밖에는 커다란 눈이 끔뻑끔뻑… 선장님은 “밖을 살펴보고 올게!” 하고 나가서 돌아오지 않아요.</p><p>잠수함 안을 살펴 <b>바닷속으로 나가</b> 무슨 일인지 알아내고, 다 함께 바다 위로 돌아가요! 찾은 물건은 아래 소지품에서 <b>골라서 써요</b>. 막히면 💡 힌트!</p>',
  winText: '<p>엄마 고래 등을 타고 쏴아~ 바다 위로 올라왔어요! 아기 고래도 퐁당호를 살짝 밀어 올려 주었지요.</p><p>퐁당호를 꽉 붙잡고 있던 커다란 무언가는 <b>길을 잃은 아기 고래</b>였어요. 퐁당호의 “뿌우~” 소리를 엄마 노래로 알았던 거예요. 엄마 고래는 고맙다며 하늘 높이 물을 뿜어 주었어요. 🐋💦</p>',
  titles: ['🏆 바닷속 탐험 대장', '🐋 고래의 단짝 친구', '🤿 꼬마 잠수부', '🐠 바닷속 구경꾼'],
  items: {
    helmet: { n: '잠수 헬멧', e: '🤿', d: '물속에서도 숨을 쉴 수 있어요. 해치에서 골라 써요.' },
    conch: { n: '소라 나팔', e: '🐚', d: '불면 “뿌우우~” 하고 큰 소리가 나요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
