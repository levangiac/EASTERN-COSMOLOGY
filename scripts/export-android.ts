// Xuất dữ liệu sang repo Android (EASTERN-COSMOLOGY-ANDROID) từ chính mã TypeScript của bản web:
//   1. core/src/main/resources/content/*.json   — nội dung chữ, giữ nguyên hình dạng dữ liệu TS (tuple là mảng)
//   2. core/src/test/resources/golden/*.gz      — kết quả mẫu để đối chiếu bản Kotlin
//   3. nguon-web.json                           — commit của bản web đã sinh ra từng phần trên
// Chạy: npx tsx scripts/export-android.ts [content|golden]
// Repo Android mặc định nằm cạnh repo web; ở chỗ khác thì đặt biến ANDROID_REPO=<đường dẫn>.
// Tất định: chạy lại ra cùng byte. Không sửa tay các tệp sinh ra.
// Định dạng tệp mẫu (văn bản UTF-8 nén gzip, mỗi dòng một ca):
//   lich-ngay.gz    <năm> TAB <trường> TAB giá trị từng ngày nối bằng "|" (hoặc danh sách thưa "MM-DD=giá trị" nếu tên trường có "*")
//   các tệp khác    <tên hàm> TAB <tham số: mảng JSON> TAB <kết quả: JSON>
//   Trong JSON, {"$":"TERMS/3"} nghĩa là "đúng phần tử đó của bảng tĩnh"; mọi bảng tĩnh có bản đầy đủ trong bang.gz.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { basis } from '../src/cite';
import * as data from '../src/data';
import { BOOKS as DICH_BOOKS, LINE_MEANING, TAM_PHAP, type ElementId } from '../src/data';
import { KINH_NGUON, KINH_SOAN, TU_DOAN, kinhOf, linePassage, passageOf, type Passage } from '../src/kinh';
import { LUAN_SAU, nguonCua, type DoanSau } from '../src/kinh/luan-sau';
import { DOMAINS, guessDomain, splitGiang, toneOf } from '../src/kinh/plain';
import { DUC_VIET } from '../src/kinh/thap-duc';
import * as logic from '../src/logic';
import { QUOTE_VI } from '../src/quote-vi';
import { CLAIMS, TERM_QUOTES, WORKS, type ClaimId } from '../src/sources';
import { ageVerdict, almanac, type AlmanacInput } from '../src/calendar/almanac';
import * as astro from '../src/calendar/astronomy';
import * as hd from '../src/calendar/hoangdao';
import * as jdn from '../src/calendar/jdn';
import { createLunarCalendar, newMoonJD, solarToLunarVN } from '../src/calendar/lunar-vn';
import * as ngay from '../src/calendar/ngay';
import { ACTIVITIES, ACTIVITY_RULES, OFFICERS, OFFICER_NAMES, PICKABLE, officerCites, officerOf, type Activity } from '../src/calendar/officers';
import { ELEMENT_NAMES, ENTITIES, INSTANCES, RELATION_TYPES, findRelations, instancesOf, type RelKind } from '../src/calendar/relations';
import * as sx from '../src/calendar/sexagenary';
import { TERMS, minutesFromMidnight, termsInYear } from '../src/calendar/terms';
import * as tv from '../src/calendar/tuvi';
import { BOOKS as TUVI_BOOKS, PALACE_SOURCE, STAR_SOURCE, STEP_SOURCE } from '../src/calendar/tuvi-sources';
import { NOT_INCLUDED, PALACE_INFO, STAR_INFO, VARIANTS } from '../src/calendar/tuvi-text';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ANDROID = resolve(process.env.ANDROID_REPO || join(ROOT, '../EASTERN-COSMOLOGY-ANDROID'));
if (!existsSync(join(ANDROID, 'core/build.gradle.kts'))) throw new Error(`Không thấy repo Android ở ${ANDROID}. Clone về cạnh repo web hoặc đặt ANDROID_REPO.`);
const CONTENT = join(ANDROID, 'core/src/main/resources/content');
const GOLDEN = join(ANDROID, 'core/src/test/resources/golden');
const NGUON = join(ANDROID, 'nguon-web.json');

/** Luận 64 quẻ theo Thập Dực. Căn cứ là bộ [tên nguồn, câu chữ Hán, nghĩa tiếng Việt]. `luan`: cốt lõi, tượng, thời, sáu hào. */
const luanCua = (n: number) => {
  const s = LUAN_SAU[n], l = DUC_VIET[n].luan;
  const doan = (d: DoanSau) => ({ v: d.v, can: d.can.map((c) => [nguonCua(n, c.han), c.han, c.viet]) });
  const luan = (['cotLoi', 'tuong', 'thoi', 'hao'] as const).map((k) => doan({ v: l[k].v, can: l[k].can.map((han, i) => ({ han, viet: s.nghia[k][i] })) }));
  return { luan, viSao: doan(s.viSao), hao: s.hao.map(doan), dung: s.dung && doan(s.dung), goiY: s.goiY };
};

