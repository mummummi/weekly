/* 5학년 「날씨 연구소의 비밀」 (새 버전) — 방 3개 (관측실 ↔ 구름 실험실 ↔ 옥상 기상대)
   구름 박사님의 날씨 연구소에 견학 온 날. 박사님은 보이지 않고, 갑자기 경보가 울려요. “태풍 접근! 연구소를 잠급니다!”
   창밖엔 먹구름과 번개, 따뜻한 의자, 젖은 장화 자국… 박사님은 어디로 가셨을까요?
   방 1 관측실(16 × 12 m, 통유리창 너머 먹구름 도시·빗줄기·번개, 날씨 지도 화면)
     건습구 습도계(20 ℃ / 17 ℃) · 날씨 책장(match 이슬·안개·구름 + 습도표) → ☀️ 4
     박사님 책상(number 20 × 10 × 5 = 1000 cm³) → 건전지 · 습도 자물쇠 문(74)
   방 2 구름 실험실(18 × 12 m, 유리 통 속에서 소용돌이치는 태풍 모형, 냉동고, 구름 병)
     태풍 실험대(quiz 속력) → 페트리 접시 + 태풍 모형 정지
     반전 ① ‘태풍 접근’ 경보의 정체 = 켜진 채 돌아가던 태풍 모형. 연구소 풍속 센서가 모형 바람을 진짜 태풍으로 착각!
     냉동고(0.4 × 3 = 1.2) → 얼음 · 얼음 + 접시 → 얼음 접시 · 구름 병 + 얼음 접시 → 구름 ‘응결’ + ☁️ 7 · 문(응결)
   방 3 옥상 기상대(24 × 20 m, 도시가 내려다보이는 옥상, 풍향 풍속계·우량계·기상 풍선 발사대·관측탑)
     풍향 풍속계 + 건전지 → 바람 퀴즈 → 🌀 2 · 우량계(2.5 × 4 = 10) → 헬륨 통 · 기상 풍선 + 헬륨 → 247 → 발사!
     반전 ② 박사님은 사라진 게 아니라 관측탑 꼭대기에서 ‘꼬마 기상 연구원’ 시험을 지켜보고 계셨어요
     풍선이 구름층을 뚫고 햇빛 위로 → 먹구름이 걷히고 도시 위로 무지개, 박사님이 임명장을 들고 내려오세요
   교과: 과학(습도, 이슬·안개·구름, 응결, 바람과 기압, 강수량) · 수학(직육면체의 부피, 소수의 곱셈, 속력) */
import { TXT, label, screen, plane, sm, sprite, glowTex, noiseTex, person, skySphere, railing, fader, fadeTo, flatten, hitBox, modalOn, camApply, confetti, confBurst, confStep, rr, setSeed } from '../engine/kit2.js?v=23';
const put = (p, o) => (p.add(o), o);

const humTable = `<table class="rec" style="background:#fff;color:#123;border-radius:8px"><thead><tr><th style="color:#123">건구 온도</th><th style="color:#123">차 1℃</th><th style="color:#123">차 2℃</th><th style="color:#123">차 3℃</th><th style="color:#123">차 4℃</th></tr></thead><tbody><tr><td>18℃</td><td>90</td><td>80</td><td>71</td><td>62</td></tr><tr><td>20℃</td><td>91</td><td>83</td><td>74</td><td>66</td></tr><tr><td>22℃</td><td>92</td><td>83</td><td>76</td><td>68</td></tr></tbody></table><p class="small">습도표 (단위: %)</p>`;
const tileTex = (c, rep, a = '#eceff1', b = '#b0bec5') => c.ctex(256, 256, (g, w) => { g.fillStyle = a; g.fillRect(0, 0, w, w); g.strokeStyle = b; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, w); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } }, rep);
const wallTex = (c, rep) => c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#e3eef6'; g.fillRect(0, 0, w, h); g.fillStyle = '#cfdde8'; g.fillRect(0, h * .74, w, h * .26); g.fillStyle = '#4fa3d8'; g.fillRect(0, h * .72, w, 5); }, rep);
function skyTex(c, k) { return c.ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); if (k === 'storm') { gr.addColorStop(0, '#3a4452'); gr.addColorStop(.48, '#7c8794'); gr.addColorStop(.52, '#59636e'); gr.addColorStop(1, '#2c333b'); } else { gr.addColorStop(0, '#3d8fd6'); gr.addColorStop(.48, '#bfe3f8'); gr.addColorStop(.52, '#8fb3c8'); gr.addColorStop(1, '#5a7a8c'); } g.fillStyle = gr; g.fillRect(0, 0, w, h); }); }
function city(c, P, y0, n, rmin, rmax) { const { THREE, M, box, at } = c; const g = new THREE.Group(); g.position.y = y0; P.add(g); const winT = c.ctex(64, 128, (gg, w, h) => { gg.fillStyle = '#8fa3b3'; gg.fillRect(0, 0, w, h); for (let y = 6; y < h; y += 14) for (let x = 6; x < w; x += 14) { gg.fillStyle = rr() > .6 ? '#ffe9a8' : '#3d5568'; gg.fillRect(x, y, 8, 9); } }, [1, 2]); for (let i = 0; i < n; i++) { const hgt = 6 + rr() * 26, wd = 3 + rr() * 4; const b = new THREE.Mesh(new THREE.BoxGeometry(wd, hgt, wd), M([0xb0bec5, 0x90a4ae, 0xcfd8dc, 0xa1887f][i % 4], { r: .9, map: winT })); const ang = rr() * Math.PI * 2, d = rmin + rr() * (rmax - rmin); b.position.set(Math.cos(ang) * d, hgt / 2, Math.sin(ang) * d); g.add(b); } const gr = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), M(0x6d7f5a, { r: 1 })); gr.rotation.x = -Math.PI / 2; g.add(gr); return g; }
function cloudPuff(c, s, col = 0xffffff, op = .95) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const m = M(col, { r: 1, t: op < 1, op }); for (let k = 0; k < 5; k++) g.add(at(sph(s * (.6 + rr() * .5), m, 12), (k - 2) * s * .8, (rr() - .3) * s * .4, (rr() - .5) * s * .5)); return g; }
function rainFx(c, P, cx, cz, w, d, h, n, y0 = 0) { const { THREE } = c; const geo = new THREE.BufferGeometry(); const pos = new Float32Array(n * 6); const seeds = []; for (let i = 0; i < n; i++) { const x = cx + (rr() - .5) * w, z = cz + (rr() - .5) * d, y = y0 + rr() * h; seeds.push([x, y, z]); } geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const m = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xbfd9ee, transparent: true, opacity: .55 })); m.frustumCulled = false; P.add(m); return { m, seeds, h, y0 }; }
function rainStep(R, tt, k) { const a = R.m.geometry.attributes.position; R.seeds.forEach(([x, y, z], i) => { const yy = R.y0 + ((y - R.y0 - tt * 14) % R.h + R.h) % R.h; a.setXYZ(i * 2, x, yy, z); a.setXYZ(i * 2 + 1, x - .05, yy + .5, z); }); a.needsUpdate = true; R.m.material.opacity = .55 * k; R.m.visible = k > .01; }
function weatherBalloon(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const ball = new THREE.Group(); ball.position.y = 3.2; g.add(ball); const bm = new THREE.Mesh(new THREE.SphereGeometry(1.4, 24, 16), M(0xffffff, { r: .3, t: true, op: .92 })); bm.scale.y = 1.15; ball.add(bm); ball.add(at(cyl(.08, .2, .4, M(0xeeeeee), 10), 0, -1.65, 0)); const line = at(cyl(.01, .01, 2.0, M(0x555555), 4), 0, 1.9, 0); g.add(line); const box2 = new THREE.Group(); box2.position.y = .55; g.add(box2); box2.add(at(box(.55, .45, .4, M(0xff7043, { r: .6 })), 0, 0, 0)); const sc = label(c, .4, .2, '📡 GPS', '#263238', '#69f0ae', 30); sc.position.set(0, .02, .21); box2.add(sc); return { g, ball, box2 }; }
function anemometer(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); g.add(at(cyl(.06, .08, 3.0, M(0xb0bec5, { r: .4 }), 8), 0, 1.5, 0)); const cups = new THREE.Group(); cups.position.y = 3.1; g.add(cups); for (let i = 0; i < 3; i++) { const arm = new THREE.Group(); arm.rotation.y = i * Math.PI * 2 / 3; cups.add(arm); arm.add(at(box(.6, .03, .03, M(0x90a4ae)), .3, 0, 0)); const cup = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0xff7043, { side: THREE.DoubleSide })); cup.rotation.z = Math.PI / 2; cup.position.set(.6, 0, 0); arm.add(cup); } const vane = new THREE.Group(); vane.position.y = 2.5; g.add(vane); vane.add(at(box(.9, .03, .03, M(0x455a64)), 0, 0, 0)); vane.add(at(box(.03, .3, .3, M(0x1e88e5)), -.45, 0, 0)); const ar = new THREE.Mesh(new THREE.ConeGeometry(.08, .2, 8), M(0xe53935)); ar.rotation.z = -Math.PI / 2; ar.position.x = .5; vane.add(ar); return { g, cups, vane }; }

