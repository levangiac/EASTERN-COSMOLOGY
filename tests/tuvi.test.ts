// Kiểm thử lá số Tử Vi bằng các sự thật ĐỘC LẬP với mã: bảng "đồng cung" kinh điển của 14 chính tinh, bảng Tử Vi theo Cục,
// kiểm chéo nạp âm (bảng tên ↔ công thức số), các ví dụ trong giáo trình, và các tính chất cấu trúc của lá số.
import assert from 'node:assert/strict';
import { PALACES, STARS, STAR, NAP_AM, CUC, napAm, napAmElementByNumbers, tuViPosition, tuvi, tamPhuong, palaceStem, TU_HOA, flowYear, THAI_TUE_RING, LOC_TON, KHOI_VIET, THIEN_MA, HOA_LINH_START, TRIET, TIEU_HAN_START, TRUONG_SINH_START, MENH_CHU, THAN_CHU, BAC_SI_RING, type Gender } from '../src/calendar/tuvi';
import { PALACE_INFO, STAR_INFO, VARIANTS } from '../src/calendar/tuvi-text';
import { PALACE_SOURCE, STAR_SOURCE, STEP_SOURCE } from '../src/calendar/tuvi-sources';
import { BRANCHES, mod, pillarFromIdx, pillarFromStemBranch } from '../src/calendar/sexagenary';
import { jdnOf, fromJdn } from '../src/calendar/jdn';

let n = 0;
const eq = (a: unknown, b: unknown, m = '') => { assert.deepEqual(a, b, m); n++; };
const ok = (c: unknown, m = '') => { assert.ok(c, m); n++; };
const B = (name: string): number => BRANCHES.findIndex((b) => b.name === name);

// ---- nạp âm: 30 tên ↔ công thức số (hai cách độc lập) ----
eq(NAP_AM.length, 30);
for (let i = 0; i < 60; i++) {
  const p = pillarFromIdx(i);
  eq(napAmElementByNumbers(p.stem.idx, p.branch.idx), napAm(p).el, `nạp âm ${p.stem.name} ${p.branch.name}`);
}
eq(napAm(pillarFromIdx(0)).name, 'Hải Trung Kim');
eq(napAm(pillarFromStemBranch(2, 2)!).name, 'Lư Trung Hỏa'); // Bính Dần

// ---- Can của cung (Ngũ hổ độn) ----
eq([0, 1, 2, 3, 4].map((s) => palaceStem(s, 2)), [2, 4, 6, 8, 0]); // Giáp→Bính Dần, Ất→Mậu Dần, Bính→Canh Dần, Đinh→Nhâm Dần, Mậu→Giáp Dần
eq(palaceStem(0, 0), 2); eq(palaceStem(0, 1), 3); // năm Giáp: Bính Tý, Đinh Sửu
// Giáp/Kỷ năm có Mệnh ở Dần là Bính Dần = Lư Trung Hỏa = Hỏa lục cục

// ---- Tử Vi theo Cục: bảng đầu tháng đã biết ----
eq([2, 3, 4, 5, 6].map((c) => tuViPosition(c, 1).pos), [B('Sửu'), B('Thìn'), B('Hợi'), B('Ngọ'), B('Dậu')], 'mùng 1 theo Cục');
// Thủy nhị cục: công thức đóng độc lập (ngày lẻ (d+1)/2, ngày chẵn 1+d/2)
for (let d = 1; d <= 30; d++) eq(tuViPosition(2, d).pos, mod(d % 2 ? (d + 1) / 2 : 1 + d / 2, 12), `Thủy nhị ngày ${d}`);
// Cục c, ngày chia hết cho c: n = 0, Tử Vi tại Dần + d/c − 1
for (const c of [2, 3, 4, 5, 6]) for (let q = 1; q <= 30 / c; q++) eq(tuViPosition(c, q * c).pos, mod(2 + q - 1, 12));
// Ngày liền nhau không bao giờ cách quá 1 cung... trừ khi qua ranh nhóm; kiểm: sau c ngày Tử Vi tiến đúng 1 cung
for (const c of [2, 3, 4, 5, 6]) for (let d = 1; d + c <= 30; d++) eq(mod(tuViPosition(c, d + c).pos - tuViPosition(c, d).pos, 12), 1, `Cục ${c} ngày ${d}`);

// ---- Đối chiếu nguyên văn 《紫微斗數全書》 quyển 2 (Wikisource) — xem docs/tu-vi-doi-chieu.md ----
// Năm bảng 起紫微 (水二局…火六局) chép thành chuỗi: ký tự thứ d = Chi của Tử Vi ngày d. '?' = chỗ bản chép hỏng:
// 木三局 ô Dần ghi 「初三、初九」 (初九 đã có ở ô Thìn, thiếu 初五 → chép nhầm 五 thành 九); 金四局 không ghi ngày 30.
const QS_TUVI: Record<number, string> = {
  2: '丑寅寅卯卯辰辰巳巳午午未未申申酉酉戌戌亥亥子子丑丑寅寅卯卯辰',
  3: '辰丑寅巳?卯午卯辰未辰巳申巳午酉午未戌未申亥申酉子酉戌丑戌亥',
  4: '亥辰丑寅子巳寅卯丑午卯辰寅未辰巳卯申巳午辰酉午未巳戌未申午?',
  5: '午亥辰丑寅未子巳寅卯申丑午卯辰酉寅未辰巳戌卯申巳午亥辰酉午未',
  6: '酉午亥辰丑寅戌未子巳寅卯亥申丑午卯辰子酉寅未辰巳丑戌卯申巳午',
};
const HZ = '子丑寅卯辰巳午未申酉戌亥';
let qsChecked = 0;
for (const c of [2, 3, 4, 5, 6]) [...QS_TUVI[c]].forEach((ch, i) => { if (ch !== '?') { eq(tuViPosition(c, i + 1).pos, HZ.indexOf(ch), `全書 Cục ${c} ngày ${i + 1}`); qsChecked++; } });
eq(qsChecked, 148);
// 「如是正月初一生者是火局，酉宮起初一日，就從酉宮起紫微」
eq(tuViPosition(6, 1).pos, B('Dậu'));

// ---- bảng "đồng cung" kinh điển của chính tinh (nguồn: giáo trình Tử Vi, độc lập với công thức trong mã) ----
const PAIRS: Record<string, [string, string][]> = {
  'tuvi+thienphu': [['Dần', 'Thân']], 'tuvi+thamlang': [['Mão', 'Dậu']], 'tuvi+thientuong': [['Thìn', 'Tuất']], 'tuvi+thatsat': [['Tỵ', 'Hợi']], 'tuvi+phaquan': [['Sửu', 'Mùi']],
  'liemtrinh+thienphu': [['Thìn', 'Tuất']], 'liemtrinh+thientuong': [['Tý', 'Ngọ']], 'liemtrinh+thatsat': [['Sửu', 'Mùi']], 'liemtrinh+thamlang': [['Tỵ', 'Hợi']], 'liemtrinh+phaquan': [['Mão', 'Dậu']],
  'vukhuc+thienphu': [['Tý', 'Ngọ']], 'vukhuc+thientuong': [['Dần', 'Thân']], 'vukhuc+thatsat': [['Mão', 'Dậu']], 'vukhuc+thamlang': [['Sửu', 'Mùi']], 'vukhuc+phaquan': [['Tỵ', 'Hợi']],
  'thienco+thaiam': [['Dần', 'Thân']], 'thienco+thienluong': [['Thìn', 'Tuất']], 'thienco+cumon': [['Mão', 'Dậu']],
  'thiendong+thaiam': [['Tý', 'Ngọ']], 'thiendong+thienluong': [['Dần', 'Thân']], 'thiendong+cumon': [['Sửu', 'Mùi']],
  'thaiduong+thaiam': [['Sửu', 'Mùi']], 'thaiduong+thienluong': [['Mão', 'Dậu']], 'thaiduong+cumon': [['Dần', 'Thân']],
};
const expectPairs = new Map<string, Set<number>>();
for (const [k, v] of Object.entries(PAIRS)) expectPairs.set(k, new Set(v.flatMap(([a, b]) => [B(a), B(b)])));
const MAIN = STARS.filter((s) => s.kind === 'chinh').map((s) => s.id);
const seenPairs = new Map<string, Set<number>>();
for (let tv = 0; tv < 12; tv++) {
  // dựng vị trí 14 chính tinh trực tiếp từ vị trí Tử Vi bằng cùng quy tắc nhưng đi qua tuvi() thật: tìm (Cục, ngày) cho Tử Vi ở vị trí tv
  let found = false;
  for (const c of [2, 3, 4, 5, 6]) for (let d = 1; d <= 30 && !found; d++) if (tuViPosition(c, d).pos === tv) found = true;
  ok(found, `có (Cục, ngày) đặt Tử Vi ở ${BRANCHES[tv].name}`);
}
// duyệt lá số thật trên nhiều ngày để lấy đủ 12 vị trí Tử Vi
const charts: ReturnType<typeof tuvi>[] = [];
for (let j = jdnOf(1990, 1, 1); j < jdnOf(1991, 12, 31); j += 3) { const c = fromJdn(j); charts.push(tuvi({ ...c, h: (j * 7) % 24, gender: j % 2 ? 'nam' : 'nu' })); }
const tvSeen = new Set<number>();
for (const ch of charts) {
  tvSeen.add(ch.tuVi.pos);
  for (let i = 0; i < MAIN.length; i++) for (let j = i + 1; j < MAIN.length; j++) {
    if (ch.where.get(MAIN[i]) !== ch.where.get(MAIN[j])) continue;
    const key = `${MAIN[i]}+${MAIN[j]}`, rev = `${MAIN[j]}+${MAIN[i]}`;
    const k = expectPairs.has(key) ? key : expectPairs.has(rev) ? rev : null;
    ok(k, `cặp đồng cung ngoài giáo trình: ${key} tại ${BRANCHES[ch.where.get(MAIN[i])!].name}`);
    ok(expectPairs.get(k!)!.has(ch.where.get(MAIN[i])!), `${k} không được đồng cung ở ${BRANCHES[ch.where.get(MAIN[i])!].name}`);
    if (!seenPairs.has(k!)) seenPairs.set(k!, new Set());
    seenPairs.get(k!)!.add(ch.where.get(MAIN[i])!);
  }
}
eq(tvSeen.size, 12, 'mẫu lá số phủ đủ 12 vị trí Tử Vi');
for (const [k, set] of expectPairs) eq(seenPairs.get(k)?.size, set.size, `đủ các vị trí đồng cung của ${k}`);

