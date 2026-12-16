// Lá số Tử Vi Đẩu Số (紫微斗數): phần TÍNH TOÁN thuần hàm — an cung, Cục, 14 chính tinh, phụ tinh, Tứ hóa, Đại hạn.
// Chỉ là số học theo quy tắc an sao của trường phái Việt Nam phổ biến; không có lời đoán ở đây (xem STAR_INFO / PALACE_INFO cho phần diễn giải).
// Vị trí = chỉ số Địa chi 0..11 (0 = Tý … 11 = Hợi). Trên lá số, chiều THUẬN (kim đồng hồ) là chiều tăng chỉ số: Tỵ→Ngọ→Mùi→Thân…
import { solarToLunarVN } from './lunar-vn';
import { addDays } from './jdn';
import { BRANCHES, STEMS, mod, monthPillar, pillarFromStemBranch, yearPillar, type ElementKey, type Pillar } from './sexagenary';

export type Gender = 'nam' | 'nu';

export interface TuviInput { y: number; m: number; d: number; /** giờ đồng hồ 0–23 (giờ Việt Nam) */ h: number; gender: Gender }

// ---------- 12 cung ----------
/** Thứ tự các cung kể từ Mệnh đi NGHỊCH (giảm chỉ số Chi). */
export const PALACES = [
  { id: 'menh', name: 'Mệnh', han: '命宮' }, { id: 'huynhde', name: 'Huynh Đệ', han: '兄弟' }, { id: 'phuthe', name: 'Phu Thê', han: '夫妻' },
  { id: 'tutuc', name: 'Tử Tức', han: '子女' }, { id: 'taibach', name: 'Tài Bạch', han: '財帛' }, { id: 'tatach', name: 'Tật Ách', han: '疾厄' },
  { id: 'thiendi', name: 'Thiên Di', han: '遷移' }, { id: 'nobo', name: 'Nô Bộc', han: '交友' }, { id: 'quanloc', name: 'Quan Lộc', han: '官祿' },
  { id: 'dientrach', name: 'Điền Trạch', han: '田宅' }, { id: 'phucduc', name: 'Phúc Đức', han: '福德' }, { id: 'phumau', name: 'Phụ Mẫu', han: '父母' },
] as const;
export type PalaceId = typeof PALACES[number]['id'];

// ---------- sao ----------
export type StarKind = 'chinh' | 'cat' | 'sat' | 'phu';
export interface StarDef { id: string; name: string; han: string; kind: StarKind; /** chữ Hán gọn dùng trên ô lá số */ abbr: string; /** sao phụ nhỏ: mặc định ẩn trên ô lá số cho đỡ rối */ minor?: boolean }

