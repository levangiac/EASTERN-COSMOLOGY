// Kiểm thử lớp lịch pháp bằng DỮ LIỆU THAM CHIẾU ĐỘC LẬP (mốc thiên văn USNO/NASA, ngày Can Chi đã biết) và các tính chất toán học.
import assert from 'node:assert/strict';
import { jdnOf, fromJdn, jdFromUtcMs, addDays, daysInMonth } from '../src/calendar/jdn';
import { solarLongitudeJD, sunLongitude, moonLongitude, deltaT, norm360 } from '../src/calendar/astronomy';
import { utcMsFromJd } from '../src/calendar/jdn';
import { BRANCHES, STEMS, dayPillar, hourPillar, monthPillar, pillarFromIdx, pillarFromStemBranch, pillarName, yearPillar, hourBranchOf } from '../src/calendar/sexagenary';
import { TERMS, baziYearOf, monthOfDate, termsInYear, termOnDate } from '../src/calendar/terms';
import { OFFICERS, officerOf } from '../src/calendar/officers';
import { CLAIMS, TERM_QUOTES, WORKS } from '../src/sources';
import { INSTANCES, RELATION_TYPES, chiId, canId, findRelations, instancesOf } from '../src/calendar/relations';
import { almanac, ageVerdict } from '../src/calendar/almanac';
import { newMoonJD, solarToLunarVN, createLunarCalendar } from '../src/calendar/lunar-vn';
import { lunarOfChineseIntl } from '../src/lunar';
import { THAN_12, dayGod, hourGods, lunarMonthBranch, thanhLongStart } from '../src/calendar/hoangdao';
import { TU_28, huongXuatHanh, kyNgay, leOf, napAmOf, tuOf, xungNgay } from '../src/calendar/ngay';
import { parseCivil, addMonths } from '../src/calendar/jdn';

let n = 0;
const eq = (a: unknown, b: unknown, m = '') => { assert.deepEqual(a, b, m); n++; };
const ok = (c: unknown, m = '') => { assert.ok(c, m); n++; };
const near = (a: number, b: number, tol: number, m = '') => { assert.ok(Math.abs(a - b) <= tol, `${m}: ${a} vs ${b} (±${tol})`); n++; };

// ---- JDN ----
eq(jdnOf(2000, 1, 1), 2451545); eq(jdnOf(1970, 1, 1), 2440588); eq(jdnOf(1582, 10, 15), 2299161);
for (let j = 2415021; j < 2488070; j += 977) { const c = fromJdn(j); eq(jdnOf(c.y, c.m, c.d), j); }
eq(daysInMonth(2024, 2), 29); eq(daysInMonth(2025, 2), 28); eq(addDays({ y: 2024, m: 12, d: 31 }, 1), { y: 2025, m: 1, d: 1 });

// ---- Can Chi ngày: các mốc đã biết ----
eq(pillarName(dayPillar(2000, 1, 1)), 'Mậu Ngọ');   // 2000-01-01
eq(pillarName(dayPillar(2024, 1, 1)), 'Giáp Tý');   // 2024-01-01
eq(pillarName(dayPillar(2024, 2, 10)), 'Giáp Thìn'); // Mùng 1 Tết Giáp Thìn
eq(pillarName(dayPillar(2025, 1, 29)), 'Mậu Tuất');  // Mùng 1 Tết Ất Tỵ
for (let i = 0; i < 60; i++) { eq(dayPillar(2024, 1, 1 + i).idx60, i % 60 === 0 ? 0 : (0 + i) % 60, `chu kỳ ngày ${i}`); }

// ---- Lục thập Hoa giáp ----
eq(pillarName(pillarFromIdx(0)), 'Giáp Tý'); eq(pillarName(pillarFromIdx(59)), 'Quý Hợi');
for (let i = 0; i < 60; i++) {
  const p = pillarFromIdx(i);
  eq(p.stem.yang, p.branch.yang, 'cùng âm dương'); eq(pillarFromStemBranch(p.stem.idx, p.branch.idx)!.idx60, i);
}
let valid = 0; for (let s = 0; s < 10; s++) for (let b = 0; b < 12; b++) if (pillarFromStemBranch(s, b)) valid++;
eq(valid, 60); eq(pillarFromStemBranch(0, 1), null); eq(pillarFromStemBranch(1, 0), null);
eq(['Giáp Thìn', 'Ất Tỵ', 'Bính Ngọ', 'Giáp Tý'], [2024, 2025, 2026, 1984].map((y) => pillarName(yearPillar(y))));

// ---- Ngũ hổ độn / ngũ thử độn ----
eq(pillarName(monthPillar(0, 2)), 'Bính Dần'); eq(pillarName(monthPillar(1, 2)), 'Mậu Dần'); eq(pillarName(monthPillar(2, 2)), 'Canh Dần');
eq(pillarName(monthPillar(3, 2)), 'Nhâm Dần'); eq(pillarName(monthPillar(4, 2)), 'Giáp Dần'); eq(pillarName(monthPillar(5, 2)), 'Bính Dần');
eq(pillarName(monthPillar(0, 1)), 'Đinh Sửu'); // tháng Sửu trước Lập xuân của năm Giáp
eq([0, 1, 2, 3, 4].map((s) => pillarName(hourPillar(s, 0))), ['Giáp Tý', 'Bính Tý', 'Mậu Tý', 'Canh Tý', 'Nhâm Tý']);
eq(pillarName(hourPillar(4, 6)), 'Mậu Ngọ'); // ngày Mậu: Tý=Nhâm, Sửu=Quý, Dần=Giáp … Ngọ=Mậu
// giờ 23h: trụ giờ nối tiếp vòng 60 — đúng bằng giờ Tý 0h của ngày hôm sau, và đi ngay sau giờ Hợi 21h của ngày đó
for (let j = 0; j < 120; j++) {
  const c = fromJdn(jdnOf(2024, 1, 1) + j), n = fromJdn(jdnOf(2024, 1, 1) + j + 1);
  const h23 = almanac({ ...c, h: 23 }).verified.hour!, h21 = almanac({ ...c, h: 21 }).verified.hour!;
  eq(h23.idx60, almanac({ ...n, h: 0 }).verified.hour!.idx60, `23h ${c.d}/${c.m}: Tý muộn = Tý của ngày hôm sau`);
  eq(h23.idx60, (h21.idx60 + 1) % 60, `23h ${c.d}/${c.m}: nối tiếp giờ Hợi`);
  eq(almanac({ ...c, h: 23 }).verified.day.idx60, almanac({ ...c, h: 12 }).verified.day.idx60, 'Tý muộn giữ trụ ngày');
}
eq([23, 0, 1, 2, 3, 11, 12, 22].map(hourBranchOf), [0, 0, 1, 1, 2, 6, 6, 11]);

