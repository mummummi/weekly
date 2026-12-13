/* 3학년 「마법 과자 공방」 — 자석의 이용 · 곱셈 · 동물의 한살이 · 시각과 시간 */
const HW = 5, HD = 4, H = 3.4;
let lidUp = 0, readCake = false;

const clockSvg = (h, m) => { const ha = (h % 12 + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180; const t = [...Array(12)].map((_, i) => { const a = i * 30 * Math.PI / 180; return `<line x1="${60 + Math.sin(a) * 44}" y1="${60 - Math.cos(a) * 44}" x2="${60 + Math.sin(a) * 50}" y2="${60 - Math.cos(a) * 50}" stroke="#20222b" stroke-width="${i % 3 ? 2 : 4}"/><text x="${60 + Math.sin(a) * 36}" y="${66 - Math.cos(a) * 36}" font-size="13" text-anchor="middle" fill="#20222b" font-family="Jua">${i || 12}</text>`; }).join(''); return `<svg viewBox="0 0 120 120" style="width:140px;display:block;margin:6px auto"><circle cx="60" cy="60" r="56" fill="#fffaf0" stroke="#8fd8c4" stroke-width="6"/>${t}<line x1="60" y1="60" x2="${60 + Math.sin(ha) * 26}" y2="${60 - Math.cos(ha) * 26}" stroke="#20222b" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="60" x2="${60 + Math.sin(ma) * 40}" y2="${60 - Math.cos(ma) * 40}" stroke="#20222b" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#20222b"/></svg>`; };
const lifeSvg = k => { const bg = '<rect width="72" height="72" rx="10" fill="#fff7fb"/><path d="M8 52 Q36 40 64 52 L64 64 L8 64Z" fill="#9bd27a"/>'; const fig = { egg: '<ellipse cx="36" cy="44" rx="6" ry="9" fill="#ffe680" stroke="#c9a400"/>', larva: '<g fill="#7cc947" stroke="#4d8a24">' + [0, 1, 2, 3, 4].map(i => `<circle cx="${20 + i * 8}" cy="${46 - Math.sin(i) * 2}" r="6"/>`).join('') + '</g><circle cx="54" cy="44" r="2" fill="#222"/>', pupa: '<line x1="36" y1="14" x2="36" y2="22" stroke="#6b8f3a" stroke-width="2"/><path d="M36 20 C46 26 46 46 36 56 C26 46 26 26 36 20Z" fill="#a8c66c" stroke="#6b8f3a"/>', adult: '<ellipse cx="25" cy="30" rx="13" ry="11" fill="#fff" stroke="#999"/><ellipse cx="47" cy="30" rx="13" ry="11" fill="#fff" stroke="#999"/><ellipse cx="27" cy="47" rx="9" ry="8" fill="#fff" stroke="#999"/><ellipse cx="45" cy="47" rx="9" ry="8" fill="#fff" stroke="#999"/><circle cx="25" cy="28" r="3" fill="#333"/><circle cx="47" cy="28" r="3" fill="#333"/><rect x="34" y="22" width="4" height="32" rx="2" fill="#333"/>' }[k]; return `<svg viewBox="0 0 72 72">${bg}${fig}</svg>`; };

export default {
  title: '마법 과자 공방', emoji: '🧁', subtitle: '3학년 · 과학 · 수학', homeUrl: '../',
  theme: { gold: '#ff8fb1', night: '#2a1630', panel: 'rgba(58,26,52,.86)', line: 'rgba(255,170,200,.45)', box1: '#4a2140', box2: '#341530', btnink: '#3a0d20', btnshadow: '#c2557a' },
  bg: 0x2a1630, exposure: 1.05, heroColor: 0xff8fb1,
  story: `<p>파티시에 할머니의 <b>마법 과자 공방</b>에 놀러 왔어요. 그런데 할머니가 장보러 나간 사이 문이 <b>네 자리 비밀번호</b>로 잠겨 버렸어요!</p><p>공방 곳곳의 <b>별사탕 조각 4개</b>를 모으면 비밀번호가 완성돼요. 반짝이는 ✨ 곳을 찾아가 보세요.</p>`,
  winText: `<p>문이 열리자 달콤한 냄새가 솔솔~ 할머니가 갓 구운 쿠키를 건네며 말해요. <i>“자석, 곱셈, 나비의 한살이, 시간 계산까지… 오늘부터 우리 공방 꼬마 파티시에구나!”</i></p>`,
  noteTip: '✨ 반짝이는 곳에 비밀이 숨어 있어요. 케이크와 사탕 선반에도 도움이 되는 쪽지가 있어요.',
  firstToast: '문이 잠겼어요! 🍪 반짝이는 곳을 찾아가 봐요.',
  bounds: { type: 'rect', hw: HW, hd: HD }, start: { x: 0, z: 2.9, yaw: 0 },
  slots: [['🧲', '냉장고'], ['🍪', '쿠키 통'], ['🦋', '진열장'], ['⏰', '오븐']], code: [3, 8, 6, 5],
  models: ['oven', 'fridge', 'counter', 'showcase', 'caketable', 'candyshelf', 'pendant', 'door'],

  build({ THREE, scene, M, box, cyl, at, faceCenter, ctex, rnd, MD, byName, col, reg, spark }) {
    const floorTex = ctex(512, 512, (g, w) => { const n = 8, s = w / n; for (let i = 0; i < n; i++)for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? '#fff4e0' : '#9fe0cf'; g.fillRect(i * s, j * s, s, s); } g.strokeStyle = '#0000000d'; g.lineWidth = 2; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, w); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); } }, [3, 2.4]);
    const wallTex = ctex(512, 512, (g, w, h) => { for (let x = 0; x < w; x += 32) { g.fillStyle = (x / 32) % 2 ? '#ffd6e3' : '#ffe6ee'; g.fillRect(x, 0, 32, h); } for (let i = 0; i < 26; i++) { const x = rnd(0, w), y = rnd(0, h * .6); g.fillStyle = ['#ff9ebb', '#ffd166', '#9fe0cf'][i % 3]; g.beginPath(); g.arc(x, y, rnd(3, 6), 0, 7); g.fill(); } g.fillStyle = '#9fe0cf'; g.fillRect(0, h * .7, w, h * .3); g.fillStyle = '#fff'; g.fillRect(0, h * .7, w, 8); for (let x = 0; x < w; x += 40) { g.fillStyle = '#7fcfbb'; g.fillRect(x + 4, h * .74, 32, h * .22); } }, [3, 1]);
    const ceilTex = ctex(256, 256, (g, w) => { g.fillStyle = '#fff6ea'; g.fillRect(0, 0, w, w); g.fillStyle = '#e8c9a0'; for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 14, w); }, [4, 3]);
    const winTex = ctex(256, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ff9a8b'); gr.addColorStop(.55, '#ffc78f'); gr.addColorStop(1, '#ffe8a8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#fff3'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(rnd(20, w - 20), rnd(30, h * .5), rnd(25, 45), rnd(10, 16), 0, 0, 7); g.fill(); } g.fillStyle = '#ffffffcc'; g.beginPath(); g.arc(w * .7, h * .62, 30, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); });

    /* 방 */
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { map: floorTex, r: .5 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), M(0xffffff, { map: ceilTex, r: .9 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = H; scene.add(ceil);
    const wallM = M(0xffffff, { map: wallTex, r: .85 });
    [[0, -HD, 0, HW * 2], [0, HD, Math.PI, HW * 2], [-HW, 0, Math.PI / 2, HD * 2], [HW, 0, -Math.PI / 2, HD * 2]].forEach(([x, z, ry, w]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), wallM.clone()); m.material.map = wallTex.clone(); m.material.map.repeat.set(w / 3.2, 1); m.material.map.needsUpdate = true; m.position.set(x, H / 2, z); m.rotation.y = ry; scene.add(m); });
    const trim = M(0xffffff, { r: .5 });
    [[0, -HD + .02, HW * 2, 0], [0, HD - .02, HW * 2, 0], [-HW + .02, 0, HD * 2, Math.PI / 2], [HW - .02, 0, HD * 2, Math.PI / 2]].forEach(([x, z, w, r]) => { const b = at(box(w, .12, .04, trim), x, H - .06, z); b.rotation.y = r; scene.add(b); });
    for (const x of [-2.4, 2.4]) { const wnd = at(new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.5), new THREE.MeshBasicMaterial({ map: winTex })), x, 2.0, -HD + .03); scene.add(wnd); const sill = at(box(1.3, .06, .18, trim), x, 1.22, -HD + .09); scene.add(sill); const pot = at(cyl(.09, .07, .14, M(0xc26b4a)), x + .35, 1.32, -HD + .12); scene.add(pot); scene.add(at(new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), M(0x5fae6a)), x + .35, 1.45, -HD + .12)); }
    scene.add(new THREE.HemisphereLight(0xfff0f5, 0x8a6a5a, 1.0));
    scene.add(new THREE.AmbientLight(0xffe0ea, .45));
    const winL = new THREE.PointLight(0xffb38a, 5, 7, 2); winL.position.set(0, 2.2, -3.2); scene.add(winL);
    for (const [x, z] of [[-2.2, .3], [2.2, .3], [0, -1.9], [0, 2.3]]) { let p = MD('pendant'); if (!p) { p = new THREE.Group(); p.add(at(cyl(.07, .28, .24, M(0xffd166, { e: 0xffb347, ei: .5 })), 0, -.1, 0)); } p.position.set(x, H - 1.0, z); scene.add(p); const L = new THREE.PointLight(0xffd59a, 7, 6.5, 2); L.position.set(x, H - 1.35, z); scene.add(L); }

    /* 오븐 (북쪽) */
    let oven = MD('oven'), ovenGlass = null;
    if (oven) ovenGlass = byName(oven, 'oven_glass');
    else { oven = new THREE.Group(); oven.add(at(box(1.3, 1.0, .72, M(0x8fd8c4)), 0, .55, 0)); ovenGlass = at(box(.7, .26, .02, M(0xffb35a, { e: 0xff8a3d, ei: 1.5 })), 0, .52, .38); oven.add(ovenGlass); }
    faceCenter(oven, 0, -HD + .42); scene.add(oven);
    const ovL = new THREE.PointLight(0xff8a3d, 2.5, 3, 2); ovL.position.set(0, .55, -HD + 1.2); scene.add(ovL);
    reg('oven', oven, [0, -2.75], '오븐 시계 살펴보기', 1.8); col(-.35, -HD + .45, .55); col(.35, -HD + .45, .55); spark('oven', [0, 1.95, -HD + .5]);

    /* 냉장고 (북동) */
    let fridge = MD('fridge'), fkey = null;
    if (fridge) fkey = byName(fridge, 'fridge_key');
    else { fridge = new THREE.Group(); fridge.add(at(box(.85, 1.95, .75, M(0xf7a8c0)), 0, .98, 0)); }
    faceCenter(fridge, 3.9, -HD + .45, 3.9, 0); scene.add(fridge);
    reg('fridge', fridge, [3.9, -2.65], '냉장고 문 살펴보기', 1.8); col(3.9, -HD + .45, .55); spark('fridge', [3.9, 2.25, -HD + .5]);

    /* 조리대 (서쪽) */
    let counter = MD('counter'), jar = null;
    if (counter) jar = byName(counter, 'cookie_jar');
    else { counter = new THREE.Group(); counter.add(at(box(2.4, .9, .75, M(0xfff1d6)), 0, .45, 0)); jar = at(cyl(.14, .14, .3, M(0xdff3ff, { t: 1, op: .4 })), .55, 1.08, .05); counter.add(jar); }
    faceCenter(counter, -HW + .45, 0, 0, 0); scene.add(counter);
    reg('counter', counter, [-3.55, -.2], '쿠키 통 살펴보기', 1.9); col(-HW + .45, -.8, .55); col(-HW + .45, 0, .55); col(-HW + .45, .8, .55); spark('counter', [-HW + .5, 1.6, -.55]);

    /* 나비 진열장 (동쪽) */
    let sc = MD('showcase'), caseLock = null, caseDoors = null;
    if (sc) { caseLock = byName(sc, 'case_lock'); caseDoors = byName(sc, 'case_doors'); }
    else { sc = new THREE.Group(); sc.add(at(box(1.4, 2.1, .5, M(0xb9a6e8)), 0, 1.05, 0)); }
    faceCenter(sc, HW - .32, .8, 0, .8); scene.add(sc);
    reg('showcase', sc, [3.75, .8], '나비 진열장 살펴보기', 1.8); col(HW - .32, .3, .45); col(HW - .32, 1.3, .45); spark('showcase', [HW - .35, 2.45, .8]);

    /* 케이크 탁자 (가운데) */
    let cake = MD('caketable'); if (!cake) { cake = new THREE.Group(); cake.add(at(cyl(.75, .75, .05, M(0xffd1dc)), 0, .76, 0)); cake.add(at(cyl(.3, .3, .4, M(0xfff5e8)), 0, 1.0, 0)); }
    cake.position.set(0, 0, -.4); scene.add(cake);
    const card = at(new THREE.Mesh(new THREE.PlaneGeometry(.22, .15), M(0xffffff, { map: ctex(220, 150, (g, w, h) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ff8fb1'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#c2557a'; g.font = '34px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('레시피', w / 2, 62); g.font = '24px Jua, sans-serif'; g.fillText('쿠키 굽는 법', w / 2, 102); }) })), .42, .9, -.15); card.rotation.x = -.9; card.rotation.z = .3; scene.add(card);
    reg('cake', cake, [0, .55], '케이크와 레시피 카드 보기', 1.7); col(0, -.4, .85); spark('cake', [0, 1.75, -.4]);

    /* 사탕 선반 (남서 벽) */
    let candy = MD('candyshelf'); if (!candy) { candy = new THREE.Group(); candy.add(at(box(1.6, 1.4, .34, M(0xc98b57)), 0, .7, 0)); }
    faceCenter(candy, -3.1, HD - .2, -3.1, 0); scene.add(candy);
    reg('candy', candy, [-3.1, 2.9], '사탕 선반 살펴보기', 1.7); col(-3.6, HD - .2, .4); col(-2.6, HD - .2, .4);

    /* 문 (남쪽) */
    let door = MD('door'), hinge, kpScreen;
    if (door) { hinge = byName(door, 'hinge'); kpScreen = byName(door, 'kp_screen'); }
    else { door = new THREE.Group(); hinge = new THREE.Group(); hinge.position.set(-.7, 0, 0); hinge.add(at(box(1.4, 2.45, .1, M(0x9a5b3a)), .7, 1.23, .03)); door.add(hinge); kpScreen = at(box(.22, .1, .02, M(0x102030, { e: 0xff5a5a, ei: .9 })), 1.12, 1.42, .08); door.add(kpScreen); }
    const kpL = new THREE.PointLight(0xff6a6a, 1.5, 2, 2); kpL.position.set(1.1, 1.4, .4); door.add(kpL);
    faceCenter(door, 1.6, HD - .06, 1.6, 0); scene.add(door);
    reg('door', door, [1.6, 3.0], '문 비밀번호 누르기', 1.8); spark('door', [1.6, 2.95, HD - .25]);

    return { ovenGlass, ovL, fkey, jar, jarY0: jar.position.y, caseLock, caseDoors, hinge, hingeY0: hinge.rotation.y, kpScreen, kpL };
  },

  puzzles: {
    fridge(a) {
      if (a.S.digits[0] != null) return a.toast('냉장고 문에 자석이 가득! 🧲 칸 숫자는 3!');
      a.pickPuzzle({ title: '🧲 냉장고 자석 놀이', intro: '냉장고에 쪽지가 붙어 있어요. <i>“자석에 붙는 물건만 <b>모두</b> 골라 냉장고에 붙여 보렴. 그럼 열쇠를 줄게!”</i>',
        items: [{ k: 'clip', e: '📎', n: '철 클립' }, { k: 'chop', e: '🥢', n: '나무 젓가락' }, { k: 'nail', e: '🔩', n: '철못' }, { k: 'cup', e: '🥤', n: '플라스틱 컵' }, { k: 'can', e: '🥫', n: '알루미늄 캔' }, { k: 'wire', e: '➰', n: '철사' }, { k: 'eraser', e: '🧽', n: '고무 지우개' }, { k: 'glass', e: '🫙', n: '유리병' }],
        need: ['clip', 'nail', 'wire'], hints: ['자석은 <b>철</b>로 된 물체를 끌어당겨요.', '알루미늄 캔은 금속이지만 자석에 붙지 않아요! 이름에 “철”이 들어간 물건을 찾아봐요.'],
        okMsg: '착착 붙었어요! 빨간 자석 밑에서 작은 열쇠가 떨어졌어요.', onSolve: () => { a.giveItem('작은 열쇠', '🗝️'); a.award(0, '<br>🗝️ <b>작은 열쇠</b>도 얻었어요!'); a.done('fridge'); if (a.refs.fkey) a.refs.fkey.visible = false; } });
    },
    counter(a) {
      if (a.S.digits[1] != null) return a.toast('쿠키 통이 열려 있어요. 🍪 칸 숫자는 8!');
      a.numberPuzzle({ title: '🍪 잠긴 쿠키 통', intro: '쿠키 통 뚜껑에 숫자 자물쇠가 있어요. 옆 쿠키 판을 잘 보세요!', q: '쿠키 판에 쿠키가 <b>한 줄에 8개씩, 6줄</b> 놓여 있어요. 쿠키는 모두 몇 개일까요?', answer: 48, len: 2,
        hints: ['같은 수를 여러 번 더할 때는 곱셈을 써요. 8개씩 6줄 → 8 × 6', '8 × 6 = 8 + 8 + 8 + 8 + 8 + 8'], okMsg: '뽁! 뚜껑이 열리고 쿠키 사이에서 별사탕 조각이 나왔어요.', wrong: v => `${v}개? 자물쇠가 “삑!” 하고 울려요.`,
        onSolve: () => { a.award(1); a.done('counter'); lidUp = 1; } });
    },
    showcase(a) {
      if (a.S.digits[2] != null) return a.toast('진열장 문이 열려 있어요. 🦋 칸 숫자는 6!');
      if (!a.hasItem('작은 열쇠')) return a.toast('진열장에 작은 자물쇠가 걸려 있어요.<br><small>열쇠가 어디 있을까요? 🧲 냉장고 쪽지를 살펴봐요.</small>', 3600);
      a.orderPuzzle({ title: '🦋 나비 진열장', intro: '열쇠로 진열장을 열었어요! 안쪽 쪽지: <i>“배추흰나비가 자라는 순서대로 그림 카드를 놓아 보렴.”</i>',
        items: [['egg', '알'], ['larva', '애벌레'], ['pupa', '번데기'], ['adult', '어른벌레']].map(([k, n]) => ({ k, n, svg: lifeSvg(k) })), order: ['egg', 'larva', 'pupa', 'adult'],
        hints: ['배추흰나비는 배추잎 뒤에 낳은 <b>알</b>에서 시작해요.', '애벌레는 허물을 벗으며 자라고, <b>번데기</b>가 된 뒤 날개 달린 어른벌레가 돼요.'],
        okMsg: '팔랑~ 진열장 안쪽에서 별사탕 조각이 나왔어요!', onSolve: () => { a.award(2, ' — 알 → 애벌레 → 번데기 → 어른벌레!'); a.done('showcase'); if (a.refs.caseLock) a.refs.caseLock.visible = false; } });
    },
    oven(a) {
      if (a.S.digits[3] != null) return a.toast('쿠키가 노릇노릇 구워지고 있어요. ⏰ 칸 숫자는 5!');
      if (!readCake) return a.toast('오븐 시계가 <b>2시 40분</b>을 가리키고 있어요.<br><small>그런데 쿠키를 얼마나 구워야 하지? 공방 어딘가에 레시피 카드가 있을 거예요.</small>', 4200);
      a.numberPuzzle({ title: '⏰ 오븐 타이머', intro: `오븐 시계가 가리키는 시각에 쿠키 반죽을 넣었어요.${clockSvg(2, 40)}`, q: '레시피 카드대로 <b>35분</b> 구우면, 쿠키는 <b>몇 시 몇 분</b>에 꺼내야 할까요?<br><small>예: 3시 5분이면 3 0 5를 눌러요.</small>', answer: 315, len: 3,
        hints: ['2시 40분에서 <b>20분</b>이 지나면 3시예요.', '35분 = 20분 + 15분. 3시에서 15분 더 → 3시 15분 (3 1 5)'], okMsg: '띵! 오븐 문이 열리며 별사탕 조각이 튀어나왔어요.', wrong: v => `${v}? 오븐이 “땡!” 하고 다시 꺼져요. 다시 계산해 봐요.`,
        onSolve: () => { a.award(3); a.done('oven'); if (a.refs.ovenGlass && a.refs.ovenGlass.material) a.refs.ovenGlass.material.emissiveIntensity = 6; a.refs.ovL.intensity = 6; } });
    },
    cake(a) { readCake = true; a.done('cake'); a.toast('🎂 레시피 카드: <b>“초코칩 쿠키는 오븐에서 35분 굽기!”</b><br><small>케이크도 맛있어 보이지만… 지금은 탈출이 먼저!</small>', 4600); },
    candy(a) { a.toast('🍬 사탕 병에 쪽지: <b>“8 + 8 + 8 = 8 × 3”</b><br><small>같은 수를 여러 번 더하면 곱셈으로 쓸 수 있어요.</small>', 4200); }
  },

  onFrame(dt, tt, a) {
    const r = a.refs;
    if (lidUp && r.jar && r.jar.position.y < r.jarY0 + .25) r.jar.position.y += dt * .5;
    if (r.caseDoors && a.S.digits[2] != null && r.caseDoors.position.z > -1) r.caseDoors.visible = false;
    if (a.S.won) r.hinge.rotation.y = r.hingeY0 - a.S.exitOpen * 1.7;
  },
  onWin(a) { a.refs.kpScreen.material.emissive.set(0x5aff8a); a.refs.kpL.color.set(0x5aff8a); }
};
