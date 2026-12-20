// 데이터 창구. SNI_CONFIG가 있으면 Supabase, 없으면 예시 데이터로 돈다.
// 파일을 더블클릭으로 열어도 동작하도록 모듈이 아닌 일반 스크립트로 둔다.
(function () {

// 1줄 어디 자료? (스니 제작 = 내가 만든 것, DW 공유 = 회사 자료)
const SOURCES = [
  { id: 'all', label: '전체' },
  { id: 'dw', label: 'DW 공유자료' },
  { id: 'sni', label: '내 자료' }
];

// 2줄 자료 유형 (items.kind)
const FTYPES = [
  { id: 'HTML', label: 'HTML' },
  { id: 'URL', label: 'URL' },
  { id: 'PDF', label: 'PDF' },
  { id: 'IMG', label: '이미지' },
  { id: 'DOC', label: '문서' }
];

// 3줄 자료 용도 (항목마다 여러 개 체크, items.pockets에 저장)
const POCKETS = [
  { id: 'propose', label: '제안용' },
  { id: 'manage', label: '관리용' },
  { id: 'ref', label: '업무참고용' },
  { id: 'edu', label: '교육자료' }
];

const TOOL_KINDS = [
  { id: 'HTML', label: 'HTML 툴 (배포 주소)' },
  { id: 'URL', label: 'URL 주소' },
  { id: 'PDF', label: 'PDF 파일' },
  { id: 'IMG', label: '이미지' },
  { id: 'DOC', label: '문서 (PPT·워드·한글·엑셀)' }
];

const NOTE_KINDS = [
  { id: 'LINK', label: '드라이브 링크' },
  { id: 'PPT', label: 'PPT 파일' },
  { id: 'PDF', label: 'PDF 파일' },
  { id: 'DOCX', label: '문서 파일' }
];

const ORG = { team: '신전팀', office: '사무소', division: '사업부' };
const NOTE_TABS = {
  report: { label: '보고서', subs: ORG },
  pres: { label: '발표자료', subs: ORG },
  memo: { label: '개인 노트', subs: {} }
};

const SAMPLE = [
  { id: 't1', section: 'tool', title: '일만사 수익 시뮬레이터', kind: 'HTML', url: '', mine: true, pockets: ['propose'], desc: '환자 수를 넣으면 일만사 예상 수익과 혈액검사 패키지 금액을 바로 보여줍니다.' },
  { id: 't2', section: 'tool', title: '일만사 등록 이지플래너', kind: 'HTML', url: '', mine: true, pockets: ['propose'], desc: '원장님께 일만사 수가 수입을 한눈에 보여주는 상담용 화면입니다.' },
  { id: 't3', section: 'tool', title: '검진센터 제안 브로셔', kind: 'HTML', url: '', mine: true, pockets: ['propose'], desc: '병원명과 담당자명을 입력하면 거래처 맞춤 일만사 제안 포스터가 만들어집니다.' },
  { id: 't4', section: 'tool', title: 'AX004 청구증대 툴', kind: 'HTML', url: 'https://ax004-claim-tool.netlify.app', mine: true, pockets: ['manage'], desc: '환자는 많은데 교육상담 청구가 낮은 거래처를 찾아냅니다.' },
  { id: 't5', section: 'tool', title: '청구현황 대시보드', kind: 'HTML', url: '', mine: true, pockets: ['manage'], desc: '사무소별 청구 순위, 월별 추이, 담당자별 현황을 탭으로 봅니다.' },
  { id: 't6', section: 'tool', title: '경인1 거래처 현황판', kind: 'HTML', url: '', mine: true, pockets: ['manage'], desc: '거래처별 방문 기록, 담당자 배정, 웰체크·일만사 참여 현황을 관리합니다.' },
  { id: 't7', section: 'tool', title: '예시 · 심평원 업무포털', kind: 'URL', url: '', mine: false, pockets: [], desc: '저장해 둔 외부 사이트 예시입니다. 실제 주소로 바꿔 넣으세요.' },
  { id: 't8', section: 'tool', title: '예시 · 일만사 사업 지침', kind: 'PDF', url: '', mine: false, pockets: ['ref'], desc: '저장해 둔 PDF 자료 예시입니다. 실제 파일로 바꿔 넣으세요.' },
  { id: 't10', section: 'tool', title: '예시 · 일만사 제안 BD', kind: 'PDF', url: '', mine: false, pockets: ['propose'], desc: '원장님께 드리는 일만사 소개 BD 예시입니다. 실제 파일로 바꿔 넣으세요.' },
  { id: 'n1', section: 'note', title: '웰체크를 통한 일만사 청구 TIP', kind: 'PPT', tab: 'pres', sub: 'team', date: '2026.06', url: '' },
  { id: 'n2', section: 'note', title: '7월 복기 · 8월 목표', kind: 'PPT', tab: 'pres', sub: 'office', date: '2026.07', url: '' },
  { id: 'n3', section: 'note', title: '7월 웰체크 현황 · 8월 방향', kind: 'PPT', tab: 'pres', sub: 'office', date: '2026.07', url: '' },
  { id: 'n4', section: 'note', title: '경인1~4 GAP 분석 보고서', kind: 'DOCX', tab: 'report', sub: 'division', date: '', url: '' },
  { id: 'n5', section: 'note', title: '예시 · 경인1 인수인계서', kind: 'LINK', tab: 'report', sub: 'office', date: '', url: '' },
  { id: 'n6', section: 'note', title: '예시 · 월별 피드백', kind: 'LINK', tab: 'report', sub: 'office', date: '', url: '' },
  { id: 'n7', section: 'note', title: '예시 · 일일보고 (월 묶음)', kind: 'LINK', tab: 'memo', sub: '', date: '', url: '' }
];

const SAMPLE_SECRET = [
  { id: 's1', section: 'tool', title: '예시 · 시크릿 툴', kind: 'URL', url: '', mine: true, pockets: [], secret: true, desc: '원장님 앞에서 화면을 띄울 때 보이면 안 되는 툴 예시입니다.' },
  { id: 's2', section: 'note', title: '예시 · 내부 복기 메모', kind: 'LINK', tab: 'report', sub: 'division', date: '', url: '', secret: true }
];

// ---------- 예시 모드 (미리보기용) ----------
let items = SAMPLE.slice();
let secretItems = SAMPLE_SECRET.slice();
let signedIn = false;

const demo = {
  async getSession() { return signedIn; },
  async signIn(code) {
    if (!code) throw new Error('비밀 레시피를 넣어주세요.');
    signedIn = true; // 아무 코드나 통과
  },
  async signOut() { signedIn = false; },
  lockSecret() {},
  async listItems() { return items.slice(); },
  async verifyCode(code) { if (!code) throw new Error('코드를 넣어주세요.'); },
  async unlockSecret(password) {
    if (!password) throw new Error('비밀번호를 넣어주세요.');
    return secretItems.slice();
  },
  async addItem(item, file) {
    const row = Object.assign({ id: 'x' + Date.now() }, item);
    if (file) row.url = URL.createObjectURL(file);
    if (row.lock) { await sealItem(row, row.lockCode); row.locked = true; row.sealed = row.url; row.url = ''; }
    (row.secret ? secretItems : items).unshift(row);
    return row;
  },
  async updateItem(id, item, file) {
    const old = items.concat(secretItems).find((d) => d.id === id);
    const row = Object.assign({}, old, item);
    if (file) row.url = URL.createObjectURL(file);
    items = items.filter((d) => d.id !== id);
    secretItems = secretItems.filter((d) => d.id !== id);
    (row.secret ? secretItems : items).unshift(row);
  },
  async deleteItem(id) {
    items = items.filter((d) => d.id !== id);
    secretItems = secretItems.filter((d) => d.id !== id);
  }
};

// ---------- 실제 저장소 (Supabase) ----------
const cfg = window.SNI_CONFIG || {};
const sb = !cfg.demo && cfg.url && window.supabase ? window.supabase.createClient(cfg.url, cfg.key) : null;
const BUCKET = 'files';
// 서랍 비밀번호가 확인되면 모든 요청에 실어 보내 시크릿 행을 다룰 수 있게 한다
function setSecretHeader(pw) {
  if (!sb) return;
  // 요청 헤더에는 한글을 실을 수 없어 UTF-8 → base64로 보낸다 (창고의 secret_ok가 되돌린다)
  if (pw) sb.rest.headers['x-secret-pw'] = btoa(String.fromCharCode(...new TextEncoder().encode(pw)));
  else delete sb.rest.headers['x-secret-pw'];
}

// ---------- 잠금 (링크를 코드로 암호화) ----------
const te = new TextEncoder();
const b64 = (u8) => btoa(String.fromCharCode(...u8));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function lockKey(code, salt) {
  const base = await crypto.subtle.importKey('raw', te.encode(code), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function seal(payload, code) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await lockKey(code, salt), te.encode(JSON.stringify(payload))));
  return 'enc1:' + [salt, iv, ct].map(b64).join(':');
}
async function unseal(sealed, code) {
  const [salt, iv, ct] = sealed.slice(5).split(':').map(unb64);
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await lockKey(code, salt), ct);
  return JSON.parse(new TextDecoder().decode(pt));
}
// 잠긴 항목을 풀어 { id: { url, filePath } } 로 돌려준다
async function unsealItems(list, code) {
  const out = {};
  for (const d of list.filter((x) => x.locked)) {
    try { out[d.id] = await unseal(d.sealed, code); } catch (e) { /* 다른 코드로 잠긴 항목은 건너뜀 */ }
  }
  if (sb) {
    const paths = Object.values(out).filter((x) => x.filePath).map((x) => x.filePath);
    if (paths.length) {
      const { data } = await sb.storage.from(BUCKET).createSignedUrls(paths, 3600);
      (data || []).forEach((x) => Object.values(out).forEach((o) => { if (o.filePath === x.path) o.url = x.signedUrl; }));
    }
  }
  return out;
}
async function sealItem(d, code) {
  d.url = await seal({ url: d.url || '', filePath: d.filePath || '' }, code);
  d.filePath = '';
  return d;
}

