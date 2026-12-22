// Lớp "quy tắc biến đổi": thuần hàm, không phụ thuộc đồ họa. Ai làm cũng ra cùng kết quả.
import {
  TRIGRAMS, HEX_TABLE, ELEMENTS, LINE_POS, TIEU_TUC, BAT_CUNG_STEPS, BAT_CUNG_ORDER, DIR_ANGLE,
  type Trigram, type ElementId,
} from './data';

/** Mảng vạch từ dưới lên: 1 = dương, 0 = âm. */
export type Lines = number[];

export interface Hex {
  num: number;
  name: string;
  lines: Lines;
  lower: Trigram;
  upper: Trigram;
  fuxi: number;
  glyph: string;
  pure: boolean;
  fullName: string;
}

const key = (lines: Lines): string => lines.join('');
export const flip = (v: number): number => (v ? 0 : 1);

// ---------- Quẻ đơn ----------
const TRI_BY_KEY = new Map<string, Trigram>(TRIGRAMS.map((t) => [key(t.lines), t]));
export const trigramOf = (lines3: Lines): Trigram => TRI_BY_KEY.get(key(lines3))!;
export const trigramByNumber = (n: number): Trigram => TRIGRAMS[((n - 1) % 8 + 8) % 8]; // số Tiên thiên 1..8

// ---------- 64 quẻ ----------
const HEX_BY_KEY = new Map<string, Hex>();
const HEX_BY_NUM = new Map<number, Hex>();
const HEX_BY_NAME = new Map<string, Hex>();
TRIGRAMS.forEach((lower, r) => {
  TRIGRAMS.forEach((upper, c) => {
    const [name, num] = HEX_TABLE[r][c];
    const lines = [...lower.lines, ...upper.lines];
    const info: Hex = {
      num, name, lines, lower, upper,
      fuxi: r * 8 + c, // thứ tự Phục Hy / Tiên thiên: 0..63
      glyph: String.fromCodePoint(0x4dc0 + num - 1),
      pure: r === c,
      fullName: r === c ? `Thuần ${name}` : `${upper.tuongHV} ${lower.tuongHV} ${name}`,
    };
    HEX_BY_KEY.set(key(lines), info);
    HEX_BY_NUM.set(num, info);
    HEX_BY_NAME.set(name, info);
  });
});
export const hexOf = (lines: Lines): Hex => HEX_BY_KEY.get(key(lines))!;
export const hexByNum = (n: number): Hex => HEX_BY_NUM.get(n)!;
export const hexByName = (n: string): Hex => HEX_BY_NAME.get(n)!;
export const allHexByFuxi = (): Hex[] => [...HEX_BY_KEY.values()].sort((a, b) => a.fuxi - b.fuxi);

// ---------- Các phép biến ----------
export const bienHao = (lines: Lines, moving: number[]): Lines => lines.map((v, i) => (moving.includes(i) ? flip(v) : v));
export const thac = (lines: Lines): Lines => lines.map(flip);
export const tong = (lines: Lines): Lines => [...lines].reverse();
export const ho = (lines: Lines): Lines => [lines[1], lines[2], lines[3], lines[2], lines[3], lines[4]];
export const giao = (lines: Lines): Lines => [lines[3], lines[4], lines[5], lines[0], lines[1], lines[2]];

export type OpId = 'bien' | 'thac' | 'tong' | 'ho' | 'giao';
export const OPS: Record<OpId, { label: string; han: string; hint: string }> = {
  bien: { label: 'Biến hào', han: '變', hint: 'Hào động đổi chiều: lão dương thành âm, lão âm thành dương' },
  thac: { label: 'Thác',     han: '錯', hint: 'Đổi tất cả sáu hào' },
  tong: { label: 'Tổng',     han: '綜', hint: 'Lật ngược quẻ, hào 6 thành hào 1' },
  ho:   { label: 'Hỗ',       han: '互', hint: 'Hào 2–3–4 làm quẻ dưới, hào 3–4–5 làm quẻ trên' },
  giao: { label: 'Giao',     han: '交', hint: 'Đổi chỗ quẻ trên và quẻ dưới' },
};
export function applyOp(op: OpId, lines: Lines, moving: number[] = []): Lines {
  switch (op) {
    case 'bien': return bienHao(lines, moving);
    case 'thac': return thac(lines);
    case 'tong': return tong(lines);
    case 'ho': return ho(lines);
    case 'giao': return giao(lines);
  }
}

