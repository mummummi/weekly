/* 1학년 「장난감 나라 대모험」 (새 버전) — 방 2개, 기차로 자유롭게 오가기
   문 닫힌 밤의 ‘반짝반짝 장난감 가게’. 요술 오르골 태엽을 감았더니 나는 장난감만큼 작아졌어요!
   오르골 목소리: “자정 종이 울리기 전에 진열대 위 놀이 정원의 오르골 무대에 올라서면 원래대로 돌아가요.”
   방 1 장난감 가게 바닥(작아진 나에게는 26 × 18 m 운동장): 거대한 블록 탑, 쿵쿵 걷는 깡통 괴물, 모양 상자, 원을 그리는 기차 선로, 흔들 목마, 공룡 인형, 계산대
     블록 탑(number 8) → 태엽 열쇠 → 쿵쿵 괴물 = 태엽이 다 풀린 로봇 ‘깡통이’(반전 ①) → 깡통이가 기관사가 돼요
     모양 상자(pick 동그라미: 공·동전·도넛) → 빨간 풍선
     기차를 타면 선로를 한 바퀴 돌아 비탈길로 진열대 위까지 칙칙폭폭!
   방 2 진열대 위 놀이 정원(20 × 14 m 미니 정원): 시계탑, 꽃밭, 곰 인형 뭉치, 연못과 오리, 풍차, 그네·미끄럼틀, 오르골 무대
     뭉치 + 풍선 → 정원 열쇠 · 반전 ② 나를 작게 만든 건 뭉치(친구랑 놀고 싶었대요, 쪽지의 곰 발자국)
     시계탑(quiz 3시) → “비밀번호는 꽃밭 꽃을 모두 더한 수” → 꽃밭 빨강 3 + 노랑 4 = 7
     오르골 무대 문(정원 열쇠 + number 7) → 무대에 올라서면 오르골이 돌고 쑥쑥 커져요 → 아침 가게
   교과: 수학(9까지의 수 세기, 여러 가지 모양 ○, 몇 시, 덧셈 3 + 4) · 통합(장난감을 소중히) */
import { TXT, label, screen, plane, sm, clamp, rod, glowTex, sprite, plankTex, noiseTex, person, roundTree, skySphere, SV, railing, fader, fadeTo, flatten, hitBox, modalOn, starSkyTex, moonSprite, fence, confetti, confBurst, confStep, camApply, rr, setSeed } from '../engine/kit2.js?v=23';

const put = (p, o) => (p.add(o), o);
/* ---------- 단서 그림 ---------- */
const BLOCK_COLS = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa', '#8d6e63', '#eceff1'];
const BLOCK_POS = [[0, 0], [1, 0], [2, 0], [3, 0], [.5, 1], [1.5, 1], [2.5, 1], [1.5, 2]];
function blocksSVG() {
  let s = ''; BLOCK_POS.forEach(([x, y], i) => { const X = 40 + x * 58, Y = 196 - y * 58; s += `<rect x="${X}" y="${Y - 54}" width="54" height="54" rx="6" fill="${BLOCK_COLS[i]}" stroke="#3e2723" stroke-width="3"/><rect x="${X + 6}" y="${Y - 48}" width="16" height="10" rx="3" fill="rgba(255,255,255,.45)"/>`; });
  return SV('0 0 320 210', 300, s + '<rect x="20" y="196" width="280" height="8" rx="4" fill="#a1887f"/>');
}
function clockSVG(h, m = 0) { const ah = ((h % 12) + m / 60) * 30 * Math.PI / 180, am = m * 6 * Math.PI / 180; let s = '<circle cx="80" cy="80" r="70" fill="#fff" stroke="#ff8fb1" stroke-width="10"/>'; for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; s += `<text x="${80 + Math.sin(a) * 52}" y="${87 - Math.cos(a) * 52}" text-anchor="middle" font-size="18" font-family="Jua" fill="#333">${i}</text>`; } s += `<line x1="80" y1="80" x2="${80 + Math.sin(ah) * 32}" y2="${80 - Math.cos(ah) * 32}" stroke="#333" stroke-width="8" stroke-linecap="round"/><line x1="80" y1="80" x2="${80 + Math.sin(am) * 52}" y2="${80 - Math.cos(am) * 52}" stroke="#e53935" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="80" r="6" fill="#333"/>`; return SV('0 0 160 160', 170, s); }
function flowersSVG() { let s = '<rect x="10" y="110" width="300" height="40" rx="10" fill="#8d6e63"/>'; for (let i = 0; i < 3; i++) s += flw(60 + i * 100, 70, '#e53935'); for (let i = 0; i < 4; i++) s += flw(45 + i * 77, 118, '#fdd835'); return SV('0 0 320 160', 300, s, '#e8f5e9');
  function flw(x, y, c) { let p = `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 36}" stroke="#388e3c" stroke-width="5"/>`; for (let k = 0; k < 5; k++) { const a = k * 1.2566; p += `<circle cx="${x + Math.cos(a) * 11}" cy="${y + Math.sin(a) * 11}" r="9" fill="${c}"/>`; } return p + `<circle cx="${x}" cy="${y}" r="7" fill="#fff59d"/>`; } }
const PAW = '<span style="font-size:22px">🐾</span>';

/* ---------- 큰 장난감 모형 ---------- */
function bigBlock(c, s, col) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const m = M(col, { r: .55 }); g.add(at(box(s, s, s, m), 0, s / 2, 0)); const em = M(0xffffff, { r: .4, t: true, op: .35 }); g.add(at(box(s * .3, s * .18, .02, em), -s * .22, s * .78, s / 2 + .011)); return g; }
function robot(c) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const tin = M(0x90a4ae, { r: .35, m: .6 }), dark = M(0x546e7a, { r: .4, m: .5 }), red = M(0xe53935, { r: .4 });
  const legs = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .38, 1.15, 0); body.add(p); p.add(at(box(.36, 1.0, .42, dark), 0, -.55, 0)); p.add(at(box(.5, .18, .66, red), 0, -1.06, .08)); return p; });
  body.add(at(box(1.5, 1.5, 1.0, tin), 0, 1.95, 0)); body.add(at(box(1.0, .7, .05, M(0x263238, { r: .3 })), 0, 2.0, .51));
  const lights = [0xff5252, 0xffeb3b, 0x69f0ae].map((col, i) => { const m = M(col, { e: col, ei: .2, r: .3 }); body.add(at(sph(.08, m, 10), -.28 + i * .28, 2.12, .55)); return m; });
  for (let i = 0; i < 4; i++) body.add(at(box(.14, .05, .02, M(0xb0bec5)), -.3 + i * .2, 1.85, .54));
  const head = new THREE.Group(); head.position.y = 2.7; body.add(head); head.add(at(box(1.0, .75, .85, tin), 0, .38, 0));
  const eyeM = M(0x80deea, { e: 0x4dd0e1, ei: .15, r: .3 }); for (const k of [-1, 1]) put(head, at(cyl(.13, .13, .06, eyeM, 16), k * .24, .45, .43)).rotation.x = Math.PI / 2;
  const mouth = at(box(.42, .08, .03, M(0x263238)), 0, .18, .43); head.add(mouth); head.add(at(cyl(.025, .025, .45, dark, 6), 0, .95, 0)); const bulb = M(0xff5252, { e: 0xff1744, ei: .3 }); head.add(at(sph(.09, bulb, 10), 0, 1.2, 0));
  for (const k of [-1, 1]) put(head, at(cyl(.12, .12, .1, dark, 12), k * .54, .4, 0)).rotation.z = Math.PI / 2;
  const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .9, 2.55, 0); body.add(p); p.add(at(cyl(.12, .12, .9, dark, 10), 0, -.45, 0)); const cl = at(box(.3, .24, .3, red), 0, -.98, 0); p.add(cl); return p; });
  const hole = at(cyl(.12, .12, .05, M(0x212121), 12), 0, 2.15, -.52); hole.rotation.x = Math.PI / 2; body.add(hole);
  const key = new THREE.Group(); key.position.set(0, 2.15, -.62); body.add(key); const km = M(0xffc107, { r: .3, m: .7 }); key.add(at(box(.08, .08, .3, km), 0, 0, -.1)); for (const k of [-1, 1]) put(key, at(cyl(.2, .2, .06, km, 16), k * .2, 0, -.3)).rotation.z = Math.PI / 2; key.visible = false;
  return { g, body, legs, arms, head, lights, eyeM, bulb, key, mouth };
}
function trainCar(c, col, roof, eng) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const cm = M(col, { r: .5 }), rm = M(roof, { r: .5 }), bk = M(0x263238, { r: .5 });
  g.add(at(box(2.2, .3, 1.4, bk), 0, .55, 0));
  if (eng) { put(g, at(cyl(.62, .62, 1.4, cm, 20), .35, 1.25, 0)).rotation.z = Math.PI / 2; g.add(at(box(.9, 1.5, 1.4, cm), -.55, 1.45, 0)); g.add(at(box(1.1, .12, 1.6, rm), -.55, 2.26, 0)); g.add(at(cyl(.16, .22, .6, bk, 12), .75, 2.1, 0)); g.add(at(sph(.2, M(0xfff59d, { e: 0xfff59d, ei: .8 }), 10), 1.06, 1.3, 0)); for (const z of [-.46, .46]) g.add(at(box(.5, .5, .05, M(0xb3e5fc, { r: .2 })), -.55, 1.65, z)); }
  else { g.add(at(box(2.0, .9, 1.4, cm), 0, 1.15, 0)); g.add(at(box(1.8, .08, 1.2, M(0xffe0b2)), 0, 1.6, 0)); }
  for (const x of [-.7, .7]) for (const z of [-.72, .72]) { const w = at(cyl(.34, .34, .14, M(0xffc107, { r: .4, m: .4 }), 16), x, .38, z); w.rotation.x = Math.PI / 2; g.add(w); }
  return g;
}
function teddy(c, s = 1) {
  const { THREE, M, sph, cyl, at, box } = c; const g = new THREE.Group(); const fur = M(0xb5835a, { r: .95 }), lt = M(0xe6c39a, { r: .95 });
  const bd = at(sph(.95 * s, fur, 20), 0, 1.0 * s, 0); bd.scale.set(1, 1.1, .9); g.add(bd); put(g, at(sph(.55 * s, lt, 16), 0, .95 * s, .55 * s)).scale.set(1, 1.1, .5);
  for (const k of [-1, 1]) { const lg = at(sph(.42 * s, fur, 14), k * .55 * s, .35 * s, .55 * s); lg.scale.set(1, .8, 1.4); g.add(lg); put(g, at(sph(.22 * s, lt, 10), k * .55 * s, .35 * s, 1.08 * s)).scale.set(1, 1, .4); }
  const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .85 * s, 1.5 * s, .1); g.add(p); const a = at(sph(.32 * s, fur, 12), 0, -.45 * s, .1 * s); a.scale.set(1, 1.6, 1); p.add(a); return p; });
  const head = new THREE.Group(); head.position.y = 2.35 * s; g.add(head); head.add(sph(.72 * s, fur, 20)); put(head, at(sph(.32 * s, lt, 14), 0, -.15 * s, .55 * s)).scale.set(1, .8, .7); head.add(at(sph(.1 * s, M(0x3e2723), 10), 0, -.05 * s, .82 * s));
  for (const k of [-1, 1]) { head.add(at(sph(.27 * s, fur, 12), k * .55 * s, .55 * s, 0)); head.add(at(sph(.15 * s, lt, 10), k * .55 * s, .55 * s, .12 * s)); head.add(at(sph(.07 * s, M(0x212121), 8), k * .25 * s, .12 * s, .62 * s)); }
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(.12 * s, .025 * s, 6, 12, Math.PI), M(0x3e2723)); mouth.position.set(0, -.3 * s, .7 * s); head.add(mouth);
  const bow = M(0xe91e63, { r: .5 }); for (const k of [-1, 1]) { const b = at(sph(.18 * s, bow, 10), k * .18 * s, 1.72 * s, .45 * s); b.scale.set(1.3, .8, .5); g.add(b); }
  return { g, arms, head, mouth };
}
function flower(c, col, h) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); g.add(at(cyl(.06, .08, h, M(0x388e3c, { r: .8 }), 6), 0, h / 2, 0)); const lf = at(sph(.22, M(0x43a047, { r: .8 }), 8), .2, h * .4, 0); lf.scale.set(1.4, .3, .7); g.add(lf); const pm = M(col, { r: .6 }); for (let k = 0; k < 5; k++) { const a = k * 1.2566; const p = at(sph(.24, pm, 10), Math.cos(a) * .26, h, Math.sin(a) * .26); p.scale.set(1, .45, 1); g.add(p); } g.add(at(sph(.17, M(0xfff59d, { r: .5 }), 10), 0, h + .05, 0)); return g; }
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function duck(c) { const m = c.MD && c.MD('duck'); if (!m) return duckOld(c); const g = new c.THREE.Group(); g.add(m); return g; }
function duckOld(c) { const { THREE, M, sph, at, box } = c; const g = new THREE.Group(); const y = M(0xffeb3b, { r: .4 }); const b = at(sph(.35, y, 12), 0, .2, 0); b.scale.set(1.3, .8, 1); g.add(b); g.add(at(sph(.22, y, 12), .3, .55, 0)); g.add(at(box(.2, .06, .12, M(0xff7043)), .55, .52, 0)); for (const k of [-1, 1]) g.add(at(sph(.04, M(0x212121), 6), .43, .62, k * .1)); return g; }
const FADE_W = c => { const f = fader(c); f.material.color.setHex(0xffffff); return f; };

