import * as THREE from 'three';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { glowSprite, makeLabel, type Label } from '../core/util';
import { almanac, type AlmanacResult } from '../calendar/almanac';
import { ACTIVITIES, OFFICERS, officerCites } from '../calendar/officers';
import { basis, citeBlock } from '../cite';
import { CLAIMS } from '../sources';
import { addDays, jdnOf, WEEKDAYS, weekdayOf, parseCivil } from '../calendar/jdn';
import { BRANCHES, pillarName } from '../calendar/sexagenary';
import { monthOfDate, termOnDate } from '../calendar/terms';
import { btn, chip, dateBar, el, fmtDate, fmtTime, type DateBar } from '../ui';

const R = 9.4, R_IN = 5.2;
const TAU = Math.PI * 2;
const PALETTE = [0xe3bd62, 0x9fd8ff, 0x5fe3b0, 0xc4cadc, 0xb58cff, 0xff9a4d, 0xff4d4d, 0xd9a441, 0x6dffb0, 0xc89b4a, 0x7fb0ff, 0x7c86a8];
const HEIGHTS = [4.4, 3.2, 4.0, 2.8, 3.8, 3.6, 2.2, 3.0, 5.0, 3.4, 4.6, 2.6];

const ang = (i: number, off = 0): number => (i * TAU) / 12 - off;
const at = (a: number, r: number, y = 0): THREE.Vector3 => new THREE.Vector3(Math.sin(a) * r, y, -Math.cos(a) * r);

function ornament(i: number, color: THREE.Color): THREE.Object3D {
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.7, emissive: color, emissiveIntensity: 0.15 });
  const g = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, y = 0) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; g.add(m); return m; };
  switch (i) {
    case 0: add(new THREE.ConeGeometry(0.6, 1.5, 4), 0.75); break;                       // Kiến: mũi nhọn dựng lên
    case 1: add(new THREE.OctahedronGeometry(0.7), 0.7).scale.y = 1.3; break;            // Trừ: khối cắt gọt
    case 2: add(new THREE.SphereGeometry(0.75, 20, 14), 0.75); break;                    // Mãn: đầy tròn
    case 3: add(new THREE.BoxGeometry(1.5, 0.2, 1.5), 0.1); break;                       // Bình: tấm phẳng
    case 4: add(new THREE.DodecahedronGeometry(0.7), 0.7); break;                        // Định: vững chãi
    case 5: { const t = add(new THREE.TorusGeometry(0.55, 0.16, 10, 28), 0.8); t.rotation.x = Math.PI / 2; break; } // Chấp: vòng nắm giữ
    case 6: { const a = add(new THREE.ConeGeometry(0.45, 1.1, 5), 0.5); a.rotation.z = 0.5; const b = add(new THREE.ConeGeometry(0.35, 0.8, 5), 0.8); b.rotation.z = -0.6; b.position.x = 0.5; break; } // Phá: vỡ nghiêng
    case 7: add(new THREE.TetrahedronGeometry(0.8), 0.7); break;                         // Nguy: nhọn chênh vênh
    case 8: add(new THREE.IcosahedronGeometry(0.75, 0), 0.8); break;                     // Thành: hoàn chỉnh
    case 9: add(new THREE.CylinderGeometry(0.7, 0.45, 0.5, 18), 0.25); break;            // Thu: chén thu về
    case 10: { const t = add(new THREE.TorusGeometry(0.7, 0.14, 10, 24, Math.PI), 0.1); t.rotation.z = 0; break; } // Khai: vòm mở
    default: { add(new THREE.BoxGeometry(1.2, 0.5, 1.2), 0.25); }                         // Bế: nắp đậy
  }
  return g;
}

