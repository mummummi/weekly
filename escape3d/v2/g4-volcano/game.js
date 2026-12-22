/* 4학년 「화산섬 구조 작전」 (새 버전) — 방 3개 (탐험 기지 ↔ 화석 동굴 ↔ 화산 전망대)
   화산섬 탐험 캠프! 마루 대장님이 자료를 모으러 나간 사이, 쿠르릉— 화산이 흔들리고 기지 문이 잠겼어요.
   동굴 쪽에서 들려오는 “쿠오오오—” 울음소리, 바닥의 거대한 발자국… 설마 아직 살아 있는 공룡?!
   방 1 탐험 기지(18 × 12 m 목조 기지, 창밖으로 연기 뿜는 화산, 흔들리는 등불)
     지층 표본(order 먼저 쌓인 층부터) → 헤드랜턴 · 혼합물 실험대(match) → 자석 · 삼각자 제도대(180 − 50 − 70 = 60) → 🔴 6
     지진계 옆 긴 막대 · 자석 + 막대 → 자석 막대 · 짐 상자 틈 + 자석 막대 → 쇠 열쇠 → 문
   방 2 화석 동굴(22 × 16 m, 종유석·빛나는 수정·김이 뿜어 나오는 틈·벽에 박힌 공룡 뼈 화석·거대한 발자국)
     어두운 바닥 + 헤드랜턴 → 동굴이 환해지고 붓 · 흙 묻은 바위 + 붓 → 화석(match 공룡·고사리·삼엽충) → 🟢 2
     반전 ① “쿠오오오” 울음소리 = 땅속 열기로 뿜어 나오는 수증기가 바위틈을 지나는 소리, 발자국 = 공룡 발자국 화석!
     거울 + 헤드랜턴 → 거울에 비친 글자 → 글자 자물쇠 문(마그마)
   방 3 화산 전망대(24 × 18 m 절벽 위 전망대, 거대한 화산과 연기 기둥, 바다, 헬기 착륙장)
     구급 상자(quiz 지진 대처) → 건전지 · 화산 모형(match 고체·액체·기체) → 🔵 9 · 무전기 + 건전지 → 296
     반전 ② 구조 헬리콥터 조종사는 바로 마루 대장님! 화산은 큰 폭발이 아니라 수증기 분출이었어요
     헬리콥터를 타고 노을 진 화산섬 위를 한 바퀴 — 바다엔 돌고래, 하늘엔 무지개
   교과: 과학(지층과 화석, 혼합물의 분리, 화산과 지진, 거울) · 수학(삼각형의 세 각) */
import { heroesOf } from '../engine/kit2.js?v=23';
import { TXT, label, screen, plane, sm, sprite, glowTex, plankTex, noiseTex, person, skySphere, railing, fader, fadeTo, flatten, hitBox, modalOn, camApply, rr, setSeed } from '../engine/kit2.js?v=23';
const put = (p, o) => (p.add(o), o);

