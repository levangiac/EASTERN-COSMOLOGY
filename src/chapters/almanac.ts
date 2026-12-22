import * as THREE from 'three';
import { Chapter, type App } from './chapter';
import { reducedMotion, type Stage } from '../core/stage';
import { AlmanacBackdrop, type TileState } from './almanac-backdrop';
import { moonLongitude, sunLongitude } from '../calendar/astronomy';
import { makeLabel, type Label } from '../core/util';
import { almanac, type AgeLevel, type AgeVerdict, type AlmanacResult } from '../calendar/almanac';
import { ACTIVITIES, ACTIVITY_RULES, OFFICERS, officerCites, PICKABLE, type Activity } from '../calendar/officers';
import { basis, citeBlock } from '../cite';
import { CLAIMS } from '../sources';
import { addDays, daysInMonth, jdFromUtcMs, jdnOf, todayVN, weekdayOf, WEEKDAYS, parseCivil } from '../calendar/jdn';
import { BRANCHES, dayPillar, pillarHan, pillarName, yearPillar } from '../calendar/sexagenary';
import { termOnDate, termsInYear } from '../calendar/terms';
import { lunarOf } from '../lunar';
import { hourGods, thanhLongStart, type Than } from '../calendar/hoangdao';
import { solarToLunarVN, type VnLunar } from '../calendar/lunar-vn';
import type { Found } from '../calendar/relations';
import { btn, chip, dateBar, el, field, fmtDate, fmtTime, seg, type DateBar, type Seg } from '../ui';
import { LINE_VALUE } from '../logic';

const PALETTE = [0xe3bd62, 0x9fd8ff, 0x5fe3b0, 0xc4cadc, 0xb58cff, 0xff9a4d, 0xff4d4d, 0xd9a441, 0x6dffb0, 0xc89b4a, 0x7fb0ff, 0x7c86a8];
const SP = 2.05;
const _o = new THREE.Object3D();
const _c = new THREE.Color();
type Verdict = 'nen' | 'ky' | 'neutral';
interface Cell { d: number; lunar: VnLunar; officer: number; jie: boolean; khi: boolean; term: string; today: boolean; act: Verdict | null; age: AgeVerdict | null; than: Than; xungMe: { list: boolean; chi: boolean; heavy: boolean } | null; le: string; ky: boolean }
/** Ô lịch tô màu theo tiêu chí nào: mặc định Hoàng đạo / Hắc đạo, vì đó là điều người xem lịch hỏi đầu tiên. */
type ColorBy = 'hd' | 'truc' | 'tuoi' | 'viec';
const TILE_HD = 0xe0a83a, TILE_HAC = 0x4a5378, TILE_DIM = 0x3a3d4e;
const TILE_AGE: Record<AgeLevel, number> = { hop: 0x3fbf8c, ky: 0xd9584a, lan: 0xd99a2b, binh: 0x4f5368 };
const TILE_ACT: Record<Verdict, number> = { nen: 0x3fbf8c, ky: 0xd9584a, neutral: 0x4f5368 };
const GLOW_HD = new THREE.Color(0xffb840), GLOW_OK = new THREE.Color(0x46e0a4);
// Nhìn chếch từ dưới 31°, cách 28,4: thông số tìm bằng cách chiếu thử cả cụm vòng (đường kính nhãn ≈ 25,8) cho tháng 5 và 6 hàng
// vào vùng nhìn 1,19 : 1 — vừa khung, chừa thanh chương ở dưới, ô lịch lớn nhất có thể và hàng ô không bị ép dẹt quá 0,8.
const CAM_POS: [number, number, number] = [0, -17.23, 24.34], CAM_TARGET: [number, number, number] = [0, -2.6, 0];
// Màn dọc hẹp (điện thoại): vành ngoài nhỏ tới mức không đọc được, nên ẩn vành và lại gần cho lưới ngày rộng gần hết màn.
const NARROW_ASPECT = 0.8, NARROW_MAX_W = 600; // máy tính bảng để dọc vẫn đủ chỗ cho vành
/** Góc nhìn cho màn dọc; `r` = cao / rộng. Máy càng dài thì lưới càng to (zoom) và càng hạ thấp (dy) để tránh logo. */
function narrowCam(r: number): { pos: [number, number, number]; target: [number, number, number] } {
  const zoom = THREE.MathUtils.clamp(0.6 + (2.1 - r) * 0.25, 0.6, 0.68), dy = THREE.MathUtils.clamp(3.2 * r - 3.2, 0.6, 4);
  const ty = CAM_TARGET[1] + dy;
  return { pos: [0, ty + (CAM_POS[1] - CAM_TARGET[1]) * zoom, CAM_POS[2] * zoom], target: [0, ty, 0] };
}

/** Kinh độ Mặt Trời (độ) tại một giờ VN của một ngày. */
const jdVN = (y: number, m: number, d: number, hVN: number): number => jdFromUtcMs(Date.UTC(y, m - 1, d, hVN - 7));
const lambdaAt = (y: number, m: number, d: number, hVN: number): number => sunLongitude(jdVN(y, m, d, hVN));
const hex = (n: number): string => '#' + n.toString(16).padStart(6, '0');
/** Màu theo mức hợp/kỵ tuổi: dùng chung cho chữ trên ô lịch, nút ngày và chú thích. */
const AGE_COLOR: Record<AgeLevel, string> = { hop: '#5fe3b0', ky: '#ff7a6a', lan: '#f0b83c', binh: '#9a9db4' };
/** Chữ ngắn đặt lên ô lịch: "Hợp", "Xung", "Hợp/Phá"…; ngày bình thường không ghi gì. */
const ageShort = (v: AgeVerdict): string => v.level === 'binh' ? '' : [...new Set(v.tags.map((t) => t.short))].join('/');
const HD_COLOR = '#ffd36b', HAC_COLOR = '#8a8fa8';
/** "Kim Quỹ hoàng đạo" / "Bạch Hổ hắc đạo". */
const thanLabel = (t: Than): string => `${t.vi} ${t.good ? 'hoàng đạo' : 'hắc đạo'}`;
const VERDICT = { nen: ['Nên', '#5fe3b0'], ky: ['Kỵ', '#ff7a6a'], neutral: ['Trung tính', '#9a9db4'] } as const;

