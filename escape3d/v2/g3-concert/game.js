/* 3학년 「소리 마을 음악회」 — 방 3개 (둥근 로비를 중심으로 드나드는 구조)
   둥근 로비(매표소 나눗셈·실 전화기로 무대 문) ↔ 악기 창고(손전등·실 전화기 만들기·실로폰) ↔ 큰 공연장(물컵 들이·큰북 원·지휘자 곰)
   교과: 소리의 성질(떨림, 세기, 높낮이, 전달, 반사), 원(반지름·지름), 나눗셈, 들이(L·mL) */
import { woodTex, wallTex, lampAt } from '../engine/kit.js';

/* ---------- 공통 도우미 ---------- */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
function wallPic(c, x, z, tx, tz, y, w, h, draw, frame = 0x6d4c41) {
  const { THREE, M, box, at, scene } = c; const g = new THREE.Group();
  if (frame !== null) g.add(at(box(w + .12, h + .12, .04, M(frame)), 0, y, 0));
  g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { map: c.ctex(512, Math.round(512 * h / w), draw), r: .9 })), 0, y, .025));
  c.faceTo(g, x, z, tx, tz); scene.add(g); return g;
}
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size, fg); }) }));
// 둥근 방: 원 바닥 + 원통 벽 + 둥근 지붕
function roundRoom(c, { r, h, floor, wall, dome }) {
  const { THREE, scene, M } = c;
  const f = new THREE.Mesh(new THREE.CircleGeometry(r, 56), M(0xffffff, { map: floor, r: .35 })); f.rotation.x = -Math.PI / 2; scene.add(f);
  const wt = wall.clone(); wt.wrapS = THREE.RepeatWrapping; wt.repeat.set(Math.round(2 * Math.PI * r / 3), 1); wt.needsUpdate = true;
  const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 56, 1, true), M(0xffffff, { map: wt, side: THREE.BackSide, r: .8 })); w.position.y = h / 2; scene.add(w);
  const d = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2), M(dome, { side: THREE.BackSide, r: .9 })); d.scale.y = .4; d.position.y = h; scene.add(d);
}
// 아치형 나무문 (손잡이를 당기면 열리는 꾸밈 문)
function archDoor(c, sign, col) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group();
  g.add(at(box(1.6, 2.4, .12, M(0x4e342e)), 0, 1.2, -.03)); const top = at(cyl(.8, .8, .12, M(0x4e342e), 24), 0, 2.4, -.03); top.rotation.x = Math.PI / 2; g.add(top);
  const hinge = new THREE.Group(); hinge.position.set(-.65, 0, .04); hinge.add(at(box(1.3, 2.3, .06, M(col, { r: .6 })), .65, 1.15, 0)); hinge.add(at(new c.THREE.Mesh(new c.THREE.SphereGeometry(.05, 8, 6), M(0xffd54f, { m: .9, r: .3 })), 1.15, 1.1, .05)); g.add(hinge);
  g.add(at(label(c, 1.1, .28, sign, '#3e2723', '#ffe082', 30), 0, 2.95, .05));
  return { g, hinge };
}

