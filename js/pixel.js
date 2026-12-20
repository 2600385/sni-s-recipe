// 도트 장면: 정원(입장)과 레시피 하우스(홈)
// 아이소메트릭 상자를 픽셀 단위로 칠한 뒤 색마다 path 하나로 묶어 SVG로 내보낸다.
(function () {

const COMMON = {
  p_t: '#FFD9E8', p_th: '#FFF3F8', p_r1: '#FFD3E5', p_r: '#FFC2DA', p_r2: '#F7AACB', p_l: '#F2A2C4', p_l2: '#E38DB4', p_ld: '#D47BA5', p_rp: '#FFCCE0', p_rb: '#EE9CBF', p_ph: '#FFE1EE', p_rs: '#B8628A', p_o: '#6B2F4E', p_ol: '#C25C8A',
  w_t: '#FFFFFF', w_th: '#FFFFFF', w_r1: '#FFFDFB', w_r: '#FFF3EF', w_r2: '#F4E1E7', w_l: '#EEDBE2', w_l2: '#E3CBD5', w_ld: '#D7BAC7', w_rp: '#FFF9F7', w_rb: '#E9C6D5', w_ph: '#FFFFFF', w_rs: '#C98AA6', w_o: '#6B2F4E', w_ol: '#C98AA6',
  g_t: '#FFE58A', g_th: '#FFF4C2', g_r1: '#FFE27A', g_r: '#FFD24A', g_r2: '#F2BA2E', g_l: '#F0B83A', g_l2: '#E0A42A', g_ld: '#CC9020', g_rp: '#FFDD66', g_rb: '#D9A030', g_ph: '#FFF0A8', g_rs: '#A8741A', g_o: '#6B3F12', g_ol: '#C08A26',
  m_t: '#E6FAF1', m_r: '#C9F0DF', m_l: '#B5E8D2', m_o: '#2F5E4E', m_ol: '#6FBFA0',
  k_t: '#EAF5FF', k_r: '#CBE6FF', k_l: '#B6DAFA', k_o: '#2F4F7A', k_ol: '#7FAEE0',
  y_t: '#FFF8D6', y_r: '#FFEFA8', y_l: '#FBE38A', y_o: '#6B5212', y_ol: '#D9B54A',
  v_t: '#F2EDFF', v_r: '#DDD2FB', v_l: '#CFC1F7', v_o: '#4A3A7A', v_ol: '#9C88E0',
  b_t: '#E8B98A', b_r: '#C98A55', b_l: '#B07440', b_o: '#5A3418', b_ol: '#9A6236',
  c_t: '#FFFFFF', c_r: '#F6F1FF', c_l: '#E9E0FB', c_o: '#B9A9EC', c_ol: '#D6CBF6',
  s_r: '#2E3A6B', gl: '#FFFFFF', kn: '#FFD24A', hd: '#FF6FA5',
  mg1: '#8DB8EE', mg2: '#7FD3B4', mg3: '#FFB347', c1: '#7FE0B5', c2: '#FF8FB8', c3: '#FFE27A', gem: '#7FD3F0',
  rib: '#FF6FA5', ribk: '#D6457F', nt1: '#FFF3A6', nt2: '#FFD6E5', nt3: '#CFF2E2',
  fl1: '#FF8FB8', fl2: '#FFE27A', fl3: '#FFFFFF', fl4: '#C7A6F5',
  bK: '#6B2F4E', bP: '#FFB3D0', bI: '#FFE3EE', bE: '#3A2340', bM: '#FFE9F1', bN: '#3A2340', bB: '#FF7FAE',
  aH: '#8A4B2A', aS: '#FFE3CF', aE: '#3A2550', aC: '#FF9FB8', aD: '#FF9CC2', ad: '#F07AA8', aL: '#FFFFFF', aT: '#FFD24A', aJ: '#7FD3F0', aB: '#B0477A', aK: '#4A2B3E'
};
const GARDEN_COLORS = Object.assign({}, COMMON, {
  fA: '#C98A55', fB: '#B87A48', gA: '#A8E39A', gB: '#98D88A', pA: '#F4E9DC', pB: '#E6D8C6',
  q_t: '#FFB0B8', q_r: '#FF8C9A', q_l: '#E8707E', q_o: '#6B2232', q_ol: '#C04A5A',
  n_t: '#B5EC9E', n_r: '#7FD06E', n_l: '#5DB853', n_o: '#2C5E2A', n_ol: '#4F9E48', cl: '#FFFFFF'
});
const HOUSE_COLORS = Object.assign({}, COMMON, {
  fA: '#E8B98A', fB: '#DDA978', hA: '#FFFFFF', hB: '#D9F3E8', cA: '#FFE3EE', cB: '#FFD3E5', v_l: '#C9B8F5',
  q_t: '#FF9E9E', q_r: '#FF8080', q_l: '#E86464', q_o: '#6B2232', q_ol: '#C04A5A',
  n_t: '#9BE08A', n_r: '#6FCB66', n_l: '#58B552', n_o: '#2C5E2A', n_ol: '#4F9E48', star: '#FFFFFF'
});

const W = 256, H = 160;
const FLAT = { m: 1, k: 1, y: 1, v: 1, b: 1, q: 1, n: 1, c: 1 };
const inPoly = (px, py, poly) => {
  let c = false;
  for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
    const xa = poly[a][0], ya = poly[a][1], xb = poly[b][0], yb = poly[b][1];
    if ((ya > py) !== (yb > py) && px < (xb - xa) * (py - ya) / (yb - ya) + xa) c = !c;
  }
  return c;
};
const dith = (x, y) => (x + y) % 2 === 0;
const mirror = (half, w) => half.map((hr) => { const r = (hr + '            ').slice(0, w); return r + r.split('').reverse().join(''); });
const HEART = ['XX.XX', 'XXXXX', '.XXX.', '..X..'];
const SPARK = ['.G.', 'GGG', '.G.'];
const BEAR = mirror(['.KK...', 'KIPKKK', 'KPPPPP', 'KPEPPP', 'KBPMMN', '.KPMMM', '..KKKK'], 6);
const BEARMAP = { K: 'bK', I: 'bI', P: 'bP', E: 'bE', B: 'bB', M: 'bM', N: 'bN' };
const AV = mirror(['...TJ', '..KHH', '.KHHH', 'KHHSS', 'KHSES', 'KHSCS', '.KHSS', '.KKDL', '..KDD', '.KDDD', 'KDDdD', 'KLLLL', '.KKKK', '...KS', '...KB'], 5);
const AVMAP = { K: 'aK', H: 'aH', S: 'aS', E: 'aE', C: 'aC', D: 'aD', d: 'ad', L: 'aL', T: 'aT', J: 'aJ', B: 'aB' };

// 장면 하나의 픽셀판과 그리기 도구
function canvas(OX, OY) {
  const key = [], own = [], mat = [];
  for (let y = 0; y < H; y++) { key.push(new Array(W).fill(null)); own.push(new Array(W).fill(-1)); mat.push(new Array(W).fill(null)); }
  const P = (i, j, z) => [OX + 2 * (i - j), OY + (i + j) - (z || 0)];
  const inside = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  let seq = 0;
  const setPx = (x, y, k, id, m) => { if (inside(x, y)) { key[y][x] = k; own[y][x] = id; mat[y][x] = m; } };
  const stamps = [];
  const stamp = (rows, x0, y0, map) => stamps.push([rows, Math.round(x0), Math.round(y0), map]);

  // 상자: 윗면(1) · 오른쪽 앞면(2) · 왼쪽 앞면(3)을 명암 규칙대로 칠한다. detail로 면마다 무늬를 덮는다
  const box = (i, j, z, wi, dj, h, m, detail) => {
    const id = seq++;
    const g = P(i, j, 0), gx = g[0], gy = g[1];
    const y0 = gy - z - h;
    const Bk = [gx, y0], R = [gx + 2 * wi, y0 + wi], F = [gx + 2 * wi - 2 * dj, y0 + wi + dj], L = [gx - 2 * dj, y0 + dj];
    const dn = (q) => [q[0], q[1] + h];
    const tp = [Bk, R, F, L], rf = [F, R, dn(R), dn(F)], lf = [L, F, dn(F), dn(L)];
    const fm = {};
    for (let y = Math.floor(y0); y < Math.ceil(F[1] + h); y++) for (let x = Math.floor(L[0]); x < Math.ceil(R[0]); x++) {
      const cx = x + 0.5, cy = y + 0.5;
      let f = 0;
      if (inPoly(cx, cy, tp)) f = 1; else if (inPoly(cx, cy, rf)) f = 2; else if (inPoly(cx, cy, lf)) f = 3;
      if (f) fm[x + ',' + y] = f;
    }
    const fa = (x, y) => fm[x + ',' + y] || 0;
    Object.keys(fm).forEach((kk) => {
      const xy = kk.split(','); const x = +xy[0], y = +xy[1];
      const f = fm[kk], cx = x + 0.5, cy = y + 0.5;
      let tone = null;
      if (f === 1) {
        tone = detail ? detail(1, 0, 0, x, y) : null;
        if (!tone) tone = FLAT[m] ? '.t' : ((fa(x, y + 1) === 2 || fa(x, y + 1) === 3) ? '.th' : '.t');
      } else if (f === 2) {
        const s = (cx - F[0]) / 2, t = cy - (F[1] - s);
        tone = detail ? detail(2, s, t, x, y) : null;
        if (!tone) {
          if (FLAT[m]) tone = '.r';
          else if (h < 14) tone = t < h * 0.3 ? '.r1' : (t > h * 0.75 ? '.r2' : '.r');
          else {
            const b1 = h * 0.16, b2 = h * 0.7;
            tone = t < b1 - 1.5 ? '.r1' : t < b1 + 1.5 ? (dith(x, y) ? '.r1' : '.r') : t > b2 + 1.5 ? '.r2' : t > b2 - 1.5 ? (dith(x, y) ? '.r2' : '.r') : '.r';
          }
        }
      } else {
        const u = (cx - L[0]) / 2, t = cy - (L[1] + u);
        tone = detail ? detail(3, u, t, x, y) : null;
        if (!tone) {
          if (FLAT[m]) tone = '.l';
          else if (fa(x + 1, y) === 2) tone = '.ld';
          else if (t > h * 0.55 + 1.5) tone = '.l2';
          else if (t > h * 0.55 - 1.5) tone = dith(x, y) ? '.l2' : '.l';
          else tone = '.l';
        }
      }
      setPx(x, y, tone[0] === '.' ? m + '_' + tone.slice(1) : tone, id, m);
    });
    return { Bk: Bk, R: R, F: F, L: L };
  };
  const polyFill = (pts, m, toneFn) => {
    const id = seq++;
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
    for (let y = Math.floor(Math.min.apply(null, ys)); y < Math.ceil(Math.max.apply(null, ys)); y++) for (let x = Math.floor(Math.min.apply(null, xs)); x < Math.ceil(Math.max.apply(null, xs)); x++) {
      if (inPoly(x + 0.5, y + 0.5, pts)) setPx(x, y, m + '_' + toneFn(x, y), id, m);
    }
  };
  const disc = (c, r, m) => {
    const id = seq++;
    for (let y = Math.floor(c[1] - r); y <= Math.ceil(c[1] + r); y++) for (let x = Math.floor(c[0] - r); x <= Math.ceil(c[0] + r); x++) {
      const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1];
      if (dx * dx + dy * dy <= r * r) setPx(x, y, m + '_' + (dx + dy < -r * 0.6 ? 't' : (dx + dy > r * 0.5 ? 'l' : 'r')), id, m);
    }
  };
  // 바닥 무늬: 상자 윗면 위에 색만 덮는다 (외곽선 계산에서는 바닥판 상자로 친다)
  const floor = (i0, i1, j0, j1, fn) => {
    const c = [P(i0, j0), P(i1, j0), P(i1, j1), P(i0, j1)];
    const xs = c.map((q) => q[0]), ys = c.map((q) => q[1]);
    for (let y = Math.floor(Math.min.apply(null, ys)); y < Math.ceil(Math.max.apply(null, ys)); y++) for (let x = Math.floor(Math.min.apply(null, xs)); x < Math.ceil(Math.max.apply(null, xs)); x++) {
      const di = (x + 0.5 - OX) / 2, sm = y + 0.5 - OY;
      const i = (di + sm) / 2, j = (sm - di) / 2;
      if (i >= i0 && i < i1 && j >= j0 && j < j1 && inside(x, y)) key[y][x] = fn(i, j, x, y);
    }
  };

  // 외곽선(바깥은 진하게, 빛 받는 위·왼쪽은 부드럽게) → 도장 → 색별 path
  const render = (colors, extra, label) => {
    const okey = key.map((row) => row.slice());
    const nb = (xx, yy) => (inside(xx, yy) ? own[yy][xx] : -1);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const id = own[y][x]; if (id < 0) continue;
      const eU = nb(x, y - 1) < 0, eL = nb(x - 1, y) < 0, eD = nb(x, y + 1) < 0, eR = nb(x + 1, y) < 0;
      const behind = [nb(x, y - 1), nb(x - 1, y), nb(x, y + 1), nb(x + 1, y)].some((n) => n >= 0 && n < id);
      let k = null;
      if (eU || eL || eD || eR) k = ((eU || eL) && !eD) ? 'ol' : 'o';
      else if (behind && id > 0) k = 'ol';
      if (k) okey[y][x] = mat[y][x] + '_' + k;
    }
    stamps.forEach((st) => st[0].forEach((row, dy) => row.split('').forEach((c2, dx) => {
      const x = st[1] + dx, y = st[2] + dy;
      if (c2 !== '.' && st[3][c2] && inside(x, y)) okey[y][x] = st[3][c2];
    })));
    const paths = Object.assign({}, extra || {});
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const k = okey[y][x]; if (k && colors[k]) paths[k] = (paths[k] || '') + 'M' + x + ' ' + y + 'h1v1h-1z';
    }
    return `<svg class="px-art" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" role="img" aria-label="${label}">`
      + Object.keys(paths).map((k) => `<path d="${paths[k]}" fill="${colors[k]}"/>`).join('') + '</svg>';
  };
  return { P: P, box: box, polyFill: polyFill, disc: disc, floor: floor, stamp: stamp, render: render };
}

