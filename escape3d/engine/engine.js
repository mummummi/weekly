/* 멈뭄미쌤의 3D 방탈출 엔진
   방(room.js)은 장면·퍼즐·글만 정하고, 걷기·시점·조작·모달·별 조각·탈출 화면은 여기서 맡아요. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- 캔버스 그림(텍스처) ---------- */
export function ctex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
export const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? .7, metalness: o.m ?? 0, map: o.map || null, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, side: o.side ?? THREE.FrontSide, transparent: !!o.t, opacity: o.op ?? 1 });
export const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
export const cyl = (rt, rb, h, m, s = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, s), m);
export const sph = (r, m, s = 24) => new THREE.Mesh(new THREE.SphereGeometry(r, s, Math.max(8, s * .66 | 0)), m);
export function at(o, x, y, z) { o.position.set(x, y, z); return o; }
export function faceCenter(g, x, z, cx = 0, cz = 0) { g.position.set(x, 0, z); g.lookAt(cx, 0, cz); return g; }
export const byName = (g, n) => { let f = null; g.traverse(o => { if (!f && o.name === n) f = o; }); return f; };

function shell(cfg) {
  document.title = cfg.title + ' 방탈출';
  const th = cfg.theme || {};
  const root = document.documentElement.style;
  for (const k in th) root.setProperty('--' + k, th[k]);
  const keys = cfg.keysHelp || [['움직이기', '왼쪽 화면을 누르고 끌기 · W A S D'], ['둘러보기', '오른쪽 화면을 끌기 · 마우스 끌기'], ['살펴보기', '노란 버튼 · 물건 누르기 · E'], ['시점 바꾸기', '👀 버튼 · V (1인칭 ↔ 3인칭)']];
  document.body.insertAdjacentHTML('beforeend', `
<canvas id="c"></canvas>
<div class="hud"><div class="ttl"><b>${cfg.emoji} ${esc(cfg.title)}</b><span id="clock">00:00</span></div><div class="stars" id="stars" aria-label="모은 별 조각"></div></div>
<div class="cross" id="cross"></div><div class="joy" id="joy"><i></i></div><div class="tip" id="tip"></div>
<div class="ctrl"><button id="act" type="button">살펴보기</button><div class="row">
 <button class="sbtn" id="torchBtn" type="button" style="display:none" aria-label="손전등 켜고 끄기">🔦</button>
 <button class="sbtn" id="noteBtn" type="button" aria-label="수첩 보기">📒 수첩</button>
 <button class="sbtn" id="viewBtn" type="button" aria-label="시점 바꾸기">👀 1인칭</button></div></div>
<div id="toast" role="status" aria-live="polite"></div>
<div class="ov on" id="intro"><div class="box intro"><h2>${cfg.emoji} ${esc(cfg.title)}</h2>${cfg.story}
 <div class="keys">${keys.map(([a, b]) => `<div><b>${a}</b><br>${b}</div>`).join('')}</div>
 <div class="acts"><button class="big" id="startBtn" type="button" disabled>3D 소품 불러오는 중…</button><span style="font-size:14px;opacity:.7">${esc(cfg.subtitle || '')}</span></div></div></div>
<div class="ov" id="modal"><div class="box" id="mbox"></div></div>`);
}