const S = (id: string, name: string, han: string, kind: StarKind, abbr: string, minor = false): StarDef => ({ id, name, han, kind, abbr, minor });
export const STARS: StarDef[] = [
  S('tuvi', 'Tử Vi', '紫微', 'chinh', '紫'), S('thienco', 'Thiên Cơ', '天機', 'chinh', '機'), S('thaiduong', 'Thái Dương', '太陽', 'chinh', '陽'),
  S('vukhuc', 'Vũ Khúc', '武曲', 'chinh', '武'), S('thiendong', 'Thiên Đồng', '天同', 'chinh', '同'), S('liemtrinh', 'Liêm Trinh', '廉貞', 'chinh', '廉'),
  S('thienphu', 'Thiên Phủ', '天府', 'chinh', '府'), S('thaiam', 'Thái Âm', '太陰', 'chinh', '陰'), S('thamlang', 'Tham Lang', '貪狼', 'chinh', '貪'),
  S('cumon', 'Cự Môn', '巨門', 'chinh', '巨'), S('thientuong', 'Thiên Tướng', '天相', 'chinh', '相'), S('thienluong', 'Thiên Lương', '天梁', 'chinh', '梁'),
  S('thatsat', 'Thất Sát', '七殺', 'chinh', '殺'), S('phaquan', 'Phá Quân', '破軍', 'chinh', '破'),
  S('taphu', 'Tả Phụ', '左輔', 'cat', '輔'), S('huubat', 'Hữu Bật', '右弼', 'cat', '弼'), S('vanxuong', 'Văn Xương', '文昌', 'cat', '昌'),
  S('vankhuc', 'Văn Khúc', '文曲', 'cat', '曲'), S('thienkhoi', 'Thiên Khôi', '天魁', 'cat', '魁'), S('thienviet', 'Thiên Việt', '天鉞', 'cat', '鉞'),
  S('kinhduong', 'Kình Dương', '擎羊', 'sat', '羊'), S('dala', 'Đà La', '陀羅', 'sat', '陀'), S('hoatinh', 'Hỏa Tinh', '火星', 'sat', '火'),
  S('linhtinh', 'Linh Tinh', '鈴星', 'sat', '鈴'), S('diakhong', 'Địa Không', '地空', 'sat', '空'), S('diakiep', 'Địa Kiếp', '地劫', 'sat', '劫'),
  S('locton', 'Lộc Tồn', '祿存', 'phu', '祿'), S('thienma', 'Thiên Mã', '天馬', 'phu', '馬'), S('hongloan', 'Hồng Loan', '紅鸞', 'phu', '鸞'),
  S('thienhi', 'Thiên Hỉ', '天喜', 'phu', '喜'),
  S('thienhinh', 'Thiên Hình', '天刑', 'sat', '刑', true), S('thienrieu', 'Thiên Riêu', '天姚', 'phu', '姚', true), S('thieny', 'Thiên Y', '天醫', 'phu', '醫', true),
  S('thienkhoc', 'Thiên Khốc', '天哭', 'phu', '哭', true), S('thienhu', 'Thiên Hư', '天虛', 'phu', '虛', true),
  S('longtri', 'Long Trì', '龍池', 'cat', '龍', true), S('phuongcac', 'Phượng Các', '鳳閣', 'cat', '鳳', true),
  S('cothan', 'Cô Thần', '孤辰', 'phu', '孤', true), S('quatu', 'Quả Tú', '寡宿', 'phu', '寡', true),
  S('tamthai', 'Tam Thai', '三台', 'cat', '台', true), S('battoa', 'Bát Tọa', '八座', 'cat', '座', true),
  S('anquang', 'Ân Quang', '恩光', 'cat', '恩', true), S('thienquy', 'Thiên Quý', '天貴', 'cat', '貴', true),
];
export const STAR = new Map<string, StarDef>(STARS.map((s) => [s.id, s]));

export type HoaId = 'loc' | 'quyen' | 'khoa' | 'ky';
export const HOA: Record<HoaId, { name: string; han: string }> = {
  loc: { name: 'Hóa Lộc', han: '化祿' }, quyen: { name: 'Hóa Quyền', han: '化權' }, khoa: { name: 'Hóa Khoa', han: '化科' }, ky: { name: 'Hóa Kỵ', han: '化忌' },
};

/** Tứ hóa theo Can năm sinh: [Lộc, Quyền, Khoa, Kỵ]. Khớp 《紫微斗數全書》 trừ Nhâm hóa Khoa (全書: Thiên Phủ); có dị bản ở Canh, Mậu, Nhâm, Quý (xem VARIANTS, docs/tu-vi-doi-chieu.md). */
export const TU_HOA: string[][] = [
  ['liemtrinh', 'phaquan', 'vukhuc', 'thaiduong'],   // Giáp
  ['thienco', 'thienluong', 'tuvi', 'thaiam'],       // Ất
  ['thiendong', 'thienco', 'vanxuong', 'liemtrinh'], // Bính
  ['thaiam', 'thiendong', 'thienco', 'cumon'],       // Đinh
  ['thamlang', 'thaiam', 'huubat', 'thienco'],       // Mậu
  ['vukhuc', 'thamlang', 'thienluong', 'vankhuc'],   // Kỷ
  ['thaiduong', 'vukhuc', 'thaiam', 'thiendong'],    // Canh
  ['cumon', 'thaiduong', 'vankhuc', 'vanxuong'],     // Tân
  ['thienluong', 'tuvi', 'taphu', 'vukhuc'],         // Nhâm
  ['phaquan', 'cumon', 'thaiam', 'thamlang'],        // Quý
];

