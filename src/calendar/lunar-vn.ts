// Âm lịch Việt Nam (múi giờ UTC+7) tính trực tiếp từ thiên văn, không phụ thuộc trình duyệt.
// Quy tắc: tháng bắt đầu ngày chứa kỳ sóc (trăng mới) tính theo giờ VN; tháng 11 âm lịch chứa Đông chí;
// năm có 13 tháng thì tháng đầu tiên không chứa trung khí là tháng nhuận.
// Kỳ sóc: Meeus "Astronomical Algorithms" ch. 49 ĐẦY ĐỦ (25 số hạng chu kỳ + 14 số hạng hành tinh, ΔT theo Espenak–Meeus);
// kinh độ Mặt Trời: VSOP87 rút gọn (astronomy.ts).
import { jdnOf, fromJdn, VN_OFFSET_H } from './jdn';
import { sunLongitude, deltaT } from './astronomy';

const RAD = Math.PI / 180;
const SYNODIC = 29.530588853;
const EPOCH = 2415021.076998695;
/** Kỳ sóc 2000-01-06 là số thứ tự K2000 khi đếm từ 1900 (Meeus đếm k = 0 tại đó). */
const K2000 = 1237;

/** Các số hạng "hành tinh" của Meeus (49.A bổ sung): [góc0, góc/k, biên độ (ngày)]. A1 còn có số hạng −0,009173·T². */
const PLANETARY: readonly [number, number, number][] = [
  [299.77, 0.107408, 0.000325], [251.88, 0.016321, 0.000165], [251.83, 26.651886, 0.000164], [349.42, 36.412478, 0.000126],
  [84.66, 18.206239, 0.00011], [141.74, 53.303771, 0.000062], [207.14, 2.453732, 0.00006], [154.84, 7.30686, 0.000056],
  [34.52, 27.261239, 0.000047], [207.19, 0.121824, 0.000042], [291.34, 1.844379, 0.00004], [161.72, 24.198154, 0.000037],
  [239.56, 25.513099, 0.000035], [331.55, 3.592518, 0.000023],
];

/**
 * JD (UT) của kỳ sóc thứ k tính từ 1900-01-01 (k = 0 là sóc đầu 1900).
 * Sai số so với các mốc đã công bố: vài giây đến ≲ 20 giây (các mốc đó chỉ làm tròn tới phút); xem tests/calendar.test.ts.
 */
export function newMoonJD(k1900: number): number {
  const k = k1900 - K2000;
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T, T4 = T3 * T;
  const E = 1 - 0.002516 * T - 0.0000074 * T2; // lệch tâm quỹ đạo Trái Đất, nhân vào các số hạng chứa M
  const M = (2.5534 + 29.1053567 * k - 0.0000014 * T2 - 0.00000011 * T3) * RAD; // dị thường trung bình của Mặt Trời
  const Mp = (201.5643 + 385.81693528 * k + 0.0107582 * T2 + 0.00001238 * T3 - 0.000000058 * T4) * RAD; // của Mặt Trăng
  const F = (160.7108 + 390.67050284 * k - 0.0016118 * T2 - 0.00000227 * T3 + 0.000000011 * T4) * RAD; // đối số vĩ độ
  const O = (124.7746 - 1.56375588 * k + 0.0020672 * T2 + 0.00000215 * T3) * RAD; // kinh độ nút lên
  const s = Math.sin;
  let jde = 2451550.09766 + 29.530588861 * k + 0.00015437 * T2 - 0.00000015 * T3 + 0.00000000073 * T4;
  jde += -0.4072 * s(Mp) + 0.17241 * E * s(M) + 0.01608 * s(2 * Mp) + 0.01039 * s(2 * F) + 0.00739 * E * s(Mp - M) - 0.00514 * E * s(Mp + M)
    + 0.00208 * E * E * s(2 * M) - 0.00111 * s(Mp - 2 * F) - 0.00057 * s(Mp + 2 * F) + 0.00056 * E * s(2 * Mp + M) - 0.00042 * s(3 * Mp)
    + 0.00042 * E * s(M + 2 * F) + 0.00038 * E * s(M - 2 * F) - 0.00024 * E * s(2 * Mp - M) - 0.00017 * s(O) - 0.00007 * s(Mp + 2 * M)
    + 0.00004 * s(2 * Mp - 2 * F) + 0.00004 * s(3 * M) + 0.00003 * s(Mp + M - 2 * F) + 0.00003 * s(2 * Mp + 2 * F) - 0.00003 * s(Mp + M + 2 * F)
    + 0.00003 * s(Mp - M + 2 * F) - 0.00002 * s(Mp - M - 2 * F) - 0.00002 * s(3 * Mp + M) + 0.00002 * s(4 * Mp);
  for (let i = 0; i < PLANETARY.length; i++) {
    const [a0, a1, amp] = PLANETARY[i];
    jde += amp * s((a0 + a1 * k - (i === 0 ? 0.009173 * T2 : 0)) * RAD);
  }
  // jde là Thời gian Động lực (TT); đổi sang UT bằng ΔT thật (bản cũ dùng đa thức ΔT thô, lệch ~30 giây)
  return jde - deltaT(2000 + (jde - 2451545) / 365.25) / 86400;
}