// ---- Thiên văn: phân/chí (USNO/NASA, làm tròn phút) ----
const REF: [number, number, string][] = [
  [2024, 0, '2024-03-20T03:06:00Z'], [2024, 90, '2024-06-20T20:51:00Z'], [2024, 180, '2024-09-22T12:44:00Z'], [2024, 270, '2024-12-21T09:21:00Z'],
  [2025, 0, '2025-03-20T09:01:00Z'], [2025, 90, '2025-06-21T02:42:00Z'], [2025, 180, '2025-09-22T18:19:00Z'], [2025, 270, '2025-12-21T15:03:00Z'],
  [2026, 0, '2026-03-20T14:46:00Z'], [2026, 90, '2026-06-21T08:24:00Z'], [2026, 180, '2026-09-23T00:05:00Z'], [2026, 270, '2026-12-21T20:50:00Z'],
];
let worst = 0;
for (const [y, l, iso] of REF) { const dm = Math.abs(utcMsFromJd(solarLongitudeJD(y, l)) - Date.parse(iso)) / 60000; worst = Math.max(worst, dm); near(dm, 0, 1.5, `${y} λ=${l}`); }
console.log(`Sai lệch lớn nhất so với 12 mốc phân/chí: ${worst.toFixed(2)} phút`);
near((sunLongitude(jdFromUtcMs(Date.parse('2024-03-20T03:06:00Z'))) + 180) % 360, 180, 0.01, 'λ tại xuân phân 2024');
// Lập xuân (mốc lịch thiên văn Trung Quốc): 2024-02-04 16:27 CST = 08:27 UTC
const lx24 = termsInYear(2024).find((t) => t.def.idx === 0)!;
near(lx24.utcMs / 60000, Date.parse('2024-02-04T08:27:00Z') / 60000, 2, 'Lập xuân 2024');
eq(lx24.vn.d, 4); eq(lx24.vn.m, 2);

// ---- Tiết khí ----
eq(TERMS.length, 24); eq(TERMS.filter((t) => t.kind === 'tiet').length, 12);
TERMS.forEach((t) => { eq(t.lambda, (315 + 15 * t.idx) % 360); eq(t.kind === 'tiet', t.idx % 2 === 0); });
for (const y of [1990, 2000, 2024, 2050]) {
  const list = termsInYear(y);
  eq(list.length, 24);
  list.forEach((t, i) => { if (i) ok(t.utcMs > list[i - 1].utcMs); });
  const gaps = list.slice(1).map((t, i) => (t.utcMs - list[i].utcMs) / 86400000);
  gaps.forEach((g) => ok(g > 14 && g < 16.5, `khoảng cách tiết khí ${y}: ${g}`));
  eq(list[0].def.vi, 'Tiểu hàn'); eq(list[23].def.vi, 'Đông chí');
}
// tháng tiết khí
eq(monthOfDate({ y: 2024, m: 2, d: 3 }).branch, 1);  // Sửu
eq(monthOfDate({ y: 2024, m: 2, d: 4 }).branch, 2);  // Dần (ngày có Lập xuân thuộc tháng mới)
eq(monthOfDate({ y: 2024, m: 3, d: 4 }).branch, 2);
eq(monthOfDate({ y: 2024, m: 3, d: 5 }).branch, 3);  // Mão
eq(monthOfDate({ y: 2025, m: 1, d: 10 }).branch, 1); // Sửu
eq(monthOfDate({ y: 2024, m: 12, d: 10 }).branch, 0);// Tý (sau Đại tuyết 7/12)
eq(baziYearOf({ y: 2024, m: 2, d: 3 }), 2023); eq(baziYearOf({ y: 2024, m: 2, d: 4 }), 2024); eq(baziYearOf({ y: 2025, m: 1, d: 10 }), 2024);
eq(pillarName(almanac({ y: 2024, m: 2, d: 10 }).verified.month), 'Bính Dần');
eq(pillarName(almanac({ y: 2024, m: 3, d: 10 }).verified.month), 'Đinh Mão');
eq(pillarName(almanac({ y: 2025, m: 1, d: 10 }).verified.month), 'Đinh Sửu');
eq(pillarName(almanac({ y: 2025, m: 1, d: 10 }).verified.year), 'Giáp Thìn');

// ---- Thập nhị Kiến Trừ ----
eq(OFFICERS.map((o) => o.vi).join(' '), 'Kiến Trừ Mãn Bình Định Chấp Phá Nguy Thành Thu Khai Bế');
eq(OFFICERS.map((o) => o.han).join(''), '建除滿平定執破危成收開閉');
// nên/kỵ rút từ nguyên văn 《協紀辨方書》: không việc nào vừa nên vừa kỵ, trừ chỗ hai quyển ghi khác nhau thì phải không có
OFFICERS.forEach((o) => { eq(o.nen.filter((x) => o.ky.includes(x)), [], `Trực ${o.vi} vừa nên vừa kỵ`); });
eq(OFFICERS[6].nen, ['chuaBenh', 'phaDo']);                     // Phá: 求醫療病, 破屋壞垣
ok(OFFICERS[10].ky.includes('anTang'));                          // Khai: 卷10 「破土安葬啓攢」
ok(!OFFICERS[11].nen.includes('anTang'));                        // Bế: 安葬 của 協紀 không nhắc ngày Bế
// khối Căn cứ: mọi khẳng định có trích dẫn hoặc ghi chú; mọi sách dẫn đều có liên kết
for (const [id, c] of Object.entries(CLAIMS)) ok((c.cites?.length ?? 0) > 0 || !!c.note, id);
for (const w of Object.values(WORKS)) ok(!!w.url, w.title);
eq(TERM_QUOTES.length, TERMS.length);
eq(officerOf(2, 2).officer.vi, 'Kiến'); eq(officerOf(8, 2).officer.vi, 'Phá'); eq(officerOf(1, 2).officer.vi, 'Bế'); eq(officerOf(10, 2).raw, 20);
// Phá luôn là ngày xung với chi tháng
for (let m = 0; m < 12; m++) eq(officerOf((m + 6) % 12, m).officer.vi, 'Phá');
// Tính chất "trùng trực": ngày có "tiết" lặp lại Trực của hôm trước; các ngày khác tiến đúng 1 bước. Duyệt cả 3 năm.
for (const y of [2023, 2024, 2025]) {
  let prev = almanac({ y, m: 1, d: 1 }).verified.officer.index;
  let c = { y, m: 1, d: 1 };
  while (c.y === y) {
    c = addDays(c, 1); if (c.y !== y) break;
    const idx = almanac(c).verified.officer.index;
    const t = termOnDate(c);
    if (t && t.def.kind === 'tiet') eq(idx, prev, `trùng trực ${c.y}-${c.m}-${c.d}`); else eq(idx, (prev + 1) % 12, `tiến trực ${c.y}-${c.m}-${c.d}`);
    prev = idx;
  }
}
eq(almanac({ y: 2024, m: 2, d: 3 }).verified.officer.officer.vi, 'Thành'); eq(almanac({ y: 2024, m: 2, d: 4 }).verified.officer.officer.vi, 'Thành');
eq(almanac({ y: 2024, m: 2, d: 10 }).verified.officer.officer.vi, 'Mãn');
ok(almanac({ y: 2024, m: 2, d: 4 }).verified.warnings.some((w) => w.includes('lặp lại')));

