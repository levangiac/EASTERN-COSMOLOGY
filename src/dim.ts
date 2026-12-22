import { el } from './ui';

/**
 * Hạ độ sáng toàn giao diện cho tấm nền LCD/IPS/TN phổ thông (đen không sâu như OLED, nền tối vẫn "phát sáng").
 * Phủ một lớp đen trong suốt lên cả cảnh; nút điều khiển nằm trên lớp phủ nên luôn đọc rõ.
 * Mức sáng lưu ở localStorage (kd-dim), tính theo phần trăm độ sáng còn lại.
 */
const KEY = 'kd-dim';
const MIN = 30, MAX = 100, DEFAULT = 100;
const PRESETS: { label: string; v: number }[] = [
  { label: 'Chuẩn', v: 100 }, { label: 'Dịu', v: 80 }, { label: 'Tối', v: 60 }, { label: 'Rất tối', v: 40 },
];

const clamp = (n: number): number => (Number.isFinite(n) ? Math.min(MAX, Math.max(MIN, Math.round(n))) : DEFAULT);
const read = (): number => { try { const s = localStorage.getItem(KEY); return s === null ? DEFAULT : clamp(Number(s)); } catch { return DEFAULT; } };
const write = (v: number): void => { try { localStorage.setItem(KEY, String(v)); } catch { /* bỏ qua */ } };

export function initDim(host: HTMLElement): void {
  let level = read();

  const shade = el('div', 'dim-shade');
  shade.setAttribute('aria-hidden', 'true');

  const wrap = el('div', 'dim-ctl');
  const toggle = el('button', 'dim-btn', '<span class="ic" aria-hidden="true">☀</span>');
  toggle.type = 'button';
  toggle.title = 'Độ sáng màn hình';
  toggle.setAttribute('aria-label', 'Chỉnh độ sáng giao diện');
  toggle.setAttribute('aria-expanded', 'false');

  const pop = el('div', 'dim-pop');
  pop.hidden = true;
  const head = el('div', 'dim-head', '<span>Độ sáng giao diện</span><b></b>');
  const val = head.querySelector('b')!;
  const range = el('input', 'dim-range');
  range.type = 'range';
  range.min = String(MIN); range.max = String(MAX); range.step = '5';
  range.setAttribute('aria-label', 'Độ sáng giao diện (%)');
  const presets = el('div', 'dim-presets');
  const pbtn = PRESETS.map((p) => {
    const b = el('button', '', p.label);
    b.type = 'button';
    b.addEventListener('click', () => apply(p.v));
    presets.append(b);
    return b;
  });
  pop.append(head, range, presets);
  wrap.append(toggle, pop);

  function apply(v: number, save = true): void {
    level = clamp(v);
    shade.style.opacity = String(((MAX - level) / 100).toFixed(2));
    range.value = String(level);
    val.textContent = `${level}%`;
    toggle.classList.toggle('active', level < MAX);
    pbtn.forEach((b, i) => b.classList.toggle('on', PRESETS[i].v === level));
    if (save) write(level);
  }

  let isOpen = false;
  const setOpen = (o: boolean) => { isOpen = o; pop.hidden = !o; toggle.setAttribute('aria-expanded', String(o)); };
  toggle.addEventListener('click', () => setOpen(!isOpen));
  range.addEventListener('input', () => apply(Number(range.value)));
  document.addEventListener('pointerdown', (e) => { if (isOpen && !wrap.contains(e.target as Node)) setOpen(false); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen) { setOpen(false); toggle.focus(); } });

  apply(level, false);
  host.append(shade, wrap);
}
