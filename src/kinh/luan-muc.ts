// Mục gập "Luận theo Thập Dực": lời luận nặng nên chỉ tải khi người đọc mở mục lần đầu.
import { el } from '../ui';

type LuanHtml = typeof import('./luan-html');

export function luanMuc(cls: string, render: (m: LuanHtml) => string, open = false, onToggle?: (open: boolean) => void): HTMLDetailsElement {
  const d = el('details', cls);
  const body = el('div', 'luan');
  body.setAttribute('aria-live', 'polite');
  d.append(el('summary', '', 'Luận theo Thập Dực: vì sao lời quẻ, lời hào nói vậy'), body);
  let state: 'chua' | 'dang' | 'xong' = 'chua';
  d.addEventListener('toggle', async () => {
    if (!d.isConnected) return; // mục đã bị thay khi chọn quẻ khác
    onToggle?.(d.open);
    if (!d.open || state !== 'chua') return;
    state = 'dang';
    body.innerHTML = '<p class="hint">Đang tải lời luận…</p>';
    try {
      const html = render(await import('./luan-html'));
      body.removeAttribute('aria-live'); // chỉ báo lúc tải, không đọc to cả bài
      body.innerHTML = html;
      state = 'xong';
    } catch (e) {
      console.error(e);
      body.innerHTML = '<p class="hint">Không tải được lời luận. Hãy kiểm tra mạng, đóng rồi mở lại mục này; nếu vẫn lỗi thì tải lại trang.</p>';
      state = 'chua';
    }
  });
  d.open = open;
  return d;
}