// ---- Tử Vi nhóm ↔ Thiên Phủ nhóm đối xứng ----
for (const ch of charts) {
  eq(mod(ch.where.get('tuvi')! + ch.where.get('thienphu')!, 12), 4, 'Tử Vi + Thiên Phủ ≡ 4 (mod 12), đối xứng qua trục Dần–Thân');
  for (const id of MAIN) ok(ch.where.has(id), `thiếu ${id}`);
  // mỗi chính tinh xuất hiện đúng một lần trên lá số
  const count = new Map<string, number>();
  ch.palaces.forEach((p) => p.stars.forEach((s) => count.set(s.id, (count.get(s.id) ?? 0) + 1)));
  STARS.forEach((s) => eq(count.get(s.id), 1, `${s.id} đúng một lần`));
  // Tứ hóa: đủ 4 hóa, mỗi hóa gắn đúng một sao
  const hoas = ch.palaces.flatMap((p) => p.stars.filter((s) => s.hoa).map((s) => s.hoa));
  eq([...hoas].sort(), ['khoa', 'ky', 'loc', 'quyen']);
  // Mệnh & Thân
  eq(mod(ch.thanBranch - ch.menhBranch, 12), mod(2 * ch.hourBranch, 12), 'Thân − Mệnh = 2 × giờ');
  eq(ch.palaces[ch.menhBranch].id, 'menh');
  // Đại hạn: 12 khoảng 10 năm liền nhau bắt đầu ở tuổi = Cục
  const dh = [...ch.palaces].sort((a, b) => a.daiHan[0] - b.daiHan[0]);
  eq(dh[0].branch, ch.menhBranch); eq(dh[0].daiHan[0], ch.cuc.n);
  dh.forEach((p, i) => { eq(p.daiHan[0], ch.cuc.n + 10 * i); eq(p.daiHan[1], p.daiHan[0] + 9); });
  // Trường Sinh: đúng 12 giai đoạn, mỗi cung một
  eq(new Set(ch.palaces.map((p) => p.truongSinh)).size, 12);
  // Tuần: hai cung liền nhau; Triệt: hai cung liền nhau
  eq(mod(ch.tuanBranches[1] - ch.tuanBranches[0], 12), 1); eq(mod(ch.trietBranches[1] - ch.trietBranches[0], 12), 1);
  // Cục khớp nạp âm của can-chi cung Mệnh
  eq(ch.cuc.n, { thuy: 2, moc: 3, kim: 4, tho: 5, hoa: 6 }[napAm(ch.menhPillar).el]);
}

// ---- Mệnh/Thân: các ví dụ trong giáo trình ----
// Chuyển âm → dương nhờ tìm ngày dương có âm lịch (tháng, giờ) mong muốn: dùng trực tiếp các thuộc tính suy ra từ lá số thật
function findSolar(month: number, hour: number, year = 1990): ReturnType<typeof tuvi> {
  for (let j = jdnOf(year, 1, 1); j < jdnOf(year + 1, 12, 31); j++) {
    const c = fromJdn(j), ch = tuvi({ ...c, h: hour, gender: 'nam' });
    if (ch.lunar.monthUsed === month && !ch.lunar.leap) return ch;
  }
  throw new Error('không tìm thấy');
}
for (let m = 1; m <= 12; m++) for (const h of [0, 3, 7, 12, 17, 22]) {
  const ch = findSolar(m, h), hb = ch.hourBranch;
  eq(ch.menhBranch, mod(2 + m - 1 - hb, 12), `Mệnh tháng ${m} giờ ${hb}`);
  eq(ch.thanBranch, mod(2 + m - 1 + hb, 12), `Thân tháng ${m} giờ ${hb}`);
}
{ const ch = findSolar(1, 0); eq(ch.menhBranch, B('Dần')); eq(ch.thanBranch, B('Dần'), 'tháng giêng giờ Tý: Mệnh Thân đồng cung ở Dần'); }
{ const ch = findSolar(1, 12); eq(ch.hourBranch, B('Ngọ')); eq(ch.menhBranch, mod(2 - 6, 12)); eq(ch.thanBranch, mod(2 + 6, 12), 'Mệnh–Thân đối cung khi giờ Ngọ'); }

// ---- thứ tự 12 cung ----
{
  const ch = findSolar(1, 0); // Mệnh ở Dần
  eq(ch.palaces[B('Dần')].id, 'menh'); eq(ch.palaces[B('Sửu')].id, 'huynhde'); eq(ch.palaces[B('Tý')].id, 'phuthe');
  eq(ch.palaces[B('Thân')].id, 'thiendi', 'Thiên Di đối cung Mệnh'); eq(ch.palaces[B('Mão')].id, 'phumau');
  eq(new Set(ch.palaces.map((p) => p.id)).size, 12);
  eq(PALACES.length, 12);
}

// ---- Lộc Tồn / Kình / Đà, Khôi–Việt, Mã, Hồng Loan, Hỏa–Linh theo giáo trình ----
function byYear(lunarYear: number, gender: Gender, hour = 0): ReturnType<typeof tuvi> {
  // chọn ngày dương giữa năm (tháng 7 dương) luôn thuộc đúng năm âm lịch đó
  const ch = tuvi({ y: lunarYear, m: 7, d: 1, h: hour, gender });
  eq(ch.lunar.year, lunarYear); return ch;
}
{
  const g = byYear(1959, 'nam'); // Kỷ Hợi
  eq(g.where.get('locton'), B('Ngọ'), 'Kỷ → Lộc Tồn ở Ngọ'); eq(g.where.get('kinhduong'), B('Mùi')); eq(g.where.get('dala'), B('Tỵ'));
  eq([g.where.get('thienkhoi'), g.where.get('thienviet')], [B('Tý'), B('Thân')], 'Kỷ: Khôi Tý, Việt Thân');
  eq(g.where.get('thienma'), B('Tỵ'), 'năm Hợi: Mã ở Tỵ');
  eq(g.where.get('hongloan'), B('Thìn'), 'Hồng Loan năm Hợi ở Thìn (Tý Mão, Sửu Dần … Hợi Thìn)');
  eq(g.where.get('thienhi'), B('Tuất'), 'Thiên Hỉ đối Hồng Loan');
}
{
  const g = byYear(2000, 'nam'); // Canh Thìn, dương
  eq(g.where.get('locton'), B('Thân')); eq(g.where.get('kinhduong'), B('Dậu')); eq(g.where.get('dala'), B('Mùi'));
  eq(g.where.get('thienma'), B('Dần'), 'năm Thìn: Mã ở Dần');
  eq(g.where.get('hongloan'), mod(3 - B('Thìn'), 12));
}
// Hỏa Tinh: năm Dần (dương), Dương Nam: khởi Sửu, thuận; Linh khởi Mão, nghịch. Nữ dương năm: ngược lại. Giờ Tý = đúng cung khởi.
{
  const nam = byYear(1998, 'nam', 0), nu = byYear(1998, 'nu', 0); // Mậu Dần
  eq(nam.where.get('hoatinh'), B('Sửu')); eq(nam.where.get('linhtinh'), B('Mão'));
  const nam2 = byYear(1998, 'nam', 7), nu2 = byYear(1998, 'nu', 7); // 7h = giờ Thìn
  eq(nam2.hourBranch, B('Thìn'));
  eq(nam2.where.get('hoatinh'), mod(B('Sửu') + 4, 12), 'Dương nam: Hỏa thuận'); eq(nam2.where.get('linhtinh'), mod(B('Mão') - 4, 12), 'Dương nam: Linh nghịch');
  eq(nu2.where.get('hoatinh'), mod(B('Sửu') - 4, 12), 'Dương nữ: Hỏa nghịch'); eq(nu2.where.get('linhtinh'), mod(B('Mão') + 4, 12), 'Dương nữ: Linh thuận');
  ok(nu.where.get('hoatinh') === B('Sửu'));
}
// Địa Kiếp/Không, Xương/Khúc, Tả/Hữu theo giờ và tháng
{
  const ch = findSolar(5, 7); const hb = ch.hourBranch; // giờ Mùi? (7h → Thìn)
  eq(hb, B('Thìn'));
  eq(ch.where.get('vanxuong'), mod(B('Tuất') - hb, 12)); eq(ch.where.get('vankhuc'), mod(B('Thìn') + hb, 12));
  eq(ch.where.get('diakiep'), mod(B('Hợi') + hb, 12)); eq(ch.where.get('diakhong'), mod(B('Hợi') - hb, 12));
  eq(ch.where.get('taphu'), mod(B('Thìn') + 4, 12)); eq(ch.where.get('huubat'), mod(B('Tuất') - 4, 12));
}
{ const g = findSolar(1, 0); eq(g.where.get('vanxuong'), B('Tuất')); eq(g.where.get('vankhuc'), B('Thìn')); eq(g.where.get('taphu'), B('Thìn')); eq(g.where.get('huubat'), B('Tuất')); }

// ---- Tuần / Triệt ----
{
  const gt = byYear(1984, 'nam'); // Giáp Tý: tuần Tuất–Hợi; Giáp → Triệt Thân–Dậu
  eq(gt.tuanBranches, [B('Tuất'), B('Hợi')]); eq(gt.trietBranches, [B('Thân'), B('Dậu')]);
  const bc = byYear(1986, 'nam'); // Bính Dần: tuần Giáp Tý còn → Tuất Hợi; Bính → Triệt Thìn–Tỵ
  eq(bc.tuanBranches, [B('Tuất'), B('Hợi')]); eq(bc.trietBranches, [B('Thìn'), B('Tỵ')]);
  const gx = byYear(1994, 'nam'); // Giáp Tuất: tuần Thân–Dậu
  eq(gx.tuanBranches, [B('Thân'), B('Dậu')]);
}

// ---- Cục: ví dụ giáo trình ----
{
  // năm Giáp: Mệnh ở Dần là Bính Dần → Lư Trung Hỏa → Hỏa lục cục
  const ch = findSolar(1, 0, 1984); // Giáp Tý
  eq(ch.yearP.stem.name, 'Giáp'); eq(ch.menhBranch, B('Dần')); eq(ch.cuc.name, 'Hỏa lục cục');
  // Mệnh Mão năm Giáp: Đinh Mão → Lư Trung Hỏa; Mệnh Thìn: Mậu Thìn → Đại Lâm Mộc → Mộc tam cục
  eq(napAm(pillarFromStemBranch(palaceStem(0, 4), 4)!).name, 'Đại Lâm Mộc');
}

// ---- Tử Vi qua Cục thật & Đại hạn thuận/nghịch ----
{
  const dn = byYear(1998, 'nam'); eq(dn.thuan, true); // dương nam
  const an = byYear(1998, 'nu'); eq(an.thuan, false); // dương nữ
  const an2 = byYear(1999, 'nam'); eq(an2.thuan, false); // âm nam
  const an3 = byYear(1999, 'nu'); eq(an3.thuan, true); // âm nữ
  // Đại hạn thứ hai nằm ngay sau Mệnh (thuận) hoặc ngay trước (nghịch)
  const second = (c: ReturnType<typeof tuvi>) => c.palaces.find((p) => p.daiHan[0] === c.cuc.n + 10)!.branch;
  eq(second(dn), mod(dn.menhBranch + 1, 12)); eq(second(an), mod(an.menhBranch - 1, 12));
  // Trường Sinh: Thủy/Thổ cục khởi ở Thân
  const ts = (c: ReturnType<typeof tuvi>) => c.palaces.find((p) => p.truongSinh === 'Trường Sinh')!.branch;
  for (const c of [dn, an, an2, an3]) eq(ts(c), { thuy: B('Thân'), tho: B('Thân'), moc: B('Hợi'), kim: B('Tỵ'), hoa: B('Dần') }[c.cuc.element]);
  // thuận: Mộc Dục ngay sau; nghịch: ngay trước
  const next = (c: ReturnType<typeof tuvi>) => c.palaces.find((p) => p.truongSinh === 'Mộc Dục')!.branch;
  eq(next(dn), mod(ts(dn) + 1, 12)); eq(next(an), mod(ts(an) - 1, 12));
}