export interface VnLunar { day: number; month: number; year: number; leap: boolean }

/**
 * Bộ tính âm lịch cho một múi giờ. Mọi đại lượng trung gian đều được nhớ (memoize): mỗi kỳ sóc, mỗi "tháng 11" và mỗi
 * lần dò tháng nhuận chỉ tính một lần cho cả đời bộ tính — thay vì tính lại từ đầu cho từng ngày tra cứu.
 * Múi giờ là tham số để có thể đối chiếu độc lập với lịch Trung Quốc (UTC+8) trong kiểm thử; ứng dụng dùng UTC+7.
 */
export function createLunarCalendar(tzHours: number) {
  /** JDN (ngày dân sự theo múi giờ) của ngày sóc thứ k. */
  const moonDays = new Map<number, number>();
  const newMoonDay = (k: number): number => {
    let v = moonDays.get(k);
    if (v === undefined) { v = Math.floor(newMoonJD(k) + 0.5 + tzHours / 24); moonDays.set(k, v); }
    return v;
  };
  /** Chỉ số trung khí (0 = Xuân phân … 11) của Mặt Trời lúc nửa đêm đầu ngày dân sự. */
  const sectors = new Map<number, number>();
  const sunSector = (jdn: number): number => {
    let v = sectors.get(jdn);
    if (v === undefined) { v = Math.floor(sunLongitude(jdn - 0.5 - tzHours / 24) / 30); sectors.set(jdn, v); }
    return v;
  };

  const month11s = new Map<number, number>();
  /** JDN ngày mùng 1 tháng 11 âm lịch (tháng chứa Đông chí) của năm dương lịch yy. */
  const lunarMonth11 = (yy: number): number => {
    let v = month11s.get(yy);
    if (v === undefined) {
      const k = Math.floor((jdnOf(yy, 12, 31) - 2415021) / SYNODIC);
      v = newMoonDay(k);
      if (sunSector(v) >= 9) v = newMoonDay(k - 1); // tháng này đã qua Đông chí ⇒ tháng 11 là tháng trước
      month11s.set(yy, v);
    }
    return v;
  };

  const leapOffsets = new Map<number, number>();
  /** Vị trí (tính từ tháng 11) của tháng nhuận: tháng đầu tiên mà Mặt Trời không đổi cung 30° (không có trung khí). */
  const leapMonthOffset = (a11: number): number => {
    let v = leapOffsets.get(a11);
    if (v === undefined) {
      const k = Math.floor((a11 - EPOCH) / SYNODIC + 0.5);
      let i = 1, last: number, arc = sunSector(newMoonDay(k + i));
      do { last = arc; i++; arc = sunSector(newMoonDay(k + i)); } while (arc !== last && i < 14);
      v = i - 1;
      leapOffsets.set(a11, v);
    }
    return v;
  };

  function solarToLunar(y: number, m: number, d: number): VnLunar {
    const day = jdnOf(y, m, d);
    // tìm tháng chứa `day`: ước lượng rồi hiệu chỉnh để không bao giờ lệch một kỳ sóc (thuật toán gốc đôi khi lệch 1)
    let k = Math.floor((day - EPOCH) / SYNODIC);
    while (newMoonDay(k + 1) <= day) k++;
    while (newMoonDay(k) > day) k--;
    const monthStart = newMoonDay(k);
    let a11 = lunarMonth11(y), b11 = a11, year: number;
    if (a11 >= monthStart) { year = y; a11 = lunarMonth11(y - 1); } else { year = y + 1; b11 = lunarMonth11(y + 1); }
    const diff = Math.floor((monthStart - a11) / 29);
    let month = diff + 11, leap = false;
    if (b11 - a11 > 365) {
      const lm = leapMonthOffset(a11);
      if (diff >= lm) { month = diff + 10; if (diff === lm) leap = true; }
    }
    if (month > 12) month -= 12;
    if (month >= 11 && diff < 4) year -= 1;
    return { day: day - monthStart + 1, month, year, leap };
  }

  return { solarToLunar };
}

const vn = createLunarCalendar(VN_OFFSET_H);
export const solarToLunarVN = vn.solarToLunar;

export { fromJdn };
