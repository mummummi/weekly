/* 1학년 「숲속 동물 학교」 — 방 2개 (복도 ↔ 교실을 오가는 구조)
   나무 학교 복도(발자국·사물함·종·부엉 할아버지·비상 미끄럼틀) ↔ 다람쥐 반 교실(수 비교 책상·도토리 저금통)
   교과: 50까지의 수(10개씩 묶음과 낱개, 뛰어 세기), 수의 크기 비교, 덧셈·뺄셈 */
import { wallTex, woodTex, makeDoor, lantern } from '../engine/kit.js';

/* ---------- 공통 도우미 ---------- */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
// 벽에 거는 그림판: (x,z)에 놓고 (tx,tz)를 보게 해요. 그림은 y 높이에 걸려요.
function wallPic(c, x, z, tx, tz, y, w, h, draw, frame = 0x6d4c41) {
  const { THREE, M, box, at, scene } = c; const g = new THREE.Group();
  if (frame !== null) g.add(at(box(w + .12, h + .12, .04, M(frame)), 0, y, 0));
  const t = c.ctex(512, Math.round(512 * h / w), draw);
  g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { map: t, r: .9 })), 0, y, .025));
  c.faceTo(g, x, z, tx, tz); scene.add(g); return g;
}
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size, fg); }) }));
// 교실 미닫이문
function slideDoor(c, sign, col) {
  const { THREE, M, box, at } = c; const g = new THREE.Group();
  g.add(at(box(1.5, 2.45, .1, M(0x5d4037)), 0, 1.22, -.03));
  const panel = new THREE.Group(); panel.add(at(box(1.25, 2.25, .06, M(col, { r: .6 })), 0, 1.13, .04)); panel.add(at(box(.7, .55, .02, M(0xd6f0ff, { t: true, op: .55, r: .1 })), 0, 1.65, .08)); g.add(panel);
  g.add(at(label(c, 1.0, .26, sign, '#fff8e1', '#4e342e', 30), 0, 2.62, .02));
  return { g, panel };
}
function owlMesh(c) {
  const { THREE, M, sph, cyl, at } = c; const g = new THREE.Group();
  const body = at(sph(.32, M(0x8d6e63)), 0, 0, 0); body.scale.y = 1.15; g.add(body);
  g.add(at(sph(.24, M(0xa1887f)), 0, .42, 0));
  const belly = at(sph(.2, M(0xd7ccc8)), 0, -.02, .2); belly.scale.set(1, 1.2, .5); g.add(belly);
  for (const x of [-.1, .1]) g.add(at(cyl(0, .06, .14, M(0x6d4c41)), x, .66, 0));
  const beak = at(cyl(.03, 0, .08, M(0xffb300)), 0, .38, .24); beak.rotation.x = Math.PI / 2; g.add(beak);
  const eyes = new THREE.Group(); for (const x of [-.09, .09]) { eyes.add(at(sph(.075, M(0xfff8e1)), x, .46, .19)); eyes.add(at(sph(.035, M(0x212121)), x, .46, .25)); }
  eyes.scale.y = .12; eyes.position.y = .05; g.add(eyes); g.userData.eyes = eyes; return g;
}