// ---- Tứ hóa: mỗi Can có 4 sao khác nhau; sao Hóa Lộc/Kỵ theo bảng ----
for (let s = 0; s < 10; s++) { eq(new Set(TU_HOA[s]).size, 4); TU_HOA[s].forEach((id) => ok(STAR.has(id), id)); }
// Hóa Kỵ luôn rơi vào sao đã an trên lá số; ví dụ 2026 Bính Ngọ: Đồng Lộc, Cơ Quyền, Xương Khoa, Liêm Kỵ (đối chiếu bài viết vận trình 2026)
eq(TU_HOA[2], ['thiendong', 'thienco', 'vanxuong', 'liemtrinh']);

// ---- Vòng Thái Tuế, vòng Bác Sĩ ----
for (const ch of charts) {
  const yb = ch.yearP.branch.idx, lt = ch.where.get('locton')!;
  eq(ch.palaces[yb].thaiTue, 'Thái Tuế', 'Thái Tuế ở cung Chi năm');
  eq(ch.palaces[mod(yb + 1, 12)].thaiTue, 'Thiếu Dương'); eq(ch.palaces[mod(yb + 11, 12)].thaiTue, 'Trực Phù');
  eq(new Set(ch.palaces.map((p) => p.thaiTue)).size, 12); eq(new Set(ch.palaces.map((p) => p.bacSi)).size, 12);
  eq(ch.palaces[lt].bacSi, 'Bác Sĩ', 'Bác Sĩ cùng cung Lộc Tồn');
  eq(ch.palaces[mod(lt + (ch.thuan ? 1 : -1), 12)].bacSi, 'Lực Sĩ');
  eq(ch.palaces[mod(yb + 6, 12)].thaiTue, 'Tuế Phá', 'Tuế Phá đối cung Thái Tuế');
}
eq(THAI_TUE_RING.length, 12);

// ---- phụ tinh nhỏ ----
{
  const g = findSolar(1, 0); // tháng giêng
  eq(g.where.get('thienhinh'), B('Dậu')); eq(g.where.get('thienrieu'), B('Sửu')); eq(g.where.get('thieny'), g.where.get('thienrieu'), 'Thiên Y đồng cung Thiên Riêu');
  const g6 = findSolar(6, 0); eq(g6.where.get('thienhinh'), mod(B('Dậu') + 5, 12)); eq(g6.where.get('thienrieu'), mod(B('Sửu') + 5, 12));
}
{
  const t = byYear(1984, 'nam'); // Giáp Tý
  eq(t.where.get('thienkhoc'), B('Ngọ')); eq(t.where.get('thienhu'), B('Ngọ'), 'năm Tý: Khốc Hư cùng ở Ngọ');
  eq(t.where.get('longtri'), B('Thìn')); eq(t.where.get('phuongcac'), B('Tuất'));
  eq([t.where.get('cothan'), t.where.get('quatu')], [B('Dần'), B('Tuất')], 'Hợi Tý Sửu: Cô Dần, Quả Tuất');
  const d = byYear(1998, 'nam'); // Mậu Dần
  eq(d.where.get('thienkhoc'), mod(B('Ngọ') - B('Dần'), 12)); eq(d.where.get('thienhu'), mod(B('Ngọ') + B('Dần'), 12));
  eq([d.where.get('cothan'), d.where.get('quatu')], [B('Tỵ'), B('Sửu')], 'Dần Mão Thìn: Cô Tỵ, Quả Sửu');
  const m = byYear(1990, 'nam'); eq([m.where.get('cothan'), m.where.get('quatu')], [B('Thân'), B('Thìn')], 'Ngọ: Cô Thân, Quả Thìn');
  const dd = byYear(1993, 'nam'); eq([dd.where.get('cothan'), dd.where.get('quatu')], [B('Hợi'), B('Mùi')], 'Dậu: Cô Hợi, Quả Mùi');
}
// Tam Thai / Bát Tọa / Ân Quang / Thiên Quý theo ngày âm lịch
for (const ch of charts) {
  const d = ch.lunar.day;
  eq(ch.where.get('tamthai'), mod(ch.where.get('taphu')! + d - 1, 12)); eq(ch.where.get('battoa'), mod(ch.where.get('huubat')! - (d - 1), 12));
  eq(ch.where.get('anquang'), mod(ch.where.get('vanxuong')! + d - 2, 12)); eq(ch.where.get('thienquy'), mod(ch.where.get('vankhuc')! - (d - 2), 12));
  // tính chất độc lập: hai cặp đối xứng qua trục Sửu–Mùi (tổng chỉ số ≡ 2 mod 12), như Xương–Khúc, Phụ–Bật
  eq(mod(ch.where.get('anquang')! + ch.where.get('thienquy')!, 12), 2, 'Ân Quang – Thiên Quý đối xứng qua trục Sửu–Mùi');
  eq(mod(ch.where.get('tamthai')! + ch.where.get('battoa')!, 12), 2, 'Tam Thai – Bát Tọa đối xứng qua trục Sửu–Mùi');
  if (d === 1) eq(ch.where.get('tamthai'), ch.where.get('taphu'), 'mùng 1: Tam Thai đồng cung Tả Phụ');
  if (d === 2) eq(ch.where.get('anquang'), ch.where.get('vanxuong'), 'mùng 2: Ân Quang đồng cung Văn Xương');
}

// ---- Lưu niên ----
for (const ch of charts) {
  for (const y of [ch.lunar.year, ch.lunar.year + 9, ch.lunar.year + 25, 2026]) {
    const f = flowYear(ch, y);
    eq(f.age, y - ch.lunar.year + 1);
    eq(f.luuThaiTue, mod(y - 4, 12), 'Lưu Thái Tuế ở Chi của năm');
    eq(f.luuLocTon, LOC_TON[mod(y - 4, 10)]);
    eq(f.luuKinhDuong, mod(f.luuLocTon + 1, 12)); eq(f.luuDaLa, mod(f.luuLocTon - 1, 12));
    if (f.age >= ch.cuc.n) { ok(f.daiHan !== null); const p = ch.palaces[f.daiHan!]; ok(f.age >= p.daiHan[0] && f.age <= p.daiHan[1]); } else eq(f.daiHan, null);
    (['loc', 'quyen', 'khoa', 'ky'] as const).forEach((k) => eq(f.luuHoa[k].branch, ch.where.get(f.luuHoa[k].star)));
  }
  // Tiểu hạn: 1 tuổi ở cung khởi, mỗi năm một cung (nam thuận, nữ nghịch), đủ 12 cung sau 12 tuổi
  const seen = new Set<number>();
  for (let a = 1; a <= 12; a++) seen.add(flowYear(ch, ch.lunar.year + a - 1).tieuHan);
  eq(seen.size, 12);
  const one = flowYear(ch, ch.lunar.year).tieuHan, two = flowYear(ch, ch.lunar.year + 1).tieuHan;
  eq(two, mod(one + (ch.input.gender === 'nam' ? 1 : -1), 12));
  eq(one, [10, 7, 4, 1][ch.yearP.branch.idx % 4]);
}
// Tiểu hạn 1 tuổi: Dần Ngọ Tuất → Thìn; Thân Tý Thìn → Tuất; Tỵ Dậu Sửu → Mùi; Hợi Mão Mùi → Sửu
eq([1998, 1984, 1989, 1983].map((y) => flowYear(byYear(y, 'nam'), y).tieuHan), [B('Thìn'), B('Tuất'), B('Mùi'), B('Sửu')]);

// ---- Bảng an sao ↔ khẩu quyết 《紫微斗數全書》 quyển 2 (chép tay từ nguyên văn; chỗ app chọn khác được khai báo rõ) ----
{
  const C = (s: string) => [...s].map((ch) => HZ.indexOf(ch));
  // 「甲生祿存在寅宮，乙生在卯丙戊巳，丁己祿存停午方，庚祿居申辛祿酉，壬祿在亥癸祿子」
  eq(LOC_TON, C('寅卯巳午巳午申酉亥子'));
  // 「甲戊庚牛羊，乙己鼠猴鄉，六辛逢虎馬，壬癸兔蛇藏，丙丁豬[雞]位」— Wikisource chép 豬狗; các bản khác và mọi sách đời sau ghi 豬雞 (Hợi–Dậu)
  // App chọn Canh theo sách Việt (Ngọ–Dần) → khai báo dị bản ở Can 6.
  const QS_KV = ['丑未', '子申', '酉亥', '酉亥', '丑未', '子申', '丑未', '寅午', '卯巳', '卯巳'].map(C);
  KHOI_VIET.forEach(([k, v], s) => {
    const sorted = [k, v].sort((a, b) => a - b);
    if (s === 6) ok(sorted.join() !== QS_KV[s].join(), 'dị bản đã khai báo: Canh Khôi–Việt (全書 Sửu–Mùi)');
    else eq(sorted, QS_KV[s], `全書 Khôi–Việt Can ${s}`);
  });
  // 「寅午戌人馬居申，申子辰人馬居寅，巳酉丑人馬居亥，亥卯未人馬居巳」(chỉ số theo Chi mod 4: Tý, Sửu, Dần, Mão)
  eq(THIEN_MA, C('寅亥申巳'));
  // 「寅午戌人丑卯方，申子辰人寅戌揚，巳酉丑人卯戌位，亥卯未人酉戌房」— cung khởi [Hỏa, Linh]; 全書 không nói chiều đếm theo giờ
  eq(HOA_LINH_START, [C('寅戌'), C('卯戌'), C('丑卯'), C('酉戌')]);
  // 截路空亡: 「甲己申酉宮，乙庚午未宮，丙辛辰巳宮，丁壬寅卯宮，戊癸子丑宮」
  eq(TRIET, [C('申酉'), C('午未'), C('辰巳'), C('寅卯'), C('子丑')]);
  // 「寅午戌人起辰宮，申子辰人自戌宮，巳酉丑人起未宮，亥卯未人起丑宮」(小限, nam thuận nữ nghịch)
  eq(TIEU_HAN_START, C('戌未辰丑'));
  // 長生: 「火局命寅…木局命亥…水局命申…金局命巳…土局命申」
  eq(TRUONG_SINH_START, { hoa: B('Dần'), moc: B('Hợi'), thuy: B('Thân'), kim: B('Tỵ'), tho: B('Thân') });
  // 安命主 / 安身主
  eq(MENH_CHU, ['thamlang', 'cumon', 'locton', 'vankhuc', 'liemtrinh', 'vukhuc', 'phaquan', 'vukhuc', 'liemtrinh', 'vankhuc', 'locton', 'cumon']);
  eq(THAN_CHU.slice(0, 6), ['hoatinh', 'thientuong', 'thienluong', 'thiendong', 'vanxuong', 'thienco']);
  // 博士 力士 青龍 小耗 將軍 奏書 蜚廉 喜神 病符 天耗(Đại Hao) 伏兵 官府
  eq(BAC_SI_RING, ['Bác Sĩ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao', 'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỷ Thần', 'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ']);
  // 「假如己丑流年流祿在午、流羊在未、流陀在巳」
  const f = flowYear(byYear(1990, 'nam'), 2009); // 2009 = Kỷ Sửu
  eq([f.luuLocTon, f.luuKinhDuong, f.luuDaLa], C('午未巳'));
  // Tứ hóa: 「甲廉破武陽…乙機梁紫月…丙同機昌廉…丁月同機巨…戊貪月弼機…己武貪梁曲…庚日武陰同…辛巨陽曲昌…壬梁紫府武…癸破巨陰貪」
  const QS_HOA = [['liemtrinh', 'phaquan', 'vukhuc', 'thaiduong'], ['thienco', 'thienluong', 'tuvi', 'thaiam'], ['thiendong', 'thienco', 'vanxuong', 'liemtrinh'],
    ['thaiam', 'thiendong', 'thienco', 'cumon'], ['thamlang', 'thaiam', 'huubat', 'thienco'], ['vukhuc', 'thamlang', 'thienluong', 'vankhuc'],
    ['thaiduong', 'vukhuc', 'thaiam', 'thiendong'], ['cumon', 'thaiduong', 'vankhuc', 'vanxuong'], ['thienluong', 'tuvi', 'thienphu', 'vukhuc'],
    ['phaquan', 'cumon', 'thaiam', 'thamlang']];
  // Chỗ app cố ý khác 全書 (phải khớp danh sách trong docs/tu-vi-doi-chieu.md): Nhâm hóa Khoa dùng Tả Phụ thay Thiên Phủ.
  const DEVIATE = new Set(['8.2']);
  for (let s = 0; s < 10; s++) for (let k = 0; k < 4; k++) {
    if (DEVIATE.has(`${s}.${k}`)) ok(TU_HOA[s][k] !== QS_HOA[s][k], `dị bản đã khai báo ${s}.${k}`);
    else eq(TU_HOA[s][k], QS_HOA[s][k], `Tứ hóa Can ${s} hóa ${k}`);
  }
}

