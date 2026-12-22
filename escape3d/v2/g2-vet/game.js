/* 2학년 「꼬마 수의사의 하루」 (새 버전) — 방 2개, 자유롭게 오가기
   숲속 ‘말랑말랑 동물 병원’. 수의사 이모가 산 너머 농장으로 왕진을 간 사이, 나는 하루 꼬마 수의사!
   이모 무전: “콩이 퇴원 준비랑, 아기 고양이 나비 진찰 부탁해. 나는 세 시까지 돌아갈게!”
   방 1 대기실과 앞마당(26 × 16 m: 서쪽은 높은 천장의 대기실, 동쪽은 잔디 마당 · 유리벽 사이로 오가요)
     계절 사진 벽(order 봄 → 여름 → 가을 → 겨울) → 뼈다귀 간식
     키 재기 벽(number 1 m 20 cm = 120) → 별 스티커(25)
     접수대 로봇 띵동이(quiz 2시 30분의 30분 뒤 = 3시) → 진료 카드
     마당을 뛰어다니는 강아지 콩이 + 뼈다귀 → 진료실 열쇠 · 콩이가 따라오며 진료실 약장 쪽으로 컹컹!
   방 2 진료실과 입원실(20 × 14 m): 진찰대, 커다란 약장, 엑스레이 판, 몸무게 저울, 입원실(햄스터·토끼·앵무새), 마당으로 나가는 뒷문
     “끼이… 끼이…” 유령 울음소리 = 약장 꼭대기에 올라가 못 내려온 아기 고양이 나비(반전 ①)
     약장(진료 카드 + pick 동그라미: 동전·단추·둥근 시계) → 청진기 → 나비 진찰(quiz 4 × 3 = 12) → 하트 스티커(38)
     반전 ② 나비는 아픈 게 아니라 겁이 나서 숨었던 것, 콩이는 장난이 아니라 나비를 찾아 달라고 열쇠를 물고 다녔어요
     뒷문(number 25 + 38 = 63) → 문이 열리면 마당으로 이모의 왕진 차가 들어와요
   교과: 수학(길이 m와 cm, 시각, 여러 가지 모양, 곱셈구구 4단, 두 자리 수 덧셈) · 통합(사계절, 동물 돌보기) */
import { TXT, label, screen, plane, sm, clamp, rod, glowTex, sprite, plankTex, noiseTex, person, roundTree, skySphere, mountainRing, SV, fader, fadeTo, flatten, hitBox, modalOn, fence, confetti, confBurst, confStep, camApply, rr, setSeed } from '../engine/kit2.js?v=23';
const put = (p, o) => (p.add(o), o);

/* ---------- 단서 그림 ---------- */
const SEASONS = [['spring', '꽃구경', '🌸'], ['summer', '물놀이', '🏖️'], ['autumn', '단풍놀이', '🍁'], ['winter', '눈사람 만들기', '⛄']];
function rulerSVG() { let s = '<rect x="60" y="10" width="40" height="250" fill="#fff59d" stroke="#f9a825" stroke-width="2"/>'; for (let i = 0; i <= 15; i++) { const y = 260 - i * 16; s += `<line x1="60" y1="${y}" x2="${i % 5 ? 75 : 90}" y2="${y}" stroke="#5d4037" stroke-width="2"/>`; if (i % 5 === 0) s += `<text x="105" y="${y + 5}" font-size="13" fill="#5d4037">${i * 10} cm</text>`; } s += '<line x1="40" y1="68" x2="230" y2="68" stroke="#e53935" stroke-width="3" stroke-dasharray="6 4"/><text x="170" y="60" font-size="15" fill="#e53935" font-family="Jua">1 m 20 cm</text>';
  s += '<ellipse cx="190" cy="190" rx="44" ry="30" fill="#8d6e63"/><circle cx="222" cy="150" r="24" fill="#8d6e63"/><ellipse cx="236" cy="132" rx="8" ry="16" fill="#5d4037"/><rect x="160" y="210" width="10" height="50" fill="#8d6e63"/><rect x="205" y="210" width="10" height="50" fill="#8d6e63"/><text x="190" y="290" font-size="15" text-anchor="middle" fill="#333" font-family="Jua">큰 개 바둑이</text>';
  return SV('0 0 280 300', 260, s); }
function clockSVG(h, m) { const ah = ((h % 12) + m / 60) * 30 * Math.PI / 180, am = m * 6 * Math.PI / 180; let s = '<circle cx="80" cy="80" r="70" fill="#fff" stroke="#26a69a" stroke-width="10"/>'; for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; s += `<text x="${80 + Math.sin(a) * 52}" y="${87 - Math.cos(a) * 52}" text-anchor="middle" font-size="18" font-family="Jua" fill="#333">${i}</text>`; } s += `<line x1="80" y1="80" x2="${80 + Math.sin(ah) * 32}" y2="${80 - Math.cos(ah) * 32}" stroke="#333" stroke-width="8" stroke-linecap="round"/><line x1="80" y1="80" x2="${80 + Math.sin(am) * 52}" y2="${80 - Math.cos(am) * 52}" stroke="#e53935" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="80" r="6" fill="#333"/>`; return SV('0 0 160 160', 170, s); }
function seasonDraw(k) { return (g, w, h) => {
  const sky = { spring: ['#b3e5fc', '#e1f5fe'], summer: ['#4fc3f7', '#b3e5fc'], autumn: ['#ffe0b2', '#fff3e0'], winter: ['#cfd8dc', '#eceff1'] }[k]; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, sky[0]); gr.addColorStop(1, sky[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (k === 'spring') { g.fillStyle = '#81c784'; g.fillRect(0, h * .7, w, h); g.fillStyle = '#6d4c41'; g.fillRect(40, 60, 16, 120); g.fillStyle = '#f8bbd0'; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(48 + Math.cos(i) * 40 * Math.random(), 60 + Math.sin(i * 1.7) * 34, 10, 0, 7); g.fill(); } }
  if (k === 'summer') { g.fillStyle = '#29b6f6'; g.fillRect(0, h * .55, w, h); g.fillStyle = '#ffe082'; g.fillRect(0, h * .82, w, h); g.fillStyle = '#ffeb3b'; g.beginPath(); g.arc(200, 40, 24, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(30 + i * 60, h * .6, 14, Math.PI, 0); g.stroke(); } }
  if (k === 'autumn') { g.fillStyle = '#a1887f'; g.fillRect(0, h * .72, w, h); for (let i = 0; i < 26; i++) { g.fillStyle = ['#e53935', '#fb8c00', '#fdd835'][i % 3]; g.beginPath(); g.arc(20 + (i * 37) % (w - 20), 20 + (i * 53) % 120, 9, 0, 7); g.fill(); } }
  if (k === 'winter') { g.fillStyle = '#ffffff'; g.fillRect(0, h * .66, w, h); g.beginPath(); g.arc(70, h * .62, 30, 0, 7); g.arc(70, h * .42, 20, 0, 7); g.fill(); g.fillStyle = '#ff7043'; g.fillRect(70, h * .41, 14, 5); g.fillStyle = '#fff'; for (let i = 0; i < 40; i++) g.fillRect((i * 47) % w, (i * 31) % (h * .6), 4, 4); }
  g.fillStyle = '#e0b07a'; g.beginPath(); g.ellipse(170, h * .74, 34, 20, 0, 0, 7); g.fill(); g.beginPath(); g.arc(200, h * .62, 16, 0, 7); g.fill(); g.fillStyle = '#8d6e63'; g.beginPath(); g.ellipse(210, h * .55, 6, 12, .5, 0, 7); g.fill(); g.fillStyle = '#212121'; g.beginPath(); g.arc(205, h * .6, 3, 0, 7); g.fill();
}; }
function earsDraw() { }

