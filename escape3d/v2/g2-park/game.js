/* 2학년 「별빛 놀이공원의 생일 비밀」 — 방 2개, 자유롭게 오가는 구조
   거울의 집(보라빛 거울 미로) ↔ 별빛 광장(밤하늘 아래 넓은 놀이공원 광장). 관람차를 타고 꼭대기까지 올라가며 탈출
   교과: 여러 가지 도형(칠교판의 삼각형·사각형), 곱셈(몇씩 몇 묶음), 세 자리 수와 돈(동전으로 800원 만들기), 시각 읽기(몇 시 몇 분, 5분 단위), 거울에 비친 모습(왼쪽·오른쪽), 통합 ‘가족’ */

const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const clockSVG = (h, m, size = 110, title = '') => { const cx = 60, cy = 60; let s = `<svg viewBox="0 0 120 ${title ? 142 : 120}" width="${size}"><circle cx="60" cy="60" r="54" fill="#fffdf5" stroke="#7b3fbf" stroke-width="6"/>`; for (let i = 1; i <= 12; i++) { const an = i * Math.PI / 6; s += `<text x="${cx + Math.sin(an) * 40}" y="${cy - Math.cos(an) * 40 + 5}" font-size="13" text-anchor="middle" fill="#333">${i}</text>`; } for (let i = 0; i < 60; i++) if (i % 5) { const an = i * Math.PI / 30; s += `<circle cx="${cx + Math.sin(an) * 49}" cy="${cy - Math.cos(an) * 49}" r="1" fill="#999"/>`; } const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30; s += `<line x1="60" y1="60" x2="${cx + Math.sin(ha) * 26}" y2="${cy - Math.cos(ha) * 26}" stroke="#222" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="60" x2="${cx + Math.sin(ma) * 41}" y2="${cy - Math.cos(ma) * 41}" stroke="#e91e63" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#222"/>`; if (title) s += `<text x="60" y="136" font-size="15" text-anchor="middle" fill="#333">${title}</text>`; return s + '</svg>'; };
const drawClock = (g, cx, cy, r, h, m) => { g.fillStyle = '#fffdf5'; g.strokeStyle = '#7b3fbf'; g.lineWidth = r * .1; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.stroke(); for (let k = 1; k <= 12; k++) { const an = k * Math.PI / 6; TXT(g, `${k}`, cx + Math.sin(an) * r * .74, cy - Math.cos(an) * r * .74, r * .24, '#333'); } const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30; g.lineCap = 'round'; g.strokeStyle = '#222'; g.lineWidth = r * .11; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ha) * r * .48, cy - Math.cos(ha) * r * .48); g.stroke(); g.strokeStyle = '#e91e63'; g.lineWidth = r * .07; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ma) * r * .78, cy - Math.cos(ma) * r * .78); g.stroke(); };
const arrowPath = (g, cx, cy, s, dir, col) => { const ang = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 }[dir]; g.save(); g.translate(cx, cy); g.rotate(ang); g.fillStyle = col; g.beginPath(); g.moveTo(s * .5, 0); g.lineTo(0, -s * .42); g.lineTo(0, -s * .17); g.lineTo(-s * .5, -s * .17); g.lineTo(-s * .5, s * .17); g.lineTo(0, s * .17); g.lineTo(0, s * .42); g.closePath(); g.fill(); g.restore(); };

/* 출구 안내판: 진짜 화살표 (안내판에는 거울 글씨로 써 있음) */
const ARR = ['right', 'right', 'up', 'left'];
const drawSign = (g, w, h) => { g.fillStyle = '#fff6d6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7b3fbf'; g.lineWidth = w * .045; g.strokeRect(w * .04, w * .04, w - w * .08, h - w * .08); TXT(g, '출구 가는 길', w / 2, h * .13, w * .12, '#7b3fbf'); ARR.forEach((d, i) => { const y = h * (.32 + i * .17); g.fillStyle = '#ff4081'; g.beginPath(); g.arc(w * .27, y, w * .075, 0, 7); g.fill(); TXT(g, `${i + 1}`, w * .27, y + 1, w * .1, '#fff'); arrowPath(g, w * .64, y, w * .3, d, '#3949ab'); }); };
const ARE = { right: '➡️', left: '⬅️', up: '⬆️', down: '⬇️' };
const signHTML = flip => `<div style="display:inline-block;transform:${flip ? 'scaleX(-1)' : 'none'};background:#fff6d6;border:6px solid #7b3fbf;border-radius:10px;padding:8px 26px;font-size:22px;line-height:1.55;color:#7b3fbf"><b>출구 가는 길</b><br>${ARR.map((d, i) => `<span style="display:inline-block;width:28px;height:28px;border-radius:50%;background:#ff4081;color:#fff;text-align:center;line-height:28px;font-size:17px">${i + 1}</span> ${ARE[d]}`).join('<br>')}</div>`;
/* 칠교판 (0~4 정사각형). small1 조각이 포포가 가진 조각 */
const TAN = [['big1', [[0, 0], [4, 0], [2, 2]], '#ef5350'], ['big2', [[0, 0], [2, 2], [0, 4]], '#42a5f5'], ['sq', [[2, 2], [3, 1], [4, 2], [3, 3]], '#ffca28'], ['small1', [[3, 1], [4, 0], [4, 2]], '#ab47bc'], ['para', [[0, 4], [1, 3], [3, 3], [2, 4]], '#26a69a'], ['small2', [[1, 3], [2, 2], [3, 3]], '#ff7043'], ['mid', [[2, 4], [4, 2], [4, 4]], '#9ccc65']];
const drawTangram = (g, x0, y0, s, missing) => { TAN.forEach(([k, pts, col]) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo : g.moveTo).call(g, x0 + x * s, y0 + y * s)); g.closePath(); if (missing && k === 'small1') { g.fillStyle = 'rgba(20,10,40,.85)'; g.fill(); g.setLineDash([s * .12, s * .1]); g.strokeStyle = '#ffd54f'; g.lineWidth = s * .05; g.stroke(); g.setLineDash([]); } else { g.fillStyle = col; g.fill(); g.strokeStyle = '#fff8e1'; g.lineWidth = s * .06; g.stroke(); } }); };
const tanSVG = (missing) => `<svg viewBox="-4 -4 168 168" width="170">${TAN.map(([k, pts, col]) => `<polygon points="${pts.map(([x, y]) => `${x * 40},${y * 40}`).join(' ')}" fill="${missing && k === 'small1' ? '#2a1a40' : col}" stroke="${missing && k === 'small1' ? '#ffd54f' : '#fff'}" stroke-width="3" ${missing && k === 'small1' ? 'stroke-dasharray="6 5"' : ''}/>`).join('')}</svg>`;
/* 오늘의 기억 (관람차 문 질문의 답) */
const MEM = [['carousel', '회전목마', '🎠', 3, 25], ['mirror', '거울의 집', '🪞', 4, 50], ['cotton', '솜사탕', '🍭', 1, 40], ['bumper', '범퍼카', '🚗', 2, 5]];
function mirrorBase(g, w, h, tint = '#c9d8ff') {
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#eef3ff'); gr.addColorStop(.5, tint); gr.addColorStop(1, '#b7a8e8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { g.fillStyle = (i + j) % 2 ? 'rgba(60,30,110,.16)' : 'rgba(255,255,255,.12)'; g.fillRect(i * w / 6, h * .78 + j * h * .075, w / 6, h * .075); }
  g.strokeStyle = 'rgba(255,255,255,.55)'; for (const [x, lw] of [[.15, 10], [.25, 4], [.7, 14], [.82, 5]]) { g.lineWidth = lw; g.beginPath(); g.moveTo(w * x, 0); g.lineTo(w * x - w * .35, h); g.stroke(); }
}