/* ===================== 방 1: 관측실 ===================== */
const room1 = {
  id: 'obs', far: 600, name: '관측실',
  bounds: { type: 'rect', hw: 7.6, hd: 5.6 },
  start: { x: 0, z: 4.2, yaw: 0 }, backStart: { x: 5.6, z: -4.2, yaw: Math.PI },
  bg: 0x1a222c, exposure: 1.15, models: [], decoys: ['chair', 'boots', 'tv', 'window'],
  sparkY: { hygro: 2.2, shelf: 2.4, desk: 1.4, door: 2.8, chair: 1.2, boots: .6, tv: 2.8, window: 2.6 },
  intro: '🌤️ <b>관측실</b><br>삐뽀삐뽀! <b>“태풍 접근! 연구소를 잠급니다!”</b> 창밖엔 먹구름과 번개… 구름 박사님은 어디 계실까요?',
  hints: ['<b>건습구 습도계</b>로 두 온도를 확인하고, <b>날씨 책장</b>의 습도표에서 습도를 찾아요. <b>박사님 책상</b>의 빗물 통 문제도 풀어요.', '습도표에서 건구 온도 20 ℃ 줄과, 건구·습구 온도의 차(20 − 17 = 3 ℃) 칸이 만나는 곳을 봐요. 부피는 가로 × 세로 × 높이.', '이슬 = 차가워진 물체의 표면, 안개 = 지표면 가까운 공기 중, 구름 = 높은 하늘. 부피 20 × 10 × 5 = <b>1000</b>. 문: 습도 <b>74</b> %.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(5401);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 5;
    r.hemi = new THREE.HemisphereLight(0xdfeaf5, 0x2a3038, .55); P.add(r.hemi); P.add(new THREE.AmbientLight(0x4a5868, .35));
    for (const [x, z] of [[-3.5, -1], [3.5, -1], [0, 2.8]]) { const L = new THREE.PointLight(0xf0f6ff, 6, 12, 1.3); L.position.set(x, H - .4, z); P.add(L); S.add(at(cyl(.5, .5, .06, M(0xffffff, { e: 0xffffff, ei: .9 }), 16), x, H - .03, z)); }
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), M(0xffffff, { r: .7, map: tileTex(c, [5, 4]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: wallTex(c, [4, 1]) });
    S.add(plane(c, 16, H, wM, 0, H / 2, 6, Math.PI)); S.add(plane(c, 12, H, wM, 8, H / 2, 0, -Math.PI / 2)); S.add(plane(c, 12, H, wM, -8, H / 2, 0, Math.PI / 2)); S.add(plane(c, 16, .9, wM, 0, .45, -6, 0)); S.add(plane(c, 16, .7, wM, 0, H - .35, -6, 0));
    S.add(at(box(16, 3.4, .05, M(0xbfe0f5, { t: true, op: .14, r: .05 })), 0, 2.6, -6)); for (let x = -8; x <= 8; x += 2) S.add(at(box(.12, 3.4, .14, M(0x546e7a)), x, 2.6, -5.98));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), M(0xeceff1, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    P.add(skySphere(c, skyTex(c, 'storm'), 200)); city(c, P, -22, 60, 30, 110); r.clouds = []; for (let i = 0; i < 10; i++) { const cl = cloudPuff(c, 4 + rr() * 3, 0x5f6a76, 1); cl.position.set(-60 + i * 13, 12 + rr() * 8, -50 - rr() * 30); P.add(cl); r.clouds.push(cl); }
    r.rain = rainFx(c, P, 0, -14, 40, 14, 30, 260, -16); r.flash = new THREE.PointLight(0xd8e8ff, 0, 60, 1); r.flash.position.set(0, 8, -16); P.add(r.flash);
    /* 날씨 지도 화면(북쪽 위, 경보) */
    r.tv = screen(c, 3.0, 1.7, 480, 272, (g, w, h) => { g.fillStyle = '#0d2238'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a7a4a'; g.beginPath(); g.ellipse(250, 150, 70, 110, .3, 0, 7); g.fill(); g.strokeStyle = '#ff5252'; g.lineWidth = 6; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(150, 170, 20 + k * 16, 0, 5); g.stroke(); } g.fillStyle = '#c62828'; g.fillRect(0, 0, w, 46); TXT(g, '⚠ 태풍 접근! 연구소 잠금', w / 2, 24, 28, '#ffffff'); TXT(g, '풍속 센서: 초속 38 m', w / 2, 248, 22, '#ffeb3b'); }); r.tv.position.set(-5.2, 3.9, 5.95); r.tv.rotation.y = Math.PI; P.add(r.tv); const tvH = new THREE.Group(); tvH.position.set(-5.2, 0, 5.8); P.add(tvH); put(tvH, hitBox(c, 3, 2, .3)).position.y = 3.9; obj('tv', tvH, [-5.2, 4.2], '날씨 지도 화면', 2.4);
    r.alarm = M(0x550000, { e: 0xff1744, ei: 1 }); S.add(at(sph(.18, r.alarm, 10), 0, H - .3, 5.9)); r.alL = new THREE.PointLight(0xff3030, 0, 12, 1.3); r.alL.position.set(0, 4, 4); P.add(r.alL);
    /* 건습구 습도계(서쪽 벽) */
    const hg = new THREE.Group(); hg.position.set(-7.95, 0, -2.2); hg.rotation.y = Math.PI / 2; P.add(hg); hg.add(at(box(1.2, 1.6, .1, M(0xffffff, { r: .5 })), 0, 2.2, 0)); for (const [x, col2, t] of [[-.3, '#e53935', '20℃'], [.3, '#1e88e5', '17℃']]) { hg.add(at(cyl(.05, .05, 1.1, M(0xeeeeee, { t: true, op: .7 }), 8), x, 2.25, .08)); hg.add(at(cyl(.035, .035, .5 + (x < 0 ? .25 : .1), M(parseInt(col2.slice(1), 16)), 8), x, 1.95 + (x < 0 ? .12 : .05), .1)); const lb = label(c, .4, .16, t, '#ffffff', col2, 34); lb.position.set(x, 2.95, .07); hg.add(lb); } const wick = at(box(.14, .25, .1, M(0xf5f5f5)), .3, 1.6, .1); hg.add(wick); hg.add(at(box(.3, .15, .2, M(0x4fc3f7, { t: true, op: .6 })), .3, 1.45, .12)); const hgl = label(c, 1.1, .2, '건습구 습도계', '#ffffff', '#263238', 26); hgl.position.set(0, 1.25, .07); hg.add(hgl);
    obj('hygro', hg, [-6.4, -2.2], '건습구 습도계', 2.0);
    /* 날씨 책장(서쪽 남) */
    const sh = new THREE.Group(); sh.position.set(-7.55, 0, 2.6); sh.rotation.y = Math.PI / 2; P.add(sh); sh.add(at(box(2.6, 2.8, .6, M(0x8d6e63)), 0, 1.4, 0)); const bookT = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#5d4037'; g.fillRect(0, 0, w, h); for (let row = 0; row < 4; row++) { let x = 4; while (x < w - 8) { const bw = 10 + rr() * 12; g.fillStyle = ['#1e88e5', '#43a047', '#fb8c00', '#8e24aa', '#e53935', '#00acc1'][Math.floor(rr() * 6)]; g.fillRect(x, row * 64 + 8, bw, 50); x += bw + 2; } } }); sh.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.5), M(0xffffff, { map: bookT })), 0, 1.45, .31)); sh.add(at(box(.6, .4, .4, M(0x1e88e5, { r: .5 })), .7, .22, .5));
    col(-7.6, 2.6, 1.0); col(-7.6, 1.6, .6); col(-7.6, 3.6, .6); obj('shelf', sh, [-6.2, 2.6], '날씨 책장', 2.0);
    /* 박사님 책상(동쪽) + 빗물 통 */
    const dk = new THREE.Group(); dk.position.set(5.6, 0, 1.6); P.add(dk); dk.add(at(box(2.8, .1, 1.3, M(0xeceff1)), 0, .85, 0)); for (const [x, z] of [[-1.3, -.55], [1.3, -.55], [-1.3, .55], [1.3, .55]]) dk.add(at(box(.08, .85, .08, M(0x546e7a)), x, .42, z)); dk.add(at(box(.8, .3, .4, M(0x4fc3f7, { t: true, op: .45 })), -.6, 1.05, 0)); dk.add(at(box(.78, .12, .38, M(0x1e88e5, { t: true, op: .7 })), -.6, .96, 0)); const rl = label(c, .9, .2, '20 × 10 × 5 cm', '#ffffff', '#1565c0', 26); rl.position.set(-.6, 1.32, .01); dk.add(rl); dk.add(at(box(.6, .4, .05, M(0x263238)), .7, 1.12, -.3)); r.drw = new THREE.Group(); r.drw.position.set(.5, .7, .6); dk.add(r.drw); r.drw.add(at(box(.9, .2, .1, M(0xb0bec5)), 0, 0, 0));
    col(5.6, 1.6, 1.3); col(4.6, 1.6, .7); col(6.6, 1.6, .7); obj('desk', dk, [5.6, 3.2], '박사님 책상', 2.0);
    const ch = new THREE.Group(); ch.position.set(5.6, 0, 3.0); ch.rotation.y = Math.PI + .4; P.add(ch); ch.add(at(box(.6, .1, .6, M(0x1e88e5)), 0, .5, 0)); ch.add(at(box(.6, .7, .08, M(0x1e88e5)), 0, .9, -.28)); ch.add(at(cyl(.04, .04, .45, M(0x546e7a), 6), 0, .25, 0)); obj('chair', ch, [4.4, 3.6], '박사님 의자', 1.6);
    const bt = new THREE.Group(); bt.position.set(2.2, .01, 2.4); P.add(bt); for (let i = 0; i < 5; i++) { const fp = new THREE.Mesh(new THREE.CircleGeometry(.12, 10), M(0x5d4a3a, { t: true, op: .6 })); fp.scale.set(1, 1.8, 1); fp.rotation.x = -Math.PI / 2; fp.position.set((i % 2) * .3, 0, -i * .7); bt.add(fp); } put(bt, hitBox(c, 1, .2, 3.2)).position.z = -1.4; obj('boots', bt, [3.4, 1.4], '젖은 장화 자국', 1.8);
    const wH = new THREE.Group(); wH.position.set(2, 0, -5.9); P.add(wH); put(wH, hitBox(c, 8, 3, .2)).position.y = 2.6; obj('window', wH, [2, -4.6], '통유리창', 2.0);
    /* 습도 자물쇠 문(동쪽 북) */
    r.dg = new THREE.Group(); r.dg.position.set(7.95, 0, -3.6); r.dg.rotation.y = -Math.PI / 2; P.add(r.dg); r.dg.add(at(box(2.0, 3.0, .1, M(0x37474f)), 0, 1.5, 0)); r.dl = new THREE.Group(); r.dg.add(r.dl); r.dl.add(at(box(1.8, 2.8, .08, M(0x90a4ae, { r: .4 })), 0, 1.4, .06)); r.dl.add(at(box(.5, .3, .1, M(0x000000, { e: 0x69f0ae, ei: .6 })), .55, 1.5, .08)); const dl = label(c, 1.8, .32, '🧪 구름 실험실', '#263238', '#80deea', 26); dl.position.set(0, 3.22, .06); r.dg.add(dl); obj('door', r.dg, [6.4, -3.6], '습도 자물쇠 문', 2.2);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    chair(a) { a.done('chair'); a.toast('박사님 의자가 아직 따뜻해요! 방금까지 여기 계셨나 봐요.', 1800); },
    boots(a) { a.done('boots'); a.toast('젖은 장화 자국이 실험실 문 쪽으로 이어져 있어요. 박사님은 비 맞고 어디를 다녀오셨을까요?', 2400); },
    window(a) { a.toast('먹구름 사이로 번쩍! 빗줄기가 창을 때려요. 정말 태풍일까요?', 1800); },
    tv(a) { a.done('tv'); a.look('📺 날씨 지도 화면', '<div class="paper"><b style="color:#c62828">⚠ 태풍 접근! 연구소 잠금</b><br>연구소 <b>풍속 센서</b>가 초속 38 m의 바람을 감지했대요.<br><span class="small">그런데 이상해요. 지도 속 태풍 소용돌이는 바다 위 멀리 있는데…? 바람은 <b>연구소 안</b>에서 측정됐대요.</span></div>', 'alarm'); },
    hygro(a) { a.done('hygro'); a.look('🌡️ 건습구 습도계', '<div class="paper">왼쪽 <b>건구 온도계</b>: 20 ℃<br>오른쪽 <b>습구 온도계</b>(젖은 헝겊): 17 ℃</div><p class="small">습도는 두 온도의 차를 <b>습도표</b>에서 찾아 알아낸대요.</p>', 'hygro'); },
    shelf(a, sel) {
      a.note('humtable', '📊 습도표', humTable); if (sel) { a.wrongItem(); return; }
      if (a.flag('shelf')) { a.look('📚 날씨 책장', humTable); return; }
      a.lock({ type: 'match', title: '📚 날씨 책장', intro: `${humTable}<p>책장 아래 상자에 퀴즈가 있어요. “수증기가 응결해 생기는 곳을 짝지어라.”</p>`, left: ['💧 이슬', '🌫️ 안개', '☁️ 구름'], right: ['높은 하늘의 공기 중', '차가워진 물체의 표면', '지표면 가까운 공기 중'], answer: [1, 2, 0],
        ok: '상자가 열렸어요! 해 모양 배지가 들어 있어요.', onSolve: () => { a.setFlag('shelf'); a.done('shelf'); a.give('badge1', '배지 뒷면에 숫자 <b>4</b>가 있어요.'); } });
    },
    desk(a, sel) {
      if (a.flag('desk')) { a.toast('서랍은 이미 열었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🧊 빗물 통 서랍', intro: '<div class="paper">책상 위 빗물 통은 <b>가로 20 cm, 세로 10 cm, 높이 5 cm</b>인 직육면체예요.<br>“통의 부피(cm³)를 쓰면 서랍이 열린다.”</div>', placeholder: 'cm³', max: 5, answer: '1000', wrong: v => (String(v).trim() === '35' ? '세 수를 더하지 말고 곱해요!' : null),
        ok: '서랍이 열렸어요! 건전지가 있어요.', onSolve: () => { a.setFlag('desk'); a.done('desk'); a.give('battery', '기계에 넣을 수 있어요.'); } });
    },
    door(a, sel) {
      if (a.flag('door1')) { a.toast('구름 실험실로 가요.', 900); setTimeout(() => a.goRoom(1), 400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🚪 습도 자물쇠 문', intro: '<div class="paper">“지금 이 방의 <b>습도(%)</b>를 입력하시오.”</div>', placeholder: '%', max: 3, answer: '74', wrong: v => (String(v).trim() === '3' ? '3은 두 온도의 차예요. 습도표에서 찾아요!' : String(v).trim() === '71' ? '건구 온도 18 ℃ 줄을 봤어요. 20 ℃ 줄을 봐요!' : null),
        ok: '삑! 문이 열렸어요. 구름 실험실로!', onSolve: () => { a.setFlag('door1'); a.done('door'); setTimeout(() => a.goRoom(1), 1300); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; const calm = a.flag('typhoon');
    rainStep(r.rain, tt, calm ? .35 : 1); const f = (tt % 7) < .12 || ((tt + 3.3) % 11) < .08; r.flash.intensity = !calm && f ? 40 : 0; r.clouds.forEach((cl, i) => cl.position.x += dt * (calm ? .3 : 1.2) * (i % 2 ? 1 : -1) * .5);
    r.alarm.emissiveIntensity = calm ? .05 : .3 + Math.max(0, Math.sin(tt * 5)) * 1.5; r.alL.intensity = calm ? 0 : Math.max(0, Math.sin(tt * 5)) * 4;
    if (a.flag('desk')) r.drw.position.z = Math.min(.95, r.drw.position.z + dt); if (a.flag('door1')) { if (r.dT === undefined) r.dT = 0; r.dT += dt; r.dl.position.x = 1.9 * sm(r.dT, 0, 1.2); }
  },
};

/* ===================== 방 2: 구름 실험실 ===================== */
const TX = 0, TZ = -2.2;
const room2 = {
  id: 'lab', far: 600, name: '구름 실험실',
  bounds: { type: 'rect', hw: 8.6, hd: 5.6 },
  start: { x: -7.0, z: 3.6, yaw: -.7 }, backStart: { x: -7.0, z: 3.6, yaw: -.7 },
  bg: 0x16202a, exposure: 1.15, models: [], decoys: ['sensor', 'papers', 'sink'],
  sparkY: { typhoon: 2.4, freezer: 1.8, jar: 1.8, door: 2.8, back: 2.6, sensor: 3.4, papers: .4, sink: 1.4 },
  intro: '🧪 <b>구름 실험실</b><br>휘이잉—! 실험실 한가운데 유리 통 속에서 <b>작은 태풍</b>이 맹렬하게 돌고 있어요. 종이가 날리고 머리카락이 휘날려요!',
  hints: ['<b>태풍 실험대</b>의 속력 문제를 풀어요. <b>냉동고</b>와 <b>구름 병</b>도 있어요. 박사님 노트: “병 위를 차갑게 하면 구름이 생긴다.”', '속력 = 간 거리 ÷ 걸린 시간. 얼음과 페트리 접시를 소지품에서 차례로 눌러 합친 뒤, 얼음 접시를 골라 구름 병에 써요. 구름 속 글자가 문 비밀번호예요.', '태풍 A = 150 ÷ 3 = 시속 50 km, B = 120 ÷ 2 = 시속 60 km → B가 더 빨라요. 얼음 0.4 × 3 = <b>1.2</b> kg. 문: <b>응결</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(5501);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 5;
    P.add(new THREE.HemisphereLight(0xdfeaf5, 0x2a3038, .55)); P.add(new THREE.AmbientLight(0x4a5868, .35));
    for (const [x, z] of [[-4.5, 0], [4.5, 0], [0, 3.6]]) { const L = new THREE.PointLight(0xf0f6ff, 6, 12, 1.3); L.position.set(x, H - .4, z); P.add(L); S.add(at(box(1.8, .06, .4, M(0xffffff, { e: 0xffffff, ei: .9 })), x, H - .03, z)); }
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), M(0xffffff, { r: .7, map: tileTex(c, [6, 4], '#e0f2f1', '#a7c7c4') })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: wallTex(c, [5, 1]) });
    S.add(plane(c, 18, H, wM, 0, H / 2, -6, 0)); S.add(plane(c, 18, H, wM, 0, H / 2, 6, Math.PI)); S.add(plane(c, 12, H, wM, -9, H / 2, 0, Math.PI / 2)); S.add(plane(c, 12, H, wM, 9, H / 2, 0, -Math.PI / 2));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), M(0xeceff1, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    /* 태풍 모형 유리 통 + 실험대 */
    const tg = new THREE.Group(); tg.position.set(TX, 0, TZ); P.add(tg); tg.add(at(cyl(1.8, 1.9, .9, M(0x37474f, { r: .5 }), 28), 0, .45, 0)); tg.add(at(cyl(1.7, 1.7, 3.2, M(0xbfe3f5, { t: true, op: .16, r: .05 }), 28, 1, true), 0, 2.5, 0)); tg.add(at(cyl(1.75, 1.75, .12, M(0x546e7a), 28), 0, 4.1, 0)); r.fan = new THREE.Group(); r.fan.position.y = 4.2; tg.add(r.fan); for (let i = 0; i < 4; i++) { const bl = at(box(1.3, .03, .25, M(0xb0bec5)), .65, 0, 0); const bg = new THREE.Group(); bg.rotation.y = i * Math.PI / 2; bg.add(bl); r.fan.add(bg); }
    r.swirl = []; const sT = glowTex(c, '230,240,255'); for (let i = 0; i < 90; i++) { const s = sprite(c, sT, .35, .7, false); P.add(s); r.swirl.push({ s, a: rr() * Math.PI * 2, y: rr(), rad: .2 + rr() * 1.3 }); } r.eye = sprite(c, glowTex(c, '255,255,255'), .5, .4, false); r.eye.position.set(TX, 2.5, TZ); P.add(r.eye);
    const tl = label(c, 2.6, .4, '🌀 태풍 모형 (풍속 센서 연결)', '#263238', '#ffeb3b', 24); tl.position.set(0, .74, 1.93); tg.add(tl); r.panel = screen(c, .8, .3, 200, 76, (g, w, h) => { g.fillStyle = '#102030'; g.fillRect(0, 0, w, h); TXT(g, 'FAN ON', w / 2, h / 2, 40, '#ff5252'); }); r.panel.position.set(0, .3, 1.95); tg.add(r.panel); r.panel2 = screen(c, .8, .3, 200, 76, (g, w, h) => { g.fillStyle = '#102030'; g.fillRect(0, 0, w, h); TXT(g, 'FAN OFF', w / 2, h / 2, 40, '#69f0ae'); }); r.panel2.position.set(0, .3, 1.951); r.panel2.visible = false; tg.add(r.panel2);
    const bench = new THREE.Group(); bench.position.set(TX + 2.6, 0, TZ + 1.8); P.add(bench); bench.add(at(box(1.6, .9, .8, M(0xeceff1)), 0, .45, 0)); bench.add(at(box(1.0, .5, .05, M(0x263238)), 0, 1.2, -.3)); const bpl = label(c, .9, .4, '태풍 A · B', '#263238', '#80deea', 30); bpl.position.set(0, 1.2, -.27); bench.add(bpl);
    col(TX, TZ, 2.1); col(TX + 2.6, TZ + 1.8, .8); obj('typhoon', bench, [TX + 2.6, TZ + 3.2], '태풍 실험대', 2.0);
    r.papers = []; for (let i = 0; i < 10; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .4), M(0xffffff, { side: THREE.DoubleSide })); P.add(p); r.papers.push({ p, o: rr() * 9, rad: 2.5 + rr() * 2 }); } const ppH = new THREE.Group(); ppH.position.set(TX - 3.2, 0, TZ + 2.4); P.add(ppH); ppH.add(hitBox(c, 1.4, .3, 1.4)); obj('papers', ppH, [TX - 3.2, TZ + 3.6], '날아다니는 종이', 1.8);
    /* 풍속 센서(천장) */
    const sn = new THREE.Group(); sn.position.set(TX + 3.4, 0, TZ - 2.6); P.add(sn); sn.add(at(cyl(.04, .04, 1.4, M(0x546e7a), 6), 0, H - .7, 0)); r.snCups = new THREE.Group(); r.snCups.position.y = H - 1.5; sn.add(r.snCups); for (let i = 0; i < 3; i++) { const arm = new THREE.Group(); arm.rotation.y = i * 2.1; r.snCups.add(arm); arm.add(at(box(.4, .02, .02, M(0x90a4ae)), .2, 0, 0)); arm.add(at(sph(.07, M(0xff7043), 8), .4, 0, 0)); } r.snLed = M(0x550000, { e: 0xff1744, ei: 1.2 }); sn.add(at(sph(.06, r.snLed, 8), 0, H - 1.3, .1)); obj('sensor', sn, [TX + 3.4, TZ - 1.2], '천장의 풍속 센서', 2.6);
    /* 냉동고(서쪽 북) */
    const fz = new THREE.Group(); fz.position.set(-8.3, 0, -3.6); fz.rotation.y = Math.PI / 2; P.add(fz); fz.add(at(box(1.4, 1.8, .9, M(0xe1f5fe, { r: .4 })), 0, .9, 0)); r.fzDoor = new THREE.Group(); r.fzDoor.position.set(-.7, 0, .46); fz.add(r.fzDoor); r.fzDoor.add(at(box(1.38, 1.7, .06, M(0xb3e5fc, { r: .4 })), .69, .9, 0)); r.fzDoor.add(at(box(.08, .6, .08, M(0x90a4ae)), 1.2, 1.0, .06)); const fzl = label(c, .9, .2, '❄ 냉동고', '#e1f5fe', '#0277bd', 30); fzl.position.set(0, 1.6, .5); fz.add(fzl); for (let i = 0; i < 3; i++) fz.add(at(box(.5, .06, .35, M(0xe3f2fd, { e: 0x80d8ff, ei: .3 })), 0, .5 + i * .35, 0));
    col(-8.3, -3.6, .9); obj('freezer', fz, [-6.8, -3.6], '작은 냉동고', 2.0);
    /* 구름 병(동쪽) */
    const jg = new THREE.Group(); jg.position.set(6.8, 0, 2.2); P.add(jg); jg.add(at(box(1.4, .9, 1.0, M(0x546e7a)), 0, .45, 0)); jg.add(at(cyl(.4, .4, 1.0, M(0xe1f5fe, { t: true, op: .25, r: .05 }), 24, 1, true), 0, 1.4, 0)); jg.add(at(cyl(.39, .39, .2, M(0x4fc3f7, { t: true, op: .6 }), 24), 0, 1.0, 0)); r.cloud = new THREE.Group(); r.cloud.visible = false; jg.add(r.cloud); for (let i = 0; i < 8; i++) r.cloud.add(at(sph(.1 + rr() * .08, M(0xffffff, { t: true, op: .85 }), 10), (rr() - .5) * .4, 1.6 + rr() * .25, (rr() - .5) * .4)); r.dish = at(cyl(.44, .44, .04, M(0xb3e5fc, { t: true, op: .7 }), 24), 0, 1.92, 0); r.dish.visible = false; jg.add(r.dish); r.iceBlk = at(box(.3, .15, .3, M(0xe1f5fe, { e: 0x80d8ff, ei: .4 })), 0, 2.02, 0); r.iceBlk.visible = false; jg.add(r.iceBlk); r.word = label(c, .7, .3, '응 결', '#e3f2fd', '#1565c0', 60); r.word.position.set(0, 1.62, .41); r.word.visible = false; jg.add(r.word); r.steam = []; const stT = glowTex(c, '255,255,255'); for (let i = 0; i < 8; i++) { const s = sprite(c, stT, .2, 0, false); P.add(s); r.steam.push({ s, o: i / 8 }); }
    col(6.8, 2.2, 1.0); obj('jar', jg, [5.2, 2.2], '구름 병', 2.0);
    const sk = new THREE.Group(); sk.position.set(6.8, 0, -4.6); P.add(sk); sk.add(at(box(2.2, .95, .9, M(0xeceff1)), 0, .48, 0)); sk.add(at(box(1.6, .05, .6, M(0x90a4ae)), 0, .96, 0)); col(6.8, -4.6, 1.0); obj('sink', sk, [6.8, -3.2], '세척대', 1.8);
    /* 문: 북쪽(옥상 계단), 서쪽(관측실) */
    r.dg = new THREE.Group(); r.dg.position.set(-3.6, 0, -5.95); P.add(r.dg); r.dg.add(at(box(2.0, 3.0, .1, M(0x37474f)), 0, 1.5, 0)); r.dl = new THREE.Group(); r.dg.add(r.dl); r.dl.add(at(box(1.8, 2.8, .08, M(0x90a4ae, { r: .4 })), 0, 1.4, .06)); r.dl.add(at(box(.6, .3, .1, M(0x000000, { e: 0x80deea, ei: .6 })), .45, 1.5, .08)); const dl = label(c, 1.8, .32, '🎈 옥상 기상대', '#263238', '#80deea', 26); dl.position.set(0, 3.22, .06); r.dg.add(dl); obj('door', r.dg, [-3.6, -4.4], '옥상 문(낱말 자물쇠)', 2.2);
    const bk = new THREE.Group(); bk.position.set(-8.95, 0, 3.6); bk.rotation.y = Math.PI / 2; P.add(bk); bk.add(at(box(1.8, 2.8, .1, M(0x90a4ae)), 0, 1.4, 0)); const bkl = label(c, 1.4, .3, '관측실', '#263238', '#80deea', 26); bkl.position.set(0, 3.0, .06); bk.add(bkl); obj('back', bk, [-7.6, 3.6], '관측실로 가는 문', 2.0);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { a.toast('관측실로 가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    papers(a) { a.toast(a.flag('typhoon') ? '종이들이 바닥에 얌전히 내려앉았어요. “태풍 모형 실험 — 끄는 것 잊지 말 것!”' : '바람에 종이가 빙글빙글 날아다녀요. 잡을 수가 없어요!', 2200); },
    sink(a) { a.toast('비커와 집기병이 깨끗하게 씻겨 있어요.', 1300); },
    sensor(a) { a.done('sensor'); a.toast(a.flag('typhoon') ? '풍속 센서 컵이 멈췄어요. 초록 불이 켜졌어요.' : '천장의 풍속 센서 컵이 쌩쌩 돌아가요! 빨간 불이 깜빡깜빡… 이 센서가 태풍 모형 바람을 재고 있어요.', 2400); },
    typhoon(a, sel) {
      if (a.flag('typhoon')) { a.toast('태풍 모형이 조용히 멈춰 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '🌀 태풍 실험대', intro: '<div class="paper">실험대 화면: “태풍 모형을 멈추려면 문제를 푸세요.”<br>태풍 A는 <b>3시간</b> 동안 <b>150 km</b>, 태풍 B는 <b>2시간</b> 동안 <b>120 km</b>를 이동했어요.</div>', qs: [['태풍 A의 속력은?', ['시속 50 km', '시속 150 km', '시속 450 km'], 0], ['더 빠른 태풍은?', ['태풍 A', '태풍 B', '둘이 같다'], 1]],
        ok: '위이잉… 태풍 모형의 팬이 멈췄어요!', onSolve: () => { a.setFlag('typhoon'); a.done('typhoon'); const r = a.refsOf(1); if (r) r.tT = 0;
          setTimeout(() => a.look('🌀 태풍 경보의 정체!', '<div class="paper" style="line-height:1.8">팬이 멈추자 <b>천장의 풍속 센서</b>도 멈추고 경보음이 뚝 그쳤어요. 실험대 화면에 기록이 떠요.<br><i>“풍속 센서 측정 위치: 구름 실험실 — 태풍 모형 바로 위.”</i><br>연구소를 잠근 <b>‘태풍 접근’ 경보</b>는 진짜 태풍이 아니라, 켜진 채 돌아가던 <b>태풍 모형의 바람</b>을 센서가 착각한 거였어요!<br>실험대 서랍에서 <b>페트리 접시</b>가 나왔어요.</div>', 'typhoon'), 1500); setTimeout(() => a.give('dish', '얇은 유리 접시예요.'), 1900); } });
    },
    freezer(a, sel) {
      if (a.flag('freezer')) { a.toast('냉동고 안이 텅 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🧊 작은 냉동고', intro: '<div class="paper">얼음 한 판의 무게는 <b>0.4 kg</b>이에요. 얼음 <b>3판</b>의 무게는 몇 kg일까요?</div>', placeholder: '예: 2.5', max: 5, answer: ['1.2'], wrong: v => (String(v).trim() === '12' ? '소수점 위치를 다시 확인해 봐요!' : String(v).trim() === '3.4' ? '더하지 말고 곱해요!' : null),
        ok: '냉동고가 열렸어요! 얼음을 꺼냈어요.', onSolve: () => { a.setFlag('freezer'); a.done('freezer'); a.give('ice', '아주 차가워요.'); } });
    },
    jar(a, sel) {
      const word = '<div class="paper" style="text-align:center;font-size:30px;background:#e3f2fd">응 결</div><p class="small">병 안 구름 사이로 글자가 비쳐요. “옥상 문 비밀번호”</p>';
      if (a.flag('jar')) { a.look('☁️ 구름 병', word, 'cloudword'); return; }
      if (sel === 'ice') { a.toast('얼음을 그냥 넣으면 녹아 버려요. 병 <b>위</b>에 올릴 접시가 있으면…', 2600); return; }
      if (sel !== 'icedish') { if (sel) { a.wrongItem(); return; } a.look('🫙 구름 병', '<p>병 안에 <b>따뜻한 물</b>이 조금 들어 있어요. 김이 모락모락.</p><div class="paper">박사님 노트: “병 위를 <b>차갑게</b> 하면 수증기가 응결해 구름이 생긴다.”</div>'); return; }
      a.take('icedish'); a.setFlag('jar'); a.done('jar'); a.good(); const r = a.refsOf(1); if (r) r.jT = 0;
      setTimeout(() => a.look('☁️ 병 안에 구름이 생겼어요!', word + '<p>따뜻한 수증기가 차가운 접시 아래에서 식어 작은 물방울이 되었어요. 구름 병 받침에서 <b>구름 배지</b>도 떨어졌어요!</p>', 'cloudword'), 2200); setTimeout(() => a.give('badge2', '배지 뒷면에 숫자 <b>7</b>이 있어요.'), 2600);
    },
    door(a, sel) {
      if (a.flag('door2')) { a.toast('옥상으로 올라가요.', 900); setTimeout(() => a.goRoom(2), 400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'text', title: '🚪 옥상 문', intro: '<p>두 글자 낱말 자물쇠예요.</p>', placeholder: '두 글자', max: 4, answer: ['응결'], wrong: v => (String(v).trim() === '증발' ? '물이 수증기가 되는 건 증발! 수증기가 물방울이 되는 건?' : null),
        ok: '문이 열렸어요! 옥상 기상대로!', onSolve: () => { a.setFlag('door2'); a.done('door'); setTimeout(() => a.goRoom(2), 1300); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const off = a.flag('typhoon'); if (off && r.tT === undefined) r.tT = 9; if (r.tT !== undefined) r.tT += dt; const k = off ? 1 - sm(r.tT, 0, 2.5) : 1;
    r.fan.rotation.y += dt * 18 * k; r.snCups.rotation.y += dt * 14 * k; r.snLed.emissive.setHex(off ? 0x00e676 : 0xff1744); r.panel.visible = !off; r.panel2.visible = off;
    r.swirl.forEach(o => { o.a += dt * (2.5 + 1.5 / o.rad) * k + dt * .05; const yy = 1.0 + o.y * 3.0; o.s.position.set(TX + Math.cos(o.a) * o.rad * (.6 + o.y * .6), yy - (off ? sm(r.tT, 0, 3) * o.y * 2.6 : 0), TZ + Math.sin(o.a) * o.rad * (.6 + o.y * .6)); o.s.material.opacity = .65 * (off ? 1 - sm(r.tT, 0, 3) * .8 : 1); }); r.eye.material.opacity = .4 * k;
    r.papers.forEach(o => { if (!off) { const ang = tt * 1.2 + o.o; o.p.position.set(TX + Math.cos(ang) * o.rad, 1.0 + Math.sin(tt * 2 + o.o) * .8 + 1, TZ + Math.sin(ang) * o.rad); o.p.rotation.set(tt * 3 + o.o, tt * 2, 0); } else { const q = sm(r.tT, 0, 2); o.p.position.y = Math.max(.01, o.p.position.y - dt * 2); if (o.p.position.y <= .02) o.p.rotation.set(-Math.PI / 2, 0, o.o); } });
    if (a.flag('freezer')) r.fzDoor.rotation.y = Math.max(-1.5, r.fzDoor.rotation.y - dt * 2);
    const j = a.flag('jar'); r.dish.visible = j; r.iceBlk.visible = j; if (j) { if (r.jT === undefined) r.jT = 9; r.jT += dt; r.cloud.visible = r.jT > .6; r.cloud.scale.setScalar(sm(r.jT, .6, 2.0)); r.word.visible = r.jT > 1.8; }
    r.steam.forEach(o => { const q = (tt * .4 + o.o) % 1; o.s.position.set(6.8 + Math.sin(o.o * 9) * .2, 1.1 + q * .7, 2.2); o.s.material.opacity = j ? 0 : .35 * (1 - q); });
    if (a.flag('door2')) { if (r.dT === undefined) r.dT = 0; r.dT += dt; r.dl.position.x = 1.9 * sm(r.dT, 0, 1.2); }
  },
};

/* ===================== 방 3: 옥상 기상대 ===================== */
const BX = 0, BZ = -4.0, OX = 8.6, OZ = -6.6;
const room3 = {
  id: 'roof', far: 600, name: '옥상 기상대',
  bounds: { type: 'rect', hw: 11.4, hd: 9.4 },
  start: { x: -8.6, z: 7.6, yaw: -.7 },
  bg: 0x8fa3b3, exposure: 1.05, models: [], decoys: ['tower', 'solar', 'bench'],
  sparkY: { anemo: 3.4, rain: 1.6, balloon: 4.0, tower: 3.2, solar: 1.2, bench: 1.0, back: 2.6 },
  intro: '🎈 <b>옥상 기상대</b><br>도시가 한눈에 내려다보여요! 먹구름이 걷히는 중이에요. 저 <b>기상 풍선</b>을 띄우면 박사님께 신호가 간대요. 배지 3개를 모아요!',
  hints: ['관측실에서 얻은 <b>건전지</b>를 골라 <b>풍향 풍속계</b>에 써요. <b>우량계</b> 문제를 풀면 헬륨 통이 나와요.', '헬륨 통을 골라 기상 풍선에 쓰면 풍선이 부풀어요. 배지 3개의 숫자를 발사대 그림 순서대로 넣어요(소지품을 눌러 숫자 확인).', '바람은 기압이 <b>높은 곳에서 낮은 곳</b>으로, 맑은 날 낮 바닷가는 <b>바닷바람</b>. 강수량 2.5 × 4 = <b>10</b> mm. 풍선: 🌀 2 · ☀️ 4 · ☁️ 7 → <b>247</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(5601);
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    r.hemi = new THREE.HemisphereLight(0xe8f2ff, 0x5a6a5a, .8); P.add(r.hemi); r.sun = new THREE.DirectionalLight(0xfff3d6, .5); r.sun.position.set(20, 30, 10); P.add(r.sun);
    r.skyS = skySphere(c, skyTex(c, 'storm'), 220); P.add(r.skyS); r.skyC = skySphere(c, skyTex(c, 'clear'), 215); r.skyC.material.transparent = true; r.skyC.material.opacity = 0; P.add(r.skyC);
    city(c, P, -24, 80, 22, 120);
    r.dark = []; for (let i = 0; i < 12; i++) { const cl = cloudPuff(c, 4 + rr() * 3, 0x6a7480, 1); const ang = i / 12 * Math.PI * 2; cl.position.set(Math.cos(ang) * 55, 16 + rr() * 8, Math.sin(ang) * 55); P.add(cl); r.dark.push(cl); }
    r.layer = new THREE.Group(); r.layer.position.y = 42; P.add(r.layer); for (let i = 0; i < 26; i++) { const cl = cloudPuff(c, 5 + rr() * 3, 0xffffff, 1); cl.position.set((rr() - .5) * 90, rr() * 3, (rr() - .5) * 90); r.layer.add(cl); }
    r.bow = new THREE.Group(); r.bow.position.set(0, -6, -70); r.bow.visible = false; P.add(r.bow); ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#3949ab', '#8e24aa'].forEach((col2, i) => { const t = new THREE.Mesh(new THREE.TorusGeometry(40 - i * 1.3, .65, 6, 60, Math.PI), new THREE.MeshBasicMaterial({ color: parseInt(col2.slice(1), 16), transparent: true, opacity: 0, fog: false })); r.bow.add(t); });
    r.rain = rainFx(c, P, 0, 0, 30, 24, 16, 240, 0);
    /* 옥상 바닥·난간 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(24, 20), M(0xffffff, { r: .9, map: tileTex(c, [8, 7], '#9eadb8', '#7f8f9a') })); fl.rotation.x = -Math.PI / 2; S.add(fl); S.add(at(box(24.4, 30, 20.4, M(0x90a4ae, { r: .9 })), 0, -15.02, 0));
    const rM = M(0xcfd8dc, { r: .5 }); for (const [len, x, z, ry] of [[24, 0, -10, 0], [24, 0, 10, 0], [20, -12, 0, Math.PI / 2], [20, 12, 0, Math.PI / 2]]) { const rl = railing(c, len, 1.1, rM, Math.round(len / .8)); rl.position.set(x, 0, z); rl.rotation.y = ry; S.add(rl); }
    /* 풍향 풍속계 */
    r.an = anemometer(c); r.an.g.position.set(-6.4, 0, -3.6); P.add(r.an.g); const ab = new THREE.Group(); ab.position.set(-6.4, 0, -3.6); P.add(ab); ab.add(at(box(.8, .9, .6, M(0xeceff1)), 0, .45, .4)); r.abScr = M(0x111111, { e: 0x000000 }); ab.add(at(box(.6, .3, .02, r.abScr), 0, .7, .71)); col(-6.4, -3.4, .7); obj('anemo', ab, [-6.4, -1.8], '풍향 풍속계', 2.2);
    /* 우량계 */
    const rg = new THREE.Group(); rg.position.set(5.6, 0, 3.4); P.add(rg); rg.add(at(box(.6, .6, .6, M(0x90a4ae)), 0, .3, 0)); rg.add(at(cyl(.2, .2, .9, M(0xeceff1, { r: .4 }), 16), 0, 1.05, 0)); rg.add(at(cyl(.24, .2, .12, M(0xb0bec5), 16), 0, 1.55, 0)); rg.add(at(cyl(.15, .15, .35, M(0x4fc3f7, { t: true, op: .6 }), 16), 0, .78, .02)); const rgl = label(c, .8, .2, '우량계', '#ffffff', '#1565c0', 30); rgl.position.set(0, .3, .31); rg.add(rgl); r.rgLid = new THREE.Group(); r.rgLid.position.set(0, .6, .3); rg.add(r.rgLid); r.rgLid.add(at(box(.62, .04, .62, M(0x78909c)), 0, 0, -.3)); col(5.6, 3.4, .6); obj('rain', rg, [4.2, 3.4], '우량계', 2.0);
    /* 기상 풍선 발사대 */
    const pad = new THREE.Group(); pad.position.set(BX, 0, BZ); P.add(pad); pad.add(at(cyl(1.6, 1.7, .25, M(0x37474f), 24), 0, .12, 0)); pad.add(at(cyl(1.3, 1.3, .02, M(0xffc107), 24), 0, .26, 0)); const pl = label(c, 1.3, .32, '🌀 ☀️ ☁️', '#263238', '#ffffff', 40); pl.position.set(0, .6, 1.72); pad.add(pl); pad.add(at(box(1.4, .5, .1, M(0x263238)), 0, .6, 1.68));
    r.wb = weatherBalloon(c); r.wb.g.position.set(BX, .25, BZ); P.add(r.wb.g); col(BX, BZ, 1.8); obj('balloon', pad, [BX, BZ + 2.6], '기상 풍선 발사대', 2.4);
    /* 관측탑(북동쪽) — 박사님이 숨어 계신 곳 */
    const tw = new THREE.Group(); tw.position.set(OX, 0, OZ); P.add(tw); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) tw.add(at(box(.18, 5, .18, M(0xeceff1)), x, 2.5, z)); for (let y = 1.2; y < 5; y += 1.3) { tw.add(at(box(2.2, .1, .1, M(0xcfd8dc)), 0, y, -1)); tw.add(at(box(2.2, .1, .1, M(0xcfd8dc)), 0, y, 1)); } tw.add(at(box(2.6, .2, 2.6, M(0x78909c)), 0, 5.1, 0)); tw.add(at(box(2.4, 1.6, 2.4, M(0xbfe3f5, { t: true, op: .35, r: .05 })), 0, 6.0, 0)); put(tw, at(new THREE.Mesh(new THREE.ConeGeometry(1.8, .8, 4), M(0x1e88e5)), 0, 7.2, 0)).rotation.y = Math.PI / 4; tw.add(at(box(.25, .25, .25, M(0x263238)), 1.1, 6.6, 1.1)); r.camLed = M(0xff1744, { e: 0xff1744, ei: 1 }); tw.add(at(sph(.05, r.camLed, 6), 1.1, 6.6, 1.24));
    r.doc = person(c, { top: 0xffffff, bot: 0x37474f, hair: 0x6d4c41, glasses: true, skirt: 0x546e7a }); r.doc.g.position.set(OX, 5.2, OZ); r.doc.g.rotation.y = -2.4; P.add(r.doc.g); r.docShade = at(box(2.3, 1.5, 2.3, M(0x6a7a88, { t: true, op: .85 })), OX, 6.0, OZ); P.add(r.docShade);
    for (let i = 0; i < 8; i++) { const st = at(box(1.4, .12, .4, M(0x90a4ae)), OX - 1.8, .2 + i * .6, OZ + 2.2 - i * .5); P.add(st); }
    col(OX, OZ, 1.6); col(OX - 1.8, OZ, .8); obj('tower', tw, [OX - 2.4, OZ + 2.8], '관측탑', 2.4);
    /* 태양광 판·벤치 */
    const so = new THREE.Group(); so.position.set(-8, 0, 4.4); P.add(so); for (let i = 0; i < 3; i++) { const pn = at(box(1.6, .05, 1.0, M(0x1a237e, { r: .2 })), i * 1.7, .9, 0); pn.rotation.x = -.5; so.add(pn); so.add(at(box(.08, .9, .08, M(0x90a4ae)), i * 1.7, .45, 0)); } col(-8, 4.4, .9); col(-6.3, 4.4, .9); col(-4.6, 4.4, .9); obj('solar', so, [-6.3, 6.0], '태양광 판', 2.0);
    const bn = new THREE.Group(); bn.position.set(6.4, 0, 7.6); P.add(bn); bn.add(at(box(2.2, .1, .6, M(0x8d6e63)), 0, .5, 0)); for (const x of [-.9, .9]) bn.add(at(box(.1, .5, .5, M(0x546e7a)), x, .25, 0)); col(6.4, 7.6, 1.1); obj('bench', bn, [6.4, 6.4], '벤치', 1.8);
    const bk = new THREE.Group(); bk.position.set(-10.4, 0, 8.6); P.add(bk); bk.add(at(box(2.0, 2.8, 1.6, M(0xcfd8dc)), 0, 1.4, 0)); bk.add(at(box(1.4, 2.4, .05, M(0x546e7a)), 0, 1.2, -.81)); const bkl = label(c, 1.6, .3, '구름 실험실', '#263238', '#80deea', 26); bkl.position.set(0, 2.6, -.84); bkl.rotation.y = Math.PI; bk.add(bkl); col(-10.4, 8.6, 1.2); obj('back', bk, [-10.4, 6.8], '구름 실험실로 내려가는 문', 2.0);
    r.conf = confetti(c, 160); r.conf.g.visible = false; P.add(r.conf.g); r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { if (a.flag('balloon')) return; a.toast('구름 실험실로 내려가요.', 900); setTimeout(() => a.goRoom(1), 400); },
    solar(a) { a.toast('연구소 전기를 만드는 태양광 판이에요. 구름이 걷혀야 더 잘 작동해요.', 1800); },
    bench(a) { a.toast('벤치 위에 박사님의 우산이 접혀 있어요. 박사님이 옥상에 계셨던 거예요!', 2000); },
    tower(a) { a.done('tower'); a.toast(a.flag('balloon') ? '박사님이 관측탑에서 내려오고 계세요!' : '관측탑 유리창이 뿌옇게 흐려 안이 보이지 않아요. 꼭대기 카메라의 빨간 불이 깜빡… 누가 우리를 보고 있는 것 같아요.', 2400); },
    anemo(a, sel) {
      if (a.flag('anemo')) { a.toast('풍속계 컵이 쌩쌩 돌아가요.', 1200); return; }
      if (!a.flag('batt')) { if (sel === 'battery') { a.take('battery'); a.setFlag('batt'); a.done('batt'); a.toast('🔋 건전지를 넣었어요! 풍향 풍속계 화면이 켜졌어요.', 2400); return; } if (sel) { a.wrongItem(); return; } a.toast('풍향 풍속계가 멈춰 있어요. 아래 상자에 <b>건전지 칸</b>이 비어 있어요.', 2600); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '🌬️ 풍향 풍속계', intro: '<p>화면에 문제가 떠요.</p>', qs: [['바람은 어디에서 어디로 불까요?', ['기압이 낮은 곳 → 높은 곳', '기압이 높은 곳 → 낮은 곳', '항상 북쪽 → 남쪽'], 1], ['맑은 날 낮에 바닷가에서 부는 바람은?', ['바다에서 육지로 부는 바닷바람', '육지에서 바다로 부는 육지바람', '바람이 불지 않는다'], 0]],
        ok: '정답! 풍속계 상자에서 소용돌이 배지가 나왔어요.', onSolve: () => { a.setFlag('anemo'); a.done('anemo'); a.give('badge3', '배지 뒷면에 숫자 <b>2</b>가 있어요.'); } });
    },
    rain(a, sel) {
      if (a.flag('rain')) { a.toast('우량계에 빗물이 조금 고여 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🌧️ 우량계', intro: '<div class="paper">어젯밤 비가 <b>1시간에 2.5 mm</b>씩 <b>4시간</b> 동안 내렸어요.<br>“모두 몇 mm 내렸는지 쓰면 받침대가 열린다.”</div>', placeholder: 'mm', max: 5, answer: ['10', '10.0'], wrong: v => (String(v).trim() === '6.5' ? '더하지 말고 곱해요!' : String(v).trim() === '100' ? '소수점 위치를 다시 확인해요!' : null),
        ok: '받침대가 열리고 헬륨 통이 나왔어요!', onSolve: () => { a.setFlag('rain'); a.done('rain'); a.give('helium', '풍선을 부풀릴 수 있어요.'); } });
    },
    balloon(a, sel) {
      if (a.flag('balloon')) return;
      if (!a.flag('inflate')) { if (sel === 'helium') { a.take('helium'); a.setFlag('inflate'); a.done('inflate'); a.toast('🎈 쉬이익— 헬륨을 넣었더니 풍선이 빵빵하게 부풀었어요! 이제 출발 코드를 넣어요.', 3000); return; } if (sel) { a.wrongItem(); return; } a.toast('기상 풍선이 납작하게 쭈그러져 있어요. 풍선을 <b>부풀릴 것</b>이 필요해요.', 2600); return; }
      if (sel) { a.wrongItem(); return; }
      const n = ['badge1', 'badge2', 'badge3'].filter(k => a.has(k)).length;
      a.lock({ type: 'number', title: '🎈 기상 풍선 출발', intro: `<div class="paper" style="text-align:center;font-size:32px">🌀 ☀️ ☁️</div><p class="small">“배지 뒷면 숫자를 그림 순서대로.” · 가진 배지 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '247', wrong: v => (String(v).trim() === '472' ? '그림 순서를 다시 봐요: 🌀 → ☀️ → ☁️' : null),
        ok: '3, 2, 1… 발사! 기상 풍선이 하늘로 날아올라요!', onSolve: () => { a.setFlag('balloon'); a.done('balloon'); const r = a.refsOf(2); if (r) r.eT = 0; } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2);
    const inf = a.flag('inflate'); r.wb.ball.scale.setScalar(inf ? 1 : .35); r.wb.ball.position.y = inf ? 3.2 : 1.1; r.wb.g.rotation.y = Math.sin(tt * .5) * .15;
    r.an.cups.rotation.y += dt * (a.flag('batt') ? 7 : .4); r.an.vane.rotation.y = Math.sin(tt * .4) * .6; r.abScr.emissive.setHex(a.flag('batt') ? 0x1e88e5 : 0); if (a.flag('rain')) r.rgLid.rotation.x = Math.max(-1.6, r.rgLid.rotation.x - dt * 2);
    r.camLed.emissiveIntensity = Math.max(0, Math.sin(tt * 3)) * 1.5; r.doc.g.visible = a.flag('balloon') && (r.eT || 0) > 9;
    const e = a.flag('balloon') ? (r.eT || 0) : 0; rainStep(r.rain, tt, .5 * (1 - sm(e, 7, 10)));
    r.dark.forEach((cl, i) => { cl.position.y = 16 + (i % 3) * 3 + sm(e, 8, 12) * 30; cl.rotation.y += dt * .02; }); r.skyC.material.opacity = sm(e, 8, 11); r.hemi.intensity = .8 + sm(e, 8, 11) * .4; r.sun.intensity = .5 + sm(e, 8, 11) * .9;
    if (!a.flag('balloon')) { camApply(r, a, null); return; }
    if (r.eT === undefined) r.eT = 0; r.eT += dt; const t = r.eT;
    /* 풍선 상승 + 카메라 따라가기 */
    const rise = Math.max(0, t - .6); const by = .25 + rise * rise * .9; r.wb.g.position.y = Math.min(by, 90); r.wb.g.position.x = BX + Math.sin(rise * .8) * .6;
    if (live && t > .6 && !r.b1) { r.b1 = 1; a.beep(520, .15, 'sine', .05); setTimeout(() => a.beep(780, .2, 'sine', .05), 150); }
    if (t < 7.5) { const lift = Math.min(by - 2.5, 56) * sm(t, 1.5, 3); camApply(r, a, { x: BX, z: BZ + 6 - sm(t, 1, 3) * 1.5, yaw: 0, pitch: .2 + sm(t, .6, 2.5) * .35 - sm(t, 4.5, 6.5) * .5 }, Math.max(0, lift)); if (t > 4.6 && !r.m1) { r.m1 = 1; a.toast('풍선이 구름층을 뚫고 올라가요! 구름 위는 눈부신 햇빛! ☀️', 2800); } }
    else { const u = sm(t, 7.5, 9); camApply(r, a, { x: OX - 5 + u * 0, z: OZ + 9, yaw: -.45 + sm(t, 10, 13) * .1, pitch: .12 + Math.sin(tt * .3) * .01 }, 0); }
    r.bow.visible = t > 9; r.bow.children.forEach(m => m.material.opacity = .55 * sm(t, 9, 12));
    if (t > 9.5 && !r.m2 && !modalOn()) { r.m2 = 1; a.look('🌈 반전! 박사님은 처음부터…', '<div class="paper" style="line-height:1.8">먹구름이 걷히고 도시 위로 커다란 <b>무지개</b>가 떠올라요. 그때 관측탑 유리창이 활짝 열리고 — <b>구름 박사님</b>이 손을 흔들어요!<br><i>“사라진 게 아니란다! 오늘은 우리 연구소의 <b>꼬마 기상 연구원</b>을 뽑는 날이었어. 태풍 모형이 경보를 울린 건 나도 깜짝 놀랐지만… 습도, 응결, 바람, 강수량까지 척척 풀어내는 걸 관측탑 카메라로 다 지켜봤단다!”</i></div>', 'doc'); }
    if (r.m2 && !modalOn() && r.mc === undefined) r.mc = t; const tc = r.mc !== undefined ? t - r.mc : 0;
    if (r.doc.g.visible) { const q = sm(tc, 0, 3); r.doc.g.position.set(OX - 1.8 - q * 2.4, Math.max(0, 5.2 - q * 5.2), OZ + 1.8 + q * 2.2); r.doc.g.rotation.y = -2.4 + q * .3; r.docShade.material.opacity = .85 * (1 - sm(tc, 0, .8)); r.doc.arms[1].rotation.x = -2.4 + Math.sin(tt * 4) * .3; }
    if (tc > 3.2 && !r.c1) { r.c1 = 1; confBurst(r.conf, { x: OX - 4, y: 3, z: OZ + 5 }, 4, 5); a.toast('구름 박사님: “오늘부터 너는 <b>꼬마 기상 연구원</b>이다! 축하해!” 🎉', 3400); } confStep(r.conf, dt);
    if (r.mc !== undefined) { fadeTo(r, sm(tc, 7, 8.5)); if (tc > 8.7 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); } }
  },
};

export default {
  id: 'g5-weather-3d', saveVer: 2, title: '날씨 연구소의 비밀', emoji: '🌦️', subtitle: '5학년 · 과학 · 수학', grade: 5, homeUrl: '../../', sparkles: true,
  theme: { gold: '#80deea', night: '#0f1a24', panel: 'rgba(18,30,42,.92)', box1: '#1c2e3e', box2: '#122230', line: 'rgba(128,222,234,.45)' },
  story: `<p>구름 박사님의 <b>날씨 연구소</b>에 견학 온 날. 박사님은 보이지 않고, 갑자기 경보가 울려요. <b>“태풍 접근! 연구소를 잠급니다!”</b></p><p>창밖엔 먹구름과 번개. 따뜻한 의자, 젖은 장화 자국… 박사님은 어디 계실까요? 정말 태풍이 오고 있는 걸까요?</p><p><b>관측실 ↔ 구름 실험실 ↔ 옥상 기상대</b>를 지나 기상 풍선을 띄워 박사님께 신호를 보내요. 물건은 <b>골라서</b> 쓰거나 <b>두 개를 합칠</b> 수 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>먹구름이 걷힌 하늘에 무지개! 구름 박사님이 <b>꼬마 기상 연구원 임명장</b>을 건네주세요. 🌈</p><p>박사님: <i>“습도, 이슬과 구름, 부피, 소수의 곱셈, 속력, 응결, 바람, 강수량까지! 태풍 모형 소동도 침착하게 해결했구나. 훌륭한 기상 연구원이다!”</i></p>`,
  titles: ['🏆 천재 기상 연구원', '🌈 무지개 관측대장', '☁️ 구름 박사 조수', '☔ 우산 챙기는 꼬마'],
  items: {
    badge1: { n: '해 배지', e: '☀️', d: '배지 뒷면에 숫자 <b>4</b>가 있어요.' },
    battery: { n: '건전지', e: '🔋', d: '기계에 넣을 수 있어요.' },
    ice: { n: '얼음', e: '🧊', d: '아주 차가워요.' },
    dish: { n: '페트리 접시', e: '🍽️', d: '얇은 유리 접시예요.' },
    icedish: { n: '얼음 접시', e: '🧊', d: '접시에 얼음을 올렸어요. 아주 차가워요!' },
    badge2: { n: '구름 배지', e: '☁️', d: '배지 뒷면에 숫자 <b>7</b>이 있어요.' },
    badge3: { n: '소용돌이 배지', e: '🌀', d: '배지 뒷면에 숫자 <b>2</b>가 있어요.' },
    helium: { n: '헬륨 통', e: '🧪', d: '풍선을 부풀릴 수 있어요.' },
  },
  combos: [['ice', 'dish', 'icedish', '접시에 얼음을 올렸어요!']],
  rooms: [room1, room2, room3],
};