const LAYERS = [['a', '㉮ 모래층 (맨 위)', '#e8c98a'], ['b', '㉯ 자갈층', '#a1887f'], ['c', '㉰ 진흙층 (조개 화석)', '#8d6e63'], ['d', '㉱ 사암층 (맨 아래)', '#c2a476']];
const layerSvg = () => `<svg viewBox="0 0 200 120" style="width:100%;max-width:300px;display:block;margin:6px auto;border-radius:10px">${LAYERS.map(([k, n, c], i) => `<rect x="0" y="${i * 30}" width="200" height="30" fill="${c}"/><text x="10" y="${i * 30 + 20}" font-size="13" font-family="Jua" fill="#2b1a0e">${n}</text>`).join('')}</svg>`;
const mirrorSvg = `<svg viewBox="0 0 240 110" style="width:100%;max-width:320px;display:block;margin:6px auto;background:#2b2230;border-radius:12px"><g transform="translate(240,0) scale(-1,1)"><text x="120" y="72" text-anchor="middle" font-size="54" font-family="Jua" fill="#ffe082">마그마</text></g></svg>`;
const woodF = (c, rep) => plankTex(c, rep, [160, 112, 70], { n: 8 });
const canvasTex = (c, rep) => c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#c9b48a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(120,95,60,${.05 + rr() * .1})`; g.fillRect(rr() * w, rr() * h, 2, 2); } g.strokeStyle = '#8d7a56'; g.lineWidth = 6; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }, rep);
const rockTex = (c, rep, base = [96, 84, 78]) => noiseTex(c, rep, base, 26, 2600, 4);
function skyTex(c, k) { return c.ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); if (k === 'sunset') { gr.addColorStop(0, '#3b2c6e'); gr.addColorStop(.3, '#c0577a'); gr.addColorStop(.46, '#ffb36b'); gr.addColorStop(.5, '#ffd9a0'); gr.addColorStop(.52, '#2a6a90'); gr.addColorStop(1, '#123a52'); } else { gr.addColorStop(0, '#5a6c80'); gr.addColorStop(.45, '#b7a898'); gr.addColorStop(.5, '#d9c2a2'); gr.addColorStop(.52, '#3a7090'); gr.addColorStop(1, '#1c4458'); } g.fillStyle = gr; g.fillRect(0, 0, w, h); }); }
function volcanoMesh(c, s) { const { THREE, M } = c; const g = new THREE.Group(); const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push(new THREE.Vector2(s * (1 - t * .86) * (1 + Math.sin(t * 9) * .02), t * s * .62)); } pts.push(new THREE.Vector2(s * .1, s * .6)); const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), M(0xa88a76, { r: 1, map: rockTex(c, [6, 3], [150, 122, 104]) })); g.add(m); const crater = new THREE.Mesh(new THREE.CircleGeometry(s * .13, 24), M(0xff5722, { e: 0xff3d00, ei: 1.4 })); crater.rotation.x = -Math.PI / 2; crater.position.y = s * .6; g.add(crater); for (let i = 0; i < 5; i++) { const lv = new THREE.Mesh(new THREE.PlaneGeometry(s * .03, s * .5), M(0xff6d00, { e: 0xff3d00, ei: 1.2, side: THREE.DoubleSide })); const a = i * 1.3; lv.position.set(Math.cos(a) * s * .3, s * .38, Math.sin(a) * s * .3); lv.lookAt(0, s * .38, 0); lv.rotation.x += .55; g.add(lv); } return g; }
function plume(c, P, x, y, z, s, n) { const T = glowTex(c, '120,110,105'); const arr = []; for (let i = 0; i < n; i++) { const sp = sprite(c, T, s, .6, false); P.add(sp); arr.push({ sp, o: rr() }); } return { arr, x, y, z, s }; }
function plumeStep(Pl, tt, k = 1) { Pl.arr.forEach(o => { const q = (tt * .05 + o.o) % 1; o.sp.position.set(Pl.x + Math.sin(o.o * 20) * Pl.s * .2 + q * Pl.s * 1.6, Pl.y + q * Pl.s * 4, Pl.z + Math.cos(o.o * 20) * Pl.s * .2); o.sp.scale.setScalar(Pl.s * (.6 + q * 1.6)); o.sp.material.opacity = .55 * (1 - q) * k; }); }
function sea(c, P, y) { const { THREE } = c; const t = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#1d6a90'; g.fillRect(0, 0, w, h); for (let i = 0; i < 120; i++) { const x = rr() * w, y2 = rr() * h, l = 10 + rr() * 24; g.strokeStyle = `rgba(255,255,255,${.1 + rr() * .2})`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y2); g.quadraticCurveTo(x + l / 2, y2 - 4, x + l, y2); g.stroke(); } }, [50, 50]); const m = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.MeshBasicMaterial({ map: t, fog: false })); m.rotation.x = -Math.PI / 2; m.position.y = y; P.add(m); return { m, t }; }
function lanternM(c, P, x, y, z) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); g.position.set(x, y, z); P.add(g); g.add(at(cyl(.01, .01, .5, M(0x222222), 4), 0, -.25, 0)); g.add(at(box(.26, .34, .26, M(0xffd27a, { e: 0xffb040, ei: 1.4 })), 0, -.68, 0)); g.add(at(box(.3, .06, .3, M(0x333333)), 0, -.48, 0)); const L = new THREE.PointLight(0xffc070, 5, 9, 1.4); L.position.y = -.8; g.add(L); return g; }
function campBag(c, col) { const m = c.MD && c.MD('bagkit'); if (!m) return null; let q = null; const o = c.byName(m, 'bag'); o && o.traverse(z => { if (!q && z.isMesh) q = z.geometry; }); if (!q) return null; const mt = c.M(0xffffff, { r: .95 }).clone(); mt.vertexColors = true; return new c.THREE.Mesh(c.tint(q, col, 0xfaf3e6, 0x3a3f46), mt); }
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function dinoSkeleton(c, s, col = 0xe8dcc0) { const m = c.MD && c.MD('dino'); if (!m) return dinoSkeletonOld(c, s, col); const g = new c.THREE.Group(); g.add(m); g.scale.setScalar(s); return g; }
function dinoSkeletonOld(c, s, col = 0xe8dcc0) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const bm = M(col, { r: .8 }); const spine = []; for (let i = 0; i < 22; i++) { const t = i / 21; const x = -2.4 + t * 5.0; const y = 1.6 + Math.sin(t * Math.PI) * .5 - (t > .8 ? (t - .8) * 1.4 : 0) + (t < .2 ? (.2 - t) * -1.2 : 0); const v = at(sph(.09 + Math.sin(t * Math.PI) * .05, bm, 8), x, y, 0); g.add(v); spine.push([x, y]); } for (let i = 5; i < 14; i++) { const [x, y] = spine[i]; const rib = new THREE.Mesh(new THREE.TorusGeometry(.42 - Math.abs(i - 9.5) * .04, .035, 6, 14, Math.PI), bm); rib.position.set(x, y - .38, 0); rib.rotation.set(0, Math.PI / 2, Math.PI); g.add(rib); } const skull = new THREE.Group(); skull.position.set(2.9, 2.0, 0); g.add(skull); const sk = at(sph(.32, bm, 12), 0, 0, 0); sk.scale.set(1.5, .9, .8); skull.add(sk); const jaw = at(sph(.22, bm, 10), .35, -.22, 0); jaw.scale.set(1.6, .45, .7); skull.add(jaw); for (let i = 0; i < 6; i++) { const tooth = new THREE.Mesh(new THREE.ConeGeometry(.03, .1, 5), M(0xffffff)); tooth.position.set(.15 + i * .1, -.12, .12); tooth.rotation.x = Math.PI; skull.add(tooth); } skull.add(at(sph(.08, M(0x2a2018), 8), .1, .08, .24)); for (const [hx, ln, ang] of [[-1.0, 1.4, .12], [-.75, 1.4, .04], [1.6, .7, .45], [1.8, .7, .3]]) { const leg = new THREE.Group(); leg.position.set(hx, ln > 1 ? 1.5 : 1.75, hx < 0 ? .15 : .25); g.add(leg); leg.add(at(cyl(.07, .05, ln, bm, 6), 0, -ln / 2, 0)); leg.rotation.z = ang; leg.add(at(sph(.08, bm, 6), 0, -ln, 0)); } g.scale.setScalar(s); return g; }
function footprint(c, s) { const { THREE, M } = c; const t = c.ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(40,30,25,.75)'; g.beginPath(); g.ellipse(64, 84, 26, 30, 0, 0, 7); g.fill(); for (const [x, y, r] of [[30, 34, -0.4], [64, 22, 0], [98, 34, .4]]) { g.save(); g.translate(x, y); g.rotate(r); g.beginPath(); g.ellipse(0, 0, 11, 24, 0, 0, 7); g.fill(); g.restore(); } }); const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; return m; }
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function helicopter(c) { const m = c.MD && c.MD('heli'); if (!m) return helicopterOld(c); const { THREE, M, sph, at } = c; const g = new THREE.Group(); g.add(m);
  const glass = at(sph(1, M(0x9fdcf7, { t: true, op: .28, r: .05 }), 24), 0, 1.62, .1); glass.material.depthWrite = false; glass.scale.set(1.1, 1.03, 1.72); g.add(glass);
  for (const k of [-1, 1]) { const lb = label(c, 1.5, .34, '🚁 구조대', '#ffffff', '#e53935', 40); lb.position.set(k * .42, 2.02, -2.5); lb.rotation.y = k * Math.PI / 2; g.add(lb); }
  const pilot = person(c, { sit: true, top: 0xff7043, bot: 0x37474f, hair: 0x3e2723, s: .8, cap: 0xffffff }); pilot.g.position.set(-.38, .88, .38); g.add(pilot.g); const me = person(c, { sit: true, top: 0x42a5f5, bot: 0x5d4037, hair: 0x4e342e, s: .72 }); me.g.position.set(.38, .92, .38); me.g.visible = false; g.add(me.g);
  return { g, rot: c.byName(m, 'rotor'), tr: c.byName(m, 'trotor'), pilot, me }; }
function helicopterOld(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const red = M(0xe53935, { r: .45 }), wht = M(0xf5f5f5, { r: .4 }), dk = M(0x263238, { r: .5 }); const body = at(sph(1.2, red, 20), 0, 1.6, 0); body.scale.set(1, .9, 1.6); g.add(body); const glass = at(sph(1.0, M(0x81d4fa, { t: true, op: .55, r: .05 }), 18), 0, 1.75, .9); glass.scale.set(.95, .8, .9); g.add(glass); const boom = at(cyl(.22, .35, 4.0, red, 10), 0, 1.9, -3.2); boom.rotation.x = Math.PI / 2; g.add(boom); g.add(at(box(.1, 1.0, .7, red), 0, 2.4, -5.1)); const tr = new THREE.Group(); tr.position.set(.15, 2.3, -5.1); g.add(tr); tr.add(at(box(.04, 1.4, .14, dk), 0, 0, 0)); for (const k of [-1, 1]) { g.add(at(box(.1, .1, 3.0, dk), k * .85, .2, 0)); g.add(at(box(.06, .7, .06, dk), k * .7, .55, .7)); g.add(at(box(.06, .7, .06, dk), k * .7, .55, -.7)); } g.add(at(cyl(.12, .12, .5, dk, 8), 0, 3.0, 0)); const rot = new THREE.Group(); rot.position.y = 3.25; g.add(rot); for (let i = 0; i < 4; i++) { const b = at(box(4.6, .04, .3, dk), 2.3, 0, 0); const bg = new THREE.Group(); bg.rotation.y = i * Math.PI / 2; bg.add(b); rot.add(bg); } const lb = label(c, 1.6, .4, '🚁 구조대', '#ffffff', '#e53935', 40); lb.position.set(1.21, 1.6, -.6); lb.rotation.y = Math.PI / 2; g.add(lb); const pilot = person(c, { top: 0xff7043, bot: 0x37474f, hair: 0x3e2723, s: .8, cap: 0xffffff }); pilot.g.position.set(-.35, .9, .7); g.add(pilot.g); const me = person(c, { top: 0x42a5f5, bot: 0x5d4037, hair: 0x4e342e, s: .72 }); me.g.position.set(.42, .9, .55); me.g.visible = false; g.add(me.g); return { g, rot, tr, pilot, me }; }

/* ===================== 방 1: 탐험 기지 ===================== */
const room1 = {
  id: 'base', far: 600, name: '탐험 기지',
  bounds: { type: 'rect', hw: 8.6, hd: 5.6 },
  start: { x: 0, z: 4.4, yaw: 0 }, backStart: { x: -6.4, z: -4.2, yaw: Math.PI },
  bg: 0x1a1410, exposure: 1.15, models: ['dino', 'heli', 'bagkit'], decoys: ['window', 'map', 'bunk'],
  sparkY: { strata: 2.2, beaker: 1.6, angle: 1.6, seismo: 1.6, crates: 1.6, door: 2.8, window: 2.6, map: 2.6, bunk: 1.2 },
  intro: '⛺ <b>탐험 기지</b><br>쿠르르릉! 바닥이 흔들리고 기지 문이 잠겼어요. 창밖의 화산이 시커먼 연기를 뿜어요. 마루 대장님은 자료를 모으러 나가셨대요…',
  hints: ['<b>지층 표본</b>·<b>혼합물 실험대</b>·<b>삼각자 제도대</b>를 풀어요. <b>지진계</b> 옆에도 쓸 만한 게 있어요. 문 열쇠는 <b>짐 상자 틈</b> 깊숙이 떨어져 있어요.', '지층은 아래층이 먼저 쌓여요. 자석과 긴 막대를 소지품에서 차례로 눌러 합쳐 자석 막대를 만들고, 골라서 짐 상자 틈에 써요.', '지층: ㉱ → ㉰ → ㉯ → ㉮. 콩·좁쌀 = 체, 철가루 = 자석, 흙탕물 = 거름종이, 소금물 = 증발. 삼각형: 180 − 50 − 70 = <b>60</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(4101);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 4.6;
    P.add(new THREE.HemisphereLight(0xffe6c8, 0x2a2016, .55)); P.add(new THREE.AmbientLight(0x5a4632, .35));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), M(0xffffff, { r: .9, map: woodF(c, [5, 3]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const cM = M(0xffffff, { r: 1, map: canvasTex(c, [4, 1]) });
    S.add(plane(c, 18, H, cM, 0, H / 2, 6, Math.PI)); S.add(plane(c, 12, H, cM, -9, H / 2, 0, Math.PI / 2)); S.add(plane(c, 12, H, cM, 9, H / 2, 0, -Math.PI / 2)); S.add(plane(c, 18, 1.0, cM, 0, .5, -6, 0)); S.add(plane(c, 18, 1.0, cM, 0, H - .5, -6, 0)); for (const x of [-8.25, -2.75, 2.75, 8.25]) S.add(plane(c, 1.5, 2.6, cM, x, 2.3, -6, 0));
    for (const x of [-5.5, 0, 5.5]) { S.add(at(box(4.0, 2.6, .04, M(0xcfe8f5, { t: true, op: .15 })), x, 2.3, -6)); S.add(at(box(.1, 2.6, .1, M(0x5d4037)), x, 2.3, -5.97)); }
    const roof = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), M(0xffffff, { r: 1, map: canvasTex(c, [5, 3]) })); roof.rotation.x = Math.PI / 2; roof.position.y = H; S.add(roof); for (let x = -8; x <= 8; x += 4) S.add(at(box(.25, .25, 12, M(0x5d4037)), x, H - .15, 0));
    P.add(skySphere(c, skyTex(c, 'day'), 240)); r.sea = sea(c, P, -14); const vol = volcanoMesh(c, 60); vol.position.set(10, -14, -120); P.add(vol); r.pl = plume(c, P, 10, 22, -120, 10, 16); const isl = new THREE.Mesh(new THREE.SphereGeometry(60, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(0x557a3a, { r: 1 })); isl.scale.y = .15; isl.position.set(0, -14, -20); P.add(isl);
    r.lan = [lanternM(c, P, -4, H, -1), lanternM(c, P, 4, H, -1), lanternM(c, P, 0, H, 3)];
    /* 지층 표본(서쪽) */
    const st = new THREE.Group(); st.position.set(-8.4, 0, -2.6); st.rotation.y = Math.PI / 2; P.add(st); LAYERS.slice().reverse().forEach(([k, n, cc], i) => st.add(at(box(2.0, .45, .8, M(parseInt(cc.slice(1), 16), { r: 1 })), 0, .25 + i * .46, 0))); st.add(at(sph(.12, M(0xfff3e0), 8), .3, .25 + 1 * .46, .41)); const stl = label(c, 1.8, .3, '🪨 지층 표본', '#4e342e', '#ffe0b2', 28); stl.position.set(0, 2.2, .41); st.add(stl); r.stDrw = new THREE.Group(); st.add(r.stDrw); r.stDrw.add(at(box(1.0, .2, .1, M(0x6d4c41)), 0, .2, .45));
    col(-8.4, -2.6, 1.1); obj('strata', st, [-7.0, -2.6], '지층 표본', 2.0);
    /* 혼합물 실험대(서쪽 남) */
    const bk = new THREE.Group(); bk.position.set(-7.4, 0, 2.6); P.add(bk); bk.add(at(box(2.6, .9, 1.2, M(0xeceff1)), 0, .45, 0)); const bc = [0x8d6e63, 0xb0bec5, 0x80cbc4, 0xfff59d]; bc.forEach((cc, i) => { bk.add(at(cyl(.15, .13, .35, M(0xe1f5fe, { t: true, op: .4 }), 12), -.9 + i * .6, 1.08, 0)); bk.add(at(cyl(.13, .12, .18, M(cc), 12), -.9 + i * .6, 1.0, 0)); }); bk.add(at(box(.8, .05, .5, M(0x9e9e9e)), .3, .93, .35));
    col(-7.4, 2.6, 1.3); obj('beaker', bk, [-7.4, 4.1], '혼합물 실험대', 2.0);
    /* 삼각자 제도대(동쪽) */
    const an = new THREE.Group(); an.position.set(7.4, 0, 2.6); P.add(an); an.add(at(box(2.2, .1, 1.4, M(0x8d6e63)), 0, .95, 0)); for (const [x, z] of [[-1, -.6], [1, -.6], [-1, .6], [1, .6]]) an.add(at(box(.08, .95, .08, M(0x5d4037)), x, .47, z)); const tri = new THREE.Shape(); tri.moveTo(-.6, 0); tri.lineTo(.6, 0); tri.lineTo(-.1, .8); tri.lineTo(-.6, 0); const tm = new THREE.Mesh(new THREE.ShapeGeometry(tri), M(0x4fc3f7, { t: true, op: .7, side: THREE.DoubleSide })); tm.rotation.x = -Math.PI / 2; tm.position.set(0, 1.01, .3); an.add(tm); const al = label(c, .9, .24, '50° · 70° · ?°', '#fff8e1', '#c62828', 30); al.rotation.x = -Math.PI / 2; al.position.set(.4, 1.02, -.35); an.add(al);
    col(7.4, 2.6, 1.2); obj('angle', an, [7.4, 4.2], '삼각자 제도대', 2.0);
    /* 지진계(동쪽 북) */
    const se = new THREE.Group(); se.position.set(7.6, 0, -2.6); P.add(se); se.add(at(box(1.6, .9, .9, M(0x455a64)), 0, .45, 0)); se.add(at(box(1.2, .05, .6, M(0xffffff)), 0, .93, 0)); r.needle = new THREE.Group(); r.needle.position.set(0, 1.25, -.1); se.add(r.needle); r.needle.add(at(box(.02, .35, .02, M(0xc62828)), 0, -.17, 0)); se.add(at(box(.1, .5, .1, M(0x263238)), 0, 1.2, -.25)); r.wave = screen(c, 1.1, .35, 260, 80, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c62828'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x < w; x += 2) g.lineTo(x, h / 2 + Math.sin(x * .3) * (x > 140 ? 30 : 6)); g.stroke(); }); r.wave.rotation.x = -Math.PI / 2; r.wave.position.set(0, .96, .05); se.add(r.wave); r.stickM = at(cyl(.03, .03, 2.0, M(0x8d6e63), 6), .9, 1.0, .2); r.stickM.rotation.z = .25; se.add(r.stickM);
    col(7.6, -2.6, 1.0); obj('seismo', se, [6.2, -2.6], '지진계', 2.0);
    /* 짐 상자 더미(가운데 북) */
    const cr = new THREE.Group(); cr.position.set(-.8, 0, -4.6); P.add(cr); [[-1.0, 0, 1.0, 0], [.1, 0, .9, .1], [1.2, 0, 1.0, -.05], [-.5, 1.0, .9, .1], [.7, .9, .8, 0]].forEach(([x, y, s2, ry]) => { const k = at(box(s2, s2, s2, M(0xa0723f, { r: .9 })), x, y + s2 / 2, 0); k.rotation.y = ry; cr.add(k); }); cr.add(at(box(.18, .9, .5, M(0x111111)), .65, .45, .2)); const gl = sprite(c, glowTex(c, '255,210,90'), .25, .7); gl.position.set(.65, .3, .45); cr.add(gl);
    for (const x of [-1.8, -.6, .6]) col(x, -4.6, .75); obj('crates', cr, [-.6, -3.0], '짐 상자 틈', 2.0);
    /* 지도·침상·창 */
    const mp = screen(c, 2.4, 1.6, 360, 240, (g, w, h) => { g.fillStyle = '#f0dcb0'; g.fillRect(0, 0, w, h); g.fillStyle = '#7fb069'; g.beginPath(); g.ellipse(180, 130, 140, 90, 0, 0, 7); g.fill(); g.fillStyle = '#6d4c41'; g.beginPath(); g.moveTo(200, 60); g.lineTo(250, 150); g.lineTo(150, 150); g.fill(); g.fillStyle = '#ff5722'; g.beginPath(); g.arc(200, 70, 10, 0, 7); g.fill(); TXT(g, '⛺ 기지 → 🦴 동굴 → 🔭 전망대', w / 2, 220, 20, '#3e2723'); TXT(g, '화산섬 지도', w / 2, 24, 24, '#3e2723'); }); mp.position.set(4.2, 2.6, 5.97); mp.rotation.y = Math.PI; P.add(mp); const mpH = new THREE.Group(); mpH.position.set(4.2, 0, 5.8); P.add(mpH); put(mpH, hitBox(c, 2.4, 1.8, .3)).position.y = 2.6; obj('map', mpH, [4.2, 4.4], '화산섬 지도', 2.2);
    const bu = new THREE.Group(); bu.position.set(-4.4, 0, 5.0); P.add(bu); bu.add(at(box(2.4, .5, 1.0, M(0x6d4c41)), 0, .25, 0)); { const cb = campBag(c, 0x5c6bc0); if (cb) { cb.rotation.y = Math.PI / 2; cb.position.y = .5; bu.add(cb); } else bu.add(at(box(2.2, .2, .9, M(0x5c6bc0, { r: 1 })), 0, .6, 0)); } col(-4.4, 5.0, 1.2); obj('bunk', bu, [-4.4, 3.8], '침낭', 1.8);
    const wH = new THREE.Group(); wH.position.set(0, 0, -5.9); P.add(wH); put(wH, hitBox(c, 4, 2.6, .2)).position.y = 2.3; obj('window', wH, [2.8, -3.6], '창밖의 화산', 2.4);
    /* 문(서쪽 북) → 동굴 */
    r.dg = new THREE.Group(); r.dg.position.set(-8.95, 0, -4.6); r.dg.rotation.y = Math.PI / 2; P.add(r.dg); r.dg.add(at(box(1.8, 2.9, .12, M(0x4e342e)), 0, 1.45, 0)); r.dp = new THREE.Group(); r.dp.position.x = -.75; r.dg.add(r.dp); r.dp.add(at(box(1.5, 2.6, .1, M(0x795548, { r: .8 })), .75, 1.3, .06)); r.dp.add(at(box(.2, .3, .1, M(0xc9a227, { e: 0x3a2800, ei: .5 })), 1.25, 1.3, .12)); const ldl = label(c, 1.6, .3, '🦴 화석 동굴', '#3e2723', '#ffe0b2', 26); ldl.position.set(0, 3.1, .07); r.dg.add(ldl);
    obj('door', r.dg, [-7.4, -4.6], '동굴로 가는 문', 2.2);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    window(a) { a.done('window'); a.toast('창밖 화산이 시커먼 연기를 뿜어요. 꼭대기가 빨갛게 빛나요! 빨리 전망대로 가서 구조 요청을 해야 해요.', 2400); },
    map(a) { a.done('map'); a.look('🗺️ 화산섬 지도', '<div class="paper">⛺ 탐험 기지 → 🦴 화석 동굴 → 🔭 화산 전망대<br>전망대에는 <b>구조 무전기</b>와 헬기 착륙장이 있어요.<br><span class="small">지도 귀퉁이 메모: “동굴의 큰 발자국 — 꼭 사진 찍어 둘 것! — 마루”</span></div>', 'map'); },
    bunk(a) { a.toast('마루 대장님의 침낭이에요. 베개 옆에 조종사 헬멧 자국이…?', 1800); },
    strata(a, sel) {
      if (a.flag('strata')) { a.look('🪨 지층 표본', layerSvg()); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'order', title: '🪨 지층 표본 서랍', intro: `<p>표본 서랍에 쪽지가 있어요.</p>${layerSvg()}<div class="paper">“지층이 <b>쌓인 순서대로</b>(가장 먼저 쌓인 층부터) 버튼을 눌러라.”</div>`, items: LAYERS.map(([k, n]) => ({ k, n, e: '🪨' })), order: ['d', 'c', 'b', 'a'],
        ok: '서랍이 열렸어요! 탐험용 헤드랜턴이 들어 있어요.', onSolve: () => { a.setFlag('strata'); a.done('strata'); a.give('torch', '어두운 곳을 비출 수 있어요.'); } });
    },
    beaker(a, sel) {
      if (a.flag('beaker')) { a.toast('실험대 상자는 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '⚗️ 혼합물 실험대', intro: '<div class="paper">“섞여 있는 것을 나누는 알맞은 방법을 모두 짝지으면 상자가 열린다.”</div>', left: ['🫘 콩과 좁쌀', '🧲 철가루와 모래', '🟤 흙탕물', '🧂 소금물'], right: ['물을 증발시키기', '자석 대기', '거름종이로 거르기', '체로 거르기'], answer: [3, 1, 2, 0],
        ok: '딸깍! 실험대 상자에서 자석이 나왔어요.', onSolve: () => { a.setFlag('beaker'); a.done('beaker'); a.give('magnet', '쇠붙이를 끌어당겨요.'); } });
    },
    angle(a, sel) {
      if (a.flag('angle')) { a.toast('서랍은 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '📐 삼각자 제도대', intro: '<div class="paper">삼각형 모양 서랍이에요. 두 각에 <b>50°</b>와 <b>70°</b>라고 적혀 있고, 나머지 한 각 자리에 숫자 자물쇠가 있어요.</div>', placeholder: '각도 (숫자만)', max: 3, answer: '60', wrong: v => (String(v).trim() === '120' ? '120°는 두 각을 더한 값이에요. 삼각형 세 각의 합은 180°!' : null),
        ok: '서랍이 열렸어요! 빨간 보석이 반짝여요.', onSolve: () => { a.setFlag('angle'); a.done('angle'); a.give('gem1', '뒷면에 숫자 <b>6</b>이 새겨져 있어요.'); } });
    },
    seismo(a, sel) {
      if (sel) { a.wrongItem(); return; }
      if (!a.flag('stick')) { a.setFlag('stick'); a.done('seismo'); a.toast('지진계 옆에 세워 둔 <b>긴 막대</b>를 챙겼어요. 바늘이 크게 흔들려요!', 2400); setTimeout(() => a.give('stick', '손이 닿지 않는 곳에 쓸 수 있겠어요.'), 300); return; }
      a.toast('지진계 바늘이 계속 흔들리고 있어요… 땅속에서 무언가 움직이는 중이에요.', 1800);
    },
    crates(a, sel) {
      if (a.flag('key')) { a.toast('틈은 이제 비어 있어요.', 1200); return; }
      if (sel === 'magrod') { a.setFlag('key'); a.done('crates'); a.take('magrod'); a.look('🧲 자석 막대로 쏙!', '<p>틈 깊숙이 자석 막대를 넣자 <b>쇠 열쇠</b>가 딸깍 붙어 나왔어요!</p>'); setTimeout(() => a.give('key', '동굴로 가는 문 열쇠예요.'), 400); return; }
      if (sel === 'magnet') { a.toast('자석은 있는데 손이 틈 안까지 안 닿아요. <b>길게</b> 만들 방법이 없을까요?', 2600); return; }
      if (sel === 'stick') { a.toast('막대로 열쇠를 건드렸지만 쇠 열쇠가 막대에 붙지 않아요.', 2400); return; } if (sel) { a.wrongItem(); return; }
      a.toast('짐 상자 사이 좁은 틈 깊숙이 <b>열쇠</b>가 반짝여요. 손이 닿지 않아요!', 2400);
    },
    door(a, sel) {
      if (a.flag('door1')) { a.toast('화석 동굴로 가요.', 900); setTimeout(() => a.goRoom(1), 400); return; }
      if (sel !== 'key') { if (sel) { a.wrongItem(); return; } a.toast(a.has('key') ? '🔑 열쇠를 소지품에서 골라 문을 눌러요!' : '문이 잠겨 있어요. 열쇠 구멍이 있어요.', 2200); return; }
      a.take('key'); a.setFlag('door1'); a.done('door'); a.good(); a.toast('철컥! 문이 열렸어요. 동굴 쪽에서 “쿠오오오—” 소리가…!', 2400); setTimeout(() => a.goRoom(1), 1600);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return;
    const q = Math.sin(tt * .9) > .85 ? 1 : .2; r.lan.forEach((l, i) => { l.rotation.z = Math.sin(tt * 7 + i) * .08 * q + Math.sin(tt + i) * .03; }); r.needle.rotation.z = Math.sin(tt * 22) * .35 * q;
    plumeStep(r.pl, tt); r.sea.t.offset.set(tt * .003, tt * .006);
    r.stickM.visible = !a.flag('stick'); if (a.flag('strata')) r.stDrw.position.z = Math.min(.5, r.stDrw.position.z + dt);
    if (a.flag('door1')) r.dp.rotation.y = Math.max(-1.5, r.dp.rotation.y - dt * 2);
  },
};

/* ===================== 방 2: 화석 동굴 ===================== */
const room2 = {
  id: 'cave', far: 600, name: '화석 동굴',
  bounds: { type: 'rect', hw: 10.4, hd: 7.4 },
  start: { x: 9.0, z: 5.6, yaw: .7 }, backStart: { x: 9.0, z: 5.6, yaw: .7 },
  bg: 0x0a0808, exposure: 1.2, models: ['dino', 'heli', 'bagkit'], decoys: ['crystal', 'pool'],
  sparkY: { rocks: .6, fossil: 2.2, mirror: 2.0, vent: 1.6, prints: .4, skeleton: 3.0, door: 2.8, back: 2.6, crystal: 1.8, pool: .6 },
  intro: '🦴 <b>화석 동굴</b><br>너무 어두워요! “쿠오오오—” 깊은 곳에서 울음소리가 울려요. 바닥에는 내 몸보다 큰 <b>발자국</b>이… 헤드랜턴을 골라 어두운 바닥을 비춰 보세요!',
  hints: ['헤드랜턴을 소지품에서 골라 <b>어두운 바닥</b>에 써요. 동굴이 환해지면 붓을 찾아 <b>흙 묻은 바위</b>를 털어요. 울음소리가 나는 <b>바위틈</b>과 <b>발자국</b>도 조사해요.', '화석은 그 생물이 살던 곳을 알려 줘요. 거울에 헤드랜턴을 비추면 글자가 나타나요. 거울에 비친 글자는 좌우가 바뀌어요.', '공룡 뼈 = 육지 동물, 고사리 = 육지 식물, 삼엽충 = 바다 동물. 문: <b>마그마</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(4201);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 7;
    r.hemi = new THREE.HemisphereLight(0x9aa0b8, 0x1a1410, .12); P.add(r.hemi); r.amb = new THREE.AmbientLight(0x403028, .15); P.add(r.amb);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(22, 16, 22, 16), M(0xffffff, { r: 1, map: rockTex(c, [6, 4], [104, 92, 80]) })); const fp = fl.geometry.attributes.position; for (let i = 0; i < fp.count; i++) fp.setZ(i, (rr() - .5) * .08); fl.geometry.computeVertexNormals(); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: 1, map: rockTex(c, [5, 2], [86, 74, 66]) });
    const wallR = (w, h, x, z, ry) => { const g2 = new THREE.PlaneGeometry(w, h, 24, 10); const pa = g2.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 1.3) * .35 + Math.cos(pa.getY(i) * 1.7) * .25 + (rr() - .5) * .2); g2.computeVertexNormals(); const m = new THREE.Mesh(g2, wM); m.position.set(x, h / 2, z); m.rotation.y = ry; S.add(m); };
    wallR(22, H, 0, -8, 0); wallR(22, H, 0, 8, Math.PI); wallR(16, H, -11, 0, Math.PI / 2); wallR(16, H, 11, 0, -Math.PI / 2);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(22, 16), M(0x2a221c, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    for (let i = 0; i < 26; i++) { const x = (rr() - .5) * 20, z = (rr() - .5) * 14, h = .8 + rr() * 2; if (Math.abs(x) < 2.6 && Math.abs(z) < 2.6) continue; const st = new THREE.Mesh(new THREE.ConeGeometry(.2 + rr() * .3, h, 7), M(0x8a7a6a, { r: 1 })); st.position.set(x, H - h / 2, z); st.rotation.x = Math.PI; S.add(st); }
    for (const [x, z, h] of [[-6, 4.6, 1.6], [3.4, -5.6, 2.0], [7.6, -1.4, 1.2], [-3.2, -1.2, 1.4], [5.0, 4.0, 1.0]]) { const st = new THREE.Mesh(new THREE.ConeGeometry(.35, h, 7), M(0x8a7a6a, { r: 1 })); st.position.set(x, h / 2, z); S.add(st); col(x, z, .45); }
    /* 빛나는 수정 */
    r.cry = []; const ccol = [0x7c4dff, 0x40c4ff, 0x69f0ae]; for (const [x, z] of [[-9.6, -5.6], [9.8, -6.4], [-9.8, 6.0]]) { const g = new THREE.Group(); g.position.set(x, 0, z); P.add(g); for (let i = 0; i < 6; i++) { const cm = new THREE.Mesh(new THREE.ConeGeometry(.15 + rr() * .1, .8 + rr() * .8, 6), M(ccol[i % 3], { e: ccol[i % 3], ei: .9, t: true, op: .85 })); cm.position.set((rr() - .5) * .8, .4, (rr() - .5) * .8); cm.rotation.set((rr() - .5) * .6, 0, (rr() - .5) * .6); g.add(cm); } const L = new THREE.PointLight(ccol[r.cry.length % 3], 3, 7, 1.5); L.position.set(x, 1.2, z); P.add(L); r.cry.push(L); col(x, z, .7); }
    const cH = new THREE.Group(); cH.position.set(-9.6, 0, -5.6); P.add(cH); put(cH, hitBox(c, 1.2, 1.5, 1.2)).position.y = .7; obj('crystal', cH, [-8.2, -4.6], '빛나는 수정', 2.0);
    /* 어두운 바닥(헤드랜턴) */
    const rk = new THREE.Group(); rk.position.set(5.6, 0, 3.2); P.add(rk); for (let i = 0; i < 5; i++) { const b = at(new THREE.Mesh(new THREE.DodecahedronGeometry(.25 + rr() * .2, 0), M(0x5a4a40, { r: 1 })), (rr() - .5) * 1.4, .15, (rr() - .5) * 1.0); rk.add(b); } r.brushM = at(box(.06, .06, .5, M(0xd7a86e)), .3, .05, .2); r.brushM.rotation.y = .6; rk.add(r.brushM); rk.add(hitBox(c, 1.8, .5, 1.4)); obj('rocks', rk, [6.8, 4.4], '어두운 바닥', 2.0);
    r.head = new THREE.PointLight(0xfff3d6, 0, 14, 1.2); P.add(r.head);
    /* 공룡 발자국(화석) */
    r.prints = new THREE.Group(); P.add(r.prints); for (let i = 0; i < 6; i++) { const f = footprint(c, 1.5); f.position.set(6 - i * 2.4, .02, 1.8 + (i % 2) * 1.2); f.rotation.z = -Math.PI / 2 + .1; r.prints.add(f); } const prH = new THREE.Group(); prH.position.set(1.2, 0, 2.4); P.add(prH); prH.add(hitBox(c, 3, .3, 2)); obj('prints', prH, [1.2, 4.2], '거대한 발자국', 2.0);
    /* 벽 속 공룡 뼈 화석(북쪽) */
    const skel = new THREE.Group(); skel.position.set(-2.0, 0, -7.6); P.add(skel); const slab = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.4), M(0xffffff, { r: 1, map: rockTex(c, [2, 1], [150, 128, 100]) })); slab.position.set(.3, 2.6, .45); skel.add(slab); const dino = dinoSkeleton(c, 1.05); dino.position.set(0, .7, .6); skel.add(dino); const skH = new THREE.Group(); skH.position.set(-2.0, 0, -7.4); P.add(skH); put(skH, hitBox(c, 8, 4, .5)).position.y = 2.6; obj('skeleton', skH, [-2.0, -5.6], '벽 속 공룡 뼈', 2.6);
    /* 흙 묻은 바위(화석 이름표) */
    const fs = new THREE.Group(); fs.position.set(-8.4, 0, 1.6); P.add(fs); const fr = at(new THREE.Mesh(new THREE.DodecahedronGeometry(1.1, 1), M(0x8a7a6a, { r: 1 })), 0, .9, 0); fr.scale.set(1.2, 1, .9); fs.add(fr); r.dirt = at(sph(1.0, M(0x6d5a48, { r: 1 }), 10), .3, 1.1, .4); r.dirt.scale.set(1.0, .9, .5); fs.add(r.dirt); const fern = c.ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#3e2c1c'; g.lineWidth = 4; g.beginPath(); g.moveTo(64, 120); g.lineTo(64, 10); g.stroke(); for (let i = 0; i < 9; i++) { const y = 110 - i * 11, l = 40 - i * 3.5; g.beginPath(); g.moveTo(64, y); g.lineTo(64 - l, y - 10); g.moveTo(64, y); g.lineTo(64 + l, y - 10); g.stroke(); } }); r.fern = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ map: fern, transparent: true })); r.fern.position.set(.4, 1.1, .82); fs.add(r.fern); col(-8.4, 1.6, 1.3); obj('fossil', fs, [-6.6, 1.6], '흙 묻은 바위', 2.2);
    /* 김 뿜는 바위틈(울음소리) */
    const vt = new THREE.Group(); vt.position.set(3.6, 0, -6.6); P.add(vt); vt.add(at(new THREE.Mesh(new THREE.DodecahedronGeometry(1.2, 0), M(0x5a4a40, { r: 1 })), -.8, .8, 0)); vt.add(at(new THREE.Mesh(new THREE.DodecahedronGeometry(1.0, 0), M(0x5a4a40, { r: 1 })), .9, .7, 0)); vt.add(at(box(.3, 1.2, .3, M(0x1a1410)), 0, .6, .3)); r.steam = []; const sT = glowTex(c, '230,230,230'); for (let i = 0; i < 16; i++) { const s = sprite(c, sT, .5, 0, false); P.add(s); r.steam.push({ s, o: rr() }); } r.ventL = new THREE.PointLight(0xff7043, 2, 4, 1.5); r.ventL.position.set(3.6, .4, -6.2); P.add(r.ventL); col(3.6, -6.6, 1.6); obj('vent', vt, [3.6, -4.8], '김이 나는 바위틈', 2.2);
    /* 거울(동쪽 북) */
    const mr = new THREE.Group(); mr.position.set(8.4, 0, -3.8); mr.rotation.y = -.9; P.add(mr); mr.add(at(box(.1, 1.0, .1, M(0x5d4037)), 0, .5, 0)); mr.add(at(box(1.2, 1.6, .08, M(0x5d4037)), 0, 1.8, 0)); mr.add(at(box(1.04, 1.44, .02, M(0xcfe8f5, { e: 0x335566, ei: .4, r: .02 })), 0, 1.8, .05)); r.mirTxt = screen(c, 2.6, 1.1, 300, 120, (g, w, h) => { g.clearRect(0, 0, w, h); g.save(); g.translate(w, 0); g.scale(-1, 1); TXT(g, '마그마', w / 2, h / 2, 80, '#ffe082'); g.restore(); }); r.mirTxt.material.transparent = true; r.mirTxt.position.set(10.9, 2.8, -6.0); r.mirTxt.rotation.y = -Math.PI / 2; r.mirTxt.visible = false; P.add(r.mirTxt); r.mirBeam = new THREE.Mesh(new THREE.CylinderGeometry(.05, .5, 3.2, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff3d6, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); r.mirBeam.position.set(9.6, 2.4, -4.9); r.mirBeam.rotation.set(0, 0, -Math.PI / 2 + .1); r.mirBeam.rotation.y = .7; P.add(r.mirBeam);
    col(8.4, -3.8, .6); obj('mirror', mr, [7.0, -2.6], '오래된 거울', 2.0);
    /* 지하 웅덩이 */
    const po = new THREE.Mesh(new THREE.CircleGeometry(1.6, 24), M(0x2a5a7a, { e: 0x0a2a3a, ei: .5, r: .05, t: true, op: .85 })); po.rotation.x = -Math.PI / 2; po.position.set(-5.6, .03, 5.4); P.add(po); const poH = new THREE.Group(); poH.position.set(-5.6, 0, 5.4); P.add(poH); poH.add(hitBox(c, 3, .3, 3)); col(-5.6, 5.4, 1.5); obj('pool', poH, [-4.0, 4.0], '지하 웅덩이', 2.0);
    /* 문: 서쪽(전망대), 동쪽 남(기지) */
    r.dg = new THREE.Group(); r.dg.position.set(-10.9, 0, -3.6); r.dg.rotation.y = Math.PI / 2; P.add(r.dg); r.dg.add(at(box(2.4, 3.2, .3, M(0x3e3028)), 0, 1.6, 0)); r.dl = new THREE.Group(); r.dg.add(r.dl); r.dl.add(at(box(2.0, 3.0, .15, M(0x6d5a48, { r: .9 })), 0, 1.5, .15)); for (let i = 0; i < 3; i++) r.dl.add(at(box(.4, .4, .05, M(0xffe082, { e: 0x5a4000, ei: .4 })), -.55 + i * .55, 1.9, .24)); const dl = label(c, 2.0, .34, '🔭 화산 전망대', '#3e3028', '#ffcc80', 28); dl.position.set(0, 3.42, .16); r.dg.add(dl); obj('door', r.dg, [-9.4, -3.6], '글자 자물쇠 문', 2.2);
    const bk = new THREE.Group(); bk.position.set(10.9, 0, 5.6); bk.rotation.y = -Math.PI / 2; P.add(bk); bk.add(at(box(1.8, 2.8, .12, M(0x795548)), 0, 1.4, 0)); const bkl = label(c, 1.4, .3, '탐험 기지', '#3e2723', '#ffe0b2', 26); bkl.position.set(0, 3.0, .07); bk.add(bkl); obj('back', bk, [9.4, 5.6], '기지로 가는 문', 2.0);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { a.toast('탐험 기지로 가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    crystal(a) { a.toast('보랏빛, 하늘빛, 초록빛 수정이 은은하게 빛나요.', 1600); },
    pool(a) { a.toast('맑은 지하 웅덩이예요. 따뜻한 김이 살짝 올라와요.', 1600); },
    skeleton(a) { a.done('skeleton'); a.look('🦖 벽 속 공룡 뼈', '<div class="paper">동굴 벽에 커다란 <b>공룡 뼈 화석</b>이 박혀 있어요! 머리뼈, 등뼈, 갈비뼈까지 고스란히…<br>아주 오래전, 이곳은 공룡이 걸어 다니던 <b>땅</b>이었대요.</div>', 'skel'); },
    prints(a) {
      if (!a.flag('lit')) { a.toast('바닥에 커다란 발자국 모양이… 너무 어두워서 잘 안 보여요!', 1800); return; }
      a.done('prints'); a.look('🐾 거대한 발자국', '<div class="paper">불을 비춰 보니 발자국이 <b>돌처럼 딱딱하게 굳어</b> 있어요. 발가락 세 개, 길이는 내 팔보다 길어요.<br>이건 방금 생긴 게 아니라 아주 옛날 공룡이 진흙 위를 걸은 자국이 굳은 <b>발자국 화석</b>이에요!</div>', 'prints');
    },
    vent(a) {
      a.done('vent'); const r = a.refsOf(1); if (r) r.vT = 0;
      if (!a.flag('lit')) { a.toast('“쿠오오오—!” 여기서 울음소리가 나요! 너무 어두워서 뭐가 있는지 안 보여요…', 2200); return; }
      a.setFlag('roar'); a.look('💨 울음소리의 정체!', '<div class="paper" style="line-height:1.8">헤드랜턴으로 비춰 보니, 바위틈에서 하얀 <b>김</b>이 쉭쉭 뿜어져 나와요. 틈에 손을 대니 따뜻해요!<br>“쿠오오오—” 울음소리는 공룡이 아니라 <b>땅속 마그마의 열</b>로 데워진 수증기가 좁은 바위틈을 빠져나오며 내는 소리였어요.<br>바닥의 큰 발자국도 살아 있는 공룡이 아니라 오래된 <b>공룡 발자국 화석</b>이고요. 휴~</div>', 'roar');
    },
    rocks(a, sel) {
      if (a.flag('lit')) { a.toast('헤드랜턴 불빛에 바닥이 환해요.', 1200); return; }
      if (sel !== 'torch') { if (sel) { a.wrongItem(); return; } a.toast('너무 어두워서 바닥이 하나도 안 보여요. 비출 것이 있으면…', 2000); return; }
      a.setFlag('lit'); a.done('rocks'); a.good(); a.toast('🔦 헤드랜턴을 켰어요! 동굴이 환해지고, 바닥에 <b>붓</b>이 떨어져 있어요!', 2600); setTimeout(() => a.give('brush', '흙먼지를 살살 털 수 있어요.'), 300);
    },
    fossil(a, sel) {
      if (a.flag('fossil')) { a.toast('화석 이름표가 붙어 있어요.', 1200); return; }
      if (!a.flag('clean')) { if (sel === 'brush') { a.setFlag('clean'); a.done('clean'); a.toast('🖌️ 붓으로 살살 흙을 털어 냈어요! 고사리 화석이 드러났어요.', 2600); return; } if (sel) { a.wrongItem(); return; } a.look('🪨 흙 묻은 바위', '<p>바위에 무언가 모양이 보이는데 <b>흙먼지</b>가 잔뜩 덮여 있어요.</p>'); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '🦴 화석 이름표', intro: '<p>바위 아래에 화석 이름표 상자가 있어요.</p><div class="paper">“화석을 보고 그 생물이 살던 곳을 짝지어라.”</div>', left: ['🦖 공룡 뼈 화석', '🌿 고사리 화석', '🐚 삼엽충 화석'], right: ['바다에 살던 동물', '육지에 살던 동물', '육지에 살던 식물'], answer: [1, 2, 0],
        ok: '이름표 상자가 열리고 초록 보석이 나왔어요!', onSolve: () => { a.setFlag('fossil'); a.done('fossil'); a.give('gem2', '뒷면에 숫자 <b>2</b>가 새겨져 있어요.'); } });
    },
    mirror(a, sel) {
      if (sel === 'torch' || a.flag('mirror')) { const first = !a.flag('mirror'); a.setFlag('mirror'); a.done('mirror'); a.look('🪞 거울에 비친 글자', `${first ? '<p>헤드랜턴 빛이 거울에 반사되어 동굴 벽을 비추자 글자가 나타났어요!</p>' : ''}${mirrorSvg}<p class="small">거울에 비친 모습은 좌우가 바뀌어 보여요.</p>`, 'mirror'); return; }
      if (sel) { a.wrongItem(); return; } a.toast('먼지 낀 오래된 거울이에요. 빛을 비추면 무언가 보일지도 몰라요.', 2000);
    },
    door(a, sel) {
      if (a.flag('door2')) { a.toast('화산 전망대로 가요.', 900); setTimeout(() => a.goRoom(2), 400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'text', title: '🚪 글자 자물쇠 문', intro: '<p>세 글자를 입력하는 자물쇠예요. 동굴 어딘가에 빛으로만 보이는 글자가 있대요.</p>', placeholder: '세 글자', max: 5, answer: ['마그마'], wrong: v => (String(v).trim() === '마그마'.split('').reverse().join('') ? '거울에 비친 글자는 좌우가 바뀌어요. 다시 생각해 봐요!' : null),
        ok: '문이 열렸어요! 화산 전망대로!', onSolve: () => { a.setFlag('door2'); a.done('door'); setTimeout(() => a.goRoom(2), 1300); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const lit = a.flag('lit');
    if (lit && r.lT === undefined) r.lT = 0; if (r.lT !== undefined) r.lT += dt; const k = lit ? sm(r.lT, 0, 1.2) : 0;
    r.hemi.intensity = .12 + k * .5; r.amb.intensity = .15 + k * .25; if (r.camR) { r.head.position.copy(r.camR.position); r.head.position.y += .2; } r.head.intensity = k * 8;
    r.brushM.visible = !lit; r.cry.forEach((L, i) => L.intensity = 3 + Math.sin(tt * 1.5 + i * 2) * 1);
    r.steam.forEach(o => { const q = (tt * .6 + o.o) % 1; o.s.position.set(3.6 + Math.sin(o.o * 30) * .25, .8 + q * 3, -6.2 + q * .6); o.s.material.opacity = .5 * (1 - q); o.s.scale.setScalar(.4 + q * 1.4); }); r.ventL.intensity = 2 + Math.sin(tt * 3) * .8;
    if (a.S && a.S.room === 1 && a.S.started && !a.S.won && !a.flag('roar') && Math.floor(tt / 9) !== r.rr) { r.rr = Math.floor(tt / 9); a.beep(70, 1.2, 'sawtooth', .025); }
    r.dirt.visible = !a.flag('clean'); r.fern.visible = a.flag('clean'); r.mirTxt.visible = a.flag('mirror'); r.mirBeam.material.opacity = a.flag('mirror') ? .12 : 0;
    if (a.flag('door2')) { if (r.dT === undefined) r.dT = 0; r.dT += dt; r.dl.position.y = -3.1 * sm(r.dT, 0, 1.4); }
  },
};

/* ===================== 방 3: 화산 전망대 ===================== */
const HPX = 4.6, HPZ = -3.6;
const room3 = {
  id: 'deck', far: 600, name: '화산 전망대',
  bounds: { type: 'rect', hw: 11.4, hd: 8.4 },
  start: { x: -9.6, z: 6.6, yaw: -.6 },
  bg: 0x8a9aa8, exposure: 1.05, models: ['dino', 'heli', 'bagkit'], decoys: ['scope', 'sign', 'bench'],
  sparkY: { kit: 1.2, volcano: 1.8, radio: 1.8, scope: 1.8, sign: 2.2, bench: 1.0, back: 2.6, pad: .6 },
  intro: '🌋 <b>화산 전망대</b><br>바다 건너 거대한 화산이 연기를 뿜어요! 무전기로 <b>구조 헬리콥터</b>를 불러야 해요. 착륙장은 비어 있어요.',
  hints: ['<b>구급 상자</b>의 지진 안전 퀴즈를 풀면 건전지가 나와요. <b>화산 모형</b>도 풀어 보석을 모아요.', '건전지를 골라 <b>무전기</b>에 넣은 뒤, 보석 세 개의 숫자를 무전기 그림 순서대로 입력해요(소지품을 눌러 숫자 확인).', '지진: 책상 아래로, 계단으로 넓은 곳에. 화산 가스 = 기체, 용암 = 액체, 화산재·화산탄 = 고체. 무전기: 🟢 2 · 🔵 9 · 🔴 6 → <b>296</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(4301);
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    r.hemi = new THREE.HemisphereLight(0xffe8d0, 0x4a5a4a, .8); P.add(r.hemi); r.sun = new THREE.DirectionalLight(0xffd8a8, .9); r.sun.position.set(-30, 20, -40); P.add(r.sun);
    r.skyA = skySphere(c, skyTex(c, 'day'), 260); P.add(r.skyA); r.skyB = skySphere(c, skyTex(c, 'sunset'), 255); r.skyB.material.transparent = true; r.skyB.material.opacity = 0; P.add(r.skyB);
    r.sea = sea(c, P, -30); const vol = volcanoMesh(c, 70); vol.position.set(-20, -30, -110); P.add(vol); r.pl = plume(c, P, -20, 14, -110, 12, 20); r.lavaL = new THREE.PointLight(0xff5722, 30, 120, 1.2); r.lavaL.position.set(-20, 20, -105); P.add(r.lavaL);
    const cliff = new THREE.Mesh(new THREE.CylinderGeometry(20, 30, 30, 18), M(0xffffff, { r: 1, map: rockTex(c, [6, 3], [110, 96, 82]) })); cliff.position.set(0, -15.05, 0); S.add(cliff); const gr = new THREE.Mesh(new THREE.CircleGeometry(20, 30), M(0xffffff, { r: 1, map: noiseTex(c, [8, 8], [96, 130, 70], 20, 2200, 3) })); gr.rotation.x = -Math.PI / 2; gr.position.y = .0; S.add(gr);
    const dk = new THREE.Mesh(new THREE.PlaneGeometry(23, 17), M(0xffffff, { r: .9, map: woodF(c, [6, 4]) })); dk.rotation.x = -Math.PI / 2; dk.position.y = .03; S.add(dk); const rM = M(0x8d6e63, { r: .8 }); for (const [len, x, z, ry] of [[23, 0, -8.5, 0], [17, -11.5, 0, Math.PI / 2], [17, 11.5, 0, Math.PI / 2]]) { const rl = railing(c, len, 1.1, rM, Math.round(len / 1)); rl.position.set(x, .03, z); rl.rotation.y = ry; S.add(rl); }
    r.dolph = []; for (let i = 0; i < 3; i++) { const d = new THREE.Group(); const b = at(sph(.8, M(0x78909c, { r: .5 }), 12), 0, 0, 0); b.scale.set(.6, .6, 2); d.add(b); const fn = new THREE.Mesh(new THREE.ConeGeometry(.3, .7, 4), M(0x78909c)); fn.position.y = .6; d.add(fn); P.add(d); r.dolph.push(d); }
    /* 헬기 착륙장 */
    const pad = new THREE.Group(); pad.position.set(HPX, 0, HPZ); P.add(pad); pad.add(at(cyl(3.2, 3.2, .1, M(0x546e7a), 32), 0, .06, 0)); const hT = label(c, 3.6, 3.6, 'H', '#00000000', '#ffeb3b', 400); hT.material.transparent = true; hT.rotation.x = -Math.PI / 2; hT.position.y = .12; pad.add(hT); const ring = new THREE.Mesh(new THREE.TorusGeometry(2.9, .06, 6, 40), M(0xffeb3b, { e: 0x5a4a00, ei: .5 })); ring.rotation.x = Math.PI / 2; ring.position.y = .12; pad.add(ring); pad.add(hitBox(c, 6, .3, 6)); obj('pad', pad, [HPX, HPZ + 4.2], '헬기 착륙장', 2.2);
    r.heli = helicopter(c); r.heli.g.position.set(60, 30, -60); r.heli.g.visible = false; P.add(r.heli.g);
    /* 구급 상자 */
    const kt = new THREE.Group(); kt.position.set(-8.8, 0, -2.4); P.add(kt); kt.add(at(box(1.2, .8, .8, M(0xffffff, { r: .5 })), 0, .4, 0)); kt.add(at(box(.5, .14, .02, M(0xe53935)), 0, .5, .41)); kt.add(at(box(.14, .5, .02, M(0xe53935)), 0, .5, .41)); r.ktLid = new THREE.Group(); r.ktLid.position.set(0, .8, -.4); kt.add(r.ktLid); r.ktLid.add(at(box(1.22, .08, .82, M(0xeeeeee)), 0, 0, .4)); col(-8.8, -2.4, .8); obj('kit', kt, [-7.4, -2.4], '구급 상자', 2.0);
    /* 화산 모형 탁자 */
    const vt = new THREE.Group(); vt.position.set(-3.6, 0, 1.4); P.add(vt); vt.add(at(box(2.4, .9, 1.6, M(0x8d6e63)), 0, .45, 0)); const mv = volcanoMesh(c, 1.1); mv.position.y = .9; vt.add(mv); r.mpl = plume(c, P, -3.6, 1.6, 1.4, .25, 10); const vl = label(c, 2.0, .3, '🌫️ 🔥 🌑 🪨  고체·액체·기체', '#4e342e', '#ffe0b2', 22); vl.position.set(0, .6, .81); vt.add(vl); col(-3.6, 1.4, 1.3); obj('volcano', vt, [-3.6, 3.2], '화산 모형 탁자', 2.0);
    /* 무전기 */
    const rd = new THREE.Group(); rd.position.set(-1.0, 0, -5.4); P.add(rd); rd.add(at(box(1.6, .9, .8, M(0x5d4037)), 0, .45, 0)); rd.add(at(box(1.0, .6, .5, M(0x37474f, { r: .4 })), 0, 1.2, 0)); r.rdScr = M(0x111111, { e: 0x000000 }); rd.add(at(box(.5, .25, .02, r.rdScr), -.15, 1.25, .26)); put(rd, at(cyl(.08, .08, .08, M(0xbdbdbd), 12), .3, 1.25, .27)).rotation.x = Math.PI / 2; rd.add(at(cyl(.015, .015, 1.0, M(0x9e9e9e), 4), .4, 1.9, 0)); const rl2 = label(c, 1.0, .26, '🟢 🔵 🔴', '#37474f', '#ffffff', 36); rl2.position.set(0, .7, .41); rd.add(rl2); col(-1.0, -5.4, .9); obj('radio', rd, [-1.0, -3.8], '구조 무전기', 2.0);
    /* 망원경·안내판·벤치 */
    const sc = new THREE.Group(); sc.position.set(-6.4, 0, -7.4); P.add(sc); sc.add(at(cyl(.05, .08, 1.2, M(0x37474f), 8), 0, .6, 0)); const tb = at(cyl(.12, .16, .9, M(0x455a64), 12), 0, 1.35, -.2); tb.rotation.x = Math.PI / 2 + .25; sc.add(tb); col(-6.4, -7.4, .4); obj('scope', sc, [-6.4, -6.0], '관측 망원경', 1.8);
    const sg = new THREE.Group(); sg.position.set(8.6, 0, 4.8); P.add(sg); sg.add(at(box(.1, 1.6, .1, M(0x5d4037)), 0, .8, 0)); const sgs = screen(c, 1.6, 1.0, 320, 200, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5d4037'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); TXT(g, '🌋 화산 관측 일지', w / 2, 34, 26, '#bf360c'); TXT(g, '오늘: 수증기 분출 ↑', w / 2, 92, 22, '#3e2723'); TXT(g, '용암 분출 가능성: 낮음', w / 2, 132, 22, '#2e7d32'); TXT(g, '— 마루', w / 2, 172, 20, '#5d4037'); }); sgs.position.set(0, 1.9, .06); sg.add(sgs); col(8.6, 4.8, .3); obj('sign', sg, [8.6, 6.2], '화산 관측 일지 판', 1.8);
    const bn = new THREE.Group(); bn.position.set(-6.4, 0, 6.4); P.add(bn); bn.add(at(box(2.2, .1, .6, M(0x8d6e63)), 0, .5, 0)); for (const x of [-.9, .9]) bn.add(at(box(.1, .5, .5, M(0x5d4037)), x, .25, 0)); col(-6.4, 6.4, 1.1); obj('bench', bn, [-6.4, 5.2], '벤치', 1.8);
    const bk = new THREE.Group(); bk.position.set(-10.8, 0, 7.6); P.add(bk); bk.add(at(new THREE.Mesh(new THREE.DodecahedronGeometry(1.6, 0), M(0x6d5a48, { r: 1 })), 0, 1.0, 0)); bk.add(at(box(1.2, 2.0, .1, M(0x1a1410)), .6, 1.0, -1.0)); const bkl = label(c, 1.4, .3, '화석 동굴', '#3e2723', '#ffe0b2', 26); bkl.position.set(.6, 2.3, -1.06); bkl.rotation.y = Math.PI; bk.add(bkl); col(-10.8, 7.6, 1.4); obj('back', bk, [-9.0, 6.0], '동굴로 가는 길', 2.0);
    r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { if (a.flag('call')) return; a.toast('화석 동굴로 돌아가요.', 900); setTimeout(() => a.goRoom(1), 400); },
    scope(a) { a.toast('망원경으로 보니 화산 꼭대기에서 하얀 김이 뭉게뭉게! 붉은 용암은 흘러내리지 않아요.', 2200); },
    sign(a) { a.done('sign'); a.look('📋 화산 관측 일지', '<div class="paper">🌋 오늘: <b>수증기 분출</b> 증가<br>용암 분출 가능성: <b>낮음</b><br>— 마루</div><p class="small">마루 대장님이 여기 왔었나 봐요. 그런데 지금은 어디에…?</p>'); },
    bench(a) { a.toast('벤치 위에 마루 대장님의 수첩이 펼쳐져 있어요. “헬기 점검 완료 ✔”', 1800); },
    pad(a) { a.toast(a.flag('call') ? '헬리콥터가 다가와요!' : '텅 빈 헬기 착륙장이에요. 구조대를 불러야 해요.', 1500); },
    kit(a, sel) {
      if (a.flag('kit')) { a.toast('구급 상자는 열려 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '⛑️ 구급 상자', intro: '<p>상자 뚜껑에 지진 안전 퀴즈가 있어요. 두 문제를 연달아 맞혀야 열려요.</p>', qs: [['교실에 있을 때 땅이 크게 흔들리면 먼저 어떻게 할까요?', ['책상 아래로 들어가 머리를 보호한다', '창문 밖을 내다본다', '엘리베이터를 타고 내려간다'], 0], ['흔들림이 멈춘 뒤 건물 밖으로 나갈 때 알맞은 것은?', ['엘리베이터를 탄다', '계단을 이용해 넓은 곳으로 간다', '건물 벽 바로 옆에 서 있는다'], 1]],
        ok: '구급 상자가 열렸어요! 무전기용 건전지가 들어 있어요.', onSolve: () => { a.setFlag('kit'); a.done('kit'); a.give('battery', '무전기에 넣을 수 있어요.'); } });
    },
    volcano(a, sel) {
      if (a.flag('volcano')) { a.toast('모형 화산이 작게 연기를 뿜어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '🌋 화산 모형 탁자', intro: '<div class="paper">“화산이 분출할 때 나오는 물질이 <b>고체·액체·기체</b> 중 무엇인지 짝지어라.”</div>', left: ['🌫️ 화산 가스', '🔥 용암', '🌑 화산재', '🪨 화산탄'], right: ['고체', '액체', '기체'], answer: [2, 1, 0, 0],
        ok: '모형 화산이 퐁! 하고 파란 보석을 뿜었어요!', onSolve: () => { a.setFlag('volcano'); a.done('volcano'); a.give('gem3', '뒷면에 숫자 <b>9</b>가 새겨져 있어요.'); } });
    },
    radio(a, sel) {
      if (a.flag('call')) return;
      if (!a.flag('batt')) { if (sel === 'battery') { a.take('battery'); a.setFlag('batt'); a.done('batt'); a.toast('🔋 건전지를 넣었어요! 무전기 화면이 켜졌어요.', 2400); return; } if (sel) { a.wrongItem(); return; } a.look('📻 구조 무전기', '<p>무전기 화면이 꺼져 있어요. 뒤쪽 <b>건전지 칸이 비어 있어요.</b></p>'); return; }
      if (sel) { a.wrongItem(); return; }
      const n = ['gem1', 'gem2', 'gem3'].filter(k => a.has(k)).length;
      a.lock({ type: 'number', title: '📻 구조 무전기', intro: `<p>주파수 다이얼 위에 보석 그림이 붙어 있어요.</p><div class="paper" style="text-align:center;font-size:32px">🟢 🔵 🔴</div><p class="small">“보석 뒷면의 숫자를 그림 순서대로 맞추면 구조대와 연결된다.” · 가진 보석 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '296', wrong: v => (String(v).trim() === '629' ? '보석을 얻은 순서가 아니라 그림 순서예요: 🟢 🔵 🔴' : null),
        ok: '치지직… “여기는 구조대! 신호 확인! 지금 바로 간다!”', onSolve: () => { a.setFlag('call'); a.done('radio'); const r = a.refsOf(2); if (r) r.eT = 0; } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2);
    plumeStep(r.pl, tt); plumeStep(r.mpl, tt, a.flag('volcano') ? 1 : .4); r.lavaL.intensity = 26 + Math.sin(tt * 2) * 6; r.sea.t.offset.set(tt * .003, tt * .006);
    r.rdScr.emissive.setHex(a.flag('batt') ? 0x00e676 : 0); if (a.flag('kit')) r.ktLid.rotation.x = Math.max(-1.6, r.ktLid.rotation.x - dt * 2);
    r.dolph.forEach((d, i) => { const q = (tt * .15 + i * .33) % 1; const ang = q * Math.PI; d.position.set(-40 + q * 80, -30 + Math.sin(ang * 3) * 3 - 1, -50 - i * 8); d.rotation.x = -Math.cos(ang * 3) * .8; d.visible = Math.sin(ang * 3) > -.2; });
    if (!a.flag('call')) { camApply(r, a, null); return; }
    if (r.eT === undefined) r.eT = 0; r.eT += dt; const t = r.eT; const H = r.heli;
    H.rot.rotation.y += dt * 30; H.tr.rotation.x += dt * 40;
    if (live && Math.floor(t * 6) !== r.bp && t < 13) { r.bp = Math.floor(t * 6); a.beep(55, .08, 'square', .02); }
    /* 헬리콥터 도착 → 착륙 */
    H.g.visible = true; const ar = sm(t, .5, 7); H.g.position.set(HPX + (1 - ar) * 60, Math.max(0, (1 - sm(t, 5, 7.5)) * 6 + (1 - ar) * 24), HPZ - (1 - ar) * 60); const tw = sm(t, 5, 7.2); H.g.rotation.y = -Math.PI / 4 * (1 - tw) + Math.PI / 2 * tw; /* 앞(조종석)이 날아오는 방향을 보게 → 착륙 직전에 돌아서 내려앉아요 */ H.g.rotation.z = (1 - ar) * .15;
    if (t > 2 && !r.m1) { r.m1 = 1; a.toast('두두두두— 저 멀리 빨간 구조 헬리콥터가 날아와요!', 2600); }
    if (t > 8.0 && !r.m2 && !modalOn()) { r.m2 = 1; a.look('🚁 반전! 조종사의 정체', '<div class="paper" style="line-height:1.8">헬리콥터 문이 열리고 조종사가 헬멧을 벗어요. 바로 <b>마루 대장님</b>!<br><i>“자료 모으러 나갔다가 화산 소식에 헬기를 몰고 돌아오던 참이었지! 그런데 걱정 마렴. 관측해 보니 오늘 화산은 큰 폭발이 아니라 <b>수증기 분출</b>이란다. 동굴의 울음소리도 같은 수증기 때문이고.<br>지층, 혼합물, 각도, 화석, 거울, 지진 대처, 화산까지 척척 풀어낸 꼬마 탐험대원! 자, 타거라. 섬 구경 한 바퀴 하고 집에 가자!”</i></div>', 'pilot'); }
    if (r.m2 && !modalOn() && r.mc === undefined) r.mc = t; const tc = r.mc !== undefined ? t - r.mc : 0;
    r.skyB.material.opacity = sm(tc, 0, 4); r.hemi.color.setHex(tc > 2 ? 0xffd0b0 : 0xffe8d0);
    if (r.mc === undefined) { const u = sm(t, 1, 3); const x0 = r.x0 ?? (r.x0 = S.x ?? -1), z0 = r.z0 ?? (r.z0 = S.z ?? -2); camApply(r, a, { x: x0 + (HPX - 4 - x0) * u, z: z0 + (HPZ + 6 - z0) * u, yaw: Math.atan2(-(HPX - (x0 + (HPX - 4 - x0) * u)), -(HPZ - (z0 + (HPZ + 6 - z0) * u))), pitch: .1 + (1 - sm(t, 5, 7.5)) * .25 }); return; }
    /* 이륙 → 화산섬 한 바퀴 */
    const up = sm(tc, .3, 4); const fq = sm(tc, 2.5, 16); const ang = fq * Math.PI * 1.3; const cx = -20 + Math.cos(ang + .3) * 70 * fq + (HPX + 20) * (1 - fq), cz = -110 + Math.sin(ang + .3) * 70 * fq + (HPZ + 110) * (1 - fq); const cy = up * 14 + fq * 20;
    /* 내가 헬기에 타서 같이 날아가요: 헬기 뒤를 따라가는 카메라로 보여 줘요 */
    H.g.visible = true; H.me.visible = !S.free; if (!S.free) for (const h of heroesOf(r)) h.visible = false;
    const pv = r.hp || [cx, cz]; const vx = cx - pv[0], vz = cz - pv[1]; r.hp = [cx, cz]; if (Math.hypot(vx, vz) > .002) { const want = Math.atan2(vx, vz); let d = want - (r.hy ?? want); d = Math.atan2(Math.sin(d), Math.cos(d)); r.hy = (r.hy ?? want) + d * Math.min(1, dt * 3); }
    const hy = r.hy ?? Math.PI / 2; H.g.position.set(cx, cy, cz); H.g.rotation.set(0, hy, fq > 0 && fq < 1 ? -.15 : 0);
    if (S) { S.x = cx; S.z = cz; } const C = r.camR; if (C) { const back = 9 - sm(tc, 0, 3) * 2; const cxx = cx - Math.sin(hy) * back, czz = cz - Math.cos(hy) * back; C.position.set(cxx, cy + 3.2, czz); C.lookAt(cx + Math.sin(hy) * 6, cy + 1.2, cz + Math.cos(hy) * 6); }
    if (tc > 4 && !r.m3) { r.m3 = 1; a.toast('헬리콥터가 둥실 떠올라요! 노을 진 바다 위로 화산섬 한 바퀴! 🌅', 3000); }
    if (tc > 10 && !r.m4) { r.m4 = 1; a.toast('바다에서 돌고래가 폴짝! 화산 위로 하얀 김이 피어올라요.', 3000); }
    fadeTo(r, sm(tc, 15, 16.5)); if (tc > 16.7 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); }
  },
};

export default {
  id: 'g4-volcano-3d', saveVer: 2, title: '화산섬 구조 작전', emoji: '🌋', subtitle: '4학년 · 과학 · 수학', grade: 4, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffab40', night: '#1a1410', panel: 'rgba(40,28,20,.92)', box1: '#3a2a1c', box2: '#261a10', line: 'rgba(255,171,64,.45)' },
  story: `<p>화산섬 탐험 캠프! <b>마루 대장님</b>이 자료를 모으러 나간 사이, 쿠르릉— 땅이 흔들리고 기지 문이 잠겨 버렸어요. 창밖 화산은 시커먼 연기를 뿜어요!</p><p>게다가 동굴 쪽에선 <b>“쿠오오오—”</b> 울음소리, 바닥엔 내 몸보다 큰 <b>발자국</b>… 설마 아직 살아 있는 공룡?!</p><p><b>탐험 기지 ↔ 화석 동굴 ↔ 화산 전망대</b>를 지나 무전기로 구조 헬리콥터를 불러요. 물건은 <b>골라서</b> 쓰거나 <b>두 개를 합칠</b> 수 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>노을 진 화산섬 위를 헬리콥터로 한 바퀴! 바다에선 돌고래가 인사해요. 🚁🌅</p><p>마루 대장님: <i>“지층, 혼합물 분리, 삼각형의 각, 화석, 거울, 지진 대처, 화산 분출물까지! 공룡 울음소리의 정체도 밝혀냈지. 최고의 꼬마 탐험대원이야!”</i></p>`,
  titles: ['🏆 전설의 화산 탐험가', '🦖 공룡 화석 박사', '🧭 용감한 탐험대원', '⛺ 캠프 지킴이'],
  items: {
    torch: { n: '헤드랜턴', e: '🔦', d: '골라서 어두운 곳에 쓰면 환하게 비춰요.' },
    magnet: { n: '자석', e: '🧲', d: '쇠붙이를 끌어당겨요.' },
    stick: { n: '긴 막대', e: '🦯', d: '손이 닿지 않는 곳에 쓸 수 있어요.' },
    magrod: { n: '자석 막대', e: '🧲', d: '긴 막대 끝에 자석을 달았어요!' },
    key: { n: '쇠 열쇠', e: '🔑', d: '동굴로 가는 문 열쇠예요.' },
    gem1: { n: '빨간 보석', e: '🔴', d: '뒷면에 숫자 <b>6</b>이 새겨져 있어요.' },
    brush: { n: '붓', e: '🖌️', d: '흙먼지를 살살 털 수 있어요.' },
    gem2: { n: '초록 보석', e: '🟢', d: '뒷면에 숫자 <b>2</b>가 새겨져 있어요.' },
    battery: { n: '건전지', e: '🔋', d: '무전기에 넣을 수 있어요.' },
    gem3: { n: '파란 보석', e: '🔵', d: '뒷면에 숫자 <b>9</b>가 새겨져 있어요.' },
  },
  combos: [['magnet', 'stick', 'magrod', '막대 끝에 자석을 묶었어요!']],
  rooms: [room1, room2, room3],
};
