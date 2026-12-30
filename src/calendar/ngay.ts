// Các mục "xem ngày" còn lại của lịch vạn niên: Nhị thập bát tú, nạp âm ngày, tuổi xung theo lịch Việt, ngày kỵ dân gian,
// hướng xuất hành, ngày lễ. Thuần hàm, không phụ thuộc giao diện. Nguồn và mức kiểm chứng ghi ngay tại từng mục.
import { jdnOf, type CivilDate } from './jdn';
import { BRANCHES, mod, pillarFromStemBranch, type Pillar } from './sexagenary';
import { napAm } from './tuvi';
import type { VnLunar } from './lunar-vn';
import type { ElementKey } from './sexagenary';

// ---------------- Nhị thập bát tú ----------------
export interface Tu { vi: string; han: string; full: string; good: boolean }
/** 28 tú theo thứ tự Giác → Chẩn; tên đủ = tú + thất diệu + con vật (vd "Giác Mộc Giao"). Cát/hung theo lịch Việt thông dụng. */
export const TU_28: Tu[] = ([
  ['Giác', '角', 'Giác Mộc Giao', 1], ['Cang', '亢', 'Cang Kim Long', 0], ['Đê', '氐', 'Đê Thổ Lạc', 0], ['Phòng', '房', 'Phòng Nhật Thố', 1],
  ['Tâm', '心', 'Tâm Nguyệt Hồ', 0], ['Vĩ', '尾', 'Vĩ Hỏa Hổ', 1], ['Cơ', '箕', 'Cơ Thủy Báo', 1], ['Đẩu', '斗', 'Đẩu Mộc Giải', 1],
  ['Ngưu', '牛', 'Ngưu Kim Ngưu', 0], ['Nữ', '女', 'Nữ Thổ Bức', 0], ['Hư', '虛', 'Hư Nhật Thử', 0], ['Nguy', '危', 'Nguy Nguyệt Yến', 0],
  ['Thất', '室', 'Thất Hỏa Trư', 1], ['Bích', '壁', 'Bích Thủy Du', 1], ['Khuê', '奎', 'Khuê Mộc Lang', 0], ['Lâu', '婁', 'Lâu Kim Cẩu', 1],
  ['Vị', '胃', 'Vị Thổ Trĩ', 1], ['Mão', '昴', 'Mão Nhật Kê', 0], ['Tất', '畢', 'Tất Nguyệt Ô', 1], ['Chủy', '觜', 'Chủy Hỏa Hầu', 0],
  ['Sâm', '參', 'Sâm Thủy Viên', 1], ['Tỉnh', '井', 'Tỉnh Mộc Hãn', 1], ['Quỷ', '鬼', 'Quỷ Kim Dương', 0], ['Liễu', '柳', 'Liễu Thổ Chương', 0],
  ['Tinh', '星', 'Tinh Nhật Mã', 0], ['Trương', '張', 'Trương Nguyệt Lộc', 1], ['Dực', '翼', 'Dực Hỏa Xà', 0], ['Chẩn', '軫', 'Chẩn Thủy Dẫn', 1],
] as [string, string, string, number][]).map(([vi, han, full, g]) => ({ vi, han, full, good: g === 1 }));

/** Mốc: 16/12/2025 (thứ Ba) là tú Vĩ (尾火虎) — theo xemlicham.com và hoàng lịch Trung Quốc (wannianli.tianqi.com). */
const TU_ANCHOR = { jdn: jdnOf(2025, 12, 16), idx: 5 };
/**
 * Tú trực ngày: vòng 28 ngày nối liền, gắn với thất diệu — tú "Nhật" luôn rơi vào Chủ nhật, "Nguyệt" thứ Hai, "Hỏa" thứ Ba,
 * "Thủy" thứ Tư, "Mộc" thứ Năm, "Kim" thứ Sáu, "Thổ" thứ Bảy (kiểm trong tests).
 */