// ---- Đối chiếu Vân Đằng Thái Thứ Lang, 《Tử Vi Đẩu Số Tân Biên》 (Sài Gòn, Tín Đức Thư Xã; bản quét) — xem docs/tu-vi-doi-chieu.md mục 9 ----
{
  // Bảng lập Cục: theo cặp Can năm × nhóm cung Mệnh [Tý Sửu, Dần Mão Tuất Hợi, Thìn Tỵ, Ngọ Mùi, Thân Dậu]
  const TB_CUC = [[2, 6, 3, 5, 4], [6, 5, 4, 3, 2], [5, 3, 2, 4, 6], [3, 4, 6, 2, 5], [4, 2, 5, 6, 3]]; // Giáp Kỷ, Ất Canh, Bính Tân, Đinh Nhâm, Mậu Quý
  const GROUP = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 1, 1]; // Chi → nhóm
  for (let s = 0; s < 10; s++) for (let b = 0; b < 12; b++) {
    const p = pillarFromStemBranch(palaceStem(s, b), b)!;
    eq(CUC[napAm(p).el].n, TB_CUC[s % 5][GROUP[b]], `Tân Biên lập Cục: Can ${s}, Mệnh ${BRANCHES[b].name}`);
  }
  // Bảng an Tử Vi khớp trọn 150 ngày, kể cả hai ô bản Wikisource của 全書 chép hỏng:
  eq(tuViPosition(3, 5).pos, B('Dần'), 'Tân Biên: Mộc tam cục mùng 5 → Dần');
  eq(tuViPosition(4, 30).pos, B('Hợi'), 'Tân Biên: Kim tứ cục ngày 30 → Hợi');
  // Vòng Thái Tuế 12 sao: nguồn in cho 8 sao mà 全書 không có
  eq(THAI_TUE_RING, ['Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm', 'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức', 'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù']);
  // Khôi – Việt: Tân Biên xếp Canh cùng Tân (Khôi Ngọ, Việt Dần); app theo cách này. Khớp 10/10 Can.
  const TB_KV: [number, number][] = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [6, 2], [6, 2], [3, 5], [3, 5]];
  eq(KHOI_VIET, TB_KV, 'Tân Biên Khôi–Việt');
  // Giờ Tý: 「từ 23 giờ (ngày hôm trước) đến 1 giờ」 → sinh 23h tính như giờ Tý của ngày hôm sau: cả lá số phải trùng.
  for (let j = jdnOf(1990, 1, 1); j < jdnOf(1992, 1, 1); j += 1) {
    const c = fromJdn(j), nx = fromJdn(j + 1);
    for (const g of ['nam', 'nu'] as Gender[]) {
      const late = tuvi({ ...c, h: 23, gender: g }), next = tuvi({ ...nx, h: 0, gender: g });
      eq([late.lunar, late.hourBranch, late.menhBranch, late.cuc.n, late.tuVi.pos], [next.lunar, next.hourBranch, next.menhBranch, next.cuc.n, next.tuVi.pos], `23h ${c.d}/${c.m}/${c.y}`);
      eq([...late.where], [...next.where], `23h ${c.d}/${c.m}/${c.y}: mọi sao`);
    }
  }
  // Đêm giao thừa Kỷ Tỵ → Canh Ngọ (26/1/1990 dương là 30 tháng Chạp): sinh 22h còn năm Kỷ Tỵ, sinh 23h đã là mùng 1 Giêng Canh Ngọ.
  { const g = tuvi({ y: 1990, m: 1, d: 26, h: 22, gender: 'nam' }); eq([g.lunar.day, g.lunar.month, g.yearP.stem.name, g.yearP.branch.name], [30, 12, 'Kỷ', 'Tỵ']); }
  { const g = tuvi({ y: 1990, m: 1, d: 26, h: 23, gender: 'nam' }); eq([g.lunar.day, g.lunar.month, g.yearP.stem.name, g.yearP.branch.name], [1, 1, 'Canh', 'Ngọ']); }
  // Tứ hóa (tr. 22). Nhâm: 「Lương Vi Phụ Vũ」 → Tả Phụ hóa Khoa, khớp app (khác 全書). Ô Tân hóa Quyền mờ trên bản quét → bỏ qua.
  const TB_HOA = [['liemtrinh', 'phaquan', 'vukhuc', 'thaiduong'], ['thienco', 'thienluong', 'tuvi', 'thaiam'], ['thiendong', 'thienco', 'vanxuong', 'liemtrinh'],
    ['thaiam', 'thiendong', 'thienco', 'cumon'], ['thamlang', 'thaiam', 'huubat', 'thienco'], ['vukhuc', 'thamlang', 'thienluong', 'vankhuc'],
    ['thaiduong', 'vukhuc', 'thaiam', 'thiendong'], ['cumon', '?', 'vankhuc', 'vanxuong'], ['thienluong', 'tuvi', 'taphu', 'vukhuc'],
    ['phaquan', 'cumon', 'thaiam', 'thamlang']];
  for (let s = 0; s < 10; s++) for (let k = 0; k < 4; k++) if (TB_HOA[s][k] !== '?') eq(TU_HOA[s][k], TB_HOA[s][k], `Tân Biên Tứ hóa Can ${s} hóa ${k}`);
  // Các câu của sách đổi thành tính chất kiểm trên mọi lá số của một năm:
  // 「Cung an Thân chỉ có thể ở Mệnh, Phúc Đức, Quan Lộc, Thiên Di, Tài Bạch hoặc Phu Thê」; 「Thiên Hư bao giờ cũng đồng cung với Tuế Phá」;
  // Thiên Y an cùng cung Thiên Riêu.
  const THAN_OK = new Set(['menh', 'phucduc', 'quanloc', 'thiendi', 'taibach', 'phuthe']);
  for (let j = jdnOf(1990, 1, 1); j < jdnOf(1991, 1, 1); j += 5) for (let h = 0; h < 24; h += 2) {
    const s = fromJdn(j);
    const ch = tuvi({ y: s.y, m: s.m, d: s.d, h, gender: h % 4 ? 'nam' : 'nu' });
    ok(THAN_OK.has(ch.palaces.find((p) => p.isThan)!.id), 'cung an Thân');
    eq(ch.palaces.find((p) => p.branch === ch.where.get('thienhu'))!.thaiTue, 'Tuế Phá', 'Hư cùng Tuế Phá');
    eq(ch.where.get('thieny'), ch.where.get('thienrieu'), 'Y cùng Riêu');
  }
  // Lá số mẫu A ở phụ lục (tr. 353–356): nữ, Giáp Thìn, 10/9 âm, giờ Ngọ = 18/10/1904. Mọi sao đọc được trên bản quét, theo cung.
  const A = tuvi({ y: 1904, m: 10, d: 18, h: 12, gender: 'nu' });
  eq([A.lunar.day, A.lunar.month, A.lunar.year, A.cuc.n, A.menhBranch, A.thanBranch], [10, 9, 1904, 3, B('Thìn'), B('Thìn')]);
  const BOOK_A: Record<string, string> = {
    Tý: 'cumon taphu anquang', Sửu: 'thientuong thienkhoi dala quatu',
    Dần: 'thiendong thienluong huubat locton thienma thienkhoc thienquy', Mão: 'vukhuc:khoa thatsat kinhduong',
    Thìn: 'thaiduong:ky vanxuong linhtinh', Tỵ: 'diakhong diakiep thienhi thienhinh cothan battoa', Ngọ: 'thienco phuongcac',
    Mùi: 'tuvi phaquan:quyen thienviet', Thân: 'hoatinh longtri', Dậu: 'thienphu thienrieu thieny tamthai',
    Tuất: 'thaiam vankhuc thienhu', Hợi: 'liemtrinh:loc thamlang hongloan',
  };
  for (const [br, list] of Object.entries(BOOK_A)) {
    const p = A.palaces.find((x) => x.branch === B(br))!;
    eq(p.stars.map((s) => s.id + (s.hoa ? ':' + s.hoa : '')).sort(), list.split(' ').sort(), `lá số mẫu A, cung ${br}`);
  }
  eq(A.palaces.find((p) => p.branch === B('Thìn'))!.daiHan, [3, 12], 'mẫu A: Đại hạn đầu ở Mệnh, 3–12');
  eq(A.palaces.find((p) => p.branch === B('Mão'))!.daiHan, [13, 22], 'mẫu A: Dương nữ đi nghịch');
  // Lá số mẫu B ở phụ lục: nam, Tân Mùi, 30/11 âm, giờ Dần = 7/1/1932. Sao sách ghi phải có trong cung tương ứng của app.
  const Bc = tuvi({ y: 1932, m: 1, d: 7, h: 4, gender: 'nam' });
  eq([Bc.cuc.n, Bc.menhBranch, Bc.thanBranch], [3, B('Tuất'), B('Dần')]);
  const BOOK_B: Record<string, string> = {
    Hợi: 'tuvi thatsat', Ngọ: 'thaiam thiendong thienkhoi vankhuc:khoa', Mùi: 'thamlang vukhuc hoatinh thienhinh tamthai battoa',
    Thân: 'thaiduong:quyen cumon:loc vanxuong:ky dala hongloan cothan', Dậu: 'thientuong locton diakhong', Dần: 'thienviet taphu thienquy',
    Mão: 'liemtrinh phaquan phuongcac', Tỵ: 'thienphu thienma', Tuất: 'thienco thienluong',
  };
  for (const [br, list] of Object.entries(BOOK_B)) {
    const have = new Set(Bc.palaces.find((x) => x.branch === B(br))!.stars.map((s) => s.id + (s.hoa ? ':' + s.hoa : '')));
    for (const id of list.split(' ')) ok(have.has(id), `lá số mẫu B, cung ${br}: ${id}`);
  }
}

