/* 3학년 「달 기지에서 지구로」 (새 버전) — 방 3개 (관제 돔 ↔ 달 표면 → 귀환 캡슐)
   어린이 달 탐사 캠프 마지막 날. 지구로 돌아가는 날 아침, ‘토끼 기지’에 정전이 나고 대원들은 먼저 캡슐로 갔어요.
   남은 건 나와 도우미 로봇 ‘누리’. 그런데 달 표면에는 정체 모를 ‘외계인 발자국’, 무전기에는 ‘삐삐- 외계 신호’!
   방 1 토끼 기지 관제 돔(지름 20 m 둥근 돔, 큰 관측 창으로 지구, 조종판, 잠자는 캡슐, 우주복 사물함, 공기 차단실)
     관측 창 지구 퀴즈(둥글다, 바다가 더 넓다) → 우주 헬멧 · 조종판(number 10시 20분 + 50분 = 1110) → 산소통
     헬멧 + 산소통 → 우주복 세트 → 공기 차단실(빨간 불, 쉬익~ 공기가 빠져요)
   방 2 달 표면(36 × 26 m, 운석 구덩이, 검은 하늘의 지구, 기지 돔, 발사대의 귀환 캡슐)
     암석 상자(pick 고체: 돌·얼음·나무 블록) → 건전지 → 멈춘 탐사차 ‘달토끼’ → 깨어나 크리스털을 물어 와요
     반전 ① 외계인 발자국 = 혼자 크리스털을 모으던 탐사차 달토끼의 다리 자국
     달 탐사 퀴즈판(운석 구덩이, 공기와 물이 없다) → 파란 크리스털 · 캡슐 문(number 2 km 300 m = 2300)
   방 3 귀환 캡슐(조종석 세 개, 둥근 창): 엔진 배분판(number 24 ÷ 4 = 6) → 발사 조종판(💎 🔷 → 38)
     발사! 반전 ② 외계 신호 = 지구의 가족이 보낸 응원 메시지 · 달이 멀어지고 지구가 다가와요
   교과: 과학(지구와 달, 물질의 상태 – 고체) · 수학(시각과 시간, 길이 km와 m, 나눗셈) */
import { TXT, label, screen, plane, sm, clamp, rod, glowTex, sprite, noiseTex, person, skySphere, SV, fader, fadeTo, flatten, hitBox, modalOn, confetti, confBurst, confStep, camApply, rr, setSeed } from '../engine/kit2.js?v=22';
const put = (p, o) => (p.add(o), o);

/* ---------- 공통 ---------- */
function spaceSky(c, seed) { setSeed(seed); return c.ctex(2048, 1024, (g, w, h) => { g.fillStyle = '#03040c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const s = rr() < .05 ? 2.2 : rr() < .3 ? 1.3 : .8; g.fillStyle = `rgba(${rr() < .2 ? '255,236,200' : '225,235,255'},${.3 + rr() * .7})`; g.beginPath(); g.arc(rr() * w, rr() * h, s, 0, 7); g.fill(); } const gr = g.createLinearGradient(0, h * .3, w, h * .5); gr.addColorStop(0, 'rgba(120,90,200,0)'); gr.addColorStop(.5, 'rgba(160,140,255,.12)'); gr.addColorStop(1, 'rgba(120,90,200,0)'); g.fillStyle = gr; g.fillRect(0, h * .25, w, h * .3); }); }
function earthTex(c) { setSeed(77); return c.ctex(512, 256, (g, w, h) => { g.fillStyle = '#1e64c8'; g.fillRect(0, 0, w, h); g.fillStyle = '#3fa04a'; for (const [x, y, rx, ry] of [[90, 90, 50, 40], [140, 150, 30, 50], [260, 80, 70, 45], [300, 150, 40, 30], [400, 110, 60, 50], [430, 190, 26, 20]]) { g.beginPath(); g.ellipse(x, y, rx, ry, rr(), 0, 7); g.fill(); } g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(rr() * w, rr() * h, 20 + rr() * 30, 5 + rr() * 6, rr(), 0, 7); g.fill(); } g.fillStyle = '#fff'; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14); }); }
function earth(c, r) { const { THREE } = c; const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: earthTex(c), fog: false })); g.add(m); const halo = sprite(c, glowTex(c, '120,180,255'), r * 2.8, .6); g.add(halo); return { g, m }; }
function moonTex(c, rep) { return noiseTex(c, rep, [150, 150, 156], 30, 3000, 4); }
function crater(c, r, M) { const { THREE } = c; const g = new THREE.Group(); const fl = new THREE.Mesh(new THREE.CircleGeometry(r, 32), M(0x7d7d84, { r: 1, polygonOffset: true, polygonOffsetFactor: -2 })); fl.rotation.x = -Math.PI / 2; fl.position.y = .02; g.add(fl); const rim = new THREE.Mesh(new THREE.TorusGeometry(r, r * .14, 6, 40), M(0xa8a8ae, { r: 1 })); rim.rotation.x = Math.PI / 2; rim.scale.z = .45; g.add(rim); return g; }
function astronaut(c, col = 0xffffff, s = 1) { const p = person(c, { top: col, bot: col, hair: 0xeeeeee, shoe: 0x9e9e9e, s }); const { THREE, M, sph, box, at } = c; const v = put(p.head, at(sph(.24, M(0xffffff, { r: .3 }), 16), 0, .02, 0)); v.scale.set(1, 1, 1); const vis = put(p.head, at(sph(.2, M(0xffb300, { r: .05, m: .8 }), 16), 0, 0, .07)); vis.scale.set(1, .8, .7); const pack = at(box(.4, .5, .22, M(0xe0e0e0, { r: .4 })), 0, 1.15 * s, -.22 * s); p.g.add(pack); return p; }
function nuri(c) { const { THREE, M, box, sph, cyl, at } = c; const g = new THREE.Group(); const w = M(0xf5f5f5, { r: .35 }); const bd = put(g, at(sph(.38, w, 18), 0, .55, 0)); bd.scale.set(1, 1.15, 1); const head = new THREE.Group(); head.position.y = 1.15; g.add(head); const hd = put(head, at(sph(.3, w, 18), 0, 0, 0)); hd.scale.set(1.15, .9, 1); head.add(at(box(.42, .14, .05, M(0x10202c)), 0, .02, .27)); const eyeM = M(0x4dd0e1, { e: 0x4dd0e1, ei: 1.3 }); for (const k of [-1, 1]) head.add(at(sph(.04, eyeM, 8), k * .1, .03, .3)); for (const k of [-1, 1]) { const ear = put(head, at(cyl(.05, .07, .4, w, 10), k * .14, .32, -.02)); ear.rotation.z = -k * .2; } const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .38, .75, 0); g.add(p); p.add(at(cyl(.05, .05, .4, M(0xb0bec5), 8), 0, -.2, 0)); return p; }); const glow = sprite(c, glowTex(c, '120,220,255'), .9, .5); glow.position.y = .05; g.add(glow); return { g, head, arms, eyeM }; }

