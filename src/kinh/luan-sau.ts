// Luận sâu cho từng quẻ: vì sao quẻ nói như thế, từng hào vì sao tốt hay xấu, nghĩa tiếng Việt của các câu làm căn cứ, và một lời gợi ý.
// Bổ sung cho bốn đoạn `luan` ở ./thap-duc.ts. Cùng nguồn: Chu Hi trước, Chu Hi không nói thì Thập Dực. Quy tắc: docs/thap-duc/QUY-TAC-LUAN-SAU.md.
import { HAN } from './han';
import { chuan } from './so-chu';
import { DUC_HAN } from './thap-duc-han';
import { SAU_01_16 } from './luan-sau-01-16';
import { SAU_17_32 } from './luan-sau-17-32';
import { SAU_33_48 } from './luan-sau-33-48';
import { SAU_49_64 } from './luan-sau-49-64';

/** Căn cứ có hiện ra cho người đọc: câu chữ Hán và nghĩa tiếng Việt của đúng câu ấy. */
export interface CanCu { han: string; viet: string }
export interface DoanSau { v: string; can: CanCu[] }
export interface LuanSau {
  /** Lý do lời quẻ nói tốt, xấu hay kèm điều kiện. */
  viSao: DoanSau;
  /** Sáu hào, từ hào 1 (dưới) lên hào 6. */
  hao: DoanSau[];
  /** Dụng cửu, dụng lục: chỉ Càn và Khôn. */
  dung?: DoanSau;
  /** Nghĩa tiếng Việt của `can` trong bốn đoạn `luan`, đúng số câu và đúng thứ tự. */
  nghia: { cotLoi: string[]; tuong: string[]; thoi: string[]; hao: string[] };
  /** Lời khuyên, không thuộc Kinh hay chú. Giao diện luôn gắn NHAN_GOI_Y. */
  goiY: string;
}

export const NHAN_GOI_Y = 'Lời chủ quan của chủ ứng dụng, có thể tham khảo';

export const LUAN_SAU: Record<number, LuanSau> = { ...SAU_01_16, ...SAU_17_32, ...SAU_33_48, ...SAU_49_64 };

const gom = (o: unknown): string[] => (typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(gom) : []);
/** Tên nguồn của một câu căn cứ, dò bằng máy. Không thấy trong lời Kinh và Thập Dực thì là chú Chu Hi (test dò lại nhãn với nguồn). */
export function nguonCua(num: number, han: string): string {
  const c = chuan(han), h = DUC_HAN[num - 1], co = (o: unknown) => gom(o).some((s) => chuan(s).includes(c));
  if (co(h.thoan)) return 'Thoán truyện';
  if (co(h.tieu) || co(h.dung)) return 'Tiểu tượng';
  if (co(h.tuQuai)) return 'Tự quái';
  if (co(h.tapQuai)) return 'Tạp quái';
  if (co(h.heTu?.map((x) => x.han))) return 'Hệ từ';
  if (co(h.vanNgon?.map((x) => x.han))) return 'Văn ngôn';
  if (co(HAN[num - 1].xiang)) return 'Đại tượng';
  if (co(HAN[num - 1])) return 'Lời Kinh';
  if (/^[乾坤震巽坎離艮兌]，.{1,2}也$/.test(han)) return 'Thuyết quái';
  return 'Chu Hi';
}