// ---- Đối chiếu Thiên Lương, 《Tử Vi Nghiệm Lý Toàn Thư》 (bản hải ngoại 1985, bản gõ 2007) — xem docs/tu-vi-doi-chieu.md mục 10 ----
{
  // Tứ hóa (bài 「Tứ Hóa đem lại sắc thái gì trong 10 Can」): khớp app 38/40 ô. Canh: sách ghi Nhật Vũ ĐỒNG ÂM (Đồng hóa Khoa,
  // Âm hóa Kỵ) và nói 「có thuyết」 Nhật Vũ Âm Đồng (cách của app, 全書, Tân Biên) → khai báo dị bản ở hai ô đó.
  const TL_HOA = [['liemtrinh', 'phaquan', 'vukhuc', 'thaiduong'], ['thienco', 'thienluong', 'tuvi', 'thaiam'], ['thiendong', 'thienco', 'vanxuong', 'liemtrinh'],
    ['thaiam', 'thiendong', 'thienco', 'cumon'], ['thamlang', 'thaiam', 'huubat', 'thienco'], ['vukhuc', 'thamlang', 'thienluong', 'vankhuc'],
    ['thaiduong', 'vukhuc', 'thiendong', 'thaiam'], ['cumon', 'thaiduong', 'vankhuc', 'vanxuong'], ['thienluong', 'tuvi', 'taphu', 'vukhuc'],
    ['phaquan', 'cumon', 'thaiam', 'thamlang']];
  for (let s = 0; s < 10; s++) for (let k = 0; k < 4; k++) {
    if (s === 6 && k >= 2) ok(TU_HOA[s][k] !== TL_HOA[s][k], `dị bản đã khai báo: Canh hóa ${k} (Thiên Lương: Đồng Khoa, Âm Kỵ)`);
    else eq(TU_HOA[s][k], TL_HOA[s][k], `Thiên Lương Tứ hóa Can ${s} hóa ${k}`);
  }
  // Khôi – Việt (hai bài về Thiên Ất Quý Nhân): Canh Tân cùng Ngọ – Dần, như Tân Biên và app; sách ghi 「có sách lại ghi Giáp Mậu Canh cùng ở Sửu Mùi」.
  const TL_KV: [number, number][] = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [6, 2], [6, 2], [3, 5], [3, 5]];
  eq(KHOI_VIET, TL_KV, 'Thiên Lương Khôi–Việt');
  // Trường Sinh (bài 「Người thuộc Thổ ngũ cục…」): Thủy Thân, Mộc Hợi, Kim Tỵ, Hỏa Dần; Thổ 「được cho đứng chung với Thủy」 (Thân).
  // Sách đề nghị riêng Thổ khởi ở Ngọ: chỉ là kiến giải của tác giả, không theo.
  eq(TRUONG_SINH_START, { thuy: B('Thân'), tho: B('Thân'), moc: B('Hợi'), kim: B('Tỵ'), hoa: B('Dần') });

  // Các câu của sách đổi thành tính chất, kiểm trên mọi lá số (cách 3 ngày, đủ 12 giờ, cả hai giới) của hai năm 1990–1991:
  const at = (ch: ReturnType<typeof tuvi>, id: string) => ch.palaces.find((p) => p.branch === ch.where.get(id))!;
  // 「Kỹ thuật ổn định của vài tinh đẩu」 (Lê Hồng Đức, cuối sách): Văn Xương theo THÁNG và Tả Phù theo GIỜ luôn rơi vào cùng một cung chức.
  const XUONG_BY_MONTH = ['taibach', 'tatach', 'thiendi', 'nobo', 'quanloc', 'dientrach', 'phucduc', 'phumau', 'menh', 'huynhde', 'phuthe', 'tutuc'];
  const TA_BY_HOUR = ['phucduc', 'dientrach', 'quanloc', 'nobo', 'thiendi', 'tatach', 'taibach', 'tutuc', 'phuthe', 'huynhde', 'menh', 'phumau'];
  // Thiên Hình gắn với cung an Thân: 「Thân cư Mệnh thì Thiên Hình ở Ách hay Phụ Mẫu; cư Quan → Tử hay Điền; cư Tài → Bào hay Nô;
  // cư Di → Phối hay Quan; cư Phúc → Tài hay Phúc」; 「sinh giờ Tý thì cung Ách có Thiên Hình, sinh giờ Tỵ thì Mệnh có Thiên Hình」.
  const HINH_BY_THAN: Record<string, string[]> = {
    menh: ['tatach', 'phumau'], quanloc: ['tutuc', 'dientrach'], taibach: ['huynhde', 'nobo'], thiendi: ['phuthe', 'quanloc'], phucduc: ['taibach', 'phucduc'],
  };
  const STRONG = new Set(['menh', 'quanloc', 'taibach', 'phucduc', 'thiendi', 'phuthe']);
  for (let j = jdnOf(1990, 1, 1); j < jdnOf(1992, 1, 1); j += 3) for (let h = 0; h < 24; h += 2) {
    const s = fromJdn(j);
    const ch = tuvi({ y: s.y, m: s.m, d: s.d, h, gender: (j + h) % 2 ? 'nam' : 'nu' });
    const m = ch.lunar.monthUsed, hb = ch.hourBranch, than = ch.palaces.find((p) => p.isThan)!.id;
    eq(at(ch, 'vanxuong').id, XUONG_BY_MONTH[m - 1], `Văn Xương tháng ${m}`);
    eq(at(ch, 'taphu').id, TA_BY_HOUR[hb], `Tả Phù giờ ${hb}`);
    if (HINH_BY_THAN[than]) ok(HINH_BY_THAN[than].includes(at(ch, 'thienhinh').id), `Thiên Hình khi Thân cư ${than}`);
    if (hb === B('Tý')) eq(at(ch, 'thienhinh').id, 'tatach', 'giờ Tý: Ách có Thiên Hình');
    if (hb === B('Tỵ')) eq(at(ch, 'thienhinh').id, 'menh', 'giờ Tỵ: Mệnh có Thiên Hình');
    if (hb === B('Sửu')) eq(at(ch, 'thienhinh').id, 'taibach', 'giờ Sửu: Thiên Hình ở Tài Bạch');
    if (hb === B('Mùi')) eq(at(ch, 'thienhinh').id, 'phucduc', 'giờ Mùi: Thiên Hình ở Phúc Đức');
    // 「sinh vào các tháng âm (tháng chẵn) thì Địa Không luôn bám trụ ở Mệnh – Quan – Tài và Phúc – Di – Phối」
    if (m % 2 === 0) ok(STRONG.has(at(ch, 'diakhong').id), `tháng ${m}: Địa Không ở cung mạnh`);
    // Vòng Thái Tuế: 「tam hợp Thái Tuế luôn có Long… tuổi Dương chỉ có 1 Long, tuổi âm đủ cả Long Phượng」;
    // 「chỉ có tam hợp Tuế Phá – Tang Môn – Điếu Khách bất cứ tuổi nào đều có Mã」; 「Cô Thần Quả Tú không bao giờ… chung với Thái Tuế」.
    const ring = (id: string) => at(ch, id).thaiTue;
    const TT = ['Thái Tuế', 'Quan Phù', 'Bạch Hổ'];
    ok(TT.includes(ring('longtri')), 'Long Trì trong tam hợp Thái Tuế');
    eq(TT.includes(ring('phuongcac')), !ch.yearYang, 'Phượng Các trong tam hợp Thái Tuế chỉ với tuổi âm');
    ok(['Tuế Phá', 'Tang Môn', 'Điếu Khách'].includes(ring('thienma')), 'Thiên Mã trong tam hợp Tuế Phá');
    ok(!TT.includes(ring('cothan')) && !TT.includes(ring('quatu')), 'Cô Quả ngoài tam hợp Thái Tuế');
  }
  // Hai lá số ví dụ trong bài Cô Thần Quả Tú (sách không ghi năm dương; lấy 60 năm sau cho nằm trong khoảng lịch đã kiểm):
  // a) Đinh Mão, 11/5 âm, giờ Sửu: 「Cô Quả nhập mệnh ở Tỵ… mệnh ở vị trí Tang Môn… Thân ở vị trí Quan Phù」.
  const a = tuvi({ y: 1987, m: 6, d: 6, h: 2, gender: 'nam' });
  eq([a.lunar.day, a.lunar.month, a.menhBranch, a.where.get('cothan')], [11, 5, B('Tỵ'), B('Tỵ')], 'ví dụ Đinh Mão');
  eq([at(a, 'cothan').thaiTue, a.palaces.find((p) => p.isThan)!.thaiTue], ['Tang Môn', 'Quan Phù']);
  // b) Mậu Ngọ, 9/4 âm, giờ Mùi: 「Hỏa mệnh vô chính diệu ở vị trí Quan Phù… THÂN ở Tuế Phá」.
  const bb = tuvi({ y: 1978, m: 5, d: 15, h: 14, gender: 'nam' });
  const mp = bb.palaces.find((p) => p.branch === bb.menhBranch)!;
  eq([bb.lunar.day, bb.lunar.month, bb.banMenh.element, mp.thaiTue, bb.palaces.find((p) => p.isThan)!.thaiTue], [9, 4, 'hoa', 'Quan Phù', 'Tuế Phá'], 'ví dụ Mậu Ngọ');
  ok(mp.stars.length > 0 && mp.stars.every((s) => STAR.get(s.id)!.kind !== 'chinh'), 'ví dụ Mậu Ngọ: Mệnh vô chính diệu');
  // Tiểu sử tác giả: sinh 12/7/1910 「nhằm ngày 06 tháng 06」; mất 22/8 Giáp Tý (sách in năm 1985, nhưng 22/8 Giáp Tý là 17/9/1984).
  const tl = tuvi({ y: 1910, m: 7, d: 12, h: 6, gender: 'nam' });
  eq([tl.lunar.day, tl.lunar.month, tl.yearP.stem.name, tl.yearP.branch.name], [6, 6, 'Canh', 'Tuất'], 'ngày sinh cụ Thiên Lương');
  const death = tuvi({ y: 1984, m: 9, d: 17, h: 15, gender: 'nam' });
  eq([death.lunar.day, death.lunar.month, death.yearP.stem.name, death.yearP.branch.name], [22, 8, 'Giáp', 'Tý'], 'ngày mất 22/8 Giáp Tý');
}

