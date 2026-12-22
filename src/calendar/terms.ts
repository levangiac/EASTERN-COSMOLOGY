// 24 tiết khí và tháng tiết khí (nguyệt kiến).
import { solarLongitudeJD } from './astronomy';
import { dateKey, utcMsFromJd, vnLocal, type CivilDate, type CivilTime } from './jdn';

export interface TermDef {
  idx: number; // 0 = Lập xuân … 23 = Đại hàn
  vi: string; han: string;
  lambda: number; // kinh độ Mặt Trời (độ)
  kind: 'tiet' | 'khi'; // tiết (mở đầu tháng) hay trung khí
  branch?: number; // chi của tháng mà "tiết" này mở đầu (Tý = 0)
  season: 'Xuân' | 'Hạ' | 'Thu' | 'Đông';
  meaning: string;
}

const T = (vi: string, han: string, lambda: number, kind: 'tiet' | 'khi', season: TermDef['season'], meaning: string, branch?: number): Omit<TermDef, 'idx'> =>
  ({ vi, han, lambda, kind, season, meaning, branch });

export const TERMS: TermDef[] = ([
  T('Lập xuân', '立春', 315, 'tiet', 'Xuân', 'Khởi đầu mùa xuân; mốc đổi năm trong Tử Bình/bát tự và khởi tháng Dần.', 2),
  T('Vũ thủy', '雨水', 330, 'khi', 'Xuân', 'Băng tan thành mưa; trung khí của tháng Dần.'),
  T('Kinh trập', '驚蟄', 345, 'tiet', 'Xuân', 'Sấm động, sâu bọ đang ngủ đông giật mình chui ra; khởi tháng Mão.', 3),
  T('Xuân phân', '春分', 0, 'khi', 'Xuân', 'Ngày đêm bằng nhau; Mặt Trời qua xích đạo hướng bắc; trung khí của tháng Mão.'),
  T('Thanh minh', '清明', 15, 'tiet', 'Xuân', 'Muôn vật đến lúc này đều sạch sẽ, sáng rõ; khởi tháng Thìn.', 4),
  T('Cốc vũ', '穀雨', 30, 'khi', 'Xuân', 'Mùa gieo thóc xuống nước, mưa nuôi ngũ cốc; trung khí của tháng Thìn.'),
  T('Lập hạ', '立夏', 45, 'tiet', 'Hạ', 'Khởi đầu mùa hạ; khởi tháng Tỵ.', 5),
  T('Tiểu mãn', '小滿', 60, 'khi', 'Hạ', 'Muôn vật bắt đầu hơi đầy đặn; trung khí của tháng Tỵ.'),
  T('Mang chủng', '芒種', 75, 'tiet', 'Hạ', 'Đến lúc gieo được các giống lúa có râu; khởi tháng Ngọ.', 6),
  T('Hạ chí', '夏至', 90, 'khi', 'Hạ', 'Ngày dài nhất ở bắc bán cầu; trung khí của tháng Ngọ.'),
  T('Tiểu thử', '小暑', 105, 'tiet', 'Hạ', 'Nóng bắt đầu; khởi tháng Mùi.', 7),
  T('Đại thử', '大暑', 120, 'khi', 'Hạ', 'Nóng nhất; trung khí của tháng Mùi.'),
  T('Lập thu', '立秋', 135, 'tiet', 'Thu', 'Khởi đầu mùa thu; khởi tháng Thân.', 8),
  T('Xử thử', '處暑', 150, 'khi', 'Thu', 'Nóng đến đây thì dừng; trung khí của tháng Thân.'),
  T('Bạch lộ', '白露', 165, 'tiet', 'Thu', 'Sương trắng đọng; khởi tháng Dậu.', 9),
  T('Thu phân', '秋分', 180, 'khi', 'Thu', 'Ngày đêm bằng nhau; Mặt Trời qua xích đạo hướng nam; trung khí của tháng Dậu.'),
  T('Hàn lộ', '寒露', 195, 'tiet', 'Thu', 'Sương lạnh; khởi tháng Tuất.', 10),
  T('Sương giáng', '霜降', 210, 'khi', 'Thu', 'Sương muối xuống; trung khí của tháng Tuất.'),
  T('Lập đông', '立冬', 225, 'tiet', 'Đông', 'Khởi đầu mùa đông; khởi tháng Hợi.', 11),
  T('Tiểu tuyết', '小雪', 240, 'khi', 'Đông', 'Mưa gặp lạnh đọng thành tuyết, còn ít; trung khí của tháng Hợi.'),
  T('Đại tuyết', '大雪', 255, 'tiet', 'Đông', 'Tuyết nhiều; khởi tháng Tý.', 0),
  T('Đông chí', '冬至', 270, 'khi', 'Đông', 'Ngày ngắn nhất ở bắc bán cầu; trung khí của tháng Tý.'),
  T('Tiểu hàn', '小寒', 285, 'tiet', 'Đông', 'Rét còn nhẹ; khởi tháng Sửu.', 1),
  T('Đại hàn', '大寒', 300, 'khi', 'Đông', 'Rét đậm nhất; trung khí của tháng Sửu.'),
] as Omit<TermDef, 'idx'>[]).map((t, idx) => ({ ...t, idx }));

