import './style.css';
import { Stage, reducedMotion } from './core/stage';
import type { App, Chapter, ChapterId } from './chapters/chapter';
import type { Stage as StageT } from './core/stage';
import { CHAPTER_LIST, type ChapterInfo } from './chapters/list';
import { hexByName } from './logic';
import { todayVN } from './calendar/jdn';
import { initDim } from './dim';

const host = document.getElementById('stage')!;
const veil = document.getElementById('veil')!;
const panel = document.getElementById('panel')!;
const panelBody = document.getElementById('panelBody')!;
const nav = document.getElementById('nav')!;
const toggle = document.getElementById('panelToggle')!;
const sheetExpand = document.getElementById('sheetExpand')!;
const sheetClose = document.getElementById('sheetClose')!;
const sheetGrab = document.getElementById('sheetGrab')!;
const panelOpen = document.getElementById('panelOpen')!;
const appEl = document.getElementById('app')!;
const loader = document.getElementById('loader')!;
const card = document.getElementById('chapterCard')!;
const hint = document.getElementById('hint')!;
const sheetBar = panel.querySelector<HTMLElement>('.sheet-bar')!;

/** localStorage có thể ném lỗi (cửa sổ riêng tư, bị chặn): bọc lại. */
const store = {
  get: (k: string): string | null => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string): void => { try { localStorage.setItem(k, v); } catch { /* bỏ qua */ } },
};

/** Liên kết cũ (#taicuc, #lapque…) vẫn dùng được: đổi sang mã chương mới. */
const LEGACY: Record<string, ChapterId> = {
  taicuc: 'taiji', sinhthanh: 'genesis', batquai: 'bagua', nguhanh: 'wuxing', sau: 'hexagrams', bienhoa: 'transformations',
  lapque: 'divination', tamphap: 'mindset', canchi: 'ganzhi', quanhe: 'relations', kientru: 'officers', tietkhi: 'solar-terms', lich: 'almanac', tuvidaushu: 'tuvi',
};
const resolveId = (h: string): ChapterId => (LEGACY[h] ?? h) as ChapterId;

type ChapterCtor = new (stage: StageT, app: App) => Chapter;
/** Mã từng chương tải lười: mỗi chương thành một chunk riêng, chỉ tải khi mở (hoặc tải trước lúc rảnh). */
const LOADERS: Record<ChapterId, () => Promise<ChapterCtor>> = {
  taiji: () => import('./chapters/taiji').then((m) => m.TaiJi),
  genesis: () => import('./chapters/genesis').then((m) => m.Genesis),
  bagua: () => import('./chapters/bagua').then((m) => m.Bagua),
  wuxing: () => import('./chapters/wuxing').then((m) => m.WuXing),
  hexagrams: () => import('./chapters/hexagrams').then((m) => m.Hexagrams),
  transformations: () => import('./chapters/transformations').then((m) => m.Transformations),
  divination: () => import('./chapters/divination').then((m) => m.Divination),
  mindset: () => import('./chapters/mindset').then((m) => m.Mindset),
  ganzhi: () => import('./chapters/ganzhi').then((m) => m.GanZhi),
  relations: () => import('./chapters/relations').then((m) => m.Relations),
  officers: () => import('./chapters/officers').then((m) => m.Officers),
  'solar-terms': () => import('./chapters/solar-terms').then((m) => m.SolarTerms),
  almanac: () => import('./chapters/almanac').then((m) => m.Almanac),
  tuvi: () => import('./chapters/tuvi').then((m) => m.Tuvi),
};

