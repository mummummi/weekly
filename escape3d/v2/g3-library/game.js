/* 3학년 「책 읽는 밤과 도깨비의 마지막 장」 — 방 3개 (앞으로 나아가되 언제든 되돌아갈 수 있는 구조)
   아늑한 어린이 열람실(텐트 4개) → 깜깜하고 긴 비밀 서고(손전등) → 꼭대기 하늘 열람실(둥근 유리 돌출창) → 종이비행기를 타고 고장 위를 날아 해맞이 광장으로
   교과: 나눗셈(똑같이 나누기), 소수 한 자리 크기 비교(청구기호), 자석의 성질(나침반, 자석에 붙는 물체), 동물의 한살이(배추흰나비), 길이(km와 m 더하기·비교), 우리 고장의 모습(지도와 방위) */

const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const bookTex = (c, rows = 4, seed = 0) => c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#6d4c41'; g.fillRect(0, 0, w, h); const cols = ['#e57373', '#64b5f6', '#81c784', '#ffd54f', '#ba68c8', '#4db6ac', '#ff8a65', '#f06292', '#9575cd', '#aed581']; for (let r = 0; r < rows; r++) { let x = 4; const y0 = r * h / rows; g.fillStyle = '#4e342e'; g.fillRect(0, y0 + h / rows - 6, w, 6); while (x < w - 6) { const bw = 7 + ((x * 7 + r * 13 + seed) % 9), bh = h / rows - 14 - ((x + r * 5 + seed) % 12); g.fillStyle = cols[(x + r * 3 + seed) % cols.length]; g.fillRect(x, y0 + h / rows - 6 - bh, bw, bh); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 1, y0 + h / rows - 6 - bh + 6, bw - 2, 3); x += bw + 1; } } });
/* 도깨비 뚝딱이 */
function dokkaebi(c) {
  const { THREE, M, cyl, sph, at, box } = c; const g = new THREE.Group(); const skin = M(0x4fc3f7, { r: .7 }), hair = M(0x37474f, { r: .9 }), tiger = M(0xffb300, { r: .7 });
  const bd = at(sph(.24, skin, 14), 0, .42, 0); bd.scale.set(1, 1.1, .9); g.add(bd); const pants = at(cyl(.25, .22, .2, tiger, 14), 0, .26, 0); g.add(pants); for (let i = 0; i < 4; i++) { const st = at(cyl(.255, .255, .03, M(0x3e2723), 14), 0, .2 + i * .045, 0); g.add(st); }
  for (const s of [-1, 1]) { g.add(at(cyl(.06, .05, .22, skin, 8), s * .1, .08, 0)); g.add(at(sph(.065, M(0x8d6e63), 8), s * .1, -.03, .03)); }
  const head = new THREE.Group(); head.position.y = .82; g.add(head); head.add(at(sph(.26, skin, 16), 0, 0, 0)); for (let i = 0; i < 7; i++) { const an = -1.2 + i * .4; head.add(at(sph(.08, hair, 8), Math.sin(an) * .22, .16 + Math.cos(an) * .05, -.08 + Math.cos(an) * .02)); }
  const horn = new THREE.Mesh(new THREE.ConeGeometry(.06, .2, 10), M(0xfff176, { r: .5 })); horn.position.set(0, .3, 0); head.add(horn);
  for (const s of [-1, 1]) { head.add(at(sph(.07, M(0xffffff), 10), s * .09, .03, .21)); head.add(at(sph(.035, M(0x111111), 8), s * .09, .03, .27)); }
  head.add(at(sph(.04, M(0x29b6f6), 8), 0, -.04, .26)); const mouth = new THREE.Mesh(new THREE.TorusGeometry(.08, .016, 6, 12, Math.PI), M(0x8b1a1a)); mouth.position.set(0, -.1, .22); mouth.rotation.z = Math.PI; head.add(mouth); for (const s of [-1, 1]) { const fang = new THREE.Mesh(new THREE.ConeGeometry(.015, .04, 4), M(0xffffff)); fang.position.set(s * .05, -.115, .24); fang.rotation.x = Math.PI; head.add(fang); }
  const arm = new THREE.Group(); arm.position.set(.26, .5, 0); g.add(arm); arm.add(at(cyl(.045, .04, .26, skin, 8), 0, -.1, .05)); const club = new THREE.Group(); club.position.set(0, -.18, .15); club.rotation.x = -1.0; arm.add(club); club.add(at(cyl(.04, .07, .45, M(0x8d6e63, { r: .7 }), 10), 0, .2, 0)); for (let i = 0; i < 6; i++) club.add(at(sph(.022, M(0xffd54f), 6), Math.cos(i) * .065, .26 + (i % 3) * .07, Math.sin(i) * .065));
  const arm2 = at(cyl(.045, .04, .26, skin, 8), -.27, .4, 0); arm2.rotation.z = -.5; g.add(arm2);
  return { g, head, arm };
}

