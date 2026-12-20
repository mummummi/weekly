/* 2학년 「우리 동네 시장」 — 방 2개 (한 방향으로 나아가는 구조)
   싱싱 과일 가게(그래프 읽기·수 모형·셔터 열쇠) → 햇살 시장 골목(고양이 마루·꽃집 덧셈·빵집 세 자리 수·마을버스)
   교과: 세 자리 수(수 모형, 자릿값, 0이 있는 수 읽기), 받아올림이 있는 덧셈, 그래프 읽기 */
import { woodTex } from '../engine/kit.js';

/* ---------- 공통 도우미 ---------- */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
function wallPic(c, x, z, tx, tz, y, w, h, draw, frame = 0x6d4c41) {
  const { THREE, M, box, at, scene } = c; const g = new THREE.Group();
  if (frame !== null) g.add(at(box(w + .12, h + .12, .04, M(frame)), 0, y, 0));
  g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { map: c.ctex(512, Math.round(512 * h / w), draw), r: .9 })), 0, y, .025));
  c.faceTo(g, x, z, tx, tz); scene.add(g); return g;
}
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size, fg); }) }));
const stripeTex = (c, a, b, trim) => c.ctex(512, 512, (g, w, h) => { for (let x = 0; x < w; x += 64) { g.fillStyle = (x / 64) % 2 ? a : b; g.fillRect(x, 0, 64, h * .7); } g.fillStyle = trim; g.fillRect(0, h * .7, w, h * .3); g.fillStyle = '#0002'; g.fillRect(0, h * .7, w, 8); });
// 셔터: 판이 위로 말려 올라가요 (slats.scale.y 줄이기)
function shutter(c, w, h, col) {
  const { THREE, M, box, at } = c; const g = new THREE.Group();
  for (const x of [-w / 2 - .06, w / 2 + .06]) g.add(at(box(.12, h + .2, .14, M(0x78909c, { m: .6, r: .4 })), x, (h + .2) / 2, 0));
  g.add(at(box(w + .3, .3, .3, M(0x90a4ae, { m: .6, r: .4 })), 0, h + .15, 0));
  const slats = new THREE.Group(); slats.position.y = h; for (let i = 0; i < 16; i++) slats.add(at(box(w, h / 16 - .01, .04, M(i % 2 ? col : 0xb0bec5, { m: .5, r: .45 })), 0, -(i + .5) * h / 16, 0)); g.add(slats);
  return { g, slats };
}
function fruitPile(c, col, n, r) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); for (let i = 0; i < n; i++) g.add(at(sph(r, M(col, { r: .5 }), 12), (i % 3 - 1) * r * 2.1, Math.floor(i / 3) * r * 1.6, ((i * 7) % 3 - 1) * r * 1.2)); return g; }