const content: Record<string, unknown> = {
  'kinh.json': Array.from({ length: 64 }, (_, i) => kinhOf(i + 1)),
  'thap-duc.json': Array.from({ length: 64 }, (_, i) => luanCua(i + 1)),
  'lich.json': { relationTypes: RELATION_TYPES, instances: INSTANCES, officers: OFFICERS, activityRules: ACTIVITY_RULES, terms: TERMS },
  'dich.json': { tuDoan: TU_DOAN, kinhSoan: KINH_SOAN, kinhNguon: KINH_NGUON, lineMeaning: LINE_MEANING, tamPhap: TAM_PHAP, books: DICH_BOOKS },
  'tuvi.json': {
    starInfo: STAR_INFO, palaceInfo: PALACE_INFO, variants: VARIANTS, notIncluded: NOT_INCLUDED,
    books: TUVI_BOOKS, starSource: STAR_SOURCE, palaceSource: PALACE_SOURCE, stepSource: STEP_SOURCE,
  },
  'trich-dan.json': { works: WORKS, claims: CLAIMS, quoteVi: QUOTE_VI, termQuotes: TERM_QUOTES },
};

/** Thẻ HTML hay thực thể HTML lẫn trong chữ: chỉ báo, không tự bỏ. */
const HTML = /<\/?[a-zA-Z][^>]*>|&(?:[a-z]+|#\d+);/;
function findHtml(v: unknown, path: string, out: string[]): void {
  if (typeof v === 'string') { if (HTML.test(v)) out.push(`${path}: ${v}`); return; }
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { if (HTML.test(k)) out.push(`${path} (khóa): ${k}`); findHtml(x, `${path}.${k}`, out); }
}

function writeContent(): void {
  mkdirSync(CONTENT, { recursive: true });
  const html: string[] = [];
  for (const [name, data] of Object.entries(content)) {
    findHtml(data, name, html);
    const text = `${JSON.stringify(data)}\n`;
    // JSON không giữ được undefined/NaN/Map: so lại để chắc không mất gì ngoài khóa undefined
    if (/\bnull\b/.test(text.replace(/"(?:[^"\\]|\\.)*"/g, '""'))) throw new Error(`${name}: có null (NaN hoặc undefined trong mảng?)`);
    writeFileSync(join(CONTENT, name), text);
    console.log(`content/${name}  ${Buffer.byteLength(text)} byte`);
  }
  console.log(html.length ? `CHỮ CÓ THẺ HTML (${html.length}):\n${html.join('\n')}` : 'Không có thẻ hay thực thể HTML trong nội dung.');
}

// ==================== Kết quả mẫu ====================

/** Phần tử bảng tĩnh → tên tham chiếu, để tệp gọn mà so sánh vẫn chặt (bản Kotlin phải trả đúng phần tử đó). */
const REF = new Map<object, string>();
const refs = (name: string, list: readonly object[], key: (x: never, i: number) => string | number = (_x, i) => i): void =>
  list.forEach((x, i) => REF.set(x, `${name}/${key(x as never, i)}`));
refs('STEMS', sx.STEMS); refs('BRANCHES', sx.BRANCHES); refs('TERMS', TERMS); refs('OFFICERS', OFFICERS); refs('THAN_12', hd.THAN_12);
refs('TU_28', ngay.TU_28); refs('RELATION_TYPES', Object.values(RELATION_TYPES), (x: { kind: string }) => x.kind); refs('INSTANCES', INSTANCES);
refs('TRIGRAMS', data.TRIGRAMS); refs('HEX', logic.allHexByFuxi(), (x: logic.Hex) => x.num); refs('NAP_AM', tv.NAP_AM);

type Json = null | boolean | number | string | Json[] | { [k: string]: Json };
/** Đổi sang JSON: bỏ khóa undefined, Map thành đối tượng, phần tử bảng tĩnh thành tham chiếu. `top`: không rút gọn chính nó. */
function enc(v: unknown, top = false): Json {
  if (v === null || typeof v === 'boolean' || typeof v === 'string') return v;
  if (v === undefined) return null;
  if (typeof v === 'number') { if (!Number.isFinite(v)) throw new Error('số không hữu hạn'); return v; }
  if (typeof v !== 'object') throw new Error(`không mã hóa được ${typeof v}`);
  if (!top) {
    const r = REF.get(v);
    if (r) return { $: r };
    if ('idx60' in v) return { $: `PILLAR/${(v as sx.Pillar).idx60}` };
  }
  if (Array.isArray(v)) return v.map((x) => enc(x));
  const ents: [string, unknown][] = v instanceof Map ? [...v].map(([k, x]) => [String(k), x]) : Object.entries(v);
  return Object.fromEntries(ents.filter(([, x]) => x !== undefined).map(([k, x]) => [k, enc(x)]));
}
/** Như enc nhưng không dùng tham chiếu cho các phần tử ở lớp ngoài cùng của bảng. */
const table = (v: unknown): Json => Array.isArray(v) ? v.map((x) => enc(x, true))
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x, true)])) : enc(v, true);