function fromRow(r) {
  return {
    id: r.id, section: r.section, title: r.title, kind: r.kind, url: r.url || '', filePath: r.file_path || '',
    body: r.body || '', desc: r.descr || '', pockets: r.pockets || [], mine: r.mine, tab: r.tab, sub: r.sub,
    date: r.doc_date || '', secret: r.secret,
    locked: (r.url || '').startsWith('enc1:'), sealed: (r.url || '').startsWith('enc1:') ? r.url : ''
  };
}
function toRow(d) {
  const r = {
    section: d.section, title: d.title, kind: d.kind, url: d.url || null, body: d.body || null, descr: d.desc || null,
    pockets: d.pockets || [], mine: !!d.mine, tab: d.tab || null, sub: d.sub || null, doc_date: d.date || null, secret: !!d.secret
  };
  if (d.filePath !== undefined) r.file_path = d.filePath || null;
  return r;
}
// 비공개 파일은 열 때 쓸 임시 주소(1시간)를 붙인다
async function withFileUrls(list) {
  const paths = list.filter((d) => d.filePath).map((d) => d.filePath);
  if (!paths.length) return list;
  const { data, error } = await sb.storage.from(BUCKET).createSignedUrls(paths, 3600);
  if (error) return list;
  const map = {};
  data.forEach((x) => { if (x.signedUrl) map[x.path] = x.signedUrl; });
  list.forEach((d) => { if (d.filePath && map[d.filePath]) d.url = map[d.filePath]; });
  return list;
}
function prepLocked(list) {
  list.forEach((d) => { if (d.locked) d.url = ''; });
  return list;
}
async function upload(file) {
  const { data: { user } } = await sb.auth.getUser();
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from(BUCKET).upload(path, file, { contentType: file.type || undefined });
  if (error) throw new Error('파일을 올리지 못했어요. 50MB 이하인지 확인해주세요.');
  return path;
}

