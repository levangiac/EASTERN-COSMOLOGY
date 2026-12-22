import type { ClaimId } from './sources';
// Dữ liệu gốc của Kinh Dịch, chép theo tài liệu "Kinh Dịch từng phần".
// Mọi quẻ được biểu diễn bằng mảng vạch từ DƯỚI lên TRÊN: 1 = dương (▬▬), 0 = âm (▬ ▬).

export type ElementId = 'moc' | 'hoa' | 'tho' | 'kim' | 'thuy';
export interface Element {
  id: ElementId;
  name: string;
  han: string;
  color: string;
  mua: string;
  phuong: string;
}
export interface Trigram {
  idx: number;
  id: string;
  name: string;
  han: string;
  sym: string;
  lines: number[];
  tuong: string;
  tuongHV: string;
  tinh: string;
  hanh: ElementId;
  nguoi: string;
  than: string;
  preNum: number;
  preDir: string;
  postNum: number;
  postDir: string;
  meo: string;
}

export const ELEMENTS: Record<ElementId, Element> = {
  moc:  { id: 'moc',  name: 'Mộc',  han: '木', color: '#4fe3a0', mua: 'Xuân',          phuong: 'Đông' },
  hoa:  { id: 'hoa',  name: 'Hỏa',  han: '火', color: '#ff5b3d', mua: 'Hạ',            phuong: 'Nam' },
  tho:  { id: 'tho',  name: 'Thổ',  han: '土', color: '#f0b83c', mua: 'Cuối mỗi mùa',  phuong: 'Trung tâm' },
  kim:  { id: 'kim',  name: 'Kim',  han: '金', color: '#c4d0ee', mua: 'Thu',           phuong: 'Tây' },
  thuy: { id: 'thuy', name: 'Thủy', han: '水', color: '#4c86ff', mua: 'Đông',          phuong: 'Bắc' },
};

// Thứ tự Tiên thiên: Càn 1, Đoài 2, Ly 3, Chấn 4, Tốn 5, Khảm 6, Cấn 7, Khôn 8.
export const TRIGRAMS: Trigram[] = [
  { idx: 0, id: 'can',  name: 'Càn',  han: '乾', sym: '☰', lines: [1, 1, 1], tuong: 'Trời', tuongHV: 'Thiên', tinh: 'Mạnh, cứng',     hanh: 'kim',  nguoi: 'Cha',          than: 'Đầu',   preNum: 1, preDir: 'Nam',      postNum: 6, postDir: 'Tây Bắc',  meo: 'Càn ba liền' },
  { idx: 1, id: 'doai', name: 'Đoài', han: '兌', sym: '☱', lines: [1, 1, 0], tuong: 'Đầm',  tuongHV: 'Trạch', tinh: 'Vui, nói',       hanh: 'kim',  nguoi: 'Con gái út',   than: 'Miệng', preNum: 2, preDir: 'Đông Nam', postNum: 7, postDir: 'Tây',      meo: 'Đoài khuyết trên' },
  { idx: 2, id: 'ly',   name: 'Ly',   han: '離', sym: '☲', lines: [1, 0, 1], tuong: 'Lửa',  tuongHV: 'Hỏa',   tinh: 'Sáng, bám',      hanh: 'hoa',  nguoi: 'Con gái giữa', than: 'Mắt',   preNum: 3, preDir: 'Đông',     postNum: 9, postDir: 'Nam',      meo: 'Ly giữa rỗng' },
  { idx: 3, id: 'chan', name: 'Chấn', han: '震', sym: '☳', lines: [1, 0, 0], tuong: 'Sấm',  tuongHV: 'Lôi',   tinh: 'Động',           hanh: 'moc',  nguoi: 'Con trai cả',  than: 'Chân',  preNum: 4, preDir: 'Đông Bắc', postNum: 3, postDir: 'Đông',     meo: 'Chấn ngửa chén' },
  { idx: 4, id: 'ton',  name: 'Tốn',  han: '巽', sym: '☴', lines: [0, 1, 1], tuong: 'Gió',  tuongHV: 'Phong', tinh: 'Thuận, len vào', hanh: 'moc',  nguoi: 'Con gái cả',   than: 'Đùi',   preNum: 5, preDir: 'Tây Nam',  postNum: 4, postDir: 'Đông Nam', meo: 'Tốn đứt dưới' },
  { idx: 5, id: 'kham', name: 'Khảm', han: '坎', sym: '☵', lines: [0, 1, 0], tuong: 'Nước', tuongHV: 'Thủy',  tinh: 'Hiểm, chìm',     hanh: 'thuy', nguoi: 'Con trai giữa',than: 'Tai',   preNum: 6, preDir: 'Tây',      postNum: 1, postDir: 'Bắc',      meo: 'Khảm giữa đầy' },
  { idx: 6, id: 'gen', name: 'Cấn',  han: '艮', sym: '☶', lines: [0, 0, 1], tuong: 'Núi',  tuongHV: 'Sơn',   tinh: 'Dừng',           hanh: 'tho',  nguoi: 'Con trai út',  than: 'Tay',   preNum: 7, preDir: 'Tây Bắc',  postNum: 8, postDir: 'Đông Bắc', meo: 'Cấn úp chén' },
  { idx: 7, id: 'khon', name: 'Khôn', han: '坤', sym: '☷', lines: [0, 0, 0], tuong: 'Đất',  tuongHV: 'Địa',   tinh: 'Thuận, chứa',    hanh: 'tho',  nguoi: 'Mẹ',           than: 'Bụng',  preNum: 8, preDir: 'Bắc',      postNum: 2, postDir: 'Tây Nam',  meo: 'Khôn sáu đứt' },
];

