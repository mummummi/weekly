/* 5학년 「공룡 박물관의 밤」 — 방 3개 (대전시실을 가운데 두고 오가는 구조)
   천장이 아득히 높은 대전시실(공룡 뼈·공룡 로봇 렉스·발코니) ↔ 생물 분류관(분류 열쇠·현미경·도망친 도마뱀) ↔ 공룡 모형 제작실(톱니 장치·피부판·잠든 경비원)
   교과: 약수와 배수(최소공배수·최대공약수), 다각형의 넓이(삼각형·평행사변형·사다리꼴·마름모), 생물 분류(분류 열쇠, 균류·원생생물·세균)
   메타: 세 방에서 모은 투명판 세 장을 겹쳐 나온 도형의 넓이로 렉스를 깨워요. */

/* ---------- 공통 도우미 ---------- */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size, fg); }) }));
const basic = (c, col, op = 1, add = false) => new c.THREE.MeshBasicMaterial({ color: col, transparent: op < 1 || add, opacity: op, depthWrite: !(op < 1 || add), blending: add ? c.THREE.AdditiveBlending : c.THREE.NormalBlending, side: c.THREE.DoubleSide });
const screen = (c, w, h, pw, ph, draw) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw) }));
function walls(c, hw, hd, h, tex, opts = {}) { const { THREE, scene, M } = c; for (const [x, z, ry, w] of [[0, -hd, 0, hw * 2], [0, hd, Math.PI, hw * 2], [-hw, 0, Math.PI / 2, hd * 2], [hw, 0, -Math.PI / 2, hd * 2]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { map: tex(w, h), r: opts.r ?? .85 })); m.position.set(x, h / 2, z); m.rotation.y = ry; scene.add(m); } }
const limbAt = (c, g, a, b, r1, r2, mat) => { const { THREE } = c; const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, A.distanceTo(B), 10), mat); m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.add(m); return m; };
function dblDoor(c, x, z, tx, tz, sign, signBg, signFg, tint) {
  const { THREE, M, box, at, faceTo, scene } = c; const g = new THREE.Group();
  g.add(at(box(2.6, 3.4, .2, M(0x3e2a1c, { r: .6 })), 0, 1.7, -.12)); const leaves = [];
  for (const s of [-1, 1]) { const hp = new THREE.Group(); hp.position.set(s * 1.1, 0, 0); const lf = at(box(1.08, 2.9, .08, M(tint, { r: .45, m: .2 })), -s * .54, 1.45, 0); hp.add(lf); hp.add(at(box(.8, 1.0, .02, M(0x9fc3d6, { r: .1, m: .3, t: true, op: .55 })), -s * .54, 2.0, .05)); hp.add(at(box(.05, .4, .06, M(0xd4af37, { m: .8, r: .25 })), -s * .12, 1.3, .07)); g.add(hp); leaves.push({ hp, s }); }
  g.add(at(label(c, 2.4, .42, sign, signBg, signFg, 40), 0, 3.75, -.02));
  faceTo(g, x, z, tx, tz); scene.add(g); return { g, leaves };
}

/* ---------- 메타 도형: 투명판 세 장 ---------- */
const HX = x => 25 + x * 24, HY = y => 205 - y * 22;
const P = pts => pts.map(([x, y]) => `${HX(x)},${HY(y)}`).join(' ');
function headSVG(only) {
  const show = k => !only || only.includes(k);
  let s = '<svg viewBox="0 0 300 220" width="100%" style="max-width:380px;background:#fdfcf7;border-radius:8px">';
  for (let x = 0; x <= 11; x++) s += `<line x1="${HX(x)}" x2="${HX(x)}" y1="${HY(9)}" y2="${HY(1)}" stroke="#e3e0d6"/>`;
  for (let y = 1; y <= 9; y++) s += `<line x1="${HX(0)}" x2="${HX(11)}" y1="${HY(y)}" y2="${HY(y)}" stroke="#e3e0d6"/>`;
  if (show('A')) s += `<polygon points="${P([[0, 4], [6, 4], [6, 8], [2, 8]])}" fill="rgba(76,175,80,.35)" stroke="#2e7d32" stroke-width="2.5"/><line x1="${HX(2)}" x2="${HX(2)}" y1="${HY(8)}" y2="${HY(4)}" stroke="#2e7d32" stroke-dasharray="4 3"/><text x="${HX(4)}" y="${HY(8.25)}" font-size="13" fill="#1b5e20" text-anchor="middle">4</text><text x="${HX(3)}" y="${HY(4.45)}" font-size="13" fill="#1b5e20" text-anchor="middle">6</text><text x="${HX(1.6)}" y="${HY(6)}" font-size="13" fill="#1b5e20" text-anchor="middle">4</text>`;
  if (show('B')) s += `<polygon points="${P([[6, 4], [10, 4], [6, 8]])}" fill="rgba(255,152,0,.35)" stroke="#e65100" stroke-width="2.5"/><text x="${HX(8)}" y="${HY(4.45)}" font-size="13" fill="#bf360c" text-anchor="middle">4</text><text x="${HX(6.35)}" y="${HY(5.4)}" font-size="13" fill="#bf360c">4</text>`;
  if (show('C')) s += `<polygon points="${P([[1, 4], [7, 4], [8, 2], [2, 2]])}" fill="rgba(33,150,243,.3)" stroke="#0d47a1" stroke-width="2.5"/><line x1="${HX(7)}" x2="${HX(7)}" y1="${HY(4)}" y2="${HY(2)}" stroke="#0d47a1" stroke-dasharray="4 3"/><text x="${HX(5)}" y="${HY(1.45)}" font-size="13" fill="#0d47a1" text-anchor="middle">6</text><text x="${HX(7.25)}" y="${HY(2.8)}" font-size="13" fill="#0d47a1">2</text>`;
  if (!only) s += `<circle cx="${HX(4)}" cy="${HY(6.6)}" r="6" fill="#333"/>`;
  return s + '</svg>';
}
const SHAPE = {
  t: '<svg viewBox="0 0 90 60" width="84"><polygon points="5,55 85,55 45,8" fill="#ffe0b2" stroke="#e65100" stroke-width="2"/><line x1="45" y1="8" x2="45" y2="55" stroke="#e65100" stroke-dasharray="3 3"/></svg>',
  p: '<svg viewBox="0 0 90 60" width="84"><polygon points="5,55 62,55 85,12 28,12" fill="#c8e6c9" stroke="#2e7d32" stroke-width="2"/><line x1="28" y1="12" x2="28" y2="55" stroke="#2e7d32" stroke-dasharray="3 3"/></svg>',
  z: '<svg viewBox="0 0 90 60" width="84"><polygon points="5,55 85,55 62,14 28,14" fill="#bbdefb" stroke="#0d47a1" stroke-width="2"/><line x1="28" y1="14" x2="28" y2="55" stroke="#0d47a1" stroke-dasharray="3 3"/></svg>',
  r: '<svg viewBox="0 0 90 60" width="84"><polygon points="45,3 85,30 45,57 5,30" fill="#f8bbd0" stroke="#ad1457" stroke-width="2"/><line x1="5" y1="30" x2="85" y2="30" stroke="#ad1457" stroke-dasharray="3 3"/><line x1="45" y1="3" x2="45" y2="57" stroke="#ad1457" stroke-dasharray="3 3"/></svg>',
  s: '<svg viewBox="0 0 90 60" width="84"><rect x="6" y="18" width="78" height="26" fill="#fff9c4" stroke="#f9a825" stroke-width="2"/></svg>',
};