const live = {
  async getSession() {
    const { data } = await sb.auth.getSession();
    return !!data.session;
  },
  async signIn(code) {
    if (!code) throw new Error('비밀 레시피를 넣어주세요.');
    let res;
    try {
      res = await sb.auth.signInWithPassword({ email: cfg.email, password: code });
    } catch (e) {
      throw new Error('창고에 연결하지 못했어요. 창고가 잠들었거나(Supabase에서 Resume) 회사망에서 막혔을 수 있어요.');
    }
    const error = res.error;
    if (!error) return;
    if (error.status === 429) throw new Error('너무 여러 번 시도했어요. 잠시 뒤에 다시 해주세요.');
    if (error.status === 400) throw new Error('레시피가 맞지 않아요.');
    throw new Error('창고에 연결하지 못했어요 (' + (error.status || error.name || '네트워크') + '). 창고가 잠들었거나(Supabase에서 Resume) 회사망에서 막혔을 수 있어요.');
  },
  async signOut() { setSecretHeader(''); await sb.auth.signOut(); },
  lockSecret() { setSecretHeader(''); },
  async listItems() {
    const { data, error } = await sb.from('items').select('*').eq('secret', false).order('created_at', { ascending: false });
    if (error) throw new Error('목록을 불러오지 못했어요.');
    return withFileUrls(prepLocked(data.map(fromRow)));
  },
  async verifyCode(code) {
    const { error } = await sb.auth.signInWithPassword({ email: cfg.email, password: code });
    if (error) throw new Error(error.status === 429 ? '너무 여러 번 시도했어요. 잠시 뒤에 다시 해주세요.' : '코드가 맞지 않아요.');
  },
  async unlockSecret(password) {
    if (!password) throw new Error('비밀번호를 넣어주세요.');
    const { data, error } = await sb.rpc('get_secret_items', { pw: password });
    if (error) throw new Error(error.message === 'wrong_secret_password' ? '비밀번호가 맞지 않아요.' : '서랍을 열지 못했어요.');
    setSecretHeader(password);
    return withFileUrls(data.map(fromRow));
  },
  async addItem(item, file) {
    const d = Object.assign({}, item);
    if (file) d.filePath = await upload(file);
    if (d.lock) await sealItem(d, d.lockCode);
    const { error } = await sb.from('items').insert(toRow(d));
    if (error) throw new Error(d.secret ? '시크릿으로 넣으려면 시크릿 서랍을 먼저 열어주세요.' : '저장하지 못했어요. 다시 해주세요.');
  },
  async updateItem(id, item, file, old) {
    const d = Object.assign({}, item);
    if (file) d.filePath = await upload(file);
    else if (d.filePath === undefined && old && old.locked && old.openFilePath) d.filePath = old.openFilePath;
    if (d.lock) await sealItem(d, d.lockCode);
    const { error } = await sb.from('items').update(toRow(d)).eq('id', id);
    if (error) throw new Error(d.secret ? '시크릿으로 바꾸려면 시크릿 서랍을 먼저 열어주세요.' : '고치지 못했어요. 다시 해주세요.');
    if (file && old && old.filePath) await sb.storage.from(BUCKET).remove([old.filePath]);
  },
  async deleteItem(id, old) {
    const { error } = await sb.from('items').delete().eq('id', id);
    if (error) throw new Error('지우지 못했어요. 다시 해주세요.');
    if (old && old.filePath) await sb.storage.from(BUCKET).remove([old.filePath]);
  }
};

const impl = sb ? live : demo;
const isDemo = !sb;
const getSession = () => impl.getSession();
const signIn = (code) => impl.signIn(code);
const signOut = () => impl.signOut();
const lockSecret = () => impl.lockSecret();
const listItems = () => impl.listItems();
const unlockSecret = (pw) => impl.unlockSecret(pw);
const verifyCode = (code) => impl.verifyCode(code);
const addItem = (item, file) => impl.addItem(item, file);
const updateItem = (id, item, file, old) => impl.updateItem(id, item, file, old);
const deleteItem = (id, old) => impl.deleteItem(id, old);

window.SNIData = {
  SOURCES, POCKETS, FTYPES, TOOL_KINDS, NOTE_KINDS, NOTE_TABS,
  isDemo, getSession, signIn, signOut, lockSecret, listItems, unlockSecret, verifyCode, unsealItems, addItem, updateItem, deleteItem
};
})();
