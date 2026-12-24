// Pure TypeScript port of the vanilla Excel formula engine from apps/web/public/game/index.html.
// Zero DOM access and zero module-level mutable state; all sheet state flows via parameters.

export type CellPrimitive = string | number | boolean;
export type CellMap = Record<string, CellPrimitive | null | undefined>;
export type NamedRangeMap = Record<string, [string] | [string, string]>;

export interface RangeValue {
  range: CellPrimitive[];
  c1: number;
  c2: number;
  r1: number;
  r2: number;
}

export type EvalValue = CellPrimitive | RangeValue;

export interface SheetContext {
  cells: CellMap;
  names?: NamedRangeMap;
  spill?: Record<string, CellPrimitive>;
  spillErr?: Record<string, number>;
}

export interface SpillResult {
  spill: Record<string, CellPrimitive>;
  spillErr: Record<string, number>;
}

export type SafeCellResult = CellPrimitive | { err: string };

interface Token {
  k: 's' | 'n' | 'b' | 'f' | 'r' | 'nm' | 'o';
  v: string | number | boolean;
}

type AstNode =
  | { lit: CellPrimitive }
  | { ref: string }
  | { rng: [string, string] }
  | { fn: string; g: AstNode[] }
  | { arr: CellPrimitive[][] }
  | { op: 'neg'; a: AstNode }
  | { op: Exclude<string, 'neg'>; a: AstNode; b: AstNode };

const MAX_DEPTH = 30;
const DAY_MS = 864e5;
const EXCEL_EPOCH = Date.UTC(1899, 11, 30);

const SCALAR_FNS = new Set([
  'LEFT', 'RIGHT', 'MID', 'LEN', 'ABS', 'INT', 'ROUND', 'ROUNDUP', 'ROUNDDOWN',
  'WEEKDAY', 'YEAR', 'MONTH', 'DAY', 'TRIM', 'UPPER', 'LOWER', 'PROPER',
  'SUBSTITUTE', 'TEXT', 'MOD', 'FIND', 'SEARCH', 'EOMONTH',
]);

const CRITERIA_FNS = new Set(['COUNTIF', 'SUMIF', 'AVERAGEIF']);

const BULAN_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export function isNum(v: unknown): v is number {
  return typeof v === 'number';
}

export function isRange(v: unknown): v is RangeValue {
  return typeof v === 'object' && v !== null && Array.isArray((v as RangeValue).range);
}

export function normF(input: unknown, isFormula = false): string {
  const s = String(input).replace(/[\u201C\u201D\u201E\u201F\u2033\uFF02]/g, '"');
  if (!isFormula && s[0] !== '=') return s;
  let out = '';
  let inQuote = false;
  let braceDepth = 0;
  for (const c of s) {
    if (c === '"') inQuote = !inQuote;
    else if (!inQuote && c === '{') braceDepth++;
    else if (!inQuote && c === '}') braceDepth--;
    out += !inQuote && !braceDepth && c === ';' ? ',' : c;
  }
  return out;
}

export function tokenize(src: string, names: NamedRangeMap = {}): Token[] {
  const s = normF(src, true);
  const tokens: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    const rest = s.slice(i);
    if (c === ' ') {
      i++;
      continue;
    }
    if (c === '"') {
      const j = s.indexOf('"', i + 1);
      if (j < 0) throw '#ERROR!';
      tokens.push({ k: 's', v: s.slice(i + 1, j) });
      i = j + 1;
      continue;
    }
    let m = rest.match(/^\d+(\.\d+)?%?/);
    if (m) {
      tokens.push({ k: 'n', v: m[0].endsWith('%') ? parseFloat(m[0]) / 100 : parseFloat(m[0]) });
      i += m[0].length;
      continue;
    }
    m = rest.match(/^(TRUE|FALSE|BENAR|SALAH)(?![A-Za-z0-9(])/i);
    if (m) {
      tokens.push({ k: 'b', v: /^(TRUE|BENAR)$/i.test(m[0]) });
      i += m[0].length;
      continue;
    }
    m = rest.match(/^[A-Za-z][A-Za-z0-9.]*(?=\s*\()/);
    if (m) {
      tokens.push({ k: 'f', v: m[0].toUpperCase() });
      i += m[0].length;
      continue;
    }
    m = rest.match(/^\$?([A-Za-z])\$?(\d+)(?![A-Za-z0-9_])/);
    if (m) {
      tokens.push({ k: 'r', v: m[1].toUpperCase() + m[2] });
      i += m[0].length;
      continue;
    }
    m = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/);
    if (m && names[m[0].toUpperCase()]) {
      tokens.push({ k: 'nm', v: m[0].toUpperCase() });
      i += m[0].length;
      continue;
    }
    if (m) throw '#NAME?';
    m = rest.match(/^(<=|>=|<>|[-+*/&=<>(),:{};])/);
    if (m) {
      tokens.push({ k: 'o', v: m[0] });
      i += m[0].length;
      continue;
    }
    throw '#ERROR!';
  }
  return tokens;
}

export function expandRange(a: string, b: string): string[] {
  const c1 = a.charCodeAt(0);
  const c2 = b.charCodeAt(0);
  const r1 = +a.slice(1);
  const r2 = +b.slice(1);
  const out: string[] = [];
  for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
    for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
      out.push(String.fromCharCode(c) + r);
    }
  }
  return out;
}