export async function runRoom(cfg) {
  shell(cfg);
  const isTouch = matchMedia('(pointer:coarse)').matches;
  $('tip').textContent = isTouch ? '왼쪽: 움직이기 · 오른쪽: 둘러보기' : 'W A S D 움직이기 · 마우스 끌어 둘러보기 · E 살펴보기';
  const EYE = cfg.eye ?? 1.45, SPEED = cfg.speed ?? 2.5, PR = .3;
  const BD = cfg.bounds || { type: 'circle', r: 6.5 };

  /* 렌더러·장면 */
  const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, isTouch ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = cfg.exposure ?? 1.15;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(cfg.bg ?? 0x070b1e);
  const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 80); camera.rotation.order = 'YXZ';
  function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 82 : 70; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();

  /* 블렌더 모델 */
  const MODELS = {}, MLIST = cfg.models || [];
  {
    const ld = new GLTFLoader(); let n = 0; const sb = $('startBtn'); const base = cfg.modelBase || 'models/';
    await Promise.all(MLIST.map(k => new Promise(res => {
      const ok = g => { MODELS[k] = g.scene; g.scene.traverse(o => { if (o.isMesh && o.material) o.material = o.material.clone(); }); n++; sb.textContent = `3D 소품 불러오는 중… ${n}/${MLIST.length}`; res(); };
      const fail = () => { n++; res(); };
      ld.load(`${base}${k}.glb`, ok, undefined, () => {
        import(new URL(`${base}${k}.glb.js`, location.href).href).then(m => { const s = atob(m.default), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); ld.parse(u.buffer, '', ok, fail); }).catch(fail);
      });
    })));
  }
  const MD = k => MODELS[k] ? MODELS[k].clone(true) : null;

  /* 방 만들기 */
  const colliders = []; const col = (x, z, r) => colliders.push({ x, z, r });
  const inter = {}; const pickables = []; const sparks = [];
  function reg(id, group, pt, label, range = 1.9) { group.traverse(o => { if (o.isMesh) { o.userData.iid = id; pickables.push(o); } }); inter[id] = { id, group, pt: new THREE.Vector3(pt[0], 0, pt[1]), label, range, done: false, spark: null }; }
  const sparkTex = ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 30); r.addColorStop(0, '#fff'); r.addColorStop(.25, '#ffe08a'); r.addColorStop(1, '#ffc85a00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); g.fillStyle = '#fff'; g.beginPath(); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; g.lineTo(32 + Math.cos(a) * 30, 32 + Math.sin(a) * 30); g.lineTo(32 + Math.cos(a + Math.PI / 4) * 6, 32 + Math.sin(a + Math.PI / 4) * 6); } g.fill(); });
  function spark(id, p) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkTex, transparent: true, depthWrite: false })); s.scale.set(.5, .5, .5); s.position.set(p[0], p[1], p[2]); s.userData.base = p[1]; scene.add(s); if (inter[id]) inter[id].spark = s; sparks.push([id, s]); }
  const ctx = { THREE, scene, camera, M, box, cyl, sph, at, faceCenter, ctex, rnd, MD, byName, col, reg, spark, inter };
  const refs = cfg.build(ctx) || {};
  $('startBtn').disabled = false; $('startBtn').textContent = !MLIST.length || Object.keys(MODELS).length === MLIST.length ? '탈출 시작!' : '탈출 시작! (간단 그래픽)';

  /* 3인칭 캐릭터 */
  const hero = new THREE.Group();
  const skin = M(0xf2c9a0, { r: .8 }), hood = M(cfg.heroColor ?? 0x3f7be0, { r: .7 }), pants = M(0x2b2f45, { r: .8 });
  const legL = at(box(.14, .5, .16, pants), -.1, .25, 0), legR = at(box(.14, .5, .16, pants), .1, .25, 0);
  [legL, legR].forEach(l => { l.geometry.translate(0, -.25, 0); l.position.y = .5; hero.add(l); });
  hero.add(at(cyl(.22, .26, .6, hood), 0, .8, 0));
  const armL = at(box(.1, .48, .12, hood), -.3, 1.05, 0), armR = at(box(.1, .48, .12, hood), .3, 1.05, 0); [armL, armR].forEach(a => { a.geometry.translate(0, -.22, 0); hero.add(a); });
  hero.add(at(new THREE.Mesh(new THREE.SphereGeometry(.24, 24, 16), skin), 0, 1.36, 0));
  hero.add(at(new THREE.Mesh(new THREE.SphereGeometry(.255, 24, 16, 0, Math.PI * 2, 0, Math.PI * .55), M(0x3a2418, { r: .9 })), 0, 1.38, .02));
  for (const x of [-.08, .08]) hero.add(at(new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), M(0x111111)), x, 1.38, -.22));
  hero.add(at(box(.3, .32, .12, M(0xffc85a, { r: .6 })), 0, .9, .24));
  hero.visible = false; scene.add(hero);
  const torch = new THREE.SpotLight(0xfff2cc, 0, 9, .45, .5, 1.5); scene.add(torch); scene.add(torch.target);

  /* 상태 */
  const st = cfg.start || { x: 0, z: 4.6, yaw: 0 };
  const S = { x: st.x, z: st.z, yaw: st.yaw || 0, pitch: -.05, third: false, started: false, paused: true, t: 0, hints: 0, digits: cfg.code.map(() => null), items: [], torch: false, torchOn: false, won: false, walk: 0, exitOpen: 0 };
  const SLOTS = cfg.slots, CODE = cfg.code;
  function drawSlots() { $('stars').innerHTML = SLOTS.map(([e, n], i) => `<div class="slot${S.digits[i] != null ? ' on' : ''}" title="${n}"><span><i>${e}</i><br><b>${S.digits[i] ?? '?'}</b></span></div>`).join(''); }
  drawSlots();

  /* 소리 */
  let ac = null; function beep(f = 660, d = .12, type = 'sine', v = .08) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(ac.destination); const t = ac.currentTime; g.gain.exponentialRampToValueAtTime(.0001, t + d); o.start(t); o.stop(t + d); } catch (e) { } }
  const good = () => { beep(660, .12); setTimeout(() => beep(880, .12), 110); setTimeout(() => beep(1175, .2), 220); }, bad = () => beep(180, .25, 'square', .05);

  /* 알림·모달 */
  let toastT = 0; function toast(s, ms = 2600) { const t = $('toast'); t.innerHTML = s; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms); }
  const keys = new Set(); const mv = { x: 0, y: 0 };
  function openModal(html, mount) { $('mbox').innerHTML = html; $('modal').classList.add('on'); S.paused = true; mv.x = mv.y = 0; keys.clear(); const x = $('mbox').querySelector('.x'); if (x) x.onclick = closeModal; mount && mount($('mbox')); }
  function closeModal() { $('modal').classList.remove('on'); S.paused = !S.started || S.won; }
  const head = t => `<h2><span>${t}</span><button class="x" type="button" aria-label="닫기">✕</button></h2>`;
  const hintBlock = list => `<div id="hints"></div><div class="acts"><button class="ghost" id="hintBtn" type="button">💡 힌트 보기 (${list.length}개)</button></div>`;
  function wireHints(root, list) { let n = 0; const b = root.querySelector('#hintBtn'); b.onclick = () => { if (n >= list.length) return; root.querySelector('#hints').insertAdjacentHTML('beforeend', `<div class="hint">${list[n++]}</div>`); S.hints++; b.textContent = n >= list.length ? '힌트를 다 봤어요' : `💡 힌트 더 보기 (${list.length - n}개 남음)`; }; }
  function award(i, extra = '') { S.digits[i] = CODE[i]; drawSlots(); good(); const left = S.digits.filter(d => d == null).length; toast(`⭐ 별 조각 획득! <b>${SLOTS[i][1]}</b> 칸의 숫자는 <b style="color:var(--gold)">${CODE[i]}</b>${extra}<br><small>${left ? `남은 별 조각 ${left}개` : '별 조각을 다 모았어요! 문으로 가 보세요'}</small>`, 4200); }
  function numPad(root, len, onOk) { let v = ''; const disp = root.querySelector('.disp'); const draw = () => disp.innerHTML = Array.from({ length: len }, (_, i) => `<span>${v[i] ?? ''}</span>`).join(''); draw(); const pad = root.querySelector('.pad'); pad.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '확인'].map(k => `<button type="button" class="${k === '확인' ? 'ok' : ''}" data-k="${k}">${k}</button>`).join(''); pad.onclick = e => { const k = e.target.closest('button')?.dataset.k; if (k == null) return; if (k === '⌫') v = v.slice(0, -1); else if (k === '확인') { if (v.length) onOk(v, () => { v = ''; draw(); }); return; } else if (v.length < len) v += k; beep(520, .05); draw(); }; return { get: () => v }; }
  /* 자주 쓰는 퍼즐 틀 */
  function numberPuzzle({ title, intro = '', q, answer, len, hints = [], okMsg, wrong, onSolve }) {
    openModal(`${head(title)}${intro ? `<p>${intro}</p>` : ''}<div class="q">${q}</div><div class="disp"></div><div class="pad"></div><div class="msg" id="mm"></div>${hints.length ? hintBlock(hints) : ''}`, root => {
      if (hints.length) wireHints(root, hints); const mm = root.querySelector('#mm');
      numPad(root, len || String(answer).length, (v, clr) => { if (v === String(answer)) { mm.className = 'msg ok'; mm.textContent = okMsg || '딸깍! 열렸어요.'; onSolve(); setTimeout(closeModal, 1300); } else { mm.className = 'msg no'; mm.textContent = wrong ? wrong(v) : `${v}? 꿈쩍도 안 해요. 다시 해 봐요.`; bad(); clr(); } });
    });
  }
  function quizPuzzle({ title, intro = '', qs, hints = [], okMsg, onSolve }) {
    let i = 0;
    openModal(`${head(title)}${intro ? `<p>${intro}</p>` : ''}<div class="q" id="qq"></div><div class="opts" id="oo"></div><div class="msg" id="mm"></div>${hints.length ? hintBlock(hints) : ''}`, root => {
      if (hints.length) wireHints(root, hints); const qq = root.querySelector('#qq'), oo = root.querySelector('#oo'), mm = root.querySelector('#mm');
      const show = () => { qq.innerHTML = `${qs.length > 1 ? `<small>${i + 1} / ${qs.length}</small><br>` : ''}${qs[i][0]}`; oo.innerHTML = qs[i][1].map((o, k) => `<button type="button" data-k="${k}">${o}</button>`).join(''); }; show();
      oo.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (Number(b.dataset.k) === qs[i][2]) { i++; beep(880, .1); if (i === qs.length) { mm.className = 'msg ok'; mm.textContent = okMsg || '정답!'; oo.innerHTML = ''; onSolve(); setTimeout(closeModal, 1300); } else { mm.className = 'msg ok'; mm.textContent = '정답! 다음 문제예요.'; show(); } } else { mm.className = 'msg no'; mm.textContent = qs.length > 1 ? '땡! 처음 문제부터 다시 해요.' : '땡! 다시 골라 봐요.'; bad(); i = 0; show(); } };
    });
  }
  function orderPuzzle({ title, intro = '', items, order, hints = [], okMsg, onSolve }) {
    let seq = []; const shuffled = items.slice().sort(() => Math.random() - .5);
    openModal(`${head(title)}${intro ? `<p>${intro}</p>` : ''}<div class="moons" id="mc">${shuffled.map(it => `<button class="moon" type="button" data-k="${it.k}">${it.svg || `<span style="font-size:40px;display:block">${it.e || ''}</span>`}${it.n}</button>`).join('')}</div><div class="seq" id="sq">${order.map((_, i) => `<div>${i + 1}번째</div>`).join('')}</div><div class="msg" id="mm"></div><div class="acts"><button class="ghost" id="rs" type="button">↺ 다시 놓기</button></div>${hints.length ? hintBlock(hints) : ''}`, root => {
      if (hints.length) wireHints(root, hints); const sq = root.querySelector('#sq'), mm = root.querySelector('#mm');
      root.querySelector('#mc').style.gridTemplateColumns = `repeat(${Math.min(items.length, 4)},1fr)`; sq.style.gridTemplateColumns = `repeat(${Math.min(order.length, 4)},1fr)`;
      const draw = () => { [...sq.children].forEach((d, i) => d.innerHTML = seq[i] ? items.find(p => p.k === seq[i]).n : `${i + 1}번째`); root.querySelectorAll('.moon').forEach(b => b.classList.toggle('used', seq.includes(b.dataset.k))); };
      root.querySelector('#mc').onclick = e => { const b = e.target.closest('.moon'); if (!b) return; seq.push(b.dataset.k); beep(520, .05); draw(); if (seq.length === order.length) { if (seq.join() === order.join()) { mm.className = 'msg ok'; mm.textContent = okMsg || '딸깍! 맞는 순서예요.'; onSolve(); setTimeout(closeModal, 1300); } else { mm.className = 'msg no'; mm.textContent = '음… 순서가 달라요. 다시 놓아 볼까요?'; bad(); setTimeout(() => { seq = []; draw(); }, 900); } } };
      root.querySelector('#rs').onclick = () => { seq = []; draw(); mm.textContent = ''; };
    });
  }
  function pickPuzzle({ title, intro = '', items, need, hints = [], okMsg, onSolve }) {
    const picked = new Set();
    openModal(`${head(title)}${intro ? `<p>${intro}</p>` : ''}<div class="moons" id="mc">${items.map(it => `<button class="moon" type="button" data-k="${it.k}" aria-pressed="false"><span style="font-size:40px;display:block">${it.e}</span>${it.n}</button>`).join('')}</div><div class="msg" id="mm"></div><div class="acts"><button class="big" id="ck" type="button">이걸로 확인!</button></div>${hints.length ? hintBlock(hints) : ''}`, root => {
      if (hints.length) wireHints(root, hints); const mm = root.querySelector('#mm');
      root.querySelector('#mc').onclick = e => { const b = e.target.closest('.moon'); if (!b) return; const k = b.dataset.k; picked.has(k) ? picked.delete(k) : picked.add(k); b.setAttribute('aria-pressed', picked.has(k)); b.style.outline = picked.has(k) ? '3px solid var(--gold)' : ''; beep(520, .05); };
      root.querySelector('#ck').onclick = () => { const want = new Set(need); const ok = picked.size === want.size && [...picked].every(k => want.has(k)); if (ok) { mm.className = 'msg ok'; mm.textContent = okMsg || '딩동댕!'; onSolve(); setTimeout(closeModal, 1300); } else { mm.className = 'msg no'; const wrongOne = [...picked].some(k => !want.has(k)); mm.textContent = wrongOne ? '아니에요! 맞지 않는 것이 섞여 있어요. 다시 골라 봐요.' : '아직 더 있어요!'; bad(); } };
    });
  }
  function giveItem(name, emoji) { if (!S.items.some(i => i[0] === name)) S.items.push([name, emoji]); if (name === '손전등') { S.torch = true; $('torchBtn').style.display = ''; } }
  const hasItem = name => S.items.some(i => i[0] === name);
  function setTorch(on) { S.torchOn = on; $('torchBtn').classList.toggle('on', on); }

  function win() {
    if (S.won) return; S.won = true; good(); setTimeout(good, 350);
    cfg.onWin && cfg.onWin(api);
    const t = S.t, mm = String(Math.floor(t / 60)).padStart(2, '0'), ss = String(Math.floor(t % 60)).padStart(2, '0');
    const stars = S.hints === 0 && t < 600 ? 3 : S.hints <= 3 ? 2 : 1;
    setTimeout(() => { openModal(`<h2>🎉 탈출 성공!</h2><p style="font-size:40px;text-align:center;margin:8px 0;color:var(--gold)">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p><div class="q" style="text-align:center">걸린 시간 <b>${mm}:${ss}</b> · 힌트 <b>${S.hints}</b>번</div>${cfg.winText || ''}<div class="acts"><button class="big" id="again" type="button">다시 하기</button>${cfg.homeUrl ? `<a class="ghost" style="display:inline-flex;align-items:center;text-decoration:none;color:inherit" href="${cfg.homeUrl}">다른 방 고르기</a>` : ''}</div>`, r => { r.querySelector('#again').onclick = () => location.reload(); }); S.paused = true; }, 1800);
  }
  function doorPuzzle() {
    if (S.won) return; const got = S.digits.filter(d => d != null).length;
    openModal(`${head('🚪 문 비밀번호')}<p>${got < CODE.length ? `아직 별 조각이 <b>${CODE.length - got}개</b> 모자라요. 그래도 눌러 볼 수는 있어요.` : `별 조각을 다 모았어요! 위 칸의 숫자를 순서대로 눌러요.`}</p><p style="font-size:15px;opacity:.8">순서: ${SLOTS.map(([e, n]) => `${e} ${n}`).join(' → ')}</p><div class="disp"></div><div class="pad"></div><div class="msg" id="mm"></div>`, root => {
      const mm = root.querySelector('#mm');
      numPad(root, CODE.length, (v, clr) => { if (v === CODE.join('')) { mm.className = 'msg ok'; mm.textContent = '삐빅! 문이 열려요!'; win(); setTimeout(closeModal, 900); } else { mm.className = 'msg no'; mm.textContent = '삐— 비밀번호가 틀렸어요.'; bad(); clr(); } });
    });
  }
  const api = { S, refs, inter, THREE, M, ctex, openModal, closeModal, head, hintBlock, wireHints, numPad, award, toast, beep, good, bad, win, doorPuzzle, numberPuzzle, quizPuzzle, orderPuzzle, pickPuzzle, giveItem, hasItem, setTorch, done: id => { if (inter[id]) inter[id].done = true; } };

  /* 입력 */
  addEventListener('keydown', e => { if ($('modal').classList.contains('on')) { if (e.key === 'Escape') closeModal(); return; } const k = e.key.toLowerCase(); if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { keys.add(k); e.preventDefault(); } if (k === 'e' || k === 'enter' || k === ' ') { doAct(); e.preventDefault(); } if (k === 'v') toggleView(); });
  addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
  const ptr = new Map(); const cv = $('c');
  cv.addEventListener('pointerdown', e => { if (S.paused) return; cv.setPointerCapture(e.pointerId); const joy = e.pointerType !== 'mouse' && e.clientX < innerWidth * .45; ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, joy, moved: 0 }); if (joy) { const j = $('joy'); j.style.display = 'block'; j.style.left = e.clientX + 'px'; j.style.top = e.clientY + 'px'; j.firstElementChild.style.transform = ''; } });
  cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p || S.paused) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; p.moved += Math.abs(dx) + Math.abs(dy); if (p.joy) { let vx = e.clientX - p.sx, vy = e.clientY - p.sy; const l = Math.hypot(vx, vy), m = 50; if (l > m) { vx *= m / l; vy *= m / l; } mv.x = vx / m; mv.y = vy / m; $('joy').firstElementChild.style.transform = `translate(${vx}px,${vy}px)`; } else { const k = e.pointerType === 'mouse' ? .0042 : .006; S.yaw -= dx * k; S.pitch = Math.max(-1.1, Math.min(.9, S.pitch - dy * k)); } });
  function up(e) { const p = ptr.get(e.pointerId); if (!p) return; ptr.delete(e.pointerId); if (p.joy) { mv.x = mv.y = 0; $('joy').style.display = 'none'; } else if (p.moved < 10) tapPick(e.clientX, e.clientY); }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  function tapPick(x, y) { v2.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(v2, camera); const h = ray.intersectObjects(pickables, false)[0]; if (!h) return; const it = inter[h.object.userData.iid]; const d = Math.hypot(S.x - it.pt.x, S.z - it.pt.z); if (d < it.range + 1.2) run(it.id); else toast('조금 더 가까이 가 볼까요?', 1500); }
  function run(id) { if (id === 'door' && !cfg.puzzles.door) return doorPuzzle(); cfg.puzzles[id] && cfg.puzzles[id](api); }
  $('act').onclick = () => doAct();
  let target = null;
  function doAct() { if (S.paused || !target) return; run(target.id); }
  function toggleView() { S.third = !S.third; hero.visible = S.third; $('viewBtn').textContent = S.third ? '👀 3인칭' : '👀 1인칭'; $('cross').style.display = S.third ? 'none' : ''; }
  $('viewBtn').onclick = toggleView;
  $('torchBtn').onclick = () => setTorch(!S.torchOn);
  $('noteBtn').onclick = () => { if (!S.started) return; openModal(`${head('📒 내 수첩')}<p>모은 별 조각</p><div class="q">${SLOTS.map(([e, n], i) => `${e} ${n}: <b style="color:var(--gold)">${S.digits[i] ?? '?'}</b>`).join(' &nbsp; ')}</div><p>가진 물건</p><div class="inv">${S.items.length ? S.items.map(([n, e]) => `<span>${e} ${n}</span>`).join('') : '<span>아직 없어요</span>'}</div><p style="font-size:15px;opacity:.8;margin-top:12px">${cfg.noteTip || '✨ 반짝이는 곳에 비밀이 숨어 있어요.'}</p>`); };
  $('startBtn').onclick = () => { $('intro').classList.remove('on'); S.started = true; S.paused = false; beep(660, .08); toast(cfg.firstToast || '문이 잠겼어요! ✨ 반짝이는 곳을 찾아가 봐요.', 3200); };

  /* 움직임·충돌 */
  function clampIn(x, z, m) { if (BD.type === 'circle') { const d = Math.hypot(x, z), lim = BD.r - m; if (d > lim) { x *= lim / d; z *= lim / d; } } else { x = Math.max(-BD.hw + m, Math.min(BD.hw - m, x)); z = Math.max(-BD.hd + m, Math.min(BD.hd - m, z)); } return [x, z]; }
  function move(dt) {
    let f = 0, s = 0; if (keys.has('w') || keys.has('arrowup')) f += 1; if (keys.has('s') || keys.has('arrowdown')) f -= 1; if (keys.has('d') || keys.has('arrowright')) s += 1; if (keys.has('a') || keys.has('arrowleft')) s -= 1; f -= mv.y; s += mv.x; const l = Math.hypot(f, s); if (l > 1) { f /= l; s /= l; }
    const sy = Math.sin(S.yaw), cy = Math.cos(S.yaw); let nx = S.x + (-sy * f + cy * s) * SPEED * dt, nz = S.z + (-cy * f - sy * s) * SPEED * dt;
    for (const c of colliders) { const dx = nx - c.x, dz = nz - c.z, d = Math.hypot(dx, dz), m = c.r + PR; if (d < m && d > 1e-4) { nx = c.x + dx / d * m; nz = c.z + dz / d * m; } }
    [nx, nz] = clampIn(nx, nz, .55); S.x = nx; S.z = nz; S.walk = Math.min(1, l);
  }
  function findTarget() { let best = null, bd = 1e9; const fx = -Math.sin(S.yaw), fz = -Math.cos(S.yaw); for (const id in inter) { const it = inter[id]; const dx = it.pt.x - S.x, dz = it.pt.z - S.z, d = Math.hypot(dx, dz); if (d > it.range) continue; const dot = (dx * fx + dz * fz) / (d || 1); if (d > .6 && dot < .35) continue; if (d < bd) { bd = d; best = it; } } return best; }

  /* 매 프레임 */
  const clock = new THREE.Clock(); const tmp = new THREE.Vector3();
  function frame() {
    const dt = Math.min(clock.getDelta(), .05), tt = clock.elapsedTime;
    if (!S.paused) { S.t += dt; move(dt); const m = Math.floor(S.t / 60), s = Math.floor(S.t % 60); $('clock').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; } else S.walk = 0;
    const tg = S.started && !S.paused ? findTarget() : null; if (tg !== target) { target = tg; const a = $('act'); a.classList.toggle('show', !!tg); if (tg) a.textContent = `🔍 ${tg.label}`; }
    if (S.third) {
      hero.position.set(S.x, 0, S.z); hero.rotation.y = S.yaw; const sw = Math.sin(tt * 10) * .55 * S.walk; legL.rotation.x = sw; legR.rotation.x = -sw; armL.rotation.x = -sw * .8; armR.rotation.x = sw * .8;
      const bx = Math.sin(S.yaw), bz = Math.cos(S.yaw); let [cx, cz] = clampIn(S.x + bx * 2.5, S.z + bz * 2.5, .3);
      camera.position.set(cx, 1.75 - S.pitch * 1.2, cz); camera.lookAt(S.x - bx * .8, 1.25 + S.pitch * 1.6, S.z - bz * .8);
    } else { camera.position.set(S.x, EYE + Math.sin(tt * 9) * .025 * S.walk, S.z); camera.rotation.set(S.pitch, S.yaw, 0); }
    torch.intensity = S.torchOn ? 40 : 0; if (S.torchOn) { torch.position.copy(camera.position); camera.getWorldDirection(tmp); torch.target.position.copy(camera.position).addScaledVector(tmp, 4); }
    for (const [id, sp] of sparks) { const it = inter[id]; sp.visible = !(it && it.done) && !(id === 'door' && S.won); sp.position.y = sp.userData.base + Math.sin(tt * 2.4 + sp.position.x) * .08; const s = .42 + Math.sin(tt * 4 + sp.position.z) * .08; sp.scale.set(s, s, s); }
    if (S.won && S.exitOpen < 1) S.exitOpen = Math.min(1, S.exitOpen + dt * .6);
    cfg.onFrame && cfg.onFrame(dt, tt, api);
    renderer.render(scene, camera); requestAnimationFrame(frame);
  }
  camera.position.set(S.x, EYE, S.z); requestAnimationFrame(frame);
  if (location.search.includes('debug')) window.__dbg = { S, P: new Proxy({}, { get: (_, id) => () => run(id) }), inter, api };
  return api;
}
