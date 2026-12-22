import * as THREE from 'three';
import { basis } from '../cite';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { GlyphField } from '../core/glyphfield';
import { clamp, elColor, glowTube, makeLabel, type Label } from '../core/util';
import { LINE_MEANING, LINE_POS } from '../data';
import {
  OPS, applyOp, hexByNum, hexOf, isChinhVi, isTrung, lineName, tong, tyThua, ungOf, type Hex, type Lines, type OpId,
} from '../logic';
import { btn, el, miniHex, seg } from '../ui';
import { kinhOf, linePassage } from '../kinh';

const SCALE = 3.6;
const PITCH = 0.26;
const MAIN_X = -5.6;
const RES_X = 7.4;
const MOVE_COLOR = new THREE.Color(0xff6a4d);
const GOOD = new THREE.Color(0x5fe3b0);
const BAD = new THREE.Color(0xff6b6b);
const lineY = (i: number) => (i - 2.5) * PITCH * SCALE;

export class Transformations extends Chapter {
  field = new GlyphField(2, { pitch: PITCH, barH: 0.15, barD: 0.14 });
  lines: Lines = [];
  moving: number[] = [];
  op: OpId = 'bien';
  clickMode: 'mark' | 'flip' = 'mark';
  ov = { chinhvi: true, trung: true, ung: true };
  hoverLine = -1;
  hover = -1;
  leftLabels: Label[] = [];
  mainLabel: Label;
  resLabel: Label;
  opLabel: Label;
  arrow = new THREE.Group();
  arcs = new THREE.Group();
  result: Lines = [];