function toNum(v: unknown): number {
  if (v === '' || v == null) return 0;
  if (typeof v === 'boolean') return v ? 1 : 0;
  if (isNum(v)) return v;
  if (isRange(v)) throw '#VALUE!';
  const n = Number(v);
  if (Number.isNaN(n)) throw '#VALUE!';
  return n;
}

function toStr(v: unknown): string {
  return typeof v === 'boolean' ? (v ? 'TRUE' : 'FALSE') : String(v);
}

function compare(a: EvalValue, b: EvalValue, op: string): boolean {
  let x: EvalValue = a;
  let y: EvalValue = b;
  if (x === '') x = isNum(y) ? 0 : '';
  if (y === '') y = isNum(x) ? 0 : '';
  if (!(isNum(x) && isNum(y))) {
    x = toStr(x).toLowerCase();
    y = toStr(y).toLowerCase();
  }
  if (op === '=') return x === y;
  if (op === '<>') return x !== y;
  if (op === '<') return x < y;
  if (op === '>') return x > y;
  if (op === '<=') return x <= y;
  return x >= y;
}

function collectNums(args: EvalValue[]): number[] {
  const out: number[] = [];
  for (const a of args) {
    if (isRange(a)) {
      for (const x of a.range) {
        if (isNum(x)) out.push(x);
      }
    } else {
      out.push(toNum(a));
    }
  }
  return out;
}

function makeCriteria(raw: EvalValue): (x: CellPrimitive) => boolean {
  let op = '=';
  let cr: EvalValue = raw;
  if (typeof cr === 'string') {
    const m = cr.match(/^(<=|>=|<>|<|>|=)(.*)$/);
    if (m) {
      op = m[1];
      cr = m[2];
    }
    if (cr !== '' && !Number.isNaN(Number(cr))) {
      cr = Number(cr);
    } else if ((op === '=' || op === '<>') && /[*?]/.test(cr)) {
      const pattern = cr
        .replace(/[.+^${}()|[\]\\]/g, '\\$&')
        .replace(/\*/g, '.*')
        .replace(/\?/g, '.');
      const re = new RegExp(`^${pattern}$`, 'i');
      return (x) => x !== '' && (op === '=' ? re.test(toStr(x)) : !re.test(toStr(x)));
    }
  }
  return (x) => x !== '' && compare(x, cr, op);
}

export function rowsOf(R: RangeValue): CellPrimitive[][] {
  const nr = R.r2 - R.r1 + 1;
  const nc = R.c2 - R.c1 + 1;
  const out: CellPrimitive[][] = [];
  for (let r = 0; r < nr; r++) {
    const row: CellPrimitive[] = [];
    for (let c = 0; c < nc; c++) row.push(R.range[c * nr + r]);
    out.push(row);
  }
  return out;
}

function makeArray(rows: CellPrimitive[][]): RangeValue {
  const nr = rows.length;
  const nc = nr ? rows[0].length : 0;
  const range: CellPrimitive[] = [];
  for (let c = 0; c < nc; c++) {
    for (let r = 0; r < nr; r++) range.push(rows[r][c]);
  }
  return { range, c1: 0, c2: nc - 1, r1: 1, r2: nr };
}

function sortCompare(x: CellPrimitive, y: CellPrimitive): number {
  if (x === '' && y === '') return 0;
  if (x === '') return 1;
  if (y === '') return -1;
  if (isNum(x) && isNum(y)) return x - y;
  if (isNum(x)) return -1;
  if (isNum(y)) return 1;
  return String(x).localeCompare(String(y), 'id', { sensitivity: 'base', numeric: true });
}

function isTruthy(c: EvalValue): boolean {
  return typeof c === 'boolean' ? c : toNum(c) !== 0;
}

function toDate(v: unknown): Date {
  return new Date(EXCEL_EPOCH + Math.floor(toNum(v)) * DAY_MS);
}

function toSerial(d: number | Date): number {
  const ms = typeof d === 'number' ? d : d.getTime();
  return Math.round((ms - EXCEL_EPOCH) / DAY_MS);
}

