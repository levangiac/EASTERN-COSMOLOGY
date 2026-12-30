// Lớp "đọc dễ hiểu" cho phần giải quẻ: tách lời dịch / lời giảng, rút sắc thái từ đoán, đoán lĩnh vực câu hỏi.
// Toàn bộ là hàm thuần — không đụng DOM — để kiểm thử được (tests/kinh.test.ts).

/** Lời dịch hào trong ./viet.ts có dạng "dịch sát. — giảng ngắn": tách làm hai. */
export function splitGiang(viet: string): { dich: string; giang: string } {
  const i = viet.indexOf(' — ');
  return i < 0 ? { dich: viet.trim(), giang: '' } : { dich: viet.slice(0, i).trim(), giang: viet.slice(i + 3).trim() };
}

// ---------- sắc thái từ đoán ----------
type Weight = 'good' | 'ok' | 'warn' | 'bad';
/** Cụm có chữ trùng từ đoán nhưng không phải lời đoán, xóa trước khi dò: 亨于, 亨祀 đọc là 享 (dâng, tế); 凶事 là "việc hung", đối tượng của câu. */
const KHONG_DOAN = ['亨于', '亨祀', '凶事'];
/** Thứ tự quan trọng: cụm dài dò trước, rồi xóa khỏi chuỗi để chữ đơn (悔, 吉) không bị đếm lại. */
const WORDS: [string, string, Weight][] = [
  ['无祗悔', 'không đến nỗi hối', 'ok'],
  ['无大咎', 'không lỗi lớn', 'ok'],
  ['无攸利', 'không có lợi gì', 'warn'],
  ['无不利', 'không gì không lợi', 'good'],
  ['无眚', 'không tai vạ', 'ok'],
  ['災眚', 'tai vạ', 'warn'],
  ['不利', 'không lợi', 'warn'],
  ['勿用', 'chớ làm / chớ dùng', 'warn'],
  ['災', 'tai vạ', 'warn'],
  ['眚', 'tai vạ', 'warn'],
  ['元吉', 'rất tốt', 'good'],
  ['大吉', 'tốt lớn', 'good'],
  ['无咎', 'không lỗi', 'ok'],
  ['悔亡', 'hối mất', 'ok'],
  ['无悔', 'không hối', 'ok'],
  ['吉', 'tốt', 'good'],
  ['亨', 'hanh thông', 'good'],
  ['凶', 'xấu', 'bad'],
  ['厲', 'nguy', 'warn'],
  ['吝', 'đáng tiếc (vướng, để yên thì xấu dần)', 'warn'],
  ['悔', 'có hối (lỗi nhỏ, biết sửa thì về tốt)', 'warn'],
];

export type ToneId = 'good' | 'ok' | 'care' | 'warn' | 'mixed' | 'bad' | 'none';
export interface Tone { id: ToneId; label: string; note: string; color: string; words: [string, string][] }

const TONE: Record<ToneId, Omit<Tone, 'id' | 'words'>> = {
  good: { label: 'Thuận lợi', color: 'var(--jade)', note: 'Lời Kinh nghiêng về tốt — vẫn với điều kiện làm đúng như lời dặn.' },
  ok: { label: 'Không lỗi', color: 'var(--jade)', note: 'Không hẳn tốt lớn; “vô cữu là khéo sửa lỗi” — biết sửa, làm đúng cách thì không có lỗi.' },
  care: { label: 'Được, nếu thận trọng', color: 'var(--amber)', note: 'Có cả chỗ tốt lẫn chỗ phải dè chừng: kết quả tùy mức cẩn trọng của mình.' },
  warn: { label: 'Cần thận trọng', color: 'var(--amber)', note: 'Lời Kinh cảnh báo vướng mắc hoặc nguy: nên chậm lại, sửa cách làm.' },
  mixed: { label: 'Tốt xấu tùy cách làm', color: 'var(--amber)', note: 'Lời Kinh nêu cả tốt lẫn xấu: đọc kỹ điều kiện — làm thế này thì tốt, thế kia thì xấu.' },
  bad: { label: 'Bất lợi', color: 'var(--cinnabar)', note: 'Lời Kinh báo điều xấu: nên dừng lại, đổi hướng hoặc chờ thời, đừng cố.' },
  none: { label: 'Không phán tốt xấu', color: 'var(--muted)', note: 'Lời Kinh chỉ nêu hình ảnh, không nói tốt xấu: hãy đọc hình ảnh để hiểu tình thế.' },
};