export class Officers extends Chapter {
  pillars: { group: THREE.Group; shaft: THREE.Mesh; mats: THREE.MeshStandardMaterial[]; label: Label; baseY: number }[] = [];
  branchNodes: { mesh: THREE.Mesh; label: Label }[] = [];
  beam: THREE.Mesh;
  halo: THREE.Sprite;
  pointer: THREE.Line;
  light = new THREE.PointLight(0xffe2a0, 0, 16, 1.6);
  offset = 0; // quay vòng Chi để Chi tháng nằm dưới "Kiến"
  cur: AlmanacResult;
  sel = 0;
  hover = -1;
  tip: Label;
  center: Label;
  bar: DateBar;
  calc = el('div');
  detail = el('div');
  strip = el('div');
  grid = el('div', 'row');

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'officers', heading: 'Thập nhị Kiến Trừ', cam: { pos: [0, 26, 19], target: [0, 0.5, 0] } });
    this.cur = almanac({ ...app.date });
    this.root.add(new THREE.AmbientLight(0xffffff, 0.55));
    const dir = new THREE.DirectionalLight(0xfff0d0, 1.1);
    dir.position.set(-6, 14, 8);
    this.root.add(dir, this.light);

    // sàn
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(R + 2.4, R + 2.8, 0.3, 96), new THREE.MeshStandardMaterial({ color: 0x0b0e1d, roughness: 0.6, metalness: 0.4 }));
    floor.position.y = -0.2;
    this.root.add(floor);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.05, 8, 128), new THREE.MeshBasicMaterial({ color: 0xe3bd62, transparent: true, opacity: 0.45, toneMapped: false }));
    ring.rotation.x = Math.PI / 2;
    const ring2 = ring.clone(); ring2.scale.setScalar(R_IN / R);
    this.root.add(ring, ring2);

    // 12 trụ
    OFFICERS.forEach((o) => {
      const color = new THREE.Color(PALETTE[o.idx]);
      const group = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.3, 0.35, 28), new THREE.MeshStandardMaterial({ color: 0x1b2038, roughness: 0.5, metalness: 0.5 }));
      base.position.y = 0.15;
      const mats: THREE.MeshStandardMaterial[] = [];
      const shaftMat = new THREE.MeshStandardMaterial({ color: color.clone().multiplyScalar(0.55), roughness: 0.4, metalness: 0.6, emissive: color, emissiveIntensity: 0.06 });
      mats.push(shaftMat);
      const H = HEIGHTS[o.idx];
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.78, H, o.idx === 6 ? 5 : 24, 1), shaftMat);
      shaft.position.y = H / 2 + 0.3;
      shaft.userData.officer = o.idx;
      const orn = ornament(o.idx, color);
      orn.position.y = H + 0.3;
      orn.traverse((m) => { const mm = (m as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (mm && !mats.includes(mm)) mats.push(mm); });
      if (o.idx === 6) { shaft.rotation.z = 0.12; orn.rotation.z = 0.12; }
      group.add(base, shaft, orn);
      const p = at(ang(o.idx), R);
      group.position.copy(p);
      this.root.add(group);
      const label = makeLabel(`<span class="hz">${o.han}</span><b>${o.vi}</b>`, 'tri');
      label.position.set(p.x, H + 2.4, p.z);
      this.root.add(label);
      this.pillars.push({ group, shaft, mats, label, baseY: 0 });
    });

    // vòng Chi bên trong
    BRANCHES.forEach((b) => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(b.yang ? 0xe3bd62 : 0x9fb0ff), toneMapped: false }));
      const label = makeLabel(`<b>${b.name}</b>`, 'tri');
      this.root.add(mesh, label);
      this.branchNodes.push({ mesh, label });
    });
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 1.0, 6, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    this.halo = glowSprite(0xffe2a0, 5, 0.9);
    this.pointer = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0xff6a4d, toneMapped: false }));
    this.root.add(this.beam, this.halo, this.pointer);
    this.tip = makeLabel('', 'tip'); this.tip.visible = false;
    this.center = makeLabel('', 'big');
    this.center.position.set(0, 0.6, 0);
    this.root.add(this.tip, this.center);

    // panel
    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Từ Chi của ngày và Chi của tháng, người xưa lập ra vòng <b>mười hai Trực</b>. Trực của một ngày là khoảng cách từ <b>Chi của tháng tiết khí</b> đến <b>Chi của ngày</b>, không phụ thuộc số tháng âm lịch.</p>
      <div class="verse" style="font-size:14px">officerIndex = (dayBranchIndex − monthBranchIndex + 12) mod 12<small>Chi tháng lấy theo tiết khí (nguyệt kiến), không phải tháng âm lịch.</small></div>${basis('truc.rule')}`);
    this.bar = dateBar(app.date, () => this.refresh(), false);
    p.append(this.bar.root, this.calc, el('h3', '', 'Trực đang xem'), this.detail, el('h3', '', 'Các ngày quanh đây'), this.strip, el('h3', '', 'Mười hai Trực'), this.grid);
    OFFICERS.forEach((o) => this.grid.append(btn(`${o.han} ${o.vi}`, () => { this.sel = o.idx; this.renderDetail(); }, 'sm')));
    this.refresh();
  }

  private refresh(): void {
    this.cur = almanac({ ...this.app.date });
    this.sel = this.cur.verified.officer.index;
    this.renderCalc();
    this.renderDetail();
    this.renderStrip();
  }

  private renderCalc(): void {
    const v = this.cur.verified, o = v.officer, d = this.app.date;
    const jie = v.month_.jie, nxt = v.month_.next;
    this.calc.innerHTML = `<div class="card glow"><div class="sub">Các bước tính</div><ol class="steps">
      <li><b>Chi của ngày</b>: ${fmtDate(d)} (${WEEKDAYS[weekdayOf(v.jdn)]}) → Can Chi ngày <b>${pillarName(v.day)}</b> → chỉ số Chi = <b>${o.dayBranch}</b> (${BRANCHES[o.dayBranch].name}).</li>
      <li><b>Chi của tháng theo tiết khí</b>: tiết đang hiệu lực là <i>${jie.def.vi}</i> (${jie.def.han}), ${fmtDate(jie.vn)} ${fmtTime(jie.vn)} → tháng <b>${BRANCHES[o.monthBranch].name}</b> (chỉ số <b>${o.monthBranch}</b>). Tiết kế tiếp: ${nxt.def.vi} ngày ${fmtDate(nxt.vn)}.</li>
      <li><b>Công thức</b>: ${o.formula} → <b>Trực ${o.officer.vi}</b> ${o.officer.han}.</li></ol>
      ${v.warnings.map((w) => `<p class="hint" style="margin:6px 0 0">⚑ ${w}</p>`).join('')}</div>`;
  }

  private renderDetail(): void {
    const o = OFFICERS[this.sel];
    const same = this.sel === this.cur.verified.officer.index;
    const list = (arr: string[], color: string) => arr.length ? arr.map((x) => chip(x, color)).join(' ') : '<span class="sub">—</span>';
    // tìm ngày có Trực này gần nhất trong tháng tiết khí hiện tại
    let nextDay = '';
    if (!same) {
      for (let k = 1; k <= 31; k++) {
        const c = addDays(this.app.date, k);
        if (almanac(c).verified.officer.index === o.idx) { nextDay = `Ngày ${o.vi} gần nhất sau ngày đang chọn: ${fmtDate(c)}`; break; }
      }
    }
    this.detail.innerHTML = `<div class="card"><div class="hexhead"><span class="gl-char" style="font-family:var(--han);font-size:44px">${o.han}</span>
      <div><div class="big">Trực ${o.vi}</div><div class="sub">thứ ${o.idx + 1}/12${same ? ' · <b class="good">đúng ngày đang chọn</b>' : ''}</div></div></div>
      <p style="margin:8px 0">${o.summary}</p>
      <dl class="kv"><dt>Sách ghi nên</dt><dd>${list(o.nen.map((a) => ACTIVITIES[a]), '#5fe3b0')}${o.also ? `<div class="sub">Ngoài danh sách chọn: ${o.also.vi}.</div>` : ''}</dd><dt>Sách ghi kỵ</dt><dd>${list(o.ky.map((a) => ACTIVITIES[a]), '#ff7a6a')}</dd></dl>
      <p class="hint" style="margin:8px 0 0">Theo 《協紀辨方書》, chỉ xét riêng Trực. Sách còn xét nhiều thần sát khác.</p>
      ${citeBlock(`truc-${o.idx}`, officerCites(o), [CLAIMS['truc.scope'].note!])}
      ${nextDay ? `<p class="hint" style="margin:6px 0 0">${nextDay}</p>` : ''}</div>`;
  }

  private renderStrip(): void {
    this.strip.innerHTML = '';
    const wrap = el('div', 'row');
    wrap.style.gap = '5px';
    for (let k = -3; k <= 12; k++) {
      const c = addDays(this.app.date, k);
      const a = almanac(c);
      const t = termOnDate(c);
      const b = btn(`${String(c.d).padStart(2, '0')}/${String(c.m).padStart(2, '0')} · ${a.verified.officer.officer.vi}${t && t.def.kind === 'tiet' ? ' ⚑' : ''}`, () => { Object.assign(this.app.date, { y: c.y, m: c.m, d: c.d }); this.bar.sync(); this.refresh(); }, `sm${k === 0 ? ' primary' : ''}`);
      b.title = t ? `${t.def.vi} ${fmtTime(t.vn)}` : pillarName(a.verified.day);
      wrap.append(b);
    }
    this.strip.append(wrap, el('p', 'hint', '⚑ = ngày đổi tháng tiết khí: Trực lặp lại Trực của hôm trước (“trùng trực”) vì Chi tháng nhích một bước.'));
  }

  override query(q: URLSearchParams): void {
    const d = q.get('d');
    const pd = parseCivil(d); if (pd) { Object.assign(this.app.date, pd); this.bar.sync(); this.refresh(); this.offset = this.cur.verified.officer.monthBranch * (TAU / 12); }
    if (q.get('o')) { this.sel = Number(q.get('o')); this.renderDetail(); }
    this.stage.flyTo([0, 26, 19], [0, 0.5, 0], 0);
  }

  protected override onEnter(): void { this.bar.sync(); this.refresh(); }

  override click(): void {
    if (this.hover >= 0) { this.sel = this.hover; this.renderDetail(); }
  }

  update(dt: number, t: number): void {
    this.age += dt;
    const o = this.cur.verified.officer;
    // vòng Chi quay theo đường ngắn nhất tới Chi tháng
    const target = o.monthBranch * (TAU / 12);
    let d = target - this.offset;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.offset += d * (1 - Math.exp(-4 * dt));
    BRANCHES.forEach((b, j) => {
      const a = ang(j, this.offset);
      const p = at(a, R_IN, 0.5);
      const n = this.branchNodes[j];
      const isDay = j === o.dayBranch, isMonth = j === o.monthBranch;
      n.mesh.position.copy(p);
      n.mesh.scale.setScalar(THREE.MathUtils.damp(n.mesh.scale.x, isDay ? 1.9 : isMonth ? 1.45 : 1, 8, dt));
      (n.mesh.material as THREE.MeshBasicMaterial).color.set(isDay ? 0xffffff : isMonth ? 0xff6a4d : b.yang ? 0xe3bd62 : 0x9fb0ff);
      n.label.position.set(p.x * 0.8, 0.3, p.z * 0.8);
      n.label.element.style.opacity = isDay || isMonth ? '1' : '0.55';
    });

    // trụ hiện tại sáng, các trụ khác mờ
    this.pillars.forEach((pl, i) => {
      const isCur = i === o.index, isSel = i === this.sel, isH = i === this.hover;
      pl.mats.forEach((m) => { m.emissiveIntensity = THREE.MathUtils.damp(m.emissiveIntensity, isCur ? 1.1 : isSel ? 0.55 : isH ? 0.45 : 0.12, 8, dt); });
      const s = THREE.MathUtils.damp(pl.group.scale.x, isSel ? 1.08 : 1, 8, dt);
      pl.group.scale.setScalar(s);
      pl.label.element.style.opacity = isCur || isSel || isH ? '1' : '0.7';
    });
    const cp = this.pillars[o.index], H = HEIGHTS[o.index];
    const top = at(ang(o.index), R, H + 0.8);
    this.beam.position.set(top.x, H + 3.8, top.z);
    this.halo.position.set(top.x, H + 1.2, top.z);
    this.halo.scale.setScalar(4.5 + Math.sin(t * 2) * 0.4);
    this.light.position.set(top.x, H + 2, top.z);
    this.light.intensity = 90;
    this.pointer.geometry.setFromPoints([at(ang(o.dayBranch, this.offset), R_IN, 0.5), at(ang(o.index), R, 0.5)]);

    this.center.setHtml(`<span style="font-family:var(--han);font-size:34px;color:var(--gold)">${o.officer.han}</span>`);
    void cp;

    let h = -1;
    if (this.stage.pointerIn) {
      const hit = this.stage.raycaster.intersectObjects(this.pillars.map((p) => p.shaft), false)[0];
      if (hit) h = hit.object.userData.officer as number;
    }
    if (h !== this.hover) { this.hover = h; this.stage.setCursor(h >= 0); }
    if (h >= 0) {
      const p = at(ang(h), R, HEIGHTS[h] + 4.2);
      this.tip.position.copy(p);
      this.tip.setHtml(`<b>Trực ${OFFICERS[h].vi}</b> ${OFFICERS[h].han}`);
      this.tip.visible = true;
    } else this.tip.visible = false;
    void monthOfDate; void jdnOf;
  }

  protected override onExit(): void { this.stage.setCursor(false); }
}
