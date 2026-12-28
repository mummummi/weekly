/**
 * 주간 멈뭄미 — 공개 도구 목록 저장소 (Google Apps Script 웹 앱)
 *
 * · 누구나: 목록 읽기(doGet)만 할 수 있어요. 이 목록은 공개 페이지에 그대로 보여요.
 * · 관리자: 관리 비밀번호(EDIT_KEY)가 있어야 목록을 고칠 수 있어요.
 *   - 처음 한 번은 setup()을 실행하면 실행 로그에 '설정 코드' 6자리가 나와요.
 *     24시간 안에 사이트의 🔧 관리 버튼에서 그 코드와 함께 비밀번호를 정해요. (코드를 모르는 사람은 먼저 정할 수 없어요)
 *   - 비밀번호를 바꾸려면: 프로젝트 설정 → 스크립트 속성 → EDIT_KEY 값을 고치거나 지운 뒤 setup()을 다시 실행해요.
 * · 시트(도구목록)를 직접 고쳐도 사이트에 반영돼요. 머리글 줄과 열 순서는 바꾸지 마세요.
 * · 제안함: 누구나 '멈뭄미쌤에게 엽서 보내기'로 만들어 줬으면 하는 도구를 보낼 수 있어요.
 *   - 받은 엽서는 '제안함' 시트에 쌓이고, 관리 비밀번호가 있어야만 사이트에서 읽을 수 있어요.
 *   - 보낸 사람은 자기 기기에 남은 표(토큰)로 자기 엽서의 상태와 답장만 볼 수 있어요.
 *   - 상태 열에는 새 엽서 / 살펴보는 중 / 만드는 중 / 만들었어요 / 보류 중 하나를 적어요.
 * · 접속기록: 메인 화면이 열릴 때마다 날짜별 숫자만 1씩 늘려요. 누가 왔는지는 적지 않아요.
 *   - 숫자는 관리 비밀번호가 있어야만 사이트에서 볼 수 있어요.
 */
const SHEET_NAME = '도구목록';
const HEAD = ['id', 'emoji', 'name', 'desc', 'cats', 'url', 'teacherUrl', 'pick'];
const MAX_APPS = 300;
const SUG_SHEET = '제안함';
const SUG_HEAD = ['id', '받은 때', '보낸 사람', '분류', '제목', '자세히', '상태', '답장', '토큰'];
const SUG_STATUS = ['새 엽서', '살펴보는 중', '만드는 중', '만들었어요', '보류'];
const SUG_CATS = ['class', 'game', 'event', 'kiosk', 'work', 'etc'];
const SUG_MAX_ROWS = 3000;      // 시트가 너무 커지지 않게
const SUG_PER_10MIN = 40;       // 10분에 받을 수 있는 엽서 수 (장난 방지)
const SUG_PER_DAY = 300;
const HIT_SHEET = '접속기록';
const HIT_HEAD = ['날짜', '방문자', '접속'];
const HIT_PER_MIN = 300;        // 1분에 셀 수 있는 접속 수 (장난 방지)

function setup() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) sh.appendRow(HEAD);
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold').setBackground('#FFD23F');
  const first = ss.getSheetByName('시트1') || ss.getSheetByName('Sheet1');
  if (first && first.getName() !== SHEET_NAME && first.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(first);
  const props = PropertiesService.getScriptProperties();
  props.setProperty('SETUP_AT', String(Date.now()));
  if (!props.getProperty('EDIT_KEY')) {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    props.setProperty('SETUP_CODE', code);
    console.log('주간 멈뭄미 설정 코드: ' + code + ' — 24시간 안에 사이트의 🔧 관리에서 이 코드와 함께 관리 비밀번호를 정해 주세요.');
  } else {
    console.log('관리 비밀번호가 이미 있어요. 바꾸려면 프로젝트 설정 → 스크립트 속성에서 EDIT_KEY를 지운 뒤 setup을 다시 실행해 주세요.');
  }
}

function doGet() {
  const apps = readApps_();
  return out_({ ok: true, apps: apps.length ? apps : null, updated: prop_('UPDATED') || '' });
}