/* ===================== 방 1: 장난감 가게 바닥 ===================== */
const TR = 5.4, STATION = Math.PI / 2;   // 선로 반지름, 역 자리(남쪽)
const trackXZ = th => [Math.cos(th) * TR, Math.sin(th) * TR + 1.2];
const room1 = {
  id: 'shop', name: '장난감 가게 바닥',
  bounds: { type: 'rect', hw: 12.6, hd: 8.6 },
  start: { x: -1.0, z: 8.0, yaw: .3 }, backStart: { x: 1.6, z: 7.9, yaw: 0 },
  bg: 0x1a1430, exposure: 1.15, models: ['dino', 'duck'], decoys: ['horse', 'dino', 'register', 'window'],
  sparkY: { memo: 1.2, blocks: 4.2, robot: 4.2, shapes: 3.4, train: 3.0 },
  intro: '🧸 <b>장난감 가게 바닥</b><br>앗! 오르골 태엽을 감았더니 내가 장난감만큼 작아졌어요! 블록이 집채만 하고… 저쪽에서 <b>쿵… 쿵…</b> 무언가 걸어와요!',
  hints: [
    '발밑의 <b>커다란 쪽지</b>를 먼저 읽어요. 북동쪽의 <b>블록 탑</b>에서 블록이 모두 몇 개인지 세어 봐요. 쿵쿵 걷는 괴물에게 가까이 가 보면 등에 무언가 비어 있어요.',
    '블록 탑을 풀면 <b>태엽 열쇠</b>가 나와요. 태엽 열쇠를 아래에서 골라 쿵쿵 괴물을 눌러요. 서쪽 <b>모양 상자</b>에는 동그라미 모양만 넣어요.',
    '블록은 <b>8</b>개. 동그라미 모양은 <b>공·동전·도넛</b>. 깡통이에게 태엽을 감아 주면 기관사가 돼요. 그다음 <b>기차</b>를 타요!',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(1101);
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    P.add(new THREE.HemisphereLight(0xfff1dc, 0x4a3a52, .75)); P.add(new THREE.AmbientLight(0x6a5a7a, .35));
    /* 바닥(큰 나무 마루) */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(28, 20), M(0xffffff, { r: .7, map: plankTex(c, [3, 2], [196, 146, 96], { n: 6 }) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    /* 벽지 */
    const wp = c.ctex(512, 512, (g, w, h) => { g.fillStyle = '#ffe9ef'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffd6e2' : '#ffe9ef'; g.fillRect(i * 64, 0, 32, h); } g.fillStyle = 'rgba(255,193,7,.55)'; for (let i = 0; i < 18; i++) { const x = rr() * w, y = rr() * h; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, q = k % 2 ? 6 : 14; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); } }, [3, 1]);
    const wM = M(0xffffff, { r: .9, map: wp }), base = M(0x8d6e63, { r: .6 });
    S.add(plane(c, 28, 13, wM, 0, 6.5, -9.6, 0)); S.add(plane(c, 28, 13, wM, 0, 6.5, 9.6, Math.PI)); S.add(plane(c, 20, 13, wM, 13.6, 6.5, 0, -Math.PI / 2));
    S.add(plane(c, 6, 13, wM, -13.6, 6.5, -6.6, Math.PI / 2)); S.add(plane(c, 6, 13, wM, -13.6, 6.5, 6.6, Math.PI / 2)); S.add(plane(c, 8, 3.4, wM, -13.6, 11.3, 0, Math.PI / 2)); S.add(plane(c, 8, 2.4, wM, -13.6, 1.2, 0, Math.PI / 2));
    for (const [w, x, z, ry] of [[28, 0, -9.55, 0], [28, 0, 9.55, Math.PI], [20, 13.55, 0, -Math.PI / 2]]) S.add(plane(c, w, .9, base, x, .45, z, ry));
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(28, 20), M(0x2a2238, { r: 1 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = 13; S.add(ceil);
    /* 서쪽 큰 창: 밤거리와 달 */
    const street = screen(c, 8, 7.2, 512, 460, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1440'); gr.addColorStop(.7, '#2a3470'); gr.addColorStop(1, '#3b2f4f'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,255,240,${.3 + rr() * .7})`; g.fillRect(rr() * w, rr() * h * .5, 2, 2); } g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(380, 90, 40, 0, 7); g.fill(); for (let i = 0; i < 7; i++) { const bw = 50 + rr() * 30, bh = 90 + rr() * 120, x = i * 74; g.fillStyle = '#1c1830'; g.fillRect(x, h - bh, bw, bh); g.fillStyle = 'rgba(255,214,120,.85)'; for (let y = h - bh + 12; y < h - 14; y += 22) for (let xx = x + 8; xx < x + bw - 10; xx += 16) if (rr() < .45) g.fillRect(xx, y, 8, 10); } });
    street.position.set(-13.55, 6.2, 0); street.rotation.y = Math.PI / 2; S.add(street);
    const frM = M(0xffffff, { r: .5 }); for (const z of [-4.05, 0, 4.05]) S.add(at(box(.3, 7.4, .3, frM), -13.5, 6.1, z)); for (const y of [2.45, 9.8]) S.add(at(box(.4, .3, 8.4, frM), -13.45, y, 0)); S.add(at(box(.5, .2, 8.4, frM), -13.3, 2.3, 0));
    const wH = new THREE.Group(); wH.position.set(-12.6, 0, 0); P.add(wH); wH.add(hitBox(c, .6, 6, 6)); obj('window', wH, [-11.4, 0], '큰 창문', 2.4);
    /* 북쪽 벽: 거대한 진열 선반 */
    const shM = M(0xa1887f, { r: .7 }); for (const y of [3.4, 7.0, 10.4]) S.add(at(box(26, .35, 2.2, shM), 0, y, -8.5)); for (const x of [-12.8, -4.3, 4.3, 12.8]) S.add(at(box(.35, 12, 2.2, shM), x, 6, -8.5));
    const boxCols = [0xef5350, 0x42a5f5, 0x66bb6a, 0xffca28, 0xab47bc, 0x26c6da, 0xff7043]; for (const y of [3.6, 7.2, 10.6]) { let x = -12.3; while (x < 12.2) { const w = 1.4 + rr() * 1.8, h = 1.4 + rr() * 1.8; if (Math.abs(x + w / 2 + 4.3) > .5 && Math.abs(x + w / 2 - 4.3) > .5) { S.add(at(box(w - .15, h, 1.6, M(boxCols[Math.floor(rr() * 7)], { r: .6 })), x + w / 2, y + h / 2 + .17, -8.4)); } x += w; } }
    for (let i = 0; i < 6; i++) S.add(at(sph(.7, M(boxCols[i], { r: .4 }), 16), -10 + i * 4, 11.9, -8.5));
    /* 동쪽: 계산대와 금전 등록기 */
    S.add(at(box(2.6, 4.2, 9, M(0xd7a86e, { r: .6 })), 12.2, 2.1, -2.5)); S.add(at(box(2.9, .3, 9.3, M(0x6d4c41, { r: .5 })), 12.1, 4.35, -2.5)); col(11.6, -6, 1.3); col(11.6, -2.5, 1.3); col(11.6, 1, 1.3);
    const reg = new THREE.Group(); reg.position.set(12.0, 4.5, -1.5); P.add(reg); reg.add(at(box(2.0, 1.6, 2.2, M(0x546e7a, { r: .35, m: .5 })), 0, .8, 0)); reg.add(at(box(.1, .6, 1.6, M(0x000000, { e: 0x69f0ae, ei: .6 })), -1.02, 1.3, 0)); for (let i = 0; i < 9; i++) reg.add(at(box(.3, .1, .3, M(0xeceff1)), -.6 + (i % 3) * .35 - .2, 1.62, -.4 + Math.floor(i / 3) * .4));
    const regH = new THREE.Group(); regH.position.set(11.0, 0, -1.5); P.add(regH); regH.add(hitBox(c, 1, 6, 3)); obj('register', regH, [9.6, -1.5], '금전 등록기', 2.4);
    /* 천장 등과 불빛 */
    for (const [x, z] of [[-6, -2], [6, -2], [0, 5]]) { S.add(at(cyl(.03, .03, 3, M(0x333333), 4), x, 11.5, z)); S.add(at(sph(.8, M(0xfff3c4, { e: 0xffe08a, ei: 1.4 }), 16), x, 9.9, z)); const L = new THREE.PointLight(0xffe3b0, 26, 20, 1.3); L.position.set(x, 9.2, z); P.add(L); }
    const moonL = new THREE.PointLight(0x9fb4ff, 8, 16, 1.3); moonL.position.set(-11, 6, 0); P.add(moonL);
    /* 가운데 둥근 깔개 + 기차 선로 */
    const rug = new THREE.Mesh(new THREE.CircleGeometry(7.2, 48), M(0xffffff, { r: 1, map: c.ctex(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#4fc3f7', '#ffffff', '#ffb74d', '#ffffff', '#81c784', '#ffffff', '#f06292', '#ffffff'][i]; g.beginPath(); g.arc(256, 256, 256 - i * 32, 0, 7); g.fill(); } }) })); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .01, 1.2); S.add(rug);
    const tie = M(0x6d4c41, { r: .8 }), rail = M(0xb0bec5, { r: .3, m: .7 });
    for (let i = 0; i < 48; i++) { const th = i / 48 * Math.PI * 2; const [x, z] = trackXZ(th); const t = at(box(1.7, .1, .3, tie), x, .06, z); t.rotation.y = -th; S.add(t); }
    for (const rr2 of [TR - .52, TR + .52]) { const tor = new THREE.Mesh(new THREE.TorusGeometry(rr2, .07, 6, 96), rail); tor.rotation.x = Math.PI / 2; tor.position.set(0, .16, 1.2); S.add(tor); }
    /* 역(남쪽) */
    const [sx, sz] = trackXZ(STATION); const a0 = STATION - .99; const st = new THREE.Group(); st.position.set(Math.cos(a0) * (TR + 2.1), 0, Math.sin(a0) * (TR + 2.1) + 1.2); st.rotation.y = -a0 + Math.PI / 2; P.add(st);
    st.add(at(box(3.0, .4, 2.0, M(0xffcc80, { r: .7 })), 0, .2, 0)); for (const x of [-1.3, 1.3]) st.add(at(cyl(.08, .08, 2.6, M(0xe53935), 8), x, 1.5, -.6)); st.add(at(box(3.2, .2, 1.6, M(0x1e88e5, { r: .5 })), 0, 2.85, -.5));
    const stl = label(c, 2.2, .42, '🚂 장난감 기차역', '#ffffff', '#1e88e5', 34); stl.position.set(0, 3.25, -.5); st.add(stl);
    /* 기차 */
    r.train = new THREE.Group(); P.add(r.train); r.cars = [trainCar(c, 0xe53935, 0x263238, true), trainCar(c, 0x1e88e5, 0x263238, false), trainCar(c, 0xfdd835, 0x263238, false)]; r.cars.forEach(cr => r.train.add(cr));
    r.smoke = []; const smT = glowTex(c, '235,235,245'); for (let i = 0; i < 8; i++) { const s = sprite(c, smT, .6, .0, false); P.add(s); r.smoke.push(s); }
    r.th = STATION - .55; for (let i = 0; i < 3; i++) { const [px, pz] = trackXZ(r.th - i * .44); col(px, pz, 1.0); } const tH = new THREE.Group(); tH.position.set(sx, 0, sz); P.add(tH); tH.add(hitBox(c, 3, 2.6, 2)); obj('train', tH, [sx + 1.6, sz + 1.9], '장난감 기차', 3.0);
    /* 블록 탑 (북동쪽) */
    const bt = new THREE.Group(); bt.position.set(8.2, 0, -4.2); P.add(bt); const bs = 1.25;
    BLOCK_POS.forEach(([x, y], i) => { const b = bigBlock(c, bs, parseInt(BLOCK_COLS[i].slice(1), 16)); b.position.set((x - 1.5) * bs * 1.02, y * bs, 0); b.rotation.y = (rr() - .5) * .2; bt.add(b); });
    col(8.2, -4.2, 2.8); obj('blocks', bt, [8.0, -1.0], '거대한 블록 탑', 3.0);
    /* 모양 상자 (서쪽) + 주변의 커다란 물건들 */
    const sb = new THREE.Group(); sb.position.set(-8.4, 0, -2.6); P.add(sb); sb.add(at(box(3.2, 2.2, 3.2, M(0x42a5f5, { r: .5 })), 0, 1.1, 0)); sb.add(at(box(3.4, .25, 3.4, M(0xffca28, { r: .5 })), 0, 2.32, 0));
    const holeM = M(0x0d1b2a, { r: 1 }); sb.add(at(cyl(.5, .5, .03, holeM, 24), -.8, 2.46, -.6)); sb.add(at(box(.9, .03, .9, holeM), .8, 2.46, -.6)); { const tri = new THREE.Mesh(new THREE.CircleGeometry(.6, 3), holeM); tri.rotation.x = -Math.PI / 2; tri.position.set(0, 2.47, .8); sb.add(tri); }
    r.balloon = new THREE.Group(); r.balloon.add(at(sph(.55, M(0xe53935, { r: .25 }), 18), 0, 0, 0)); r.balloon.add(at(cyl(.01, .01, 1.6, M(0xffffff), 4), 0, -1.3, 0)); r.balloon.children[0].scale.y = 1.15; r.balloon.position.set(-8.4, 2.3, -2.6); r.balloon.visible = false; P.add(r.balloon);
    col(-8.4, -2.6, 2.3); obj('shapes', sb, [-6.0, -1.2], '모양 상자', 3.0);
    const lie = (o, x, z) => { o.position.set(x, 0, z); S.add(o); col(x, z, .7); };
    { const b = new THREE.Group(); b.add(at(sph(.6, M(0xffffff, { r: .5, map: c.ctex(128, 64, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#212121'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(i * 24 + 10, i % 2 ? 20 : 44, 9, 0, 7); g.fill(); } }) }), 18), 0, .6, 0)); lie(b, -5.6, -4.6); }
    { const d = new THREE.Group(); d.add(at(box(1.1, 1.1, 1.1, M(0xffffff, { r: .4 })), 0, .55, 0)); for (const [x, y] of [[0, 0], [-.25, .25], [.25, -.25]]) d.add(at(sph(.09, M(0xe53935), 8), x, .55 + y, .56)); d.rotation.y = .5; lie(d, -10.9, -5.6); }
    { const cn = new THREE.Group(); const cm = at(cyl(.65, .65, .14, M(0xffca28, { r: .3, m: .7 }), 24), 0, .07, 0); cn.add(cm); lie(cn, -11.2, .4); }
    { const gb = new THREE.Group(); gb.add(at(box(1.1, 1.0, 1.1, M(0xab47bc, { r: .5 })), 0, .5, 0)); gb.add(at(box(1.14, 1.02, .2, M(0xffeb3b)), 0, .5, 0)); gb.add(at(box(.2, 1.02, 1.14, M(0xffeb3b)), 0, .5, 0)); gb.rotation.y = .3; lie(gb, -6.0, .6); }
    { const dn = new THREE.Mesh(new THREE.TorusGeometry(.48, .26, 12, 24), M(0xf8bbd0, { r: .6 })); dn.rotation.x = Math.PI / 2; dn.position.y = .26; const g = new THREE.Group(); g.add(dn); lie(g, -9.6, 1.6); }
    { const tg = new THREE.Group(); const tri = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, .5, 3), M(0xffffff, { r: .8 })); tri.rotation.x = Math.PI / 2; tri.position.y = .65; tg.add(tri); const nori = at(box(.6, .5, .52, M(0x1b2a1b)), 0, .2, 0); tg.add(nori); lie(tg, -11.4, -3.0); }
    /* 흔들 목마 (남서쪽) */
    const hs = new THREE.Group(); hs.position.set(-9.2, 0, 5.2); P.add(hs); r.horse = new THREE.Group(); hs.add(r.horse); const hm = M(0xffffff, { r: .6 }), hr = M(0xe53935, { r: .6 });
    for (const z of [-.6, .6]) { const rk = new THREE.Mesh(new THREE.TorusGeometry(2.0, .1, 6, 24, Math.PI * .55), M(0x8d6e63, { r: .6 })); rk.rotation.z = Math.PI + Math.PI * .225; rk.position.set(0, 2.05, z); r.horse.add(rk); }
    r.horse.add(at(box(2.4, .9, .9, hm), 0, 1.3, 0)); put(r.horse, at(box(.6, 1.3, .6, hm), 1.1, 2.0, 0)).rotation.z = -.4; r.horse.add(at(box(.9, .5, .55, hm), 1.55, 2.55, 0)); put(r.horse, at(box(.15, 1.0, .3, hr), .85, 2.3, 0)).rotation.z = -.4; r.horse.add(at(box(.6, .1, 1.0, hr), -.1, 1.8, 0)); for (const x of [-.9, .9]) for (const z of [-.3, .3]) r.horse.add(at(box(.22, .7, .22, hm), x, .7, z));
    col(-9.2, 5.2, 1.8); obj('horse', hs, [-7.0, 5.6], '흔들 목마', 2.6);
    /* 공룡 인형 (남동쪽) */
    const dinoM = c.MD ? c.MD('dino') : null; const dino = new THREE.Group(); dino.position.set(9.4, 0, 5.6); dino.rotation.y = -2.4; P.add(dino); if (dinoM) { dinoM.scale.setScalar(1.15); r.dHead = dinoM; dino.add(dinoM); } else { const gm = M(0x66bb6a, { r: .8 });
    put(dino, at(sph(1.1, gm, 16), 0, 1.4, 0)).scale.set(1.3, 1, 1); r.dHead = new THREE.Group(); r.dHead.position.set(0, 2.9, .9); dino.add(r.dHead); r.dHead.add(at(box(.9, .8, 1.2, gm), 0, 0, .3)); r.dHead.add(at(box(.85, .2, 1.0, M(0xffffff)), 0, -.3, .4)); for (const k of [-1, 1]) r.dHead.add(at(sph(.1, M(0x212121), 8), k * .3, .25, .7)); put(dino, at(box(.6, 1.4, .6, gm), 0, 2.2, .6)).rotation.x = .3;
    for (let i = 0; i < 5; i++) dino.add(at(new THREE.Mesh(new THREE.ConeGeometry(.22, .5, 4), M(0xffb74d)), 0, 2.4 - i * .25, -.2 - i * .4)); { const tl = at(new THREE.Mesh(new THREE.ConeGeometry(.5, 2.2, 8), gm), 0, 1.0, -1.9); tl.rotation.x = -1.3; dino.add(tl); } for (const k of [-1, 1]) dino.add(at(box(.5, .8, .6, gm), k * .6, .4, .1)); }
    col(9.4, 5.6, 1.6); obj('dino', dino, [7.4, 4.6], '공룡 인형', 2.6);
    /* 큰 쪽지(발밑) */
    const memo = new THREE.Group(); memo.position.set(-3.4, 0, 7.2); memo.rotation.y = .3; P.add(memo); const pm = screen(c, 1.9, 1.3, 256, 176, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); g.strokeStyle = '#bcaaa4'; g.lineWidth = 2; for (let y = 40; y < h; y += 26) { g.beginPath(); g.moveTo(10, y); g.lineTo(w - 10, y); g.stroke(); } TXT(g, '오르골 사용법', w / 2, 24, 22, '#c2185b'); TXT(g, '태엽을 감으면… 쏙!', w / 2, 70, 20, '#5d4037'); TXT(g, '🐾', w - 30, h - 24, 26); });
    pm.rotation.x = -Math.PI / 2; pm.position.y = .03; memo.add(pm); memo.add(hitBox(c, 1.9, .3, 1.3)); obj('memo', memo, [-2.6, 8.3], '커다란 쪽지', 2.4);
    /* 팽이·모빌·장난감 비행기(움직이는 것들) */
    r.top = new THREE.Group(); r.top.position.set(5.4, 0, -6.9); P.add(r.top); { const tp = new THREE.Mesh(new THREE.ConeGeometry(.8, 1.2, 16), M(0xff7043, { r: .4 })); tp.rotation.x = Math.PI; tp.position.y = .7; r.top.add(tp); r.top.add(at(cyl(.85, .85, .2, M(0x7e57c2), 16), 0, 1.3, 0)); r.top.add(at(cyl(.06, .06, .6, M(0x5d4037), 6), 0, 1.65, 0)); } col(5.4, -6.9, .9);
    r.plane = new THREE.Group(); P.add(r.plane); { const pl = r.plane; put(pl, at(cyl(.25, .15, 2.2, M(0xffca28), 10), 0, 0, 0)).rotation.z = Math.PI / 2; pl.add(at(box(.6, .06, 2.6, M(0xe53935)), .1, 0, 0)); pl.add(at(box(.3, .5, .06, M(0xe53935)), -1.0, .25, 0)); r.prop = at(box(.06, 1.0, .12, M(0x37474f)), 1.12, 0, 0); pl.add(r.prop); r.planeStr = rod(c, [0, 13, 0], [0, 9, 0], .01, M(0xffffff), 3); P.add(r.planeStr); }
    /* 깡통이 (쿵쿵 괴물) + 벽 그림자 */
    r.rob = robot(c); r.rob.g.scale.setScalar(1.75); r.rob.g.position.set(-1, 0, -5.8); P.add(r.rob.g); const roH = new THREE.Group(); roH.position.set(0, 0, -5.8); P.add(roH); roH.add(hitBox(c, 8, 6, 2.4)); obj('robot', roH, [0, -3.2], '쿵쿵 걷는 괴물', 3.8);
    r.shadow = new THREE.Mesh(new THREE.PlaneGeometry(5, 9), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .45, depthWrite: false, map: c.ctex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(34, 70, 60, 80); g.fillRect(40, 20, 48, 46); g.fillRect(60, 0, 8, 20); g.fillRect(14, 80, 18, 70); g.fillRect(96, 80, 18, 70); g.fillRect(40, 150, 20, 100); g.fillRect(68, 150, 20, 100); }) }));
    r.shadow.position.set(0, 6.6, -7.3); P.add(r.shadow);
    r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    memo(a) { a.done('memo'); a.look('📝 커다란 쪽지 — 오르골 사용법', `<div class="paper" style="line-height:1.8"><b>요술 오르골 사용법</b><br>① 태엽을 감으면 <b>쏙!</b> 장난감만큼 작아져요.<br>② 원래대로 돌아가려면 <b>자정 종이 울리기 전에</b> 진열대 위 <b>놀이 정원의 오르골 무대</b>에 올라서요.<br>③ 놀이 정원까지는 <b>장난감 기차</b>를 타고 가요.<br><span style="float:right">— ${PAW}</span></div><p class="small">쪽지 끝에 사람 글씨 대신 <b>곰 발바닥 도장</b>이 찍혀 있어요. 누가 썼을까요?</p>`, 'memo'); },
    blocks(a, sel) {
      if (a.flag('blocks')) { a.toast('블록 탑 맨 아래에서 태엽 열쇠를 꺼냈어요.', 1500); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🧱 거대한 블록 탑', intro: `${blocksSVG()}<p>블록 탑 아래 종이: “블록이 <b>모두 몇 개</b>인지 세면 선물이 나와요!”</p><p class="small">하나씩 손가락으로 짚으며 세어 봐요.</p>`, placeholder: '숫자', max: 2, answer: ['8', '08'],
        wrong: v => { const s = String(v).trim(); return s === '7' ? '하나를 빠뜨렸어요. 맨 위 블록도 세었나요?' : s === '9' ? '하나를 두 번 셌어요. 짚은 블록은 다시 세지 않아요.' : s === '4' || s === '3' ? '한 줄만 세었어요. 위에 쌓인 블록도 모두 세어요!' : null; },
        ok: '딩동댕! 블록 탑 아래 서랍에서 커다란 태엽 열쇠가 쑥 나왔어요!', onSolve: () => { a.setFlag('blocks'); a.done('blocks'); setTimeout(() => a.give('windup', '커다란 황금 태엽 열쇠예요. 무언가를 움직이게 해요.'), 900); } });
    },
    robot(a, sel) {
      if (a.flag('wound')) { a.toast(a.flag('ride') ? '깡통이: “칙칙폭폭, 출발이다!”' : '깡통이: “나는 기관사! 기차에 타면 진열대 위 놀이 정원까지 데려다줄게. 삐빅!”', 2400); return; }
      if (sel === 'windup') { a.take('windup'); a.setFlag('wound'); a.done('robot'); const r = a.refsOf(0); if (r) r.wT = 0; a.toast('끼릭 끼릭 끼릭… 태엽을 힘껏 감았어요!', 2000);
        setTimeout(() => a.look('🤖 쿵쿵 괴물의 정체!', '<div class="paper" style="line-height:1.8">눈에 불이 반짝 켜지더니 괴물이 손을 흔들어요.<br><i>“삐빅! 고마워! 나는 깡통 로봇 <b>깡통이</b>야. 태엽 열쇠를 잃어버려서 힘이 하나도 없었어. 그래서 <b>쿵… 쿵…</b> 비틀비틀 걸었던 거야. 무섭게 해서 미안해!”</i><br><i>“나는 원래 이 가게 <b>장난감 기차의 기관사</b>야. 기차역에서 기다릴게. 놀이 정원에 가려면 기차를 타!”</i></div><p class="small">괴물이 아니라 길 잃은 장난감 친구였어요.</p>', 'robot'), 2600); return; }
      if (sel) { a.wrongItem(); return; }
      a.look('👾 쿵쿵 걷는 괴물?!', '<div class="paper">집채만 한 깡통 괴물이 <b>쿵… 쿵…</b> 비틀비틀 걸어요. 벽에는 무시무시한 그림자가!<br>그런데 가까이서 보니 눈빛이 깜빡깜빡 꺼져 가고, 목소리가 아주 작아요.<br><i>“끼…익… 태…엽… 내… 태엽…”</i><br>등에 <b>열쇠 구멍</b>이 텅 비어 있어요.</div><p class="small">무언가를 끼워 감아 주면 힘이 날 것 같아요.</p>', 'robot0');
    },
    shapes(a, sel) {
      if (a.flag('shapes')) { a.toast('모양 상자 뚜껑이 열려 있어요.', 1400); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '🔵 모양 상자', intro: '<div class="paper">상자 뚜껑의 글씨: “<b>동그라미(○) 모양</b>인 물건만 <b>모두</b> 골라 넣으면 뚜껑이 열려요!”</div><p class="small">상자 둘레에 커다란 물건들이 굴러다녀요. 굴러가는 것, 둥근 것을 찾아요.</p>', items: [{ k: 'ball', n: '축구공', e: '⚽' }, { k: 'dice', n: '주사위', e: '🎲' }, { k: 'coin', n: '동전', e: '🪙' }, { k: 'gift', n: '선물 상자', e: '🎁' }, { k: 'donut', n: '도넛', e: '🍩' }, { k: 'tri', n: '삼각 김밥', e: '🍙' }], need: ['ball', 'coin', 'donut'],
        ok: '퐁! 뚜껑이 열리더니 빨간 풍선이 둥실 떠올랐어요!', onSolve: () => { a.setFlag('shapes'); a.done('shapes'); const r = a.refsOf(0); if (r) r.bT = 0; setTimeout(() => a.give('balloon', '빨간 풍선이에요. 누군가에게 선물하면 좋아할 것 같아요.'), 2200); } });
    },
    train(a, sel) {
      if (a.flag('ride')) return;
      if (sel) { a.wrongItem(); return; }
      if (!a.flag('wound')) { a.toast('기차가 멈춰 있어요. 기관사 자리가 텅 비었어요. “기관사 깡통이는 어디 갔지?”', 2600); return; }
      a.setFlag('ride'); const r = a.refsOf(0); if (r) r.rT = 0; a.toast('기차에 올라탔어요! 깡통이: “칙칙폭폭, 출발!”', 2200);
    },
    horse(a) { a.toast('흔들흔들~ 목마가 혼자 흔들려요. 너무 커서 올라탈 수가 없어요!', 2000); },
    dino(a) { a.beep(110, .5, 'sawtooth', .06); a.toast('크아앙! …하고 소리 나는 공룡 인형이에요. 배를 누르면 소리가 나요.', 2000); },
    register(a) { a.toast('띵! 금전 등록기예요. 가게 문은 열쇠가 없어서 열 수 없어요.', 1800); },
    window(a) { a.toast('창밖은 깜깜한 밤. 달이 둥실 떠 있어요. 자정 전에 서둘러야 해요!', 2000); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 0);
    /* 팽이·비행기·목마·공룡 */
    r.top.rotation.y += dt * 9; r.top.rotation.z = Math.sin(tt * 2) * .06; const pa = tt * .35; r.plane.position.set(Math.cos(pa) * 3.2, 8.6 + Math.sin(tt) * .2, Math.sin(pa) * 3.2 + 1); r.plane.rotation.y = -pa; r.prop.rotation.x += dt * 30; r.planeStr.position.set(r.plane.position.x, 11, r.plane.position.z);
    r.horse.rotation.z = Math.sin(tt * 1.4) * .12; if (r.dHead) r.dHead.rotation.x = Math.sin(tt * .8) * (r.dHead.isGroup && r.dHead.children.length > 4 ? .03 : .12);
    /* 깡통이 */
    const R = r.rob, wound = a.flag('wound');
    if (!wound) { const ph = tt * .22; const x = Math.sin(ph) * 2.8; const dir = Math.cos(ph) > 0 ? 1 : -1; R.g.position.set(x, 0, -5.8); R.g.rotation.y = dir * Math.PI / 2 * .8; const st = Math.sin(tt * 2.6); R.legs[0].rotation.x = st * .35; R.legs[1].rotation.x = -st * .35; R.arms[0].rotation.x = -st * .4; R.arms[1].rotation.x = st * .4; R.body.rotation.z = Math.sin(tt * 1.3) * .06; R.head.rotation.z = Math.sin(tt * .7) * .2; R.eyeM.emissiveIntensity = .1 + .3 * Math.max(0, Math.sin(tt * 3)); R.bulb.emissiveIntensity = .1;
      r.shadow.position.x = x * 1.4; r.shadow.scale.set(1.5, 1.5 + Math.sin(tt * 2.6) * .03, 1); r.shadow.material.opacity = .42;
      const n = Math.floor(tt / 1.2); if (live && r.st !== n) { r.st = n; const d = Math.hypot((S.x ?? 0) - x, (S.z ?? 0) + 5.8); if (d < 14) a.beep(55, .18, 'square', .05 * (1 - d / 14)); if (!r.warned && d < 9) { r.warned = 1; a.toast('쿵… 쿵… 거대한 괴물이 다가와요!', 2000); } } }
    else { if (r.wT === undefined) r.wT = 9; r.wT += dt; const t = r.wT; R.key.visible = true; R.key.rotation.z += dt * (t < 3 ? 10 : 2); R.eyeM.emissiveIntensity = 1.2; R.bulb.emissiveIntensity = 1 + Math.sin(tt * 6) * .5; R.lights.forEach((m, i) => m.emissiveIntensity = .6 + .6 * Math.sin(tt * 5 + i));
      r.shadow.material.opacity = Math.max(0, .42 - t * .2);
      if (t < 3) { R.g.position.y = Math.abs(Math.sin(t * 6)) * .25; R.arms[0].rotation.x = -2.6 + Math.sin(t * 9) * .3; R.arms[1].rotation.x = -2.6 - Math.sin(t * 9) * .3; R.body.rotation.z = 0; }
      else if (!modalOn() || r.walking) { r.walking = 1; if (r.w0 === undefined) { r.w0 = t; r.from = [R.g.position.x, R.g.position.z]; } const [sx, sz] = trackXZ(STATION); const to = [sx + 2.4, sz - .9]; const u = sm(t - r.w0, 0, 6); R.g.position.set(r.from[0] + (to[0] - r.from[0]) * u, 0, r.from[1] + (to[1] - r.from[1]) * u); R.g.rotation.y = u < 1 ? Math.atan2(to[0] - r.from[0], to[1] - r.from[1]) : -Math.PI / 2; const st = u < 1 ? Math.sin(tt * 5) : 0; R.legs[0].rotation.x = st * .4; R.legs[1].rotation.x = -st * .4; R.arms[0].rotation.x = u < 1 ? -st * .4 : -.3; R.arms[1].rotation.x = u < 1 ? st * .4 : -2.4 + Math.sin(tt * 4) * .3; R.g.scale.setScalar(1.75 - 1.2 * sm(t - r.w0, 4, 6)); } }
    /* 풍선 떠오르기 */
    if (a.flag('shapes')) { if (r.bT === undefined) r.bT = 9; r.bT += dt; const t = r.bT; r.balloon.visible = t < 2.4; r.balloon.position.y = 2.3 + sm(t, 0, 2) * 2.4; r.balloon.rotation.z = Math.sin(tt * 3) * .1; }
    /* 기차 */
    let th = r.th; const ride = a.flag('ride'); if (ride) { if (r.rT === undefined) r.rT = 0; r.rT += dt; }
    const t = r.rT || 0; if (ride) th = STATION - .55 + 2 * Math.PI * 1.15 * sm(t, .8, 9.5);
    r.cars.forEach((cr, i) => { const q = th - i * .44; const [x, z] = trackXZ(q); cr.position.set(x, 0, z); cr.rotation.y = -q - Math.PI / 2; cr.position.y = ride ? Math.abs(Math.sin(tt * 14 + i)) * .03 + sm(t, 6.2, 9.6) * 3.2 : 0; });
    if (wound && r.rob && r.walking && r.wT - (r.w0 || 0) > 6 && !ride) { const [x, z] = trackXZ(th); R.g.position.set(x, 1.0, z); R.g.rotation.y = -th; }
    if (ride) { const [x, z] = trackXZ(th); R.g.position.set(x, 1.0 + sm(t, 6.2, 9.6) * 3.2, z); R.g.rotation.y = -th; R.arms[1].rotation.x = -2.6 + Math.sin(tt * 6) * .3;
      const q = th - .88; const [cx, cz] = trackXZ(q); const climb = sm(t, 6.2, 9.6) * 3.2; camApply(r, a, { x: cx, z: cz, yaw: Math.PI - q + .12, pitch: -.16 }, 1.35 + climb);
      r.smoke.forEach((s, i) => { const k = ((tt * .9 + i / 8) % 1); const [ex, ez] = trackXZ(th); s.position.set(ex, 2.4 + k * 2.6, ez); s.material.opacity = .55 * (1 - k); s.scale.setScalar(.6 + k * 1.6); });
      const n = Math.floor(t / .35); if (live && r.ch !== n && t < 9.5) { r.ch = n; a.beep(n % 2 ? 180 : 140, .08, 'square', .03); } if (live && !r.whistle && t > .6) { r.whistle = 1; a.beep(880, .5, 'triangle', .05); setTimeout(() => a.beep(990, .6, 'triangle', .05), 500); }
      if (t > 4 && !r.msg) { r.msg = 1; a.toast('칙칙폭폭~ 가게를 한 바퀴 돌아 진열대 위로 올라가요!', 2600); }
      fadeTo(r, sm(t, 8.4, 9.6)); if (t > 9.8 && !r.gone) { r.gone = 1; a.goRoom(1); } }
    else { r.smoke.forEach(s => s.material.opacity = 0); camApply(r, a, null); }
    if (!ride) fadeTo(r, 0);
  },
};

/* ===================== 방 2: 진열대 위 놀이 정원 ===================== */
const room2 = {
  id: 'garden', name: '진열대 위 놀이 정원',
  bounds: { type: 'rect', hw: 9.6, hd: 6.6 },
  start: { x: -5.2, z: 4.6, yaw: -.5 },
  bg: 0x1a1430, exposure: 1.15, models: ['duck'], decoys: ['swing', 'slide', 'pond', 'mill'],
  sparkY: { teddy: 4.4, clock: 6.4, flowers: 2.4, stage: 3.2, train2: 2.8 },
  intro: '🌷 <b>진열대 위 놀이 정원</b><br>기차가 진열대 위에 도착했어요. 멀리 북쪽에 <b>오르골 무대</b>가 보여요! 그런데 무대 앞 작은 문이 잠겨 있어요. 커다란 곰 인형이 훌쩍훌쩍…',
  hints: [
    '동쪽의 <b>곰 인형</b>이 무언가 갖고 싶은가 봐요. 서쪽 <b>시계탑</b>의 문제도 풀어 봐요.',
    '장난감 가게에서 얻은 <b>빨간 풍선</b>을 골라 곰 인형을 눌러요. 시계탑 문제를 풀면 오르골 무대 문 비밀번호 힌트가 나와요. 남쪽 <b>꽃밭</b>의 꽃을 세어요.',
    '시계는 <b>3시</b>. 빨간 꽃 3송이 + 노란 꽃 4송이 = <b>7</b>. 정원 열쇠를 골라 오르골 무대 문을 누르고 7을 넣어요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(1201);
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    P.add(new THREE.HemisphereLight(0xfffbe8, 0x6a7a5a, .9)); P.add(new THREE.AmbientLight(0x7a7090, .3)); const sun = new THREE.DirectionalLight(0xfff0d0, 1.1); sun.position.set(6, 14, 8); P.add(sun);
    /* 진열대(초록 펠트) */
    const felt = new THREE.Mesh(new THREE.PlaneGeometry(21.6, 15.6), M(0xffffff, { r: 1, map: noiseTex(c, [6, 4], [104, 168, 86], 18, 2400, 3) })); felt.rotation.x = -Math.PI / 2; S.add(felt);
    const path = M(0xffffff, { r: 1, map: noiseTex(c, [4, 1], [222, 196, 150], 14, 1600, 3), polygonOffset: true, polygonOffsetFactor: -1 }); for (const [x, z, w, d] of [[-2.5, 4.6, 14, 1.4], [0, 0, 1.5, 9.4], [-3.7, -1.4, 5.8, 1.3]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), path); p.rotation.x = -Math.PI / 2; p.position.set(x, .01, z); S.add(p); }
    S.add(at(box(22, .6, 16, M(0x8d6e63, { r: .6 })), 0, -.31, 0)); S.add(at(box(22.4, .2, 16.4, M(0x6d4c41, { r: .5 })), 0, -.62, 0));
    /* 진열대 아래: 저 멀리 가게 바닥 */
    const far = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), M(0xffffff, { r: .8, map: plankTex(c, [8, 6], [150, 110, 72], { n: 6 }) })); far.rotation.x = -Math.PI / 2; far.position.y = -9; P.add(far);
    const wallF = M(0xffd6e2, { r: 1 }); P.add(plane(c, 80, 40, wallF, 0, 10, 30, Math.PI)); P.add(plane(c, 60, 40, wallF, 32, 10, 0, -Math.PI / 2)); P.add(plane(c, 60, 40, wallF, -32, 10, 0, Math.PI / 2));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), M(0x2a2238, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = 14; P.add(ce);
    /* 북쪽: 그림 배경판(하늘·무지개·언덕) */
    const bd = screen(c, 22, 10, 1024, 466, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#81d4fa'); gr.addColorStop(1, '#e1f5fe'); g.fillStyle = gr; g.fillRect(0, 0, w, h); ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#5e35b1'].forEach((cc, i) => { g.strokeStyle = cc; g.lineWidth = 16; g.beginPath(); g.arc(w / 2, h * 1.05, 380 - i * 16, Math.PI, 0); g.stroke(); }); g.fillStyle = '#fff'; for (const [x, y, s] of [[160, 90, 1], [820, 70, 1.3], [520, 50, .8]]) { g.beginPath(); g.arc(x, y, 30 * s, 0, 7); g.arc(x + 34 * s, y - 14 * s, 38 * s, 0, 7); g.arc(x + 70 * s, y, 28 * s, 0, 7); g.fill(); } g.fillStyle = '#7cb342'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 32) g.lineTo(x, h - 80 - 40 * Math.sin(x / 120)); g.lineTo(w, h); g.fill(); });
    bd.position.set(0, 5, -7.9); S.add(bd); S.add(at(box(22.4, 10.4, .3, M(0x8d6e63)), 0, 5, -8.1));
    /* 울타리 */
    const fm = M(0xffffff, { r: .7 }); for (const s of [-1, 1]) { const f = fence(c, 13.6, .9, fm); f.rotation.y = Math.PI / 2; f.position.set(s * 10.2, 0, 0); S.add(f); } { const f = fence(c, 20.4, .9, fm); f.position.set(0, 0, 7.1); S.add(f); }
    /* 위쪽 등 */
    for (const [x, z] of [[-5, 0], [5, 0]]) { S.add(at(sph(.9, M(0xfff3c4, { e: 0xffe08a, ei: 1.3 }), 16), x, 12, z)); const L = new THREE.PointLight(0xffe3b0, 30, 26, 1.2); L.position.set(x, 11, z); P.add(L); }
    /* 기차역(남서쪽) + 기차 */
    const tr = new THREE.Group(); tr.position.set(-6.0, 0, 6.0); P.add(tr); [trainCar(c, 0xe53935, 0x263238, true), trainCar(c, 0x1e88e5, 0x263238, false), trainCar(c, 0xfdd835, 0x263238, false)].forEach((cr, i) => { cr.position.x = 1.2 - i * 2.5; tr.add(cr); });
    const tie = M(0x6d4c41, { r: .8 }); for (let i = 0; i < 18; i++) S.add(at(box(.3, .1, 1.7, tie), -9.6 + i * .7, .06, 6.0)); for (const z of [5.48, 6.52]) S.add(at(box(12, .1, .1, M(0xb0bec5, { m: .7, r: .3 })), -3.8, .16, z));
    r.drv = robotMini(c); r.drv.position.set(-4.5, 1.0, 5.6); P.add(r.drv);
    col(-6.0, 6.0, 1.0); col(-8.5, 6.0, 1.0); col(-3.6, 6.0, 1.0); obj('train2', tr, [-4.2, 4.4], '장난감 기차 (가게 바닥으로)', 2.6);
    /* 시계탑(서쪽) */
    const ct = new THREE.Group(); ct.position.set(-6.6, 0, -3.6); P.add(ct); ct.add(at(box(2.0, 5.4, 2.0, M(0xfff3e0, { r: .7 })), 0, 2.7, 0)); ct.add(at(box(2.3, .3, 2.3, M(0x8d6e63)), 0, 5.5, 0)); { const rf = new THREE.Mesh(new THREE.ConeGeometry(1.8, 2.0, 4), M(0xe53935, { r: .6 })); rf.rotation.y = Math.PI / 4; rf.position.y = 6.6; ct.add(rf); }
    const face = screen(c, 1.6, 1.6, 256, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#ff8fb1'; g.lineWidth = 14; g.stroke(); for (let i = 1; i <= 12; i++) { const an = i * Math.PI / 6; TXT(g, String(i), 128 + Math.sin(an) * 88, 132 - Math.cos(an) * 88, 30, '#333'); } g.strokeStyle = '#333'; g.lineCap = 'round'; g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 50, 128); g.stroke(); g.strokeStyle = '#e53935'; g.lineWidth = 8; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 50); g.stroke(); }, { transparent: true });
    face.position.set(0, 4.2, 1.02); ct.add(face); ct.add(at(box(.9, 1.4, .05, M(0x6d4c41)), 0, .7, 1.01));
    col(-6.6, -3.6, 1.5); obj('clock', ct, [-5.4, -1.6], '시계탑', 2.8);
    /* 꽃밭(남동쪽) */
    const fb = new THREE.Group(); fb.position.set(4.4, 0, 2.8); P.add(fb); fb.add(at(box(5.4, .4, 2.6, M(0x6d4c41, { r: .9 })), 0, .2, 0)); fb.add(at(box(5.2, .05, 2.4, M(0x4e342e, { r: 1 })), 0, .42, 0));
    for (let i = 0; i < 3; i++) { const f = flower(c, 0xe53935, 1.8); f.position.set(-1.6 + i * 1.6, .4, -.6); fb.add(f); } for (let i = 0; i < 4; i++) { const f = flower(c, 0xfdd835, 1.3); f.position.set(-2.0 + i * 1.33, .4, .6); fb.add(f); }
    r.flowers = fb; col(3.0, 2.8, 1.4); col(5.8, 2.8, 1.4); obj('flowers', fb, [4.4, 5.0], '꽃밭', 2.8);
    /* 곰 인형 뭉치(동쪽) */
    r.ted = teddy(c, 1.25); r.ted.g.position.set(7.2, 0, -1.8); r.ted.g.rotation.y = -1.2; P.add(r.ted.g); col(7.2, -1.8, 1.8); obj('teddy', r.ted.g, [5.0, -1.2], '곰 인형 뭉치', 3.0);
    r.bal = new THREE.Group(); r.bal.add(at(sph(.55, M(0xe53935, { r: .25 }), 18), 0, 0, 0)); r.bal.children[0].scale.y = 1.15; r.bal.add(at(cyl(.01, .01, 2.4, M(0xffffff), 4), 0, -1.6, 0)); r.bal.visible = false; P.add(r.bal);
    /* 오르골 무대(북쪽 가운데) */
    const mb = new THREE.Group(); mb.position.set(0, 0, -5.2); P.add(mb); r.mb = mb; const wood = M(0xb36b3a, { r: .45 }), gold = M(0xffc107, { r: .3, m: .7 });
    mb.add(at(cyl(2.4, 2.5, 1.2, wood, 40), 0, .6, 0)); mb.add(at(cyl(2.55, 2.55, .15, gold, 40), 0, 1.25, 0)); for (let i = 0; i < 16; i++) { const an = i / 16 * Math.PI * 2; mb.add(at(sph(.1, gold, 8), Math.cos(an) * 2.45, .6, Math.sin(an) * 2.45)); }
    r.disc = new THREE.Group(); r.disc.position.y = 1.33; mb.add(r.disc); r.disc.add(at(cyl(2.2, 2.2, .06, M(0xf8bbd0, { r: .5 }), 40), 0, 0, 0)); for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2; r.disc.add(at(sph(.12, M(i % 2 ? 0xffffff : 0xffeb3b, { e: 0xfff59d, ei: .3 }), 8), Math.cos(an) * 1.9, .1, Math.sin(an) * 1.9)); }
    const bal = new THREE.Group(); bal.position.set(0, .03, -1.0); r.disc.add(bal); r.ballerina = bal; { const sk = M(0xffd7b5, { r: .7 }); bal.add(at(cyl(.08, .05, .8, sk, 8), 0, .4, 0)); const tu = new THREE.Mesh(new THREE.ConeGeometry(.55, .25, 20, 1, true), M(0xf48fb1, { side: THREE.DoubleSide, r: .6 })); tu.rotation.x = Math.PI; tu.position.y = .9; bal.add(tu); bal.add(at(cyl(.12, .16, .5, M(0xf06292), 10), 0, 1.15, 0)); bal.add(at(sph(.14, sk, 12), 0, 1.55, 0)); bal.add(at(sph(.08, M(0x3e2723), 8), 0, 1.66, -.08)); for (const k of [-1, 1]) { const ar = at(cyl(.03, .03, .5, sk, 6), k * .25, 1.5, 0); ar.rotation.z = k * -1.1; bal.add(ar); } }
    const msl = label(c, 3.2, .5, '🎵 요술 오르골 무대 🎵', '#c2185b', '#ffffff', 34); msl.position.set(0, .7, 2.55); mb.add(msl);
    col(0, -5.2, 2.6); col(-1.6, -5.0, 1.6); col(1.6, -5.0, 1.6);
    /* 무대 앞 작은 문 */
    const gt = new THREE.Group(); gt.position.set(0, 0, -2.3); P.add(gt); for (const s of [-1, 1]) { const f = fence(c, 2.2, 1.1, M(0xffffff, { r: .6 })); f.position.set(s * 2.4, 0, 0); gt.add(f); }
    r.gates = [-1, 1].map(s => { const hg = new THREE.Group(); hg.position.set(s * 1.3, 0, 0); gt.add(hg); hg.add(at(box(1.25, 1.1, .1, M(0xf48fb1, { r: .6 })), -s * .63, .65, 0)); hg.add(at(sph(.08, M(0xffc107, { m: .6 }), 8), -s * 1.15, .8, .08)); return hg; });
    gt.add(at(box(.36, .5, .12, M(0x37474f, { r: .4 })), 1.55, 1.05, .1)); gt.add(at(box(.24, .12, .02, M(0x000000, { e: 0x69f0ae, ei: .7 })), 1.55, 1.18, .17));
    col(-1.0, -2.3, .5); col(1.0, -2.3, .5); col(-3.0, -2.3, .5); col(3.0, -2.3, .5); obj('stage', gt, [0, -.6], '오르골 무대 문', 2.6);
    /* 연못과 오리, 풍차, 그네, 미끄럼틀 */
    const pd = new THREE.Group(); pd.position.set(-4.2, 0, 1.6); P.add(pd); const pw = new THREE.Mesh(new THREE.CircleGeometry(1.9, 32), M(0x4fc3f7, { r: .15, m: .1 })); pw.rotation.x = -Math.PI / 2; pw.position.y = .03; pw.scale.set(1.3, 1, 1); pd.add(pw); r.ducks = [0, 1].map(i => { const d = duck(c); d.scale.setScalar(.8); pd.add(d); return d; }); col(-4.2, 1.6, 2.2); obj('pond', pd, [-1.6, 2.0], '연못과 오리', 2.6);
    const ml = new THREE.Group(); ml.position.set(8.0, 0, -5.4); P.add(ml); ml.add(at(cyl(.6, .9, 4.2, M(0xfff8e1, { r: .7 }), 10), 0, 2.1, 0)); { const rf = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.1, 10), M(0x6d4c41)); rf.position.y = 4.75; ml.add(rf); } r.blades = new THREE.Group(); r.blades.position.set(0, 3.8, .95); ml.add(r.blades); for (let i = 0; i < 4; i++) { const b = at(box(.4, 2.4, .05, M(i % 2 ? 0xe53935 : 0xffffff, { r: .6 })), 0, 1.25, 0); const bg = new THREE.Group(); bg.rotation.z = i * Math.PI / 2; bg.add(b); r.blades.add(bg); } col(8.0, -5.4, 1.0); obj('mill', ml, [7.2, -3.6], '풍차', 2.6);
    const sw = new THREE.Group(); sw.position.set(8.4, 0, 5.2); P.add(sw); for (const z of [-.9, .9]) { sw.add(rod(c, [-1.0, 0, z], [0, 3.2, z], .07, M(0xe53935))); sw.add(rod(c, [1.0, 0, z], [0, 3.2, z], .07, M(0xe53935))); } sw.add(rod(c, [0, 3.2, -1.0], [0, 3.2, 1.0], .07, M(0xe53935))); r.seat = new THREE.Group(); r.seat.position.y = 3.2; sw.add(r.seat); for (const z of [-.35, .35]) r.seat.add(rod(c, [0, 0, z], [0, -2.3, z], .015, M(0x9e9e9e))); r.seat.add(at(box(.5, .08, .9, M(0x1e88e5)), 0, -2.3, 0)); col(8.4, 5.2, 1.2); obj('swing', sw, [8.2, 3.4], '그네', 2.4);
    const sl = new THREE.Group(); sl.position.set(2.8, 0, -.6); sl.rotation.y = -.4; P.add(sl); sl.add(at(box(1.0, 2.2, 1.0, M(0xffca28, { r: .6 })), -1.4, 1.1, 0)); { const ch = at(box(3.2, .12, 1.0, M(0x42a5f5, { r: .4 })), .2, 1.1, 0); ch.rotation.z = -.62; sl.add(ch); } for (let i = 0; i < 5; i++) sl.add(at(box(.08, .08, .9, M(0x6d4c41)), -2.05, .3 + i * .42, 0)); col(2.6, -.4, 1.3); obj('slide', sl, [2.2, 1.1], '미끄럼틀', 2.4);
    /* 나무와 나비 */
    for (const [x, z] of [[-8.6, -5.6], [-8.8, 1.8], [-3.4, -5.8], [9.0, 1.4]]) { const t = roundTree(c, 3.4, 1.2, 0x43a047, 0x6d4c41); t.position.set(x, 0, z); S.add(t); col(x, z, .6); }
    r.bflies = []; const bfT = c.ctex(64, 64, (g) => { g.clearRect(0, 0, 64, 64); g.fillStyle = '#ff80ab'; g.beginPath(); g.ellipse(18, 24, 14, 18, -.4, 0, 7); g.ellipse(46, 24, 14, 18, .4, 0, 7); g.fill(); g.fillStyle = '#ffd54f'; g.beginPath(); g.ellipse(20, 46, 10, 12, -.4, 0, 7); g.ellipse(44, 46, 10, 12, .4, 0, 7); g.fill(); g.fillStyle = '#3e2723'; g.fillRect(30, 14, 4, 40); }); for (let i = 0; i < 6; i++) { const s = sprite(c, bfT, .5, 1, false); P.add(s); r.bflies.push(s); }
    r.conf = confetti(c, 160); r.conf.g.visible = false; P.add(r.conf.g);
    r.fade = FADE_W(c); P.add(r.fade); r.fadeB = fader(c); P.add(r.fadeB);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    teddy(a, sel) {
      if (a.flag('teddy')) { a.toast('뭉치: “같이 놀아 줘서 고마워! 오르골 무대에 올라서면 원래대로 돌아갈 거야.” 🎈', 2600); return; }
      if (sel === 'balloon') { a.take('balloon'); a.setFlag('teddy'); a.done('teddy'); const r = a.refsOf(1); if (r) r.tT = 0; a.good();
        setTimeout(() => a.look('🧸 뭉치의 고백', `<div class="paper" style="line-height:1.8">뭉치가 풍선을 꼭 안고 활짝 웃어요.<br><i>“우와, 빨간 풍선! 고마워! …사실 오르골 태엽을 몰래 감아 둔 건 <b>나</b>야. 장난감 나라 친구들이랑 <b>같이 놀아 줄 친구</b>가 갖고 싶었거든. 쪽지도 내가 썼어. ${PAW}”</i><br><i>“오늘 정말 재미있었어! 이건 <b>정원 열쇠</b>야. 오르골 무대 문을 열 수 있어.”</i></div><p class="small">쪽지의 곰 발바닥 도장은 뭉치 거였어요!</p>`, 'teddy'), 1200);
        setTimeout(() => a.give('gatekey', '분홍 리본이 달린 정원 열쇠예요.'), 1600); return; }
      if (sel) { a.wrongItem(); return; }
      a.look('🧸 곰 인형 뭉치', '<div class="paper">집채만 한 곰 인형이 훌쩍훌쩍 울고 있어요.<br><i>“흑흑… 오늘은 장난감 나라 파티 날인데, 나만 <b>빨간 풍선</b>이 없어. 빨간 풍선이 있으면 정말 좋겠다…”</i></div><p class="small">곰 인형의 발바닥을 보니 어디서 본 듯한 <b>발바닥 무늬</b>가 있어요.</p>', 'teddy0');
    },
    clock(a, sel) {
      if (sel) { a.wrongItem(); return; }
      if (a.flag('clock')) { a.look('⏰ 시계탑 쪽지', '<div class="paper">“오르골 무대 문 비밀번호는 <b>꽃밭의 꽃을 모두 더한 수</b>!”</div>', 'gatehint'); return; }
      a.lock({ type: 'quiz', title: '⏰ 시계탑', intro: clockSVG(3) + '<p>시계탑 문에 글씨가 있어요. “시계를 바르게 읽으면 쪽지를 줄게요!”</p>', qs: [['짧은바늘이 3, 긴바늘이 12를 가리켜요. 시계는 <b>몇 시</b>일까요?', ['3시', '12시', '6시'], 0]],
        ok: '딩동! 시계탑 작은 문이 열리고 쪽지가 나왔어요.', onSolve: () => { a.setFlag('clock'); a.done('clock'); a.beep(660, .3, 'triangle', .05); setTimeout(() => a.look('📝 쪽지', '<div class="paper">“오르골 무대 문 비밀번호는 <b>꽃밭의 꽃을 모두 더한 수</b>!”</div>', 'gatehint'), 1300); } });
    },
    flowers(a, sel) { if (sel) { a.wrongItem(); return; } a.done('flowers'); a.look('🌷 꽃밭', flowersSVG() + '<p>커다란 꽃밭이에요! 뒷줄에는 <b>빨간 꽃</b>, 앞줄에는 <b>노란 꽃</b>이 피어 있어요.</p>', 'flowers'); },
    stage(a, sel) {
      if (a.flag('exit')) return;
      if (!a.flag('gateOpen')) { if (sel === 'gatekey') { a.take('gatekey'); a.setFlag('gateOpen'); a.toast('찰칵! 열쇠를 돌렸어요. 이제 숫자 단추를 눌러요.', 2000); return; } if (sel) { a.wrongItem(); return; } a.toast(a.has('gatekey') ? '🗝️ 정원 열쇠를 골라 문을 눌러요!' : '오르골 무대 앞 작은 문이 잠겨 있어요. 열쇠 구멍과 숫자 단추가 있어요.', 2400); return; }
      a.lock({ type: 'number', title: '🎵 오르골 무대 문', intro: '<p>숫자 단추가 있는 작은 문이에요. 시계탑 쪽지를 떠올려 봐요.</p>', placeholder: '숫자', max: 2, answer: ['7', '07'], wrong: v => { const s = String(v).trim(); return s === '34' || s === '43' ? '3과 4를 붙이지 말고 더해 봐요!' : s === '3' || s === '4' ? '한 가지 색만 세었어요. 빨간 꽃과 노란 꽃을 모두 더해요.' : null; },
        ok: '문이 활짝 열렸어요! 오르골 무대로!', onSolve: () => { a.setFlag('exit'); a.done('stage'); const r = a.refsOf(1); if (r) r.eT = 0; } });
    },
    train2(a) { if (a.flag('exit')) return; a.toast('기차를 타고 가게 바닥으로 내려가요. 칙칙폭폭~', 1400); setTimeout(() => a.goRoom(0), 600); },
    swing(a) { a.toast('그네가 흔들흔들~ 너무 높아서 혼자서는 못 타요.', 1800); },
    slide(a) { a.toast('슝~ 미끄럼틀을 타 봤어요! 재미있지만 단서는 없어요.', 1800); },
    pond(a) { a.beep(520, .12, 'sine', .05); a.toast('꽥꽥! 장난감 오리가 둥둥 떠 있어요.', 1600); },
    mill(a) { a.toast('빙글빙글 도는 풍차예요. 바람은 선풍기에서 나와요!', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 1);
    r.blades.rotation.z += dt * 1.4; r.seat.rotation.x = Math.sin(tt * 1.6) * .35; r.ducks.forEach((d, i) => { const an = tt * .4 + i * Math.PI; d.position.set(Math.cos(an) * 1.5, Math.sin(tt * 3 + i) * .04, Math.sin(an) * 1.0); d.rotation.y = -an; });
    r.bflies.forEach((b, i) => { const an = tt * (.4 + i * .05) + i; b.position.set(Math.cos(an) * (3 + i), 1.6 + Math.sin(tt * 2 + i) * .5 + i * .2, Math.sin(an * 1.3) * 4); b.scale.set(.5 * (.6 + .4 * Math.abs(Math.sin(tt * 12 + i))), .5, 1); });
    r.drv.rotation.y = Math.sin(tt * .7) * .4; r.drv.userData.arm.rotation.x = -2.4 + Math.sin(tt * 4) * .3;
    /* 뭉치 */
    const T = r.ted, happy = a.flag('teddy'); if (!happy) { T.head.rotation.x = .3 + Math.sin(tt * 2.2) * .05; T.arms.forEach((p, i) => p.rotation.x = -1.0 + Math.sin(tt * 3 + i) * .05); T.g.position.y = 0; r.bal.visible = false; }
    else { if (r.tT === undefined) r.tT = 9; r.tT += dt; T.head.rotation.x = -.1 + Math.sin(tt * 3) * .05; T.mouth.rotation.z = Math.PI; T.arms[0].rotation.x = -2.6 + Math.sin(tt * 5) * .3; T.arms[1].rotation.x = -.8; T.g.position.y = Math.abs(Math.sin(tt * 4)) * .25 * (r.tT < 6 ? 1 : .3);
      r.bal.visible = true; const hp = new a.THREE.Vector3(); T.arms[0].getWorldPosition(hp); r.bal.position.set(hp.x, hp.y + 3.0 + Math.sin(tt * 2) * .1, hp.z); }
    /* 탈출: 오르골 무대 */
    if (a.flag('exit')) { if (r.eT === undefined) r.eT = 0; r.eT += dt; const t = r.eT;
      r.gates[0].rotation.y = -1.6 * sm(t, 0, 1.2); r.gates[1].rotation.y = 1.6 * sm(t, 0, 1.2);
      if (t > 1.0 && !modalOn()) { const u = sm(t, 1.2, 4.0); const x0 = r.x0 ?? (r.x0 = S.x ?? 0), z0 = r.z0 ?? (r.z0 = S.z ?? -.6); const x = x0 + (0 - x0) * u, z = z0 + (-4.6 - z0) * u; const lift = sm(t, 3.6, 4.6) * 1.35 + sm(t, 6, 12) * 5.5; const spin = sm(t, 5, 12) * Math.PI * 2; camApply(r, a, { x, z, yaw: spin, pitch: -.12 - sm(t, 6, 12) * .45 }, lift); }
      r.disc.rotation.y += dt * (t > 4 ? 1.6 : .2); r.ballerina.rotation.y += dt * (t > 4 ? 6 : 0);
      const notes = [523, 659, 784, 1046, 784, 659, 523, 659, 784, 659]; const n = Math.floor((t - 4) / .45); if (live && n >= 0 && n < notes.length && r.nn !== n) { r.nn = n; a.beep(notes[n], .35, 'triangle', .05); }
      if (t > 5 && !r.cf) { r.cf = 1; confBurst(r.conf, { x: 0, y: 3.5, z: -5 }, 4, 5); a.toast('오르골이 빙글빙글~ 몸이 쑥쑥 커져요!', 3000); } confStep(r.conf, dt);
      fadeTo(r, sm(t, 10.5, 12.5)); if (t > 13 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); } }
    else { camApply(r, a, null); fadeTo(r, 0); }
    /* 들어올 때 검은 화면이 걷혀요 */
    if (r.inT === undefined) r.inT = 0; if (S.room === 1) r.inT += dt; if (r.fadeB) { r.fadeB.material.opacity = 1 - sm(r.inT, 0, 1.2); r.fadeB.visible = r.fadeB.material.opacity > .01; r.fadeB.position.copy(r.camR.position); }
  },
};
function robotMini(c) { const { THREE, M, box, sph, at, cyl } = c; const g = new THREE.Group(); const tin = M(0x90a4ae, { r: .35, m: .6 }); g.scale.setScalar(.55); g.add(at(box(1.5, 1.5, 1.0, tin), 0, 1.95, 0)); g.add(at(box(1.0, .75, .85, tin), 0, 3.08, 0)); for (const k of [-1, 1]) put(g, at(cyl(.13, .13, .06, M(0x80deea, { e: 0x4dd0e1, ei: 1.2 }), 16), k * .24, 3.15, .43)).rotation.x = Math.PI / 2; g.add(at(sph(.09, M(0xff5252, { e: 0xff1744, ei: 1 }), 10), 0, 3.9, 0)); const arm = new THREE.Group(); arm.position.set(.9, 2.55, 0); g.add(arm); arm.add(at(cyl(.12, .12, .9, M(0x546e7a), 10), 0, -.45, 0)); g.userData.arm = arm; return g; }

export default {
  id: 'g1-toy-3d', saveVer: 2, title: '장난감 나라 대모험', emoji: '🧸', subtitle: '1학년 · 수학 · 통합', grade: 1, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffb703', night: '#1b2a4a', panel: 'rgba(27,42,74,.9)', box1: '#23386a', box2: '#1b2a4a', line: 'rgba(255,183,3,.45)' },
  story: `<p>문 닫을 시간의 <b>반짝반짝 장난감 가게</b>. 진열대 위 <b>요술 오르골</b>이 너무 예뻐서 살짝 태엽을 감았더니… 쏙! 내가 <b>장난감만큼 작아졌어요!</b></p><p>블록은 집채만 하고, 곰 인형은 산처럼 커 보여요. 그런데 저쪽에서 <b>쿵… 쿵…</b> 거대한 괴물이 걸어와요!</p><p>자정 종이 울리기 전에 <b>진열대 위 놀이 정원의 오르골 무대</b>에 올라서야 원래대로 돌아갈 수 있대요. 반짝이는 곳을 눌러 단서를 찾고, 찾은 물건은 <b>골라서</b> 써요. 막히면 💡 힌트!</p>`,
  winText: `<p>오르골이 빙글빙글 돌자 몸이 쑥쑥 커지고… 눈을 떠 보니 아침 햇살이 가득한 장난감 가게예요. 진열대 위 곰 인형 뭉치가 빨간 풍선을 들고 <b>찡긋</b> 웃고 있어요. 🧸🎈</p><p>깡통이 로봇은 기차역에서 손을 흔들고 있네요. <i>“수 세기, 모양, 시계, 덧셈까지 척척! 장난감 친구들아, 또 놀자!”</i></p>`,
  titles: ['🏆 장난감 나라 영웅', '🌟 반짝반짝 탐험가', '🧸 뭉치의 단짝', '🚂 꼬마 기관사'],
  items: {
    windup: { n: '태엽 열쇠', e: '🗝️', d: '커다란 황금 태엽 열쇠. 무언가를 움직이게 해요.' },
    balloon: { n: '빨간 풍선', e: '🎈', d: '누군가에게 선물하면 좋아할 것 같아요.' },
    gatekey: { n: '정원 열쇠', e: '🔑', d: '분홍 리본이 달린 열쇠. 오르골 무대 문을 열어요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
