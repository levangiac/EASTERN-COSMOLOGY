// Số ngày Julius (JDN) và các tiện ích ngày dương lịch Gregorian.
export const VN_OFFSET_H = 7; // múi giờ Việt Nam (UTC+7), dùng cho mọi "ngày dân sự" trong ứng dụng

export function jdnOf(y: number, m: number, d: number): number {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
}

export function fromJdn(j: number): { y: number; m: number; d: number } {
  const a = j + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  return { y: 100 * b + d - 4800 + Math.floor(m / 10), m: m + 3 - 12 * Math.floor(m / 10), d: e - Math.floor((153 * m + 2) / 5) + 1 };
}

/** 0 = Chủ nhật … 6 = Thứ bảy */
export const weekdayOf = (jdn: number): number => (jdn + 1) % 7;
export const WEEKDAYS = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];

export const jdFromUtcMs = (ms: number): number => ms / 86400000 + 2440587.5;
export const utcMsFromJd = (jd: number): number => (jd - 2440587.5) * 86400000;

export interface CivilDate { y: number; m: number; d: number }
export interface CivilTime extends CivilDate { hh: number; mm: number }

/** Đổi thời điểm UTC sang giờ dân sự Việt Nam. */
export function vnLocal(utcMs: number): CivilTime {
  const t = new Date(utcMs + VN_OFFSET_H * 3600000);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), hh: t.getUTCHours(), mm: t.getUTCMinutes() };
}
export const dateKey = (c: CivilDate): number => c.y * 10000 + c.m * 100 + c.d;

export function todayVN(now: Date = new Date()): CivilDate & { h: number } {
  const t = vnLocal(now.getTime());
  return { y: t.y, m: t.m, d: t.d, h: t.hh };
}
export const addDays = (c: CivilDate, n: number): CivilDate => fromJdn(jdnOf(c.y, c.m, c.d) + n);
export const daysInMonth = (y: number, m: number): number => jdnOf(m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1, 1) - jdnOf(y, m, 1);
/** Khoảng năm các bảng lịch hỗ trợ (âm lịch, tiết khí đã kiểm 1901–2099). */
export const YEAR_MIN = 1901, YEAR_MAX = 2099;
/** Đọc "YYYY-M-D" (tham số ?d= trên URL); trả null nếu sai định dạng, ngoài 1901–2099 hoặc ngày không có thật (vd 31/2). */
export function parseCivil(s: string | null | undefined): CivilDate | null {
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec((s ?? '').trim());
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (y < YEAR_MIN || y > YEAR_MAX || mo < 1 || mo > 12 || d < 1 || d > daysInMonth(y, mo)) return null;
  return { y, m: mo, d };
}
/** Cộng n tháng, giữ ngày trong tháng (31/1 + 1 tháng → 28 hoặc 29/2). */
export function addMonths(c: CivilDate, n: number): CivilDate {
  const k = c.y * 12 + (c.m - 1) + n, y = Math.floor(k / 12), m = k - y * 12 + 1;
  return { y, m, d: Math.min(c.d, daysInMonth(y, m)) };
}