/* ---------- 방 1 : 대전시실 (가운데, 천장이 아주 높음) ---------- */
const HW0 = 9, HD0 = 8, H0 = 9;
const room1 = {
  id: 'hall', name: '대전시실', bounds: { type: 'rect', hw: HW0 - .5, hd: HD0 - .5 }, start: { x: 3.2, z: 6.3, yaw: .65 }, backStart: { x: -7.0, z: -1.0, yaw: -Math.PI / 2 }, bg: 0x05060c, exposure: 1.3,
  models: [],
  decoys: ['shop', 'egg', 'skeleton'],
  intro: '🦖 <b>대전시실</b><br>천장이 아득히 높은 전시실. 달빛 아래 커다란 공룡 뼈가 서 있고, 북쪽에는 거대한 공룡 로봇 <b>렉스</b>가 잠들어 있어요. …크르르릉… 어디선가 울음소리가! 먼저 침낭 위 쪽지부터 읽어 봐요.',
  hints: ['침낭 위 <b>선생님 쪽지</b>와 <b>CCTV 화면</b>을 살펴봐요. <b>경비실 열쇠함</b> 비밀번호는 두 순찰 버튼이 다시 <b>동시에</b> 깜빡이는 시각이에요.', '<b>발자국 모형 받침대</b>의 깨알 글씨는 생물 분류관에서 얻는 <b>돋보기</b>로 읽어요. 투명판 세 장을 모두 모으면 소지품에서 차례로 눌러 겹친 뒤 <b>렉스 조종판</b>에 넣어요.', '열쇠함: 12와 18의 최소공배수 36 → 10시 36분 → <b>1036</b>. 받침대: 삼각형 (12×20÷2)×3 = 360, 사다리꼴 (20+30)×24÷2 = 600 → <b>960</b>. 렉스: 사다리꼴 20 + 삼각형 8 + 평행사변형 12 = <b>40</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    const marble = (w, h) => ctex(512, 512, (g, W, Hh) => { g.fillStyle = '#cbbfa6'; g.fillRect(0, 0, W, Hh); for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(120,100,80,${rnd(.05, .14)})`; g.lineWidth = rnd(1, 3); g.beginPath(); g.moveTo(rnd(0, W), rnd(0, Hh)); g.bezierCurveTo(rnd(0, W), rnd(0, Hh), rnd(0, W), rnd(0, Hh), rnd(0, W), rnd(0, Hh)); g.stroke(); } g.strokeStyle = 'rgba(90,75,60,.35)'; g.lineWidth = 3; for (let y = 0; y < Hh; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); for (let x = (y / 128 % 2) * 128; x < W; x += 256) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); } } }, [Math.max(1, Math.round(w / 4)), Math.max(1, Math.round(h / 4))]);
    walls(c, HW0, HD0, H0, marble);
    const tiles = ctex(256, 256, (g, w) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#5b5148' : '#d9cdb4'; g.fillRect(i * 128, j * 128, 128, 128); } g.strokeStyle = 'rgba(0,0,0,.25)'; g.strokeRect(0, 0, w, w); }, [9, 8]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW0 * 2, HD0 * 2), M(0xffffff, { map: tiles, r: .35, m: .1 })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    // 천장 + 큰 유리 천창 (달빛)
    const ceilM = M(0x2a2622, { r: .9, side: THREE.DoubleSide });
    for (const [x, z, w, d] of [[0, -5.5, 18, 5], [0, 5.5, 18, 5], [-6.5, 0, 5, 6], [6.5, 0, 5, 6]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), ceilM); p.rotation.x = Math.PI / 2; p.position.set(x, H0, z); scene.add(p); }
    for (let i = 0; i <= 4; i++) { scene.add(at(box(.12, .14, 6, M(0x1d1a17, { m: .6 })), -4 + i * 2, H0 - .05, 0)); } for (let j = 0; j <= 3; j++) scene.add(at(box(8, .14, .12, M(0x1d1a17, { m: .6 })), 0, H0 - .05, -3 + j * 2));
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), new THREE.MeshBasicMaterial({ map: ctex(512, 512, (g, w, h) => { const gr = g.createRadialGradient(w * .65, h * .35, 10, w / 2, h / 2, w * .7); gr.addColorStop(0, '#2a3f73'); gr.addColorStop(1, '#070b1c'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.3, 1)})`; g.fillRect(rnd(0, w), rnd(0, h), 2, 2); } }) })); sky.rotation.x = Math.PI / 2; sky.position.y = H0 + 2.5; scene.add(sky);
    scene.add(at(sph(.7, basic(c, 0xfff8e0), 20), 2.2, H0 + 2.3, -1.4)); scene.add(at(sph(1.4, basic(c, 0xbfd3ff, .18, true), 20), 2.2, H0 + 2.3, -1.4));
    // 벽 장식: 기둥, 띠, 현수막
    const pil = M(0xb8aa8e, { r: .7 });
    for (const x of [-7, -3.5, 3.5, 7]) { scene.add(at(box(.6, H0, .35, pil), x, H0 / 2, -HD0 + .18)); scene.add(at(box(.6, H0, .35, pil), x, H0 / 2, HD0 - .18)); }
    for (const z of [-6, -4.5, 3, 6]) { scene.add(at(box(.35, H0, .6, pil), -HW0 + .18, H0 / 2, z)); scene.add(at(box(.35, H0, .6, pil), HW0 - .18, H0 / 2, z)); }
    for (const [x, z, w, d] of [[0, -HD0 + .2, 18, .4], [0, HD0 - .2, 18, .4], [-HW0 + .2, 0, .4, 16], [HW0 - .2, 0, .4, 16]]) scene.add(at(box(w, .35, d, M(0x8d7b5e, { r: .6 })), x, 7.4, z));
    for (const s of [-1, 1]) { const bn = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 4.2), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .9, map: ctex(128, 384, (g, w, h) => { g.fillStyle = s < 0 ? '#7b1f1f' : '#1f4a7b'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2d98d'; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10); TXT(g, s < 0 ? '🦕' : '🦖', w / 2, 70, 60); ['공', '룡', '대', '탐', '험'].forEach((ch, i) => TXT(g, ch, w / 2, 140 + i * 48, 42, '#f2d98d')); }) })); bn.position.set(s * 5.8, 6.4, -2.2); scene.add(bn); scene.add(at(cyl(.02, .02, 2.2, M(0x333333), 4), s * 5.8, 7.9, -2.2)); }
    // 조명
    const hemi = new THREE.HemisphereLight(0xa8b4d8, 0x4a3c2e, 1.0); scene.add(hemi); scene.add(new THREE.AmbientLight(0x3a3640, .5));
    for (const [x, y, z, cl, it, ds] of [[-HW0 + .8, 3.8, -1, 0xffd9a0, 7, 7], [HW0 - .8, 3.8, -1, 0xffd9a0, 7, 7], [-6.6, 2.8, 5.6, 0xfff0c0, 5, 6], [0, 3.4, 4.9, 0xfff0d0, 6, 7], [5.0, 3.0, 6.4, 0xd8b0ff, 4, 6], [-5.6, 3.0, -3.2, 0xffe6c0, 4, 5], [-6.6, 3.0, 2.6, 0xc0d8ff, 3, 5]]) { const L = new THREE.PointLight(cl, it, ds, 1.3); L.position.set(x, y, z); scene.add(L); }
    const rexS = new THREE.SpotLight(0xffe4c4, 45, 16, .5, .55, 1.3); rexS.position.set(0, 7.6, -1.2); rexS.target.position.set(0, 2.6, -5.9); scene.add(rexS); scene.add(rexS.target);
    const moon = new THREE.DirectionalLight(0xb0c8ff, .85); moon.position.set(2, 14, 3); scene.add(moon);
    const spot = new THREE.SpotLight(0xffd9a0, 40, 22, .55, .6, 1.4); spot.position.set(0, H0 - .3, 4); spot.target.position.set(0, 2, .3); scene.add(spot); scene.add(spot.target);
    // 북쪽 2층 발코니 (비상문 → 옥상)
    scene.add(at(box(HW0 * 2, .3, 1.8, M(0x6d5a44, { r: .7 })), 0, 4.2, -HD0 + .9));
    for (let i = 0; i <= 18; i++) scene.add(at(box(.05, .9, .05, M(0xd4af37, { m: .8, r: .3 })), -HW0 + .3 + i * (HW0 * 2 - .6) / 18, 4.8, -HD0 + 1.75)); scene.add(at(box(HW0 * 2 - .4, .07, .07, M(0xd4af37, { m: .8, r: .3 })), 0, 5.25, -HD0 + 1.75));
    for (const x of [-7, -3.5, 3.5, 7]) { scene.add(at(cyl(.18, .2, 4.2, M(0xb8aa8e, { r: .7 }), 12), x, 2.1, -HD0 + 1.7)); col(x, -HD0 + 1.7, .3); }
    const exitD = new THREE.Group(); exitD.add(at(box(1.3, 2.2, .1, M(0x2e7d32, { r: .5 })), 0, 0, 0)); exitD.add(at(label(c, 1.4, .3, '🏃 비상문 → 옥상 천문대 🌠', '#1b5e20', '#e8f5e9', 26), 0, 1.35, .06)); exitD.position.set(4.8, 5.45, -HD0 + .06); scene.add(exitD);
    const exitL = new THREE.PointLight(0x40ff80, 2, 5, 1.6); exitL.position.set(4.8, 6.6, -HD0 + .5); scene.add(exitL);
    // 공룡 로봇 렉스 (북쪽, 발코니 아래)
    const rexT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#62713f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${rnd(30, 60)},${rnd(45, 70)},${rnd(20, 35)},${rnd(.35, .6)})`; g.beginPath(); g.ellipse(rnd(0, w), rnd(0, h), rnd(8, 22), rnd(6, 14), rnd(0, 3), 0, 7); g.fill(); } g.strokeStyle = 'rgba(25,30,15,.35)'; g.lineWidth = 1.5; for (let y = 0; y < h; y += 10) for (let x = (y / 10 % 2) * 6; x < w; x += 12) { g.beginPath(); g.arc(x, y, 6, 0, Math.PI); g.stroke(); } });
    const rexM = M(0xffffff, { map: rexT, r: .75 }), rexD = M(0x3f4730, { r: .8 });
    scene.add(at(box(4.6, .5, 3.2, M(0x3a3530, { r: .7 })), 0, .25, -5.9)); const rx = new THREE.Group(); rx.position.set(0, .5, -5.9); scene.add(rx);
    const body = at(sph(1, rexM, 24), 0, 2.8, 0); body.scale.set(1.1, 1.05, 1.8); body.rotation.x = -.25; rx.add(body);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(.85, 3.6, 18), rexM); tail.rotation.x = -Math.PI / 2 - .2; tail.position.set(0, 2.55, -2.9); rx.add(tail);
    for (const s of [-1, 1]) { const th = at(sph(.75, rexM, 16), s * .78, 2.3, -.1); th.scale.set(.7, 1.1, 1.1); rx.add(th); limbAt(c, rx, [s * .82, 1.8, -.05], [s * .85, .35, -.45], .3, .2, rexD); rx.add(at(box(.5, .22, 1.0, rexD), s * .85, .12, -.15)); for (const k of [-1, 0, 1]) { const cl = new THREE.Mesh(new THREE.ConeGeometry(.06, .25, 6), M(0xe8e0c8)); cl.rotation.x = Math.PI / 2; cl.position.set(s * .85 + k * .15, .1, .42); rx.add(cl); } limbAt(c, rx, [s * .5, 3.1, 1.3], [s * .6, 2.75, 1.6], .09, .07, rexD); }
    const neck = new THREE.Group(); neck.position.set(0, 3.55, 1.25); rx.add(neck); limbAt(c, neck, [0, -.2, -.3], [0, .3, .6], .6, .5, rexM);
    const head = new THREE.Group(); head.position.set(0, .45, .85); neck.add(head);
    const skull = at(sph(.6, rexM, 18), 0, .05, .2); skull.scale.set(.95, .85, 1.25); head.add(skull); head.add(at(box(.72, .42, 1.0, rexM), 0, -.08, .95));
    const jaw = new THREE.Group(); jaw.position.set(0, -.32, .3); head.add(jaw); jaw.add(at(box(.66, .18, 1.25, rexD), 0, -.05, .55));
    for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.ConeGeometry(.04, .14, 5), M(0xf5f0e0)); t.rotation.x = Math.PI; t.position.set(s * .3, -.33, .55 + i * .14); head.add(t); }
    const eyes = []; for (const s of [-1, 1]) { const e = at(sph(.085, M(0x220000, { e: 0xff2a00, ei: .4 }), 10), s * .38, .22, .55); head.add(e); eyes.push(e); head.add(at(box(.22, .07, .3, rexD), s * .36, .34, .55)); }
    const eyeL = new THREE.PointLight(0xff3010, 0, 6, 1.6); eyeL.position.set(0, .3, 1.2); head.add(eyeL);
    col(-1.2, -5.9, 1.1); col(1.2, -5.9, 1.1); col(0, -5.1, 1.0); col(0, -7.0, 1.0);
    for (let i = 0; i < 6; i++) { const x = -2.5 + i; scene.add(at(cyl(.04, .04, 1.0, M(0xd4af37, { m: .8, r: .3 }), 8), x, .5, -3.8)); scene.add(at(cyl(.12, .12, .05, M(0xd4af37, { m: .8 }), 12), x, .02, -3.8)); scene.add(at(sph(.06, M(0xd4af37, { m: .8 }), 8), x, 1.02, -3.8)); col(x, -3.8, .2); if (i < 5) { const rp = new THREE.Mesh(new THREE.TorusGeometry(.5, .025, 6, 12, Math.PI), M(0xb71c1c, { r: .6 })); rp.rotation.z = Math.PI; rp.position.set(x + .5, .95, -3.8); scene.add(rp); } }
    // 렉스 조종판
    const rp = new THREE.Group(); rp.add(at(cyl(.15, .25, 1.0, M(0x37474f, { m: .5 }), 12), 0, .5, 0)); const rt = new THREE.Group(); rt.position.set(0, 1.05, 0); rt.rotation.x = -.6; rp.add(rt); rt.add(at(box(.9, .6, .08, M(0x263238, { m: .5 })), 0, .2, 0));
    rt.add(at(screen(c, .8, .5, 400, 250, (g, w, h) => { g.fillStyle = '#0c1a10'; g.fillRect(0, 0, w, h); TXT(g, '🦖 렉스 깨우기', w / 2, 34, 34, '#a5ff9f'); TXT(g, '탐험 미션: 투명판 3장', w / 2, 92, 26, '#e8f5e9'); for (let i = 0; i < 3; i++) { g.strokeStyle = ['#66bb6a', '#ffa726', '#42a5f5'][i]; g.lineWidth = 4; g.strokeRect(60 + i * 100, 130, 80, 54); TXT(g, ['가', '나', '다'][i], 100 + i * 100, 157, 28, '#fff'); } TXT(g, '암호 □□', w / 2, 222, 28, '#ffcc80'); }), 0, .2, .045));
    faceTo(rp, 3.0, -3.3, 0, 0); scene.add(rp); obj('rex', rp, [2.5, -2.4], '렉스 조종판'); col(3.0, -3.3, .3);
    // 가운데: 목 긴 공룡 뼈
    scene.add(at(box(8.8, .45, 2.6, M(0x3a3530, { r: .7 })), 0, .22, .3)); for (let x = -4; x <= 4.01; x += 1.6) col(x, .3, 1.3);
    const boneM = M(0xe8dcc0, { r: .75 }); const sk = new THREE.Group(); scene.add(sk);
    const spine = new THREE.CatmullRomCurve3([[7.2, 2.6], [5.5, 3.1], [3.6, 3.7], [1.8, 4.0], [0, 4.0], [-2.0, 3.9], [-3.2, 4.4], [-4.3, 5.6], [-5.2, 6.8], [-5.8, 7.4]].map(([x, y]) => new THREE.Vector3(x, y, .3)));
    spine.getPoints(64).forEach((p, i) => { const t = i / 64, r = t < .45 ? .07 + t * .35 : t < .65 ? .23 : .23 - (t - .65) * .45; const v = at(sph(Math.max(.06, r), boneM, 8), p.x, p.y, p.z); v.scale.set(1.2, 1, 1); sk.add(v); if (t > .3 && t < .66 && i % 2 === 0) sk.add(at(box(.07, .45, .1, boneM), p.x, p.y + .32, p.z)); });
    for (let x = -1.8; x <= 2.01; x += .38) { const rg = new THREE.Group(); rg.position.set(x, 3.95, .3); rg.rotation.y = Math.PI / 2; const ri = new THREE.Mesh(new THREE.TorusGeometry(1.05 - Math.abs(x) * .12, .045, 6, 14, Math.PI), boneM); ri.rotation.x = Math.PI; rg.add(ri); sk.add(rg); }
    for (const [x, s] of [[-1.6, -1], [-1.6, 1], [1.9, -1], [1.9, 1]]) { limbAt(c, sk, [x, 3.5, .3 + s * .55], [x + .25, 1.95, .3 + s * .75], .16, .12, boneM); sk.add(at(sph(.17, boneM, 8), x + .25, 1.95, .3 + s * .75)); limbAt(c, sk, [x + .25, 1.95, .3 + s * .75], [x - .05, .48, .3 + s * .8], .13, .1, boneM); sk.add(at(box(.45, .1, .35, boneM), x, .5, .3 + s * .8)); }
    const skh = at(sph(.32, boneM, 10), -6.2, 7.45, .3); skh.scale.set(1.5, .8, .9); sk.add(skh); sk.add(at(sph(.06, M(0x111111), 6), -6.35, 7.55, .55));
    const plq = new THREE.Group(); plq.add(at(box(1.4, .8, .1, M(0x2a2622)), 0, .85, 0)); plq.add(at(screen(c, 1.3, .7, 320, 172, (g, w, h) => { g.fillStyle = '#3b2f22'; g.fillRect(0, 0, w, h); TXT(g, '🦕 목 긴 공룡 뼈 (복제품)', w / 2, 40, 26, '#f2d98d'); TXT(g, '몸길이 약 25m', w / 2, 92, 24, '#eee'); TXT(g, '목과 꼬리로 균형을 잡았어요', w / 2, 132, 20, '#ddd'); }), 0, .85, .06)); faceTo(plq, 0, 1.85, 0, 6); scene.add(plq); obj('skeleton', plq, [0, 2.9], '공룡 뼈 안내판');
    // 발자국 모자이크 + 받침대
    const mos = new THREE.Mesh(new THREE.CircleGeometry(1.8, 40), M(0xffffff, { r: .4, m: .2, map: ctex(512, 512, (g, w, h) => { g.fillStyle = '#2b2a33'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d4af37'; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 8, 0, 7); g.stroke(); g.fillStyle = '#c9a43a'; g.beginPath(); g.moveTo(170, 330); g.lineTo(342, 330); g.lineTo(312, 230); g.lineTo(200, 230); g.closePath(); g.fill(); for (const [x1, x2, tx, ty] of [[150, 215, 120, 110], [225, 290, 256, 80], [300, 365, 392, 110]]) { g.beginPath(); g.moveTo(x1, 225); g.lineTo(x2, 225); g.lineTo(tx, ty); g.closePath(); g.fill(); } g.fillStyle = '#e8d9a8'; g.font = '30px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('티라노사우루스 발자국', w / 2, 420); }) })); mos.rotation.x = -Math.PI / 2; mos.position.set(0, .012, 4.9); scene.add(mos);
    const lec = new THREE.Group(); lec.add(at(box(.18, 1.0, .18, M(0x5d4632, { r: .6 })), 0, .5, 0)); const lt = new THREE.Group(); lt.position.set(0, 1.05, 0); lt.rotation.x = .6; lec.add(lt); lt.add(at(box(.8, .06, .6, M(0x6d5236, { r: .5 })), 0, 0, 0)); lt.add(at(box(.55, .04, .38, M(0xa67c2e, { m: .7, r: .3 })), -.05, .05, -.02));
    lt.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.5, .32), new THREE.MeshBasicMaterial({ map: ctex(256, 164, (g, w, h) => { g.fillStyle = '#c9a43a'; g.fillRect(0, 0, w, h); g.fillStyle = '#5d4220'; g.beginPath(); g.moveTo(70, 140); g.lineTo(186, 140); g.lineTo(166, 86); g.lineTo(90, 86); g.closePath(); g.fill(); for (const [x1, x2, tx, ty] of [[60, 100, 40, 20], [108, 148, 128, 10], [156, 196, 216, 20]]) { g.beginPath(); g.moveTo(x1, 82); g.lineTo(x2, 82); g.lineTo(tx, ty); g.closePath(); g.fill(); } g.fillStyle = 'rgba(60,40,20,.8)'; for (let i = 0; i < 9; i++) g.fillRect(200 + (i % 3) * 14, 100 + Math.floor(i / 3) * 12, 10, 3); }) })), -.05, .075, -.02)); lt.children[lt.children.length - 1].rotation.x = -Math.PI / 2;
    const lDrawer = at(box(.6, .14, .4, M(0x5d4632)), 0, .62, .1); lec.add(lDrawer);
    faceTo(lec, -2.4, 5.6, 0, 4.9); scene.add(lec); obj('mosaic', lec, [-1.6, 4.7], '발자국 모형 받침대'); col(-2.4, 5.6, .3);
    // 침낭들 + 선생님 쪽지
    const bags = new THREE.Group(); [[0, 0, 0x1e88e5, .3], [1.1, .3, 0xe53935, .1], [-1.0, .5, 0x43a047, -.2], [.6, 1.4, 0xfdd835, .4], [-.4, -1.2, 0x8e24aa, -.1]].forEach(([x, z, cl, ry]) => { const b = new THREE.Group(); const cy = cyl(.32, .32, 1.6, M(cl, { r: .8 }), 14); cy.rotation.x = Math.PI / 2; cy.scale.set(1, 1, .55); cy.position.y = .2; b.add(cy); b.add(at(box(.6, .12, .35, M(0xffffff, { r: .9 })), 0, .22, .85)); b.position.set(x, 0, z); b.rotation.y = ry; bags.add(b); });
    const note = at(box(.25, .01, .18, M(0xfff59d, { e: 0x333300, ei: .2 })), .05, .43, -.4); bags.add(note); bags.add(at(cyl(.03, .03, .2, M(0xfdd835, { e: 0xffd54f, ei: .8 }), 8), .3, .45, -.3));
    bags.position.set(4.9, 0, 4.3); scene.add(bags); obj('bag', bags, [3.5, 5.85], '침낭과 쪽지'); col(4.9, 4.3, .7); col(5.9, 4.6, .5); col(3.9, 4.8, .45); col(5.5, 5.7, .45); col(4.5, 3.1, .45);
    // 경비실 (남서쪽)
    const gb = new THREE.Group(); gb.add(at(box(2.6, 1.05, .9, M(0x4e3b2c, { r: .6 })), 0, .53, 0)); gb.add(at(box(2.7, .06, 1.0, M(0x2d2218)), 0, 1.08, 0)); gb.add(at(box(2.6, 1.3, .04, M(0xbfe0ff, { t: true, op: .2, r: .05 })), 0, 1.75, -.3));
    gb.add(at(label(c, 1.2, .26, '👮 경비실', '#1c2833', '#ffe082', 30), 0, 2.6, -.3)); gb.add(at(box(.08, 1.4, .08, M(0x333)), -1.25, 1.75, -.3)); gb.add(at(box(.08, 1.4, .08, M(0x333)), 1.25, 1.75, -.3));
    const kbox = new THREE.Group(); kbox.position.set(.8, 1.1, .1); kbox.add(at(box(.5, .4, .3, M(0x8d6e63, { r: .5 })), 0, .2, 0)); kbox.add(at(box(.1, .14, .02, M(0x212121)), .1, .22, .16)); for (let i = 0; i < 4; i++) kbox.add(at(box(.05, .04, .02, M(0xbdbdbd)), -.15 + (i % 2) * .07, .27 - Math.floor(i / 2) * .07, .16)); gb.add(kbox);
    const cap = at(cyl(.2, .22, .1, M(0x1a237e), 14), -.6, 1.15, .1); gb.add(cap); gb.add(at(box(.45, .02, .3, M(0xffffff)), -.1, 1.12, .15));
    const radio = at(box(.1, .22, .06, M(0x212121)), .35, 1.22, .1); gb.add(radio);
    faceTo(gb, -6.9, 5.8, 0, 5.8); scene.add(gb); obj('guard', gb, [-5.3, 5.6], '경비실 열쇠함'); col(-6.9, 5.8, .5); col(-6.9, 5.0, .5); col(-6.9, 6.6, .5);
    // CCTV 화면
    const cv = new THREE.Group(); cv.add(at(box(.15, 1.4, .15, M(0x333)), 0, .7, 0));
    [['CAM 1 · 생물 분류관', (g, w, h) => { g.fillStyle = '#0d1f17'; g.fillRect(0, 0, w, h); g.fillStyle = '#1e3a2a'; g.fillRect(0, h * .65, w, h * .35); g.fillStyle = '#000'; g.beginPath(); g.ellipse(w * .55, h * .72, 40, 10, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(w * .62, h * .72); g.quadraticCurveTo(w * .8, h * .65, w * .9, h * .74); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); }], ['CAM 2 · 모형 제작실', (g, w, h) => { g.fillStyle = '#050505'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4caf50'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x < w; x += 6) g.lineTo(x, h * .6 + Math.sin(x * .15) * (x % 60 < 30 ? 22 : 6)); g.stroke(); TXT(g, '🎤 소리만 들림', w / 2, h * .25, 22, '#a5d6a7'); }], ['CAM 3 · 정문', (g, w, h) => { g.fillStyle = '#12161c'; g.fillRect(0, 0, w, h); g.fillStyle = '#2b3440'; g.fillRect(w * .3, h * .2, w * .4, h * .8); TXT(g, '🔒 잠김', w / 2, h * .55, 30, '#ef9a9a'); }]].forEach(([t, d], i) => { const sc = screen(c, .62, .42, 256, 174, (g, w, h) => { d(g, w, h); TXT(g, t, 8, 16, 16, '#cfd8dc', 'left'); }); sc.position.set(-.34 + (i % 2) * .68, 1.95 - Math.floor(i / 2) * .48, .05); cv.add(sc); cv.add(at(box(.66, .46, .06, M(0x1a1a1a)), -.34 + (i % 2) * .68, 1.95 - Math.floor(i / 2) * .48, 0)); });
    const cvL = new THREE.PointLight(0x60a0ff, 1.5, 4, 1.6); cvL.position.set(0, 1.8, .6); cv.add(cvL);
    faceTo(cv, -7.8, 3.3, 0, 3.0); scene.add(cv); obj('cctv', cv, [-6.2, 3.2], 'CCTV 화면'); col(-7.8, 3.3, .3);
    // 문: 서쪽 생물 분류관 / 동쪽 공룡 모형 제작실
    const wd = dblDoor(c, -HW0 + .08, -1.0, 0, -1.0, '🦋 생물 분류관', '#1b4332', '#d8f3dc', 0x3b5a3b); wd.g.add(at(box(.14, .22, .05, M(0x212121)), 1.5, 1.35, .02)); const wled = at(sph(.03, M(0xff3030, { e: 0xff3030, ei: 1.2 }), 6), 1.5, 1.5, .05); wd.g.add(wled); obj('westdoor', wd.g, [-7.3, -1.0], '생물 분류관 문', 2.0);
    const ed = dblDoor(c, HW0 - .08, -1.0, 0, -1.0, '🛠️ 공룡 모형 제작실', '#3e2723', '#ffe0b2', 0x5a4636); ed.g.add(at(cyl(.05, .05, .04, M(0xd4af37, { m: .8 }), 10), -.25, 1.3, .07)); ed.g.children[ed.g.children.length - 1].rotation.x = Math.PI / 2; obj('eastdoor', ed.g, [7.3, -1.0], '공룡 모형 제작실 문', 2.0);
    // 기념품 가게 셔터 (헛다리)
    const sh = new THREE.Group(); sh.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.6), M(0xffffff, { r: .6, map: ctex(128, 256, (g, w, h) => { g.fillStyle = '#9aa1a8'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 10) { g.fillStyle = '#7d848b'; g.fillRect(0, y, w, 3); } }) })), 0, 1.3, .02)); sh.add(at(label(c, 2.6, .4, '🎁 기념품 가게', '#4a148c', '#f3e5f5', 40), 0, 2.9, .03)); faceTo(sh, 5.0, HD0 - .05, 5.0, 0); scene.add(sh); obj('shop', sh, [5.0, 6.6], '기념품 가게');
    // 거대한 알 진열장 (헛다리)
    const eg = new THREE.Group(); eg.add(at(cyl(.7, .8, .8, M(0x2a2622), 20), 0, .4, 0)); const egg = at(sph(.45, M(0xd7ccc8, { r: .6 }), 20), 0, 1.35, 0); egg.scale.set(1, 1.35, 1); eg.add(egg); for (let i = 0; i < 12; i++) eg.add(at(sph(.04, M(0x8d6e63), 6), Math.cos(i) * .4, 1.2 + Math.sin(i * 2.3) * .4, Math.sin(i) * .4)); eg.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.68, .68, 1.6, 24, 1, true), M(0xcfe8ff, { t: true, op: .15, r: .05, side: THREE.DoubleSide })), 0, 1.6, 0)); eg.position.set(-5.6, 0, -4.0); scene.add(eg); obj('egg', eg, [-4.4, -3.0], '커다란 알 진열장'); col(-5.6, -4.0, .85);
    const dust = []; for (let i = 0; i < 160; i++) dust.push(rnd(-3, 3), rnd(1, 8.5), rnd(-2.5, 2.5)); const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dust, 3)); const dustP = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xcfe0ff, size: .035, transparent: true, opacity: .6, depthWrite: false })); scene.add(dustP);
    return { hemi, neck, jaw, eyes, eyeL, wd, ed, wled, lDrawer, note, dustP };
  },
  objects: {
    shop(a) { a.toast('셔터가 내려진 기념품 가게. 틈으로 공룡 인형들이 빤히 보고 있어요… 지금은 문을 닫았어요.', 2400); },
    egg(a) { a.toast('커다란 공룡 알 모형이에요. “만지지 마세요!” 안내판이 붙어 있어요.', 2200); },
    skeleton(a) { a.toast('목 긴 공룡 뼈 복제품이에요. 몸길이 약 25m! 꼬리 끝이 머리 위로 아득해요.', 2400); },
    bag(a) {
      a.done('bag');
      a.look('📝 침낭 위 선생님 쪽지', '<div class="paper"><i>“아무리 흔들어도 안 깨서 먼저 올라간다! 우리는 <b>옥상 천문대</b>에서 밤 12시 <b>유성우</b>를 볼 거야. 계단 셔터는 밤 11시에 잠기니, 늦으면 <b>2층 발코니 비상문</b>으로 오렴. 발코니엔 어떻게 가냐고? 공룡 로봇 <b>렉스</b>에게 부탁해 보렴. 😉<br>추신: 문 열쇠와 카드는 <b>경비실</b>에 있어. — 담임 선생님”</i><br><br>시계를 보니 밤 11시 40분. 그런데 경비 아저씨는 어디 가셨지…?</div>', 'bag');
    },
    cctv(a) {
      a.done('cctv');
      a.look('📺 CCTV 화면', '<div class="paper">① <b>생물 분류관</b>: 바닥을 스르륵 지나가는 작은 그림자… 꼬리가 길어요! 혹시 작은 공룡?!<br>② <b>모형 제작실</b>: 화면은 깜깜한데, “크르르릉…” 소리가 날 때마다 소리 막대가 출렁출렁. 화면 구석에 🎤 표시.<br>③ <b>정문</b>: 🔒 잠김</div>', 'cctv');
    },
    guard(a) {
      if (a.flag('guard')) return a.toast('열쇠함은 비었어요. 경비 아저씨 모자만 덩그러니…');
      a.lock({ type: 'number', title: '👮 경비실 열쇠함', intro: '<div class="paper">열쇠함에 붙은 경비 아저씨 메모:<br><i>“1층 순찰 버튼은 <b>12분마다</b>, 2층 순찰 버튼은 <b>18분마다</b> 깜빡인다. 오늘 밤 <b>10시 정각</b>에 두 버튼이 동시에 깜빡였지. 그다음에 <b>처음으로 또 동시에</b> 깜빡인 시각이 비밀번호! (예: 9시 5분 → 905)”</i></div>', placeholder: '네 자리', max: 4, answer: '1036',
        wrong: v => { const s = String(v).trim(); return s === '1006' ? '6은 12와 18의 최대공약수예요. 동시에 깜빡이려면 공배수!' : s === '1012' || s === '1018' ? '한 버튼만 깜빡였어요. 12와 18의 공배수를 찾아요.' : s === '1112' || s === '1072' ? '72분도 공배수지만 더 빠른 때가 있어요. 최소공배수!' : s === '1216' ? '216분은 너무 멀어요. 가장 작은 공배수!' : null; },
        ok: '딸깍! 열쇠함이 열렸어요.', onSolve: () => { a.setFlag('guard'); a.give('card', '생물 분류관 문 카드 리더에 대 봐요.'); } });
    },
    westdoor(a, sel) {
      if (a.flag('westdoor')) return a.goRoom(1);
      if (sel !== 'card') return a.toast(a.has('card') ? '💳 출입 카드를 골라 카드 리더에 대 봐요!' : '생물 분류관 문 옆 카드 리더에 빨간불. 출입 카드가 필요해요.', 2400);
      a.take('card'); a.setFlag('westdoor'); a.toast('삑! 문이 스르르 열려요.', 1400); setTimeout(() => a.goRoom(1), 900);
    },
    eastdoor(a, sel) {
      if (a.flag('eastdoor')) return a.goRoom(2);
      if (sel !== 'labkey') return a.toast(a.has('labkey') ? '🗝️ 제작실 열쇠를 골라 열쇠 구멍에 꽂아 봐요!' : '공룡 모형 제작실 문이 잠겼어요. 문틈으로 “드르렁… 크르릉…” 소리가 새어 나와요!', 2600);
      a.take('labkey'); a.setFlag('eastdoor'); a.toast('철컥! 제작실 문이 열려요.', 1400); setTimeout(() => a.goRoom(2), 900);
    },
    mosaic(a, sel) {
      if (a.flag('mosaic')) return a.toast('받침대 서랍은 비었어요. 발자국 모형만 반짝반짝.');
      if (!a.flag('mosaicread')) {
        if (sel !== 'magnifier') return a.toast(a.has('magnifier') ? '🔍 돋보기를 골라 받침대를 살펴봐요!' : '받침대 위 작은 발자국 모형 옆에 글씨가 있는데, 깨알처럼 작아서 하나도 안 보여요. 서랍도 잠겨 있어요.', 2600);
        a.setFlag('mosaicread');
      }
      a.lock({ type: 'number', title: '🔍 발자국 모형 받침대', intro: '<div class="paper">돋보기로 보니 깨알 글씨가 보여요!<br><i>“이 발자국 모형은 <b>발가락 삼각형 3개</b>(각각 밑변 12cm, 높이 20cm)와 <b>발바닥 사다리꼴</b>(윗변 20cm, 아랫변 30cm, 높이 24cm)으로 되어 있다. 서랍 비밀번호 = 모형 전체의 <b>넓이(cm²)</b>.”</i></div>', placeholder: '몇 cm²?', max: 4, answer: '960',
        wrong: v => { const s = String(v).trim(); return s === '1320' ? '삼각형 넓이는 (밑변 × 높이 ÷ 2)예요!' : s === '1560' || s === '1920' ? '사다리꼴과 삼각형 모두 ÷ 2를 잊지 마요.' : s === '600' ? '발바닥만 구했어요. 발가락 3개도 더해요!' : s === '840' ? '발가락은 3개예요.' : s === '720' ? '사다리꼴 넓이는 (윗변 + 아랫변) × 높이 ÷ 2!' : null; },
        ok: '스르륵, 받침대 서랍이 열렸어요!', onSolve: () => { a.setFlag('mosaic'); a.take('magnifier'); setTimeout(() => a.look('🗂️ 받침대 서랍 속', `<div class="paper">서랍 속에 <b>제작실 열쇠</b>와 투명판 한 장, 그리고 학예사님 쪽지가 있어요.<br><i>“내일 아침 탐험 미션용: 투명판 세 장(가·나·다)을 모아 겹치면 렉스가 깨어난다. — 학예사”</i>${headSVG(['A'])}<br>투명판 (가)에는 <b>사다리꼴</b>이 그려져 있어요.</div>`, 'sheetA'), 1300); setTimeout(() => { a.give('labkey', '공룡 모형 제작실 문 열쇠예요.'); a.give('sheetA', '사다리꼴이 그려진 투명판이에요.'); }, 1700); } });
    },
    rex(a, sel) {
      if (a.flag('exit')) return;
      if (!a.flag('sheetin')) {
        if (sel !== 'sheetABC') {
          if (!a.flag('rexseen')) { a.setFlag('rexseen'); return a.look('🦖 렉스 조종판', '<div class="paper">화면: <b>“탐험 미션 — 박물관에 숨은 투명판 세 장(가·나·다)을 모아 겹쳐 넣으면 렉스가 깨어나 2층 발코니까지 태워 줍니다.”</b><br>칸이 세 개 있어요. 렉스의 커다란 눈이 가끔 빨갛게 번쩍여요…</div>', 'rexpanel'); }
          return a.toast(a.has('sheetABC') ? '🦖 겹친 투명판을 골라 조종판 틈에 넣어 봐요!' : ['sheetA', 'sheetB', 'sheetC', 'sheetAB', 'sheetAC', 'sheetBC'].some(k => a.has(k)) ? '투명판 세 장을 모두 모아 소지품에서 차례로 눌러 겹쳐야 해요.' : '투명판 세 장이 필요해요. 박물관 곳곳을 찾아봐요.', 2600);
        }
        a.take('sheetABC'); a.setFlag('sheetin'); a.toast('투명판을 넣었어요. 화면에 암호 칸이 떠요!', 1600);
      }
      a.lock({ type: 'number', title: '🦖 렉스 깨우기', intro: `<div class="paper">화면: <b>“겹친 투명판에 나타난 렉스 머리 모양의 넓이(칸 수)를 넣으세요.”</b> 한 칸은 가로 1, 세로 1이에요.${headSVG()}</div>`, placeholder: '몇 칸?', max: 3, answer: '40',
        wrong: v => { const s = String(v).trim(); return s === '48' ? '삼각형 넓이는 ÷ 2를 해요!' : s === '60' ? '사다리꼴 넓이도 ÷ 2!' : s === '20' || s === '28' || s === '32' ? '세 도형의 넓이를 모두 더해요.' : s === '46' ? '평행사변형은 (밑변 × 높이)예요. 비스듬한 변이 아니라 높이!' : null; },
        ok: '삐빅! 렉스 전원이 켜졌어요!', onSolve: () => {
          a.setFlag('exit'); a.done('rex');
          setTimeout(() => a.look('🦖 렉스가 깨어났어요!', '<div class="paper">렉스의 눈이 환하게 빛나더니 <b>“크아아앙!”</b> 진짜 울음소리가 대전시실을 울려요. 그러고는 천천히 고개를 숙여 바닥에 턱을 내려놓았어요. 조심조심 렉스 머리에 올라타자… 위이잉~ 렉스가 고개를 번쩍 들어 <b>2층 발코니</b>에 내려 줘요!<br>제작실 쪽에서 “으앗! 뭐, 뭐야?!” 경비 아저씨가 깜짝 놀라 깨는 소리가 들려요. 😆</div>'), 2600);
          setTimeout(() => a.win(), 6200);
        } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0);
    const p = r.dustP.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * .03; if (y < 1) y = 8.5; p.setY(i, y); } p.needsUpdate = true;
    r.note.material.emissiveIntensity = a.flag('done:bag') ? 0 : .2 + Math.max(0, Math.sin(tt * 3)) * .5;
    r.wled.material.emissive.set(a.flag('westdoor') ? 0x4cff7a : 0xff3030);
    for (const d of [[r.wd, 'westdoor'], [r.ed, 'eastdoor']]) if (a.flag(d[1])) d[0].leaves.forEach(({ hp, s }) => { hp.rotation.y = s * Math.min(1.3, Math.abs(hp.rotation.y) + dt * 1.5); });
    if (a.flag('mosaic')) r.lDrawer.position.z = Math.min(.35, r.lDrawer.position.z + dt * .5);
    if (a.flag('exit')) {
      r.ex = (r.ex || 0) + dt; const e = r.ex;
      r.eyes.forEach(m => { m.material.emissiveIntensity = 2.5; }); r.eyeL.intensity = 6;
      const down = e < 1.2 ? 0 : e < 3.2 ? (e - 1.2) / 2 : e < 4.2 ? 1 : Math.max(0, 1 - (e - 4.2) / 1.6);
      r.neck.rotation.x = down * 1.05 - (e > 4.2 ? (1 - down) * .25 : 0); r.jaw.rotation.x = e < 1.2 ? Math.abs(Math.sin(e * 6)) * .5 : .08;
      return;
    }
    // 밤새 들리는 '공룡 울음소리' (사실은 경비 아저씨 코 고는 소리)
    r.gt = (r.gt || 0) + dt; const micOff = a.flag('micoff');
    const pulse = !micOff && (r.gt % 26) < 2.2 ? Math.sin((r.gt % 26) / 2.2 * Math.PI) : 0;
    r.eyes.forEach(m => { m.material.emissiveIntensity = .4 + pulse * 2; }); r.eyeL.intensity = pulse * 4; r.jaw.rotation.x = pulse * .25;
    if (!micOff && r.gt > 5 && !r.told) { r.told = true; a.toast('…크르르르릉… 쿵… 🦖 렉스 쪽에서 울음소리가 들려요! 눈이 빨갛게 번쩍!', 2600); }
    const gi = Math.floor(r.gt / 26); if (gi !== r.gi && gi >= 1 && !micOff) { r.gi = gi; a.toast('…크르르릉… 쿵…', 1600); }
  },
};