// ---------- Nạp âm & Cục ----------
export const NAP_AM: { name: string; el: ElementKey }[] = [
  ['Hải Trung Kim', 'kim'], ['Lư Trung Hỏa', 'hoa'], ['Đại Lâm Mộc', 'moc'], ['Lộ Bàng Thổ', 'tho'], ['Kiếm Phong Kim', 'kim'],
  ['Sơn Đầu Hỏa', 'hoa'], ['Giản Hạ Thủy', 'thuy'], ['Thành Đầu Thổ', 'tho'], ['Bạch Lạp Kim', 'kim'], ['Dương Liễu Mộc', 'moc'],
  ['Tuyền Trung Thủy', 'thuy'], ['Ốc Thượng Thổ', 'tho'], ['Tích Lịch Hỏa', 'hoa'], ['Tùng Bách Mộc', 'moc'], ['Trường Lưu Thủy', 'thuy'],
  ['Sa Trung Kim', 'kim'], ['Sơn Hạ Hỏa', 'hoa'], ['Bình Địa Mộc', 'moc'], ['Bích Thượng Thổ', 'tho'], ['Kim Bạch Kim', 'kim'],
  ['Phú Đăng Hỏa', 'hoa'], ['Thiên Hà Thủy', 'thuy'], ['Đại Dịch Thổ', 'tho'], ['Thoa Xuyến Kim', 'kim'], ['Tang Đố Mộc', 'moc'],
  ['Đại Khê Thủy', 'thuy'], ['Sa Trung Thổ', 'tho'], ['Thiên Thượng Hỏa', 'hoa'], ['Thạch Lựu Mộc', 'moc'], ['Đại Hải Thủy', 'thuy'],
].map(([name, el]) => ({ name, el: el as ElementKey }));

/** Nạp âm của một cặp Can Chi (Can, Chi phải cùng âm dương). Mỗi nạp âm dùng chung cho hai hoa giáp liền nhau. */
export const napAm = (p: Pillar) => NAP_AM[Math.floor(p.idx60 / 2)];

/** Cách tính nhanh theo bảng số (độc lập với bảng nạp âm, dùng để kiểm chéo): Can 1–5 + Chi 0–2, trừ 5 nếu > 5. */
export function napAmElementByNumbers(stem: number, branch: number): ElementKey {
  const s = Math.floor(stem / 2) + 1;
  const b = [0, 0, 1, 1, 2, 2, 0, 0, 1, 1, 2, 2][branch];
  let v = s + b;
  if (v > 5) v -= 5;
  return (['kim', 'thuy', 'hoa', 'tho', 'moc'] as ElementKey[])[v - 1];
}

export const CUC: Record<ElementKey, { n: number; name: string }> = {
  thuy: { n: 2, name: 'Thủy nhị cục' }, moc: { n: 3, name: 'Mộc tam cục' }, kim: { n: 4, name: 'Kim tứ cục' }, tho: { n: 5, name: 'Thổ ngũ cục' }, hoa: { n: 6, name: 'Hỏa lục cục' },
};

/** Can của cung = Ngũ hổ độn theo Can năm sinh (cùng công thức Can của tháng, Dần = tháng giêng). */
export const palaceStem = (yearStem: number, branch: number): number => monthPillar(yearStem, branch).stem.idx;

// ---------- an Tử Vi ----------
/**
 * Vị trí sao Tử Vi theo Cục và ngày âm lịch.
 * Tìm số n nhỏ nhất ≥ 0 sao cho (ngày + n) chia hết cho Cục; thương q = (ngày + n) / Cục.
 * Từ Dần đếm thuận q − 1 cung, rồi n chẵn thì tiến n cung, n lẻ thì lùi n cung.
 */