/* ---------- 동물·사람 ---------- */
function dog(c, col = 0xe0b07a, ear = 0x8d6e63, s = 1) {
  const { THREE, M, box, sph, cyl, at } = c; const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(s); g.add(inner); const fm = M(col, { r: .9 }), em = M(ear, { r: .9 });
  const dm = c.MD ? c.MD('dog') : null;
  if (dm) { dm.traverse(o => { if (o.isMesh && o.material) { const n = o.material.name || ''; if (/dogFur/.test(n)) o.material.color.setHex(col); if (/dogEar/.test(n)) o.material.color.setHex(ear); } }); inner.add(dm); const B = n => c.byName(dm, n) || new THREE.Group(); const head = B('dog_head'); const key = new THREE.Group(); key.position.set(0, -.12, .3); head.add(key); const km = M(0xffc107, { r: .3, m: .7 }); key.add(at(box(.36, .04, .06, km), 0, 0, 0)); put(key, at(cyl(.08, .08, .04, km, 14), -.22, 0, 0)).rotation.x = Math.PI / 2; const tongue = put(head, at(box(.06, .02, .1, M(0xf06292)), 0, -.14, .22)); tongue.visible = false; return { g, legs: [0, 1, 2, 3].map(i => B('dog_leg' + i)), head, tail: B('dog_tail'), key, tongue }; }
  const body = put(inner, at(sph(.32, fm, 16), 0, .45, 0)); body.scale.set(.85, .8, 1.35);
  const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x * .14, .38, z * .26); inner.add(p); p.add(at(cyl(.06, .055, .36, fm, 8), 0, -.18, 0)); p.add(at(sph(.07, M(0xfafafa, { r: .9 }), 8), 0, -.36, .02)); return p; });
  const head = new THREE.Group(); head.position.set(0, .78, .38); inner.add(head); head.add(sph(.22, fm, 16)); const mz = put(head, at(sph(.12, M(0xfff3e0, { r: .9 }), 12), 0, -.06, .16)); mz.scale.set(1, .8, 1.1); head.add(at(sph(.045, M(0x212121, { r: .3 }), 8), 0, -.02, .29));
  for (const k of [-1, 1]) { head.add(at(sph(.03, M(0x212121, { r: .3 }), 8), k * .09, .05, .18)); const e = put(head, at(sph(.09, em, 10), k * .19, .02, -.02)); e.scale.set(.5, 1.3, .9); }
  const tail = new THREE.Group(); tail.position.set(0, .58, -.42); inner.add(tail); const tl = put(tail, at(cyl(.035, .02, .3, fm, 6), 0, .13, -.05)); tl.rotation.x = -.6;
  const key = new THREE.Group(); key.position.set(0, -.12, .3); head.add(key); const km = M(0xffc107, { r: .3, m: .7 }); key.add(at(box(.36, .04, .06, km), 0, 0, 0)); put(key, at(cyl(.08, .08, .04, km, 14), -.22, 0, 0)).rotation.x = Math.PI / 2;
  const tongue = put(head, at(box(.06, .02, .1, M(0xf06292)), 0, -.14, .22)); tongue.visible = false;
  return { g, legs, head, tail, key, tongue };
}
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function cat(c, col = 0xbdbdbd, s = 1) { const m = c.MD && c.MD('catG'); if (!m) return catOld(c, col, s); const g = new c.THREE.Group(); g.add(m); const n = k => c.byName(m, k); m.scale.setScalar(s * .95); return { g, head: n('head'), legs: [0, 1, 2, 3].map(k => n('leg' + k)), tail: n('tail'), segs: [0, 1, 2, 3, 4, 5].map(() => new c.THREE.Group()) }; }
function catOld(c, col = 0xbdbdbd, s = 1) {
  const { THREE, M, sph, cyl, at } = c; const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(s); g.add(inner); const fm = M(col, { r: .95 }), st = M(0x757575, { r: .95 });
  const b = put(inner, at(sph(.22, fm, 14), 0, .22, 0)); b.scale.set(.9, .85, 1.3); for (let i = 0; i < 3; i++) { const sp = put(inner, at(sph(.06, st, 8), 0, .36, -.15 + i * .12)); sp.scale.set(1.6, .4, .5); }
  const head = new THREE.Group(); head.position.set(0, .42, .26); inner.add(head); head.add(sph(.17, fm, 14)); for (const k of [-1, 1]) { const e = put(head, new THREE.Mesh(new c.THREE.ConeGeometry(.07, .14, 4), fm)); e.position.set(k * .1, .15, 0); head.add(at(sph(.035, M(0x7cb342, { e: 0x33691e, ei: .3 }), 8), k * .07, .03, .14)); }
  head.add(at(sph(.025, M(0xf48fb1), 6), 0, -.03, .17));
  const tail = new THREE.Group(); tail.position.set(0, .28, -.28); inner.add(tail); const tl = put(tail, at(cyl(.03, .025, .4, fm, 6), 0, .18, -.04)); tl.rotation.x = -.3;
  return { g, head, tail };
}
function nurseBot(c) { const { THREE, M, box, sph, cyl, at } = c; const g = new THREE.Group(); const w = M(0xffffff, { r: .4 }); g.add(at(cyl(.32, .4, .7, w, 16), 0, .35, 0)); const head = new THREE.Group(); head.position.y = .95; g.add(head); head.add(at(sph(.3, w, 16), 0, 0, 0)); head.add(at(box(.36, .16, .05, M(0x263238)), 0, .02, .27)); const eyeM = M(0x4dd0e1, { e: 0x4dd0e1, ei: 1 }); for (const k of [-1, 1]) head.add(at(sph(.04, eyeM, 8), k * .08, .03, .3)); head.add(at(box(.14, .1, .04, M(0xe53935)), 0, .3, .1)); head.add(at(box(.04, .14, .045, M(0xffffff)), 0, .3, .12)); head.add(at(box(.14, .04, .045, M(0xffffff)), 0, .3, .12)); const arm = new THREE.Group(); arm.position.set(.36, .55, 0); g.add(arm); arm.add(at(cyl(.05, .05, .4, w, 8), 0, -.2, 0)); return { g, head, arm }; }
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function van(c) { const m = c.MD && c.MD('van'); if (!m) return vanOld(c); const g = new c.THREE.Group(); g.add(m); for (const z of [-1, 1]) { const crs = label(c, .5, .5, '✚', '#ffffff', '#e53935', 60); crs.position.set(-2.0, 1.72, z * 1.005); if (z < 0) crs.rotation.y = Math.PI; g.add(crs); const sg = label(c, 1.9, .34, '말랑말랑 동물 병원', '#ffffff', '#00897b', 34); sg.position.set(-.62, 1.75, z * 1.005); if (z < 0) sg.rotation.y = Math.PI; g.add(sg); } return g; }
function vanOld(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const w = M(0xffffff, { r: .4 }); g.add(at(box(4.6, 1.9, 2.0, w), 0, 1.35, 0)); g.add(at(box(1.4, 1.3, 1.96, M(0x80cbc4, { r: .4 })), 1.9, 1.05, 0)); g.add(at(box(.05, .7, 1.7, M(0x263238, { r: .2 })), 2.62, 1.6, 0)); for (const z of [-1.01, 1.01]) { g.add(at(box(1.8, .5, .02, M(0x26a69a)), -.6, 1.4, z)); const crs = label(c, .5, .5, '✚', '#ffffff', '#e53935', 60); crs.position.set(-1.7, 1.6, z * 1.01); if (z < 0) crs.rotation.y = Math.PI; g.add(crs); } for (const x of [-1.5, 1.6]) for (const z of [-1.0, 1.0]) { const wh = at(cyl(.42, .42, .3, M(0x212121, { r: .6 }), 16), x, .42, z); wh.rotation.x = Math.PI / 2; g.add(wh); } const sg = label(c, 2.4, .42, '말랑말랑 동물 병원', '#ffffff', '#00897b', 34); sg.position.set(-.4, 2.05, 1.02); g.add(sg); return g; }