/* ===================== 방 1: 토끼 기지 관제 돔 ===================== */
const DR = 9.6;
const room1 = {
  id: 'base', name: '토끼 기지 관제 돔',
  bounds: { type: 'circle', r: 8.6 },
  start: { x: 0, z: 5.6, yaw: 0 }, backStart: { x: -6.0, z: -3.6, yaw: 2.2 },
  bg: 0x05060f, exposure: 1.15, models: [], decoys: ['pods', 'plants', 'food'],
  sparkY: { earth: 3.2, console: 2.2, nuri: 1.8, airlock: 3.2, radio: 1.8, lockers: 2.6 },
  intro: '🚀 <b>토끼 기지 관제 돔</b><br>오늘은 지구로 돌아가는 날! 그런데 정전이 났는지 비상등만 깜빡여요. 다른 대원들은 벌써 귀환 캡슐로 갔대요. 무전기에서는 <b>“삐삐… 삐-”</b> 이상한 신호가…',
  hints: [
    '도우미 로봇 <b>누리</b>와 <b>무전기</b>부터 살펴요. 북쪽 큰 <b>관측 창</b>으로 지구를 보고, 동쪽 <b>조종판</b>의 문제를 풀어요. 밖에 나가려면 헬멧과 산소통이 필요해요.',
    '지구는 둥글고, 육지보다 바다가 넓어요. 조종판: 10시 20분에서 50분이 지나면? 헬멧과 산소통을 소지품에서 차례로 눌러 <b>우주복 세트</b>를 만들어요.',
    '조종판: 11시 10분 → <b>1110</b>. 우주복 세트를 골라 서쪽 <b>공기 차단실</b>을 눌러요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(3401);
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    r.hemi = new THREE.HemisphereLight(0xcfe6ff, 0x2a2f40, .55); P.add(r.hemi); P.add(new THREE.AmbientLight(0x5a6a90, .3));
    P.add(skySphere(c, spaceSky(c, 3411), 70)); const E = earth(c, 7); E.g.position.set(-14, 16, -44); P.add(E.g); r.earth = E;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), M(0xffffff, { r: 1, map: moonTex(c, [30, 30]) })); ground.rotation.x = -Math.PI / 2; ground.position.y = -.05; S.add(ground);
    /* 돔: 바닥·벽(아래 2 m는 벽, 위는 유리 갈빗대) */
    const fl = new THREE.Mesh(new THREE.CircleGeometry(DR, 64), M(0xffffff, { r: .5, map: c.ctex(512, 512, (g, w, h) => { g.fillStyle = '#cfd8dc'; g.fillRect(0, 0, w, h); g.strokeStyle = '#90a4ae'; g.lineWidth = 3; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(256, 256, 30 + i * 30, 0, 7); g.stroke(); } for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + Math.cos(a) * 256, 256 + Math.sin(a) * 256); g.stroke(); } g.fillStyle = '#26c6da'; g.beginPath(); g.arc(256, 256, 26, 0, 7); g.fill(); }) })); fl.rotation.x = -Math.PI / 2; fl.position.y = .01; S.add(fl);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(DR, DR, 2.2, 64, 1, true), M(0xeceff1, { r: .5, side: THREE.BackSide })); wall.position.y = 1.1; S.add(wall); S.add(at(cyl(DR + .02, DR + .02, .2, M(0x26c6da, { e: 0x26c6da, ei: .4 }), 64, true), 0, 2.2, 0));
    const glass = new THREE.Mesh(new THREE.SphereGeometry(DR, 48, 18, 0, Math.PI * 2, 0, Math.PI / 2), M(0x9fd8ff, { t: true, op: .08, r: .05, side: THREE.DoubleSide, depthWrite: false })); glass.position.y = 2.2; glass.scale.y = .62; S.add(glass);
    const rib = M(0xb0bec5, { r: .35, m: .5 }); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; const pts = []; for (let k = 0; k <= 12; k++) { const th = k / 12 * Math.PI / 2; pts.push(new THREE.Vector3(Math.cos(a) * Math.cos(th) * DR, 2.2 + Math.sin(th) * DR * .62, Math.sin(a) * Math.cos(th) * DR)); } S.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .07, 5), rib)); }
    for (const yy of [4.6, 7.0]) { const rr2 = Math.sqrt(1 - Math.pow((yy - 2.2) / (DR * .62), 2)) * DR; const ring = new THREE.Mesh(new THREE.TorusGeometry(rr2, .06, 5, 64), rib); ring.rotation.x = Math.PI / 2; ring.position.y = yy; S.add(ring); }
    /* 비상등 / 본등 */
    r.redM = M(0x550000, { e: 0xff1744, ei: 1 }); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .2; S.add(at(box(.3, .16, .1, r.redM), Math.cos(a) * (DR - .06), 2.0, Math.sin(a) * (DR - .06))); }
    r.redL = new THREE.PointLight(0xff3030, 6, 20, 1.2); r.redL.position.set(0, 5, 0); P.add(r.redL); r.mainL = new THREE.PointLight(0xe8f4ff, 0, 24, 1.1); r.mainL.position.set(0, 6.6, 0); P.add(r.mainL); r.earthL = new THREE.DirectionalLight(0x9fc4ff, .6); r.earthL.position.set(-14, 16, -44); P.add(r.earthL);
    /* 가운데 둥근 기둥(정보 화면) */
    const cp = new THREE.Group(); P.add(cp); cp.add(at(cyl(.7, .9, 2.6, M(0xeceff1, { r: .4 }), 24), 0, 1.3, 0)); r.holo = new THREE.Mesh(new THREE.SphereGeometry(.55, 24, 12), new THREE.MeshBasicMaterial({ map: earthTex(c), transparent: true, opacity: .55 })); r.holo.position.y = 3.3; cp.add(r.holo); cp.add(at(cyl(.8, .6, .1, M(0x26c6da, { e: 0x26c6da, ei: .8 }), 24), 0, 2.65, 0)); col(0, 0, 1.0);
    /* 북쪽 관측 창(지구) */
    const ob = new THREE.Group(); ob.position.set(0, 0, -DR + .4); P.add(ob); ob.add(at(box(4.4, 1.0, .8, M(0xb0bec5, { r: .4 })), 0, .5, 0)); for (let i = 0; i < 2; i++) { const ch = at(cyl(.3, .3, .5, M(0x37474f), 12), -1 + i * 2, .25, 1.0); ob.add(ch); } const obl = label(c, 2.4, .36, '🌍 지구 관측 창', '#0d1b2a', '#80deea', 30); obl.position.set(0, 1.25, .42); obl.rotation.x = -.3; ob.add(obl); const ol = screen(c, 1.2, .7, 240, 140, (g, w, h) => { g.fillStyle = '#0d1b2a'; g.fillRect(0, 0, w, h); TXT(g, '관찰 일지', w / 2, 28, 26, '#80deea'); TXT(g, '모양? 바다? 육지?', w / 2, 90, 22, '#e0f7fa'); }); ol.position.set(1.4, 1.02, .2); ol.rotation.x = -1.1; ob.add(ol);
    col(-1.5, -DR + .4, .7); col(0, -DR + .4, .7); col(1.5, -DR + .4, .7); obj('earth', ob, [0, -6.8], '지구 관측 창', 2.6);
    /* 동쪽 조종판 */
    const cs = new THREE.Group(); cs.position.set(DR - 1.4, 0, -1.2); cs.rotation.y = -Math.PI / 2 - .2; P.add(cs); cs.add(at(box(3.4, 1.0, 1.0, M(0x546e7a, { r: .4, m: .3 })), 0, .5, 0)); const pan = put(cs, at(box(3.4, .9, .1, M(0x37474f, { r: .4 })), 0, 1.35, -.35)); pan.rotation.x = -.5;
    r.btns = []; for (let i = 0; i < 18; i++) { const m = M([0xff5252, 0x69f0ae, 0x40c4ff, 0xffeb3b][i % 4], { e: [0xff5252, 0x69f0ae, 0x40c4ff, 0xffeb3b][i % 4], ei: .2 }); cs.add(at(box(.14, .05, .14, m), -1.4 + (i % 9) * .35, 1.05, .1 + Math.floor(i / 9) * .22)); r.btns.push(m); }
    r.scrM = new THREE.MeshBasicMaterial({ map: c.ctex(320, 160, (g, w, h) => { g.fillStyle = '#04121c'; g.fillRect(0, 0, w, h); TXT(g, '보급선 도착 시각', w / 2, 34, 28, '#80deea'); TXT(g, '출발 10:20 + 50분', w / 2, 86, 30, '#fff59d'); TXT(g, '= ? ? : ? ?', w / 2, 132, 30, '#ff8a80'); }) }); const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8), r.scrM); scr.position.set(0, 1.55, -.33); scr.rotation.x = -.5; cs.add(scr);
    col(DR - 1.4, -2.4, .9); col(DR - 1.4, -1.2, .9); col(DR - 1.4, 0, .9); obj('console', cs, [5.8, -1.0], '조종판', 2.4);
    /* 남동쪽 무전기 */
    const rd = new THREE.Group(); rd.position.set(5.4, 0, 5.6); P.add(rd); rd.add(at(box(1.2, .9, .7, M(0x78909c, { r: .5 })), 0, .45, 0)); rd.add(at(box(.6, .4, .4, M(0x37474f)), 0, 1.1, 0)); rd.add(rod(c, [.25, 1.3, 0], [.25, 2.0, 0], .015, M(0x212121), 4)); r.radM = M(0x00e676, { e: 0x00e676, ei: .4 }); rd.add(at(sph(.05, r.radM, 8), -.15, 1.2, .21)); col(5.4, 5.6, .7); obj('radio', rd, [4.2, 4.4], '무전기', 2.0);
    /* 남서쪽 우주복 사물함 */
    const lk = new THREE.Group(); lk.position.set(-6.6, 0, 5.2); lk.rotation.y = Math.PI * .78; P.add(lk); for (let i = 0; i < 3; i++) { lk.add(at(box(.9, 2.1, .7, M(0xeceff1, { r: .4 })), -.95 + i * .95, 1.05, 0)); lk.add(at(box(.82, 1.9, .02, M(0xcfd8dc)), -.95 + i * .95, 1.05, .36)); const t = label(c, .5, .14, ['대원 1', '대원 2', '나'][i], '#ffffff', '#37474f', 26); t.position.set(-.95 + i * .95, 1.9, .38); lk.add(t); } const as = astronaut(c, 0xeceff1, .9); as.g.position.set(-.95, 0, .9); lk.add(as.g); col(-6.6, 5.2, 1.4); obj('lockers', lk, [-5.0, 4.0], '우주복 사물함', 2.2);
    /* 잠자는 캡슐·식물·식량(헛다리) */
    const pd = new THREE.Group(); pd.position.set(-DR + 1.6, 0, 0); pd.rotation.y = Math.PI / 2; P.add(pd); for (let i = 0; i < 3; i++) { const pp = put(pd, at(cyl(.5, .5, 2.2, M(0xffffff, { r: .3 }), 16), -1.4 + i * 1.4, .6, 0)); pp.rotation.x = Math.PI / 2; pd.add(at(box(.6, .02, 1.6, M(0x80deea, { t: true, op: .4 })), -1.4 + i * 1.4, 1.1, 0)); } col(-DR + 1.6, -1.4, .7); col(-DR + 1.6, 1.4, .7);
    /* 공기 차단실(서쪽) */
    r.al = new THREE.Group(); r.al.position.set(-DR + .3, 0, -4.2); r.al.rotation.y = Math.PI / 2 + .45; P.add(r.al); r.al.add(at(box(2.8, 3.0, .6, M(0x90a4ae, { r: .35, m: .4 })), 0, 1.5, 0)); r.alDoor = new THREE.Group(); r.alDoor.position.set(0, 0, .32); r.al.add(r.alDoor); put(r.alDoor, at(cyl(1.0, 1.0, .1, M(0xcfd8dc, { r: .3, m: .5 }), 24), 0, 1.3, 0)).rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) { const sp = at(box(.08, .9, .12, M(0x546e7a)), 0, 1.3, .06); sp.rotation.z = i * Math.PI / 3; r.alDoor.add(sp); }
    r.alLamp = M(0x550000, { e: 0xff1744, ei: .5 }); r.al.add(at(sph(.14, r.alLamp, 10), 0, 2.75, .32)); const all = label(c, 1.8, .32, '공기 차단실 → 달 표면', '#ffffff', '#c62828', 26); all.position.set(0, 2.45, .33); r.al.add(all); obj('airlock', r.al, [-6.6, -3.0], '공기 차단실', 2.4);
    r.fog = []; const fT = glowTex(c, '230,240,255'); for (let i = 0; i < 6; i++) { const s = sprite(c, fT, 1.0, 0, false); P.add(s); r.fog.push(s); }
    /* 식물 재배기 */
    const pl = new THREE.Group(); pl.position.set(5.6, 0, -6.4); P.add(pl); pl.add(at(box(1.8, .8, .8, M(0xffffff, { r: .4 })), 0, .4, 0)); for (let i = 0; i < 6; i++) { const lf = put(pl, at(sph(.18, M(0x66bb6a, { r: .7 }), 8), -.6 + (i % 3) * .6, .95, -.15 + Math.floor(i / 3) * .3)); lf.scale.y = 1.4; } pl.add(at(box(1.8, .05, .8, M(0xe040fb, { e: 0xe040fb, ei: .8 })), 0, 1.6, 0)); col(5.6, -6.4, .8); obj('plants', pl, [4.6, -5.0], '식물 재배기', 1.8);
    const fd = new THREE.Group(); fd.position.set(-4.6, 0, -7.0); P.add(fd); fd.add(at(box(1.6, 1.4, .7, M(0xffcc80, { r: .5 })), 0, .7, 0)); for (let i = 0; i < 6; i++) fd.add(at(box(.3, .4, .1, M([0xe53935, 0x43a047, 0x1e88e5][i % 3])), -.5 + (i % 3) * .5, .5 + Math.floor(i / 3) * .5, .36)); col(-4.6, -7.0, .8); obj('food', fd, [-3.8, -5.6], '우주 식량 상자', 1.8);
    obj('pods', pd, [-6.4, 0], '잠자는 캡슐', 2.0);
    /* 누리 */
    r.nuri = nuri(c); r.nuri.g.position.set(1.6, 0, 3.0); P.add(r.nuri.g); col(1.6, 3.0, .5); obj('nuri', r.nuri.g, [1.6, 4.4], '도우미 로봇 누리', 2.0);
    r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    nuri(a) { a.done('nuri'); a.look('🤖 도우미 로봇 누리', '<div class="paper" style="line-height:1.8">“삐빅! 좋은 아침, 꼬마 대원! 갑자기 기지 전기가 약해져서 다른 대원들은 먼저 <b>귀환 캡슐</b>에 탔어요. 캡슐은 저 밖, 발사대에 있어요.<br>밖에 나가려면 <b>우주복</b>을 입어야 해요. 헬멧은 관측 창 관찰 일지를 쓰면 받을 수 있고, 산소통은 <b>조종판</b>에 잠겨 있어요.<br>그런데… 어젯밤부터 달 표면에 <b>이상한 발자국</b>이 생겼어요. 무, 무서워요. 삐빅…”</div>', 'nuri'); },
    radio(a) { a.done('radio'); a.look('📻 무전기', '<div class="paper">치직… <b>“삐 삐… 삐— 삐…”</b><br>알아들을 수 없는 신호가 계속 들려요. 화면에는 <b>‘보낸 곳: 알 수 없음’</b>.<br>누리: <i>“외, 외계인 신호일까요?! 캡슐의 큰 화면이라면 해독할 수 있을 텐데…”</i></div>', 'radio'); },
    lockers(a) { a.toast('내 사물함에는 우주복이 걸려 있는데, 헬멧과 산소통 자리가 비어 있어요.', 2200); },
    earth(a, sel) {
      if (a.flag('earth')) { a.toast('파랗고 둥근 지구가 창밖에 둥실 떠 있어요.', 1600); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '🌍 창밖의 지구', intro: '<p>창밖으로 파란 지구가 보여요! 관찰 일지를 써야 헬멧 보관함이 열려요.</p>', qs: [['지구의 모양은?', ['네모나다', '둥글다', '납작한 원판이다'], 1], ['지구 표면에서 더 넓은 것은?', ['육지', '바다', '둘이 똑같다'], 1], ['지구에는 있지만 달에는 없는 것은?', ['돌과 흙', '공기와 물', '둥근 모양'], 1]],
        ok: '관찰 일지 완성! 관측 창 아래 보관함에서 우주 헬멧이 나왔어요.', onSolve: () => { a.setFlag('earth'); a.done('earth'); a.give('helmet', '우주복 헬멧이에요.'); } });
    },
    console(a, sel) {
      if (a.flag('console')) { a.toast('조종판이 초록불이에요. 기지 전기가 다시 들어왔어요.', 1600); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🖥️ 조종판', intro: '<div class="paper">“지구에서 <b>10시 20분</b>에 출발한 보급선이 <b>50분</b> 뒤에 기지에 도착합니다. 도착 시각을 입력하면 비상 전원이 켜집니다.” (예: 9시 05분 → 905)</div>', placeholder: '시각', max: 4, answer: ['1110'], wrong: v => { const s = String(v).trim(); return s === '1070' ? '70분은 없어요! 60분이 1시간이에요.' : s === '1020' ? '그건 출발 시각이에요. 50분 뒤는?' : s === '1100' ? '10시 20분에서 40분이 지나면 11시. 10분이 더 남았어요.' : null; },
        ok: '삐빅! 비상 전원 켜짐! 산소통 보관함이 열렸어요.', onSolve: () => { a.setFlag('console'); a.done('console'); const r = a.refsOf(0); if (r) r.pT = 0; a.give('oxygen', '숨을 쉴 수 있게 해 주는 산소통이에요.'); } });
    },
    airlock(a, sel) {
      if (a.flag('airlock')) { if (a.flag('alDone')) { a.toast('공기 차단실을 지나 달 표면으로!', 900); setTimeout(() => a.goRoom(1), 400); } return; }
      if (sel === 'suit') { a.take('suit'); a.setFlag('airlock'); a.done('airlock'); const r = a.refsOf(0); if (r) r.aT = 0; a.toast('우주복을 입고 공기 차단실에 들어갔어요. 쉬이익~ 공기가 빠져나가요!', 2800); return; }
      if (sel === 'helmet' || sel === 'oxygen') { a.toast('헬멧과 산소통을 소지품에서 차례로 눌러 <b>우주복 세트</b>를 먼저 만들어요!', 2400); return; } if (sel) { a.wrongItem(); return; }
      a.toast('공기 차단실이에요. 우주복 없이는 나갈 수 없어요!', 2000);
    },
    plants(a) { a.toast('우주 상추가 보랏빛 등 아래에서 자라요.', 1600); },
    food(a) { a.toast('우주 비빔밥, 우주 김치… 오늘 아침은 벌써 먹었어요.', 1600); },
    pods(a) { a.toast('어젯밤 잤던 잠자는 캡슐이에요. 이불이 둥실 떠 있어요.', 1600); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 0);
    r.earth.m.rotation.y += dt * .03; r.holo.rotation.y += dt * .4; r.radM.emissiveIntensity = .3 + Math.max(0, Math.sin(tt * 6)) * 1.4;
    const pw = a.flag('console'); if (pw && r.pT === undefined) r.pT = 9; if (r.pT !== undefined) r.pT += dt; const k = r.pT === undefined ? 0 : sm(r.pT, 0, 1.5);
    r.redM.emissiveIntensity = (1 - k) * (.4 + Math.max(0, Math.sin(tt * 3)) * 1.4); r.redL.intensity = (1 - k) * (2 + Math.max(0, Math.sin(tt * 3)) * 6); r.mainL.intensity = 16 * k; r.hemi.intensity = .55 + k * .4; r.btns.forEach((m, i) => m.emissiveIntensity = .1 + k * (.5 + .5 * Math.sin(tt * 4 + i)));
    const N = r.nuri; N.g.position.y = .15 + Math.sin(tt * 2) * .08; N.head.rotation.y = Math.sin(tt * .8) * .5; N.arms[1].rotation.z = .5 + Math.sin(tt * 3) * .3;
    if (a.flag('airlock')) { if (r.aT === undefined) r.aT = 9; r.aT += dt; const t = r.aT; r.alLamp.emissiveIntensity = t < 4 ? .5 + Math.max(0, Math.sin(t * 10)) * 1.5 : 1.2; r.alLamp.emissive.setHex(t < 4 ? 0xff1744 : 0x00e676);
      r.fog.forEach((s, i) => { const q = ((t * .5 + i / 6) % 1); s.position.set(-DR + 1.4 + Math.sin(i * 2) * .5, .8 + q * 2.4, -4.2 + Math.cos(i * 3) * .5 + .8); s.material.opacity = t < 4 ? .5 * (1 - q) : 0; s.scale.setScalar(.8 + q * 2); });
      if (live && t < 3.6 && Math.floor(t * 6) !== r.hs) { r.hs = Math.floor(t * 6); a.beep(90 + (r.hs % 3) * 10, .15, 'sawtooth', .015); }
      r.alDoor.rotation.z = sm(t, 3.6, 5) * Math.PI * .6; r.alDoor.position.x = sm(t, 4.2, 5.4) * 1.6; if (t > 4.2 && !r.al2) { r.al2 = 1; a.setFlag('alDone'); a.toast('띵! 초록불! 문이 열려요. 달 표면으로 나가요!', 2000); }
      fadeTo(r, sm(t, 5.2, 6.0) * (t < 6.6 ? 1 : 0)); if (t > 6.0 && !r.gone) { r.gone = 1; a.goRoom(1); } }
  },
};