/* ---------- 방 1 : 둥근 로비 (오가는 중심) ---------- */
const R1 = 5.6, H1 = 5.0;
const room1 = {
  id: 'lobby', name: '둥근 로비', bounds: { type: 'circle', r: R1 }, start: { x: 0, z: 3.9, yaw: 0 }, backStart: { x: 0, z: .9, yaw: 0 }, bg: 0x1a1020, exposure: 1.1,
  models: ['reception', 'showcase'],
  decoys: ['souvenir'], sparkY: { poster: 2.5, booth: 1.9, stagedoor: 3.4, storage: 3.3 },
  intro: '🎻 <b>둥근 로비</b><br>음악회 한 시간 전! 무대 문이 잠기고 지휘봉도 사라졌대요. 벽에 이상한 쪽지가 붙어 있어요. “찾~아~봐~ 봐~ 봐~”',
  hints: ['공연 포스터를 읽고 <b>매표소</b> 문제를 풀어요. 깜깜한 악기 창고에서 쓸 물건이 나와요. 창고는 오른쪽 문이에요.', '창고에서 만든 <b>실 전화기</b>를 골라 무대 문에 대 보세요. 문 너머에서 누군가 문제를 내요.', '매표소: 48 ÷ 6 = <b>8</b>. 무대 문 낱말: <b>반사</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    const marble = ctex(512, 512, (g, w, h) => { g.fillStyle = '#efe6d8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(150,120,90,${rnd(.05, .15)})`; g.lineWidth = rnd(1, 3); g.beginPath(); g.moveTo(rnd(0, w), rnd(0, h)); g.bezierCurveTo(rnd(0, w), rnd(0, h), rnd(0, w), rnd(0, h), rnd(0, w), rnd(0, h)); g.stroke(); } [230, 170, 110].forEach((rr, i) => { g.strokeStyle = ['#b71c1c', '#c9953e', '#b71c1c'][i]; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, h / 2, rr, 0, 7); g.stroke(); }); TXT(g, '♪', w / 2, h / 2, 120, '#c9953e'); });
    const wall = ctex(512, 512, (g, w, h) => { g.fillStyle = '#5b1f3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9953e'; g.fillRect(0, h * .82, w, 10); g.fillRect(0, h * .1, w, 6); g.fillStyle = '#7b2d4f'; g.fillRect(w * .42, h * .12, w * .16, h * .7); g.fillStyle = '#c9953e55'; TXT(g, '♫', w / 2, h * .45, 80, '#c9953e88'); });
    roundRoom(c, { r: R1, h: H1, floor: marble, wall, dome: 0x2a1530 });
    scene.add(new THREE.HemisphereLight(0xffe8d0, 0x3a1a2a, .8)); scene.add(new THREE.AmbientLight(0x5a3040, .3));
    // 샹들리에
    const ch = new THREE.Group(); ch.add(at(cyl(.02, .02, 1.2, M(0xc9953e, { m: .8 }), 6), 0, .6, 0)); ch.add(at(new THREE.Mesh(new THREE.TorusGeometry(.7, .04, 8, 30), M(0xc9953e, { m: .9, r: .3 })), 0, 0, 0)); ch.children[1].rotation.x = Math.PI / 2;
    for (let i = 0; i < 10; i++) { const t = i / 10 * Math.PI * 2; ch.add(at(sph(.07, M(0xfff8e1, { e: 0xffe082, ei: 2 }), 8), Math.cos(t) * .7, .08, Math.sin(t) * .7)); }
    ch.position.set(0, H1 - 1.2, 0); scene.add(ch); const L = new THREE.PointLight(0xffe0b0, 14, 12, 1.6); L.position.set(0, H1 - 1.5, 0); scene.add(L);
    // 출입문 (밖에서 잠김)
    const ent = archDoor(c, '출입문', 0x6d4c41); faceTo(ent.g, 0, R1 - .12, 0, 0); scene.add(ent.g); obj('entrance', ent.g, [0, R1 - 1.2], '출입문');
    // 무대 문 (큰 양쪽 문 + 소리 구멍)
    const sd = new THREE.Group(); sd.add(at(box(3.0, 3.5, .14, M(0xc9953e, { m: .6, r: .35 })), 0, 1.75, -.05));
    const leaves = []; for (const s of [-1, 1]) { const hg = new THREE.Group(); hg.position.set(s * 1.35, 0, .05); hg.add(at(box(1.33, 3.2, .08, M(0xb71c1c, { r: .7 })), -s * .665, 1.6, 0)); hg.add(at(box(.06, .5, .06, M(0xffd54f, { m: .9 })), -s * 1.2, 1.5, .06)); sd.add(hg); leaves.push(hg); }
    const horn = at(cyl(.04, .14, .25, M(0xffd54f, { m: .9, r: .25 }), 14), .9, 1.35, .2); horn.rotation.x = Math.PI / 2; sd.add(horn);
    sd.add(at(label(c, 1.6, .34, '🎼 무대', '#3e2723', '#ffe082', 34), 0, 3.75, .05));
    faceTo(sd, 0, -R1 + .4, 0, 0); scene.add(sd); obj('stagedoor', sd, [0, -R1 + 1.7], '무대 문', 1.8);
    // 악기 창고 문 (오른쪽)
    const sto = archDoor(c, '악기 창고', 0x8d6e63); faceTo(sto.g, R1 - .12, .4, 0, .4); scene.add(sto.g); obj('storage', sto.g, [R1 - 1.3, .4], '악기 창고 문');
    // 공연 포스터 (왼쪽 벽)
    const ps = wallPic(c, -R1 + .1, -.6, 0, -.6, 1.9, 1.3, 1.7, (g, w, h) => { g.fillStyle = '#1a237e'; g.fillRect(0, 0, w, h); TXT(g, '소리 마을 음악회', w / 2, 60, 46, '#ffe082'); TXT(g, '🐻 지휘: 곰 선생님', w / 2, 140, 30, '#fff'); ['1. 실로폰 독주', '2. 물컵 연주', '3. 큰북 합주'].forEach((s, i) => TXT(g, s, w / 2, 240 + i * 60, 32, '#fff')); TXT(g, '찾~아~봐~ 봐~ 봐~', w / 2, h - 60, 30, '#ff8a80'); }, 0xc9953e);
    obj('poster', ps, [-R1 + 1.4, -.6], '공연 포스터');
    // 매표소
    let rc = MD('reception'); if (!rc) { rc = new THREE.Group(); rc.add(at(box(1.6, 1.05, .6, M(0x6d4c41)), 0, .52, 0)); rc.add(at(box(1.6, .06, .7, M(0xc9953e, { m: .6 })), 0, 1.08, 0)); }
    rc.add(at(label(c, 1.0, .26, '🎫 매표소', '#b71c1c', '#fff', 34), 0, 1.55, .1));
    faceTo(rc, -3.4, 3.4, 0, 0); scene.add(rc); obj('booth', rc, [-2.4, 2.4], '매표소'); col(-3.4, 3.4, .75);
    // 기념품 진열장 (헛다리)
    let sc = MD('showcase'); if (!sc) { sc = new THREE.Group(); sc.add(at(box(1.1, 1.5, .5, M(0xd7ccc8, { t: true, op: .6 })), 0, .75, 0)); }
    faceTo(sc, 3.6, 3.4, 0, 0); scene.add(sc); obj('souvenir', sc, [2.6, 2.4], '기념품 진열장', 1.5); col(3.6, 3.4, .6);
    // 화분 (꾸밈)
    for (const [x, z] of [[-3.8, -3.6], [3.8, -3.6]]) { const p = new THREE.Group(); p.add(at(cyl(.3, .22, .5, M(0xc9953e, { m: .4 }), 16), 0, .25, 0)); p.add(at(sph(.45, M(0x2e7d32), 12), 0, .85, 0)); p.position.set(x, 0, z); scene.add(p); col(x, z, .45); }
    return { leaves, sto };
  },
  objects: {
    entrance(a) { a.done('entrance'); a.toast('출입문이 밖에서 잠겼어요. 문틈으로 “메~롱~ 롱~ 롱~” 하는 소리가 메아리쳐요!', 2800); },
    souvenir(a) { a.toast('기념품 진열장에 음표 모양 열쇠고리가 반짝여요. 그냥 기념품이에요.'); },
    poster(a) { a.done('poster'); a.look('🎼 공연 포스터', '<div class="paper"><b>소리 마을 음악회</b> · 지휘 🐻 곰 선생님<br>1. 실로폰 독주 2. 물컵 연주 3. 큰북 합주<br>포스터 아래 낙서: <i>“찾~아~봐~ 봐~ 봐~ — 울림이 ~이 ~이”</i></div>', 'poster'); },
    booth(a) {
      if (a.flag('booth')) return a.toast('매표소 서랍은 비어 있어요.');
      a.lock({ type: 'number', title: '🎫 매표소', intro: '<div class="paper">매표소 메모: “초대권 <b>48장</b>을 <b>6모둠</b>에게 똑같이 나누어 주세요. 한 모둠에 몇 장씩일까요?”</div>', placeholder: '몇 장?', max: 3, answer: '8',
        wrong: v => (String(v).trim() === '42' || String(v).trim() === '54' ? '똑같이 “나누는” 문제예요. 6 × □ = 48을 생각해 봐요.' : String(v).trim() === '6' ? '6은 모둠 수예요!' : null),
        ok: '딸깍! 매표소 서랍이 열렸어요.', onSolve: () => { a.setFlag('booth'); a.give('torch', '깜깜한 악기 창고에서 쓰면 좋겠어요. 소지품에서 고르면 불이 켜져요.'); } });
    },
    storage(a) { a.done('storage'); a.goRoom(1); },
    stagedoor(a, sel) {
      if (a.flag('stagedoor')) return a.goRoom(2);
      if (sel !== 'phone') return a.toast(a.has('phone') ? '☎️ 실 전화기를 골라 문의 소리 구멍에 대 봐요!' : '무대 문이 잠겼어요. 문 너머에서 웅얼웅얼 소리가 나는데 너무 작아서 안 들려요. 금색 <b>소리 구멍</b>이 있어요.', 2600);
      a.lock({ type: 'text', title: '☎️ 문 너머의 목소리', intro: '<div class="paper">실 전화기를 대니 또렷하게 들려요.<br><i>“누~구~야~ 야~ 야~? 나는 메아리 <b>울림이</b>! 아무도 나를 음악회에 안 불러 줬어… 그래서 문을 잠갔지~ 지~ 지~<br>문제! 소리가 단단한 벽에 부딪혀 <b>되돌아오는</b> 성질을 소리의 ‘○○’라고 해. 나 같은 메아리도 그래서 생기지~”</i></div>', placeholder: '두 글자', max: 4, answer: ['반사'],
        wrong: v => (String(v).trim() === '메아리' ? '메아리는 울림이 이름이에요! 소리가 되돌아오는 “성질”의 이름은 두 글자예요.' : String(v).trim() === '흡수' ? '흡수는 소리를 빨아들이는 거예요. 되돌아오는 건?' : null),
        ok: '“딩동~ 동~ 동~ 맞았어!” 무대 문이 스르르 열려요.', onSolve: () => { a.setFlag('stagedoor'); setTimeout(() => a.goRoom(2), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); if (a.flag('stagedoor')) { r.leaves[0].rotation.y = Math.max(-1.4, r.leaves[0].rotation.y - dt); r.leaves[1].rotation.y = Math.min(1.4, r.leaves[1].rotation.y + dt); } },
};

/* ---------- 방 2 : 악기 창고 (어둡고 낮은 방) ---------- */
const HW2 = 3.6, HD2 = 3.2, H2 = 2.6;
const BARS = [['r', '빨강', '🟥', 30, 0xe53935], ['y', '노랑', '🟨', 18, 0xfdd835], ['g', '초록', '🟩', 24, 0x43a047], ['b', '파랑', '🟦', 12, 0x1e88e5]];
const room2 = {
  id: 'storage', name: '악기 창고', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: -HW2 + 1.2, z: 0, yaw: -Math.PI / 2 }, bg: 0x0d0a08, exposure: .9,
  models: ['shelf', 'crates', 'radio'],
  decoys: ['radio'], sparkY: { xylo: 1.4, crates: 1.4, shelf: 2.0 },
  intro: '📦 <b>악기 창고</b><br>천장이 낮고 깜깜해요. 먼지 쌓인 악기들 사이 어딘가에 울림이가 숨긴 물건이 있을 거예요.',
  hints: ['🔦 손전등을 골라 놓으면 불이 켜져요. 그대로 <b>어두운 선반 구석</b>을 눌러 비춰요. 악기 상자도 열어 보세요.', '종이컵과 실타래를 소지품에서 차례로 눌러 <b>합쳐요</b>. 실로폰은 긴 막대(낮은 소리)부터 짧은 막대(높은 소리) 차례예요.', '실로폰: <b>빨강(30) → 초록(24) → 노랑(18) → 파랑(12)</b>. 지휘봉을 얻고, 실 전화기는 로비 무대 문에 써요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: woodTex(ctex, rnd, 18), wall: wallTex(ctex, rnd, '#4e3b2e', '#2e221a', '#3e2723'), ceil: 0x1a120c });
    scene.add(new THREE.HemisphereLight(0xb09070, 0x2a1c12, .9)); scene.add(new THREE.AmbientLight(0x4a3a2e, .5));
    const bulb = at(sph(.08, M(0xfff3c4, { e: 0xffcc80, ei: 2 }), 8), -.5, H2 - .35, .3); scene.add(bulb); scene.add(at(cyl(.005, .005, .3, M(0x222222), 4), -.5, H2 - .15, .3)); const L = new THREE.PointLight(0xffc68a, 9, 8, 1.5); L.position.set(-.5, H2 - .45, .3); scene.add(L);
    // 로비로 나가는 문
    const bd = archDoor(c, '◀ 로비', 0x8d6e63); faceTo(bd.g, -HW2 + .1, 0, 0, 0); scene.add(bd.g); bd.g.scale.setScalar(.85); obj('back', bd.g, [-HW2 + 1.1, 0], '로비로 나가기');
    // 어두운 선반 (구석)
    let sf = MD('shelf'); if (!sf) { sf = new THREE.Group(); sf.add(at(box(1.4, 1.8, .45, M(0x3e2723)), 0, .9, 0)); for (let i = 0; i < 3; i++) sf.add(at(box(1.3, .04, .4, M(0x5d4037)), 0, .4 + i * .55, 0)); }
    const cups = new THREE.Group(); for (const x of [-.15, .15]) cups.add(at(cyl(.06, .045, .12, M(0xffffff), 12), x, 1.0, .05)); sf.add(cups);
    faceTo(sf, HW2 - .3, -2.2, 0, -2.2); scene.add(sf); obj('shelf', sf, [HW2 - 1.5, -2.2], '어두운 선반 구석'); col(HW2 - .3, -2.5, .4); col(HW2 - .3, -1.9, .4);
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .6, depthWrite: false })); shade.rotation.x = -Math.PI / 2; shade.position.set(HW2 - 1.0, .01, -2.2); scene.add(shade);
    // 악기 상자 (실타래)
    let cr = MD('crates'); if (!cr) { cr = new THREE.Group(); cr.add(at(box(.9, .6, .7, M(0x6d4c41)), 0, .3, 0)); cr.add(at(box(.7, .5, .6, M(0x795548)), .05, .85, 0)); }
    faceTo(cr, 2.8, 2.3, 0, 0); scene.add(cr); obj('crates', cr, [1.8, 1.6], '악기 상자'); col(2.8, 2.3, .6);
    // 실로폰 (탁자 위, 막대 길이가 달라요)
    const xy = new THREE.Group(); xy.add(at(box(1.5, .7, .75, M(0x5d4037)), 0, .35, 0)); xy.add(at(box(1.3, .06, .6, M(0x8d6e63)), 0, .73, 0));
    BARS.forEach(([, , , len, cl], i) => xy.add(at(box(.14, .035, len / 40, M(cl, { r: .4 })), -.45 + i * .3, .78, 0)));
    faceTo(xy, .2, -HD2 + .7, .2, 0); scene.add(xy); obj('xylo', xy, [.2, -HD2 + 2.0], '실로폰'); col(-.2, -HD2 + .7, .45); col(.6, -HD2 + .7, .45);
    // 꾸밈 악기 (첼로 케이스, 보면대)
    const cello = new THREE.Group(); const cb = at(sph(.35, M(0x4e342e), 14), 0, .55, 0); cb.scale.set(1, 1.5, .5); cello.add(cb); cello.add(at(box(.08, .9, .08, M(0x3e2723)), 0, 1.4, 0)); faceTo(cello, -2.9, -2.5, 0, 0); scene.add(cello); col(-2.9, -2.5, .4);
    for (const [x, z] of [[-1.6, 2.4], [-.9, 2.5]]) { const st = new THREE.Group(); st.add(at(cyl(.015, .015, 1.1, M(0x424242, { m: .7 }), 6), 0, .55, 0)); st.add(at(box(.4, .3, .02, M(0x424242, { m: .7 })), 0, 1.15, 0)); st.children[1].rotation.x = -.3; faceTo(st, x, z, 0, 0); scene.add(st); }
    // 고장 난 라디오 (헛다리)
    let rd = MD('radio'); if (!rd) { rd = new THREE.Group(); rd.add(at(box(.5, .3, .22, M(0x6d4c41)), 0, .9, 0)); rd.add(at(box(.9, .75, .5, M(0x4e342e)), 0, .375, 0)); }
    faceTo(rd, -2.8, 2.4, 0, 0); scene.add(rd); obj('radio', rd, [-2.0, 1.4], '라디오', 1.5); col(-2.8, 2.4, .45);
    return { cups };
  },
  objects: {
    back(a) { a.goRoom(0); },
    radio(a) { a.toast('지지직… 고장 난 라디오예요. 소리가 나지 않아요.'); },
    shelf(a, sel) {
      if (a.flag('shelf')) return a.toast('선반 구석은 이제 텅 비었어요.');
      if (sel !== 'torch') return a.toast('구석이 너무 깜깜해서 아무것도 안 보여요. 불빛이 있으면 좋겠어요.', 2200);
      a.setFlag('shelf'); a.look('🔦 선반 구석', '<div class="paper">손전등으로 비추니 <b>종이컵 두 개</b>와 쪽지가 보여요.<br><i>“실만 있으면 멀리서도 소리를 들을 수 있지~ 지~ 지~ 실은 악기 상자 속에~ — 울림이”</i></div>', 'shelf'); setTimeout(() => a.give('cups', '바닥에 작은 구멍이 뚫려 있어요.'), 400);
    },
    crates(a) {
      if (a.flag('crates')) return a.toast('악기 상자에는 낡은 악보만 남았어요.');
      a.setFlag('crates'); a.toast('먼지를 털고 상자를 여니 긴 실타래가 나왔어요!', 2000); setTimeout(() => a.give('string', '길고 튼튼한 실이에요.'), 500);
    },
    xylo(a) {
      if (a.flag('xylo')) return a.toast('실로폰 상자 안은 비었어요. 도레미파~♪');
      a.lock({ type: 'order', title: '🎵 실로폰 상자', intro: `<div class="paper">실로폰 막대 길이를 재었어요: ${BARS.map(([, n, e, l]) => `${e} ${n} <b>${l}cm</b>`).join(' · ')}<br>상자 뚜껑: <i>“<b>낮은 소리에서 높은 소리로</b> 올라가는 계단 노래를 치면 열려~ 려~ 려~”</i></div>`,
        items: BARS.map(([k, n, e]) => ({ k, n, e })), order: ['r', 'g', 'y', 'b'],
        ok: '도~레~미~파~♪ 실로폰 상자가 열렸어요!', onSolve: () => { a.setFlag('xylo'); a.give('baton', '곰 선생님의 지휘봉! 울림이가 여기 숨겨 놨군요.'); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); r.cups.visible = !a.flag('shelf'); },
};

/* ---------- 방 3 : 큰 공연장 (아주 넓고 높은 방) ---------- */
const HW3 = 6.0, HD3 = 6.0, H3 = 7.0, SH = .8, SZ = -2.4;   // 무대 높이·무대 앞 가장자리
const room3 = {
  id: 'hall', name: '큰 공연장', bounds: { type: 'rect', hw: HW3, hd: HD3 }, start: { x: 0, z: HD3 - 1.2, yaw: 0 }, bg: 0x120810, exposure: 1.15,
  models: ['theaterseats', 'beakerbench', 'teddy', 'spotlight'],
  decoys: ['seats'], sparkY: { water: 2.1, drum: 2.2, bear: 2.7 },
  intro: '🎭 <b>큰 공연장</b><br>천장이 아주 높은 공연장이에요! 무대 위에서 지휘자 곰 선생님이 발을 동동 구르고 있어요.',
  hints: ['무대 왼쪽 <b>물컵 테이블</b>과 오른쪽 <b>큰북</b>을 살펴보세요. 1L = 1000mL예요.', '작은북은 컴퍼스를 15cm 벌려 그린 원, 큰북 지름은 작은북 지름의 2배예요. 둘 다 준비되면 <b>지휘봉</b>을 골라 곰 선생님께 써요.', '물컵: 1L 300mL → 1300mL, 2050mL → 2L 50mL, 3L 800mL → 3800mL. 큰북 지름 60cm → <b>6 · 0</b>. 곰 선생님 문제: 큰 소리 → 떨려요 → 가장 짧은 막대 → 반사.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    const carpet = ctex(256, 256, (g, w) => { g.fillStyle = '#6a1b2a'; g.fillRect(0, 0, w, w); g.strokeStyle = '#8e2a3c'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(rnd(0, w), rnd(0, w), rnd(10, 30), 0, 7); g.stroke(); } }, [6, 6]);
    c.rectRoom({ hw: HW3, hd: HD3, h: H3, floor: carpet, wall: wallTex(ctex, rnd, '#3a1626', '#1e0a14', '#c9953e'), ceil: 0x140a10 });
    scene.add(new THREE.HemisphereLight(0xffd8c0, 0x200810, .75)); scene.add(new THREE.AmbientLight(0x402030, .4));
    // 무대 (높은 단) + 계단
    scene.add(at(box(HW3 * 2, SH, HD3 + SZ, M(0x5d3a24, { r: .6 })), 0, SH / 2, (SZ - HD3) / 2));
    scene.add(at(box(HW3 * 2, .06, .12, M(0xc9953e, { m: .7 })), 0, SH, SZ));
    for (let i = 0; i < 3; i++) scene.add(at(box(1.6, SH * (i + 1) / 3, .3, M(0x6d4c41)), 0, SH * (i + 1) / 6, SZ + .9 - i * .3));
    for (let x = -HW3 + .5; x <= HW3 - .5; x += 1.0) if (Math.abs(x) > .9) col(x, SZ - .1, .5);
    col(-.45, SZ + .7, .4); col(.45, SZ + .7, .4);
    // 무대 막 (닫힘)
    const curtain = []; for (const s of [-1, 1]) { const g = new THREE.Group(); for (let i = 0; i < 10; i++) g.add(at(box(.6, H3 - 1.6, .12, M(i % 2 ? 0xb71c1c : 0x9a1010, { r: .8 })), s * (.3 + i * .58), SH + (H3 - 1.6) / 2, 0)); g.position.set(0, 0, -HD3 + 1.5); scene.add(g); curtain.push(g); }
    scene.add(at(box(HW3 * 2, .8, .3, M(0x9a1010)), 0, H3 - .6, -HD3 + 1.45));
    // 막 뒤 울림이 (마지막에 보여요)
    const echo = new THREE.Group(); const eb = at(sph(.5, M(0xb3e5fc, { e: 0x81d4fa, ei: .8, t: true, op: .85 }), 18), 0, SH + 1.4, 0); echo.add(eb); for (const x of [-.17, .17]) echo.add(at(sph(.07, M(0x1a237e), 8), x, SH + 1.5, .45)); for (let i = 0; i < 3; i++) { const ring = at(new THREE.Mesh(new THREE.TorusGeometry(.7 + i * .35, .025, 6, 40), M(0x81d4fa, { e: 0x81d4fa, ei: 1, t: true, op: .6 })), 0, SH + 1.4, 0); echo.add(ring); }
    echo.position.set(0, 0, -HD3 + .8); echo.visible = false; scene.add(echo);
    // 무대 조명
    for (const x of [-3.5, 0, 3.5]) { let sp = MD('spotlight'); if (!sp) { sp = new THREE.Group(); sp.add(at(cyl(.15, .22, .4, M(0x212121), 12), 0, 0, 0)); } sp.position.set(x, H3 - .4, 1.5); scene.add(sp); const S = new THREE.SpotLight(0xfff0d0, 40, 14, .45, .5, 1.2); S.position.set(x, H3 - .5, 1.5); S.target.position.set(x * .6, SH, -3.2); scene.add(S); scene.add(S.target); }
    // 물컵 테이블 (무대 왼쪽)
    let wt = MD('beakerbench'); if (!wt) { wt = new THREE.Group(); wt.add(at(box(1.4, .8, .6, M(0x8d6e63)), 0, .4, 0)); }
    const glasses = new THREE.Group(); [.3, .55, .8].forEach((f, i) => { glasses.add(at(cyl(.09, .08, .26, M(0xe3f2fd, { t: true, op: .35, r: .05 }), 14), -.35 + i * .35, .93, .15)); glasses.add(at(cyl(.08, .075, .24 * f, M(0x4fc3f7, { t: true, op: .7 }), 14), -.35 + i * .35, .81 + .12 * f, .15)); }); wt.add(glasses);
    faceTo(wt, -3.4, -3.3, -3.4, 0); wt.position.y = SH; scene.add(wt); obj('water', wt, [-3.4, -1.3], '물컵 테이블');
    // 큰북 + 작은북 + 컴퍼스 (무대 오른쪽)
    const dr = new THREE.Group(); const big = at(cyl(.6, .6, .5, M(0xc62828, { r: .5 }), 28), 0, .55, 0); big.rotation.x = Math.PI / 2; dr.add(big); const skin = at(cyl(.58, .58, .02, M(0xfff8e1), 28), 0, .55, .26); skin.rotation.x = Math.PI / 2; dr.add(skin);
    dr.add(at(box(.08, .3, .5, M(0x5d4037)), -.45, .15, 0)); dr.add(at(box(.08, .3, .5, M(0x5d4037)), .45, .15, 0));
    const small = at(cyl(.15, .15, .18, M(0x1565c0), 20), .95, .55, .2); dr.add(small); dr.add(at(cyl(.14, .14, .01, M(0xfff8e1), 20), .95, .645, .2));
    const comp = new THREE.Group(); for (const s of [-1, 1]) { const leg = at(box(.015, .2, .015, M(0x9e9e9e, { m: .8 })), s * .05, .1, 0); leg.rotation.z = s * .4; comp.add(leg); } comp.position.set(1.0, .65, .55); comp.rotation.x = -Math.PI / 2; dr.add(comp);
    faceTo(dr, 3.2, -3.3, 3.2, 0); dr.position.y = SH; scene.add(dr); obj('drum', dr, [3.2, -1.3], '큰북');
    // 지휘대 + 지휘자 곰
    let bear = MD('teddy'); if (!bear) { bear = new THREE.Group(); bear.add(at(sph(.3, M(0x8d6e63), 14), 0, .35, 0)); bear.add(at(sph(.22, M(0x8d6e63), 14), 0, .82, 0)); for (const x of [-.14, .14]) bear.add(at(sph(.07, M(0x8d6e63), 8), x, 1.0, 0)); bear.add(at(box(.18, .02, .1, M(0x212121)), 0, .62, .25)); }
    const pod = new THREE.Group(); pod.add(at(cyl(.45, .5, .25, M(0x3e2723), 20), 0, .125, 0)); bear.position.y = .25; pod.add(bear);
    faceTo(pod, 0, -3.6, 0, 3); pod.position.y = SH; scene.add(pod); obj('bear', pod, [1.35, -1.15], '지휘자 곰 선생님', 2.0);
    // 관객석 (헛다리)
    const seatsG = new THREE.Group(); for (const [x, z] of [[-3.2, 1.2], [3.2, 1.2], [-3.2, 2.7], [3.2, 2.7]]) { let st = MD('theaterseats'); if (!st) { st = new THREE.Group(); st.add(at(box(3.0, .5, .6, M(0xc62828)), 0, .25, 0)); st.add(at(box(3.0, .6, .1, M(0xb71c1c)), 0, .7, -.28)); } faceTo(st, x, z, x, -HD3); seatsG.add(st); for (const dx of [-1.1, 0, 1.1]) col(x + dx, z, .45); }
    scene.add(seatsG); obj('seats', seatsG, [-1.1, 2.0], '관객석', 1.5);
    // 로비로 나가는 문 (뒤쪽)
    const bd = archDoor(c, '◀ 로비', 0xb71c1c); faceTo(bd.g, 0, HD3 - .1, 0, 0); scene.add(bd.g); obj('back', bd.g, [0, HD3 - 1.0], '로비로 나가기');
    return { curtain, echo, glasses, skin, bear };
  },
  objects: {
    back(a) { a.goRoom(0); },
    seats(a) { a.toast('푹신한 관객석이에요. 곧 마을 사람들이 가득 앉을 거예요!'); },
    water(a) {
      if (a.flag('water')) return a.toast('물컵이 가지런히 놓였어요. 물컵 연주 준비 끝!');
      a.lock({ type: 'match', title: '🥛 물컵 연주 준비', intro: '<div class="paper">곰 선생님: “물병에 적힌 양과 <b>같은 양</b>이 적힌 물컵을 짝지어 주렴. <b>1L = 1000mL</b>란다.”</div>', left: ['🍶 물병 가: 1L 300mL', '🍶 물병 나: 2050mL', '🍶 물병 다: 3L 800mL'], right: ['3800mL', '1300mL', '2L 50mL'], answer: [1, 2, 0],
        ok: '찰랑찰랑! 물컵 연주 준비가 끝났어요.', onSolve: () => a.setFlag('water') });
    },
    drum(a) {
      if (a.flag('drum')) return a.toast('둥! 큰북 가죽이 팽팽하게 맞춰졌어요.');
      const d = [...'0123456789'];
      a.lock({ type: 'dial', title: '🥁 큰북 가죽 맞추기', intro: '<div class="paper">작은북 가죽은 컴퍼스를 <b>15cm</b> 벌려 그린 원이에요.<br>큰북 가죽 원의 <b>지름</b>은 작은북 지름의 <b>2배</b>예요. 큰북 지름은 몇 cm일까요?</div>', wheels: [d, d], answer: ['6', '0'],
        ok: '둥~! 큰북 가죽이 꼭 맞아요.', onSolve: () => a.setFlag('drum') });
    },
    bear(a, sel) {
      if (a.flag('exit')) return;
      if (!a.flag('water') || !a.flag('drum')) return a.toast(`곰 선생님: “아이고, 공연 준비가 덜 됐어! ${a.flag('water') ? '' : '물컵 연주 준비, '}${a.flag('drum') ? '' : '큰북 가죽 맞추기, '}그리고 내 지휘봉도 없어졌단다.”`, 3000);
      if (!a.flag('baton')) { if (sel !== 'baton') return a.toast(a.has('baton') ? '🪄 지휘봉을 골라 곰 선생님께 써요!' : '곰 선생님: “준비는 다 됐는데… 내 지휘봉이 어디 갔지?”', 2400); a.take('baton'); a.setFlag('baton'); }
      a.lock({ type: 'quiz', title: '🐻 곰 선생님의 마지막 점검', intro: '<div class="paper">“지휘봉을 찾아 줬구나! 그런데 누가 숨겼는지 알겠니? 막을 올리기 전에 소리 박사인지 점검해 볼까?”</div>',
        qs: [['작은북을 <b>세게</b> 치면 어떤 소리가 날까요?', ['작은 소리', '큰 소리', '낮은 소리'], 1], ['소리가 나는 스피커에 손을 살짝 대면 어떤 느낌일까요?', ['떨림이 느껴져요', '차가워요', '아무 느낌이 없어요'], 0], ['실로폰에서 <b>가장 높은</b> 소리를 내는 막대는?', ['가장 긴 막대', '가장 굵은 막대', '가장 짧은 막대'], 2], ['산에서 “야호~” 하면 메아리가 들리는 까닭은?', ['소리가 산에 부딪혀 되돌아와서 (반사)', '소리가 사라져서', '소리가 빛으로 바뀌어서'], 0]],
        ok: '“훌륭해! 막을 올려라~!”', onSolve: () => { a.setFlag('exit'); setTimeout(() => a.look('🎭 막이 오르자…', '<div class="paper">막 뒤에서 하늘색 동그란 요정이 고개를 숙이고 있어요. <i>“미안해~ 해~ 해~ 나도 음악회에 끼고 싶었어…”</i><br>곰 선생님이 웃으며 말해요. <i>“그럼 마지막 곡은 메아리 울림이와 함께 하자꾸나!”</i></div>'), 1300); setTimeout(() => a.win(), 3200); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2);
    r.bear.rotation.z = a.flag('baton') ? Math.sin(tt * 6) * .06 : Math.sin(tt * 3) * .03;
    if (a.flag('exit')) { r.curtain[0].position.x = Math.max(-5, r.curtain[0].position.x - dt * 1.6); r.curtain[1].position.x = Math.min(5, r.curtain[1].position.x + dt * 1.6); r.echo.visible = true; r.echo.children.forEach((o, i) => { if (i >= 3) { const s = 1 + ((tt * .6 + i * .33) % 1) * .8; o.scale.set(s, s, s); } }); r.echo.position.y = Math.sin(tt * 2) * .1; }
    if (a.flag('water')) r.glasses.rotation.y = Math.sin(tt * 2) * .02;
  },
};

export default {
  id: 'g3-concert-3d', title: '소리 마을 음악회', emoji: '🎵', subtitle: '3학년 · 과학 · 수학', grade: 3, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#1a0d18', panel: 'rgba(42,16,34,.9)', box1: '#3a1630', box2: '#260e20', line: 'rgba(255,213,79,.42)' },
  story: `<p>오늘은 일 년에 한 번 열리는 <b>소리 마을 음악회</b>! 꼬마 조율사인 나는 공연 한 시간 전에 공연장에 도착했어요.</p><p>그런데 무대 문은 잠겼고, 지휘자 곰 선생님의 지휘봉은 사라졌고, 벽에는 <i>“찾~아~봐~ 봐~ 봐~”</i>라고 쓴 이상한 쪽지가 붙어 있어요. <b>둥근 로비를 중심으로 악기 창고와 공연장을 오가며</b> 음악회를 열어 주세요!</p><p>찾은 물건은 아래 소지품에 모여요. <b>골라서 쓰거나, 두 개를 차례로 눌러 합칠 수</b> 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>막이 오르고 실로폰, 물컵, 큰북 소리가 공연장을 가득 채워요. 마지막 곡에서는 울림이의 메아리가 <i>“라~ 라~ 라~”</i> 하고 벽마다 되돌아와 노래를 더 풍성하게 만들었어요.</p><p>무대 문을 잠근 범인은 <b>메아리 요정 울림이</b>! 초대받지 못해 서운했던 울림이는 이제 소리 마을 음악회의 단골 손님이 되었대요. 🎶</p>`,
  titles: ['🏆 소리 마을 명지휘자', '🔊 척척 소리 박사', '🎻 꼬마 조율사', '👏 맨 앞줄 관객'],
  items: {
    torch: { n: '손전등', e: '🔦', d: '골라 놓으면 불이 켜져요. 어두운 곳을 비춰 봐요.' },
    cups: { n: '종이컵', e: '🥤', d: '바닥에 작은 구멍이 뚫린 종이컵 두 개예요.' },
    string: { n: '실타래', e: '🧶', d: '길고 튼튼한 실이에요.' },
    phone: { n: '실 전화기', e: '☎️', d: '실을 팽팽하게 당기면 멀리 있는 소리도 들려요. 소리가 실(고체)을 타고 전해져요.' },
    baton: { n: '지휘봉', e: '🪄', d: '지휘자 곰 선생님의 지휘봉이에요.' },
  },
  combos: [['cups', 'string', 'phone', '종이컵 바닥 구멍에 실을 꿰어 실 전화기를 만들었어요! ☎️']],
  rooms: [room1, room2, room3],
};