/* ---------- 방 1 : 싱싱 과일 가게 ---------- */
const HW1 = 3.4, HD1 = 3.0, H1 = 2.8;
const SOLD = [['🍎 사과', 6], ['🍐 배', 3], ['🍇 포도', 8], ['🍊 귤', 5]];
const room1 = {
  id: 'fruitshop', name: '싱싱 과일 가게', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 1.6, yaw: 0 }, backStart: { x: 0, z: -1.8, yaw: Math.PI }, bg: 0x2a1a10, exposure: 1.08,
  models: ['fridge', 'register', 'kidtable', 'shelf'],
  decoys: ['melons'], sparkY: { blocks: 1.4, melons: 1.3, graph: 2.3, fridge: 2.2 },
  intro: '🍎 <b>싱싱 과일 가게</b><br>앗, 고양이가 내 지갑을 물고 휙! 쫓아가려는데 가게 <b>셔터</b>가 드르륵 내려왔어요.',
  hints: ['왼쪽 벽 <b>판매 그래프</b>를 보고 냉장고 문제를 풀어요. ○ 하나가 한 상자예요.', '탁자 위 <b>수 모형</b>을 세어 계산대 비밀번호를 맞혀요. 서랍에서 나온 열쇠를 골라 셔터에 써요.', '냉장고: <b>사과(6)와 포도(8)</b> — 귤은 5라서 “5보다 많이”가 아니에요. 계산대: 백 모형 4 · 십 모형 1 · 일 모형 7 → <b>4 · 1 · 7</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: woodTex(ctex, rnd, 22), wall: stripeTex(c, '#ff8a65', '#fff3e0', '#8d6e63'), ceil: 0x5d4037 });
    scene.add(new THREE.HemisphereLight(0xfff3e0, 0x6d4c41, .8)); scene.add(new THREE.AmbientLight(0xffe0b2, .25));
    // 줄전구
    for (let i = 0; i < 9; i++) { const x = -3 + i * .75; scene.add(at(sph(.06, M(0xfff59d, { e: 0xffd54f, ei: 2 }), 8), x, H1 - .25 - Math.sin(i / 8 * Math.PI) * .2, 0)); }
    for (const x of [-1.6, 1.6]) { const L = new THREE.PointLight(0xffd8a0, 6, 6, 2); L.position.set(x, H1 - .5, 0); scene.add(L); }
    // 셔터 (앞쪽 벽) — 열리면 골목으로
    const sh = shutter(c, 2.4, 2.3, 0x90a4ae); faceTo(sh.g, 0, -HD1 + .1, 0, 0); scene.add(sh.g); obj('shutter', sh.g, [0, -HD1 + 1.2], '가게 셔터', 1.7);
    sh.g.add(at(label(c, 1.4, .3, '🍎 싱싱 과일 가게', '#c62828', '#fff', 34), 0, 2.7, .17));
    // 판매 그래프 (왼쪽 벽)
    const gr = wallPic(c, -HW1 + .03, 1.2, 0, 1.2, 1.6, 1.4, 1.0, (g, w, h) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, h); TXT(g, '오늘 팔린 과일 (상자)', w / 2, 38, 30, '#c62828'); SOLD.forEach(([n, v], i) => { const y = 100 + i * 66; TXT(g, n, 20, y, 28, '#333', 'left'); for (let k = 0; k < v; k++) { g.strokeStyle = '#1565c0'; g.lineWidth = 5; g.beginPath(); g.arc(165 + k * 40, y, 14, 0, 7); g.stroke(); } }); TXT(g, '○ 1개 = 1상자', w - 20, h - 20, 20, '#795548', 'right'); });
    obj('graph', gr, [-HW1 + 1.1, 1.2], '판매 그래프');
    // 냉장고 (왼쪽 벽)
    let fr = MD('fridge'); if (!fr) { fr = new THREE.Group(); fr.add(at(box(.9, 1.9, .7, M(0xeceff1, { m: .3, r: .3 })), 0, .95, 0)); fr.add(at(box(.04, .5, .04, M(0x90a4ae)), .35, 1.2, .37)); }
    faceTo(fr, -HW1 + .45, -1.5, 0, -1.5); scene.add(fr); obj('fridge', fr, [-HW1 + 1.6, -1.5], '과일 냉장고'); col(-HW1 + .45, -1.5, .55);
    // 과일 진열대 (오른쪽 벽, 꾸밈)
    let sf = MD('shelf'); if (!sf) { sf = new THREE.Group(); sf.add(at(box(1.6, 1.1, .5, M(0xa1887f)), 0, .55, 0)); }
    faceTo(sf, HW1 - .3, 1.6, 0, 1.6); scene.add(sf); col(HW1 - .3, 1.2, .4); col(HW1 - .3, 2.0, .4);
    [[0xe53935, -.5], [0xffb300, 0], [0x8e24aa, .5]].forEach(([cl, dz]) => { const p = fruitPile(c, cl, 6, .07); p.position.set(HW1 - .35, 1.12, 1.6 + dz); scene.add(p); });
    // 계산대 (오른쪽 벽)
    let rg = MD('register'), drawer = null; if (rg) drawer = byName(rg, 'reg_drawer'); else { rg = new THREE.Group(); rg.add(at(box(1.3, .95, .6, M(0x8d6e63)), 0, .475, 0)); rg.add(at(box(.45, .25, .35, M(0x546e7a)), 0, 1.08, 0)); drawer = at(box(.4, .08, .3, M(0x78909c)), 0, .9, .16); rg.add(drawer); }
    faceTo(rg, HW1 - .45, -1.4, 0, -1.4); scene.add(rg); obj('register', rg, [HW1 - 1.6, -1.4], '계산대'); col(HW1 - .45, -1.4, .6);
    // 손자 숙제 탁자 + 수 모형 (가운데 아래)
    let tb = MD('kidtable'); if (!tb) { tb = new THREE.Group(); tb.add(at(box(1.0, .55, .7, M(0xffcc80)), 0, .275, 0)); }
    faceTo(tb, .6, 2.2, .6, 0); scene.add(tb); col(.6, 2.2, .5);
    const blk = new THREE.Group(); const yb = .58;
    for (let i = 0; i < 4; i++) blk.add(at(box(.2, .02, .2, M(0x42a5f5)), -.33, yb + i * .025, 0));
    blk.add(at(box(.02, .02, .2, M(0x66bb6a)), -.08, yb, 0));
    for (let i = 0; i < 7; i++) blk.add(at(box(.02, .02, .02, M(0xffca28)), .05 + (i % 4) * .04, yb, -.03 + Math.floor(i / 4) * .05));
    blk.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.3, .2), new THREE.MeshBasicMaterial({ map: ctex(256, 170, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); TXT(g, '손자 숙제 📝', w / 2, 40, 34, '#5d4037'); TXT(g, '이 수 = 계산대', w / 2, 100, 30, '#c62828'); TXT(g, '비밀번호', w / 2, 140, 30, '#c62828'); }) })), .3, yb + .005, .02));
    blk.children[blk.children.length - 1].rotation.x = -Math.PI / 2;
    blk.position.set(.6, 0, 2.2); scene.add(blk); obj('blocks', blk, [.6, 1.1], '수 모형 숙제', 1.6);
    // 수박 더미 (헛다리)
    const ml = new THREE.Group(); for (let i = 0; i < 5; i++) { const s = at(sph(.22, M(0x2e7d32, { r: .5 }), 14), (i % 3 - 1) * .42, .2 + (i > 2 ? .34 : 0), i > 2 ? .1 : 0); s.scale.set(1, .85, 1.2); ml.add(s); }
    faceTo(ml, -2.4, 2.3, 0, 0); scene.add(ml); obj('melons', ml, [-1.4, 2.0], '수박 더미', 1.5); col(-2.4, 2.3, .55);
    return { slats: sh.slats, drawer };
  },
  objects: {
    melons(a) { a.toast('줄무늬 수박이 데굴데굴~ 너무 무거워서 들 수도 없어요.'); },
    graph(a) { a.done('graph'); a.look('📊 판매 그래프', `<div class="paper"><b>오늘 팔린 과일 (상자)</b><br>${SOLD.map(([n, v]) => `${n} ${'○'.repeat(v)}`).join('<br>')}<br><small>○ 1개 = 1상자</small></div>`, 'graph'); },
    fridge(a) {
      if (a.flag('fridge')) return a.toast('냉장고 안은 시원해요.');
      a.lock({ type: 'pick', title: '🧊 과일 냉장고', intro: '<div class="paper">냉장고 문 쪽지: “오늘 <b>5상자보다 많이</b> 팔린 과일을 모두 고르면 열려요. — 주인 할아버지”</div>',
        items: [['apple', '사과', '🍎'], ['pear', '배', '🍐'], ['grape', '포도', '🍇'], ['orange', '귤', '🍊'], ['banana', '바나나', '🍌']].map(([k, n, e]) => ({ k, n, e })), need: ['apple', 'grape'],
        ok: '덜컹! 냉장고 안쪽에 생선 모양 간식이 있어요.', onSolve: () => { a.setFlag('fridge'); a.give('fish', '봉지에 “마루 간식”이라고 쓰여 있어요.'); } });
    },
    blocks(a) { a.done('blocks'); a.look('🧮 수 모형 숙제', '<div class="paper">탁자 위 수 모형: 파란 <b>백 모형</b> 판 4장, 초록 <b>십 모형</b> 막대 1개, 노란 <b>일 모형</b> 낱개 7개<br>공책: <i>“이 수가 할아버지 계산대 비밀번호! — 손자 민호”</i></div>', 'blocks'); },
    register(a) {
      if (a.flag('register')) return a.toast('계산대 서랍이 열려 있어요.');
      const d = [...'0123456789'];
      a.lock({ type: 'dial', title: '🧾 계산대 비밀번호', intro: '<div class="paper">계산대 화면: “백의 자리 · 십의 자리 · 일의 자리를 맞춰 주세요.”</div>', wheels: [d, d, d], answer: ['4', '1', '7'],
        ok: '띠링! 서랍이 열렸어요.', onSolve: () => { a.setFlag('register'); setTimeout(() => a.look('🧾 서랍 속 쪽지', '<div class="paper">“배달 다녀올게요. 셔터 열쇠는 여기 둬요. 마루한테 간식도 좀 주고! — 주인 할아버지”<br><small>마루? 아까 그 고양이 이름일까요?</small></div>', 'drawer'), 1300); setTimeout(() => a.give('key', '가게 셔터 열쇠예요.'), 1350); } });
    },
    shutter(a, sel) {
      if (a.flag('shutter')) return a.next();
      if (sel !== 'key') return a.toast(a.has('key') ? '🔑 열쇠를 골라 놓고 셔터를 눌러요!' : '셔터가 꽉 내려와 잠겼어요. 밖에서 “야옹~” 소리가 들려요.', 2400);
      a.take('key'); a.setFlag('shutter'); a.good(); a.toast('철컥, 드르르르륵~ 셔터가 말려 올라가요!', 2000); setTimeout(() => a.next(), 1700);
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); if (a.flag('shutter')) r.slats.scale.y = Math.max(.04, r.slats.scale.y - dt * .7); if (a.flag('register') && r.drawer) r.drawer.position.z = Math.min(.45, r.drawer.position.z + dt * .5); },
};