/* ---------- 방 1 : 나무 학교 복도 (오가는 중심) ---------- */
const HW1 = 2.6, HD1 = 7.5, H1 = 3.4;
const LOCKERS = [24, 26, 28, 30, 32, 34];
const room1 = {
  id: 'hall', name: '나무 학교 복도', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: HD1 - 1.3, yaw: 0 }, backStart: { x: -1.3, z: -.5, yaw: -Math.PI / 2 }, bg: 0x2e2016, exposure: 1.05,
  models: ['shipbell', 'lantern', 'door'],
  decoys: ['shoes'], sparkY: { notice: 2.4, lockers: 2.3, bell: 2.5, owl: 2.6, slide: 1.1, classroom: 2.9 },
  intro: '🌳 <b>나무 학교 복도</b><br>현관문이 저절로 쾅 잠겼어요! 바닥의 🐾 발자국은 누구 것일까요?',
  hints: ['현관 옆 게시판을 읽고, 🐾 발자국을 따라 왼쪽 <b>다람쥐 반</b> 교실 문으로 들어가 보세요.', '사물함은 <b>열쇠</b>와 <b>번호</b>가 둘 다 있어야 열려요. 열쇠는 교실 책상 서랍에, 번호는 교실 <b>도토리 저금통</b>에 있어요. 사물함에서 나온 망치를 골라 종을 쳐요.', '사물함 번호는 10개씩 묶음 2개와 낱개 8개 → <b>28</b>. 망치로 왼쪽 벽 종을 쳐요. 부엉 할아버지 문제: 13개 → 8개 → 강당.'],
  build(c) {
    const { THREE, scene, M, box, cyl, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: woodTex(ctex, rnd, 30), wall: wallTex(ctex, rnd, '#f1f8e9', '#dcedc8', '#8d6e63'), ceil: 0x8d6e63 });
    scene.add(new THREE.HemisphereLight(0xfff8e1, 0x6d4c41, .85)); scene.add(new THREE.AmbientLight(0xf1f8e9, .25));
    for (const z of [5, 1.2, -2.6, -6]) lantern(c, 0, H1 - .25, z, 5);
    // 나무줄기 기둥 (복도가 커다란 나무 속이라는 느낌)
    for (const [x, z] of [[-HW1 + .25, 3.2], [HW1 - .25, -.9], [-HW1 + .25, -3.0], [HW1 - .25, 4.1]]) { scene.add(at(cyl(.28, .36, H1, M(0x6d4c41, { r: .9 }), 10), x, H1 / 2, z)); col(x, z, .35); }
    // 현관문 (잠겨 있음)
    const ent = makeDoor(c, 0, HD1 - .06, 0, 0, false); obj('entrance', ent.d, [0, HD1 - 1.1], '현관문');
    // 게시판
    const nb = wallPic(c, HW1 - .03, 5.6, 0, 5.6, 1.65, 1.3, .9, (g, w, h) => { g.fillStyle = '#c8a46e'; g.fillRect(0, 0, w, h); g.fillStyle = '#fffdf5'; g.fillRect(30, 30, w - 60, h - 60); TXT(g, '📌 오늘의 소식', w / 2, 70, 38, '#5d4037'); TXT(g, '새 친구 토토, 환영해요!', w / 2, 150, 32); TXT(g, '다람쥐 반으로 오세요 🐿️', w / 2, 210, 30, '#2e7d32'); TXT(g, '— 반장 도토리', w - 70, 290, 24, '#795548', 'right'); });
    obj('notice', nb, [HW1 - 1.1, 5.6], '게시판');
    // 발자국 (현관 → 교실 문)
    const paw = ctex(128, 128, (g) => { g.fillStyle = '#4e342e'; g.beginPath(); g.ellipse(64, 80, 26, 22, 0, 0, 7); g.fill(); for (const [x, y] of [[30, 42], [52, 28], [76, 28], [98, 42]]) { g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); } });
    const pawMat = new THREE.MeshBasicMaterial({ map: paw, transparent: true, opacity: .55, depthWrite: false });
    for (let i = 0; i < 9; i++) { const t = i / 8, x = .4 - t * 2.0 + (i % 2 ? .15 : -.15), z = 5.2 - t * 5.6; const p = new THREE.Mesh(new THREE.PlaneGeometry(.22, .22), pawMat); p.rotation.x = -Math.PI / 2; p.rotation.z = Math.atan2(2.0, 5.6); p.position.set(x, .012, z); scene.add(p); }
    // 둥근 창문
    for (const [x, z] of [[HW1 - .03, 2.7], [-HW1 + .03, 1.4]]) { const wg = new THREE.Group(); const fr = at(cyl(.52, .52, .06, M(0x6d4c41), 28), 0, 1.9, -.01); fr.rotation.x = Math.PI / 2; wg.add(fr); wg.add(at(new THREE.Mesh(new THREE.CircleGeometry(.45, 28), new THREE.MeshBasicMaterial({ map: ctex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#b3e5fc'); gr.addColorStop(1, '#c5e1a5'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#66bb6a'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(rnd(0, w), rnd(h * .4, h), rnd(20, 50), rnd(12, 26), rnd(0, 3), 0, 7); g.fill(); } }) })), 0, 1.9, .03)); faceTo(wg, x, z, 0, z); scene.add(wg); }
    // 신발장 (헛다리)
    const sh = new THREE.Group(); sh.add(at(box(1.3, 1.0, .45, M(0xa1887f)), 0, .5, 0)); for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) sh.add(at(box(.22, .1, .3, M([0xef5350, 0x42a5f5, 0xffca28, 0x66bb6a][(r + k) % 4])), -.45 + k * .3, .3 + r * .42, .1));
    faceTo(sh, -HW1 + .3, 5.4, 0, 5.4); scene.add(sh); obj('shoes', sh, [-HW1 + 1.4, 5.4], '신발장', 1.5); col(-HW1 + .3, 5.0, .35); col(-HW1 + .3, 5.8, .35);
    // 다람쥐 반 교실 문 (왼쪽 벽)
    const cd = slideDoor(c, '1-1 다람쥐 반', 0xffcc80); faceTo(cd.g, -HW1 + .05, -.5, 0, -.5); scene.add(cd.g); obj('classroom', cd.g, [-HW1 + 1.2, -.5], '다람쥐 반 교실');
    // 꾸밈 문 (교무실 · 도서실) — 조사하는 곳은 아니에요
    for (const [x, z, t, colr] of [[-HW1 + .05, -4.6, '교무실', 0xbcaaa4], [HW1 - .05, -2.6, '도서실', 0xa5d6a7]]) { const d = slideDoor(c, t, colr); faceTo(d.g, x, z, 0, z); scene.add(d.g); }
    // 사물함 6칸 (오른쪽 벽)
    const lk = new THREE.Group(); const lockDoors = [];
    LOCKERS.forEach((n, i) => {
      const x = -1.25 + i * .5; lk.add(at(box(.48, 1.7, .45, M(0x90caf9, { m: .3, r: .5 })), x, .85, 0));
      const dg = new THREE.Group(); dg.position.set(x - .23, 0, .23); dg.add(at(box(.44, 1.6, .03, M(0x64b5f6, { m: .3, r: .5 })), .22, .85, 0));
      dg.add(at(label(c, .3, .2, String(n), '#fffde7', '#1565c0', 90), .22, 1.35, .02)); const knob = at(cyl(.03, .03, .03, M(0xffd54f, { m: .8 }), 10), .38, .9, .02); knob.rotation.x = Math.PI / 2; dg.add(knob);
      lk.add(dg); lockDoors.push(dg);
    });
    faceTo(lk, HW1 - .28, 1.6, 0, 1.6); scene.add(lk); obj('lockers', lk, [HW1 - 1.4, 1.6], '사물함'); col(HW1 - .3, .8, .45); col(HW1 - .3, 2.4, .45);
    // 학교 종
    let bell = MD('shipbell'), bellPart = null; if (bell) bellPart = byName(bell, 'bell'); else { bell = new THREE.Group(); for (const x of [-.35, .35]) bell.add(at(box(.08, 1.9, .08, M(0x6d4c41)), x, .95, 0)); bell.add(at(box(.86, .1, .1, M(0x6d4c41)), 0, 1.9, 0)); bellPart = new THREE.Group(); bellPart.position.y = 1.85; bellPart.add(at(cyl(.08, .22, .3, M(0xffca28, { m: .8, r: .3 })), 0, -.2, 0)); bell.add(bellPart); }
    faceTo(bell, -HW1 + .4, -2.15, 0, -2.15); scene.add(bell); obj('bell', bell, [-HW1 + 1.4, -2.15], '학교 종'); col(-HW1 + .4, -2.15, .4);
    // 부엉 할아버지 (횃대)
    const perch = new THREE.Group(); perch.add(at(cyl(.07, .09, 1.5, M(0x5d4037), 10), 0, .75, 0)); const br = at(cyl(.05, .05, .9, M(0x5d4037), 8), 0, 1.5, 0); br.rotation.z = Math.PI / 2; perch.add(br);
    const owl = owlMesh(c); owl.position.y = 1.86; perch.add(owl);
    faceTo(perch, -1.3, -6.5, -1.3, 0); scene.add(perch); obj('owl', perch, [-1.0, -5.1], '부엉 할아버지'); col(-1.3, -6.5, .35);
    // 비상 미끄럼틀 (바닥 구멍 + 뚜껑)
    const sl = new THREE.Group(); const ring = at(new THREE.Mesh(new THREE.TorusGeometry(.62, .09, 10, 32), M(0xffb74d)), 0, .06, 0); ring.rotation.x = Math.PI / 2; sl.add(ring);
    const hole = at(new THREE.Mesh(new THREE.CircleGeometry(.6, 32), new THREE.MeshBasicMaterial({ color: 0x1a0f08 })), 0, .015, 0); hole.rotation.x = -Math.PI / 2; sl.add(hole);
    const lid = new THREE.Group(); lid.position.set(0, .09, -.66); lid.add(at(cyl(.66, .66, .07, M(0x8d6e63), 32), 0, 0, .66)); lid.add(at(box(.5, .02, .12, M(0x5d4037)), 0, .04, .66)); sl.add(lid);
    const post = new THREE.Group(); post.add(at(box(.06, 1.2, .06, M(0x5d4037)), 0, .6, 0)); post.add(at(label(c, .8, .34, '🛝 비상 미끄럼틀', '#ff7043', '#fff', 30), 0, 1.25, .04)); post.position.set(-.75, 0, -.5); sl.add(post);
    faceTo(sl, 1.0, -6.4, 1.0, 0); scene.add(sl); obj('slide', sl, [1.0, -5.0], '비상 미끄럼틀'); col(1.0, -6.4, .6);
    return { ent, lockDoors, bellPart, owl, lid };
  },
  objects: {
    entrance(a) { a.done('entrance'); a.look('🚪 현관문', '<div class="paper">문이 밖에서 잠겼어요. 문틈에 쪽지가 끼어 있어요.<br><i>“집에 가고 싶으면 교실로 와 봐! 🐾”</i></div>', 'entrance'); },
    notice(a) { a.done('notice'); a.look('📌 게시판', '<div class="paper"><b>오늘의 소식</b><br>새 친구 <b>토토</b>, 환영해요!<br>다람쥐 반 교실로 오세요 🐿️<br>— 반장 도토리</div>', 'notice'); },
    shoes(a) { a.toast('실내화가 가지런히 놓여 있어요. 친구들 실내화가 모두 그대로예요… 다들 어디 갔지?', 2600); },
    classroom(a) { a.done('classroom'); a.goRoom(1); },
    lockers(a, sel) {
      if (a.flag('lockers')) return a.toast('28번 사물함은 이제 비어 있어요.');
      if (!a.flag('keyIn')) {
        if (sel !== 'key') return a.toast(a.has('key') ? '🔑 열쇠를 골라 놓고 사물함을 눌러요!' : '사물함마다 <b>열쇠 구멍</b>과 <b>번호 단추</b>가 있어요. 열쇠부터 찾아야 해요.', 2400);
        a.take('key'); a.setFlag('keyIn');
      }
      a.lock({ type: 'number', title: '🔐 토토의 사물함', intro: '<div class="paper">열쇠를 꽂았어요! 이제 번호를 눌러요.<br>사물함 번호: 24 · 26 · 28 · 30 · 32 · 34</div>', placeholder: '사물함 번호', max: 3, answer: '28',
        wrong: v => (['208', '82'].includes(String(v).trim()) ? '10개씩 묶음 2개는 20이에요. 20과 8을 합하면?' : String(v).trim() === '18' ? '묶음이 2개예요! 10, 20 하고 세어 봐요.' : null),
        ok: '철컥! 28번 사물함이 열렸어요.', onSolve: () => { a.setFlag('lockers'); a.give('mallet', '사물함 안 쪽지: “종을 치면 누가 깰까? 🐾”'); } });
    },
    bell(a, sel) {
      if (a.flag('bell')) return a.toast('댕~ 종이 아직도 살랑살랑 흔들려요.');
      if (sel !== 'mallet') return a.toast(a.has('mallet') ? '🔨 망치를 골라 놓고 종을 눌러요!' : '커다란 학교 종이에요. 칠 것이 있으면 좋겠어요.', 2200);
      a.take('mallet'); a.setFlag('bell'); a.good(); a.toast('땡! 땡! 땡! 종소리가 복도에 울려 퍼져요… 횃대 위에서 누가 눈을 떴어요!', 3000);
    },
    owl(a) {
      if (a.flag('owl')) return a.toast('부엉 할아버지: “어서 미끄럼틀을 타렴. 다들 기다린단다!”');
      if (!a.flag('bell')) return a.toast('쿨쿨… 부엉 할아버지가 횃대에서 졸고 있어요. 큰 소리가 나면 깨실 것 같아요.', 2400);
      a.lock({ type: 'quiz', title: '🦉 부엉 할아버지의 문제', intro: '<div class="paper">“하암~ 종소리에 깼구나! 네가 오늘 온 토토로구나. 내 문제를 맞히면 <b>비상 미끄럼틀</b>을 열어 주마. 다들… 아, 아니다. 어서 풀어 보렴!”</div>',
        qs: [['도토리 쿠키를 <b>8개</b> 굽고, <b>5개</b>를 더 구웠어요. 쿠키는 모두 몇 개일까요?', ['12개', '13개', '14개'], 1], ['풍선 <b>15개</b> 중에서 <b>7개</b>가 날아갔어요. 남은 풍선은 몇 개일까요?', ['8개', '7개', '9개'], 0], ['운동장에 친구 <b>36</b>명, 강당에 친구 <b>41</b>명이 있어요. 어디에 더 많을까요?', ['운동장', '강당', '똑같아요'], 1]],
        ok: '“부엉! 훌륭하구나!” 할아버지가 날개로 미끄럼틀 뚜껑을 밀어 줬어요.', onSolve: () => { a.setFlag('owl'); setTimeout(() => a.look('🦉 부엉 할아버지', '<div class="paper">“쿠키에, 풍선에, 운동장 친구들까지… 어이쿠, 말이 새 버렸네! 허허.<br>어서 미끄럼틀을 타고 내려가 보렴.”</div>'), 1300); } });
    },
    slide(a) {
      if (a.flag('exit')) return;
      if (!a.flag('owl')) return a.toast('뚜껑에 글씨가 있어요. “비상 미끄럼틀 — 교장 선생님만 열 수 있어요.”', 2400);
      a.setFlag('exit'); a.toast('슝~~~! 빙글빙글 미끄럼틀을 타고 내려가요!', 2000); setTimeout(() => a.win(), 900);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0);
    if (a.flag('lockers')) { const d = r.lockDoors[2]; d.rotation.y = Math.min(1.6, d.rotation.y + dt * 2); }
    const e = r.owl.userData.eyes; if (a.flag('bell') && e.scale.y < 1) e.scale.y = Math.min(1, e.scale.y + dt * 2); r.owl.rotation.z = a.flag('bell') ? 0 : Math.sin(tt * 1.2) * .06;
    if (r.bellPart) r.bellPart.rotation.z = a.flag('bell') && !a.flag('owl') ? Math.sin(tt * 7) * .2 : 0;
    if (a.flag('owl')) r.lid.rotation.x = Math.max(-1.7, r.lid.rotation.x - dt * 1.5);
  },
};

/* ---------- 방 2 : 다람쥐 반 교실 ---------- */
const HW2 = 5.0, HD2 = 4.2, H2 = 3.3;
const DESKS = [['desk1', '🐿️', '도토리', 23, -1.0, -1.5, 0xffcc80], ['desk2', '🐻', '곰곰', 41, 1.6, -1.5, 0x90caf9], ['desk3', '🐰', '깡총', 17, -1.0, 1.5, 0xf8bbd0], ['desk4', '🦔', '따끔', 38, 1.6, 1.5, 0xc5e1a5]];
const room2 = {
  id: 'classroom', name: '다람쥐 반 교실', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: HW2 - 1.3, z: .4, yaw: Math.PI / 2 }, bg: 0xfff8e1, exposure: 1.05,
  models: ['desk', 'shelf', 'rockinghorse', 'pendant'],
  decoys: ['horse', 'photo'], sparkY: { jar: 1.5, desk1: 1.4, desk2: 1.4, desk3: 1.4, desk4: 1.4, board: 2.7 },
  intro: '🐿️ <b>다람쥐 반 교실</b><br>교실도 텅 비었어요. 칠판에 누군가 쪽지를 붙여 놓았어요!',
  hints: ['칠판 쪽지를 읽어요. 그다음 책상마다 세워 둔 <b>이름표 번호</b>를 비교해 봐요.', '네 수 23, 41, 17, 38 중 가장 큰 수를 찾아 그 친구 책상을 조사해요. <b>도토리 저금통</b>도 꼭 세어 보세요.', '가장 큰 수는 <b>41</b>(곰곰). 서랍에서 사물함 열쇠가 나와요. 저금통은 10 + 10 + 8 = <b>28</b>개. 복도로 돌아가 사물함을 열어요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: woodTex(ctex, rnd, 34), wall: wallTex(ctex, rnd, '#fffde7', '#fff3c4', '#a1887f'), ceil: 0xfffdf5 });
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd7b98e, 1.0)); scene.add(new THREE.AmbientLight(0xfff8e1, .3));
    for (const [x, z] of [[-1.5, 0], [2.0, 0]]) { let p = MD('pendant'); if (!p) { p = new THREE.Group(); p.add(at(cyl(.25, .35, .2, M(0xfff59d, { e: 0xffee58, ei: .5 })), 0, 0, 0)); } p.position.set(x, H2 - .9, z); scene.add(p); const L = new THREE.PointLight(0xfff3d6, 6, 7, 2); L.position.set(x, H2 - 1.2, z); scene.add(L); }
    const sun = new THREE.DirectionalLight(0xfff1c1, .6); sun.position.set(2, 4, 6); scene.add(sun);
    // 복도로 나가는 문 (오른쪽 벽)
    const bd = slideDoor(c, '◀ 복도', 0xffcc80); faceTo(bd.g, HW2 - .05, .4, 0, .4); scene.add(bd.g); obj('back', bd.g, [HW2 - 1.1, .4], '복도로 나가기');
    // 칠판 + 쪽지
    const bb = wallPic(c, -HW2 + .04, 0, 0, 0, 1.7, 3.4, 1.3, (g, w, h) => { g.fillStyle = '#2e5e3a'; g.fillRect(0, 0, w, h); TXT(g, '오늘의 수학: 큰 수 찾기', w / 2 - 50, 40, 26, '#fff59d'); TXT(g, '23   41   17   38', w / 2 - 50, 110, 40, '#ffffff'); g.fillStyle = '#fffde7'; g.fillRect(w - 125, 40, 110, 100); TXT(g, '📝🐾', w - 70, 90, 30, '#5d4037'); }, 0x8d6e63);
    bb.add(at(box(3.3, .06, .14, M(0x8d6e63)), 0, 1.0, .07)); obj('board', bb, [-HW2 + 1.4, 0], '칠판');
    // 선생님 책상 + 단체 사진 (헛다리)
    let tdk = MD('desk'); if (!tdk) { tdk = new THREE.Group(); tdk.add(at(box(1.4, .75, .7, M(0x8d6e63)), 0, .375, 0)); }
    faceTo(tdk, -3.5, -2.9, 0, -2.9); scene.add(tdk); col(-3.5, -2.9, .7);
    const ph = new THREE.Group(); ph.add(at(box(.36, .28, .03, M(0xffffff)), 0, .92, 0)); ph.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.3, .22), M(0xffffff, { map: ctex(256, 192, (g, w, h) => { g.fillStyle = '#bbdefb'; g.fillRect(0, 0, w, h); TXT(g, '🐿️🐻🐰🦔🦝', w / 2, h / 2, 44); }) })), 0, .92, .02)); ph.position.set(-3.5, 0, -2.6); ph.rotation.y = Math.PI / 2; scene.add(ph); obj('photo', ph, [-2.2, -2.4], '단체 사진', 1.5);
    // 학생 책상 4개 (이름표에 번호)
    const drawers = {};
    for (const [id, em, nm, n, x, z, cl] of DESKS) {
      const g = new THREE.Group(); g.add(at(box(1.0, .06, .62, M(cl, { r: .6 })), 0, .66, 0)); for (const [lx, lz] of [[-.44, -.26], [.44, -.26], [-.44, .26], [.44, .26]]) g.add(at(box(.05, .64, .05, M(0x9e9e9e, { m: .5 })), lx, .32, lz));
      const dr = at(box(.7, .1, .45, M(0xbcaaa4)), 0, .56, 0); g.add(dr); drawers[id] = dr;
      g.add(at(box(.42, .04, .4, M(cl)), 0, .38, .62)); g.add(at(box(.42, .4, .04, M(cl)), 0, .58, .82)); for (const [lx, lz] of [[-.18, .45], [.18, .45], [-.18, .8], [.18, .8]]) g.add(at(box(.04, .38, .04, M(0x9e9e9e)), lx, .19, lz));
      g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.46, .26), new THREE.MeshBasicMaterial({ map: ctex(256, 144, (gg, w, h) => { gg.fillStyle = '#fffdf5'; gg.fillRect(0, 0, w, h); gg.strokeStyle = '#8d6e63'; gg.lineWidth = 6; gg.strokeRect(3, 3, w - 6, h - 6); TXT(gg, `${em} ${nm}`, w / 2, 45, 34, '#5d4037'); TXT(gg, String(n), w / 2, 105, 56, '#d84315'); }) })), 0, .83, .1));
      faceTo(g, x, z, x + 1, z); scene.add(g); obj(id, g, [x + 1.45, z], `${nm} 책상`, 1.6); col(x, z, .55);
    }
    // 도토리 저금통 (앞쪽 벽 옆)
    const jr = new THREE.Group(); jr.add(at(box(1.1, .7, .55, M(0xa1887f)), 0, .35, 0));
    jr.add(at(cyl(.22, .22, .45, M(0xe3f2fd, { t: true, op: .35, r: .1 }), 20), .25, .93, 0)); jr.add(at(cyl(.24, .24, .05, M(0xc62828), 20), .25, 1.17, 0));
    for (let i = 0; i < 8; i++) jr.add(at(sph(.045, M(0x8d5524), 10), .25 + Math.cos(i * 2.1) * .12, .76 + (i % 3) * .07, Math.sin(i * 2.1) * .12));
    for (const x of [-.32, -.08]) { jr.add(at(sph(.13, M(0xbcaaa4)), x, .82, 0)); jr.add(at(label(c, .14, .1, '10', '#fff8e1', '#4e342e', 80), x, .84, .135)); }
    faceTo(jr, 2.6, -HD2 + .45, 2.6, 0); scene.add(jr); obj('jar', jr, [2.6, -HD2 + 1.6], '도토리 저금통', 1.6); col(2.6, -HD2 + .45, .55);
    // 학급 문고 (꾸밈)
    let bs = MD('shelf'); if (!bs) { bs = new THREE.Group(); bs.add(at(box(1.4, 1.5, .4, M(0x8d6e63)), 0, .75, 0)); for (let i = 0; i < 6; i++) bs.add(at(box(.12, .32, .26, M([0xef5350, 0x42a5f5, 0xffca28, 0x66bb6a, 0xab47bc, 0xff7043][i])), -.45 + i * .17, 1.12, 0)); }
    faceTo(bs, -.2, -HD2 + .3, -.2, 0); scene.add(bs); col(-.6, -HD2 + .35, .35); col(.2, -HD2 + .35, .35);
    // 흔들말 (헛다리)
    let hs = MD('rockinghorse'); if (!hs) { hs = new THREE.Group(); hs.add(at(box(.25, .3, .8, M(0xffb74d)), 0, .55, 0)); hs.add(at(box(.2, .3, .2, M(0xffb74d)), 0, .8, .35)); }
    faceTo(hs, -3.9, 3.1, 0, 0); scene.add(hs); obj('horse', hs, [-2.7, 2.6], '흔들말', 1.5); col(-3.9, 3.1, .45);
    // 창문 (뒤쪽 벽)
    for (const x of [-2.0, 1.0]) wallPic(c, x, HD2 - .03, x, 0, 1.75, 1.6, 1.0, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#81d4fa'); gr.addColorStop(1, '#e1f5fe'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#43a047'; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(i * 85, h, 70 + (i % 3) * 20, 0, 7); g.fill(); } g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); }, 0xffffff);
    return { drawers };
  },
  objects: {
    back(a) { a.goRoom(0); },
    board(a) { a.done('board'); a.look('📝 칠판 쪽지', '<div class="paper">칠판에 수 네 개: <b>23 · 41 · 17 · 38</b><br>그 옆 쪽지:<br><i>“새 친구 토토에게. 이름표 번호가 <b>가장 큰 친구</b>의 책상 서랍을 열어 봐. 🐾”</i><br><small>(누가 쓴 쪽지일까요? 이름 대신 발자국만 그려져 있어요.)</small></div>', 'board'); },
    photo(a) { a.look('🖼️ 단체 사진', '<div class="paper">다람쥐 반 친구들 단체 사진이에요. 🐿️🐻🐰🦔🦝<br>맨 끝 <b>너구리 너굴이</b>만 장난스럽게 혀를 내밀고 있어요.</div>'); },
    horse(a) { a.toast('삐걱삐걱 흔들말이에요. 타고 싶지만 지금은 참아요!'); },
    desk1(a) { a.done('desk1'); a.toast('🐿️ 도토리 책상 (23): 서랍에 연필과 지우개뿐이에요. 23보다 큰 수가 있을까요?', 2600); },
    desk3(a) { a.done('desk3'); a.toast('🐰 깡총 책상 (17): 서랍에 당근 그림 공책뿐이에요. 17보다 큰 수가 있을까요?', 2600); },
    desk4(a) { a.done('desk4'); a.toast('🦔 따끔 책상 (38): 서랍에 밤송이 필통뿐이에요. 38보다 큰 수가 있을까요?', 2600); },
    desk2(a) {
      if (a.flag('desk2')) return a.toast('곰곰이 서랍은 비었어요.');
      a.setFlag('desk2'); a.look('🐻 곰곰 책상 (41)', '<div class="paper">서랍 속에 <b>열쇠</b>와 쪽지가 있어요.<br><i>“가장 큰 수를 찾았구나! 열쇠는 <b>복도 사물함</b> 거야. 사물함 번호는 <b>도토리 저금통</b>이 알려 줄걸? 🐾”</i></div>', 'desk2'); setTimeout(() => a.give('key', '복도 사물함 열쇠예요.'), 400);
    },
    jar(a) { a.done('jar'); a.look('🌰 도토리 저금통', '<div class="paper">주머니 <b>2개</b>에는 도토리가 <b>10개씩</b> 들어 있고, 유리병에는 낱개 도토리가 <b>8개</b> 있어요.<br>뚜껑 쪽지: <i>“토토의 사물함 번호 = 저금통 도토리 수 — 반장 도토리”</i></div>', 'jar'); },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); if (a.flag('desk2')) { const d = r.drawers.desk2; d.position.z = Math.min(.3, d.position.z + dt * .6); } },
};

