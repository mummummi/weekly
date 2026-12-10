/* 통통 골인! — 물리·스테이지 (브라우저·Node 공용) */
(function (root) {
  'use strict';
  const W = 960, H = 600, DT = 1 / 120, G = 980;

  /* ── 공: 성질이 서로 달라요 ── */
  const BALLS = [
    { id: 'tang',    name: '탱탱볼',   r: 14, rest: .80, g: 1,    drag: 0,   speed: 1,    need: 0,  color: '#FF5FA2', desc: '잘 튀고 다루기 쉬운 기본 공' },
    { id: 'soccer',  name: '축구공',   r: 15, rest: .66, g: 1,    drag: 0,   speed: 1.04, need: 5,  color: '#FFFFFF', desc: '덜 튀지만 멀리 날아가요' },
    { id: 'basket',  name: '농구공',   r: 16, rest: .84, g: 1,    drag: 0,   speed: 1,    need: 10, color: '#F0812F', desc: '크고 통통 잘 튀어요' },
    { id: 'tennis',  name: '테니스공', r: 11, rest: .76, g: .95,  drag: 0,   speed: 1.08, need: 16, color: '#D7F542', desc: '작고 빨라서 좁은 틈도 쏙' },
    { id: 'beach',   name: '비치볼',   r: 18, rest: .72, g: .55,  drag: .55, speed: .9,   need: 22, color: '#5AC8FA', desc: '둥실둥실 천천히 떨어져요' },
    { id: 'bowling', name: '볼링공',   r: 15, rest: .30, g: 1.15, drag: 0,   speed: 1.06, need: 30, color: '#3B3F8F', desc: '무거워서 상자를 뚫고 지나가요', smash: true },
    { id: 'rainbow', name: '무지개공', r: 14, rest: .90, g: 1,    drag: 0,   speed: 1,    need: 42, color: '#B78CFF', desc: '제일 잘 튀고 무지개 꼬리가 생겨요' },
    { id: 'gold',    name: '황금 공',  r: 14, rest: .86, g: .9,   drag: 0,   speed: 1.02, need: 60, color: '#FFC531', desc: '별을 거의 다 모은 사람만 가질 수 있어요' },
    { id: 'doctor',  name: '박사 공',  r: 14, rest: .82, g: 1,    drag: 0,   speed: 1,    badge: 5, color: '#7ED957', desc: '조준선이 두 번 튈 때까지 길게 보여요', longAim: true }
  ];
  /* 공 이야기 (도감) */
  const BALL_FACTS = {
    tang: '탱탱볼은 고무로 만들어서 늘어났다 돌아가려는 성질(탄성)이 커요.',
    soccer: '경기용 축구공(5호)의 둘레는 68~70 cm예요.',
    basket: '경기용 농구공(7호)의 둘레는 약 75 cm예요.',
    tennis: '테니스공 겉의 보송보송한 털은 공기 저항을 만들어 공이 너무 빨라지지 않게 해요.',
    beach: '비치볼은 속이 공기로 차 있어 아주 가벼워서 바람에 잘 날려요.',
    bowling: '가장 무거운 볼링공은 약 7.26 kg(16파운드)이에요.',
    rainbow: '햇빛을 프리즘에 통과시키면 여러 가지 색으로 나뉘어요. 무지개도 같은 원리예요.',
    gold: '금은 녹이 잘 슬지 않아서 아주 오래전부터 귀하게 쓰였어요.',
    doctor: '물음표 풍선 퀴즈를 맞혀서 모은 박사 배지로 받는 공이에요.'
  };

  const WORLDS = [
    { id: 'field', name: '운동장', emoji: '🌳', sky: ['#8ED8FF', '#DFF6FF'] },
    { id: 'gym',   name: '체육관', emoji: '🏀', sky: ['#FFE3B3', '#FFF4DE'] },
    { id: 'space', name: '우주 경기장', emoji: '🪐', sky: ['#120B3A', '#3B1E70'] }
  ];

  /* ── 스테이지 ──
     cannon: 대포 자리와 쏠 수 있는 각도(도, 위쪽이 -90)
     goal: 골대 링 (x, y 가운데, w 너비, board 백보드 'L'|'R', dir 1=위에서 아래로 넣기, -1=아래에서 위로)
     walls: [x1,y1,x2,y2,(두께)]  boxes: [x,y,w,h] (막힌 벽 상자)
     bumpers: [x,y,r]  tramps: [x1,y1,x2,y2]  spinners: [cx,cy,길이,초당 회전(라디안)]
     movers: [x1,y1,x2,y2, dx,dy, 주기초]  crates: [x,y,w,h]  portals: [ax,ay,bx,by]
     winds: [x,y,w,h, ax,ay]  gzones: [x,y,w,h, 중력배수]  holes: [x,y,끌어당기는 반지름, 세기]
     floor: false 이면 바닥이 없어 떨어지면 공을 잃어요 */
  const LEVELS = [
    /* ───────── 운동장 ───────── */
    { id: '1-1', w: 0, name: '첫 슛!', balls: 3, cannon: { x: 120, y: 520 },
      goal: { x: 720, y: 330, w: 92, board: 'R' }, stars: [[330, 300], [490, 250], [640, 280]],
      walls: [], fact: '던진 공이 휘어지며 떨어지는 건 지구가 끌어당기는 힘(중력) 때문이에요.', tip: '화면을 끌어당겼다 놓으면 대포가 쏴요. 멀리 당길수록 세게!' },
    { id: '1-2', w: 0, name: '담장 넘기', balls: 3, cannon: { x: 110, y: 520 },
      goal: { x: 800, y: 440, w: 92, board: 'R' }, stars: [[300, 330], [480, 190], [660, 300]],
      boxes: [[455, 380, 50, 210]], fact: '세게 쏠수록 공이 빨라져서 더 멀리, 더 높이 날아가요.', quiz: [[480, 300]], tip: '담장 위로 높이 넘겨 봐요.' },
    { id: '1-3', w: 0, name: '통통 트램펄린', balls: 3, cannon: { x: 110, y: 520 },
      goal: { x: 800, y: 200, w: 92, board: 'R' }, stars: [[330, 470], [560, 360], [700, 140]],
      boxes: [[740, 215, 220, 375]], tramps: [[500, 560, 620, 560]], fact: '트램펄린은 늘어났다가 원래대로 돌아가려는 성질(탄성)로 공을 튕겨 줘요.', tip: '초록 트램펄린은 공을 높이 튕겨 줘요.' },
    { id: '1-4', w: 0, name: '벽 맞고 쏙', balls: 3, cannon: { x: 110, y: 520 },
      goal: { x: 840, y: 430, w: 92 }, stars: [[420, 380], [930, 260], [700, 520]],
      boxes: [[600, 150, 360, 40]], walls: [[600, 190, 600, 330, 10]], fact: '공이 벽에 비스듬히 부딪히면 들어온 각도와 비슷한 각도로 튕겨 나가요.', tip: '오른쪽 벽에 맞혀서 떨어뜨려요. 뱅크슛!' },
    { id: '1-5', w: 0, name: '뿅뿅 범퍼', balls: 3, cannon: { x: 110, y: 520 },
      goal: { x: 830, y: 260, w: 92, board: 'R' }, stars: [[380, 200], [560, 420], [700, 160]],
      bumpers: [[420, 330, 30], [600, 250, 30], [560, 480, 26]], boxes: [[780, 275, 180, 315]], fact: '범퍼처럼 단단하고 탄성이 큰 물체에 부딪히면 공이 더 힘차게 튀어요.', quiz: [[500, 150]], tip: '동그란 범퍼에 맞으면 뿅! 튕겨 나가요.' },
    { id: '1-6', w: 0, name: '계단 오르기', balls: 3, cannon: { x: 100, y: 520 },
      goal: { x: 860, y: 170, w: 88, board: 'R' }, stars: [[420, 380], [620, 280], [760, 120]],
      boxes: [[330, 470, 180, 120], [510, 370, 180, 220], [690, 270, 270, 320]], tramps: [[200, 560, 300, 560]], fact: '공이 튈 때마다 덜 튀는 건, 부딪힐 때 에너지가 소리와 열로 조금씩 빠져나가기 때문이에요.', tip: '계단 위로 통통 튕겨 올라가요.' },
    { id: '1-7', w: 0, name: '좁은 문', balls: 3, cannon: { x: 110, y: 520 },
      goal: { x: 830, y: 470, w: 92, board: 'R' }, stars: [[520, 290], [300, 220], [680, 420]],
      boxes: [[500, 0, 40, 240], [500, 340, 40, 250]], bumpers: [[300, 120, 26]], fact: '움직이는 물체는 가던 방향으로 계속 가려고 해요. 이것을 관성이라고 해요.', quiz: [[300, 420]], tip: '벽 사이 틈으로 쏙 통과시켜요.' },
    { id: '1-8', w: 0, name: '운동장 대장', balls: 4, cannon: { x: 100, y: 520 },
      goal: { x: 470, y: 250, w: 88 }, stars: [[870, 160], [640, 420], [300, 160]],
      boxes: [[380, 265, 180, 30], [380, 265, 30, 120], [530, 265, 30, 120]], tramps: [[740, 560, 860, 560]],
      bumpers: [[870, 330, 28]], walls: [[930, 100, 960, 0, 10]], fact: '속력은 이동한 거리를 걸린 시간으로 나누어 구해요.', tip: '트램펄린과 범퍼를 이어서 써 봐요.' },

    /* ───────── 체육관 ───────── */
    { id: '2-1', w: 1, name: '빙글빙글 바람개비', balls: 3, cannon: { x: 110, y: 520 },
      goal: { x: 800, y: 330, w: 90, board: 'R' }, stars: [[380, 250], [560, 190], [560, 430]],
      spinners: [[560, 320, 190, 1.6]], fact: '돌아가는 바람개비에 맞으면 날개가 움직이는 쪽으로 공이 밀려나요.', tip: '바람개비가 돌아가는 틈을 노려요.' },
    { id: '2-2', w: 1, name: '움직이는 발판', balls: 3, cannon: { x: 110, y: 520 },
      goal: { x: 830, y: 210, w: 90, board: 'R' }, stars: [[480, 230], [620, 130], [380, 450]],
      boxes: [[780, 225, 180, 365]], movers: [[380, 400, 560, 400, 0, -150, 3.2]], fact: '발판이 올라가는 순간에 맞으면 발판의 힘까지 더해져서 공이 더 높이 튀어요.', quiz: [[700, 330]], tip: '오르내리는 발판에 튕겨서 올려요.' },
    { id: '2-3', w: 1, name: '와장창 상자', balls: 4, cannon: { x: 110, y: 520 },
      goal: { x: 840, y: 470, w: 90, board: 'R' }, stars: [[600, 330], [720, 240], [450, 210]],
      crates: [[560, 360, 60, 60], [560, 420, 60, 60], [560, 480, 60, 60], [560, 540, 60, 50], [500, 480, 60, 60], [500, 540, 60, 50]],
      boxes: [[540, 120, 20, 240]], fact: '무거운 물체일수록 움직이게 하기도, 멈추게 하기도 어려워요.', tip: '상자는 맞히면 와장창 부서져요. 길을 만들어 봐요.' },
    { id: '2-4', w: 1, name: '두 개의 바람개비', balls: 3, cannon: { x: 110, y: 520 },
      goal: { x: 840, y: 280, w: 88, board: 'R' }, stars: [[420, 330], [640, 220], [640, 460]],
      spinners: [[420, 420, 160, -1.8], [640, 340, 170, 1.4]], boxes: [[790, 295, 170, 295]], fact: '농구공은 안에 공기가 꽉 차 있어서 잘 튀어요. 바람이 빠지면 잘 안 튀어요.', tip: '두 바람개비 사이 길을 찾아요.' },
    { id: '2-5', w: 1, name: '엘리베이터', balls: 3, cannon: { x: 110, y: 520 },
      goal: { x: 500, y: 150, w: 88 }, stars: [[300, 300], [740, 240], [500, 380]],
      boxes: [[420, 165, 160, 26], [700, 0, 40, 330]], movers: [[760, 520, 900, 520, 0, -260, 4]],
      tramps: [[260, 560, 360, 560]], walls: [[420, 165, 420, 110, 8], [580, 165, 580, 110, 8]], fact: '시간이 지나면서 위치가 바뀌면 물체가 운동한다고 해요.', quiz: [[620, 420]], tip: '엘리베이터 발판을 타고 오는 공을 골대로!' },
    { id: '2-6', w: 1, name: '상자 탑', balls: 4, cannon: { x: 110, y: 520 },
      goal: { x: 860, y: 260, w: 88, board: 'R' }, stars: [[500, 200], [660, 150], [660, 360]],
      crates: [[620, 470, 70, 60], [620, 530, 70, 60], [690, 470, 70, 60], [690, 530, 70, 60], [655, 410, 70, 60], [655, 350, 70, 60]],
      boxes: [[810, 275, 150, 315]], spinners: [[420, 300, 150, 2.2]], fact: '볼링공은 무거워서 부딪혀도 잘 멈추지 않아요.', tip: '상자 탑을 무너뜨릴까, 넘길까?' },
    { id: '2-7', w: 1, name: '농구 코트', balls: 3, cannon: { x: 120, y: 520 },
      goal: { x: 820, y: 240, w: 84, board: 'R' }, stars: [[300, 210], [540, 120], [700, 400]],
      bumpers: [[460, 360, 28], [640, 470, 28]], movers: [[560, 300, 680, 300, 120, 0, 3]], fact: '경기용 농구 골대 링의 높이는 3 m 5 cm예요.', quiz: [[380, 300]], tip: '움직이는 가로 발판도 이용해요.' },
    { id: '2-8', w: 1, name: '체육관 대장', balls: 5, cannon: { x: 100, y: 520 },
      goal: { x: 850, y: 170, w: 88, board: 'R' }, stars: [[400, 200], [620, 330], [720, 110]],
      boxes: [[790, 185, 170, 405]], crates: [[560, 440, 60, 60], [620, 440, 60, 60]], tramps: [[560, 560, 680, 560]],
      spinners: [[400, 330, 160, -1.6]], fact: '운동화 바닥의 울퉁불퉁한 무늬는 마찰력을 크게 해서 미끄러지지 않게 해 줘요.', tip: '상자를 치우고 트램펄린으로 높이! 바람개비도 조심.' },

    /* ───────── 우주 경기장 ───────── */
    { id: '3-1', w: 2, name: '둥실 우주', balls: 3, floor: false, cannon: { x: 120, y: 470 },
      goal: { x: 780, y: 360, w: 92, board: 'R' }, stars: [[360, 200], [560, 120], [700, 230]],
      boxes: [[60, 506, 120, 22], [700, 375, 180, 22]], gzones: [[0, 0, 960, 600, .5]], fact: '달의 중력은 지구의 약 6분의 1이라서, 달에서는 훨씬 높이 뛸 수 있어요.', tip: '우주는 중력이 약해서 둥실둥실 날아가요. 떨어지면 끝!' },
    { id: '3-2', w: 2, name: '순간이동', balls: 3, floor: false, cannon: { x: 120, y: 470 },
      goal: { x: 820, y: 470, w: 92, board: 'R' }, stars: [[300, 250], [620, 180], [820, 330]],
      boxes: [[60, 506, 120, 22], [740, 485, 180, 22], [460, 0, 40, 600]], portals: [[400, 300, 620, 300]],
      gzones: [[0, 0, 960, 600, .6]], fact: '빛은 1초에 약 30만 km를 가요. 지구를 일곱 바퀴 반 도는 거리예요.', quiz: [[250, 380]], tip: '보라 포털로 들어가면 반대편 포털로 나와요.' },
    { id: '3-3', w: 2, name: '우주 바람', balls: 3, floor: false, cannon: { x: 120, y: 470 },
      goal: { x: 820, y: 220, w: 90, board: 'R' }, stars: [[420, 420], [560, 260], [700, 140]],
      boxes: [[60, 506, 120, 22], [760, 235, 160, 22]], winds: [[420, 220, 200, 380, 0, -900]], gzones: [[0, 0, 960, 600, .6]], fact: '우주에는 공기가 없어서 소리가 전해지지 않아요.', tip: '파란 바람 기둥은 공을 위로 밀어 올려요.' },
    { id: '3-4', w: 2, name: '거꾸로 골대', balls: 4, floor: false, cannon: { x: 120, y: 470 },
      goal: { x: 700, y: 150, w: 92, dir: -1 }, stars: [[380, 300], [600, 260], [820, 300]],
      boxes: [[60, 506, 120, 22], [640, 100, 120, 22]], gzones: [[520, 120, 360, 330, -.7], [0, 0, 520, 600, .6], [880, 0, 80, 600, .6]],
      fact: '지구에서는 어디에서나 물체가 지구 중심 쪽으로 떨어져요.', tip: '분홍 구역에서는 중력이 거꾸로! 골대에 아래에서 위로 넣어요.' },
    { id: '3-5', w: 2, name: '범퍼 은하', balls: 3, floor: false, cannon: { x: 120, y: 470 },
      goal: { x: 820, y: 420, w: 92, board: 'R' }, stars: [[420, 200], [620, 360], [520, 520]],
      boxes: [[60, 506, 120, 22], [740, 435, 180, 22]], bumpers: [[400, 330, 32], [560, 220, 26], [620, 470, 30], [720, 300, 24]],
      gzones: [[0, 0, 960, 600, .6]], fact: '별자리는 밝은 별들을 이어서 동물이나 사람 모양으로 이름 붙인 거예요.', quiz: [[480, 400]], tip: '범퍼 별자리를 통통 지나가요.' },
    { id: '3-6', w: 2, name: '블랙홀 조심', balls: 4, floor: false, cannon: { x: 120, y: 470 },
      goal: { x: 820, y: 420, w: 92, board: 'R' }, stars: [[380, 160], [480, 450], [640, 220]],
      boxes: [[60, 506, 120, 22], [740, 435, 180, 22]], holes: [[500, 300, 200, 2400000]], gzones: [[0, 0, 960, 600, .55]],
      fact: '블랙홀은 중력이 너무 강해서 빛조차 빠져나오지 못해요.', tip: '블랙홀은 공을 끌어당겨요. 너무 가까이 가면 쏙!' },
    { id: '3-7', w: 2, name: '포털 미로', balls: 4, floor: false, cannon: { x: 120, y: 470 },
      goal: { x: 170, y: 190, w: 90, board: 'L' }, stars: [[430, 380], [700, 200], [215, 105]],
      boxes: [[60, 506, 120, 22], [300, 0, 30, 380], [100, 205, 140, 22]], portals: [[460, 520, 180, 60]],
      gzones: [[0, 0, 960, 600, .6]], fact: '태양계에서 가장 큰 행성은 목성이에요.', quiz: [[600, 300]], tip: '아래 포털로 넣으면 골대 위로 나와요!' },
    { id: '3-8', w: 2, name: '우주 대장', balls: 5, floor: false, cannon: { x: 120, y: 470 },
      goal: { x: 480, y: 120, w: 88 }, stars: [[300, 260], [700, 420], [820, 160]],
      boxes: [[60, 506, 120, 22], [420, 135, 120, 22]], bumpers: [[480, 330, 34]], spinners: [[700, 260, 170, 1.3]],
      holes: [[300, 430, 150, 1400000]], portals: [[880, 520, 860, 60]], gzones: [[0, 0, 960, 600, .55]], fact: '지구는 하루에 한 바퀴 스스로 돌고(자전), 1년에 태양을 한 바퀴 돌아요(공전).', tip: '지금까지 배운 걸 다 써 봐요!' }
  ];

  /* ── 세계 만들기 ── */
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  function boxSegs(x, y, w, h, t) {
    return [[x, y, x + w, y], [x + w, y, x + w, y + h], [x + w, y + h, x, y + h], [x, y + h, x, y]].map(s => ({ ax: s[0], ay: s[1], bx: s[2], by: s[3], t: t || 0, kind: 'wall', bounce: 1 }));
  }
  function build(level, ballType, phase) {
    const L = level, B = BALLS.find(b => b.id === ballType) || BALLS[0];
    const w = {
      L, B, t: phase || 0, ball: null, shotT: 0, slow: 0,
      statics: [], bumpers: [], crates: [], stars: [], spinners: [], movers: [], portals: [], winds: [], gzones: [], holes: [],
      goal: Object.assign({ dir: 1, board: null }, L.goal), cooldown: 0, bounces: 0, scored: false
    };
    if (L.floor !== false) w.statics.push({ ax: -100, ay: 600, bx: 1060, by: 600, t: 10, kind: 'floor', bounce: 1 });
    w.statics.push({ ax: -10, ay: -400, bx: -10, by: 700, t: 10, kind: 'side', bounce: 1 }, { ax: 970, ay: -400, bx: 970, by: 700, t: 10, kind: 'side', bounce: 1 });
    (L.walls || []).forEach(s => w.statics.push({ ax: s[0], ay: s[1], bx: s[2], by: s[3], t: s[4] == null ? 6 : s[4], kind: 'wall', bounce: 1 }));
    (L.boxes || []).forEach(b => { const segs = boxSegs(b[0], b[1], b[2], b[3], 0); segs.forEach(s => s.box = b); w.statics.push(...segs); });
    (L.tramps || []).forEach(s => w.statics.push({ ax: s[0], ay: s[1], bx: s[2], by: s[3], t: 7, kind: 'tramp', bounce: 1.25, minOut: 760 }));
    (L.bumpers || []).forEach(b => w.bumpers.push({ x: b[0], y: b[1], r: b[2], hit: -9 }));
    (L.crates || []).forEach(c => w.crates.push({ x: c[0], y: c[1], w: c[2], h: c[3], alive: true }));
    (L.stars || []).forEach(s => w.stars.push({ x: s[0], y: s[1], got: false }));
    w.quiz = (L.quiz || []).map(q => ({ x: q[0], y: q[1], got: false }));
    (L.spinners || []).forEach(s => w.spinners.push({ cx: s[0], cy: s[1], len: s[2], speed: s[3], t: 7 }));
    (L.movers || []).forEach(m => w.movers.push({ x1: m[0], y1: m[1], x2: m[2], y2: m[3], dx: m[4], dy: m[5], period: m[6], t: 7 }));
    (L.portals || []).forEach(p => w.portals.push({ ax: p[0], ay: p[1], bx: p[2], by: p[3] }));
    (L.winds || []).forEach(z => w.winds.push({ x: z[0], y: z[1], w: z[2], h: z[3], ax: z[4], ay: z[5] }));
    (L.gzones || []).forEach(z => w.gzones.push({ x: z[0], y: z[1], w: z[2], h: z[3], g: z[4] }));
    (L.holes || []).forEach(h => w.holes.push({ x: h[0], y: h[1], R: h[2], k: h[3], core: 22 }));
    const g = w.goal;
    w.rim = [{ x: g.x - g.w / 2, y: g.y, r: 5 }, { x: g.x + g.w / 2, y: g.y, r: 5 }];
    if (g.board === 'R') w.statics.push({ ax: g.x + g.w / 2 + 10, ay: g.y - 78, bx: g.x + g.w / 2 + 10, by: g.y + 14, t: 5, kind: 'board', bounce: .85 });
    if (g.board === 'L') w.statics.push({ ax: g.x - g.w / 2 - 10, ay: g.y - 78, bx: g.x - g.w / 2 - 10, by: g.y + 14, t: 5, kind: 'board', bounce: .85 });
    return w;
  }

  /* 시간에 따라 움직이는 것들의 지금 모양 */
  function spinnerSeg(s, t) {
    const a = s.speed * t, hx = Math.cos(a) * s.len / 2, hy = Math.sin(a) * s.len / 2;
    return { ax: s.cx - hx, ay: s.cy - hy, bx: s.cx + hx, by: s.cy + hy, t: s.t, kind: 'spin', bounce: 1, sp: s };
  }
  function moverSeg(m, t) {
    const k = Math.sin(2 * Math.PI * t / m.period), v = Math.cos(2 * Math.PI * t / m.period) * 2 * Math.PI / m.period;
    return { ax: m.x1 + m.dx * k, ay: m.y1 + m.dy * k, bx: m.x2 + m.dx * k, by: m.y2 + m.dy * k, t: m.t, kind: 'mover', bounce: 1, vx: m.dx * v, vy: m.dy * v };
  }
  function segsAt(w, t) {
    return w.statics.concat(w.spinners.map(s => spinnerSeg(s, t)), w.movers.map(m => moverSeg(m, t)));
  }

  function launchVel(B, angleDeg, power) {
    const a = angleDeg * Math.PI / 180, sp = (320 + 1080 * clamp(power, 0, 1)) * B.speed;
    return { vx: Math.cos(a) * sp, vy: Math.sin(a) * sp };
  }
  const MUZZLE = 46;
  function shoot(w, angleDeg, power) {
    const c = w.L.cannon, a = angleDeg * Math.PI / 180, v = launchVel(w.B, angleDeg, power);
    w.ball = { x: c.x + Math.cos(a) * MUZZLE, y: c.y + Math.sin(a) * MUZZLE, vx: v.vx, vy: v.vy, r: w.B.r, rest: w.B.rest, alive: true, squash: 0, nx: 0, ny: -1 };
    w.shotT = 0; w.slow = 0; w.bounces = 0; w.cooldown = 0;
  }

  function hitSeg(b, s, ev, w) {
    const abx = s.bx - s.ax, aby = s.by - s.ay, l2 = abx * abx + aby * aby || 1;
    const u = clamp(((b.x - s.ax) * abx + (b.y - s.ay) * aby) / l2, 0, 1);
    const px = s.ax + abx * u, py = s.ay + aby * u;
    const dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy), min = b.r + s.t;
    if (d >= min || d < 1e-6) return;
    const nx = dx / d, ny = dy / d;
    b.x = px + nx * min; b.y = py + ny * min;
    if (s.kind === 'floor' || (ny < -.9 && s.kind === 'wall')) w.ground = w.t;
    let svx = s.vx || 0, svy = s.vy || 0;
    if (s.sp) { const om = s.sp.speed; svx = -om * (py - s.sp.cy); svy = om * (px - s.sp.cx); }
    const rvx = b.vx - svx, rvy = b.vy - svy, vn = rvx * nx + rvy * ny;
    if (vn >= 0) return;
    const tx = -ny, ty = nx, vt = rvx * tx + rvy * ty;
    let out = Math.min(1.35, b.rest * s.bounce) * -vn;
    if (s.minOut) out = Math.max(out, s.minOut);
    if (-vn < 45 && !s.minOut) out = 0;                     // 살짝 닿은 건 튕기지 않고 굴러가요
    const fr = s.kind === 'floor' ? (-vn < 45 ? .975 : .9) : .99;
    b.vx = svx + nx * out + tx * vt * fr; b.vy = svy + ny * out + ty * vt * fr;
    b.squash = Math.min(1, -vn / 900); b.nx = nx; b.ny = ny;
    if (-vn > 90) { ev.push({ type: 'bounce', kind: s.kind, x: px, y: py, speed: -vn, ref: s, nx, ny }); if (s.kind !== 'floor') w.bounces++; }
  }
  function hitCircle(b, c, ev, kind, w) {
    const dx = b.x - c.x, dy = b.y - c.y, d = Math.hypot(dx, dy), min = b.r + c.r;
    if (d >= min || d < 1e-6) return false;
    const nx = dx / d, ny = dy / d; b.x = c.x + nx * min; b.y = c.y + ny * min;
    const vn = b.vx * nx + b.vy * ny; if (vn >= 0) return false;
    const out = kind === 'bumper' ? Math.max(-vn * 1.05, 640) : -vn * b.rest * .6;
    b.vx += nx * (out - vn); b.vy += ny * (out - vn);
    b.squash = Math.min(1, -vn / 800); b.nx = nx; b.ny = ny;
    if (kind === 'bumper') { c.hit = w.t; w.bounces++; }
    ev.push({ type: 'bounce', kind, x: c.x + nx * c.r, y: c.y + ny * c.r, speed: -vn });
    return true;
  }
  function hitCrate(b, c, ev, w) {
    const px = clamp(b.x, c.x, c.x + c.w), py = clamp(b.y, c.y, c.y + c.h);
    let dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy);
    if (d >= b.r) return;
    c.alive = false;
    ev.push({ type: 'crate', x: c.x + c.w / 2, y: c.y + c.h / 2, w: c.w, h: c.h });
    if (w.B.smash) { b.vx *= .88; b.vy *= .88; return; }
    if (d < 1e-6) { dx = 0; dy = -1; d = 1; }
    const nx = dx / d, ny = dy / d, vn = b.vx * nx + b.vy * ny;
    if (vn < 0) { const out = -vn * b.rest * .75; b.vx += nx * (out - vn); b.vy += ny * (out - vn); w.bounces++; }
  }

  function gravityAt(w, x, y) {
    let gm = 1;
    for (const z of w.gzones) if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) gm = z.g;
    return gm;
  }

  /* 한 번(1/120초) 움직이기 — 일어난 일을 돌려줘요 */
  function step(w, ev) {
    ev = ev || [];
    w.t += DT;
    const b = w.ball;
    if (!b || !b.alive) return ev;
    w.shotT += DT; if (w.cooldown > 0) w.cooldown -= DT;
    // 힘: 중력·바람·블랙홀·공기 저항
    let ax = 0, ay = G * w.B.g * gravityAt(w, b.x, b.y);
    for (const z of w.winds) if (b.x >= z.x && b.x <= z.x + z.w && b.y >= z.y && b.y <= z.y + z.h) { ax += z.ax; ay += z.ay; }
    for (const h of w.holes) {
      const dx = h.x - b.x, dy = h.y - b.y, d = Math.hypot(dx, dy);
      if (d < h.core) { b.alive = false; ev.push({ type: 'hole', x: h.x, y: h.y }); return ev; }
      if (d < h.R) { const f = h.k / Math.max(d * d, 900); ax += dx / d * f; ay += dy / d * f; }
    }
    b.vx += ax * DT; b.vy += ay * DT;
    if (w.B.drag) { const k = Math.max(0, 1 - w.B.drag * DT); b.vx *= k; b.vy *= k; }
    const sp = Math.hypot(b.vx, b.vy); if (sp > 1900) { b.vx *= 1900 / sp; b.vy *= 1900 / sp; }
    const px = b.x, py = b.y;
    b.x += b.vx * DT; b.y += b.vy * DT;
    // 부딪힘
    for (const s of segsAt(w, w.t)) hitSeg(b, s, ev, w);
    for (const c of w.bumpers) hitCircle(b, c, ev, 'bumper', w);
    for (const c of w.rim) hitCircle(b, c, ev, 'rim', w);
    for (const c of w.crates) if (c.alive) hitCrate(b, c, ev, w);
    if (b.squash > 0) b.squash = Math.max(0, b.squash - DT * 4);
    // 포털
    if (w.cooldown <= 0) for (const p of w.portals) {
      for (const [fx, fy, tx, ty] of [[p.ax, p.ay, p.bx, p.by], [p.bx, p.by, p.ax, p.ay]]) {
        if (Math.hypot(b.x - fx, b.y - fy) < 24) {
          const s2 = Math.hypot(b.vx, b.vy) || 1;
          b.x = tx + b.vx / s2 * 30; b.y = ty + b.vy / s2 * 30; w.cooldown = .35;
          ev.push({ type: 'portal', x: fx, y: fy, tx, ty }); break;
        }
      }
      if (w.cooldown > 0) break;
    }
    // 별
    w.stars.forEach((s, i) => { if (!s.got && Math.hypot(b.x - s.x, b.y - s.y) < b.r + 16) { s.got = true; ev.push({ type: 'star', i, x: s.x, y: s.y }); } });
    if (w.quiz) w.quiz.forEach((q, i) => { if (!q.got && Math.hypot(b.x - q.x, b.y - q.y) < b.r + 20) { q.got = true; ev.push({ type: 'quiz', i, x: q.x, y: q.y }); } });
    // 골인: 링 안쪽을 정해진 방향으로 지나가면
    // 골인: 공 가운데가 링 안쪽에서 링 높이 가까이까지 들어오면 (바로 아래 발판에 닿아도 인정)
    const g = w.goal, inner = g.w / 2 - 5, line = g.y - 6 * g.dir;
    if (!w.scored && Math.abs(b.x - g.x) < inner && ((g.dir === 1 && py < line && b.y >= line) || (g.dir === -1 && py > line && b.y <= line))) {
      w.scored = true; ev.push({ type: 'score', x: g.x, y: g.y, bounces: w.bounces });
    }
    // 끝나는 때
    if (b.y > H + 80 || b.y < -900 || b.x < -120 || b.x > W + 120) { b.alive = false; ev.push({ type: 'lost' }); return ev; }
    const spd = Math.hypot(b.vx, b.vy), rolling = w.t - (w.ground || -9) < .06 && Math.abs(b.vy) < 80;
    if (spd < 28 || (rolling && spd < 170)) w.slow += DT; else w.slow = 0;
    if (w.slow > .5 || w.shotT > 8) { b.alive = false; ev.push({ type: 'stop' }); }
    return ev;
  }

  /* 조준선: 앞으로 날아갈 길 (처음 부딪힐 때까지) */
  function predict(w, angleDeg, power, maxT, maxHits) {
    const tmp = { L: w.L, B: w.B, t: w.t, statics: w.statics, bumpers: w.bumpers.map(c => Object.assign({}, c)), crates: w.crates.map(c => Object.assign({}, c)),
      stars: [], spinners: w.spinners, movers: w.movers, portals: w.portals, winds: w.winds, gzones: w.gzones, holes: w.holes, goal: w.goal, rim: w.rim, cooldown: 0, bounces: 0 };
    shoot(tmp, angleDeg, power);
    const pts = [], n = Math.round((maxT || .8) / DT);
    let hits = 0;
    for (let i = 0; i < n; i++) {
      const ev = step(tmp, []);
      if (i % 4 === 0) pts.push([tmp.ball.x, tmp.ball.y]);
      if (ev.some(e => e.type === 'bounce' || e.type === 'crate' || e.type === 'portal')) { pts.push([tmp.ball.x, tmp.ball.y]); if (++hits >= (maxHits || 1)) break; }
      if (!tmp.ball.alive || ev.some(e => e.type === 'score')) break;
    }
    return pts;
  }

  /* 앞일 미리 보기용 복사본 (슬로모션 판단) */
  function clone(w) {
    const c = Object.assign({}, w);
    c.ball = w.ball && Object.assign({}, w.ball);
    c.crates = w.crates.map(o => Object.assign({}, o));
    c.bumpers = w.bumpers.map(o => Object.assign({}, o));
    c.stars = []; c.quiz = [];
    return c;
  }
  const api = { W, H, BALL_FACTS, clone, DT, BALLS, WORLDS, LEVELS, build, shoot, step, predict, segsAt, spinnerSeg, moverSeg, launchVel, MUZZLE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Bounce = api;
})(typeof window !== 'undefined' ? window : globalThis);
