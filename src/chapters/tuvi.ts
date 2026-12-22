import * as THREE from 'three';
import { Chapter, type App, type DateSel } from './chapter';
import type { Stage } from '../core/stage';
import { makeLabel, type Label } from '../core/util';
import { BRANCHES, STEMS } from '../calendar/sexagenary';
import { STARS, HOA, PALACES, STAR, flowYear, tamPhuong, tuvi, type FlowYear, type Gender, type HoaId, type Palace, type PlacedStar, type TuviChart } from '../calendar/tuvi';
import { NOT_INCLUDED, PALACE_INFO, STAR_INFO, VARIANTS } from '../calendar/tuvi-text';
import { BOOKS, PALACE_SOURCE, STAR_SOURCE, STEP_SOURCE, type BookId, type Cite } from '../calendar/tuvi-sources';
import { parseCivil, todayVN } from '../calendar/jdn';
import { quoteBody } from '../cite';
import { btn, chip, dateBar, el, field, fmtDate, seg, type DateBar } from '../ui';

const SP = 2.9;
const _o = new THREE.Object3D();
const _c = new THREE.Color();
/** Ô trên lá số theo Chi (Nam ở trên): hàng trên Tỵ Ngọ Mùi Thân, phải Dậu Tuất, dưới (phải→trái) Hợi Tý Sửu Dần, trái Mão Thìn. */
const CELL: [number, number][] = [[2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3]];
const at = (b: number): [number, number] => [(CELL[b][0] - 1.5) * SP, (1.5 - CELL[b][1]) * SP];
const HOA_COLOR: Record<HoaId, string> = { loc: '#5fe3b0', quyen: '#ffa24d', khoa: '#7fb0ff', ky: '#ff5b6a' };
/** "Lộc", "Quyền", "Khoa", "Kỵ". */
const hoaShort = (h: HoaId): string => HOA[h].name.replace('Hóa ', '');
const KIND_LABEL = { chinh: 'Chính tinh', cat: 'Cát tinh', sat: 'Sát tinh', phu: 'Phụ tinh' } as const;
const KIND_COLOR = { chinh: '#ffe8b0', cat: '#5fe3b0', sat: '#ff7a6a', phu: '#e3bd62' } as const;
const palaceDef = (p: Palace) => PALACES.find((x) => x.id === p.id)!;
/** Chữ cho ô rất hẹp: "Liêm Trinh" → "L.Trinh" (Tử Vi giữ nguyên), Khoa → "Kh"; CSS chọn bản dài hay bản tắt. */
const fit = (full: string, short: string): string => `<span class="fn">${full}</span><span class="ab">${short}</span>`;
const starShort = (name: string): string => (name === 'Tử Vi' ? name : name.replace(/^(\S)\S* /, '$1.'));
const HOA_LETTER: Record<HoaId, string> = { loc: 'L', quyen: 'Q', khoa: 'Kh', ky: 'K' };
const hoaTag = (h?: HoaId): string => (h ? `<sup style="color:${HOA_COLOR[h]}">${fit(hoaShort(h), HOA_LETTER[h])}</sup>` : '');

/** Ô không đủ chỗ thì rút dần. Tràn ngang: viết tắt tên. Tràn dọc: sao phụ còn số lượng → ẩn sao phụ → ẩn cả hàng cuối. Chi tiết vẫn có ở bảng bên. */
const FIT_STEPS = ['count', 'notk', 'bare'] as const;
function fitTile(el: HTMLElement): void {
  el.classList.remove('short', ...FIT_STEPS);
  if ([...el.querySelectorAll<HTMLElement>('.tm b')].some((b) => b.offsetWidth > el.clientWidth - 2)) el.classList.add('short');
  const tk = el.querySelector<HTMLElement>('.tk');
  const over = () => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1 || (!!tk && tk.scrollHeight > tk.clientHeight + 2);
  for (const step of FIT_STEPS) {
    if (!over()) return;
    el.classList.add(step);
  }
}

