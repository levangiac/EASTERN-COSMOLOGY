// Kiểm thử lá số Tử Vi bằng các sự thật ĐỘC LẬP với mã: bảng "đồng cung" kinh điển của 14 chính tinh, bảng Tử Vi theo Cục,
// kiểm chéo nạp âm (bảng tên ↔ công thức số), các ví dụ trong giáo trình, và các tính chất cấu trúc của lá số.
import assert from 'node:assert/strict';
import { PALACES, STARS, STAR, NAP_AM, napAm, napAmElementByNumbers, tuViPosition, tuvi, tamPhuong, palaceStem, TU_HOA, flowYear, THAI_TUE_RING, LOC_TON, type Gender } from '../src/calendar/tuvi';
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