// Góc (độ) trên màn hình, theo cách vẽ cổ: Nam ở TRÊN, Bắc ở dưới, Đông bên trái, Tây bên phải.
export const DIR_ANGLE: Record<string, number> = {
  'Nam': 90, 'Đông Nam': 135, 'Đông': 180, 'Đông Bắc': 225,
  'Bắc': 270, 'Tây Bắc': 315, 'Tây': 0, 'Tây Nam': 45,
};

// Bảng 64 quẻ: hàng = quẻ dưới, cột = quẻ trên, cùng thứ tự Tiên thiên. [tên, số Văn Vương]
const T: [string, number][][] = [
  [['Càn', 1], ['Quải', 43], ['Đại Hữu', 14], ['Đại Tráng', 34], ['Tiểu Súc', 9], ['Nhu', 5], ['Đại Súc', 26], ['Thái', 11]],
  [['Lý', 10], ['Đoài', 58], ['Khuê', 38], ['Quy Muội', 54], ['Trung Phu', 61], ['Tiết', 60], ['Tổn', 41], ['Lâm', 19]],
  [['Đồng Nhân', 13], ['Cách', 49], ['Ly', 30], ['Phong', 55], ['Gia Nhân', 37], ['Ký Tế', 63], ['Bí', 22], ['Minh Di', 36]],
  [['Vô Vọng', 25], ['Tùy', 17], ['Phệ Hạp', 21], ['Chấn', 51], ['Ích', 42], ['Truân', 3], ['Di', 27], ['Phục', 24]],
  [['Cấu', 44], ['Đại Quá', 28], ['Đỉnh', 50], ['Hằng', 32], ['Tốn', 57], ['Tỉnh', 48], ['Cổ', 18], ['Thăng', 46]],
  [['Tụng', 6], ['Khốn', 47], ['Vị Tế', 64], ['Giải', 40], ['Hoán', 59], ['Khảm', 29], ['Mông', 4], ['Sư', 7]],
  [['Độn', 33], ['Hàm', 31], ['Lữ', 56], ['Tiểu Quá', 62], ['Tiệm', 53], ['Kiển', 39], ['Cấn', 52], ['Khiêm', 15]],
  [['Bĩ', 12], ['Tụy', 45], ['Tấn', 35], ['Dự', 16], ['Quan', 20], ['Tỷ', 8], ['Bác', 23], ['Khôn', 2]],
];
export const HEX_TABLE = T;