export class Tuvi extends Chapter {
  tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(SP - 0.16, SP - 0.16, 0.3), new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.45 }), 12);
  plate: THREE.Mesh;
  lines: THREE.LineSegments;
  labels: Label[] = [];
  center: Label;
  birth: DateSel = { y: 1990, m: 5, d: 15, h: 10 };
  gender: Gender = 'nam';
  bar: DateBar;
  out = el('div');
  chart!: TuviChart;
  flow!: FlowYear;
  /** năm xem vận (năm âm lịch), mặc định năm hiện tại */
  flowYr = Math.min(2099, Math.max(1901, todayVN().y));
  showMinor = false;
  yearInput = el('input');
  sel = 0;
  hover = -1;
  zs: number[] = new Array(12).fill(0);
  /** Cỡ ô: full; c (ô vừa, chữ nhỏ); c xs (ô hẹp, sao phụ chỉ ghi số lượng); c xs xxs (rất hẹp, viết tắt). */
  size: string | null = null;
  /** Cỡ ô của lần rút gọn gần nhất; rỗng = cần đo lại. */
  fitted = '';
  openMap: Record<string, boolean> = { palace: true, flow: true, trad: true, calc: false, var: false };

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'tuvi', heading: 'Lá số Tử Vi Đẩu Số', cam: { pos: [0, -1.5, 19], target: [0, 0, 0] } });
    this.root.add(new THREE.AmbientLight(0xffffff, 0.75));
    const dl = new THREE.DirectionalLight(0xfff0d0, 1.0);
    dl.position.set(-4, -6, 12);
    this.root.add(dl, this.tiles);
    this.tiles.frustumCulled = false;
    for (let i = 0; i < 12; i++) { this.tiles.setColorAt(i, _c.set(0x222222)); const l = makeLabel('', 'tv'); this.labels.push(l); this.root.add(l); }

    this.plate = new THREE.Mesh(new THREE.BoxGeometry(2 * SP - 0.16, 2 * SP - 0.16, 0.12), new THREE.MeshStandardMaterial({ color: 0x0a0d1f, roughness: 0.8, metalness: 0.2 }));
    this.plate.position.set(0, 0, -0.08);
    this.root.add(this.plate);
    this.center = makeLabel('', 'tvcenter');
    this.center.position.set(0, 0, 0.2);
    this.root.add(this.center);

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(8 * 3), 3));
    this.lines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xf2cf7a, transparent: true, opacity: 0.85, toneMapped: false, depthTest: false }));
    this.lines.renderOrder = 5;
    this.lines.frustumCulled = false;
    this.root.add(this.lines);

    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Lá số Tử Vi Đẩu Số đặt <b>12 cung</b> lên 12 Địa chi, rồi an <b>14 chính tinh</b> và các phụ tinh theo năm, tháng, ngày, giờ sinh âm lịch. Chạm một ô để xem cung đó; <b>tam phương tứ chính</b> (cung đối và hai cung hợp) được nối bằng đường vàng.</p>
      <p class="hint">Ô ví dụ ở dưới là ngày sinh mẫu — hãy thay bằng ngày sinh của bạn. Ứng dụng tách <b>tính toán</b> (quy tắc an sao, có kiểm thử) khỏi <b>diễn giải truyền thống</b> (không phải tiên đoán).</p>`);
    this.bar = dateBar(this.birth, () => this.refresh());
    const gs = seg([{ id: 'nam', label: 'Nam' }, { id: 'nu', label: 'Nữ' }], this.gender, (id) => { this.gender = id as Gender; this.refresh(); });
    const row = el('div', 'row');
    row.append(gs.root, btn('Lấy ngày đang xem ở chương Lịch', () => { Object.assign(this.birth, this.app.date); this.bar.sync(); this.refresh(); }, 'sm'));
    this.yearInput.type = 'number'; this.yearInput.min = '1901'; this.yearInput.max = '2099';
    this.yearInput.addEventListener('change', () => this.setFlowYear(Math.floor(Number(this.yearInput.value))));
    const yrow = el('div', 'row');
    yrow.style.margin = '4px 0';
    const yw = field('Xem vận năm (âm lịch)', this.yearInput);
    yw.style.flex = '1';
    yrow.append(yw, btn('‹', () => this.setFlowYear(this.flowYr - 1), 'sm'), btn('›', () => this.setFlowYear(this.flowYr + 1), 'sm'));
    const minorChk = el('label', 'check', '<input type="checkbox"><span>Hiện sao phụ nhỏ trên ô (Hình, Riêu, Khốc, Hư, Cô, Quả…)</span>');
    minorChk.querySelector('input')!.addEventListener('change', (e) => { this.showMinor = (e.target as HTMLInputElement).checked; this.paint(); });
    p.append(this.bar.root, row, yrow, minorChk, this.out);
    void document.fonts?.ready.then(() => { this.fitted = ''; }); // phông tải xong thì bề rộng chữ đổi
    this.refresh();
  }

  private refresh(): void {
    const b = this.birth;
    this.chart = tuvi({ y: b.y, m: b.m, d: b.d, h: b.h, gender: this.gender });
    this.sel = this.chart.menhBranch;
    this.setFlowYear(this.flowYr, false);
    this.paint();
  }

  /** Đổi năm xem vận (không sớm hơn năm sinh). */
  private setFlowYear(y: number, repaint = true): void {
    const lo = this.chart.lunar.year;
    this.flowYr = Number.isFinite(y) ? Math.min(2099, Math.max(lo, y)) : lo;
    this.yearInput.min = String(lo);
    this.yearInput.value = String(this.flowYr);
    this.flow = flowYear(this.chart, this.flowYr);
    if (repaint) this.paint();
  }

  /** Vẽ lại nhãn 3D, đường tam phương và bảng thông tin. */
  private paint(): void {
    const ch = this.chart;
    ch.palaces.forEach((p, b) => {
      const l = this.labels[b];
      const [x, y] = at(b);
      l.position.set(x, y, 0.35);
      l.setHtml(this.tileHtml(p));
    });
    const c = ch.cuc, lu = ch.lunar;
    this.center.setHtml(`<span class="hz">Tử Vi Đẩu Số</span><b>${c.name}</b><span class="l">${ch.yearP.stem.name} ${ch.yearP.branch.name} · ${ch.yearYang ? 'Dương' : 'Âm'} ${ch.input.gender === 'nam' ? 'nam' : 'nữ'}</span><span class="l">Âm lịch ${lu.day}/${lu.month}${lu.leap ? ' nhuận' : ''}/${lu.year} · giờ ${BRANCHES[ch.hourBranch].name}</span>`);
    this.fitted = '';
    this.updateLines();
    this.render();
  }

  private tileHtml(p: Palace): string {
    const def = palaceDef(p);
    const star = (s: PlacedStar) => STAR.get(s.id)!;
    const main = p.stars.filter((s) => star(s).kind === 'chinh').map((s) => `<b>${fit(star(s).name, starShort(star(s).name))}${hoaTag(s.hoa)}</b>`).join('');
    const others = p.stars.filter((s) => star(s).kind !== 'chinh' && (this.showMinor || !star(s).minor));
    const minor = others.map((s) => `<i class="${star(s).kind}">${star(s).name}${hoaTag(s.hoa)}</i>`).join('')
      // ô hẹp: CSS ẩn tên sao phụ, chỉ còn số lượng (kèm Hóa nếu có, để không mất dấu)
      + (others.length ? `<span class="more">+${others.length} sao${others.map((s) => hoaTag(s.hoa)).join('')}</span>` : '');
    const f = this.flow;
    const tags = [p.isThan ? 'Thân' : '', p.tuan ? 'Tuần' : '', p.triet ? 'Triệt' : ''].filter(Boolean).map((t) => `<em>${t}</em>`).join('')
      + (p.branch === f.daiHan ? '<em class="dh" title="Đại hạn đang đi">ĐH</em>' : '') + (p.branch === f.tieuHan ? '<em class="th" title="Tiểu hạn của năm xem">TH</em>' : '') + (p.branch === f.luuThaiTue ? '<em class="fl" title="Lưu Thái Tuế">Lưu</em>' : '');
    return `<div class="th"><span class="tn${p.id === 'menh' ? ' m' : ''}">${def.name}</span><span class="tb">${STEMS[p.stem].name} ${BRANCHES[p.branch].name}</span></div>`
      + `<div class="tm">${main || '<span class="nil">vô chính diệu</span>'}</div><div class="tk">${minor}</div>`
      + `<div class="tf"><span>${p.daiHan[0]}–${p.daiHan[1]}</span><span>${p.truongSinh}</span>${tags}</div>`;
  }

  private updateLines(): void {
    const t = tamPhuong(this.sel);
    const pts = (b: number): [number, number, number] => { const [x, y] = at(b); return [x, y, 0.5]; };
    const [s, d, h1, h2] = [pts(t.self), pts(t.doi), pts(t.hoi[0]), pts(t.hoi[1])];
    const arr = this.lines.geometry.getAttribute('position') as THREE.BufferAttribute;
    [s, h1, h1, h2, h2, s, s, d].forEach((v, i) => arr.setXYZ(i, ...v));
    arr.needsUpdate = true;
  }

  private select(b: number): void {
    if (b === this.sel) return;
    this.sel = b;
    this.updateLines();
    this.render();
  }

  // ----------------- bảng thông tin -----------------
  private starRow(s: PlacedStar): string {
    const d = STAR.get(s.id)!;
    return `<tr><td><b>${d.name}</b> </td><td>${chip(KIND_LABEL[d.kind], KIND_COLOR[d.kind])}${s.hoa ? ' ' + chip(HOA[s.hoa].name, HOA_COLOR[s.hoa]) : ''}</td></tr>`;
  }

  /** Khối "Căn cứ" gập được: nguyên văn và vị trí trong sách. */
  private cites(key: string, list: readonly Cite[]): string {
    if (!list.length) return '';
    return `<details class="cite" data-k="${key}"${this.openMap[key] ? ' open' : ''}><summary>Căn cứ (${list.length})</summary>${list.map(([b, at, q]) => `<p>${quoteBody(q, b === 'toanthu')} <small>${BOOKS[b].short}, ${at}</small></p>`).join('')}</details>`;
  }

  /** Lời và căn cứ cho các sao trong cung; cặp sao sách luận chung mà cùng cung thì gộp một mục. */
  private meanings(stars: readonly PlacedStar[]): string {
    const groups = new Map<string, PlacedStar[]>();
    for (const s of stars) {
      const key = JSON.stringify(STAR_SOURCE[s.id]);
      groups.set(key, [...(groups.get(key) ?? []), s]);
    }
    return [...groups.values()].map((g) => {
      const names = g.map((s) => `<b>${STAR.get(s.id)!.name}</b>${s.hoa ? ` <span style="color:${HOA_COLOR[s.hoa]}">${HOA[s.hoa].name}</span>` : ''}`).join(', ');
      let text = STAR_INFO[g[0].id];
      if (g.length > 1) text = text.replace(/^Cặp với [^:]+: /, '').replace(/^./, (c) => c.toUpperCase());
      return `<p style="margin:10px 0 0">${names} — ${text}</p>${this.cites(`s-${g[0].id}`, STAR_SOURCE[g[0].id])}`;
    }).join('');
  }

  private books(ids: BookId[]): string {
    return `<p class="hint" style="margin:8px 0 0"><b>Sách dẫn.</b> ${ids.map((i) => `<i>${BOOKS[i].short}</i>: ${BOOKS[i].full}${BOOKS[i].url ? ` <a href="${BOOKS[i].url}" target="_blank" rel="noopener">Mở bản gốc chữ Hán</a>` : ''}`).join('<br>')}</p>`;
  }

  private acc(key: string, cls: string, title: string, pill: string, body: string): string {
    return `<details class="acc ${cls}" data-k="${key}"${this.openMap[key] ? ' open' : ''}><summary>${title}${pill}</summary><div class="acc-body">${body}</div></details>`;
  }

  private render(): void {
    const ch = this.chart, p = ch.palaces[this.sel], def = palaceDef(p), t = tamPhuong(this.sel);
    const lu = ch.lunar;
    const pName = (b: number) => palaceDef(ch.palaces[b]).name;
    const bn = (b: number) => BRANCHES[b].name;
    const thanPalace = palaceDef(ch.palaces[ch.thanBranch]).name;

    const hero = `<div class="dayhero tvhero">
      <div class="dh-date"><b>${bn(ch.menhBranch)}</b><span>Mệnh</span><small>${STEMS[ch.menhStem].name} ${bn(ch.menhBranch)}</small></div>
      <div class="dh-mid"><div class="dh-han">${ch.cuc.name}</div><div class="nm">${ch.cuc.napAm}</div><div class="sub">Thân cư ${thanPalace} (${bn(ch.thanBranch)}) · Tử Vi tại ${bn(ch.tuVi.pos)}</div></div></div>
      <dl class="kv tight"><dt>Ngày sinh</dt><dd>${fmtDate(this.birth)} ${String(this.birth.h).padStart(2, '0')}h → âm lịch ${lu.day}/${lu.month}${lu.leap ? ' nhuận' : ''}/${lu.year}</dd>
        <dt>Năm · giờ</dt><dd>${ch.yearP.stem.name} ${ch.yearP.branch.name} (${ch.yearYang ? 'dương' : 'âm'}) · giờ ${bn(ch.hourBranch)}</dd>
        <dt>Bản mệnh</dt><dd>${ch.banMenh.name}</dd>
        <dt>Mệnh chủ · Thân chủ</dt><dd>${ch.menhChu} · ${ch.thanChu}</dd>
        <dt>Âm dương</dt><dd>${ch.thuanLy ? 'thuận lý' : 'nghịch lý'} <span class="sub">(Can năm ${ch.yearYang ? 'dương' : 'âm'}, cung Mệnh ${ch.menhBranch % 2 === 0 ? 'dương' : 'âm'})</span></dd>
        <dt>Đại hạn, Trường Sinh</dt><dd>đi ${ch.thuan ? 'thuận' : 'nghịch'} (${ch.yearYang ? 'Dương' : 'Âm'} ${ch.input.gender === 'nam' ? 'nam' : 'nữ'})</dd></dl>`;

    const picker = `<div class="plist tvpick">${PALACES.map((d) => { const b = ch.palaces.find((q) => q.id === d.id)!.branch; return `<button type="button" class="btn sm${b === this.sel ? ' on' : ''}" data-b="${b}">${d.name}</button>`; }).join('')}</div>`;

    const near = (b: number) => `${pName(b)} (${bn(b)}): ${ch.palaces[b].stars.filter((s) => STAR.get(s.id)!.kind === 'chinh').map((s) => STAR.get(s.id)!.name).join(', ') || 'vô chính diệu'}`;
    const palaceBody = `<h3 style="margin:4px 0 6px;color:var(--gold)">${def.name} · ${STEMS[p.stem].name} ${bn(p.branch)}</h3>
      <table class="t"><tbody>${p.stars.map((s) => this.starRow(s)).join('') || '<tr><td>Không có sao nào</td></tr>'}</tbody></table>
      <dl class="kv tight"><dt>Đại hạn</dt><dd>${p.daiHan[0]}–${p.daiHan[1]} tuổi</dd><dt>Trường Sinh</dt><dd>${p.truongSinh}</dd><dt>Thái Tuế · Bác Sĩ</dt><dd>${p.thaiTue} · ${p.bacSi}</dd>
        ${p.tuan || p.triet || p.isThan ? `<dt>Đánh dấu</dt><dd>${[p.isThan ? 'Thân cư' : '', p.tuan ? 'Tuần' : '', p.triet ? 'Triệt' : ''].filter(Boolean).join(', ')}</dd>` : ''}
        <dt>Cung đối</dt><dd>${near(t.doi)}</dd><dt>Hai cung hợp</dt><dd>${near(t.hoi[0])}<br>${near(t.hoi[1])}</dd></dl>`;

    const f = this.flow;
    const where = (b: number) => `${pName(b)} (${bn(b)})`;
    const flowBody = `<dl class="kv tight"><dt>Năm xem</dt><dd><b>${f.pillar.stem.name} ${f.pillar.branch.name}</b> (${f.year}) · ${f.age} tuổi</dd>
      <dt>Đại hạn đang đi</dt><dd>${f.daiHan === null ? `chưa vào Đại hạn đầu (bắt đầu lúc ${ch.cuc.n} tuổi)` : `${where(f.daiHan)} · ${ch.palaces[f.daiHan].daiHan[0]}–${ch.palaces[f.daiHan].daiHan[1]} tuổi`}</dd>
      <dt>Tiểu hạn</dt><dd>${where(f.tieuHan)}</dd><dt>Lưu Thái Tuế</dt><dd>${where(f.luuThaiTue)}</dd>
      <dt>Lưu Lộc Tồn</dt><dd>${where(f.luuLocTon)}</dd><dt>Lưu Kình · Đà</dt><dd>${where(f.luuKinhDuong)} · ${where(f.luuDaLa)}</dd>
      ${(['loc', 'quyen', 'khoa', 'ky'] as HoaId[]).map((k) => `<dt style="color:${HOA_COLOR[k]}">Lưu ${hoaShort(k)}</dt><dd>${STAR.get(f.luuHoa[k].star)!.name} → ${where(f.luuHoa[k].branch)}</dd>`).join('')}</dl>
      <p class="hint" style="margin:8px 0 0">Trên ô lá số: <b>ĐH</b> = Đại hạn đang đi, <b>TH</b> = Tiểu hạn, <b>Lưu</b> = Lưu Thái Tuế. Năm xem tính theo <b>năm âm lịch</b> (Can Chi đổi ở mùng 1 Tết). Lưu Tứ hóa an trên các sao của lá số gốc.</p>`;

    const star = (s: PlacedStar) => STAR.get(s.id)!;
    const tradBody = `<p style="margin:0"><b>Cung ${def.name}.</b> ${PALACE_INFO[p.id]}</p>${this.cites(`c-${p.id}`, PALACE_SOURCE[p.id])}
      ${this.meanings(p.stars)}
      <p class="hint" style="margin:12px 0 0">Lời tiếng Việt là tóm ý, không dịch từng chữ; đã lược các câu phán về thọ yểu, tù tội, trinh tiết. Đây là quan niệm truyền thống, không phải tiên đoán; sách khác có thể nói khác.</p>
      ${this.books(['toanthu', 'tonghop'])}`;

    const calcBody = `<ol class="steps">${ch.steps.map((s) => `<li><b>${s.label}</b>: ${s.formula} → <b>${s.result}</b>${this.cites(`k-${s.label}`, STEP_SOURCE[s.label] ?? [])}</li>`).join('')}</ol>
      ${this.books(['toanthu', 'tanbien'])}
      ${ch.warnings.map((w) => `<p class="hint" style="margin:6px 0 0">⚑ ${w}</p>`).join('')}`;

    const varBody = `<ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.55">${VARIANTS.map((v) => { const i = v.indexOf(': '); return `<li style="margin-bottom:8px"><b>${v.slice(0, i)}.</b> ${v.charAt(i + 2).toUpperCase()}${v.slice(i + 3)}</li>`; }).join('')}</ul>
      <div class="sub" style="margin:10px 0 4px">Ứng dụng chưa có:</div><ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.55">${NOT_INCLUDED.map((v) => `<li>${v}</li>`).join('')}</ul>`;

    this.out.innerHTML = hero + picker
      + this.acc('palace', 'calc', 'Cung đang chọn', '<span class="pill verified">tính toán</span>', palaceBody)
      + this.acc('flow', 'calc', `Vận năm ${f.year}`, '<span class="pill verified">tính toán</span>', flowBody)
      + this.acc('trad', 'trad', 'Diễn giải truyền thống', '<span class="pill unverified">không phải khoa học</span>', tradBody)
      + this.acc('calc', 'calc', 'Các bước tính', '<span class="pill verified">có kiểm thử</span>', calcBody)
      + this.acc('var', '', 'Dị bản & phần chưa có', '', varBody);
    this.out.querySelectorAll<HTMLDetailsElement>('details.acc, details.cite').forEach((dt) => dt.addEventListener('toggle', () => { this.openMap[dt.dataset.k!] = dt.open; }));
    this.out.querySelectorAll<HTMLButtonElement>('.tvpick .btn').forEach((b) => b.addEventListener('click', () => this.select(Number(b.dataset.b))));
  }

  override query(q: URLSearchParams): void {
    const d = q.get('b');
    const pd = parseCivil(d); if (pd) Object.assign(this.birth, pd);
    const h = Number(q.get('h')); if (q.get('h') !== null && h >= 0 && h <= 23) this.birth.h = Math.floor(h);
    if (q.get('g') === 'nu' || q.get('g') === 'nam') this.gender = q.get('g') as Gender;
    this.bar.sync();
    this.refresh();
    if (q.get('y')) this.setFlowYear(Math.floor(Number(q.get('y'))));
    const sel = PALACES.findIndex((x) => x.id === q.get('p'));
    if (sel >= 0) this.select(this.chart.palaces.find((x) => x.id === PALACES[sel].id)!.branch);
    this.stage.flyTo(this.meta.cam.pos, [0, 0, 0], 0);
  }

  protected override onEnter(): void { this.bar.sync(); }

  override click(): void { if (this.hover >= 0) this.select(this.hover); }

  update(dt: number, t: number): void {
    this.age += dt;
    const ch = this.chart;
    const tp = tamPhuong(this.sel);
    const inTam = (b: number) => b === tp.doi || b === tp.hoi[0] || b === tp.hoi[1];
    for (let b = 0; b < 12; b++) {
      const sel = b === this.sel, hov = b === this.hover;
      this.zs[b] = THREE.MathUtils.damp(this.zs[b], sel ? 0.55 : hov ? 0.3 : inTam(b) ? 0.15 : 0, 9, dt);
      const [x, y] = at(b);
      _o.position.set(x, y, this.zs[b]);
      _o.rotation.set(0, 0, 0);
      _o.scale.setScalar(1);
      _o.updateMatrix();
      this.tiles.setMatrixAt(b, _o.matrix);
      const p = ch.palaces[b];
      _c.set(0x1b2244);
      if (p.id === 'menh') _c.set(0x6b5320);
      else if (p.isThan) _c.set(0x1f5a5a);
      if (inTam(b)) _c.lerp(new THREE.Color(0xd9b45a), 0.25);
      if (sel) _c.lerp(new THREE.Color(0xf2cf7a), 0.55);
      else if (hov) _c.multiplyScalar(1.5);
      this.tiles.setColorAt(b, _c);
      this.labels[b].position.z = this.zs[b] + 0.35;
      this.labels[b].element.style.opacity = sel || hov || inTam(b) ? '1' : '0.82';
    }
    this.tiles.instanceMatrix.needsUpdate = true;
    if (this.tiles.instanceColor) this.tiles.instanceColor.needsUpdate = true;
    (this.lines.material as THREE.LineBasicMaterial).opacity = 0.55 + 0.3 * Math.sin(t * 2.2);

    const tilePx = SP / this.stage.pxToUnits(1);
    const size = tilePx >= 140 ? '' : tilePx >= 92 ? 'c' : tilePx >= 76 ? 'c xs' : 'c xs xxs';
    if (size !== this.size) {
      this.size = size;
      [...this.labels, this.center].forEach((l) => { l.element.classList.toggle('c', size !== ''); l.element.classList.toggle('xs', size.includes('xs')); l.element.classList.toggle('xxs', size.includes('xxs')); });
    }
    const tw = size ? Math.max(40, Math.round(tilePx - 6)) : 0;
    if (tw) this.labels.forEach((l) => l.element.style.setProperty('--tw', `${tw}px`));
    // chỉ đo khi nhãn đã nằm trong trang (CSS2DRenderer gắn ở lần vẽ đầu)
    if (this.fitted !== `${size}${tw}` && this.labels[0].element.clientHeight) {
      this.fitted = `${size}${tw}`;
      this.labels.forEach((l) => fitTile(l.element));
    }

    let h = -1;
    if (this.stage.pointerIn) { const hit = this.stage.raycaster.intersectObject(this.tiles, false)[0]; if (hit && hit.instanceId !== undefined) h = hit.instanceId; }
    if (h !== this.hover) { this.hover = h; this.stage.setCursor(h >= 0); }
  }

  protected override onExit(): void { this.stage.setCursor(false); }
}