// 화면 좌표(픽셀판) → 장면 위 비율(%)
const pct = (q) => ({ x: +(q[0] / W * 100).toFixed(2), y: +(q[1] / H * 100).toFixed(2) });

// ---------- ① 정원 ----------
function garden() {
  const c = canvas(128, 34);
  const { P, box, polyFill, disc, floor, stamp } = c;
  const heartAt = (q) => stamp(HEART, q[0] - 2, q[1] - 1, { X: 'hd' });
  const L = {};

  box(-1, -1, -6, 62, 62, 6, 'b');
  const onPath = (i, j) => i >= 27 && i < 33 && j >= 24;
  const bed = (i, j) => ((i >= 23 && i < 27) || (i >= 33 && i < 37)) && j >= 30 && j < 54;
  floor(0, 60, 0, 60, (i, j) => {
    if (onPath(i, j)) return ((Math.floor(i / 2) + Math.floor(j / 2)) % 2 === 0) ? 'pA' : 'pB';
    if (bed(i, j)) return ((Math.floor(i) + Math.floor(j)) % 2 === 0) ? 'fA' : 'fB';
    return ((Math.floor(i / 3) + Math.floor(j / 3)) % 2 === 0) ? 'gA' : 'gB';
  });
  const tree = (i, j) => {
    box(i, j, 0, 1, 1, 7, 'b');
    const q = P(i + 0.5, j + 0.5, 15);
    disc(q, 7, 'n');
    disc([q[0] - 6, q[1] + 3], 4.5, 'n');
    disc([q[0] + 6, q[1] + 3], 4.5, 'n');
  };
  tree(3, 8);
  tree(52, 6);

  // 레시피 하우스: 앞문 · 창문 · 핑크 지붕
  box(10, 4, 0, 36, 20, 30, 'w', (f, a, t) => {
    if (f === 3) {
      const u = a;
      if (t > 27.5) return 'p_rb';
      if (u >= 17.5 && u <= 22.5 && t >= 13) {
        if (u >= 18.6 && u <= 21.4 && t >= 15.5 && t <= 19) return 'k_t';
        if (u >= 20.6 && u < 21.3 && t >= 22 && t < 23) return 'kn';
        return (u < 18.2 || u > 21.8 || t < 14) ? 'p_rb' : 'b_r';
      }
      for (const wn of [[4, 10], [26, 32]]) {
        if (u >= wn[0] && u <= wn[1] && t >= 8 && t <= 19) {
          if (t > 17) return 'p_r';
          if (u < wn[0] + 0.8 || u > wn[1] - 0.8 || t < 9 || t > 16.2) return 'p_t';
          if (Math.abs(u - (wn[0] + wn[1]) / 2) < 0.4 || Math.abs(t - 12.6) < 0.5) return 'p_t';
          if (u < wn[0] + 2 && t < 10.5) return 'gl';
          return 'k_t';
        }
      }
      if (t % 3 < 0.7) return '.ld';
      return null;
    }
    if (f === 2) {
      if (t > 27.5) return 'p_rb';
      if (a >= 6 && a <= 14 && t >= 8 && t <= 17) {
        if (a < 6.8 || a > 13.2 || t < 9 || t > 16.2 || Math.abs(a - 10) < 0.4) return 'p_t';
        return 'k_t';
      }
      if (t % 3 < 0.7) return '.r2';
      return null;
    }
    return null;
  });
  polyFill([P(9, 3, 29), P(47, 3, 29), P(47, 14, 44), P(9, 14, 44)], 'q', () => 'l');
  box(36, 8, 36, 3, 3, 12, 'q');
  polyFill([P(46, 4, 30), P(46, 24, 30), P(46, 14, 44)], 'w', () => 'r');
  disc(P(46, 14, 36.5), 2.6, 'k');
  polyFill([P(9, 25, 29), P(47, 25, 29), P(47, 14, 44), P(9, 14, 44)], 'q', (x, y) => ((Math.floor((y - x * 0.5) / 3) % 2 === 0) ? 'r' : 't'));
  heartAt(P(28, 19.5, 37));
  for (let i = 12; i < 46; i += 4) if (i < 25 || i > 34) disc(P(i, 25.5, 2), 2.6, 'n');

  for (let j = 0; j <= 56; j += 4) box(58, j, 0, 1, 1, 6, 'w');
  box(58, 0, 3.5, 1, 58, 1, 'w');
  tree(4, 30);
  tree(52, 30);
  tree(4, 45);
  tree(52, 46);

  // 우편함 (비밀 레시피를 넣는 곳)
  box(37, 55, 0, 1, 1, 8, 'b');
  const mb = box(36, 54, 8, 3, 2, 4, 'p');
  heartAt([mb.F[0] + 2, mb.F[1] - 1 + 2]);
  stamp(['FF', 'F.', 'F.'], mb.R[0] - 1, mb.R[1] - 4, { F: 'hd' });
  L.mail = pct(P(37.5, 55, 16));

  const me = P(30, 54, 0);
  stamp(AV, me[0] - 5, me[1] - 15, AVMAP);
  L.me = pct([me[0], me[1] - 16]);

  for (let i = 0; i <= 24; i += 4) box(i, 58, 0, 1, 1, 6, 'w');
  for (let i = 36; i <= 56; i += 4) box(i, 58, 0, 1, 1, 6, 'w');
  box(0, 58, 3.5, 26, 1, 1, 'w');
  box(34, 58, 3.5, 24, 1, 1, 'w');
  const g1 = box(25, 58, 0, 1.5, 1.5, 10, 'p');
  const g2 = box(33, 58, 0, 1.5, 1.5, 10, 'p');
  heartAt([g1.Bk[0], g1.Bk[1] - 2]);
  heartAt([g2.Bk[0], g2.Bk[1] - 2]);

  const FL = ['.P.', 'PCP', '.P.'];
  let n = 0;
  for (let j = 31; j < 53; j += 3) {
    [24.5, 35.5].forEach((i) => {
      const q = P(i, j, 0);
      stamp(FL, q[0] - 1, q[1] - 2, { P: ['fl1', 'fl4', 'fl3', 'fl1'][n % 4], C: 'fl2' });
      n++;
    });
  }
  [[8, 20], [18, 40], [44, 36], [48, 20], [14, 52], [46, 52]].forEach((ij, k) => {
    const q = P(ij[0], ij[1], 0);
    stamp(FL, q[0] - 1, q[1] - 2, { P: ['fl1', 'fl4', 'fl3'][k % 3], C: 'fl2' });
  });

  let cl = '';
  const CLOUD = ['...GGG.....', '..GGGGG.GG.', 'GGGGGGGGGGG', '.GGGGGGGGG.'];
  [[18, 30], [196, 14], [222, 40], [150, 6]].forEach((q) => CLOUD.forEach((row, dy) => row.split('').forEach((ch, dx) => { if (ch === 'G') cl += 'M' + (q[0] + dx) + ' ' + (q[1] + dy) + 'h1v1h-1z'; })));

  return { svg: c.render(GARDEN_COLORS, { cl: cl }, '도트로 그린 정원. 울타리와 대문, 꽃길, 나무, 핑크 우편함 뒤로 업무 레시피 집이 있어요'), labels: L };
}