class Cases {
  lines: string[] = [];
  add(fn: string, args: unknown[], result: unknown, raw?: Json): void { this.lines.push(`${fn}\t${JSON.stringify(enc(args))}\t${JSON.stringify(raw ?? enc(result))}`); }
}
function save(name: string, lines: string[]): void {
  const text = `${lines.join('\n')}\n`;
  const gz = gzipSync(text, { level: 9 });
  gz.fill(0, 4, 8); gz[9] = 255; // mtime = 0, hệ điều hành = "không rõ": chạy lại ở đâu cũng cùng phần đầu
  writeFileSync(join(GOLDEN, name), gz);
  console.log(`golden/${name}  ${gz.length} byte nén, ${Buffer.byteLength(text)} byte thô, ${lines.length} dòng`);
}
const range = (a: number, b: number, step = 1): number[] => { const o: number[] = []; for (let i = a; i <= b; i += step) o.push(i); return o; };
const p2 = (n: number): string => String(n).padStart(2, '0');
const ELS: ElementId[] = ['moc', 'hoa', 'tho', 'kim', 'thuy'];
const [J0, J1] = [jdn.jdnOf(1901, 1, 1), jdn.jdnOf(2099, 12, 31)];

/** Bảng tĩnh, chép đủ mọi trường. */
function goldenBang(): string[] {
  const c = new Cases();
  const t = (o: Record<string, unknown>) => { for (const [k, v] of Object.entries(o)) c.add(k, [], null, table(v)); };
  t({
    STEMS: sx.STEMS, BRANCHES: sx.BRANCHES, TERMS, OFFICERS, OFFICER_NAMES, ACTIVITIES, ACTIVITY_RULES, PICKABLE, THAN_12: hd.THAN_12, TU_28: ngay.TU_28,
    ELEMENT_NAMES, ENTITIES, RELATION_TYPES, INSTANCES, WEEKDAYS: jdn.WEEKDAYS,
    NAP_AM: tv.NAP_AM, PALACES: tv.PALACES, STARS: tv.STARS, HOA: tv.HOA, TU_HOA: tv.TU_HOA, CUC: tv.CUC, LOC_TON: tv.LOC_TON, KHOI_VIET: tv.KHOI_VIET,
    THIEN_MA: tv.THIEN_MA, HOA_LINH_START: tv.HOA_LINH_START, TRIET: tv.TRIET, THAI_TUE_RING: tv.THAI_TUE_RING, BAC_SI_RING: tv.BAC_SI_RING, CO_QUA: tv.CO_QUA,
    TIEU_HAN_START: tv.TIEU_HAN_START, TRUONG_SINH: tv.TRUONG_SINH, TRUONG_SINH_START: tv.TRUONG_SINH_START, MENH_CHU: tv.MENH_CHU, THAN_CHU: tv.THAN_CHU,
    ELEMENTS: data.ELEMENTS, TRIGRAMS: data.TRIGRAMS, DIR_ANGLE: data.DIR_ANGLE, HEX_TABLE: data.HEX_TABLE, LINE_POS: data.LINE_POS, TIEU_TUC: data.TIEU_TUC,
    BAT_CUNG_STEPS: data.BAT_CUNG_STEPS, BAT_CUNG_ORDER: data.BAT_CUNG_ORDER, DIA_CHI: data.DIA_CHI, OPS: logic.OPS, UNG_PAIRS: logic.UNG_PAIRS,
    LINE_VALUE: logic.LINE_VALUE, CO_THI_BAG: logic.CO_THI_BAG, SINH: logic.SINH, KHAC: logic.KHAC, DOMAINS,
    HEX: Object.fromEntries(range(1, 64).map((n) => [n, logic.hexByNum(n)])),
    PILLAR: range(0, 59).map(sx.pillarFromIdx),
  });
  return c.lines;
}