function callFn(fn: string, a: EvalValue[]): EvalValue {
  const n = () => collectNums(a);
  switch (fn) {
    case 'SUM':
      return n().reduce((x, y) => x + y, 0);
    case 'AVERAGE': {
      const v = n();
      if (!v.length) throw '#DIV/0!';
      return v.reduce((x, y) => x + y, 0) / v.length;
    }
    case 'MAX': {
      const v = n();
      return v.length ? Math.max(...v) : 0;
    }
    case 'MIN': {
      const v = n();
      return v.length ? Math.min(...v) : 0;
    }
    case 'COUNT':
      return n().length;
    case 'COUNTA': {
      let k = 0;
      for (const x of a) {
        if (isRange(x)) k += x.range.filter((v) => v !== '').length;
        else k++;
      }
      return k;
    }
    case 'COUNTIF': {
      if (a.length !== 2 || !isRange(a[0])) throw '#ERROR!';
      return a[0].range.filter(makeCriteria(a[1])).length;
    }
    case 'SUMIF':
    case 'AVERAGEIF': {
      if (a.length < 2 || !isRange(a[0])) throw '#ERROR!';
      const sr = a[2] && isRange(a[2]) ? a[2].range : a[0].range;
      const ok = makeCriteria(a[1]);
      const v: number[] = [];
      a[0].range.forEach((x, i) => {
        if (ok(x) && isNum(sr[i])) v.push(sr[i]);
      });
      if (fn === 'SUMIF') return v.reduce((x, y) => x + y, 0);
      if (!v.length) throw '#DIV/0!';
      return v.reduce((x, y) => x + y, 0) / v.length;
    }
    case 'VLOOKUP': {
      if (a.length < 3 || !isRange(a[1])) throw '#ERROR!';
      const R = a[1];
      const nr = R.r2 - R.r1 + 1;
      const nc = R.c2 - R.c1 + 1;
      const col = toNum(a[2]);
      if (col < 1 || col > nc) throw '#REF!';
      const exact = a.length > 3 && !isTruthy(a[3]);
      const key = a[0];
      const at = (r: number, c: number) => R.range[c * nr + r];
      if (exact) {
        for (let r = 0; r < nr; r++) {
          if (compare(at(r, 0), key, '=')) return at(r, col - 1);
        }
        throw '#N/A';
      }
      let hit = -1;
      for (let r = 0; r < nr; r++) {
        const v = at(r, 0);
        if (v === '') continue;
        if (compare(v, key, '<=')) hit = r;
        else break;
      }
      if (hit < 0) throw '#N/A';
      return at(hit, col - 1);
    }
    case 'NOT':
      return !isTruthy(a[0]);
    case 'MAXIFS':
    case 'MINIFS': {
      if (!a[0] || !isRange(a[0])) throw '#ERROR!';
      const pairs: Array<[CellPrimitive[], (x: CellPrimitive) => boolean]> = [];
      for (let k = 1; k < a.length; k += 2) {
        const rng = a[k];
        if (!rng || !isRange(rng) || k + 1 >= a.length) throw '#ERROR!';
        if (rng.range.length !== a[0].range.length) throw '#VALUE!';
        pairs.push([rng.range, makeCriteria(a[k + 1])]);
      }
      const v: number[] = [];
      a[0].range.forEach((x, i) => {
        if (isNum(x) && pairs.every(([r, ok]) => ok(r[i]))) v.push(x);
      });
      return v.length ? (fn === 'MAXIFS' ? Math.max(...v) : Math.min(...v)) : 0;
    }
    case 'RANK':
    case 'RANK.EQ': {
      if (a.length < 2 || !isRange(a[1])) throw '#ERROR!';
      const x = toNum(a[0]);
      const v = a[1].range.filter(isNum);
      const asc = a.length > 2 && toNum(a[2]) !== 0;
      if (!v.includes(x)) throw '#N/A';
      return 1 + v.filter((y) => (asc ? y < x : y > x)).length;
    }
    case 'LARGE':
    case 'SMALL': {
      if (a.length < 2) throw '#ERROR!';
      const v = collectNums([a[0]]).sort((x, y) => (fn === 'LARGE' ? y - x : x - y));
      const k = toNum(a[1]);
      if (k < 1 || k > v.length || k !== Math.floor(k)) throw '#NUM!';
      return v[k - 1];
    }
    case 'MOD': {
      const x = toNum(a[0]);
      const y = toNum(a[1]);
      if (y === 0) throw '#DIV/0!';
      return x - y * Math.floor(x / y);
    }
    case 'INT':
      return Math.floor(toNum(a[0]));
    case 'ABS':
      return Math.abs(toNum(a[0]));
    case 'FIND':
    case 'SEARCH': {
      if (a.length < 2) throw '#ERROR!';
      let w = toStr(a[1]);
      let q = toStr(a[0]);
      const st = a.length > 2 ? toNum(a[2]) : 1;
      if (st < 1) throw '#VALUE!';
      if (fn === 'SEARCH') {
        w = w.toLowerCase();
        q = q.toLowerCase();
      }
      const idx = w.indexOf(q, st - 1);
      if (idx < 0) throw '#VALUE!';
      return idx + 1;
    }
    case 'TEXTJOIN': {
      if (a.length < 3) throw '#ERROR!';
      const dl = toStr(a[0]);
      const ig = isTruthy(a[1]);
      const parts: string[] = [];
      for (const x of a.slice(2)) {
        const vs = isRange(x) ? x.range : [x];
        for (const v of vs) {
          if (!(ig && v === '')) parts.push(toStr(v));
        }
      }
      return parts.join(dl);
    }
    case 'CONCAT': {
      const parts: string[] = [];
      for (const x of a) {
        for (const v of isRange(x) ? x.range : [x]) parts.push(toStr(v));
      }
      return parts.join('');
    }
    case 'WEEKDAY': {
      const w = toDate(a[0]).getUTCDay();
      const t = a.length > 1 ? toNum(a[1]) : 1;
      if (t === 2) return w === 0 ? 7 : w;
      if (t === 3) return w === 0 ? 6 : w - 1;
      return w + 1;
    }
    case 'WORKDAY': {
      let x = Math.floor(toNum(a[0]));
      let nDays = toNum(a[1]);
      const holidays = new Set(
        a[2] && isRange(a[2]) ? a[2].range.filter(isNum) : a[2] != null ? [toNum(a[2])] : [],
      );
      const sg = nDays < 0 ? -1 : 1;
      nDays = Math.abs(nDays);
      while (nDays > 0) {
        x += sg;
        const w = toDate(x).getUTCDay();
        if (w !== 0 && w !== 6 && !holidays.has(x)) nDays--;
      }
      return x;
    }
    case 'HLOOKUP': {
      if (a.length < 3 || !isRange(a[1])) throw '#ERROR!';
      const R = rowsOf(a[1]);
      const row = toNum(a[2]);
      if (row < 1 || row > R.length) throw '#REF!';
      const top = R[0];
      const exact = a.length > 3 && !isTruthy(a[3]);
      if (exact) {
        const c = top.findIndex((x) => compare(x, a[0], '='));
        if (c < 0) throw '#N/A';
        return R[row - 1][c];
      }
      let hit = -1;
      for (let c = 0; c < top.length; c++) {
        if (top[c] === '') continue;
        if (compare(top[c], a[0], '<=')) hit = c;
        else break;
      }
      if (hit < 0) throw '#N/A';
      return R[row - 1][hit];
    }
    case 'COUNTBLANK': {
      if (!a[0] || !isRange(a[0])) throw '#ERROR!';
      return a[0].range.filter((v) => v === '').length;
    }
    case 'UNIQUE': {
      if (!a[0] || !isRange(a[0])) throw '#ERROR!';
      const seen = new Set<string>();
      const out: CellPrimitive[][] = [];
      for (const w of rowsOf(a[0])) {
        if (w.every((v) => v === '')) continue;
        const k = w.map((v) => toStr(v).toLowerCase()).join('\u0001');
        if (!seen.has(k)) {
          seen.add(k);
          out.push(w);
        }
      }
      if (!out.length) throw '#CALC!';
      return makeArray(out);
    }
    case 'FILTER': {
      if (a.length < 2 || !a[0] || !isRange(a[0])) throw '#ERROR!';
      const R = rowsOf(a[0]);
      const inc = a[1] && isRange(a[1]) ? a[1].range : [a[1] as CellPrimitive];
      if (inc.length !== R.length) throw '#VALUE!';
      const out = R.filter((_, i) => {
        const c = inc[i];
        return typeof c === 'boolean' ? c : c !== '' && toNum(c) !== 0;
      });
      if (!out.length) {
        if (a.length > 2) return a[2];
        throw '#CALC!';
      }
      return makeArray(out);
    }
    case 'SORT': {
      if (!a[0] || !isRange(a[0])) throw '#ERROR!';
      const R = rowsOf(a[0]).filter((w) => !w.every((v) => v === ''));
      const ci = (a.length > 1 && a[1] !== '' ? toNum(a[1]) : 1) - 1;
      const dir = a.length > 2 && toNum(a[2]) === -1 ? -1 : 1;
      if (ci < 0 || ci >= (R[0] || []).length) throw '#VALUE!';
      R.sort((x, y) => sortCompare(x[ci], y[ci]) * dir);
      return makeArray(R);
    }
    case 'LEFT':
      return toStr(a[0]).slice(0, a.length > 1 ? toNum(a[1]) : 1);
    case 'RIGHT': {
      const t = toStr(a[0]);
      const k = a.length > 1 ? toNum(a[1]) : 1;
      return k ? t.slice(-k) : '';
    }
    case 'MID': {
      if (a.length < 3) throw '#ERROR!';
      const st = toNum(a[1]);
      if (st < 1) throw '#VALUE!';
      return toStr(a[0]).slice(st - 1, st - 1 + toNum(a[2]));
    }
    case 'LEN':
      return toStr(a[0]).length;
    case 'TRIM':
      return toStr(a[0]).trim().replace(/ +/g, ' ');
    case 'UPPER':
      return toStr(a[0]).toUpperCase();
    case 'LOWER':
      return toStr(a[0]).toLowerCase();
    case 'PROPER':
      return toStr(a[0])
        .toLowerCase()
        .replace(/(^|[^a-z])([a-z])/g, (_, p: string, ch: string) => p + ch.toUpperCase());
    case 'XLOOKUP': {
      if (a.length < 3 || !isRange(a[1]) || !isRange(a[2])) throw '#ERROR!';
      const idx = a[1].range.findIndex((x) => compare(x, a[0], '='));
      if (idx < 0) {
        if (a.length > 3) return a[3];
        throw '#N/A';
      }
      const L1 = a[1];
      const R2 = a[2];
      const lnr = L1.r2 - L1.r1 + 1;
      const lnc = L1.c2 - L1.c1 + 1;
      const rnr = R2.r2 - R2.r1 + 1;
      const rnc = R2.c2 - R2.c1 + 1;
      if (lnr === 1 && lnc > 1 && rnr > 1 && rnc === lnc) {
        return makeArray(rowsOf(R2).map((w) => [w[idx]]));
      }
      if (lnc === 1 && lnr > 1 && rnc > 1 && rnr === lnr) {
        return makeArray([rowsOf(R2)[idx]]);
      }
      if (idx >= R2.range.length) throw '#VALUE!';
      return R2.range[idx];
    }
    case 'SUMIFS':
    case 'COUNTIFS': {
      const pairs: Array<[CellPrimitive[], (x: CellPrimitive) => boolean]> = [];
      let sr: RangeValue | null = null;
      let k = 0;
      if (fn === 'SUMIFS') {
        if (!isRange(a[0])) throw '#ERROR!';
        sr = a[0];
        k = 1;
      }
      for (; k < a.length; k += 2) {
        const rng = a[k];
        if (!rng || !isRange(rng) || k + 1 >= a.length) throw '#ERROR!';
        pairs.push([rng.range, makeCriteria(a[k + 1])]);
      }
      const len = pairs[0][0].length;
      let tot = 0;
      let cnt = 0;
      for (let i = 0; i < len; i++) {
        if (pairs.every(([r, ok]) => ok(r[i]))) {
          cnt++;
          if (sr) {
            const val = sr.range[i];
            if (isNum(val)) tot += val;
          }
        }
      }
      return fn === 'SUMIFS' ? tot : cnt;
    }
    case 'INDEX': {
      const R = a[0];
      if (!R || !isRange(R)) throw '#ERROR!';
      const nr = R.r2 - R.r1 + 1;
      const nc = R.c2 - R.c1 + 1;
      let r = toNum(a[1]);
      let c = a.length > 2 ? toNum(a[2]) : 1;
      if (a.length < 3 && nr === 1) {
        c = r;
        r = 1;
      }
      if (r === 0 && c >= 1 && c <= nc) return makeArray(rowsOf(R).map((w) => [w[c - 1]]));
      if (c === 0 && r >= 1 && r <= nr) return makeArray([rowsOf(R)[r - 1]]);
      if (r < 1 || r > nr || c < 1 || c > nc) throw '#REF!';
      return R.range[(c - 1) * nr + (r - 1)];
    }
    case 'MATCH': {
      if (a.length < 2 || !isRange(a[1])) throw '#ERROR!';
      const v = a[1].range;
      const t = a.length > 2 ? toNum(a[2]) : 1;
      if (t === 0) {
        const idx = v.findIndex((x) => compare(x, a[0], '='));
        if (idx < 0) throw '#N/A';
        return idx + 1;
      }
      let hit = -1;
      for (let i = 0; i < v.length; i++) {
        if (v[i] === '') continue;
        if (compare(v[i], a[0], t > 0 ? '<=' : '>=')) hit = i;
        else break;
      }
      if (hit < 0) throw '#N/A';
      return hit + 1;
    }
    case 'AVERAGEIFS': {
      if (!a[0] || !isRange(a[0])) throw '#ERROR!';
      const pairs: Array<[CellPrimitive[], (x: CellPrimitive) => boolean]> = [];
      for (let k = 1; k < a.length; k += 2) {
        const rng = a[k];
        if (!rng || !isRange(rng) || k + 1 >= a.length) throw '#ERROR!';
        pairs.push([rng.range, makeCriteria(a[k + 1])]);
      }
      const v: number[] = [];
      a[0].range.forEach((x, i) => {
        if (pairs.every(([r, ok]) => ok(r[i])) && isNum(x)) v.push(x);
      });
      if (!v.length) throw '#DIV/0!';
      return v.reduce((x, y) => x + y, 0) / v.length;
    }
    case 'SUBSTITUTE': {
      if (a.length < 3) throw '#ERROR!';
      const o = toStr(a[1]);
      return o ? toStr(a[0]).split(o).join(toStr(a[2])) : toStr(a[0]);
    }
    case 'ROUND':
    case 'ROUNDUP':
    case 'ROUNDDOWN': {
      const d = a.length > 1 ? toNum(a[1]) : 0;
      const m = 10 ** d;
      const x = toNum(a[0]) * m;
      const r =
        fn === 'ROUND'
          ? Math.sign(x) * Math.round(Math.abs(x) + 1e-9)
          : fn === 'ROUNDUP'
            ? Math.sign(x) * Math.ceil(Math.abs(x) - 1e-9)
            : Math.sign(x) * Math.floor(Math.abs(x) + 1e-9);
      return r / m;
    }
    case 'SUMPRODUCT': {
      if (!a.length || a.some((x) => !x || !isRange(x))) throw '#ERROR!';
      const ranges = a as RangeValue[];
      const len = ranges[0].range.length;
      if (ranges.some((x) => x.range.length !== len)) throw '#VALUE!';
      let t = 0;
      for (let i = 0; i < len; i++) {
        t += ranges.reduce((p, x) => {
          const val = x.range[i];
          return p * (isNum(val) ? val : 0);
        }, 1);
      }
      return t;
    }
    case 'DATE':
      return toSerial(new Date(Date.UTC(toNum(a[0]), toNum(a[1]) - 1, toNum(a[2]))));
    case 'DAY':
      return toDate(a[0]).getUTCDate();
    case 'MONTH':
      return toDate(a[0]).getUTCMonth() + 1;
    case 'YEAR':
      return toDate(a[0]).getUTCFullYear();
    case 'EOMONTH': {
      const d = toDate(a[0]);
      return toSerial(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + toNum(a[1]) + 1, 0)));
    }
    case 'NETWORKDAYS': {
      let s0 = toNum(a[0]);
      let s1 = toNum(a[1]);
      let sg = 1;
      if (s1 < s0) {
        [s0, s1] = [s1, s0];
        sg = -1;
      }
      const holidays = new Set(
        a[2] && isRange(a[2]) ? a[2].range.filter(isNum) : a[2] != null ? [toNum(a[2])] : [],
      );
      let k = 0;
      for (let x = Math.floor(s0); x <= s1; x++) {
        const w = toDate(x).getUTCDay();
        if (w !== 0 && w !== 6 && !holidays.has(x)) k++;
      }
      return k * sg;
    }
    case 'DATEDIF': {
      const d0 = toDate(a[0]);
      const d1 = toDate(a[1]);
      const u = toStr(a[2]).toUpperCase();
      if (d1 < d0) throw '#NUM!';
      if (u === 'D') return Math.round((d1.getTime() - d0.getTime()) / DAY_MS);
      let m =
        (d1.getUTCFullYear() - d0.getUTCFullYear()) * 12 + d1.getUTCMonth() - d0.getUTCMonth();
      if (d1.getUTCDate() < d0.getUTCDate()) m--;
      if (u === 'M') return m;
      if (u === 'Y') return Math.floor(m / 12);
      if (u === 'YM') return m % 12;
      if (u === 'MD') {
        let x = d1.getUTCDate() - d0.getUTCDate();
        if (x < 0) x += new Date(Date.UTC(d1.getUTCFullYear(), d1.getUTCMonth(), 0)).getUTCDate();
        return x;
      }
      if (u === 'YD') {
        let a0 = Date.UTC(d1.getUTCFullYear(), d0.getUTCMonth(), d0.getUTCDate());
        if (a0 > d1.getTime()) a0 = Date.UTC(d1.getUTCFullYear() - 1, d0.getUTCMonth(), d0.getUTCDate());
        return Math.round((d1.getTime() - a0) / DAY_MS);
      }
      throw '#NUM!';
    }
    case 'TEXT': {
      const v = a[0];
      const fm = toStr(a[1]);
      if (/[dmy]/i.test(fm) && isNum(v)) {
        const d = toDate(v);
        return fm.replace(/dddd|dd|d|mmmm|mmm|mm|m|yyyy|yy/gi, (tok) => {
          const tl = tok.toLowerCase();
          if (tl === 'dddd') return HARI_ID[d.getUTCDay()];
          if (tl === 'dd') return String(d.getUTCDate()).padStart(2, '0');
          if (tl === 'd') return String(d.getUTCDate());
          if (tl === 'mmmm') return BULAN_ID[d.getUTCMonth()];
          if (tl === 'mmm') return BULAN_ID[d.getUTCMonth()].slice(0, 3);
          if (tl === 'mm') return String(d.getUTCMonth() + 1).padStart(2, '0');
          if (tl === 'm') return String(d.getUTCMonth() + 1);
          if (tl === 'yyyy') return String(d.getUTCFullYear());
          return String(d.getUTCFullYear()).slice(2);
        });
      }
      if (isNum(v) && /0/.test(fm)) {
        const dec = (fm.split('.')[1] || '').replace(/[^0]/g, '').length;
        const x = toNum(v).toFixed(dec);
        const [ipRaw, fp] = x.split('.');
        const ip = fm.includes(',') ? ipRaw.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : ipRaw;
        return (fm.match(/^[^#0]*/) || [''])[0] + ip + (fp ? `,${fp}` : '');
      }
      return toStr(v);
    }
    default:
      throw '#NAME?';
  }
}

export function evaluateFormula(
  src: string,
  ctx: SheetContext,
  depth = 0,
  allowArray = false,
): EvalValue {
  if (depth > MAX_DEPTH) throw '#REF!';
  const names = ctx.names || {};
  const tokens = tokenize(src, names);
  let i = 0;

  const isOp = (v: string) => tokens[i]?.k === 'o' && tokens[i]?.v === v;
  const need = (v: string) => {
    if (!isOp(v)) throw '#ERROR!';
    i++;
  };

  function parseEq(): AstNode {
    const a = parseConcat();
    if (
      tokens[i]?.k === 'o' &&
      ['=', '<>', '<', '>', '<=', '>='].includes(String(tokens[i].v))
    ) {
      const op = String(tokens[i++].v);
      return { op, a, b: parseConcat() };
    }
    return a;
  }

  function parseConcat(): AstNode {
    let a = parseAdd();
    while (isOp('&')) {
      i++;
      a = { op: '&', a, b: parseAdd() };
    }
    return a;
  }

  function parseAdd(): AstNode {
    let a = parseMul();
    while (isOp('+') || isOp('-')) {
      const op = String(tokens[i++].v);
      a = { op, a, b: parseMul() };
    }
    return a;
  }

  function parseMul(): AstNode {
    let a = parseUnary();
    while (isOp('*') || isOp('/')) {
      const op = String(tokens[i++].v);
      a = { op, a, b: parseUnary() };
    }
    return a;
  }

  function parseUnary(): AstNode {
    if (isOp('-')) {
      i++;
      return { op: 'neg', a: parseUnary() };
    }
    if (isOp('+')) {
      i++;
      return parseUnary();
    }
    return parsePrimary();
  }

  function parsePrimary(): AstNode {
    const k = tokens[i++];
    if (!k) throw '#ERROR!';
    if (k.k === 'n' || k.k === 's' || k.k === 'b') return { lit: k.v };
    if (k.k === 'nm') {
      const entry = names[String(k.v)];
      return entry[1] ? { rng: [entry[0], entry[1]] } : { ref: entry[0] };
    }
    if (k.k === 'r') {
      if (isOp(':')) {
        i++;
        const k2 = tokens[i++];
        if (!k2 || k2.k !== 'r') throw '#ERROR!';
        return { rng: [String(k.v), String(k2.v)] };
      }
      return { ref: String(k.v) };
    }
    if (k.k === 'f') {
      need('(');
      const args: AstNode[] = [];
      if (!isOp(')')) {
        args.push(parseEq());
        while (isOp(',')) {
          i++;
          args.push(parseEq());
        }
      }
      need(')');
      return { fn: String(k.v), g: args };
    }
    if (k.k === 'o' && k.v === '(') {
      const v = parseEq();
      need(')');
      return v;
    }
    if (k.k === 'o' && k.v === '{') {
      const rows: CellPrimitive[][] = [[]];
      for (;;) {
        let neg = false;
        if (isOp('-')) {
          i++;
          neg = true;
        }
        const x = tokens[i++];
        if (!x || !['n', 's', 'b'].includes(x.k)) throw '#ERROR!';
        rows[rows.length - 1].push(neg ? -Number(x.v) : x.v);
        if (isOp(',')) {
          i++;
          continue;
        }
        if (isOp(';')) {
          i++;
          rows.push([]);
          continue;
        }
        need('}');
        break;
      }
      if (rows.some((r) => r.length !== rows[0].length)) throw '#VALUE!';
      return { arr: rows };
    }
    throw '#ERROR!';
  }

  const tree = parseEq();
  if (i < tokens.length) throw '#ERROR!';

  function applyBinary(op: string, x: EvalValue, y: EvalValue): CellPrimitive {
    if (['=', '<>', '<', '>', '<=', '>='].includes(op)) return compare(x, y, op);
    if (op === '&') return toStr(x) + toStr(y);
    if (op === '+') return toNum(x) + toNum(y);
    if (op === '-') return toNum(x) - toNum(y);
    if (op === '*') return toNum(x) * toNum(y);
    if (op === '/') {
      if (toNum(y) === 0) throw '#DIV/0!';
      return toNum(x) / toNum(y);
    }
    throw '#ERROR!';
  }

  function ev(n: AstNode): EvalValue {
    if ('lit' in n) return n.lit;
    if ('arr' in n) return makeArray(n.arr);
    if ('ref' in n) return evaluateCell(n.ref, ctx, depth);
    if ('rng' in n) {
      const [a, b] = n.rng;
      const c1 = Math.min(a.charCodeAt(0), b.charCodeAt(0)) - 65;
      const c2 = Math.max(a.charCodeAt(0), b.charCodeAt(0)) - 65;
      const r1 = Math.min(+a.slice(1), +b.slice(1));
      const r2 = Math.max(+a.slice(1), +b.slice(1));
      return { range: expandRange(a, b).map((id) => evaluateCell(id, ctx, depth)), c1, c2, r1, r2 };
    }
    if ('fn' in n) {
      const g = n.g;
      if (n.fn === 'IF') {
        if (g.length < 2) throw '#ERROR!';
        return isTruthy(ev(g[0])) ? ev(g[1]) : g.length > 2 ? ev(g[2]) : false;
      }
      if (n.fn === 'IFERROR') {
        if (g.length < 2) throw '#ERROR!';
        try {
          return ev(g[0]);
        } catch {
          return ev(g[1]);
        }
      }
      if (n.fn === 'AND') {
        if (!g.length) throw '#ERROR!';
        for (const x of g) if (!isTruthy(ev(x))) return false;
        return true;
      }
      if (n.fn === 'OR') {
        if (!g.length) throw '#ERROR!';
        for (const x of g) if (isTruthy(ev(x))) return true;
        return false;
      }
      if (n.fn === 'IFS') {
        if (g.length < 2 || g.length % 2) throw '#ERROR!';
        for (let k = 0; k < g.length; k += 2) {
          if (isTruthy(ev(g[k]))) return ev(g[k + 1]);
        }
        throw '#N/A';
      }
      if (n.fn === 'SWITCH') {
        if (g.length < 3) throw '#ERROR!';
        const x = ev(g[0]);
        let k = 1;
        for (; k + 1 < g.length; k += 2) {
          if (compare(x, ev(g[k]), '=')) return ev(g[k + 1]);
        }
        if (k < g.length) return ev(g[k]);
        throw '#N/A';
      }
      const av = g.map(ev);
      if (SCALAR_FNS.has(n.fn) && av.some(isRange)) {
        const sh = av.find(isRange) as RangeValue;
        const len = sh.range.length;
        if (av.some((x) => isRange(x) && x.range.length !== len)) throw '#VALUE!';
        return {
          ...sh,
          range: sh.range.map((_, k) =>
            callFn(
              n.fn,
              av.map((x) => (isRange(x) ? x.range[k] : x)),
            ) as CellPrimitive,
          ),
        };
      }
      if (CRITERIA_FNS.has(n.fn) && isRange(av[1])) {
        const sh = av[1];
        return {
          ...sh,
          range: sh.range.map((c) => callFn(n.fn, [av[0], c, ...av.slice(2)]) as CellPrimitive),
        };
      }
      if ((n.fn === 'LARGE' || n.fn === 'SMALL') && isRange(av[1])) {
        const sh = av[1];
        return {
          ...sh,
          range: sh.range.map((k) => callFn(n.fn, [av[0], k]) as CellPrimitive),
        };
      }
      return callFn(n.fn, av);
    }
    if (n.op === 'neg') {
      const x = ev(n.a);
      return isRange(x) ? { ...x, range: x.range.map((v) => -toNum(v)) } : -toNum(x);
    }
    const bin = n as { op: string; a: AstNode; b: AstNode };
    const x = ev(bin.a);
    const y = ev(bin.b);
    if (isRange(x) || isRange(y)) {
      const sh = (isRange(x) ? x : y) as RangeValue;
      if (isRange(x) && isRange(y) && x.range.length !== y.range.length) throw '#VALUE!';
      return {
        ...sh,
        range: sh.range.map((_, idx) =>
          applyBinary(n.op, isRange(x) ? x.range[idx] : x, isRange(y) ? y.range[idx] : y),
        ),
      };
    }
    return applyBinary(n.op, x, y);
  }

  const res = ev(tree);
  if (isRange(res)) {
    if (allowArray) return res;
    throw '#VALUE!';
  }
  return res;
}

export function evaluateCell(id: string, ctx: SheetContext, depth = 0): CellPrimitive {
  const raw = ctx.cells[id];
  if (raw == null || raw === '') {
    return ctx.spill && id in ctx.spill ? ctx.spill[id] : '';
  }
  if (isNum(raw)) return raw;
  if (typeof raw === 'boolean') return raw;
  if (raw[0] === '=') {
    if (ctx.spillErr?.[id]) throw '#SPILL!';
    const x = evaluateFormula(raw.slice(1), ctx, depth + 1, true);
    if (isRange(x)) return x.range.length ? x.range[0] : '';
    return x;
  }
  if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw);
  return raw;
}