// ---- Đối chiếu Nguyễn Anh Vũ, Trung Châu Tử Vi Đẩu Số – Tứ Hóa Phái (NXB Hồng Đức 2013) — docs/tu-vi-doi-chieu.md mục 11 ----
// Số trang là số trang sách.
{
  const words = (s: string) => s.split(' ');
  // tr. 42–43: bảng an Tử Vi, ngày 1 → 30
  const AV_TUVI: Record<number, string> = {
    2: 'Sửu Dần Dần Mão Mão Thìn Thìn Tỵ Tỵ Ngọ Ngọ Mùi Mùi Thân Thân Dậu Dậu Tuất Tuất Hợi Hợi Tý Tý Sửu Sửu Dần Dần Mão Mão Thìn',
    3: 'Thìn Sửu Dần Tỵ Dần Mão Ngọ Mão Thìn Mùi Thìn Tỵ Thân Tỵ Ngọ Dậu Ngọ Mùi Tuất Mùi Thân Hợi Thân Dậu Tý Dậu Tuất Sửu Tuất Hợi',
    4: 'Hợi Thìn Sửu Dần Tý Tỵ Dần Mão Sửu Ngọ Mão Thìn Dần Mùi Thìn Tỵ Mão Thân Tỵ Ngọ Thìn Dậu Ngọ Mùi Tỵ Tuất Mùi Thân Ngọ Hợi',
    5: 'Ngọ Hợi Thìn Sửu Dần Mùi Tý Tỵ Dần Mão Thân Sửu Ngọ Mão Thìn Dậu Dần Mùi Thìn Tỵ Tuất Mão Thân Tỵ Ngọ Hợi Thìn Dậu Ngọ Mùi',
    6: 'Dậu Ngọ Hợi Thìn Sửu Dần Tuất Mùi Tý Tỵ Dần Mão Hợi Thân Sửu Ngọ Mão Thìn Tý Dậu Dần Mùi Thìn Tỵ Sửu Tuất Mão Thân Tỵ Ngọ',
  };
  for (const c of [2, 3, 4, 5, 6]) {
    eq(words(AV_TUVI[c]).length, 30);
    words(AV_TUVI[c]).forEach((chi, i) => eq(tuViPosition(c, i + 1).pos, B(chi), `Tứ Hóa Phái: Cục ${c} ngày ${i + 1}`));
  }
  // tr. 42: bảng lập Cục. Sách in 「Thổ lục cục」 ở bảng này; đó là Thổ ngũ cục.
  const AV_CUC: [string, number[]][] = [['Tý Sửu Ngọ Mùi', [4, 2, 6, 5, 3]], ['Dần Mão Thân Dậu', [2, 6, 5, 3, 4]], ['Thìn Tỵ Tuất Hợi', [6, 5, 3, 4, 2]]];
  let cells = 0;
  for (const [chiList, byPair] of AV_CUC) for (const chi of words(chiList)) byPair.forEach((cuc, pair) => {
    const p = pillarFromStemBranch(pair * 2 + (B(chi) % 2), B(chi))!;
    eq(CUC[napAm(p).el].n, cuc, `Tứ Hóa Phái: Cục của ${p.stem.name} ${chi}`); cells++;
  });
  eq(cells, 60);
  // tr. 43: bốn cột Tứ hóa. Cột 1 (Toàn tập, Lục Bân Triệu, Khâm Thiên môn) trùng bảng của app; ba cột kia khác ở các ô khai báo dưới.
  const col1 = ['liemtrinh phaquan vukhuc thaiduong', 'thienco thienluong tuvi thaiam', 'thiendong thienco vanxuong liemtrinh', 'thaiam thiendong thienco cumon', 'thamlang thaiam huubat thienco',
    'vukhuc thamlang thienluong vankhuc', 'thaiduong vukhuc thaiam thiendong', 'cumon thaiduong vankhuc vanxuong', 'thienluong tuvi taphu vukhuc', 'phaquan cumon thaiam thamlang'].map(words);
  eq(TU_HOA, col1, 'Tứ Hóa Phái: cột Khâm Thiên môn');
  const diffs = (col: Record<number, string>) => TU_HOA.flatMap((row, s) => (col[s] ? words(col[s]) : row).flatMap((id, i) => (id === row[i] ? [] : [`${s}.${i}:${id}`])));
  eq(diffs({ 6: 'thaiduong vukhuc thiendong thaiam', 8: 'thienluong tuvi thienphu vukhuc' }), ['6.2:thiendong', '6.3:thaiam', '8.2:thienphu'], 'cột Toàn thư, Mân phái');
  eq(diffs({ 4: 'thamlang thaiam thaiduong thienco', 6: 'thaiduong vukhuc thienphu thiendong', 8: 'thienluong tuvi thienphu vukhuc' }), ['4.2:thaiduong', '6.2:thienphu', '8.2:thienphu'], 'cột Vương Đình Chi');
  eq(diffs({ 6: 'thaiduong vukhuc thiendong thientuong' }), ['6.2:thiendong', '6.3:thientuong'], 'cột một số chi lưu Bắc phái');
  // tr. 38–40: ví dụ lập mệnh bàn (nữ, 1/10/1970 10h10 = 2/9 Canh Tuất giờ Tỵ)
  const ex = tuvi({ y: 1970, m: 10, d: 1, h: 10, gender: 'nu' });
  eq([ex.lunar.day, ex.lunar.month, ex.cuc.name, ex.menhBranch, ex.menhStem, ex.thanBranch, palaceStem(ex.yearP.stem.idx, B('Mão'))], [2, 9, 'Kim tứ cục', B('Tỵ'), 7, B('Mão'), 5], 'ví dụ Canh Tuất');

  // ---- 12 lá số in sẵn (chương 9 và 11). Chép mọi sao mà app có; hậu tố *L *Q *K *Y = Hóa Lộc, Quyền, Khoa, Kỵ.
  // Lá nào sách không ghi đủ ngày sinh thì dùng một ngày dương khớp tháng, giờ suy ra từ Phụ–Bật, Xương–Khúc.
  // Ba chỗ in lỗi đã sửa khi chép: H.54 in chữ Khoa cạnh Thái Dương (Quý là Thái Âm hóa Khoa, theo bảng tr. 43: chuyển chữ này sang Thái Âm);
  // H.66 in Linh Tinh hai lần (ô Tỵ đọc là Hỏa Tinh); H.67 in chữ Khoa cạnh Văn Xương thay vì Tả Phụ.
  type Book = { fig: number; at: [number, number, number, number]; g: Gender; menh: string; cuc: number; p: Record<string, string> };
  const BOOK: Book[] = [
    { fig: 54, at: [1963, 12, 20, 18], g: 'nam', menh: 'Mão', cuc: 2, p: { Tỵ: 'thientuong thienviet thienma cothan', Ngọ: 'thienluong hoatinh thienhi tamthai', Mùi: 'liemtrinh thatsat linhtinh longtri phuongcac thienhinh', Thân: 'diakiep battoa', Thìn: 'cumon*Q thienquy anquang', Dậu: 'thienhu', Mão: 'tuvi thamlang*Y thienkhoi thienkhoc', Tuất: 'thiendong', Dần: 'thienco thaiam*K taphu diakhong', Sửu: 'thienphu vanxuong vankhuc kinhduong quatu', Tý: 'thaiduong locton huubat hongloan', Hợi: 'vukhuc phaquan*L dala thienrieu' } },
    { fig: 61, at: [1978, 12, 2, 10], g: 'nu', menh: 'Mùi', cuc: 6, p: { Tỵ: 'thienphu vanxuong locton', Ngọ: 'thiendong thaiam*Q diakhong hoatinh kinhduong', Mùi: 'vukhuc thamlang*L thienhinh thienviet', Thân: 'thaiduong cumon linhtinh', Thìn: 'diakiep dala', Dậu: 'thientuong vankhuc hongloan', Mão: 'liemtrinh phaquan thienhi', Tuất: 'thienco*Y thienluong', Dần: 'taphu', Sửu: 'thienkhoi', Tý: 'huubat*K', Hợi: 'tuvi thatsat thienrieu' } },
    { fig: 62, at: [1985, 4, 25, 10], g: 'nam', menh: 'Hợi', cuc: 5, p: { Tỵ: 'vanxuong', Ngọ: 'thienco*L taphu diakhong', Mùi: 'tuvi*K phaquan', Thân: 'huubat thienhi hoatinh thienviet', Thìn: 'thaiduong diakiep kinhduong', Dậu: 'thienphu vankhuc', Mão: 'vukhuc thatsat thienrieu linhtinh locton', Tuất: 'thaiam*Y', Dần: 'thiendong thienluong*Q hongloan dala', Sửu: 'thientuong', Tý: 'cumon thienkhoi', Hợi: 'liemtrinh thamlang thienhinh' } },
    { fig: 63, at: [1973, 1, 11, 6], g: 'nu', menh: 'Tuất', cuc: 4, p: { Tỵ: 'thientuong hoatinh thienviet', Ngọ: 'thienluong*L', Mùi: 'liemtrinh thatsat vanxuong vankhuc', Thân: 'thienhinh diakhong', Thìn: 'cumon', Dậu: 'thienhi', Mão: 'tuvi*Q thamlang taphu*K hongloan thienkhoi', Tuất: 'thiendong dala', Dần: 'thienco thaiam diakiep', Sửu: 'thienphu linhtinh', Tý: 'thaiduong thienrieu kinhduong', Hợi: 'vukhuc*Y phaquan huubat locton' } },
    { fig: 64, at: [1970, 12, 5, 4], g: 'nam', menh: 'Tuất', cuc: 5, p: { Tỵ: 'thaiam*K hongloan linhtinh', Ngọ: 'thamlang vankhuc', Mùi: 'thiendong*Y cumon thienhinh thienviet dala', Thân: 'vukhuc*Q thientuong vanxuong locton', Thìn: 'thienphu liemtrinh', Dậu: 'thaiduong*L thienluong diakhong kinhduong', Mão: 'hoatinh', Tuất: 'thatsat', Dần: 'phaquan taphu', Sửu: 'diakiep thienkhoi', Tý: 'tuvi huubat', Hợi: 'thienco' } },
    { fig: 65, at: [1975, 11, 6, 10], g: 'nam', menh: 'Ngọ', cuc: 3, p: { Tỵ: 'tuvi*K thatsat vanxuong', Ngọ: 'thienhi thienhinh diakhong', Thân: 'thienviet', Thìn: 'thienco*L thienluong*Q diakiep kinhduong', Dậu: 'phaquan liemtrinh vankhuc', Mão: 'thientuong linhtinh locton', Tuất: 'thienrieu', Dần: 'thaiduong cumon hoatinh dala', Sửu: 'vukhuc thamlang taphu huubat', Tý: 'thiendong thaiam*Y hongloan thienkhoi', Hợi: 'thienphu' } },
    { fig: 66, at: [1938, 11, 20, 8], g: 'nu', menh: 'Ngọ', cuc: 6, p: { Tỵ: 'tuvi thatsat thienhinh hoatinh locton', Ngọ: 'vanxuong kinhduong', Mùi: 'thienhi diakhong linhtinh thienviet', Thân: 'vankhuc', Thìn: 'thienco*Y thienluong dala', Dậu: 'phaquan liemtrinh thienrieu', Mão: 'thientuong diakiep', Dần: 'thaiduong cumon huubat*K', Sửu: 'vukhuc thamlang*L hongloan thienkhoi', Tý: 'thiendong thaiam*Q taphu', Hợi: 'thienphu' } },
    { fig: 67, at: [1962, 10, 8, 20], g: 'nam', menh: 'Tý', cuc: 3, p: { Tỵ: 'thienhinh thienviet', Ngọ: 'thienco', Mùi: 'tuvi*Q phaquan thienhi', Thìn: 'thaiduong', Dậu: 'thienphu thienrieu diakiep', Mão: 'vukhuc*Y thatsat thienkhoi', Tuất: 'thaiam dala', Dần: 'thiendong thienluong*L vankhuc huubat', Sửu: 'thientuong hongloan diakhong linhtinh', Tý: 'cumon vanxuong taphu*K kinhduong', Hợi: 'liemtrinh thamlang hoatinh locton' } },
    { fig: 68, at: [1988, 9, 11, 22], g: 'nu', menh: 'Tuất', cuc: 2, p: { Tỵ: 'liemtrinh thamlang*L thienhi locton', Ngọ: 'cumon kinhduong', Mùi: 'thientuong thienviet', Thân: 'thiendong thienluong thienrieu', Thìn: 'thaiam*Q thienhinh dala', Dậu: 'vukhuc thatsat linhtinh', Mão: 'thienphu vankhuc huubat*K', Tuất: 'thaiduong diakiep', Sửu: 'tuvi phaquan hoatinh thienkhoi', Tý: 'thienco*Y diakhong', Hợi: 'vanxuong taphu hongloan' } },
    // sinh 7/5 NHUẬN năm Tân Hợi: sách an theo tháng 5
    { fig: 69, at: [1971, 6, 29, 10], g: 'nu', menh: 'Sửu', cuc: 5, p: { Tỵ: 'thaiam vanxuong*Y thienrieu', Ngọ: 'thamlang huubat diakhong thienkhoi', Mùi: 'thiendong cumon*L', Thân: 'vukhuc thientuong taphu dala', Thìn: 'thienphu liemtrinh hongloan diakiep', Dậu: 'thaiduong*Q thienluong vankhuc*K locton', Mão: 'linhtinh', Tuất: 'thatsat thienhi kinhduong', Dần: 'phaquan hoatinh thienviet', Sửu: 'thienhinh', Tý: 'tuvi', Hợi: 'thienco' } },
    { fig: 70, at: [1991, 9, 21, 8], g: 'nu', menh: 'Tỵ', cuc: 2, p: { Tỵ: 'thaiduong*Q', Ngọ: 'phaquan vanxuong*Y thienkhoi', Mùi: 'thienco diakhong', Thân: 'tuvi thienphu vankhuc*K hongloan thienrieu dala', Thìn: 'vukhuc thienhinh', Dậu: 'thaiam locton', Mão: 'thiendong huubat diakiep', Tuất: 'thamlang kinhduong', Dần: 'thatsat thienhi linhtinh thienviet', Sửu: 'thienluong hoatinh', Tý: 'liemtrinh thientuong', Hợi: 'cumon*L taphu' } },
    { fig: 71, at: [2002, 11, 5, 4], g: 'nam', menh: 'Dậu', cuc: 5, p: { Tỵ: 'thienco linhtinh thienviet', Ngọ: 'tuvi*Q vankhuc thienhinh', Thân: 'phaquan vanxuong', Thìn: 'thatsat', Dậu: 'hongloan diakhong', Mão: 'thaiduong thienluong*L thienhi hoatinh thienkhoi', Tuất: 'liemtrinh thienphu thienrieu dala', Dần: 'vukhuc*Y thientuong', Sửu: 'thiendong cumon taphu*K huubat diakiep', Tý: 'thamlang kinhduong', Hợi: 'thaiam locton' } },
  ];
  const HOA_CH: Record<string, string> = { loc: 'L', quyen: 'Q', khoa: 'K', ky: 'Y' };
  // Chỗ lệch đã biết (mục 11.3): [hình, sao]. Hỏa–Linh kiểm riêng ở dưới.
  const AV_DEVIATE = new Set(['54.thienquy', '64.thienkhoi', '64.thienviet']);
  for (const bk of BOOK) {
    const [y, m, d, h] = bk.at;
    const ch = tuvi({ y, m, d, h, gender: bk.g });
    eq([ch.menhBranch, ch.cuc.n], [B(bk.menh), bk.cuc], `H.${bk.fig}: Mệnh, Cục`);
    const hourB = Math.floor((h + 1) / 2) % 12;
    const [hs, ls] = HOA_LINH_START[ch.yearP.branch.idx % 4];
    for (const [chi, list] of Object.entries(bk.p)) for (const tok of words(list)) {
      const [id, hoa] = tok.split('*');
      // sách đếm cả Hỏa lẫn Linh theo chiều THUẬN, không xét âm dương, nam nữ
      if (id === 'hoatinh' || id === 'linhtinh') { eq(B(chi), mod((id === 'hoatinh' ? hs : ls) + hourB, 12), `H.${bk.fig}: ${id} đếm thuận`); continue; }
      const pos = ch.where.get(id)!;
      if (AV_DEVIATE.has(`${bk.fig}.${id}`)) { ok(pos !== B(chi), `H.${bk.fig}: ${id} vẫn là chỗ lệch đã khai báo`); continue; }
      eq(pos, B(chi), `H.${bk.fig}: ${id}`);
      const appHoa = ch.palaces[pos].stars.find((s) => s.id === id)!.hoa;
      eq(appHoa ? HOA_CH[appHoa] : undefined, hoa, `H.${bk.fig}: hóa của ${id}`);
    }
  }
}