/* ===================== 방 1: 대기실과 앞마당 ===================== */
const DOG_PATH = t => { const a = t * .55; return [6.6 + Math.cos(a) * 3.6, -1.2 + Math.sin(a) * 2.6]; };
const room1 = {
  id: 'lobby', name: '대기실과 앞마당',
  bounds: { type: 'rect', hw: 12.6, hd: 7.6 },
  start: { x: -4.6, z: 5.6, yaw: -.4 }, backStart: { x: -10.0, z: -5.6, yaw: 2.6 },
  bg: 0xbfe7ff, exposure: 1.1, models: ['dog', 'catG', 'van'], decoys: ['fish', 'bench', 'house', 'hoops'],
  sparkY: { season: 3.2, ruler: 3.0, desk: 2.4, puppy: 1.6, door: 3.0, radio: 1.8 },
  intro: '🐶 <b>대기실과 앞마당</b><br>“멍멍!” 강아지 <b>콩이</b>가 무언가를 입에 물고 마당을 신나게 뛰어다녀요. 반짝이는 저건… <b>진료실 열쇠</b>?!',
  hints: [
    '접수대의 <b>무전기</b>로 이모 이야기를 먼저 들어요. 대기실 북쪽 <b>계절 사진 벽</b>, 남쪽 <b>키 재기 벽</b>, 서쪽 <b>접수대 로봇</b>의 문제를 풀어 봐요.',
    '사진은 <b>봄부터</b> 계절 차례로! 1 m는 100 cm예요. 접수대 시계는 2시 30분, 30분 뒤를 생각해요. 콩이는 <b>뼈다귀 간식</b>을 좋아해요.',
    '꽃구경 → 물놀이 → 단풍놀이 → 눈사람. 키는 <b>120</b> cm. 진료는 <b>3시</b>. 뼈다귀를 골라 콩이를 누르면 열쇠! 열쇠를 골라 북서쪽 진료실 문을 눌러요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(2101);
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    P.add(new THREE.HemisphereLight(0xffffff, 0x8fae6a, .95)); P.add(new THREE.AmbientLight(0xffffff, .2)); const sun = new THREE.DirectionalLight(0xfff3d6, 1.5); sun.position.set(14, 20, 6); P.add(sun);
    P.add(skySphere(c, c.ctex(256, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4fa8f0'); gr.addColorStop(.48, '#cfeeff'); gr.addColorStop(.52, '#cfeeff'); gr.addColorStop(1, '#a5d6a7'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 8; i++) { const x = rr() * w, y = 40 + rr() * 160; g.beginPath(); g.arc(x, y, 12, 0, 7); g.arc(x + 14, y - 6, 15, 0, 7); g.arc(x + 28, y, 11, 0, 7); g.fill(); } }), 70));
    const mt = mountainRing(c, 60, 14, ['#5d9b5a', '#3e7a44'], 21); mt.position.y = 5; P.add(mt);
    /* 바닥: 대기실 타일 · 마당 잔디 */
    const tile = c.ctex(256, 256, (g, w) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#e0f2f1' : '#b2dfdb'; g.fillRect(x * 64, y * 64, 64, 64); } }, [7, 4]);
    const lf = new THREE.Mesh(new THREE.PlaneGeometry(13.8, 16.4), M(0xffffff, { r: .5, map: tile })); lf.rotation.x = -Math.PI / 2; lf.position.x = -6.9; S.add(lf);
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(80, 70), M(0xffffff, { r: 1, map: noiseTex(c, [22, 20], [96, 160, 78], 20, 2400, 3) })); gr.rotation.x = -Math.PI / 2; gr.position.set(30, -.01, 0); S.add(gr);
    const dirt = M(0xffffff, { r: 1, map: noiseTex(c, [4, 2], [196, 170, 128], 16, 1600, 3), polygonOffset: true, polygonOffsetFactor: -1 }); const dp = new THREE.Mesh(new THREE.RingGeometry(2.6, 4.4, 48), dirt); dp.rotation.x = -Math.PI / 2; dp.position.set(6.6, .01, -1.2); dp.scale.set(1, .75, 1); S.add(dp);
    /* 대기실 건물(서쪽): 벽·천장·유리벽 */
    const wallM = M(0xffffff, { r: .9, map: c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#e1f5fe'; g.fillRect(0, 0, w, h); g.fillStyle = '#b3e5fc'; g.fillRect(0, h * .7, w, h * .3); g.fillStyle = '#4db6ac'; g.fillRect(0, h * .68, w, 6); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(77,182,172,.3)'; g.beginPath(); g.arc(30 + i * 64, 60 + (i % 2) * 30, 10, 0, 7); g.arc(44 + i * 64, 50 + (i % 2) * 30, 7, 0, 7); g.arc(20 + i * 64, 50 + (i % 2) * 30, 7, 0, 7); g.fill(); } }, [4, 1]) });
    const HW = 6.0;
    S.add(plane(c, 13.8, HW, wallM, -6.9, HW / 2, -8.2, 0)); S.add(plane(c, 13.8, HW, wallM, -6.9, HW / 2, 8.2, Math.PI)); S.add(plane(c, 16.4, HW, wallM, -13.8, HW / 2, 0, Math.PI / 2));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(13.8, 16.4), M(0xfafafa, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.set(-6.9, HW, 0); S.add(ce);
    const roof = M(0x00897b, { r: .6 }); S.add(at(box(14.6, .5, 17.2, roof), -6.9, HW + .25, 0)); S.add(at(box(14.6, .5, .4, M(0xffffff)), -6.9, HW - .1, 8.4));
    const glass = M(0xb3e5fc, { t: true, op: .18, r: .1 }), frame = M(0xffffff, { r: .5 });
    for (const [z0, z1] of [[-8.2, -2.0], [2.0, 8.2]]) { S.add(at(box(.06, HW - .2, z1 - z0, glass), 0, HW / 2, (z0 + z1) / 2)); for (let z = z0; z <= z1 + .01; z += (z1 - z0) / 4) S.add(at(box(.14, HW, .14, frame), 0, HW / 2, z)); } S.add(at(box(.3, .4, 16.4, frame), 0, HW - .2, 0)); S.add(at(box(.3, .3, 16.4, frame), 0, .15, 0)); for (const z of [-2.0, 2.0]) S.add(at(box(.3, HW, .3, frame), 0, HW / 2, z));
    for (let z = -8; z <= -2.2; z += .5) col(0, z, .25); for (let z = 2.2; z <= 8; z += .5) col(0, z, .25);
    const sgn = label(c, 3.4, .6, '🐾 말랑말랑 동물 병원', '#ffffff', '#00897b', 34); sgn.position.set(.2, HW - .8, 0); sgn.rotation.y = Math.PI / 2; S.add(sgn);
    for (const [x, z] of [[-4, -3], [-10, 3], [-4, 4]]) { S.add(at(sph(.5, M(0xfff8e1, { e: 0xfff3c4, ei: 1 }), 14), x, HW - .6, z)); const L = new THREE.PointLight(0xfff3e0, 14, 14, 1.3); L.position.set(x, HW - 1, z); P.add(L); }
    /* 계절 사진 벽(북쪽) */
    const sw = new THREE.Group(); sw.position.set(-6.4, 0, -8.1); P.add(sw); const order = [2, 0, 3, 1];
    order.forEach((si, i) => { const k = SEASONS[si][0]; const fr = new THREE.Group(); fr.position.set(-2.4 + i * 1.6, 2.6 + (i % 2 ? .25 : -.1), .05); fr.rotation.z = (i % 2 ? -.04 : .05); sw.add(fr); fr.add(at(box(1.36, 1.06, .06, M(0x8d6e63, { r: .6 })), 0, 0, 0)); const p = screen(c, 1.2, .9, 256, 192, seasonDraw(k)); p.position.z = .04; fr.add(p); });
    const swl = label(c, 3.2, .42, '콩이의 사계절 사진', '#fff8e1', '#6d4c41', 30); swl.position.set(0, 3.95, .06); sw.add(swl); sw.add(hitBox(c, 6.4, 4, .3)); obj('season', sw, [-6.4, -6.0], '계절 사진 벽', 2.8);
    /* 진료실 문(북서쪽) */
    r.dg = new THREE.Group(); r.dg.position.set(-11.4, 0, -8.15); P.add(r.dg); r.dg.add(at(box(2.0, 3.0, .12, M(0x80cbc4, { r: .5 })), 0, 1.5, 0)); r.dleaf = new THREE.Group(); r.dleaf.position.set(-.85, 0, .06); r.dg.add(r.dleaf); r.dleaf.add(at(box(1.7, 2.7, .08, M(0xffffff, { r: .5 })), .85, 1.35, 0)); r.dleaf.add(at(box(.5, .5, .09, M(0xb3e5fc, { r: .2 })), .85, 2.1, 0)); r.dleaf.add(at(sph(.07, M(0xffc107, { m: .6 }), 8), 1.5, 1.3, .08));
    const dl = label(c, 1.6, .36, '진료실 🩺', '#00897b', '#ffffff', 34); dl.position.set(0, 3.25, .07); r.dg.add(dl); obj('door', r.dg, [-11.4, -6.4], '진료실 문', 2.4);
    /* 키 재기 벽(남쪽) */
    const rw = new THREE.Group(); rw.position.set(-6.0, 0, 8.1); rw.rotation.y = Math.PI; P.add(rw); rw.add(at(box(.6, 3.0, .06, M(0xfff59d, { r: .6 })), 0, 1.5, 0)); for (let i = 0; i <= 25; i++) rw.add(at(box(i % 5 ? .14 : .3, .02, .07, M(0x5d4037)), -.15 + (i % 5 ? .07 : .15) - .15, i * .1 + .05, .01)); for (let i = 0; i <= 2; i++) { const t = label(c, .36, .16, `${i} m`, '#fff59d', '#5d4037', 30); t.position.set(.45, i + .05, .04); rw.add(t); }
    const silh = screen(c, 1.6, 1.4, 256, 224, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#8d6e63'; g.beginPath(); g.ellipse(110, 140, 70, 44, 0, 0, 7); g.fill(); g.beginPath(); g.arc(180, 80, 36, 0, 7); g.fill(); g.fillRect(70, 160, 18, 64); g.fillRect(140, 160, 18, 64); g.fillStyle = '#5d4037'; g.beginPath(); g.ellipse(202, 60, 12, 26, .3, 0, 7); g.fill(); g.strokeStyle = '#e53935'; g.lineWidth = 4; g.setLineDash([10, 6]); g.beginPath(); g.moveTo(0, 46); g.lineTo(w, 46); g.stroke(); }, { transparent: true });
    silh.position.set(-1.1, .88, .04); rw.add(silh); const rl = label(c, 2.0, .34, '키 재기 — 큰 개 바둑이', '#ffffff', '#5d4037', 28); rl.position.set(-.6, 3.2, .04); rw.add(rl); obj('ruler', rw, [-6.2, 6.0], '키 재기 벽', 2.6);
    /* 접수대와 로봇 띵동이(서쪽) */
    const dk = new THREE.Group(); dk.position.set(-12.0, 0, .6); P.add(dk); dk.add(at(box(1.4, 1.2, 5.0, M(0x80cbc4, { r: .5 })), 0, .6, 0)); dk.add(at(box(1.6, .1, 5.2, M(0xffffff, { r: .4 })), 0, 1.25, 0)); r.bot = nurseBot(c); r.bot.g.position.set(-.3, 1.3, -.6); r.bot.g.rotation.y = Math.PI / 2; dk.add(r.bot.g);
    const clk = screen(c, .8, .8, 160, 160, (g, w, h) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(80, 80, 74, 0, 7); g.fill(); g.strokeStyle = '#26a69a'; g.lineWidth = 10; g.stroke(); for (let i = 1; i <= 12; i++) { const an = i * Math.PI / 6; TXT(g, String(i), 80 + Math.sin(an) * 54, 84 - Math.cos(an) * 54, 20, '#333'); } g.lineCap = 'round'; g.strokeStyle = '#333'; g.lineWidth = 8; const ah = 2.5 * Math.PI / 6; g.beginPath(); g.moveTo(80, 80); g.lineTo(80 + Math.sin(ah) * 32, 80 - Math.cos(ah) * 32); g.stroke(); g.strokeStyle = '#e53935'; g.lineWidth = 5; g.beginPath(); g.moveTo(80, 80); g.lineTo(80, 136); g.stroke(); }, { transparent: true });
    clk.position.set(-13.75, 3.2, .6); clk.rotation.y = Math.PI / 2; S.add(clk); r.radioM = M(0xff5252, { e: 0xff1744, ei: .2 }); dk.add(at(box(.3, .45, .22, M(0x37474f, { r: .4 })), .2, 1.55, 1.6)); dk.add(at(sph(.05, r.radioM, 8), .2, 1.82, 1.7)); dk.add(rod(c, [.3, 1.75, 1.6], [.3, 2.2, 1.6], .012, M(0x212121), 4));
    const dkl = label(c, 1.4, .3, '접수 · 띵동이', '#ffffff', '#00897b', 30); dkl.position.set(.81, .9, 0); dkl.rotation.y = Math.PI / 2; dk.add(dkl);
    col(-12.0, -1.4, .8); col(-12.0, .6, .8); col(-12.0, 2.6, .8); obj('desk', dk, [-10.0, .0], '접수대 로봇 띵동이', 2.6);
    const rdH = new THREE.Group(); rdH.position.set(-11.8, 1.6, 2.2); P.add(rdH); rdH.add(hitBox(c, .8, .8, .8)); obj('radio', rdH, [-10.0, 2.2], '무전기', 2.2);
    /* 대기 의자·어항·화분 */
    for (const [x, z] of [[-7.6, 2.6], [-4.4, 2.6]]) { const b = new THREE.Group(); b.position.set(x, 0, z); S.add(b); b.add(at(box(2.4, .1, .7, M(0xffb74d, { r: .6 })), 0, .5, 0)); b.add(at(box(2.4, .7, .1, M(0xffb74d, { r: .6 })), 0, .85, -.35)); for (const k of [-1, 1]) b.add(at(box(.1, .5, .6, M(0x8d6e63)), k * 1.1, .25, 0)); col(x - .7, z, .5); col(x + .7, z, .5); }
    const bh = new THREE.Group(); bh.position.set(-6.0, 0, 2.6); P.add(bh); bh.add(hitBox(c, 5.6, 1.2, .8)); obj('bench', bh, [-6.0, 4.2], '대기 의자', 2.0);
    const ft = new THREE.Group(); ft.position.set(-2.4, 0, -7.4); P.add(ft); ft.add(at(box(2.0, .9, .8, M(0x6d4c41)), 0, .45, 0)); ft.add(at(box(1.9, 1.0, .7, M(0x4fc3f7, { t: true, op: .45, r: .1 })), 0, 1.4, 0)); r.fishes = [0xff7043, 0xffeb3b, 0xe91e63].map(cc => { const f = put(ft, at(sph(.08, M(cc, { r: .4 }), 8), 0, 1.4, 0)); f.scale.set(1.6, 1, .6); return f; }); col(-2.4, -7.4, .9); obj('fish', ft, [-2.4, -5.8], '어항', 2.0);
    for (const [x, z] of [[-1.2, 7.4], [-12.8, 7.2], [-12.8, -7.2]]) { S.add(at(cyl(.35, .28, .6, M(0xff8a65, { r: .7 }), 12), x, .3, z)); S.add(at(sph(.55, M(0x43a047, { r: .9 }), 10), x, 1.0, z)); col(x, z, .45); }
    /* 마당: 울타리·나무·개집·장애물·물그릇 */
    const fm = M(0xffffff, { r: .7 }); { const f1 = fence(c, 13.2, 1.1, fm); f1.position.set(6.8, 0, -8.0); S.add(f1); const f2 = fence(c, 13.2, 1.1, fm); f2.position.set(6.8, 0, 8.0); S.add(f2); const f3 = fence(c, 16, 1.1, fm); f3.rotation.y = Math.PI / 2; f3.position.set(13.2, 0, 0); S.add(f3); }
    const tr = roundTree(c, 6.5, 2.4, 0x43a047, 0x6d4c41); tr.position.set(6.6, 0, -1.2); S.add(tr); col(6.6, -1.2, .7);
    const hs = new THREE.Group(); hs.position.set(10.6, 0, 5.2); hs.rotation.y = -2.4; P.add(hs); hs.add(at(box(1.8, 1.3, 1.6, M(0xef5350, { r: .7 })), 0, .65, 0)); { const rf = new THREE.Mesh(new THREE.ConeGeometry(1.5, .9, 4), M(0x5d4037, { r: .7 })); rf.rotation.y = Math.PI / 4; rf.position.y = 1.75; hs.add(rf); } hs.add(at(box(.7, .8, .05, M(0x212121)), 0, .5, .81)); const hn = label(c, .9, .26, '콩이 집', '#fff8e1', '#c62828', 28); hn.position.set(0, 1.15, .82); hs.add(hn); col(10.6, 5.2, 1.2); obj('house', hs, [9.0, 4.0], '콩이 집', 2.2);
    const hp = new THREE.Group(); hp.position.set(9.2, 0, -5.6); P.add(hp); for (let i = 0; i < 3; i++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.6, .06, 8, 24), M([0xffeb3b, 0x42a5f5, 0xe53935][i], { r: .4 })); ring.position.set(i * 1.3 - 1.3, .9, 0); hp.add(ring); hp.add(at(cyl(.04, .04, .9, M(0x9e9e9e), 6), i * 1.3 - 1.3, .45, 0)); } put(hp, at(cyl(.6, .6, 2.4, M(0x7e57c2, { r: .6, side: THREE.DoubleSide }), 16, true), 1.2, .6, 1.6)).rotation.z = Math.PI / 2; obj('hoops', hp, [8.6, -3.8], '강아지 장애물', 2.4); col(8.6, -5.6, 1.5);
    S.add(at(cyl(.3, .24, .14, M(0x1e88e5, { r: .4 }), 16), 3.2, .07, 5.6)); S.add(at(cyl(.25, .25, .02, M(0x81d4fa, { r: .1 }), 16), 3.2, .14, 5.6));
    for (const [x, z] of [[12.2, -7.0], [2.4, -7.2], [12.0, 7.0]]) { const fl = new THREE.Group(); fl.position.set(x, 0, z); S.add(fl); for (let i = 0; i < 5; i++) fl.add(at(sph(.14, M([0xe91e63, 0xffeb3b, 0xffffff][i % 3], { r: .6 }), 8), (rr() - .5), .35, (rr() - .5))); }
    /* 콩이 */
    r.dog = dog(c); P.add(r.dog.g); const dH = new THREE.Group(); dH.position.set(6.6, 0, -1.2); P.add(dH); dH.add(hitBox(c, 9, 1.6, 6)); obj('puppy', dH, [2.4, -1.2], '마당을 뛰는 강아지 콩이', 4.4);
    r.boneM = new THREE.Group(); { const bm = M(0xfff8e1, { r: .7 }); r.boneM.add(at(box(.3, .06, .06, bm), 0, 0, 0)); for (const x of [-.16, .16]) for (const z of [-.04, .04]) r.boneM.add(at(sph(.05, bm, 8), x, 0, z)); } r.boneM.visible = false; P.add(r.boneM);
    r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    radio(a, sel) { if (sel) { a.wrongItem(); return; } a.done('radio'); a.look('📻 이모의 무전', `<div class="paper" style="line-height:1.8">치직… <i>“꼬마 수의사님, 들리니? 이모는 산 너머 농장에서 아기 송아지를 돌보고 있어. <b>세 시까지</b> 돌아갈게!<br>부탁이 있어. ① 강아지 <b>콩이</b>가 오늘 퇴원하는데, 아침부터 <b>진료실 열쇠</b>를 물고 도망 다녀. 장난꾸러기라니까! ② 아기 고양이 <b>나비</b> 진찰도 부탁해. 그런데 아침부터 나비가 안 보여…”</i><br>치직… <i>“아 참, 진료실에서 <b>‘끼이… 끼이…’</b> 이상한 소리가 난다던데… 무서우면 콩이랑 같이 가!”</i></div>`, 'radio'); },
    season(a, sel) {
      if (a.flag('season')) { a.toast('사진이 계절 차례대로 걸려 있어요.', 1400); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'order', title: '🖼️ 콩이의 사계절 사진', intro: '<div class="paper">사진 벽 아래 쪽지: “사진이 뒤죽박죽이에요! 콩이의 사진을 <b>봄부터</b> 계절 차례로 다시 걸어 주세요.”</div><p class="small">벽의 사진을 잘 보면 꽃, 바다, 단풍, 눈사람이 있어요.</p>', items: SEASONS.map(([k, n, e]) => ({ k, n, e })), order: SEASONS.map(s => s[0]),
        ok: '딩동! 마지막 액자 뒤에서 뼈다귀 간식이 툭 떨어졌어요!', onSolve: () => { a.setFlag('season'); a.done('season'); setTimeout(() => a.give('bone', '콩이가 제일 좋아하는 뼈다귀 간식이에요.'), 800); } });
    },
    ruler(a, sel) {
      if (a.flag('ruler')) { a.toast('키 재기 벽이에요. 별 스티커는 이미 받았어요.', 1400); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '📏 키 재기 벽', intro: rulerSVG() + '<div class="paper">어제 큰 개 바둑이의 키를 쟀더니 <b>1 m 20 cm</b>였어요.<br>“<b>몇 cm</b>인지 쓰면 스티커를 줄게요!”</div>', placeholder: '몇 cm?', max: 4, answer: ['120'], wrong: v => { const s = String(v).trim(); return ['102', '21', '12', '1020'].includes(s) ? '1 m는 100 cm예요. 100 cm와 20 cm를 더해 봐요!' : s === '20' ? '1 m도 잊지 말아요. 1 m는 100 cm!' : null; },
        ok: '정답! 반짝이는 별 스티커를 받았어요.', onSolve: () => { a.setFlag('ruler'); a.done('ruler'); a.give('star', '별 스티커에 숫자 <b>25</b>가 적혀 있어요.'); } });
    },
    desk(a, sel) {
      if (a.flag('desk')) { a.toast('띵동이: “삐빅! 진료 카드로 약장을 열 수 있어요.”', 1800); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '🕑 접수대 로봇 띵동이', intro: clockSVG(2, 30) + '<p>벽시계가 <b>2시 30분</b>을 가리켜요. 띵동이가 눈을 깜빡이며 물어요.</p>', qs: [['“삐빅! 아기 고양이 나비의 진료는 지금부터 <b>30분 뒤</b>예요. 진료는 몇 시일까요?”', ['2시', '3시', '3시 30분'], 1]],
        ok: '“딩동! 정답! 진료 카드를 줄게요. 약장을 열 때 써요.”', onSolve: () => { a.setFlag('desk'); a.done('desk'); a.give('card', '진료실 약장을 열 때 쓰는 카드예요.'); } });
    },
    puppy(a, sel) {
      if (a.flag('puppy')) { a.toast('콩이가 꼬리를 살랑살랑 흔들며 진료실 쪽을 보고 컹! 짖어요.', 2000); return; }
      if (sel === 'bone') { a.take('bone'); a.setFlag('puppy'); a.done('puppy'); const r = a.refsOf(0); if (r) r.pT = 0; a.toast('“콩이야, 이리 와!” 뼈다귀를 흔들었더니 콩이가 쪼르르 달려왔어요!', 2600); setTimeout(() => a.give('key', '진료실 문 열쇠예요. 콩이 침이 조금 묻었어요.'), 2400); setTimeout(() => a.toast('콩이가 열쇠를 내려놓고는… 진료실 문 쪽을 보며 컹! 컹! 짖어요.', 2600), 4200); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('콩이가 열쇠를 물고 쌩~ 도망가요! 잡을 수가 없어요. 콩이가 좋아하는 걸 보여 주면 올까요?', 2600);
    },
    door(a, sel) {
      if (a.flag('door1')) { a.toast('진료실로 들어가요.', 900); setTimeout(() => a.goRoom(1), 400); return; }
      if (sel === 'key') { a.take('key'); a.setFlag('door1'); a.done('door'); a.good(); a.toast('딸깍! 진료실 문이 열렸어요. 콩이가 먼저 쏙 들어가요!', 2000); setTimeout(() => a.goRoom(1), 1600); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('진료실 문이 잠겨 있어요. 안에서 아주 작게 <b>“끼이… 끼이…”</b> 소리가 나요.', 2400);
    },
    fish(a) { a.toast('뻐끔뻐끔~ 금붕어 세 마리가 헤엄쳐요.', 1500); },
    bench(a) { a.toast('푹신한 대기 의자예요. 누군가 두고 간 고양이 장난감 쥐가 있어요.', 1800); },
    house(a) { a.toast('콩이 집이에요. 안에는 담요와 공 하나뿐이에요.', 1600); },
    hoops(a) { a.toast('강아지 운동용 장애물이에요. 콩이는 굴을 제일 좋아해요.', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 0);
    r.fishes.forEach((f, i) => { const an = tt * (.6 + i * .2) + i * 2; f.position.set(Math.cos(an) * .7, 1.3 + i * .12, Math.sin(an) * .22); f.rotation.y = -an + Math.PI / 2; });
    r.bot.head.rotation.y = Math.sin(tt * .9) * .5; r.bot.arm.rotation.z = .4 + Math.sin(tt * 2) * .3; r.radioM.emissiveIntensity = a.flag('done:radio') ? .2 : .2 + Math.max(0, Math.sin(tt * 5)) * 1.2;
    const D = r.dog;
    if (!a.flag('puppy')) { const t = tt; const [x, z] = DOG_PATH(t), [x2, z2] = DOG_PATH(t + .05); D.g.position.set(x, Math.abs(Math.sin(t * 12)) * .08, z); D.g.rotation.y = Math.atan2(x2 - x, z2 - z); D.legs.forEach((l, i) => l.rotation.x = Math.sin(t * 14 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * .7); D.tail.rotation.z = Math.sin(t * 20) * .6; D.key.visible = true;
      const n = Math.floor(tt / 3.1); if (live && r.bk !== n) { r.bk = n; const d = Math.hypot((S.x ?? 0) - x, (S.z ?? 0) - z); if (d < 12) { a.beep(520, .07, 'square', .04); setTimeout(() => a.beep(560, .07, 'square', .04), 140); } } }
    else { if (r.pT === undefined) r.pT = 9; r.pT += dt; const t = r.pT; if (!r.from) r.from = [D.g.position.x, D.g.position.z]; const px = (S.x ?? 1) + 1.0, pz = (S.z ?? 0) - .2;
      const tx = t < 4.5 ? Math.max(.8, px) : -9.6, tz = t < 4.5 ? pz : -6.2; if (!r.cur) r.cur = [...r.from]; const dx = tx - r.cur[0], dz = tz - r.cur[1], d = Math.hypot(dx, dz); const sp = t < 4.5 ? 5 : 2.6;
      if (d > .4 && !(t > 4.5 && r.cur[0] > .3 && Math.abs(r.cur[1]) > 1.6)) { r.cur[0] += dx / d * Math.min(d, sp * dt); r.cur[1] += dz / d * Math.min(d, sp * dt); D.g.rotation.y = Math.atan2(dx, dz); D.legs.forEach((l, i) => l.rotation.x = Math.sin(tt * 14 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * .6); D.g.position.y = Math.abs(Math.sin(tt * 12)) * .06; }
      else if (t > 4.5 && r.cur[0] > .3 && Math.abs(r.cur[1]) > 1.6) { r.cur[1] += -Math.sign(r.cur[1]) * Math.min(Math.abs(r.cur[1]), sp * dt); D.g.rotation.y = Math.sign(-r.cur[1]) > 0 ? 0 : Math.PI; D.legs.forEach((l, i) => l.rotation.x = Math.sin(tt * 14 + (i % 2 ? Math.PI : 0)) * .6); }
      else { D.legs.forEach(l => l.rotation.x = 0); D.g.position.y = 0; if (t > 4.5) D.g.rotation.y = Math.PI; }
      D.g.position.x = r.cur[0]; D.g.position.z = r.cur[1]; D.key.visible = t < 2.2; D.tongue.visible = true; D.tail.rotation.z = Math.sin(tt * 24) * .7; D.head.rotation.x = Math.sin(tt * 3) * .08;
      r.boneM.visible = t < 2.2; if (S.x != null) r.boneM.position.set(S.x - Math.sin(S.yaw) * .6, 1.0, S.z - Math.cos(S.yaw) * .6);
      if (a.flag('door1')) D.g.visible = false; }
  },
};

/* ===================== 방 2: 진료실과 입원실 ===================== */
const CAB = { x: 4.2, z: -6.2 };
const room2 = {
  id: 'clinic', name: '진료실과 입원실',
  bounds: { type: 'rect', hw: 9.6, hd: 6.6 },
  start: { x: -6.4, z: 5.2, yaw: -.6 },
  bg: 0xe8f5e9, exposure: 1.1, models: ['dog', 'catG', 'van'], decoys: ['scale', 'xray', 'cages', 'window'],
  sparkY: { cabinet: 3.4, kitten: 4.6, exit: 3.0, back: 3.0, sound: 2.0 },
  intro: '🩺 <b>진료실과 입원실</b><br>진료실이 조용해요… 그때 <b>“끼이… 끼이…”</b> 어디선가 유령 같은 울음소리! 콩이가 무언가를 올려다보며 컹컹 짖어요.',
  hints: [
    '울음소리가 어디서 나는지 귀를 기울여요(<b>이상한 소리</b>). 북쪽의 커다란 <b>약장</b>에는 카드 꽂는 곳이 있어요. 동쪽 <b>뒷문</b>의 문제도 봐요.',
    '대기실에서 받은 <b>진료 카드</b>를 골라 약장을 눌러요. 약장은 <b>동그라미 모양</b> 물건만 골라야 열려요. 청진기를 얻으면 약장 꼭대기의 친구를 진찰해요.',
    '동그라미: <b>동전·단추·둥근 시계</b>. 고양이 3마리 다리 = 4 × 3 = <b>12</b>개. 뒷문: 별 25 + 하트 38 = <b>63</b>.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(2201);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 4.6;
    P.add(new THREE.HemisphereLight(0xffffff, 0xb0c4a8, .9)); P.add(new THREE.AmbientLight(0xffffff, .25));
    const tile = c.ctex(256, 256, (g, w) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#f1f8e9' : '#dcedc8'; g.fillRect(x * 64, y * 64, 64, 64); } }, [8, 6]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(20.4, 14.4), M(0xffffff, { r: .5, map: tile })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#f1f8e9'; g.fillRect(0, 0, w, h); g.fillStyle = '#c5e1a5'; g.fillRect(0, h * .7, w, h * .3); g.fillStyle = '#7cb342'; g.fillRect(0, h * .68, w, 6); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(124,179,66,.35)'; const x = 32 + i * 64, y = 70 + (i % 2) * 34; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(x + Math.cos(k * 1.57 + .78) * 12, y - 10 + Math.sin(k * 1.57 + .78) * 6, 5, 0, 7); g.fill(); } } }, [5, 1]) });
    S.add(plane(c, 20.4, H, wM, 0, H / 2, -7.2, 0)); S.add(plane(c, 20.4, H, wM, 0, H / 2, 7.2, Math.PI)); S.add(plane(c, 14.4, H, wM, -10.2, H / 2, 0, Math.PI / 2));
    S.add(plane(c, 5.0, H, wM, 10.2, H / 2, -4.7, -Math.PI / 2)); S.add(plane(c, 7.6, H, wM, 10.2, H / 2, 3.4, -Math.PI / 2)); S.add(plane(c, 1.8, H - 3.0, wM, 10.2, (H + 3.0) / 2, -1.3, -Math.PI / 2));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(20.4, 14.4), M(0xfafafa, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    for (const [x, z] of [[-4, 0], [4, 0], [0, 4]]) { S.add(at(box(1.6, .06, .8, M(0xffffff, { e: 0xffffff, ei: 1 })), x, H - .04, z)); const L = new THREE.PointLight(0xffffff, 12, 13, 1.3); L.position.set(x, H - .6, z); P.add(L); }
    /* 바깥(뒷문 너머 마당) */
    const out = new THREE.Group(); P.add(out); const og = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), M(0xffffff, { r: 1, map: noiseTex(c, [12, 12], [96, 160, 78], 20, 2400, 3) })); og.rotation.x = -Math.PI / 2; og.position.set(30, -.01, 0); out.add(og);
    out.add(skySphere(c, c.ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4fa8f0'); gr.addColorStop(.5, '#d6f0ff'); gr.addColorStop(1, '#a5d6a7'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), 60)); const mt = mountainRing(c, 55, 12, ['#5d9b5a', '#3e7a44'], 23); mt.position.y = 4; out.add(mt);
    for (const [x, z] of [[16, -6], [20, 5], [14, 8]]) { const t = roundTree(c, 5, 2, 0x43a047, 0x6d4c41); t.position.set(x, 0, z); out.add(t); }
    r.rbow = new THREE.Group(); r.rbow.position.set(28, -4, -2); r.rbow.rotation.y = -Math.PI / 2; out.add(r.rbow); [0xe53935, 0xfb8c00, 0xfdd835, 0x43a047, 0x1e88e5, 0x3949ab, 0x8e24aa].forEach((cc, i) => r.rbow.add(new THREE.Mesh(new THREE.TorusGeometry(16 - i * .7, .35, 6, 48, Math.PI), new THREE.MeshBasicMaterial({ color: cc, transparent: true, opacity: 0 }))));
    r.van = van(c); r.van.position.set(30, 0, 2.5); r.van.rotation.y = Math.PI; out.add(r.van); r.aunt = person(c, { top: 0xffffff, bot: 0x5c6bc0, hair: 0x3e2723, pony: 0x26a69a, glasses: true }); r.aunt.g.visible = false; out.add(r.aunt.g);
    /* 뒷문(동쪽) */
    r.bd = new THREE.Group(); r.bd.position.set(10.15, 0, -1.3); P.add(r.bd); r.bd.add(at(box(.14, 3.1, 2.0, M(0x80cbc4, { r: .5 })), 0, 1.55, 0)); r.bleaf = new THREE.Group(); r.bleaf.position.set(-.06, 0, -.85); r.bd.add(r.bleaf); r.bleaf.add(at(box(.08, 2.9, 1.7, M(0xffffff, { r: .5 })), 0, 1.45, .85)); r.bleaf.add(at(box(.09, .5, .5, M(0xb3e5fc)), 0, 2.2, .85)); r.bleaf.add(at(box(.24, .32, .16, M(0x37474f)), -.08, 1.4, 1.45));
    const bdl = label(c, 1.8, .34, '뒷문 · 마당으로', '#00897b', '#ffffff', 30); bdl.position.set(-.08, 3.35, 0); bdl.rotation.y = -Math.PI / 2; r.bd.add(bdl); obj('exit', r.bd, [8.6, -1.3], '마당으로 나가는 뒷문', 2.4);
    /* 대기실로 돌아가는 문(서쪽) */
    const bk = new THREE.Group(); bk.position.set(-10.15, 0, 4.4); P.add(bk); bk.add(at(box(.14, 3.0, 1.9, M(0xffffff, { r: .5 })), 0, 1.5, 0)); const bkl = label(c, 1.4, .3, '대기실', '#ffffff', '#00897b', 30); bkl.position.set(.09, 3.25, 0); bkl.rotation.y = Math.PI / 2; bk.add(bkl); obj('back', bk, [-8.6, 4.4], '대기실로 가는 문', 2.2);
    /* 진찰대 */
    const tb = new THREE.Group(); tb.position.set(-.6, 0, .4); P.add(tb); tb.add(at(box(.7, .85, .5, M(0xb0bec5, { r: .4, m: .3 })), 0, .42, 0)); tb.add(at(box(2.4, .12, 1.2, M(0xeceff1, { r: .3, m: .4 })), 0, .9, 0)); tb.add(at(box(2.2, .06, 1.0, M(0x4db6ac, { r: .6 })), 0, .98, 0)); tb.add(at(cyl(.4, .4, .3, M(0x4fc3f7, { r: .2, t: true, op: .7 }), 16), -.7, 1.15, 0)); col(-.6, .4, 1.3);
    const lamp = new THREE.Group(); lamp.position.set(-.6, 0, .4); P.add(lamp); lamp.add(rod(c, [1.4, 0, -.9], [1.4, 3.0, -.9], .05, M(0x90a4ae))); lamp.add(rod(c, [1.4, 3.0, -.9], [.2, 3.0, 0], .04, M(0x90a4ae))); lamp.add(at(cyl(.2, .45, .3, M(0xeceff1, { r: .4 }), 16), .2, 2.85, 0)); lamp.add(at(sph(.2, M(0xffffff, { e: 0xffffff, ei: 1.5 }), 10), .2, 2.72, 0));
    /* 커다란 약장(북쪽) + 꼭대기의 나비 */
    const cb = new THREE.Group(); cb.position.set(CAB.x, 0, CAB.z); P.add(cb); cb.add(at(box(3.0, 3.4, 1.0, M(0xffffff, { r: .5 })), 0, 1.7, 0)); cb.add(at(box(3.1, .15, 1.1, M(0x26a69a)), 0, 3.45, 0));
    r.cdoors = [-1, 1].map(s => { const hg = new THREE.Group(); hg.position.set(s * 1.45, 0, .52); cb.add(hg); hg.add(at(box(1.42, 2.4, .06, M(0xe0f2f1, { r: .3, t: true, op: .85 })), -s * .72, 2.0, 0)); hg.add(at(box(.06, .3, .06, M(0x90a4ae)), -s * 1.3, 2.0, .05)); return hg; });
    for (let i = 0; i < 3; i++) cb.add(at(box(2.8, .05, .8, M(0xeceff1)), 0, 1.1 + i * .8, 0)); for (let i = 0; i < 12; i++) cb.add(at(cyl(.1, .1, .3, M([0xe53935, 0x42a5f5, 0xffca28, 0x66bb6a][i % 4], { r: .4 }), 10), -1.1 + (i % 6) * .44, 1.32 + Math.floor(i / 6) * .8, -.1));
    r.steth = new THREE.Group(); r.steth.position.set(0, 2.85, .1); cb.add(r.steth); r.steth.add(new THREE.Mesh(new THREE.TorusGeometry(.18, .02, 6, 20, Math.PI * 1.6), M(0x37474f))); r.steth.add(at(cyl(.08, .08, .04, M(0x90a4ae, { m: .7 }), 12), 0, -.25, 0));
    cb.add(at(box(.36, .44, .08, M(0x37474f, { r: .4 })), 1.2, .8, .54)); r.slotM = M(0xff5252, { e: 0xff1744, ei: .6 }); cb.add(at(box(.2, .04, .09, r.slotM), 1.2, .95, .55)); cb.add(at(box(2.8, .6, .06, M(0xdcedc8)), 0, .4, .52));
    const cbl = label(c, 1.6, .34, '💊 약장', '#ffffff', '#00897b', 30); cbl.position.set(0, 3.72, .51); cb.add(cbl);
    col(CAB.x - .9, CAB.z, .9); col(CAB.x + .9, CAB.z, .9); obj('cabinet', cb, [CAB.x, -4.0], '커다란 약장', 2.6);
    r.kit = cat(c, 0xbdbdbd, 1.3); r.kit.g.position.set(CAB.x + .7, 3.53, CAB.z + .1); r.kit.g.rotation.y = -.4; P.add(r.kit.g); const kH = new THREE.Group(); kH.position.set(CAB.x + .7, 3.2, CAB.z); P.add(kH); kH.add(hitBox(c, 1.2, 1.4, 1.2)); obj('kitten', kH, [CAB.x + .4, -3.6], '약장 꼭대기', 3.0);
    for (let i = 0; i < 6; i++) { const pr = put(S, at(sph(.06, M(0x9e9e9e), 6), CAB.x - 2.6 + i * .32, .01, CAB.z + 2.6 - i * .35)); pr.scale.set(1, .2, 1.3); }
    /* 콩이(따라 들어옴) */
    r.dog = dog(c); r.dog.key.visible = false; r.dog.g.position.set(CAB.x - 1.2, 0, -3.8); r.dog.g.rotation.y = Math.PI * .9; P.add(r.dog.g);
    /* 소리 나는 곳 */
    const sd = new THREE.Group(); sd.position.set(0, 0, -2.4); P.add(sd); sd.add(hitBox(c, 3, 2, 2)); obj('sound', sd, [0, -.8], '이상한 소리', 2.4);
    /* 엑스레이 판·몸무게 저울·창문 */
    const xr = new THREE.Group(); xr.position.set(-3.4, 0, -7.1); P.add(xr); xr.add(at(box(2.4, 1.6, .12, M(0x37474f, { r: .4 })), 0, 2.3, 0)); const xs = screen(c, 2.2, 1.4, 256, 160, (g, w, h) => { g.fillStyle = '#e3f2fd'; g.fillRect(0, 0, w, h); g.fillStyle = '#263238'; g.fillRect(16, 12, w - 32, h - 24); g.strokeStyle = '#eceff1'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i < 9; i++) { g.moveTo(60 + i * 16, 50); g.quadraticCurveTo(68 + i * 16, 80, 60 + i * 16, 110); } g.stroke(); g.beginPath(); g.moveTo(50, 80); g.lineTo(200, 80); g.stroke(); g.beginPath(); g.arc(210, 72, 16, 0, 7); g.stroke(); }); xs.position.set(0, 2.3, .07); xr.add(xs); obj('xray', xr, [-3.4, -5.4], '엑스레이 판', 2.2);
    const sc = new THREE.Group(); sc.position.set(-6.6, 0, -4.8); P.add(sc); sc.add(at(box(1.6, .2, 1.2, M(0xb0bec5, { r: .3, m: .4 })), 0, .1, 0)); sc.add(at(box(.5, .6, .08, M(0x263238)), 0, .55, -.6)); sc.add(at(box(.4, .2, .02, M(0x000000, { e: 0x69f0ae, ei: .8 })), 0, .65, -.55)); obj('scale', sc, [-6.6, -3.4], '몸무게 저울', 2.0);
    const wn = screen(c, 3.6, 2.0, 360, 200, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#81d4fa'); gr.addColorStop(1, '#c8e6c9'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#66bb6a'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 20) g.lineTo(x, h * .6 - Math.sin(x / 50) * 20); g.lineTo(w, h); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(80, 40, 16, 0, 7); g.arc(100, 32, 20, 0, 7); g.arc(120, 40, 14, 0, 7); g.fill(); });
    wn.position.set(0, 2.4, 7.18); wn.rotation.y = Math.PI; S.add(wn); for (const x of [-1.85, 0, 1.85]) S.add(at(box(.12, 2.2, .12, M(0xffffff)), x, 2.4, 7.12)); S.add(at(box(3.9, .12, .12, M(0xffffff)), 0, 3.45, 7.12)); S.add(at(box(3.9, .2, .3, M(0xffffff)), 0, 1.35, 7.05));
    const wH = new THREE.Group(); wH.position.set(0, 0, 6.8); P.add(wH); wH.add(hitBox(c, 3.6, 3.2, .4)); obj('window', wH, [0, 5.4], '창문', 2.0);
    /* 입원실(서쪽): 우리 세 칸 */
    const cg = new THREE.Group(); cg.position.set(-8.9, 0, -.6); cg.rotation.y = Math.PI / 2; P.add(cg); const bar = M(0xb0bec5, { r: .3, m: .5 });
    for (let k = 0; k < 3; k++) { const x = -2.2 + k * 2.2; cg.add(at(box(2.0, .1, 1.4, M(0xfff8e1)), x, .7, 0)); cg.add(at(box(2.0, .1, 1.4, M(0xfff8e1)), x, 2.1, 0)); for (let i = 0; i <= 8; i++) cg.add(at(cyl(.02, .02, 1.3, bar, 4), x - .95 + i * .24, 1.4, .68)); }
    r.wheel = new THREE.Group(); r.wheel.position.set(-2.2, 1.15, 0); cg.add(r.wheel); r.wheel.add(new THREE.Mesh(new THREE.TorusGeometry(.36, .03, 6, 24), M(0xff7043))); for (let i = 0; i < 8; i++) { const sp = at(cyl(.01, .01, .7, M(0xff7043), 4), 0, 0, 0); sp.rotation.z = i * Math.PI / 8; r.wheel.add(sp); }
    { const hm = at(sph(.13, M(0xffcc80, { r: .9 }), 10), -2.2, .9, .05); hm.scale.set(1.3, 1, 1); cg.add(hm); }
    r.rab = new THREE.Group(); r.rab.position.set(0, .75, 0); cg.add(r.rab); { const wm = M(0xffffff, { r: .95 }); r.rab.add(at(sph(.25, wm, 12), 0, .22, 0)); r.rab.add(at(sph(.16, wm, 12), 0, .48, .16)); for (const k of [-1, 1]) { const e = at(sph(.05, wm, 8), k * .06, .7, .14); e.scale.set(1, 3, .6); r.rab.add(e); } }
    r.bird = new THREE.Group(); r.bird.position.set(2.2, 1.3, 0); cg.add(r.bird); { r.bird.add(at(sph(.17, M(0x43a047, { r: .6 }), 12), 0, 0, 0)); r.bird.add(at(sph(.11, M(0xfdd835, { r: .6 }), 10), 0, .2, .06)); r.bird.add(at(new THREE.Mesh(new THREE.ConeGeometry(.04, .1, 6), M(0xff7043)), 0, .2, .18)); put(cg, at(cyl(.015, .015, 1.0, M(0x8d6e63), 4), 2.2, 1.15, 0)).rotation.z = Math.PI / 2; }
    const cgl = label(c, 2.4, .36, '입원실 · 빨리 나아라!', '#ffffff', '#00897b', 28); cgl.position.set(0, 2.5, .7); cg.add(cgl);
    for (let z = -3.0; z <= 1.8; z += 1.2) col(-8.9, z, .8); obj('cages', cg, [-7.0, -.6], '입원실 친구들', 2.4);
    r.fade = fader(c); P.add(r.fade); r.conf = confetti(c, 140); r.conf.g.visible = false; P.add(r.conf.g);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { if (a.flag('exit')) return; a.toast('대기실로 가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    sound(a) { a.done('sound'); a.look('👂 이상한 소리', '<div class="paper">눈을 감고 귀를 기울여요…<br><b>“끼이… 끼이…”</b><br>유령 소리 같아요! 그런데 소리가 <b>높은 곳</b>에서 들려요. 콩이도 꼬리를 흔들며 <b>약장 쪽</b>을 올려다보고 있어요.<br>바닥에는 작은 <b>발자국</b>이 약장 쪽으로 이어지고, 약장 문에 회색 <b>털</b>이 붙어 있어요.</div>', 'sound'); },
    cabinet(a, sel) {
      if (a.flag('cabinet')) { a.toast('약장 문이 열려 있어요.', 1300); return; }
      if (!a.flag('cardIn')) { if (sel === 'card') { a.take('card'); a.setFlag('cardIn'); a.toast('💳 진료 카드를 꽂았어요! 약장 자물쇠 화면이 켜졌어요.', 2400); return; } if (sel) { a.wrongItem(); return; } a.toast('커다란 약장이에요. 아래쪽에 <b>카드 꽂는 곳</b>이 있어요. 유리 너머로 <b>청진기</b>가 보여요!', 2400); return; }
      a.lock({ type: 'pick', title: '💊 약장 자물쇠', intro: '<div class="paper">화면에 글씨가 떠요. “약장을 열려면 <b>동그라미 모양</b>인 물건을 <b>모두</b> 고르세요.”</div>', items: [['coin', '동전', '🪙'], ['book', '그림책', '📕'], ['button', '단추', '🔘'], ['cheese', '조각 치즈', '🧀'], ['clock', '동그란 시계', '🕒'], ['box', '선물 상자', '🎁']].map(([k, n, e]) => ({ k, n, e })), need: ['coin', 'button', 'clock'],
        ok: '삐빅! 약장 문이 스르르 열렸어요.', onSolve: () => { a.setFlag('cabinet'); a.done('cabinet'); const r = a.refsOf(1); if (r) r.cT = 0; setTimeout(() => a.give('steth', '몸속 소리를 들을 수 있는 청진기예요.'), 1200); } });
    },
    kitten(a, sel) {
      if (a.flag('kitten')) { a.toast('나비가 콩이 옆에서 가르릉~ 기분이 좋아요.', 1600); return; }
      if (!a.flag('seen')) { a.setFlag('seen'); a.done('seen'); a.look('😺 유령 소리의 정체!', '<div class="paper">까치발을 하고 약장 꼭대기를 올려다보니… 회색 아기 고양이 <b>나비</b>가 웅크리고 있어요!<br><b>“끼이… 끼이…”</b> 유령 소리는 나비의 울음소리였어요. 높은 곳에 올라갔다가 무서워서 못 내려온 거예요.</div><p class="small">나비가 기운이 없어 보여요. 진찰을 하려면 청진기가 필요해요.</p>', 'kitten0'); return; }
      if (sel !== 'steth') { if (sel) { a.wrongItem(); return; } a.toast(a.has('steth') ? '🩺 청진기를 골라 나비를 진찰해요.' : '나비가 기운이 없어 보여요. 약장 속 <b>청진기</b>로 진찰해 볼까요?', 2200); return; }
      a.lock({ type: 'quiz', title: '🩺 나비 진찰하기', intro: '<p>살금살금 사다리를 놓고 나비를 안아 내렸어요. 청진기를 대니 <b>“콩닥콩닥”</b> 소리가 들려요. 나비가 야옹~ 문제를 내요!</p>', qs: [['“나랑 친구 고양이 모두 <b>3마리</b>의 다리는 모두 몇 개일까냥?” (고양이 한 마리 다리는 4개)', ['7개', '12개', '15개'], 1]],
        ok: '나비가 기운을 차리고 하트 스티커를 줬어요!', onSolve: () => { a.setFlag('kitten'); a.done('kitten'); const r = a.refsOf(1); if (r) r.kT = 0; a.give('heart', '하트 스티커에 숫자 <b>38</b>이 적혀 있어요.');
          setTimeout(() => a.look('💝 진찰 결과', '<div class="paper" style="line-height:1.8">콩닥콩닥, 심장 소리가 아주 튼튼해요! 나비는 <b>아픈 게 아니라 겁이 나서</b> 높은 곳에 숨어 있었던 거예요.<br>그때 콩이가 나비 볼을 할짝! 나비가 콩이 품으로 쏙 들어가요.<br>아하! 콩이가 아침부터 <b>열쇠를 물고 다닌 건</b> 장난이 아니었어요. 진료실에 갇힌 친구 나비를 <b>찾아 달라고</b> 그랬던 거예요!</div>', 'kitten'), 1400); } });
    },
    exit(a, sel) {
      if (a.flag('exit')) return; if (sel) { a.wrongItem(); return; }
      const n = ['star', 'heart'].filter(k => a.has(k)).length;
      a.lock({ type: 'number', title: '🚪 마당으로 나가는 뒷문', intro: `<div class="paper" style="text-align:center;font-size:26px">⭐ ＋ ❤️ ＝ ?</div><p class="small">문의 숫자판: “두 스티커의 숫자를 <b>더하면</b> 문이 열려요.” · 가진 스티커 ${n}/2 (소지품을 눌러 숫자를 확인해요)</p>`, placeholder: '숫자', max: 3, answer: '63', wrong: v => { const s = String(v).trim(); return s === '2538' || s === '3825' ? '두 수를 나란히 붙이지 말고 더해 봐요!' : s === '53' ? '일의 자리 5 + 8 = 13, 받아올림을 잊지 말아요!' : s === '13' ? '십의 자리도 더해요. 20 + 30에 받아올림 10까지!' : null; },
        ok: '삐빅! 뒷문이 활짝 열렸어요!', onSolve: () => { a.setFlag('exit'); a.done('exit'); const r = a.refsOf(1); if (r) r.eT = 0; } });
    },
    scale(a) { a.toast('몸무게 저울이에요. 화면에 “콩이 6 kg”이라고 적혀 있어요.', 1800); },
    xray(a) { a.toast('강아지 뼈 사진이에요. 튼튼한 뼈! 콩이 거예요.', 1800); },
    cages(a) { a.beep(700, .08, 'sine', .04); a.toast('햄스터는 쳇바퀴를 돌리고, 토끼는 당근을 오물오물, 앵무새는 “안녕!” 하고 인사해요.', 2400); },
    window(a) { a.toast('창밖으로 초록 언덕이 보여요. 이모 차는 아직 안 보여요.', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 1);
    r.wheel.rotation.z -= dt * 6; r.rab.position.y = .75 + Math.abs(Math.sin(tt * 1.7)) * .06; r.bird.rotation.y = Math.sin(tt * 1.3) * .6;
    if (a.flag('cardIn')) r.slotM.emissive.setHex(0x00e676);
    if (a.flag('cabinet')) { if (r.cT === undefined) r.cT = 9; r.cT += dt; r.cdoors[0].rotation.y = -1.5 * sm(r.cT, 0, 1); r.cdoors[1].rotation.y = 1.5 * sm(r.cT, 0, 1); r.steth.visible = r.cT < 1.1; }
    const K = r.kit, D = r.dog; const done = a.flag('kitten');
    if (!done) { K.head.rotation.z = Math.sin(tt * 1.2) * .2; K.tail.rotation.z = Math.sin(tt * 2) * .3; K.g.position.set(CAB.x + .7, 3.53, CAB.z + .1);
      D.head.rotation.x = -.5 + Math.sin(tt * 4) * .05; D.tail.rotation.z = Math.sin(tt * 18) * .6; D.g.position.y = Math.abs(Math.sin(tt * 3)) * .05;
      const n = Math.floor(tt / 4.2); if (live && r.mw !== n) { r.mw = n; const d = Math.hypot((S.x ?? 0) - CAB.x, (S.z ?? 0) - CAB.z); if (d < 15) { a.beep(880, .25, 'sine', .035); setTimeout(() => a.beep(760, .35, 'sine', .03), 300); } if (!r.warned && d < 11) { r.warned = 1; a.toast('끼이… 끼이… 어디선가 유령 같은 울음소리가!', 2000); } } }
    else { if (r.kT === undefined) r.kT = 9; r.kT += dt; const u = sm(r.kT, 0, 1.2); K.g.position.set(CAB.x + .7 - u * 1.3, 3.53 * (1 - u), CAB.z + .1 + u * 2.3); K.g.rotation.y = Math.PI; K.tail.rotation.z = Math.sin(tt * 4) * .5; D.head.rotation.x = 0; D.g.rotation.y = -Math.PI * .1; D.tail.rotation.z = Math.sin(tt * 24) * .7; D.tongue.visible = true; }
    /* 탈출: 뒷문 → 마당, 이모 차 */
    if (a.flag('exit')) { if (r.eT === undefined) r.eT = 0; r.eT += dt; const t = r.eT; r.bleaf.rotation.y = -1.6 * sm(t, 0, 1.2);
      if (t > 1.0 && !modalOn()) { const x0 = r.x0 ?? (r.x0 = S.x ?? 8.6), z0 = r.z0 ?? (r.z0 = S.z ?? -1.3); const u = sm(t, 1.2, 4.2); const x = x0 + (13.5 - x0) * u, z = z0 + (-1.0 - z0) * u; camApply(r, a, { x, z, yaw: -Math.PI / 2 - sm(t, 4, 6.5) * .32, pitch: .03 }, 0); }
      const vu = sm(t, 3.0, 7.0); r.van.position.set(30 - 12 * vu, 0, 2.5); r.van.rotation.y = Math.PI;
      if (t > 7.2) { r.aunt.g.visible = true; const au = sm(t, 7.2, 8.6); r.aunt.g.position.set(17.4 - au * 2.4, 0, 1.0); r.aunt.g.rotation.y = -Math.PI / 2; r.aunt.arms[1].rotation.x = -2.6 + Math.sin(tt * 7) * .35; }
      r.rbow.children.forEach(m => m.material.opacity = .55 * sm(t, 6, 9));
      D.g.position.set(CAB.x - 1.2 + sm(t, 2, 6) * 8, 0, -3.8 + sm(t, 2, 6) * 3.0); D.g.rotation.y = Math.PI / 2; K.g.position.set(D.g.position.x - .5, 0, D.g.position.z + .6);
      if (t > 8.4 && !r.cf) { r.cf = 1; confBurst(r.conf, { x: 15.5, y: 2.5, z: -.6 }, 4, 4); a.toast('이모: “우리 꼬마 수의사, 최고야! 콩이랑 나비가 둘도 없는 친구가 됐구나!”', 3200); } confStep(r.conf, dt);
      if (live && t > 3 && !r.horn) { r.horn = 1; a.beep(330, .25, 'square', .04); setTimeout(() => a.beep(330, .25, 'square', .04), 320); }
      fadeTo(r, sm(t, 11.2, 12.4)); if (t > 12.6 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); } }
    else camApply(r, a, null);
  },
};

export default {
  id: 'g2-vet-3d', saveVer: 2, title: '꼬마 수의사의 하루', emoji: '🐶', subtitle: '2학년 · 수학 · 통합', grade: 2, homeUrl: '../../', sparkles: true,
  theme: { gold: '#2dd4bf', night: '#0f2e2b', panel: 'rgba(16,52,50,.9)', box1: '#134e4a', box2: '#0f3b38', line: 'rgba(45,212,191,.45)', btnink: '#042f2a', btnshadow: '#0f8f80' },
  story: `<p>숲속 <b>말랑말랑 동물 병원</b>. 수의사 이모가 산 너머 농장으로 <b>왕진</b>을 간 사이, 오늘 하루는 내가 <b>꼬마 수의사</b>예요!</p><p>그런데 장난꾸러기 강아지 <b>콩이</b>가 <b>진료실 열쇠</b>를 물고 마당을 뛰어다니고, 잠긴 진료실에서는 <b>“끼이… 끼이…”</b> 유령 같은 울음소리가 들려요. 아기 고양이 <b>나비</b>는 아침부터 보이지 않고요.</p><p>대기실과 마당, 진료실을 오가며 동물 친구들을 돌보고, 이모가 돌아오는 <b>세 시</b>에 마당으로 나가 맞이해요. 찾은 물건은 <b>골라서</b> 쓰고, 막히면 💡 힌트!</p>`,
  winText: `<p>뒷문이 열리자 초록 마당에 무지개가 떴어요. 🌈 “빵빵!” 이모의 왕진 차가 들어오고, 콩이와 나비가 나란히 달려 나가요.</p><p>이모: <i>“계절, 길이, 시각, 모양, 곱셈구구, 덧셈까지! 무엇보다 콩이 마음을 알아준 우리 꼬마 수의사, 최고야!”</i> 🐶🐱</p>`,
  titles: ['🏆 최고의 꼬마 수의사', '🩺 씩씩한 수의사', '🐾 동물 마음 통역사', '🐶 콩이의 단짝'],
  items: {
    bone: { n: '뼈다귀 간식', e: '🦴', d: '콩이가 제일 좋아하는 간식이에요.' },
    key: { n: '진료실 열쇠', e: '🔑', d: '진료실 문 열쇠예요.' },
    star: { n: '별 스티커', e: '⭐', d: '스티커에 숫자 <b>25</b>가 적혀 있어요.' },
    card: { n: '진료 카드', e: '💳', d: '진료실 약장을 열 때 써요.' },
    steth: { n: '청진기', e: '🩺', d: '몸속 소리를 들을 수 있어요.' },
    heart: { n: '하트 스티커', e: '❤️', d: '스티커에 숫자 <b>38</b>이 적혀 있어요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
