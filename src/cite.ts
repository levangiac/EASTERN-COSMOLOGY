// Khối "Căn cứ" dùng chung cho các chương: trích nguyên văn + vị trí trong sách, hoặc nói rõ là không có nguồn.
// Dữ liệu trích dẫn ở ./sources.ts. Thuần chuỗi HTML, chỉ phần nhớ trạng thái mở/đóng là đụng DOM.
import { CLAIMS, WORKS, type ClaimId, type Cite } from './sources';
import { QUOTE_VI } from './quote-vi';

/** Những khối đang mở, để vẽ lại panel không làm khối tự đóng. */
const opened = new Set<string>();
if (typeof document !== 'undefined') {
  // 'toggle' không nổi bọt nên phải nghe ở pha capture
  document.addEventListener('toggle', (e) => {
    const d = e.target as HTMLDetailsElement;
    const k = d.dataset?.claim;
    if (!k) return;
    if (d.open) opened.add(k); else opened.delete(k);
  }, true);
}

/** Câu trích; câu chữ Hán kèm nghĩa tiếng Việt ngay bên dưới. */
export const quoteBody = (quote: string, chinese: boolean): string =>
  chinese ? hanBody(quote, QUOTE_VI[quote] ?? '') : `<q>${quote}</q>`;
const hanBody = (han: string, viet: string): string => `<q lang="zh">${han}</q><span class="q-vi">${viet}</span>`;

/** Một câu chữ Hán đã có sẵn nghĩa, kèm tên nguồn. */
export const quoteP = (han: string, viet: string, nguon: string): string => `<p>${hanBody(han, viet)} <small>${nguon}</small></p>`;

/** Vỏ khối "Căn cứ". `key` để nhớ khối đang mở khi vẽ lại panel. */
export const citeDetails = (key: string, head: string, body: string): string =>
  `<details class="cite" data-claim="${key}"${opened.has(key) ? ' open' : ''}><summary>${head}</summary>${body}</details>`;

const quoteHtml = ([work, at, quote]: Cite): string => {
  const w = WORKS[work];
  return `<p>${quoteBody(quote, w.lang !== 'vi')} <small>${w.title}, ${w.url ? `<a href="${w.url}" target="_blank" rel="noopener">${at}</a>` : at}</small></p>`;
};

/**
 * Khối "Căn cứ". Trích dẫn trùng nhau chỉ in một lần; ghi chú (dị thuyết, chỗ app tự chọn) in dưới trích dẫn.
 * Không có trích dẫn nào thì tiêu đề khối là "Ghi chú nguồn". `key` để nhớ khối đang mở khi vẽ lại panel.
 */
export function citeBlock(key: string, cites: readonly Cite[], notes: readonly string[] = []): string {
  const seen = new Set<string>();
  const quotes: string[] = [];
  for (const q of cites) {
    const k = `${q[0]}|${q[2]}`;
    if (seen.has(k)) continue;
    seen.add(k);
    quotes.push(quoteHtml(q));
  }
  const head = quotes.length ? `Căn cứ (${quotes.length})` : 'Ghi chú nguồn';
  return citeDetails(key, head, quotes.join('') + [...new Set(notes)].map((n) => `<p class="note">${n}</p>`).join(''));
}

/** Khối "Căn cứ" gộp của một hay nhiều khẳng định trong sources.ts. */
export function basis(...ids: ClaimId[]): string {
  const claims = ids.map((id) => CLAIMS[id]);
  return citeBlock(ids.join('+'), claims.flatMap((c) => c.cites ?? []), claims.flatMap((c) => (c.note ? [c.note] : [])));
}

/** Nhãn cho lời do ứng dụng soạn (không phải lời sách). */
export const APP_PILL = '<span class="pill unverified">ứng dụng soạn</span>';