// Tên hào theo vị trí (từ dưới lên).
export const LINE_POS = ['Sơ', 'Nhị', 'Tam', 'Tứ', 'Ngũ', 'Thượng'];
export const LINE_MEANING: { vitri: string; ung: string }[] = [
  { vitri: 'Gốc',           ung: 'Khởi đầu, người dưới, việc còn ẩn' },
  { vitri: 'Giữa quẻ dưới', ung: 'Người làm việc, bề tôi, nội bộ' },
  { vitri: 'Đỉnh quẻ dưới', ung: 'Chỗ chuyển tiếp, hay gặp nguy' },
  { vitri: 'Đáy quẻ trên',  ung: 'Gần người trên, thận trọng' },
  { vitri: 'Giữa quẻ trên', ung: 'Vị chủ, người lãnh đạo, chỗ tôn quý' },
  { vitri: 'Ngọn',          ung: 'Kết thúc, quá đà, lui về' },
];

// 12 quẻ tháng (Tiêu tức): [tên quẻ, tháng âm lịch]
export const TIEU_TUC: [string, number][] = [
  ['Phục', 11], ['Lâm', 12], ['Thái', 1], ['Đại Tráng', 2], ['Quải', 3], ['Càn', 4],
  ['Cấu', 5], ['Độn', 6], ['Bĩ', 7], ['Quan', 8], ['Bác', 9], ['Khôn', 10],
];

export const BAT_CUNG_STEPS = ['Bản cung', 'Nhất thế', 'Nhị thế', 'Tam thế', 'Tứ thế', 'Ngũ thế', 'Du hồn', 'Quy hồn'];
// Thứ tự tám cung truyền thống: bốn cung dương rồi bốn cung âm.
export const BAT_CUNG_ORDER: number[] = [0, 3, 5, 6, 7, 4, 2, 1]; // Càn, Chấn, Khảm, Cấn, Khôn, Tốn, Ly, Đoài

export const DIA_CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

export const TAM_PHAP: { tieu: string; /** vài chữ hiện lớn giữa cảnh 3D */ nhan: string; noi: string; claim: ClaimId }[] = [
  { tieu: 'Vô tâm khi hỏi', nhan: 'Vô tâm', claim: 'tam.votam', noi: 'Hỏi mà không đặt sẵn câu trả lời mình muốn nghe. Còn mong một kết quả thì quẻ nào cũng bị đọc lệch về phía mong muốn.' },
  { tieu: 'Vô ngã khi đọc', nhan: 'Vô ngã', claim: 'tam.vonga', noi: 'Đọc quẻ như đọc trời mây, không như lời phán về mình. Quẻ xấu không có nghĩa mình kém, quẻ tốt không có nghĩa mình giỏi; cái tôi muốn được khen hay sợ bị chê chính là thứ che mờ hào.' },
  { tieu: 'Không giữ quẻ', nhan: 'Không chấp', claim: 'tam.khonggiu', noi: 'Một quẻ chỉ ứng với câu hỏi và lúc nó được lập. Sự việc đã biến thì buông quẻ cũ; bám vào một lời quẻ cũng là một cách chấp.' },
  { tieu: 'Thấy âm dương trong chính mình', nhan: 'Thấy âm dương', claim: 'tam.amduong', noi: 'Lúc thuận nhận ra mầm nghịch, lúc sợ nhận ra mầm can đảm. Thấy được như vậy là đã đọc quẻ mà không cần gieo.' },
  { tieu: 'Thấy rồi làm, làm rồi buông', nhan: 'Làm rồi buông', claim: 'tam.hanh', noi: 'Hiểu mà không hành thì vẫn là chấp vào hiểu biết. Mỗi lần xem kết thúc bằng một việc cụ thể; làm xong thì thôi, không ôm kết quả.' },
  { tieu: 'Thật với cái mình thấy', nhan: 'Thành thật', claim: 'tam.thanh', noi: 'Không tin thêm, không ngờ thêm so với điều đã thấy. Ghi lại, nhìn lại kết quả mà không bào chữa, vì bào chữa là cái tôi đang tự bảo vệ lời mình đã đoán.' },
];

export const BOOKS: [string, string, string][] = [
  ['Kinh Dịch – Đạo của người quân tử', 'Nguyễn Hiến Lê', 'dễ vào nhất'],
  ['Kinh Dịch', 'Ngô Tất Tố dịch và chú giải', 'đầy đủ lời Kinh và truyện'],
  ['Chu Dịch', 'Phan Bội Châu', 'chú giải sâu về đạo lý'],
  ['Mai Hoa Dịch Số', 'bản dịch', 'cho người theo Dịch số'],
  ['Tăng San Bốc Dịch', 'bản dịch', 'cho người theo Lục hào'],
];