/* ---------- 방 1 : 거울의 집 ---------- */
const HW0 = 5.5, HD0 = 3.5, H0 = 2.7, AX = -2.3, BX = 1.4;
const room1 = {
  id: 'mirror', name: '거울의 집', bounds: { type: 'rect', hw: HW0 - .5, hd: HD0 - .5 }, start: { x: -4.0, z: -2.1, yaw: 3.06 }, backStart: { x: 4.1, z: .4, yaw: Math.PI / 2 }, bg: 0x10061e, exposure: 1.25,
  models: ['bench'],
  decoys: ['funhouse'],
  sparkY: { bench: 1.4, funhouse: 2.3, sign: 2.35, mirror: 2.4, magic: 2.4, door: 2.45 },
  intro: '🪞 <b>거울의 집</b><br>어? 가족이 아무도 없어요! 사방이 거울이라 어디가 어딘지 모르겠어요. ‘별빛 놀이공원은 곧 문을 닫습니다.’ 방송이 들려요. 먼저 벤치에 두었던 <b>내 가방</b>부터 챙겨요.',
  hints: ['벤치 위 <b>내 가방</b>을 열어 봐요. 출구 <b>안내판</b>은 거울 글씨로 써 있어요. 맞은편 <b>큰 거울</b>에 비춰 보면 바르게 보여요.', '거울 속 안내판의 화살표 차례대로 <b>회전 거울 문</b>을 눌러요. <b>칠교 마법 거울</b>은 빠진 세모 조각을 끼워야 깨어나요(포포가 가지고 있어요). 칠교 조각 7개 중 변이 3개인 세모, 변이 4개인 네모를 세어요.', '회전 거울 문: <b>➡️ ➡️ ⬆️ ⬅️</b>. 마법 거울: <b>세모 5개 · 네모 2개</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj, MD } = c;
    const wallT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#3a1d6e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const x = rnd(0, w), y = rnd(0, h), r = rnd(3, 8); g.fillStyle = ['#ffd54f', '#f48fb1', '#80deea'][i % 3]; g.beginPath(); for (let k = 0; k < 10; k++) { const an = k * Math.PI / 5, rr = k % 2 ? r * .45 : r; g.lineTo(x + Math.sin(an) * rr, y - Math.cos(an) * rr); } g.fill(); } }, [4, 1]);
    const wallM = M(0xffffff, { map: wallT, r: .8 });
    // 바깥 벽 (동쪽 벽은 회전 거울 문 자리를 비움)
    scene.add(plane(c, HW0 * 2, H0, wallM, 0, H0 / 2, -HD0, 0)); scene.add(plane(c, HW0 * 2, H0, wallM, 0, H0 / 2, HD0, Math.PI)); scene.add(plane(c, HD0 * 2, H0, wallM, -HW0, H0 / 2, 0, Math.PI / 2));
    const DZ = .4, DW = 1.3, DH = 2.3;
    for (const [z0, z1] of [[-HD0, DZ - DW / 2], [DZ + DW / 2, HD0]]) scene.add(plane(c, z1 - z0, H0, wallM, HW0, H0 / 2, (z0 + z1) / 2, -Math.PI / 2));
    scene.add(plane(c, DW, H0 - DH, wallM, HW0, (H0 + DH) / 2, DZ, -Math.PI / 2));
    const outside = screen(c, 4, 3, 512, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a1050'); gr.addColorStop(.7, '#5b2a86'); gr.addColorStop(1, '#2a1a40'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = ['rgba(255,213,79,.8)', 'rgba(244,143,177,.8)', 'rgba(128,222,234,.8)'][i % 3]; g.beginPath(); g.arc(rnd(0, w), rnd(h * .2, h * .75), rnd(4, 14), 0, 7); g.fill(); } });
    outside.position.set(HW0 + .9, 1.4, DZ); outside.rotation.y = -Math.PI / 2; scene.add(outside);
    // 바닥: 체크무늬, 천장: 별
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW0 * 2, HD0 * 2), M(0xffffff, { r: .5, map: ctex(128, 128, (g, w, h) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#f3e5f5' : '#4a2380'; g.fillRect(i * 32, j * 32, 32, 32); } }, [6, 4]) })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(HW0 * 2, HD0 * 2), M(0xffffff, { map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#140a30'; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.4, 1)})`; g.beginPath(); g.arc(rnd(0, w), rnd(0, h), rnd(1, 2.6), 0, 7); g.fill(); } }, [3, 2]), e: 0x2a2050, ei: .5, r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H0; scene.add(ce);
    scene.add(new THREE.HemisphereLight(0xeadcff, 0x41295e, 1.0)); scene.add(new THREE.AmbientLight(0x5a4a78, .5));
    const lights = [];
    for (const [x, colr] of [[-3.9, 0xff8ad8], [-.45, 0x8ae8ff], [3.4, 0xd6a8ff]]) { const L = new THREE.PointLight(colr, 8, 9, 1.2); L.position.set(x, H0 - .35, 0); scene.add(L); lights.push(L); }
    // 거울 판 (재질 몇 가지)
    const mirT = ctex(256, 512, (g, w, h) => mirrorBase(g, w, h)); const mirT2 = ctex(256, 512, (g, w, h) => mirrorBase(g, w, h, '#f6c8ff'));
    const mirM = M(0xffffff, { map: mirT, r: .12, e: 0x2a2450, ei: .6 }), mirM2 = M(0xffffff, { map: mirT2, r: .12, e: 0x3a2450, ei: .6 });
    const trim = M(0xffd54f, { r: .35, e: 0x553300, ei: .4 });
    const neon = []; const neonTube = (x0, z0, x1, z1, colr) => { const m = M(colr, { e: colr, ei: 1.6 }); const len = Math.hypot(x1 - x0, z1 - z0); const t = at(cyl(.035, .035, len, m, 8), (x0 + x1) / 2, H0 - .12, (z0 + z1) / 2); t.rotation.z = Math.PI / 2; t.rotation.y = -Math.atan2(z1 - z0, x1 - x0); scene.add(t); neon.push(t); };
    // 칸막이 거울 벽 A(서쪽 칸 | 가운데 칸, 남쪽이 뚫림), B(가운데 칸 | 동쪽 칸, 북쪽이 뚫림)
    const partition = (x, z0, z1) => { const n = Math.round((z1 - z0) / 1.0); const pw = (z1 - z0) / n; for (let i = 0; i < n; i++) { const zc = z0 + pw * (i + .5); const p = at(box(.07, H0 - .25, pw - .04, i % 2 ? mirM2 : mirM), x, (H0 - .25) / 2 + .05, zc); p.rotation.y = (i % 2 ? .12 : -.12); scene.add(p); scene.add(at(box(.1, H0 - .2, .07, trim), x, (H0 - .2) / 2, z0 + pw * i)); } scene.add(at(box(.12, H0 - .2, .07, trim), x, (H0 - .2) / 2, z1)); scene.add(at(box(.14, .08, z1 - z0, trim), x, H0 - .2, (z0 + z1) / 2)); for (let z = z0 + .25; z <= z1 - .05; z += .5) col(x, z, .3); };
    partition(AX, -HD0, .6); partition(BX, -.6, HD0);
    neonTube(AX, -HD0, AX, .6, 0xff4fc3); neonTube(BX, -.6, BX, HD0, 0x4fe3ff); neonTube(-HW0 + .05, -HD0 + .1, -HW0 + .05, HD0 - .1, 0xffd54f); neonTube(HW0 - .05, -HD0 + .1, HW0 - .05, DZ - DW / 2 - .1, 0xb388ff);
    // 바깥 벽에도 장식 거울 몇 장
    for (const [x, z, ry] of [[-3.9, -HD0 + .03, 0], [3.0, -HD0 + .03, 0], [-1.25, HD0 - .03, Math.PI], [.6, HD0 - .03, Math.PI]]) { scene.add(plane(c, .9, 2.0, mirM2, x, 1.15, z, ry)); }
    // 내 가방이 놓인 벤치 (서쪽 칸, 남쪽 벽)
    let bn = MD('bench'); if (!bn) { bn = new THREE.Group(); const wd = M(0xa1887f, { r: .7 }); for (let i = 0; i < 3; i++) bn.add(at(box(1.6, .05, .12, wd), 0, .45, -.15 + i * .15)); for (let i = 0; i < 2; i++) bn.add(at(box(1.6, .1, .04, wd), 0, .7 + i * .18, -.25)); for (const s of [-1, 1]) { bn.add(at(box(.06, .45, .4, M(0x424242)), s * .7, .22, 0)); bn.add(at(box(.06, .5, .05, M(0x424242)), s * .7, .7, -.25)); } }
    const bg = new THREE.Group(); bg.add(bn); const bag = new THREE.Group(); bag.position.set(.3, .5, 0); bg.add(bag); bag.add(at(box(.42, .46, .22, M(0xffca28, { r: .6 })), 0, .23, 0)); bag.add(at(box(.3, .16, .05, M(0xffa000, { r: .6 })), 0, .16, .13)); const flap = at(box(.44, .18, .24, M(0xff8f00, { r: .6 })), 0, .42, .01); bag.add(flap); bag.add(at(sph(.05, M(0xffffff), 8), 0, .38, .13));
    faceTo(bg, -4.2, HD0 - .35, -4.2, 0); scene.add(bg); obj('bench', bg, [-4.2, 2.1], '내 가방'); col(-4.9, HD0 - .4, .35); col(-3.5, HD0 - .4, .35);
    // 볼록 오목 거울 (헛다리)
    const fh = new THREE.Group(); for (const [z, k] of [[-.55, 0], [.55, 1]]) { const fr = new THREE.Mesh(new THREE.TorusGeometry(.5, .06, 8, 24), trim); fr.scale.set(1, 2.0, 1); fr.position.set(z, 1.25, .02); fh.add(fr); const pl = screen(c, .95, 1.95, 128, 256, (g, w, h) => { mirrorBase(g, w, h, k ? '#ffd1ec' : '#c8f3ff'); g.fillStyle = 'rgba(90,40,140,.5)'; if (k) { g.beginPath(); g.ellipse(w / 2, h * .2, w * .14, h * .09, 0, 0, 7); g.fill(); g.fillRect(w * .44, h * .28, w * .12, h * .55); } else { g.beginPath(); g.ellipse(w / 2, h * .5, w * .38, h * .1, 0, 0, 7); g.fill(); g.fillRect(w * .2, h * .58, w * .6, h * .16); } }); pl.position.set(z, 1.25, 0); fh.add(pl); }
    faceTo(fh, -HW0 + .06, -1.0, 0, -1.0); scene.add(fh); obj('funhouse', fh, [-4.3, -1.0], '볼록·오목 거울');
    // 거울 글씨 안내판 (가운데 칸 남쪽 벽)
    const sg = new THREE.Group(); sg.add(at(box(.86, 1.1, .05, M(0x7b3fbf)), 0, 0, 0)); sg.add(at(screen(c, .78, 1.02, 300, 392, (g, w, h) => { g.translate(w, 0); g.scale(-1, 1); drawSign(g, w, h); }), 0, 0, .03));
    faceTo(sg, -.45, HD0 - .04, -.45, 0); sg.position.y = 1.5; scene.add(sg); obj('sign', sg, [-.45, 2.1], '출구 안내판');
    // 큰 거울 (가운데 칸 북쪽 벽): 안내판이 바르게 비침
    const bm = new THREE.Group(); bm.add(at(box(2.0, 2.45, .06, trim), 0, 0, 0)); const bmP = screen(c, 1.86, 2.3, 372, 460, (g, w, h) => { mirrorBase(g, w, h); g.save(); g.translate(w * .37, h * .3); drawSign(g, w * .26, h * .26); g.restore(); g.fillStyle = 'rgba(190,200,255,.22)'; g.fillRect(w * .37, h * .3, w * .26, h * .26); g.fillStyle = 'rgba(60,30,110,.35)'; g.beginPath(); g.ellipse(w * .5, h * .7, w * .08, h * .05, 0, 0, 7); g.fill(); g.fillRect(w * .45, h * .74, w * .1, h * .2); }); bmP.position.z = .035; bm.add(bmP);
    for (let i = 0; i < 9; i++) bm.add(at(sph(.05, M(0xfff59d, { e: 0xffee58, ei: 1.5 }), 8), -.9 + i * .225, 1.25, .04));
    faceTo(bm, -.45, -HD0 + .05, -.45, 0); bm.position.y = 1.35; scene.add(bm); obj('mirror', bm, [-.45, -2.1], '큰 거울');
    // 칠교 마법 거울 (동쪽 칸 남쪽 벽)
    const mg = new THREE.Group(); const ring = new THREE.Mesh(new THREE.TorusGeometry(.72, .09, 10, 40), M(0xffc107, { r: .3, e: 0x664400, ei: .5 })); ring.scale.y = 1.25; mg.add(ring);
    const texA = ctex(320, 400, (g, w, h) => { mirrorBase(g, w, h, '#e7d2ff'); g.fillStyle = 'rgba(30,10,60,.25)'; g.fillRect(w * .12, h * .2, w * .76, w * .76); drawTangram(g, w * .15, h * .2 + w * .03, w * .175, true); TXT(g, '조각을 끼워 줘', w / 2, h * .8, 26, '#5e35b1'); });
    const texB = ctex(320, 400, (g, w, h) => { mirrorBase(g, w, h, '#e7d2ff'); drawTangram(g, w * .15, h * .2 + w * .03, w * .175, false); TXT(g, '세모는? 네모는?', w / 2, h * .8, 26, '#5e35b1'); });
    const texC = ctex(320, 400, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w); gr.addColorStop(0, '#fff8e1'); gr.addColorStop(1, '#ce93d8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); MEM.forEach(([k, n, e, hh, mm], i) => { const cx = w * (.28 + (i % 2) * .44), cy = h * (.27 + Math.floor(i / 2) * .42); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(cx - w * .2, cy - h * .17, w * .4, h * .36); drawClock(g, cx, cy - 6, w * .12, hh, mm); TXT(g, n, cx, cy + h * .13, 24, '#4a148c'); }); });
    const mgP = new THREE.Mesh(new THREE.CircleGeometry(.7, 40), new THREE.MeshBasicMaterial({ map: texA })); mgP.scale.y = 1.25; mgP.position.z = .02; mg.add(mgP);
    for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + (i - 3) * .32; const st = at(new THREE.Mesh(new THREE.OctahedronGeometry(.07), M(0xfff59d, { e: 0xffd54f, ei: 1 })), Math.cos(an) * .92, -Math.sin(an) * 1.1 + .02, .05); mg.add(st); }
    mg.add(at(label(c, .9, .2, '✨ 칠교 마법 거울', '#4a148c', '#ffd54f', 40), 0, -1.08, .03));
    faceTo(mg, 3.3, HD0 - .06, 3.3, 0); mg.position.y = 1.45; scene.add(mg); obj('magic', mg, [3.3, 2.1], '칠교 마법 거울');
    // 회전 거울 문 (동쪽 벽)
    const dg = new THREE.Group(); const spin = new THREE.Group(); dg.add(spin); spin.add(at(box(DW - .08, DH - .08, .06, mirM), 0, DH / 2, 0)); spin.add(at(box(.05, DH - .1, .1, trim), 0, DH / 2, 0)); for (const s of [-1, 1]) dg.add(at(box(.1, DH + .1, .14, trim), s * (DW / 2 + .02), (DH + .1) / 2, 0)); dg.add(at(box(DW + .2, .1, .14, trim), 0, DH + .05, 0));
    dg.add(at(label(c, 1.0, .24, '출구 ➜ 광장', '#e91e63', '#fff', 44), 0, DH + .27, .05));
    faceTo(dg, HW0 - .05, DZ, 0, DZ); scene.add(dg); obj('door', dg, [4.3, DZ], '회전 거울 문');
    // 포포 포스터 (복선)
    const pp = screen(c, .7, .95, 210, 285, (g, w, h) => { g.fillStyle = '#fff3e0'; g.fillRect(0, 0, w, h); g.fillStyle = '#8d8d8d'; g.beginPath(); g.arc(w / 2, h * .42, w * .3, 0, 7); g.fill(); g.fillStyle = '#3e3e3e'; g.fillRect(w * .22, h * .37, w * .56, h * .08); g.fillStyle = '#fff'; for (const s of [-1, 1]) { g.beginPath(); g.arc(w / 2 + s * w * .11, h * .41, 9, 0, 7); g.fill(); } g.fillStyle = '#8d8d8d'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(w / 2 + s * w * .27, h * .2); g.lineTo(w / 2 + s * w * .1, h * .17); g.lineTo(w / 2 + s * w * .23, h * .32); g.fill(); } TXT(g, '너구리 포포', w / 2, h * .08, 26, '#e65100'); TXT(g, '말 대신 손짓으로!', w / 2, h * .83, 20, '#5d4037'); TXT(g, '같이 사진 찍어요', w / 2, h * .92, 18, '#5d4037'); });
    pp.position.set(2.2, 1.5, -HD0 + .04); scene.add(pp);
    return { spin, mgP, texA, texB, texC, ring, neon, lights, flap };
  },
  objects: {
    funhouse(a) { a.toast('볼록 거울에서는 키가 쭉~, 오목 거울에서는 땅딸막! 하하, 재밌지만 출구는 아니에요.', 2400); },
    bench(a) {
      if (a.flag('bench')) return a.toast('가방 속은 이제 비었어요. 지갑은 어디 갔지?');
      a.setFlag('bench'); a.give('photo', '아빠 손목의 파란 시계가 반짝여요.');
      a.look('🎒 내 가방', `<div class="paper">가방 속에 오늘 찍은 <b>가족 네컷 사진</b>이 들어 있어요.<br><div style="display:inline-grid;grid-template-columns:1fr 1fr;gap:6px;background:#222;padding:8px;border-radius:8px;font-size:30px;margin:6px 0">${['👨🏻⌚👧🏻👩🏻', '👧🏻🍭👶🏻', '👨🏻⌚🎠👧🏻', '👩🏻👧🏻👶🏻🚗'].map(x => `<span style="background:#fff;border-radius:4px;padding:6px 10px">${x}</span>`).join('')}</div><br>사진마다 <b>아빠 손목의 파란 시계</b>가 반짝여요. 그런데… <b>용돈 지갑</b>이 없어요! 회전목마 탈 때 떨어뜨렸나?</div>`, 'bench');
    },
    sign(a) { a.done('sign'); a.look('🪧 출구 안내판', `<div class="paper" style="text-align:center">${signHTML(true)}<br><br>어? 글씨가 <b>거꾸로</b> 써 있어요! 구급차 앞에 쓰인 글씨처럼 <b>거울 글씨</b>인가 봐요. 거울에 비춰 보면 바르게 보일 거예요.</div>`, 'sign'); },
    mirror(a) { a.done('mirror'); a.look('🪞 큰 거울', `<div class="paper" style="text-align:center">거울에 맞은편 안내판이 비쳐요. 이제 바르게 읽혀요!<br><br>${signHTML(false)}<br><br><small>거울 속에서는 왼쪽과 오른쪽이 서로 바뀌어 보여요. 위쪽 화살표는 그대로예요.</small></div>`, 'mirror'); },
    door(a) {
      if (a.flag('door')) { a.toast('회전 거울 문을 빙그르르~ 광장으로!', 1200); return setTimeout(() => a.goRoom(1), 500); }
      a.lock({ type: 'dir', title: '🔒 회전 거울 문', intro: '<div class="paper">문에 화살표 버튼 네 개가 있어요. <b>출구 안내판의 진짜 화살표</b>를 1번부터 차례대로 눌러요.</div>', answer: ARR,
        ok: '빙그르르! 거울 문이 돌아가요!', onSolve: () => { a.setFlag('door'); setTimeout(() => a.next(), 1700); } });
    },
    magic(a, sel) {
      if (a.flag('magic')) return a.look('✨ 칠교 마법 거울', memHTML(), 'magic');
      if (!a.flag('piecein')) {
        if (sel === 'piece') { a.take('piece'); a.setFlag('piecein'); a.toast('딸깍! 세모 조각이 쏙 들어갔어요. 거울이 반짝여요!', 1800); return magicLock(a); }
        a.done('magic0'); return a.look('✨ 칠교 마법 거울', `<div class="paper" style="text-align:center">금빛 테두리 거울 위에 <b>칠교판</b>이 그려져 있어요. 그런데 <b>세모 조각 하나</b>가 빠져 있어요!<br>${tanSVG(true)}<br><small>‘조각을 끼우면 오늘의 기억을 보여 줄게.’</small></div>`);
      }
      magicLock(a);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0);
    if (a.flag('door')) { r.dsp = (r.dsp || 0) + dt; r.spin.rotation.y = Math.PI * 4.5 * sm(r.dsp, 0, 1.6); }
    const want = a.flag('magic') ? r.texC : a.flag('piecein') ? r.texB : r.texA; if (r.mgP.material.map !== want) { r.mgP.material.map = want; r.mgP.material.needsUpdate = true; }
    r.ring.material.emissiveIntensity = a.flag('magic') ? 1.2 + Math.sin(tt * 4) * .5 : .5;
    r.neon.forEach((n, i) => { n.material.emissiveIntensity = 1.2 + Math.sin(tt * 2 + i * 1.7) * .6; });
    r.flap.rotation.x = a.flag('bench') ? -1.1 : 0; r.flap.position.z = a.flag('bench') ? -.12 : .01;
  },
};
function memHTML() { return `<div class="paper" style="text-align:center">마법 거울 속에 <b>오늘 하루</b>가 비쳐요!<br>${MEM.map(([k, n, e, h, m]) => `<div style="display:inline-block;margin:4px;background:#fff;border-radius:10px;padding:4px">${clockSVG(h, m, 96, `${e} ${n}`)}</div>`).join('')}<br><small>거울의 집 장면 구석에서 <b>포포</b>가 살금살금… 손목에서 <b>파란 시계</b>가 반짝!<br>거울이 속삭여요: <i>“관람차 문지기에게 오늘을 <b>일찍 한 일부터</b> 차례대로 들려주렴.”</i></small></div>`; }
function magicLock(a) {
  a.lock({ type: 'dial', title: '✨ 칠교 마법 거울의 수수께끼', intro: `<div class="paper" style="text-align:center"><i>“칠교 조각 일곱 개 가운데 <b>세모</b>(변이 3개)와 <b>네모</b>(변이 4개)는 각각 몇 개일까?”</i><br>${tanSVG(false)}</div>`, wheels: [['세모 3개', '세모 4개', '세모 5개', '세모 6개', '세모 7개'], ['네모 0개', '네모 1개', '네모 2개', '네모 3개']], answer: ['세모 5개', '네모 2개'],
    ok: '거울이 환하게 빛나요!', onSolve: () => { a.setFlag('magic'); a.done('magic'); setTimeout(() => a.look('✨ 칠교 마법 거울', memHTML(), 'magic'), 1300); } });
}

/* ---------- 방 2 : 별빛 광장 ---------- */
const WZ = -9.6, HY = 9.4, RR = 7.2, HANG = 1.1, NG = 12;
const room2 = {
  id: 'plaza', name: '별빛 광장', bounds: { type: 'rect', hw: 9.6, hd: 10 }, start: { x: -7.6, z: 3.2, yaw: -1.3 }, bg: 0x0b0820, exposure: 1.25,
  models: ['gumball', 'register', 'teddy'],
  decoys: ['popcorn'],
  sparkY: { popo: 2.7, lostbox: 1.9, booth: 2.9, gate: 2.6, popcorn: 2.6, carousel: 5.2, mapboard: 2.6, maingate: 3.4, mhouse: 2.8 },
  intro: '🎡 <b>별빛 광장</b><br>밖으로 나오니 밤하늘 아래 회전목마와 커다란 관람차가 반짝여요. 그런데 가족은 어디에도 없어요! 말을 못 하는 너구리 마스코트 <b>포포</b>가 손짓을 해요.',
  hints: ['말을 못 하는 <b>포포</b>에게 소지품에서 <b>가족 네컷 사진</b>을 골라 보여 줘요. 회전목마 옆 <b>분실물 상자</b> 비밀번호는 회전목마 말의 수예요(한 칸에 3마리씩, 6칸).', '<b>매표소</b>에서 지갑을 골라 동전을 딱 <b>800원</b>만큼 골라요. <b>관람차 문</b> 질문의 답은 거울의 집 <b>마법 거울</b>이 보여 준 시계예요. 짧은바늘이 두 숫자 사이에 있으면 작은 수가 ‘시’예요.', '분실물 상자 <b>18</b>. 동전 <b>500·100·100·50·50</b>원. 관람차 문: <b>솜사탕(1시 40분) → 범퍼카(2시 5분) → 회전목마(3시 25분) → 거울의 집(4시 50분)</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj, MD } = c;
    const W = new THREE.Group(); scene.add(W);
    const beam = (p1, p2, r, m) => { const a1 = new THREE.Vector3(...p1), a2 = new THREE.Vector3(...p2), d = a2.clone().sub(a1); const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 8), m); b.position.copy(a1).addScaledVector(d, .5); b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return b; };
    // 하늘 (W 밖: 관람차를 타고 올라가도 그대로)
    const sky = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, map: ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#050318'); gr.addColorStop(.42, '#1c1250'); gr.addColorStop(.5, '#4a2a7a'); gr.addColorStop(.52, '#2a1a40'); gr.addColorStop(1, '#0a0614'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.3, 1)})`; g.beginPath(); g.arc(rnd(0, w), rnd(0, h * .46), rnd(.5, 1.8), 0, 7); g.fill(); } for (let i = 0; i < 160; i++) { g.fillStyle = ['rgba(255,213,79,.9)', 'rgba(255,255,255,.8)', 'rgba(244,143,177,.8)'][i % 3]; g.fillRect(rnd(0, w), h * .485 + rnd(-6, 8), 2, 2); } }) }));
    scene.add(sky); const moon = at(sph(1.6, new THREE.MeshBasicMaterial({ color: 0xfff6d0 }), 20), -20, 26, 44); scene.add(moon);
    // 땅
    const out = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), M(0x1d3020, { r: 1 })); out.rotation.x = -Math.PI / 2; out.position.y = -.03; W.add(out);
    const pz = new THREE.Mesh(new THREE.PlaneGeometry(21, 22), M(0xffffff, { r: .85, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#7b6f8e'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = (y / 32 % 2) * 16; x < w + 32; x += 32) { g.fillStyle = `hsl(265,${12 + rnd(-4, 4)}%,${46 + rnd(-6, 6)}%)`; g.fillRect(x - 32 + 2, y + 2, 28, 28); } }, [7, 7]) })); pz.rotation.x = -Math.PI / 2; pz.position.set(0, 0, .3); W.add(pz);
    const ringF = new THREE.Mesh(new THREE.RingGeometry(3.6, 4.1, 48), M(0xffd54f, { r: .6, e: 0x553300, ei: .3 })); ringF.rotation.x = -Math.PI / 2; ringF.position.set(0, .01, 2); W.add(ringF);
    W.add(new THREE.HemisphereLight(0xb8b0ff, 0x302448, 1.0)); W.add(new THREE.AmbientLight(0x4a4068, .5));
    const PL = (x, y, z, colr, I, d = 14) => { const L = new THREE.PointLight(colr, I, d, 1.2); L.position.set(x, y, z); W.add(L); return L; };
    PL(0, 4.6, 2, 0xffd9a0, 11, 16); PL(-7.5, 3.6, -3, 0xffe2b0, 7); PL(7.5, 3.6, -1, 0xffe2b0, 7); PL(-6, 3.6, 7.5, 0xffe2b0, 7); PL(6, 3.6, 7.5, 0xffe2b0, 7); PL(0, 6, -8.4, 0xff9ee0, 9, 18);
    // 가로등 + 줄전구
    const posts = [[-8.2, -6.2], [8.2, -6.2], [-8.6, -.6], [8.6, 1.6], [-8.2, 8.8], [8.2, 8.8], [-2.4, 8.9], [2.6, -6.2]];
    const bulbs = [];
    posts.forEach(([x, z]) => { W.add(at(cyl(.07, .1, 3.6, M(0x37474f, { r: .5 }), 8), x, 1.8, z)); W.add(at(sph(.22, M(0xfff3c4, { e: 0xffe08a, ei: 1.6 }), 12), x, 3.7, z)); col(x, z, .2); });
    const ring8 = [[-8.2, -6.2], [-2.4, -6.6], [2.6, -6.2], [8.2, -6.2], [8.6, 1.6], [8.2, 8.8], [2.6, 9.2], [-2.4, 8.9], [-8.2, 8.8], [-8.6, -.6], [-8.2, -6.2]];
    for (let i = 0; i < ring8.length - 1; i++) { const [x0, z0] = ring8[i], [x1, z1] = ring8[i + 1]; for (let k = 1; k < 10; k++) { const u = k / 10, y = 3.5 - Math.sin(u * Math.PI) * .7; const b = at(sph(.07, M(0xffffff, { e: [0xff5fa2, 0xffd54f, 0x64e3ff, 0xb388ff][(i + k) % 4], ei: 1.8 }), 6), x0 + (x1 - x0) * u, y, z0 + (z1 - z0) * u); W.add(b); bulbs.push(b); } }
    // 울타리 (동·서·남) + 관람차 울타리(북)
    const fenceM = M(0xeeeeee, { r: .5 });
    const fence = (x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0), n = Math.round(len / .9); for (let i = 0; i <= n; i++) { const u = i / n; W.add(at(box(.08, 1.0, .08, fenceM), x0 + (x1 - x0) * u, .5, z0 + (z1 - z0) * u)); } for (const y of [.45, .85]) { const r = beam([x0, y, z0], [x1, y, z1], .03, fenceM); W.add(r); } };
    fence(10.4, -7.4, 10.4, 10.6); fence(-10.4, -7.4, -10.4, -1.2); fence(-10.4, 7.2, -10.4, 10.6); fence(-10.4, 10.6, -5.2, 10.6); fence(-1.8, 10.6, 10.4, 10.6);
    fence(-10.4, -7.4, -.9, -7.4); fence(.9, -7.4, 10.4, -7.4); for (let x = -9.4; x <= 9.41; x += .5) col(x, -7.4, .3);
    for (const [x, z, s] of [[-14, -14, 2.2], [14, -15, 2.6], [-15, 4, 2.4], [15, 8, 2], [-12, 15, 2.6], [12, 16, 2.4], [0, 18, 3], [-22, -4, 3], [22, 2, 3]]) { W.add(at(cyl(.2, .3, 2, M(0x4e342e), 8), x, 1, z)); W.add(at(sph(s, M(0x234d2c, { r: 1 }), 12), x, 2 + s * .8, z)); }
    // 멀리 보이는 롤러코스터
    const cm = M(0xff7043, { r: .5, e: 0x331100, ei: .4 }); let prev = null; for (let i = 0; i <= 40; i++) { const u = i / 40, x = -22 + u * 16, y = 2 + Math.abs(Math.sin(u * Math.PI * 2.2)) * 9 * (1 - u * .4), z = -20 + Math.sin(u * 5) * 3; if (prev) W.add(beam(prev, [x, y, z], .18, cm)); if (i % 4 === 0) W.add(beam([x, 0, z], [x, y, z], .1, M(0xb0bec5, { r: .6 }))); prev = [x, y, z]; }
    // 관람차
    const wh = new THREE.Group(); wh.position.set(0, HY, WZ); W.add(wh); const rim = new THREE.Group(); wh.add(rim);
    const steel = M(0xeceff1, { r: .4, m: .2 }); const rimBulbs = [], sp0 = [];
    for (const dz of [-.4, .4]) { const t = new THREE.Mesh(new THREE.TorusGeometry(RR, .09, 8, 72), steel); t.position.z = dz; rim.add(t); const t2 = new THREE.Mesh(new THREE.TorusGeometry(RR * .55, .05, 6, 48), steel); t2.position.z = dz; rim.add(t2); for (let i = 0; i < NG; i++) { const an = i * Math.PI * 2 / NG; const sp = beam([0, 0, dz], [Math.sin(an) * RR, -Math.cos(an) * RR, dz], .04, steel); rim.add(sp); if (!i) sp0.push(sp); } for (let i = 0; i < 36; i++) { const an = i * Math.PI * 2 / 36; const b = at(sph(.09, M(0xffffff, { e: [0xff4fc3, 0x4fe3ff, 0xffd54f][i % 3], ei: 2 }), 6), Math.sin(an) * RR, -Math.cos(an) * RR, dz * 1.3); rim.add(b); rimBulbs.push(b); } }
    wh.add(at(cyl(.5, .5, 1.6, M(0xb0bec5, { r: .4 }), 16), 0, 0, 0)); wh.children[wh.children.length - 1].rotation.x = Math.PI / 2; wh.add(at(new THREE.Mesh(new THREE.CircleGeometry(.48, 20), M(0xff4fc3, { e: 0xff4fc3, ei: 1.2 })), 0, 0, .81));
    for (const sx of [-1, 1]) for (const dz of [-1.3, 1.3]) W.add(beam([sx * 3.6, 0, WZ + dz], [0, HY, WZ + dz * .5], .16, M(0xcfd8dc, { r: .45 })));
    const gcols = [0xff5fa2, 0xffd54f, 0x64b5f6, 0x81c784, 0xba68c8, 0xff8a65];
    const gond = []; for (let i = 0; i < NG; i++) { const g = new THREE.Group(); const cm2 = M(gcols[i % 6], { r: .45 }); g.add(at(cyl(.75, .75, .55, cm2, 16), 0, -HANG - .3, 0)); g.add(at(cyl(.77, .77, .5, new THREE.MeshStandardMaterial({ color: 0x9fd8ff, transparent: true, opacity: .35, roughness: .1 }), 16), 0, -HANG + .22, 0)); g.add(at(new THREE.Mesh(new THREE.ConeGeometry(.85, .4, 16), cm2), 0, -HANG + .67, 0)); g.add(at(cyl(.03, .03, HANG - .45, steel, 6), 0, -(HANG - .45) / 2, 0)); for (let k = 0; k < 4; k++) { const an = k * Math.PI / 2 + .4; g.add(at(cyl(.025, .025, .5, cm2, 4), Math.cos(an) * .74, -HANG + .22, Math.sin(an) * .74)); } wh.add(g); gond.push(g); }
    const plat = at(box(3.2, .42, 2.6, M(0x7e57c2, { r: .6 })), 0, .21, WZ); W.add(plat); W.add(at(box(3.3, .05, 2.7, M(0xffd54f, { e: 0x443300, ei: .3 })), 0, .44, WZ));
    // 관람차 문 (북쪽 울타리 가운데)
    const gt = new THREE.Group(); gt.position.set(0, 0, -7.4); W.add(gt); const leaves = []; for (const s of [-1, 1]) { const lf = new THREE.Group(); lf.position.set(s * .9, 0, 0); gt.add(lf); for (let k = 0; k < 4; k++) lf.add(at(box(.05, 1.1, .05, M(0xffd54f, { r: .4 })), -s * (.1 + k * .23), .6, 0)); lf.add(at(box(.85, .06, .05, M(0xffd54f, { r: .4 })), -s * .45, 1.1, 0)); lf.add(at(box(.85, .06, .05, M(0xffd54f, { r: .4 })), -s * .45, .2, 0)); leaves.push(lf); }
    const arch = new THREE.Mesh(new THREE.TorusGeometry(1.0, .08, 8, 24, Math.PI), M(0xff4fc3, { e: 0xff4fc3, ei: 1 })); arch.position.y = 2.0; gt.add(arch); for (const s of [-1, 1]) gt.add(at(cyl(.08, .08, 2.0, M(0xff4fc3, { e: 0x660033, ei: .6 }), 8), s * 1.0, 1.0, 0));
    gt.add(at(label(c, 1.5, .32, '🎡 별빛 관람차', '#4a148c', '#ffd54f', 46), 0, 2.45, .05));
    const kiosk = new THREE.Group(); kiosk.position.set(1.55, 0, .35); gt.add(kiosk); kiosk.add(at(box(.5, 1.2, .35, M(0x5e35b1, { r: .5 })), 0, .6, 0)); kiosk.add(at(screen(c, .42, .5, 168, 200, (g, w, h) => { g.fillStyle = '#1a1040'; g.fillRect(0, 0, w, h); TXT(g, '생일 손님', w / 2, 30, 24, '#ffd54f'); TXT(g, '특별 탑승', w / 2, 62, 24, '#ffd54f'); g.fillStyle = '#ff4fc3'; g.fillRect(30, 95, w - 60, 14); TXT(g, '표를 넣어요', w / 2, 140, 20, '#fff'); TXT(g, '🎟️', w / 2, 175, 26, '#fff'); }), 0, .95, .18));
    obj('gate', gt, [0, -6.1], '관람차 문'); col(1.55, -7.05, .35);
    // 회전목마
    const cr = new THREE.Group(); cr.position.set(0, 0, 2); W.add(cr);
    cr.add(at(cyl(3.3, 3.4, .3, M(0x6a1b9a, { r: .5 }), 40), 0, .15, 0)); const rr = new THREE.Mesh(new THREE.TorusGeometry(3.35, .06, 6, 60), trimMat(M)); rr.rotation.x = Math.PI / 2; rr.position.y = .3; cr.add(rr);
    const rot = new THREE.Group(); cr.add(rot);
    rot.add(at(cyl(3.1, 3.1, .06, M(0xffffff, { r: .5, map: ctex(256, 256, (g, w, h) => { for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#f8bbd0' : '#fff8e1'; g.beginPath(); g.moveTo(w / 2, h / 2); g.arc(w / 2, h / 2, w / 2, i * Math.PI / 6, (i + 1) * Math.PI / 6); g.fill(); } }) }), 40), 0, .33, 0));
    rot.add(at(cyl(.55, .6, 3.0, M(0xffffff, { map: ctex(128, 256, (g, w, h) => mirrorBase(g, w, h, '#ffd1ec')), r: .2, e: 0x332244, ei: .5 }), 16), 0, 1.8, 0));
    const roofT = ctex(512, 128, (g, w, h) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#ff4f9a' : '#fff3c4'; g.fillRect(i * w / 16, 0, w / 16, h); } });
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.7, 1.5, 32, 1, true), M(0xffffff, { map: roofT, side: THREE.DoubleSide, r: .6 })); roof.position.y = 4.05; rot.add(roof); rot.add(at(cyl(3.7, 3.7, .35, M(0xffffff, { map: roofT, r: .6 }), 32, 1), 0, 3.15, 0));
    rot.add(at(sph(.22, M(0xffd54f, { e: 0x664400, ei: .8 }), 10), 0, 4.9, 0)); const flagP = at(cyl(.02, .02, .7, M(0x999999), 4), 0, 5.2, 0); rot.add(flagP); rot.add(at(box(.35, .2, .02, M(0xff4f9a)), .18, 5.42, 0));
    const roofBulbs = []; for (let i = 0; i < 32; i++) { const an = i * Math.PI * 2 / 32; const b = at(sph(.07, M(0xffffff, { e: 0xffe082, ei: 2 }), 6), Math.cos(an) * 3.72, 3.0, Math.sin(an) * 3.72); rot.add(b); roofBulbs.push(b); }
    const horses = []; const hcol = [0xffffff, 0xf8bbd0, 0xb3e5fc, 0xfff59d, 0xd1c4e9, 0xc8e6c9];
    for (let s = 0; s < 6; s++) for (let k = 0; k < 3; k++) { const an = s * Math.PI / 3 + k * .26 + .3, rad = 1.25 + k * .75; const hg = new THREE.Group(); hg.position.set(Math.cos(an) * rad, 0, Math.sin(an) * rad); hg.rotation.y = -an; rot.add(hg); hg.add(at(cyl(.025, .025, 2.85, M(0xffd54f, { r: .3, e: 0x443300, ei: .3 }), 6), 0, 1.75, 0)); const hb = new THREE.Group(); hg.add(hb); const hm = M(hcol[(s + k) % 6], { r: .5 }); const bd = at(sph(.2, hm, 12), 0, 1.15, 0); bd.scale.set(.8, .8, 1.6); hb.add(bd); const nk = at(cyl(.08, .11, .36, hm, 8), 0, 1.38, .26); nk.rotation.x = .6; hb.add(nk); const hd = at(box(.14, .14, .3, hm), 0, 1.55, .38); hb.add(hd); hb.add(at(box(.04, .22, .14, M(0xff4f9a)), 0, 1.6, .25)); for (const [x, z] of [[-.09, .2], [.09, .2], [-.09, -.2], [.09, -.2]]) { const lg = at(cyl(.035, .03, .38, hm, 6), x, .88, z); lg.rotation.x = z > 0 ? .5 : -.5; hb.add(lg); } hb.add(at(box(.24, .05, .26, M(0xd32f2f)), 0, 1.33, -.02)); hb.userData.ph = s * 1.1 + k * 2.1; horses.push(hb); }
    obj('carousel', cr, [-3.4, -1.0], '회전목마', 2.4); col(0, 2, 3.35);
    // 분실물 보관소 (회전목마 운영실)
    const lb = new THREE.Group(); lb.add(at(box(1.5, 2.2, 1.1, M(0xfff3e0, { r: .7 })), 0, 1.1, 0)); const awn = at(box(1.7, .08, .5, M(0xffffff, { map: ctex(128, 32, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ff4f9a' : '#fff'; g.fillRect(i * 16, 0, 16, h); } }) })), 0, 2.15, .75); awn.rotation.x = .35; lb.add(awn);
    lb.add(at(label(c, 1.3, .3, '회전목마 · 분실물 보관', '#6a1b9a', '#fff', 30), 0, 1.85, .56)); lb.add(at(box(.9, .6, .03, M(0x263238, { r: .2 })), 0, 1.25, .555)); lb.add(at(box(1.6, .08, .5, M(0x8d6e63)), 0, .95, .78));
    const lbox = new THREE.Group(); lbox.position.set(-.25, 1.0, .78); lb.add(lbox); lbox.add(at(box(.5, .34, .36, M(0x1e88e5, { r: .5 })), 0, .17, 0)); const lid = new THREE.Group(); lid.position.set(0, .34, -.18); lbox.add(lid); lid.add(at(box(.52, .06, .38, M(0x1565c0, { r: .5 })), 0, .03, .18)); lbox.add(at(label(c, .4, .1, '분실물 상자', '#fff', '#1565c0', 40), 0, .22, .185)); lbox.add(at(box(.14, .1, .02, M(0x111111)), .14, .1, .185));
    const purseM = at(box(.2, .12, .06, M(0xec407a, { r: .5 })), 0, .2, 0); lbox.add(purseM);
    let ted = MD('teddy'); if (!ted) { ted = new THREE.Group(); const tm = M(0xa1887f, { r: .9 }); ted.add(at(sph(.13, tm, 10), 0, .13, 0)); ted.add(at(sph(.1, tm, 10), 0, .32, 0)); for (const s of [-1, 1]) ted.add(at(sph(.04, tm, 6), s * .07, .41, 0)); } ted.position.set(.4, .99, .8); lb.add(ted);
    faceTo(lb, 4.6, 6.4, 1.2, 4.0); W.add(lb); obj('lostbox', lb, [3.7, 5.5], '분실물 상자'); col(4.6, 6.4, .9);
    // 매표소 (동쪽)
    const tb = new THREE.Group(); tb.add(at(box(1.8, 2.6, 2.2, M(0xffcc80, { r: .7 })), 0, 1.3, 0)); const tr = new THREE.Mesh(new THREE.ConeGeometry(1.75, .9, 4), M(0xd84315, { r: .6 })); tr.position.y = 3.05; tr.rotation.y = Math.PI / 4; tb.add(tr);
    tb.add(at(box(1.3, .9, .04, M(0x1a237e, { e: 0x0d1250, ei: .4 })), 0, 1.6, 1.11)); tb.add(at(box(1.4, .5, .04, M(0xeeeeee, { map: ctex(64, 32, (g, w, h) => { for (let y = 0; y < h; y += 6) { g.fillStyle = '#bdbdbd'; g.fillRect(0, y, w, 3); g.fillStyle = '#eeeeee'; g.fillRect(0, y + 3, w, 3); } }) })), 0, 1.92, 1.13));
    tb.add(at(label(c, 1.4, .3, '매표소', '#d84315', '#fff', 70), 0, 2.4, 1.13)); tb.add(at(box(1.6, .08, .4, M(0x6d4c41)), 0, 1.1, 1.3));
    tb.add(at(screen(c, .9, .62, 270, 186, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); TXT(g, '이용 요금', w / 2, 24, 24, '#d84315'); [['관람차', '800원'], ['회전목마', '500원'], ['범퍼카', '700원'], ['솜사탕', '300원']].forEach(([n, p], i) => { TXT(g, n, 40, 64 + i * 32, 22, '#333', 'left'); TXT(g, p, w - 40, 64 + i * 32, 22, '#333', 'right'); }); }), -1.4, 1.5, .95)); tb.children[tb.children.length - 1].rotation.y = .5;
    const tm = new THREE.Group(); tm.position.set(.6, 0, 1.55); tb.add(tm); tm.add(at(box(.5, 1.2, .4, M(0xe91e63, { r: .4 })), 0, .6, 0)); tm.add(at(box(.36, .26, .02, M(0x80deea, { e: 0x226677, ei: .7 })), 0, .95, .21)); tm.add(at(box(.18, .03, .02, M(0x111111)), 0, .7, .21)); tm.add(at(label(c, .4, .12, '발권기', '#fff', '#e91e63', 40), 0, 1.16, .21));
    let reg = MD('register'); if (reg) { reg.position.set(-.3, 1.14, 1.3); tb.add(reg); }
    faceTo(tb, 9.9, -2.8, 0, -2.8); W.add(tb); obj('booth', tb, [7.6, -2.5], '매표소'); col(9.9, -2.8, 1.2); col(9.9, -1.6, .5); col(8.4, -2.2, .35);
    // 팝콘 수레 (헛다리)
    const pc = new THREE.Group(); pc.add(at(box(1.2, .8, .7, M(0xffffff, { map: ctex(64, 32, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#e53935' : '#fff'; g.fillRect(i * 8, 0, 8, h); } }), r: .6 })), 0, .7, 0)); pc.add(at(box(1.1, .7, .6, new THREE.MeshStandardMaterial({ color: 0xbbe6ff, transparent: true, opacity: .3 })), 0, 1.45, 0)); for (let i = 0; i < 40; i++) pc.add(at(sph(.05, M(0xfff59d, { r: .9 }), 5), rnd(-.45, .45), 1.15 + rnd(0, .2), rnd(-.22, .22))); for (const s of [-1, 1]) { const wl = at(cyl(.25, .25, .06, M(0x333333), 14), s * .5, .25, .38); wl.rotation.x = Math.PI / 2; pc.add(wl); } pc.add(at(cyl(.03, .03, 1.2, M(0x999999), 4), 0, 2.2, 0)); pc.add(at(new THREE.Mesh(new THREE.ConeGeometry(1.0, .4, 12, 1, true), M(0xe53935, { side: THREE.DoubleSide })), 0, 2.85, 0)); pc.add(at(label(c, .8, .2, '팝콘', '#e53935', '#fff', 60), 0, 2.0, .31));
    pc.position.set(6.9, 0, 2.6); pc.rotation.y = -.6; W.add(pc); obj('popcorn', pc, [5.8, 3.4], '팝콘 수레'); col(6.9, 2.6, .8);
    let gb = MD('gumball'); if (!gb) { gb = new THREE.Group(); gb.add(at(cyl(.15, .2, .6, M(0xd32f2f), 10), 0, .3, 0)); gb.add(at(sph(.25, new THREE.MeshStandardMaterial({ color: 0xccf2ff, transparent: true, opacity: .5 }), 14), 0, .82, 0)); } gb.position.set(7.9, 0, 4.0); W.add(gb); col(7.9, 4.0, .35);
    // 공원 지도판
    const mp = new THREE.Group(); for (const s of [-1, 1]) mp.add(at(cyl(.05, .05, 2.2, M(0x5d4037), 6), s * .75, 1.1, 0)); mp.add(at(screen(c, 1.6, 1.1, 384, 264, (g, w, h) => { g.fillStyle = '#c5e1a5'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6a1b9a'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); TXT(g, '별빛 놀이공원 안내도', w / 2, 26, 24, '#4a148c'); g.fillStyle = '#b39ddb'; g.beginPath(); g.arc(w / 2, 80, 30, 0, 7); g.fill(); TXT(g, '관람차', w / 2, 80, 18, '#311b92'); g.fillStyle = '#f8bbd0'; g.beginPath(); g.arc(w / 2, 160, 34, 0, 7); g.fill(); TXT(g, '회전목마', w / 2, 160, 17, '#880e4f'); g.fillStyle = '#d1c4e9'; g.fillRect(14, 130, 70, 56); TXT(g, '거울의 집', 49, 158, 15, '#4a148c'); g.fillStyle = '#ffcc80'; g.fillRect(w - 80, 100, 66, 40); TXT(g, '매표소', w - 47, 120, 16, '#bf360c'); g.fillStyle = '#90caf9'; g.fillRect(w / 2 + 50, 190, 70, 30); TXT(g, '분실물', w / 2 + 85, 205, 15, '#0d47a1'); g.fillStyle = '#a5d6a7'; g.fillRect(70, h - 40, 90, 26); TXT(g, '정문', 115, h - 27, 16, '#1b5e20'); }), 0, 1.55, .03)); mp.add(at(box(1.7, 1.2, .04, M(0x5d4037)), 0, 1.55, 0));
    faceTo(mp, -5.4, -5.4, -1, -1); W.add(mp); obj('mapboard', mp, [-4.6, -4.5], '공원 안내도'); col(-4.87, -5.93, .25); col(-5.93, -4.87, .25);
    // 정문 (잠김)
    const mgt = new THREE.Group(); for (const s of [-1, 1]) mgt.add(at(box(.5, 3.4, .5, M(0x7e57c2, { r: .6 })), s * 1.8, 1.7, 0)); mgt.add(at(box(4.2, .7, .4, M(0x4a148c, { r: .5 })), 0, 3.6, 0)); mgt.add(at(label(c, 3.4, .45, '별빛 놀이공원', '#4a148c', '#ffd54f', 60), 0, 3.6, -.21)); mgt.children[mgt.children.length - 1].rotation.y = Math.PI; for (let i = 0; i < 12; i++) mgt.add(at(cyl(.035, .035, 2.4, M(0xb0bec5, { r: .4 }), 6), -1.45 + i * .265, 1.2, 0)); mgt.add(at(box(3.1, .08, .06, M(0xb0bec5)), 0, 2.3, 0)); mgt.add(at(box(.25, .3, .15, M(0xffb300, { r: .4 })), 0, 1.3, -.08));
    mgt.position.set(-3.5, 0, 10.6); W.add(mgt); obj('maingate', mgt, [-3.5, 9.3], '정문');
    // 거울의 집 건물 (서쪽)
    const mh = new THREE.Group(); mh.add(at(box(.6, 5.4, 8.4, M(0x5e35b1, { r: .6, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#5e35b1'; g.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { g.fillStyle = ['#ffd54f', '#f48fb1', '#80deea'][i % 3]; g.beginPath(); g.arc(rnd(0, w), rnd(0, h), rnd(3, 7), 0, 7); g.fill(); } }) })), 0, 2.7, 0));
    for (const z of [-2.8, -1.6, 1.6, 2.8]) mh.add(at(box(.05, 2.0, .9, M(0xffffff, { map: ctex(64, 128, (g, w, h) => mirrorBase(g, w, h)), e: 0x332255, ei: .6 })), .33, 1.5, z));
    mh.add(at(box(.08, 2.4, 1.5, M(0xffd54f, { e: 0x443300, ei: .5 })), .32, 1.2, 0)); mh.add(at(box(.06, 2.2, 1.26, M(0xffffff, { map: ctex(64, 128, (g, w, h) => mirrorBase(g, w, h, '#f6c8ff')), e: 0x332255, ei: .6 })), .37, 1.15, 0));
    const mhs = at(label(c, 3.4, .7, '🪞 거울의 집', '#ff4fc3', '#fff', 80), .34, 3.4, 0); mhs.rotation.y = Math.PI / 2; mh.add(mhs);
    mh.position.set(-10.7, 0, 3.0); W.add(mh); obj('mhouse', mh, [-9.0, 3.0], '거울의 집 입구');
    // 포포 (말 못 하는 너구리 마스코트)
    const po = new THREE.Group(); const fur = M(0x9e9e9e, { r: .9 }), dark = M(0x424242, { r: .9 }), cream = M(0xfff3e0, { r: .9 });
    const pb = at(sph(.42, fur, 16), 0, .95, 0); pb.scale.set(1, 1.15, .9); po.add(pb); po.add(at(cyl(.44, .43, .5, M(0xd84315, { r: .7 }), 16), 0, .98, 0)); po.add(at(sph(.2, cream, 10), 0, .8, .3));
    for (const s of [-1, 1]) { po.add(at(cyl(.12, .12, .45, dark, 8), s * .18, .25, 0)); po.add(at(box(.22, .12, .34, M(0xffffff, { r: .6 })), s * .18, .06, .05)); po.add(at(box(.23, .03, .1, M(0x1e88e5)), s * .18, .1, .2)); }
    const head = new THREE.Group(); head.position.y = 1.72; po.add(head); head.add(at(sph(.46, fur, 18), 0, 0, 0)); const mask = at(sph(.465, dark, 18), 0, .05, .02); mask.scale.set(1, .32, 1); head.add(mask); head.add(at(sph(.22, cream, 12), 0, -.12, .3));
    for (const s of [-1, 1]) { head.add(at(sph(.1, M(0xffffff), 10), s * .16, .06, .38)); head.add(at(sph(.05, M(0x111111), 8), s * .16, .06, .47)); const ear = new THREE.Mesh(new THREE.ConeGeometry(.14, .26, 8), fur); ear.position.set(s * .3, .4, 0); ear.rotation.z = -s * .35; head.add(ear); }
    head.add(at(sph(.07, M(0x111111), 8), 0, -.08, .52)); const smile = new THREE.Mesh(new THREE.TorusGeometry(.08, .015, 6, 12, Math.PI), M(0x5d4037)); smile.position.set(0, -.2, .49); smile.rotation.z = Math.PI; head.add(smile);
    for (let i = 0; i < 4; i++) { const tl = at(sph(.15 - i * .015, i % 2 ? dark : fur, 8), 0, .7 + i * .1, -.42 - i * .12); po.add(tl); }
    const arms = []; for (const s of [-1, 1]) { const ar = new THREE.Group(); ar.position.set(s * .44, 1.28, 0); po.add(ar); ar.add(at(cyl(.09, .08, .55, fur, 8), 0, -.27, 0)); ar.add(at(sph(.12, M(0xffffff, { r: .7 }), 10), 0, -.58, 0)); if (s < 0) ar.add(at(new THREE.Mesh(new THREE.TorusGeometry(.095, .03, 6, 14), M(0x1e88e5, { e: 0x0d47a1, ei: .6 })), 0, -.45, 0)), ar.children[ar.children.length - 1].rotation.x = Math.PI / 2; arms.push(ar); }
    const card = new THREE.Group(); card.position.set(.15, -.62, .12); arms[1].add(card); card.add(at(cyl(.015, .015, .5, M(0x8d6e63), 4), 0, .2, 0));
    const cardA = ctex(160, 120, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ff4fc3'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); TXT(g, '?', w / 2, h / 2 + 4, 80, '#ff4fc3'); });
    const cardB = ctex(160, 120, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ff4fc3'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.strokeStyle = '#7b3fbf'; g.lineWidth = 5; g.beginPath(); g.arc(w / 2, h / 2, 38, 0, 7); g.stroke(); for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + Math.cos(an) * 38, h / 2 + Math.sin(an) * 38); g.stroke(); g.fillStyle = '#ff4fc3'; g.beginPath(); g.arc(w / 2 + Math.cos(an) * 38, h / 2 + Math.sin(an) * 38, 7, 0, 7); g.fill(); } });
    const cardP = new THREE.Mesh(new THREE.PlaneGeometry(.42, .32), new THREE.MeshBasicMaterial({ map: cardA, side: THREE.DoubleSide })); cardP.position.y = .55; card.add(cardP);
    po.position.set(-6.9, 0, 1.0); po.rotation.y = -.5; W.add(po); obj('popo', po, [-7.6, 2.0], '너구리 포포');
    // 관람차에 탄 내 칸 (W 밖, 마지막에만 보임)
    const myG = new THREE.Group(); myG.position.set(0, 0, WZ); myG.visible = false; scene.add(myG); const pink = M(0xff5fa2, { r: .45 });
    myG.add(at(cyl(.8, .8, .06, pink, 20), 0, .52, 0)); myG.add(at(new THREE.Mesh(new THREE.ConeGeometry(.9, .45, 20, 1, true), M(0xff5fa2, { r: .45, side: THREE.DoubleSide })), 0, 2.45, 0)); myG.add(at(new THREE.Mesh(new THREE.TorusGeometry(.8, .035, 6, 30), M(0xffd54f)), 0, .86, 0)); myG.add(at(new THREE.Mesh(new THREE.TorusGeometry(.8, .03, 6, 30), M(0xffd54f)), 0, .7, 0)); myG.children[myG.children.length - 1].rotation.x = Math.PI / 2; myG.add(at(new THREE.Mesh(new THREE.TorusGeometry(.8, .03, 6, 30), pink), 0, .55, 0)); myG.children[myG.children.length - 1].rotation.x = Math.PI / 2; myG.add(at(new THREE.Mesh(new THREE.TorusGeometry(.8, .03, 6, 30), M(0xffd54f)), 0, 2.2, 0)); myG.children[myG.children.length - 1].rotation.x = Math.PI / 2; for (let k = 0; k < 6; k++) { const an = k * Math.PI / 3; myG.add(at(cyl(.025, .025, 1.35, pink, 4), Math.cos(an) * .79, 1.53, Math.sin(an) * .79)); }
    myG.children.forEach(ch => { if (ch.geometry && ch.geometry.type === 'TorusGeometry') ch.rotation.x = Math.PI / 2; });
    // 불꽃놀이 + 생일 축하 글씨 (W 밖)
    const fw = []; const fwCols = [0xff4fc3, 0xffd54f, 0x64e3ff, 0xb388ff, 0x69f0ae, 0xff8a65];
    for (let b = 0; b < 7; b++) { const n = 130, pos = new Float32Array(n * 3), dirs = []; for (let i = 0; i < n; i++) { const u = rnd(-1, 1), th = rnd(0, Math.PI * 2), s = Math.sqrt(1 - u * u); dirs.push([s * Math.cos(th), u, s * Math.sin(th)]); } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const pm = new THREE.PointsMaterial({ color: fwCols[b % 6], size: 1.1, transparent: true, opacity: 0, depthWrite: false }); const pts = new THREE.Points(geo, pm); pts.position.set([-9, 7, 0, -5, 10, 4, -12][b], [9, 12, 14, 16, 8, 11, 13][b], [26, 30, 34, 28, 32, 24, 31][b]); pts.visible = false; scene.add(pts); fw.push({ pts, dirs, t0: [0, .5, 1.1, 1.7, 2.2, 2.8, 3.3][b], pos }); }
    const hb = screen(c, 22, 4.4, 1024, 205, (g, w, h) => { g.clearRect(0, 0, w, h); g.font = '150px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = '#ff4fc3'; g.shadowBlur = 34; g.lineWidth = 14; g.strokeStyle = '#ff4fc3'; g.strokeText('생일 축하해!', w / 2, h / 2 + 6); g.shadowBlur = 0; g.fillStyle = '#fff59d'; g.fillText('생일 축하해!', w / 2, h / 2 + 6); }, { transparent: true, opacity: 0, depthWrite: false });
    hb.position.set(0, 8.0, 26); hb.rotation.y = Math.PI; hb.visible = false; scene.add(hb);
    return { W, rim, sp0, gond, rimBulbs, leaves, rot, horses, roofBulbs, bulbs, lid, purseM, po, arms, head, cardP, cardA, cardB, myG, fw, hb };
  },
  objects: {
    popcorn(a) { a.toast('고소한 팝콘 냄새… 하지만 팝콘 기계는 벌써 꺼졌어요.', 2000); },
    maingate(a) { a.done('maingate'); a.toast('정문은 벌써 굳게 잠겼어요. 우선 가족부터 찾아야 해요!', 2200); },
    mhouse(a) { a.done('mhouse'); a.toast('거울의 집으로 들어가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    mapboard(a) { a.done('mapboard'); a.look('🗺️ 별빛 놀이공원 안내도', '<div class="paper">🎡 <b>별빛 관람차</b>: 공원에서 가장 높은 곳! 꼭대기에서는 공원 전체가 다 보여요.<br>🎠 <b>회전목마</b>: 옆 운영실에 <b>분실물 보관함</b>이 있어요.<br>🎟️ <b>매표소</b>: 문 닫은 뒤에는 발권기를 이용해요.<br>🪞 <b>거울의 집</b>: 안쪽 깊은 곳에 <b>칠교 마법 거울</b>이 있대요.<br>🦝 <b>포포</b>는 말을 못 해요. 그림 카드와 손짓으로 이야기해요!</div>', 'mapboard'); },
    carousel(a) { a.done('carousel'); a.look('🎠 회전목마', '<div class="paper">반짝반짝 회전목마가 빙글빙글 돌아요. 그런데 음악이 갑자기 <b>♪ 생일 축하합니다 ♪</b>로 바뀌었어요! 누가 바꿨을까요?<br>말은 기둥마다 한 마리씩, <b>칸마다 3마리씩</b> 있어요.</div>', 'carousel'); },
    popo(a, sel) {
      if (a.flag('popo')) return a.toast('포포는 관람차 문 앞에서 두 팔을 흔들고 있어요. 🦝👋', 2000);
      if (sel === 'photo') {
        a.setFlag('popo'); a.done('popo'); a.take('photo'); a.give('piece', '칠교 마법 거울의 빈자리에 맞을 것 같아요.');
        return a.look('🦝 포포', '<div class="paper">사진을 보여 주자 포포가 <b>펄쩍!</b> 뛰어올라요. 사진 속 아빠를 한참 보더니 고개를 끄덕끄덕… 사진을 품에 꼭 안고는 돌려주지 않아요?! 대신 주머니에서 <b>보라색 세모 칠교 조각</b>을 꺼내 줘요.<br>포포가 그림 카드를 들어 보여요: <b>🪞 → ✨ → 🎡</b><br>그러고는 관람차 쪽으로 깡충깡충 뛰어가요. 어? 포포 손목에서 <b>파란 시계</b>가 반짝였어요!</div>');
      }
      a.done('popo0'); a.look('🦝 너구리 포포', '<div class="paper">포포는 말을 못 해요. 대신 <b>❓</b> 카드를 흔들며 손짓해요. 내가 무엇을 찾는지 <b>보여 달라는</b> 것 같아요.<br><small>소지품에서 물건을 골라 포포에게 보여 줘 볼까요?</small></div>');
    },
    lostbox(a) {
      if (a.flag('lostbox')) return a.toast('분실물 상자는 비었어요. 곰 인형은 다른 친구 거예요.');
      a.lock({ type: 'number', title: '🧸 분실물 상자', intro: `<div class="paper">상자에 쪽지가 붙어 있어요: <i>“비밀번호는 우리 회전목마의 <b>말이 모두 몇 마리</b>인지예요!”</i><br><svg viewBox="0 0 220 220" width="190">${Array.from({ length: 6 }, (_, s) => { const a0 = s * Math.PI / 3; return `<path d="M110 110 L${110 + Math.cos(a0) * 100} ${110 + Math.sin(a0) * 100} A100 100 0 0 1 ${110 + Math.cos(a0 + Math.PI / 3) * 100} ${110 + Math.sin(a0 + Math.PI / 3) * 100} Z" fill="${s % 2 ? '#f8bbd0' : '#fff8e1'}" stroke="#6a1b9a" stroke-width="2"/>` + [0, 1, 2].map(k => { const an = a0 + .3 + k * .26, rad = 34 + k * 24; return `<text x="${110 + Math.cos(an) * rad}" y="${110 + Math.sin(an) * rad + 6}" font-size="17" text-anchor="middle">🐴</text>`; }).join(''); }).join('')}<circle cx="110" cy="110" r="16" fill="#ce93d8"/></svg><br><small>위에서 내려다본 회전목마: 6칸, 칸마다 말 3마리</small></div>`, placeholder: '말은 모두 몇 마리?', max: 3, answer: '18',
        wrong: v => { const s = String(v).trim(); return s === '9' || s === '6' || s === '3' ? '칸마다 3마리씩, 모두 6칸이에요. 3씩 6번 뛰어 세어 봐요!' : s === '24' ? '칸마다 4마리가 아니라 3마리예요.' : s === '15' || s === '21' ? '3, 6, 9, 12, … 하나씩 짚으며 6칸을 다 세어 봐요.' : null; },
        ok: '딸깍! 분실물 상자가 열렸어요.', onSolve: () => { a.setFlag('lostbox'); a.give('purse', '동전이 들어 있어요. 500원 1개, 100원 2개, 50원 2개, 10원 2개.'); } });
    },
    booth(a, sel) {
      if (a.flag('booth')) return a.toast('관람차 표를 이미 뽑았어요. 🎟️');
      if (sel !== 'purse') return a.look('🎟️ 매표소', `<div class="paper">매표소 창문은 닫혔고, 앞에 <b>발권기</b>가 있어요.<br>‘관람차 표 <b>800원</b>. 동전을 딱 맞게 넣어 주세요. (거스름돈이 나오지 않아요)’<br>${a.has('purse') ? '<small>소지품에서 <b>용돈 지갑</b>을 골라 발권기를 눌러요.</small>' : '<small>앗, 지갑이 없어요! 어디서 잃어버렸을까요?</small>'}</div>`);
      a.lock({ type: 'pick', title: '🪙 관람차 표 800원', intro: '<div class="paper">지갑 속 동전 가운데 <b>딱 800원</b>이 되도록 동전을 골라요. 거스름돈은 나오지 않아요!</div>', items: [{ k: 'c500', n: '500원', e: '🟡' }, { k: 'c100a', n: '100원', e: '⚪' }, { k: 'c100b', n: '100원', e: '⚪' }, { k: 'c50a', n: '50원', e: '⚪' }, { k: 'c50b', n: '50원', e: '⚪' }, { k: 'c10a', n: '10원', e: '🟤' }, { k: 'c10b', n: '10원', e: '🟤' }], need: ['c500', 'c100a', 'c100b', 'c50a', 'c50b'],
        ok: '띠링! 관람차 표가 나왔어요.', onSolve: () => { a.setFlag('booth'); a.take('purse'); a.give('ticket', '‘생일 손님 특별 탑승’이라고 쓰여 있어요?!'); } });
    },
    gate(a, sel) {
      if (a.flag('ride')) return;
      if (!a.flag('ticketin')) {
        if (sel !== 'ticket') return a.toast(a.has('ticket') ? '🎟️ 관람차 표를 골라서 넣어요!' : '관람차를 타려면 표가 있어야 해요. 매표소 발권기를 찾아봐요.', 2400);
        a.take('ticket'); a.setFlag('ticketin'); a.toast('표를 쏙! 화면에 질문이 떠올라요.', 1400);
      }
      a.lock({ type: 'order', title: '🎡 생일 손님 특별 탑승', intro: '<div class="paper">화면에 글씨가 떠요: <i>“생일 주인공만 아는 질문! 오늘 우리 가족이 한 일을 <b>일찍 한 것부터</b> 차례대로 눌러 주세요.”</i></div>', items: MEM.map(([k, n, e]) => ({ k, n, e })), order: ['cotton', 'bumper', 'carousel', 'mirror'],
        ok: '딩동댕! 관람차 문이 열려요!', onSolve: () => { a.setFlag('ride'); a.done('gate'); setTimeout(() => a.look('🎡 관람차 출발!', '<div class="paper">분홍색 관람차에 올라타자 관람차가 천천히 돌기 시작해요. 회전목마도, 거울의 집도 점점 작아지고… 꼭대기에 다다른 순간!<br>펑! 펑펑! 밤하늘 가득 <b>‘생일 축하해!’</b> 불꽃이 피어올라요. 🎆<br>저 아래 광장에서 누군가 손을 흔들어요. 포포가… 너구리 머리를 벗고 있어요?!</div>'), 8200); setTimeout(() => a.win(), 11000); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1);
    r.rot.rotation.y = tt * .35; r.horses.forEach(h => { h.position.y = Math.sin(tt * 2.2 + h.userData.ph) * .12; });
    r.roofBulbs.forEach((b, i) => { b.material.emissiveIntensity = (Math.sin(tt * 4 + i) > 0) ? 2.2 : .6; });
    r.bulbs.forEach((b, i) => { b.material.emissiveIntensity = 1.2 + Math.sin(tt * 3 + i * .7) * .8; });
    r.rimBulbs.forEach((b, i) => { b.material.emissiveIntensity = (Math.floor(tt * 3) + i) % 3 === 0 ? 2.6 : .8; });
    r.lid.rotation.x = a.flag('lostbox') ? Math.max(-1.6, r.lid.rotation.x - dt * 2) : 0; r.purseM.visible = !a.flag('lostbox');
    // 포포: 손 흔들기, 사진을 보면 관람차 문 앞으로 이동
    r.arms[1].rotation.z = .4 + Math.sin(tt * 5) * .5; r.arms[0].rotation.z = -.2; r.head.rotation.z = Math.sin(tt * 1.6) * .08;
    if (r.cardP.material.map !== (a.flag('popo') ? r.cardB : r.cardA)) { r.cardP.material.map = a.flag('popo') ? r.cardB : r.cardA; r.cardP.material.needsUpdate = true; }
    if (a.flag('popo')) { r.pt = (r.pt || 0) + dt; const u = sm(r.pt, 1.2, 5.2); const x0 = -6.9, z0 = 1.0, x1 = -2.3, z1 = -5.9; r.po.position.x = x0 + (x1 - x0) * u; r.po.position.z = z0 + (z1 - z0) * u; r.po.position.y = r.pt < 1.2 ? Math.abs(Math.sin(r.pt * 8)) * .35 : u < 1 ? Math.abs(Math.sin(r.pt * 9)) * .12 : 0; r.po.rotation.y = u > 0 && u < 1 ? Math.atan2(x1 - x0, z1 - z0) : u >= 1 ? .5 : -.5; }
    // 관람차 (평소에는 멈춰 있음)
    let wr = 0;
    if (a.flag('ride')) {
      r.re = (r.re || 0) + dt; const e = r.re;
      r.leaves.forEach((lf, i) => { lf.rotation.y = (i ? -1 : 1) * 1.4 * sm(e, 0, .8); });
      if (e > 1.0) { r.myG.visible = true; r.gond[0].visible = false; r.sp0.forEach(sp => { sp.visible = false; }); if (a.S) { if (!r.tp) { r.tp = 1; a.S.yaw = Math.PI; a.S.pitch = .12; } a.S.x = 0; a.S.z = WZ; } }
      wr = Math.PI * sm(e, 1.4, 6.6);
      r.W.position.x = -RR * Math.sin(wr); r.W.position.y = -(RR - RR * Math.cos(wr));
      r.fw.forEach(f => { const t = (e - 5.4 - f.t0); const tl = ((t % 3.6) + 3.6) % 3.6; const on = t > 0; f.pts.visible = on; if (!on) return; const rad = 6.5 * (1 - Math.exp(-2.4 * tl)); for (let i = 0; i < f.dirs.length; i++) { const d = f.dirs[i]; f.pos[i * 3] = d[0] * rad; f.pos[i * 3 + 1] = d[1] * rad - tl * tl * .5; f.pos[i * 3 + 2] = d[2] * rad; } f.pts.geometry.attributes.position.needsUpdate = true; f.pts.material.opacity = Math.max(0, 1 - tl / 2.6); });
      r.hb.visible = e > 6.0; r.hb.material.opacity = Math.min(1, Math.max(0, (e - 6.0) / 1.2)) * (.85 + Math.sin(tt * 6) * .15);
    }
    r.rim.rotation.z = wr; r.gond.forEach((g, i) => { const an = i * Math.PI * 2 / NG + wr; g.position.set(Math.sin(an) * RR, -Math.cos(an) * RR, 0); });
  },
};
function trimMat(M) { return M(0xffd54f, { r: .35, e: 0x553300, ei: .4 }); }

export default {
  id: 'g2-park-3d', title: '별빛 놀이공원의 생일 비밀', emoji: '🎡', subtitle: '2학년 · 수학 · 가족', grade: 2, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffcf5c', night: '#140a2a', panel: 'rgba(36,18,70,.92)', box1: '#6a3fd0', box2: '#3d2192', line: 'rgba(255,207,92,.45)' },
  story: '<p>오늘은 내 <b>생일</b>! 가족과 함께 <b>별빛 놀이공원</b>에 놀러 왔어요. 그런데 <b>거울의 집</b>에서 길을 헤매다 보니… 가족이 아무도 안 보여요!</p><p>‘별빛 놀이공원은 곧 문을 닫습니다.’ 방송이 울리고 불빛이 하나둘 꺼져요. 밖에서는 말을 못 하는 너구리 마스코트 <b>포포</b>만 손을 흔들고 있어요.</p><p>거울의 집과 광장을 오가며 가족을 찾아요! 물건은 소지품에서 <b>골라서</b> 써요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>관람차가 꼭대기에 닿는 순간, 펑! 펑! 밤하늘에 <b>‘생일 축하해!’</b> 불꽃이 피어났어요. 🎆 바로 옆 칸에서 엄마와 동생이 손을 흔들어요. 가족이 사라진 건 <b>깜짝 생일 파티</b> 준비 때문이었어요! 회전목마 음악을 바꾼 것도, 관람차 문 질문을 만든 것도 모두 가족이었지요.</p><p>관람차에서 내리자 포포가 커다란 너구리 머리를 쑥 벗었어요. 그 안에는… 땀을 뻘뻘 흘리며 웃는 <b>아빠</b>! 손목에는 네컷 사진 속 그 <b>파란 시계</b>가 반짝였어요. “생일 축하해, 우리 꼬마 탐험가!” 🎂</p>',
  titles: ['🏆 놀이공원 최고 탐험가', '🎡 별빛 관람차 탐험가', '🎠 회전목마 친구', '🦝 포포의 친구'],
  items: {
    photo: { n: '가족 네컷 사진', e: '🖼️', d: '오늘 찍은 가족 사진. 아빠 손목의 <b>파란 시계</b>가 반짝여요.' },
    piece: { n: '세모 칠교 조각', e: '🔺', d: '포포가 준 보라색 세모 조각. 칠교 마법 거울의 빈자리에 맞을 것 같아요.' },
    purse: { n: '용돈 지갑', e: '👛', d: '500원 1개, 100원 2개, 50원 2개, 10원 2개가 들어 있어요.' },
    ticket: { n: '관람차 표', e: '🎟️', d: '‘생일 손님 특별 탑승’이라고 쓰여 있어요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