// ---------- Hào và vị trí ----------
export function lineName(i: number, v: number): string {
  const pos = LINE_POS[i];
  const t = v ? 'cửu' : 'lục';
  if (i === 0) return `Sơ ${t}`;
  if (i === 5) return `Thượng ${t}`;
  return `${t[0].toUpperCase()}${t.slice(1)} ${pos.toLowerCase()}`;
}
export const isChinhVi = (i: number, v: number): boolean => (v === 1) === (i % 2 === 0); // dương ở hào lẻ (1,3,5), âm ở hào chẵn
export const isTrung = (i: number): boolean => i === 1 || i === 4;
export const UNG_PAIRS: [number, number][] = [[0, 3], [1, 4], [2, 5]];
export const ungOf = (lines: Lines): { a: number; b: number; co: boolean }[] =>
  UNG_PAIRS.map(([a, b]) => ({ a, b, co: lines[a] !== lines[b] }));

export interface TyThuaEntry { a: number; b: number; than: boolean; thua: 'thuan' | 'nghich' | null }
// Tỷ: hai hào kề nhau; khác loại thì thân. Thừa (承): âm ngay dưới dương. Thừa (乘): âm ngay trên dương.
export function tyThua(lines: Lines): TyThuaEntry[] {
  const out: TyThuaEntry[] = [];
  for (let i = 0; i < 5; i++) {
    const lo = lines[i], hi = lines[i + 1];
    const e: TyThuaEntry = { a: i, b: i + 1, than: lo !== hi, thua: null };
    if (lo === 0 && hi === 1) e.thua = 'thuan'; // âm đỡ dương
    if (lo === 1 && hi === 0) e.thua = 'nghich'; // âm cưỡi dương
    out.push(e);
  }
  return out;
}

// ---------- Tiêu tức & Bát cung ----------
export const tieuTuc = (): { month: number; i: number; hex: Hex }[] =>
  TIEU_TUC.map(([name, month], i) => ({ month, i, hex: hexByName(name) }));

const FLIP_PLAN: number[][] = [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4]];
export interface PalaceStep { step: number; stepName: string; hex: Hex }
export function palaceOf(triIdx: number): PalaceStep[] {
  const t = TRIGRAMS[triIdx];
  const pure = [...t.lines, ...t.lines];
  const seq: Lines[] = [pure.slice()];
  FLIP_PLAN.forEach((ix) => seq.push(bienHao(pure, ix)));
  const ngu = seq[5].slice();
  const duHon = ngu.slice(); duHon[3] = flip(duHon[3]); seq.push(duHon);
  const quyHon = duHon.slice(); for (let i = 0; i < 3; i++) quyHon[i] = pure[i]; seq.push(quyHon);
  return seq.map((lines, step) => ({ step, stepName: BAT_CUNG_STEPS[step], hex: hexOf(lines) }));
}
export interface PalaceInfo { palace: number; order: number; step: number; stepName: string }
let _palaceMap: Map<number, PalaceInfo> | undefined;
export function palaceMap(): Map<number, PalaceInfo> {
  if (_palaceMap) return _palaceMap;
  const m = new Map<number, PalaceInfo>();
  BAT_CUNG_ORDER.forEach((triIdx, order) => {
    palaceOf(triIdx).forEach(({ step, stepName, hex }) => m.set(hex.num, { palace: triIdx, order, step, stepName }));
  });
  _palaceMap = m;
  return m;
}