  head = el('div');
  resultCard = el('div', 'card');
  detail = el('div', 'card');
  relList = el('div');
  jump = el('select');
  opSeg!: ReturnType<typeof seg>;
  opHint = el('p', 'hint');

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'transformations', heading: 'Hào, vị trí & biến đổi', cam: { pos: [0, -1.5, 27] } });
    this.root.add(this.field, this.arcs, this.arrow);

    for (let i = 0; i < 6; i++) {
      const l = makeLabel('', 'line');
      l.position.set(MAIN_X - 4.9, lineY(i), 0);
      this.leftLabels.push(l);
      this.root.add(l);
    }
    this.mainLabel = makeLabel('', 'big');
    this.mainLabel.position.set(MAIN_X, -4.6, 0);
    this.resLabel = makeLabel('', 'big');
    this.resLabel.position.set(RES_X, -4.6, 0);
    this.opLabel = makeLabel('', 'big');
    this.opLabel.position.set(2.1, 1.7, 0);
    this.root.add(this.mainLabel, this.resLabel, this.opLabel);

    // mũi tên từ quẻ gốc sang quẻ kết quả
    const curve = new THREE.LineCurve3(new THREE.Vector3(-0.4, 0, 0), new THREE.Vector3(4.6, 0, 0));
    this.arrow.add(glowTube(curve, 0xe3bd62, 0.05, 2, 0.8));
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.7, 16), new THREE.MeshBasicMaterial({ color: 0xe3bd62, toneMapped: false }));
    cone.rotation.z = -Math.PI / 2;
    cone.position.set(4.7, 0, 0);
    this.arrow.add(cone);

    this.field.set(0, { pos: [MAIN_X, 0, 0], scale: SCALE, show: 1 }, true);
    this.field.set(1, { pos: [RES_X, 0, 0], scale: SCALE, show: 1 }, true);

    this.buildPanel();
    this.setLines(app.lines.slice(), app.moving.slice(), true);
  }

  // ---------------- panel ----------------
  private buildPanel(): void {
    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Quẻ không đứng yên. Nghĩa của mỗi hào tùy nó <b>là âm hay dương</b>, <b>đứng ở đâu</b> và <b>liên hệ với hào nào</b>; hào động thì quẻ này chuyển thành quẻ khác. Phép biến thì cố định, ai làm cũng ra một kết quả; diễn giải chỉ bắt đầu sau đó.</p>
      <div class="verse">剛柔相推而生變化 · 窮則變，變則通，通則久<small>Cứng mềm đẩy nhau mà sinh biến hóa; cùng thì biến, biến thì thông, thông thì bền.</small></div>${basis('change.verse')}`);
    p.append(this.head);

    p.insertAdjacentHTML('beforeend', '<h3>Bấm vào vạch của quẻ gốc</h3>');
    p.append(seg([{ id: 'mark', label: 'Đánh dấu hào động' }, { id: 'flip', label: 'Đổi dương ↔ âm' }], 'mark', (v) => { this.clickMode = v as 'mark' | 'flip'; }).root);

    p.insertAdjacentHTML('beforeend', '<h3>Quy tắc biến đổi</h3>');
    this.opSeg = seg((Object.keys(OPS) as OpId[]).map((k) => ({ id: k, label: `${OPS[k].han} ${OPS[k].label}`, title: OPS[k].hint })), this.op, (v) => this.setOp(v as OpId));
    p.append(this.opSeg.root, this.opHint, this.resultCard);
    p.insertAdjacentHTML('beforeend', basis('op.bien', 'hex.thacTong', 'hex.ho', 'op.giao'));

    p.insertAdjacentHTML('beforeend', '<h3>Lớp phủ quan hệ</h3>');
    const checks: [keyof Transformations['ov'], string][] = [['chinhvi', 'Chính vị — dương ở hào lẻ (1, 3, 5), âm ở hào chẵn (2, 4, 6)'], ['trung', 'Trung — hào 2 và hào 5, ở giữa mỗi quẻ đơn'], ['ung', 'Ứng — hào 1 với 4, 2 với 5, 3 với 6: khác loại thì hô ứng']];
    checks.forEach(([k, label]) => {
      const l = el('label', 'check');
      const i = el('input');
      i.type = 'checkbox';
      i.checked = this.ov[k];
      i.addEventListener('change', () => { this.ov[k] = i.checked; this.refresh(); });
      l.append(i, document.createTextNode(label));
      p.append(l);
    });

    p.insertAdjacentHTML('beforeend', basis('line.chinhvi', 'line.trung', 'line.ung'));

    p.insertAdjacentHTML('beforeend', '<h3>Hào đang trỏ</h3>');
    p.append(this.detail, this.relList);

    p.insertAdjacentHTML('beforeend', `<h3>Ý nghĩa vị trí</h3>`);
    const t = el('table', 't');
    t.innerHTML = '<thead><tr><th>Hào</th><th>Vị trí</th><th>Thường ứng với</th></tr></thead>';
    const tb = el('tbody');
    LINE_MEANING.forEach((m, i) => tb.append(el('tr', '', `<td>${i + 1} (${LINE_POS[i].toLowerCase()})</td><td>${m.vitri}</td><td>${m.ung}</td>`)));
    t.append(tb);
    p.append(t);
    p.insertAdjacentHTML('beforeend', basis('line.positions'));
    p.insertAdjacentHTML('beforeend', `<p class="hint">Hào dương gọi là <b>cửu</b>, hào âm gọi là <b>lục</b>. Ví dụ hào dương ở vị trí 1 là “sơ cửu”, hào âm ở vị trí 5 là “lục ngũ”.</p>${basis('line.cuuluc')}
      <h3>Tỷ và Thừa</h3>
      <p class="hint"><b>Tỷ</b>: hai hào kề nhau; khác loại thì thân, cùng loại thì xa. <b>Thừa (承)</b>: âm ở ngay dưới dương, đỡ dương, là thuận. <b>Thừa (乘)</b>: âm ở ngay trên dương, cưỡi dương, là nghịch.</p>${basis('line.tythua')}`);

    for (let k = 1; k <= 64; k++) this.jump.append(new Option(`${k}. ${hexByNum(k).fullName}`, String(k)));
    this.jump.addEventListener('change', () => { this.setLines(hexByNum(Number(this.jump.value)).lines.slice(), [], false); });
    p.insertAdjacentHTML('beforeend', '<h3>Chọn quẻ khác</h3>');
    p.append(this.jump);
  }

  private setOp(op: OpId): void {
    this.op = op;
    this.opSeg.set(op);
    this.refresh();
  }

  setLines(lines: Lines, moving: number[], instant = false): void {
    this.lines = lines.slice();
    this.moving = moving.slice();
    this.app.lines = this.lines.slice();
    this.app.moving = this.moving.slice();
    this.refresh(instant);
  }

  private colorsFor(lines: Lines, h: Hex, isMain: boolean): THREE.Color[] {
    return lines.map((v, i) => {
      if (isMain && this.moving.includes(i)) return MOVE_COLOR;
      if (isMain && this.ov.chinhvi) return isChinhVi(i, v) ? GOOD : BAD;
      return elColor(i < 3 ? h.lower.hanh : h.upper.hanh);
    });
  }

  private refresh(instant = false): void {
    const h = hexOf(this.lines);
    this.result = applyOp(this.op, this.lines, this.moving);
    const r = hexOf(this.result);
    this.jump.value = String(h.num);

    this.field.set(0, {
      lines: this.lines, colors: this.colorsFor(this.lines, h, true),
      lineBright: this.lines.map((_, i) => (this.ov.trung && isTrung(i) ? 1.45 : 1)),
    }, instant);
    this.field.set(1, { lines: this.result, colors: this.colorsFor(this.result, r, false) }, instant);

    this.mainLabel.setHtml(`<b>${h.fullName}</b><span class="s">Quẻ gốc · số ${h.num}</span>`);
    this.resLabel.setHtml(`<b>${r.fullName}</b><span class="s">${OPS[this.op].label} · số ${r.num}</span>`);
    this.opLabel.setHtml(`<span style="font-family:var(--han);font-size:28px;color:var(--gold)">${OPS[this.op].han}</span><br><b>${OPS[this.op].label}</b>`);

    // nhãn từng hào
    const ung = ungOf(this.lines);
    this.lines.forEach((v, i) => {
      const tags: string[] = [];
      if (this.moving.includes(i)) tags.push('<span style="color:#ff6a4d">● động</span>');
      if (this.ov.chinhvi) tags.push(isChinhVi(i, v) ? '<span class="good">chính vị</span>' : '<span class="bad">bất chính</span>');
      if (this.ov.trung && isTrung(i)) tags.push('<span style="color:#ffd98a">trung</span>');
      if (this.ov.ung) { const u = ung.find((x) => x.a === i || x.b === i)!; tags.push(u.co ? `<span style="color:#7fe7ff">ứng ${u.a === i ? u.b + 1 : u.a + 1}</span>` : `<span style="color:#6c7090">vô ứng</span>`); }
      this.leftLabels[i].setHtml(`<b>${lineName(i, v)}</b><span class="s">${tags.join(' · ') || LINE_MEANING[i].vitri}</span>`);
    });

    this.rebuildArcs(ung);
    this.renderHead(h);
    this.renderResult(h, r);
    this.renderRelations();
    this.renderDetail(this.hoverLine >= 0 ? this.hoverLine : -1);
  }

  private rebuildArcs(ung: { a: number; b: number; co: boolean }[]): void {
    this.arcs.children.slice().forEach((c) => { this.arcs.remove(c); (c as THREE.Mesh).geometry.dispose(); ((c as THREE.Mesh).material as THREE.Material).dispose(); });
    if (!this.ov.ung) return;
    ung.forEach((u, k) => {
      const x = MAIN_X + SCALE / 2 + 0.12;
      const bulge = 0.8 + k * 0.45;
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x, lineY(u.a), 0), new THREE.Vector3(x + bulge * 2, (lineY(u.a) + lineY(u.b)) / 2, 0), new THREE.Vector3(x, lineY(u.b), 0));
      this.arcs.add(glowTube(curve, u.co ? 0x7fe7ff : 0x5b5f80, 0.035, 40, u.co ? 0.85 : 0.5));
    });
  }

  private renderHead(h: Hex): void {
    const mv = this.moving.length
      ? `Hào động: ${this.moving.map((i) => `<b>${lineName(i, this.lines[i])}</b>`).join(', ')}`
      : 'Chưa có hào động — bấm vào một vạch để đánh dấu.';
    const partner = hexByNum(h.num % 2 ? h.num + 1 : h.num - 1);
    const kind = hexOf(tong(h.lines)).num === partner.num ? 'tổng' : 'thác';
    this.head.innerHTML = `<div class="card glow"><div class="hexhead"><span class="gl-char">${h.glyph}</span>
      <div><div class="big">${h.fullName}</div><div class="sub">Quẻ số ${h.num} · nội quái ${h.lower.sym} ${h.lower.name}, ngoại quái ${h.upper.sym} ${h.upper.name}</div></div></div>
      <p class="hint" style="margin:8px 0 0">${kinhOf(h.num).y} <span class="pill unverified">ứng dụng soạn</span></p>
      <p style="margin:10px 0 4px">${mv}</p>
      <p class="hint" style="margin:0">Cặp Văn Vương: <b>${partner.name}</b> (${kind}) — 「二二相耦，非覆即變」 (Khổng Dĩnh Đạt)</p></div>`;
  }

  private renderResult(h: Hex, r: Hex): void {
    this.opHint.textContent = OPS[this.op].hint + (this.op === 'bien' && !this.moving.length ? ' — hiện chưa có hào động nên quẻ không đổi.' : '.');
    this.resultCard.className = 'card';
    this.resultCard.innerHTML = `<div class="hexhead"><div>${miniHex(this.lines, this.moving, 'lg')}</div><span class="sub" style="font-size:18px">→</span><div>${miniHex(this.result, [], 'lg')}</div>
      <div><div class="big">${r.name}</div><div class="sub">${OPS[this.op].label} của ${h.name}</div></div></div>`;
    const row = el('div', 'row');
    row.style.marginBottom = '0';
    row.append(btn('Dùng làm quẻ gốc', () => this.setLines(this.result.slice(), [], false), 'sm primary'));
    this.resultCard.append(row);
  }

  private renderRelations(): void {
    const rows = tyThua(this.lines).map((e) => {
      const ty = e.than ? 'thân (khác loại)' : 'xa (cùng loại)';
      const th = e.thua === 'thuan' ? '<span class="good">Thừa 承: âm đỡ dương, thuận</span>' : e.thua === 'nghich' ? '<span class="bad">Thừa 乘: âm cưỡi dương, nghịch</span>' : '<span class="sub">—</span>';
      return `<tr><td>${e.a + 1}–${e.b + 1}</td><td>${ty}</td><td>${th}</td></tr>`;
    }).join('');
    this.relList.innerHTML = `<table class="t"><thead><tr><th>Hào kề</th><th>Tỷ</th><th>Thừa</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  private renderDetail(i: number): void {
    if (i < 0) {
      this.detail.innerHTML = '<span class="hint">Rê chuột lên một vạch của quẻ gốc để xem vị trí và quan hệ của nó.</span>';
      return;
    }
    const v = this.lines[i], m = LINE_MEANING[i];
    const j = (i + 3) % 6;
    const co = this.lines[i] !== this.lines[j];
    const cv = isChinhVi(i, v);
    const p = linePassage(hexOf(this.lines), i);
    this.detail.innerHTML = `<div class="big">Hào ${i + 1} — ${lineName(i, v)}</div>
      <div class="sub">${m.vitri} · ${m.ung}</div>
      <dl class="kv">
        <dt>Chính vị</dt><dd class="${cv ? 'good' : 'bad'}">${cv ? 'Đúng chỗ' : 'Chưa đúng chỗ'} — ${v ? 'dương' : 'âm'} ở hào ${i % 2 ? 'chẵn' : 'lẻ'}</dd>
        <dt>Trung</dt><dd>${isTrung(i) ? 'Có — được chỗ giữa, vẫn ổn cả khi chưa chính vị' : 'Không'}</dd>
        <dt>Ứng</dt><dd>Với hào ${j + 1}: <span class="${co ? 'good' : ''}">${co ? 'hô ứng (khác loại)' : 'vô ứng (cùng loại)'}</span></dd>
      </dl>
      <div class="kinh"><div class="verse">${p.han}</div><p>${p.viet}</p></div>`;
  }

  // ---------------- tương tác ----------------
  private lineAt(): number {
    const hit = this.stage.raycaster.intersectObject(this.field.pickers.children[0], false)[0];
    if (!hit) return -1;
    const local = this.field.worldToLocal(hit.point.clone());
    const it = this.field.items[0];
    return clamp(Math.round((local.y - it.pos.y) / (PITCH * it.scale) + 2.5), 0, 5);
  }

  override click(): void {
    if (this.hover === 1) { this.setLines(this.result.slice(), [], false); return; }
    if (this.hover !== 0 || this.hoverLine < 0) return;
    const i = this.hoverLine;
    if (this.clickMode === 'mark') {
      const m = this.moving.includes(i) ? this.moving.filter((x) => x !== i) : [...this.moving, i].sort();
      this.setLines(this.lines, m);
    } else {
      const l = this.lines.slice();
      l[i] = l[i] ? 0 : 1;
      this.setLines(l, this.moving);
    }
  }

  override query(q: URLSearchParams): void {
    const op = q.get('op') as OpId | null;
    if (q.get('n')) this.setLines(hexByNum(Number(q.get('n'))).lines.slice(), (q.get('mv') ?? '').split(',').filter(Boolean).map(Number), true);
    if (op && op in OPS) this.setOp(op);
    this.stage.flyTo([0, -1.5, 27], [0, 0, 0], 0);
  }

  protected override onEnter(): void {
    if (this.app.lines.join('') !== this.lines.join('') || this.app.moving.join() !== this.moving.join()) this.setLines(this.app.lines.slice(), this.app.moving.slice(), true);
  }

  update(dt: number, t: number): void {
    this.age += dt;
    this.field.update(dt);

    const h = this.stage.pointerIn ? this.field.pick(this.stage.raycaster) : -1;
    const li = h === 0 ? this.lineAt() : -1;
    if (h !== this.hover) { this.hover = h; this.stage.setCursor(h >= 0); }
    if (li !== this.hoverLine) {
      this.hoverLine = li;
      this.renderDetail(li);
    }
    // làm sáng vạch đang trỏ và nhấp nháy hào động
    const base = this.ov.trung ? this.lines.map((_, i) => (isTrung(i) ? 1.45 : 1)) : this.lines.map(() => 1);
    const lb = base.map((b, i) => (i === this.hoverLine ? 2.2 : this.moving.includes(i) ? 1.5 + Math.sin(t * 5) * 0.35 : b));
    this.field.set(0, { lineBright: lb });
    this.field.items[1].tbright = this.hover === 1 ? 1.6 : 1;
    this.arrow.position.x = Math.sin(t * 1.6) * 0.08;
  }

  protected override onExit(): void { this.stage.setCursor(false); }
}