export class Almanac extends Chapter {
  tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(1.75, 1.75, 0.3), new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.5 }), 42);
  marks = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.2), new THREE.MeshBasicMaterial({ color: 0xffe2a0, toneMapped: false }), 42);
  labels: Label[] = [];
  head: Label[] = [];
  title: Label;
  tip: Label;
  cells: (Cell | null)[] = new Array(42).fill(null);
  hover = -1;
  zs: number[] = new Array(42).fill(0);
  bar: DateBar;
  birth = el('input');
  act = el('select');
  /** Thẻ ngày đang chọn: đứng đầu bảng vì đó là thứ người mở lịch cần thấy ngay. */
  top = el('div');
  out = el('div');
  pOut = el('div');
  private narrow = false;
  private camKey = 0;
  birthYear: number | undefined;
  activity: Activity | undefined;
  res: AlmanacResult;
  shownMonth = '';
  colorBy: ColorBy = 'hd';
  backdrop = new AlmanacBackdrop();
  tileStates: TileState[] = Array.from({ length: 42 }, () => ({ x: 0, y: 0, z: 0, glow: null, visible: false }));
  todayIdx = -1;
  /** JDN của "hôm nay" lúc dựng lưới; để trang mở qua nửa đêm (giờ VN) thì dời ô hôm nay sang ngày mới. */
  private todayJdn = 0;
  private todayCheck = 0;
  starTarget = 1;
  sunLam = 0;
  moonLam = 0;
  /** Mật độ chữ trên ô: cỡ chữ co theo kích thước ô trên màn hình; ô nhỏ thì bớt dòng. */
  private labelK = 0;
  private labelDensity = '';
  private _pa = new THREE.Vector3();
  private _pb = new THREE.Vector3();
  colorSeg: Seg;
  legend = el('div', 'callegend');

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'almanac', heading: 'Tra lịch & trạch nhật', cam: { pos: CAM_POS, target: CAM_TARGET } });
    this.res = almanac({ ...app.date });
    this.root.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dl = new THREE.DirectionalLight(0xfff0d0, 1.0);
    dl.position.set(-4, -6, 12);
    this.root.add(dl, this.tiles, this.marks, this.backdrop.group);
    this.tiles.frustumCulled = false; this.marks.frustumCulled = false;
    for (let i = 0; i < 42; i++) { const l = makeLabel('', 'tri cal'); this.labels.push(l); this.root.add(l); this.tiles.setColorAt(i, _c.set(0x222222)); }
    ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach((t, c) => {
      const l = makeLabel(`<b>${t}</b>`, 'wk'); l.position.set((c - 3) * SP, 3.2 * SP, 0); this.head.push(l); this.root.add(l);
      l.element.style.color = c === 6 ? '#ff9a85' : '#9a9db4';
    });
    this.title = makeLabel('', 'big monthttl'); this.title.element.style.whiteSpace = 'nowrap'; this.title.element.style.width = 'auto'; this.title.position.set(0, 3.85 * SP, 0); this.root.add(this.title);
    this.tip = makeLabel('', 'tip'); this.tip.visible = false; this.root.add(this.tip);

    const p = this.panel;
    const lead = el('p', 'lead', `Tờ lịch là nơi Can Chi, tiết khí và mười hai Trực gặp nhau: mỗi ô là một ngày. Đọc theo hai tầng: trước là <b>tính toán lịch pháp</b>, kiểm lại được; sau là <b>diễn giải truyền thống</b>, không phải kết luận khoa học.`);
    this.colorSeg = seg([
      { id: 'hd', label: '✦ Hoàng đạo', title: 'Tô màu theo ngày Hoàng đạo / Hắc đạo' },
      { id: 'truc', label: 'Trực', title: 'Tô màu theo 12 Trực' },
      { id: 'tuoi', label: 'Tuổi', title: 'Tô màu theo hợp/kỵ với năm sinh' },
      { id: 'viec', label: 'Việc', title: 'Tô màu theo nên/kỵ việc định làm' },
    ], this.colorBy, (id) => { this.colorBy = id as ColorBy; this.renderLegend(); });
    const legendCard = el('div', 'card calkey');
    legendCard.append(el('div', 'ph', '<b>Đọc lịch</b> <span class="sub">— tô màu ô theo</span>'), this.colorSeg.root, this.legend);
    this.bar = dateBar(app.date, () => this.refresh());
    this.birth.type = 'number'; this.birth.placeholder = 'tuỳ chọn, vd 1990'; this.birth.min = '1900'; this.birth.max = '2099';
    this.birth.addEventListener('input', () => { const v = Math.floor(Number(this.birth.value)); this.birthYear = v >= 1900 && v <= 2099 ? v : undefined; this.refresh(); });
    this.act.append(new Option('— tuỳ chọn —', ''));
    PICKABLE.forEach((a) => this.act.append(new Option(ACTIVITIES[a], a)));
    this.act.addEventListener('change', () => { this.activity = (this.act.value || undefined) as Activity | undefined; this.refresh(); });
    const g = el('div', 'grid2 end');
    g.append(field('Năm sinh (âm lịch)', this.birth), field('Việc định làm', this.act));
    this.birth.placeholder = 'vd 1990';
    this.act.options[0].text = '— chưa chọn —';
    const personal = el('div', 'card personal');
    personal.append(el('div', 'ph', '<b>Cá nhân hoá</b> <span class="sub">— kết quả đánh dấu thẳng lên lịch</span>'), g, this.pOut);
    this.bar.root.classList.add('almanac-bar');
    this.bar.root.prepend(this.bar.root.querySelector('.row')!); // nút lùi/tới ngày nằm sát thẻ ngày
    p.append(this.top, this.bar.root, this.out, lead, legendCard, personal);
    this.refresh();
  }

  // ----------------- tính toán + hiển thị -----------------
  private refresh(): void {
    const d = this.app.date;
    this.res = almanac({ ...d, birthYear: this.birthYear, activity: this.activity });
    this.buildMonth();
    this.sunLam = lambdaAt(d.y, d.m, d.d, 12);
    this.moonLam = moonLongitude(jdVN(d.y, d.m, d.d, 12));
    this.backdrop.setSky(this.sunLam, this.moonLam);
    this.render();
    this.renderPersonal();
    this.renderLegend();
  }

  /** Đo bước lưới trên màn hình (px) rồi co cỡ chữ của nhãn ô cho vừa; ô quá nhỏ thì ẩn bớt tên thần, Trực. */
  private fitLabels(): void {
    const cam = this.stage.camera, w = this.stage.renderer.domElement.clientWidth;
    if (!w) return;
    this._pa.set(-SP / 2, 0, 0).project(cam); this._pb.set(SP / 2, 0, 0).project(cam);
    const step = Math.abs(this._pb.x - this._pa.x) * w / 2;
    const k = Math.round(THREE.MathUtils.clamp(step / 112, this.narrow ? 0.88 : 0.7, 1.12) * 50) / 50;
    const density = step < 60 ? 'tiny' : step < 76 ? 'dense' : '';
    if (k === this.labelK && density === this.labelDensity) return;
    this.labelK = k; this.labelDensity = density;
    for (const l of this.labels) {
      l.element.style.fontSize = `${(13 * k).toFixed(1)}px`;
      l.element.classList.toggle('dense', density !== '');
      l.element.classList.toggle('tiny', density === 'tiny');
    }
  }

  /** Quầng sáng sau ô: chỉ ngày "tốt" theo tiêu chí tô màu đang chọn (hoàng đạo / hợp tuổi / nên làm). */
  private glowOf(c: Cell): THREE.Color | null {
    switch (this.colorBy) {
      case 'hd': return c.than.good ? GLOW_HD : null;
      case 'tuoi': return c.age?.level === 'hop' ? GLOW_OK : null;
      case 'viec': return c.act === 'nen' ? GLOW_OK : null;
      default: return null;
    }
  }

  /** Màu ô theo tiêu chí đang chọn (chưa nhân độ sáng). */
  private tileColor(c: Cell): number {
    switch (this.colorBy) {
      case 'truc': return PALETTE[c.officer];
      case 'tuoi': return c.age ? TILE_AGE[c.age.level] : TILE_DIM;
      case 'viec': return c.act ? TILE_ACT[c.act] : TILE_DIM;
      default: return c.than.good ? TILE_HD : TILE_HAC;
    }
  }

  /** Chú giải đổi theo tiêu chí tô màu, kèm số ngày của tháng đang xem. */
  private renderLegend(): void {
    const cells = this.cells.filter((c): c is Cell => !!c), d = this.app.date;
    const sw = (color: number, label: string, n?: number, note = '') =>
      `<li><i class="sw" style="--c:${hex(color)}"></i><span><b>${label}</b>${n !== undefined ? ` <span class="n">${n} ngày</span>` : ''}${note ? `<small>${note}</small>` : ''}</span></li>`;
    let body = '';
    if (this.colorBy === 'hd') {
      const good = cells.filter((c) => c.than.good);
      const today = todayVN(), upcoming = today.y === d.y && today.m === d.m ? good.filter((c) => c.d >= today.d).slice(0, 4) : [];
      body = `<ul class="sws">${sw(TILE_HD, '✦ Hoàng đạo', good.length, 'thần tốt trực ngày: Thanh Long, Minh Đường, Kim Quỹ, Kim Đường, Ngọc Đường, Tư Mệnh')}${sw(TILE_HAC, 'Hắc đạo', cells.length - good.length, 'thần xấu trực ngày: Thiên Hình, Chu Tước, Bạch Hổ, Thiên Lao, Huyền Vũ, Câu Trần')}</ul>`
        + (upcoming.length ? `<p class="sub">Ngày hoàng đạo sắp tới: ${upcoming.map((c) => `<b>${c.d}/${d.m}</b> (${c.than.vi})`).join(', ')}</p>` : '');
    } else if (this.colorBy === 'truc') {
      body = `<ul class="sws grid">${OFFICERS.map((o, i) => sw(PALETTE[i], `${o.vi} <span class="han">${o.han}</span>`)).join('')}</ul><p class="sub">Trực là vòng 12 ngày theo Chi tháng tiết khí; mỗi Trực có danh mục việc nên/kỵ riêng (xem “Diễn giải truyền thống”).</p>`;
    } else if (this.colorBy === 'tuoi') {
      if (!this.birthYear) body = `<p class="hint">Nhập <b>năm sinh</b> ở mục Cá nhân hoá bên dưới để tô màu ngày hợp/kỵ tuổi.</p>`;
      else {
        const n = (lv: AgeLevel) => cells.filter((c) => c.age?.level === lv).length;
        body = `<ul class="sws">${sw(TILE_AGE.hop, 'Hợp tuổi', n('hop'), 'Lục hợp hoặc Tam hợp')}${sw(TILE_AGE.ky, 'Kỵ tuổi', n('ky'), 'xung, hình, hại, phá')}${sw(TILE_AGE.lan, 'Vừa hợp vừa kỵ', n('lan'))}${sw(TILE_AGE.binh, 'Bình thường', n('binh'))}</ul>`;
      }
    } else if (!this.activity) body = `<p class="hint">Chọn <b>việc định làm</b> ở mục Cá nhân hoá bên dưới để tô màu ngày nên/kỵ.</p>`;
    else {
      const n = (v: Verdict) => cells.filter((c) => c.act === v).length;
      body = `<ul class="sws">${sw(TILE_ACT.nen, `Nên ${ACTIVITIES[this.activity].toLowerCase()}`, n('nen'))}${sw(TILE_ACT.ky, 'Kỵ', n('ky'))}${sw(TILE_ACT.neutral, 'Không nói đến', n('neutral'))}</ul><p class="sub">Chỉ theo Trực của ngày.</p>`;
    }
    const lun = solarToLunarVN(d.y, d.m, d.d), el = Math.round(((this.moonLam - this.sunLam) % 360 + 360) % 360);
    const sky = `<p class="sub sky">Ngày ${d.d}/${d.m}: <b style="color:${HD_COLOR}">☉</b> Mặt Trời ở ${this.sunLam.toFixed(1)}° · <b>☾</b> trăng mùng ${lun.day}, đi trước Mặt Trời ${el}° (cung bạc trên vành).</p>`;
    this.legend.innerHTML = body + sky + `<details class="howto"><summary>Trong mỗi ô có gì?</summary><ul>
        <li><b>Số lớn</b>: ngày dương lịch; <b>số nhỏ</b> bên cạnh: ngày âm lịch (mùng 1 ghi kèm tháng, mùng 1 và rằm tô vàng).</li>
        <li><b>Dòng giữa</b>: thần trực ngày, <span style="color:${HD_COLOR}">✦ vàng</span> là hoàng đạo.</li>
        <li><b>Dòng dưới</b>: Trực của ngày; ngày có tiết khí ghi thêm tên tiết, kèm viên kim cương sáng ở góc ô.</li>
        <li>Chữ màu nhỏ cuối ô: hợp/kỵ tuổi và nên ✓ / kỵ ✕ việc định làm (khi đã nhập ở mục Cá nhân hoá).</li>
        <li>Ngày hôm nay có số khoanh vàng và khung sáng; ô đang chọn nổi cao hơn.</li>
      </ul><p class="sub" style="margin:6px 0 2px"><b>Các vòng tròn quanh lịch</b> (đồng tâm, từ trong ra):</p><ul>
        <li><b>Vòng hoàng đạo</b> 360°: thước chia mỗi 5°, 24 vạch tiết khí (vạch dài: tiết mở đầu tháng, vạch ngắn: trung khí); Tý / Đông chí ở dưới, Ngọ / Hạ chí ở trên, Mặt Trời đi theo chiều kim đồng hồ. <span style="color:${HD_COLOR}">☉ Mặt Trời</span> ở đúng kinh độ của ngày đang chọn; cung vàng là đoạn Mặt Trời đi trong tháng dương lịch này.</li>
        <li><b>☾ Mặt Trăng</b> trên cùng vòng, vẽ đúng pha. <b>Cung bạc</b> nối Mặt Trăng với Mặt Trời: Trăng đi nhanh hơn ~12,2°/ngày nên độ dài cung chính là tuổi trăng — mùng 1 hai vầng trùng nhau (sóc), rằm đối nhau (vọng). Đây là lý do ngày âm lịch đi theo Mặt Trăng, còn tháng tiết khí đi theo Mặt Trời.</li>
        <li><b>Vòng mùa – ngũ hành</b>: <span style="color:#4fe3a0">Mộc</span> Xuân, <span style="color:#ff5b3d">Hỏa</span> Hạ, <span style="color:#c4d0ee">Kim</span> Thu, <span style="color:#4c86ff">Thủy</span> Đông, mỗi mùa bắt đầu ở tiết Lập; <span style="color:#f0b83c">Thổ</span> vượng khoảng 18 ngày cuối mỗi mùa (tứ quý).${basis('wuxing.season')}</li>
        <li><b>12 Chi</b> ngoài cùng, đặt ở giữa mỗi tháng tiết khí; Chi sáng là tháng tiết khí hiện hành (dùng để tính Trực và trụ tháng).</li></ul></details>`;
  }

  private buildMonth(): void {
    const d = this.app.date;
    const key = `${d.y}-${d.m}`;
    const first = jdnOf(d.y, d.m, 1);
    const offset = (weekdayOf(first) + 6) % 7; // Thứ hai đứng đầu tuần
    const n = daysInMonth(d.y, d.m);
    this.cells.fill(null);
    const today = todayVN();
    this.todayJdn = jdnOf(today.y, today.m, today.d);
    for (let k = 0; k < n; k++) {
      const c = { y: d.y, m: d.m, d: k + 1 };
      const a = almanac({ ...c, birthYear: this.birthYear, activity: this.activity });
      const t = termOnDate(c);
      this.cells[offset + k] = {
        d: k + 1, lunar: solarToLunarVN(c.y, c.m, c.d), officer: a.verified.officer.index, jie: !!t && t.def.kind === 'tiet', khi: !!t && t.def.kind === 'khi', term: t ? t.def.vi : '',
        today: today.y === c.y && today.m === c.m && today.d === c.d,
        act: a.traditional.activity?.verdict ?? null, age: a.traditional.birth?.verdict ?? null,
        than: a.traditional.hoangDao.than, xungMe: a.traditional.birthXung,
        le: a.traditional.le.map((x) => x.short).join(' · '), ky: a.traditional.kyDays.length > 0,
      };
    }
    this.cells.forEach((cell, i) => {
      const col = i % 7, row = Math.floor(i / 7);
      const l = this.labels[i];
      l.visible = !!cell;
      l.position.set((col - 3) * SP, (2.4 - row) * SP, 0.9);
      if (cell) {
        const mk: string[] = [];
        if (cell.act === 'nen') mk.push('<i style="color:#5fe3b0">✓</i>'); else if (cell.act === 'ky') mk.push('<i style="color:#ff7a6a">✕</i>');
        if (cell.age && cell.age.level !== 'binh') mk.push(`<i style="color:${AGE_COLOR[cell.age.level]}">${ageShort(cell.age)}</i>`);
        l.setHtml(`<span class="dd"><b${cell.today ? ' class="today"' : ''}>${cell.d}</b>${this.lunarTag(cell.lunar)}</span>`
          + `<span class="th${cell.than.good ? ' good' : ''}">${cell.than.good ? '✦ ' : ''}${cell.than.vi}</span>`
          + `<span class="s">${OFFICERS[cell.officer].vi}${cell.le ? ` · <span class="le">${cell.le}</span>` : cell.term ? ` · <span class="tk">${cell.term}</span>` : ''}</span>${mk.length ? `<span class="mk">${mk.join(' ')}</span>` : ''}`);
      }
    });
    this.title.setHtml(`<b>Tháng ${d.m} / ${d.y}</b><span class="s">${this.lunarSpan(d.y, d.m, n)}</span>`);
    this.todayIdx = this.cells.findIndex((c) => c?.today);
    this.backdrop.layout(Math.ceil((offset + n) / 7));
    this.backdrop.setMonth(lambdaAt(d.y, d.m, 1, 0), lambdaAt(d.y, d.m, n, 24), termsInYear(d.y).filter((t) => t.vn.y === d.y && t.vn.m === d.m), this.res.verified.month_.branch);
    this.shownMonth = key;
  }

  /** Ngày âm cạnh ngày dương: mùng 1 ghi kèm tháng (“1/11”, nhuận thêm “N”), mùng 1 và rằm tô vàng. */
  private lunarTag(l: VnLunar): string {
    const txt = l.day === 1 ? `${l.day}/${l.month}${l.leap ? 'N' : ''}` : String(l.day);
    return `<span class="al${l.day === 1 || l.day === 15 ? ' key' : ''}">${txt}</span>`;
  }

  /** Các tháng âm lịch mà tháng dương này đi qua (có thể tới 3), vd “Âm lịch: tháng 10 – 11 Bính Ngọ”. */
  private lunarSpan(y: number, m: number, n: number): string {
    const ms: VnLunar[] = [];
    for (let d = 1; d <= n; d++) {
      const l = solarToLunarVN(y, m, d), p = ms[ms.length - 1];
      if (!p || p.month !== l.month || p.leap !== l.leap) ms.push(l);
    }
    const yr = (l: VnLunar) => pillarName(yearPillar(l.year));
    const parts = ms.map((l, i) => `${i ? '' : 'tháng '}${l.month}${l.leap ? ' nhuận' : ''}${ms[i + 1] && ms[i + 1].year !== l.year ? ` ${yr(l)}` : ''}`);
    return `Âm lịch: ${parts.join(' – ')} ${yr(ms[ms.length - 1])}`;
  }

  /** Nút chọn ngày; `tag` (vd "Xung") ghi kèm để khỏi phải bấm mới biết vì sao ngày đó được liệt kê. */
  private dayBtn(c: Cell, tag = ''): HTMLButtonElement {
    const b = btn(String(c.d), () => { this.app.date.d = c.d; this.bar.sync(); this.refresh(); }, 'sm');
    if (tag) b.insertAdjacentHTML('beforeend', ` <small style="opacity:.8">${tag}</small>`);
    b.title = `${c.d}/${this.app.date.m}${c.age && c.age.level !== 'binh' ? ' — ' + c.age.tags.map((t) => t.text).join(' ') : ''}`;
    if (c.d === this.app.date.d) b.classList.add('on');
    return b;
  }

  /** Khối "Cá nhân hoá": giải thích và liệt kê ngay dưới ô nhập, đồng thời được đánh dấu trên lịch 3D. */
  private renderPersonal(): void {
    const box = this.pOut;
    box.innerHTML = '';
    const d = this.app.date, t = this.res.traditional;
    const raw = this.birth.value.trim();
    if (raw && this.birthYear === undefined) box.append(el('p', 'hint bad', 'Năm sinh cần nằm trong khoảng 1900–2099.'));
    if (this.birthYear === undefined && this.activity === undefined) {
      box.append(el('p', 'hint', 'Nhập <b>năm sinh</b> để xem ngày nào <b>hợp tuổi</b> hay <b>kỵ tuổi</b>; chọn <b>việc định làm</b> để xem ngày nào <b>nên ✓</b> hoặc <b>kỵ ✕</b>. Kết quả ghi thẳng lên các ô lịch và liệt kê ngay dưới đây.'));
      return;
    }
    const cells = this.cells.filter((c): c is Cell => !!c);
    if (this.birthYear !== undefined && t.birth) {
      const yp = yearPillar(this.birthYear), v = t.birth.verdict, dayName = pillarName(this.res.verified.day);
      const card = el('div', 'pcard');
      card.innerHTML = `<div class="ptitle">Tuổi ${pillarName(yp)} <span class="han">${pillarHan(yp)}</span></div>
        <div class="sub">Sinh năm âm lịch ${this.birthYear} · cầm tinh <b>${t.birth.branch}</b>. Chỉ so <b>Chi của ngày</b> với <b>Chi tuổi</b> (${t.birth.branch}).</div>
        <div class="agetoday" style="--c:${AGE_COLOR[v.level]}"><div><span class="sub">Ngày đang chọn ${d.d}/${d.m} · ${dayName}</span><b>${v.label}</b></div>
          <p>${v.summary}</p>${t.birthXung?.heavy ? `<p><b style="font:inherit">Thiên khắc địa xung</b>: tuổi ${pillarName(yp)} không chỉ xung Chi mà Can cũng khắc Can ngày (${dayName}).</p>` : ''}${v.tags.length ? `<ul>${v.tags.map((x) => `<li>${x.text}</li>`).join('')}</ul>` : ''}</div>`;
      const by = (lv: AgeLevel) => cells.filter((c) => c.age?.level === lv);
      const list = (lv: AgeLevel, title: string, empty: string) => {
        const g = el('div', 'plist', `<span class="lab" style="color:${AGE_COLOR[lv]}">${title} (${by(lv).length})</span>`);
        by(lv).forEach((c) => g.append(this.dayBtn(c, ageShort(c.age!))));
        if (!by(lv).length) g.append(el('span', 'sub', empty));
        return g;
      };
      card.append(el('div', 'sub', `<b>Cả tháng ${d.m}/${d.y}</b> (bấm một ngày để xem lý do):`),
        list('hop', 'Ngày hợp tuổi', 'không có'),
        list('ky', 'Ngày kỵ tuổi, nên tránh việc lớn', 'không có'),
        list('lan', 'Ngày vừa hợp vừa kỵ', 'không có'));
      card.append(el('p', 'sub', `Các ngày còn lại (${by('binh').length} ngày) bình thường với tuổi ${t.birth.branch}: không hợp, không kỵ.`));
      const xl = cells.filter((c) => c.xungMe?.list);
      if (xl.length) {
        const g = el('div', 'plist', `<span class="lab" style="color:${AGE_COLOR.ky}">Lịch ghi “tuổi xung” với tuổi ${pillarName(yp)} (${xl.length})</span>`);
        xl.forEach((c) => g.append(this.dayBtn(c, 'xung')));
        card.append(g);
      }
      const heavy = cells.filter((c) => c.xungMe?.heavy);
      if (heavy.length) {
        const g = el('div', 'plist', `<span class="lab" style="color:${AGE_COLOR.ky}">Thiên khắc địa xung với tuổi ${pillarName(yp)} (${heavy.length})</span>`);
        heavy.forEach((c) => g.append(this.dayBtn(c, 'nặng')));
        card.append(g);
      }
      const help = el('details', 'agehelp');
      help.innerHTML = `<summary>Hợp, xung, hình, hại, phá nghĩa là gì?</summary>
        <ul>
          <li><b style="color:${AGE_COLOR.hop}">Hợp</b>: Chi ngày và Chi tuổi là một cặp <i>Lục hợp</i> (Tý–Sửu, Dần–Hợi, Mão–Tuất, Thìn–Dậu, Tỵ–Thân, Ngọ–Mùi) hoặc cùng một bộ <i>Tam hợp</i> (Thân Tý Thìn, Hợi Mão Mùi, Dần Ngọ Tuất, Tỵ Dậu Sửu). Coi là ngày thuận.</li>
          <li><b style="color:${AGE_COLOR.ky}">Xung</b>: hai Chi đối nhau trên vòng 12 Chi (Tý–Ngọ, Sửu–Mùi…). Mức kỵ nặng nhất.</li>
          <li><b style="color:${AGE_COLOR.ky}">Hình</b>: hai Chi cùng bộ Tam hình (Dần Tỵ Thân, Sửu Tuất Mùi, Tý–Mão), hoặc ngày trùng Chi tuổi với các tuổi Thìn, Ngọ, Dậu, Hợi (tự hình).</li>
          <li><b style="color:${AGE_COLOR.ky}">Hại</b>: cặp Lục hại (Tý–Mùi, Sửu–Ngọ…), thường coi nhẹ hơn xung.</li>
          <li><b style="color:${AGE_COLOR.ky}">Phá</b>: cặp Lục phá (Tý–Dậu, Mão–Ngọ…), thường coi là mức kỵ nhẹ nhất.</li>
          <li><b style="color:${AGE_COLOR.ky}">Thiên khắc địa xung</b>: Chi xung và Can cũng khắc nhau (vd ngày Giáp Tý với tuổi Canh Ngọ: Canh Kim khắc Giáp Mộc, Tý xung Ngọ). Mỗi ngày có đúng 2 tuổi như vậy trong 5 tuổi xung.</li>
          <li><b style="color:${AGE_COLOR.lan}">Vừa hợp vừa kỵ</b>: có hai cặp vừa hợp vừa phá (Dần–Hợi, Tỵ–Thân); các sách cân nhắc khác nhau.</li>
        </ul>
        <p class="hint">Trên lịch, chữ nhỏ dưới tên Trực cho biết ngày đó hợp hay kỵ tuổi (xanh: hợp, đỏ: kỵ, vàng: vừa hợp vừa kỵ). Cách chấm này chỉ xét Chi; chưa xét Can, ngũ hành nạp âm hay thần sát. Tam hợp và Tam hình tính theo từng cặp hai Chi, là cách thông dụng nhưng có phái chỉ tính khi đủ ba Chi. Mức nặng nhẹ (xung nặng nhất, phá nhẹ nhất) là cách ứng dụng xếp theo lịch thông dụng.</p>
        ${basis('rel.hop', 'rel.tamhop', 'rel.xung', 'rel.hinh', 'rel.tuhinh', 'rel.hai', 'rel.pha', 'rel.canxung')}
        <p class="hint">Năm sinh tính theo <b>năm âm lịch</b>: người sinh trước Tết (thường tháng 1–2 dương lịch) thuộc năm trước.</p>`;
      card.append(help);
      box.append(card);
    }
    if (this.activity !== undefined && t.activity) {
      const nen = cells.filter((c) => c.act === 'nen'), ky = cells.filter((c) => c.act === 'ky');
      const v = VERDICT[t.activity.verdict];
      const card = el('div', 'pcard');
      card.innerHTML = `<div class="ptitle">${t.activity.label}: hôm nay <span style="color:${v[1]}">${v[0]}</span></div>
        <div class="sub">theo Trực ${this.res.verified.officer.officer.vi} ${this.res.verified.officer.officer.han}</div>`;
      const g1 = el('div', 'plist', `<span class="lab good">✓ Ngày nên (${nen.length})</span>`); nen.forEach((c) => g1.append(this.dayBtn(c)));
      if (!nen.length) g1.append(el('span', 'sub', 'không có ngày nào theo danh mục Trực'));
      const g2 = el('div', 'plist', `<span class="lab bad">✕ Ngày kỵ (${ky.length})</span>`); ky.forEach((c) => g2.append(this.dayBtn(c)));
      card.append(g1, g2, el('p', 'hint', 'Chỉ dựa vào <b>Trực</b> của từng ngày theo 《協紀辨方書》, chưa tính sao, thần sát, tuổi…'));
      const r = ACTIVITY_RULES[this.activity];
      card.insertAdjacentHTML('beforeend', citeBlock(`viec-${this.activity}`, [['xieji11', `${r.han} 宜`, r.yi], ['xieji11', `${r.han} 忌`, r.ji]], [CLAIMS['truc.scope'].note!]));
      box.append(card);
    }
    if (this.birthYear !== undefined && this.activity !== undefined) {
      const best = cells.filter((c) => c.act === 'nen' && (c.age?.level === 'hop' || c.age?.level === 'binh'));
      const card = el('div', 'pcard best');
      card.innerHTML = `<div class="ptitle">Gợi ý kết hợp</div><div class="sub">Ngày <b>nên</b> "${ACTIVITIES[this.activity].toLowerCase()}" theo Trực và <b>không kỵ</b> tuổi (ngày hợp tuổi ghi "Hợp", ngày hoàng đạo ghi ✦):</div>`;
      const g = el('div', 'plist'); best.forEach((c) => g.append(this.dayBtn(c, [c.age?.level === 'hop' ? 'Hợp' : '', c.than.good ? '✦' : ''].filter(Boolean).join(' '))));
      if (!best.length) g.append(el('span', 'sub', 'tháng này không có ngày thỏa cả hai điều kiện'));
      card.append(g);
      box.append(card);
    }
  }

  private rel(list: Found[]): string {
    const interesting = list.filter((f) => !['sinh', 'khac', 'tyhoa'].includes(f.type.kind));
    const el_ = list.filter((f) => ['sinh', 'khac', 'tyhoa'].includes(f.type.kind));
    const lines = interesting.map((f) => `<li><b>${f.type.name}</b> ${f.type.han} — ${f.text}${f.partial ? ' <span class="pill unverified">một phần — tùy phái</span>' : ''}</li>`).join('');
    const lines2 = el_.map((f) => `<li class="hint">${f.type.name}: ${f.text}</li>`).join('');
    return `<ul style="margin:6px 0;padding-left:18px;font-size:13px;line-height:1.55">${lines || '<li class="hint">Không có hợp/xung/hình/hại/phá nào trong cơ sở dữ liệu.</li>'}${lines2}</ul>`;
  }

  private openMap: Record<string, boolean> = { hd: false, calc: false, trad: false, cast: false, var: false };

  private acc(key: string, cls: string, title: string, pill: string, body: string): string {
    return `<details class="acc ${cls}" data-k="${key}"${this.openMap[key] ? ' open' : ''}><summary>${title}${pill}</summary><div class="acc-body">${body}</div></details>`;
  }

  private render(): void {
    const r = this.res, v = r.verified, t = r.traditional, d = this.app.date;
    const moonDate = lunarOf(new Date(Date.UTC(d.y, d.m - 1, d.d, 5, 0)));
    const nextDay = addDays(d, 1);
    const termToday = v.termToday;
    const o = v.officer.officer;
    const octColor = '#' + PALETTE[o.idx].toString(16).padStart(6, '0');
    const hhmm = (x: { hh: number; mm: number }) => fmtTime(x);

    const baziNote = (() => {
      const lunarYear = moonDate.year;
      return lunarYear === v.baziYear ? '' : `<li>Năm: ngày này là ${pillarName(v.year)} theo Lập xuân (dùng ở đây) nhưng năm âm lịch (Tết) là <b>${pillarName(yearPillar(lunarYear))}</b>.</li>`;
    })();
    const taoTy = d.h === 23 ? `<li>Giờ Tý 23h: trụ giờ là ${pillarName(v.hour!)} (Can theo ngày hôm sau, nối tiếp vòng 60). Phái <b>Tý muộn</b> (夜子時, dùng ở đây) giữ trụ ngày ${pillarName(v.day)}; phái <b>đổi ngày từ 23h</b> lấy trụ ngày ${pillarName(dayPillar(nextDay.y, nextDay.m, nextDay.d))}.</li>` : '';
    const exact = termToday && termToday.def.kind === 'tiet'
      ? `<li>Ngày có tiết <b>${termToday.def.vi}</b> lúc ${hhmm(termToday.vn)}: cả ngày thuộc tháng mới (quy ước thông dụng). Tính theo thời điểm chính xác thì trước ${hhmm(termToday.vn)} vẫn là tháng cũ.</li>` : '';

    const verdict = t.activity ? VERDICT[t.activity.verdict] : null;
    const hd = t.hoangDao;
    const chips = [
      `<span class="chip" style="--c:${hd.than.good ? HD_COLOR : HAC_COLOR}">${hd.than.good ? '✦ ' : ''}${thanLabel(hd.than)}</span>`,
      termToday ? `<span class="chip" style="--c:#ffe2a0">⚑ ${termToday.def.vi} ${hhmm(termToday.vn)}</span>` : '',
      ...t.le.map((x) => `<span class="chip" style="--c:#ffd27a">🏮 ${x.name}${x.off ? ' · nghỉ' : ''}</span>`),
      `<span class="chip" style="--c:${t.tu.good ? HD_COLOR : HAC_COLOR}">Sao ${t.tu.vi} ${t.tu.good ? 'tốt' : 'xấu'}</span>`,
      ...t.kyDays.map((k) => `<span class="chip" style="--c:#ff7a6a">⚠ ${k.name}</span>`),
      verdict ? `<span class="chip" style="--c:${verdict[1]}">${t.activity!.label}: ${verdict[0]}</span>` : '',
    ].join('');

    const hero = `<div class="dayhero">
      <div class="dh-date"><b>${d.d}</b><span>${v.weekday}</span><small>Th${d.m}/${d.y}</small></div>
      <div class="dh-mid"><div class="dh-han">${pillarHan(v.day)}</div><div class="nm">${pillarName(v.day)}</div><div class="sub">Âm lịch ${moonDate.day}/${moonDate.month}${moonDate.leap ? ' nhuận' : ''}/${moonDate.year}</div></div>
      <div class="dh-truc" style="--c:${octColor}"><span class="hz">${o.han}</span><b>Trực ${o.vi}</b><small>tháng ${BRANCHES[v.month_.branch].name}</small></div></div>${chips ? `<div class="chips">${chips}</div>` : ''}`;

    const pillars = `<div class="pillars compact">${([['Năm', v.year], ['Tháng', v.month], ['Ngày', v.day], ['Giờ', v.hour]] as [string, typeof v.day | null][]).filter((x) => x[1]).map(([lb, p]) =>
      `<button type="button" disabled><small>${lb}</small><span class="hz">${pillarHan(p!)}</span>${pillarName(p!)}</button>`).join('')}</div>`;

    // Giờ Tý (23h–1h) của một ngày bắt đầu từ 23h đêm HÔM TRƯỚC; vậy 23h–24h hôm nay là giờ Tý của ngày mai,
    // thần trực lấy theo Chi ngày mai (khớp quy ước 23h của chương Tử Vi và Can giờ Tý muộn của trụ giờ).
    const nextDayP = dayPillar(nextDay.y, nextDay.m, nextDay.d);
    const nextTy = hourGods(nextDayP.branch.idx)[0];
    const selHour = d.h === 23 ? nextTy : t.hours[Math.floor((d.h + 1) / 2) % 12];
    const hourChip = (x: typeof selHour) => `<span class="hr${x.than.good ? ' good' : ''}${x === selHour ? ' sel' : ''}" title="${thanLabel(x.than)}"><b>${x.name}</b><small>${x.branch === 0 ? '23h đêm trước–1h' : x.span + 'h'}</small><i>${x.than.vi}</i></span>`;
    const pn = (ps: typeof t.xung.list) => ps.map((p) => `<b>${pillarName(p)}</b>`).join(', ');
    const leapNote = hd.leap ? ` (tháng nhuận tính như tháng ${hd.lunarMonth} thường)` : '';
    const hdBody = `<dl class="kv tight">
        <dt>Ngày</dt><dd><b style="color:${hd.than.good ? HD_COLOR : HAC_COLOR}">${thanLabel(hd.than)}</b> <span class="han">${hd.than.han}</span>${hd.than.alias ? ` <span class="sub">(còn gọi ${hd.than.alias})</span>` : ''}<br><span class="sub">tháng ${hd.lunarMonth} âm lịch${leapNote} khởi Thanh Long ở ${BRANCHES[thanhLongStart(hd.monthBranch)].name}, đếm thuận tới ngày ${v.day.branch.name} là vị thứ ${hd.index + 1}</span></dd>
        <dt>Giờ hoàng đạo</dt><dd><div class="hours">${t.hours.filter((x) => x.than.good).map(hourChip).join('')}</div></dd>
        <dt>Giờ hắc đạo</dt><dd><div class="hours dim">${t.hours.filter((x) => !x.than.good).map(hourChip).join('')}</div></dd>
        <dt>Giờ đang chọn</dt><dd>${d.h}h là giờ <b>${selHour.name}</b>${d.h === 23 ? ` <span class="sub">của ngày mai (${pillarName(nextDayP)})</span>` : ''}: <b style="color:${selHour.than.good ? HD_COLOR : HAC_COLOR}">${thanLabel(selHour.than)}</b></dd>
        <dt>23h–24h tối nay</dt><dd>đã sang giờ Tý ngày mai (${pillarName(nextDayP)}): <b style="color:${nextTy.than.good ? HD_COLOR : HAC_COLOR}">${thanLabel(nextTy.than)}</b></dd>
        <dt>Tuổi xung ngày</dt><dd><b style="color:${AGE_COLOR.ky}">${pn(t.xung.list)}</b> <span class="sub">(như lịch Việt thông dụng ghi)</span><br>
          <span class="sub">Chi ngày ${v.day.branch.name} đối xung Chi ${BRANCHES[(v.day.branch.idx + 6) % 12].name}: ${pn(t.xung.chi)}; trong đó thiên khắc địa xung: ${pn(t.xung.heavy)}</span>${t.birthXung && (t.birthXung.list || t.birthXung.chi) ? `<br><b style="color:${AGE_COLOR.ky}">⚠ Tuổi bạn ${t.birthXung.list ? 'nằm trong danh sách tuổi xung' : 'có Chi đối xung Chi ngày'}${t.birthXung.heavy ? ' (thiên khắc địa xung)' : ''}.</b>` : ''}</dd>
        <dt>Sao (28 tú)</dt><dd><b style="color:${t.tu.good ? HD_COLOR : HAC_COLOR}">${t.tu.full}</b> <span class="han">${t.tu.han}</span> · ${t.tu.good ? 'Kiết tú (tốt)' : 'Hung tú (xấu)'}</dd>
        <dt>Nạp âm ngày</dt><dd>${pillarName(v.day)}: <b>${t.napAm.name}</b></dd>
        <dt>Ngày kỵ dân gian</dt><dd>${t.kyDays.length ? t.kyDays.map((k) => `<b style="color:${AGE_COLOR.ky}">${k.name}</b> <span class="sub">${k.text}</span>`).join('<br>') : '<span class="sub">không phạm Nguyệt kỵ, Tam nương, Dương công kỵ</span>'}</dd>
        <dt>Hướng xuất hành</dt><dd>Hỷ thần <b>${t.huong.hyThan}</b> · Tài thần <b>${t.huong.taiThan}</b></dd>
        ${t.le.length ? `<dt>Ngày lễ</dt><dd>${t.le.map((x) => `<b>${x.name}</b>${x.off ? ' <span class="sub">(nghỉ lễ)</span>' : ''}`).join(' · ')}</dd>` : ''}</dd></dl>
      <p class="hint" style="margin:8px 0 0"><span class="pill unverified">quy ước truyền thống</span> Mức căn cứ của từng mục khác nhau, ghi dưới đây.</p>
      <div class="srcline"><b>Hoàng đạo, hắc đạo</b> (ngày lấy mốc là tháng, giờ lấy mốc là ngày)${basis('than.ngay')}</div>
      <div class="srcline"><b>Tuổi xung ngày</b>${basis('age.xung')}</div>
      <div class="srcline"><b>Sao 28 tú</b>${basis('tu28')}</div>
      <div class="srcline"><b>Nạp âm</b>${basis('napam')}</div>
      <div class="srcline"><b>Nguyệt kỵ, Tam nương, Dương công kỵ</b>${basis('ky.nguyet', 'ky.duongcong', 'ky.tamnuong')}</div>
      <div class="srcline"><b>Hỷ thần, Tài thần</b>${basis('hy.than', 'tai.than')}</div>
      <div class="srcline"><b>Ngày lễ</b>${basis('holiday')}</div>`;

    const calc = `<dl class="kv tight">
        <dt>Tháng tiết khí</dt><dd>tháng <b>${BRANCHES[v.month_.branch].name}</b>, từ ${v.month_.jie.def.vi} ${fmtDate(v.month_.jie.vn)} ${hhmm(v.month_.jie.vn)}</dd>
        <dt>Tiết khí hôm nay</dt><dd>${termToday ? `<b>${termToday.def.vi}</b> ${termToday.def.han} lúc ${hhmm(termToday.vn)}` : 'không có'}</dd>
        <dt>Công thức Trực</dt><dd><span class="sub">${v.officer.formula}</span></dd>
        <dt>Âm lịch (VN)</dt><dd>${moonDate.day}/${moonDate.month}${moonDate.leap ? ' nhuận' : ''}/${moonDate.year} <span class="pill verified">thiên văn, UTC+7</span></dd>
        <dt>JDN</dt><dd>${v.jdn}</dd></dl>${v.warnings.map((w) => `<p class="hint" style="margin:6px 0 0">⚑ ${w}</p>`).join('')}`;

    const trad = `<p style="margin:0 0 8px">${t.officerNote}</p>
        <dl class="kv tight"><dt>Sách ghi nên</dt><dd>${t.nen.map((x) => chip(x, '#5fe3b0')).join(' ') || '—'}${o.also ? `<div class="sub">Ngoài danh sách chọn: ${o.also.vi}.</div>` : ''}</dd><dt>Sách ghi kỵ</dt><dd>${t.ky.map((x) => chip(x, '#ff7a6a')).join(' ') || '—'}</dd></dl>
        <p class="hint" style="margin:8px 0 0">Theo 《協紀辨方書》, chỉ xét riêng Trực.</p>
        ${citeBlock(`lich-truc-${o.idx}`, officerCites(o), [CLAIMS['truc.scope'].note!])}
        <div class="sub" style="margin-top:10px">Chi ngày so với Chi tháng (${BRANCHES[v.month_.branch].name})</div>${this.rel(t.dayVsMonth)}`;

    const variants = `<ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.55">
        <li>Ngày đổi lúc nửa đêm giờ Việt Nam (UTC+7); một số phái đổi từ 23h.</li>${taoTy}${baziNote}${exact}
        <li>Năm Can Chi ở đây đổi tại <b>Lập xuân</b> (Tử Bình); lịch dân gian đổi tại <b>mùng 1 Tết</b>.</li>
        <li>Ngày hoàng đạo ở đây lấy mốc là <b>tháng âm lịch</b> như bảng lịch Việt thông dụng (tháng Giêng, tháng 7: Tý, Sửu, Thìn, Tỵ, Mùi, Tuất…). Còn 《協紀辨方書》 (Hiệp kỷ biện phương thư) lấy <b>tháng tiết khí</b> (月建). ${hd.byTerm.index === hd.index ? 'Hôm nay hai cách cho cùng kết quả.' : `<b>Hôm nay hai cách khác nhau</b>: theo tháng tiết khí (tháng ${BRANCHES[hd.byTerm.monthBranch].name}) là <b>${thanLabel(hd.byTerm.than)}</b>.`}</li>
        <li>Tuổi xung: lịch Việt thông dụng ghi các tuổi có Chi đối xung hoặc Can xung Can ngày, rồi chỉ giữ tuổi có <b>nạp âm khắc</b> nạp âm ngày (2–4 tuổi). Có nơi chỉ ghi 2 tuổi thiên khắc địa xung, có nơi ghi đủ 5 tuổi cùng Chi đối xung; cả ba đều hiện ở trên.</li>
        <li>Nhị thập bát tú: vòng 28 ngày khớp thất diệu (tú “Nhật” luôn vào Chủ nhật…), như hoàng lịch Trung Quốc và xemlicham.com. Một số trang lịch Việt lệch 4 ngày so với vòng này.</li>
        <li>Tài thần ngày Quý: có nơi ghi Chính Tây, có nơi ghi Tây Bắc. Dương công kỵ trong tháng nhuận tính như tháng chính. Chưa đưa Sát chủ, Thọ tử vì các sách ghi quy tắc khác nhau.</li>
        <li>“Nên/kỵ” của 12 Trực ở đây theo 《協紀辨方書》 (Hiệp kỷ biện phương thư); Ngọc hạp chính tông và lịch Việt hiện hành ghi khác (vd nhiều lịch coi ngày Bế hợp an táng), chưa so khớp từng sách.</li></ul>`;

    this.top.innerHTML = hero + pillars;
    this.out.innerHTML = this.acc('hd', 'trad', 'Xem ngày: hoàng đạo, sao, tuổi xung, hướng', '<span class="pill unverified">truyền thống</span>', hdBody)
      + this.acc('calc', 'calc', 'Tính toán lịch pháp', '<span class="pill verified">kiểm chứng được</span>', calc)
      + this.acc('trad', 'trad', 'Diễn giải truyền thống', '<span class="pill unverified">không phải khoa học</span>', trad)
      + this.acc('cast', '', 'Gieo quẻ cho ngày này', '', '<div id="castbox"></div>')
      + this.acc('var', '', 'Dị bản giữa các phái', '', variants);
    this.out.querySelectorAll<HTMLDetailsElement>('details.acc').forEach((dt) => dt.addEventListener('toggle', () => { this.openMap[dt.dataset.k!] = dt.open; }));
    this.renderCast();
  }

  /** Gieo quẻ thuần bằng 3 đồng xu: kết quả ngẫu nhiên, KHÔNG tính từ ngày giờ; ngày chỉ được ghi vào câu hỏi. */
  private renderCast(): void {
    const box = this.out.querySelector('#castbox');
    if (!box) return;
    box.innerHTML = `<p style="margin:0 0 6px">Gieo thuần bằng <b>3 đồng xu</b>: mặt ngửa tính <b>3</b>, mặt sấp tính <b>2</b>; tung 6 lần, lần đầu là hào 1 (dưới cùng). Tổng ba đồng cho loại hào:</p>
      <table class="t"><thead><tr><th>Tổng</th><th>Tên</th><th>Vẽ</th><th>Động?</th></tr></thead><tbody>${[6, 7, 8, 9].map((v) => `<tr><td><b>${v}</b></td><td>${LINE_VALUE[v].name}</td><td style="white-space:nowrap">${LINE_VALUE[v].draw}</td><td>${LINE_VALUE[v].moving ? 'có — đổi chiều ở quẻ biến' : 'không'}</td></tr>`).join('')}</tbody></table>
      <p class="hint" style="margin:4px 0">Kết quả hoàn toàn ngẫu nhiên, không suy từ ngày giờ; ngày ${fmtDate(this.app.date)} chỉ được ghi vào ô câu hỏi để bạn xem lại trong nhật ký.</p>`;
    const row = el('div', 'row');
    row.append(btn('Gieo 3 đồng xu →', () => { this.app.castRequest = true; this.app.goto('divination'); }, 'primary'));
    box.append(row);
  }

  override query(q: URLSearchParams): void {
    const d = q.get('d');
    const pd = parseCivil(d); if (pd) { Object.assign(this.app.date, pd); this.bar.sync(); }
    if (q.get('b')) { const y = Math.floor(Number(q.get('b'))); this.birth.value = q.get('b')!; this.birthYear = y >= 1900 && y <= 2099 ? y : undefined; }
    if (q.get('a') && (PICKABLE as string[]).includes(q.get('a')!)) { this.act.value = q.get('a')!; this.activity = q.get('a') as Activity; }
    this.refresh();
    this.stage.flyTo(this.meta.cam.pos, this.meta.cam.target, 0);
  }

  /** Vào chương: nền sao dịu xuống để lưới lịch nổi lên; ra khỏi chương thì trả lại độ sáng. */
  protected override onEnter(): void {
    this.starTarget = 0.45; this.bar.sync(); this.refresh();
    if (this.fitScreen()) this.stage.flyTo(this.meta.cam.pos, this.meta.cam.target, 1.6);
  }

  /** Chọn góc nhìn theo hình dạng màn hình; trả về true nếu vừa đổi (kể cả khi xoay máy giữa chừng). */
  private fitScreen(): boolean {
    const { clientWidth: w, clientHeight: h } = this.stage.host;
    if (!w || !h) return false;
    const narrow = w < NARROW_MAX_W && w / h < NARROW_ASPECT, key = narrow ? Math.round((h / w) * 10) : 0;
    if (key === this.camKey) return false;
    this.camKey = key; this.narrow = narrow;
    this.meta.cam = narrow ? narrowCam(h / w) : { pos: CAM_POS, target: CAM_TARGET };
    this.backdrop.showRing(!narrow);
    this.labelK = 0; // cỡ chữ trên ô phải đo lại
    return true;
  }

  override click(): void {
    if (this.hover >= 0 && this.cells[this.hover]) {
      this.app.date.d = this.cells[this.hover]!.d;
      this.bar.sync();
      this.refresh();
    }
  }

  update(dt: number, t: number): void {
    this.age += dt;
    if ((this.todayCheck += dt) > 20) {
      this.todayCheck = 0;
      const now = todayVN();
      if (jdnOf(now.y, now.m, now.d) !== this.todayJdn) this.refresh();
    }
    if (this.fitScreen()) this.stage.flyTo(this.meta.cam.pos, this.meta.cam.target, 0.6);
    const d = this.app.date;
    const selIdx = this.cells.findIndex((c) => c && c.d === d.d);
    for (let i = 0; i < 42; i++) {
      const cell = this.cells[i];
      const col = i % 7, row = Math.floor(i / 7);
      const sel = i === selIdx, hov = i === this.hover;
      _o.rotation.set(0, 0, 0);
      this.zs[i] = THREE.MathUtils.damp(this.zs[i], sel ? 0.7 : hov ? 0.35 : 0, 9, dt);
      _o.position.set((col - 3) * SP, (2.4 - row) * SP, this.zs[i]);
      _o.scale.setScalar(cell ? 1 : 0.0001);
      _o.updateMatrix();
      this.tiles.setMatrixAt(i, _o.matrix);
      if (cell) _c.set(this.tileColor(cell)).multiplyScalar(sel ? 1.1 : hov ? 0.85 : 0.6);
      else _c.set(0x000000);
      this.tiles.setColorAt(i, _c);
      // dấu tiết khí
      _o.position.set((col - 3) * SP + 0.65, (2.4 - row) * SP + 0.65, this.zs[i] + 0.35);
      _o.scale.setScalar(cell && (cell.jie || cell.khi) ? (cell.jie ? 1.5 : 0.9) : 0.0001);
      _o.rotation.y = t;
      _o.updateMatrix();
      this.marks.setMatrixAt(i, _o.matrix);
      const l = this.labels[i];
      l.position.z = this.zs[i] + 0.9;
      l.element.style.opacity = sel ? '1' : '0.85';
      l.element.style.color = sel ? '#fff' : '';
      const st = this.tileStates[i];
      st.x = (col - 3) * SP; st.y = (2.4 - row) * SP; st.z = this.zs[i]; st.visible = !!cell; st.glow = cell ? this.glowOf(cell) : null;
    }
    this.fitLabels();
    const calm = reducedMotion();
    this.backdrop.update(dt, t, this.tileStates, this.todayIdx, calm);
    const sb = this.stage.stars.material.uniforms.uBright;
    sb.value = calm ? this.starTarget : THREE.MathUtils.damp(sb.value, this.starTarget, 3, dt);
    this.tiles.instanceMatrix.needsUpdate = true;
    if (this.tiles.instanceColor) this.tiles.instanceColor.needsUpdate = true;
    this.marks.instanceMatrix.needsUpdate = true;

    let h = -1;
    if (this.stage.pointerIn) { const hit = this.stage.raycaster.intersectObject(this.tiles, false)[0]; if (hit && hit.instanceId !== undefined && this.cells[hit.instanceId]) h = hit.instanceId; }
    if (h !== this.hover) {
      this.hover = h;
      this.stage.setCursor(h >= 0);
      if (h >= 0) {
        const c = this.cells[h]!;
        const a = almanac({ y: d.y, m: d.m, d: c.d });
        this.tip.setHtml(`<b>${c.d}/${d.m}</b> · âm lịch ${c.lunar.day}/${c.lunar.month}${c.lunar.leap ? ' nhuận' : ''} · ${pillarName(a.verified.day)} · Trực <b>${OFFICERS[c.officer].vi}</b> · ${c.than.good ? '✦ ' : ''}${thanLabel(c.than)}${c.jie || c.khi ? ' · ⚑ tiết khí' : ''} · sao ${a.traditional.tu.vi}${a.traditional.le.length ? ` · 🏮 ${a.traditional.le.map((x) => x.name).join(', ')}` : ''}${a.traditional.kyDays.length ? ` · ⚠ ${a.traditional.kyDays.map((k) => k.name).join(', ')}` : ''}`);
        this.tip.position.set(((h % 7) - 3) * SP, (2.4 - Math.floor(h / 7)) * SP + 1.4, 1.2);
      }
    }
    this.tip.visible = h >= 0;
  }

  protected override onExit(): void { this.stage.setCursor(false); this.starTarget = 1; this.stage.stars.material.uniforms.uBright.value = 1; }
}