/* ---------- 방 2 : 생물 분류관 (길쭉한 초록 전시실) ---------- */
const HW1 = 4.1, HD1 = 8.0, H1 = 4.5;
const KEY_HTML = '<div style="font-size:14px;line-height:1.55;text-align:left">'
  + '<b>① 등뼈가 있나요?</b> 아니요 → 무척추동물(곤충·거미·지렁이…) / 예 → ②<br>'
  + '<b>② 몸이 털로 덮여 있고 새끼에게 젖을 먹이나요?</b> 예 → <b style="color:#c62828">포유류</b> / 아니요 → ③<br>'
  + '<b>③ 깃털이 있나요?</b> 예 → <b style="color:#ef6c00">조류</b> / 아니요 → ④<br>'
  + '<b>④ 평생 아가미로 숨 쉬고 지느러미가 있나요?</b> 예 → <b style="color:#1565c0">어류</b> / 아니요 → ⑤<br>'
  + '<b>⑤ 몸이 마른 비늘로 덮여 있고, 껍데기 있는 알을 땅에 낳나요?</b> 예 → <b style="color:#2e7d32">파충류</b> / 아니요(촉촉한 피부, 물속에 알) → <b style="color:#6a1b9a">양서류</b></div>';
const W4 = [['조류', '어류', '포유류', '파충류', '양서류'], ['포유류', '양서류', '조류', '어류', '파충류'], ['파충류', '조류', '어류', '양서류', '포유류'], ['양서류', '포유류', '어류', '조류', '파충류']];
const room2 = {
  id: 'bio', name: '생물 분류관', bounds: { type: 'rect', hw: HW1 - .5, hd: HD1 - .5 }, start: { x: 3.0, z: 0, yaw: Math.PI / 2 }, bg: 0x050a0a, exposure: 1.3,
  models: [],
  decoys: ['butterfly', 'plant'],
  intro: '🦋 <b>생물 분류관</b><br>초록빛 진열장이 길게 늘어선 전시실이에요. 바닥에 작은 발자국이 이어지고… 남쪽 끝 표본장 밑에서 무언가 반짝였어요!',
  hints: ['서쪽 벽 <b>분류 열쇠</b>의 질문을 차례로 따라가며 북쪽 <b>진열장</b> 동물들의 무리를 찾아요. 넷째 칸 ‘오늘 밤 도망친 동물’은 바닥의 <b>허물</b>과 <b>사육장 안내판</b>으로 알아내요.', '진열장을 맞히면 <b>현미경 진열장</b>이 열려요. 슬라이드를 균류·원생생물·세균으로 나눠요. 표본장 밑의 반짝이는 눈은 사육장 안내판에 적힌 <b>먹이</b>로 꾀어내요(먹이는 모형 제작실에 있어요).', '진열장: 박쥐 <b>포유류</b> · 펭귄 <b>조류</b> · 도롱뇽 <b>양서류</b> · 도망친 동물 <b>파충류</b>. 현미경: 버섯·곰팡이 → 균류, 짚신벌레·해캄 → 원생생물, 대장균·젖산균 → 세균. 밀웜 통을 골라 표본장 밑에 써요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    const leaf = () => ctex(256, 256, (g, w, h) => { g.fillStyle = '#3d7a6c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { g.save(); g.translate(rnd(0, w), rnd(0, h)); g.rotate(rnd(0, 6.28)); g.fillStyle = `rgba(120,190,150,${rnd(.06, .14)})`; g.beginPath(); g.ellipse(0, 0, rnd(10, 22), rnd(4, 8), 0, 0, 7); g.fill(); g.restore(); } }, [3, 1]);
    walls(c, HW1, HD1, H1, () => leaf());
    const wood = ctex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(25,${30 + rnd(-5, 5)}%,${18 + rnd(-3, 3)}%)`; g.fillRect(0, i * 32, w, 32); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, i * 32, w, 2); } }, [3, 6]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW1 * 2, HD1 * 2), M(0xffffff, { map: wood, r: .6 })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(HW1 * 2, HD1 * 2), M(0x101a18, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H1; scene.add(ce);
    for (const x of [-1.4, 1.4]) { scene.add(at(box(.08, .08, HD1 * 2 - .4, M(0x222)), x, H1 - .1, 0)); for (let z = -6; z <= 6; z += 3) { const tl = at(cyl(.07, .09, .25, M(0x333), 10), x, H1 - .3, z); scene.add(tl); } }
    scene.add(new THREE.HemisphereLight(0xd0f0e0, 0x30402a, 1.0)); scene.add(new THREE.AmbientLight(0x304a40, .5));
    for (const z of [-5, 0, 5]) { const L = new THREE.PointLight(0xfff0d0, 9, 9, 1.3); L.position.set(0, H1 - .4, z); scene.add(L); }
    scene.add(at(label(c, 3.0, .5, '🦋 생물 분류관 · 생물은 어떻게 나눌까?', '#0b2a22', '#c8f7dc', 30), 0, 3.7, HD1 - .05)); scene.children[scene.children.length - 1].rotation.y = Math.PI;
    // 대전시실로 가는 문 (동쪽)
    const bk = new THREE.Group(); bk.add(at(box(2.2, 3.0, .12, M(0x3b5a3b, { r: .5 })), 0, 1.5, 0)); bk.add(at(box(.05, 2.8, .02, M(0x111)), 0, 1.45, .07)); bk.add(at(label(c, 1.6, .3, '◀ 대전시실', '#3e2723', '#ffe0b2', 32), 0, 3.25, .05)); faceTo(bk, HW1 - .07, 0, 0, 0); scene.add(bk); obj('back', bk, [3.1, 0], '대전시실로');
    // 분류 열쇠 벽 (서쪽)
    const kw = new THREE.Group(); kw.add(at(box(3.4, 2.4, .08, M(0x0f2b24)), 0, 1.9, 0));
    kw.add(at(screen(c, 3.2, 2.2, 960, 660, (g, w, h) => { g.fillStyle = '#f4f1e6'; g.fillRect(0, 0, w, h); TXT(g, '🔑 분류 열쇠 — 동물 무리 찾기', w / 2, 44, 44, '#1b4332'); const box2 = (x, y, t, col2) => { g.fillStyle = col2 || '#fff'; g.strokeStyle = '#2d6a4f'; g.lineWidth = 3; g.fillRect(x - 150, y - 30, 300, 60); g.strokeRect(x - 150, y - 30, 300, 60); TXT(g, t, x, y, 24, '#1b1b1b'); }; box2(480, 120, '① 등뼈가 있나요?'); box2(200, 230, '무척추동물', '#e0e0e0'); box2(700, 230, '② 털 + 젖을 먹이나요?'); box2(480, 340, '포유류', '#ffcdd2'); box2(780, 340, '③ 깃털이 있나요?'); box2(560, 450, '조류', '#ffe0b2'); box2(800, 450, '④ 평생 아가미·지느러미?'); box2(520, 560, '어류', '#bbdefb'); box2(820, 560, '⑤ 마른 비늘 + 껍데기 알?'); g.strokeStyle = '#2d6a4f'; g.lineWidth = 3; for (const [x1, y1, x2, y2, t] of [[400, 150, 250, 200, '아니요'], [560, 150, 680, 200, '예'], [650, 260, 520, 310, '예'], [760, 260, 780, 310, '아니요'], [740, 370, 600, 420, '예'], [800, 370, 800, 420, '아니요'], [760, 480, 560, 530, '예'], [810, 480, 820, 530, '아니요']]) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); TXT(g, t, (x1 + x2) / 2 + 26, (y1 + y2) / 2, 18, '#2d6a4f'); } TXT(g, '예 → 파충류 🟢 / 아니요 → 양서류 🟣', 640, 630, 24, '#1b4332'); }), 0, 1.9, .05));
    faceTo(kw, -HW1 + .06, 0, 0, 0); scene.add(kw); obj('keywall', kw, [-2.4, 0], '분류 열쇠 벽', 2.2);
    // 알쏭달쏭 진열장 (북쪽)
    const cs = new THREE.Group(); cs.add(at(box(5.6, .9, .9, M(0x2b1d14, { r: .6 })), 0, .45, 0)); const glassM = M(0xcfeaff, { t: true, op: .16, r: .05 });
    const spec = [];
    for (let i = 0; i < 4; i++) { const x = -2.1 + i * 1.4; cs.add(at(box(1.2, .9, .75, glassM), x, 1.35, 0)); cs.add(at(box(1.2, .04, .75, M(0x3a2a1c)), x, .92, 0)); cs.add(at(box(1.1, .03, .6, M(0xffffff, { e: 0xe0fff0, ei: 1.4 })), x, 1.79, 0)); const lb = ['🦇 박쥐', '🐧 펭귄', '도롱뇽', '❓ 오늘 밤 도망친 동물'][i]; cs.add(at(label(c, 1.15, .2, lb, '#f4f1e6', '#1b4332', i === 3 ? 22 : 30), x, .7, .46)); const sp = new THREE.Group(); sp.position.set(x, 1.0, 0); cs.add(sp); spec.push(sp); }
    { const s = spec[0]; const bd = at(sph(.1, M(0x3e2723, { r: .9 }), 10), 0, .45, 0); bd.scale.set(1, 1.3, 1); s.add(bd); for (const k of [-1, 1]) { const wg = new THREE.Mesh(new THREE.CircleGeometry(.3, 3), M(0x4e342e, { side: THREE.DoubleSide, r: .9 })); wg.position.set(k * .25, .48, 0); wg.rotation.z = k > 0 ? 0 : Math.PI; s.add(wg); s.add(at(new THREE.Mesh(new THREE.ConeGeometry(.03, .08, 4), M(0x3e2723)), k * .05, .63, 0)); } s.add(at(cyl(.01, .01, .3, M(0x888), 4), 0, .15, 0)); }
    { const s = spec[1]; const bd = at(sph(.15, M(0x212121, { r: .6 }), 12), 0, .25, 0); bd.scale.set(1, 1.5, .9); s.add(bd); s.add(at(sph(.11, M(0xfafafa), 10), 0, .23, .06)); s.add(at(sph(.09, M(0x212121), 10), 0, .5, 0)); const bk2 = new THREE.Mesh(new THREE.ConeGeometry(.03, .1, 6), M(0xff9800)); bk2.rotation.x = Math.PI / 2; bk2.position.set(0, .5, .12); s.add(bk2); }
    { const s = spec[2]; const bd = at(sph(.1, M(0x212121, { r: .3 }), 10), 0, .08, 0); bd.scale.set(1, .5, 3); s.add(bd); for (let i = 0; i < 6; i++) s.add(at(sph(.03, M(0xffb300, { e: 0x5a3a00, ei: .3 }), 6), rnd(-.05, .05), .12, -.2 + i * .08)); s.add(at(sph(.07, M(0x212121, { r: .3 }), 8), 0, .08, .34)); }
    { const s = spec[3]; s.add(at(label(c, .5, .5, '?', '#1b4332', '#c8f7dc', 200), 0, .35, 0)); }
    const csL = new THREE.PointLight(0xe0fff0, 5, 5, 1.4); csL.position.set(0, 1.9, .5); cs.add(csL); faceTo(cs, 0, -HD1 + .6, 0, 0); scene.add(cs); obj('cases', cs, [0, -5.9], '알쏭달쏭 분류 진열장', 2.2); for (let x = -2.4; x <= 2.41; x += 1.2) col(x, -HD1 + .6, .5);
    // 현미경 진열장 (서쪽 북쪽)
    const mc = new THREE.Group(); mc.add(at(box(1.4, .9, .7, M(0x2b1d14)), 0, .45, 0)); mc.add(at(box(1.4, 1.2, .04, M(0x2b1d14)), 0, 1.5, -.33));
    const mic = new THREE.Group(); mic.position.set(-.25, .9, 0); mic.add(at(box(.3, .05, .25, M(0x263238)), 0, .03, 0)); mic.add(at(box(.06, .45, .08, M(0xeceff1, { m: .3 })), 0, .27, -.08)); const tube = cyl(.04, .05, .3, M(0x37474f, { m: .5 }), 10); tube.position.set(0, .45, .02); tube.rotation.x = .4; mic.add(tube); mic.add(at(box(.18, .02, .14, M(0x111)), 0, .15, .02)); mc.add(mic);
    for (let i = 0; i < 6; i++) mc.add(at(box(.18, .01, .06, M([0xa1887f, 0x9ccc65, 0x81d4fa, 0x66bb6a, 0xf48fb1, 0xfff59d][i], { t: true, op: .8 })), .25 + (i % 3) * .2, .92, -.1 + Math.floor(i / 3) * .12));
    const mdoor = new THREE.Group(); mdoor.position.set(-.7, .9, .35); mdoor.add(at(box(1.4, 1.0, .03, M(0xcfeaff, { t: true, op: .22, r: .05 })), .7, .5, 0)); mdoor.add(at(box(.14, .1, .04, M(0xd4af37, { m: .8 })), 1.3, .5, .03)); mc.add(mdoor);
    mc.add(at(label(c, 1.3, .24, '🔬 현미경 탐구대', '#0b2a22', '#c8f7dc', 30), 0, 2.2, -.3));
    const shroom = new THREE.Group(); shroom.add(at(cyl(.07, .09, .45, M(0xf5f0e1), 8), 0, .22, 0)); const capm = at(sph(.28, M(0xc62828, { r: .6 }), 14), 0, .45, 0); capm.scale.y = .55; shroom.add(capm); for (let i = 0; i < 6; i++) shroom.add(at(sph(.04, M(0xffffff), 6), Math.cos(i) * .18, .55, Math.sin(i) * .18)); shroom.position.set(.8, 0, .5); mc.add(shroom);
    faceTo(mc, -HW1 + .45, -3.9, 0, -3.9); scene.add(mc); obj('micro', mc, [-2.3, -3.9], '현미경 탐구대'); col(-HW1 + .45, -3.6, .55); col(-HW1 + .45, -4.3, .55); col(-HW1 + .95, -3.1, .35);
    // 파충류 사육장 (동쪽 남쪽)
    const tk = new THREE.Group(); tk.add(at(box(1.5, .8, .8, M(0x2b1d14)), 0, .4, 0)); tk.add(at(box(1.5, .8, .8, M(0xcfeaff, { t: true, op: .16, r: .05 })), 0, 1.2, 0)); tk.add(at(box(1.46, .12, .76, M(0xe6c98f, { r: 1 })), 0, .86, 0)); const rock = at(sph(.22, M(0x8d8d8d, { r: .9 }), 8), .35, .95, -.1); rock.scale.y = .6; tk.add(rock);
    const lidG = new THREE.Group(); lidG.position.set(0, 1.6, -.4); lidG.add(at(box(1.5, .03, .8, M(0x37474f, { t: true, op: .6 })), 0, 0, .4)); lidG.rotation.x = -1.1; tk.add(lidG);
    tk.add(at(cyl(.1, .14, .16, M(0x424242), 10), -.4, 1.75, 0)); const heat = at(sph(.07, M(0xff7043, { e: 0xff5722, ei: 1.5 }), 8), -.4, 1.66, 0); tk.add(heat); const hL = new THREE.PointLight(0xff8a50, 1.6, 2.5, 1.6); hL.position.set(-.4, 1.5, 0); tk.add(hL);
    tk.add(at(screen(c, .9, .45, 360, 180, (g, w, h) => { g.fillStyle = '#f4f1e6'; g.fillRect(0, 0, w, h); TXT(g, '🦎 턱수염도마뱀 「비늘이」', w / 2, 32, 24, '#1b4332'); TXT(g, '사는 곳: 사막 · 먹이: 밀웜 🪱', w / 2, 80, 20, '#333'); TXT(g, '⚠️ 뚜껑을 꼭 닫아 주세요!', w / 2, 128, 22, '#c62828'); }), 0, .55, .42));
    const lizT = new THREE.Group(); lizT.visible = false; tk.add(lizT);
    faceTo(tk, HW1 - .5, 4.6, 0, 4.6); scene.add(tk); obj('tank', tk, [2.4, 4.6], '파충류 사육장'); col(HW1 - .5, 4.2, .55); col(HW1 - .5, 5.0, .55);
    // 도마뱀 만들기
    const lizard = (g, s = 1) => { const lm = M(0xc8a060, { r: .7 }); const bd = at(sph(.14 * s, lm, 12), 0, .08 * s, 0); bd.scale.set(1, .55, 1.9); g.add(bd); const hd = at(sph(.09 * s, lm, 10), 0, .1 * s, .27 * s); hd.scale.set(1.1, .8, 1.3); g.add(hd); for (let i = 0; i < 8; i++) g.add(at(new THREE.Mesh(new THREE.ConeGeometry(.015 * s, .05 * s, 4), M(0x9e7a40)), Math.cos(i) * .07 * s, .14 * s, .3 * s + Math.sin(i) * .03 * s)); const tl = new THREE.Mesh(new THREE.ConeGeometry(.06 * s, .45 * s, 8), lm); tl.rotation.x = -Math.PI / 2; tl.position.set(0, .06 * s, -.45 * s); g.add(tl); for (const [x, z] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const lg = cyl(.02 * s, .02 * s, .12 * s, lm, 5); lg.rotation.z = x * 1.1; lg.position.set(x * .14 * s, .04 * s, z * .12 * s); g.add(lg); } for (const x of [-1, 1]) g.add(at(sph(.018 * s, M(0x111, { e: 0x222222 }), 6), x * .07 * s, .14 * s, .33 * s)); };
    lizard(lizT, 1.2); lizT.position.set(-.2, .9, .05);
    // 허물 + 발자국 (바닥)
    const sk2 = new THREE.Group(); const skin = new THREE.Mesh(new THREE.PlaneGeometry(.9, .42), new THREE.MeshStandardMaterial({ transparent: true, roughness: .9, side: THREE.DoubleSide, map: ctex(128, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(235,225,200,.85)'; g.beginPath(); g.ellipse(w * .45, h / 2, w * .4, h * .35, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(w * .8, h / 2); g.lineTo(w, h * .45); g.lineTo(w, h * .55); g.fill(); g.strokeStyle = 'rgba(150,130,100,.6)'; for (let x = 10; x < w * .8; x += 6) for (let y = 14; y < h - 10; y += 6) { g.strokeRect(x, y, 4, 4); } }) })); skin.rotation.x = -Math.PI / 2; skin.position.y = .015; sk2.add(skin);
    for (let i = 0; i < 9; i++) { const fp = new THREE.Mesh(new THREE.CircleGeometry(.06, 5), basic(c, 0xe6d7a8, .85)); fp.rotation.x = -Math.PI / 2; fp.position.set(.5 + i * .28 + (i % 2 ? .12 : -.06), .014, .25 + i * .26); sk2.add(fp); }
    sk2.position.set(-2.2, 0, 4.6); scene.add(sk2); obj('skin', sk2, [-1.5, 3.9], '바닥의 허물과 발자국', 1.8);
    // 표본장 (남쪽): 밑에서 반짝이는 눈
    const ub = new THREE.Group(); ub.add(at(box(2.4, 1.9, .7, M(0x4e342e, { r: .6 })), 0, 1.2, 0)); for (let i = 0; i < 12; i++) { ub.add(at(box(.5, .3, .02, M(0x6d4c41)), -.84 + (i % 4) * .56, 1.65 - Math.floor(i / 4) * .4, .36)); ub.add(at(box(.1, .03, .02, M(0xd4af37, { m: .8 })), -.84 + (i % 4) * .56, 1.65 - Math.floor(i / 4) * .4, .38)); }
    for (const x of [-1.1, 1.1]) ub.add(at(box(.12, .25, .6, M(0x3e2723)), x, .125, 0)); ub.add(at(box(2.2, .24, .6, M(0x050505)), 0, .12, .02));
    const glint = []; for (const x of [-.06, .06]) { const e = at(sph(.035, M(0x111, { e: 0xffee88, ei: 2 }), 6), x * 1.4 - .3, .09, .32); ub.add(e); glint.push(e); }
    const lizU = new THREE.Group(); lizard(lizU, 1.2); lizU.position.set(-.3, 0, .2); lizU.visible = false; ub.add(lizU);
    faceTo(ub, .6, HD1 - .4, .6, 0); scene.add(ub); obj('under', ub, [.6, 6.2], '표본장 밑'); col(-.3, HD1 - .4, .5); col(.6, HD1 - .4, .5); col(1.5, HD1 - .4, .5);
    // 나비 표본 상자 (헛다리), 식물 표본 (헛다리)
    const bf = new THREE.Group(); bf.add(at(box(1.4, 1.0, .1, M(0x3e2723)), 0, 1.7, 0)); bf.add(at(screen(c, 1.3, .9, 390, 270, (g, w, h) => { g.fillStyle = '#f4f1e6'; g.fillRect(0, 0, w, h); [['#ff7043', '#ffca28'], ['#42a5f5', '#90caf9'], ['#ab47bc', '#f48fb1'], ['#66bb6a', '#fff176'], ['#ef5350', '#212121'], ['#29b6f6', '#fff']].forEach(([a1, b1], i) => { const x = 70 + (i % 3) * 125, y = 80 + Math.floor(i / 3) * 120; g.fillStyle = a1; g.beginPath(); g.ellipse(x - 20, y - 10, 24, 30, -.5, 0, 7); g.ellipse(x + 20, y - 10, 24, 30, .5, 0, 7); g.fill(); g.fillStyle = b1; g.beginPath(); g.ellipse(x - 14, y + 18, 12, 16, -.3, 0, 7); g.ellipse(x + 14, y + 18, 12, 16, .3, 0, 7); g.fill(); g.fillStyle = '#222'; g.fillRect(x - 2, y - 26, 4, 50); }); }), 0, 1.7, .06)); faceTo(bf, HW1 - .06, -3.6, 0, -3.6); scene.add(bf); obj('butterfly', bf, [2.7, -3.6], '나비 표본 상자');
    const pl = new THREE.Group(); for (let i = 0; i < 3; i++) { pl.add(at(box(.7, .95, .05, M(0x6d4c41)), -.8 + i * .8, 1.7, 0)); pl.add(at(screen(c, .62, .86, 124, 172, (g, w, h) => { g.fillStyle = '#f7f3e3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4e7d3a'; g.lineWidth = 3; g.beginPath(); g.moveTo(w / 2, h - 20); g.lineTo(w / 2, 30); g.stroke(); for (let k = 0; k < 5; k++) { g.fillStyle = ['#6a994e', '#a7c957', '#386641'][i]; g.beginPath(); g.ellipse(w / 2 + (k % 2 ? 18 : -18), 50 + k * 22, 16, 7, (k % 2 ? -.5 : .5), 0, 7); g.fill(); } TXT(g, ['고사리', '민들레', '강아지풀'][i], w / 2, h - 10, 14, '#333'); }), -.8 + i * .8, 1.7, .03)); } faceTo(pl, -HW1 + .06, 3.2, 0, 3.2); scene.add(pl); obj('plant', pl, [-2.7, 3.2], '식물 표본 액자');
    return { mdoor, lidG, glint, lizU, lizT, spec };
  },
  objects: {
    back(a) { room1.backStart = { x: -7.0, z: -1.0, yaw: -Math.PI / 2 }; a.goRoom(0); },
    butterfly(a) { a.toast('알록달록 나비 표본이에요. 날개에 고운 비늘가루가… 오늘 밤 사건과는 상관없어 보여요.', 2400); },
    plant(a) { a.toast('고사리, 민들레, 강아지풀 표본이에요. 식물은 뼈가 없으니 분류 열쇠 ①에서 벌써 갈라지겠네요.', 2600); },
    keywall(a) { a.done('keywall'); a.look('🔑 분류 열쇠 — 동물 무리 찾기', `<div class="paper">${KEY_HTML}</div>`, 'keywall'); },
    skin(a) { a.done('skin'); a.look('🔎 바닥의 허물과 발자국', '<div class="paper">바닥에 얇고 하얀 <b>허물</b>이 떨어져 있어요. 자세히 보니 <b>마른 비늘</b> 무늬가 촘촘해요. 털이나 깃털은 하나도 없어요.<br>옆에는 <b>네 발</b> 자국과 꼬리를 끈 자국이 남쪽 표본장 쪽으로 이어져요!</div>', 'skin'); },
    tank(a) {
      if (a.flag('under')) return a.toast('비늘이가 사육장 돌 위에서 따끈따끈 몸을 데워요. 뚜껑도 꼭 닫았어요.');
      a.done('tank'); a.look('🦎 파충류 사육장', '<div class="paper">사육장 뚜껑이 열려 있고 안은 텅 비었어요!<br>안내판: <b>턱수염도마뱀 「비늘이」</b> · 사는 곳: 사막 · <b>먹이: 밀웜</b> 🪱 · 몸은 마른 비늘로 덮여 있고, 껍데기 있는 알을 모래에 낳아요.<br>⚠️ 뚜껑을 꼭 닫아 주세요!</div>', 'tank');
    },
    cases(a) {
      if (a.flag('cases')) return a.toast('진열장의 네 동물이 모두 제자리를 찾았어요.');
      a.lock({ type: 'dial', title: '🧩 알쏭달쏭 분류 진열장', intro: '<div class="paper">진열장 아래 다이얼 네 칸에 각 동물의 <b>무리</b>를 맞추면 옆 현미경 진열장이 열려요. 서쪽 벽 <b>분류 열쇠</b>를 따라가 봐요.<br>① 🦇 <b>박쥐</b>: 날개로 날아요. 몸에 털이 있고, 새끼를 낳아 젖을 먹여요.<br>② 🐧 <b>펭귄</b>: 날지 못하고 헤엄쳐요. 깃털이 있고 알을 낳아요.<br>③ <b>도롱뇽</b>: 촉촉한 피부에 비늘이 없어요. 물속에 알을 낳고, 어릴 때는 아가미로 숨 쉬어요.<br>④ ❓ <b>오늘 밤 도망친 동물</b>: 바닥의 단서를 살펴봐요.</div>', wheels: W4, answer: ['포유류', '조류', '양서류', '파충류'],
        ok: '딸깍! 옆의 현미경 진열장 문이 열렸어요.', onSolve: () => { a.setFlag('cases'); } });
    },
    micro(a) {
      if (a.flag('micro')) return a.toast('현미경 슬라이드가 무리별로 가지런히 정리됐어요.');
      if (!a.flag('cases')) return a.toast('유리 진열장 안에 현미경이 있어요. 문에 쪽지: “옆의 분류 진열장 문제를 맞히면 열려요.”', 2600);
      a.lock({ type: 'match', title: '🔬 현미경 슬라이드 정리', intro: '<div class="paper">현미경으로 본 슬라이드 여섯 장을 알맞은 무리의 상자에 넣어요.<br><small>균류: 포자로 번식하고 실 같은 균사가 있어요 · 원생생물: 동물이나 식물로 나누기 어려운 단순한 생물, 주로 물에 살아요 · 세균: 아주 작고 생김새가 단순해요(공·막대·나선 모양)</small></div>',
        left: ['🍄 버섯', '🍞 빵에 핀 곰팡이', '짚신벌레', '해캄', '대장균', '젖산균'], right: ['균류', '원생생물', '세균'], answer: [0, 0, 1, 1, 2, 2],
        ok: '정리 완료! 슬라이드 상자 밑에서 돋보기가 나왔어요.', onSolve: () => { a.setFlag('micro'); a.give('magnifier', '아주 작은 글씨도 크게 보여요.'); } });
    },
    under(a, sel) {
      if (a.flag('under')) return a.toast('표본장 밑은 이제 텅 비었어요.');
      if (sel !== 'worm') return a.toast(a.has('worm') ? '🪱 밀웜 통을 골라 표본장 밑에 내밀어 봐요!' : '표본장 밑 어둠 속에서 작은 두 눈이 반짝! 다가가면 쏙 숨어 버려요. 좋아하는 먹이로 꾀어 볼까요?', 2600);
      a.take('worm'); a.setFlag('under');
      a.look('🦎 작은 공룡의 정체!', '<div class="paper">밀웜 통을 살살 흔들자… 표본장 밑에서 쪼르르! 꼬리가 긴 작은 동물이 나와 밀웜을 냠냠 먹어요.<br>CCTV 속 ‘작은 공룡’의 정체는 바로 사육장을 빠져나온 <b>턱수염도마뱀 비늘이</b>! 마른 비늘로 덮인 몸, 네 다리, 껍데기 있는 알 — 공룡이 아니라 <b>파충류</b>예요.<br>비늘이를 사육장에 돌려보내고 뚜껑을 꼭 닫았어요. 그런데 비늘이 배 밑에 깔려 있던 <b>투명판 (나)</b>가 툭!</div>' + headSVG(['B']), 'sheetB');
      setTimeout(() => a.give('sheetB', '삼각형이 그려진 투명판이에요.'), 600);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1);
    if (a.flag('cases')) r.mdoor.rotation.y = Math.max(-1.6, r.mdoor.rotation.y - dt * 1.5);
    const caught = a.flag('under'); r.glint.forEach(e => { e.visible = !caught; e.material.emissiveIntensity = (Math.sin(tt * 1.3) > .7 ? 0 : 2); });
    r.lizT.visible = caught; if (caught) r.lidG.rotation.x = Math.min(0, r.lidG.rotation.x + dt * 1.5); r.lizT.rotation.y = Math.sin(tt * .4) * .3;
    r.spec[0].rotation.y = Math.sin(tt * .5) * .2;
  },
};

/* ---------- 방 3 : 공룡 모형 제작실 (시끌벅적 작업실) ---------- */
const HW2 = 5.7, HD2 = 4.7, H2 = 6.5;
const room3 = {
  id: 'lab', name: '공룡 모형 제작실', bounds: { type: 'rect', hw: HW2 - .5, hd: HD2 - .5 }, start: { x: -4.4, z: 0, yaw: -Math.PI / 2 }, bg: 0x0a0a0a, exposure: 1.3,
  models: [],
  decoys: ['crane', 'paint'],
  intro: '🛠️ <b>공룡 모형 제작실</b><br>만들다 만 트리케라톱스와 크레인, 톱니 장치로 가득한 작업실. 구석에서 “드르렁… 크르르릉…” 소리가 아주 크게 들려요!',
  hints: ['구석 의자의 <b>경비원 아저씨</b>를 살펴봐요. 아저씨 <b>가방</b>의 먹이통은 약수 퀴즈로 열려요. 남쪽 <b>작업대</b>의 피부판으로 트리케라톱스의 빈 곳(37m²)을 딱 맞게 채워요.', '작업대 서랍에서 나온 <b>큰 톱니</b>를 북쪽 <b>톱니 장치</b>에 끼워요. 두 빨간 표시가 처음으로 다시 만날 때까지 각 톱니가 몇 바퀴 도는지 구해요. 먹이(밀웜)는 생물 분류관에서 써요.', '먹이통: <b>6봉지 / 4마리 / 16</b>. 피부판: 평행사변형 12 + 사다리꼴 16 + 마름모 9 = 37. 톱니: 24와 16의 최소공배수 48 → 큰 톱니 <b>2바퀴</b>, 작은 톱니 <b>3바퀴</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    const block = (w, h) => ctex(256, 256, (g, W, Hh) => { g.fillStyle = '#8a8d90'; g.fillRect(0, 0, W, Hh); g.strokeStyle = 'rgba(40,40,40,.4)'; g.lineWidth = 3; for (let y = 0; y < Hh; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); for (let x = (y / 32 % 2) * 32; x < W; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } } for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(0,0,0,${rnd(.03, .08)})`; g.fillRect(rnd(0, W), rnd(0, Hh), rnd(4, 20), rnd(4, 20)); } }, [Math.round(w / 2.5), Math.round(h / 2.5)]);
    walls(c, HW2, HD2, H2, block);
    const conc = ctex(256, 256, (g, w) => { g.fillStyle = '#6f6f6c'; g.fillRect(0, 0, w, w); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(0,0,0,${rnd(.02, .08)})`; g.fillRect(rnd(0, w), rnd(0, w), 3, 3); } for (const cl of ['#e53935', '#43a047', '#1e88e5', '#fdd835']) { g.fillStyle = cl; g.globalAlpha = .5; g.beginPath(); g.arc(rnd(0, w), rnd(0, w), rnd(4, 10), 0, 7); g.fill(); } g.globalAlpha = 1; }, [5, 4]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW2 * 2, HD2 * 2), M(0xffffff, { map: conc, r: .8 })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(HW2 * 2, HD2 * 2), M(0x1c1c1c, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H2; scene.add(ce);
    for (const z of [-3, 0, 3]) scene.add(at(box(HW2 * 2, .35, .2, M(0x37474f, { m: .6 })), 0, H2 - .2, z));
    const tubes = []; for (const [x, z] of [[-2.5, -1.5], [2.5, -1.5], [-2.5, 1.8], [2.5, 1.8]]) { const t = at(box(1.4, .06, .14, M(0xffffff, { e: 0xf0f8ff, ei: 1.3 })), x, H2 - .6, z); scene.add(t); scene.add(at(cyl(.008, .008, .55, M(0x222), 4), x, H2 - .32, z)); const L = new THREE.PointLight(0xeef6ff, 11, 11, 1.2); L.position.set(x, H2 - .8, z); scene.add(L); tubes.push([t, L]); }
    scene.add(new THREE.HemisphereLight(0xe8eef4, 0x4a4238, 1.0)); scene.add(new THREE.AmbientLight(0x48443e, .5));
    // 크레인 (헛다리)
    const crG = new THREE.Group(); crG.add(at(box(.5, .4, HD2 * 2 - .4, M(0xfbc02d, { m: .3, r: .5 })), 0, H2 - .6, 0)); const trolley = at(box(.8, .35, .6, M(0x424242, { m: .5 })), 0, H2 - .95, -1.2); crG.add(trolley); crG.add(at(cyl(.015, .015, 3.0, M(0x222), 4), 0, H2 - 2.6, -1.2)); const hook = new THREE.Mesh(new THREE.TorusGeometry(.14, .04, 8, 16, Math.PI * 1.4), M(0x9e9e9e, { m: .8, r: .3 })); hook.position.set(0, H2 - 4.2, -1.2); crG.add(hook); crG.add(at(box(.22, .3, .22, M(0xfbc02d)), 0, H2 - 3.95, -1.2));
    crG.position.x = -2.6; scene.add(crG); obj('crane', crG, [-2.0, -.2], '천장 크레인', 2.4);
    // 트리케라톱스 모형 (빈 피부 자리)
    const tri = new THREE.Group(); const skinM = M(0x6b8e4e, { r: .8 }), frameM = M(0x9e9e9e, { m: .6, r: .4 });
    const tb = at(sph(1, skinM, 20), 0, 1.4, 0); tb.scale.set(.95, .85, 1.6); tri.add(tb);
    const holes = []; for (const [y, z, w, h] of [[1.8, -.3, .7, .45], [1.45, .6, .6, .45], [1.15, -.9, .6, .4]]) for (const s of [-1, 1]) { const hm = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0x8a8a8a, wireframe: true })); const ex = .95 * Math.sqrt(Math.max(.05, 1 - ((y - 1.4) / .85) ** 2 - (z / 1.6) ** 2)) + .03; hm.position.set(s * ex, y, z); hm.rotation.y = s * Math.PI / 2; tri.add(hm); const fill = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M([0xa5d6a7, 0x90caf9, 0xf8bbd0][holes.length % 3], { r: .7, side: THREE.DoubleSide })); fill.position.set(s * (ex + .01), y, z); fill.rotation.y = s * Math.PI / 2; fill.visible = false; tri.add(fill); holes.push([hm, fill]); }
    for (const s of [-1, 1]) for (const z of [-.8, .8]) { limbAt(c, tri, [s * .55, 1.0, z], [s * .6, .1, z], .2, .17, skinM); }
    const th = new THREE.Group(); th.position.set(0, 1.7, 1.55); tri.add(th); const fr = new THREE.Mesh(new THREE.CircleGeometry(.95, 20, 0, Math.PI), M(0x7d9c5a, { r: .8, side: THREE.DoubleSide })); fr.position.set(0, .1, -.1); th.add(fr); const hh = at(sph(.45, skinM, 14), 0, -.1, .35); hh.scale.set(.9, .8, 1.3); th.add(hh);
    for (const [x, y, z, l] of [[-.25, .25, .55, .7], [.25, .25, .55, .7], [0, -.15, .95, .35]]) { const hn = new THREE.Mesh(new THREE.ConeGeometry(.07, l, 8), M(0xf3ead2)); hn.position.set(x, y, z); hn.rotation.x = Math.PI / 2 - .35; th.add(hn); }
    const tt2 = new THREE.Mesh(new THREE.ConeGeometry(.35, 1.6, 12), skinM); tt2.rotation.x = -Math.PI / 2 - .2; tt2.position.set(0, 1.2, -2.2); tri.add(tt2);
    for (const z of [-1.2, 0, 1.2]) tri.add(at(box(.06, 2.6, .06, frameM), 1.2, 1.3, z)); tri.add(at(box(.06, .06, 2.6, frameM), 1.2, 2.6, 0));
    tri.position.set(1.3, 0, .8); tri.rotation.y = -Math.PI / 2 + .2; scene.add(tri); col(1.3, .8, 1.2); col(2.6, .5, .9); col(0, 1.1, .8);
    // 작업대 + 피부판 (남쪽)
    const wb = new THREE.Group(); wb.add(at(box(2.6, .1, 1.1, M(0x8d6e63, { r: .7 })), 0, .9, 0)); for (const [x, z] of [[-1.2, -.45], [1.2, -.45], [-1.2, .45], [1.2, .45]]) wb.add(at(box(.08, .9, .08, M(0x5d4037)), x, .45, z));
    const pcs = [[0xffe0b2, 3], [0xc8e6c9, 4], [0xbbdefb, 4], [0xf8bbd0, 4], [0xfff9c4, 4]]; pcs.forEach(([cl, n], i) => { const sh = new THREE.Mesh(new THREE.CircleGeometry(.25, n, i * .4), M(cl, { r: .8, side: THREE.DoubleSide })); sh.rotation.x = -Math.PI / 2; sh.position.set(-1.0 + i * .5, .96, (i % 2) * .2 - .1); if (i === 1 || i === 2) sh.scale.set(1.3, .8, 1); wb.add(sh); });
    const wDrawer = at(box(.8, .18, .8, M(0x6d4c41)), .6, .72, .1); wb.add(wDrawer); wb.add(at(box(.2, .04, .03, M(0xd4af37, { m: .8 })), .6, .72, .52));
    wb.add(at(cyl(.2, .2, .03, M(0x9e9e9e, { m: .8 }), 18), -.9, .96, .35)); wb.add(at(label(c, 1.6, .26, '✂️ 피부판 재단대', '#3e2723', '#ffe0b2', 30), 0, 1.6, -.5));
    faceTo(wb, -1.5, 3.7, -1.5, 0); scene.add(wb); obj('panels', wb, [-1.5, 2.6], '피부판 재단대'); col(-2.4, 3.7, .45); col(-1.5, 3.7, .45); col(-.6, 3.7, .45);
    // 톱니 장치 (북쪽 벽)
    const gm = new THREE.Group(); gm.add(at(box(3.2, 2.4, .2, M(0x455a64, { m: .5 })), 0, 1.9, -.1));
    const gear = (n, r, cl) => { const g2 = new THREE.Group(); g2.add(at(cyl(r, r, .12, M(cl, { m: .7, r: .35 }), 32), 0, 0, 0)); g2.children[0].rotation.x = Math.PI / 2; for (let i = 0; i < n; i++) { const tth = box(.08, r * .18, .12, M(cl, { m: .7, r: .35 })); const an = i / n * Math.PI * 2; tth.position.set(Math.cos(an) * (r + .03), Math.sin(an) * (r + .03), 0); tth.rotation.z = an + Math.PI / 2; g2.add(tth); } g2.add(at(cyl(.06, .06, .16, M(0x212121), 10), 0, 0, 0)); g2.children[g2.children.length - 1].rotation.x = Math.PI / 2; const mk = at(sph(.06, M(0xe53935, { e: 0xb71c1c, ei: .6 }), 8), r * .75, 0, .08); g2.add(mk); return g2; };
    const gBig = gear(24, .62, 0xc9a227); gBig.position.set(-.55, 1.9, .1); gBig.visible = false; gm.add(gBig); const gSmall = gear(16, .42, 0xb0bec5); gSmall.position.set(.55, 1.9, .1); gSmall.rotation.z = Math.PI; gm.add(gSmall); gm.add(at(cyl(.06, .06, .18, M(0x212121), 10), -.55, 1.9, .05)); gm.children[gm.children.length - 1].rotation.x = Math.PI / 2;
    const cab = new THREE.Group(); cab.position.set(1.05, 1.4, .05); cab.add(at(box(.5, .7, .06, M(0x607d8b, { m: .5 })), .25, 0, 0)); gm.add(at(box(.5, .7, .25, M(0x37474f)), 1.3, 1.4, -.05)); gm.add(cab);
    gm.add(at(label(c, 1.6, .26, '⚙️ 부품장 톱니 잠금', '#263238', '#ffe082', 30), 0, 3.35, .02));
    faceTo(gm, .2, -HD2 + .12, .2, 0); scene.add(gm); obj('gears', gm, [.2, -3.3], '톱니 장치');
    // 잠든 경비원 아저씨 + 마이크 (북동쪽)
    const gd = new THREE.Group(); const chair = M(0x6d4c41, { r: .8 }); gd.add(at(box(1.0, .45, .9, chair), 0, .25, 0)); gd.add(at(box(1.0, .9, .2, chair), 0, .85, -.4)); for (const x of [-.45, .45]) gd.add(at(box(.15, .35, .9, chair), x, .6, 0));
    const uni = M(0x1a237e, { r: .8 }); const torso = at(sph(.32, uni, 14), 0, .85, -.12); torso.scale.set(1, 1.2, .8); gd.add(torso); const hdG = new THREE.Group(); hdG.position.set(0, 1.35, -.18); gd.add(hdG); hdG.add(at(sph(.2, M(0xf1c9a5, { r: .8 }), 14), 0, 0, 0)); hdG.add(at(cyl(.21, .22, .12, M(0x1a237e), 14), 0, .14, 0)); hdG.add(at(box(.28, .03, .14, M(0x111)), 0, .1, .16)); hdG.add(at(sph(.04, M(0xd2a07d), 6), 0, -.02, .19)); hdG.rotation.x = -.35; hdG.rotation.z = .25;
    for (const s of [-1, 1]) { gd.add(at(box(.14, .14, .55, uni), s * .22, .52, .3)); gd.add(at(box(.16, .1, .2, M(0x111)), s * .22, .1, .62)); gd.add(at(box(.1, .1, .4, uni), s * .38, .75, .05)); }
    const micS = new THREE.Group(); micS.position.set(.55, 0, .45); micS.add(at(cyl(.015, .015, 1.3, M(0x222), 6), 0, .65, 0)); const mh = at(cyl(.05, .04, .16, M(0x333, { m: .5 }), 10), -.2, 1.25, -.15); mh.rotation.z = 1.2; micS.add(mh); micS.add(at(sph(.06, M(0x555, { m: .6 }), 10), -.32, 1.2, -.2)); gd.add(micS);
    const mixer = new THREE.Group(); mixer.position.set(-.9, 0, .1); mixer.add(at(box(.5, .7, .4, M(0x263238)), 0, .35, 0)); const mscr = screen(c, .42, .22, 220, 116, (g, w, h) => { g.fillStyle = '#071018'; g.fillRect(0, 0, w, h); TXT(g, '렉스 음향', w / 2, 26, 22, '#80d8ff'); TXT(g, '🎤 MIC ON → 대전시실', w / 2, 74, 20, '#ff8a80'); }); mscr.position.set(0, .82, .05); mscr.rotation.x = -.4; mixer.add(mscr); const mled = at(sph(.03, M(0xff3030, { e: 0xff3030, ei: 1.5 }), 6), .18, .62, .21); mixer.add(mled); gd.add(mixer);
    const zz = []; for (let i = 0; i < 3; i++) { const z = label(c, .3, .3, 'Z', 'rgba(0,0,0,0)', '#bbdefb', 180); z.material.transparent = true; z.position.set(.2, 1.7, -.1); gd.add(z); zz.push(z); }
    faceTo(gd, 4.3, -3.2, 0, 0); scene.add(gd); obj('guard2', gd, [3.0, -2.0], '잠든 경비원 아저씨'); col(4.3, -3.2, .75); col(3.6, -3.7, .4);
    // 경비원 아저씨 가방 (먹이통)
    const bg = new THREE.Group(); bg.add(at(box(.6, .5, .3, M(0x5d4037, { r: .8 })), 0, .25, 0)); bg.add(at(new THREE.Mesh(new THREE.TorusGeometry(.18, .03, 6, 14, Math.PI), M(0x3e2723)), 0, .5, 0)); bg.add(at(box(.3, .15, .2, M(0x8bc34a, { r: .6 })), .1, .55, .05)); bg.add(at(box(.08, .1, .02, M(0xd4af37, { m: .8 })), .1, .58, .16)); bg.add(at(label(c, .5, .14, '곽 아저씨 가방', '#fff', '#3e2723', 26), 0, .3, .16));
    faceTo(bg, 5.0, -1.2, 0, 0); scene.add(bg); obj('foodbox', bg, [3.9, -.9], '경비원 아저씨 가방'); col(5.0, -1.2, .4);
    // 물감 선반 (헛다리)
    const pt = new THREE.Group(); pt.add(at(box(1.6, 1.4, .4, M(0x5d4037)), 0, .7, 0)); for (let i = 0; i < 6; i++) pt.add(at(cyl(.12, .12, .22, M([0xe53935, 0x43a047, 0x1e88e5, 0xfdd835, 0x8e24aa, 0x6d8e4e][i], { r: .4, m: .3 }), 12), -.5 + (i % 3) * .5, .55 + Math.floor(i / 3) * .55, .05));
    faceTo(pt, 3.9, HD2 - .25, 3.9, 0); scene.add(pt); obj('paint', pt, [3.9, 3.2], '물감 선반'); col(3.9, HD2 - .3, .7);
    // 문 (서쪽) → 대전시실
    const bk = new THREE.Group(); bk.add(at(box(2.2, 3.0, .12, M(0x5a4636, { r: .5 })), 0, 1.5, 0)); bk.add(at(label(c, 1.6, .3, '◀ 대전시실', '#3e2723', '#ffe0b2', 32), 0, 3.25, .05)); faceTo(bk, -HW2 + .07, 0, 0, 0); scene.add(bk); obj('back', bk, [-4.6, 0], '대전시실로');
    // 렉스 머리 시제품 (꾸밈)
    const proto = new THREE.Group(); const ph = at(sph(.5, M(0x55603f, { r: .8 }), 14), 0, .5, 0); ph.scale.set(.9, .8, 1.4); proto.add(ph); for (let i = 0; i < 5; i++) proto.add(at(new THREE.Mesh(new THREE.ConeGeometry(.04, .12, 5), M(0xf5f0e0)), -.2 + i * .1, .25, .55)); proto.position.set(-4.3, 0, -3.4); proto.rotation.y = .8; scene.add(proto); col(-4.3, -3.4, .6);
    return { tubes, holes, gBig, gSmall, cab, wDrawer, zz, mled, hdG };
  },
  objects: {
    back(a) { room1.backStart = { x: 7.0, z: -1.0, yaw: Math.PI / 2 }; a.goRoom(0); },
    crane(a) { a.toast('천장 크레인 고리가 흔들흔들. 커다란 공룡 모형을 들어 옮기는 데 써요. 리모컨은 어디에도 없어요.', 2400); },
    paint(a) { a.toast('초록, 갈색, 빨강… 공룡 피부를 칠하는 물감이에요. 뚜껑이 꽉 닫혀 있어요.', 2200); },
    guard2(a) {
      if (a.flag('micoff')) return a.toast('곽 아저씨: “음냐… 5분만 더…” 아무리 깨워도 안 일어나요. 😴');
      a.setFlag('micoff'); a.done('guard2');
      a.look('😴 공룡 울음소리의 정체!', '<div class="paper">낡은 의자에서 <b>곽 경비원 아저씨</b>가 쿨쿨 자고 있어요. 그런데 입 바로 앞에 <b>마이크</b>가!<br>옆의 음향 장치 화면: <b>“🎤 MIC ON → 대전시실 렉스 스피커”</b><br>아저씨가 “드르렁… 크르르릉…” 코를 골 때마다 그 소리가 렉스 스피커로 나간 거예요. 밤새 들린 <b>공룡 울음소리</b>의 정체는 바로 아저씨 코 고는 소리였어요! 😆<br>마이크를 살짝 껐어요. 아무리 흔들어도 아저씨는 “음냐… 5분만…” 하며 안 깨요.</div>', 'guard2');
    },
    foodbox(a) {
      if (a.flag('foodbox')) return a.toast('가방 속 먹이통은 비었어요. 도시락만 남았어요.');
      a.lock({ type: 'quiz', title: '🎒 곽 아저씨 가방의 먹이통', intro: '<div class="paper">가방 속 초록 먹이통에 아저씨 메모: <i>“비늘이 먹이 — 밀웜 <b>24</b>마리, 귀뚜라미 <b>18</b>마리를 남김없이 똑같이 나누어 봉지에 담자. 먹이통 비밀번호 퀴즈!”</i></div>',
        qs: [['밀웜 24마리와 귀뚜라미 18마리를 남김없이 똑같이 나누어 담을 때, <b>가장 많은</b> 봉지 수는?', ['3봉지', '6봉지', '9봉지', '12봉지'], 1], ['그때 한 봉지에 들어가는 <b>밀웜</b>은 몇 마리?', ['3마리', '6마리', '4마리', '2마리'], 2], ['다음 중 <b>24의 약수가 아닌</b> 것은?', ['8', '12', '16', '6'], 2]],
        ok: '딸깍! 먹이통이 열렸어요.', onSolve: () => { a.setFlag('foodbox'); a.give('worm', '비늘이가 제일 좋아하는 먹이예요.'); } });
    },
    panels(a) {
      if (a.flag('panels')) return a.toast('트리케라톱스의 빈 곳이 피부판으로 꼭 맞게 채워졌어요.');
      a.lock({ type: 'pick', title: '✂️ 트리케라톱스 피부판', intro: '<div class="paper">작업 지시서: <i>“트리케라톱스 모형의 비어 있는 피부는 모두 <b>37 m²</b>. 아래 피부판 중에서 골라 <b>남김없이 딱 맞게</b> 채울 것.”</i></div>',
        items: [{ k: 't', n: '삼각형 · 밑변 6m, 높이 5m', svg: SHAPE.t }, { k: 'p', n: '평행사변형 · 밑변 4m, 높이 3m', svg: SHAPE.p }, { k: 'z', n: '사다리꼴 · 윗변 3m, 아랫변 5m, 높이 4m', svg: SHAPE.z }, { k: 'r', n: '마름모 · 두 대각선 6m, 3m', svg: SHAPE.r }, { k: 's', n: '직사각형 · 가로 7m, 세로 2m', svg: SHAPE.s }], need: ['p', 'z', 'r'],
        ok: '딱 맞아요! 12 + 16 + 9 = 37m². 재단대 서랍이 열렸어요.', onSolve: () => { a.setFlag('panels'); setTimeout(() => a.give('gearbig', '톱니가 24개 있어요. 어딘가 끼울 곳이…'), 600); } });
    },
    gears(a, sel) {
      if (a.flag('gears')) return a.toast('부품장이 열려 있어요. 톱니가 천천히 돌아가요.');
      if (!a.flag('gearon')) {
        if (sel !== 'gearbig') return a.toast(a.has('gearbig') ? '⚙️ 큰 톱니를 골라 빈 축에 끼워 봐요!' : '톱니 장치에 큰 톱니가 빠져 있어요. 빈 축만 덩그러니… 작은 톱니는 16개짜리예요.', 2600);
        a.take('gearbig'); a.setFlag('gearon'); a.toast('철컥! 큰 톱니(24개)를 끼웠어요.', 1500);
      }
      a.lock({ type: 'dial', title: '⚙️ 부품장 톱니 잠금', intro: '<div class="paper">큰 톱니(<b>24개</b>)와 작은 톱니(<b>16개</b>)가 맞물려 있어요. 두 톱니의 <b>빨간 표시</b>가 지금 맞닿아 있어요.<br>돌리기 시작한 뒤 빨간 표시가 <b>처음으로 다시</b> 맞닿으려면, 각 톱니는 몇 바퀴 돌아야 할까요?<br><small>힌트: 맞물린 톱니는 같은 수의 톱니가 지나가요.</small></div>', wheels: [['1바퀴', '2바퀴', '3바퀴', '4바퀴'], ['1바퀴', '2바퀴', '3바퀴', '4바퀴']], answer: ['2바퀴', '3바퀴'],
        ok: '드르륵… 착! 빨간 표시가 다시 만나며 부품장이 열렸어요!', onSolve: () => { a.setFlag('gears'); setTimeout(() => a.look('🗂️ 부품장 속', `<div class="paper">부품장 안에 렉스 부품들과 함께 <b>투명판 (다)</b>가 있어요!${headSVG(['C'])}<br>투명판 (다)에는 <b>평행사변형</b>이 그려져 있어요.</div>`, 'sheetC'), 1300); setTimeout(() => a.give('sheetC', '평행사변형이 그려진 투명판이에요.'), 1700); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2);
    const fk = r.tubes[1]; const on = Math.sin(tt * 13) + Math.sin(tt * 7.3) > -1.2; fk[0].material.emissiveIntensity = on ? 1.3 : .1; fk[1].intensity = on ? 11 : 1.5;
    r.gBig.visible = a.flag('gearon');
    if (a.flag('gears')) { r.gs = Math.min(1, (r.gs || 0) + dt * .25); const turn = r.gs * Math.PI * 4; r.gBig.rotation.z = turn; r.gSmall.rotation.z = Math.PI - turn * 24 / 16; r.cab.rotation.y = Math.max(-1.5, -r.gs * 3); }
    r.holes.forEach(([hm, fill]) => { hm.visible = !a.flag('panels'); fill.visible = a.flag('panels'); });
    if (a.flag('panels')) r.wDrawer.position.z = Math.min(.5, r.wDrawer.position.z + dt * .5);
    r.zz.forEach((z, i) => { const p = (tt * .35 + i / 3) % 1; z.position.set(.2 + p * .3, 1.7 + p * .8, -.1); z.material.opacity = 1 - p; z.scale.setScalar(.5 + p); });
    r.mled.material.emissive.set(a.flag('micoff') ? 0x333333 : 0xff3030); r.hdG.rotation.x = -.35 + Math.sin(tt * 1.2) * .04;
  },
};

const S3 = '렉스 머리 모양이 나타났어요! 렉스 조종판에 넣어 봐요.';
const showHead = a => setTimeout(() => a.look('🦖 투명판 세 장을 겹쳤어요', `<div class="paper">${headSVG()}<br>투명판 세 장을 겹치니 <b>렉스 머리 모양</b>이 나타났어요! 한 칸은 가로 1, 세로 1이에요.</div>`, 'head'), 400);
export default {
  id: 'g5-museum-3d', title: '공룡 박물관의 밤', emoji: '🦖', subtitle: '5학년 · 수학 · 과학', grade: 5, homeUrl: '../../', sparkles: false,
  theme: { gold: '#f2c14e', night: '#0b0a08', panel: 'rgba(30,24,16,.92)', box1: '#3b2f1e', box2: '#2a2116', line: 'rgba(242,193,78,.42)' },
  story: '<p>공룡 박물관 <b>밤샘 탐험 캠프</b> 날! 대전시실 커다란 공룡 뼈 아래에서 침낭을 펴고 자다가… 눈을 떠 보니 밤 11시 40분. 친구들이 아무도 없어요!</p><p>어두운 전시실 어딘가에서 <b>“크르르릉… 쿵…”</b> 공룡 울음소리가 들리고, CCTV에는 작은 공룡 같은 그림자가… 박물관이 완전히 잠기기 전에 친구들이 있는 <b>옥상 천문대</b>로 가야 해요.</p><p><b>대전시실을 가운데 두고 생물 분류관과 공룡 모형 제작실을 오가며</b> 단서를 모아요. 한 방에서 얻은 물건을 다른 방에서 써야 할 때가 많아요. 찾은 물건은 소지품에서 <b>골라서 쓰거나, 두 개를 차례로 눌러 합칠 수</b> 있어요. 막히면 💡 힌트!</p>',
  winText: '<p>렉스 머리에 올라타 2층 발코니로! 비상문을 지나 옥상 천문대에 도착하자 친구들과 선생님이 “어디 있었어?!” 하며 달려와요. 바로 그때 밤하늘에 <b>유성우</b>가 쏟아져요. ✨</p><p>밤새 들린 공룡 울음소리는 <b>마이크 앞에서 코를 곤 곽 경비원 아저씨</b>였고, CCTV 속 작은 공룡은 사육장을 빠져나온 <b>턱수염도마뱀 비늘이</b>였어요. 공룡이 아니라 <b>파충류</b>였지요! 내일 아침 탐험 미션은… 벌써 다 풀어 버렸네요. 🦖🌠</p>',
  titles: ['🏆 박물관의 밤 명탐정', '🦖 렉스 조종사', '🔍 꼬마 학예사', '🌙 밤샘 캠프 참가자'],
  items: {
    card: { n: '분류관 출입 카드', e: '💳', d: '생물 분류관 문 카드 리더에 대 봐요.' },
    magnifier: { n: '돋보기', e: '🔍', d: '아주 작은 글씨도 크게 보여요.' },
    labkey: { n: '제작실 열쇠', e: '🗝️', d: '공룡 모형 제작실 문 열쇠예요.' },
    sheetA: { n: '투명판 (가)', e: '🟩', d: '사다리꼴이 그려진 투명판. 세 장을 모아 겹쳐 봐요.' },
    sheetB: { n: '투명판 (나)', e: '🟧', d: '삼각형이 그려진 투명판. 세 장을 모아 겹쳐 봐요.' },
    sheetC: { n: '투명판 (다)', e: '🟦', d: '평행사변형이 그려진 투명판. 세 장을 모아 겹쳐 봐요.' },
    sheetAB: { n: '겹친 투명판 (가+나)', e: '🗂️', d: '한 장만 더 겹치면 돼요.' },
    sheetAC: { n: '겹친 투명판 (가+다)', e: '🗂️', d: '한 장만 더 겹치면 돼요.' },
    sheetBC: { n: '겹친 투명판 (나+다)', e: '🗂️', d: '한 장만 더 겹치면 돼요.' },
    sheetABC: { n: '겹친 투명판 (세 장)', e: '🦖', d: S3 },
    gearbig: { n: '큰 톱니바퀴', e: '⚙️', d: '톱니가 24개 있어요. 어딘가 끼울 곳이…' },
    worm: { n: '밀웜 통', e: '🪱', d: '비늘이가 제일 좋아하는 먹이예요.' },
  },
  combos: [
    ['sheetA', 'sheetB', 'sheetAB', '투명판 두 장을 겹쳤어요. 한 장만 더!'], ['sheetA', 'sheetC', 'sheetAC', '투명판 두 장을 겹쳤어요. 한 장만 더!'], ['sheetB', 'sheetC', 'sheetBC', '투명판 두 장을 겹쳤어요. 한 장만 더!'],
    ['sheetAB', 'sheetC', 'sheetABC', S3, showHead], ['sheetAC', 'sheetB', 'sheetABC', S3, showHead], ['sheetBC', 'sheetA', 'sheetABC', S3, showHead],
  ],
  rooms: [room1, room2, room3],
};