export function tuViPosition(cuc: number, day: number): { pos: number; n: number; q: number } {
  let n = 0;
  while ((day + n) % cuc !== 0) n++;
  const q = (day + n) / cuc;
  return { pos: mod(2 + (q - 1) + (n % 2 === 0 ? n : -n), 12), n, q };
}

/** Lộc Tồn theo Can năm: Giáp Dần, Ất Mão, Bính·Mậu Tỵ, Đinh·Kỷ Ngọ, Canh Thân, Tân Dậu, Nhâm Hợi, Quý Tý. */
export const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
/**
 * [Thiên Khôi, Thiên Việt] theo Can năm: Giáp·Mậu Sửu–Mùi; Ất·Kỷ Tý–Thân; Bính·Đinh Hợi–Dậu; Canh·Tân Ngọ–Dần; Nhâm·Quý Mão–Tỵ.
 * Canh theo sách Việt (Tân Biên, Nghiệm Lý); 《紫微斗數全書》 xếp Canh cùng Giáp Mậu ở Sửu–Mùi (xem VARIANTS).
 */
export const KHOI_VIET: [number, number][] = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [6, 2], [6, 2], [3, 5], [3, 5]];
/** Thiên Mã theo Chi năm (nhóm Chi cách nhau 4): Dần·Ngọ·Tuất Thân; Thân·Tý·Thìn Dần; Tỵ·Dậu·Sửu Hợi; Hợi·Mão·Mùi Tỵ. Chỉ số theo (Chi mod 4). */
export const THIEN_MA = [2, 11, 8, 5];
/** [cung khởi Hỏa Tinh, cung khởi Linh Tinh] theo (Chi năm mod 4): 0 = Thân·Tý·Thìn, 1 = Tỵ·Dậu·Sửu, 2 = Dần·Ngọ·Tuất, 3 = Hợi·Mão·Mùi. */
export const HOA_LINH_START: [number, number][] = [[2, 10], [3, 10], [1, 3], [9, 10]];
/** Triệt Lộ theo Can năm: hai cung (Giáp·Kỷ Thân–Dậu; Ất·Canh Ngọ–Mùi; Bính·Tân Thìn–Tỵ; Đinh·Nhâm Dần–Mão; Mậu·Quý Tý–Sửu). */
export const TRIET = [[8, 9], [6, 7], [4, 5], [2, 3], [0, 1]];

/** Vòng Thái Tuế: từ cung Chi năm sinh đi thuận. */
export const THAI_TUE_RING = ['Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm', 'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức', 'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù'];
/** Vòng Bác Sĩ: từ cung Lộc Tồn, đi thuận (Dương nam, Âm nữ) hoặc nghịch. */
export const BAC_SI_RING = ['Bác Sĩ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao', 'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỷ Thần', 'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ'];
/** [Cô Thần, Quả Tú] theo nhóm Chi năm: Hợi·Tý·Sửu, Dần·Mão·Thìn, Tỵ·Ngọ·Mùi, Thân·Dậu·Tuất. */
export const CO_QUA: [number, number][] = [[2, 10], [5, 1], [8, 4], [11, 7]];
/** Cung Tiểu hạn lúc 1 tuổi theo (Chi năm mod 4): 0 Thân·Tý·Thìn Tuất; 1 Tỵ·Dậu·Sửu Mùi; 2 Dần·Ngọ·Tuất Thìn; 3 Hợi·Mão·Mùi Sửu. Nam đi thuận, nữ nghịch. */
export const TIEU_HAN_START = [10, 7, 4, 1];

export const TRUONG_SINH = ['Trường Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'];
/** Cung Trường Sinh theo hành của Cục: Thủy·Thổ Thân; Mộc Hợi; Kim Tỵ; Hỏa Dần. */
export const TRUONG_SINH_START: Record<ElementKey, number> = { thuy: 8, tho: 8, moc: 11, kim: 5, hoa: 2 };

