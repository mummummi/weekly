/* 학기말 성적 도우미 — 핵심 로직 (브라우저·Node 공용, 외부 전송 없음) */
(function (root) {
  'use strict';

  const SURNAMES = '김이박최정강조윤장임한오서신권황안송류유전홍고문양손배백허남심노하곽성차주우구민진나지엄채원천방공현함변염여추도소석선설마길연위표명기반왕금옥육인맹제모탁국어은편용예경봉사부';
  const SUBJECTS = ['국어', '수학', '사회', '과학', '영어', '음악', '미술', '체육', '도덕', '실과', '바른생활', '슬기로운생활', '즐거운생활', '통합', '정보'];
  const VOCAB = { '매우잘함': '매우잘함', '잘함': '잘함', '보통': '보통', '노력요함': '노력요함', '상': '상', '중': '중', '하': '하', '◎': '◎', '○': '○', '◯': '○', '△': '△', '우수': '우수', '미흡': '미흡' };
  const GENERIC = /^(성취수준|수준|평가결과|결과|성취도|평가|성명|이름|번호|비고)$/;
  const LEVEL_DESC = {
    4: ['성취기준에 매우 잘 도달함(4단계 중 가장 높음)', '성취기준에 잘 도달함(4단계 중 2번째)', '성취기준에 어느 정도 도달함(4단계 중 3번째)', '성취기준 도달을 위해 노력이 더 필요함(4단계 중 가장 낮음)'],
    3: ['성취기준에 잘 도달함(3단계 중 가장 높음)', '성취기준에 어느 정도 도달함(3단계 중 가운데)', '성취기준 도달을 위해 노력이 더 필요함(3단계 중 가장 낮음)']
  };

  const norm = v => String(v == null ? '' : v).replace(/\s+/g, '');
  const txt = v => String(v == null ? '' : v).trim();
  const cell = (aoa, r, c) => (aoa[r] ? txt(aoa[r][c]) : '');
  const maxCols = aoa => aoa.reduce((m, r) => Math.max(m, (r || []).length), 0);
  const isNo = v => { const s = norm(v); return /^\d{1,3}$/.test(s) && +s >= 1 && +s <= 200; };

  /* ---------- 일람표 구조 찾기 ---------- */
  function findHeader(aoa) {
    for (let r = 0; r < aoa.length; r++) {
      const row = aoa[r] || [];
      for (let c = 0; c < row.length; c++) {
        if (norm(row[c]) !== '번호') continue;
        for (let i = r + 1; i < Math.min(aoa.length, r + 5); i++) if (isNo(cell(aoa, i, c))) return { r, c };
      }
    }
    return null;
  }

  function studentRows(aoa, h) {
    const rows = [], sub = [];
    let started = false, miss = 0;
    for (let i = h.r + 1; i < aoa.length; i++) {
      if (isNo(cell(aoa, i, h.c))) { rows.push(i); started = true; miss = 0; }
      else if (!started) { if (sub.length < 2) sub.push(i); }
      else if (++miss >= 2) break;
    }
    return { rows, sub };
  }

  function findNameCol(aoa, h, rows) {
    const row = aoa[h.r] || [];
    for (let c = 0; c < row.length; c++) if (/성명|이름/.test(norm(row[c]))) return c;
    const n = maxCols(aoa);
    for (let c = 0; c < n; c++) {
      if (c === h.c) continue;
      const vals = rows.map(r => norm(cell(aoa, r, c))).filter(Boolean);
      if (vals.length >= 2 && vals.filter(v => /^[가-힣]{2,4}$/.test(v) && !VOCAB[v]).length >= vals.length * 0.6) return c;
    }
    return -1;
  }

  function levelCols(aoa, h, rows, nameCol) {
    const n = maxCols(aoa), out = [];
    for (let c = 0; c < n; c++) {
      if (c === h.c || c === nameCol) continue;
      const vals = rows.map(r => norm(cell(aoa, r, c))).filter(Boolean);
      const m = vals.filter(v => VOCAB[v]).length;
      if (m > 0 && m >= vals.length * 0.6) out.push(c);
    }
    return out;
  }

  function levelScheme(values) {
    const s = new Set(values.map(v => VOCAB[norm(v)]).filter(Boolean));
    if (s.has('상') || s.has('중') || s.has('하')) return { mode: 3, names: ['상', '중', '하'], map: { '상': 0, '중': 1, '하': 2 } };
    if (s.has('◎') || s.has('○') || s.has('△')) return { mode: 3, names: ['잘함', '보통', '노력요함'], map: { '◎': 0, '○': 1, '△': 2 } };
    if (s.has('우수') || s.has('미흡')) return { mode: 3, names: ['우수', '보통', '미흡'], map: { '우수': 0, '보통': 1, '미흡': 2 } };
    if (s.has('매우잘함')) return { mode: 4, names: ['매우잘함', '잘함', '보통', '노력요함'], map: { '매우잘함': 0, '잘함': 1, '보통': 2, '노력요함': 3 } };
    return { mode: 3, names: ['잘함', '보통', '노력요함'], map: { '잘함': 0, '보통': 1, '노력요함': 2 } };
  }

  function findSubject(aoa) {
    const lim = Math.min(aoa.length, 40);
    for (let r = 0; r < lim; r++) {
      const row = aoa[r] || [];
      for (let c = 0; c < row.length; c++) {
        const s = txt(row[c]);
        const m = s.match(/교과(?:명)?\s*[:：]\s*([가-힣 ]{1,12})/);
        if (m && norm(m[1])) return norm(m[1]);
        if (/^교과(명)?$/.test(norm(s))) {
          const nx = row.slice(c + 1).map(txt).find(Boolean) || '';
          if (nx && nx.length <= 12) return norm(nx);
        }
        if (SUBJECTS.includes(norm(s))) return norm(s);
      }
    }
    return '';
  }

  function parseTop(aoa, limit) {
    let lab = null;
    for (let r = 0; r < limit && !lab; r++) {
      const row = aoa[r] || [];
      for (let c = 0; c < row.length; c++) {
        const n = norm(row[c]);
        if (n.includes('성취기준') && n.length <= 8) { lab = { r, c }; break; }
      }
    }
    const entries = [];
    const right = (r, c) => { const row = aoa[r] || [], out = []; for (let k = c + 1; k < row.length; k++) if (txt(row[k])) out.push(txt(row[k])); return out; };
    if (lab) {
      const below = lab.r + 1 < limit ? norm(cell(aoa, lab.r + 1, lab.c)) : '';
      const rowMode = right(lab.r, lab.c).some(v => /\[.*\]|.{12,}/.test(v)) && (!below || /^(평가요소|평가내용|평가방법|평가기준|영역)$/.test(below));
      if (!rowMode && below) {
        const hr = aoa[lab.r] || [];
        const col = re => hr.findIndex(v => re.test(norm(v)));
        const ec = col(/평가요소/), ac = col(/^영역/), cc = col(/평가내용|평가방법|평가기준|평가과제/);
        let prev = { area: '', std: '' };
        for (let r = lab.r + 1; r < limit; r++) {
          const std = cell(aoa, r, lab.c), name = ec >= 0 ? cell(aoa, r, ec) : '';
          if (!std && !name) continue;
          const e = { area: (ac >= 0 && cell(aoa, r, ac)) || prev.area, std: std || prev.std, name, content: cc >= 0 ? cell(aoa, r, cc) : '' };
          entries.push(e); prev = e;
        }
      } else {
        const stds = right(lab.r, lab.c);
        let names = [], contents = [];
        for (let r = 0; r < limit; r++) {
          const row = aoa[r] || [];
          for (let c = 0; c < row.length; c++) {
            const n = norm(row[c]);
            if (n === '평가요소') names = right(r, c);
            if (/^(평가내용|평가방법|평가기준)$/.test(n)) contents = right(r, c);
          }
        }
        const k = Math.max(stds.length, names.length);
        for (let i = 0; i < k; i++) entries.push({ area: '', std: stds[i] || stds[stds.length - 1] || '', name: names[i] || '', content: contents[i] || '' });
      }
    }
    if (!entries.length) {
      const re = /\[\s*\d{1,2}\s*[가-힣]{1,3}\s*\d{1,2}\s*-\s*\d{1,2}\s*\]/;
      for (let r = 0; r < limit; r++) {
        const row = aoa[r] || [];
        for (let c = 0; c < row.length; c++) if (re.test(txt(row[c]))) entries.push({ area: '', std: txt(row[c]), name: '', content: '' });
      }
    }
    return entries;
  }

  function parseGradeTable(aoa) {
    const res = { ok: false, subject: findSubject(aoa), elements: [], numbers: [], blankNumbers: [], scheme: null, warnings: [], sensitive: detectSensitive(aoa) };
    const h = findHeader(aoa);
    if (!h) { res.error = '‘번호’ 칸을 찾지 못했어요. 나이스 [교과별 성적 조회]에서 저장한 파일인지 확인해 주세요.'; return res; }
    const { rows, sub } = studentRows(aoa, h);
    const nameCol = findNameCol(aoa, h, rows);
    const cols = levelCols(aoa, h, rows, nameCol);
    if (!cols.length) { res.error = '학생별 성취수준(매우잘함·잘함·보통·노력요함 / 상·중·하 / ◎○△) 칸을 찾지 못했어요.'; return res; }
    if (cols.length > 4) res.warnings.push(`평가요소가 ${cols.length}개로 보여 앞의 4개만 불러왔어요.`);
    const use = cols.slice(0, 4);
    const all = [];
    use.forEach(c => rows.forEach(r => { const v = norm(cell(aoa, r, c)); if (VOCAB[v]) all.push(v); }));
    const sc = levelScheme(all);
    res.scheme = { mode: sc.mode, names: sc.names.slice() };
    res.numbers = rows.map(r => +norm(cell(aoa, r, h.c)));
    const top = parseTop(aoa, h.r);
    const colNames = use.map(c => {
      const cands = sub.slice().reverse().map(r => cell(aoa, r, c)).concat([cell(aoa, h.r, c)]);
      return cands.find(v => v && !GENERIC.test(norm(v)) && !/^(평가요소)?\d+$/.test(norm(v))) || '';
    });
    use.forEach((c, i) => {
      const levels = sc.names.map(() => []);
      rows.forEach(r => {
        const v = VOCAB[norm(cell(aoa, r, c))];
        if (v && sc.map[v] != null) levels[sc.map[v]].push(+norm(cell(aoa, r, h.c)));
      });
      let t = null;
      if (colNames[i]) t = top.find(e => e.name && (norm(e.name).includes(norm(colNames[i])) || norm(colNames[i]).includes(norm(e.name)))) || null;
      if (!t && top.length === use.length) t = top[i];
      if (!t && top.length === 1) t = top[0];
      if (!t && top.length > i) t = top[i];
      res.elements.push({ name: colNames[i] || (t && t.name) || `평가요소 ${i + 1}`, std: t ? t.std : '', area: t ? t.area : '', content: t ? t.content : '', levels });
    });
    if (!top.length) res.warnings.push('성취기준을 찾지 못했어요. 평가요소마다 성취기준 칸을 직접 채워 주세요.');
    else if (top.length !== use.length) res.warnings.push('성취기준과 평가요소의 짝이 확실하지 않아요. 아래 내용을 한 번 확인해 주세요.');
    res.blankNumbers = res.numbers.filter(n => !res.elements.some(e => e.levels.some(l => l.includes(n))));
    res.ok = true;
    return res;
  }

  /* ---------- 개인정보 찾기·지우기 (일람표) ---------- */
  const reSchool = () => /[가-힣A-Za-z0-9]+(?:초등학교|중학교|고등학교|분교장?|유치원)/g;
  const reClass = () => [/\d{1,2}\s*학년\s*\d{1,2}\s*반/g, /\d{1,2}\s*-\s*\d{1,2}\s*반/g];
  const reTeacher = () => /((?:담임교사|담임|담당교사|담당|작성자|확인자|교사)\s*[:：]\s*)([가-힣]{2,4})/g;
  const rePrivHead = /생년월일|생일|주민|연락처|전화|휴대|핸드폰|보호자|학부모|주소|이메일|메일/;
  const rePhone = () => /(?:01[016789]|0(?:2|[3-6][1-5]|70))[-\s.]?\d{3,4}[-\s.]?\d{4}/g;
  const reRrn = () => /\d{6}\s*-?\s*[1-4]\d{6}/g;
  const reMail = () => /[\w.+-]+@[\w-]+\.[\w.]+/g;

  function detectSensitive(aoa, extraNames) {
    const hits = [];
    const h = findHeader(aoa);
    let rows = [], nameCol = -1;
    if (h) { rows = studentRows(aoa, h).rows; nameCol = findNameCol(aoa, h, rows); }
    const nameCells = new Set(nameCol >= 0 ? rows.filter(r => cell(aoa, r, nameCol)).map(r => r + ',' + nameCol) : []);
    // 성명 칸에서 찾은 이름은 다른 칸(비고 등)에 있어도 지워요
    const names = [...new Set(rows.map(r => nameCol >= 0 ? norm(cell(aoa, r, nameCol)) : '').concat(extraNames || []).filter(v => /^[가-힣A-Za-z]{2,}$/.test(v)))].sort((a, b) => b.length - a.length);
    // 머리글이 생년월일·연락처·주소 같은 칸은 통째로 지워요
    const privCols = new Set(), rowSet = new Set(rows);
    if (h) (aoa[h.r] || []).forEach((v, c) => { if (c !== nameCol && c !== h.c && rePrivHead.test(norm(v))) privCols.add(c); });
    for (let r = 0; r < aoa.length; r++) {
      const row = aoa[r] || [];
      for (let c = 0; c < row.length; c++) {
        const s = String(row[c] == null ? '' : row[c]);
        if (!s.trim()) continue;
        if (nameCells.has(r + ',' + c)) { hits.push({ r, c, kind: 'name', before: s, after: '' }); continue; }
        let t = s; const kinds = [];
        if (reSchool().test(t)) { t = t.replace(reSchool(), ''); kinds.push('school'); }
        reClass().forEach(re => { if (new RegExp(re.source).test(t)) { t = t.replace(re, ''); if (!kinds.includes('class')) kinds.push('class'); } });
        if (reTeacher().test(t)) { t = t.replace(reTeacher(), '$1○○○'); kinds.push('teacher'); }
        if (rowSet.has(r) && privCols.has(c)) { t = ''; kinds.push('private'); }
        else {
          [rePhone, reRrn, reMail].forEach(re => { if (re().test(t)) { t = t.replace(re(), '○○○'); if (!kinds.includes('private')) kinds.push('private'); } });
          if (names.some(n => t.includes(n))) { names.forEach(n => { t = t.split(n).join('○○○'); }); if (!kinds.includes('name')) kinds.push('name'); }
        }
        const above = !h || r < h.r;
        const left = c > 0 ? norm(row[c - 1]) : '';
        if (above && !kinds.length) {
          if (/^학교(명)?$/.test(left)) { t = ''; kinds.push('school'); }
          else if (/^(학년반|학년\/반|학년·반)$/.test(left) && /\d/.test(t) && t.length < 12) { t = ''; kinds.push('class'); }
          else if (/^(성명|이름)$/.test(left) && /^[가-힣]{2,4}$/.test(norm(t))) { t = ''; kinds.push('name'); }
          else if (/^(담임|담임교사|교사|교사명|담당|작성자)$/.test(left) && /^[가-힣]{2,4}$/.test(norm(t))) { t = ''; kinds.push('teacher'); }
        }
        if (kinds.length) hits.push({ r, c, kind: kinds[0], kinds, before: s, after: t.replace(/\s{2,}/g, ' ').trim() });
      }
    }
    const count = k => hits.filter(x => (x.kinds || [x.kind]).includes(k)).length;
    return { hits, names, summary: { school: count('school'), class: count('class'), name: count('name'), teacher: count('teacher'), private: count('private') }, total: hits.length };
  }

  function maskAoA(aoa, extraNames) {
    const det = detectSensitive(aoa, extraNames);
    const out = aoa.map(r => (r || []).slice());
    det.hits.forEach(x => { out[x.r][x.c] = x.after; });
    return { aoa: out, hits: det.hits, names: det.names, summary: det.summary, subject: findSubject(aoa) };
  }

  /* ---------- 자유 글 속 개인정보 찾기 (AI로 보내기 전) ---------- */
  const STOP3 = new Set('이야기 고양이 강아지 주인공 도서관 운동장 교과서 선생님 동아리 공동체 마무리 우리말 자신감 책임감 협동심 배려심 표현력 감상문 발표회 체육관 과학실 음악실 미술실 문제점 장단점 구성원 우리반 연주회 전시회 운동회 부회장 전교생 주제문 소감문 기록장 정보통 안전교 진로활 자율활 봉사활 기본기 주도성 한국어 장애물 공기놀 노래방 유치원 계주를 민주적 정리정 조사표 성취도 진단평'.split(' '));
  const STOP2 = new Set('어린 고양 원숭 호랑 갈매 오뚝 멍멍 야옹 다람 줄넘 딱따'.split(' '));

  // 요즘 이름에 자주 쓰는 글자 (성 없이 이름만 쓴 경우를 찾을 때)
  const GIVEN = new Set('민준서연지호하윤우은현수예도주진원영재성유시아채다율린나빈건혁훈경정희혜소태규리승한석찬결온겸담로람별솔슬인선안가루용환형범상철웅완효미설'.split(''));
  // 이름 글자로만 이뤄졌지만 흔히 쓰는 낱말 (오탐 줄이기)
  const STOP_GIVEN = new Set('우정 정성 인정 진정 지원 소원 경연 연민 수준 정리 성장 수업 진도 준비 성실 은혜 원리 시작 우리 아이 지도 시도 영역 연주 지시 지혜 정도 주의 주장 성적 정답 재미 도움 한글 영상 안전 선수 주민 인원 현재 미술 수학 국어 과학 체육 음악 영어 도덕 사회 실과 민주 주도 수준 성취 진로 원인 결정 선정 영향 성향 성원 지원 도전 경청 존중 소통 인성 재능 효과 의견 해결 학생 학년 학급 학교 정확 정직 성심 진심 안정 경험 운동 활동 발표 토론 토의 협력 협동 관찰 상상 표현 감상 창의 상황 상태 상장 태도 선생 영리 순서 연습 연결 지식 인지 인상 성격 소질 소감 소개 소중 진지 진행 수행 수상 수집 수정 정성 정보 정한 결과 원래 리듬 도구 용기 용어'.split(' '));
  const STOP_STUDENT = new Set('모든 다른 우리 여러 같은 전교 많은 일부 해당 전체 남 여 남자 여자 신입 전학 친한 어린 이 그 저 각 반 일반 다문화 특수 저학년 고학년 대표 우수 모범 한 두 세 몇 어떤 이런 그런 학급 담당 상담 도움반 대상 참여 수상 졸업 재학 중학 초등 신규 해당하는'.split(' '));
  const STOP_EN = new Set('Sheet Scratch Python Google Excel Word Canva Padlet Zoom YouTube Youtube Entry Kahoot Quizizz Hello English Korea Korean Microsoft Apple Samsung Chrome Teams Class Good Great Nice Very The And Mentimeter Wordwall Blooket Gemini Claude ChatGPT Notion Jamboard Classroom Minecraft Roblox Lego Ozobot Hamster Arduino Microbit Tinkercad Book Story Song Dance Sports Science Math Art Music Team Project Thank Thanks You Yes Okay Happy Best Super Star Level Unit Lesson Chapter Today Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July August September October November December'.split(' '));
  const isGiven2 = v => v.length === 2 && GIVEN.has(v[0]) && GIVEN.has(v[1]) && !STOP_GIVEN.has(v);
  const hasFinal = ch => { const c = ch.charCodeAt(0) - 0xAC00; return c >= 0 && c <= 11171 && c % 28 !== 0; };
  const isNameLike = v => (v.length === 3 && SURNAMES.includes(v[0]) && isGiven2(v.slice(1)) && !STOP3.has(v)) || isGiven2(v);
  // 건강·가정 형편·학교폭력·상담처럼 민감한 내용
  const SENSITIVE = /ADHD|자폐|아스퍼거|틱\s*장애|장애(?!물)|진단(?!\s*평가|\s*활동)|약\s*복용|약을\s*(?:먹|복용)|복약|투약|우울|불안\s*장애|공황|정신과|심리\s*(?:검사|치료)|놀이\s*치료|언어\s*치료|발달\s*지연|경계선\s*지능|이혼|별거|한부모|조손|재혼|수급(?:자|가구)?|기초\s*생활|차상위|가정\s*형편|학교\s*폭력|학폭|가해\s*학생|피해\s*학생|따돌림|왕따|상담|위클래스|Wee\s*클래스|자해|자살|학대|방임|가정\s*폭력|성\s*폭력|다문화|탈북|입양|투병|입원|수술/;

  function detectPII(text) {
    const out = [];
    const add = (re, type, label, grp, filter) => {
      const r = new RegExp(re.source, 'g'); let m;
      while ((m = r.exec(text))) {
        const v = grp ? m[grp] : m[0];
        const s = grp ? m.index + m[0].indexOf(v) : m.index;
        if (!filter || filter(v)) out.push({ type, label, match: v, start: s, end: s + v.length });
        if (!m[0].length) r.lastIndex++;
        else if (grp) r.lastIndex = s + v.length;
      }
    };
    add(/\d{6}\s*-\s*[1-4]\d{6}/, 'rrn', '주민등록번호');
    add(/(?:^|[^\d])(\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])[1-4]\d{6})(?!\d)/, 'rrn', '주민등록번호', 1);
    add(/01[016789][-\s.]?\d{3,4}[-\s.]?\d{4}/, 'phone', '전화번호');
    add(/(?:^|[^\d])(0(?:2|[3-6][1-5]|70)[-\s.)]\s?\d{3,4}[-\s.]?\d{4})(?!\d)/, 'phone', '전화번호', 1);
    add(/[\w.+-]+@[\w-]+\.[\w.]+/, 'email', '이메일');
    add(/[가-힣A-Za-z0-9]+(?:초등학교|중학교|고등학교|유치원)/, 'school', '학교 이름');
    add(/(?:^|[^가-힣])([가-힣]{2,}초)(?=[^가-힣]|$|에서|에|의|을|를|은|는|가|이|와|과|로|도)/, 'school', '학교 이름', 1, v => !/^(학기|올해|금년|내년|작년|연도|월|주)초$/.test(v));
    add(/\d{1,2}\s*학년\s*\d{1,2}\s*반/, 'class', '학년·반');
    add(new RegExp(`(?:^|[^가-힣])([${SURNAMES}][가-힣]{2})(?=(?:이가|이는|이를|이랑|이와|이도|이의|이에게|이한테|은|는|이|가|을|를|과|와|의|도|랑|에게|한테|께서|학생)(?:[^가-힣]|$))`), 'name', '이름처럼 보이는 말', 1, v => !STOP3.has(v) && !/[하되했됐]$/.test(v));
    add(/(?:^|[^가-힣])([가-힣]{2})(?=이(?:가|는|를|랑|와|도|의|에게|한테|하고)(?:[^가-힣]|$))/, 'name', '이름처럼 보이는 말', 1, v => !STOP2.has(v));
    // ‘민준이 발표함’ (이름 + 이 + 띄어쓰기) — 둘째 글자에 받침이 있는 이름 글자일 때만
    add(/(?:^|[^가-힣])([가-힣]{2})(?=이(?:[\s,.!?]|$))/, 'name', '이름처럼 보이는 말', 1, v => isGiven2(v) && hasFinal(v[1]));
    // ‘민준은’, ‘지호는’
    add(/(?:^|[^가-힣])([가-힣]{2})(?=(?:은|는)(?:[\s,.!?]|$))/, 'name', '이름처럼 보이는 말', 1, v => isGiven2(v) && (hasFinal(v[1]) ? true : true));
    // ‘민준, 서연’처럼 쉼표로 늘어놓은 이름
    add(/(?:^|[^가-힣])([가-힣]{2,3}?)(?=\s*,\s*[가-힣]{2,3}(?:[^가-힣]|$|이|가|와|과|랑|은|는|도|의))/, 'name', '이름처럼 보이는 말', 1, isNameLike);
    add(/,\s*([가-힣]{2,3}?)(?=[^가-힣]|$|이|가|와|과|랑|은|는|도|의)/, 'name', '이름처럼 보이는 말', 1, isNameLike);
    // ‘김민준 학생’, ‘에밀리 학생’
    add(/(?:^|[^가-힣])([가-힣]{2,5})\s+(?=(?:학생|군|양)(?:[^가-힣]|$|이|은|는|을|를|과|와|의|에게|도))/, 'name', '이름처럼 보이는 말', 1, v => !STOP_STUDENT.has(v) && !/[한은는던운든된될을의적]$/.test(v) && !STOP3.has(v));
    // 영어 이름 (Emily, Jason)
    add(/(?:^|[^A-Za-z])([A-Z][a-z]{2,12})(?![A-Za-z])/, 'name', '이름처럼 보이는 말', 1, v => !STOP_EN.has(v));
    // 건강·가정 형편·학교폭력·상담 같은 민감한 내용 (바꾸지 않고 알려만 줘요)
    add(SENSITIVE, 'sensitive', '민감한 내용');
    // 겹치는 것은 더 긴 쪽만 남겨요 (예: 주민번호 안의 전화번호)
    let end = -1;
    return out.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start)).filter(x => { if (x.start < end) return false; end = x.end; return true; });
  }

  function scrubPII(text, items) {
    let t = text;
    items.slice().sort((a, b) => b.start - a.start).forEach(x => { t = t.slice(0, x.start) + '○○' + t.slice(x.end); });
    return t;
  }

  /* ---------- 문장 점검 ---------- */
  function finalOf(ch) {
    const code = ch.charCodeAt(0) - 0xAC00;
    if (code < 0 || code > 11171) return -1;
    return code % 28;
  }

  function sentences(text) {
    const out = []; let start = 0;
    for (let i = 0; i < text.length; i++) {
      if (text[i] !== '.') continue;
      if (/\d/.test(text[i - 1] || '') && /\d/.test(text[i + 1] || '')) continue;
      out.push({ start, end: i + 1, closed: true }); start = i + 1;
    }
    if (text.slice(start).trim()) out.push({ start, end: text.length, closed: false });
    return out.map(s => {
      const raw = text.slice(s.start, s.end);
      const lead = raw.match(/^\s*/)[0].length;
      return { start: s.start + lead, end: s.end, closed: s.closed, text: raw.slice(lead) };
    }).filter(s => s.text.trim());
  }

  const AI_PHRASES = ['돋보임', '인상적임', '탁월함', '함양함', '두각을 나타냄', '귀감이 됨', '남다른', '뿐만 아니라', '나아가', '아울러', '이를 통해', '깊이 있게', '기대됨', '능동적으로', '진지한 태도', '역량을 발휘함'];
  const AITONE = /(돋보[이임였]|인상적|탁월|함양|두각을|귀감이|남다른|뿐만 아니라|나아가|아울러|이를 통해|깊이 있|기대됨|기대가 됨|능동적으로|진지한 태도|역량을 발휘)/g;
  const RULES = [
    { id: 'end', sev: '심각', name: '문장 끝맺음', desc: '‘~함. ~음. ~임.’처럼 명사형으로 끝나고 마침표가 있는지' },
    { id: 'english', sev: '심각', name: '영어 사용', desc: '알파벳이 들어 있는지' },
    { id: 'pii', sev: '심각', name: '개인정보', desc: '학교 이름, 학년·반, 전화번호 등이 들어 있는지' },
    { id: 'long', sev: '주의', name: '긴 문장', desc: '한 문장이 100자를 넘는지' },
    { id: 'space', sev: '주의', name: '띄어쓰기·문장부호', desc: '두 칸 띄움, 마침표 앞 띄움, 마침표 뒤 붙임' },
    { id: 'symbol', sev: '주의', name: '특수문자', desc: '~ ! ? ★ ♡ 같은 기호나 이모지' },
    { id: 'negative', sev: '참고', name: '부정적 표현', desc: '산만, 못함, 부족함 같은 말 — 성장 관점으로 다듬기' },
    { id: 'aitone', sev: '참고', name: 'AI 말투', desc: '돋보임, 인상적임, 함양함, 기대됨 같은 AI가 자주 쓰는 표현' },
    { id: 'name', sev: '참고', name: '이름 의심', desc: '사람 이름처럼 보이는 말' },
    { id: 'repeat', sev: '참고', name: '같은 말 반복', desc: '같은 낱말을 세 번 이상 썼는지' },
    { id: 'dup', sev: '참고', name: '다른 학생과 같은 문장', desc: '세 명 이상에게 똑같은 문장이 있는지' },
    { id: 'length', sev: '참고', name: '분량 차이', desc: '같은 항목 평균보다 지나치게 짧거나 긴지' }
  ];
  const RULE = Object.fromEntries(RULES.map(r => [r.id, r]));
  const NEG = /(산만|폭력|난폭|게으|게을|무례|불성실|못함|못하|부족함|부족하|싫어함|떠들|방해|거짓말|고집이 셈|소극적임|문제 행동)/g;

  function checkText(text, on) {
    on = on || Object.fromEntries(RULES.map(r => [r.id, true]));
    const issues = [];
    const push = (id, start, end, msg, style) => { if (on[id]) issues.push({ rule: id, sev: RULE[id].sev, start, end, msg, style: style || 'mark' }); };
    const ss = sentences(text);
    ss.forEach(s => {
      let body = s.closed ? s.text.slice(0, -1) : s.text.replace(/\s+$/, '');
      body = body.replace(/\s+$/, '').replace(/[)\]'"’”」』]+$/, '');
      const pos = s.start + body.length - 1;
      const last = body[body.length - 1] || '';
      if (!s.closed) push('end', Math.max(pos, s.start), pos + 1, '마침표로 끝나지 않았어요');
      else if (finalOf(last) !== 16) push('end', pos, pos + 1, `‘${last}.’로 끝나요 — ‘~함. ~음. ~임.’처럼 고쳐 주세요`);
      const len = s.text.length;
      if (len > 100) push('long', s.start, s.end, `한 문장이 ${len}자예요 — 둘로 나누면 읽기 쉬워요`, 'wave');
    });
    let m;
    const scan = (re, id, msg) => { const r = new RegExp(re.source, re.flags.includes('u') ? 'gu' : 'g'); while ((m = r.exec(text))) { push(id, m.index, m.index + m[0].length, typeof msg === 'function' ? msg(m[0]) : msg); if (!m[0].length) r.lastIndex++; } };
    scan(/[A-Za-z]+/, 'english', v => `영어 ‘${v}’ — 우리말로 바꿔 주세요`);
    scan(/ {2,}/, 'space', '두 칸 띄어 썼어요');
    scan(/\s+[.,]/, 'space', '문장부호 앞에 빈칸이 있어요');
    scan(/[.,](?=[가-힣])/, 'space', '문장부호 뒤에 띄어 써 주세요');
    scan(/[~!?★☆♡♥※#@^*♪→←↑↓]|[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u, 'symbol', v => `특수문자 ‘${v}’`);
    scan(NEG, 'negative', v => `‘${v}’ — 노력과 성장 중심으로 다듬어 보세요`);
    scan(AITONE, 'aitone', v => `‘${v}’ — AI가 자주 쓰는 말이에요. 선생님 말로 바꿔 보세요`);
    detectPII(text).forEach(x => {
      if (x.type === 'name') push('name', x.start, x.end, `‘${x.match}’ 사람 이름이 아닌지 확인해 주세요`);
      else if (x.type === 'sensitive') push('pii', x.start, x.end, `‘${x.match}’ — 건강·가정·학교폭력·상담 같은 민감한 내용이 아닌지 확인해 주세요`);
      else push('pii', x.start, x.end, `${x.label} ‘${x.match}’`);
    });
    if (on.repeat) {
      const words = {};
      const r = /[가-힣]{3,}/g;
      while ((m = r.exec(text))) (words[m[0]] = words[m[0]] || []).push(m.index);
      Object.entries(words).forEach(([w, idx]) => { if (idx.length >= 3) idx.forEach(i => push('repeat', i, i + w.length, `‘${w}’를 ${idx.length}번 썼어요`, 'wave')); });
    }
    return issues.sort((a, b) => a.start - b.start);
  }

  function checkBatch(items, on) {
    on = on || Object.fromEntries(RULES.map(r => [r.id, true]));
    const res = items.map(it => ({ ...it, issues: checkText(it.text, on) }));
    if (on.dup) {
      const map = {};
      res.forEach((it, i) => sentences(it.text).forEach(s => { const k = norm(s.text); if (k.length >= 15) (map[k] = map[k] || []).push([i, s]); }));
      Object.values(map).forEach(list => {
        const who = new Set(list.map(x => res[x[0]].no));
        if (who.size >= 3) list.forEach(([i, s]) => res[i].issues.push({ rule: 'dup', sev: '참고', start: s.start, end: s.end, msg: `${who.size}명에게 같은 문장이 있어요 — ‘문장 바꾸기’로 다르게 써 보세요`, style: 'wave' }));
      });
    }
    if (on.length) {
      const byLabel = {};
      res.forEach(it => (byLabel[it.label] = byLabel[it.label] || []).push(it));
      Object.values(byLabel).forEach(list => {
        if (list.length < 4) return;
        const avg = list.reduce((s, it) => s + it.text.length, 0) / list.length;
        list.forEach(it => {
          const ratio = it.text.length / avg;
          if (ratio < 0.5) it.issues.push({ rule: 'length', sev: '참고', start: 0, end: 0, msg: `평균(${Math.round(avg)}자)보다 많이 짧아요 (${it.text.length}자)`, style: 'none' });
          if (ratio > 1.6) it.issues.push({ rule: 'length', sev: '참고', start: 0, end: 0, msg: `평균(${Math.round(avg)}자)보다 많이 길어요 (${it.text.length}자)`, style: 'none' });
        });
      });
    }
    res.forEach(it => it.issues.sort((a, b) => a.start - b.start));
    return res;
  }

  /* 일람표(종합) 파일에서 학생별 글 뽑기 */
  function extractItems(aoa) {
    const h = findHeader(aoa);
    const items = [];
    const startRow = h ? h.r + 1 : 0;
    const header = h ? aoa[h.r] || [] : [];
    for (let r = startRow; r < aoa.length; r++) {
      const row = aoa[r] || [];
      let no = null;
      if (h) { if (isNo(row[h.c])) no = +norm(row[h.c]); }
      else { const f = row.find(v => txt(v)); if (isNo(f)) no = +norm(f); }
      if (no == null) continue;
      row.forEach((v, c) => {
        const t = txt(v);
        if (t.length >= 15 && /[가-힣]/.test(t)) items.push({ no, label: txt(header[c]) || `${c + 1}열`, text: t });
      });
    }
    return items;
  }

  /* ---------- 나이스 붙여넣기 ---------- */
  function neisBytes(t) {
    let b = 0;
    for (const ch of String(t)) {
      if (ch === '\n') b += 2;
      else if (ch.charCodeAt(0) > 0x7f) b += 3;
      else b += 1;
    }
    return b;
  }

  /* 엑셀·한셀에서 복사한 열(탭/줄바꿈, 따옴표 포함)을 칸 배열로 */
  function parseTSV(text) {
    const rows = []; let row = [], f = '', q = false;
    const s = String(text).replace(/\r\n?/g, '\n');
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (q) {
        if (ch === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else q = false; }
        else f += ch;
      } else if (ch === '"' && f === '') q = true;
      else if (ch === '\t') { row.push(f); f = ''; }
      else if (ch === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
      else f += ch;
    }
    if (f !== '' || row.length) { row.push(f); rows.push(row); }
    return rows;
  }

  function pastedToList(text) {
    const rows = parseTSV(text);
    while (rows.length && rows[rows.length - 1].every(v => !v.trim())) rows.pop();
    return rows.map(r => {
      const cells = r.map(v => v.trim());
      if (cells.length >= 2 && isNo(cells[0])) return { no: +cells[0], text: cells.slice(1).find(Boolean) || '' };
      return { no: null, text: cells.find(Boolean) || '' };
    });
  }

  function extractJSON(s) {
    if (s && typeof s === 'object') return s;
    const t = String(s || '').replace(/```(?:json)?/g, '');
    const a = t.search(/[[{]/);
    if (a < 0) throw new Error('JSON 없음');
    const open = t[a], close = open === '{' ? '}' : ']';
    const b = t.lastIndexOf(close);
    const body = t.slice(a, b + 1);
    try { return JSON.parse(body); }
    catch (e) { return JSON.parse(body.replace(/,\s*([}\]])/g, '$1').replace(/[“”]/g, '"')); }
  }

  /* ---------- AI 요청문 ---------- */
  const STYLE = [
    '[학교생활기록부 문장 원칙]',
    '- 모든 문장은 ‘~함.’, ‘~음.’, ‘~임.’, ‘~됨.’처럼 명사형으로 끝내고 마침표를 찍는다.',
    '- 학생 이름, 학교 이름, ‘학생은’, ‘이 학생은’ 같은 주어를 쓰지 않는다.',
    '- 영어, 특수문자, 따옴표, 이모지를 쓰지 않는다.',
    '- 관찰한 사실처럼 구체적으로 쓰고, 최고·완벽·천재 같은 과장이나 다른 학생과의 비교를 쓰지 않는다.',
    '- 부족한 점은 비난하지 않고, 지금 할 수 있는 것과 연습하고 있는 모습을 사실대로 쓴다.',
    '- 사교육, 가정환경, 부모 직업, 외부 수상, 신체·건강 정보는 쓰지 않는다.',
    '- 학생마다 문장 구조와 낱말을 다르게 해서 서로 비슷해 보이지 않게 한다.',
    '',
    '[AI 말투 빼기 — 교사가 직접 쓴 것처럼]',
    '- 수업에서 본 장면을 짧게 적듯 담백하게 쓴다. 무엇을 했고 어떻게 했는지만 쓴다.',
    `- 다음 표현은 쓰지 않는다: ${AI_PHRASES.join(', ')}.`,
    '- ‘매우’, ‘다양한’, ‘적극적으로’, ‘훌륭하게’ 같은 꾸미는 말은 한 문장에 하나까지만 쓴다.',
    '- 끝맺음을 ‘~함.’으로만 되풀이하지 말고 ‘~함.’, ‘~음.’, ‘~임.’을 섞는다.'
  ].join('\n');
  const gradeNote = g => (+g <= 2 ? `${g}학년 학생의 생활기록부이므로 쉬운 낱말로 짧고 따뜻하게 쓴다.` : `${g}학년 수준에 맞는 낱말로 쓴다.`);

  function promptSubject(o) {
    const desc = LEVEL_DESC[o.mode] || LEVEL_DESC[4];
    const lines = o.students.map(s => `${s.no}번: ${o.levelNames[s.level]} (${desc[s.level] || ''})`).join('\n');
    return [
      `초등학교 ${o.subject || '교과'} 교과학습발달상황(세부능력 및 특기사항) 문장을 학생 번호별로 써 줘.`,
      gradeNote(o.grade),
      `평가요소: ${o.el.name}`,
      o.el.area ? `영역: ${o.el.area}` : '',
      o.el.std ? `성취기준: ${o.el.std}` : '',
      o.el.content ? `평가 내용·방법: ${o.el.content}` : '',
      '',
      '[학생별 성취수준]', lines, '',
      STYLE,
      `- 학생마다 이 성취기준(평가요소)에 대해 딱 한 문장만 쓴다. 공백 포함 40~80자. 두 문장으로 나누지 않는다.`,
      '- 수준에 맞게 쓰되, 노력이 필요한 학생은 할 수 있게 된 것과 연습하고 있는 것을 사실대로 쓴다.',
      '',
      '아래 JSON만 출력해. 다른 말은 쓰지 마.',
      '{"items":[{"no":번호,"text":"문장"}]}'
    ].filter(v => v !== '').join('\n');
  }

  function promptBehavior(o) {
    return [
      `초등학교 ${o.grade}학년 학생의 행동특성 및 종합의견 문장을 ${o.count}문장 써 줘.`,
      gradeNote(o.grade),
      o.pos.length ? `잘하는 점(긍정): ${o.pos.join(', ')}` : '',
      o.neg.length ? `성장이 필요한 점(성장 관점으로 부드럽게): ${o.neg.join(', ')}` : '',
      o.note ? `교사가 관찰한 일(자연스러운 문장으로 바꿔 꼭 넣기): ${o.note}` : '',
      STYLE,
      '- 문장마다 40~90자. 문장끼리 내용이 겹치지 않게 한다.',
      '아래 JSON만 출력해.',
      '{"sentences":["문장1","문장2"]}'
    ].filter(Boolean).join('\n');
  }

  function promptCreative(o) {
    return [
      `초등학교 ${o.grade}학년 창의적 체험활동 ${o.area} 특기사항을 학생 ${o.from}번부터 ${o.to}번까지 학생마다 ${o.per}문장씩 써 줘.`,
      gradeNote(o.grade),
      `이번 학기 활동: ${o.activities.join(', ')}`,
      '- 학생마다 위 활동 가운데 2~3개를 골라 참여 모습을 구체적으로 쓰고, 학생마다 고르는 활동과 표현을 다르게 한다.',
      '- 학생 개인의 사실은 모르므로 지어낸 수상·직책·구체적 사건은 쓰지 말고, 활동에서 볼 수 있는 일반적인 참여 태도 위주로 쓴다.',
      STYLE,
      '아래 JSON만 출력해.',
      '{"items":[{"no":번호,"text":"문장들"}]}'
    ].join('\n');
  }

  function promptOfficer(o) {
    return [
      `초등학교 ${o.grade}학년 ${o.term}학기 학급 임원 활동 문장을 써 줘. 학급 회장 문장 ${o.pres}개, 학급 부회장 문장 ${o.vice}개.`,
      o.presLead ? `회장 문장은 모두 ‘${o.presLead}’(으)로 시작한다.` : '',
      o.viceLead ? `부회장 문장은 모두 ‘${o.viceLead}’(으)로 시작한다.` : '',
      '- 문장마다 60~100자, 서로 다른 역할과 모습을 담는다.',
      STYLE,
      '아래 JSON만 출력해.',
      '{"president":["문장"],"vice":["문장"]}'
    ].filter(Boolean).join('\n');
  }

  function promptParaphrase(o) {
    return [
      `다음 생활기록부 문장과 뜻은 같지만 표현이 다른 문장을 ${o.count}개 써 줘. 길이는 원문과 비슷하게.`,
      `원문: ${o.text}`,
      STYLE,
      '아래 JSON만 출력해.',
      '{"variants":["문장"]}'
    ].join('\n');
  }

  function promptRecord(o) {
    return [
      '교사가 길게 적은 관찰 기록을 학생 누가기록에 쓰기 좋은 짧은 문장 여러 개로 나눠 줘.',
      '- 날짜가 적혀 있으면 date에 ‘MM.DD’ 꼴로 넣고, 없으면 빈칸으로 둔다.',
      '- 사실만 남기고 교사의 추측이나 감정 표현은 뺀다. 문장마다 20~60자.',
      STYLE,
      `관찰 기록: ${o.text}`,
      '아래 JSON만 출력해.',
      '{"records":[{"date":"","text":"문장"}]}'
    ].join('\n');
  }

  /* ---------- 체험용 가상 일람표 ---------- */
  const FAKE = ['가온', '나래', '다솜', '라온', '마루', '바다', '사랑', '아라', '자람', '차오', '하늘', '한결', '누리', '단비', '보람', '새봄', '시온', '여름'];
  function demoAoA(three) {
    const lv = three ? ['상', '중', '하'] : ['매우잘함', '잘함', '보통', '노력요함'];
    const pick = (i, k) => lv[[0, 1, 1, 2, 0, 1, 3, 1, 2, 0, 1, 1, 2, 0, 1, 2, 1][(i * 3 + k) % 17] % lv.length];
    const rows = [
      ['2026학년도 2학기 교과별 성적 조회'],
      ['학교', '가상초등학교', '', '학년/반', '6학년 1반'],
      ['교과', '미술'],
      [],
      ['영역', '성취기준', '평가요소', '평가방법'],
      ['표현', '[6미02-05] 다양한 표현 방법과 매체의 특징을 탐색하여 주제를 표현할 수 있다.', '표현', '실기'],
      ['감상', '[6미03-02] 미술 작품의 특징을 살펴보고 자신의 느낌과 생각을 설명할 수 있다.', '감상', '관찰'],
      [],
      ['번호', '성명', '표현', '감상']
    ];
    for (let i = 1; i <= 16; i++) {
      if (i === 7) { rows.push([7, '가' + FAKE[6], '', '']); continue; }
      rows.push([i, '가' + FAKE[i - 1], pick(i, 0), pick(i, 1)]);
    }
    rows.push([]);
    rows.push(['담임: 가선생']);
    return rows;
  }

  const DEMO_CHECK = [
    [1, '미술 작품의 특징을 살펴보고 자신의 느낌을 또렷하게 설명함. 다양한 재료를 탐색하여 주제를 개성 있게 표현함.'],
    [2, '수업에 적극적으로 참여하며 친구의 의견을 존중함 .모둠 활동에서 역할을 책임감 있게 해냄.'],
    [3, '발표할 때 목소리가 작지만 끝까지 자신의 생각을 말하려고 노력함. 앞으로 자신감을 키우면 더 성장할 것으로 기대됨.'],
    [4, '그림 그리기를 좋아하고 색칠을 꼼꼼하게 한다. AI 그림 도구를 활용해 작품을 꾸밈.'],
    [5, '수업 시간에 산만하여 집중하지 못함. 정리정돈이 부족함!'],
    [6, '친구들과 협력하여 공동 작품을 완성하고 서로의 장점을 칭찬하는 모습이 돋보임.'],
    [8, '친구들과 협력하여 공동 작품을 완성하고 서로의 장점을 칭찬하는 모습이 돋보임.'],
    [9, '친구들과 협력하여 공동 작품을 완성하고 서로의 장점을 칭찬하는 모습이 돋보임.'],
    [10, '가상초등학교 6학년 1반 대표로 미술 대회에 참가하여 작품을 출품함. 김민준이와 함께 협동 작품을 만들고 그 과정을 차근차근 설명하며 친구들이 이해할 수 있도록 도왔으며 작품에 담긴 의미를 여러 가지 방법으로 소개하는 등 매우 의욕적으로 활동에 참여함'],
    [11, '관찰한 대상의 특징을 살려 그림으로 나타냄.  작품을 감상하고 느낌을 글로 정리함.']
  ];

  const api = {
    VOCAB, RULES, LEVEL_DESC, norm, findHeader, findSubject, levelScheme, parseTop, parseGradeTable,
    detectSensitive, maskAoA, detectPII, scrubPII, sentences, checkText, checkBatch, extractItems,
    neisBytes, parseTSV, pastedToList, extractJSON,
    promptSubject, promptBehavior, promptCreative, promptOfficer, promptParaphrase, promptRecord,
    demoAoA, DEMO_CHECK
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Core = api;
})(typeof window !== 'undefined' ? window : globalThis);