// ---- Đối chiếu 《Tứ Hóa Phái》 TẬP 2 (Thiên Cơ Luận; NXB Hồng Đức 2012) — docs/tu-vi-doi-chieu.md mục 12 ----
// Số trang là số trang sách. Hình chép từ ảnh trang, không dựa vào chữ OCR.
{
  const words = (s: string) => s.split(' ').filter(Boolean);
  const hourOf = (h: number) => Math.floor((h + 1) / 2) % 12;
  // tr. 507: bảng Tuần Không của sáu tuần giáp
  const TUAN: [string, string][] = [['Tuất', 'Hợi'], ['Thân', 'Dậu'], ['Ngọ', 'Mùi'], ['Thìn', 'Tỵ'], ['Dần', 'Mão'], ['Tý', 'Sửu']];
  for (let y = 1924; y < 1984; y++) {
    const ch = tuvi({ y, m: 7, d: 1, h: 12, gender: 'nam' });
    eq(ch.tuanBranches, TUAN[Math.floor(mod(y - 1924, 60) / 10)].map(B), `Tứ Hóa Phái tập 2: Tuần Không năm ${y}`);
  }
  // tr. 74–76: giờ sinh quyết định cung an Thân; tr. 418–419: ba câu về giờ Tý, giờ Mão và tháng 3, tháng 5
  const THAN_BY_HOUR = ['menh', 'phucduc', 'quanloc', 'thiendi', 'taibach', 'phuthe'];
  for (let j = jdnOf(1990, 1, 1); j < jdnOf(1991, 1, 1); j += 5) for (let h = 0; h < 24; h += 2) {
    const ch = tuvi({ ...fromJdn(j), h, gender: 'nam' });
    const hb = hourOf(h), w = (id: string) => ch.where.get(id)!;
    eq(ch.palaces.find((p) => p.isThan)!.id, THAN_BY_HOUR[hb % 6], 'cung Thân theo giờ');
    if (hb === B('Tý')) eq([w('diakhong'), w('diakiep')], [B('Hợi'), B('Hợi')], 'giờ Tý: Không Kiếp ở Hợi');
    if (hb === B('Mão')) eq([w('vanxuong'), w('vankhuc')], [B('Mùi'), B('Mùi')], 'giờ Mão: Xương Khúc đồng cung ở Mùi');
    if (ch.lunar.monthUsed === 3 || ch.lunar.monthUsed === 5) eq([w('taphu'), w('huubat')].sort((a, b) => a - b), [B('Ngọ'), B('Thân')], 'tháng 3, 5: Phụ Bật ở Ngọ và Thân');
  }

  // ---- hình chỉ có chính tinh: 12 cung chép từ Tý đến Hợi ----
  const CH: Record<string, string> = { T: 'tuvi', Co: 'thienco', D: 'thaiduong', V: 'vukhuc', Do: 'thiendong', Li: 'liemtrinh', Ph: 'thienphu', Am: 'thaiam', Th: 'thamlang', Cu: 'cumon', Tu: 'thientuong', Lu: 'thienluong', S: 'thatsat', Pq: 'phaquan' };
  const layouts = new Map<number, string>();
  for (let j = jdnOf(1990, 1, 1); j < jdnOf(1991, 1, 1) && layouts.size < 12; j++) {
    const ch = tuvi({ ...fromJdn(j), h: 12, gender: 'nam' });
    layouts.set(ch.tuVi.pos, BRANCHES.map((_, b) => Object.values(CH).filter((id) => ch.where.get(id) === b).sort().join(' ')).join('|'));
  }
  eq(layouts.size, 12);
  const norm = (s: string) => s.split('|').map((cell) => words(cell).map((c) => CH[c]).sort().join(' ')).join('|');
  // [tập hợp số hình dùng chung một thế, 12 ô Tý → Hợi]
  const MAIN: [string, string][] = [
    ['1 17', '|||Li Pq||Ph|Do Am|V Th|D Cu|Tu|Co Lu|T S'],
    ['2 3 13 25 35', 'V Ph|D Am|Th|Co Cu|T Tu|Lu|S||Li||Pq|Do'],
    ['4 5 10 12 16 40 41 42 43', 'T||Pq||Li Ph|Am|Th|Do Cu|V Tu|D Lu|S|Co'],
    ['6 20 39', 'Do Am|V Th|D Cu|Tu|Co Lu|T S||||Li Pq||Ph'],
    ['7 15', 'S||Li||Pq|Do|V Ph|D Am|Th|Co Cu|T Tu|Lu'],
    ['14 29 30', 'Li Tu|Lu|S|Do|V|D|Pq|Co|T Ph|Am|Th|Cu'],
    ['19', 'Pq|Co|T Ph|Am|Th|Cu|Li Tu|Lu|S|Do|V|D'],
    ['23 28', 'Co|T Pq||Ph|Am|Li Th|Cu|Tu|Do Lu|V S|D|'],
    ['24 31 32', 'Cu|Tu|Do Lu|V S|D||Co|T Pq||Ph|Am|Li Th'],
    ['26 27', 'Th|Do Cu|V Tu|D Lu|S|Co|T||Pq||Li Ph|Am'],
    ['33 34', 'D|Ph|Co Am|T Th|Cu|Tu|Lu|Li S|||Do|V Pq'],
  ];
  let figs = 0;
  for (const [ids, cells] of MAIN) {
    ok([...layouts.values()].includes(norm(cells)), `Tứ Hóa Phái tập 2, H.${ids}: bố cục 14 chính tinh`);
    figs += words(ids).length;
  }
  eq(figs, 34);

  // Hình chỉ ghi Tứ hóa năm sinh và Lộc Tồn, Kình, Đà: [hình, Can năm, {sao: hóa}, chi của Lộc Tồn]
  const HOA_ONLY: [number, number, Record<string, number>, string][] = [
    [10, 3, { thaiam: 0, thiendong: 1, thienco: 2, cumon: 3 }, 'Ngọ'], [27, 2, { thiendong: 0, thienco: 1, vanxuong: 2, liemtrinh: 3 }, 'Tỵ'],
    [39, 0, { liemtrinh: 0, phaquan: 1, vukhuc: 2, thaiduong: 3 }, 'Dần'],
    // H.41 in chữ Quyền cạnh Thiên Tướng (sao không có Tứ hóa): bỏ ô Quyền
    [41, 1, { thienco: 0, tuvi: 2, thaiam: 3 }, 'Mão'], [42, 2, { thiendong: 0, thienco: 1, liemtrinh: 3 }, 'Tỵ'],
  ];
  for (const [fig, stem, hoa, loc] of HOA_ONLY) {
    for (const [id, k] of Object.entries(hoa)) eq(TU_HOA[stem][k], id, `tập 2 H.${fig}: Tứ hóa ${id}`);
    eq(LOC_TON[stem], B(loc), `tập 2 H.${fig}: Lộc Tồn`);
  }

  // ---- hình có phụ tinh, Tứ hóa: ngày dương được tìm để khớp can chi năm, tháng, giờ mà sao trên hình đòi hỏi ----
  // Hậu tố *L *Q *K *Y = Hóa Lộc, Quyền, Khoa, Kỵ. Âm Sát, Hàm Trì không chép vì app chưa an.
  type Book = { fig: number; at: [number, number, number, number]; menh: string; cuc: number; p: Record<string, string> };
  const BOOK: Book[] = [
    { fig: 9, at: [1950, 10, 12, 8], menh: 'Ngọ', cuc: 3, p: { Tỵ: 'liemtrinh thamlang thienhinh hoatinh', Ngọ: 'cumon vanxuong', Mùi: 'thientuong thienviet dala linhtinh thienhi diakhong', Thân: 'thiendong*Y thienluong thienma vankhuc locton', Dậu: 'vukhuc*Q thatsat thienrieu kinhduong', Tuất: 'thaiduong*L', Tý: 'thienco taphu', Sửu: 'tuvi phaquan thienkhoi hongloan', Dần: 'huubat', Mão: 'thienphu diakiep', Thìn: 'thaiam*K' } },
    { fig: 36, at: [1975, 11, 20, 0], menh: 'Hợi', cuc: 5, p: { Tỵ: 'thienma', Ngọ: 'thienco*L thienhinh thienhi', Mùi: 'tuvi*K phaquan', Thân: 'thienviet', Dậu: 'thienphu hoatinh', Tuất: 'thaiam*Y thienrieu vanxuong linhtinh', Hợi: 'liemtrinh thamlang diakiep diakhong', Tý: 'cumon thienkhoi hongloan', Sửu: 'thientuong taphu huubat', Dần: 'thiendong thienluong*Q dala', Mão: 'vukhuc thatsat locton', Thìn: 'thaiduong vankhuc kinhduong' } },
    { fig: 44, at: [1964, 2, 13, 22], menh: 'Mão', cuc: 6, p: { Tỵ: 'vukhuc*K phaquan*Q thienhi', Ngọ: 'thaiduong*Y', Mùi: 'thienphu thienviet', Thân: 'thienco thaiam', Dậu: 'tuvi thamlang thienhinh linhtinh', Tuất: 'cumon huubat diakiep', Hợi: 'thientuong vanxuong hongloan', Tý: 'thienluong diakhong', Sửu: 'liemtrinh*L thatsat thienrieu hoatinh thienkhoi dala', Dần: 'locton', Mão: 'vankhuc kinhduong', Thìn: 'thiendong taphu' } },
    { fig: 45, at: [1949, 12, 5, 4], menh: 'Dậu', cuc: 4, p: { Tỵ: 'tuvi thatsat hoatinh dala', Ngọ: 'vankhuc*Y thienhinh locton', Mùi: 'kinhduong', Thân: 'vanxuong thienhi thienviet', Dậu: 'phaquan liemtrinh diakhong', Tuất: 'thienrieu', Hợi: 'thienphu', Tý: 'thiendong thaiam linhtinh thienkhoi', Sửu: 'vukhuc*L thamlang*Q taphu huubat diakiep', Dần: 'thaiduong cumon hongloan', Mão: 'thientuong', Thìn: 'thienco thienluong*K' } },
    { fig: 46, at: [1973, 10, 10, 10], menh: 'Tỵ', cuc: 5, p: { Tỵ: 'thienluong vanxuong thienhinh thienviet', Ngọ: 'thatsat diakhong', Thân: 'liemtrinh thienhi hoatinh', Dậu: 'vankhuc thienrieu', Tuất: 'phaquan*L', Hợi: 'thiendong dala', Tý: 'vukhuc thienphu taphu locton', Sửu: 'thaiduong thaiam*K kinhduong', Dần: 'thamlang*Y huubat hongloan', Mão: 'thienco cumon*Q linhtinh thienkhoi', Thìn: 'tuvi thientuong diakiep' } },
    { fig: 47, at: [1951, 7, 16, 18], menh: 'Tuất', cuc: 3, p: { Tỵ: 'thaiduong*Q huubat', Ngọ: 'phaquan thienhi thienrieu hoatinh thienkhoi', Mùi: 'thienco linhtinh', Thân: 'tuvi thienphu diakiep dala', Dậu: 'thaiam taphu locton', Tuất: 'thamlang kinhduong', Hợi: 'cumon*L', Tý: 'liemtrinh thientuong hongloan', Sửu: 'thienluong vanxuong*Y vankhuc*K', Dần: 'thatsat thienhinh diakhong thienviet', Mão: 'thiendong', Thìn: 'vukhuc' } },
    { fig: 48, at: [1979, 4, 6, 2], menh: 'Mão', cuc: 6, p: { Tỵ: 'tuvi thatsat vankhuc*Y dala', Ngọ: 'taphu locton', Mùi: 'kinhduong', Thân: 'huubat hongloan thienviet', Dậu: 'phaquan liemtrinh vanxuong', Tuất: 'diakhong hoatinh', Hợi: 'thienphu thienhinh linhtinh', Tý: 'thiendong thaiam diakiep thienkhoi', Sửu: 'vukhuc*L thamlang*Q', Dần: 'thaiduong cumon thienhi', Mão: 'thientuong thienrieu', Thìn: 'thienco thienluong*K' } },
    { fig: 49, at: [1958, 4, 20, 12], menh: 'Tuất', cuc: 2, p: { Tỵ: 'cumon hongloan diakhong diakiep locton', Ngọ: 'liemtrinh thientuong taphu kinhduong', Mùi: 'thienluong hoatinh thienviet', Thân: 'thatsat huubat*K', Dậu: 'thiendong linhtinh', Tuất: 'vukhuc vankhuc', Hợi: 'thaiduong thienhi thienhinh', Tý: 'phaquan', Sửu: 'thienco*Y thienkhoi', Dần: 'tuvi thienphu', Mão: 'thaiam*Q thienrieu', Thìn: 'thamlang*L vanxuong dala' } },
  ];
  const HOA_CH: Record<string, string> = { loc: 'L', quyen: 'Q', khoa: 'K', ky: 'Y' };
  // Chỗ lệch đã biết: H.9 sinh năm Canh, sách an Khôi Sửu – Việt Mùi (cách 全書), app Ngọ – Dần. Hỏa–Linh kiểm riêng.
  const DEV2 = new Set(['9.thienkhoi', '9.thienviet']);
  let linhOrHoaDiffers = 0;
  for (const bk of BOOK) {
    const [y, m, d, h] = bk.at;
    const ch = tuvi({ y, m, d, h, gender: 'nam' });
    eq([ch.menhBranch, ch.cuc.n], [B(bk.menh), bk.cuc], `tập 2 H.${bk.fig}: Mệnh, Cục`);
    const [hs, ls] = HOA_LINH_START[ch.yearP.branch.idx % 4];
    for (const [chi, list] of Object.entries(bk.p)) for (const tok of words(list)) {
      const [id, hoa] = tok.split('*');
      if (id === 'hoatinh' || id === 'linhtinh') {
        eq(B(chi), mod((id === 'hoatinh' ? hs : ls) + hourOf(h), 12), `tập 2 H.${bk.fig}: ${id} đếm thuận`);
        if (ch.where.get(id) !== B(chi)) linhOrHoaDiffers++;
        continue;
      }
      const pos = ch.where.get(id)!;
      if (DEV2.has(`${bk.fig}.${id}`)) { ok(pos !== B(chi), `tập 2 H.${bk.fig}: ${id} vẫn là chỗ lệch đã khai báo`); continue; }
      eq(pos, B(chi), `tập 2 H.${bk.fig}: ${id}`);
      const appHoa = ch.palaces[pos].stars.find((s) => s.id === id)!.hoa;
      eq(appHoa ? HOA_CH[appHoa] : undefined, hoa, `tập 2 H.${bk.fig}: hóa của ${id}`);
    }
  }
  // Sáu lá không sinh giờ Tý hay Ngọ (H.9, 44–48): mỗi lá app lệch đúng một trong Hỏa, Linh. H.36 (giờ Tý), H.49 (giờ Ngọ) trùng.
  eq(linhOrHoaDiffers, 6, 'tập 2: số lá lệch Hỏa–Linh');

  // Can cung in trên H.9 (năm Canh) và H.27 (năm Bính), từ Dần đến Sửu
  eq([...Array(12)].map((_, i) => palaceStem(6, mod(2 + i, 12))), [4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5], 'H.9: can cung');
  eq([...Array(12)].map((_, i) => palaceStem(2, mod(2 + i, 12))), [6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7], 'H.27: can cung');
}

