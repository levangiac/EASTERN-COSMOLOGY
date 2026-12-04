// Thập nhị Kiến Trừ (十二建除): phép tính và dữ liệu truyền thống.
import { mod } from './sexagenary';

export type Activity = 'khaiTruong' | 'cuoiHoi' | 'dongTho' | 'xuatHanh' | 'nhapTrach' | 'kyKet' | 'anTang' | 'nhamChuc' | 'cauTai' | 'chuaBenh' | 'kienTung' | 'suaChua' | 'phaDo' | 'diThuyen';

export const ACTIVITIES: Record<Activity, string> = {
  khaiTruong: 'Khai trương', cuoiHoi: 'Cưới hỏi', dongTho: 'Động thổ, xây dựng', xuatHanh: 'Xuất hành', nhapTrach: 'Nhập trạch',
  kyKet: 'Ký kết', anTang: 'An táng', nhamChuc: 'Nhậm chức', cauTai: 'Cầu tài, thu nợ', chuaBenh: 'Chữa bệnh',
  kienTung: 'Kiện tụng', suaChua: 'Sửa chữa', phaDo: 'Phá dỡ', diThuyen: 'Đi thuyền, leo cao',
};
/** Các việc người dùng có thể chọn trong bộ chọn ngày. */
export const PICKABLE: Activity[] = ['khaiTruong', 'cuoiHoi', 'dongTho', 'xuatHanh', 'nhapTrach', 'kyKet', 'anTang', 'nhamChuc'];

export interface Officer {
  idx: number; vi: string; han: string;
  nen: Activity[]; ky: Activity[];
  summary: string;
}

// Danh mục "nên / kỵ" là bản tóm lược thông dụng trong lịch Việt; các sách (Hiệp kỷ biện phương thư, Ngọc hạp chính tông…)
// khác nhau ở chi tiết. Dự án này CHƯA đối chiếu nguyên văn — xem trường evidence trong giao diện.
export const OFFICERS: Officer[] = [
  { idx: 0, vi: 'Kiến', han: '建', nen: ['xuatHanh', 'nhamChuc', 'khaiTruong'], ky: ['dongTho', 'anTang'], summary: 'Ngày "dựng", khởi đầu một chu kỳ; thường coi là có khí thế mạnh, hợp khởi sự và đi lại, kỵ động đất.' },
  { idx: 1, vi: 'Trừ', han: '除', nen: ['chuaBenh', 'suaChua'], ky: ['cuoiHoi', 'xuatHanh'], summary: 'Ngày "trừ", gạt bỏ cái cũ; hợp dọn dẹp, chữa bệnh, giải trừ.' },
  { idx: 2, vi: 'Mãn', han: '滿', nen: ['cauTai', 'khaiTruong'], ky: ['dongTho', 'nhamChuc', 'anTang'], summary: 'Ngày "đầy"; hợp cầu tài, tích trữ, kỵ việc cần "mở ra" như động thổ, an táng.' },
  { idx: 3, vi: 'Bình', han: '平', nen: ['suaChua', 'dongTho'], ky: ['kienTung'], summary: 'Ngày "bằng"; trung tính, hợp sửa sang, san đường; kỵ tranh tụng.' },
  { idx: 4, vi: 'Định', han: '定', nen: ['cuoiHoi', 'kyKet', 'nhapTrach'], ky: ['kienTung', 'xuatHanh'], summary: 'Ngày "định"; hợp việc cần ổn định, cam kết, ký kết, hôn nhân; kỵ kiện tụng, đi xa.' },
  { idx: 5, vi: 'Chấp', han: '執', nen: ['dongTho', 'kyKet'], ky: ['xuatHanh'], summary: 'Ngày "nắm giữ"; hợp xây cất, chế tạo, bắt giữ; kỵ xuất hành, dời chỗ.' },
  { idx: 6, vi: 'Phá', han: '破', nen: ['phaDo', 'chuaBenh'], ky: ['khaiTruong', 'cuoiHoi', 'dongTho', 'xuatHanh', 'nhapTrach', 'kyKet', 'nhamChuc'], summary: 'Ngày "phá" (xung với tháng — nguyệt phá); thường được coi là xấu cho mọi việc lớn, chỉ hợp phá dỡ.' },
  { idx: 7, vi: 'Nguy', han: '危', nen: [], ky: ['diThuyen', 'khaiTruong', 'xuatHanh'], summary: 'Ngày "nguy"; cẩn trọng, kỵ mạo hiểm, leo cao, đi thuyền.' },
  { idx: 8, vi: 'Thành', han: '成', nen: ['khaiTruong', 'cuoiHoi', 'nhapTrach', 'kyKet', 'xuatHanh', 'dongTho'], ky: ['kienTung'], summary: 'Ngày "thành"; thường được coi là tốt cho hầu hết việc khởi sự và hoàn tất.' },
  { idx: 9, vi: 'Thu', han: '收', nen: ['cauTai'], ky: ['anTang', 'xuatHanh'], summary: 'Ngày "thu"; hợp thu hoạch, thu nợ, nhập kho; kỵ an táng, đi xa.' },
  { idx: 10, vi: 'Khai', han: '開', nen: ['khaiTruong', 'dongTho', 'xuatHanh', 'nhapTrach', 'cuoiHoi'], ky: ['anTang'], summary: 'Ngày "mở"; hợp mở đầu, khai trương, thông suốt; kỵ an táng.' },
  { idx: 11, vi: 'Bế', han: '閉', nen: ['anTang'], ky: ['khaiTruong', 'xuatHanh', 'cuoiHoi', 'dongTho'], summary: 'Ngày "đóng"; hợp đóng, lấp, an táng; kỵ khai mở, đi xa.' },
];

export interface OfficerCalc {
  index: number;
  officer: Officer;
  dayBranch: number;
  monthBranch: number;
  raw: number;
  formula: string;
}

/** officerIndex = (dayBranchIndex − monthBranchIndex + 12) mod 12, chi tháng lấy theo tiết khí. */
export function officerOf(dayBranch: number, monthBranch: number): OfficerCalc {
  const raw = dayBranch - monthBranch + 12;
  const index = mod(raw, 12);
  return { index, officer: OFFICERS[index], dayBranch, monthBranch, raw, formula: `(${dayBranch} − ${monthBranch} + 12) mod 12 = ${raw} mod 12 = ${index}` };
}