/** Mệnh chủ theo Chi của cung Mệnh; Thân chủ theo Chi năm sinh. */
export const MENH_CHU = ['thamlang', 'cumon', 'locton', 'vankhuc', 'liemtrinh', 'vukhuc', 'phaquan', 'vukhuc', 'liemtrinh', 'vankhuc', 'locton', 'cumon'];
export const THAN_CHU = ['hoatinh', 'thientuong', 'thienluong', 'thiendong', 'vanxuong', 'thienco', 'hoatinh', 'thientuong', 'thienluong', 'thiendong', 'vanxuong', 'thienco'];

// ---------- kết quả ----------
export interface PlacedStar { id: string; hoa?: HoaId }
export interface Palace {
  branch: number;
  stem: number;
  id: PalaceId;
  stars: PlacedStar[];
  truongSinh: string;
  /** sao của vòng Thái Tuế và vòng Bác Sĩ đóng ở cung này */
  thaiTue: string;
  bacSi: string;
  /** tuổi (âm lịch, tính theo năm) bắt đầu và kết thúc của Đại hạn 10 năm đóng ở cung này */
  daiHan: [number, number];
  tuan: boolean;
  triet: boolean;
  isThan: boolean;
}
export interface Step { label: string; formula: string; result: string }
export interface TuviChart {
  input: TuviInput;
  lunar: { day: number; month: number; year: number; leap: boolean; /** tháng dùng để an sao (tháng nhuận: ngày 16 trở đi tính sang tháng sau) */ monthUsed: number };
  yearP: Pillar;
  yearYang: boolean;
  hourBranch: number;
  /** Dương nam hoặc Âm nữ: Đại hạn, Trường Sinh đi thuận; ngược lại đi nghịch */
  thuan: boolean;
  menhBranch: number;
  thanBranch: number;
  menhStem: number;
  menhPillar: Pillar;
  cuc: { element: ElementKey; n: number; name: string; napAm: string };
  banMenh: { name: string; element: ElementKey };
  tuVi: { pos: number; n: number; q: number };
  thienPhu: number;
  /** vị trí 14 chính tinh + phụ tinh theo id */
  where: Map<string, number>;
  palaces: Palace[];
  menhChu: string;
  thanChu: string;
  /** âm dương thuận lý: âm dương của Can năm trùng với cung Mệnh */
  thuanLy: boolean;
  tuanBranches: [number, number];
  trietBranches: [number, number];
  steps: Step[];
  warnings: string[];
}

export const hourBranchOfHour = (h: number): number => Math.floor((h + 1) / 2) % 12;
const bn = (i: number): string => BRANCHES[mod(i, 12)].name;