// ---------- Ngũ hành ----------
export const SINH: Record<ElementId, ElementId> = { moc: 'hoa', hoa: 'tho', tho: 'kim', kim: 'thuy', thuy: 'moc' };
export const KHAC: Record<ElementId, ElementId> = { moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim', kim: 'moc' };
export type Rel = 'ty_hoa' | 'a_sinh_b' | 'b_sinh_a' | 'a_khac_b' | 'b_khac_a';
export function relation(a: ElementId, b: ElementId): Rel {
  if (a === b) return 'ty_hoa';
  if (SINH[a] === b) return 'a_sinh_b';
  if (SINH[b] === a) return 'b_sinh_a';
  if (KHAC[a] === b) return 'a_khac_b';
  return 'b_khac_a';
}
export function relationText(aName: string, aEl: ElementId, bName: string, bEl: ElementId): string {
  const A = ELEMENTS[aEl].name, B = ELEMENTS[bEl].name;
  switch (relation(aEl, bEl)) {
    case 'a_sinh_b': return `${aName} (${A}) sinh ${bName} (${B})`;
    case 'b_sinh_a': return `${bName} (${B}) sinh ${aName} (${A})`;
    case 'a_khac_b': return `${aName} (${A}) khắc ${bName} (${B})`;
    case 'b_khac_a': return `${bName} (${B}) khắc ${aName} (${A})`;
    default: return `${aName} và ${bName} tỷ hòa (cùng ${A})`;
  }
}

// Thể và dụng (Mai Hoa): quẻ đơn không chứa hào động là thể, chứa hào động là dụng.
export interface TheDungRel { ten: string; tot: number; y: string }
const THE_DUNG: Record<Rel, TheDungRel> = {
  b_sinh_a: { ten: 'Dụng sinh thể', tot: 1, y: 'Tốt: việc đến giúp mình' },
  a_khac_b: { ten: 'Thể khắc dụng', tot: 1, y: 'Tốt: mình chế ngự được việc' },
  ty_hoa:   { ten: 'Thể dụng tỷ hòa', tot: 1, y: 'Tốt: thuận hòa' },
  a_sinh_b: { ten: 'Thể sinh dụng', tot: 0, y: 'Hao tổn: mình bỏ sức cho việc' },
  b_khac_a: { ten: 'Dụng khắc thể', tot: -1, y: 'Xấu: việc chế ngự mình' },
};
export const theDungRel = (theEl: ElementId, dungEl: ElementId): TheDungRel => THE_DUNG[relation(theEl, dungEl)];

export interface TheDungResult {
  the: Trigram;
  dung: Trigram;
  dungLower: boolean;
  main: TheDungRel;
  ho: { label: string; tri: Trigram; rel: TheDungRel }[];
  bien: { label: string; tri: Trigram; rel: TheDungRel };
}
export function theDung(lines: Lines, movingIdx: number): TheDungResult {
  const lower = trigramOf(lines.slice(0, 3)), upper = trigramOf(lines.slice(3));
  const dungLower = movingIdx < 3;
  const the = dungLower ? upper : lower;
  const dung = dungLower ? lower : upper;
  const h = ho(lines);
  const hLower = trigramOf(h.slice(0, 3)), hUpper = trigramOf(h.slice(3));
  const b = bienHao(lines, [movingIdx]);
  const bTri = trigramOf(dungLower ? b.slice(0, 3) : b.slice(3));
  return {
    the, dung, dungLower,
    main: theDungRel(the.hanh, dung.hanh),
    ho: [
      { label: 'Hỗ quái (dưới)', tri: hLower, rel: theDungRel(the.hanh, hLower.hanh) },
      { label: 'Hỗ quái (trên)', tri: hUpper, rel: theDungRel(the.hanh, hUpper.hanh) },
    ],
    bien: { label: 'Quẻ biến (phần dụng đổi)', tri: bTri, rel: theDungRel(the.hanh, bTri.hanh) },
  };
}

// ---------- Lập quẻ ----------
// Tổng 3 đồng xu (ngửa = 3, sấp = 2): 6 lão âm, 7 thiếu dương, 8 thiếu âm, 9 lão dương.
export interface LineValue { name: string; yang: number; moving: boolean; draw: string; note: string }
export const LINE_VALUE: Record<number, LineValue> = {
  6: { name: 'Lão âm', yang: 0, moving: true, draw: '▬ ✕ ▬', note: 'Âm, động: thành dương ở quẻ biến' },
  7: { name: 'Thiếu dương', yang: 1, moving: false, draw: '▬▬▬', note: 'Dương, tĩnh' },
  8: { name: 'Thiếu âm', yang: 0, moving: false, draw: '▬ ▬', note: 'Âm, tĩnh' },
  9: { name: 'Lão dương', yang: 1, moving: true, draw: '▬○▬', note: 'Dương, động: thành âm ở quẻ biến' },
};
export type Rnd = () => number;
/**
 * Nguồn ngẫu nhiên mặc định: crypto.getRandomValues (CSPRNG của trình duyệt/Node), không dùng Math.random.
 * Trả số thực đều trong [0, 1) với 53 bit ngẫu nhiên. Nếu môi trường không có crypto thì BÁO LỖI thay vì lặng lẽ dùng nguồn yếu.
 */
export const secureRandom: Rnd = () => {
  const c = globalThis.crypto;
  if (!c || typeof c.getRandomValues !== 'function') throw new Error('Môi trường không có crypto.getRandomValues — không thể gieo quẻ an toàn.');
  const b = new Uint32Array(2);
  c.getRandomValues(b);
  return (b[0] * 2097152 + (b[1] >>> 11)) / 9007199254740992; // 2^21·hi + 2^21 bit cao của lo = 53 bit
};
export const tossCoins = (rnd: Rnd = secureRandom): number[] =>
  [0, 1, 2].map(() => (rnd() < 0.5 ? 3 : 2)); // 3 = ngửa, 2 = sấp
export const sumCoins = (c: number[]): number => c[0] + c[1] + c[2];
// Cỏ thi: xác suất 6:1/16, 7:5/16, 8:7/16, 9:3/16 — 16 viên bi trong túi.
export const CO_THI_BAG: number[] = [6, ...Array(5).fill(7), ...Array(7).fill(8), ...Array(3).fill(9)];
export const drawCoThi = (rnd: Rnd = secureRandom): number => CO_THI_BAG[Math.floor(rnd() * 16)];

export interface Reading {
  lines: Lines;
  moving: number[];
  bien: Lines;
  chu: Hex;
  bienHex: Hex;
  hoHex: Hex;
  thacHex: Hex;
  tongHex: Hex;
  chuHi: ChuHi;
  values?: number[];
  maiHoa?: boolean;
  steps?: string[];
  theDung?: TheDungResult;
}

export function readingFromValues(values: number[]): Reading {
  const lines = values.map((v) => LINE_VALUE[v].yang);
  const moving = values.map((v, i) => (LINE_VALUE[v].moving ? i : -1)).filter((i) => i >= 0);
  return buildReading(lines, moving, { values });
}

export function buildReading(lines: Lines, moving: number[], extra: Partial<Reading> = {}): Reading {
  const bien = bienHao(lines, moving);
  return {
    lines, moving, bien,
    chu: hexOf(lines),
    bienHex: hexOf(bien),
    hoHex: hexOf(ho(lines)),
    thacHex: hexOf(thac(lines)),
    tongHex: hexOf(tong(lines)),
    chuHi: chuHiRule(lines, moving, bien),
    ...extra,
  };
}

// Đọc hào động theo quy tắc Chu Hi (dùng cho đồng xu và cỏ thi).
/** Một mục cần đọc: lời quẻ (thoán) hoặc lời một hào, của quẻ chủ hoặc quẻ biến. */
export interface ReadItem {
  source: 'chu' | 'bien';
  kind: 'thoan' | 'hao' | 'dungcuu' | 'dungluc';
  hex: Hex;
  line?: number; // 0..5, chỉ khi kind = 'hao'
  main: boolean; // mục được lấy làm chính theo quy tắc
  label: string;
}
export interface ChuHi { n: number; text: string; reads: ReadItem[] }

export function chuHiRule(lines: Lines, moving: number[], bien: Lines): ChuHi {
  const n = moving.length;
  const chu = hexOf(lines), bh = hexOf(bien);
  const still = [0, 1, 2, 3, 4, 5].filter((i) => !moving.includes(i));
  const nm = (i: number) => LINE_POS[i].toLowerCase();
  const L = (i: number) => `hào ${nm(i)} (${lineName(i, lines[i])})`;
  const thoan = (src: 'chu' | 'bien', main: boolean): ReadItem => ({ source: src, kind: 'thoan', hex: src === 'chu' ? chu : bh, main, label: `lời quẻ ${(src === 'chu' ? chu : bh).fullName}` });
  const hao = (src: 'chu' | 'bien', i: number, main: boolean): ReadItem => ({ source: src, kind: 'hao', hex: src === 'chu' ? chu : bh, line: i, main, label: `lời ${L(i)} của quẻ ${(src === 'chu' ? chu : bh).name}` });
  switch (n) {
    case 0: return { n, text: `Không hào nào động: đọc lời quẻ của quẻ chủ — ${chu.fullName}.`, reads: [thoan('chu', true)] };
    case 1: return { n, text: `Một hào động: đọc lời của ${L(moving[0])} trong quẻ ${chu.name}.`, reads: [hao('chu', moving[0], true)] };
    case 2: return { n, text: `Hai hào động: đọc lời của ${L(moving[0])} và ${L(moving[1])}, lấy hào trên (${nm(moving[1])}) làm chính.`, reads: [hao('chu', moving[0], false), hao('chu', moving[1], true)] };
    case 3: {
      // Dịch học khải mông, Khảo biến chiêm: 三爻變則占本卦及之卦之彖辭，即以本卦為貞，之卦為悔；前十卦主貞，後十卦主悔.
      // Theo bảng quái biến (Hồ Phương Bình chú: Càn ba hào biến 自否至恒為前十卦，自益至泰為後十卦), "mười quẻ trước" đúng là
      // những trường hợp có hào 1 động — áp chung cho mọi quẻ vì 32 bảng "悉如乾坤二卦變圖例".
      const chuMain = moving.includes(0);
      return { n, text: `Ba hào động: đọc lời quẻ của cả quẻ chủ (${chu.name}, “trinh” — gốc) và quẻ biến (${bh.name}, “hối” — ngọn); ${chuMain ? 'hào sơ có động nên lấy lời quẻ chủ làm chính' : 'hào sơ không động nên lấy lời quẻ biến làm chính'} (Dịch học khải mông: mười quẻ trước lấy quẻ chủ làm chính, mười quẻ sau lấy quẻ biến).`, reads: [thoan('chu', chuMain), thoan('bien', !chuMain)] };
    }
    case 4: return { n, text: `Bốn hào động: đọc lời của hai hào không động trong quẻ biến ${bh.name} (hào ${nm(still[0])} và ${nm(still[1])}), lấy hào dưới (${nm(still[0])}) làm chính.`, reads: [hao('bien', still[0], true), hao('bien', still[1], false)] };
    case 5: return { n, text: `Năm hào động: đọc lời của hào không động (${L(still[0])}) trong quẻ biến ${bh.name}.`, reads: [hao('bien', still[0], true)] };
    default:
      if (lines.every((v) => v === 1)) return { n, text: 'Sáu hào đều động ở Càn: đọc lời “dụng cửu”.', reads: [{ source: 'chu', kind: 'dungcuu', hex: chu, main: true, label: 'lời “dụng cửu” của quẻ Càn' }] };
      if (lines.every((v) => v === 0)) return { n, text: 'Sáu hào đều động ở Khôn: đọc lời “dụng lục”.', reads: [{ source: 'chu', kind: 'dungluc', hex: chu, main: true, label: 'lời “dụng lục” của quẻ Khôn' }] };
      return { n, text: `Sáu hào đều động: đọc lời quẻ biến — ${bh.fullName}.`, reads: [thoan('bien', true)] };
  }
}

// ---------- Mai Hoa Dịch Số ----------
const mod8 = (x: number): number => ((x % 8) + 8) % 8 || 8;
const mod6 = (x: number): number => ((x % 6) + 6) % 6 || 6;

export function maiHoaTime(p: { chiNam: number; thang: number; ngay: number; chiGio: number }): Reading {
  const { chiNam, thang, ngay, chiGio } = p;
  const s3 = chiNam + thang + ngay, s4 = s3 + chiGio;
  const up = mod8(s3), low = mod8(s4), mv = mod6(s4);
  return maiHoaBuild(up, low, mv, [
    `Quẻ trên: (${chiNam} + ${thang} + ${ngay}) = ${s3} → chia 8 dư ${up}`,
    `Quẻ dưới: (${chiNam} + ${thang} + ${ngay} + ${chiGio}) = ${s4} → chia 8 dư ${low}`,
    `Hào động: ${s4} chia 6 dư ${mv}`,
  ]);
}
export function maiHoaNumbers(a: number, b: number): Reading {
  const up = mod8(a), low = mod8(b), mv = mod6(a + b);
  return maiHoaBuild(up, low, mv, [
    `Quẻ trên: ${a} chia 8 dư ${up}`,
    `Quẻ dưới: ${b} chia 8 dư ${low}`,
    `Hào động: (${a} + ${b}) = ${a + b} chia 6 dư ${mv}`,
  ]);
}
function maiHoaBuild(upNum: number, lowNum: number, mv: number, steps: string[]): Reading {
  const up = trigramByNumber(upNum), low = trigramByNumber(lowNum);
  const lines = [...low.lines, ...up.lines];
  const r = buildReading(lines, [mv - 1], { maiHoa: true, steps });
  steps.push(`Quẻ trên là ${up.name} (số Tiên thiên ${upNum}), quẻ dưới là ${low.name} (số ${lowNum}) → ${r.chu.fullName}`);
  r.theDung = theDung(lines, mv - 1);
  return r;
}

export const chiGioOf = (hour: number): number => (Math.floor((hour + 1) / 2) % 12) + 1;
export const chiNamOf = (lunarYear: number): number => ((((lunarYear - 4) % 12) + 12) % 12) + 1;

// ---------- Sinh thành: vị trí trên vòng tròn Phục Hy ----------
// n: chỉ số 0..N-1 theo "một chia hai" (dương trước, âm sau); trả góc (độ), Nam ở trên.
export function fuxiAngle(n: number, N: number): number {
  const s = 360 / N;
  return n < N / 2 ? 90 + s * n : 90 - s * (n - N / 2 + 1);
}
export const angleOfDir = (d: string): number => DIR_ANGLE[d];