/* ---------- 방 1 : 어린이 열람실 ---------- */
const HW0 = 6, HD0 = 4.5, H0 = 3.0;
const CALL = [['c1', '388.2', '우리 고장 옛이야기', '#ef5350'], ['c2', '495.1', '곤충의 한살이', '#66bb6a'], ['c3', '495.7', '배추흰나비 관찰 일기', '#42a5f5'], ['c4', '637.4', '종이접기 대장', '#ffa726'], ['c5', '813.8', '도깨비 방망이', '#ab47bc']];
const room1 = {
  id: 'reading', name: '어린이 열람실', bounds: { type: 'rect', hw: HW0 - .5, hd: HD0 - .5 }, start: { x: -3.5, z: -1.8, yaw: -2.06 }, backStart: { x: 4.0, z: -1.5, yaw: Math.PI / 2 }, bg: 0x1a120c, exposure: 1.25,
  models: ['lamp'],
  decoys: ['beanbag'],
  sparkY: { tent: 2.1, tags: 2.6, desk: 1.6, cart: 1.9, book: 1.9, dokkaebi: 1.9, townmap: 2.6, stackdoor: 2.6, beanbag: 1.2 },
  intro: '📚 <b>어린이 열람실</b><br>‘책 읽는 밤’ 행사 날, 독서 텐트에서 깜빡 잠들었어요. 눈을 떠 보니 한밤중! 그런데 <b>키득키득</b> 웃음소리가 들려요. 독서대 위 옛이야기 책이 혼자 빛나고 있어요.',
  hints: ['독서 텐트 속 <b>내 가방</b>부터 열어 봐요. 사서 책상 서랍 비밀번호는 텐트 하나에 잘 어린이 수예요. <b>명찰판</b>의 어린이 수와 열람실의 <b>텐트 수</b>를 세어 봐요.', '명찰 24개를 텐트 4개에 똑같이 나누어요. <b>반납 카트</b>의 책은 청구기호가 작은 수부터 꽂아요. 앞자리가 같으면 소수점 아래 숫자까지 비교해요.', '서랍 <b>6</b>. 청구기호: <b>388.2 → 495.1 → 495.7 → 637.4 → 813.8</b>. 열쇠 카드를 골라 서고 문에 대요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj, MD } = c;
    const wallT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#fff3e0'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,183,77,.18)'; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 14, h); }, [5, 1]);
    for (const [x, z, ry, w] of [[0, -HD0, 0, HW0 * 2], [0, HD0, Math.PI, HW0 * 2], [-HW0, 0, Math.PI / 2, HD0 * 2]]) scene.add(plane(c, w, H0, M(0xffffff, { map: wallT, r: .9 }), x, H0 / 2, z, ry));
    const DZ = -1.5, DW = 1.4, DH = 2.3;
    for (const [z0, z1] of [[-HD0, DZ - DW / 2], [DZ + DW / 2, HD0]]) scene.add(plane(c, z1 - z0, H0, M(0xffffff, { map: wallT, r: .9 }), HW0, H0 / 2, (z0 + z1) / 2, -Math.PI / 2));
    scene.add(plane(c, DW, H0 - DH, M(0xffffff, { map: wallT, r: .9 }), HW0, (H0 + DH) / 2, DZ, -Math.PI / 2));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW0 * 2, HD0 * 2), M(0xffffff, { r: .7, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#c8a27a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(90,50,20,${rnd(.05, .15)})`; g.fillRect(0, i * 32, w, 2); } }, [4, 3]) })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const rug = new THREE.Mesh(new THREE.CircleGeometry(2.0, 40), M(0xffffff, { r: .95, map: ctex(256, 256, (g, w, h) => { const cs = ['#ef9a9a', '#fff59d', '#a5d6a7', '#90caf9', '#ce93d8']; for (let i = 5; i > 0; i--) { g.fillStyle = cs[i % 5]; g.beginPath(); g.arc(w / 2, h / 2, i * w / 10, 0, 7); g.fill(); } }) })); rug.rotation.x = -Math.PI / 2; rug.position.set(-.6, .01, -.2); scene.add(rug);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(HW0 * 2, HD0 * 2), M(0x3e2a5a, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H0; scene.add(ce);
    scene.add(new THREE.HemisphereLight(0xfff0dc, 0x5a4030, 1.0)); scene.add(new THREE.AmbientLight(0x4a3a30, .48));
    for (const [x, z] of [[-3.5, -1.5], [1.2, -1.0], [-2.5, 2.4], [3.6, 2.2]]) { const L = new THREE.PointLight(0xffd9a0, 6.5, 8, 1.25); L.position.set(x, H0 - .5, z); scene.add(L); }
    // 천장 줄전구 (책 읽는 밤 행사)
    const fairy = []; for (let i = 0; i < 4; i++) { const z = -3.2 + i * 2.1; for (let k = 0; k < 16; k++) { const x = -5.5 + k * .73, y = H0 - .15 - Math.sin(k / 15 * Math.PI) * .4; const b = at(sph(.05, M(0xffffff, { e: [0xffd54f, 0xff8a80, 0x80d8ff][(k + i) % 3], ei: 1.6 }), 6), x, y, z); scene.add(b); fairy.push(b); } }
    scene.add(at(label(c, 3.0, .45, '🌙 책 읽는 밤 🌙', '#3e2a5a', '#ffe082', 60), 2.6, H0 - .45, -HD0 + .03));
    // 낮은 책장 (벽을 따라)
    const shelf = (x, z, w, ry, seed) => { const g = new THREE.Group(); g.add(at(box(w, 1.3, .45, M(0xa1887f, { r: .7 })), 0, .65, 0)); g.add(plane(c, w - .08, 1.2, M(0xffffff, { map: bookTex(c, 3, seed), r: .8 }), 0, .65, .226)); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); return g; };
    shelf(-3.4, -HD0 + .25, 2.6, 0, 1); shelf(3.8, -HD0 + .25, 3.6, 0, 2); shelf(-1.2, HD0 - .25, 3.0, Math.PI, 3); shelf(-HW0 + .25, -2.3, 2.2, Math.PI / 2, 4);
    for (let x = -4.6; x <= -2.2; x += .45) col(x, -HD0 + .3, .3); for (let x = 2.1; x <= 5.6; x += .45) col(x, -HD0 + .3, .3); for (let x = -2.6; x <= .2; x += .45) col(x, HD0 - .3, .3); for (let z = -3.3; z <= -1.3; z += .45) col(-HW0 + .3, z, .3);
    // 독서 텐트 4개 (내 텐트는 북서쪽)
    const tentM = (ci) => M(0xffffff, { r: .9, side: THREE.DoubleSide, map: ctex(128, 128, (g, w, h) => { const cs = [['#ef5350', '#fff8e1'], ['#42a5f5', '#fff8e1'], ['#66bb6a', '#fffde7'], ['#ab47bc', '#fff3e0']][ci]; for (let i = 0; i < 8; i++) { g.fillStyle = cs[i % 2]; g.fillRect(i * 16, 0, 16, h); } }) });
    const tents = [[-4.3, -2.9, 0], [-4.4, 2.8, 1], [1.0, 3.2, 2], [1.0, -3.0, 3]].map(([x, z, ci]) => { const t = new THREE.Group(); const cone = new THREE.Mesh(new THREE.ConeGeometry(.95, 1.9, 4, 1, true), tentM(ci)); cone.position.y = .95; cone.rotation.y = Math.PI / 4; t.add(cone); t.add(at(cyl(.02, .02, .4, M(0x795548), 4), 0, 2.0, 0)); t.add(at(box(.24, .14, .01, M(0xffeb3b)), .12, 2.12, 0)); const fl2 = new THREE.Mesh(new THREE.CircleGeometry(.9, 4), M(0xfff8e1, { r: .9 })); fl2.rotation.x = -Math.PI / 2; fl2.rotation.z = Math.PI / 4; fl2.position.y = .02; t.add(fl2); t.position.set(x, 0, z); scene.add(t); col(x, z, .75); return t; });
    const myT = tents[0]; const bag = at(box(.36, .3, .2, M(0x1e88e5, { r: .6 })), .2, .16, .62); myT.add(bag); const lampOn = at(cyl(.06, .06, .22, M(0xfff59d, { e: 0xffee58, ei: 1.2 }), 8), -.2, .12, .55); lampOn.rotation.z = Math.PI / 2; myT.add(lampOn); myT.rotation.y = -.5;
    obj('tent', myT, [-3.6, -1.9], '내 독서 텐트');
    // 콩 주머니 의자 (헛다리)
    const bb = new THREE.Group(); for (const [x, z, cl] of [[1.9, .6, 0xff7043], [2.5, -.6, 0x26a69a]]) { const s = at(sph(.45, M(cl, { r: .9 }), 14), x, .3, z); s.scale.set(1, .65, 1); bb.add(s); col(x, z, .4); } scene.add(bb); obj('beanbag', bb, [1.5, -.1], '콩 주머니 의자');
    // 명찰판 (서쪽 벽): 24명
    const tg = new THREE.Group(); tg.add(at(box(2.0, 1.2, .05, M(0x8d6e63)), 0, 0, 0)); tg.add(at(screen(c, 1.9, 1.1, 456, 264, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); TXT(g, '책 읽는 밤 참가자', w / 2, 24, 26, '#5d4037'); const cs = ['#ffcdd2', '#c8e6c9', '#bbdefb', '#fff9c4', '#e1bee7']; for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { const x = 20 + k * 54, y = 52 + r * 68; g.fillStyle = cs[(r * 8 + k) % 5]; g.fillRect(x, y, 46, 56); g.strokeStyle = '#8d6e63'; g.lineWidth = 2; g.strokeRect(x, y, 46, 56); g.fillStyle = '#795548'; g.beginPath(); g.arc(x + 23, y + 20, 9, 0, 7); g.fill(); g.fillRect(x + 12, y + 32, 22, 14); } }), 0, 0, .03));
    faceTo(tg, -HW0 + .04, .8, 0, .8); tg.position.y = 1.7; scene.add(tg); obj('tags', tg, [-4.9, .8], '참가자 명찰판');
    // 독서대 + 빛나는 옛이야기 책
    const lec = new THREE.Group(); lec.add(at(cyl(.06, .08, 1.0, M(0x6d4c41), 8), 0, .5, 0)); lec.add(at(cyl(.3, .32, .05, M(0x6d4c41), 12), 0, .03, 0)); const top = new THREE.Group(); top.position.y = 1.05; top.rotation.x = .45; lec.add(top); top.add(at(box(.7, .04, .5, M(0x8d6e63)), 0, 0, 0));
    const bk = screen(c, .62, .42, 248, 168, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); g.fillStyle = '#d7ccc8'; g.fillRect(w / 2 - 2, 0, 4, h); g.fillStyle = '#5d4037'; g.font = '13px sans-serif'; for (let i = 0; i < 7; i++) { g.fillRect(12, 18 + i * 18, w / 2 - 26, 3); } for (let i = 0; i < 3; i++) g.fillRect(w / 2 + 12, 18 + i * 18, w / 2 - 26, 3); g.strokeStyle = '#a1887f'; g.lineWidth = 2; g.beginPath(); g.moveTo(w / 2 + 6, 80); for (let x = w / 2 + 6; x < w - 4; x += 10) g.lineTo(x, 80 + (x % 20 ? 6 : -4)); g.stroke(); });
    bk.rotation.x = -Math.PI / 2; bk.position.y = .03; top.add(bk); const glow = at(sph(.32, new THREE.MeshBasicMaterial({ color: 0x80d8ff, transparent: true, opacity: .25, depthWrite: false }), 14), 0, .12, 0); glow.scale.y = .4; top.add(glow);
    const bookL = new THREE.PointLight(0x80d8ff, 4, 4, 1.4); bookL.position.set(0, 1.4, 0); lec.add(bookL);
    lec.position.set(-.9, 0, -.4); lec.rotation.y = .3; scene.add(lec); obj('book', lec, [-.6, .6], '옛이야기 책'); col(-.9, -.4, .35);
    const dk = dokkaebi(c); dk.g.position.set(.1, .5, -.6); dk.g.rotation.y = -.6; scene.add(dk.g); obj('dokkaebi', dk.g, [-.1, .5], '도깨비 뚝딱이');
    // 사서 책상 + 서랍
    const ds = new THREE.Group(); ds.add(at(box(1.8, .8, .8, M(0x8d6e63, { r: .6 })), 0, .4, 0)); ds.add(at(box(1.9, .05, .9, M(0xa1887f)), 0, .82, 0)); const drawer = new THREE.Group(); drawer.position.set(.45, .55, .41); ds.add(drawer); drawer.add(at(box(.6, .22, .06, M(0xbcaaa4, { r: .5 })), 0, 0, 0)); drawer.add(at(box(.2, .05, .05, M(0xffd54f, { m: .3 })), 0, 0, .04)); drawer.add(at(box(.14, .1, .02, M(0x263238)), -.2, 0, .035));
    const yarn = at(sph(.09, M(0xe91e63, { r: .9 }), 10), .45, .55, .15); ds.add(yarn);
    ds.add(at(box(.5, .32, .04, M(0x263238)), -.5, 1.05, -.2)); ds.add(at(box(.5, .3, .02, M(0x64b5f6, { e: 0x1a3a5a, ei: .8 })), -.5, 1.05, -.175)); ds.add(at(label(c, .6, .15, '사서 선생님', '#fff', '#5d4037', 40), -.45, .6, .41));
    let lp = MD('lamp'); if (lp) { lp.position.set(.6, .84, -.2); lp.scale.multiplyScalar(.6); ds.add(lp); } else { lp = new THREE.Group(); lp.add(at(cyl(.1, .12, .04, M(0x5d4037), 12), 0, .02, 0)); lp.add(at(cyl(.015, .015, .4, M(0x8d6e63), 6), 0, .22, 0)); lp.add(at(cyl(.08, .17, .16, M(0xfff3c4, { e: 0xffe082, ei: .6 }), 14), 0, .44, 0)); lp.position.set(.6, .84, -.2); ds.add(lp); }
    faceTo(ds, 4.0, 1.8, 0, 1.8); scene.add(ds); obj('desk', ds, [2.9, 1.8], '사서 책상'); col(4.0, 1.3, .45); col(4.0, 2.3, .45);
    // 반납 카트 + 스마트 서가 (남쪽 벽)
    const ct = new THREE.Group(); ct.add(at(box(2.4, 1.6, .4, M(0x546e7a, { r: .5 })), 0, .8, -.05)); ct.add(at(box(2.2, .5, .05, M(0x263238)), 0, 1.1, .16)); const slots = []; for (let i = 0; i < 5; i++) { const s = at(box(.3, .44, .03, M(0x37474f, { e: 0x000000, ei: 0 })), -.84 + i * .42, 1.1, .2); ct.add(s); slots.push(s); } ct.add(at(label(c, 1.6, .24, '스마트 서가', '#263238', '#80deea', 44), 0, 1.5, .16));
    const cartB = new THREE.Group(); cartB.position.set(0, 0, .65); ct.add(cartB); cartB.add(at(box(1.1, .06, .5, M(0x90a4ae)), 0, .5, 0)); cartB.add(at(box(1.1, .06, .5, M(0x90a4ae)), 0, .15, 0)); for (const [x, z] of [[-.5, -.2], [.5, -.2], [-.5, .2], [.5, .2]]) { cartB.add(at(cyl(.02, .02, .5, M(0x607d8b), 4), x, .3, z)); cartB.add(at(sph(.05, M(0x222222), 6), x, .05, z)); }
    const cartBooks = CALL.map(([k, n, t, colr], i) => { const b = at(box(.07, .32, .24, M(colr, { r: .6 })), -.32 + i * .16, .69, 0); b.rotation.z = (i - 2) * .05; cartB.add(b); return b; });
    faceTo(ct, 2.6, HD0 - .25, 2.6, 0); scene.add(ct); obj('cart', ct, [2.6, 2.6], '반납 카트'); col(2.0, HD0 - .3, .4); col(3.2, HD0 - .3, .4); col(2.6, HD0 - .9, .45);
    // 우리 고장 지도 (북쪽 벽)
    const tm = new THREE.Group(); tm.add(at(box(1.9, 1.3, .04, M(0x5d4037)), 0, 0, 0)); tm.add(at(screen(c, 1.8, 1.2, 432, 288, (g, w, h) => townMap(g, w, h, false)), 0, 0, .03));
    faceTo(tm, -1.2, -HD0 + .04, -1.2, 0); tm.position.y = 1.85; scene.add(tm); obj('townmap', tm, [-1.4, -3.0], '우리 고장 지도');
    // 서고 문 (동쪽 벽)
    const sd = new THREE.Group(); const dleaf = new THREE.Group(); dleaf.position.set(-DW / 2 + .02, 0, 0); sd.add(dleaf); dleaf.add(at(box(DW - .06, DH - .04, .08, M(0x455a64, { r: .5, m: .2 })), DW / 2 - .05, DH / 2, 0)); dleaf.add(at(box(.08, .3, .06, M(0xb0bec5, { m: .4 })), DW - .25, 1.1, .07)); dleaf.add(at(label(c, .9, .22, '서고 · 관계자만', '#fff', '#37474f', 36), DW / 2 - .05, 1.75, .05));
    for (const s of [-1, 1]) sd.add(at(box(.1, DH + .1, .14, M(0x37474f)), s * (DW / 2 + .03), (DH + .1) / 2, 0)); sd.add(at(box(DW + .2, .1, .14, M(0x37474f)), 0, DH + .05, 0));
    const reader = at(box(.16, .24, .05, M(0x263238)), DW / 2 + .2, 1.2, .06); sd.add(reader); const rled = at(sph(.025, M(0x330000, { e: 0xff1744, ei: 1.4 }), 6), DW / 2 + .2, 1.28, .09); sd.add(rled);
    const beyond = screen(c, 1.6, 2.4, 128, 192, (g, w, h) => { g.fillStyle = '#05070d'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(80,200,120,.5)'; g.fillRect(w * .35, h * .08, w * .3, h * .05); }); beyond.position.set(0, 1.2, -.4); beyond.rotation.y = 0; sd.add(beyond);
    faceTo(sd, HW0 - .04, DZ, 0, DZ); scene.add(sd); obj('stackdoor', sd, [4.8, DZ], '서고 문');
    return { fairy, slots, cartBooks, drawer, yarn, dleaf, rled, dk, glow, bookL };
  },
  objects: {
    beanbag(a) { a.toast('폭신폭신~ 하지만 또 잠들면 안 돼요!', 1600); },
    tent(a) {
      if (a.flag('tent')) return a.toast('텐트 안은 이제 비었어요.');
      a.setFlag('tent'); a.give('torch', '어두운 곳에서 골라 쓰면 앞을 비춰요.');
      a.look('⛺ 내 독서 텐트', '<div class="paper">가방 속에 <b>손전등</b>과 오늘 할 일 쪽지가 있어요.<br><i>“오늘 할 일: ① 책 읽는 밤 독서 ✔ ② 애벌레 관찰 상자 <b>뚜껑 만들기</b> ✔ (뚜껑이 없어서 종이 한 장으로 덮어 둠!) ③ 해 뜨면 해맞이 광장에서 반 친구들 만나기”</i><br><small>가방 바닥에 찢어진 종이 부스러기가 붙어 있어요. 저녁에 만든 <b>반짝이 풀 책갈피</b>도 있네요. 어쩐지 운동화에 반짝이 가루가 묻었더라.</small></div>', 'tent');
    },
    tags(a) { a.done('tags'); a.look('🏷️ 책 읽는 밤 참가자', `<div class="paper" style="text-align:center">명찰이 줄지어 붙어 있어요.<br><div style="display:inline-grid;grid-template-columns:repeat(8,1fr);gap:4px;margin:6px 0">${Array.from({ length: 24 }, (_, i) => `<span style="font-size:20px">${['🧒', '👧', '👦', '🧒🏻', '👧🏻', '👦🏻'][i % 6]}</span>`).join('')}</div><br><small>“모두 사이좋게, 텐트마다 <b>똑같은 수</b>로 나누어 자요!” — 사서 선생님</small></div>`, 'tags'); },
    book(a) { a.done('book'); a.look('📖 옛이야기 『도깨비 방망이』', '<div class="paper">책장이 저절로 넘어가며 파랗게 빛나요.<br><i>“…착한 나무꾼이 도깨비 방망이를 들고 ‘금 나와라, 뚝딱!’ 하자…”</i><br>그런데 <b>마지막 장</b>이 찢겨 나가고 없어요! 찢긴 자리가 삐뚤빼뚤해요.</div>', 'book'); },
    dokkaebi(a) {
      if (a.flag('stackdoor')) return a.toast('뚝딱이는 벌써 서고 안으로 쏙 날아갔어요.');
      a.done('dokkaebi'); a.look('👹 도깨비 뚝딱이', '<div class="paper">파란 꼬마 도깨비가 방망이를 흔들며 말해요.<br><i>“안녕! 난 옛이야기 책 속 <b>뚝딱이</b>야. 그런데 내 이야기 <b>마지막 장</b>이 없어져서 책으로 돌아갈 수가 없어! 해가 뜨면 나는 영영 사라진대. 😢<br>범인은 분명 <b>책벌레</b>야! 반짝이는 자국이 <b>서고</b> 쪽으로 나 있었거든. 서고 열쇠 카드는 사서 선생님이 <b>스마트 서가</b>에 넣어 두셨어.”</i></div>', 'dokkaebi');
    },
    townmap(a) { a.done('townmap'); a.look('🗺️ 우리 고장 지도', `<div class="paper" style="text-align:center">${mapSVG(false)}<br><small>동쪽 언덕 위에 <b>해맞이 광장</b>이 있어요. 해 뜨면 반 친구들이 거기 모이기로 했지요.</small></div>`, 'townmap'); },
    desk(a) {
      if (a.flag('desk')) return a.toast('서랍은 이미 열었어요.');
      a.lock({ type: 'number', title: '🗄️ 사서 책상 서랍', intro: '<div class="paper">서랍에 메모가 붙어 있어요.<br><i>“서랍 비밀번호: 오늘 <b>텐트 하나에서 잘 어린이 수</b>. (참가자 모두를 열람실 텐트에 똑같이 나누어요)”</i></div>', placeholder: '텐트 하나에 몇 명?', max: 3, answer: '6',
        wrong: v => { const s = String(v).trim(); return s === '28' ? '더하는 게 아니라 똑같이 나누는 거예요.' : s === '20' ? '빼는 게 아니라 똑같이 나누는 거예요.' : s === '96' ? '곱하는 게 아니라 나누는 거예요.' : s === '8' ? '텐트가 3개였나요? 열람실을 둘러보며 텐트를 다시 세어 봐요.' : s === '4' ? '그건 텐트 수예요. 한 텐트에 몇 명인지 구해요.' : s === '24' ? '그건 모든 어린이 수예요. 텐트에 똑같이 나누어 봐요.' : null; },
        ok: '딸깍! 서랍이 열렸어요.', onSolve: () => { a.setFlag('desk'); a.give('string', '튼튼한 실이에요. 무언가에 묶어 쓸 수 있을 것 같아요.'); setTimeout(() => a.look('🗄️ 서랍 속', '<div class="paper"><b>실타래</b>와 사서 선생님 메모가 있어요.<br><i>“서고 열쇠 카드는 <b>스마트 서가</b> 안에! 반납된 책 다섯 권을 <b>청구기호 순서</b>대로 꽂으면 나와요. 서고는 밤에 불이 꺼지니 꼭 <b>손전등</b>을 챙기세요.”</i></div>'), 1300); } });
    },
    cart(a) {
      if (a.flag('cart')) return a.toast('스마트 서가에 책을 다 꽂았어요.');
      a.lock({ type: 'order', title: '📚 스마트 서가', intro: '<div class="paper">반납 카트의 책 다섯 권을 <b>청구기호가 작은 것부터</b> 차례로 꽂아요.<br><small>청구기호는 책등 아래 붙은 번호예요. 앞의 수가 같으면 소수점 아래 숫자를 비교해요.</small></div>', items: CALL.map(([k, n, t]) => ({ k, n: `${n} 『${t}』`, e: '📘' })), order: ['c1', 'c2', 'c3', 'c4', 'c5'],
        ok: '삐빅! 스마트 서가에 불이 들어왔어요.', onSolve: () => { a.setFlag('cart'); a.give('keycard', '서고 문 옆 단말기에 대면 열려요.'); } });
    },
    stackdoor(a, sel) {
      if (a.flag('stackdoor')) { a.toast('깜깜한 서고로 들어가요.', 900); return setTimeout(() => a.goRoom(1), 400); }
      if (sel !== 'keycard') return a.toast(a.has('keycard') ? '💳 열쇠 카드를 골라 단말기에 대 봐요.' : '서고 문이 잠겨 있어요. 열쇠 카드가 필요해요.', 2200);
      a.take('keycard'); a.setFlag('stackdoor'); a.toast('삐빅! 철컥, 서고 문이 열렸어요. 뚝딱이가 먼저 쏙 들어가요!', 1800); setTimeout(() => a.next(), 1500);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0);
    r.fairy.forEach((b, i) => { b.material.emissiveIntensity = 1.0 + Math.sin(tt * 2 + i) * .6; });
    r.slots.forEach((s, i) => { s.material.emissive.set(a.flag('cart') ? 0x00e5ff : 0x000000); s.material.emissiveIntensity = a.flag('cart') ? .8 : 0; }); r.cartBooks.forEach(b => { b.visible = !a.flag('cart'); });
    r.drawer.position.z = a.flag('desk') ? Math.min(.75, r.drawer.position.z + dt) : .41; r.yarn.visible = !a.flag('desk');
    if (a.flag('stackdoor')) r.dleaf.rotation.y = Math.min(1.5, r.dleaf.rotation.y + dt * 1.4); r.rled.material.emissive.set(a.flag('stackdoor') ? 0x00e676 : 0xff1744);
    r.dk.g.visible = !a.flag('stackdoor'); r.dk.g.position.y = .5 + Math.sin(tt * 2) * .08; r.dk.arm.rotation.z = Math.sin(tt * 4) * .4; r.dk.head.rotation.z = Math.sin(tt * 1.5) * .1;
    r.glow.material.opacity = .2 + Math.sin(tt * 3) * .08; r.bookL.intensity = 3.5 + Math.sin(tt * 3) * 1;
  },
};

