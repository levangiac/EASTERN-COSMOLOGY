// Âm lịch cho giao diện: dùng bộ tính thiên văn theo múi giờ Việt Nam (UTC+7), không phụ thuộc trình duyệt.
import { solarToLunarVN } from './calendar/lunar-vn';
import { vnLocal } from './calendar/jdn';

export interface LunarNow {
  year: number;
  month: number;
  day: number;
  leap: boolean;
  hour: number; // 0–23 giờ Việt Nam
}

export function lunarOf(date: Date = new Date()): LunarNow {
  const t = vnLocal(date.getTime());
  const l = solarToLunarVN(t.y, t.m, t.d);
  return { year: l.year, month: l.month, day: l.day, leap: l.leap, hour: t.hh };
}

/**
 * Đối chiếu chéo bằng lịch Trung Quốc của trình duyệt (UTC+8). Chỉ để kiểm tra: lịch này lệch lịch Việt ~4% số ngày (đo 1950–2060: 4,06%)
 * (khi kỳ sóc rơi vào khoảng 23h–24h giờ VN), nên KHÔNG dùng làm nguồn chính.
 */
export function lunarOfChineseIntl(date: Date): { year: number; month: number; day: number; leap: boolean } | null {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-chinese', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(date);
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
    const r = { year: parseInt(get('relatedYear'), 10), month: parseInt(get('month'), 10), day: parseInt(get('day'), 10), leap: /bis|leap/i.test(get('month')) };
    return Number.isFinite(r.year) && Number.isFinite(r.month) && Number.isFinite(r.day) ? r : null;
  } catch { return null; }
}