export function tuvi(inp: TuviInput): TuviChart {
  const warnings: string[] = [];
  // Ngày mới bắt đầu từ giờ Tý (23h), theo sách Việt (Tân Biên: "từ 23 giờ (ngày hôm trước)"; Nghiệm Lý: "Tí là khởi điểm ngày hôm sau").
  const day = inp.h === 23 ? addDays(inp, 1) : { y: inp.y, m: inp.m, d: inp.d };
  const lun = solarToLunarVN(day.y, day.m, day.d);
  let monthUsed = lun.month;
  if (lun.leap) {
    if (lun.day > 15) { monthUsed = lun.month === 12 ? 1 : lun.month + 1; warnings.push(`Sinh trong tháng ${lun.month} nhuận, từ ngày 16: tính sang tháng ${monthUsed} (quy ước phổ biến; có phái tính theo tháng ${lun.month} cả tháng nhuận, 《紫微斗數全書》 thì tính cả tháng nhuận sang tháng sau).`); }
    else warnings.push(`Sinh trong tháng ${lun.month} nhuận, ngày 1–15: tính theo tháng ${lun.month} (quy ước phổ biến; 《紫微斗數全書》 tính cả tháng nhuận sang tháng sau, khi đó Mệnh, Thân và các sao theo tháng sẽ dời một cung).`);
  }
  if (inp.h === 23) warnings.push(`Giờ Tý 23h–24h: ngày mới bắt đầu từ giờ Tý, nên tính theo ngày âm của hôm sau (${day.d}/${day.m}/${day.y} dương), theo sách Việt. Phái "Tý muộn" (夜子時) vẫn lấy ngày ${inp.d}/${inp.m}; khi đó Cục–Tử Vi và các sao theo ngày có thể khác.`);
  if (inp.y < 1968) warnings.push('Trước 1968 Việt Nam từng dùng hai múi giờ khác nhau (Bắc/Nam); giờ sinh theo giờ địa phương thời đó có thể lệch giờ UTC+7 tới 1 giờ.');

  const yearP = yearPillar(lun.year);
  const ys = yearP.stem.idx, yb = yearP.branch.idx;
  const yang = yearP.stem.yang;
  const h = hourBranchOfHour(inp.h);
  const thuan = (yang && inp.gender === 'nam') || (!yang && inp.gender === 'nu');

  // ---- Mệnh, Thân ----
  const menh = mod(2 + (monthUsed - 1) - h, 12);
  const than = mod(2 + (monthUsed - 1) + h, 12);

  // ---- Cục ----
  const menhStem = palaceStem(ys, menh);
  const menhPillar = pillarFromStemBranch(menhStem, menh)!;
  const nap = napAm(menhPillar);
  const cuc = { element: nap.el, ...CUC[nap.el], napAm: nap.name };
  const banMenh = napAm(yearP);

  // ---- chính tinh ----
  const where = new Map<string, number>();
  const tv = tuViPosition(cuc.n, lun.day);
  const phu = mod(4 - tv.pos, 12);
  const put = (id: string, pos: number) => where.set(id, mod(pos, 12));
  put('tuvi', tv.pos); put('thienco', tv.pos - 1); put('thaiduong', tv.pos - 3); put('vukhuc', tv.pos - 4); put('thiendong', tv.pos - 5); put('liemtrinh', tv.pos - 8);
  put('thienphu', phu); put('thaiam', phu + 1); put('thamlang', phu + 2); put('cumon', phu + 3); put('thientuong', phu + 4); put('thienluong', phu + 5); put('thatsat', phu + 6); put('phaquan', phu + 10);

  // ---- phụ tinh theo tháng / giờ ----
  put('taphu', 4 + (monthUsed - 1)); put('huubat', 10 - (monthUsed - 1));
  put('vanxuong', 10 - h); put('vankhuc', 4 + h);
  put('diakiep', 11 + h); put('diakhong', 11 - h);
  // ---- theo Can / Chi năm ----
  const lt = LOC_TON[ys];
  put('locton', lt); put('kinhduong', lt + 1); put('dala', lt - 1);
  put('thienkhoi', KHOI_VIET[ys][0]); put('thienviet', KHOI_VIET[ys][1]);
  put('thienma', THIEN_MA[yb % 4]);
  const hongLoan = mod(3 - yb, 12);
  put('hongloan', hongLoan); put('thienhi', hongLoan + 6);
  const [hs, ls] = HOA_LINH_START[yb % 4];
  put('hoatinh', hs + (thuan ? h : -h)); put('linhtinh', ls + (thuan ? -h : h));

  // ---- phụ tinh nhỏ ----
  put('thienhinh', 9 + (monthUsed - 1)); put('thienrieu', 1 + (monthUsed - 1)); put('thieny', 1 + (monthUsed - 1));
  put('thienkhoc', 6 - yb); put('thienhu', 6 + yb);
  put('longtri', 4 + yb); put('phuongcac', 10 - yb);
  const [co, qua] = CO_QUA[Math.floor(mod(yb + 1, 12) / 3)];
  put('cothan', co); put('quatu', qua);
  put('tamthai', where.get('taphu')! + (lun.day - 1)); put('battoa', where.get('huubat')! - (lun.day - 1));
  // Ân Quang: từ Văn Xương (mùng 1) đếm THUẬN tới ngày sinh, lùi 1 cung; Thiên Quý: từ Văn Khúc (mùng 1) đếm NGHỊCH tới ngày sinh,
  // lùi 1 cung. Vì Xương–Khúc đối xứng qua trục Sửu–Mùi nên Quang–Quý cũng đối xứng qua trục đó (giống Tam Thai–Bát Tọa).
  put('anquang', where.get('vanxuong')! + (lun.day - 2)); put('thienquy', where.get('vankhuc')! - (lun.day - 2));

  // ---- Tuần, Triệt ----
  const xunStart = Math.floor(yearP.idx60 / 10) * 10; // Giáp của tuần chứa năm sinh
  const tuanB: [number, number] = [mod(xunStart + 10, 12), mod(xunStart + 11, 12)];
  const trietB = TRIET[ys % 5] as [number, number];

  // ---- 12 cung ----
  const dir = thuan ? 1 : -1;
  const tsStart = TRUONG_SINH_START[cuc.element];
  const palaces: Palace[] = [];
  for (let b = 0; b < 12; b++) {
    const order = mod(menh - b, 12);
    const steps = mod((b - menh) * dir, 12); // số bước từ Mệnh theo chiều Đại hạn
    const from = cuc.n + 10 * steps;
    palaces.push({
      branch: b, stem: palaceStem(ys, b), id: PALACES[order].id, stars: [],
      truongSinh: TRUONG_SINH[mod((b - tsStart) * dir, 12)],
      thaiTue: THAI_TUE_RING[mod(b - yb, 12)], bacSi: BAC_SI_RING[mod((b - lt) * dir, 12)],
      daiHan: [from, from + 9], tuan: tuanB.includes(b), triet: trietB.includes(b), isThan: b === than,
    });
  }
  const hoaOf = new Map<string, HoaId>();
  (['loc', 'quyen', 'khoa', 'ky'] as HoaId[]).forEach((k, i) => hoaOf.set(TU_HOA[ys][i], k));
  where.forEach((pos, id) => palaces[pos].stars.push({ id, hoa: hoaOf.get(id) }));
  const rank = new Map(STARS.map((s, i) => [s.id, i]));
  palaces.forEach((p) => p.stars.sort((a, b) => rank.get(a.id)! - rank.get(b.id)!));

  // âm dương thuận lý: Can năm (dương/âm) trùng tính âm dương của cung Mệnh (Chi chẵn = dương); không phụ thuộc giới tính
  const thuanLy = yang === (menh % 2 === 0);

  const steps: Step[] = [
    { label: 'Âm lịch', formula: `${day.d}/${day.m}/${day.y} dương${inp.h === 23 ? ' (sinh 23h: tính sang hôm sau)' : ''} → âm lịch Việt Nam (thiên văn, UTC+7)`, result: `${lun.day}/${lun.month}${lun.leap ? ' nhuận' : ''}/${lun.year} · năm ${yearP.stem.name} ${yearP.branch.name}` },
    { label: 'Giờ sinh', formula: `${inp.h}h → Chi giờ (Tý = 23h–1h)`, result: `${bn(h)} (số thứ tự ${h})` },
    { label: 'An Mệnh', formula: `Dần + (tháng − 1) = ${bn(2 + monthUsed - 1)}, rồi lùi ${h} cung (Tý = 0) về giờ sinh`, result: `Mệnh tại ${bn(menh)}` },
    { label: 'An Thân', formula: `Dần + (tháng − 1) = ${bn(2 + monthUsed - 1)}, rồi tiến ${h} cung`, result: `Thân cư ${bn(than)}` },
    { label: 'Can của cung Mệnh', formula: `Ngũ hổ độn: năm ${yearP.stem.name} → Dần là ${STEMS[palaceStem(ys, 2)].name} Dần; đếm tới ${bn(menh)}`, result: `${STEMS[menhStem].name} ${bn(menh)}` },
    { label: 'Cục', formula: `Nạp âm của ${STEMS[menhStem].name} ${bn(menh)} = ${nap.name} (${nap.el})`, result: cuc.name },
    { label: 'An Tử Vi', formula: `ngày ${lun.day}, Cục ${cuc.n}: thêm n = ${tv.n} → ${lun.day + tv.n} ÷ ${cuc.n} = ${tv.q}; từ Dần tiến ${tv.q - 1} cung, n ${tv.n % 2 === 0 ? 'chẵn nên tiến' : 'lẻ nên lùi'} ${tv.n}`, result: `Tử Vi tại ${bn(tv.pos)}` },
    { label: 'An Thiên Phủ', formula: `đối xứng Tử Vi qua trục Dần–Thân: (4 − ${tv.pos}) mod 12`, result: `Thiên Phủ tại ${bn(phu)}` },
  ];

  return {
    input: inp, lunar: { ...lun, monthUsed }, yearP, yearYang: yang, hourBranch: h, thuan,
    menhBranch: menh, thanBranch: than, menhStem, menhPillar, cuc, banMenh: { name: banMenh.name, element: banMenh.el },
    tuVi: tv, thienPhu: phu, where, palaces,
    menhChu: STAR.get(MENH_CHU[menh])!.name, thanChu: STAR.get(THAN_CHU[yb])!.name,
    thuanLy, tuanBranches: tuanB, trietBranches: trietB, steps, warnings,
  };
}