/** Mọi ngày 1901–2099, từng trường một cột để khi lệch thấy ngay trường nào. Không dùng hash. */
function goldenNgay(): { lines: string[]; special: number[] } {
  const lines: string[] = [], special: number[] = [];
  const cn = createLunarCalendar(8);
  for (let y = 1901; y <= 2099; y++) {
    const dense: Record<string, string[]> = {}, sparse: Record<string, string[]> = {};
    for (let j = jdn.jdnOf(y, 1, 1); j < jdn.jdnOf(y + 1, 1, 1); j++) {
      const c = jdn.fromJdn(j), r = almanac(c), v = r.verified, t = r.traditional, md = `${p2(c.m)}-${p2(c.d)}`;
      const put = (k: string, x: string | number) => { if (/[|\t\n]/.test(String(x))) throw new Error(`ký tự cấm trong ${k}: ${x}`); (dense[k] ??= []).push(String(x)); };
      const opt = (k: string, x: string) => { sparse[k] ??= []; if (/[|\t\n]/.test(x)) throw new Error(`ký tự cấm trong ${k}: ${x}`); if (x) sparse[k].push(`${md}=${x}`); };
      const idx = (ps: sx.Pillar[]) => ps.map((p) => p.idx60).join(',');
      put('jdn', v.jdn); put('thu', v.weekday);
      put('am.ngaythang', `${v.lunar.day}/${v.lunar.month}${v.lunar.leap ? 'n' : ''}`); put('am.nam', v.lunar.year);
      put('namTiet', v.baziYear); put('canchi.nam', v.year.idx60); put('canchi.thang', v.month.idx60); put('canchi.ngay', v.day.idx60);
      const jie = (x: typeof v.month_.jie) => `${x.def.idx}@${x.vn.y}-${x.vn.m}-${x.vn.d}`;
      put('thangTiet', `${v.month_.branch} ${jie(v.month_.jie)} ${jie(v.month_.next)}`);
      opt('tietkhi*', v.termToday ? `${v.termToday.def.vi} ${p2(v.termToday.vn.hh)}:${p2(v.termToday.vn.mm)}` : '');
      put('truc', `${v.officer.index}=${v.officer.officer.vi}`);
      const god = (g: hd.DayGod) => `${g.index}/${g.monthBranch}/${g.than.vi}/${g.than.good ? 1 : 0}`;
      put('than.am', `${god(t.hoangDao)}/${t.hoangDao.lunarMonth}${t.hoangDao.leap ? 'n' : ''}`); put('than.tiet', god(t.hoangDao.byTerm));
      put('tu', `${t.tu.vi}${t.tu.good ? '+' : '-'}`); put('napam', `${t.napAm.name}/${t.napAm.el}`);
      opt('ngayky*', t.kyDays.map((k) => k.id).join(','));
      opt('le*', t.le.map((l) => `${l.name};${l.short};${l.kind};${l.off ? 1 : 0};${l.note ?? ''}`).join(' & '));
      put('huong', `${t.huong.hyThan}/${t.huong.taiThan}`);
      put('gio', t.hours.map((h) => hd.THAN_12.indexOf(h.than)).join(','));
      put('xung', `${idx(t.xung.list)};${idx(t.xung.chi)};${idx(t.xung.heavy)}`);
      put('ngaythang', t.dayVsMonth.map((f) => `${f.type.kind}${f.partial ? '~' : ''}:${f.text}`).join('; '));
      opt('canhbao*', v.warnings.join(' & '));
      const l8 = cn.solarToLunar(c.y, c.m, c.d);
      opt('soc.utc8*', l8.day === 1 ? `${l8.month}${l8.leap ? 'n' : ''}/${l8.year}` : '');
      if (v.warnings.some((w) => w.startsWith('Kỳ sóc') || w.startsWith('Tiết khí rơi sát'))) special.push(j);
    }
    for (const [k, a] of [...Object.entries(dense), ...Object.entries(sparse)]) lines.push(`${y}\t${k}\t${a.join('|')}`);
  }
  // gom theo trường (không theo năm) để nén tốt hơn
  const order = [...new Set(lines.map((l) => l.split('\t')[1]))];
  return { lines: order.flatMap((k) => lines.filter((l) => l.split('\t')[1] === k)), special };
}