function webglOK(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

initDim(appEl);

if (!webglOK()) {
  document.getElementById('webglError')!.hidden = false;
  loader.classList.add('done');
} else {
  start();
}

function start(): void {
  const stage = new Stage(host);

  const app: App = {
    date: todayVN(),
    castRequest: false,
    lines: hexByName('Thái').lines.slice(),
    moving: [2],
    goto: (id) => go(id),
    openHex(lines, moving = []) {
      app.lines = lines.slice();
      app.moving = moving.slice();
      go('transformations');
    },
  };

  const ids = CHAPTER_LIST.map((c) => c.id);
  const byId = new Map<ChapterId, Chapter>();
  const loading = new Map<ChapterId, Promise<Chapter>>();
  /** Tải + dựng một chương (một lần). Dựng xong thì biên dịch sẵn shader để lần hiện đầu không giật. */
  const ensure = (id: ChapterId): Promise<Chapter> => {
    const have = byId.get(id);
    if (have) return Promise.resolve(have);
    let p = loading.get(id);
    if (!p) {
      p = LOADERS[id]().then((Ctor) => {
        const c = new Ctor(stage, app);
        stage.scene.add(c.root);
        panelBody.append(c.panel);
        byId.set(id, c);
        stage.warm(c.root);
        return c;
      });
      p.catch(() => loading.delete(id)); // lỗi mạng: cho phép thử lại
      loading.set(id, p);
    }
    return p;
  };

  // thanh điều hướng
  const navBtns = new Map<ChapterId, HTMLButtonElement>();
  const ind = nav.querySelector<HTMLElement>('.ind')!;
  CHAPTER_LIST.forEach((c, i) => {
    if (c.group) { const sep = document.createElement('span'); sep.className = 'sep'; nav.append(sep); }
    const b = document.createElement('button');
    b.innerHTML = `<span class="h">${c.han}</span><span class="t">${i + 1}. ${c.title}</span>`;
    b.title = c.title;
    b.type = 'button';
    b.addEventListener('click', () => go(c.id));
    // rê chuột / chạm vào nút: bắt đầu tải mã chương luôn
    b.addEventListener('pointerenter', () => { void ensure(c.id).catch(() => {}); }, { once: true });
    nav.append(b);
    navBtns.set(c.id, b);
  });

  /** Viên chỉ báo vàng trượt tới nút đang chọn (đo sau khi nút đổi bề rộng vì hiện thêm tên chương). */
  const moveInd = () => {
    const b = current && navBtns.get(current.meta.id);
    if (!b) return;
    ind.style.width = `${b.offsetWidth}px`;
    ind.style.transform = `translateX(${b.offsetLeft}px)`;
  };
  new ResizeObserver(() => moveInd()).observe(nav);

  /** Thẻ tên chương giữa màn hình. */
  const showCard = (c: ChapterInfo) => {
    if (reducedMotion()) return;
    const i = ids.indexOf(c.id);
    card.querySelector('.cc-num')!.textContent = `${String(i + 1).padStart(2, '0')} / ${ids.length}`;
    card.querySelector('.cc-han')!.textContent = c.han;
    card.querySelector('.cc-title')!.textContent = c.title;
    card.classList.remove('show');
    void card.offsetWidth; // khởi động lại hoạt ảnh
    card.classList.add('show');
  };

  /** Nội dung bảng trồi lên lần lượt; gỡ lớp sau đó để phần tử chèn về sau không "trồi" lại. */
  let enterTimer = 0;
  const stagger = (c: Chapter) => {
    const kids = Array.from(c.panel.children) as HTMLElement[];
    kids.forEach((k, i) => k.style.setProperty('--i', String(Math.min(i, 10))));
    c.panel.classList.remove('enter');
    void c.panel.offsetWidth;
    c.panel.classList.add('enter');
    clearTimeout(enterTimer);
    enterTimer = window.setTimeout(() => c.panel.classList.remove('enter'), 1200);
  };

  let current: Chapter | null = null;
  let switching = false;
  let booted = false;
  // Tham số ?x=y chỉ áp cho chương mở lần đầu (liên kết sâu), một lần duy nhất:
  // nếu không, ?l=6 dành cho một chương sẽ bị chương khác đọc nhầm khi chuyển chương.
  let pendingQuery: { id: ChapterId; q: URLSearchParams } | null = null;
  let wanted: ChapterId | null = null;
  function go(id: ChapterId, instant = false): void {
    if (!LOADERS[id] || current?.meta.id === id || switching) return;
    wanted = id;
    const t0 = performance.now();
    const ready = ensure(id);
    if (instant || !current) {
      ready.then((next) => { if (wanted === id) swap(id, next); }).catch((e) => loadFailed(id, e));
      return;
    }
    switching = true;
    veil.classList.add('on');
    // màn che khép đủ 280 ms rồi mới đổi; nếu mạng chậm thì giữ màn che (kèm vạch chờ) đến khi chương tải xong
    const slow = setTimeout(() => appEl.classList.add('loading'), 600);
    ready.then((next) => new Promise<Chapter>((r) => setTimeout(() => r(next), Math.max(0, 280 - (performance.now() - t0)))))
      .then((next) => { if (wanted === id) swap(id, next); })
      .catch((e) => { switching = false; loadFailed(id, e); })
      .finally(() => { switching = false; clearTimeout(slow); appEl.classList.remove('loading'); veil.classList.remove('on'); });
  }
  function loadFailed(id: ChapterId, e: unknown): void {
    console.error('Không tải được chương', id, e);
    if (!current) {
      loader.classList.add('failed');
      loader.querySelector('span')!.textContent = 'Không tải được — hãy tải lại trang';
    }
  }
  function swap(id: ChapterId, next: Chapter): void {
    {
      try {
        current?.exit();
        current = next;
        next.enter();
        if (pendingQuery && pendingQuery.id === id) {
          const q = pendingQuery.q;
          pendingQuery = null;
          try { next.query(q); } catch (e) { console.warn('Tham số liên kết không hợp lệ cho', id, e); }
        }
        navBtns.forEach((b, k) => {
          b.classList.toggle('on', k === id);
          if (k === id) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
        });
        requestAnimationFrame(moveInd);
        navBtns.get(id)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
        stagger(next);
        if (booted) showCard(next.meta);
        if (location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`);
        document.title = `${next.meta.title} · Kinh Dịch 3D`;
      } finally {
        switching = false;
      }
    }
  }

  function step(d: number): void {
    const i = current ? ids.indexOf(current.meta.id) : 0;
    go(ids[Math.min(ids.length - 1, Math.max(0, i + d))]);
  }
  window.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (/INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'i' || e.key === 'I') { open = !open; layout(); }
    if (e.key === 'Escape' && open && !desktopNow()) { open = false; layout(); }
  });
  window.addEventListener('hashchange', () => go(resolveId(location.hash.slice(1))));

  // panel đóng/mở: dịch cảnh để chừa chỗ
  // màn hình rất thấp: mở sẵn cảnh 3D, để người dùng tự mở bảng khi cần
  let open = !(window.innerHeight < 460 && window.matchMedia('(orientation: portrait)').matches);
  let tall = false;
  const desktopNow = () => !window.matchMedia('(orientation: portrait), (max-width: 860px) and (min-height: 521px)').matches;
  const layout = () => {
    panel.classList.toggle('closed', !open);
    appEl.classList.toggle('panel-closed', !open);
    toggle.textContent = open ? '›' : '‹';
    sheetExpand.querySelector('.ic')!.textContent = tall ? '⤡' : '⤢';
    sheetExpand.querySelector('.tx')!.textContent = tall ? 'Thu nhỏ' : 'Mở rộng';
    const desktop = desktopNow();
    const W = window.innerWidth, H = window.innerHeight;
    const panelW = desktop ? panel.getBoundingClientRect().width + 16 : 0;
    const usableW = open && desktop ? W - panelW : W;
    // dạng sheet: khi đóng vẫn chừa chỗ cho nút "Thông tin" và thanh chương ở dưới
    const visFrac = desktop ? 1 : open ? (tall ? 0.34 : 0.52) : 0.68;
    appEl.classList.toggle('tall', tall && !desktop);
    stage.panelOffset = open && desktop ? panelW / 2 : 0;
    stage.panelOffsetY = desktop ? 0 : open ? H * (tall ? 0.33 : 0.23) : H * 0.15;
    // tâm vùng cảnh nhìn thấy (để thẻ tên chương nằm giữa cảnh chứ không giữa màn hình)
    appEl.style.setProperty('--pofs', `${stage.panelOffset}px`);
    appEl.style.setProperty('--pofsY', `${stage.panelOffsetY}px`);
    // thiết kế gốc: vùng nhìn khoảng 1.19 : 1 (màn rộng có panel); hẹp hơn thì lùi camera ra
    stage.setFit(Math.min(3.2, Math.max(1, (1.19 * H) / usableW, 1 / visFrac)));
  };
  toggle.addEventListener('click', () => { open = !open; layout(); });
  // Kéo thanh trên của sheet: vuốt lên = mở rộng, vuốt xuống = thu nhỏ / đóng. Chạm (không kéo) vẫn là nút như cũ.
  let drag: { y: number; id: number; moved: boolean } | null = null;
  let suppressClick = false;
  sheetBar.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('.sheet-btn')) return;
    drag = { y: e.clientY, id: e.pointerId, moved: false };
    sheetBar.setPointerCapture(e.pointerId);
    sheetBar.classList.add('drag');
  });
  sheetBar.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dy = e.clientY - drag.y;
    if (Math.abs(dy) > 6) drag.moved = true;
    if (drag.moved) panel.style.translate = `0 ${Math.max(-40, dy) * 0.6}px`;
  });
  const endDrag = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dy = e.clientY - drag.y;
    panel.style.translate = '';
    sheetBar.classList.remove('drag');
    if (drag.moved) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
      if (dy < -36) { tall = true; layout(); }
      else if (dy > 36) { if (tall) tall = false; else open = false; layout(); }
    }
    drag = null;
  };
  sheetBar.addEventListener('pointerup', endDrag);
  sheetBar.addEventListener('pointercancel', endDrag);
  const toggleTall = () => { if (suppressClick) return; tall = !tall; layout(); };
  sheetExpand.addEventListener('click', toggleTall);
  sheetGrab.addEventListener('click', toggleTall);
  sheetClose.addEventListener('click', () => { open = false; layout(); });
  panelOpen.addEventListener('click', () => { open = true; layout(); });
  window.addEventListener('resize', layout);
  layout();

  // Màn chờ tắt khi CẢ HAI xong: cảnh đã vẽ khung đầu và chương đầu đã tải + vẽ được 2 khung.
  const stageReady = new Promise<void>((r) => { stage.onReady = r; });
  const twoFrames = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  const boot = () => {
    loader.classList.add('done');
    booted = true;
    if (current) showCard(current.meta);
    // tải trước các chương còn lại lúc rảnh (lần lượt, gần chương đang mở trước) để chuyển chương tức thì
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
      ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const at = current ? ids.indexOf(current.meta.id) : 0;
    const queue = ids.slice().sort((a, b) => Math.abs(ids.indexOf(a) - at) - Math.abs(ids.indexOf(b) - at));
    const pump = () => {
      const id = queue.shift();
      if (!id) return;
      ensure(id).catch(() => {}).finally(() => ric(pump, { timeout: 4000 }));
    };
    setTimeout(() => ric(pump, { timeout: 4000 }), 1200);
    hintOnce();
  };
  const hintOnce = () => {
    if (!store.get('kd-hint')) {
      setTimeout(() => hint.classList.add('show'), 1400);
      const dismiss = () => { hint.classList.remove('show'); store.set('kd-hint', '1'); };
      setTimeout(dismiss, 9000);
      host.addEventListener('pointerdown', () => setTimeout(dismiss, 1200), { once: true });
    }
  };
  stage.onClick = () => current?.click();
  stage.onFrame = (dt, t) => current?.update(dt, t);

  const startId = resolveId(location.hash.slice(1));
  const firstId: ChapterId = LOADERS[startId] ? startId : CHAPTER_LIST[0].id;
  pendingQuery = { id: firstId, q: new URLSearchParams(location.search) };
  go(firstId, true);
  Promise.all([stageReady, ensure(firstId)]).then(twoFrames).then(boot).catch(() => {});
  if (import.meta.env.DEV) (window as unknown as { __stage: Stage }).__stage = stage;
}