export interface TermInstant {
  def: TermDef;
  jdUT: number;
  utcMs: number;
  vn: CivilTime; // giờ dân sự Việt Nam (UTC+7)
}

const cache = new Map<number, TermInstant[]>();

/** 24 tiết khí rơi vào năm dương lịch `y`, sắp theo thời gian (Tiểu hàn … Đông chí). */
export function termsInYear(y: number): TermInstant[] {
  const hit = cache.get(y);
  if (hit) return hit;
  const list = TERMS.map((def) => {
    const jdUT = solarLongitudeJD(y, def.lambda);
    const utcMs = utcMsFromJd(jdUT);
    return { def, jdUT, utcMs, vn: vnLocal(utcMs) };
  }).sort((a, b) => a.utcMs - b.utcMs);
  cache.set(y, list);
  return list;
}

export interface MonthInfo {
  jie: TermInstant; // tiết mở đầu tháng hiện tại
  branch: number; // chi tháng (Tý = 0)
  next: TermInstant; // tiết mở đầu tháng kế
}

// 12 "tiết" của ba năm liền kề, đã sắp theo thời gian. Nhớ theo năm: monthOfDate được gọi cho từng ô lịch, từng ngày
// trong dải, nên không dựng lại (flatMap + lọc + sắp xếp ~36 phần tử) cho mỗi lần gọi.
const tietCache = new Map<number, TermInstant[]>();
const tietsAround = (y: number): TermInstant[] => {
  let v = tietCache.get(y);
  if (!v) {
    v = [y - 1, y, y + 1].flatMap((yy) => termsInYear(yy)).filter((t) => t.def.kind === 'tiet').sort((a, b) => a.utcMs - b.utcMs);
    tietCache.set(y, v);
  }
  return v;
};

/**
 * Tháng tiết khí của một ngày dân sự (giờ VN): tháng đổi vào CHÍNH NGÀY có "tiết" (quy ước lịch thông dụng,
 * không xét giờ phút trong ngày). Ngày có tiết thuộc tháng mới.
 */
export function monthOfDate(c: CivilDate): MonthInfo {
  const key = dateKey(c);
  const all = tietsAround(c.y);
  let k = 0;
  for (let i = 0; i < all.length; i++) if (dateKey(all[i].vn) <= key) k = i;
  return { jie: all[k], branch: all[k].def.branch!, next: all[k + 1] };
}

/** Năm "bát tự": đổi vào ngày Lập xuân. */
export function baziYearOf(c: CivilDate): number {
  const key = dateKey(c);
  const lixuan = termsInYear(c.y).find((t) => t.def.idx === 0)!;
  return key >= dateKey(lixuan.vn) ? c.y : c.y - 1;
}

/** Tiết khí rơi vào ngày dân sự đó (nếu có). */
export const termOnDate = (c: CivilDate): TermInstant | undefined =>
  termsInYear(c.y).find((t) => dateKey(t.vn) === dateKey(c));

/** Khoảng cách (phút) từ thời điểm tiết khí tới nửa đêm gần nhất — dùng để cảnh báo độ nhạy sai số. */
export const minutesFromMidnight = (t: TermInstant): number => Math.min(t.vn.hh * 60 + t.vn.mm, 1440 - (t.vn.hh * 60 + t.vn.mm));