function doPost(e) {
  let b = {};
  try { b = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return out_({ ok: false, error: 'bad_json' }); }
  const props = PropertiesService.getScriptProperties();
  const key = props.getProperty('EDIT_KEY');

  // 누구나 쓸 수 있는 것: 엽서 보내기, 내가 보낸 엽서 상태 보기
  if (b.action === 'suggest') return out_(suggest_(b));
  if (b.action === 'mine') return out_(mine_(b));
  if (b.action === 'hit') return out_(hit_(b));

  if (b.action === 'init') {
    if (key) return out_({ ok: false, error: 'already' });
    const at = Number(props.getProperty('SETUP_AT') || 0), code = props.getProperty('SETUP_CODE');
    if (!at || !code || Date.now() - at > 24 * 3600 * 1000) return out_({ ok: false, error: 'expired' });
    if (tooMany_()) return out_({ ok: false, error: 'locked' });
    if (String(b.code || '') !== code) { fail_(); return out_({ ok: false, error: 'bad_code' }); }
    if (typeof b.key !== 'string' || b.key.length < 6) return out_({ ok: false, error: 'short' });
    props.setProperty('EDIT_KEY', b.key);
    props.deleteProperty('SETUP_AT'); props.deleteProperty('SETUP_CODE');
    return out_({ ok: true });
  }

  if (!key) return out_({ ok: false, error: 'no_key' });
  if (tooMany_()) return out_({ ok: false, error: 'locked' });
  if (b.key !== key) { fail_(); return out_({ ok: false, error: 'wrong_key' }); }

  if (b.action === 'check') return out_({ ok: true });
  if (b.action === 'save') {
    if (!Array.isArray(b.apps)) return out_({ ok: false, error: 'bad_apps' });
    writeApps_(b.apps.slice(0, MAX_APPS));
    props.setProperty('UPDATED', new Date().toISOString());
    return out_({ ok: true });
  }
  if (b.action === 'hitStats') return out_(hitStats_());
  if (b.action === 'sugList') return out_({ ok: true, items: readSug_(), sheetUrl: SpreadsheetApp.getActive().getUrl() });
  if (b.action === 'sugUpdate') return out_(sugUpdate_(b));
  if (b.action === 'sugDelete') return out_(sugDelete_(b));
  return out_({ ok: false, error: 'bad_action' });
}

/* ── 시트 읽기·쓰기 ── */
function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { setup(); sh = ss.getSheetByName(SHEET_NAME); }
  return sh;
}
function readApps_() {
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, HEAD.length).getValues()
    .filter(r => r[0] && r[2])
    .map(r => {
      const o = { id: String(r[0]), emoji: String(r[1] || '📱'), name: String(r[2]), desc: String(r[3] || ''),
        cats: String(r[4] || '').split(',').map(s => s.trim()).filter(Boolean),
        url: String(r[5] || ''), teacherUrl: String(r[6] || '') };
      if (r[7] === true || String(r[7]).toUpperCase() === 'TRUE') o.pick = true;
      return o;
    });
}
function writeApps_(apps) {
  const url = u => /^https?:\/\//i.test(String(u || '')) ? String(u).slice(0, 2000) : '';
  const cat = c => ['class', 'game', 'event', 'kiosk', 'work'].indexOf(c) >= 0;
  const rows = apps.filter(a => a && a.id && a.name).map(a => [
    String(a.id).slice(0, 40), String(a.emoji || '📱').slice(0, 8), String(a.name).slice(0, 60), String(a.desc || '').slice(0, 200),
    (Array.isArray(a.cats) ? a.cats : []).filter(cat).join(','), url(a.url), url(a.teacherUrl), a.pick === true
  ]);
  const sh = sheet_();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, HEAD.length).clearContent();
    if (rows.length) sh.getRange(2, 1, rows.length, HEAD.length).setValues(rows);
  } finally { lock.releaseLock(); }
}

