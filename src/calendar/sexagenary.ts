// Can Chi và Lục thập Hoa giáp. Toàn bộ là số học modulo, độc lập với phần hiển thị.
import { jdnOf } from './jdn';

export type ElementKey = 'moc' | 'hoa' | 'tho' | 'kim' | 'thuy';

export interface Stem { idx: number; name: string; han: string; element: ElementKey; yang: boolean }
export interface Branch { idx: number; name: string; han: string; element: ElementKey; yang: boolean; animal: string; hours: string }

export const STEMS: Stem[] = [
  ['Giáp', '甲', 'moc'], ['Ất', '乙', 'moc'], ['Bính', '丙', 'hoa'], ['Đinh', '丁', 'hoa'], ['Mậu', '戊', 'tho'],
  ['Kỷ', '己', 'tho'], ['Canh', '庚', 'kim'], ['Tân', '辛', 'kim'], ['Nhâm', '壬', 'thuy'], ['Quý', '癸', 'thuy'],
].map(([name, han, element], idx) => ({ idx, name, han, element: element as ElementKey, yang: idx % 2 === 0 }));

export const BRANCHES: Branch[] = [
  ['Tý', '子', 'thuy', 'Chuột', '23–1'], ['Sửu', '丑', 'tho', 'Trâu', '1–3'], ['Dần', '寅', 'moc', 'Hổ', '3–5'], ['Mão', '卯', 'moc', 'Mèo', '5–7'],
  ['Thìn', '辰', 'tho', 'Rồng', '7–9'], ['Tỵ', '巳', 'hoa', 'Rắn', '9–11'], ['Ngọ', '午', 'hoa', 'Ngựa', '11–13'], ['Mùi', '未', 'tho', 'Dê', '13–15'],
  ['Thân', '申', 'kim', 'Khỉ', '15–17'], ['Dậu', '酉', 'kim', 'Gà', '17–19'], ['Tuất', '戌', 'tho', 'Chó', '19–21'], ['Hợi', '亥', 'thuy', 'Lợn', '21–23'],
].map(([name, han, element, animal, hours], idx) => ({ idx, name, han, element: element as ElementKey, yang: idx % 2 === 0, animal, hours }));

export interface Pillar { idx60: number; stem: Stem; branch: Branch }

export const mod = (a: number, n: number): number => ((a % n) + n) % n;

/** idx60 = 0 … 59 (0 = Giáp Tý). */
export function pillarFromIdx(idx60: number): Pillar {
  const i = mod(idx60, 60);
  return { idx60: i, stem: STEMS[i % 10], branch: BRANCHES[i % 12] };
}

/** Chỉ tồn tại khi Can và Chi cùng âm/dương (tính chẵn lẻ của chỉ số trùng nhau). Ngược lại trả null. */
export function pillarFromStemBranch(stem: number, branch: number): Pillar | null {
  if (stem % 2 !== branch % 2) return null;
  // định lý phần dư Trung Hoa: tìm i trong 0..59 với i ≡ stem (mod 10) và i ≡ branch (mod 12)
  for (let i = stem; i < 60; i += 10) if (i % 12 === branch) return pillarFromIdx(i);
  return null;
}

export const pillarName = (p: Pillar): string => `${p.stem.name} ${p.branch.name}`;
export const pillarHan = (p: Pillar): string => `${p.stem.han}${p.branch.han}`;

/**
 * Can Chi ngày theo ngày dân sự (nửa đêm địa phương). Mốc: 2000-01-01 là ngày Mậu Ngọ (idx 54).
 * idx60 = (JDN + 49) mod 60.
 */
export const dayPillar = (y: number, m: number, d: number): Pillar => pillarFromIdx(jdnOf(y, m, d) + 49);

/** Can Chi của năm theo năm "bát tự" (đổi năm tại Lập xuân): 4 CN = Giáp Tý. */
export const yearPillar = (baziYear: number): Pillar => pillarFromIdx(baziYear - 4);

/** Ngũ hổ độn: Can của tháng Dần phụ thuộc Can năm; các tháng sau cộng dần. branchIdx là Chi tháng (Dần = 2). */
export function monthPillar(yearStem: number, monthBranch: number): Pillar {
  const stem = mod((yearStem % 5) * 2 + 2 + mod(monthBranch - 2, 12), 10);
  return pillarFromStemBranch(stem, monthBranch)!;
}

/**
 * Ngũ thử độn: Can của giờ Tý (0h–1h) phụ thuộc Can ngày; mỗi Chi giờ sau cộng 1.
 * Giờ 23h–24h (Tý muộn) KHÔNG dùng hàm này với Can ngày hiện tại — xem `hourPillarAt`.
 */
export function hourPillar(dayStem: number, hourBranch: number): Pillar {
  const stem = mod((dayStem % 5) * 2 + hourBranch, 10);
  return pillarFromStemBranch(stem, hourBranch)!;
}

/**
 * Trụ giờ từ Can ngày dân sự và giờ đồng hồ 0–23. Giờ 23h–24h là giờ Tý của ngày hôm sau theo vòng 60: Can lấy theo Can
 * ngày + 1 (ngày Giáp, 23h là Bính Tý, nối tiếp Ất Hợi 21h–23h). Hai phái chỉ khác nhau ở trụ NGÀY: phái "Tý muộn" (夜子時)
 * giữ ngày hiện tại, phái đổi ngày từ 23h chuyển cả trụ ngày sang hôm sau; trụ giờ thì như nhau.
 */
export const hourPillarAt = (dayStem: number, hour: number): Pillar =>
  hour === 23 ? hourPillar(mod(dayStem + 1, 10), 0) : hourPillar(dayStem, hourBranchOf(hour));

/** Chi của giờ từ giờ đồng hồ 0–23: Tý = 23h–1h. */
export const hourBranchOf = (hour: number): number => Math.floor((hour + 1) / 2) % 12;
