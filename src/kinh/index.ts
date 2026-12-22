// Lời Kinh của 64 quẻ: nguyên văn (./han.ts, sinh từ nguồn công khai) + dịch nghĩa của ứng dụng (./viet.ts).
import { lineName, type Hex, type ReadItem } from '../logic';
import { HAN } from './han';
import { VIET } from './viet';
import { SONG, type SongText } from './song';

export interface Kinh {
  han: string; judg: string; xiang: string; yao: [string, string][]; yong?: [string, string];
  y: string; que: string; tuong: string; hao: string[]; dung?: string;
  song: SongText;
}
export const kinhOf = (num: number): Kinh => ({ ...HAN[num - 1], ...VIET[num - 1], song: SONG[num - 1] });

/** Khối "ứng dụng vào đời sống" dạng HTML (dl.kv) — dùng chung cho chương giải quẻ và chương 64 quẻ. */
export const songHtml = (s: SongText): string => `<dl class="kv tight song">
  <dt>Công việc</dt><dd>${s.viec}</dd>
  <dt>Quan hệ</dt><dd>${s.quanhe}</dd>
  <dt>Tự thân</dt><dd>${s.than}</dd>
  <dt>Nên làm</dt><dd class="good">${s.nen}</dd>
  <dt>Nên tránh</dt><dd class="bad">${s.tranh}</dd></dl>`;

/** Một đoạn lời Kinh cần đọc: tiêu đề tiếng Việt, nguyên văn chữ Hán, dịch nghĩa. */
export interface Passage { title: string; han: string; viet: string }

export function linePassage(hex: Hex, i: number): Passage {
  const k = kinhOf(hex.num);
  const [head, text] = k.yao[i];
  return { title: `${lineName(i, hex.lines[i])} · hào ${i + 1} quẻ ${hex.name}`, han: `${head}：${text}`, viet: k.hao[i] };
}

export function passageOf(item: ReadItem): Passage {
  const k = kinhOf(item.hex.num);
  switch (item.kind) {
    case 'thoan': return { title: `Lời quẻ ${item.hex.fullName}`, han: `${k.han}：${k.judg}`, viet: k.que };
    case 'hao': return linePassage(item.hex, item.line!);
    case 'dungcuu':
    case 'dungluc': {
      if (!k.yong || !k.dung) throw new Error(`Quẻ ${item.hex.name} không có lời dụng cửu/dụng lục`);
      return { title: `${item.kind === 'dungcuu' ? 'Dụng cửu' : 'Dụng lục'} · quẻ ${item.hex.name}`, han: `${k.yong[0]}：${k.yong[1]}`, viet: k.dung };
    }
  }
}

/** Các từ đoán hay gặp trong lời Kinh (theo Hệ từ thượng truyện, ch. 2–3). */
export const TU_DOAN: [string, string, string][] = [
  ['吉', 'cát — tốt', 'được'],
  ['凶', 'hung — xấu', 'mất'],
  ['悔', 'hối — ăn năn', 'đang lo, có lỗi nhỏ; biết hối thì chuyển dần về tốt'],
  ['吝', 'lận — đáng tiếc', 'vướng víu, ngại sửa; để yên thì trượt dần về xấu'],
  ['厲', 'lệ — nguy', 'chỗ nguy hiểm, phải cảnh giác'],
  ['无咎', 'vô cữu — không lỗi', 'khéo sửa lỗi; tự mình không có lỗi'],
  ['悔亡', 'hối vong — hối mất', 'điều đáng hối đã qua'],
  ['貞', 'trinh — giữ chính', 'chính và bền; “trinh cát”: giữ chính thì tốt; “trinh hung”, “trinh lệ”: tùy chú — “dù chính cũng xấu / nguy” hoặc “cố giữ thì xấu / nguy”'],
];

/** Nhắc ngắn đặt cạnh lời giải ở các chương khác (kèm APP_PILL). */
export const KINH_SOAN = 'Dịch nghĩa, “ý chính” và phần ứng dụng đời sống do ứng dụng soạn (căn cứ Chu Hi, Chu Dịch bản nghĩa), không phải lời Kinh.';
/** Nguồn văn bản — hiện ở cuối mục giải quẻ. */
export const KINH_NGUON = 'Nguyên văn: lời hào theo bản Ngự toản Chu Dịch chiết trung Vũ Anh điện 1715 (yigua.art chép và soát với ảnh quét); lời quẻ, Đại tượng và dấu câu theo Chu Dịch trên Wikisource. Dịch nghĩa, “ý chính” và phần ứng dụng đời sống do ứng dụng soạn, lấy Chu Dịch bản nghĩa của Chu Hi làm căn cứ (đã hiệu đính hai vòng, mọi chỗ sửa nghĩa có trích chú), chỉ để tham khảo — nên đối chiếu một bản dịch in.';