export function computeSpill(cells: CellMap, names: NamedRangeMap = {}): SpillResult {
  let spill: Record<string, CellPrimitive> = {};
  let spillErr: Record<string, number> = {};
  for (let pass = 0; pass < 2; pass++) {
    const nextSpill: Record<string, CellPrimitive> = {};
    const nextErr: Record<string, number> = {};
    const ctx: SheetContext = { cells, names, spill, spillErr };
    for (const id of Object.keys(cells)) {
      const f = cells[id];
      if (
        typeof f !== 'string' ||
        f[0] !== '=' ||
        !/UNIQUE|FILTER|SORT|\{|[A-Z]\$?\d+:\$?[A-Z]/i.test(f)
      ) {
        continue;
      }
      let x: EvalValue;
      try {
        x = evaluateFormula(f.slice(1), ctx, 1, true);
      } catch {
        continue;
      }
      if (!isRange(x) || x.range.length < 2) continue;
      const rows = rowsOf(x);
      const c0 = id.charCodeAt(0);
      const r0 = +id.slice(1);
      let blocked = false;
      const tmp: Record<string, CellPrimitive> = {};
      rows.forEach((row, ri) => {
        row.forEach((v, ci) => {
          const target = String.fromCharCode(c0 + ci) + (r0 + ri);
          if (target === id) return;
          if (cells[target] != null && cells[target] !== '') blocked = true;
          tmp[target] = v;
        });
      });
      if (blocked) nextErr[id] = 1;
      else Object.assign(nextSpill, tmp);
    }
    spill = nextSpill;
    spillErr = nextErr;
  }
  return { spill, spillErr };
}

export function evaluateSafe(id: string, ctx: SheetContext): SafeCellResult {
  try {
    return evaluateCell(id, ctx);
  } catch (e) {
    return { err: typeof e === 'string' ? e : '#ERROR!' };
  }
}

export function shiftFormula(formula: string, rowDelta: number): string {
  return formula
    .split('"')
    .map((part, i) =>
      i % 2
        ? part
        : part.replace(
            /(\$?)([A-Za-z])(\$?)(\d+)/g,
            (_, absCol: string, col: string, absRow: string, row: string) =>
              absCol + col.toUpperCase() + absRow + (absRow ? row : String(+row + rowDelta)),
          ),
    )
    .join('"');
}

export function refsInFormula(formula: string): Set<string> {
  const out = new Set<string>();
  if (!formula || formula[0] !== '=') return out;
  formula.split('"').forEach((part, i) => {
    if (i % 2) return;
    for (const m of part.matchAll(/\$?([A-Za-z])\$?(\d+)(?::\$?([A-Za-z])\$?(\d+))?/g)) {
      const a = m[1].toUpperCase() + m[2];
      if (m[3]) {
        for (const id of expandRange(a, m[3].toUpperCase() + m[4])) out.add(id);
      } else {
        out.add(a);
      }
    }
  });
  return out;
}