/* ── 제안함 ── */
function sugSheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SUG_SHEET);
  if (!sh) {
    sh = ss.insertSheet(SUG_SHEET);
    sh.appendRow(SUG_HEAD);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, SUG_HEAD.length).setFontWeight('bold').setBackground('#FFB3C1');
    sh.setColumnWidth(5, 220); sh.setColumnWidth(6, 360); sh.setColumnWidth(8, 220);
    sh.hideColumns(9);
  }
  return sh;
}
const clip_ = (v, n) => String(v == null ? '' : v).replace(/\r\n?/g, '\n').trim().slice(0, n);
const safe_ = v => /^[=+\-@]/.test(v) ? "'" + v : v;          // 시트가 수식으로 읽지 않게
const unsafe_ = v => String(v == null ? '' : v).replace(/^'(?=[=+\-@])/, '');
function count_(name, limit, secs) {
  const c = CacheService.getScriptCache(), n = Number(c.get(name) || 0);
  if (n >= limit) return false;
  c.put(name, String(n + 1), secs);
  return true;
}
function suggest_(b) {
  if (b.hp) return { ok: true, token: '', items: [] };                        // 사람 눈에 안 보이는 칸을 채운 로봇
  const items = (Array.isArray(b.items) ? b.items : []).slice(0, 5)
    .map(it => ({ title: clip_(it && it.title, 60), detail: clip_(it && it.detail, 1000), cat: SUG_CATS.indexOf(it && it.cat) >= 0 ? it.cat : 'etc' }))
    .filter(it => it.title);
  if (!items.length) return { ok: false, error: 'empty' };
  const from = clip_(b.from, 20);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sugSheet_();
    if (sh.getLastRow() > SUG_MAX_ROWS) return { ok: false, error: 'full' };
    for (let i = 0; i < items.length; i++) {
      if (!count_('sug10', SUG_PER_10MIN, 600) || !count_('sugDay', SUG_PER_DAY, 21600)) return { ok: false, error: 'busy' };
    }
    const token = Utilities.getUuid().replace(/-/g, '').slice(0, 20);
    const now = new Date();
    const stamp = Utilities.formatDate(now, 'Asia/Seoul', 'yyMMdd');
    const rows = items.map(it => [
      'S' + stamp + '-' + Utilities.getUuid().slice(0, 6), now, safe_(from), it.cat, safe_(it.title), safe_(it.detail), SUG_STATUS[0], '', token
    ]);
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, SUG_HEAD.length).setValues(rows);
    return { ok: true, token: token, items: rows.map(r => ({ id: r[0], title: unsafe_(r[4]) })) };
  } finally { lock.releaseLock(); }
}
function sugRows_() {
  const sh = sugSheet_(), n = sh.getLastRow() - 1;
  return n < 1 ? [] : sh.getRange(2, 1, n, SUG_HEAD.length).getValues();
}
function mine_(b) {
  const want = {};
  (Array.isArray(b.list) ? b.list : []).slice(0, 60).forEach(x => { if (x && x.id && x.token) want[String(x.id)] = String(x.token); });
  const found = {};
  sugRows_().forEach(r => {
    const id = String(r[0]);
    if (want[id] && want[id] === String(r[8])) found[id] = { id: id, status: String(r[6] || SUG_STATUS[0]), reply: unsafe_(r[7]) };
  });
  return { ok: true, items: Object.keys(want).map(id => found[id] || { id: id, gone: true }) };
}
function readSug_() {
  return sugRows_().filter(r => r[0]).map(r => ({
    id: String(r[0]), at: r[1] instanceof Date ? r[1].toISOString() : String(r[1] || ''), from: unsafe_(r[2]), cat: String(r[3] || 'etc'),
    title: unsafe_(r[4]), detail: unsafe_(r[5]), status: String(r[6] || SUG_STATUS[0]), reply: unsafe_(r[7])
  })).reverse();
}
function findSug_(id) {
  const sh = sugSheet_(), n = sh.getLastRow() - 1;
  if (n < 1 || !id) return null;
  const ids = sh.getRange(2, 1, n, 1).getValues();
  for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(id)) return { sh: sh, row: i + 2 };
  return null;
}
function sugUpdate_(b) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const f = findSug_(b.id);
    if (!f) return { ok: false, error: 'not_found' };
    const status = SUG_STATUS.indexOf(b.status) >= 0 ? b.status : SUG_STATUS[0];
    f.sh.getRange(f.row, 7, 1, 2).setValues([[status, safe_(clip_(b.reply, 300))]]);
    return { ok: true };
  } finally { lock.releaseLock(); }
}
function sugDelete_(b) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const f = findSug_(b.id);
    if (!f) return { ok: false, error: 'not_found' };
    f.sh.deleteRow(f.row);
    return { ok: true };
  } finally { lock.releaseLock(); }
}

/* ── 접속기록 (하루 한 줄) ── */
function hitSheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(HIT_SHEET);
  if (!sh) {
    sh = ss.insertSheet(HIT_SHEET);
    sh.getRange('A:A').setNumberFormat('@');                                  // 날짜를 글자 그대로 둬요
    sh.appendRow(HIT_HEAD);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HIT_HEAD.length).setFontWeight('bold').setBackground('#A9EBD9');
  }
  return sh;
}
const day_ = d => d instanceof Date ? Utilities.formatDate(d, 'Asia/Seoul', 'yyyy-MM-dd') : String(d || '');
function hit_(b) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { ok: false, error: 'busy' };
  try {
    if (!count_('hit' + Math.floor(Date.now() / 60000), HIT_PER_MIN, 120)) return { ok: false, error: 'busy' };
    const sh = hitSheet_(), today = day_(new Date()), last = sh.getLastRow(), first = b.first === true ? 1 : 0;
    if (last > 1) {
      const r = sh.getRange(last, 1, 1, 3).getValues()[0];
      if (day_(r[0]) === today) {
        sh.getRange(last, 2, 1, 2).setValues([[Number(r[1] || 0) + first, Number(r[2] || 0) + 1]]);
        return { ok: true };
      }
    }
    sh.getRange(last + 1, 1, 1, 3).setValues([[today, first, 1]]);
    return { ok: true };
  } finally { lock.releaseLock(); }
}
function hitStats_() {
  const sh = hitSheet_(), n = sh.getLastRow() - 1;
  const days = n < 1 ? [] : sh.getRange(2, 1, n, 3).getValues().map(r => ({ d: day_(r[0]), v: Number(r[1] || 0), h: Number(r[2] || 0) }));
  const sum = list => list.reduce((a, x) => ({ v: a.v + x.v, h: a.h + x.h }), { v: 0, h: 0 });
  const now = Date.now(), today = day_(new Date(now)), from = day_(new Date(now - 6 * 86400000));
  return { ok: true, today: sum(days.filter(x => x.d === today)), week: sum(days.filter(x => x.d >= from)), total: sum(days), since: days.length ? days[0].d : '' };
}

/* ── 비밀번호 여러 번 틀리면 15분 잠금 ── */
function tooMany_() { return Number(CacheService.getScriptCache().get('fails') || 0) >= 8; }
function fail_() {
  const c = CacheService.getScriptCache();
  c.put('fails', String(Number(c.get('fails') || 0) + 1), 900);
}
function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
