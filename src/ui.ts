import type { Lines } from './logic';
import { addDays, addMonths, daysInMonth, todayVN, YEAR_MAX, YEAR_MIN, type CivilDate } from './calendar/jdn';
import type { DateSel } from './chapters/chapter';

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

export function btn(label: string, onClick: (e: MouseEvent) => void, cls = ''): HTMLButtonElement {
  const b = el('button', `btn ${cls}`.trim(), label);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}

export interface Seg {
  root: HTMLElement;
  set(id: string): void;
}
// Nhóm nút chọn một (segmented control).
export function seg(options: { id: string; label: string; title?: string }[], value: string, onChange: (id: string) => void): Seg {
  const root = el('div', 'seg');
  const bs = new Map<string, HTMLButtonElement>();
  const set = (id: string) => bs.forEach((b, k) => b.classList.toggle('on', k === id));
  options.forEach((o) => {
    const b = btn(o.label, () => { set(o.id); onChange(o.id); });
    if (o.title) b.title = o.title;
    bs.set(o.id, b);
    root.append(b);
  });
  set(value);
  return { root, set };
}

// Quẻ vẽ nhỏ bằng HTML/CSS để dùng trong panel (vạch trên cùng ở trên).
export function miniHex(lines: Lines, moving: number[] = [], cls = ''): string {
  const rows = lines.map((v, i) => `<i class="${v ? 'yang' : 'yin'}${moving.includes(i) ? ' mv' : ''}"></i>`).reverse().join('');
  return `<span class="mh ${cls}">${rows}</span>`;
}

export const chip = (text: string, color?: string): string =>
  `<span class="chip"${color ? ` style="--c:${color}"` : ''}>${text}</span>`;

export function field(label: string, control: HTMLElement): HTMLElement {
  const w = el('label', 'fld');
  const s = el('span', '', label);
  w.append(s, control);
  return w;
}

const pad = (n: number, w = 2): string => String(n).padStart(w, '0');
export const fmtDate = (c: { y: number; m: number; d: number }): string => `${pad(c.d)}/${pad(c.m)}/${c.y}`;
export const fmtTime = (c: { hh: number; mm: number }): string => `${pad(c.hh)}:${pad(c.mm)}`;

export interface DateBar { root: HTMLElement; sync(): void }
/** Bộ chọn ngày dùng chung: ngày dương lịch, giờ và các nút lùi/tiến. Cập nhật `date` rồi gọi onChange. */
export function dateBar(date: DateSel, onChange: () => void, withHour = true): DateBar {
  const root = el('div', 'datebar');
  const inp = el('input');
  inp.type = 'date';
  inp.min = '1901-01-01';
  inp.max = '2099-12-31';
  const year = el('input');
  year.type = 'number';
  year.min = '1901';
  year.max = '2099';
  year.step = '1';
  year.inputMode = 'numeric';
  const hour = el('select');
  for (let h = 0; h < 24; h++) hour.append(new Option(`${pad(h)}h`, String(h)));
  // Mọi nút đều đi qua đây: ra ngoài 1901–2099 (bảng âm lịch, tiết khí không phủ) thì đứng yên ở biên.
  const set = (c: CivilDate) => {
    if (c.y < YEAR_MIN) c = { y: YEAR_MIN, m: 1, d: 1 }; else if (c.y > YEAR_MAX) c = { y: YEAR_MAX, m: 12, d: 31 };
    date.y = c.y; date.m = c.m; date.d = c.d; sync(); onChange();
  };
  const sync = () => { inp.value = `${pad(date.y, 4)}-${pad(date.m)}-${pad(date.d)}`; year.value = String(date.y); hour.value = String(date.h); };
  // Đổi năm, giữ nguyên tháng/ngày (29/2 lùi về ngày cuối tháng nếu năm đích không nhuận).
  const setYear = (y: number) => {
    if (!Number.isInteger(y) || y < YEAR_MIN || y > YEAR_MAX) { sync(); return; }
    set({ y, m: date.m, d: Math.min(date.d, daysInMonth(y, date.m)) });
  };
  inp.addEventListener('change', () => {
    const [y, m, d] = inp.value.split('-').map(Number);
    // Đang gõ dở (năm mới là 0002, 0020…) thì đừng ghi đè giá trị; khôi phục khi rời ô.
    if (!y || !m || !d || y < YEAR_MIN || y > YEAR_MAX) { if (document.activeElement !== inp) sync(); return; }
    set({ y, m, d: Math.min(d, daysInMonth(y, m)) });
  });
  inp.addEventListener('blur', () => sync());
  year.addEventListener('change', () => setYear(Number(year.value)));
  hour.addEventListener('change', () => { date.h = Number(hour.value); onChange(); });
  const row = el('div', 'row');
  row.style.margin = '6px 0 0';
  row.append(
    btn('‹', () => set(addDays(date, -1)), 'sm'), btn('›', () => set(addDays(date, 1)), 'sm'),
    btn('Hôm nay', () => { const t = todayVN(); date.h = t.h; set(t); }, 'sm'),
    // Sang tháng giữ nguyên ngày trong tháng (31/3 → 30/4), như đổi năm.
    btn('‹ Tháng', () => set(addMonths(date, -1)), 'sm'),
    btn('Tháng ›', () => set(addMonths(date, 1)), 'sm'),
    btn('‹ Năm', () => setYear(date.y - 1), 'sm'), btn('Năm ›', () => setYear(date.y + 1), 'sm'),
  );
  const g = el('div', 'grid2');
  g.append(field('Ngày dương lịch', inp), field('Năm (1901–2099)', year));
  if (withHour) g.append(field('Giờ (giờ Việt Nam)', hour));
  root.append(g, row);
  sync();
  return { root, sync };
}
