/* 꿈틀 지렁이 — 숫자 미션 (브라우저·Node 공용) */
(function (root) {
  'use strict';
  const range = (a, b, s) => { s = s || 1; const r = []; for (let i = a; i <= b; i += s) r.push(i); return r; };
  const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const nums = (list, test) => list.map(n => ({ label: String(n), ok: !!test(n) }));
  const lab = (ok, bad) => ok.map(l => ({ label: l, ok: true })).concat(bad.map(l => ({ label: l, ok: false })));

  const LEVELS = [
    { id: 'easy', name: '쉬움', grade: '1~2학년' },
    { id: 'normal', name: '보통', grade: '3~4학년' },
    { id: 'hard', name: '어려움', grade: '5~6학년' },
    { id: 'off', name: '미션 없이', grade: '그냥 놀기' }
  ];
  const MISSIONS = {
    easy: [
      { id: 'even', title: '짝수 먹이만 골라 먹어요!', name: '짝수', pool: nums(range(1, 20), n => n % 2 === 0) },
      { id: 'odd', title: '홀수 먹이만 골라 먹어요!', name: '홀수', pool: nums(range(1, 20), n => n % 2 === 1) },
      { id: 'gt10', title: '10보다 큰 수를 먹어요!', name: '10보다 큰 수', pool: nums(range(1, 20), n => n > 10) },
      { id: 'lt8', title: '8보다 작은 수를 먹어요!', name: '8보다 작은 수', pool: nums(range(1, 16), n => n < 8) },
      { id: 'by5', title: '5씩 뛰어 센 수를 먹어요! (5, 10, 15 …)', name: '5씩 뛰어 센 수', pool: nums(range(1, 30), n => n % 5 === 0) },
      { id: 'sum10', title: '더해서 10이 되는 식을 먹어요!', name: '10이 되는 식', pool: lab(['1+9', '2+8', '3+7', '4+6', '5+5', '6+4', '7+3', '8+2'], ['3+6', '4+5', '2+7', '6+5', '8+3', '7+2', '5+4', '9+2', '1+8']) }
    ],
    normal: [
      { id: 'm3', title: '3의 배수를 먹어요!', name: '3의 배수', pool: nums(range(1, 40), n => n % 3 === 0) },
      { id: 'm4', title: '4의 배수를 먹어요!', name: '4의 배수', pool: nums(range(1, 48), n => n % 4 === 0) },
      { id: 'd6', title: '6단 곱셈구구의 답을 먹어요!', name: '6단의 답', pool: nums(range(1, 60), n => n % 6 === 0 && n <= 54) },
      { id: 'd7', title: '7단 곱셈구구의 답을 먹어요!', name: '7단의 답', pool: nums(range(1, 70), n => n % 7 === 0 && n <= 63) },
      { id: 'x24', title: '답이 24인 곱셈식을 먹어요!', name: '답이 24인 식', pool: lab(['3×8', '4×6', '6×4', '8×3'], ['5×5', '3×7', '4×7', '6×5', '2×9', '7×4', '3×9', '5×4']) },
      { id: 'one5', title: '일의 자리 숫자가 5인 수를 먹어요!', name: '일의 자리가 5인 수', pool: nums(range(10, 99), n => n % 10 === 5) },
      { id: 'gt500', title: '500보다 큰 수를 먹어요!', name: '500보다 큰 수', pool: nums([123, 299, 350, 409, 480, 490, 499, 500, 501, 509, 520, 550, 612, 705, 780, 905, 450, 398, 830], n => n > 500) }
    ],
    hard: [
      { id: 'f24', title: '24의 약수를 먹어요!', name: '24의 약수', pool: nums(range(1, 30), n => 24 % n === 0) },
      { id: 'f36', title: '36의 약수를 먹어요!', name: '36의 약수', pool: nums(range(1, 40), n => 36 % n === 0) },
      { id: 'prime', title: '소수를 먹어요! (1과 자기 자신만으로 나누어지는 수)', name: '소수', pool: nums(range(2, 50), isPrime) },
      { id: 'm12', title: '12의 배수를 먹어요!', name: '12의 배수', pool: nums(range(1, 100), n => n % 12 === 0) },
      { id: 'm9', title: '9의 배수를 먹어요!', name: '9의 배수', pool: nums(range(1, 100), n => n % 9 === 0) },
      { id: 'half', title: '1/2과 크기가 같은 분수를 먹어요!', name: '1/2과 같은 분수', pool: lab(['2/4', '3/6', '4/8', '5/10', '6/12', '7/14'], ['1/3', '2/3', '3/4', '2/5', '3/5', '4/6', '3/8', '5/8', '1/4', '4/10']) },
      { id: 'dec', title: '0.5보다 큰 소수를 먹어요!', name: '0.5보다 큰 수', pool: nums([0.1, 0.2, 0.3, 0.35, 0.4, 0.45, 0.48, 0.5, 0.51, 0.55, 0.6, 0.7, 0.75, 0.8, 0.9, 0.09], n => n > 0.5) }
    ]
  };
  /* 받침: 숫자는 읽는 소리로 (2 → 이, 7 → 칠) */
  const DF = { 0: 1, 1: 1, 2: 0, 3: 1, 4: 0, 5: 0, 6: 1, 7: 1, 8: 1, 9: 0 };
  function hasFinal(w) {
    let s = String(w); if (/^\d+\/\d+$/.test(s)) s = s.split('/')[0];   // 2/4 → 「4분의 2」
    const ch = s[s.length - 1];
    if (/\d/.test(ch)) {
      if (ch === '0' && !s.includes('.') && s.length > 1) return true;  // 십·백·천·만
      return !!DF[ch];
    }
    const c = ch.charCodeAt(0); if (c >= 0xAC00 && c <= 0xD7A3) return (c - 0xAC00) % 28 !== 0;
    return false;
  }
  const josa = (w, a, b) => w + (hasFinal(w) ? a : b);
  function pick(m, r) { r = r || Math.random; const ok = r() < .5; let c = m.pool.filter(p => p.ok === ok); if (!c.length) c = m.pool; return c[Math.floor(r() * c.length)]; }
  function say(m, orb) { return orb.ok ? `${josa(orb.label, '은', '는')} ${m.name}!` : `${josa(orb.label, '은', '는')} ${josa(m.name, '이', '가')} 아니에요`; }

  const api = { LEVELS, MISSIONS, pick, say, josa, hasFinal, isPrime };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Snake = api;
})(typeof window !== 'undefined' ? window : globalThis);