/** Các hàm lịch pháp nhỏ, trên toàn miền hoặc lưới dày. */
function goldenLichHam(): string[] {
  const c = new Cases();
  // số ngày Julius, ngày dương
  for (const [y, m, d] of [[1, 1, 1], [1582, 10, 15], [1600, 2, 29], [1899, 12, 31], [1900, 2, 28], [1900, 3, 1], [2000, 1, 1], [2000, 2, 29], [2100, 2, 28], [2100, 3, 1], [3000, 12, 31]]) {
    const j = jdn.jdnOf(y, m, d);
    c.add('jdnOf', [y, m, d], j); c.add('fromJdn', [j], jdn.fromJdn(j)); c.add('weekdayOf', [j], jdn.weekdayOf(j));
  }
  for (const y of [1900, 1901, 1904, 2000, 2023, 2024, 2099, 2100]) for (const m of range(1, 12)) c.add('daysInMonth', [y, m], jdn.daysInMonth(y, m));
  for (const d of [{ y: 2024, m: 1, d: 31 }, { y: 2023, m: 12, d: 31 }, { y: 1901, m: 1, d: 1 }, { y: 2099, m: 12, d: 31 }, { y: 2024, m: 2, d: 29 }])
    for (const n of [-400, -25, -13, -12, -11, -1, 0, 1, 2, 11, 12, 13, 25, 400]) { c.add('addMonths', [d, n], jdn.addMonths(d, n)); c.add('addDays', [d, n], jdn.addDays(d, n)); }
  for (const s of ['2024-02-29', '2023-02-29', '2024-2-9', ' 2024-02-09 ', '2024-02-31', '1900-12-31', '1901-01-01', '2099-12-31', '2100-01-01', '2024-13-01', '2024-00-10', '2024-01-00',
    '24-01-01', '2024/01/01', '2024-01-01x', '', '2024-1-1', '2024-001-01', '02024-01-01', '٢٠٢٤-٠١-٠١', null]) c.add('parseCivil', [s], jdn.parseCivil(s));
  for (const ms of [0, -1, 59999, 60000, 61200000, 61199999, 946684800000, 1798650000000, -2177452800000, -2177452800001, 4102444799999, 1735664399999.5, 1735664400000.25, -0.5]) {
    c.add('vnLocal', [ms], jdn.vnLocal(ms)); c.add('jdFromUtcMs', [ms], jdn.jdFromUtcMs(ms));
  }
  // thiên văn (số thực thô)
  for (const y of [-500, 1000, 1899.99, 1900, 1910.5, 1919.9, 1920, 1933.3, 1941, 1950, 1960.99, 1961, 1975.5, 1986, 1999.7, 2000, 2004.9, 2005, 2026.95, 2049.9, 2050, 2099.99, 2149, 2150, 3000]) c.add('deltaT', [y], astro.deltaT(y));
  for (const jd of range(J0 - 400.25, J1 + 400, 97.37)) { c.add('sunLongitude', [jd], astro.sunLongitude(jd)); c.add('moonLongitude', [jd], astro.moonLongitude(jd)); }
  for (const x of [-725, -360, -0.5, 0, 359.9, 360, 1081.25]) c.add('norm360', [x], astro.norm360(x));
  for (const k of range(-15, 2495)) c.add('newMoonJD', [k], newMoonJD(k));
  for (const y of range(1899, 2101)) c.add('termsInYear', [y], termsInYear(y).map((t) => ({ ...t, phutToiNuaDem: minutesFromMidnight(t) })));
  // ngoài khoảng năm của bảng lịch, để thấy hai bản có cùng hành vi
  for (const y of [1000, 1583, 1700, 1900, 2100, 2101, 2300]) for (const m of range(1, 12)) c.add('solarToLunarVN', [y, m, 15], solarToLunarVN(y, m, 15));
  // Can Chi
  for (const i of [-61, -60, -1, 0, 59, 60, 125]) c.add('pillarFromIdx', [i], sx.pillarFromIdx(i));
  for (const s of range(0, 9)) for (const b of range(0, 11)) {
    c.add('pillarFromStemBranch', [s, b], sx.pillarFromStemBranch(s, b)); c.add('monthPillar', [s, b], sx.monthPillar(s, b)); c.add('hourPillar', [s, b], sx.hourPillar(s, b));
    c.add('palaceStem', [s, b], tv.palaceStem(s, b));
    if (s % 2 === b % 2) c.add('napAmElementByNumbers', [s, b], tv.napAmElementByNumbers(s, b));
  }
  for (const s of range(0, 9)) for (const h of range(0, 23)) c.add('hourPillarAt', [s, h], sx.hourPillarAt(s, h));
  for (const h of range(0, 23)) { c.add('hourBranchOf', [h], sx.hourBranchOf(h)); c.add('hourBranchOfHour', [h], tv.hourBranchOfHour(h)); }
  for (const y of range(1890, 2110)) c.add('yearPillar', [y], sx.yearPillar(y));
  for (const y of [-3, 0, 3, 4]) c.add('yearPillar', [y], sx.yearPillar(y));
  for (const i of range(0, 59)) {
    const p = sx.pillarFromIdx(i);
    c.add('pillarName', [i], sx.pillarName(p)); c.add('pillarHan', [i], sx.pillarHan(p)); c.add('napAmOf', [i], ngay.napAmOf(p));
    c.add('xungNgay', [i], ngay.xungNgay(p)); c.add('huongXuatHanh', [i], ngay.huongXuatHanh(p));
  }
  // thần trực, Trực, ngày kỵ
  for (const a of range(0, 11)) {
    c.add('thanhLongStart', [a], hd.thanhLongStart(a)); c.add('hourGods', [a], hd.hourGods(a)); c.add('lunarMonthBranch', [a + 1], hd.lunarMonthBranch(a + 1));
    c.add('chiName', [a], ngay.chiName(a)); c.add('officerCites', [a], officerCites(OFFICERS[a]));
    for (const b of range(0, 11)) { c.add('dayGod', [a, b], hd.dayGod(a, b)); c.add('officerOf', [a, b], officerOf(a, b)); }
  }
  for (const m of range(1, 12)) for (const d of range(1, 30)) for (const leap of [false, true]) c.add('kyNgay', [{ day: d, month: m, year: 2025, leap }], ngay.kyNgay({ day: d, month: m, year: 2025, leap }));
  return c.lines;
}

const ACTS = Object.keys(ACTIVITY_RULES) as Activity[];
/** Toàn bộ kết quả almanac() cho một mẫu ngày trải đều, cộng mọi ngày có cảnh báo "sát nửa đêm". */
function goldenAlmanac(special: number[]): string[] {
  const c = new Cases();
  const days = [...new Set([...range(J0, J1, 19), J1, ...special])].sort((a, b) => a - b);
  days.forEach((j, n) => {
    const inp: AlmanacInput = { ...jdn.fromJdn(j) };
    if (n % 25 !== 24) inp.h = (n * 7) % 24;
    if (n % 7 !== 6) inp.birthYear = 1900 + ((n * 37) % 200);
    if (n % 13 !== 12) inp.activity = ACTS[(n * 5) % 12];
    c.add('almanac', [inp], almanac(inp));
  });
  // mọi giờ trong một ngày; năm sinh 0 và năm sinh âm (bản TS coi 0 là "không có" ở `birth` nhưng vẫn tính `birthXung`)
  for (const h of range(0, 23)) c.add('almanac', [{ y: 2026, m: 12, d: 30, h }], almanac({ y: 2026, m: 12, d: 30, h }));
  for (const birthYear of [0, -7, 3, 1]) c.add('almanac', [{ y: 2026, m: 12, d: 30, birthYear }], almanac({ y: 2026, m: 12, d: 30, birthYear }));
  return c.lines;
}