export const tuOf = (c: CivilDate): Tu => TU_28[mod(jdnOf(c.y, c.m, c.d) - TU_ANCHOR.jdn + TU_ANCHOR.idx, 28)];

// ---------------- Nạp âm ----------------
export const napAmOf = (p: Pillar): { name: string; el: ElementKey } => napAm(p);

// ---------------- Tuổi xung ngày ----------------
const KHAC: Record<ElementKey, ElementKey> = { moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim', kim: 'moc' };
const khacNhau = (a: ElementKey, b: ElementKey): boolean => KHAC[a] === b || KHAC[b] === a;
/** Can xung: Giáp–Canh, Ất–Tân, Bính–Nhâm, Đinh–Quý; Mậu, Kỷ (Thổ, trung ương) không có Can xung. */
const canXung = (stem: number): number | null => (stem === 4 || stem === 5 ? null : stem < 4 ? stem + 6 : stem - 6);

export interface XungNgay {
  /** Danh sách tuổi xung như lịch Việt thông dụng ghi (2–4 tuổi). */
  list: Pillar[];
  /** Cả 5 tuổi có Chi đối xung Chi ngày. */
  chi: Pillar[];
  /** Trong 5 tuổi trên, 2 tuổi "thiên khắc địa xung" (Can tuổi và Can ngày khắc nhau, chiều nào cũng tính). */
  heavy: Pillar[];
}
/**
 * Tuổi xung ngày theo cách các trang lịch Việt (vd ngaydep.com) đang ghi, suy ra từ đối chiếu 10 ngày liền nhau
 * (16–25/12/2026, khớp 10/10 — xem tests): lấy các tuổi
 *   (1) có Chi đối xung Chi ngày, hoặc (2) có Can xung Can ngày (với 6 Chi cùng âm dương),
 * rồi chỉ giữ tuổi có NẠP ÂM khắc nạp âm của ngày (chiều nào cũng tính; riêng tuổi trùng Chi ngày thì chỉ khi nạp âm tuổi khắc ngày).
 * Ngày Mậu, Kỷ không có Can xung nên chỉ có 2 tuổi. Quy tắc suy từ dữ liệu, không thấy sách nào ghi thành lời.
 */
export function xungNgay(day: Pillar): XungNgay {
  const opp = mod(day.branch.idx + 6, 12), dEl = napAm(day).el;
  const chi: Pillar[] = [];
  for (let s = day.stem.idx % 2; s < 10; s += 2) chi.push(pillarFromStemBranch(s, opp)!);
  const list = chi.filter((p) => khacNhau(napAm(p).el, dEl));
  const cx = canXung(day.stem.idx);
  if (cx !== null) for (let b = cx % 2; b < 12; b += 2) {
    if (b === opp) continue;
    const p = pillarFromStemBranch(cx, b)!, el = napAm(p).el;
    // Tuổi cùng Chi với ngày chỉ bị ghi khi nạp âm TUỔI khắc nạp âm NGÀY (Nhâm Thân ghi Bính Thân; Bính Dần không ghi Nhâm Dần).
    if (b === day.branch.idx ? KHAC[el] === dEl : khacNhau(el, dEl)) list.push(p);
  }
  const heavy = chi.filter((p) => khacNhau(p.stem.element, day.stem.element));
  return { list, chi, heavy };
}

// ---------------- Ngày kỵ dân gian (theo ngày âm lịch) ----------------
export interface KyNgay { id: 'nguyetky' | 'tamnuong' | 'duongcong'; name: string; text: string }
/**
 * Dương công kỵ nhật: 13 ngày âm lịch trong năm (tháng 7 có hai ngày), theo 《協紀辨方書》 quyển 36 「楊公忌」 (sách chép để bác bỏ).
 * Cách sinh ra: từ mùng 1 Tết cứ 28 ngày một (ngày sao Thất), coi mỗi tháng 30 ngày. Nhiều lịch Việt ghi mùng 8 tháng 7
 * thay vì mùng 1. Tháng nhuận tính như tháng chính.
 */
const DUONG_CONG: Record<number, number[]> = { 1: [13], 2: [11], 3: [9], 4: [7], 5: [5], 6: [3], 7: [1, 29], 8: [27], 9: [25], 10: [23], 11: [21], 12: [19] };
export function kyNgay(l: VnLunar): KyNgay[] {
  const out: KyNgay[] = [];
  if ([5, 14, 23].includes(l.day)) out.push({ id: 'nguyetky', name: 'Nguyệt kỵ', text: 'Mùng 5, 14, 23 âm lịch ("mùng năm, mười bốn, hăm ba — đi chơi cũng lỗ"): dân gian kiêng khởi sự, đi xa.' });
  if ([3, 7, 13, 18, 22, 27].includes(l.day)) out.push({ id: 'tamnuong', name: 'Tam nương', text: 'Ngày 3, 7, 13, 18, 22, 27 âm lịch: dân gian kiêng cưới hỏi, khai trương, xuất hành.' });
  if (DUONG_CONG[l.month]?.includes(l.day)) out.push({ id: 'duongcong', name: 'Dương công kỵ', text: 'Một trong 13 ngày Dương công kỵ nhật trong năm: kiêng làm việc lớn.' });
  return out;
}

// ---------------- Hướng xuất hành ----------------
/** Hỷ thần theo Can ngày, khẩu quyết 「甲己在艮，乙庚在乾，丙辛在坤，丁壬在離，戊癸在巽」. Khớp ngaydep.com 10/10 Can. */
const HY_THAN = ['Đông Bắc', 'Tây Bắc', 'Tây Nam', 'Chính Nam', 'Đông Nam'];
/** Tài thần theo Can ngày, như lịch Việt thông dụng (ngaydep.com, 10/10 Can). Can Quý có nơi ghi Tây Bắc. */
const TAI_THAN = ['Đông Nam', 'Đông Nam', 'Chính Đông', 'Chính Đông', 'Chính Bắc', 'Chính Nam', 'Tây Nam', 'Tây Nam', 'Chính Tây', 'Chính Tây'];
export const huongXuatHanh = (day: Pillar): { hyThan: string; taiThan: string } => ({ hyThan: HY_THAN[day.stem.idx % 5], taiThan: TAI_THAN[day.stem.idx] });

// ---------------- Ngày lễ ----------------
export interface Le { name: string; /** tên ngắn ghi lên ô lịch */ short: string; kind: 'am' | 'duong'; /** ngày nghỉ lễ theo Bộ luật Lao động */ off?: boolean; /** số ngày nghỉ khi luật cho nhiều hơn ngày được đánh dấu */ note?: string }
type LeDef = [name: string, short: string, off?: boolean, /** năm dương lịch đầu tiên có ngày này; bỏ trống: mọi năm */ tu?: number];
/** Điều 112 Bộ luật Lao động 2019 (từ 2021). Ngày cụ thể do Thủ tướng quyết định từng năm nên chỉ ghi chú, không đánh dấu ngày đoán trước. */
const NGHI_TU = 2021;
const NGHI_TET = 'Tết nghỉ 5 ngày, lịch cụ thể công bố hằng năm';
const NGHI_QK = 'nghỉ 2 ngày: 2/9 và một ngày liền trước hoặc sau, công bố hằng năm';
const LE_AM: Record<string, LeDef> = {
  '1/1': ['Tết Nguyên Đán', 'Tết', true], '2/1': ['Mùng 2 Tết', 'Mùng 2 Tết', true], '3/1': ['Mùng 3 Tết', 'Mùng 3 Tết', true],
  '15/1': ['Rằm tháng Giêng (Tết Nguyên tiêu)', 'Rằm Giêng'], '3/3': ['Tết Hàn thực', 'Hàn thực'], '10/3': ['Giỗ Tổ Hùng Vương', 'Giỗ Tổ', true],
  '15/4': ['Lễ Phật đản', 'Phật đản'], '5/5': ['Tết Đoan ngọ', 'Đoan ngọ'], '15/7': ['Lễ Vu Lan', 'Vu Lan'], '15/8': ['Tết Trung thu', 'Trung thu'],
  '9/9': ['Tết Trùng cửu', 'Trùng cửu'], '10/10': ['Tết Thường tân', 'Thường tân'], '15/10': ['Tết Hạ nguyên', 'Hạ nguyên'], '23/12': ['Ông Công Ông Táo', 'Táo quân'],
};
// Năm bắt đầu: năm có sự kiện (3/2, 30/4, 2/9, 20/10, 22/12), năm có quyết định (20/11) hoặc năm đầu kỷ niệm ở Việt Nam (8/3, 1/5, 19/5, 1/6, 27/7).
const LE_DUONG: Record<string, LeDef> = {
  '1/1': ['Tết Dương lịch', 'Tết Dương lịch', true], '3/2': ['Thành lập Đảng CSVN', 'Lập Đảng', false, 1930], '8/3': ['Quốc tế Phụ nữ', 'QT Phụ nữ', false, 1952],
  '30/4': ['Giải phóng miền Nam', 'Giải phóng MN', true, 1975], '1/5': ['Quốc tế Lao động', 'QT Lao động', true, 1930], '19/5': ['Sinh nhật Bác Hồ', 'Sinh nhật Bác', false, 1946],
  '1/6': ['Quốc tế Thiếu nhi', 'Thiếu nhi', false, 1950], '27/7': ['Thương binh Liệt sĩ', 'TB Liệt sĩ', false, 1947], '2/9': ['Quốc khánh', 'Quốc khánh', true, 1945],
  '20/10': ['Phụ nữ Việt Nam', 'Phụ nữ VN', false, 1930], '20/11': ['Nhà giáo Việt Nam', 'Nhà giáo VN', false, 1982], '22/12': ['Quân đội Nhân dân', 'QĐND', false, 1944], '24/12': ['Lễ Giáng sinh', 'Giáng sinh'],
};
/**
 * Ngày lễ của một ngày: lễ âm lịch (không tính tháng nhuận), Giao thừa (ngày cuối tháng Chạp — 29 hoặc 30, nên cần biết
 * ngày mai có phải mùng 1 Tết không) và lễ dương lịch (chỉ từ năm có ngày lễ đó).
 */
export function leOf(c: CivilDate, l: VnLunar, tomorrow: VnLunar): Le[] {
  const out: Le[] = [];
  const nghi = (note: string): { note?: string } => c.y >= NGHI_TU ? { note } : {};
  const am = !l.leap ? LE_AM[`${l.day}/${l.month}`] : undefined;
  if (am) out.push({ name: am[0], short: am[1], kind: 'am', off: am[2], ...(am[2] && l.month === 1 ? nghi(NGHI_TET) : {}) });
  if (!l.leap && l.month === 12 && tomorrow.day === 1 && tomorrow.month === 1) out.push({ name: 'Giao thừa (Trừ tịch)', short: 'Giao thừa', kind: 'am', off: true, ...nghi(NGHI_TET) });
  const dl = LE_DUONG[`${c.d}/${c.m}`];
  if (dl && c.y >= (dl[3] ?? 0)) out.push({ name: dl[0], short: dl[1], kind: 'duong', off: dl[2], ...(c.d === 2 && c.m === 9 ? nghi(NGHI_QK) : {}) });
  // Nghị quyết 28/2026/QH16 (24/4/2026, hiệu lực 01/7/2026), Điều 2: từ đó 24/11 là Ngày Văn hóa Việt Nam, nghỉ hưởng lương.
  if (c.d === 24 && c.m === 11 && c.y >= 2026) out.push({ name: 'Ngày Văn hóa Việt Nam', short: 'Văn hóa VN', kind: 'duong', off: true });
  return out;
}

export const chiName = (b: number): string => BRANCHES[b].name;