// ---- Cơ sở tri thức quan hệ ----
const cnt = (k: Parameters<typeof instancesOf>[0]) => instancesOf(k).length;
eq([cnt('hop'), cnt('tamhop'), cnt('tamhoi'), cnt('xung'), cnt('hinh'), cnt('tuhinh'), cnt('hai'), cnt('pha'), cnt('canhop'), cnt('canxung')], [6, 4, 4, 6, 3, 4, 6, 6, 5, 4]);
eq(Object.keys(RELATION_TYPES).length, 13);
Object.values(RELATION_TYPES).forEach((t) => { ok(t.definition && t.calculation && t.interpretation && t.source.text && t.school, t.kind); });
const idxOf = (id: string) => Number(id.split(':')[1]);
// Tính chất toán học tự kiểm
instancesOf('xung').forEach((i) => eq((idxOf(i.members[1]) - idxOf(i.members[0]) + 12) % 12, 6));
instancesOf('tamhop').forEach((i) => { const [a, b, c] = i.members.map(idxOf); eq([(a + 4) % 12 === b || (b + 4) % 12 === a, true].every(Boolean), true); eq(new Set([a % 4, b % 4, c % 4]).size, 1, 'tam hợp cùng số dư mod 4'); });
instancesOf('tamhoi').forEach((i) => { const m = i.members.map(idxOf).sort((a, b) => a - b); ok(m[2] - m[0] === 2 || (m[0] === 0 && m[1] === 1 && m[2] === 11)); });
const hopPartner = new Map<number, number>(); instancesOf('hop').forEach((i) => { const [a, b] = i.members.map(idxOf); hopPartner.set(a, b); hopPartner.set(b, a); });
instancesOf('hai').forEach((i) => { const [a, b] = i.members.map(idxOf); ok((hopPartner.get(a)! + 6) % 12 === b || (hopPartner.get(b)! + 6) % 12 === a, `hại = xung của chi hợp: ${a}-${b}`); });
instancesOf('canxung').forEach((i) => eq(idxOf(i.members[1]) - idxOf(i.members[0]), 6));
// Hóa của Can hợp = hành của Can tháng Thìn theo Ngũ hổ độn (hai bộ quy tắc độc lập phải khớp)
const ELNAME: Record<string, string> = { moc: 'Mộc', hoa: 'Hỏa', tho: 'Thổ', kim: 'Kim', thuy: 'Thủy' };
instancesOf('canhop').forEach((i) => { const a = idxOf(i.members[0]); eq(ELNAME[monthPillar(a, 4).stem.element], i.result, `can hợp ${STEMS[a].name}`); eq(idxOf(i.members[1]) - a, 5); });
// Truy vấn
const kinds = (ids: string[]) => findRelations(ids).map((f) => f.type.kind + (f.partial ? '~' : ''));
ok(kinds([chiId(0), chiId(6)]).includes('xung')); ok(kinds([chiId(0), chiId(1)]).includes('hop')); ok(kinds([chiId(0), chiId(7)]).includes('hai'));
ok(kinds([chiId(0), chiId(9)]).includes('pha')); ok(kinds([chiId(0), chiId(3)]).includes('hinh'));
ok(kinds([chiId(2), chiId(11)]).includes('hop') && kinds([chiId(2), chiId(11)]).includes('pha'));
eq(kinds([chiId(8), chiId(0), chiId(4)]).filter((k) => k === 'tamhop').length, 1);
ok(kinds([chiId(8), chiId(0)]).includes('tamhop~'));
ok(kinds([chiId(4)]).includes('tuhinh')); eq(kinds([chiId(0)]).includes('tuhinh'), false);
ok(kinds([canId(0), canId(5)]).includes('canhop')); ok(kinds([canId(0), canId(6)]).includes('canxung'));
eq(kinds([canId(4), canId(0)]).filter((k) => ['canhop', 'canxung'].includes(k)), []); // Mậu–Giáp: không có quan hệ can nào trong CSDL
// Không suy diễn: Tý–Dần chỉ có quan hệ ngũ hành (Thủy sinh Mộc), không có hợp/xung/hình/hại/phá
eq(kinds([chiId(0), chiId(2)]), ['sinh']);
eq(findRelations([chiId(0), chiId(2)])[0].text, 'Tý (Thủy) sinh Dần (Mộc)');
eq(findRelations(['hanh:thuy', 'hanh:hoa'])[0].text, 'Thủy (Thủy) khắc Hỏa (Hỏa)');
eq(kinds(['hanh:moc', 'chi:2']), ['tyhoa']);
ok(INSTANCES.every((i) => i.members.every((m) => /^(chi|can):\d+$/.test(m))));

// ---- Tra lịch ----
const a = almanac({ y: 2024, m: 2, d: 10, h: 0, birthYear: 1984, activity: 'khaiTruong' });
eq([pillarName(a.verified.year), pillarName(a.verified.month), pillarName(a.verified.day), pillarName(a.verified.hour!)], ['Giáp Thìn', 'Bính Dần', 'Giáp Thìn', 'Giáp Tý']);
eq(a.verified.weekday, 'Thứ bảy'); // 10/02/2024 là thứ bảy
eq(a.traditional.birth!.branch, 'Tý'); ok(a.traditional.birth!.relations.some((f) => f.type.kind === 'hinh' || f.type.kind === 'khac' || f.type.kind === 'sinh'));
eq(almanac({ y: 2026, m: 11, d: 19 }).verified.weekday, 'Thứ năm');

