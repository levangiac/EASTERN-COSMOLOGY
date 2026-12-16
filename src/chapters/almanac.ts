import * as THREE from 'three';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { makeLabel, type Label } from '../core/util';
import { almanac, type AgeLevel, type AgeVerdict, type AlmanacResult } from '../calendar/almanac';
import { ACTIVITIES, OFFICERS, PICKABLE, type Activity } from '../calendar/officers';
import { addDays, daysInMonth, jdnOf, weekdayOf, WEEKDAYS } from '../calendar/jdn';
import { BRANCHES, dayPillar, pillarHan, pillarName, yearPillar } from '../calendar/sexagenary';
import { termOnDate } from '../calendar/terms';
import { lunarOf } from '../lunar';
import { solarToLunarVN, type VnLunar } from '../calendar/lunar-vn';
import type { Found } from '../calendar/relations';
import { btn, chip, dateBar, el, field, fmtDate, fmtTime, type DateBar } from '../ui';
import { LINE_VALUE } from '../logic';

const PALETTE = [0xe3bd62, 0x9fd8ff, 0x5fe3b0, 0xc4cadc, 0xb58cff, 0xff9a4d, 0xff4d4d, 0xd9a441, 0x6dffb0, 0xc89b4a, 0x7fb0ff, 0x7c86a8];
const SP = 2.05;
const _o = new THREE.Object3D();
const _c = new THREE.Color();
type Verdict = 'nen' | 'ky' | 'neutral';
interface Cell { d: number; lunar: VnLunar; officer: number; jie: boolean; khi: boolean; act: Verdict | null; age: AgeVerdict | null }
/** Màu theo mức hợp/kỵ tuổi: dùng chung cho chữ trên ô lịch, nút ngày và chú thích. */
const AGE_COLOR: Record<AgeLevel, string> = { hop: '#5fe3b0', ky: '#ff7a6a', lan: '#f0b83c', binh: '#9a9db4' };
/** Chữ ngắn đặt lên ô lịch: "Hợp", "Xung", "Hợp/Phá"…; ngày bình thường không ghi gì. */
const ageShort = (v: AgeVerdict): string => v.level === 'binh' ? '' : [...new Set(v.tags.map((t) => t.short))].join('/');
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
  out = el('div');
  pOut = el('div');
  birthYear: number | undefined;
  activity: Activity | undefined;
  res: AlmanacResult;
  shownMonth = '';

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'almanac', heading: 'Tra lịch & trạch nhật', cam: { pos: [0, -10, 19], target: [0, -0.5, 0] } });
    this.res = almanac({ ...app.date });
    this.root.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dl = new THREE.DirectionalLight(0xfff0d0, 1.0);
    dl.position.set(-4, -6, 12);
    this.root.add(dl, this.tiles, this.marks);
    this.tiles.frustumCulled = false; this.marks.frustumCulled = false;
    for (let i = 0; i < 42; i++) { const l = makeLabel('', 'tri'); this.labels.push(l); this.root.add(l); this.tiles.setColorAt(i, _c.set(0x222222)); }
    ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach((t, c) => {
      const l = makeLabel(`<b>${t}</b>`, 'wk'); l.position.set((c - 3) * SP, 3.2 * SP, 0); this.head.push(l); this.root.add(l);
      l.element.style.color = c === 6 ? '#ff9a85' : '#9a9db4';
    });
    this.title = makeLabel('', 'big monthttl'); this.title.element.style.whiteSpace = 'nowrap'; this.title.element.style.width = 'auto'; this.title.position.set(0, 3.85 * SP, 0); this.root.add(this.title);
    this.tip = makeLabel('', 'tip'); this.tip.visible = false; this.root.add(this.tip);

    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Mỗi ô là một ngày, tô màu theo <b>Trực</b>. Số nhỏ cạnh ngày dương là <b>ngày âm lịch</b> (mùng 1 ghi kèm tháng, mùng 1 và rằm tô vàng). Ứng dụng tách rõ hai tầng: <b>tính toán lịch pháp</b> (kiểm chứng được) và <b>diễn giải truyền thống</b> (không phải kết luận khoa học).</p>`);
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
    p.append(this.bar.root, personal, this.out);
    this.refresh();
  }

  // ----------------- tính toán + hiển thị -----------------
  private refresh(): void {
    const d = this.app.date;
    this.res = almanac({ ...d, birthYear: this.birthYear, activity: this.activity });
    this.buildMonth();
    this.render();
    this.renderPersonal();
  }

  private buildMonth(): void {
    const d = this.app.date;
    const key = `${d.y}-${d.m}`;
    const first = jdnOf(d.y, d.m, 1);
    const offset = (weekdayOf(first) + 6) % 7; // Thứ hai đứng đầu tuần
    const n = daysInMonth(d.y, d.m);
    this.cells.fill(null);
    for (let k = 0; k < n; k++) {
      const c = { y: d.y, m: d.m, d: k + 1 };
      const a = almanac({ ...c, birthYear: this.birthYear, activity: this.activity });
      const t = termOnDate(c);
      this.cells[offset + k] = {
        d: k + 1, lunar: solarToLunarVN(c.y, c.m, c.d), officer: a.verified.officer.index, jie: !!t && t.def.kind === 'tiet', khi: !!t && t.def.kind === 'khi',
        act: a.traditional.activity?.verdict ?? null, age: a.traditional.birth?.verdict ?? null,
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
        l.setHtml(`<span class="dd"><b>${cell.d}</b>${this.lunarTag(cell.lunar)}</span><span class="s">${OFFICERS[cell.officer].vi}</span>${mk.length ? `<span class="mk">${mk.join(' ')}</span>` : ''}`);
      }
    });
    this.title.setHtml(`<b>Tháng ${d.m} / ${d.y}</b><span class="s">${this.lunarSpan(d.y, d.m, n)}</span>`);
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
          <p>${v.summary}</p>${v.tags.length ? `<ul>${v.tags.map((x) => `<li>${x.text}</li>`).join('')}</ul>` : ''}</div>`;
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
      const help = el('details', 'agehelp');
      help.innerHTML = `<summary>Hợp, xung, hình, hại, phá nghĩa là gì?</summary>
        <ul>
          <li><b style="color:${AGE_COLOR.hop}">Hợp</b>: Chi ngày và Chi tuổi là một cặp <i>Lục hợp</i> (Tý–Sửu, Dần–Hợi, Mão–Tuất, Thìn–Dậu, Tỵ–Thân, Ngọ–Mùi) hoặc cùng một bộ <i>Tam hợp</i> (Thân Tý Thìn, Hợi Mão Mùi, Dần Ngọ Tuất, Tỵ Dậu Sửu). Coi là ngày thuận.</li>
          <li><b style="color:${AGE_COLOR.ky}">Xung</b>: hai Chi đối nhau trên vòng 12 Chi (Tý–Ngọ, Sửu–Mùi…). Mức kỵ nặng nhất.</li>
          <li><b style="color:${AGE_COLOR.ky}">Hình</b>: hai Chi cùng bộ Tam hình (Dần Tỵ Thân, Sửu Tuất Mùi, Tý–Mão), hoặc ngày trùng Chi tuổi với các tuổi Thìn, Ngọ, Dậu, Hợi (tự hình).</li>
          <li><b style="color:${AGE_COLOR.ky}">Hại</b>: cặp Lục hại (Tý–Mùi, Sửu–Ngọ…), thường coi nhẹ hơn xung.</li>
          <li><b style="color:${AGE_COLOR.ky}">Phá</b>: cặp Lục phá (Tý–Dậu, Mão–Ngọ…), thường coi là mức kỵ nhẹ nhất.</li>
          <li><b style="color:${AGE_COLOR.lan}">Vừa hợp vừa kỵ</b>: có hai cặp vừa hợp vừa phá (Dần–Hợi, Tỵ–Thân); các sách cân nhắc khác nhau.</li>
        </ul>
        <p class="hint">Trên lịch, chữ nhỏ dưới tên Trực cho biết ngày đó hợp hay kỵ tuổi (xanh: hợp, đỏ: kỵ, vàng: vừa hợp vừa kỵ). Cách chấm này chỉ xét Chi; chưa xét Can, ngũ hành nạp âm hay thần sát. Tam hợp và Tam hình tính theo từng cặp hai Chi, là cách thông dụng nhưng có phái chỉ tính khi đủ ba Chi. Danh sách quan hệ là quy ước truyền thống, chưa đối chiếu nguyên văn cổ thư.</p>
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
      card.append(g1, g2, el('p', 'hint', 'Chỉ dựa vào <b>Trực</b> của từng ngày, chưa tính các yếu tố khác (sao, thần sát, tuổi…). Danh mục nên/kỵ là tóm lược thông dụng, chưa đối chiếu nguồn.'));
      box.append(card);
    }
    if (this.birthYear !== undefined && this.activity !== undefined) {
      const best = cells.filter((c) => c.act === 'nen' && (c.age?.level === 'hop' || c.age?.level === 'binh'));
      const card = el('div', 'pcard best');
      card.innerHTML = `<div class="ptitle">Gợi ý kết hợp</div><div class="sub">Ngày <b>nên</b> "${ACTIVITIES[this.activity].toLowerCase()}" theo Trực và <b>không kỵ</b> tuổi (ngày hợp tuổi ghi "Hợp"):</div>`;
      const g = el('div', 'plist'); best.forEach((c) => g.append(this.dayBtn(c, c.age?.level === 'hop' ? 'Hợp' : '')));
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

  private openMap: Record<string, boolean> = { calc: true, trad: true, cast: false, var: false };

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
    const chips = [
      termToday ? `<span class="chip" style="--c:#ffe2a0">⚑ ${termToday.def.vi} ${hhmm(termToday.vn)}</span>` : '',
      verdict ? `<span class="chip" style="--c:${verdict[1]}">${t.activity!.label}: ${verdict[0]}</span>` : '',
    ].join('');

    const hero = `<div class="dayhero">
      <div class="dh-date"><b>${d.d}</b><span>${v.weekday}</span><small>Th${d.m}/${d.y}</small></div>
      <div class="dh-mid"><div class="dh-han">${pillarHan(v.day)}</div><div class="nm">${pillarName(v.day)}</div><div class="sub">Âm lịch ${moonDate.day}/${moonDate.month}${moonDate.leap ? ' nhuận' : ''}/${moonDate.year}</div></div>
      <div class="dh-truc" style="--c:${octColor}"><span class="hz">${o.han}</span><b>Trực ${o.vi}</b><small>tháng ${BRANCHES[v.month_.branch].name}</small></div></div>${chips ? `<div class="chips">${chips}</div>` : ''}`;

    const pillars = `<div class="pillars compact">${([['Năm', v.year], ['Tháng', v.month], ['Ngày', v.day], ['Giờ', v.hour]] as [string, typeof v.day | null][]).filter((x) => x[1]).map(([lb, p]) =>
      `<button type="button" disabled><small>${lb}</small><span class="hz">${pillarHan(p!)}</span>${pillarName(p!)}</button>`).join('')}</div>`;

    const calc = `<dl class="kv tight">
        <dt>Tháng tiết khí</dt><dd>tháng <b>${BRANCHES[v.month_.branch].name}</b>, từ ${v.month_.jie.def.vi} ${fmtDate(v.month_.jie.vn)} ${hhmm(v.month_.jie.vn)}</dd>
        <dt>Tiết khí hôm nay</dt><dd>${termToday ? `<b>${termToday.def.vi}</b> ${termToday.def.han} lúc ${hhmm(termToday.vn)}` : 'không có'}</dd>
        <dt>Công thức Trực</dt><dd><span class="sub">${v.officer.formula}</span></dd>
        <dt>Âm lịch (VN)</dt><dd>${moonDate.day}/${moonDate.month}${moonDate.leap ? ' nhuận' : ''}/${moonDate.year} <span class="pill verified">thiên văn, UTC+7</span></dd>
        <dt>JDN</dt><dd>${v.jdn}</dd></dl>${v.warnings.map((w) => `<p class="hint" style="margin:6px 0 0">⚑ ${w}</p>`).join('')}`;

    const trad = `<p style="margin:0 0 8px">${t.officerNote}</p>
        <dl class="kv tight"><dt>Thường nên</dt><dd>${t.nen.map((x) => chip(x, '#5fe3b0')).join(' ') || '—'}</dd><dt>Thường kỵ</dt><dd>${t.ky.map((x) => chip(x, '#ff7a6a')).join(' ') || '—'}</dd></dl>
        <p class="hint" style="margin:8px 0"><span class="pill unverified">chưa đối chiếu nguồn</span> Danh mục nên/kỵ là tóm lược thông dụng; các sách khác nhau.</p>
        <div class="sub" style="margin-top:10px">Chi ngày so với Chi tháng (${BRANCHES[v.month_.branch].name})</div>${this.rel(t.dayVsMonth)}`;

    const variants = `<ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.55">
        <li>Ngày đổi lúc nửa đêm giờ Việt Nam (UTC+7); một số phái đổi từ 23h.</li>${taoTy}${baziNote}${exact}
        <li>Năm Can Chi ở đây đổi tại <b>Lập xuân</b> (Tử Bình); lịch dân gian đổi tại <b>mùng 1 Tết</b>.</li>
        <li>“Nên/kỵ” của 12 Trực khác nhau giữa Hiệp kỷ biện phương thư, Ngọc hạp chính tông và lịch Việt hiện hành — chưa so khớp từng sách.</li></ul>`;

    this.out.innerHTML = hero + pillars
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
    if (d) { const [y, m, dd] = d.split('-').map(Number); Object.assign(this.app.date, { y, m, d: dd }); this.bar.sync(); }
    if (q.get('b')) { const y = Math.floor(Number(q.get('b'))); this.birth.value = q.get('b')!; this.birthYear = y >= 1900 && y <= 2099 ? y : undefined; }
    if (q.get('a') && (PICKABLE as string[]).includes(q.get('a')!)) { this.act.value = q.get('a')!; this.activity = q.get('a') as Activity; }
    this.refresh();
    this.stage.flyTo([0, -10, 19], [0, -0.5, 0], 0);
  }

  protected override onEnter(): void { this.bar.sync(); this.refresh(); }

  override click(): void {
    if (this.hover >= 0 && this.cells[this.hover]) {
      this.app.date.d = this.cells[this.hover]!.d;
      this.bar.sync();
      this.refresh();
    }
  }

  update(dt: number, t: number): void {
    this.age += dt;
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
      if (cell) _c.set(PALETTE[cell.officer]).multiplyScalar(sel ? 1.15 : hov ? 0.9 : cell.act === 'nen' ? 0.8 : cell.act === 'ky' ? 0.2 : 0.5);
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
    }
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
        this.tip.setHtml(`<b>${c.d}/${d.m}</b> · âm lịch ${c.lunar.day}/${c.lunar.month}${c.lunar.leap ? ' nhuận' : ''} · ${pillarName(a.verified.day)} · Trực <b>${OFFICERS[c.officer].vi}</b>${c.jie || c.khi ? ' · ⚑ tiết khí' : ''}`);
        this.tip.position.set(((h % 7) - 3) * SP, (2.4 - Math.floor(h / 7)) * SP + 1.4, 1.2);
      }
    }
    this.tip.visible = h >= 0;
  }

  protected override onExit(): void { this.stage.setCursor(false); }
}
