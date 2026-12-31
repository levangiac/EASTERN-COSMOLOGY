import * as THREE from 'three';
import { APP_PILL, basis } from '../cite';
import type { ClaimId } from '../sources';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { GlyphField } from '../core/glyphfield';
import { elColor, glowSprite, makeLabel, polar, segLines, type Label, type Vec3 } from '../core/util';
import { DIR_ANGLE, ELEMENTS, TRIGRAMS } from '../data';
import { allHexByFuxi, fuxiAngle, hexByNum, hexOf, palaceMap, thac, tieuTuc, tong, type Hex } from '../logic';
import { btn, chip, el, miniHex, seg, type Seg } from '../ui';
import { KINH_SOAN, kinhOf, songHtml } from '../kinh';
import { luanMuc } from '../kinh/luan-muc';

type Layout = 'grid' | 'ring' | 'wen' | 'palace' | 'month';
const SP = 2.15;

const TEXT: Record<Layout, { title: string; body: string; claims: ClaimId[] }> = {
  grid: {
    claims: ['genesis.split', 'bagua.xiantian'],
    title: 'Bảng Tiên thiên 8 × 8',
    body: 'Hàng là quẻ dưới, cột là quẻ trên, cùng theo thứ tự Tiên thiên. Đọc từ trái sang phải, từ trên xuống dưới là đi đúng thứ tự Phục Hy: Càn, Quải, Đại Hữu…',
  },
  ring: {
    claims: ['genesis.split', 'bagua.xiantian'],
    title: 'Vòng tròn Phục Hy',
    body: 'Uốn thứ tự ấy thành vòng, Càn ở Nam, Khôn ở Bắc. Hai quẻ đối nhau qua tâm luôn đổi nhau cả sáu hào: đúng thế đối đãi của Tiên thiên.',
  },
  wen: {
    claims: ['hex.wen', 'hex.thacTong'],
    title: 'Thứ tự Văn Vương — 32 cặp',
    body: 'Kinh văn lại đi theo một thứ tự khác, từng cặp hai quẻ: hoặc lật ngược nhau (tổng, đường xanh lam), hoặc đổi hết hào (thác, đường tím). 56 quẻ ghép theo tổng; còn 8 quẻ lật ngược vẫn y nguyên (Càn, Khôn, Di, Đại Quá, Khảm, Ly, Trung Phu, Tiểu Quá) thì ghép theo thác.',
  },
  palace: {
    claims: ['hex.palace'],
    title: 'Bát cung (Kinh Phòng, đời Hán)',
    body: 'Từ một quẻ thuần, đổi lần lượt hào 1 đến hào 5 rồi quay lui hai bước, hào 6 giữ nguyên, thì được một nhà tám quẻ. Mỗi cung là một nan hoa, từ trong ra ngoài: Bản cung → Nhất thế → Nhị thế → Tam thế → Tứ thế → Ngũ thế → Du hồn → Quy hồn. Tám cung đặt theo phương Hậu thiên; phép Lục hào dựng trên nền này.',
  },
  month: {
    claims: ['hex.month'],
    title: 'Tiêu tức — 12 quẻ tháng',
    body: 'Mười hai quẻ cho thấy âm dương thở theo năm: dương lớn dần từ dưới lên, đến cực thì âm lớn dần. Phục (tháng 11) → Lâm → Thái → Đại Tráng → Quải → Càn (tháng 4) → Cấu → Độn → Bĩ → Quan → Bác → Khôn (tháng 10). Vòng đặt Nam ở trên, nên mùa Xuân ở bên Đông (trái).',
  },
};

interface HexData { hex: Hex; base: number }