// ---- Lời diễn giải: sao, cung, bước tính nào cũng phải có trích dẫn (tài liệu mục 13) ----
for (const s of STARS) ok(STAR_INFO[s.id] && STAR_SOURCE[s.id]?.length, `thiếu lời hoặc căn cứ cho ${s.id}`);
for (const p of PALACES) ok(PALACE_INFO[p.id] && PALACE_SOURCE[p.id]?.length, `thiếu lời hoặc căn cứ cho cung ${p.id}`);
for (const g of ['nam', 'nu'] as Gender[]) for (const st of tuvi({ y: 1990, m: 5, d: 15, h: 23, gender: g }).steps) ok(st.label in STEP_SOURCE, `thiếu căn cứ cho bước ${st.label}`);
// bước Cục ghi tên hành, không ghi khóa trong mã
for (let y = 1980; y < 1990; y++) for (let h = 0; h < 24; h += 2) { const f = tuvi({ y, m: 5, d: 15, h, gender: 'nam' }).steps.find((s) => s.label === 'Cục')!.formula; ok(/ (Kim|Mộc|Thủy|Hỏa|Thổ) \(\1\)$/.test(f), f); }
for (const id of Object.keys(STAR_SOURCE)) ok(STAR.has(id), id);
for (const v of VARIANTS) ok(v.indexOf(': ') > 0, `dị bản thiếu tiêu đề: ${v.slice(0, 30)}`);

// ---- Tam phương tứ chính ----
eq(tamPhuong(B('Dần')), { self: 2, doi: 8, hoi: [6, 10] }); // Dần: đối Thân; hội Ngọ, Tuất
for (let b = 0; b < 12; b++) { const t = tamPhuong(b); eq(new Set([t.self, t.doi, ...t.hoi]).size, 4); eq(mod(t.hoi[0] - t.hoi[1], 12), 8); }

// ---- an toàn: mọi ngày 1901–2099 (mẫu) đều lập được lá số ----
let built = 0;
for (let j = jdnOf(1901, 2, 1); j < jdnOf(2099, 12, 1); j += 211) {
  const c = fromJdn(j);
  for (const h of [0, 11, 23]) for (const g of ['nam', 'nu'] as Gender[]) { const ch = tuvi({ ...c, h, gender: g }); ok(ch.palaces.length === 12 && ch.where.size === STARS.length); built++; }
}
ok(built > 1000);

console.log(`tuvi.test: ${n} kiểm tra đạt`);