// ---- Ngày so với tuổi (Chi ngày ↔ Chi năm sinh) ----
{
  const C = (name: string) => BRANCHES.findIndex((b) => b.name === name);
  const lv = (day: string, age: string) => ageVerdict(C(day), C(age)).level;
  // tuổi Ngọ: Mùi lục hợp; Dần, Tuất tam hợp; Tý xung; Sửu hại; Mão phá; Ngọ tự hình; còn lại bình thường (Tỵ chỉ là tam hội: không tính)
  eq(['Mùi', 'Dần', 'Tuất', 'Tý', 'Sửu', 'Mão', 'Ngọ', 'Thân', 'Dậu', 'Hợi', 'Thìn', 'Tỵ'].map((d) => lv(d, 'Ngọ')),
    ['hop', 'hop', 'hop', 'ky', 'ky', 'ky', 'ky', 'binh', 'binh', 'binh', 'binh', 'binh']);
  eq(ageVerdict(C('Tý'), C('Ngọ')).label, 'Kỵ tuổi (xung)');
  eq(lv('Hợi', 'Dần'), 'lan', 'Dần–Hợi vừa lục hợp vừa lục phá');
  eq(lv('Thân', 'Tỵ'), 'lan', 'Tỵ–Thân vừa lục hợp vừa phá, hình');
  eq(ageVerdict(C('Thân'), C('Dần')).tags.map((t) => t.kind), ['xung', 'hinh'], 'Dần–Thân: xung nặng hơn hình, xếp trước');
  eq(ageVerdict(C('Tỵ'), C('Dần')).label, 'Kỵ tuổi (hình)', 'Dần–Tỵ: hình xếp trước hại');
  eq(lv('Tý', 'Tý'), 'binh', 'Tý không tự hình');
  for (let a = 0; a < 12; a++) {
    const all = Array.from({ length: 12 }, (_, d) => ageVerdict(d, a));
    // mỗi tuổi có đúng 3 ngày có "hợp" (1 lục hợp + 2 tam hợp) và đúng 1 ngày xung (cách 6)
    eq(all.filter((v) => v.level === 'hop' || v.level === 'lan').length, 3, `3 Chi hợp tuổi ${a}`);
    eq(all.map((v, d) => v.tags.some((t) => t.kind === 'xung') ? d : -1).filter((d) => d >= 0), [(a + 6) % 12], `xung tuổi ${a}`);
    // quan hệ đối xứng: ngày A với tuổi B cùng mức như ngày B với tuổi A
    for (let d = 0; d < 12; d++) eq(ageVerdict(d, a).level, ageVerdict(a, d).level, `đối xứng ${d}–${a}`);
  }
  // nối vào almanac: 2/12/2026 là ngày Tuất, tuổi Canh Ngọ (1990) → hợp (tam hợp Dần Ngọ Tuất)
  const v = almanac({ y: 2026, m: 12, d: 2, birthYear: 1990 }).traditional.birth!.verdict;
  eq([v.level, v.tags[0].kind], ['hop', 'tamhop']);
}