export class Hexagrams extends Chapter {
  field = new GlyphField(64, { pitch: 0.25, barH: 0.13 });
  layout: Layout = 'grid';
  sel: Hex = hexByNum(11);
  hover = -1;
  labels: Label[] = [];
  tip: Label;
  links: THREE.LineSegments;
  spokes: THREE.LineSegments;
  halo: THREE.Sprite;
  segCtl!: Seg;
  info = el('div');
  extra = el('div');
  card = el('div', 'card');
  jump = el('select');
  /** Người đọc đang mở mục luận: đổi quẻ thì mục vẫn mở. */
  private luanOpen = false;

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'hexagrams', heading: 'Sáu mươi tư quẻ', cam: { pos: [0, -4, 29] } });
    this.root.add(this.field);

    for (let i = 0; i < 18; i++) {
      const l = makeLabel('', 'tri');
      l.visible = false;
      this.labels.push(l);
      this.root.add(l);
    }
    this.tip = makeLabel('', 'tip');
    this.tip.visible = false;
    this.root.add(this.tip);
    this.halo = glowSprite(0xffe3a0, 4.2, 0.7);
    this.root.add(this.halo);

    // đường nối cặp Văn Vương
    const segs: [Vec3, Vec3][] = [];
    const cols: number[] = [];
    const cyan = new THREE.Color(0x66d9ff), mag = new THREE.Color(0xff7ad9);
    for (let k = 1; k <= 64; k += 2) {
      const a = hexByNum(k), b = hexByNum(k + 1);
      segs.push([this.placeOf(a, 'wen').pos, this.placeOf(b, 'wen').pos]);
      const c = hexOf(tong(a.lines)).num === b.num ? cyan : mag;
      cols.push(c.r, c.g, c.b, c.r, c.g, c.b);
    }
    this.links = segLines(segs, 0xffffff, 0.75);
    this.links.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(cols), 3));
    (this.links.material as THREE.LineBasicMaterial).vertexColors = true;
    this.links.visible = false;
    this.root.add(this.links);

    // nan hoa Bát cung
    const sp: [Vec3, Vec3][] = TRIGRAMS.map((t) => [[0, 0, 0] as Vec3, [...polar(DIR_ANGLE[t.postDir], 5 + 7 * SP + 1.2), 0] as Vec3]);
    this.spokes = segLines(sp, 0xe3bd62, 0.18);
    this.spokes.visible = false;
    this.root.add(this.spokes);

    allHexByFuxi().forEach((h) => {
      const colors = [...h.lower.lines.map(() => elColor(h.lower.hanh)), ...h.upper.lines.map(() => elColor(h.upper.hanh))];
      const pl = this.placeOf(h, 'grid');
      this.field.set(h.fuxi, { lines: h.lines, colors, pos: pl.pos, scale: pl.scale, show: 1, data: { hex: h, base: 1 } satisfies HexData }, true);
      this.field.items[h.fuxi].show = 0;
      this.field.items[h.fuxi].delay = (h.fuxi % 8) * 0.03 + Math.floor(h.fuxi / 8) * 0.03;
    });

    this.buildPanel();
    this.setLayout('grid', true);
    this.select(this.sel);
  }

  private placeOf(h: Hex, l: Layout): { pos: Vec3; scale: number; base: number } {
    const r = Math.floor(h.fuxi / 8), c = h.fuxi % 8;
    switch (l) {
      case 'grid': return { pos: [(c - 3.5) * SP, (3.5 - r) * SP, 0], scale: 1.02, base: 1 };
      case 'ring': { const [x, y] = polar(fuxiAngle(h.fuxi, 64), 17); return { pos: [x, y, 0], scale: 0.85, base: 1 }; }
      case 'wen': { const k = h.num - 1; return { pos: [((k % 8) - 3.5) * SP, (3.5 - Math.floor(k / 8)) * SP, 0], scale: 1.02, base: 1 }; }
      case 'palace': {
        const info = palaceMap().get(h.num)!;
        const [x, y] = polar(DIR_ANGLE[TRIGRAMS[info.palace].postDir], 5 + info.step * SP);
        return { pos: [x, y, 0], scale: 0.86, base: 1 };
      }
      case 'month': {
        const m = tieuTuc().find((t) => t.hex.num === h.num);
        if (m) { const [x, y] = polar(270 - 30 * m.i, 9.6); return { pos: [x, y, 0], scale: 1.35, base: 1.35 }; }
        const [x, y] = polar(fuxiAngle(h.fuxi, 64), 20);
        return { pos: [x, y, 0], scale: 0.5, base: 0.2 };
      }
    }
  }

  private buildPanel(): void {
    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Chồng hai quẻ đơn lên nhau thì được quẻ kép sáu vạch: quẻ <b>dưới</b> là nội quái (hào 1–3), quẻ <b>trên</b> là ngoại quái (hào 4–6), 8 × 8 = <b>64</b> quẻ, mỗi nửa mang màu hành của quẻ đơn ở đó. Cùng một bộ 64 quẻ có nhiều cách xếp, mỗi cách làm lộ ra một trật tự.</p>${basis('hex.six')}`);
    this.segCtl = seg([
      { id: 'grid', label: 'Bảng 8×8' }, { id: 'ring', label: 'Vòng Phục Hy' }, { id: 'wen', label: 'Văn Vương' },
      { id: 'palace', label: 'Bát cung' }, { id: 'month', label: 'Tiêu tức' },
    ], 'grid', (id) => this.setLayout(id as Layout));
    p.append(this.segCtl.root, this.card, this.info, this.extra);

    // nhảy tới quẻ
    const sel = this.jump;
    for (let k = 1; k <= 64; k++) {
      const h = hexByNum(k);
      sel.append(new Option(`${k}. ${h.fullName}`, String(k)));
    }
    sel.addEventListener('change', () => this.select(hexByNum(Number(sel.value))));
    p.insertAdjacentHTML('beforeend', '<h3>Nhảy tới quẻ</h3>');
    p.append(sel);
    p.insertAdjacentHTML('beforeend', `<h3>Cách gọi tên</h3>
      <p>Tượng quẻ trên + tượng quẻ dưới + tên quẻ. Ví dụ Khôn (Địa) trên, Càn (Thiên) dưới thành <b>Địa Thiên Thái</b>. Quẻ có hai nửa giống nhau gọi là <b>Thuần</b> (Bát thuần): Thuần Càn, Thuần Khôn…</p>
      <p class="hint">Cách tra: xem ba hào dưới là quẻ đơn nào (hàng), ba hào trên là quẻ đơn nào (cột), giao điểm là tên quẻ.</p>`);
  }

  setLayout(l: Layout, instant = false): void {
    this.layout = l;
    this.segCtl.set(l);
    this.field.items.forEach((it) => {
      const d = it.data as HexData;
      const pl = this.placeOf(d.hex, l);
      d.base = pl.base;
      this.field.set(it.i, { pos: pl.pos, scale: pl.scale }, instant);
    });
    this.links.visible = l === 'wen';
    this.spokes.visible = l === 'palace';
    this.setLabels(l);
    const T = TEXT[l];
    this.card.className = 'card glow';
    this.card.innerHTML = `<div class="big">${T.title}</div><p style="margin:6px 0 0">${T.body}</p>${basis(...T.claims)}`;
    this.renderExtra();
    if (this.active) this.stage.flyTo(this.camFor(l), [0, 0, 0], 1.4);
  }

  private camFor(l: Layout): Vec3 {
    const pos = { grid: [0, -3, 31], ring: [0, -4, 46], wen: [0, -3, 31], palace: [0, -4, 68], month: [0, -4, 54] }[l] as Vec3;
    // điện thoại dọc: các vòng tròn cần lùi ra để nhãn không bị logo và bảng che
    const back = window.matchMedia('(orientation: portrait) and (max-width: 599px)').matches ? { grid: 1, ring: 1.28, wen: 1, palace: 1.2, month: 1 }[l] : 1;
    return pos.map((v) => v * back) as Vec3;
  }

  private setLabels(l: Layout): void {
    const list: { x: number; y: number; html: string; cls?: string }[] = [];
    if (l === 'grid') {
      TRIGRAMS.forEach((t, i) => {
        const hh = `<span style="color:${ELEMENTS[t.hanh].color}">${t.sym}</span><b class="nm"> ${t.name}</b>`;
        list.push({ x: (i - 3.5) * SP, y: 3.5 * SP + 2.0, html: hh });
      });
      TRIGRAMS.slice(0, 8).forEach((t, i) => list.push({ x: -(3.5 * SP + 2.2), y: (3.5 - i) * SP, html: `<span style="color:${ELEMENTS[t.hanh].color}">${t.sym}</span><b class="nm"> ${t.name}</b>` }));
      list.push({ x: 0, y: 3.5 * SP + 3.4, html: '<span class="s">Quẻ trên (ngoại quái) →</span>' });
      list.push({ x: -(3.5 * SP + 4.4), y: 0, html: '<span class="s">Quẻ dưới ↓</span>' });
    } else if (l === 'palace') {
      TRIGRAMS.forEach((t) => {
        const [x, y] = polar(DIR_ANGLE[t.postDir], 5 + 7 * SP + 3.4);
        list.push({ x, y, html: `<b>Cung ${t.name}</b><span class="s">${t.tuong} · ${ELEMENTS[t.hanh].name}</span>` });
      });
      list.push({ x: 0, y: 0, html: '<span class="s">Bản cung<br>→ Quy hồn</span>', cls: 'faint' });
    } else if (l === 'month') {
      tieuTuc().forEach((m) => {
        const [x, y] = polar(270 - 30 * m.i, 9.6 + 3.3);
        list.push({ x, y, html: `<b>Tháng ${m.month}</b><span class="s">${m.hex.name}</span>` });
      });
      list.push({ x: 0, y: 0, html: '<b>Tiêu tức</b><span class="s">Dương lớn → âm lớn</span>', cls: 'faint' });
    } else if (l === 'ring') {
      list.push({ x: 0, y: 17 + 2.8, html: '<b>Nam · Càn 1</b>' });
      list.push({ x: 0, y: -(17 + 2.8), html: '<b>Bắc · Khôn 64</b>' });
      list.push({ x: -(17 + 5), y: 0, html: '<span class="s">Đông</span>' });
      list.push({ x: 17 + 5, y: 0, html: '<span class="s">Tây</span>' });
      list.push({ x: 0, y: 0, html: '<b>Đối đãi</b><span class="s">đối nhau qua tâm = thác</span>', cls: 'faint' });
    }
    this.labels.forEach((lb, i) => {
      const d = list[i];
      lb.visible = !!d;
      if (d) { lb.setHtml(d.html); lb.position.set(d.x, d.y, 0); lb.element.className = `lbl big ${d.cls ?? ''}`; }
    });
  }

  private renderExtra(): void {
    this.extra.innerHTML = '';
    if (this.layout === 'month') {
      const row = el('div', 'row');
      tieuTuc().forEach((m) => row.append(btn(`${m.month} · ${m.hex.name}`, () => this.select(m.hex), 'sm')));
      this.extra.append(el('h3', '', 'Mười hai tháng'), row);
    }
    if (this.layout === 'palace') {
      const t = el('table', 't');
      t.innerHTML = '<thead><tr><th>Bước</th><th>Cách biến</th><th>Cung Càn</th></tr></thead>';
      const body = el('tbody');
      const rows: [string, string, string][] = [
        ['Quẻ thuần', 'Gốc', 'Càn'], ['Nhất thế', 'Biến hào 1', 'Cấu'], ['Nhị thế', 'Biến tiếp hào 2', 'Độn'], ['Tam thế', 'Biến tiếp hào 3', 'Bĩ'],
        ['Tứ thế', 'Biến tiếp hào 4', 'Quan'], ['Ngũ thế', 'Biến tiếp hào 5', 'Bác'], ['Du hồn', 'Hào 4 trở lại như cũ', 'Tấn'], ['Quy hồn', 'Quẻ dưới trở về như quẻ thuần', 'Đại Hữu'],
      ];
      rows.forEach(([a, b, c]) => body.append(el('tr', '', `<td>${a}</td><td>${b}</td><td><b>${c}</b></td>`)));
      t.append(body);
      this.extra.append(el('h3', '', 'Một cung làm ví dụ'), t);
    }
    if (this.layout === 'wen') {
      this.extra.append(el('p', 'hint', `<span style="color:#66d9ff">━</span> tổng (lật ngược) &nbsp; <span style="color:#ff7ad9">━</span> thác (đổi hết sáu hào)`));
    }
  }

  select(h: Hex): void {
    this.sel = h;
    this.jump.value = String(h.num);
    const info = palaceMap().get(h.num)!;
    const month = tieuTuc().find((m) => m.hex.num === h.num);
    const partner = hexByNum(h.num % 2 ? h.num + 1 : h.num - 1);
    const kind = hexOf(tong(h.lines)).num === partner.num ? 'tổng' : 'thác';
    const k = kinhOf(h.num);
    const mk = (x: Hex) => `<button class="btn sm" data-n="${x.num}">${x.name}</button>`;
    this.info.innerHTML = `<div class="card">
      <div class="hexhead"><span class="gl-char">${h.glyph}</span>
        <div><div class="big">${h.fullName}</div><div class="sub">Quẻ số ${h.num}${h.pure ? ' · bát thuần' : ''}</div></div></div>
      <dl class="kv">
        <dt>Ngoại quái</dt><dd>${miniHex(h.upper.lines)} ${h.upper.sym} ${h.upper.name} ${chip(ELEMENTS[h.upper.hanh].name, ELEMENTS[h.upper.hanh].color)} <span class="sub">hào 4–6</span></dd>
        <dt>Nội quái</dt><dd>${miniHex(h.lower.lines)} ${h.lower.sym} ${h.lower.name} ${chip(ELEMENTS[h.lower.hanh].name, ELEMENTS[h.lower.hanh].color)} <span class="sub">hào 1–3</span></dd>
        <dt>Bát cung</dt><dd>Cung ${TRIGRAMS[info.palace].name} · ${info.stepName}</dd>
        ${month ? `<dt>Quẻ tháng</dt><dd>Tháng ${month.month} âm lịch</dd>` : ''}
        <dt>Cặp Văn Vương</dt><dd>${mk(partner)} <span class="sub">(${kind})</span></dd>
        <dt>Thác · Tổng</dt><dd>${mk(hexOf(thac(h.lines)))} · ${mk(hexOf(tong(h.lines)))}</dd>
      </dl>
      <div class="kinh" style="margin-top:10px"><p class="yi">${k.y}</p>
        <div class="verse">${k.han}：${k.judg}</div><p>${k.que}</p>
        <div class="tuong"><b>象曰：${k.xiang}</b><br>Đại tượng: ${k.tuong}</div>
        <div data-luan></div>
        <details style="margin-top:8px"><summary class="sub" style="cursor:pointer">Ứng dụng vào đời sống</summary>${songHtml(k.song)}</details>
        <p class="hint" style="margin:8px 0 0">${APP_PILL} ${KINH_SOAN}</p></div>
      <div class="row" style="margin-bottom:0"><button class="btn primary sm" id="openHex">Xem hào &amp; biến →</button></div></div>`;
    this.info.querySelector('[data-luan]')!.replaceWith(luanMuc('luanbox', (m) => m.luanQueHtml(h), this.luanOpen, (o) => { this.luanOpen = o; }));
    this.info.querySelectorAll<HTMLButtonElement>('button[data-n]').forEach((b) => b.addEventListener('click', () => this.select(hexByNum(Number(b.dataset.n)))));
    this.info.querySelector('#openHex')!.addEventListener('click', () => this.app.openHex(h.lines, []));
  }

  override query(q: URLSearchParams): void {
    const l = q.get('l') as Layout | null;
    if (l && l in TEXT) this.setLayout(l, true);
    if (q.get('n')) this.select(hexByNum(Number(q.get('n'))));
    this.stage.flyTo(this.camFor(this.layout), [0, 0, 0], 0);
  }

  override click(): void {
    if (this.hover >= 0) this.select((this.field.items[this.hover].data as HexData).hex);
  }

  update(dt: number, t: number): void {
    this.age += dt;
    this.field.update(dt);

    const h = this.stage.pointerIn ? this.field.pick(this.stage.raycaster) : -1;
    if (h !== this.hover) { this.hover = h; this.stage.setCursor(h >= 0); }

    this.field.items.forEach((it) => {
      const d = it.data as HexData;
      it.tbright = d.hex.num === this.sel.num ? 2.1 : it.i === this.hover ? 1.8 : d.base;
    });

    // quầng sáng quanh quẻ đang chọn
    const si = this.field.items[this.sel.fuxi];
    this.halo.position.set(si.pos.x, si.pos.y, -0.4);
    this.halo.scale.setScalar((3.6 + Math.sin(t * 2.2) * 0.25) * si.scale);

    if (this.hover >= 0) {
      const it = this.field.items[this.hover];
      const hx = (it.data as HexData).hex;
      this.tip.setHtml(`<b>${hx.fullName}</b> · ${hx.num}`);
      this.tip.position.set(it.pos.x, it.pos.y + (6 * 0.25 * it.scale) / 2 + 0.7, 0);
      this.tip.visible = true;
    } else this.tip.visible = false;
  }

  protected override onExit(): void { this.stage.setCursor(false); }
}
