/* 2학년 「겨울 눈썰매장」 — 방 2개 (한 방향으로 나아가는 구조)
   세모 지붕 통나무 산장(달력 규칙·핫팩·리프트 시각) → 밤하늘 아래 언덕 꼭대기(눈싸움 과녁 곱셈·썰매 창고·규칙 표지판) → 썰매 타고 산 아래로
   교과: 곱셈구구(2·3·5단), 시각과 시간(몇 시 몇 분, 15분 간격), 규칙 찾기(달력 규칙, 되풀이 무늬) */

/* ---------- 공통 도우미 ---------- */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
function wallPic(c, x, z, tx, tz, y, w, h, draw, frame = 0x5d4037) {
  const { THREE, M, box, at, scene } = c; const g = new THREE.Group();
  if (frame !== null) g.add(at(box(w + .1, h + .1, .04, M(frame)), 0, y, 0));
  g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { map: c.ctex(512, Math.round(512 * h / w), draw), r: .9 })), 0, y, .025));
  c.faceTo(g, x, z, tx, tz); scene.add(g); return g;
}
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size, fg); }) }));
const basic = (c, col, op = 1, add = false) => new c.THREE.MeshBasicMaterial({ color: col, transparent: op < 1 || add, opacity: op, depthWrite: !(op < 1 || add), blending: add ? c.THREE.AdditiveBlending : c.THREE.NormalBlending, side: c.THREE.DoubleSide });
// 캔버스 화살표 (방향: 'left' 'right' 'up')
function arrow(g, cx, cy, s, dir, col) { g.save(); g.translate(cx, cy); g.rotate({ up: 0, right: Math.PI / 2, down: Math.PI, left: -Math.PI / 2 }[dir]); g.fillStyle = col; g.beginPath(); g.moveTo(0, -s); g.lineTo(s * .8, 0); g.lineTo(s * .3, 0); g.lineTo(s * .3, s); g.lineTo(-s * .3, s); g.lineTo(-s * .3, 0); g.lineTo(-s * .8, 0); g.closePath(); g.fill(); g.restore(); }
function clockSVG(h, m, R = 46) {
  const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30, c = R + 4;
  const nums = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6; return `<text x="${(c + Math.sin(a) * R * .78).toFixed(1)}" y="${(c - Math.cos(a) * R * .78 + 4).toFixed(1)}" font-size="${R * .27}" text-anchor="middle" fill="#3e2723">${i + 1}</text>`; }).join('');
  const ticks = Array.from({ length: 60 }, (_, i) => { const a = i * Math.PI / 30, r1 = R * (i % 5 ? .93 : .88); return `<line x1="${(c + Math.sin(a) * r1).toFixed(1)}" y1="${(c - Math.cos(a) * r1).toFixed(1)}" x2="${(c + Math.sin(a) * R * .98).toFixed(1)}" y2="${(c - Math.cos(a) * R * .98).toFixed(1)}" stroke="#795548" stroke-width="${i % 5 ? 1 : 2}"/>`; }).join('');
  return `<svg width="${c * 2}" height="${c * 2}" style="display:block;margin:4px auto"><circle cx="${c}" cy="${c}" r="${R}" fill="#fffdf5" stroke="#5d4037" stroke-width="4"/>${ticks}${nums}<line x1="${c}" y1="${c}" x2="${(c + Math.sin(ma) * R * .8).toFixed(1)}" y2="${(c - Math.cos(ma) * R * .8).toFixed(1)}" stroke="#1565c0" stroke-width="3" stroke-linecap="round"/><line x1="${c}" y1="${c}" x2="${(c + Math.sin(ha) * R * .5).toFixed(1)}" y2="${(c - Math.cos(ha) * R * .5).toFixed(1)}" stroke="#d32f2f" stroke-width="5" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="4" fill="#333"/></svg>`;
}

/* ---------- 12월 달력 (2026년 12월 1일 = 화요일), ★ = 18일 ---------- */
const CAL_SHOW = new Set([1, 2, 3, 4, 5, 7, 9, 14]);
function calendarCanvas(g, w, h) {
  g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); g.fillStyle = '#c62828'; g.fillRect(0, 0, w, h * .16); TXT(g, '12월 ❄', w / 2, h * .08, h * .09, '#fff');
  const days = ['일', '월', '화', '수', '목', '금', '토'], cw = w / 7, top = h * .2, rh = (h * .78) / 6;
  days.forEach((d, i) => TXT(g, d, cw * (i + .5), top + rh * .4, rh * .38, i === 0 ? '#d32f2f' : i === 6 ? '#1565c0' : '#333'));
  for (let n = 1; n <= 31; n++) { const k = n + 1, r = Math.floor(k / 7) + 1, col = k % 7, x = cw * (col + .5), y = top + rh * (r + .45); if (n === 18) { TXT(g, '★', x, y, rh * .6, '#f9a825'); continue; } if (CAL_SHOW.has(n)) TXT(g, String(n), x, y, rh * .42, col === 0 ? '#d32f2f' : col === 6 ? '#1565c0' : '#333'); }
  g.fillStyle = 'rgba(205,190,160,.95)'; const tear = (x0, y0, x1, y1) => { g.beginPath(); g.moveTo(x0, y0); for (let x = x0; x <= x1; x += 12) g.lineTo(x, y0 + Math.sin(x * .7) * 5); g.lineTo(x1, y1); for (let x = x1; x >= x0; x -= 12) g.lineTo(x, y1 + Math.cos(x * .5) * 5); g.closePath(); g.fill(); };
  tear(cw * 2, top + rh * 1.95, w, top + rh * 2.9); tear(0, top + rh * 1.95, cw * 1, top + rh * 2.9); tear(cw * 2, top + rh * 2.95, cw * 5, top + rh * 3.9); tear(cw * 6, top + rh * 2.95, w, top + rh * 3.9); tear(0, top + rh * 3.95, w, h);
}
const calendarSVG = () => { const days = ['일', '월', '화', '수', '목', '금', '토']; let s = `<table style="border-collapse:collapse;margin:6px auto;font-size:18px;text-align:center;background:#fffdf7"><tr><th colspan="7" style="background:#c62828;color:#fff;padding:4px">12월 ❄</th></tr><tr>${days.map((d, i) => `<td style="width:38px;padding:3px;color:${i === 0 ? '#d32f2f' : i === 6 ? '#1565c0' : '#333'}">${d}</td>`).join('')}</tr>`; for (let r = 0; r < 5; r++) { s += '<tr>'; for (let col = 0; col < 7; col++) { const n = r * 7 + col - 1; let cell = ''; if (n >= 1 && n <= 31) cell = n === 18 ? '<b style="color:#f9a825;font-size:22px">★</b>' : CAL_SHOW.has(n) ? String(n) : '<span style="display:inline-block;width:26px;height:18px;background:#d7ccb0;border-radius:3px"></span>'; s += `<td style="padding:4px;border:1px solid #eee">${cell}</td>`; } s += '</tr>'; } return s + '</table>'; };