/* ===================== 방 2: 달 표면 ===================== */
const ROVER_PATH = t => [Math.cos(t) * 4.2 + 2, Math.sin(t) * 3.0 + 3.2];
const room2 = {
  id: 'surface', name: '달 표면',
  bounds: { type: 'rect', hw: 17.4, hd: 12.4 },
  start: { x: -13.0, z: 7.4, yaw: -1.05 }, backStart: { x: -12.0, z: 8.0, yaw: -1.05 },
  bg: 0x000000, exposure: 1.2, models: [], decoys: ['flag', 'dish', 'craterbig'],
  sparkY: { prints: .8, rocks: 1.6, rover: 1.8, quiz: 2.6, capsule: 4.0, base: 3.0 },
  intro: '🌕 <b>달 표면</b><br>폴짝, 폴짝! 몸이 둥실둥실 가벼워요. 저 멀리 발사대에 <b>귀환 캡슐</b>이 보여요. 그런데 발밑에… 커다란 <b>외계인 발자국</b>?!',
  hints: [
    '바닥의 <b>이상한 발자국</b>을 따라가 봐요. <b>암석 상자</b>와 멈춰 있는 <b>탐사차</b>, 북쪽의 <b>달 탐사 퀴즈판</b>을 살펴봐요.',
    '암석 상자에는 모양과 부피가 일정한 <b>고체</b>만 넣어요. 상자에서 나온 건전지를 골라 탐사차에 써요. 캡슐 문은 거리를 <b>m</b>로 바꿔요.',
    '고체: <b>돌·얼음·나무 블록</b>. 퀴즈: 운석 구덩이 / 공기와 물이 없다. 캡슐 문: 2 km 300 m = <b>2300</b> m.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(3501);
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    P.add(skySphere(c, spaceSky(c, 3511), 90)); const E = earth(c, 9); E.g.position.set(30, 26, -62); P.add(E.g); r.earth = E;
    const sun = new THREE.DirectionalLight(0xffffff, 2.0); sun.position.set(-30, 24, 20); P.add(sun); P.add(new THREE.HemisphereLight(0x9fb6ff, 0x404048, .45)); P.add(new THREE.AmbientLight(0x5a6078, .25));
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), M(0xffffff, { r: 1, map: moonTex(c, [50, 50]) })); gr.rotation.x = -Math.PI / 2; S.add(gr);
    /* 멀리 산줄기 */
    for (let i = 0; i < 24; i++) { const an = i / 24 * Math.PI * 2, rd = 60 + rr() * 20; const h = 6 + rr() * 12; const mt = new THREE.Mesh(new THREE.ConeGeometry(10 + rr() * 10, h, 7), M(0x8e8e96, { r: 1 })); mt.position.set(Math.cos(an) * rd, h / 2 - 1, Math.sin(an) * rd); S.add(mt); }
    /* 운석 구덩이와 바위 */
    for (const [x, z, rd] of [[-4, -5, 2.6], [8, -8, 1.8], [12, 6, 2.2], [-9, -1, 1.4], [5, 9, 1.2], [-15, -9, 2.0], [15, -3, 1.6], [26, 14, 6], [-30, -18, 8], [0, -30, 10]]) { const cr = crater(c, rd, M); cr.position.set(x, 0, z); S.add(cr); if (Math.abs(x) < 18 && Math.abs(z) < 13) col(x, z, rd * .7); }
    const bigC = crater(c, 4.0, M); bigC.position.set(-6, 0, 6.5); S.add(bigC); col(-6, 6.5, 3.2); const bcH = new THREE.Group(); bcH.position.set(-6, 0, 6.5); P.add(bcH); bcH.add(hitBox(c, 6, 1, 6)); obj('craterbig', bcH, [-6, 10.0], '큰 운석 구덩이', 3.6);
    for (let i = 0; i < 40; i++) { const x = (rr() - .5) * 80, z = (rr() - .5) * 60; if (Math.abs(x) < 17 && Math.abs(z) < 12 && rr() < .7) continue; const b = new THREE.Mesh(new THREE.DodecahedronGeometry(.3 + rr() * 1.2, 0), M(0x9a9aa2, { r: 1 })); b.position.set(x, .2, z); b.rotation.set(rr() * 3, rr() * 3, 0); S.add(b); }
    /* 토끼 기지 돔(남서쪽) */
    const bs = new THREE.Group(); bs.position.set(-19.0, 0, 14.0); P.add(bs); const dm = new THREE.Mesh(new THREE.SphereGeometry(6, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), M(0xcfe8ff, { t: true, op: .45, r: .1 })); dm.scale.y = .62; dm.position.y = 2.2; bs.add(dm); bs.add(at(cyl(6, 6, 2.2, M(0xeceff1, { r: .5 }), 32), 0, 1.1, 0)); const bl = label(c, 3.4, .6, '🐰 토끼 기지', '#ffffff', '#00838f', 36); bl.position.set(2.6, 1.6, -5.4); bl.rotation.y = Math.PI * .8; bs.add(bl); col(-19.0, 14.0, 6.2); obj('base', bs, [-12.4, 7.2], '토끼 기지(공기 차단실)', 2.6);
    /* 깃발·안테나(헛다리) */
    const fg = new THREE.Group(); fg.position.set(-2.6, 0, 2.2); P.add(fg); fg.add(at(cyl(.04, .04, 3.0, M(0xeceff1, { m: .6 }), 8), 0, 1.5, 0)); fg.add(at(box(1.4, .9, .02, M(0xffffff, { r: .7, map: c.ctex(160, 100, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#e53935'; g.beginPath(); g.arc(80, 50, 22, Math.PI, 0); g.fill(); g.fillStyle = '#1e88e5'; g.beginPath(); g.arc(80, 50, 22, 0, Math.PI); g.fill(); TXT(g, '어린이 탐사단', 80, 88, 16, '#333'); }) })), .72, 2.5, 0)); col(-2.6, 2.2, .3); obj('flag', fg, [-2.6, 3.6], '탐사단 깃발', 1.8);
    const ds = new THREE.Group(); ds.position.set(-12.0, 0, -6.0); P.add(ds); ds.add(at(cyl(.1, .14, 3.0, M(0xb0bec5, { m: .5 }), 8), 0, 1.5, 0)); r.dish = new THREE.Group(); r.dish.position.y = 3.2; ds.add(r.dish); const dsh = put(r.dish, new THREE.Mesh(new THREE.SphereGeometry(1.4, 24, 8, 0, Math.PI * 2, 0, .9), M(0xeceff1, { r: .4, side: THREE.DoubleSide }))); dsh.rotation.x = -Math.PI / 2 + .5; col(-12, -6, .6); obj('dish', ds, [-10.4, -5.0], '통신 안테나', 2.4);
    /* 외계인 발자국 길 */
    const prM = M(0x6a6a72, { r: 1, polygonOffset: true, polygonOffsetFactor: -3 }); for (let i = 0; i < 26; i++) { const u = i / 25; const x = -10 + u * 14 + Math.sin(u * 8) * 1.2, z = 6 - u * 9 + Math.cos(u * 6) * .8; for (const k of [-1, 1]) { const p = new THREE.Mesh(new THREE.CircleGeometry(.18, 10), prM); p.rotation.x = -Math.PI / 2; p.position.set(x + k * .35, .015, z + (i % 2) * .2); p.scale.set(1, 1.6, 1); S.add(p); for (let t = 0; t < 3; t++) { const toe = new THREE.Mesh(new THREE.CircleGeometry(.06, 8), prM); toe.rotation.x = -Math.PI / 2; toe.position.set(x + k * .35 - .1 + t * .1, .016, z + (i % 2) * .2 - .32); S.add(toe); } } }
    const prH = new THREE.Group(); prH.position.set(-6.6, 0, 4.0); P.add(prH); prH.add(hitBox(c, 2, .5, 2)); obj('prints', prH, [-7.6, 5.2], '이상한 발자국', 2.4);
    /* 암석 상자 */
    const rb = new THREE.Group(); rb.position.set(6.4, 0, -3.4); P.add(rb); rb.add(at(box(2.0, 1.1, 1.4, M(0xffb300, { r: .5, m: .2 })), 0, .55, 0)); r.rbLid = new THREE.Group(); r.rbLid.position.set(0, 1.1, -.7); rb.add(r.rbLid); r.rbLid.add(at(box(2.04, .1, 1.44, M(0xffa000, { r: .4 })), 0, .05, .72)); const rbl = label(c, 1.6, .3, '🪨 암석 상자', '#ffffff', '#e65100', 28); rbl.position.set(0, .7, .71); rb.add(rbl);
    for (const [x, z] of [[-1.6, 1.0], [1.5, 1.1], [-1.3, -1.2]]) { const st = new THREE.Mesh(new THREE.DodecahedronGeometry(.25, 0), M(0x9e9e9e, { r: 1 })); st.position.set(x, .2, z); rb.add(st); }
    { const ic = at(box(.4, .4, .4, M(0xb3e5fc, { t: true, op: .7, r: .05 })), 1.7, .2, -1.0); rb.add(ic); const blk = at(box(.4, .4, .4, M(0xd7a86e, { r: .8 })), 1.2, .2, 1.4); rb.add(blk); }
    col(6.4, -3.4, 1.3); obj('rocks', rb, [6.4, -1.4], '암석 상자', 2.4);
    /* 탐사차 달토끼 */
    r.rov = new THREE.Group(); P.add(r.rov); const rv = r.rov; rv.add(at(box(1.8, .5, 1.2, M(0xeceff1, { r: .4 })), 0, .9, 0)); rv.add(at(box(1.2, .06, .9, M(0x1a237e, { r: .3, m: .4 })), -.1, 1.18, 0)); r.legs = []; for (const [x, z] of [[-.7, -.6], [.7, -.6], [-.7, .6], [.7, .6]]) { const lg = new THREE.Group(); lg.position.set(x, .9, z); rv.add(lg); lg.add(at(cyl(.06, .06, .7, M(0x90a4ae, { m: .5 }), 6), 0, -.35, 0)); lg.add(at(cyl(.22, .22, .06, M(0x546e7a), 12), 0, -.72, 0)); r.legs.push(lg); }
    r.rHead = new THREE.Group(); r.rHead.position.set(.8, 1.5, 0); rv.add(r.rHead); r.rHead.add(at(box(.5, .4, .6, M(0xffffff, { r: .4 })), 0, 0, 0)); r.rEye = M(0x222222, { e: 0x40c4ff, ei: 0 }); for (const k of [-1, 1]) put(r.rHead, at(cyl(.08, .08, .05, r.rEye, 12), .26, .05, k * .14)).rotation.z = Math.PI / 2; for (const k of [-1, 1]) { const ear = put(r.rHead, at(cyl(.05, .06, .5, M(0xffffff), 8), -.05, .4, k * .14)); ear.rotation.x = k * .25; }
    r.claw = new THREE.Group(); r.claw.position.set(1.0, 1.0, 0); rv.add(r.claw); r.claw.add(at(box(.5, .06, .06, M(0x90a4ae)), .25, 0, 0)); r.crys = at(new THREE.Mesh(new THREE.OctahedronGeometry(.18, 0), M(0xffffff, { e: 0xe1f5fe, ei: 1, t: true, op: .9 })), .55, -.05, 0); r.claw.add(r.crys); r.crys.visible = false;
    const rvl = label(c, .9, .2, '달토끼 1호', '#1a237e', '#ffffff', 26); rvl.position.set(0, 1.0, .61); rv.add(rvl);
    const rvH = new THREE.Group(); rvH.position.set(2, 0, 3.2); P.add(rvH); rvH.add(hitBox(c, 10, 2, 7)); obj('rover', rvH, [-1.4, 3.4], '멈춰 있는 탐사차', 4.4);
    /* 달 탐사 퀴즈판(북쪽) */
    const qb = new THREE.Group(); qb.position.set(-2.0, 0, -9.4); P.add(qb); for (const x of [-1.4, 1.4]) qb.add(at(cyl(.08, .08, 2.6, M(0xb0bec5), 8), x, 1.3, 0)); qb.add(at(box(3.2, 1.8, .14, M(0x263238, { r: .4 })), 0, 2.2, 0)); const qs = screen(c, 3.0, 1.6, 300, 160, (g, w, h) => { g.fillStyle = '#0d47a1'; g.fillRect(0, 0, w, h); TXT(g, '🌕 달 탐사 퀴즈', w / 2, 40, 30, '#fff59d'); TXT(g, '맞히면 크리스털!', w / 2, 100, 26, '#e3f2fd'); }); qs.position.set(0, 2.2, .08); qb.add(qs); col(-2, -9.4, 1.4); obj('quiz', qb, [-2.0, -7.6], '달 탐사 퀴즈판', 2.4);
    /* 발사대와 귀환 캡슐(동쪽) */
    const lp = new THREE.Group(); lp.position.set(13.4, 0, -6.4); P.add(lp); r.lp = lp; lp.add(at(cyl(3.0, 3.4, .6, M(0x78909c, { r: .5, m: .3 }), 24), 0, .3, 0)); for (let i = 0; i < 4; i++) { const an = i * Math.PI / 2 + .4; lp.add(rod(c, [Math.cos(an) * 2.6, .6, Math.sin(an) * 2.6], [Math.cos(an) * 1.4, 6, Math.sin(an) * 1.4], .08, M(0xff7043, { r: .5 }))); }
    r.cap = new THREE.Group(); r.cap.position.y = .6; lp.add(r.cap); r.cap.add(at(new THREE.Mesh(new THREE.ConeGeometry(1.8, 3.4, 24), M(0xeceff1, { r: .35, m: .2 })), 0, 3.0, 0)); r.cap.add(at(cyl(1.8, 2.0, 1.4, M(0xcfd8dc, { r: .35, m: .3 }), 24), 0, .7, 0)); r.cap.add(at(cyl(1.0, 1.4, .8, M(0x37474f, { m: .6 }), 16), 0, -.1, 0)); put(r.cap, at(cyl(.5, .5, .06, M(0x4fc3f7, { e: 0x0288d1, ei: .5 }), 20), 0, 2.4, 1.18)).rotation.x = 1.0;
    r.capDoor = new THREE.Group(); r.capDoor.position.set(-1.9, .7, 0); r.cap.add(r.capDoor); r.capDoor.add(at(box(.1, 1.3, 1.1, M(0xb0bec5, { r: .3 })), 0, 0, 0)); r.capDoor.add(at(box(.12, .3, .3, M(0x263238)), -.02, .1, .2));
    const cl = label(c, 2.6, .44, '🚀 귀환 캡슐', '#ffffff', '#1565c0', 34); cl.position.set(-2.6, 2.8, 0); cl.rotation.y = -Math.PI / 2; lp.add(cl); col(13.4, -6.4, 3.4); obj('capsule', lp, [9.0, -6.4], '귀환 캡슐 문', 2.6);
    r.ast = []; for (let i = 0; i < 2; i++) { const a2 = astronaut(c, 0xffffff, .95); a2.g.position.set(10.0, 0, -4.4 - i * 4); a2.g.rotation.y = -Math.PI / 2 + (i ? .4 : -.4); P.add(a2.g); r.ast.push(a2); }
    r.fade = fader(c); P.add(r.fade); r.dust = []; const dT = glowTex(c, '200,200,210'); for (let i = 0; i < 6; i++) { const s = sprite(c, dT, .6, 0, false); P.add(s); r.dust.push(s); }
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    base(a) { a.toast('기지로 돌아가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    prints(a) { a.done('prints'); a.look('👣 이상한 발자국', '<div class="paper">사람 발자국보다 훨씬 커요! 동그란 발바닥에 짧은 발가락 세 개… 그런데 이상해요. 발자국이 <b>언제나 네 개씩</b> 짝을 지어 찍혀 있고, 그 사이로 <b>가느다란 줄</b>이 이어져요.<br>발자국은 크리스털이 반짝이는 바위들을 지나 <b>멈춰 있는 탐사차</b> 쪽으로 이어져요.</div><p class="small">달에는 바람이 없어서 발자국이 오래오래 남아요.</p>', 'prints'); },
    rocks(a, sel) {
      if (a.flag('rocks')) { a.toast('암석 상자는 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '🪨 암석 상자', intro: '<div class="paper">상자 뚜껑: “담는 그릇이 바뀌어도 <b>모양과 부피가 변하지 않는 고체</b>만 모두 골라 넣어라.”</div><p class="small">상자 옆에 돌, 얼음, 나무 블록이 놓여 있고, 물병과 공기 주머니, 모래시계 속 모래도 있어요.</p>', items: [['stone', '달의 돌', '🪨'], ['water', '물병 속 물', '💧'], ['ice', '얼음 조각', '🧊'], ['air', '공기 주머니', '🎈'], ['block', '나무 블록', '🧱'], ['juice', '주스', '🧃']].map(([k, n, e]) => ({ k, n, e })), need: ['stone', 'ice', 'block'],
        ok: '철컥! 상자가 열리고 건전지가 나왔어요.', onSolve: () => { a.setFlag('rocks'); a.done('rocks'); const r = a.refsOf(1); if (r) r.rbT = 0; a.give('battery', '탐사차에 넣을 수 있는 커다란 건전지예요.'); } });
    },
    rover(a, sel) {
      if (a.flag('rover')) { a.toast('달토끼가 바퀴 다리를 흔들며 삐빅! 인사해요.', 1600); return; }
      if (sel === 'battery') { a.take('battery'); a.setFlag('rover'); a.done('rover'); const r = a.refsOf(1); if (r) r.vT = 0; a.toast('건전지를 딸깍 끼웠어요! 탐사차 눈에 불이 켜져요!', 2200); return; } if (sel) { a.wrongItem(); return; }
      a.look('🛰️ 멈춰 있는 탐사차', '<div class="paper">네 개의 다리 끝에 <b>둥근 발판</b>이 달린 탐사차예요. 이름표: <b>‘달토끼 1호’</b>. 건전지 칸이 텅 비어 있어요.<br>어? 발판 밑바닥 모양이… <b>바닥의 이상한 발자국</b>과 똑같아요!</div><p class="small">건전지를 넣으면 다시 움직일까요?</p>', 'rover0');
    },
    quiz(a, sel) {
      if (a.flag('quiz')) { a.toast('퀴즈판에 “참 잘했어요!”가 떠 있어요.', 1300); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '🌕 달 탐사 퀴즈', intro: '<p>퀴즈판 화면이 켜졌어요. 문제를 연달아 맞혀요.</p>', qs: [['달 표면에 많이 있는 둥근 구덩이는?', ['운석 구덩이', '호수', '화산 분화구 바다'], 0], ['달에 대한 설명으로 알맞은 것은?', ['공기와 물이 없다', '바다가 육지보다 넓다', '구름이 많이 낀다'], 0], ['달에서 발자국이 오래 남는 까닭은?', ['바람과 비가 없어서', '달이 차가워서', '돌이 말랑해서'], 0]],
        ok: '딩동! 퀴즈판 아래에서 파란 크리스털이 나왔어요.', onSolve: () => { a.setFlag('quiz'); a.done('quiz'); a.give('crystal2', '크리스털 안에 숫자 <b>8</b>이 비쳐요.'); } });
    },
    capsule(a, sel) {
      if (a.flag('capOpen')) { a.toast('캡슐 안으로 들어가요!', 1000); setTimeout(() => a.goRoom(2), 500); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🚪 귀환 캡슐 문', intro: '<div class="paper">“토끼 기지에서 발사대까지의 거리 <b>2 km 300 m</b>를 <b>m</b>로 입력하시오.”</div><p class="small">1 km = 1000 m</p>', placeholder: '몇 m?', max: 5, answer: '2300', wrong: v => { const s = String(v).trim(); return s === '2003' || s === '23' || s === '230' ? '1 km는 1000 m예요. 2 km는 2000 m!' : s === '300' ? 'km도 잊지 말아요. 2 km = 2000 m' : null; },
        ok: '쉬익~ 캡슐 문이 열렸어요!', onSolve: () => { a.setFlag('capOpen'); a.done('capsule'); const r = a.refsOf(1); if (r) r.cT = 0; setTimeout(() => a.goRoom(2), 2200); } });
    },
    flag(a) { a.toast('어린이 탐사단 깃발이에요. 바람이 없어서 깃발이 펄럭이지 않아요!', 2000); },
    dish(a) { a.toast('통신 안테나가 지구를 향해 빙글빙글 돌아요. “삐삐-” 신호가 여기서도 들려요.', 2200); },
    craterbig(a) { a.toast('커다란 운석 구덩이예요. 너무 깊어서 들어가면 안 돼요!', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 1);
    r.earth.m.rotation.y += dt * .03; r.dish.rotation.y = Math.sin(tt * .3) * 1.2; r.ast.forEach((p, i) => { p.arms[1].rotation.x = -2.4 + Math.sin(tt * 3 + i) * .4; });
    if (a.flag('rocks')) { if (r.rbT === undefined) r.rbT = 9; r.rbT += dt; r.rbLid.rotation.x = -1.6 * sm(r.rbT, 0, 1); }
    /* 달토끼 */
    const on = a.flag('rover'); const RV = r.rov;
    if (!on) { RV.position.set(-1.0, 0, 2.6); RV.rotation.y = .6; r.rEye.emissiveIntensity = 0; r.rHead.rotation.x = .3; r.legs.forEach(l => l.rotation.x = 0); }
    else { if (r.vT === undefined) r.vT = 99; r.vT += dt; const t = r.vT; r.rEye.emissiveIntensity = 1.5; r.rHead.rotation.x = 0;
      if (t < 2) { RV.position.y = Math.abs(Math.sin(t * 8)) * .2; r.rHead.rotation.y = Math.sin(t * 6) * .5; }
      else if (t < 9) { const u = sm(t, 2, 9); const path = [[-1.0, 2.6], [3, -1.5], [8.4, 4.0], [1.8, 6.2], [-1.0, 4.4]]; const seg = u * (path.length - 1), k = Math.min(path.length - 2, Math.floor(seg)), f = seg - k; const A = path[k], B = path[k + 1]; RV.position.set(A[0] + (B[0] - A[0]) * f, Math.abs(Math.sin(t * 10)) * .06, A[1] + (B[1] - A[1]) * f); RV.rotation.y = Math.atan2(-(B[1] - A[1]), B[0] - A[0]); r.legs.forEach((l, i) => l.rotation.z = Math.sin(t * 12 + i * 1.6) * .4); r.crys.visible = t > 4.5; r.claw.rotation.z = t > 3.8 && t < 4.6 ? -.8 : 0;
        if (live && Math.floor(t * 4) !== r.stp) { r.stp = Math.floor(t * 4); a.beep(300 + (r.stp % 2) * 40, .05, 'square', .02); r.dust[r.stp % 6].position.set(RV.position.x, .3, RV.position.z); r.dust[r.stp % 6].material.opacity = .5; } }
      else { RV.position.set(-1.0, 0, 4.4); RV.rotation.y = Math.PI; r.legs.forEach(l => l.rotation.z = 0); r.claw.rotation.z = Math.sin(tt * 3) * .2; r.rHead.rotation.y = Math.sin(tt * 1.5) * .3;
        if (!r.gave && !modalOn()) { r.gave = 1; a.give('crystal1', '크리스털 안에 숫자 <b>3</b>이 비쳐요.'); r.crys.visible = false; a.look('🐰 외계인 발자국의 정체!', '<div class="paper" style="line-height:1.8">달토끼가 삐빅삐빅 달려와 하얀 <b>크리스털</b>을 내밀어요!<br>화면에 글씨가 떠요: <i>“어젯밤 건전지가 다 닳을 때까지 크리스털을 찾아다녔어요. 대원들이 지구로 가져가 연구할 수 있게요. 삐빅!”</i><br>아하! 달 표면의 <b>외계인 발자국</b>은 네 다리로 걷는 <b>탐사차 달토끼</b>의 발판 자국이었어요. 가느다란 줄은 끌고 다닌 전깃줄 자국이고요!</div>', 'rover'); } } }
    r.dust.forEach(s => { s.material.opacity = Math.max(0, s.material.opacity - dt * .5); s.position.y += dt * .3; s.scale.setScalar(.6 + (.5 - s.material.opacity) * 3); });
    if (a.flag('capOpen')) { if (r.cT === undefined) r.cT = 9; r.cT += dt; r.capDoor.rotation.y = -1.4 * sm(r.cT, 0, 1); }
  },
};

/* ===================== 방 3: 귀환 캡슐 ===================== */
const room3 = {
  id: 'capsule', name: '귀환 캡슐',
  bounds: { type: 'circle', r: 3.2 },
  start: { x: 0, z: 2.4, yaw: 0 },
  bg: 0x000000, exposure: 1.15, models: [], decoys: ['crew', 'window'],
  sparkY: { engine: 2.0, launch: 2.2, screen: 3.0, crew: 1.8 },
  intro: '🛸 <b>귀환 캡슐</b><br>대원들이 “어서 와!” 하고 반겨요. 크리스털 2개를 꽂고, 엔진에 에너지를 나누어 주면 지구로 출발이에요! 큰 화면에서는 아직도 <b>“삐삐-”</b> 신호가…',
  hints: ['동쪽 <b>엔진 배분판</b>은 나눗셈이에요. 큰 <b>화면</b>에서 신호를 확인해 봐요.', '에너지 24칸을 엔진 4개에 <b>똑같이</b> 나눠요. 발사 조종판은 그림 순서대로 크리스털 숫자를 넣어요(소지품을 눌러 확인).', '24 ÷ 4 = <b>6</b>. 발사 코드: 💎 3, 🔷 8 → <b>38</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(3601);
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    P.add(new THREE.HemisphereLight(0xe8f4ff, 0x404858, .8)); P.add(new THREE.AmbientLight(0x8090b0, .35)); const L = new THREE.PointLight(0xffffff, 10, 10, 1.3); L.position.set(0, 3.6, 0); P.add(L);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.8, 4.4, 32, 1, true, Math.PI + .34, Math.PI * 2 - .68), M(0xeceff1, { r: .5, side: THREE.BackSide, map: c.ctex(512, 256, (g, w, h) => { g.fillStyle = '#eceff1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b0bec5'; g.lineWidth = 3; for (let i = 0; i < 16; i++) { g.strokeRect(i * 32 + 2, 20, 28, h - 40); } }) })); wall.position.y = 2.2; S.add(wall); const top = new THREE.Mesh(new THREE.ConeGeometry(3.4, 2.4, 32, 1, true), M(0xcfd8dc, { r: .5, side: THREE.BackSide })); top.position.y = 5.6; S.add(top);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(3.8, 32), M(0x90a4ae, { r: .6 })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    /* 둥근 창 + 바깥(달·지구) */
    const out = new THREE.Group(); P.add(out); r.out = out; out.add(skySphere(c, spaceSky(c, 3611), 80)); const E = earth(c, 6); E.g.position.set(0, 18, -50); out.add(E.g); r.earth = E; const mn = new THREE.Mesh(new THREE.SphereGeometry(30, 40, 20), M(0xffffff, { r: 1, map: moonTex(c, [6, 3]) })); mn.position.set(0, -31, -6); out.add(mn); r.moon = mn;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, .12, 8, 32), M(0x546e7a, { m: .6 })); ring.position.set(0, 2.6, -3.42); S.add(ring);
    const pnM = M(0xeceff1, { r: .5 }); S.add(at(box(2.5, 1.45, .12, pnM), 0, .72, -3.5)); S.add(at(box(2.5, .8, .12, pnM), 0, 4.1, -3.45)); S.add(at(box(2.5, 2.3, .03, M(0xb3e5fc, { t: true, op: .1, r: .05 })), 0, 2.6, -3.48));
    const wH = new THREE.Group(); wH.position.set(0, 2.6, -3.3); P.add(wH); wH.add(hitBox(c, 2.2, 2.2, .2)); obj('window', wH, [0, -1.6], '둥근 창', 1.8);
    /* 큰 화면(위쪽) */
    r.scrT1 = c.ctex(384, 192, (g, w, h) => { g.fillStyle = '#04121c'; g.fillRect(0, 0, w, h); TXT(g, '수신 신호: 알 수 없음', w / 2, 40, 28, '#80deea'); g.strokeStyle = '#69f0ae'; g.lineWidth = 4; g.beginPath(); for (let x = 0; x < w; x += 4) g.lineTo(x, 120 + Math.sin(x / 9) * (x % 64 < 32 ? 30 : 4)); g.stroke(); });
    r.scrT2 = c.ctex(384, 192, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); TXT(g, '📡 지구에서 온 메시지', w / 2, 30, 26, '#e65100'); for (let i = 0; i < 3; i++) { const x = 80 + i * 112; g.fillStyle = '#ffd7b5'; g.beginPath(); g.arc(x, 96, 30, 0, 7); g.fill(); g.fillStyle = ['#3e2723', '#212121', '#5d4037'][i]; g.beginPath(); g.arc(x, 86, 30, Math.PI, 0); g.fill(); g.fillStyle = '#212121'; g.beginPath(); g.arc(x - 10, 98, 4, 0, 7); g.arc(x + 10, 98, 4, 0, 7); g.fill(); } TXT(g, '“사랑해! 어서 와!”', w / 2, 160, 30, '#c62828'); });
    r.scrM = new THREE.MeshBasicMaterial({ map: r.scrT1 }); const sc = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), r.scrM); sc.position.set(0, 4.3, -3.2); sc.rotation.x = .2; P.add(sc); const scH = new THREE.Group(); scH.position.set(0, 4.3, -3.1); P.add(scH); scH.add(hitBox(c, 2.2, 1.2, .2)); obj('screen', scH, [0, -1.4], '큰 화면', 2.4);
    /* 엔진 배분판(동쪽) */
    const en = new THREE.Group(); en.position.set(2.9, 0, -.4); en.rotation.y = -Math.PI / 2; P.add(en); en.add(at(box(1.8, 1.0, .5, M(0x546e7a, { r: .4 })), 0, .9, 0)); r.bars = []; for (let i = 0; i < 4; i++) { const m = M(0x263238, { e: 0x69f0ae, ei: 0 }); en.add(at(box(.28, .6, .06, M(0x212121)), -.6 + i * .4, 1.0, .26)); const b2 = at(box(.22, .5, .07, m), -.6 + i * .4, 1.0, .27); en.add(b2); r.bars.push([b2, m]); } const enl = label(c, 1.6, .26, '⚡ 엔진 배분판', '#ffffff', '#2e7d32', 26); enl.position.set(0, 1.6, .26); en.add(enl); obj('engine', en, [1.8, -.4], '엔진 배분판', 1.8);
    /* 발사 조종판(앞) */
    const lc = new THREE.Group(); lc.position.set(0, 0, -2.4); P.add(lc); lc.add(at(box(2.4, .9, .7, M(0x37474f, { r: .4 })), 0, .45, 0)); const lpn = put(lc, at(box(2.4, .1, .8, M(0x263238)), 0, .95, .1)); lpn.rotation.x = -.3; const lt = screen(c, 1.2, .4, 240, 80, (g, w, h) => { g.fillStyle = '#04121c'; g.fillRect(0, 0, w, h); g.font = '44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('💎 🔷', w / 2, h / 2); }); lt.position.set(0, 1.03, .1); lt.rotation.x = -1.27; lc.add(lt);
    r.bigBtn = M(0xb71c1c, { e: 0xff1744, ei: .3 }); lc.add(at(cyl(.15, .15, .08, r.bigBtn, 16), .8, 1.04, .25)); lc.add(at(box(.6, .02, .3, M(0x000000, { e: 0x40c4ff, ei: .6 })), -.7, 1.02, .25)); col(0, -2.4, 1.0); obj('launch', lc, [0, -1.2], '발사 조종판', 1.8);
    /* 대원들(조종석) */
    r.crew = []; for (const [x, z, ry] of [[-2.2, -1.2, .9], [-2.4, .6, 1.6]]) { const p = astronaut(c, 0xffffff, .95); p.g.position.set(x, 0, z); p.g.rotation.y = ry; P.add(p.g); r.crew.push(p); const ch = new THREE.Group(); ch.position.set(x - .2, 0, z); S.add(ch); ch.add(at(box(.7, .5, .7, M(0x1565c0, { r: .6 })), 0, .25, 0)); col(x, z, .5); } const crH = new THREE.Group(); crH.position.set(-2.3, 0, -.3); P.add(crH); crH.add(hitBox(c, 1, 1.6, 2.4)); obj('crew', crH, [-1.2, -.3], '대원들', 1.8);
    r.nuri = nuri(c); r.nuri.g.scale.setScalar(.7); r.nuri.g.position.set(2.2, .2, 1.6); P.add(r.nuri.g);
    r.fade = fader(c); P.add(r.fade); r.fade.material.color.setHex(0xffffff); r.conf = confetti(c, 120); r.conf.g.visible = false; P.add(r.conf.g);
    r.flameM = M(0xff6d00, { e: 0xff3d00, ei: 2, t: true, op: .8 }); r.flame = new THREE.Mesh(new THREE.ConeGeometry(2.0, 6, 16), r.flameM); r.flame.rotation.x = Math.PI; r.flame.position.set(0, -4, 0); r.flame.visible = false; out.add(r.flame);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    crew(a) { a.toast('대원들: “꼬마 대원, 잘했어! 엔진이랑 발사 코드만 맞추면 지구로 출발이야!”', 2400); },
    window(a) { a.toast(a.flag('launch') ? '달이 점점 작아지고, 파란 지구가 다가와요!' : '둥근 창밖으로 회색 달 표면과 저 멀리 파란 지구가 보여요.', 2000); },
    screen(a) { if (a.flag('launch')) { a.look('📡 지구에서 온 메시지', '<div class="paper">화면 가득 엄마, 아빠, 동생이 손을 흔들어요. <b>“사랑해! 어서 와!”</b></div>'); return; } a.done('screen'); a.look('📡 큰 화면', '<div class="paper">화면 가득 <b>“삐삐… 삐—”</b> 신호 그래프가 춤을 춰요. 화면 구석에 글씨: <b>“엔진이 켜지면 신호 해독 기능도 켜집니다.”</b></div>', 'signal'); },
    engine(a, sel) {
      if (a.flag('engine')) { a.toast('엔진 4개에 에너지가 똑같이 들어갔어요.', 1400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '⚡ 엔진 에너지 배분판', intro: '<div class="paper">에너지 <b>24칸</b>을 엔진 <b>4개</b>에 <b>똑같이</b> 나누어 넣어야 해요. 엔진 하나에 몇 칸씩 넣을까요?</div><div style="font-size:20px;text-align:center">' + '🟩'.repeat(24) + '</div>', placeholder: '몇 칸?', max: 2, answer: '6', wrong: v => { const s = String(v).trim(); return s === '20' || s === '28' ? '더하거나 빼는 게 아니라 똑같이 나눠요!' : s === '96' ? '곱하는 게 아니라 나누어요. 24 ÷ 4' : s === '4' || s === '8' ? '4묶음으로 나누면 한 묶음에 몇 칸일까요?' : null; },
        ok: '위이잉~ 엔진 4개에 초록불이 똑같이 차올라요! 신호 해독 기능 켜짐!', onSolve: () => { a.setFlag('engine'); a.done('engine'); const r = a.refsOf(2); if (r) { r.scrM.map = r.scrT2; r.scrM.needsUpdate = true; } setTimeout(() => a.look('📡 외계 신호의 정체!', '<div class="paper" style="line-height:1.8">해독된 신호가 화면에 떠요. 화면 가득 <b>엄마, 아빠, 동생</b>이 손을 흔들고 있어요!<br><i>“우리 꼬마 우주인! 기지 전기가 약해서 목소리가 ‘삐삐’ 소리로만 갔구나. 사랑해! 어서 와!”</i><br>‘외계 신호’는 지구의 가족이 보낸 <b>응원 메시지</b>였어요!</div>', 'family'), 1500); } });
    },
    launch(a, sel) {
      if (a.flag('launch')) return; if (sel) { a.wrongItem(); return; }
      if (!a.flag('engine')) { a.toast('엔진에 에너지가 없어요. 먼저 <b>엔진 배분판</b>을 맞춰요.', 2000); return; }
      const n = ['crystal1', 'crystal2'].filter(k => a.has(k)).length;
      a.lock({ type: 'number', title: '🚀 발사 조종판', intro: `<div class="paper" style="text-align:center;font-size:30px">💎 🔷</div><p class="small">화면 그림 순서대로 크리스털의 숫자를 넣어요. 가진 크리스털 ${n}/2 (소지품을 눌러 숫자 확인)</p>`, placeholder: '두 자리', max: 2, answer: '38', wrong: v => (String(v).trim() === '83' ? '화면 그림 순서를 다시 봐요. 💎 다음 🔷!' : String(v).trim() === '11' ? '더하지 말고 차례로 늘어놓아요.' : null),
        ok: '발사 준비 완료! 카운트다운 시작!', onSolve: () => { a.setFlag('launch'); a.done('launch'); const r = a.refsOf(2); if (r) r.lT = 0; } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2);
    r.earth.m.rotation.y += dt * .05; r.nuri.g.position.y = .2 + Math.sin(tt * 2) * .06; r.crew.forEach((p, i) => p.head.rotation.y = Math.sin(tt * .6 + i) * .3);
    if (a.flag('engine')) r.bars.forEach(([b, m], i) => { m.emissiveIntensity = 1 + .3 * Math.sin(tt * 4 + i); b.scale.y = 1; }); else r.bars.forEach(([b, m]) => { m.emissiveIntensity = .05; });
    r.bigBtn.emissiveIntensity = a.flag('engine') ? .6 + Math.max(0, Math.sin(tt * 5)) : .2;
    if (a.flag('launch')) { if (r.lT === undefined) r.lT = 0; r.lT += dt; const t = r.lT;
      const cd = 5 - Math.floor(t); if (t < 5 && cd !== r.cd && live) { r.cd = cd; a.toast(`${cd}…`, 800); a.beep(440, .15, 'square', .05); } if (t >= 5 && !r.go) { r.go = 1; if (live) { a.toast('발사!! 🚀', 1500); a.beep(120, 1.5, 'sawtooth', .07); } }
      const up = Math.max(0, t - 5); const shake = t > 4.5 && t < 9 ? .04 : 0; if (!modalOn()) camApply(r, a, { x: Math.sin(tt * 40) * shake, z: 1.2, yaw: Math.sin(tt * 37) * shake * .5, pitch: .38 }, 0);
      r.out.position.y = -up * up * 1.6; r.moon.scale.setScalar(1); r.flame.visible = t > 5; r.flame.position.set(0, -6 - up * up * 1.6 + up * up * 1.6, 0); r.flameM.opacity = .6 + .3 * Math.sin(tt * 30);
      r.earth.g.position.set(0, 18 - Math.min(14, up * 1.4), -50 + Math.min(34, up * 3.4)); r.earth.g.scale.setScalar(1 + up * .12);
      if (t > 10 && !r.cf) { r.cf = 1; confBurst(r.conf, { x: 0, y: 2.4, z: 0 }, 2, 3); a.toast('대원들: “만세! 지구로 간다!” 누리: “삐빅, 다음 탐사 때 또 만나요!”', 3200); } confStep(r.conf, dt);
      fadeTo(r, sm(t, 13, 14.5)); if (t > 14.8 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); } }
    else camApply(r, a, null);
  },
};

export default {
  id: 'g3-moon-3d', saveVer: 2, title: '달 기지에서 지구로', emoji: '🌕', subtitle: '3학년 · 과학 · 수학', grade: 3, homeUrl: '../../', sparkles: true,
  theme: { gold: '#80deea', night: '#05060f', panel: 'rgba(10,20,40,.92)', box1: '#0d2a44', box2: '#081a2c', line: 'rgba(128,222,234,.45)' },
  story: `<p><b>어린이 달 탐사 캠프</b> 마지막 날! 지구로 돌아가는 날 아침, <b>토끼 기지</b>에 정전이 나고 다른 대원들은 먼저 <b>귀환 캡슐</b>에 탔어요.</p><p>남은 건 나와 도우미 로봇 <b>누리</b>뿐. 그런데 달 표면에는 정체 모를 <b>외계인 발자국</b>이, 무전기에서는 <b>“삐삐-”</b> 외계 신호가 들려요!</p><p><b>관제 돔 ↔ 달 표면 → 귀환 캡슐</b>을 지나 지구로 돌아가요. 물건은 <b>골라서</b> 쓰거나 <b>두 개를 합칠</b> 수 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>쿠구구궁! 캡슐이 달을 박차고 날아올라요. 창밖의 달은 점점 작아지고, 파란 지구가 성큼성큼 다가와요. 🌍</p><p>큰 화면 속 가족이 손을 흔들어요. <i>“지구의 모양, 달의 특징, 고체, 시각, 길이, 나눗셈까지! 우리 꼬마 우주인, 어서 와!”</i> 🚀</p>`,
  titles: ['🏆 최고의 꼬마 우주인', '🚀 캡슐 조종사', '🐰 달토끼의 친구', '🌍 지구 귀환 성공'],
  items: {
    helmet: { n: '우주 헬멧', e: '⛑️', d: '우주복 헬멧이에요.' },
    oxygen: { n: '산소통', e: '🧯', d: '숨을 쉴 수 있게 해 주는 산소통이에요.' },
    suit: { n: '우주복 세트', e: '🧑‍🚀', d: '헬멧과 산소통을 연결했어요. 이제 밖에 나갈 수 있어요!' },
    battery: { n: '건전지', e: '🔋', d: '탐사차에 넣을 수 있는 커다란 건전지예요.' },
    crystal1: { n: '하얀 크리스털', e: '💎', d: '크리스털 안에 숫자 <b>3</b>이 비쳐요.' },
    crystal2: { n: '파란 크리스털', e: '🔷', d: '크리스털 안에 숫자 <b>8</b>이 비쳐요.' },
  },
  combos: [['helmet', 'oxygen', 'suit', '헬멧과 산소통을 연결해 우주복 세트를 완성했어요!']],
  rooms: [room1, room2, room3],
};