// ---- Âm lịch Việt Nam (UTC+7) ----
// Kỳ sóc. (1) Ví dụ có lời giải của Meeus (49.a): sóc tháng 2/1977, k = −283 so với 2000 ⇒ JDE 2443192.65118 (TT).
//   Khớp tới ~1 giây là bằng chứng cả bảng hệ số lẫn phép đổi chỉ số k (từ 1900) đều đúng.
near(newMoonJD(-283 + 1237) + deltaT(2000 + (2443192.65118 - 2451545) / 365.25) / 86400, 2443192.65118, 2e-5, 'Meeus 49.a');
// (2) Mốc trăng mới đã công bố (UTC, làm tròn phút ⇒ sai số tham chiếu ±0,5 phút). Bản cũ (13 số hạng + ΔT thô) lệch +1…+2,5 phút
//     một chiều; bản đầy đủ lệch ≤ 20 giây, nên dung sai thu từ 5 phút xuống 1 phút để lỗi cỡ đó không còn lọt qua.
let worstNM = 0;
([['2024-02-09T22:59:00Z'], ['2024-03-10T09:00:00Z'], ['2025-01-29T12:36:00Z'], ['2026-02-17T12:01:00Z'], ['2025-07-24T19:11:00Z']] as string[][]).forEach(([iso]) => {
  const tms = Date.parse(iso);
  const k = Math.round((tms / 86400000 + 2440587.5 - 2415020.75933) / 29.530588853);
  const dm = Math.abs(utcMsFromJd(newMoonJD(k)) - tms) / 60000; worstNM = Math.max(worstNM, dm);
  near(dm, 0, 1, `trăng mới ${iso}`);
});
console.log(`Sai lệch lớn nhất so với 5 mốc trăng mới: ${(worstNM * 60).toFixed(0)} giây`);
// (3) Hồi quy: sóc 2072-12-09 23:58:48 giờ VN. Bản cũ tính 00:00:45 ngày 10 ⇒ mùng 1 lệch một ngày, cả tháng sai.
eq(solarToLunarVN(2072, 12, 9).day, 1, 'sóc 2072-12-09 (23:58 VN) là mùng 1'); eq(solarToLunarVN(2072, 12, 8).day, 29);
// Mùng 1 Tết (Việt Nam). 2030: kỳ sóc 16:09 UTC ngày 2/2 = 23:09 giờ VN ⇒ Tết Việt Nam là 2/2, còn lịch Trung Quốc (UTC+8) là 3/2.
const TET: [number, number, number][] = [[2020, 1, 25], [2021, 2, 12], [2022, 2, 1], [2023, 1, 22], [2024, 2, 10], [2025, 1, 29], [2026, 2, 17], [2027, 2, 6], [2028, 1, 26], [2029, 2, 13], [2030, 2, 2]];
TET.forEach(([y, m, d]) => { const l = solarToLunarVN(y, m, d); eq([l.day, l.month, l.year, l.leap], [1, 1, y, false], `Tết ${y}`); });
eq(solarToLunarVN(2030, 2, 3).day, 2);
// Tháng nhuận đã biết: 2020 (4), 2023 (2), 2025 (6), 2028 (5)
([[2020, 5, 23, 4], [2023, 3, 22, 2], [2025, 7, 25, 6], [2028, 6, 23, 5]] as number[][]).forEach(([y, m, d, lm]) => { const l = solarToLunarVN(y, m, d); eq([l.day, l.month, l.leap], [1, lm, true], `nhuận ${y}`); });
// Tính chất toàn dải 1901–2099: ngày liên tục, tháng dài 29/30, mỗi năm 12 hoặc 13 tháng, có tối đa 1 tháng nhuận, tháng 11 luôn chứa Đông chí
{
  let j0 = jdnOf(1901, 3, 1);
  const lun = (j: number) => { const c = fromJdn(j); return solarToLunarVN(c.y, c.m, c.d); };
  while (lun(j0).day !== 1) j0++;
  let prev = lun(j0), len = 1, bad = 0; const monthsOfYear = new Map<number, Set<string>>();
  for (let j = j0 + 1; j <= jdnOf(2099, 12, 31); j++) {
    const c = fromJdn(j), cur = solarToLunarVN(c.y, c.m, c.d);
    if (cur.day === prev.day + 1 && cur.month === prev.month && cur.year === prev.year && cur.leap === prev.leap) len++;
    else { if (cur.day !== 1 || (len !== 29 && len !== 30)) bad++; len = 1; }
    if (!monthsOfYear.has(cur.year)) monthsOfYear.set(cur.year, new Set());
    monthsOfYear.get(cur.year)!.add(`${cur.month}${cur.leap ? 'n' : ''}`);
    prev = cur;
  }
  eq(bad, 0, 'chuỗi ngày âm lịch liên tục');
  [...monthsOfYear.entries()].filter(([y]) => y > 1901 && y < 2099).forEach(([y, s]) => { ok(s.size === 12 || s.size === 13, `năm ${y} có ${s.size} tháng`); eq([...s].filter((x) => x.endsWith('n')).length <= 1, true); });
  // Đông chí rơi vào tháng 11 âm lịch (không nhuận) mọi năm
  for (let y = 1902; y <= 2098; y++) { const dc = termsInYear(y).find((t) => t.def.idx === 21)!; const l = solarToLunarVN(dc.vn.y, dc.vn.m, dc.vn.d); eq([l.month, l.leap], [11, false], `Đông chí ${y} thuộc tháng 11`); }
}
// Bộ nhớ đệm không được phụ thuộc thứ tự gọi: tra ngược từ 2030 về 1990 bằng bộ tính mới tinh phải ra đúng như bộ dùng chung.
{
  const fresh = createLunarCalendar(7); let bad = 0;
  for (let j = jdnOf(2030, 12, 31); j >= jdnOf(1990, 1, 1); j--) {
    const c = fromJdn(j), a = fresh.solarToLunar(c.y, c.m, c.d), b = solarToLunarVN(c.y, c.m, c.d);
    if (a.day !== b.day || a.month !== b.month || a.year !== b.year || a.leap !== b.leap) bad++;
  }
  eq(bad, 0, 'đệm không phụ thuộc thứ tự');
}
// Giải phương trình λ(t) = λ0: phải hội tụ, rơi đúng trong năm và đơn điệu — kiểm trên 2000 năm (1000–3000), không chỉ 1900–2100
{
  let worstResid = 0, bad = 0;
  for (let y = 1000; y <= 3000; y += 1) {
    let prev = -Infinity;
    for (let l = 270; l < 270 + 360; l += 15) {
      const lam = l % 360, jd = solarLongitudeJD(y, lam);
      const resid = Math.abs(((lam - sunLongitude(jd) + 540) % 360 + 360) % 360 - 180);
      worstResid = Math.max(worstResid, resid);
      if (jd < jdnOf(y, 1, 1) - 0.5 || jd >= jdnOf(y + 1, 1, 1) - 0.5) bad++;
      void prev; prev = jd;
    }
    const list = termsInYear(y).map((t) => t.jdUT);
    for (let i = 1; i < list.length; i++) if (!(list[i] > list[i - 1])) bad++;
  }
  eq(bad, 0, 'tiết khí nằm trong năm và tăng dần'); ok(worstResid < 1e-6, `dư tối đa ${worstResid}°`);
  void norm360;
}
// Kiểm chứng ĐỘC LẬP đủ chặt: chạy chính bộ tính này ở UTC+8 (cùng quy tắc với lịch Trung Quốc) rồi so với Intl.
// (Phép so UTC+7 với UTC+8 cũ chỉ bắt được sai lệch cỡ vài % — lịch Việt và lịch Trung Quốc vốn khác nhau ~4% số ngày do múi giờ —
// nên không thể phát hiện lỗi "lệch một kỳ sóc" cỡ 0,1% số ngày; đã thay bằng phép so cùng múi giờ dưới đây.)
// Ở cùng múi giờ, mọi chỗ lệch với Intl phải giải thích được: sự kiện (sóc hoặc trung khí) nằm sát nửa đêm — nơi ICU,
// vốn dùng thiên văn độ chính xác thấp, có thể chọn nhầm ngày. Xa nửa đêm hơn ngưỡng đó mà vẫn lệch ⇒ lỗi thật của ta.
{
  const TZ = 8, cn = createLunarCalendar(TZ);
  const toMidnight = (jd: number): number => { const m = (((utcMsFromJd(jd) / 60000 + TZ * 60) % 1440) + 1440) % 1440; return Math.min(m, 1440 - m); };
  let diff = 0, total = 0, prevDiff = false, episodes = 0, worstGap = 0;
  for (let j = jdnOf(1950, 1, 1); j <= jdnOf(2060, 12, 31); j++) {
    const c = fromJdn(j), a = cn.solarToLunar(c.y, c.m, c.d), b = lunarOfChineseIntl(new Date(Date.UTC(c.y, c.m - 1, c.d, 5)));
    if (!b) continue;
    total++;
    const d = a.day !== b.day || a.month !== b.month || a.leap !== b.leap;
    if (d) diff++;
    if (d && !prevDiff) { // đầu mỗi đợt lệch: tìm sự kiện sát nửa đêm đầu ngày đó nhất
      episodes++;
      const t0 = j - 0.5 - TZ / 24; let best = Infinity;
      const k0 = Math.floor((j - 2415021.077) / 29.530588853);
      for (let k = k0 - 2; k <= k0 + 3; k++) { const jd = newMoonJD(k); if (Math.abs(jd - t0) < 45) best = Math.min(best, toMidnight(jd)); }
      for (let l = 0; l < 360; l += 30) for (const yy of [c.y - 1, c.y, c.y + 1]) { const jd = solarLongitudeJD(yy, l); if (Math.abs(jd - t0) < 45) best = Math.min(best, toMidnight(jd)); }
      worstGap = Math.max(worstGap, best);
      ok(best <= 15, `${c.y}-${c.m}-${c.d}: lệch Intl nhưng không có sóc/trung khí nào cách nửa đêm ≤ 15 phút (gần nhất ${best.toFixed(1)} phút)`);
    }
    prevDiff = d;
  }
  console.log(`Âm lịch tính ở UTC+8 so với Intl 1950–2060: khác ${diff}/${total} ngày (${((100 * diff) / total).toFixed(2)}%) trong ${episodes} đợt; đợt lệch xa nửa đêm nhất: ${worstGap.toFixed(1)} phút`);
  ok(diff / total < 0.01, 'UTC+8 phải khớp Intl gần hoàn toàn');
  // hai mốc đã biết mà ICU nhầm: sóc 2018-11-07 16:02 UTC = 00:02 ngày 8 giờ Bắc Kinh; sóc 2030-02-02 16:09 UTC = 00:09 ngày 3
  eq(cn.solarToLunar(2018, 11, 7).day, 30); eq(cn.solarToLunar(2018, 11, 8).day, 1); eq(cn.solarToLunar(2030, 2, 3).day, 1);
}

