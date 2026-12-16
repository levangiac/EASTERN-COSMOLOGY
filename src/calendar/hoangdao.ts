// Ngày Hoàng đạo – Hắc đạo và giờ Hoàng đạo (tuổi xung ngày: xem ngay.ts). Thuần hàm, không phụ thuộc giao diện.
//
// 12 vị thần trực theo thứ tự cố định: Thanh Long, Minh Đường, Thiên Hình, Chu Tước, Kim Quỹ, Kim Đường (Bảo Quang),
// Bạch Hổ, Ngọc Đường, Thiên Lao, Huyền Vũ, Tư Mệnh, Câu Trần. Sáu vị Hoàng đạo: Thanh Long, Minh Đường, Kim Quỹ, Kim Đường,
// Ngọc Đường, Tư Mệnh; sáu vị còn lại là Hắc đạo.
// Cung khởi Thanh Long theo khẩu quyết 「寅申需加子，卯酉却在寅，辰戌龍位上，巳亥午中尋，子午臨申地，丑未戌上行」:
// mốc Dần/Thân → Tý, Mão/Dậu → Dần, Thìn/Tuất → Thìn, Tỵ/Hợi → Ngọ, Tý/Ngọ → Thân, Sửu/Mùi → Tuất, tức 2 × (mốc − Dần).
// Ngày: mốc là Chi của THÁNG; giờ: mốc là Chi của NGÀY. Rồi từ cung khởi đi thuận theo Chi của ngày (hoặc giờ).
import { BRANCHES, mod } from './sexagenary';

export interface Than { vi: string; han: string; good: boolean; alias?: string }
export const THAN_12: Than[] = [
  { vi: 'Thanh Long', han: '青龍', good: true }, { vi: 'Minh Đường', han: '明堂', good: true },
  { vi: 'Thiên Hình', han: '天刑', good: false }, { vi: 'Chu Tước', han: '朱雀', good: false },
  { vi: 'Kim Quỹ', han: '金匱', good: true }, { vi: 'Kim Đường', han: '金堂', good: true, alias: 'Bảo Quang 寶光, Thiên Đức 天德' },
  { vi: 'Bạch Hổ', han: '白虎', good: false }, { vi: 'Ngọc Đường', han: '玉堂', good: true },
  { vi: 'Thiên Lao', han: '天牢', good: false }, { vi: 'Huyền Vũ', han: '玄武', good: false },
  { vi: 'Tư Mệnh', han: '司命', good: true }, { vi: 'Câu Trần', han: '勾陳', good: false },
];

/** Cung khởi Thanh Long theo Chi mốc (Chi tháng cho ngày, Chi ngày cho giờ). */
export const thanhLongStart = (anchorBranch: number): number => mod(2 * (anchorBranch - 2), 12);
/** Chỉ số vị thần (0 = Thanh Long … 11 = Câu Trần) trực ở Chi `branch` khi mốc là `anchorBranch`. */
export const thanIndex = (anchorBranch: number, branch: number): number => mod(branch - thanhLongStart(anchorBranch), 12);

/** Chi của tháng âm lịch: tháng Giêng là Dần. Tháng nhuận dùng Chi của tháng chính. */
export const lunarMonthBranch = (lunarMonth: number): number => mod(lunarMonth + 1, 12);

export interface DayGod { than: Than; index: number; /** Chi tháng dùng làm mốc */ monthBranch: number }
/** Vị thần trực ngày theo Chi tháng (mốc) và Chi ngày. */
export function dayGod(monthBranch: number, dayBranch: number): DayGod {
  const index = thanIndex(monthBranch, dayBranch);
  return { than: THAN_12[index], index, monthBranch };
}

export interface HourGod { branch: number; name: string; /** khung giờ đồng hồ, vd "23–1" */ span: string; than: Than }
/** Mười hai giờ trong ngày, mỗi giờ một vị thần; giờ Hoàng đạo là giờ có `than.good`. */
export function hourGods(dayBranch: number): HourGod[] {
  return BRANCHES.map((b, i) => ({ branch: i, name: b.name, span: `${mod(2 * i - 1, 24)}–${2 * i + 1}`, than: THAN_12[thanIndex(dayBranch, i)] }));
}