export default {
  id: 'g1-forest-3d', title: '숲속 동물 학교', emoji: '🦉', subtitle: '1학년 · 수학', grade: 1, homeUrl: '../../', sparkles: true,
  theme: { gold: '#9ccc65', night: '#1b2e14', panel: 'rgba(24,48,20,.9)', box1: '#2e4a22', box2: '#1f3517', line: 'rgba(156,204,101,.45)', btnink: '#13240c', btnshadow: '#5d8a2e' },
  story: `<p>오늘은 아기 토끼 <b>토토</b>가 숲속 동물 학교에 <b>처음 등교하는 날</b>! 커다란 참나무 속 학교에 들어서자, 등 뒤에서 현관문이 <b>쾅!</b> 하고 잠겨 버렸어요.</p><p>복도는 텅 비었고, 바닥에는 수상한 <b>🐾 발자국</b>이 교실 쪽으로 이어져 있어요. 친구들은 다 어디 갔을까요? <b>복도와 교실을 오가며</b> 수를 세고 비교해 학교를 빠져나가요!</p><p>✨ 반짝이는 곳을 조사해요. 찾은 물건은 아래에 모여요. <b>물건을 골라 놓고</b> 쓸 곳을 누르면 돼요!</p>`,
  winText: `<p>슝~ 미끄럼틀 끝은 바로 운동장! 풍선과 쿠키 사이에서 친구들이 외쳐요. <i>“토토야, 우리 학교에 온 걸 환영해!”</i></p><p>알고 보니 현관문을 잠그고 🐾 발자국 쪽지를 남긴 건 장난꾸러기 <b>너구리 너굴이</b>! 깜짝 환영 파티를 준비할 시간을 벌려고 꾸민 일이었대요. 🎉</p>`,
  titles: ['🏆 숲속 학교 수학왕', '🦉 부엉 할아버지의 제자', '🐿️ 씩씩한 새 친구', '🌱 반짝 새싹'],
  items: {
    key: { n: '사물함 열쇠', e: '🔑', d: '복도 사물함 열쇠예요. 번호도 알아야 열려요.' },
    mallet: { n: '나무 망치', e: '🔨', d: '종을 땡땡 칠 수 있는 작은 망치예요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