// ---------- ② 레시피 하우스: 둥둥 뜬 방 네 개 ----------
function house() {
  const c = canvas(128, 36);
  const { P, box, disc, floor, stamp } = c;
  const heartAt = (q) => stamp(HEART, q[0] - 2, q[1] - 1, { X: 'hd' });
  const bearOn = (b) => stamp(BEAR, (b.Bk[0] + b.F[0]) / 2 - 6, (b.Bk[1] + b.F[1]) / 2 - 5, BEARMAP);
  const L = {}, Rm = {};

  // 벽 조각: 문 구멍(gaps)을 비우고, deco로 창문·액자를 그린다
  const segs = (a, b, gaps) => {
    const out = []; let cur = a;
    (gaps || []).forEach((g) => { if (g[0] > cur) out.push([cur, g[0]]); cur = g[1]; });
    if (cur < b) out.push([cur, b]);
    return out;
  };
  const wallJ = (i0, i1, j, h, m, gaps, deco) => segs(i0, i1, gaps).forEach((sg) => box(sg[0], j - 1, 0, sg[1] - sg[0], 1, h, m, (f, u, t) => {
    if (f !== 3) return null;
    const d = deco ? deco(sg[0] + u, t) : null;
    if (d) return d;
    if (t > h - 2) return 'w_r';
    return Math.floor((sg[0] + u) / 1.5) % 2 === 0 ? '.l' : '.t';
  }));
  const wallI = (j0, j1, i, h, m, gaps, deco) => segs(j0, j1, gaps).forEach((sg) => box(i - 1, sg[0], 0, 1, sg[1] - sg[0], h, m, (f, s, t) => {
    if (f !== 2) return null;
    const jw = sg[1] - s;
    const d = deco ? deco(jw, t) : null;
    if (d) return d;
    if (t > h - 2) return 'w_r';
    return Math.floor(jw / 1.5) % 2 === 0 ? '.r' : '.t';
  }));
  const room = (i0, j0, n, slabM, floorFn) => {
    box(i0, j0, -8, n, n, 8, slabM);
    floor(i0, i0 + n, j0, j0 + n, floorFn);
  };
  const bridge = (i0, j0, wi, dj) => {
    box(i0, j0, -3, wi, dj, 3, 'b');
    floor(i0, i0 + wi, j0, j0 + dj, (i, j) => ((wi > dj ? Math.floor(i) : Math.floor(j)) % 2 === 0 ? 'fA' : 'fB'));
  };
  const wood = (i, j) => (Math.floor((i - j) / 3) % 2 === 0 ? 'fA' : 'fB');

  [[P(0, 22, -12), 9], [P(-4, 18, -14), 6], [P(22, 0, -12), 8], [P(52, 30, -12), 8], [P(56, 26, -16), 6], [P(30, 52, -12), 9], [P(26, 56, -16), 6], [P(52, 52, -12), 10], [P(46, 56, -16), 7], [P(56, 46, -16), 7]].forEach((q) => disc(q[0], q[1], 'c'));
  let star = '';
  [[20, 14], [44, 34], [230, 18], [212, 40], [14, 96], [244, 104], [64, 8], [188, 6], [100, 140], [160, 146]].forEach((s) => { star += 'M' + s[0] + ' ' + s[1] + 'h1v1h-1zM' + (s[0] - 1) + ' ' + (s[1] + 1) + 'h3v1h-3zM' + s[0] + ' ' + (s[1] + 2) + 'h1v1h-1z'; });

  // 주방: 곰 냉장고 = 레시피 노트
  room(0, 0, 22, 'v', (i, j) => ((Math.floor(i / 2) + Math.floor(j / 2)) % 2 === 0 ? 'hA' : 'hB'));
  wallJ(0, 22, 0, 26, 'm', null, (iw, t) => {
    if (iw >= 11 && iw <= 18 && t >= 6 && t <= 15) return (iw < 11.8 || iw > 17.2 || t < 7 || t > 14 || Math.abs(iw - 14.5) < 0.4) ? 'w_t' : 'k_t';
    return null;
  });
  wallI(0, 22, 0, 26, 'm');
  box(-1, -1, 0, 1, 1, 26, 'm');
  const fr = box(1, 3, 0, 4, 7, 30, 'w', (f, s, t) => {
    if (f !== 2) return null;
    if (t > 28) return '.rb';
    if (t >= 11 && t < 12) return '.rb';
    if (s >= 5.6 && s < 6.2 && ((t >= 3 && t < 9) || (t >= 14 && t < 23))) return (t < 4 || (t >= 14 && t < 15)) ? 'gl' : 'kn';
    if (s >= 2 && s < 3 && t >= 15 && t < 16) return 'mg1';
    if (s >= 3.4 && s < 4.2 && t >= 18 && t < 19) return 'mg2';
    if (s >= 1.6 && s < 2.4 && t >= 21 && t < 22) return 'mg3';
    return null;
  });
  bearOn(fr);
  heartAt([fr.F[0] + 7, fr.F[1] - 3.5 + 6]);
  L.fridge = pct(P(3, 7, 38));
  box(1, 11, 0, 4, 9, 11, 'w', (f, s, t) => {
    if (f !== 2) return null;
    for (const pn of [[1, 4], [5, 8]]) if (s >= pn[0] && s <= pn[1] && t >= 2 && t <= 9) {
      if (Math.abs(s - (pn[0] + pn[1]) / 2) < 0.6 && t >= 3 && t < 4) return 'kn';
      return (t < 3 || s < pn[0] + 0.6) ? '.rb' : (t > 8 || s > pn[1] - 0.6 ? '.ph' : '.rp');
    }
    return null;
  });
  box(1, 11, 11, 4, 9, 2, 'p');
  box(11, 11, 0, 5, 5, 8, 'w');
  stamp(['.C.', 'PPP', 'WWW'], P(13.5, 13.5, 12)[0] - 1, P(13.5, 13.5, 12)[1] - 1, { C: 'hd', P: 'nt2', W: 'gl' });
  Rm.kitchen = pct(P(22, 0, 32));

  bridge(8, 22, 6, 8);
  bridge(22, 8, 8, 6);

  // 보물창고: 보물상자 = 툴 주머니
  room(30, 0, 22, 'v', wood);
  wallJ(30, 52, 0, 22, 'y');
  wallI(0, 22, 30, 22, 'y', [[8, 14]]);
  box(29, -1, 0, 1, 1, 22, 'y');
  box(46, 2, 0, 4, 4, 5, 'b');
  box(46, 2, 5, 4, 4, 4, 'b');
  box(33, 15, 0, 4, 4, 5, 'b');
  const chest = box(40, 8, 0, 6, 8, 7, 'g', (f, s) => (f === 2 && ((s >= 1.6 && s < 2.4) || (s >= 5.6 && s < 6.4)) ? '.rb' : null));
  const lid = box(40, 8, 7, 6, 8, 3, 'p');
  heartAt([chest.F[0] + 8, chest.F[1] - 4 + 2]);
  stamp(['G'], (lid.Bk[0] + lid.F[0]) / 2, (lid.Bk[1] + lid.F[1]) / 2, { G: 'gem' });
  stamp(['G'], (lid.Bk[0] + lid.F[0]) / 2 - 6, (lid.Bk[1] + lid.F[1]) / 2 + 2, { G: 'gem' });
  const cp = P(43, 12, 18);
  stamp(SPARK, cp[0] - 12, cp[1] - 2, { G: 'gl' });
  stamp(SPARK, cp[0] + 10, cp[1] - 6, { G: 'gl' });
  stamp(SPARK, cp[0] - 1, cp[1] - 10, { G: 'gl' });
  L.chest = pct(P(43, 12, 18));
  Rm.vault = pct(P(52, 0, 30));

  // 침실: 곰 옷장
  room(0, 30, 22, 'v', (i, j) => ((Math.floor(i / 2) + Math.floor(j / 2)) % 2 === 0 ? 'cA' : 'cB'));
  wallJ(0, 22, 30, 22, 'p', [[8, 14]]);
  wallI(30, 52, 0, 22, 'p', null, (jw, t) => {
    if (jw >= 44 && jw <= 49 && t >= 5 && t <= 12) return (jw < 44.8 || jw > 48.2 || t < 6 || t > 11) ? 'g_r' : 'w_t';
    return null;
  });
  box(-1, 29, 0, 1, 1, 22, 'p');
  heartAt(P(0, 46.5, 22 - 8.5));
  const wd = box(1, 32, 0, 4, 9, 32, 'p', (f, s, t) => {
    if (f !== 2) return null;
    if (t > 29) return t < 30 ? '.ph' : '.rb';
    if (Math.abs(s - 4.5) < 0.5) return '.rs';
    if (t >= 14 && t < 16 && ((s > 3.4 && s < 4) || (s > 5 && s < 5.6))) return t < 15 ? 'gl' : 'kn';
    for (const pn of [[0.8, 3.9, 3, 13], [5.1, 8.2, 3, 13], [0.8, 3.9, 17, 27], [5.1, 8.2, 17, 27]]) if (s >= pn[0] && s <= pn[1] && t >= pn[2] && t <= pn[3]) {
      if (t < pn[2] + 1 || s < pn[0] + 0.6) return '.rb';
      if (t > pn[3] - 1 || s > pn[1] - 0.6) return '.ph';
      if (t < pn[2] + 5 && Math.abs((t - pn[2]) + (s - pn[0]) * 2 - 4) < 0.8) return 'gl';
      return '.rp';
    }
    return null;
  });
  bearOn(wd);
  stamp(['XX.XX', 'XXOXX', 'XX.XX'], (wd.Bk[0] + wd.F[0]) / 2 + 3, (wd.Bk[1] + wd.F[1]) / 2 - 7, { X: 'rib', O: 'ribk' });
  heartAt([wd.F[0] + 4.7, wd.F[1] - 2.3 + 7]);
  heartAt([wd.F[0] + 13.3, wd.F[1] - 6.7 + 7]);
  L.wardrobe = pct(P(3, 36.5, 40));
  box(10, 41, 0, 9, 10, 5, 'p');
  box(10.5, 41.5, 5, 8, 9, 2, 'w');
  box(11, 42, 7, 7, 2, 2, 'w');
  box(10.5, 45, 7, 8, 5.5, 1.5, 'p');
  heartAt(P(14.5, 48, 9));
  Rm.bedroom = pct(P(0, 52, -10));

  bridge(22, 38, 8, 6);
  bridge(38, 22, 6, 8);

  // 거실: 곰귀 모니터(현황판) · 성공사례 액자 · 할 일 게시판 · 스니
  room(30, 30, 22, 'v', wood);
  wallJ(30, 52, 30, 18, 'k', [[38, 44]]);
  wallI(30, 52, 30, 18, 'k', [[38, 44]], (jw, t) => {
    for (const f2 of [[31.5, 36], [46, 50.5]]) if (jw >= f2[0] && jw <= f2[1] && t >= 3 && t <= 10) return (jw < f2[0] + 0.8 || jw > f2[1] - 0.8 || t < 4 || t > 9) ? 'g_r' : 'w_t';
    return null;
  });
  box(29, 29, 0, 1, 1, 18, 'k');
  heartAt(P(30, 33.75, 18 - 6.5));
  heartAt(P(30, 48.25, 18 - 6.5));
  L.gallery = pct(P(30, 41, 22));
  box(44, 31, 0, 7, 3, 8, 'p', (f, u, t) => {
    if (f !== 3) return null;
    if (t >= 1.5 && t <= 6.5 && u >= 0.6 && u <= 6.4) {
      if (Math.abs(u - 3.5) < 0.6 && t >= 3.5 && t < 4.5) return 'kn';
      return (t < 2.5 || u < 1.2) ? '.rb' : (t > 5.5 || u > 5.8 ? '.ph' : '.rp');
    }
    return null;
  });
  const mon = box(45.5, 31.3, 8, 4, 1.5, 7, 'w', (f, u, t) => {
    if (f !== 3) return null;
    if (u >= 0.5 && u <= 3.5 && t >= 1 && t <= 5.5) {
      if (u < 1.2 && t < 2.4) return 'gl';
      if (u >= 1.3 && u < 1.8 && t > 3) return 'c1';
      if (u >= 2.1 && u < 2.6 && t > 2) return 'c2';
      if (u >= 2.9 && u < 3.4 && t > 3.8) return 'c3';
      return 's_r';
    }
    return null;
  });
  [0.2, 0.8].forEach((r) => {
    const ex = mon.Bk[0] + (mon.R[0] - mon.Bk[0]) * r, ey = mon.Bk[1] + (mon.R[1] - mon.Bk[1]) * r;
    stamp(['.KK.', 'KPPK', 'KIPK'], ex - 2, ey - 3, { K: 'bK', P: 'bP', I: 'bI' });
  });
  L.monitor = pct(P(47.5, 32, 22));
  box(46, 37, 0, 1, 1, 4, 'g');
  box(45, 36, 4, 3, 3, 2, 'w');
  box(45, 38.6, 6, 3, 0.8, 5, 'w');
  box(33, 44, 0, 1, 5, 13, 'b', (f, s, t) => {
    if (f !== 2) return null;
    if (s > 0.6 && s < 4.4 && t > 1 && t < 8) {
      if (s >= 0.9 && s < 2.2 && t >= 1.8 && t < 4.4) return 'nt1';
      if (s >= 2.6 && s < 4 && t >= 2.4 && t < 5) return 'nt2';
      if (s >= 1.4 && s < 3.2 && t >= 5.2 && t < 7.6) return 'nt3';
      return 'b_t';
    }
    return null;
  });
  L.board = pct(P(33.5, 46.5, 15));
  box(48, 47, 0, 2, 2, 4, 'q');
  stamp(['.NN.', 'NNNN', 'NNNN', '.NN.'], P(49, 48, 8)[0] - 2, P(49, 48, 8)[1] - 2, { N: 'n_r' });
  const me = P(42, 43, 0);
  stamp(AV, me[0] - 5, me[1] - 15, AVMAP);
  L.me = pct([me[0], me[1] - 16]);
  Rm.living = pct(P(52, 52, -10));

  return { svg: c.render(HOUSE_COLORS, { star: star }, '도트로 그린 업무 레시피 하우스. 주방, 보물창고, 침실, 거실 네 방이 공중에 떠 있고 나무 다리로 이어져 있어요'), labels: L, rooms: Rm };
}

// 한 번 그린 장면은 다시 계산하지 않는다
const cache = {};
window.SNIPixel = {
  garden: () => cache.garden || (cache.garden = garden()),
  house: () => cache.house || (cache.house = house())
};
})();