/** Ba cung hợp và cung đối của một cung: "tam phương tứ chính" (chính chiếu = cung đối; hội chiếu = hai cung cách 4). */
export const tamPhuong = (branch: number): { self: number; doi: number; hoi: [number, number] } => ({
  self: branch, doi: mod(branch + 6, 12), hoi: [mod(branch + 4, 12), mod(branch - 4, 12)],
});

// ---------- Lưu niên ----------
export interface FlowYear {
  year: number;
  pillar: Pillar;
  /** tuổi âm lịch (tuổi mụ) trong năm đó; < 1 nếu chưa sinh */
  age: number;
  /** cung Đại hạn chứa tuổi này (null nếu chưa tới Đại hạn đầu, tức tuổi < Cục) */
  daiHan: number | null;
  tieuHan: number;
  luuThaiTue: number;
  luuLocTon: number;
  luuKinhDuong: number;
  luuDaLa: number;
  /** Tứ hóa theo Can năm lưu: [Lộc, Quyền, Khoa, Kỵ] = [id sao, cung chứa sao đó] */
  luuHoa: Record<HoaId, { star: string; branch: number }>;
}

/** Vận của một năm: Đại hạn đang đi, Tiểu hạn, Lưu Thái Tuế, Lưu Lộc–Kình–Đà và Lưu Tứ hóa (an trên các sao của lá số gốc). */
export function flowYear(ch: TuviChart, year: number): FlowYear {
  const pillar = yearPillar(year);
  const age = year - ch.lunar.year + 1;
  const dh = ch.palaces.find((p) => age >= p.daiHan[0] && age <= p.daiHan[1]);
  const yb = ch.yearP.branch.idx;
  const lt = LOC_TON[pillar.stem.idx];
  const luuHoa = {} as FlowYear['luuHoa'];
  (['loc', 'quyen', 'khoa', 'ky'] as HoaId[]).forEach((k, i) => { const id = TU_HOA[pillar.stem.idx][i]; luuHoa[k] = { star: id, branch: ch.where.get(id)! }; });
  return {
    year, pillar, age, daiHan: dh ? dh.branch : null,
    tieuHan: mod(TIEU_HAN_START[yb % 4] + (ch.input.gender === 'nam' ? 1 : -1) * (age - 1), 12),
    luuThaiTue: pillar.branch.idx, luuLocTon: lt, luuKinhDuong: mod(lt + 1, 12), luuDaLa: mod(lt - 1, 12), luuHoa,
  };
}
