/* 1학년 「꼬마 소방관 출동」 — 방 2개
   2층 소방관 대기실(아늑하고 낮은 방) → 소방관 기둥을 타고 미끄러져 → 1층 소방차 차고(천장이 높은 큰 방) → 사다리차 바구니를 타고 아기 고양이 구조
   교과: 100까지의 수(수 읽기, 10개씩 묶음과 낱개, 수의 크기 비교), 시계 보기(몇 시 30분), 규칙 찾기, 안전한 생활(불이 났을 때) */

const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size, fg); }) }));
const screen = (c, w, h, pw, ph, draw) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw) }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const clockSVG = (h, m, size = 110, title = '') => { const cx = 60, cy = 60; let s = `<svg viewBox="0 0 120 ${title ? 140 : 120}" width="${size}"><circle cx="60" cy="60" r="54" fill="#fffdf5" stroke="#c62828" stroke-width="6"/>`; for (let i = 1; i <= 12; i++) { const an = i * Math.PI / 6; s += `<text x="${cx + Math.sin(an) * 40}" y="${cy - Math.cos(an) * 40 + 5}" font-size="13" text-anchor="middle" fill="#333">${i}</text>`; } const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30; s += `<line x1="60" y1="60" x2="${cx + Math.sin(ha) * 26}" y2="${cy - Math.cos(ha) * 26}" stroke="#222" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="60" x2="${cx + Math.sin(ma) * 40}" y2="${cy - Math.cos(ma) * 40}" stroke="#1565c0" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#222"/>`; if (title) s += `<text x="60" y="134" font-size="14" text-anchor="middle" fill="#333">${title}</text>`; return s + '</svg>'; };
function sunset(c, w, h) {
  return c.ctex(1024, 512, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#5c6bc0'); gr.addColorStop(.45, '#ff8a65'); gr.addColorStop(.7, '#ffcc80'); gr.addColorStop(.71, '#8bc34a'); gr.addColorStop(1, '#689f38'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = '#ffe082'; g.beginPath(); g.arc(W * .8, H * .55, 40, 0, 7); g.fill();
    g.fillStyle = '#8d6e63'; g.fillRect(W * .12, H * .22, 70, H * .5); g.fillStyle = '#d32f2f'; for (let i = 0; i < 4; i++) g.fillRect(W * .12 - 6, H * .26 + i * 45, 82, 10); TXT(g, '훈련탑', W * .12 + 35, H * .2, 20, '#fff');
    g.fillStyle = '#5d4037'; g.fillRect(W * .62, H * .35, 18, H * .37); g.fillStyle = '#558b2f'; for (const [x, y, r] of [[.63, .3, 60], [.58, .38, 48], [.68, .38, 50], [.63, .42, 52]]) { g.beginPath(); g.arc(W * x, H * y, r, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(W * .655, H * .265, 9, 0, 7); g.fill(); g.beginPath(); g.arc(W * .655, H * .24, 7, 0, 7); g.fill();
    g.fillStyle = '#424242'; g.fillRect(W * .36, H * .6, 36, 42); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(220,220,220,${.5 - i * .07})`; g.beginPath(); g.arc(W * .36 + 18 + Math.sin(i) * 12, H * .55 - i * 26, 16 + i * 5, 0, 7); g.fill(); } });
}

/* ---------- 방 1 : 2층 소방관 대기실 ---------- */
const HW0 = 5.0, HD0 = 3.0, H0 = 2.8;
const room1 = {
  id: 'bunk', name: '2층 소방관 대기실', bounds: { type: 'rect', hw: HW0 - .5, hd: HD0 - .5 }, start: { x: -2.4, z: -1.4, yaw: -2.91 }, bg: 0x120808, exposure: 1.2,
  models: ['puppy', 'extinguisher'],
  decoys: ['bunk'],
  sparkY: { dog: 1.1, lockers: 2.25, board: 2.35, clock: 2.55, pole: 2.3, window: 2.4, kitchen: 1.5, bunk: 2.0 },
  intro: '🚒 <b>2층 소방관 대기실</b><br>소방서 견학 날, 이층 침대에서 깜빡 잠들었어요! 친구들은 벌써 1층 차고에 내려갔대요. 계단 문은 청소 중이라 잠겨 있고… 내려가는 길은 반짝반짝 <b>소방관 기둥</b>뿐! 먼저 강아지 <b>점박이</b>에게 가 봐요.',
  hints: ['강아지 <b>점박이</b> 목걸이의 쪽지를 읽어요. 사물함 번호 ‘일흔여섯’은 10개씩 묶음 7개와 낱개 6개예요.', '<b>시간표</b>에서 ‘출동 연습’ 시계를 봐요. 짧은바늘이 4와 5 사이, 긴바늘이 6을 가리키면 몇 시 몇 분일까요? 기둥 뚜껑의 화살표는 ⬅️⬅️➡️가 되풀이돼요.', '사물함 <b>76번</b> → 헬멧. 시계 <b>4시 30분</b>. 화살표 <b>⬅️ ➡️ ⬅️</b>. 소지품에서 헬멧을 골라 기둥을 눌러요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj, MD } = c;
    const wall = ctex(256, 256, (g, w, h) => { g.fillStyle = '#f6e7cf'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) { g.fillStyle = 'rgba(190,150,110,.15)'; g.fillRect(0, y, w, 2); } }, [4, 1]);
    for (const [x, z, ry, w] of [[0, -HD0, 0, HW0 * 2], [0, HD0, Math.PI, HW0 * 2], [-HW0, 0, Math.PI / 2, HD0 * 2], [HW0, 0, -Math.PI / 2, HD0 * 2]]) scene.add(plane(c, w, H0, M(0xffffff, { map: wall, r: .9 }), x, H0 / 2, z, ry));
    for (const [x, z, w, d] of [[0, -HD0 + .03, HW0 * 2, .06], [0, HD0 - .03, HW0 * 2, .06], [-HW0 + .03, 0, .06, HD0 * 2], [HW0 - .03, 0, .06, HD0 * 2]]) { scene.add(at(box(w, .9, d, M(0xc62828, { r: .6 })), x, .45, z)); scene.add(at(box(w + .02, .06, d + .04, M(0xffffff)), x, .92, z)); }
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW0 * 2, HD0 * 2), M(0xffffff, { r: .6, map: ctex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(30,${40 + rnd(-5, 5)}%,${52 + rnd(-6, 6)}%)`; g.fillRect(0, i * 32, w, 32); g.fillStyle = 'rgba(80,40,10,.4)'; g.fillRect(0, i * 32, w, 2); } }, [4, 3]) })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(HW0 * 2, HD0 * 2), M(0xfff8ee, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H0; scene.add(ce);
    for (let x = -4; x <= 4.1; x += 2) scene.add(at(box(.14, .12, HD0 * 2, M(0x8d6e63)), x, H0 - .06, 0));
    scene.add(new THREE.HemisphereLight(0xfff0dc, 0x5a4030, 1.0)); scene.add(new THREE.AmbientLight(0x4a3a30, .45));
    for (const x of [-2.5, 1.5]) { scene.add(at(cyl(.3, .4, .2, M(0xfff3e0, { e: 0xffe0b2, ei: 1 }), 16), x, H0 - .12, 0)); const L = new THREE.PointLight(0xffe7c4, 7, 8, 1.2); L.position.set(x, H0 - .4, 0); scene.add(L); }
    // 창문 두 개: 노을 지는 훈련장 (나무 위 아기 고양이, 연기)
    const view = sunset(c);
    for (const [x, part] of [[-1.6, 0], [1.2, 1]]) { const wg = new THREE.Group(); wg.add(at(box(1.7, 1.1, .08, M(0xffffff)), 0, 0, 0)); const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .9), new THREE.MeshBasicMaterial({ map: view.clone() })); pane.material.map.needsUpdate = true; pane.material.map.repeat.set(.5, 1); pane.material.map.offset.set(part * .5, 0); pane.position.z = .05; wg.add(pane); wg.add(at(box(.05, .9, .06, M(0xffffff)), 0, 0, .06)); wg.add(at(box(1.5, .05, .06, M(0xffffff)), 0, 0, .06)); wg.add(at(box(1.8, .06, .2, M(0xffffff)), 0, -.58, .08)); faceTo(wg, x, -HD0 + .04, x, 0); wg.position.y = 1.65; scene.add(wg); if (part) obj('window', wg, [1.2, -1.9], '창문'); }
    const sunL = new THREE.PointLight(0xffa060, 3, 6, 1.4); sunL.position.set(0, 1.8, -2.2); scene.add(sunL);
    // 이층 침대 (헛다리)
    const bk = new THREE.Group(); const fr = M(0x6d4c41, { r: .6 }); for (const [x, z] of [[-.45, -1], [.45, -1], [-.45, 1], [.45, 1]]) bk.add(at(box(.08, 2.0, .08, fr), x, 1.0, z)); for (const y of [.4, 1.45]) { bk.add(at(box(.95, .1, 2.05, fr), 0, y, 0)); bk.add(at(box(.86, .14, 1.95, M(0xfafafa, { r: .9 })), 0, y + .12, 0)); bk.add(at(box(.86, .06, 1.3, M(0x1565c0, { r: .8 })), 0, y + .2, .3)); bk.add(at(box(.5, .1, .3, M(0xffffff)), 0, y + .22, -.75)); } for (let i = 0; i < 4; i++) bk.add(at(box(.04, .04, .4, M(0xbdbdbd, { m: .5 })), .5, .6 + i * .25, .7)), bk.children[bk.children.length - 1].rotation.x = Math.PI / 2;
    bk.position.set(-4.45, 0, -1.6); scene.add(bk); obj('bunk', bk, [-3.4, -1.9], '이층 침대'); col(-4.45, -2.2, .55); col(-4.45, -1.0, .55);
    // 점박이 (달마시안) + 방석
    scene.add(at(cyl(.5, .55, .12, M(0xc62828, { r: .9 }), 20), -3.3, .06, 1.7));
    let dog = MD('puppy'); if (!dog) { dog = new THREE.Group(); const spots = M(0xffffff, { r: .7, map: ctex(128, 128, (g, w, h) => { g.fillStyle = '#fafafa'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(rnd(0, w), rnd(0, h), rnd(4, 9), 0, 7); g.fill(); } }) }); const bd = at(sph(.22, spots, 16), 0, .32, 0); bd.scale.set(.9, .85, 1.4); dog.add(bd); const hd = at(sph(.15, spots, 14), 0, .52, .3); dog.add(hd); dog.add(at(sph(.06, M(0x222222), 8), 0, .5, .45)); for (const s of [-1, 1]) { const ear = at(sph(.07, M(0x222222, { r: .8 }), 8), s * .13, .57, .27); ear.scale.set(.5, 1.3, .8); dog.add(ear); dog.add(at(sph(.025, M(0x111111), 6), s * .06, .56, .43)); for (const z of [-.2, .2]) dog.add(at(cyl(.045, .04, .24, spots, 8), s * .12, .12, z)); } const tl = at(cyl(.025, .015, .3, spots, 6), 0, .42, -.35); tl.rotation.x = -.9; dog.add(tl); }
    const dg = new THREE.Group(); dg.add(dog); dg.add(at(new THREE.Mesh(new THREE.TorusGeometry(.12, .025, 8, 16), M(0xd32f2f)), 0, .44, .24)); const tag = at(box(.12, .1, .02, M(0xfff59d, { e: 0x444400, ei: .3 })), 0, .34, .34); dg.add(tag);
    faceTo(dg, -3.3, 1.7, -1.5, .6); dg.position.y = .12; scene.add(dg); obj('dog', dg, [-2.3, 1.2], '강아지 점박이'); col(-3.3, 1.7, .5);
    // 사물함 (남쪽 벽)
    const lk = new THREE.Group(); const NUMS = [67, 76, 66, 86, 70]; const doors = [];
    const lkOut = M(0xb71c1c, { r: .5 }), lkIn = M(0x5d1414, { r: .8 });
    NUMS.forEach((n, i) => { const x = -1.2 + i * .6; lk.add(at(box(.56, 2.0, .04, lkIn), x, 1.0, -.205)); for (const s of [-1, 1]) lk.add(at(box(.03, 2.0, .45, lkOut), x + s * .265, 1.0, 0)); lk.add(at(box(.56, .03, .45, lkOut), x, 1.985, 0)); lk.add(at(box(.56, .03, .45, lkOut), x, .015, 0)); lk.add(at(box(.5, .03, .4, lkOut), x, 1.2, 0)); const d = new THREE.Group(); d.position.set(x + .27, 0, .23); lk.add(d); d.add(at(box(.54, 1.96, .03, M(0xd32f2f, { r: .45, m: .2 })), -.27, 1.0, 0)); d.add(at(label(c, .42, .25, `${n}`, '#fffde7', '#b71c1c', 110), -.27, 1.55, .02)); for (let k = 0; k < 3; k++) d.add(at(box(.3, .02, .01, M(0x7f0000)), -.27, 1.85 - k * .05, .02)); d.add(at(box(.04, .14, .04, M(0xeeeeee, { m: .7 })), -.48, 1.0, .03)); doors.push(d); });
    const helm = new THREE.Group(); helm.position.set(-.6, 1.23, 0); const hm = new THREE.Mesh(new THREE.SphereGeometry(.16, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(0xffeb3b, { r: .4 })); helm.add(hm); helm.add(at(cyl(.22, .22, .02, M(0xfbc02d), 18), 0, 0, 0)); lk.add(helm);
    lk.add(at(box(.38, .8, .1, M(0xffb300, { r: .7 })), -.6, .7, -.05)); lk.add(at(box(.38, .05, .11, M(0xe0e0e0, { e: 0x777777 })), -.6, .55, -.05)); lk.add(at(cyl(.015, .015, .44, M(0x9e9e9e), 6), -.6, 1.12, -.05)); lk.children[lk.children.length - 1].rotation.z = Math.PI / 2;
    faceTo(lk, -.6, HD0 - .25, -.6, 0); scene.add(lk); obj('lockers', lk, [-.6, 1.6], '사물함'); for (let x = -1.8; x <= .7; x += .5) col(x, HD0 - .3, .35);
    // 시간표 (남쪽 벽)
    const bd2 = new THREE.Group(); bd2.add(at(box(1.3, 1.0, .04, M(0x5d4037)), 0, 0, 0));
    bd2.add(at(screen(c, 1.2, .9, 480, 360, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); TXT(g, '📋 오늘의 시간표', w / 2, 30, 30, '#b71c1c'); [['🍠 간식', 3, 0], ['🚒 출동 연습', 4, 30], ['🧹 청소', 5, 30]].forEach(([t, hh, mm], i) => { const cx = 85 + i * 155, cy = 170; g.fillStyle = '#fff'; g.strokeStyle = '#c62828'; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, 62, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#333'; g.font = '16px sans-serif'; g.textAlign = 'center'; for (let k = 1; k <= 12; k++) { const an = k * Math.PI / 6; g.fillText(k, cx + Math.sin(an) * 47, cy - Math.cos(an) * 47 + 6); } const ha = ((hh % 12) + mm / 60) * Math.PI / 6, ma = mm * Math.PI / 30; g.lineCap = 'round'; g.strokeStyle = '#222'; g.lineWidth = 7; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ha) * 30, cy - Math.cos(ha) * 30); g.stroke(); g.strokeStyle = '#1565c0'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ma) * 46, cy - Math.cos(ma) * 46); g.stroke(); TXT(g, t, cx, 280, 26, '#333'); }); }), 0, 0, .025));
    faceTo(bd2, 1.7, HD0 - .03, 1.7, 0); bd2.position.y = 1.65; scene.add(bd2); obj('board', bd2, [1.7, 1.8], '오늘의 시간표');
    // 출동 시계 (동쪽 벽)
    const ck = new THREE.Group(); const face = new THREE.Mesh(new THREE.CircleGeometry(.36, 32), new THREE.MeshBasicMaterial({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c62828'; g.lineWidth = 14; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 8, 0, 7); g.stroke(); for (let k = 1; k <= 12; k++) { const an = k * Math.PI / 6; TXT(g, `${k}`, w / 2 + Math.sin(an) * 92, h / 2 - Math.cos(an) * 92, 26, '#333'); } }) })); face.position.z = .06; ck.add(face);
    ck.add(at(cyl(.4, .4, .1, M(0xc62828, { r: .4 }), 32), 0, 0, 0)); ck.children[1].rotation.x = Math.PI / 2;
    const hH = new THREE.Group(); hH.position.z = .08; hH.add(at(box(.035, .18, .01, M(0x222222)), 0, .08, 0)); ck.add(hH); const mH = new THREE.Group(); mH.position.z = .09; mH.add(at(box(.022, .27, .01, M(0x1565c0)), 0, .125, 0)); ck.add(mH);
    for (const s of [-1, 1]) { const bell = at(sph(.13, M(0xffd54f, { m: .7, r: .3 }), 14), s * .27, .38, .02); bell.scale.y = .8; ck.add(bell); } ck.add(at(label(c, .6, .12, '⏰ 출동 시계', '#b71c1c', '#fff', 34), 0, -.5, .05));
    faceTo(ck, HW0 - .06, .9, 0, .9); ck.position.y = 1.85; scene.add(ck); obj('clock', ck, [3.8, .9], '출동 시계');
    // 소방관 기둥 구멍 (북동쪽)
    const pl = new THREE.Group(); pl.add(at(cyl(.62, .62, .02, M(0x111111), 28), 0, .005, 0)); pl.add(at(cyl(.06, .06, H0 + .1, M(0xe0b84a, { m: .45, r: .3 }), 16), 0, H0 / 2, 0));
    const rails = M(0xe0b84a, { m: .45, r: .3 }); for (let i = 0; i < 7; i++) { const an = -Math.PI * .65 + i * Math.PI * 1.3 / 6; pl.add(at(cyl(.025, .025, 1.0, rails, 8), Math.cos(an) * .8, .5, Math.sin(an) * .8)); } const ringR = new THREE.Mesh(new THREE.TorusGeometry(.8, .025, 8, 32, Math.PI * 1.3), rails); ringR.rotation.x = Math.PI / 2; ringR.rotation.z = -Math.PI * .65; ringR.position.y = 1.0; pl.add(ringR);
    const lid = new THREE.Group(); lid.position.set(.6, .03, 0); pl.add(lid); const lidM = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .04, 28), M(0xb0bec5, { m: .3, r: .4 })); lidM.position.x = -.6; lid.add(lidM); lid.add(at(cyl(.1, .1, .01, M(0x616161), 4), -.2, .03, 0)); const lidL = at(label(c, .8, .18, '🔒 출동 때만!', '#c62828', '#fff', 40), -.6, .025, 0); lidL.rotation.x = -Math.PI / 2; lidL.rotation.z = -Math.PI / 2; lid.add(lidL);
    const ap = new THREE.Group(); ap.position.set(-.75, 0, -.8); pl.add(ap); ap.add(at(box(.06, 1.05, .06, M(0x757575, { r: .5 })), 0, .52, 0)); const apS = at(screen(c, .5, .36, 250, 180, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c62828'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); TXT(g, '⬅️⬅️➡️⬅️⬅️', w / 2, 50, 34); TXT(g, '➡️⬅️❓❓❓', w / 2, 112, 34); TXT(g, '뚜껑 열기 규칙', w / 2, 158, 22, '#b71c1c'); }), 0, 1.15, .04); apS.rotation.y = -.3; ap.add(apS); ap.add(at(box(.54, .4, .03, M(0xc62828)), 0, 1.15, 0)); ap.children[ap.children.length - 1].rotation.y = -.3;
    pl.position.set(3.7, 0, -1.7); scene.add(pl); obj('pole', pl, [2.6, -1.2], '소방관 기둥'); col(3.7, -1.7, .85);
    // 간식 부엌 (복선: 고구마 한 바구니)
    const kt = new THREE.Group(); kt.add(at(box(1.4, .9, .55, M(0xeeeeee, { r: .5 })), 0, .45, 0)); kt.add(at(box(1.45, .05, .6, M(0x795548)), 0, .92, 0)); kt.add(at(box(.36, .22, .24, M(0xb0bec5, { m: .6, r: .3 })), -.4, 1.05, 0)); const bs = at(cyl(.2, .16, .16, M(0xa1887f, { r: .9 }), 14), .3, 1.02, 0); kt.add(bs); for (let i = 0; i < 6; i++) { const sp = at(sph(.06, M(0x8e24aa, { r: .8 }), 8), .3 + rnd(-.1, .1), 1.1 + rnd(0, .04), rnd(-.08, .08)); sp.scale.set(1.6, .8, .8); sp.rotation.y = rnd(0, 3); kt.add(sp); }
    faceTo(kt, -2.8, -HD0 + .3, -2.8, 0); scene.add(kt); obj('kitchen', kt, [-2.8, -1.6], '간식 부엌'); col(-3.3, -HD0 + .35, .35); col(-2.3, -HD0 + .35, .35);
    let ex = MD('extinguisher'); if (!ex) { ex = new THREE.Group(); ex.add(at(cyl(.09, .09, .45, M(0xd32f2f, { r: .4 }), 14), 0, .23, 0)); ex.add(at(cyl(.03, .03, .08, M(0x222)), 0, .5, 0)); } ex.position.set(4.6, 0, 2.6); scene.add(ex);
    scene.add(at(label(c, 1.6, .3, '🚒 우리는 119 소방대!', '#c62828', '#fff', 36), -4.97, 2.2, 1.2)); scene.children[scene.children.length - 1].rotation.y = Math.PI / 2;
    return { doors, helm, hH, mH, lid, tag, dog };
  },
  objects: {
    bunk(a) { a.toast('폭신한 이층 침대. 여기서 깜빡 잠들었구나! 이제 일어나서 출동 준비!', 2000); },
    dog(a) { a.done('dog'); a.look('🐶 점박이의 쪽지', '<div class="paper">점박이가 꼬리를 흔들며 목걸이를 내밀어요. 쪽지가 달려 있어요!<br><i>“잠꾸러기 꼬마 소방관에게! 계단 문은 청소 중이라 잠갔단다. 아래로 내려오려면 <b>소방관 기둥</b>을 타렴.<br>① 네 헬멧은 <b>일흔여섯</b> 번 사물함에 있어.<br>② 기둥 뚜껑은 <b>출동 연습 시각</b>이 되어야 열려. 시간표를 보고 출동 시계를 맞추렴.<br>③ 헬멧을 꼭 쓰고 내려오기! — 불끈 대장”</i></div>', 'dog'); },
    window(a) { a.done('window'); a.look('🪟 창밖 훈련장', '<div class="paper">노을 지는 훈련장이 보여요. 앗, 커다란 나무 꼭대기에 <b>하얀 아기 고양이</b>가 매달려 있어요! 그리고 훈련장 한쪽에서 <b>연기</b>가 모락모락… 혹시 불이 난 걸까요?! 얼른 내려가야 해요!</div>', 'window'); },
    kitchen(a) { a.done('kitchen'); a.toast('간식 부엌이에요. 보라색 <b>고구마</b>가 바구니 가득! 오늘 간식은 고구마인가 봐요. 🍠', 2400); },
    board(a) { a.done('board'); a.look('📋 오늘의 시간표', `<div class="paper" style="text-align:center">${clockSVG(3, 0, 100, '🍠 간식')}${clockSVG(4, 30, 100, '🚒 출동 연습')}${clockSVG(5, 30, 100, '🧹 청소')}<br><small>짧은바늘은 ‘시’, 긴바늘은 ‘분’을 알려 줘요.</small></div>`, 'board'); },
    lockers(a) {
      if (a.flag('lockers')) return a.toast('76번 사물함은 비었어요. 소방관 옷이 걸려 있던 자리예요.');
      a.lock({ type: 'pick', title: '🗄️ 내 사물함 찾기', intro: '<div class="paper">점박이 쪽지: <b>“네 헬멧은 일흔여섯 번 사물함에 있어.”</b><br>일흔여섯 번 사물함을 골라요.</div>', items: [{ k: '67', n: '67번', e: '🗄️' }, { k: '76', n: '76번', e: '🗄️' }, { k: '706', n: '706번', e: '🗄️' }, { k: '86', n: '86번', e: '🗄️' }, { k: '66', n: '66번', e: '🗄️' }], need: ['76'],
        ok: '딸깍! 76번 사물함이 열렸어요.', onSolve: () => { a.setFlag('lockers'); a.give('helmet', '기둥을 타기 전에 꼭 써요!'); } });
    },
    clock(a) {
      if (a.flag('clock')) return a.toast('따르릉! 출동 연습 시각이에요. 기둥 뚜껑이 열릴 수 있어요!');
      a.lock({ type: 'dial', title: '⏰ 출동 시계 맞추기', intro: '<div class="paper">시간표의 <b>출동 연습</b> 시각에 시계를 맞추면 따르릉 종이 울려요.</div>', wheels: [Array.from({ length: 12 }, (_, i) => `${i + 1}시`), ['정각', '30분']], answer: ['4시', '30분'],
        ok: '따르르릉! 출동 종이 울려요!', onSolve: () => { a.setFlag('clock'); setTimeout(() => a.toast('“출동 연습! 출동 연습!” 기둥 쪽에서 철컥 소리가 났어요.', 2400), 900); } });
    },
    pole(a, sel) {
      if (a.flag('pole')) { if (sel !== 'helmet' && a.has('helmet')) return a.toast('🪖 헬멧을 골라서 쓰고 기둥을 타요!', 2000); if (!a.has('helmet') && !a.flag('slid')) return a.toast('헬멧이 있어야 기둥을 탈 수 있어요. 사물함을 찾아봐요!', 2200); a.setFlag('slid'); a.take('helmet'); a.toast('헬멧 딱! 기둥을 꼭 잡고… 슈우우웅~!', 1600); return setTimeout(() => a.next(), 900); }
      if (!a.flag('clock')) return a.toast('기둥 구멍에 뚜껑이 덮여 있어요. ‘출동 때만 열려요!’ 출동 시계를 먼저 맞춰요.', 2600);
      a.lock({ type: 'dir', title: '🔒 기둥 뚜껑', intro: '<div class="paper">뚜껑 옆 판에 화살표가 규칙대로 놓여 있어요.<br><b style="font-size:24px">⬅️ ⬅️ ➡️ ⬅️ ⬅️ ➡️ ⬅️ ❓ ❓ ❓</b><br>❓ 자리에 올 화살표 세 개를 차례로 눌러요.</div>', answer: ['left', 'right', 'left'],
        ok: '덜컹! 뚜껑이 열렸어요!', onSolve: () => { a.setFlag('pole'); setTimeout(() => a.toast(a.has('helmet') ? '이제 헬멧을 골라 쓰고 기둥을 타요!' : '기둥을 타려면 헬멧이 있어야 해요!', 2400), 900); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0);
    r.doors.forEach((d, i) => { if (i === 1 && a.flag('lockers')) d.rotation.y = Math.min(1.7, d.rotation.y + dt * 1.6); }); r.helm.visible = !a.flag('lockers');
    if (a.flag('clock')) { r.hH.rotation.z = -(4.5) * Math.PI / 6; r.mH.rotation.z = -Math.PI; } else { r.hH.rotation.z = -(10 + tt * .02) * Math.PI / 6; r.mH.rotation.z = -tt * .3; }
    if (a.flag('pole')) r.lid.rotation.z = Math.max(-1.6, r.lid.rotation.z - dt * 1.5);
    r.tag.material.emissiveIntensity = a.flag('done:dog') ? 0 : .3 + Math.max(0, Math.sin(tt * 3)) * .6;
    r.dog.rotation.z = Math.sin(tt * 6) * .02;
  },
};

/* ---------- 방 2 : 1층 소방차 차고 ---------- */
const HW1 = 7, HD1 = 5, H1 = 6.5;
const room2 = {
  id: 'garage', name: '1층 소방차 차고', bounds: { type: 'rect', hw: HW1 - .5, hd: HD1 - .5 }, start: { x: -4.7, z: -2.7, yaw: -1.85 }, bg: 0x1a0f0a, exposure: 1.25,
  models: ['radio', 'kitten', 'extinguisher'],
  decoys: ['boots'],
  sparkY: { radio: 1.5, hoses: 2.4, poster: 2.6, keybox: 2.2, truck: 3.9, boots: 2.0 },
  intro: '🚒 <b>1층 소방차 차고</b><br>슈우웅~ 쿵! 천장이 아주 높은 차고에 도착했어요. 커다란 빨간 <b>사다리 소방차</b>가 반짝여요. 그런데 친구들과 대장님은 어디에? 책상 위 <b>무전기</b>가 지지직거려요!',
  hints: ['책상 위 <b>무전기</b>로 대장님 말씀을 들어요. 동쪽 <b>호스 창고</b>의 호스는 10개씩 묶음과 낱개로 세어요.', '서쪽 <b>불조심 포스터</b>를 읽으면 <b>열쇠함</b> 퀴즈를 풀 수 있어요. 열쇠를 골라 소방차에 쓰고, 사다리 버튼은 <b>작은 수부터</b> 차례로 눌러요.', '호스 <b>54</b>개(10개씩 묶음 5개, 낱개 4개). 퀴즈: <b>119 / 젖은 수건으로 코와 입을 막고 낮은 자세로 / 계단으로 내려가요</b>. 사다리: <b>38 → 53 → 58 → 83 → 85</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj, MD } = c;
    const brick = ctex(256, 256, (g, w, h) => { g.fillStyle = '#c9b8a6'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = (y / 32 % 2) * 32; x < w + 64; x += 64) { g.fillStyle = `hsl(14,${38 + rnd(-6, 6)}%,${44 + rnd(-6, 6)}%)`; g.fillRect(x - 64 + 3, y + 3, 58, 26); } }, [5, 2]);
    for (const [x, z, ry, w] of [[0, -HD1, 0, HW1 * 2], [-HW1, 0, Math.PI / 2, HD1 * 2], [HW1, 0, -Math.PI / 2, HD1 * 2]]) scene.add(plane(c, w, H1, M(0xffffff, { map: brick, r: .85 }), x, H1 / 2, z, ry));
    // 남쪽 벽: 큰 차고 문 두 개 (오른쪽 문이 마지막에 올라감)
    const DW = 3.6, DH = 4.3, D1 = -3.4, D2 = 2.0;
    const segs = [[-HW1, D1 - DW / 2], [D1 + DW / 2, D2 - DW / 2], [D2 + DW / 2, HW1]]; for (const [x0, x1] of segs) scene.add(plane(c, x1 - x0, H1, M(0xffffff, { map: brick, r: .85 }), (x0 + x1) / 2, H1 / 2, HD1, Math.PI));
    for (const dx of [D1, D2]) { scene.add(plane(c, DW, H1 - DH, M(0xffffff, { map: brick, r: .85 }), dx, (H1 + DH) / 2, HD1, Math.PI)); for (const s of [-1, 1]) scene.add(at(box(.2, DH + .2, .3, M(0xc62828, { r: .5 })), dx + s * (DW / 2 + .1), (DH + .2) / 2, HD1 - .05)); scene.add(at(box(DW + .4, .3, .3, M(0xc62828)), dx, DH + .15, HD1 - .05)); }
    const doorT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#eceff1'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 42) { g.fillStyle = '#b0bec5'; g.fillRect(0, y, w, 4); } for (let y = 12; y < h; y += 84) for (let x = 20; x < w; x += 60) { g.fillStyle = '#90caf9'; g.fillRect(x, y, 40, 22); } });
    const gd1 = plane(c, DW, DH, M(0xffffff, { map: doorT, r: .5, m: .2 }), D1, DH / 2, HD1 - .08, Math.PI); scene.add(gd1);
    const gd2 = new THREE.Group(); gd2.add(plane(c, DW, DH, M(0xffffff, { map: doorT, r: .5, m: .2 }), 0, DH / 2, 0, Math.PI)); gd2.position.set(D2, 0, HD1 - .08); scene.add(gd2);
    scene.add(at(label(c, 1.4, .35, '119', '#c62828', '#fff', 90), D1, DH + .7, HD1 - .21)); scene.children[scene.children.length - 1].rotation.y = Math.PI; scene.add(at(label(c, 1.8, .35, '🚒 출동!', '#c62828', '#fff', 70), D2, DH + .7, HD1 - .21)); scene.children[scene.children.length - 1].rotation.y = Math.PI;
    // 바깥 훈련장 (문이 열리면 보임)
    const yard = new THREE.Group(); const grass = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), M(0x7cb342, { r: .95 })); grass.rotation.x = -Math.PI / 2; grass.position.set(0, -.01, 20); yard.add(grass); const road = new THREE.Mesh(new THREE.PlaneGeometry(4, 8), M(0x616161, { r: .9 })); road.rotation.x = -Math.PI / 2; road.scale.y = 1.6; road.position.set(D2, 0, 11.4); yard.add(road);
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ map: ctex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5c6bc0'); gr.addColorStop(.6, '#ff8a65'); gr.addColorStop(1, '#ffcc80'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }) })); sky.position.set(0, 12, 34); sky.rotation.y = Math.PI; yard.add(sky);
    const tree = new THREE.Group(); tree.add(at(cyl(.35, .5, 5.2, M(0x6d4c41, { r: .9 }), 10), 0, 2.6, 0)); for (const [x, y, z, r] of [[0, 6.0, 0, 2.2], [-1.4, 5.2, .3, 1.5], [1.4, 5.3, -.2, 1.6], [0, 4.6, 1.2, 1.4]]) tree.add(at(sph(r, M(0x558b2f, { r: .9 }), 14), x, y, z)); const bdir = new THREE.Vector3(-2.1, .9, -1.8); const branch = at(cyl(.08, .16, bdir.length() + .2, M(0x6d4c41)), -1.05, 5.45, -.9); branch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), bdir.clone().normalize()); tree.add(branch);
    let kit = MD('kitten'); if (!kit) { kit = new THREE.Group(); const fur = M(0xfafafa, { r: .8 }); const kb = at(sph(.2, fur, 12), 0, .2, 0); kb.scale.set(1, .9, 1.3); kit.add(kb); kit.add(at(sph(.15, fur, 12), 0, .42, .2)); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.06, .12, 4), fur); e.position.set(s * .08, .56, .2); kit.add(e); } } kit.scale.multiplyScalar(1.6); const kit2 = kit.clone(); kit.position.set(-2.1, 5.95, -1.8); kit.rotation.y = Math.PI; tree.add(kit);
    const bub = label(c, 1.6, .5, '야옹~ 도와줘요!', '#ffffff', '#c62828', 40); bub.position.set(-2.1, 7.0, -1.8); bub.rotation.y = Math.PI; tree.add(bub);
    tree.position.set(D2 + 2.1, 0, 18); yard.add(tree);
    const drum = new THREE.Group(); drum.add(at(cyl(.35, .35, .8, M(0x424242, { m: .5 }), 14), 0, .4, 0)); for (let i = 0; i < 5; i++) drum.add(at(sph(.3 + i * .12, new THREE.MeshBasicMaterial({ color: 0xdddddd, transparent: true, opacity: .45 - i * .07, depthWrite: false }), 10), Math.sin(i) * .3, 1.2 + i * .55, 0)); drum.position.set(-2.5, 0, 10); yard.add(drum);
    const tower = new THREE.Group(); tower.add(at(box(2.2, 9, 2.2, M(0x8d6e63, { r: .9 })), 0, 4.5, 0)); for (let i = 0; i < 4; i++) tower.add(at(box(2.3, .2, 2.3, M(0xc62828)), 0, 1.6 + i * 2.2, 0)); tower.position.set(-8, 0, 20); yard.add(tower);
    yard.add(at(new THREE.PointLight(0xffb070, 6, 30, 1.1), 0, 8, 12)); scene.add(yard);
    // 바닥, 천장, 조명
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW1 * 2, HD1 * 2), M(0xffffff, { r: .6, map: ctex(512, 512, (g, w, h) => { g.fillStyle = '#9e9e9e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 800; i++) { g.fillStyle = `rgba(0,0,0,${rnd(.02, .07)})`; g.fillRect(rnd(0, w), rnd(0, h), 4, 4); } g.fillStyle = '#ffeb3b'; for (const x of [.32, .66]) for (let y = 0; y < h; y += 50) g.fillRect(w * x, y, 10, 30); g.strokeStyle = '#ffeb3b'; g.lineWidth = 8; g.strokeRect(w * .7, h * .02, w * .24, h * .7); }) })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(HW1 * 2, HD1 * 2), M(0x4e342e, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H1; scene.add(ce); for (let x = -6; x <= 6; x += 2) scene.add(at(box(.2, .3, HD1 * 2, M(0x3e2723)), x, H1 - .15, 0));
    scene.add(new THREE.HemisphereLight(0xfff0e0, 0x5a4a3a, 1.0)); scene.add(new THREE.AmbientLight(0x4a4038, .45));
    for (const [x, z] of [[-4, -2], [0, -2], [4, -2], [-4, 2.5], [4, 2.5]]) { scene.add(at(cyl(.02, .02, 1.2, M(0x222), 4), x, H1 - .6, z)); scene.add(at(new THREE.Mesh(new THREE.ConeGeometry(.45, .35, 16, 1, true), M(0xc62828, { side: THREE.DoubleSide, r: .5 })), x, H1 - 1.25, z)); scene.add(at(sph(.12, M(0xfff3c4, { e: 0xffe08a, ei: 2 }), 8), x, H1 - 1.35, z)); const L = new THREE.PointLight(0xffe6bf, 9, 11, 1.2); L.position.set(x, H1 - 1.5, z); scene.add(L); }
    // 기둥이 내려오는 곳 (북서쪽)
    scene.add(at(cyl(.06, .06, H1, M(0xe0b84a, { m: .45, r: .3 }), 16), -5.6, H1 / 2, -3.7)); scene.add(at(cyl(.7, .7, .12, M(0x1565c0, { r: .8 }), 24), -5.6, .06, -3.7)); scene.add(at(cyl(.62, .62, .02, M(0x111111), 24), -5.6, H1 - .01, -3.7)); col(-5.6, -3.7, .3);
    // 사다리 소방차 (앞이 남쪽 문을 봄)
    const tk = new THREE.Group(); const red = M(0xd32f2f, { r: .35, m: .25 }), chrome = M(0xe0e0e0, { m: .9, r: .2 });
    tk.add(at(box(2.4, 1.3, 6.0, red), 0, 1.25, 0)); tk.add(at(box(2.4, 1.2, 1.9, red), 0, 2.45, 2.0)); tk.add(at(box(2.3, .7, .05, M(0x90caf9, { m: .3, r: .1 })), 0, 2.55, 2.96)); for (const s of [-1, 1]) tk.add(at(box(.05, .6, 1.2, M(0x90caf9, { m: .3, r: .1 })), s * 1.21, 2.55, 2.0));
    tk.add(at(box(2.42, .18, 6.02, M(0xffffff)), 0, 1.0, 0)); tk.add(at(box(2.42, .1, 6.02, M(0xffeb3b)), 0, 1.55, 0)); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) tk.add(at(box(.03, .7, .9, M(0xb71c1c, { r: .4 })), s * 1.215, 1.35, -2.4 + i * 1.0));
    for (const [x, z] of [[-1.05, 2.1], [1.05, 2.1], [-1.05, -1.4], [1.05, -1.4], [-1.05, -2.4], [1.05, -2.4]]) { const w = at(cyl(.5, .5, .36, M(0x212121, { r: .8 }), 18), x, .5, z); w.rotation.z = Math.PI / 2; tk.add(w); const rim = at(cyl(.25, .25, .38, chrome, 12), x, .5, z); rim.rotation.z = Math.PI / 2; tk.add(rim); }
    tk.add(at(box(2.5, .3, .15, chrome), 0, .65, 3.02)); const heads = []; for (const s of [-1, 1]) { const h = at(box(.4, .25, .05, M(0xffffff, { e: 0xfff8e1, ei: .3 })), s * .8, 1.0, 3.04); tk.add(h); heads.push(h); }
    const sirens = []; for (const s of [-1, 1]) { const sr = at(box(.6, .18, .3, M(s < 0 ? 0xff1744 : 0x2979ff, { e: s < 0 ? 0xff1744 : 0x2979ff, ei: .3 })), s * .55, 3.15, 2.2); tk.add(sr); sirens.push(sr); }
    for (const s of [-1, 1]) { const lb = at(label(c, 1.5, .34, '119 사다리차', '#ffffff', '#c62828', 60), s * 1.235, 1.3, 1.6); lb.rotation.y = s * Math.PI / 2; tk.add(lb); }
    const lad = new THREE.Group(); lad.position.set(0, 2.05, -2.5); tk.add(lad); lad.add(at(cyl(.6, .7, .3, M(0x9e9e9e, { m: .3, r: .4 }), 16), 0, 0, 0)); lad.add(at(box(.5, 1.0, .5, red), 0, .65, 0)); const arm = new THREE.Group(); arm.position.y = 1.2; lad.add(arm);
    tk.add(at(box(.3, .9, .3, M(0x9e9e9e, { m: .3, r: .4 })), 0, 2.35, .9));
    for (const s of [-1, 1]) arm.add(at(box(.08, .12, 5.0, chrome), s * .42, .1, 2.4)); for (let i = 0; i < 16; i++) { const rg = at(cyl(.025, .025, .84, chrome, 6), 0, .1, .2 + i * .3); rg.rotation.z = Math.PI / 2; arm.add(rg); }
    const ext = new THREE.Group(); arm.add(ext); for (const s of [-1, 1]) ext.add(at(box(.07, .1, 5.0, M(0xbdbdbd, { m: .3, r: .35 })), s * .32, .24, 2.4)); for (let i = 0; i < 16; i++) { const rg = at(cyl(.02, .02, .64, chrome, 6), 0, .24, .35 + i * .3); rg.rotation.z = Math.PI / 2; ext.add(rg); }
    const bucket = new THREE.Group(); bucket.position.set(0, 0, 5.0); ext.add(bucket); bucket.add(at(box(1.0, .6, .8, M(0xffeb3b, { r: .5 })), 0, .2, .3)); bucket.add(at(box(1.04, .06, .84, chrome), 0, .52, .3)); kit2.position.set(0, .5, .3); kit2.rotation.y = Math.PI; kit2.visible = false; bucket.add(kit2);
    const panel = new THREE.Group(); panel.position.set(-1.3, 1.45, -1.6); panel.rotation.y = -Math.PI / 2; tk.add(panel); panel.add(at(box(1.4, .8, .1, M(0x37474f, { r: .5 })), 0, 0, 0)); panel.add(at(screen(c, 1.3, .7, 390, 210, (g, w, h) => { g.fillStyle = '#eceff1'; g.fillRect(0, 0, w, h); TXT(g, '🪜 사다리 조종판', w / 2, 26, 26, '#b71c1c'); [38, 83, 58, 85, 53].forEach((n, i) => { const x = 45 + i * 75; g.fillStyle = '#c62828'; g.beginPath(); g.arc(x, 110, 30, 0, 7); g.fill(); TXT(g, `${n}`, x, 112, 28, '#fff'); }); TXT(g, '작은 수부터 차례로!', w / 2, 180, 22, '#333'); }), 0, 0, .06));
    tk.position.set(D2, 0, -.9); scene.add(tk); obj('truck', tk, [-.3, -2.5], '사다리 소방차', 2.2); for (let z = -3.5; z <= 2.2; z += 1.15) col(D2, z, 1.25);
    // 호스 창고 (동쪽 벽): 10개씩 묶음 5개 + 낱개 4개
    const hs = new THREE.Group(); hs.add(at(box(2.8, .06, .6, M(0x795548)), 0, .9, 0)); hs.add(at(box(2.8, .06, .6, M(0x795548)), 0, .02, 0)); hs.add(at(box(2.8, 2.2, .05, M(0x6d4c41)), 0, 1.1, -.3)); for (const s of [-1, 1]) hs.add(at(box(.06, 2.2, .6, M(0x6d4c41)), s * 1.4, 1.1, 0)); hs.add(at(box(2.8, .06, .6, M(0x795548)), 0, 2.2, 0));
    const coil = (x, y, z) => { const t = new THREE.Mesh(new THREE.TorusGeometry(.085, .035, 8, 16), M(0xf5f5f5, { r: .7 })); t.position.set(x, y, z); t.rotation.x = Math.PI / 2; hs.add(t); };
    for (let b = 0; b < 5; b++) { const bx = -1.15 + b * .5; for (let k = 0; k < 10; k++) coil(bx, .97 + k * .07, 0); hs.add(at(box(.24, .06, .24, M(0xd32f2f)), bx, 1.3, 0)); hs.add(at(label(c, .2, .12, '10', '#fff', '#c62828', 90), bx, 1.68, .13)); }
    for (let k = 0; k < 4; k++) coil(-.9 + k * .42, .1, .05);
    hs.add(at(label(c, 1.4, .26, '🧯 소방 호스 창고', '#c62828', '#fff', 34), 0, 2.45, -.25));
    faceTo(hs, HW1 - .32, -1.6, 0, -1.6); scene.add(hs); obj('hoses', hs, [5.4, -1.6], '소방 호스 창고'); for (const z of [-2.8, -1.6, -.4]) col(HW1 - .32, z, .4);
    // 불조심 포스터 + 열쇠함 (서쪽 벽)
    const ps = new THREE.Group(); ps.add(at(box(1.3, 1.6, .04, M(0xffffff)), 0, 0, 0)); ps.add(at(screen(c, 1.2, 1.5, 360, 450, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); g.fillStyle = '#c62828'; g.fillRect(0, 0, w, 60); TXT(g, '🔥 불이 나면 이렇게!', w / 2, 32, 30, '#fff'); [['📞', '119에 전화해요'], ['🧻', '젖은 수건으로 코와 입을 막아요'], ['🐢', '몸을 낮추고 기어서 나가요'], ['🚶', '엘리베이터 말고 계단으로!']].forEach(([e, t], i) => { const y = 110 + i * 85; TXT(g, e, 50, y, 44); TXT(g, t, 90, y, 22, '#333', 'left'); }); }), 0, 0, .025));
    faceTo(ps, -HW1 + .04, -1.3, 0, -1.3); ps.position.y = 1.9; scene.add(ps); obj('poster', ps, [-5.7, -1.3], '불조심 포스터');
    const kb = new THREE.Group(); kb.add(at(box(.7, .8, .2, M(0xc62828, { r: .4 })), 0, 0, 0)); const kbDoor = new THREE.Group(); kbDoor.position.set(-.35, 0, .11); kb.add(kbDoor); kbDoor.add(at(box(.7, .8, .03, M(0xe57373, { t: true, op: .75 })), .35, 0, 0)); kbDoor.add(at(label(c, .5, .12, '🔑 대장님 열쇠', '#fff', '#c62828', 34), .35, .25, .02)); const key = at(box(.06, .2, .02, M(0xffd54f, { m: .8, e: 0x332200, ei: .3 })), 0, -.05, .05); kb.add(key);
    faceTo(kb, -HW1 + .12, 1.0, 0, 1.0); kb.position.y = 1.5; scene.add(kb); obj('keybox', kb, [-5.7, 1.0], '열쇠함');
    // 무전기 책상 (북쪽)
    const dk = new THREE.Group(); dk.add(at(box(1.6, .75, .7, M(0x8d6e63, { r: .6 })), 0, .38, 0)); let rd = MD('radio'); if (!rd) { rd = new THREE.Group(); rd.add(at(box(.5, .28, .25, M(0x37474f, { m: .4 })), 0, .14, 0)); rd.add(at(cyl(.01, .01, .35, M(0x111), 4), .18, .45, 0)); rd.add(at(box(.3, .1, .02, M(0x76ff03, { e: 0x76ff03, ei: .8 })), -.05, .16, .13)); } rd.position.set(.2, .76, 0); dk.add(rd); const rled = at(sph(.03, M(0x330000, { e: 0xff1744, ei: 1.5 }), 6), -.3, .85, .2); dk.add(rled);
    faceTo(dk, -1.5, -HD1 + .5, -1.5, 0); scene.add(dk); obj('radio', dk, [-1.5, -3.4], '무전기'); col(-2.1, -HD1 + .5, .4); col(-.9, -HD1 + .5, .4);
    // 장화와 방화복 (헛다리)
    const bt = new THREE.Group(); bt.add(at(box(2.2, .06, .4, M(0x795548)), 0, .3, 0)); for (let i = 0; i < 5; i++) { for (const s of [-1, 1]) bt.add(at(box(.12, .4, .22, M(0x212121, { r: .6 })), -.9 + i * .45 + s * .08, .53, 0)); const coat = at(box(.36, .8, .12, M(0xffb300, { r: .7 })), -.9 + i * .45, 1.4, -.05); bt.add(coat); bt.add(at(box(.36, .05, .13, M(0xe0e0e0, { e: 0x666666 })), -.9 + i * .45, 1.25, .02)); }
    faceTo(bt, 5.0, -HD1 + .25, 5.0, 0); scene.add(bt); obj('boots', bt, [5.0, -3.6], '장화와 방화복'); col(4.3, -HD1 + .3, .35); col(5.7, -HD1 + .3, .35);
    for (const [x, z] of [[-6.6, 3.0], [6.6, 3.4]]) { let ex = MD('extinguisher'); if (!ex) { ex = new THREE.Group(); ex.add(at(cyl(.09, .09, .45, M(0xd32f2f, { r: .4 }), 14), 0, .23, 0)); ex.add(at(cyl(.03, .03, .08, M(0x222)), 0, .5, 0)); } ex.position.set(x, 0, z); scene.add(ex); }
    return { tk, gd2, lad, arm, ext, bucket, sirens, heads, kbDoor, key, rled, bub, kit, kit2 };
  },
  objects: {
    boots(a) { a.toast('꼬마 소방관용 장화와 방화복이에요. 헬멧도 썼으니 준비 완료!', 2000); },
    radio(a) {
      a.done('radio');
      a.look('📻 무전기', '<div class="paper">치지직… <i>“꼬마 소방관, 잘 내려왔구나! 불끈 대장이다. 창밖 <b>연기</b> 때문에 놀랐지? 하하, 그건 우리가 견학 온 친구들 주려고 굽는 <b>군고구마 연기</b>란다! 🍠<br>진짜 출동은 따로 있어. 훈련장 나무 꼭대기에 <b>아기 고양이 솜사탕</b>이 올라가서 못 내려와! 친구들이랑 나는 나무 아래에서 기다릴게.<br>① <b>호스 창고</b>에서 호스가 모두 몇 개인지 세어 소방차 물탱크를 채우고<br>② <b>열쇠함</b>에서 소방차 열쇠를 꺼내고<br>③ <b>사다리 조종판</b> 버튼을 차례로 눌러 사다리를 올리렴!”</i></div>', 'radio');
    },
    poster(a) { a.done('poster'); a.look('🔥 불이 나면 이렇게!', '<div class="paper">📞 <b>119</b>에 전화해요.<br>🧻 <b>젖은 수건</b>으로 코와 입을 막아요.<br>🐢 연기는 위로 올라가요. <b>몸을 낮추고</b> 기어서 나가요.<br>🚶 <b>엘리베이터</b>는 멈출 수 있어요. <b>계단</b>으로 내려가요!</div>', 'poster'); },
    hoses(a) {
      if (a.flag('hoses')) return a.toast('호스를 다 세어서 물탱크를 가득 채웠어요! 💧');
      a.lock({ type: 'number', title: '🧯 호스가 모두 몇 개?', intro: `<div class="paper">호스 창고의 호스를 모두 세어 소방차 물탱크 버튼에 넣어요.<br><svg viewBox="0 0 300 120" width="100%" style="max-width:340px">${[0, 1, 2, 3, 4].map(b => `<g transform="translate(${10 + b * 46},6)">${Array.from({ length: 10 }, (_, k) => `<ellipse cx="18" cy="${8 + k * 7}" rx="16" ry="4" fill="#fafafa" stroke="#9e9e9e"/>`).join('')}<rect x="2" y="36" width="32" height="8" fill="#d32f2f"/><text x="18" y="94" font-size="13" text-anchor="middle">10개</text></g>`).join('')}${[0, 1, 2, 3].map(k => `<ellipse cx="${250 + (k % 2) * 30}" cy="${40 + Math.floor(k / 2) * 30}" rx="13" ry="7" fill="#fafafa" stroke="#9e9e9e"/>`).join('')}</svg></div>`, placeholder: '모두 몇 개?', max: 3, answer: '54',
        wrong: v => { const s = String(v).trim(); return s === '9' ? '묶음 하나에 호스가 10개씩 있어요!' : s === '45' ? '10개씩 묶음이 5개, 낱개가 4개예요.' : s === '504' ? '쉰넷은 54라고 써요.' : s === '50' ? '낱개 4개도 잊지 마요!' : null; },
        ok: '콸콸콸! 물탱크가 가득 찼어요!', onSolve: () => { a.setFlag('hoses'); } });
    },
    keybox(a) {
      if (a.flag('keybox')) return a.toast('열쇠함은 비었어요.');
      a.lock({ type: 'quiz', title: '🔑 대장님 열쇠함', intro: '<div class="paper">열쇠함에 퀴즈가 붙어 있어요: <i>“불조심 퀴즈를 모두 맞히면 열려요!”</i></div>',
        qs: [['불이 나면 몇 번에 전화해요?', ['112', '119', '114'], 1], ['연기가 날 때는 어떻게 피해요?', ['똑바로 서서 뛰어요', '숨을 크게 들이마셔요', '젖은 수건으로 코와 입을 막고 낮은 자세로'], 2], ['건물에서 빠져나올 때는?', ['계단으로 내려가요', '엘리베이터를 타요', '침대 밑에 숨어요'], 0]],
        ok: '딸깍! 열쇠함이 열렸어요.', onSolve: () => { a.setFlag('keybox'); a.give('truckkey', '소방차에 꽂으면 시동이 걸려요.'); } });
    },
    truck(a, sel) {
      if (a.flag('exit')) return;
      if (!a.flag('hoses')) return a.toast('소방차 물탱크가 텅 비었어요! 무전기 말씀대로 호스부터 세어 봐요.', 2400);
      if (!a.flag('started')) {
        if (sel !== 'truckkey') return a.toast(a.has('truckkey') ? '🔑 소방차 열쇠를 골라 꽂아 봐요!' : '소방차 열쇠가 필요해요. 대장님 열쇠함을 찾아봐요!', 2400);
        a.take('truckkey'); a.setFlag('started'); a.toast('부르릉! 소방차 시동이 걸렸어요. 사다리 조종판이 켜졌어요!', 1800);
      }
      a.lock({ type: 'order', title: '🪜 사다리 조종판', intro: '<div class="paper">사다리를 안전하게 올리려면 버튼을 <b>작은 수부터</b> 차례로 눌러요.</div>', items: [38, 83, 58, 85, 53].map(n => ({ k: `${n}`, n: `${n}`, e: '🔴' })), order: ['38', '53', '58', '83', '85'],
        ok: '위이잉~ 사다리가 올라가요!', onSolve: () => { a.setFlag('exit'); a.done('truck'); setTimeout(() => a.look('🚒 출동!', '<div class="paper">삐뽀삐뽀! 차고 문이 드르르 올라가고, 소방차가 훈련장 나무 아래로 쑥 나가요. 사다리 끝 <b>노란 바구니</b>에 올라타자 사다리가 하늘 높이 쭉쭉~<br>나뭇가지 끝에서 떨고 있던 아기 고양이 <b>솜사탕</b>을 꼭 안았어요. “야옹!”</div>'), 7200); setTimeout(() => a.win(), 9800); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1);
    r.kbDoor.rotation.y = a.flag('keybox') ? Math.max(-1.7, r.kbDoor.rotation.y - dt * 1.5) : 0; r.key.visible = !a.flag('keybox');
    r.rled.material.emissive.set(a.flag('done:radio') ? 0x40ff70 : (Math.sin(tt * 5) > 0 ? 0xff1744 : 0x330000));
    r.bub.position.y = 7.0 + Math.sin(tt * 2) * .08;
    if (a.flag('started')) { const on = Math.sin(tt * 10) > 0; r.sirens[0].material.emissiveIntensity = on ? 2.5 : .2; r.sirens[1].material.emissiveIntensity = on ? .2 : 2.5; r.heads.forEach(h => { h.material.emissiveIntensity = 1.8; }); }
    if (a.flag('exit')) {
      r.ex = (r.ex || 0) + dt; const e = r.ex, sm = (t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
      r.gd2.position.y = 4.6 * sm(.2, 1.6);
      r.tk.position.z = -.9 + 10.9 * sm(1.4, 4.2);
      r.arm.rotation.x = -.3 * sm(4.2, 5.4); r.ext.position.z = 3.4 * sm(4.8, 6.0);
      r.kit.visible = e < 6.3; r.kit2.visible = e >= 6.3; r.bub.visible = e < 6.3;
      if (e > 6.6) { r.arm.rotation.x = -.3 + .15 * sm(6.6, 8.2); r.ext.position.z = 3.4 - 2.6 * sm(6.6, 8.2); }
      if (a.S && e < 3) { const S = a.S, ty = Math.atan2(-(2 - S.x), -(14 - S.z)); let d = ty - S.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); S.yaw += d * Math.min(1, dt * 3); S.pitch += (.12 - (S.pitch || 0)) * Math.min(1, dt * 3); }
    }
  },
};

export default {
  id: 'g1-fire-3d', title: '꼬마 소방관 출동', emoji: '🚒', subtitle: '1학년 · 수학 · 안전', grade: 1, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffca28', night: '#1a0806', panel: 'rgba(60,14,10,.92)', box1: '#b71c1c', box2: '#7f1010', line: 'rgba(255,202,40,.45)' },
  story: '<p>오늘은 소방서 견학 날! 2층 소방관 대기실을 구경하다가 폭신한 이층 침대에서 <b>깜빡 잠이 들었어요</b>. 눈을 떠 보니 친구들은 벌써 1층으로 내려갔대요!</p><p>계단 문은 청소 중이라 잠겨 있어요. 1층으로 내려가는 길은 반짝반짝 <b>소방관 기둥</b>뿐! 강아지 <b>점박이</b>가 꼬리를 흔들며 다가와요.</p><p>물건을 찾으면 소지품에서 <b>골라서</b> 써요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>사다리가 천천히 내려오자 나무 아래에서 친구들과 불끈 대장님이 박수를 쳐요. 👏 대장님이 아기 고양이 솜사탕을 받아 안고 말해요. <i>“오늘부터 너는 진짜 <b>꼬마 소방관</b>이다!”</i></p><p>그리고 모두 함께 김이 모락모락 나는 <b>군고구마</b>를 나눠 먹었어요. 아까 본 연기의 정체가 바로 이거였지요! 🍠🚒</p>',
  titles: ['🏆 최고의 꼬마 소방관', '🚒 용감한 꼬마 소방관', '🧯 씩씩한 소방관 친구', '🐶 점박이의 친구'],
  items: {
    helmet: { n: '꼬마 소방관 헬멧', e: '⛑️', d: '기둥을 타기 전에 꼭 써요!' },
    truckkey: { n: '소방차 열쇠', e: '🔑', d: '소방차에 꽂으면 시동이 걸려요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