function goldenQuanHe(): string[] {
  const c = new Cases();
  for (const d of range(0, 11)) for (const a of range(0, 11)) c.add('ageVerdict', [d, a], ageVerdict(d, a));
  const ids = ENTITIES.map((e) => e.id), chi = range(0, 11).map((i) => `chi:${i}`);
  const f = (a: string[]) => c.add('findRelations', [a], findRelations(a));
  f([]);
  for (const a of ids) { f([a]); for (const b of ids) f([a, b]); }
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) f([chi[i], chi[j], chi[k]]); // mọi bộ ba Địa chi
  let n = 0;
  for (const x of ids) for (const y of ids) for (const z of ids) if (n++ % 11 === 0) f([x, y, z]); // mẫu bộ ba bất kỳ, có thứ tự, có cả lặp
  for (const k of Object.keys(RELATION_TYPES) as RelKind[]) c.add('instancesOf', [k], instancesOf(k));
  return c.lines;
}

const valuesOf = (n: number): number[] => range(0, 5).map((i) => 6 + (Math.floor(n / 4 ** i) % 4));
/** Đủ 4^6 = 4096 kết quả gieo: quẻ, quy tắc Chu Hi, đoạn cần đọc, sắc thái. */
function goldenGieo(): string[] {
  const c = new Cases();
  const pass: Passage[] = [], seen = new Map<string, number>();
  const passRef = (p: Passage): Json => {
    const k = JSON.stringify(p);
    if (!seen.has(k)) { seen.set(k, pass.length); pass.push(p); }
    return { $: `PASSAGE/${seen.get(k)}` };
  };
  for (let n = 0; n < 4096; n++) {
    const v = valuesOf(n), r = logic.readingFromValues(v), ps = r.chuHi.reads.map(passageOf), t = toneOf(ps.map((p) => p.han));
    c.add('gieo', [v], null, { reading: enc(r), passages: ps.map(passRef), tone: { id: t.id, words: t.words } });
  }
  return [...pass.map((p, i) => `PASSAGE\t[${i}]\t${JSON.stringify(p)}`), ...c.lines];
}

function goldenDichHam(): string[] {
  const c = new Cases();
  const subsets = range(0, 63).map((m) => range(0, 5).filter((i) => (m >> i) & 1));
  for (const h of logic.allHexByFuxi()) {
    const L = h.lines;
    c.add('hexOf', [L], h); c.add('hexByName', [h.name], h);
    for (const op of ['thac', 'tong', 'ho', 'giao'] as logic.OpId[]) c.add('applyOp', [op, L, []], logic.applyOp(op, L));
    for (const s of subsets) c.add('applyOp', ['bien', L, s], logic.applyOp('bien', L, s));
    c.add('tyThua', [L], logic.tyThua(L)); c.add('ungOf', [L], logic.ungOf(L));
    for (const i of range(0, 5)) { c.add('theDung', [L, i], logic.theDung(L, i)); c.add('linePassage', [h.num, i], linePassage(h, i)); }
  }
  c.add('allHexByFuxi', [], logic.allHexByFuxi()); c.add('tieuTuc', [], logic.tieuTuc()); c.add('palaceMap', [], logic.palaceMap());
  for (const i of range(0, 7)) { c.add('palaceOf', [i], logic.palaceOf(i)); c.add('trigramOf', [data.TRIGRAMS[i].lines], data.TRIGRAMS[i]); }
  for (const n of range(-9, 20)) c.add('trigramByNumber', [n], logic.trigramByNumber(n));
  for (const i of range(0, 5)) { c.add('isTrung', [i], logic.isTrung(i)); for (const v of [0, 1]) { c.add('lineName', [i, v], logic.lineName(i, v)); c.add('isChinhVi', [i, v], logic.isChinhVi(i, v)); } }
  for (const a of ELS) for (const b of ELS) {
    c.add('relation', [a, b], logic.relation(a, b)); c.add('theDungRel', [a, b], logic.theDungRel(a, b)); c.add('relationText', ['X', a, 'Y', b], logic.relationText('X', a, 'Y', b));
  }
  // Mai Hoa: lưới kín (chỉ kết quả số), cộng một mẫu chép đủ mọi trường
  const brief = (r: logic.Reading): string => `${r.chu.num}>${r.bienHex.num}@${r.moving.join('')}`;
  for (const chiNam of range(1, 12)) for (const thang of range(1, 12))
    c.add('maiHoaTime.luoi', [chiNam, thang], range(1, 30).map((ngay) => range(1, 12).map((chiGio) => brief(logic.maiHoaTime({ chiNam, thang, ngay, chiGio }))).join(' ')));
  for (const n of range(0, 51839, 131)) {
    const p = { chiNam: 1 + (n % 12), thang: 1 + (Math.floor(n / 12) % 12), ngay: 1 + (Math.floor(n / 144) % 30), chiGio: 1 + Math.floor(n / 4320) };
    c.add('maiHoaTime', [p], logic.maiHoaTime(p));
  }
  for (const a of range(1, 48)) c.add('maiHoaNumbers.luoi', [a], range(1, 48).map((b) => brief(logic.maiHoaNumbers(a, b))));
  for (const [a, b] of [[1, 1], [8, 8], [6, 6], [0, 0], [-1, -5], [-8, 3], [7, 17], [123, 456], [999, 1], [2024, 1130], [99999, 88888], [999999999, 1], [24, 24]]) c.add('maiHoaNumbers', [a, b], logic.maiHoaNumbers(a, b));
  for (const h of range(0, 23)) c.add('chiGioOf', [h], logic.chiGioOf(h));
  for (const y of [...range(1899, 2101), -5, 0, 3, 4]) c.add('chiNamOf', [y], logic.chiNamOf(y));
  for (const N of [2, 4, 8, 16, 32, 64]) for (const n of range(0, N - 1)) c.add('fuxiAngle', [n, N], logic.fuxiAngle(n, N));
  for (const d of Object.keys(data.DIR_ANGLE)) c.add('angleOfDir', [d], logic.angleOfDir(d));
  // gieo với nguồn số cho trước (biên 0,5 và biên từng viên bi)
  for (const x of [0, 0.25, 0.4999999999999999, 0.5, 0.75, 0.9999999999999999]) c.add('tossCoins', [[x, 0.5, 0.1]], (() => { const q = [x, 0.5, 0.1]; let i = 0; return logic.tossCoins(() => q[i++]); })());
  for (const x of [...range(0, 15).map((i) => i / 16), 0.0624999, 0.374999, 0.8124999, 0.9999999999999999]) c.add('drawCoThi', [x], logic.drawCoThi(() => x));
  return c.lines;
}

