/* 동물 마을 가게 — 규칙과 숫자 (브라우저·Node 공용) */
(function (root) {
  'use strict';

  /* 난이도: 값의 단위, 계산대에 있는 돈, 거스름돈 알려 주기 */
  const DIFF = {
    easy:   { name: '쉬움',   grade: '1~2학년', unit: 500, denoms: [100, 500, 1000, 5000], showChange: true,  patience: 1.5, maxPay: 5000, coupon: 0 },
    normal: { name: '보통',   grade: '3~4학년', unit: 100, denoms: [100, 500, 1000, 5000, 10000], showChange: false, patience: 1.15, maxPay: 10000, coupon: 0 },
    hard:   { name: '어려움', grade: '5~6학년', unit: 10,  denoms: [10, 50, 100, 500, 1000, 5000, 10000], showChange: false, patience: 1, maxPay: 50000, coupon: .3 }
  };

  /* 메뉴: price = [쉬움, 보통, 어려움] */
  const MENU = [
    { id: 'cookie',  name: '쿠키',       price: [500, 600, 650],    kind: 'simple', start: true },
    { id: 'juiceO',  name: '오렌지주스', price: [1000, 1200, 1150], kind: 'juice', color: '#FF9F1C', start: true },
    { id: 'donut',   name: '도넛',       price: [500, 900, 880],    kind: 'simple', cost: 5000 },
    { id: 'juiceG',  name: '포도주스',   price: [1000, 1300, 1270], kind: 'juice', color: '#8B5CF6', cost: 6000 },
    { id: 'ice',     name: '아이스크림', price: [1000, 1000, 950],  kind: 'ice', perScoop: [500, 500, 480], cost: 12000 },
    { id: 'cupcake', name: '컵케이크',   price: [1500, 1700, 1690], kind: 'simple', cost: 18000 },
    { id: 'cake',    name: '케이크',     price: [2000, 2800, 2750], kind: 'simple', cost: 28000 },
    { id: 'pizza',   name: '피자',       price: [2500, 3500, 3420], kind: 'simple', cost: 40000 }
  ];
  const FLAVORS = [
    { id: 'van',   name: '바닐라', color: '#FFF1C9', start: true },
    { id: 'straw', name: '딸기',   color: '#FF9EC4', start: true },
    { id: 'choco', name: '초코',   color: '#8A5536', cost: 7000 },
    { id: 'mint',  name: '민트',   color: '#8EE6C9', cost: 10000 }
  ];
  const DI = { easy: 0, normal: 1, hard: 2 };

  /* 손님: 흔함 1 · 조금 드묾 2 · 드묾 3 · 전설 4 */
  const ANIMALS = [
    { id: 'rabbit',   name: '토끼',     tier: 1, fact: '토끼는 긴 귀로 소리를 잘 듣고, 귀로 몸의 열을 식히기도 해요.' },
    { id: 'bear',     name: '곰',       tier: 1, fact: '곰은 겨울잠을 자는 동안 몸속에 모아 둔 지방으로 버텨요.' },
    { id: 'cat',      name: '고양이',   tier: 1, fact: '고양이 수염은 좁은 틈을 지나갈 수 있는지 가늠하는 데 도움을 줘요.' },
    { id: 'dog',      name: '강아지',   tier: 1, fact: '개는 냄새를 맡는 능력이 사람보다 훨씬 뛰어나요.' },
    { id: 'hamster',  name: '햄스터',   tier: 1, fact: '햄스터는 볼주머니에 먹이를 가득 넣어서 옮겨요.' },
    { id: 'duck',     name: '오리',     tier: 1, fact: '오리 깃털에는 기름 성분이 있어서 물에 잘 젖지 않아요.' },
    { id: 'pig',      name: '돼지',     tier: 1, fact: '돼지는 땀을 잘 흘리지 못해서 진흙에 뒹굴며 몸을 식혀요.' },
    { id: 'frog',     name: '개구리',   tier: 1, fact: '개구리는 올챙이 때 꼬리로 헤엄치다가 자라면서 다리가 생겨요.' },
    { id: 'squirrel', name: '다람쥐',   tier: 2, fact: '다람쥐는 도토리를 땅에 묻어 두었다가 나중에 꺼내 먹어요.' },
    { id: 'fox',      name: '여우',     tier: 2, fact: '여우는 추울 때 복슬복슬한 꼬리로 몸을 감싸요.' },
    { id: 'penguin',  name: '펭귄',     tier: 2, fact: '펭귄은 날지 못하지만 날개를 지느러미처럼 써서 헤엄을 잘 쳐요.' },
    { id: 'sheep',    name: '양',       tier: 2, fact: '양털은 해마다 깎아 주고, 깎은 털로 옷이나 이불을 만들어요.' },
    { id: 'koala',    name: '코알라',   tier: 2, fact: '코알라는 유칼립투스 잎을 먹고, 하루의 대부분을 잠으로 보내요.' },
    { id: 'tiger',    name: '호랑이',   tier: 3, fact: '호랑이 줄무늬는 사람의 지문처럼 저마다 모양이 달라요.' },
    { id: 'panda',    name: '판다',     tier: 3, fact: '판다는 하루의 대부분을 대나무를 먹으며 보내요.' },
    { id: 'elephant', name: '코끼리',   tier: 3, fact: '코끼리는 코로 물을 빨아들인 다음 입에 넣어 마셔요.' },
    { id: 'giraffe',  name: '기린',     tier: 3, fact: '기린은 목이 아주 길지만 목뼈 수는 사람처럼 7개예요.' },
    { id: 'lion',     name: '사자',     tier: 3, fact: '사자는 무리를 지어 살고, 다 자란 수컷에게는 멋진 갈기가 있어요.' },
    { id: 'unicorn',  name: '유니콘',   tier: 4, fact: '유니콘은 옛이야기 속에 나오는 상상의 동물이에요.' },
    { id: 'dino',     name: '아기 공룡', tier: 4, fact: '공룡 화석을 연구하면 아주 먼 옛날 지구에 살던 생물을 알 수 있어요.' }
  ];

  /* 가게 업그레이드 */
  const TOOLS = [
    { id: 'fastjuice', name: '빠른 주스 기계', emoji: '⚡', cost: 8000,  desc: '주스가 1.5배 빨리 차고, 알맞은 칸이 넓어져요' },
    { id: 'chair',     name: '푹신한 의자',    emoji: '🛋️', cost: 10000, desc: '손님이 20% 더 오래 기다려 줘요' },
    { id: 'flyer',     name: '동네 전단지',    emoji: '📰', cost: 12000, desc: '손님이 더 자주 와요' },
    { id: 'music',     name: '음악 상자',      emoji: '🎶', cost: 15000, desc: '손님이 15% 더 오래 기다려 줘요' },
    { id: 'bell',      name: '황금 종',        emoji: '🔔', cost: 25000, desc: '팁이 20% 늘어나요' }
  ];
  const DECOR = [
    { id: 'plant',  name: '화분',       emoji: '🪴', cost: 3000,  pop: 1 },
    { id: 'lights', name: '알록달록 전구', emoji: '💡', cost: 6000,  pop: 1 },
    { id: 'paper',  name: '딸기 벽지',   emoji: '🍓', cost: 9000,  pop: 2 },
    { id: 'frame',  name: '그림 액자',   emoji: '🖼️', cost: 12000, pop: 2 },
    { id: 'fish',   name: '어항',       emoji: '🐠', cost: 16000, pop: 2 },
    { id: 'neon',   name: '반짝 간판',   emoji: '✨', cost: 24000, pop: 3 },
    { id: 'piano',  name: '작은 피아노', emoji: '🎹', cost: 35000, pop: 3 }
  ];

  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)];

  function itemPrice(it, diff) {
    const m = MENU.find(x => x.id === it.t), d = DI[diff];
    if (m.kind === 'ice') return m.price[d] + m.perScoop[d] * it.scoops.length;
    return m.price[d];
  }
  function orderTotal(order, diff) { return order.items.reduce((a, it) => a + itemPrice(it, diff), 0); }
  const sameItem = (a, b) => a.t === b.t && (a.t !== 'ice' || a.scoops.join() === b.scoops.join());
  function itemKey(it) { return it.t === 'ice' ? 'ice:' + it.scoops.join('-') : it.t; }
  function matches(order, tray) {
    if (order.items.length !== tray.length) return false;
    const a = order.items.map(itemKey).sort(), b = tray.map(itemKey).sort();
    return a.every((k, i) => k === b[i]);
  }

  /* 주문 만들기: 날이 갈수록 조금씩 많아져요 */
  function makeOrder(r, day, menu, flavors, diff) {
    const maxItems = day <= 1 ? 1 : day <= 3 ? 2 : day <= 6 ? 3 : 4;
    const n = 1 + Math.floor(Math.pow(r(), 1.6) * maxItems);
    const items = [];
    for (let i = 0; i < n; i++) {
      const mid = pick(r, menu), m = MENU.find(x => x.id === mid);
      if (m.kind === 'ice') {
        const sc = 1 + Math.floor(r() * Math.min(3, 1 + Math.floor(day / 3)));
        const scoops = []; for (let k = 0; k < sc; k++) scoops.push(pick(r, flavors));
        items.push({ t: 'ice', scoops });
      } else items.push({ t: m.id });
    }
    const order = { items };
    order.sub = orderTotal(order, diff);
    order.coupon = DIFF[diff].coupon && order.sub >= 1000 && r() < DIFF[diff].coupon ? pick(r, [100, 200, 300, 500]) : 0;
    order.total = order.sub - order.coupon;
    return order;
  }

  /* 손님이 내는 돈: 실제로 있을 법한 조합으로 */
  function payment(total, diff, r) {
    const D = DIFF[diff], up = u => Math.ceil(total / u) * u;
    if (r() < .12) return { amount: total, exact: true };
    const c = [];
    [1000, 5000, 10000, 50000].forEach(u => { const v = up(u); if (v > total && v <= D.maxPay && (u < 50000 || total >= 8000)) c.push(v); });
    if (diff === 'easy') { const v = up(500); if (v > total && v - total <= 400) c.push(v); }
    // 어려움: 잔돈을 보태서 거스름돈을 깔끔하게 받으려는 손님
    if (diff === 'hard' && total % 1000 && r() < .25) { const v = up(5000) + total % 1000; if (v > total) return { amount: v, exact: false, trick: true }; }
    const uniq = [...new Set(c)].filter(v => diff !== 'easy' || v - total <= 4500);
    const list = uniq.length ? uniq : [up(1000) > total ? up(1000) : total + 1000];
    // 가까운 돈을 더 자주 내요
    const wts = list.map((v, i) => 1 / (1 + i * .8)); let k = r() * wts.reduce((a, b) => a + b, 0);
    for (let i = 0; i < list.length; i++) { k -= wts[i]; if (k <= 0) return { amount: list[i], exact: false }; }
    return { amount: list[0], exact: false };
  }
  /* 받은 돈을 지폐·동전으로 나누기 (보여 주기용) */
  function breakdown(amount, denoms) {
    const out = []; let left = amount;
    const ds = [50000, 10000, 5000, 1000, 500, 100, 50, 10].filter(d => d <= amount);
    for (const d of ds) { while (left >= d) { out.push(d); left -= d; } }
    return out;
  }

  /* 오늘 목표 (난이도와 날에 따라) */
  function dayGoal(day, diff) { const base = { easy: 8000, normal: 10000, hard: 11000 }[diff], step = { easy: 3000, normal: 4000, hard: 4000 }[diff]; return Math.round((base + (day - 1) * step) / 1000) * 1000; }
  const DAY_LEN = 100;
  const isFestival = day => day % 5 === 0;

  function pickAnimal(r, pop) {
    const w = { 1: 64, 2: 24 + pop * 1.2, 3: 9 + pop * 1.1, 4: 1.2 + pop * .45 };
    const tot = ANIMALS.reduce((a, x) => a + w[x.tier] / ANIMALS.filter(y => y.tier === x.tier).length, 0);
    let k = r() * tot;
    for (const x of ANIMALS) { k -= w[x.tier] / ANIMALS.filter(y => y.tier === x.tier).length; if (k <= 0) return x; }
    return ANIMALS[0];
  }

  function tipFor(price, ratio, perfect, diff, combo, bell, tier) {
    const u = DIFF[diff].unit >= 100 ? 100 : 10;
    let t = price * (.08 + .22 * ratio) * (1 + Math.min(combo, 5) * .1) * (bell ? 1.2 : 1) * (tier === 4 ? 3 : tier === 3 ? 1.5 : 1);
    if (perfect) t += 200;
    return Math.max(u, Math.round(t / u) * u);
  }

  const api = { DIFF, MENU, FLAVORS, ANIMALS, TOOLS, DECOR, rng, itemPrice, orderTotal, matches, sameItem, itemKey, makeOrder, payment, breakdown, dayGoal, DAY_LEN, isFestival, pickAnimal, tipFor, DI };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Shop = api;
})(typeof window !== 'undefined' ? window : globalThis);