/* ---------- 방 1 : 세모 지붕 통나무 산장 ---------- */
const HW1 = 3.6, HD1 = 4.4, WH = 2.5, RH = 4.6;
const room1 = {
  id: 'lodge', name: '통나무 산장', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 3.2, yaw: .3 }, backStart: { x: 1.4, z: -2.2, yaw: Math.PI }, bg: 0x140d08, exposure: 1.1,
  models: [],
  decoys: ['cocoa'], sparkY: { door: 2.9, calendar: 2.35, bear: 2.1, locker: 2.3, clock: 2.75, timetable: 2.45, gate: 2.1 },
  intro: '🏠 <b>통나무 산장</b><br>하암~ 눈을 떠 보니 산장엔 아무도 없어요. 창밖은 어둑어둑, 눈이 펑펑! 난롯가 흔들의자에서 곰 아저씨가 쿨쿨 자고 있어요.',
  hints: ['문의 <b>엄마 쪽지</b>와 벽의 <b>달력</b>을 봐요. 곰 아저씨 사물함 문제는 달력의 <b>규칙</b>으로 풀어요.', '사물함에서 나온 <b>핫팩</b>을 골라 떨고 있는 곰 아저씨에게 써요. 열쇠로 <b>리프트 개찰구</b>를 열고, <b>뻐꾸기 시계</b>와 <b>리프트 시간표</b>로 다음 출발 시각을 맞춰요.', '사물함: 아래 칸은 <b>7씩</b> 커져요 → ★은 <b>18일</b>. 시계는 <b>5시 10분</b>, 리프트는 15분마다 → 다음 출발은 <b>5시 15분</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    // 통나무 벽·세모 지붕
    const logs = rep => ctex(512, 512, (g, w, h) => { const n = 4; for (let i = 0; i < n; i++) { const y = i * h / n; const gr = g.createLinearGradient(0, y, 0, y + h / n); gr.addColorStop(0, '#4a2c14'); gr.addColorStop(.25, '#9a6a3c'); gr.addColorStop(.6, '#86562e'); gr.addColorStop(1, '#3e2410'); g.fillStyle = gr; g.fillRect(0, y, w, h / n); for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(40,20,5,${rnd(.1, .25)})`; g.lineWidth = 1.5; g.beginPath(); const yy = y + rnd(8, h / n - 8); g.moveTo(0, yy); g.bezierCurveTo(w * .3, yy + rnd(-5, 5), w * .6, yy + rnd(-5, 5), w, yy); g.stroke(); } } }, rep);
    const planks = ctex(512, 512, (g, w, h) => { for (let i = 0; i < 6; i++) { g.fillStyle = `hsl(28,${35 + rnd(-5, 5)}%,${30 + rnd(-4, 4)}%)`; g.fillRect(0, i * h / 6, w, h / 6); g.fillStyle = '#0005'; g.fillRect(0, i * h / 6, w, 3); } }, [3, 4]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW1 * 2, HD1 * 2), M(0xffffff, { map: planks, r: .8 })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(HD1 * 2, WH), M(0xffffff, { map: logs([HD1 * 2, WH]), r: .85 })); w.position.set(s * HW1, WH / 2, 0); w.rotation.y = -s * Math.PI / 2; scene.add(w); }
    const gab = new THREE.Shape(); gab.moveTo(-HW1, 0); gab.lineTo(HW1, 0); gab.lineTo(HW1, WH); gab.lineTo(0, RH); gab.lineTo(-HW1, WH); gab.closePath();
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.ShapeGeometry(gab), M(0xffffff, { map: logs([1, 1]), r: .85 })); w.position.z = s * HD1; if (s > 0) w.rotation.y = Math.PI; scene.add(w); }
    const ang = Math.atan2(RH - WH, HW1), L = Math.hypot(HW1, RH - WH);
    for (const s of [-1, 1]) { const rf = box(L + .2, .12, HD1 * 2 + .2, M(0xffffff, { map: planks, r: .8 })); rf.position.set(s * HW1 / 2, (WH + RH) / 2 + .07, 0); rf.rotation.z = -s * ang; scene.add(rf); }
    const beamM = M(0x3e2410, { r: .7 }); for (const z of [-3.2, -1.6, 0, 1.6, 3.2]) scene.add(at(box(HW1 * 2, .2, .2, beamM), 0, WH - .1, z)); scene.add(at(box(.26, .26, HD1 * 2, beamM), 0, RH - .2, 0));
    scene.add(new THREE.HemisphereLight(0xd0dcff, 0x3a2414, .6)); scene.add(new THREE.AmbientLight(0x3a3040, .32));
    // 펜던트 등 (코코아 탁자 위)
    scene.add(at(cyl(.01, .01, 1.6, M(0x222222), 4), 1.2, WH + .7, 1.6)); scene.add(at(cyl(.12, .3, .22, M(0xc9953e, { m: .6, r: .4 }), 16), 1.2, WH - .2, 1.6)); scene.add(at(sph(.08, M(0xfff3c4, { e: 0xffd27a, ei: 2 }), 8), 1.2, WH - .32, 1.6));
    const lampL = new THREE.PointLight(0xffd59a, 7, 9, 1.5); lampL.position.set(1.2, WH - .45, 1.6); scene.add(lampL);
    // 창문 (밖은 눈 내리는 밤)
    const night = ctex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1b3d'); gr.addColorStop(1, '#3a5a8a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#e8f1ff'; g.beginPath(); g.moveTo(0, h * .75); g.quadraticCurveTo(w * .5, h * .45, w, h * .62); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.strokeStyle = '#555'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, h * .35); g.lineTo(w, h * .2); g.stroke(); for (let i = 0; i < 60; i++) { g.fillStyle = '#fff'; g.beginPath(); g.arc(rnd(0, w), rnd(0, h), rnd(1, 3), 0, 7); g.fill(); } g.fillStyle = '#ffd54f'; for (const x of [40, 120, 200]) g.fillRect(x, h * .7, 5, 4); });
    for (const z of [-2.6, 2.3]) { const wg = new THREE.Group(); wg.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.0), new THREE.MeshBasicMaterial({ map: night })), 0, 1.55, .01)); const fr = M(0xeeeeee, { r: .6 }); for (const [x, y, ww, hh] of [[0, 2.08, 1.25, .08], [0, 1.02, 1.25, .08], [-.58, 1.55, .08, 1.1], [.58, 1.55, .08, 1.1], [0, 1.55, .05, 1.0], [0, 1.55, 1.1, .05]]) wg.add(at(box(ww, hh, .08, fr), x, y, .03)); wg.add(at(box(1.3, .06, .2, M(0x6d4c41)), 0, .97, .08)); faceTo(wg, HW1 - .02, z, 0, z); scene.add(wg); }
    // 난로 (불씨만 남아 가물가물)
    const stone = ctex(256, 256, (g, w) => { g.fillStyle = '#6f645e'; g.fillRect(0, 0, w, w); for (let i = 0; i < 34; i++) { g.fillStyle = `hsl(25,${rnd(5, 14)}%,${rnd(36, 56)}%)`; g.beginPath(); g.ellipse(rnd(0, w), rnd(0, w), rnd(14, 26), rnd(10, 18), 0, 0, 7); g.fill(); g.strokeStyle = '#3e3530'; g.lineWidth = 2; g.stroke(); } }, [2, 2]);
    const fp = new THREE.Group(); const sm = M(0xffffff, { map: stone, r: .95 });
    fp.add(at(box(.8, 1.4, 2.0, sm), 0, .7, 0)); fp.add(at(box(.05, .8, 1.1, M(0x120804)), .39, .5, 0)); fp.add(at(box(.95, .12, 2.2, M(0x5d4037)), .05, 1.45, 0)); fp.add(at(box(.6, 3.2, 1.1, sm), -.05, 3.0, 0)); fp.add(at(box(.55, .1, 2.0, sm), .62, .05, 0));
    for (const z of [-.15, .15]) { const lg = cyl(.08, .08, .7, M(0x2d1a0e, { r: .9 }), 8); lg.rotation.x = Math.PI / 2; lg.rotation.y = z * 2; lg.position.set(.6, .17, z * .4); fp.add(lg); }
    const embers = []; for (let i = 0; i < 9; i++) { const e = at(sph(rnd(.03, .06), M(0xff6d00, { e: 0xff5a00, ei: 2 }), 6), .6 + rnd(-.1, .1), .14 + rnd(0, .06), rnd(-.3, .3)); fp.add(e); embers.push(e); }
    const flames = []; for (let i = 0; i < 3; i++) { const f = at(new THREE.Mesh(new THREE.ConeGeometry(.07, .22, 8), basic(c, [0xff9100, 0xffc400, 0xff6d00][i], .85, true)), .6, .3, -.15 + i * .15); fp.add(f); flames.push(f); }
    fp.add(at(label(c, .5, .3, '🐻💤', '#5d4037', '#fff', 60), .5, 1.75, 0)); fp.children[fp.children.length - 1].rotation.y = Math.PI / 2;
    fp.position.set(-HW1 + .4, 0, -.6); scene.add(fp); col(-3.1, -1.2, .45); col(-3.1, 0, .45);
    const fire = new THREE.PointLight(0xff7a30, 5, 7, 1.6); fire.position.set(-2.6, .6, -.6); scene.add(fire);
    const rug = new THREE.Mesh(new THREE.CircleGeometry(1.1, 32), M(0xffffff, { map: ctex(256, 256, (g, w) => { for (let r = 8; r >= 1; r--) { g.fillStyle = r % 2 ? '#b71c1c' : '#f5f5f5'; g.beginPath(); g.arc(w / 2, w / 2, r * 16, 0, 7); g.fill(); } }), r: .95 })); rug.rotation.x = -Math.PI / 2; rug.position.set(-1.7, .01, -.6); scene.add(rug);
    // 흔들의자의 곰 아저씨 (겨울잠)
    const chair = new THREE.Group(); const rock = new THREE.Group(); chair.add(rock); const wd = M(0x6d4c41, { r: .6 });
    rock.add(at(box(.75, .08, .65, wd), 0, .45, 0)); rock.add(at(box(.75, .85, .08, wd), 0, .9, -.3)); for (const x of [-.36, .36]) { rock.add(at(box(.06, .45, .06, wd), x, .22, .2)); rock.add(at(box(.06, .45, .06, wd), x, .22, -.2)); const rk = at(box(.06, .05, .95, wd), x, .02, 0); rock.add(rk); rock.add(at(box(.06, .3, .55, wd), x, .62, 0)); }
    const bear = new THREE.Group(); const fur = M(0x8d5a2b, { r: .85 }), lt = M(0xd7b48a, { r: .8 });
    const bb = at(sph(.42, fur, 18), 0, .78, 0); bb.scale.set(1, 1.05, .9); bear.add(bb); bear.add(at(sph(.28, lt, 14), 0, .72, .2));
    bear.add(at(sph(.3, fur, 18), 0, 1.38, .02)); for (const s of [-1, 1]) { bear.add(at(sph(.1, fur, 10), s * .21, 1.62, 0)); bear.add(at(sph(.13, fur, 10), s * .3, .52, .32)); }
    bear.add(at(sph(.13, lt, 12), 0, 1.32, .26)); bear.add(at(sph(.045, M(0x111111), 8), 0, 1.36, .38));
    for (const s of [-1, 1]) { const ey = at(box(.09, .018, .02, M(0x111111)), s * .11, 1.46, .27); ey.rotation.z = s * .25; bear.add(ey); }
    const capG = new THREE.Group(); const cone = new THREE.Mesh(new THREE.ConeGeometry(.22, .5, 16), M(0x1565c0, { r: .7 })); cone.position.y = .25; capG.add(cone); capG.add(at(sph(.07, M(0xffffff), 8), 0, .5, 0)); capG.add(at(cyl(.24, .24, .07, M(0xffffff), 16), 0, 0, 0)); capG.position.set(.03, 1.6, -.02); capG.rotation.z = -.5; bear.add(capG);
    const arms = new THREE.Group(); for (const s of [-1, 1]) arms.add(at(sph(.12, fur, 10), s * .14, .92, .38)); bear.add(arms);
    const keys = new THREE.Group(); const ring = new THREE.Mesh(new THREE.TorusGeometry(.06, .012, 6, 16), M(0xffd54f, { m: .9, r: .2 })); keys.add(ring); keys.add(at(box(.025, .12, .01, M(0xffd54f, { m: .9 })), .02, -.09, 0)); keys.add(at(box(.025, .1, .01, M(0xffca28, { m: .9 })), -.03, -.08, 0)); keys.position.set(0, .9, .47); bear.add(keys);
    const pack = at(box(.18, .12, .05, M(0xe53935, { e: 0xff5252, ei: .3 })), 0, .9, .46); pack.visible = false; bear.add(pack);
    bear.position.set(0, .05, 0); rock.add(bear);
    const zz = []; for (let i = 0; i < 3; i++) { const z = label(c, .22, .22, 'Z', 'rgba(0,0,0,0)', '#bbdefb', 200); z.material.transparent = true; z.material.depthWrite = false; rock.add(z); zz.push(z); }
    faceTo(chair, -1.9, 1.5, .6, .2); scene.add(chair); obj('bear', chair, [-.75, 1.0], '흔들의자의 곰 아저씨', 2.0); col(-1.9, 1.5, .55);
    // 뻐꾸기 시계 (서쪽 벽)
    const ck = new THREE.Group(); const ckM = M(0x6d4c41, { r: .6 });
    ck.add(at(box(.55, .55, .2, ckM), 0, 1.95, 0)); for (const s of [-1, 1]) { const rf = box(.42, .05, .26, M(0x4e342e)); rf.position.set(s * .15, 2.3, 0); rf.rotation.z = -s * .6; ck.add(rf); }
    ck.add(at(new THREE.Mesh(new THREE.CircleGeometry(.19, 24), M(0xffffff, { r: .8, map: ctex(128, 128, (g, w) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, w); for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; TXT(g, String(i), w / 2 + Math.sin(a) * 48, w / 2 - Math.cos(a) * 48, 15, '#3e2723'); } const ha = (5 + 10 / 60) * Math.PI / 6, ma = 10 * Math.PI / 30; g.lineCap = 'round'; g.strokeStyle = '#1565c0'; g.lineWidth = 4; g.beginPath(); g.moveTo(w / 2, w / 2); g.lineTo(w / 2 + Math.sin(ma) * 44, w / 2 - Math.cos(ma) * 44); g.stroke(); g.strokeStyle = '#d32f2f'; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2, w / 2); g.lineTo(w / 2 + Math.sin(ha) * 28, w / 2 - Math.cos(ha) * 28); g.stroke(); }) })), 0, 1.92, .105));
    ck.add(at(box(.12, .1, .02, M(0x3e2723)), 0, 2.18, .105)); const bird = at(sph(.05, M(0xffd54f), 8), 0, 2.18, .08); ck.add(bird);
    const pend = new THREE.Group(); pend.position.set(0, 1.66, .06); pend.add(at(box(.015, .45, .015, M(0xc9a227, { m: .8 })), 0, -.22, 0)); pend.add(at(cyl(.06, .06, .015, M(0xc9a227, { m: .8 }), 16), 0, -.46, 0)); pend.children[1].rotation.x = Math.PI / 2; ck.add(pend);
    for (const x of [-.12, .12]) { ck.add(at(cyl(.004, .004, .5, M(0x777777), 4), x, 1.42, .05)); ck.add(at(new THREE.Mesh(new THREE.ConeGeometry(.04, .14, 8), M(0x5d4037)), x, 1.12, .05)); }
    faceTo(ck, -HW1 + .12, 2.5, 0, 2.5); scene.add(ck); obj('clock', ck, [-2.4, 2.5], '뻐꾸기 시계');
    // 동쪽 벽: 달력, 관리인 사물함
    const cal = wallPic(c, HW1 - .03, -1.0, 0, -1.0, 1.65, .72, .82, calendarCanvas, 0x8d6e63); obj('calendar', cal, [2.4, -1.0], '벽 달력');
    const lkG = new THREE.Group(); const lk = new THREE.Group(); lk.add(at(box(.75, 1.9, .5, M(0x8d6e63, { r: .6 })), 0, .95, 0)); lk.add(at(box(.79, .06, .54, M(0x5d4037)), 0, 1.93, 0));
    lkG.add(lk); const ldoor = new THREE.Group(); ldoor.position.set(-.37, 0, .27); ldoor.add(at(box(.74, 1.8, .03, M(0xa1887f, { r: .55 })), .37, .95, 0)); ldoor.add(at(label(c, .5, .14, '🐻 관리인 전용', '#4e342e', '#ffe0b2', 28), .37, 1.6, .02)); for (let i = 0; i < 3; i++) ldoor.add(at(cyl(.04, .04, .02, M([0xe53935, 0x43a047, 0x1e88e5][i]), 12), .25 + i * .12, 1.15, .02)); ldoor.children.slice(-3).forEach(b => { b.rotation.x = Math.PI / 2; });
    lkG.add(ldoor); const hp = at(box(.16, .11, .05, M(0xe53935, { e: 0xff5252, ei: .3 })), 0, 1.2, 0); lkG.add(hp);
    faceTo(lkG, HW1 - .3, .5, 0, .5); scene.add(lkG); obj('locker', lkG, [2.3, .5], '관리인 사물함'); col(HW1 - .3, .3, .35); col(HW1 - .3, .7, .35);
    // 북쪽 벽: 리프트 출입구 + 개찰구, 리프트 시간표
    const out = ctex(256, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b1630'); gr.addColorStop(.7, '#2e4f80'); gr.addColorStop(1, '#dfe9f7'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#e8f1ff'; g.beginPath(); g.moveTo(0, h * .8); g.lineTo(w, h * .55); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.strokeStyle = '#90a4ae'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, h * .42); g.lineTo(w, h * .15); g.stroke(); g.fillStyle = '#607d8b'; g.fillRect(w * .78, h * .17, 8, h * .5); for (let i = 0; i < 70; i++) { g.fillStyle = '#fff'; g.beginPath(); g.arc(rnd(0, w), rnd(0, h), rnd(1, 2.5), 0, 7); g.fill(); } });
    const dw = new THREE.Group(); dw.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.3), new THREE.MeshBasicMaterial({ map: out })), 0, 1.15, .02)); const frM = M(0x3e2410, { r: .7 }); dw.add(at(box(.16, 2.45, .2, frM), -.88, 1.22, .06)); dw.add(at(box(.16, 2.45, .2, frM), .88, 1.22, .06)); dw.add(at(box(1.92, .18, .2, frM), 0, 2.4, .06)); dw.add(at(label(c, 1.2, .3, '🚡 리프트 타는 곳', '#1565c0', '#fff', 34), 0, 2.75, .08));
    const chairL = new THREE.Group(); chairL.add(at(box(.02, .5, .02, M(0x455a64)), 0, .25, 0)); chairL.add(at(box(.6, .06, .3, M(0xe53935)), 0, 0, .05)); chairL.add(at(box(.6, .3, .05, M(0xe53935)), 0, .15, -.1)); chairL.position.set(0, 1.5, .1); dw.add(chairL);
    faceTo(dw, 1.4, -HD1 + .01, 1.4, 0); scene.add(dw);
    const gate = new THREE.Group(); gate.add(at(cyl(.13, .16, 1.0, M(0xb0bec5, { m: .7, r: .3 }), 14), 0, .5, 0)); const spin = new THREE.Group(); spin.position.y = .95; for (let i = 0; i < 3; i++) { const b = at(cyl(.025, .025, .6, M(0xeceff1, { m: .8, r: .2 }), 8), 0, 0, .3); b.rotation.x = Math.PI / 2; const arm = new THREE.Group(); arm.rotation.y = i * Math.PI * 2 / 3; arm.add(b); spin.add(arm); } gate.add(spin);
    const ctrl = new THREE.Group(); ctrl.add(at(cyl(.04, .04, 1.1, M(0x607d8b, { m: .6 }), 8), 0, .55, 0)); ctrl.add(at(box(.4, .34, .16, M(0xfdd835, { r: .5 })), 0, 1.25, 0)); ctrl.add(at(sph(.04, M(0x222222), 8), -.1, 1.3, .08));
    const disp = at(label(c, .2, .1, '--:--', '#102030', '#69f0ae', 90), .07, 1.3, .085); ctrl.add(disp); const gL = new THREE.PointLight(0xff5a5a, 1.2, 2, 2); gL.position.set(0, 1.3, .4); ctrl.add(gL); ctrl.position.set(.75, 0, .1); gate.add(ctrl);
    faceTo(gate, 1.4, -3.55, 1.4, 0); scene.add(gate); obj('gate', gate, [1.4, -2.3], '리프트 개찰구'); col(1.4, -3.6, .35); col(2.15, -3.45, .25);
    const tt = wallPic(c, -1.1, -HD1 + .05, -1.1, 0, 1.6, .9, 1.15, (g, w, h) => { g.fillStyle = '#e3f2fd'; g.fillRect(0, 0, w, h); g.fillStyle = '#1565c0'; g.fillRect(0, 0, w, h * .17); TXT(g, '🚡 리프트 출발 시각', w / 2, h * .085, 36, '#fff'); ['4시 30분', '4시 45분', '5시', '□', '5시 30분 (마지막)'].forEach((s, i) => { g.fillStyle = i % 2 ? '#bbdefb' : '#e3f2fd'; g.fillRect(20, h * .22 + i * h * .14, w - 40, h * .13); TXT(g, s, w / 2, h * .285 + i * h * .14, s === '□' ? 52 : 38, s === '□' ? '#d32f2f' : '#0d47a1'); }); TXT(g, '같은 간격으로 출발해요', w / 2, h * .93, 28, '#546e7a'); }, 0x1565c0);
    obj('timetable', tt, [-1.1, -3.1], '리프트 시간표');
    // 남쪽: 눈에 막힌 나무 출입문 (엄마 쪽지)
    const dr = new THREE.Group(); dr.add(at(box(1.4, 2.4, .14, M(0x3e2410)), 0, 1.2, -.02)); dr.add(at(box(1.2, 2.2, .08, M(0x8d5a2b, { r: .6 })), 0, 1.12, .06)); for (let i = 0; i < 5; i++) dr.add(at(box(.02, 2.1, .02, M(0x5d3a1e)), -.48 + i * .24, 1.12, .105));
    dr.add(at(new THREE.Mesh(new THREE.CircleGeometry(.2, 20), new THREE.MeshBasicMaterial({ color: 0xf5f9ff })), 0, 1.75, .11)); dr.add(at(new THREE.Mesh(new THREE.TorusGeometry(.21, .03, 6, 20), M(0xc9a227, { m: .8 })), 0, 1.75, .12));
    const note = at(label(c, .32, .24, '엄마 쪽지 💌', '#fff59d', '#c62828', 30), .25, 1.25, .115); note.rotation.z = .08; dr.add(note); dr.add(at(sph(.04, M(0xc9a227, { m: .9 }), 8), -.45, 1.1, .13));
    faceTo(dr, 0, HD1 - .02, 0, 0); scene.add(dr); obj('door', dr, [0, 3.4], '산장 출입문');
    // 코코아 탁자 (헛다리) + 의자
    const tb = new THREE.Group(); tb.add(at(cyl(.6, .6, .06, M(0x8d6e63, { r: .6 }), 24), 0, .72, 0)); tb.add(at(cyl(.07, .1, .7, M(0x5d4037), 10), 0, .36, 0)); tb.add(at(cyl(.3, .3, .03, M(0x5d4037), 16), 0, .02, 0));
    [[-.25, .1, 0xef5350], [.2, .2, 0x42a5f5], [0, -.25, 0x66bb6a]].forEach(([x, z, cl]) => { tb.add(at(cyl(.07, .06, .14, M(cl, { r: .4 }), 14), x, .82, z)); tb.add(at(cyl(.06, .06, .01, M(0x6d3b1e), 14), x, .885, z)); tb.add(at(box(.04, .03, .04, M(0xffffff)), x + .02, .9, z)); });
    tb.position.set(1.2, 0, 1.6); scene.add(tb); obj('cocoa', tb, [1.2, 2.7], '코코아 탁자', 1.6); col(1.2, 1.6, .65);
    for (const [x, z] of [[2.2, 1.5], [1.1, .55]]) { const st = new THREE.Group(); st.add(at(cyl(.2, .2, .06, M(0xa1887f), 14), 0, .45, 0)); for (let i = 0; i < 3; i++) st.add(at(cyl(.02, .02, .45, M(0x5d4037), 6), Math.cos(i * 2.1) * .13, .22, Math.sin(i * 2.1) * .13)); st.position.set(x, 0, z); scene.add(st); col(x, z, .22); }
    // 스키·옷걸이 꾸밈
    for (let i = 0; i < 3; i++) { const sk = box(.08, 1.6, .03, M([0xe53935, 0x1e88e5, 0xfdd835][i], { r: .4 })); sk.position.set(-3.45, .8, -3.4 + i * .18); sk.rotation.x = .12; scene.add(sk); }
    const cr = new THREE.Group(); cr.add(at(cyl(.03, .03, 1.7, M(0x5d4037), 8), 0, .85, 0)); cr.add(at(cyl(.2, .2, .04, M(0x5d4037), 12), 0, .02, 0)); [[0xe53935, 1.35, .14], [0x43a047, 1.4, -.14]].forEach(([cl, y, x]) => { const sc = at(box(.12, .55, .05, M(cl, { r: .9 })), x, y, 0); cr.add(sc); }); cr.position.set(-2.9, 0, 3.7); scene.add(cr); col(-2.9, 3.7, .25);
    return { embers, flames, fire, rock, bear, zz, keys, pack, arms, ldoor, hp, spin, disp, gL, chairL, pend, bird };
  },
  objects: {
    door(a) {
      a.done('door');
      a.look('💌 엄마 쪽지', '<div class="paper">문을 밀어 보니 밖에 눈이 문 높이까지 쌓여 꿈쩍도 안 해요!<br>문에 엄마 쪽지가 붙어 있어요.<br><i>“곤히 자길래 깨우지 않았어. 관리인 곰 아저씨가 <b>다음 리프트</b>로 꼭대기까지 데려다 주신대. 꼭대기에서 썰매를 타고 내려와 <b>6시</b>에 산 아래 매표소 앞에서 만나! 같이 불꽃놀이 보자 💕 — 엄마”</i></div>', 'door');
    },
    cocoa(a) { a.toast('코코아가 다 식었어요. 마시멜로가 동동 떠 있어요. 🍫', 2000); },
    calendar(a) { a.done('calendar'); a.look('📅 벽 달력', `${calendarSVG()}<div class="paper">달력 여기저기가 찢겨 있어요. ★ 옆에 곰 아저씨 글씨: <i>“★ 오늘부터 <b>겨울잠</b>! 봄에 깨워 주세요 🐻💤”</i></div>`, 'calendar'); },
    bear(a, sel) {
      if (a.flag('bear')) return a.toast('곰 아저씨가 핫팩을 꼭 안고 방긋 웃으며 자요. 쿨쿨~ 겨울잠은 봄까지래요!', 2400);
      if (sel === 'hotpack') {
        a.take('hotpack'); a.setFlag('bear'); a.toast('핫팩을 곰 아저씨 손에 쥐여 주자… “음냐, 따뜻해~” 하며 열쇠 꾸러미를 툭 떨어뜨려요!', 2600);
        return setTimeout(() => a.give('liftkey', '리프트 개찰구를 여는 열쇠예요.'), 1400);
      }
      a.toast(a.has('hotpack') ? '♨️ 핫팩을 골라 곰 아저씨에게 써 봐요!' : '곰 아저씨를 흔들어도 “쿠울… 쿠울…” 깨지 않아요. 불씨만 남은 난롯가에서 덜덜 떨며 <b>열쇠 꾸러미</b>를 꼭 쥐고 있어요. 따뜻한 게 있으면 좋겠어요.', 3000);
    },
    locker(a) {
      if (a.flag('locker')) return a.toast('사물함 안은 비었어요.');
      a.lock({ type: 'quiz', title: '🐻 관리인 사물함', intro: '<div class="paper">사물함 문에 버튼 세 개와 쪽지가 있어요.<br><i>“내 사물함 비밀은 <b>달력</b>에 있지. 겨울잠 시작 날을 아는 친구만 열 수 있어요. — 곰”</i></div>',
        qs: [['달력에서 <b>바로 아래 칸</b>으로 내려가면 수가 얼마씩 커지나요?', ['1씩', '5씩', '7씩'], 2], ['곰 아저씨 겨울잠 시작 날 <b>★</b>은 며칠일까요?', ['11일', '18일', '25일'], 1]],
        ok: '딸깍! 사물함이 열렸어요.', onSolve: () => { a.setFlag('locker'); a.give('hotpack', '흔들면 따끈따끈해져요.'); } });
    },
    clock(a) { a.done('clock'); a.look('🕰️ 뻐꾸기 시계', `${clockSVG(5, 10)}<div class="paper">째깍째깍… 뻐꾸기 시계가 가고 있어요. <span style="color:#d32f2f">빨간 바늘</span>이 짧은바늘, <span style="color:#1565c0">파란 바늘</span>이 긴바늘이에요.</div>`, 'clock'); },
    timetable(a) { a.done('timetable'); a.look('🚡 리프트 출발 시각', '<div class="paper"><b>4시 30분 → 4시 45분 → 5시 → <span style="color:#d32f2f">□</span> → 5시 30분 (마지막)</b><br>리프트는 <b>같은 간격</b>으로 출발해요. 지금 시각보다 늦은 리프트 중 가장 빠른 것을 타요!</div>', 'timetable'); },
    gate(a, sel) {
      if (a.flag('gate')) return a.next();
      if (!a.flag('gatekey')) {
        if (sel !== 'liftkey') return a.toast(a.has('liftkey') ? '🔑 리프트 열쇠를 골라 개찰구 조종함에 꽂아요!' : '개찰구가 잠겨 있어요. 노란 조종함에 <b>열쇠 구멍</b>이 있어요. 열쇠는… 곰 아저씨가 쥐고 있던데?', 2600);
        a.take('liftkey'); a.setFlag('gatekey');
      }
      const H = ['3시', '4시', '5시', '6시'], Mn = ['00분', '15분', '30분', '45분'];
      a.lock({ type: 'dial', title: '🚡 리프트 조종함', intro: '<div class="paper">열쇠를 돌리자 화면이 켜졌어요. <b>“다음 리프트 출발 시각을 맞추세요.”</b><br>지금 시각은 <b>뻐꾸기 시계</b>에, 출발 시각은 <b>리프트 시간표</b>에 있어요.</div>', wheels: [H, Mn], answer: ['5시', '15분'],
        ok: '삐빅! 리프트가 윙~ 돌아가기 시작해요!', onSolve: () => { a.setFlag('gate'); setTimeout(() => { a.toast('개찰구를 지나 빨간 리프트 의자에 폴짝! 꼭대기로 올라가요. 🚡', 2200); a.next(); }, 1300); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0);
    r.embers.forEach((e, i) => { e.material.emissiveIntensity = 1.2 + Math.sin(tt * 5 + i * 1.7) * .8; }); r.flames.forEach((f, i) => { const s = .6 + Math.abs(Math.sin(tt * 7 + i * 2)) * .5; f.scale.set(1, s, 1); f.position.y = .2 + s * .1; });
    r.fire.intensity = 4 + Math.sin(tt * 9) * .8 + Math.sin(tt * 13) * .5;
    r.rock.rotation.x = Math.sin(tt * 1.1) * .05; const warm = a.flag('bear');
    r.bear.position.x = warm ? 0 : Math.sin(tt * 40) * .008; r.keys.visible = !warm; r.pack.visible = warm;
    r.zz.forEach((z, i) => { const u = (tt * .35 + i / 3) % 1; z.position.set(.25 + u * .3, 1.75 + u * .7, .1); z.material.opacity = 1 - u; z.scale.setScalar(.6 + u * .8); });
    r.pend.rotation.z = Math.sin(tt * 3.2) * .3; r.bird.position.z = .08 + Math.max(0, Math.sin(tt * .9)) ** 8 * .12;
    if (a.flag('locker')) r.ldoor.rotation.y = Math.max(-1.7, r.ldoor.rotation.y - dt * 2); r.hp.visible = !a.flag('locker');
    if (a.flag('gatekey')) r.gL.color.set(0x5aff8a);
    if (a.flag('gate')) { r.spin.rotation.y += dt * 2; r.disp.material.color.set(0x9cff9c); }
    r.chairL.position.x = ((tt * .25) % 1) * 2.4 - 1.2; r.chairL.visible = Math.abs(r.chairL.position.x) < .55;
  },
};

/* ---------- 방 2 : 눈썰매 언덕 꼭대기 (넓은 바깥, 밤하늘) ---------- */
const HW2 = 6.5, HD2 = 7.5, SL = .35;      // SL: 비탈 기울기
const PAT = ['left', 'right', 'right', 'up', 'left', 'right', 'right', 'up', 'left', 'right'];
const room2 = {
  id: 'hilltop', name: '눈썰매 언덕 꼭대기', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: 5.2, yaw: 0 }, bg: 0x0a1430, exposure: 1.15,
  models: [],
  decoys: ['stall'], sparkY: { snowman: 2.6, target: 2.6, shed: 3.4, gate: 3.0 },
  intro: '⛷️ <b>눈썰매 언덕 꼭대기</b><br>리프트를 타고 꼭대기에 도착! 별이 총총, 눈이 펑펑. 저 멀리 산 아래 마을 불빛이 반짝여요. 아침에 만든 눈사람 <b>눈동이</b>가 그대로 서 있어요. 그런데… 코가 없어졌어요?',
  hints: ['눈사람 <b>눈동이</b> 발밑의 글씨를 읽고, 오른쪽 <b>눈싸움 과녁</b>을 살펴봐요. 칸의 점수 × 눈뭉치 개수!', '5점 칸 3개, 3점 칸 4개, 2점 칸 2개예요. 모두 더한 점수가 왼쪽 <b>썰매 창고</b> 비밀번호! 썰매를 얻으면 <b>출발대</b>로 가요.', '창고: 5×3=15, 3×4=12, 2×2=4 → <b>31</b>. 출발대 표지판은 ⬅➡➡⬆ 이 되풀이돼요 → 다음 세 칸은 <b>➡ ⬆ ⬅</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    // 밤하늘 + 별 + 산 + 마을 불빛
    const sky = ctex(8, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#050b22'); gr.addColorStop(.45, '#13265a'); gr.addColorStop(.55, '#3b4f8f'); gr.addColorStop(.62, '#26355f'); gr.addColorStop(1, '#0b1226'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(60, 32, 20), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide })));
    const sp = []; for (let i = 0; i < 260; i++) { const t = rnd(0, 6.28), p = rnd(.08, 1.3); sp.push(Math.cos(t) * Math.cos(p) * 55, Math.sin(p) * 55, Math.sin(t) * Math.cos(p) * 55); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: .35, sizeAttenuation: true })));
    const moon = at(sph(2.2, basic(c, 0xfff8e1), 20), -18, 26, -40); scene.add(moon);
    const snowT = ctex(256, 256, (g, w) => { g.fillStyle = '#eef4ff'; g.fillRect(0, 0, w, w); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(170, 210)},${rnd(190, 220)},255,${rnd(.15, .4)})`; g.fillRect(rnd(0, w), rnd(0, w), 2, 2); } }, [12, 12]);
    const snowM = M(0xffffff, { map: snowT, r: .9 });
    const top = new THREE.Mesh(new THREE.PlaneGeometry(70, 17), snowM); top.rotation.x = -Math.PI / 2; top.position.z = .5; scene.add(top);
    const n = new THREE.Mesh(new THREE.PlaneGeometry(70, 50), snowM); n.rotation.x = -Math.PI / 2 - SL; n.position.set(0, -Math.sin(SL) * 25, -8 - Math.cos(SL) * 25); scene.add(n);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(70, 50), snowM); s.rotation.x = -Math.PI / 2 + SL; s.position.set(0, -Math.sin(SL) * 25, 9 + Math.cos(SL) * 25); scene.add(s);
    for (const [x, z, r2, h] of [[-25, -45, 14, 16], [5, -52, 18, 22], [32, -40, 12, 13], [-40, 10, 14, 12], [40, 18, 12, 10]]) { const m = new THREE.Mesh(new THREE.ConeGeometry(r2, h, 7), M(0x4f6a96, { r: .9 })); m.position.set(x, -16 + h / 2, z); scene.add(m); const cap = new THREE.Mesh(new THREE.ConeGeometry(r2 * .4, h * .4, 7), M(0xf3f7ff, { r: .8 })); cap.position.set(x, -16 + h * .8, z); scene.add(cap); }
    const vl = []; for (let i = 0; i < 40; i++) vl.push(rnd(-14, 14), -15 + rnd(0, 1), -34 + rnd(-6, 4)); const vg = new THREE.BufferGeometry(); vg.setAttribute('position', new THREE.Float32BufferAttribute(vl, 3)); scene.add(new THREE.Points(vg, new THREE.PointsMaterial({ color: 0xffc46b, size: .5 })));
    // 빛
    scene.add(new THREE.HemisphereLight(0xaec6ff, 0x2a2a48, .85)); const mL = new THREE.DirectionalLight(0xdbe6ff, .8); mL.position.set(-8, 12, -10); scene.add(mL);
    const lamp = (x, z) => { const g = new THREE.Group(); g.add(at(cyl(.06, .08, 3.0, M(0x263238, { m: .6 }), 8), 0, 1.5, 0)); g.add(at(sph(.18, M(0xfff3c4, { e: 0xffd27a, ei: 2 }), 12), 0, 3.05, 0)); g.add(at(cyl(.22, .12, .14, M(0x263238), 10), 0, 3.25, 0)); g.position.set(x, 0, z); scene.add(g); const L = new THREE.PointLight(0xffd29a, 9, 10, 1.4); L.position.set(x, 2.9, z); scene.add(L); col(x, z, .2); };
    lamp(-2.8, -4.6); lamp(3.0, -4.4); lamp(-3.6, 4.2); lamp(2.2, 2.2);
    // 내리는 눈
    const fl = []; for (let i = 0; i < 500; i++) fl.push(rnd(-12, 12), rnd(0, 10), rnd(-12, 12)); const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(fl, 3));
    const flakes = new THREE.Points(fg, new THREE.PointsMaterial({ color: 0xffffff, size: .07, transparent: true, opacity: .9, depthWrite: false })); scene.add(flakes);
    // 소나무
    const pine = (x, z, k = 1) => { const g = new THREE.Group(); g.add(at(cyl(.12 * k, .16 * k, .8 * k, M(0x5d4037), 8), 0, .4 * k, 0)); for (let i = 0; i < 3; i++) { g.add(at(new THREE.Mesh(new THREE.ConeGeometry((1.1 - i * .28) * k, 1.3 * k, 9), M(0x1b5e20, { r: .9 })), 0, (1.2 + i * .75) * k, 0)); g.add(at(new THREE.Mesh(new THREE.ConeGeometry((.75 - i * .2) * k, .5 * k, 9), M(0xf3f7ff, { r: .8 })), 0, (1.65 + i * .75) * k, 0)); } g.position.set(x, 0, z); scene.add(g); return g; };
    for (const [x, z, k] of [[-5.9, -6.6, 1], [5.8, -6.5, 1.1], [-6.0, 6.5, 1], [6.0, 6.6, .9], [-8, -2, 1.3], [8.2, -3, 1.4], [-8.4, 3, 1.2], [8, 3.5, 1.3], [-10, -6, 1.5], [10, -7, 1.6], [-11, 7, 1.4], [11, 8, 1.5], [-4, -10, 1.2], [6, -11, 1.3], [-7, 11, 1.3], [7, 11, 1.2]]) { pine(x, z, k); if (Math.abs(x) < 6.6 && Math.abs(z) < 7.6) col(x, z, .8 * k); }
    // 리프트 도착장 (남쪽) + 오르내리는 의자
    const st = new THREE.Group(); const stM = M(0x5d4037, { r: .7 }); for (const [x, z] of [[-1.7, -.7], [1.7, -.7], [-1.7, 1.3], [1.7, 1.3]]) st.add(at(box(.18, 3.3, .18, stM), x, 1.65, z));
    st.add(at(box(4.0, .2, 2.6, M(0x8d6e63)), 0, 3.4, .3)); st.add(at(box(4.2, .25, 2.8, M(0xf3f7ff)), 0, 3.6, .3)); const wheel = new THREE.Mesh(new THREE.TorusGeometry(1.0, .08, 8, 30), M(0x90a4ae, { m: .8, r: .3 })); wheel.rotation.x = Math.PI / 2; wheel.position.set(0, 2.9, .3); st.add(wheel);
    st.add(at(label(c, 1.6, .36, '🚡 리프트 내리는 곳', '#1565c0', '#fff', 30), 0, 2.2, -.8)); faceTo(st, 0, 7.3, 0, 0); scene.add(st);
    obj('back', st, [0, 6.3], '리프트 (산장으로 내려가기)', 1.8); col(-1.7, 6.6, .25); col(1.7, 6.6, .25);
    const chairs = []; for (let i = 0; i < 8; i++) { const ch = new THREE.Group(); ch.add(at(box(.03, .9, .03, M(0x455a64)), 0, .45, 0)); ch.add(at(box(.7, .07, .4, M(0xe53935)), 0, 0, .05)); ch.add(at(box(.7, .35, .06, M(0xe53935)), 0, .18, -.14)); ch.userData.u = i / 8; scene.add(ch); chairs.push(ch); }
    for (const sx of [-1, 1]) { const cab = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 40, 4), M(0x37474f)); const a2 = Math.atan2(11, 33); cab.position.set(sx, 2.9 - 5.5, 7.6 + 16.5); cab.rotation.x = Math.PI / 2 - a2; scene.add(cab); }
    // 눈사람 눈동이 (코가 없어요)
    const sm = new THREE.Group(); const wM = M(0xfafcff, { r: .7 }); sm.add(at(sph(.7, wM, 20), 0, .62, 0)); sm.add(at(sph(.5, wM, 18), 0, 1.6, 0)); sm.add(at(sph(.36, wM, 16), 0, 2.32, 0));
    for (const x of [-.12, .12]) sm.add(at(sph(.055, M(0x212121), 8), x, 2.42, .33)); for (let i = 0; i < 5; i++) { const t = -.6 + i * .3; sm.add(at(sph(.03, M(0x212121), 6), Math.sin(t) * .22, 2.15 + t * t * .14, .335)); } sm.add(at(sph(.04, M(0x9e9e9e), 8), 0, 2.31, .345));
    for (let i = 0; i < 3; i++) sm.add(at(sph(.05, M(0x212121), 8), 0, 1.4 + i * .22, .47 - Math.abs(i - 1) * .02));
    sm.add(at(cyl(.24, .24, .32, M(0x263238), 16), 0, 2.78, 0)); sm.add(at(cyl(.36, .36, .04, M(0x263238), 16), 0, 2.62, 0)); const scarf = new THREE.Mesh(new THREE.TorusGeometry(.38, .08, 8, 20), M(0xe53935, { r: .9 })); scarf.rotation.x = Math.PI / 2; scarf.position.y = 2.0; sm.add(scarf); sm.add(at(box(.14, .45, .06, M(0xe53935)), .2, 1.82, .38));
    const armL = new THREE.Group(); armL.position.set(-.45, 1.7, 0); armL.add(at(cyl(.025, .03, .9, M(0x5d4037), 6), -.4, .2, 0)); armL.children[0].rotation.z = 1.1; sm.add(armL);
    const armR = new THREE.Group(); armR.position.set(.45, 1.7, 0); armR.add(at(cyl(.025, .03, .9, M(0x5d4037), 6), .4, .2, 0)); armR.children[0].rotation.z = -1.1; const carrot = new THREE.Mesh(new THREE.ConeGeometry(.05, .3, 8), M(0xff8f00)); carrot.position.set(.82, .4, .05); carrot.rotation.z = -.4; carrot.visible = false; armR.add(carrot); sm.add(armR);
    const writing = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .7), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: ctex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); TXT(g, '창고 번호 =', w / 2, h * .3, 30, '#ff8f00'); TXT(g, '내 점수 ⛄🎯', w / 2, h * .72, 30, '#ff8f00'); }) })); writing.rotation.x = -Math.PI / 2; writing.position.set(0, .02, 1.25); sm.add(writing);
    faceTo(sm, -1.6, 1.0, 0, 5); scene.add(sm); obj('snowman', sm, [-1.0, 2.7], '눈사람 눈동이', 2.0); col(-1.6, 1.0, .75);
    for (let i = 0; i < 9; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(.09, 10), basic(c, 0xb0c4de, .8)); p.rotation.x = -Math.PI / 2; const u = i / 8; p.position.set(-1.0 + u * 4.3 + (i % 2) * .15, .015, .4 - u * .7); scene.add(p); }
    // 눈싸움 과녁 (동쪽): 가운데 5점, 둘째 3점, 바깥 2점
    const tg = new THREE.Group(); for (const x of [-.6, .6]) tg.add(at(box(.1, 1.4, .1, M(0x5d4037)), x, .7, -.05));
    const rings = [[1.0, 0x1e88e5, '2'], [.66, 0xe53935, '3'], [.33, 0xfdd835, '5']]; rings.forEach(([rr, cl], i) => { const d = new THREE.Mesh(new THREE.CircleGeometry(rr, 36), M(cl, { r: .6 })); d.position.set(0, 1.85, .02 + i * .01); tg.add(d); });
    tg.add(at(box(2.1, 2.1, .06, M(0x6d4c41)), 0, 1.85, -.03));
    rings.forEach(([rr, , t], i) => { const lb = label(c, .2, .2, t + '점', 'rgba(0,0,0,0)', '#fff', 90); lb.material.transparent = true; lb.position.set(0, 1.85 + (i === 2 ? -.12 : rr - .17), .06); tg.add(lb); });
    const splat = (r1, r2, a0) => { const sp2 = at(sph(.075, M(0xffffff, { r: .6 }), 8), Math.cos(a0) * (r1 + r2) / 2, 1.85 + Math.sin(a0) * (r1 + r2) / 2, .07); sp2.scale.z = .35; tg.add(sp2); };
    [.5, 2.4, 4.2].forEach(a0 => splat(0, .25, a0)); [.3, 1.9, 3.4, 5.2].forEach(a0 => splat(.36, .62, a0)); [1.2, 4.6].forEach(a0 => splat(.7, .97, a0));
    tg.add(at(label(c, 1.6, .3, '⛄ 눈싸움 과녁', '#283593', '#fff', 32), 0, 3.1, 0));
    faceTo(tg, 4.9, -.2, 0, -.2); scene.add(tg); obj('target', tg, [3.2, -.2], '눈싸움 과녁', 2.0); col(4.9, -.8, .3); col(4.9, .4, .3);
    // 썰매 창고 (서쪽)
    const sh = new THREE.Group(); const plank = M(0x8d5a2b, { r: .7 }); sh.add(at(box(2.2, 2.3, .1, plank), 0, 1.15, -1.25)); for (const x of [-1.05, 1.05]) sh.add(at(box(.1, 2.3, 2.6, plank), x, 1.15, 0)); for (const x of [-.9, .9]) sh.add(at(box(.4, 2.3, .1, plank), x, 1.15, 1.25)); sh.add(at(box(1.4, .4, .1, plank), 0, 2.1, 1.25)); sh.add(at(box(2.1, .04, 2.5, M(0x4e342e)), 0, .02, 0)); const inL = new THREE.PointLight(0xffe0b0, 1.5, 3, 2); inL.position.set(0, 1.8, 0); sh.add(inL); for (const s2 of [-1, 1]) { const rf = box(1.5, .14, 2.9, M(0xf3f7ff, { r: .8 })); rf.position.set(s2 * .55, 2.65, 0); rf.rotation.z = -s2 * .6; sh.add(rf); }
    const gabS = new THREE.Shape(); gabS.moveTo(-1.1, 0); gabS.lineTo(1.1, 0); gabS.lineTo(0, .75); gabS.closePath(); for (const zz of [-1.3, 1.3]) { const gm = new THREE.Mesh(new THREE.ShapeGeometry(gabS), M(0x8d5a2b, { side: THREE.DoubleSide })); gm.position.set(0, 2.3, zz); sh.add(gm); }
    const sdoor = new THREE.Group(); sdoor.position.set(-.7, 0, 1.31); sdoor.add(at(box(1.4, 1.9, .06, M(0xc62828, { r: .6 })), .7, .95, 0)); for (const y of [.5, 1.4]) sdoor.add(at(box(1.3, .08, .03, M(0xffffff)), .7, y, .04)); const xb = at(box(.08, 1.4, .03, M(0xffffff)), .7, .95, .04); xb.rotation.z = .55; sdoor.add(xb); sh.add(sdoor);
    sh.add(at(box(.24, .32, .06, M(0x263238)), .9, 1.2, 1.36)); sh.add(at(label(c, 1.4, .3, '🛷 썰매 창고', '#4e342e', '#fff', 34), 0, 2.15, 1.34));
    const sleds = new THREE.Group(); for (let i = 0; i < 3; i++) { const sl = at(box(.5, .08, 1.0, M([0xe53935, 0x1e88e5, 0x43a047][i], { r: .4 })), -.55 + i * .55, .55, -.95); sl.rotation.x = -1.25; sleds.add(sl); } sh.add(sleds);
    faceTo(sh, -5.3, -1.8, 0, -1.8); scene.add(sh); obj('shed', sh, [-2.7, -1.8], '썰매 창고', 2.0); col(-5.3, -2.8, 1.0); col(-5.3, -1.8, 1.0); col(-5.3, -.8, 1.0);
    // 출발대 (북쪽 끝) + 규칙 표지판 + 비탈 썰매길
    const gt = new THREE.Group(); gt.add(at(box(2.6, .25, 2.0, M(0x8d6e63)), 0, .12, 0)); for (const x of [-1.3, 1.3]) gt.add(at(box(.16, 3.0, .16, M(0x1565c0)), x, 1.5, .8));
    gt.add(at(box(2.8, .5, .12, M(0x1565c0)), 0, 3.0, .8)); gt.add(at(label(c, 2.4, .36, '🛷 출발 START', '#1565c0', '#fff', 40), 0, 3.0, .87));
    const board = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .7), M(0xffffff, { r: .8, map: ctex(1024, 300, (g, w, h) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, h); TXT(g, '썰매길 표지판 — 규칙대로 운전해요!', w / 2, 40, 40, '#1565c0'); const cw = w / 13; for (let i = 0; i < 13; i++) { const x = cw * (i + .5); g.fillStyle = i < 10 ? '#e3f2fd' : '#ffffff'; g.fillRect(x - cw * .42, 90, cw * .84, 170); g.strokeStyle = '#90a4ae'; g.lineWidth = 3; g.strokeRect(x - cw * .42, 90, cw * .84, 170); if (i < 10) arrow(g, x, 175, 26, PAT[i], '#d32f2f'); else { g.fillStyle = '#eef4ff'; g.beginPath(); g.arc(x, 175, 30, 0, 7); g.fill(); TXT(g, '❄', x, 175, 44, '#90caf9'); } } }) }));
    board.position.set(0, 1.55, .89); gt.add(board); gt.add(at(box(2.5, .8, .06, M(0x37474f)), 0, 1.55, .85));
    const bar = new THREE.Group(); bar.position.set(-1.2, .9, 1.0); bar.add(at(box(2.4, .07, .07, M(0xe53935)), 1.2, 0, 0)); for (let i = 0; i < 4; i++) bar.add(at(box(.3, .075, .075, M(0xffffff)), .3 + i * .6, 0, 0)); gt.add(bar);
    faceTo(gt, .8, -6.6, .8, 0); scene.add(gt); obj('gate', gt, [.8, -4.9], '썰매 출발대', 2.0); col(-.5, -5.8, .25); col(2.1, -5.8, .25);
    const lane = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 40), M(0xcfe0ff, { r: .5 })); lane.rotation.x = -Math.PI / 2 - SL; lane.position.set(.8, .01 - Math.sin(SL) * 20 + .02, -7.6 - Math.cos(SL) * 20); scene.add(lane);
    for (let i = 0; i < 8; i++) for (const sx of [-1.1, 1.1]) { const d = 2 + i * 3, fz = -7.6 - Math.cos(SL) * d, fy = -Math.sin(SL) * d; const p = new THREE.Group(); p.add(at(cyl(.03, .03, 1.2, M(0x37474f), 6), 0, .6, 0)); p.add(at(box(.35, .22, .02, M(i % 2 ? 0xe53935 : 0x1e88e5)), .17, 1.05, 0)); p.position.set(.8 + sx, fy, fz); scene.add(p); }
    const rideSled = new THREE.Group(); rideSled.add(at(box(.55, .1, 1.1, M(0xe53935, { r: .4 })), 0, .25, 0)); rideSled.add(at(box(.55, .3, .08, M(0xe53935)), 0, .4, .52)); rideSled.position.set(.8, 0, -6.4); rideSled.visible = false; scene.add(rideSled);
    // 포장마차 (헛다리)
    const stl = new THREE.Group(); stl.add(at(box(1.8, .95, .8, M(0x8d6e63)), 0, .48, 0)); for (const x of [-.85, .85]) stl.add(at(box(.08, 2.2, .08, M(0x5d4037)), x, 1.1, -.35));
    const aw = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.0), M(0xffffff, { side: THREE.DoubleSide, map: ctex(256, 128, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#fff' : '#e53935'; g.fillRect(i * w / 8, 0, w / 8, h); } }) })); aw.position.set(0, 2.15, .05); aw.rotation.x = -1.0; stl.add(aw);
    stl.add(at(cyl(.22, .2, .25, M(0x9e9e9e, { m: .7 }), 14), -.4, 1.08, 0)); stl.add(at(label(c, 1.2, .26, '어묵·호떡 — 오늘은 끝!', '#fff8e1', '#c62828', 22), .3, 1.15, .41));
    faceTo(stl, 4.4, 4.7, 0, 2); scene.add(stl); obj('stall', stl, [3.3, 3.6], '포장마차', 1.6); col(4.4, 4.7, .9);
    // 불꽃놀이 (마지막)
    const fw = []; for (let k = 0; k < 5; k++) { const g = new THREE.Group(); const cl = [0xff5252, 0xffd740, 0x69f0ae, 0x40c4ff, 0xe040fb][k]; for (let i = 0; i < 26; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.18, 6, 4), basic(c, cl, 1, true)); const th = rnd(0, 6.28), ph = rnd(-1.4, 1.4); p.userData.d = new THREE.Vector3(Math.cos(th) * Math.cos(ph), Math.sin(ph), Math.sin(th) * Math.cos(ph)); g.add(p); } g.position.set(-12 + k * 6, 8 + (k % 2) * 4, -32); g.userData.o = k * .37; g.visible = false; scene.add(g); fw.push(g); }
    return { flakes, chairs, sdoor, sleds, bar, carrot, armR, rideSled, fw, scarf };
  },
  objects: {
    back(a) { a.back(); },
    stall(a) { a.toast('포장마차는 문을 닫았어요. 어묵 국물 냄새만 솔솔~ 🍢', 2000); },
    snowman(a) {
      if (a.flag('exit')) return;
      a.done('snowman');
      a.look('⛄ 눈사람 눈동이', '<div class="paper">아침에 우리가 만든 눈사람 <b>눈동이</b>예요. 그런데 <b>당근 코</b>가 없어졌어요!<br>발밑 눈 위에 당근으로 꾹꾹 눌러 쓴 삐뚤빼뚤한 글씨가 있어요.<br><i style="color:#e65100">“썰매 창고 번호 = 내 눈싸움 점수! 과녁을 봐~”</i><br>발자국이 과녁 쪽으로 이어져 있어요. 누가 쓴 걸까요?</div>', 'snowman');
    },
    target(a) {
      a.done('target');
      a.look('🎯 눈싸움 과녁', '<svg viewBox="0 0 240 240" width="220" style="display:block;margin:4px auto"><circle cx="120" cy="120" r="110" fill="#1e88e5"/><circle cx="120" cy="120" r="72" fill="#e53935"/><circle cx="120" cy="120" r="36" fill="#fdd835"/>' + [[.5, 18], [2.4, 18], [4.2, 18], [.3, 54], [1.9, 54], [3.4, 54], [5.2, 54], [1.2, 91], [4.6, 91]].map(([t, r]) => `<circle cx="${(120 + Math.cos(t) * r).toFixed(0)}" cy="${(120 - Math.sin(t) * r).toFixed(0)}" r="9" fill="#fff" stroke="#90a4ae"/>`).join('') + '<text x="120" y="226" font-size="16" text-anchor="middle" fill="#fff">2점</text><text x="120" y="66" font-size="16" text-anchor="middle" fill="#fff">3점</text><text x="120" y="102" font-size="14" text-anchor="middle" fill="#333">5점</text></svg><div class="paper">하얀 점은 눈뭉치가 맞은 자리예요. <b>가운데 노랑 5점, 빨강 3점, 바깥 파랑 2점</b>이에요.<br>칸마다 <b>점수 × 맞은 개수</b>를 구해 모두 더해 봐요!</div>', 'target');
    },
    shed(a) {
      if (a.flag('shed')) return a.toast('창고에는 다른 썰매들만 남았어요.');
      a.lock({ type: 'number', title: '🛷 썰매 창고', intro: '<div class="paper">창고 문에 번호 자물쇠가 걸려 있어요.<br>눈 위의 당근 글씨: <i>“썰매 창고 번호 = 내 눈싸움 점수!”</i></div>', placeholder: '점수', max: 3, answer: '31',
        wrong: v => { const s = String(v).trim(); return s === '9' ? '눈뭉치 개수만 셌네요! 칸마다 점수를 곱해요.' : s === '10' ? '칸의 점수만 더했어요. 맞은 개수만큼 곱해요!' : s === '27' ? '바깥 파랑 2점 칸도 잊지 마요!' : null; },
        ok: '철커덕! 창고 문이 열렸어요.', onSolve: () => { a.setFlag('shed'); a.give('sled', '빨간 1인승 썰매예요. 출발대에서 골라 써요.'); } });
    },
    gate(a, sel) {
      if (a.flag('exit')) return;
      if (!a.flag('sledon')) {
        if (sel !== 'sled') return a.toast(a.has('sled') ? '🛷 썰매를 골라 출발대에 놓아요!' : '출발대예요. 그런데 썰매가 없어요! 썰매는 <b>썰매 창고</b>에 있대요.', 2400);
        a.take('sled'); a.setFlag('sledon');
      }
      const ar = { left: '⬅', right: '➡', up: '⬆' };
      a.lock({ type: 'dir', title: '🛷 썰매 운전', intro: `<div class="paper">눈보라에 표지판 세 개가 눈에 덮였어요!<br><b style="font-size:22px">${PAT.map(d => ar[d]).join(' ')} ❓ ❓ ❓</b><br>되풀이되는 <b>규칙</b>을 찾아 이어질 세 방향으로 썰매를 몰아요.</div>`, answer: ['right', 'up', 'left'],
        ok: '쌩~ 썰매가 미끄러져 내려가요!', onSolve: () => { a.setFlag('exit'); a.done('gate'); setTimeout(() => a.look('⛄ 뒤를 돌아보니…', '<div class="paper">쌩쌩 출발하는 순간 뒤를 돌아보니, 눈사람 <b>눈동이</b>가 나뭇가지 팔을 흔들고 있어요. 그 손에는 없어졌던 <b>당근 코</b>가 꼭 쥐여 있었지요!<br>눈 위의 당근 글씨는 바로 눈동이가 쓴 거였어요. <i>“내일 또 놀러 와~!”</i><br>산 아래에서 펑! 펑! 불꽃이 터지기 시작해요. 🎆</div>'), 1300); setTimeout(() => a.win(), 3800); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1);
    const p = r.flakes.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * (.6 + (i % 5) * .12); if (y < 0) y += 10; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(tt + i) * dt * .1); } p.needsUpdate = true;
    r.chairs.forEach((ch, i) => { const u = (ch.userData.u + tt * .02) % 1; const up = i % 2 === 0; const x = up ? -1 : 1; const t2 = up ? 1 - u : u; ch.position.set(x, 2.0 - 11 * t2, 7.6 + 33 * t2); ch.rotation.y = up ? Math.PI : 0; });
    if (a.flag('shed')) { r.sdoor.rotation.y = Math.max(-1.6, r.sdoor.rotation.y - dt * 2); r.sleds.children[0].visible = false; }
    r.armR.rotation.z = a.flag('exit') ? .5 + Math.sin(tt * 6) * .35 : 0; r.carrot.visible = a.flag('exit');
    if (a.flag('sledon')) r.rideSled.visible = true;
    if (a.flag('exit')) {
      r.bar.rotation.z = Math.min(1.5, r.bar.rotation.z + dt * 2);
      const s = r.rideSled.position; if (s.z > -40) { s.z -= dt * 4; s.y = s.z < -7.6 ? -Math.tan(SL) * (-7.6 - s.z) : 0; r.rideSled.rotation.x = s.z < -7.6 ? -SL : 0; }
      r.fw.forEach(g => { g.visible = true; const u = (tt * .45 + g.userData.o) % 1; g.children.forEach(pp => { pp.position.copy(pp.userData.d).multiplyScalar(u * 5); pp.material.opacity = 1 - u; }); });
    }
  },
};