/** Gộp các từ đoán trong những đoạn nguyên văn cần đọc thành một sắc thái chung. */
export function toneOf(hanTexts: string[]): Tone {
  const seen = new Map<string, [string, Weight]>();
  for (const t of hanTexts) {
    let s = t;
    for (const w of KHONG_DOAN) s = s.split(w).join('·');
    for (const [w, vi, k] of WORDS) {
      if (!s.includes(w)) continue;
      seen.set(w, [vi, k]);
      s = s.split(w).join('·');
    }
  }
  const has = (k: Weight) => [...seen.values()].some(([, x]) => x === k);
  const pos = has('good') || has('ok');
  const id: ToneId = has('bad') ? (pos ? 'mixed' : 'bad')
    : has('warn') ? (pos ? 'care' : 'warn')
    : has('good') ? 'good' : has('ok') ? 'ok' : 'none';
  return { id, ...TONE[id], words: [...seen].map(([w, [vi]]) => [w, vi]) };
}

// ---------- lĩnh vực câu hỏi ----------
export type Domain = 'viec' | 'quanhe' | 'than';
export const DOMAINS: { id: Domain; label: string }[] = [
  { id: 'viec', label: 'Công việc' },
  { id: 'quanhe', label: 'Quan hệ' },
  { id: 'than', label: 'Bản thân' },
];
const KW: Record<Domain, string[]> = {
  viec: ['việc', 'công việc', 'dự án', 'học', 'thi', 'kinh doanh', 'công ty', 'sếp', 'nghề', 'đầu tư', 'khởi nghiệp', 'sự nghiệp',
    'phỏng vấn', 'thăng chức', 'lương', 'bán', 'mua', 'hợp đồng', 'nhóm', 'khách hàng', 'sản phẩm', 'ra mắt', 'mở quán', 'chuyển việc'],
  quanhe: ['yêu', 'người yêu', 'vợ', 'chồng', 'cưới', 'hôn nhân', 'tình cảm', 'gia đình', 'bố', 'mẹ', 'cha', 'con cái', 'bạn', 'bạn bè',
    'hợp tác', 'đối tác', 'quan hệ', 'chia tay', 'làm lành', 'người ấy', 'anh ấy', 'cô ấy', 'họ hàng', 'đồng nghiệp'],
  than: ['bản thân', 'sức khỏe', 'sức khoẻ', 'thói quen', 'tâm trạng', 'tinh thần', 'luyện tập', 'tập luyện', 'nghỉ ngơi', 'tu dưỡng',
    'bình an', 'lo lắng', 'căng thẳng', 'mục tiêu', 'chuyển nhà', 'đi xa', 'tự học'],
};
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RX: Record<Domain, RegExp[]> = Object.fromEntries(
  (Object.keys(KW) as Domain[]).map((d) => [d, KW[d].map((w) => new RegExp(`(^|[^\\p{L}])${esc(w)}(?=$|[^\\p{L}])`, 'u'))]),
) as Record<Domain, RegExp[]>;

/** Đoán câu hỏi thuộc lĩnh vực nào theo từ khóa; không rõ thì trả 'viec'. */
export function guessDomain(question: string): Domain {
  const q = question.toLowerCase().normalize('NFC');
  let best: Domain = 'viec', score = 0;
  for (const d of ['quanhe', 'than', 'viec'] as Domain[]) {
    const s = RX[d].filter((r) => r.test(q)).length;
    if (s > score) { best = d; score = s; }
  }
  return best;
}
