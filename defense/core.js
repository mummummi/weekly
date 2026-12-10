/* 쿠키 성을 지켜라! — 규칙과 움직임 (브라우저·Node 공용) */
(function (root) {
  'use strict';
  const T = 60, COLS = 16, ROWS = 10, W = 960, H = 600, DT = 1 / 60;

  /* 지킴이: lv는 1·2·3단계 */
  const TOWERS = {
    water:   { name: '물총',       emoji: '💧', cost: 50,  up: [45, 85],   air: true,  desc: '빠르게 물을 쏴요. 날아다니는 곤충도 맞혀요',
               lv: [{ range: 110, dmg: 6, rate: 2.4 }, { range: 120, dmg: 10, rate: 2.8 }, { range: 135, dmg: 16, rate: 3.3 }] },
    honey:   { name: '꿀단지',     emoji: '🍯', cost: 60,  up: [50, 90],   air: false, desc: '근처 곤충이 꿀에 붙어서 느려져요',
               lv: [{ range: 90, slow: .38, dmg: 0 }, { range: 100, slow: .5, dmg: 1 }, { range: 115, slow: .6, dmg: 2 }] },
    popcorn: { name: '팝콘 대포',  emoji: '🍿', cost: 90,  up: [75, 125],  air: false, desc: '팝콘이 터지면서 여러 마리를 한꺼번에 맞혀요',
               lv: [{ range: 125, dmg: 14, rate: .8, splash: 42 }, { range: 135, dmg: 23, rate: .9, splash: 48 }, { range: 150, dmg: 36, rate: 1, splash: 56 }] },
    ice:     { name: '빙수 기계',  emoji: '🍧', cost: 110, up: [90, 140],  air: true,  desc: '찬 바람으로 곤충을 잠깐 얼려요 (대장은 느려지기만)',
               lv: [{ range: 95, dmg: 3, rate: 1 / 3, freeze: .9 }, { range: 105, dmg: 6, rate: 1 / 2.6, freeze: 1.2 }, { range: 115, dmg: 10, rate: 1 / 2.2, freeze: 1.5 }] },
    bulb:    { name: '번개 전구',  emoji: '💡', cost: 130, up: [110, 170], air: true,  desc: '번개가 이 곤충 저 곤충으로 튀어요',
               lv: [{ range: 120, dmg: 12, rate: 1, chain: 3 }, { range: 130, dmg: 19, rate: 1.15, chain: 4 }, { range: 145, dmg: 30, rate: 1.3, chain: 5 }] }
  };
  const REWARD = .75;
  const TOWER_ORDER = ['water', 'honey', 'popcorn', 'ice', 'bulb'];

  /* 곤충 */
  const BUGS = {
    ant:     { name: '일개미',     hp: 24,  speed: 46, reward: 6,   steal: 1,  fact: '개미는 몸이 머리·가슴·배 세 부분으로 나뉘고, 다리가 6개인 곤충이에요.' },
    redant:  { name: '날쌘 개미',  hp: 16,  speed: 84, reward: 6,   steal: 1,  fact: '개미는 냄새 길을 남겨서 친구들에게 먹이가 있는 곳을 알려 줘요.' },
    beetle:  { name: '딱정벌레',   hp: 85,  speed: 31, reward: 13,  steal: 2, armor: 3, fact: '딱정벌레는 단단한 앞날개가 얇은 뒷날개를 덮어서 보호해요.' },
    lady:    { name: '무당벌레',   hp: 30,  speed: 58, reward: 9,   steal: 1, fly: true, fact: '무당벌레는 진딧물을 잡아먹어서 식물을 지켜 주는 고마운 곤충이에요.' },
    larva:   { name: '애벌레',     hp: 60,  speed: 26, reward: 14,  steal: 2,  fact: '나비는 알 → 애벌레 → 번데기 → 나비 순서로 자라요.' },
    pupa:    { name: '번데기',     hp: 0,   speed: 0,  reward: 14,  steal: 2, armor: 6, fact: '번데기 속에서 애벌레의 몸이 나비의 몸으로 바뀌어요.' },
    fly:     { name: '나비',       hp: 0,   speed: 74, reward: 14,  steal: 2, fly: true, fact: '나비는 대롱처럼 생긴 긴 입으로 꽃의 꿀을 빨아 먹어요.' },
    rhino:   { name: '장수풍뎅이', hp: 320, speed: 28, reward: 45,  steal: 5, armor: 6, fact: '장수풍뎅이 수컷은 머리에 커다란 뿔이 있어요.' },
    queen:   { name: '여왕개미',   hp: 950, speed: 22, reward: 130, steal: 10, armor: 4, boss: true, fact: '여왕개미는 알을 낳고, 일개미들이 여왕과 알을 돌봐요.' }
  };

  /* 맵: 칸 좌표로 길을 적어요 (-1은 화면 밖에서 들어와요) */
  const MAPS = [
    { id: 'table',  name: '부엌 식탁',  emoji: '🍽️', hpMul: 1,    gold: 160,
      paths: [[[-1, 1], [12, 1], [12, 5], [3, 5], [3, 8], [14, 8]]], jar: [14, 8] },
    { id: 'picnic', name: '소풍 돗자리', emoji: '🧺', hpMul: 1.18, gold: 190,
      paths: [[[-1, 7], [3, 7], [3, 2], [7, 2], [7, 7], [11, 7], [11, 2], [14, 2], [14, 5]]], jar: [14, 5] },
    { id: 'sand',   name: '놀이터 모래밭', emoji: '🏖️', hpMul: 1.36, gold: 230,
      paths: [[[-1, 2], [5, 2], [5, 5], [9, 5]], [[-1, 8], [5, 8], [5, 5], [9, 5]]].map(p => p.concat([[13, 5], [13, 7], [14, 7]])), jar: [14, 7] }
  ];
  /* 맵마다 쓸 수 있는 지킴이 */
  const MAP_TOWERS = [['water', 'honey', 'popcorn'], ['water', 'honey', 'popcorn', 'ice'], ['water', 'honey', 'popcorn', 'ice', 'bulb']];

  function pathPts(path) { return path.map(([c, r]) => [c * T + T / 2, r * T + T / 2]); }
  function polyLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
  function pointAt(pts, s) {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (s <= l) { const k = s / l; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[1] - a[1], b[0] - a[0])]; }
      s -= l;
    }
    const a = pts[pts.length - 2], b = pts[pts.length - 1]; return [b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0])];
  }
  /* 길이 지나가는 칸 */
  function pathCells(map) {
    const set = new Set();
    map.paths.forEach(p => { for (let i = 1; i < p.length; i++) { let [c0, r0] = p[i - 1]; const [c1, r1] = p[i]; const dc = Math.sign(c1 - c0), dr = Math.sign(r1 - r0); while (c0 !== c1 || r0 !== r1) { if (c0 >= 0) set.add(c0 + ',' + r0); c0 += dc; r0 += dr; } set.add(c1 + ',' + r1); } });
    return set;
  }
  function canBuild(state, c, r) {
    if (c < 0 || r < 0 || c >= COLS || r >= ROWS) return false;
    if (state.path.has(c + ',' + r)) return false;
    const [jc, jr] = state.map.jar; if (Math.abs(c - jc) <= 1 && r >= jr - 1 && r <= jr) return false;
    if (r === 0 && c <= 4) return false;                       // 왼쪽 위는 정보판 자리
    return !state.towers.some(t => t.c === c && t.r === r);
  }

  /* 웨이브: 묶음마다 [곤충, 마리, 간격(초), 시작(초), 길번호] */
  function waves(mi) {
    const W1 = [
      [['ant', 8, 1.3, 0]],
      [['ant', 10, 1.0, 0], ['redant', 4, .8, 9]],
      [['ant', 8, .9, 0], ['beetle', 2, 3, 5], ['redant', 6, .6, 10]],
      [['lady', 6, 1.2, 0], ['ant', 10, .8, 4]],
      [['larva', 3, 3, 0], ['ant', 10, .7, 2], ['redant', 8, .5, 12]],
      [['beetle', 6, 1.8, 0], ['redant', 10, .5, 6]],
      [['lady', 8, .9, 0], ['larva', 4, 2.4, 3], ['ant', 14, .5, 8]],
      [['rhino', 1, 1, 0], ['ant', 16, .5, 2], ['beetle', 4, 2, 9]],
      [['redant', 16, .35, 0], ['lady', 10, .7, 5], ['larva', 5, 2, 8]],
      [['queen', 1, 1, 0], ['ant', 20, .5, 1], ['beetle', 6, 1.5, 8], ['redant', 12, .4, 14]]
    ];
    return W1.map((w, i) => w.map(g => ({ type: g[0], n: g[1], gap: g[2], at: g[3], path: g[4] })));
  }
  function endlessWave(k) { // k: 11, 12, ...
    const pool = ['ant', 'redant', 'beetle', 'lady', 'larva'], g = [];
    const n = 3 + Math.floor(k / 4);
    for (let i = 0; i < n; i++) { const t = pool[(k * 7 + i * 3) % pool.length]; g.push({ type: t, n: 6 + Math.floor(k / 2) + (t === 'beetle' || t === 'larva' ? -3 : 0), gap: Math.max(.3, 1 - k * .02), at: i * 4 }); }
    if (k % 5 === 0) g.unshift({ type: k % 10 === 0 ? 'queen' : 'rhino', n: 1 + Math.floor(k / 20), gap: 3, at: 0 });
    return g;
  }

  function newGame(mi, endless) {
    const map = MAPS[mi];
    const st = { mi, map, endless: !!endless, t: 0, gold: map.gold, cookies: 20, maxCookies: 20, wave: 0, waves: waves(mi), spawning: [], bugs: [], towers: [], shots: [], fx: [], uid: 0,
      paths: map.paths.map(pathPts), path: pathCells(map), over: false, won: false, waveOn: false, kills: 0, seen: {} };
    st.lens = st.paths.map(polyLen);
    return st;
  }
  const hpMul = (st) => st.map.hpMul * (1 + .09 * (Math.min(st.wave, 10) - 1)) * (st.wave > 10 ? Math.pow(1.13, st.wave - 10) : 1);
  function startWave(st) {
    if (st.waveOn || st.over) return false;
    st.wave++;
    const groups = st.wave <= 10 ? st.waves[st.wave - 1] : endlessWave(st.wave);
    groups.forEach((g, gi) => { for (let i = 0; i < g.n; i++) st.spawning.push({ type: g.type, t: st.t + g.at + i * g.gap, path: g.path != null ? g.path : (st.paths.length > 1 ? (i + gi) % st.paths.length : 0) }); });
    st.spawning.sort((a, b) => a.t - b.t); st.waveOn = true;
    return true;
  }
  function spawnBug(st, type, path, s, hp) {
    const B = BUGS[type], m = hpMul(st);
    const b = { id: ++st.uid, type, path, s: s || 0, hp: hp != null ? hp : Math.round(B.hp * m), maxHp: 0, slow: 0, freeze: 0, walk: 0, stage: 0, hit: 0, wob: Math.random() * 6 };
    b.maxHp = type === 'larva' ? b.hp : (hp != null ? Math.max(hp, 1) : b.hp);
    if (type === 'larva') b.maxHp = b.hp;
    st.bugs.push(b); return b;
  }
  const isFly = b => !!BUGS[b.type].fly;
  function bugPos(st, b) { return pointAt(st.paths[b.path], b.s); }
  function towerStat(t) { return TOWERS[t.type].lv[t.level]; }
  function placeTower(st, type, c, r) {
    const D = TOWERS[type]; if (!D || st.gold < D.cost || !canBuild(st, c, r)) return null;
    if (!MAP_TOWERS[st.mi].includes(type)) return null;
    st.gold -= D.cost; const t = { id: ++st.uid, type, c, r, x: c * T + T / 2, y: r * T + T / 2, level: 0, cd: 0, spent: D.cost, ang: 0, pulse: 0 };
    st.towers.push(t); return t;
  }
  function upgradeTower(st, t) { const D = TOWERS[t.type]; if (t.level >= 2) return false; const c = D.up[t.level]; if (st.gold < c) return false; st.gold -= c; t.spent += c; t.level++; return true; }
  function sellTower(st, t) { st.gold += Math.floor(t.spent * .7); st.towers = st.towers.filter(x => x !== t); }

  function damage(st, b, dmg, ev, kind) {
    if (b.hp <= 0) return;
    const armor = b.type === 'pupa' ? 6 : (BUGS[b.type].armor || 0);
    const d = Math.max(1, dmg - armor);
    b.hp -= d; b.hit = .12;
    if (b.hp <= 0) {
      st.gold += Math.max(1, Math.round(BUGS[b.type].reward * REWARD * Math.sqrt(st.map.hpMul))); st.kills++;
      const p = bugPos(st, b); ev.push({ type: 'pop', bug: b.type, x: p[0], y: p[1], reward: BUGS[b.type].reward });
    }
  }

  function step(st, ev) {
    ev = ev || [];
    if (st.over) return ev;
    st.t += DT;
    // 나오기
    while (st.spawning.length && st.spawning[0].t <= st.t) { const s = st.spawning.shift(); const b = spawnBug(st, s.type, s.path); if (!st.seen[s.type]) { st.seen[s.type] = 1; ev.push({ type: 'newbug', bug: s.type }); } }
    // 꿀 느려짐
    for (const b of st.bugs) { b.slowNow = 0; }
    for (const t of st.towers) if (t.type === 'honey') {
      const L = towerStat(t); t.pulse += DT;
      for (const b of st.bugs) { if (isFly(b)) continue; const p = bugPos(st, b); if (Math.hypot(p[0] - t.x, p[1] - t.y) <= L.range) { b.slowNow = Math.max(b.slowNow, L.slow); if (L.dmg) { b.honeyAcc = (b.honeyAcc || 0) + L.dmg * DT; if (b.honeyAcc >= 1) { b.honeyAcc -= 1; damage(st, b, 1, ev, 'honey'); } } } }
    }
    // 움직이기
    for (const b of st.bugs) {
      if (b.hp <= 0) continue;
      if (b.hit > 0) b.hit -= DT;
      if (b.type === 'larva') { b.walk += DT; if (b.walk > 9) { b.type = 'pupa'; b.walk = 0; ev.push({ type: 'morph', to: 'pupa', id: b.id }); if (!st.seen.pupa) { st.seen.pupa = 1; ev.push({ type: 'newbug', bug: 'pupa' }); } } }
      else if (b.type === 'pupa') { b.walk += DT; if (b.walk > 4) { b.type = 'fly'; b.walk = 0; ev.push({ type: 'morph', to: 'fly', id: b.id }); if (!st.seen.fly) { st.seen.fly = 1; ev.push({ type: 'newbug', bug: 'fly' }); } } }
      let f = 1 - b.slowNow;
      if (b.freeze > 0) { b.freeze -= DT; f = BUGS[b.type].boss ? f * .5 : 0; }
      b.s += BUGS[b.type].speed * f * DT;
      if (b.s >= st.lens[b.path]) {
        b.hp = 0; b.reached = true; st.cookies = Math.max(0, st.cookies - BUGS[b.type].steal);
        const p = bugPos(st, b); ev.push({ type: 'steal', n: BUGS[b.type].steal, x: p[0], y: p[1], bug: b.type });
        if (st.cookies <= 0) { st.over = true; st.won = false; ev.push({ type: 'lose' }); }
      }
    }
    // 쏘기
    for (const t of st.towers) {
      const D = TOWERS[t.type], L = towerStat(t); if (t.type === 'honey') continue;
      t.cd -= DT; if (t.cd > 0) continue;
      const cand = st.bugs.filter(b => b.hp > 0 && (D.air || !isFly(b))).map(b => { const p = bugPos(st, b); return { b, p, d: Math.hypot(p[0] - t.x, p[1] - t.y) }; }).filter(o => o.d <= L.range);
      if (!cand.length) continue;
      cand.sort((a, b) => b.b.s - a.b.s);
      const tg = cand[0]; t.ang = Math.atan2(tg.p[1] - t.y, tg.p[0] - t.x);
      if (t.type === 'water') { st.shots.push({ kind: 'water', x: t.x + Math.cos(t.ang) * 24, y: t.y + Math.sin(t.ang) * 24, target: tg.b.id, dmg: L.dmg, sp: 460 }); t.cd = 1 / L.rate; ev.push({ type: 'fire', tower: 'water', id: t.id }); }
      else if (t.type === 'popcorn') { st.shots.push({ kind: 'pop', x0: t.x, y0: t.y, x1: tg.p[0], y1: tg.p[1], t: 0, T: .5, dmg: L.dmg, splash: L.splash }); t.cd = 1 / L.rate; ev.push({ type: 'fire', tower: 'popcorn', id: t.id }); }
      else if (t.type === 'ice') { t.cd = 1 / L.rate; ev.push({ type: 'freeze', x: t.x, y: t.y, r: L.range, id: t.id }); for (const o of cand) { o.b.freeze = Math.max(o.b.freeze, L.freeze); damage(st, o.b, L.dmg, ev, 'ice'); } }
      else if (t.type === 'bulb') {
        t.cd = 1 / L.rate; const hitIds = new Set(); let cur = tg, pts = [[t.x, t.y - 16]];
        for (let k = 0; k < L.chain && cur; k++) {
          hitIds.add(cur.b.id); pts.push([cur.p[0], cur.p[1]]); damage(st, cur.b, Math.round(L.dmg * (1 - k * .12)), ev, 'bulb');
          const nxt = st.bugs.filter(b => b.hp > 0 && !hitIds.has(b.id)).map(b => { const p = bugPos(st, b); return { b, p, d: Math.hypot(p[0] - cur.p[0], p[1] - cur.p[1]) }; }).filter(o => o.d < 80).sort((a, b) => a.d - b.d)[0];
          cur = nxt;
        }
        ev.push({ type: 'zap', pts, id: t.id });
      }
    }
    // 날아가는 것
    for (const s of st.shots) {
      if (s.kind === 'water') {
        const b = st.bugs.find(x => x.id === s.target && x.hp > 0);
        if (!b) { s.dead = true; continue; }
        const p = bugPos(st, b), dx = p[0] - s.x, dy = p[1] - s.y, d = Math.hypot(dx, dy);
        if (d < 10) { damage(st, b, s.dmg, ev, 'water'); s.dead = true; ev.push({ type: 'splash', x: p[0], y: p[1] }); continue; }
        s.x += dx / d * s.sp * DT; s.y += dy / d * s.sp * DT;
      } else if (s.kind === 'pop') {
        s.t += DT; if (s.t >= s.T) {
          s.dead = true; ev.push({ type: 'boom', x: s.x1, y: s.y1, r: s.splash });
          for (const b of st.bugs) { if (b.hp <= 0 || isFly(b)) continue; const p = bugPos(st, b); if (Math.hypot(p[0] - s.x1, p[1] - s.y1) <= s.splash) damage(st, b, s.dmg, ev, 'pop'); }
        }
      }
    }
    st.shots = st.shots.filter(s => !s.dead);
    st.bugs = st.bugs.filter(b => b.hp > 0);
    // 웨이브 끝
    if (st.waveOn && !st.spawning.length && !st.bugs.length && !st.over) {
      st.waveOn = false; const bonus = 20 + st.wave * 3; st.gold += bonus; ev.push({ type: 'waveclear', wave: st.wave, bonus });
      if (!st.endless && st.wave >= 10) { st.over = true; st.won = true; ev.push({ type: 'win' }); }
    }
    return ev;
  }
  const starsFor = st => !st.won ? 0 : st.cookies >= 18 ? 3 : st.cookies >= 10 ? 2 : 1;

  const api = { T, COLS, ROWS, W, H, DT, TOWERS, TOWER_ORDER, BUGS, MAPS, MAP_TOWERS, pathPts, pointAt, pathCells, canBuild, waves, endlessWave, newGame, startWave, placeTower, upgradeTower, sellTower, step, bugPos, towerStat, starsFor, isFly };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Def = api;
})(typeof window !== 'undefined' ? window : globalThis);