/* 우리 고장 지도 */
const ROUTES = [['도서관', '무지개 다리', '1 km 700 m'], ['무지개 다리', '해맞이 광장', '2 km 600 m'], ['도서관', '시장', '900 m'], ['시장', '해맞이 광장', '3 km 800 m']];
function townMap(g, w, h, dist) {
  g.fillStyle = '#e8f5e9'; g.fillRect(0, 0, w, h); g.fillStyle = '#90caf9'; g.fillRect(w * .5, 0, w * .07, h); g.fillStyle = '#c5e1a5'; g.beginPath(); g.ellipse(w * .85, h * .45, w * .12, h * .2, 0, 0, 7); g.fill();
  const P = { 도서관: [w * .15, h * .55], '무지개 다리': [w * .535, h * .45], 시장: [w * .3, h * .2], '해맞이 광장': [w * .85, h * .42] };
  g.strokeStyle = '#8d6e63'; g.lineWidth = 6; for (const [p, q] of ROUTES) { g.beginPath(); g.moveTo(...P[p]); g.lineTo(...P[q]); g.stroke(); }
  for (const [n, [x, y]] of Object.entries(P)) { g.fillStyle = n === '도서관' ? '#7e57c2' : n === '해맞이 광장' ? '#ff7043' : n === '시장' ? '#ffb300' : '#ec407a'; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); TXT(g, n, x, y + 24, 18, '#333'); }
  if (dist) for (const [p, q, d] of ROUTES) { const [x1, y1] = P[p], [x2, y2] = P[q]; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect((x1 + x2) / 2 - 42, (y1 + y2) / 2 - 12, 84, 22); TXT(g, d, (x1 + x2) / 2, (y1 + y2) / 2, 15, '#b71c1c'); }
  g.fillStyle = '#333'; const cx = w * .9, cy = h * .82; TXT(g, '북', cx, cy - 30, 16, '#c62828'); TXT(g, '남', cx, cy + 30, 16); TXT(g, '동', cx + 30, cy, 16); TXT(g, '서', cx - 30, cy, 16); g.strokeStyle = '#333'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy - 20); g.lineTo(cx, cy + 20); g.moveTo(cx - 20, cy); g.lineTo(cx + 20, cy); g.stroke();
}
function mapSVG(dist) {
  const P = { 도서관: [45, 110], '무지개 다리': [160, 90], 시장: [90, 40], '해맞이 광장': [255, 84] }; const col = { 도서관: '#7e57c2', '해맞이 광장': '#ff7043', 시장: '#ffb300', '무지개 다리': '#ec407a' };
  let s = `<svg viewBox="0 0 300 200" width="100%" style="max-width:420px;background:#e8f5e9;border-radius:8px"><rect x="150" y="0" width="20" height="200" fill="#90caf9"/><ellipse cx="255" cy="90" rx="36" ry="40" fill="#c5e1a5"/>`;
  for (const [p, q, d] of ROUTES) { const [x1, y1] = P[p], [x2, y2] = P[q]; s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8d6e63" stroke-width="4"/>`; if (dist) s += `<rect x="${(x1 + x2) / 2 - 30}" y="${(y1 + y2) / 2 - 9}" width="60" height="16" rx="3" fill="#fff"/><text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 3}" font-size="10" text-anchor="middle" fill="#b71c1c">${d}</text>`; }
  for (const [n, [x, y]] of Object.entries(P)) s += `<circle cx="${x}" cy="${y}" r="8" fill="${col[n]}"/><text x="${x}" y="${y + 20}" font-size="11" text-anchor="middle">${n}</text>`;
  return s + '<text x="275" y="150" font-size="11" text-anchor="middle" fill="#c62828">북↑</text><text x="275" y="190" font-size="10" text-anchor="middle">동 →</text></svg>';
}

/* ---------- 방 2 : 비밀 서고 ---------- */
const HW1 = 1.8, HD1 = 8, H1 = 4.2;
const room2 = {
  id: 'stacks', name: '비밀 서고', bounds: { type: 'rect', hw: HW1 - .5, hd: HD1 - .5 }, start: { x: 0, z: 5.9, yaw: 0 }, backStart: { x: 0, z: -5.6, yaw: Math.PI }, bg: 0x030408, exposure: 1.3,
  models: [],
  decoys: ['crank'],
  sparkY: { scibox: 1.6, gap: 1.0, trail: .6, crank: 1.8, stairdoor: 2.7, backdoor: 2.7 },
  intro: '🔦 <b>비밀 서고</b><br>천장까지 닿는 책장이 끝없이 늘어선 좁고 긴 서고예요. 불이 꺼져 있어 깜깜해요! 소지품에서 <b>손전등</b>을 골라 비추며 걸어요.',
  hints: ['서고는 깜깜해요. 소지품에서 <b>손전등</b>을 골라 비추며 다녀요. <b>실험 상자</b> 뚜껑의 나침반 그림을 봐요. 다른 극끼리는 끌어당기고, 같은 극끼리는 밀어내요.', '<b>막대자석</b>과 <b>실타래</b>를 합쳐 자석 낚싯대를 만들어요(실타래는 열람실 사서 책상 서랍에 있어요). 책장 틈에 떨어진 물건 중 <b>철</b>로 된 것만 자석에 붙어요.', '나침반 바늘: <b>⬅️ ⬆️ ➡️ ⬇️</b>. 낚싯대로 <b>쇠 열쇠, 클립, 쇠못</b>을 골라요. 쇠 열쇠로 북쪽 끝 나선 계단 문을 열어요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW1 * 2, HD1 * 2), M(0xffffff, { r: .8, map: ctex(128, 128, (g, w, h) => { g.fillStyle = '#5d5d66'; g.fillRect(0, 0, w, h); g.strokeStyle = '#44444c'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } }, [1, 8]) })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(HW1 * 2, HD1 * 2), M(0x202028, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H1; scene.add(ce);
    for (const [z, ry] of [[-HD1, 0], [HD1, Math.PI]]) scene.add(plane(c, HW1 * 2, H1, M(0x3a3a44, { r: .9 }), 0, H1 / 2, z, ry));
    // 천장까지 닿는 책장 (양쪽)
    const bt = [bookTex(c, 6, 3), bookTex(c, 6, 7), bookTex(c, 6, 11)];
    for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const z = -HD1 + 1 + i * 2; const u = new THREE.Group(); u.add(at(box(.6, H1 - .1, 1.96, M(0x6d4c41, { r: .7 })), 0, (H1 - .1) / 2, 0)); const face = plane(c, 1.9, H1 - .3, M(0xffffff, { map: bt[(i + (s > 0 ? 1 : 0)) % 3], r: .85 }), -s * .305, (H1 - .1) / 2, 0, -s * Math.PI / 2); u.add(face); u.position.set(s * (HW1 - .3), 0, z); scene.add(u); u.add(at(label(c, .5, .2, `${s < 0 ? 'ㄱ' : 'ㄴ'}-${i + 1}`, '#fffde7', '#37474f', 50), -s * .31, H1 - .35, 0)); u.children[u.children.length - 1].rotation.y = -s * Math.PI / 2; }
    for (const s of [-1, 1]) for (let z = -HD1 + .3; z <= HD1 - .3; z += .5) col(s * (HW1 - .2), z, .3);
    scene.add(new THREE.HemisphereLight(0x6070a0, 0x202030, .45)); scene.add(new THREE.AmbientLight(0x2a2a3a, .25));
    const nl = []; for (const z of [-5, 0, 5]) { const L = new THREE.PointLight(0x5c7cff, 2.2, 5, 1.4); L.position.set(0, .4, z); scene.add(L); scene.add(at(box(.18, .06, .04, M(0x5c7cff, { e: 0x5c7cff, ei: 1.5 })), -HW1 + .62, .35, z)); nl.push(L); }
    // 나선 계단 문 (북쪽 끝) + 비상구 등
    const sd = new THREE.Group(); const leaf = new THREE.Group(); leaf.position.set(-.6, 0, 0); sd.add(leaf); leaf.add(at(box(1.2, 2.3, .08, M(0x795548, { r: .6 })), .6, 1.15, 0)); for (let k = 0; k < 4; k++) leaf.add(at(box(1.1, .04, .1, M(0x4e342e)), .6, .4 + k * .55, .01)); const lockM = at(box(.16, .22, .08, M(0x9e9e9e, { m: .4, r: .4 })), 1.0, 1.1, .07); leaf.add(lockM); leaf.add(at(cyl(.025, .025, .06, M(0x111111), 8), 1.0, 1.08, .11)); leaf.children[leaf.children.length - 1].rotation.x = Math.PI / 2;
    sd.add(at(label(c, 1.2, .26, '나선 계단 ↑ 하늘 열람실', '#2e7d32', '#fff', 30), 0, 2.6, .02)); const exitL = new THREE.PointLight(0x40ff80, 2.5, 4, 1.3); exitL.position.set(0, 2.6, .5); sd.add(exitL);
    const stair = screen(c, 1.2, 2.3, 128, 240, (g, w, h) => { g.fillStyle = '#120c06'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8d6e63'; g.lineWidth = 6; for (let i = 0; i < 9; i++) { const y = h - i * 26; g.beginPath(); g.ellipse(w / 2, y, 40 - i, 8, 0, Math.PI * .1 + i * .4, Math.PI * .9 + i * .4); g.stroke(); } g.fillStyle = 'rgba(255,180,120,.45)'; g.fillRect(0, 0, w, 30); }); stair.position.set(0, 1.15, -.3); sd.add(stair);
    faceTo(sd, 0, -HD1 + .05, 0, 0); scene.add(sd); obj('stairdoor', sd, [0, -6.6], '나선 계단 문');
    const bd = new THREE.Group(); bd.add(at(box(1.2, 2.3, .08, M(0x455a64, { r: .5 })), 0, 1.15, 0)); bd.add(at(label(c, .9, .22, '← 열람실', '#fff', '#37474f', 40), 0, 1.75, .05)); faceTo(bd, 0, HD1 - .05, 0, 0); scene.add(bd); obj('backdoor', bd, [0, 6.9], '열람실 가는 문');
    // 북카트 위 과학 실험 상자
    const cb = new THREE.Group(); cb.add(at(box(.5, .06, .9, M(0x90a4ae)), 0, .75, 0)); cb.add(at(box(.5, .06, .9, M(0x90a4ae)), 0, .3, 0)); for (const [x, z] of [[-.22, -.42], [.22, -.42], [-.22, .42], [.22, .42]]) cb.add(at(cyl(.02, .02, .75, M(0x607d8b), 4), x, .4, z));
    const sbox = new THREE.Group(); sbox.position.y = .78; cb.add(sbox); sbox.add(at(box(.42, .2, .6, M(0xff7043, { r: .6 })), 0, .1, 0)); const lid = new THREE.Group(); lid.position.set(-.21, .2, 0); sbox.add(lid); const lidTop = screen(c, .42, .6, 168, 240, (g, w, h) => compassDraw(g, w, h)); lidTop.rotation.x = -Math.PI / 2; lidTop.rotation.z = -Math.PI / 2; lidTop.position.set(.21, .012, 0); lid.add(at(box(.44, .02, .62, M(0xf4511e)), .21, 0, 0)); lid.add(lidTop);
    const magM = new THREE.Group(); magM.position.set(0, .12, 0); sbox.add(magM); magM.add(at(box(.08, .06, .14, M(0xe53935)), 0, 0, -.07)); magM.add(at(box(.08, .06, .14, M(0x1e88e5)), 0, 0, .07));
    cb.position.set(.75, 0, 2.6); scene.add(cb); obj('scibox', cb, [-.2, 2.6], '과학 실험 상자'); col(.85, 2.35, .3); col(.85, 2.85, .3);
    // 책장 틈 (서쪽, 바닥)
    const gp = new THREE.Group(); gp.add(at(box(.08, .5, .9, M(0x1a1a1a)), 0, .25, 0)); const glint = at(sph(.05, M(0xffffff, { e: 0xfff59d, ei: 0 }), 8), .05, .1, .1); gp.add(glint); gp.add(at(label(c, .5, .14, '책장 틈', '#263238', '#b0bec5', 40), .06, .62, 0)); gp.children[gp.children.length - 1].rotation.y = Math.PI / 2;
    gp.position.set(-HW1 + .6, 0, -3.6); scene.add(gp); obj('gap', gp, [-.3, -3.6], '책장 틈');
    // 책벌레 자국 (손전등을 비춰야 반짝)
    const trail = new THREE.Group(); const tm = new THREE.MeshStandardMaterial({ color: 0xc0ffd0, emissive: 0x80ffb0, emissiveIntensity: 0, transparent: true, opacity: .15, roughness: .2 }); for (let i = 0; i < 26; i++) { const z = 5.2 - i * .42, x = Math.sin(i * .7) * .35; const d = new THREE.Mesh(new THREE.CircleGeometry(.07 + (i % 3) * .015, 10), tm); d.rotation.x = -Math.PI / 2; d.position.set(x, .012, z); trail.add(d); } scene.add(trail); obj('trail', trail, [0, 1.0], '반짝이는 자국');
    // 이동식 서가 손잡이 (헛다리)
    const cr = new THREE.Group(); const wheel = new THREE.Mesh(new THREE.TorusGeometry(.28, .03, 8, 24), M(0xb0bec5, { r: .4 })); cr.add(wheel); for (let i = 0; i < 3; i++) { const sp = at(cyl(.015, .015, .56, M(0xb0bec5), 4), 0, 0, 0); sp.rotation.z = i * Math.PI / 3; cr.add(sp); } cr.add(at(cyl(.03, .03, .2, M(0x455a64), 6), .2, .2, .1)); cr.position.set(HW1 - .58, 1.3, -1.2); cr.rotation.y = -Math.PI / 2; scene.add(cr); obj('crank', cr, [.4, -1.2], '이동식 서가 손잡이');
    return { leaf, magM, lid, glint, tm, wheel, nl };
  },
  objects: {
    backdoor(a) { a.toast('열람실로 돌아가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    crank(a, sel) { a.toast('끄응… 손잡이를 돌려도 책장이 꿈쩍도 안 해요. 너무 무거워요!', 2000); },
    trail(a, sel) {
      if (sel !== 'torch') return a.toast('바닥에 뭔가 있는 것 같은데… 너무 어두워요. 🔦 손전등을 골라 비춰 봐요.', 2200);
      a.done('trail'); a.look('✨ 반짝이는 자국', '<div class="paper">손전등을 비추니 바닥에 <b>반짝이는 점</b>들이 꼬불꼬불 북쪽으로 이어져요.<br>뚝딱이가 속삭여요: <i>“봐, 책벌레 자국이야! 나선 계단 쪽으로 갔어!”</i><br><small>…그런데 자세히 보니 벌레 자국이 아니라 <b>반짝이 가루</b> 같아요. 어디서 많이 본 반짝이인데…?</small></div>');
    },
    scibox(a, sel) {
      if (a.flag('scibox')) return a.toast('실험 상자는 비었어요.');
      if (sel !== 'torch' && !a.flag('litbox')) return a.toast('카트 위에 상자가 있는데 깜깜해서 뚜껑 그림이 안 보여요. 🔦 손전등을 골라 비춰 봐요.', 2400);
      a.setFlag('litbox');
      a.lock({ type: 'dir', title: '🧭 과학 실험 상자', intro: `<div class="paper" style="text-align:center">뚜껑에 막대자석과 나침반 그림 네 개가 있어요. <i>“나침반 바늘의 <b style="color:#e53935">빨간 N극</b>이 가리키는 쪽을 차례대로 누르면 열려요.”</i><br>${compassSVG()}<br><small>같은 극끼리는 밀어내고, 다른 극끼리는 끌어당겨요.</small></div>`, answer: ['left', 'up', 'right', 'down'],
        ok: '딸깍! 실험 상자가 열렸어요.', onSolve: () => { a.setFlag('scibox'); a.give('magnet', '빨간 쪽이 N극, 파란 쪽이 S극이에요.'); } });
    },
    gap(a, sel) {
      if (a.flag('gap')) return a.toast('책장 틈에는 이제 지우개랑 연필만 남았어요.');
      if (sel === 'magrod') {
        if (!a.flag('litgap')) return a.toast('깜깜해서 어디에 내려야 할지 모르겠어요. 먼저 🔦 손전등으로 비춰 봐요.', 2200);
        return a.lock({ type: 'pick', title: '🎣 자석 낚싯대', intro: '<div class="paper">책장 틈으로 자석 낚싯대를 내려요. <b>자석에 붙어서 딸려 올라올 물건</b>을 모두 골라요.</div>', items: [{ k: 'key', n: '쇠 열쇠', e: '🗝️' }, { k: 'clip', n: '철 클립', e: '📎' }, { k: 'nail', n: '쇠못', e: '🔩' }, { k: 'coin', n: '10원 동전', e: '🪙' }, { k: 'ruler', n: '플라스틱 자', e: '📏' }, { k: 'eraser', n: '고무 지우개', e: '🧽' }, { k: 'pencil', n: '나무 연필', e: '✏️' }, { k: 'can', n: '알루미늄 캔 따개', e: '🥫' }], need: ['key', 'clip', 'nail'],
          ok: '착! 철로 된 물건들이 자석에 붙어 올라왔어요.', onSolve: () => { a.setFlag('gap'); a.take('magrod'); a.give('ironkey', '‘나선 계단’이라고 새겨져 있어요.'); } });
      }
      if (sel !== 'torch' && !a.flag('litgap')) return a.toast('바닥 가까이 좁은 틈이 있어요. 깜깜해서 안이 안 보여요. 🔦 손전등을 골라 비춰 봐요.', 2400);
      a.setFlag('litgap'); a.done('litgap');
      a.look('🔦 책장 틈', '<div class="paper">손전등을 비추니 좁은 틈 안쪽에 물건들이 떨어져 있어요.<br>🗝️ 쇠 열쇠(‘나선 계단’) · 📎 클립 · 🔩 쇠못 · 🪙 10원 동전 · 📏 플라스틱 자 · 🧽 지우개 · ✏️ 연필 · 🥫 캔 따개<br>틈이 너무 좁아서 손이 안 들어가요. <b>자석</b>으로 끌어올릴 수 있다면…</div>');
    },
    stairdoor(a, sel) {
      if (a.flag('stairdoor')) { a.toast('나선 계단을 빙글빙글 올라가요.', 900); return setTimeout(() => a.goRoom(2), 400); }
      if (sel !== 'ironkey') return a.toast(a.has('ironkey') ? '🗝️ 쇠 열쇠를 골라서 열어 봐요.' : '오래된 쇠 자물쇠가 걸려 있어요. 쇠 열쇠가 필요해요.', 2200);
      a.take('ironkey'); a.setFlag('stairdoor'); a.toast('철컥! 문이 열리고 위에서 주황빛이 새어 들어와요.', 1700); setTimeout(() => a.next(), 1500);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); const lit = a.sel === 'torch'; if (!a.flag('done:backdoor')) a.done('backdoor');
    r.tm.emissiveIntensity = lit ? 1.4 + Math.sin(tt * 6) * .4 : 0; r.tm.opacity = lit ? .9 : .12;
    r.glint.material.emissiveIntensity = a.flag('gap') ? 0 : lit ? 1.5 + Math.sin(tt * 8) : 0; r.glint.visible = !a.flag('gap');
    if (a.flag('scibox')) r.lid.rotation.z = Math.min(1.8, r.lid.rotation.z + dt * 2); r.magM.visible = !a.flag('scibox');
    if (a.flag('stairdoor')) r.leaf.rotation.y = Math.max(-1.5, r.leaf.rotation.y - dt * 1.4);
  },
};
/* 나침반 문제 그림 */
const CMP = [[{ n: 'left', o: 'h' }, 'right'], [{ n: 'top', o: 'v' }, 'below'], [{ n: 'right', o: 'h' }, 'right'], [{ n: 'bottom', o: 'v' }, 'above']];
function magnetSVG(x, y, horiz, nFirst) { const w = horiz ? 70 : 24, h = horiz ? 24 : 70; const a = horiz ? `<rect x="${x}" y="${y}" width="35" height="24" fill="${nFirst ? '#e53935' : '#1e88e5'}"/><rect x="${x + 35}" y="${y}" width="35" height="24" fill="${nFirst ? '#1e88e5' : '#e53935'}"/><text x="${x + 17}" y="${y + 17}" font-size="14" fill="#fff" text-anchor="middle">${nFirst ? 'N' : 'S'}</text><text x="${x + 52}" y="${y + 17}" font-size="14" fill="#fff" text-anchor="middle">${nFirst ? 'S' : 'N'}</text>` : `<rect x="${x}" y="${y}" width="24" height="35" fill="${nFirst ? '#e53935' : '#1e88e5'}"/><rect x="${x}" y="${y + 35}" width="24" height="35" fill="${nFirst ? '#1e88e5' : '#e53935'}"/><text x="${x + 12}" y="${y + 23}" font-size="14" fill="#fff" text-anchor="middle">${nFirst ? 'N' : 'S'}</text><text x="${x + 12}" y="${y + 58}" font-size="14" fill="#fff" text-anchor="middle">${nFirst ? 'S' : 'N'}</text>`; return a; }
const compassQ = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="16" fill="#fff" stroke="#555" stroke-width="2"/><text x="${cx}" y="${cy + 6}" font-size="18" text-anchor="middle" fill="#888">?</text>`;
function compassSVG() {
  const cell = (i, inner) => `<g transform="translate(${(i % 2) * 150},${Math.floor(i / 2) * 120})"><rect x="4" y="4" width="142" height="112" rx="10" fill="#fffde7" stroke="#bbb"/><circle cx="20" cy="22" r="11" fill="#ff7043"/><text x="20" y="27" font-size="13" fill="#fff" text-anchor="middle">${i + 1}</text>${inner}</g>`;
  return `<svg viewBox="0 0 300 240" width="100%" style="max-width:360px">${cell(0, magnetSVG(30, 48, true, true) + compassQ(122, 60))}${cell(1, magnetSVG(63, 10, false, true) + compassQ(75, 99))}${cell(2, magnetSVG(30, 48, true, false) + compassQ(122, 60))}${cell(3, magnetSVG(63, 42, false, false) + compassQ(75, 22))}</svg>`;
}
function compassDraw(g, w, h) { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); TXT(g, '나침반 문제', w / 2, 18, 18, '#bf360c'); for (let i = 0; i < 4; i++) { const y = 40 + i * 50; g.fillStyle = '#e53935'; g.fillRect(20, y, 40, 16); g.fillStyle = '#1e88e5'; g.fillRect(60, y, 40, 16); g.strokeStyle = '#555'; g.lineWidth = 2; g.beginPath(); g.arc(130, y + 8, 12, 0, 7); g.stroke(); TXT(g, '?', 130, y + 9, 14, '#888'); } }

/* ---------- 방 3 : 하늘 열람실 (꼭대기, 동쪽에 둥근 유리 돌출창) ---------- */
const BX = 3.0, BR = 2.5, H2 = 3.4;
const room3 = {
  id: 'sky', name: '하늘 열람실', bounds: { type: 'rect', hw: 5.5, hd: 4 }, start: { x: -3.8, z: 0, yaw: -Math.PI / 2 }, bg: 0x1a1030, exposure: 1.12,
  models: ['telescope'],
  decoys: ['telescope'],
  sparkY: { dokk3: 2.0, box: 1.5, plane: 1.5, map3: 1.6, telescope: 2.0, back3: 2.6 },
  intro: '🌅 <b>하늘 열람실</b><br>나선 계단 꼭대기에 둥근 유리창이 있는 열람실이 있어요. 창밖으로 우리 고장이 내려다보이고, 동쪽 하늘이 벌써 주황빛이에요. 뚝딱이가 발을 동동 굴러요!',
  hints: ['<b>애벌레 관찰 상자</b>를 덮은 종이를 자세히 봐요. 상자 자물쇠는 배추흰나비 한살이의 단계와 특징을 짝지어야 열려요.', '찾은 <b>마지막 장</b>을 골라 뚝딱이에게 줘요. 그다음 <b>종이비행기</b>에 고장 지도에서 해맞이 광장까지 <b>가장 가까운 길</b>의 거리를 넣어요. 1000 m = 1 km예요.', '알 – 옥수수 모양의 작은 노란 알 / 애벌레 – 배춧잎을 먹으며 허물을 벗어요 / 번데기 – 먹지도 움직이지도 않아요 / 어른벌레 – 날개 4장, 다리 6개. 거리: 1 km 700 m + 2 km 600 m = <b>4 km 300 m</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj, MD } = c;
    const W = new THREE.Group(); scene.add(W);
    // 하늘 (W 밖)
    const sky = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, map: ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a1446'); gr.addColorStop(.3, '#4a3a8a'); gr.addColorStop(.44, '#e07a8a'); gr.addColorStop(.5, '#ffb070'); gr.addColorStop(.52, '#5a4a60'); gr.addColorStop(1, '#2a2030'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const sg = g.createRadialGradient(w * .5, h * .5, 4, w * .5, h * .5, w * .18); sg.addColorStop(0, 'rgba(255,230,150,.9)'); sg.addColorStop(1, 'rgba(255,160,90,0)'); g.fillStyle = sg; g.fillRect(0, 0, w, h); for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.2, .8)})`; g.fillRect(rnd(0, w), rnd(0, h * .25), 2, 2); } }) }));
    scene.add(sky);
    const sun = at(sph(3.2, new THREE.MeshBasicMaterial({ color: 0xffd27a }), 24), 54, -2.5, 6); scene.add(sun);
    // 고장 마을 (W 안, 아래쪽 12 m)
    const GY = -12; const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 80), M(0x6b8f4e, { r: 1 })); ground.rotation.x = -Math.PI / 2; ground.position.set(32, GY, 0); W.add(ground);
    const river = new THREE.Mesh(new THREE.PlaneGeometry(5, 80), M(0x4fa3e0, { r: .3, e: 0x0d2a44, ei: .5 })); river.rotation.x = -Math.PI / 2; river.position.set(24, GY + .02, 0); W.add(river);
    for (const [x0, z0, x1, z1] of [[0, 1, 60, 1], [12, -30, 12, 30], [36, -30, 36, 30]]) { const rd = new THREE.Mesh(new THREE.PlaneGeometry(Math.hypot(x1 - x0, z1 - z0), 2.2), M(0x8a8a8a, { r: .9 })); rd.rotation.x = -Math.PI / 2; rd.rotation.z = -Math.atan2(z1 - z0, x1 - x0); rd.position.set((x0 + x1) / 2, GY + .03, (z0 + z1) / 2); W.add(rd); }
    const rb = new THREE.Group(); ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#5e35b1'].forEach((cl, i) => { const t = new THREE.Mesh(new THREE.TorusGeometry(3.6 - i * .18, .09, 6, 24, Math.PI), M(new THREE.Color(cl).getHex(), { e: new THREE.Color(cl).getHex(), ei: .4 })); rb.add(t); }); rb.rotation.y = Math.PI / 2; rb.position.set(24, GY, 1); W.add(rb); W.add(at(box(6, .3, 2.2, M(0xbcaaa4)), 24, GY + .4, 1));
    const roofC = [0xc62828, 0x1565c0, 0x2e7d32, 0x6a1b9a, 0xef6c00, 0x00838f];
    for (let i = 0; i < 34; i++) { let x = rnd(7, 46), z = rnd(-26, 26); if (Math.abs(x - 24) < 4.5 || Math.abs(z - 1) < 2.5 || Math.abs(x - 12) < 2 || Math.abs(x - 36) < 2 || Math.hypot(x - 50, z - 4) < 9) continue; const hh = rnd(1.5, 3.5); W.add(at(box(2.2, hh, 2.2, M(0xf5f0e6, { r: .8 })), x, GY + hh / 2, z)); const rf = new THREE.Mesh(new THREE.ConeGeometry(1.8, 1.1, 4), M(roofC[i % 6], { r: .7 })); rf.position.set(x, GY + hh + .55, z); rf.rotation.y = Math.PI / 4; W.add(rf); }
    const school = new THREE.Group(); school.add(at(box(9, 4, 4, M(0xffe0b2, { r: .8 })), 0, 2, 0)); school.add(at(box(2, 7, 2, M(0xffcc80)), 0, 3.5, 0)); school.add(at(cyl(.7, .7, .1, M(0xffffff), 16), 0, 6, 1.02)); school.children[school.children.length - 1].rotation.x = Math.PI / 2; school.add(at(label(c, 3, .7, '우리 학교', '#ffffff', '#e65100', 60), 0, 4.6, 2.02)); school.position.set(31, GY, -14); school.rotation.y = -Math.PI / 2; W.add(school);
    for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(1.0, .8, 4), M([0xff7043, 0xffd54f, 0x4fc3f7, 0xba68c8, 0x81c784][i])); t.position.set(15 + (i % 3) * 2.2, GY + 1.4, -10 + Math.floor(i / 3) * 2.2); W.add(t); W.add(at(cyl(.05, .05, 1.2, M(0x777777), 4), 15 + (i % 3) * 2.2, GY + .6, -10 + Math.floor(i / 3) * 2.2)); }
    W.add(at(label(c, 3, .7, '시장', '#ffb300', '#fff', 70), 17, GY + 3, -8.5));
    for (let i = 0; i < 40; i++) { const x = rnd(6, 60), z = rnd(-30, 30); if (Math.abs(x - 24) < 3.5 || Math.abs(z - 1) < 2) continue; W.add(at(sph(rnd(.6, 1.2), M(0x3f7d3a, { r: 1 }), 8), x, GY + 1.2, z)); }
    // 해맞이 광장 (동쪽 언덕)
    const hill = at(sph(9, M(0x8bc34a, { r: 1 }), 24), 50, GY - 4.6, 4); hill.scale.y = .8; W.add(hill); const HT = GY - 4.6 + 9 * .8;
    const plazaD = at(cyl(3.2, 3.2, .1, M(0xffe0b2, { r: .8 }), 24), 50, HT + .05, 4); W.add(plazaD);
    const kids = []; for (let i = 0; i < 7; i++) { const an = i * .38 - 1.14; const k = new THREE.Group(); k.add(at(cyl(.22, .26, .7, M([0xef5350, 0x42a5f5, 0xffca28, 0x66bb6a, 0xab47bc, 0xff7043, 0x26c6da][i], { r: .7 }), 8), 0, .35, 0)); k.add(at(sph(.2, M(0xffcc99), 10), 0, .9, 0)); const arm = at(cyl(.05, .05, .5, M(0xffcc99), 4), 0, 1.0, .25); arm.rotation.x = .6; k.add(arm); k.position.set(50 + Math.cos(an) * 2.3, HT + .1, 4 + Math.sin(an) * 2.3); k.rotation.y = -Math.PI / 2 + an; W.add(k); kids.push(arm); }
    const ban = label(c, 5, 1.0, '해맞이 광장 · 어서 와!', '#ff7043', '#fff', 46); ban.position.set(53.4, HT + 2.3, 4); ban.rotation.y = -Math.PI / 2; W.add(ban); for (const s of [-1, 1]) W.add(at(cyl(.06, .06, 3.3, M(0x795548), 4), 53.4, HT + 1.0, 4 + s * 2.5));
    // 도서관 건물 (이 방 아래)
    W.add(at(box(10, 12, 9, M(0xd7ccc8, { r: .9 })), -1.2, GY + 6, 0)); for (let y = 0; y < 3; y++) for (let k = 0; k < 4; k++) W.add(at(box(.05, 1.4, 1.4, M(0xffe082, { e: 0x664400, ei: .6 })), 3.82, GY + 2 + y * 3.4, -3 + k * 2));
    // 방: 바닥, 벽, 천장
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 8), M(0xffffff, { r: .7, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#a1764a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { g.fillStyle = `rgba(60,30,10,${rnd(.08, .2)})`; g.fillRect(0, i * 16, w, 2); } }, [3, 3]) })); fl.rotation.x = -Math.PI / 2; fl.position.set(-1.25, 0, 0); W.add(fl);
    const bayF = new THREE.Mesh(new THREE.CircleGeometry(BR, 40, -Math.PI / 2, Math.PI), M(0xffffff, { r: .7, map: fl.material.map })); bayF.rotation.x = -Math.PI / 2; bayF.position.set(BX, .002, 0); W.add(bayF);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 8), M(0x5d4037, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.set(-1.25, H2, 0); W.add(ce);
    const wallM = M(0xffffff, { r: .85, map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#efe3d0'; g.fillRect(0, 0, w, h); g.fillStyle = '#d7c4a8'; g.fillRect(0, h * .62, w, 6); }, [4, 1]) });
    W.add(plane(c, 8.5, H2, wallM, -1.25, H2 / 2, -4, 0)); W.add(plane(c, 8.5, H2, wallM, -1.25, H2 / 2, 4, Math.PI)); W.add(plane(c, 8, H2, wallM, -5.5, H2 / 2, 0, Math.PI / 2)); for (const s of [-1, 1]) W.add(plane(c, 1.5, H2, wallM, BX, H2 / 2, s * 3.25, -Math.PI / 2));
    W.add(at(box(.3, H2, .3, M(0x8d6e63)), BX, H2 / 2, BR)); W.add(at(box(.3, H2, .3, M(0x8d6e63)), BX, H2 / 2, -BR));
    // 돌출창 유리 (열리면 양옆으로 젖혀짐)
    const panes = []; const NP = 8; const glassM = new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: .16, roughness: .05, side: THREE.DoubleSide, depthWrite: false }); const frM = M(0x8d6e63, { r: .6 });
    for (let i = 0; i < NP; i++) { const a0 = -Math.PI / 2 + i * Math.PI / NP, a1 = a0 + Math.PI / NP; const p0 = [BX + Math.cos(a0) * BR, Math.sin(a0) * BR], p1 = [BX + Math.cos(a1) * BR, Math.sin(a1) * BR]; const dx = p1[0] - p0[0], dz = p1[1] - p0[1], len = Math.hypot(dx, dz); const holder = new THREE.Group(); holder.position.set(p0[0], 0, p0[1]); holder.rotation.y = Math.atan2(-dz, dx); const gl = new THREE.Mesh(new THREE.PlaneGeometry(len, H2 - .75), glassM); gl.position.set(len / 2, (H2 - .75) / 2 + .5, 0); holder.add(gl); holder.add(at(box(.07, H2 - .2, .07, frM), 0, (H2 - .2) / 2, 0)); holder.add(at(box(len, .06, .05, frM), len / 2, H2 - .23, 0)); holder.add(at(box(len, .5, .06, M(0xa1887f, { r: .6 })), len / 2, .25, 0)); W.add(holder); panes.push(holder); }
    const bayRoof = new THREE.Mesh(new THREE.CircleGeometry(BR + .1, 40, -Math.PI / 2, Math.PI), M(0x5d4037, { side: THREE.DoubleSide })); bayRoof.rotation.x = Math.PI / 2; bayRoof.position.set(BX, H2, 0); W.add(bayRoof);
    for (let a = -Math.PI / 2 + .15; a <= Math.PI / 2 - .1; a += .3) col(BX + Math.cos(a) * (BR + .05), Math.sin(a) * (BR + .05), .25); for (const s of [-1, 1]) for (let z = BR + .2; z <= 3.9; z += .45) col(BX + .1, s * z, .25);
    W.add(new THREE.HemisphereLight(0xffe6d0, 0x504060, .8)); W.add(new THREE.AmbientLight(0x50404a, .4)); const sunL = new THREE.PointLight(0xffb070, 6, 14, 1.2); sunL.position.set(BX + 1.5, 2.4, 0); W.add(sunL); for (const [x, z] of [[-3.5, -1.5], [-1, 1.8]]) { const L = new THREE.PointLight(0xffe2b8, 6.5, 8, 1.25); L.position.set(x, H2 - .5, z); W.add(L); }
    // 책장 (북·남쪽 벽)
    for (const [z, ry] of [[-3.75, 0], [3.75, Math.PI]]) for (const x of [-4.4, -2.4]) { const u = new THREE.Group(); u.add(at(box(1.9, 2.4, .45, M(0x8d6e63, { r: .7 })), 0, 1.2, 0)); u.add(plane(c, 1.82, 2.3, M(0xffffff, { map: bookTex(c, 5, Math.round(x * 3 + z)), r: .85 }), 0, 1.2, .226)); u.position.set(x, 0, z); u.rotation.y = ry; W.add(u); }
    for (let x = -5.3; x <= -1.4; x += .45) { col(x, -3.75, .3); col(x, 3.75, .3); }
    // 뒤로 가는 문 (서쪽)
    const bk = new THREE.Group(); bk.add(at(box(1.2, 2.3, .08, M(0x795548, { r: .6 })), 0, 1.15, 0)); bk.add(at(label(c, 1.0, .22, '↓ 나선 계단', '#fff', '#5d4037', 40), 0, 1.8, .05)); faceTo(bk, -5.45, 0, 0, 0); W.add(bk); obj('back3', bk, [-4.8, 0], '나선 계단');
    // 애벌레 관찰 상자 (탁자 위)
    const tb = new THREE.Group(); tb.add(at(box(1.4, .06, .8, M(0xbcaaa4, { r: .6 })), 0, .78, 0)); for (const [x, z] of [[-.6, -.32], [.6, -.32], [-.6, .32], [.6, .32]]) tb.add(at(cyl(.035, .035, .76, M(0x795548), 6), x, .39, z));
    const tank = new THREE.Group(); tank.position.y = .81; tb.add(tank); tank.add(at(box(.62, .42, .4, new THREE.MeshStandardMaterial({ color: 0xd8f0ff, transparent: true, opacity: .3, roughness: .1 })), 0, .21, 0)); tank.add(at(box(.64, .04, .42, M(0x6d4c41)), 0, .01, 0));
    const leaf = at(sph(.16, M(0x7cb342, { r: .8 }), 10), -.1, .1, 0); leaf.scale.set(1.4, .25, 1); tank.add(leaf); const pupa = at(sph(.045, M(0xa5d6a7, { r: .7 }), 8), .12, .22, 0); pupa.scale.set(.7, 1.6, .7); tank.add(pupa); tank.add(at(cyl(.003, .003, .2, M(0xffffff), 3), .12, .33, 0));
    const paperLid = at(box(.66, .01, .44, M(0xfff8e1, { r: .9, map: ctex(128, 96, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); g.fillStyle = '#8d6e63'; for (let i = 0; i < 8; i++) g.fillRect(10, 10 + i * 10, w - 20, 3); g.strokeStyle = '#a1887f'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, h - 8); for (let x = 0; x < w; x += 8) g.lineTo(x, h - 8 + (x % 16 ? 5 : -3)); g.stroke(); }) })), 0, .425, 0); tank.add(paperLid);
    tank.add(at(label(c, .4, .1, '관찰 당번: 나', '#fff59d', '#5d4037', 36), 0, .22, .205)); const clasp = at(box(.12, .1, .03, M(0xffb300, { m: .3 })), .2, .4, .215); tank.add(clasp);
    const fly = new THREE.Group(); fly.visible = false; const wingM = M(0xfafafa, { side: THREE.DoubleSide, r: .6, map: ctex(64, 64, (g, w, h) => { g.fillStyle = '#fafafa'; g.fillRect(0, 0, w, h); g.fillStyle = '#333'; g.beginPath(); g.arc(w * .7, h * .35, 5, 0, 7); g.fill(); g.fillRect(w * .85, 0, w * .15, h * .2); }) }); const wl = new THREE.Mesh(new THREE.PlaneGeometry(.18, .14), wingM), wr = wl.clone(); wl.position.x = -.09; wr.position.x = .09; const wlg = new THREE.Group(), wrg = new THREE.Group(); wlg.add(wl); wrg.add(wr); fly.add(wlg); fly.add(wrg); fly.add(at(cyl(.012, .012, .12, M(0x333333), 4), 0, 0, 0)); fly.children[2].rotation.x = Math.PI / 2; W.add(fly);
    faceTo(tb, -1.6, 2.4, -1.6, 0); W.add(tb); obj('box', tb, [-1.6, 1.4], '애벌레 관찰 상자'); col(-2.1, 2.4, .4); col(-1.1, 2.4, .4);
    // 고장 지도 탁자
    const mt = new THREE.Group(); mt.add(at(box(1.8, .06, 1.2, M(0x8d6e63, { r: .6 })), 0, .8, 0)); for (const [x, z] of [[-.8, -.5], [.8, -.5], [-.8, .5], [.8, .5]]) mt.add(at(cyl(.04, .04, .8, M(0x6d4c41), 6), x, .4, z)); const mp = screen(c, 1.7, 1.1, 408, 264, (g, w, h) => townMap(g, w, h, true)); mp.rotation.x = -Math.PI / 2; mp.position.y = .835; mt.add(mp);
    mt.position.set(-1.6, 0, -2.2); W.add(mt); obj('map3', mt, [-1.6, -1.1], '고장 지도 탁자'); col(-2.2, -2.2, .5); col(-1.0, -2.2, .5);
    // 종이비행기 (받침대 위) — 마지막에 커짐
    const pst = new THREE.Group(); pst.add(at(cyl(.25, .3, .9, M(0x8d6e63, { r: .6 }), 12), 0, .45, 0)); pst.position.set(1.4, 0, 1.6); W.add(pst); col(1.4, 1.6, .35);
    const mkPlane = (s) => { const g = new THREE.Group(); const pm = M(0xffffff, { side: THREE.DoubleSide, r: .8, e: 0xfff3e0, ei: .35, map: ctex(128, 128, (gg, w, h) => { gg.fillStyle = '#fffdf6'; gg.fillRect(0, 0, w, h); gg.fillStyle = 'rgba(144,202,249,.6)'; gg.fillRect(w * .4, 0, w * .12, h); gg.fillStyle = 'rgba(141,110,99,.5)'; gg.fillRect(0, h * .55, w, 4); gg.fillStyle = 'rgba(255,112,67,.7)'; gg.beginPath(); gg.arc(w * .8, h * .3, 6, 0, 7); gg.fill(); }) }); const geo = new THREE.BufferGeometry(); const v = [0, 0, 1.0 * s, -.55 * s, .05 * s, -.6 * s, 0, 0, -.5 * s, 0, 0, 1.0 * s, 0, 0, -.5 * s, .55 * s, .05 * s, -.6 * s, 0, 0, 1.0 * s, 0, -.18 * s, -.5 * s, 0, 0, -.5 * s]; geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute([.5, 1, 0, 0, .5, 0, .5, 1, .5, 0, 1, 0, .5, 1, .5, 0, .5, .2], 2)); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, pm)); return g; };
    const pl = mkPlane(.35); pl.position.set(1.4, .95, 1.6); pl.rotation.y = -Math.PI / 2; W.add(pl); obj('plane', pl, [.5, 1.1], '종이비행기');
    let ts = MD('telescope'); if (!ts) { ts = new THREE.Group(); ts.add(at(cyl(.07, .1, .9, M(0x37474f), 10), 0, 1.3, 0)); ts.children[0].rotation.z = .9; for (let i = 0; i < 3; i++) { const lg = at(cyl(.02, .02, 1.2, M(0x795548), 4), Math.cos(i * 2.1) * .2, .6, Math.sin(i * 2.1) * .2); lg.rotation.z = Math.cos(i * 2.1) * .2; lg.rotation.x = -Math.sin(i * 2.1) * .2; ts.add(lg); } } ts.position.set(3.4, 0, -1.6); W.add(ts); obj('telescope', ts, [2.6, -1.0], '망원경'); col(3.4, -1.6, .35);
    const dk = dokkaebi(c); dk.g.position.set(2.2, .7, -.6); dk.g.rotation.y = -1.9; W.add(dk.g); obj('dokk3', dk.g, [1.4, -.4], '도깨비 뚝딱이');
    // 비행할 때 타는 큰 종이비행기 (W 밖)
    const ride = mkPlane(2.6); ride.position.set(3.6, .55, 0); ride.rotation.y = Math.PI / 2; ride.visible = false; scene.add(ride);
    return { W, sun, panes, pupa, paperLid, fly, wlg, wrg, pl, ride, dk, kids, clasp };
  },
  objects: {
    telescope(a) { a.toast('해가 뜨는 쪽을 망원경으로 보면 눈을 다쳐요! 절대 안 돼요. 🙅', 2200); },
    back3(a) { a.toast('나선 계단을 내려가요.', 900); setTimeout(() => a.goRoom(1), 400); },
    map3(a) { a.done('map3'); a.look('🗺️ 고장 지도 탁자', `<div class="paper" style="text-align:center">탁자 위 고장 지도에 길마다 거리가 적혀 있어요.<br>${mapSVG(true)}<br><small>도서관에서 동쪽 <b>해맞이 광장</b>까지 가는 길은 두 가지예요.</small></div>`, 'map3'); },
    dokk3(a, sel) {
      if (a.flag('pagefixed')) return a.toast('뚝딱이: “종이비행기에 거리만 알려 주면 내가 뚝딱! 해 줄게!”', 2200);
      if (sel === 'lastpage') { a.take('lastpage'); a.setFlag('pagefixed'); a.done('dokk3'); return a.look('👹 뚝딱이', '<div class="paper">뚝딱이가 마지막 장을 책에 꼭 끼우자 이야기가 환하게 빛나요.<br><i>“…그 뒤로 나무꾼과 도깨비는 사이좋은 친구가 되었답니다. <b>끝.</b>”</i><br>뚝딱이: <i>“고마워! 이제 책으로 돌아갈 수 있어. 그런데 너도 해 뜨기 전에 <b>해맞이 광장</b>에 가야 하지? 문은 아직 다 잠겼으니… 저 <b>종이비행기</b>로 날아가자! 가장 가까운 길의 거리를 비행기에 알려 줘. 그럼 내가 <b>‘커져라, 뚝딱!’</b>”</i></div>'); }
      a.done('dokk3a'); a.look('👹 뚝딱이', '<div class="paper">뚝딱이가 창밖을 가리키며 발을 동동 굴러요.<br><i>“해가 곧 떠! 책벌레 녀석이 이 방 어딘가에 마지막 장을 숨겼을 거야. 어서 찾아 줘!”</i></div>');
    },
    box(a) {
      if (a.flag('box')) return a.toast('나비는 창가로 날아갔어요. 상자는 비었어요.');
      a.lock({ type: 'match', title: '🦋 애벌레 관찰 상자', intro: '<div class="paper">상자를 덮은 종이를 보니… 글씨가 비쳐요! <i>“…그 뒤로 나무꾼과 도깨비는…”</i> 바로 <b>옛이야기 책의 마지막 장</b>이에요!<br>상자 앞 이름표: <b>‘관찰 당번: 나’</b>. 앗… 저녁에 뚜껑이 없어서 <b>내가</b> 종이 한 장으로 덮어 두었잖아! 서고의 반짝이 자국도 내 운동화 발자국이었고요. 범인은 책벌레가 아니라 바로 <b>나</b>였어요. 😳<br>뚜껑 자물쇠 쪽지: <i>“배추흰나비 한살이 카드를 맞게 짝지어야 열려요.”</i></div>', left: ['알', '애벌레', '번데기', '어른벌레(나비)'], right: ['먹지도 움직이지도 않아요', '날개 4장, 다리 6개, 꽃꿀을 빨아요', '옥수수 모양의 작은 노란 알', '배춧잎을 먹으며 허물을 벗고 자라요'], answer: [2, 3, 0, 1],
        ok: '딸깍! 뚜껑이 열렸어요.', onSolve: () => { a.setFlag('box'); a.give('lastpage', '『도깨비 방망이』의 마지막 장이에요!'); setTimeout(() => a.look('🦋 번데기가…!', '<div class="paper">종이를 걷어 내자 아침 햇살이 상자 안으로 쏟아져요. 그 순간 <b>번데기</b>가 톡 갈라지더니 하얀 <b>배추흰나비</b>가 날개를 펴고 창가로 팔랑팔랑 날아가요.<br>이제 이 <b>마지막 장</b>을 뚝딱이에게 돌려줘요!</div>'), 1300); } });
    },
    plane(a) {
      if (a.flag('fly')) return;
      if (!a.flag('pagefixed')) return a.toast('고장 지도로 접은 종이비행기예요. 뚝딱이 일부터 먼저 도와줘요!', 2200);
      a.lock({ type: 'dial', title: '✈️ 종이비행기 비행 계획', intro: '<div class="paper">뚝딱이: <i>“도서관에서 해맞이 광장까지 <b>가장 가까운 길</b>은 몇 km 몇 m일까? 맞게 알려 주면 커져라, 뚝딱!”</i><br><small>고장 지도 탁자의 거리를 보고 두 길을 비교해요.</small></div>', wheels: [['3 km', '4 km', '5 km'], ['100 m', '300 m', '500 m', '700 m', '900 m']], answer: ['4 km', '300 m'],
        ok: '커져라, 뚝딱!', onSolve: () => { a.setFlag('fly'); a.done('plane'); setTimeout(() => a.look('✈️ 날아라, 종이비행기!', '<div class="paper">종이비행기가 쑥쑥 커지고 둥근 유리창이 활짝 열려요. 비행기에 올라타자 슈웅~ 도서관 꼭대기에서 날아올라요!<br>발아래로 <b>시장</b>과 <b>우리 학교</b>, 반짝이는 강 위 <b>무지개 다리</b>가 지나가고… 동쪽 언덕 위 <b>해맞이 광장</b>에서 친구들이 손을 흔들어요. 바로 그때 해가 쑥 떠올라요! 🌅</div>'), 9800); setTimeout(() => a.win(), 12800); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!a.flag('done:back3')) a.done('back3');
    r.dk.g.position.y = (a.flag('pagefixed') ? .9 : .7) + Math.sin(tt * 2) * .08; r.dk.arm.rotation.z = Math.sin(tt * (a.flag('pagefixed') ? 8 : 4)) * .5; r.dk.head.rotation.z = Math.sin(tt * 1.5) * .1;
    r.paperLid.visible = !a.flag('box'); r.clasp.visible = !a.flag('box'); r.pupa.visible = !a.flag('box');
    r.kids.forEach((k, i) => { k.rotation.x = .6 + Math.abs(Math.sin(tt * 5 + i)) * .8; });
    if (a.flag('box')) { r.bt = (r.bt || 0) + dt; const u = Math.min(1, r.bt / 4); r.fly.visible = u < 1; r.fly.position.set(-1.6 + u * 4.6, 1.3 + Math.sin(r.bt * 3) * .3 + u * .8, 2.4 - u * 2.2); r.wlg.rotation.y = Math.sin(tt * 18) * .9; r.wrg.rotation.y = -Math.sin(tt * 18) * .9; }
    let sunY = -2.5;
    if (a.flag('fly')) {
      r.fe = (r.fe || 0) + dt; const e = r.fe;
      r.panes.forEach(p => { p.position.y = (H2 - .15) * sm(e, 0, 1.3); p.visible = e < 1.5; });
      r.pl.scale.setScalar(1 + 3 * sm(e, 0, 1)); r.pl.visible = e < 1.0;
      if (e > 1.0) { r.ride.visible = true; if (a.S) { if (!r.tp) { r.tp = 1; a.S.yaw = -Math.PI / 2; a.S.pitch = -.12; } a.S.x = 3.6; a.S.z = 0; } }
      const u = sm(e, 1.6, 9.8); r.W.position.x = -44.4 * u; r.W.position.z = -4 * u + Math.sin(u * Math.PI * 2) * 1.5; r.W.position.y = 9.6 * u * u - 3 * Math.sin(Math.PI * u);
      r.ride.rotation.z = Math.sin(u * Math.PI * 2) * .12; r.ride.position.y = .55 + Math.sin(e * 2.2) * .05;
      sunY = -2.5 + 9 * sm(e, 3, 10);
    }
    r.sun.position.y = sunY;
  },
};

export default {
  id: 'g3-library-3d', title: '책 읽는 밤과 도깨비의 마지막 장', emoji: '📚', subtitle: '3학년 · 수학 · 과학 · 사회', grade: 3, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffb74d', night: '#1a120c', panel: 'rgba(52,32,20,.92)', box1: '#8d5a3b', box2: '#5d3a24', line: 'rgba(255,183,77,.45)' },
  story: '<p>오늘은 우리 고장 어린이 도서관의 <b>‘책 읽는 밤’</b>! 친구들과 열람실 독서 텐트에서 책을 읽다가 깜빡 잠이 들었어요.</p><p>한밤중, 키득키득 웃음소리에 눈을 떠 보니 옛이야기 책 속 꼬마 도깨비 <b>뚝딱이</b>가 튀어나와 있어요. <i>“내 이야기 <b>마지막 장</b>이 없어졌어! 해가 뜨기 전에 찾아야 책으로 돌아갈 수 있어!”</i></p><p>열람실, 깜깜한 서고, 꼭대기 하늘 열람실을 다니며 마지막 장을 찾아요. 물건은 소지품에서 <b>골라서</b> 쓰고, 두 물건은 <b>합칠</b> 수도 있어요. 막히면 💡 힌트!</p>',
  winText: '<p>종이비행기가 해맞이 광장에 사뿐히 내려앉는 순간, 동쪽 하늘에서 해가 쑥 떠올랐어요. 🌅 친구들이 “와, 비행기 타고 왔어?!” 하며 달려와요.</p><p>주머니 속 옛이야기 책을 펼치니, 마지막 장 그림 속에서 뚝딱이가 방망이를 흔들며 웃고 있어요. 그 옆에는 새로 그려진 그림 하나 — <b>종이비행기를 탄 어린이</b>와 하얀 <b>배추흰나비</b>! <i>“다음 책 읽는 밤에 또 만나, 뚝딱!”</i> 📚✨</p>',
  titles: ['🏆 책 읽는 밤 최고 탐험가', '📚 꼬마 사서', '🔦 서고 탐험가', '👹 뚝딱이의 친구'],
  items: {
    torch: { n: '손전등', e: '🔦', d: '골라 쓰면 앞을 비춰요. 깜깜한 곳에서 꼭 필요해요.' },
    string: { n: '실타래', e: '🧶', d: '튼튼한 실. 무언가에 묶을 수 있어요.' },
    keycard: { n: '서고 열쇠 카드', e: '💳', d: '서고 문 단말기에 대면 열려요.' },
    magnet: { n: '막대자석', e: '🧲', d: '빨간 쪽이 N극, 파란 쪽이 S극이에요.' },
    magrod: { n: '자석 낚싯대', e: '🎣', d: '실 끝에 자석을 묶었어요. 철로 된 물건을 끌어올려요.' },
    ironkey: { n: '쇠 열쇠', e: '🗝️', d: '‘나선 계단’이라고 새겨져 있어요.' },
    lastpage: { n: '마지막 장', e: '📄', d: '『도깨비 방망이』의 마지막 장. 뚝딱이에게 돌려줘요!' },
  },
  combos: [['magnet', 'string', 'magrod', '자석에 실을 꽁꽁 묶어 <b>자석 낚싯대</b>를 만들었어요!']],
  rooms: [room1, room2, room3],
};