export default {
  id: 'g2-sled-3d', title: '겨울 눈썰매장', emoji: '🛷', subtitle: '2학년 · 수학', grade: 2, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd54f', night: '#0b1a33', panel: 'rgba(12,28,56,.9)', box1: '#1a3a66', box2: '#102a4c', line: 'rgba(200,230,255,.45)' },
  story: '<p>겨울방학, 가족과 함께 <b>반짝 눈썰매장</b>에 놀러 왔어요. 아침에는 언덕 꼭대기에서 커다란 눈사람 <b>눈동이</b>도 만들었지요.</p><p>오후에 산장 소파에서 코코아를 마시다 깜빡 잠이 들었는데… 눈을 떠 보니 산장엔 아무도 없어요! 문에는 엄마 쪽지, 난롯가에는 관리인 <b>곰 아저씨</b>가 쿨쿨 자고 있어요.</p><p>6시 불꽃놀이 전에 <b>리프트를 타고 꼭대기로 올라가 썰매를 타고</b> 산 아래로 내려가요! 찾은 물건은 소지품에서 <b>골라서 써요</b>. 막히면 💡 힌트!</p>',
  winText: '<p>쌩쌩~ 썰매를 타고 산 아래 매표소에 도착하자 <b>펑! 펑!</b> 불꽃놀이가 시작됐어요. 엄마가 달려와 꼭 안아 주었어요.</p><p>겨울잠에 빠진 곰 아저씨 대신 혼자서 리프트를 타고 썰매를 탔다는 이야기에 모두 깜짝 놀랐지요. 그런데 아무도 믿지 않는 이야기가 하나 있어요. <b>눈사람 눈동이가 길을 알려 줬다는 것!</b> ⛄🎆</p>',
  titles: ['🏆 눈썰매장 탐험왕', '⛄ 눈동이의 단짝', '🛷 씽씽 썰매꾼', '☕ 코코아 한 잔 손님'],
  items: {
    hotpack: { n: '핫팩', e: '♨️', d: '흔들면 따끈따끈해져요.' },
    liftkey: { n: '리프트 열쇠', e: '🔑', d: '곰 아저씨가 꼭 쥐고 있던 리프트 개찰구 열쇠예요.' },
    sled: { n: '1인승 썰매', e: '🛷', d: '빨간 눈썰매예요. 출발대에서 골라 써요.' },
  },
  combos: [],
  rooms: [room1, room2],
};
