/* 낚시 대장 — 물고기·장소·확률·무게 (브라우저·Node 공용) */
(function (root) {
  'use strict';
  /* 장소 */
  const PLACES = [
    { id: 'pond', name: '맑은 연못', emoji: '🏞️', cost: 0, need: null, desc: '붕어·잉어가 사는 잔잔한 민물' },
    { id: 'sea', name: '푸른 바다', emoji: '🌊', cost: 2000, need: '작은 배', desc: '고등어·광어·문어가 사는 바다' },
    { id: 'deep', name: '깊은 바다', emoji: '🌌', cost: 8000, need: '탐사선', desc: '빛을 내는 물고기와 거대한 생물이 사는 곳' }
  ];
  /* 물고기: rar 1 흔함 · 2 조금 드묾 · 3 드묾 · 4 전설 · 0 쓰레기·보물
     w: [가장 가벼운 g, 가장 무거운 g], far: 멀리 던질수록 잘 무는 정도(0~1), price: 1 kg당 코인(최소값 있음) */
  const FISH = [
    // 연못
    { id: 'crucian', place: 'pond', name: '붕어', rar: 1, w: [150, 1200], far: .2, shape: 'fish', col: ['#C9A25A', '#8A6A2E'], price: 60, fact: '붕어는 강과 연못 어디에서나 볼 수 있는 대표적인 민물고기예요.' },
    { id: 'chub', place: 'pond', name: '피라미', rar: 1, w: [15, 80], far: .1, shape: 'fish', col: ['#CFE3F2', '#8FB3CF'], stripe: '#FF8E8E', price: 300, fact: '피라미 수컷은 짝짓기 철이 되면 몸 빛깔이 알록달록해져요.' },
    { id: 'medaka', place: 'pond', name: '송사리', rar: 1, w: [1, 3], far: 0, shape: 'fish', col: ['#E8E2B8', '#B8AE78'], price: 4000, fact: '송사리는 1994년 우주 왕복선 안에서 알을 낳아 새끼가 태어난 적이 있어요.' },
    { id: 'crayfish', place: 'pond', name: '가재', rar: 2, w: [30, 120], far: .2, shape: 'craw', col: ['#C9583A', '#8A3420'], price: 500, fact: '가재는 맑은 물에서 살아서, 가재가 있으면 물이 깨끗하다는 뜻이에요.' },
    { id: 'carp', place: 'pond', name: '잉어', rar: 2, w: [1000, 8000], far: .7, shape: 'fish', col: ['#D9B060', '#9A7230'], whisk: true, price: 25, fact: '잉어는 입가에 수염이 두 쌍 있어요.' },
    { id: 'catfish', place: 'pond', name: '메기', rar: 2, w: [500, 5000], far: .6, shape: 'fish', col: ['#6E6A5E', '#3E3B33'], whisk: true, longWhisk: true, price: 30, fact: '메기는 긴 수염으로 흙탕물 속에서도 먹이를 찾아요.' },
    { id: 'mandarin', place: 'pond', name: '쏘가리', rar: 3, w: [300, 2000], far: .5, shape: 'fish', col: ['#D9C46A', '#8E7A2A'], spots: '#5A4A1A', price: 90, fact: '쏘가리는 표범 같은 무늬가 있어서 「물속의 호랑이」라고도 불려요.' },
    { id: 'trout', place: 'pond', name: '무지개송어', rar: 3, w: [300, 3000], far: .6, shape: 'fish', col: ['#B9D0C4', '#6E8C80'], stripe: '#FF8EC0', spots: '#3E4E48', price: 80, fact: '무지개송어는 몸 옆에 무지갯빛 분홍 띠가 있어요.' },
    { id: 'koi', place: 'pond', name: '황금 비단잉어', rar: 4, w: [2000, 12000], far: .9, shape: 'fish', col: ['#FFE07A', '#FF9A1F'], patch: '#FF5F4A', whisk: true, price: 160, fact: '비단잉어는 잘 돌보면 수십 년을 넘게 살기도 해요.' },
    { id: 'boot', place: 'pond', name: '낡은 장화', rar: 0, w: [400, 900], far: .3, shape: 'boot', col: ['#6B8F5A', '#3E5A33'], price: 0, fact: '물에 버린 물건은 물고기의 집을 더럽혀요. 쓰레기는 꼭 쓰레기통에!' },
    // 바다
    { id: 'mackerel', place: 'sea', name: '고등어', rar: 1, w: [300, 1200], far: .3, shape: 'fish', col: ['#5C8FB8', '#2E5A80'], stripe: '#1E3A5A', price: 70, fact: '고등어는 등이 푸르고 무리 지어 빠르게 헤엄쳐요.' },
    { id: 'jack', place: 'sea', name: '전갱이', rar: 1, w: [100, 600], far: .2, shape: 'fish', col: ['#C4D3DD', '#7E95A6'], price: 110, fact: '전갱이 몸 옆에는 단단한 비늘(모비늘)이 줄지어 있어요.' },
    { id: 'rockfish', place: 'sea', name: '우럭', rar: 1, w: [300, 2500], far: .4, shape: 'fish', col: ['#6E6458', '#3E362C'], spots: '#2A241C', price: 70, fact: '우럭은 바위틈에 숨어 살기를 좋아하는 물고기예요.' },
    { id: 'crab', place: 'sea', name: '꽃게', rar: 2, w: [150, 500], far: .2, shape: 'crab', col: ['#8FA6C9', '#4E6A9A'], price: 300, fact: '꽃게는 납작한 뒷다리를 노처럼 저어서 헤엄쳐요.' },
    { id: 'squid', place: 'sea', name: '오징어', rar: 2, w: [200, 800], far: .5, shape: 'squid', col: ['#F2D2C4', '#D99A88'], price: 180, fact: '오징어는 다리가 10개예요. 그중 2개는 먹이를 잡는 긴 다리예요.' },
    { id: 'flounder', place: 'sea', name: '광어', rar: 2, w: [500, 6000], far: .6, shape: 'flat', col: ['#A69072', '#6E5A40'], price: 60, fact: '광어는 두 눈이 몸의 왼쪽에 몰려 있어서 바닥에 납작 붙어 살아요.' },
    { id: 'puffer', place: 'sea', name: '복어', rar: 3, w: [200, 2000], far: .5, shape: 'round', col: ['#F2E2A8', '#C9A85A'], spots: '#5A4A2A', price: 120, fact: '복어는 위험을 느끼면 물을 들이마셔 몸을 공처럼 부풀려요.' },
    { id: 'octopus', place: 'sea', name: '문어', rar: 3, w: [1000, 8000], far: .7, shape: 'octo', col: ['#E8907A', '#B85A48'], price: 60, fact: '문어는 다리가 8개이고 심장이 3개예요.' },
    { id: 'hairtail', place: 'sea', name: '갈치', rar: 3, w: [300, 2000], far: .6, shape: 'long', col: ['#E8EEF6', '#A9B6C9'], price: 110, fact: '갈치는 몸이 칼처럼 길쭉하고 은빛으로 반짝여요.' },
    { id: 'tuna', place: 'sea', name: '참다랑어', rar: 4, w: [30000, 250000], far: .95, shape: 'fish', col: ['#3E5A9A', '#1E2E5A'], belly: '#DDE6F2', price: 30, fact: '참다랑어(참치)는 시속 수십 km로 헤엄치는 아주 빠른 물고기예요.' },
    { id: 'can', place: 'sea', name: '빈 깡통', rar: 0, w: [15, 40], far: .3, shape: 'can', col: ['#C9CED8', '#8A92A6'], price: 0, fact: '바다 쓰레기는 바다 생물을 아프게 해요. 바닷가에서 쓰레기를 주워 주세요!' },
    // 깊은 바다
    { id: 'lantern', place: 'deep', name: '샛비늘치', rar: 1, w: [5, 30], far: .2, shape: 'fish', col: ['#5A6E9A', '#2E3A5A'], glow: '#9EF2FF', price: 2500, fact: '샛비늘치는 몸에 빛을 내는 점이 줄지어 있어요.' },
    { id: 'jelly', place: 'deep', name: '해파리', rar: 1, w: [100, 5000], far: .3, shape: 'jelly', col: ['#E8C9FF', '#B98AF2'], price: 40, fact: '해파리는 몸의 대부분이 물로 되어 있어요.' },
    { id: 'angler', place: 'deep', name: '아귀', rar: 2, w: [1000, 20000], far: .5, shape: 'angler', col: ['#7A6A5A', '#4A3E32'], glow: '#FFF3A0', price: 40, fact: '아귀는 머리 위 낚싯대 같은 돌기로 먹이를 꾀어 잡아요.' },
    { id: 'shark', place: 'deep', name: '상어', rar: 2, w: [20000, 300000], far: .7, shape: 'shark', col: ['#8FA2B8', '#5A6E86'], belly: '#EEF2F6', price: 12, fact: '상어는 이빨이 빠지면 새 이빨이 계속 다시 나요.' },
    { id: 'gsquid', place: 'deep', name: '대왕오징어', rar: 3, w: [50000, 200000], far: .8, shape: 'squid', col: ['#D9786A', '#9A3E32'], big: true, price: 10, fact: '대왕오징어는 다리까지 합친 몸길이가 10 m가 넘기도 해요.' },
    { id: 'sunfish', place: 'deep', name: '개복치', rar: 3, w: [100000, 1000000], far: .8, shape: 'sunfish', col: ['#C9D3DD', '#8A98A8'], price: 5, fact: '개복치는 뼈가 단단한 물고기 가운데 가장 무거운 편에 속해요.' },
    { id: 'whaleshark', place: 'deep', name: '고래상어', rar: 4, w: [1000000, 15000000], far: .95, shape: 'shark', col: ['#4E6A8A', '#2E425A'], spots: '#EEF4FF', belly: '#E6ECF2', huge: true, price: 2, fact: '고래상어는 세상에서 가장 큰 물고기예요. 이름에 고래가 붙었지만 상어예요.' },
    { id: 'chest', place: 'deep', name: '보물 상자', rar: 0, w: [5000, 20000], far: .9, shape: 'chest', col: ['#C98A4B', '#8A5A2B'], price: 0, treasure: true, fact: '깊은 바닷속에는 아주 옛날 가라앉은 배가 잠들어 있기도 해요.' },
    { id: 'bag', place: 'deep', name: '비닐봉지', rar: 0, w: [5, 30], far: .4, shape: 'bag', col: ['#EEF4FF', '#B9C6D9'], price: 0, fact: '바다거북은 비닐봉지를 해파리로 알고 먹기도 해요. 비닐을 줄여요!' }
  ];
  const RODS = [
    { id: 'bamboo', name: '대나무 낚싯대', cost: 0, power: 1, reel: 1, desc: '처음 쓰는 낚싯대' },
    { id: 'sturdy', name: '튼튼한 낚싯대', cost: 1000, power: 1.35, reel: 1.15, desc: '줄이 잘 안 끊어져요' },
    { id: 'carbon', name: '카본 낚싯대', cost: 4000, power: 1.8, reel: 1.35, desc: '가볍고 힘이 세요' },
    { id: 'gold', name: '황금 낚싯대', cost: 12000, power: 2.5, reel: 1.6, desc: '전설의 물고기도 거뜬해요' }
  ];
  const BAITS = [
    { id: 'worm', name: '지렁이', cost: 0, bite: 1, rare: 0, desc: '기본 미끼' },
    { id: 'shrimp', name: '새우 미끼', cost: 700, bite: 1.4, rare: .3, desc: '물고기가 더 빨리 물어요' },
    { id: 'lure', name: '반짝이 루어', cost: 3000, bite: 1.6, rare: .8, desc: '드문 물고기가 더 잘 와요' },
    { id: 'gold', name: '황금 루어', cost: 10000, bite: 1.9, rare: 1.6, desc: '전설의 물고기를 부르는 미끼' }
  ];
  const TANKS = [6, 10, 16, 24];
  const TANK_COST = [0, 500, 2000, 6000];

  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  /* 어떤 물고기가 물까: 던진 거리(0~1)와 미끼에 따라 */
  function pick(place, dist, baitLv, r) {
    r = r || Math.random; const B = BAITS[baitLv] || BAITS[0];
    const list = FISH.filter(f => f.place === place);
    const base = { 0: 9, 1: 60, 2: 26, 3: 9 + B.rare * 4, 4: 1 + B.rare * 1.6 };
    const wts = list.map(f => { let w = base[f.rar]; const fit = 1 - Math.abs(f.far - dist); w *= .35 + fit * 1.3; if (f.rar === 0 && baitLv >= 2) w *= .5; return Math.max(.01, w); });
    let k = r() * wts.reduce((a, b) => a + b, 0);
    for (let i = 0; i < list.length; i++) { k -= wts[i]; if (k <= 0) return list[i]; }
    return list[0];
  }
  /* 무게: 가벼운 쪽이 흔하고, 멀리 던질수록 조금 무거워요 */
  function weigh(f, dist, r) {
    r = r || Math.random; const [a, b] = f.w; let u = Math.pow(r(), 1.8);
    u = Math.min(1, u * (.75 + dist * .5));
    const g = a * Math.pow(b / a, u);
    return g >= 1000 ? Math.round(g / 10) * 10 : Math.round(g);
  }
  const trim = x => x.indexOf('.') < 0 ? x : x.replace(/0+$/, '').replace(/\.$/, '');
  function fmtW(g) {
    if (g >= 1000000) return trim((g / 1000000).toFixed(g >= 10000000 ? 1 : 2)) + ' t';
    if (g >= 1000) return trim((g / 1000).toFixed(g >= 100000 ? 0 : g >= 10000 ? 1 : 2)) + ' kg';
    return g + ' g';
  }
  /* 1 kg 250 g 처럼 섞어 쓰기 (3학년 무게 단위) */
  function fmtMix(g) {
    if (g >= 1000 && g < 1000000 && g % 1000) return `${Math.floor(g / 1000)} kg ${g % 1000} g`;
    return fmtW(g);
  }
  function fmtWBoth(g) {
    if (g >= 1000000) return `${trim((g / 1000000).toFixed(3))} t = ${(g / 1000).toLocaleString('ko-KR')} kg`;
    if (g >= 1000) return (g % 1000 && g < 100000 ? `${fmtMix(g)} = ` : '') + `${g.toLocaleString('ko-KR')} g`;
    return `${g} g`;
  }
  /* 힘겨루기: 무거울수록 세게 당겨요 (낚싯대가 좋으면 버틸 만해요) */
  function fight(f, g, rodLv) {
    const R = RODS[rodLv] || RODS[0];
    const heavy = Math.log10(Math.max(1, g)) / 7;                  // 1 g → 0, 10 t → 1
    const str = (.35 + heavy * 1.4 + (f.rar >= 3 ? .25 : 0) + (f.rar === 4 ? .3 : 0)) / R.power;
    return {
      str: Math.max(.2, Math.min(2.2, str)),                     // 당기는 힘
      len: 7 + heavy * 9 + f.rar * 1.5,                           // 감아야 하는 거리
      reel: 13 * R.reel,                                          // 1초에 감는 양
      pullEvery: Math.max(1.3, 3.2 - heavy * 1.8 - f.rar * .2),   // 몇 초마다 힘을 쓰는지
      pullFor: .9 + heavy * .9
    };
  }
  function price(f, g) {
    if (f.treasure) return 1500 + Math.round(g / 10);
    if (!f.price) return 0;
    const p = Math.round(f.price * g / 1000);
    return Math.max([0, 40, 100, 250, 1000][f.rar] || 10, Math.round(p / 10) * 10);
  }
  /* 마을 의뢰: 무게를 읽고 비교하는 문제 */
  const CLIENTS = ['🐻 곰 아저씨', '🐰 토끼 할머니', '🦊 여우 요리사', '🐧 펭귄 선장', '🐱 고양이 식당', '🐼 판다 박사', '🐹 햄스터 꼬마', '🦉 부엉이 선생님'];
  function makeRequest(unlocked, r) {
    r = r || Math.random;
    const pool = FISH.filter(f => unlocked.includes(f.place) && f.rar >= 1 && f.rar <= 3);
    const f = pool[Math.floor(r() * pool.length)];
    const [a, b] = f.w; const kind = r();
    const nice = x => { const p = Math.pow(10, Math.floor(Math.log10(x))); return Math.round(x / p * 2) / 2 * p; };
    const mid = nice(a * Math.pow(b / a, .25 + r() * .3)), mix = r() < .5, fw = x => mix ? fmtMix(x) : fmtW(x);
    let rq;
    if (kind < .45) rq = { fish: f.id, min: mid, text: `${fw(mid)}보다 무거운 ${f.name}` };
    else if (kind < .75) { const lo = nice(a * Math.pow(b / a, .1)), hi0 = nice(a * Math.pow(b / a, .55)), hi = hi0 > lo ? hi0 : lo * 2; rq = { fish: f.id, min: lo, max: hi, text: `${fw(lo)}보다 무겁고 ${fw(hi)}까지인 ${f.name}` }; }
    else rq = { fish: f.id, text: `${f.name} 아무거나` };
    rq.who = CLIENTS[Math.floor(r() * CLIENTS.length)];
    rq.reward = Math.round((150 + price(f, mid || a) * 2.5 + (rq.min ? 120 : 0) + (rq.max ? 160 : 0)) / 10) * 10;
    rq.id = Math.floor(r() * 1e9).toString(36);
    return rq;
  }
  function fits(rq, fishId, g) { return rq.fish === fishId && (rq.min == null || g > rq.min) && (rq.max == null || g <= rq.max); }

  const api = { PLACES, FISH, RODS, BAITS, TANKS, TANK_COST, rng, pick, weigh, fmtW, fmtMix, fmtWBoth, fight, price, makeRequest, fits };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Fish = api;
})(typeof window !== 'undefined' ? window : globalThis);