/* ---------- 방 2 : 햇살 시장 골목 ---------- */
const HW2 = 3.0, HD2 = 8.5, H2 = 5.0;
const room2 = {
  id: 'alley', name: '햇살 시장 골목', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.4, yaw: 0 }, bg: 0x87ceeb, exposure: 1.12,
  models: ['caketable', 'toyshelf', 'crates', 'bench'],
  decoys: ['toys'], sparkY: { cat: 2.9, flower: 1.6, bakery: 1.8, bus: 2.9 },
  intro: '🏮 <b>햇살 시장 골목</b><br>길쭉한 시장 골목이에요! 저 앞 상자 더미 위에 지갑을 문 고양이가 보여요.',
  hints: ['상자 더미 위 고양이 <b>마루</b>에게 과일 가게 냉장고에서 나온 간식을 골라 써요.', '지갑 쪽지에 적힌 선물을 <b>꽃집</b>과 <b>빵집</b>에서 사요. 둘 다 사면 지갑을 골라 골목 끝 <b>마을버스</b>에 써요.', '꽃집: 27 + 48 = <b>75</b>. 빵집: 칠백이 원 → 702원, 사백육십 원 → 460원, 삼백오 원 → 305원.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    const shops = c.ctex(1024, 512, (g, w, h) => { g.fillStyle = '#fff3e0'; g.fillRect(0, 0, w, h); const cols = ['#ef5350', '#42a5f5', '#66bb6a', '#ffa726', '#ab47bc', '#26c6da']; for (let i = 0; i < 6; i++) { const x = i * w / 6; g.fillStyle = '#ffe0b2'; g.fillRect(x + 8, h * .18, w / 6 - 16, h * .55); g.fillStyle = cols[i]; g.fillRect(x + 4, h * .1, w / 6 - 8, h * .1); g.fillStyle = '#8d6e6355'; g.fillRect(x + 30, h * .3, w / 6 - 60, h * .35); } g.fillStyle = '#a1887f'; g.fillRect(0, h * .78, w, h * .22); });
    const stone = ctex(256, 256, (g, w, h) => { g.fillStyle = '#d7ccc8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a1887f'; g.lineWidth = 3; for (let y = 0; y < h; y += 42) for (let x = (y / 42) % 2 * 32; x < w; x += 64) g.strokeRect(x, y, 64, 42); }, [3, 8]);
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: stone, wall: shops, ceil: 0x9fd8ff, wallRep: 6 });
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd7ccc8, 1.1)); const sun = new THREE.DirectionalLight(0xfff3e0, .8); sun.position.set(3, 8, 4); scene.add(sun);
    // 머리 위 줄등 (골목을 가로질러)
    for (const z of [5.5, 2, -1.5, -5]) for (let i = 0; i < 7; i++) { const x = -2.7 + i * .9; scene.add(at(sph(.09, M([0xff5252, 0xffd740, 0x69f0ae, 0x40c4ff][i % 4], { e: [0xff5252, 0xffd740, 0x69f0ae, 0x40c4ff][i % 4], ei: 1.2 }), 8), x, 3.9 - Math.sin(i / 6 * Math.PI) * .35, z)); }
    // 과일 가게로 돌아가는 셔터 (뒤쪽 벽)
    const bk = shutter(c, 2.4, 2.3, 0x90a4ae); bk.slats.scale.y = .04;
    const inside = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.3), new THREE.MeshBasicMaterial({ map: ctex(384, 368, (g, w, h) => { for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#f4a259' : '#fff3e0'; g.fillRect(i * w / 12, 0, w / 12, h * .62); } g.fillStyle = '#6d4c41'; g.fillRect(0, h * .62, w, h * .38); g.fillStyle = '#8d6e63'; g.fillRect(w * .08, h * .5, w * .84, h * .2); [['#e53935', .18], ['#fdd835', .36], ['#8e24aa', .54], ['#fb8c00', .72]].forEach(([cl, x]) => { g.fillStyle = cl; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(w * x + (k % 3) * 14 - 14, h * .48 - Math.floor(k / 3) * 12, 9, 0, 7); g.fill(); } }); g.fillStyle = 'rgba(255,240,200,.25)'; g.fillRect(0, 0, w, h); TXT(g, '🍎 싱싱 과일 가게', w / 2, h * .14, 30, '#c62828'); }) }));
    inside.position.set(0, 1.15, -.04); bk.g.add(inside);
    faceTo(bk.g, 0, HD2 - .1, 0, 0); scene.add(bk.g); bk.g.add(at(label(c, 1.4, .3, '◀ 과일 가게', '#2e7d32', '#fff', 34), 0, 2.7, .17)); obj('back', bk.g, [0, HD2 - 1.1], '과일 가게로');
    // 꽃집 (왼쪽)
    const fl = new THREE.Group(); fl.add(at(box(1.2, .75, .7, M(0x8d6e63)), 0, .375, 0)); [0xe53935, 0xffeb3b, 0xec407a, 0xffffff].forEach((cl, i) => { const x = -.42 + i * .28; fl.add(at(cyl(.11, .09, .3, M(0x90a4ae, { m: .5 }), 12), x, .9, 0)); for (let k = 0; k < 5; k++) fl.add(at(sph(.05, M(cl), 8), x + Math.cos(k * 1.3) * .06, 1.12 + (k % 2) * .06, Math.sin(k * 1.3) * .06)); });
    fl.add(at(label(c, .9, .26, '🌷 꽃집', '#ec407a', '#fff', 34), 0, 1.55, .3)); faceTo(fl, -HW2 + .6, 4.4, 0, 4.4); scene.add(fl); obj('flower', fl, [-HW2 + 1.8, 4.4], '꽃집'); col(-HW2 + .6, 4.1, .4); col(-HW2 + .6, 4.7, .4);
    // 장난감 가게 (오른쪽, 헛다리)
    let ty = MD('toyshelf'); if (!ty) { ty = new THREE.Group(); ty.add(at(box(1.3, 1.3, .45, M(0x42a5f5)), 0, .65, 0)); for (let i = 0; i < 4; i++) ty.add(at(box(.18, .18, .18, M([0xffca28, 0xef5350, 0x66bb6a, 0xab47bc][i])), -.42 + i * .28, 1.4, 0)); }
    faceTo(ty, HW2 - .4, 5.2, 0, 5.2); scene.add(ty); obj('toys', ty, [HW2 - 1.5, 5.2], '장난감 가게', 1.5); col(HW2 - .4, 4.9, .4); col(HW2 - .4, 5.5, .4);
    // 상자 더미 + 고양이 마루 (오른쪽)
    const cs = new THREE.Group(); let cr = MD('crates'); if (!cr) { cr = new THREE.Group(); cr.add(at(box(.8, .7, .8, M(0xa1887f)), 0, .35, 0)); cr.add(at(box(.7, .7, .7, M(0x8d6e63)), .05, 1.05, 0)); cr.add(at(box(.6, .55, .6, M(0xa1887f)), -.05, 1.68, 0)); } cs.add(cr);
    const cat = new THREE.Group(); const fur = M(0xffb74d); const bodyC = at(sph(.2, fur, 14), 0, 0, 0); bodyC.scale.set(1, .85, 1.4); cat.add(bodyC); cat.add(at(sph(.15, fur, 14), 0, .18, .25)); for (const x of [-.08, .08]) cat.add(at(cyl(0, .06, .12, fur, 6), x, .34, .25)); const tail = at(cyl(.03, .03, .4, fur, 6), 0, .15, -.3); tail.rotation.x = .9; cat.add(tail);
    const wallet = at(box(.16, .1, .03, M(0xc62828)), 0, .12, .42); cat.add(wallet); cat.position.set(0, 2.15, 0); cs.add(cat);
    faceTo(cs, HW2 - .55, 1.4, 0, 1.4); scene.add(cs); obj('cat', cs, [HW2 - 1.8, 1.4], '고양이 마루'); col(HW2 - .55, 1.4, .55);
    // 빵집 (왼쪽)
    let bk2 = MD('caketable'); if (!bk2) { bk2 = new THREE.Group(); bk2.add(at(box(1.3, .85, .65, M(0xfff3e0)), 0, .425, 0)); bk2.add(at(cyl(.22, .22, .2, M(0xf8bbd0), 18), -.3, .95, 0)); bk2.add(at(cyl(.2, .2, .18, M(0xfff59d), 18), .3, .94, 0)); }
    const bsign = new THREE.Group(); bsign.add(at(label(c, 1.0, .28, '🍰 해님 빵집', '#8d6e63', '#fff', 34), 0, 1.7, 0)); bk2.add(bsign);
    faceTo(bk2, -HW2 + .55, -1.4, 0, -1.4); scene.add(bk2); obj('bakery', bk2, [-HW2 + 1.8, -1.4], '해님 빵집'); col(-HW2 + .55, -1.7, .4); col(-HW2 + .55, -1.1, .4);
    // 버스 정류장 표지판 + 의자 (꾸밈)
    const stop = new THREE.Group(); stop.add(at(cyl(.04, .04, 2.2, M(0x546e7a, { m: .6 }), 8), 0, 1.1, 0)); stop.add(at(label(c, .7, .5, '🚌 햇살 마을행', '#1565c0', '#fff', 30), 0, 2.1, .03)); faceTo(stop, -2.3, -5.2, 0, -5.2); scene.add(stop); col(-2.3, -5.2, .2);
    let bn = MD('bench'); if (!bn) { bn = new THREE.Group(); bn.add(at(box(1.4, .45, .45, M(0x1e88e5)), 0, .22, 0)); } faceTo(bn, 2.4, -4.6, 0, -4.6); scene.add(bn); col(2.4, -4.9, .35); col(2.4, -4.3, .35);
    // 마을버스 (골목 끝, 옆으로 서 있음)
    const bus = new THREE.Group(); bus.add(at(box(5.2, 2.2, 1.9, M(0x43a047, { r: .4 })), 0, 1.45, 0)); bus.add(at(box(5.25, .5, 1.95, M(0xfdd835, { r: .4 })), 0, .55, 0));
    for (let i = 0; i < 4; i++) bus.add(at(box(.9, .7, .02, M(0xb3e5fc, { r: .1, m: .2 })), -1.9 + i * 1.05, 1.95, .96));
    for (const x of [-1.7, 1.7]) { const wh = at(cyl(.38, .38, 1.95, M(0x212121), 16), x, .38, 0); wh.rotation.x = Math.PI / 2; bus.add(wh); }
    const doorL = at(box(.45, 1.7, .04, M(0xb3e5fc, { t: true, op: .7 })), 1.85, 1.2, .97), doorR = at(box(.45, 1.7, .04, M(0xb3e5fc, { t: true, op: .7 })), 2.3, 1.2, .97); bus.add(doorL); bus.add(doorR);
    const reader = at(box(.18, .26, .06, M(0x263238, { e: 0x00e676, ei: .3 })), 1.45, 1.25, 1.0); bus.add(reader);
    bus.add(at(label(c, 1.6, .32, '마을버스 3번', '#fdd835', '#1b5e20', 34), -1.2, 2.72, .96));
    const lamps = []; for (const x of [-2.62, 2.62]) { const l = at(sph(.12, M(0xfff9c4, { e: 0xfff176, ei: .2 }), 10), x, 1.0, .7); bus.add(l); lamps.push(l); }
    bus.position.set(0, 0, -HD2 + 1.2); scene.add(bus); obj('bus', bus, [1.6, -HD2 + 3.2], '마을버스'); for (const x of [-2.2, -1.1, 0, 1.1, 2.2]) col(x, -HD2 + 1.2, 1.0);
    return { cat, wallet, doorL, doorR, reader, bus, lamps };
  },
  objects: {
    back(a) { a.back(); },
    toys(a) { a.toast('반짝이는 장난감이 가득! 하지만 오늘은 할머니 선물을 사러 왔어요.'); },
    cat(a, sel) {
      if (a.flag('cat')) return a.look('🐈 고양이 마루', '<div class="paper">마루가 상자 위에서 꼬리를 살랑거려요. 목걸이 이름표: <b>“마루 · 햇살 마을 3번지”</b></div>', 'cattag');
      if (sel !== 'fish') return a.toast('고양이가 지갑을 꼭 물고 “야옹~” 상자 위에서 내려오지 않아요. 좋아하는 간식이 있으면 좋겠어요.', 2600);
      a.take('fish'); a.setFlag('cat'); a.good(); a.toast('냠냠! 마루가 간식을 먹고 지갑을 툭 떨어뜨렸어요.', 2200);
      setTimeout(() => a.give('wallet', '지갑 속 쪽지를 보려면 소지품에서 눌러 봐요.'), 600);
      setTimeout(() => a.look('👛 지갑 속 쪽지', '<div class="paper"><b>할머니 생신 선물</b><br>🌷 꽃다발 (꽃집)<br>🍰 케이크 (빵집)<br>다 사면 🚌 마을버스를 타고 <b>햇살 마을 3번지</b> 할머니 댁으로! — 엄마</div>', 'list'), 1800);
    },
    flower(a) {
      if (a.flag('flower')) return a.toast('꽃집 아주머니: “할머니가 좋아하시겠다!”');
      if (!a.has('wallet')) return a.toast('꽃집 아주머니: “꽃다발 사러 왔니? 그런데 지갑은 어디 있니?”', 2200);
      a.lock({ type: 'number', title: '🌷 꽃집', intro: '<div class="paper">꽃집 아주머니: “꽃다발에 빨간 장미 <b>27송이</b>와 노란 튤립 <b>48송이</b>를 담아 줄게. 꽃은 모두 몇 송이일까?”</div>', placeholder: '몇 송이?', max: 3, answer: '75',
        wrong: v => (String(v).trim() === '65' ? '일의 자리 7 + 8 = 15예요. 10은 십의 자리로 받아올려요!' : String(v).trim() === '615' ? '15를 그대로 쓰지 말고 10을 십의 자리로 올려 보내요.' : null),
        ok: '“정답! 예쁘게 묶어 줄게.”', onSolve: () => { a.setFlag('flower'); a.give('bouquet', '할머니께 드릴 꽃다발이에요.'); } });
    },
    bakery(a) {
      if (a.flag('bakery')) return a.toast('빵집 아저씨: “맛있게 드세요!”');
      if (!a.has('wallet')) return a.toast('빵집 아저씨: “케이크 사러 왔구나! 지갑은 챙겼니?”', 2200);
      a.lock({ type: 'match', title: '🍰 해님 빵집 가격표', intro: '<div class="paper">빵집 아저씨: “가격표 숫자가 지워졌어! 글자를 보고 숫자를 맞혀 주면 케이크를 줄게.”</div>', left: ['🍰 케이크 — 칠백이 원', '🥐 크루아상 — 사백육십 원', '🍩 도넛 — 삼백오 원'], right: ['460원', '305원', '702원'], answer: [2, 0, 1],
        ok: '“고마워! 할머니 생신 케이크 여기 있다.”', onSolve: () => { a.setFlag('bakery'); a.give('cake', '할머니 생신 케이크예요.'); } });
    },
    bus(a, sel) {
      if (a.flag('exit')) return;
      if (!(a.has('bouquet') && a.has('cake'))) return a.toast('버스 기사님: “할머니 선물은 다 샀니? 꽃다발이랑 케이크!”', 2400);
      if (sel !== 'wallet') return a.toast('버스 기사님: “지갑 속 교통카드를 단말기에 <b>삑</b> 찍어 주렴.”', 2400);
      a.setFlag('exit'); a.good(); a.toast('삑! “햇살 마을행 출발합니다~” 그때 마루가 폴짝 버스에 올라탔어요!', 2600); setTimeout(() => a.win(), 1500);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1);
    r.cat.rotation.y = Math.sin(tt * .8) * .25; r.wallet.visible = !a.flag('cat');
    if (a.flag('exit')) { r.doorL.position.x = Math.max(1.45, r.doorL.position.x - dt * .6); r.doorR.position.x = Math.min(2.75, r.doorR.position.x + dt * .6); r.bus.position.y = Math.sin(tt * 30) * .01; r.lamps.forEach(l => l.material.emissiveIntensity = 1.5); }
    r.reader.material.emissiveIntensity = a.has('bouquet') && a.has('cake') ? .6 + Math.sin(tt * 5) * .4 : .2;
  },
};

export default {
  id: 'g2-market-3d', title: '우리 동네 시장', emoji: '🛒', subtitle: '2학년 · 수학', grade: 2, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffb74d', night: '#2b1a0e', panel: 'rgba(52,30,14,.9)', box1: '#4a2c14', box2: '#36200f', line: 'rgba(255,183,77,.45)', btnink: '#2b1a0e', btnshadow: '#c77800' },
  story: `<p>오늘은 <b>할머니 생신</b>! 하루는 엄마 심부름으로 혼자 햇살 시장에 왔어요. 그런데 과일 가게에 들어서자마자 <b>주황 고양이</b>가 내 지갑을 물고 휙 달아났어요!</p><p>쫓아가려는데 가게 셔터가 드르륵 내려와 버렸어요. <b>과일 가게 → 시장 골목</b>을 지나 지갑을 되찾고, 할머니 선물을 사서 마을버스를 타요!</p><p>✨ 반짝이는 곳을 조사해요. 찾은 물건은 아래에 모여요. <b>물건을 골라 놓고</b> 쓸 곳을 누르면 돼요!</p>`,
  winText: `<p>부릉부릉~ 마을버스가 햇살 마을로 출발해요. 꽃다발과 케이크를 안은 하루 옆자리에 마루가 쏙 앉았어요.</p><p>버스에서 내리니 할머니가 달려 나오세요. <i>“마루야! 우리 하루를 데려왔구나!”</i> 알고 보니 마루는 <b>할머니네 고양이</b>! 하루가 길을 잃지 않게 버스 정류장까지 지갑을 물고 길을 안내한 거였대요. 🎂</p>`,
  titles: ['🏆 시장 꼬마 박사', '🧮 척척 계산왕', '🛒 알뜰 심부름꾼', '🍎 시장 구경꾼'],
  items: {
    fish: { n: '마루 간식', e: '🐟', d: '생선 모양 고양이 간식이에요.' },
    key: { n: '셔터 열쇠', e: '🔑', d: '과일 가게 셔터 열쇠예요.' },
    wallet: { n: '내 지갑', e: '👛', d: '교통카드와 엄마 쪽지가 들어 있어요. 🌷 꽃다발, 🍰 케이크를 사서 마을버스로!' },
    bouquet: { n: '꽃다발', e: '💐', d: '장미 27송이와 튤립 48송이 꽃다발이에요.' },
    cake: { n: '생신 케이크', e: '🎂', d: '할머니 생신 케이크예요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