// ---- Hoàng đạo / Hắc đạo, giờ Hoàng đạo, tuổi xung ngày ----
{
  const B = (names: string) => names.split(' ').map((x) => BRANCHES.findIndex((b) => b.name === x)).sort((a, b) => a - b);
  eq(THAN_12.map((t, i) => (t.good ? i : -1)).filter((i) => i >= 0), [0, 1, 4, 5, 7, 10], 'sáu vị Hoàng đạo');
  // khẩu quyết 「寅申需加子，卯酉却在寅，辰戌龍位上，巳亥午中尋，子午臨申地，丑未戌上行」
  eq(BRANCHES.map((_, a) => BRANCHES[thanhLongStart(a)].name), ['Thân', 'Tuất', 'Tý', 'Dần', 'Thìn', 'Ngọ', 'Thân', 'Tuất', 'Tý', 'Dần', 'Thìn', 'Ngọ']);
  const goodDays = (lunarMonth: number) => BRANCHES.map((_, b) => b).filter((b) => dayGod(lunarMonthBranch(lunarMonth), b).than.good);
  // bảng ngày Hoàng đạo thông dụng trong lịch Việt (theo tháng âm)
  const FOLK: [number[], string][] = [[[1, 7], 'Tý Sửu Thìn Tỵ Mùi Tuất'], [[2, 8], 'Dần Mão Ngọ Mùi Dậu Tý'], [[3, 9], 'Thìn Tỵ Thân Dậu Hợi Dần'],
    [[4, 10], 'Ngọ Mùi Tuất Hợi Sửu Thìn'], [[5, 11], 'Thân Dậu Tý Sửu Mão Ngọ'], [[6, 12], 'Tuất Hợi Dần Mão Tỵ Thân']];
  for (const [ms, names] of FOLK) for (const m of ms) eq(goodDays(m), B(names), `ngày hoàng đạo tháng ${m}`);
  // giờ Hoàng đạo theo Chi ngày (bài "Dần Thân gia Tý…" áp cho giờ)
  const HOURS: [string, string][] = [['Tý Ngọ', 'Tý Sửu Mão Ngọ Thân Dậu'], ['Sửu Mùi', 'Dần Mão Tỵ Thân Tuất Hợi'], ['Dần Thân', 'Tý Sửu Thìn Tỵ Mùi Tuất'],
    ['Mão Dậu', 'Tý Dần Mão Ngọ Mùi Dậu'], ['Thìn Tuất', 'Dần Thìn Tỵ Thân Dậu Hợi'], ['Tỵ Hợi', 'Sửu Thìn Ngọ Mùi Tuất Hợi']];
  for (const [days, names] of HOURS) for (const db of B(days)) eq(hourGods(db).filter((h) => h.than.good).map((h) => h.branch), B(names), `giờ hoàng đạo ngày ${BRANCHES[db].name}`);
  for (let a = 0; a < 12; a++) {
    eq(hourGods(a).filter((h) => h.than.good).length, 6);
    eq(new Set(BRANCHES.map((_, b) => dayGod(a, b).index)).size, 12, 'mỗi tháng 12 Chi ngày ứng 12 vị thần khác nhau');
  }
  eq(hourGods(0).map((h) => h.span).slice(0, 2), ['23–1', '1–3']); eq(hourGods(0)[6].span, '11–13'); eq(hourGods(0)[11].span, '21–23');
  // đối chiếu lịch Báo Hà Tĩnh: 2/3/2025 (Canh Ngọ) và 30/8/2022 (Ất Mão)
  const goodHours = (y: number, m: number, d: number) => almanac({ y, m, d }).traditional.hours.filter((h) => h.than.good).map((h) => h.branch);
  eq(pillarName(dayPillar(2025, 3, 2)), 'Canh Ngọ'); eq(goodHours(2025, 3, 2), B('Tý Sửu Mão Ngọ Thân Dậu'));
  eq(pillarName(dayPillar(2022, 8, 30)), 'Ất Mão'); eq(goodHours(2022, 8, 30), B('Tý Dần Mão Ngọ Mùi Dậu'));
  // ngaydep.com + baolamdong.vn (12/2026), phủ nốt các nhóm Sửu/Mùi, Dần/Thân, Thìn/Tuất, Tỵ/Hợi
  const REF: [number, string, string][] = [[17, 'Ất Sửu', 'Dần Mão Tỵ Thân Tuất Hợi'], [18, 'Bính Dần', 'Tý Sửu Thìn Tỵ Mùi Tuất'],
    [20, 'Mậu Thìn', 'Dần Thìn Tỵ Thân Dậu Hợi'], [21, 'Kỷ Tỵ', 'Sửu Thìn Ngọ Mùi Tuất Hợi']];
  for (const [d, name, hrs] of REF) { eq(pillarName(dayPillar(2026, 12, d)), name); eq(goodHours(2026, 12, d), B(hrs), `${d}/12/2026`); }
  // tháng nhuận dùng Chi của tháng chính: 2025 có tháng 6 nhuận (25/7 – 22/8)
  const lp = almanac({ y: 2025, m: 8, d: 1 }).traditional.hoangDao;
  eq([lp.lunarMonth, lp.leap, lp.monthBranch], [6, true, 7]);
  // mốc tháng âm và mốc tháng tiết khí cho cùng kết quả ở đa số ngày, khác nhau ở phần còn lại
  let same = 0, total = 0;
  for (let j = jdnOf(2024, 1, 1); j <= jdnOf(2026, 12, 31); j++) {
    const c = fromJdn(j), h = almanac(c).traditional.hoangDao; total++;
    if (h.index === h.byTerm.index) same++; else ok(h.monthBranch !== h.byTerm.monthBranch);
    eq(h.byTerm.monthBranch, monthOfDate(c).branch);
  }
  ok(same / total > 0.4 && same < total, `mốc âm lịch và tiết khí trùng ${same}/${total} ngày`);

  // tuổi xung: 5 tuổi Chi đối xung (cùng âm dương), 2 trong đó thiên khắc địa xung
  for (let i = 0; i < 60; i++) {
    const p = pillarFromIdx(i), x = xungNgay(p);
    eq([x.chi.length, x.heavy.length], [5, 2]);
    for (const q of x.chi) eq((q.branch.idx - p.branch.idx + 12) % 12, 6);
    eq(new Set(x.chi.map((q) => q.stem.idx)).size, 5);
    ok(x.heavy.every((q) => x.chi.includes(q)));
    ok(x.list.length >= 1 && x.list.length <= 6, `${pillarName(p)}: ${x.list.length} tuổi`);
    eq(new Set(x.list.map(pillarName)).size, x.list.length);
  }
  eq(xungNgay(pillarFromStemBranch(0, 0)!).heavy.map(pillarName), ['Mậu Ngọ', 'Canh Ngọ']);
  // Can xung là cặp hai chiều Giáp–Canh, Ất–Tân, Bính–Nhâm, Đinh–Quý: tuổi Can-xung của ngày Canh phải là Giáp (không phải Bính)
  for (let i = 0; i < 60; i++) {
    const p = pillarFromIdx(i), x = xungNgay(p), opp = (p.branch.idx + 6) % 12;
    for (const q of x.list) if (q.branch.idx !== opp) eq([q.stem.idx, p.stem.idx].sort((a, b) => a - b).join(), [Math.min(p.stem.idx, q.stem.idx), Math.min(p.stem.idx, q.stem.idx) + 6].join(), pillarName(p));
  }
  // năm sinh: 1990 Canh Ngọ gặp ngày Giáp Tý là thiên khắc địa xung; 1966 Bính Ngọ chỉ xung Chi; 1991 Tân Mùi không xung
  let j0 = jdnOf(2026, 1, 1); while (pillarName(dayPillar(fromJdn(j0).y, fromJdn(j0).m, fromJdn(j0).d)) !== 'Giáp Tý') j0++;
  const gtDay = fromJdn(j0);
  // Canh Ngọ (Lộ Bàng Thổ) sinh Hải Trung Kim của ngày, không khắc → lịch Việt không ghi vào danh sách dù thiên khắc địa xung
  eq(almanac({ ...gtDay, birthYear: 1990 }).traditional.birthXung, { list: false, chi: true, heavy: true });
  eq(almanac({ ...gtDay, birthYear: 1978 }).traditional.birthXung, { list: true, chi: true, heavy: true }); // Mậu Ngọ
  eq(almanac({ ...gtDay, birthYear: 1950 }).traditional.birthXung, { list: true, chi: false, heavy: false }); // Canh Dần: Can xung
  eq(almanac({ ...gtDay, birthYear: 1966 }).traditional.birthXung?.heavy, false);
  eq(almanac({ ...gtDay, birthYear: 1966 }).traditional.birthXung?.chi, true);
  eq(almanac({ ...gtDay, birthYear: 1991 }).traditional.birthXung, { list: false, chi: false, heavy: false });
}
// ---- Kinh độ Mặt Trăng (dùng để vẽ trăng trên vành hoàng đạo): lúc sóc phải trùng kinh độ Mặt Trời ----
{
  let worst = 0;
  const k0 = Math.floor((jdnOf(1950, 1, 1) - 2415021.077) / 29.530588853), k1 = Math.floor((jdnOf(2060, 1, 1) - 2415021.077) / 29.530588853);
  for (let k = k0; k <= k1; k++) {
    const jd = newMoonJD(k), d = Math.abs(((moonLongitude(jd) - sunLongitude(jd)) % 360 + 540) % 360 - 180);
    worst = Math.max(worst, d);
  }
  console.log(`Mặt Trăng lúc sóc 1950–2060: lệch kinh độ Mặt Trời tối đa ${worst.toFixed(2)}°`);
  ok(worst < 0.6, 'sóc: kinh độ Trăng ≈ kinh độ Mặt Trời');
  // rằm (giữa hai kỳ sóc) Trăng gần đối xứng Mặt Trời
  const jd = (newMoonJD(1500) + newMoonJD(1501)) / 2, e = ((moonLongitude(jd) - sunLongitude(jd)) % 360 + 360) % 360;
  ok(Math.abs(e - 180) < 15, `vọng: góc cách ${e.toFixed(1)}°`);
}
// ---- Xem ngày: đối chiếu 10 ngày liền 16–25/12/2026 với ngaydep.com (mục Hỏi đáp của từng ngày) ----
{
  const REF: [string, string[], string, string, string][] = [
    // Can Chi ngày, tuổi xung, Hỷ thần, Tài thần, nạp âm
    ['Giáp Tý', ['Mậu Ngọ', 'Nhâm Ngọ', 'Canh Dần', 'Canh Thân'], 'Đông Bắc', 'Đông Nam', 'Hải Trung Kim'],
    ['Ất Sửu', ['Kỷ Mùi', 'Quý Mùi', 'Tân Mão', 'Tân Dậu'], 'Tây Bắc', 'Đông Nam', 'Hải Trung Kim'],
    ['Bính Dần', ['Giáp Thân', 'Nhâm Thân', 'Nhâm Tuất', 'Nhâm Thìn'], 'Tây Nam', 'Chính Đông', 'Lư Trung Hỏa'],
    ['Đinh Mão', ['Ất Dậu', 'Quý Dậu', 'Quý Tỵ', 'Quý Hợi'], 'Chính Nam', 'Chính Đông', 'Lư Trung Hỏa'],
    ['Mậu Thìn', ['Canh Tuất', 'Bính Tuất'], 'Đông Nam', 'Chính Bắc', 'Đại Lâm Mộc'],
    ['Kỷ Tỵ', ['Tân Hợi', 'Đinh Hợi'], 'Đông Bắc', 'Chính Nam', 'Đại Lâm Mộc'],
    ['Canh Ngọ', ['Nhâm Tý', 'Bính Tý', 'Giáp Thân', 'Giáp Dần'], 'Tây Bắc', 'Tây Nam', 'Lộ Bàng Thổ'],
    ['Tân Mùi', ['Quý Sửu', 'Đinh Sửu', 'Ất Dậu', 'Ất Mão'], 'Tây Nam', 'Tây Nam', 'Lộ Bàng Thổ'],
    ['Nhâm Thân', ['Bính Dần', 'Canh Dần', 'Bính Thân'], 'Chính Nam', 'Chính Tây', 'Kiếm Phong Kim'],
    ['Quý Dậu', ['Đinh Mão', 'Tân Mão', 'Đinh Dậu'], 'Đông Nam', 'Chính Tây', 'Kiếm Phong Kim'],
  ];
  REF.forEach(([name, xung, hy, tai, na], k) => {
    const c = { y: 2026, m: 12, d: 16 + k }, p = dayPillar(c.y, c.m, c.d);
    eq(pillarName(p), name, `${c.d}/12/2026`);
    eq(xungNgay(p).list.map(pillarName).sort(), [...xung].sort(), `tuổi xung ${name}`);
    eq(huongXuatHanh(p), { hyThan: hy, taiThan: tai }, `hướng ${name}`);
    eq(napAmOf(p).name, na, `nạp âm ${name}`);
  });
  // ngày kỵ: 21/12/2026 (13/11 âm) Tam nương, 22/12/2026 (14/11 âm) Nguyệt kỵ
  eq(almanac({ y: 2026, m: 12, d: 21 }).traditional.kyDays.map((x) => x.id), ['tamnuong']);
  eq(almanac({ y: 2026, m: 12, d: 22 }).traditional.kyDays.map((x) => x.id), ['nguyetky']);
  eq(almanac({ y: 2026, m: 12, d: 20 }).traditional.kyDays, []);
  eq(kyNgay({ day: 29, month: 7, year: 2026, leap: false } as never).map((x) => x.id), ['duongcong']);
  // Dương công kỵ đủ 13 ngày mỗi năm (không kể tháng nhuận)
  let dc = 0; for (let m = 1; m <= 12; m++) for (let d = 1; d <= 30; d++) dc += kyNgay({ day: d, month: m, year: 2026, leap: false } as never).filter((x) => x.id === 'duongcong').length;
  eq(dc, 13);
  // 《協紀辨方書》 卷36: từ mùng 1 Tết cứ 28 ngày một, mỗi tháng kể 30 ngày — sinh ra đúng 13 ngày ấy
  for (let k = 0; k < 13; k++) {
    const n = 12 + 28 * k, m = Math.floor(n / 30) + 1, d = (n % 30) + 1;
    ok(kyNgay({ day: d, month: m, year: 2026, leap: false } as never).some((x) => x.id === 'duongcong'), `Dương công ${d}/${m}`);
  }
}
// ---- Nhị thập bát tú: mốc 16/12/2025 là Vĩ; tú gắn thất diệu nên thứ trong tuần cố định theo tú ----
{
  eq(tuOf({ y: 2025, m: 12, d: 16 }).vi, 'Vĩ');
  eq(tuOf({ y: 2026, m: 12, d: 16 }).vi, 'Cơ');
  eq(TU_28.filter((t) => t.good).length, 14);
  // thất diệu của tú i: Mộc, Kim, Thổ, Nhật, Nguyệt, Hỏa, Thủy lặp lại → Chủ nhật = tú thứ 3 (Phòng Nhật Thố)
  const DIEU = ['Mộc', 'Kim', 'Thổ', 'Nhật', 'Nguyệt', 'Hỏa', 'Thủy'], WD = [4, 5, 6, 0, 1, 2, 3];
  TU_28.forEach((t, i) => eq(t.full.split(' ')[1], DIEU[i % 7], t.full));
  for (let j = jdnOf(1901, 1, 1); j <= jdnOf(2099, 12, 31); j += 13) {
    const c = fromJdn(j), i = TU_28.indexOf(tuOf(c));
    eq((j + 1) % 7, WD[i % 7], `${c.d}/${c.m}/${c.y} ${TU_28[i].full}`);
  }
}
// ---- Ngày lễ ----
{
  const le = (y: number, m: number, d: number) => almanac({ y, m, d }).traditional.le.map((x) => x.short);
  eq(le(2026, 2, 17), ['Tết']);
  eq(le(2026, 2, 16), ['Giao thừa']); // tháng Chạp năm Ất Tỵ chỉ có 29 ngày
  eq(le(2025, 1, 28), ['Giao thừa']);
  eq(le(2026, 9, 25), ['Trung thu']);
  eq(le(2026, 9, 2), ['Quốc khánh']);
  // Nghị quyết 28/2026/QH16: ngày nghỉ 24/11 chỉ có từ 2026
  eq(le(2026, 11, 24), ['Văn hóa VN']);
  eq(le(2025, 11, 24), []);
  eq(le(2026, 4, 26), ['Giỗ Tổ']);
  eq(le(2026, 12, 17), []);
  // ngày kỷ niệm chỉ có từ năm bắt đầu
  for (const [d, m, tu, ten] of [[3, 2, 1930, 'Lập Đảng'], [8, 3, 1952, 'QT Phụ nữ'], [30, 4, 1975, 'Giải phóng MN'], [1, 5, 1930, 'QT Lao động'], [19, 5, 1946, 'Sinh nhật Bác'],
    [1, 6, 1950, 'Thiếu nhi'], [27, 7, 1947, 'TB Liệt sĩ'], [2, 9, 1945, 'Quốc khánh'], [20, 10, 1930, 'Phụ nữ VN'], [20, 11, 1982, 'Nhà giáo VN'], [22, 12, 1944, 'QĐND']] as [number, number, number, string][]) {
    ok(!le(tu - 1, m, d).includes(ten), `${ten} chưa có năm ${tu - 1}`); ok(le(tu, m, d).includes(ten), `${ten} có từ ${tu}`);
  }
  ok(le(1901, 1, 1).includes('Tết Dương lịch') && le(1901, 12, 24).includes('Giáng sinh'));
  // số ngày nghỉ theo luật chỉ ghi chú, không đánh dấu thêm ngày
  const note = (y: number, m: number, d: number) => almanac({ y, m, d }).traditional.le.map((x) => x.note);
  ok(note(2026, 9, 2)[0]!.includes('2 ngày')); eq(note(2019, 9, 2), [undefined]); eq(le(2026, 9, 1), []); eq(le(2026, 9, 3), []);
  for (const d of [16, 17, 18, 19]) ok(note(2026, 2, d)[0]!.includes('5 ngày'), `Tết ${d}/2/2026`);
  eq(note(2026, 4, 26), [undefined]);
  // tháng nhuận không có lễ âm lịch: năm 2025 nhuận tháng 6 → không trùng lễ; 2028 nhuận tháng 5 → Đoan ngọ chỉ một lần
  let doan = 0; for (let j = jdnOf(2028, 1, 1); j <= jdnOf(2028, 12, 31); j++) { const c = fromJdn(j); doan += le(c.y, c.m, c.d).includes('Đoan ngọ') ? 1 : 0; }
  eq(doan, 1);
  // mỗi năm âm lịch đúng một Giao thừa
  for (let y = 1902; y <= 2098; y++) {
    let g = 0; for (let j = jdnOf(y, 1, 10); j <= jdnOf(y, 2, 25); j++) { const c = fromJdn(j); g += leOf(c, solarToLunarVN(c.y, c.m, c.d), solarToLunarVN(...(Object.values(fromJdn(j + 1)) as [number, number, number]))).some((x) => x.short === 'Giao thừa') ? 1 : 0; }
    eq(g, 1, `Giao thừa ${y}`);
  }
}
// ---- Tham số ngày và nút đổi tháng ----
{
  eq(parseCivil('2026-12-16'), { y: 2026, m: 12, d: 16 });
  eq(parseCivil('2026-2-31'), null); eq(parseCivil('2024-2-29'), { y: 2024, m: 2, d: 29 }); eq(parseCivil('2025-2-29'), null);
  eq(parseCivil('1900-12-31'), null); eq(parseCivil('2100-1-1'), null); eq(parseCivil('abc'), null); eq(parseCivil(null), null); eq(parseCivil('2026-13-1'), null);
  eq(addMonths({ y: 2026, m: 3, d: 31 }, 1), { y: 2026, m: 4, d: 30 });
  eq(addMonths({ y: 2024, m: 1, d: 31 }, 1), { y: 2024, m: 2, d: 29 });
  eq(addMonths({ y: 2026, m: 1, d: 15 }, -1), { y: 2025, m: 12, d: 15 });
  eq(addMonths({ y: 2026, m: 12, d: 5 }, 1), { y: 2027, m: 1, d: 5 });
}
// ---- Sóc sát nửa đêm: cảnh báo ngày âm lịch có thể lệch một ngày với lịch in theo công thức gần đúng ----
{
  ok(almanac({ y: 2072, m: 12, d: 9 }).verified.warnings.some((w) => /sóc/i.test(w)), 'cảnh báo sóc 9/12/2072');
  ok(!almanac({ y: 2026, m: 12, d: 16 }).verified.warnings.some((w) => /sóc/i.test(w)));
}
console.log(`OK — ${n} kiểm tra lịch pháp đạt`);