function goldenKinh(): string[] {
  const c = new Cases();
  for (const n of range(1, 64)) {
    const k = kinhOf(n);
    for (const s of [k.y, k.que, k.tuong, ...k.hao, ...(k.dung ? [k.dung] : [])]) c.add('splitGiang', [s], splitGiang(s));
    for (const s of [k.judg, k.xiang, ...k.yao.map((x) => x[1]), ...(k.yong ? [k.yong[1]] : [])]) c.add('toneOf', [[s]], toneOf([s]));
    c.add('toneOf', [[k.judg, ...k.yao.map((x) => x[1])]], toneOf([k.judg, ...k.yao.map((x) => x[1])]));
  }
  for (const s of ['', ' — ', 'a — b — c', 'a—b', ' x ', 'chỉ dịch.']) c.add('splitGiang', [s], splitGiang(s));
  c.add('toneOf', [[]], toneOf([]));
  // từ khóa lấy thẳng trong mã nguồn để không bỏ sót; mỗi từ thử nhiều cách viết
  const src = readFileSync(join(ROOT, 'src/kinh/plain.ts'), 'utf8'), kwBlock = src.slice(src.indexOf('const KW'), src.indexOf('const esc'));
  const kws = [...kwBlock.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  if (kws.length < 50) throw new Error(`chỉ thấy ${kws.length} từ khóa`);
  const q = [
    'Trong ba tháng tới, việc hợp tác với A có nên tiếp tục không?', 'Có nên nhận lời mời phỏng vấn ở công ty mới?', 'Tôi và người yêu có nên tính chuyện cưới năm sau?',
    'Làm sao giữ được thói quen luyện tập đều?', '', '   ', 'Còn nên đợi không?', '???', 'Có nên đi Hà Nội không', 'Bạn bè rủ mở quán, có nên góp vốn?', 'Chồng tôi muốn đổi công việc',
    'Con cái học hành thế nào?', 'Mẹ tôi lo lắng về sức khoẻ', 'Có nên mua nhà rồi chuyển nhà đi xa?', 'thi\nhọc', 'thi_học', 'thi1', '1thi', 'thiết kế', 'bánh', 'họ hàng/đồng nghiệp', 'việc?việc!việc', 'ÔNG BỐ VÀ MẸ',
    'yêu😀bạn', '漢字việc', 'bạn-bè', 'a\u0301việc', 'Đối Tác Hay Người Yêu?', 'İ việc', 'STRASSE ß bán',
  ];
  for (const w of kws) q.push(w, `Tôi hỏi về ${w}?`, `“${w.toUpperCase()}”`, `Có nên ${w.normalize('NFD')} không`, `x${w}`, `${w}x`, `${w} và bản thân`, `${w}, người yêu`);
  for (const s of q) c.add('guessDomain', [s], guessDomain(s));
  return c.lines;
}

/** Khối "Căn cứ": bản web trả HTML, ở đây bóc lại thành các phần chữ đã hiện ra. */
function basisParts(ids: ClaimId[]): Json {
  const html = basis(...ids), un = (s: string | undefined) => s ?? null;
  const quotes = [...html.matchAll(/<p>(?:<q lang="zh">(.*?)<\/q><span class="q-vi">(.*?)<\/span>|<q>(.*?)<\/q>) <small>(.*?), (?:<a href="([^"]*)"[^>]*>(.*?)<\/a>|([^<]*))<\/small><\/p>/g)]
    .map((m) => ({ quote: m[1] ?? m[3], vi: un(m[2]), title: m[4], at: m[6] ?? m[7], url: un(m[5]) }));
  if (quotes.length !== html.split('<small>').length - 1) throw new Error(`bóc thiếu trích dẫn: ${ids.join('+')}`);
  return { head: /<summary>(.*?)<\/summary>/.exec(html)![1], quotes, notes: [...html.matchAll(/<p class="note">(.*?)<\/p>/g)].map((m) => m[1]) };
}
function goldenCanCu(): string[] {
  const c = new Cases(), ids = Object.keys(CLAIMS) as ClaimId[];
  ids.forEach((id, i) => { for (const a of [[id], [id, ids[(i + 1) % ids.length]], [id, ids[(i + 7) % ids.length], id]]) c.add('basis', [a], null, basisParts(a)); });
  c.add('basis', [ids], null, basisParts(ids));
  return c.lines;
}

/** Lá số: 1901–2099 cách đều, xoay đủ 24 giờ × hai giới; thêm mọi tháng nhuận, các dịp cuối năm và giờ 23. */
function goldenTuvi(): string[] {
  const c = new Cases(), inputs: tv.TuviInput[] = [];
  const add = (j: number, h: number, nu: boolean) => inputs.push({ ...jdn.fromJdn(j), h, gender: nu ? 'nu' : 'nam' });
  const N = 2880;
  for (let i = 0; i < N; i++) add(J0 + Math.floor((i * (J1 - J0)) / (N - 1)), i % 24, Math.floor(i / 24) % 2 === 1);
  let k = 0;
  for (let j = J0; j <= J1; j++) {
    const g = jdn.fromJdn(j), l = solarToLunarVN(g.y, g.m, g.d);
    if (l.leap && [1, 15, 16, 29].includes(l.day)) { add(j, [23, 5, 12][k % 3], k % 2 === 0); k++; }
    if (l.day === 1 && l.month === 1 && j > J0) { add(j - 1, [22, 23][k % 2], k % 4 < 2); k++; }
  }
  for (const h of [22, 23]) for (const nu of [false, true]) { add(J1, h, nu); add(jdn.jdnOf(1967, 12, 31), h, nu); add(jdn.jdnOf(1968, 1, 1), h, nu); }
  inputs.forEach((inp, i) => {
    const ch = tv.tuvi(inp), ly = ch.lunar.year;
    const years = [ly - 1, ly + ((i * 13) % 100), ly + (i % 2 ? ch.cuc.n - 2 : ch.cuc.n - 1), ly + 100 + ((i * 7) % 40)];
    c.add('tuvi', [inp, years], null, { chart: enc(ch), flow: years.map((y) => enc(tv.flowYear(ch, y))) });
  });
  for (const n of range(2, 6)) for (const d of range(1, 30)) c.add('tuViPosition', [n, d], tv.tuViPosition(n, d));
  for (const b of range(0, 11)) c.add('tamPhuong', [b], tv.tamPhuong(b));
  return c.lines;
}

function writeGolden(): void {
  mkdirSync(GOLDEN, { recursive: true });
  for (const f of readdirSync(GOLDEN)) if (f.endsWith('.gz')) rmSync(join(GOLDEN, f));
  save('bang.gz', goldenBang());
  const { lines, special } = goldenNgay();
  save('lich-ngay.gz', lines);
  save('lich-ham.gz', goldenLichHam());
  save('lich-almanac.gz', goldenAlmanac(special));
  save('quan-he.gz', goldenQuanHe());
  save('dich-gieo.gz', goldenGieo());
  save('dich-ham.gz', goldenDichHam());
  save('kinh.gz', goldenKinh());
  save('can-cu.gz', goldenCanCu());
  save('tuvi.gz', goldenTuvi());
}

// ==================== Dấu nguồn ====================

/** Ghi lại phần vừa xuất ứng với commit nào của src/. `chuaCommit`: src/ lúc xuất có thay đổi chưa commit, nên commit đó chưa đủ để dựng lại. */
function writeNguon(parts: string[]): void {
  const git = (...a: string[]): string => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' }).trim();
  const dau = { commit: git('log', '-1', '--format=%H', '--', 'src'), chuaCommit: git('status', '--porcelain', '--', 'src') !== '' };
  const cu = existsSync(NGUON) ? JSON.parse(readFileSync(NGUON, 'utf8')) : {};
  writeFileSync(NGUON, `${JSON.stringify({ ...cu, ...Object.fromEntries(parts.map((p) => [p, dau])) }, null, 2)}\n`);
  console.log(`nguon-web.json  ${parts.join(', ')} ← ${dau.commit.slice(0, 7)}${dau.chuaCommit ? ' (src/ có thay đổi chưa commit)' : ''}`);
}

const only = process.argv[2];
if (only && only !== 'content' && only !== 'golden') throw new Error(`Không hiểu "${only}": chỉ nhận content hoặc golden.`);
if (only !== 'golden') writeContent();
if (only !== 'content') writeGolden();
writeNguon(only ? [only] : ['content', 'golden']);
